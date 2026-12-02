import { SKILLS as e } from "./skill-data.js";
// node_modules/preact/dist/preact.mjs
var t, n, r, i, a, o, s, c, l, u, d, f = Symbol.for("pv"), p = {}, m = [], h = /^m(i|n|o|s|text|space)$/, g = Array.isArray, _ = m.slice, v = Object.assign;
function y(e) {
	e && e.parentNode && e.remove();
}
function b(e, r, i, a, o) {
	var s = {
		type: e,
		props: r,
		key: i,
		ref: a,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: f,
		__v: o || ++n,
		__i: -1,
		__u: 0
	};
	return !o && t.vnode && t.vnode(s), s;
}
function x(e) {
	return e.children;
}
function S(e, t) {
	this.props = e, this.context = t, this.__g = 0;
}
function C(e, t) {
	if (t == null) return e.__ && C(e.__, e.__i + 1);
	for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) && n.__e) return n.__e;
	return typeof e.type != "function" || e.props.__P ? null : C(e);
}
function w(e) {
	var n, r = e.__v, i = r.__e, a = [], o = [], s = e.__P;
	s && ((n = v({ constructor: f }, r)).__v = r.__v + 1, t.vnode && t.vnode(n), P(s, n, r, e.__n, s.namespaceURI, 32 & r.__u ? [i] : null, a, i || C(r), 32 & r.__u, o), n.__v = r.__v, n.__.__k[n.__i] = n, F(a, n, o), r.__ = r.__e = null, n.__e != i && T(n));
}
function T(e) {
	if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
		return t && (e.__e = t.__e);
	}), T(e);
}
function E(e) {
	(8 & e.__g || (e.__g |= 8, r.push(e), a++)) && i == t.debounceRendering || ((i = t.debounceRendering) || queueMicrotask)(D);
}
function D() {
	try {
		for (var e, t = 1; r.length;) r.length > t && r.sort(o), e = r.shift(), t = r.length, 8 & e.__g && w(e);
	} finally {
		(a = r.length) && (i || queueMicrotask)(D);
	}
}
function O(e, t, n, r, i, a, o, s, c, l, u) {
	var d, f, h, g, _, v, y = r.__k || m, b = t.length;
	for (c = k(n, t, y, c, b), d = 0; d < b; d++) (h = n.__k[d]) != null && (f = ~h.__i && y[h.__i] || p, h.__i = d, v = P(e, h, f, i, a, o, s, c, l, u), g = h.__e, (f.ref != h.ref || 8 & f.__u) && (f.ref && I(f.ref, null, h, f), h.ref && u.push(h.ref, h.__c || g, h)), _ ||= g, 4 & h.__u ? (c = A(h, c, e, !f.__v), f.__e && (f.__e = null)) : typeof h.type == "function" && v !== void 0 ? c = v : g && (c = g.nextSibling), h.__u &= -21);
	return n.__e = _, c;
}
function k(e, t, n, r, i) {
	var a, o, s, c, l, u, d, p, m, h = n.length, _ = h, v = 0, y = 0, S = e.__k = Array(i);
	for (a = 0; a < i; a++) (o = t[a]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o != "object" || o.constructor === String ? o = S[a] = b(null, o) : g(o) ? o = S[a] = b(x, { children: o }) : o.constructor === f && o.__b ? o = S[a] = b(o.type, o.props, o.key, o.ref, o.__v) : S[a] = o, c = a + v, o.__ = e, o.__b = e.__b + 1, s = null, ~(l = o.__i = j(o, n, c, _)) && (_--, (s = n[l]) && (s.__u |= 2)), s && s.__v ? (o.__u |= 16, l == c - 1 ? v-- : l == c + 1 ? v++ : l != c && (l > c ? v-- : v++, y = 1)) : (~l || (i > h ? v-- : i < h && v++), typeof o.type != "function" && (o.__u |= 4))) : S[a] = null;
	if (y) {
		for (u = [], d = [], a = 0; a < i; a++) if ((o = S[a]) && 16 & o.__u) {
			for (v = 0, p = u.length; v < p;) u[m = v + p >> 1] < o.__i ? v = m + 1 : p = m;
			u[v] = o.__i, d[a] = v + 1;
		}
		for (v = u.length; a--;) d[a] && (d[a] == v ? v-- : S[a].__u |= 4);
	}
	if (_) for (a = 0; a < h; a++) !(s = n[a]) || 2 & s.__u || (s.__e == r && (r = C(s)), ie(s, s));
	return r;
}
function A(e, t, n, r) {
	var i, a, o, s;
	if (typeof e.type == "function") {
		if (e.props.__P) return t;
		if (i = e.__k) for (a = 0; a < i.length; a++) i[a] && (i[a].__ = e, t = A(i[a], t, n, !1));
		return t;
	}
	for (t && !t.parentNode && (t = C(e)) && !t.parentNode && (t = null), o = e.__e, s = t; s && s.nodeType == 8;) s = s.nextSibling;
	for (o != s && (!r && n.moveBefore && o.parentNode ? n.moveBefore(o, t) : n.insertBefore(o, t || null)), t = o; (t &&= t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"););
	return t;
}
function j(e, t, n, r) {
	var i, a = e.key, o = e.type, s = t[n], c = s && !(2 & s.__u);
	if (s === null && a == null || c && a == s.key && o == s.type) return n;
	if (r > +!!c) {
		for (i = n - 1; i >= 0; i--) if ((s = t[i]) && !(2 & s.__u) && a == s.key && o == s.type) return i;
		for (i = n + 1; i < t.length; i++) if ((s = t[i]) && !(2 & s.__u) && a == s.key && o == s.type) return i;
	}
	return -1;
}
function ee(e, t, n) {
	n ??= "", t[0] == "-" ? e.setProperty(t, n) : e[t] = n;
}
function M(e, t, n, r, i) {
	var a, o;
	if (t == "style") {
		if (typeof n == "string") e.style.cssText = n;
		else {
			if (typeof r == "string" && (e.style.cssText = r = ""), r) for (t in r) n && t in n || ee(e.style, t);
			if (n) for (t in n) r && n[t] == r[t] || ee(e.style, t, n[t]);
		}
	} else if (t[0] == "o" && t[1] == "n") typeof n != "function" && (n = null), typeof r != "function" && (r = null), (e.__e ||= {})[t] = n, n && r || (o = u[t] || (u[t] = N(t)), (e.__a ||= {})[t] = l, a = t != (t = t.replace(c, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), n ? e.addEventListener(t, o, a) : e.removeEventListener(t, o, a));
	else {
		if (i == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
			e[t] = n ?? "";
			return;
		} catch {}
		if (typeof n == "function") return;
		n == null || !1 === n && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && n == 1 ? "" : n);
	}
}
function N(e) {
	return function(n) {
		var r = this.__e;
		if (r) {
			if (r = r[e], n[s] == null) n[s] = l++;
			else if (n[s] < this.__a[e]) return;
			return r(t.event ? t.event(n) : n);
		}
	};
}
function P(e, n, r, i, a, o, s, c, l, u) {
	var d, p, h, _, b, w, T, E, D, k, A, j, ee, M, N, P, F, I, L = n.type;
	if (n.constructor !== f) return null;
	128 & r.__u && (l = 32 & r.__u, d = r.__c.__z) && (n.__u |= l, p = o = [], d.nodeType == 8 ? c = te(d, o) : o.push(d), c = o[0] || c), (d = t.__b) && d(n);
	e: if (typeof L == "function") {
		h = s.length;
		try {
			if (E = n.props, D = (d = L.prototype) && d.render, k = (d = L.contextType) && i[d.__c], A = d ? k ? k.props.value : d.__ : i, (_ = r.__c) ? (n.__c = _, 2 & _.__g && (_.__g |= 1)) : (D ? n.__c = _ = new L(E, A) : (n.__c = _ = new S(E, A), _.constructor = L, _.render = ae), k && k.sub(_), _.state || (_.state = {}), _.__n = i, _.__g |= 8, _.__h = [], _.__k = []), D && (_.__s || (_.__s = _.state), L.getDerivedStateFromProps && (_.__s == _.state && (_.__s = v({}, _.__s)), v(_.__s, L.getDerivedStateFromProps(E, _.__s)))), b = _.props, w = _.state, _.__v = n, r.__c) {
				if (E !== b && D && !L.getDerivedStateFromProps && _.componentWillReceiveProps && _.componentWillReceiveProps(E, A), n.__v == r.__v && !(8 & _.__g) || !(4 & _.__g) && _.shouldComponentUpdate && !1 === _.shouldComponentUpdate(E, _.__s, A)) {
					n.__v != r.__v && (_.props = E, _.state = _.__s, _.__g &= -9), n.__e = r.__e, n.__k = r.__k, n.__k.some(function(e) {
						e && (e.__ = n);
					}), m.push.apply(_.__h, _.__k), _.__k = [], _.__h.length && s.push(_), c = C(r);
					break e;
				}
				_.componentWillUpdate && _.componentWillUpdate(E, _.__s, A), D && _.componentDidUpdate && _.__h.push(function() {
					_.componentDidUpdate(b, w, T);
				});
			} else D && !L.getDerivedStateFromProps && _.componentWillMount && _.componentWillMount(), D && _.componentDidMount && _.__h.push(_.componentDidMount);
			_.context = A, _.props = E, _.__P = e, _.__g &= -5, j = t.__r, ee = D ? 25 : 0;
			do
				_.__g &= -9, j && j(n), d = _.render(_.props, _.state = _.__s, _.context);
			while (8 & _.__g && ++ee < 25);
			D && (m.push.apply(_.__h, _.__k), _.__k = []), _.state = _.__s, _.getChildContext && (i = v({}, i, _.getChildContext())), D && r.__c && _.getSnapshotBeforeUpdate && (T = _.getSnapshotBeforeUpdate(b, w)), M = d && d.type === x && d.key == null ? d.props.children : d, E.__P && (d = c, a = (e = E.__P).namespaceURI, l = o = null, r.props && r.props.__P != e && (r.__k.some(function(e) {
				e && ie(e, e);
			}), r.__k = null), c = r.__k ? C(r, 0) : null), c = O(e, g(M) ? M : [M], n, r, i, a, o, s, c, l, u), E.__P && (n.__e = null, c = d), n.__u &= -161, p && p.some(y), _.__h.length && s.push(_), 1 & _.__g && (_.__g &= -4);
		} catch (e) {
			if (s.length = h, n.__v = null, l || o) {
				if (e && e.then) {
					if (n.__u |= 128 | l, o) {
						for (~(F = o.indexOf(c || void 0)) || (F = o.length); (I = o[F - 1]) && I.nodeType == 8;) F--;
						for (; F < o.length; F++) if (I = o[F]) {
							if (o[F] = null, N) {
								if (I == P) break;
							} else {
								if (I.nodeType != 8) break;
								I.data.startsWith("$s") && (P = te(N = I));
							}
						}
					}
					if (!N) {
						for (; c && c.nodeType == 8 && c.nextSibling;) c = c.nextSibling;
						N = c;
					}
					(d = te(N = n.__c.__z || (n.__c.__z = N))) ? (n.__e = N, c = d) : n.__e = c, c &&= c.nextSibling;
				} else o && o.some(y);
			} else n.__e = r.__e;
			n.__k ||= r.__k || [], e && e.then || ne(n), t.__e(e, n, r);
		}
	} else c = n.__e = re(r.__e, n, r, i, a, o, s, l, u, e);
	return (d = t.diffed) && d(n), c;
}
function te(e, t) {
	if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var n = 1; e = e.nextSibling;) {
		if (e.nodeType == 8) {
			if (e.data.startsWith("$s")) n++;
			else if (e.data.startsWith("/$s") && !--n) return e;
		}
		t && t.push(e);
	}
}
function ne(e) {
	e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(ne));
}
function F(e, n, r) {
	for (var i = 0; i < r.length;) I(r[i++], r[i++], r[i++]);
	t.__c && t.__c(n, e), e.some(function(n) {
		try {
			e = n.__h, n.__h = [], e.some(function(e) {
				e.call(n);
			});
		} catch (e) {
			t.__e(e, n.__v);
		}
	});
}
function re(e, n, r, i, a, o, s, c, l, u) {
	var d, f, m, v, b, x, S, w, T = r.props || p, E = n.props, D = n.type;
	if (D == "svg" ? a = "http://www.w3.org/2000/svg" : D == "math" ? a = "http://www.w3.org/1998/Math/MathML" : a ||= "http://www.w3.org/1999/xhtml", o) {
		for (d = 0; d < o.length; d++) if ((b = o[d]) && (D ? b.localName == D : b.nodeType == 3)) {
			e = b, o[d] = null;
			break;
		}
	}
	if (!e) {
		if (w = u.ownerDocument || document, !D) return w.createTextNode(E);
		e = w.createElementNS(a, D, E.is ? E : u), c &&= (t.__m && t.__m(n, o), !1), o = null;
	}
	if (D) {
		if (u = D == "template" && e.content || e, o = D == "textarea" && E.defaultValue != null ? null : o && _.call(u.childNodes), !c && o) for (T = {}, d = 0; d < e.attributes.length; d++) T[(b = e.attributes[d]).name] = b.value;
		for (d in T) b = T[d], d == "dangerouslySetInnerHTML" ? m = b : d == "children" || d in E || d == "value" && "defaultValue" in E || d == "checked" && "defaultChecked" in E || M(e, d, null, b, a);
		for (d in E) b = E[d], d == "children" ? v = b : d == "dangerouslySetInnerHTML" ? f = b : d == "value" ? x = b : d == "checked" ? S = b : c && typeof b != "function" || T[d] === b || M(e, d, b, T[d], a);
		f ? (c || m && (f.__html == m.__html || f.__html == e.innerHTML) || (e.innerHTML = f.__html), n.__k = []) : (m && (e.textContent = ""), (D == "foreignObject" || a == "http://www.w3.org/1998/Math/MathML" && h.test(D)) && (a = "http://www.w3.org/1999/xhtml"), O(u, g(v) ? v : [v], n, r, i, a, o, s, o ? o[0] : r.__k && C(r, 0), c, l), o && o.some(y)), c && D != "textarea" || (d = "value", D == "progress" && x == null ? e.removeAttribute(d) : x == null || x === e[d] && (D != "progress" || x) || M(e, d, x, T[d], a), d = "checked", S != null && S != e[d] && M(e, d, S, T[d], a));
	} else T === E || c && e.data == E || (e.data = E);
	return e;
}
function I(e, n, r, i) {
	try {
		typeof e == "function" ? n ? n.__x = e(n) || 1 : (i &&= i.__c || i.__e) && (n = i.__x) && (i.__x = null, typeof n == "function" ? n() : e(null)) : e.current = n;
	} catch (e) {
		t.__e(e, r);
	}
}
function ie(e, n, r) {
	var i, a, o, s;
	if (t.unmount && t.unmount(e), !(i = e.ref) || i.current && i.current != e.__e || I(i, null, n, e), i = e.__c) {
		if (i.componentWillUnmount) try {
			i.componentWillUnmount();
		} catch (e) {
			t.__e(e, n);
		}
		i.__P = i.__n = null;
	}
	if (i = e.__k) for (s = 0; s < i.length; s++) i[s] && ie(i[s], n, typeof e.type != "function" || r && !e.props.__P);
	!r && (i = e.__c) && (i = i.__z) && (a = te(i, o = [])) && (i == e.__e && o.some(y), y(a), y(i)), r || y(e.__e), e.__e = e.__c = e.__ = null;
}
function ae(e, t, n) {
	return this.constructor(e, n);
}
function L(e, n) {
	var r, i, a, o;
	t.__ && t.__(e, n), n.nodeType == 9 && (n = n.documentElement), i = (r = e && 32 & e.__u) ? null : n.__k, n.__k = b(x, { children: [e] }), a = [], o = [], P(n, n.__k, i || p, p, n.namespaceURI, i ? null : n.firstChild ? _.call(n.childNodes) : null, a, i ? i.__e : n.firstChild, r, o), F(a, n.__k, o), n.__k.props.children = null;
}
function oe(e) {
	function t(e) {
		var n, r;
		return this.getChildContext || (n = /* @__PURE__ */ new Set(), (r = {})[t.__c] = this, this.getChildContext = function() {
			return r;
		}, this.shouldComponentUpdate = function(e) {
			this.props.value != e.value && n.forEach(function(e) {
				e.__g |= 4, E(e);
			});
		}, this.sub = function(e) {
			n.add(e);
			var t = e.componentWillUnmount;
			e.componentWillUnmount = function() {
				n.delete(e), t && t.call(e);
			};
		}), e.children;
	}
	return t.__c = "__cC" + d++, t.__ = e, t.Provider = (t.Consumer = function(e, t) {
		return e.children(t);
	}).contextType = t, t;
}
function se(e) {
	return e.children;
}
function ce(e, t) {
	return b(se, {
		__P: t,
		children: e
	});
}
t = { __e: function(e, t, n, r) {
	for (var i, o, s; t = t.__;) if ((i = t.__c) && !(1 & i.__g)) {
		i.__g |= 4;
		try {
			if ((s = (o = i.constructor) && o.getDerivedStateFromError) && i.setState(o.getDerivedStateFromError(e)), i.componentDidCatch && (i.componentDidCatch(e, r || {}), s = 1), s && 8 & i.__g) return void (i.__g |= 2);
		} catch (t) {
			e = t;
		}
	}
	throw a = 0, e;
} }, n = 0, S.prototype.setState = function(e, t) {
	var n = this.__s;
	n && n != this.state || (n = this.__s = v({}, this.state)), typeof e == "function" && (e = e(v({}, n), this.props)), e && (v(n, e), this.__v && (t && this.__k.push(t), E(this)));
}, S.prototype.forceUpdate = function(e) {
	this.__v && (this.__g |= 4, e && this.__h.push(e), E(this));
}, S.prototype.render = x, r = [], a = 0, o = function(e, t) {
	return e.__v.__b - t.__v.__b;
}, s = Symbol(), c = /(PointerCapture)$|Capture$/i, l = 0, u = {}, d = 0;
// src/styles.css?inline
var le = "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial}::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial}}}@layer host-reset{:host{all:initial}}@layer theme{:root,:host{--font-sans:system-ui, \"Segoe UI\", Roboto, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-white:#fff;--spacing:4px;--text-xs:12px;--text-xs--line-height:calc(1 / .75);--text-lg:18px;--text-lg--line-height:calc(1.75 / 1.125);--font-weight-normal:400;--font-weight-semibold:600;--font-weight-bold:700;--leading-tight:1.25;--leading-snug:1.375;--radius-md:6px;--radius-lg:8px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--color-panel:#151c2e;--color-titlebar:#26345a;--color-field:#121a2e;--color-hover:#1c2744;--color-selected:#2b3d6b;--color-edge:#44527a;--color-line:#33406a;--color-code:#0f1627;--color-ink:#dbe2f2;--color-bright:#f4f6fb;--color-label:#b9c6e6;--color-muted:#8fa0c8;--color-bad:#f0a0a8;--color-hub:#101626;--color-wheel:#1c2740;--color-rim:#becdeb;--color-accent-rim:#fff6d8;--color-badge-rim:#fff;--color-disc:#07141a;--color-disc-core:#1a3940;--color-gild:#c9a45c;--color-gild-bright:#f6e2a4;--color-glow:#d4ea3a;--color-title:#f2d27a;--color-count:#fff;--color-shade:#000;--color-accent:#f0c24f;--color-accent-ink:#2a1f00;--color-error:#5a1f24;--color-error-rim:#c96a72;--color-error-ink:#fff;--animate-pop:pop 90ms ease-out}[data-theme]{--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark}[data-theme=light]{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light;--color-panel:#f3f5fa;--color-titlebar:#dce4f3;--color-field:#fff;--color-hover:#e7edf8;--color-selected:#cad8f3;--color-edge:#a3b1cf;--color-line:#c9d2e6;--color-code:#e9eef7;--color-ink:#1f2a3d;--color-bright:#0e1526;--color-label:#34497a;--color-muted:#5c6c90;--color-bad:#b3261e;--color-hub:#f8faff;--color-wheel:#e4eaf6;--color-rim:#2f416b;--color-accent-rim:#9a740c;--color-badge-rim:#2f416b;--color-disc:#d9cfb4;--color-disc-core:#fbf7ec;--color-gild:#8a6624;--color-gild-bright:#4a3608;--color-glow:#8fae0e;--color-title:#5e420a;--color-count:#1f2a3d;--color-shade:#fff;--color-accent:#f0c24f;--color-accent-ink:#2a1f00;--color-error:#fde3e5;--color-error-rim:#c96a72;--color-error-ink:#5a1f24}}@layer base{*,:after,:before{box-sizing:border-box;border:0 solid;margin:0;padding:0}::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}button,select,input:where([type=text],[type=search],[type=number]){border-style:var(--tw-border-style);border-width:1px;border-color:var(--color-edge);background-color:var(--color-field);padding-inline:calc(var(--spacing) * 1.5);padding-block:var(--spacing);font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height));color:var(--color-ink);border-radius:.25rem}button{cursor:pointer}@media (hover:hover){button:hover{background-color:var(--color-hover)}}button:disabled{cursor:default;opacity:.4}}@layer components;@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{inset:0}.top-0{top:0}.top-1\\/2{top:50%}.bottom-24{bottom:calc(var(--spacing) * 24)}.left-0{left:0}.left-1\\/2{left:50%}.z-10{z-index:10}.container{width:100%}@media (min-width:40rem){.container{max-width:40rem}}@media (min-width:48rem){.container{max-width:48rem}}@media (min-width:64rem){.container{max-width:64rem}}@media (min-width:80rem){.container{max-width:80rem}}@media (min-width:96rem){.container{max-width:96rem}}.m-2{margin:calc(var(--spacing) * 2)}.mx-auto{margin-inline:auto}.my-2{margin-block:calc(var(--spacing) * 2)}.mt-1{margin-top:var(--spacing)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-auto{margin-top:auto}.mb-0\\.5{margin-bottom:calc(var(--spacing) * .5)}.mb-1\\.5{margin-bottom:calc(var(--spacing) * 1.5)}.mb-2{margin-bottom:calc(var(--spacing) * 2)}.ml-auto{margin-left:auto}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.table{display:table}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-8{width:calc(var(--spacing) * 8);height:calc(var(--spacing) * 8)}.size-70{width:calc(var(--spacing) * 70);height:calc(var(--spacing) * 70)}.h-62\\.5{height:calc(var(--spacing) * 62.5)}.max-h-80{max-height:calc(var(--spacing) * 80)}.max-h-90{max-height:calc(var(--spacing) * 90)}.max-h-\\[92vh\\]{max-height:92vh}.min-h-full{min-height:100%}.w-3\\/5{width:60%}.w-4{width:calc(var(--spacing) * 4)}.w-11{width:calc(var(--spacing) * 11)}.w-16{width:calc(var(--spacing) * 16)}.w-27{width:calc(var(--spacing) * 27)}.w-32{width:calc(var(--spacing) * 32)}.w-full{width:100%}.max-w-\\[80vw\\]{max-width:80vw}.max-w-\\[96vw\\]{max-width:96vw}.max-w-full{max-width:100%}.min-w-0{min-width:0}.flex-1{flex:1}.flex-none{flex:none}.-translate-1\\/2{--tw-translate-x:calc(calc(1 / 2 * 100%) * -1);--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-x-1\\/2{--tw-translate-x:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.scale-110{--tw-scale-x:110%;--tw-scale-y:110%;--tw-scale-z:110%;scale:var(--tw-scale-x) var(--tw-scale-y)}.scale-115{--tw-scale-x:115%;--tw-scale-y:115%;--tw-scale-z:115%;scale:var(--tw-scale-x) var(--tw-scale-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.animate-pop{animation:var(--animate-pop)}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.resize{resize:both}.grid-cols-\\[250px_300px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:250px 300px minmax(0,1fr)}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.place-items-center{place-items:center}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-0\\.5{gap:calc(var(--spacing) * .5)}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-3\\.5{gap:calc(var(--spacing) * 3.5)}.gap-4{gap:calc(var(--spacing) * 4)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.rounded{border-radius:.25rem}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-badge-rim{border-color:var(--color-badge-rim)}.border-badge-rim\\/30{border-color:#ffffff4d}@supports (color:color-mix(in lab, red, red)){.border-badge-rim\\/30{border-color:color-mix(in oklab, var(--color-badge-rim) 30%, transparent)}}.border-edge{border-color:var(--color-edge)}.border-error-rim{border-color:var(--color-error-rim)}.border-line{border-color:var(--color-line)}.border-rim\\/30{border-color:#becdeb4d}@supports (color:color-mix(in lab, red, red)){.border-rim\\/30{border-color:color-mix(in oklab, var(--color-rim) 30%, transparent)}}.border-transparent\\!{border-color:#0000!important}.bg-accent{background-color:var(--color-accent)}.bg-code{background-color:var(--color-code)}.bg-error{background-color:var(--color-error)}.bg-field{background-color:var(--color-field)}.bg-hub\\/95{background-color:#101626f2}@supports (color:color-mix(in lab, red, red)){.bg-hub\\/95{background-color:color-mix(in oklab, var(--color-hub) 95%, transparent)}}.bg-panel{background-color:var(--color-panel)}.bg-selected{background-color:var(--color-selected)}.bg-titlebar{background-color:var(--color-titlebar)}.bg-transparent{background-color:#0000}.bg-contain{background-size:contain}.bg-cover{background-size:cover}.bg-center{background-position:50%}.bg-no-repeat{background-repeat:no-repeat}.fill-accent{fill:var(--color-accent)}.fill-gild{fill:var(--color-gild)}.fill-gild-bright{fill:var(--color-gild-bright)}.fill-hub\\/80{fill:#101626cc}@supports (color:color-mix(in lab, red, red)){.fill-hub\\/80{fill:color-mix(in oklab, var(--color-hub) 80%, transparent)}}.fill-none{fill:none}.fill-transparent{fill:#0000}.fill-wheel\\/90{fill:#1c2740e6}@supports (color:color-mix(in lab, red, red)){.fill-wheel\\/90{fill:color-mix(in oklab, var(--color-wheel) 90%, transparent)}}.stroke-accent-rim{stroke:var(--color-accent-rim)}.stroke-gild{stroke:var(--color-gild)}.stroke-glow{stroke:var(--color-glow)}.stroke-rim\\/25{stroke:#becdeb40}@supports (color:color-mix(in lab, red, red)){.stroke-rim\\/25{stroke:color-mix(in oklab, var(--color-rim) 25%, transparent)}}.stroke-rim\\/30{stroke:#becdeb4d}@supports (color:color-mix(in lab, red, red)){.stroke-rim\\/30{stroke:color-mix(in oklab, var(--color-rim) 30%, transparent)}}.p-0{padding:0}.p-1\\.5{padding:calc(var(--spacing) * 1.5)}.p-2{padding:calc(var(--spacing) * 2)}.p-3{padding:calc(var(--spacing) * 3)}.p-5{padding:calc(var(--spacing) * 5)}.px-1{padding-inline:var(--spacing)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-3\\.5{padding-inline:calc(var(--spacing) * 3.5)}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-px{padding-block:1px}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-4{padding-top:calc(var(--spacing) * 4)}.pb-1\\.5{padding-bottom:calc(var(--spacing) * 1.5)}.text-center{text-align:center}.text-left{text-align:left}.text-right{text-align:right}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.leading-\\[1\\.1\\]{--tw-leading:1.1;line-height:1.1}.leading-none{--tw-leading:1;line-height:1}.leading-snug{--tw-leading:var(--leading-snug);line-height:var(--leading-snug)}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.whitespace-pre-line{white-space:pre-line}.whitespace-pre-wrap{white-space:pre-wrap}.text-accent-ink{color:var(--color-accent-ink)}.text-bad{color:var(--color-bad)}.text-bright{color:var(--color-bright)}.text-count{color:var(--color-count)}.text-error-ink{color:var(--color-error-ink)}.text-ink{color:var(--color-ink)}.text-label{color:var(--color-label)}.text-muted{color:var(--color-muted)}.text-title{color:var(--color-title)}.text-white{color:var(--color-white)}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.accent-label{accent-color:var(--color-label)}.opacity-40{opacity:.4}.opacity-45{opacity:.45}.opacity-80{opacity:.8}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.blur{--tw-blur:blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.grayscale{--tw-grayscale:grayscale(100%);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition-\\[fill\\]{transition-property:fill;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-50{--tw-duration:50ms;transition-duration:50ms}.duration-75{--tw-duration:75ms;transition-duration:75ms}.select-none{-webkit-user-select:none;user-select:none}.select-text{-webkit-user-select:text;user-select:text}:is(.\\*\\:flex-1>*){flex:1}@media (hover:hover){.hover\\:bg-hover:hover{background-color:var(--color-hover)}.hover\\:bg-transparent:hover{background-color:#0000}}@media (prefers-reduced-motion:reduce){.motion-reduce\\:animate-none{animation:none}}.\\[\\&\\>button\\]\\:px-1\\.5>button{padding-inline:calc(var(--spacing) * 1.5)}.\\[\\&\\>button\\]\\:py-px>button{padding-block:1px}}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-scale-x{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-y{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-z{syntax:\"*\";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@keyframes pop{0%{opacity:0;transform:scale(.72)}to{opacity:1;transform:scale(1)}}", ue = /@property\s+(--[\w-]+)\s*\{([^}]*)\}/g, de = /initial-value\s*:\s*([^;]+)/, fe = le + "\n" + ((e) => {
	let t = [];
	for (let [, n, r] of e.matchAll(ue)) {
		let e = r.match(de);
		t.push(`${n}: ${e ? e[1].trim() : "initial"};`);
	}
	return t.length ? `@layer properties { :host, *, ::before, ::after, ::backdrop { ${t.join(" ")} } }` : "";
})(le), R, z, pe, me, he = Object.is, ge = 0, _e = [], ve = [], B = t, ye = B.__b, be = B.__r, xe = B.diffed, Se = B.__c, Ce = B.unmount, we = B.__;
function Te(e, t) {
	B.__h && B.__h(z, e, ge || t), ge = 0;
	var n = z.__H || (z.__H = {
		__: [],
		__h: []
	});
	return e >= n.__.length && n.__.push({}), n.__[e];
}
function V(e) {
	return ge = 1, Ee(Re, e);
}
function Ee(e, t, n) {
	var r = Te(R++, 2);
	if (r.t = e, !r.__c && (r.__ = [n ? n(t) : Re(void 0, t), function(e) {
		var t = (r.__N || r.__)[0], n = r.t(t, e);
		he(t, n) || (r.__N = [n, r.__[1]], r.__c.setState({}));
	}], r.__c = z, !z.__f)) {
		z.__f = !0;
		var i = z.shouldComponentUpdate;
		z.shouldComponentUpdate = function(e, t, n) {
			var r = this.__H;
			if (!r) return !0;
			var a = !1, o = this.props != e;
			if (r.__.some(function(e) {
				e.__N && (a = !0, he(e.__[0], e.__N[0]) || (o = !0));
			}), i) {
				var s = i.call(this, e, t, n);
				return a ? s || o : s;
			}
			return !a || o;
		};
	}
	return r.__;
}
function H(e, t) {
	var n = Te(R++, 3);
	!B.__s && Le(n.__H, t) && (n.__P = !0, n.__ = e, n.u = t, z.__H.__h.push(n));
}
function De(e, t) {
	var n = Te(R++, 4);
	!B.__s && Le(n.__H, t) && (n.__P = !1, n.__ = e, n.u = t, z.__h.push(n));
}
function U(e) {
	return ge = 5, Oe(function() {
		return { current: e };
	}, []);
}
function Oe(e, t) {
	var n = Te(R++, 7);
	return Le(n.__H, t) && (n.__ = e(), n.__H = t), n.__;
}
function ke(e) {
	var t = z.context[e.__c], n = Te(R++, 9);
	return n.c = e, t ? (n.__ ?? (n.__ = !0, t.sub(z)), t.props.value) : e.__;
}
function Ae() {
	var e = Te(R++, 11);
	if (!e.__) {
		for (var t = z.__v; !t.__m && t.__;) t = t.__;
		var n = t.__m || (t.__m = [0, 0]);
		e.__ = "P" + n[0] + "-" + n[1]++;
	}
	return e.__;
}
function je() {
	var e;
	do {
		for (; e = ve.shift();) try {
			Fe(e);
		} catch (t) {
			B.__e(t, { __: (e = e.__P) && e.__v });
		}
		for (; e = _e.shift();) {
			var t = e.__H;
			if (e.__P && t) try {
				t.__h.some(Fe), t.__h.some(Ie), t.__h = [];
			} catch (n) {
				t.__h = [], B.__e(n, e.__v);
			}
		}
	} while (ve.length);
}
B.__b = function(e) {
	z = null, ye && ye(e);
}, B.__ = function(e, t) {
	e && t.__k && t.__k.__m && (e.__m = t.__k.__m), we && we(e, t);
}, B.__r = function(e) {
	be && be(e), R = 0;
	var t = (z = e.__c).__H;
	t && (pe == z ? z.__h = [] : (t.__h.some(Fe), t.__h.some(Ie), R = 0), t.__h = [], t.__.some(function(e) {
		e.__N && (e.__ = e.__N), e.u = e.__N = void 0;
	})), pe = z;
}, B.diffed = function(e) {
	xe && xe(e);
	var t = e.__c;
	t && t.__H && (t.__H.__h.length && Pe(_e.push(t)), t.__H.__.some(function(e) {
		e.u && (e.__H = e.u);
	})), pe = z = null;
}, B.__c = function(e, t) {
	t.some(function(e) {
		try {
			e.__h.some(Fe), e.__h = e.__h.filter(function(e) {
				return !e.__ || Ie(e);
			});
		} catch (t) {
			e.__h = [function() {
				throw t;
			}];
		}
	}), Se && Se(e, t);
}, B.unmount = function(e) {
	Ce && Ce(e);
	var t, n, r = e.__c;
	r && r.__H && (r.__H.__.some(function(r) {
		try {
			if (r.__P && r.__c) {
				if (n === void 0) {
					for (n = e.__; n && (!n.__c || !n.__c.__P);) n = n.__;
					n &&= n.__c;
				}
				r.__P = n, Pe(ve.push(r));
			} else Fe(r);
		} catch (e) {
			t = e;
		}
	}), r.__H = void 0, t && B.__e(t, r.__v));
};
var Me = typeof requestAnimationFrame == "function";
function Ne(e) {
	var t, n = function() {
		clearTimeout(r), Me && cancelAnimationFrame(t), setTimeout(e);
	}, r = setTimeout(n, 35);
	Me && (t = requestAnimationFrame(n));
}
function Pe(e) {
	e != 1 && me == B.requestAnimationFrame || ((me = B.requestAnimationFrame) || Ne)(je);
}
function Fe(e) {
	var t = z, n = e.__c;
	typeof n == "function" && (e.__c = void 0, n()), z = t;
}
function Ie(e) {
	var t = z;
	e.__c = e.__(), z = t;
}
function Le(e, t) {
	return !e || e.length != t.length || t.some(function(t, n) {
		return !he(t, e[n]);
	});
}
function Re(e, t) {
	return typeof t == "function" ? t(e) : t;
}
// src/hooks.js
var ze = oe(null), W = () => ke(ze), G = (e) => {
	let t = e, n = /* @__PURE__ */ new Set(), r = {
		get: () => t,
		set: (e) => {
			e !== t && (t = e, n.forEach((e) => e(t)));
		},
		update: (e) => r.set(e(t)),
		subscribe: (e) => (n.add(e), () => n.delete(e))
	};
	return r;
}, Be = (e) => {
	let [t, n] = V(() => e.get());
	return H(() => (n(() => e.get()), e.subscribe((e) => n(() => e))), [e]), t;
}, Ve = () => {
	let { store: e } = W(), [, t] = Ee((e) => e + 1, 0);
	return H(() => e.onChange(t), [e]), e;
}, He = () => Ee((e) => e + 1, 0)[1], Ue = () => {
	let e = U(null);
	return H(() => () => e.current && e.current(), []), (t, { threshold: n = 5, onMove: r, onDrop: i, onClick: a, onEnd: o }) => {
		if (t.button !== 0) return;
		t.preventDefault(), e.current && e.current();
		let s = t.clientX, c = t.clientY, l = !1, u = (e) => {
			!l && Math.hypot(e.clientX - s, e.clientY - c) < n || (l = !0, r && r(e));
		}, d = () => {
			window.removeEventListener("mousemove", u, !0), window.removeEventListener("mouseup", f, !0), e.current = null, o && o();
		}, f = (e) => {
			d(), l ? i && i(e) : a && a();
		};
		window.addEventListener("mousemove", u, !0), window.addEventListener("mouseup", f, !0), e.current = d;
	};
}, We = (e) => e.length >= 2 || /^\d+$/.test(e), Ge = (e, t = 40) => {
	let { bridge: n } = W(), [r, i] = V(null);
	return H(() => {
		if (i(null), !We(e)) return;
		let r = !0;
		return n.itemSearch(e, t).then((e) => r && i(e)), () => {
			r = !1;
		};
	}, [e, t]), r;
}, Ke = [
	"onMouseDown",
	"onMouseUp",
	"onClick",
	"onDblClick",
	"onContextMenu",
	"onWheel"
], qe = () => {
	let { suspendInput: e } = W(), t = U(null), n = () => {
		t.current && t.current(), t.current = null;
	};
	H(() => n, []);
	let r = {
		onMouseEnter: () => {
			t.current ||= e();
		},
		onMouseLeave: n
	};
	for (let e of Ke) r[e] = (e) => e.stopPropagation();
	return r;
}, Je = (t) => e ? e instanceof Map ? e.get(t) || null : Array.isArray(e) ? e.find((e) => e && e.id === t) || null : e[t] || null : null, Ye = (e) => typeof e == "string" ? e : e.name ?? e.displayName ?? e.Name ?? null, Xe = (e) => typeof e == "string" ? null : e.aegisName ?? null, Ze = (e) => {
	let t = Je(e);
	if (!t) return null;
	let n = Xe(t);
	return {
		id: e,
		name: Ye(t) || null,
		aegisName: n ? String(n).toLowerCase() : null,
		lower: typeof t == "object" && t.lower === !0
	};
}, Qe = (e) => !!(Ze(e) || {}).lower, $e = (e) => `item/${e}.bmp`, et = () => e ? e instanceof Map ? e.size : Array.isArray(e) ? e.length : Object.keys(e).length : 0, tt = () => e ? (e instanceof Map ? [...e.keys()] : Array.isArray(e) ? e.map((e) => e && e.id) : Object.keys(e)).map((e) => Ze(Number(e))).filter((e) => e && e.name).sort((e, t) => e.name.localeCompare(t.name)) : [], nt = "radialmenu", rt = (e) => new Promise((t) => setTimeout(t, e)), it = (e) => {
	let t = String(e || "").trim();
	return !t || t === "-" ? [] : t.split("|").map((e) => {
		let [t, n, ...r] = e.split(":"), i = r.join(":").replace(/_/g, " ").trim();
		return {
			id: Number(t),
			level: Number(n),
			name: i || null
		};
	}).filter((e) => e.id > 0 && e.level > 0);
}, at = (e) => {
	let t = /* @__PURE__ */ new Map(), n = String(e || "").trim();
	if (!n || n === "-") return t;
	for (let e of n.split("|")) {
		let [n, r, i] = e.split(":").map(Number);
		n > 0 && t.set(n, {
			count: r || 0,
			idx: Number.isInteger(i) && i >= 0 ? i : null
		});
	}
	return t;
}, ot = (e) => {
	let t = {
		skills: null,
		skillsError: null,
		itemState: /* @__PURE__ */ new Map(),
		itemsError: null,
		lastUse: null,
		useLog: [],
		skillsRequest: null
	}, n = () => {
		try {
			return e.snapshot && e.snapshot() || {};
		} catch {
			return {};
		}
	};
	t.charKey = () => {
		let e = n(), t = e.player || e.character || {}, r = t.characterId ?? e.characterId ?? t.name;
		return r != null && r !== "" ? String(r) : null;
	}, t.askServer = (t, n = 4e3) => !e.server || typeof e.server.request != "function" ? Promise.reject(/* @__PURE__ */ Error("api.server.request is missing")) : e.server.request(nt, t, { timeout: n }), t.refreshSkills = () => (t.skillsRequest ||= t.askServer("skills").then((e) => (t.skills = it(e).map((e) => ({
		...e,
		name: (Ze(e.id) || {}).name || e.name || `Skill #${e.id}`
	})).sort((e, t) => e.name.localeCompare(t.name)), t.skillsError = null, t.skills)).catch((e) => (t.skillsError = e && e.message || String(e), t.skills)).finally(() => {
		t.skillsRequest = null;
	}), t.skillsRequest), t.refreshItems = async (e) => {
		let n = [...new Set(e)].filter((e) => e > 0);
		for (let e = 0; e < n.length; e += 16) {
			let r = n.slice(e, e + 16);
			try {
				let e = at(await t.askServer("items " + r.join(" ")));
				for (let n of r) t.itemState.set(n, e.get(n) || {
					count: 0,
					idx: null
				});
				t.itemsError = null;
			} catch (e) {
				t.itemsError = e && e.message || String(e);
				return;
			}
		}
	}, t.itemInfo = (t) => {
		try {
			return e.items && e.items.get && e.items.get(t) || null;
		} catch {
			return null;
		}
	}, t.itemSearch = async (t, n = 40) => {
		try {
			return await Promise.resolve(e.items.search(t, n)) || [];
		} catch {
			return [];
		}
	}, t.itemIcon = (t) => {
		try {
			return Promise.resolve(e.items.icon(t)).then((e) => e || null, () => null);
		} catch {
			return Promise.resolve(null);
		}
	}, t.skillName = (e) => (Ze(e) || {}).name || null;
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	t.lastIconResult = null;
	let a = (e) => {
		if (!e) return null;
		if (typeof e == "string") return e;
		if (typeof Blob < "u" && e instanceof Blob) return URL.createObjectURL(e);
		if (typeof e == "object") {
			let t = e.url || e.src || e.dataUrl || e.dataURL || e.blobUrl || e.objectUrl;
			if (typeof t == "string") return t;
			if (typeof e.toDataURL == "function") return e.toDataURL();
			if (e.data && e.width && e.height && typeof document < "u") {
				let t = document.createElement("canvas");
				return t.width = e.width, t.height = e.height, t.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(e.data), e.width, e.height), 0, 0), t.toDataURL();
			}
		}
		return null;
	}, o = (e) => e == null ? String(e) : typeof e == "string" ? `string(${e.slice(0, 40)}...)` : typeof e == "object" ? `${e.constructor && e.constructor.name || "object"}{${Object.keys(e).slice(0, 10).join(",")}}` : typeof e;
	t.skillIcon = (n) => {
		let s = (Ze(n) || {}).aegisName;
		if (!s || !e.screens || typeof e.screens.image != "function") return Promise.resolve(null);
		if (r.has(n)) return r.get(n);
		if (Date.now() - (i.get(n) || 0) < 15e3) return Promise.resolve(null);
		let c = Promise.resolve(e.screens.image($e(s))).then((e) => {
			t.lastIconResult = `${$e(s)} -> ${o(e)}`;
			let r = a(e);
			return r || i.set(n, Date.now()), r;
		}).catch((e) => (t.lastIconResult = `${$e(s)} -> ERROR ${e && e.message || e}`, i.set(n, Date.now()), null));
		return c.then((e) => {
			e || r.delete(n);
		}), r.set(n, c), c;
	};
	let s = (e) => (t.useLog.push({
		...e,
		at: (/* @__PURE__ */ new Date()).toISOString().slice(11, 23)
	}), t.useLog.length > 8 && t.useLog.shift(), e);
	t.runCommand = (t) => {
		if (!e.server || typeof e.server.command != "function") return s({
			kind: "macro",
			command: t,
			ok: !1,
			why: "api.server.command is missing"
		});
		try {
			let n = e.server.command(t);
			return n && typeof n.catch == "function" && n.catch((e) => s({
				kind: "macro",
				command: t,
				ok: !1,
				why: `rejected: ${e && e.message || e}`
			})), s({
				kind: "macro",
				command: t,
				ok: !0,
				via: "api.server.command"
			});
		} catch (e) {
			return s({
				kind: "macro",
				command: t,
				ok: !1,
				why: `threw: ${e && e.message || e}`
			});
		}
	};
	let c = () => {
		let e = document.querySelector("canvas.ro-scene");
		if (e) return e;
		let t = null;
		for (let e of document.querySelectorAll("canvas")) (!t || e.clientWidth * e.clientHeight > t.clientWidth * t.clientHeight) && (t = e);
		return t;
	}, l = (e, t) => {
		let n = c();
		if (!n) return ", no game canvas to set the level on";
		let r = n.getBoundingClientRect(), i = (e) => n.dispatchEvent(new WheelEvent("wheel", {
			deltaY: e,
			deltaMode: 0,
			clientX: r.left + r.width / 2,
			clientY: r.top + r.height / 2,
			bubbles: !0,
			cancelable: !0
		}));
		for (let t = 0; t < e; t++) i(-100);
		for (let n = t; n < e; n++) i(100);
		return `, wheel set the level to ${t} of ${e}`;
	};
	return t.useViaHotbar = async (t, n, { slot: r, settleMs: i, lower: a }) => {
		let o = e.actions;
		if (!o || typeof o.perform != "function") return {
			ok: !1,
			why: "api.actions.perform is missing"
		};
		let c = [], u = (e) => s({
			kind: t,
			candidateIds: n,
			level: a ? a.level : void 0,
			attempts: c,
			...e
		});
		for (let e of n) try {
			if (await o.perform("shortcut:assign", {
				slot: r,
				kind: t,
				id: e
			}) === !1) {
				c.push(`assign ${t} ${e} refused`);
				continue;
			}
			return await rt(i), await o.perform("shortcut", { index: r }) === !1 ? u({
				ok: !1,
				why: `shortcut ${r} was not dispatched`
			}) : u({
				ok: !0,
				via: `hotbar slot ${r} with ${t} ${e}${a ? l(a.learned, a.level) : ""}`
			});
		} catch (n) {
			c.push(`assign ${t} ${e} threw: ${n && n.message || n}`);
		}
		return u({
			ok: !1,
			why: c.join("; ") || "nothing to assign"
		});
	}, t.describeApi = () => Object.keys(e).sort().map((t) => {
		let n = e[t];
		return typeof n == "function" ? `${t}()` : n && typeof n == "object" ? `${t}{${Object.keys(n).join(",")}}` : `${t}:${typeof n}`;
	}).join("  "), t.describeSnapshot = () => {
		let e = n();
		return Object.keys(e).map((t) => {
			let n = e[t];
			return Array.isArray(n) ? `${t}[${n.length}]` : n && typeof n == "object" ? `${t}{${Object.keys(n).slice(0, 12).join(",")}}` : `${t}:${typeof n}`;
		}).join("  ");
	}, t.pingServer = async () => {
		try {
			let e = String(await t.askServer("ping", 3e3)).trim();
			return {
				alive: e === "pong",
				detail: `replied "${e.slice(0, 40)}"`
			};
		} catch (e) {
			return {
				alive: !1,
				detail: e && e.message || String(e)
			};
		}
	}, t.report = async () => {
		let n = [];
		n.push("api: " + t.describeApi()), n.push("snapshot keys: " + t.describeSnapshot()), n.push(`charKey: ${t.charKey()}   api.server.command (macros): ${e.server && typeof e.server.command == "function" ? "yes" : "NO"}`), n.push(`skill data (skill-data.js): ${et()} skills`), n.push(`api.screens.image: ${e.screens && typeof e.screens.image == "function" ? "yes" : "NO"}   last icon result: ${t.lastIconResult || "none yet"}`);
		let r = await t.pingServer();
		r.alive ? n.push("server script: ANSWERING (ping ok)") : (n.push(`server script: NOT ANSWERING (${r.detail})`), n.push("  -> the script is not loaded, or @radialmenu is not bound. Look in the server log for \"radial-menu: loaded\"", "     and for script errors. Make sure only one script named RadialMenu exists, then restart the SERVER.", "     Without it there is no skill list, no item counts and no inventory indexes."));
		for (let e of ["skills", "items 501 502"]) try {
			let r = await t.askServer(e, 3e3);
			n.push(`reply to "${e}": ${String(r).slice(0, 200)}`);
		} catch (t) {
			n.push(`reply to "${e}": FAILED (${t && t.message || t})`);
		}
		if (n.push(`skills known: ${t.skills ? t.skills.length : "never answered"}  error: ${t.skillsError || "none"}`), n.push(`item state: ${JSON.stringify([...t.itemState])}  error: ${t.itemsError || "none"}`), n.push(`last use: ${t.lastUse ? JSON.stringify(t.lastUse) : "none yet"}`), t.skills) {
			let e = t.skills.filter((e) => !Ze(e.id)).map((e) => e.id);
			n.push(`learned skills missing from skill-data.js (${e.length}): ${e.join(",") || "none"}`);
		}
		return n.push("recent uses (oldest first):", ...t.useLog.map((e) => "  " + JSON.stringify(e))), n.join("\n");
	}, t;
}, st = Math.PI / 180, ct = (e, t, n = -90) => n + 360 / t * e, lt = (e, t = 1) => {
	let n = 54 * t, r = 12 * t, i = 76 * t, a = 88 * t, o = e > 0 ? e * (n + r) / (2 * Math.PI) : 0, s = Math.max(a, o);
	return {
		slot: n,
		mid: s,
		inner: s - i / 2,
		outer: s + i / 2,
		size: Math.ceil((s + i / 2 + 12 * t) * 2)
	};
}, ut = (e, t, n, r = 0, i = -90) => {
	if (n <= 0 || Math.hypot(e, t) < r) return -1;
	let a = Math.atan2(t, e) / st, o = 360 / n, s = (a - i + o / 2) % 360;
	return s < 0 && (s += 360), Math.floor(s / o) % n;
}, dt = (e, t, n) => Math.max(0, ut(e, t, n + 1, 0)), ft = (e, t, n, r, i = 0) => {
	let a = (e) => i > 0 ? Math.asin(Math.min(1, i / 2 / e)) / st : 0, o = a(e), s = a(t), c = (e, t) => [e * Math.cos(t * st), e * Math.sin(t * st)];
	return {
		outerStart: c(t, n + s),
		outerEnd: c(t, r - s),
		innerEnd: c(e, r - o),
		innerStart: c(e, n + o),
		outerSpan: r - n - 2 * s,
		innerSpan: r - n - 2 * o
	};
}, pt = (e, t, n, r, i = 0) => {
	let a = ft(e, t, n, r, i), o = (e) => +e.toFixed(2), s = +(a.outerSpan > 180), c = +(a.innerSpan > 180);
	return `M${o(a.outerStart[0])} ${o(a.outerStart[1])} A${o(t)} ${o(t)} 0 ${s} 1 ${o(a.outerEnd[0])} ${o(a.outerEnd[1])} L${o(a.innerEnd[0])} ${o(a.innerEnd[1])} A${o(e)} ${o(e)} 0 ${c} 0 ${o(a.innerStart[0])} ${o(a.innerStart[1])} Z`;
}, mt = (e, t, n, r, i, a = 6) => {
	let o = n + a;
	return {
		x: Math.min(Math.max(e, o), Math.max(o, r - o)),
		y: Math.min(Math.max(t, o), Math.max(o, i - o))
	};
}, ht = (e, t, n) => {
	let r = e.slice();
	return [r[t], r[n]] = [r[n], r[t]], r;
}, gt = (e, t, n) => {
	let r = e.slice();
	return r.splice(Math.max(0, Math.min(r.length, t)), 0, n), r;
}, _t = "radial-menu", vt = "0.5.0", yt = {
	kind: "key",
	code: "Backquote",
	key: "`",
	ctrl: !1,
	alt: !1,
	shift: !1
}, bt = {
	1: "Middle mouse",
	3: "Mouse back",
	4: "Mouse forward"
}, xt = {
	dark: "Dark",
	light: "Light",
	"ornate-dark": "Ornate dark",
	"ornate-light": "Ornate light"
}, St = (e) => e === "light" || e === "ornate-light" ? "light" : "dark", Ct = (e) => String(e).startsWith("ornate-") ? "ornate" : "classic", K = {
	mode: "release",
	size: 100,
	deadZone: 28,
	driftDistance: 90,
	timeoutMs: 0,
	showLabels: !0,
	theme: "dark",
	scratchSlot: 35,
	settleMs: 60,
	launcher: {
		right: 145,
		top: 118
	}
}, q = (e, t, n, r) => (e = Number(e), Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r), wt = (e) => {
	let t = e && typeof e == "object" ? e : {}, n = t.launcher && typeof t.launcher == "object" ? t.launcher : {};
	return {
		mode: t.mode === "drift" ? "drift" : "release",
		size: q(t.size, 60, 150, K.size),
		deadZone: q(t.deadZone, 10, 80, K.deadZone),
		driftDistance: q(t.driftDistance, 40, 250, K.driftDistance),
		timeoutMs: q(t.timeoutMs, 0, 1e4, 0),
		showLabels: t.showLabels !== !1,
		theme: Object.hasOwn(xt, t.theme) ? t.theme : K.theme,
		scratchSlot: Math.round(q(t.scratchSlot, 0, 35, K.scratchSlot)),
		settleMs: Math.round(q(t.settleMs, 0, 1e3, K.settleMs)),
		launcher: {
			right: q(n.right, 0, 4e3, K.launcher.right),
			top: q(n.top, 0, 4e3, K.launcher.top)
		}
	};
}, Tt = (e) => {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		if (!r || r.type !== "skill" && r.type !== "item" && r.type !== "macro") continue;
		let e = Number(r.id), i = r.type + ":" + e;
		if (!(!Number.isInteger(e) || e <= 0 || t.has(i)) && (t.add(i), n.push({
			type: r.type,
			id: e,
			name: typeof r.name == "string" ? r.name.slice(0, 40) : void 0,
			level: r.type === "skill" && Number.isInteger(r.level) && r.level > 0 ? r.level : void 0,
			castLevel: r.type === "skill" && Number.isInteger(r.castLevel) && r.castLevel > 0 ? r.castLevel : void 0
		}), n.length >= 16)) break;
	}
	return n;
}, Et = (e) => {
	if (!e || typeof e != "object") return null;
	let t = {
		ctrl: !!e.ctrl,
		alt: !!e.alt,
		shift: !!e.shift
	};
	if (e.kind === "mouse") {
		let n = Number(e.button);
		return bt[n] ? {
			kind: "mouse",
			button: n,
			...t
		} : null;
	}
	return typeof e.code != "string" || !e.code ? null : {
		kind: "key",
		code: e.code,
		key: String(e.key ?? e.code),
		...t
	};
}, Dt = (e, t) => !t || (t.kind === "mouse" ? e.button !== t.button : e.code !== t.code) ? !1 : !!e.ctrlKey === t.ctrl && !!e.altKey === t.alt && !!e.shiftKey === t.shift && !e.metaKey, Ot = (e, t) => !!e && !!t && e.kind === t.kind && (e.kind === "mouse" ? e.button === t.button : e.code === t.code) && e.ctrl === t.ctrl && e.alt === t.alt && e.shift === t.shift, kt = (e) => {
	if (!e) return "Not set";
	let t;
	if (e.kind === "mouse") t = bt[e.button];
	else {
		let n = e.key && e.key.length === 1 ? e.key.toUpperCase() : e.key || e.code;
		t = n === " " ? "Space" : n;
	}
	return [
		e.ctrl && "Ctrl",
		e.alt && "Alt",
		e.shift && "Shift",
		t
	].filter(Boolean).join("+");
}, At = (e) => {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) {
		if (!n || typeof n != "object") continue;
		let e = Number(n.id);
		if (!Number.isInteger(e) || e <= 0 || t.some((t) => t.id === e)) continue;
		let r = Et(n.trigger);
		t.some((e) => Ot(e.trigger, r)) && (r = null);
		let i = (typeof n.name == "string" ? n.name.trim().slice(0, 20) : "") || `Wheel ${t.length + 1}`;
		if (t.push({
			id: e,
			name: i,
			trigger: r,
			slots: Tt(n.slots)
		}), t.length >= 8) break;
	}
	return t;
}, jt = (e) => {
	for (let t = e.length + 1;; t++) {
		let n = `Wheel ${t}`;
		if (!e.some((e) => e.name === n)) return n;
	}
}, Mt = (e) => typeof e == "string" && e.length <= 100 && /^[@#]\S/.test(e), Nt = (e) => {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		if (!r || typeof r != "object") continue;
		let e = Number(r.id), i = typeof r.name == "string" ? r.name.trim().slice(0, 24) : "", a = typeof r.command == "string" ? r.command.trim() : "";
		if (!Number.isInteger(e) || e <= 0 || t.has(e) || !i || !Mt(a)) continue;
		t.add(e);
		let o = r.icon, s = o && (o.type === "skill" || o.type === "item") && Number.isInteger(o.id) && o.id > 0;
		if (n.push({
			id: e,
			name: i,
			command: a,
			icon: s ? {
				type: o.type,
				id: o.id
			} : null
		}), n.length >= 50) break;
	}
	return n;
}, Pt = (e) => e.reduce((e, t) => Math.max(e, t.id), 0) + 1, Ft = (e) => {
	let t = !!(e && e.preferences && typeof e.preferences.get == "function"), n = "radial-menu:v3:";
	return {
		backend: t ? "api.preferences" : "localStorage",
		get(r, i) {
			try {
				if (t) {
					let t = e.preferences.get(r, i);
					return t === void 0 ? i : t;
				}
				let a = localStorage.getItem(n + r);
				return a ? JSON.parse(a) : i;
			} catch {
				return i;
			}
		},
		set(r, i) {
			try {
				return t ? e.preferences.set(r, i) !== !1 : (localStorage.setItem(n + r, JSON.stringify(i)), !0);
			} catch {
				return !1;
			}
		}
	};
}, It = (e, t = () => null) => {
	let n = Ft(e), r = n.get("settings", null), i = Et(r && r.hotkey);
	i && n.set("legacyHotkey", i);
	let a = Et(n.get("legacyHotkey", null)) || yt, o = wt(r), s = Nt(n.get("macros", [])), c = [], l = null, u = null, d = /* @__PURE__ */ new Set(), f = (e) => d.forEach((t) => {
		try {
			t(e);
		} catch (e) {
			console.warn("[radial-menu] subscriber failed", e);
		}
	}), p = (e) => {
		let t = At(n.get("wheels:" + e, null));
		if (t.length) return t;
		let r = At([{
			id: 1,
			name: "Wheel 1",
			trigger: a,
			slots: n.get("loadout:" + e, [])
		}]);
		return n.set("wheels:" + e, r), r;
	}, m = () => c.find((e) => e.id === u) || c[0], h = (e) => {
		c = At(e), c.some((e) => e.id === u) || (u = c[0] ? c[0].id : null), n.set("wheels:" + l, c), f("wheels");
	}, g = (e, t) => {
		_.ensureWheels(), h(c.map((n) => n.id === e ? {
			...n,
			...t(n)
		} : n));
	}, _ = {
		backend: n.backend,
		get settings() {
			return o;
		},
		get wheels() {
			return c;
		},
		get wheelsKey() {
			return l;
		},
		get editingId() {
			let e = m();
			return e ? e.id : null;
		},
		get editingWheel() {
			return m();
		},
		get loadout() {
			let e = m();
			return e ? e.slots : [];
		},
		get macros() {
			return s;
		},
		onChange(e) {
			return d.add(e), () => d.delete(e);
		},
		patchSettings(e) {
			o = wt({
				...o,
				...e
			}), n.set("settings", o), f("settings");
		},
		resetSettings() {
			o = wt({
				...K,
				launcher: o.launcher
			}), n.set("settings", o), f("settings");
		},
		setLauncher(e) {
			o = wt({
				...o,
				launcher: e
			}), n.set("settings", o);
		},
		setMacros(e) {
			s = Nt(e), n.set("macros", s), f("macros");
		},
		ensureWheels() {
			let e = t() || "unassigned";
			return e !== l && (l = e, c = p(e), u = c[0] ? c[0].id : null, f("wheels")), c;
		},
		selectWheel(e) {
			e !== u && c.some((t) => t.id === e) && (u = e, f("wheels"));
		},
		addWheel() {
			if (_.ensureWheels(), c.length >= 8) return "full";
			let e = c.reduce((e, t) => Math.max(e, t.id), 0) + 1;
			return u = e, h([...c, {
				id: e,
				name: jt(c),
				trigger: null,
				slots: []
			}]), null;
		},
		removeWheel(e) {
			if (_.ensureWheels(), c.length <= 1) return;
			let t = c.findIndex((t) => t.id === e);
			if (t < 0) return;
			let n = c.filter((t) => t.id !== e);
			u === e && (u = n[Math.max(0, t - 1)].id), h(n);
		},
		renameWheel(e, t) {
			let n = String(t || "").trim().slice(0, 20);
			n && g(e, () => ({ name: n }));
		},
		setWheelTrigger(e, t) {
			_.ensureWheels();
			let n = Et(t), r = c.find((t) => t.id !== e && Ot(t.trigger, n));
			return r ? { takenBy: r.name } : (g(e, () => ({ trigger: n })), null);
		},
		wheelFor(e) {
			return _.ensureWheels().find((t) => Dt(e, t.trigger));
		},
		removeMacroEverywhere(e) {
			_.ensureWheels(), h(c.map((t) => ({
				...t,
				slots: t.slots.filter((t) => t.type !== "macro" || t.id !== e)
			})));
		},
		setLoadout(e) {
			_.ensureWheels();
			let t = m();
			t && g(t.id, () => ({ slots: Tt(e) }));
		},
		addToLoadout(e, t) {
			_.ensureWheels();
			let n = _.loadout;
			if (n.length >= 16) return "full";
			if (n.some((t) => t.type === e.type && t.id === e.id)) return "duplicate";
			let { type: r, id: i, name: a, level: o } = e;
			return _.setLoadout(gt(n, t ?? n.length, {
				type: r,
				id: i,
				name: a,
				level: o
			})), null;
		},
		setSlotCastLevel(e, t) {
			let n = _.loadout[e];
			if (!n || n.type !== "skill") return;
			let r = _.loadout.slice();
			r[e] = {
				...n,
				castLevel: t ?? void 0
			}, _.setLoadout(r);
		},
		removeFromLoadout(e) {
			_.setLoadout(_.loadout.filter((t, n) => n !== e));
		},
		swapInLoadout(e, t) {
			let n = _.loadout.length;
			e === t || e < 0 || t < 0 || e >= n || t >= n || _.setLoadout(ht(_.loadout, e, t));
		}
	};
	return _;
}, Lt = (e) => {
	let t = ot(e), n = It(e, t.charKey), r = [], i = (e) => {
		typeof e == "function" && r.push(e);
	}, a = G([]), o = 1, s = /* @__PURE__ */ new Set(), c = (e, t = !1, n = 1800) => {
		let r = o++;
		a.update((n) => [...n, {
			id: r,
			message: e,
			isError: t
		}]);
		let i = setTimeout(() => {
			s.delete(i), a.update((e) => e.filter((e) => e.id !== r));
		}, n);
		s.add(i);
	};
	i(() => s.forEach(clearTimeout));
	let l = () => {
		try {
			return e.input && e.input.suspend ? e.input.suspend() : () => {};
		} catch {
			return () => {};
		}
	}, u = null, d = {
		acquire: () => {
			u ||= l();
		},
		release: () => {
			u && u(), u = null;
		}
	};
	i(d.release);
	let f = () => new Map((t.skills || []).map((e) => [e.id, e])), p = (e) => e.name && !/^(Skill|Item) #\d+$/.test(e.name) ? e.name : null, m = (e) => n.macros.find((t) => t.id === e), h = (e) => {
		if (e.type !== "skill" || !e.castLevel || !Qe(e.id)) return null;
		let t = f().get(e.id);
		return t && e.castLevel >= t.level ? null : e.castLevel;
	}, g = (e) => {
		if (e.type === "macro") {
			let t = m(e.id);
			return {
				name: t ? t.name : e.name || "Missing macro",
				sub: t ? t.command : "deleted",
				known: !!t
			};
		}
		if (e.type === "item") {
			let n = t.itemState.get(e.id), r = t.itemInfo(e.id);
			return {
				name: r && r.name || p(e) || `Item #${e.id}`,
				sub: n ? `x${n.count}` : "",
				count: n ? n.count : null,
				known: !n || n.count > 0
			};
		}
		let n = f().get(e.id), r = h(e);
		return {
			name: n && n.name || t.skillName(e.id) || p(e) || `Skill #${e.id}`,
			sub: r ? `Lv ${r}${n ? `/${n.level}` : ""}` : n ? `Lv ${n.level}` : e.level ? `Lv ${e.level}` : "",
			known: !t.skills || !!n
		};
	}, _ = (e) => {
		if (e.type !== "macro") return {
			type: e.type,
			id: e.id
		};
		let t = m(e.id);
		return t && t.icon || null;
	}, v = (e) => e ? e.type === "item" ? t.itemIcon(e.id) : t.skillIcon(e.id) : Promise.resolve(null), y = (e = n.wheels.flatMap((e) => e.slots)) => e.filter((e) => e.type === "item").map((e) => e.id), b = (e) => Promise.all([t.refreshSkills(), t.refreshItems(y(e))]), x = G(t.charKey() != null), S = G(!1), C = G({ open: !1 }), w = null, T = () => x.get() && C.set({ open: !0 }), E = () => C.get().open && C.set({ open: !1 }), D = () => {
		C.get().open && (!w || w.isOpen()) ? E() : T();
	}, O = G({ open: !1 }), k = null, A = () => x.get() && O.set({ open: !0 }), j = () => O.get().open && O.set({ open: !1 }), ee = G(null);
	i(x.subscribe((e) => {
		e || (ee.set(null), d.release(), E(), j());
	}));
	let M = G(null), N = async () => (n.ensureWheels(), [
		`Radial Menu ${vt}`,
		`window: ${w ? w.kind : "not built"}   options window: ${k ? k.kind : "not built"}   storage: ${n.backend}`,
		`settings: ${JSON.stringify(n.settings)}`,
		`wheels (${n.wheelsKey}):`,
		...n.wheels.map((e) => `  ${e.id} "${e.name}" on ${kt(e.trigger)}: ${JSON.stringify(e.slots)}`),
		await t.report()
	].join("\n")), P = null;
	try {
		i(e.on("map:enter", () => {
			S.set(!1), x.set(!0), n.ensureWheels(), b();
		})), i(e.on("exit", () => {
			S.set(!1), x.set(!1);
		})), i(e.on("map:leave", ({ reason: e } = {}) => {
			e === "disconnected" ? (S.set(!1), x.set(!1)) : S.set(!0);
		})), i(e.on("item:use", () => {
			clearTimeout(P), P = setTimeout(() => t.refreshItems(y()), 900);
		})), i(e.on("server:event", ({ command: e, text: t } = {}) => {
			e === "radialmenu" && t === "open" && T();
		}));
	} catch (e) {
		console.warn(`[${_t}] event hookup failed`, e);
	}
	return i(() => clearTimeout(P)), {
		api: e,
		bridge: t,
		store: n,
		toast: c,
		toasts: a,
		suspendInput: l,
		typing: d,
		skillById: f,
		lowerCastLevel: h,
		describeSlot: g,
		slotIcon: _,
		iconUrlFor: v,
		refreshData: b,
		settingsOpen: C,
		inGame: x,
		loading: S,
		openSettings: T,
		closeSettings: E,
		toggleSettings: D,
		setSettingsWindow: (e) => {
			w = e;
		},
		optionsOpen: O,
		openOptions: A,
		closeOptions: j,
		setOptionsWindow: (e) => {
			k = e;
		},
		capture: ee,
		ghost: M,
		report: N,
		radial: null,
		dispose: () => {
			for (; r.length;) try {
				r.pop()();
			} catch {}
		}
	};
}, Rt = (e, t) => {
	let { bridge: n, store: r } = e;
	return window.__RADIAL = {
		version: vt,
		bridge: n,
		store: r,
		get radial() {
			return e.radial;
		},
		probe: e.report,
		open: e.openSettings,
		dispose: t,
		get settings() {
			return r.settings;
		},
		get wheels() {
			return r.wheels;
		}
	}, () => {
		window.__RADIAL && window.__RADIAL.dispose === t && delete window.__RADIAL;
	};
}, J = (...e) => e.filter(Boolean).join(" "), zt = Symbol.for("pv"), Bt = 0;
Array.isArray;
function Y(e, n, r, i, a, o) {
	n ||= {};
	var s, c, l = n;
	if ("ref" in l && typeof e != "function") for (c in l = {}, n) c == "ref" ? s = n[c] : l[c] = n[c];
	var u = {
		type: e,
		props: l,
		key: r,
		ref: s,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: zt,
		__v: --Bt,
		__i: -1,
		__u: 0
	};
	return (a || o) && (u.__source = a, u.__self = o), t.vnode && t.vnode(u), u;
}
// src/components/Themed.jsx
var Vt = ({ children: e }) => {
	let { store: t } = W(), [n, r] = V(t.settings.theme);
	return H(() => t.onChange((e) => e === "settings" && r(t.settings.theme)), [t]), /* @__PURE__ */ Y("div", {
		class: "contents",
		"data-theme": St(n),
		children: e
	});
}, Ht = (e) => {
	if (!e) return null;
	if (e.nodeType === 1) return e;
	for (let t of [
		"body",
		"content",
		"contentEl",
		"element",
		"el",
		"root",
		"container"
	]) if (e[t] && e[t].nodeType === 1) return e[t];
	return null;
}, Ut = (e, { id: t, title: n, width: r, height: i }) => {
	let a = null;
	try {
		e.ui && typeof e.ui.window == "function" && (a = e.ui.window({
			id: t,
			title: n,
			width: r,
			height: i,
			resizable: !0
		}));
	} catch (e) {
		console.warn(`[radial-menu] api.ui.window failed for ${t}, using the built-in box`, e);
	}
	let o = Ht(a);
	if (!a || !o) return null;
	let s = document.createElement("div");
	s.style.cssText = "display:flex;flex-direction:column;min-height:100%;";
	let c = s.attachShadow({ mode: "open" }), l = document.createElement("style");
	l.textContent = fe;
	let u = document.createElement("div");
	u.style.cssText = "flex:1;display:flex;flex-direction:column;", c.append(l, u), o.append(s);
	let d = (...e) => {
		let t = e.map((e) => a[e]).find((e) => typeof e == "function");
		return t ? t.bind(a) : null;
	}, f = !1, p = d("show", "open"), m = d("hide", "close"), h = d("isOpen", "isVisible"), g = d("onClose");
	return {
		kind: "api.ui.window",
		mount: u,
		show: () => {
			f = !0, p && p();
		},
		hide: () => {
			f = !1, m && m();
		},
		isOpen: () => h ? !!h() : f,
		onClose: (e) => {
			g && g(() => {
				f = !1, e();
			});
		},
		destroy: () => s.remove()
	};
}, Wt = ({ title: e, width: t, open: n, onClose: r, children: i }) => {
	let a = qe();
	return /* @__PURE__ */ Y("div", {
		class: J("pointer-events-auto fixed top-1/2 left-1/2 max-h-[92vh] max-w-[96vw] -translate-1/2 flex-col overflow-auto rounded-lg border border-edge bg-panel text-ink", n ? "flex" : "hidden"),
		style: { width: `${t}px` },
		...a,
		children: [/* @__PURE__ */ Y("div", {
			class: "flex items-center justify-between bg-titlebar px-3 py-2 font-semibold",
			children: [e, /* @__PURE__ */ Y("button", {
				class: "border-0 bg-transparent p-0 text-lg leading-none hover:bg-transparent",
				title: "Close",
				onClick: r,
				children: "×"
			})]
		}), i]
	});
}, Gt = ({ id: e, title: t, width: n, height: r, request: i, onClose: a, onReady: o, children: s }) => {
	let { api: c } = W(), [l, u] = V(void 0), d = U({
		request: i,
		onClose: a
	});
	return d.current = {
		request: i,
		onClose: a
	}, H(() => {
		i.open && l === void 0 && u(Ut(c, {
			id: e,
			title: t,
			width: n,
			height: r
		}));
	}, [i]), H(() => {
		if (l !== void 0) return l ? (l.onClose(() => d.current.onClose()), o && o(l), () => {
			o && o(null), l.hide(), l.destroy();
		}) : (o && o({
			kind: "built-in box",
			isOpen: () => d.current.request.open
		}), () => o && o(null));
	}, [l]), H(() => {
		l && (i.open ? l.show() : l.hide());
	}, [i, l]), l === void 0 ? null : l ? ce(/* @__PURE__ */ Y(Vt, { children: s }), l.mount) : /* @__PURE__ */ Y(Wt, {
		title: t,
		width: n,
		open: i.open,
		onClose: a,
		children: s
	});
}, Kt = oe(null), qt = () => ke(Kt), Jt = (e, t) => {
	let n = e ? e.getBoundingClientRect() : null;
	return n ? {
		inside: t.clientX >= n.left && t.clientX <= n.right && t.clientY >= n.top && t.clientY <= n.bottom,
		dx: t.clientX - (n.left + n.width / 2),
		dy: t.clientY - (n.top + n.height / 2)
	} : {
		inside: !1,
		dx: 0,
		dy: 0
	};
}, Yt = ({ onItemsChanged: e, children: t }) => {
	let { bridge: n, store: r, toast: i, suspendInput: a, ghost: o } = W(), s = U(null), c = Ue(), l = (t, a) => {
		let o = r.addToLoadout(t, a);
		if (o === "full") return i("The wheel holds 16 slots at most", !0);
		if (o === "duplicate") return i("Already on the wheel");
		t.type === "item" && n.refreshItems([t.id]).then(e);
	}, u = (e, t, { onClick: n, onDrop: r }) => {
		if (e.button !== 0) return;
		let i = a();
		c(e, {
			threshold: 6,
			onMove: (e) => o.set({
				label: t,
				x: e.clientX,
				y: e.clientY
			}),
			onClick: n,
			onDrop: r,
			onEnd: () => {
				o.set(null), i();
			}
		});
	};
	return /* @__PURE__ */ Y(Kt.Provider, {
		value: {
			stage: s,
			pressToAdd: (e, t) => (n) => u(n, t, {
				onClick: () => l(e),
				onDrop: (t) => {
					let n = Jt(s.current, t);
					n.inside && l(e, dt(n.dx, n.dy, r.loadout.length));
				}
			}),
			pressToMove: (e, t) => (n) => u(n, t, { onDrop: (t) => {
				let n = Jt(s.current, t);
				if (!n.inside) return r.removeFromLoadout(e);
				let i = ut(n.dx, n.dy, r.loadout.length, 0);
				i >= 0 && r.swapInLoadout(e, i);
			} })
		},
		children: t
	});
}, Xt = ({ title: e, children: t }) => /* @__PURE__ */ Y("section", {
	class: "min-w-0",
	children: [/* @__PURE__ */ Y("h3", {
		class: "mb-2 text-[13px] font-semibold text-label",
		children: e
	}), t]
}), X = ({ label: e, title: t, class: n, children: r }) => /* @__PURE__ */ Y("div", {
	class: J("my-2 flex min-w-0 items-center gap-2", n),
	title: t,
	children: [e ? /* @__PURE__ */ Y("label", {
		class: "w-27 flex-none text-label",
		children: e
	}) : null, r]
}), Z = ({ bad: e = !1, class: t, children: n }) => /* @__PURE__ */ Y("div", {
	class: J("text-[11px] leading-snug", e ? "text-bad" : "text-muted", t),
	children: n
}), Zt = ({ children: e }) => /* @__PURE__ */ Y(Z, {
	class: "p-2",
	children: e
}), Qt = ({ used: e = !1, children: t, ...n }) => /* @__PURE__ */ Y("div", {
	class: J("flex cursor-pointer items-center gap-2 px-2 py-1 select-none hover:bg-hover", e && "opacity-45"),
	...n,
	children: t
}), $t = ({ children: e }) => /* @__PURE__ */ Y("span", {
	class: "ml-auto flex-none text-[11px] text-muted",
	children: e
}), en = "overflow-auto rounded border border-line bg-field", tn = ({ tabs: e, value: t, onChange: n, class: r, children: i }) => /* @__PURE__ */ Y("div", {
	class: J("flex gap-1 *:flex-1", r),
	children: [e.map((e) => /* @__PURE__ */ Y("button", {
		class: J(t === e.id && "bg-selected"),
		onClick: () => n(e.id),
		children: e.label
	}, e.id)), i]
}), nn = ({ value: e, onValue: t, onEnter: n, onCommit: r, onBlur: i, ...a }) => {
	let { typing: o } = W(), s = U(!1);
	return H(() => () => {
		s.current && o.release();
	}, []), /* @__PURE__ */ Y("input", {
		type: "text",
		...a,
		value: e,
		onInput: t ? (e) => t(e.currentTarget.value) : void 0,
		onChange: r ? (e) => r(e.currentTarget.value) : void 0,
		onKeyDown: n ? (e) => e.key === "Enter" && n() : void 0,
		onFocus: () => {
			s.current = !0, o.acquire();
		},
		onBlur: (e) => {
			s.current = !1, o.release(), i && i(e);
		}
	});
}, Q = ({ search: e, note: t, bad: n = !1, children: r }) => /* @__PURE__ */ Y(x, { children: [
	e ? /* @__PURE__ */ Y(nn, {
		type: "search",
		class: "mb-1.5 w-full",
		value: e.value,
		onValue: e.onValue,
		placeholder: e.placeholder
	}) : null,
	/* @__PURE__ */ Y("div", {
		class: J("h-62.5", en),
		children: r
	}),
	/* @__PURE__ */ Y(Z, {
		bad: n,
		class: "mt-1.5",
		children: t
	})
] }), rn = (e) => (String(e).replace(/[^A-Za-z0-9 ]/g, "").trim().slice(0, 2) || "?").toUpperCase(), an = (e, t) => `hsl(${(({
	item: 160,
	macro: 280
}[e] ?? 0) + t * 47) % 360} 42% 40%)`, on = (e) => {
	let { iconUrlFor: t } = W(), [n, r] = V(null), i = e ? e.type : null, a = e ? e.id : null;
	return H(() => {
		let e = !0;
		return r(null), t(i ? {
			type: i,
			id: a
		} : null).then((t) => e && r(t || null)).catch(() => {}), () => {
			e = !1;
		};
	}, [i, a]), n;
}, sn = ({ type: e, id: t, name: n, icon: r, plain: i = !1, class: a, style: o }) => {
	let s = on(r), c = !!s && (i || r.type === "skill");
	return /* @__PURE__ */ Y("div", {
		class: J("grid flex-none place-items-center bg-center bg-no-repeat font-bold text-white", c ? "border-transparent! bg-contain" : "rounded-full bg-cover", a),
		style: {
			backgroundColor: c ? "" : an(e, t || 0),
			backgroundImage: s ? `url("${s}")` : "",
			...o
		},
		children: s ? null : rn(n || "?")
	});
}, cn = ({ type: e, id: t, name: n, sub: r, level: i }) => {
	let { store: a } = W(), { pressToAdd: o } = qt();
	return /* @__PURE__ */ Y(Qt, {
		used: a.loadout.some((n) => n.type === e && n.id === t),
		onMouseDown: o({
			type: e,
			id: t,
			name: n,
			level: i
		}, n),
		children: [
			/* @__PURE__ */ Y(sn, {
				class: "size-6 text-[10px]",
				type: e,
				id: t,
				name: n,
				icon: {
					type: e,
					id: t
				}
			}),
			/* @__PURE__ */ Y("span", {
				class: "truncate",
				children: n
			}),
			/* @__PURE__ */ Y($t, { children: r })
		]
	});
}, ln = () => {
	let { bridge: e } = W(), [t, n] = V(""), r = {
		value: t,
		onValue: n,
		placeholder: "Search learned skills"
	};
	if (!e.skills) return /* @__PURE__ */ Y(Q, {
		search: r,
		note: e.skillsError ? "The server script isn't answering, so there is no skill list. Open Options… > Diagnostics > Run check for what to look at." : "Asking the server for your skills…",
		bad: !0
	});
	let i = e.skills.filter((e) => Ze(e.id)), a = t.trim().toLowerCase(), o = i.filter((e) => !a || e.name.toLowerCase().includes(a)), s = e.skills.length - i.length;
	return /* @__PURE__ */ Y(Q, {
		search: r,
		note: "Click to add, or drag onto the wheel." + (s ? ` ${s} learned skill${s === 1 ? " is" : "s are"} hidden: passives, or not in skill-data.js.` : ""),
		children: o.length ? o.map((e) => /* @__PURE__ */ Y(cn, {
			type: "skill",
			id: e.id,
			name: e.name,
			sub: `Lv ${e.level}`,
			level: e.level
		}, e.id)) : /* @__PURE__ */ Y(Zt, { children: "No matching skills." })
	});
}, un = () => {
	let { bridge: e } = W(), [t, n] = V(""), r = t.trim().toLowerCase(), i = Ge(r), a = {
		value: t,
		onValue: n,
		placeholder: "Search items by name or ID"
	};
	if (!We(r)) return /* @__PURE__ */ Y(Q, {
		search: a,
		note: "",
		children: /* @__PURE__ */ Y(Zt, { children: "Type at least 2 letters, or an item ID." })
	});
	let o = "Items use the inventory, so the wheel greys out ones you have none of.";
	if (!i) return /* @__PURE__ */ Y(Q, {
		search: a,
		note: o
	});
	let s = i.slice();
	return /^\d+$/.test(r) && !s.some((e) => e.id === +r) && s.unshift({
		id: +r,
		name: (e.itemInfo(+r) || {}).name || `Item #${r}`
	}), /* @__PURE__ */ Y(Q, {
		search: a,
		note: o,
		children: s.length ? s.map((e) => /* @__PURE__ */ Y(cn, {
			type: "item",
			id: e.id,
			name: e.name,
			sub: `#${e.id}`
		}, e.id)) : /* @__PURE__ */ Y(Zt, { children: "No matches. If you know the item ID, type it." })
	});
}, dn = [{
	id: "skills",
	label: "Skills"
}, {
	id: "items",
	label: "Items"
}], fn = 80, pn = ({ type: e, id: t, name: n, onPick: r }) => /* @__PURE__ */ Y(Qt, {
	onClick: () => r({
		type: e,
		id: t
	}),
	children: [/* @__PURE__ */ Y(sn, {
		class: "size-6 text-[10px]",
		type: e,
		id: t,
		name: n,
		icon: {
			type: e,
			id: t
		}
	}), /* @__PURE__ */ Y("span", {
		class: "truncate",
		children: n
	})]
}), mn = ({ query: e, onPick: t }) => {
	let n = Oe(tt, []).filter((t) => !e || t.name.toLowerCase().includes(e)).slice(0, fn);
	return n.length ? n.map((e) => /* @__PURE__ */ Y(pn, {
		type: "skill",
		id: e.id,
		name: e.name,
		onPick: t
	}, e.id)) : /* @__PURE__ */ Y(Zt, { children: "No matching skills." });
}, hn = ({ query: e, onPick: t }) => {
	let n = Ge(e);
	return We(e) ? n ? n.length ? n.map((e) => /* @__PURE__ */ Y(pn, {
		type: "item",
		id: e.id,
		name: e.name,
		onPick: t
	}, e.id)) : /* @__PURE__ */ Y(Zt, { children: "No matching items." }) : null : /* @__PURE__ */ Y(Zt, { children: "Type at least 2 letters, or an item ID." });
}, gn = ({ onPick: e, onBack: t }) => {
	let [n, r] = V("skills"), [i, a] = V(""), o = i.trim().toLowerCase();
	return /* @__PURE__ */ Y(Q, {
		note: "Pick the picture this macro shows on the wheel.",
		children: [
			/* @__PURE__ */ Y(tn, {
				class: "p-1.5",
				tabs: dn,
				value: n,
				onChange: (e) => {
					r(e), a("");
				},
				children: /* @__PURE__ */ Y("button", {
					onClick: t,
					children: "Back"
				})
			}),
			/* @__PURE__ */ Y("div", {
				class: "px-1.5 pb-1.5",
				children: /* @__PURE__ */ Y(nn, {
					type: "search",
					class: "w-full",
					placeholder: n === "skills" ? "Search all skills" : "Search items (2+ letters)",
					value: i,
					onValue: a
				})
			}),
			/* @__PURE__ */ Y(n === "skills" ? mn : hn, {
				query: o,
				onPick: e
			}, n)
		]
	});
}, _n = ({ label: e, children: t }) => /* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("label", {
	class: "mb-0.5 block text-[11px] text-label",
	children: e
}), t] }), vn = ({ onDelete: e }) => {
	let [t, n] = V(!1);
	return /* @__PURE__ */ Y("button", {
		onClick: () => t ? e() : n(!0),
		children: t ? "Click again to delete" : "Delete"
	});
}, yn = ({ draft: e, onChange: t, onChooseIcon: n, onDone: r }) => {
	let { store: i } = W(), [a, o] = V(""), s = () => {
		let t = e.name.trim(), n = e.command.trim();
		if (!t) return o("Give the macro a name.");
		if (!Mt(n)) return o("The command must start with @ or # (like @autoloot) and be at most 100 characters.");
		let a = i.macros, s = e.id == null;
		if (s && a.length >= 50) return o("You can keep 50 macros at most.");
		let c = {
			id: s ? Pt(a) : e.id,
			name: t,
			command: n,
			icon: e.icon
		};
		r(), i.setMacros(s ? [...a, c] : a.map((e) => e.id === c.id ? c : e));
	};
	return /* @__PURE__ */ Y(Q, {
		note: "",
		children: /* @__PURE__ */ Y("div", {
			class: "flex flex-col gap-2 p-2",
			children: [
				/* @__PURE__ */ Y("div", {
					class: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ Y(sn, {
							class: "size-8 text-xs",
							type: "macro",
							id: e.id,
							name: e.name,
							icon: e.icon
						}),
						/* @__PURE__ */ Y("button", {
							onClick: n,
							children: e.icon ? "Change icon" : "Choose icon"
						}),
						e.icon ? /* @__PURE__ */ Y("button", {
							onClick: () => t({ icon: null }),
							children: "No icon"
						}) : null
					]
				}),
				/* @__PURE__ */ Y(_n, {
					label: "Name (shown on the wheel)",
					children: /* @__PURE__ */ Y(nn, {
						class: "w-full",
						placeholder: "Autoloot",
						maxLength: 24,
						value: e.name,
						onValue: (e) => t({ name: e })
					})
				}),
				/* @__PURE__ */ Y(_n, {
					label: "Command",
					children: /* @__PURE__ */ Y(nn, {
						class: "w-full",
						placeholder: "@autoloot",
						maxLength: 100,
						spellcheck: !1,
						value: e.command,
						onValue: (e) => t({ command: e }),
						onEnter: s
					})
				}),
				/* @__PURE__ */ Y(Z, {
					bad: !0,
					children: a
				}),
				/* @__PURE__ */ Y("div", {
					class: "flex gap-1.5",
					children: [
						/* @__PURE__ */ Y("button", {
							onClick: s,
							children: "Save"
						}),
						/* @__PURE__ */ Y("button", {
							onClick: r,
							children: "Cancel"
						}),
						/* @__PURE__ */ Y("span", { class: "flex-1" }),
						e.id == null ? null : /* @__PURE__ */ Y(vn, { onDelete: () => {
							let t = e.id;
							i.removeMacroEverywhere(t), i.setMacros(i.macros.filter((e) => e.id !== t)), r();
						} })
					]
				})
			]
		})
	});
}, bn = ({ macro: e, used: t, onEdit: n }) => {
	let { pressToAdd: r } = qt();
	return /* @__PURE__ */ Y(Qt, {
		used: t,
		onMouseDown: r({
			type: "macro",
			id: e.id,
			name: e.name
		}, e.name),
		children: [
			/* @__PURE__ */ Y(sn, {
				class: "size-6 text-[10px]",
				type: "macro",
				id: e.id,
				name: e.name,
				icon: e.icon
			}),
			/* @__PURE__ */ Y("div", {
				class: "flex min-w-0 flex-col",
				children: [/* @__PURE__ */ Y("span", {
					class: "truncate",
					children: e.name
				}), /* @__PURE__ */ Y("span", {
					class: "truncate text-[10px] text-muted",
					children: e.command
				})]
			}),
			/* @__PURE__ */ Y("button", {
				class: "ml-auto flex-none px-1.5 py-px",
				title: "Edit this macro",
				onMouseDown: (e) => e.stopPropagation(),
				onClick: () => n(e),
				children: "✎"
			})
		]
	});
}, xn = ({ onEdit: e }) => {
	let { store: t } = W(), [n, r] = V(""), i = n.trim().toLowerCase(), a = new Set(t.loadout.filter((e) => e.type === "macro").map((e) => e.id)), o = t.macros.filter((e) => !i || e.name.toLowerCase().includes(i) || e.command.toLowerCase().includes(i)), s = t.macros.length ? "Click a macro to add it to the wheel, or drag it on. ✎ edits it." : "A macro sends a command, like @autoloot, when you pick it on the wheel.";
	return /* @__PURE__ */ Y(Q, {
		search: {
			value: n,
			onValue: r,
			placeholder: "Search macros"
		},
		note: s,
		children: [/* @__PURE__ */ Y("button", {
			class: "m-2",
			onClick: () => e(null),
			children: "+ New macro"
		}), o.map((t) => /* @__PURE__ */ Y(bn, {
			macro: t,
			used: a.has(t.id),
			onEdit: e
		}, t.id))]
	});
}, Sn = {
	view: "list",
	draft: null
}, Cn = ({ state: e, setState: t }) => e.view === "form" ? /* @__PURE__ */ Y(yn, {
	draft: e.draft,
	onChange: (e) => t((t) => ({
		...t,
		draft: {
			...t.draft,
			...e
		}
	})),
	onChooseIcon: () => t((e) => ({
		...e,
		view: "icon"
	})),
	onDone: () => t(Sn)
}) : e.view === "icon" ? /* @__PURE__ */ Y(gn, {
	onPick: (e) => t((t) => ({
		view: "form",
		draft: {
			...t.draft,
			icon: e
		}
	})),
	onBack: () => t((e) => ({
		...e,
		view: "form"
	}))
}) : /* @__PURE__ */ Y(xn, { onEdit: (e) => t({
	view: "form",
	draft: e ? {
		id: e.id,
		name: e.name,
		command: e.command,
		icon: e.icon
	} : {
		id: null,
		name: "",
		command: "",
		icon: null
	}
}) }), wn = [
	{
		id: "skills",
		label: "Skills"
	},
	{
		id: "items",
		label: "Items"
	},
	{
		id: "macros",
		label: "Macros"
	}
], Tn = () => {
	let [e, t] = V("skills"), [n, r] = V(Sn);
	return /* @__PURE__ */ Y(Xt, {
		title: "Add to the wheel",
		children: [
			/* @__PURE__ */ Y(tn, {
				class: "mb-1.5",
				tabs: wn,
				value: e,
				onChange: t
			}),
			e === "skills" ? /* @__PURE__ */ Y(ln, {}) : null,
			e === "items" ? /* @__PURE__ */ Y(un, {}) : null,
			e === "macros" ? /* @__PURE__ */ Y(Cn, {
				state: n,
				setState: r
			}) : null
		]
	});
}, En = 5, Dn = 5, On = (e) => `${e.type}:${e.id}`, kn = ({ slots: e, scale: t = 1, showLabels: n = !0, active: r = -1, idleText: i = "", interactive: a = !1, animate: o = !0, slotProps: s, style: c }) => {
	let { describeSlot: l, slotIcon: u } = W(), d = e.length, f = lt(d, t), p = f.size, m = p / 2, h = Math.max(8, f.inner - En * t), g = 360 / d, _ = f.slot * 1.12, v = f.slot * .7, y = e.map((e) => l(e)), b = a ? "pointer-events-auto cursor-grab" : "", x = r >= 0 ? y[r] : null, S = x ? x.name + (x.sub ? `\n${x.sub}` : "") : i;
	return /* @__PURE__ */ Y("div", {
		class: J("pointer-events-none absolute", o && "animate-pop motion-reduce:animate-none"),
		style: {
			width: `${p}px`,
			height: `${p}px`,
			...c
		},
		children: [
			/* @__PURE__ */ Y("svg", {
				class: "absolute top-0 left-0 overflow-visible",
				viewBox: `${-m} ${-m} ${p} ${p}`,
				width: p,
				height: p,
				children: [/* @__PURE__ */ Y("circle", {
					class: "fill-hub/80 stroke-rim/25",
					"stroke-width": "1",
					r: h
				}), e.map((e, n) => {
					let i = ct(n, d);
					return /* @__PURE__ */ Y("path", {
						class: J("transition-[fill] duration-50", n === r ? "fill-accent stroke-accent-rim" : "fill-wheel/90 stroke-rim/30", b),
						"stroke-width": "1.2",
						d: pt(f.inner, f.outer, i - g / 2, i + g / 2, Dn * t),
						...s ? s(n) : null
					}, On(e));
				})]
			}),
			e.map((e, i) => {
				let a = y[i], o = ct(i, d) * Math.PI / 180, c = i === r;
				return /* @__PURE__ */ Y("div", {
					class: J("absolute flex flex-col items-center justify-center gap-0.5 text-center leading-[1.1]", c ? "text-accent-ink" : "text-ink", !a.known && "opacity-40", b),
					style: {
						width: `${_}px`,
						height: `${_}px`,
						left: `${m + f.mid * Math.cos(o) - _ / 2}px`,
						top: `${m + f.mid * Math.sin(o) - _ / 2}px`,
						fontSize: `${10 * t}px`
					},
					...s ? s(i) : null,
					children: [/* @__PURE__ */ Y(sn, {
						type: e.type,
						id: e.id,
						name: a.name,
						icon: u(e),
						class: J("border transition-transform duration-75", c ? "scale-110 border-badge-rim" : "border-badge-rim/30"),
						style: {
							width: `${v}px`,
							height: `${v}px`,
							fontSize: `${13 * t}px`
						}
					}), n ? /* @__PURE__ */ Y("div", {
						class: "max-w-full truncate",
						children: a.name
					}) : null]
				}, On(e));
			}),
			/* @__PURE__ */ Y("div", {
				class: "pointer-events-none absolute top-1/2 left-1/2 w-3/5 -translate-1/2 text-center text-xs leading-tight font-semibold whitespace-pre-line text-bright",
				children: S
			})
		]
	});
}, An = 5, jn = 0, Mn = (e) => `${e.type}:${e.id}`, Nn = Math.PI / 180, $ = (e) => +e.toFixed(2), Pn = (e) => `M${$(e)} 0 A${$(e)} ${$(e)} 0 1 1 ${$(-e)} 0 A${$(e)} ${$(e)} 0 1 1 ${$(e)} 0Z`, Fn = (e, t) => `${$(e * Math.cos(t * Nn))} ${$(e * Math.sin(t * Nn))}`, In = "0 0 3px var(--color-shade), 0 0 2px var(--color-shade), 0 1px 1px var(--color-shade)", Ln = ({ r0: e, r1: t, s: n, angle: r }) => {
	let i = e + (t - e) * .5, a = t + 5 * n;
	return /* @__PURE__ */ Y("g", {
		transform: `rotate(${$(r)})`,
		children: [
			/* @__PURE__ */ Y("path", {
				class: "fill-gild",
				d: `M${$(e)} 0 L${$(i)} ${$(-1.3 * n)} L${$(t - 10 * n)} 0 L${$(i)} ${$(1.3 * n)}Z`
			}),
			/* @__PURE__ */ Y("path", {
				class: "fill-gild-bright stroke-gild",
				"stroke-width": $(.8 * n),
				d: `M${$(i - 7 * n)} 0 L${$(i)} ${$(-3.2 * n)} L${$(i + 7 * n)} 0 L${$(i)} ${$(3.2 * n)}Z`
			}),
			/* @__PURE__ */ Y("path", {
				class: "fill-none stroke-gild",
				"stroke-width": $(1.1 * n),
				"stroke-linecap": "round",
				d: `M${$(t - 11 * n)} ${$(-1 * n)} C${$(t - 14 * n)} ${$(-7 * n)} ${$(t - 4 * n)} ${$(-10 * n)} ${$(t - +n)} ${$(-5.5 * n)} M${$(t - 11 * n)} ${$(+n)} C${$(t - 14 * n)} ${$(7 * n)} ${$(t - 4 * n)} ${$(10 * n)} ${$(t - +n)} ${$(5.5 * n)}`
			}),
			/* @__PURE__ */ Y("path", {
				class: "fill-gild-bright stroke-gild",
				"stroke-width": $(.6 * n),
				d: `M${$(t - 13 * n)} 0 L${$(t - 5 * n)} ${$(-2.6 * n)} L${$(a)} 0 L${$(t - 5 * n)} ${$(2.6 * n)}Z`
			}),
			/* @__PURE__ */ Y("circle", {
				class: "fill-gild",
				cx: $(t - +n),
				cy: $(-5.5 * n),
				r: $(1.1 * n)
			}),
			/* @__PURE__ */ Y("circle", {
				class: "fill-gild",
				cx: $(t - +n),
				cy: $(5.5 * n),
				r: $(1.1 * n)
			}),
			/* @__PURE__ */ Y("circle", {
				class: "fill-gild-bright stroke-gild",
				"stroke-width": $(.6 * n),
				cx: $(e),
				r: $(1.8 * n)
			})
		]
	});
}, Rn = ({ slots: e, scale: t = 1, showLabels: n = !0, active: r = -1, idleText: i = "", interactive: a = !1, animate: o = !0, slotProps: s, style: c }) => {
	let { describeSlot: l, slotIcon: u } = W(), d = Ae().replace(/[^A-Za-z0-9_-]/g, ""), f = t, p = e.length, m = lt(p, f), h = m.size, g = h / 2, _ = Math.max(8, m.inner - An * f), v = m.outer + 3 * f, y = $(Math.max(3, _ * .22)), b = 360 / p, S = m.slot * 1.12, C = m.slot * .7, w = e.map((e) => l(e)), T = a ? "pointer-events-auto cursor-grab" : "", E = r >= 0 && r < p, D = E ? ct(r, p) : null, O = E ? w[r] : null, k = m.outer + 2 * f, A = Math.min(b, 359.5) / 2, j = {
		disc: `${d}-disc`,
		wedge: `${d}-wedge`,
		glow: `${d}-glow`
	};
	return /* @__PURE__ */ Y("div", {
		class: J("pointer-events-none absolute", o && "animate-pop motion-reduce:animate-none"),
		style: {
			width: `${h}px`,
			height: `${h}px`,
			...c
		},
		children: [
			/* @__PURE__ */ Y("svg", {
				class: "absolute top-0 left-0 overflow-visible",
				viewBox: `${-g} ${-g} ${h} ${h}`,
				width: h,
				height: h,
				children: [
					/* @__PURE__ */ Y("defs", { children: [
						/* @__PURE__ */ Y("radialGradient", {
							id: j.disc,
							gradientUnits: "userSpaceOnUse",
							cx: "0",
							cy: "0",
							r: v,
							children: [
								/* @__PURE__ */ Y("stop", {
									offset: "0",
									style: {
										stopColor: "var(--color-disc-core)",
										stopOpacity: .86
									}
								}),
								/* @__PURE__ */ Y("stop", {
									offset: "0.55",
									style: {
										stopColor: "var(--color-disc-core)",
										stopOpacity: .8
									}
								}),
								/* @__PURE__ */ Y("stop", {
									offset: "1",
									style: {
										stopColor: "var(--color-disc)",
										stopOpacity: .92
									}
								})
							]
						}),
						/* @__PURE__ */ Y("radialGradient", {
							id: j.wedge,
							gradientUnits: "userSpaceOnUse",
							cx: "0",
							cy: "0",
							r: k,
							children: [
								/* @__PURE__ */ Y("stop", {
									offset: $(_ / k),
									style: {
										stopColor: "var(--color-glow)",
										stopOpacity: 0
									}
								}),
								/* @__PURE__ */ Y("stop", {
									offset: "0.8",
									style: {
										stopColor: "var(--color-glow)",
										stopOpacity: .16
									}
								}),
								/* @__PURE__ */ Y("stop", {
									offset: "1",
									style: {
										stopColor: "var(--color-glow)",
										stopOpacity: .5
									}
								})
							]
						}),
						/* @__PURE__ */ Y("filter", {
							id: j.glow,
							x: "-50%",
							y: "-50%",
							width: "200%",
							height: "200%",
							children: [/* @__PURE__ */ Y("feGaussianBlur", {
								stdDeviation: $(2.5 * f),
								result: "blur"
							}), /* @__PURE__ */ Y("feMerge", { children: [/* @__PURE__ */ Y("feMergeNode", { in: "blur" }), /* @__PURE__ */ Y("feMergeNode", { in: "SourceGraphic" })] })]
						})
					] }),
					/* @__PURE__ */ Y("path", {
						fill: `url(#${j.disc})`,
						"fill-rule": "evenodd",
						d: `${Pn(v)} ${Pn(_)}`
					}),
					E ? /* @__PURE__ */ Y("g", { children: [/* @__PURE__ */ Y("path", {
						fill: `url(#${j.wedge})`,
						d: pt(_, k, D - A, D + A, 0)
					}), /* @__PURE__ */ Y("path", {
						class: "fill-none stroke-glow",
						"stroke-width": $(2.6 * f),
						"stroke-linecap": "round",
						filter: `url(#${j.glow})`,
						d: `M${Fn(k, D - A + 1)} A${$(k)} ${$(k)} 0 ${+(2 * A > 180)} 1 ${Fn(k, D + A - 1)}`
					})] }) : null,
					/* @__PURE__ */ Y("circle", {
						class: "fill-none stroke-gild",
						"stroke-opacity": "0.75",
						"stroke-width": $(1.2 * f),
						r: m.outer
					}),
					/* @__PURE__ */ Y("circle", {
						class: "fill-none stroke-gild",
						"stroke-opacity": "0.3",
						"stroke-width": $(.6 * f),
						r: v
					}),
					e.map((e, t) => {
						let n = ct(t, p);
						return /* @__PURE__ */ Y("path", {
							class: "stroke-gild",
							"stroke-opacity": "0.7",
							"stroke-width": $(+f),
							d: `M${Fn(m.outer - 3 * f, n)} L${Fn(m.outer + 3 * f, n)}`
						}, Mn(e));
					}),
					p > 1 ? e.map((e, t) => /* @__PURE__ */ Y(Ln, {
						r0: _ + 5 * f,
						r1: m.outer,
						s: f,
						angle: ct(t, p) - b / 2
					}, Mn(e))) : null,
					/* @__PURE__ */ Y("circle", {
						class: "fill-none stroke-gild",
						"stroke-opacity": "0.8",
						"stroke-width": $(1.1 * f),
						r: _
					}),
					/* @__PURE__ */ Y("circle", {
						fill: `url(#${j.disc})`,
						class: "stroke-gild",
						"stroke-width": $(+f),
						r: y
					}),
					/* @__PURE__ */ Y("circle", {
						class: "fill-gild",
						r: $(Math.max(1.5, y * .28))
					}),
					a ? e.map((e, t) => {
						let n = ct(t, p);
						return /* @__PURE__ */ Y("path", {
							class: J("fill-transparent", T),
							d: pt(_, m.outer, n - b / 2, n + b / 2, jn * f),
							...s ? s(t) : null
						}, Mn(e));
					}) : null
				]
			}),
			e.map((e, t) => {
				let i = w[t], a = ct(t, p) * Nn, o = t === r, c = i.count;
				return /* @__PURE__ */ Y("div", {
					class: J("absolute flex flex-col items-center justify-center gap-0.5 text-center leading-[1.1] text-ink", !i.known && "opacity-45 grayscale", T),
					style: {
						width: `${S}px`,
						height: `${S}px`,
						left: `${g + m.mid * Math.cos(a) - S / 2}px`,
						top: `${g + m.mid * Math.sin(a) - S / 2}px`,
						fontSize: `${10 * f}px`,
						textShadow: In
					},
					...s ? s(t) : null,
					children: [/* @__PURE__ */ Y("div", {
						class: J("relative transition-transform duration-75", o && "scale-115"),
						style: { filter: o ? `drop-shadow(0 0 ${$(5 * f)}px var(--color-glow))` : `drop-shadow(0 ${$(+f)}px ${$(2 * f)}px rgb(0 0 0 / 0.8))` },
						children: [/* @__PURE__ */ Y(sn, {
							type: e.type,
							id: e.id,
							name: i.name,
							icon: u(e),
							plain: !0,
							style: {
								width: `${C}px`,
								height: `${C}px`,
								fontSize: `${13 * f}px`
							}
						}), c == null ? null : /* @__PURE__ */ Y("span", {
							class: "absolute font-bold text-count tabular-nums",
							style: {
								right: `${-4 * f}px`,
								bottom: `${-3 * f}px`,
								fontSize: `${11 * f}px`,
								lineHeight: 1
							},
							children: c
						})]
					}), n ? /* @__PURE__ */ Y("div", {
						class: J("max-w-full truncate", o && "text-title"),
						children: i.name
					}) : null]
				}, Mn(e));
			}),
			/* @__PURE__ */ Y("div", {
				class: "pointer-events-none absolute left-1/2 w-3/5 -translate-x-1/2 text-center leading-tight whitespace-pre-line",
				style: {
					top: `${g + Math.max(4, _ * .3)}px`,
					textShadow: In
				},
				children: O ? /* @__PURE__ */ Y(x, { children: [/* @__PURE__ */ Y("div", {
					class: "font-semibold text-title",
					style: { fontSize: `${13 * f}px` },
					children: O.name
				}), O.sub ? /* @__PURE__ */ Y("div", {
					class: "text-ink",
					style: { fontSize: `${10 * f}px` },
					children: O.sub
				}) : null] }) : /* @__PURE__ */ Y("div", {
					class: "text-xs text-ink opacity-80",
					children: i
				})
			})
		]
	});
}, zn = (e, t = 1) => lt(e, t).size, Bn = (e) => {
	let { store: t } = W();
	return Ct(t.settings.theme) === "ornate" ? /* @__PURE__ */ Y(Rn, { ...e }) : /* @__PURE__ */ Y(kn, { ...e });
}, Vn = 268, Hn = "relative mx-auto size-70 overflow-hidden rounded-md border border-dashed border-edge", Un = () => {
	let { store: e, describeSlot: t } = W(), { stage: n, pressToMove: r } = qt(), [i, a] = V(-1), o = e.loadout;
	if (!o.length) return /* @__PURE__ */ Y("div", {
		class: Hn,
		ref: n,
		children: /* @__PURE__ */ Y("div", {
			class: "absolute inset-0 grid place-items-center p-5 text-center whitespace-pre-line text-muted",
			children: "Nothing on the wheel yet.\nClick or drag something in from the list."
		})
	});
	let s = e.settings.size / 100, c = zn(o.length, s);
	return /* @__PURE__ */ Y("div", {
		class: Hn,
		ref: n,
		children: /* @__PURE__ */ Y("div", {
			class: "absolute top-1/2 left-1/2",
			style: {
				transform: `translate(-50%, -50%) scale(${Math.min(1, Vn / c)})`,
				width: `${c}px`,
				height: `${c}px`
			},
			children: /* @__PURE__ */ Y(Bn, {
				slots: o,
				scale: s,
				showLabels: e.settings.showLabels,
				active: i < o.length ? i : -1,
				idleText: "Drag to reorder\nRight-click to remove",
				interactive: !0,
				animate: !1,
				slotProps: (n) => ({
					onMouseEnter: () => a(n),
					onMouseLeave: () => a(-1),
					onContextMenu: (t) => {
						t.preventDefault(), e.removeFromLoadout(n);
					},
					onMouseDown: r(n, t(o[n]).name)
				})
			})
		})
	});
}, Wn = {
	item: "◻ ",
	macro: "▶ "
}, Gn = ({ slot: e, index: t }) => {
	let { store: n, skillById: r, lowerCastLevel: i } = W();
	if (e.type !== "skill" || !Qe(e.id)) return null;
	let a = r().get(e.id);
	if (!a || a.level < 2) return null;
	let o = i(e), s = Array.from({ length: a.level - 1 }, (e, t) => a.level - 1 - t);
	return /* @__PURE__ */ Y("select", {
		class: "flex-none px-1 py-px",
		title: "Level to use this skill at",
		value: o ?? "",
		onChange: (e) => {
			let r = Number(e.currentTarget.value);
			n.setSlotCastLevel(t, r > 0 ? r : null);
		},
		children: [/* @__PURE__ */ Y("option", {
			value: "",
			children: [
				"Max (Lv ",
				a.level,
				")"
			]
		}), s.map((e) => /* @__PURE__ */ Y("option", {
			value: e,
			children: ["Lv ", e]
		}, e))]
	});
}, Kn = () => {
	let { store: e, describeSlot: t } = W(), n = e.loadout;
	return n.length ? /* @__PURE__ */ Y("div", {
		class: J("max-h-90", en),
		children: n.map((r, i) => {
			let { name: a } = t(r);
			return /* @__PURE__ */ Y("div", {
				class: "flex items-center gap-1.5 px-1.5 py-0.5 [&>button]:px-1.5 [&>button]:py-px",
				children: [
					/* @__PURE__ */ Y("span", {
						class: "w-4 text-muted",
						children: i + 1
					}),
					/* @__PURE__ */ Y("span", {
						class: "flex-1 truncate",
						title: a,
						children: (Wn[r.type] || "") + a
					}),
					/* @__PURE__ */ Y(Gn, {
						slot: r,
						index: i
					}),
					/* @__PURE__ */ Y("button", {
						disabled: i === 0,
						onClick: () => e.swapInLoadout(i, i - 1),
						children: "↑"
					}),
					/* @__PURE__ */ Y("button", {
						disabled: i === n.length - 1,
						onClick: () => e.swapInLoadout(i, i + 1),
						children: "↓"
					}),
					/* @__PURE__ */ Y("button", {
						onClick: () => e.removeFromLoadout(i),
						children: "✕"
					})
				]
			}, `${r.type}:${r.id}`);
		})
	}) : null;
}, qn = ({ wheel: e }) => {
	let { store: t, capture: n, toast: r } = W();
	return /* @__PURE__ */ Y("button", {
		class: "min-w-0 flex-1 truncate",
		title: "Middle, back and forward mouse buttons work too",
		onClick: () => n.set((n) => {
			if (!n) return;
			let i = t.setWheelTrigger(e.id, n);
			i && r(`${kt(n)} already opens "${i.takenBy}"`, !0, 2500);
		}),
		children: Be(n) ? "Press a key or mouse button… (Esc cancels)" : kt(e.trigger)
	});
}, Jn = ({ wheel: e }) => {
	let { store: t } = W(), [n, r] = V(null), i = () => {
		n != null && t.renameWheel(e.id, n), r(null);
	};
	return /* @__PURE__ */ Y(nn, {
		class: "min-w-0 flex-1",
		maxLength: 20,
		value: n ?? e.name,
		onValue: r,
		onEnter: i,
		onBlur: i
	});
}, Yn = ({ wheel: e, only: t }) => {
	let { store: n } = W(), [r, i] = V(!1);
	return /* @__PURE__ */ Y("button", {
		disabled: t,
		title: t ? "Every character keeps at least one wheel" : void 0,
		onMouseLeave: () => i(!1),
		onClick: () => {
			r || !e.slots.length ? n.removeWheel(e.id) : i(!0);
		},
		children: r ? "Click to confirm" : "Delete wheel"
	});
}, Xn = () => {
	let { store: e } = W(), t = e.wheels, n = e.editingWheel;
	return n ? /* @__PURE__ */ Y(Xt, {
		title: n.name,
		children: [
			/* @__PURE__ */ Y(Un, {}),
			/* @__PURE__ */ Y(X, {
				class: "justify-between",
				children: [/* @__PURE__ */ Y("span", { children: [
					e.loadout.length,
					"/",
					16
				] }), /* @__PURE__ */ Y("span", {
					class: "flex gap-1.5",
					children: [/* @__PURE__ */ Y("button", {
						onClick: () => e.setLoadout([]),
						children: "Clear wheel"
					}), /* @__PURE__ */ Y(Yn, {
						wheel: n,
						only: t.length <= 1
					}, n.id)]
				})]
			}),
			/* @__PURE__ */ Y(Z, {
				class: "mt-1.5",
				children: "Click or drag things in from the left to add them. Drag a slot to reorder, drag it off the wheel or right-click to remove. Or use ↑ ↓ ✕ in the list on the right."
			})
		]
	}) : /* @__PURE__ */ Y(Xt, { title: "Wheel" });
}, Zn = () => {
	let { store: e } = W(), t = e.editingWheel;
	return t ? /* @__PURE__ */ Y("div", {
		class: "flex min-w-0 flex-col gap-3",
		children: [/* @__PURE__ */ Y(Xt, {
			title: "Settings",
			children: [/* @__PURE__ */ Y(X, {
				label: "Name",
				children: /* @__PURE__ */ Y(Jn, { wheel: t }, t.id)
			}), /* @__PURE__ */ Y(X, {
				label: "Hold to open",
				children: /* @__PURE__ */ Y(qn, { wheel: t })
			})]
		}), /* @__PURE__ */ Y(Xt, {
			title: "On this wheel",
			children: e.loadout.length ? /* @__PURE__ */ Y(Kn, {}) : /* @__PURE__ */ Y(Z, { children: "Nothing on this wheel yet." })
		})]
	}) : null;
}, Qn = () => {
	let { toast: e } = W(), t = Ve(), n = t.wheels, r = t.editingId;
	return /* @__PURE__ */ Y("div", {
		class: "flex flex-wrap items-stretch gap-1.5",
		children: [n.map((e) => /* @__PURE__ */ Y("button", {
			class: J("w-32 px-2 py-1 text-left", e.id === r && "bg-selected"),
			title: e.name,
			onClick: () => t.selectWheel(e.id),
			children: [/* @__PURE__ */ Y("div", {
				class: "truncate font-semibold",
				children: e.name
			}), /* @__PURE__ */ Y("div", {
				class: "flex gap-2 text-[11px] font-normal text-muted",
				children: [/* @__PURE__ */ Y("span", {
					class: J("min-w-0 flex-1 truncate", !e.trigger && "text-bad"),
					children: kt(e.trigger)
				}), /* @__PURE__ */ Y("span", {
					class: "flex-none",
					children: [
						e.slots.length,
						"/",
						16
					]
				})]
			})]
		}, e.id)), /* @__PURE__ */ Y("button", {
			class: "px-3",
			disabled: n.length >= 8,
			title: n.length >= 8 ? "8 wheels at most" : "Add a wheel",
			onClick: () => t.addWheel() === "full" && e("8 wheels at most", !0),
			children: "+ New wheel"
		})]
	});
}, $n = 5e3, er = ({ open: e }) => {
	let t = W();
	Ve();
	let n = He();
	return H(() => {
		if (!e) {
			t.typing.release();
			return;
		}
		let r = !0, i = () => r && n();
		t.store.ensureWheels(), t.refreshData().then(i);
		let a = setInterval(() => t.bridge.refreshSkills().then(i), $n);
		return () => {
			r = !1, clearInterval(a);
		};
	}, [e]), /* @__PURE__ */ Y(Yt, {
		onItemsChanged: n,
		children: /* @__PURE__ */ Y("div", {
			class: "flex min-h-full flex-1 flex-col gap-3 bg-panel p-3 font-sans text-[13px] text-ink",
			children: [/* @__PURE__ */ Y(Qn, {}), /* @__PURE__ */ Y("div", {
				class: "grid flex-1 grid-cols-[250px_300px_minmax(0,1fr)] gap-3.5 border-t border-line pt-3",
				children: [
					/* @__PURE__ */ Y("div", {
						class: "flex min-w-0 flex-col",
						children: [/* @__PURE__ */ Y(Tn, {}), /* @__PURE__ */ Y("div", {
							class: "mt-auto pt-4",
							children: [/* @__PURE__ */ Y("button", {
								class: "w-full",
								onClick: t.openOptions,
								children: "Options…"
							}), /* @__PURE__ */ Y(Z, {
								class: "mt-1",
								children: "Size, behaviour, hotbar slot and diagnostics"
							})]
						})]
					}),
					/* @__PURE__ */ Y(Xn, {}),
					/* @__PURE__ */ Y(Zn, {})
				]
			})]
		})
	});
}, tr = ({ label: e, setting: t, min: n, max: r, step: i, format: a }) => {
	let { store: o } = W(), s = o.settings[t];
	return /* @__PURE__ */ Y(X, {
		label: e,
		children: [/* @__PURE__ */ Y("input", {
			type: "range",
			class: "min-w-0 flex-1 accent-label",
			min: n,
			max: r,
			step: i,
			value: s,
			onInput: (e) => o.patchSettings({ [t]: +e.currentTarget.value })
		}), /* @__PURE__ */ Y("span", {
			class: "w-11 flex-none text-right text-[11px] text-muted",
			children: a(s)
		})]
	});
}, nr = ({ setting: e, min: t, max: n, toStored: r = Number, fromStored: i = (e) => e }) => {
	let { store: a } = W(), [o, s] = V(null);
	return /* @__PURE__ */ Y(nn, {
		type: "number",
		class: "w-16 flex-none",
		min: t,
		max: n,
		value: o ?? String(i(a.settings[e])),
		onValue: s,
		onCommit: (t) => {
			s(null), a.patchSettings({ [e]: r(t) });
		},
		onBlur: () => s(null)
	});
}, rr = () => {
	let { store: e } = W(), t = e.settings;
	return /* @__PURE__ */ Y(Xt, {
		title: "Settings",
		children: [
			/* @__PURE__ */ Y(X, {
				label: "Use when",
				children: /* @__PURE__ */ Y("select", {
					class: "flex-1",
					value: t.mode,
					onChange: (t) => e.patchSettings({ mode: t.currentTarget.value }),
					children: [/* @__PURE__ */ Y("option", {
						value: "release",
						children: "Release the key or button"
					}), /* @__PURE__ */ Y("option", {
						value: "drift",
						children: "Drift far enough"
					})]
				})
			}),
			/* @__PURE__ */ Y(X, {
				label: "Theme",
				children: /* @__PURE__ */ Y("select", {
					class: "flex-1",
					value: t.theme,
					onChange: (t) => e.patchSettings({ theme: t.currentTarget.value }),
					children: Object.entries(xt).map(([e, t]) => /* @__PURE__ */ Y("option", {
						value: e,
						children: t
					}, e))
				})
			}),
			/* @__PURE__ */ Y(tr, {
				label: "Size",
				setting: "size",
				min: 60,
				max: 150,
				step: 5,
				format: (e) => `${e}%`
			}),
			/* @__PURE__ */ Y(tr, {
				label: "Dead zone",
				setting: "deadZone",
				min: 10,
				max: 80,
				step: 2,
				format: (e) => `${e}px`
			}),
			/* @__PURE__ */ Y(tr, {
				label: "Drift distance",
				setting: "driftDistance",
				min: 40,
				max: 250,
				step: 5,
				format: (e) => `${e}px`
			}),
			/* @__PURE__ */ Y(X, {
				label: "Hotbar slot",
				title: "0-35, borrowed to fire things",
				children: [/* @__PURE__ */ Y(nr, {
					setting: "scratchSlot",
					min: 0,
					max: 35
				}), /* @__PURE__ */ Y(Z, { children: "0-35, borrowed to fire things" })]
			}),
			/* @__PURE__ */ Y(X, {
				label: "Settle (ms)",
				title: "delay before it is pressed",
				children: [/* @__PURE__ */ Y(nr, {
					setting: "settleMs",
					min: 0,
					max: 1e3
				}), /* @__PURE__ */ Y(Z, { children: "delay before it is pressed" })]
			}),
			/* @__PURE__ */ Y(X, {
				label: "Auto-hide (s)",
				children: [/* @__PURE__ */ Y(nr, {
					setting: "timeoutMs",
					min: 0,
					max: 10,
					toStored: (e) => (parseFloat(e) || 0) * 1e3,
					fromStored: (e) => Math.round(e / 1e3)
				}), /* @__PURE__ */ Y(Z, { children: "0 = never" })]
			}),
			/* @__PURE__ */ Y(X, {
				label: "Show names",
				children: /* @__PURE__ */ Y("input", {
					type: "checkbox",
					class: "accent-label",
					checked: t.showLabels,
					onChange: (t) => e.patchSettings({ showLabels: t.currentTarget.checked })
				})
			}),
			/* @__PURE__ */ Y("button", {
				onClick: () => e.resetSettings(),
				children: "Reset settings"
			}),
			/* @__PURE__ */ Y(Z, {
				class: "mt-1.5",
				children: "Each character has its own wheels. These settings are shared by all of them. The chosen hotbar slot is overwritten every time a wheel fires something."
			})
		]
	});
}, ir = () => {
	let { report: e, toast: t } = W(), [n, r] = V("");
	return /* @__PURE__ */ Y(Xt, {
		title: "Diagnostics",
		children: [/* @__PURE__ */ Y("div", {
			class: "flex gap-1.5",
			children: [/* @__PURE__ */ Y("button", {
				onClick: async () => {
					r("Running…"), r(await e());
				},
				children: "Run check"
			}), /* @__PURE__ */ Y("button", {
				onClick: async () => {
					let n = await e();
					r(n);
					try {
						await navigator.clipboard.writeText(n), t("Report copied");
					} catch {
						t("Select the text and copy it by hand", !0);
					}
				},
				children: "Copy report"
			})]
		}), n ? /* @__PURE__ */ Y("pre", {
			class: "mt-2 max-h-80 overflow-auto rounded bg-code p-2 font-mono text-[11px] leading-snug whitespace-pre-wrap select-text",
			children: n
		}) : /* @__PURE__ */ Y(Z, {
			class: "mt-1.5",
			children: "Checks the server script and the client API, and lists the last few uses."
		})]
	});
}, ar = ({ open: e }) => {
	let { typing: t } = W();
	return Ve(), H(() => {
		e || t.release();
	}, [e]), /* @__PURE__ */ Y("div", {
		class: "min-h-full flex-1 bg-panel font-sans text-[13px] text-ink",
		children: /* @__PURE__ */ Y("div", {
			class: "flex flex-col gap-4 p-3",
			children: [/* @__PURE__ */ Y(rr, {}), /* @__PURE__ */ Y(ir, {})]
		})
	});
}, or = () => {
	let { ghost: e } = W(), t = Be(e);
	return t ? /* @__PURE__ */ Y("div", {
		class: "pointer-events-none fixed z-10 rounded bg-accent px-2 py-1 text-xs text-accent-ink",
		style: {
			left: `${t.x + 10}px`,
			top: `${t.y + 10}px`
		},
		children: t.label
	}) : null;
}, sr = () => {
	let e = W(), t = Be(e.settingsOpen), n = Be(e.optionsOpen);
	return /* @__PURE__ */ Y(x, { children: [
		/* @__PURE__ */ Y(Gt, {
			id: "radial-menu",
			title: "Radial menu",
			width: 880,
			height: 600,
			request: t,
			onClose: e.closeSettings,
			onReady: e.setSettingsWindow,
			children: /* @__PURE__ */ Y(er, { open: t.open })
		}),
		/* @__PURE__ */ Y(Gt, {
			id: "radial-menu-options",
			title: "Radial menu options",
			width: 440,
			height: 600,
			request: n,
			onClose: e.closeOptions,
			onReady: e.setOptionsWindow,
			children: /* @__PURE__ */ Y(ar, { open: n.open })
		}),
		/* @__PURE__ */ Y(or, {})
	] });
}, cr = "\n.radial-launcher { position: fixed; z-index: 8999; font: bold 11px Tahoma, sans-serif; padding: 4px 9px;\n  border: 1px solid #6d8fc2; border-radius: 4px; background: linear-gradient(#f4f7fd, #d5e0f2);\n  color: #1f3f73; cursor: pointer; user-select: none; white-space: nowrap; box-shadow: 0 1px 3px #0005; }\n.radial-launcher:hover { border-color: #3c6fc0; color: #0d2b5a; }\n* { cursor: inherit !important; }\n", lr = 82, ur = 24, dr = ({ right: e, top: t }) => ({
	right: Math.min(innerWidth - lr, Math.max(0, e)),
	top: Math.min(innerHeight - ur, Math.max(0, t))
}), fr = () => {
	let { store: e, toggleSettings: t, inGame: n, loading: r } = W(), i = Be(n), a = Be(r), o = i && !a, s = qe(), c = Ue(), l = U(null), [u, d] = V(() => dr(e.settings.launcher));
	if (H(() => {
		let t = () => d(dr(e.settings.launcher));
		window.addEventListener("resize", t);
		let n = e.onChange((e) => e === "settings" && t());
		return () => {
			window.removeEventListener("resize", t), n();
		};
	}, [e]), De(() => {
		let e = l.current;
		if (!e) return;
		let t = `${u.right}px`, n = `${u.top}px`, r = () => {
			let r = e.style;
			r.right !== t && (r.right = t), r.top !== n && (r.top = n);
			for (let e of [
				"left",
				"bottom",
				"transform"
			]) r[e] && r.removeProperty(e);
		};
		r();
		let i = new MutationObserver(r);
		return i.observe(e, {
			attributes: !0,
			attributeFilter: ["style"]
		}), () => i.disconnect();
	}, [
		o,
		u.right,
		u.top
	]), !o) return null;
	let f = (n) => {
		n.stopPropagation();
		let r = n.clientX, i = n.clientY, a = l.current.getBoundingClientRect(), o = u;
		c(n, {
			onMove: (e) => {
				o = dr({
					right: innerWidth - (a.right + e.clientX - r),
					top: a.top + e.clientY - i
				}), d(o);
			},
			onDrop: () => e.setLauncher(o),
			onClick: t
		});
	};
	return /* @__PURE__ */ Y("div", {
		ref: l,
		class: "radial-launcher",
		title: "Radial menu settings (@radial)",
		...s,
		onMouseDown: f,
		children: "Radial Menu"
	});
}, pr = (e, t) => {
	let { bridge: n, store: r, toast: i } = e, a = r.macros.find((e) => e.id === t.id);
	if (!a) return i("That macro was deleted. Remove it from the wheel in the radial menu settings.", !0, 3e3);
	let o = n.runCommand(a.command);
	n.lastUse = {
		type: "macro",
		id: t.id,
		...o,
		at: (/* @__PURE__ */ new Date()).toISOString()
	}, i(o.ok ? `Sent ${a.command}` : `Couldn't send ${a.command}. See radial menu > Options… > Diagnostics.`, !o.ok, o.ok ? 1200 : 3500);
}, mr = async (e, t) => {
	if (t.type === "macro") return pr(e, t);
	let { bridge: n, store: r, toast: i, describeSlot: a, lowerCastLevel: o } = e, s = a(t), c = {
		slot: r.settings.scratchSlot,
		settleMs: r.settings.settleMs
	}, l;
	if (t.type === "skill") {
		if (n.skills && !n.skills.some((e) => e.id === t.id)) return i(`${s.name} isn't learned`, !0);
		let e = o(t), r = n.skills && n.skills.find((e) => e.id === t.id), a = e && r ? {
			level: e,
			learned: r.level
		} : void 0;
		l = await n.useViaHotbar("skill", [t.id], {
			...c,
			lower: a
		});
	} else {
		let e = n.itemState.get(t.id);
		if (e && e.idx != null || n.itemsError || (await n.refreshItems([t.id]), e = n.itemState.get(t.id)), !e) return i(`Can't ask the server where ${s.name} is. See radial menu > Options… > Diagnostics.`, !0, 3500);
		if (e.count <= 0) return i(`No ${s.name} left`, !0);
		if (e.idx == null) return i(`Couldn't find ${s.name} in your inventory. See radial menu > Options… > Diagnostics.`, !0, 3500);
		l = await n.useViaHotbar("item", [e.idx + 2], c), setTimeout(() => n.refreshItems([t.id]), 800);
	}
	n.lastUse = {
		type: t.type,
		id: t.id,
		...l,
		at: (/* @__PURE__ */ new Date()).toISOString()
	}, l.ok || i(`Couldn't use ${s.name}. See radial menu > Options… > Diagnostics.`, !0, 3500);
}, hr = [
	"mousedown",
	"mouseup",
	"click",
	"dblclick",
	"auxclick",
	"contextmenu"
], gr = (e) => {
	e.preventDefault(), e.stopImmediatePropagation();
}, _r = (e) => {
	let t = e.composedPath && e.composedPath()[0] || e.target;
	if (!t || !t.tagName) return !1;
	if (t.isContentEditable) return !0;
	let n = t.tagName;
	return n === "TEXTAREA" || n === "SELECT" || n === "INPUT" && ![
		"checkbox",
		"radio",
		"button",
		"range",
		"submit"
	].includes((t.type || "text").toLowerCase());
}, vr = [
	"Shift",
	"Control",
	"Alt",
	"Meta"
], yr = () => {
	let e = W(), [t, n] = V(null), [r, i] = V(-1), a = U({
		open: !1,
		held: null,
		swallowUp: null,
		slots: [],
		px: 0,
		py: 0,
		active: -1,
		timer: null,
		release: null,
		opens: 0,
		mouse: {
			x: innerWidth / 2,
			y: innerHeight / 2
		}
	}).current;
	return H(() => {
		let { store: t, toast: r, suspendInput: o, capture: s } = e, c = () => t.settings, l = (t) => {
			let s = t.slots;
			if (!s.length) {
				r(`"${t.name}" is empty. Add skills or items in its settings (type @radial, or the Radial Menu button).`);
				return;
			}
			e.refreshData(s);
			let l = c().size / 100, d = zn(s.length, l), f = mt(a.mouse.x, a.mouse.y, d / 2, innerWidth, innerHeight);
			a.slots = s.slice(), a.px = a.mouse.x, a.py = a.mouse.y, a.active = -1, a.open = !0, a.release = o(), hr.forEach((e) => window.addEventListener(e, gr, !0)), c().timeoutMs > 0 && (a.timer = setTimeout(() => u(!1), c().timeoutMs)), i(-1), n({
				key: ++a.opens,
				slots: a.slots,
				left: f.x - d / 2,
				top: f.y - d / 2,
				scale: l,
				showLabels: c().showLabels
			});
		}, u = (t) => {
			if (!a.open) return;
			let r = t && a.active >= 0 ? a.slots[a.active] : null;
			a.open = !1, clearTimeout(a.timer), hr.forEach((e) => window.removeEventListener(e, gr, !0)), a.release && a.release(), a.release = null, n(null), r && mr(e, r);
		}, d = (e) => {
			if (a.mouse.x = e.clientX, a.mouse.y = e.clientY, !a.open) return;
			let t = e.clientX - a.px, n = e.clientY - a.py, r = ut(t, n, a.slots.length, c().deadZone);
			a.active = r, i(r), c().mode === "drift" && r >= 0 && Math.hypot(t, n) >= Math.max(c().driftDistance, c().deadZone + 10) && u(!0);
		}, f = (e) => {
			e.preventDefault(), e.stopImmediatePropagation();
		}, p = (e, t) => {
			let n = s.get();
			f(e), s.set(null), n(t);
		}, m = (e) => {
			if (s.get()) {
				if (vr.includes(e.key)) return;
				let t = {
					ctrl: e.ctrlKey,
					alt: e.altKey,
					shift: e.shiftKey
				};
				p(e, e.key === "Escape" ? null : {
					kind: "key",
					code: e.code,
					key: e.key,
					...t
				});
				return;
			}
			if (a.open && e.key === "Escape") {
				f(e), u(!1);
				return;
			}
			if (a.held && a.held.kind === "key" && e.code === a.held.code) {
				f(e);
				return;
			}
			if (a.held || a.open || _r(e)) return;
			let n = t.wheelFor(e);
			n && n.trigger.kind === "key" && (f(e), e.repeat || (a.held = n.trigger, l(n)));
		}, h = (e) => {
			a.held && a.held.kind === "key" && e.code === a.held.code && (a.held = null, f(e), u(!0));
		}, g = (e) => {
			if (s.get()) {
				if (!bt[e.button]) return;
				a.swallowUp = e.button, p(e, {
					kind: "mouse",
					button: e.button,
					ctrl: e.ctrlKey,
					alt: e.altKey,
					shift: e.shiftKey
				});
				return;
			}
			if (!bt[e.button] || a.held || a.open || _r(e)) return;
			let n = t.wheelFor(e);
			n && n.trigger.kind === "mouse" && (f(e), a.held = n.trigger, l(n));
		}, _ = (e) => {
			a.swallowUp === e.button ? (a.swallowUp = null, f(e)) : a.held && a.held.kind === "mouse" && e.button === a.held.button && (a.held = null, f(e), u(!0));
		}, v = (e) => {
			t.wheels.some((t) => t.trigger && t.trigger.kind === "mouse" && t.trigger.button === e.button) && f(e);
		}, y = () => {
			a.held = null, u(!1);
		}, b = () => document.hidden && y();
		return window.addEventListener("keydown", m, !0), window.addEventListener("keyup", h, !0), window.addEventListener("mousedown", g, !0), window.addEventListener("mouseup", _, !0), window.addEventListener("auxclick", v, !0), window.addEventListener("mousemove", d, !0), window.addEventListener("blur", y), document.addEventListener("visibilitychange", b), e.radial = {
			isOpen: () => a.open,
			cancel: y
		}, () => {
			window.removeEventListener("keydown", m, !0), window.removeEventListener("keyup", h, !0), window.removeEventListener("mousedown", g, !0), window.removeEventListener("mouseup", _, !0), window.removeEventListener("auxclick", v, !0), window.removeEventListener("mousemove", d, !0), window.removeEventListener("blur", y), document.removeEventListener("visibilitychange", b), y(), e.radial = null;
		};
	}, [e]), t ? /* @__PURE__ */ Y(Bn, {
		slots: t.slots,
		scale: t.scale,
		showLabels: t.showLabels,
		active: r,
		idleText: "Drift to choose\nRelease to cancel",
		style: {
			left: `${t.left}px`,
			top: `${t.top}px`
		}
	}, t.key) : null;
}, br = () => {
	let { toasts: e } = W(), t = Be(e);
	return t.length ? /* @__PURE__ */ Y("div", {
		class: "fixed bottom-24 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5",
		children: t.map((e) => /* @__PURE__ */ Y("div", {
			class: J("max-w-[80vw] rounded-md border px-3.5 py-1.5 text-[13px]", e.isError ? "border-error-rim bg-error text-error-ink" : "border-rim/30 bg-hub/95 text-bright"),
			children: e.message
		}, e.id))
	}) : null;
}, xr = "radial-menu-host", Sr = "radial-menu-button", Cr = (e) => {
	try {
		let t = document.createElement("div");
		t.textContent = `Radial Menu failed to start: ${e}`, t.style.cssText = "position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147483647;background:#5a1f24;color:#fff;padding:8px 14px;border-radius:6px;font:13px system-ui;max-width:90vw", document.body.append(t), setTimeout(() => t.remove(), 12e3);
	} catch {}
}, wr = (e, t) => {
	if (!t || typeof t.on != "function") return console.error(`[${_t}] no Client API (second argument). Update the app.`), !1;
	let n = null, r = null, i = null, a = null, o = null, s = null, c = !1, l = () => {
		c = !0, document.removeEventListener("DOMContentLoaded", u), r && L(null, r), a && L(null, a), o && o.dispose(), s && s(), n && n.remove(), i && i.remove(), n = r = i = a = o = s = null;
	}, u = () => {
		if (!c) try {
			window.__RADIAL && window.__RADIAL.dispose && window.__RADIAL.dispose(), document.getElementById(xr)?.remove(), document.getElementById(Sr)?.remove(), n = document.createElement("div"), n.id = xr, n.style.cssText = "position:fixed;inset:0;width:0;height:0;z-index:2147483000;";
			let e = n.attachShadow({ mode: "open" }), c = document.createElement("style");
			c.textContent = fe, e.append(c), r = document.createElement("div"), r.style.cssText = "position:fixed;inset:0;pointer-events:none;", e.append(r), document.body.append(n), o = Lt(t), s = Rt(o, l), L(/* @__PURE__ */ Y(ze.Provider, {
				value: o,
				children: /* @__PURE__ */ Y(Vt, { children: [
					/* @__PURE__ */ Y(sr, {}),
					/* @__PURE__ */ Y(yr, {}),
					/* @__PURE__ */ Y(br, {})
				] })
			}), r), i = document.createElement("div"), i.id = Sr;
			let u = i.attachShadow({ mode: "open" }), d = document.createElement("style");
			d.textContent = cr, a = document.createElement("div"), u.append(d, a), document.body.append(i), L(/* @__PURE__ */ Y(ze.Provider, {
				value: o,
				children: /* @__PURE__ */ Y(fr, {})
			}), a);
		} catch (e) {
			console.error(`[${_t}]`, e), Cr(e && e.message ? e.message : String(e));
		}
	};
	return document.body ? u() : document.addEventListener("DOMContentLoaded", u, { once: !0 }), l;
};
export { wr as default };
