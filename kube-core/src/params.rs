//! A port of request parameter *Optionals from apimachinery/types.go
use crate::{Selector, request::Error};
use serde::Serialize;

/// Controls how the resource version parameter is applied for list calls
///
/// Not specifying a `VersionMatch` strategy will give you different semantics
/// depending on what `resource_version`, `limit`, `continue_token` you include with the list request.
///
/// See <https://kubernetes.io/docs/reference/using-api/api-concepts/#semantics-for-get-and-list> for details.
#[derive(Clone, Debug, PartialEq)]
pub enum VersionMatch {
    /// Returns data at least as new as the provided resource version.
    ///
    /// The newest available data is preferred, but any data not older than the provided resource version may be served.
    /// This guarantees that the collection's resource version is not older than the requested resource version,
    /// but does not make any guarantee about the resource version of any of the items in that collection.
    ///
    /// ### Any Version
    /// A degenerate, but common sub-case of `NotOlderThan` is when used together with `resource_version` "0".
    ///
    /// It is possible for a "0" resource version request to return data at a much older resource version
    /// than the client has previously observed, particularly in HA configurations, due to partitions or stale caches.
    /// Clients that cannot tolerate this should not use this semantic.
    NotOlderThan,

    /// Return data at the exact resource version provided.
    ///
    /// If the provided resource version  is unavailable, the server responds with HTTP 410 "Gone".
    /// For list requests to servers that honor the resource version Match parameter, this guarantees that the collection's
    /// resource version  is the same as the resource version  you requested in the query string.
    /// That guarantee does not apply to the resource version  of any items within that collection.
    ///
    /// Note that `Exact` cannot be used with resource version "0". For the most up-to-date list; use `Unset`.
    Exact,
}

/// Common query parameters used in list/delete calls on collections
#[derive(Clone, Debug, Default, PartialEq)]
pub struct ListParams {
    /// A selector to restrict the list of returned objects by their labels.
    ///
    /// Defaults to everything if `None`.
    pub label_selector: Option<String>,

    /// A selector to restrict the list of returned objects by their fields.
    ///
    /// Defaults to everything if `None`.
    pub field_selector: Option<String>,

    /// Has no effect since this value is not sent with list requests.
    ///
    /// To limit the duration of a watch call, use [`WatchParams::timeout`].
    #[deprecated(
        since = "5.0.0",
        note = "has no effect on list requests; use `WatchParams::timeout` for watch calls"
    )]
    pub timeout: Option<u32>,

    /// Limit the number of results.
    ///
    /// If there are more results, the server will respond with a continue token which can be used to fetch another page
    /// of results. See the [Kubernetes API docs](https://kubernetes.io/docs/reference/using-api/api-concepts/#retrieving-large-results-sets-in-chunks)
    /// for pagination details.
    pub limit: Option<u32>,

    /// Fetch a second page of results.
    ///
    /// After listing results with a limit, a continue token can be used to fetch another page of results.
    pub continue_token: Option<String>,

    /// Determines how resourceVersion is matched applied to list calls.
    pub version_match: Option<VersionMatch>,

    /// An explicit resourceVersion using the given `VersionMatch` strategy
    ///
    /// See <https://kubernetes.io/docs/reference/using-api/api-concepts/#resource-versions> for details.
    pub resource_version: Option<String>,

    /// Kubernetes 1.36 Sharded List/Watch selector.
    ///
    /// See <https://kubernetes.io/docs/reference/using-api/api-concepts/#sharded-list-and-watch>.
    ///
    /// Requires the apiserver's `ShardedListAndWatch` feature gate. If disabled,
    /// the server ignores this selector and returns every matching object.
    /// See the [sharding guidance](https://kube.rs/controllers/scaling/#sharding)
    /// and the warning on [`ShardSelector`].
    pub shard_selector: Option<ShardSelector<Complete>>,
}

impl ListParams {
    pub(crate) fn validate(&self) -> Result<(), Error> {
        if let Some(rv) = &self.resource_version {
            if self.version_match == Some(VersionMatch::Exact) && rv == "0" {
                return Err(Error::Validation(
                    "A non-zero resource_version is required when using an Exact match".into(),
                ));
            }
        } else if self.version_match.is_some() {
            return Err(Error::Validation(
                "A resource_version is required when using an explicit match".into(),
            ));
        }
        Ok(())
    }

    // Partially populate query parameters (needs resourceVersion out of band)
    pub(crate) fn populate_qp(&self, qp: &mut form_urlencoded::Serializer<String>) {
        if let Some(fields) = &self.field_selector {
            qp.append_pair("fieldSelector", fields);
        }
        if let Some(labels) = &self.label_selector {
            qp.append_pair("labelSelector", labels);
        }
        if let Some(selector) = &self.shard_selector {
            selector.populate_qp(qp);
        }
        if let Some(limit) = &self.limit {
            qp.append_pair("limit", &limit.to_string());
        }
        // An empty continue token is unset for the apiserver, so it must not suppress resourceVersion
        if let Some(continue_token) = self.continue_token.as_deref().filter(|t| !t.is_empty()) {
            qp.append_pair("continue", continue_token);
        } else if let Some(rv) = &self.resource_version
            && (rv != "0" || self.limit.is_none())
        {
            // NB: When there's a continue token, we don't want to set resourceVersion
            qp.append_pair("resourceVersion", rv.as_str());

            match &self.version_match {
                None => {}
                Some(VersionMatch::NotOlderThan) => {
                    qp.append_pair("resourceVersionMatch", "NotOlderThan");
                }
                Some(VersionMatch::Exact) => {
                    qp.append_pair("resourceVersionMatch", "Exact");
                }
            }
        }
    }
}

/// Builder interface to ListParams
///
/// Usage:
/// ```
/// use kube::api::ListParams;
/// let lp = ListParams::default()
///     .match_any()
///     .labels("kubernetes.io/lifecycle=spot");
/// ```
impl ListParams {
    /// Configure the shard selector using at least one valid shard range.
    #[must_use]
    pub fn shard_selector(mut self, selector: ShardSelector<Complete>) -> Self {
        self.shard_selector = Some(selector);
        self
    }

