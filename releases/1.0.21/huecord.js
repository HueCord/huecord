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
		ae = "https://www.gnu.org/licenses/gpl-3.0.txt", oe = "production", se = "1.0.21-1dd1d21";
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
	})), he = /* @__PURE__ */ l({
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
	var ge = s((() => {
		pe();
	})), _e = /* @__PURE__ */ l({
		asap: () => ye,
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
	var ve, ye, b, x = s((() => {
		ve = function now(e) {
			e();
		}, ye = function asap(e) {
			(HermesInternal.useEngineQueue() ? HermesInternal.enqueueJob : globalThis.queueMicrotask ?? globalThis.setImmediate ?? globalThis.setTimeout ?? ve)(e, 0);
		}, b = function noop() {};
	}));
	//#endregion
	//#region lib/modules/src/caches.ts
	function cacheBlacklistedModule(e) {
		return Se.blacklist.push(e), Ce(), !0;
	}
	function cacheFilterResultForId(e, t, n) {
		var r = Se.finds[e] ??= {};
		return r[t] = n, Ce(), n;
	}
	function cacheFilterNotFound(e) {
		Se.finds[e] = null;
	}
	var be, xe, Se, Ce, we, Te = s((() => {
		ie(), x(), be = 3, xe = {
			blacklist: [],
			finds: {},
			version: be
		}, Se = callNativeMethodSync("huecord.caches.modules.read", []) ?? xe, Se.version !== be && (xe.outdated = !0, Se = xe), Ce = debounce(function() {
			callNativeMethod("huecord.caches.modules.write", [Se.blacklist, Se.finds]);
		}, 1e3), we = function getFilterMatches(e) {
			return Se.finds[e];
		};
	}));
	//#endregion
	//#region lib/modules/src/metro/runtime.ts
	function defineLiveKeys(e, t) {
		var _loop = function(r) {
			Ne.call(n, r) && r !== "default" && !Ne.call(e, r) && liveProperty(e, r, function() {
				return t.exports?.[r];
			});
		}, { exports: n } = t;
		for (var r in n) _loop(r);
	}
	function pinKeys(e, t) {
		for (var n in t) Ne.call(t, n) && n !== "default" && (!Ne.call(e, n) || Pe(e, n).get) && dataProperty(e, n, t[n]);
		Pe(e, "default").get && dataProperty(e, "default", t);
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
	var Ee, De, Oe, ke, Ae, je, Me, Ne, Pe, Fe = s((() => {
		ie(), m(), qe(), pe(), Ee = [], De = 9, Oe = ~De, ke = globalThis, Ae = function metroRequire(e) {
			var t = Be.get(e);
			if (t ||= loadModuleFromSegment(e), !t) throw Error(`Requiring unknown module: ${e}`);
			var { flags: n, module: r } = t;
			if (n & De || n & 2) return r.exports;
			t.flags |= 8, r = t.module = {
				exports: {},
				id: e
			}, executeRequireSubscriptions(e);
			try {
				var { factory: i } = t;
				t.factory = void 0, i();
			} catch (n) {
				t.flags = t.flags & Oe | 2, t.error = n;
				var a = `Module ${e} failed to initialize:\n\n${getErrorStack(n)}`;
				nativeLoggingHook(a, 2), Ee.push([e, n]);
				var { exports: o } = r;
				return t.flags & 4 && t.importedAll !== o && pinKeys(t.importedAll, o), r.exports = {};
			}
			return t.flags = t.flags & Oe | 1, t.flags & 4 && t.importedAll !== r.exports && defineLiveKeys(t.importedAll, r), executeInitializeSubscriptions(e, r.exports), r.exports;
		}, ke.__r = Ae, je = function metroImportDefault(e) {
			var t = Ae(e);
			return t?.__esModule ? t.default : t;
		}, Me = function metroImportAll(e) {
			var t = Ae(e), n = Be.get(e);
			if (n.flags & 4) return n.importedAll;
			if (n.flags |= 4, t?.__esModule) return n.importedAll = t;
			var r = n.module, i = {};
			return defineLiveKeys(i, r), liveProperty(i, "default", function() {
				return r.exports;
			}), n.importedAll = i;
		}, Ne = Object.prototype.hasOwnProperty, {getOwnPropertyDescriptor: Pe} = Object;
	}));
	//#endregion
	//#region lib/modules/src/metro/patches.ts
	function loadModuleFromSegment(e) {
		var t = Ve[He.get(e) ?? 0];
		if (t) return t(e), He.delete(e), applyBlacklist(), Be.get(e);
	}
	function handleFactoryCall(e, t) {
		var n = Ie;
		Ie = t.id;
		try {
			e(ke, Ae, je, Me, t, t.exports, ze.get(Ie));
			var { exports: r } = t;
			if (Le.has(Ie)) switch (typeof r) {
				case "function":
					Re.add(Ie);
					break;
				case "object": if (Reflect.ownKeys(r).length) {
					Re.add(Ie);
					break;
				}
				default: cacheBlacklistedModule(Ie);
			}
		} finally {
			Le.delete(Ie), Ie = n;
		}
	}
	function applyBlacklist() {
		if (Se !== xe) for (var e of Se.blacklist) Le.delete(e);
	}
	var Ie, Le, Re, ze, Be, Ve, He, Ue, We, Ge, Ke, qe = s((() => {
		ge(), Te(), Fe(), Le = /* @__PURE__ */ new Set(), Re = /* @__PURE__ */ new Set(), ze = /* @__PURE__ */ new Map(), Be = /* @__PURE__ */ new Map(), Ve = [], He = /* @__PURE__ */ new Map(), Ue = function registerSegment(e, t, n) {
			if (Ve[e] = t, n) for (var r of n) !Be.has(r) && !He.has(r) && He.set(r, e);
		}, We = function metroDefine(e, t, n) {
			ze.set(t, n), Le.add(t);
			var r = {
				flags: 0,
				module: void 0,
				factory: function factory1() {
					handleFactoryCall(e, r.module);
				},
				importedAll: void 0,
				error: void 0
			};
			Be.set(t, r);
		}, Ge = `${__METRO_GLOBAL_PREFIX__}__d`, globalThis[Ge] = function define(e, t, n) {
			Ae.importDefault = je, Ae.importAll = Me, globalThis[Ge] = We, We(e, t, n);
		}, globalThis.__registerSegment = Ue, Ke = onAnyModuleFirstRequired(function() {
			Ke(), applyBlacklist();
		});
	})), Je = /* @__PURE__ */ l({
		getInitializedModuleExports: () => getInitializedModuleExports,
		getModuleDependencies: () => getModuleDependencies,
		isModuleExportBad: () => isModuleExportBad,
		isModuleInitialized: () => isModuleInitialized
	});
	function getModuleDependencies(e) {
		return ze.get(e);
	}
	function isModuleInitialized(e) {
		return Be.get(e)?.flags & 1;
	}
	function getInitializedModuleExports(e) {
		return Be.get(e)?.module?.exports;
	}
	function isModuleExportBad(e) {
		return e == null || typeof e == "object" && (e[Ye] !== void 0 || Ye in e);
	}
	var Ye, Xe = s((() => {
		qe(), Fe(), Ye = Symbol();
	})), S, Ze = s((() => {
		S = {
			All: 1,
			Uninitialized: 2,
			Initialized: 4
		};
	})), Qe, $e = s((() => {
		Qe = Symbol("huecord.namespaceOnly");
	})), et, tt, nt, rt, it, at, ot, st, ct, lt, ut, dt, ft, pt, mt, ht, gt, _t = s((() => {
		Xe(), T(), $e(), yt(), et = function canFilterUninitialized(e) {
			return !!(e & S.Uninitialized);
		}, tt = function compositeHandler(e, t) {
			return function(n, r) {
				var i = et(n.scopes);
				return i === et(r.scopes) ? e(n, r) : i ? t(r, n) : t(n, r);
			};
		}, nt = function compositeArrayHandler(e, t) {
			return function([n, r]) {
				var i = et(n.scopes);
				return i === et(r.scopes) ? e([n, r]) : t(i ? [r, n] : [n, r]);
			};
		}, rt = function allOfKeyGenerator([e, t]) {
			return `huecord.allOf(${e.key},${t.key})`;
		}, it = function allOfScopesGenerator([e, t]) {
			return e.scopes | t.scopes;
		}, at = createFilterGenerator(function([e, t], n, r, i) {
			return e(n, r, i) && t(n, r, i);
		}, rt, it), ot = createFilterGenerator(function([e, t], n, r, i) {
			return i ? e(n, r, !0) && t(n, r, !0) : t(n, void 0, !1);
		}, rt, it), st = Object.assign(tt(at, ot), {
			keyFor: nt(at.keyFor, ot.keyFor),
			defaultScopesFor: nt(at.defaultScopesFor, ot.defaultScopesFor)
		}), ct = function anyOfKeyGenerator([e, t]) {
			return `huecord.anyOf(${e.key},${t.key})`;
		}, lt = function anyOfScopesGenerator([e, t]) {
			return e.scopes | t.scopes;
		}, ut = createFilterGenerator(function([e, t], n, r, i) {
			return e(n, r, i) || t(n, r, i);
		}, ct, lt), dt = createFilterGenerator(function([e, t], n, r, i) {
			return i ? e(n, r, !0) || t(n, r, !0) : t(n, void 0, !1);
		}, ct, lt), ft = Object.assign(tt(ut, dt), {
			keyFor: nt(ut.keyFor, dt.keyFor),
			defaultScopesFor: nt(ut.defaultScopesFor, dt.defaultScopesFor)
		}), pt = createFilterGenerator(function([e], t, n, r) {
			return r ? n === getInitializedModuleExports(t) && e(t, n, !0) : e(t, void 0, !1);
		}, function([e]) {
			return `huecord.namespaceOnly(${e.key})`;
		}, function([e]) {
			return e.scopes;
		}), mt = Object.assign(function(e) {
			var t = pt(e);
			return t[Qe] = !0, t;
		}, {
			keyFor: pt.keyFor,
			defaultScopesFor: pt.defaultScopesFor
		}), ht = createFilterGenerator(function([e], t, n, r) {
			if (!r) return e(t, void 0, !1);
			if (n !== getInitializedModuleExports(t)) return !1;
			var i = typeof n;
			return i !== "function" && (i !== "object" || n === null) ? !1 : "default" in n && e(t, n.default, !0);
		}, function([e]) {
			return `huecord.default(${e.key})`;
		}, function([e]) {
			return e.scopes;
		}), gt = Object.assign(function(e) {
			var t = ht(e);
			return t[Qe] = !0, t;
		}, {
			keyFor: ht.keyFor,
			defaultScopesFor: ht.defaultScopesFor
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
			return a.key = t(n), a.scopes = i ? r : r(n), Object.defineProperty(a, "name", { value: `Filter(${a.key})` }), Object.setPrototypeOf(a, vt);
		};
		return a.defaultScopesFor = i ? function() {
			return r;
		} : r, a.keyFor = t, a;
	}
	function DEBUG_warnFilterThrown(e, t, n) {
		nativeLoggingHook(`\u001b[31mFilter ${t} threw an error for module ${e}:\n${getErrorStack(n)}\u001b[0m`, 3);
	}
	var vt, yt = s((() => {
		Xe(), m(), _t(), Ze(), vt = Object.setPrototypeOf({
			keyAs(e) {
				return this.key = e, this;
			},
			and(e) {
				return st(this, e);
			},
			or(e) {
				return ft(this, e);
			},
			new() {
				var e = this, t = function newFilter(t, n, r) {
					return e(t, n, r);
				};
				return Object.assign(t, this), Object.setPrototypeOf(t, vt);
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
		return e = (e < 0 ? -e | xt : e) | St, t && (e |= Ct), e;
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
		if (e & St) {
			var i = e & Ct ? n : r, a = depGetRelMagnitude(e);
			if (e & wt) {
				var o = i + a, s = o + (a < 0 ? -1 : 1) * depGetRelSpan(e);
				return a < 0 ? t <= o && t >= s : t >= o && t <= s;
			}
			e = i + a;
		}
		return e === t;
	}
	function depGetRelMagnitude(e) {
		var t = e & xt;
		return e &= Dt, t && (e = -e), e;
	}
	function depGetRelSpan(e) {
		return e >> Tt & Et;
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
					a & St ? t += `${depGenRelativeKeyPart(a)},` : t += `${a},`;
			}
		}
		return t.substring(0, t.length - 1);
	}
	function depGenModifierKey(e) {
		var t = "";
		return e.u && (t += "u"), e.o && (t += "o"), e.p && (t += "p"), e.n !== void 0 && (t += `>${e.n}`), e.x !== void 0 && (t += `<${e.x}`), e.s !== void 0 && (t += `s${e.s === Infinity ? "*" : e.s}`), e.r && (t += `${depGenRelativeKeyPart(e.r)}:`), t;
	}
	function depGenRelativeKeyPart(e) {
		var t = depGetRelMagnitude(e), n = e & Ct ? "~" : "^";
		if (e & wt) {
			var r = depGetRelSpan(e);
			return `${n}${t}..${t < 0 ? t - r : t + r}`;
		}
		return `${n}${t}`;
	}
	var bt, C, xt, St, Ct, wt, Tt, Et, Dt, Ot = s((() => {
		Xe(), Ze(), yt(), bt = createFilterGenerator(function([e], t) {
			return depCompare(getModuleDependencies(t), e, t, t);
		}, function(e) {
			return `huecord.deps(${depGenFilterKey(e)})`;
		}, S.Uninitialized | S.Initialized), C = Object.assign(function(e) {
			return bt(e);
		}, bt), C.partial = partial$10, C.relative = relative$15, C.skip = skip, C.last = last$4, C.atLeast = atLeast$1, C.atMost = atMost$1, C.unordered = unordered$1, C.ordered = ordered$5, n(partial$10, "partial"), n(last$4, "last"), n(atLeast$1, "atLeast"), n(atMost$1, "atMost"), n(ordered$5, "ordered"), n(unordered$1, "unordered"), xt = 1 << 30, St = 1 << 29, Ct = 1 << 28, wt = 1 << 27, Tt = 20, Et = 127, Dt = (1 << Tt) - 1, n(relative$15, "relative"), relative$15.within = function(e, t, n) {
			var r = e < 0 || t < 0, i = Math.min(Math.abs(e), Math.abs(t)), a = i | Math.max(Math.abs(e), Math.abs(t)) - i << Tt | St | wt;
			return r && (a |= xt), n && (a |= Ct), a;
		}, relative$15.withDependencies = function(e, t, n) {
			return e.r = relative$15(t, n), e;
		};
	})), kt = /* @__PURE__ */ l({
		FilterScopes: () => S,
		allOf: () => st,
		anyOf: () => ft,
		createFilterGenerator: () => createFilterGenerator,
		namespaceOnly: () => mt,
		withDefaultExport: () => gt,
		withDependencies: () => C,
		withName: () => Mt,
		withProps: () => w,
		withSingleProp: () => jt,
		withoutProps: () => At
	}), w, At, jt, Mt, T = s((() => {
		Xe(), Ze(), yt(), Ze(), yt(), _t(), Ot(), w = createFilterGenerator(function(e, t, n) {
			var r = typeof n;
			if (isModuleExportBad(n)) return !1;
			if (r === "object" || r === "function") {
				for (var i of e) if (!(i in n)) return !1;
				return !0;
			}
			return !1;
		}, function(e) {
			return `huecord.props(${e.join(",")})`;
		}, S.Initialized), At = createFilterGenerator(function(e, t, n) {
			var r = typeof n;
			if (r === "object" && n !== null || r === "function") {
				for (var i of e) if (i in n) return !1;
			}
			return !0;
		}, function(e) {
			return `huecord.withoutProps(${e.join(",")})`;
		}, S.Initialized), jt = createFilterGenerator(function([e], t, n) {
			return typeof n == "object" && n && e in n ? Object.keys(n).length === 1 : !1;
		}, function([e]) {
			return `huecord.singleProp(${e})`;
		}, S.Initialized), Mt = createFilterGenerator(function([e], t, n) {
			return n?.name === e;
		}, function([e]) {
			return `huecord.name(${e})`;
		}, S.Initialized);
	}));
	//#endregion
	//#region lib/modules/src/finders/_compat.ts
	function migrateSkipDefaultOption(e, t) {
		return t?.skipDefault ? mt(e) : e;
	}
	var Nt = s((() => {
		T();
	})), Pt = /* @__PURE__ */ l({
		destructure: () => destructure,
		isProxified: () => isProxified,
		proxify: () => proxify,
		unproxify: () => unproxify,
		withResolvedReads: () => withResolvedReads
	});
	function isProxified(e) {
		return Ft.has(e);
	}
	function proxify(e, t) {
		var n = t?.hint ?? function() {}, r = new Proxy(n, It), i = {
			hint: n,
			factory: e,
			bind: t?.bindMethods ?? !1,
			cacheable: t?.cache ?? !1
		};
		return Ft.set(n, i), Ft.set(r, i), r;
	}
	function unproxify(e) {
		var t = Ft.get(e)?.hint;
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
		var t = Ft.get(e);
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
	var Ft, It, Lt = s((() => {
		Ft = /* @__PURE__ */ new WeakMap(), It = {
			...Object.fromEntries(Object.getOwnPropertyNames(Reflect).map(function(e) {
				return [e, function(t, ...n) {
					return Reflect[e](unproxifyFromHint(t), ...n);
				}];
			})),
			get: function get(e, t, n) {
				var r = unproxifyFromHint(e), i = Reflect.get(r, t, n);
				return Ft.get(e)?.bind && typeof i == "function" ? new Proxy(i, { apply: function apply(e, t, i) {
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
					var i = Ae(t);
					return Re.has(t) ? runFilter(e, t, i, r) : void 0;
				}
				return Rt.Found;
			}
			return;
		}
		if (e(t, n, !0)) return cacheFilterResultForId(e.key, t, Rt.Namespace);
		if (!(e[Qe] || r?.skipDefault) && !zt.has(t)) {
			if (typeof n != "object" || !n || !("default" in n)) {
				zt.add(t);
				return;
			}
			var { default: a } = n;
			if (e(t, a, !0)) return cacheFilterResultForId(e.key, t, Rt.Default);
		}
	}
	function exportsFromFilterResultFlag(e, t, n) {
		return e === Rt.Default && !n?.returnNamespace ? t.default : t;
	}
	var Rt, zt, Bt = s((() => {
		Te(), qe(), Fe(), Xe(), $e(), Rt = {
			Found: 1,
			Default: 2,
			Namespace: 3
		}, Rt.Default, Rt.Namespace, Rt.Found, zt = /* @__PURE__ */ new Set();
	}));
	//#endregion
	//#region lib/modules/src/finders/lookup.ts
	function* lookupModules(e, t) {
		e = migrateSkipDefaultOption(e, t);
		var n = !0, r, i = e.scopes, a = i & S.All, o = a || i & S.Initialized, s = a || i & S.Uninitialized;
		if (t?.cached ?? !0) {
			var c = !(t?.initialize ?? !0), l = we(e.key);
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
						p = Ae(f);
					} else continue;
					r.add(f), yield [exportsFromFilterResultFlag(d, p, t), f];
				}
			}
		}
		if (a) {
			for (var m of Be.keys()) if (!(r && r.has(m))) {
				var h = runFilter(e, m, getInitializedModuleExports(m), t);
				h && (n = !1, yield [exportsFromFilterResultFlag(h, getInitializedModuleExports(m), t), m]);
			}
		} else {
			if (o) {
				for (var g of Re) if (!(r && r.has(g))) {
					var _ = getInitializedModuleExports(g), v = runFilter(e, g, _, t);
					v && (n = !1, yield [exportsFromFilterResultFlag(v, _, t), g]);
				}
			}
			if (s) {
				for (var y of Array.from(Le)) if (!(r && r.has(y))) {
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
			var o = !(t?.initialize ?? !0), s = we(e.key);
			if (s === null) return Vt;
			if (s) for (var c of Object.keys(s)) {
				var l = s[c], u = Number(c), d = void 0;
				if (i && isModuleInitialized(u)) d = getInitializedModuleExports(u);
				else if (a) {
					if (o) return [void 0, u];
					d = Ae(u);
				} else continue;
				return [exportsFromFilterResultFlag(l, d, t), u];
			}
		}
		if (r) for (var f of Be.keys()) {
			var p = runFilter(e, f, getInitializedModuleExports(f), t);
			if (p) return [exportsFromFilterResultFlag(p, getInitializedModuleExports(f), t), f];
		}
		else {
			if (i) for (var m of Re) {
				var h = getInitializedModuleExports(m), g = runFilter(e, m, h, t);
				if (g) return [exportsFromFilterResultFlag(g, h, t), m];
			}
			if (a) for (var _ of [...Le]) {
				var v = runFilter(e, _, getInitializedModuleExports(_), t);
				if (v) return [exportsFromFilterResultFlag(v, getInitializedModuleExports(_), t), _];
			}
		}
		return r && cacheFilterNotFound(e.key), Vt;
	}
	var Vt, Ht = s((() => {
		Lt(), Te(), qe(), Fe(), Xe(), Nt(), Bt(), Ze(), Vt = Object.freeze([]);
	})), Ut = s((() => {
		Bt();
	}));
	//#endregion
	//#region lib/modules/src/finders/wait.ts
	function waitForModules(e, t, n) {
		if (e = migrateSkipDefaultOption(e, n), n?.cached) {
			var r = we(e.key);
			if (r === null) return b;
			if (r) {
				var i = function runCachedCallback(e, i) {
					var a = r[e];
					t(exportsFromFilterResultFlag(a, i, n), e);
				}, a = [];
				for (var o of Object.keys(r)) {
					var s = Number(o);
					Re.has(s) || a.push(onModuleInitialized(s, i));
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
			if (Re.has(r)) {
				var a = runFilter(e, r, i, n);
				a && t(exportsFromFilterResultFlag(a, i, n), r);
			}
		});
	}
	var Wt = s((() => {
		x(), Te(), qe(), ge(), Nt(), Ut(), Bt(), T();
	}));
	//#endregion
	//#region lib/modules/src/finders/get.ts
	function getModules(e, t, n) {
		var r = n?.max ?? Infinity;
		e = migrateSkipDefaultOption(e, n);
		var i = e.scope(S.Initialized), a = !1;
		function handleModule(e, n) {
			isModuleInitialized(n) ? ye(function() {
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
	var Gt = s((() => {
		ge(), Xe(), x(), Nt(), T(), Ht(), Wt();
	})), Kt = /* @__PURE__ */ l({
		NotFoundResult: () => Vt,
		getModules: () => getModules,
		lookupModule: () => lookupModule,
		lookupModules: () => lookupModules,
		waitForModules: () => waitForModules
	}), E = s((() => {
		Gt(), Ht(), Wt();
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
		var o = createProxyTarget(e), s = new Proxy(o, qt);
		return o.proxy = s, o.target = e, o.parent = t, o.key = n, o.before = r, o.instead = i, o.after = a, Jt.set(s, o), t[n] = s, o;
	}
	function unproxy(e) {
		var { parent: t, key: n, proxy: r } = e;
		t[n] === r && (t[n] = e.target, Jt.delete(r));
	}
	var qt, Jt, Yt = s((() => {
		qt = {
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
		}, Jt = /* @__PURE__ */ new WeakMap();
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
		var i = e[t], a = r?.priority ?? 0, o = Jt.get(i), s;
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
	var Xt = s((() => {
		Yt();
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
		var i = e[t], a = r?.priority ?? 0, o = Jt.get(i), s;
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
	var Zt = s((() => {
		Yt();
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
		var i = e[t], a = r?.priority ?? 0, o = Jt.get(i), s = createProxyTarget(i);
		if (s.proxy = new Proxy(s, Qt), s.target = i, s.unpatched = !1, s.hook = n, s.priority = a, s.prev = void 0, o?.parent === e && o.key === t) {
			s.target = o.target;
			for (var c = o.instead, l; c && c.priority > a;) l = c, c = c.next;
			s.next = c, l ? (l.next = s, s.prev = l) : o.instead = s, c && (c.prev = s);
		} else s.next = void 0, o = createPatchedFunctionProxy(i, e, t, void 0, s, void 0);
		return unpatchInstead.bind(void 0, o, s);
	}
	var Qt, $t = s((() => {
		Yt(), Qt = {
			...qt,
			apply(e, t, n) {
				var { next: r, hook: i } = e;
				return Reflect.apply(i, t, [n, r === void 0 ? e.target : r.proxy]);
			},
			construct(e, t, n) {
				var { next: r, hook: i } = e;
				return Reflect.construct(i, [t, r === void 0 ? e.target : r.proxy], n);
			}
		};
	})), en, tn = s((() => {
		en = /*#__PURE__*/ function(e) {
			return e[e.LOWEST = -1e3] = "LOWEST", e[e.LOW = -500] = "LOW", e[e.NORMAL = 0] = "NORMAL", e[e.HIGH = 500] = "HIGH", e[e.HIGHEST = 1e3] = "HIGHEST", e;
		}({});
	})), nn = /* @__PURE__ */ l({
		HookPriority: () => en,
		after: () => after,
		before: () => before,
		instead: () => instead
	}), rn = s((() => {
		Xt(), Zt(), $t(), tn();
	})), an, on, sn = s((() => {
		an = /* @__PURE__ */ new Set(), on = /* @__PURE__ */ new Set();
	}));
	//#endregion
	//#region lib/react/src/native/remount.ts
	function isAppRemountable() {
		return un;
	}
	function remountApp() {
		if (!un) return !1;
		ln++;
		for (var e of cn) e();
		return !0;
	}
	function withRemount(e) {
		un = !0;
		function HueCordRoot(t) {
			var n = yn.useSyncExternalStore(dn, fn);
			return yn.createElement(e, {
				...t,
				key: n
			});
		}
		return HueCordRoot;
	}
	var cn, ln, un, dn, fn, pn = s((() => {
		Dn(), cn = /* @__PURE__ */ new Set(), ln = 0, un = !1, dn = function subscribe(e) {
			return cn.add(e), function() {
				cn.delete(e);
			};
		}, fn = function getKey() {
			return ln;
		};
	})), mn = s((() => {
		rn(), Dn(), sn(), pn(), instead(bn.AppRegistry, "runApplication", function(e, t) {
			for (var n of an) try {
				n();
			} catch {}
			Reflect.apply(t, this, e);
			for (var r of on) try {
				r();
			} catch {}
		}), instead(bn.AppRegistry, "registerComponent", function(e, t) {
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
	})), hn = /* @__PURE__ */ l({
		React: () => yn,
		ReactJSXRuntime: () => xn,
		ReactJSXRuntimeModuleId: () => vn,
		ReactModuleId: () => gn,
		ReactNative: () => bn,
		ReactNativeModuleId: () => _n
	}), gn, _n, vn, yn, bn, xn, Sn, Cn, wn, Tn, En, Dn = s((() => {
		E(), T(), Sn = 0, Cn = waitForModules(w("useState"), function(e, t) {
			if (Sn++ === 2) return Cn();
			gn = t, yn = e;
		}), wn = waitForModules(w("AppRegistry"), function(e, t) {
			wn(), _n = t, bn = e, mn();
		}, { cached: !0 }), Tn = 0, En = waitForModules(w("jsxs"), function(e, t) {
			if (Tn++ === 2) return En();
			vn = t, xn = e;
		});
	})), On = s((() => {
		Dn();
	}));
	//#endregion
	//#region lib/assets/src/_internal.ts
	function executeAssetSubscriptions(e) {
		for (var t of Mn) try {
			t(e);
		} catch {}
		var n = Nn.get(e.name);
		if (n) for (var r of n) try {
			r(e);
		} catch {}
	}
	function resolveAssetOverride(e) {
		var t = An.get(e) ?? jn.get(e.name);
		if (t) return {
			...t,
			width: t.width ?? e.width,
			height: t.height ?? e.height,
			scale: t.scale ?? 1
		};
	}
	var kn, An, jn, Mn, Nn, Pn = s((() => {
		kn = /* @__PURE__ */ new Set(), An = /* @__PURE__ */ new WeakMap(), jn = /* @__PURE__ */ new Map(), Mn = /* @__PURE__ */ new Set(), Nn = /* @__PURE__ */ new Map();
	}));
	//#endregion
	//#region lib/assets/src/caches.ts
	function markCacheComplete() {
		zn = !0, Rn();
	}
	function cacheAsset(e, t) {
		var n = Ln.data[e.name] ??= {};
		n[e.type] = t, zn && Rn();
	}
	var Fn, In, Ln, Rn, zn, Bn = s((() => {
		ie(), x(), Fn = 2, In = {
			data: {},
			version: Fn
		}, Ln = callNativeMethodSync("huecord.caches.assets.read", []) ?? In, Ln.version !== Fn && (In.outdated = !0, Ln = In), Rn = debounce(function() {
			callNativeMethod("huecord.caches.assets.write", [Ln.data]);
		}, 1e3), zn = Ln !== In;
	})), Vn, Hn, Un, Wn, Gn, Kn, qn = s((() => {
		E(), T(), qe(), Xe(), Lt(), Pn(), Bn(), {relative: Vn} = C, Hn = { cached: !0 }, Un = waitForModules(w("registerAsset"), function(e, t) {
			if (Wn = t, Gn = e, getModuleDependencies(t).length) {
				if (Un(), Ln === In) {
					var n = __r, r = t - 1;
					for (var [i, a] of ze) i < r || a.length === 1 && a[0] === t && n(i);
					markCacheComplete();
				}
				return;
			}
			var o = e.registerAsset;
			e.registerAsset = function(e) {
				var t = o(e);
				return e.__packager_asset && (e.moduleId = Ie, cacheAsset(e, Ie)), e.id = t, executeAssetSubscriptions(e), t;
			};
		}), Gn = proxify(function() {
			if (Wn !== void 0) return __r(Wn);
			var [, e] = lookupModule(Mt("_classCallCheck")), [, t] = lookupModule(Mt("_createClass")), n = C([
				e,
				t,
				Vn(1),
				Vn(2),
				null,
				null
			]);
			for (var [, r] of lookupModules(C([[]]), { initialize: !1 })) if (n(getModuleDependencies(r)[0] + 1)) {
				var i = __r(r);
				if (i?.registerAsset) return Gn = i;
			}
			throw Error("assets-registry not found");
		}), Kn = waitForModules(Mt("resolveAssetSource"), function(e) {
			Kn(), e.addCustomSourceTransformer(function({ asset: e }) {
				return resolveAssetOverride(e) ?? (e.__packager_asset ? void 0 : e);
			});
		}, Hn), Ln === In && Gn.getAssetByID(0);
	}));
	//#endregion
	//#region lib/discord/src/patches/import-tracker.ts
	function executeImportedPathSubscriptions(e, t) {
		for (var n of Jn) try {
			n(e, t);
		} catch {}
	}
	var Jn, Yn, D, Xn = s((() => {
		E(), T(), qe(), Jn = /* @__PURE__ */ new Set(), Yn = /* @__PURE__ */ new Map(), getModules(w("fileFinishedImporting"), function(e, t) {
			D = t;
			var n = e.fileFinishedImporting;
			e.fileFinishedImporting = function(e) {
				n(e);
				var t = Ie;
				Yn.set(e, t), executeImportedPathSubscriptions(t, e);
			};
		}, { max: 1 });
	}));
	//#endregion
	//#region lib/discord/src/flux/guard.ts
	function guardDispatcher(e, t) {
		var n = /* @__PURE__ */ new Map();
		function guardOf(e, r) {
			var i = n.get(e);
			i || n.set(e, i = /* @__PURE__ */ new WeakMap());
			var a = i.get(r);
			return a || (a = function guard(n) {
				try {
					var i = r(n);
					typeof i?.then == "function" && i.then(void 0, function(n) {
						return t(e, n);
					});
				} catch (n) {
					t(e, n);
				}
			}, i.set(r, a)), a;
		}
		var r = function subscribe(t, n) {
			return e.subscribe(t, guardOf(t, n));
		}, i = function unsubscribe(t, n) {
			return e.unsubscribe(t, guardOf(t, n));
		};
		return new Proxy(e, {
			get(e, t) {
				return t === "subscribe" ? r : t === "unsubscribe" ? i : Reflect.get(e, t);
			},
			set: function set(e, t, n) {
				return Reflect.set(e, t, n);
			}
		});
	}
	var Zn = s((() => {})), Qn = /* @__PURE__ */ l({
		DiscordDispatcher: () => tr,
		Dispatcher: () => rr,
		DispatcherModuleId: () => nr
	}), $n, er, tr, nr, rr, ir = s((() => {
		E(), T(), m(), Zn(), Xn(), {relative: $n, partial: er} = C, [tr, nr] = lookupModule(w("_interceptors").and(C([
			$n(1),
			null,
			null,
			er([$n(1), $n(2)]),
			null,
			D
		]))), rr = guardDispatcher(tr, function(e, t) {
			return nativeLoggingHook(`Flux handler failed (${e}): ${getErrorStack(t)}`, 2);
		});
	})), ar, or, sr, cr = s((() => {
		ir(), ar = /* @__PURE__ */ new Set(), or = /* @__PURE__ */ new Map(), sr = tr.dispatch.bind(tr), tr.dispatch = function(e) {
			var t = e;
			for (var n of ar) try {
				if (t = n(t), !t) break;
			} catch {}
			if (t) {
				var r = or.get(e.type);
				if (r?.size) for (var i of r) try {
					if (t = i(t), !t) break;
				} catch {}
			}
			return t ? sr(t) : Promise.resolve();
		};
	})), lr, ur, dr, fr, pr = s((() => {
		E(), T(), Xn(), cr(), [, lr] = lookupModule(Mt("_asyncToGenerator")), [, ur] = lookupModule(Mt("_classCallCheck")), [, dr] = lookupModule(Mt("_createClass")), [fr] = lookupModule(w("markAndLog").and(C([lr, D]))), fr.mark("👊", "Pre-init");
	})), mr = /* @__PURE__ */ l({ onModuleFinishedImporting: () => onModuleFinishedImporting });
	function onModuleFinishedImporting(e) {
		return Jn.add(e), function() {
			Jn.delete(e);
		};
	}
	var hr = s((() => {
		Xn();
	})), gr = /* @__PURE__ */ l({
		getModuleWithImportedPath: () => getModuleWithImportedPath,
		lookupModuleWithImportedPath: () => lookupModuleWithImportedPath,
		waitForModuleWithImportedPath: () => waitForModuleWithImportedPath
	});
	function lookupModuleWithImportedPath(e) {
		var t = Yn.get(e);
		return t === void 0 ? Vt : [getInitializedModuleExports(t), t];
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
	var _r = s((() => {
		E(), ge(), Xe(), x(), Xn(), hr();
	})), vr, yr, br, xr, Sr, Cr, wr, Tr, Er, Dr, Or = s((() => {
		vr = "https://huehue.app/notices", yr = 3e4, br = 3e5, xr = 15e3, Sr = "10871635972190209", Cr = "10871635972190210", wr = "HUECORD_NOTICES", Tr = { Notices: "HueCordNotices" }, Er = "Conversa do HueCord", Dr = "Avisos do HueCord";
	}));
	//#endregion
	//#region src/plugins/start/notices/ids.ts
	function snowflakeAt(e, t) {
		return (BigInt(Math.max(0, Math.floor(e) - kr)) << Ar | jr | BigInt(t & Mr)).toString();
	}
	function isNoticeSnowflake(e) {
		return typeof e != "string" || !/^\d{17,20}$/.test(e) ? !1 : (BigInt(e) & jr) === jr;
	}
	function timestampOf(e) {
		return Number(BigInt(e) >> Ar) + kr;
	}
	var kr, Ar, jr, Mr, Nr = s((() => {
		kr = 14200704e5, Ar = BigInt(22), jr = BigInt(31) << BigInt(17) | BigInt(31) << BigInt(12), Mr = 4095;
	}));
	//#endregion
	//#region src/plugins/start/notices/versions.ts
	function isDamaged(e) {
		return Number(e.read_state_version) >= Pr || isNoticeSnowflake(e.highest_last_message_id) || isNoticeSnowflake(e.private_channels_version);
	}
	function repairVersions(e) {
		return !e || !isDamaged(e) ? e : Object.fromEntries(Object.entries(e).filter(function([e]) {
			return !Fr.includes(e);
		}));
	}
	function withoutFakeReadStates(e) {
		return Array.isArray(e) ? e.filter(function(e) {
			return e?.channelId !== Cr;
		}) : e;
	}
	var Pr, Fr, Ir = s((() => {
		Or(), Nr(), Pr = 0xe8d4a51000, Fr = [
			"read_state_version",
			"highest_last_message_id",
			"private_channels_version"
		];
	})), Lr = s((() => {
		_r(), rn(), Ir(), getModuleWithImportedPath("modules/app_database/modules/NonGuildVersions.tsx", function({ default: e }) {
			e?.getCommittedVersions && instead(e, "getCommittedVersions", async function(t, n) {
				var r = await Reflect.apply(n, e, t);
				try {
					return repairVersions(r);
				} catch {
					return r;
				}
			});
		});
	})), Rr, zr = s((() => {
		Rr = /* @__PURE__ */ new Map();
	})), Br, Vr, Hr = s((() => {
		rn(), Dn(), zr(), Br = xn.jsx, Vr = function patch(e, t) {
			var [n] = e, r = Rr.get(n);
			if (!r) return Reflect.apply(t, xn, e);
			var { before: i, after: a, instead: o } = r;
			if (i) for (var s of i) e = s(e);
			var c;
			if (o) for (var l of o) c = l(e, Br);
			else c = Reflect.apply(t, xn, e);
			if (a) for (var u of a) c = u(c);
			return c;
		}, instead(xn, "jsx", Vr), instead(xn, "jsxs", Vr);
	})), Ur = s((() => {
		Hr();
	})), Wr = /* @__PURE__ */ l({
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
	var Gr = s((() => {
		ie();
	})), Kr = /* @__PURE__ */ l({
		formatPluginContributor: () => formatPluginContributor,
		formatVersion: () => qr,
		getPluginContributorName: () => Yr,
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
			var o = Jr.exec(a);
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
	var qr, Jr, Yr, Xr = s((() => {
		qr = function formatVersion(e) {
			return e.nums.join(".") + (e.label ? `-${e.label}` : "");
		}, Jr = /^(?:<(\d{17,20})>|\(((?:https?:\/\/|mailto:)[^()\s]+)(?:\s+"([^"()]+)")?\))\s*/i, Yr = function getPluginContributorName(e) {
			return parsePluginContributor(e)?.name ?? e;
		};
	}));
	//#endregion
	//#region lib/plugins/src/_internal/manifest.ts
	function isReservedDependency(e) {
		return $r.has(e);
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
		e.version = typeof e.version == "string" ? parseBundleVersion(e.version) : e.version ?? t, e.format ??= 1, e.author = formatPluginContributor(e.author), e.contributors = e.contributors?.map(formatPluginContributor), isReservedDependency(e.id) || (e.dependencies ??= {}, e.dependencies[Zr] ??= { version: "*" }, e.dependencies[Qr] ??= { version: "*" });
		var { essential: n, enabledByDefault: r, api: i, build: a, ...o } = e;
		return o;
	}
	var Zr, Qr, $r, ei = s((() => {
		Xr(), Zr = "huecord.api", Qr = "discord", $r = /* @__PURE__ */ new Set([Zr, Qr]);
	}));
	//#endregion
	//#region lib/plugins/src/_internal/errors.ts
	function _assert_this_initialized$1(e) {
		if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return e;
	}
	function _call_super$1(e, t, n) {
		return t = _get_prototype_of$1(t), _possible_constructor_return$1(e, _is_native_reflect_construct$1() ? Reflect.construct(t, n || [], _get_prototype_of$1(e).constructor) : t.apply(e, n));
	}
	function _class_call_check$2(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function _construct$1(e, t, n) {
		return _construct$1 = _is_native_reflect_construct$1() ? Reflect.construct : function construct(e, t, n) {
			var r = [null];
			r.push.apply(r, t);
			var i = new (Function.bind.apply(e, r))();
			return n && _set_prototype_of$1(i, n.prototype), i;
		}, _construct$1.apply(null, arguments);
	}
	function _define_property$2(e, t, n) {
		return t in e ? Object.defineProperty(e, t, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[t] = n, e;
	}
	function _get_prototype_of$1(e) {
		return _get_prototype_of$1 = Object.setPrototypeOf ? Object.getPrototypeOf : function getPrototypeOf(e) {
			return e.__proto__ || Object.getPrototypeOf(e);
		}, _get_prototype_of$1(e);
	}
	function _inherits$1(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function");
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			writable: !0,
			configurable: !0
		} }), t && _set_prototype_of$1(e, t);
	}
	function _is_native_function$1(e) {
		return Function.toString.call(e).indexOf("[native code]") !== -1;
	}
	function _is_native_reflect_construct$1() {
		try {
			var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
		} catch {}
		return (_is_native_reflect_construct$1 = /* @__PURE__ */ n(function() {
			return !!e;
		}, "_is_native_reflect_construct"))();
	}
	function _possible_constructor_return$1(e, t) {
		return t && (_type_of$1(t) === "object" || typeof t == "function") ? t : _assert_this_initialized$1(e);
	}
	function _set_prototype_of$1(e, t) {
		return _set_prototype_of$1 = Object.setPrototypeOf || function setPrototypeOf(e, t) {
			return e.__proto__ = t, e;
		}, _set_prototype_of$1(e, t);
	}
	function _type_of$1(e) {
		"@swc/helpers - typeof";
		return e && typeof Symbol < "u" && e.constructor === Symbol ? "symbol" : typeof e;
	}
	function _wrap_native_super$1(e) {
		var t = typeof Map == "function" ? /* @__PURE__ */ new Map() : void 0;
		return _wrap_native_super$1 = /* @__PURE__ */ n(function(e) {
			if (e === null || !_is_native_function$1(e)) return e;
			if (typeof e != "function") throw TypeError("Super expression must either be null or a function");
			if (t !== void 0) {
				if (t.has(e)) return t.get(e);
				t.set(e, Wrapper);
			}
			function Wrapper() {
				return _construct$1(e, arguments, _get_prototype_of$1(this).constructor);
			}
			return Wrapper.prototype = Object.create(e.prototype, { constructor: {
				value: Wrapper,
				enumerable: !1,
				writable: !0,
				configurable: !0
			} }), _set_prototype_of$1(Wrapper, e);
		}, "_wrap_native_super"), _wrap_native_super$1(e);
	}
	function isPluginSystemErrorPayload(e) {
		return typeof e == "object" && !!e && typeof e.code == "string" && typeof e.message == "string";
	}
	function toPluginSystemErrorPayload(e) {
		return isPluginSystemErrorPayload(e) ? e : e instanceof Error ? {
			code: ti.PluginError,
			message: e.message,
			stack: e.stack
		} : {
			code: ti.PluginError,
			message: String(e)
		};
	}
	function formatPluginSystemErrorPayload(e) {
		var t = toPluginSystemErrorPayload(e);
		return `[${t.code}] ${t.message}${t.stack ? `\n${t.stack}` : ""}`;
	}
	var ti, ni, ri, ii = s((() => {
		n(_assert_this_initialized$1, "_assert_this_initialized"), n(_call_super$1, "_call_super"), n(_class_call_check$2, "_class_call_check"), n(_construct$1, "_construct"), n(_define_property$2, "_define_property"), n(_get_prototype_of$1, "_get_prototype_of"), n(_inherits$1, "_inherits"), n(_is_native_function$1, "_is_native_function"), n(_is_native_reflect_construct$1, "_is_native_reflect_construct"), n(_possible_constructor_return$1, "_possible_constructor_return"), n(_set_prototype_of$1, "_set_prototype_of"), n(_type_of$1, "_type_of"), n(_wrap_native_super$1, "_wrap_native_super"), ti = {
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
		}, ni = /*#__PURE__*/ function(e) {
			"use strict";
			_inherits$1(PluginError, e);
			function PluginError(e) {
				_class_call_check$2(this, PluginError);
				var t = _call_super$1(this, PluginError, [e.message]);
				return _define_property$2(t, "code", void 0), _define_property$2(t, "details", void 0), t.name = "PluginError", t.code = e.code, e.stack && (t.stack = e.stack), t.details = e.details, t;
			}
			return PluginError;
		}(_wrap_native_super$1(Error)), ri = /*#__PURE__*/ function(e) {
			"use strict";
			_inherits$1(PluginSystemError, e);
			function PluginSystemError(e) {
				_class_call_check$2(this, PluginSystemError);
				var t = _call_super$1(this, PluginSystemError, [e]);
				return t.name = "PluginSystemError", t;
			}
			return PluginSystemError;
		}(ni);
	}));
	//#endregion
	//#region lib/plugins/src/_internal/native.ts
	function unwrap(e) {
		var t = e;
		if (t && typeof t == "object") {
			if ("error" in t) throw new ri(t.error);
			if ("result" in t) return t.result;
		}
		throw new ri({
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
	var ai = s((() => {
		ie(), ii();
	})), oi, si, ci, li, ui, O, k, di, fi, pi = s((() => {
		ei(), ai(), {storageRootPath: oi, distRootPath: si, defaultsOnlySlot: ci} = callPluginSystemMethodSync("huecord.plugins.getConstants", []), li = parseBundleVersion("1.0.21"), ui = 5e3, O = {
			PreIniting: 1,
			PreInited: 2,
			Initing: 4,
			Inited: 8,
			Starting: 16,
			Started: 32,
			Stopping: 64
		}, k = {
			Enabled: 1,
			RequiredByUser: 2,
			PendingReload: 4,
			StartedLate: 8,
			PendingUpdate: 16,
			Failed: 32
		}, di = {
			None: 0,
			PreInit: 1,
			Init: 2,
			Start: 3
		}, fi = {
			Internal: 1,
			Essential: 2,
			API: 4
		};
	})), mi = /* @__PURE__ */ l({
		pluginDistDirFor: () => gi,
		pluginStorageDirFor: () => hi
	}), hi, gi, _i = s((() => {
		pi(), hi = function pluginStorageDirFor(e) {
			return `${oi}/${e}`;
		}, gi = function pluginDistDirFor(e) {
			return `${si}/${e}`;
		};
	})), vi = /* @__PURE__ */ l({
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
	var yi = s((() => {})), bi = /* @__PURE__ */ l({
		JsonStorage: () => JsonStorage$1,
		JsonStorageUpdateMode: () => Si,
		getJsonStorage: () => getJsonStorage,
		pluginStoragePathFor: () => xi
	});
	function JsonStorage$1(e, t) {
		var n = e.startsWith("/") ? e : `${getConstants().data}/${e}`, r = /* @__PURE__ */ new Set(), i = Promise.resolve(), a;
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
		function write(e) {
			return i = i.then(async function() {
				try {
					await writeFile(n, JSON.stringify(e.cache));
				} catch (e) {
					nativeLoggingHook(`Failed to write storage (${n}): ${getErrorStack(e)}`, 2);
				}
			}), i;
		}
		function useDefault(e) {
			return e.cache = cloneDeep(t?.default ?? {}), e.loaded = !0, e.cache;
		}
		async function read(e) {
			if (await i, !await e.exists()) {
				var t = useDefault(e);
				return await write(e), t;
			}
			var a;
			try {
				a = await readFile(n);
			} catch (t) {
				return nativeLoggingHook(`Failed to read storage (${n}): ${getErrorStack(t)}`, 2), useDefault(e);
			}
			try {
				var o = JSON.parse(a);
				if (!Ci(o)) throw Error("Not a JSON object");
				e.cache = o, e.loaded = !0;
			} catch (t) {
				nativeLoggingHook(`Failed to parse storage (${n}): ${getErrorStack(t)}`, 2);
				var s = useDefault(e);
				return await write(e), s;
			}
			for (var c of r) c(e.cache, Si.Load);
			return e.cache;
		}
		this.get = function() {
			return a ??= read(this).finally(function() {
				a = void 0;
			}), a;
		}, this.set = async function(e, t) {
			this.cache || await this.get(), t ? this.cache = e : mergeDeep(this.cache, e), await write(this);
			for (var n of r) n(e, t ? Si.Replace : Si.Merge);
		}, t?.load && this.get();
	}
	function getJsonStorage(e, t) {
		var n = Object.create(JsonStorage$1.prototype);
		return JsonStorage$1.call(n, e, t), n;
	}
	var xi, Si, Ci, wi = s((() => {
		Gr(), _i(), m(), yi(), xi = function pluginStoragePathFor(e, t = "storage.json") {
			return `${hi(e)}/${t}`;
		}, Si = {
			Merge: 0,
			Replace: 1,
			Load: 2
		}, Ci = function isPlainObject(e) {
			return typeof e == "object" && !!e && !Array.isArray(e);
		}, n(JsonStorage$1, "JsonStorage"), JsonStorage$1.prototype.use = function() {
			throw Error("JsonStorage#use can only be called after the init stage!");
		};
	})), A = /* @__PURE__ */ c(((e, t) => {
		Dn(), t.exports = yn;
	})), Ti = /* @__PURE__ */ l({ findInTree: () => findInTree });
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
	var Ei = s((() => {})), Di = /* @__PURE__ */ l({
		findInReactFiber: () => findInReactFiber,
		useIsFirstRender: () => useIsFirstRender,
		useReRender: () => useReRender
	});
	function useIsFirstRender() {
		var e = !1;
		return (0, Oi.useEffect)(function() {
			e = !0;
		}, []), e;
	}
	function useReRender() {
		var [, e] = (0, Oi.useReducer)(function(e) {
			return e + 1;
		}, 0);
		return e;
	}
	function findInReactFiber(e, t) {
		return findInTree(e, t, { walkable: ki });
	}
	var Oi, ki, Ai = s((() => {
		Oi = /* @__PURE__ */ d(A(), 1), Ei(), ki = /* @__PURE__ */ new Set([
			"props",
			"children",
			"child",
			"sibling"
		]);
	})), ji, Mi, Ni = s((() => {
		wi(), Ai(), ji = /* @__PURE__ */ d(A(), 1), Mi = JsonStorage$1.prototype, Mi.use = function(e) {
			var t = this;
			this.cache || this.get();
			var n = useReRender();
			return (0, ji.useLayoutEffect)(function() {
				var r = e ? function(t, r) {
					e(t, r) && n();
				} : n;
				return t.subscribe(r);
			}, [e, n]), this.cache;
		};
	})), Pi = /* @__PURE__ */ l({
		isAppRemountable: () => isAppRemountable,
		onRunApplication: () => onRunApplication,
		onRunApplicationFinished: () => onRunApplicationFinished,
		remountApp: () => remountApp
	});
	function onRunApplication(e) {
		return an.add(e), function() {
			an.delete(e);
		};
	}
	function onRunApplicationFinished(e) {
		return on.add(e), function() {
			on.delete(e);
		};
	}
	var Fi = s((() => {
		sn(), pn();
	})), Ii, Li, Ri, zi, Bi = s((() => {
		x(), Ii = {}, Li = {}, Ri = /* @__PURE__ */ new Set(), zi = {
			navigator: 0,
			overviewScreen: 0,
			callNavigator: b,
			callOverviewScreen: b,
			callSearchableSettingsList: b
		};
	})), Vi, Hi, Ui = s((() => {
		E(), T(), Bi(), Vi = !1, Hi = waitForModules(w("SETTING_RENDERER_CONFIG"), function(e) {
			Hi(), Vi = !0;
			for (var t of Ri) try {
				t();
			} catch {}
			Ri.clear();
			var { SETTING_RENDERER_CONFIG: n } = e;
			Object.defineProperty(e, "SETTING_RENDERER_CONFIG", {
				get: function get() {
					return {
						...n,
						...Li
					};
				},
				set: function set(e) {
					return n = e;
				}
			});
		}, { cached: !0 });
	}));
	//#endregion
	//#region lib/discord/src/modules/settings/shortcuts.ts
	function update(e) {
		Gi = e;
		for (var t of Wi) t();
	}
	function addSettingsShortcut(e) {
		return update([...Gi.filter(function({ id: t }) {
			return t !== e.id;
		}), e]), function() {
			Gi.includes(e) && update(Gi.filter(function(t) {
				return t !== e;
			}));
		};
	}
	function subscribeSettingsShortcuts(e) {
		return Wi.add(e), function() {
			Wi.delete(e);
		};
	}
	var Wi, Gi, Ki, qi = s((() => {
		Wi = /* @__PURE__ */ new Set(), Gi = [], Ki = function getSettingsShortcuts() {
			return Gi;
		};
	})), Ji = /* @__PURE__ */ l({
		addSettingsItemToSection: () => addSettingsItemToSection,
		addSettingsShortcut: () => addSettingsShortcut,
		getSettingsShortcuts: () => Ki,
		isSettingsModulesLoaded: () => isSettingsModulesLoaded,
		onSettingsModulesLoaded: () => onSettingsModulesLoaded,
		refreshSettings: () => refreshSettings,
		registerSettingsItem: () => registerSettingsItem,
		registerSettingsItems: () => registerSettingsItems,
		registerSettingsSection: () => registerSettingsSection,
		subscribeSettingsShortcuts: () => subscribeSettingsShortcuts
	});
	function isSettingsModulesLoaded() {
		return Vi;
	}
	function onSettingsModulesLoaded(e) {
		return isSettingsModulesLoaded() ? (e(), b) : (Ri.add(e), function() {
			Ri.delete(e);
		});
	}
	function registerSettingsSection(e, t) {
		return Ii[e] = t, function() {
			delete Ii[e];
		};
	}
	function registerSettingsItem(e, t) {
		return Li[e] = t, function() {
			delete Li[e];
		};
	}
	function registerSettingsItems(e) {
		return Object.assign(Li, e), function() {
			for (var t of Object.keys(e)) delete Li[t];
		};
	}
	function addSettingsItemToSection(e, t, n = -1) {
		var r = Ii[e];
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
		zi.overviewScreen++, zi.callOverviewScreen();
	}
	function refreshSettingsNavigator() {
		zi.navigator++, zi.callNavigator(), zi.callSearchableSettingsList();
	}
	function refreshSettings() {
		refreshSettingsOverviewScreen(), refreshSettingsNavigator();
	}
	var Yi = s((() => {
		x(), Ui(), Bi(), qi();
	})), Xi = /* @__PURE__ */ l({
		BundleUpdaterManager: () => na,
		CacheModule: () => Zi,
		ClientInfoModule: () => $i,
		DeviceModule: () => ea,
		FileModule: () => Qi,
		ThemeModule: () => ta
	}), Zi, Qi, $i, ea, ta, na, ra = s((() => {
		ie(), Lt(), Zi = proxify(function() {
			var e = getNativeModule("NativeCacheModule");
			if (e) return Zi = e;
		}), Qi = proxify(function() {
			var e = getNativeModule("NativeFileModule");
			if (e) return Qi = e;
		}), $i = proxify(function() {
			var e = getNativeModule("NativeClientInfoModule");
			if (e) return $i = e;
		}), ea = proxify(function() {
			var e = getNativeModule("NativeDeviceModule");
			if (e) return ea = e;
		}), ta = proxify(function() {
			var e = getNativeModule("NativeThemeModule");
			if (e) return ta = e;
		}), na = proxify(function() {
			var e = getNativeModule("BundleUpdaterManager");
			if (e) return na = e;
		});
	})), j = /* @__PURE__ */ c(((e, t) => {
		Dn(), t.exports = bn;
	})), ia = /* @__PURE__ */ l({
		AssetsRegistry: () => Gn,
		AssetsRegistryModuleId: () => Wn,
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
		sa = e;
	}
	function* getAssets() {
		yield* getPackagerAssets(), yield* getCustomAssets();
	}
	function* getCustomAssets() {
		for (var e of kn) yield e;
	}
	function* getPackagerAssets() {
		for (var e of Object.values(Ln.data)) for (var t of Object.values(e)) yield Gn.getAssetByID(oa(t));
	}
	function getAssetByName(e, t) {
		var n = getAssetIdByName(e, t);
		if (n !== void 0) return Gn.getAssetByID(n);
	}
	function getAssetsByName(e) {
		var t = Ln.data[e];
		if (t) return Object.entries(t).reduce(function(e, [t, n]) {
			return e[t] = Gn.getAssetByID(oa(n)), e;
		}, {});
	}
	function getAssetIdByName(e, t) {
		var n = Ln.data[e];
		if (n) {
			if (t !== void 0) {
				var r = n[t];
				return r && oa(r);
			}
			var i = n[sa];
			return i ??= Object.values(n)[0], i && oa(i);
		}
	}
	function registerAsset(e) {
		if (Ln.data[e.name]?.[e.type] !== void 0) throw Error(`Asset with name ${e.name} and type ${e.type} already exists!`);
		return kn.add(e), Gn.registerAsset(e);
	}
	function addAssetOverride(e, t) {
		typeof e == "string" ? jn.set(e, t) : An.set(e, t);
	}
	function removeAssetOverride(e) {
		return typeof e == "string" ? jn.delete(e) : An.delete(e);
	}
	function onAnyAssetRegistered(e) {
		return Mn.add(e), function() {
			Mn.delete(e);
		};
	}
	function onAssetRegistered(e, t) {
		var n = Nn.get(e);
		return n || Nn.set(e, n = /* @__PURE__ */ new Set()), n.add(t), function() {
			n.delete(t), n.size || Nn.delete(e);
		};
	}
	var aa, oa, sa, ca = s((() => {
		aa = j(), Pn(), Bn(), qn(), oa = __r, sa = aa.Platform.OS === "ios" ? "png" : "svg";
	})), la = /* @__PURE__ */ l({ nodeUtil: () => fa }), ua, da, fa, pa = s((() => {
		E(), T(), Lt(), {partial: ua, relative: da} = C, fa = proxify(function() {
			var [e] = lookupModule(w("inspect").and(C([
				ua([da(2, !0), da(4, !0)]),
				[],
				[]
			])));
			if (e) return fa = e;
		}, { hint: {} });
	})), ma = /* @__PURE__ */ l({ BottomSheet: () => _a }), ha, ga, _a, va = s((() => {
		E(), T(), Lt(), {partial: ha, relative: ga} = C, _a = proxify(function() {
			var [e] = lookupModule(w("BottomSheetModal", "BottomSheetScrollView").and(C(ha([ga(1), ga(2)]))).keyAs("huecord.externals.Gorhom.BottomSheet"));
			if (e) return _a = e;
		}, { hint: {} });
	})), ya = /* @__PURE__ */ l({
		Clipboard: () => Sa,
		useClipboard: () => Ca
	}), ba, xa, Sa, Ca, wa = s((() => {
		E(), T(), Dn(), Lt(), {relative: ba} = C, xa = proxify(function() {
			var [e] = lookupModule(w("useClipboard").and(C([ba.withDependencies([gn, ba(2, !0)], 1), ba.withDependencies([_n, ba(3, !0)], 2)])));
			if (e) return Sa = e.default, Ca = e.useClipboard, xa = e;
		}, { hint: {} }), {default: Sa, useClipboard: Ca} = destructure(xa, {
			default: { hint: {} },
			useClipboard: { hint: function hint() {} }
		});
	})), Ta = /* @__PURE__ */ l({ NetInfo: () => Oa }), Ea, Da, Oa, ka = s((() => {
		E(), T(), Dn(), Lt(), {ordered: Ea, relative: Da} = C, Oa = proxify(function() {
			var [e] = lookupModule(w("useNetInfo").and(C(Ea([
				gn,
				_n,
				Da(1),
				Da(2),
				[]
			]))));
			if (e) return Oa = e;
		}, { hint: {} });
	})), Aa = /* @__PURE__ */ l({ ReactNativeSafeAreaContext: () => Pa }), ja, Ma, Na, Pa, Fa = s((() => {
		E(), T(), Dn(), Lt(), {relative: ja, partial: Ma} = C, Na = function withSafeAreaContextModule() {
			return C(Ma([ja.withDependencies([
				null,
				gn,
				_n,
				vn,
				ja.withDependencies([ja(1)], 1)
			], 1)]));
		}, Pa = proxify(function() {
			var [e] = lookupModule(w("SafeAreaProvider").and(Na()).keyAs("huecord.externals.ReactNativeSafeAreaContext.ReactNativeSafeAreaContext"));
			if (e) return Pa = e;
		}, { hint: {} });
	})), Ia = /* @__PURE__ */ l({
		ReactNavigationNative: () => za,
		ReactNavigationStack: () => Ba
	}), La, Ra, za, Ba, Va = s((() => {
		E(), T(), Dn(), Lt(), {partial: La, relative: Ra} = C, za = proxify(function() {
			var [, e] = lookupModule(Mt("_createClass")), [, t] = lookupModule(Mt("_classCallCheck")), [n] = lookupModule(w("useLinkTo").and(C(La([[], La([[e, t]])]))));
			if (n) return za = n;
		}, { hint: {} }), Ba = proxify(function() {
			var e = Ra.withDependencies(La([
				gn,
				vn,
				null,
				Ra(2, !0)
			]), 1), [t] = lookupModule(w("StackView").and(C(La([
				e,
				null,
				Ra(2)
			]))).keyAs("huecord.externals.ReactNavigation.ReactNavigationStack"));
			if (t) return Ba = t;
		}, { hint: {} });
	})), Ha = /* @__PURE__ */ l({ FlashList: () => Ga }), Ua, Wa, Ga, Ka = s((() => {
		E(), T(), Dn(), Lt(), {partial: Ua, relative: Wa} = C, Ga = proxify(function() {
			var [e] = lookupModule(w("FlashList").and(C(Ua([
				Wa.withDependencies([_n], 1),
				Wa(2),
				Wa.withDependencies([Wa(1)], 3)
			]))).keyAs("huecord.externals.Shopify.FlashList"));
			if (e) return Ga = e;
		}, { hint: {} });
	})), qa = /* @__PURE__ */ l({ createStore: () => Ya }), Ja, Ya, Xa = s((() => {
		Ja = function createStoreImpl(e) {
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
		}, Ya = function createStore(e) {
			return e ? Ja(e) : Ja;
		};
	})), Za = /* @__PURE__ */ l({
		create: () => to,
		useStore: () => useStore
	});
	function useStore(e, t = $a) {
		var n = Qa.default.useSyncExternalStore(e.subscribe, Qa.default.useCallback(function() {
			return t(e.getState());
		}, [e, t]), Qa.default.useCallback(function() {
			return t(e.getInitialState());
		}, [e, t]));
		return Qa.default.useDebugValue(n), n;
	}
	var Qa, $a, eo, to, no = s((() => {
		Qa = /* @__PURE__ */ d(A(), 1), Xa(), $a = function identity(e) {
			return e;
		}, eo = function createImpl(e) {
			var t = Ya(e), n = function useBoundStore(e) {
				return useStore(t, e);
			};
			return Object.assign(n, t), n;
		}, to = function create(e) {
			return e ? eo(e) : eo;
		};
	})), ro = /* @__PURE__ */ l({
		create: () => to,
		createStore: () => Ya,
		useStore: () => useStore
	}), io = s((() => {
		Xa(), no();
	})), ao = /* @__PURE__ */ l({
		Zustand: () => ro,
		ZustandReact: () => Za,
		ZustandVanilla: () => qa
	}), oo = s((() => {
		io(), no(), Xa();
	})), so, Browserify, co, Gorhom, lo, ReactNativeClipboard, uo, ReactNativeCommunity, fo, ReactNativeSafeAreaContext, po, ReactNavigation, mo, Shopify, ho, Zustand, _o, vo = s((() => {
		yi(), Browserify = () => so ??= (pa(), f(la)), Gorhom = () => co ??= (va(), f(ma)), ReactNativeClipboard = () => lo ??= (wa(), f(ya)), ReactNativeCommunity = () => uo ??= (ka(), f(Ta)), ReactNativeSafeAreaContext = () => fo ??= (Fa(), f(Aa)), ReactNavigation = () => po ??= (Va(), f(Ia)), Shopify = () => mo ??= (Ka(), f(Ha)), Zustand = () => ho ??= (oo(), f(ao)), _o = defineLazyProperties({}, {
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
	})), yo = /* @__PURE__ */ l({
		openManager: () => openManager,
		reloadApp: () => reloadApp
	});
	function reloadApp() {
		callNativeMethodSync("huecord.app.reload", []);
	}
	function openManager() {
		try {
			return callNativeMethodSync("huecord.app.openManager", []) === !0;
		} catch {
			return !1;
		}
	}
	var bo = s((() => {
		ie();
	})), xo, So = s((() => {
		E(), T(), ge(), Xe(), ie(), bo(), Gr(), Uc(), xo = {
			finders: spreadDescriptors(Kt, { filters: kt }),
			metro: spreadDescriptors(Je, spreadDescriptors(he, {})),
			native: spreadDescriptors(_, {
				app: yo,
				fs: Wr
			})
		};
	})), Co, wo = s((() => {
		_i(), Xr(), Co = {
			constants: mi,
			utils: Kr
		};
	})), To = /* @__PURE__ */ l({
		afterJSX: () => afterJSX,
		beforeJSX: () => beforeJSX,
		insteadJSX: () => insteadJSX
	});
	function afterJSX(e, t) {
		var n = Rr.get(e);
		n || Rr.set(e, n = {});
		var r = n.after ??= /* @__PURE__ */ new Set();
		return r.add(t), function() {
			var n = r.delete(t);
			return n && attemptCleanup(e), n;
		};
	}
	function beforeJSX(e, t) {
		var n = Rr.get(e);
		n || Rr.set(e, n = {});
		var r = n.before ??= /* @__PURE__ */ new Set();
		return r.add(t), function() {
			var n = r.delete(t);
			return n && attemptCleanup(e), n;
		};
	}
	function insteadJSX(e, t) {
		var n = Rr.get(e);
		n || Rr.set(e, n = {});
		var r = n.instead ??= /* @__PURE__ */ new Set();
		return r.add(t), function() {
			var n = r.delete(t);
			return n && attemptCleanup(e), n;
		};
	}
	function attemptCleanup(e) {
		var t = Rr.get(e);
		t.before?.size || t.after?.size || t.instead?.size || Rr.delete(e);
	}
	var Eo = s((() => {
		zr();
	})), Do, Oo = s((() => {
		Dn(), Eo(), Fi(), Uc(), Do = spreadDescriptors(hn, {
			jsxRuntime: To,
			native: Pi
		});
	})), ko = /* @__PURE__ */ l({
		bitSetAdd: () => Mo,
		bitSetCapacity: () => jo,
		bitSetGrow: () => Fo,
		bitSetHas: () => No,
		bitSetRemove: () => Po,
		createBitSet: () => Ao
	}), Ao, jo, Mo, No, Po, Fo, Io = s((() => {
		Ao = function createBitSet(e) {
			return new Uint32Array(Math.ceil(e / 32));
		}, jo = function bitSetCapacity(e) {
			return e.byteLength * 8;
		}, Mo = function bitSetAdd(e, t) {
			e[t >> 5] |= 1 << (t & 31);
		}, No = function bitSetHas(e, t) {
			return t >= jo(e) ? !1 : !!(e[t >> 5] & 1 << (t & 31));
		}, Po = function bitSetRemove(e, t) {
			e[t >> 5] &= ~(1 << (t & 31));
		}, Fo = function bitSetGrow(e, t) {
			var n = Math.max(Math.ceil(t / 32) + 1, e.length * 2), r = new Uint32Array(n);
			return r.set(e), r;
		};
	})), Lo = /* @__PURE__ */ l({
		LazyModule: () => Ro,
		lazyModule: () => lazyModule,
		lazyModules: () => lazyModules
	});
	function _class_call_check$1(e, t) {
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
	function _define_property$1(e, t, n) {
		return t in e ? Object.defineProperty(e, t, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[t] = n, e;
	}
	function lazyModule(e) {
		return new Ro(DEBUG_trackPending(e.key, function(t) {
			var [n, r] = lookupModule(e.scope(S.Initialized));
			if (r !== void 0) return t(n), b;
			var i = waitForModules(e, function(e) {
				i(), t(e);
			}, { cached: !0 });
			return i;
		}), !1, e.key);
	}
	function lazyModules(e) {
		return new Ro(DEBUG_trackPending(e.key, function(t) {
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
	var Ro, zo = s((() => {
		E(), T(), rn(), x(), m(), n(_class_call_check$1, "_class_call_check"), n(_define_property$1, "_define_property"), Ro = /*#__PURE__*/ function() {
			"use strict";
			function LazyModule(e, t, n) {
				var r = this;
				_class_call_check$1(this, LazyModule), _define_property$1(this, "every", void 0), _define_property$1(this, "name", void 0), _define_property$1(this, "source", void 0), _define_property$1(this, "values", /* @__PURE__ */ new Set()), _define_property$1(this, "appliers", /* @__PURE__ */ new Set()), _define_property$1(this, "stop", void 0), _define_property$1(this, "emit", function(e) {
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
	})), Bo = /* @__PURE__ */ l({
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
	var Vo = s((() => {})), Ho = /* @__PURE__ */ l({ ImportTrackerModuleId: () => D }), Uo = s((() => {
		Xn();
	})), Wo = /* @__PURE__ */ l({
		Tokens: () => M,
		TokensModuleId: () => Go
	}), M, Go, Ko = s((() => {
		E(), T(), [M, Go] = lookupModule(w("RawColor"));
	})), qo = /* @__PURE__ */ l({
		lookupGeneratedIconComponent: () => lookupGeneratedIconComponent,
		withGeneratedIconComponent: () => Xo
	});
	function depsFilterFor(e) {
		var t = e.join(","), n = Yo[t];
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
		return Yo[t] = C(Jo([
			Go,
			s,
			null,
			...c,
			D
		]));
	}
	function lookupGeneratedIconComponent(...e) {
		for (var t of e) if (!getAssetByName(t)) return;
		var [n] = lookupModule(Xo(...e));
		return n?.[e[0]];
	}
	var Jo, Yo, Xo, Zo = s((() => {
		ca(), Uo(), Ko(), E(), T(), Xe(), Ze(), {last: Jo} = C, Yo = {}, Xo = createFilterGenerator(function(e, t, n, r) {
			return r && isModuleExportBad(n) ? !1 : depsFilterFor(e)?.(t, n, r) ?? !1;
		}, function(e) {
			return `huecord.utils.discord.generatedIconComponent(${e.join(",")})`;
		}, S.Uninitialized | S.Initialized);
	})), Qo, UtilsDiscord, $o, es = s((() => {
		Io(), x(), m(), zo(), yi(), Vo(), Lt(), Ai(), Ei(), Uc(), UtilsDiscord = () => Qo ??= (Zo(), f(qo)), $o = defineLazyProperties({
			bitset: ko,
			callback: _e,
			error: p,
			modules: { lazy: Lo },
			object: vi,
			promise: Bo,
			proxy: Pt,
			tree: Ti,
			react: Di
		}, { discord: function discord() {
			return guardIndexInitialized("utils.discord"), UtilsDiscord();
		} });
	})), N = /* @__PURE__ */ c(((e, t) => {
		Dn(), t.exports = xn;
	})), ts, P, ns = s((() => {
		ts = j(), P = ts.StyleSheet.create({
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
	})), rs = /* @__PURE__ */ l({
		Design: () => F,
		FormRadio: () => ds,
		FormSwitch: () => us
	}), is, as, os, ss, cs, ls, F, us, ds, I = s((() => {
		E(), T(), Dn(), Lt(), Uo(), Ko(), {atLeast: is, last: as, partial: os, relative: ss, ordered: cs} = C, ls = 128, F = proxify(function() {
			var [e] = lookupModule(w("TableRow", "Button").and(C(is(ls, [
				[D],
				as([D]),
				as([D]),
				[D],
				D
			]))).keyAs("huecord.discord.design.Design"));
			if (e) return F = e;
		}, { hint: {} }), us = proxify(function() {
			var [e] = lookupModule(jt("FormSwitch").and(C(os([
				null,
				gn,
				_n,
				vn
			])).and(C(cs([
				Go,
				cs([ss(1), D]),
				[D],
				D
			])))).keyAs("huecord.discord.design.FormSwitch"));
			if (e) return us = e.FormSwitch;
		}), ds = proxify(function() {
			var [e] = lookupModule(jt("FormRadio").and(st(C(as([D])), C(cs([
				gn,
				vn,
				Go
			])))).keyAs("huecord.discord.design.FormRadio"));
			if (e) return ds = e.FormRadio;
		});
	}));
	//#endregion
	//#region lib/components/src/Checkbox.tsx
	function Checkbox({ disabled: e, ...t }) {
		return /*#__PURE__*/ (0, fs.jsx)(ps.View, {
			style: e && P.disabled,
			accessibilityRole: "checkbox",
			"aria-checked": t.checked,
			...t,
			children: /*#__PURE__*/ (0, fs.jsx)(ps.View, {
				style: P.passthrough,
				"aria-hidden": !0,
				children: /*#__PURE__*/ (0, fs.jsx)(ms, { ...t })
			})
		});
	}
	var fs, ps, ms, hs = s((() => {
		fs = N(), ns(), I(), ps = j(), {Checkbox: ms} = F;
	}));
	//#endregion
	//#region lib/components/src/FormSwitch.tsx
	function FormSwitch(e) {
		return /*#__PURE__*/ (0, gs.jsx)(_s.View, {
			style: e.disabled && P.disabled,
			children: /*#__PURE__*/ (0, gs.jsx)(us, { ...e })
		});
	}
	var gs, _s, vs = s((() => {
		gs = N(), I(), _s = j(), ns();
	}));
	//#endregion
	//#region lib/components/src/Page.tsx
	function Page({ inset: e = !0, style: t, ...n }) {
		var { bottom: r } = Pa.useSafeAreaInsets();
		return /*#__PURE__*/ (0, ys.jsx)(F.Stack, {
			spacing: 24,
			...n,
			style: [
				P.grow,
				P.pagePadding,
				e && { paddingBottom: 24 + r },
				t
			],
			children: n.children
		});
	}
	var ys, bs = s((() => {
		ys = N(), I(), Fa(), ns();
	}));
	//#endregion
	//#region lib/components/src/SearchInput.tsx
	function SearchInput(e) {
		return /*#__PURE__*/ (0, xs.jsx)(F.TextInput, {
			leadingIcon: Ss,
			placeholder: "Pesquisar",
			returnKeyType: "search",
			size: "md",
			...e
		});
	}
	var xs, Ss, Cs = s((() => {
		xs = N(), I(), Zo(), Ss = lookupGeneratedIconComponent("MagnifyingGlassIcon");
	}));
	//#endregion
	//#region lib/components/src/SheetHeader.tsx
	function SheetHeader({ title: e, action: t, aligned: n = "left" }) {
		var r = n === "right";
		return /*#__PURE__*/ (0, ws.jsxs)(F.Stack, {
			direction: "horizontal",
			justify: "space-between",
			align: "center",
			style: [Es.header, r && Es.reverse],
			children: [/*#__PURE__*/ (0, ws.jsx)(F.Text, {
				variant: "redesign/heading-18/semibold",
				color: "mobile-text-heading-primary",
				accessibilityRole: "header",
				style: [Es.title, r && Es.titleRight],
				children: e
			}), t]
		});
	}
	var ws, Ts, Es, Ds = s((() => {
		ws = N(), I(), Ts = j(), Es = Ts.StyleSheet.create({
			header: { paddingHorizontal: 16 },
			reverse: { flexDirection: "row-reverse" },
			title: { flexShrink: 1 },
			titleRight: { textAlign: "right" }
		});
	}));
	//#endregion
	//#region lib/components/src/TableRowAssetIcon.tsx
	function TableRowAssetIcon(e) {
		return /*#__PURE__*/ (0, Os.jsx)(F.TableRow.Icon, {
			source: e.name ? getAssetIdByName(e.name) : e.id,
			...e
		});
	}
	var Os, L = s((() => {
		Os = N(), ca(), I();
	})), ks = /* @__PURE__ */ l({
		Checkbox: () => Checkbox,
		FormSwitch: () => FormSwitch,
		Page: () => Page,
		SearchInput: () => SearchInput,
		SheetHeader: () => SheetHeader,
		TableRowAssetIcon: () => TableRowAssetIcon
	}), As = s((() => {
		hs(), vs(), bs(), Cs(), Ds(), L();
	})), js = /* @__PURE__ */ l({
		ActionSheetActionCreators: () => Is,
		ActionSheetActionCreatorsModuleId: () => Fs,
		AlertActionCreators: () => R,
		AlertActionCreatorsModuleId: () => Ls,
		ToastActionCreators: () => zs,
		ToastActionCreatorsModuleId: () => Rs
	}), Ms, Ns, Ps, Fs, Is, Ls, R, Rs, zs, Bs = s((() => {
		E(), T(), Xe(), Dn(), Lt(), ir(), Uo(), {atMost: Ms, relative: Ns, ordered: Ps} = C, Is = proxify(function() {
			var [e, t] = lookupModule(w("hideActionSheet", "openLazy").and(ft(C(Ps([
				gn,
				Ns.withDependencies(Ps([nr, D]), 1),
				vn,
				Ns(2),
				Ns(3),
				nr,
				D
			])), C(Ps([
				gn,
				vn,
				Ns.withDependencies(Ps([
					Ns(2, !0),
					Ns(3, !0),
					D
				]), 1),
				Ns(2)
			])).and(C(Ps([nr, D]))))).keyAs("huecord.discord.actions.ActionSheetActionCreators"));
			if (e) return Fs = t, e;
		}, { hint: {} }), R = proxify(function() {
			var [e, t] = lookupModule(w("openAlert").and(C([
				null,
				null,
				[_n, D],
				Ns(1),
				Ns(3),
				D
			])).keyAs("huecord.discord.actions.AlertActionCreators"));
			if (e) return Ls = t, e;
		}, { hint: {} }), zs = proxify(function() {
			for (var [e, t] of lookupModules(w("open", "close").and(ft(C(Ms(3, Ps([Ns.withDependencies([D, Ns(1)], 1), D]))), C(Ps([
				Ns.withDependencies([D, Ns(1)], 1),
				[Ns(1), D],
				nr,
				D
			])))).keyAs("huecord.discord.actions.ToastActionCreators"))) if (getModuleDependencies(t)[0] !== D || e.open.length === 1) return Rs = t, e;
		}, { hint: {} });
	})), Vs = /* @__PURE__ */ l({
		Constants: () => Ws,
		ConstantsModuleId: () => Gs
	}), Hs, Us, Ws, Gs, Ks = s((() => {
		E(), T(), {partial: Hs, relative: Us} = C, [Ws, Gs] = lookupModule(w("ME").and(C(Hs([null, Us.withDependencies(Hs([Us(2, !0)]), 1)]))).keyAs("huecord.discord.common.Constants"));
	})), qs = /* @__PURE__ */ l({
		Logger: () => Js,
		LoggerModuleId: () => Ys
	}), Js, Ys, Xs = s((() => {
		E(), T(), [Js, Ys] = lookupModule(Mt("Logger"));
	}));
	//#endregion
	//#region lib/discord/src/flux/dispatcher.ts
	function onAnyFluxEventDispatched(e) {
		return ar.add(e), function() {
			ar.delete(e);
		};
	}
	function onFluxEventDispatched(e, t) {
		var n = or.get(e);
		return n || or.set(e, n = /* @__PURE__ */ new Set()), n.add(t), function() {
			n.delete(t);
		};
	}
	var Zs = s((() => {
		cr();
	}));
	//#endregion
	//#region lib/discord/src/flux/stores.ts
	function getStore(e, t) {
		var n = Qs[e];
		return n ? (t(n), b) : waitForModules(ac(e), t, { cached: !0 });
	}
	var Qs, $s, ec, tc, nc, rc, ic, ac, oc = s((() => {
		ir(), Uo(), E(), T(), Xe(), x(), Te(), Bt(), Ze(), Qs = {}, $s = new Proxy(Qs, {
			ownKeys: function ownKeys(e) {
				return Reflect.ownKeys(e);
			},
			get: function get(e, t) {
				return e[t] ?? lookupModule(ac(t))[0];
			}
		}), {last: ec, unordered: tc, ordered: nc} = C, rc = C(ec([D])).and(ft(C(tc([nr])), C(tc([nc([nr, D])])))), ic = createFilterGenerator(function(e, t, n, r) {
			return r ? !isModuleExportBad(n) && !!n._dispatchToken : rc(t, void 0, !1);
		}, function() {
			return "huecord.discord.store";
		}, S.Uninitialized | S.Initialized), ac = createFilterGenerator(function([e], t, n) {
			if (isModuleExportBad(n)) return !1;
			var r = n.getName;
			return typeof r == "function" && r.length === 0 && n.getName() === e;
		}, function([e]) {
			return `huecord.discord.storeName(${e})`;
		}, S.Initialized | S.Uninitialized), waitForModules(ic(), function(e, t) {
			var n = e.getName();
			cacheFilterResultForId(ac.keyFor([n]), t, Rt.Default), $s[n] = e;
		});
	})), sc = /* @__PURE__ */ l({
		Stores: () => $s,
		getStore: () => getStore,
		onAnyFluxEventDispatched: () => onAnyFluxEventDispatched,
		onFluxEventDispatched: () => onFluxEventDispatched,
		withStore: () => ic,
		withStoreName: () => ac
	}), cc = s((() => {
		Zs(), oc();
	})), lc = /* @__PURE__ */ l({ RootNavigationRef: () => fc }), uc, dc, fc, pc = s((() => {
		E(), T(), Lt(), Uo(), {partial: uc, relative: dc} = C, fc = proxify(function() {
			var [e] = lookupModule(w("getRootNavigationRef").and(C([uc([dc.withDependencies([], 1), dc.withDependencies(uc([dc(1), dc(2)]), 2)]), D])).keyAs("huecord.discord.modules.mainTabsV2.RootNavigationRef"));
			if (e) return fc = e;
		}, { hint: {} });
	})), mc = /* @__PURE__ */ l({ AppStartPerformance: () => fr }), hc = s((() => {
		pr();
	})), gc = /* @__PURE__ */ l({ TypedEventEmitter: () => _c }), _c, vc = s((() => {
		E(), T(), Lt(), Xn(), _c = proxify(function() {
			var [e] = lookupModule(Mt("TypedEventEmitter").and(C([[], D])).keyAs("huecord.discord.common.utils.TypedEventEmitter"));
			if (e) return _c = e;
		});
	})), yc = /* @__PURE__ */ l({ SettingListRenderer: () => Cc }), bc, xc, Sc, Cc, wc = s((() => {
		E(), T(), Dn(), Lt(), Xn(), {partial: bc, relative: xc, last: Sc} = C, Cc = proxify(function() {
			var [e] = lookupModule(w("SettingsList").and(C(bc([
				gn,
				_n,
				xc(1)
			])).and(C(Sc([D])))).keyAs("huecord.discord.modules.settings.renderer.SettingListRenderer"));
			if (e) return Cc = e;
		}, { hint: {} });
	})), Tc = /* @__PURE__ */ l({ discord: () => Lc }), Ec, DiscordActions, Dc, DiscordCommonConstants, Oc, DiscordCommonFlux, kc, DiscordCommonLogger, Ac, DiscordCommonTokens, jc, DiscordDesign, Mc, DiscordFlux, Nc, DiscordModulesMainTabsV2, Pc, DiscordNative, Fc, DiscordUtilsFinders, Ic, DiscordUtilsMetroSubscriptions, Lc, Rc = s((() => {
		yi(), Lt(), Uc(), DiscordActions = () => Ec ??= (Bs(), f(js)), DiscordCommonConstants = () => Dc ??= (Ks(), f(Vs)), DiscordCommonFlux = () => Oc ??= (ir(), f(Qn)), DiscordCommonLogger = () => kc ??= (Xs(), f(qs)), DiscordCommonTokens = () => Ac ??= (Ko(), f(Wo)), DiscordDesign = () => jc ??= (I(), f(rs)), DiscordFlux = () => Mc ??= (cc(), f(sc)), DiscordModulesMainTabsV2 = () => Nc ??= (pc(), f(lc)), DiscordNative = () => Pc ??= (ra(), f(Xi)), DiscordUtilsFinders = () => Fc ??= (_r(), f(gr)), DiscordUtilsMetroSubscriptions = () => Ic ??= (hr(), f(mr)), Lc = defineLazyProperties({
			common: defineLazyProperties({
				appStartPerformance: (hc(), f(mc)),
				importTracker: (Uo(), f(Ho)),
				utils: (vc(), f(gc))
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
						...(Yi(), f(Ji)),
						renderer: (wc(), f(yc))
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
	var zc, Components, Bc, Vc, Hc, Uc = s((() => {
		ca(), Xe(), rn(), yi(), vo(), So(), wo(), Oo(), es(), Components = () => zc ??= (As(), f(ks)), Vc = /* @__PURE__ */ n(() => Bc ??= (Rc(), f(Tc)), "Discord"), Hc = defineLazyProperties({
			modules: xo,
			patcher: nn,
			plugins: Co,
			react: Do,
			assets: ia,
			externals: _o,
			utils: $o
		}, {
			components: function components() {
				return guardIndexInitialized("Components"), Components();
			},
			discord: function discord() {
				return Vc().discord;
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
		if (!Wc.has(t)) for (var r of Wc) {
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
	var Wc, Gc, Kc, qc, Jc = s((() => {
		V(), Wc = /* @__PURE__ */ new Set(), Gc = /* @__PURE__ */ new WeakMap(), Kc = /* @__PURE__ */ new WeakMap(), qc = /* @__PURE__ */ new WeakMap();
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
		for (var e of $c) isPluginStartable(e) && resolvePluginGraph(e);
		var t = [];
		for (var n of Xc) Wc.has(n) ? t.push(n) : Qc.unshift(n);
		for (var r of t) Qc.unshift(r);
		var i = new Set(Qc);
		for (var a of Yc) orderAfterDependencies(a, i);
		$c.clear(), Xc.clear(), Yc.clear(), Zc.clear();
	}
	function orderAfterDependencies(e, t) {
		if (!(t.has(e) || Zc.has(e))) {
			Zc.add(e);
			for (var n of getPluginDependencies(e, !1)) orderAfterDependencies(n, t);
			t.add(e), Qc.push(e);
		}
	}
	function resolvePluginGraph(e) {
		if (hasGraphableDependencies(e)) {
			Yc.add(e);
			for (var t of getPluginDependencies(e, !1)) hasGraphableDependencies(t) && Yc.delete(t);
		} else Xc.add(e);
	}
	var Yc, Xc, Zc, Qc, $c, el = s((() => {
		V(), Jc(), ei(), Yc = /* @__PURE__ */ new Set(), Xc = /* @__PURE__ */ new Set(), Zc = /* @__PURE__ */ new Set(), Qc = [], $c = /* @__PURE__ */ new Set();
	})), z, tl = s((() => {
		vc(), z = new _c(), z.emitter.setMaxListeners(100);
	}));
	//#endregion
	//#region lib/plugins/src/_internal/store.ts
	function hydrateSlots(e, t, n) {
		nl.setState({
			slots: e,
			activeSlot: t,
			bootSlot: n
		});
	}
	function addPlugin(e, t) {
		nl.setState(function(n) {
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
		nl.setState(function(t) {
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
		return resolveFlags(nl.getState(), e, t);
	}
	function getDefaultFlags(e) {
		return nl.getState().defaultFlags[e] ?? 0;
	}
	function getBootFlags(e) {
		var t = nl.getState();
		return resolveFlags(t, t.bootSlot, e);
	}
	function setFlags(e, t, n) {
		return nl.getState().slots[e]?.[t] !== n && (nl.setState(function(r) {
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
		return nl.getState().status[e] ?? 0;
	}
	function setStatus(e, t) {
		nl.setState(function(n) {
			return { status: {
				...n.status,
				[e]: t
			} };
		});
	}
	var nl, rl = s((() => {
		Xa(), nl = Ya(function() {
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
		return !!(getFlags(ll, e.manifest.id) & il.Enabled);
	}
	function isPluginRequiredByUserInActiveSlot(e) {
		return !!(getFlags(ll, e.manifest.id) & il.RequiredByUser);
	}
	function isPluginEnabledByDefault(e) {
		return !!(getDefaultFlags(e.manifest.id) & il.Enabled);
	}
	function pluginStateToFlags(e) {
		return (e.enabled ? il.Enabled : 0) | (e.pendingReload ? il.PendingReload : 0) | (e.startedLate ? il.StartedLate : 0) | (e.requiredByUser ? il.RequiredByUser : 0);
	}
	function flagsToPluginState(e) {
		return {
			enabled: !!(e & il.Enabled),
			pendingReload: !!(e & il.PendingReload),
			startedLate: !!(e & il.StartedLate),
			requiredByUser: !!(e & il.RequiredByUser)
		};
	}
	function applyFlagsFromNative(e, t) {
		var n = B.get(e);
		n && adoptSlotFlags(ul, e, getInternalPluginMeta(n).flags & ~al | t);
	}
	function adoptSlotFlags(e, t, n) {
		var r = B.get(t);
		r && setFlags(e, t, n) && z.emit("stateUpdate", r);
	}
	function addPluginFlags(e, t) {
		var { id: n } = e.manifest, r = getInternalPluginMeta(e).flags, i = r | t;
		if (i !== r) {
			if ((i & al) === (r & al)) {
				adoptSlotFlags(ul, n, i);
				return;
			}
			var a = callPluginSystemMethodSync(ol, [
				ul,
				n,
				flagsToPluginState(i)
			]);
			adoptSlotFlags(ul, n, i & ~al | pluginStateToFlags(a));
		}
	}
	function adoptPluginFlags(e, t) {
		var { id: n } = e.manifest;
		adoptSlotFlags(ul, n, getInternalPluginMeta(e).flags | t);
	}
	async function writePluginEnabledState(e, t, n) {
		await callPluginSystemMethod("huecord.plugins.setEnabled", [
			e.manifest.id,
			t,
			n
		]);
	}
	async function deleteStorageForPlugin(e) {
		var t = hi(e.manifest.id);
		await exists(t) && await rm(t);
	}
	function setActiveSlot(e, t) {
		callPluginSystemMethodSync("huecord.plugins.states.setActiveSlot", [e, t]);
	}
	function requestNextBootDefaultsOnly() {
		setActiveSlot(ci, !0);
	}
	var il, al, ol, sl, cl, ll, ul, dl, fl, pl, ml = s((() => {
		for (var e in ie(), Gr(), _i(), pi(), tl(), ai(), _l(), rl(), il = k, al = il.Enabled | il.RequiredByUser | il.PendingReload | il.StartedLate, ol = "huecord.plugins.states.update", sl = callPluginSystemMethodSync("huecord.plugins.states.getSlots", []), cl = callPluginSystemMethodSync("huecord.plugins.states.read", []), ll = sl.active, ul = sl.oneShot ?? sl.active, dl = ul === ci, fl = {}, cl) {
			for (var t in pl = {}, cl[e]) pl[t] = pluginStateToFlags(cl[e][t]);
			fl[e] = pl;
		}
		fl[ll] ??= {}, fl[ul] ??= {}, hydrateSlots(fl, ll, ul), registerJSMethod(ol, function(e, t, n) {
			var r = pluginStateToFlags(n);
			e === ul ? applyFlagsFromNative(t, r) : adoptSlotFlags(e, t, r);
		}), registerJSMethod("huecord.plugins.events.pluginErrored", function(e, t) {
			var n = B.get(e);
			n && (getInternalPluginMeta(n).nativeErrors = Object.freeze(t), z.emit("metadataUpdate", n));
		});
	}));
	//#endregion
	//#region lib/plugins/src/_internal/lifecycles.ts
	async function handlePluginError(e, t, n) {
		t.errors.push(e), nativeLoggingHook(`\u001b[31mPlugin "${t.manifest.id}" encountered an error: ${isPluginSystemErrorPayload(e) ? formatPluginSystemErrorPayload(e) : getErrorStack(e)}\u001b[0m`, 2), t.api?.logger?.error("Plugin encountered an error", e);
		var r = getInternalPluginMeta(t);
		n && !isPluginEssential(r) && (addPluginFlags(t, k.Failed), r.status ? r.status & O.Stopping || await stopPlugin(t).catch(function() {}) : await callPluginSystemMethod("huecord.plugins.stop", [t.manifest.id]).catch(function() {}));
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
		return t.apiLevel >= di.PreInit ? !0 : resolvePluginOptions(e, t) ? (e.errors = [], e.api = {
			cleanup: function cleanup(...e) {
				t.cleanups.push(...e);
			},
			plugin: e,
			unscoped: Hc,
			decorate: function decorate(t) {
				addPluginApiDecorator(Gc, e, t);
			}
		}, decoratePluginApi(Gc, e, t), t.apiLevel = di.PreInit, !0) : !1;
	}
	function tryPreparePluginInit(e) {
		var t = getInternalPluginMeta(e);
		if (!(t.apiLevel >= di.Init)) {
			var n = e.api;
			n.decorate = function(t) {
				addPluginApiDecorator(Kc, e, t);
			}, decoratePluginApi(Kc, e, t), t.apiLevel = di.Init;
		}
	}
	function tryPreparePluginStart(e) {
		var t = getInternalPluginMeta(e);
		if (!(t.apiLevel >= di.Start)) {
			var n = e.api;
			n.decorate = function(t) {
				addPluginApiDecorator(qc, e, t);
			}, decoratePluginApi(qc, e, t), t.apiLevel = di.Start;
		}
	}
	async function disablePluginInActiveSlot(e) {
		if (!isPluginEnabledInActiveSlot(e)) throw Error(`O plugin "${e.manifest.id}" não está ativado`);
		var t = getInternalPluginMeta(e);
		if (isPluginEssential(t)) throw Error(`O plugin "${e.manifest.id}" é essencial e não pode ser desativado`);
		await Promise.all(getPluginDependents(e).map(function(e) {
			if (isPluginEnabledInActiveSlot(e)) return disablePluginInActiveSlot(e);
		})), t.status && !(t.status & O.Stopping) && await stopPlugin(e), await writePluginEnabledState(e, !1, !1), adoptSlotFlags(ul, e.manifest.id, t.flags & ~k.Enabled);
	}
	async function enablePluginInActiveSlot(e, t) {
		if (isPluginEnabledInActiveSlot(e)) throw Error(`O plugin "${e.manifest.id}" já está ativado`);
		await Promise.all(getPluginDependencies(e).map(function(e) {
			if (!isPluginEnabledInActiveSlot(e)) return enablePluginInActiveSlot(e, !1);
		})), await writePluginEnabledState(e, !0, t), adoptPluginFlags(e, k.Enabled);
		var { flags: n } = getInternalPluginMeta(e);
		n & k.Failed && adoptSlotFlags(ul, e.manifest.id, n & ~k.Failed);
	}
	async function runPluginLate(e) {
		if (dl) throw Error(`Não é possível iniciar o plugin "${e.manifest.id}" enquanto só os plugins padrão estão em uso. Recarregue para aplicar as alterações.`);
		if (requirePluginStartableState(e), getInternalPluginMeta(e).status & O.Started) throw Error(`O plugin "${e.manifest.id}" já foi iniciado`);
		Qc.length = 0, $c.add(e), computePendingNodes();
		for (var t of Qc.filter(isPluginStopped)) adoptPluginFlags(t, k.StartedLate), await callPluginSystemMethod("huecord.plugins.restart", [t.manifest.id]), getInternalPluginMeta(t).nativeErrors = Object.freeze([]), z.emit("metadataUpdate", t), await preInitPlugin(t), await initPlugin(t), await startPlugin(t), isPluginFailed(t) || z.emit("liveChange", t);
	}
	async function preInitPlugin(e) {
		requirePluginStartableState(e);
		var { manifest: { id: t } } = e, n = getInternalPluginMeta(e);
		if (n.status & (O.PreIniting | O.PreInited)) throw Error(`Plugin preInit lifecycle for "${t}" is already running`);
		if (!tryPreparePluginPreInit(e)) {
			isPluginFailed(e) || (n.preInitDeferred = !0);
			return;
		}
		var { lifecycles: r } = e, { promises: i, handleError: a } = getInternalPluginMeta(e), o = !1;
		try {
			if (!r.preInit) return;
			n.status |= O.PreIniting;
			try {
				var s = r.preInit.apply(e, [e.api]);
				i.push(s), await s;
			} catch (e) {
				o = !0, await a(e);
			} finally {
				n.status &= ~O.PreIniting;
			}
		} finally {
			o || (n.status |= O.PreInited);
		}
	}
	async function initPlugin(e) {
		requirePluginStartableState(e);
		var { manifest: { id: t } } = e, n = getInternalPluginMeta(e);
		if (n.status & (O.Initing | O.Inited)) throw Error(`Plugin init lifecycle for "${t}" is already running`);
		if (!(n.preInitDeferred && (n.preInitDeferred = !1, await preInitPlugin(e), isPluginFailed(e))) && tryPreparePluginPreInit(e)) {
			tryPreparePluginInit(e);
			var { lifecycles: r } = e, { promises: i, handleError: a } = n, o = !1;
			try {
				if (!r.init) return;
				n.status |= O.Initing;
				try {
					var s = r.init.apply(e, [e.api]);
					i.push(s), await s;
				} catch (e) {
					o = !0, await a(e);
				} finally {
					n.status &= ~O.Initing;
				}
			} finally {
				o || (n.status |= O.Inited);
			}
		}
	}
	async function startPlugin(e) {
		requirePluginStartableState(e);
		var { manifest: { id: t } } = e, n = getInternalPluginMeta(e);
		if (n.status & (O.Starting | O.Started)) throw Error(`Plugin start lifecycle for "${t}" is already running`);
		if (tryPreparePluginPreInit(e)) {
			tryPreparePluginInit(e), tryPreparePluginStart(e);
			var { lifecycles: r } = e, { promises: i, handleError: a } = getInternalPluginMeta(e), o = !1;
			try {
				if (!r.start) return;
				n.status |= O.Starting;
				try {
					var s = r.start.apply(e, [e.api]);
					i.push(s), await s;
				} catch (e) {
					o = !0, await a(e);
				} finally {
					n.status &= ~O.Starting;
				}
			} finally {
				o || (n.status |= O.Started);
			}
		}
	}
	async function stopPlugin(e, t = !0) {
		var { manifest: { id: n } } = e, r = getInternalPluginMeta(e);
		if (isPluginStopped(e)) throw Error(`O plugin "${n}" não está rodando`);
		if (isPluginEssential(r)) throw Error(`O plugin "${n}" é essencial e não pode ser parado`);
		if (r.status & O.Stopping) throw Error(`O plugin "${n}" já está sendo parado`);
		var { lifecycles: i } = e, { promises: a, handleError: o } = r;
		r.status & (O.PreIniting | O.Initing | O.Starting) && await Promise.race([!isPluginErrored(e) && Promise.all(a), sleepReject(ui, "O plugin demorou demais para responder e foi parado à força")]).catch(function(t) {
			return addPluginFlags(e, k.PendingReload), o(t);
		}), await Promise.all(getLinkedDependents(e).map(function(e) {
			return stopPlugin(e);
		})), r.status |= O.Stopping;
		try {
			i.stop && await Promise.race([i.stop.apply(e, [e.api]), sleepReject(ui, "O plugin demorou demais para parar e foi parado à força")]);
		} catch (e) {
			await o(e);
		} finally {
			await cleanupPlugin(e), e.api = void 0, r.apiLevel = di.None, r.promises.length = 0, r.cleanups.length = 0, r.linkedDependencies.clear(), r.status = 0;
		}
		isPluginFailed(e) || z.emit("liveChange", e), t && await callPluginSystemMethod("huecord.plugins.stop", [n]);
	}
	async function cleanupPlugin(e) {
		var t = getInternalPluginMeta(e);
		async function handleStopError(n) {
			return addPluginFlags(e, k.PendingReload), t.handleError(n);
		}
		var n = [];
		for (var r of t.cleanups) try {
			n.push(r());
		} catch (e) {
			await handleStopError(e);
		}
		await Promise.all(n);
	}
	var hl = s((() => {
		ie(), m(), Vo(), Uc(), pi(), Jc(), bl(), el(), tl(), ii(), ai(), yl(), _l(), ml(), registerJSMethod("huecord.plugins.stopping", async function(e) {
			var t = B.get(e);
			t && !isPluginStopped(t) && await stopPlugin(t, !1);
		});
	}));
	//#endregion
	//#region lib/plugins/src/_internal/registry.ts
	function registerPlugin(e, t, n) {
		return register$1(e, t, n, 0);
	}
	function registerInternalPlugin(e, t, n = defaultFlagsOf(e), r = internalFlagsOf(e)) {
		return register$1(completeInternalManifest(e, li), t, n, r);
	}
	function defaultFlagsOf(e) {
		return isEnabledByDefault(e) ? k.Enabled : 0;
	}
	function internalFlagsOf(e) {
		return fi.Internal | (e.essential ? fi.Essential : 0) | (e.api ? fi.API : 0);
	}
	function registerInternalManifest(e) {
		var t = defaultFlagsOf(e), n = internalFlagsOf(e), r = completeInternalManifest(e, li), { id: i } = r;
		if (B.has(i)) throw Error(`Plugin with ID "${i}" already registered`);
		return create(r, void 0, t, n, !1);
	}
	function register$1(e, t, n, r) {
		var i = B.get(e.id);
		if (i) {
			var a = getInternalPluginMeta(i);
			if (r & fi.Internal && !isPluginInternal(a)) return e.id;
			if (a.attached) throw Error(`Plugin "${e.id}" already attached`);
			if (!(r & fi.Internal)) throw Error(`Plugin "${e.id}" is already registered as an internal plugin`);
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
				addPluginFlags(c, k.PendingReload);
			},
			api: void 0
		}, l = {
			attached: i,
			cleanups: [],
			nativeErrors: Object.freeze([]),
			promises: [],
			iflags: r,
			apiLevel: di.None,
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
				setStatus(s, e), z.emit("statusUpdate", c);
			},
			get flags() {
				return getBootFlags(s);
			}
		};
		return gl.set(c, l), B.set(s, c), i && index(c, l), s;
	}
	function index(e, t) {
		t.iflags & fi.API ? (Xc.add(e), Wc.add(e)) : isPluginEnabled(e) && $c.add(e), z.emit("register", e, t.options);
	}
	function unregisterPlugin(e, t = !1) {
		$c.delete(e), Xc.delete(e), Wc.delete(e), B.delete(e.manifest.id), t || removePlugin(e.manifest.id), z.emit("unregister", e);
	}
	function getInternalPluginMeta(e) {
		var t = gl.get(e);
		if (!t) throw Error(`Plugin "${e.manifest.id}" has no internal metadata, is it registered?`);
		return t;
	}
	var B, gl, _l = s((() => {
		pi(), Jc(), el(), tl(), hl(), ei(), yl(), ml(), rl(), B = /* @__PURE__ */ new Map(), gl = /* @__PURE__ */ new WeakMap(), n(register$1, "register");
	}));
	//#endregion
	//#region lib/plugins/src/_internal/predicates.ts
	function isPluginEnabled(e) {
		return !!(getInternalPluginMeta(e).flags & vl.Enabled);
	}
	function isPluginStartedLate(e) {
		return !!(getInternalPluginMeta(e).flags & vl.StartedLate);
	}
	function isPluginEssential({ iflags: e }) {
		return !!(e & fi.Essential);
	}
	function isPluginInternal({ iflags: e }) {
		return !!(e & fi.Internal);
	}
	function hasPluginStub({ hasStub: e }) {
		return !!e;
	}
	function isPluginErrored(e) {
		return e.errors.length > 0 || getInternalPluginMeta(e).nativeErrors.length > 0;
	}
	function isPluginStarted(e) {
		return !!(getInternalPluginMeta(e).status & O.Started);
	}
	function isPluginStopped(e) {
		return getInternalPluginMeta(e).status === 0;
	}
	function isPluginPendingReload(e) {
		return !!(getInternalPluginMeta(e).flags & vl.PendingReload);
	}
	function isPluginPendingUpdate(e) {
		return !!(getInternalPluginMeta(e).flags & vl.PendingUpdate);
	}
	function isPluginFailed(e) {
		return !!(getInternalPluginMeta(e).flags & vl.Failed);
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
	var vl, yl = s((() => {
		pi(), _l(), vl = k;
	}));
	//#endregion
	//#region lib/plugins/src/_internal/dependencies.ts
	function getPluginDependencies(e, t = !0) {
		var { dependencies: n, id: r } = e.manifest, i = [], { unsatisfiedOptionalDependencies: a } = getInternalPluginMeta(e);
		if (n) for (var [o, s] of Object.entries(n)) {
			var c = B.get(o);
			if (c) (!s.optional || isPluginEnabledInActiveSlot(c) && !a.has(o)) && i.push(c);
			else if (!s.optional && t) throw Error(`Plugin "${r}" depends on unregistered plugin "${o}"`);
		}
		return i;
	}
	function getMissingPluginDependencies(e) {
		var { dependencies: t } = e.manifest;
		if (!t) return [];
		var n = [];
		for (var [r, i] of Object.entries(t)) !i.optional && !B.has(r) && n.push(r);
		return n;
	}
	function getPluginDependents(e, t = !1) {
		var { id: n } = e.manifest, r = [], i = isPluginEnabledInActiveSlot(e);
		for (var a of B.values()) {
			var o = a.manifest.dependencies?.[n];
			o && (o.optional ? t && i && !getInternalPluginMeta(a).unsatisfiedOptionalDependencies.has(n) && r.push(a) : r.push(a));
		}
		return r;
	}
	function getLinkedDependents(e) {
		var { id: t } = e.manifest, n = [];
		for (var r of B.values()) {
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
			return t.has(e) || !B.has(e);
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
		for (var r of B.values()) if (r.manifest.dependencies?.[t]?.optional && !isPluginStopped(r)) {
			var i = getInternalPluginMeta(r);
			i.linkedDependencies.has(t) || i.unsatisfiedOptionalDependencies.has(t) || n.push(r);
		}
		return n;
	}
	var bl = s((() => {
		yl(), _l(), ml();
	}));
	//#endregion
	//#region lib/plugins/src/_internal/repositories.ts
	function registerRepositoryEvents() {
		registerJSMethod("huecord.plugins.events.downloadProgress", function(e) {
			xl.emit("downloadProgress", e);
		}), registerJSMethod("huecord.plugins.events.repoStateUpdate", function(e) {
			xl.emit("repoState", e);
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
	var xl, Sl = s((() => {
		vc(), ie(), ai(), xl = new _c();
	}));
	//#endregion
	//#region lib/plugins/src/_internal/script.ts
	function assertIsFunction(e, t) {
		if (typeof t != "function") throw Error(`${e} must be a function, got ${typeof t}`);
	}
	function createOptionsFactory(e, t) {
		return t ? function() {
			var n = Function("huecord", "plugin", `return ${t}\n//# sourceURL=HueCord:Plugin:${e}`)(Hc, function(e) {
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
	var Cl = s((() => {
		Uc();
	}));
	//#endregion
	//#region lib/plugins/src/_internal/external-plugins.ts
	function registerInstalledPlugin(e) {
		try {
			registerExternalPlugin(e);
		} catch (e) {
			z.emit("install", { error: toPluginSystemErrorPayload(e) });
			return;
		}
		z.emit("install", {
			error: !1,
			manifest: e.manifest,
			updated: !1,
			pending: !1
		});
	}
	function registerExternalPlugins() {
		registerJSMethod("huecord.plugins.events.pluginInstallResult", async function installedHandler(e) {
			if (e.error !== !1) {
				z.emit("install", { error: e.error });
				return;
			}
			registerInstalledPlugin(e.plugin);
		}), registerJSMethod("huecord.plugins.events.pluginUpdated", async function updatePendingHandler({ id: e, version: t }) {
			var n = B.get(e);
			n && (getInternalPluginMeta(n).pendingVersion = t, addPluginFlags(n, k.PendingUpdate), z.emit("metadataUpdate", n)), z.emit("install", {
				error: !1,
				pending: !0,
				id: e,
				version: t
			});
		}), registerJSMethod("huecord.plugins.events.pluginInstallFileReady", function(e) {
			z.emit("installReady", e);
		}), registerJSMethod("huecord.plugins.events.dependenciesUpdated", function(e) {
			for (var t of B.values()) {
				var n = e.unsatisfiedOptionalDependencies[t.manifest.id];
				n && (getInternalPluginMeta(t).unsatisfiedOptionalDependencies = new Set(n));
			}
		}), registerRepositoryEvents();
		var e = callPluginSystemMethodSync("huecord.plugins.list", []);
		if (e) for (var t of e) try {
			var n = B.get(t.manifest.id);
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
		n.source = t.source, n.hasStub = t.hasStub, t.unsatisfiedOptionalDependencies && (n.unsatisfiedOptionalDependencies = new Set(t.unsatisfiedOptionalDependencies)), t.failed && (addPluginFlags(e, k.Failed), $c.delete(e)), t.errors?.length && (n.nativeErrors = Object.freeze(t.errors));
	}
	function registerExternalPlugin(e) {
		var { manifest: t, script: n, internal: r, essential: i, enabledByDefault: a, api: o } = e;
		if (r && B.has(t.id)) {
			applyNativeDescriptor(B.get(t.id), e);
			return;
		}
		var s = r ? registerInternalPlugin(t, createOptionsFactory(t.id, n), i || a ? k.Enabled : 0, fi.Internal | (i ? fi.Essential : 0) | (o ? fi.API : 0)) : registerPlugin(t, createOptionsFactory(t.id, n), a ? k.Enabled : 0);
		return applyNativeDescriptor(B.get(s), e), s;
	}
	async function setUpdatesPaused(e, t) {
		var n = getInternalPluginMeta(e);
		n.source = await setPluginHeld(e.manifest.id, t), z.emit("metadataUpdate", e);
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
			var n = B.get(t.manifest.id);
			if (n) {
				var r = getInternalPluginMeta(n);
				r.source = t.source, z.emit("metadataUpdate", n);
			}
		}
	}
	function confirmInstallFile(e, t) {
		return callPluginSystemMethod("huecord.plugins.confirmInstallFile", [e, t]);
	}
	var wl = s((() => {
		ie(), x(), m(), V(), el(), ai(), Sl(), Cl();
	})), V = s((() => {
		Uc(), pi(), bl(), tl(), ii(), wl(), hl(), ai(), yl(), _l(), ml();
	}));
	//#endregion
	//#region src/plugins/start/admin/retry.ts
	function createRetry(e) {
		var t = 0, n = 0, r, i = function stop() {
			n++, clearTimeout(r), r = void 0;
		}, a = async function step1(i) {
			try {
				await e();
			} catch {
				if (i !== n) return;
				var o = Tl[Math.min(t++, Tl.length - 1)];
				r = setTimeout(function() {
					a(i);
				}, o);
			}
		};
		return {
			start() {
				i(), t = 0, a(n);
			},
			stop: i
		};
	}
	var Tl, El = s((() => {
		Tl = [
			1e4,
			3e4,
			6e4,
			3e5
		];
	}));
	//#endregion
	//#region src/plugins/start/admin/account.ts
	function createAccountWatcher({ state: e, currentUser: t, report: n, endSession: r }) {
		var i = /* @__PURE__ */ new Map(), a = Dl, o = createRetry(async function() {
			var r = t();
			if (e.setUser(r?.id ?? null), !r) throw Error("A conta ainda não carregou");
			var o = i.get(r.id);
			if (!(o !== void 0 && Date.now() - o < a)) {
				var { staff: s } = await n(r);
				i.set(r.id, Date.now()), e.setStaff(r.id, s);
			}
		}), s = function start(e) {
			a = e, o.start();
		};
		return {
			connected: function connected() {
				return s(Dl);
			},
			opened() {
				e.get().visible || s(Ol);
			},
			left(t) {
				o.stop();
				var { userId: n, session: i } = e.get();
				n && i && !t?.isSwitchingAccount && (r(i), e.clearSession(n)), e.setUser(null);
			},
			stop: o.stop
		};
	}
	var Dl, Ol, kl = s((() => {
		El(), Dl = 6e5, Ol = 3e4;
	})), H, Al, jl = s((() => {
		H = {
			Admin: "HueCordAdmin",
			AdminUsers: "HueCordAdminUsers",
			AdminUser: "HueCordAdminUser",
			AdminTeam: "HueCordAdminTeam",
			AdminAudit: "HueCordAdminAudit",
			AdminBadges: "HueCordAdminBadges",
			AdminNotices: "HueCordAdminNotices"
		}, Al = {
			[H.Admin]: "Administração",
			[H.AdminUsers]: "Usuários do HueCord",
			[H.AdminUser]: "Usuário do HueCord",
			[H.AdminTeam]: "Equipe do HueCord",
			[H.AdminAudit]: "Registro de ações",
			[H.AdminBadges]: "Badges do HueCord",
			[H.AdminNotices]: "Avisos do HueCord"
		};
	}));
	//#endregion
	//#region src/plugins/start/admin/api.ts
	function _assert_this_initialized(e) {
		if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return e;
	}
	function _call_super(e, t, n) {
		return t = _get_prototype_of(t), _possible_constructor_return(e, _is_native_reflect_construct() ? Reflect.construct(t, n || [], _get_prototype_of(e).constructor) : t.apply(e, n));
	}
	function _class_call_check(e, t) {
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
	function _define_property(e, t, n) {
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
	function createAdminClient(e = Ml, t = globalThis.fetch) {
		var n = e.replace(/\/+$/, "");
		async function request(e, r, { body: i, token: a } = {}) {
			var o = new AbortController(), s = setTimeout(function() {
				return o.abort();
			}, Nl), c;
			try {
				c = await t(`${n}${r}`, {
					method: e,
					signal: o.signal,
					headers: {
						...i === void 0 ? {} : { "content-type": "application/json" },
						...a ? { authorization: `Bearer ${a}` } : {}
					},
					body: i === void 0 ? void 0 : JSON.stringify(i)
				});
			} catch {
				throw new Fl(0, "NETWORK", "Sem conexão com o servidor do HueCord. Confira a internet e tente de novo");
			} finally {
				clearTimeout(s);
			}
			var l = await c.json().catch(function() {
				return null;
			});
			if (!c.ok) {
				var u = typeof l?.error == "string" ? l.error : "ERROR", d = Pl[u] ?? (typeof l?.message == "string" && c.status < 500 ? l.message : "O servidor do HueCord deu erro. Tente de novo");
				throw new Fl(c.status, u, d);
			}
			return {
				status: c.status,
				data: l
			};
		}
		async function call(e, t, n) {
			return (await request(e, t, n)).data;
		}
		return {
			reportUsage: function reportUsage(e) {
				return call("POST", "/usage", { body: e });
			},
			loginConfig: function loginConfig() {
				return call("GET", "/auth/config");
			},
			login: function login(e) {
				return call("POST", "/auth/discord", { body: { code: e } });
			},
			beginBrowserLogin: function beginBrowserLogin() {
				return call("POST", "/auth/discord/begin");
			},
			async pollBrowserLogin(e) {
				var { status: t } = await request("POST", "/auth/discord/poll", { body: { verifier: e } });
				return t !== 202;
			},
			notices: function notices(e = 0) {
				return call("GET", `/notices${Il({ after: e || void 0 })}`);
			},
			confirmBrowserLogin: function confirmBrowserLogin(e, t) {
				return call("POST", "/auth/discord/confirm", { body: {
					verifier: e,
					code: t
				} });
			},
			panel(e) {
				function get(t) {
					return call("GET", t, { token: e });
				}
				return {
					logout: function logout() {
						return call("POST", "/auth/logout", { token: e });
					},
					me: function me() {
						return get("/panel/me");
					},
					stats: function stats() {
						return get("/panel/stats");
					},
					users: function users({ search: e, premium: t, offset: n } = {}) {
						return get(`/panel/users${Il({
							search: e?.trim(),
							premium: t ? 1 : void 0,
							offset: n || void 0
						})}`);
					},
					user: function user(e) {
						return get(`/panel/users/${encodeURIComponent(e)}`);
					},
					grantPremium: function grantPremium(t, n) {
						return call("PUT", `/panel/premium/${encodeURIComponent(t)}`, {
							token: e,
							body: n
						});
					},
					revokePremium: function revokePremium(t, n) {
						return call("DELETE", `/panel/premium/${encodeURIComponent(t)}/${n}`, { token: e });
					},
					admins: function admins() {
						return get("/panel/admins");
					},
					addAdmin: function addAdmin(t, n) {
						return call("PUT", `/panel/admins/${encodeURIComponent(t)}`, {
							token: e,
							body: { note: n }
						});
					},
					removeAdmin: function removeAdmin(t) {
						return call("DELETE", `/panel/admins/${encodeURIComponent(t)}`, { token: e });
					},
					audit: function audit() {
						return get("/panel/audit");
					},
					badges: function badges() {
						return get("/panel/badges");
					},
					saveBadge: function saveBadge(t, n) {
						return call("PUT", `/panel/badges/${encodeURIComponent(t)}`, {
							token: e,
							body: n
						});
					},
					deleteBadge: function deleteBadge(t) {
						return call("DELETE", `/panel/badges/${encodeURIComponent(t)}`, { token: e });
					},
					grantBadge: function grantBadge(t, n) {
						return call("PUT", `/panel/users/${encodeURIComponent(t)}/badges/${encodeURIComponent(n)}`, { token: e });
					},
					revokeBadge: function revokeBadge(t, n) {
						return call("DELETE", `/panel/users/${encodeURIComponent(t)}/badges/${encodeURIComponent(n)}`, { token: e });
					},
					publishNotice: function publishNotice(t) {
						return call("POST", "/panel/notices", {
							token: e,
							body: t
						});
					},
					deleteNotice: function deleteNotice(t) {
						return call("DELETE", `/panel/notices/${t}`, { token: e });
					}
				};
			}
		};
	}
	var Ml, Nl, Pl, Fl, Il, Ll = s((() => {
		Ml = "https://huehue.app", Nl = 2e4, Pl = {
			UNAUTHORIZED: "Sua sessão venceu. Entre de novo",
			NOT_STAFF: "Esta conta não faz parte da equipe do HueCord",
			OAUTH_FAILED: "O Discord recusou a autorização. Tente de novo",
			PANEL_DISABLED: "O painel ainda não foi ligado no servidor do HueCord",
			RATE_LIMITED: "Muitas tentativas. Espere alguns minutos e tente de novo",
			LOGIN_NOT_FOUND: "Este login venceu. Tente de novo",
			WRONG_CODE: "Código errado. Confira o código mostrado no navegador",
			TOO_MANY_ATTEMPTS: "Código errado muitas vezes. Comece o login de novo",
			NOT_AUTHORIZED_YET: "Autorize no navegador primeiro",
			INVALID_USER_ID: "ID do Discord inválido",
			INVALID_EXPIRES_AT: "O prazo precisa ser no futuro",
			BADGE_NOT_FOUND: "Essa badge não existe mais"
		}, Fl = /*#__PURE__*/ function(e) {
			"use strict";
			_inherits(AdminApiError, e);
			function AdminApiError(e, t, n) {
				_class_call_check(this, AdminApiError);
				var r = _call_super(this, AdminApiError, [n]);
				return _define_property(r, "status", void 0), _define_property(r, "code", void 0), r.status = e, r.code = t, r.name = "AdminApiError", r;
			}
			return AdminApiError;
		}(_wrap_native_super(Error)), Il = function query(e) {
			var t = Object.entries(e).filter(function([, e]) {
				return e !== void 0 && e !== "";
			}).map(function([e, t]) {
				return `${e}=${encodeURIComponent(String(t))}`;
			});
			return t.length ? `?${t.join("&")}` : "";
		};
	})), Rl, zl, Bl = s((() => {
		Ll(), Rl = createAdminClient(), zl = {};
	})), Vl = {
		id: "huecord.admin",
		name: "Administração",
		description: "Avisa ao servidor do HueCord quais contas usam o app e mostra o painel de administração para a equipe.",
		i18n: { en: {
			name: "Administration",
			description: "Tells the HueCord server which accounts use the app and shows the admin panel to the team."
		} },
		author: { name: "HueCord" },
		icon: "ShieldUserIcon",
		essential: !0,
		dependencies: { "huecord.settings": {} }
	};
	//#endregion
	//#region src/plugins/start/admin/profile.ts
	function discordSince(e) {
		if (!/^\d{17,20}$/.test(e)) return null;
		var t = new Date(timestampOf(e));
		return `${String(t.getMonth() + 1).padStart(2, "0")}/${t.getFullYear()}`;
	}
	var Hl, Ul, Wl, Gl, Kl, ql, Jl, Yl, Xl, Zl, Ql = s((() => {
		Nr(), Hl = "https://cdn.discordapp.com", Ul = BigInt(6), Wl = [
			"#6D28D9",
			"#4F46E5",
			"#A21CAF",
			"#1D4ED8",
			"#0F766E",
			"#BE185D"
		], Gl = function bucketOf(e, t) {
			return /^\d+$/.test(e) ? Number((BigInt(e) >> BigInt(22)) % t) : 0;
		}, Kl = function avatarUrl(e, t) {
			return t ? `${Hl}/avatars/${e}/${t}.webp?size=128` : `${Hl}/embed/avatars/${Gl(e, Ul)}.png`;
		}, ql = function bannerUrl(e, t) {
			return t ? `${Hl}/banners/${e}/${t}.webp?size=512` : null;
		}, Jl = function coverColor(e, t) {
			return typeof t == "number" ? `#${t.toString(16).padStart(6, "0")}` : Wl[Gl(e, BigInt(Wl.length))];
		}, Yl = function displayName(e) {
			return e?.globalName || e?.username || "Sem nome";
		}, Xl = function handleText(e, t) {
			return t?.username && t.username !== Yl(t) ? `@${t.username}` : `ID ${e}`;
		}, Zl = function fillProfile(e, t) {
			return t ? {
				...e,
				username: e.username ?? t.username ?? null,
				globalName: e.globalName ?? t.globalName ?? null,
				avatar: e.avatar ?? t.avatar ?? null,
				banner: e.banner ?? t.banner ?? null,
				accentColor: e.accentColor ?? t.accentColor ?? null
			} : e;
		};
	}));
	//#endregion
	//#region src/plugins/start/admin/me.ts
	function store$1(e) {
		try {
			return $s[e];
		} catch {
			return;
		}
	}
	function readAccount(e) {
		if (!e) return null;
		var t = store$1("UserProfileStore")?.getUserProfile(e.id);
		return {
			userId: e.id,
			username: e.username,
			globalName: e.globalName ?? null,
			avatar: e.avatar ?? null,
			...t && {
				banner: t.banner ?? null,
				accentColor: t.accentColor ?? null
			}
		};
	}
	var $l, eu, tu, nu, ru = s((() => {
		cc(), Ql(), n(store$1, "store"), $l = function currentUser() {
			return store$1("UserStore")?.getCurrentUser();
		}, eu = function currentAccount() {
			return readAccount($l());
		}, tu = function knownAccount(e) {
			return readAccount(store$1("UserStore")?.getUser(e));
		}, nu = function withKnown(e, t) {
			return Zl(t, tu(e));
		};
	}));
	//#endregion
	//#region src/plugins/start/admin/state.ts
	function createAdminState({ sessions: e, staff: t = [], save: n, saveStaff: r }) {
		var i = { ...e }, a = new Set(t), o = null, s = {
			userId: o,
			visible: !1,
			session: null
		}, c = /* @__PURE__ */ new Set();
		function update() {
			var e = o && i[o] || null, t = !!(o && (e || a.has(o)));
			if (s.userId !== o || s.visible !== t || s.session !== e) {
				s = {
					userId: o,
					visible: t,
					session: e
				};
				for (var n of c) n();
			}
		}
		function writeStaff(e, t) {
			a.has(e) !== t && (t ? a.add(e) : a.delete(e), r?.([...a]));
		}
		function writeSessions(e) {
			i = e, n(e);
		}
		return {
			get: function get() {
				return s;
			},
			subscribe(e) {
				return c.add(e), function() {
					c.delete(e);
				};
			},
			setUser(e) {
				o = e, update();
			},
			setStaff(e, t) {
				if (writeStaff(e, t), !t && i[e]) {
					var { [e]: n, ...r } = i;
					writeSessions(r);
				}
				update();
			},
			saveSession(e) {
				writeStaff(e.userId, !0), writeSessions({
					...i,
					[e.userId]: e
				}), update();
			},
			clearSession(e) {
				if (i[e]) {
					var { [e]: t, ...n } = i;
					writeSessions(n), update();
				}
			}
		};
	}
	var iu = s((() => {}));
	//#endregion
	//#region src/plugins/start/admin/hooks.ts
	function useAdminSnapshot() {
		var e = zl.state;
		return (0, au.useSyncExternalStore)(e?.subscribe ?? su, e?.get ?? cu);
	}
	function useAdminVisible() {
		return (0, au.useEffect)(function() {
			return zl.watcher?.opened();
		}, []), useAdminSnapshot().visible;
	}
	function usePanel() {
		var e = useAdminSnapshot(), { session: t } = e;
		return {
			snapshot: e,
			session: t,
			panel: (0, au.useMemo)(function() {
				return t ? Rl.panel(t.token) : null;
			}, [t])
		};
	}
	function expireOn401(e, t) {
		e instanceof Fl && e.status === 401 && t && zl.state?.clearSession(t);
	}
	function useLoad(e) {
		var { panel: t, session: n } = usePanel(), r = n?.userId, [i, a] = (0, au.useState)(null), [o, s] = (0, au.useState)(null), [c, l] = (0, au.useState)(!1), u = (0, au.useRef)(0), d = (0, au.useCallback)(async function() {
			if (t && e) {
				var n = ++u.current;
				l(!0), s(null);
				try {
					var i = await e(t);
					n === u.current && a(i);
				} catch (e) {
					if (n !== u.current) return;
					s(lu(e)), expireOn401(e, r);
				} finally {
					n === u.current && l(!1);
				}
			}
		}, [
			t,
			e,
			r
		]);
		return (0, au.useEffect)(function() {
			d();
		}, [d]), {
			data: i,
			error: o,
			loading: c,
			reload: d
		};
	}
	function useDebounced(e, t) {
		var [n, r] = (0, au.useState)(e);
		return (0, au.useEffect)(function() {
			var n = setTimeout(function() {
				return r(e);
			}, t);
			return function() {
				return clearTimeout(n);
			};
		}, [e, t]), n;
	}
	var au, ou, su, cu, lu, uu = s((() => {
		au = /* @__PURE__ */ d(A(), 1), Ll(), Bl(), ou = {
			userId: null,
			visible: !1,
			session: null
		}, su = function subscribeNothing() {
			return function() {};
		}, cu = function readHidden() {
			return ou;
		}, lu = function errorText(e) {
			return e instanceof Error ? e.message : "Algo deu errado. Tente de novo";
		};
	}));
	//#endregion
	//#region src/plugins/start/admin/components/AssetIcon.tsx
	function AssetIcon({ name: e, size: t = 20, tone: n = "default" }) {
		var r = mu(), i = getAssetIdByName(e);
		return i ? /*#__PURE__*/ (0, du.jsx)(fu.Image, {
			source: i,
			style: [{
				width: t,
				height: t
			}, r[n]]
		}) : null;
	}
	function IconTile({ name: e, tone: t = "brand" }) {
		var n = hu();
		return /*#__PURE__*/ (0, du.jsx)(fu.View, {
			style: n.tile,
			children: /*#__PURE__*/ (0, du.jsx)(AssetIcon, {
				name: e,
				tone: t,
				size: 22
			})
		});
	}
	var du, fu, pu, mu, hu, gu = s((() => {
		du = N(), ca(), Ko(), I(), fu = j(), {colors: pu} = M.default, mu = F.createStyles({
			default: { tintColor: pu.ICON_SUBTLE },
			brand: { tintColor: pu.TEXT_BRAND },
			positive: { tintColor: pu.TEXT_FEEDBACK_POSITIVE },
			warning: { tintColor: pu.TEXT_FEEDBACK_WARNING },
			critical: { tintColor: pu.TEXT_FEEDBACK_CRITICAL }
		}), hu = F.createStyles({ tile: {
			width: 40,
			height: 40,
			borderRadius: 12,
			alignItems: "center",
			justifyContent: "center",
			backgroundColor: pu.BACKGROUND_MOD_SUBTLE
		} });
	}));
	//#endregion
	//#region src/plugins/start/admin/format.ts
	function formatDate(e) {
		var t = new Date(e);
		return `${bu(t.getDate())}/${bu(t.getMonth() + 1)}/${t.getFullYear()} ${bu(t.getHours())}:${bu(t.getMinutes())}`;
	}
	function relativeTime(e, t) {
		var n = Math.max(0, t - e);
		if (n < _u) return "agora";
		if (n < vu) return `há ${Math.floor(n / _u)} min`;
		if (n < yu) return `há ${Math.floor(n / vu)} h`;
		var r = Math.floor(n / yu);
		return `há ${r} ${r === 1 ? "dia" : "dias"}`;
	}
	function formatMoney(e) {
		var [t, n] = e.toFixed(2).split(".");
		return `R$ ${t.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${n}`;
	}
	var _u, vu, yu, bu, xu, Su, Cu, wu, Tu, Eu, Du, Ou, ku, Au, ju, Mu, Nu, Pu, Fu, Iu, Lu, Ru, zu, Bu = s((() => {
		_u = 6e4, vu = 60 * _u, yu = 24 * vu, bu = function pad(e) {
			return String(e).padStart(2, "0");
		}, xu = function seenText(e, t) {
			return e === null ? "Nunca abriu o HueCord" : `Visto ${relativeTime(e, t)}`;
		}, Su = {
			paid: "Comprado",
			booster: "Impulso no servidor",
			manual: "Dado pela equipe"
		}, Cu = function sourceLabel(e) {
			return Su[e];
		}, wu = {
			paid: "CreditCardIcon",
			booster: "BoostGemIcon",
			manual: "GiftIcon"
		}, Tu = function sourceIcon(e) {
			return wu[e];
		}, Eu = {
			owner: "Dono",
			admin: "Admin"
		}, Du = function roleLabel(e) {
			return Eu[e];
		}, Ou = {
			owner: "CrownIcon",
			admin: "ShieldUserIcon"
		}, ku = function roleIcon(e) {
			return Ou[e];
		}, Au = {
			login: "Entrou no painel",
			"premium.grant": "Deu Premium",
			"premium.revoke": "Tirou Premium",
			"admin.add": "Adicionou admin",
			"admin.remove": "Tirou admin",
			"badge.save": "Salvou badge",
			"badge.delete": "Apagou badge",
			"badge.grant": "Deu badge",
			"badge.revoke": "Tirou badge",
			"notice.publish": "Publicou aviso",
			"notice.delete": "Apagou aviso"
		}, ju = function actionLabel(e) {
			return Au[e] ?? e;
		}, Mu = {
			login: "KeyIcon",
			"premium.grant": "GiftIcon",
			"premium.revoke": "NitroWheelIcon",
			"admin.add": "UserPlusIcon",
			"admin.remove": "UserMinusIcon",
			"badge.save": "PencilIcon",
			"badge.delete": "TrashIcon",
			"badge.grant": "BadgeIcon",
			"badge.revoke": "BadgeIcon",
			"notice.publish": "AnnouncementsIcon",
			"notice.delete": "TrashIcon"
		}, Nu = function actionIcon(e) {
			return Mu[e] ?? "ListBulletsIcon";
		}, Pu = function expiryFromDays(e, t) {
			return e > 0 ? t + e * yu : null;
		}, Fu = function badgeIdFrom(e) {
			return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32).replace(/-+$/, "");
		}, Iu = {
			notice: "AnnouncementsIcon",
			update: "DownloadIcon"
		}, Lu = function noticeKindIcon(e) {
			return Iu[e];
		}, Ru = {
			notice: "Aviso",
			update: "Atualização"
		}, zu = function noticeKindLabel(e) {
			return Ru[e];
		};
	}));
	//#endregion
	//#region src/plugins/start/admin/auth.ts
	function codeFromLocation(e) {
		var t = e?.match(/[?&]code=([^&#]+)/);
		if (!t) return null;
		try {
			return decodeURIComponent(t[1]);
		} catch {
			return null;
		}
	}
	var Vu, Hu = s((() => {
		Vu = function authorizeUrl(e, t) {
			return `${e.authorizeUrl}?client_id=${encodeURIComponent(e.clientId)}&response_type=code&redirect_uri=${encodeURIComponent(e.redirectUri)}&scope=${encodeURIComponent(e.scopes.join(" "))}&state=${encodeURIComponent(t)}`;
		};
	}));
	//#endregion
	//#region src/plugins/start/admin/login.ts
	function authorizeInApp(e) {
		var [t] = lookupModule(w("openOAuth2Modal"));
		return typeof t?.openOAuth2Modal == "function" ? new Promise(function(n) {
			t.openOAuth2Modal({
				clientId: e.clientId,
				scopes: e.scopes,
				responseType: "code",
				redirectUri: e.redirectUri,
				callback: function callback(e) {
					return n(codeFromLocation(e?.location));
				}
			});
		}) : null;
	}
	async function authorizeInBrowser(e, t, n) {
		var { state: r, verifier: i } = await e.beginBrowserLogin();
		await Uu.Linking.openURL(Vu(t, r));
		for (var a = Date.now() + Gu; Date.now() < a;) {
			await Ku(Wu, n);
			try {
				if (await e.pollBrowserLogin(i)) return i;
			} catch (e) {
				if (!(e instanceof Fl && e.code === "NETWORK")) throw e;
			}
		}
		throw Error("O login venceu. Tente de novo");
	}
	var Uu, Wu, Gu, Ku, qu = s((() => {
		E(), T(), Uu = j(), Ll(), Hu(), Wu = 2e3, Gu = 6e5, Ku = function wait(e, t) {
			return new Promise(function(n, r) {
				var i = setTimeout(n, e);
				t.addEventListener("abort", function() {
					clearTimeout(i), r(/* @__PURE__ */ Error("Login cancelado"));
				}, { once: !0 });
			});
		};
	}));
	//#endregion
	//#region src/plugins/start/admin/ui.tsx
	function toast(e, t = !0) {
		zs.open("HUECORD_ADMIN", {
			text: e,
			icon: t ? Qu : $u
		});
	}
	function confirm(e, t, n, r = !1) {
		return new Promise(function(i) {
			R.openAlert("huecord.admin.confirm", /*#__PURE__*/ (0, Ju.jsx)(Xu, {
				title: e,
				content: t,
				actions: /*#__PURE__*/ (0, Ju.jsxs)(Ju.Fragment, { children: [/*#__PURE__*/ (0, Ju.jsx)(Yu, {
					variant: r ? "destructive" : "primary",
					text: n,
					onPress: function onPress() {
						return i(!0);
					}
				}), /*#__PURE__*/ (0, Ju.jsx)(Yu, {
					variant: "secondary",
					text: "Cancelar",
					onPress: function onPress() {
						return i(!1);
					}
				})] })
			}));
		});
	}
	async function act(e, t, n) {
		try {
			return await e(), toast(t), !0;
		} catch (e) {
			return toast(lu(e), !1), expireOn401(e, n), !1;
		}
	}
	var Ju, Yu, Xu, Zu, Qu, $u, ed, td, nd = s((() => {
		Ju = N(), Bs(), I(), Zo(), uu(), {AlertActionButton: Yu, AlertModal: Xu, Text: Zu} = F, Qu = lookupGeneratedIconComponent("CircleCheckIcon"), $u = lookupGeneratedIconComponent("CircleErrorIcon"), ed = function Muted({ children: e }) {
			return /*#__PURE__*/ (0, Ju.jsx)(Zu, {
				variant: "text-sm/medium",
				color: "text-muted",
				children: e
			});
		}, td = function ErrorText({ children: e }) {
			return /*#__PURE__*/ (0, Ju.jsx)(Zu, {
				variant: "text-sm/medium",
				color: "text-feedback-critical",
				children: e
			});
		};
	})), rd = /* @__PURE__ */ c(((e, t) => {
		Va(), Lt(), t.exports = unproxify(za);
	}));
	//#endregion
	//#region src/plugins/start/admin/components/Chip.tsx
	function Chip({ icon: e, label: t, tone: n }) {
		var r = sd();
		return /*#__PURE__*/ (0, id.jsxs)(ad.View, {
			style: r.chip,
			children: [/*#__PURE__*/ (0, id.jsx)(AssetIcon, {
				name: e,
				size: 14,
				tone: n
			}), /*#__PURE__*/ (0, id.jsx)(od, {
				variant: "text-xs/semibold",
				color: "text-default",
				children: t
			})]
		});
	}
	function ChipRow({ children: e }) {
		var t = sd();
		return /*#__PURE__*/ (0, id.jsx)(ad.View, {
			style: t.row,
			children: e
		});
	}
	var id, ad, od, sd, cd = s((() => {
		id = N(), Ko(), I(), ad = j(), gu(), {Text: od} = F, sd = F.createStyles({
			chip: {
				flexDirection: "row",
				alignItems: "center",
				gap: 4,
				paddingHorizontal: 8,
				paddingVertical: 4,
				borderRadius: 8,
				backgroundColor: M.default.colors.BACKGROUND_MOD_SUBTLE
			},
			row: {
				flexDirection: "row",
				flexWrap: "wrap",
				gap: 6
			}
		});
	}));
	//#endregion
	//#region src/plugins/start/admin/components/Avatar.tsx
	function Avatar({ userId: e, avatar: t, size: n = 32 }) {
		var [r, i] = (0, ud.useState)(!1);
		return (0, ud.useEffect)(function() {
			return i(!1);
		}, [e, t]), /*#__PURE__*/ (0, ld.jsx)(dd.Image, {
			source: { uri: Kl(e, r ? null : t) },
			style: {
				width: n,
				height: n,
				borderRadius: n / 2
			},
			onError: function onError() {
				return i(!0);
			}
		});
	}
	var ld, ud, dd, fd = s((() => {
		ld = N(), ud = /* @__PURE__ */ d(A(), 1), dd = j(), Ql();
	}));
	//#endregion
	//#region src/plugins/start/admin/components/ProfileCard.tsx
	function Cover({ userId: e, profile: t }) {
		var n = Sd(), [r, i] = (0, md.useState)(!1), a = ql(e, t?.banner);
		(0, md.useEffect)(function() {
			return i(!1);
		}, [a]);
		var o = { backgroundColor: Jl(e, t?.accentColor) };
		return !a || r ? /*#__PURE__*/ (0, pd.jsx)(hd.View, { style: [n.cover, o] }) : /*#__PURE__*/ (0, pd.jsx)(hd.Image, {
			source: { uri: a },
			style: [n.cover, o],
			resizeMode: "cover",
			onError: function onError() {
				return i(!0);
			}
		});
	}
	function ProfileCard({ userId: e, profile: t, accessory: n, children: r, onPress: i }) {
		var a = Sd(), o = Yl(t), s = /*#__PURE__*/ (0, pd.jsxs)(pd.Fragment, { children: [/*#__PURE__*/ (0, pd.jsx)(Cover, {
			userId: e,
			profile: t
		}), /*#__PURE__*/ (0, pd.jsxs)(hd.View, {
			style: a.body,
			children: [
				/*#__PURE__*/ (0, pd.jsxs)(hd.View, {
					style: a.top,
					children: [/*#__PURE__*/ (0, pd.jsx)(hd.View, {
						style: a.ring,
						children: /*#__PURE__*/ (0, pd.jsx)(Avatar, {
							userId: e,
							avatar: t?.avatar,
							size: yd
						})
					}), n]
				}),
				/*#__PURE__*/ (0, pd.jsxs)(hd.View, {
					style: a.names,
					children: [/*#__PURE__*/ (0, pd.jsx)(_d, {
						variant: "heading-lg/bold",
						color: "text-strong",
						lineClamp: 1,
						children: o
					}), /*#__PURE__*/ (0, pd.jsx)(_d, {
						variant: "text-sm/medium",
						color: "text-muted",
						lineClamp: 1,
						children: Xl(e, t)
					})]
				}),
				r
			]
		})] });
		return /*#__PURE__*/ (0, pd.jsx)(gd, {
			style: a.card,
			children: i ? /*#__PURE__*/ (0, pd.jsx)(hd.Pressable, {
				accessibilityRole: "button",
				accessibilityLabel: o,
				accessibilityHint: "Abre os detalhes da conta",
				android_ripple: xd,
				onPress: i,
				children: s
			}) : s
		});
	}
	var pd, md, hd, gd, _d, vd, yd, bd, xd, Sd, Cd, wd = s((() => {
		pd = N(), Ko(), I(), md = /* @__PURE__ */ d(A(), 1), hd = j(), Ql(), fd(), {Card: gd, Text: _d} = F, {colors: vd} = M.default, yd = 68, bd = 4, xd = { borderless: !1 }, Sd = F.createStyles({
			card: {
				padding: 0,
				overflow: "hidden"
			},
			cover: {
				height: 92,
				width: "100%"
			},
			body: {
				paddingHorizontal: 14,
				paddingBottom: 14,
				gap: 10
			},
			top: {
				flexDirection: "row",
				alignItems: "flex-end",
				justifyContent: "space-between",
				marginTop: -(yd / 2)
			},
			ring: {
				padding: bd,
				borderRadius: yd / 2 + bd,
				marginLeft: -bd,
				backgroundColor: vd.CARD_BACKGROUND_DEFAULT
			},
			names: { gap: 2 }
		}), Cd = /*#__PURE__*/ (0, md.memo)(ProfileCard);
	}));
	//#endregion
	//#region src/plugins/start/admin/components/Tiles.tsx
	function Grid({ children: e }) {
		var t = Ad();
		return /*#__PURE__*/ (0, U.jsx)(Td.View, {
			style: t.grid,
			children: e
		});
	}
	function StatTile({ icon: e, value: t, label: n, detail: r }) {
		var i = Ad();
		return /*#__PURE__*/ (0, U.jsx)(Ed, {
			style: i.cell,
			children: /*#__PURE__*/ (0, U.jsxs)(Td.View, {
				style: i.content,
				children: [/*#__PURE__*/ (0, U.jsx)(IconTile, { name: e }), /*#__PURE__*/ (0, U.jsxs)(Td.View, {
					style: i.texts,
					children: [
						/*#__PURE__*/ (0, U.jsx)(Dd, {
							variant: "heading-xl/bold",
							color: "text-strong",
							lineClamp: 1,
							children: t
						}),
						/*#__PURE__*/ (0, U.jsx)(Dd, {
							variant: "text-sm/semibold",
							color: "text-default",
							children: n
						}),
						r && /*#__PURE__*/ (0, U.jsx)(Dd, {
							variant: "text-xs/medium",
							color: "text-muted",
							children: r
						})
					]
				})]
			})
		});
	}
	function ActionTile({ icon: e, label: t, detail: n, onPress: r }) {
		var i = Ad();
		return /*#__PURE__*/ (0, U.jsx)(Ed, {
			style: i.cell,
			children: /*#__PURE__*/ (0, U.jsxs)(Td.Pressable, {
				accessibilityRole: "button",
				accessibilityLabel: t,
				accessibilityHint: n,
				android_ripple: kd,
				style: i.content,
				onPress: r,
				children: [/*#__PURE__*/ (0, U.jsx)(IconTile, { name: e }), /*#__PURE__*/ (0, U.jsxs)(Td.View, {
					style: i.texts,
					children: [/*#__PURE__*/ (0, U.jsx)(Dd, {
						variant: "text-md/bold",
						color: "text-strong",
						children: t
					}), /*#__PURE__*/ (0, U.jsx)(Dd, {
						variant: "text-xs/medium",
						color: "text-muted",
						children: n
					})]
				})]
			})
		});
	}
	function Section({ icon: e, title: t, children: n }) {
		var r = Ad();
		return /*#__PURE__*/ (0, U.jsx)(Ed, { children: /*#__PURE__*/ (0, U.jsxs)(Td.View, {
			style: r.section,
			children: [/*#__PURE__*/ (0, U.jsxs)(Td.View, {
				style: r.title,
				children: [/*#__PURE__*/ (0, U.jsx)(AssetIcon, {
					name: e,
					tone: "brand"
				}), /*#__PURE__*/ (0, U.jsx)(Dd, {
					variant: "text-md/bold",
					color: "text-strong",
					children: t
				})]
			}), n]
		}) });
	}
	function Meter({ label: e, value: t, total: n }) {
		var r = Ad(), i = n > 0 ? Math.min(1, t / n) : 0, a = Math.round(i * 100);
		return /*#__PURE__*/ (0, U.jsxs)(Td.View, {
			style: r.meter,
			accessible: !0,
			accessibilityLabel: `${e}: ${t} (${a}%)`,
			children: [/*#__PURE__*/ (0, U.jsxs)(Td.View, {
				style: r.line,
				children: [/*#__PURE__*/ (0, U.jsx)(Dd, {
					variant: "text-sm/medium",
					color: "text-default",
					lineClamp: 1,
					style: r.label,
					children: e
				}), /*#__PURE__*/ (0, U.jsx)(Dd, {
					variant: "text-sm/semibold",
					color: "text-strong",
					children: `${t} (${a}%)`
				})]
			}), /*#__PURE__*/ (0, U.jsx)(Td.View, {
				style: r.track,
				children: /*#__PURE__*/ (0, U.jsx)(Td.View, { style: [r.fill, { width: `${i * 100}%` }] })
			})]
		});
	}
	var U, Td, Ed, Dd, Od, kd, Ad, jd = s((() => {
		U = N(), Ko(), I(), Td = j(), gu(), {Card: Ed, Text: Dd} = F, {colors: Od} = M.default, kd = { borderless: !1 }, Ad = F.createStyles({
			grid: {
				flexDirection: "row",
				flexWrap: "wrap",
				gap: 12
			},
			cell: {
				flexGrow: 1,
				flexBasis: "45%",
				padding: 0,
				overflow: "hidden"
			},
			content: {
				padding: 14,
				gap: 10,
				flexGrow: 1
			},
			texts: { gap: 2 },
			title: {
				flexDirection: "row",
				alignItems: "center",
				gap: 8
			},
			section: { gap: 14 },
			meter: { gap: 6 },
			line: {
				flexDirection: "row",
				justifyContent: "space-between",
				gap: 12
			},
			label: { flexShrink: 1 },
			track: {
				height: 6,
				borderRadius: 3,
				overflow: "hidden",
				backgroundColor: Od.BACKGROUND_MOD_NORMAL
			},
			fill: {
				height: "100%",
				borderRadius: 3,
				backgroundColor: Od.BACKGROUND_BRAND
			}
		});
	}));
	//#endregion
	//#region src/plugins/start/admin/screens/Dashboard.tsx
	function Summary({ stats: e }) {
		var { users: t, premium: n, payments: r, versions: i } = e;
		return /*#__PURE__*/ (0, W.jsxs)(W.Fragment, { children: [
			/*#__PURE__*/ (0, W.jsxs)(Grid, { children: [
				/*#__PURE__*/ (0, W.jsx)(StatTile, {
					icon: "GroupIcon",
					value: String(t.total),
					label: "Contas",
					detail: "já abriram o HueCord"
				}),
				/*#__PURE__*/ (0, W.jsx)(StatTile, {
					icon: "ActivitiesIcon",
					value: String(t.active1d),
					label: "Ativas hoje",
					detail: "nas últimas 24 horas"
				}),
				/*#__PURE__*/ (0, W.jsx)(StatTile, {
					icon: "NitroWheelIcon",
					value: String(n.total),
					label: "Com Premium",
					detail: Bd(n.paid, "comprado", "comprados")
				}),
				r && /*#__PURE__*/ (0, W.jsx)(StatTile, {
					icon: "CreditCardIcon",
					value: formatMoney(r.revenue),
					label: "Vendas",
					detail: `${Bd(r.paid, "Pix pago", "Pix pagos")} pelo app`
				})
			] }),
			/*#__PURE__*/ (0, W.jsxs)(Section, {
				icon: "ClockIcon",
				title: "Contas ativas",
				children: [
					/*#__PURE__*/ (0, W.jsx)(Meter, {
						label: "Últimas 24 horas",
						value: t.active1d,
						total: t.total
					}),
					/*#__PURE__*/ (0, W.jsx)(Meter, {
						label: "Últimos 7 dias",
						value: t.active7d,
						total: t.total
					}),
					/*#__PURE__*/ (0, W.jsx)(Meter, {
						label: "Últimos 30 dias",
						value: t.active30d,
						total: t.total
					})
				]
			}),
			/*#__PURE__*/ (0, W.jsxs)(Section, {
				icon: "NitroWheelIcon",
				title: "De onde vem o Premium",
				children: [
					/*#__PURE__*/ (0, W.jsx)(Meter, {
						label: "Comprado",
						value: n.paid,
						total: n.total
					}),
					/*#__PURE__*/ (0, W.jsx)(Meter, {
						label: "Impulso no servidor",
						value: n.booster,
						total: n.total
					}),
					/*#__PURE__*/ (0, W.jsx)(Meter, {
						label: "Dado pela equipe",
						value: n.manual,
						total: n.total
					})
				]
			}),
			i.length > 0 && /*#__PURE__*/ (0, W.jsx)(Section, {
				icon: "MobilePhoneIcon",
				title: "Versões mais usadas",
				children: i.slice(0, Rd).map(function(e) {
					return /*#__PURE__*/ (0, W.jsx)(Meter, {
						label: `HueCord ${e.version}`,
						value: e.count,
						total: t.total
					}, e.version);
				})
			})
		] });
	}
	function Dashboard({ session: e }) {
		var t = (0, Md.useNavigation)(), { panel: n } = usePanel(), { data: r, error: i, loading: a, reload: o } = useLoad(zd), s = e.role === "owner", c = eu();
		(0, Nd.useEffect)(function() {
			n && n.me().then(function(t) {
				(t.role !== e.role || t.username !== e.username) && zl.state?.saveSession({
					...e,
					...t
				});
			}).catch(function(t) {
				return expireOn401(t, e.userId);
			});
		}, [n, e]);
		async function logout() {
			await confirm("Sair do painel?", "Você vai precisar entrar com o Discord de novo para usar o painel neste aparelho.", "Sair") && (await n?.logout().catch(function() {}), zl.state?.clearSession(e.userId));
		}
		var l = function open(e) {
			return function() {
				return t.navigate(Al[e]);
			};
		};
		return /*#__PURE__*/ (0, W.jsx)(Pd.ScrollView, {
			refreshControl: /*#__PURE__*/ (0, W.jsx)(Pd.RefreshControl, {
				refreshing: a,
				onRefresh: function onRefresh() {
					o();
				}
			}),
			children: /*#__PURE__*/ (0, W.jsx)(Page, { children: /*#__PURE__*/ (0, W.jsxs)(Fd, {
				spacing: 16,
				children: [
					/*#__PURE__*/ (0, W.jsx)(Cd, {
						userId: e.userId,
						profile: {
							...c,
							username: e.username
						},
						accessory: /*#__PURE__*/ (0, W.jsx)(Chip, {
							icon: ku(e.role),
							label: `${Du(e.role)} do HueCord`,
							tone: "brand"
						})
					}),
					/*#__PURE__*/ (0, W.jsxs)(Grid, { children: [
						/*#__PURE__*/ (0, W.jsx)(ActionTile, {
							icon: "GroupIcon",
							label: "Usuários e Premium",
							detail: "Procurar contas, dar e tirar Premium",
							onPress: l(H.AdminUsers)
						}),
						/*#__PURE__*/ (0, W.jsx)(ActionTile, {
							icon: "BadgeIcon",
							label: "Badges",
							detail: s ? "Criar, editar e apagar" : "Ver as badges do HueCord",
							onPress: l(H.AdminBadges)
						}),
						s && /*#__PURE__*/ (0, W.jsx)(ActionTile, {
							icon: "AnnouncementsIcon",
							label: "Avisos",
							detail: "Mandar recados na conversa HueCord",
							onPress: l(H.AdminNotices)
						}),
						s && /*#__PURE__*/ (0, W.jsx)(ActionTile, {
							icon: "ShieldIcon",
							label: "Equipe",
							detail: "Adicionar e tirar admins",
							onPress: l(H.AdminTeam)
						})
					] }),
					i && /*#__PURE__*/ (0, W.jsx)(td, { children: i }),
					r && /*#__PURE__*/ (0, W.jsx)(Summary, { stats: r }),
					/*#__PURE__*/ (0, W.jsxs)(Ld, { children: [s && /*#__PURE__*/ (0, W.jsx)(Id, {
						icon: /*#__PURE__*/ (0, W.jsx)(TableRowAssetIcon, { name: "ListBulletsIcon" }),
						label: "Registro de ações",
						subLabel: "Quem entrou no painel e o que mudou",
						arrow: !0,
						onPress: l(H.AdminAudit)
					}), /*#__PURE__*/ (0, W.jsx)(Id, {
						icon: /*#__PURE__*/ (0, W.jsx)(TableRowAssetIcon, { name: "DoorExitIcon" }),
						label: "Sair do painel",
						onPress: function onPress() {
							logout();
						}
					})] })
				]
			}) })
		});
	}
	var W, Md, Nd, Pd, Fd, Id, Ld, Rd, zd, Bd, Vd = s((() => {
		W = N(), bs(), L(), I(), Md = rd(), Nd = /* @__PURE__ */ d(A(), 1), Pd = j(), cd(), wd(), jd(), jl(), Bu(), uu(), Bl(), ru(), nd(), {Stack: Fd, TableRow: Id, TableRowGroup: Ld} = F, Rd = 5, zd = function loadStats(e) {
			return e.stats();
		}, Bd = function plural(e, t, n) {
			return `${e} ${e === 1 ? t : n}`;
		};
	})), Hd = /* @__PURE__ */ l({ default: () => AdminScreen$1 });
	function LoginView({ userId: e }) {
		var [t, n] = (0, Wd.useState)(null), [r, i] = (0, Wd.useState)(null), [a, o] = (0, Wd.useState)(null), [s, c] = (0, Wd.useState)(""), l = (0, Wd.useRef)(null);
		async function finish(t) {
			if (t.userId !== e) throw await Rl.panel(t.token).logout().catch(function() {}), Error("Você autorizou com outra conta do Discord. Entre com a conta que está aberta no app");
			zl.state?.saveSession(t), toast(`Você entrou como ${Du(t.role)}`);
		}
		async function login(e) {
			l.current?.abort();
			var t = new AbortController();
			l.current = t, n(e), i(null), o(null), c("");
			try {
				var r = await Rl.loginConfig(), a = e === "app" ? authorizeInApp(r) : null;
				if (a) {
					var s = await a;
					if (t.signal.aborted) return;
					if (!s) throw Error("A autorização foi cancelada");
					await finish(await Rl.login(s));
					return;
				}
				n("browser");
				var u = await authorizeInBrowser(Rl, r, t.signal);
				t.signal.aborted || o(u);
			} catch (e) {
				t.signal.aborted || i(lu(e));
			} finally {
				l.current === t && (l.current = null, n(null));
			}
		}
		async function confirmCode() {
			if (a) {
				n("confirming"), i(null);
				try {
					await finish(await Rl.confirmBrowserLogin(a, s));
				} catch (e) {
					i(lu(e)), e instanceof Fl && e.code !== "WRONG_CODE" && e.code !== "NETWORK" && o(null);
				} finally {
					n(null);
				}
			}
		}
		var u = function cancel() {
			l.current?.abort(), l.current = null, n(null), o(null);
		};
		return /*#__PURE__*/ (0, Ud.jsx)(Gd.ScrollView, {
			keyboardShouldPersistTaps: "handled",
			children: /*#__PURE__*/ (0, Ud.jsx)(Page, { children: /*#__PURE__*/ (0, Ud.jsx)(qd, { children: /*#__PURE__*/ (0, Ud.jsxs)(Jd, {
				spacing: 12,
				children: [
					/*#__PURE__*/ (0, Ud.jsx)(IconTile, { name: "ShieldUserIcon" }),
					/*#__PURE__*/ (0, Ud.jsx)(Yd, {
						variant: "heading-lg/bold",
						color: "text-strong",
						children: "Painel de administração"
					}),
					/*#__PURE__*/ (0, Ud.jsx)(Yd, {
						variant: "text-md/medium",
						color: "text-default",
						children: "Para sua segurança, confirme que esta conta é sua entrando com o Discord. O HueCord recebe só o seu ID e o seu nome de usuário. A sessão vale por 30 dias neste aparelho."
					}),
					t === "browser" && /*#__PURE__*/ (0, Ud.jsx)(ed, { children: "Autorize no navegador e volte para cá. A página vai mostrar um código para você digitar aqui." }),
					r && /*#__PURE__*/ (0, Ud.jsx)(td, { children: r }),
					a ? /*#__PURE__*/ (0, Ud.jsxs)(Ud.Fragment, { children: [
						/*#__PURE__*/ (0, Ud.jsx)(Xd, {
							label: "Código mostrado no navegador",
							placeholder: "XXXX-XXXX",
							value: s,
							onChange: c,
							maxLength: 9,
							autoFocus: !0
						}),
						/*#__PURE__*/ (0, Ud.jsx)(ed, { children: "Só digite um código que você mesmo viu no navegador. Ninguém da equipe vai pedir esse código." }),
						/*#__PURE__*/ (0, Ud.jsx)(Kd, {
							text: "Confirmar",
							loading: t === "confirming",
							disabled: t === "confirming" || s.replace(/[^A-Za-z0-9]/g, "").length !== 8,
							onPress: function onPress() {
								confirmCode();
							}
						}),
						/*#__PURE__*/ (0, Ud.jsx)(Kd, {
							variant: "secondary",
							text: "Cancelar",
							onPress: u
						})
					] }) : t ? /*#__PURE__*/ (0, Ud.jsx)(Kd, {
						variant: "secondary",
						text: "Cancelar",
						onPress: u
					}) : /*#__PURE__*/ (0, Ud.jsxs)(Ud.Fragment, { children: [/*#__PURE__*/ (0, Ud.jsx)(Kd, {
						text: "Entrar com o Discord",
						onPress: function onPress() {
							login("app");
						}
					}), /*#__PURE__*/ (0, Ud.jsx)(Kd, {
						variant: "secondary",
						text: "Entrar pelo navegador",
						onPress: function onPress() {
							login("browser");
						}
					})] })
				]
			}) }) })
		});
	}
	function AdminScreen$1() {
		var { snapshot: e, session: t } = usePanel();
		return t ? /*#__PURE__*/ (0, Ud.jsx)(Dashboard, { session: t }) : /*#__PURE__*/ (0, Ud.jsx)(LoginView, { userId: e.userId });
	}
	var Ud, Wd, Gd, Kd, qd, Jd, Yd, Xd, Zd = s((() => {
		Ud = N(), bs(), I(), Wd = /* @__PURE__ */ d(A(), 1), Gd = j(), Ll(), gu(), Bu(), uu(), Bl(), qu(), nd(), Vd(), {Button: Kd, Card: qd, Stack: Jd, Text: Yd, TextInput: Xd} = F, n(AdminScreen$1, "AdminScreen");
	})), Qd = /* @__PURE__ */ l({ default: () => AuditScreen$1 });
	function describe(e) {
		var t = e.actorName ? `@${e.actorName}` : e.actorId, n = e.targetId && e.targetId !== e.actorId ? ` → ${e.targetName ? `@${e.targetName}` : e.targetId}` : "", r = e.detail ?? {}, i = [
			typeof r.source == "string" && Cu(r.source),
			typeof r.expiresAt == "number" && `até ${formatDate(r.expiresAt)}`,
			typeof r.note == "string" && r.note
		].filter(Boolean);
		return [
			`${t}${n}`,
			formatDate(e.at),
			...i
		].join(" · ");
	}
	function AuditScreen$1() {
		var { session: e } = usePanel(), t = e?.role === "owner", { data: n, error: r } = useLoad(t ? af : null);
		return /*#__PURE__*/ (0, $d.jsx)(ef.ScrollView, { children: /*#__PURE__*/ (0, $d.jsx)(Page, { children: /*#__PURE__*/ (0, $d.jsxs)(rf, {
			spacing: 16,
			children: [
				!t && /*#__PURE__*/ (0, $d.jsx)(ed, { children: "Só o dono vê o registro de ações." }),
				r && /*#__PURE__*/ (0, $d.jsx)(td, { children: r }),
				n && /*#__PURE__*/ (0, $d.jsxs)(nf, {
					title: "Últimas 100 ações",
					children: [n.entries.length === 0 && /*#__PURE__*/ (0, $d.jsx)(tf, { label: "Nada registrado ainda" }), n.entries.map(function(e) {
						return /*#__PURE__*/ (0, $d.jsx)(tf, {
							icon: /*#__PURE__*/ (0, $d.jsx)(TableRowAssetIcon, { name: Nu(e.action) }),
							label: ju(e.action),
							subLabel: describe(e),
							subLabelLineClamp: 3
						}, e.id);
					})]
				})
			]
		}) }) });
	}
	var $d, ef, tf, nf, rf, af, sf = s((() => {
		$d = N(), bs(), L(), I(), ef = j(), Bu(), uu(), nd(), {TableRow: tf, TableRowGroup: nf, Stack: rf} = F, af = function loadAudit(e) {
			return e.audit();
		}, n(AuditScreen$1, "AuditScreen");
	})), cf, lf = s((() => {
		cf = {};
	})), uf = /* @__PURE__ */ l({ default: () => BadgesScreen$1 });
	function BadgesScreen$1() {
		var { panel: e, session: t } = usePanel(), n = t?.role === "owner", { data: r, error: i, reload: a } = useLoad(Tf), [o, s] = (0, ff.useState)(Sf), [c, l] = (0, ff.useState)(!1), u = o.id ?? Fu(o.label), d = Number(o.position || 0), f = wf(o.icon.trim()), p = wf(o.link.trim()), m = u.length >= 2 && o.label.trim().length > 0 && o.description.trim().length > 0 && f && p && Number.isInteger(d) && d >= 0 && d <= 1e3, h = function edit(e) {
			return s(function(t) {
				return {
					...t,
					...e
				};
			});
		};
		async function save() {
			if (e && m) {
				l(!0);
				var n = await act(function() {
					return e.saveBadge(u, {
						label: o.label.trim(),
						description: o.description.trim(),
						icon: o.icon.trim() || null,
						link: o.link.trim() || null,
						premium: o.premium,
						position: d
					});
				}, o.id ? "Badge salva" : "Badge criada", t?.userId);
				l(!1), n && (s(Sf), a(), cf.refresh?.());
			}
		}
		async function remove(n) {
			e && await confirm("Apagar badge?", `A badge ${n.label} some do perfil de ${n.count} ${n.count === 1 ? "pessoa" : "pessoas"}. Isso não dá para desfazer.`, "Apagar", !0) && await act(function() {
				return e.deleteBadge(n.id);
			}, "Badge apagada", t?.userId) && (o.id === n.id && s(Sf), a(), cf.refresh?.());
		}
		return /*#__PURE__*/ (0, df.jsx)(pf.ScrollView, {
			keyboardShouldPersistTaps: "handled",
			children: /*#__PURE__*/ (0, df.jsx)(Page, { children: /*#__PURE__*/ (0, df.jsxs)(hf, {
				spacing: 24,
				children: [
					/*#__PURE__*/ (0, df.jsx)(ed, { children: "As badges aparecem no perfil de quem tem, só para quem usa o HueCord. Para dar uma badge, abra a conta em Usuários e Premium." }),
					i && /*#__PURE__*/ (0, df.jsx)(td, { children: i }),
					r && /*#__PURE__*/ (0, df.jsxs)(_f, {
						title: `Badges (${r.badges.length})`,
						children: [r.badges.length === 0 && /*#__PURE__*/ (0, df.jsx)(gf, { label: "Nenhuma badge ainda" }), r.badges.map(function(e) {
							return /*#__PURE__*/ (0, df.jsx)(gf, {
								icon: e.icon ? /*#__PURE__*/ (0, df.jsx)(pf.Image, {
									source: { uri: e.icon },
									style: xf.icon
								}) : /*#__PURE__*/ (0, df.jsx)(TableRowAssetIcon, { name: "BadgeIcon" }),
								label: e.label,
								subLabel: [
									e.id,
									e.premium ? "todos com Premium" : `${e.count} ${e.count === 1 ? "pessoa" : "pessoas"}`,
									e.description
								].join(" · "),
								onPress: n ? function() {
									return s(Cf(e));
								} : void 0,
								trailing: n && /*#__PURE__*/ (0, df.jsx)(mf, {
									size: "sm",
									variant: "destructive",
									text: "Apagar",
									onPress: function onPress() {
										remove(e);
									}
								})
							}, e.id);
						})]
					}),
					n && /*#__PURE__*/ (0, df.jsxs)(hf, {
						spacing: 12,
						children: [
							/*#__PURE__*/ (0, df.jsx)(bf, {
								label: o.id ? `Editar a badge ${o.id}` : "Nova badge",
								placeholder: "Nome (ex.: Apoiador)",
								value: o.label,
								onChange: function onChange(e) {
									return h({ label: e });
								},
								maxLength: 40,
								description: o.id || !u ? void 0 : `ID: ${u}`
							}),
							/*#__PURE__*/ (0, df.jsx)(yf, {
								placeholder: "Descrição que aparece ao tocar na badge",
								value: o.description,
								onChange: function onChange(e) {
									return h({ description: e });
								},
								maxLength: 120
							}),
							/*#__PURE__*/ (0, df.jsx)(bf, {
								placeholder: "Link https da imagem (opcional)",
								value: o.icon,
								onChange: function onChange(e) {
									return h({ icon: e });
								},
								maxLength: 500,
								status: f ? "default" : "error",
								errorMessage: f ? void 0 : "Use um link que comece com https://"
							}),
							/*#__PURE__*/ (0, df.jsx)(bf, {
								placeholder: "Link https ao tocar (opcional)",
								value: o.link,
								onChange: function onChange(e) {
									return h({ link: e });
								},
								maxLength: 500,
								status: p ? "default" : "error",
								errorMessage: p ? void 0 : "Use um link que comece com https://"
							}),
							/*#__PURE__*/ (0, df.jsx)(bf, {
								placeholder: "Posição (0 aparece primeiro)",
								value: o.position,
								onChange: function onChange(e) {
									return h({ position: e.replace(/\D/g, "") });
								},
								maxLength: 4
							}),
							/*#__PURE__*/ (0, df.jsx)(_f, { children: /*#__PURE__*/ (0, df.jsx)(vf, {
								icon: /*#__PURE__*/ (0, df.jsx)(TableRowAssetIcon, { name: "NitroWheelIcon" }),
								label: "Para todos com Premium",
								subLabel: "Quem tem Premium ativo ganha esta badge sozinho",
								value: o.premium,
								onValueChange: function onValueChange(e) {
									return h({ premium: e });
								}
							}) }),
							/*#__PURE__*/ (0, df.jsx)(mf, {
								text: o.id ? "Salvar badge" : "Criar badge",
								loading: c,
								disabled: c || !m,
								onPress: function onPress() {
									save();
								}
							}),
							o !== Sf && /*#__PURE__*/ (0, df.jsx)(mf, {
								variant: "secondary",
								text: "Cancelar",
								onPress: function onPress() {
									return s(Sf);
								}
							})
						]
					})
				]
			}) })
		});
	}
	var df, ff, pf, mf, hf, gf, _f, vf, yf, bf, xf, Sf, Cf, wf, Tf, Ef = s((() => {
		df = N(), bs(), L(), I(), ff = /* @__PURE__ */ d(A(), 1), pf = j(), lf(), Bu(), uu(), nd(), {Button: mf, Stack: hf, TableRow: gf, TableRowGroup: _f, TableSwitchRow: vf, TextArea: yf, TextInput: bf} = F, xf = pf.StyleSheet.create({ icon: {
			width: 24,
			height: 24
		} }), Sf = {
			id: null,
			label: "",
			description: "",
			icon: "",
			link: "",
			premium: !1,
			position: "0"
		}, Cf = function fromBadge(e) {
			return {
				id: e.id,
				label: e.label,
				description: e.description,
				icon: e.icon ?? "",
				link: e.link ?? "",
				premium: e.premium,
				position: String(e.position)
			};
		}, wf = function isHttps(e) {
			return !e || /^https:\/\/\S+$/i.test(e);
		}, Tf = function loadBadges(e) {
			return e.badges();
		}, n(BadgesScreen$1, "BadgesScreen");
	})), Df, Of = s((() => {
		Df = {};
	})), kf = /* @__PURE__ */ l({ default: () => NoticesScreen$3 });
	function NoticesScreen$3() {
		var { panel: e, session: t } = usePanel(), n = t?.role === "owner", { data: r, error: i, reload: a } = useLoad(n ? Vf : null), [o, s] = (0, jf.useState)("notice"), [c, l] = (0, jf.useState)(""), [u, d] = (0, jf.useState)(""), [f, p] = (0, jf.useState)(""), [m, h] = (0, jf.useState)(!1), g = Hf(f.trim());
		if (!n) return /*#__PURE__*/ (0, Af.jsx)(Mf.ScrollView, { children: /*#__PURE__*/ (0, Af.jsx)(Page, { children: /*#__PURE__*/ (0, Af.jsx)(ed, { children: "Só o dono publica avisos." }) }) });
		async function publish() {
			if (e && await confirm("Publicar aviso?", "Todo mundo que usa o HueCord vai receber esta mensagem na conversa HueCord.", "Publicar")) {
				h(!0);
				var n = await act(function() {
					return e.publishNotice({
						kind: o,
						body: u.trim(),
						title: c.trim() || void 0,
						link: f.trim() || void 0
					});
				}, "Aviso publicado", t?.userId);
				h(!1), n && (l(""), d(""), p(""), a(), Df.refresh?.());
			}
		}
		async function remove(n) {
			e && await confirm("Apagar aviso?", "O aviso some da conversa HueCord de todo mundo em até 30 segundos com o app aberto.", "Apagar", !0) && await act(function() {
				return e.deleteNotice(n.id);
			}, "Aviso apagado", t?.userId) && (a(), Df.refresh?.());
		}
		var _ = r ? [...r.notices].reverse() : [];
		return /*#__PURE__*/ (0, Af.jsx)(Mf.ScrollView, {
			keyboardShouldPersistTaps: "handled",
			children: /*#__PURE__*/ (0, Af.jsx)(Page, { children: /*#__PURE__*/ (0, Af.jsxs)(Pf, {
				spacing: 24,
				children: [
					/*#__PURE__*/ (0, Af.jsxs)(Pf, {
						spacing: 12,
						children: [
							/*#__PURE__*/ (0, Af.jsxs)(Ff, {
								title: "Novo aviso",
								value: o,
								onChange: function onChange(e) {
									return s(e);
								},
								children: [/*#__PURE__*/ (0, Af.jsx)(If, {
									icon: /*#__PURE__*/ (0, Af.jsx)(TableRowAssetIcon, { name: Lu("notice") }),
									label: zu("notice"),
									subLabel: "Novidades, mudanças nos termos e recados",
									value: "notice"
								}), /*#__PURE__*/ (0, Af.jsx)(If, {
									icon: /*#__PURE__*/ (0, Af.jsx)(TableRowAssetIcon, { name: Lu("update") }),
									label: zu("update"),
									subLabel: "Saiu uma versão nova do HueCord",
									value: "update"
								})]
							}),
							/*#__PURE__*/ (0, Af.jsx)(Bf, {
								placeholder: "Título (opcional)",
								value: c,
								onChange: l,
								maxLength: 80
							}),
							/*#__PURE__*/ (0, Af.jsx)(zf, {
								placeholder: "Mensagem",
								value: u,
								onChange: d,
								maxLength: 2e3
							}),
							/*#__PURE__*/ (0, Af.jsx)(Bf, {
								placeholder: "Link https (opcional)",
								value: f,
								onChange: p,
								maxLength: 500,
								status: g ? "default" : "error",
								errorMessage: g ? void 0 : "Use um link que comece com https://"
							}),
							/*#__PURE__*/ (0, Af.jsx)(Nf, {
								text: "Publicar aviso",
								loading: m,
								disabled: m || !u.trim() || !g,
								onPress: function onPress() {
									publish();
								}
							})
						]
					}),
					i && /*#__PURE__*/ (0, Af.jsx)(td, { children: i }),
					r && /*#__PURE__*/ (0, Af.jsxs)(Rf, {
						title: `Publicados (${_.length})`,
						children: [_.length === 0 && /*#__PURE__*/ (0, Af.jsx)(Lf, { label: "Nenhum aviso ainda" }), _.map(function(e) {
							return /*#__PURE__*/ (0, Af.jsx)(Lf, {
								icon: /*#__PURE__*/ (0, Af.jsx)(TableRowAssetIcon, { name: Lu(e.kind) }),
								subLabelLineClamp: 3,
								label: e.title ?? zu(e.kind),
								subLabel: `${formatDate(e.createdAt)}\n${e.body}`,
								trailing: /*#__PURE__*/ (0, Af.jsx)(Nf, {
									size: "sm",
									variant: "destructive",
									text: "Apagar",
									onPress: function onPress() {
										remove(e);
									}
								})
							}, e.id);
						})]
					})
				]
			}) })
		});
	}
	var Af, jf, Mf, Nf, Pf, Ff, If, Lf, Rf, zf, Bf, Vf, Hf, Uf = s((() => {
		Af = N(), bs(), L(), I(), jf = /* @__PURE__ */ d(A(), 1), Mf = j(), Of(), Bu(), uu(), Bl(), nd(), {Button: Nf, Stack: Pf, TableRadioGroup: Ff, TableRadioRow: If, TableRow: Lf, TableRowGroup: Rf, TextArea: zf, TextInput: Bf} = F, Vf = function loadNotices() {
			return Rl.notices();
		}, Hf = function isHttps(e) {
			return !e || /^https:\/\/\S+$/i.test(e);
		}, n(NoticesScreen$3, "NoticesScreen");
	})), Wf = /* @__PURE__ */ l({ default: () => TeamScreen$1 });
	function TeamScreen$1() {
		var { panel: e, session: t } = usePanel(), n = t?.role === "owner", { data: r, error: i, reload: a } = useLoad(n ? ep : null), [o, s] = (0, Kf.useState)(""), [c, l] = (0, Kf.useState)(""), [u, d] = (0, Kf.useState)(!1), f = o.trim(), p = r?.admins.map(function(e) {
			return nu(e.userId, e);
		}) ?? [];
		if (!n) return /*#__PURE__*/ (0, Gf.jsx)(qf.ScrollView, { children: /*#__PURE__*/ (0, Gf.jsx)(Page, { children: /*#__PURE__*/ (0, Gf.jsx)(ed, { children: "Só o dono vê a equipe." }) }) });
		async function add() {
			if (e && await confirm("Adicionar admin?", `A conta ${f} vai poder ver os usuários do HueCord e dar e tirar o Premium dado pela equipe. Ela não vê pagamentos nem mexe na equipe.`, "Adicionar")) {
				d(!0);
				var n = await act(function() {
					return e.addAdmin(f, c.trim() || void 0);
				}, "Admin adicionado", t?.userId);
				d(!1), n && (s(""), l(""), a());
			}
		}
		async function remove(n) {
			e && await confirm("Tirar admin?", `${n.username ?? n.userId} perde o acesso ao painel na hora, em todos os aparelhos.`, "Tirar", !0) && await act(function() {
				return e.removeAdmin(n.userId);
			}, "Admin tirado", t?.userId) && a();
		}
		return /*#__PURE__*/ (0, Gf.jsx)(qf.ScrollView, {
			keyboardShouldPersistTaps: "handled",
			children: /*#__PURE__*/ (0, Gf.jsx)(Page, { children: /*#__PURE__*/ (0, Gf.jsxs)(Yf, {
				spacing: 24,
				children: [
					i && /*#__PURE__*/ (0, Gf.jsx)(td, { children: i }),
					r && /*#__PURE__*/ (0, Gf.jsx)(Zf, {
						title: "Donos",
						children: r.owners.map(function(e) {
							return /*#__PURE__*/ (0, Gf.jsx)(Xf, {
								icon: /*#__PURE__*/ (0, Gf.jsx)(Avatar, {
									userId: e,
									avatar: tu(e)?.avatar
								}),
								label: e === t?.userId ? `@${t.username}` : e,
								subLabel: e
							}, e);
						})
					}),
					r && /*#__PURE__*/ (0, Gf.jsxs)(Zf, {
						title: `Admins (${r.admins.length})`,
						children: [r.admins.length === 0 && /*#__PURE__*/ (0, Gf.jsx)(Xf, { label: "Nenhum admin ainda" }), p.map(function(e) {
							return /*#__PURE__*/ (0, Gf.jsx)(Xf, {
								icon: /*#__PURE__*/ (0, Gf.jsx)(Avatar, {
									userId: e.userId,
									avatar: e.avatar
								}),
								label: e.globalName ?? e.username ?? e.userId,
								subLabelLineClamp: 3,
								subLabel: [
									Xl(e.userId, e),
									`Admin desde ${formatDate(e.addedAt)}`,
									e.note
								].filter(Boolean).join("\n"),
								trailing: /*#__PURE__*/ (0, Gf.jsx)(Jf, {
									size: "sm",
									variant: "destructive",
									text: "Tirar",
									onPress: function onPress() {
										remove(e);
									}
								})
							}, e.userId);
						})]
					}),
					/*#__PURE__*/ (0, Gf.jsxs)(Yf, {
						spacing: 12,
						children: [
							/*#__PURE__*/ (0, Gf.jsx)(Qf, {
								label: "Adicionar admin",
								placeholder: "ID do Discord",
								value: o,
								onChange: s,
								maxLength: 20,
								status: f && !$f.test(f) ? "error" : "default",
								errorMessage: f && !$f.test(f) ? "O ID tem de 17 a 20 números" : void 0
							}),
							/*#__PURE__*/ (0, Gf.jsx)(Qf, {
								placeholder: "Observação (opcional)",
								value: c,
								onChange: l,
								maxLength: 200
							}),
							/*#__PURE__*/ (0, Gf.jsx)(Jf, {
								text: "Adicionar admin",
								loading: u,
								disabled: u || !$f.test(f),
								onPress: function onPress() {
									add();
								}
							})
						]
					})
				]
			}) })
		});
	}
	var Gf, Kf, qf, Jf, Yf, Xf, Zf, Qf, $f, ep, tp = s((() => {
		Gf = N(), bs(), I(), Kf = /* @__PURE__ */ d(A(), 1), qf = j(), fd(), Bu(), uu(), ru(), Ql(), nd(), {Button: Jf, Stack: Yf, TableRow: Xf, TableRowGroup: Zf, TextInput: Qf} = F, $f = /^\d{17,20}$/, ep = function loadTeam(e) {
			return e.admins();
		}, n(TeamScreen$1, "TeamScreen");
	})), np = /* @__PURE__ */ l({ default: () => UserScreen$1 });
	function premiumText(e) {
		return [
			e.expiresAt ? `${e.active ? "Vence" : "Venceu"} em ${formatDate(e.expiresAt)}` : "Para sempre",
			`Desde ${formatDate(e.grantedAt)}`,
			e.note
		].filter(Boolean).join("\n");
	}
	function UserScreen$1() {
		var { params: e } = (0, rp.useRoute)(), t = e?.userId ?? "", { panel: n, session: r } = usePanel(), { data: i, error: a, reload: o } = useLoad((0, ip.useCallback)(function(e) {
			return e.user(t);
		}, [t])), s = useLoad(gp), [c, l] = (0, ip.useState)(30), [u, d] = (0, ip.useState)(""), [f, p] = (0, ip.useState)(!1), m = r?.role === "owner", h = nu(t, {
			...i?.profile,
			username: i?.profile?.username ?? i?.user?.username ?? null
		}), g = h.username ? Yl(h) : t, _ = discordSince(t);
		async function grant() {
			if (n) {
				var e = hp.find(function([e]) {
					return e === c;
				})?.[1] ?? "";
				if (await confirm("Dar Premium?", `${g} vai ter o Premium ${c ? `por ${e}` : "para sempre"}. Se já tiver um Premium dado pela equipe, o prazo é trocado por este.`, "Dar Premium")) {
					p(!0);
					var i = await act(function() {
						return n.grantPremium(t, {
							source: "manual",
							expiresAt: Pu(c, Date.now()),
							note: u.trim() || void 0
						});
					}, "Premium dado", r?.userId);
					p(!1), i && (d(""), o(), cf.refresh?.());
				}
			}
		}
		async function revoke(e) {
			n && await confirm("Tirar o Premium?", `${g} perde o Premium "${Cu(e.source)}".${e.source === "paid" ? " Este foi comprado: tire só em caso de reembolso." : ""}`, "Tirar", !0) && await act(function() {
				return n.revokePremium(t, e.source);
			}, "Premium tirado", r?.userId) && (o(), cf.refresh?.());
		}
		async function toggleBadge(e, i) {
			n && (!i || await confirm("Tirar a badge?", `${g} perde a badge ${e.label}.`, "Tirar", !0)) && await act(function() {
				return i ? n.revokeBadge(t, e.id) : n.grantBadge(t, e.id);
			}, i ? "Badge tirada" : "Badge dada", r?.userId) && (o(), s.reload(), cf.refresh?.());
		}
		var v = s.data?.badges.filter(function(e) {
			return !e.premium;
		}) ?? [];
		return /*#__PURE__*/ (0, G.jsx)(ap.ScrollView, {
			keyboardShouldPersistTaps: "handled",
			children: /*#__PURE__*/ (0, G.jsx)(Page, { children: /*#__PURE__*/ (0, G.jsxs)(sp, {
				spacing: 24,
				children: [
					a && /*#__PURE__*/ (0, G.jsx)(td, { children: a }),
					/*#__PURE__*/ (0, G.jsx)(Cd, {
						userId: t,
						profile: h,
						accessory: i?.role ? /*#__PURE__*/ (0, G.jsx)(Chip, {
							icon: ku(i.role),
							label: Du(i.role),
							tone: "brand"
						}) : void 0,
						children: i && /*#__PURE__*/ (0, G.jsxs)(ChipRow, { children: [/*#__PURE__*/ (0, G.jsx)(Chip, {
							icon: "ClockIcon",
							label: xu(i.user?.lastSeen ?? null, Date.now())
						}), _ && /*#__PURE__*/ (0, G.jsx)(Chip, {
							icon: "CalendarIcon",
							label: `No Discord desde ${_}`
						})] })
					}),
					/*#__PURE__*/ (0, G.jsxs)(dp, {
						title: "Conta",
						children: [
							/*#__PURE__*/ (0, G.jsx)(up, {
								icon: /*#__PURE__*/ (0, G.jsx)(TableRowAssetIcon, { name: "IdIcon" }),
								label: "ID do Discord",
								subLabel: t,
								trailing: /*#__PURE__*/ (0, G.jsx)(TableRowAssetIcon, { name: "CopyIcon" }),
								onPress: function copyId() {
									Sa.setString(t), toast("ID copiado");
								}
							}),
							i?.user && /*#__PURE__*/ (0, G.jsx)(up, {
								icon: /*#__PURE__*/ (0, G.jsx)(TableRowAssetIcon, { name: "MobilePhoneIcon" }),
								label: "Versões",
								subLabel: `HueCord ${i.user.version ?? "desconhecida"}\nDiscord ${i.user.discordVersion ?? "desconhecida"}`
							}),
							i?.user && /*#__PURE__*/ (0, G.jsx)(up, {
								icon: /*#__PURE__*/ (0, G.jsx)(TableRowAssetIcon, { name: "CalendarIcon" }),
								label: "Uso do HueCord",
								subLabel: `Primeira vez: ${formatDate(i.user.firstSeen)}\nÚltima vez: ${formatDate(i.user.lastSeen)}`
							})
						]
					}),
					i && /*#__PURE__*/ (0, G.jsxs)(dp, {
						title: "Premium",
						children: [i.premium.length === 0 && /*#__PURE__*/ (0, G.jsx)(up, {
							icon: /*#__PURE__*/ (0, G.jsx)(TableRowAssetIcon, { name: "NitroWheelIcon" }),
							label: "Sem Premium"
						}), i.premium.map(function(e) {
							return /*#__PURE__*/ (0, G.jsx)(up, {
								icon: /*#__PURE__*/ (0, G.jsx)(TableRowAssetIcon, { name: Tu(e.source) }),
								subLabelLineClamp: 4,
								label: `${Cu(e.source)}${e.active ? "" : " (vencido)"}`,
								subLabel: premiumText(e),
								trailing: (m || e.source === "manual") && /*#__PURE__*/ (0, G.jsx)(op, {
									size: "sm",
									variant: "destructive",
									text: "Tirar",
									onPress: function onPress() {
										revoke(e);
									}
								})
							}, e.source);
						})]
					}),
					i && /*#__PURE__*/ (0, G.jsxs)(sp, {
						spacing: 12,
						children: [
							/*#__PURE__*/ (0, G.jsx)(cp, {
								title: "Dar Premium",
								value: c,
								onChange: function onChange(e) {
									return l(e);
								},
								children: hp.map(function([e, t]) {
									return /*#__PURE__*/ (0, G.jsx)(lp, {
										label: t,
										value: e
									}, e);
								})
							}),
							/*#__PURE__*/ (0, G.jsx)(pp, {
								label: "Motivo (opcional)",
								placeholder: "Ex.: sorteio de dezembro",
								value: u,
								onChange: d,
								maxLength: 200
							}),
							/*#__PURE__*/ (0, G.jsx)(op, {
								text: "Dar Premium",
								loading: f,
								disabled: f,
								onPress: function onPress() {
									grant();
								}
							})
						]
					}),
					i && v.length > 0 && /*#__PURE__*/ (0, G.jsx)(dp, {
						title: "Badges",
						children: v.map(function(e) {
							var t = i.badges.includes(e.id);
							return /*#__PURE__*/ (0, G.jsx)(up, {
								icon: e.icon ? /*#__PURE__*/ (0, G.jsx)(ap.Image, {
									source: { uri: e.icon },
									style: mp.badge
								}) : /*#__PURE__*/ (0, G.jsx)(TableRowAssetIcon, { name: "BadgeIcon" }),
								label: e.label,
								subLabel: t ? "Tem esta badge" : e.description,
								trailing: /*#__PURE__*/ (0, G.jsx)(op, {
									size: "sm",
									variant: t ? "destructive" : "secondary",
									text: t ? "Tirar" : "Dar",
									onPress: function onPress() {
										toggleBadge(e, t);
									}
								})
							}, e.id);
						})
					}),
					i?.payments && /*#__PURE__*/ (0, G.jsxs)(dp, {
						title: "Pagamentos",
						children: [i.payments.length === 0 && /*#__PURE__*/ (0, G.jsx)(up, { label: "Nenhum pagamento" }), i.payments.map(function(e) {
							return /*#__PURE__*/ (0, G.jsx)(up, {
								icon: /*#__PURE__*/ (0, G.jsx)(TableRowAssetIcon, { name: "CreditCardIcon" }),
								label: `${formatMoney(e.amount)} · ${_p[e.status] ?? e.status}`,
								subLabel: `${formatDate(e.paidAt ?? e.createdAt)} · ${e.id}`
							}, e.id);
						})]
					}),
					!m && i && /*#__PURE__*/ (0, G.jsx)(ed, { children: "Admins dão e tiram só o Premium dado pela equipe. O comprado e o de impulso só o dono mexe." }),
					!i && !a && /*#__PURE__*/ (0, G.jsx)(fp, {
						variant: "text-md/medium",
						color: "text-muted",
						children: "Carregando..."
					})
				]
			}) })
		});
	}
	var G, rp, ip, ap, op, sp, cp, lp, up, dp, fp, pp, mp, hp, gp, _p, vp = s((() => {
		G = N(), bs(), L(), I(), wa(), rp = rd(), ip = /* @__PURE__ */ d(A(), 1), ap = j(), lf(), cd(), wd(), Bu(), uu(), ru(), Ql(), nd(), {Button: op, Stack: sp, TableRadioGroup: cp, TableRadioRow: lp, TableRow: up, TableRowGroup: dp, Text: fp, TextInput: pp} = F, mp = ap.StyleSheet.create({ badge: {
			width: 24,
			height: 24
		} }), hp = [
			[7, "7 dias"],
			[30, "30 dias"],
			[90, "90 dias"],
			[365, "1 ano"],
			[0, "Para sempre"]
		], gp = function loadBadges(e) {
			return e.badges();
		}, _p = {
			paid: "Pago",
			review: "Em análise",
			pending: "Esperando o Pix",
			creating: "Criando",
			expired: "Venceu",
			failed: "Falhou"
		}, n(UserScreen$1, "UserScreen");
	})), yp = /* @__PURE__ */ l({ default: () => UsersScreen$1 });
	function Filter({ icon: e, label: t, active: n, onPress: r }) {
		var i = Ap();
		return /*#__PURE__*/ (0, K.jsxs)(Sp.Pressable, {
			accessibilityRole: "button",
			accessibilityState: { selected: n },
			android_ripple: jp,
			style: [i.filter, n && i.active],
			onPress: r,
			children: [/*#__PURE__*/ (0, K.jsx)(AssetIcon, {
				name: e,
				size: 16,
				tone: n ? "brand" : "default"
			}), /*#__PURE__*/ (0, K.jsx)(Ep, {
				variant: "text-sm/semibold",
				color: n ? "text-strong" : "text-muted",
				children: t
			})]
		});
	}
	function UserCard({ user: e, onOpen: t }) {
		var n = discordSince(e.userId), r = (0, xp.useMemo)(function() {
			return nu(e.userId, e);
		}, [e]);
		return /*#__PURE__*/ (0, K.jsxs)(Cd, {
			userId: e.userId,
			profile: r,
			accessory: e.role ? /*#__PURE__*/ (0, K.jsx)(Chip, {
				icon: ku(e.role),
				label: Du(e.role),
				tone: "brand"
			}) : void 0,
			onPress: function onPress() {
				return t(e.userId);
			},
			children: [e.premium.length > 0 && /*#__PURE__*/ (0, K.jsx)(ChipRow, { children: e.premium.map(function(e) {
				return /*#__PURE__*/ (0, K.jsx)(Chip, {
					icon: Tu(e),
					label: `Premium: ${Cu(e).toLowerCase()}`,
					tone: "brand"
				}, e);
			}) }), /*#__PURE__*/ (0, K.jsxs)(ChipRow, { children: [
				/*#__PURE__*/ (0, K.jsx)(Chip, {
					icon: "ClockIcon",
					label: xu(e.lastSeen, Date.now())
				}),
				e.version && /*#__PURE__*/ (0, K.jsx)(Chip, {
					icon: "MobilePhoneIcon",
					label: `HueCord ${e.version}`
				}),
				n && /*#__PURE__*/ (0, K.jsx)(Chip, {
					icon: "CalendarIcon",
					label: `No Discord desde ${n}`
				})
			] })]
		});
	}
	function UsersScreen$1() {
		var e = Ap(), t = (0, bp.useNavigation)(), { bottom: n } = Pa.useSafeAreaInsets(), { panel: r, session: i } = usePanel(), [a, o] = (0, xp.useState)(""), [s, c] = (0, xp.useState)(!1), [l, u] = (0, xp.useState)([]), [d, f] = (0, xp.useState)(null), [p, m] = (0, xp.useState)(null), [h, g] = (0, xp.useState)(null), _ = useDebounced(a.trim(), 400), v = (0, xp.useRef)(0), y = i?.userId, ee = (0, xp.useCallback)(async function(e) {
			if (r) {
				var t = ++v.current;
				m(e ? "more" : "list"), g(null);
				try {
					var n = await r.users({
						search: _,
						premium: s,
						offset: e
					});
					if (t !== v.current) return;
					u(function(t) {
						if (!e) return n.users;
						var r = new Set(t.map(function(e) {
							return e.userId;
						}));
						return [...t, ...n.users.filter(function(e) {
							return !r.has(e.userId);
						})];
					}), f(n.users.length || !e ? n.total : Math.min(n.total, e));
				} catch (e) {
					if (t !== v.current) return;
					g(lu(e)), expireOn401(e, y);
				} finally {
					t === v.current && m(null);
				}
			}
		}, [
			r,
			_,
			s,
			y
		]);
		(0, xp.useEffect)(function() {
			ee(0);
		}, [ee]);
		var te = (0, xp.useCallback)(function(e) {
			return t.navigate(Al[H.AdminUser], { userId: e });
		}, [t]);
		return /*#__PURE__*/ (0, K.jsx)(Sp.FlatList, {
			data: l,
			keyExtractor: function keyExtractor(e) {
				return e.userId;
			},
			renderItem: function renderItem({ item: e }) {
				return /*#__PURE__*/ (0, K.jsx)(UserCard, {
					user: e,
					onOpen: te
				});
			},
			keyboardShouldPersistTaps: "handled",
			contentContainerStyle: {
				padding: 24,
				paddingBottom: 24 + n,
				gap: 12
			},
			onEndReached: function loadMore() {
				!p && !h && d !== null && l.length < d && ee(l.length);
			},
			onEndReachedThreshold: 1,
			refreshControl: /*#__PURE__*/ (0, K.jsx)(Sp.RefreshControl, {
				refreshing: p === "list",
				onRefresh: function onRefresh() {
					ee(0);
				}
			}),
			ListHeaderComponent: /*#__PURE__*/ (0, K.jsxs)(Cp, {
				spacing: 12,
				children: [
					/*#__PURE__*/ (0, K.jsx)(Dp, {
						placeholder: "Nome ou ID do Discord",
						value: a,
						onChange: o,
						isClearable: !0,
						onClear: function onClear() {
							return o("");
						}
					}),
					/*#__PURE__*/ (0, K.jsxs)(Sp.View, {
						style: e.filters,
						children: [/*#__PURE__*/ (0, K.jsx)(Filter, {
							icon: "GroupIcon",
							label: "Todos",
							active: !s,
							onPress: function onPress() {
								return c(!1);
							}
						}), /*#__PURE__*/ (0, K.jsx)(Filter, {
							icon: "NitroWheelIcon",
							label: "Com Premium",
							active: s,
							onPress: function onPress() {
								return c(!0);
							}
						})]
					}),
					kp.test(_) && /*#__PURE__*/ (0, K.jsx)(Tp, { children: /*#__PURE__*/ (0, K.jsx)(wp, {
						icon: /*#__PURE__*/ (0, K.jsx)(TableRowAssetIcon, { name: "IdIcon" }),
						label: `Abrir a conta ${_}`,
						subLabel: "Mesmo que ela nunca tenha aberto o HueCord",
						arrow: !0,
						onPress: function onPress() {
							return te(_);
						}
					}) }),
					h && /*#__PURE__*/ (0, K.jsx)(td, { children: h }),
					d !== null && /*#__PURE__*/ (0, K.jsx)(ed, { children: d === 0 ? "Nenhuma conta encontrada." : `${d} ${d === 1 ? "conta" : "contas"}` })
				]
			})
		});
	}
	var K, bp, xp, Sp, Cp, wp, Tp, Ep, Dp, Op, kp, Ap, jp, Mp = s((() => {
		K = N(), ns(), L(), Ko(), I(), Fa(), bp = rd(), xp = /* @__PURE__ */ d(A(), 1), Sp = j(), gu(), cd(), wd(), jl(), Bu(), uu(), ru(), Ql(), nd(), {Stack: Cp, TableRow: wp, TableRowGroup: Tp, Text: Ep, TextInput: Dp} = F, {colors: Op} = M.default, kp = /^\d{17,20}$/, Ap = F.createStyles({
			filters: {
				flexDirection: "row",
				gap: 8
			},
			filter: {
				flexDirection: "row",
				alignItems: "center",
				gap: 6,
				paddingHorizontal: 14,
				paddingVertical: 8,
				borderRadius: 999,
				overflow: "hidden",
				backgroundColor: Op.BACKGROUND_MOD_SUBTLE
			},
			active: { backgroundColor: Op.BACKGROUND_MOD_STRONG }
		}), jp = { borderless: !1 }, n(UsersScreen$1, "UsersScreen");
	})), Np, Pp, AdminScreen, Fp, AuditScreen, Ip, BadgesScreen, Lp, Rp, zp, TeamScreen, Bp, UserScreen, Vp, UsersScreen, Hp, Up = s((() => {
		Np = N(), L(), Yi(), jl(), uu(), AdminScreen = () => Pp ??= (Zd(), f(Hd)), AuditScreen = () => Fp ??= (sf(), f(Qd)), BadgesScreen = () => Ip ??= (Ef(), f(uf)), Rp = /* @__PURE__ */ n(() => Lp ??= (Uf(), f(kf)), "NoticesScreen"), TeamScreen = () => zp ??= (tp(), f(Wf)), UserScreen = () => Bp ??= (vp(), f(np)), UsersScreen = () => Vp ??= (Mp(), f(yp)), Hp = function route(e, t, n, r = {}) {
			return {
				parent: null,
				type: "route",
				IconComponent: function IconComponent() {
					return /*#__PURE__*/ (0, Np.jsx)(TableRowAssetIcon, { name: t });
				},
				useTitle: function useTitle() {
					return Al[e];
				},
				screen: {
					route: Al[e],
					getComponent: n
				},
				...r
			};
		}, registerSettingsItems({
			[H.Admin]: Hp(H.Admin, "ShieldUserIcon", function() {
				return AdminScreen().default;
			}, { usePredicate: useAdminVisible }),
			[H.AdminUsers]: Hp(H.AdminUsers, "GroupIcon", function() {
				return UsersScreen().default;
			}),
			[H.AdminUser]: Hp(H.AdminUser, "UserIcon", function() {
				return UserScreen().default;
			}),
			[H.AdminTeam]: Hp(H.AdminTeam, "ShieldIcon", function() {
				return TeamScreen().default;
			}),
			[H.AdminAudit]: Hp(H.AdminAudit, "ListBulletsIcon", function() {
				return AuditScreen().default;
			}),
			[H.AdminBadges]: Hp(H.AdminBadges, "BadgeIcon", function() {
				return BadgesScreen().default;
			}),
			[H.AdminNotices]: Hp(H.AdminNotices, "AnnouncementsIcon", function() {
				return Rp().default;
			})
		}), addSettingsItemToSection("HUECORD", H.Admin);
	}));
	//#endregion
	//#region src/plugins/start/admin/index.ts
	function discordVersion$1() {
		try {
			return $i.getConstants().Version;
		} catch {
			return;
		}
	}
	var Wp, Gp = s((() => {
		ir(), Yi(), ra(), V(), kl(), jl(), Bl(), ru(), iu(), Wp = {
			id: H.Admin,
			icon: "ShieldUserIcon",
			label: Al[H.Admin],
			route: Al[H.Admin],
			order: 90
		}, n(discordVersion$1, "discordVersion"), registerInternalPlugin(Vl, {
			jsonStorage: {
				load: !0,
				default: { sessions: {} }
			},
			async start({ jsonStorage: e, cleanup: t }) {
				var n = await e.get(), r = {
					sessions: n.sessions ?? {},
					staff: Array.isArray(n.staff) ? n.staff : []
				}, i = function store(t) {
					r = {
						...r,
						...t
					}, e.set(r, !0);
				}, a = createAdminState({
					...r,
					save: function save(e) {
						return i({ sessions: e });
					},
					saveStaff: function saveStaff(e) {
						return i({ staff: e });
					}
				});
				zl.state = a;
				var o = createAccountWatcher({
					state: a,
					currentUser: $l,
					report: function report({ id: e, username: t }) {
						return Rl.reportUsage({
							...eu(),
							userId: e,
							username: t,
							version: "1.0.21",
							discordVersion: discordVersion$1()
						});
					},
					endSession: function endSession({ token: e }) {
						Rl.panel(e).logout().catch(function() {});
					}
				});
				zl.watcher = o;
				var s, c = function updateShortcut() {
					a.get().visible ? s ??= addSettingsShortcut(Wp) : (s?.(), s = void 0);
				};
				t(a.subscribe(c), function() {
					return s?.();
				}), c(), rr.subscribe("CONNECTION_OPEN", o.connected), rr.subscribe("LOGOUT", o.left), t(function() {
					o.stop(), rr.unsubscribe("CONNECTION_OPEN", o.connected), rr.unsubscribe("LOGOUT", o.left), zl.state = void 0, zl.watcher = void 0;
				}), o.connected();
				var l = isSettingsModulesLoaded();
				onSettingsModulesLoaded(function() {
					Up(), l && refreshSettings();
				});
			}
		});
	})), Kp = {
		id: "huecord.message-fix",
		name: "Correção de envio de mensagens",
		description: "Garante que cada mensagem enviada tenha um identificador, evitando falhas no envio.",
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
		return (BigInt(e) - qp << 22n).toString();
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
	var qp, Jp = s((() => {
		qp = 1420070400000n;
	})), Yp = s((() => {
		T(), V(), zo(), Jp(), registerInternalPlugin(Kp, { start({ cleanup: e }) {
			e(lazyModule(w("sendMessage", "receiveMessage")).instead("sendMessage", function(e, t) {
				return t.apply(this, withNonceArgs(e, Date.now()));
			}));
		} });
	})), Xp, Zp = s((() => {
		Xp = "data:image/webp;base64,UklGRhINAABXRUJQVlA4TAYNAAAvn8AnACbL0/+btub8gW3btm3btm3btm3bdve9e61zzl3r3GmcrGDWdeK0u9/K1HirMXOfVM9iGze2b2xjapuj1o5t21ZrFmPFztBor9iZddVt7li7eha09wneVXFGxtnRibFjnuCtUzs4wewXzLpO3eD2G+cEs56lbu2wIQYAQDA5fbZt27Zt27btUhiACPP/waFB/Yco2Wrd5iJFMpJVkG296QcUjEGyRxtLH4VgUAgWvFAsFMR5NNkBLxSHwnCQWoFo5I9EvgjkA0feMOQFQzgcC0aW1KRQZTS5SBOyIDTyhSNPaOUOqbxgVQAKRRJQMp3l8FixSNUoVa1KZ12iYrHK5bMUBosiokAUwmYekIotKQVPBjha0AkUgUf5AtVj6TaT21P7Blt61EvGf/+k/z/Z/ytpgvePdsngK/fSubbTW5+tKxLp3j4npgnpzS+6yoNmRnl8NuGdHls30imA0qR/n0CA0ijn3KRp/1QoVMiMRQX31vxLOvkh8IOWIjPowgwSaJLfT/x7/yR/z9AQdGYlCAKJNMTarcW3YrEijuGNES4M80L127u/sfXEND8DN4lZiqSBZm7ENcWSaUa8LpIQK4HKlqMz8jmJHAYeEktkjH7NQfaYEPEmqJpZHIWtxnbMewAsC5KEEm8f9/kblkSnGVK95nMUecMq9NLLuJGfJb7sCvJbjLmRfexHmg+NzAtaKvcObsipUq5Bl06I6fhHE/eDS/LHLaxkuh9g6G1q0MjO8AamyBsOtd3MAsQZTmVLmZYy9NZ9Dd1N7TrMb+uJbSW2+209vtm7rl2fAw+18RzKJCxDjwN0WtwiiQgI+pta849Drg2MufruJvr+JjvIbb3W/sRJC8IgZjtm7uCa2TTtNULXr0Cgui095bQTfF7BwDYjMPwhVcg0s6Q7F9fygFbDzp7w+xDHvU8MYLzX99q9Bp1dOpuG48QMjatCQarUjKy2GSmVyV/02L5xngFguEgcWDOBCYQkxZBGJDuAhY8NtvJL9+hz8kMiKlRXzyPKVcEjTrhEGht29bQAOkZSxqCr6mkReotQ0wrDo4/+QVzHvSZw6OMu6USk+80BV6XhRKpWqufOAVgMxxxg6mLIyCpo9cFiSNgkLpsfoN+xl4jlBS3N0w6JCx7OUZlUvfcPwI9zw+5ymjXodCKYOswuGM8YXPQfmQGZJK+IlL5YLfp+Le5b9sMiZbJJpZNpt3gtxlsAHRX2Qg5Xk0xkaYu2UpvAxLgzlsxgjD7HDfE8jI/D6LfUpGszI0lVE6GZq1JopGMgjnHD7TNrRNLW3mpph8b6fkZOzQNSgid1X2zfopfOYaJxGHhuLcQpK8HpuLDYau+kuJE0QWKklQ+8tgOWjrrumxegC2Lmn2HvWMDRiLwVnM/cuGeAYVwL4ZlZ0BSPVSBUFouh8cY8Q6xvjIrcwFWPtRlGfFa1QmF6XDTEh9kGLLTCv5orqAjqI7ZSj6XRGxgsUjQJBqeGZ/4T4qhfgOz7INK/itOgm/qtpNLCCzwI/KgynZbOxJQR5Si5XADwSDCR3mZqca5Wfdu0sJYccm2EZ0F/E6dpHEWGgVKGK3gkWJQH0D9q6RctHI9QlA5eU/5BNGFsjFtS06SGohgyT4rSEdzFETCCHQLbv9x7xGOAIV9464mlokBunHQOhipSs64drCKDzJ0y1j0piTRHSi8dx7hbAseWThApkc6RMju2msOrW2g1j//+0lhM4zQ0uW0kFvyI77S0Lup5+EMApV+5i18BSjdxUcBBMIp0WlxTUBBeIEUZMnbG3WRwLO7O/CyR4qzvkd3FP1mcJZKf3V3D0rW0u4OljG6iDDYzOfn0VmMDceSeLzguavm1wBCBdusudouqD691oYp9XAR+WId4EF3yQqNdozOl9gNOHeQaHdDUQG/dU7J0fdzXp+aPAuFAOA06Gm2GoBqVwiotkLEKRUK61zg0GxzSAQ/uBSyl8lv/sNRogabaPbYO/EqRfxwi7GPTW6jyNWp7KpUeyDWexBgi0jNzSLK596vMzWCoTTI0jR5oPGv/E4OlvMxO+DLjCUr5/dCUb0xBE4SzJSUYXFSQZPGs5QvIQEmz7zHCaYKWcYg5gCllepBPku3y48rwyDmkRhVU+44QV162lliSlzJwWPAr8WBHpQ21Gxttj34V5AQHdEUQsIhCdx2ybJTJ6ULUuMC4z4CukOmExVNpcHKlZkM1f72haWThiVQMjkYuQThbUl7HE/tn2iDMq6IJTfqGXIIwt4PmrM/Wjkob5FQ1aRttMTsvn6MSyxlGcjL4REx6hH5HTjuU6gYdKu3Cnl1kboQOx2YjmNEYfBUk5zjPL54Cg3uEQ+cEqIDtBgV2cGiPoIWKwGPkU4AphBrxGBGKkhrT7eaMiOg/1jTNAzAYcp3F5qrN2G7QXIv9FpgniGYqRzw6jPtKKqkbeaRkBsd/B3TFg+l76Jh0F56TJ1Dt66LTvU8FSSFruTwyZHh9R1v1DLrlJumeQZjt5xadgVcu0xqSUM5YxWIBYAY3xH88KYpBdWqFSSG8BDAl5qcTK6CNZh3GtlVSOCuKq9KJl6Ko09TJIYhf3IFOvIv8RawSsbwlS/VqEcuStVy+0IJWprOg9rKLFrS6jxB4ZI+bQDrOvgams1/ornFov/ChrJLcmgXSrw61cYjCfpVnDjAx0q+O90pJdEY4sVnjEOsgGPvxxZFhROkblxSOw1sQpQguj8rwqZD1GcgW49SN69JKZzELIvUAU2cSC4XZTnrRpqceS1M4Lg7UoGl0XNxl5ciNi4XzVnRe0X52aZxXLIDOK25tCnLzsk8AovkgC0c06n58fQ4OnROcNSzJzWuLJPIywBTsCT9fGpMR6ua1xZGZgoh9DJJLjzJHb71D1wXeSt+6wJnRdYEBZya5tCzMc6MZe+lcQFIGp/PKoinbMYWmEUxANzp3mvD0qcKSu7kMMFwKQQo9B219GnWNI2iCatdhanTV4ownX5LsumgbyYW4UvfnRThNkL6+hkZbzFXR+iY2tMMsAC8RpmldOfZHC5X5CgFJdl8jMtjC6OU2AxRBrLQy2uiOcAgnvi3UmGcw+xq3WENSs68R/FScgfL6YKT3NaJGsWScQ2dKnCJveFEDgS4J6PrspTIZIR9siNlXq9XQtiAHl/vsiEB+6KJy+NzEBu/HULa9TH+xGopSsS+pGa9HK2yi378oKCnY110fsw07ZTol+7othgejyMqJIfmgJDpPiO6Ls6PZFOyLq75sWSxdGWYpm8sg1zQKggXQCRQ89QgG+XMFIf4cYMpQMZqlgUL8cZjvaPd5w4tHyZ7L0FRnZbSW2V6PkBGlAqp9XNy5lg3TBeFzLbmC62q4cy31WluZTgPLWRunzEvTiSrzyfQvgB/A5VCRgluWPPlFgaHqbInouar0mrRiaAlsjgsQ7xLcO4sCzGJ1WzpdRIl94TVqOwtj6AtQi65toWn0uPRzoyydwTPTOZEa5zJ9PgYYv52ZBV2nXu1u64dxFrSR3DUMAkqpS9rNhQZw8SPHOGXHXkOhacEP6A3nu1AgyXOJpdUuqweWjgo+9CZF4GFQBk1GiiHhtdhzqy+uXKb0a6lJa6iSnm3ItcGPnvxMODgcVCk8FV4SnYtgo/qJeF7QkjLJHrqaw2guOFmwPuVPPkGlQcc+cI7pMOQm1WsUiKlJEpFq0H7Q7wAYpk7HeuSPAaFpVDrntS7O1Z/vj1PFuBr11A5ExuxPreziXP0if5pKaBqdLna67+EcYwDdNq5SiYJ2hqpytzlSXdKOZft2HBjD+SE33mMOQbHhhPYqrI4WAOx2vmJIsG2DC+kyiUshM6bKA1L3nmubCgFxthanOnlQ0Gx4EgrsH8AP+MhlHjHDrmLmVGkhrgqEVB5KC5hrnG6xTku3CODF9APMHzTotn3iPHdwVa3QRcFiuEgiI+VGB6tRq41umGmbCNlBscEVTtJ7746lkAtvgjTdmU3OqbfLmuoWvwSI61h1Faq/fqRT/tN9496z3xUa984STflmv+svMNv9fqKoND8DPLeH1qXawitMFu1a9P04AL8LA8q45cZmRtxi4CK2yD98XmK8yFX7hlc9BoBfd23lGUfIr8jryuruJzs7giO511h9hswNsm8CZ/SZFKaf8c4r9yfHEN5kcSzSnI3ekwLAPGUggh1j1RfZQW+znOUi00ltOjBPQF5wd6Fb8USJhtn6TqUy6QRVr7Q8jjihqhTa8fD7KJ+O0izahWE0gwR6y6/Pyp2Iyr3W6N3niNVbjc1uN4U1ncUazW57tvmP9gInfC2vts6XIuQzg8VTeMmXdlbaI774hLhgmvvNtvYK1SiVmmn6QqrUvJ2k4IbPcYKiBBo/VblUZz3X/va3mX1WLlO5PKaKTMcMG1wkF/97gUuh8pARXCNsJ1DYF4yEuOpiqJJM3MqlVBNISs61ZI82hj40";
	}));
	//#endregion
	//#region src/plugins/start/notices/notices.ts
	function parseNotice(e) {
		if (typeof e != "object" || !e) return null;
		var t = e;
		return !Number.isInteger(t.id) || typeof t.body != "string" || typeof t.kind != "string" || !Qp.has(t.kind) || typeof t.createdAt != "number" || !Number.isFinite(t.createdAt) ? null : {
			id: t.id,
			title: $p(t.title),
			body: t.body,
			link: $p(t.link),
			kind: t.kind,
			createdAt: t.createdAt
		};
	}
	function parseNotices(e) {
		var t = e?.notices;
		if (!Array.isArray(t)) throw Error("Resposta de avisos inválida");
		var n = [];
		for (var r of t) {
			var i = parseNotice(r);
			i && n.push(i);
		}
		return n;
	}
	function mergeNotices(e, t) {
		var n = /* @__PURE__ */ new Map();
		for (var r of e) n.set(r.id, r);
		for (var i of t) n.set(i.id, i);
		return [...n.values()].sort(em);
	}
	function latestId(e) {
		var t = 0;
		for (var { id: n } of e) n > t && (t = n);
		return t;
	}
	function unreadCount(e, t) {
		var n = 0;
		for (var { id: r } of e) r > t && n++;
		return n;
	}
	function freshNotices(e, t) {
		var n = latestId(e);
		return t.filter(function(e) {
			return e.id > n;
		});
	}
	async function collectNotices(e, t, n) {
		for (var r = [], i, a = 0; a < n; a++) {
			var o = await e(i);
			r = mergeNotices(r, o);
			var s = latestId(o);
			if (o.length < t || s <= (i ?? 0)) break;
			i = s;
		}
		return r;
	}
	var Qp, $p, em, tm = s((() => {
		Qp = /* @__PURE__ */ new Set(["notice", "update"]), $p = function optionalText(e) {
			return typeof e == "string" && e ? e : null;
		}, em = function byDate(e, t) {
			return e.createdAt - t.createdAt || e.id - t.id;
		};
	}));
	//#endregion
	//#region src/plugins/start/notices/api.ts
	async function getJson(e) {
		var t = new AbortController(), n = setTimeout(function() {
			return t.abort();
		}, xr);
		try {
			var r = await fetch(e, { signal: t.signal });
			if (!r.ok) throw Error(`HTTP ${r.status}`);
			return await r.json();
		} finally {
			clearTimeout(n);
		}
	}
	async function fetchRevision() {
		var e = (await getJson(`${vr}/revision`))?.revision;
		if (typeof e != "string") throw Error("Revisão dos avisos inválida");
		return e;
	}
	var nm, im, am = s((() => {
		Or(), tm(), nm = async function fetchPage(e) {
			return parseNotices(await getJson(e ? `${vr}?after=${e}` : vr));
		}, im = function fetchAllNotices() {
			return collectNotices(nm, 50, 20);
		};
	}));
	//#endregion
	//#region src/plugins/start/notices/guard.ts
	function pathOf(e) {
		return e.split(/[?#]/)[0].replace(/^[a-z]+:\/\/[^/]+/i, "");
	}
	function targetsFakeIds(e) {
		return pathOf(e).split("/").some(function(e) {
			return om.has(e);
		});
	}
	function withoutFakeChannel(e, t) {
		return e.filter(function(e) {
			return t(e) !== Cr;
		});
	}
	function filterBody(e, t) {
		var { read_states: n, channel_ids: r } = t;
		if (Array.isArray(n)) {
			var i = withoutFakeChannel(n, function(e) {
				return e?.channel_id;
			});
			return i.length === n.length ? { action: "pass" } : i.length ? {
				action: "replace",
				options: {
					...e,
					body: {
						...t,
						read_states: i
					}
				}
			} : {
				action: "resolve",
				response: sm(204)
			};
		}
		if (Array.isArray(r)) {
			var a = withoutFakeChannel(r, function(e) {
				return e;
			});
			return a.length === r.length ? { action: "pass" } : a.length ? {
				action: "replace",
				options: {
					...e,
					body: {
						...t,
						channel_ids: a
					}
				}
			} : {
				action: "resolve",
				response: sm(200, [])
			};
		}
		return { action: "pass" };
	}
	function planRequest(e, t) {
		var n = typeof t == "object" && t ? t : null, r = typeof t == "string" ? t : n?.url;
		if (typeof r != "string") return { action: "pass" };
		if (targetsFakeIds(r)) return lm(e, r) ? {
			action: "resolve",
			response: sm(200),
			closed: !0
		} : um(r) ? {
			action: "resolve",
			response: sm(204)
		} : {
			action: "reject",
			response: sm(404, cm)
		};
		var i = n?.body;
		return n && typeof i == "object" && i ? filterBody(n, i) : { action: "pass" };
	}
	var om, sm, cm, lm, um, dm = s((() => {
		Or(), om = /* @__PURE__ */ new Set([Cr, Sr]), sm = function respond(e, t = null) {
			return {
				ok: e < 400,
				hasErr: e >= 400,
				status: e,
				body: t,
				text: "",
				headers: {}
			};
		}, cm = {
			message: "Unknown Channel",
			code: 10003
		}, lm = function isChannelDelete(e, t) {
			return e === "del" && pathOf(t).replace(/\/+$/, "").endsWith("/channels/10871635972190210");
		}, um = function isHarmless(e) {
			return /\/(ack|typing)\/?$/.test(pathOf(e));
		};
	}));
	//#endregion
	//#region src/plugins/start/notices/messages.ts
	function noticeContent(e) {
		var t = xm(e);
		return [t && `**${t}**`, e.body].filter(Boolean).join("\n");
	}
	function noticeMessage(e) {
		return {
			id: bm(e),
			channel_id: Cr,
			type: pm,
			content: noticeContent(e),
			author: ym,
			timestamp: new Date(e.createdAt).toISOString(),
			edited_timestamp: null,
			flags: 0,
			tts: !1,
			pinned: !1,
			mention_everyone: !1,
			mentions: [],
			mention_roles: [],
			attachments: [],
			embeds: [],
			components: e.link ? [Sm(e.link)] : []
		};
	}
	function noticeMessages(e) {
		return e.map(noticeMessage).sort(Cm);
	}
	function channelPayload(e) {
		var [t] = noticeMessages(e);
		return {
			id: Cr,
			type: fm,
			name: "",
			flags: 0,
			recipients: [ym],
			last_message_id: t?.id ?? null
		};
	}
	function ackMessageId(e, t) {
		return noticeMessages(e.filter(function(e) {
			return e.id <= t;
		}))[0]?.id ?? "10871635972190210";
	}
	var fm, pm, mm, hm, gm, _m, vm, ym, bm, xm, Sm, Cm, wm = s((() => {
		Or(), Nr(), fm = 1, pm = 0, mm = 1, hm = 2, gm = 5, _m = "Abrir link", vm = "Nova versão do HueCord", ym = {
			id: Sr,
			username: "huecord",
			global_name: "HueCord",
			discriminator: "0000",
			avatar: "huecord",
			bot: !0,
			system: !0,
			public_flags: 0
		}, bm = function noticeMessageId(e) {
			return snowflakeAt(e.createdAt, e.id);
		}, xm = function noticeTitle(e) {
			return e.title ?? (e.kind === "update" ? vm : null);
		}, Sm = function linkButton(e) {
			return {
				type: mm,
				id: 1,
				components: [{
					type: hm,
					id: 2,
					style: gm,
					label: _m,
					url: e
				}]
			};
		}, Cm = function newestFirst(e, t) {
			var n = BigInt(e.id), r = BigInt(t.id);
			return n === r ? 0 : n > r ? -1 : 1;
		};
	}));
	//#endregion
	//#region src/plugins/start/notices/pin.ts
	function createPinner(e) {
		var t, n, r = function isPinned(t) {
			return t.channelId === e;
		}, i = function isOther(t) {
			return t.channelId !== e;
		};
		return function(e) {
			var [a, o] = e;
			if (n && t?.[0] === a && t[1] === o) return n;
			var s = a.find(r) ?? o.find(r);
			return t = e, n = s ? [[s, ...a.filter(i)], o.filter(i)] : e, n;
		};
	}
	var Tm = s((() => {}));
	//#endregion
	//#region src/plugins/start/notices/dm.ts
	function store(e) {
		try {
			return $s[e];
		} catch {
			return;
		}
	}
	function dispatch(e) {
		rr.dispatch(e).catch(function() {});
	}
	function withoutFakeChannels(e) {
		return Array.isArray(e) ? e.filter(function(e) {
			return !Am(e?.id);
		}) : e;
	}
	function withoutFakeMessages(e) {
		return Array.isArray(e) ? e.filter(function(e) {
			return !Am(e?.channel_id);
		}) : e;
	}
	function installFakeDm(e) {
		var t = [], n, r, i;
		function loadMessages({ notices: e }) {
			dispatch({
				type: "LOAD_MESSAGES_SUCCESS",
				channelId: Cr,
				messages: noticeMessages(e),
				isBefore: !1,
				isAfter: !1,
				hasMoreBefore: !1,
				hasMoreAfter: !1,
				limit: 50,
				jump: void 0,
				isStale: !1
			});
		}
		function acknowledge({ notices: e, lastReadId: t, unread: n }) {
			dispatch({
				type: "MESSAGE_ACK",
				channelId: Cr,
				messageId: ackMessageId(e, t),
				manual: !1,
				newMentionCount: n
			});
		}
		function remove() {
			r = void 0, Fm() && dispatch({
				type: "CHANNEL_DELETE",
				channel: {
					id: Cr,
					guild_id: void 0,
					parent_id: void 0
				}
			});
		}
		function inject(e, t) {
			var n = t(channelPayload(e.notices));
			if (n) {
				dispatch({
					type: "CHANNEL_CREATE",
					channel: n
				});
				var i = e.notices[e.notices.length - 1];
				i && dispatch({
					type: "MESSAGE_PREVIEWS_LOADED",
					guildId: null,
					messages: [noticeMessage(i)]
				}), acknowledge(e), r = e;
			}
		}
		function sync() {
			i = void 0;
			var t = n;
			if (t && Mm() && Nm()) {
				var a = e.get();
				if (!a.visible) {
					remove();
					return;
				}
				(r !== a || !Fm()) && inject(a, t), Pm() && open();
			}
		}
		function schedule() {
			i === void 0 && (i = setTimeout(sync, 0));
		}
		function open() {
			e.markRead();
			var t = e.get();
			loadMessages(t), acknowledge(t);
		}
		function reset() {
			r = void 0, schedule();
		}
		function selected(e) {
			Am(e.channelId) && schedule();
		}
		t.push(e.subscribe(schedule)), rr.subscribe("CONNECTION_OPEN", reset), t.push(function() {
			return rr.unsubscribe("CONNECTION_OPEN", reset);
		}), rr.subscribe("CONNECTION_RESUMED", schedule), t.push(function() {
			return rr.unsubscribe("CONNECTION_RESUMED", schedule);
		}), rr.subscribe("CHANNEL_SELECT", selected), t.push(function() {
			return rr.unsubscribe("CHANNEL_SELECT", selected);
		}), t.push(lazyModule(w("createChannelRecordFromServer", "castChannelRecord")).use(function(e) {
			n = function createRecord(t) {
				return e.createChannelRecordFromServer(t);
			}, schedule();
		}));
		var a = lazyModule(w("fetchMessages", "jumpToMessage", "sendMessage"));
		t.push(a.instead("fetchMessages", function(e, t) {
			return Am(e[0]?.channelId) ? (open(), Promise.resolve(!0)) : t.apply(this, e);
		}), a.instead("sendMessage", function(e, t) {
			return Am(e[0]) ? Promise.resolve() : t.apply(this, e);
		}));
		var o = function guardRequest(t) {
			return function(n, r) {
				var i = planRequest(t, n[0]);
				switch (i.action) {
					case "pass": return r.apply(this, n);
					case "replace": return r.apply(this, [i.options, ...n.slice(1)]);
					case "resolve": return i.closed && e.hide(), Promise.resolve(i.response);
					case "reject": return Promise.reject(i.response);
				}
			};
		}, s = lazyModule(w("HTTP", "getAPIBaseURL")), c = s.prop("HTTP");
		for (var l of Em) t.push(s.instead(l, o(l), { optional: !0 }), c.instead(l, o(l), { optional: !0 }));
		var u = lazyModule(w("getUserAvatarURL", "getUserAvatarSource"));
		t.push(u.instead("getUserAvatarURL", function(e, t) {
			return jm(e[0]) ? Xp : t.apply(this, e);
		}), u.instead("getUserAvatarSource", function(e, t) {
			return jm(e[0]) ? km : t.apply(this, e);
		}), lazyModule(w("getUserAvatarURL", "isDataUri")).instead("getUserAvatarURL", function(e, t) {
			return jm(e[0]) ? Xp : t.apply(this, e);
		}));
		var d = lazyModule(w("putOne", "putMany", "deleteManySyncUnsafe"));
		t.push(d.instead("putOne", function(e, t) {
			if (!Am(e[0]?.id)) return t.apply(this, e);
		}), d.instead("putMany", function([e, ...t], n) {
			return n.apply(this, [withoutFakeChannels(e), ...t]);
		})), t.push(getStore("ReadStateStore", function(e) {
			t.push(instead(e, "getAllReadStates", function(t, n) {
				return withoutFakeReadStates(Reflect.apply(n, e, t));
			}));
		}));
		var f = createPinner(Cr);
		t.push(getStore("PrivateChannelSortStore", function(e) {
			t.push(instead(e, "getSortedChannels", function(t, n) {
				return f(Reflect.apply(n, e, t));
			}));
		}));
		var p = lazyModule(w("handleLoadMessagesSuccess", "handleMessagePreviewsLoaded", "replaceChannel"));
		t.push(p.instead("handleLoadMessagesSuccess", function(e, t) {
			if (!Am(e[0]?.channelId)) return t.apply(this, e);
		}), p.instead("handleMessagePreviewsLoaded", function([e, ...t], n) {
			return n.apply(this, [{
				...e,
				messages: withoutFakeMessages(e?.messages)
			}, ...t]);
		})), t.push(lazyModule(w("ChatInputGuardContainer", "default")).use(function({ default: e }) {
			return beforeJSX(e, function(e) {
				var [t, n, r] = e;
				return n?.type !== "simple-action" || !Pm() ? e : [
					t,
					{
						...n,
						message: Dm,
						subtext: Om
					},
					r
				];
			});
		}));
		var m = function dropFakeChannel(e) {
			return Am(e.channelId) ? void 0 : e;
		};
		return t.push(onFluxEventDispatched("CALL_CONNECT", m), onFluxEventDispatched("VOICE_CHANNEL_SELECT", m), onFluxEventDispatched("CALL_CONNECT_MULTIPLE", function(e) {
			return Array.isArray(e.channelIds) ? {
				...e,
				channelIds: e.channelIds.filter(function(e) {
					return !Am(e);
				})
			} : e;
		})), function() {
			for (i !== void 0 && clearTimeout(i), i = void 0, n && Mm() && remove(); t.length;) try {
				t.pop()();
			} catch {}
		};
	}
	var Em, Dm, Om, km, Am, jm, Mm, Nm, Pm, Fm, Im = s((() => {
		ir(), cc(), T(), rn(), Eo(), zo(), Zp(), Or(), dm(), wm(), Tm(), Ir(), Em = [
			"get",
			"post",
			"put",
			"patch",
			"del"
		], Dm = "Esta é a conversa oficial do HueCord.", Om = "Aqui chegam avisos e novidades do app. Não é possível responder.", km = { uri: Xp }, Am = function isFakeChannel(e) {
			return e === Cr;
		}, jm = function isFakeUser(e) {
			return e?.id === Sr;
		}, Mm = function isLoggedIn() {
			return !!store("UserStore")?.getCurrentUser();
		}, Nm = function isConnected() {
			return store("GatewayConnectionStore")?.isConnected() === !0;
		}, Pm = function isViewing() {
			return Am(store("SelectedChannelStore")?.getChannelId());
		}, Fm = function channelExists() {
			return !!store("ChannelStore")?.getChannel(Cr);
		};
	})), Lm = {
		id: "huecord.notices",
		name: "Avisos do HueCord",
		description: "Mostra a conversa HueCord, com avisos e novidades da equipe. Ela só existe no app e não dá para responder.",
		i18n: { en: {
			name: "HueCord Notices",
			description: "Shows the HueCord conversation with notices and updates from the team. It only exists in the app and can't be replied to."
		} },
		author: { name: "HueCord" },
		icon: "AnnouncementsIcon",
		essential: !0,
		dependencies: { "huecord.settings": {} }
	};
	//#endregion
	//#region src/plugins/start/notices/state.ts
	function createNoticesState(e, t) {
		var n = e, r = snapshotOf(n), i = /* @__PURE__ */ new Set();
		function snapshotOf({ notices: e, lastReadId: t, hiddenUpTo: n }) {
			return {
				notices: e,
				lastReadId: t,
				unread: unreadCount(e, t),
				visible: latestId(e) > n
			};
		}
		function commit(e) {
			n = e, r = snapshotOf(e), t(e);
			for (var a of i) a();
		}
		return {
			get: function get() {
				return r;
			},
			subscribe(e) {
				return i.add(e), function() {
					i.delete(e);
				};
			},
			replace(e) {
				if (n.seeded && Rm(n.notices, e)) return [];
				var t = n.seeded ? freshNotices(n.notices, e) : [];
				return commit({
					...n,
					notices: e,
					seeded: !0
				}), t;
			},
			markRead() {
				var e = latestId(n.notices);
				e <= n.lastReadId || commit({
					...n,
					lastReadId: e
				});
			},
			hide() {
				commit({
					...n,
					hiddenUpTo: latestId(n.notices)
				});
			}
		};
	}
	var Rm, zm = s((() => {
		tm(), Rm = function sameNotices(e, t) {
			return e.length === t.length && e.every(function(e, n) {
				var r = t[n];
				return e.id === r.id && e.title === r.title && e.body === r.body && e.link === r.link && e.kind === r.kind && e.createdAt === r.createdAt;
			});
		};
	}));
	//#endregion
	//#region src/plugins/start/notices/sync.ts
	function createNoticesSync({ fetchRevision: e, fetchNotices: t, onNotices: n, onError: r, fallbackInterval: i, now: a = Date.now }) {
		var o, s = !1, c = null, l = -Infinity, u = !1;
		async function round(r) {
			var o = await e().catch(function() {
				return null;
			});
			(o === null ? a() - l < i : o === c) && !r || (n(await t()), c = o, l = a());
		}
		async function run(e) {
			try {
				await round(e), u = !1;
			} catch (e) {
				u || r(e), u = !0;
			}
		}
		async function loop(e) {
			for (await run(e); s;) s = !1, await run(!0);
		}
		return function(e = !1) {
			return o ? (s ||= e, o) : (o = loop(e).finally(function() {
				o = void 0;
			}), o);
		};
	}
	var Bm = s((() => {}));
	//#endregion
	//#region src/plugins/start/notices/format.ts
	function formatNoticeDate(e) {
		var t = new Date(e);
		return `${Vm(t.getDate())}/${Vm(t.getMonth() + 1)}/${t.getFullYear()} às ${Vm(t.getHours())}:${Vm(t.getMinutes())}`;
	}
	function unreadLabel(e, t) {
		return t <= 0 ? e : `${e} (${t > 99 ? "99+" : t})`;
	}
	var Vm, Hm = s((() => {
		Vm = function pad(e) {
			return String(e).padStart(2, "0");
		};
	}));
	//#endregion
	//#region src/plugins/start/notices/hooks.ts
	function useNoticesSnapshot() {
		var { state: e } = Df;
		return (0, Um.useSyncExternalStore)(e?.subscribe ?? Gm, e?.get ?? Km);
	}
	var Um, Wm, Gm, Km, qm = s((() => {
		Um = /* @__PURE__ */ d(A(), 1), Of(), Wm = {
			notices: [],
			lastReadId: 0,
			unread: 0,
			visible: !1
		}, Gm = function subscribeNothing() {
			return function() {};
		}, Km = function readEmpty() {
			return Wm;
		};
	})), Jm = /* @__PURE__ */ l({ default: () => NoticesScreen$1 });
	function OfficialTag() {
		var e = nh();
		return /*#__PURE__*/ (0, Ym.jsx)(Zm.View, {
			style: e.tag,
			children: /*#__PURE__*/ (0, Ym.jsx)(eh, {
				variant: "text-xs/bold",
				color: "text-strong",
				children: "OFICIAL"
			})
		});
	}
	function Author({ subtitle: e }) {
		return /*#__PURE__*/ (0, Ym.jsxs)(Zm.View, {
			style: rh.row,
			children: [/*#__PURE__*/ (0, Ym.jsx)(Zm.Image, {
				source: th,
				style: rh.avatar
			}), /*#__PURE__*/ (0, Ym.jsxs)(Zm.View, {
				style: rh.grow,
				children: [/*#__PURE__*/ (0, Ym.jsxs)(Zm.View, {
					style: rh.name,
					children: [/*#__PURE__*/ (0, Ym.jsx)(eh, {
						variant: "text-md/bold",
						color: "text-strong",
						children: "HueCord"
					}), /*#__PURE__*/ (0, Ym.jsx)(OfficialTag, {})]
				}), /*#__PURE__*/ (0, Ym.jsx)(eh, {
					variant: "text-xs/medium",
					color: "text-muted",
					children: e
				})]
			})]
		});
	}
	function NoticeBubble({ notice: e }) {
		var t = xm(e), { link: n } = e;
		return /*#__PURE__*/ (0, Ym.jsx)(Qm, { children: /*#__PURE__*/ (0, Ym.jsxs)($m, {
			spacing: 8,
			children: [
				/*#__PURE__*/ (0, Ym.jsx)(Author, { subtitle: formatNoticeDate(e.createdAt) }),
				t && /*#__PURE__*/ (0, Ym.jsx)(eh, {
					variant: "text-md/bold",
					color: "text-strong",
					children: t
				}),
				/*#__PURE__*/ (0, Ym.jsx)(eh, {
					variant: "text-md/normal",
					color: "text-default",
					children: e.body
				}),
				n && /*#__PURE__*/ (0, Ym.jsx)(eh, {
					variant: "text-md/semibold",
					color: "text-brand",
					accessibilityRole: "link",
					onPress: function onPress() {
						Zm.Linking.openURL(n).catch(function() {});
					},
					children: n
				})
			]
		}) });
	}
	function NoticesScreen$1() {
		var { notices: e, unread: t } = useNoticesSnapshot(), n = (0, Xm.useRef)(null);
		return (0, Xm.useEffect)(function() {
			t > 0 && Df.state?.markRead();
		}, [t]), /*#__PURE__*/ (0, Ym.jsx)(Zm.ScrollView, {
			ref: n,
			onContentSizeChange: function onContentSizeChange() {
				return n.current?.scrollToEnd({ animated: !1 });
			},
			children: /*#__PURE__*/ (0, Ym.jsxs)(Page, { children: [
				/*#__PURE__*/ (0, Ym.jsx)(Author, { subtitle: "Avisos e novidades da equipe do HueCord" }),
				e.length === 0 ? /*#__PURE__*/ (0, Ym.jsx)(eh, {
					variant: "text-md/medium",
					color: "text-muted",
					children: "Nenhum aviso por enquanto."
				}) : e.map(function(e) {
					return /*#__PURE__*/ (0, Ym.jsx)(NoticeBubble, { notice: e }, e.id);
				}),
				/*#__PURE__*/ (0, Ym.jsx)(eh, {
					variant: "text-sm/medium",
					color: "text-muted",
					children: "Não é possível responder a esta conversa."
				})
			] })
		});
	}
	var Ym, Xm, Zm, Qm, $m, eh, th, nh, rh, ih = s((() => {
		Ym = N(), bs(), Ko(), I(), Xm = /* @__PURE__ */ d(A(), 1), Zm = j(), Zp(), Hm(), qm(), Of(), wm(), {Card: Qm, Stack: $m, Text: eh} = F, th = { uri: Xp }, nh = F.createStyles({ tag: {
			borderRadius: 4,
			paddingHorizontal: 6,
			paddingVertical: 1,
			backgroundColor: M.default.colors.BACKGROUND_MOD_SUBTLE
		} }), rh = Zm.StyleSheet.create({
			avatar: {
				width: 40,
				height: 40,
				borderRadius: 20
			},
			row: {
				flexDirection: "row",
				alignItems: "center",
				gap: 12
			},
			name: {
				flexDirection: "row",
				alignItems: "center",
				gap: 6
			},
			grow: { flex: 1 }
		}), n(NoticesScreen$1, "NoticesScreen");
	})), ah, oh, NoticesScreen, sh = s((() => {
		ah = N(), L(), Yi(), Or(), Hm(), qm(), NoticesScreen = () => oh ??= (ih(), f(Jm)), registerSettingsItems({ [Tr.Notices]: {
			parent: null,
			type: "route",
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, ah.jsx)(TableRowAssetIcon, { name: "AnnouncementsIcon" });
			},
			useTitle: function useTitle() {
				return unreadLabel(Dr, useNoticesSnapshot().unread);
			},
			screen: {
				route: Er,
				getComponent: function getComponent() {
					return NoticesScreen().default;
				}
			}
		} }), addSettingsItemToSection("HUECORD", Tr.Notices);
	}));
	//#endregion
	//#region src/plugins/start/notices/index.ts
	function announce(e) {
		var [t] = e;
		t && zs.open(wr, {
			text: e.length === 1 ? `HueCord: ${xm(t) ?? "novo aviso"}` : `HueCord: ${e.length} avisos novos`,
			icon: {
				type: "avatar",
				src: Xp,
				alt: "HueCord"
			}
		});
	}
	function restore(e) {
		return {
			notices: Array.isArray(e?.notices) ? e.notices : [],
			lastReadId: e?.lastReadId ?? 0,
			hiddenUpTo: e?.hiddenUpTo ?? 0,
			seeded: e?.seeded ?? !1
		};
	}
	var ch, lh, uh = s((() => {
		Bs(), ir(), Yi(), V(), ch = j(), Zp(), am(), Or(), Im(), Of(), wm(), zm(), Bm(), lh = {
			notices: [],
			lastReadId: 0,
			hiddenUpTo: 0,
			seeded: !1
		}, registerInternalPlugin(Lm, {
			jsonStorage: {
				load: !0,
				default: lh
			},
			async start({ jsonStorage: e, cleanup: t, logger: n }) {
				var r = createNoticesState(restore(await e.get()), function(t) {
					e.set(t, !0);
				});
				Df.state = r, t(function() {
					Df.state = void 0, Df.refresh = void 0;
				});
				var i = createNoticesSync({
					fetchRevision,
					fetchNotices: im,
					onNotices: function onNotices(e) {
						return announce(r.replace(e));
					},
					onError: function onError(e) {
						return n.warn("Falha ao buscar os avisos do HueCord", e);
					},
					fallbackInterval: br
				});
				Df.refresh = function() {
					return i(!0);
				};
				var a = function check() {
					ch.AppState.currentState === "active" && i();
				}, o = setInterval(a, yr), s = ch.AppState.addEventListener("change", a);
				rr.subscribe("CONNECTION_OPEN", a), rr.subscribe("CONNECTION_RESUMED", a), t(function() {
					clearInterval(o), s.remove(), rr.unsubscribe("CONNECTION_OPEN", a), rr.unsubscribe("CONNECTION_RESUMED", a);
				}), t(installFakeDm(r)), i(), t(onSettingsModulesLoaded(function() {
					sh();
				}));
			}
		});
	})), dh = {
		id: "huecord.settings",
		name: "Configurações do HueCord",
		description: "Tela de configurações do HueCord.",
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
			return !hh(e);
		});
	}
	var fh, ph, mh, hh, gh = s((() => {
		fh = /* @__PURE__ */ new Set(["Staff Settings", "Novidades"]), ph = /* @__PURE__ */ new Set([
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
		]), mh = function isHiddenSetting(e) {
			return ph.has(e) || e.startsWith("WHATS_NEW");
		}, hh = function isHidden({ label: e, settings: t }) {
			return fh.has(e) || t.some(mh);
		};
	})), q, _h, vh = s((() => {
		q = {
			HueCord: "HueCord",
			HueCordDiscord: "HueCordDiscord",
			HueCordSourceRepository: "HueCordSourceRepository",
			HueCordLicense: "HueCordLicense",
			Reload: "Reload",
			HueCordEnterRecoveryMode: "HueCordEnterRecoveryMode",
			HueCordVersion: "HueCordVersion",
			LoaderVersion: "LoaderVersion"
		}, _h = { [q.HueCord]: "HueCord" };
	})), yh, bh, xh, Sh = s((() => {
		yh = N(), L(), bh = j(), vh(), xh = {
			parent: q.HueCord,
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, yh.jsx)(TableRowAssetIcon, { name: "Discord" });
			},
			useTitle: function useTitle() {
				return "Servidor do Discord";
			},
			useDescription: function useDescription() {
				return "https://discord.gg/AutoQuest";
			},
			onPress: function onPress() {
				bh.Linking.openURL("https://discord.gg/AutoQuest");
			},
			type: "pressable"
		};
	}));
	//#endregion
	//#region src/plugins/start/settings/definitions/HueCordLicenseSetting.tsx
	function LicenseAlert() {
		var { height: e } = (0, Th.useWindowDimensions)(), [t, n] = (0, wh.useState)(null);
		return (0, wh.useEffect)(function() {
			fetch("https://raw.githubusercontent.com/HueCord/huecord/main/LICENSE").then(function(e) {
				if (!e.ok) throw Error(`Failed to fetch license: ${e.statusText}`);
				return e.text();
			}).then(Dh).then(n).catch(function() {
				fetch(ae).then(function(e) {
					return e.text();
				}).then(Dh).then(n).catch(function(e) {
					console.error("Failed to fetch fallback license:", e), n("Não foi possível carregar a licença.");
				});
			});
		}, []), /*#__PURE__*/ (0, Ch.jsx)(F.AlertModal, {
			title: "Licença",
			content: /*#__PURE__*/ (0, Ch.jsx)(Th.ScrollView, {
				fadingEdgeLength: 32,
				style: { height: e * .75 },
				children: /*#__PURE__*/ (0, Ch.jsx)(F.Text, {
					variant: "text-sm/medium",
					color: "text-muted",
					selectable: !0,
					style: { textAlign: "left" },
					children: t ?? "Carregando..."
				})
			}),
			actions: /*#__PURE__*/ (0, Ch.jsx)(F.AlertActionButton, {
				text: "Fechar",
				variant: "secondary"
			})
		});
	}
	var Ch, wh, Th, Eh, Dh, Oh = s((() => {
		Ch = N(), L(), Bs(), I(), wh = /* @__PURE__ */ d(A(), 1), Th = j(), ce(), vh(), Eh = {
			parent: q.HueCord,
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, Ch.jsx)(TableRowAssetIcon, { name: "FileIcon" });
			},
			useTitle: function useTitle() {
				return "Licença";
			},
			onPress: function onPress() {
				R.openAlert("huecord-license", /*#__PURE__*/ (0, Ch.jsx)(LicenseAlert, {}));
			},
			type: "pressable"
		}, Dh = function trimStart(e) {
			return e.replaceAll(/^ +/gm, "");
		};
	})), kh, Ah = s((() => {
		kh = "data:image/webp;base64,UklGRvgFAABXRUJQVlA4TOwFAAAvP8APEAYHbSNJkvnT3vf2CKQiKGDbduxt7ud53qTM0X6ZbRs1tvxbMdu2beX/Otu2bW9Z/s7419n2VgZTk/993veegH5JRtlxgz8cEyjcpGPkU2NBxRRWU9E2FSMUBkNFGfnKGJQWFaWXfKmL43F+1ekK21kSipFPMIiZ5Ha/4am0Te6o11P21gIx8jMaaLa/T7AkkU8eHidxkWP5TWlhiP2IQXbzGSaLwyQutm1c5JNxPMwsZ2oG4SfLyp7HuIRNlPE+bzgR87kpQMlro2Bnc5FLGJex/Ool5zpWZdNmP6XHfMmxuIwTMSVEXyIUXIFxTFr5xIlGGgw3Bavbz0sc45i0vKgA+gph4GbkMsYxL5vEoKgwVm1BZW236UdJLo3UFUBfIBTcjBpyk/KuSVACJXBzVCCQNT2ASaWRugLoIyLkZhQxjqkKQBmB55RBdjUXRUxEda1kT4RcgRrF0TxTIAYvUwZWUkcRE9E7LHKPgR1RQ46jupVAIL0vpMVtKGIauQLYLZoVdEkySnlfAULtnF3RnRNgkFuQYyLaEdgdBl5GjvLMtRwI/ZhGvI0cJdlsBSVXDOyEIsp8NgUhkkFOUaoqp332AXKgYGOl9m2qSssBBUosbKYsIUfXArsg1ADfyhJyVIJQJK14bgbQg5CL8dxkYBADk5CjLIlWIfSMgX2Qo5QZmhg5KMwWNUqfqONKu2i+WPqz8SEh1yJHju4CdkYEX8oSLhsBgxNdKBdHtSslilhS2k4IVZgrb9NnBaAHBiqyhBxNBwbfSEiJHEUcCGfuRhGltH2HzALmyJPQd5oJ1DLMnyhL+Vwg8JUYuBlFlGYMMIiBCkqJ6AQQPkSM5BKKaBoItUxDEWXJBkC/QzLY7yhxVKNBFLyAfOhXQ4A8Mp0KVZqpaY9i4DHkMpptKJDNIF+hxNELQOGRDrh0+jMhp6GIsvnWAErAMD0oi+hCEJ4sXWqnpqv5EeUnDExFqaUNGAWr+V+eiI559uItCjYUZeRoXxAYmIxSy0Rgz8YvpWckw8xDWUTngSYG2k5U3nj8QKHroPpHWu+YdGL8K7t+Q4t5B+eAJgpGaMjI0X6vPL1Fwermy+PoWBBIhutBWUTngPBM1KV725r5zxjYBKWWCjAyLX5BiaOHgT3h6HWF1m2zoMKFKD4RcgRylDSMBAoU1JBL6GvN5JlOuNT+jIE7UJRRt+FAYuAaFFHWbxWgj9QI2zZNxLRnRLNvUFpmaCIQA9siR472AeEZUKiElI8oWEm/jCK6CoQiWVwvyhx1EvodIVUUUcqWwKAoeB45yqLVCP0KmQG+R0nOTC1AKiF7IEeO7gT2FQb2QY4iugUYVGSGmilLsqTPSoR+gzDB17KEy4izGChRRI4eBuHMHC7y9OeVK+1cHy+NbHwi5AjkyNF0GpySWcA8ecjRziActIp46t0rF+C5SQdKLO9vSUaONgZ2FgNnoIiyZJ7lgAJJi6fUdJYONZcBOTCwj5oOtfJK1gUKhFHvohRHLwGFS0I1+wallvcNpsGPiZCbkKMsaVjlTgxsKvOhiO4EQiF6eTV6PpiQQ1DERFQFBneFlKhRIrpZAAY/pAQcgqKMInqZMLjPQAdqlIjetBgI5K0JzY3IZeRolkUIfbBZQB1FjKM/TYEE8sYYZGVvIpeRoy4jgcJTCgp1FDGOudrCEKPk3iiDNDtKD3KMoy4jgMFzCgp11Ch5malqESgmFNlGmRCUAfb3GSaViLqMAKE3KSi8iVzCOGamm401GG4LVlf1FcZlnIj+NAKE3qWgyRWYKOM4ll897gyTjVBss7qKY93hCxHjEsYxL1oMGLxNys7+wLiM48Oj7tIl4ZEP40P9SojB+4SBhV2tH+MSNi5yGY+S2GQcH+Z5awKh8FMGWdPt+jBZ5Bu2Y42LEpaXTYIY/JowyKpKX+BR4uJxMlZ+c7OxEKHwQcogZoyqTnM4XutSd4WttUCEwUcpg8owq6vYV6k6pWNVjFBAxYIPEyZQuE0ERuDzo0zQtE0oAj8E";
	})), jh, Mh = s((() => {
		ca(), Ah(), jh = registerAsset({
			name: "HueCordIcon",
			type: "webp",
			uri: kh
		});
	})), Nh = /* @__PURE__ */ l({ default: () => HueCordSettingScreen$1 });
	function HueCordSettingScreen$1() {
		var { bottom: e } = Pa.useSafeAreaInsets();
		return /*#__PURE__*/ (0, Ph.jsx)(Fh.ScrollView, {
			style: { flex: 1 },
			contentContainerStyle: { paddingBottom: 16 + e },
			children: /*#__PURE__*/ (0, Ph.jsxs)(Rh, {
				spacing: 0,
				children: [/*#__PURE__*/ (0, Ph.jsx)(Fh.View, {
					style: {
						padding: 16,
						paddingBottom: 0
					},
					children: /*#__PURE__*/ (0, Ph.jsx)(DonateCard, {})
				}), /*#__PURE__*/ (0, Ph.jsx)(Fh.View, { children: /*#__PURE__*/ (0, Ph.jsx)(Cc.SettingsList, { node: {
					type: "list",
					sections: [{
						label: "HueCord",
						settings: [
							q.HueCordVersion,
							q.LoaderVersion,
							q.HueCordDiscord,
							q.HueCordSourceRepository,
							q.HueCordLicense
						]
					}, {
						label: "Ações",
						settings: [q.Reload, q.HueCordEnterRecoveryMode]
					}]
				} }) })]
			})
		});
	}
	function DonateCard() {
		return /*#__PURE__*/ (0, Ph.jsx)(Lh, { children: /*#__PURE__*/ (0, Ph.jsxs)(Rh, {
			spacing: 16,
			children: [/*#__PURE__*/ (0, Ph.jsxs)(Rh, {
				spacing: 6,
				children: [/*#__PURE__*/ (0, Ph.jsx)(zh, {
					variant: "heading-lg/semibold",
					children: "Apoie o HueCord"
				}), /*#__PURE__*/ (0, Ph.jsx)(zh, {
					variant: "text-md/medium",
					children: "Você pode apoiar o desenvolvimento do HueCord fazendo uma doação ou contribuindo!"
				})]
			}), /*#__PURE__*/ (0, Ph.jsxs)(Rh, {
				spacing: 12,
				direction: "horizontal",
				children: [/*#__PURE__*/ (0, Ph.jsx)(Ih, {
					size: "sm",
					icon: getAssetIdByName("HeartIcon"),
					text: "Doar",
					variant: "primary",
					onPress: function onPress() {
						return Fh.Linking.openURL("https://zpaysolution.com/donate/darkmode");
					}
				}), /*#__PURE__*/ (0, Ph.jsx)(Ih, {
					size: "sm",
					icon: getAssetIdByName("HandRequestSpeakIcon"),
					text: "Contribuir",
					variant: "secondary",
					onPress: function onPress() {
						return Fh.Linking.openURL("https://github.com/HueCord/huecord");
					}
				})]
			})]
		}) });
	}
	var Ph, Fh, Ih, Lh, Rh, zh, Bh = s((() => {
		Ph = N(), ca(), I(), wc(), Fa(), Fh = j(), vh(), {Button: Ih, Card: Lh, Stack: Rh, Text: zh} = F, n(HueCordSettingScreen$1, "HueCordSettingScreen");
	})), Vh, Hh, HueCordSettingScreen, Uh, Wh = s((() => {
		Vh = N(), L(), ce(), Mh(), vh(), HueCordSettingScreen = () => Hh ??= (Bh(), f(Nh)), Uh = {
			parent: null,
			type: "route",
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, Vh.jsx)(TableRowAssetIcon, { id: jh });
			},
			useTitle: function useTitle() {
				return "HueCord";
			},
			useTrailing: function useTrailing() {
				return se;
			},
			screen: {
				route: _h[q.HueCord],
				getComponent: function getComponent() {
					return HueCordSettingScreen().default;
				}
			}
		};
	})), Gh, Kh, qh, Jh = s((() => {
		Gh = N(), L(), Kh = j(), vh(), qh = {
			parent: q.HueCord,
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, Gh.jsx)(TableRowAssetIcon, { name: "PaperIcon" });
			},
			useTitle: function useTitle() {
				return "Código-fonte";
			},
			useDescription: function useDescription() {
				return "https://github.com/HueCord/huecord";
			},
			onPress: function onPress() {
				Kh.Linking.openURL("https://github.com/HueCord/huecord");
			},
			type: "pressable"
		};
	})), Yh, Xh, Zh, Qh = s((() => {
		Bs(), wa(), Dn(), Zo(), Yh = lookupGeneratedIconComponent("CopyIcon"), Xh = function CopyableSetting(e, t) {
			return {
				...e,
				useDescription: e.useDescription ?? function() {
					return t();
				},
				type: "pressable",
				onPress() {
					Sa.setString(t()), zs.open("HUECORD_SETTING_COPIED", {
						text: "Copiado para a área de transferência",
						icon: Yh
					});
				}
			};
		}, Zh = function getRNVersion() {
			var { major: e, minor: t, patch: n, prerelease: r } = bn.Platform.constants.reactNativeVersion;
			return `${e}.${t}.${n}${r ? `-${r}` : ""}`;
		};
	})), $h, eg, tg = s((() => {
		$h = N(), L(), ce(), Mh(), vh(), Qh(), eg = Xh({
			parent: q.HueCord,
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, $h.jsx)(TableRowAssetIcon, { id: jh });
			},
			useTitle: function useTitle() {
				return "HueCord";
			}
		}, function() {
			return `${se} (${oe})`;
		});
	})), ng, rg, ig, ag = s((() => {
		ng = N(), L(), ie(), vh(), Qh(), rg = getBridgeInfo(), ig = Xh({
			parent: q.HueCord,
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, ng.jsx)(TableRowAssetIcon, { name: "SendMessageIcon" });
			},
			useTitle: function useTitle() {
				return "Carregador";
			},
			usePredicate: function usePredicate() {
				return !!rg;
			}
		}, function() {
			return `${rg.name} (${rg.version})`;
		});
	})), og, sg, cg = s((() => {
		og = N(), L(), bo(), vh(), sg = {
			parent: q.HueCord,
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, og.jsx)(TableRowAssetIcon, { name: "RetryIcon" });
			},
			useTitle: function useTitle() {
				return "Recarregar app";
			},
			onPress: function onPress() {
				reloadApp();
			},
			type: "pressable"
		};
	})), lg = s((() => {
		Yi(), vh(), Sh(), Oh(), Wh(), Jh(), tg(), ag(), cg(), registerSettingsItems({
			[q.HueCord]: Uh,
			[q.HueCordSourceRepository]: qh,
			[q.HueCordLicense]: Eh,
			[q.HueCordDiscord]: xh,
			[q.Reload]: sg,
			[q.HueCordVersion]: eg,
			[q.LoaderVersion]: ig
		}), registerSettingsSection("HUECORD", {
			label: "HueCord",
			settings: [q.HueCord]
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
		}), fg = !0;
	}
	function remountHookHarness(e) {
		var t = e.props.children;
		if (Array.isArray(t)) {
			var n = t.findIndex(function(e) {
				return e?.type === pg;
			});
			if (n !== -1) {
				var r = [...t];
				return r[n] = /*#__PURE__*/ (0, ug.cloneElement)(t[n], { key: `huecord.${zi.navigator}` }), /*#__PURE__*/ (0, ug.cloneElement)(e, { children: r });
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
				for (var u of Object.values(Ii)) u.index ? l.splice(u.index, 0, u) : l.unshift(u);
				n = c, r = {
					...c,
					sections: l
				};
			}
			return /*#__PURE__*/ (0, ug.cloneElement)(a, { [s]: r });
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
		var t = zi[e];
		return function() {
			var n = zi[e];
			return n !== t && (t = n, !0);
		};
	}
	function useRefresherCallback(e) {
		var t = useReRender();
		(0, ug.useEffect)(function() {
			return zi[e] = t, function() {
				zi[e] = b;
			};
		}, [e, t]);
	}
	function getReactCompilerRuntime() {
		if (_g === void 0) {
			var [e] = lookupModule(jt("c").and(C([gn])), { initialize: !1 });
			_g = e ?? null;
		}
		return _g;
	}
	function applyWithMemoRefresh(e, t, n) {
		if (!n) return Reflect.apply(e, void 0, t);
		var r = instead(yn, "useMemo", mg), i = getReactCompilerRuntime(), a = i ? instead(i, "c", gg) : b;
		try {
			return Reflect.apply(e, void 0, t);
		} finally {
			a(), r();
		}
	}
	function DEBUG_warnUnpatchedModules() {}
	var ug, dg, Renderer, fg, pg, mg, hg, gg, _g, vg = s((() => {
		Bi(), Yi(), _r(), E(), T(), rn(), V(), Dn(), x(), zo(), Ai(), ug = /* @__PURE__ */ d(A(), 1), gh(), Renderer = () => dg ??= (wc(), f(yc)), registerInternalPlugin(dh, { start() {
			onSettingsModulesLoaded(function() {
				lg(), patchSearchableSettingsList(), ye(DEBUG_warnUnpatchedModules);
			}), waitForModuleWithImportedPath("modules/settings/native/renderer/SettingHookHarness.tsx", function(e) {
				pg = e.default;
			}), waitForModuleWithImportedPath("modules/user_settings/core/native/SettingsNavigator.tsx", patchSettingsNavigator), waitForModuleWithImportedPath("modules/user_settings/overview/native/SettingsOverviewScreen.tsx", patchSettingsOverviewScreen), lazyModule(mt(w("useSettingSearchResults"))).use(patchUseSettingSearchResults);
		} }), mg = function refreshMemo(e, t) {
			return e[1] = void 0, Reflect.apply(t, void 0, e);
		}, hg = Symbol.for("react.memo_cache_sentinel"), gg = function refreshMemoCache(e, t) {
			var n = Reflect.apply(t, void 0, e);
			return n.fill(hg), n;
		};
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/claims.ts
	function emit() {
		Sg++;
		for (var e of xg) e();
	}
	function claimPlugins(e) {
		return bg.add(e), emit(), function() {
			bg.delete(e) && emit();
		};
	}
	function subscribe$1(e) {
		return xg.add(e), function() {
			xg.delete(e);
		};
	}
	function usePluginClaimsVersion() {
		return (0, yg.useSyncExternalStore)(subscribe$1, function() {
			return Sg;
		});
	}
	function matches(e, t) {
		try {
			return e(t);
		} catch {
			return !1;
		}
	}
	function belongsOnPage(e, t, n = !1, r = !1) {
		if (t) return matches(t, e);
		if (Tg(e) && !n && !r) return !1;
		for (var i of bg) if (matches(i, e)) return !1;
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
			dependencies: t,
			library: e.library === !0
		};
	}
	var yg, bg, xg, Sg, Cg, wg, Tg, Eg = s((() => {
		yg = /* @__PURE__ */ d(A(), 1), bg = /* @__PURE__ */ new Set(), xg = /* @__PURE__ */ new Set(), Sg = 0, n(subscribe$1, "subscribe"), Cg = "huecord.api.themes", wg = "huecord.settings.themes", Tg = function isSupportPlugin(e) {
			return e.library || e.id === Cg || e.id !== wg && e.dependencies[Cg]?.optional === !1;
		};
	})), Dg = {
		id: "huecord.settings.plugins",
		name: "Gerenciador de plugins",
		description: "Tela para instalar, configurar e atualizar plugins.",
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
		}))]), await pT.jsonStorage.set({ defaultRepoRestored: !0 }).catch(b), e && await refreshRepo("https://huecord.github.io/huecord-plugins/index.json").catch(b), !0);
	}
	function toConfig(e) {
		return e.map(function({ url: e, enabled: t }) {
			return {
				url: e,
				enabled: t
			};
		});
	}
	var Og = s((() => {
		Sl(), x(), mT();
	})), kg = /* @__PURE__ */ l({
		deleteJsonStorageForPlugin: () => deleteJsonStorageForPlugin,
		init: () => init$1,
		preInit: () => preInit
	});
	function preInit({ unscoped: e, decorate: t }) {
		e.jsonStorage = bi, t(function(e, { jsonStorage: t }) {
			t && Ag.set(e, t);
		});
	}
	function init$1({ decorate: e }) {
		var t = function makePluginStorage(e, t) {
			return getJsonStorage(xi(e.manifest.id, t?.file), t);
		};
		e(function(e) {
			var n = Ag.get(e);
			n?.load ? e.api.jsonStorage = t(e, n) : defineLazyProperty(e.api, "jsonStorage", function() {
				return t(e, n);
			});
		});
	}
	async function deleteJsonStorageForPlugin(e) {
		var t = hi(e.manifest.id);
		await exists(t) && await rm(t);
		var n = e.api;
		n && await (Object.getOwnPropertyDescriptor(n, "jsonStorage")?.value)?.get();
	}
	var Ag, jg = s((() => {
		wi(), Gr(), _i(), yi(), Ag = /* @__PURE__ */ new WeakMap(), n(init$1, "init");
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginClearDataConfirmationAlert.tsx
	function PluginClearDataConfirmationAlert({ plugin: e, action: t }) {
		return /*#__PURE__*/ (0, Mg.jsx)(Ng, {
			title: "Limpar os dados do plugin?",
			content: /*#__PURE__*/ (0, Mg.jsxs)(Fg, {
				color: "text-default",
				children: [
					"Todos os dados de",
					" ",
					/*#__PURE__*/ (0, Mg.jsx)(Fg, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.manifest.name
					}),
					", incluindo arquivos e configurações, serão excluídos"
				]
			}),
			actions: /*#__PURE__*/ (0, Mg.jsxs)(Mg.Fragment, { children: [/*#__PURE__*/ (0, Mg.jsx)(Pg, {
				onPress: t,
				text: "Limpar",
				variant: "destructive"
			}), /*#__PURE__*/ (0, Mg.jsx)(Pg, {
				text: "Cancelar",
				variant: "secondary"
			})] })
		});
	}
	var Mg, Ng, Pg, Fg, Ig = s((() => {
		Mg = N(), I(), {AlertModal: Ng, AlertActionButton: Pg, Text: Fg} = F;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/dialogs.tsx
	function useAlertBodyHeight() {
		var { height: e } = (0, zg.useWindowDimensions)(), { top: t, bottom: n } = Pa.useSafeAreaInsets(), r = e - t - n - Vg, i = (0, Rg.useRef)(null), a = (0, Rg.useRef)(null), [o, s] = (0, Rg.useState)(null), c = (0, Rg.useCallback)(function(e) {
			var { y: t, height: n } = e.nativeEvent.layout, o = i.current;
			o && a.current?.measureLayout(o, function(e, i, a, o) {
				var c = Bg * 2 + t + i + o, l = Math.max(Hg, Math.floor(n + r - c));
				s(function(e) {
					return e === l ? e : l;
				});
			}, b);
		}, [r]);
		return {
			available: o ?? r / 2,
			bodyRef: i,
			onLayout: c,
			actionsEnd: /*#__PURE__*/ (0, Lg.jsx)(zg.View, {
				ref: a,
				pointerEvents: "none",
				style: Ug.actionsEnd
			})
		};
	}
	var Lg, Rg, zg, Bg, Vg, Hg, Ug, Wg = s((() => {
		Lg = N(), Fa(), x(), Rg = /* @__PURE__ */ d(A(), 1), zg = j(), Bg = 24, Vg = 32, Hg = 160, Ug = zg.StyleSheet.create({ actionsEnd: {
			position: "absolute",
			bottom: 0,
			width: 0,
			height: 0
		} });
	}));
	//#endregion
	//#region lib/plugins/src/_internal/react.ts
	function usePluginEnabledById(e) {
		return useStore(nl, function(t) {
			return !!(resolveFlags(t, t.bootSlot, e) & k.Enabled);
		});
	}
	function usePluginEnabled(e) {
		return usePluginEnabledById(e.manifest.id);
	}
	function usePluginEnabledInActiveSlot(e) {
		var t = e.manifest.id;
		return useStore(nl, function(e) {
			return !!(resolveFlags(e, e.activeSlot, t) & k.Enabled);
		});
	}
	function usePluginStatus(e) {
		var t = e.manifest.id;
		return useStore(nl, function(e) {
			return e.status[t] ?? 0;
		});
	}
	function usePluginFlags(e) {
		var t = e.manifest.id;
		return useStore(nl, function(e) {
			return resolveFlags(e, e.bootSlot, t);
		});
	}
	function useEnabledPluginCountInActiveSlot() {
		return useStore(nl, function(e) {
			var t = 0;
			for (var n of e.ids) resolveFlags(e, e.activeSlot, n) & k.Enabled && t++;
			return t;
		});
	}
	function useHasFlagPluginCount(e) {
		return useStore(nl, function(t) {
			var n = 0;
			for (var r of t.ids) resolveFlags(t, t.bootSlot, r) & e && n++;
			return n;
		});
	}
	function usePluginSource(e) {
		var t = (0, Gg.useCallback)(function(t) {
			var n = function handler(n) {
				n === e && t();
			};
			return z.on("metadataUpdate", n), function() {
				z.off("metadataUpdate", n);
			};
		}, [e]);
		return (0, Gg.useSyncExternalStore)(t, function() {
			return getInternalPluginMeta(e).source;
		});
	}
	var Gg, Kg = s((() => {
		Gg = /* @__PURE__ */ d(A(), 1), no(), pi(), tl(), _l(), rl();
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
	var qg, Jg, Yg, Xg = s((() => {
		qg = /* @__PURE__ */ d(A(), 1), Jg = createBusyTracker(), Yg = function usePluginToggleBusy(e) {
			return (0, qg.useSyncExternalStore)(Jg.subscribe, function() {
				return Jg.isBusy(e);
			});
		};
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/reload-prompt.ts
	function createReloadPrompt({ pending: e, show: t }) {
		var n = !1, r = 0, i, a = function flush() {
			if (i = void 0, !(n || r)) {
				var a = e();
				a.length && (n = !0, t(a));
			}
		}, o = function request() {
			n || r || (clearTimeout(i), i = setTimeout(a, Zg));
		};
		return {
			request: o,
			async hold(e) {
				r++;
				try {
					return await e();
				} finally {
					r--, o();
				}
			}
		};
	}
	var Zg, Qg = s((() => {
		Zg = 1500;
	})), $g = /* @__PURE__ */ l({ default: () => PluginsRequireReloadAlert });
	function PluginsRequireReloadAlert({ plugins: e }) {
		return /*#__PURE__*/ (0, e_.jsx)(t_, {
			title: "É preciso recarregar",
			content: /*#__PURE__*/ (0, e_.jsxs)(r_, {
				variant: "text-md/medium",
				color: "text-default",
				children: [
					"Os seguintes plugins precisam recarregar para aplicar as alterações:",
					"\n",
					e.map(function(e, t) {
						return /*#__PURE__*/ (0, e_.jsxs)(e_.Fragment, { children: [t ? ", " : null, /*#__PURE__*/ (0, e_.jsx)(r_, {
							variant: "text-md/bold",
							color: "text-default",
							children: e.manifest.name
						}, e.manifest.id)] });
					})
				]
			}),
			actions: /*#__PURE__*/ (0, e_.jsxs)(e_.Fragment, { children: [/*#__PURE__*/ (0, e_.jsx)(n_, {
				variant: "destructive",
				text: "Recarregar",
				onPress: function onPress() {
					reloadApp();
				}
			}), /*#__PURE__*/ (0, e_.jsx)(n_, {
				variant: "secondary",
				text: "Agora não"
			})] })
		});
	}
	var e_, t_, n_, r_, i_ = s((() => {
		e_ = N(), I(), bo(), {AlertModal: t_, AlertActionButton: n_, Text: r_} = F;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/reload.ts
	function isStub(e) {
		var t = getInternalPluginMeta(e);
		return isPluginInternal(t) && hasPluginStub(t);
	}
	async function show(e) {
		var t = e.map(function(e) {
			return B.get(e);
		}).filter(function(e) {
			return e !== void 0;
		}), { default: n } = await Promise.resolve().then(() => (i_(), $g));
		R.openAlert(o_, /*#__PURE__*/ (0, a_.createElement)(n, { plugins: t }));
	}
	async function startOrWaitForReload(e) {
		if (!u_(e).some(s_)) try {
			await runPluginLate(e);
		} catch (t) {
			if (!u_(e).some(isPluginPendingReload)) throw t;
		}
	}
	var a_, o_, s_, c_, l_, u_, d_ = s((() => {
		Bs(), V(), a_ = /* @__PURE__ */ d(A(), 1), Qg(), o_ = "plugins-require-reload", s_ = function isStubWithUpdate(e) {
			return isPluginPendingUpdate(e) && isStub(e);
		}, c_ = function needsReload(e) {
			return !isPluginFailed(e) && (isPluginPendingReload(e) || s_(e));
		}, l_ = createReloadPrompt({
			pending: function pending() {
				return [...B.values()].filter(c_).map(function({ manifest: e }) {
					return e.id;
				});
			},
			show: function show1(e) {
				show(e);
			}
		}), u_ = function withDependencies(e) {
			return [e, ...getPluginDependencies(e, !1)];
		};
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/strings.ts
	function versionTextOf(e) {
		var t = qr(e.manifest.version), n = getInternalPluginMeta(e).pendingVersion;
		return n && n !== t ? `v${t} \u2192 v${n} após recarregar` : `v${t}${isPluginPendingUpdate(e) ? " (atualização pendente até recarregar)" : ""}`;
	}
	function useRepositoryText(e, t) {
		var [n, r] = (0, f_.useState)(null);
		return (0, f_.useEffect)(function() {
			r(null), e && listRepos().then(function(t) {
				r(t.find(function(t) {
					return t.url === e;
				})?.name ?? null);
			}, b);
		}, [e]), e ? m_(e, n) : t ? "Integrado" : "Instalado manualmente";
	}
	function messageOf$1(e) {
		return e instanceof Error || isPluginSystemErrorPayload(e) ? e.message : String(e);
	}
	function formatBytes(e) {
		return e < 1024 ? `${e} B` : e < 1048576 ? `${(e / 1024).toFixed(1)} KB` : `${(e / 1048576).toFixed(1)} MB`;
	}
	var f_, p_, m_, h_ = s((() => {
		V(), Sl(), Xr(), x(), f_ = /* @__PURE__ */ d(A(), 1), p_ = function pluralize(e, t, n) {
			return `${e} ${e === 1 ? t : n}`;
		}, m_ = function formatRepository(e, t) {
			return t ? `${t} (${e})` : e;
		}, n(messageOf$1, "messageOf");
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/updates.ts
	async function loadUpdates(e) {
		g_.setState({ checking: !0 });
		try {
			var t = !0;
			if (e) {
				var { errors: n } = await refreshAllRepos();
				t = !n.length, t ? await pT.jsonStorage.set({ lastUpdateCheck: Date.now() }) : showErrorToast(n.map(function(e) {
					return `${e.url}: ${messageOf$1(e.error)}`;
				}).join("\n"), "REFRESH_ERROR");
			}
			var [r, i] = await Promise.all([listUpdates(), listRepos()]);
			return g_.setState({
				updates: r,
				repoNames: Object.fromEntries(i.map(function(e) {
					return [e.url, e.name];
				})),
				selected: selectSafeUpdates(r)
			}), t;
		} finally {
			g_.setState({ checking: !1 });
		}
	}
	function toggleUpdate(e) {
		var t = new Set(g_.getState().selected);
		t.delete(e) || t.add(e), g_.setState({ selected: t });
	}
	async function installSelectedUpdates() {
		g_.setState({ installing: !0 });
		try {
			var e = await updatePlugins(g_.getState().selected);
			return await resyncPluginSources().catch(b), await loadUpdates(!1).catch(function(e) {
				return showErrorToast(messageOf$1(e), "LOAD_UPDATES_ERROR");
			}), e;
		} finally {
			g_.setState({ installing: !1 });
		}
	}
	function describeIssue(e) {
		switch (e.type) {
			case "breaks": return `Quebra ${__(e.dependent)}, que precisa de ${__(e.id)} ${e.range}.${e.fixedBy ? " Selecione a atualização dele para resolver isso." : ""}`;
			case "conflict": return `${__(e.dependent)} v${e.dependentVersion} precisa de ${__(e.id)} ${e.range}, mas recebe a v${e.version}.`;
			case "unresolved":
				var t = __(e.id), n = e.reason === "held" ? `${t} está pausado na v${e.installed}, mas é preciso ${e.range}. Retome as atualizações dele primeiro.` : e.reason === "target" ? `${e.detail}` : `Nenhuma versão de ${t} que atenda a ${e.range} está disponível`;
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
			text: a.replaces ? `Também atualiza ${__(a.id)} para a v${a.version}.` : `Também instala ${__(a.id)} v${a.version}.`,
			warning: !1
		});
		return r;
	}
	var g_, __, v_, y_ = s((() => {
		V(), Sl(), x(), Xa(), mT(), iS(), h_(), g_ = Ya(function() {
			return {
				updates: null,
				repoNames: {},
				selected: /* @__PURE__ */ new Set(),
				checking: !1,
				installing: !1
			};
		}), __ = function nameOf(e) {
			return B.get(e)?.manifest.name ?? e;
		}, v_ = function updateSizeOf(e) {
			return e.includes.reduce(function(e, t) {
				return e + t.size;
			}, e.size);
		};
	})), b_ = /* @__PURE__ */ c(((e, t) => {
		Ka(), Lt(), t.exports = unproxify(Ga);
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
	var x_, S_ = s((() => {
		x_ = {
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
	})), C_, w_, T_, E_, D_, O_, k_ = s((() => {
		C_ = [], T_ = function setIsTouch(e) {
			return w_ = e;
		}, E_ = function onTouch(e) {
			if (w_) {
				var { pageX: t, pageY: n } = e.nativeEvent;
				C_.forEach(function(e) {
					var r, i;
					(r = e.ref) == null || (i = r.current) == null || i.measure(function(r, i, a, o, s, c) {
						(t < s || t > s + a || n < c || n > c + o) && e.cb();
					});
				}), w_ = void 0;
			}
		}, D_ = function register(e, t) {
			C_.find(function(t) {
				return t.ref === e;
			}) || C_.push({
				ref: e,
				cb: t
			});
		}, O_ = function unregister(e) {
			return C_ = C_.filter(function(t) {
				var { ref: n } = t;
				return n !== e;
			});
		};
	})), A_, j_, M_, N_ = s((() => {
		A_ = /* @__PURE__ */ d(A()), j_ = j(), M_ = function useFocusEffect(e, t) {
			var n = (0, A_.useRef)(j_.AppState.currentState), r = (0, A_.useCallback)(function(r) {
				n.current.match(/inactive|background/) && r === "active" && e(), n.current === "active" && r.match(/inactive|background/) && t(), n.current = r;
			}, [e, t]);
			(0, A_.useEffect)(function() {
				var e = j_.AppState.addEventListener("change", r);
				return function() {
					e.remove();
				};
			}, [r]);
		};
	})), P_, F_, I_ = s((() => {
		P_ = /* @__PURE__ */ d(A()), k_(), N_(), F_ = function useClickOutside(e, t) {
			var n = P_.default.useRef(e);
			n.current = e;
			var r = function callbackRegisterWrapper() {
				return n.current();
			}, i = P_.default.useRef(null);
			return M_(function() {
				t?.triggerOnBlur !== !1 && D_(i, r);
			}, function() {
				t?.triggerOnBlur !== !1 && (r(), O_(i));
			}), P_.default.useEffect(function() {
				return D_(i, r), function() {
					O_(i), t?.triggerOnUnmount !== !1 && r();
				};
			}, [t?.triggerOnUnmount]), i;
		};
	})), L_, R_ = s((() => {
		L_ = function isInRange(e, t, n) {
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
	var z_, B_, V_, H_, U_, W_, G_ = s((() => {
		z_ = /* @__PURE__ */ d(A()), B_ = j(), k_(), R_(), U_ = function ClickOutsideProvider(e) {
			var { children: t, activateOnSwipe: n, swipeThreshold: r = 8 } = e;
			return /*#__PURE__*/ z_.default.createElement(B_.View, _extends({
				style: W_.flex,
				onTouchEnd: function onTouchEnd(e) {
					V_ ||= e.nativeEvent.changedTouches[0]?.pageX, H_ ||= e.nativeEvent.changedTouches[0]?.pageY, e.nativeEvent.changedTouches[0] && V_ && H_ && (L_(e.nativeEvent.changedTouches[0]?.pageX, V_, r) && L_(e.nativeEvent.changedTouches[0]?.pageY, H_, r) ? T_(!0) : T_(!!n), E_(e), V_ = void 0, H_ = void 0);
				},
				onTouchStart: function onTouchStart(e) {
					V_ = e.nativeEvent.changedTouches[0]?.pageX, H_ = e.nativeEvent.changedTouches[0]?.pageY, T_(!0);
				}
			}, B_.Platform.OS === "web" && { onClick: function onClick(e) {
				T_(!0), E_(e);
			} }), t);
		}, W_ = B_.StyleSheet.create({ flex: { flex: 1 } });
	})), K_ = s((() => {
		I_(), G_();
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/TooltipProvider.tsx
	function PluginTooltipsProvider({ children: e }) {
		var [t, n] = (0, J_.useState)(null), r = (0, J_.useRef)(null), i = (0, J_.useRef)(null), a = (0, J_.useRef)(null), o = (0, J_.useRef)(null);
		Y_(r, {
			label: Z_[X_.Start],
			position: "top",
			visible: t === X_.Start
		}), Y_(i, {
			label: Z_[X_.Essential],
			position: "top",
			visible: t === X_.Essential
		}), Y_(a, {
			label: Z_[X_.PendingUpdate],
			position: "top",
			visible: t === X_.PendingUpdate
		}), Y_(o, {
			label: Z_[X_.ControlBlocked],
			position: "top",
			visible: t === X_.ControlBlocked
		});
		var s = (0, J_.useMemo)(function() {
			var e = {
				[X_.Start]: r,
				[X_.Essential]: i,
				[X_.PendingUpdate]: a,
				[X_.ControlBlocked]: o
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
		return /*#__PURE__*/ (0, q_.jsx)(U_, { children: /*#__PURE__*/ (0, q_.jsx)(Q_.Provider, {
			value: s,
			children: e
		}) });
	}
	function usePluginTooltip(e) {
		var t = (0, J_.useContext)(Q_);
		if (!t) throw Error("usePluginTooltip must be used within PluginTooltipsProvider");
		var { show: n, hide: r } = t, i = F_(r);
		return [i, (0, J_.useCallback)(function() {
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
		var e = (0, J_.useContext)(Q_);
		return (0, J_.useCallback)(function() {
			return e?.hide();
		}, [e]);
	}
	var q_, J_, Y_, X_, Z_, Q_, $_ = s((() => {
		q_ = N(), I(), J_ = /* @__PURE__ */ d(A(), 1), K_(), {useTooltip: Y_} = F, X_ = {
			Start: "start",
			Essential: "essential",
			PendingUpdate: "pendingUpdate",
			ControlBlocked: "controlBlocked"
		}, Z_ = {
			[X_.Start]: "O plugin precisa ser iniciado primeiro",
			[X_.Essential]: "Plugin necessário para o HueCord funcionar corretamente",
			[X_.PendingUpdate]: "O plugin tem uma atualização pendente. Recarregue para aplicá-la",
			[X_.ControlBlocked]: "O plugin está esperando recarregar ou está sendo iniciado/parado"
		}, Q_ = /*#__PURE__*/ (0, J_.createContext)(null);
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginList.tsx
	function PluginFlashList({ plugins: e, onContentSizeChange: t, contentContainerStyle: n, ListEmptyComponent: r, extrasOf: i }) {
		var a = useHidePluginTooltips();
		return /*#__PURE__*/ (0, ev.jsx)(tv.FlashList, {
			maintainVisibleContentPosition: sv,
			style: ov,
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
				return /*#__PURE__*/ (0, ev.jsx)(sx, {
					info: e,
					...i?.(e)
				});
			}
		});
	}
	function InstalledPluginSectionList({ ListHeaderComponent: e, plugins: t, grouped: n, isEnabled: r, version: i }) {
		var a = useNumColumns(), o = useHidePluginTooltips(), { bottom: s } = Pa.useSafeAreaInsets(), c = (0, nv.useMemo)(function() {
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
		return /*#__PURE__*/ (0, ev.jsx)(tv.FlashList, {
			maintainVisibleContentPosition: sv,
			style: ov,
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
				return e.type === "header" ? /*#__PURE__*/ (0, ev.jsx)(SectionTitle, { title: e.title }) : /*#__PURE__*/ (0, ev.jsx)(hx, {
					plugin: e.item[0],
					meta: e.item[1]
				});
			}
		});
	}
	function SectionTitle({ title: e }) {
		return /*#__PURE__*/ (0, ev.jsx)(rv.View, {
			style: {
				paddingHorizontal: 10,
				paddingTop: 16,
				paddingBottom: 4
			},
			children: /*#__PURE__*/ (0, ev.jsx)(av, {
				variant: "text-sm/bold",
				color: "text-muted",
				children: e.toUpperCase()
			})
		});
	}
	function NoPlugins() {
		return /*#__PURE__*/ (0, ev.jsx)(av, {
			variant: "heading-md/medium",
			style: { textAlign: "center" },
			children: "Nenhum plugin encontrado. Tente mudar a pesquisa ou os filtros."
		});
	}
	function useNumColumns() {
		var { width: e } = (0, rv.useWindowDimensions)(), t = e - P.pagePadding.paddingHorizontal * 2;
		return Math.floor(t / 448) || 1;
	}
	function BrowsePluginMasonryFlashList({ entries: e, onInstall: t, empty: n = lv }) {
		var r = useNumColumns(), i = useHidePluginTooltips(), { bottom: a } = Pa.useSafeAreaInsets();
		return /*#__PURE__*/ (0, ev.jsx)(tv.FlashList, {
			maintainVisibleContentPosition: sv,
			masonry: !0,
			style: ov,
			contentContainerStyle: {
				paddingBottom: 16 + a,
				flexGrow: 1
			},
			data: e,
			onScrollBeginDrag: i,
			fadingEdgeLength: 16,
			keyExtractor: function keyExtractor(e) {
				return e.key;
			},
			numColumns: r,
			ListEmptyComponent: /*#__PURE__*/ (0, ev.jsx)(NoBrowsePlugins, { text: n }),
			renderItem: function renderItem({ item: e }) {
				if (e.installed) {
					var [n, r] = e.installed;
					return /*#__PURE__*/ (0, ev.jsx)(hx, {
						plugin: n,
						meta: r
					});
				}
				return /*#__PURE__*/ (0, ev.jsx)(_x, {
					entry: e,
					onInstall: t
				});
			}
		});
	}
	function NoBrowsePlugins({ text: e }) {
		return /*#__PURE__*/ (0, ev.jsx)(iv, {
			style: P.flex,
			align: "center",
			justify: "center",
			children: /*#__PURE__*/ (0, ev.jsx)(av, {
				variant: "heading-md/medium",
				style: { textAlign: "center" },
				children: e
			})
		});
	}
	var ev, tv, nv, rv, iv, av, ov, sv, cv, lv, uv = s((() => {
		ev = N(), ns(), I(), Fa(), tv = b_(), nv = /* @__PURE__ */ d(A(), 1), rv = j(), S_(), bx(), $_(), {Stack: iv, Text: av} = F, ov = { margin: -6 }, sv = { disabled: !0 }, cv = function pluginCardDataOf({ manifest: e }) {
			return {
				id: e.id,
				name: e.name,
				description: e.description,
				icon: e.icon,
				i18n: e.i18n
			};
		}, lv = "Nenhum plugin disponível.\nParece que você chegou ao fim da lista!";
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginInstallConfirmAlert.tsx
	function PluginInstallConfirmAlert({ title: e, content: t, extraContent: n, items: r, page: i, busy: a, onConfirm: o, onCancel: s }) {
		var { available: c, bodyRef: l, onLayout: u, actionsEnd: d } = useAlertBodyHeight(), [f, p] = (0, fv.useState)(168 * r.length), [m, h] = (0, fv.useState)(function() {
			return /* @__PURE__ */ new Set();
		}), g = (0, fv.useMemo)(function() {
			return resolveIncluded(r, m);
		}, [r, m]), _ = (0, fv.useMemo)(function() {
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
		return /*#__PURE__*/ (0, dv.jsx)(mv, {
			title: e,
			content: t,
			extraContent: /*#__PURE__*/ (0, dv.jsxs)(dv.Fragment, { children: [n, /*#__PURE__*/ (0, dv.jsx)(pv.View, {
				ref: l,
				onLayout: u,
				style: { height: i ? c : Math.min(f, c) },
				children: i ?? /*#__PURE__*/ (0, dv.jsx)(PluginFlashList, {
					plugins: _,
					onContentSizeChange: function onContentSizeChange(e, t) {
						return p(t);
					},
					extrasOf: function extrasOf(e) {
						return {
							actions: v && /*#__PURE__*/ (0, dv.jsx)(Checkbox, {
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
			actions: /*#__PURE__*/ (0, dv.jsxs)(dv.Fragment, { children: [
				/*#__PURE__*/ (0, dv.jsx)(hv, {
					text: "Instalar",
					variant: "primary",
					loading: a,
					disabled: a,
					onPress: function onPress() {
						return o(g);
					}
				}),
				/*#__PURE__*/ (0, dv.jsx)(hv, {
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
		return /*#__PURE__*/ (0, dv.jsx)(PluginInstallConfirmAlert, {
			title: `Instalar ${t.name}?`,
			extraContent: n != null && /*#__PURE__*/ (0, dv.jsxs)(gv, {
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
	var dv, fv, pv, mv, hv, gv, _v = s((() => {
		dv = N(), hs(), I(), V(), fv = /* @__PURE__ */ d(A(), 1), pv = j(), Wg(), bx(), uv(), {AlertModal: mv, AlertActionButton: hv, Text: gv} = F;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginSourceRadioGroups.tsx
	function describeVersion(e, t, n) {
		if (!n) return t;
		var r = n.candidates[e]?.breaks;
		return r ? r.length ? `Quebra ${r.map(n.nameOf).join(", ")}` : t : n.reason;
	}
	function RepositoryRadioGroup({ title: e = "Repositório", repos: t, value: n, onChange: r, disabled: i }) {
		return /*#__PURE__*/ (0, vv.jsx)(yv, {
			title: e,
			value: n,
			onChange: function onChange1(e) {
				e && e !== n && r(e);
			},
			children: t.map(function(e) {
				return /*#__PURE__*/ (0, vv.jsx)(bv, {
					label: e.name ?? e.url,
					subLabel: e.unavailable ?? (e.name ? e.url : void 0),
					value: e.url,
					disabled: i || !!e.unavailable
				}, e.url);
			})
		});
	}
	function ChannelRadioGroup({ listing: e, value: t, onChange: n, disabled: r, constraints: i, compatible: a }) {
		return /*#__PURE__*/ (0, vv.jsx)(yv, {
			title: a ? "Mais nova compatível" : "Seguir um canal",
			description: a ? "Instala a versão mais nova do canal que funciona com a sua configuração. As atualizações são instaladas automaticamente conforme o canal avança." : "Instala exatamente a versão para a qual o canal aponta. As atualizações são instaladas automaticamente conforme o canal avança.",
			value: t,
			onChange: function onChange1(e) {
				e && e !== t && n(e);
			},
			children: Object.entries(e.channels).map(function([e, t]) {
				return /*#__PURE__*/ (0, vv.jsx)(bv, {
					label: e,
					subLabel: describeVersion(t, a ? `Até v${t}` : `v${t}`, i),
					value: e,
					disabled: r || xv(t, i)
				}, e);
			})
		});
	}
	function VersionRadioGroup({ listing: e, value: t, onChange: n, disabled: r, constraints: i }) {
		return /*#__PURE__*/ (0, vv.jsx)(yv, {
			title: "Ficar em uma versão",
			description: "Pausa as atualizações deste plugin.",
			value: t,
			onChange: function onChange1(e) {
				e && e !== t && n(e);
			},
			children: e.order.map(function(t) {
				return /*#__PURE__*/ (0, vv.jsx)(bv, {
					label: `v${t}`,
					subLabel: describeVersion(t, formatVersionDetails(e, t), i),
					value: t,
					disabled: r || xv(t, i)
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
	var vv, yv, bv, xv, Sv = s((() => {
		vv = N(), I(), h_(), {TableRadioGroup: yv, TableRadioRow: bv} = F, xv = function isUnavailable(e, t) {
			return !(!t || e in t.candidates);
		};
	})), Cv = /* @__PURE__ */ l({ showPluginPlanConfirmAlert: () => showPluginPlanConfirmAlert });
	async function showPluginPlanConfirmAlert(e) {
		var t = await describePlan(e.plan), n, r = new Promise(function(e) {
			return n = e;
		});
		return R.openAlert(Pv, /*#__PURE__*/ (0, wv.jsx)(PluginPlanConfirmAlert, {
			...e,
			items: t,
			onDone: n
		}), function() {
			return n(null);
		}), r.finally(function() {
			return R.dismissAlert(Pv);
		});
	}
	function usePlan() {
		var e = (0, Tv.useContext)(Fv);
		if (!e) throw Error("usePlan must be used within PlanContext");
		return e;
	}
	function PluginPlanConfirmAlert({ ids: e, targets: t, plan: n, items: r, note: i, onDone: a }) {
		var [o, s] = (0, Tv.useState)({
			plan: n,
			items: r,
			targets: t
		}), [c, l] = (0, Tv.useState)(null), [u, d] = (0, Tv.useState)(!1), { plan: f, items: p, targets: m } = o, h = (0, Tv.useCallback)(async function(t, n) {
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
		}, [e, m]), g = (0, Tv.useMemo)(function() {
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
		]), _ = (0, Tv.useMemo)(function() {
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
		return /*#__PURE__*/ (0, wv.jsx)(Fv.Provider, {
			value: g,
			children: /*#__PURE__*/ (0, wv.jsx)(PluginInstallConfirmAlert, {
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
				page: g.editing && /*#__PURE__*/ (0, wv.jsx)(PlanTargetPage, {}),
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
		var { editing: e, busy: t, edit: n, retarget: r, nameOf: i } = usePlan(), a = e, o = Iv(), { action: s } = a, [c, l] = (0, Tv.useState)(function() {
			return /* @__PURE__ */ new Map();
		}), [u, d] = (0, Tv.useState)(null);
		(0, Tv.useEffect)(function() {
			listRepos().then(function(e) {
				return l(new Map(e.map(function(e) {
					return [e.url, e.name];
				})));
			}, b);
		}, []), (0, Tv.useEffect)(function() {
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
		}, g = u ? Object.keys(u.channels).length : 0, _ = u ? Object.keys(u.versions).length : 0, v = (0, Tv.useMemo)(function() {
			return [{
				id: "channels",
				label: "Canais",
				count: g
			}, {
				id: "versions",
				label: "Versões",
				count: _
			}];
		}, [g, _]), [y, ee] = (0, Tv.useState)(+!!p), te = Mv({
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
		return /*#__PURE__*/ (0, wv.jsxs)(Ev.View, {
			style: o.page,
			children: [/*#__PURE__*/ (0, wv.jsxs)(Ov, {
				direction: "horizontal",
				align: "center",
				spacing: 8,
				children: [/*#__PURE__*/ (0, wv.jsx)(Dv, {
					size: "sm",
					variant: "secondary",
					icon: Nv,
					accessibilityLabel: "Voltar para os plugins",
					onPress: function onPress() {
						return n(null);
					}
				}), /*#__PURE__*/ (0, wv.jsxs)(Av, {
					variant: "heading-md/semibold",
					lineClamp: 1,
					style: o.title,
					children: ["Origem de ", a.name]
				})]
			}), /*#__PURE__*/ (0, wv.jsx)(Ev.ScrollView, {
				nestedScrollEnabled: !0,
				style: o.scroll,
				children: /*#__PURE__*/ (0, wv.jsxs)(Ov, {
					spacing: 16,
					children: [
						/*#__PURE__*/ (0, wv.jsx)(RepositoryRadioGroup, {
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
						/*#__PURE__*/ (0, wv.jsx)(Ev.View, { children: /*#__PURE__*/ (0, wv.jsx)(kv, { state: te }) }),
						u && (y === 0 ? /*#__PURE__*/ (0, wv.jsx)(ChannelRadioGroup, {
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
						}) : /*#__PURE__*/ (0, wv.jsx)(VersionRadioGroup, {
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
	var wv, Tv, Ev, Dv, Ov, kv, Av, jv, Mv, Nv, Pv, Fv, Iv, Lv = s((() => {
		wv = N(), ca(), Bs(), I(), Sl(), x(), Tv = /* @__PURE__ */ d(A(), 1), Ev = j(), iS(), zv(), h_(), y_(), _v(), Sv(), {IconButton: Dv, Stack: Ov, Tabs: kv, Text: Av, createStyles: jv, useSegmentedControlState: Mv} = F, Nv = getAssetIdByName("ArrowSmallLeftIcon", "png"), Pv = "repo-install-plan-confirm", Fv = /*#__PURE__*/ (0, Tv.createContext)(null), Iv = jv({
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
		return installPlugins([e], { [e]: Rv(t, n) }, n.type === "version" ? `As atualizações serão pausadas para ficar na v${n.version}. Escolha um canal ou ative "Permitir atualizações" para voltar a receber atualizações.` : void 0);
	}
	async function installPlugins(e, t = {}, n) {
		try {
			var r = await planAll(e, t);
			if (r.warnings.length && showErrorToast(r.warnings.map(describeIssue).join("\n"), "PLAN_WARNINGS"), !r.actions.length) return showErrorToast("Os plugins já estão instalados ou não há versões compatíveis.", "PLAN_NO_ACTIONS"), !0;
			var { showPluginPlanConfirmAlert: i } = await Promise.resolve().then(() => (Lv(), Cv)), a = await i({
				ids: e,
				targets: t,
				plan: r,
				note: n
			});
			return a ? (await l_.hold(async function() {
				await installFromRepo(a), await resyncPluginSources();
			}), !0) : !1;
		} catch (e) {
			return handlePotentialPlanResolveError(e), !1;
		}
	}
	function handlePotentialPlanResolveError(e) {
		isPluginSystemErrorPayload(e) && e.code === ti.ResolveFailed ? showErrorToast(describeIssue(e.details), "PLAN_ERROR") : showErrorToast(messageOf$1(e), "PLAN_ERROR");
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
			version: n ?? qr(e.manifest.version)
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
	var Rv, zv = s((() => {
		V(), Sl(), Xr(), iS(), d_(), h_(), y_(), Rv = function planTargetOf(e, t) {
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
			return l_.hold(function() {
				return Jg.run(e.manifest.id, enable);
			});
		};
		async function enable() {
			try {
				await enablePluginInActiveSlot(e, !0);
			} catch (e) {
				showErrorToast(messageOf$1(e), "ENABLE_ERROR");
				return;
			}
			try {
				await startOrWaitForReload(e);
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
			return l_.hold(function() {
				return Jg.run(e.manifest.id, function() {
					return i(t);
				});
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
	var Bv = s((() => {
		V(), x(), iS(), Xg(), d_(), zv(), h_();
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/knownSettings.ts
	function initKnownSettings(e, t) {
		Hv = createKnownSettings(e, t);
		for (var n of Vv) Hv.remember(n);
	}
	function rememberSettings(e) {
		Vv.add(e), Hv.remember(e);
	}
	function forgetSettings(e) {
		Vv.delete(e), Hv.forget(e);
	}
	var Vv, Hv, Uv, Wv = s((() => {
		S_(), Vv = /* @__PURE__ */ new Set(), Hv = createKnownSettings([], function() {}), Uv = function hasSettings(e) {
			return e.SettingsComponent !== void 0 || Hv.has(e.manifest.id);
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
	var Gv = s((() => {}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/language.ts
	function localize({ name: e, description: t, i18n: n }, r) {
		var i = r === "pt" ? void 0 : n?.[r];
		return {
			name: Kv(i?.name, e),
			description: Kv(i?.description, t)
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
	var Kv, qv = s((() => {
		Kv = function pick(e, t) {
			return e?.trim() ? e : t;
		};
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/preferences.ts
	function initPreferences(e, t) {
		Yv = createLanguage(e.language, function(e) {
			return t({ language: e });
		}), Xv = createFreshTracker(e.seenPlugins, function(e) {
			return t({ seenPlugins: e });
		});
	}
	function useLocalized(e) {
		var t = ey(), { name: n, description: r, i18n: i } = e;
		return (0, Jv.useMemo)(function() {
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
	var Jv, Yv, Xv, Zv, Qv, $v, ey, ty, ny, ry = s((() => {
		Jv = /* @__PURE__ */ d(A(), 1), Gv(), qv(), Yv = createLanguage(void 0, function() {}), Zv = /* @__PURE__ */ new Set(), Qv = function subscribe(e) {
			return Yv.subscribe(e);
		}, $v = function current() {
			return Yv.get();
		}, ey = function usePluginLanguage() {
			return (0, Jv.useSyncExternalStore)(Qv, $v);
		}, ty = function setPluginLanguage(e) {
			return Yv.set(e);
		}, ny = function markFreshPlugins(e) {
			return Xv?.mark(e) ?? Zv;
		};
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/RefreshButton.tsx
	function RefreshButton({ loading: e, onPress: t }) {
		return /*#__PURE__*/ (0, iy.jsx)(ay, {
			size: "sm",
			variant: "secondary",
			icon: oy,
			text: "Atualizar",
			loading: e,
			disabled: e,
			onPress: t
		});
	}
	var iy, ay, oy, sy = s((() => {
		iy = N(), ca(), I(), {Button: ay} = F, oy = getAssetIdByName("RetryIcon", "png");
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginRefPickerActionSheet.tsx
	function PluginRefPickerActionSheet({ id: e, repo: t, pluginRef: n, onSelect: r }) {
		var [i, a] = (0, ly.useState)(n), [o, s] = (0, ly.useState)(), [c, l] = (0, ly.useState)(!1), u = (0, ly.useRef)(!1), [d, f] = (0, ly.useState)(0), p = (0, ly.useCallback)(async function(n) {
			l(!0);
			try {
				s(await findRepoListing(t, e, n) ?? null);
			} catch (e) {
				showErrorToast(messageOf$1(e), "LISTING_ERROR"), n || s(null);
			} finally {
				l(!1);
			}
		}, [t, e]);
		(0, ly.useEffect)(function() {
			p(!1);
		}, [p]);
		var m = (0, ly.useCallback)(function(e) {
			return f(e.nativeEvent.layout.width);
		}, []), h = (0, ly.useMemo)(function() {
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
				page: /*#__PURE__*/ (0, cy.jsx)(RefPage, {
					empty: "Nenhum canal neste repositório.",
					children: t.length > 0 && /*#__PURE__*/ (0, cy.jsx)(py, {
						spacing: 16,
						children: [!0, !1].map(function(t) {
							return /*#__PURE__*/ (0, cy.jsx)(ChannelRadioGroup, {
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
				page: /*#__PURE__*/ (0, cy.jsx)(RefPage, {
					empty: "Nenhuma versão neste repositório.",
					children: n.length > 0 && /*#__PURE__*/ (0, cy.jsx)(VersionRadioGroup, {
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
		]), g = _y({
			items: h,
			pageWidth: d,
			defaultIndex: i.type === "version" ? yy : vy
		}), _ = by();
		return /*#__PURE__*/ (0, cy.jsx)(dy, {
			scrollable: !0,
			header: /*#__PURE__*/ (0, cy.jsx)(SheetHeader, {
				title: "Escolha um canal ou uma versão",
				action: /*#__PURE__*/ (0, cy.jsx)(RefreshButton, {
					loading: c,
					onPress: function onPress() {
						return p(!0);
					}
				})
			}),
			children: h.length ? /*#__PURE__*/ (0, cy.jsxs)(uy.View, {
				style: _.body,
				onLayout: m,
				children: [/*#__PURE__*/ (0, cy.jsx)(uy.View, { children: /*#__PURE__*/ (0, cy.jsx)(my, { state: g }) }), /*#__PURE__*/ (0, cy.jsx)(fy, { state: g })]
			}) : o === null && /*#__PURE__*/ (0, cy.jsx)(RefPage, { empty: "Este repositório não oferece mais este plugin." })
		});
	}
	function RefPage({ children: e, empty: t }) {
		var n = by(), { bottom: r } = Pa.useSafeAreaInsets();
		return /*#__PURE__*/ (0, cy.jsx)(_a.BottomSheetScrollView, {
			style: n.page,
			contentContainerStyle: [n.pageContent, { paddingBottom: 16 + r }],
			children: e || /*#__PURE__*/ (0, cy.jsx)(hy, {
				variant: "text-md/medium",
				color: "text-muted",
				children: t
			})
		});
	}
	function openPluginRefPickerActionSheet(e) {
		Is.openLazy(Promise.resolve({ default: PluginRefPickerActionSheet }), "HUECORD_PLUGIN_REF_PICKER", e, "stack");
	}
	var cy, ly, uy, dy, fy, py, my, hy, gy, _y, vy, yy, by, xy = s((() => {
		cy = N(), As(), Bs(), I(), va(), Fa(), ly = /* @__PURE__ */ d(A(), 1), uy = j(), iS(), zv(), h_(), Sv(), sy(), {BottomSheet: dy, SegmentedControlPages: fy, Stack: py, Tabs: my, Text: hy, createStyles: gy, useSegmentedControlState: _y} = F, vy = 0, yy = 1, by = gy({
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
		var [i, a] = (0, Cy.useState)(n), [o, s] = (0, Cy.useState)(null), [c, l] = (0, Cy.useState)(!1), u = (0, Cy.useRef)(!1), d = ky(), { bottom: f } = Pa.useSafeAreaInsets(), p = (0, Cy.useCallback)(async function(t) {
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
		return (0, Cy.useEffect)(function() {
			p(!1);
		}, [p]), /*#__PURE__*/ (0, Sy.jsx)(Ty, {
			header: /*#__PURE__*/ (0, Sy.jsx)(SheetHeader, {
				title: "Escolha um repositório",
				action: /*#__PURE__*/ (0, Sy.jsx)(RefreshButton, {
					loading: c,
					onPress: function onPress() {
						return p(!0);
					}
				})
			}),
			children: /*#__PURE__*/ (0, Sy.jsx)(wy.View, {
				style: [d.body, { paddingBottom: 16 + f }],
				children: o?.length ? /*#__PURE__*/ (0, Sy.jsx)(RepositoryRadioGroup, {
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
				}) : o && /*#__PURE__*/ (0, Sy.jsx)(Ey, { children: /*#__PURE__*/ (0, Sy.jsx)(Dy, {
					label: "Nenhum repositório oferece este plugin",
					subLabel: "Adicione um repositório que o ofereça ou atualize para verificar de novo."
				}) })
			})
		});
	}
	function openPluginRepositoryPickerActionSheet(e) {
		Is.openLazy(Promise.resolve({ default: PluginRepositoryPickerActionSheet }), "HUECORD_PLUGIN_REPOSITORY_PICKER", e, "stack");
	}
	var Sy, Cy, wy, Ty, Ey, Dy, Oy, ky, Ay = s((() => {
		Sy = N(), As(), Bs(), I(), Fa(), Sl(), Cy = /* @__PURE__ */ d(A(), 1), wy = j(), iS(), zv(), h_(), Sv(), sy(), {BottomSheet: Ty, TableRowGroup: Ey, TableRow: Dy, createStyles: Oy} = F, ky = Oy({ body: {
			paddingHorizontal: 16,
			paddingTop: 8
		} });
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginSourceRows.tsx
	function RepositoryPickerRow({ text: e, onPress: t }) {
		return /*#__PURE__*/ (0, jy.jsx)(My, {
			icon: /*#__PURE__*/ (0, jy.jsx)(TableRowAssetIcon, { name: "GlobeEarthIcon" }),
			label: "Repositório",
			subLabel: e,
			arrow: !!t,
			onPress: t
		});
	}
	function RefPickerRow({ pluginRef: e, version: t, onPress: n }) {
		var r = e?.type === "channel" ? e.compatible ? e.channel : `${e.channel} (exato)` : null;
		return /*#__PURE__*/ (0, jy.jsx)(My, {
			icon: /*#__PURE__*/ (0, jy.jsx)(TableRowAssetIcon, { name: "LocationIcon" }),
			label: r ? "Canal" : "Versão",
			subLabel: r ? `${r} • ${t}` : t,
			arrow: !!n,
			onPress: n
		});
	}
	var jy, My, Ny = s((() => {
		jy = N(), As(), I(), {TableRow: My} = F;
	})), Py = /* @__PURE__ */ l({ PluginIcon: () => PluginIcon });
	function PluginIcon({ icon: e, defaultIcon: t = Ly, size: n = 20, danger: r = !1, tintColor: i, style: a }) {
		var o = Ry(), s = e?.startsWith("data:");
		return /*#__PURE__*/ (0, Fy.jsx)(Iy.Image, {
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
	var Fy, Iy, Ly, Ry, zy = s((() => {
		Fy = N(), ca(), Ko(), I(), Iy = j(), Ly = getAssetIdByName("PuzzlePieceIcon", "png"), Ry = F.createStyles({
			icon: { tintColor: M.default.colors.TEXT_STRONG },
			danger: { tintColor: M.default.colors.TEXT_FEEDBACK_CRITICAL }
		});
	})), By = /* @__PURE__ */ l({ default: () => PluginRelationsListActionSheet });
	function PluginRow({ plugin: e, dependency: t, variant: n, showInstalledVersion: r = !1 }) {
		var { id: i, name: a, version: o, icon: s } = e.manifest, c = `${i}${r ? `@${qr(o)}` : ""}${t ? ` ${Ky(t)}` : ""}`;
		return /*#__PURE__*/ (0, Vy.jsx)(Wy, {
			icon: /*#__PURE__*/ (0, Vy.jsx)(PluginIcon, {
				danger: n === "danger",
				icon: s ?? void 0,
				size: 24
			}),
			label: a,
			subLabel: c,
			variant: n,
			onPress: function onPress() {
				return Sa.setString(c);
			}
		});
	}
	function PluginRelationsListActionSheet({ title: e, unsatisfiedTitle: t, dependencyMap: n, plugins: r, unsatisfiedPlugins: i }) {
		return /*#__PURE__*/ (0, Vy.jsx)(Hy, { children: /*#__PURE__*/ (0, Vy.jsxs)(Uy, {
			spacing: 24,
			style: { paddingTop: 8 },
			children: [/*#__PURE__*/ (0, Vy.jsx)(Gy, {
				hasIcons: !0,
				title: e,
				children: r.map(function(e) {
					return /*#__PURE__*/ (0, Vy.jsx)(PluginRow, {
						plugin: e,
						dependency: n?.[e.manifest.id],
						showInstalledVersion: !0
					}, e.manifest.id);
				})
			}), !!i?.length && /*#__PURE__*/ (0, Vy.jsx)(Gy, {
				hasIcons: !0,
				title: t,
				children: i?.map(function(e) {
					if (typeof e == "string") {
						var t = n?.[e];
						return /*#__PURE__*/ (0, Vy.jsx)(Wy, {
							icon: /*#__PURE__*/ (0, Vy.jsx)(PluginIcon, {
								icon: "CircleQuestionIcon",
								danger: !0,
								size: 24
							}),
							label: e,
							subLabel: `${e} (não instalado) ${Ky(t)}`,
							variant: "danger",
							onPress: function onPress() {
								return Sa.setString(e);
							}
						}, e);
					}
					return /*#__PURE__*/ (0, Vy.jsx)(PluginRow, {
						plugin: e,
						variant: "danger",
						dependency: n?.[e.manifest.id]
					}, e.manifest.id);
				})
			})]
		}) });
	}
	var Vy, Hy, Uy, Wy, Gy, Ky, qy = s((() => {
		Vy = N(), I(), wa(), Xr(), zy(), {ActionSheet: Hy, Stack: Uy, TableRow: Wy, TableRowGroup: Gy} = F, Ky = function formatDependencyRequirement(e) {
			return `(${e.version ?? "*"} ${e.optional ? "opcional" : "obrigatória"})`;
		};
	})), Jy = /* @__PURE__ */ l({
		IdRow: () => IdRow,
		default: () => PluginOptionsActionSheet,
		showCopiedToClipboardToast: () => showCopiedToClipboardToast
	});
	function PluginOptionsActionSheet({ plugin: e, sheetKey: t }) {
		return /*#__PURE__*/ (0, J.jsx)(Xy, { children: /*#__PURE__*/ (0, J.jsx)(U_, { children: /*#__PURE__*/ (0, J.jsx)(PluginTooltipsProvider, { children: /*#__PURE__*/ (0, J.jsx)(PluginOptions, {
			plugin: e,
			sheetKey: t
		}) }) }) });
	}
	function PluginOptions({ plugin: e, sheetKey: t }) {
		var n = usePluginEnabledInActiveSlot(e), r = getInternalPluginMeta(e), i = isPluginEssential(r), a = isPluginPendingUpdate(e), { name: o, author: s, contributors: c, description: l, icon: u, version: d } = e.manifest, [f, p] = usePluginTooltip(X_.PendingUpdate);
		return /*#__PURE__*/ (0, J.jsxs)(nb, {
			spacing: 24,
			style: { paddingTop: 8 },
			children: [
				/*#__PURE__*/ (0, J.jsx)(mx, {
					info: {
						name: o,
						description: l,
						icon: u,
						i18n: e.manifest.i18n,
						version: qr(d)
					},
					author: /*#__PURE__*/ (0, J.jsx)(px, {
						pluginName: o,
						author: s,
						contributors: c
					}),
					tags: /*#__PURE__*/ (0, J.jsx)(cx, { tags: installedPluginTags(e, n) }),
					actions: !i && /*#__PURE__*/ (0, J.jsx)(Yy.Pressable, {
						onPress: function onPress() {
							a && p();
						},
						ref: f,
						children: /*#__PURE__*/ (0, J.jsx)(gx, {
							plugin: e,
							enabled: n,
							toggleDisabled: a
						})
					})
				}),
				/*#__PURE__*/ (0, J.jsx)(PluginActions, {
					plugin: e,
					closeSheet: function closeSheet() {
						Is.hideActionSheet(t);
					}
				}),
				/*#__PURE__*/ (0, J.jsx)(ErrorsSection, {
					plugin: e,
					meta: r
				}),
				/*#__PURE__*/ (0, J.jsx)(UpdatesSection, {
					plugin: e,
					meta: r
				}),
				/*#__PURE__*/ (0, J.jsx)(AdvancedSection, {
					plugin: e,
					meta: r
				})
			]
		});
	}
	function ErrorsSection({ plugin: e, meta: t }) {
		var n = [...e.errors, ...t.nativeErrors];
		return n.length > 0 && /*#__PURE__*/ (0, J.jsx)(Qy, {
			hasIcons: !0,
			children: /*#__PURE__*/ (0, J.jsx)($y, {
				variant: "danger",
				label: "Erros",
				icon: /*#__PURE__*/ (0, J.jsx)(TableRowAssetIcon, {
					variant: "danger",
					name: "CircleErrorIcon"
				}),
				subLabel: `${p_(n.length, "erro", "erros")}. Toque para copiar.`,
				onPress: function onPress() {
					Sa.setString(n.map(formatPluginSystemErrorPayload).join("\n\n")), showCopiedToClipboardToast();
				}
			})
		});
	}
	function AdvancedSection({ plugin: e, meta: t }) {
		var n = usePluginFlags(e), r = usePluginStatus(e), i = getPluginDependents(e, !0), a = getPluginDependencies(e, !1), { id: o, name: s } = e.manifest;
		return /*#__PURE__*/ (0, J.jsxs)(Qy, {
			hasIcons: !0,
			title: "Avançado",
			children: [
				/*#__PURE__*/ (0, J.jsx)(IdRow, { id: o }),
				/*#__PURE__*/ (0, J.jsx)($y, {
					icon: /*#__PURE__*/ (0, J.jsx)(TableRowAssetIcon, { name: "CircleInformationIcon" }),
					label: "Status",
					subLabel: bitFieldToString(O, r)
				}),
				/*#__PURE__*/ (0, J.jsx)($y, {
					icon: /*#__PURE__*/ (0, J.jsx)(TableRowAssetIcon, { name: "FlagIcon" }),
					label: "Sinalizadores",
					subLabel: bitFieldToString(k, n)
				}),
				t.iflags > 0 && /*#__PURE__*/ (0, J.jsx)($y, {
					icon: /*#__PURE__*/ (0, J.jsx)(TableRowAssetIcon, { name: "FlagIcon" }),
					label: "Sinalizadores internos",
					subLabel: bitFieldToString(fi, t.iflags)
				}),
				a.length > 0 && /*#__PURE__*/ (0, J.jsx)($y, {
					icon: /*#__PURE__*/ (0, J.jsx)(TableRowAssetIcon, { name: "ListBulletsIcon" }),
					label: "Dependências",
					subLabel: `${s} depende de ${p_(a.length, "outro plugin", "outros plugins")}`,
					onPress: function onPress() {
						Is.openLazy(Promise.resolve().then(() => (qy(), By)), `plugin-deps-${o}`, {
							title: `Dependências de ${s}`,
							unsatisfiedTitle: `Dependências não atendidas de ${s}`,
							unsatisfiedPlugins: getUnsatisfiedPluginDependencies(e).map(function(e) {
								return B.get(e) ?? e;
							}),
							plugins: a,
							dependencyMap: e.manifest.dependencies
						}, "stack");
					}
				}),
				i.length > 0 && /*#__PURE__*/ (0, J.jsx)($y, {
					icon: /*#__PURE__*/ (0, J.jsx)(TableRowAssetIcon, { name: "ListBulletsIcon" }),
					label: "Dependentes",
					subLabel: `${p_(i.length, "outro plugin depende", "outros plugins dependem")} de ${s}`,
					onPress: function onPress() {
						Is.openLazy(Promise.resolve().then(() => (qy(), By)), `plugin-dependents-${o}`, {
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
		return usePluginFlags(e), /*#__PURE__*/ (0, J.jsxs)(Qy, {
			title: "Atualizações",
			children: [
				!isPluginInternal(t) && /*#__PURE__*/ (0, J.jsx)(AllowUpdatesRow, {
					plugin: e,
					held: n?.held ?? !1
				}),
				/*#__PURE__*/ (0, J.jsx)(RepositoryPickerRow, {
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
				/*#__PURE__*/ (0, J.jsx)(RefPickerRow, {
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
		return /*#__PURE__*/ (0, J.jsx)(eb, {
			icon: /*#__PURE__*/ (0, J.jsx)(TableRowAssetIcon, { IconComponent: lookupGeneratedIconComponent("RefreshIcon") }),
			label: "Permitir atualizações",
			subLabel: n ? void 0 : /*#__PURE__*/ (0, J.jsxs)(tb, {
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
		return /*#__PURE__*/ (0, J.jsx)($y, {
			icon: /*#__PURE__*/ (0, J.jsx)(TableRowAssetIcon, { name: "IdIcon" }),
			label: "ID",
			subLabel: e,
			onPress: function onPress() {
				Sa.setString(e), showCopiedToClipboardToast();
			}
		});
	}
	function PluginActions({ plugin: e, closeSheet: t }) {
		var [n, r] = usePluginTooltip(X_.ControlBlocked), [i, a] = usePluginTooltip(X_.Start), o = getInternalPluginMeta(e), s = isPluginStartable(e), c = isPluginStarted(e), l = usePluginEnabled(e), u = !!usePluginStatus(e), d = !u && (!s || dl), f = Yg(e.manifest.id), p = function control(t, n) {
			return Jg.run(e.manifest.id, async function() {
				try {
					await t();
				} catch (e) {
					showErrorToast(messageOf$1(e), n);
				}
			});
		};
		return /*#__PURE__*/ (0, J.jsxs)(nb, {
			direction: "horizontal",
			justify: "space-around",
			style: {
				paddingHorizontal: 8,
				paddingVertical: 16
			},
			children: [
				Uv(e) && /*#__PURE__*/ (0, J.jsx)(Yy.Pressable, {
					onPress: function onPress() {
						c || a();
					},
					children: /*#__PURE__*/ (0, J.jsx)(Zy, {
						ref: i,
						variant: "secondary",
						size: "lg",
						icon: ab,
						label: "Configurações",
						disabled: !c,
						onPress: function onPress() {
							openPluginSettings(e), t();
						}
					})
				}),
				l && !isPluginEssential(o) && /*#__PURE__*/ (0, J.jsx)(Yy.Pressable, {
					onPress: function onPress() {
						d && r();
					},
					children: /*#__PURE__*/ (0, J.jsx)(Zy, {
						ref: n,
						variant: "secondary",
						size: "lg",
						icon: u ? ob : ib,
						label: u ? "Parar" : "Iniciar",
						disabled: d || f,
						onPress: function onPress() {
							return p(function() {
								return u ? stopPlugin(e) : runPluginLate(e);
							}, "RUN_STOP_ERROR");
						}
					})
				}),
				u && !isPluginEssential(o) && /*#__PURE__*/ (0, J.jsx)(Zy, {
					variant: "secondary",
					size: "lg",
					icon: cb,
					label: "Reiniciar",
					disabled: f || dl,
					onPress: function onPress() {
						return p(async function() {
							await stopPlugin(e), await runPluginLate(e);
						}, "RESTART_ERROR");
					}
				}),
				/*#__PURE__*/ (0, J.jsx)(Zy, {
					variant: "secondary",
					size: "lg",
					icon: rb,
					label: "Limpar dados",
					onPress: function onPress() {
						showPluginClearDataConfirmation(e, t);
					}
				}),
				!isPluginInternal(o) && /*#__PURE__*/ (0, J.jsx)(Zy, {
					variant: "destructive",
					size: "lg",
					icon: sb,
					label: hasPluginStub(o) ? "Desinstalar atualizações" : "Desinstalar",
					onPress: function onPress() {
						showPluginUninstallConfirmation(e, t);
					}
				})
			]
		});
	}
	function showCopiedToClipboardToast() {
		zs.open("HUECORD_PLUGIN_SETTINGS_COPIED", {
			text: "Copiado para a área de transferência",
			icon: lb
		});
	}
	var J, Yy, Xy, Zy, Qy, $y, eb, tb, nb, rb, ib, ab, ob, sb, cb, lb, ub = s((() => {
		J = N(), ca(), As(), Bs(), I(), wa(), V(), Kg(), Xr(), Zo(), Yy = j(), K_(), iS(), Xg(), Wv(), zv(), h_(), bx(), xy(), Ay(), Ny(), $_(), {ActionSheet: Xy, IconButton: Zy, TableRowGroup: Qy, TableRow: $y, TableSwitchRow: eb, Text: tb, Stack: nb} = F, rb = getAssetIdByName("FileWarningIcon", "png"), ib = getAssetIdByName("PlayIcon", "png"), ab = getAssetIdByName("SettingsIcon", "png"), ob = getAssetIdByName("HandRequestSpeakIcon", "png"), sb = getAssetIdByName("TrashIcon", "png"), cb = getAssetIdByName("RetryIcon", "png"), lb = lookupGeneratedIconComponent("CopyIcon");
	})), db = /* @__PURE__ */ l({ default: () => BrowsePluginActionSheet });
	function BrowsePluginActionSheet({ entry: e, onInstall: t, sheetKey: n }) {
		var [r, i] = (0, pb.useState)({
			url: e.repoUrl,
			name: e.repoName,
			listing: e.listing
		}), [a, o] = (0, pb.useState)({
			type: "channel",
			channel: e.channel,
			compatible: !0
		}), { listing: s } = r, { id: c, name: l } = s, u = a.type === "version" ? a.version : versionOfChannel(s, a.channel) ?? "";
		return /*#__PURE__*/ (0, fb.jsx)(mb, { children: /*#__PURE__*/ (0, fb.jsxs)(gb, {
			spacing: 24,
			style: { paddingTop: 8 },
			children: [
				/*#__PURE__*/ (0, fb.jsx)(mx, {
					info: s,
					author: /*#__PURE__*/ (0, fb.jsx)(px, {
						pluginName: l,
						author: s.author,
						contributors: s.contributors
					}),
					actions: /*#__PURE__*/ (0, fb.jsx)(hb, {
						size: "sm",
						text: "Instalar",
						icon: vb,
						onPress: function onPress() {
							Is.hideActionSheet(n), t(r.url, a);
						}
					})
				}),
				/*#__PURE__*/ (0, fb.jsxs)(_b, {
					hasIcons: !0,
					title: "Origem",
					children: [/*#__PURE__*/ (0, fb.jsx)(RepositoryPickerRow, {
						text: m_(r.url, r.name),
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
					}), /*#__PURE__*/ (0, fb.jsx)(RefPickerRow, {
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
				/*#__PURE__*/ (0, fb.jsx)(_b, {
					hasIcons: !0,
					title: "Avançado",
					children: /*#__PURE__*/ (0, fb.jsx)(IdRow, { id: c })
				})
			]
		}) });
	}
	var fb, pb, mb, hb, gb, _b, vb, yb = s((() => {
		fb = N(), ca(), Bs(), I(), pb = /* @__PURE__ */ d(A(), 1), zv(), h_(), bx(), ub(), xy(), Ay(), Ny(), {ActionSheet: mb, Button: hb, Stack: gb, TableRowGroup: _b} = F, vb = getAssetIdByName("DownloadIcon", "png");
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/contacts.ts
	function openUserProfile(e) {
		var [t] = lookupModule(Mt("showUserProfileActionSheet").and(C(xb([
			Ys,
			Cb("UserStore"),
			Sb(1),
			Sb(2),
			Sb(3),
			D
		]))));
		t ? t({ userId: e }, "stack") : showErrorToast("Não foi possível abrir o perfil do usuário", "OPEN_PROFILE_ERROR");
	}
	function openLink(e) {
		var t = function open() {
			return bb.Linking.openURL(e);
		}, [n] = lookupModule(w("handleClick").and(C(xb([
			Sb(1),
			Cb("ChannelStore"),
			Cb("GuildStore"),
			Sb(2),
			Cb("MessageStore"),
			D
		]))));
		n ? n.handleClick({
			href: e,
			onConfirm: t
		}) : t();
	}
	var bb, xb, Sb, Cb, wb = s((() => {
		Uo(), Xs(), cc(), E(), T(), bb = j(), iS(), {ordered: xb, relative: Sb} = C, Cb = function getStoreModuleId(e) {
			return lookupModule(ac(e))[1];
		};
	})), Tb = /* @__PURE__ */ l({ default: () => PluginContributorsActionSheet });
	function PluginContributorsActionSheet({ pluginName: e, author: t, contributors: n }) {
		var [r, i] = (0, Db.useState)(0), a = (0, Db.useCallback)(function(e) {
			return i(e.nativeEvent.layout.width);
		}, []), o = (0, Db.useMemo)(function() {
			return [t, ...n].map(function(e, t) {
				var n = parsePluginContributor(e) ?? {
					name: e,
					ids: [],
					links: []
				};
				return {
					id: String(t),
					label: n.name,
					page: /*#__PURE__*/ (0, Eb.jsx)(ContributorEntries, { contributor: n })
				};
			});
		}, [t, n]), s = Ib({
			items: o,
			pageWidth: r
		}), c = Bb(), l = /*#__PURE__*/ (0, Eb.jsx)(ContributorsSheetTitle, { title: `Colaboradores de ${e}` });
		if (o.length === 1) {
			var [u] = o;
			return /*#__PURE__*/ (0, Eb.jsx)(kb, {
				scrollable: !0,
				header: l,
				children: /*#__PURE__*/ (0, Eb.jsx)(Ob.View, {
					style: c.body,
					children: u.page
				})
			});
		}
		return /*#__PURE__*/ (0, Eb.jsx)(kb, {
			scrollable: !0,
			header: l,
			children: /*#__PURE__*/ (0, Eb.jsxs)(Ob.View, {
				style: c.body,
				onLayout: a,
				children: [/*#__PURE__*/ (0, Eb.jsx)(Ob.View, { children: /*#__PURE__*/ (0, Eb.jsx)(Nb, {
					state: s,
					grow: o.length <= Rb
				}) }), /*#__PURE__*/ (0, Eb.jsx)(Ab, { state: s })]
			})
		});
	}
	function ContributorsSheetTitle({ title: e }) {
		var t = Bb();
		return /*#__PURE__*/ (0, Eb.jsx)(Ob.View, {
			style: t.header,
			children: /*#__PURE__*/ (0, Eb.jsx)(Pb, {
				variant: "redesign/heading-18/bold",
				color: "mobile-text-heading-primary",
				accessibilityRole: "header",
				children: e
			})
		});
	}
	function ContributorEntries({ contributor: e }) {
		var t = Bb(), { bottom: n } = Pa.useSafeAreaInsets(), r = [...new Set(e.ids)].slice(0, Lb), i = Array.from(new Map(e.links.map(function(e) {
			return [e.url, e];
		})).values()).slice(0, Lb);
		return /*#__PURE__*/ (0, Eb.jsx)(Ob.View, {
			style: [t.page, { paddingBottom: 16 + n }],
			children: r.length || i.length ? /*#__PURE__*/ (0, Eb.jsx)(ContributorEntryRows, {
				name: e.name,
				ids: r,
				links: i
			}) : /*#__PURE__*/ (0, Eb.jsx)(Pb, {
				variant: "text-md/medium",
				color: "text-muted",
				children: "Nenhuma informação de contato."
			})
		});
	}
	function ContributorEntryRows({ name: e, ids: t, links: n }) {
		return /*#__PURE__*/ (0, Eb.jsxs)(Mb, {
			hasIcons: !0,
			title: `Contatos de ${e}`,
			children: [t.map(function(e) {
				return /*#__PURE__*/ (0, Eb.jsx)(jb, {
					icon: /*#__PURE__*/ (0, Eb.jsx)(TableRowAssetIcon, { name: "ClydeIcon" }),
					label: "Discord",
					subLabel: e,
					arrow: !0,
					onPress: function onPress() {
						return openUserProfile(e);
					}
				}, e);
			}), n.map(function({ url: e, label: t }) {
				return /*#__PURE__*/ (0, Eb.jsx)(jb, {
					icon: /*#__PURE__*/ (0, Eb.jsx)(TableRowAssetIcon, { name: "LinkIcon" }),
					label: t ?? zb(e),
					subLabel: t ? zb(e) : void 0,
					arrow: !0,
					onPress: function onPress() {
						return openLink(e);
					}
				}, e);
			})]
		});
	}
	var Eb, Db, Ob, kb, Ab, jb, Mb, Nb, Pb, Fb, Ib, Lb, Rb, zb, Bb, Vb = s((() => {
		Eb = N(), As(), I(), Fa(), Xr(), Db = /* @__PURE__ */ d(A(), 1), Ob = j(), wb(), {BottomSheet: kb, SegmentedControlPages: Ab, TableRow: jb, TableRowGroup: Mb, Tabs: Nb, Text: Pb, createStyles: Fb, useSegmentedControlState: Ib} = F, Lb = 5, Rb = 3, zb = function formatLink(e) {
			return e.replace(/^(?:https?:\/\/|mailto:)/i, "").replace(/\/$/, "");
		}, Bb = Fb({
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
		Is.openLazy(Promise.resolve().then(() => (ub(), Jy)), t, {
			plugin: e,
			sheetKey: t
		});
	}
	function showBrowsePluginActionSheet(e) {
		var t = "browse-plugin-action-sheet";
		Is.openLazy(Promise.resolve().then(() => (yb(), db)), t, {
			...e,
			sheetKey: t
		});
	}
	function showPluginContributorsActionSheet(e) {
		Is.openLazy(Promise.resolve().then(() => (Vb(), Tb)), "plugin-contributors-action-sheet", e, "stack");
	}
	var Hb = s((() => {
		Bs();
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/Pill.tsx
	function Pill({ label: e, icon: t, trailingIcon: n = Jb, accessibilityLabel: r, onPress: i }) {
		var a = Yb();
		return /*#__PURE__*/ (0, Ub.jsxs)(Wb.Pressable, {
			accessibilityRole: "button",
			accessibilityLabel: r,
			accessibilityValue: { text: e },
			android_ripple: Kb,
			hitSlop: qb,
			style: a.pill,
			onPress: i,
			children: [
				t != null && /*#__PURE__*/ (0, Ub.jsx)(Wb.Image, {
					source: t,
					style: a.pillIcon
				}),
				/*#__PURE__*/ (0, Ub.jsx)(Gb, {
					color: "control-secondary-text-default",
					variant: "text-sm/semibold",
					lineClamp: 1,
					style: a.pillText,
					children: e
				}),
				n != null && /*#__PURE__*/ (0, Ub.jsx)(Wb.Image, {
					source: n,
					style: a.pillIcon
				})
			]
		});
	}
	var Ub, Wb, Gb, Kb, qb, Jb, Yb, Xb = s((() => {
		Ub = N(), ca(), Ko(), I(), Wb = j(), {Text: Gb} = F, Kb = { borderless: !1 }, qb = {
			top: 12,
			bottom: 12,
			left: 4,
			right: 4
		}, Jb = getAssetIdByName("ChevronSmallDownIcon", "png"), Yb = F.createStyles({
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
				backgroundColor: M.default.colors.CONTROL_SECONDARY_BACKGROUND_DEFAULT,
				borderWidth: 1,
				borderColor: M.default.colors.CONTROL_SECONDARY_BORDER_DEFAULT
			},
			pillText: { flexShrink: 1 },
			pillIcon: {
				tintColor: M.default.colors.CONTROL_SECONDARY_TEXT_DEFAULT,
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
	var Y, Zb, Qb, $b, ex, tx, nx, rx, ix, ax, ox, sx, cx, lx, ux, dx, fx, px, mx, hx, gx, _x, vx, yx, bx = s((() => {
		Y = N(), ca(), ns(), vs(), Ko(), I(), V(), Kg(), Xr(), Zb = /* @__PURE__ */ d(A(), 1), Qb = j(), Bv(), iS(), Xg(), Wv(), ry(), Hb(), h_(), Xb(), zy(), $_(), {Card: $b, Text: ex, Stack: tx, Button: nx, createStyles: rx} = F, ix = getAssetIdByName("SettingsIcon", "png"), ax = getAssetIdByName("DownloadIcon", "png"), ox = { borderless: !1 }, sx = /*#__PURE__*/ (0, Zb.memo)(function PluginCard({ onPress: e, accessibilityHint: t, ...n }) {
			var r = yx(), i = /*#__PURE__*/ (0, Y.jsx)(mx, {
				...n,
				compact: !0
			});
			return /*#__PURE__*/ (0, Y.jsx)($b, {
				style: [r.card, P.grow],
				children: e ? /*#__PURE__*/ (0, Y.jsx)(Qb.Pressable, {
					accessibilityRole: "button",
					accessibilityLabel: n.info.name,
					accessibilityHint: t,
					android_ripple: ox,
					style: [r.cardContent, P.grow],
					onPress: e,
					children: i
				}) : /*#__PURE__*/ (0, Y.jsx)(Qb.View, {
					style: [r.cardContent, P.grow],
					children: i
				})
			});
		}), cx = /*#__PURE__*/ (0, Zb.memo)(function PluginTags({ tags: e }) {
			var t = yx();
			return e.length ? /*#__PURE__*/ (0, Y.jsx)(Qb.View, {
				style: t.tagRow,
				children: e.map(function(e) {
					return /*#__PURE__*/ (0, Y.jsx)(Qb.View, {
						style: [t.tag, t[`${e.tone}Border`]],
						children: /*#__PURE__*/ (0, Y.jsx)(ex, {
							variant: "text-xs/semibold",
							style: t[`${e.tone}Text`],
							children: e.label
						})
					}, e.key);
				})
			}) : null;
		}), lx = getAssetIdByName("GlobeEarthIcon", "png"), ux = { borderless: !1 }, dx = 24, fx = 36, px = /*#__PURE__*/ (0, Zb.memo)(function PluginAuthor({ pluginName: e, author: t, contributors: n = [], small: r }) {
			var i = r ? "text-sm/medium" : "heading-md/medium", a = yx(), o = parsePluginContributor(t);
			if (!o || !(o.ids.length || o.links.length || n.length)) return /*#__PURE__*/ (0, Y.jsx)(ex, {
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
				if (d.length <= dx) l = d, u++;
				else {
					u === c.length - 1 && d.length <= fx && (l = d, u++);
					break;
				}
			}
			var f = c.length - u;
			return /*#__PURE__*/ (0, Y.jsx)(Qb.Pressable, {
				accessibilityRole: "button",
				accessibilityHint: "Mostra os contatos do autor e dos colaboradores",
				android_ripple: ux,
				style: a.author,
				onPress: function onPress() {
					return showPluginContributorsActionSheet({
						pluginName: e,
						author: t,
						contributors: n
					});
				},
				children: /*#__PURE__*/ (0, Y.jsxs)(ex, {
					variant: i,
					style: a.authorClickableText,
					children: [o.name, s ? l ? `, ${l}` + (f ? `, ${p_(f, "colaborador", "colaboradores")}` : "") : `, ${p_(s, "colaborador", "colaboradores")}` : ""]
				})
			});
		}), mx = /*#__PURE__*/ (0, Zb.memo)(function PluginInfo({ info: { name: e, description: t, i18n: n, icon: r, version: i, size: a, repository: o, onPressVersion: s, onPressRepository: c }, author: l, extraInfo: u, actions: d, footer: f, tags: p, buttons: m, compact: h }) {
			var g = yx(), { name: _, description: v } = useLocalized({
				name: e,
				description: t,
				i18n: n
			}), y = i && !a ? `v${i}` : void 0;
			return /*#__PURE__*/ (0, Y.jsxs)(tx, {
				spacing: 10,
				children: [
					/*#__PURE__*/ (0, Y.jsxs)(tx, {
						direction: "horizontal",
						spacing: 12,
						style: [P.grow, g.topContainer],
						children: [
							/*#__PURE__*/ (0, Y.jsx)(Qb.View, {
								style: g.iconTile,
								children: /*#__PURE__*/ (0, Y.jsx)(PluginIcon, {
									icon: r ?? void 0,
									size: 24
								})
							}),
							/*#__PURE__*/ (0, Y.jsxs)(tx, {
								spacing: 2,
								style: P.flex,
								children: [/*#__PURE__*/ (0, Y.jsx)(ex, {
									variant: "heading-md/bold",
									color: "text-strong",
									lineClamp: 2,
									children: _
								}), l ? /*#__PURE__*/ (0, Y.jsxs)(tx, {
									direction: "horizontal",
									spacing: 0,
									align: "baseline",
									style: g.byline,
									children: [
										/*#__PURE__*/ (0, Y.jsxs)(ex, {
											color: "text-subtle",
											variant: "text-sm/medium",
											children: ["por", " "]
										}),
										l,
										y ? /*#__PURE__*/ (0, Y.jsx)(ex, {
											color: "text-subtle",
											variant: "text-sm/medium",
											children: ` \u2022 ${y}`
										}) : null
									]
								}) : y && /*#__PURE__*/ (0, Y.jsx)(ex, {
									color: "text-subtle",
									variant: "text-sm/medium",
									children: y
								})]
							}),
							u,
							a && (s ? /*#__PURE__*/ (0, Y.jsx)(Pill, {
								label: i ? `${i} \u2022 ${a}` : a,
								accessibilityLabel: `Mudar a versão de ${_}`,
								onPress: s
							}) : /*#__PURE__*/ (0, Y.jsx)(ex, {
								color: "text-subtle",
								variant: "text-sm/medium",
								children: i ? `${i} \u2022 ${a}` : a
							})),
							d
						]
					}),
					o && (c ? /*#__PURE__*/ (0, Y.jsx)(Qb.View, {
						style: g.pillRow,
						children: /*#__PURE__*/ (0, Y.jsx)(Pill, {
							label: o,
							icon: lx,
							accessibilityLabel: `Mudar o repositório de ${_}`,
							onPress: c
						})
					}) : /*#__PURE__*/ (0, Y.jsxs)(tx, {
						direction: "horizontal",
						spacing: 4,
						align: "center",
						children: [/*#__PURE__*/ (0, Y.jsx)(Qb.Image, {
							source: lx,
							style: g.repositoryIcon
						}), /*#__PURE__*/ (0, Y.jsx)(ex, {
							color: "text-subtle",
							variant: "text-sm/medium",
							lineClamp: 1,
							children: o
						})]
					})),
					!!v && /*#__PURE__*/ (0, Y.jsx)(ex, {
						style: P.grow,
						variant: "text-md/medium",
						color: "text-default",
						lineClamp: h ? 4 : void 0,
						children: v
					}),
					p,
					f,
					m ? /*#__PURE__*/ (0, Y.jsx)(Qb.View, {
						style: g.buttonRow,
						children: m
					}) : null
				]
			});
		}), hx = /*#__PURE__*/ (0, Zb.memo)(function InstalledPluginCard({ plugin: e, meta: t }) {
			var n = usePluginEnabledInActiveSlot(e), { manifest: r } = e, { name: i, description: a, icon: o, i18n: s, author: c, contributors: l } = r, u = qr(r.version), d = (0, Zb.useMemo)(function() {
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
			var f = isPluginEssential(t), p = isPluginStarted(e), m = isPluginPendingUpdate(e), h = f || m, [g, _] = usePluginTooltip(X_.Start), [v, y] = usePluginTooltip(f ? X_.Essential : X_.PendingUpdate);
			return /*#__PURE__*/ (0, Y.jsx)(sx, {
				info: d,
				author: /*#__PURE__*/ (0, Y.jsx)(px, {
					pluginName: i,
					author: c,
					contributors: l,
					small: !0
				}),
				tags: /*#__PURE__*/ (0, Y.jsx)(cx, { tags: installedPluginTags(e, n) }),
				accessibilityHint: "Abre as opções do plugin",
				onPress: function onPress() {
					showPluginOptionsActionSheet(e);
				},
				actions: /*#__PURE__*/ (0, Y.jsx)(Qb.Pressable, {
					onPress: function onPress() {
						h && y();
					},
					ref: v,
					children: /*#__PURE__*/ (0, Y.jsx)(gx, {
						plugin: e,
						enabled: n,
						toggleDisabled: h
					})
				}),
				buttons: Uv(e) ? /*#__PURE__*/ (0, Y.jsx)(Qb.Pressable, {
					ref: g,
					onPress: function onPress() {
						p || _();
					},
					children: /*#__PURE__*/ (0, Y.jsx)(nx, {
						size: "sm",
						variant: "secondary",
						text: "Configurar",
						icon: ix,
						disabled: !p,
						onPress: function onPress() {
							openPluginSettings(e);
						}
					}, p ? "started" : "stopped")
				}) : void 0
			});
		}), gx = /*#__PURE__*/ (0, Zb.memo)(function InstalledPluginSwitch({ plugin: e, enabled: t, toggleDisabled: n }) {
			var r = Yg(e.manifest.id);
			return /*#__PURE__*/ (0, Y.jsx)(FormSwitch, {
				disabled: n || r,
				onValueChange: function onValueChange(t) {
					(t ? handleEnablePlugin(e) : handleDisablePlugin(e)).catch(function(e) {
						return showErrorToast(messageOf$1(e), "TOGGLE_ERROR");
					});
				},
				value: t
			}, e.manifest.id);
		}), _x = /*#__PURE__*/ (0, Zb.memo)(function BrowsePluginCard({ entry: e, onInstall: t }) {
			var [n, r] = (0, Zb.useState)(!1), { listing: i } = e, a = (0, Zb.useMemo)(function() {
				return {
					...i,
					version: e.version || void 0
				};
			}, [i, e.version]), o = (0, Zb.useCallback)(function(e, n) {
				r(!0), t(i.id, e, n).finally(function() {
					return r(!1);
				});
			}, [t, i.id]), s = function showSheet() {
				showBrowsePluginActionSheet({
					entry: e,
					onInstall: o
				});
			};
			return /*#__PURE__*/ (0, Y.jsx)(sx, {
				info: a,
				author: /*#__PURE__*/ (0, Y.jsx)(px, {
					pluginName: i.name,
					author: i.author,
					contributors: i.contributors,
					small: !0
				}),
				tags: e.fresh ? /*#__PURE__*/ (0, Y.jsx)(cx, { tags: [vx] }) : void 0,
				accessibilityHint: "Abre as opções de instalação",
				onPress: s,
				buttons: /*#__PURE__*/ (0, Y.jsx)(nx, {
					size: "sm",
					text: n ? "Instalando..." : "Instalar",
					icon: ax,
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
		}), vx = {
			key: "new",
			label: "Novo",
			tone: "brand"
		}, yx = rx({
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
				backgroundColor: M.default.colors.BACKGROUND_MOD_SUBTLE
			},
			byline: { flexWrap: "wrap" },
			author: { flexShrink: 1 },
			authorClickableText: {
				color: M.default.colors.TEXT_BRAND,
				fontWeight: "bold"
			},
			repositoryIcon: {
				tintColor: M.default.colors.TEXT_MUTED,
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
			positiveBorder: { borderColor: M.default.colors.TEXT_FEEDBACK_POSITIVE },
			positiveText: { color: M.default.colors.TEXT_FEEDBACK_POSITIVE },
			criticalBorder: { borderColor: M.default.colors.TEXT_FEEDBACK_CRITICAL },
			criticalText: { color: M.default.colors.TEXT_FEEDBACK_CRITICAL },
			brandBorder: { borderColor: M.default.colors.TEXT_BRAND },
			brandText: { color: M.default.colors.TEXT_BRAND },
			warningBorder: { borderColor: M.default.colors.TEXT_FEEDBACK_WARNING },
			warningText: { color: M.default.colors.TEXT_FEEDBACK_WARNING },
			mutedBorder: { borderColor: M.default.colors.TEXT_MUTED },
			mutedText: { color: M.default.colors.TEXT_MUTED }
		});
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginDependentsChoiceAlert.tsx
	function PluginDependentsChoiceAlert({ title: e, content: t, confirmText: n, cancelText: r = "Cancelar", confirmVariant: i = "destructive", toggleLabel: a, locked: o, selectable: s, defaultSelected: c = !0, action: l }) {
		var { available: u, bodyRef: d, onLayout: f, actionsEnd: p } = useAlertBodyHeight(), m = (0, Sx.useMemo)(function() {
			return [...o, ...s].map(cv);
		}, [o, s]), [h, g] = (0, Sx.useState)(168 * m.length), [_, v] = (0, Sx.useState)(function() {
			return new Set(c ? s.map(function(e) {
				return e.manifest.id;
			}) : void 0);
		}), y = (0, Sx.useCallback)(function(e) {
			return s.some(function(t) {
				return t.manifest.id === e;
			});
		}, [s]), ee = (0, Sx.useCallback)(function(e, t) {
			v(function(n) {
				var r = new Set(n);
				return t ? r.add(e) : r.delete(e), r;
			});
		}, []), te = (0, Sx.useCallback)(function({ id: e }) {
			return {
				actions: /*#__PURE__*/ (0, xx.jsx)(Checkbox, {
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
		return /*#__PURE__*/ (0, xx.jsx)(wx, {
			title: e,
			content: t,
			extraContent: /*#__PURE__*/ (0, xx.jsx)(Cx.View, {
				ref: d,
				onLayout: f,
				style: { height: Math.min(h, u) },
				children: /*#__PURE__*/ (0, xx.jsx)(PluginFlashList, {
					plugins: m,
					onContentSizeChange: function onContentSizeChange(e, t) {
						return g(t);
					},
					extrasOf: te
				})
			}),
			actions: /*#__PURE__*/ (0, xx.jsxs)(xx.Fragment, { children: [
				/*#__PURE__*/ (0, xx.jsx)(Tx, {
					text: n,
					variant: i,
					onPress: function onPress() {
						return l(_);
					}
				}),
				/*#__PURE__*/ (0, xx.jsx)(Tx, {
					text: r,
					variant: "secondary"
				}),
				p
			] })
		});
	}
	var xx, Sx, Cx, wx, Tx, Ex = s((() => {
		xx = N(), hs(), I(), Sx = /* @__PURE__ */ d(A(), 1), Cx = j(), Wg(), bx(), uv(), {AlertModal: wx, AlertActionButton: Tx} = F;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginHasDependenciesAlert.tsx
	function PluginHasDependenciesAlert({ plugin: e, dependencies: t, action: n }) {
		var { available: r, bodyRef: i, onLayout: a, actionsEnd: o } = useAlertBodyHeight(), [s, c] = (0, Ox.useState)(168 * t.length);
		return /*#__PURE__*/ (0, Dx.jsx)(Ax, {
			title: "O plugin precisa de outros plugins",
			content: /*#__PURE__*/ (0, Dx.jsxs)(Mx, {
				color: "text-default",
				children: [
					"O plugin",
					" ",
					/*#__PURE__*/ (0, Dx.jsx)(Mx, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.manifest.name
					}),
					" ",
					"depende de",
					" ",
					p_(t.length, "outro plugin", "outros plugins"),
					" ",
					"para funcionar. Se continuar, estes plugins também serão ativados:"
				]
			}),
			extraContent: /*#__PURE__*/ (0, Dx.jsx)(kx.View, {
				ref: i,
				onLayout: a,
				style: { height: Math.min(s, r) },
				children: /*#__PURE__*/ (0, Dx.jsx)(PluginFlashList, {
					plugins: t.map(cv),
					onContentSizeChange: function onContentSizeChange(e, t) {
						return c(t);
					}
				})
			}),
			actions: /*#__PURE__*/ (0, Dx.jsxs)(Dx.Fragment, { children: [
				/*#__PURE__*/ (0, Dx.jsx)(jx, {
					onPress: n,
					text: "Ativar todos",
					variant: "primary"
				}),
				/*#__PURE__*/ (0, Dx.jsx)(jx, {
					text: "Cancelar",
					variant: "secondary"
				}),
				o
			] })
		});
	}
	var Dx, Ox, kx, Ax, jx, Mx, Nx = s((() => {
		Dx = N(), I(), Ox = /* @__PURE__ */ d(A(), 1), kx = j(), Wg(), h_(), bx(), uv(), {AlertModal: Ax, AlertActionButton: jx, Text: Mx} = F;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginMissingDependenciesAlert.tsx
	function PluginMissingDependenciesAlert({ plugin: e, dependencies: t, action: n }) {
		return /*#__PURE__*/ (0, Px.jsx)(Fx, {
			title: "Faltam dependências do plugin",
			content: /*#__PURE__*/ (0, Px.jsxs)(Lx, {
				color: "text-default",
				children: [
					"O plugin",
					" ",
					/*#__PURE__*/ (0, Px.jsx)(Lx, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.manifest.name
					}),
					" ",
					"precisa de plugins que não estão instalados. Instale-os a partir dos seus repositórios para ativá-lo."
				]
			}),
			extraContent: /*#__PURE__*/ (0, Px.jsx)(Rx, { children: t.map(function(e) {
				return /*#__PURE__*/ (0, Px.jsx)(zx, {
					label: e.id,
					subLabel: `Requer a versão ${e.range}`
				}, e.id);
			}) }),
			actions: /*#__PURE__*/ (0, Px.jsxs)(Px.Fragment, { children: [/*#__PURE__*/ (0, Px.jsx)(Ix, {
				text: "Pesquisar plugins",
				variant: "primary",
				onPress: n
			}), /*#__PURE__*/ (0, Px.jsx)(Ix, {
				text: "Cancelar",
				variant: "secondary"
			})] })
		});
	}
	var Px, Fx, Ix, Lx, Rx, zx, Bx = s((() => {
		Px = N(), I(), {AlertModal: Fx, AlertActionButton: Ix, Text: Lx, TableRowGroup: Rx, TableRow: zx} = F;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginUninstallConfirmationAlert.tsx
	function PluginUninstallConfirmationAlert({ plugin: e, dependencies: t, action: n }) {
		var { available: r, bodyRef: i, onLayout: a, actionsEnd: o } = useAlertBodyHeight(), [s, c] = (0, Hx.useState)(168 * t.length), l = isPluginPendingReload(e) || isPluginPendingUpdate(e), u = hasPluginStub(getInternalPluginMeta(e));
		return /*#__PURE__*/ (0, Vx.jsx)(Wx, {
			title: u ? `Desinstalar as atualizações de ${e.manifest.name}?` : `Desinstalar ${e.manifest.name}?`,
			content: /*#__PURE__*/ (0, Vx.jsx)(Kx, {
				color: "text-default",
				children: u ? /*#__PURE__*/ (0, Vx.jsxs)(Vx.Fragment, { children: [
					"A versão integrada de",
					" ",
					/*#__PURE__*/ (0, Vx.jsx)(Kx, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.manifest.name
					}),
					" ",
					"será restaurada. Todos os dados dele serão removidos. Isso não pode ser desfeito."
				] }) : /*#__PURE__*/ (0, Vx.jsxs)(Vx.Fragment, { children: [
					/*#__PURE__*/ (0, Vx.jsx)(Kx, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.manifest.name
					}),
					" ",
					"e todos os dados dele serão removidos. Isso não pode ser desfeito."
				] })
			}),
			extraContent: /*#__PURE__*/ (0, Vx.jsxs)(Vx.Fragment, { children: [l && /*#__PURE__*/ (0, Vx.jsx)(Kx, {
				variant: "text-md/semibold",
				color: "text-feedback-critical",
				children: "Este plugin está esperando recarregar. Desinstalar agora pode causar efeitos colaterais indesejados."
			}), t.length > 0 && /*#__PURE__*/ (0, Vx.jsxs)(Vx.Fragment, { children: [/*#__PURE__*/ (0, Vx.jsxs)(Kx, {
				variant: "text-md/semibold",
				color: "text-feedback-warning",
				children: [
					"Estes plugins precisam de ",
					e.manifest.name,
					"e serão desativados:"
				]
			}), /*#__PURE__*/ (0, Vx.jsx)(Ux.View, {
				ref: i,
				onLayout: a,
				style: { height: Math.min(s, r) },
				children: /*#__PURE__*/ (0, Vx.jsx)(PluginFlashList, {
					plugins: t.map(cv),
					onContentSizeChange: function onContentSizeChange(e, t) {
						return c(t);
					}
				})
			})] })] }),
			actions: /*#__PURE__*/ (0, Vx.jsxs)(Vx.Fragment, { children: [
				/*#__PURE__*/ (0, Vx.jsx)(Gx, {
					onPress: n,
					text: u ? "Desinstalar atualizações" : "Desinstalar",
					variant: "destructive"
				}),
				/*#__PURE__*/ (0, Vx.jsx)(Gx, {
					text: "Cancelar",
					variant: "secondary"
				}),
				o
			] })
		});
	}
	var Vx, Hx, Ux, Wx, Gx, Kx, qx = s((() => {
		Vx = N(), I(), V(), Hx = /* @__PURE__ */ d(A(), 1), Ux = j(), Wg(), bx(), uv(), {AlertModal: Wx, AlertActionButton: Gx, Text: Kx} = F;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/RepoRemoveConfirmationAlert.tsx
	function RepoRemoveConfirmationAlert({ repo: e, action: t }) {
		return /*#__PURE__*/ (0, Jx.jsx)(Yx, {
			title: "Remover o repositório?",
			content: /*#__PURE__*/ (0, Jx.jsxs)(Zx, {
				color: "text-default",
				children: [
					/*#__PURE__*/ (0, Jx.jsx)(Zx, {
						variant: "text-md/semibold",
						color: "text-default",
						children: e.name ?? e.url
					}),
					" ",
					"será removido."
				]
			}),
			actions: /*#__PURE__*/ (0, Jx.jsxs)(Jx.Fragment, { children: [/*#__PURE__*/ (0, Jx.jsx)(Xx, {
				onPress: t,
				text: "Remover",
				variant: "destructive"
			}), /*#__PURE__*/ (0, Jx.jsx)(Xx, {
				text: "Cancelar",
				variant: "secondary"
			})] })
		});
	}
	var Jx, Yx, Xx, Zx, Qx = s((() => {
		Jx = N(), I(), {AlertModal: Yx, AlertActionButton: Xx, Text: Zx} = F;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/navigation.ts
	function currentRoot(e) {
		var t = e.getRootState?.(), n = t?.routes ?? [];
		return n[t?.index ?? n.length - 1]?.name;
	}
	function openSettingsRoute(e, t) {
		var n = function go() {
			currentRoot(e) === $x ? e.navigate(t) : e.navigate($x, { screen: t });
		};
		if (e.isReady()) return n();
		var r = !1, i = e.addListener("ready", function() {
			r || (r = !0, typeof i == "function" && i(), n());
		});
	}
	var $x, eS, tS = s((() => {
		$x = "settings", eS = function isInSettings(e) {
			return currentRoot(e) === $x;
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
		R.openAlert(n, /*#__PURE__*/ (0, nS.jsx)(PluginClearDataConfirmationAlert, {
			plugin: e,
			action
		}));
	}
	function showPluginUninstallConfirmation(e, t) {
		var n = "plugin-uninstall-confirmation";
		async function action() {
			await uninstallExternalPlugin(e), t();
		}
		R.openAlert(n, /*#__PURE__*/ (0, nS.jsx)(PluginUninstallConfirmationAlert, {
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
		e.SettingsComponent && isPluginStarted(e) && openSettingsRoute(fc.getRootNavigationRef(), e.manifest.id);
	}
	function showPluginHasDependenciesAlert(e, t, n) {
		R.openAlert("plugin-has-dependencies", /*#__PURE__*/ (0, nS.jsx)(PluginHasDependenciesAlert, {
			plugin: e,
			dependencies: t,
			action: n
		}));
	}
	function showPluginMissingDependenciesAlert(e, t, n) {
		R.openAlert("plugin-missing-dependencies", /*#__PURE__*/ (0, nS.jsx)(PluginMissingDependenciesAlert, {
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
		R.openAlert(n, /*#__PURE__*/ (0, nS.jsx)(RepoRemoveConfirmationAlert, {
			repo: e,
			action
		}));
	}
	function showPluginHasDependentsAlert(e, t, n, r) {
		R.openAlert("plugin-has-dependents", /*#__PURE__*/ (0, nS.jsx)(PluginDependentsChoiceAlert, {
			title: "Plugin em uso",
			content: /*#__PURE__*/ (0, nS.jsxs)(rS, {
				color: "text-default",
				children: [
					"Outros plugins estão usando",
					" ",
					/*#__PURE__*/ (0, nS.jsx)(rS, {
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
		R.openAlert("plugin-unused-dependencies", /*#__PURE__*/ (0, nS.jsx)(PluginDependentsChoiceAlert, {
			title: "Desativar plugins sem uso?",
			content: /*#__PURE__*/ (0, nS.jsxs)(rS, {
				color: "text-default",
				children: [
					"Estes plugins foram ativados para",
					" ",
					/*#__PURE__*/ (0, nS.jsx)(rS, {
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
		R.openAlert("plugin-relink-dependents", /*#__PURE__*/ (0, nS.jsx)(PluginDependentsChoiceAlert, {
			title: "Reiniciar plugins para ganhar recursos?",
			content: /*#__PURE__*/ (0, nS.jsxs)(rS, {
				color: "text-default",
				children: [
					"Estes plugins foram iniciados enquanto",
					" ",
					/*#__PURE__*/ (0, nS.jsx)(rS, {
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
		zs.open(`HUECORD_PLUGINS_ERROR:${t}`, {
			text: e,
			variant: "critical"
		});
	}
	var nS, rS, iS = s((() => {
		nS = N(), Bs(), I(), pc(), V(), m(), jg(), Ig(), Ex(), Nx(), Bx(), qx(), Qx(), tS(), {Text: rS} = F;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/auto-update.ts
	function autoUpdateDue(e, t) {
		return e.autoUpdate ? t - Math.max(e.lastUpdateCheck ?? 0, e.lastUpdateAttempt ?? 0) >= aS : !1;
	}
	function updatedText(e, t) {
		var n = [...new Set(e)];
		return n.length ? n.length === 1 ? `${t(n[0])} foi atualizado` : `${n.length} plugins foram atualizados` : null;
	}
	var aS, oS = s((() => {
		aS = 36e5;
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
				dependencies: c,
				library: o.library === !0
			}) && i.push({
				id: o.id,
				name: o.name,
				description: o.description,
				size: s?.size
			});
		}
		return i;
	}
	var sS = s((() => {}));
	//#endregion
	//#region src/plugins/start/settings.themes/update.ts
	function isRetryable(e) {
		if (!isPluginSystemErrorPayload(e)) return !1;
		if (e.code === ti.InstallFailed) return !0;
		if (e.code !== ti.ResolveFailed) return !1;
		var t = e.details;
		return t?.type === "unavailable" || t?.type === "unresolved" && t.reason === "unavailable";
	}
	async function updateWithRetries(e, { update: t, refresh: n, wait: r }) {
		for (var _loop = async function(e) {
			var a = i.errors.filter(function({ error: e }) {
				return isRetryable(e);
			});
			if (!a.length) return "break";
			await r(lS * 2 ** (e - 1)), await n();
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
		}, i = await t(e), a = 1; a < cS && await _loop(a) !== "break"; a++);
		return i;
	}
	var cS, lS, uS = s((() => {
		ii(), cS = 5, lS = 1e3;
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
	var dS = s((() => {}));
	//#endregion
	//#region src/plugins/start/settings.plugins/utils/install.ts
	async function waitForPlugin(e) {
		for (var t = 0; t < pS; t += fS) {
			var n = B.get(e);
			if (n) return n;
			await sleep(fS);
		}
		throw Error(`O plugin ${e} não apareceu depois de instalado`);
	}
	function isInstalledAndEnabled(e) {
		var t = B.get(e);
		return !!(t && isPluginEnabledInActiveSlot(t));
	}
	function installAndStartPlugins(e) {
		return l_.hold(function() {
			return installAndStart(e, {
				get: function get(e) {
					return B.get(e);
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
				start: startOrWaitForReload
			});
		});
	}
	var fS, pS, mS = s((() => {
		V(), Sl(), Vo(), uS(), dS(), d_(), fS = 100, pS = 1e4;
	})), hS = /* @__PURE__ */ l({ default: () => NavigatorHeaderWithIcon$1 });
	function NavigatorHeaderWithIcon$1({ title: e, subtitle: t, icon: n }) {
		var r = bS();
		return /*#__PURE__*/ (0, gS.jsx)(_S, {
			icon: /*#__PURE__*/ (0, gS.jsx)(PluginIcon, {
				icon: n,
				size: 24,
				tintColor: r.tint.color,
				style: r.icon
			}),
			title: e,
			subtitle: t
		});
	}
	var gS, _S, vS, yS, bS, xS = s((() => {
		gS = N(), Ko(), I(), zy(), {NavigatorHeader: _S, createStyles: vS} = F, {default: yS} = M, n(NavigatorHeaderWithIcon$1, "NavigatorHeaderWithIcon"), bS = vS({
			icon: { marginEnd: 8 },
			tint: { color: yS.colors.MOBILE_TEXT_HEADING_PRIMARY }
		});
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/LanguageToggle.tsx
	function LanguageToggle() {
		var e = ey();
		return /*#__PURE__*/ (0, SS.jsx)(SS.Fragment, { children: CS.map(function({ value: t, label: n }) {
			return /*#__PURE__*/ (0, SS.jsx)(F.Button, {
				size: "sm",
				variant: t === e ? "primary" : "secondary",
				text: n,
				accessibilityLabel: `Mostrar os plugins em ${n}`,
				onPress: function onPress() {
					return ty(t);
				}
			}, t);
		}) });
	}
	var SS, CS, wS = s((() => {
		SS = N(), I(), ry(), CS = [{
			value: "pt",
			label: "Português"
		}, {
			value: "en",
			label: "English"
		}];
	})), TS = /* @__PURE__ */ l({
		BrowseSortLabels: () => FS,
		default: () => BrowseFilterAndSortActionSheet
	});
	function BrowseFilterAndSortActionSheet({ repos: e, checked: t, setChecked: n, sort: r, setSort: i, reverse: a, setReverse: o }) {
		var [s, c] = (0, DS.useState)(t), [l, u] = (0, DS.useState)(a);
		return /*#__PURE__*/ (0, ES.jsxs)(OS, { children: [
			/*#__PURE__*/ (0, ES.jsx)(kS, { title: "Filtrar e ordenar" }),
			/*#__PURE__*/ (0, ES.jsx)(NS, {
				hasIcons: !0,
				title: "Filtrar por repositórios",
				children: e.map(function(e) {
					var t = s.includes(e.url);
					return /*#__PURE__*/ (0, ES.jsx)(AS, {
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
			/*#__PURE__*/ (0, ES.jsx)(jS, {
				title: "Ordenar por",
				defaultValue: r,
				onChange: function onChange(e) {
					return i(e);
				},
				children: Object.entries(FS).map(function([e, t]) {
					return /*#__PURE__*/ (0, ES.jsx)(MS, {
						icon: /*#__PURE__*/ (0, ES.jsx)(TableRowAssetIcon, { id: IS[e] }),
						label: t,
						value: e
					}, e);
				})
			}),
			/*#__PURE__*/ (0, ES.jsx)(NS, { children: /*#__PURE__*/ (0, ES.jsx)(PS, {
				label: "Inverter resultados",
				value: l,
				onValueChange: function onValueChange(e) {
					o(e), u(e);
				}
			}) })
		] });
	}
	var ES, DS, OS, kS, AS, jS, MS, NS, PS, FS, IS, LS = s((() => {
		ES = N(), ca(), L(), I(), DS = /* @__PURE__ */ d(A(), 1), {ActionSheet: OS, BottomSheetTitleHeader: kS, TableCheckboxRow: AS, TableRadioGroup: jS, TableRadioRow: MS, TableRowGroup: NS, TableSwitchRow: PS} = F, FS = {
			name: "Nome (A-Z)",
			size: "Tamanho (menores primeiro)"
		}, IS = {
			name: getAssetIdByName("IdIcon"),
			size: getAssetIdByName("DownloadIcon")
		};
	})), RS = /* @__PURE__ */ l({
		BrowsePage: () => BrowsePage$1,
		default: () => HueCordPluginsBrowseSettingScreen$1
	});
	function HueCordPluginsBrowseSettingScreen$1() {
		return /*#__PURE__*/ (0, zS.jsx)(BrowsePage$1, {});
	}
	function BrowsePage$1(e) {
		return /*#__PURE__*/ (0, zS.jsx)(WS, { children: /*#__PURE__*/ (0, zS.jsx)(PluginTooltipsProvider, { children: /*#__PURE__*/ (0, zS.jsx)(Page, {
			spacing: 16,
			inset: !1,
			children: /*#__PURE__*/ (0, zS.jsx)(Screen$1, { ...e })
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
			dependencies: n,
			library: e.library === !0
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
		var [n, r] = (0, BS.useState)([]), [i, a] = (0, BS.useState)(function() {
			return /* @__PURE__ */ new Set();
		}), o = ey(), s = usePluginClaimsVersion(), [c] = (0, BS.useState)(function() {
			return new Set(B.keys());
		}), [l, u] = (0, BS.useState)(""), d = (0, BS.useCallback)(debounce(u, KS), []), [f, p] = (0, BS.useState)([]), [m, h] = (0, BS.useState)("name"), [g, _] = (0, BS.useState)(!1), v = (0, BS.useMemo)(function() {
			return f.length > 0 || m !== "name" || g;
		}, [
			f,
			m,
			g
		]), y = (0, BS.useCallback)(async function() {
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
						var s = B.get(a.id);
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
			}) && a(new Set(ny(n.flat().map(function(e) {
				return e.id;
			}))));
		}, [
			c,
			e,
			s
		]);
		(0, BS.useEffect)(function() {
			y(), refreshAllRepos().then(y, b);
		}, [y]), (0, BS.useEffect)(function() {
			var e = function handleUpdate() {
				return y();
			};
			return z.on("register", e), z.on("unregister", e), function() {
				z.off("register", e), z.off("unregister", e);
			};
		}, [y]);
		var ee = (0, BS.useCallback)(async function(e, t, n) {
			await installPluginRef(e, t, n), y();
		}, [y]), te = (0, BS.useMemo)(function() {
			var e = /* @__PURE__ */ new Map();
			for (var t of n) for (var r of t.offers) e.has(r.url) || e.set(r.url, r.name);
			return [...e].map(function([e, t]) {
				return {
					url: e,
					name: t
				};
			});
		}, [n]), ne = (0, BS.useMemo)(function() {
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
			return t.sort(qS[m]), g && t.reverse(), t;
		}, [
			n,
			f,
			l,
			m,
			g,
			i,
			o
		]);
		return /*#__PURE__*/ (0, zS.jsxs)(zS.Fragment, { children: [
			/*#__PURE__*/ (0, zS.jsxs)(HS, {
				direction: "horizontal",
				children: [/*#__PURE__*/ (0, zS.jsx)(VS.View, {
					style: P.grow,
					children: /*#__PURE__*/ (0, zS.jsx)(SearchInput, {
						onChange: d,
						size: "md",
						clearable: !0
					})
				}), /*#__PURE__*/ (0, zS.jsx)(US, {
					icon: GS,
					variant: v ? "primary" : "tertiary",
					onPress: function onPress() {
						return Is.openLazy(Promise.resolve().then(() => (LS(), TS)), "browse-filter-and-sort", {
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
			/*#__PURE__*/ (0, zS.jsx)(HS, {
				direction: "horizontal",
				spacing: 8,
				children: /*#__PURE__*/ (0, zS.jsx)(LanguageToggle, {})
			}),
			/*#__PURE__*/ (0, zS.jsx)(BrowsePluginMasonryFlashList, {
				entries: ne,
				onInstall: ee,
				empty: t
			})
		] });
	}
	var zS, BS, VS, HS, US, WS, GS, KS, qS, JS = s((() => {
		zS = N(), ca(), ns(), bs(), Cs(), Bs(), I(), V(), Sl(), x(), BS = /* @__PURE__ */ d(A(), 1), VS = j(), Eg(), wS(), uv(), $_(), qv(), ry(), zv(), {Stack: HS, IconButton: US, LayerScope: WS} = F, GS = getAssetIdByName("FiltersHorizontalIcon", "png"), KS = 100, n(HueCordPluginsBrowseSettingScreen$1, "HueCordPluginsBrowseSettingScreen"), n(BrowsePage$1, "BrowsePage"), qS = {
			name: compareNames,
			size: function size(e, t) {
				return e.size - t.size || compareNames(e, t);
			}
		}, n(Screen$1, "Screen");
	})), YS, XS, ZS = s((() => {
		YS = {
			HueCordPlugins: "HueCordPlugins",
			HueCordPluginsAdvanced: "HueCordPluginsAdvanced",
			HueCordPluginsBrowse: "HueCordPluginsBrowse",
			HueCordPluginsUpdates: "HueCordPluginsUpdates"
		}, XS = {
			[YS.HueCordPlugins]: "Plugins do HueCord",
			[YS.HueCordPluginsAdvanced]: "Plugins do HueCord: avançado",
			[YS.HueCordPluginsBrowse]: "Explorar plugins",
			[YS.HueCordPluginsUpdates]: "Atualizações de plugins"
		};
	})), QS = /* @__PURE__ */ l({ default: () => FilterAndSortActionSheet });
	function FilterAndSortActionSheet({ filters: e, filter: t, setFilter: n, matchAll: r, setMatchAll: i, sorts: a, sort: o, setSort: s, reverse: c, setReverse: l }) {
		var [u, d] = (0, eC.useState)(t), [f, p] = (0, eC.useState)(o), [m, h] = (0, eC.useState)(c), [g, _] = (0, eC.useState)(r ?? !1);
		return /*#__PURE__*/ (0, $S.jsxs)(tC, { children: [
			/*#__PURE__*/ (0, $S.jsx)(nC, { title: "Filtrar e ordenar" }),
			/*#__PURE__*/ (0, $S.jsx)(oC, {
				hasIcons: !0,
				title: "Filtrar por",
				children: Object.entries(e).map(function([e, { icon: t, desc: r }]) {
					var i = u.includes(e);
					return /*#__PURE__*/ (0, $S.jsx)(rC, {
						icon: /*#__PURE__*/ (0, $S.jsx)(TableRowAssetIcon, { id: t }),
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
			/*#__PURE__*/ (0, $S.jsx)(oC, { children: /*#__PURE__*/ (0, $S.jsx)(sC, {
				label: "Corresponder a todos",
				subLabel: "Os plugins precisam corresponder a todos os filtros selecionados para aparecer.",
				value: g,
				onValueChange: function onValueChange(e) {
					i(e), _(e);
				}
			}) }),
			/*#__PURE__*/ (0, $S.jsx)(iC, {
				title: "Ordenar por",
				defaultValue: f,
				onChange: function onChange(e) {
					s(e), p(e);
				},
				children: Object.entries(a).map(function([e, [t]]) {
					return /*#__PURE__*/ (0, $S.jsx)(aC, {
						icon: /*#__PURE__*/ (0, $S.jsx)(TableRowAssetIcon, { id: t }),
						label: e,
						value: e
					}, e);
				})
			}),
			/*#__PURE__*/ (0, $S.jsx)(oC, { children: /*#__PURE__*/ (0, $S.jsx)(sC, {
				label: "Inverter resultados",
				value: m,
				onValueChange: function onValueChange(e) {
					l(e), h(e);
				}
			}) })
		] });
	}
	var $S, eC, tC, nC, rC, iC, aC, oC, sC, cC = s((() => {
		$S = N(), L(), I(), eC = /* @__PURE__ */ d(A(), 1), {ActionSheet: tC, BottomSheetTitleHeader: nC, TableCheckboxRow: rC, TableRadioGroup: iC, TableRadioRow: aC, TableRowGroup: oC, TableSwitchRow: sC} = F;
	})), lC = /* @__PURE__ */ l({
		PluginsPage: () => PluginsPage$1,
		default: () => HueCordPluginsSettingScreen$1
	});
	function HueCordPluginsSettingScreen$1() {
		return /*#__PURE__*/ (0, X.jsx)(PluginsPage$1, {});
	}
	function PluginsPage$1(e) {
		return /*#__PURE__*/ (0, X.jsx)(gC, { children: /*#__PURE__*/ (0, X.jsx)(PluginTooltipsProvider, { children: /*#__PURE__*/ (0, X.jsx)(Page, {
			spacing: 16,
			inset: !1,
			children: /*#__PURE__*/ (0, X.jsx)(Screen, { ...e })
		}) }) });
	}
	function HeaderButton() {
		var e = (0, uC.useNavigation)();
		return /*#__PURE__*/ (0, X.jsx)(mC, {
			icon: bC,
			onPress: function onPress() {
				return e.navigate(XS[YS.HueCordPluginsAdvanced]);
			},
			variant: "tertiary"
		});
	}
	function BrowseFloatingActionButton({ disabled: e, onBrowse: t }) {
		var n = (0, uC.useNavigation)(), { bottom: r } = Pa.useSafeAreaInsets();
		return /*#__PURE__*/ (0, X.jsx)(hC, {
			disabled: e,
			positionBottom: 16 + r,
			icon: xC,
			accessibilityLabel: "Explorar plugins",
			onPress: t ?? function() {
				return n.navigate(XS[YS.HueCordPluginsBrowse]);
			}
		});
	}
	function RecoveryModeBanner() {
		var e = kC();
		return /*#__PURE__*/ (0, X.jsx)(_C, {
			style: {
				marginHorizontal: 6,
				marginVertical: 6,
				boxShadow: ""
			},
			children: /*#__PURE__*/ (0, X.jsxs)(pC, {
				spacing: 12,
				children: [
					/*#__PURE__*/ (0, X.jsxs)(pC, {
						direction: "horizontal",
						spacing: 8,
						align: "center",
						children: [/*#__PURE__*/ (0, X.jsx)(fC.Image, {
							source: DC.id,
							resizeMode: "contain",
							style: e.icon
						}), /*#__PURE__*/ (0, X.jsx)(vC, {
							variant: OC,
							children: "Modo de recuperação"
						})]
					}),
					/*#__PURE__*/ (0, X.jsxs)(vC, {
						variant: "text-sm/medium",
						children: [
							"Você está usando só os plugins padrão. Outros plugins não podem ser iniciados no modo de recuperação.",
							"\n\n",
							"Desative ou desinstale os plugins que podem estar causando problemas e recarregue o app para sair do modo de recuperação."
						]
					}),
					/*#__PURE__*/ (0, X.jsx)(pC, {
						spacing: 8,
						children: /*#__PURE__*/ (0, X.jsx)(F.Button, {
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
		var e = jC(), t = useHasFlagPluginCount(k.PendingReload), n = useHasFlagPluginCount(k.PendingUpdate);
		if (!t && !n) return null;
		var r = [];
		return n && r.push(p_(n, "atualização de plugin", "atualizações de plugins")), t && r.push(p_(t, "alteração de plugin", "alterações de plugins")), /*#__PURE__*/ (0, X.jsx)(_C, {
			style: {
				marginHorizontal: 6,
				marginVertical: 6,
				boxShadow: ""
			},
			children: /*#__PURE__*/ (0, X.jsxs)(pC, {
				spacing: 12,
				children: [
					/*#__PURE__*/ (0, X.jsxs)(pC, {
						direction: "horizontal",
						spacing: 8,
						align: "center",
						children: [/*#__PURE__*/ (0, X.jsx)(fC.Image, {
							source: AC.id,
							resizeMode: "contain",
							style: e.icon
						}), /*#__PURE__*/ (0, X.jsx)(vC, {
							variant: OC,
							children: "Recarregue para aplicar as alterações"
						})]
					}),
					/*#__PURE__*/ (0, X.jsxs)(vC, {
						variant: "text-sm/medium",
						children: [
							r.join(" e "),
							" ",
							n + t === 1 ? "será aplicada" : "serão aplicadas",
							" ",
							"ao recarregar."
						]
					}),
					/*#__PURE__*/ (0, X.jsx)(F.Button, {
						icon: AC.id,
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
		var [e, t] = (0, dC.useState)(0);
		return (0, dC.useEffect)(function() {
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
			for (var r of n) z.on(r, e);
			return function() {
				for (var t of n) z.off(t, e);
			};
		}, []), e;
	}
	function PluginsOverview({ plugins: e }) {
		var t = (0, uC.useNavigation)(), n = B.get(PC), { installed: r, enabled: i, failed: a } = summarizePlugins(e.map(function([e]) {
			return FC(e);
		}));
		return /*#__PURE__*/ (0, X.jsx)(_C, {
			style: {
				marginHorizontal: 6,
				marginVertical: 6,
				boxShadow: ""
			},
			children: /*#__PURE__*/ (0, X.jsxs)(pC, {
				spacing: 12,
				children: [
					/*#__PURE__*/ (0, X.jsx)(vC, {
						variant: "text-md/semibold",
						children: [
							p_(r, "plugin", "plugins"),
							p_(i, "ativo", "ativos"),
							...a ? [p_(a, "com erro", "com erro")] : []
						].join(" · ")
					}),
					/*#__PURE__*/ (0, X.jsxs)(pC, {
						direction: "horizontal",
						spacing: 8,
						children: [/*#__PURE__*/ (0, X.jsx)(fC.View, {
							style: P.grow,
							children: /*#__PURE__*/ (0, X.jsx)(F.Button, {
								icon: AC.id,
								size: "sm",
								variant: "secondary",
								text: "Reiniciar plugins",
								onPress: function onPress() {
									reloadApp();
								}
							})
						}), /*#__PURE__*/ (0, X.jsx)(fC.View, {
							style: P.grow,
							children: /*#__PURE__*/ (0, X.jsx)(F.Button, {
								icon: MC,
								size: "sm",
								variant: "secondary",
								text: "Atualizações",
								onPress: function onPress() {
									return t.navigate(XS[YS.HueCordPluginsUpdates]);
								}
							})
						})]
					}),
					n?.SettingsComponent && isPluginStarted(n) && /*#__PURE__*/ (0, X.jsx)(F.Button, {
						icon: NC,
						size: "sm",
						variant: "secondary",
						text: "Editar botões da barra lateral",
						onPress: function onPress() {
							return openPluginSettings(n);
						}
					})
				]
			})
		});
	}
	function QuickFilterChips({ value: e, onChange: t }) {
		return /*#__PURE__*/ (0, X.jsxs)(fC.ScrollView, {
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
				Object.keys(x_).map(function(n) {
					return /*#__PURE__*/ (0, X.jsx)(F.Button, {
						size: "sm",
						variant: n === e ? "primary" : "secondary",
						text: x_[n].label,
						onPress: function onPress() {
							return t(n);
						}
					}, n);
				}),
				/*#__PURE__*/ (0, X.jsx)(fC.View, { style: IC }),
				/*#__PURE__*/ (0, X.jsx)(LanguageToggle, {})
			]
		});
	}
	function snapshotPlugins() {
		return [...B.values()].map(function(e) {
			return [e, getInternalPluginMeta(e)];
		});
	}
	function Screen({ match: e, onBrowse: t }) {
		var n = (0, uC.useNavigation)(), r = (0, uC.useRoute)(), [i, a] = (0, dC.useState)(""), o = ey(), s = (0, dC.useCallback)(debounce(a, SC), []);
		(0, dC.useLayoutEffect)(function() {
			e || n.setOptions({ headerRight: function headerRight() {
				return /*#__PURE__*/ (0, X.jsx)(HeaderButton, {});
			} });
		}, [n, e]);
		var c = r.params?.filter ?? wC, l = r.params?.matchAll ?? !0, u = r.params?.reverse ?? !1, d = r.params?.sort ?? TC, f = (0, dC.useMemo)(function() {
			return c.length !== wC.length || c.every(function(e) {
				return !wC.includes(e);
			}) || l !== !0 || u !== !1 || d !== TC;
		}, [
			c,
			l,
			u,
			d
		]), [p, m] = (0, dC.useState)(snapshotPlugins), [h, g] = (0, dC.useState)("all"), _ = usePluginClaimsVersion(), v = usePluginStatesVersion();
		(0, dC.useEffect)(function() {
			var e = function handleUpdate() {
				return m(snapshotPlugins());
			};
			return z.on("register", e), z.on("unregister", e), function() {
				z.off("register", e), z.off("unregister", e);
			};
		}, []);
		var y = (0, dC.useMemo)(function() {
			return p.filter(function([t]) {
				return belongsOnPage(matchInfoOfManifest(t.manifest), e, c.includes("Bibliotecas"), t.errors.length > 0 || isPluginPendingReload(t) || isPluginPendingUpdate(t));
			});
		}, [
			p,
			e,
			_,
			c
		]), ee = (0, dC.useMemo)(function() {
			return y.filter(function([, e]) {
				return !isPluginEssential(e);
			});
		}, [y]), te = (0, dC.useMemo)(function() {
			return y.filter(function([e]) {
				return x_[h].match(FC(e));
			}).filter(function([e, t]) {
				return c.length === 0 ? !0 : l ? c.every(function(n) {
					return CC[n].filter(e, t);
				}) : c.some(function(n) {
					return CC[n].filter(e, t);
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
				var n = EC[d][1](e, t);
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
		]), ne = (0, dC.useCallback)(function() {
			return /*#__PURE__*/ (0, X.jsxs)(X.Fragment, { children: [
				dl && /*#__PURE__*/ (0, X.jsx)(RecoveryModeBanner, {}),
				/*#__PURE__*/ (0, X.jsx)(PendingReloadBanner, {}),
				!e && /*#__PURE__*/ (0, X.jsx)(PluginsOverview, { plugins: ee })
			] });
		}, [
			e,
			ee,
			v
		]);
		return /*#__PURE__*/ (0, X.jsxs)(X.Fragment, { children: [
			/*#__PURE__*/ (0, X.jsxs)(pC, {
				direction: "horizontal",
				children: [/*#__PURE__*/ (0, X.jsx)(fC.View, {
					style: P.grow,
					children: /*#__PURE__*/ (0, X.jsx)(SearchInput, {
						onChange: s,
						size: "md",
						clearable: !0
					})
				}), /*#__PURE__*/ (0, X.jsx)(mC, {
					icon: yC,
					variant: f ? "primary" : "tertiary",
					onPress: function onPress() {
						return Is.openLazy(Promise.resolve().then(() => (cC(), QS)), "filter-and-sort-plugins", {
							filters: CC,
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
							sorts: EC,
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
				grouped: h === "all" && d === TC && !u,
				isEnabled: isPluginEnabledInActiveSlot,
				version: v
			}),
			/*#__PURE__*/ (0, X.jsx)(BrowseFloatingActionButton, { onBrowse: t })
		] });
	}
	var X, uC, dC, fC, pC, mC, hC, gC, _C, vC, yC, bC, xC, SC, CC, wC, TC, EC, DC, OC, kC, AC, jC, MC, NC, PC, FC, IC, LC = s((() => {
		X = N(), ca(), ns(), bs(), Cs(), Bs(), Ko(), I(), Fa(), bo(), V(), Kg(), x(), uC = rd(), dC = /* @__PURE__ */ d(A(), 1), fC = j(), Mh(), Eg(), wS(), uv(), $_(), ZS(), iS(), Wv(), qv(), S_(), ry(), h_(), {Stack: pC, IconButton: mC, FloatingActionButton: hC, LayerScope: gC, Card: _C, Text: vC} = F, yC = getAssetIdByName("FiltersHorizontalIcon", "png"), bC = getAssetIdByName("SettingsIcon"), xC = getAssetIdByName("PlusLargeIcon"), n(HueCordPluginsSettingScreen$1, "HueCordPluginsSettingScreen"), n(PluginsPage$1, "PluginsPage"), SC = 100, CC = {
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
					return !isPluginEssential(t) || Uv(e);
				}
			},
			Internos: {
				icon: jh,
				desc: "Incluídos no HueCord.",
				filter: function filter(e, t) {
					return isPluginInternal(t);
				}
			},
			Bibliotecas: {
				icon: getAssetIdByName("BookCheckIcon") ?? getAssetIdByName("FileIcon"),
				desc: "Complementos que outros plugins usam e pacotes de temas. Ficam fora da lista normal.",
				filter: function filter(e) {
					return Tg(matchInfoOfManifest(e.manifest));
				}
			}
		}, wC = ["Configuráveis"], TC = "Nome", EC = {
			Nome: [getAssetIdByName("IdIcon"), function(e, t) {
				return e.manifest.name.localeCompare(t.manifest.name);
			}],
			"Ativados primeiro": [getAssetIdByName("CircleCheckIcon"), function(e, t) {
				return isPluginEnabledInActiveSlot(e) === isPluginEnabledInActiveSlot(t) ? e.manifest.name.localeCompare(t.manifest.name) : isPluginEnabledInActiveSlot(e) ? -1 : 1;
			}]
		}, DC = getAssetByName("ShieldIcon"), OC = "text-md/semibold", kC = F.createStyles({ icon: {
			tintColor: M.default.colors.TEXT_DEFAULT,
			height: F.TextStyleSheet[OC].lineHeight,
			width: void 0,
			aspectRatio: (DC.width ?? 1) / (DC.height ?? 1)
		} }), AC = getAssetByName("RetryIcon"), jC = F.createStyles({ icon: {
			tintColor: M.default.colors.TEXT_DEFAULT,
			height: F.TextStyleSheet[OC].lineHeight,
			width: void 0,
			aspectRatio: (AC.width ?? 1) / (AC.height ?? 1)
		} }), MC = getAssetIdByName("DownloadIcon"), NC = getAssetIdByName("AppsIcon"), PC = "huecord.sidebar", FC = function overviewEntryOf(e) {
			return {
				enabled: isPluginEnabledInActiveSlot(e),
				failed: isPluginFailed(e) || isPluginErrored(e)
			};
		}, IC = { width: 8 };
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginInstallFailedAlert.tsx
	function PluginInstallFailedAlert({ error: e }) {
		return /*#__PURE__*/ (0, RC.jsx)(zC, {
			title: "Falha ao instalar o plugin",
			content: /*#__PURE__*/ (0, RC.jsx)(VC, {
				variant: "text-md/medium",
				color: "text-feedback-critical",
				children: e.message
			}),
			actions: /*#__PURE__*/ (0, RC.jsxs)(RC.Fragment, { children: [/*#__PURE__*/ (0, RC.jsx)(BC, { text: "Entendi" }), /*#__PURE__*/ (0, RC.jsx)(BC, {
				text: "Copiar detalhes",
				variant: "secondary",
				onPress: function onPress() {
					Sa.setString(formatPluginSystemErrorPayload(e));
				}
			})] })
		});
	}
	var RC, zC, BC, VC, HC = s((() => {
		RC = N(), I(), wa(), V(), {AlertModal: zC, AlertActionButton: BC, Text: VC} = F;
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/components/PluginsFailedToStartAlert.tsx
	function PluginsFailedToStartAlert({ plugins: e }) {
		var t = fc.getRootNavigationRef();
		return /*#__PURE__*/ (0, UC.jsx)(WC, {
			title: "Não foi possível iniciar plugins",
			content: /*#__PURE__*/ (0, UC.jsxs)(KC, {
				variant: "text-md/medium",
				color: "text-default",
				children: [
					"Os seguintes plugins tiveram erros ao iniciar:",
					"\n",
					e.map(function(e, t) {
						return /*#__PURE__*/ (0, UC.jsxs)(UC.Fragment, { children: [t ? ", " : null, /*#__PURE__*/ (0, UC.jsx)(KC, {
							variant: "text-md/bold",
							color: "text-default",
							children: e.manifest.name
						}, e.manifest.id)] });
					})
				]
			}),
			actions: /*#__PURE__*/ (0, UC.jsxs)(UC.Fragment, { children: [/*#__PURE__*/ (0, UC.jsx)(GC, {
				variant: "primary",
				text: "Ver plugins com falha",
				onPress: function onPress() {
					var e = { filter: ["Com erros"] };
					t.getCurrentRoute()?.name === XS.HueCordPlugins ? t.setParams(e) : t.navigate("settings", {
						screen: XS.HueCordPlugins,
						params: e
					});
				}
			}), /*#__PURE__*/ (0, UC.jsx)(GC, {
				variant: "secondary",
				text: "Entendi"
			})] })
		});
	}
	var UC, WC, GC, KC, qC = s((() => {
		UC = N(), I(), pc(), ZS(), {AlertModal: WC, AlertActionButton: GC, Text: KC} = F;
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
	var JC = s((() => {}));
	function registerPluginSettings(e) {
		var { id: t, icon: n, name: r } = e.manifest, i = e.api, a = e.SettingsComponent;
		if (a && rememberSettings(t), !isPluginStarted(e) || !i || !a) return;
		var o = a, s = i;
		if ($C.has(t)) return;
		function PluginSettings({ navigation: e }) {
			return (0, XC.useLayoutEffect)(function() {
				n ? e.setOptions({ headerTitle: function headerTitle() {
					return /*#__PURE__*/ (0, YC.jsx)(NavigatorHeaderWithIcon().default, {
						title: r,
						icon: n
					});
				} }) : e.setOptions({ title: r });
			}, []), /*#__PURE__*/ (0, YC.jsx)(o, { api: s });
		}
		var c = registerSettingsItem(t, {
			parent: q.HueCord,
			type: "route",
			IconComponent: n ? function() {
				return /*#__PURE__*/ (0, YC.jsx)(TableRowAssetIcon, { name: n });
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
		$C.add(t), i.cleanup(function() {
			$C.delete(t), c(), refreshSettings();
		}), refreshSettings();
	}
	function followSettingsScreen() {
		var e = fc.getRootNavigationRef();
		if (e) {
			var t = function update() {
				return ew.setInSettings(eS(e));
			};
			e.addListener("state", t), e.isReady() && t();
		}
	}
	function showErrorAlertIfNeeded() {
		var e = [...B.values()].filter(function(e) {
			return isPluginFailed(e);
		});
		e.length && (R.dismissAlert(QC), R.openAlert(QC, /*#__PURE__*/ (0, YC.jsx)(PluginsFailedToStartAlert, { plugins: e })));
	}
	function showInstallToast(e, t) {
		zs.open(nw(t), {
			text: e,
			icon: aw
		});
	}
	var YC, XC, ZC, NavigatorHeaderWithIcon, QC, $C, ew, tw, nw, rw, iw, aw, ow = s((() => {
		YC = N(), L(), Bs(), pc(), Yi(), V(), Fi(), Zo(), XC = /* @__PURE__ */ d(A(), 1), vh(), _v(), HC(), qC(), Wv(), tS(), d_(), JC(), NavigatorHeaderWithIcon = () => ZC ??= (xS(), f(hS)), QC = "plugins-failed-to-start", $C = /* @__PURE__ */ new Set(), z.on("statusUpdate", registerPluginSettings), ew = createRemountScheduler(remountApp);
		try {
			followSettingsScreen();
		} catch {}
		z.on("liveChange", function() {
			return ew.request();
		});
		for (var e of B.values()) registerPluginSettings(e);
		tw = /* @__PURE__ */ new Set(), z.on("unregister", function(e) {
			var { id: t } = e.manifest;
			setTimeout(function() {
				B.has(t) || forgetSettings(t);
			});
		}), z.on("stateUpdate", function(e) {
			c_(e) && l_.request();
			var { id: t } = e.manifest;
			isPluginFailed(e) ? tw.has(t) || (tw.add(t), showErrorAlertIfNeeded()) : tw.delete(t);
		}), nw = function pluginInstallToastKeyFor(e) {
			return `HUECORD_PLUGIN_INSTALL:${e}`;
		}, rw = "plugin-install-failed", iw = "plugin-install-confirm", z.on("installReady", function(e) {
			R.dismissAlert(iw), R.openAlert(iw, /*#__PURE__*/ (0, YC.jsx)(PluginFileInstallConfirmAlert, { prompt: e }));
		}), z.on("install", function(e) {
			if (e.error !== !1) {
				R.dismissAlert(rw), R.openAlert(rw, /*#__PURE__*/ (0, YC.jsx)(PluginInstallFailedAlert, { error: e.error }));
				return;
			}
			if (e.pending) {
				showInstallToast(`${B.get(e.id)?.manifest.name || e.id} ${e.version} atualizado. Recarregue para aplicar`, e.id);
				return;
			}
			showInstallToast(e.updated ? `${e.manifest.name} atualizado` : `${e.manifest.name} instalado`, e.manifest.id);
		}), aw = lookupGeneratedIconComponent("CircleCheckIcon", "CircleCheckIcon-secondary", "CircleCheckIcon-primary"), showErrorAlertIfNeeded(), l_.request();
	})), sw = /* @__PURE__ */ l({ default: () => HueCordPluginsAdvancedSettingScreen$1 });
	function UserRepoRow({ repo: e, state: t, onMove: n, onRemove: r, onToggle: i }) {
		var a = ww(), o = [[{
			label: "Mover para cima",
			IconComponent: xw,
			action: function action() {
				return n(e, -1);
			}
		}, {
			label: "Mover para baixo",
			IconComponent: Sw,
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
					Sa.setString(e.url);
				}
			},
			{
				label: "Remover",
				IconComponent: Cw,
				variant: "destructive",
				action: function action() {
					return showRemoveRepoConfirmation(e, function() {
						return r(e);
					});
				}
			}
		]];
		return /*#__PURE__*/ (0, Z.jsx)(hw, {
			icon: /*#__PURE__*/ (0, Z.jsx)(PluginIcon, {
				size: 24,
				icon: e.icon || "GlobeEarthIcon",
				defaultIcon: getAssetIdByName("GlobeEarthIcon")
			}),
			label: /*#__PURE__*/ (0, Z.jsxs)(mw, {
				direction: "horizontal",
				spacing: 8,
				children: [/*#__PURE__*/ (0, Z.jsx)(vw, {
					variant: "text-md/medium",
					color: "text-strong",
					style: a.labelText,
					children: e.name ?? e.url
				}), t !== "ready" && t !== void 0 && /*#__PURE__*/ (0, Z.jsx)(uw.Image, {
					source: getAssetIdByName(t === "error" ? "CircleErrorIcon" : "RefreshIcon"),
					style: [a.icon, t === "error" && a.iconError]
				})]
			}),
			subLabel: e.description || e.url,
			trailing: /*#__PURE__*/ (0, Z.jsxs)(mw, {
				direction: "horizontal",
				spacing: 8,
				style: { alignItems: "center" },
				children: [/*#__PURE__*/ (0, Z.jsx)(fw, {
					items: o,
					title: e.name ?? e.url,
					children: function children(e) {
						return /*#__PURE__*/ (0, Z.jsx)(pw, {
							...e,
							icon: bw,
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
		var e = (0, cw.useNavigation)(), [t, n] = (0, lw.useState)([]), [r, i] = (0, lw.useState)(""), [a, o] = (0, lw.useState)(null), s = useStore(g_, function(e) {
			return e.checking || e.installing;
		}), c = useStore(g_, function(e) {
			return e.updates;
		}), [l, u] = (0, lw.useState)({}), [d, f] = (0, lw.useState)(null), [p, m] = (0, lw.useReducer)(function(e) {
			return ~e;
		}, 0);
		(0, lw.useEffect)(function() {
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
			return xl.on("repoState", e), xl.on("downloadProgress", t), function() {
				xl.off("repoState", e), xl.off("downloadProgress", t);
			};
		}, []);
		var h = pT.jsonStorage.use(), g = (0, lw.useCallback)(function() {
			listRepos().then(n, function(e) {
				return showErrorToast(messageOf$1(e), "LIST_REPOS_ERROR");
			});
		}, []);
		(0, lw.useEffect)(g, [g, p]);
		var _ = (0, lw.useCallback)(async function(e) {
			try {
				await setRepos(e);
			} catch (e) {
				showErrorToast(messageOf$1(e), "SET_REPOS_ERROR");
			}
			g();
		}, [g]), v = t.filter(function(e) {
			return !e.internal;
		}), y = (0, lw.useCallback)(function(e, t) {
			var n = toConfig(v), r = n.findIndex(function(t) {
				return t.url === e.url;
			}), i = r + t;
			r < 0 || i < 0 || i >= n.length || ([n[r], n[i]] = [n[i], n[r]], _(n));
		}, [_, v]), ee = (0, lw.useCallback)(async function() {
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
		]), te = (0, lw.useCallback)(async function(e) {
			await _(toConfig(v.filter(function(t) {
				return t.url !== e.url;
			}))), resyncPluginSources().catch(b);
		}, [_, v]), ne = (0, lw.useCallback)(function(e, t) {
			_(toConfig(v).map(function(n) {
				return n.url === e.url ? {
					...n,
					enabled: t
				} : n;
			}));
		}, [_, v]), re = (0, lw.useCallback)(async function() {
			o(null);
			try {
				await loadUpdates(!0) || o("Não foi possível atualizar alguns repositórios...");
			} catch {
				o("Não foi possível procurar atualizações...");
			} finally {
				g();
			}
		}, [g]), ie = a || (s ? "Procurando atualizações..." : c !== null && !c.length ? "Todos os plugins estão atualizados!" : h?.lastUpdateCheck !== void 0 && `Última verificação: ${new Date(h.lastUpdateCheck).toLocaleString()}`), ae = getPausedAmount(), { bottom: oe } = Pa.useSafeAreaInsets();
		return /*#__PURE__*/ (0, Z.jsx)(Page, {
			spacing: 0,
			inset: !1,
			children: /*#__PURE__*/ (0, Z.jsx)(uw.ScrollView, {
				keyboardShouldPersistTaps: "handled",
				style: P.flex,
				children: /*#__PURE__*/ (0, Z.jsxs)(mw, {
					spacing: 16,
					style: { paddingBottom: 32 + oe },
					children: [
						/*#__PURE__*/ (0, Z.jsx)(mw, {
							direction: "horizontal",
							spacing: 8,
							children: /*#__PURE__*/ (0, Z.jsx)(uw.View, {
								style: P.grow,
								children: /*#__PURE__*/ (0, Z.jsx)(yw, {
									label: "URL do repositório",
									onChange: i,
									placeholder: "https://plugins.local/index.json",
									size: "md",
									value: r
								})
							})
						}),
						/*#__PURE__*/ (0, Z.jsx)(dw, {
							disabled: !r.trim(),
							onPress: ee,
							text: "Adicionar repositório",
							variant: "primary"
						}),
						/*#__PURE__*/ (0, Z.jsx)(gw, {
							hasIcons: !0,
							title: "Repositórios",
							children: t.map(function(e) {
								return e.internal ? /*#__PURE__*/ (0, Z.jsx)(hw, {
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
						/*#__PURE__*/ (0, Z.jsxs)(gw, {
							title: "Atualizações",
							description: ae ? `As atualizações estão pausadas para ${p_(ae, "plugin", "plugins")}.` : void 0,
							children: [
								/*#__PURE__*/ (0, Z.jsx)(_w, {
									label: "Atualizar plugins automaticamente",
									subLabel: "Verifica os repositórios e aplica as atualizações de plugins depois de iniciar.",
									onValueChange: function onValueChange(e) {
										pT.jsonStorage.set({ autoUpdate: e });
									},
									value: h?.autoUpdate ?? !0
								}),
								/*#__PURE__*/ (0, Z.jsx)(_w, {
									label: "Pular em redes limitadas",
									subLabel: "Pula as atualizações automáticas em conexões limitadas.",
									disabled: !(h?.autoUpdate ?? !0),
									onValueChange: function onValueChange(e) {
										pT.jsonStorage.set({ skipUpdatesOnExpensiveNetwork: e });
									},
									value: h?.skipUpdatesOnExpensiveNetwork ?? !1
								}),
								/*#__PURE__*/ (0, Z.jsx)(hw, {
									icon: /*#__PURE__*/ (0, Z.jsx)(TableRowAssetIcon, { name: "RefreshIcon" }),
									label: "Procurar atualizações",
									subLabel: ie,
									disabled: s || !v.length,
									onPress: re
								}),
								d ? /*#__PURE__*/ (0, Z.jsx)(hw, {
									icon: /*#__PURE__*/ (0, Z.jsx)(TableRowAssetIcon, { name: "<EMPTY>" }),
									label: `Baixando ${__(d.id)} ${d.version}`,
									subLabel: `${formatBytes(d.received)} / ${formatBytes(d.total)} (${d.index} de ${d.count})`
								}) : null,
								c?.length ? /*#__PURE__*/ (0, Z.jsx)(hw, {
									icon: /*#__PURE__*/ (0, Z.jsx)(TableRowAssetIcon, { name: "DownloadIcon" }),
									label: "Ver atualizações",
									subLabel: p_(c.length, "atualização disponível", "atualizações disponíveis"),
									arrow: !0,
									disabled: s,
									onPress: function onPress() {
										return e.navigate(XS[YS.HueCordPluginsUpdates]);
									}
								}) : null
							]
						}),
						/*#__PURE__*/ (0, Z.jsxs)(gw, {
							hasIcons: !0,
							title: "Avançado",
							children: [uw.Platform.OS === "ios" ? /*#__PURE__*/ (0, Z.jsx)(Z.Fragment, {}) : /*#__PURE__*/ (0, Z.jsx)(hw, {
								icon: /*#__PURE__*/ (0, Z.jsx)(TableRowAssetIcon, { name: "DownloadIcon" }),
								label: "Instalar de um arquivo",
								onPress: function onPress() {
									return callPluginSystemMethod("huecord.plugins.installFile", []).catch(function(e) {
										return showErrorToast(messageOf$1(e), "INSTALL_FILE_ERROR");
									});
								}
							}), /*#__PURE__*/ (0, Z.jsx)(hw, {
								icon: /*#__PURE__*/ (0, Z.jsx)(TableRowAssetIcon, { name: "GlobeEarthIcon" }),
								label: "Restaurar repositório padrão",
								onPress: async function onPress() {
									try {
										if (!await addDefaultRepoIfNeeded(!0)) {
											zs.open("HUECORD_DEFAULT_REPO_NO_ACTION", {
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
		return [...B.values()].filter(function(e) {
			return getInternalPluginMeta(e).source?.held;
		}).length;
	}
	var Z, cw, lw, uw, dw, fw, pw, mw, hw, gw, _w, vw, yw, bw, xw, Sw, Cw, ww, Tw = s((() => {
		Z = N(), cw = rd(), ca(), As(), ns(), bs(), Fa(), L(), Bs(), Ko(), I(), wa(), V(), Sl(), x(), Zo(), lw = /* @__PURE__ */ d(A(), 1), uw = j(), no(), mT(), zy(), ZS(), Og(), iS(), h_(), y_(), {Button: dw, ContextMenu: fw, IconButton: pw, Stack: mw, TableRow: hw, TableRowGroup: gw, TableSwitchRow: _w, Text: vw, TextInput: yw} = F, bw = getAssetIdByName("MoreVerticalIcon"), xw = lookupGeneratedIconComponent("ArrowSmallUpIcon"), Sw = lookupGeneratedIconComponent("ArrowSmallDownIcon"), Cw = lookupGeneratedIconComponent("TrashIcon"), ww = F.createStyles({
			labelText: { flexShrink: 1 },
			icon: {
				width: 14,
				height: 14,
				tintColor: M.default.colors.TEXT_SUBTLE
			},
			iconError: { tintColor: M.default.colors.TEXT_FEEDBACK_CRITICAL }
		}), n(HueCordPluginsAdvancedSettingScreen$1, "HueCordPluginsAdvancedSettingScreen");
	})), Ew, Dw, HueCordPluginsAdvancedSettingScreen, Ow, kw = s((() => {
		Ew = N(), L(), ZS(), HueCordPluginsAdvancedSettingScreen = () => Dw ??= (Tw(), f(sw)), Ow = {
			parent: null,
			type: "route",
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, Ew.jsx)(TableRowAssetIcon, { name: "SettingsIcon" });
			},
			useTitle: function useTitle() {
				return "Avançado";
			},
			screen: {
				route: XS[YS.HueCordPluginsAdvanced],
				getComponent: function getComponent() {
					return HueCordPluginsAdvancedSettingScreen().default;
				}
			}
		};
	})), Aw, jw, HueCordPluginsBrowseSettingScreen, Mw, Nw = s((() => {
		Aw = N(), L(), ZS(), HueCordPluginsBrowseSettingScreen = () => jw ??= (JS(), f(RS)), Mw = {
			parent: null,
			type: "route",
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, Aw.jsx)(TableRowAssetIcon, { name: "PlusLargeIcon" });
			},
			useTitle: function useTitle() {
				return "Explorar plugins";
			},
			screen: {
				route: XS[YS.HueCordPluginsBrowse],
				getComponent: function getComponent() {
					return HueCordPluginsBrowseSettingScreen().default;
				}
			}
		};
	})), Pw, Fw, HueCordPluginsSettingScreen, Iw, Lw = s((() => {
		Pw = N(), L(), V(), Kg(), ZS(), HueCordPluginsSettingScreen = () => Fw ??= (LC(), f(lC)), Iw = {
			parent: null,
			type: "route",
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, Pw.jsx)(TableRowAssetIcon, { name: "PuzzlePieceIcon" });
			},
			useTitle: function useTitle() {
				return "Plugins";
			},
			useTrailing: function useTrailing() {
				var e = useEnabledPluginCountInActiveSlot();
				return `${e} ${e === 1 ? "ativado" : "ativados"}` + (dl ? " (recuperação)" : "");
			},
			screen: {
				route: XS[YS.HueCordPlugins],
				getComponent: function getComponent() {
					return HueCordPluginsSettingScreen().default;
				}
			}
		};
	})), Rw = /* @__PURE__ */ l({ default: () => HueCordPluginsUpdatesSettingScreen$1 });
	function UpdateNotes({ notes: e }) {
		var t = Zw();
		return e.map(function(e) {
			return /*#__PURE__*/ (0, Q.jsxs)(Ww, {
				direction: "horizontal",
				spacing: 4,
				children: [e.warning && /*#__PURE__*/ (0, Q.jsx)(Vw.Image, {
					source: Jw,
					style: [t.noteIcon, t.iconWarning]
				}), /*#__PURE__*/ (0, Q.jsx)(Gw, {
					variant: "text-sm/semibold",
					color: e.warning ? "text-feedback-warning" : "text-subtle",
					style: P.flex,
					children: e.text
				})]
			}, e.text);
		});
	}
	function HueCordPluginsUpdatesSettingScreen$1() {
		var e = (0, zw.useNavigation)(), { bottom: t } = Pa.useSafeAreaInsets(), n = useStore(g_, function(e) {
			return e.updates;
		}), r = useStore(g_, function(e) {
			return e.repoNames;
		}), i = useStore(g_, function(e) {
			return e.selected;
		}), a = useStore(g_, function(e) {
			return e.checking;
		}), o = useStore(g_, function(e) {
			return e.installing;
		}), s = useHasFlagPluginCount(k.PendingUpdate), [c, l] = (0, Bw.useState)(null), u = (0, Bw.useCallback)(function(e) {
			loadUpdates(e).catch(function(e) {
				return showErrorToast(messageOf$1(e), "LOAD_UPDATES_ERROR");
			});
		}, []);
		(0, Bw.useEffect)(function() {
			g_.getState().updates || u(!1);
		}, [u]), (0, Bw.useEffect)(function() {
			var e = function onProgress(e) {
				l(e.received >= e.total ? null : e);
			};
			return xl.on("downloadProgress", e), function() {
				xl.off("downloadProgress", e);
			};
		}, []), (0, Bw.useLayoutEffect)(function() {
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
		var d = (0, Bw.useMemo)(function() {
			return (n ?? []).map(function(e) {
				var t = B.get(e.id)?.manifest;
				return {
					id: e.id,
					name: t?.name ?? e.id,
					description: t?.description ?? "",
					notes: updateNotesOf(e, i),
					icon: t?.icon,
					version: `v${e.installed} → v${e.available}`,
					size: formatBytes(v_(e)),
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
			description: `${p_(s, "atualização de plugin será aplicada", "atualizações de plugins serão aplicadas")} ao recarregar.`,
			renderActions: function renderActions(e) {
				return /*#__PURE__*/ (0, Q.jsx)(Hw, {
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
				return /*#__PURE__*/ (0, Q.jsxs)(Q.Fragment, { children: [/*#__PURE__*/ (0, Q.jsx)(Hw, {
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
				}), /*#__PURE__*/ (0, Q.jsx)(Hw, {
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
			inset: !1,
			children: [
				/*#__PURE__*/ (0, Q.jsx)(Gw, {
					variant: "text-sm/medium",
					color: "text-subtle",
					children: c ? `Baixando ${__(c.id)} v${c.version}: ${formatBytes(c.received)} / ${formatBytes(c.total)} (${c.index} de ${c.count})` : n === null ? "Procurando atualizações..." : `${i.size} de ${p_(n.length, "atualização selecionada", "atualizações selecionadas")}`
				}),
				/*#__PURE__*/ (0, Q.jsx)(PluginFlashList, {
					plugins: d,
					contentContainerStyle: { paddingBottom: Xw + t },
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
				/*#__PURE__*/ (0, Q.jsx)(Uw, {
					icon: qw,
					positionBottom: 16 + t,
					accessibilityLabel: `Atualizar ${p_(i.size, "plugin", "plugins")}`,
					disabled: o || a || !i.size,
					onPress: async function install() {
						try {
							var { errors: e, pending: t } = await installSelectedUpdates();
							e.length ? showErrorToast(e.map(function(e) {
								return `${e.id}: ${messageOf$1(e.error)}`;
							}).join("\n"), "INSTALL_UPDATES_ERROR") : zs.open("HUECORD_PLUGINS_UPDATED", {
								text: `${p_(t.length, "plugin atualizado", "plugins atualizados")}. Recarregue para aplicar.`,
								icon: Yw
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
		var r = Qw();
		return /*#__PURE__*/ (0, Q.jsx)(Vw.View, {
			style: r.container,
			children: /*#__PURE__*/ (0, Q.jsxs)(Vw.View, {
				style: r.content,
				children: [/*#__PURE__*/ (0, Q.jsxs)(Vw.View, {
					style: r.text,
					children: [/*#__PURE__*/ (0, Q.jsx)(Gw, {
						variant: "heading-xl/semibold",
						accessibilityRole: "header",
						style: r.centered,
						children: e
					}), /*#__PURE__*/ (0, Q.jsx)(Gw, {
						variant: "text-md/medium",
						textBreakStrategy: "balanced",
						style: r.centered,
						children: t
					})]
				}), /*#__PURE__*/ (0, Q.jsx)(Vw.View, {
					style: r.actions,
					children: n(r.button)
				})]
			})
		});
	}
	var Q, zw, Bw, Vw, Hw, Uw, Ww, Gw, Kw, qw, Jw, Yw, Xw, Zw, Qw, $w = s((() => {
		Q = N(), zw = rd(), ca(), ns(), hs(), bs(), Bs(), Ko(), I(), Fa(), bo(), V(), Kg(), Sl(), Zo(), Bw = /* @__PURE__ */ d(A(), 1), Vw = j(), no(), uv(), sy(), iS(), h_(), y_(), {Button: Hw, FloatingActionButton: Uw, Stack: Ww, Text: Gw, createStyles: Kw} = F, qw = getAssetIdByName("DownloadIcon"), Jw = getAssetIdByName("WarningIcon"), Yw = lookupGeneratedIconComponent("DownloadIcon"), Xw = 88, Zw = Kw({
			noteIcon: {
				width: 16,
				height: 16,
				marginTop: 1
			},
			iconWarning: { tintColor: M.default.colors.TEXT_FEEDBACK_WARNING }
		}), n(HueCordPluginsUpdatesSettingScreen$1, "HueCordPluginsUpdatesSettingScreen"), Qw = Kw({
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
	})), eT, tT, HueCordPluginsUpdatesSettingScreen, nT, rT = s((() => {
		eT = N(), L(), ZS(), HueCordPluginsUpdatesSettingScreen = () => tT ??= ($w(), f(Rw)), nT = {
			parent: null,
			type: "route",
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, eT.jsx)(TableRowAssetIcon, { name: "DownloadIcon" });
			},
			useTitle: function useTitle() {
				return "Atualizações de plugins";
			},
			screen: {
				route: XS[YS.HueCordPluginsUpdates],
				getComponent: function getComponent() {
					return HueCordPluginsUpdatesSettingScreen().default;
				}
			}
		};
	})), iT = s((() => {
		Yi(), ZS(), kw(), Nw(), Lw(), rT(), registerSettingsItems({
			[YS.HueCordPlugins]: Iw,
			[YS.HueCordPluginsAdvanced]: Ow,
			[YS.HueCordPluginsBrowse]: Mw,
			[YS.HueCordPluginsUpdates]: nT
		}), addSettingsItemToSection("HUECORD", YS.HueCordPlugins, 1);
	}));
	//#endregion
	//#region src/plugins/start/settings.plugins/index.ts
	function autoUpdateService(e) {
		var t = !1, n = function live() {
			return pT.jsonStorage.cache ?? e;
		}, r = async function check() {
			if (!t && autoUpdateDue(n(), Date.now())) {
				t = !0;
				try {
					if (n().skipUpdatesOnExpensiveNetwork) {
						var { details: e } = await Oa.fetch();
						if (e?.isConnectionExpensive) return;
					}
					await pT.jsonStorage.set({ lastUpdateAttempt: Date.now() });
					var { errors: r } = await refreshAllRepos(), i = await updateAllPlugins();
					r.length || await pT.jsonStorage.set({ lastUpdateCheck: Date.now() });
					var a = updatedText([...i.installed, ...i.pending], function(e) {
						return B.get(e)?.manifest.name ?? e;
					});
					a && zs.open("HUECORD_PLUGINS_AUTO_UPDATED", {
						text: i.pending.length ? `${a}. Vale na próxima vez que o app abrir` : a,
						variant: "success"
					});
				} catch (e) {
					zs.open("HUECORD_PLUGIN_UPDATE_CHECK_FAILED", {
						text: "Não foi possível procurar atualizações de plugins",
						variant: "critical"
					}), pT.logger.warn("Failed to check for plugin updates", e);
				} finally {
					t = !1;
				}
			}
		}, i = setTimeout(r, uT), a = setInterval(r, dT);
		pT.cleanup(function() {
			clearTimeout(i), clearInterval(a);
		});
	}
	function defaultRepoRestoreService(e, t) {
		e.defaultRepoRestored || addDefaultRepoIfNeeded(), t.subscribe(function(e, t) {
			t === Si.Load && !e.defaultRepoRestored && addDefaultRepoIfNeeded();
		});
	}
	function PluginsPage(e) {
		return /*#__PURE__*/ (0, aT.createElement)(PluginsScreen().PluginsPage, e);
	}
	function BrowsePage(e) {
		return /*#__PURE__*/ (0, aT.createElement)(BrowseScreen().BrowsePage, e);
	}
	var aT, oT, NavigatorHeaderWithIconModule, sT, PluginIconModule, cT, BrowseScreen, lT, PluginsScreen, uT, dT, fT, pT, mT = s((() => {
		Bs(), Yi(), ka(), wi(), V(), Sl(), aT = /* @__PURE__ */ d(A(), 1), Eg(), Og(), iS(), oS(), sS(), mS(), Wv(), ry(), Hb(), NavigatorHeaderWithIconModule = () => oT ??= (xS(), f(hS)), PluginIconModule = () => sT ??= (zy(), f(Py)), BrowseScreen = () => cT ??= (JS(), f(RS)), PluginsScreen = () => lT ??= (LC(), f(lC)), uT = 1e4, dT = 9e5, registerInternalPlugin(Dg, {
			jsonStorage: {
				load: !0,
				default: { autoUpdate: !0 }
			},
			async start(e) {
				pT = e, pT.decorate(function(e) {
					e.api.pluginSettings = {
						showPluginOptionsSheet(e) {
							var t = B.get(e);
							if (!t) throw Error(`Plugin not installed: ${e}`);
							showPluginOptionsActionSheet(t);
						},
						hasPluginSettings(e) {
							var t = B.get(e);
							return t ? !!t.SettingsComponent : !1;
						},
						openPluginSettings(e) {
							if (!this.hasPluginSettings(e)) throw Error(`Plugin not installed or has no settings: ${e}`);
							openPluginSettings(B.get(e));
						},
						claimPlugins(t) {
							var n = claimPlugins(t);
							return e.api.cleanup(n), n;
						},
						PluginsPage,
						BrowsePage,
						components: fT,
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
								return B.has(e);
							}, e);
						},
						installAndStart: function installAndStart(e) {
							return installAndStartPlugins([e]);
						}
					};
				}), ow(), onSettingsModulesLoaded(function() {
					iT();
				});
				var t = await pT.jsonStorage.get();
				initKnownSettings(t.pluginsWithSettings ?? [], function(e) {
					pT.jsonStorage.set({ pluginsWithSettings: e });
				}), initPreferences(t, function(e) {
					pT.jsonStorage.set(e);
				}), autoUpdateService(t), defaultRepoRestoreService(t, pT.jsonStorage);
			}
		}), fT = {
			PluginIcon: function PluginIcon(e) {
				return /*#__PURE__*/ (0, aT.createElement)(PluginIconModule().PluginIcon, e);
			},
			NavigatorHeaderWithIcon: function NavigatorHeaderWithIcon(e) {
				return /*#__PURE__*/ (0, aT.createElement)(NavigatorHeaderWithIconModule().default, e);
			}
		};
	})), hT = {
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
	}, gT = {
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
	}, _T = s((() => {
		Bs(), V(), Sl(), Vo(), d_(), h_(), uS(), registerInternalPlugin(gT, { start({ plugin: e }) {
			zs.open("HUECORD_THEMES_STUB_UPDATE", { text: "Baixando e instalando os plugins de temas..." }), l_.hold(function update() {
				return updateWithRetries([gT.id, hT.id], {
					update: function update(e) {
						return updatePlugins(e);
					},
					refresh: refreshAllRepos,
					wait: sleep
				});
			}).then(function(t) {
				if (t.errors.length) {
					zs.open("HUECORD_THEMES_STUB_UPDATE_ERRORS", {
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
		var t = vT.filter(function(t) {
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
	var vT, yT = s((() => {
		vT = ["huecord.themes.colors", "huecord.themes.fonts"];
	})), bT = {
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
	}, xT = s((() => {
		V(), mS(), yT(), registerInternalPlugin(bT, {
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
	})), ST = {
		id: "huecord.update-notice",
		name: "Aviso de nova versão",
		description: "Avisa quando sai uma nova versão do HueCord ou do Discord e explica como instalar pelo HueCord Manager.",
		i18n: { en: {
			name: "New version notice",
			description: "Lets you know when a new HueCord or Discord version is out and how to install it with HueCord Manager."
		} },
		author: { name: "HueCord" },
		icon: "DownloadIcon",
		enabledByDefault: !0
	};
	//#endregion
	//#region src/plugins/start/update-notice/versions.ts
	function parse(e) {
		var t = CT.exec(e.trim());
		return t ? {
			nums: t[1].split(".").map(Number),
			preview: !!t[2]
		} : null;
	}
	function isNewerVersion(e, t) {
		var n = parse(e), r = parse(t);
		if (!n || !r) return !1;
		for (var i = 0; i < Math.max(n.nums.length, r.nums.length); i++) {
			var a = (n.nums[i] ?? 0) - (r.nums[i] ?? 0);
			if (a) return a > 0;
		}
		return !n.preview && r.preview;
	}
	function parseLatest(e) {
		try {
			var t = JSON.parse(e), n = typeof t?.tag == "string" ? parse(t.tag) : null;
			return !n || n.preview ? null : typeof t.discord == "string" && parse(t.discord) ? {
				tag: t.tag,
				discord: t.discord
			} : { tag: t.tag };
		} catch {
			return null;
		}
	}
	function updatesOf(e, t) {
		var n = [];
		return isNewerVersion(e.tag, t.huecord) && n.push({
			name: "HueCord",
			from: wT(t.huecord),
			to: wT(e.tag)
		}), e.discord && isNewerVersion(e.discord, t.discord) && n.push({
			name: "Discord",
			from: wT(t.discord),
			to: wT(e.discord)
		}), n;
	}
	function noticeDue(e, t, n) {
		return !e || e.version !== t || n - e.at >= 864e5;
	}
	var CT, wT, TT = s((() => {
		CT = /^(\d+(?:\.\d+)*)(-\S+)?(?:\s.*)?$/, wT = function shortOf(e) {
			return e.trim().split(/\s/)[0] ?? e;
		};
	})), ET = /* @__PURE__ */ l({ default: () => UpdateAlert });
	function UpdateAlert({ updates: e, onOpenManager: t, onLater: n }) {
		return /*#__PURE__*/ (0, DT.jsx)(OT, {
			title: "Nova versão disponível",
			content: /*#__PURE__*/ (0, DT.jsxs)(AT, {
				variant: "text-md/medium",
				color: "text-default",
				children: [e.map(function(e) {
					return /*#__PURE__*/ (0, DT.jsx)(AT, {
						variant: "text-md/bold",
						color: "text-default",
						children: `${e.name} ${e.to} (você tem ${e.from})\n`
					}, e.name);
				}), "\nPara instalar, abra o HueCord Manager e toque em Reinstalar. Suas contas, plugins e temas continuam salvos."]
			}),
			actions: /*#__PURE__*/ (0, DT.jsxs)(DT.Fragment, { children: [/*#__PURE__*/ (0, DT.jsx)(kT, {
				variant: "primary",
				text: "Abrir o HueCord Manager",
				onPress: t
			}), /*#__PURE__*/ (0, DT.jsx)(kT, {
				variant: "secondary",
				text: "Depois",
				onPress: n
			})] })
		});
	}
	var DT, OT, kT, AT, jT = s((() => {
		DT = N(), I(), {AlertModal: OT, AlertActionButton: kT, Text: AT} = F;
	}));
	//#endregion
	//#region src/plugins/start/update-notice/index.ts
	function mirrorLatestUrl() {
		var [e, t] = zT().split("/");
		return `https://${e.toLowerCase()}.github.io/${t}/releases/latest.json`;
	}
	function discordVersion() {
		try {
			return $i.getConstants().Version;
		} catch {
			return "";
		}
	}
	async function fetchWithTimeout(e, t) {
		var n = new AbortController(), r = setTimeout(function() {
			return n.abort();
		}, LT);
		try {
			return await fetch(e, {
				...t,
				signal: n.signal
			});
		} finally {
			clearTimeout(r);
		}
	}
	async function fetchLatest() {
		try {
			var e = await fetchWithTimeout(`${mirrorLatestUrl()}?t=${Date.now()}`);
			if (e.ok) {
				var t = parseLatest(await e.text());
				if (t) return t;
			}
		} catch {}
		try {
			var n = (await fetchWithTimeout(`https://github.com/${zT()}/releases/latest`, { method: "HEAD" })).url.match(/\/releases\/tag\/([^/?#]+)/)?.[1];
			return n ? parseLatest(JSON.stringify({ tag: n })) : null;
		} catch {
			return null;
		}
	}
	var MT, NT, PT, FT, IT, LT, RT, zT, BT = s((() => {
		Bs(), ra(), bo(), V(), MT = /* @__PURE__ */ d(A(), 1), NT = j(), TT(), PT = "huecord-update-notice", FT = 15e3, IT = 216e5, LT = 15e3, RT = "https://github.com/HueCord/huecord-manager/releases/latest", zT = function repoPath() {
			return new URL("https://github.com/HueCord/huecord").pathname.replace(/^\/|\/$/g, "");
		}, registerInternalPlugin(ST, {
			jsonStorage: {
				load: !0,
				default: {}
			},
			start(e) {
				var t = !1, n = async function check() {
					if (!t) {
						t = !0;
						try {
							var n = await fetchLatest();
							if (!n) return;
							var r = updatesOf(n, {
								huecord: "1.0.21",
								discord: discordVersion()
							});
							if (!r.length) return;
							var i = `${n.tag}|${n.discord ?? ""}`, { snooze: a } = await e.jsonStorage.get();
							if (!noticeDue(a, i, Date.now())) return;
							var o = function later() {
								e.jsonStorage.set({ snooze: {
									version: i,
									at: Date.now()
								} });
							};
							o();
							var { default: s } = await Promise.resolve().then(() => (jT(), ET));
							R.dismissAlert(PT), R.openAlert(PT, /*#__PURE__*/ (0, MT.createElement)(s, {
								updates: r,
								onOpenManager: function onOpenManager() {
									openManager() || NT.Linking.openURL(RT).catch(function() {});
								},
								onLater: o
							}));
						} catch (t) {
							e.logger.warn("Failed to check for a new version", t);
						} finally {
							t = !1;
						}
					}
				}, r = setTimeout(n, FT), i = setInterval(n, IT);
				e.cleanup(function() {
					clearTimeout(r), clearInterval(i);
				});
			}
		});
	})), VT = { "1433132601270468768": ["huecord_team"] };
	//#endregion
	//#region src/plugins/start/user-badges/registry.ts
	function isHttps(e) {
		if (e === null) return !0;
		if (!GT(e, 500)) return !1;
		try {
			return new URL(e).protocol === "https:";
		} catch {
			return !1;
		}
	}
	function parseBadge(e) {
		if (!WT(e)) return null;
		var { id: t, label: n, description: r } = e, i = e.icon ?? null, a = e.link ?? null;
		return typeof t != "string" || !UT.test(t) || !GT(n, 40) || !GT(r, 120) || !isHttps(i) || !isHttps(a) ? null : {
			id: t,
			label: n,
			description: r,
			icon: i,
			link: a
		};
	}
	function parseBadgeList(e) {
		if (!WT(e) || !Array.isArray(e.badges) || !WT(e.users)) return null;
		var t = e.badges.map(parseBadge).filter(function(e) {
			return e !== null;
		}), n = new Set(t.map(function(e) {
			return e.id;
		})), r = {};
		for (var [i, a] of Object.entries(e.users)) if (HT.test(i) && Array.isArray(a)) {
			var o = a.filter(function(e) {
				return typeof e == "string" && n.has(e);
			});
			o.length && (r[i] = o);
		}
		return {
			badges: t,
			users: r
		};
	}
	function createBadgeRegistry({ badges: e, users: t, fallbackIcon: n }) {
		var r = {}, i = {}, a = /* @__PURE__ */ new Set(), o = function toBadge({ label: e, description: t, icon: r, link: i }) {
			return {
				label: e,
				description: t,
				...r ? { icon: { uri: r } } : {
					icon: n,
					bnw: !0
				},
				...i ? { link: i } : {},
				showDialog: !0
			};
		}, s = function get(t) {
			return Object.hasOwn(e, t) ? e[t] : r[t];
		}, c = function of(n) {
			var r = [...t[n] ?? [], ...(i[n] ?? []).filter(function(t) {
				return !Object.hasOwn(e, t);
			})];
			return [...new Set(r)].flatMap(function(e) {
				var t = s(e);
				return t ? [{
					id: e,
					badge: t
				}] : [];
			});
		};
		return {
			get: s,
			of: c,
			has: function has(e) {
				return c(e).length > 0;
			},
			update(t) {
				var n = parseBadgeList(t);
				if (n) {
					r = Object.fromEntries(n.badges.filter(function(t) {
						return !Object.hasOwn(e, t.id);
					}).map(function(e) {
						return [e.id, o(e)];
					})), i = n.users;
					for (var s of a) s();
				}
			},
			subscribe(e) {
				return a.add(e), function() {
					a.delete(e);
				};
			}
		};
	}
	var HT, UT, WT, GT, KT = s((() => {
		HT = /^\d{17,20}$/, UT = /^[a-z0-9_-]{2,32}$/, WT = function isRecord(e) {
			return typeof e == "object" && !!e && !Array.isArray(e);
		}, GT = function isText(e, t) {
			return typeof e == "string" && e.length > 0 && e.length <= t;
		};
	})), qT, JT, YT, XT, ZT, QT = s((() => {
		Mh(), KT(), qT = "https://huehue.app/badges", JT = 6e5, YT = { huecord_team: {
			label: "Equipe do HueCord",
			description: "Este usuário faz parte da equipe do HueCord.",
			icon: jh,
			bnw: !0,
			showDialog: !0
		} }, XT = VT, ZT = createBadgeRegistry({
			badges: YT,
			users: XT,
			fallbackIcon: jh
		});
	})), $T, eE, tE, nE = s((() => {
		Ko(), I(), $T = j(), eE = F.createStyles({ tinted: { tintColor: M.default.colors.MOBILE_TEXT_HEADING_PRIMARY } }), tE = $T.StyleSheet.create({ display: {
			alignSelf: "center",
			width: 96,
			height: 96,
			objectFit: "contain"
		} });
	}));
	//#endregion
	//#region src/plugins/start/user-badges/dialog.ts
	function createActions(e) {
		var { AlertActionButton: t } = F;
		return e ? /*#__PURE__*/ (0, rE.createElement)(rE.Fragment, null, /*#__PURE__*/ (0, rE.createElement)(t, {
			variant: "primary",
			text: "Abrir link",
			onPress: function onPress() {
				iE.Linking.openURL(e);
			}
		}), /*#__PURE__*/ (0, rE.createElement)(t, {
			variant: "secondary",
			text: "Fechar"
		})) : /*#__PURE__*/ (0, rE.createElement)(t, { text: "OK" });
	}
	function openBadgeDialog(e, { label: t, description: n, icon: r, link: i }, a) {
		R.openAlert(`huecord-profile-badge-${e}`, /*#__PURE__*/ (0, rE.createElement)(F.AlertModal, {
			header: /*#__PURE__*/ (0, rE.createElement)(iE.Image, {
				source: r,
				style: [tE.display, a]
			}),
			title: t,
			content: n,
			actions: createActions(i)
		}));
	}
	var rE, iE, aE = s((() => {
		Bs(), I(), rE = /* @__PURE__ */ d(A(), 1), iE = j(), nE();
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
		if (!/*#__PURE__*/ (0, oE.isValidElement)(e)) return e;
		var i = e, a = t(i);
		if (a && "children" in a) return /*#__PURE__*/ (0, oE.cloneElement)(i, a);
		var { children: o } = i.props, s = o === void 0 ? o : mapElementTree(o, t);
		return !a && s === o ? e : /*#__PURE__*/ (0, oE.cloneElement)(i, s === o ? a : {
			...a,
			children: s
		});
	}
	function patchRender(e, t, n) {
		var r = sE.get(e);
		if (r) return r;
		var i = function Patched(r) {
			var i = n?.(), a = e(r);
			return a instanceof Promise ? a.then(function(e) {
				return t(e, r, i);
			}) : t(a, r, i);
		};
		return Object.defineProperty(i, "name", { value: `Patched(${e.name || "Component"})` }), sE.set(e, i), i;
	}
	var oE, sE, cE = s((() => {
		oE = /* @__PURE__ */ d(A(), 1), sE = /* @__PURE__ */ new WeakMap();
	}));
	//#endregion
	//#region src/plugins/start/user-badges/inject.ts
	function isProfileBadgeElement(e) {
		if (!/*#__PURE__*/ (0, lE.isValidElement)(e) || typeof e.type != "function") return !1;
		var t = e.props;
		return t != null && "badgeSize" in t && "userId" in t;
	}
	function lastBadgeList(e) {
		return Array.isArray(e) ? e.some(isProfileBadgeElement) ? e : e.reduceRight(function(e, t) {
			return e ?? lastBadgeList(t);
		}, void 0) : /*#__PURE__*/ (0, lE.isValidElement)(e) ? lastBadgeList(e.props.children) : void 0;
	}
	function replaceList(e, t, n) {
		if (e === t) return n;
		if (Array.isArray(e)) {
			var r = e.map(function(e) {
				return replaceList(e, t, n);
			});
			return r.some(function(t, n) {
				return t !== e[n];
			}) ? r : e;
		}
		if (!/*#__PURE__*/ (0, lE.isValidElement)(e)) return e;
		var i = e, { children: a } = i.props, o = replaceList(a, t, n);
		return o === a ? e : /*#__PURE__*/ (0, lE.cloneElement)(i, { children: o });
	}
	function injectBadges(e, t, n) {
		var r = lastBadgeList(e), i = r?.find(isProfileBadgeElement);
		return !r || !i ? e : replaceList(e, r, [...r.filter(function(e) {
			return !isProfileBadgeElement(e) || !hE(e);
		}), ...t.map(function(e) {
			return n(i.props, e, i.type);
		})]);
	}
	function decorateBadge(e, { tint: t, onPress: n }) {
		var r = !1, i = !1;
		return mapElementTree(e, function({ props: e }) {
			if (t && !r && "source" in e) return r = !0, { style: [e.style, t] };
			if (n && !i && ("onPress" in e || e.accessibilityRole === "button")) return i = !0, { onPress: n };
		});
	}
	var lE, uE, dE, fE, pE, mE, hE, gE = s((() => {
		lE = /* @__PURE__ */ d(A(), 1), cE(), uE = "huecord_dummy_badge", dE = { badge_id: 21 }, fE = [dE], pE = [{ id: uE }], mE = function withDummyBadges(e) {
			return {
				...e,
				...e.badges.length === 0 && { badges: pE },
				...e.catalogBadges?.length === 0 && { catalogBadges: fE }
			};
		}, hE = function isDummy({ props: e }) {
			return e.id === uE || e.catalogBadge === dE;
		};
	})), _E = {
		id: "huecord.user-badges",
		name: "Insígnias do HueCord",
		description: "Mostra insígnias nos perfis de colaboradores e apoiadores do HueCord.",
		i18n: { en: {
			name: "User Badges",
			description: "Badges for HueCord contributors and supporters."
		} },
		author: { name: "HueCord" },
		icon: "ShieldUserIcon",
		essential: !0
	};
	//#endregion
	//#region src/plugins/start/user-badges/index.tsx
	async function fetchBadges() {
		var e = await fetch(qT);
		if (!e.ok) throw Error(`HTTP ${e.status}`);
		return e.json();
	}
	var vE, yE, bE, xE, SE = s((() => {
		ir(), E(), T(), V(), Eo(), vE = /* @__PURE__ */ d(A(), 1), QT(), aE(), gE(), lf(), nE(), cE(), registerInternalPlugin(_E, {
			jsonStorage: {
				load: !0,
				default: { remote: null }
			},
			async start({ cleanup: e, jsonStorage: t, logger: n }) {
				var { remote: r } = await t.get();
				ZT.update(r);
				var i = 0, a = async function refresh() {
					var e = ++i;
					try {
						var r = await fetchBadges();
						if (e !== i) return;
						ZT.update(r), await t.set({ remote: r }, !0);
					} catch (e) {
						n.warn("Falha ao buscar as badges do HueCord", e);
					}
				}, o = function connected() {
					a();
				}, s = setInterval(o, JT);
				rr.subscribe("CONNECTION_OPEN", o), cf.refresh = o, o(), e(function() {
					clearInterval(s), rr.unsubscribe("CONNECTION_OPEN", o), cf.refresh = void 0;
				}), e(getModules(w("ProfileBadgeRows"), function({ ProfileBadgeRows: t }) {
					e(insteadJSX(t, function([e, t, n], r) {
						return !ZT.has(t.userId) || typeof e != "function" ? r(e, t, n) : r(patchRender(e, yE), mE(t), n);
					}));
				}, { max: 1 }));
			},
			stop({ plugin: e }) {
				e.requireReload();
			}
		}), yE = function injectCustomBadges(e, { userId: t }) {
			return injectBadges(e, ZT.of(t), bE);
		}, bE = function createCustomBadge(e, { id: t, badge: n }, r) {
			return /*#__PURE__*/ (0, vE.createElement)(patchRender(r, xE, eE), {
				...e,
				key: `huecord-badge-${t}`,
				id: t,
				label: n.label,
				source: n.icon,
				catalogBadge: void 0,
				showToastOnPress: !0
			});
		}, xE = function patchCustomBadge(e, { id: t }, n) {
			var r = ZT.get(t);
			return r ? decorateBadge(e, {
				tint: r.bnw ? n.tinted : void 0,
				onPress: r.showDialog ? function() {
					return openBadgeDialog(t, r, r.bnw ? n.tinted : void 0);
				} : void 0
			}) : e;
		};
	})), CE = s((() => {
		Gp(), Yp(), uh(), vg(), mT(), _T(), xT(), BT(), SE();
	})), wE = s((() => {
		V(), el(), computePendingNodes();
		for (var e of Qc) isPluginStartable(e) && startPlugin(e);
	})), TE = s((() => {
		Ui(), CE(), wE();
	})), EE = s((() => {
		V(), el(), computePendingNodes();
		for (var e of Qc) isPluginStartable(e) && initPlugin(e);
	})), DE, OE = s((() => {
		Ur(), Ni(), Fi(), wD(), DE = onRunApplication(function() {
			DE();
			try {
				TE();
			} catch (e) {
				onError(e);
			}
		}), EE();
	})), kE = {
		id: "huecord.api",
		name: "API de plugins",
		description: "Base que os plugins usam para funcionar no HueCord.",
		i18n: { en: {
			name: "Plugin API",
			description: "Provides HueCord's plugin API."
		} },
		author: { name: "HueCord" },
		icon: "PollsIcon",
		essential: !0,
		api: !0
	}, AE = {
		id: "huecord.logging",
		name: "Registros (logs)",
		description: "Guarda registros que ajudam a encontrar e corrigir problemas do HueCord.",
		i18n: { en: {
			name: "Logging",
			description: "Logs that help the HueCord developers."
		} },
		author: { name: "HueCord" },
		icon: "PaperIcon",
		enabledByDefault: !0,
		build: { devOnly: !0 }
	}, jE = {
		id: "huecord.no-track",
		name: "Sem rastreamento",
		description: "Desliga a coleta de dados de uso do Discord e o envio de relatórios de erro (Sentry).",
		i18n: { en: {
			name: "No Tracking",
			description: "Disables Discord and Sentry analytics."
		} },
		author: { name: "HueCord" },
		icon: "AnalyticsIcon",
		enabledByDefault: !0
	}, ME = {
		id: "huecord.recovery",
		name: "Modo de recuperação",
		description: "Mostra opções para resolver problemas quando o HueCord dá erro.",
		i18n: { en: {
			name: "Recovery",
			description: "Handles errors and offers troubleshooting options for HueCord."
		} },
		author: { name: "HueCord" },
		icon: "ShieldIcon",
		essential: !0,
		dependencies: { "huecord.settings": {} }
	}, NE = s((() => {
		V();
		for (var e of Object.values(/* @__PURE__ */ Object.assign({
			"./preinit/api/manifest.json": kE,
			"./preinit/api.themes/manifest.json": hT,
			"./preinit/logging/manifest.json": AE,
			"./preinit/no-track/manifest.json": jE,
			"./preinit/recovery/manifest.json": ME,
			"./start/admin/manifest.json": Vl,
			"./start/message-fix/manifest.json": Kp,
			"./start/notices/manifest.json": Lm,
			"./start/settings/manifest.json": dh,
			"./start/settings.plugins/manifest.json": Dg,
			"./start/settings.themes/manifest.json": gT,
			"./start/themes.defaults/manifest.json": bT,
			"./start/update-notice/manifest.json": ST,
			"./start/user-badges/manifest.json": _E
		}))) e.build?.devOnly || registerInternalManifest(e);
	})), PE = /* @__PURE__ */ l({ init: () => init });
	function init({ decorate: e, unscoped: { discord: { common: { logger: { Logger: t } } } } }) {
		e(function(e) {
			defineLazyProperty(e.api, "logger", function() {
				return new t(`HueCord > Plugins (${e.manifest.id})`);
			});
		});
	}
	var FE = s((() => {
		yi();
	})), IE, Discord, LE, JsonStorage, RE = s((() => {
		V(), Discord = () => IE ??= (FE(), f(PE)), JsonStorage = () => LE ??= (jg(), f(kg)), registerInternalPlugin(kE, {
			preInit(e) {
				JsonStorage().preInit(e);
			},
			init(e) {
				JsonStorage().init(e), Discord().init(e);
			}
		});
	})), zE = s((() => {
		V(), registerInternalPlugin(hT, {});
	})), BE = s((() => {
		pr(), V();
	})), VE, HE, UE, WE, GE = s((() => {
		T(), rn(), V(), x(), zo(), VE = /* @__PURE__ */ new Set([
			"/science",
			"/metrics",
			"/metrics/v2",
			"/beaker"
		]), HE = new Proxy({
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
		}), UE = {
			ok: !0,
			status: 204,
			body: null,
			text: "",
			headers: {}
		}, WE = function getFakeCarrier() {
			return HE;
		}, registerInternalPlugin(jE, {
			preInit({ cleanup: e, plugin: t }) {
				isPluginStartedLate(t) && t.requireReload();
				var n = lazyModule(w("profiledRootComponent"));
				e(n.instead("profiledRootComponent", function(e) {
					return e[0];
				}), n.instead("addBreadcrumb", b), n.instead("setTags", b), n.instead("setUser", b)), e(lazyModule(w("initSentry")).instead("initSentry", b)), e(lazyModule(w("reactNavigationIntegration", "getReactNavigationIntegration")).after("reactNavigationIntegration", function(e) {
					return e.registerNavigationContainer = b, e;
				})), Object.getOwnPropertyDescriptor(globalThis, "__SENTRY__")?.configurable && Object.defineProperty(globalThis, "__SENTRY__", {
					configurable: !1,
					get: WE,
					set: function set() {
						return WE();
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
						return VE.has(n) ? Promise.resolve(UE) : t.apply(r, e);
					});
				}));
			},
			stop({ plugin: e }) {
				e.requireReload();
			}
		});
	})), KE = /* @__PURE__ */ l({
		LoaderOutdatedModal: () => LoaderOutdatedModal,
		RecoveryModal: () => RecoveryModal
	});
	function RecoveryModal() {
		var e = fc.getRootNavigationRef();
		return /*#__PURE__*/ (0, qE.jsx)(F.AlertModal, {
			title: "Modo de recuperação",
			content: "Você está usando só os plugins padrão. Outros plugins não podem ser iniciados no modo de recuperação.\n\nDesative ou desinstale os plugins que podem estar causando problemas e recarregue o app para sair do modo de recuperação.",
			actions: /*#__PURE__*/ (0, qE.jsxs)(qE.Fragment, { children: [/*#__PURE__*/ (0, qE.jsx)(F.AlertActionButton, {
				variant: "primary",
				text: "Ver plugins",
				onPress: function onPress() {
					e.navigate("settings", { screen: XS.HueCordPlugins });
				}
			}), /*#__PURE__*/ (0, qE.jsx)(F.AlertActionButton, {
				variant: "secondary",
				text: "Entendi"
			})] })
		});
	}
	function LoaderOutdatedModal() {
		var e = getBridgeInfo();
		if (!e) throw Error("Failed to get native bridge info");
		return /*#__PURE__*/ (0, qE.jsx)(F.AlertModal, {
			title: "Carregador desatualizado",
			content: `Seu carregador está desatualizado. Atualize para a versão mais recente para receber correções e garantir a compatibilidade com todos os plugins.\n\nVocê está usando ${e.name} v${e.version}`,
			actions: /*#__PURE__*/ (0, qE.jsx)(F.AlertActionButton, {
				variant: "primary",
				text: "Entendi"
			})
		});
	}
	var qE, JE = s((() => {
		qE = N(), I(), pc(), ie(), ZS();
	})), YE = /* @__PURE__ */ l({
		LabeledCard: () => LabeledCard,
		default: () => ErrorBoundaryScreen$1
	});
	function ErrorBoundaryScreen$1({ error: e, rerender: t, reload: n }) {
		var r = rD(), i = $i.getConstants();
		return /*#__PURE__*/ (0, $.jsxs)(Pa.SafeAreaView, {
			style: r.view,
			children: [
				/*#__PURE__*/ (0, $.jsxs)(XE.View, {
					style: iD.headerContainer,
					children: [
						/*#__PURE__*/ (0, $.jsx)(nD, {
							variant: "display-lg",
							children: "Erro!"
						}),
						/*#__PURE__*/ (0, $.jsx)(nD, {
							variant: "text-md/normal",
							children: "Ocorreu um erro ao renderizar os componentes. A causa pode ser plugins, o HueCord ou o Discord."
						}),
						/*#__PURE__*/ (0, $.jsxs)(nD, {
							variant: "text-sm/semibold",
							color: "text-muted",
							children: [
								i.Version,
								" (",
								i.Build,
								") • RN ",
								Zh(),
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
					children: [/*#__PURE__*/ (0, $.jsx)(nD, {
						variant: "text-md/medium",
						children: String(e)
					}), e instanceof Error && e.stack && /*#__PURE__*/ (0, $.jsx)(XE.ScrollView, {
						style: iD.scrollView,
						fadingEdgeLength: 64,
						children: parseStackTrace(e.stack?.slice(String(e).length + 1)).map(function({ at: e, file: t, line: n, column: r }) {
							return /*#__PURE__*/ (0, $.jsxs)(nD, {
								variant: "text-sm/bold",
								style: iD.stackTrace,
								children: [
									e,
									"\n",
									/*#__PURE__*/ (0, $.jsxs)(nD, {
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
					style: P.flex,
					rawContent: e.componentStack,
					children: /*#__PURE__*/ (0, $.jsxs)(nD, {
						selectable: !0,
						variant: "text-md/medium",
						children: [...parseStackTrace(e.componentStack.slice(1)).map(function({ at: e }) {
							return [
								"<",
								/*#__PURE__*/ (0, $.jsx)(nD, {
									variant: "text-md/bold",
									children: e
								}),
								"/>\n"
							];
						})]
					})
				}),
				/*#__PURE__*/ (0, $.jsxs)(tD, {
					spacing: 8,
					style: iD.actions,
					children: [/*#__PURE__*/ (0, $.jsx)(QE, {
						icon: getAssetIdByName("ShieldIcon"),
						text: "Entrar no modo de recuperação",
						onPress: function onPress() {
							requestNextBootDefaultsOnly(), reloadApp();
						}
					}), /*#__PURE__*/ (0, $.jsxs)(tD, {
						direction: "horizontal",
						spacing: 16,
						children: [/*#__PURE__*/ (0, $.jsx)(QE, {
							icon: getAssetIdByName("SendMessageIcon"),
							style: P.flex,
							variant: "secondary",
							text: "Tentar renderizar de novo",
							onPress: t
						}), /*#__PURE__*/ (0, $.jsx)(QE, {
							icon: getAssetIdByName("RetryIcon"),
							style: P.flex,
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
		var t = e.scrollable ? XE.ScrollView : XE.View;
		return /*#__PURE__*/ (0, $.jsxs)($E, {
			...e,
			style: [iD.scrollView, ...Array.isArray(e.style) ? e.style : [e.style]],
			children: [/*#__PURE__*/ (0, $.jsxs)(tD, {
				direction: "horizontal",
				children: [/*#__PURE__*/ (0, $.jsx)(nD, {
					variant: "heading-xl/semibold",
					style: P.grow,
					children: e.label
				}), e.rawContent && /*#__PURE__*/ (0, $.jsx)(eD, {
					icon: getAssetIdByName("CopyIcon"),
					accessibilityHint: "Copiar",
					variant: "secondary",
					size: "sm",
					onPress: function onPress() {
						Sa.setString(e.rawContent);
					}
				})]
			}), /*#__PURE__*/ (0, $.jsx)(t, {
				style: iD.scrollView,
				fadingEdgeLength: 32,
				children: e.children
			})]
		});
	}
	function parseStackTrace(e) {
		var t = [];
		for (var n of e.split("\n")) {
			var r = sD.exec(n.trim());
			if (r) {
				var i = void 0, a = void 0, o = null, s = null;
				switch (r[3] && r[4] ? (i = r[1], a = r[2], o = Number(r[3]), s = Number(r[4])) : (i = r[5], a = r[6]), a) {
					case aD:
						a = "Discord";
						break;
					case oD: a = "HueCord";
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
	var $, XE, ZE, QE, $E, eD, tD, nD, rD, iD, aD, oD, sD, cD = s((() => {
		$ = N(), ca(), ns(), Ko(), I(), ra(), wa(), Fa(), bo(), V(), m(), XE = j(), ce(), Qh(), {createStyles: ZE, Button: QE, Card: $E, IconButton: eD, Stack: tD, Text: nD} = F, rD = ZE({ view: {
			backgroundColor: M.default.colors.BACKGROUND_BASE_LOWER,
			paddingHorizontal: 16,
			paddingVertical: 24,
			flex: 1,
			gap: 16
		} }), iD = XE.StyleSheet.create({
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
		}), n(ErrorBoundaryScreen$1, "ErrorBoundaryScreen"), aD = HermesInternal.getFunctionLocation(alert).fileName, oD = HermesInternal.getFunctionLocation(ErrorBoundaryScreen$1).fileName, sD = /at (.+) \(([^:]+):(\d+):(\d+)\)|at (.+)? \(([^)]+)\)/;
	})), lD, uD, dD = s((() => {
		lD = N(), L(), bo(), V(), vh(), uD = {
			parent: q.HueCord,
			type: "pressable",
			useIsDisabled: function useIsDisabled() {
				return dl;
			},
			useTitle: function useTitle() {
				return "Entrar no modo de recuperação";
			},
			useDescription: function useDescription() {
				return dl ? "Você está no modo de recuperação. Recarregue para sair." : "Inicia o HueCord só com os plugins padrão uma vez. Use se algum plugin estiver causando problemas.";
			},
			IconComponent: function IconComponent() {
				return /*#__PURE__*/ (0, lD.jsx)(TableRowAssetIcon, { name: "ShieldIcon" });
			},
			onPress: function onPress() {
				requestNextBootDefaultsOnly(), reloadApp();
			}
		};
	})), fD = s((() => {
		Yi(), vh(), dD(), onSettingsModulesLoaded(function() {
			registerSettingsItem(q.HueCordEnterRecoveryMode, uD);
		});
	}));
	//#endregion
	//#region src/plugins/preinit/recovery/index.tsx
	function freezeDetectionService() {
		var e, t = !1, n, r = [], i = function setTimer() {
			onRunApplicationFinished(function() {
				t || (e !== void 0 && clearTimeout(e), e = setTimeout(function() {
					if (e = void 0, mD.AppState.currentState === "active") try {
						var t = "O app não conseguiu iniciar. Provavelmente a causa é um plugin.\n\nVocê pode abrir o modo de recuperação no menu de recuperação.";
						Ee.length > 0 ? (t += `\n\nCadeia de módulos com erro: ${Ee.map(function([e]) {
							return e;
						}).join(", ")}`, t += `\n\nPilhas:\n\n${Ee.map(function([e, t]) {
							return `[${e}] ${getErrorStack(t)}`;
						}).join("\n\n")}`) : t += "\n\nNenhum módulo com erro foi detectado.", callNativeMethod("huecord.alertError", [t, se]);
					} catch (e) {
						console.error("Failed to call native method \"huecord.alertError\":", e);
					}
				}, vD));
			});
		}, a = function clear(i) {
			t = !0, e !== void 0 && (clearTimeout(e), e = void 0), n?.remove();
			for (var a of r.splice(0)) a();
			return i;
		};
		return r.push(onFluxEventDispatched("APP_STATE_UPDATE", a), onFluxEventDispatched("SET_NATIVE_PERMISSION", a)), t ? (a(), a) : (n = mD.AppState.addEventListener("change", function(t) {
			t === "active" ? i() : e !== void 0 && (clearTimeout(e), e = void 0);
		}), mD.AppState.currentState === "active" && i(), a);
	}
	function errorBoundaryService() {
		return lazyModule(Mt("ErrorBoundary")).prop("prototype").instead("render", function() {
			var e = this;
			return this.state.error ? /*#__PURE__*/ (0, pD.jsx)(ErrorBoundaryScreen().default, {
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
	var pD, mD, hD, Actions, gD, Alerts, _D, ErrorBoundaryScreen, vD, yD = s((() => {
		pD = N(), cc(), T(), ie(), V(), Fi(), x(), m(), zo(), mD = j(), ce(), Bn(), Te(), Fe(), Actions = () => hD ??= (Bs(), f(js)), Alerts = () => gD ??= (JE(), f(KE)), ErrorBoundaryScreen = () => _D ??= (cD(), f(YE)), registerInternalPlugin(ME, {
			preInit({ cleanup: e }) {
				e(freezeDetectionService());
			},
			start({ cleanup: e }) {
				fD(), e(errorBoundaryService()), ye(function() {
					dl && Actions().AlertActionCreators.openAlert("huecord-recovery", /*#__PURE__*/ (0, pD.jsx)(Alerts().RecoveryModal, {})), (Ln.outdated || Se.outdated) && Actions().AlertActionCreators.openAlert("huecord-loader-outdated", /*#__PURE__*/ (0, pD.jsx)(Alerts().LoaderOutdatedModal, {}));
				});
			}
		}), vD = 5e3;
	})), bD = s((() => {
		RE(), zE(), BE(), GE(), yD();
	})), xD = s((() => {
		V(), el(), wl(), registerExternalPlugins(), computePendingNodes();
		for (var e of Qc) isPluginStartable(e) && preInitPlugin(e);
	})), SD, CD = s((() => {
		qe(), ge(), wD(), SD = 0, onModuleFirstRequired(SD, function onIndexRequired() {
			try {
				On(), qn(), pr(), Lr(), onModuleInitialized(SD, function onIndexInitialized() {
					try {
						OE();
					} catch (e) {
						onError(e);
					}
				}), NE(), bD(), xD();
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
	var wD = s((() => {
		ie(), m(), ce(), globalThis.ErrorUtils = {
			reportError: onError,
			reportFatalError: onError
		}, Object.defineProperty(globalThis, "__registerSegment", {
			configurable: !0,
			set(e) {
				delete globalThis.__registerSegment, globalThis.__registerSegment = e, CD();
			}
		});
	}));
	//#endregion
	wD();
})();

//# sourceURL=HueCord