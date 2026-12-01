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
	s && ((n = v({ constructor: f }, r)).__v = r.__v + 1, t.vnode && t.vnode(n), N(s, n, r, e.__n, s.namespaceURI, 32 & r.__u ? [i] : null, a, i || C(r), 32 & r.__u, o), n.__v = r.__v, n.__.__k[n.__i] = n, P(a, n, o), r.__ = r.__e = null, n.__e != i && T(n));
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
	for (c = k(n, t, y, c, b), d = 0; d < b; d++) (h = n.__k[d]) != null && (f = ~h.__i && y[h.__i] || p, h.__i = d, v = N(e, h, f, i, a, o, s, c, l, u), g = h.__e, (f.ref != h.ref || 8 & f.__u) && (f.ref && F(f.ref, null, h, f), h.ref && u.push(h.ref, h.__c || g, h)), _ ||= g, 4 & h.__u ? (c = A(h, c, e, !f.__v), f.__e && (f.__e = null)) : typeof h.type == "function" && v !== void 0 ? c = v : g && (c = g.nextSibling), h.__u &= -21);
	return n.__e = _, c;
}
function k(e, t, n, r, i) {
	var a, o, s, c, l, u, d, p, m, h = n.length, _ = h, v = 0, y = 0, S = e.__k = Array(i);
	for (a = 0; a < i; a++) (o = t[a]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o != "object" || o.constructor === String ? o = S[a] = b(null, o) : g(o) ? o = S[a] = b(x, { children: o }) : o.constructor === f && o.__b ? o = S[a] = b(o.type, o.props, o.key, o.ref, o.__v) : S[a] = o, c = a + v, o.__ = e, o.__b = e.__b + 1, s = null, ~(l = o.__i = ee(o, n, c, _)) && (_--, (s = n[l]) && (s.__u |= 2)), s && s.__v ? (o.__u |= 16, l == c - 1 ? v-- : l == c + 1 ? v++ : l != c && (l > c ? v-- : v++, y = 1)) : (~l || (i > h ? v-- : i < h && v++), typeof o.type != "function" && (o.__u |= 4))) : S[a] = null;
	if (y) {
		for (u = [], d = [], a = 0; a < i; a++) if ((o = S[a]) && 16 & o.__u) {
			for (v = 0, p = u.length; v < p;) u[m = v + p >> 1] < o.__i ? v = m + 1 : p = m;
			u[v] = o.__i, d[a] = v + 1;
		}
		for (v = u.length; a--;) d[a] && (d[a] == v ? v-- : S[a].__u |= 4);
	}
	if (_) for (a = 0; a < h; a++) !(s = n[a]) || 2 & s.__u || (s.__e == r && (r = C(s)), ae(s, s));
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
function ee(e, t, n, r) {
	var i, a = e.key, o = e.type, s = t[n], c = s && !(2 & s.__u);
	if (s === null && a == null || c && a == s.key && o == s.type) return n;
	if (r > +!!c) {
		for (i = n - 1; i >= 0; i--) if ((s = t[i]) && !(2 & s.__u) && a == s.key && o == s.type) return i;
		for (i = n + 1; i < t.length; i++) if ((s = t[i]) && !(2 & s.__u) && a == s.key && o == s.type) return i;
	}
	return -1;
}
function te(e, t, n) {
	n ??= "", t[0] == "-" ? e.setProperty(t, n) : e[t] = n;
}
function j(e, t, n, r, i) {
	var a, o;
	if (t == "style") {
		if (typeof n == "string") e.style.cssText = n;
		else {
			if (typeof r == "string" && (e.style.cssText = r = ""), r) for (t in r) n && t in n || te(e.style, t);
			if (n) for (t in n) r && n[t] == r[t] || te(e.style, t, n[t]);
		}
	} else if (t[0] == "o" && t[1] == "n") typeof n != "function" && (n = null), typeof r != "function" && (r = null), (e.__e ||= {})[t] = n, n && r || (o = u[t] || (u[t] = M(t)), (e.__a ||= {})[t] = l, a = t != (t = t.replace(c, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), n ? e.addEventListener(t, o, a) : e.removeEventListener(t, o, a));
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
function M(e) {
	return function(n) {
		var r = this.__e;
		if (r) {
			if (r = r[e], n[s] == null) n[s] = l++;
			else if (n[s] < this.__a[e]) return;
			return r(t.event ? t.event(n) : n);
		}
	};
}
function N(e, n, r, i, a, o, s, c, l, u) {
	var d, p, h, _, b, w, T, E, D, k, A, ee, te, j, M, N, P, F, I = n.type;
	if (n.constructor !== f) return null;
	128 & r.__u && (l = 32 & r.__u, d = r.__c.__z) && (n.__u |= l, p = o = [], d.nodeType == 8 ? c = ne(d, o) : o.push(d), c = o[0] || c), (d = t.__b) && d(n);
	e: if (typeof I == "function") {
		h = s.length;
		try {
			if (E = n.props, D = (d = I.prototype) && d.render, k = (d = I.contextType) && i[d.__c], A = d ? k ? k.props.value : d.__ : i, (_ = r.__c) ? (n.__c = _, 2 & _.__g && (_.__g |= 1)) : (D ? n.__c = _ = new I(E, A) : (n.__c = _ = new S(E, A), _.constructor = I, _.render = oe), k && k.sub(_), _.state || (_.state = {}), _.__n = i, _.__g |= 8, _.__h = [], _.__k = []), D && (_.__s || (_.__s = _.state), I.getDerivedStateFromProps && (_.__s == _.state && (_.__s = v({}, _.__s)), v(_.__s, I.getDerivedStateFromProps(E, _.__s)))), b = _.props, w = _.state, _.__v = n, r.__c) {
				if (E !== b && D && !I.getDerivedStateFromProps && _.componentWillReceiveProps && _.componentWillReceiveProps(E, A), n.__v == r.__v && !(8 & _.__g) || !(4 & _.__g) && _.shouldComponentUpdate && !1 === _.shouldComponentUpdate(E, _.__s, A)) {
					n.__v != r.__v && (_.props = E, _.state = _.__s, _.__g &= -9), n.__e = r.__e, n.__k = r.__k, n.__k.some(function(e) {
						e && (e.__ = n);
					}), m.push.apply(_.__h, _.__k), _.__k = [], _.__h.length && s.push(_), c = C(r);
					break e;
				}
				_.componentWillUpdate && _.componentWillUpdate(E, _.__s, A), D && _.componentDidUpdate && _.__h.push(function() {
					_.componentDidUpdate(b, w, T);
				});
			} else D && !I.getDerivedStateFromProps && _.componentWillMount && _.componentWillMount(), D && _.componentDidMount && _.__h.push(_.componentDidMount);
			_.context = A, _.props = E, _.__P = e, _.__g &= -5, ee = t.__r, te = D ? 25 : 0;
			do
				_.__g &= -9, ee && ee(n), d = _.render(_.props, _.state = _.__s, _.context);
			while (8 & _.__g && ++te < 25);
			D && (m.push.apply(_.__h, _.__k), _.__k = []), _.state = _.__s, _.getChildContext && (i = v({}, i, _.getChildContext())), D && r.__c && _.getSnapshotBeforeUpdate && (T = _.getSnapshotBeforeUpdate(b, w)), j = d && d.type === x && d.key == null ? d.props.children : d, E.__P && (d = c, a = (e = E.__P).namespaceURI, l = o = null, r.props && r.props.__P != e && (r.__k.some(function(e) {
				e && ae(e, e);
			}), r.__k = null), c = r.__k ? C(r, 0) : null), c = O(e, g(j) ? j : [j], n, r, i, a, o, s, c, l, u), E.__P && (n.__e = null, c = d), n.__u &= -161, p && p.some(y), _.__h.length && s.push(_), 1 & _.__g && (_.__g &= -4);
		} catch (e) {
			if (s.length = h, n.__v = null, l || o) {
				if (e && e.then) {
					if (n.__u |= 128 | l, o) {
						for (~(P = o.indexOf(c || void 0)) || (P = o.length); (F = o[P - 1]) && F.nodeType == 8;) P--;
						for (; P < o.length; P++) if (F = o[P]) {
							if (o[P] = null, M) {
								if (F == N) break;
							} else {
								if (F.nodeType != 8) break;
								F.data.startsWith("$s") && (N = ne(M = F));
							}
						}
					}
					if (!M) {
						for (; c && c.nodeType == 8 && c.nextSibling;) c = c.nextSibling;
						M = c;
					}
					(d = ne(M = n.__c.__z || (n.__c.__z = M))) ? (n.__e = M, c = d) : n.__e = c, c &&= c.nextSibling;
				} else o && o.some(y);
			} else n.__e = r.__e;
			n.__k ||= r.__k || [], e && e.then || re(n), t.__e(e, n, r);
		}
	} else c = n.__e = ie(r.__e, n, r, i, a, o, s, l, u, e);
	return (d = t.diffed) && d(n), c;
}
function ne(e, t) {
	if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var n = 1; e = e.nextSibling;) {
		if (e.nodeType == 8) {
			if (e.data.startsWith("$s")) n++;
			else if (e.data.startsWith("/$s") && !--n) return e;
		}
		t && t.push(e);
	}
}
function re(e) {
	e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(re));
}
function P(e, n, r) {
	for (var i = 0; i < r.length;) F(r[i++], r[i++], r[i++]);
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
function ie(e, n, r, i, a, o, s, c, l, u) {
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
		for (d in T) b = T[d], d == "dangerouslySetInnerHTML" ? m = b : d == "children" || d in E || d == "value" && "defaultValue" in E || d == "checked" && "defaultChecked" in E || j(e, d, null, b, a);
		for (d in E) b = E[d], d == "children" ? v = b : d == "dangerouslySetInnerHTML" ? f = b : d == "value" ? x = b : d == "checked" ? S = b : c && typeof b != "function" || T[d] === b || j(e, d, b, T[d], a);
		f ? (c || m && (f.__html == m.__html || f.__html == e.innerHTML) || (e.innerHTML = f.__html), n.__k = []) : (m && (e.textContent = ""), (D == "foreignObject" || a == "http://www.w3.org/1998/Math/MathML" && h.test(D)) && (a = "http://www.w3.org/1999/xhtml"), O(u, g(v) ? v : [v], n, r, i, a, o, s, o ? o[0] : r.__k && C(r, 0), c, l), o && o.some(y)), c && D != "textarea" || (d = "value", D == "progress" && x == null ? e.removeAttribute(d) : x == null || x === e[d] && (D != "progress" || x) || j(e, d, x, T[d], a), d = "checked", S != null && S != e[d] && j(e, d, S, T[d], a));
	} else T === E || c && e.data == E || (e.data = E);
	return e;
}
function F(e, n, r, i) {
	try {
		typeof e == "function" ? n ? n.__x = e(n) || 1 : (i &&= i.__c || i.__e) && (n = i.__x) && (i.__x = null, typeof n == "function" ? n() : e(null)) : e.current = n;
	} catch (e) {
		t.__e(e, r);
	}
}
function ae(e, n, r) {
	var i, a, o, s;
	if (t.unmount && t.unmount(e), !(i = e.ref) || i.current && i.current != e.__e || F(i, null, n, e), i = e.__c) {
		if (i.componentWillUnmount) try {
			i.componentWillUnmount();
		} catch (e) {
			t.__e(e, n);
		}
		i.__P = i.__n = null;
	}
	if (i = e.__k) for (s = 0; s < i.length; s++) i[s] && ae(i[s], n, typeof e.type != "function" || r && !e.props.__P);
	!r && (i = e.__c) && (i = i.__z) && (a = ne(i, o = [])) && (i == e.__e && o.some(y), y(a), y(i)), r || y(e.__e), e.__e = e.__c = e.__ = null;
}
function oe(e, t, n) {
	return this.constructor(e, n);
}
function I(e, n) {
	var r, i, a, o;
	t.__ && t.__(e, n), n.nodeType == 9 && (n = n.documentElement), i = (r = e && 32 & e.__u) ? null : n.__k, n.__k = b(x, { children: [e] }), a = [], o = [], N(n, n.__k, i || p, p, n.namespaceURI, i ? null : n.firstChild ? _.call(n.childNodes) : null, a, i ? i.__e : n.firstChild, r, o), P(a, n.__k, o), n.__k.props.children = null;
}
function se(e) {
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
function ce(e) {
	return e.children;
}
function le(e, t) {
	return b(ce, {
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
var ue = "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial}::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial}}}@layer host-reset{:host{all:initial}}@layer theme{:root,:host{--font-sans:system-ui, \"Segoe UI\", Roboto, sans-serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-white:#fff;--spacing:4px;--text-xs:12px;--text-xs--line-height:calc(1 / .75);--text-lg:18px;--text-lg--line-height:calc(1.75 / 1.125);--font-weight-semibold:600;--font-weight-bold:700;--leading-tight:1.25;--leading-snug:1.375;--radius-md:6px;--radius-lg:8px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--color-panel:#151c2e;--color-titlebar:#26345a;--color-field:#121a2e;--color-hover:#1c2744;--color-selected:#2b3d6b;--color-edge:#44527a;--color-line:#33406a;--color-code:#0f1627;--color-ink:#dbe2f2;--color-bright:#f4f6fb;--color-label:#b9c6e6;--color-muted:#8fa0c8;--color-bad:#f0a0a8;--color-hub:#101626;--color-wheel:#1c2740;--color-rim:#becdeb;--color-accent:#f0c24f;--color-accent-ink:#2a1f00;--color-accent-rim:#fff6d8;--color-error:#5a1f24;--color-error-rim:#c96a72;--animate-pop:pop 90ms ease-out}}@layer base{*,:after,:before{box-sizing:border-box;border:0 solid;margin:0;padding:0}::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}button,select,input:where([type=text],[type=search],[type=number]){border-style:var(--tw-border-style);border-width:1px;border-color:var(--color-edge);background-color:var(--color-field);padding-inline:calc(var(--spacing) * 1.5);padding-block:var(--spacing);font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height));color:var(--color-ink);border-radius:.25rem}button{cursor:pointer}@media (hover:hover){button:hover{background-color:var(--color-hover)}}button:disabled{cursor:default;opacity:.4}}@layer components;@layer utilities{.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.inset-0{inset:0}.top-0{top:0}.top-1\\/2{top:50%}.bottom-24{bottom:calc(var(--spacing) * 24)}.left-0{left:0}.left-1\\/2{left:50%}.z-10{z-index:10}.container{width:100%}@media (min-width:40rem){.container{max-width:40rem}}@media (min-width:48rem){.container{max-width:48rem}}@media (min-width:64rem){.container{max-width:64rem}}@media (min-width:80rem){.container{max-width:80rem}}@media (min-width:96rem){.container{max-width:96rem}}.m-2{margin:calc(var(--spacing) * 2)}.mx-auto{margin-inline:auto}.my-2{margin-block:calc(var(--spacing) * 2)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mb-0\\.5{margin-bottom:calc(var(--spacing) * .5)}.mb-1\\.5{margin-bottom:calc(var(--spacing) * 1.5)}.mb-2{margin-bottom:calc(var(--spacing) * 2)}.ml-auto{margin-left:auto}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.table{display:table}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-8{width:calc(var(--spacing) * 8);height:calc(var(--spacing) * 8)}.size-70{width:calc(var(--spacing) * 70);height:calc(var(--spacing) * 70)}.size-\\[62\\%\\]{width:62%;height:62%}.h-62\\.5{height:calc(var(--spacing) * 62.5)}.max-h-37\\.5{max-height:calc(var(--spacing) * 37.5)}.max-h-50{max-height:calc(var(--spacing) * 50)}.max-h-\\[92vh\\]{max-height:92vh}.min-h-full{min-height:100%}.w-3\\/5{width:60%}.w-4{width:calc(var(--spacing) * 4)}.w-11{width:calc(var(--spacing) * 11)}.w-16{width:calc(var(--spacing) * 16)}.w-27{width:calc(var(--spacing) * 27)}.w-225{width:calc(var(--spacing) * 225)}.w-full{width:100%}.max-w-\\[80vw\\]{max-width:80vw}.max-w-\\[96vw\\]{max-width:96vw}.max-w-full{max-width:100%}.min-w-0{min-width:0}.flex-1{flex:1}.flex-none{flex:none}.-translate-1\\/2{--tw-translate-x:calc(calc(1 / 2 * 100%) * -1);--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-x-1\\/2{--tw-translate-x:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.scale-110{--tw-scale-x:110%;--tw-scale-y:110%;--tw-scale-z:110%;scale:var(--tw-scale-x) var(--tw-scale-y)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.animate-pop{animation:var(--animate-pop)}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.resize{resize:both}.grid-cols-\\[250px_300px_minmax\\(0\\,1fr\\)\\]{grid-template-columns:250px 300px minmax(0,1fr)}.flex-col{flex-direction:column}.place-items-center{place-items:center}.items-center{align-items:center}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.gap-0\\.5{gap:calc(var(--spacing) * .5)}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3\\.5{gap:calc(var(--spacing) * 3.5)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.rounded{border-radius:.25rem}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-edge{border-color:var(--color-edge)}.border-error-rim{border-color:var(--color-error-rim)}.border-line{border-color:var(--color-line)}.border-rim\\/30{border-color:#becdeb4d}@supports (color:color-mix(in lab, red, red)){.border-rim\\/30{border-color:color-mix(in oklab, var(--color-rim) 30%, transparent)}}.border-rim\\/50{border-color:#becdeb80}@supports (color:color-mix(in lab, red, red)){.border-rim\\/50{border-color:color-mix(in oklab, var(--color-rim) 50%, transparent)}}.border-white{border-color:var(--color-white)}.border-white\\/30{border-color:#ffffff4d}@supports (color:color-mix(in lab, red, red)){.border-white\\/30{border-color:color-mix(in oklab, var(--color-white) 30%, transparent)}}.bg-accent{background-color:var(--color-accent)}.bg-code{background-color:var(--color-code)}.bg-error{background-color:var(--color-error)}.bg-field{background-color:var(--color-field)}.bg-hub\\/95{background-color:#101626f2}@supports (color:color-mix(in lab, red, red)){.bg-hub\\/95{background-color:color-mix(in oklab, var(--color-hub) 95%, transparent)}}.bg-panel{background-color:var(--color-panel)}.bg-selected{background-color:var(--color-selected)}.bg-titlebar{background-color:var(--color-titlebar)}.bg-transparent{background-color:#0000}.bg-wheel\\/90{background-color:#1c2740e6}@supports (color:color-mix(in lab, red, red)){.bg-wheel\\/90{background-color:color-mix(in oklab, var(--color-wheel) 90%, transparent)}}.bg-cover{background-size:cover}.bg-center{background-position:50%}.fill-accent{fill:var(--color-accent)}.fill-hub\\/80{fill:#101626cc}@supports (color:color-mix(in lab, red, red)){.fill-hub\\/80{fill:color-mix(in oklab, var(--color-hub) 80%, transparent)}}.fill-wheel\\/90{fill:#1c2740e6}@supports (color:color-mix(in lab, red, red)){.fill-wheel\\/90{fill:color-mix(in oklab, var(--color-wheel) 90%, transparent)}}.stroke-accent-rim{stroke:var(--color-accent-rim)}.stroke-rim\\/25{stroke:#becdeb40}@supports (color:color-mix(in lab, red, red)){.stroke-rim\\/25{stroke:color-mix(in oklab, var(--color-rim) 25%, transparent)}}.stroke-rim\\/30{stroke:#becdeb4d}@supports (color:color-mix(in lab, red, red)){.stroke-rim\\/30{stroke:color-mix(in oklab, var(--color-rim) 30%, transparent)}}.p-0{padding:0}.p-1\\.5{padding:calc(var(--spacing) * 1.5)}.p-2{padding:calc(var(--spacing) * 2)}.p-3{padding:calc(var(--spacing) * 3)}.p-5{padding:calc(var(--spacing) * 5)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-3\\.5{padding-inline:calc(var(--spacing) * 3.5)}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-px{padding-block:1px}.pt-2{padding-top:calc(var(--spacing) * 2)}.pb-1\\.5{padding-bottom:calc(var(--spacing) * 1.5)}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.leading-\\[1\\.1\\]{--tw-leading:1.1;line-height:1.1}.leading-none{--tw-leading:1;line-height:1}.leading-snug{--tw-leading:var(--leading-snug);line-height:var(--leading-snug)}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.whitespace-pre-line{white-space:pre-line}.whitespace-pre-wrap{white-space:pre-wrap}.text-accent-ink{color:var(--color-accent-ink)}.text-bad{color:var(--color-bad)}.text-bright{color:var(--color-bright)}.text-ink{color:var(--color-ink)}.text-label{color:var(--color-label)}.text-muted{color:var(--color-muted)}.text-white{color:var(--color-white)}.accent-label{accent-color:var(--color-label)}.opacity-40{opacity:.4}.opacity-45{opacity:.45}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.transition-\\[fill\\]{transition-property:fill;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-50{--tw-duration:50ms;transition-duration:50ms}.duration-75{--tw-duration:75ms;transition-duration:75ms}.select-none{-webkit-user-select:none;user-select:none}.select-text{-webkit-user-select:text;user-select:text}:is(.\\*\\:flex-1>*){flex:1}@media (hover:hover){.hover\\:bg-hover:hover{background-color:var(--color-hover)}.hover\\:bg-selected:hover{background-color:var(--color-selected)}.hover\\:bg-transparent:hover{background-color:#0000}}@media (prefers-reduced-motion:reduce){.motion-reduce\\:animate-none{animation:none}}.\\[\\&\\>button\\]\\:px-1\\.5>button{padding-inline:calc(var(--spacing) * 1.5)}.\\[\\&\\>button\\]\\:py-px>button{padding-block:1px}}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-scale-x{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-y{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-z{syntax:\"*\";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@keyframes pop{0%{opacity:0;transform:scale(.72)}to{opacity:1;transform:scale(1)}}", de = /@property\s+(--[\w-]+)\s*\{([^}]*)\}/g, fe = /initial-value\s*:\s*([^;]+)/, pe = ue + "\n" + ((e) => {
	let t = [];
	for (let [, n, r] of e.matchAll(de)) {
		let e = r.match(fe);
		t.push(`${n}: ${e ? e[1].trim() : "initial"};`);
	}
	return t.length ? `@layer properties { :host, *, ::before, ::after, ::backdrop { ${t.join(" ")} } }` : "";
})(ue), L, R, me, he, ge = Object.is, _e = 0, ve = [], ye = [], z = t, be = z.__b, xe = z.__r, Se = z.diffed, Ce = z.__c, we = z.unmount, Te = z.__;
function Ee(e, t) {
	z.__h && z.__h(R, e, _e || t), _e = 0;
	var n = R.__H || (R.__H = {
		__: [],
		__h: []
	});
	return e >= n.__.length && n.__.push({}), n.__[e];
}
function B(e) {
	return _e = 1, De(Ie, e);
}
function De(e, t, n) {
	var r = Ee(L++, 2);
	if (r.t = e, !r.__c && (r.__ = [n ? n(t) : Ie(void 0, t), function(e) {
		var t = (r.__N || r.__)[0], n = r.t(t, e);
		ge(t, n) || (r.__N = [n, r.__[1]], r.__c.setState({}));
	}], r.__c = R, !R.__f)) {
		R.__f = !0;
		var i = R.shouldComponentUpdate;
		R.shouldComponentUpdate = function(e, t, n) {
			var r = this.__H;
			if (!r) return !0;
			var a = !1, o = this.props != e;
			if (r.__.some(function(e) {
				e.__N && (a = !0, ge(e.__[0], e.__N[0]) || (o = !0));
			}), i) {
				var s = i.call(this, e, t, n);
				return a ? s || o : s;
			}
			return !a || o;
		};
	}
	return r.__;
}
function V(e, t) {
	var n = Ee(L++, 3);
	!z.__s && Fe(n.__H, t) && (n.__P = !0, n.__ = e, n.u = t, R.__H.__h.push(n));
}
function H(e) {
	return _e = 5, Oe(function() {
		return { current: e };
	}, []);
}
function Oe(e, t) {
	var n = Ee(L++, 7);
	return Fe(n.__H, t) && (n.__ = e(), n.__H = t), n.__;
}
function ke(e) {
	var t = R.context[e.__c], n = Ee(L++, 9);
	return n.c = e, t ? (n.__ ?? (n.__ = !0, t.sub(R)), t.props.value) : e.__;
}
function Ae() {
	var e;
	do {
		for (; e = ye.shift();) try {
			U(e);
		} catch (t) {
			z.__e(t, { __: (e = e.__P) && e.__v });
		}
		for (; e = ve.shift();) {
			var t = e.__H;
			if (e.__P && t) try {
				t.__h.some(U), t.__h.some(Pe), t.__h = [];
			} catch (n) {
				t.__h = [], z.__e(n, e.__v);
			}
		}
	} while (ye.length);
}
z.__b = function(e) {
	R = null, be && be(e);
}, z.__ = function(e, t) {
	e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Te && Te(e, t);
}, z.__r = function(e) {
	xe && xe(e), L = 0;
	var t = (R = e.__c).__H;
	t && (me == R ? R.__h = [] : (t.__h.some(U), t.__h.some(Pe), L = 0), t.__h = [], t.__.some(function(e) {
		e.__N && (e.__ = e.__N), e.u = e.__N = void 0;
	})), me = R;
}, z.diffed = function(e) {
	Se && Se(e);
	var t = e.__c;
	t && t.__H && (t.__H.__h.length && Ne(ve.push(t)), t.__H.__.some(function(e) {
		e.u && (e.__H = e.u);
	})), me = R = null;
}, z.__c = function(e, t) {
	t.some(function(e) {
		try {
			e.__h.some(U), e.__h = e.__h.filter(function(e) {
				return !e.__ || Pe(e);
			});
		} catch (t) {
			e.__h = [function() {
				throw t;
			}];
		}
	}), Ce && Ce(e, t);
}, z.unmount = function(e) {
	we && we(e);
	var t, n, r = e.__c;
	r && r.__H && (r.__H.__.some(function(r) {
		try {
			if (r.__P && r.__c) {
				if (n === void 0) {
					for (n = e.__; n && (!n.__c || !n.__c.__P);) n = n.__;
					n &&= n.__c;
				}
				r.__P = n, Ne(ye.push(r));
			} else U(r);
		} catch (e) {
			t = e;
		}
	}), r.__H = void 0, t && z.__e(t, r.__v));
};
var je = typeof requestAnimationFrame == "function";
function Me(e) {
	var t, n = function() {
		clearTimeout(r), je && cancelAnimationFrame(t), setTimeout(e);
	}, r = setTimeout(n, 35);
	je && (t = requestAnimationFrame(n));
}
function Ne(e) {
	e != 1 && he == z.requestAnimationFrame || ((he = z.requestAnimationFrame) || Me)(Ae);
}
function U(e) {
	var t = R, n = e.__c;
	typeof n == "function" && (e.__c = void 0, n()), R = t;
}
function Pe(e) {
	var t = R;
	e.__c = e.__(), R = t;
}
function Fe(e, t) {
	return !e || e.length != t.length || t.some(function(t, n) {
		return !ge(t, e[n]);
	});
}
function Ie(e, t) {
	return typeof t == "function" ? t(e) : t;
}
// src/hooks.js
var Le = se(null), W = () => ke(Le), Re = (e) => {
	let t = e, n = /* @__PURE__ */ new Set(), r = {
		get: () => t,
		set: (e) => {
			e !== t && (t = e, n.forEach((e) => e(t)));
		},
		update: (e) => r.set(e(t)),
		subscribe: (e) => (n.add(e), () => n.delete(e))
	};
	return r;
}, ze = (e) => {
	let [t, n] = B(() => e.get());
	return V(() => (n(() => e.get()), e.subscribe((e) => n(() => e))), [e]), t;
}, Be = () => {
	let { store: e } = W(), [, t] = De((e) => e + 1, 0);
	return V(() => e.onChange(t), [e]), e;
}, Ve = () => De((e) => e + 1, 0)[1], He = () => {
	let e = H(null);
	return V(() => () => e.current && e.current(), []), (t, { threshold: n = 5, onMove: r, onDrop: i, onClick: a, onEnd: o }) => {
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
}, Ue = (e) => e.length >= 2 || /^\d+$/.test(e), We = (e, t = 40) => {
	let { bridge: n } = W(), [r, i] = B(null);
	return V(() => {
		if (i(null), !Ue(e)) return;
		let r = !0;
		return n.itemSearch(e, t).then((e) => r && i(e)), () => {
			r = !1;
		};
	}, [e, t]), r;
}, Ge = [
	"onMouseDown",
	"onMouseUp",
	"onClick",
	"onDblClick",
	"onContextMenu",
	"onWheel"
], Ke = () => {
	let { suspendInput: e } = W(), t = H(null), n = () => {
		t.current && t.current(), t.current = null;
	};
	V(() => n, []);
	let r = {
		onMouseEnter: () => {
			t.current ||= e();
		},
		onMouseLeave: n
	};
	for (let e of Ge) r[e] = (e) => e.stopPropagation();
	return r;
}, qe = (t) => e ? e instanceof Map ? e.get(t) || null : Array.isArray(e) ? e.find((e) => e && e.id === t) || null : e[t] || null : null, Je = (e) => typeof e == "string" ? e : e.name ?? e.displayName ?? e.Name ?? null, Ye = (e) => typeof e == "string" ? null : e.aegisName ?? null, G = (e) => {
	let t = qe(e);
	if (!t) return null;
	let n = Ye(t);
	return {
		id: e,
		name: Je(t) || null,
		aegisName: n ? String(n).toLowerCase() : null
	};
}, Xe = (e) => `item/${e}.bmp`, Ze = () => e ? e instanceof Map ? e.size : Array.isArray(e) ? e.length : Object.keys(e).length : 0, Qe = () => e ? (e instanceof Map ? [...e.keys()] : Array.isArray(e) ? e.map((e) => e && e.id) : Object.keys(e)).map((e) => G(Number(e))).filter((e) => e && e.name).sort((e, t) => e.name.localeCompare(t.name)) : [], $e = "radialmenu", et = (e) => new Promise((t) => setTimeout(t, e)), tt = (e) => {
	let t = String(e || "").trim();
	return !t || t === "-" ? [] : t.split("|").map((e) => {
		let [t, n, ...r] = e.split(":"), i = r.join(":").replace(/_/g, " ").trim();
		return {
			id: Number(t),
			level: Number(n),
			name: i || null
		};
	}).filter((e) => e.id > 0 && e.level > 0);
}, nt = (e) => {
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
}, rt = (e) => {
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
	}, t.askServer = (t, n = 4e3) => !e.server || typeof e.server.request != "function" ? Promise.reject(/* @__PURE__ */ Error("api.server.request is missing")) : e.server.request($e, t, { timeout: n }), t.refreshSkills = () => (t.skillsRequest ||= t.askServer("skills").then((e) => (t.skills = tt(e).map((e) => ({
		...e,
		name: (G(e.id) || {}).name || e.name || `Skill #${e.id}`
	})).sort((e, t) => e.name.localeCompare(t.name)), t.skillsError = null, t.skills)).catch((e) => (t.skillsError = e && e.message || String(e), t.skills)).finally(() => {
		t.skillsRequest = null;
	}), t.skillsRequest), t.refreshItems = async (e) => {
		let n = [...new Set(e)].filter((e) => e > 0).slice(0, 16);
		if (n.length) try {
			let e = nt(await t.askServer("items " + n.join(" ")));
			for (let r of n) t.itemState.set(r, e.get(r) || {
				count: 0,
				idx: null
			});
			t.itemsError = null;
		} catch (e) {
			t.itemsError = e && e.message || String(e);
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
	}, t.skillName = (e) => (G(e) || {}).name || null;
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
		let s = (G(n) || {}).aegisName;
		if (!s || !e.screens || typeof e.screens.image != "function") return Promise.resolve(null);
		if (r.has(n)) return r.get(n);
		if (Date.now() - (i.get(n) || 0) < 15e3) return Promise.resolve(null);
		let c = Promise.resolve(e.screens.image(Xe(s))).then((e) => {
			t.lastIconResult = `${Xe(s)} -> ${o(e)}`;
			let r = a(e);
			return r || i.set(n, Date.now()), r;
		}).catch((e) => (t.lastIconResult = `${Xe(s)} -> ERROR ${e && e.message || e}`, i.set(n, Date.now()), null));
		return c.then((e) => {
			e || r.delete(n);
		}), r.set(n, c), c;
	};
	let s = (e) => (t.useLog.push({
		...e,
		at: (/* @__PURE__ */ new Date()).toISOString().slice(11, 23)
	}), t.useLog.length > 8 && t.useLog.shift(), e);
	return t.runCommand = (t) => {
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
	}, t.useViaHotbar = async (t, n, { slot: r, settleMs: i }) => {
		let a = e.actions;
		if (!a || typeof a.perform != "function") return {
			ok: !1,
			why: "api.actions.perform is missing"
		};
		let o = [], c = (e) => s({
			kind: t,
			candidateIds: n,
			attempts: o,
			...e
		});
		for (let e of n) try {
			if (await a.perform("shortcut:assign", {
				slot: r,
				kind: t,
				id: e
			}) === !1) {
				o.push(`assign ${t} ${e} refused`);
				continue;
			}
			return await et(i), await a.perform("shortcut", { index: r }) === !1 ? c({
				ok: !1,
				why: `shortcut ${r} was not dispatched`
			}) : c({
				ok: !0,
				via: `hotbar slot ${r} with ${t} ${e}`
			});
		} catch (n) {
			o.push(`assign ${t} ${e} threw: ${n && n.message || n}`);
		}
		return c({
			ok: !1,
			why: o.join("; ") || "nothing to assign"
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
		n.push("api: " + t.describeApi()), n.push("snapshot keys: " + t.describeSnapshot()), n.push(`charKey: ${t.charKey()}   api.server.command (macros): ${e.server && typeof e.server.command == "function" ? "yes" : "NO"}`), n.push(`skill data (skill-data.js): ${Ze()} skills`), n.push(`api.screens.image: ${e.screens && typeof e.screens.image == "function" ? "yes" : "NO"}   last icon result: ${t.lastIconResult || "none yet"}`);
		let r = await t.pingServer();
		r.alive ? n.push("server script: ANSWERING (ping ok)") : (n.push(`server script: NOT ANSWERING (${r.detail})`), n.push("  -> the script is not loaded, or @radialmenu is not bound. Look in the server log for \"radial-menu: loaded\"", "     and for script errors. Make sure only one script named RadialMenu exists, then restart the SERVER.", "     Without it there is no skill list, no item counts and no inventory indexes."));
		for (let e of ["skills", "items 501 502"]) try {
			let r = await t.askServer(e, 3e3);
			n.push(`reply to "${e}": ${String(r).slice(0, 200)}`);
		} catch (t) {
			n.push(`reply to "${e}": FAILED (${t && t.message || t})`);
		}
		if (n.push(`skills known: ${t.skills ? t.skills.length : "never answered"}  error: ${t.skillsError || "none"}`), n.push(`item state: ${JSON.stringify([...t.itemState])}  error: ${t.itemsError || "none"}`), n.push(`last use: ${t.lastUse ? JSON.stringify(t.lastUse) : "none yet"}`), t.skills) {
			let e = t.skills.filter((e) => !G(e.id)).map((e) => e.id);
			n.push(`learned skills missing from skill-data.js (${e.length}): ${e.join(",") || "none"}`);
		}
		return n.push("recent uses (oldest first):", ...t.useLog.map((e) => "  " + JSON.stringify(e))), n.join("\n");
	}, t;
}, it = Math.PI / 180, at = (e, t, n = -90) => n + 360 / t * e, ot = (e, t = 1) => {
	let n = 54 * t, r = 12 * t, i = 76 * t, a = 88 * t, o = e > 0 ? e * (n + r) / (2 * Math.PI) : 0, s = Math.max(a, o);
	return {
		slot: n,
		mid: s,
		inner: s - i / 2,
		outer: s + i / 2,
		size: Math.ceil((s + i / 2 + 12 * t) * 2)
	};
}, st = (e, t, n, r = 0, i = -90) => {
	if (n <= 0 || Math.hypot(e, t) < r) return -1;
	let a = Math.atan2(t, e) / it, o = 360 / n, s = (a - i + o / 2) % 360;
	return s < 0 && (s += 360), Math.floor(s / o) % n;
}, ct = (e, t, n) => Math.max(0, st(e, t, n + 1, 0)), lt = (e, t, n, r, i = 0) => {
	let a = (e) => i > 0 ? Math.asin(Math.min(1, i / 2 / e)) / it : 0, o = a(e), s = a(t), c = (e, t) => [e * Math.cos(t * it), e * Math.sin(t * it)];
	return {
		outerStart: c(t, n + s),
		outerEnd: c(t, r - s),
		innerEnd: c(e, r - o),
		innerStart: c(e, n + o),
		outerSpan: r - n - 2 * s,
		innerSpan: r - n - 2 * o
	};
}, ut = (e, t, n, r, i = 0) => {
	let a = lt(e, t, n, r, i), o = (e) => +e.toFixed(2), s = +(a.outerSpan > 180), c = +(a.innerSpan > 180);
	return `M${o(a.outerStart[0])} ${o(a.outerStart[1])} A${o(t)} ${o(t)} 0 ${s} 1 ${o(a.outerEnd[0])} ${o(a.outerEnd[1])} L${o(a.innerEnd[0])} ${o(a.innerEnd[1])} A${o(e)} ${o(e)} 0 ${c} 0 ${o(a.innerStart[0])} ${o(a.innerStart[1])} Z`;
}, dt = (e, t, n, r, i, a = 6) => {
	let o = n + a;
	return {
		x: Math.min(Math.max(e, o), Math.max(o, r - o)),
		y: Math.min(Math.max(t, o), Math.max(o, i - o))
	};
}, ft = (e, t, n) => {
	let r = e.slice();
	return [r[t], r[n]] = [r[n], r[t]], r;
}, pt = (e, t, n) => {
	let r = e.slice();
	return r.splice(Math.max(0, Math.min(r.length, t)), 0, n), r;
}, mt = "radial-menu", ht = "0.5.0", K = {
	hotkey: {
		code: "Backquote",
		key: "`",
		ctrl: !1,
		alt: !1,
		shift: !1
	},
	mode: "release",
	size: 100,
	deadZone: 28,
	driftDistance: 90,
	timeoutMs: 0,
	showLabels: !0,
	scratchSlot: 35,
	settleMs: 60,
	launcher: {
		right: 145,
		top: 118
	}
}, q = (e, t, n, r) => (e = Number(e), Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r), gt = (e) => {
	let t = e && typeof e == "object" ? e : {}, n = t.hotkey && typeof t.hotkey.code == "string" ? t.hotkey : K.hotkey, r = t.launcher && typeof t.launcher == "object" ? t.launcher : {};
	return {
		hotkey: {
			code: String(n.code),
			key: String(n.key ?? n.code),
			ctrl: !!n.ctrl,
			alt: !!n.alt,
			shift: !!n.shift
		},
		mode: t.mode === "drift" ? "drift" : "release",
		size: q(t.size, 60, 150, K.size),
		deadZone: q(t.deadZone, 10, 80, K.deadZone),
		driftDistance: q(t.driftDistance, 40, 250, K.driftDistance),
		timeoutMs: q(t.timeoutMs, 0, 1e4, 0),
		showLabels: t.showLabels !== !1,
		scratchSlot: Math.round(q(t.scratchSlot, 0, 35, K.scratchSlot)),
		settleMs: Math.round(q(t.settleMs, 0, 1e3, K.settleMs)),
		launcher: {
			right: q(r.right, 0, 4e3, K.launcher.right),
			top: q(r.top, 0, 4e3, K.launcher.top)
		}
	};
}, _t = (e) => {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		if (!r || r.type !== "skill" && r.type !== "item" && r.type !== "macro") continue;
		let e = Number(r.id), i = r.type + ":" + e;
		if (!(!Number.isInteger(e) || e <= 0 || t.has(i)) && (t.add(i), n.push({
			type: r.type,
			id: e,
			name: typeof r.name == "string" ? r.name.slice(0, 40) : void 0,
			level: r.type === "skill" && Number.isInteger(r.level) && r.level > 0 ? r.level : void 0
		}), n.length >= 16)) break;
	}
	return n;
}, vt = (e) => typeof e == "string" && e.length <= 100 && /^[@#]\S/.test(e), yt = (e) => {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		if (!r || typeof r != "object") continue;
		let e = Number(r.id), i = typeof r.name == "string" ? r.name.trim().slice(0, 24) : "", a = typeof r.command == "string" ? r.command.trim() : "";
		if (!Number.isInteger(e) || e <= 0 || t.has(e) || !i || !vt(a)) continue;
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
}, bt = (e) => e.reduce((e, t) => Math.max(e, t.id), 0) + 1, xt = (e, t) => e.code === t.code && !!e.ctrlKey === t.ctrl && !!e.altKey === t.alt && !!e.shiftKey === t.shift && !e.metaKey, St = (e) => {
	let t = e.key && e.key.length === 1 ? e.key.toUpperCase() : e.key || e.code;
	return [
		e.ctrl && "Ctrl",
		e.alt && "Alt",
		e.shift && "Shift",
		t === " " ? "Space" : t
	].filter(Boolean).join("+");
}, Ct = (e) => {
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
}, wt = (e, t = () => null) => {
	let n = Ct(e), r = gt(n.get("settings", null)), i = yt(n.get("macros", [])), a = [], o = null, s = /* @__PURE__ */ new Set(), c = (e) => s.forEach((t) => {
		try {
			t(e);
		} catch (e) {
			console.warn("[radial-menu] subscriber failed", e);
		}
	}), l = {
		backend: n.backend,
		get settings() {
			return r;
		},
		get loadout() {
			return a;
		},
		get loadoutKey() {
			return o;
		},
		get macros() {
			return i;
		},
		onChange(e) {
			return s.add(e), () => s.delete(e);
		},
		patchSettings(e) {
			r = gt({
				...r,
				...e
			}), n.set("settings", r), c("settings");
		},
		resetSettings() {
			r = gt({
				...K,
				launcher: r.launcher
			}), n.set("settings", r), c("settings");
		},
		setLauncher(e) {
			r = gt({
				...r,
				launcher: e
			}), n.set("settings", r);
		},
		setMacros(e) {
			i = yt(e), n.set("macros", i), c("macros");
		},
		ensureLoadout() {
			let e = t() || "unassigned";
			return e !== o && (o = e, a = _t(n.get("loadout:" + e, [])), c("loadout")), a;
		},
		setLoadout(e) {
			l.ensureLoadout(), a = _t(e), n.set("loadout:" + o, a), c("loadout");
		},
		addToLoadout(e, t) {
			let n = l.ensureLoadout();
			if (n.length >= 16) return "full";
			if (n.some((t) => t.type === e.type && t.id === e.id)) return "duplicate";
			let { type: r, id: i, name: a, level: o } = e;
			return l.setLoadout(pt(n, t ?? n.length, {
				type: r,
				id: i,
				name: a,
				level: o
			})), null;
		},
		removeFromLoadout(e) {
			l.setLoadout(l.loadout.filter((t, n) => n !== e));
		},
		swapInLoadout(e, t) {
			let n = l.loadout.length;
			e === t || e < 0 || t < 0 || e >= n || t >= n || l.setLoadout(ft(l.loadout, e, t));
		}
	};
	return l;
}, Tt = (e) => {
	let t = rt(e), n = wt(e, t.charKey), r = [], i = (e) => {
		typeof e == "function" && r.push(e);
	}, a = Re([]), o = 1, s = /* @__PURE__ */ new Set(), c = (e, t = !1, n = 1800) => {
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
				known: !n || n.count > 0
			};
		}
		let n = f().get(e.id);
		return {
			name: n && n.name || t.skillName(e.id) || p(e) || `Skill #${e.id}`,
			sub: n ? `Lv ${n.level}` : e.level ? `Lv ${e.level}` : "",
			known: !t.skills || !!n
		};
	}, g = (e) => {
		if (e.type !== "macro") return {
			type: e.type,
			id: e.id
		};
		let t = m(e.id);
		return t && t.icon || null;
	}, _ = (e) => e ? e.type === "item" ? t.itemIcon(e.id) : t.skillIcon(e.id) : Promise.resolve(null), v = () => n.loadout.filter((e) => e.type === "item").map((e) => e.id), y = () => Promise.all([t.refreshSkills(), t.refreshItems(v())]), b = Re({ open: !1 }), x = null, S = () => b.set({ open: !0 }), C = () => b.get().open && b.set({ open: !1 }), w = () => {
		b.get().open && (!x || x.isOpen()) ? C() : S();
	}, T = Re(null), E = Re(null), D = async () => (n.ensureLoadout(), [
		`Radial Menu ${ht}`,
		`window: ${x ? x.kind : "not built"}   storage: ${n.backend}`,
		`settings: ${JSON.stringify(n.settings)}`,
		`loadout (${n.loadoutKey}): ${JSON.stringify(n.loadout)}`,
		await t.report()
	].join("\n")), O = null;
	try {
		i(e.on("map:enter", () => {
			n.ensureLoadout(), y();
		})), i(e.on("item:use", () => {
			clearTimeout(O), O = setTimeout(() => t.refreshItems(v()), 900);
		})), i(e.on("server:event", ({ command: e, text: t } = {}) => {
			e === "radialmenu" && t === "open" && S();
		}));
	} catch (e) {
		console.warn(`[${mt}] event hookup failed`, e);
	}
	return i(() => clearTimeout(O)), {
		api: e,
		bridge: t,
		store: n,
		toast: c,
		toasts: a,
		suspendInput: l,
		typing: d,
		skillById: f,
		describeSlot: h,
		slotIcon: g,
		iconUrlFor: _,
		refreshData: y,
		settingsOpen: b,
		openSettings: S,
		closeSettings: C,
		toggleSettings: w,
		setSettingsWindow: (e) => {
			x = e;
		},
		capture: T,
		ghost: E,
		report: D,
		radial: null,
		dispose: () => {
			for (; r.length;) try {
				r.pop()();
			} catch {}
		}
	};
}, Et = (e, t) => {
	let { bridge: n, store: r } = e;
	return window.__RADIAL = {
		version: ht,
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
		get loadout() {
			return r.loadout;
		}
	}, () => {
		window.__RADIAL && window.__RADIAL.dispose === t && delete window.__RADIAL;
	};
}, J = (...e) => e.filter(Boolean).join(" "), Dt = Symbol.for("pv"), Ot = 0;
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
		constructor: Dt,
		__v: --Ot,
		__i: -1,
		__u: 0
	};
	return (a || o) && (u.__source = a, u.__self = o), t.vnode && t.vnode(u), u;
}
// src/components/settings/SettingsWindow.jsx
var kt = (e) => {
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
}, At = (e) => {
	let t = null;
	try {
		e.ui && typeof e.ui.window == "function" && (t = e.ui.window({
			id: "radial-menu",
			title: "Radial menu",
			width: 900,
			height: 600,
			resizable: !0
		}));
	} catch (e) {
		console.warn("[radial-menu] api.ui.window failed, using the built-in box", e);
	}
	let n = kt(t);
	if (!t || !n) return null;
	let r = document.createElement("div");
	r.style.cssText = "display:flex;flex-direction:column;min-height:100%;";
	let i = r.attachShadow({ mode: "open" }), a = document.createElement("style");
	a.textContent = pe;
	let o = document.createElement("div");
	o.style.cssText = "flex:1;display:flex;flex-direction:column;", i.append(a, o), n.append(r);
	let s = (...e) => {
		let n = e.map((e) => t[e]).find((e) => typeof e == "function");
		return n ? n.bind(t) : null;
	}, c = !1, l = s("show", "open"), u = s("hide", "close"), d = s("isOpen", "isVisible"), f = s("onClose");
	return {
		kind: "api.ui.window",
		mount: o,
		show: () => {
			c = !0, l && l();
		},
		hide: () => {
			c = !1, u && u();
		},
		isOpen: () => d ? !!d() : c,
		onClose: (e) => {
			f && f(() => {
				c = !1, e();
			});
		},
		destroy: () => r.remove()
	};
}, jt = ({ open: e, onClose: t, children: n }) => {
	let r = Ke();
	return /* @__PURE__ */ Y("div", {
		class: J("pointer-events-auto fixed top-1/2 left-1/2 max-h-[92vh] w-225 max-w-[96vw] -translate-1/2 flex-col overflow-auto rounded-lg border border-edge bg-panel text-ink", e ? "flex" : "hidden"),
		...r,
		children: [/* @__PURE__ */ Y("div", {
			class: "flex items-center justify-between bg-titlebar px-3 py-2 font-semibold",
			children: ["Radial menu", /* @__PURE__ */ Y("button", {
				class: "border-0 bg-transparent p-0 text-lg leading-none hover:bg-transparent",
				title: "Close",
				onClick: t,
				children: "×"
			})]
		}), n]
	});
}, Mt = ({ request: e, children: t }) => {
	let n = W(), [r, i] = B(void 0);
	return V(() => {
		e.open && r === void 0 && i(At(n.api));
	}, [e]), V(() => {
		if (r !== void 0) return r ? (r.onClose(n.closeSettings), n.setSettingsWindow(r), () => {
			n.setSettingsWindow(null), r.hide(), r.destroy();
		}) : (n.setSettingsWindow({
			kind: "built-in box",
			isOpen: () => n.settingsOpen.get().open
		}), () => n.setSettingsWindow(null));
	}, [r]), V(() => {
		r && (e.open ? r.show() : r.hide());
	}, [e, r]), r === void 0 ? null : r ? le(t, r.mount) : /* @__PURE__ */ Y(jt, {
		open: e.open,
		onClose: n.closeSettings,
		children: t
	});
}, Nt = se(null), Pt = () => ke(Nt), Ft = (e, t) => {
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
}, It = ({ onItemsChanged: e, children: t }) => {
	let { bridge: n, store: r, toast: i, suspendInput: a, ghost: o } = W(), s = H(null), c = He(), l = (t, a) => {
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
	return /* @__PURE__ */ Y(Nt.Provider, {
		value: {
			stage: s,
			pressToAdd: (e, t) => (n) => u(n, t, {
				onClick: () => l(e),
				onDrop: (t) => {
					let n = Ft(s.current, t);
					n.inside && l(e, ct(n.dx, n.dy, r.loadout.length));
				}
			}),
			pressToMove: (e, t) => (n) => u(n, t, { onDrop: (t) => {
				let n = Ft(s.current, t);
				if (!n.inside) return r.removeFromLoadout(e);
				let i = st(n.dx, n.dy, r.loadout.length, 0);
				i >= 0 && r.swapInLoadout(e, i);
			} })
		},
		children: t
	});
}, Lt = ({ title: e, children: t }) => /* @__PURE__ */ Y("section", {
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
}), Q = ({ children: e }) => /* @__PURE__ */ Y(Z, {
	class: "p-2",
	children: e
}), Rt = ({ used: e = !1, children: t, ...n }) => /* @__PURE__ */ Y("div", {
	class: J("flex cursor-pointer items-center gap-2 px-2 py-1 select-none hover:bg-hover", e && "opacity-45"),
	...n,
	children: t
}), zt = ({ children: e }) => /* @__PURE__ */ Y("span", {
	class: "ml-auto flex-none text-[11px] text-muted",
	children: e
}), Bt = "overflow-auto rounded border border-line bg-field", Vt = ({ tabs: e, value: t, onChange: n, class: r, children: i }) => /* @__PURE__ */ Y("div", {
	class: J("flex gap-1 *:flex-1", r),
	children: [e.map((e) => /* @__PURE__ */ Y("button", {
		class: J(t === e.id && "bg-selected"),
		onClick: () => n(e.id),
		children: e.label
	}, e.id)), i]
}), Ht = ({ value: e, onValue: t, onEnter: n, onCommit: r, onBlur: i, ...a }) => {
	let { typing: o } = W(), s = H(!1);
	return V(() => () => {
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
}, $ = ({ search: e, note: t, bad: n = !1, children: r }) => /* @__PURE__ */ Y(x, { children: [
	e ? /* @__PURE__ */ Y(Ht, {
		type: "search",
		class: "mb-1.5 w-full",
		value: e.value,
		onValue: e.onValue,
		placeholder: e.placeholder
	}) : null,
	/* @__PURE__ */ Y("div", {
		class: J("h-62.5", Bt),
		children: r
	}),
	/* @__PURE__ */ Y(Z, {
		bad: n,
		class: "mt-1.5",
		children: t
	})
] }), Ut = (e) => (String(e).replace(/[^A-Za-z0-9 ]/g, "").trim().slice(0, 2) || "?").toUpperCase(), Wt = (e, t) => `hsl(${(({
	item: 160,
	macro: 280
}[e] ?? 0) + t * 47) % 360} 42% 40%)`, Gt = (e) => {
	let { iconUrlFor: t } = W(), [n, r] = B(null), i = e ? e.type : null, a = e ? e.id : null;
	return V(() => {
		let e = !0;
		return r(null), t(i ? {
			type: i,
			id: a
		} : null).then((t) => e && r(t || null)).catch(() => {}), () => {
			e = !1;
		};
	}, [i, a]), n;
}, Kt = ({ type: e, id: t, name: n, icon: r, class: i, style: a }) => {
	let o = Gt(r);
	return /* @__PURE__ */ Y("div", {
		class: J("grid flex-none place-items-center rounded-full bg-cover bg-center font-bold text-white", i),
		style: {
			backgroundColor: Wt(e, t || 0),
			backgroundImage: o ? `url("${o}")` : "",
			...a
		},
		children: o ? null : Ut(n || "?")
	});
}, qt = ({ type: e, id: t, name: n, sub: r, level: i }) => {
	let { store: a } = W(), { pressToAdd: o } = Pt();
	return /* @__PURE__ */ Y(Rt, {
		used: a.loadout.some((n) => n.type === e && n.id === t),
		onMouseDown: o({
			type: e,
			id: t,
			name: n,
			level: i
		}, n),
		children: [
			/* @__PURE__ */ Y(Kt, {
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
			/* @__PURE__ */ Y(zt, { children: r })
		]
	});
}, Jt = () => {
	let { bridge: e } = W(), [t, n] = B(""), r = {
		value: t,
		onValue: n,
		placeholder: "Search learned skills"
	};
	if (!e.skills) return /* @__PURE__ */ Y($, {
		search: r,
		note: e.skillsError ? "The server script isn't answering, so there is no skill list. Open Diagnostics > Run check for what to look at." : "Asking the server for your skills…",
		bad: !0
	});
	let i = e.skills.filter((e) => G(e.id)), a = t.trim().toLowerCase(), o = i.filter((e) => !a || e.name.toLowerCase().includes(a)), s = e.skills.length - i.length;
	return /* @__PURE__ */ Y($, {
		search: r,
		note: "Click to add, or drag onto the wheel." + (s ? ` ${s} learned skill${s === 1 ? " is" : "s are"} hidden: passives, or not in skill-data.js.` : ""),
		children: o.length ? o.map((e) => /* @__PURE__ */ Y(qt, {
			type: "skill",
			id: e.id,
			name: e.name,
			sub: `Lv ${e.level}`,
			level: e.level
		}, e.id)) : /* @__PURE__ */ Y(Q, { children: "No matching skills." })
	});
}, Yt = () => {
	let { bridge: e } = W(), [t, n] = B(""), r = t.trim().toLowerCase(), i = We(r), a = {
		value: t,
		onValue: n,
		placeholder: "Search items by name or ID"
	};
	if (!Ue(r)) return /* @__PURE__ */ Y($, {
		search: a,
		note: "",
		children: /* @__PURE__ */ Y(Q, { children: "Type at least 2 letters, or an item ID." })
	});
	let o = "Items use the inventory, so the wheel greys out ones you have none of.";
	if (!i) return /* @__PURE__ */ Y($, {
		search: a,
		note: o
	});
	let s = i.slice();
	return /^\d+$/.test(r) && !s.some((e) => e.id === +r) && s.unshift({
		id: +r,
		name: (e.itemInfo(+r) || {}).name || `Item #${r}`
	}), /* @__PURE__ */ Y($, {
		search: a,
		note: o,
		children: s.length ? s.map((e) => /* @__PURE__ */ Y(qt, {
			type: "item",
			id: e.id,
			name: e.name,
			sub: `#${e.id}`
		}, e.id)) : /* @__PURE__ */ Y(Q, { children: "No matches. If you know the item ID, type it." })
	});
}, Xt = [{
	id: "skills",
	label: "Skills"
}, {
	id: "items",
	label: "Items"
}], Zt = 80, Qt = ({ type: e, id: t, name: n, onPick: r }) => /* @__PURE__ */ Y(Rt, {
	onClick: () => r({
		type: e,
		id: t
	}),
	children: [/* @__PURE__ */ Y(Kt, {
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
}), $t = ({ query: e, onPick: t }) => {
	let n = Oe(Qe, []).filter((t) => !e || t.name.toLowerCase().includes(e)).slice(0, Zt);
	return n.length ? n.map((e) => /* @__PURE__ */ Y(Qt, {
		type: "skill",
		id: e.id,
		name: e.name,
		onPick: t
	}, e.id)) : /* @__PURE__ */ Y(Q, { children: "No matching skills." });
}, en = ({ query: e, onPick: t }) => {
	let n = We(e);
	return Ue(e) ? n ? n.length ? n.map((e) => /* @__PURE__ */ Y(Qt, {
		type: "item",
		id: e.id,
		name: e.name,
		onPick: t
	}, e.id)) : /* @__PURE__ */ Y(Q, { children: "No matching items." }) : null : /* @__PURE__ */ Y(Q, { children: "Type at least 2 letters, or an item ID." });
}, tn = ({ onPick: e, onBack: t }) => {
	let [n, r] = B("skills"), [i, a] = B(""), o = i.trim().toLowerCase();
	return /* @__PURE__ */ Y($, {
		note: "Pick the picture this macro shows on the wheel.",
		children: [
			/* @__PURE__ */ Y(Vt, {
				class: "p-1.5",
				tabs: Xt,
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
				children: /* @__PURE__ */ Y(Ht, {
					type: "search",
					class: "w-full",
					placeholder: n === "skills" ? "Search all skills" : "Search items (2+ letters)",
					value: i,
					onValue: a
				})
			}),
			/* @__PURE__ */ Y(n === "skills" ? $t : en, {
				query: o,
				onPick: e
			}, n)
		]
	});
}, nn = ({ label: e, children: t }) => /* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("label", {
	class: "mb-0.5 block text-[11px] text-label",
	children: e
}), t] }), rn = ({ onDelete: e }) => {
	let [t, n] = B(!1);
	return /* @__PURE__ */ Y("button", {
		onClick: () => t ? e() : n(!0),
		children: t ? "Click again to delete" : "Delete"
	});
}, an = ({ draft: e, onChange: t, onChooseIcon: n, onDone: r }) => {
	let { store: i } = W(), [a, o] = B(""), s = () => {
		let t = e.name.trim(), n = e.command.trim();
		if (!t) return o("Give the macro a name.");
		if (!vt(n)) return o("The command must start with @ or # (like @autoloot) and be at most 100 characters.");
		let a = i.macros, s = e.id == null;
		if (s && a.length >= 50) return o("You can keep 50 macros at most.");
		let c = {
			id: s ? bt(a) : e.id,
			name: t,
			command: n,
			icon: e.icon
		};
		r(), i.setMacros(s ? [...a, c] : a.map((e) => e.id === c.id ? c : e));
	};
	return /* @__PURE__ */ Y($, {
		note: "",
		children: /* @__PURE__ */ Y("div", {
			class: "flex flex-col gap-2 p-2",
			children: [
				/* @__PURE__ */ Y("div", {
					class: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ Y(Kt, {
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
				/* @__PURE__ */ Y(nn, {
					label: "Name (shown on the wheel)",
					children: /* @__PURE__ */ Y(Ht, {
						class: "w-full",
						placeholder: "Autoloot",
						maxLength: 24,
						value: e.name,
						onValue: (e) => t({ name: e })
					})
				}),
				/* @__PURE__ */ Y(nn, {
					label: "Command",
					children: /* @__PURE__ */ Y(Ht, {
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
						e.id == null ? null : /* @__PURE__ */ Y(rn, { onDelete: () => {
							let t = e.id;
							i.setLoadout(i.loadout.filter((e) => e.type !== "macro" || e.id !== t)), i.setMacros(i.macros.filter((e) => e.id !== t)), r();
						} })
					]
				})
			]
		})
	});
}, on = ({ macro: e, used: t, onEdit: n }) => {
	let { pressToAdd: r } = Pt();
	return /* @__PURE__ */ Y(Rt, {
		used: t,
		onMouseDown: r({
			type: "macro",
			id: e.id,
			name: e.name
		}, e.name),
		children: [
			/* @__PURE__ */ Y(Kt, {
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
}, sn = ({ onEdit: e }) => {
	let { store: t } = W(), [n, r] = B(""), i = n.trim().toLowerCase(), a = new Set(t.loadout.filter((e) => e.type === "macro").map((e) => e.id)), o = t.macros.filter((e) => !i || e.name.toLowerCase().includes(i) || e.command.toLowerCase().includes(i)), s = t.macros.length ? "Click a macro to add it to the wheel, or drag it on. ✎ edits it." : "A macro sends a command, like @autoloot, when you pick it on the wheel.";
	return /* @__PURE__ */ Y($, {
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
		}), o.map((t) => /* @__PURE__ */ Y(on, {
			macro: t,
			used: a.has(t.id),
			onEdit: e
		}, t.id))]
	});
}, cn = {
	view: "list",
	draft: null
}, ln = ({ state: e, setState: t }) => e.view === "form" ? /* @__PURE__ */ Y(an, {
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
	onDone: () => t(cn)
}) : e.view === "icon" ? /* @__PURE__ */ Y(tn, {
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
}) : /* @__PURE__ */ Y(sn, { onEdit: (e) => t({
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
}) }), un = [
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
], dn = () => {
	let [e, t] = B("skills"), [n, r] = B(cn);
	return /* @__PURE__ */ Y(Lt, {
		title: "Add to the wheel",
		children: [
			/* @__PURE__ */ Y(Vt, {
				class: "mb-1.5",
				tabs: un,
				value: e,
				onChange: t
			}),
			e === "skills" ? /* @__PURE__ */ Y(Jt, {}) : null,
			e === "items" ? /* @__PURE__ */ Y(Yt, {}) : null,
			e === "macros" ? /* @__PURE__ */ Y(ln, {
				state: n,
				setState: r
			}) : null
		]
	});
}, fn = (e, t = 1) => ot(e, t).size, pn = (e) => `${e.type}:${e.id}`, mn = ({ slots: e, scale: t = 1, showLabels: n = !0, active: r = -1, idleText: i = "", interactive: a = !1, animate: o = !0, slotProps: s, style: c }) => {
	let { describeSlot: l, slotIcon: u } = W(), d = e.length, f = ot(d, t), p = f.size, m = p / 2, h = Math.max(8, f.inner - 5 * t), g = 360 / d, _ = f.slot * 1.12, v = f.slot * .7, y = e.map((e) => l(e)), b = a ? "pointer-events-auto cursor-grab" : "", x = r >= 0 ? y[r] : null, S = x ? x.name + (x.sub ? `\n${x.sub}` : "") : i;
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
					let i = at(n, d);
					return /* @__PURE__ */ Y("path", {
						class: J("transition-[fill] duration-50", n === r ? "fill-accent stroke-accent-rim" : "fill-wheel/90 stroke-rim/30", b),
						"stroke-width": "1.2",
						d: ut(f.inner, f.outer, i - g / 2, i + g / 2, 5 * t),
						...s ? s(n) : null
					}, pn(e));
				})]
			}),
			e.map((e, i) => {
				let a = y[i], o = at(i, d) * Math.PI / 180, c = i === r;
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
					children: [/* @__PURE__ */ Y(Kt, {
						type: e.type,
						id: e.id,
						name: a.name,
						icon: u(e),
						class: J("border transition-transform duration-75", c ? "scale-110 border-white" : "border-white/30"),
						style: {
							width: `${v}px`,
							height: `${v}px`,
							fontSize: `${13 * t}px`
						}
					}), n ? /* @__PURE__ */ Y("div", {
						class: "max-w-full truncate",
						children: a.name
					}) : null]
				}, pn(e));
			}),
			/* @__PURE__ */ Y("div", {
				class: "pointer-events-none absolute top-1/2 left-1/2 w-3/5 -translate-1/2 text-center text-xs leading-tight font-semibold whitespace-pre-line text-bright",
				children: S
			})
		]
	});
}, hn = 268, gn = "relative mx-auto size-70 overflow-hidden rounded-md border border-dashed border-edge", _n = () => {
	let { store: e, describeSlot: t } = W(), { stage: n, pressToMove: r } = Pt(), [i, a] = B(-1), o = e.loadout;
	if (!o.length) return /* @__PURE__ */ Y("div", {
		class: gn,
		ref: n,
		children: /* @__PURE__ */ Y("div", {
			class: "absolute inset-0 grid place-items-center p-5 text-center whitespace-pre-line text-muted",
			children: "Nothing on the wheel yet.\nClick or drag something in from the list."
		})
	});
	let s = e.settings.size / 100, c = fn(o.length, s);
	return /* @__PURE__ */ Y("div", {
		class: gn,
		ref: n,
		children: /* @__PURE__ */ Y("div", {
			class: "absolute top-1/2 left-1/2",
			style: {
				transform: `translate(-50%, -50%) scale(${Math.min(1, hn / c)})`,
				width: `${c}px`,
				height: `${c}px`
			},
			children: /* @__PURE__ */ Y(mn, {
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
}, vn = {
	item: "◻ ",
	macro: "▶ "
}, yn = () => {
	let { store: e, describeSlot: t } = W(), n = e.loadout;
	return n.length ? /* @__PURE__ */ Y("div", {
		class: J("mt-2 max-h-37.5", Bt),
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
						children: (vn[r.type] || "") + a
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
}, bn = () => {
	let { store: e } = W();
	return /* @__PURE__ */ Y(Lt, {
		title: "Wheel (this character)",
		children: [
			/* @__PURE__ */ Y(_n, {}),
			/* @__PURE__ */ Y(X, {
				class: "justify-between",
				children: [/* @__PURE__ */ Y("span", { children: [
					e.loadout.length,
					"/",
					16
				] }), /* @__PURE__ */ Y("button", {
					onClick: () => e.setLoadout([]),
					children: "Clear wheel"
				})]
			}),
			/* @__PURE__ */ Y(yn, {}),
			/* @__PURE__ */ Y(Z, {
				class: "mt-1.5",
				children: "Drag a slot to reorder, drag it off the wheel or right-click to remove. Or use ↑ ↓ ✕ above."
			})
		]
	});
}, xn = () => {
	let { store: e, capture: t } = W();
	return /* @__PURE__ */ Y("button", {
		class: "flex-1",
		onClick: () => t.set((t) => {
			t && e.patchSettings({ hotkey: t });
		}),
		children: ze(t) ? "Press a key… (Esc cancels)" : St(e.settings.hotkey)
	});
}, Sn = ({ label: e, setting: t, min: n, max: r, step: i, format: a }) => {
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
}, Cn = ({ setting: e, min: t, max: n, toStored: r = Number, fromStored: i = (e) => e }) => {
	let { store: a } = W(), [o, s] = B(null);
	return /* @__PURE__ */ Y(Ht, {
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
}, wn = () => {
	let { store: e } = W(), t = e.settings;
	return /* @__PURE__ */ Y(Lt, {
		title: "Settings",
		children: [
			/* @__PURE__ */ Y(X, {
				label: "Hotkey (hold)",
				children: /* @__PURE__ */ Y(xn, {})
			}),
			/* @__PURE__ */ Y(X, {
				label: "Use when",
				children: /* @__PURE__ */ Y("select", {
					class: "flex-1",
					value: t.mode,
					onChange: (t) => e.patchSettings({ mode: t.currentTarget.value }),
					children: [/* @__PURE__ */ Y("option", {
						value: "release",
						children: "Release the key"
					}), /* @__PURE__ */ Y("option", {
						value: "drift",
						children: "Drift far enough"
					})]
				})
			}),
			/* @__PURE__ */ Y(Sn, {
				label: "Size",
				setting: "size",
				min: 60,
				max: 150,
				step: 5,
				format: (e) => `${e}%`
			}),
			/* @__PURE__ */ Y(Sn, {
				label: "Dead zone",
				setting: "deadZone",
				min: 10,
				max: 80,
				step: 2,
				format: (e) => `${e}px`
			}),
			/* @__PURE__ */ Y(Sn, {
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
				children: [/* @__PURE__ */ Y(Cn, {
					setting: "scratchSlot",
					min: 0,
					max: 35
				}), /* @__PURE__ */ Y(Z, { children: "0-35, borrowed to fire things" })]
			}),
			/* @__PURE__ */ Y(X, {
				label: "Settle (ms)",
				title: "delay before it is pressed",
				children: [/* @__PURE__ */ Y(Cn, {
					setting: "settleMs",
					min: 0,
					max: 1e3
				}), /* @__PURE__ */ Y(Z, { children: "delay before it is pressed" })]
			}),
			/* @__PURE__ */ Y(X, {
				label: "Auto-hide (s)",
				children: [/* @__PURE__ */ Y(Cn, {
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
				children: "Each character has its own wheel. Settings are shared. The chosen hotbar slot is overwritten every time the wheel fires something."
			})
		]
	});
}, Tn = () => {
	let { report: e, toast: t } = W(), [n, r] = B("");
	return /* @__PURE__ */ Y("details", {
		class: "border-t border-line px-3 pt-2 pb-3",
		children: [
			/* @__PURE__ */ Y("summary", {
				class: "cursor-pointer text-label",
				children: "Diagnostics"
			}),
			/* @__PURE__ */ Y("pre", {
				class: "my-2 max-h-50 overflow-auto rounded bg-code p-2 font-mono text-[11px] leading-snug whitespace-pre-wrap select-text",
				children: n
			}),
			/* @__PURE__ */ Y("div", {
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
			})
		]
	});
}, En = 5e3, Dn = ({ open: e }) => {
	let t = W();
	Be();
	let n = Ve();
	return V(() => {
		if (!e) {
			t.typing.release();
			return;
		}
		let r = !0, i = () => r && n();
		t.store.ensureLoadout(), t.refreshData().then(i);
		let a = setInterval(() => t.bridge.refreshSkills().then(i), En);
		return () => {
			r = !1, clearInterval(a);
		};
	}, [e]), /* @__PURE__ */ Y(It, {
		onItemsChanged: n,
		children: /* @__PURE__ */ Y("div", {
			class: "min-h-full flex-1 bg-panel font-sans text-[13px] text-ink",
			children: [/* @__PURE__ */ Y("div", {
				class: "grid grid-cols-[250px_300px_minmax(0,1fr)] gap-3.5 p-3",
				children: [
					/* @__PURE__ */ Y(dn, {}),
					/* @__PURE__ */ Y(bn, {}),
					/* @__PURE__ */ Y(wn, {})
				]
			}), /* @__PURE__ */ Y(Tn, {})]
		})
	});
}, On = () => {
	let { ghost: e } = W(), t = ze(e);
	return t ? /* @__PURE__ */ Y("div", {
		class: "pointer-events-none fixed z-10 rounded bg-accent px-2 py-1 text-xs text-accent-ink",
		style: {
			left: `${t.x + 10}px`,
			top: `${t.y + 10}px`
		},
		children: t.label
	}) : null;
}, kn = () => {
	let { settingsOpen: e } = W(), t = ze(e);
	return /* @__PURE__ */ Y(x, { children: [/* @__PURE__ */ Y(Mt, {
		request: t,
		children: /* @__PURE__ */ Y(Dn, { open: t.open })
	}), /* @__PURE__ */ Y(On, {})] });
}, An = (e) => {
	let t = [document];
	for (let n = 0; n < t.length && t.length < 300; n++) {
		let r;
		try {
			r = t[n].querySelectorAll("*");
		} catch {
			continue;
		}
		for (let n of r) n.shadowRoot && n.shadowRoot !== e && t.push(n.shadowRoot);
	}
	return t;
}, jn = [
	"width",
	"height",
	"borderTopWidth",
	"borderTopStyle",
	"borderTopColor",
	"borderRadius",
	"backgroundColor",
	"backgroundImage",
	"color",
	"boxShadow",
	"backdropFilter",
	"opacity"
], Mn = (e) => {
	for (let t of An(e.getRootNode())) {
		let n = t.querySelector(".launcher");
		if (!n || n === e) continue;
		let r = window.getComputedStyle(n);
		if (/px$/.test(r.width)) {
			for (let t of jn) e.style[t] = r[t];
			return !0;
		}
	}
	return !1;
}, Nn = ({ right: e, top: t }) => ({
	right: Math.min(innerWidth - 28, Math.max(4, e)),
	top: Math.min(innerHeight - 28, Math.max(4, t))
}), Pn = () => /* @__PURE__ */ Y("svg", {
	class: "size-[62%]",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "1.8",
	"stroke-linecap": "round",
	children: [/* @__PURE__ */ Y("circle", {
		cx: "12",
		cy: "12",
		r: "3"
	}), /* @__PURE__ */ Y("path", { d: "M12 3v4M12 17v4M3 12h4M17 12h4" })]
}), Fn = () => {
	let { store: e, toggleSettings: t } = W(), n = Ke(), r = He(), i = H(null), [a, o] = B(() => Nn(e.settings.launcher));
	V(() => {
		let t = () => o(Nn(e.settings.launcher));
		window.addEventListener("resize", t);
		let n = e.onChange((e) => e === "settings" && t());
		return () => {
			window.removeEventListener("resize", t), n();
		};
	}, [e]), V(() => {
		let e = 0, t = setInterval(() => {
			(!i.current || Mn(i.current) || ++e > 20) && clearInterval(t);
		}, 1500);
		return () => clearInterval(t);
	}, []);
	let s = (n) => {
		n.stopPropagation();
		let s = n.clientX, c = n.clientY, l = i.current.getBoundingClientRect(), u = a;
		r(n, {
			onMove: (e) => {
				u = Nn({
					right: innerWidth - (l.right + e.clientX - s),
					top: l.top + e.clientY - c
				}), o(u);
			},
			onDrop: () => e.setLauncher(u),
			onClick: t
		});
	};
	return /* @__PURE__ */ Y("button", {
		ref: i,
		class: "launcher pointer-events-auto fixed grid size-6 place-items-center rounded-full border-rim/50 bg-wheel/90 p-0 text-ink hover:bg-selected",
		title: "Radial menu settings",
		style: {
			right: `${a.right}px`,
			top: `${a.top}px`
		},
		...n,
		onMouseDown: s,
		children: /* @__PURE__ */ Y(Pn, {})
	});
}, In = (e, t) => {
	let { bridge: n, store: r, toast: i } = e, a = r.macros.find((e) => e.id === t.id);
	if (!a) return i("That macro was deleted. Remove it from the wheel in the radial menu settings.", !0, 3e3);
	let o = n.runCommand(a.command);
	n.lastUse = {
		type: "macro",
		id: t.id,
		...o,
		at: (/* @__PURE__ */ new Date()).toISOString()
	}, i(o.ok ? `Sent ${a.command}` : `Couldn't send ${a.command}. See radial menu > Diagnostics.`, !o.ok, o.ok ? 1200 : 3500);
}, Ln = async (e, t) => {
	if (t.type === "macro") return In(e, t);
	let { bridge: n, store: r, toast: i, describeSlot: a } = e, o = a(t), s = {
		slot: r.settings.scratchSlot,
		settleMs: r.settings.settleMs
	}, c;
	if (t.type === "skill") {
		if (n.skills && !n.skills.some((e) => e.id === t.id)) return i(`${o.name} isn't learned`, !0);
		c = await n.useViaHotbar("skill", [t.id], s);
	} else {
		let e = n.itemState.get(t.id);
		if (e && e.idx != null || n.itemsError || (await n.refreshItems([t.id]), e = n.itemState.get(t.id)), !e) return i(`Can't ask the server where ${o.name} is. See radial menu > Diagnostics.`, !0, 3500);
		if (e.count <= 0) return i(`No ${o.name} left`, !0);
		if (e.idx == null) return i(`Couldn't find ${o.name} in your inventory. See radial menu > Diagnostics.`, !0, 3500);
		c = await n.useViaHotbar("item", [e.idx + 2], s), setTimeout(() => n.refreshItems([t.id]), 800);
	}
	n.lastUse = {
		type: t.type,
		id: t.id,
		...c,
		at: (/* @__PURE__ */ new Date()).toISOString()
	}, c.ok || i(`Couldn't use ${o.name}. See radial menu > Diagnostics.`, !0, 3500);
}, Rn = [
	"mousedown",
	"mouseup",
	"click",
	"dblclick",
	"auxclick",
	"contextmenu"
], zn = (e) => {
	e.preventDefault(), e.stopImmediatePropagation();
}, Bn = (e) => {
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
}, Vn = [
	"Shift",
	"Control",
	"Alt",
	"Meta"
], Hn = () => {
	let e = W(), [t, n] = B(null), [r, i] = B(-1), a = H({
		open: !1,
		held: !1,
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
	return V(() => {
		let { store: t, toast: r, suspendInput: o, capture: s } = e, c = () => t.settings, l = () => {
			let s = t.ensureLoadout();
			if (!s.length) {
				r("Radial menu is empty. Add skills or items in its settings (type @radial, or the ring button).");
				return;
			}
			e.refreshData();
			let l = c().size / 100, d = fn(s.length, l), f = dt(a.mouse.x, a.mouse.y, d / 2, innerWidth, innerHeight);
			a.slots = s.slice(), a.px = a.mouse.x, a.py = a.mouse.y, a.active = -1, a.open = !0, a.release = o(), Rn.forEach((e) => window.addEventListener(e, zn, !0)), c().timeoutMs > 0 && (a.timer = setTimeout(() => u(!1), c().timeoutMs)), i(-1), n({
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
			a.open = !1, clearTimeout(a.timer), Rn.forEach((e) => window.removeEventListener(e, zn, !0)), a.release && a.release(), a.release = null, n(null), r && Ln(e, r);
		}, d = (e) => {
			if (a.mouse.x = e.clientX, a.mouse.y = e.clientY, !a.open) return;
			let t = e.clientX - a.px, n = e.clientY - a.py, r = st(t, n, a.slots.length, c().deadZone);
			a.active = r, i(r), c().mode === "drift" && r >= 0 && Math.hypot(t, n) >= Math.max(c().driftDistance, c().deadZone + 10) && u(!0);
		}, f = (e) => {
			let t = s.get();
			if (t) {
				if (Vn.includes(e.key)) return;
				e.preventDefault(), e.stopImmediatePropagation(), s.set(null), t(e.key === "Escape" ? null : {
					code: e.code,
					key: e.key,
					ctrl: e.ctrlKey,
					alt: e.altKey,
					shift: e.shiftKey
				});
			} else a.open && e.key === "Escape" ? (e.preventDefault(), e.stopImmediatePropagation(), u(!1)) : xt(e, c().hotkey) && !Bn(e) && (e.preventDefault(), e.stopImmediatePropagation(), e.repeat || a.held || (a.held = !0, l()));
		}, p = (e) => {
			e.code === c().hotkey.code && a.held && (a.held = !1, e.preventDefault(), e.stopImmediatePropagation(), u(!0));
		}, m = () => {
			a.held = !1, u(!1);
		}, h = () => document.hidden && m();
		return window.addEventListener("keydown", f, !0), window.addEventListener("keyup", p, !0), window.addEventListener("mousemove", d, !0), window.addEventListener("blur", m), document.addEventListener("visibilitychange", h), e.radial = {
			isOpen: () => a.open,
			cancel: m
		}, () => {
			window.removeEventListener("keydown", f, !0), window.removeEventListener("keyup", p, !0), window.removeEventListener("mousemove", d, !0), window.removeEventListener("blur", m), document.removeEventListener("visibilitychange", h), m(), e.radial = null;
		};
	}, [e]), t ? /* @__PURE__ */ Y(mn, {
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
}, Un = () => {
	let { toasts: e } = W(), t = ze(e);
	return t.length ? /* @__PURE__ */ Y("div", {
		class: "fixed bottom-24 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5",
		children: t.map((e) => /* @__PURE__ */ Y("div", {
			class: J("max-w-[80vw] rounded-md border px-3.5 py-1.5 text-[13px]", e.isError ? "border-error-rim bg-error text-white" : "border-rim/30 bg-hub/95 text-bright"),
			children: e.message
		}, e.id))
	}) : null;
}, Wn = "radial-menu-host", Gn = (e) => {
	try {
		let t = document.createElement("div");
		t.textContent = `Radial Menu failed to start: ${e}`, t.style.cssText = "position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147483647;background:#5a1f24;color:#fff;padding:8px 14px;border-radius:6px;font:13px system-ui;max-width:90vw", document.body.append(t), setTimeout(() => t.remove(), 12e3);
	} catch {}
}, Kn = (e, t) => {
	if (!t || typeof t.on != "function") return console.error(`[${mt}] no Client API (second argument). Update the app.`), !1;
	let n = null, r = null, i = null, a = null, o = !1, s = () => {
		o = !0, document.removeEventListener("DOMContentLoaded", c), r && I(null, r), i && i.dispose(), a && a(), n && n.remove(), n = r = i = a = null;
	}, c = () => {
		if (!o) try {
			window.__RADIAL && window.__RADIAL.dispose && window.__RADIAL.dispose(), document.getElementById(Wn)?.remove(), n = document.createElement("div"), n.id = Wn, n.style.cssText = "position:fixed;inset:0;width:0;height:0;z-index:2147483000;";
			let e = n.attachShadow({ mode: "open" }), o = document.createElement("style");
			o.textContent = pe, e.append(o), r = document.createElement("div"), r.style.cssText = "position:fixed;inset:0;pointer-events:none;", e.append(r), document.body.append(n), i = Tt(t), a = Et(i, s), I(/* @__PURE__ */ Y(Le.Provider, {
				value: i,
				children: /* @__PURE__ */ Y(x, { children: [
					/* @__PURE__ */ Y(kn, {}),
					/* @__PURE__ */ Y(Fn, {}),
					/* @__PURE__ */ Y(Hn, {}),
					/* @__PURE__ */ Y(Un, {})
				] })
			}), r);
		} catch (e) {
			console.error(`[${mt}]`, e), Gn(e && e.message ? e.message : String(e));
		}
	};
	return document.body ? c() : document.addEventListener("DOMContentLoaded", c, { once: !0 }), s;
};
export { Kn as default };