    /// Set the timeout field
    ///
    /// Has no effect since this value is not sent with list requests.
    /// To limit the duration of a watch call, use [`WatchParams::timeout`].
    #[deprecated(
        since = "5.0.0",
        note = "has no effect on list requests; use `WatchParams::timeout` for watch calls"
    )]
    #[must_use]
    #[allow(deprecated)]
    pub fn timeout(mut self, timeout_secs: u32) -> Self {
        self.timeout = Some(timeout_secs);
        self
    }

    /// Configure the selector to restrict the list of returned objects by their fields.
    ///
    /// Defaults to everything.
    /// Supports `=`, `==`, `!=`, and can be comma separated: `key1=value1,key2=value2`.
    /// The server only supports a limited number of field queries per type.
    #[must_use]
    pub fn fields(mut self, field_selector: &str) -> Self {
        self.field_selector = Some(field_selector.to_string());
        self
    }

    /// Configure the selector to restrict the list of returned objects by their labels.
    ///
    /// Defaults to everything.
    /// Supports `=`, `==`, `!=`, and can be comma separated: `key1=value1,key2=value2`.
    #[must_use]
    pub fn labels(mut self, label_selector: &str) -> Self {
        self.label_selector = Some(label_selector.to_string());
        self
    }

    /// Configure typed label selectors
    ///
    /// Configure typed selectors from [`Selector`](crate::Selector) and [`Expression`](crate::Expression) lists.
    ///
    /// ```
    /// use kube::core::{Expression, Selector, ParseExpressionError};
    /// # use kube::core::params::ListParams;
    /// use k8s_openapi::apimachinery::pkg::apis::meta::v1::LabelSelector;
    ///
    /// // From expressions
    /// let selector: Selector = Expression::In("env".into(), ["development".into(), "sandbox".into()].into()).into();
    /// let lp = ListParams::default().labels_from(&selector);
    /// let lp = ListParams::default().labels_from(&Expression::Exists("foo".into()).into());
    ///
    /// // Native LabelSelector
    /// let selector: Selector = LabelSelector::default().try_into()?;
    /// let lp = ListParams::default().labels_from(&selector);
    /// # Ok::<(), ParseExpressionError>(())
    ///```
    #[must_use]
    pub fn labels_from(mut self, selector: &Selector) -> Self {
        self.label_selector = Some(selector.to_string());
        self
    }

    /// Sets a result limit.
    #[must_use]
    pub fn limit(mut self, limit: u32) -> Self {
        self.limit = Some(limit);
        self
    }

    /// Sets a continue token.
    #[must_use]
    pub fn continue_token(mut self, token: &str) -> Self {
        self.continue_token = Some(token.to_string());
        self
    }

    /// Sets the resource version
    #[must_use]
    pub fn at(mut self, resource_version: &str) -> Self {
        self.resource_version = Some(resource_version.into());
        self
    }

    /// Sets an arbitrary resource version match strategy
    ///
    /// A non-default strategy such as `VersionMatch::Exact` or `VersionMatch::NotOlderThan`
    /// requires an explicit `resource_version` set to pass request validation.
    #[must_use]
    pub fn matching(mut self, version_match: VersionMatch) -> Self {
        self.version_match = Some(version_match);
        self
    }

    /// Use the semantic "any" resource version strategy
    ///
    /// This is a less taxing variant of the default list, returning data at any resource version.
    /// It will prefer the newest available resource version, but strong consistency is not required;
    /// data at any resource version may be served.
    /// It is possible for the request to return data at a much older resource version than the client
    /// has previously observed, particularly in high availability configurations, due to partitions or stale caches.
    /// Clients that cannot tolerate this should not use this semantic.
    #[must_use]
    pub fn match_any(self) -> Self {
        self.matching(VersionMatch::NotOlderThan).at("0")
    }
}

/// Common query parameters used in get calls
#[derive(Clone, Debug, Default, PartialEq)]
pub struct GetParams {
    /// An explicit resourceVersion with implicit version matching strategies
    ///
    /// Default (unset) gives the most recent version. "0" gives a less
    /// consistent, but more performant "Any" version. Specifying a version is
    /// like providing a `VersionMatch::NotOlderThan`.
    /// See <https://kubernetes.io/docs/reference/using-api/api-concepts/#resource-versions> for details.
    pub resource_version: Option<String>,
}

/// Helper interface to GetParams
///
/// Usage:
/// ```
/// use kube::api::GetParams;
/// let gp = GetParams::at("6664");
/// ```
impl GetParams {
    /// Sets the resource version, implicitly applying a 'NotOlderThan' match
    #[must_use]
    pub fn at(resource_version: &str) -> Self {
        Self {
            resource_version: Some(resource_version.into()),
        }
    }

    /// Sets the resource version to "0"
    #[must_use]
    pub fn any() -> Self {
        Self::at("0")
    }
}

/// The validation directive to use for `fieldValidation` when using server-side apply.
#[derive(Clone, Debug)]
pub enum ValidationDirective {
    /// Strict mode will fail any invalid manifests.
    ///
    /// This will fail the request with a BadRequest error if any unknown fields would be dropped from the
    /// object, or if any duplicate fields are present. The error returned from the server will contain
    /// all unknown and duplicate fields encountered.
    Strict,
    /// Warn mode will return a warning for invalid manifests.
    ///
    /// This will send a warning via the standard warning response header for each unknown field that
    /// is dropped from the object, and for each duplicate field that is encountered. The request will
    /// still succeed if there are no other errors, and will only persist the last of any duplicate fields.
    Warn,
    /// Ignore mode will silently ignore any problems.
    ///
    /// This will ignore any unknown fields that are silently dropped from the object, and will ignore
    /// all but the last duplicate field that the decoder encounters.
    Ignore,
}

impl ValidationDirective {
    /// Returns the string format of the directive
    pub fn as_str(&self) -> &str {
        match self {
            Self::Strict => "Strict",
            Self::Warn => "Warn",
            Self::Ignore => "Ignore",
        }
    }
}

