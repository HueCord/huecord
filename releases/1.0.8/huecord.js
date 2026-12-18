(function() {
	//#region \0rolldown/runtime.js
	var e = Object.create, t = Object.defineProperty, n = function __name(e, n) {
		return t(e, "name", {
			value: n,
			configurable: !0
		});
	}, r = Object.getOwnPropertyDescriptor, i = Object.getOwnPropertyNames, a = Object.getPrototypeOf, o = Object.prototype.hasOwnProperty, s = function __esmMin(e, t, n) {
		return function() {
			if (n) throw n[0];
			try {
				return e && (t = e(e = 0)), t;
			} catch (e) {
				throw n = [e], e;
			}
		};
	}, c = function __commonJSMin(e, t) {
		return function() {
			return t || (e((t = { exports: {} }).exports, t), e = null), t.exports;
		};
	}, l = function __exportAll(e, n) {
		var r = {};
		for (var i in e) t(r, i, {
			get: e[i],
			enumerable: !0
		});
		return n || t(r, Symbol.toStringTag, { value: "Module" }), r;
	}, u = function __copyProps(e, n, a, s) {
		if (n && typeof n == "object" || typeof n == "function") for (var c = i(n), l = 0, u = c.length, d; l < u; l++) d = c[l], !o.call(e, d) && d !== a && t(e, d, {
			get: (function(e) {
				return n[e];
			}).bind(null, d),
			enumerable: !(s = r(n, d)) || s.enumerable
		});
		return e;
	}, d = function __toESM(n, r, i) {
		return i = n == null ? {} : e(a(n)), u(r || !n || !n.__esModule || !o.call(n, "default") ? t(i, "default", {
			value: n,
			enumerable: !0
		}) : i, n);
	}, f = function __toCommonJS(e) {
		return o.call(e, "module.exports") ? e["module.exports"] : u(t({}, "__esModule", { value: !0 }), e);
	}, p = /* @__PURE__ */ l({
		getCurrentStack: () => getCurrentStack,
		getErrorStack: () => getErrorStack
	});
	function getErrorStack(e) {
		if (e instanceof Error) {
			var t = e.stack ?? String(e);
			return e.cause ? `${t}\n\nCaused by: ${getErrorStack(e.cause)}` : t;
		}
		return String(e);
	}
	function getCurrentStack() {
		for (var { stack: e } = /* @__PURE__ */ Error(), t = 0, n = 0; n < e.length; n++) if (e[n] === "\n" && t++ === 1) return e.slice(n + 1);
		return e.slice(e.indexOf("\n") + 1);
	}
	var m = s((() => {})), h, g = s((() => {
		h = {};
	})), _ = /* @__PURE__ */ l({
		callNativeMethod: () => callNativeMethod,
		callNativeMethodSync: () => callNativeMethodSync,
		getBridgeInfo: () => getBridgeInfo,
		getNativeModule: () => getNativeModule,
		registerJSMethod: () => registerJSMethod
	});
	function getNativeModule(e) {
		var t = v?.(e) ?? nativeModuleProxy[e];
		if (t) return t;
		throw Error(`Unable to access native module: ${e}`);
	}
	function makePayload(e, t) {
		return { huecord: {
			method: e,
			args: t
		} };
	}
	async function callNativeMethod(e, t) {
		try {
			var n = await ee(makePayload(e, t));
			if (n && typeof n == "object") {
				if ("error" in n) throw n.error;
				if ("result" in n) return n.result;
			}
			throw "O módulo não retornou um resultado válido. O hook nativo deve ter falhado.";
		} catch (e) {
			throw Error(`A chamada falhou: ${e}`);
		}
	}
	function callNativeMethodSync(e, t) {
		try {
			var n = y(makePayload(e, t));
			if ("error" in n) throw n.error;
			if ("result" in n) return n.result;
			throw "O módulo não retornou um resultado válido. O hook nativo deve ter falhado.";
		} catch (e) {
			throw Error(`A chamada falhou: ${e}`);
		}
	}
	function getBridgeInfo() {
		try {
			return callNativeMethodSync("huecord.info", []);
		} catch (e) {
			return nativeLoggingHook(`\u001b[31mFailed to get native bridge info: ${e}\u001b[0m`, 2), null;
		}
	}
	function registerJSMethod(e, t) {
		h[e] = _wrapJSMethod(t);
	}
	function _splitCallId(e) {
		var t = e[e.length - 1];
		return t && typeof t == "object" && typeof t[re] == "number" && Object.keys(t).length === 1 ? [t[re], e.slice(0, -1)] : [void 0, e];
	}
	function _wrapJSMethod(e) {
		return function(...t) {
			var [n, r] = _splitCallId(t), i = function reply(e) {
				return _returnJSCall(n === void 0 ? e : {
					id: n,
					...e
				});
			};
			try {
				var a = e(...r);
				a instanceof Promise ? a.then(function(e) {
					return i({ result: e ?? null });
				}, function(e) {
					return i({ error: getErrorStack(e) });
				}) : i({ result: a ?? null });
			} catch (e) {
				i({ error: getErrorStack(e) });
			}
		};
	}
	function _returnJSCall(e) {
		callNativeMethodSync(te, [e]);
	}
	var v, y, ee, te, ne, re, ie = s((() => {
		m(), g(), v = globalThis.__turboModuleProxy, y = function nativeSyncCall(e) {
			var t = globalThis[Symbol.for("huecord.bridge.call.sync")];
			return t ? t(e) : getNativeModule("RNSVGRenderableModule").getBBox(0, e);
		}, ee = function nativeAsyncCall(e) {
			var t = globalThis[Symbol.for("huecord.bridge.call.async")];
			return t ? t(e) : getNativeModule("FileReaderModule").readAsDataURL(e);
		}, te = "huecord.__callableReturn", ne = "HueCordBridge", re = "__huecordCallId", RN$registerCallableModule(ne, function() {
			return new Proxy(h, { get(e, t) {
				return e[t] || _wrapJSMethod(function() {
					throw Error(`JS method not found: ${t}`);
				});
			} });
		});
	})), ae, oe, se, ce = s((() => {
		ae = "https://www.gnu.org/licenses/gpl-3.0.txt", oe = "production", se = "1.0.8-d60d3be";
	}));
	//#endregion
	//#region lib/modules/src/metro/subscriptions/_internal.ts
	function executeRequireSubscriptions(e) {
		for (var t of le) try {
			t(e);
		} catch {}
		if (ue.has(e)) {
			for (var n of ue.get(e)) try {
				n(e);
			} catch {}
			ue.delete(e);
		}
	}
	function executeInitializeSubscriptions(e, t) {
		for (var n of de) try {
			n(e, t);
		} catch {}
		if (fe.has(e)) {
			for (var r of fe.get(e)) try {
				r(e, t);
			} catch {}
			fe.delete(e);
		}
	}
	var le, ue, de, fe, pe = s((() => {
		le = /* @__PURE__ */ new Set(), ue = /* @__PURE__ */ new Map(), de = /* @__PURE__ */ new Set(), fe = /* @__PURE__ */ new Map();
	})), me = /* @__PURE__ */ l({
		onAnyModuleFirstRequired: () => onAnyModuleFirstRequired,
		onAnyModuleInitialized: () => onAnyModuleInitialized,
		onModuleFirstRequired: () => onModuleFirstRequired,
		onModuleInitialized: () => onModuleInitialized
	});
	function onAnyModuleInitialized(e) {
		return de.add(e), function() {
			de.delete(e);
		};
	}
	function onModuleInitialized(e, t) {
		var n = fe.get(e);
		return n || fe.set(e, n = /* @__PURE__ */ new Set()), n.add(t), function() {
			n.delete(t);
		};
	}
	function onAnyModuleFirstRequired(e) {
		return le.add(e), function() {
			le.delete(e);
		};
	}
	function onModuleFirstRequired(e, t) {
		var n = ue.get(e);
		return n || ue.set(e, n = /* @__PURE__ */ new Set()), n.add(t), function() {
			n.delete(t);
		};
	}
	var he = s((() => {
		pe();
	})), ge = /* @__PURE__ */ l({
		asap: () => ve,
		debounce: () => debounce,
		noop: () => b
	});
	function debounce(e, t) {
		var n;
		return function(...r) {
			return new Promise(function(i) {
				clearTimeout(n), n = setTimeout(function() {
					i(e(...r));
				}, t);
			});
		};
	}
	var _e, ve, b, x = s((() => {
		_e = function now(e) {
			e();
		}, ve = function asap(e) {
			(HermesInternal.useEngineQueue() ? HermesInternal.enqueueJob : globalThis.queueMicrotask ?? globalThis.setImmediate ?? globalThis.setTimeout ?? _e)(e, 0);
		}, b = function noop() {};
	}));
	//#endregion
	//#region lib/modules/src/caches.ts
	function cacheBlacklistedModule(e) {
		return xe.blacklist.push(e), Se(), !0;
	}
	function cacheFilterResultForId(e, t, n) {
		var r = xe.finds[e] ??= {};
		return r[t] = n, Se(), n;
	}
	function cacheFilterNotFound(e) {
		xe.finds[e] = null;
	}
	var ye, be, xe, Se, Ce, we = s((() => {
		ie(), x(), ye = 3, be = {
			blacklist: [],
			finds: {},
			version: ye
		}, xe = callNativeMethodSync("huecord.caches.modules.read", []) ?? be, xe.version !== ye && (be.outdated = !0, xe = be), Se = debounce(function() {
			callNativeMethod("huecord.caches.modules.write", [xe.blacklist, xe.finds]);
		}, 1e3), Ce = function getFilterMatches(e) {
			return xe.finds[e];
		};
	}));
	//#endregion
	//#region lib/modules/src/metro/runtime.ts
	function defineLiveKeys(e, t) {
		var _loop = function(r) {
			Me.call(n, r) && r !== "default" && !Me.call(e, r) && liveProperty(e, r, function() {
				return t.exports?.[r];
			});
		}, { exports: n } = t;
		for (var r in n) _loop(r);
	}
	function pinKeys(e, t) {
		for (var n in t) Me.call(t, n) && n !== "default" && (!Me.call(e, n) || Ne(e, n).get) && dataProperty(e, n, t[n]);
		Ne(e, "default").get && dataProperty(e, "default", t);
	}
	function liveProperty(e, t, n) {
		Object.defineProperty(e, t, {
			configurable: !0,
			enumerable: !0,
			get: n,
			set: function set(n) {
				return dataProperty(e, t, n);
			}
		});
	}
	function dataProperty(e, t, n) {
		Object.defineProperty(e, t, {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			value: n
		});
	}
	var Te, Ee, De, Oe, ke, Ae, je, Me, Ne, Pe = s((() => {
		ie(), m(), Ke(), pe(), Te = [], Ee = 9, De = ~Ee, Oe = globalThis, ke = function metroRequire(e) {
			var t = ze.get(e);
			if (t ||= loadModuleFromSegment(e), !t) throw Error(`Requiring unknown module: ${e}`);
			var { flags: n, module: r } = t;
			if (n & Ee || n & 2) return r.exports;
			t.flags |= 8, r = t.module = {
				exports: {},
				id: e
			}, executeRequireSubscriptions(e);
			try {
				var { factory: i } = t;
				t.factory = void 0, i();
			} catch (n) {
				t.flags = t.flags & De | 2, t.error = n;
				var a = `Module ${e} failed to initialize:\n\n${getErrorStack(n)}`;
				nativeLoggingHook(a, 2), Te.push([e, n]);
				var { exports: o } = r;
				return t.flags & 4 && t.importedAll !== o && pinKeys(t.importedAll, o), r.exports = {};
			}
			return t.flags = t.flags & De | 1, t.flags & 4 && t.importedAll !== r.exports && defineLiveKeys(t.importedAll, r), executeInitializeSubscriptions(e, r.exports), r.exports;
		}, Oe.__r = ke, Ae = function metroImportDefault(e) {
			var t = ke(e);
			return t?.__esModule ? t.default : t;
		}, je = function metroImportAll(e) {
			var t = ke(e), n = ze.get(e);
			if (n.flags & 4) return n.importedAll;
			if (n.flags |= 4, t?.__esModule) return n.importedAll = t;
			var r = n.module, i = {};
			return defineLiveKeys(i, r), liveProperty(i, "default", function() {
				return r.exports;
			}), n.importedAll = i;
		}, Me = Object.prototype.hasOwnProperty, {getOwnPropertyDescriptor: Ne} = Object;
	}));
	//#endregion
	//#region lib/modules/src/metro/patches.ts
	function loadModuleFromSegment(e) {
		var t = Be[Ve.get(e) ?? 0];
		if (t) return t(e), Ve.delete(e), applyBlacklist(), ze.get(e);
	}
	function handleFactoryCall(e, t) {
		var n = Fe;
		Fe = t.id;
		try {
			e(Oe, ke, Ae, je, t, t.exports, Re.get(Fe));
			var { exports: r } = t;
			if (Ie.has(Fe)) switch (typeof r) {
				case "function":
					Le.add(Fe);
					break;
				case "object": if (Reflect.ownKeys(r).length) {
					Le.add(Fe);
					break;
				}
				default: cacheBlacklistedModule(Fe);
			}
		} finally {
			Ie.delete(Fe), Fe = n;
		}
	}
	function applyBlacklist() {
		if (xe !== be) for (var e of xe.blacklist) Ie.delete(e);
	}
	var Fe, Ie, Le, Re, ze, Be, Ve, He, Ue, We, Ge, Ke = s((() => {
		he(), we(), Pe(), Ie = /* @__PURE__ */ new Set(), Le = /* @__PURE__ */ new Set(), Re = /* @__PURE__ */ new Map(), ze = /* @__PURE__ */ new Map(), Be = [], Ve = /* @__PURE__ */ new Map(), He = function registerSegment(e, t, n) {
			if (Be[e] = t, n) for (var r of n) !ze.has(r) && !Ve.has(r) && Ve.set(r, e);
		}, Ue = function metroDefine(e, t, n) {
			Re.set(t, n), Ie.add(t);
			var r = {
				flags: 0,
				module: void 0,
				factory: function factory1() {
					handleFactoryCall(e, r.module);
				},
				importedAll: void 0,
				error: void 0
			};
			ze.set(t, r);
		}, We = `${__METRO_GLOBAL_PREFIX__}__d`, globalThis[We] = function define(e, t, n) {
			ke.importDefault = Ae, ke.importAll = je, globalThis[We] = Ue, Ue(e, t, n);
		}, globalThis.__registerSegment = He, Ge = onAnyModuleFirstRequired(function() {
			Ge(), applyBlacklist();
		});
	})), qe = /* @__PURE__ */ l({
		getInitializedModuleExports: () => getInitializedModuleExports,
		getModuleDependencies: () => getModuleDependencies,
		isModuleExportBad: () => isModuleExportBad,
		isModuleInitialized: () => isModuleInitialized
	});
	function getModuleDependencies(e) {
		return Re.get(e);
	}
	function isModuleInitialized(e) {
		return ze.get(e)?.flags & 1;
	}
	function getInitializedModuleExports(e) {
		return ze.get(e)?.module?.exports;
	}
	function isModuleExportBad(e) {
		return e == null || typeof e == "object" && (e[Je] !== void 0 || Je in e);
	}
	var Je, Ye = s((() => {
		Ke(), Pe(), Je = Symbol();
	})), S, Xe = s((() => {
		S = {
			All: 1,
			Uninitialized: 2,
			Initialized: 4
		};
	})), Ze, Qe = s((() => {
		Ze = Symbol("huecord.namespaceOnly");
	})), $e, et, tt, nt, rt, it, at, ot, st, ct, lt, ut, dt, ft, pt, mt, ht, gt = s((() => {
		Ye(), T(), Qe(), vt(), $e = function canFilterUninitialized(e) {
			return !!(e & S.Uninitialized);
		}, et = function compositeHandler(e, t) {
			return function(n, r) {
				var i = $e(n.scopes);
				return i === $e(r.scopes) ? e(n, r) : i ? t(r, n) : t(n, r);
			};
		}, tt = function compositeArrayHandler(e, t) {
			return function([n, r]) {
				var i = $e(n.scopes);
				return i === $e(r.scopes) ? e([n, r]) : t(i ? [r, n] : [n, r]);
			};
		}, nt = function allOfKeyGenerator([e, t]) {
			return `huecord.allOf(${e.key},${t.key})`;
		}, rt = function allOfScopesGenerator([e, t]) {
			return e.scopes | t.scopes;
		}, it = createFilterGenerator(function([e, t], n, r, i) {
			return e(n, r, i) && t(n, r, i);
		}, nt, rt), at = createFilterGenerator(function([e, t], n, r, i) {
			return i ? e(n, r, !0) && t(n, r, !0) : t(n, void 0, !1);
		}, nt, rt), ot = Object.assign(et(it, at), {
			keyFor: tt(it.keyFor, at.keyFor),
			defaultScopesFor: tt(it.defaultScopesFor, at.defaultScopesFor)
		}), st = function anyOfKeyGenerator([e, t]) {
			return `huecord.anyOf(${e.key},${t.key})`;
		}, ct = function anyOfScopesGenerator([e, t]) {
			return e.scopes | t.scopes;
		}, lt = createFilterGenerator(function([e, t], n, r, i) {
			return e(n, r, i) || t(n, r, i);
		}, st, ct), ut = createFilterGenerator(function([e, t], n, r, i) {
			return i ? e(n, r, !0) || t(n, r, !0) : t(n, void 0, !1);
		}, st, ct), dt = Object.assign(et(lt, ut), {
			keyFor: tt(lt.keyFor, ut.keyFor),
			defaultScopesFor: tt(lt.defaultScopesFor, ut.defaultScopesFor)
		}), ft = createFilterGenerator(function([e], t, n, r) {
			return r ? n === getInitializedModuleExports(t) && e(t, n, !0) : e(t, void 0, !1);
		}, function([e]) {
			return `huecord.namespaceOnly(${e.key})`;
		}, function([e]) {
			return e.scopes;
		}), pt = Object.assign(function(e) {
			var t = ft(e);
			return t[Ze] = !0, t;
		}, {
			keyFor: ft.keyFor,
			defaultScopesFor: ft.defaultScopesFor
		}), mt = createFilterGenerator(function([e], t, n, r) {
			if (!r) return e(t, void 0, !1);
			if (n !== getInitializedModuleExports(t)) return !1;
			var i = typeof n;
			return i !== "function" && (i !== "object" || n === null) ? !1 : "default" in n && e(t, n.default, !0);
		}, function([e]) {
			return `huecord.default(${e.key})`;
		}, function([e]) {
			return e.scopes;
		}), ht = Object.assign(function(e) {
			var t = mt(e);
			return t[Ze] = !0, t;
		}, {
			keyFor: mt.keyFor,
			defaultScopesFor: mt.defaultScopesFor
		});
	}));
	//#endregion
	//#region lib/modules/src/finders/filters/utils.ts
	function createFilterGenerator(e, t, n) {
		var r = n ?? S.Initialized, i = typeof r == "number", a = function generator(...n) {
			var a = function filter_(r, i, a = !!isModuleInitialized(r)) {
				try {
					return e(n, r, i, a);
				} catch (e) {
					return DEBUG_warnFilterThrown(r, t(n), e), !1;
				}
			};
			return a.key = t(n), a.scopes = i ? r : r(n), Object.defineProperty(a, "name", { value: `Filter(${a.key})` }), Object.setPrototypeOf(a, _t);
		};
		return a.defaultScopesFor = i ? function() {
			return r;
		} : r, a.keyFor = t, a;
	}
	function DEBUG_warnFilterThrown(e, t, n) {
		nativeLoggingHook(`\u001b[31mFilter ${t} threw an error for module ${e}:\n${getErrorStack(n)}\u001b[0m`, 3);
	}
	var _t, vt = s((() => {
		Ye(), m(), gt(), Xe(), _t = Object.setPrototypeOf({
			keyAs(e) {
				return this.key = e, this;
			},
			and(e) {
				return ot(this, e);
			},
			or(e) {
				return dt(this, e);
			},
			new() {
				var e = this, t = function newFilter(t, n, r) {
					return e(t, n, r);
				};
				return Object.assign(t, this), Object.setPrototypeOf(t, _t);
			},
			scope(...e) {
				var t = this.new();
				t.scopes = 0;
				for (var n of e) t.scopes |= n;
				return t;
			}
		}, Function.prototype);
	}));
	//#endregion
	//#region lib/modules/src/finders/filters/dynamic.ts
	function partial$10(e) {
		return e.p = !0, e;
	}
	function skip(e, t = []) {
		return t.s = e, t;
	}
	function last$4(e = []) {
		return e.s = Infinity, e;
	}
	function atLeast$1(e, t = []) {
		return t.n = e, t.p = !0, t;
	}
	function atMost$1(e, t = []) {
		return t.x = e, t.p = !0, t;
	}
	function ordered$5(e) {
		return e.o = !0, e;
	}
	function unordered$1(e) {
		return e.u = !0, e;
	}
	function relative$15(e, t) {
		return e = (e < 0 ? -e | bt : e) | xt, t && (e |= St), e;
	}
	function depCompare(e, t, n, r) {
		var i = e.length, a = t.length, o = t.n;
		if (o !== void 0 && i < o) return !1;
		var s = t.x;
		if (s !== void 0 && i > s) return !1;
		if (t.u) return depUnorderedCompare(e, t, n, r);
		if (t.o) return depOrderedCompare(e, t, n, r);
		var c = 0, l = t.s;
		if (l === void 0) {
			if (t.p ? i < a : i !== a) return !1;
		} else if (l === Infinity) {
			if (c = i - a, c < 0) return !1;
		} else if (c = l, t.p ? i < c + a : i !== c + a) return !1;
		for (var u = 0; u < a; u++) {
			var d = t[u];
			if (d != null) {
				var f = e[c + u];
				if (f === null || !depMatches(d, f, n, r)) return !1;
			}
		}
		return !0;
	}
	function depOrderedCompare(e, t, n, r) {
		for (var i = e.length, a = t.length, o = 0, s = 0; s < a; s++) {
			var c = t[s];
			if (c == null) {
				if (o >= i) return !1;
				o++;
				continue;
			}
			for (var l = !1; o < i;) {
				var u = e[o++];
				if (u !== null && depMatches(c, u, n, r)) {
					l = !0;
					break;
				}
			}
			if (!l) return !1;
		}
		return !0;
	}
	function depUnorderedCompare(e, t, n, r) {
		for (var i = e.length, a = 0; a < t.length; a++) {
			var o = t[a];
			if (o != null) {
				for (var s = !1, c = 0; c < i; c++) {
					var l = e[c];
					if (l !== null && depMatches(o, l, n, r)) {
						s = !0;
						break;
					}
				}
				if (!s) return !1;
			}
		}
		return !0;
	}
	function depMatches(e, t, n, r) {
		return typeof e == "object" ? e.r && !depShallowCompare(e.r, t, n, r) ? !1 : depCompare(getModuleDependencies(t), e, n, t) : depShallowCompare(e, t, n, r);
	}
	function depShallowCompare(e, t, n, r) {
		if (e & xt) {
			var i = e & St ? n : r, a = depGetRelMagnitude(e);
			if (e & Ct) {
				var o = i + a, s = o + (a < 0 ? -1 : 1) * depGetRelSpan(e);
				return a < 0 ? t <= o && t >= s : t >= o && t <= s;
			}
			e = i + a;
		}
		return e === t;
	}
	function depGetRelMagnitude(e) {
		var t = e & bt;
		return e &= Et, t && (e = -e), e;
	}
	function depGetRelSpan(e) {
		return e >> wt & Tt;
	}
	function depGenFilterKey(e) {
		for (var t = "", n = 0; n < e.length; n++) {
			var r = e[n];
			if (r == null) {
				t += ",";
				continue;
			}
			switch (typeof r) {
				case "function":
					t += `${r.key},`;
					break;
				case "object":
					var i = r;
					t += `${depGenModifierKey(i)}[${depGenFilterKey(i)}],`;
					break;
				default:
					var a = r;
					a & xt ? t += `${depGenRelativeKeyPart(a)},` : t += `${a},`;
			}
		}
		return t.substring(0, t.length - 1);
	}
	function depGenModifierKey(e) {
		var t = "";
		return e.u && (t += "u"), e.o && (t += "o"), e.p && (t += "p"), e.n !== void 0 && (t += `>${e.n}`), e.x !== void 0 && (t += `<${e.x}`), e.s !== void 0 && (t += `s${e.s === Infinity ? "*" : e.s}`), e.r && (t += `${depGenRelativeKeyPart(e.r)}:`), t;
	}
	function depGenRelativeKeyPart(e) {
		var t = depGetRelMagnitude(e), n = e & St ? "~" : "^";
		if (e & Ct) {
			var r = depGetRelSpan(e);
			return `${n}${t}..${t < 0 ? t - r : t + r}`;
		}
		return `${n}${t}`;
	}
	var yt, C, bt, xt, St, Ct, wt, Tt, Et, Dt = s((() => {
		Ye(), Xe(), vt(), yt = createFilterGenerator(function([e], t) {
			return depCompare(getModuleDependencies(t), e, t, t);
		}, function(e) {
			return `huecord.deps(${depGenFilterKey(e)})`;
		}, S.Uninitialized | S.Initialized), C = Object.assign(function(e) {
			return yt(e);
		}, yt), C.partial = partial$10, C.relative = relative$15, C.skip = skip, C.last = last$4, C.atLeast = atLeast$1, C.atMost = atMost$1, C.unordered = unordered$1, C.ordered = ordered$5, n(partial$10, "partial"), n(last$4, "last"), n(atLeast$1, "atLeast"), n(atMost$1, "atMost"), n(ordered$5, "ordered"), n(unordered$1, "unordered"), bt = 1 << 30, xt = 1 << 29, St = 1 << 28, Ct = 1 << 27, wt = 20, Tt = 127, Et = (1 << wt) - 1, n(relative$15, "relative"), relative$15.within = function(e, t, n) {
			var r = e < 0 || t < 0, i = Math.min(Math.abs(e), Math.abs(t)), a = i | Math.max(Math.abs(e), Math.abs(t)) - i << wt | xt | Ct;
			return r && (a |= bt), n && (a |= St), a;
		}, relative$15.withDependencies = function(e, t, n) {
			return e.r = relative$15(t, n), e;
		};
	})), Ot = /* @__PURE__ */ l({
		FilterScopes: () => S,
		allOf: () => ot,
		anyOf: () => dt,
		createFilterGenerator: () => createFilterGenerator,
		namespaceOnly: () => pt,
		withDefaultExport: () => ht,
		withDependencies: () => C,
		withName: () => jt,
		withProps: () => w,
		withSingleProp: () => At,
		withoutProps: () => kt
	}), w, kt, At, jt, T = s((() => {
		Ye(), Xe(), vt(), Xe(), vt(), gt(), Dt(), w = createFilterGenerator(function(e, t, n) {
			var r = typeof n;
			if (isModuleExportBad(n)) return !1;
			if (r === "object" || r === "function") {
				for (var i of e) if (!(i in n)) return !1;
				return !0;
			}
			return !1;
		}, function(e) {
			return `huecord.props(${e.join(",")})`;
		}, S.Initialized), kt = createFilterGenerator(function(e, t, n) {
			var r = typeof n;
			if (r === "object" && n !== null || r === "function") {
				for (var i of e) if (i in n) return !1;
			}
			return !0;
		}, function(e) {
			return `huecord.withoutProps(${e.join(",")})`;
		}, S.Initialized), At = createFilterGenerator(function([e], t, n) {
			return typeof n == "object" && n && e in n ? Object.keys(n).length === 1 : !1;
		}, function([e]) {
			return `huecord.singleProp(${e})`;
		}, S.Initialized), jt = createFilterGenerator(function([e], t, n) {
			return n?.name === e;
		}, function([e]) {
			return `huecord.name(${e})`;
		}, S.Initialized);
	}));
	//#endregion
	//#region lib/modules/src/finders/_compat.ts
	function migrateSkipDefaultOption(e, t) {
		return t?.skipDefault ? pt(e) : e;
	}
	var Mt = s((() => {
		T();
	})), Nt = /* @__PURE__ */ l({
		destructure: () => destructure,
		isProxified: () => isProxified,
		proxify: () => proxify,
		unproxify: () => unproxify,
		withResolvedReads: () => withResolvedReads
	});
	function isProxified(e) {
		return Pt.has(e);
	}
	function proxify(e, t) {
		var n = t?.hint ?? function() {}, r = new Proxy(n, Ft), i = {
			hint: n,
			factory: e,
			bind: t?.bindMethods ?? !1,
			cacheable: t?.cache ?? !1
		};
		return Pt.set(n, i), Pt.set(r, i), r;
	}
	function unproxify(e) {
		var t = Pt.get(e)?.hint;
		return t ? unproxifyFromHint(t) : e;
	}
	function withResolvedReads(e, t) {
		var _loop = function(t, r) {
			n[t] = {
				enumerable: !0,
				get: function get() {
					return unproxify(e[r]), e[t];
				}
			};
		}, n = Object.getOwnPropertyDescriptors(e);
		for (var [r, i] of Object.entries(t)) _loop(r, i);
		return Object.defineProperties({}, n);
	}
	function unproxifyFromHint(e) {
		var t = Pt.get(e);
		return t.cacheable ? t.cache ??= t.factory() : t.factory();
	}
	function destructure(e, t) {
		return new Proxy({}, { get: function get(n, r, i) {
			return proxify(function() {
				var t = Reflect.get(unproxify(e), r, i);
				if (t == null) throw TypeError(`Cannot destructure and proxify ${t} (reading '${String(r)}')`);
				if (typeof t == "function" || typeof t == "object") return t;
				throw TypeError(`Cannot destructure and proxify a primitive (reading '${String(r)}')`);
			}, t?.[r]);
		} });
	}
	var Pt, Ft, E = s((() => {
		Pt = /* @__PURE__ */ new WeakMap(), Ft = {
			...Object.fromEntries(Object.getOwnPropertyNames(Reflect).map(function(e) {
				return [e, function(t, ...n) {
					return Reflect[e](unproxifyFromHint(t), ...n);
				}];
			})),
			get: function get(e, t, n) {
				var r = unproxifyFromHint(e), i = Reflect.get(r, t, n);
				return Pt.get(e)?.bind && typeof i == "function" ? new Proxy(i, { apply: function apply(e, t, i) {
					return Reflect.apply(e, t === n ? r : t, i);
				} }) : i;
			},
			getOwnPropertyDescriptor: function getOwnPropertyDescriptor(e, t) {
				var n = Reflect.getOwnPropertyDescriptor(unproxifyFromHint(e), t);
				return n && !Reflect.getOwnPropertyDescriptor(e, t) && Object.defineProperty(e, t, n), n;
			}
		};
	}));
	//#endregion
	//#region lib/modules/src/finders/_internal.ts
	function runFilter(e, t, n, r) {
		if (!isModuleInitialized(t)) {
			if (e(t, void 0, !1)) {
				if (r?.initialize ?? !0) {
					var i = ke(t);
					return Le.has(t) ? runFilter(e, t, i, r) : void 0;
				}
				return It.Found;
			}
			return;
		}
		if (e(t, n, !0)) return cacheFilterResultForId(e.key, t, It.Namespace);
		if (!(e[Ze] || r?.skipDefault) && !Lt.has(t)) {
			if (typeof n != "object" || !n || !("default" in n)) {
				Lt.add(t);
				return;
			}
			var { default: a } = n;
			if (e(t, a, !0)) return cacheFilterResultForId(e.key, t, It.Default);
		}
	}
	function exportsFromFilterResultFlag(e, t, n) {
		return e === It.Default && !n?.returnNamespace ? t.default : t;
	}
	var It, Lt, Rt = s((() => {
		we(), Ke(), Pe(), Ye(), Qe(), It = {
			Found: 1,
			Default: 2,
			Namespace: 3
		}, It.Default, It.Namespace, It.Found, Lt = /* @__PURE__ */ new Set();
	}));
	//#endregion
	//#region lib/modules/src/finders/lookup.ts
	function* lookupModules(e, t) {
		e = migrateSkipDefaultOption(e, t);
		var n = !0, r, i = e.scopes, a = i & S.All, o = a || i & S.Initialized, s = a || i & S.Uninitialized;
		if (t?.cached ?? !0) {
			var c = !(t?.initialize ?? !0), l = Ce(e.key);
			if (l === null) return;
			if (l) {
				r = /* @__PURE__ */ new Set();
				for (var u of Object.keys(l)) {
					var d = l[u], f = Number(u), p = void 0;
					if (o && isModuleInitialized(f)) p = getInitializedModuleExports(f);
					else if (s) {
						if (c) {
							yield [void 0, f];
							continue;
						}
						p = ke(f);
					} else continue;
					r.add(f), yield [exportsFromFilterResultFlag(d, p, t), f];
				}
			}
		}
		if (a) {
			for (var m of ze.keys()) if (!(r && r.has(m))) {
				var h = runFilter(e, m, getInitializedModuleExports(m), t);
				h && (n = !1, yield [exportsFromFilterResultFlag(h, getInitializedModuleExports(m), t), m]);
			}
		} else {
			if (o) {
				for (var g of Le) if (!(r && r.has(g))) {
					var _ = getInitializedModuleExports(g), v = runFilter(e, g, _, t);
					v && (n = !1, yield [exportsFromFilterResultFlag(v, _, t), g]);
				}
			}
			if (s) {
				for (var y of Array.from(Ie)) if (!(r && r.has(y))) {
					var ee = runFilter(e, y, getInitializedModuleExports(y), t);
					ee && (n = !1, yield [exportsFromFilterResultFlag(ee, getInitializedModuleExports(y), t), y]);
				}
			}
		}
		n && a && cacheFilterNotFound(e.key);
	}
	function lookupModule(e, t) {
		e = migrateSkipDefaultOption(e, t);
		var n = e.scopes, r = n & S.All, i = r || n & S.Initialized, a = r || n & S.Uninitialized;
		if (t?.cached ?? !0) {
			var o = !(t?.initialize ?? !0), s = Ce(e.key);
			if (s === null) return zt;
			if (s) for (var c of Object.keys(s)) {
				var l = s[c], u = Number(c), d = void 0;
				if (i && isModuleInitialized(u)) d = getInitializedModuleExports(u);
				else if (a) {
					if (o) return [void 0, u];
					d = ke(u);
				} else continue;
				return [exportsFromFilterResultFlag(l, d, t), u];
			}
		}
		if (r) for (var f of ze.keys()) {
			var p = runFilter(e, f, getInitializedModuleExports(f), t);
			if (p) return [exportsFromFilterResultFlag(p, getInitializedModuleExports(f), t), f];
		}
		else {
			if (i) for (var m of Le) {
				var h = getInitializedModuleExports(m), g = runFilter(e, m, h, t);
				if (g) return [exportsFromFilterResultFlag(g, h, t), m];
			}
			if (a) for (var _ of [...Ie]) {
				var v = runFilter(e, _, getInitializedModuleExports(_), t);
				if (v) return [exportsFromFilterResultFlag(v, getInitializedModuleExports(_), t), _];
			}
		}
		return r && cacheFilterNotFound(e.key), zt;
	}
	var zt, Bt = s((() => {
		E(), we(), Ke(), Pe(), Ye(), Mt(), Rt(), Xe(), zt = Object.freeze([]);
	})), Vt = s((() => {
		Rt();
	}));
	//#endregion
	//#region lib/modules/src/finders/wait.ts
	function waitForModules(e, t, n) {
		if (e = migrateSkipDefaultOption(e, n), n?.cached) {
			var r = Ce(e.key);
			if (r === null) return b;
			if (r) {
				var i = function runCachedCallback(e, i) {
					var a = r[e];
					t(exportsFromFilterResultFlag(a, i, n), e);
				}, a = [];
				for (var o of Object.keys(r)) {
					var s = Number(o);
					Le.has(s) || a.push(onModuleInitialized(s, i));
				}
				return function() {
					for (var e of a) e();
				};
			}
		}
		return onAnyModuleInitialized(e.scopes & S.All ? function(r, i) {
			var a = runFilter(e, r, i, n);
			a && t(exportsFromFilterResultFlag(a, i, n), r);
		} : function(r, i) {
			if (Le.has(r)) {
				var a = runFilter(e, r, i, n);
				a && t(exportsFromFilterResultFlag(a, i, n), r);
			}
		});
	}
	var Ht = s((() => {
		x(), we(), Ke(), he(), Mt(), Vt(), Rt(), T();
	}));
	//#endregion
	//#region lib/modules/src/finders/get.ts
	function getModules(e, t, n) {
		var r = n?.max ?? Infinity;
		e = migrateSkipDefaultOption(e, n);
		var i = e.scope(S.Initialized), a = !1;
		function handleModule(e, n) {
			isModuleInitialized(n) ? ve(function() {
				a || t(e, n);
			}) : onModuleInitialized(n, function(e, r) {
				a || t(r, n);
			});
		}
		var o = function cancel() {
			a = !0, d?.();
		};
		if (r === 1) {
			var [s, c] = lookupModule(i, n);
			if (c !== void 0) return handleModule(s, c), o;
		} else for (var [l, u] of lookupModules(i, n)) if (handleModule(l, u), !--r) return o;
		var d = waitForModules(e, function(e, n) {
			if (a) {
				d();
				return;
			}
			--r || d(), t(e, n);
		}, n);
		return o;
	}
	var Ut = s((() => {
		he(), Ye(), x(), Mt(), T(), Bt(), Ht();
	})), Wt = /* @__PURE__ */ l({
		NotFoundResult: () => zt,
		getModules: () => getModules,
		lookupModule: () => lookupModule,
		lookupModules: () => lookupModules,
		waitForModules: () => waitForModules
	}), D = s((() => {
		Ut(), Bt(), Ht();
	}));
	//#endregion
	//#region lib/patcher/src/_internal.ts
	function applyHooks(e, t) {
		for (; e;) {
			var { next: n, hook: r } = e;
			t = r(t), e = n;
		}
		return t;
	}
	function createProxyTarget(e) {
		var t = typeof e == "function" ? Object.getOwnPropertyDescriptor(e, "prototype") : void 0;
		if (typeof e == "function" && !t) try {
			return Reflect.construct(Object, [], e), (function() {}).bind(void 0);
		} catch {
			return function() {};
		}
		var n = function state() {};
		return t && Object.defineProperty(n, "prototype", t), n;
	}
	function createPatchedFunctionProxy(e, t, n, r, i, a) {
		var o = createProxyTarget(e), s = new Proxy(o, Gt);
		return o.proxy = s, o.target = e, o.parent = t, o.key = n, o.before = r, o.instead = i, o.after = a, Kt.set(s, o), t[n] = s, o;
	}
	function unproxy(e) {
		var { parent: t, key: n, proxy: r } = e;
		t[n] === r && (t[n] = e.target, Kt.delete(r));
	}
	var Gt, Kt, qt = s((() => {
		Gt = {
			apply(e, t, n) {
				n = applyHooks(e.before, n);
				var { instead: r } = e, i = r === void 0 ? Reflect.apply(e.target, t, n) : Reflect.apply(r.hook, t, [n, r.next === void 0 ? e.target : r.next.proxy]);
				return i = applyHooks(e.after, i), i;
			},
			construct(e, t, n) {
				t = applyHooks(e.before, t);
				var { instead: r } = e, i = r === void 0 ? Reflect.construct(e.target, t, n) : Reflect.construct(r.hook, [t, r.next === void 0 ? e.target : r.next.proxy], n);
				return i = applyHooks(e.after, i), i;
			},
			defineProperty: function defineProperty(e, t, n) {
				return Reflect.defineProperty(e.target, t, n);
			},
			deleteProperty: function deleteProperty(e, t) {
				return Reflect.deleteProperty(e.target, t);
			},
			get: function get(e, t, n) {
				return Reflect.get(e.target, t, n);
			},
			getOwnPropertyDescriptor: function getOwnPropertyDescriptor(e, t) {
				return Reflect.getOwnPropertyDescriptor(e.target, t);
			},
			getPrototypeOf: function getPrototypeOf(e) {
				return Reflect.getPrototypeOf(e.target);
			},
			has: function has(e, t) {
				return Reflect.has(e.target, t);
			},
			isExtensible: function isExtensible(e) {
				return Reflect.isExtensible(e.target);
			},
			ownKeys: function ownKeys(e) {
				return Reflect.ownKeys(e.target);
			},
			preventExtensions: function preventExtensions(e) {
				return Reflect.preventExtensions(e.target);
			},
			set: function set(e, t, n, r) {
				return Reflect.set(e.target, t, n, r);
			},
			setPrototypeOf: function setPrototypeOf(e, t) {
				return Reflect.setPrototypeOf(e.target, t);
			}
		}, Kt = /* @__PURE__ */ new WeakMap();
	}));
	//#endregion
	//#region lib/patcher/src/hooks/after.ts
	function unpatchAfter(e, t) {
		if (!t.unpatched) {
			t.unpatched = !0, t.hook = void 0;
			var { prev: n, next: r } = t;
			if (n === void 0) {
				if (e.after = r, r === void 0) {
					e.before === void 0 && e.instead === void 0 && unproxy(e);
					return;
				}
			} else if (n.next = r, t.prev = void 0, r === void 0) return;
			r.prev = n, t.next = void 0;
		}
	}
	function after(e, t, n, r) {
		var i = e[t], a = r?.priority ?? 0, o = Kt.get(i), s;
		if (o?.parent === e && o.key === t) {
			for (var c = o.after, l; c && c.priority > a;) l = c, c = c.next;
			s = {
				hook: n,
				priority: a,
				next: c,
				prev: l,
				unpatched: !1
			}, l ? l.next = s : o.after = s, c && (c.prev = s);
		} else s = {
			hook: n,
			priority: a,
			next: void 0,
			prev: void 0,
			unpatched: !1
		}, o = createPatchedFunctionProxy(i, e, t, void 0, void 0, s);
		return unpatchAfter.bind(void 0, o, s);
	}
	var Jt = s((() => {
		qt();
	}));
	//#endregion
	//#region lib/patcher/src/hooks/before.ts
	function unpatchBefore(e, t) {
		if (!t.unpatched) {
			t.unpatched = !0, t.hook = void 0;
			var { prev: n, next: r } = t;
			if (n === void 0) {
				if (e.before = r, r === void 0) {
					e.instead === void 0 && e.after === void 0 && unproxy(e);
					return;
				}
			} else if (n.next = r, t.prev = void 0, r === void 0) return;
			r.prev = n, t.next = void 0;
		}
	}
	function before(e, t, n, r) {
		var i = e[t], a = r?.priority ?? 0, o = Kt.get(i), s;
		if (o?.parent === e && o.key === t) {
			for (var c = o.before, l; c && c.priority < a;) l = c, c = c.next;
			s = {
				hook: n,
				priority: a,
				next: c,
				prev: l,
				unpatched: !1
			}, l ? l.next = s : o.before = s, c && (c.prev = s);
		} else s = {
			hook: n,
			priority: a,
			next: void 0,
			prev: void 0,
			unpatched: !1
		}, o = createPatchedFunctionProxy(i, e, t, s, void 0, void 0);
		return unpatchBefore.bind(void 0, o, s);
	}
	var Yt = s((() => {
		qt();
	}));
	//#endregion
	//#region lib/patcher/src/hooks/instead.ts
	function unpatchInstead(e, t) {
		if (!t.unpatched) {
			t.unpatched = !0, t.hook = void 0;
			var { prev: n, next: r } = t;
			if (n === void 0) {
				if (e.instead = r, r === void 0) {
					e.before === void 0 && e.after === void 0 && unproxy(e);
					return;
				}
			} else if (n.next = r, t.prev = void 0, r === void 0) return;
			r.prev = n, t.next = void 0;
		}
	}
	function instead(e, t, n, r) {
		var i = e[t], a = r?.priority ?? 0, o = Kt.get(i), s = createProxyTarget(i);
		if (s.proxy = new Proxy(s, Xt), s.target = i, s.unpatched = !1, s.hook = n, s.priority = a, s.prev = void 0, o?.parent === e && o.key === t) {
			s.target = o.target;
			for (var c = o.instead, l; c && c.priority > a;) l = c, c = c.next;
			s.next = c, l ? (l.next = s, s.prev = l) : o.instead = s, c && (c.prev = s);
		} else s.next = void 0, o = createPatchedFunctionProxy(i, e, t, void 0, s, void 0);
		return unpatchInstead.bind(void 0, o, s);
	}
	var Xt, Zt = s((() => {
		qt(), Xt = {
			...Gt,
			apply(e, t, n) {
				var { next: r, hook: i } = e;
				return Reflect.apply(i, t, [n, r === void 0 ? e.target : r.proxy]);
			},
			construct(e, t, n) {
				var { next: r, hook: i } = e;
				return Reflect.construct(i, [t, r === void 0 ? e.target : r.proxy], n);
			}
		};
	})), Qt, $t = s((() => {
		Qt = /*#__PURE__*/ function(e) {
			return e[e.LOWEST = -1e3] = "LOWEST", e[e.LOW = -500] = "LOW", e[e.NORMAL = 0] = "NORMAL", e[e.HIGH = 500] = "HIGH", e[e.HIGHEST = 1e3] = "HIGHEST", e;
		}({});
	})), en = /* @__PURE__ */ l({
		HookPriority: () => Qt,
		after: () => after,
		before: () => before,
		instead: () => instead
	}), tn = s((() => {
		Jt(), Yt(), Zt(), $t();
	})), nn, rn, an = s((() => {
		nn = /* @__PURE__ */ new Set(), rn = /* @__PURE__ */ new Set();
	}));
	//#endregion
	//#region lib/react/src/native/remount.ts
	function isAppRemountable() {
		return cn;
	}
	function remountApp() {
		if (!cn) return !1;
		sn++;
		for (var e of on) e();
		return !0;
	}
	function withRemount(e) {
		cn = !0;
		function HueCordRoot(t) {
			var n = _n.useSyncExternalStore(ln, un);
			return _n.createElement(e, {
				...t,
				key: n
			});
		}
		return HueCordRoot;
	}
	var on, sn, cn, ln, un, dn = s((() => {
		O(), on = /* @__PURE__ */ new Set(), sn = 0, cn = !1, ln = function subscribe(e) {
			return on.add(e), function() {
				on.delete(e);
			};
		}, un = function getKey() {
			return sn;
		};
	})), fn = s((() => {
		tn(), O(), an(), dn(), instead(vn.AppRegistry, "runApplication", function(e, t) {
			for (var n of nn) try {
				n();
			} catch {}
			Reflect.apply(t, this, e);
			for (var r of rn) try {
				r();
			} catch {}
		}), instead(vn.AppRegistry, "registerComponent", function(e, t) {
			var [n, r, ...i] = e;
			if (typeof r != "function") return Reflect.apply(t, this, e);
			var a;
			return Reflect.apply(t, this, [
				n,
				function() {
					return a ??= withRemount(r()), a;
				},
				...i
			]);
		});
	})), pn = /* @__PURE__ */ l({
		React: () => _n,
		ReactJSXRuntime: () => yn,
		ReactJSXRuntimeModuleId: () => gn,
		ReactModuleId: () => mn,
		ReactNative: () => vn,
		ReactNativeModuleId: () => hn
	}), mn, hn, gn, _n, vn, yn, bn, xn, Sn, Cn, wn, O = s((() => {
		D(), T(), bn = 0, xn = waitForModules(w("useState"), function(e, t) {
			if (bn++ === 2) return xn();
			mn = t, _n = e;
		}), Sn = waitForModules(w("AppRegistry"), function(e, t) {
			Sn(), hn = t, vn = e, fn();
		}, { cached: !0 }), Cn = 0, wn = waitForModules(w("jsxs"), function(e, t) {
			if (Cn++ === 2) return wn();
			gn = t, yn = e;
		});
	})), Tn = s((() => {
		O();
	}));
	//#endregion
	//#region lib/assets/src/_internal.ts
	function executeAssetSubscriptions(e) {
		for (var t of kn) try {
			t(e);
		} catch {}
		var n = An.get(e.name);
		if (n) for (var r of n) try {
			r(e);
		} catch {}
	}
	function resolveAssetOverride(e) {
		var t = Dn.get(e) ?? On.get(e.name);
		if (t) return {
			...t,
			width: t.width ?? e.width,
			height: t.height ?? e.height,
			scale: t.scale ?? 1
		};
	}
	var En, Dn, On, kn, An, jn = s((() => {
		En = /* @__PURE__ */ new Set(), Dn = /* @__PURE__ */ new WeakMap(), On = /* @__PURE__ */ new Map(), kn = /* @__PURE__ */ new Set(), An = /* @__PURE__ */ new Map();
	}));
	//#endregion
	//#region lib/assets/src/caches.ts
	function markCacheComplete() {
		In = !0, Fn();
	}
	function cacheAsset(e, t) {
		var n = Pn.data[e.name] ??= {};
		n[e.type] = t, In && Fn();
	}
	var Mn, Nn, Pn, Fn, In, Ln = s((() => {
		ie(), x(), Mn = 2, Nn = {
			data: {},
			version: Mn
		}, Pn = callNativeMethodSync("huecord.caches.assets.read", []) ?? Nn, Pn.version !== Mn && (Nn.outdated = !0, Pn = Nn), Fn = debounce(function() {
			callNativeMethod("huecord.caches.assets.write", [Pn.data]);
		}, 1e3), In = Pn !== Nn;
	})), Rn, zn, Bn, Vn, Hn, Un, Wn = s((() => {
		D(), T(), Ke(), Ye(), E(), jn(), Ln(), {relative: Rn} = C, zn = { cached: !0 }, Bn = waitForModules(w("registerAsset"), function(e, t) {
			if (Vn = t, Hn = e, getModuleDependencies(t).length) {
				if (Bn(), Pn === Nn) {
					var n = __r, r = t - 1;
					for (var [i, a] of Re) i < r || a.length === 1 && a[0] === t && n(i);
					markCacheComplete();
				}
				return;
			}
			var o = e.registerAsset;
			e.registerAsset = function(e) {
				var t = o(e);
				return e.__packager_asset && (e.moduleId = Fe, cacheAsset(e, Fe)), e.id = t, executeAssetSubscriptions(e), t;
			};
		}), Hn = proxify(function() {
			if (Vn !== void 0) return __r(Vn);
			var [, e] = lookupModule(jt("_classCallCheck")), [, t] = lookupModule(jt("_createClass")), n = C([
				e,
				t,
				Rn(1),
				Rn(2),
				null,
				null
			]);
			for (var [, r] of lookupModules(C([[]]), { initialize: !1 })) if (n(getModuleDependencies(r)[0] + 1)) {
				var i = __r(r);
				if (i?.registerAsset) return Hn = i;
			}
			throw Error("assets-registry not found");
		}), Un = waitForModules(jt("resolveAssetSource"), function(e) {
			Un(), e.addCustomSourceTransformer(function({ asset: e }) {
				return resolveAssetOverride(e) ?? (e.__packager_asset ? void 0 : e);
			});
		}, zn), Pn === Nn && Hn.getAssetByID(0);
	}));
	//#endregion
	//#region lib/discord/src/patches/import-tracker.ts
	function executeImportedPathSubscriptions(e, t) {
		for (var n of Gn) try {
			n(e, t);
		} catch {}
	}
	var Gn, Kn, k, qn = s((() => {
		D(), T(), Ke(), Gn = /* @__PURE__ */ new Set(), Kn = /* @__PURE__ */ new Map(), getModules(w("fileFinishedImporting"), function(e, t) {
			k = t;
			var n = e.fileFinishedImporting;
			e.fileFinishedImporting = function(e) {
				n(e);
				var t = Fe;
				Kn.set(e, t), executeImportedPathSubscriptions(t, e);
			};
		}, { max: 1 });
	})), Jn = /* @__PURE__ */ l({
		Dispatcher: () => Zn,
		DispatcherModuleId: () => Qn
	}), Yn, Xn, Zn, Qn, $n = s((() => {
		D(), T(), qn(), {relative: Yn, partial: Xn} = C, [Zn, Qn] = lookupModule(w("_interceptors").and(C([
			Yn(1),
			null,
			null,
			Xn([Yn(1), Yn(2)]),
			null,
			k
		])));
	})), er, tr, nr, rr = s((() => {
		$n(), er = /* @__PURE__ */ new Set(), tr = /* @__PURE__ */ new Map(), nr = Zn.dispatch.bind(Zn), Zn.dispatch = function(e) {
			var t = e;
			for (var n of er) try {
				if (t = n(t), !t) break;
			} catch {}
			if (t) {
				var r = tr.get(e.type);
				if (r?.size) for (var i of r) try {
					if (t = i(t), !t) break;
				} catch {}
			}
			return t ? nr(t) : Promise.resolve();
		};
	})), ir, ar, or, sr, cr = s((() => {
		D(), T(), qn(), rr(), [, ir] = lookupModule(jt("_asyncToGenerator")), [, ar] = lookupModule(jt("_classCallCheck")), [, or] = lookupModule(jt("_createClass")), [sr] = lookupModule(w("markAndLog").and(C([ir, k]))), sr.mark("👊", "Pre-init");
	})), lr, ur = s((() => {
		lr = /* @__PURE__ */ new Map();
	})), dr, fr, pr = s((() => {
		tn(), O(), ur(), dr = yn.jsx, fr = function patch(e, t) {
			var [n] = e, r = lr.get(n);
			if (!r) return Reflect.apply(t, yn, e);
			var { before: i, after: a, instead: o } = r;
			if (i) for (var s of i) e = s(e);
			var c;
			if (o) for (var l of o) c = l(e, dr);
			else c = Reflect.apply(t, yn, e);
			if (a) for (var u of a) c = u(c);
			return c;
		}, instead(yn, "jsx", fr), instead(yn, "jsxs", fr);
	})), mr = s((() => {
		pr();
	})), hr = /* @__PURE__ */ l({
		deleteFileSync: () => deleteFileSync,
		exists: () => exists,
		existsSync: () => existsSync,
		getConstants: () => getConstants,
		readFile: () => readFile,
		readFileSync: () => readFileSync,
		rm: () => rm,
		rmSync: () => rmSync,
		writeFile: () => writeFile,
		writeFileSync: () => writeFileSync
	});
	function readFile(e) {
		return callNativeMethod("huecord.fs.read", [e]);
	}
	function writeFile(e, t) {
		return callNativeMethod("huecord.fs.write", [e, t]);
	}
	function exists(e) {
		return callNativeMethod("huecord.fs.exists", [e]);
	}
	function rm(e) {
		return callNativeMethod("huecord.fs.delete", [e]);
	}
	function existsSync(e) {
		return callNativeMethodSync("huecord.fs.exists", [e]);
	}
	function readFileSync(e) {
		return callNativeMethodSync("huecord.fs.read", [e]);
	}
	function writeFileSync(e, t) {
		return callNativeMethodSync("huecord.fs.write", [e, t]);
	}
	function rmSync(e) {
		return callNativeMethodSync("huecord.fs.delete", [e]);
	}
	function deleteFileSync(e) {
		return callNativeMethodSync("huecord.fs.delete", [e]);
	}
	function getConstants() {
		return callNativeMethodSync("huecord.fs.getConstants", []);
	}
	var gr = s((() => {
		ie();
	})), _r = /* @__PURE__ */ l({
		formatPluginContributor: () => formatPluginContributor,
		formatVersion: () => vr,
		getPluginContributorName: () => br,
		parsePluginContributor: () => parsePluginContributor
	});
	function formatPluginContributor(e) {
		if (typeof e == "string") return e;
		var { name: t, id: n, links: r = [] } = e, i = t.trim();
		n !== void 0 && (i += ` <${n}>`);
		for (var { url: a, title: o } of r) i += o === void 0 ? ` (${a})` : ` (${a} "${o}")`;
		return i;
	}
	function parsePluginContributor(e) {
		var t = e.search(/[<(]/), n = (t === -1 ? e : e.slice(0, t)).trim();
		if (!n) return null;
		var r = [], i = [];
		if (t !== -1) for (var a = e.slice(t); a;) {
			var o = yr.exec(a);
			if (!o) return null;
			var [s, c, l, u] = o;
			if (c) {
				if (i.length) return null;
				r.push(c);
			} else i.push({
				url: l,
				label: u
			});
			a = a.slice(s.length);
		}
		return {
			name: n,
			ids: r,
			links: i
		};
	}
	var vr, yr, br, xr = s((() => {
		vr = function formatVersion(e) {
			return e.nums.join(".") + (e.label ? `-${e.label}` : "");
		}, yr = /^(?:<(\d{17,20})>|\(((?:https?:\/\/|mailto:)[^()\s]+)(?:\s+"([^"()]+)")?\))\s*/i, br = function getPluginContributorName(e) {
			return parsePluginContributor(e)?.name ?? e;
		};
	}));
	//#endregion
	//#region lib/plugins/src/_internal/manifest.ts
	function isReservedDependency(e) {
		return wr.has(e);
	}
	function parseBundleVersion(e) {
		var [t, n] = e.split("-"), r = t.split(".").map(Number);
		return n ? {
			nums: r,
			label: n
		} : { nums: r };
	}
	function isEnabledByDefault(e) {
		var { essential: t, enabledByDefault: n } = e;
		return t ? !0 : n !== "dev" && n === !0;
	}
	function completeInternalManifest(e, t) {
		e.version = typeof e.version == "string" ? parseBundleVersion(e.version) : e.version ?? t, e.format ??= 1, e.author = formatPluginContributor(e.author), e.contributors = e.contributors?.map(formatPluginContributor), isReservedDependency(e.id) || (e.dependencies ??= {}, e.dependencies[Sr] ??= { version: "*" }, e.dependencies[Cr] ??= { version: "*" });
		var { essential: n, enabledByDefault: r, api: i, build: a, ...o } = e;
		return o;
	}
	var Sr, Cr, wr, Tr = s((() => {
		xr(), Sr = "huecord.api", Cr = "discord", wr = /* @__PURE__ */ new Set([Sr, Cr]);
	}));
	//#endregion
	//#region lib/plugins/src/_internal/errors.ts
	function _assert_this_initialized(e) {
		if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return e;
	}
	function _call_super(e, t, n) {
		return t = _get_prototype_of(t), _possible_constructor_return(e, _is_native_reflect_construct() ? Reflect.construct(t, n || [], _get_prototype_of(e).constructor) : t.apply(e, n));
	}
	function _class_call_check$1(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function _construct(e, t, n) {
		return _construct = _is_native_reflect_construct() ? Reflect.construct : function construct(e, t, n) {
			var r = [null];
			r.push.apply(r, t);
			var i = new (Function.bind.apply(e, r))();
			return n && _set_prototype_of(i, n.prototype), i;
		}, _construct.apply(null, arguments);
	}
	function _define_property$1(e, t, n) {
		return t in e ? Object.defineProperty(e, t, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[t] = n, e;
	}
	function _get_prototype_of(e) {
		return _get_prototype_of = Object.setPrototypeOf ? Object.getPrototypeOf : function getPrototypeOf(e) {
			return e.__proto__ || Object.getPrototypeOf(e);
		}, _get_prototype_of(e);
	}
	function _inherits(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function");
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			writable: !0,
			configurable: !0
		} }), t && _set_prototype_of(e, t);
	}
	function _is_native_function(e) {
		return Function.toString.call(e).indexOf("[native code]") !== -1;
	}
	function _is_native_reflect_construct() {
		try {
			var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
		} catch {}
		return (_is_native_reflect_construct = function() {
			return !!e;
		})();
	}
	function _possible_constructor_return(e, t) {
		return t && (_type_of(t) === "object" || typeof t == "function") ? t : _assert_this_initialized(e);
	}
	function _set_prototype_of(e, t) {
		return _set_prototype_of = Object.setPrototypeOf || function setPrototypeOf(e, t) {
			return e.__proto__ = t, e;
		}, _set_prototype_of(e, t);
	}
	function _type_of(e) {
		"@swc/helpers - typeof";
		return e && typeof Symbol < "u" && e.constructor === Symbol ? "symbol" : typeof e;
	}
	function _wrap_native_super(e) {
		var t = typeof Map == "function" ? /* @__PURE__ */ new Map() : void 0;
		return _wrap_native_super = function(e) {
			if (e === null || !_is_native_function(e)) return e;
			if (typeof e != "function") throw TypeError("Super expression must either be null or a function");
			if (t !== void 0) {
				if (t.has(e)) return t.get(e);
				t.set(e, Wrapper);
			}
			function Wrapper() {
				return _construct(e, arguments, _get_prototype_of(this).constructor);
			}
			return Wrapper.prototype = Object.create(e.prototype, { constructor: {
				value: Wrapper,
				enumerable: !1,
				writable: !0,
				configurable: !0
			} }), _set_prototype_of(Wrapper, e);
		}, _wrap_native_super(e);
	}
	function isPluginSystemErrorPayload(e) {
		return typeof e == "object" && !!e && typeof e.code == "string" && typeof e.message == "string";
	}
	function toPluginSystemErrorPayload(e) {
		return isPluginSystemErrorPayload(e) ? e : e instanceof Error ? {
			code: Er.PluginError,
			message: e.message,
			stack: e.stack
		} : {
			code: Er.PluginError,
			message: String(e)
		};
	}
	function formatPluginSystemErrorPayload(e) {
		var t = toPluginSystemErrorPayload(e);
		return `[${t.code}] ${t.message}${t.stack ? `\n${t.stack}` : ""}`;
	}
	var Er, Dr, Or, kr = s((() => {
		n(_class_call_check$1, "_class_call_check"), n(_define_property$1, "_define_property"), Er = {
			ManifestInvalid: "MANIFEST_INVALID",
			DependencyMissing: "DEPENDENCY_MISSING",
			DependencyUnsatisfied: "DEPENDENCY_UNSATISFIED",
			DependencyFailed: "DEPENDENCY_FAILED",
			DependencyCycle: "DEPENDENCY_CYCLE",
			LoadFailed: "LOAD_FAILED",
			PluginError: "PLUGIN_ERROR",
			InstallInvalidZip: "INSTALL_INVALID_ZIP",
			InstallVerifyFailed: "INSTALL_VERIFY_FAILED",
			InstallMismatch: "INSTALL_MISMATCH",
			InstallFailed: "INSTALL_FAILED",
			InvalidArgument: "INVALID_ARGUMENT",
			NotFound: "NOT_FOUND",
			NotAllowed: "NOT_ALLOWED",
			DependenciesUnsatisfied: "DEPENDENCIES_UNSATISFIED",
			ResolveFailed: "RESOLVE_FAILED",
			StorageFailed: "STORAGE_FAILED",
			Unknown: "UNKNOWN"
		}, Dr = /*#__PURE__*/ function(e) {
			"use strict";
			_inherits(PluginError, e);
			function PluginError(e) {
				_class_call_check$1(this, PluginError);
				var t = _call_super(this, PluginError, [e.message]);
				return _define_property$1(t, "code", void 0), _define_property$1(t, "details", void 0), t.name = "PluginError", t.code = e.code, e.stack && (t.stack = e.stack), t.details = e.details, t;
			}
			return PluginError;
		}(_wrap_native_super(Error)), Or = /*#__PURE__*/ function(e) {
			"use strict";
			_inherits(PluginSystemError, e);
			function PluginSystemError(e) {
				_class_call_check$1(this, PluginSystemError);
				var t = _call_super(this, PluginSystemError, [e]);
				return t.name = "PluginSystemError", t;
			}
			return PluginSystemError;
		}(Dr);
	}));
	//#endregion
	//#region lib/plugins/src/_internal/native.ts
	function unwrap(e) {
		var t = e;
		if (t && typeof t == "object") {
			if ("error" in t) throw new Or(t.error);
			if ("result" in t) return t.result;
		}
		throw new Or({
			code: "UNKNOWN",
			message: `Resposta inválida do sistema de plugins: ${String(e)}`
		});
	}
	async function callPluginSystemMethod(e, t) {
		return unwrap(await callNativeMethod(e, t));
	}
	function callPluginSystemMethodSync(e, t) {
		return unwrap(callNativeMethodSync(e, t));
	}
	var Ar = s((() => {
		ie(), kr();
	})), jr, Mr, Nr, Pr, Fr, A, j, Ir, Lr, Rr = s((() => {
		Tr(), Ar(), {storageRootPath: jr, distRootPath: Mr, defaultsOnlySlot: Nr} = callPluginSystemMethodSync("huecord.plugins.getConstants", []), Pr = parseBundleVersion("1.0.8"), Fr = 5e3, A = {
			PreIniting: 1,
			PreInited: 2,
			Initing: 4,
			Inited: 8,
			Starting: 16,
			Started: 32,
			Stopping: 64
		}, j = {
			Enabled: 1,
			RequiredByUser: 2,
			PendingReload: 4,
			StartedLate: 8,
			PendingUpdate: 16,
			Failed: 32
		}, Ir = {
			None: 0,
			PreInit: 1,
			Init: 2,
			Start: 3
		}, Lr = {
			Internal: 1,
			Essential: 2,
			API: 4
		};
	})), zr = /* @__PURE__ */ l({
		pluginDistDirFor: () => Vr,
		pluginStorageDirFor: () => Br
	}), Br, Vr, Hr = s((() => {
		Rr(), Br = function pluginStorageDirFor(e) {
			return `${jr}/${e}`;
		}, Vr = function pluginDistDirFor(e) {
			return `${Mr}/${e}`;
		};
	})), Ur = /* @__PURE__ */ l({
		cloneDeep: () => cloneDeep,
		defineLazyProperties: () => defineLazyProperties,
		defineLazyProperty: () => defineLazyProperty,
		isObject: () => isObject,
		mergeDeep: () => mergeDeep
	});
	function isObject(e) {
		return typeof e == "object" && !!e && !Array.isArray(e);
	}
	function cloneDeep(e, t = /* @__PURE__ */ new WeakMap()) {
		if (typeof e != "object" || !e) return e;
		if (t.has(e)) return t.get(e);
		var n = Array.isArray(e), r = n ? [] : {};
		if (t.set(e, r), n) for (var i = e, a = r, o = 0; o < i.length; o++) a[o] = cloneDeep(i[o], t);
		else for (var s = e, c = r, l = Reflect.ownKeys(s), u = 0; u < l.length; u++) {
			var d = l[u];
			c[d] = cloneDeep(s[d], t);
		}
		return r;
	}
	function mergeDeep(e, t) {
		if (isObject(e) && isObject(t)) for (var [n, r] of Object.entries(t)) isObject(r) ? (e[n] || Object.assign(e, { [n]: {} }), mergeDeep(e[n], r)) : Object.assign(e, { [n]: r });
		return e;
	}
	function defineLazyProperty(e, t, n) {
		return Object.defineProperty(e, t, lazyPropDesc(t, n));
	}
	function defineLazyProperties(e, t) {
		var n = {};
		for (var [r, i] of Object.entries(t)) n[r] = lazyPropDesc(r, i);
		return Object.defineProperties(e, n);
	}
	function lazyPropDesc(e, t) {
		return {
			configurable: !0,
			get() {
				var n = t();
				return delete this[e], this[e] = n;
			}
		};
	}
	var Wr = s((() => {})), Gr = /* @__PURE__ */ l({
		JsonStorage: () => JsonStorage$1,
		JsonStorageUpdateMode: () => qr,
		getJsonStorage: () => getJsonStorage,
		pluginStoragePathFor: () => Kr
	});
	function JsonStorage$1(e, t) {
		var n = e.startsWith("/") ? e : `${getConstants().data}/${e}`, r = /* @__PURE__ */ new Set();
		this.loaded = !1, this.exists = function() {
			return exists(n);
		}, this.delete = async function() {
			await rm(n);
			var e = !await this.exists();
			return this.loaded && e && await this.get(), e;
		}, this.subscribe = function(e) {
			return r.add(e), function() {
				return r.delete(e);
			};
		};
		async function write(e) {
			try {
				await writeFile(n, JSON.stringify(e.cache));
			} catch (e) {
				nativeLoggingHook(`Failed to write storage (${n}): ${getErrorStack(e)}`, 2);
			}
		}
		this.get = async function() {
			if (!await this.exists()) return this.cache = cloneDeep(t?.default ?? {}), await write(this), this.loaded = !0, this.cache;
			var e = await readFile(n);
			if (e) {
				this.loaded = !0;
				try {
					var i = this.cache = JSON.parse(e);
					for (var a of r) a(i, qr.Load);
					return i;
				} catch (e) {
					nativeLoggingHook(`Failed to parse storage (${n}): ${getErrorStack(e)}`, 2);
				}
			}
		}, this.set = async function(e, t) {
			this.cache || await this.get(), t ? this.cache = e : mergeDeep(this.cache, e), await write(this);
			for (var n of r) n(e, t ? qr.Replace : qr.Merge);
		}, t?.load && this.get();
	}
	function getJsonStorage(e, t) {
		var n = Object.create(JsonStorage$1.prototype);
		return JsonStorage$1.call(n, e, t), n;
	}
	var Kr, qr, Jr = s((() => {
		gr(), Hr(), m(), Wr(), Kr = function pluginStoragePathFor(e, t = "storage.json") {
			return `${Br(e)}/${t}`;
		}, qr = {
			Merge: 0,
			Replace: 1,
			Load: 2
		}, n(JsonStorage$1, "JsonStorage"), JsonStorage$1.prototype.use = function() {
			throw Error("JsonStorage#use can only be called after the init stage!");
		};
	})), M = /* @__PURE__ */ c(((e, t) => {
		O(), t.exports = _n;
	})), Yr = /* @__PURE__ */ l({ findInTree: () => findInTree });
	function findInTree(e, t, n) {
		for (var r = [[e, 0]], i = n?.maxDepth ?? 100; r.length > 0;) {
			var [a, o] = r.pop();
			if (!(o > i || !a)) {
				if (t(a)) return a;
				var s = Array.isArray(a);
				for (var c of s ? a : Object.keys(a)) {
					var l = s ? c : a[c];
					typeof l == "object" && l && (s || !n?.walkable?.size || n.walkable?.has(c)) && (s || !n?.ignore?.has(c)) && r.push([l, o + 1]);
				}
			}
		}
	}
	var Xr = s((() => {})), Zr = /* @__PURE__ */ l({
		findInReactFiber: () => findInReactFiber,
		useIsFirstRender: () => useIsFirstRender,
		useReRender: () => useReRender
	});
	function useIsFirstRender() {
		var e = !1;
		return (0, Qr.useEffect)(function() {
			e = !0;
		}, []), e;
	}
	function useReRender() {
		var [, e] = (0, Qr.useReducer)(function(e) {
			return e + 1;
		}, 0);
		return e;
	}
	function findInReactFiber(e, t) {
		return findInTree(e, t, { walkable: $r });
	}
	var Qr, $r, ei = s((() => {
		Qr = /* @__PURE__ */ d(M(), 1), Xr(), $r = /* @__PURE__ */ new Set([
			"props",
			"children",
			"child",
			"sibling"
		]);
	})), ti, ni, ri = s((() => {
		Jr(), ei(), ti = /* @__PURE__ */ d(M(), 1), ni = JsonStorage$1.prototype, ni.use = function(e) {
			var t = this;
			this.cache || this.get();
			var n = useReRender();
			return (0, ti.useLayoutEffect)(function() {
				var r = e ? function(t, r) {
					e(t, r) && n();
				} : n;
				return t.subscribe(r);
			}, [e, n]), this.cache;
		};
	})), ii = /* @__PURE__ */ l({
		isAppRemountable: () => isAppRemountable,
		onRunApplication: () => onRunApplication,
		onRunApplicationFinished: () => onRunApplicationFinished,
		remountApp: () => remountApp
	});
	function onRunApplication(e) {
		return nn.add(e), function() {
			nn.delete(e);
		};
	}
	function onRunApplicationFinished(e) {
		return rn.add(e), function() {
			rn.delete(e);
		};
	}
	var ai = s((() => {
		an(), dn();
	})), oi, si, ci, li, ui = s((() => {
		x(), oi = {}, si = {}, ci = /* @__PURE__ */ new Set(), li = {
			navigator: 0,
			overviewScreen: 0,
			callNavigator: b,
			callOverviewScreen: b,
			callSearchableSettingsList: b
		};
	})), di, fi, pi = s((() => {
		D(), T(), ui(), di = !1, fi = waitForModules(w("SETTING_RENDERER_CONFIG"), function(e) {
			fi(), di = !0;
			for (var t of ci) try {
				t();
			} catch {}
			ci.clear();
			var { SETTING_RENDERER_CONFIG: n } = e;
			Object.defineProperty(e, "SETTING_RENDERER_CONFIG", {
				get: function get() {
					return {
						...n,
						...si
					};
				},
				set: function set(e) {
					return n = e;
				}
			});
		}, { cached: !0 });
	})), N = /* @__PURE__ */ c(((e, t) => {
		O(), t.exports = vn;
	})), mi = /* @__PURE__ */ l({
		AssetsRegistry: () => Hn,
		AssetsRegistryModuleId: () => Vn,
		addAssetOverride: () => addAssetOverride,
		getAssetByName: () => getAssetByName,
		getAssetIdByName: () => getAssetIdByName,
		getAssets: () => getAssets,
		getAssetsByName: () => getAssetsByName,
		getCustomAssets: () => getCustomAssets,
		getPackagerAssets: () => getPackagerAssets,
		onAnyAssetRegistered: () => onAnyAssetRegistered,
		onAssetRegistered: () => onAssetRegistered,
		registerAsset: () => registerAsset,
		removeAssetOverride: () => removeAssetOverride,
		setPreferredAssetType: () => setPreferredAssetType
	});
	function setPreferredAssetType(e) {
		_i = e;
	}
	function* getAssets() {
		yield* getPackagerAssets(), yield* getCustomAssets();
	}
	function* getCustomAssets() {
		for (var e of En) yield e;
	}
	function* getPackagerAssets() {
		for (var e of Object.values(Pn.data)) for (var t of Object.values(e)) yield Hn.getAssetByID(gi(t));
	}
	function getAssetByName(e, t) {
		var n = getAssetIdByName(e, t);
		if (n !== void 0) return Hn.getAssetByID(n);
	}
	function getAssetsByName(e) {
		var t = Pn.data[e];
		if (t) return Object.entries(t).reduce(function(e, [t, n]) {
			return e[t] = Hn.getAssetByID(gi(n)), e;
		}, {});
	}
	function getAssetIdByName(e, t) {
		var n = Pn.data[e];
		if (n) {
			if (t !== void 0) {
				var r = n[t];
				return r && gi(r);
			}
			var i = n[_i];
			return i ??= Object.values(n)[0], i && gi(i);
		}
	}
	function registerAsset(e) {
		if (Pn.data[e.name]?.[e.type] !== void 0) throw Error(`Asset with name ${e.name} and type ${e.type} already exists!`);
		return En.add(e), Hn.registerAsset(e);
	}
	function addAssetOverride(e, t) {
		typeof e == "string" ? On.set(e, t) : Dn.set(e, t);
	}
	function removeAssetOverride(e) {
		return typeof e == "string" ? On.delete(e) : Dn.delete(e);
	}
	function onAnyAssetRegistered(e) {
		return kn.add(e), function() {
			kn.delete(e);
		};
	}
	function onAssetRegistered(e, t) {
		var n = An.get(e);
		return n || An.set(e, n = /* @__PURE__ */ new Set()), n.add(t), function() {
			n.delete(t), n.size || An.delete(e);
		};
	}
	var hi, gi, _i, vi = s((() => {
		hi = N(), jn(), Ln(), Wn(), gi = __r, _i = hi.Platform.OS === "ios" ? "png" : "svg";
	})), yi = /* @__PURE__ */ l({ nodeUtil: () => Si }), bi, xi, Si, Ci = s((() => {
		D(), T(), E(), {partial: bi, relative: xi} = C, Si = proxify(function() {
			var [e] = lookupModule(w("inspect").and(C([
				bi([xi(2, !0), xi(4, !0)]),
				[],
				[]
			])));
			if (e) return Si = e;
		}, { hint: {} });
	})), wi = /* @__PURE__ */ l({ BottomSheet: () => Di }), Ti, Ei, Di, Oi = s((() => {
		D(), T(), E(), {partial: Ti, relative: Ei} = C, Di = proxify(function() {
			var [e] = lookupModule(w("BottomSheetModal", "BottomSheetScrollView").and(C(Ti([Ei(1), Ei(2)]))).keyAs("huecord.externals.Gorhom.BottomSheet"));
			if (e) return Di = e;
		}, { hint: {} });
	})), ki = /* @__PURE__ */ l({
		Clipboard: () => Mi,
		useClipboard: () => Ni
	}), Ai, ji, Mi, Ni, Pi = s((() => {
		D(), T(), O(), E(), {relative: Ai} = C, ji = proxify(function() {
			var [e] = lookupModule(w("useClipboard").and(C([Ai.withDependencies([mn, Ai(2, !0)], 1), Ai.withDependencies([hn, Ai(3, !0)], 2)])));
			if (e) return Mi = e.default, Ni = e.useClipboard, ji = e;
		}, { hint: {} }), {default: Mi, useClipboard: Ni} = destructure(ji, {
			default: { hint: {} },
			useClipboard: { hint: function hint() {} }
		});
	})), Fi = /* @__PURE__ */ l({ NetInfo: () => Ri }), Ii, Li, Ri, zi = s((() => {
		D(), T(), O(), E(), {ordered: Ii, relative: Li} = C, Ri = proxify(function() {
			var [e] = lookupModule(w("useNetInfo").and(C(Ii([
				mn,
				hn,
				Li(1),
				Li(2),
				[]
			]))));
			if (e) return Ri = e;
		}, { hint: {} });
	})), Bi = /* @__PURE__ */ l({ ReactNativeSafeAreaContext: () => Wi }), Vi, Hi, Ui, Wi, Gi = s((() => {
		D(), T(), O(), E(), {relative: Vi, partial: Hi} = C, Ui = function withSafeAreaContextModule() {
			return C(Hi([Vi.withDependencies([
				null,
				mn,
				hn,
				gn,
				Vi.withDependencies([Vi(1)], 1)
			], 1)]));
		}, Wi = proxify(function() {
			var [e] = lookupModule(w("SafeAreaProvider").and(Ui()).keyAs("huecord.externals.ReactNativeSafeAreaContext.ReactNativeSafeAreaContext"));
			if (e) return Wi = e;
		}, { hint: {} });
	})), Ki = /* @__PURE__ */ l({
		ReactNavigationNative: () => Yi,
		ReactNavigationStack: () => Xi
	}), qi, Ji, Yi, Xi, Zi = s((() => {
		D(), T(), O(), E(), {partial: qi, relative: Ji} = C, Yi = proxify(function() {
			var [, e] = lookupModule(jt("_createClass")), [, t] = lookupModule(jt("_classCallCheck")), [n] = lookupModule(w("useLinkTo").and(C(qi([[], qi([[e, t]])]))));
			if (n) return Yi = n;
		}, { hint: {} }), Xi = proxify(function() {
			var e = Ji.withDependencies(qi([
				mn,
				gn,
				null,
				Ji(2, !0)
			]), 1), [t] = lookupModule(w("StackView").and(C(qi([
				e,
				null,
				Ji(2)
			]))).keyAs("huecord.externals.ReactNavigation.ReactNavigationStack"));
			if (t) return Xi = t;
		}, { hint: {} });
	})), Qi = /* @__PURE__ */ l({ FlashList: () => ta }), $i, ea, ta, na = s((() => {
		D(), T(), O(), E(), {partial: $i, relative: ea} = C, ta = proxify(function() {
			var [e] = lookupModule(w("FlashList").and(C($i([
				ea.withDependencies([hn], 1),
				ea(2),
				ea.withDependencies([ea(1)], 3)
			]))).keyAs("huecord.externals.Shopify.FlashList"));
			if (e) return ta = e;
		}, { hint: {} });
	})), ra = /* @__PURE__ */ l({ createStore: () => aa }), ia, aa, oa = s((() => {
		ia = function createStoreImpl(e) {
			var t, n = /* @__PURE__ */ new Set(), r = function setState(e, r) {
				var i = typeof e == "function" ? e(t) : e;
				if (!Object.is(i, t)) {
					var a = t;
					t = r ?? (typeof i != "object" || !i) ? i : Object.assign({}, t, i), n.forEach(function(e) {
						return e(t, a);
					});
				}
			}, i = function getState() {
				return t;
			}, a = {
				setState: r,
				getState: i,
				getInitialState: function getInitialState() {
					return o;
				},
				subscribe: function subscribe(e) {
					return n.add(e), function() {
						return n.delete(e);
					};
				}
			}, o = t = e(r, i, a);
			return a;
		}, aa = function createStore(e) {
			return e ? ia(e) : ia;
		};
	})), sa = /* @__PURE__ */ l({
		create: () => da,
		useStore: () => useStore
	});
	function useStore(e, t = la) {
		var n = ca.default.useSyncExternalStore(e.subscribe, ca.default.useCallback(function() {
			return t(e.getState());
		}, [e, t]), ca.default.useCallback(function() {
			return t(e.getInitialState());
		}, [e, t]));
		return ca.default.useDebugValue(n), n;
	}
	var ca, la, ua, da, fa = s((() => {
		ca = /* @__PURE__ */ d(M(), 1), oa(), la = function identity(e) {
			return e;
		}, ua = function createImpl(e) {
			var t = aa(e), n = function useBoundStore(e) {
				return useStore(t, e);
			};
			return Object.assign(n, t), n;
		}, da = function create(e) {
			return e ? ua(e) : ua;
		};
	})), pa = /* @__PURE__ */ l({
		create: () => da,
		createStore: () => aa,
		useStore: () => useStore
	}), ma = s((() => {
		oa(), fa();
	})), ha = /* @__PURE__ */ l({
		Zustand: () => pa,
		ZustandReact: () => sa,
		ZustandVanilla: () => ra
	}), ga = s((() => {
		ma(), fa(), oa();
	})), _a, Browserify, va, Gorhom, ya, ReactNativeClipboard, ba, ReactNativeCommunity, xa, ReactNativeSafeAreaContext, Sa, ReactNavigation, Ca, Shopify, wa, Zustand, Ta, Ea = s((() => {
		Wr(), Browserify = () => _a ??= (Ci(), f(yi)), Gorhom = () => va ??= (Oi(), f(wi)), ReactNativeClipboard = () => ya ??= (Pi(), f(ki)), ReactNativeCommunity = () => ba ??= (zi(), f(Fi)), ReactNativeSafeAreaContext = () => xa ??= (Gi(), f(Bi)), ReactNavigation = () => Sa ??= (Zi(), f(Ki)), Shopify = () => Ca ??= (na(), f(Qi)), Zustand = () => wa ??= (ga(), f(ha)), Ta = defineLazyProperties({}, {
			Browserify: function Browserify1() {
				return Browserify();
			},
			Gorhom: function Gorhom1() {
				return Gorhom();
			},
			ReactNativeClipboard: function ReactNativeClipboard1() {
				return ReactNativeClipboard();
			},
			ReactNativeCommunity: function ReactNativeCommunity1() {
				return ReactNativeCommunity();
			},
			ReactNativeSafeAreaContext: function ReactNativeSafeAreaContext1() {
				return ReactNativeSafeAreaContext();
			},
			ReactNavigation: function ReactNavigation1() {
				return ReactNavigation();
			},
			Shopify: function Shopify1() {
				return Shopify();
			},
			Zustand: function Zustand1() {
				return Zustand();
			}
		});
	})), Da = /* @__PURE__ */ l({ reloadApp: () => reloadApp });
	function reloadApp() {
		callNativeMethodSync("huecord.app.reload", []);
	}
	var Oa = s((() => {
		ie();
	})), ka, Aa = s((() => {
		D(), T(), he(), Ye(), ie(), Oa(), gr(), pc(), ka = {
			finders: spreadDescriptors(Wt, { filters: Ot }),
			metro: spreadDescriptors(qe, spreadDescriptors(me, {})),
			native: spreadDescriptors(_, {
				app: Da,
				fs: hr
			})
		};
	})), ja, Ma = s((() => {
		Hr(), xr(), ja = {
			constants: zr,
			utils: _r
		};
	})), Na = /* @__PURE__ */ l({
		afterJSX: () => afterJSX,
		beforeJSX: () => beforeJSX,
		insteadJSX: () => insteadJSX
	});
	function afterJSX(e, t) {
		var n = lr.get(e);
		n || lr.set(e, n = {});
		var r = n.after ??= /* @__PURE__ */ new Set();
		return r.add(t), function() {
			var n = r.delete(t);
			return n && attemptCleanup(e), n;
		};
	}
	function beforeJSX(e, t) {
		var n = lr.get(e);
		n || lr.set(e, n = {});
		var r = n.before ??= /* @__PURE__ */ new Set();
		return r.add(t), function() {
			var n = r.delete(t);
			return n && attemptCleanup(e), n;
		};
	}
	function insteadJSX(e, t) {
		var n = lr.get(e);
		n || lr.set(e, n = {});
		var r = n.instead ??= /* @__PURE__ */ new Set();
		return r.add(t), function() {
			var n = r.delete(t);
			return n && attemptCleanup(e), n;
		};
	}
	function attemptCleanup(e) {
		var t = lr.get(e);
		t.before?.size || t.after?.size || t.instead?.size || lr.delete(e);
	}
	var Pa = s((() => {
		ur();
	})), Fa, Ia = s((() => {
		O(), Pa(), ai(), pc(), Fa = spreadDescriptors(pn, {
			jsxRuntime: Na,
			native: ii
		});
	})), La = /* @__PURE__ */ l({
		bitSetAdd: () => Ba,
		bitSetCapacity: () => za,
		bitSetGrow: () => Ua,
		bitSetHas: () => Va,
		bitSetRemove: () => Ha,
		createBitSet: () => Ra
	}), Ra, za, Ba, Va, Ha, Ua, Wa = s((() => {
		Ra = function createBitSet(e) {
			return new Uint32Array(Math.ceil(e / 32));
		}, za = function bitSetCapacity(e) {
			return e.byteLength * 8;
		}, Ba = function bitSetAdd(e, t) {
			e[t >> 5] |= 1 << (t & 31);
		}, Va = function bitSetHas(e, t) {
			return t >= za(e) ? !1 : !!(e[t >> 5] & 1 << (t & 31));
		}, Ha = function bitSetRemove(e, t) {
			e[t >> 5] &= ~(1 << (t & 31));
		}, Ua = function bitSetGrow(e, t) {
			var n = Math.max(Math.ceil(t / 32) + 1, e.length * 2), r = new Uint32Array(n);
			return r.set(e), r;
		};
	})), Ga = /* @__PURE__ */ l({
		LazyModule: () => Ka,
		lazyModule: () => lazyModule,
		lazyModules: () => lazyModules
	});
	function _class_call_check(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function _defineProperties(e, t) {
		for (var n = 0; n < t.length; n++) {
			var r = t[n];
			r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
		}
	}
	function _create_class(e, t, n) {
		return t && _defineProperties(e.prototype, t), n && _defineProperties(e, n), e;
	}
	function _define_property(e, t, n) {
		return t in e ? Object.defineProperty(e, t, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[t] = n, e;
	}
	function lazyModule(e) {
		return new Ka(DEBUG_trackPending(e.key, function(t) {
			var [n, r] = lookupModule(e.scope(S.Initialized));
			if (r !== void 0) return t(n), b;
			var i = waitForModules(e, function(e) {
				i(), t(e);
			}, { cached: !0 });
			return i;
		}), !1, e.key);
	}
	function lazyModules(e) {
		return new Ka(DEBUG_trackPending(e.key, function(t) {
			for (var [n] of lookupModules(e.scope(S.Initialized))) t(n);
			return waitForModules(e, t);
		}), !0, e.key);
	}
	function reportMissing(e, t, n) {
		nativeLoggingHook(`\u001b[33mLazy patch on ${e}: ${String(t)} is not ${n}\u001b[0m`, 2);
	}
	function reportError(e, t) {
		nativeLoggingHook(`\u001b[31mLazy patch on ${e} failed:\n${getErrorStack(t)}\u001b[0m`, 3);
	}
	function DEBUG_trackPending(e, t) {
		return t;
	}
	var Ka, qa = s((() => {
		D(), T(), tn(), x(), m(), Ka = /*#__PURE__*/ function() {
			"use strict";
			function LazyModule(e, t, n) {
				var r = this;
				_class_call_check(this, LazyModule), _define_property(this, "every", void 0), _define_property(this, "name", void 0), _define_property(this, "source", void 0), _define_property(this, "values", /* @__PURE__ */ new Set()), _define_property(this, "appliers", /* @__PURE__ */ new Set()), _define_property(this, "stop", void 0), _define_property(this, "emit", function(e) {
					if (!r.values.has(e)) {
						r.values.add(e);
						for (var t of Array.from(r.appliers)) r.run(t, e);
					}
				}), this.source = e, this.every = t, this.name = n;
			}
			return _create_class(LazyModule, [
				{
					key: "use",
					value: function use(e) {
						var t = this, n = {
							apply: e,
							undos: []
						};
						this.appliers.add(n);
						for (var r of this.values) this.run(n, r);
						if (!this.stop) {
							this.stop = b;
							var i = this.source(this.emit);
							this.stop === b ? this.stop = i : i();
						}
						return function() {
							return t.undo(n);
						};
					}
				},
				{
					key: "prop",
					value: function prop(e) {
						var t = this;
						return new LazyModule(function(n) {
							return t.use(function(r) {
								var i = r[e], a = typeof i;
								a === "object" && i !== null || a === "function" ? n(i) : t.every || reportMissing(t.name, e, "an object");
							});
						}, this.every, `${this.name}.${String(e)}`);
					}
				},
				{
					key: "before",
					value: function before1(e, t, n) {
						return this.patch(before, e, t, n);
					}
				},
				{
					key: "instead",
					value: function instead1(e, t, n) {
						return this.patch(instead, e, t, n);
					}
				},
				{
					key: "after",
					value: function after1(e, t, n) {
						return this.patch(after, e, t, n);
					}
				},
				{
					key: "patch",
					value: function patch(e, t, n, r) {
						var i = this;
						return this.use(function(a) {
							if (typeof a?.[t] == "function") return e(a, t, n, r);
							r?.optional || i.every || reportMissing(i.name, t, "a function");
						});
					}
				},
				{
					key: "run",
					value: function run(e, t) {
						if (this.appliers.has(e)) try {
							var n = e.apply(t);
							typeof n == "function" && e.undos.push(n);
						} catch (e) {
							reportError(this.name, e);
						}
					}
				},
				{
					key: "undo",
					value: function undo(e) {
						if (this.appliers.delete(e)) {
							for (var { undos: t } = e; t.length;) try {
								t.pop()();
							} catch (e) {
								reportError(this.name, e);
							}
							if (!this.appliers.size && this.stop) {
								var { stop: n } = this;
								this.stop = void 0, this.values.clear(), n();
							}
						}
					}
				}
			]), LazyModule;
		}();
	})), Ja = /* @__PURE__ */ l({
		allSettled: () => allSettled,
		sleep: () => sleep,
		sleepReject: () => sleepReject
	});
	function allSettled(e) {
		var t = e.map(function(e) {
			return e instanceof Promise ? e.then(function(e) {
				return {
					status: "fulfilled",
					value: e
				};
			}).catch(function(e) {
				return {
					status: "rejected",
					reason: e
				};
			}) : {
				status: "fulfilled",
				value: e
			};
		});
		return Promise.all(t);
	}
	function sleep(e) {
		return new Promise(function(t) {
			setTimeout(t, e);
		});
	}
	function sleepReject(e, t) {
		return new Promise(function(n, r) {
			setTimeout(function() {
				r(t);
			}, e);
		});
	}
	var Ya = s((() => {})), Xa = /* @__PURE__ */ l({ ImportTrackerModuleId: () => k }), Za = s((() => {
		qn();
	})), Qa = /* @__PURE__ */ l({
		Tokens: () => P,
		TokensModuleId: () => $a
	}), P, $a, eo = s((() => {
		D(), T(), [P, $a] = lookupModule(w("RawColor"));
	})), to = /* @__PURE__ */ l({
		lookupGeneratedIconComponent: () => lookupGeneratedIconComponent,
		withGeneratedIconComponent: () => io
	});
	function depsFilterFor(e) {
		var t = e.join(","), n = ro[t];
		if (n) return n;
		var r = e.length > 1 ? e.slice(1) : e, i = [];
		for (var a of r) {
			var o = getAssetByName(a)?.moduleId;
			if (!o) return;
			i.push(o);
		}
		var [s, ...c] = [...i].sort(function(e, t) {
			return e - t;
		});
		return ro[t] = C(no([
			$a,
			s,
			null,
			...c,
			k
		]));
	}
	function lookupGeneratedIconComponent(...e) {
		for (var t of e) if (!getAssetByName(t)) return;
		var [n] = lookupModule(io(...e));
		return n?.[e[0]];
	}
	var no, ro, io, ao = s((() => {
		vi(), Za(), eo(), D(), T(), Ye(), Xe(), {last: no} = C, ro = {}, io = createFilterGenerator(function(e, t, n, r) {
			return r && isModuleExportBad(n) ? !1 : depsFilterFor(e)?.(t, n, r) ?? !1;
		}, function(e) {
			return `huecord.utils.discord.generatedIconComponent(${e.join(",")})`;
		}, S.Uninitialized | S.Initialized);
	})), oo, UtilsDiscord, so, co = s((() => {
		Wa(), x(), m(), qa(), Wr(), Ya(), E(), ei(), Xr(), pc(), UtilsDiscord = () => oo ??= (ao(), f(to)), so = defineLazyProperties({
			bitset: La,
			callback: ge,
			error: p,
			modules: { lazy: Ga },
			object: Ur,
			promise: Ja,
			proxy: Nt,
			tree: Yr,
			react: Zr
		}, { discord: function discord() {
			return guardIndexInitialized("utils.discord"), UtilsDiscord();
		} });
	})), F = /* @__PURE__ */ c(((e, t) => {
		O(), t.exports = yn;
	})), lo, I, uo = s((() => {
		lo = N(), I = lo.StyleSheet.create({
			disabled: {
				opacity: .5,
				pointerEvents: "none"
			},
			passthrough: { display: "contents" },
			flex: { flex: 1 },
			grow: { flexGrow: 1 },
			pagePadding: {
				paddingHorizontal: 16,
				paddingTop: 12
			}
		});
	})), fo = /* @__PURE__ */ l({
		Design: () => L,
		FormRadio: () => xo,
		FormSwitch: () => bo
	}), po, mo, ho, _o, vo, yo, L, bo, xo, R = s((() => {
		D(), T(), O(), E(), Za(), eo(), {atLeast: po, last: mo, partial: ho, relative: _o, ordered: vo} = C, yo = 128, L = proxify(function() {
			var [e] = lookupModule(w("TableRow", "Button").and(C(po(yo, [
				[k],
				mo([k]),
				mo([k]),
				[k],
				k
			]))).keyAs("huecord.discord.design.Design"));
			if (e) return L = e;
		}, { hint: {} }), bo = proxify(function() {
			var [e] = lookupModule(At("FormSwitch").and(C(ho([
				null,
				mn,
				hn,
				gn
			])).and(C(vo([
				$a,
				vo([_o(1), k]),
				[k],
				k
			])))).keyAs("huecord.discord.design.FormSwitch"));
			if (e) return bo = e.FormSwitch;
		}), xo = proxify(function() {
			var [e] = lookupModule(At("FormRadio").and(ot(C(mo([k])), C(vo([
				mn,
				gn,
				$a
			])))).keyAs("huecord.discord.design.FormRadio"));
			if (e) return xo = e.FormRadio;
		});
	}));
	//#endregion
	//#region lib/components/src/Checkbox.tsx
	function Checkbox({ disabled: e, ...t }) {
		return /*#__PURE__*/ (0, So.jsx)(Co.View, {
			style: e && I.disabled,
			accessibilityRole: "checkbox",
			"aria-checked": t.checked,
			...t,
			children: /*#__PURE__*/ (0, So.jsx)(Co.View, {
				style: I.passthrough,
				"aria-hidden": !0,
				children: /*#__PURE__*/ (0, So.jsx)(wo, { ...t })
			})
		});
	}
	var So, Co, wo, To = s((() => {
		So = F(), uo(), R(), Co = N(), {Checkbox: wo} = L;
	}));
	//#endregion
	//#region lib/components/src/FormSwitch.tsx
	function FormSwitch(e) {
		return /*#__PURE__*/ (0, Eo.jsx)(Do.View, {
			style: e.disabled && I.disabled,
			children: /*#__PURE__*/ (0, Eo.jsx)(bo, { ...e })
		});
	}
	var Eo, Do, Oo = s((() => {
		Eo = F(), R(), Do = N(), uo();
	}));
	//#endregion
	//#region lib/components/src/Page.tsx
	function Page(e) {
		return /*#__PURE__*/ (0, ko.jsx)(L.Stack, {
			spacing: 24,
			style: [I.grow, I.pagePadding],
			...e,
			children: e.children
		});
	}
	var ko, Ao = s((() => {
		ko = F(), R(), uo();
	}));
	//#endregion
	//#region lib/components/src/SearchInput.tsx
	function SearchInput(e) {
		return /*#__PURE__*/ (0, jo.jsx)(L.TextInput, {
			leadingIcon: Mo,
			placeholder: "Pesquisar",
			returnKeyType: "search",
			size: "md",
			...e
		});
	}
	var jo, Mo, No = s((() => {
		jo = F(), R(), ao(), Mo = lookupGeneratedIconComponent("MagnifyingGlassIcon");
	}));
	//#endregion
	//#region lib/components/src/SheetHeader.tsx
	function SheetHeader({ title: e, action: t, aligned: n = "left" }) {
		var r = n === "right";
		return /*#__PURE__*/ (0, Po.jsxs)(L.Stack, {
			direction: "horizontal",
			justify: "space-between",
			align: "center",
			style: [Io.header, r && Io.reverse],
			children: [/*#__PURE__*/ (0, Po.jsx)(L.Text, {
				variant: "redesign/heading-18/semibold",
				color: "mobile-text-heading-primary",
				accessibilityRole: "header",
				style: [Io.title, r && Io.titleRight],
				children: e
			}), t]
		});
	}
	var Po, Fo, Io, Lo = s((() => {
		Po = F(), R(), Fo = N(), Io = Fo.StyleSheet.create({
			header: { paddingHorizontal: 16 },
			reverse: { flexDirection: "row-reverse" },
			title: { flexShrink: 1 },
			titleRight: { textAlign: "right" }
		});
	}));
	//#endregion
	//#region lib/components/src/TableRowAssetIcon.tsx
	function TableRowAssetIcon(e) {
		return /*#__PURE__*/ (0, Ro.jsx)(L.TableRow.Icon, {
			source: e.name ? getAssetIdByName(e.name) : e.id,
			...e
		});
	}
	var Ro, zo = s((() => {
		Ro = F(), vi(), R();
	})), Bo = /* @__PURE__ */ l({
		Checkbox: () => Checkbox,
		FormSwitch: () => FormSwitch,
		Page: () => Page,
		SearchInput: () => SearchInput,
		SheetHeader: () => SheetHeader,
		TableRowAssetIcon: () => TableRowAssetIcon
	}), Vo = s((() => {
		To(), Oo(), Ao(), No(), Lo(), zo();
	})), Ho = /* @__PURE__ */ l({
		ActionSheetActionCreators: () => qo,
		ActionSheetActionCreatorsModuleId: () => Ko,
		AlertActionCreators: () => z,
		AlertActionCreatorsModuleId: () => Jo,
		ToastActionCreators: () => Xo,
		ToastActionCreatorsModuleId: () => Yo
	}), Uo, Wo, Go, Ko, qo, Jo, z, Yo, Xo, B = s((() => {
		D(), T(), Ye(), O(), E(), $n(), Za(), {atMost: Uo, relative: Wo, ordered: Go} = C, qo = proxify(function() {
			var [e, t] = lookupModule(w("hideActionSheet", "openLazy").and(dt(C(Go([
				mn,
				Wo.withDependencies(Go([Qn, k]), 1),
				gn,
				Wo(2),
				Wo(3),
				Qn,
				k
			])), C(Go([
				mn,
				gn,
				Wo.withDependencies(Go([
					Wo(2, !0),
					Wo(3, !0),
					k
				]), 1),
				Wo(2)
			])).and(C(Go([Qn, k]))))).keyAs("huecord.discord.actions.ActionSheetActionCreators"));
			if (e) return Ko = t, e;
		}, { hint: {} }), z = proxify(function() {
			var [e, t] = lookupModule(w("openAlert").and(C([
				null,
				null,
				[hn, k],
				Wo(1),
				Wo(3),
				k
			])).keyAs("huecord.discord.actions.AlertActionCreators"));
			if (e) return Jo = t, e;
		}, { hint: {} }), Xo = proxify(function() {
			for (var [e, t] of lookupModules(w("open", "close").and(dt(C(Uo(3, Go([Wo.withDependencies([k, Wo(1)], 1), k]))), C(Go([
				Wo.withDependencies([k, Wo(1)], 1),
				[Wo(1), k],
				Qn,
				k
			])))).keyAs("huecord.discord.actions.ToastActionCreators"))) if (getModuleDependencies(t)[0] !== k || e.open.length === 1) return Yo = t, e;
		}, { hint: {} });
	})), Zo = /* @__PURE__ */ l({
		Constants: () => es,
		ConstantsModuleId: () => ts
	}), Qo, $o, es, ts, ns = s((() => {
		D(), T(), {partial: Qo, relative: $o} = C, [es, ts] = lookupModule(w("ME").and(C(Qo([null, $o.withDependencies(Qo([$o(2, !0)]), 1)]))).keyAs("huecord.discord.common.Constants"));
	})), rs = /* @__PURE__ */ l({
		Logger: () => is,
		LoggerModuleId: () => as
	}), is, as, os = s((() => {
		D(), T(), [is, as] = lookupModule(jt("Logger"));
	}));
	//#endregion
	//#region lib/discord/src/flux/dispatcher.ts
	function onAnyFluxEventDispatched(e) {
		return er.add(e), function() {
			er.delete(e);
		};
	}
	function onFluxEventDispatched(e, t) {
		var n = tr.get(e);
		return n || tr.set(e, n = /* @__PURE__ */ new Set()), n.add(t), function() {
			n.delete(t);
		};
	}
	var ss = s((() => {
		rr();
	}));
	//#endregion
	//#region lib/discord/src/flux/stores.ts
	function getStore(e, t) {
		var n = cs[e];
		return n ? (t(n), b) : waitForModules(hs(e), t, { cached: !0 });
	}
	var cs, ls, us, ds, fs, ps, ms, hs, gs = s((() => {
		$n(), Za(), D(), T(), Ye(), x(), we(), Rt(), Xe(), cs = {}, ls = new Proxy(cs, {
			ownKeys: function ownKeys(e) {
				return Reflect.ownKeys(e);
			},
			get: function get(e, t) {
				return e[t] ?? lookupModule(hs(t))[0];
			}
		}), {last: us, unordered: ds, ordered: fs} = C, ps = C(us([k])).and(dt(C(ds([Qn])), C(ds([fs([Qn, k])])))), ms = createFilterGenerator(function(e, t, n, r) {
			return r ? !isModuleExportBad(n) && !!n._dispatchToken : ps(t, void 0, !1);
		}, function() {
			return "huecord.discord.store";
		}, S.Uninitialized | S.Initialized), hs = createFilterGenerator(function([e], t, n) {
			if (isModuleExportBad(n)) return !1;
			var r = n.getName;
			return typeof r == "function" && r.length === 0 && n.getName() === e;
		}, function([e]) {
			return `huecord.discord.storeName(${e})`;
		}, S.Initialized | S.Uninitialized), waitForModules(ms(), function(e, t) {
			var n = e.getName();
			cacheFilterResultForId(hs.keyFor([n]), t, It.Default), ls[n] = e;
		});
	})), _s = /* @__PURE__ */ l({
		Stores: () => ls,
		getStore: () => getStore,
		onAnyFluxEventDispatched: () => onAnyFluxEventDispatched,
		onFluxEventDispatched: () => onFluxEventDispatched,
		withStore: () => ms,
		withStoreName: () => hs
	}), vs = s((() => {
		ss(), gs();
	})), ys = /* @__PURE__ */ l({ RootNavigationRef: () => Ss }), bs, xs, Ss, Cs = s((() => {
		D(), T(), E(), Za(), {partial: bs, relative: xs} = C, Ss = proxify(function() {
			var [e] = lookupModule(w("getRootNavigationRef").and(C([bs([xs.withDependencies([], 1), xs.withDependencies(bs([xs(1), xs(2)]), 2)]), k])).keyAs("huecord.discord.modules.mainTabsV2.RootNavigationRef"));
			if (e) return Ss = e;
		}, { hint: {} });
	})), ws = /* @__PURE__ */ l({
		BundleUpdaterManager: () => As,
		CacheModule: () => Ts,
		ClientInfoModule: () => Ds,
		DeviceModule: () => Os,
		FileModule: () => Es,
		ThemeModule: () => ks
	}), Ts, Es, Ds, Os, ks, As, js = s((() => {
		ie(), E(), Ts = proxify(function() {
			var e = getNativeModule("NativeCacheModule");
			if (e) return Ts = e;
		}), Es = proxify(function() {
			var e = getNativeModule("NativeFileModule");
			if (e) return Es = e;
		}), Ds = proxify(function() {
			var e = getNativeModule("NativeClientInfoModule");
			if (e) return Ds = e;
		}), Os = proxify(function() {
			var e = getNativeModule("NativeDeviceModule");
			if (e) return Os = e;
		}), ks = proxify(function() {
			var e = getNativeModule("NativeThemeModule");
			if (e) return ks = e;
		}), As = proxify(function() {
			var e = getNativeModule("BundleUpdaterManager");
			if (e) return As = e;
		});
	})), Ms = /* @__PURE__ */ l({ onModuleFinishedImporting: () => onModuleFinishedImporting });
	function onModuleFinishedImporting(e) {
		return Gn.add(e), function() {
			Gn.delete(e);
		};
	}
	var Ns = s((() => {
		qn();
	})), Ps = /* @__PURE__ */ l({
		getModuleWithImportedPath: () => getModuleWithImportedPath,
		lookupModuleWithImportedPath: () => lookupModuleWithImportedPath,
		waitForModuleWithImportedPath: () => waitForModuleWithImportedPath
	});
	function lookupModuleWithImportedPath(e) {
		var t = Kn.get(e);
		return t === void 0 ? zt : [getInitializedModuleExports(t), t];
	}
	function waitForModuleWithImportedPath(e, t) {
		var n = onModuleFinishedImporting(function(r, i) {
			e === i && (n(), onModuleInitialized(r, function(e, n) {
				t(n, e);
			}));
		});
		return n;
	}
	function getModuleWithImportedPath(e, t) {
		var [n, r] = lookupModuleWithImportedPath(e);
		if (r !== void 0) return t(n, r), b;
		var i = waitForModuleWithImportedPath(e, function(e, n) {
			i(), t(e, n);
		});
		return i;
	}
	var Fs = s((() => {
		D(), he(), Ye(), x(), qn(), Ns();
	})), Is = /* @__PURE__ */ l({ AppStartPerformance: () => sr }), Ls = s((() => {
		cr();
	})), Rs = /* @__PURE__ */ l({ TypedEventEmitter: () => zs }), zs, Bs = s((() => {
		D(), T(), E(), qn(), zs = proxify(function() {
			var [e] = lookupModule(jt("TypedEventEmitter").and(C([[], k])).keyAs("huecord.discord.common.utils.TypedEventEmitter"));
			if (e) return zs = e;
		});
	})), Vs = /* @__PURE__ */ l({
		addSettingsItemToSection: () => addSettingsItemToSection,
		isSettingsModulesLoaded: () => isSettingsModulesLoaded,
		onSettingsModulesLoaded: () => onSettingsModulesLoaded,
		refreshSettings: () => refreshSettings,
		registerSettingsItem: () => registerSettingsItem,
		registerSettingsItems: () => registerSettingsItems,
		registerSettingsSection: () => registerSettingsSection
	});
	function isSettingsModulesLoaded() {
		return di;
	}
	function onSettingsModulesLoaded(e) {
		return isSettingsModulesLoaded() ? (e(), b) : (ci.add(e), function() {
			ci.delete(e);
		});
	}
	function registerSettingsSection(e, t) {
		return oi[e] = t, function() {
			delete oi[e];
		};
	}
	function registerSettingsItem(e, t) {
		return si[e] = t, function() {
			delete si[e];
		};
	}
	function registerSettingsItems(e) {
		return Object.assign(si, e), function() {
			for (var t of Object.keys(e)) delete si[t];
		};
	}
	function addSettingsItemToSection(e, t, n = -1) {
		var r = oi[e];
		if (!r) throw Error(`Section "${e}" does not exist`);
		if (typeof t == "function") {
			var i = [...r.settings], a = [...t(i)], o = a.filter(function(e) {
				return !i.includes(e);
			});
			if (i.filter(function(e) {
				return !a.includes(e);
			}).length > 0) throw Error(`Cannot remove settings items from section "${e}"`);
			return r.settings = a, function() {
				r.settings = r.settings.filter(function(e) {
					return !o.includes(e);
				});
			};
		}
		var s = n < 0 ? r.settings.length + (n + 1) : n;
		return r.settings.splice(s, 0, t), function() {
			var e = r.settings.indexOf(t);
			e !== -1 && r.settings.splice(e, 1);
		};
	}
	function refreshSettingsOverviewScreen() {
		li.overviewScreen++, li.callOverviewScreen();
	}
	function refreshSettingsNavigator() {
		li.navigator++, li.callNavigator(), li.callSearchableSettingsList();
	}
	function refreshSettings() {
		refreshSettingsOverviewScreen(), refreshSettingsNavigator();
	}
	var Hs = s((() => {
		x(), pi(), ui();
	})), Us = /* @__PURE__ */ l({ SettingListRenderer: () => qs }), Ws, Gs, Ks, qs, Js = s((() => {
		D(), T(), O(), E(), qn(), {partial: Ws, relative: Gs, last: Ks} = C, qs = proxify(function() {
			var [e] = lookupModule(w("SettingsList").and(C(Ws([
				mn,
				hn,
				Gs(1)
			])).and(C(Ks([k])))).keyAs("huecord.discord.modules.settings.renderer.SettingListRenderer"));
			if (e) return qs = e;
		}, { hint: {} });
	})), Ys = /* @__PURE__ */ l({ discord: () => sc }), Xs, DiscordActions, Zs, DiscordCommonConstants, Qs, DiscordCommonFlux, $s, DiscordCommonLogger, ec, DiscordCommonTokens, tc, DiscordDesign, nc, DiscordFlux, rc, DiscordModulesMainTabsV2, ic, DiscordNative, ac, DiscordUtilsFinders, oc, DiscordUtilsMetroSubscriptions, sc, cc = s((() => {
		Wr(), E(), pc(), DiscordActions = () => Xs ??= (B(), f(Ho)), DiscordCommonConstants = () => Zs ??= (ns(), f(Zo)), DiscordCommonFlux = () => Qs ??= ($n(), f(Jn)), DiscordCommonLogger = () => $s ??= (os(), f(rs)), DiscordCommonTokens = () => ec ??= (eo(), f(Qa)), DiscordDesign = () => tc ??= (R(), f(fo)), DiscordFlux = () => nc ??= (vs(), f(_s)), DiscordModulesMainTabsV2 = () => rc ??= (Cs(), f(ys)), DiscordNative = () => ic ??= (js(), f(ws)), DiscordUtilsFinders = () => ac ??= (Fs(), f(Ps)), DiscordUtilsMetroSubscriptions = () => oc ??= (Ns(), f(Ms)), sc = defineLazyProperties({
			common: defineLazyProperties({
				appStartPerformance: (Ls(), f(Is)),
				importTracker: (Za(), f(Xa)),
				utils: (Bs(), f(Rs))
			}, {
				constants: function constants() {
					return guardIndexInitialized("Discord.common.constants"), DiscordCommonConstants();
				},
				flux: function flux() {
					return guardIndexInitialized("Discord.common.flux"), DiscordCommonFlux();
				},
				logger: function logger() {
					return guardIndexInitialized("Discord.common.logger"), DiscordCommonLogger();
				},
				tokens: function tokens() {
					return guardIndexInitialized("Discord.common.tokens"), DiscordCommonTokens();
				}
			}),
			modules: defineLazyProperties({}, {
				mainTabsV2: function mainTabsV2() {
					return DiscordModulesMainTabsV2();
				},
				settings: function settings() {
					return {
						...(Hs(), f(Vs)),
						renderer: (Js(), f(Us))
					};
				}
			}),
			utils: { modules: {
				finders: DiscordUtilsFinders(),
				metro: { subscriptions: DiscordUtilsMetroSubscriptions() }
			} }
		}, {
			actions: function actions() {
				return guardIndexInitialized("Discord.actions"), withResolvedReads(DiscordActions(), {
					ActionSheetActionCreatorsModuleId: "ActionSheetActionCreators",
					AlertActionCreatorsModuleId: "AlertActionCreators",
					ToastActionCreatorsModuleId: "ToastActionCreators"
				});
			},
			flux: function flux() {
				return DiscordFlux();
			},
			design: function design() {
				return guardIndexInitialized("Discord.design"), DiscordDesign();
			},
			native: function native() {
				return DiscordNative();
			}
		});
	}));
	//#endregion
	//#region lib/plugins/src/apis/index.ts
	function guardIndexInitialized(e) {
		if (!isModuleInitialized(0)) throw Error(`Cannot access ${e} API before the init phase: Index module (ID 0) must be initialized first.\nPlace your accessing code in the \`init() { ... }\` block or use \`onModuleInitialized(0, () => { ... })\` to ensure that the index module is initialized before accessing the API.`);
	}
	function spreadDescriptors(e, t) {
		return Object.defineProperties(t, Object.getOwnPropertyDescriptors(e));
	}
	var lc, Components, uc, dc, fc, pc = s((() => {
		vi(), Ye(), tn(), Wr(), Ea(), Aa(), Ma(), Ia(), co(), Components = () => lc ??= (Vo(), f(Bo)), dc = /* @__PURE__ */ n(() => uc ??= (cc(), f(Ys)), "Discord"), fc = defineLazyProperties({
			modules: ka,
			patcher: en,
			plugins: ja,
			react: Fa,
			assets: mi,
			externals: Ta,
			utils: so
		}, {
			components: function components() {
				return guardIndexInitialized("Components"), Components();
			},
			discord: function discord() {
				return dc().discord;
			}
		});
	}));
	//#endregion
	//#region lib/plugins/src/_internal/decorators.ts
	function addPluginApiDecorator(e, t, n) {
		var r = e.get(t);
		r || (r = [], e.set(t, r)), r.push(n);
	}
	function decoratePluginApi(e, t, n) {
		if (!mc.has(t)) for (var r of mc) {
			var i = e.get(r);
			if (i) for (var a of i) a(t, n.options);
		}
		var o = getPluginDependencies(t), { handleError: s } = n;
		for (var c of o) {
			n.linkedDependencies.add(c.manifest.id);
			var l = e.get(c);
			if (l) {
				var { handleError: u } = getInternalPluginMeta(c);
				try {
					for (var d of l) {
						var f = d(t, n.options);
						typeof f == "function" && t.api.cleanup(f);
					}
				} catch (e) {
					u(e), s(e);
				}
			}
		}
	}
	var mc, hc, gc, _c, vc = s((() => {
		U(), mc = /* @__PURE__ */ new Set(), hc = /* @__PURE__ */ new WeakMap(), gc = /* @__PURE__ */ new WeakMap(), _c = /* @__PURE__ */ new WeakMap();
	}));
	//#endregion
	//#region lib/plugins/src/_internal/dependency-graph.ts
	function hasGraphableDependencies(e) {
		var t = e.manifest.dependencies;
		if (!t) return !1;
		for (var n in t) if (!isReservedDependency(n)) return !0;
		return !1;
	}
	function computePendingNodes() {
		for (var e of Cc) isPluginStartable(e) && resolvePluginGraph(e);
		var t = [];
		for (var n of bc) mc.has(n) ? t.push(n) : Sc.unshift(n);
		for (var r of t) Sc.unshift(r);
		var i = new Set(Sc);
		for (var a of yc) orderAfterDependencies(a, i);
		Cc.clear(), bc.clear(), yc.clear(), xc.clear();
	}
	function orderAfterDependencies(e, t) {
		if (!(t.has(e) || xc.has(e))) {
			xc.add(e);
			for (var n of getPluginDependencies(e, !1)) orderAfterDependencies(n, t);
			t.add(e), Sc.push(e);
		}
	}
	function resolvePluginGraph(e) {
		if (hasGraphableDependencies(e)) {
			yc.add(e);
			for (var t of getPluginDependencies(e, !1)) hasGraphableDependencies(t) && yc.delete(t);
		} else bc.add(e);
	}
	var yc, bc, xc, Sc, Cc, wc = s((() => {
		U(), vc(), Tr(), yc = /* @__PURE__ */ new Set(), bc = /* @__PURE__ */ new Set(), xc = /* @__PURE__ */ new Set(), Sc = [], Cc = /* @__PURE__ */ new Set();
	})), V, Tc = s((() => {
		Bs(), V = new zs(), V.emitter.setMaxListeners(100);
	}));
	//#endregion
	//#region lib/plugins/src/_internal/store.ts
	function hydrateSlots(e, t, n) {
		Ec.setState({
			slots: e,
			activeSlot: t,
			bootSlot: n
		});
	}
	function addPlugin(e, t) {
		Ec.setState(function(n) {
			return {
				ids: n.ids.includes(e) ? n.ids : [...n.ids, e],
				defaultFlags: {
					...n.defaultFlags,
					[e]: t
				},
				status: {
					...n.status,
					[e]: 0
				}
			};
		});
	}
	function removePlugin(e) {
		Ec.setState(function(t) {
			var n = {};
			for (var r in t.slots) {
				var i = { ...t.slots[r] };
				delete i[e], n[r] = i;
			}
			var a = { ...t.status };
			delete a[e];
			var o = { ...t.defaultFlags };
			return delete o[e], {
				ids: t.ids.filter(function(t) {
					return t !== e;
				}),
				slots: n,
				defaultFlags: o,
				status: a
			};
		});
	}
	function resolveFlags(e, t, n) {
		return e.slots[t]?.[n] ?? e.defaultFlags[n] ?? 0;
	}
	function getFlags(e, t) {
		return resolveFlags(Ec.getState(), e, t);
	}
	function getDefaultFlags(e) {
		return Ec.getState().defaultFlags[e] ?? 0;
	}
	function getBootFlags(e) {
		var t = Ec.getState();
		return resolveFlags(t, t.bootSlot, e);
	}
	function setFlags(e, t, n) {
		return Ec.getState().slots[e]?.[t] !== n && (Ec.setState(function(r) {
			return { slots: withFlags(r, e, t, n) };
		}), !0);
	}
	function withFlags(e, t, n, r) {
		return {
			...e.slots,
			[t]: {
				...e.slots[t],
				[n]: r
			}
		};
	}
	function getStatus(e) {
		return Ec.getState().status[e] ?? 0;
	}
	function setStatus(e, t) {
		Ec.setState(function(n) {
			return { status: {
				...n.status,
				[e]: t
			} };
		});
	}
	var Ec, Dc = s((() => {
		oa(), Ec = aa(function() {
			return {
				ids: [],
				slots: {},
				defaultFlags: {},
				activeSlot: "",
				bootSlot: "",
				status: {}
			};
		});
	}));
	//#endregion
	//#region lib/plugins/src/_internal/state.ts
	function isPluginEnabledInActiveSlot(e) {
		return !!(getFlags(Nc, e.manifest.id) & Oc.Enabled);
	}
	function isPluginRequiredByUserInActiveSlot(e) {
		return !!(getFlags(Nc, e.manifest.id) & Oc.RequiredByUser);
	}
	function isPluginEnabledByDefault(e) {
		return !!(getDefaultFlags(e.manifest.id) & Oc.Enabled);
	}
	function pluginStateToFlags(e) {
		return (e.enabled ? Oc.Enabled : 0) | (e.pendingReload ? Oc.PendingReload : 0) | (e.startedLate ? Oc.StartedLate : 0) | (e.requiredByUser ? Oc.RequiredByUser : 0);
	}
	function flagsToPluginState(e) {
		return {
			enabled: !!(e & Oc.Enabled),
			pendingReload: !!(e & Oc.PendingReload),
			startedLate: !!(e & Oc.StartedLate),
			requiredByUser: !!(e & Oc.RequiredByUser)
		};
	}
	function applyFlagsFromNative(e, t) {
		var n = H.get(e);
		n && adoptSlotFlags(Pc, e, getInternalPluginMeta(n).flags & ~kc | t);
	}
	function adoptSlotFlags(e, t, n) {
		var r = H.get(t);
		r && setFlags(e, t, n) && V.emit("stateUpdate", r);
	}
	function addPluginFlags(e, t) {
		var { id: n } = e.manifest, r = getInternalPluginMeta(e).flags, i = r | t;
		if (i !== r) {
			if ((i & kc) === (r & kc)) {
				adoptSlotFlags(Pc, n, i);
				return;
			}
			var a = callPluginSystemMethodSync(Ac, [
				Pc,
				n,
				flagsToPluginState(i)
			]);
			adoptSlotFlags(Pc, n, i & ~kc | pluginStateToFlags(a));
		}
	}
	function adoptPluginFlags(e, t) {
		var { id: n } = e.manifest;
		adoptSlotFlags(Pc, n, getInternalPluginMeta(e).flags | t);
	}
	async function writePluginEnabledState(e, t, n) {
		await callPluginSystemMethod("huecord.plugins.setEnabled", [
			e.manifest.id,
			t,
			n
		]);
	}
	async function deleteStorageForPlugin(e) {
		var t = Br(e.manifest.id);
		await exists(t) && await rm(t);
	}
	function setActiveSlot(e, t) {
		callPluginSystemMethodSync("huecord.plugins.states.setActiveSlot", [e, t]);
	}
	function requestNextBootDefaultsOnly() {
		setActiveSlot(Nr, !0);
	}
	var Oc, kc, Ac, jc, Mc, Nc, Pc, Fc, Ic, Lc, Rc = s((() => {
		for (var e in ie(), gr(), Hr(), Rr(), Tc(), Ar(), Vc(), Dc(), Oc = j, kc = Oc.Enabled | Oc.RequiredByUser | Oc.PendingReload | Oc.StartedLate, Ac = "huecord.plugins.states.update", jc = callPluginSystemMethodSync("huecord.plugins.states.getSlots", []), Mc = callPluginSystemMethodSync("huecord.plugins.states.read", []), Nc = jc.active, Pc = jc.oneShot ?? jc.active, Fc = Pc === Nr, Ic = {}, Mc) {
			for (var t in Lc = {}, Mc[e]) Lc[t] = pluginStateToFlags(Mc[e][t]);
			Ic[e] = Lc;
		}
		Ic[Nc] ??= {}, Ic[Pc] ??= {}, hydrateSlots(Ic, Nc, Pc), registerJSMethod(Ac, function(e, t, n) {
			var r = pluginStateToFlags(n);
			e === Pc ? applyFlagsFromNative(t, r) : adoptSlotFlags(e, t, r);
		}), registerJSMethod("huecord.plugins.events.pluginErrored", function(e, t) {
			var n = H.get(e);
			n && (getInternalPluginMeta(n).nativeErrors = Object.freeze(t), V.emit("metadataUpdate", n));
		});
	}));
	//#endregion
	//#region lib/plugins/src/_internal/lifecycles.ts
	async function handlePluginError(e, t, n) {
		t.errors.push(e), nativeLoggingHook(`\u001b[31mPlugin "${t.manifest.id}" encountered an error: ${isPluginSystemErrorPayload(e) ? formatPluginSystemErrorPayload(e) : getErrorStack(e)}\u001b[0m`, 2), t.api?.logger?.error("Plugin encountered an error", e);
		var r = getInternalPluginMeta(t);
		n && !isPluginEssential(r) && (addPluginFlags(t, j.Failed), r.status ? r.status & A.Stopping || await stopPlugin(t).catch(function() {}) : await callPluginSystemMethod("huecord.plugins.stop", [t.manifest.id]).catch(function() {}));
	}
	function resolvePluginOptions(e, t) {
		var { optionsFactory: n } = t;
		if (!n) return !0;
		try {
			var r = n();
			return t.optionsFactory = void 0, t.options = r, e.lifecycles.preInit = r.preInit, e.lifecycles.init = r.init, e.lifecycles.start = r.start, e.lifecycles.stop = r.stop, e.SettingsComponent = r.SettingsComponent, !0;
		} catch (n) {
			return t.optionsRetried ? (t.optionsFactory = void 0, t.handleError(n), !1) : (t.optionsRetried = !0, nativeLoggingHook(`\u001b[33mPlugin "${e.manifest.id}" could not load yet, retrying in the next stage: ${getErrorStack(n)}\u001b[0m`, 1), !1);
		}
	}
	function tryPreparePluginPreInit(e) {
		var t = getInternalPluginMeta(e);
		return t.apiLevel >= Ir.PreInit ? !0 : resolvePluginOptions(e, t) ? (e.errors = [], e.api = {
			cleanup: function cleanup(...e) {
				t.cleanups.push(...e);
			},
			plugin: e,
			unscoped: fc,
			decorate: function decorate(t) {
				addPluginApiDecorator(hc, e, t);
			}
		}, decoratePluginApi(hc, e, t), t.apiLevel = Ir.PreInit, !0) : !1;
	}
	function tryPreparePluginInit(e) {
		var t = getInternalPluginMeta(e);
		if (!(t.apiLevel >= Ir.Init)) {
			var n = e.api;
			n.decorate = function(t) {
				addPluginApiDecorator(gc, e, t);
			}, decoratePluginApi(gc, e, t), t.apiLevel = Ir.Init;
		}
	}
	function tryPreparePluginStart(e) {
		var t = getInternalPluginMeta(e);
		if (!(t.apiLevel >= Ir.Start)) {
			var n = e.api;
			n.decorate = function(t) {
				addPluginApiDecorator(_c, e, t);
			}, decoratePluginApi(_c, e, t), t.apiLevel = Ir.Start;
		}
	}
	async function disablePluginInActiveSlot(e) {
		if (!isPluginEnabledInActiveSlot(e)) throw Error(`O plugin "${e.manifest.id}" não está ativado`);
		var t = getInternalPluginMeta(e);
		if (isPluginEssential(t)) throw Error(`O plugin "${e.manifest.id}" é essencial e não pode ser desativado`);
		await Promise.all(getPluginDependents(e).map(function(e) {
			if (isPluginEnabledInActiveSlot(e)) return disablePluginInActiveSlot(e);
		})), t.status && !(t.status & A.Stopping) && await stopPlugin(e), await writePluginEnabledState(e, !1, !1), adoptSlotFlags(Pc, e.manifest.id, t.flags & ~j.Enabled);
	}
	async function enablePluginInActiveSlot(e, t) {
		if (isPluginEnabledInActiveSlot(e)) throw Error(`O plugin "${e.manifest.id}" já está ativado`);
		await Promise.all(getPluginDependencies(e).map(function(e) {
			if (!isPluginEnabledInActiveSlot(e)) return enablePluginInActiveSlot(e, !1);
		})), await writePluginEnabledState(e, !0, t), adoptPluginFlags(e, j.Enabled);
		var { flags: n } = getInternalPluginMeta(e);
		n & j.Failed && adoptSlotFlags(Pc, e.manifest.id, n & ~j.Failed);
	}
	async function runPluginLate(e) {
		if (Fc) throw Error(`Não é possível iniciar o plugin "${e.manifest.id}" enquanto só os plugins padrão estão em uso. Recarregue para aplicar as alterações.`);
		if (requirePluginStartableState(e), getInternalPluginMeta(e).status & A.Started) throw Error(`O plugin "${e.manifest.id}" já foi iniciado`);
		Sc.length = 0, Cc.add(e), computePendingNodes();
		for (var t of Sc.filter(isPluginStopped)) adoptPluginFlags(t, j.StartedLate), await callPluginSystemMethod("huecord.plugins.restart", [t.manifest.id]), getInternalPluginMeta(t).nativeErrors = Object.freeze([]), V.emit("metadataUpdate", t), await preInitPlugin(t), await initPlugin(t), await startPlugin(t), isPluginFailed(t) || V.emit("liveChange", t);
	}
	async function preInitPlugin(e) {
		requirePluginStartableState(e);
		var { manifest: { id: t } } = e, n = getInternalPluginMeta(e);
		if (n.status & (A.PreIniting | A.PreInited)) throw Error(`Plugin preInit lifecycle for "${t}" is already running`);
		if (!tryPreparePluginPreInit(e)) {
			isPluginFailed(e) || (n.preInitDeferred = !0);
			return;
		}
		var { lifecycles: r } = e, { promises: i, handleError: a } = getInternalPluginMeta(e), o = !1;
		try {
			if (!r.preInit) return;
			n.status |= A.PreIniting;
			try {
				var s = r.preInit.apply(e, [e.api]);
				i.push(s), await s;
			} catch (e) {
				o = !0, await a(e);
			} finally {
				n.status &= ~A.PreIniting;
			}
		} finally {
			o || (n.status |= A.PreInited);
		}
	}
	async function initPlugin(e) {
		requirePluginStartableState(e);
		var { manifest: { id: t } } = e, n = getInternalPluginMeta(e);
		if (n.status & (A.Initing | A.Inited)) throw Error(`Plugin init lifecycle for "${t}" is already running`);
		if (!(n.preInitDeferred && (n.preInitDeferred = !1, await preInitPlugin(e), isPluginFailed(e))) && tryPreparePluginPreInit(e)) {
			tryPreparePluginInit(e);
			var { lifecycles: r } = e, { promises: i, handleError: a } = n, o = !1;
			try {
				if (!r.init) return;
				n.status |= A.Initing;
				try {
					var s = r.init.apply(e, [e.api]);
					i.push(s), await s;
				} catch (e) {
					o = !0, await a(e);
				} finally {
					n.status &= ~A.Initing;
				}
			} finally {
				o || (n.status |= A.Inited);
			}
		}
	}
	async function startPlugin(e) {
		requirePluginStartableState(e);
		var { manifest: { id: t } } = e, n = getInternalPluginMeta(e);
		if (n.status & (A.Starting | A.Started)) throw Error(`Plugin start lifecycle for "${t}" is already running`);
		if (tryPreparePluginPreInit(e)) {
			tryPreparePluginInit(e), tryPreparePluginStart(e);
			var { lifecycles: r } = e, { promises: i, handleError: a } = getInternalPluginMeta(e), o = !1;
			try {
				if (!r.start) return;
				n.status |= A.Starting;
				try {
					var s = r.start.apply(e, [e.api]);
					i.push(s), await s;
				} catch (e) {
					o = !0, await a(e);
				} finally {
					n.status &= ~A.Starting;
				}
			} finally {
				o || (n.status |= A.Started);
			}
		}
	}
	async function stopPlugin(e, t = !0) {
		var { manifest: { id: n } } = e, r = getInternalPluginMeta(e);
		if (isPluginStopped(e)) throw Error(`O plugin "${n}" não está rodando`);
		if (isPluginEssential(r)) throw Error(`O plugin "${n}" é essencial e não pode ser parado`);
		if (r.status & A.Stopping) throw Error(`O plugin "${n}" já está sendo parado`);
		var { lifecycles: i } = e, { promises: a, handleError: o } = r;
		r.status & (A.PreIniting | A.Initing | A.Starting) && await Promise.race([!isPluginErrored(e) && Promise.all(a), sleepReject(Fr, "O plugin demorou demais para responder e foi parado à força")]).catch(function(t) {
			return addPluginFlags(e, j.PendingReload), o(t);
		}), await Promise.all(getLinkedDependents(e).map(function(e) {
			return stopPlugin(e);
		})), r.status |= A.Stopping;
		try {
			i.stop && await Promise.race([i.stop.apply(e, [e.api]), sleepReject(Fr, "O plugin demorou demais para parar e foi parado à força")]);
		} catch (e) {
			await o(e);
		} finally {
			await cleanupPlugin(e), e.api = void 0, r.apiLevel = Ir.None, r.promises.length = 0, r.cleanups.length = 0, r.linkedDependencies.clear(), r.status = 0;
		}
		isPluginFailed(e) || V.emit("liveChange", e), t && await callPluginSystemMethod("huecord.plugins.stop", [n]);
	}
	async function cleanupPlugin(e) {
		var t = getInternalPluginMeta(e);
		async function handleStopError(n) {
			return addPluginFlags(e, j.PendingReload), t.handleError(n);
		}
		var n = [];
		for (var r of t.cleanups) try {
			n.push(r());
		} catch (e) {
			await handleStopError(e);
		}
		await Promise.all(n);
	}
	var zc = s((() => {
		ie(), m(), Ya(), pc(), Rr(), vc(), Wc(), wc(), Tc(), kr(), Ar(), Uc(), Vc(), Rc(), registerJSMethod("huecord.plugins.stopping", async function(e) {
			var t = H.get(e);
			t && !isPluginStopped(t) && await stopPlugin(t, !1);
		});
	}));
	//#endregion
	//#region lib/plugins/src/_internal/registry.ts
	function registerPlugin(e, t, n) {
		return register$1(e, t, n, 0);
	}
	function registerInternalPlugin(e, t, n = defaultFlagsOf(e), r = internalFlagsOf(e)) {
		return register$1(completeInternalManifest(e, Pr), t, n, r);
	}
	function defaultFlagsOf(e) {
		return isEnabledByDefault(e) ? j.Enabled : 0;
	}
	function internalFlagsOf(e) {
		return Lr.Internal | (e.essential ? Lr.Essential : 0) | (e.api ? Lr.API : 0);
	}
	function registerInternalManifest(e) {
		var t = defaultFlagsOf(e), n = internalFlagsOf(e), r = completeInternalManifest(e, Pr), { id: i } = r;
		if (H.has(i)) throw Error(`Plugin with ID "${i}" already registered`);
		return create(r, void 0, t, n, !1);
	}
	function register$1(e, t, n, r) {
		var i = H.get(e.id);
		if (i) {
			var a = getInternalPluginMeta(i);
			if (r & Lr.Internal && !isPluginInternal(a)) return e.id;
			if (a.attached) throw Error(`Plugin "${e.id}" already attached`);
			if (!(r & Lr.Internal)) throw Error(`Plugin "${e.id}" is already registered as an internal plugin`);
			return attach(i, a, t);
		}
		return create(e, t, n, r, !0);
	}
	function attach(e, t, n) {
		var { id: r } = e.manifest, i = typeof n == "function" ? void 0 : n;
		return e.lifecycles.preInit = i?.preInit, e.lifecycles.init = i?.init, e.lifecycles.start = i?.start, e.lifecycles.stop = i?.stop, e.SettingsComponent = i?.SettingsComponent, t.options = i ?? {}, t.optionsFactory = typeof n == "function" ? n : void 0, t.attached = !0, index(e, t), r;
	}
	function create(e, t, n, r, i) {
		var a = typeof t == "function" ? t : void 0, o = typeof t == "function" ? void 0 : t, { id: s } = e;
		addPlugin(s, n);
		var c = {
			errors: [],
			manifest: e,
			lifecycles: {
				preInit: o?.preInit,
				init: o?.init,
				start: o?.start,
				stop: o?.stop
			},
			SettingsComponent: o?.SettingsComponent,
			get startedLate() {
				return isPluginStartedLate(c);
			},
			disable: function disable() {
				return disablePluginInActiveSlot(c);
			},
			stop: function stop() {
				return stopPlugin(c);
			},
			reportError: function reportError(e) {
				return handlePluginError(e, c, !1);
			},
			requireReload: function requireReload() {
				addPluginFlags(c, j.PendingReload);
			},
			api: void 0
		}, l = {
			attached: i,
			cleanups: [],
			nativeErrors: Object.freeze([]),
			promises: [],
			iflags: r,
			apiLevel: Ir.None,
			unsatisfiedOptionalDependencies: /* @__PURE__ */ new Set(),
			linkedDependencies: /* @__PURE__ */ new Set(),
			handleError: function handleError(e) {
				return handlePluginError(e, c, !0);
			},
			options: o ?? {},
			optionsFactory: a,
			get status() {
				return getStatus(s);
			},
			set status(e) {
				setStatus(s, e), V.emit("statusUpdate", c);
			},
			get flags() {
				return getBootFlags(s);
			}
		};
		return Bc.set(c, l), H.set(s, c), i && index(c, l), s;
	}
	function index(e, t) {
		t.iflags & Lr.API ? (bc.add(e), mc.add(e)) : isPluginEnabled(e) && Cc.add(e), V.emit("register", e, t.options);
	}
	function unregisterPlugin(e, t = !1) {
		Cc.delete(e), bc.delete(e), mc.delete(e), H.delete(e.manifest.id), t || removePlugin(e.manifest.id), V.emit("unregister", e);
	}
	function getInternalPluginMeta(e) {
		var t = Bc.get(e);
		if (!t) throw Error(`Plugin "${e.manifest.id}" has no internal metadata, is it registered?`);
		return t;
	}
	var H, Bc, Vc = s((() => {
		Rr(), vc(), wc(), Tc(), zc(), Tr(), Uc(), Rc(), Dc(), H = /* @__PURE__ */ new Map(), Bc = /* @__PURE__ */ new WeakMap(), n(register$1, "register");
	}));
	//#endregion
	//#region lib/plugins/src/_internal/predicates.ts
	function isPluginEnabled(e) {
		return !!(getInternalPluginMeta(e).flags & Hc.Enabled);
	}
	function isPluginStartedLate(e) {
		return !!(getInternalPluginMeta(e).flags & Hc.StartedLate);
	}
	function isPluginEssential({ iflags: e }) {
		return !!(e & Lr.Essential);
	}
	function isPluginInternal({ iflags: e }) {
		return !!(e & Lr.Internal);
	}
	function hasPluginStub({ hasStub: e }) {
		return !!e;
	}
	function isPluginErrored(e) {
		return e.errors.length > 0 || getInternalPluginMeta(e).nativeErrors.length > 0;
	}
	function isPluginStarted(e) {
		return !!(getInternalPluginMeta(e).status & A.Started);
	}
	function isPluginStopped(e) {
		return getInternalPluginMeta(e).status === 0;
	}
	function isPluginPendingReload(e) {
		return !!(getInternalPluginMeta(e).flags & Hc.PendingReload);
	}
	function isPluginPendingUpdate(e) {
		return !!(getInternalPluginMeta(e).flags & Hc.PendingUpdate);
	}
	function isPluginFailed(e) {
		return !!(getInternalPluginMeta(e).flags & Hc.Failed);
	}
	function isPluginAttached(e) {
		return getInternalPluginMeta(e).attached;
	}
	function requirePluginStartableState(e) {
		if (!isPluginAttached(e)) throw Error(`O plugin "${e.manifest.id}" não tem implementação`);
		if (!isPluginEnabled(e)) throw Error(`O plugin "${e.manifest.id}" não está ativado`);
		if (isPluginPendingReload(e)) throw Error(`O plugin "${e.manifest.id}" precisa recarregar antes de ser iniciado de novo`);
		if (isPluginFailed(e)) throw Error(`Não foi possível carregar o plugin "${e.manifest.id}" nesta sessão (recarregue para tentar de novo)`);
	}
	function isPluginStartable(e) {
		try {
			return requirePluginStartableState(e), !0;
		} catch {
			return !1;
		}
	}
	var Hc, Uc = s((() => {
		Rr(), Vc(), Hc = j;
	}));
	//#endregion
	//#region lib/plugins/src/_internal/dependencies.ts
	function getPluginDependencies(e, t = !0) {
		var { dependencies: n, id: r } = e.manifest, i = [], { unsatisfiedOptionalDependencies: a } = getInternalPluginMeta(e);
		if (n) for (var [o, s] of Object.entries(n)) {
			var c = H.get(o);
			if (c) (!s.optional || isPluginEnabledInActiveSlot(c) && !a.has(o)) && i.push(c);
			else if (!s.optional && t) throw Error(`Plugin "${r}" depends on unregistered plugin "${o}"`);
		}
		return i;
	}
	function getMissingPluginDependencies(e) {
		var { dependencies: t } = e.manifest;
		if (!t) return [];
		var n = [];
		for (var [r, i] of Object.entries(t)) !i.optional && !H.has(r) && n.push(r);
		return n;
	}
	function getPluginDependents(e, t = !1) {
		var { id: n } = e.manifest, r = [], i = isPluginEnabledInActiveSlot(e);
		for (var a of H.values()) {
			var o = a.manifest.dependencies?.[n];
			o && (o.optional ? t && i && !getInternalPluginMeta(a).unsatisfiedOptionalDependencies.has(n) && r.push(a) : r.push(a));
		}
		return r;
	}
	function getLinkedDependents(e) {
		var { id: t } = e.manifest, n = [];
		for (var r of H.values()) {
			var i = r.manifest.dependencies?.[t];
			i && (isPluginStopped(r) || (!i.optional || getInternalPluginMeta(r).linkedDependencies.has(t)) && n.push(r));
		}
		return n;
	}
	function getLinkedOptionalDependents(e) {
		var { id: t } = e.manifest;
		return getLinkedDependents(e).filter(function(e) {
			return e.manifest.dependencies?.[t]?.optional;
		});
	}
	function getUnsatisfiedPluginDependencies(e) {
		var { unsatisfiedOptionalDependencies: t } = getInternalPluginMeta(e);
		return Object.keys(e.manifest.dependencies ?? {}).filter(function(e) {
			return t.has(e) || !H.has(e);
		});
	}
	function getUnusedPluginDependencies(e) {
		for (var t = /* @__PURE__ */ new Set([e]), n = [], r = function isUnused(e) {
			return !t.has(e) && isPluginEnabledInActiveSlot(e) && !isPluginRequiredByUserInActiveSlot(e) && !isPluginEnabledByDefault(e) && getPluginDependents(e, !0).every(function(e) {
				return t.has(e) || !isPluginEnabledInActiveSlot(e);
			});
		}, i = !0; i;) {
			i = !1;
			for (var a of t) for (var o of getPluginDependencies(a, !1)) r(o) && (t.add(o), n.push(o), i = !0);
		}
		return n;
	}
	function getRelinkableDependents(e) {
		var { id: t } = e.manifest, n = [];
		for (var r of H.values()) if (r.manifest.dependencies?.[t]?.optional && !isPluginStopped(r)) {
			var i = getInternalPluginMeta(r);
			i.linkedDependencies.has(t) || i.unsatisfiedOptionalDependencies.has(t) || n.push(r);
		}
		return n;
	}
	var Wc = s((() => {
		Uc(), Vc(), Rc();
	}));
	//#endregion
	//#region lib/plugins/src/_internal/repositories.ts
	function registerRepositoryEvents() {
		registerJSMethod("huecord.plugins.events.downloadProgress", function(e) {
			Gc.emit("downloadProgress", e);
		}), registerJSMethod("huecord.plugins.events.repoStateUpdate", function(e) {
			Gc.emit("repoState", e);
		});
	}
	function listRepos() {
		return callPluginSystemMethod("huecord.plugins.repos.list", []);
	}
	function setRepos(e) {
		return callPluginSystemMethod("huecord.plugins.repos.set", [e]);
	}
	function refreshRepo(e) {
		return callPluginSystemMethod("huecord.plugins.repos.refresh", [e]);
	}
	async function refreshAllRepos() {
		var e = await listRepos(), t = [], n = [];
		return await Promise.all(e.filter(function(e) {
			return !e.internal && e.enabled;
		}).map(function(e) {
			return refreshRepo(e.url).then(function(e) {
				t.push(e);
			}, function(t) {
				n.push({
					url: e.url,
					error: t
				});
			});
		})), {
			refreshed: t,
			errors: n
		};
	}
	function listRepoPlugins(e) {
		return callPluginSystemMethod("huecord.plugins.repos.listPlugins", [e]);
	}
	function planInstall(e, t) {
		return callPluginSystemMethod("huecord.plugins.planInstall", [e, t ?? null]);
	}
	function setPluginHeld(e, t) {
		return callPluginSystemMethod("huecord.plugins.setHeld", [e, t]);
	}
	function installFromRepo(e) {
		return callPluginSystemMethod("huecord.plugins.install", [e]);
	}
	function listUpdates() {
		return callPluginSystemMethod("huecord.plugins.listUpdates", []);
	}
	function breakingIssuesOf(e, t) {
		return e.warnings.filter(function(e) {
			return e.type === "conflict" || e.type === "breaks" && !(e.fixedBy && t.has(e.fixedBy));
		});
	}
	function selectSafeUpdates(e) {
		for (var t = new Set(e.filter(function(e) {
			return !e.blocker;
		}).map(function(e) {
			return e.id;
		})), n = !0; n;) {
			n = !1;
			for (var r of e) t.has(r.id) && breakingIssuesOf(r, t).length && (t.delete(r.id), n = !0);
		}
		return t;
	}
	async function updatePlugins(e) {
		var t = [], n = [], r = [];
		return await Promise.all([...e].map(async function(e) {
			try {
				var i = await installFromRepo(await planInstall(e, { skipMissingOptionals: !0 }));
				t.push(...i.installed), n.push(...i.pending);
			} catch (t) {
				r.push({
					id: e,
					error: t
				});
			}
		})), {
			installed: t,
			pending: n,
			errors: r
		};
	}
	async function updateAllPlugins() {
		return updatePlugins(selectSafeUpdates(await listUpdates()));
	}
	var Gc, Kc = s((() => {
		Bs(), ie(), Ar(), Gc = new zs();
	}));
	//#endregion
	//#region lib/plugins/src/_internal/script.ts
	function assertIsFunction(e, t) {
		if (typeof t != "function") throw Error(`${e} must be a function, got ${typeof t}`);
	}
	function createOptionsFactory(e, t) {
		return t ? function() {
			var n = Function("huecord", "plugin", `return ${t}\n//# sourceURL=HueCord:Plugin:${e}`)(fc, function(e) {
				return e;
			})?.default;
			if (typeof n != "object" || !n) throw Error("Plugin options must be an object");
			if (n.SettingsComponent !== void 0 && typeof n.SettingsComponent != "function") throw Error("SettingsComponent must be a function React component");
			for (var r of [
				"preInit",
				"init",
				"start"
			]) n[r] !== void 0 && assertIsFunction(r, n[r]);
			return n;
		} : function() {
			return {};
		};
	}
	var qc = s((() => {
		pc();
	}));
	//#endregion
	//#region lib/plugins/src/_internal/external-plugins.ts
	function registerInstalledPlugin(e) {
		try {
			registerExternalPlugin(e);
		} catch (e) {
			V.emit("install", { error: toPluginSystemErrorPayload(e) });
			return;
		}
		V.emit("install", {
			error: !1,
			manifest: e.manifest,
			updated: !1,
			pending: !1
		});
	}
	function registerExternalPlugins() {
		registerJSMethod("huecord.plugins.events.pluginInstallResult", async function installedHandler(e) {
			if (e.error !== !1) {
				V.emit("install", { error: e.error });
				return;
			}
			registerInstalledPlugin(e.plugin);
		}), registerJSMethod("huecord.plugins.events.pluginUpdated", async function updatePendingHandler({ id: e, version: t }) {
			var n = H.get(e);
			n && (getInternalPluginMeta(n).pendingVersion = t, addPluginFlags(n, j.PendingUpdate), V.emit("metadataUpdate", n)), V.emit("install", {
				error: !1,
				pending: !0,
				id: e,
				version: t
			});
		}), registerJSMethod("huecord.plugins.events.pluginInstallFileReady", function(e) {
			V.emit("installReady", e);
		}), registerJSMethod("huecord.plugins.events.dependenciesUpdated", function(e) {
			for (var t of H.values()) {
				var n = e.unsatisfiedOptionalDependencies[t.manifest.id];
				n && (getInternalPluginMeta(t).unsatisfiedOptionalDependencies = new Set(n));
			}
		}), registerRepositoryEvents();
		var e = callPluginSystemMethodSync("huecord.plugins.list", []);
		if (e) for (var t of e) try {
			var n = H.get(t.manifest.id);
			if (n) {
				if (t.internal) {
					applyNativeDescriptor(n, t);
					continue;
				}
				unregisterPlugin(n, !0);
			}
			registerExternalPlugin(t);
		} catch (e) {
			nativeLoggingHook(`\u001b[31mFailed to register external plugin "${t.manifest.id}": ${getErrorStack(e)}\u001b[0m`, 2);
		}
	}
	function applyNativeDescriptor(e, t) {
		var n = getInternalPluginMeta(e);
		n.source = t.source, n.hasStub = t.hasStub, t.unsatisfiedOptionalDependencies && (n.unsatisfiedOptionalDependencies = new Set(t.unsatisfiedOptionalDependencies)), t.failed && (addPluginFlags(e, j.Failed), Cc.delete(e)), t.errors?.length && (n.nativeErrors = Object.freeze(t.errors));
	}
	function registerExternalPlugin(e) {
		var { manifest: t, script: n, internal: r, essential: i, enabledByDefault: a, api: o } = e;
		if (r && H.has(t.id)) {
			applyNativeDescriptor(H.get(t.id), e);
			return;
		}
		var s = r ? registerInternalPlugin(t, createOptionsFactory(t.id, n), i || a ? j.Enabled : 0, Lr.Internal | (i ? Lr.Essential : 0) | (o ? Lr.API : 0)) : registerPlugin(t, createOptionsFactory(t.id, n), a ? j.Enabled : 0);
		return applyNativeDescriptor(H.get(s), e), s;
	}
	async function setUpdatesPaused(e, t) {
		var n = getInternalPluginMeta(e);
		n.source = await setPluginHeld(e.manifest.id, t), V.emit("metadataUpdate", e);
	}
	async function uninstallExternalPlugin(e) {
		var t = getLinkedOptionalDependents(e);
		isPluginEnabledInActiveSlot(e) && await disablePluginInActiveSlot(e);
		var { restored: n } = await callPluginSystemMethod("huecord.plugins.uninstall", [e.manifest.id]);
		unregisterPlugin(e), n && registerInstalledPlugin(n), await Promise.all(t.map(function(e) {
			return runPluginLate(e).catch(b);
		}));
	}
	async function resyncPluginSources() {
		var e = await callPluginSystemMethod("huecord.plugins.list", []);
		if (e) for (var t of e) {
			var n = H.get(t.manifest.id);
			if (n) {
				var r = getInternalPluginMeta(n);
				r.source = t.source, V.emit("metadataUpdate", n);
			}
		}
	}
	function confirmInstallFile(e, t) {
		return callPluginSystemMethod("huecord.plugins.confirmInstallFile", [e, t]);
	}
	var Jc = s((() => {
		ie(), x(), m(), U(), wc(), Ar(), Kc(), qc();
	})), U = s((() => {
		pc(), Rr(), Wc(), Tc(), kr(), Jc(), zc(), Ar(), Uc(), Vc(), Rc();
	})), Yc = {
		id: "huecord.message-fix",
		name: "MessageFix",
		description: "Garante que toda mensagem enviada tenha um nonce.",
		i18n: { en: {
			name: "MessageFix",
			description: "Makes sure every sent message has a nonce."
		} },
		author: { name: "HueCord" },
		icon: "WrenchIcon",
		enabledByDefault: !0
	};
	//#endregion
	//#region src/plugins/start/message-fix/nonce.ts
	function createNonce(e) {
		return (BigInt(e) - Xc << 22n).toString();
	}
	function withNonce(e, t) {
		return {
			...e,
			nonce: e?.nonce ?? createNonce(t)
		};
	}
	function withNonceArgs(e, t) {
		var n = [...e];
		return n[3] = withNonce(e[3], t), Array.from(n);
	}
	var Xc, Zc = s((() => {
		Xc = 1420070400000n;
	})), Qc = s((() => {
		T(), U(), qa(), Zc(), registerInternalPlugin(Yc, { start({ cleanup: e }) {
			e(lazyModule(w("sendMessage", "receiveMessage")).instead("sendMessage", function(e, t) {
				return t.apply(this, withNonceArgs(e, Date.now()));
			}));
		} });
	})), $c = {
		id: "huecord.settings",
		name: "Configurações",
		description: "Interface de configurações do HueCord.",
		i18n: { en: {
			name: "Settings",
			description: "HueCord's settings interface."
		} },
		author: { name: "HueCord" },
		icon: "SettingsIcon",
		essential: !0
	};
	//#endregion
	//#region src/plugins/start/settings/sections.ts
	function cleanSections(e) {
		return e.filter(function(e) {
			return !rl(e);
		});
	}
	var el, tl, nl, rl, il = s((() => {
		el = /* @__PURE__ */ new Set(["Staff Settings", "Novidades"]), tl = /* @__PURE__ */ new Set([
			"SUPPORT",
			"UPLOAD_DEBUG_LOGS",
			"ACKNOWLEDGEMENTS",
			"SHOW_DEV_TOOLS",
			"DESIGN_SYSTEM",
			"APP_VERSION",
			"DEVICE_INFO",
			"CACHE_ACTIONS",
			"REACT_COMPILER",
			"CHANGELOG",
			"CHANGE_LOG",
			"SETTINGS_CHANGELOG"
		]), nl = function isHiddenSetting(e) {
			return tl.has(e) || e.startsWith("WHATS_NEW");
		}, rl = function isHidden({ label: e, settings: t }) {
			return el.has(e) || t.some(nl);
		};
	})), W, al, ol = s((() => {
		W = {
			HueCord: "HueCord",
			HueCordDiscord: "HueCordDiscord",
			HueCordSourceRepository: "HueCordSourceRepository",
			HueCordLicense: "HueCordLicense",
			Reload: "Reload",
			HueCordEnterRecoveryMode: "HueCordEnterRecoveryMode",
			HueCordVersion: "HueCordVersion",
			LoaderVersion: "LoaderVersion"
		}, al = { [W.HueCord]: "HueCord" };
	})), sl, cl, ll, ul = s((() => {
		sl = F(), zo(), cl = N(), ol(), ll = {
			parent: W.HueCord,
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, sl.jsx)(TableRowAssetIcon, { name: "Discord" });
			},
			useTitle: function useTitle() {
				return "Servidor do Discord";
			},
			useDescription: function useDescription() {
				return "https://discord.gg/AutoQuest";
			},
			onPress: function onPress() {
				cl.Linking.openURL("https://discord.gg/AutoQuest");
			},
			type: "pressable"
		};
	}));
	//#endregion
	//#region src/plugins/start/settings/definitions/HueCordLicenseSetting.tsx
	function LicenseAlert() {
		var { height: e } = (0, pl.useWindowDimensions)(), [t, n] = (0, fl.useState)(null);
		return (0, fl.useEffect)(function() {
			fetch("https://raw.githubusercontent.com/HueCord/huecord/main/LICENSE").then(function(e) {
				if (!e.ok) throw Error(`Failed to fetch license: ${e.statusText}`);
				return e.text();
			}).then(hl).then(n).catch(function() {
				fetch(ae).then(function(e) {
					return e.text();
				}).then(hl).then(n).catch(function(e) {
					console.error("Failed to fetch fallback license:", e), n("Não foi possível carregar a licença.");
				});
			});
		}, []), /*#__PURE__*/ (0, dl.jsx)(L.AlertModal, {
			title: "Licença",
			content: /*#__PURE__*/ (0, dl.jsx)(pl.ScrollView, {
				fadingEdgeLength: 32,
				style: { height: e * .75 },
				children: /*#__PURE__*/ (0, dl.jsx)(L.Text, {
					variant: "text-sm/medium",
					color: "text-muted",
					selectable: !0,
					style: { textAlign: "left" },
					children: t ?? "Carregando..."
				})
			}),
			actions: /*#__PURE__*/ (0, dl.jsx)(L.AlertActionButton, {
				text: "Fechar",
				variant: "secondary"
			})
		});
	}
	var dl, fl, pl, ml, hl, gl = s((() => {
		dl = F(), zo(), B(), R(), fl = /* @__PURE__ */ d(M(), 1), pl = N(), ce(), ol(), ml = {
			parent: W.HueCord,
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, dl.jsx)(TableRowAssetIcon, { name: "FileIcon" });
			},
			useTitle: function useTitle() {
				return "Licença";
			},
			onPress: function onPress() {
				z.openAlert("huecord-license", /*#__PURE__*/ (0, dl.jsx)(LicenseAlert, {}));
			},
			type: "pressable"
		}, hl = function trimStart(e) {
			return e.replaceAll(/^ +/gm, "");
		};
	})), _l, vl = s((() => {
		_l = "data:image/webp;base64,UklGRvgFAABXRUJQVlA4TOwFAAAvP8APEAYHbSNJkvnT3vf2CKQiKGDbduxt7ud53qTM0X6ZbRs1tvxbMdu2beX/Otu2bW9Z/s7419n2VgZTk/993veegH5JRtlxgz8cEyjcpGPkU2NBxRRWU9E2FSMUBkNFGfnKGJQWFaWXfKmL43F+1ekK21kSipFPMIiZ5Ha/4am0Te6o11P21gIx8jMaaLa/T7AkkU8eHidxkWP5TWlhiP2IQXbzGSaLwyQutm1c5JNxPMwsZ2oG4SfLyp7HuIRNlPE+bzgR87kpQMlro2Bnc5FLGJex/Ool5zpWZdNmP6XHfMmxuIwTMSVEXyIUXIFxTFr5xIlGGgw3Bavbz0sc45i0vKgA+gph4GbkMsYxL5vEoKgwVm1BZW236UdJLo3UFUBfIBTcjBpyk/KuSVACJXBzVCCQNT2ASaWRugLoIyLkZhQxjqkKQBmB55RBdjUXRUxEda1kT4RcgRrF0TxTIAYvUwZWUkcRE9E7LHKPgR1RQ46jupVAIL0vpMVtKGIauQLYLZoVdEkySnlfAULtnF3RnRNgkFuQYyLaEdgdBl5GjvLMtRwI/ZhGvI0cJdlsBSVXDOyEIsp8NgUhkkFOUaoqp332AXKgYGOl9m2qSssBBUosbKYsIUfXArsg1ADfyhJyVIJQJK14bgbQg5CL8dxkYBADk5CjLIlWIfSMgX2Qo5QZmhg5KMwWNUqfqONKu2i+WPqz8SEh1yJHju4CdkYEX8oSLhsBgxNdKBdHtSslilhS2k4IVZgrb9NnBaAHBiqyhBxNBwbfSEiJHEUcCGfuRhGltH2HzALmyJPQd5oJ1DLMnyhL+Vwg8JUYuBlFlGYMMIiBCkqJ6AQQPkSM5BKKaBoItUxDEWXJBkC/QzLY7yhxVKNBFLyAfOhXQ4A8Mp0KVZqpaY9i4DHkMpptKJDNIF+hxNELQOGRDrh0+jMhp6GIsvnWAErAMD0oi+hCEJ4sXWqnpqv5EeUnDExFqaUNGAWr+V+eiI559uItCjYUZeRoXxAYmIxSy0Rgz8YvpWckw8xDWUTngSYG2k5U3nj8QKHroPpHWu+YdGL8K7t+Q4t5B+eAJgpGaMjI0X6vPL1Fwermy+PoWBBIhutBWUTngPBM1KV725r5zxjYBKWWCjAyLX5BiaOHgT3h6HWF1m2zoMKFKD4RcgRylDSMBAoU1JBL6GvN5JlOuNT+jIE7UJRRt+FAYuAaFFHWbxWgj9QI2zZNxLRnRLNvUFpmaCIQA9siR472AeEZUKiElI8oWEm/jCK6CoQiWVwvyhx1EvodIVUUUcqWwKAoeB45yqLVCP0KmQG+R0nOTC1AKiF7IEeO7gT2FQb2QY4iugUYVGSGmilLsqTPSoR+gzDB17KEy4izGChRRI4eBuHMHC7y9OeVK+1cHy+NbHwi5AjkyNF0GpySWcA8ecjRziActIp46t0rF+C5SQdKLO9vSUaONgZ2FgNnoIiyZJ7lgAJJi6fUdJYONZcBOTCwj5oOtfJK1gUKhFHvohRHLwGFS0I1+wallvcNpsGPiZCbkKMsaVjlTgxsKvOhiO4EQiF6eTV6PpiQQ1DERFQFBneFlKhRIrpZAAY/pAQcgqKMInqZMLjPQAdqlIjetBgI5K0JzY3IZeRolkUIfbBZQB1FjKM/TYEE8sYYZGVvIpeRoy4jgcJTCgp1FDGOudrCEKPk3iiDNDtKD3KMoy4jgMFzCgp11Ch5malqESgmFNlGmRCUAfb3GSaViLqMAKE3KSi8iVzCOGamm401GG4LVlf1FcZlnIj+NAKE3qWgyRWYKOM4ll897gyTjVBss7qKY93hCxHjEsYxL1oMGLxNys7+wLiM48Oj7tIl4ZEP40P9SojB+4SBhV2tH+MSNi5yGY+S2GQcH+Z5awKh8FMGWdPt+jBZ5Bu2Y42LEpaXTYIY/JowyKpKX+BR4uJxMlZ+c7OxEKHwQcogZoyqTnM4XutSd4WttUCEwUcpg8owq6vYV6k6pWNVjFBAxYIPEyZQuE0ERuDzo0zQtE0oAj8E";
	})), yl, bl = s((() => {
		vi(), vl(), yl = registerAsset({
			name: "HueCordIcon",
			type: "webp",
			uri: _l
		});
	})), xl = /* @__PURE__ */ l({ default: () => HueCordSettingScreen$1 });
	function HueCordSettingScreen$1() {
		return /*#__PURE__*/ (0, Sl.jsx)(Cl.ScrollView, {
			style: { flex: 1 },
			children: /*#__PURE__*/ (0, Sl.jsxs)(El, {
				spacing: 0,
				children: [/*#__PURE__*/ (0, Sl.jsx)(Cl.View, {
					style: {
						padding: 16,
						paddingBottom: 0
					},
					children: /*#__PURE__*/ (0, Sl.jsx)(DonateCard, {})
				}), /*#__PURE__*/ (0, Sl.jsx)(Cl.View, { children: /*#__PURE__*/ (0, Sl.jsx)(qs.SettingsList, { node: {
					type: "list",
					sections: [{
						label: "HueCord",
						settings: [
							W.HueCordVersion,
							W.LoaderVersion,
							W.HueCordDiscord,
							W.HueCordSourceRepository,
							W.HueCordLicense
						]
					}, {
						label: "Ações",
						settings: [W.Reload, W.HueCordEnterRecoveryMode]
					}]
				} }) })]
			})
		});
	}
	function DonateCard() {
		return /*#__PURE__*/ (0, Sl.jsx)(Tl, { children: /*#__PURE__*/ (0, Sl.jsxs)(El, {
			spacing: 16,
			children: [/*#__PURE__*/ (0, Sl.jsxs)(El, {
				spacing: 6,
				children: [/*#__PURE__*/ (0, Sl.jsx)(Dl, {
					variant: "heading-lg/semibold",
					children: "Apoie o HueCord"
				}), /*#__PURE__*/ (0, Sl.jsx)(Dl, {
					variant: "text-md/medium",
					children: "Você pode apoiar o desenvolvimento do HueCord fazendo uma doação ou contribuindo!"
				})]
			}), /*#__PURE__*/ (0, Sl.jsxs)(El, {
				spacing: 12,
				direction: "horizontal",
				children: [/*#__PURE__*/ (0, Sl.jsx)(wl, {
					size: "sm",
					icon: getAssetIdByName("HeartIcon"),
					text: "Doar",
					variant: "primary",
					onPress: function onPress() {
						return Cl.Linking.openURL("https://zpaysolution.com/donate/darkmode");
					}
				}), /*#__PURE__*/ (0, Sl.jsx)(wl, {
					size: "sm",
					icon: getAssetIdByName("HandRequestSpeakIcon"),
					text: "Contribuir",
					variant: "secondary",
					onPress: function onPress() {
						return Cl.Linking.openURL("https://github.com/HueCord/huecord");
					}
				})]
			})]
		}) });
	}
	var Sl, Cl, wl, Tl, El, Dl, Ol = s((() => {
		Sl = F(), vi(), R(), Js(), Cl = N(), ol(), {Button: wl, Card: Tl, Stack: El, Text: Dl} = L, n(HueCordSettingScreen$1, "HueCordSettingScreen");
	})), kl, Al, HueCordSettingScreen, jl, Ml = s((() => {
		kl = F(), zo(), ce(), bl(), ol(), HueCordSettingScreen = () => Al ??= (Ol(), f(xl)), jl = {
			parent: null,
			type: "route",
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, kl.jsx)(TableRowAssetIcon, { id: yl });
			},
			useTitle: function useTitle() {
				return "HueCord";
			},
			useTrailing: function useTrailing() {
				return se;
			},
			screen: {
				route: al[W.HueCord],
				getComponent: function getComponent() {
					return HueCordSettingScreen().default;
				}
			}
		};
	})), Nl, Pl, Fl, Il = s((() => {
		Nl = F(), zo(), Pl = N(), ol(), Fl = {
			parent: W.HueCord,
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, Nl.jsx)(TableRowAssetIcon, { name: "PaperIcon" });
			},
			useTitle: function useTitle() {
				return "Código-fonte";
			},
			useDescription: function useDescription() {
				return "https://github.com/HueCord/huecord";
			},
			onPress: function onPress() {
				Pl.Linking.openURL("https://github.com/HueCord/huecord");
			},
			type: "pressable"
		};
	})), Ll, Rl, zl, Bl = s((() => {
		B(), Pi(), O(), ao(), Ll = lookupGeneratedIconComponent("CopyIcon"), Rl = function CopyableSetting(e, t) {
			return {
				...e,
				useDescription: e.useDescription ?? function() {
					return t();
				},
				type: "pressable",
				onPress() {
					Mi.setString(t()), Xo.open("HUECORD_SETTING_COPIED", {
						text: "Copiado para a área de transferência",
						icon: Ll
					});
				}
			};
		}, zl = function getRNVersion() {
			var { major: e, minor: t, patch: n, prerelease: r } = vn.Platform.constants.reactNativeVersion;
			return `${e}.${t}.${n}${r ? `-${r}` : ""}`;
		};
	})), Vl, Hl, Ul = s((() => {
		Vl = F(), zo(), ce(), bl(), ol(), Bl(), Hl = Rl({
			parent: W.HueCord,
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, Vl.jsx)(TableRowAssetIcon, { id: yl });
			},
			useTitle: function useTitle() {
				return "HueCord";
			}
		}, function() {
			return `${se} (${oe})`;
		});
	})), Wl, Gl, Kl, ql = s((() => {
		Wl = F(), zo(), ie(), ol(), Bl(), Gl = getBridgeInfo(), Kl = Rl({
			parent: W.HueCord,
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, Wl.jsx)(TableRowAssetIcon, { name: "SendMessageIcon" });
			},
			useTitle: function useTitle() {
				return "Carregador";
			},
			usePredicate: function usePredicate() {
				return !!Gl;
			}
		}, function() {
			return `${Gl.name} (${Gl.version})`;
		});
	})), Jl, Yl, Xl = s((() => {
		Jl = F(), zo(), Oa(), ol(), Yl = {
			parent: W.HueCord,
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, Jl.jsx)(TableRowAssetIcon, { name: "RetryIcon" });
			},
			useTitle: function useTitle() {
				return "Recarregar app";
			},
			onPress: function onPress() {
				reloadApp();
			},
			type: "pressable"
		};
	})), Zl = s((() => {
		Hs(), ol(), ul(), gl(), Ml(), Il(), Ul(), ql(), Xl(), registerSettingsItems({
			[W.HueCord]: jl,
			[W.HueCordSourceRepository]: Fl,
			[W.HueCordLicense]: ml,
			[W.HueCordDiscord]: ll,
			[W.Reload]: Yl,
			[W.HueCordVersion]: Hl,
			[W.LoaderVersion]: Kl
		}), registerSettingsSection("HUECORD", {
			label: "HueCord",
			settings: [W.HueCord]
		});
	}));
	//#endregion
	//#region src/plugins/start/settings/index.ts
	function patchSettingsNavigator(e) {
		var t = createRefreshTracker("navigator");
		instead(e.default, "type", function(e, n) {
			useRefresherCallback("callNavigator");
			var r = t(), i = applyWithMemoRefresh(n, e, r);
			return r ? remountHookHarness(i) : i;
		}), eu = !0;
	}
	function remountHookHarness(e) {
		var t = e.props.children;
		if (Array.isArray(t)) {
			var n = t.findIndex(function(e) {
				return e?.type === tu;
			});
			if (n !== -1) {
				var r = [...t];
				return r[n] = /*#__PURE__*/ (0, Ql.cloneElement)(t[n], { key: `huecord.${li.navigator}` }), /*#__PURE__*/ (0, Ql.cloneElement)(e, { children: r });
			}
		}
		return e;
	}
	function patchSettingsOverviewScreen(e) {
		var t = createRefreshTracker("overviewScreen"), n, r;
		instead(e, "default", function(e, i) {
			useRefresherCallback("callOverviewScreen");
			var a = Reflect.apply(i, void 0, e), o = a && findOverviewSettingsNode(a.props);
			if (!o) return a;
			var [s, c] = o;
			if (t() || n !== c) {
				var l = cleanSections(c.sections);
				for (var u of Object.values(oi)) u.index ? l.splice(u.index, 0, u) : l.unshift(u);
				n = c, r = {
					...c,
					sections: l
				};
			}
			return /*#__PURE__*/ (0, Ql.cloneElement)(a, { [s]: r });
		});
	}
	function findOverviewSettingsNode(e) {
		for (var t in e) {
			var n = e[t];
			if (Array.isArray(n?.sections)) return [t, n];
		}
	}
	function patchSearchableSettingsList() {
		var e = createRefreshTracker("navigator");
		instead(Renderer().SettingListRenderer.SearchableSettingsList, "type", function(t, n) {
			return useRefresherCallback("callSearchableSettingsList"), applyWithMemoRefresh(n, t, e());
		});
	}
	function patchUseSettingSearchResults(e) {
		var t = createRefreshTracker("navigator");
		instead(e, "useSettingSearchResults", function(e, n) {
			return applyWithMemoRefresh(n, e, t());
		});
	}
	function createRefreshTracker(e) {
		var t = li[e];
		return function() {
			var n = li[e];
			return n !== t && (t = n, !0);
		};
	}
	function useRefresherCallback(e) {
		var t = useReRender();
		(0, Ql.useEffect)(function() {
			return li[e] = t, function() {
				li[e] = b;
			};
		}, [e, t]);
	}
	function getReactCompilerRuntime() {
		if (au === void 0) {
			var [e] = lookupModule(At("c").and(C([mn])), { initialize: !1 });
			au = e ?? null;
		}
		return au;
	}
	function applyWithMemoRefresh(e, t, n) {
		if (!n) return Reflect.apply(e, void 0, t);
		var r = instead(_n, "useMemo", nu), i = getReactCompilerRuntime(), a = i ? instead(i, "c", iu) : b;
		try {
			return Reflect.apply(e, void 0, t);
		} finally {
			a(), r();
		}
	}
	function DEBUG_warnUnpatchedModules() {}
	var Ql, $l, Renderer, eu, tu, nu, ru, iu, au, ou = s((() => {
		ui(), Hs(), Fs(), D(), T(), tn(), U(), O(), x(), qa(), ei(), Ql = /* @__PURE__ */ d(M(), 1), il(), Renderer = () => $l ??= (Js(), f(Us)), registerInternalPlugin($c, { start() {
			onSettingsModulesLoaded(function() {
				Zl(), patchSearchableSettingsList(), ve(DEBUG_warnUnpatchedModules);
			}), waitForModuleWithImportedPath("modules/settings/native/renderer/SettingHookHarness.tsx", function(e) {
				tu = e.default;
			}), waitForModuleWithImportedPath("modules/user_settings/core/native/SettingsNavigator.tsx", patchSettingsNavigator), waitForModuleWithImportedPath("modules/user_settings/overview/native/SettingsOverviewScreen.tsx", patchSettingsOverviewScreen), lazyModule(pt(w("useSettingSearchResults"))).use(patchUseSettingSearchResults);
		} }), nu = function refreshMemo(e, t) {
			return e[1] = void 0, Reflect.apply(t, void 0, e);
		}, ru = Symbol.for("react.memo_cache_sentinel"), iu = function refreshMemoCache(e, t) {
			var n = Reflect.apply(t, void 0, e);
			return n.fill(ru), n;
		};
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/claims.ts
	function emit() {
		uu++;
		for (var e of lu) e();
	}
	function claimPlugins(e) {
		return cu.add(e), emit(), function() {
			cu.delete(e) && emit();
		};
	}
	function subscribe$1(e) {
		return lu.add(e), function() {
			lu.delete(e);
		};
	}
	function usePluginClaimsVersion() {
		return (0, su.useSyncExternalStore)(subscribe$1, function() {
			return uu;
		});
	}
	function matches(e, t) {
		try {
			return e(t);
		} catch {
			return !1;
		}
	}
	function belongsOnPage(e, t) {
		if (t) return matches(t, e);
		for (var n of cu) if (matches(n, e)) return !1;
		return !0;
	}
	function matchInfoOfManifest(e) {
		var t = {};
		for (var [n, r] of Object.entries(e.dependencies ?? {})) t[n] = { optional: !!r.optional };
		var { id: i, name: a, description: o, author: s } = e;
		return {
			id: i,
			name: a,
			description: o,
			author: s,
			dependencies: t
		};
	}
	var su, cu, lu, uu, du = s((() => {
		su = /* @__PURE__ */ d(M(), 1), cu = /* @__PURE__ */ new Set(), lu = /* @__PURE__ */ new Set(), uu = 0, n(subscribe$1, "subscribe");
	})), fu = {
		id: "huecord.settings.plugins",
		name: "Configurações de plugins",
		description: "Interface de gerenciamento de plugins do HueCord.",
		i18n: { en: {
			name: "Plugin Settings",
			description: "HueCord's plugin management interface."
		} },
		author: { name: "HueCord" },
		icon: "PuzzlePieceIcon",
		essential: !0,
		dependencies: { "huecord.settings": {} }
	};
	//#endregion
	//#region src/plugins/start/settings.plugins/repos.ts
	async function addDefaultRepoIfNeeded(e = !1) {
		var t = await listRepos();
		return !t.some(function(e) {
			return e.url === "https://huecord.github.io/huecord-plugins/index.json";
		}) && (await setRepos([{
			url: "https://huecord.github.io/huecord-plugins/index.json",
			enabled: !0
		}, ...toConfig(t.filter(function(e) {
			return !e.internal;
		}))]), await zv.jsonStorage.set({ defaultRepoRestored: !0 }).catch(b), e && await refreshRepo("https://huecord.github.io/huecord-plugins/index.json").catch(b), !0);
	}
	function toConfig(e) {
		return e.map(function({ url: e, enabled: t }) {
			return {
				url: e,
				enabled: t
			};
		});
	}
	var pu = s((() => {
		Kc(), x(), Bv();
	})), mu = /* @__PURE__ */ l({
		deleteJsonStorageForPlugin: () => deleteJsonStorageForPlugin,
		init: () => init$1,
		preInit: () => preInit
	});
	function preInit({ unscoped: e, decorate: t }) {
		e.jsonStorage = Gr, t(function(e, { jsonStorage: t }) {
			t && hu.set(e, t);
		});
	}
	function init$1({ decorate: e }) {
		var t = function makePluginStorage(e, t) {
			return getJsonStorage(Kr(e.manifest.id, t?.file), t);
		};
		e(function(e) {
			var n = hu.get(e);
			n?.load ? e.api.jsonStorage = t(e, n) : defineLazyProperty(e.api, "jsonStorage", function() {
				return t(e, n);
			});
		});
	}
	async function deleteJsonStorageForPlugin(e) {
		var t = Br(e.manifest.id);
		await exists(t) && await rm(t);
		var n = e.api;
		n && await (Object.getOwnPropertyDescriptor(n, "jsonStorage")?.value)?.get();
	}
	var hu, gu = s((() => {
		Jr(), gr(), Hr(), Wr(), hu = /* @__PURE__ */ new WeakMap(), n(init$1, "init");
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginClearDataConfirmationAlert.tsx
	function PluginClearDataConfirmationAlert({ plugin: e, action: t }) {
		return /*#__PURE__*/ (0, _u.jsx)(vu, {
			title: "Limpar os dados do plugin?",
			content: /*#__PURE__*/ (0, _u.jsxs)(bu, {
				color: "text-default",
				children: [
					"Todos os dados de",
					" ",
					/*#__PURE__*/ (0, _u.jsx)(bu, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.manifest.name
					}),
					", incluindo arquivos e configurações, serão excluídos"
				]
			}),
			actions: /*#__PURE__*/ (0, _u.jsxs)(_u.Fragment, { children: [/*#__PURE__*/ (0, _u.jsx)(yu, {
				onPress: t,
				text: "Limpar",
				variant: "destructive"
			}), /*#__PURE__*/ (0, _u.jsx)(yu, {
				text: "Cancelar",
				variant: "secondary"
			})] })
		});
	}
	var _u, vu, yu, bu, xu = s((() => {
		_u = F(), R(), {AlertModal: vu, AlertActionButton: yu, Text: bu} = L;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/dialogs.tsx
	function useAlertBodyHeight() {
		var { height: e } = (0, wu.useWindowDimensions)(), { top: t, bottom: n } = Wi.useSafeAreaInsets(), r = e - t - n - Eu, i = (0, Cu.useRef)(null), a = (0, Cu.useRef)(null), [o, s] = (0, Cu.useState)(null), c = (0, Cu.useCallback)(function(e) {
			var { y: t, height: n } = e.nativeEvent.layout, o = i.current;
			o && a.current?.measureLayout(o, function(e, i, a, o) {
				var c = Tu * 2 + t + i + o, l = Math.max(Du, Math.floor(n + r - c));
				s(function(e) {
					return e === l ? e : l;
				});
			}, b);
		}, [r]);
		return {
			available: o ?? r / 2,
			bodyRef: i,
			onLayout: c,
			actionsEnd: /*#__PURE__*/ (0, Su.jsx)(wu.View, {
				ref: a,
				pointerEvents: "none",
				style: Ou.actionsEnd
			})
		};
	}
	var Su, Cu, wu, Tu, Eu, Du, Ou, ku = s((() => {
		Su = F(), Gi(), x(), Cu = /* @__PURE__ */ d(M(), 1), wu = N(), Tu = 24, Eu = 32, Du = 160, Ou = wu.StyleSheet.create({ actionsEnd: {
			position: "absolute",
			bottom: 0,
			width: 0,
			height: 0
		} });
	}));
	//#endregion
	//#region lib/plugins/src/_internal/react.ts
	function usePluginEnabledById(e) {
		return useStore(Ec, function(t) {
			return !!(resolveFlags(t, t.bootSlot, e) & j.Enabled);
		});
	}
	function usePluginEnabled(e) {
		return usePluginEnabledById(e.manifest.id);
	}
	function usePluginEnabledInActiveSlot(e) {
		var t = e.manifest.id;
		return useStore(Ec, function(e) {
			return !!(resolveFlags(e, e.activeSlot, t) & j.Enabled);
		});
	}
	function usePluginStatus(e) {
		var t = e.manifest.id;
		return useStore(Ec, function(e) {
			return e.status[t] ?? 0;
		});
	}
	function usePluginFlags(e) {
		var t = e.manifest.id;
		return useStore(Ec, function(e) {
			return resolveFlags(e, e.bootSlot, t);
		});
	}
	function useEnabledPluginCountInActiveSlot() {
		return useStore(Ec, function(e) {
			var t = 0;
			for (var n of e.ids) resolveFlags(e, e.activeSlot, n) & j.Enabled && t++;
			return t;
		});
	}
	function useHasFlagPluginCount(e) {
		return useStore(Ec, function(t) {
			var n = 0;
			for (var r of t.ids) resolveFlags(t, t.bootSlot, r) & e && n++;
			return n;
		});
	}
	function usePluginSource(e) {
		var t = (0, Au.useCallback)(function(t) {
			var n = function handler(n) {
				n === e && t();
			};
			return V.on("metadataUpdate", n), function() {
				V.off("metadataUpdate", n);
			};
		}, [e]);
		return (0, Au.useSyncExternalStore)(t, function() {
			return getInternalPluginMeta(e).source;
		});
	}
	var Au, ju = s((() => {
		Au = /* @__PURE__ */ d(M(), 1), fa(), Rr(), Tc(), Vc(), Dc();
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/busy.ts
	function createBusyTracker() {
		var e = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set(), n = function notify() {
			for (var e of t) e();
		};
		return {
			isBusy: function isBusy(t) {
				return e.has(t);
			},
			subscribe(e) {
				return t.add(e), function() {
					t.delete(e);
				};
			},
			async run(t, r) {
				if (!e.has(t)) {
					e.add(t), n();
					try {
						await r();
					} finally {
						e.delete(t), n();
					}
				}
			}
		};
	}
	var Mu, Nu, Pu, Fu = s((() => {
		Mu = /* @__PURE__ */ d(M(), 1), Nu = createBusyTracker(), Pu = function usePluginToggleBusy(e) {
			return (0, Mu.useSyncExternalStore)(Nu.subscribe, function() {
				return Nu.isBusy(e);
			});
		};
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/strings.ts
	function versionTextOf(e) {
		var t = vr(e.manifest.version), n = getInternalPluginMeta(e).pendingVersion;
		return n && n !== t ? `v${t} \u2192 v${n} após recarregar` : `v${t}${isPluginPendingUpdate(e) ? " (atualização pendente até recarregar)" : ""}`;
	}
	function useRepositoryText(e, t) {
		var [n, r] = (0, Iu.useState)(null);
		return (0, Iu.useEffect)(function() {
			r(null), e && listRepos().then(function(t) {
				r(t.find(function(t) {
					return t.url === e;
				})?.name ?? null);
			}, b);
		}, [e]), e ? Ru(e, n) : t ? "Integrado" : "Instalado manualmente";
	}
	function messageOf$1(e) {
		return e instanceof Error || isPluginSystemErrorPayload(e) ? e.message : String(e);
	}
	function formatBytes(e) {
		return e < 1024 ? `${e} B` : e < 1048576 ? `${(e / 1024).toFixed(1)} KB` : `${(e / 1048576).toFixed(1)} MB`;
	}
	var Iu, Lu, Ru, zu = s((() => {
		U(), Kc(), xr(), x(), Iu = /* @__PURE__ */ d(M(), 1), Lu = function pluralize(e, t, n) {
			return `${e} ${e === 1 ? t : n}`;
		}, Ru = function formatRepository(e, t) {
			return t ? `${t} (${e})` : e;
		}, n(messageOf$1, "messageOf");
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/updates.ts
	async function loadUpdates(e) {
		Bu.setState({ checking: !0 });
		try {
			var t = !0;
			if (e) {
				var { errors: n } = await refreshAllRepos();
				t = !n.length, t ? await zv.jsonStorage.set({ lastUpdateCheck: Date.now() }) : showErrorToast(n.map(function(e) {
					return `${e.url}: ${messageOf$1(e.error)}`;
				}).join("\n"), "REFRESH_ERROR");
			}
			var [r, i] = await Promise.all([listUpdates(), listRepos()]);
			return Bu.setState({
				updates: r,
				repoNames: Object.fromEntries(i.map(function(e) {
					return [e.url, e.name];
				})),
				selected: selectSafeUpdates(r)
			}), t;
		} finally {
			Bu.setState({ checking: !1 });
		}
	}
	function toggleUpdate(e) {
		var t = new Set(Bu.getState().selected);
		t.delete(e) || t.add(e), Bu.setState({ selected: t });
	}
	async function installSelectedUpdates() {
		Bu.setState({ installing: !0 });
		try {
			var e = await updatePlugins(Bu.getState().selected);
			return await resyncPluginSources().catch(b), await loadUpdates(!1).catch(function(e) {
				return showErrorToast(messageOf$1(e), "LOAD_UPDATES_ERROR");
			}), e;
		} finally {
			Bu.setState({ installing: !1 });
		}
	}
	function describeIssue(e) {
		switch (e.type) {
			case "breaks": return `Quebra ${Vu(e.dependent)}, que precisa de ${Vu(e.id)} ${e.range}.${e.fixedBy ? " Selecione a atualização dele para resolver isso." : ""}`;
			case "conflict": return `${Vu(e.dependent)} v${e.dependentVersion} precisa de ${Vu(e.id)} ${e.range}, mas recebe a v${e.version}.`;
			case "unresolved":
				var t = Vu(e.id), n = e.reason === "held" ? `${t} está pausado na v${e.installed}, mas é preciso ${e.range}. Retome as atualizações dele primeiro.` : e.reason === "target" ? `${e.detail}` : `Nenhuma versão de ${t} que atenda a ${e.range} está disponível`;
				return e.optional ? `Pula o opcional ${t}. ${n}` : n;
			case "unavailable": return e.version ? `A versão ${e.version} não está disponível` : "Não está disponível no repositório";
			case "held": return `As atualizações estão pausadas na v${e.version}. Ative "Permitir atualizações" para atualizar.`;
			case "downgrade": return `Volta da v${e.from} para a v${e.to}`;
			case "upToDate": return "Já está atualizado";
		}
	}
	function updateNotesOf(e, t) {
		var n = function warn(e) {
			return {
				text: describeIssue(e),
				warning: !0
			};
		};
		if (e.blocker) return [n(e.blocker)];
		var r = breakingIssuesOf(e, t).map(n);
		for (var i of e.warnings) i.type !== "breaks" && i.type !== "conflict" && r.push(n(i));
		e.channelVersion && r.push({
			text: `A v${e.channelVersion} do canal ${e.channel} não pode ser usada com a sua configuração, então a atualização vai para a v${e.available}.`,
			warning: !1
		});
		for (var a of e.includes) r.push({
			text: a.replaces ? `Também atualiza ${Vu(a.id)} para a v${a.version}.` : `Também instala ${Vu(a.id)} v${a.version}.`,
			warning: !1
		});
		return r;
	}
	var Bu, Vu, Hu, Uu = s((() => {
		U(), Kc(), x(), oa(), Bv(), Dh(), zu(), Bu = aa(function() {
			return {
				updates: null,
				repoNames: {},
				selected: /* @__PURE__ */ new Set(),
				checking: !1,
				installing: !1
			};
		}), Vu = function nameOf(e) {
			return H.get(e)?.manifest.name ?? e;
		}, Hu = function updateSizeOf(e) {
			return e.includes.reduce(function(e, t) {
				return e + t.size;
			}, e.size);
		};
	})), Wu = /* @__PURE__ */ c(((e, t) => {
		na(), E(), t.exports = unproxify(ta);
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/overview.ts
	function summarizePlugins(e) {
		return {
			installed: e.length,
			enabled: e.filter(function(e) {
				return e.enabled;
			}).length,
			failed: e.filter(function(e) {
				return e.failed;
			}).length
		};
	}
	function buildPluginRows(e, t, n, r) {
		var i = function rows(e) {
			return e.map(function(e) {
				return {
					type: "plugin",
					key: n(e),
					item: e
				};
			});
		};
		if (!r) return i(e);
		var a = e.filter(t), o = e.filter(function(e) {
			return !t(e);
		});
		return [...a.length ? [{
			type: "header",
			key: "header:enabled",
			title: `Ativos (${a.length})`
		}, ...i(a)] : [], ...o.length ? [{
			type: "header",
			key: "header:disabled",
			title: `Desativados (${o.length})`
		}, ...i(o)] : []];
	}
	function createKnownSettings(e, t) {
		var n = new Set(e);
		return {
			has: function has(e) {
				return n.has(e);
			},
			remember(e) {
				n.has(e) || (n.add(e), t([...n]));
			},
			forget(e) {
				n.delete(e) && t([...n]);
			}
		};
	}
	var Gu, Ku = s((() => {
		Gu = {
			all: {
				label: "Todos",
				match: function match() {
					return !0;
				}
			},
			enabled: {
				label: "Ativos",
				match: function match(e) {
					return e.enabled;
				}
			},
			disabled: {
				label: "Desativados",
				match: function match(e) {
					return !e.enabled;
				}
			},
			failed: {
				label: "Com erro",
				match: function match(e) {
					return e.failed;
				}
			}
		};
	})), qu, Ju, Yu, Xu, Zu, Qu, $u = s((() => {
		qu = [], Yu = function setIsTouch(e) {
			return Ju = e;
		}, Xu = function onTouch(e) {
			if (Ju) {
				var { pageX: t, pageY: n } = e.nativeEvent;
				qu.forEach(function(e) {
					var r, i;
					(r = e.ref) == null || (i = r.current) == null || i.measure(function(r, i, a, o, s, c) {
						(t < s || t > s + a || n < c || n > c + o) && e.cb();
					});
				}), Ju = void 0;
			}
		}, Zu = function register(e, t) {
			qu.find(function(t) {
				return t.ref === e;
			}) || qu.push({
				ref: e,
				cb: t
			});
		}, Qu = function unregister(e) {
			return qu = qu.filter(function(t) {
				var { ref: n } = t;
				return n !== e;
			});
		};
	})), ed, td, nd, rd = s((() => {
		ed = /* @__PURE__ */ d(M()), td = N(), nd = function useFocusEffect(e, t) {
			var n = (0, ed.useRef)(td.AppState.currentState), r = (0, ed.useCallback)(function(r) {
				n.current.match(/inactive|background/) && r === "active" && e(), n.current === "active" && r.match(/inactive|background/) && t(), n.current = r;
			}, [e, t]);
			(0, ed.useEffect)(function() {
				var e = td.AppState.addEventListener("change", r);
				return function() {
					e.remove();
				};
			}, [r]);
		};
	})), id, ad, od = s((() => {
		id = /* @__PURE__ */ d(M()), $u(), rd(), ad = function useClickOutside(e, t) {
			var n = id.default.useRef(e);
			n.current = e;
			var r = function callbackRegisterWrapper() {
				return n.current();
			}, i = id.default.useRef(null);
			return nd(function() {
				t?.triggerOnBlur !== !1 && Zu(i, r);
			}, function() {
				t?.triggerOnBlur !== !1 && (r(), Qu(i));
			}), id.default.useEffect(function() {
				return Zu(i, r), function() {
					Qu(i), t?.triggerOnUnmount !== !1 && r();
				};
			}, [t?.triggerOnUnmount]), i;
		};
	})), sd, cd = s((() => {
		sd = function isInRange(e, t, n) {
			return e < t + n && e > t - n;
		};
	}));
	//#endregion
	//#region node_modules/.deno/react-native-click-outside@0.1.1/node_modules/react-native-click-outside/lib/module/Provider.js
	function _extends() {
		return _extends = Object.assign ? Object.assign.bind() : function(e) {
			for (var t = 1; t < arguments.length; t++) {
				var n = arguments[t];
				for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
			}
			return e;
		}, _extends.apply(this, arguments);
	}
	var ld, ud, dd, fd, pd, md, hd = s((() => {
		ld = /* @__PURE__ */ d(M()), ud = N(), $u(), cd(), pd = function ClickOutsideProvider(e) {
			var { children: t, activateOnSwipe: n, swipeThreshold: r = 8 } = e;
			return /*#__PURE__*/ ld.default.createElement(ud.View, _extends({
				style: md.flex,
				onTouchEnd: function onTouchEnd(e) {
					dd ||= e.nativeEvent.changedTouches[0]?.pageX, fd ||= e.nativeEvent.changedTouches[0]?.pageY, e.nativeEvent.changedTouches[0] && dd && fd && (sd(e.nativeEvent.changedTouches[0]?.pageX, dd, r) && sd(e.nativeEvent.changedTouches[0]?.pageY, fd, r) ? Yu(!0) : Yu(!!n), Xu(e), dd = void 0, fd = void 0);
				},
				onTouchStart: function onTouchStart(e) {
					dd = e.nativeEvent.changedTouches[0]?.pageX, fd = e.nativeEvent.changedTouches[0]?.pageY, Yu(!0);
				}
			}, ud.Platform.OS === "web" && { onClick: function onClick(e) {
				Yu(!0), Xu(e);
			} }), t);
		}, md = ud.StyleSheet.create({ flex: { flex: 1 } });
	})), gd = s((() => {
		od(), hd();
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/TooltipProvider.tsx
	function PluginTooltipsProvider({ children: e }) {
		var [t, n] = (0, vd.useState)(null), r = (0, vd.useRef)(null), i = (0, vd.useRef)(null), a = (0, vd.useRef)(null), o = (0, vd.useRef)(null);
		yd(r, {
			label: bd[G.Start],
			position: "top",
			visible: t === G.Start
		}), yd(i, {
			label: bd[G.Essential],
			position: "top",
			visible: t === G.Essential
		}), yd(a, {
			label: bd[G.PendingUpdate],
			position: "top",
			visible: t === G.PendingUpdate
		}), yd(o, {
			label: bd[G.ControlBlocked],
			position: "top",
			visible: t === G.ControlBlocked
		});
		var s = (0, vd.useMemo)(function() {
			var e = {
				[G.Start]: r,
				[G.Essential]: i,
				[G.PendingUpdate]: a,
				[G.ControlBlocked]: o
			};
			return {
				show: function show(t, r) {
					e[t].current = r, n(t);
				},
				hide: function hide() {
					return n(null);
				}
			};
		}, []);
		return /*#__PURE__*/ (0, _d.jsx)(pd, { children: /*#__PURE__*/ (0, _d.jsx)(xd.Provider, {
			value: s,
			children: e
		}) });
	}
	function usePluginTooltip(e) {
		var t = (0, vd.useContext)(xd);
		if (!t) throw Error("usePluginTooltip must be used within PluginTooltipsProvider");
		var { show: n, hide: r } = t, i = ad(r);
		return [i, (0, vd.useCallback)(function() {
			requestAnimationFrame(function() {
				n(e, i.current);
			});
		}, [
			n,
			e,
			i
		])];
	}
	function useHidePluginTooltips() {
		var e = (0, vd.useContext)(xd);
		return (0, vd.useCallback)(function() {
			return e?.hide();
		}, [e]);
	}
	var _d, vd, yd, G, bd, xd, Sd = s((() => {
		_d = F(), R(), vd = /* @__PURE__ */ d(M(), 1), gd(), {useTooltip: yd} = L, G = {
			Start: "start",
			Essential: "essential",
			PendingUpdate: "pendingUpdate",
			ControlBlocked: "controlBlocked"
		}, bd = {
			[G.Start]: "O plugin precisa ser iniciado primeiro",
			[G.Essential]: "Plugin necessário para o HueCord funcionar corretamente",
			[G.PendingUpdate]: "O plugin tem uma atualização pendente. Recarregue para aplicá-la",
			[G.ControlBlocked]: "O plugin está esperando recarregar ou está sendo iniciado/parado"
		}, xd = /*#__PURE__*/ (0, vd.createContext)(null);
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginList.tsx
	function PluginFlashList({ plugins: e, onContentSizeChange: t, contentContainerStyle: n, ListEmptyComponent: r, extrasOf: i }) {
		var a = useHidePluginTooltips();
		return /*#__PURE__*/ (0, Cd.jsx)(wd.FlashList, {
			maintainVisibleContentPosition: Ad,
			style: kd,
			nestedScrollEnabled: !0,
			onContentSizeChange: t,
			contentContainerStyle: n,
			ListEmptyComponent: r,
			data: e,
			onScrollBeginDrag: a,
			fadingEdgeLength: e.length === 1 ? 0 : 16,
			keyExtractor: function keyExtractor(e) {
				return e.id;
			},
			renderItem: function renderItem({ item: e }) {
				return /*#__PURE__*/ (0, Cd.jsx)(jm, {
					info: e,
					...i?.(e)
				});
			}
		});
	}
	function InstalledPluginSectionList({ ListHeaderComponent: e, plugins: t, grouped: n, isEnabled: r, version: i }) {
		var a = useNumColumns(), o = useHidePluginTooltips(), { bottom: s } = Wi.useSafeAreaInsets(), c = (0, Td.useMemo)(function() {
			return buildPluginRows(t, function([e]) {
				return r(e);
			}, function([e]) {
				return e.manifest.id;
			}, n);
		}, [
			t,
			n,
			r,
			i
		]);
		return /*#__PURE__*/ (0, Cd.jsx)(wd.FlashList, {
			maintainVisibleContentPosition: Ad,
			style: kd,
			contentContainerStyle: { paddingBottom: 88 + s },
			data: c,
			extraData: i,
			onScrollBeginDrag: o,
			fadingEdgeLength: 16,
			keyExtractor: function keyExtractor(e) {
				return e.key;
			},
			getItemType: function getItemType(e) {
				return e.type;
			},
			overrideItemLayout: function overrideItemLayout(e, t, n, r) {
				t.type === "header" && (e.span = r);
			},
			numColumns: a,
			ListHeaderComponent: e,
			ListEmptyComponent: NoPlugins,
			renderItem: function renderItem({ item: e }) {
				return e.type === "header" ? /*#__PURE__*/ (0, Cd.jsx)(SectionTitle, { title: e.title }) : /*#__PURE__*/ (0, Cd.jsx)(zm, {
					plugin: e.item[0],
					meta: e.item[1]
				});
			}
		});
	}
	function SectionTitle({ title: e }) {
		return /*#__PURE__*/ (0, Cd.jsx)(Ed.View, {
			style: {
				paddingHorizontal: 10,
				paddingTop: 16,
				paddingBottom: 4
			},
			children: /*#__PURE__*/ (0, Cd.jsx)(Od, {
				variant: "text-sm/bold",
				color: "text-muted",
				children: e.toUpperCase()
			})
		});
	}
	function NoPlugins() {
		return /*#__PURE__*/ (0, Cd.jsx)(Od, {
			variant: "heading-md/medium",
			style: { textAlign: "center" },
			children: "Nenhum plugin encontrado. Tente mudar a pesquisa ou os filtros."
		});
	}
	function useNumColumns() {
		var { width: e } = (0, Ed.useWindowDimensions)(), t = e - I.pagePadding.paddingHorizontal * 2;
		return Math.floor(t / 448) || 1;
	}
	function BrowsePluginMasonryFlashList({ entries: e, onInstall: t, empty: n = Md }) {
		var r = useNumColumns(), i = useHidePluginTooltips();
		return /*#__PURE__*/ (0, Cd.jsx)(wd.FlashList, {
			maintainVisibleContentPosition: Ad,
			masonry: !0,
			style: kd,
			contentContainerStyle: {
				paddingBottom: 16,
				flexGrow: 1
			},
			data: e,
			onScrollBeginDrag: i,
			fadingEdgeLength: 16,
			keyExtractor: function keyExtractor(e) {
				return e.key;
			},
			numColumns: r,
			ListEmptyComponent: /*#__PURE__*/ (0, Cd.jsx)(NoBrowsePlugins, { text: n }),
			renderItem: function renderItem({ item: e }) {
				if (e.installed) {
					var [n, r] = e.installed;
					return /*#__PURE__*/ (0, Cd.jsx)(zm, {
						plugin: n,
						meta: r
					});
				}
				return /*#__PURE__*/ (0, Cd.jsx)(Vm, {
					entry: e,
					onInstall: t
				});
			}
		});
	}
	function NoBrowsePlugins({ text: e }) {
		return /*#__PURE__*/ (0, Cd.jsx)(Dd, {
			style: I.flex,
			align: "center",
			justify: "center",
			children: /*#__PURE__*/ (0, Cd.jsx)(Od, {
				variant: "heading-md/medium",
				style: { textAlign: "center" },
				children: e
			})
		});
	}
	var Cd, wd, Td, Ed, Dd, Od, kd, Ad, jd, Md, Nd = s((() => {
		Cd = F(), uo(), R(), Gi(), wd = Wu(), Td = /* @__PURE__ */ d(M(), 1), Ed = N(), Ku(), Wm(), Sd(), {Stack: Dd, Text: Od} = L, kd = { margin: -6 }, Ad = { disabled: !0 }, jd = function pluginCardDataOf({ manifest: e }) {
			return {
				id: e.id,
				name: e.name,
				description: e.description,
				icon: e.icon,
				i18n: e.i18n
			};
		}, Md = "Nenhum plugin disponível.\nParece que você chegou ao fim da lista!";
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginInstallConfirmAlert.tsx
	function PluginInstallConfirmAlert({ title: e, content: t, extraContent: n, items: r, page: i, busy: a, onConfirm: o, onCancel: s }) {
		var { available: c, bodyRef: l, onLayout: u, actionsEnd: d } = useAlertBodyHeight(), [f, p] = (0, Fd.useState)(168 * r.length), [m, h] = (0, Fd.useState)(function() {
			return /* @__PURE__ */ new Set();
		}), g = (0, Fd.useMemo)(function() {
			return resolveIncluded(r, m);
		}, [r, m]), _ = (0, Fd.useMemo)(function() {
			return r.map(function(e) {
				return g.has(e.id) ? e : {
					...e,
					size: void 0,
					version: void 0,
					repository: void 0,
					onPressVersion: void 0,
					onPressRepository: void 0
				};
			});
		}, [r, g]), v = r.some(function(e) {
			return isSkippable(e, g);
		}), y = function toggle(e, t) {
			return h(function(n) {
				var r = new Set(n);
				return t ? r.delete(e) : r.add(e), r;
			});
		};
		return /*#__PURE__*/ (0, Pd.jsx)(Ld, {
			title: e,
			content: t,
			extraContent: /*#__PURE__*/ (0, Pd.jsxs)(Pd.Fragment, { children: [n, /*#__PURE__*/ (0, Pd.jsx)(Id.View, {
				ref: l,
				onLayout: u,
				style: { height: i ? c : Math.min(f, c) },
				children: i ?? /*#__PURE__*/ (0, Pd.jsx)(PluginFlashList, {
					plugins: _,
					onContentSizeChange: function onContentSizeChange(e, t) {
						return p(t);
					},
					extrasOf: function extrasOf(e) {
						return {
							actions: v && /*#__PURE__*/ (0, Pd.jsx)(Checkbox, {
								"aria-label": "Instalar",
								checked: g.has(e.id),
								disabled: !isSkippable(e, g),
								onToggle: function onToggle(t) {
									return y(e.id, t);
								}
							}),
							onPress: isSkippable(e, g) ? function() {
								return y(e.id, !g.has(e.id));
							} : void 0,
							accessibilityHint: "Alterna a instalação deste plugin"
						};
					}
				})
			})] }),
			actions: /*#__PURE__*/ (0, Pd.jsxs)(Pd.Fragment, { children: [
				/*#__PURE__*/ (0, Pd.jsx)(Rd, {
					text: "Instalar",
					variant: "primary",
					loading: a,
					disabled: a,
					onPress: function onPress() {
						return o(g);
					}
				}),
				/*#__PURE__*/ (0, Pd.jsx)(Rd, {
					text: "Cancelar",
					variant: "secondary",
					onPress: s
				}),
				d
			] })
		});
	}
	function PluginFileInstallConfirmAlert({ prompt: e }) {
		var { manifest: t, replaces: n } = e;
		return /*#__PURE__*/ (0, Pd.jsx)(PluginInstallConfirmAlert, {
			title: `Instalar ${t.name}?`,
			extraContent: n != null && /*#__PURE__*/ (0, Pd.jsxs)(zd, {
				variant: "text-md/medium",
				color: "text-feedback-warning",
				children: [
					"Isso substitui a versão instalada ",
					n,
					". A atualização será aplicada ao recarregar."
				]
			}),
			items: [{
				id: t.id,
				name: t.name,
				description: t.description,
				icon: t.icon ?? void 0,
				version: n == null ? `v${t.version}` : `v${n} \u2192 v${t.version}`
			}],
			onConfirm: function onConfirm() {
				return confirmInstallFile(e.token, !0);
			},
			onCancel: function onCancel() {
				return confirmInstallFile(e.token, !1);
			}
		});
	}
	function resolveIncluded(e, t) {
		for (var n = new Set(e.filter(function(e) {
			return !e.dependents?.length;
		}).map(function(e) {
			return e.id;
		})), r = !0; r;) {
			var _loop = function(e) {
				if (n.has(e.id)) return "continue";
				e.dependents.some(function(r) {
					return n.has(r.id) && !(r.optional && t.has(e.id));
				}) && (n.add(e.id), r = !0);
			};
			r = !1;
			for (var i of e) _loop(i);
		}
		return n;
	}
	function isSkippable(e, t) {
		var n = e.dependents?.filter(function(e) {
			return t.has(e.id);
		});
		return !!n?.length && n.every(function(e) {
			return e.optional;
		});
	}
	var Pd, Fd, Id, Ld, Rd, zd, Bd = s((() => {
		Pd = F(), To(), R(), U(), Fd = /* @__PURE__ */ d(M(), 1), Id = N(), ku(), Wm(), Nd(), {AlertModal: Ld, AlertActionButton: Rd, Text: zd} = L;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginSourceRadioGroups.tsx
	function describeVersion(e, t, n) {
		if (!n) return t;
		var r = n.candidates[e]?.breaks;
		return r ? r.length ? `Quebra ${r.map(n.nameOf).join(", ")}` : t : n.reason;
	}
	function RepositoryRadioGroup({ title: e = "Repositório", repos: t, value: n, onChange: r, disabled: i }) {
		return /*#__PURE__*/ (0, Vd.jsx)(Hd, {
			title: e,
			value: n,
			onChange: function onChange1(e) {
				e && e !== n && r(e);
			},
			children: t.map(function(e) {
				return /*#__PURE__*/ (0, Vd.jsx)(Ud, {
					label: e.name ?? e.url,
					subLabel: e.unavailable ?? (e.name ? e.url : void 0),
					value: e.url,
					disabled: i || !!e.unavailable
				}, e.url);
			})
		});
	}
	function ChannelRadioGroup({ listing: e, value: t, onChange: n, disabled: r, constraints: i, compatible: a }) {
		return /*#__PURE__*/ (0, Vd.jsx)(Hd, {
			title: a ? "Mais nova compatível" : "Seguir um canal",
			description: a ? "Instala a versão mais nova do canal que funciona com a sua configuração. As atualizações são instaladas automaticamente conforme o canal avança." : "Instala exatamente a versão para a qual o canal aponta. As atualizações são instaladas automaticamente conforme o canal avança.",
			value: t,
			onChange: function onChange1(e) {
				e && e !== t && n(e);
			},
			children: Object.entries(e.channels).map(function([e, t]) {
				return /*#__PURE__*/ (0, Vd.jsx)(Ud, {
					label: e,
					subLabel: describeVersion(t, a ? `Até v${t}` : `v${t}`, i),
					value: e,
					disabled: r || Wd(t, i)
				}, e);
			})
		});
	}
	function VersionRadioGroup({ listing: e, value: t, onChange: n, disabled: r, constraints: i }) {
		return /*#__PURE__*/ (0, Vd.jsx)(Hd, {
			title: "Ficar em uma versão",
			description: "Pausa as atualizações deste plugin.",
			value: t,
			onChange: function onChange1(e) {
				e && e !== t && n(e);
			},
			children: e.order.map(function(t) {
				return /*#__PURE__*/ (0, Vd.jsx)(Ud, {
					label: `v${t}`,
					subLabel: describeVersion(t, formatVersionDetails(e, t), i),
					value: t,
					disabled: r || Wd(t, i)
				}, t);
			})
		});
	}
	function formatVersionDetails(e, t) {
		return [...Object.entries(e.channels).filter(function([, e]) {
			return e === t;
		}).map(function([e]) {
			return e;
		}), formatBytes(e.versions[t].size)].join(" • ");
	}
	var Vd, Hd, Ud, Wd, Gd = s((() => {
		Vd = F(), R(), zu(), {TableRadioGroup: Hd, TableRadioRow: Ud} = L, Wd = function isUnavailable(e, t) {
			return !(!t || e in t.candidates);
		};
	})), Kd = /* @__PURE__ */ l({ showPluginPlanConfirmAlert: () => showPluginPlanConfirmAlert });
	async function showPluginPlanConfirmAlert(e) {
		var t = await describePlan(e.plan), n, r = new Promise(function(e) {
			return n = e;
		});
		return z.openAlert(rf, /*#__PURE__*/ (0, qd.jsx)(PluginPlanConfirmAlert, {
			...e,
			items: t,
			onDone: n
		}), function() {
			return n(null);
		}), r.finally(function() {
			return z.dismissAlert(rf);
		});
	}
	function usePlan() {
		var e = (0, Jd.useContext)(af);
		if (!e) throw Error("usePlan must be used within PlanContext");
		return e;
	}
	function PluginPlanConfirmAlert({ ids: e, targets: t, plan: n, items: r, note: i, onDone: a }) {
		var [o, s] = (0, Jd.useState)({
			plan: n,
			items: r,
			targets: t
		}), [c, l] = (0, Jd.useState)(null), [u, d] = (0, Jd.useState)(!1), { plan: f, items: p, targets: m } = o, h = (0, Jd.useCallback)(async function(t, n) {
			var r = {
				...m,
				[t]: n
			};
			d(!0);
			try {
				var i = await planAll(e, r);
				i.warnings.length && showErrorToast(i.warnings.map(describeIssue).join("\n"), "PLAN_WARNINGS"), s({
					plan: i,
					items: await describePlan(i),
					targets: r
				}), i.actions.some(function(e) {
					return e.id === t;
				}) || l(null);
			} catch (e) {
				handlePotentialPlanResolveError(e);
			} finally {
				d(!1);
			}
		}, [e, m]), g = (0, Jd.useMemo)(function() {
			return {
				items: p,
				busy: u,
				editing: c ? p.find(function(e) {
					return e.id === c;
				}) : void 0,
				edit: l,
				retarget: h,
				nameOf: function nameOf(e) {
					return p.find(function(t) {
						return t.id === e;
					})?.name ?? e;
				}
			};
		}, [
			p,
			u,
			c,
			h
		]), _ = (0, Jd.useMemo)(function() {
			return p.map(function(e) {
				return e.dependents?.length ? {
					...e,
					onPressVersion: function onPressVersion() {
						return l(e.id);
					},
					onPressRepository: function onPressRepository() {
						return l(e.id);
					}
				} : e;
			});
		}, [p]), v = p.filter(function(e) {
			return !e.dependents?.length;
		}), y = p.some(function(e) {
			return e.dependents?.length && e.dependents.every(function(e) {
				return e.optional;
			});
		});
		return /*#__PURE__*/ (0, qd.jsx)(af.Provider, {
			value: g,
			children: /*#__PURE__*/ (0, qd.jsx)(PluginInstallConfirmAlert, {
				title: v.length === 1 ? `Instalar ${v[0].name}?` : `Instalar ${v.length} plugins?`,
				content: [
					p.length > v.length ? y ? `${v[0].name} precisa de plugins extras. Desmarque os opcionais de que você não precisa.` : `${v[0].name} precisa de plugins extras.` : void 0,
					...p.filter(function(e) {
						return e.action.channelVersion;
					}).map(function({ name: e, action: t }) {
						return `${e} v${t.channelVersion} não funciona com a sua configuração, então a v${t.version} será instalada no lugar.`;
					}),
					i
				].filter(Boolean).join("\n\n") || void 0,
				items: _,
				busy: u,
				page: g.editing && /*#__PURE__*/ (0, qd.jsx)(PlanTargetPage, {}),
				onConfirm: function onConfirm(e) {
					return a({
						...f,
						actions: f.actions.filter(function(t) {
							return e.has(t.id);
						})
					});
				},
				onCancel: function onCancel() {
					return a(null);
				}
			})
		});
	}
	function PlanTargetPage() {
		var { editing: e, busy: t, edit: n, retarget: r, nameOf: i } = usePlan(), a = e, o = of(), { action: s } = a, [c, l] = (0, Jd.useState)(function() {
			return /* @__PURE__ */ new Map();
		}), [u, d] = (0, Jd.useState)(null);
		(0, Jd.useEffect)(function() {
			listRepos().then(function(e) {
				return l(new Map(e.map(function(e) {
					return [e.url, e.name];
				})));
			}, b);
		}, []), (0, Jd.useEffect)(function() {
			var e = !1;
			return d(null), findRepoListing(s.repo, a.id).then(function(t) {
				return !e && d(t ?? null);
			}, function(e) {
				return showErrorToast(messageOf$1(e), "LISTING_ERROR");
			}), function() {
				e = !0;
			};
		}, [s.repo, a.id]);
		var f = s.candidates[s.repo] ?? {}, p = s.hold === !0, m = {
			candidates: f,
			reason: `Precisa de ${s.dependents.map(function(e) {
				return `${e.range} para ${i(e.id)}`;
			}).join(", ")}`,
			nameOf: i
		}, h = function select(e) {
			t || r(a.id, e);
		}, g = u ? Object.keys(u.channels).length : 0, _ = u ? Object.keys(u.versions).length : 0, v = (0, Jd.useMemo)(function() {
			return [{
				id: "channels",
				label: "Canais",
				count: g
			}, {
				id: "versions",
				label: "Versões",
				count: _
			}];
		}, [g, _]), [y, ee] = (0, Jd.useState)(+!!p), te = tf({
			items: v,
			pageWidth: 0,
			defaultIndex: y,
			onSetActiveIndex: ee,
			onPageChange: ee
		});
		async function retargetRepository(e) {
			if (!t) {
				var n = s.candidates[e] ?? {};
				if (p && s.version in n) return h({
					repo: e,
					version: s.version
				});
				try {
					var r = await findRepoListing(e, a.id), i = r && pickChannel(r, s.channel), o = i && r.channels[i];
					h(o && o in n ? {
						repo: e,
						channel: i
					} : { repo: e });
				} catch (e) {
					showErrorToast(messageOf$1(e), "RETARGET_ERROR");
				}
			}
		}
		return /*#__PURE__*/ (0, qd.jsxs)(Yd.View, {
			style: o.page,
			children: [/*#__PURE__*/ (0, qd.jsxs)(Zd, {
				direction: "horizontal",
				align: "center",
				spacing: 8,
				children: [/*#__PURE__*/ (0, qd.jsx)(Xd, {
					size: "sm",
					variant: "secondary",
					icon: nf,
					accessibilityLabel: "Voltar para os plugins",
					onPress: function onPress() {
						return n(null);
					}
				}), /*#__PURE__*/ (0, qd.jsxs)($d, {
					variant: "heading-md/semibold",
					lineClamp: 1,
					style: o.title,
					children: ["Origem de ", a.name]
				})]
			}), /*#__PURE__*/ (0, qd.jsx)(Yd.ScrollView, {
				nestedScrollEnabled: !0,
				style: o.scroll,
				children: /*#__PURE__*/ (0, qd.jsxs)(Zd, {
					spacing: 16,
					children: [
						/*#__PURE__*/ (0, qd.jsx)(RepositoryRadioGroup, {
							repos: Object.entries(s.candidates).map(function([e, t]) {
								return {
									url: e,
									name: c.get(e) ?? null,
									unavailable: Object.keys(t).length ? void 0 : "Nenhuma versão compatível"
								};
							}),
							value: s.repo,
							onChange: retargetRepository,
							disabled: t
						}),
						/*#__PURE__*/ (0, qd.jsx)(Yd.View, { children: /*#__PURE__*/ (0, qd.jsx)(Qd, { state: te }) }),
						u && (y === 0 ? /*#__PURE__*/ (0, qd.jsx)(ChannelRadioGroup, {
							listing: u,
							value: p ? null : s.channel,
							onChange: function onChange(e) {
								return h({
									repo: s.repo,
									channel: e
								});
							},
							disabled: t,
							constraints: m
						}) : /*#__PURE__*/ (0, qd.jsx)(VersionRadioGroup, {
							listing: u,
							value: p ? s.version : null,
							onChange: function onChange(e) {
								return h({
									repo: s.repo,
									version: e
								});
							},
							disabled: t,
							constraints: m
						}))
					]
				})
			})]
		});
	}
	async function describePlan(e) {
		var t = await listRepos(), n = /* @__PURE__ */ new Map();
		return Promise.all(e.actions.map(async function(e) {
			var r = n.get(e.repo);
			r || n.set(e.repo, r = listRepoPlugins(e.repo).catch(function() {
				return [];
			}));
			var i = (await r).find(function(t) {
				return t.id === e.id;
			}), a = t.find(function(t) {
				return t.url === e.repo;
			});
			return {
				action: e,
				id: e.id,
				name: i?.name || e.id,
				description: i?.description ?? "",
				icon: i?.icon ?? void 0,
				version: e.replaces ? `v${e.replaces} \u2192 v${e.version}` : `v${e.version}`,
				size: formatBytes(e.size),
				repository: a?.name || e.repo,
				dependents: e.dependents
			};
		}));
	}
	var qd, Jd, Yd, Xd, Zd, Qd, $d, ef, tf, nf, rf, af, of, sf = s((() => {
		qd = F(), vi(), B(), R(), Kc(), x(), Jd = /* @__PURE__ */ d(M(), 1), Yd = N(), Dh(), lf(), zu(), Uu(), Bd(), Gd(), {IconButton: Xd, Stack: Zd, Tabs: Qd, Text: $d, createStyles: ef, useSegmentedControlState: tf} = L, nf = getAssetIdByName("ArrowSmallLeftIcon", "png"), rf = "repo-install-plan-confirm", af = /*#__PURE__*/ (0, Jd.createContext)(null), of = ef({
			page: {
				flex: 1,
				gap: 12
			},
			title: { flex: 1 },
			scroll: { flex: 1 }
		});
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/repos.tsx
	async function findRepoListing(e, t, n = !1) {
		if (!n) try {
			return (await listRepoPlugins(e)).find(function(e) {
				return e.id === t;
			});
		} catch {}
		return await refreshRepo(e), (await listRepoPlugins(e)).find(function(e) {
			return e.id === t;
		});
	}
	function pickChannel(e, t) {
		var { channels: n } = e;
		return t && t in n ? t : "latest" in n ? "latest" : Object.keys(n).sort(function(e, t) {
			return e.localeCompare(t);
		})[0] ?? "latest";
	}
	function installPluginRef(e, t, n) {
		return installPlugins([e], { [e]: cf(t, n) }, n.type === "version" ? `As atualizações serão pausadas para ficar na v${n.version}. Escolha um canal ou ative "Permitir atualizações" para voltar a receber atualizações.` : void 0);
	}
	async function installPlugins(e, t = {}, n) {
		try {
			var r = await planAll(e, t);
			if (r.warnings.length && showErrorToast(r.warnings.map(describeIssue).join("\n"), "PLAN_WARNINGS"), !r.actions.length) return showErrorToast("Os plugins já estão instalados ou não há versões compatíveis.", "PLAN_NO_ACTIONS"), !0;
			var { showPluginPlanConfirmAlert: i } = await Promise.resolve().then(() => (sf(), Kd)), a = await i({
				ids: e,
				targets: t,
				plan: r,
				note: n
			});
			return a ? (await installFromRepo(a), await resyncPluginSources(), !0) : !1;
		} catch (e) {
			return handlePotentialPlanResolveError(e), !1;
		}
	}
	function handlePotentialPlanResolveError(e) {
		isPluginSystemErrorPayload(e) && e.code === Er.ResolveFailed ? showErrorToast(describeIssue(e.details), "PLAN_ERROR") : showErrorToast(messageOf$1(e), "PLAN_ERROR");
	}
	async function planAll(e, t) {
		var n = await Promise.all(e.map(function(e) {
			return planInstall(e, { targets: t });
		}));
		if (n.length === 1) return n[0];
		var r = /* @__PURE__ */ new Map();
		for (var { actions: i } of n) {
			var _loop = function(e) {
				var _loop = function(t, r) {
					var i = e.candidates[t];
					if (!i) return "continue";
					n[t] = Object.fromEntries(Object.entries(r).filter(function([e]) {
						return e in i;
					}));
				}, t = r.get(e.id);
				if (!t) return r.set(e.id, e), "continue";
				var n = {};
				for (var [i, a] of Object.entries(t.candidates)) _loop(i, a);
				r.set(e.id, {
					...t,
					dependents: [...t.dependents, ...e.dependents.filter(function(e) {
						return !t.dependents.some(function(t) {
							return t.id === e.id;
						});
					})],
					candidates: n
				});
			};
			for (var a of i) _loop(a);
		}
		var o = [...new Set(n.flatMap(function(e) {
			return e.warnings;
		}))];
		return {
			actions: [...r.values()],
			warnings: o
		};
	}
	function pluginRefOf(e) {
		var { source: t, pendingVersion: n } = getInternalPluginMeta(e);
		return t?.held ? {
			type: "version",
			version: n ?? vr(e.manifest.version)
		} : {
			type: "channel",
			channel: t?.channel ?? "latest",
			compatible: !0
		};
	}
	function retargetPluginRef(e, t) {
		if (e.type === "channel") return {
			...e,
			channel: pickChannel(t, e.channel)
		};
		if (e.version in t.versions) return e;
		var n = versionOfChannel(t, pickChannel(t));
		return n ? {
			type: "version",
			version: n
		} : {
			type: "channel",
			channel: pickChannel(t),
			compatible: !0
		};
	}
	function versionOfChannel(e, t) {
		return e.channels[t] ?? e.order[0];
	}
	var cf, lf = s((() => {
		U(), Kc(), xr(), Dh(), zu(), Uu(), cf = function planTargetOf(e, t) {
			return t.type === "version" ? {
				repo: e,
				version: t.version
			} : {
				repo: e,
				channel: t.channel,
				compatible: t.compatible
			};
		};
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/actions.tsx
	async function handleEnablePlugin(e) {
		var t = getMissingPluginDependencies(e);
		if (t.length) {
			showPluginMissingDependenciesAlert(e, t.map(function(t) {
				return {
					id: t,
					range: e.manifest.dependencies?.[t]?.version ?? "*"
				};
			}), function() {
				installPlugins(t).then(async function(t) {
					t && await handleEnablePlugin(e);
				}).catch(function(e) {
					return showErrorToast(messageOf$1(e), "INSTALL_ERROR");
				});
			});
			return;
		}
		var n = getPluginDependencies(e).filter(function(e) {
			return !isPluginEnabledInActiveSlot(e);
		}), r = function action() {
			return Nu.run(e.manifest.id, enable);
		};
		async function enable() {
			try {
				await enablePluginInActiveSlot(e, !0);
			} catch (e) {
				showErrorToast(messageOf$1(e), "ENABLE_ERROR");
				return;
			}
			try {
				await runPluginLate(e);
			} catch (e) {
				showErrorToast(messageOf$1(e), "START_ERROR");
			}
			var t = getRelinkableDependents(e);
			t.length && showPluginRelinkAlert(e, t, async function(e) {
				await Promise.all(t.filter(function(t) {
					return e.has(t.manifest.id);
				}).map(function(e) {
					return stopPlugin(e).then(function() {
						return runPluginLate(e);
					}).catch(b);
				}));
			});
		}
		n.length ? showPluginHasDependenciesAlert(e, n, r) : await r();
	}
	async function handleDisablePlugin(e) {
		var t = getLinkedOptionalDependents(e), n = getPluginDependents(e), r = function action(t) {
			return Nu.run(e.manifest.id, function() {
				return i(t);
			});
		}, i = async function disable(n) {
			await disablePluginInActiveSlot(e), await Promise.all(t.map(function(e) {
				return n.has(e.manifest.id) ? runPluginLate(e).catch(b) : disablePluginInActiveSlot(e).catch(b);
			}));
			var r = getUnusedPluginDependencies(e);
			r.length && showPluginUnusedDependenciesAlert(e, r, async function(e) {
				for (var t of r) e.has(t.manifest.id) && isPluginEnabledInActiveSlot(t) && !getPluginDependents(t, !0).some(isPluginEnabledInActiveSlot) && await disablePluginInActiveSlot(t).catch(b);
			});
		}, a = n.filter(isPluginEnabledInActiveSlot);
		a.length || t.length ? showPluginHasDependentsAlert(e, a, t, r) : await r(/* @__PURE__ */ new Set());
	}
	var uf = s((() => {
		U(), x(), Dh(), Fu(), lf(), zu();
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/knownSettings.ts
	function initKnownSettings(e, t) {
		ff = createKnownSettings(e, t);
		for (var n of df) ff.remember(n);
	}
	function rememberSettings(e) {
		df.add(e), ff.remember(e);
	}
	function forgetSettings(e) {
		df.delete(e), ff.forget(e);
	}
	var df, ff, pf, mf = s((() => {
		Ku(), df = /* @__PURE__ */ new Set(), ff = createKnownSettings([], function() {}), pf = function hasSettings(e) {
			return e.SettingsComponent !== void 0 || ff.has(e.manifest.id);
		};
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/fresh.ts
	function createFreshTracker(e, t) {
		var n = new Set(e), r = /* @__PURE__ */ new Set(), i = e === void 0;
		return { mark(e) {
			var a = !1;
			for (var o of e) n.has(o) || (n.add(o), i || r.add(o), a = !0);
			return a && t([...n]), r;
		} };
	}
	var hf = s((() => {}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/language.ts
	function localize({ name: e, description: t, i18n: n }, r) {
		var i = r === "pt" ? void 0 : n?.[r];
		return {
			name: gf(i?.name, e),
			description: gf(i?.description, t)
		};
	}
	function createLanguage(e, t) {
		var n = e === "en" ? "en" : "pt", r = /* @__PURE__ */ new Set();
		return {
			get: function get() {
				return n;
			},
			set(e) {
				if (e !== n) {
					n = e, t(e);
					for (var i of r) i();
				}
			},
			subscribe(e) {
				return r.add(e), function() {
					r.delete(e);
				};
			}
		};
	}
	var gf, _f = s((() => {
		gf = function pick(e, t) {
			return e?.trim() ? e : t;
		};
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/preferences.ts
	function initPreferences(e, t) {
		yf = createLanguage(e.language, function(e) {
			return t({ language: e });
		}), bf = createFreshTracker(e.seenPlugins, function(e) {
			return t({ seenPlugins: e });
		});
	}
	function useLocalized(e) {
		var t = wf(), { name: n, description: r, i18n: i } = e;
		return (0, vf.useMemo)(function() {
			return localize({
				name: n,
				description: r,
				i18n: i
			}, t);
		}, [
			n,
			r,
			i,
			t
		]);
	}
	var vf, yf, bf, xf, Sf, Cf, wf, Tf, Ef, Df = s((() => {
		vf = /* @__PURE__ */ d(M(), 1), hf(), _f(), yf = createLanguage(void 0, function() {}), xf = /* @__PURE__ */ new Set(), Sf = function subscribe(e) {
			return yf.subscribe(e);
		}, Cf = function current() {
			return yf.get();
		}, wf = function usePluginLanguage() {
			return (0, vf.useSyncExternalStore)(Sf, Cf);
		}, Tf = function setPluginLanguage(e) {
			return yf.set(e);
		}, Ef = function markFreshPlugins(e) {
			return bf?.mark(e) ?? xf;
		};
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/RefreshButton.tsx
	function RefreshButton({ loading: e, onPress: t }) {
		return /*#__PURE__*/ (0, Of.jsx)(kf, {
			size: "sm",
			variant: "secondary",
			icon: Af,
			text: "Atualizar",
			loading: e,
			disabled: e,
			onPress: t
		});
	}
	var Of, kf, Af, jf = s((() => {
		Of = F(), vi(), R(), {Button: kf} = L, Af = getAssetIdByName("RetryIcon", "png");
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginRefPickerActionSheet.tsx
	function PluginRefPickerActionSheet({ id: e, repo: t, pluginRef: n, onSelect: r }) {
		var [i, a] = (0, Nf.useState)(n), [o, s] = (0, Nf.useState)(), [c, l] = (0, Nf.useState)(!1), u = (0, Nf.useRef)(!1), [d, f] = (0, Nf.useState)(0), p = (0, Nf.useCallback)(async function(n) {
			l(!0);
			try {
				s(await findRepoListing(t, e, n) ?? null);
			} catch (e) {
				showErrorToast(messageOf$1(e), "LISTING_ERROR"), n || s(null);
			} finally {
				l(!1);
			}
		}, [t, e]);
		(0, Nf.useEffect)(function() {
			p(!1);
		}, [p]);
		var m = (0, Nf.useCallback)(function(e) {
			return f(e.nativeEvent.layout.width);
		}, []), h = (0, Nf.useMemo)(function() {
			if (!o) return [];
			var e = function select(e) {
				u.current || (u.current = !0, Promise.resolve(r(e)).then(function(t) {
					t && a(e);
				}).finally(function() {
					u.current = !1;
				}));
			}, t = Object.keys(o.channels), n = Object.keys(o.versions);
			return [{
				id: "channels",
				label: "Canais",
				count: t.length,
				page: /*#__PURE__*/ (0, Mf.jsx)(RefPage, {
					empty: "Nenhum canal neste repositório.",
					children: t.length > 0 && /*#__PURE__*/ (0, Mf.jsx)(Lf, {
						spacing: 16,
						children: [!0, !1].map(function(t) {
							return /*#__PURE__*/ (0, Mf.jsx)(ChannelRadioGroup, {
								compatible: t,
								listing: o,
								value: i.type === "channel" && !!i.compatible === t ? i.channel : null,
								onChange: function onChange(n) {
									return e({
										type: "channel",
										channel: n,
										compatible: t
									});
								}
							}, String(t));
						})
					})
				})
			}, {
				id: "versions",
				label: "Versões",
				count: n.length,
				page: /*#__PURE__*/ (0, Mf.jsx)(RefPage, {
					empty: "Nenhuma versão neste repositório.",
					children: n.length > 0 && /*#__PURE__*/ (0, Mf.jsx)(VersionRadioGroup, {
						listing: o,
						value: i.type === "version" ? i.version : null,
						onChange: function onChange(t) {
							return e({
								type: "version",
								version: t
							});
						}
					})
				})
			}];
		}, [
			o,
			i,
			r
		]), g = Vf({
			items: h,
			pageWidth: d,
			defaultIndex: i.type === "version" ? Uf : Hf
		}), _ = Wf();
		return /*#__PURE__*/ (0, Mf.jsx)(Ff, {
			scrollable: !0,
			header: /*#__PURE__*/ (0, Mf.jsx)(SheetHeader, {
				title: "Escolha um canal ou uma versão",
				action: /*#__PURE__*/ (0, Mf.jsx)(RefreshButton, {
					loading: c,
					onPress: function onPress() {
						return p(!0);
					}
				})
			}),
			children: h.length ? /*#__PURE__*/ (0, Mf.jsxs)(Pf.View, {
				style: _.body,
				onLayout: m,
				children: [/*#__PURE__*/ (0, Mf.jsx)(Pf.View, { children: /*#__PURE__*/ (0, Mf.jsx)(Rf, { state: g }) }), /*#__PURE__*/ (0, Mf.jsx)(If, { state: g })]
			}) : o === null && /*#__PURE__*/ (0, Mf.jsx)(RefPage, { empty: "Este repositório não oferece mais este plugin." })
		});
	}
	function RefPage({ children: e, empty: t }) {
		var n = Wf(), { bottom: r } = Wi.useSafeAreaInsets();
		return /*#__PURE__*/ (0, Mf.jsx)(Di.BottomSheetScrollView, {
			style: n.page,
			contentContainerStyle: [n.pageContent, { paddingBottom: 16 + r }],
			children: e || /*#__PURE__*/ (0, Mf.jsx)(zf, {
				variant: "text-md/medium",
				color: "text-muted",
				children: t
			})
		});
	}
	function openPluginRefPickerActionSheet(e) {
		qo.openLazy(Promise.resolve({ default: PluginRefPickerActionSheet }), "HUECORD_PLUGIN_REF_PICKER", e, "stack");
	}
	var Mf, Nf, Pf, Ff, If, Lf, Rf, zf, Bf, Vf, Hf, Uf, Wf, Gf = s((() => {
		Mf = F(), Vo(), B(), R(), Oi(), Gi(), Nf = /* @__PURE__ */ d(M(), 1), Pf = N(), Dh(), lf(), zu(), Gd(), jf(), {BottomSheet: Ff, SegmentedControlPages: If, Stack: Lf, Tabs: Rf, Text: zf, createStyles: Bf, useSegmentedControlState: Vf} = L, Hf = 0, Uf = 1, Wf = Bf({
			body: {
				flex: 1,
				gap: 20,
				paddingTop: 8
			},
			page: { flex: 1 },
			pageContent: { marginHorizontal: 16 }
		});
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginRepositoryPickerActionSheet.tsx
	function PluginRepositoryPickerActionSheet({ id: e, name: t, repo: n, onSelect: r }) {
		var [i, a] = (0, qf.useState)(n), [o, s] = (0, qf.useState)(null), [c, l] = (0, qf.useState)(!1), u = (0, qf.useRef)(!1), d = $f(), { bottom: f } = Wi.useSafeAreaInsets(), p = (0, qf.useCallback)(async function(t) {
			l(!0);
			try {
				var n = (await listRepos()).filter(function(e) {
					return e.enabled && !e.internal;
				}), r = [], i = await Promise.all(n.map(function(n) {
					return findRepoListing(n.url, e, t).catch(function(e) {
						r.push(`${n.name ?? n.url}: ${messageOf$1(e)}`);
					});
				}));
				t && r.length && showErrorToast(r.join("\n"), "REFRESH_ERROR");
				var a = new Map((await listRepos()).map(function(e) {
					return [e.url, e.name];
				}));
				s(n.flatMap(function(e, t) {
					var n = i[t];
					return n ? [{
						url: e.url,
						name: a.get(e.url) ?? e.name,
						listing: n
					}] : [];
				}));
			} catch (e) {
				showErrorToast(messageOf$1(e), "REFRESH_ERROR");
			} finally {
				l(!1);
			}
		}, [e]);
		return (0, qf.useEffect)(function() {
			p(!1);
		}, [p]), /*#__PURE__*/ (0, Kf.jsx)(Yf, {
			header: /*#__PURE__*/ (0, Kf.jsx)(SheetHeader, {
				title: "Escolha um repositório",
				action: /*#__PURE__*/ (0, Kf.jsx)(RefreshButton, {
					loading: c,
					onPress: function onPress() {
						return p(!0);
					}
				})
			}),
			children: /*#__PURE__*/ (0, Kf.jsx)(Jf.View, {
				style: [d.body, { paddingBottom: 16 + f }],
				children: o?.length ? /*#__PURE__*/ (0, Kf.jsx)(RepositoryRadioGroup, {
					title: `Repositórios que oferecem ${t}`,
					repos: o,
					value: i,
					onChange: function onChange(e) {
						var t = o.find(function(t) {
							return t.url === e;
						});
						!u.current && t && (u.current = !0, Promise.resolve(r(t)).then(function(e) {
							e && a(t.url);
						}).finally(function() {
							u.current = !1;
						}));
					}
				}) : o && /*#__PURE__*/ (0, Kf.jsx)(Xf, { children: /*#__PURE__*/ (0, Kf.jsx)(Zf, {
					label: "Nenhum repositório oferece este plugin",
					subLabel: "Adicione um repositório que o ofereça ou atualize para verificar de novo."
				}) })
			})
		});
	}
	function openPluginRepositoryPickerActionSheet(e) {
		qo.openLazy(Promise.resolve({ default: PluginRepositoryPickerActionSheet }), "HUECORD_PLUGIN_REPOSITORY_PICKER", e, "stack");
	}
	var Kf, qf, Jf, Yf, Xf, Zf, Qf, $f, ep = s((() => {
		Kf = F(), Vo(), B(), R(), Gi(), Kc(), qf = /* @__PURE__ */ d(M(), 1), Jf = N(), Dh(), lf(), zu(), Gd(), jf(), {BottomSheet: Yf, TableRowGroup: Xf, TableRow: Zf, createStyles: Qf} = L, $f = Qf({ body: {
			paddingHorizontal: 16,
			paddingTop: 8
		} });
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginSourceRows.tsx
	function RepositoryPickerRow({ text: e, onPress: t }) {
		return /*#__PURE__*/ (0, tp.jsx)(np, {
			icon: /*#__PURE__*/ (0, tp.jsx)(TableRowAssetIcon, { name: "GlobeEarthIcon" }),
			label: "Repositório",
			subLabel: e,
			arrow: !!t,
			onPress: t
		});
	}
	function RefPickerRow({ pluginRef: e, version: t, onPress: n }) {
		var r = e?.type === "channel" ? e.compatible ? e.channel : `${e.channel} (exato)` : null;
		return /*#__PURE__*/ (0, tp.jsx)(np, {
			icon: /*#__PURE__*/ (0, tp.jsx)(TableRowAssetIcon, { name: "LocationIcon" }),
			label: r ? "Canal" : "Versão",
			subLabel: r ? `${r} • ${t}` : t,
			arrow: !!n,
			onPress: n
		});
	}
	var tp, np, rp = s((() => {
		tp = F(), Vo(), R(), {TableRow: np} = L;
	})), ip = /* @__PURE__ */ l({ PluginIcon: () => PluginIcon });
	function PluginIcon({ icon: e, defaultIcon: t = sp, size: n = 20, danger: r = !1, tintColor: i, style: a }) {
		var o = cp(), s = e?.startsWith("data:");
		return /*#__PURE__*/ (0, ap.jsx)(op.Image, {
			source: s ? { uri: e } : e ? getAssetIdByName(e) ?? t : t,
			style: [
				!s && (r ? o.danger : i ? { tintColor: i } : o.icon),
				{
					width: n,
					height: n
				},
				a
			]
		});
	}
	var ap, op, sp, cp, lp = s((() => {
		ap = F(), vi(), eo(), R(), op = N(), sp = getAssetIdByName("PuzzlePieceIcon", "png"), cp = L.createStyles({
			icon: { tintColor: P.default.colors.TEXT_STRONG },
			danger: { tintColor: P.default.colors.TEXT_FEEDBACK_CRITICAL }
		});
	})), up = /* @__PURE__ */ l({ default: () => PluginRelationsListActionSheet });
	function PluginRow({ plugin: e, dependency: t, variant: n, showInstalledVersion: r = !1 }) {
		var { id: i, name: a, version: o, icon: s } = e.manifest, c = `${i}${r ? `@${vr(o)}` : ""}${t ? ` ${gp(t)}` : ""}`;
		return /*#__PURE__*/ (0, dp.jsx)(mp, {
			icon: /*#__PURE__*/ (0, dp.jsx)(PluginIcon, {
				danger: n === "danger",
				icon: s ?? void 0,
				size: 24
			}),
			label: a,
			subLabel: c,
			variant: n,
			onPress: function onPress() {
				return Mi.setString(c);
			}
		});
	}
	function PluginRelationsListActionSheet({ title: e, unsatisfiedTitle: t, dependencyMap: n, plugins: r, unsatisfiedPlugins: i }) {
		return /*#__PURE__*/ (0, dp.jsx)(fp, { children: /*#__PURE__*/ (0, dp.jsxs)(pp, {
			spacing: 24,
			style: { paddingTop: 8 },
			children: [/*#__PURE__*/ (0, dp.jsx)(hp, {
				hasIcons: !0,
				title: e,
				children: r.map(function(e) {
					return /*#__PURE__*/ (0, dp.jsx)(PluginRow, {
						plugin: e,
						dependency: n?.[e.manifest.id],
						showInstalledVersion: !0
					}, e.manifest.id);
				})
			}), !!i?.length && /*#__PURE__*/ (0, dp.jsx)(hp, {
				hasIcons: !0,
				title: t,
				children: i?.map(function(e) {
					if (typeof e == "string") {
						var t = n?.[e];
						return /*#__PURE__*/ (0, dp.jsx)(mp, {
							icon: /*#__PURE__*/ (0, dp.jsx)(PluginIcon, {
								icon: "CircleQuestionIcon",
								danger: !0,
								size: 24
							}),
							label: e,
							subLabel: `${e} (não instalado) ${gp(t)}`,
							variant: "danger",
							onPress: function onPress() {
								return Mi.setString(e);
							}
						}, e);
					}
					return /*#__PURE__*/ (0, dp.jsx)(PluginRow, {
						plugin: e,
						variant: "danger",
						dependency: n?.[e.manifest.id]
					}, e.manifest.id);
				})
			})]
		}) });
	}
	var dp, fp, pp, mp, hp, gp, _p = s((() => {
		dp = F(), R(), Pi(), xr(), lp(), {ActionSheet: fp, Stack: pp, TableRow: mp, TableRowGroup: hp} = L, gp = function formatDependencyRequirement(e) {
			return `(${e.version ?? "*"} ${e.optional ? "opcional" : "obrigatória"})`;
		};
	})), vp = /* @__PURE__ */ l({
		IdRow: () => IdRow,
		default: () => PluginOptionsActionSheet,
		showCopiedToClipboardToast: () => showCopiedToClipboardToast
	});
	function PluginOptionsActionSheet({ plugin: e, sheetKey: t }) {
		return /*#__PURE__*/ (0, K.jsx)(bp, { children: /*#__PURE__*/ (0, K.jsx)(pd, { children: /*#__PURE__*/ (0, K.jsx)(PluginTooltipsProvider, { children: /*#__PURE__*/ (0, K.jsx)(PluginOptions, {
			plugin: e,
			sheetKey: t
		}) }) }) });
	}
	function PluginOptions({ plugin: e, sheetKey: t }) {
		var n = usePluginEnabledInActiveSlot(e), r = getInternalPluginMeta(e), i = isPluginEssential(r), a = isPluginPendingUpdate(e), { name: o, author: s, contributors: c, description: l, icon: u, version: d } = e.manifest, [f, p] = usePluginTooltip(G.PendingUpdate);
		return /*#__PURE__*/ (0, K.jsxs)(Ep, {
			spacing: 24,
			style: { paddingTop: 8 },
			children: [
				/*#__PURE__*/ (0, K.jsx)(Rm, {
					info: {
						name: o,
						description: l,
						icon: u,
						i18n: e.manifest.i18n,
						version: vr(d)
					},
					author: /*#__PURE__*/ (0, K.jsx)(Lm, {
						pluginName: o,
						author: s,
						contributors: c
					}),
					tags: /*#__PURE__*/ (0, K.jsx)(Mm, { tags: installedPluginTags(e, n) }),
					actions: !i && /*#__PURE__*/ (0, K.jsx)(yp.Pressable, {
						onPress: function onPress() {
							a && p();
						},
						ref: f,
						children: /*#__PURE__*/ (0, K.jsx)(Bm, {
							plugin: e,
							enabled: n,
							toggleDisabled: a
						})
					})
				}),
				/*#__PURE__*/ (0, K.jsx)(PluginActions, {
					plugin: e,
					closeSheet: function closeSheet() {
						qo.hideActionSheet(t);
					}
				}),
				/*#__PURE__*/ (0, K.jsx)(ErrorsSection, {
					plugin: e,
					meta: r
				}),
				/*#__PURE__*/ (0, K.jsx)(UpdatesSection, {
					plugin: e,
					meta: r
				}),
				/*#__PURE__*/ (0, K.jsx)(AdvancedSection, {
					plugin: e,
					meta: r
				})
			]
		});
	}
	function ErrorsSection({ plugin: e, meta: t }) {
		var n = [...e.errors, ...t.nativeErrors];
		return n.length > 0 && /*#__PURE__*/ (0, K.jsx)(Sp, {
			hasIcons: !0,
			children: /*#__PURE__*/ (0, K.jsx)(Cp, {
				variant: "danger",
				label: "Erros",
				icon: /*#__PURE__*/ (0, K.jsx)(TableRowAssetIcon, {
					variant: "danger",
					name: "CircleErrorIcon"
				}),
				subLabel: `${Lu(n.length, "erro", "erros")}. Toque para copiar.`,
				onPress: function onPress() {
					Mi.setString(n.map(formatPluginSystemErrorPayload).join("\n\n")), showCopiedToClipboardToast();
				}
			})
		});
	}
	function AdvancedSection({ plugin: e, meta: t }) {
		var n = usePluginFlags(e), r = usePluginStatus(e), i = getPluginDependents(e, !0), a = getPluginDependencies(e, !1), { id: o, name: s } = e.manifest;
		return /*#__PURE__*/ (0, K.jsxs)(Sp, {
			hasIcons: !0,
			title: "Avançado",
			children: [
				/*#__PURE__*/ (0, K.jsx)(IdRow, { id: o }),
				/*#__PURE__*/ (0, K.jsx)(Cp, {
					icon: /*#__PURE__*/ (0, K.jsx)(TableRowAssetIcon, { name: "CircleInformationIcon" }),
					label: "Status",
					subLabel: bitFieldToString(A, r)
				}),
				/*#__PURE__*/ (0, K.jsx)(Cp, {
					icon: /*#__PURE__*/ (0, K.jsx)(TableRowAssetIcon, { name: "FlagIcon" }),
					label: "Sinalizadores",
					subLabel: bitFieldToString(j, n)
				}),
				t.iflags > 0 && /*#__PURE__*/ (0, K.jsx)(Cp, {
					icon: /*#__PURE__*/ (0, K.jsx)(TableRowAssetIcon, { name: "FlagIcon" }),
					label: "Sinalizadores internos",
					subLabel: bitFieldToString(Lr, t.iflags)
				}),
				a.length > 0 && /*#__PURE__*/ (0, K.jsx)(Cp, {
					icon: /*#__PURE__*/ (0, K.jsx)(TableRowAssetIcon, { name: "ListBulletsIcon" }),
					label: "Dependências",
					subLabel: `${s} depende de ${Lu(a.length, "outro plugin", "outros plugins")}`,
					onPress: function onPress() {
						qo.openLazy(Promise.resolve().then(() => (_p(), up)), `plugin-deps-${o}`, {
							title: `Dependências de ${s}`,
							unsatisfiedTitle: `Dependências não atendidas de ${s}`,
							unsatisfiedPlugins: getUnsatisfiedPluginDependencies(e).map(function(e) {
								return H.get(e) ?? e;
							}),
							plugins: a,
							dependencyMap: e.manifest.dependencies
						}, "stack");
					}
				}),
				i.length > 0 && /*#__PURE__*/ (0, K.jsx)(Cp, {
					icon: /*#__PURE__*/ (0, K.jsx)(TableRowAssetIcon, { name: "ListBulletsIcon" }),
					label: "Dependentes",
					subLabel: `${Lu(i.length, "outro plugin depende", "outros plugins dependem")} de ${s}`,
					onPress: function onPress() {
						qo.openLazy(Promise.resolve().then(() => (_p(), up)), `plugin-dependents-${o}`, {
							title: `Dependentes de ${s}`,
							plugins: i
						}, "stack");
					}
				})
			]
		});
	}
	function UpdatesSection({ plugin: e, meta: t }) {
		var n = usePluginSource(e), r = isPluginInternal(t) && !n, i = n?.repo ?? null, { id: a, name: o } = e.manifest;
		return usePluginFlags(e), /*#__PURE__*/ (0, K.jsxs)(Sp, {
			title: "Atualizações",
			children: [
				!isPluginInternal(t) && /*#__PURE__*/ (0, K.jsx)(AllowUpdatesRow, {
					plugin: e,
					held: n?.held ?? !1
				}),
				/*#__PURE__*/ (0, K.jsx)(RepositoryPickerRow, {
					text: useRepositoryText(i, r),
					onPress: r ? void 0 : function() {
						return openPluginRepositoryPickerActionSheet({
							id: a,
							name: o,
							repo: i,
							onSelect: function onSelect(t) {
								return installPluginRef(a, t.url, retargetPluginRef(pluginRefOf(e), t.listing));
							}
						});
					}
				}),
				/*#__PURE__*/ (0, K.jsx)(RefPickerRow, {
					pluginRef: i ? pluginRefOf(e) : void 0,
					version: versionTextOf(e),
					onPress: i ? function() {
						return openPluginRefPickerActionSheet({
							id: a,
							repo: i,
							pluginRef: pluginRefOf(e),
							onSelect: function onSelect(e) {
								return installPluginRef(a, i, e);
							}
						});
					} : void 0
				})
			]
		});
	}
	function AllowUpdatesRow({ plugin: e, held: t }) {
		var n = !t;
		return /*#__PURE__*/ (0, K.jsx)(wp, {
			icon: /*#__PURE__*/ (0, K.jsx)(TableRowAssetIcon, { IconComponent: lookupGeneratedIconComponent("RefreshIcon") }),
			label: "Permitir atualizações",
			subLabel: n ? void 0 : /*#__PURE__*/ (0, K.jsxs)(Tp, {
				color: "text-feedback-critical",
				variant: "text-xs/medium",
				children: ["Outros plugins não poderão ser atualizados se precisarem de uma versão mais nova de ", e.manifest.name]
			}),
			value: n,
			onValueChange: function onValueChange(t) {
				setUpdatesPaused(e, !t).catch(function(e) {
					return showErrorToast(messageOf$1(e), "PAUSE_UPDATES_ERROR");
				});
			}
		});
	}
	function bitFieldToString(e, t) {
		return Object.entries(e).filter(function([, e]) {
			return t & e;
		}).map(function([e]) {
			return e;
		}).join(", ") || "-";
	}
	function IdRow({ id: e }) {
		return /*#__PURE__*/ (0, K.jsx)(Cp, {
			icon: /*#__PURE__*/ (0, K.jsx)(TableRowAssetIcon, { name: "IdIcon" }),
			label: "ID",
			subLabel: e,
			onPress: function onPress() {
				Mi.setString(e), showCopiedToClipboardToast();
			}
		});
	}
	function PluginActions({ plugin: e, closeSheet: t }) {
		var [n, r] = usePluginTooltip(G.ControlBlocked), [i, a] = usePluginTooltip(G.Start), o = getInternalPluginMeta(e), s = isPluginStartable(e), c = isPluginStarted(e), l = usePluginEnabled(e), u = !!usePluginStatus(e), d = !u && (!s || Fc), f = Pu(e.manifest.id), p = function control(t, n) {
			return Nu.run(e.manifest.id, async function() {
				try {
					await t();
				} catch (e) {
					showErrorToast(messageOf$1(e), n);
				}
			});
		};
		return /*#__PURE__*/ (0, K.jsxs)(Ep, {
			direction: "horizontal",
			justify: "space-around",
			style: {
				paddingHorizontal: 8,
				paddingVertical: 16
			},
			children: [
				pf(e) && /*#__PURE__*/ (0, K.jsx)(yp.Pressable, {
					onPress: function onPress() {
						c || a();
					},
					children: /*#__PURE__*/ (0, K.jsx)(xp, {
						ref: i,
						variant: "secondary",
						size: "lg",
						icon: kp,
						label: "Configurações",
						disabled: !c,
						onPress: function onPress() {
							openPluginSettings(e), t();
						}
					})
				}),
				l && !isPluginEssential(o) && /*#__PURE__*/ (0, K.jsx)(yp.Pressable, {
					onPress: function onPress() {
						d && r();
					},
					children: /*#__PURE__*/ (0, K.jsx)(xp, {
						ref: n,
						variant: "secondary",
						size: "lg",
						icon: u ? Ap : Op,
						label: u ? "Parar" : "Iniciar",
						disabled: d || f,
						onPress: function onPress() {
							return p(function() {
								return u ? stopPlugin(e) : runPluginLate(e);
							}, "RUN_STOP_ERROR");
						}
					})
				}),
				u && !isPluginEssential(o) && /*#__PURE__*/ (0, K.jsx)(xp, {
					variant: "secondary",
					size: "lg",
					icon: Mp,
					label: "Reiniciar",
					disabled: f || Fc,
					onPress: function onPress() {
						return p(async function() {
							await stopPlugin(e), await runPluginLate(e);
						}, "RESTART_ERROR");
					}
				}),
				/*#__PURE__*/ (0, K.jsx)(xp, {
					variant: "secondary",
					size: "lg",
					icon: Dp,
					label: "Limpar dados",
					onPress: function onPress() {
						showPluginClearDataConfirmation(e, t);
					}
				}),
				!isPluginInternal(o) && /*#__PURE__*/ (0, K.jsx)(xp, {
					variant: "destructive",
					size: "lg",
					icon: jp,
					label: hasPluginStub(o) ? "Desinstalar atualizações" : "Desinstalar",
					onPress: function onPress() {
						showPluginUninstallConfirmation(e, t);
					}
				})
			]
		});
	}
	function showCopiedToClipboardToast() {
		Xo.open("HUECORD_PLUGIN_SETTINGS_COPIED", {
			text: "Copiado para a área de transferência",
			icon: Np
		});
	}
	var K, yp, bp, xp, Sp, Cp, wp, Tp, Ep, Dp, Op, kp, Ap, jp, Mp, Np, Pp = s((() => {
		K = F(), vi(), Vo(), B(), R(), Pi(), U(), ju(), xr(), ao(), yp = N(), gd(), Dh(), Fu(), mf(), lf(), zu(), Wm(), Gf(), ep(), rp(), Sd(), {ActionSheet: bp, IconButton: xp, TableRowGroup: Sp, TableRow: Cp, TableSwitchRow: wp, Text: Tp, Stack: Ep} = L, Dp = getAssetIdByName("FileWarningIcon", "png"), Op = getAssetIdByName("PlayIcon", "png"), kp = getAssetIdByName("SettingsIcon", "png"), Ap = getAssetIdByName("HandRequestSpeakIcon", "png"), jp = getAssetIdByName("TrashIcon", "png"), Mp = getAssetIdByName("RetryIcon", "png"), Np = lookupGeneratedIconComponent("CopyIcon");
	})), Fp = /* @__PURE__ */ l({ default: () => BrowsePluginActionSheet });
	function BrowsePluginActionSheet({ entry: e, onInstall: t, sheetKey: n }) {
		var [r, i] = (0, Lp.useState)({
			url: e.repoUrl,
			name: e.repoName,
			listing: e.listing
		}), [a, o] = (0, Lp.useState)({
			type: "channel",
			channel: e.channel,
			compatible: !0
		}), { listing: s } = r, { id: c, name: l } = s, u = a.type === "version" ? a.version : versionOfChannel(s, a.channel) ?? "";
		return /*#__PURE__*/ (0, Ip.jsx)(Rp, { children: /*#__PURE__*/ (0, Ip.jsxs)(Bp, {
			spacing: 24,
			style: { paddingTop: 8 },
			children: [
				/*#__PURE__*/ (0, Ip.jsx)(Rm, {
					info: s,
					author: /*#__PURE__*/ (0, Ip.jsx)(Lm, {
						pluginName: l,
						author: s.author,
						contributors: s.contributors
					}),
					actions: /*#__PURE__*/ (0, Ip.jsx)(zp, {
						size: "sm",
						text: "Instalar",
						icon: Hp,
						onPress: function onPress() {
							qo.hideActionSheet(n), t(r.url, a);
						}
					})
				}),
				/*#__PURE__*/ (0, Ip.jsxs)(Vp, {
					hasIcons: !0,
					title: "Origem",
					children: [/*#__PURE__*/ (0, Ip.jsx)(RepositoryPickerRow, {
						text: Ru(r.url, r.name),
						onPress: function onPress() {
							return openPluginRepositoryPickerActionSheet({
								id: c,
								name: l,
								repo: r.url,
								onSelect: function onSelect(e) {
									return i(e), o(function(t) {
										return retargetPluginRef(t, e.listing);
									}), !0;
								}
							});
						}
					}), /*#__PURE__*/ (0, Ip.jsx)(RefPickerRow, {
						pluginRef: a,
						version: a.type === "channel" && a.compatible ? `até v${u}` : `v${u}`,
						onPress: function onPress() {
							return openPluginRefPickerActionSheet({
								id: c,
								repo: r.url,
								pluginRef: a,
								onSelect: function onSelect(e) {
									return o(e), !0;
								}
							});
						}
					})]
				}),
				/*#__PURE__*/ (0, Ip.jsx)(Vp, {
					hasIcons: !0,
					title: "Avançado",
					children: /*#__PURE__*/ (0, Ip.jsx)(IdRow, { id: c })
				})
			]
		}) });
	}
	var Ip, Lp, Rp, zp, Bp, Vp, Hp, Up = s((() => {
		Ip = F(), vi(), B(), R(), Lp = /* @__PURE__ */ d(M(), 1), lf(), zu(), Wm(), Pp(), Gf(), ep(), rp(), {ActionSheet: Rp, Button: zp, Stack: Bp, TableRowGroup: Vp} = L, Hp = getAssetIdByName("DownloadIcon", "png");
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/contacts.ts
	function openUserProfile(e) {
		var [t] = lookupModule(jt("showUserProfileActionSheet").and(C(Gp([
			as,
			qp("UserStore"),
			Kp(1),
			Kp(2),
			Kp(3),
			k
		]))));
		t ? t({ userId: e }, "stack") : showErrorToast("Não foi possível abrir o perfil do usuário", "OPEN_PROFILE_ERROR");
	}
	function openLink(e) {
		var t = function open() {
			return Wp.Linking.openURL(e);
		}, [n] = lookupModule(w("handleClick").and(C(Gp([
			Kp(1),
			qp("ChannelStore"),
			qp("GuildStore"),
			Kp(2),
			qp("MessageStore"),
			k
		]))));
		n ? n.handleClick({
			href: e,
			onConfirm: t
		}) : t();
	}
	var Wp, Gp, Kp, qp, Jp = s((() => {
		Za(), os(), vs(), D(), T(), Wp = N(), Dh(), {ordered: Gp, relative: Kp} = C, qp = function getStoreModuleId(e) {
			return lookupModule(hs(e))[1];
		};
	})), Yp = /* @__PURE__ */ l({ default: () => PluginContributorsActionSheet });
	function PluginContributorsActionSheet({ pluginName: e, author: t, contributors: n }) {
		var [r, i] = (0, Xp.useState)(0), a = (0, Xp.useCallback)(function(e) {
			return i(e.nativeEvent.layout.width);
		}, []), o = (0, Xp.useMemo)(function() {
			return [t, ...n].map(function(e, t) {
				var n = parsePluginContributor(e) ?? {
					name: e,
					ids: [],
					links: []
				};
				return {
					id: String(t),
					label: n.name,
					page: /*#__PURE__*/ (0, q.jsx)(ContributorEntries, { contributor: n })
				};
			});
		}, [t, n]), s = om({
			items: o,
			pageWidth: r
		}), c = um(), l = /*#__PURE__*/ (0, q.jsx)(ContributorsSheetTitle, { title: `Colaboradores de ${e}` });
		if (o.length === 1) {
			var [u] = o;
			return /*#__PURE__*/ (0, q.jsx)(Qp, {
				scrollable: !0,
				header: l,
				children: /*#__PURE__*/ (0, q.jsx)(Zp.View, {
					style: c.body,
					children: u.page
				})
			});
		}
		return /*#__PURE__*/ (0, q.jsx)(Qp, {
			scrollable: !0,
			header: l,
			children: /*#__PURE__*/ (0, q.jsxs)(Zp.View, {
				style: c.body,
				onLayout: a,
				children: [/*#__PURE__*/ (0, q.jsx)(Zp.View, { children: /*#__PURE__*/ (0, q.jsx)(nm, {
					state: s,
					grow: o.length <= cm
				}) }), /*#__PURE__*/ (0, q.jsx)($p, { state: s })]
			})
		});
	}
	function ContributorsSheetTitle({ title: e }) {
		var t = um();
		return /*#__PURE__*/ (0, q.jsx)(Zp.View, {
			style: t.header,
			children: /*#__PURE__*/ (0, q.jsx)(im, {
				variant: "redesign/heading-18/bold",
				color: "mobile-text-heading-primary",
				accessibilityRole: "header",
				children: e
			})
		});
	}
	function ContributorEntries({ contributor: e }) {
		var t = um(), { bottom: n } = Wi.useSafeAreaInsets(), r = [...new Set(e.ids)].slice(0, sm), i = Array.from(new Map(e.links.map(function(e) {
			return [e.url, e];
		})).values()).slice(0, sm);
		return /*#__PURE__*/ (0, q.jsx)(Zp.View, {
			style: [t.page, { paddingBottom: 16 + n }],
			children: r.length || i.length ? /*#__PURE__*/ (0, q.jsx)(ContributorEntryRows, {
				name: e.name,
				ids: r,
				links: i
			}) : /*#__PURE__*/ (0, q.jsx)(im, {
				variant: "text-md/medium",
				color: "text-muted",
				children: "Nenhuma informação de contato."
			})
		});
	}
	function ContributorEntryRows({ name: e, ids: t, links: n }) {
		return /*#__PURE__*/ (0, q.jsxs)(tm, {
			hasIcons: !0,
			title: `Contatos de ${e}`,
			children: [t.map(function(e) {
				return /*#__PURE__*/ (0, q.jsx)(em, {
					icon: /*#__PURE__*/ (0, q.jsx)(TableRowAssetIcon, { name: "ClydeIcon" }),
					label: "Discord",
					subLabel: e,
					arrow: !0,
					onPress: function onPress() {
						return openUserProfile(e);
					}
				}, e);
			}), n.map(function({ url: e, label: t }) {
				return /*#__PURE__*/ (0, q.jsx)(em, {
					icon: /*#__PURE__*/ (0, q.jsx)(TableRowAssetIcon, { name: "LinkIcon" }),
					label: t ?? lm(e),
					subLabel: t ? lm(e) : void 0,
					arrow: !0,
					onPress: function onPress() {
						return openLink(e);
					}
				}, e);
			})]
		});
	}
	var q, Xp, Zp, Qp, $p, em, tm, nm, im, am, om, sm, cm, lm, um, dm = s((() => {
		q = F(), Vo(), R(), Gi(), xr(), Xp = /* @__PURE__ */ d(M(), 1), Zp = N(), Jp(), {BottomSheet: Qp, SegmentedControlPages: $p, TableRow: em, TableRowGroup: tm, Tabs: nm, Text: im, createStyles: am, useSegmentedControlState: om} = L, sm = 5, cm = 3, lm = function formatLink(e) {
			return e.replace(/^(?:https?:\/\/|mailto:)/i, "").replace(/\/$/, "");
		}, um = am({
			header: {
				flexDirection: "row",
				marginHorizontal: 16,
				justifyContent: "center"
			},
			body: {
				flex: 1,
				gap: 20,
				paddingTop: 8
			},
			page: {
				flex: 1,
				marginHorizontal: 16
			}
		});
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/sheets.tsx
	function showPluginOptionsActionSheet(e) {
		var t = "plugin-options-action-sheet";
		qo.openLazy(Promise.resolve().then(() => (Pp(), vp)), t, {
			plugin: e,
			sheetKey: t
		});
	}
	function showBrowsePluginActionSheet(e) {
		var t = "browse-plugin-action-sheet";
		qo.openLazy(Promise.resolve().then(() => (Up(), Fp)), t, {
			...e,
			sheetKey: t
		});
	}
	function showPluginContributorsActionSheet(e) {
		qo.openLazy(Promise.resolve().then(() => (dm(), Yp)), "plugin-contributors-action-sheet", e, "stack");
	}
	var fm = s((() => {
		B();
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/Pill.tsx
	function Pill({ label: e, icon: t, trailingIcon: n = vm, accessibilityLabel: r, onPress: i }) {
		var a = ym();
		return /*#__PURE__*/ (0, pm.jsxs)(mm.Pressable, {
			accessibilityRole: "button",
			accessibilityLabel: r,
			accessibilityValue: { text: e },
			android_ripple: gm,
			hitSlop: _m,
			style: a.pill,
			onPress: i,
			children: [
				t != null && /*#__PURE__*/ (0, pm.jsx)(mm.Image, {
					source: t,
					style: a.pillIcon
				}),
				/*#__PURE__*/ (0, pm.jsx)(hm, {
					color: "control-secondary-text-default",
					variant: "text-sm/semibold",
					lineClamp: 1,
					style: a.pillText,
					children: e
				}),
				n != null && /*#__PURE__*/ (0, pm.jsx)(mm.Image, {
					source: n,
					style: a.pillIcon
				})
			]
		});
	}
	var pm, mm, hm, gm, _m, vm, ym, bm = s((() => {
		pm = F(), vi(), eo(), R(), mm = N(), {Text: hm} = L, gm = { borderless: !1 }, _m = {
			top: 12,
			bottom: 12,
			left: 4,
			right: 4
		}, vm = getAssetIdByName("ChevronSmallDownIcon", "png"), ym = L.createStyles({
			pill: {
				flexDirection: "row",
				alignItems: "center",
				gap: 4,
				flexShrink: 1,
				paddingVertical: 2,
				paddingLeft: 8,
				paddingRight: 4,
				borderRadius: 999,
				overflow: "hidden",
				backgroundColor: P.default.colors.CONTROL_SECONDARY_BACKGROUND_DEFAULT,
				borderWidth: 1,
				borderColor: P.default.colors.CONTROL_SECONDARY_BORDER_DEFAULT
			},
			pillText: { flexShrink: 1 },
			pillIcon: {
				tintColor: P.default.colors.CONTROL_SECONDARY_TEXT_DEFAULT,
				width: 14,
				height: 14
			}
		});
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginCard.tsx
	function installedPluginTags(e, t) {
		var n = getInternalPluginMeta(e), r = isPluginErrored(e) || isPluginFailed(e), i = isPluginPendingUpdate(e), a = [];
		return r ? a.push({
			key: "error",
			label: "Com erro",
			tone: "critical"
		}) : t ? isPluginStarted(e) ? a.push({
			key: "on",
			label: "Ativo",
			tone: "positive"
		}) : isPluginStopped(e) && a.push({
			key: "stopped",
			label: "Parado",
			tone: "warning"
		}) : a.push({
			key: "off",
			label: "Desativado",
			tone: "muted"
		}), i ? a.push({
			key: "update",
			label: "Atualização",
			tone: "brand"
		}) : isPluginPendingReload(e) && a.push({
			key: "reload",
			label: "Recarregar",
			tone: "warning"
		}), n.source?.held === !0 && a.push({
			key: "held",
			label: "Atualizações pausadas",
			tone: "muted"
		}), a;
	}
	var J, xm, Sm, Cm, wm, Tm, Em, Dm, Om, km, Am, jm, Mm, Nm, Pm, Fm, Im, Lm, Rm, zm, Bm, Vm, Hm, Um, Wm = s((() => {
		J = F(), vi(), uo(), Oo(), eo(), R(), U(), ju(), xr(), xm = /* @__PURE__ */ d(M(), 1), Sm = N(), uf(), Dh(), Fu(), mf(), Df(), fm(), zu(), bm(), lp(), Sd(), {Card: Cm, Text: wm, Stack: Tm, Button: Em, createStyles: Dm} = L, Om = getAssetIdByName("SettingsIcon", "png"), km = getAssetIdByName("DownloadIcon", "png"), Am = { borderless: !1 }, jm = /*#__PURE__*/ (0, xm.memo)(function PluginCard({ onPress: e, accessibilityHint: t, ...n }) {
			var r = Um(), i = /*#__PURE__*/ (0, J.jsx)(Rm, {
				...n,
				compact: !0
			});
			return /*#__PURE__*/ (0, J.jsx)(Cm, {
				style: [r.card, I.grow],
				children: e ? /*#__PURE__*/ (0, J.jsx)(Sm.Pressable, {
					accessibilityRole: "button",
					accessibilityLabel: n.info.name,
					accessibilityHint: t,
					android_ripple: Am,
					style: [r.cardContent, I.grow],
					onPress: e,
					children: i
				}) : /*#__PURE__*/ (0, J.jsx)(Sm.View, {
					style: [r.cardContent, I.grow],
					children: i
				})
			});
		}), Mm = /*#__PURE__*/ (0, xm.memo)(function PluginTags({ tags: e }) {
			var t = Um();
			return e.length ? /*#__PURE__*/ (0, J.jsx)(Sm.View, {
				style: t.tagRow,
				children: e.map(function(e) {
					return /*#__PURE__*/ (0, J.jsx)(Sm.View, {
						style: [t.tag, t[`${e.tone}Border`]],
						children: /*#__PURE__*/ (0, J.jsx)(wm, {
							variant: "text-xs/semibold",
							style: t[`${e.tone}Text`],
							children: e.label
						})
					}, e.key);
				})
			}) : null;
		}), Nm = getAssetIdByName("GlobeEarthIcon", "png"), Pm = { borderless: !1 }, Fm = 24, Im = 36, Lm = /*#__PURE__*/ (0, xm.memo)(function PluginAuthor({ pluginName: e, author: t, contributors: n = [], small: r }) {
			var i = r ? "text-sm/medium" : "heading-md/medium", a = Um(), o = parsePluginContributor(t);
			if (!o || !(o.ids.length || o.links.length || n.length)) return /*#__PURE__*/ (0, J.jsx)(wm, {
				color: "text-subtle",
				style: a.author,
				variant: i,
				children: o?.name ?? t
			});
			for (var s = n.length, c = n.map(function(e) {
				return parsePluginContributor(e);
			}).filter(function(e) {
				return !!e;
			}), l = "", u = 0; u < c.length;) {
				var d = u === 0 ? c[u].name : `${l}, ${c[u].name}`;
				if (d.length <= Fm) l = d, u++;
				else {
					u === c.length - 1 && d.length <= Im && (l = d, u++);
					break;
				}
			}
			var f = c.length - u;
			return /*#__PURE__*/ (0, J.jsx)(Sm.Pressable, {
				accessibilityRole: "button",
				accessibilityHint: "Mostra os contatos do autor e dos colaboradores",
				android_ripple: Pm,
				style: a.author,
				onPress: function onPress() {
					return showPluginContributorsActionSheet({
						pluginName: e,
						author: t,
						contributors: n
					});
				},
				children: /*#__PURE__*/ (0, J.jsxs)(wm, {
					variant: i,
					style: a.authorClickableText,
					children: [o.name, s ? l ? `, ${l}` + (f ? `, ${Lu(f, "colaborador", "colaboradores")}` : "") : `, ${Lu(s, "colaborador", "colaboradores")}` : ""]
				})
			});
		}), Rm = /*#__PURE__*/ (0, xm.memo)(function PluginInfo({ info: { name: e, description: t, i18n: n, icon: r, version: i, size: a, repository: o, onPressVersion: s, onPressRepository: c }, author: l, extraInfo: u, actions: d, footer: f, tags: p, buttons: m, compact: h }) {
			var g = Um(), { name: _, description: v } = useLocalized({
				name: e,
				description: t,
				i18n: n
			}), y = i && !a ? `v${i}` : void 0;
			return /*#__PURE__*/ (0, J.jsxs)(Tm, {
				spacing: 10,
				children: [
					/*#__PURE__*/ (0, J.jsxs)(Tm, {
						direction: "horizontal",
						spacing: 12,
						style: [I.grow, g.topContainer],
						children: [
							/*#__PURE__*/ (0, J.jsx)(Sm.View, {
								style: g.iconTile,
								children: /*#__PURE__*/ (0, J.jsx)(PluginIcon, {
									icon: r ?? void 0,
									size: 24
								})
							}),
							/*#__PURE__*/ (0, J.jsxs)(Tm, {
								spacing: 2,
								style: I.flex,
								children: [/*#__PURE__*/ (0, J.jsx)(wm, {
									variant: "heading-md/bold",
									color: "text-strong",
									lineClamp: 2,
									children: _
								}), l ? /*#__PURE__*/ (0, J.jsxs)(Tm, {
									direction: "horizontal",
									spacing: 0,
									align: "baseline",
									style: g.byline,
									children: [
										/*#__PURE__*/ (0, J.jsxs)(wm, {
											color: "text-subtle",
											variant: "text-sm/medium",
											children: ["por", " "]
										}),
										l,
										y ? /*#__PURE__*/ (0, J.jsx)(wm, {
											color: "text-subtle",
											variant: "text-sm/medium",
											children: ` \u2022 ${y}`
										}) : null
									]
								}) : y && /*#__PURE__*/ (0, J.jsx)(wm, {
									color: "text-subtle",
									variant: "text-sm/medium",
									children: y
								})]
							}),
							u,
							a && (s ? /*#__PURE__*/ (0, J.jsx)(Pill, {
								label: i ? `${i} \u2022 ${a}` : a,
								accessibilityLabel: `Mudar a versão de ${_}`,
								onPress: s
							}) : /*#__PURE__*/ (0, J.jsx)(wm, {
								color: "text-subtle",
								variant: "text-sm/medium",
								children: i ? `${i} \u2022 ${a}` : a
							})),
							d
						]
					}),
					o && (c ? /*#__PURE__*/ (0, J.jsx)(Sm.View, {
						style: g.pillRow,
						children: /*#__PURE__*/ (0, J.jsx)(Pill, {
							label: o,
							icon: Nm,
							accessibilityLabel: `Mudar o repositório de ${_}`,
							onPress: c
						})
					}) : /*#__PURE__*/ (0, J.jsxs)(Tm, {
						direction: "horizontal",
						spacing: 4,
						align: "center",
						children: [/*#__PURE__*/ (0, J.jsx)(Sm.Image, {
							source: Nm,
							style: g.repositoryIcon
						}), /*#__PURE__*/ (0, J.jsx)(wm, {
							color: "text-subtle",
							variant: "text-sm/medium",
							lineClamp: 1,
							children: o
						})]
					})),
					!!v && /*#__PURE__*/ (0, J.jsx)(wm, {
						style: I.grow,
						variant: "text-md/medium",
						color: "text-default",
						lineClamp: h ? 4 : void 0,
						children: v
					}),
					p,
					f,
					m ? /*#__PURE__*/ (0, J.jsx)(Sm.View, {
						style: g.buttonRow,
						children: m
					}) : null
				]
			});
		}), zm = /*#__PURE__*/ (0, xm.memo)(function InstalledPluginCard({ plugin: e, meta: t }) {
			var n = usePluginEnabledInActiveSlot(e), { manifest: r } = e, { name: i, description: a, icon: o, i18n: s, author: c, contributors: l } = r, u = vr(r.version), d = (0, xm.useMemo)(function() {
				return {
					name: i,
					description: a,
					icon: o,
					i18n: s,
					version: u
				};
			}, [
				i,
				a,
				o,
				s,
				u
			]);
			usePluginFlags(e), usePluginStatus(e), usePluginSource(e);
			var f = isPluginEssential(t), p = isPluginStarted(e), m = isPluginPendingUpdate(e), h = f || m, [g, _] = usePluginTooltip(G.Start), [v, y] = usePluginTooltip(f ? G.Essential : G.PendingUpdate);
			return /*#__PURE__*/ (0, J.jsx)(jm, {
				info: d,
				author: /*#__PURE__*/ (0, J.jsx)(Lm, {
					pluginName: i,
					author: c,
					contributors: l,
					small: !0
				}),
				tags: /*#__PURE__*/ (0, J.jsx)(Mm, { tags: installedPluginTags(e, n) }),
				accessibilityHint: "Abre as opções do plugin",
				onPress: function onPress() {
					showPluginOptionsActionSheet(e);
				},
				actions: /*#__PURE__*/ (0, J.jsx)(Sm.Pressable, {
					onPress: function onPress() {
						h && y();
					},
					ref: v,
					children: /*#__PURE__*/ (0, J.jsx)(Bm, {
						plugin: e,
						enabled: n,
						toggleDisabled: h
					})
				}),
				buttons: pf(e) ? /*#__PURE__*/ (0, J.jsx)(Sm.Pressable, {
					ref: g,
					onPress: function onPress() {
						p || _();
					},
					children: /*#__PURE__*/ (0, J.jsx)(Em, {
						size: "sm",
						variant: "secondary",
						text: "Configurar",
						icon: Om,
						disabled: !p,
						onPress: function onPress() {
							openPluginSettings(e);
						}
					}, p ? "started" : "stopped")
				}) : void 0
			});
		}), Bm = /*#__PURE__*/ (0, xm.memo)(function InstalledPluginSwitch({ plugin: e, enabled: t, toggleDisabled: n }) {
			var r = Pu(e.manifest.id);
			return /*#__PURE__*/ (0, J.jsx)(FormSwitch, {
				disabled: n || r,
				onValueChange: function onValueChange(t) {
					(t ? handleEnablePlugin(e) : handleDisablePlugin(e)).catch(function(e) {
						return showErrorToast(messageOf$1(e), "TOGGLE_ERROR");
					});
				},
				value: t
			}, e.manifest.id);
		}), Vm = /*#__PURE__*/ (0, xm.memo)(function BrowsePluginCard({ entry: e, onInstall: t }) {
			var [n, r] = (0, xm.useState)(!1), { listing: i } = e, a = (0, xm.useMemo)(function() {
				return {
					...i,
					version: e.version || void 0
				};
			}, [i, e.version]), o = (0, xm.useCallback)(function(e, n) {
				r(!0), t(i.id, e, n).finally(function() {
					return r(!1);
				});
			}, [t, i.id]), s = function showSheet() {
				showBrowsePluginActionSheet({
					entry: e,
					onInstall: o
				});
			};
			return /*#__PURE__*/ (0, J.jsx)(jm, {
				info: a,
				author: /*#__PURE__*/ (0, J.jsx)(Lm, {
					pluginName: i.name,
					author: i.author,
					contributors: i.contributors,
					small: !0
				}),
				tags: e.fresh ? /*#__PURE__*/ (0, J.jsx)(Mm, { tags: [Hm] }) : void 0,
				accessibilityHint: "Abre as opções de instalação",
				onPress: s,
				buttons: /*#__PURE__*/ (0, J.jsx)(Em, {
					size: "sm",
					text: n ? "Instalando..." : "Instalar",
					icon: km,
					loading: n,
					disabled: n,
					accessibilityHint: "Pressione e segure para ver as opções de instalação",
					onPress: function onPress() {
						return o(e.repoUrl, {
							type: "channel",
							channel: e.channel,
							compatible: !0
						});
					},
					onLongPress: s
				})
			});
		}), Hm = {
			key: "new",
			label: "Novo",
			tone: "brand"
		}, Um = Dm({
			card: {
				padding: 0,
				margin: 6,
				overflow: "hidden"
			},
			cardContent: { padding: 14 },
			topContainer: { alignItems: "center" },
			iconTile: {
				width: 44,
				height: 44,
				borderRadius: 12,
				alignItems: "center",
				justifyContent: "center",
				backgroundColor: P.default.colors.BACKGROUND_MOD_SUBTLE
			},
			byline: { flexWrap: "wrap" },
			author: { flexShrink: 1 },
			authorClickableText: {
				color: P.default.colors.TEXT_BRAND,
				fontWeight: "bold"
			},
			repositoryIcon: {
				tintColor: P.default.colors.TEXT_MUTED,
				width: 14,
				height: 14
			},
			pillRow: { flexDirection: "row" },
			tagRow: {
				flexDirection: "row",
				flexWrap: "wrap",
				gap: 6
			},
			tag: {
				borderRadius: 999,
				borderWidth: 1,
				paddingHorizontal: 8,
				paddingVertical: 2
			},
			buttonRow: {
				flexDirection: "row",
				flexWrap: "wrap",
				gap: 8
			},
			positiveBorder: { borderColor: P.default.colors.TEXT_FEEDBACK_POSITIVE },
			positiveText: { color: P.default.colors.TEXT_FEEDBACK_POSITIVE },
			criticalBorder: { borderColor: P.default.colors.TEXT_FEEDBACK_CRITICAL },
			criticalText: { color: P.default.colors.TEXT_FEEDBACK_CRITICAL },
			brandBorder: { borderColor: P.default.colors.TEXT_BRAND },
			brandText: { color: P.default.colors.TEXT_BRAND },
			warningBorder: { borderColor: P.default.colors.TEXT_FEEDBACK_WARNING },
			warningText: { color: P.default.colors.TEXT_FEEDBACK_WARNING },
			mutedBorder: { borderColor: P.default.colors.TEXT_MUTED },
			mutedText: { color: P.default.colors.TEXT_MUTED }
		});
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginDependentsChoiceAlert.tsx
	function PluginDependentsChoiceAlert({ title: e, content: t, confirmText: n, cancelText: r = "Cancelar", confirmVariant: i = "destructive", toggleLabel: a, locked: o, selectable: s, defaultSelected: c = !0, action: l }) {
		var { available: u, bodyRef: d, onLayout: f, actionsEnd: p } = useAlertBodyHeight(), m = (0, Km.useMemo)(function() {
			return [...o, ...s].map(jd);
		}, [o, s]), [h, g] = (0, Km.useState)(168 * m.length), [_, v] = (0, Km.useState)(function() {
			return new Set(c ? s.map(function(e) {
				return e.manifest.id;
			}) : void 0);
		}), y = (0, Km.useCallback)(function(e) {
			return s.some(function(t) {
				return t.manifest.id === e;
			});
		}, [s]), ee = (0, Km.useCallback)(function(e, t) {
			v(function(n) {
				var r = new Set(n);
				return t ? r.add(e) : r.delete(e), r;
			});
		}, []), te = (0, Km.useCallback)(function({ id: e }) {
			return {
				actions: /*#__PURE__*/ (0, Gm.jsx)(Checkbox, {
					"aria-label": a,
					disabled: !y(e),
					checked: _.has(e),
					onToggle: function onToggle(t) {
						return ee(e, t);
					}
				}),
				onPress: y(e) ? function() {
					return ee(e, !_.has(e));
				} : void 0,
				accessibilityHint: `Alterna "${a}"`
			};
		}, [
			y,
			_,
			a,
			ee
		]);
		return /*#__PURE__*/ (0, Gm.jsx)(Jm, {
			title: e,
			content: t,
			extraContent: /*#__PURE__*/ (0, Gm.jsx)(qm.View, {
				ref: d,
				onLayout: f,
				style: { height: Math.min(h, u) },
				children: /*#__PURE__*/ (0, Gm.jsx)(PluginFlashList, {
					plugins: m,
					onContentSizeChange: function onContentSizeChange(e, t) {
						return g(t);
					},
					extrasOf: te
				})
			}),
			actions: /*#__PURE__*/ (0, Gm.jsxs)(Gm.Fragment, { children: [
				/*#__PURE__*/ (0, Gm.jsx)(Ym, {
					text: n,
					variant: i,
					onPress: function onPress() {
						return l(_);
					}
				}),
				/*#__PURE__*/ (0, Gm.jsx)(Ym, {
					text: r,
					variant: "secondary"
				}),
				p
			] })
		});
	}
	var Gm, Km, qm, Jm, Ym, Xm = s((() => {
		Gm = F(), To(), R(), Km = /* @__PURE__ */ d(M(), 1), qm = N(), ku(), Wm(), Nd(), {AlertModal: Jm, AlertActionButton: Ym} = L;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginHasDependenciesAlert.tsx
	function PluginHasDependenciesAlert({ plugin: e, dependencies: t, action: n }) {
		var { available: r, bodyRef: i, onLayout: a, actionsEnd: o } = useAlertBodyHeight(), [s, c] = (0, Qm.useState)(168 * t.length);
		return /*#__PURE__*/ (0, Zm.jsx)(eh, {
			title: "O plugin precisa de outros plugins",
			content: /*#__PURE__*/ (0, Zm.jsxs)(nh, {
				color: "text-default",
				children: [
					"O plugin",
					" ",
					/*#__PURE__*/ (0, Zm.jsx)(nh, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.manifest.name
					}),
					" ",
					"depende de",
					" ",
					Lu(t.length, "outro plugin", "outros plugins"),
					" ",
					"para funcionar. Se continuar, estes plugins também serão ativados:"
				]
			}),
			extraContent: /*#__PURE__*/ (0, Zm.jsx)($m.View, {
				ref: i,
				onLayout: a,
				style: { height: Math.min(s, r) },
				children: /*#__PURE__*/ (0, Zm.jsx)(PluginFlashList, {
					plugins: t.map(jd),
					onContentSizeChange: function onContentSizeChange(e, t) {
						return c(t);
					}
				})
			}),
			actions: /*#__PURE__*/ (0, Zm.jsxs)(Zm.Fragment, { children: [
				/*#__PURE__*/ (0, Zm.jsx)(th, {
					onPress: n,
					text: "Ativar todos",
					variant: "primary"
				}),
				/*#__PURE__*/ (0, Zm.jsx)(th, {
					text: "Cancelar",
					variant: "secondary"
				}),
				o
			] })
		});
	}
	var Zm, Qm, $m, eh, th, nh, rh = s((() => {
		Zm = F(), R(), Qm = /* @__PURE__ */ d(M(), 1), $m = N(), ku(), zu(), Wm(), Nd(), {AlertModal: eh, AlertActionButton: th, Text: nh} = L;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginMissingDependenciesAlert.tsx
	function PluginMissingDependenciesAlert({ plugin: e, dependencies: t, action: n }) {
		return /*#__PURE__*/ (0, ih.jsx)(ah, {
			title: "Faltam dependências do plugin",
			content: /*#__PURE__*/ (0, ih.jsxs)(sh, {
				color: "text-default",
				children: [
					"O plugin",
					" ",
					/*#__PURE__*/ (0, ih.jsx)(sh, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.manifest.name
					}),
					" ",
					"precisa de plugins que não estão instalados. Instale-os a partir dos seus repositórios para ativá-lo."
				]
			}),
			extraContent: /*#__PURE__*/ (0, ih.jsx)(ch, { children: t.map(function(e) {
				return /*#__PURE__*/ (0, ih.jsx)(lh, {
					label: e.id,
					subLabel: `Requer a versão ${e.range}`
				}, e.id);
			}) }),
			actions: /*#__PURE__*/ (0, ih.jsxs)(ih.Fragment, { children: [/*#__PURE__*/ (0, ih.jsx)(oh, {
				text: "Pesquisar plugins",
				variant: "primary",
				onPress: n
			}), /*#__PURE__*/ (0, ih.jsx)(oh, {
				text: "Cancelar",
				variant: "secondary"
			})] })
		});
	}
	var ih, ah, oh, sh, ch, lh, uh = s((() => {
		ih = F(), R(), {AlertModal: ah, AlertActionButton: oh, Text: sh, TableRowGroup: ch, TableRow: lh} = L;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginUninstallConfirmationAlert.tsx
	function PluginUninstallConfirmationAlert({ plugin: e, dependencies: t, action: n }) {
		var { available: r, bodyRef: i, onLayout: a, actionsEnd: o } = useAlertBodyHeight(), [s, c] = (0, dh.useState)(168 * t.length), l = isPluginPendingReload(e) || isPluginPendingUpdate(e), u = hasPluginStub(getInternalPluginMeta(e));
		return /*#__PURE__*/ (0, Y.jsx)(ph, {
			title: u ? `Desinstalar as atualizações de ${e.manifest.name}?` : `Desinstalar ${e.manifest.name}?`,
			content: /*#__PURE__*/ (0, Y.jsx)(hh, {
				color: "text-default",
				children: u ? /*#__PURE__*/ (0, Y.jsxs)(Y.Fragment, { children: [
					"A versão integrada de",
					" ",
					/*#__PURE__*/ (0, Y.jsx)(hh, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.manifest.name
					}),
					" ",
					"será restaurada. Todos os dados dele serão removidos. Isso não pode ser desfeito."
				] }) : /*#__PURE__*/ (0, Y.jsxs)(Y.Fragment, { children: [
					/*#__PURE__*/ (0, Y.jsx)(hh, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.manifest.name
					}),
					" ",
					"e todos os dados dele serão removidos. Isso não pode ser desfeito."
				] })
			}),
			extraContent: /*#__PURE__*/ (0, Y.jsxs)(Y.Fragment, { children: [l && /*#__PURE__*/ (0, Y.jsx)(hh, {
				variant: "text-md/semibold",
				color: "text-feedback-critical",
				children: "Este plugin está esperando recarregar. Desinstalar agora pode causar efeitos colaterais indesejados."
			}), t.length > 0 && /*#__PURE__*/ (0, Y.jsxs)(Y.Fragment, { children: [/*#__PURE__*/ (0, Y.jsxs)(hh, {
				variant: "text-md/semibold",
				color: "text-feedback-warning",
				children: [
					"Estes plugins precisam de ",
					e.manifest.name,
					"e serão desativados:"
				]
			}), /*#__PURE__*/ (0, Y.jsx)(fh.View, {
				ref: i,
				onLayout: a,
				style: { height: Math.min(s, r) },
				children: /*#__PURE__*/ (0, Y.jsx)(PluginFlashList, {
					plugins: t.map(jd),
					onContentSizeChange: function onContentSizeChange(e, t) {
						return c(t);
					}
				})
			})] })] }),
			actions: /*#__PURE__*/ (0, Y.jsxs)(Y.Fragment, { children: [
				/*#__PURE__*/ (0, Y.jsx)(mh, {
					onPress: n,
					text: u ? "Desinstalar atualizações" : "Desinstalar",
					variant: "destructive"
				}),
				/*#__PURE__*/ (0, Y.jsx)(mh, {
					text: "Cancelar",
					variant: "secondary"
				}),
				o
			] })
		});
	}
	var Y, dh, fh, ph, mh, hh, gh = s((() => {
		Y = F(), R(), U(), dh = /* @__PURE__ */ d(M(), 1), fh = N(), ku(), Wm(), Nd(), {AlertModal: ph, AlertActionButton: mh, Text: hh} = L;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/RepoRemoveConfirmationAlert.tsx
	function RepoRemoveConfirmationAlert({ repo: e, action: t }) {
		return /*#__PURE__*/ (0, _h.jsx)(vh, {
			title: "Remover o repositório?",
			content: /*#__PURE__*/ (0, _h.jsxs)(bh, {
				color: "text-default",
				children: [
					/*#__PURE__*/ (0, _h.jsx)(bh, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.name ?? e.url
					}),
					" ",
					"será removido."
				]
			}),
			actions: /*#__PURE__*/ (0, _h.jsxs)(_h.Fragment, { children: [/*#__PURE__*/ (0, _h.jsx)(yh, {
				onPress: t,
				text: "Remover",
				variant: "destructive"
			}), /*#__PURE__*/ (0, _h.jsx)(yh, {
				text: "Cancelar",
				variant: "secondary"
			})] })
		});
	}
	var _h, vh, yh, bh, xh = s((() => {
		_h = F(), R(), {AlertModal: vh, AlertActionButton: yh, Text: bh} = L;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/navigation.ts
	function currentRoot(e) {
		var t = e.getRootState?.(), n = t?.routes ?? [];
		return n[t?.index ?? n.length - 1]?.name;
	}
	function openSettingsRoute(e, t) {
		var n = function go() {
			currentRoot(e) === Sh ? e.navigate(t) : e.navigate(Sh, { screen: t });
		};
		if (e.isReady()) return n();
		var r = !1, i = e.addListener("ready", function() {
			r || (r = !0, typeof i == "function" && i(), n());
		});
	}
	var Sh, Ch, wh = s((() => {
		Sh = "settings", Ch = function isInSettings(e) {
			return currentRoot(e) === Sh;
		};
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/alerts.tsx
	function showPluginClearDataConfirmation(e, t) {
		var n = "plugin-clear-data-confirmation";
		async function action() {
			try {
				await deleteStorageForPlugin(e), await deleteJsonStorageForPlugin(e);
			} catch (e) {
				alert(getErrorStack(e));
			}
			t();
		}
		z.openAlert(n, /*#__PURE__*/ (0, Th.jsx)(PluginClearDataConfirmationAlert, {
			plugin: e,
			action
		}));
	}
	function showPluginUninstallConfirmation(e, t) {
		var n = "plugin-uninstall-confirmation";
		async function action() {
			await uninstallExternalPlugin(e), t();
		}
		z.openAlert(n, /*#__PURE__*/ (0, Th.jsx)(PluginUninstallConfirmationAlert, {
			plugin: e,
			dependencies: getCascadeDisabledDependents(e),
			action
		}));
	}
	function getCascadeDisabledDependents(e) {
		var t = /* @__PURE__ */ new Set();
		if (!isPluginEnabledInActiveSlot(e)) return [];
		var n = function visit1(e) {
			for (var r of getPluginDependents(e)) !t.has(r) && isPluginEnabledInActiveSlot(r) && (t.add(r), n(r));
		};
		return n(e), [...t];
	}
	function openPluginSettings(e) {
		e.SettingsComponent && isPluginStarted(e) && openSettingsRoute(Ss.getRootNavigationRef(), e.manifest.id);
	}
	function showPluginHasDependenciesAlert(e, t, n) {
		z.openAlert("plugin-has-dependencies", /*#__PURE__*/ (0, Th.jsx)(PluginHasDependenciesAlert, {
			plugin: e,
			dependencies: t,
			action: n
		}));
	}
	function showPluginMissingDependenciesAlert(e, t, n) {
		z.openAlert("plugin-missing-dependencies", /*#__PURE__*/ (0, Th.jsx)(PluginMissingDependenciesAlert, {
			plugin: e,
			dependencies: t,
			action: n
		}));
	}
	function showRemoveRepoConfirmation(e, t) {
		var n = "repo-remove-confirmation";
		async function action() {
			await t();
		}
		z.openAlert(n, /*#__PURE__*/ (0, Th.jsx)(RepoRemoveConfirmationAlert, {
			repo: e,
			action
		}));
	}
	function showPluginHasDependentsAlert(e, t, n, r) {
		z.openAlert("plugin-has-dependents", /*#__PURE__*/ (0, Th.jsx)(PluginDependentsChoiceAlert, {
			title: "Plugin em uso",
			content: /*#__PURE__*/ (0, Th.jsxs)(Eh, {
				color: "text-default",
				children: [
					"Outros plugins estão usando",
					" ",
					/*#__PURE__*/ (0, Th.jsx)(Eh, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.manifest.name
					}),
					".",
					"\n",
					t.length > 0 && "Os plugins que precisam dele serão desativados. ",
					n.length > 0 && "Escolha quais plugins devem continuar rodando. Eles serão reiniciados sem este plugin."
				]
			}),
			confirmText: "Continuar",
			toggleLabel: "Continuar rodando",
			locked: t,
			selectable: n,
			action: r
		}));
	}
	function showPluginUnusedDependenciesAlert(e, t, n) {
		z.openAlert("plugin-unused-dependencies", /*#__PURE__*/ (0, Th.jsx)(PluginDependentsChoiceAlert, {
			title: "Desativar plugins sem uso?",
			content: /*#__PURE__*/ (0, Th.jsxs)(Eh, {
				color: "text-default",
				children: [
					"Estes plugins foram ativados para",
					" ",
					/*#__PURE__*/ (0, Th.jsx)(Eh, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.manifest.name
					}),
					", e nenhum outro plugin os usa agora. Escolha quais plugins desativar."
				]
			}),
			confirmText: "Desativar",
			cancelText: "Manter todos",
			toggleLabel: "Desativar",
			locked: [],
			selectable: t,
			action: n
		}));
	}
	function showPluginRelinkAlert(e, t, n) {
		z.openAlert("plugin-relink-dependents", /*#__PURE__*/ (0, Th.jsx)(PluginDependentsChoiceAlert, {
			title: "Reiniciar plugins para ganhar recursos?",
			content: /*#__PURE__*/ (0, Th.jsxs)(Eh, {
				color: "text-default",
				children: [
					"Estes plugins foram iniciados enquanto",
					" ",
					/*#__PURE__*/ (0, Th.jsx)(Eh, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.manifest.name
					}),
					" ",
					"estava indisponível. Você pode ganhar novos recursos se reiniciá-los agora."
				]
			}),
			confirmText: "Reiniciar",
			cancelText: "Não, obrigado",
			confirmVariant: "primary",
			toggleLabel: "Reiniciar",
			locked: [],
			selectable: t,
			action: n
		}));
	}
	function showErrorToast(e, t) {
		Xo.open(`HUECORD_PLUGINS_ERROR:${t}`, {
			text: e,
			variant: "critical"
		});
	}
	var Th, Eh, Dh = s((() => {
		Th = F(), B(), R(), Cs(), U(), m(), gu(), xu(), Xm(), rh(), uh(), gh(), xh(), wh(), {Text: Eh} = L;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/available.ts
	function latestOf(e) {
		var t = e.channels.latest ?? e.order[0];
		return t ? e.versions[t] : void 0;
	}
	function availablePlugins(e, t, n) {
		var r = /* @__PURE__ */ new Set(), i = [];
		for (var a of e) for (var o of a) if (!(r.has(o.id) || t(o.id))) {
			r.add(o.id);
			var s = latestOf(o), c = Object.fromEntries(Object.entries(s?.dependencies ?? {}).map(function([e, { optional: t }]) {
				return [e, { optional: t }];
			}));
			n({
				id: o.id,
				name: o.name,
				description: o.description,
				author: o.author,
				dependencies: c
			}) && i.push({
				id: o.id,
				name: o.name,
				description: o.description,
				size: s?.size
			});
		}
		return i;
	}
	var Oh = s((() => {}));
	//#endregion
	//#region src/plugins/start/settings.themes/update.ts
	function isRetryable(e) {
		if (!isPluginSystemErrorPayload(e)) return !1;
		if (e.code === Er.InstallFailed) return !0;
		if (e.code !== Er.ResolveFailed) return !1;
		var t = e.details;
		return t?.type === "unavailable" || t?.type === "unresolved" && t.reason === "unavailable";
	}
	async function updateWithRetries(e, { update: t, refresh: n, wait: r }) {
		for (var _loop = async function(e) {
			var a = i.errors.filter(function({ error: e }) {
				return isRetryable(e);
			});
			if (!a.length) return "break";
			await r(Ah * 2 ** (e - 1)), await n();
			var o = await t(a.map(function(e) {
				return e.id;
			}));
			i = {
				installed: [...i.installed, ...o.installed],
				pending: [...i.pending, ...o.pending],
				errors: [...i.errors.filter(function(e) {
					return !a.includes(e);
				}), ...o.errors]
			};
		}, i = await t(e), a = 1; a < kh && await _loop(a) !== "break"; a++);
		return i;
	}
	var kh, Ah, jh = s((() => {
		kr(), kh = 5, Ah = 1e3;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/install-flow.ts
	function messageOf(e) {
		return e instanceof Error ? e.message : String(e);
	}
	async function installAndStart(e, t) {
		var n = [], r = /* @__PURE__ */ new Set(), i = !1, a = async function planOf(e) {
			try {
				return await t.plan(e);
			} catch (n) {
				if (i || !t.isRetryable(n)) throw n;
				return i = !0, await t.refresh().catch(function() {}), t.plan(e);
			}
		};
		for (var o of e) if (!t.get(o)) try {
			await t.install(await a(o));
		} catch (e) {
			n.push(e), r.add(o);
		}
		r.size < e.length && await t.resync();
		for (var s of e) if (!r.has(s)) try {
			var c = await t.waitFor(s);
			if (t.isEnabled(c)) continue;
			await t.enable(c), await t.start(c);
		} catch (e) {
			n.push(e);
		}
		if (n.length) throw Error(n.map(messageOf).join("; "));
	}
	var Mh = s((() => {}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/install.ts
	async function waitForPlugin(e) {
		for (var t = 0; t < Ph; t += Nh) {
			var n = H.get(e);
			if (n) return n;
			await sleep(Nh);
		}
		throw Error(`O plugin ${e} não apareceu depois de instalado`);
	}
	function isInstalledAndEnabled(e) {
		var t = H.get(e);
		return !!(t && isPluginEnabledInActiveSlot(t));
	}
	function installAndStartPlugins(e) {
		return installAndStart(e, {
			get: function get(e) {
				return H.get(e);
			},
			plan: function plan(e) {
				return planInstall(e, { skipMissingOptionals: !0 });
			},
			install: function install(e) {
				return installFromRepo(e);
			},
			refresh: refreshAllRepos,
			isRetryable,
			resync: resyncPluginSources,
			waitFor: waitForPlugin,
			isEnabled: isPluginEnabledInActiveSlot,
			enable: function enable(e) {
				return enablePluginInActiveSlot(e, !0);
			},
			start: runPluginLate
		});
	}
	var Nh, Ph, Fh = s((() => {
		U(), Kc(), Ya(), jh(), Mh(), Nh = 100, Ph = 1e4;
	})), Ih = /* @__PURE__ */ l({ default: () => NavigatorHeaderWithIcon$1 });
	function NavigatorHeaderWithIcon$1({ title: e, subtitle: t, icon: n }) {
		var r = Vh();
		return /*#__PURE__*/ (0, Lh.jsx)(Rh, {
			icon: /*#__PURE__*/ (0, Lh.jsx)(PluginIcon, {
				icon: n,
				size: 24,
				tintColor: r.tint.color,
				style: r.icon
			}),
			title: e,
			subtitle: t
		});
	}
	var Lh, Rh, zh, Bh, Vh, Hh = s((() => {
		Lh = F(), eo(), R(), lp(), {NavigatorHeader: Rh, createStyles: zh} = L, {default: Bh} = P, n(NavigatorHeaderWithIcon$1, "NavigatorHeaderWithIcon"), Vh = zh({
			icon: { marginEnd: 8 },
			tint: { color: Bh.colors.MOBILE_TEXT_HEADING_PRIMARY }
		});
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/LanguageToggle.tsx
	function LanguageToggle() {
		var e = wf();
		return /*#__PURE__*/ (0, Uh.jsx)(Uh.Fragment, { children: Wh.map(function({ value: t, label: n }) {
			return /*#__PURE__*/ (0, Uh.jsx)(L.Button, {
				size: "sm",
				variant: t === e ? "primary" : "secondary",
				text: n,
				accessibilityLabel: `Mostrar os plugins em ${n}`,
				onPress: function onPress() {
					return Tf(t);
				}
			}, t);
		}) });
	}
	var Uh, Wh, Gh = s((() => {
		Uh = F(), R(), Df(), Wh = [{
			value: "pt",
			label: "Português"
		}, {
			value: "en",
			label: "English"
		}];
	})), Kh = /* @__PURE__ */ l({
		BrowseSortLabels: () => ng,
		default: () => BrowseFilterAndSortActionSheet
	});
	function BrowseFilterAndSortActionSheet({ repos: e, checked: t, setChecked: n, sort: r, setSort: i, reverse: a, setReverse: o }) {
		var [s, c] = (0, Jh.useState)(t), [l, u] = (0, Jh.useState)(a);
		return /*#__PURE__*/ (0, qh.jsxs)(Yh, { children: [
			/*#__PURE__*/ (0, qh.jsx)(Xh, { title: "Filtrar e ordenar" }),
			/*#__PURE__*/ (0, qh.jsx)(eg, {
				hasIcons: !0,
				title: "Filtrar por repositórios",
				children: e.map(function(e) {
					var t = s.includes(e.url);
					return /*#__PURE__*/ (0, qh.jsx)(Zh, {
						label: e.name ?? e.url,
						subLabel: e.name ? e.url : void 0,
						value: e.url,
						checked: t,
						onPress: function onPress() {
							var r = t ? s.filter(function(t) {
								return t !== e.url;
							}) : [...s, e.url];
							n(r), c(r);
						}
					}, e.url);
				})
			}),
			/*#__PURE__*/ (0, qh.jsx)(Qh, {
				title: "Ordenar por",
				defaultValue: r,
				onChange: function onChange(e) {
					return i(e);
				},
				children: Object.entries(ng).map(function([e, t]) {
					return /*#__PURE__*/ (0, qh.jsx)($h, {
						icon: /*#__PURE__*/ (0, qh.jsx)(TableRowAssetIcon, { id: rg[e] }),
						label: t,
						value: e
					}, e);
				})
			}),
			/*#__PURE__*/ (0, qh.jsx)(eg, { children: /*#__PURE__*/ (0, qh.jsx)(tg, {
				label: "Inverter resultados",
				value: l,
				onValueChange: function onValueChange(e) {
					o(e), u(e);
				}
			}) })
		] });
	}
	var qh, Jh, Yh, Xh, Zh, Qh, $h, eg, tg, ng, rg, ig = s((() => {
		qh = F(), vi(), zo(), R(), Jh = /* @__PURE__ */ d(M(), 1), {ActionSheet: Yh, BottomSheetTitleHeader: Xh, TableCheckboxRow: Zh, TableRadioGroup: Qh, TableRadioRow: $h, TableRowGroup: eg, TableSwitchRow: tg} = L, ng = {
			name: "Nome (A-Z)",
			size: "Tamanho (menores primeiro)"
		}, rg = {
			name: getAssetIdByName("IdIcon"),
			size: getAssetIdByName("DownloadIcon")
		};
	})), ag = /* @__PURE__ */ l({
		BrowsePage: () => BrowsePage$1,
		default: () => HueCordPluginsBrowseSettingScreen$1
	});
	function HueCordPluginsBrowseSettingScreen$1() {
		return /*#__PURE__*/ (0, og.jsx)(BrowsePage$1, {});
	}
	function BrowsePage$1(e) {
		return /*#__PURE__*/ (0, og.jsx)(dg, { children: /*#__PURE__*/ (0, og.jsx)(PluginTooltipsProvider, { children: /*#__PURE__*/ (0, og.jsx)(Page, {
			spacing: 16,
			children: /*#__PURE__*/ (0, og.jsx)(Screen$1, { ...e })
		}) }) });
	}
	function matchInfoOfListing(e) {
		var t = versionOfChannel(e, pickChannel(e)), n = {};
		for (var [r, { optional: i }] of Object.entries(t && e.versions[t]?.dependencies || {})) n[r] = { optional: i };
		var { id: a, name: o, description: s, author: c } = e;
		return {
			id: a,
			name: o,
			description: s,
			author: c,
			dependencies: n
		};
	}
	function toEntry(e, t, n) {
		var { listing: r } = t, i = pickChannel(r), a = versionOfChannel(r, i) ?? "";
		return {
			key: e.id,
			listing: r,
			repoUrl: t.url,
			repoName: t.name,
			version: a,
			channel: i,
			size: r.versions[a]?.size ?? 0,
			installed: e.installed,
			fresh: n.has(e.id)
		};
	}
	function compareNames(e, t) {
		return e.listing.name.localeCompare(t.listing.name, void 0, { sensitivity: "base" });
	}
	function Screen$1({ match: e, empty: t }) {
		var [n, r] = (0, sg.useState)([]), [i, a] = (0, sg.useState)(function() {
			return /* @__PURE__ */ new Set();
		}), o = wf(), s = usePluginClaimsVersion(), [c] = (0, sg.useState)(function() {
			return new Set(H.keys());
		}), [l, u] = (0, sg.useState)(""), d = (0, sg.useCallback)(debounce(u, pg), []), [f, p] = (0, sg.useState)([]), [m, h] = (0, sg.useState)("name"), [g, _] = (0, sg.useState)(!1), v = (0, sg.useMemo)(function() {
			return f.length > 0 || m !== "name" || g;
		}, [
			f,
			m,
			g
		]), y = (0, sg.useCallback)(async function() {
			var t = (await listRepos()).filter(function(e) {
				return !e.internal && e.enabled;
			}), n = await Promise.all(t.map(function(e) {
				return listRepoPlugins(e.url).catch(function() {
					return [];
				});
			})), i = /* @__PURE__ */ new Map();
			t.forEach(function(t, r) {
				for (var a of n[r]) if (!c.has(a.id) && belongsOnPage(matchInfoOfListing(a), e)) {
					var o = i.get(a.id);
					if (!o) {
						var s = H.get(a.id);
						o = {
							id: a.id,
							offers: [],
							installed: s ? [s, getInternalPluginMeta(s)] : void 0
						}, i.set(a.id, o);
					}
					o.offers.push({
						url: t.url,
						name: t.name,
						listing: a
					});
				}
			}), r([...i.values()]), n.some(function(e) {
				return e.length;
			}) && a(new Set(Ef(n.flat().map(function(e) {
				return e.id;
			}))));
		}, [
			c,
			e,
			s
		]);
		(0, sg.useEffect)(function() {
			y(), refreshAllRepos().then(y, b);
		}, [y]), (0, sg.useEffect)(function() {
			var e = function handleUpdate() {
				return y();
			};
			return V.on("register", e), V.on("unregister", e), function() {
				V.off("register", e), V.off("unregister", e);
			};
		}, [y]);
		var ee = (0, sg.useCallback)(async function(e, t, n) {
			await installPluginRef(e, t, n), y();
		}, [y]), te = (0, sg.useMemo)(function() {
			var e = /* @__PURE__ */ new Map();
			for (var t of n) for (var r of t.offers) e.has(r.url) || e.set(r.url, r.name);
			return [...e].map(function([e, t]) {
				return {
					url: e,
					name: t
				};
			});
		}, [n]), ne = (0, sg.useMemo)(function() {
			var e = l.toLowerCase(), t = n.flatMap(function(t) {
				var n = t.offers.find(function(e) {
					return !f.includes(e.url);
				});
				if (!n) return [];
				var r = toEntry(t, n, i);
				if (!e) return [r];
				var { listing: a } = r, s = localize(a, o);
				return [
					s.name,
					s.description,
					a.name,
					a.description,
					a.author,
					a.id
				].some(function(t) {
					return t.toLowerCase().includes(e);
				}) ? [r] : [];
			});
			return t.sort(mg[m]), g && t.reverse(), t;
		}, [
			n,
			f,
			l,
			m,
			g,
			i,
			o
		]);
		return /*#__PURE__*/ (0, og.jsxs)(og.Fragment, { children: [
			/*#__PURE__*/ (0, og.jsxs)(lg, {
				direction: "horizontal",
				children: [/*#__PURE__*/ (0, og.jsx)(cg.View, {
					style: I.grow,
					children: /*#__PURE__*/ (0, og.jsx)(SearchInput, {
						onChange: d,
						size: "md",
						clearable: !0
					})
				}), /*#__PURE__*/ (0, og.jsx)(ug, {
					icon: fg,
					variant: v ? "primary" : "tertiary",
					onPress: function onPress() {
						return qo.openLazy(Promise.resolve().then(() => (ig(), Kh)), "browse-filter-and-sort", {
							repos: te,
							checked: te.map(function(e) {
								return e.url;
							}).filter(function(e) {
								return !f.includes(e);
							}),
							setChecked: function setChecked(e) {
								return p(te.map(function(e) {
									return e.url;
								}).filter(function(t) {
									return !e.includes(t);
								}));
							},
							sort: m,
							setSort: h,
							reverse: g,
							setReverse: _
						});
					}
				})]
			}),
			/*#__PURE__*/ (0, og.jsx)(lg, {
				direction: "horizontal",
				spacing: 8,
				children: /*#__PURE__*/ (0, og.jsx)(LanguageToggle, {})
			}),
			/*#__PURE__*/ (0, og.jsx)(BrowsePluginMasonryFlashList, {
				entries: ne,
				onInstall: ee,
				empty: t
			})
		] });
	}
	var og, sg, cg, lg, ug, dg, fg, pg, mg, hg = s((() => {
		og = F(), vi(), uo(), Ao(), No(), B(), R(), U(), Kc(), x(), sg = /* @__PURE__ */ d(M(), 1), cg = N(), du(), Gh(), Nd(), Sd(), _f(), Df(), lf(), {Stack: lg, IconButton: ug, LayerScope: dg} = L, fg = getAssetIdByName("FiltersHorizontalIcon", "png"), pg = 100, n(HueCordPluginsBrowseSettingScreen$1, "HueCordPluginsBrowseSettingScreen"), n(BrowsePage$1, "BrowsePage"), mg = {
			name: compareNames,
			size: function size(e, t) {
				return e.size - t.size || compareNames(e, t);
			}
		}, n(Screen$1, "Screen");
	})), gg = /* @__PURE__ */ c(((e, t) => {
		Zi(), E(), t.exports = unproxify(Yi);
	})), _g, vg, yg = s((() => {
		_g = {
			HueCordPlugins: "HueCordPlugins",
			HueCordPluginsAdvanced: "HueCordPluginsAdvanced",
			HueCordPluginsBrowse: "HueCordPluginsBrowse",
			HueCordPluginsUpdates: "HueCordPluginsUpdates"
		}, vg = {
			[_g.HueCordPlugins]: "Plugins do HueCord",
			[_g.HueCordPluginsAdvanced]: "Plugins do HueCord: avançado",
			[_g.HueCordPluginsBrowse]: "Explorar plugins",
			[_g.HueCordPluginsUpdates]: "Atualizações de plugins"
		};
	})), bg = /* @__PURE__ */ l({ default: () => FilterAndSortActionSheet });
	function FilterAndSortActionSheet({ filters: e, filter: t, setFilter: n, matchAll: r, setMatchAll: i, sorts: a, sort: o, setSort: s, reverse: c, setReverse: l }) {
		var [u, d] = (0, Sg.useState)(t), [f, p] = (0, Sg.useState)(o), [m, h] = (0, Sg.useState)(c), [g, _] = (0, Sg.useState)(r ?? !1);
		return /*#__PURE__*/ (0, xg.jsxs)(Cg, { children: [
			/*#__PURE__*/ (0, xg.jsx)(wg, { title: "Filtrar e ordenar" }),
			/*#__PURE__*/ (0, xg.jsx)(Og, {
				hasIcons: !0,
				title: "Filtrar por",
				children: Object.entries(e).map(function([e, { icon: t, desc: r }]) {
					var i = u.includes(e);
					return /*#__PURE__*/ (0, xg.jsx)(Tg, {
						icon: /*#__PURE__*/ (0, xg.jsx)(TableRowAssetIcon, { id: t }),
						label: e,
						subLabel: r,
						value: e,
						checked: i,
						onPress: function onPress() {
							var t = i ? u.filter(function(t) {
								return t !== e;
							}) : [...u, e];
							n(t), d(t);
						}
					}, e);
				})
			}),
			/*#__PURE__*/ (0, xg.jsx)(Og, { children: /*#__PURE__*/ (0, xg.jsx)(kg, {
				label: "Corresponder a todos",
				subLabel: "Os plugins precisam corresponder a todos os filtros selecionados para aparecer.",
				value: g,
				onValueChange: function onValueChange(e) {
					i(e), _(e);
				}
			}) }),
			/*#__PURE__*/ (0, xg.jsx)(Eg, {
				title: "Ordenar por",
				defaultValue: f,
				onChange: function onChange(e) {
					s(e), p(e);
				},
				children: Object.entries(a).map(function([e, [t]]) {
					return /*#__PURE__*/ (0, xg.jsx)(Dg, {
						icon: /*#__PURE__*/ (0, xg.jsx)(TableRowAssetIcon, { id: t }),
						label: e,
						value: e
					}, e);
				})
			}),
			/*#__PURE__*/ (0, xg.jsx)(Og, { children: /*#__PURE__*/ (0, xg.jsx)(kg, {
				label: "Inverter resultados",
				value: m,
				onValueChange: function onValueChange(e) {
					l(e), h(e);
				}
			}) })
		] });
	}
	var xg, Sg, Cg, wg, Tg, Eg, Dg, Og, kg, Ag = s((() => {
		xg = F(), zo(), R(), Sg = /* @__PURE__ */ d(M(), 1), {ActionSheet: Cg, BottomSheetTitleHeader: wg, TableCheckboxRow: Tg, TableRadioGroup: Eg, TableRadioRow: Dg, TableRowGroup: Og, TableSwitchRow: kg} = L;
	})), jg = /* @__PURE__ */ l({
		PluginsPage: () => PluginsPage$1,
		default: () => HueCordPluginsSettingScreen$1
	});
	function HueCordPluginsSettingScreen$1() {
		return /*#__PURE__*/ (0, X.jsx)(PluginsPage$1, {});
	}
	function PluginsPage$1(e) {
		return /*#__PURE__*/ (0, X.jsx)(Rg, { children: /*#__PURE__*/ (0, X.jsx)(PluginTooltipsProvider, { children: /*#__PURE__*/ (0, X.jsx)(Page, {
			spacing: 16,
			children: /*#__PURE__*/ (0, X.jsx)(Screen, { ...e })
		}) }) });
	}
	function HeaderButton() {
		var e = (0, Mg.useNavigation)();
		return /*#__PURE__*/ (0, X.jsx)(Ig, {
			icon: Hg,
			onPress: function onPress() {
				return e.navigate(vg[_g.HueCordPluginsAdvanced]);
			},
			variant: "tertiary"
		});
	}
	function BrowseFloatingActionButton({ disabled: e, onBrowse: t }) {
		var n = (0, Mg.useNavigation)(), { bottom: r } = Wi.useSafeAreaInsets();
		return /*#__PURE__*/ (0, X.jsx)(Lg, {
			disabled: e,
			positionBottom: 16 + r,
			icon: Ug,
			accessibilityLabel: "Explorar plugins",
			onPress: t ?? function() {
				return n.navigate(vg[_g.HueCordPluginsBrowse]);
			}
		});
	}
	function RecoveryModeBanner() {
		var e = Zg();
		return /*#__PURE__*/ (0, X.jsx)(zg, {
			style: {
				marginHorizontal: 6,
				marginVertical: 6,
				boxShadow: ""
			},
			children: /*#__PURE__*/ (0, X.jsxs)(Fg, {
				spacing: 12,
				children: [
					/*#__PURE__*/ (0, X.jsxs)(Fg, {
						direction: "horizontal",
						spacing: 8,
						align: "center",
						children: [/*#__PURE__*/ (0, X.jsx)(Pg.Image, {
							source: Yg.id,
							resizeMode: "contain",
							style: e.icon
						}), /*#__PURE__*/ (0, X.jsx)(Bg, {
							variant: Xg,
							children: "Modo de recuperação"
						})]
					}),
					/*#__PURE__*/ (0, X.jsxs)(Bg, {
						variant: "text-sm/medium",
						children: [
							"Você está usando só os plugins padrão. Outros plugins não podem ser iniciados no modo de recuperação.",
							"\n\n",
							"Desative ou desinstale os plugins que podem estar causando problemas e recarregue o app para sair do modo de recuperação."
						]
					}),
					/*#__PURE__*/ (0, X.jsx)(Fg, {
						spacing: 8,
						children: /*#__PURE__*/ (0, X.jsx)(L.Button, {
							icon: getAssetIdByName("RetryIcon"),
							size: "sm",
							text: "Sair do modo de recuperação",
							onPress: function onPress() {
								reloadApp();
							}
						})
					})
				]
			})
		});
	}
	function PendingReloadBanner() {
		var e = $g(), t = useHasFlagPluginCount(j.PendingReload), n = useHasFlagPluginCount(j.PendingUpdate);
		if (!t && !n) return null;
		var r = [];
		return n && r.push(Lu(n, "atualização de plugin", "atualizações de plugins")), t && r.push(Lu(t, "alteração de plugin", "alterações de plugins")), /*#__PURE__*/ (0, X.jsx)(zg, {
			style: {
				marginHorizontal: 6,
				marginVertical: 6,
				boxShadow: ""
			},
			children: /*#__PURE__*/ (0, X.jsxs)(Fg, {
				spacing: 12,
				children: [
					/*#__PURE__*/ (0, X.jsxs)(Fg, {
						direction: "horizontal",
						spacing: 8,
						align: "center",
						children: [/*#__PURE__*/ (0, X.jsx)(Pg.Image, {
							source: Qg.id,
							resizeMode: "contain",
							style: e.icon
						}), /*#__PURE__*/ (0, X.jsx)(Bg, {
							variant: Xg,
							children: "Recarregue para aplicar as alterações"
						})]
					}),
					/*#__PURE__*/ (0, X.jsxs)(Bg, {
						variant: "text-sm/medium",
						children: [
							r.join(" e "),
							" ",
							n + t === 1 ? "será aplicada" : "serão aplicadas",
							" ",
							"ao recarregar."
						]
					}),
					/*#__PURE__*/ (0, X.jsx)(L.Button, {
						icon: Qg.id,
						size: "sm",
						text: "Recarregar agora",
						onPress: function onPress() {
							reloadApp();
						}
					})
				]
			})
		});
	}
	function usePluginStatesVersion() {
		var [e, t] = (0, Ng.useState)(0);
		return (0, Ng.useEffect)(function() {
			var e = function bump() {
				return t(function(e) {
					return e + 1;
				});
			}, n = [
				"register",
				"unregister",
				"stateUpdate",
				"statusUpdate"
			];
			for (var r of n) V.on(r, e);
			return function() {
				for (var t of n) V.off(t, e);
			};
		}, []), e;
	}
	function PluginsOverview({ plugins: e }) {
		var t = (0, Mg.useNavigation)(), { installed: n, enabled: r, failed: i } = summarizePlugins(e.map(function([e]) {
			return t_(e);
		}));
		return /*#__PURE__*/ (0, X.jsx)(zg, {
			style: {
				marginHorizontal: 6,
				marginVertical: 6,
				boxShadow: ""
			},
			children: /*#__PURE__*/ (0, X.jsxs)(Fg, {
				spacing: 12,
				children: [/*#__PURE__*/ (0, X.jsx)(Bg, {
					variant: "text-md/semibold",
					children: [
						Lu(n, "plugin", "plugins"),
						Lu(r, "ativo", "ativos"),
						...i ? [Lu(i, "com erro", "com erro")] : []
					].join(" · ")
				}), /*#__PURE__*/ (0, X.jsxs)(Fg, {
					direction: "horizontal",
					spacing: 8,
					children: [/*#__PURE__*/ (0, X.jsx)(Pg.View, {
						style: I.grow,
						children: /*#__PURE__*/ (0, X.jsx)(L.Button, {
							icon: Qg.id,
							size: "sm",
							variant: "secondary",
							text: "Reiniciar plugins",
							onPress: function onPress() {
								reloadApp();
							}
						})
					}), /*#__PURE__*/ (0, X.jsx)(Pg.View, {
						style: I.grow,
						children: /*#__PURE__*/ (0, X.jsx)(L.Button, {
							icon: e_,
							size: "sm",
							variant: "secondary",
							text: "Atualizações",
							onPress: function onPress() {
								return t.navigate(vg[_g.HueCordPluginsUpdates]);
							}
						})
					})]
				})]
			})
		});
	}
	function QuickFilterChips({ value: e, onChange: t }) {
		return /*#__PURE__*/ (0, X.jsxs)(Pg.ScrollView, {
			horizontal: !0,
			showsHorizontalScrollIndicator: !1,
			style: {
				flexGrow: 0,
				flexShrink: 0
			},
			contentContainerStyle: {
				gap: 8,
				paddingVertical: 6
			},
			children: [
				Object.keys(Gu).map(function(n) {
					return /*#__PURE__*/ (0, X.jsx)(L.Button, {
						size: "sm",
						variant: n === e ? "primary" : "secondary",
						text: Gu[n].label,
						onPress: function onPress() {
							return t(n);
						}
					}, n);
				}),
				/*#__PURE__*/ (0, X.jsx)(Pg.View, { style: n_ }),
				/*#__PURE__*/ (0, X.jsx)(LanguageToggle, {})
			]
		});
	}
	function snapshotPlugins() {
		return [...H.values()].map(function(e) {
			return [e, getInternalPluginMeta(e)];
		});
	}
	function Screen({ match: e, onBrowse: t }) {
		var n = (0, Mg.useNavigation)(), r = (0, Mg.useRoute)(), [i, a] = (0, Ng.useState)(""), o = wf(), s = (0, Ng.useCallback)(debounce(a, Wg), []);
		(0, Ng.useLayoutEffect)(function() {
			e || n.setOptions({ headerRight: function headerRight() {
				return /*#__PURE__*/ (0, X.jsx)(HeaderButton, {});
			} });
		}, [n, e]);
		var c = r.params?.filter ?? Kg, l = r.params?.matchAll ?? !0, u = r.params?.reverse ?? !1, d = r.params?.sort ?? qg, f = (0, Ng.useMemo)(function() {
			return c.length !== Kg.length || c.every(function(e) {
				return !Kg.includes(e);
			}) || l !== !0 || u !== !1 || d !== qg;
		}, [
			c,
			l,
			u,
			d
		]), [p, m] = (0, Ng.useState)(snapshotPlugins), [h, g] = (0, Ng.useState)("all"), _ = usePluginClaimsVersion(), v = usePluginStatesVersion();
		(0, Ng.useEffect)(function() {
			var e = function handleUpdate() {
				return m(snapshotPlugins());
			};
			return V.on("register", e), V.on("unregister", e), function() {
				V.off("register", e), V.off("unregister", e);
			};
		}, []);
		var y = (0, Ng.useMemo)(function() {
			return p.filter(function([t]) {
				return belongsOnPage(matchInfoOfManifest(t.manifest), e);
			});
		}, [
			p,
			e,
			_
		]), ee = (0, Ng.useMemo)(function() {
			return y.filter(function([, e]) {
				return !isPluginEssential(e);
			});
		}, [y]), te = (0, Ng.useMemo)(function() {
			return y.filter(function([e]) {
				return Gu[h].match(t_(e));
			}).filter(function([e, t]) {
				return c.length === 0 ? !0 : l ? c.every(function(n) {
					return Gg[n].filter(e, t);
				}) : c.some(function(n) {
					return Gg[n].filter(e, t);
				});
			}).filter(function([e]) {
				var { manifest: t } = e, n = i.toLowerCase();
				if (!n) return !0;
				var r = localize(t, o);
				return [
					r.name,
					r.description,
					t.name,
					t.description,
					t.author
				].some(function(e) {
					return e.toLowerCase().includes(n);
				});
			}).sort(function([e], [t]) {
				var n = Jg[d][1](e, t);
				return u ? -n : n;
			});
		}, [
			y,
			c,
			l,
			u,
			d,
			i,
			h,
			v,
			o
		]), ne = (0, Ng.useCallback)(function() {
			return /*#__PURE__*/ (0, X.jsxs)(X.Fragment, { children: [
				Fc && /*#__PURE__*/ (0, X.jsx)(RecoveryModeBanner, {}),
				/*#__PURE__*/ (0, X.jsx)(PendingReloadBanner, {}),
				!e && /*#__PURE__*/ (0, X.jsx)(PluginsOverview, { plugins: ee })
			] });
		}, [
			e,
			ee,
			v
		]);
		return /*#__PURE__*/ (0, X.jsxs)(X.Fragment, { children: [
			/*#__PURE__*/ (0, X.jsxs)(Fg, {
				direction: "horizontal",
				children: [/*#__PURE__*/ (0, X.jsx)(Pg.View, {
					style: I.grow,
					children: /*#__PURE__*/ (0, X.jsx)(SearchInput, {
						onChange: s,
						size: "md",
						clearable: !0
					})
				}), /*#__PURE__*/ (0, X.jsx)(Ig, {
					icon: Vg,
					variant: f ? "primary" : "tertiary",
					onPress: function onPress() {
						return qo.openLazy(Promise.resolve().then(() => (Ag(), bg)), "filter-and-sort-plugins", {
							filters: Gg,
							filter: c,
							setFilter: function setFilter(e) {
								return n.setParams({ filter: e });
							},
							matchAll: l,
							setMatchAll: function setMatchAll(e) {
								return n.setParams({ matchAll: e });
							},
							reverse: u,
							setReverse: function setReverse(e) {
								return n.setParams({ reverse: e });
							},
							sorts: Jg,
							sort: d,
							setSort: function setSort(e) {
								return n.setParams({ sort: e });
							}
						});
					}
				})]
			}),
			/*#__PURE__*/ (0, X.jsx)(QuickFilterChips, {
				value: h,
				onChange: g
			}),
			/*#__PURE__*/ (0, X.jsx)(InstalledPluginSectionList, {
				ListHeaderComponent: ne,
				plugins: te,
				grouped: h === "all" && d === qg && !u,
				isEnabled: isPluginEnabledInActiveSlot,
				version: v
			}),
			/*#__PURE__*/ (0, X.jsx)(BrowseFloatingActionButton, { onBrowse: t })
		] });
	}
	var X, Mg, Ng, Pg, Fg, Ig, Lg, Rg, zg, Bg, Vg, Hg, Ug, Wg, Gg, Kg, qg, Jg, Yg, Xg, Zg, Qg, $g, e_, t_, n_, r_ = s((() => {
		X = F(), vi(), uo(), Ao(), No(), B(), eo(), R(), Gi(), Oa(), U(), ju(), x(), Mg = gg(), Ng = /* @__PURE__ */ d(M(), 1), Pg = N(), bl(), du(), Gh(), Nd(), Sd(), yg(), mf(), _f(), Ku(), Df(), zu(), {Stack: Fg, IconButton: Ig, FloatingActionButton: Lg, LayerScope: Rg, Card: zg, Text: Bg} = L, Vg = getAssetIdByName("FiltersHorizontalIcon", "png"), Hg = getAssetIdByName("SettingsIcon"), Ug = getAssetIdByName("PlusLargeIcon"), n(HueCordPluginsSettingScreen$1, "HueCordPluginsSettingScreen"), n(PluginsPage$1, "PluginsPage"), Wg = 100, Gg = {
			Ativados: {
				icon: getAssetIdByName("CircleCheckIcon"),
				filter: function filter(e) {
					return isPluginEnabledInActiveSlot(e);
				}
			},
			Desativados: {
				icon: getAssetIdByName("CircleXIcon"),
				filter: function filter(e) {
					return !isPluginEnabledInActiveSlot(e);
				}
			},
			"Com erros": {
				icon: getAssetIdByName("CircleErrorIcon"),
				filter: function filter(e) {
					return e.errors.length > 0;
				}
			},
			"Recarregamento pendente": {
				icon: getAssetIdByName("RetryIcon"),
				filter: function filter(e) {
					return isPluginPendingReload(e);
				}
			},
			"Atualização pendente": {
				icon: getAssetIdByName("RefreshIcon"),
				filter: function filter(e) {
					return isPluginPendingUpdate(e);
				}
			},
			Configuráveis: {
				icon: getAssetIdByName("SettingsIcon"),
				desc: "Podem ser ativados e desativados ou têm configurações ajustáveis.",
				filter: function filter(e, t) {
					return !isPluginEssential(t) || pf(e);
				}
			},
			Internos: {
				icon: yl,
				desc: "Incluídos no HueCord.",
				filter: function filter(e, t) {
					return isPluginInternal(t);
				}
			}
		}, Kg = ["Configuráveis"], qg = "Nome", Jg = {
			Nome: [getAssetIdByName("IdIcon"), function(e, t) {
				return e.manifest.name.localeCompare(t.manifest.name);
			}],
			"Ativados primeiro": [getAssetIdByName("CircleCheckIcon"), function(e, t) {
				return isPluginEnabledInActiveSlot(e) === isPluginEnabledInActiveSlot(t) ? e.manifest.name.localeCompare(t.manifest.name) : isPluginEnabledInActiveSlot(e) ? -1 : 1;
			}]
		}, Yg = getAssetByName("ShieldIcon"), Xg = "text-md/semibold", Zg = L.createStyles({ icon: {
			tintColor: P.default.colors.TEXT_DEFAULT,
			height: L.TextStyleSheet[Xg].lineHeight,
			width: void 0,
			aspectRatio: (Yg.width ?? 1) / (Yg.height ?? 1)
		} }), Qg = getAssetByName("RetryIcon"), $g = L.createStyles({ icon: {
			tintColor: P.default.colors.TEXT_DEFAULT,
			height: L.TextStyleSheet[Xg].lineHeight,
			width: void 0,
			aspectRatio: (Qg.width ?? 1) / (Qg.height ?? 1)
		} }), e_ = getAssetIdByName("DownloadIcon"), t_ = function overviewEntryOf(e) {
			return {
				enabled: isPluginEnabledInActiveSlot(e),
				failed: isPluginFailed(e) || isPluginErrored(e)
			};
		}, n_ = { width: 8 };
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginInstallFailedAlert.tsx
	function PluginInstallFailedAlert({ error: e }) {
		return /*#__PURE__*/ (0, i_.jsx)(a_, {
			title: "Falha ao instalar o plugin",
			content: /*#__PURE__*/ (0, i_.jsx)(s_, {
				variant: "text-md/medium",
				color: "text-feedback-critical",
				children: e.message
			}),
			actions: /*#__PURE__*/ (0, i_.jsxs)(i_.Fragment, { children: [/*#__PURE__*/ (0, i_.jsx)(o_, { text: "Entendi" }), /*#__PURE__*/ (0, i_.jsx)(o_, {
				text: "Copiar detalhes",
				variant: "secondary",
				onPress: function onPress() {
					Mi.setString(formatPluginSystemErrorPayload(e));
				}
			})] })
		});
	}
	var i_, a_, o_, s_, c_ = s((() => {
		i_ = F(), R(), Pi(), U(), {AlertModal: a_, AlertActionButton: o_, Text: s_} = L;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginsFailedToStartAlert.tsx
	function PluginsFailedToStartAlert({ plugins: e }) {
		var t = Ss.getRootNavigationRef();
		return /*#__PURE__*/ (0, l_.jsx)(u_, {
			title: "Não foi possível iniciar plugins",
			content: /*#__PURE__*/ (0, l_.jsxs)(f_, {
				variant: "text-md/medium",
				color: "text-default",
				children: [
					"Os seguintes plugins tiveram erros ao iniciar:",
					"\n",
					e.map(function(e, t) {
						return /*#__PURE__*/ (0, l_.jsxs)(l_.Fragment, { children: [t ? ", " : null, /*#__PURE__*/ (0, l_.jsx)(f_, {
							variant: "text-md/bold",
							color: "text-default",
							children: e.manifest.name
						}, e.manifest.id)] });
					})
				]
			}),
			actions: /*#__PURE__*/ (0, l_.jsxs)(l_.Fragment, { children: [/*#__PURE__*/ (0, l_.jsx)(d_, {
				variant: "primary",
				text: "Ver plugins com falha",
				onPress: function onPress() {
					var e = { filter: ["Com erros"] };
					t.getCurrentRoute()?.name === vg.HueCordPlugins ? t.setParams(e) : t.navigate("settings", {
						screen: vg.HueCordPlugins,
						params: e
					});
				}
			}), /*#__PURE__*/ (0, l_.jsx)(d_, {
				variant: "secondary",
				text: "Entendi"
			})] })
		});
	}
	var l_, u_, d_, f_, p_ = s((() => {
		l_ = F(), R(), Cs(), yg(), {AlertModal: u_, AlertActionButton: d_, Text: f_} = L;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginsRequireReloadAlert.tsx
	function PluginsRequireReloadAlert({ plugins: e }) {
		return /*#__PURE__*/ (0, m_.jsx)(h_, {
			title: "É preciso recarregar",
			content: /*#__PURE__*/ (0, m_.jsxs)(__, {
				variant: "text-md/medium",
				color: "text-default",
				children: [
					"Os seguintes plugins precisam recarregar para aplicar as alterações:",
					"\n",
					e.map(function(e, t) {
						return /*#__PURE__*/ (0, m_.jsxs)(m_.Fragment, { children: [t ? ", " : null, /*#__PURE__*/ (0, m_.jsx)(__, {
							variant: "text-md/bold",
							color: "text-default",
							children: e.manifest.name
						}, e.manifest.id)] });
					})
				]
			}),
			actions: /*#__PURE__*/ (0, m_.jsxs)(m_.Fragment, { children: [/*#__PURE__*/ (0, m_.jsx)(g_, {
				variant: "destructive",
				text: "Recarregar",
				onPress: function onPress() {
					reloadApp();
				}
			}), /*#__PURE__*/ (0, m_.jsx)(g_, {
				variant: "secondary",
				text: "Agora não"
			})] })
		});
	}
	var m_, h_, g_, __, v_ = s((() => {
		m_ = F(), R(), Oa(), {AlertModal: h_, AlertActionButton: g_, Text: __} = L;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/remount.ts
	function createRemountScheduler(e) {
		var t = !1, n = !1, r = function flush() {
			if (t) {
				t = !1;
				try {
					e();
				} catch {}
			}
		};
		return {
			request() {
				t = !0, n || r();
			},
			setInSettings(e) {
				n = e, e || r();
			}
		};
	}
	var y_ = s((() => {}));
	function registerPluginSettings(e) {
		var { id: t, icon: n, name: r } = e.manifest, i = e.api, a = e.SettingsComponent;
		if (a && rememberSettings(t), !isPluginStarted(e) || !i || !a) return;
		var o = a, s = i;
		if (T_.has(t)) return;
		function PluginSettings({ navigation: e }) {
			return (0, x_.useLayoutEffect)(function() {
				n ? e.setOptions({ headerTitle: function headerTitle() {
					return /*#__PURE__*/ (0, b_.jsx)(NavigatorHeaderWithIcon().default, {
						title: r,
						icon: n
					});
				} }) : e.setOptions({ title: r });
			}, []), /*#__PURE__*/ (0, b_.jsx)(o, { api: s });
		}
		var c = registerSettingsItem(t, {
			parent: W.HueCord,
			type: "route",
			IconComponent: n ? function() {
				return /*#__PURE__*/ (0, b_.jsx)(TableRowAssetIcon, { name: n });
			} : void 0,
			useTitle: function useTitle() {
				return r;
			},
			screen: {
				route: t,
				getComponent: function getComponent() {
					return PluginSettings;
				}
			}
		});
		T_.add(t), i.cleanup(function() {
			T_.delete(t), c(), refreshSettings();
		}), refreshSettings();
	}
	function followSettingsScreen() {
		var e = Ss.getRootNavigationRef();
		if (e) {
			var t = function update() {
				return E_.setInSettings(Ch(e));
			};
			e.addListener("state", t), e.isReady() && t();
		}
	}
	function showPendingReloadAlertIfNeeded() {
		var e = [...H.values()].filter(function(e) {
			return isPluginPendingReload(e);
		});
		e.length && (z.dismissAlert(C_), z.openAlert(C_, /*#__PURE__*/ (0, b_.jsx)(PluginsRequireReloadAlert, { plugins: e })));
	}
	function showErrorAlertIfNeeded() {
		var e = [...H.values()].filter(function(e) {
			return isPluginFailed(e);
		});
		e.length && (z.dismissAlert(w_), z.openAlert(w_, /*#__PURE__*/ (0, b_.jsx)(PluginsFailedToStartAlert, { plugins: e })));
	}
	function showInstallToast(e, t) {
		Xo.open(O_(t), {
			text: e,
			icon: j_
		});
	}
	var b_, x_, S_, NavigatorHeaderWithIcon, C_, w_, T_, E_, D_, O_, k_, A_, j_, M_ = s((() => {
		b_ = F(), zo(), B(), Cs(), Hs(), U(), ai(), ao(), x_ = /* @__PURE__ */ d(M(), 1), ol(), Bd(), c_(), p_(), v_(), mf(), wh(), y_(), NavigatorHeaderWithIcon = () => S_ ??= (Hh(), f(Ih)), C_ = "plugins-require-reload", w_ = "plugins-failed-to-start", T_ = /* @__PURE__ */ new Set(), V.on("statusUpdate", registerPluginSettings), E_ = createRemountScheduler(remountApp);
		try {
			followSettingsScreen();
		} catch {}
		V.on("liveChange", function() {
			return E_.request();
		});
		for (var e of H.values()) registerPluginSettings(e);
		D_ = /* @__PURE__ */ new Set(), V.on("unregister", function(e) {
			var { id: t } = e.manifest;
			setTimeout(function() {
				H.has(t) || forgetSettings(t);
			});
		}), V.on("stateUpdate", function(e) {
			isPluginPendingReload(e) && showPendingReloadAlertIfNeeded();
			var { id: t } = e.manifest;
			isPluginFailed(e) ? D_.has(t) || (D_.add(t), showErrorAlertIfNeeded()) : D_.delete(t);
		}), O_ = function pluginInstallToastKeyFor(e) {
			return `HUECORD_PLUGIN_INSTALL:${e}`;
		}, k_ = "plugin-install-failed", A_ = "plugin-install-confirm", V.on("installReady", function(e) {
			z.dismissAlert(A_), z.openAlert(A_, /*#__PURE__*/ (0, b_.jsx)(PluginFileInstallConfirmAlert, { prompt: e }));
		}), V.on("install", function(e) {
			if (e.error !== !1) {
				z.dismissAlert(k_), z.openAlert(k_, /*#__PURE__*/ (0, b_.jsx)(PluginInstallFailedAlert, { error: e.error }));
				return;
			}
			if (e.pending) {
				showInstallToast(`${H.get(e.id)?.manifest.name || e.id} ${e.version} atualizado. Recarregue para aplicar`, e.id);
				return;
			}
			showInstallToast(e.updated ? `${e.manifest.name} atualizado` : `${e.manifest.name} instalado`, e.manifest.id);
		}), j_ = lookupGeneratedIconComponent("CircleCheckIcon", "CircleCheckIcon-secondary", "CircleCheckIcon-primary"), showErrorAlertIfNeeded(), showPendingReloadAlertIfNeeded();
	})), N_ = /* @__PURE__ */ l({ default: () => HueCordPluginsAdvancedSettingScreen$1 });
	function UserRepoRow({ repo: e, state: t, onMove: n, onRemove: r, onToggle: i }) {
		var a = X_(), o = [[{
			label: "Mover para cima",
			IconComponent: q_,
			action: function action() {
				return n(e, -1);
			}
		}, {
			label: "Mover para baixo",
			IconComponent: J_,
			action: function action() {
				return n(e, 1);
			}
		}], [
			{
				label: "Atualizar",
				IconComponent: lookupGeneratedIconComponent("RefreshIcon"),
				action: function action() {
					return refreshRepo(e.url).catch(function(e) {
						showErrorToast(messageOf$1(e), "REFRESH_ERROR");
					});
				}
			},
			{
				label: "Copiar URL",
				IconComponent: lookupGeneratedIconComponent("CopyIcon"),
				action: function action() {
					Mi.setString(e.url);
				}
			},
			{
				label: "Remover",
				IconComponent: Y_,
				variant: "destructive",
				action: function action() {
					return showRemoveRepoConfirmation(e, function() {
						return r(e);
					});
				}
			}
		]];
		return /*#__PURE__*/ (0, Z.jsx)(V_, {
			icon: /*#__PURE__*/ (0, Z.jsx)(PluginIcon, {
				size: 24,
				icon: e.icon || "GlobeEarthIcon",
				defaultIcon: getAssetIdByName("GlobeEarthIcon")
			}),
			label: /*#__PURE__*/ (0, Z.jsxs)(B_, {
				direction: "horizontal",
				spacing: 8,
				children: [/*#__PURE__*/ (0, Z.jsx)(W_, {
					variant: "text-md/medium",
					color: "text-strong",
					style: a.labelText,
					children: e.name ?? e.url
				}), t !== "ready" && t !== void 0 && /*#__PURE__*/ (0, Z.jsx)(I_.Image, {
					source: getAssetIdByName(t === "error" ? "CircleErrorIcon" : "RefreshIcon"),
					style: [a.icon, t === "error" && a.iconError]
				})]
			}),
			subLabel: e.description || e.url,
			trailing: /*#__PURE__*/ (0, Z.jsxs)(B_, {
				direction: "horizontal",
				spacing: 8,
				style: { alignItems: "center" },
				children: [/*#__PURE__*/ (0, Z.jsx)(R_, {
					items: o,
					title: e.name ?? e.url,
					children: function children(e) {
						return /*#__PURE__*/ (0, Z.jsx)(z_, {
							...e,
							icon: K_,
							size: "sm",
							variant: "secondary"
						});
					}
				}), /*#__PURE__*/ (0, Z.jsx)(FormSwitch, {
					value: e.enabled,
					onValueChange: function onValueChange(t) {
						return i(e, t);
					}
				})]
			})
		});
	}
	function HueCordPluginsAdvancedSettingScreen$1() {
		var e = (0, P_.useNavigation)(), [t, n] = (0, F_.useState)([]), [r, i] = (0, F_.useState)(""), [a, o] = (0, F_.useState)(null), s = useStore(Bu, function(e) {
			return e.checking || e.installing;
		}), c = useStore(Bu, function(e) {
			return e.updates;
		}), [l, u] = (0, F_.useState)({}), [d, f] = (0, F_.useState)(null), [p, m] = (0, F_.useReducer)(function(e) {
			return ~e;
		}, 0);
		(0, F_.useEffect)(function() {
			var e = function onRepoState(e) {
				u(function(t) {
					return {
						...t,
						[e.url]: e.state
					};
				});
			}, t = function onProgress(e) {
				f(e.received >= e.total ? null : e);
			};
			return Gc.on("repoState", e), Gc.on("downloadProgress", t), function() {
				Gc.off("repoState", e), Gc.off("downloadProgress", t);
			};
		}, []);
		var h = zv.jsonStorage.use(), g = (0, F_.useCallback)(function() {
			listRepos().then(n, function(e) {
				return showErrorToast(messageOf$1(e), "LIST_REPOS_ERROR");
			});
		}, []);
		(0, F_.useEffect)(g, [g, p]);
		var _ = (0, F_.useCallback)(async function(e) {
			try {
				await setRepos(e);
			} catch (e) {
				showErrorToast(messageOf$1(e), "SET_REPOS_ERROR");
			}
			g();
		}, [g]), v = t.filter(function(e) {
			return !e.internal;
		}), y = (0, F_.useCallback)(function(e, t) {
			var n = toConfig(v), r = n.findIndex(function(t) {
				return t.url === e.url;
			}), i = r + t;
			r < 0 || i < 0 || i >= n.length || ([n[r], n[i]] = [n[i], n[r]], _(n));
		}, [_, v]), ee = (0, F_.useCallback)(async function() {
			var e = r.trim();
			await _([...toConfig(v), {
				url: e,
				enabled: !0
			}]), i("");
			try {
				await refreshRepo(e);
			} catch (e) {
				showErrorToast(messageOf$1(e), "REFRESH_ERROR");
			}
			g();
		}, [
			_,
			g,
			r,
			v
		]), te = (0, F_.useCallback)(async function(e) {
			await _(toConfig(v.filter(function(t) {
				return t.url !== e.url;
			}))), resyncPluginSources().catch(b);
		}, [_, v]), ne = (0, F_.useCallback)(function(e, t) {
			_(toConfig(v).map(function(n) {
				return n.url === e.url ? {
					...n,
					enabled: t
				} : n;
			}));
		}, [_, v]), re = (0, F_.useCallback)(async function() {
			o(null);
			try {
				await loadUpdates(!0) || o("Não foi possível atualizar alguns repositórios...");
			} catch {
				o("Não foi possível procurar atualizações...");
			} finally {
				g();
			}
		}, [g]), ie = a || (s ? "Procurando atualizações..." : c !== null && !c.length ? "Todos os plugins estão atualizados!" : h?.lastUpdateCheck !== void 0 && `Última verificação: ${new Date(h.lastUpdateCheck).toLocaleString()}`), ae = getPausedAmount();
		return /*#__PURE__*/ (0, Z.jsx)(Page, {
			spacing: 0,
			children: /*#__PURE__*/ (0, Z.jsx)(I_.ScrollView, {
				keyboardShouldPersistTaps: "handled",
				style: I.flex,
				children: /*#__PURE__*/ (0, Z.jsxs)(B_, {
					spacing: 16,
					style: { paddingBottom: 32 },
					children: [
						/*#__PURE__*/ (0, Z.jsx)(B_, {
							direction: "horizontal",
							spacing: 8,
							children: /*#__PURE__*/ (0, Z.jsx)(I_.View, {
								style: I.grow,
								children: /*#__PURE__*/ (0, Z.jsx)(G_, {
									label: "URL do repositório",
									onChange: i,
									placeholder: "https://plugins.local/index.json",
									size: "md",
									value: r
								})
							})
						}),
						/*#__PURE__*/ (0, Z.jsx)(L_, {
							disabled: !r.trim(),
							onPress: ee,
							text: "Adicionar repositório",
							variant: "primary"
						}),
						/*#__PURE__*/ (0, Z.jsx)(H_, {
							hasIcons: !0,
							title: "Repositórios",
							children: t.map(function(e) {
								return e.internal ? /*#__PURE__*/ (0, Z.jsx)(V_, {
									icon: /*#__PURE__*/ (0, Z.jsx)(TableRowAssetIcon, { name: "LockIcon" }),
									label: e.name ?? e.url,
									subLabel: e.description ?? e.url
								}, e.url) : /*#__PURE__*/ (0, Z.jsx)(UserRepoRow, {
									repo: e,
									state: l[e.url],
									onMove: y,
									onRemove: te,
									onToggle: ne
								}, e.url);
							})
						}),
						/*#__PURE__*/ (0, Z.jsxs)(H_, {
							title: "Atualizações",
							description: ae ? `As atualizações estão pausadas para ${Lu(ae, "plugin", "plugins")}.` : void 0,
							children: [
								/*#__PURE__*/ (0, Z.jsx)(U_, {
									label: "Atualizar plugins automaticamente",
									subLabel: "Verifica os repositórios e aplica as atualizações de plugins depois de iniciar.",
									onValueChange: function onValueChange(e) {
										zv.jsonStorage.set({ autoUpdate: e });
									},
									value: h?.autoUpdate ?? !0
								}),
								/*#__PURE__*/ (0, Z.jsx)(U_, {
									label: "Pular em redes limitadas",
									subLabel: "Pula as atualizações automáticas em conexões limitadas.",
									disabled: !(h?.autoUpdate ?? !0),
									onValueChange: function onValueChange(e) {
										zv.jsonStorage.set({ skipUpdatesOnExpensiveNetwork: e });
									},
									value: h?.skipUpdatesOnExpensiveNetwork ?? !1
								}),
								/*#__PURE__*/ (0, Z.jsx)(V_, {
									icon: /*#__PURE__*/ (0, Z.jsx)(TableRowAssetIcon, { name: "RefreshIcon" }),
									label: "Procurar atualizações",
									subLabel: ie,
									disabled: s || !v.length,
									onPress: re
								}),
								d ? /*#__PURE__*/ (0, Z.jsx)(V_, {
									icon: /*#__PURE__*/ (0, Z.jsx)(TableRowAssetIcon, { name: "<EMPTY>" }),
									label: `Baixando ${Vu(d.id)} ${d.version}`,
									subLabel: `${formatBytes(d.received)} / ${formatBytes(d.total)} (${d.index} de ${d.count})`
								}) : null,
								c?.length ? /*#__PURE__*/ (0, Z.jsx)(V_, {
									icon: /*#__PURE__*/ (0, Z.jsx)(TableRowAssetIcon, { name: "DownloadIcon" }),
									label: "Ver atualizações",
									subLabel: Lu(c.length, "atualização disponível", "atualizações disponíveis"),
									arrow: !0,
									disabled: s,
									onPress: function onPress() {
										return e.navigate(vg[_g.HueCordPluginsUpdates]);
									}
								}) : null
							]
						}),
						/*#__PURE__*/ (0, Z.jsxs)(H_, {
							hasIcons: !0,
							title: "Avançado",
							children: [I_.Platform.OS === "ios" ? /*#__PURE__*/ (0, Z.jsx)(Z.Fragment, {}) : /*#__PURE__*/ (0, Z.jsx)(V_, {
								icon: /*#__PURE__*/ (0, Z.jsx)(TableRowAssetIcon, { name: "DownloadIcon" }),
								label: "Instalar de um arquivo",
								onPress: function onPress() {
									return callPluginSystemMethod("huecord.plugins.installFile", []).catch(function(e) {
										return showErrorToast(messageOf$1(e), "INSTALL_FILE_ERROR");
									});
								}
							}), /*#__PURE__*/ (0, Z.jsx)(V_, {
								icon: /*#__PURE__*/ (0, Z.jsx)(TableRowAssetIcon, { name: "GlobeEarthIcon" }),
								label: "Restaurar repositório padrão",
								onPress: async function onPress() {
									try {
										if (!await addDefaultRepoIfNeeded(!0)) {
											Xo.open("HUECORD_DEFAULT_REPO_NO_ACTION", {
												text: "Nada para restaurar",
												icon: lookupGeneratedIconComponent("FileWarningIcon")
											});
											return;
										}
										m();
									} catch (e) {
										showErrorToast(messageOf$1(e), "RESTORE_DEFAULT_REPO_ERROR");
									}
								}
							})]
						})
					]
				})
			})
		});
	}
	function getPausedAmount() {
		return [...H.values()].filter(function(e) {
			return getInternalPluginMeta(e).source?.held;
		}).length;
	}
	var Z, P_, F_, I_, L_, R_, z_, B_, V_, H_, U_, W_, G_, K_, q_, J_, Y_, X_, Z_ = s((() => {
		Z = F(), P_ = gg(), vi(), Vo(), uo(), Ao(), zo(), B(), eo(), R(), Pi(), U(), Kc(), x(), ao(), F_ = /* @__PURE__ */ d(M(), 1), I_ = N(), fa(), Bv(), lp(), yg(), pu(), Dh(), zu(), Uu(), {Button: L_, ContextMenu: R_, IconButton: z_, Stack: B_, TableRow: V_, TableRowGroup: H_, TableSwitchRow: U_, Text: W_, TextInput: G_} = L, K_ = getAssetIdByName("MoreVerticalIcon"), q_ = lookupGeneratedIconComponent("ArrowSmallUpIcon"), J_ = lookupGeneratedIconComponent("ArrowSmallDownIcon"), Y_ = lookupGeneratedIconComponent("TrashIcon"), X_ = L.createStyles({
			labelText: { flexShrink: 1 },
			icon: {
				width: 14,
				height: 14,
				tintColor: P.default.colors.TEXT_SUBTLE
			},
			iconError: { tintColor: P.default.colors.TEXT_FEEDBACK_CRITICAL }
		}), n(HueCordPluginsAdvancedSettingScreen$1, "HueCordPluginsAdvancedSettingScreen");
	})), Q_, $_, HueCordPluginsAdvancedSettingScreen, ev, tv = s((() => {
		Q_ = F(), zo(), yg(), HueCordPluginsAdvancedSettingScreen = () => $_ ??= (Z_(), f(N_)), ev = {
			parent: null,
			type: "route",
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, Q_.jsx)(TableRowAssetIcon, { name: "SettingsIcon" });
			},
			useTitle: function useTitle() {
				return "Avançado";
			},
			screen: {
				route: vg[_g.HueCordPluginsAdvanced],
				getComponent: function getComponent() {
					return HueCordPluginsAdvancedSettingScreen().default;
				}
			}
		};
	})), nv, rv, HueCordPluginsBrowseSettingScreen, iv, av = s((() => {
		nv = F(), zo(), yg(), HueCordPluginsBrowseSettingScreen = () => rv ??= (hg(), f(ag)), iv = {
			parent: null,
			type: "route",
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, nv.jsx)(TableRowAssetIcon, { name: "PlusLargeIcon" });
			},
			useTitle: function useTitle() {
				return "Explorar plugins";
			},
			screen: {
				route: vg[_g.HueCordPluginsBrowse],
				getComponent: function getComponent() {
					return HueCordPluginsBrowseSettingScreen().default;
				}
			}
		};
	})), ov, sv, HueCordPluginsSettingScreen, cv, lv = s((() => {
		ov = F(), zo(), U(), ju(), yg(), HueCordPluginsSettingScreen = () => sv ??= (r_(), f(jg)), cv = {
			parent: null,
			type: "route",
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, ov.jsx)(TableRowAssetIcon, { name: "PuzzlePieceIcon" });
			},
			useTitle: function useTitle() {
				return "Plugins";
			},
			useTrailing: function useTrailing() {
				var e = useEnabledPluginCountInActiveSlot();
				return `${e} ${e === 1 ? "ativado" : "ativados"}` + (Fc ? " (recuperação)" : "");
			},
			screen: {
				route: vg[_g.HueCordPlugins],
				getComponent: function getComponent() {
					return HueCordPluginsSettingScreen().default;
				}
			}
		};
	})), uv = /* @__PURE__ */ l({ default: () => HueCordPluginsUpdatesSettingScreen$1 });
	function UpdateNotes({ notes: e }) {
		var t = Cv();
		return e.map(function(e) {
			return /*#__PURE__*/ (0, Q.jsxs)(gv, {
				direction: "horizontal",
				spacing: 4,
				children: [e.warning && /*#__PURE__*/ (0, Q.jsx)(pv.Image, {
					source: bv,
					style: [t.noteIcon, t.iconWarning]
				}), /*#__PURE__*/ (0, Q.jsx)(_v, {
					variant: "text-sm/semibold",
					color: e.warning ? "text-feedback-warning" : "text-subtle",
					style: I.flex,
					children: e.text
				})]
			}, e.text);
		});
	}
	function HueCordPluginsUpdatesSettingScreen$1() {
		var e = (0, dv.useNavigation)(), { bottom: t } = Wi.useSafeAreaInsets(), n = useStore(Bu, function(e) {
			return e.updates;
		}), r = useStore(Bu, function(e) {
			return e.repoNames;
		}), i = useStore(Bu, function(e) {
			return e.selected;
		}), a = useStore(Bu, function(e) {
			return e.checking;
		}), o = useStore(Bu, function(e) {
			return e.installing;
		}), s = useHasFlagPluginCount(j.PendingUpdate), [c, l] = (0, fv.useState)(null), u = (0, fv.useCallback)(function(e) {
			loadUpdates(e).catch(function(e) {
				return showErrorToast(messageOf$1(e), "LOAD_UPDATES_ERROR");
			});
		}, []);
		(0, fv.useEffect)(function() {
			Bu.getState().updates || u(!1);
		}, [u]), (0, fv.useEffect)(function() {
			var e = function onProgress(e) {
				l(e.received >= e.total ? null : e);
			};
			return Gc.on("downloadProgress", e), function() {
				Gc.off("downloadProgress", e);
			};
		}, []), (0, fv.useLayoutEffect)(function() {
			e.setOptions({ headerRight: function headerRight() {
				return /*#__PURE__*/ (0, Q.jsx)(RefreshButton, {
					loading: a || o,
					onPress: function onPress() {
						return u(!0);
					}
				});
			} });
		}, [
			e,
			u,
			a,
			o
		]);
		var d = (0, fv.useMemo)(function() {
			return (n ?? []).map(function(e) {
				var t = H.get(e.id)?.manifest;
				return {
					id: e.id,
					name: t?.name ?? e.id,
					description: t?.description ?? "",
					notes: updateNotesOf(e, i),
					icon: t?.icon,
					version: `v${e.installed} → v${e.available}`,
					size: formatBytes(Hu(e)),
					repository: r[e.repo] || e.repo,
					update: e
				};
			});
		}, [
			n,
			i,
			r
		]);
		return n?.length === 0 ? s ? /*#__PURE__*/ (0, Q.jsx)(EmptyState, {
			title: "Recarregue para atualizar",
			description: `${Lu(s, "atualização de plugin será aplicada", "atualizações de plugins serão aplicadas")} ao recarregar.`,
			renderActions: function renderActions(e) {
				return /*#__PURE__*/ (0, Q.jsx)(mv, {
					variant: "primary",
					size: "lg",
					text: "Recarregar",
					grow: !0,
					style: e,
					onPress: function onPress() {
						return reloadApp();
					}
				});
			}
		}) : /*#__PURE__*/ (0, Q.jsx)(EmptyState, {
			title: "Nenhuma atualização",
			description: "Volte mais tarde, nossos desenvolvedores estão sempre preparando novidades!",
			renderActions: function renderActions(t) {
				return /*#__PURE__*/ (0, Q.jsxs)(Q.Fragment, { children: [/*#__PURE__*/ (0, Q.jsx)(mv, {
					variant: "primary",
					size: "lg",
					text: "Atualizar",
					grow: !0,
					loading: a,
					disabled: a,
					style: t,
					onPress: function onPress() {
						return u(!0);
					}
				}), /*#__PURE__*/ (0, Q.jsx)(mv, {
					variant: "tertiary",
					size: "lg",
					text: "Voltar",
					grow: !0,
					style: t,
					onPress: function onPress() {
						return e.goBack();
					}
				})] });
			}
		}) : /*#__PURE__*/ (0, Q.jsxs)(Page, {
			spacing: 16,
			children: [
				/*#__PURE__*/ (0, Q.jsx)(_v, {
					variant: "text-sm/medium",
					color: "text-subtle",
					children: c ? `Baixando ${Vu(c.id)} v${c.version}: ${formatBytes(c.received)} / ${formatBytes(c.total)} (${c.index} de ${c.count})` : n === null ? "Procurando atualizações..." : `${i.size} de ${Lu(n.length, "atualização selecionada", "atualizações selecionadas")}`
				}),
				/*#__PURE__*/ (0, Q.jsx)(PluginFlashList, {
					plugins: d,
					contentContainerStyle: { paddingBottom: Sv + t },
					extrasOf: function extrasOf(e) {
						var { update: t, notes: n } = e, r = !!t.blocker;
						return {
							actions: /*#__PURE__*/ (0, Q.jsx)(Checkbox, {
								"aria-label": `Atualizar ${e.name}`,
								checked: i.has(t.id),
								disabled: r || o,
								onToggle: function onToggle() {
									return toggleUpdate(t.id);
								}
							}),
							onPress: r || o ? void 0 : function() {
								return toggleUpdate(t.id);
							},
							accessibilityHint: "Alterna a atualização deste plugin",
							footer: n.length > 0 && /*#__PURE__*/ (0, Q.jsx)(UpdateNotes, { notes: n })
						};
					}
				}),
				/*#__PURE__*/ (0, Q.jsx)(hv, {
					icon: yv,
					positionBottom: 16 + t,
					accessibilityLabel: `Atualizar ${Lu(i.size, "plugin", "plugins")}`,
					disabled: o || a || !i.size,
					onPress: async function install() {
						try {
							var { errors: e, pending: t } = await installSelectedUpdates();
							e.length ? showErrorToast(e.map(function(e) {
								return `${e.id}: ${messageOf$1(e.error)}`;
							}).join("\n"), "INSTALL_UPDATES_ERROR") : Xo.open("HUECORD_PLUGINS_UPDATED", {
								text: `${Lu(t.length, "plugin atualizado", "plugins atualizados")}. Recarregue para aplicar.`,
								icon: xv
							});
						} catch (e) {
							showErrorToast(messageOf$1(e), "INSTALL_UPDATES_ERROR");
						} finally {
							l(null);
						}
					}
				})
			]
		});
	}
	function EmptyState({ title: e, description: t, renderActions: n }) {
		var r = wv();
		return /*#__PURE__*/ (0, Q.jsx)(pv.View, {
			style: r.container,
			children: /*#__PURE__*/ (0, Q.jsxs)(pv.View, {
				style: r.content,
				children: [/*#__PURE__*/ (0, Q.jsxs)(pv.View, {
					style: r.text,
					children: [/*#__PURE__*/ (0, Q.jsx)(_v, {
						variant: "heading-xl/semibold",
						accessibilityRole: "header",
						style: r.centered,
						children: e
					}), /*#__PURE__*/ (0, Q.jsx)(_v, {
						variant: "text-md/medium",
						textBreakStrategy: "balanced",
						style: r.centered,
						children: t
					})]
				}), /*#__PURE__*/ (0, Q.jsx)(pv.View, {
					style: r.actions,
					children: n(r.button)
				})]
			})
		});
	}
	var Q, dv, fv, pv, mv, hv, gv, _v, vv, yv, bv, xv, Sv, Cv, wv, Tv = s((() => {
		Q = F(), dv = gg(), vi(), uo(), To(), Ao(), B(), eo(), R(), Gi(), Oa(), U(), ju(), Kc(), ao(), fv = /* @__PURE__ */ d(M(), 1), pv = N(), fa(), Nd(), jf(), Dh(), zu(), Uu(), {Button: mv, FloatingActionButton: hv, Stack: gv, Text: _v, createStyles: vv} = L, yv = getAssetIdByName("DownloadIcon"), bv = getAssetIdByName("WarningIcon"), xv = lookupGeneratedIconComponent("DownloadIcon"), Sv = 88, Cv = vv({
			noteIcon: {
				width: 16,
				height: 16,
				marginTop: 1
			},
			iconWarning: { tintColor: P.default.colors.TEXT_FEEDBACK_WARNING }
		}), n(HueCordPluginsUpdatesSettingScreen$1, "HueCordPluginsUpdatesSettingScreen"), wv = vv({
			container: {
				position: "absolute",
				left: 0,
				right: 0,
				top: 0,
				bottom: 0
			},
			content: {
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				padding: 32,
				gap: 16,
				height: "100%"
			},
			text: {
				marginBottom: 16,
				gap: 4
			},
			centered: { textAlign: "center" },
			actions: {
				display: "flex",
				alignItems: "center",
				alignSelf: "stretch",
				gap: 8
			},
			button: {
				flexGrow: 1,
				alignSelf: "stretch"
			}
		});
	})), Ev, Dv, HueCordPluginsUpdatesSettingScreen, Ov, kv = s((() => {
		Ev = F(), zo(), yg(), HueCordPluginsUpdatesSettingScreen = () => Dv ??= (Tv(), f(uv)), Ov = {
			parent: null,
			type: "route",
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, Ev.jsx)(TableRowAssetIcon, { name: "DownloadIcon" });
			},
			useTitle: function useTitle() {
				return "Atualizações de plugins";
			},
			screen: {
				route: vg[_g.HueCordPluginsUpdates],
				getComponent: function getComponent() {
					return HueCordPluginsUpdatesSettingScreen().default;
				}
			}
		};
	})), Av = s((() => {
		Hs(), yg(), tv(), av(), lv(), kv(), registerSettingsItems({
			[_g.HueCordPlugins]: cv,
			[_g.HueCordPluginsAdvanced]: ev,
			[_g.HueCordPluginsBrowse]: iv,
			[_g.HueCordPluginsUpdates]: Ov
		}), addSettingsItemToSection("HUECORD", _g.HueCordPlugins, 1);
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/index.ts
	function autoUpdateService(e) {
		e.autoUpdate && (e.lastUpdateCheck !== void 0 && Date.now() - e.lastUpdateCheck <= Iv || setTimeout(async function() {
			try {
				if (e.skipUpdatesOnExpensiveNetwork) {
					var { details: t } = await Ri.fetch();
					if (t?.isConnectionExpensive) return;
				}
				var { errors: n } = await refreshAllRepos();
				await updateAllPlugins(), n.length || await zv.jsonStorage.set({ lastUpdateCheck: Date.now() });
			} catch (e) {
				Xo.open("HUECORD_PLUGIN_UPDATE_CHECK_FAILED", {
					text: "Não foi possível procurar atualizações de plugins",
					variant: "critical"
				}), zv.logger.warn("Failed to check for plugin updates", e);
			}
		}, Lv));
	}
	function defaultRepoRestoreService(e, t) {
		e.defaultRepoRestored || addDefaultRepoIfNeeded(), t.subscribe(function(e, t) {
			t === qr.Load && !e.defaultRepoRestored && addDefaultRepoIfNeeded();
		});
	}
	function PluginsPage(e) {
		return /*#__PURE__*/ (0, jv.createElement)(PluginsScreen().PluginsPage, e);
	}
	function BrowsePage(e) {
		return /*#__PURE__*/ (0, jv.createElement)(BrowseScreen().BrowsePage, e);
	}
	var jv, Mv, NavigatorHeaderWithIconModule, Nv, PluginIconModule, Pv, BrowseScreen, Fv, PluginsScreen, Iv, Lv, Rv, zv, Bv = s((() => {
		B(), Hs(), zi(), Jr(), U(), Kc(), jv = /* @__PURE__ */ d(M(), 1), du(), pu(), Dh(), Oh(), Fh(), mf(), Df(), fm(), NavigatorHeaderWithIconModule = () => Mv ??= (Hh(), f(Ih)), PluginIconModule = () => Nv ??= (lp(), f(ip)), BrowseScreen = () => Pv ??= (hg(), f(ag)), PluginsScreen = () => Fv ??= (r_(), f(jg)), Iv = 36e5, Lv = 1e4, registerInternalPlugin(fu, {
			jsonStorage: {
				load: !0,
				default: { autoUpdate: !0 }
			},
			async start(e) {
				zv = e, zv.decorate(function(e) {
					e.api.pluginSettings = {
						showPluginOptionsSheet(e) {
							var t = H.get(e);
							if (!t) throw Error(`Plugin not installed: ${e}`);
							showPluginOptionsActionSheet(t);
						},
						hasPluginSettings(e) {
							var t = H.get(e);
							return t ? !!t.SettingsComponent : !1;
						},
						openPluginSettings(e) {
							if (!this.hasPluginSettings(e)) throw Error(`Plugin not installed or has no settings: ${e}`);
							openPluginSettings(H.get(e));
						},
						claimPlugins(t) {
							var n = claimPlugins(t);
							return e.api.cleanup(n), n;
						},
						PluginsPage,
						BrowsePage,
						components: Rv,
						async listAvailable(e) {
							await refreshAllRepos().catch(function() {});
							var t = (await listRepos()).filter(function(e) {
								return e.enabled;
							});
							return availablePlugins(await Promise.all(t.map(function(e) {
								return listRepoPlugins(e.url).catch(function() {
									return [];
								});
							})), function(e) {
								return H.has(e);
							}, e);
						},
						installAndStart: function installAndStart(e) {
							return installAndStartPlugins([e]);
						}
					};
				}), M_(), onSettingsModulesLoaded(function() {
					Av();
				});
				var t = await zv.jsonStorage.get();
				initKnownSettings(t.pluginsWithSettings ?? [], function(e) {
					zv.jsonStorage.set({ pluginsWithSettings: e });
				}), initPreferences(t, function(e) {
					zv.jsonStorage.set(e);
				}), autoUpdateService(t), defaultRepoRestoreService(t, zv.jsonStorage);
			}
		}), Rv = {
			PluginIcon: function PluginIcon(e) {
				return /*#__PURE__*/ (0, jv.createElement)(PluginIconModule().PluginIcon, e);
			},
			NavigatorHeaderWithIcon: function NavigatorHeaderWithIcon(e) {
				return /*#__PURE__*/ (0, jv.createElement)(NavigatorHeaderWithIconModule().default, e);
			}
		};
	})), Vv = {
		id: "huecord.api.themes",
		name: "API de temas",
		description: "Este recurso precisa que uma atualização seja instalada.",
		i18n: { en: {
			name: "Themes API",
			description: "This feature needs an update to be installed."
		} },
		author: { name: "HueCord" },
		icon: "PaintPaletteIcon",
		version: "0.0.0",
		enabledByDefault: !0,
		defaultSource: !0,
		api: !0
	}, Hv = {
		id: "huecord.settings.themes",
		name: "Temas",
		description: "Este recurso precisa que uma atualização seja instalada.",
		i18n: { en: {
			name: "Themes",
			description: "This feature needs an update to be installed."
		} },
		author: { name: "HueCord" },
		icon: "PaintPaletteIcon",
		version: "0.0.0",
		enabledByDefault: !0,
		defaultSource: !0
	}, Uv = s((() => {
		B(), U(), Kc(), Ya(), zu(), jh(), registerInternalPlugin(Hv, { start({ plugin: e }) {
			Xo.open("HUECORD_THEMES_STUB_UPDATE", { text: "Baixando e instalando os plugins de temas..." }), updateWithRetries([Hv.id, Vv.id], {
				update: function update(e) {
					return updatePlugins(e);
				},
				refresh: refreshAllRepos,
				wait: sleep
			}).then(function(t) {
				if (t.errors.length) {
					Xo.open("HUECORD_THEMES_STUB_UPDATE_ERRORS", {
						text: `Erro ao atualizar os plugins: ${t.errors.map(function(e) {
							return `${e.id}: ${messageOf$1(e.error)}`;
						}).join("\n")}`,
						variant: "critical"
					});
					for (var n of t.errors) e.reportError(Error(`Falha ao atualizar o plugin ${n.id}`, { cause: n.error }));
				}
			});
		} });
	}));
	//#endregion
	//#region src/plugins/start/themes.defaults/defaults.ts
	async function installDefaults(e) {
		if (e.done()) return "skipped";
		var t = Wv.filter(function(t) {
			return !e.isInstalled(t);
		});
		if (!t.length) return e.markDone(), "skipped";
		try {
			await e.install(t);
		} catch {
			return "failed";
		}
		return e.markDone(), "installed";
	}
	var Wv, Gv = s((() => {
		Wv = ["huecord.themes.colors", "huecord.themes.fonts"];
	})), Kv = {
		id: "huecord.themes.defaults",
		name: "Temas padrão",
		description: "Baixa as cores e as fontes do HueCord na primeira vez que o app abre.",
		i18n: { en: {
			name: "Default themes",
			description: "Downloads HueCord's colors and fonts the first time the app opens."
		} },
		author: { name: "HueCord" },
		icon: "PaintPaletteIcon",
		enabledByDefault: !0
	}, qv = s((() => {
		U(), Fh(), Gv(), registerInternalPlugin(Kv, {
			jsonStorage: {
				load: !0,
				default: {}
			},
			async start(e) {
				var t = await e.jsonStorage.get();
				await installDefaults({
					done: function done() {
						return t.installed === !0;
					},
					markDone: function markDone() {
						e.jsonStorage.set({ installed: !0 }).catch(function() {});
					},
					isInstalled: isInstalledAndEnabled,
					install: installAndStartPlugins
				}) === "failed" && e.logger.warn("Não foi possível baixar as cores e as fontes");
			}
		});
	})), Jv = { "1433132601270468768": ["huecord_team"] }, Yv, Xv, Zv = s((() => {
		bl(), Yv = { huecord_team: {
			label: "Equipe do HueCord",
			description: "Este usuário faz parte da equipe do HueCord.",
			icon: yl,
			bnw: !0,
			showDialog: !0
		} }, Xv = Jv;
	})), Qv = {
		id: "huecord.user-badges",
		name: "Insígnias de usuário",
		description: "Insígnias para colaboradores e apoiadores do HueCord.",
		i18n: { en: {
			name: "User Badges",
			description: "Badges for HueCord contributors and supporters."
		} },
		author: { name: "HueCord" },
		icon: "ShieldUserIcon",
		essential: !0
	}, $v, ey, ty, ny = s((() => {
		eo(), R(), $v = N(), ey = L.createStyles({ tinted: { tintColor: P.default.colors.MOBILE_TEXT_HEADING_PRIMARY } }), ty = $v.StyleSheet.create({
			stack: { alignItems: "center" },
			display: {
				width: 96,
				height: 96,
				objectFit: "contain"
			}
		});
	}));
	//#endregion
	//#region src/plugins/start/user-badges/utils.ts
	function mapElementTree(e, t) {
		if (Array.isArray(e)) {
			var n = !1, r = e.map(function(e) {
				var r = mapElementTree(e, t);
				return r !== e && (n = !0), r;
			});
			return n ? r : e;
		}
		if (!/*#__PURE__*/ (0, ry.isValidElement)(e)) return e;
		var i = e, a = t(i);
		if (a && "children" in a) return /*#__PURE__*/ (0, ry.cloneElement)(i, a);
		var { children: o } = i.props, s = o === void 0 ? o : mapElementTree(o, t);
		return !a && s === o ? e : /*#__PURE__*/ (0, ry.cloneElement)(i, s === o ? a : {
			...a,
			children: s
		});
	}
	function patchRender(e, t, n) {
		var r = iy.get(e);
		if (r) return r;
		var i = function Patched(r) {
			var i = n?.(), a = e(r);
			return a instanceof Promise ? a.then(function(e) {
				return t(e, r, i);
			}) : t(a, r, i);
		};
		return Object.defineProperty(i, "name", { value: `Patched(${e.name || "Component"})` }), iy.set(e, i), i;
	}
	var ry, iy, ay = s((() => {
		ry = /* @__PURE__ */ d(M(), 1), iy = /* @__PURE__ */ new WeakMap();
	}));
	//#endregion
	//#region src/plugins/start/user-badges/index.tsx
	function isProfileBadgeElement(e) {
		if (!/*#__PURE__*/ (0, sy.isValidElement)(e) || typeof e.type != "function") return !1;
		var t = e.props;
		return t != null && "badgeSize" in t && "userId" in t;
	}
	function openBadgeDialog(e, { label: t, description: n, bnw: r, icon: i }, a) {
		z.openAlert(`huecord-profile-badge-${e}`, /*#__PURE__*/ (0, oy.jsx)(my, {
			title: /*#__PURE__*/ (0, oy.jsxs)(hy, {
				style: ty.stack,
				children: [/*#__PURE__*/ (0, oy.jsx)(cy.Image, {
					source: i,
					style: [ty.display, r && a.tinted]
				}), /*#__PURE__*/ (0, oy.jsx)(gy, {
					variant: "heading-lg/bold",
					color: "mobile-text-heading-primary",
					children: t
				})]
			}),
			content: n,
			actions: /*#__PURE__*/ (0, oy.jsx)(py, { text: "OK" })
		}));
	}
	var oy, sy, cy, ly, uy, dy, fy, py, my, hy, gy, _y = s((() => {
		oy = F(), B(), R(), D(), T(), U(), Pa(), sy = /* @__PURE__ */ d(M(), 1), cy = N(), Zv(), ny(), ay(), ly = "huecord_dummy_badge", uy = [{ id: ly }], registerInternalPlugin(Qv, {
			start({ cleanup: e }) {
				e(getModules(w("ProfileBadgeRows"), function({ ProfileBadgeRows: t }) {
					e(insteadJSX(t, function([e, t, n], r) {
						return !Xv[t.userId] || typeof e != "function" ? r(e, t, n) : r(patchRender(e, dy), t.badges.length ? t : {
							...t,
							badges: uy
						}, n);
					}));
				}, { max: 1 }));
			},
			stop({ plugin: e }) {
				e.requireReload();
			}
		}), dy = function injectCustomBadges(e, { userId: t }) {
			var n = Xv[t];
			return n ? mapElementTree(e, function(e) {
				var { children: t } = e.props;
				if (Array.isArray(t)) {
					var r = t.find(isProfileBadgeElement);
					if (r) {
						var i = r.type, a = [];
						for (var o of n) {
							var s = Yv[o];
							s && a.push(/*#__PURE__*/ (0, sy.createElement)(patchRender(i, fy, ey), {
								...r.props,
								key: `huecord-badge-${o}`,
								id: o,
								label: s.label,
								source: s.icon
							}));
						}
						if (a.length) return { children: [...t.filter(function(e) {
							return !isProfileBadgeElement(e) || e.props.id !== ly;
						}), ...a] };
					}
				}
			}) : e;
		}, fy = function patchCustomBadge(e, { id: t }, n) {
			var r = Yv[t];
			if (!r) return e;
			var { bnw: i, showDialog: a } = r;
			if (!i && !a) return e;
			var o = !1, s = !1;
			return mapElementTree(e, function(e) {
				if (i && !o && e.type === cy.Image) return o = !0, { style: [e.props.style, n.tinted] };
				if (a && !s && ("onPress" in e.props || e.props.accessibilityRole === "button")) return s = !0, { onPress: function onPress() {
					return openBadgeDialog(t, r, n);
				} };
			});
		}, {AlertActionButton: py, AlertModal: my, Stack: hy, Text: gy} = L;
	})), vy = s((() => {
		Qc(), ou(), Bv(), Uv(), qv(), _y();
	})), yy = s((() => {
		U(), wc(), computePendingNodes();
		for (var e of Sc) isPluginStartable(e) && startPlugin(e);
	})), by = s((() => {
		pi(), vy(), yy();
	})), xy = s((() => {
		U(), wc(), computePendingNodes();
		for (var e of Sc) isPluginStartable(e) && initPlugin(e);
	})), Sy, Cy = s((() => {
		mr(), ri(), ai(), vb(), Sy = onRunApplication(function() {
			Sy();
			try {
				by();
			} catch (e) {
				onError(e);
			}
		}), xy();
	})), wy = {
		id: "huecord.api",
		name: "API de plugins",
		description: "Fornece a API de plugins do HueCord.",
		i18n: { en: {
			name: "Plugin API",
			description: "Provides HueCord's plugin API."
		} },
		author: { name: "HueCord" },
		icon: "PollsIcon",
		essential: !0,
		api: !0
	}, Ty = {
		id: "huecord.logging",
		name: "Registros",
		description: "Registros que ajudam os desenvolvedores do HueCord.",
		i18n: { en: {
			name: "Logging",
			description: "Logs that help the HueCord developers."
		} },
		author: { name: "HueCord" },
		icon: "PaperIcon",
		enabledByDefault: !0,
		build: { devOnly: !0 }
	}, Ey = {
		id: "huecord.no-track",
		name: "Sem rastreamento",
		description: "Desativa as análises do Discord e do Sentry.",
		i18n: { en: {
			name: "No Tracking",
			description: "Disables Discord and Sentry analytics."
		} },
		author: { name: "HueCord" },
		icon: "AnalyticsIcon",
		enabledByDefault: !0
	}, Dy = {
		id: "huecord.recovery",
		name: "Recuperação",
		description: "Trata erros e oferece opções de solução de problemas para o HueCord.",
		i18n: { en: {
			name: "Recovery",
			description: "Handles errors and offers troubleshooting options for HueCord."
		} },
		author: { name: "HueCord" },
		icon: "ShieldIcon",
		essential: !0,
		dependencies: { "huecord.settings": {} }
	}, Oy = s((() => {
		U();
		for (var e of Object.values(/* @__PURE__ */ Object.assign({
			"./preinit/api/manifest.json": wy,
			"./preinit/api.themes/manifest.json": Vv,
			"./preinit/logging/manifest.json": Ty,
			"./preinit/no-track/manifest.json": Ey,
			"./preinit/recovery/manifest.json": Dy,
			"./start/message-fix/manifest.json": Yc,
			"./start/settings/manifest.json": $c,
			"./start/settings.plugins/manifest.json": fu,
			"./start/settings.themes/manifest.json": Hv,
			"./start/themes.defaults/manifest.json": Kv,
			"./start/user-badges/manifest.json": Qv
		}))) e.build?.devOnly || registerInternalManifest(e);
	})), ky = /* @__PURE__ */ l({ init: () => init });
	function init({ decorate: e, unscoped: { discord: { common: { logger: { Logger: t } } } } }) {
		e(function(e) {
			defineLazyProperty(e.api, "logger", function() {
				return new t(`HueCord > Plugins (${e.manifest.id})`);
			});
		});
	}
	var Ay = s((() => {
		Wr();
	})), jy, Discord, My, JsonStorage, Ny = s((() => {
		U(), Discord = () => jy ??= (Ay(), f(ky)), JsonStorage = () => My ??= (gu(), f(mu)), registerInternalPlugin(wy, {
			preInit(e) {
				JsonStorage().preInit(e);
			},
			init(e) {
				JsonStorage().init(e), Discord().init(e);
			}
		});
	})), Py = s((() => {
		U(), registerInternalPlugin(Vv, {});
	})), Fy = s((() => {
		cr(), U();
	})), Iy, Ly, Ry, zy = s((() => {
		T(), tn(), U(), x(), qa(), Iy = /* @__PURE__ */ new Set([
			"/science",
			"/metrics",
			"/metrics/v2",
			"/beaker"
		]), Ly = new Proxy({
			encodePolyfill: function encodePolyfill() {
				return /* @__PURE__ */ new Uint8Array();
			},
			decodePolyfill: function decodePolyfill() {
				return "";
			},
			version: "",
			_versions: []
		}, {
			get: function get(e, t) {
				if (e._versions.includes(t)) return e;
				if (e[t]) return e[t];
			},
			set: function set(e, t, n) {
				return t === "version" ? (e._versions.push(n), e.version = n) : n;
			}
		}), Ry = function getFakeCarrier() {
			return Ly;
		}, registerInternalPlugin(Ey, {
			preInit({ cleanup: e, plugin: t }) {
				isPluginStartedLate(t) && t.requireReload();
				var n = lazyModule(w("profiledRootComponent"));
				e(n.instead("profiledRootComponent", function(e) {
					return e[0];
				}), n.instead("addBreadcrumb", b), n.instead("setTags", b), n.instead("setUser", b)), e(lazyModule(w("initSentry")).instead("initSentry", b)), e(lazyModule(w("reactNavigationIntegration", "getReactNavigationIntegration")).after("reactNavigationIntegration", function(e) {
					return e.registerNavigationContainer = b, e;
				})), Object.getOwnPropertyDescriptor(globalThis, "__SENTRY__")?.configurable && Object.defineProperty(globalThis, "__SENTRY__", {
					configurable: !1,
					get: Ry,
					set: function set() {
						return Ry();
					}
				});
			},
			init({ cleanup: e }) {
				var t = lazyModule(w("trackNetworkAction"));
				e(t.prop("default").instead("track", b), t.instead("trackNetworkAction", b), t.prop("default").prop("AnalyticsActionHandlers").use(function(e) {
					var t = Object.keys(e).map(function(t) {
						return instead(e, t, b);
					});
					return function() {
						for (var e of t) e();
					};
				}));
			},
			start({ cleanup: e, logger: t, unscoped: { discord: { common: { flux: { DispatcherModuleId: n } } } } }) {
				var r = this, i = lazyModule(w("trackImpression"));
				e(i.instead("trackImpression", b), i.instead("default", b)), e(lazyModule(w("track").and(C(C.partial([n])))).use(function(e) {
					return t.info("Patching AnalyticsTrackActionCreators..."), instead(e, "track", b);
				})), e(lazyModule(w("HTTP", "post")).prop("HTTP").use(function(e) {
					return t.log("Patching HTTPUtils..."), instead(e, "post", function(e, t) {
						var [{ url: n }] = e;
						return Iy.has(n) ? Promise.resolve() : t.apply(r, e);
					});
				}));
			},
			stop({ plugin: e }) {
				e.requireReload();
			}
		});
	})), By = /* @__PURE__ */ l({
		LoaderOutdatedModal: () => LoaderOutdatedModal,
		RecoveryModal: () => RecoveryModal
	});
	function RecoveryModal() {
		var e = Ss.getRootNavigationRef();
		return /*#__PURE__*/ (0, Vy.jsx)(L.AlertModal, {
			title: "Modo de recuperação",
			content: "Você está usando só os plugins padrão. Outros plugins não podem ser iniciados no modo de recuperação.\n\nDesative ou desinstale os plugins que podem estar causando problemas e recarregue o app para sair do modo de recuperação.",
			actions: /*#__PURE__*/ (0, Vy.jsxs)(Vy.Fragment, { children: [/*#__PURE__*/ (0, Vy.jsx)(L.AlertActionButton, {
				variant: "primary",
				text: "Ver plugins",
				onPress: function onPress() {
					e.navigate("settings", { screen: vg.HueCordPlugins });
				}
			}), /*#__PURE__*/ (0, Vy.jsx)(L.AlertActionButton, {
				variant: "secondary",
				text: "Entendi"
			})] })
		});
	}
	function LoaderOutdatedModal() {
		var e = getBridgeInfo();
		if (!e) throw Error("Failed to get native bridge info");
		return /*#__PURE__*/ (0, Vy.jsx)(L.AlertModal, {
			title: "Carregador desatualizado",
			content: `Seu carregador está desatualizado. Atualize para a versão mais recente para receber correções e garantir a compatibilidade com todos os plugins.\n\nVocê está usando ${e.name} v${e.version}`,
			actions: /*#__PURE__*/ (0, Vy.jsx)(L.AlertActionButton, {
				variant: "primary",
				text: "Entendi"
			})
		});
	}
	var Vy, Hy = s((() => {
		Vy = F(), R(), Cs(), ie(), yg();
	})), Uy = /* @__PURE__ */ l({
		LabeledCard: () => LabeledCard,
		default: () => ErrorBoundaryScreen$1
	});
	function ErrorBoundaryScreen$1({ error: e, rerender: t, reload: n }) {
		var r = Zy(), i = Ds.getConstants();
		return /*#__PURE__*/ (0, $.jsxs)(Wi.SafeAreaView, {
			style: r.view,
			children: [
				/*#__PURE__*/ (0, $.jsxs)(Wy.View, {
					style: Qy.headerContainer,
					children: [
						/*#__PURE__*/ (0, $.jsx)(Xy, {
							variant: "display-lg",
							children: "Erro!"
						}),
						/*#__PURE__*/ (0, $.jsx)(Xy, {
							variant: "text-md/normal",
							children: "Ocorreu um erro ao renderizar os componentes. A causa pode ser plugins, o HueCord ou o Discord."
						}),
						/*#__PURE__*/ (0, $.jsxs)(Xy, {
							variant: "text-sm/semibold",
							color: "text-muted",
							children: [
								i.Version,
								" (",
								i.Build,
								") • RN ",
								zl(),
								" •",
								" ",
								se
							]
						})
					]
				}),
				/*#__PURE__*/ (0, $.jsxs)(LabeledCard, {
					label: "Erro",
					rawContent: getErrorStack(e),
					children: [/*#__PURE__*/ (0, $.jsx)(Xy, {
						variant: "text-md/medium",
						children: String(e)
					}), e instanceof Error && e.stack && /*#__PURE__*/ (0, $.jsx)(Wy.ScrollView, {
						style: Qy.scrollView,
						fadingEdgeLength: 64,
						children: parseStackTrace(e.stack?.slice(String(e).length + 1)).map(function({ at: e, file: t, line: n, column: r }) {
							return /*#__PURE__*/ (0, $.jsxs)(Xy, {
								variant: "text-sm/bold",
								style: Qy.stackTrace,
								children: [
									e,
									"\n",
									/*#__PURE__*/ (0, $.jsxs)(Xy, {
										color: "text-muted",
										children: [t, /*#__PURE__*/ (0, $.jsxs)($.Fragment, { children: [
											":",
											n,
											":",
											r
										] })]
									})
								]
							});
						})
					})]
				}),
				e instanceof Error && e.componentStack && /*#__PURE__*/ (0, $.jsx)(LabeledCard, {
					scrollable: !0,
					label: "Pilha de componentes",
					style: I.flex,
					rawContent: e.componentStack,
					children: /*#__PURE__*/ (0, $.jsxs)(Xy, {
						selectable: !0,
						variant: "text-md/medium",
						children: [...parseStackTrace(e.componentStack.slice(1)).map(function({ at: e }) {
							return [
								"<",
								/*#__PURE__*/ (0, $.jsx)(Xy, {
									variant: "text-md/bold",
									children: e
								}),
								"/>\n"
							];
						})]
					})
				}),
				/*#__PURE__*/ (0, $.jsxs)(Yy, {
					spacing: 8,
					style: Qy.actions,
					children: [/*#__PURE__*/ (0, $.jsx)(Ky, {
						icon: getAssetIdByName("ShieldIcon"),
						text: "Entrar no modo de recuperação",
						onPress: function onPress() {
							requestNextBootDefaultsOnly(), reloadApp();
						}
					}), /*#__PURE__*/ (0, $.jsxs)(Yy, {
						direction: "horizontal",
						spacing: 16,
						children: [/*#__PURE__*/ (0, $.jsx)(Ky, {
							icon: getAssetIdByName("SendMessageIcon"),
							style: I.flex,
							variant: "secondary",
							text: "Tentar renderizar de novo",
							onPress: t
						}), /*#__PURE__*/ (0, $.jsx)(Ky, {
							icon: getAssetIdByName("RetryIcon"),
							style: I.flex,
							variant: "destructive",
							text: "Recarregar",
							onPress: n
						})]
					})]
				})
			]
		});
	}
	function LabeledCard(e) {
		var t = e.scrollable ? Wy.ScrollView : Wy.View;
		return /*#__PURE__*/ (0, $.jsxs)(qy, {
			...e,
			style: [Qy.scrollView, ...Array.isArray(e.style) ? e.style : [e.style]],
			children: [/*#__PURE__*/ (0, $.jsxs)(Yy, {
				direction: "horizontal",
				children: [/*#__PURE__*/ (0, $.jsx)(Xy, {
					variant: "heading-xl/semibold",
					style: I.grow,
					children: e.label
				}), e.rawContent && /*#__PURE__*/ (0, $.jsx)(Jy, {
					icon: getAssetIdByName("CopyIcon"),
					accessibilityHint: "Copiar",
					variant: "secondary",
					size: "sm",
					onPress: function onPress() {
						Mi.setString(e.rawContent);
					}
				})]
			}), /*#__PURE__*/ (0, $.jsx)(t, {
				style: Qy.scrollView,
				fadingEdgeLength: 32,
				children: e.children
			})]
		});
	}
	function parseStackTrace(e) {
		var t = [];
		for (var n of e.split("\n")) {
			var r = tb.exec(n.trim());
			if (r) {
				var i = void 0, a = void 0, o = null, s = null;
				switch (r[3] && r[4] ? (i = r[1], a = r[2], o = Number(r[3]), s = Number(r[4])) : (i = r[5], a = r[6]), a) {
					case $y:
						a = "Discord";
						break;
					case eb: a = "HueCord";
				}
				t.push({
					at: i,
					file: a,
					line: o,
					column: s
				});
			} else t.push({
				at: "NÃO FOI POSSÍVEL LER A LINHA",
				file: n,
				line: null,
				column: null
			});
		}
		return t;
	}
	var $, Wy, Gy, Ky, qy, Jy, Yy, Xy, Zy, Qy, $y, eb, tb, nb = s((() => {
		$ = F(), vi(), uo(), eo(), R(), js(), Pi(), Gi(), Oa(), U(), m(), Wy = N(), ce(), Bl(), {createStyles: Gy, Button: Ky, Card: qy, IconButton: Jy, Stack: Yy, Text: Xy} = L, Zy = Gy({ view: {
			backgroundColor: P.default.colors.BACKGROUND_BASE_LOWER,
			paddingHorizontal: 16,
			paddingVertical: 24,
			flex: 1,
			gap: 16
		} }), Qy = Wy.StyleSheet.create({
			headerContainer: { gap: 4 },
			scrollView: {
				gap: 8,
				flex: 1
			},
			stackTrace: {
				fontFamily: "monospace",
				fontWeight: "bold",
				marginBottom: 8
			},
			actions: { flexShrink: 0 }
		}), n(ErrorBoundaryScreen$1, "ErrorBoundaryScreen"), $y = HermesInternal.getFunctionLocation(alert).fileName, eb = HermesInternal.getFunctionLocation(ErrorBoundaryScreen$1).fileName, tb = /at (.+) \(([^:]+):(\d+):(\d+)\)|at (.+)? \(([^)]+)\)/;
	})), rb, ib, ab = s((() => {
		rb = F(), zo(), Oa(), U(), ol(), ib = {
			parent: W.HueCord,
			type: "pressable",
			useIsDisabled: function useIsDisabled() {
				return Fc;
			},
			useTitle: function useTitle() {
				return "Entrar no modo de recuperação";
			},
			useDescription: function useDescription() {
				return Fc ? "Você está no modo de recuperação. Recarregue para sair." : "Inicia o HueCord só com os plugins padrão uma vez. Use se algum plugin estiver causando problemas.";
			},
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, rb.jsx)(TableRowAssetIcon, { name: "ShieldIcon" });
			},
			onPress: function onPress() {
				requestNextBootDefaultsOnly(), reloadApp();
			}
		};
	})), ob = s((() => {
		Hs(), ol(), ab(), onSettingsModulesLoaded(function() {
			registerSettingsItem(W.HueCordEnterRecoveryMode, ib);
		});
	}));
	//#endregion
	//#region src/plugins/preinit/recovery/index.tsx
	function freezeDetectionService() {
		var e, t = !1, n, r, i = function setTimer() {
			onRunApplicationFinished(function() {
				t || (e !== void 0 && clearTimeout(e), e = setTimeout(function() {
					if (e = void 0, cb.AppState.currentState === "active") try {
						var t = "O app não conseguiu iniciar. Provavelmente a causa é um plugin.\n\nVocê pode abrir o modo de recuperação no menu de recuperação.";
						Te.length > 0 ? (t += `\n\nCadeia de módulos com erro: ${Te.map(function([e]) {
							return e;
						}).join(", ")}`, t += `\n\nPilhas:\n\n${Te.map(function([e, t]) {
							return `[${e}] ${getErrorStack(t)}`;
						}).join("\n\n")}`) : t += "\n\nNenhum módulo com erro foi detectado.", callNativeMethod("huecord.alertError", [t, se]);
					} catch (e) {
						console.error("Failed to call native method \"huecord.alertError\":", e);
					}
				}, fb));
			});
		}, a = function clear(i) {
			return t = !0, e !== void 0 && (clearTimeout(e), e = void 0), n?.remove(), r?.(), i;
		};
		return r = onFluxEventDispatched("APP_STATE_UPDATE", a), r = onFluxEventDispatched("SET_NATIVE_PERMISSION", a), t ? (a(), a) : (n = cb.AppState.addEventListener("change", function(t) {
			t === "active" ? i() : e !== void 0 && (clearTimeout(e), e = void 0);
		}), cb.AppState.currentState === "active" && i(), a);
	}
	function errorBoundaryService() {
		return lazyModule(jt("ErrorBoundary")).prop("prototype").instead("render", function() {
			var e = this;
			return this.state.error ? /*#__PURE__*/ (0, sb.jsx)(ErrorBoundaryScreen().default, {
				error: this.state.error,
				reload: this.handleReload.bind(this),
				rerender: function rerender() {
					e.setState({
						error: null,
						info: null
					});
				}
			}) : this.props.children;
		});
	}
	var sb, cb, lb, Actions, ub, Alerts, db, ErrorBoundaryScreen, fb, pb = s((() => {
		sb = F(), vs(), T(), ie(), U(), ai(), x(), m(), qa(), cb = N(), ce(), Ln(), we(), Pe(), Actions = () => lb ??= (B(), f(Ho)), Alerts = () => ub ??= (Hy(), f(By)), ErrorBoundaryScreen = () => db ??= (nb(), f(Uy)), registerInternalPlugin(Dy, {
			preInit({ cleanup: e }) {
				e(freezeDetectionService());
			},
			start({ cleanup: e }) {
				ob(), e(errorBoundaryService()), ve(function() {
					Fc && Actions().AlertActionCreators.openAlert("huecord-recovery", /*#__PURE__*/ (0, sb.jsx)(Alerts().RecoveryModal, {})), (Pn.outdated || xe.outdated) && Actions().AlertActionCreators.openAlert("huecord-loader-outdated", /*#__PURE__*/ (0, sb.jsx)(Alerts().LoaderOutdatedModal, {}));
				});
			}
		}), fb = 5e3;
	})), mb = s((() => {
		Ny(), Py(), Fy(), zy(), pb();
	})), hb = s((() => {
		U(), wc(), Jc(), registerExternalPlugins(), computePendingNodes();
		for (var e of Sc) isPluginStartable(e) && preInitPlugin(e);
	})), gb, _b = s((() => {
		Ke(), he(), vb(), gb = 0, onModuleFirstRequired(gb, function onIndexRequired() {
			try {
				Tn(), Wn(), cr(), onModuleInitialized(gb, function onIndexInitialized() {
					try {
						Cy();
					} catch (e) {
						onError(e);
					}
				}), Oy(), mb(), hb();
			} catch (e) {
				onError(e);
			}
		});
	}));
	//#endregion
	//#region src/index.ts
	function onError(e) {
		var t = getErrorStack(e);
		callNativeMethod("huecord.alertError", [t, `${se} (${oe})`]), nativeLoggingHook(`\u001b[31m${t}\u001b[0m`, 2);
	}
	var vb = s((() => {
		ie(), m(), ce(), globalThis.ErrorUtils = {
			reportError: onError,
			reportFatalError: onError
		}, Object.defineProperty(globalThis, "__registerSegment", {
			configurable: !0,
			set(e) {
				delete globalThis.__registerSegment, globalThis.__registerSegment = e, _b();
			}
		});
	}));
	//#endregion
	vb();
})();

//# sourceURL=HueCord