/// A shard hash range with an inclusive start and exclusive end.
///
/// Bounds use `u128` so the exclusive end can represent `2^64`, just past the largest `u64` hash.
pub type ShardRange = std::ops::Range<u128>;

/// The object field used to determine its shard.
#[derive(Clone, Debug, PartialEq)]
pub enum ShardFieldSelector {
    /// Shard by object UID (`metadata.uid`).
    UID,
    /// Shard by object namespace (`metadata.namespace`).
    Namespace,
}

/// A shard selector that still needs at least one valid range.
#[derive(Clone, Debug, PartialEq)]
pub struct Incomplete;

/// A shard selector with a field selector and at least one valid range.
#[derive(Clone, Debug, PartialEq)]
pub struct Complete;

/// Selects shards by a field and one or more non-empty ranges.
///
/// Add a range to complete the selector before using it in watch parameters.
///
/// # Feature gate warning
///
/// The apiserver must support and enable `ShardedListAndWatch`. When the feature
/// gate is disabled, the server silently ignores the selector: lists return all
/// matching objects and watches return the full matching stream. Controller
/// replicas requesting disjoint shards can therefore reconcile the same objects.
/// Setting a selector does not detect or enforce server support.
///
/// See the [sharding guidance](https://kube.rs/controllers/scaling/#sharding)
/// before relying on shard selection for controller partitioning.
///
/// ```
/// use kube::core::params::{ShardFieldSelector, ShardSelector, WatchParams};
///
/// // Split the complete 64-bit hash space into two adjacent ranges.
/// let midpoint = 0b1_u128 << 63;
/// let hash_space_end = 0b1_u128 << 64;
/// let selector = ShardSelector::new(ShardFieldSelector::UID)
///     .range(0b0..midpoint)?
///     .range(midpoint..hash_space_end)?;
/// let wp = WatchParams::default().shard_selector(selector);
/// # Ok::<(), kube::core::request::Error>(())
/// ```
///
/// An incomplete selector cannot be used in watch parameters:
///
/// ```compile_fail
/// use kube::core::params::{ShardFieldSelector, ShardSelector, WatchParams};
///
/// let selector = ShardSelector::new(ShardFieldSelector::UID);
/// let wp = WatchParams::default().shard_selector(selector);
/// ```
#[derive(Clone, Debug, PartialEq)]
pub struct ShardSelector<State = Incomplete> {
    field_selector: ShardFieldSelector,
    ranges: Vec<ShardRange>,
    state: std::marker::PhantomData<State>,
}

impl ShardSelector<Incomplete> {
    /// Select this controller replica's share of the complete 64-bit hash space.
    ///
    /// `replicas` is the total controller replica count, shared by every instance.
    /// `ordinal` is this instance's zero-based index in `0..replicas`, for example
    /// its StatefulSet pod ordinal. Ranges are adjacent and differ in size by at
    /// most one hash value. This does not guarantee equal object counts.
    ///
    /// Returns an error if `replicas` is zero or `ordinal` is outside `0..replicas`.
    /// Use [`Self::new`] and [`Self::range`] for explicit ranges instead.
    ///
    /// ```
    /// use kube::core::params::{ShardFieldSelector, ShardSelector, WatchParams};
    ///
    /// let selector = ShardSelector::for_replica(ShardFieldSelector::UID, 1, 3)?;
    /// let params = WatchParams::default().shard_selector(selector);
    /// # Ok::<(), kube::core::request::Error>(())
    /// ```
    pub fn for_replica(
        field_selector: ShardFieldSelector,
        ordinal: u32,
        replicas: u32,
    ) -> Result<ShardSelector<Complete>, Error> {
        if replicas == 0 || ordinal >= replicas {
            return Err(Error::Validation(
                "The replica count must be non-zero and the ordinal must be less than the replica count"
                    .into(),
            ));
        }
        let hash_space_end = 1_u128 << 64;
        let ordinal = u128::from(ordinal);
        let replicas = u128::from(replicas);
        let start = hash_space_end * ordinal / replicas;
        let end = hash_space_end * (ordinal + 1) / replicas;
        Self::new(field_selector).range(start..end)
    }

    /// Start a shard selector with the field used to determine shards.
    #[must_use]
    pub fn new(field_selector: ShardFieldSelector) -> Self {
        Self {
            field_selector,
            ranges: vec![],
            state: std::marker::PhantomData,
        }
    }
}

impl<State> ShardSelector<State> {
    /// Add a range, completing the selector if this is its first range.
    ///
    /// Returns an error if the range is empty or extends beyond the u64 hash space.
    pub fn range(mut self, range: ShardRange) -> Result<ShardSelector<Complete>, Error> {
        if range.is_empty() || range.end > (1_u128 << 64) {
            return Err(Error::Validation(
                "A shard range must have a start less than its end, with an end no greater than 2^64".into(),
            ));
        }
        self.ranges.push(range);
        Ok(ShardSelector {
            field_selector: self.field_selector,
            ranges: self.ranges,
            state: std::marker::PhantomData,
        })
    }
}

impl ShardSelector<Complete> {
    fn populate_qp(&self, qp: &mut form_urlencoded::Serializer<String>) {
        let field = match self.field_selector {
            ShardFieldSelector::UID => "object.metadata.uid",
            ShardFieldSelector::Namespace => "object.metadata.namespace",
        };
        let ranges = self
            .ranges
            .iter()
            .map(|range| {
                format!(
                    "shardRange({field}, '0x{:016x}', '0x{:016x}')",
                    range.start, range.end
                )
            })
            .collect::<Vec<_>>()
            .join(" || ");
        qp.append_pair("shardSelector", &ranges);
    }
}

/// Common query parameters used in watch calls on collections
#[derive(Clone, Debug, PartialEq)]
pub struct WatchParams {
    /// A selector to restrict returned objects by their labels.
    ///
    /// Defaults to everything if `None`.
    pub label_selector: Option<String>,

    /// A selector to restrict returned objects by their fields.
    ///
    /// Defaults to everything if `None`.
    pub field_selector: Option<String>,

    /// Timeout for the watch call.
    ///
    /// This limits the duration of the call, regardless of any activity or inactivity.
    /// If unset for a watch call, we will use 290s.
    /// The watcher's dead-connection detection window is this value plus 5s,
    /// so larger values delay noticing a silently dropped connection.
    pub timeout: Option<u32>,

    /// Enables watch events with type "BOOKMARK".
    ///
    /// Servers that do not implement bookmarks ignore this flag and
    /// bookmarks are sent at the server's discretion. Clients should not
    /// assume bookmarks are returned at any specific interval, nor may they
    /// assume the server will send any BOOKMARK event during a session.
    /// If this is not a watch, this field is ignored.
    /// If the feature gate WatchBookmarks is not enabled in apiserver,
    /// this field is ignored.
    pub bookmarks: bool,

    /// Kubernetes 1.27 Streaming Lists
    /// `sendInitialEvents=true` may be set together with `watch=true`.
    /// In that case, the watch stream will begin with synthetic events to
    /// produce the current state of objects in the collection. Once all such
    /// events have been sent, a synthetic "Bookmark" event  will be sent.
    /// The bookmark will report the ResourceVersion (RV) corresponding to the
    /// set of objects, and be marked with `"k8s.io/initial-events-end": "true"` annotation.
    /// Afterwards, the watch stream will proceed as usual, sending watch events
    /// corresponding to changes (subsequent to the RV) to objects watched.
    ///
    /// When `sendInitialEvents` option is set, we require `resourceVersionMatch`
    /// option to also be set. The semantic of the watch request is as following:
    /// - `resourceVersionMatch` = NotOlderThan
    ///   is interpreted as "data at least as new as the provided `resourceVersion`"
    ///   and the bookmark event is send when the state is synced
    ///   to a `resourceVersion` at least as fresh as the one provided by the ListOptions.
    ///   If `resourceVersion` is unset, this is interpreted as "consistent read" and the
    ///   bookmark event is send when the state is synced at least to the moment
    ///   when request started being processed.
    /// - `resourceVersionMatch` set to any other value or unset
    ///   Invalid error is returned.
    pub send_initial_events: bool,

    /// Kubernetes 1.36 Sharded List/Watch selector.
    ///
    /// See <https://kubernetes.io/docs/reference/using-api/api-concepts/#sharded-list-and-watch>.
    ///
    /// Requires the apiserver's `ShardedListAndWatch` feature gate. If disabled,
    /// the server ignores this selector and returns the full matching stream.
    /// Replicas requesting disjoint shards may all reconcile the same objects.
    /// See the [sharding guidance](https://kube.rs/controllers/scaling/#sharding)
    /// and the warning on [`ShardSelector`].
    pub shard_selector: Option<ShardSelector<Complete>>,
}

impl WatchParams {
    pub(crate) fn validate(&self) -> Result<(), Error> {
        if self.send_initial_events && !self.bookmarks {
            return Err(Error::Validation(
                "WatchParams::bookmarks must be set when using send_initial_events".into(),
            ));
        }
        Ok(())
    }

    // Partially populate query parameters (needs resourceVersion out of band)
    pub(crate) fn populate_qp(&self, qp: &mut form_urlencoded::Serializer<String>) {
        qp.append_pair("watch", "true");

        qp.append_pair("timeoutSeconds", &self.timeout.unwrap_or(290).to_string());

        if let Some(fields) = &self.field_selector {
            qp.append_pair("fieldSelector", fields);
        }
        if let Some(labels) = &self.label_selector {
            qp.append_pair("labelSelector", labels);
        }
        if self.bookmarks {
            qp.append_pair("allowWatchBookmarks", "true");
        }
        if self.send_initial_events {
            qp.append_pair("sendInitialEvents", "true");
            qp.append_pair("resourceVersionMatch", "NotOlderThan");
        }
        if let Some(selector) = &self.shard_selector {
            selector.populate_qp(qp);
        }
    }
}

impl Default for WatchParams {
    /// Default `WatchParams` without any constricting selectors
    fn default() -> Self {
        Self {
            // bookmarks stable since 1.17, and backwards compatible
            bookmarks: true,

            label_selector: None,
            field_selector: None,
            timeout: None,
            send_initial_events: false,
            // alpha since 1.36 but feature gated, i.e., disabled by default
            // 1.38 intends to move this into beta
            shard_selector: None,
        }
    }
}

/// Builder interface to WatchParams
///
/// Usage:
/// ```
/// use kube::api::WatchParams;
/// let lp = WatchParams::default()
///     .timeout(60)
///     .labels("kubernetes.io/lifecycle=spot");
/// ```
impl WatchParams {
    /// Configure the shard selector using at least one valid shard range.
    #[must_use]
    pub fn shard_selector(mut self, selector: ShardSelector<Complete>) -> Self {
        self.shard_selector = Some(selector);
        self
    }

    /// Configure the timeout for watch calls
    ///
    /// This limits the duration of the call, regardless of any activity or inactivity.
    /// Defaults to 290s
    #[must_use]
    pub fn timeout(mut self, timeout_secs: u32) -> Self {
        self.timeout = Some(timeout_secs);
        self
    }

    /// Configure the selector to restrict the list of returned objects by their fields.
    ///
    /// Defaults to everything.
    /// Supports `=`, `==`, `!=`, and can be comma separated: `key1=value1,key2=value2`.
    /// The server only supports a limited number of field queries per type.
    #[must_use]
    pub fn fields(mut self, field_selector: &str) -> Self {
        self.field_selector = Some(field_selector.to_string());
        self
    }

    /// Configure the selector to restrict the list of returned objects by their labels.
    ///
    /// Defaults to everything.
    /// Supports `=`, `==`, `!=`, and can be comma separated: `key1=value1,key2=value2`.
    #[must_use]
    pub fn labels(mut self, label_selector: &str) -> Self {
        self.label_selector = Some(label_selector.to_string());
        self
    }

    /// Configure typed label selectors
    ///
    /// Configure typed selectors from [`Selector`](crate::Selector) and [`Expression`](crate::Expression) lists.
    ///
    /// ```
    /// use kube::core::{Expression, Selector, ParseExpressionError};
    /// # use kube::core::params::WatchParams;
    /// use k8s_openapi::apimachinery::pkg::apis::meta::v1::LabelSelector;
    ///
    /// // From expressions
    /// let selector: Selector = Expression::In("env".into(), ["development".into(), "sandbox".into()].into()).into();
    /// let wp = WatchParams::default().labels_from(&selector);
    /// let wp = WatchParams::default().labels_from(&Expression::Exists("foo".into()).into());
    ///
    /// // Native LabelSelector
    /// let selector: Selector = LabelSelector::default().try_into()?;
    /// let wp = WatchParams::default().labels_from(&selector);
    /// # Ok::<(), ParseExpressionError>(())
    ///```
    #[must_use]
    pub fn labels_from(mut self, selector: &Selector) -> Self {
        self.label_selector = Some(selector.to_string());
        self
    }

    /// Disables watch bookmarks to simplify watch handling
    ///
    /// This is not recommended to use with production watchers as it can cause desyncs.
    /// See [#219](https://github.com/kube-rs/kube/issues/219) for details.
    #[must_use]
    pub fn disable_bookmarks(mut self) -> Self {
        self.bookmarks = false;
        self
    }

    /// Kubernetes 1.27 Streaming Lists
    /// `sendInitialEvents=true` may be set together with `watch=true`.
    /// In that case, the watch stream will begin with synthetic events to
    /// produce the current state of objects in the collection. Once all such
    /// events have been sent, a synthetic "Bookmark" event  will be sent.
    /// The bookmark will report the ResourceVersion (RV) corresponding to the
    /// set of objects, and be marked with `"k8s.io/initial-events-end": "true"` annotation.
    /// Afterwards, the watch stream will proceed as usual, sending watch events
    /// corresponding to changes (subsequent to the RV) to objects watched.
    ///
    /// When `sendInitialEvents` option is set, we require `resourceVersionMatch`
    /// option to also be set. The semantic of the watch request is as following:
    /// - `resourceVersionMatch` = NotOlderThan
    ///   is interpreted as "data at least as new as the provided `resourceVersion`"
    ///   and the bookmark event is send when the state is synced
    ///   to a `resourceVersion` at least as fresh as the one provided by the ListOptions.
    ///   If `resourceVersion` is unset, this is interpreted as "consistent read" and the
    ///   bookmark event is send when the state is synced at least to the moment
    ///   when request started being processed.
    /// - `resourceVersionMatch` set to any other value or unset
    ///   Invalid error is returned.
    ///
    /// Defaults to true if `resourceVersion=""` or `resourceVersion="0"` (for backward
    /// compatibility reasons) and to false otherwise.
    #[must_use]
    pub fn initial_events(mut self) -> Self {
        self.send_initial_events = true;

        self
    }

    /// Constructor for doing Kubernetes 1.27 Streaming List watches
    ///
    /// Enables [`VersionMatch::NotOlderThan`] semantics and [`WatchParams::send_initial_events`].
    pub fn streaming_lists() -> Self {
        Self {
            send_initial_events: true,
            bookmarks: true, // required
            ..WatchParams::default()
        }
    }
}

/// Common query parameters for put/post calls
#[derive(Default, Clone, Debug, PartialEq)]
pub struct PostParams {
    /// Whether to run this as a dry run
    pub dry_run: bool,
    /// fieldManager is a name of the actor that is making changes
    pub field_manager: Option<String>,
}

impl PostParams {
    pub(crate) fn populate_qp(&self, qp: &mut form_urlencoded::Serializer<String>) {
        if self.dry_run {
            qp.append_pair("dryRun", "All");
        }
        if let Some(ref fm) = self.field_manager {
            qp.append_pair("fieldManager", fm);
        }
    }

    pub(crate) fn validate(&self) -> Result<(), Error> {
        if let Some(field_manager) = &self.field_manager {
            // Implement the easy part of validation, in future this may be extended to provide validation as in go code
            // For now it's fine, because k8s API server will return an error
            if field_manager.len() > 128 {
                return Err(Error::Validation(
                    "Failed to validate PostParams::field_manager!".into(),
                ));
            }
        }
        Ok(())
    }
}

/// Describes changes that should be applied to a resource
///
/// Takes arbitrary serializable data for all strategies except `Json`.
///
/// We recommend using ([server-side](https://kubernetes.io/blog/2020/04/01/kubernetes-1.18-feature-server-side-apply-beta-2)) `Apply` patches on new kubernetes releases.
///
/// See [kubernetes patch docs](https://kubernetes.io/docs/tasks/run-application/update-api-object-kubectl-patch/#use-a-json-merge-patch-to-update-a-deployment) for the older patch types.
///
/// Note that patches have different effects on different fields depending on their merge strategies.
/// These strategies are configurable when deriving your [`CustomResource`](https://docs.rs/kube-derive/*/kube_derive/derive.CustomResource.html#customizing-schemas).
///
/// # Creating a patch via serde_json
/// ```
/// use kube::api::Patch;
/// let patch = serde_json::json!({
///     "apiVersion": "v1",
///     "kind": "Pod",
///     "metadata": {
///         "name": "blog"
///     },
///     "spec": {
///         "activeDeadlineSeconds": 5
///     }
/// });
/// let patch = Patch::Apply(&patch);
/// ```
/// # Creating a patch from a type
/// ```
/// use kube::api::Patch;
/// use k8s_openapi::api::rbac::v1::Role;
/// use k8s_openapi::apimachinery::pkg::apis::meta::v1::ObjectMeta;
/// let r = Role {
///     metadata: ObjectMeta { name: Some("user".into()), ..ObjectMeta::default() },
///     rules: Some(vec![])
/// };
/// let patch = Patch::Apply(&r);
/// ```
#[non_exhaustive]
#[derive(Debug, PartialEq, Clone)]
pub enum Patch<T: Serialize> {
    /// [Server side apply](https://kubernetes.io/docs/reference/using-api/api-concepts/#server-side-apply)
    ///
    /// Requires kubernetes >= 1.16
    Apply(T),

    /// [JSON patch](https://kubernetes.io/docs/tasks/run-application/update-api-object-kubectl-patch/#use-a-json-merge-patch-to-update-a-deployment)
    ///
    /// Using this variant will require you to explicitly provide a type for `T` at the moment.
    ///
    /// # Example
    ///
    /// ```
    /// use kube::api::Patch;
    /// let json_patch = json_patch::Patch(vec![]);
    /// let patch = Patch::Json::<()>(json_patch);
    /// ```
    #[cfg(feature = "jsonpatch")]
    #[cfg_attr(docsrs, doc(cfg(feature = "jsonpatch")))]
    Json(json_patch::Patch),

    /// [JSON Merge patch](https://kubernetes.io/docs/tasks/run-application/update-api-object-kubectl-patch/#use-a-json-merge-patch-to-update-a-deployment)
    Merge(T),
    /// [Strategic JSON Merge patch](https://kubernetes.io/docs/tasks/run-application/update-api-object-kubectl-patch/#use-a-strategic-merge-patch-to-update-a-deployment)
    Strategic(T),
}

impl<T: Serialize> Patch<T> {
    pub(crate) fn is_apply(&self) -> bool {
        matches!(self, Patch::Apply(_))
    }

    pub(crate) fn content_type(&self) -> &'static str {
        match &self {
            Self::Apply(_) => "application/apply-patch+yaml",
            #[cfg(feature = "jsonpatch")]
            #[cfg_attr(docsrs, doc(cfg(feature = "jsonpatch")))]
            Self::Json(_) => "application/json-patch+json",
            Self::Merge(_) => "application/merge-patch+json",
            Self::Strategic(_) => "application/strategic-merge-patch+json",
        }
    }
}

impl<T: Serialize> Patch<T> {
    pub(crate) fn serialize(&self) -> Result<Vec<u8>, serde_json::Error> {
        match self {
            Self::Apply(p) => serde_json::to_vec(p),
            #[cfg(feature = "jsonpatch")]
            #[cfg_attr(docsrs, doc(cfg(feature = "jsonpatch")))]
            Self::Json(p) => serde_json::to_vec(p),
            Self::Strategic(p) => serde_json::to_vec(p),
            Self::Merge(p) => serde_json::to_vec(p),
        }
    }
}

/// Common query parameters for patch calls
#[derive(Default, Clone, Debug)]
pub struct PatchParams {
    /// Whether to run this as a dry run
    pub dry_run: bool,
    /// force Apply requests. Applicable only to [`Patch::Apply`].
    pub force: bool,
    /// fieldManager is a name of the actor that is making changes. Required for [`Patch::Apply`]
    /// optional for everything else.
    pub field_manager: Option<String>,
    /// The server-side validation directive to use. Applicable only to [`Patch::Apply`].
    pub field_validation: Option<ValidationDirective>,
}

impl PatchParams {
    pub(crate) fn validate<P: Serialize>(&self, patch: &Patch<P>) -> Result<(), Error> {
        if let Some(field_manager) = &self.field_manager {
            // Implement the easy part of validation, in future this may be extended to provide validation as in go code
            // For now it's fine, because k8s API server will return an error
            if field_manager.len() > 128 {
                return Err(Error::Validation(
                    "Failed to validate PatchParams::field_manager!".into(),
                ));
            }
        }
        if self.force && !patch.is_apply() {
            return Err(Error::Validation(
                "PatchParams::force only works with Patch::Apply".into(),
            ));
        }
        Ok(())
    }

    pub(crate) fn populate_qp(&self, qp: &mut form_urlencoded::Serializer<String>) {
        if self.dry_run {
            qp.append_pair("dryRun", "All");
        }
        if self.force {
            qp.append_pair("force", "true");
        }
        if let Some(ref fm) = self.field_manager {
            qp.append_pair("fieldManager", fm);
        }
        if let Some(sv) = &self.field_validation {
            qp.append_pair("fieldValidation", sv.as_str());
        }
    }

    /// Construct `PatchParams` for server-side apply
    #[must_use]
    pub fn apply(manager: &str) -> Self {
        Self {
            field_manager: Some(manager.into()),
            ..Self::default()
        }
    }

    /// Force the result through on conflicts
    ///
    /// NB: Force is a concept restricted to the server-side [`Patch::Apply`].
    #[must_use]
    pub fn force(mut self) -> Self {
        self.force = true;
        self
    }

    /// Perform a dryRun only
    #[must_use]
    pub fn dry_run(mut self) -> Self {
        self.dry_run = true;
        self
    }

    /// Set the validation directive for `fieldValidation` during server-side apply.
    pub fn validation(mut self, vd: ValidationDirective) -> Self {
        self.field_validation = Some(vd);
        self
    }

    /// Set the validation directive to `Ignore`
    #[must_use]
    pub fn validation_ignore(self) -> Self {
        self.validation(ValidationDirective::Ignore)
    }

    /// Set the validation directive to `Warn`
    #[must_use]
    pub fn validation_warn(self) -> Self {
        self.validation(ValidationDirective::Warn)
    }

    /// Set the validation directive to `Strict`
    #[must_use]
    pub fn validation_strict(self) -> Self {
        self.validation(ValidationDirective::Strict)
    }
}

/// Common query parameters for delete calls
#[derive(Default, Clone, Serialize, Debug, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct DeleteParams {
    /// When present, indicates that modifications should not be persisted.
    #[serde(
        serialize_with = "dry_run_all_ser",
        skip_serializing_if = "std::ops::Not::not"
    )]
    pub dry_run: bool,

    /// The duration in seconds before the object should be deleted.
    ///
    /// Value must be non-negative integer. The value zero indicates delete immediately.
    /// If this value is `None`, the default grace period for the specified type will be used.
    /// Defaults to a per object value if not specified. Zero means delete immediately.
    ///
    /// Graceful deletion support is resource-specific. Setting this does not generally
    /// guarantee that `metadata.deletionTimestamp` will be populated: Pods support
    /// graceful deletion, while resources such as PodDisruptionBudgets do not.
    /// Use finalizers when cleanup must complete before an object is deleted.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub grace_period_seconds: Option<u32>,

    /// Whether or how garbage collection is performed.
    ///
    /// The default policy is decided by the existing finalizer set in
    /// `metadata.finalizers`, and the resource-specific default policy.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub propagation_policy: Option<PropagationPolicy>,

    /// Conditions that must be fulfilled before a deletion is carried out
    ///
    /// If not possible, a `409 Conflict` status will be returned.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub preconditions: Option<Preconditions>,
}

impl DeleteParams {
    /// Construct `DeleteParams` with `PropagationPolicy::Background`.
    ///
    /// This allows the garbage collector to delete the dependents in the background.
    pub fn background() -> Self {
        Self {
            propagation_policy: Some(PropagationPolicy::Background),
            ..Self::default()
        }
    }

    /// Construct `DeleteParams` with `PropagationPolicy::Foreground`.
    ///
    /// This is a cascading policy that deletes all dependents in the foreground.
    pub fn foreground() -> Self {
        Self {
            propagation_policy: Some(PropagationPolicy::Foreground),
            ..Self::default()
        }
    }

    /// Construct `DeleteParams` with `PropagationPolicy::Orphan`.
    ///
    ///
    /// This orphans the dependents.
    pub fn orphan() -> Self {
        Self {
            propagation_policy: Some(PropagationPolicy::Orphan),
            ..Self::default()
        }
    }

    /// Perform a dryRun only
    #[must_use]
    pub fn dry_run(mut self) -> Self {
        self.dry_run = true;
        self
    }

    /// Set the duration in seconds before the object should be deleted.
    #[must_use]
    pub fn grace_period(mut self, secs: u32) -> Self {
        self.grace_period_seconds = Some(secs);
        self
    }

    /// Set the conditions that must be fulfilled before a deletion is carried out.
    #[must_use]
    pub fn preconditions(mut self, preconditions: Preconditions) -> Self {
        self.preconditions = Some(preconditions);
        self
    }

    pub(crate) fn is_default(&self) -> bool {
        !self.dry_run
            && self.grace_period_seconds.is_none()
            && self.propagation_policy.is_none()
            && self.preconditions.is_none()
    }
}

// dryRun serialization differ when used as body parameters and query strings:
// query strings are either true/false
// body params allow only: missing field, or ["All"]
// The latter is a very awkward API causing users to do to
// dp.dry_run = vec!["All".into()];
// just to turn on dry_run..
// so we hide this detail for now.
fn dry_run_all_ser<S>(t: &bool, s: S) -> std::result::Result<S::Ok, S::Error>
where
    S: serde::ser::Serializer,
{
    use serde::ser::SerializeTuple;
    match t {
        true => {
            let mut map = s.serialize_tuple(1)?;
            map.serialize_element("All")?;
            map.end()
        }
        false => s.serialize_none(),
    }
}

/// Preconditions must be fulfilled before an operation (update, delete, etc.) is carried out.
#[derive(Default, Clone, Serialize, Debug, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct Preconditions {
    /// Specifies the target ResourceVersion
    #[serde(skip_serializing_if = "Option::is_none")]
    pub resource_version: Option<String>,
    /// Specifies the target UID
    #[serde(skip_serializing_if = "Option::is_none")]
    pub uid: Option<String>,
}

/// Propagation policy when deleting single objects
#[derive(Clone, Debug, Serialize, PartialEq)]
pub enum PropagationPolicy {
    /// Orphan dependents
    Orphan,
    /// Allow the garbage collector to delete the dependents in the background
    Background,
    /// A cascading policy that deletes all dependents in the foreground
    Foreground,
}

#[cfg(test)]
mod test {
    use crate::{Expression, Selector, params::WatchParams};

    use super::{Complete, DeleteParams, ListParams, PatchParams, ShardFieldSelector, ShardSelector};

    #[test]
    fn list_shard_selector_populates_query_parameter_on_every_page() {
        for field in [ShardFieldSelector::UID, ShardFieldSelector::Namespace] {
            let selector = ShardSelector::new(field)
                .range(0..(1_u128 << 63))
                .unwrap()
                .range((1_u128 << 63)..(1_u128 << 64))
                .unwrap();
            let wp = WatchParams::default().shard_selector(selector.clone());
            let mut watch_qp = form_urlencoded::Serializer::new(String::new());
            wp.populate_qp(&mut watch_qp);
            let watch_query = watch_qp.finish();
            let expected = form_urlencoded::parse(watch_query.as_bytes())
                .find(|(key, _)| key == "shardSelector")
                .unwrap()
                .1
                .into_owned();

            let lp = ListParams::default().shard_selector(selector).limit(1);
            for page in [lp.clone(), lp.continue_token("next-page")] {
                let mut qp = form_urlencoded::Serializer::new(String::new());
                page.populate_qp(&mut qp);
                let query = qp.finish();
                assert_eq!(
                    form_urlencoded::parse(query.as_bytes())
                        .find(|(key, _)| key == "shardSelector")
                        .unwrap()
                        .1,
                    expected
                );
            }
        }
    }

    #[test]
    fn shard_selector_for_replica_partitions_complete_hash_space() {
        for field in [ShardFieldSelector::UID, ShardFieldSelector::Namespace] {
            for replicas in [1, 2, 3, 7, 16] {
                let mut previous_end = 0;
                let min_size = (1_u128 << 64) / u128::from(replicas);
                for ordinal in 0..replicas {
                    let selector = ShardSelector::for_replica(field.clone(), ordinal, replicas).unwrap();
                    assert_eq!(selector.field_selector, field);
                    assert_eq!(selector.ranges.len(), 1);
                    let range = &selector.ranges[0];
                    assert_eq!(range.start, previous_end);
                    let size = range.end - range.start;
                    assert!(size == min_size || size == min_size + 1);
                    previous_end = range.end;
                }
                assert_eq!(previous_end, 1_u128 << 64);
            }
        }
    }

    #[test]
    fn shard_selector_for_replica_handles_largest_replica_count() {
        let first = ShardSelector::for_replica(ShardFieldSelector::UID, 0, u32::MAX).unwrap();
        let last = ShardSelector::for_replica(ShardFieldSelector::UID, u32::MAX - 1, u32::MAX).unwrap();
        assert_eq!(first.ranges, vec![0..((1_u128 << 64) / u128::from(u32::MAX))]);
        assert_eq!(last.ranges[0].end, 1_u128 << 64);
        assert!(!last.ranges[0].is_empty());
    }

    #[test]
    fn shard_selector_for_replica_rejects_invalid_ordinals_and_counts() {
        for (ordinal, replicas) in [(0, 0), (1, 1), (3, 3), (4, 3), (u32::MAX, u32::MAX)] {
            assert!(ShardSelector::for_replica(ShardFieldSelector::UID, ordinal, replicas).is_err());
        }
    }

    #[test]
    fn shard_selector_rejects_invalid_ranges() {
        for range in [
            0..0,
            10..10,
            std::ops::Range { start: 10, end: 5 },
            0..((1_u128 << 64) + 1),
        ] {
            let selector = ShardSelector::new(ShardFieldSelector::UID);
            assert!(selector.clone().range(range.clone()).is_err());
            assert!(selector.range(0..10).unwrap().range(range).is_err());
        }
    }

    #[test]
    fn shard_selector_completes_and_preserves_ranges() {
        for field in [ShardFieldSelector::UID, ShardFieldSelector::Namespace] {
            let selector: ShardSelector<Complete> = ShardSelector::new(field.clone())
                .range(0..1)
                .unwrap()
                .range(1..(1_u128 << 64))
                .unwrap();
            let wp = WatchParams::default().shard_selector(selector);
            let selector = wp.shard_selector.unwrap();
            assert_eq!(selector.field_selector, field);
            assert_eq!(selector.ranges, vec![0..1, 1..(1_u128 << 64)]);
        }
    }

    #[test]
    fn delete_param_serialize() {
        let mut dp = DeleteParams::default();
        let emptyser = serde_json::to_string(&dp).unwrap();
        //println!("emptyser is: {}", emptyser);
        assert_eq!(emptyser, "{}");

        dp.dry_run = true;
        let ser = serde_json::to_string(&dp).unwrap();
        //println!("ser is: {}", ser);
        assert_eq!(ser, "{\"dryRun\":[\"All\"]}");
    }

    #[test]
    fn delete_param_constructors() {
        let dp_background = DeleteParams::background();
        let ser = serde_json::to_value(dp_background).unwrap();
        assert_eq!(ser, serde_json::json!({"propagationPolicy": "Background"}));

        let dp_foreground = DeleteParams::foreground();
        let ser = serde_json::to_value(dp_foreground).unwrap();
        assert_eq!(ser, serde_json::json!({"propagationPolicy": "Foreground"}));

        let dp_orphan = DeleteParams::orphan();
        let ser = serde_json::to_value(dp_orphan).unwrap();
        assert_eq!(ser, serde_json::json!({"propagationPolicy": "Orphan"}));
    }

    #[test]
    fn patch_param_serializes_field_validation() {
        let pp = PatchParams::default().validation_ignore();
        let mut qp = form_urlencoded::Serializer::new(String::from("some/resource?"));
        pp.populate_qp(&mut qp);
        let urlstr = qp.finish();
        assert_eq!(String::from("some/resource?&fieldValidation=Ignore"), urlstr);

        let pp = PatchParams::default().validation_warn();
        let mut qp = form_urlencoded::Serializer::new(String::from("some/resource?"));
        pp.populate_qp(&mut qp);
        let urlstr = qp.finish();
        assert_eq!(String::from("some/resource?&fieldValidation=Warn"), urlstr);

        let pp = PatchParams::default().validation_strict();
        let mut qp = form_urlencoded::Serializer::new(String::from("some/resource?"));
        pp.populate_qp(&mut qp);
        let urlstr = qp.finish();
        assert_eq!(String::from("some/resource?&fieldValidation=Strict"), urlstr);
    }

    #[test]
    fn list_params_serialize() {
        let selector: Selector =
            Expression::In("env".into(), ["development".into(), "sandbox".into()].into()).into();
        let lp = ListParams::default().labels_from(&selector);
        let labels = lp.label_selector.unwrap();
        assert_eq!(labels, "env in (development,sandbox)");
    }

    #[test]
    fn watch_params_serialize() {
        let selector: Selector =
            Expression::In("env".into(), ["development".into(), "sandbox".into()].into()).into();
        let wp = WatchParams::default().labels_from(&selector);
        let labels = wp.label_selector.unwrap();
        assert_eq!(labels, "env in (development,sandbox)");
    }

    #[test]
    fn watch_shard_selector_populates_query_parameter() {
        let midpoint = 1_u128 << 63;
        let hash_space_end = 1_u128 << 64;
        let selector = ShardSelector::new(ShardFieldSelector::UID)
            .range(0..midpoint)
            .unwrap()
            .range(midpoint..hash_space_end)
            .unwrap();
        let wp = WatchParams::default().shard_selector(selector);
        let mut qp = form_urlencoded::Serializer::new(String::new());
        wp.populate_qp(&mut qp);
        let query = qp.finish();
        let shard_selector = form_urlencoded::parse(query.as_bytes())
            .find(|(key, _)| key == "shardSelector")
            .unwrap()
            .1;
        assert_eq!(
            shard_selector,
            "shardRange(object.metadata.uid, '0x0000000000000000', '0x8000000000000000') || shardRange(object.metadata.uid, '0x8000000000000000', '0x10000000000000000')"
        );

        let selector = ShardSelector::new(ShardFieldSelector::Namespace)
            .range(0..1)
            .unwrap();
        let wp = WatchParams::default().shard_selector(selector);
        let mut qp = form_urlencoded::Serializer::new(String::new());
        wp.populate_qp(&mut qp);
        let query = qp.finish();
        let shard_selector = form_urlencoded::parse(query.as_bytes())
            .find(|(key, _)| key == "shardSelector")
            .unwrap()
            .1;
        assert_eq!(
            shard_selector,
            "shardRange(object.metadata.namespace, '0x0000000000000000', '0x0000000000000001')"
        );
    }
}
