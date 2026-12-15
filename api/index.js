import { createRequire as __cr } from 'module'; const require = __cr(import.meta.url);

// server/router.ts
import { randomUUID as randomUUID2 } from "node:crypto";

// node_modules/@neondatabase/serverless/index.mjs
var Ro = Object.create;
var Ie = Object.defineProperty;
var Lo = Object.getOwnPropertyDescriptor;
var Bo = Object.getOwnPropertyNames;
var Fo = Object.getPrototypeOf;
var Mo = Object.prototype.hasOwnProperty;
var ko = (r, e, t) => e in r ? Ie(r, e, { enumerable: true, configurable: true, writable: true, value: t }) : r[e] = t;
var a = (r, e) => Ie(r, "name", { value: e, configurable: true });
var K = (r, e, t) => () => {
  if (t) throw t[0];
  try {
    return r && (e = r(r = 0)), e;
  } catch (n) {
    throw t = [n], n;
  }
};
var T = (r, e) => () => {
  try {
    return e || r((e = { exports: {} }).exports, e), e.exports;
  } catch (t) {
    throw e = 0, t;
  }
};
var se = (r, e) => {
  for (var t in e) Ie(r, t, { get: e[t], enumerable: true });
};
var Dn = (r, e, t, n) => {
  if (e && typeof e == "object" || typeof e == "function") for (let i of Bo(e)) !Mo.call(r, i) && i !== t && Ie(r, i, { get: () => e[i], enumerable: !(n = Lo(e, i)) || n.enumerable });
  return r;
};
var we = (r, e, t) => (t = r != null ? Ro(Fo(r)) : {}, Dn(e || !r || !r.__esModule ? Ie(t, "default", { value: r, enumerable: true }) : t, r));
var O = (r) => Dn(Ie({}, "__esModule", { value: true }), r);
var E = (r, e, t) => ko(r, typeof e != "symbol" ? e + "" : e, t);
var Nn = T((lt) => {
  "use strict";
  h();
  lt.byteLength = Uo;
  lt.toByteArray = Qo;
  lt.fromByteArray = Wo;
  var le = [], X = [], Oo = typeof Uint8Array < "u" ? Uint8Array : Array, qt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  for (Ae = 0, Qn = qt.length; Ae < Qn; ++Ae) le[Ae] = qt[Ae], X[qt.charCodeAt(Ae)] = Ae;
  var Ae, Qn;
  X[45] = 62;
  X[95] = 63;
  function qn(r) {
    var e = r.length;
    if (e % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var t = r.indexOf("=");
    t === -1 && (t = e);
    var n = t === e ? 0 : 4 - t % 4;
    return [t, n];
  }
  a(qn, "getLens");
  function Uo(r) {
    var e = qn(r), t = e[0], n = e[1];
    return (t + n) * 3 / 4 - n;
  }
  a(Uo, "byteLength");
  function Do(r, e, t) {
    return (e + t) * 3 / 4 - t;
  }
  a(Do, "_byteLength");
  function Qo(r) {
    var e, t = qn(r), n = t[0], i = t[1], s = new Oo(Do(r, n, i)), o = 0, u = i > 0 ? n - 4 : n, c;
    for (c = 0; c < u; c += 4) e = X[r.charCodeAt(c)] << 18 | X[r.charCodeAt(c + 1)] << 12 | X[r.charCodeAt(c + 2)] << 6 | X[r.charCodeAt(
      c + 3
    )], s[o++] = e >> 16 & 255, s[o++] = e >> 8 & 255, s[o++] = e & 255;
    return i === 2 && (e = X[r.charCodeAt(c)] << 2 | X[r.charCodeAt(
      c + 1
    )] >> 4, s[o++] = e & 255), i === 1 && (e = X[r.charCodeAt(c)] << 10 | X[r.charCodeAt(c + 1)] << 4 | X[r.charCodeAt(c + 2)] >> 2, s[o++] = e >> 8 & 255, s[o++] = e & 255), s;
  }
  a(Qo, "toByteArray");
  function qo(r) {
    return le[r >> 18 & 63] + le[r >> 12 & 63] + le[r >> 6 & 63] + le[r & 63];
  }
  a(qo, "tripletToBase64");
  function No(r, e, t) {
    for (var n, i = [], s = e; s < t; s += 3) n = (r[s] << 16 & 16711680) + (r[s + 1] << 8 & 65280) + (r[s + 2] & 255), i.push(qo(n));
    return i.join("");
  }
  a(No, "encodeChunk");
  function Wo(r) {
    for (var e, t = r.length, n = t % 3, i = [], s = 16383, o = 0, u = t - n; o < u; o += s) i.push(No(r, o, o + s > u ? u : o + s));
    return n === 1 ? (e = r[t - 1], i.push(le[e >> 2] + le[e << 4 & 63] + "==")) : n === 2 && (e = (r[t - 2] << 8) + r[t - 1], i.push(le[e >> 10] + le[e >> 4 & 63] + le[e << 2 & 63] + "=")), i.join("");
  }
  a(Wo, "fromByteArray");
});
var Wn = T((Nt) => {
  h();
  Nt.read = function(r, e, t, n, i) {
    var s, o, u = i * 8 - n - 1, c = (1 << u) - 1, l = c >> 1, f = -7, m = t ? i - 1 : 0, g = t ? -1 : 1, w = r[e + m];
    for (m += g, s = w & (1 << -f) - 1, w >>= -f, f += u; f > 0; s = s * 256 + r[e + m], m += g, f -= 8) ;
    for (o = s & (1 << -f) - 1, s >>= -f, f += n; f > 0; o = o * 256 + r[e + m], m += g, f -= 8) ;
    if (s === 0) s = 1 - l;
    else {
      if (s === c) return o ? NaN : (w ? -1 : 1) * (1 / 0);
      o = o + Math.pow(2, n), s = s - l;
    }
    return (w ? -1 : 1) * o * Math.pow(2, s - n);
  };
  Nt.write = function(r, e, t, n, i, s) {
    var o, u, c, l = s * 8 - i - 1, f = (1 << l) - 1, m = f >> 1, g = i === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, w = n ? 0 : s - 1, S = n ? 1 : -1, k = e < 0 || e === 0 && 1 / e < 0 ? 1 : 0;
    for (e = Math.abs(e), isNaN(e) || e === 1 / 0 ? (u = isNaN(e) ? 1 : 0, o = f) : (o = Math.floor(Math.log(e) / Math.LN2), e * (c = Math.pow(2, -o)) < 1 && (o--, c *= 2), o + m >= 1 ? e += g / c : e += g * Math.pow(2, 1 - m), e * c >= 2 && (o++, c /= 2), o + m >= f ? (u = 0, o = f) : o + m >= 1 ? (u = (e * c - 1) * Math.pow(2, i), o = o + m) : (u = e * Math.pow(2, m - 1) * Math.pow(2, i), o = 0)); i >= 8; r[t + w] = u & 255, w += S, u /= 256, i -= 8) ;
    for (o = o << i | u, l += i; l > 0; r[t + w] = o & 255, w += S, o /= 256, l -= 8) ;
    r[t + w - S] |= k * 128;
  };
});
var si = T((Be) => {
  "use strict";
  h();
  var Wt = Nn(), Re = Wn(), Hn = typeof Symbol == "function" && typeof Symbol.for == "function" ? /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom") : null;
  Be.Buffer = p;
  Be.SlowBuffer = Vo;
  Be.INSPECT_MAX_BYTES = 50;
  var ft = 2147483647;
  Be.kMaxLength = ft;
  p.TYPED_ARRAY_SUPPORT = Ho();
  !p.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
  function Ho() {
    try {
      let r = new Uint8Array(1), e = { foo: a(function() {
        return 42;
      }, "foo") };
      return Object.setPrototypeOf(e, Uint8Array.prototype), Object.setPrototypeOf(r, e), r.foo() === 42;
    } catch {
      return false;
    }
  }
  a(Ho, "typedArraySupport");
  Object.defineProperty(p.prototype, "parent", { enumerable: true, get: a(function() {
    if (p.isBuffer(this)) return this.buffer;
  }, "get") });
  Object.defineProperty(p.prototype, "offset", { enumerable: true, get: a(function() {
    if (p.isBuffer(
      this
    )) return this.byteOffset;
  }, "get") });
  function pe(r) {
    if (r > ft) throw new RangeError('The value "' + r + '" is invalid for option "size"');
    let e = new Uint8Array(r);
    return Object.setPrototypeOf(e, p.prototype), e;
  }
  a(pe, "createBuffer");
  function p(r, e, t) {
    if (typeof r == "number") {
      if (typeof e == "string") throw new TypeError(
        'The "string" argument must be of type string. Received type number'
      );
      return Gt(r);
    }
    return Kn(r, e, t);
  }
  a(p, "Buffer");
  p.poolSize = 8192;
  function Kn(r, e, t) {
    if (typeof r == "string") return $o(r, e);
    if (ArrayBuffer.isView(r)) return Go(r);
    if (r == null) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof r);
    if (fe(r, ArrayBuffer) || r && fe(r.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (fe(r, SharedArrayBuffer) || r && fe(
      r.buffer,
      SharedArrayBuffer
    ))) return jt(r, e, t);
    if (typeof r == "number") throw new TypeError('The "value" argument must not be of type number. Received type number');
    let n = r.valueOf && r.valueOf();
    if (n != null && n !== r) return p.from(n, e, t);
    let i = Ko(r);
    if (i) return i;
    if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof r[Symbol.toPrimitive] == "function") return p.from(r[Symbol.toPrimitive]("string"), e, t);
    throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof r);
  }
  a(Kn, "from");
  p.from = function(r, e, t) {
    return Kn(r, e, t);
  };
  Object.setPrototypeOf(
    p.prototype,
    Uint8Array.prototype
  );
  Object.setPrototypeOf(p, Uint8Array);
  function Vn(r) {
    if (typeof r != "number") throw new TypeError(
      '"size" argument must be of type number'
    );
    if (r < 0) throw new RangeError('The value "' + r + '" is invalid for option "size"');
  }
  a(Vn, "assertSize");
  function jo(r, e, t) {
    return Vn(r), r <= 0 ? pe(r) : e !== void 0 ? typeof t == "string" ? pe(r).fill(e, t) : pe(r).fill(e) : pe(r);
  }
  a(jo, "alloc");
  p.alloc = function(r, e, t) {
    return jo(r, e, t);
  };
  function Gt(r) {
    return Vn(r), pe(r < 0 ? 0 : Kt(r) | 0);
  }
  a(Gt, "allocUnsafe");
  p.allocUnsafe = function(r) {
    return Gt(
      r
    );
  };
  p.allocUnsafeSlow = function(r) {
    return Gt(r);
  };
  function $o(r, e) {
    if ((typeof e != "string" || e === "") && (e = "utf8"), !p.isEncoding(e)) throw new TypeError("Unknown encoding: " + e);
    let t = zn(r, e) | 0, n = pe(t), i = n.write(
      r,
      e
    );
    return i !== t && (n = n.slice(0, i)), n;
  }
  a($o, "fromString");
  function Ht(r) {
    let e = r.length < 0 ? 0 : Kt(r.length) | 0, t = pe(e);
    for (let n = 0; n < e; n += 1) t[n] = r[n] & 255;
    return t;
  }
  a(Ht, "fromArrayLike");
  function Go(r) {
    if (fe(r, Uint8Array)) {
      let e = new Uint8Array(r);
      return jt(e.buffer, e.byteOffset, e.byteLength);
    }
    return Ht(r);
  }
  a(Go, "fromArrayView");
  function jt(r, e, t) {
    if (e < 0 || r.byteLength < e) throw new RangeError('"offset" is outside of buffer bounds');
    if (r.byteLength < e + (t || 0)) throw new RangeError('"length" is outside of buffer bounds');
    let n;
    return e === void 0 && t === void 0 ? n = new Uint8Array(r) : t === void 0 ? n = new Uint8Array(r, e) : n = new Uint8Array(
      r,
      e,
      t
    ), Object.setPrototypeOf(n, p.prototype), n;
  }
  a(jt, "fromArrayBuffer");
  function Ko(r) {
    if (p.isBuffer(r)) {
      let e = Kt(r.length) | 0, t = pe(e);
      return t.length === 0 || r.copy(t, 0, 0, e), t;
    }
    if (r.length !== void 0) return typeof r.length != "number" || zt(r.length) ? pe(0) : Ht(r);
    if (r.type === "Buffer" && Array.isArray(r.data)) return Ht(r.data);
  }
  a(Ko, "fromObject");
  function Kt(r) {
    if (r >= ft) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + ft.toString(16) + " bytes");
    return r | 0;
  }
  a(Kt, "checked");
  function Vo(r) {
    return +r != r && (r = 0), p.alloc(+r);
  }
  a(Vo, "SlowBuffer");
  p.isBuffer = a(function(e) {
    return e != null && e._isBuffer === true && e !== p.prototype;
  }, "isBuffer");
  p.compare = a(function(e, t) {
    if (fe(e, Uint8Array) && (e = p.from(e, e.offset, e.byteLength)), fe(t, Uint8Array) && (t = p.from(t, t.offset, t.byteLength)), !p.isBuffer(e) || !p.isBuffer(t)) throw new TypeError(
      'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
    );
    if (e === t) return 0;
    let n = e.length, i = t.length;
    for (let s = 0, o = Math.min(n, i); s < o; ++s) if (e[s] !== t[s]) {
      n = e[s], i = t[s];
      break;
    }
    return n < i ? -1 : i < n ? 1 : 0;
  }, "compare");
  p.isEncoding = a(function(e) {
    switch (String(e).toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "latin1":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return true;
      default:
        return false;
    }
  }, "isEncoding");
  p.concat = a(function(e, t) {
    if (!Array.isArray(e)) throw new TypeError(
      '"list" argument must be an Array of Buffers'
    );
    if (e.length === 0) return p.alloc(0);
    let n;
    if (t === void 0)
      for (t = 0, n = 0; n < e.length; ++n) t += e[n].length;
    let i = p.allocUnsafe(t), s = 0;
    for (n = 0; n < e.length; ++n) {
      let o = e[n];
      if (fe(o, Uint8Array)) s + o.length > i.length ? (p.isBuffer(o) || (o = p.from(o)), o.copy(i, s)) : Uint8Array.prototype.set.call(i, o, s);
      else if (p.isBuffer(o)) o.copy(i, s);
      else throw new TypeError('"list" argument must be an Array of Buffers');
      s += o.length;
    }
    return i;
  }, "concat");
  function zn(r, e) {
    if (p.isBuffer(r)) return r.length;
    if (ArrayBuffer.isView(r) || fe(r, ArrayBuffer)) return r.byteLength;
    if (typeof r != "string") throw new TypeError(
      'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof r
    );
    let t = r.length, n = arguments.length > 2 && arguments[2] === true;
    if (!n && t === 0) return 0;
    let i = false;
    for (; ; ) switch (e) {
      case "ascii":
      case "latin1":
      case "binary":
        return t;
      case "utf8":
      case "utf-8":
        return $t(r).length;
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return t * 2;
      case "hex":
        return t >>> 1;
      case "base64":
        return ii(r).length;
      default:
        if (i) return n ? -1 : $t(r).length;
        e = ("" + e).toLowerCase(), i = true;
    }
  }
  a(zn, "byteLength");
  p.byteLength = zn;
  function zo(r, e, t) {
    let n = false;
    if ((e === void 0 || e < 0) && (e = 0), e > this.length || ((t === void 0 || t > this.length) && (t = this.length), t <= 0) || (t >>>= 0, e >>>= 0, t <= e)) return "";
    for (r || (r = "utf8"); ; ) switch (r) {
      case "hex":
        return sa(this, e, t);
      case "utf8":
      case "utf-8":
        return Zn(this, e, t);
      case "ascii":
        return na(this, e, t);
      case "latin1":
      case "binary":
        return ia(
          this,
          e,
          t
        );
      case "base64":
        return ta(this, e, t);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return oa(
          this,
          e,
          t
        );
      default:
        if (n) throw new TypeError("Unknown encoding: " + r);
        r = (r + "").toLowerCase(), n = true;
    }
  }
  a(
    zo,
    "slowToString"
  );
  p.prototype._isBuffer = true;
  function Ce(r, e, t) {
    let n = r[e];
    r[e] = r[t], r[t] = n;
  }
  a(Ce, "swap");
  p.prototype.swap16 = a(function() {
    let e = this.length;
    if (e % 2 !== 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (let t = 0; t < e; t += 2) Ce(this, t, t + 1);
    return this;
  }, "swap16");
  p.prototype.swap32 = a(function() {
    let e = this.length;
    if (e % 4 !== 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (let t = 0; t < e; t += 4) Ce(this, t, t + 3), Ce(this, t + 1, t + 2);
    return this;
  }, "swap32");
  p.prototype.swap64 = a(
    function() {
      let e = this.length;
      if (e % 8 !== 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
      for (let t = 0; t < e; t += 8) Ce(this, t, t + 7), Ce(this, t + 1, t + 6), Ce(this, t + 2, t + 5), Ce(this, t + 3, t + 4);
      return this;
    },
    "swap64"
  );
  p.prototype.toString = a(function() {
    let e = this.length;
    return e === 0 ? "" : arguments.length === 0 ? Zn(
      this,
      0,
      e
    ) : zo.apply(this, arguments);
  }, "toString");
  p.prototype.toLocaleString = p.prototype.toString;
  p.prototype.equals = a(function(e) {
    if (!p.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
    return this === e ? true : p.compare(this, e) === 0;
  }, "equals");
  p.prototype.inspect = a(function() {
    let e = "", t = Be.INSPECT_MAX_BYTES;
    return e = this.toString("hex", 0, t).replace(/(.{2})/g, "$1 ").trim(), this.length > t && (e += " ... "), "<Buffer " + e + ">";
  }, "inspect");
  Hn && (p.prototype[Hn] = p.prototype.inspect);
  p.prototype.compare = a(function(e, t, n, i, s) {
    if (fe(e, Uint8Array) && (e = p.from(e, e.offset, e.byteLength)), !p.isBuffer(e)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof e);
    if (t === void 0 && (t = 0), n === void 0 && (n = e ? e.length : 0), i === void 0 && (i = 0), s === void 0 && (s = this.length), t < 0 || n > e.length || i < 0 || s > this.length) throw new RangeError("out of range index");
    if (i >= s && t >= n) return 0;
    if (i >= s) return -1;
    if (t >= n) return 1;
    if (t >>>= 0, n >>>= 0, i >>>= 0, s >>>= 0, this === e) return 0;
    let o = s - i, u = n - t, c = Math.min(o, u), l = this.slice(
      i,
      s
    ), f = e.slice(t, n);
    for (let m = 0; m < c; ++m) if (l[m] !== f[m]) {
      o = l[m], u = f[m];
      break;
    }
    return o < u ? -1 : u < o ? 1 : 0;
  }, "compare");
  function Yn(r, e, t, n, i) {
    if (r.length === 0) return -1;
    if (typeof t == "string" ? (n = t, t = 0) : t > 2147483647 ? t = 2147483647 : t < -2147483648 && (t = -2147483648), t = +t, zt(t) && (t = i ? 0 : r.length - 1), t < 0 && (t = r.length + t), t >= r.length) {
      if (i) return -1;
      t = r.length - 1;
    } else if (t < 0) if (i) t = 0;
    else return -1;
    if (typeof e == "string" && (e = p.from(
      e,
      n
    )), p.isBuffer(e)) return e.length === 0 ? -1 : jn(r, e, t, n, i);
    if (typeof e == "number") return e = e & 255, typeof Uint8Array.prototype.indexOf == "function" ? i ? Uint8Array.prototype.indexOf.call(r, e, t) : Uint8Array.prototype.lastIndexOf.call(r, e, t) : jn(r, [e], t, n, i);
    throw new TypeError("val must be string, number or Buffer");
  }
  a(Yn, "bidirectionalIndexOf");
  function jn(r, e, t, n, i) {
    let s = 1, o = r.length, u = e.length;
    if (n !== void 0 && (n = String(n).toLowerCase(), n === "ucs2" || n === "ucs-2" || n === "utf16le" || n === "utf-16le")) {
      if (r.length < 2 || e.length < 2) return -1;
      s = 2, o /= 2, u /= 2, t /= 2;
    }
    function c(f, m) {
      return s === 1 ? f[m] : f.readUInt16BE(m * s);
    }
    a(c, "read");
    let l;
    if (i) {
      let f = -1;
      for (l = t; l < o; l++) if (c(r, l) === c(e, f === -1 ? 0 : l - f)) {
        if (f === -1 && (f = l), l - f + 1 === u) return f * s;
      } else f !== -1 && (l -= l - f), f = -1;
    } else for (t + u > o && (t = o - u), l = t; l >= 0; l--) {
      let f = true;
      for (let m = 0; m < u; m++) if (c(r, l + m) !== c(e, m)) {
        f = false;
        break;
      }
      if (f) return l;
    }
    return -1;
  }
  a(jn, "arrayIndexOf");
  p.prototype.includes = a(function(e, t, n) {
    return this.indexOf(
      e,
      t,
      n
    ) !== -1;
  }, "includes");
  p.prototype.indexOf = a(function(e, t, n) {
    return Yn(this, e, t, n, true);
  }, "indexOf");
  p.prototype.lastIndexOf = a(function(e, t, n) {
    return Yn(this, e, t, n, false);
  }, "lastIndexOf");
  function Yo(r, e, t, n) {
    t = Number(t) || 0;
    let i = r.length - t;
    n ? (n = Number(n), n > i && (n = i)) : n = i;
    let s = e.length;
    n > s / 2 && (n = s / 2);
    let o;
    for (o = 0; o < n; ++o) {
      let u = parseInt(e.substr(o * 2, 2), 16);
      if (zt(u)) return o;
      r[t + o] = u;
    }
    return o;
  }
  a(Yo, "hexWrite");
  function Zo(r, e, t, n) {
    return ht($t(e, r.length - t), r, t, n);
  }
  a(Zo, "utf8Write");
  function Jo(r, e, t, n) {
    return ht(la(e), r, t, n);
  }
  a(
    Jo,
    "asciiWrite"
  );
  function Xo(r, e, t, n) {
    return ht(ii(e), r, t, n);
  }
  a(Xo, "base64Write");
  function ea(r, e, t, n) {
    return ht(
      fa(e, r.length - t),
      r,
      t,
      n
    );
  }
  a(ea, "ucs2Write");
  p.prototype.write = a(function(e, t, n, i) {
    if (t === void 0) i = "utf8", n = this.length, t = 0;
    else if (n === void 0 && typeof t == "string") i = t, n = this.length, t = 0;
    else if (isFinite(t))
      t = t >>> 0, isFinite(n) ? (n = n >>> 0, i === void 0 && (i = "utf8")) : (i = n, n = void 0);
    else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    let s = this.length - t;
    if ((n === void 0 || n > s) && (n = s), e.length > 0 && (n < 0 || t < 0) || t > this.length) throw new RangeError("Attempt to write outside buffer bounds");
    i || (i = "utf8");
    let o = false;
    for (; ; ) switch (i) {
      case "hex":
        return Yo(this, e, t, n);
      case "utf8":
      case "utf-8":
        return Zo(this, e, t, n);
      case "ascii":
      case "latin1":
      case "binary":
        return Jo(this, e, t, n);
      case "base64":
        return Xo(this, e, t, n);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return ea(this, e, t, n);
      default:
        if (o) throw new TypeError("Unknown encoding: " + i);
        i = ("" + i).toLowerCase(), o = true;
    }
  }, "write");
  p.prototype.toJSON = a(function() {
    return { type: "Buffer", data: Array.prototype.slice.call(this._arr || this, 0) };
  }, "toJSON");
  function ta(r, e, t) {
    return e === 0 && t === r.length ? Wt.fromByteArray(r) : Wt.fromByteArray(r.slice(e, t));
  }
  a(ta, "base64Slice");
  function Zn(r, e, t) {
    t = Math.min(r.length, t);
    let n = [], i = e;
    for (; i < t; ) {
      let s = r[i], o = null, u = s > 239 ? 4 : s > 223 ? 3 : s > 191 ? 2 : 1;
      if (i + u <= t) {
        let c, l, f, m;
        switch (u) {
          case 1:
            s < 128 && (o = s);
            break;
          case 2:
            c = r[i + 1], (c & 192) === 128 && (m = (s & 31) << 6 | c & 63, m > 127 && (o = m));
            break;
          case 3:
            c = r[i + 1], l = r[i + 2], (c & 192) === 128 && (l & 192) === 128 && (m = (s & 15) << 12 | (c & 63) << 6 | l & 63, m > 2047 && (m < 55296 || m > 57343) && (o = m));
            break;
          case 4:
            c = r[i + 1], l = r[i + 2], f = r[i + 3], (c & 192) === 128 && (l & 192) === 128 && (f & 192) === 128 && (m = (s & 15) << 18 | (c & 63) << 12 | (l & 63) << 6 | f & 63, m > 65535 && m < 1114112 && (o = m));
        }
      }
      o === null ? (o = 65533, u = 1) : o > 65535 && (o -= 65536, n.push(o >>> 10 & 1023 | 55296), o = 56320 | o & 1023), n.push(o), i += u;
    }
    return ra(n);
  }
  a(Zn, "utf8Slice");
  var $n = 4096;
  function ra(r) {
    let e = r.length;
    if (e <= $n) return String.fromCharCode.apply(String, r);
    let t = "", n = 0;
    for (; n < e; ) t += String.fromCharCode.apply(String, r.slice(n, n += $n));
    return t;
  }
  a(ra, "decodeCodePointsArray");
  function na(r, e, t) {
    let n = "";
    t = Math.min(r.length, t);
    for (let i = e; i < t; ++i) n += String.fromCharCode(r[i] & 127);
    return n;
  }
  a(na, "asciiSlice");
  function ia(r, e, t) {
    let n = "";
    t = Math.min(r.length, t);
    for (let i = e; i < t; ++i) n += String.fromCharCode(r[i]);
    return n;
  }
  a(ia, "latin1Slice");
  function sa(r, e, t) {
    let n = r.length;
    (!e || e < 0) && (e = 0), (!t || t < 0 || t > n) && (t = n);
    let i = "";
    for (let s = e; s < t; ++s) i += ha[r[s]];
    return i;
  }
  a(sa, "hexSlice");
  function oa(r, e, t) {
    let n = r.slice(e, t), i = "";
    for (let s = 0; s < n.length - 1; s += 2) i += String.fromCharCode(n[s] + n[s + 1] * 256);
    return i;
  }
  a(oa, "utf16leSlice");
  p.prototype.slice = a(function(e, t) {
    let n = this.length;
    e = ~~e, t = t === void 0 ? n : ~~t, e < 0 ? (e += n, e < 0 && (e = 0)) : e > n && (e = n), t < 0 ? (t += n, t < 0 && (t = 0)) : t > n && (t = n), t < e && (t = e);
    let i = this.subarray(e, t);
    return Object.setPrototypeOf(i, p.prototype), i;
  }, "slice");
  function U(r, e, t) {
    if (r % 1 !== 0 || r < 0) throw new RangeError("offset is not uint");
    if (r + e > t) throw new RangeError("Trying to access beyond buffer length");
  }
  a(U, "checkOffset");
  p.prototype.readUintLE = p.prototype.readUIntLE = a(
    function(e, t, n) {
      e = e >>> 0, t = t >>> 0, n || U(e, t, this.length);
      let i = this[e], s = 1, o = 0;
      for (; ++o < t && (s *= 256); ) i += this[e + o] * s;
      return i;
    },
    "readUIntLE"
  );
  p.prototype.readUintBE = p.prototype.readUIntBE = a(function(e, t, n) {
    e = e >>> 0, t = t >>> 0, n || U(
      e,
      t,
      this.length
    );
    let i = this[e + --t], s = 1;
    for (; t > 0 && (s *= 256); ) i += this[e + --t] * s;
    return i;
  }, "readUIntBE");
  p.prototype.readUint8 = p.prototype.readUInt8 = a(
    function(e, t) {
      return e = e >>> 0, t || U(e, 1, this.length), this[e];
    },
    "readUInt8"
  );
  p.prototype.readUint16LE = p.prototype.readUInt16LE = a(function(e, t) {
    return e = e >>> 0, t || U(
      e,
      2,
      this.length
    ), this[e] | this[e + 1] << 8;
  }, "readUInt16LE");
  p.prototype.readUint16BE = p.prototype.readUInt16BE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 2, this.length), this[e] << 8 | this[e + 1];
  }, "readUInt16BE");
  p.prototype.readUint32LE = p.prototype.readUInt32LE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + this[e + 3] * 16777216;
  }, "readUInt32LE");
  p.prototype.readUint32BE = p.prototype.readUInt32BE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), this[e] * 16777216 + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]);
  }, "readUInt32BE");
  p.prototype.readBigUInt64LE = be(a(function(e) {
    e = e >>> 0, Le(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24, s = this[++e] + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + n * 2 ** 24;
    return BigInt(i) + (BigInt(s) << BigInt(32));
  }, "readBigUInt64LE"));
  p.prototype.readBigUInt64BE = be(a(function(e) {
    e = e >>> 0, Le(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = t * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e], s = this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n;
    return (BigInt(i) << BigInt(
      32
    )) + BigInt(s);
  }, "readBigUInt64BE"));
  p.prototype.readIntLE = a(function(e, t, n) {
    e = e >>> 0, t = t >>> 0, n || U(
      e,
      t,
      this.length
    );
    let i = this[e], s = 1, o = 0;
    for (; ++o < t && (s *= 256); ) i += this[e + o] * s;
    return s *= 128, i >= s && (i -= Math.pow(2, 8 * t)), i;
  }, "readIntLE");
  p.prototype.readIntBE = a(function(e, t, n) {
    e = e >>> 0, t = t >>> 0, n || U(e, t, this.length);
    let i = t, s = 1, o = this[e + --i];
    for (; i > 0 && (s *= 256); ) o += this[e + --i] * s;
    return s *= 128, o >= s && (o -= Math.pow(2, 8 * t)), o;
  }, "readIntBE");
  p.prototype.readInt8 = a(function(e, t) {
    return e = e >>> 0, t || U(e, 1, this.length), this[e] & 128 ? (255 - this[e] + 1) * -1 : this[e];
  }, "readInt8");
  p.prototype.readInt16LE = a(function(e, t) {
    e = e >>> 0, t || U(
      e,
      2,
      this.length
    );
    let n = this[e] | this[e + 1] << 8;
    return n & 32768 ? n | 4294901760 : n;
  }, "readInt16LE");
  p.prototype.readInt16BE = a(function(e, t) {
    e = e >>> 0, t || U(e, 2, this.length);
    let n = this[e + 1] | this[e] << 8;
    return n & 32768 ? n | 4294901760 : n;
  }, "readInt16BE");
  p.prototype.readInt32LE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24;
  }, "readInt32LE");
  p.prototype.readInt32BE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3];
  }, "readInt32BE");
  p.prototype.readBigInt64LE = be(a(function(e) {
    e = e >>> 0, Le(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = this[e + 4] + this[e + 5] * 2 ** 8 + this[e + 6] * 2 ** 16 + (n << 24);
    return (BigInt(i) << BigInt(
      32
    )) + BigInt(t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24);
  }, "readBigInt64LE"));
  p.prototype.readBigInt64BE = be(a(function(e) {
    e = e >>> 0, Le(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = (t << 24) + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e];
    return (BigInt(i) << BigInt(32)) + BigInt(
      this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n
    );
  }, "readBigInt64BE"));
  p.prototype.readFloatLE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), Re.read(this, e, true, 23, 4);
  }, "readFloatLE");
  p.prototype.readFloatBE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), Re.read(this, e, false, 23, 4);
  }, "readFloatBE");
  p.prototype.readDoubleLE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 8, this.length), Re.read(this, e, true, 52, 8);
  }, "readDoubleLE");
  p.prototype.readDoubleBE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 8, this.length), Re.read(
      this,
      e,
      false,
      52,
      8
    );
  }, "readDoubleBE");
  function V(r, e, t, n, i, s) {
    if (!p.isBuffer(r)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (e > i || e < s) throw new RangeError('"value" argument is out of bounds');
    if (t + n > r.length) throw new RangeError("Index out of range");
  }
  a(V, "checkInt");
  p.prototype.writeUintLE = p.prototype.writeUIntLE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, n = n >>> 0, !i) {
      let u = Math.pow(2, 8 * n) - 1;
      V(
        this,
        e,
        t,
        n,
        u,
        0
      );
    }
    let s = 1, o = 0;
    for (this[t] = e & 255; ++o < n && (s *= 256); ) this[t + o] = e / s & 255;
    return t + n;
  }, "writeUIntLE");
  p.prototype.writeUintBE = p.prototype.writeUIntBE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, n = n >>> 0, !i) {
      let u = Math.pow(2, 8 * n) - 1;
      V(this, e, t, n, u, 0);
    }
    let s = n - 1, o = 1;
    for (this[t + s] = e & 255; --s >= 0 && (o *= 256); ) this[t + s] = e / o & 255;
    return t + n;
  }, "writeUIntBE");
  p.prototype.writeUint8 = p.prototype.writeUInt8 = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 1, 255, 0), this[t] = e & 255, t + 1;
  }, "writeUInt8");
  p.prototype.writeUint16LE = p.prototype.writeUInt16LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 2, 65535, 0), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
  }, "writeUInt16LE");
  p.prototype.writeUint16BE = p.prototype.writeUInt16BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 2, 65535, 0), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
  }, "writeUInt16BE");
  p.prototype.writeUint32LE = p.prototype.writeUInt32LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(
      this,
      e,
      t,
      4,
      4294967295,
      0
    ), this[t + 3] = e >>> 24, this[t + 2] = e >>> 16, this[t + 1] = e >>> 8, this[t] = e & 255, t + 4;
  }, "writeUInt32LE");
  p.prototype.writeUint32BE = p.prototype.writeUInt32BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(
      this,
      e,
      t,
      4,
      4294967295,
      0
    ), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
  }, "writeUInt32BE");
  function Jn(r, e, t, n, i) {
    ni(e, n, i, r, t, 7);
    let s = Number(e & BigInt(4294967295));
    r[t++] = s, s = s >> 8, r[t++] = s, s = s >> 8, r[t++] = s, s = s >> 8, r[t++] = s;
    let o = Number(e >> BigInt(32) & BigInt(4294967295));
    return r[t++] = o, o = o >> 8, r[t++] = o, o = o >> 8, r[t++] = o, o = o >> 8, r[t++] = o, t;
  }
  a(Jn, "wrtBigUInt64LE");
  function Xn(r, e, t, n, i) {
    ni(e, n, i, r, t, 7);
    let s = Number(e & BigInt(4294967295));
    r[t + 7] = s, s = s >> 8, r[t + 6] = s, s = s >> 8, r[t + 5] = s, s = s >> 8, r[t + 4] = s;
    let o = Number(e >> BigInt(32) & BigInt(4294967295));
    return r[t + 3] = o, o = o >> 8, r[t + 2] = o, o = o >> 8, r[t + 1] = o, o = o >> 8, r[t] = o, t + 8;
  }
  a(Xn, "wrtBigUInt64BE");
  p.prototype.writeBigUInt64LE = be(a(function(e, t = 0) {
    return Jn(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
  }, "writeBigUInt64LE"));
  p.prototype.writeBigUInt64BE = be(a(function(e, t = 0) {
    return Xn(this, e, t, BigInt(0), BigInt(
      "0xffffffffffffffff"
    ));
  }, "writeBigUInt64BE"));
  p.prototype.writeIntLE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, !i) {
      let c = Math.pow(2, 8 * n - 1);
      V(this, e, t, n, c - 1, -c);
    }
    let s = 0, o = 1, u = 0;
    for (this[t] = e & 255; ++s < n && (o *= 256); )
      e < 0 && u === 0 && this[t + s - 1] !== 0 && (u = 1), this[t + s] = (e / o >> 0) - u & 255;
    return t + n;
  }, "writeIntLE");
  p.prototype.writeIntBE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, !i) {
      let c = Math.pow(2, 8 * n - 1);
      V(this, e, t, n, c - 1, -c);
    }
    let s = n - 1, o = 1, u = 0;
    for (this[t + s] = e & 255; --s >= 0 && (o *= 256); ) e < 0 && u === 0 && this[t + s + 1] !== 0 && (u = 1), this[t + s] = (e / o >> 0) - u & 255;
    return t + n;
  }, "writeIntBE");
  p.prototype.writeInt8 = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 1, 127, -128), e < 0 && (e = 255 + e + 1), this[t] = e & 255, t + 1;
  }, "writeInt8");
  p.prototype.writeInt16LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 2, 32767, -32768), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
  }, "writeInt16LE");
  p.prototype.writeInt16BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 2, 32767, -32768), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
  }, "writeInt16BE");
  p.prototype.writeInt32LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(
      this,
      e,
      t,
      4,
      2147483647,
      -2147483648
    ), this[t] = e & 255, this[t + 1] = e >>> 8, this[t + 2] = e >>> 16, this[t + 3] = e >>> 24, t + 4;
  }, "writeInt32LE");
  p.prototype.writeInt32BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(
      this,
      e,
      t,
      4,
      2147483647,
      -2147483648
    ), e < 0 && (e = 4294967295 + e + 1), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
  }, "writeInt32BE");
  p.prototype.writeBigInt64LE = be(a(function(e, t = 0) {
    return Jn(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
  }, "writeBigInt64LE"));
  p.prototype.writeBigInt64BE = be(
    a(function(e, t = 0) {
      return Xn(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    }, "writeBigInt64BE")
  );
  function ei(r, e, t, n, i, s) {
    if (t + n > r.length) throw new RangeError("Index out of range");
    if (t < 0) throw new RangeError("Index out of range");
  }
  a(ei, "checkIEEE754");
  function ti(r, e, t, n, i) {
    return e = +e, t = t >>> 0, i || ei(r, e, t, 4, 34028234663852886e22, -34028234663852886e22), Re.write(r, e, t, n, 23, 4), t + 4;
  }
  a(
    ti,
    "writeFloat"
  );
  p.prototype.writeFloatLE = a(function(e, t, n) {
    return ti(this, e, t, true, n);
  }, "writeFloatLE");
  p.prototype.writeFloatBE = a(function(e, t, n) {
    return ti(this, e, t, false, n);
  }, "writeFloatBE");
  function ri(r, e, t, n, i) {
    return e = +e, t = t >>> 0, i || ei(r, e, t, 8, 17976931348623157e292, -17976931348623157e292), Re.write(
      r,
      e,
      t,
      n,
      52,
      8
    ), t + 8;
  }
  a(ri, "writeDouble");
  p.prototype.writeDoubleLE = a(function(e, t, n) {
    return ri(this, e, t, true, n);
  }, "writeDoubleLE");
  p.prototype.writeDoubleBE = a(function(e, t, n) {
    return ri(this, e, t, false, n);
  }, "writeDoubleBE");
  p.prototype.copy = a(function(e, t, n, i) {
    if (!p.isBuffer(e)) throw new TypeError("argument should be a Buffer");
    if (n || (n = 0), !i && i !== 0 && (i = this.length), t >= e.length && (t = e.length), t || (t = 0), i > 0 && i < n && (i = n), i === n || e.length === 0 || this.length === 0) return 0;
    if (t < 0) throw new RangeError("targetStart out of bounds");
    if (n < 0 || n >= this.length) throw new RangeError("Index out of range");
    if (i < 0) throw new RangeError("sourceEnd out of bounds");
    i > this.length && (i = this.length), e.length - t < i - n && (i = e.length - t + n);
    let s = i - n;
    return this === e && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(t, n, i) : Uint8Array.prototype.set.call(e, this.subarray(n, i), t), s;
  }, "copy");
  p.prototype.fill = a(function(e, t, n, i) {
    if (typeof e == "string") {
      if (typeof t == "string" ? (i = t, t = 0, n = this.length) : typeof n == "string" && (i = n, n = this.length), i !== void 0 && typeof i != "string") throw new TypeError("encoding must be a string");
      if (typeof i == "string" && !p.isEncoding(i)) throw new TypeError(
        "Unknown encoding: " + i
      );
      if (e.length === 1) {
        let o = e.charCodeAt(0);
        (i === "utf8" && o < 128 || i === "latin1") && (e = o);
      }
    } else typeof e == "number" ? e = e & 255 : typeof e == "boolean" && (e = Number(e));
    if (t < 0 || this.length < t || this.length < n) throw new RangeError("Out of range index");
    if (n <= t) return this;
    t = t >>> 0, n = n === void 0 ? this.length : n >>> 0, e || (e = 0);
    let s;
    if (typeof e == "number") for (s = t; s < n; ++s) this[s] = e;
    else {
      let o = p.isBuffer(e) ? e : p.from(
        e,
        i
      ), u = o.length;
      if (u === 0) throw new TypeError('The value "' + e + '" is invalid for argument "value"');
      for (s = 0; s < n - t; ++s) this[s + t] = o[s % u];
    }
    return this;
  }, "fill");
  var Pe = {};
  function Vt(r, e, t) {
    var n;
    Pe[r] = (n = class extends t {
      constructor() {
        super(), Object.defineProperty(this, "message", { value: e.apply(this, arguments), writable: true, configurable: true }), this.name = `${this.name} [${r}]`, this.stack, delete this.name;
      }
      get code() {
        return r;
      }
      set code(s) {
        Object.defineProperty(
          this,
          "code",
          { configurable: true, enumerable: true, value: s, writable: true }
        );
      }
      toString() {
        return `${this.name} [${r}]: ${this.message}`;
      }
    }, a(n, "NodeError"), n);
  }
  a(Vt, "E");
  Vt("ERR_BUFFER_OUT_OF_BOUNDS", function(r) {
    return r ? `${r} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
  }, RangeError);
  Vt(
    "ERR_INVALID_ARG_TYPE",
    function(r, e) {
      return `The "${r}" argument must be of type number. Received type ${typeof e}`;
    },
    TypeError
  );
  Vt("ERR_OUT_OF_RANGE", function(r, e, t) {
    let n = `The value of "${r}" is out of range.`, i = t;
    return Number.isInteger(t) && Math.abs(t) > 2 ** 32 ? i = Gn(String(t)) : typeof t == "bigint" && (i = String(
      t
    ), (t > BigInt(2) ** BigInt(32) || t < -(BigInt(2) ** BigInt(32))) && (i = Gn(i)), i += "n"), n += ` It must be ${e}. Received ${i}`, n;
  }, RangeError);
  function Gn(r) {
    let e = "", t = r.length, n = r[0] === "-" ? 1 : 0;
    for (; t >= n + 4; t -= 3) e = `_${r.slice(t - 3, t)}${e}`;
    return `${r.slice(0, t)}${e}`;
  }
  a(Gn, "addNumericalSeparator");
  function aa(r, e, t) {
    Le(e, "offset"), (r[e] === void 0 || r[e + t] === void 0) && We(e, r.length - (t + 1));
  }
  a(aa, "checkBounds");
  function ni(r, e, t, n, i, s) {
    if (r > t || r < e) {
      let o = typeof e == "bigint" ? "n" : "", u;
      throw s > 3 ? e === 0 || e === BigInt(0) ? u = `>= 0${o} and < 2${o} ** ${(s + 1) * 8}${o}` : u = `>= -(2${o} ** ${(s + 1) * 8 - 1}${o}) and < 2 ** ${(s + 1) * 8 - 1}${o}` : u = `>= ${e}${o} and <= ${t}${o}`, new Pe.ERR_OUT_OF_RANGE("value", u, r);
    }
    aa(n, i, s);
  }
  a(ni, "checkIntBI");
  function Le(r, e) {
    if (typeof r != "number") throw new Pe.ERR_INVALID_ARG_TYPE(e, "number", r);
  }
  a(Le, "validateNumber");
  function We(r, e, t) {
    throw Math.floor(r) !== r ? (Le(r, t), new Pe.ERR_OUT_OF_RANGE(t || "offset", "an integer", r)) : e < 0 ? new Pe.ERR_BUFFER_OUT_OF_BOUNDS() : new Pe.ERR_OUT_OF_RANGE(t || "offset", `>= ${t ? 1 : 0} and <= ${e}`, r);
  }
  a(We, "boundsError");
  var ua = /[^+/0-9A-Za-z-_]/g;
  function ca(r) {
    if (r = r.split("=")[0], r = r.trim().replace(ua, ""), r.length < 2) return "";
    for (; r.length % 4 !== 0; ) r = r + "=";
    return r;
  }
  a(ca, "base64clean");
  function $t(r, e) {
    e = e || 1 / 0;
    let t, n = r.length, i = null, s = [];
    for (let o = 0; o < n; ++o) {
      if (t = r.charCodeAt(o), t > 55295 && t < 57344) {
        if (!i) {
          if (t > 56319) {
            (e -= 3) > -1 && s.push(239, 191, 189);
            continue;
          } else if (o + 1 === n) {
            (e -= 3) > -1 && s.push(239, 191, 189);
            continue;
          }
          i = t;
          continue;
        }
        if (t < 56320) {
          (e -= 3) > -1 && s.push(239, 191, 189), i = t;
          continue;
        }
        t = (i - 55296 << 10 | t - 56320) + 65536;
      } else i && (e -= 3) > -1 && s.push(239, 191, 189);
      if (i = null, t < 128) {
        if ((e -= 1) < 0) break;
        s.push(t);
      } else if (t < 2048) {
        if ((e -= 2) < 0) break;
        s.push(t >> 6 | 192, t & 63 | 128);
      } else if (t < 65536) {
        if ((e -= 3) < 0) break;
        s.push(t >> 12 | 224, t >> 6 & 63 | 128, t & 63 | 128);
      } else if (t < 1114112) {
        if ((e -= 4) < 0) break;
        s.push(t >> 18 | 240, t >> 12 & 63 | 128, t >> 6 & 63 | 128, t & 63 | 128);
      } else throw new Error("Invalid code point");
    }
    return s;
  }
  a($t, "utf8ToBytes");
  function la(r) {
    let e = [];
    for (let t = 0; t < r.length; ++t) e.push(r.charCodeAt(t) & 255);
    return e;
  }
  a(
    la,
    "asciiToBytes"
  );
  function fa(r, e) {
    let t, n, i, s = [];
    for (let o = 0; o < r.length && !((e -= 2) < 0); ++o) t = r.charCodeAt(
      o
    ), n = t >> 8, i = t % 256, s.push(i), s.push(n);
    return s;
  }
  a(fa, "utf16leToBytes");
  function ii(r) {
    return Wt.toByteArray(
      ca(r)
    );
  }
  a(ii, "base64ToBytes");
  function ht(r, e, t, n) {
    let i;
    for (i = 0; i < n && !(i + t >= e.length || i >= r.length); ++i)
      e[i + t] = r[i];
    return i;
  }
  a(ht, "blitBuffer");
  function fe(r, e) {
    return r instanceof e || r != null && r.constructor != null && r.constructor.name != null && r.constructor.name === e.name;
  }
  a(fe, "isInstance");
  function zt(r) {
    return r !== r;
  }
  a(zt, "numberIsNaN");
  var ha = (function() {
    let r = "0123456789abcdef", e = new Array(256);
    for (let t = 0; t < 16; ++t) {
      let n = t * 16;
      for (let i = 0; i < 16; ++i) e[n + i] = r[t] + r[i];
    }
    return e;
  })();
  function be(r) {
    return typeof BigInt > "u" ? pa : r;
  }
  a(be, "defineBigIntMethod");
  function pa() {
    throw new Error("BigInt not supported");
  }
  a(pa, "BufferBigIntNotDefined");
});
var b;
var x;
var v;
var d;
var y;
var h = K(() => {
  "use strict";
  b = globalThis, x = globalThis.setImmediate ?? ((r) => setTimeout(r, 0)), v = globalThis.clearImmediate ?? ((r) => clearTimeout(r)), d = typeof globalThis.Buffer == "function" && typeof globalThis.Buffer.allocUnsafe == "function" ? globalThis.Buffer : si().Buffer, y = globalThis.process ?? {};
  y.env ?? (y.env = {});
  try {
    y.nextTick(() => {
    });
  } catch {
    let e = Promise.resolve();
    y.nextTick = e.then.bind(e);
  }
});
var ve = T((Af, Xt) => {
  "use strict";
  h();
  var Fe = typeof Reflect == "object" ? Reflect : null, yi = Fe && typeof Fe.apply == "function" ? Fe.apply : a(function(e, t, n) {
    return Function.prototype.apply.call(e, t, n);
  }, "ReflectApply"), bt;
  Fe && typeof Fe.ownKeys == "function" ? bt = Fe.ownKeys : Object.getOwnPropertySymbols ? bt = a(function(e) {
    return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e));
  }, "ReflectOwnKeys") : bt = a(function(e) {
    return Object.getOwnPropertyNames(e);
  }, "ReflectOwnKeys");
  function Pa(r) {
    console && console.warn && console.warn(r);
  }
  a(
    Pa,
    "ProcessEmitWarning"
  );
  var gi = Number.isNaN || a(function(e) {
    return e !== e;
  }, "NumberIsNaN");
  function P() {
    P.init.call(this);
  }
  a(P, "EventEmitter");
  Xt.exports = P;
  Xt.exports.once = Fa;
  P.EventEmitter = P;
  P.prototype._events = void 0;
  P.prototype._eventsCount = 0;
  P.prototype._maxListeners = void 0;
  var mi = 10;
  function xt(r) {
    if (typeof r != "function") throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof r);
  }
  a(xt, "checkListener");
  Object.defineProperty(P, "defaultMaxListeners", { enumerable: true, get: a(function() {
    return mi;
  }, "get"), set: a(
    function(r) {
      if (typeof r != "number" || r < 0 || gi(r)) throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + r + ".");
      mi = r;
    },
    "set"
  ) });
  P.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  };
  P.prototype.setMaxListeners = a(function(e) {
    if (typeof e != "number" || e < 0 || gi(e)) throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + e + ".");
    return this._maxListeners = e, this;
  }, "setMaxListeners");
  function wi(r) {
    return r._maxListeners === void 0 ? P.defaultMaxListeners : r._maxListeners;
  }
  a(wi, "_getMaxListeners");
  P.prototype.getMaxListeners = a(function() {
    return wi(this);
  }, "getMaxListeners");
  P.prototype.emit = a(function(e) {
    for (var t = [], n = 1; n < arguments.length; n++) t.push(arguments[n]);
    var i = e === "error", s = this._events;
    if (s !== void 0) i = i && s.error === void 0;
    else if (!i) return false;
    if (i) {
      var o;
      if (t.length > 0 && (o = t[0]), o instanceof Error) throw o;
      var u = new Error("Unhandled error." + (o ? " (" + o.message + ")" : ""));
      throw u.context = o, u;
    }
    var c = s[e];
    if (c === void 0) return false;
    if (typeof c == "function") yi(c, this, t);
    else for (var l = c.length, f = Ei(c, l), n = 0; n < l; ++n) yi(f[n], this, t);
    return true;
  }, "emit");
  function bi(r, e, t, n) {
    var i, s, o;
    if (xt(
      t
    ), s = r._events, s === void 0 ? (s = r._events = /* @__PURE__ */ Object.create(null), r._eventsCount = 0) : (s.newListener !== void 0 && (r.emit("newListener", e, t.listener ? t.listener : t), s = r._events), o = s[e]), o === void 0) o = s[e] = t, ++r._eventsCount;
    else if (typeof o == "function" ? o = s[e] = n ? [t, o] : [o, t] : n ? o.unshift(t) : o.push(t), i = wi(r), i > 0 && o.length > i && !o.warned) {
      o.warned = true;
      var u = new Error("Possible EventEmitter memory leak detected. " + o.length + " " + String(e) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      u.name = "MaxListenersExceededWarning", u.emitter = r, u.type = e, u.count = o.length, Pa(u);
    }
    return r;
  }
  a(bi, "_addListener");
  P.prototype.addListener = a(function(e, t) {
    return bi(this, e, t, false);
  }, "addListener");
  P.prototype.on = P.prototype.addListener;
  P.prototype.prependListener = a(function(e, t) {
    return bi(this, e, t, true);
  }, "prependListener");
  function Ra() {
    if (!this.fired) return this.target.removeListener(this.type, this.wrapFn), this.fired = true, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  a(Ra, "onceWrapper");
  function xi(r, e, t) {
    var n = {
      fired: false,
      wrapFn: void 0,
      target: r,
      type: e,
      listener: t
    }, i = Ra.bind(n);
    return i.listener = t, n.wrapFn = i, i;
  }
  a(xi, "_onceWrap");
  P.prototype.once = a(function(e, t) {
    return xt(t), this.on(e, xi(this, e, t)), this;
  }, "once");
  P.prototype.prependOnceListener = a(function(e, t) {
    return xt(t), this.prependListener(e, xi(this, e, t)), this;
  }, "prependOnceListener");
  P.prototype.removeListener = a(function(e, t) {
    var n, i, s, o, u;
    if (xt(t), i = this._events, i === void 0) return this;
    if (n = i[e], n === void 0) return this;
    if (n === t || n.listener === t) --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete i[e], i.removeListener && this.emit("removeListener", e, n.listener || t));
    else if (typeof n != "function") {
      for (s = -1, o = n.length - 1; o >= 0; o--) if (n[o] === t || n[o].listener === t) {
        u = n[o].listener, s = o;
        break;
      }
      if (s < 0) return this;
      s === 0 ? n.shift() : La(n, s), n.length === 1 && (i[e] = n[0]), i.removeListener !== void 0 && this.emit("removeListener", e, u || t);
    }
    return this;
  }, "removeListener");
  P.prototype.off = P.prototype.removeListener;
  P.prototype.removeAllListeners = a(function(e) {
    var t, n, i;
    if (n = this._events, n === void 0) return this;
    if (n.removeListener === void 0) return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : n[e] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete n[e]), this;
    if (arguments.length === 0) {
      var s = Object.keys(n), o;
      for (i = 0; i < s.length; ++i) o = s[i], o !== "removeListener" && this.removeAllListeners(
        o
      );
      return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (t = n[e], typeof t == "function") this.removeListener(e, t);
    else if (t !== void 0) for (i = t.length - 1; i >= 0; i--) this.removeListener(e, t[i]);
    return this;
  }, "removeAllListeners");
  function vi(r, e, t) {
    var n = r._events;
    if (n === void 0) return [];
    var i = n[e];
    return i === void 0 ? [] : typeof i == "function" ? t ? [i.listener || i] : [i] : t ? Ba(i) : Ei(i, i.length);
  }
  a(vi, "_listeners");
  P.prototype.listeners = a(function(e) {
    return vi(this, e, true);
  }, "listeners");
  P.prototype.rawListeners = a(function(e) {
    return vi(this, e, false);
  }, "rawListeners");
  P.listenerCount = function(r, e) {
    return typeof r.listenerCount == "function" ? r.listenerCount(e) : Si.call(r, e);
  };
  P.prototype.listenerCount = Si;
  function Si(r) {
    var e = this._events;
    if (e !== void 0) {
      var t = e[r];
      if (typeof t == "function")
        return 1;
      if (t !== void 0) return t.length;
    }
    return 0;
  }
  a(Si, "listenerCount");
  P.prototype.eventNames = a(function() {
    return this._eventsCount > 0 ? bt(this._events) : [];
  }, "eventNames");
  function Ei(r, e) {
    for (var t = new Array(e), n = 0; n < e; ++n) t[n] = r[n];
    return t;
  }
  a(Ei, "arrayClone");
  function La(r, e) {
    for (; e + 1 < r.length; e++) r[e] = r[e + 1];
    r.pop();
  }
  a(La, "spliceOne");
  function Ba(r) {
    for (var e = new Array(r.length), t = 0; t < e.length; ++t) e[t] = r[t].listener || r[t];
    return e;
  }
  a(Ba, "unwrapListeners");
  function Fa(r, e) {
    return new Promise(function(t, n) {
      function i(o) {
        r.removeListener(e, s), n(o);
      }
      a(i, "errorListener");
      function s() {
        typeof r.removeListener == "function" && r.removeListener("error", i), t([].slice.call(arguments));
      }
      a(s, "resolver"), Ai(r, e, s, { once: true }), e !== "error" && Ma(r, i, { once: true });
    });
  }
  a(Fa, "once");
  function Ma(r, e, t) {
    typeof r.on == "function" && Ai(r, "error", e, t);
  }
  a(
    Ma,
    "addErrorHandlerIfEventEmitter"
  );
  function Ai(r, e, t, n) {
    if (typeof r.on == "function") n.once ? r.once(e, t) : r.on(e, t);
    else if (typeof r.addEventListener == "function") r.addEventListener(e, a(function i(s) {
      n.once && r.removeEventListener(e, i), t(s);
    }, "wrapListener"));
    else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof r);
  }
  a(Ai, "eventTargetAgnosticAddListener");
});
var Ti = {};
se(Ti, { Socket: () => de, isIP: () => ka });
function ka(r) {
  return 0;
}
var _i;
var Ci;
var A;
var de;
var Ge = K(() => {
  "use strict";
  h();
  _i = we(ve(), 1);
  a(ka, "isIP");
  Ci = /^[^.]+\./, A = class A2 extends _i.EventEmitter {
    constructor() {
      super(...arguments);
      E(this, "opts", {});
      E(this, "connecting", false);
      E(this, "pending", true);
      E(
        this,
        "writable",
        true
      );
      E(this, "encrypted", false);
      E(this, "authorized", false);
      E(this, "destroyed", false);
      E(this, "ws", null);
      E(this, "writeBuffer");
      E(this, "tlsState", 0);
      E(this, "tlsRead");
      E(this, "tlsWrite");
    }
    static get poolQueryViaFetch() {
      return A2.opts.poolQueryViaFetch ?? A2.defaults.poolQueryViaFetch;
    }
    static set poolQueryViaFetch(t) {
      A2.opts.poolQueryViaFetch = t;
    }
    static get fetchEndpoint() {
      return A2.opts.fetchEndpoint ?? A2.defaults.fetchEndpoint;
    }
    static set fetchEndpoint(t) {
      A2.opts.fetchEndpoint = t;
    }
    static get fetchConnectionCache() {
      return true;
    }
    static set fetchConnectionCache(t) {
      console.warn("The `fetchConnectionCache` option is deprecated (now always `true`)");
    }
    static get fetchFunction() {
      return A2.opts.fetchFunction ?? A2.defaults.fetchFunction;
    }
    static set fetchFunction(t) {
      A2.opts.fetchFunction = t;
    }
    static get webSocketConstructor() {
      return A2.opts.webSocketConstructor ?? A2.defaults.webSocketConstructor;
    }
    static set webSocketConstructor(t) {
      A2.opts.webSocketConstructor = t;
    }
    get webSocketConstructor() {
      return this.opts.webSocketConstructor ?? A2.webSocketConstructor;
    }
    set webSocketConstructor(t) {
      this.opts.webSocketConstructor = t;
    }
    static get wsProxy() {
      return A2.opts.wsProxy ?? A2.defaults.wsProxy;
    }
    static set wsProxy(t) {
      A2.opts.wsProxy = t;
    }
    get wsProxy() {
      return this.opts.wsProxy ?? A2.wsProxy;
    }
    set wsProxy(t) {
      this.opts.wsProxy = t;
    }
    static get coalesceWrites() {
      return A2.opts.coalesceWrites ?? A2.defaults.coalesceWrites;
    }
    static set coalesceWrites(t) {
      A2.opts.coalesceWrites = t;
    }
    get coalesceWrites() {
      return this.opts.coalesceWrites ?? A2.coalesceWrites;
    }
    set coalesceWrites(t) {
      this.opts.coalesceWrites = t;
    }
    static get useSecureWebSocket() {
      return A2.opts.useSecureWebSocket ?? A2.defaults.useSecureWebSocket;
    }
    static set useSecureWebSocket(t) {
      A2.opts.useSecureWebSocket = t;
    }
    get useSecureWebSocket() {
      return this.opts.useSecureWebSocket ?? A2.useSecureWebSocket;
    }
    set useSecureWebSocket(t) {
      this.opts.useSecureWebSocket = t;
    }
    static get forceDisablePgSSL() {
      return A2.opts.forceDisablePgSSL ?? A2.defaults.forceDisablePgSSL;
    }
    static set forceDisablePgSSL(t) {
      A2.opts.forceDisablePgSSL = t;
    }
    get forceDisablePgSSL() {
      return this.opts.forceDisablePgSSL ?? A2.forceDisablePgSSL;
    }
    set forceDisablePgSSL(t) {
      this.opts.forceDisablePgSSL = t;
    }
    static get disableSNI() {
      return A2.opts.disableSNI ?? A2.defaults.disableSNI;
    }
    static set disableSNI(t) {
      A2.opts.disableSNI = t;
    }
    get disableSNI() {
      return this.opts.disableSNI ?? A2.disableSNI;
    }
    set disableSNI(t) {
      this.opts.disableSNI = t;
    }
    static get disableWarningInBrowsers() {
      return A2.opts.disableWarningInBrowsers ?? A2.defaults.disableWarningInBrowsers;
    }
    static set disableWarningInBrowsers(t) {
      A2.opts.disableWarningInBrowsers = t;
    }
    get disableWarningInBrowsers() {
      return this.opts.disableWarningInBrowsers ?? A2.disableWarningInBrowsers;
    }
    set disableWarningInBrowsers(t) {
      this.opts.disableWarningInBrowsers = t;
    }
    static get pipelineConnect() {
      return A2.opts.pipelineConnect ?? A2.defaults.pipelineConnect;
    }
    static set pipelineConnect(t) {
      A2.opts.pipelineConnect = t;
    }
    get pipelineConnect() {
      return this.opts.pipelineConnect ?? A2.pipelineConnect;
    }
    set pipelineConnect(t) {
      this.opts.pipelineConnect = t;
    }
    static get subtls() {
      return A2.opts.subtls ?? A2.defaults.subtls;
    }
    static set subtls(t) {
      A2.opts.subtls = t;
    }
    get subtls() {
      return this.opts.subtls ?? A2.subtls;
    }
    set subtls(t) {
      this.opts.subtls = t;
    }
    static get pipelineTLS() {
      return A2.opts.pipelineTLS ?? A2.defaults.pipelineTLS;
    }
    static set pipelineTLS(t) {
      A2.opts.pipelineTLS = t;
    }
    get pipelineTLS() {
      return this.opts.pipelineTLS ?? A2.pipelineTLS;
    }
    set pipelineTLS(t) {
      this.opts.pipelineTLS = t;
    }
    static get rootCerts() {
      return A2.opts.rootCerts ?? A2.defaults.rootCerts;
    }
    static set rootCerts(t) {
      A2.opts.rootCerts = t;
    }
    get rootCerts() {
      return this.opts.rootCerts ?? A2.rootCerts;
    }
    set rootCerts(t) {
      this.opts.rootCerts = t;
    }
    wsProxyAddrForHost(t, n) {
      let i = this.wsProxy;
      if (i === void 0) throw new Error("No WebSocket proxy is configured. Please see https://github.com/neondatabase/serverless/blob/main/CONFIG.md#wsproxy-string--host-string-port-number--string--string");
      return typeof i == "function" ? i(t, n) : `${i}?address=${t}:${n}`;
    }
    setNoDelay() {
      return this;
    }
    setKeepAlive() {
      return this;
    }
    ref() {
      return this;
    }
    unref() {
      return this;
    }
    connect(t, n, i) {
      this.connecting = true, i && this.once("connect", i);
      let s = a(() => {
        this.connecting = false, this.pending = false, this.emit("connect"), this.emit("ready");
      }, "handleWebSocketOpen"), o = a((c, l = false) => {
        c.binaryType = "arraybuffer", c.addEventListener("error", (f) => {
          this.emit("error", f), this.emit("close");
        }), c.addEventListener("message", (f) => {
          if (this.tlsState === 0) {
            let m = d.from(f.data);
            this.emit("data", m);
          }
        }), c.addEventListener("close", () => {
          this.destroyed = true, this.emit("close");
        }), l ? s() : c.addEventListener("open", s);
      }, "configureWebSocket"), u;
      try {
        u = this.wsProxyAddrForHost(n, typeof t == "string" ? parseInt(t, 10) : t);
      } catch (c) {
        this.emit("error", c), this.emit("close");
        return;
      }
      try {
        let l = (this.useSecureWebSocket ? "wss:" : "ws:") + "//" + u;
        if (this.webSocketConstructor !== void 0) this.ws = new this.webSocketConstructor(l), o(this.ws);
        else try {
          this.ws = new WebSocket(l), o(this.ws);
        } catch {
          this.ws = new __unstable_WebSocket(l), o(
            this.ws
          );
        }
      } catch (c) {
        let f = (this.useSecureWebSocket ? "https:" : "http:") + "//" + u;
        fetch(f, { headers: { Upgrade: "websocket" } }).then((m) => {
          if (this.ws = m.webSocket, this.ws == null) throw c;
          this.ws.accept(), o(this.ws, true);
        }).catch((m) => {
          this.emit("error", new Error(`All attempts to open a WebSocket to connect to the database failed. Please refer to https://github.com/neondatabase/serverless/blob/main/CONFIG.md#websocketconstructor-typeof-websocket--undefined. Details: ${m}`)), this.emit("close");
        });
      }
    }
    async startTls(t) {
      if (this.subtls === void 0) throw new Error("For Postgres SSL connections, you must set `neonConfig.subtls` to the subtls library. See https://github.com/neondatabase/serverless/blob/main/CONFIG.md for more information.");
      this.tlsState = 1;
      let n = await this.subtls.TrustedCert.databaseFromPEM(this.rootCerts), i = new this.subtls.WebSocketReadQueue(this.ws), s = i.read.bind(i), o = this.rawWrite.bind(this), { read: u, write: c } = await this.subtls.startTls(t, n, s, o, { useSNI: !this.disableSNI, expectPreData: this.pipelineTLS ? new Uint8Array([83]) : void 0 });
      this.tlsRead = u, this.tlsWrite = c, this.tlsState = 2, this.encrypted = true, this.authorized = true, this.emit(
        "secureConnection",
        this
      ), this.tlsReadLoop().catch((l) => {
        this.destroyed || (this.destroyed = true, this.emit("error", l), this.ws?.close());
      });
    }
    async tlsReadLoop() {
      for (; ; ) {
        let t = await this.tlsRead();
        if (t === void 0) break;
        {
          let n = d.from(t);
          this.emit("data", n);
        }
      }
    }
    rawWrite(t) {
      if (!this.coalesceWrites) {
        this.ws && this.ws.send(t);
        return;
      }
      if (this.writeBuffer === void 0) this.writeBuffer = t, setTimeout(() => {
        this.ws && this.ws.send(this.writeBuffer), this.writeBuffer = void 0;
      }, 0);
      else {
        let n = new Uint8Array(this.writeBuffer.length + t.length);
        n.set(this.writeBuffer), n.set(t, this.writeBuffer.length), this.writeBuffer = n;
      }
    }
    write(t, n = "utf8", i = (s) => {
    }) {
      return t.length === 0 ? (i(), true) : (typeof t == "string" && (t = d.from(t, n)), this.tlsState === 0 ? (this.rawWrite(t), i()) : this.tlsState === 1 ? this.once("secureConnection", () => {
        this.write(t, n, i);
      }) : (this.tlsWrite(t), i()), true);
    }
    end(t = d.alloc(0), n = "utf8", i = () => {
    }) {
      return this.write(t, n, () => {
        this.ws?.close(), i();
      }), this;
    }
    destroy() {
      return this.destroyed = true, this.end();
    }
  };
  a(A, "Socket"), E(A, "defaults", {
    poolQueryViaFetch: false,
    fetchEndpoint: a((t, n, i) => {
      let s;
      return i?.jwtAuth ? s = t.replace(Ci, "apiauth.") : s = t.replace(Ci, "api."), "https://" + s + "/sql";
    }, "fetchEndpoint"),
    fetchConnectionCache: true,
    fetchFunction: void 0,
    webSocketConstructor: void 0,
    wsProxy: a((t) => t + "/v2", "wsProxy"),
    useSecureWebSocket: true,
    forceDisablePgSSL: true,
    coalesceWrites: true,
    pipelineConnect: "password",
    subtls: void 0,
    rootCerts: "",
    pipelineTLS: false,
    disableSNI: false,
    disableWarningInBrowsers: false
  }), E(A, "opts", {});
  de = A;
});
var tr = T((Ii) => {
  "use strict";
  h();
  Ii.parse = function(r, e) {
    return new er(r, e).parse();
  };
  var St = class St2 {
    constructor(e, t) {
      this.source = e, this.transform = t || Oa, this.position = 0, this.entries = [], this.recorded = [], this.dimension = 0;
    }
    isEof() {
      return this.position >= this.source.length;
    }
    nextCharacter() {
      var e = this.source[this.position++];
      return e === "\\" ? { value: this.source[this.position++], escaped: true } : { value: e, escaped: false };
    }
    record(e) {
      this.recorded.push(
        e
      );
    }
    newEntry(e) {
      var t;
      (this.recorded.length > 0 || e) && (t = this.recorded.join(""), t === "NULL" && !e && (t = null), t !== null && (t = this.transform(t)), this.entries.push(t), this.recorded = []);
    }
    consumeDimensions() {
      if (this.source[0] === "[") for (; !this.isEof(); ) {
        var e = this.nextCharacter();
        if (e.value === "=") break;
      }
    }
    parse(e) {
      var t, n, i;
      for (this.consumeDimensions(); !this.isEof(); ) if (t = this.nextCharacter(), t.value === "{" && !i) this.dimension++, this.dimension > 1 && (n = new St2(this.source.substr(this.position - 1), this.transform), this.entries.push(n.parse(
        true
      )), this.position += n.position - 2);
      else if (t.value === "}" && !i) {
        if (this.dimension--, !this.dimension && (this.newEntry(), e)) return this.entries;
      } else t.value === '"' && !t.escaped ? (i && this.newEntry(true), i = !i) : t.value === "," && !i ? this.newEntry() : this.record(t.value);
      if (this.dimension !== 0) throw new Error("array dimension not balanced");
      return this.entries;
    }
  };
  a(St, "ArrayParser");
  var er = St;
  function Oa(r) {
    return r;
  }
  a(Oa, "identity");
});
var rr = T((Mf, Pi) => {
  h();
  var Ua = tr();
  Pi.exports = { create: a(function(r, e) {
    return { parse: a(function() {
      return Ua.parse(r, e);
    }, "parse") };
  }, "create") };
});
var Bi = T((Uf, Li) => {
  "use strict";
  h();
  var Da = /(\d{1,})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})(\.\d{1,})?.*?( BC)?$/, Qa = /^(\d{1,})-(\d{2})-(\d{2})( BC)?$/, qa = /([Z+-])(\d{2})?:?(\d{2})?:?(\d{2})?/, Na = /^-?infinity$/;
  Li.exports = a(function(e) {
    if (Na.test(e)) return Number(e.replace("i", "I"));
    var t = Da.exec(e);
    if (!t) return Wa(
      e
    ) || null;
    var n = !!t[8], i = parseInt(t[1], 10);
    n && (i = Ri(i));
    var s = parseInt(t[2], 10) - 1, o = t[3], u = parseInt(
      t[4],
      10
    ), c = parseInt(t[5], 10), l = parseInt(t[6], 10), f = t[7];
    f = f ? 1e3 * parseFloat(f) : 0;
    var m, g = Ha(e);
    return g != null ? (m = new Date(Date.UTC(i, s, o, u, c, l, f)), nr(i) && m.setUTCFullYear(i), g !== 0 && m.setTime(m.getTime() - g)) : (m = new Date(i, s, o, u, c, l, f), nr(i) && m.setFullYear(i)), m;
  }, "parseDate");
  function Wa(r) {
    var e = Qa.exec(r);
    if (e) {
      var t = parseInt(e[1], 10), n = !!e[4];
      n && (t = Ri(t));
      var i = parseInt(e[2], 10) - 1, s = e[3], o = new Date(t, i, s);
      return nr(
        t
      ) && o.setFullYear(t), o;
    }
  }
  a(Wa, "getDate");
  function Ha(r) {
    if (r.endsWith("+00")) return 0;
    var e = qa.exec(r.split(" ")[1]);
    if (e) {
      var t = e[1];
      if (t === "Z") return 0;
      var n = t === "-" ? -1 : 1, i = parseInt(e[2], 10) * 3600 + parseInt(
        e[3] || 0,
        10
      ) * 60 + parseInt(e[4] || 0, 10);
      return i * n * 1e3;
    }
  }
  a(Ha, "timeZoneOffset");
  function Ri(r) {
    return -(r - 1);
  }
  a(Ri, "bcYearToNegativeYear");
  function nr(r) {
    return r >= 0 && r < 100;
  }
  a(nr, "is0To99");
});
var Mi = T((qf, Fi) => {
  h();
  Fi.exports = $a;
  var ja = Object.prototype.hasOwnProperty;
  function $a(r) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var n in t) ja.call(t, n) && (r[n] = t[n]);
    }
    return r;
  }
  a($a, "extend");
});
var Ui = T((Hf, Oi) => {
  "use strict";
  h();
  var Ga = Mi();
  Oi.exports = Me;
  function Me(r) {
    if (!(this instanceof Me))
      return new Me(r);
    Ga(this, iu(r));
  }
  a(Me, "PostgresInterval");
  var Ka = [
    "seconds",
    "minutes",
    "hours",
    "days",
    "months",
    "years"
  ];
  Me.prototype.toPostgres = function() {
    var r = Ka.filter(this.hasOwnProperty, this);
    return this.milliseconds && r.indexOf("seconds") < 0 && r.push("seconds"), r.length === 0 ? "0" : r.map(function(e) {
      var t = this[e] || 0;
      return e === "seconds" && this.milliseconds && (t = (t + this.milliseconds / 1e3).toFixed(6).replace(
        /\.?0+$/,
        ""
      )), t + " " + e;
    }, this).join(" ");
  };
  var Va = { years: "Y", months: "M", days: "D", hours: "H", minutes: "M", seconds: "S" }, za = ["years", "months", "days"], Ya = ["hours", "minutes", "seconds"];
  Me.prototype.toISOString = Me.prototype.toISO = function() {
    var r = za.map(t, this).join(""), e = Ya.map(t, this).join("");
    return "P" + r + "T" + e;
    function t(n) {
      var i = this[n] || 0;
      return n === "seconds" && this.milliseconds && (i = (i + this.milliseconds / 1e3).toFixed(6).replace(
        /0+$/,
        ""
      )), i + Va[n];
    }
  };
  var ir = "([+-]?\\d+)", Za = ir + "\\s+years?", Ja = ir + "\\s+mons?", Xa = ir + "\\s+days?", eu = "([+-])?([\\d]*):(\\d\\d):(\\d\\d)\\.?(\\d{1,6})?", tu = new RegExp([Za, Ja, Xa, eu].map(function(r) {
    return "(" + r + ")?";
  }).join("\\s*")), ki = { years: 2, months: 4, days: 6, hours: 9, minutes: 10, seconds: 11, milliseconds: 12 }, ru = ["hours", "minutes", "seconds", "milliseconds"];
  function nu(r) {
    var e = r + "000000".slice(r.length);
    return parseInt(
      e,
      10
    ) / 1e3;
  }
  a(nu, "parseMilliseconds");
  function iu(r) {
    if (!r) return {};
    var e = tu.exec(r), t = e[8] === "-";
    return Object.keys(ki).reduce(function(n, i) {
      var s = ki[i], o = e[s];
      return !o || (o = i === "milliseconds" ? nu(o) : parseInt(o, 10), !o) || (t && ~ru.indexOf(i) && (o *= -1), n[i] = o), n;
    }, {});
  }
  a(iu, "parse");
});
var qi = T((Gf, Qi) => {
  "use strict";
  h();
  var Di = d.from || d;
  Qi.exports = a(function(e) {
    if (/^\\x/.test(e)) return Di(
      e.substr(2),
      "hex"
    );
    for (var t = "", n = 0; n < e.length; ) if (e[n] !== "\\") t += e[n], ++n;
    else if (/[0-7]{3}/.test(e.substr(n + 1, 3))) t += String.fromCharCode(parseInt(e.substr(n + 1, 3), 8)), n += 4;
    else {
      for (var i = 1; n + i < e.length && e[n + i] === "\\"; ) i++;
      for (var s = 0; s < Math.floor(i / 2); ++s) t += "\\";
      n += Math.floor(i / 2) * 2;
    }
    return Di(t, "binary");
  }, "parseBytea");
});
var Ki = T((zf, Gi) => {
  h();
  var Ke = tr(), Ve = rr(), Et = Bi(), Wi = Ui(), Hi = qi();
  function At(r) {
    return a(function(t) {
      return t === null ? t : r(t);
    }, "nullAllowed");
  }
  a(At, "allowNull");
  function ji(r) {
    return r === null ? r : r === "TRUE" || r === "t" || r === "true" || r === "y" || r === "yes" || r === "on" || r === "1";
  }
  a(ji, "parseBool");
  function su(r) {
    return r ? Ke.parse(r, ji) : null;
  }
  a(su, "parseBoolArray");
  function ou(r) {
    return parseInt(r, 10);
  }
  a(ou, "parseBaseTenInt");
  function sr(r) {
    return r ? Ke.parse(r, At(ou)) : null;
  }
  a(sr, "parseIntegerArray");
  function au(r) {
    return r ? Ke.parse(r, At(function(e) {
      return $i(e).trim();
    })) : null;
  }
  a(au, "parseBigIntegerArray");
  var uu = a(function(r) {
    if (!r) return null;
    var e = Ve.create(r, function(t) {
      return t !== null && (t = cr(t)), t;
    });
    return e.parse();
  }, "parsePointArray"), or = a(function(r) {
    if (!r) return null;
    var e = Ve.create(r, function(t) {
      return t !== null && (t = parseFloat(t)), t;
    });
    return e.parse();
  }, "parseFloatArray"), ee = a(function(r) {
    if (!r) return null;
    var e = Ve.create(r);
    return e.parse();
  }, "parseStringArray"), ar = a(function(r) {
    if (!r) return null;
    var e = Ve.create(
      r,
      function(t) {
        return t !== null && (t = Et(t)), t;
      }
    );
    return e.parse();
  }, "parseDateArray"), cu = a(function(r) {
    if (!r)
      return null;
    var e = Ve.create(r, function(t) {
      return t !== null && (t = Wi(t)), t;
    });
    return e.parse();
  }, "parseIntervalArray"), lu = a(function(r) {
    return r ? Ke.parse(r, At(Hi)) : null;
  }, "parseByteAArray"), ur = a(function(r) {
    return parseInt(r, 10);
  }, "parseInteger"), $i = a(function(r) {
    var e = String(r);
    return /^\d+$/.test(e) ? e : r;
  }, "parseBigInteger"), Ni = a(function(r) {
    return r ? Ke.parse(r, At(JSON.parse)) : null;
  }, "parseJsonArray"), cr = a(
    function(r) {
      return r[0] !== "(" ? null : (r = r.substring(1, r.length - 1).split(","), { x: parseFloat(r[0]), y: parseFloat(
        r[1]
      ) });
    },
    "parsePoint"
  ), fu = a(function(r) {
    if (r[0] !== "<" && r[1] !== "(") return null;
    for (var e = "(", t = "", n = false, i = 2; i < r.length - 1; i++) {
      if (n || (e += r[i]), r[i] === ")") {
        n = true;
        continue;
      } else if (!n) continue;
      r[i] !== "," && (t += r[i]);
    }
    var s = cr(e);
    return s.radius = parseFloat(t), s;
  }, "parseCircle"), hu = a(function(r) {
    r(20, $i), r(21, ur), r(23, ur), r(26, ur), r(700, parseFloat), r(701, parseFloat), r(16, ji), r(1082, Et), r(1114, Et), r(1184, Et), r(
      600,
      cr
    ), r(651, ee), r(718, fu), r(1e3, su), r(1001, lu), r(1005, sr), r(1007, sr), r(1028, sr), r(1016, au), r(1017, uu), r(1021, or), r(1022, or), r(1231, or), r(1014, ee), r(1015, ee), r(1008, ee), r(1009, ee), r(1040, ee), r(1041, ee), r(
      1115,
      ar
    ), r(1182, ar), r(1185, ar), r(1186, Wi), r(1187, cu), r(17, Hi), r(114, JSON.parse.bind(JSON)), r(3802, JSON.parse.bind(JSON)), r(199, Ni), r(3807, Ni), r(3907, ee), r(2951, ee), r(791, ee), r(1183, ee), r(1270, ee);
  }, "init");
  Gi.exports = { init: hu };
});
var zi = T((Jf, Vi) => {
  "use strict";
  h();
  var z = 1e6;
  function pu(r) {
    var e = r.readInt32BE(0), t = r.readUInt32BE(
      4
    ), n = "";
    e < 0 && (e = ~e + (t === 0), t = ~t + 1 >>> 0, n = "-");
    var i = "", s, o, u, c, l, f;
    {
      if (s = e % z, e = e / z >>> 0, o = 4294967296 * s + t, t = o / z >>> 0, u = "" + (o - z * t), t === 0 && e === 0) return n + u + i;
      for (c = "", l = 6 - u.length, f = 0; f < l; f++) c += "0";
      i = c + u + i;
    }
    {
      if (s = e % z, e = e / z >>> 0, o = 4294967296 * s + t, t = o / z >>> 0, u = "" + (o - z * t), t === 0 && e === 0) return n + u + i;
      for (c = "", l = 6 - u.length, f = 0; f < l; f++) c += "0";
      i = c + u + i;
    }
    {
      if (s = e % z, e = e / z >>> 0, o = 4294967296 * s + t, t = o / z >>> 0, u = "" + (o - z * t), t === 0 && e === 0) return n + u + i;
      for (c = "", l = 6 - u.length, f = 0; f < l; f++) c += "0";
      i = c + u + i;
    }
    return s = e % z, o = 4294967296 * s + t, u = "" + o % z, n + u + i;
  }
  a(pu, "readInt8");
  Vi.exports = pu;
});
var es = T((th, Xi) => {
  h();
  var du = zi(), B2 = a(function(r, e, t, n, i) {
    t = t || 0, n = n || false, i = i || function(w, S, k) {
      return w * Math.pow(2, k) + S;
    };
    var s = t >> 3, o = a(function(w) {
      return n ? ~w & 255 : w;
    }, "inv"), u = 255, c = 8 - t % 8;
    e < c && (u = 255 << 8 - e & 255, c = e), t && (u = u >> t % 8);
    var l = 0;
    t % 8 + e >= 8 && (l = i(0, o(r[s]) & u, c));
    for (var f = e + t >> 3, m = s + 1; m < f; m++) l = i(l, o(
      r[m]
    ), 8);
    var g = (e + t) % 8;
    return g > 0 && (l = i(l, o(r[f]) >> 8 - g, g)), l;
  }, "parseBits"), Ji = a(function(r, e, t) {
    var n = Math.pow(2, t - 1) - 1, i = B2(r, 1), s = B2(r, t, 1);
    if (s === 0) return 0;
    var o = 1, u = a(function(l, f, m) {
      l === 0 && (l = 1);
      for (var g = 1; g <= m; g++) o /= 2, (f & 1 << m - g) > 0 && (l += o);
      return l;
    }, "parsePrecisionBits"), c = B2(r, e, t + 1, false, u);
    return s == Math.pow(
      2,
      t + 1
    ) - 1 ? c === 0 ? i === 0 ? 1 / 0 : -1 / 0 : NaN : (i === 0 ? 1 : -1) * Math.pow(2, s - n) * c;
  }, "parseFloatFromBits"), yu = a(function(r) {
    return B2(r, 1) == 1 ? -1 * (B2(r, 15, 1, true) + 1) : B2(r, 15, 1);
  }, "parseInt16"), Yi = a(function(r) {
    return B2(r, 1) == 1 ? -1 * (B2(
      r,
      31,
      1,
      true
    ) + 1) : B2(r, 31, 1);
  }, "parseInt32"), mu = a(function(r) {
    return Ji(r, 23, 8);
  }, "parseFloat32"), gu = a(function(r) {
    return Ji(r, 52, 11);
  }, "parseFloat64"), wu = a(function(r) {
    var e = B2(r, 16, 32);
    if (e == 49152) return NaN;
    for (var t = Math.pow(1e4, B2(r, 16, 16)), n = 0, i = [], s = B2(r, 16), o = 0; o < s; o++) n += B2(r, 16, 64 + 16 * o) * t, t /= 1e4;
    var u = Math.pow(10, B2(
      r,
      16,
      48
    ));
    return (e === 0 ? 1 : -1) * Math.round(n * u) / u;
  }, "parseNumeric"), Zi = a(function(r, e) {
    var t = B2(e, 1), n = B2(
      e,
      63,
      1
    ), i = new Date((t === 0 ? 1 : -1) * n / 1e3 + 9466848e5);
    return r || i.setTime(i.getTime() + i.getTimezoneOffset() * 6e4), i.usec = n % 1e3, i.getMicroSeconds = function() {
      return this.usec;
    }, i.setMicroSeconds = function(s) {
      this.usec = s;
    }, i.getUTCMicroSeconds = function() {
      return this.usec;
    }, i;
  }, "parseDate"), ze = a(
    function(r) {
      for (var e = B2(
        r,
        32
      ), t = B2(r, 32, 32), n = B2(r, 32, 64), i = 96, s = [], o = 0; o < e; o++) s[o] = B2(r, 32, i), i += 32, i += 32;
      var u = a(function(l) {
        var f = B2(r, 32, i);
        if (i += 32, f == 4294967295) return null;
        var m;
        if (l == 23 || l == 20) return m = B2(r, f * 8, i), i += f * 8, m;
        if (l == 25) return m = r.toString(this.encoding, i >> 3, (i += f << 3) >> 3), m;
        console.log("ERROR: ElementType not implemented: " + l);
      }, "parseElement"), c = a(function(l, f) {
        var m = [], g;
        if (l.length > 1) {
          var w = l.shift();
          for (g = 0; g < w; g++) m[g] = c(l, f);
          l.unshift(w);
        } else for (g = 0; g < l[0]; g++) m[g] = u(f);
        return m;
      }, "parse");
      return c(s, n);
    },
    "parseArray"
  ), bu = a(function(r) {
    return r.toString("utf8");
  }, "parseText"), xu = a(function(r) {
    return r === null ? null : B2(r, 8) > 0;
  }, "parseBool"), vu = a(function(r) {
    r(20, du), r(21, yu), r(23, Yi), r(26, Yi), r(1700, wu), r(700, mu), r(701, gu), r(16, xu), r(1114, Zi.bind(null, false)), r(1184, Zi.bind(null, true)), r(1e3, ze), r(1007, ze), r(1016, ze), r(1008, ze), r(1009, ze), r(25, bu);
  }, "init");
  Xi.exports = { init: vu };
});
var rs = T((ih, ts2) => {
  h();
  ts2.exports = {
    BOOL: 16,
    BYTEA: 17,
    CHAR: 18,
    INT8: 20,
    INT2: 21,
    INT4: 23,
    REGPROC: 24,
    TEXT: 25,
    OID: 26,
    TID: 27,
    XID: 28,
    CID: 29,
    JSON: 114,
    XML: 142,
    PG_NODE_TREE: 194,
    SMGR: 210,
    PATH: 602,
    POLYGON: 604,
    CIDR: 650,
    FLOAT4: 700,
    FLOAT8: 701,
    ABSTIME: 702,
    RELTIME: 703,
    TINTERVAL: 704,
    CIRCLE: 718,
    MACADDR8: 774,
    MONEY: 790,
    MACADDR: 829,
    INET: 869,
    ACLITEM: 1033,
    BPCHAR: 1042,
    VARCHAR: 1043,
    DATE: 1082,
    TIME: 1083,
    TIMESTAMP: 1114,
    TIMESTAMPTZ: 1184,
    INTERVAL: 1186,
    TIMETZ: 1266,
    BIT: 1560,
    VARBIT: 1562,
    NUMERIC: 1700,
    REFCURSOR: 1790,
    REGPROCEDURE: 2202,
    REGOPER: 2203,
    REGOPERATOR: 2204,
    REGCLASS: 2205,
    REGTYPE: 2206,
    UUID: 2950,
    TXID_SNAPSHOT: 2970,
    PG_LSN: 3220,
    PG_NDISTINCT: 3361,
    PG_DEPENDENCIES: 3402,
    TSVECTOR: 3614,
    TSQUERY: 3615,
    GTSVECTOR: 3642,
    REGCONFIG: 3734,
    REGDICTIONARY: 3769,
    JSONB: 3802,
    REGNAMESPACE: 4089,
    REGROLE: 4096
  };
});
var Je = T((Ze) => {
  h();
  var Su = Ki(), Eu = es(), Au = rr(), Cu = rs();
  Ze.getTypeParser = _u;
  Ze.setTypeParser = Tu;
  Ze.arrayParser = Au;
  Ze.builtins = Cu;
  var Ye = { text: {}, binary: {} };
  function ns(r) {
    return String(r);
  }
  a(ns, "noParse");
  function _u(r, e) {
    return e = e || "text", Ye[e] && Ye[e][r] || ns;
  }
  a(_u, "getTypeParser");
  function Tu(r, e, t) {
    typeof e == "function" && (t = e, e = "text"), Ye[e][r] = t;
  }
  a(Tu, "setTypeParser");
  Su.init(function(r, e) {
    Ye.text[r] = e;
  });
  Eu.init(function(r, e) {
    Ye.binary[r] = e;
  });
});
var _t = T((ch, is) => {
  "use strict";
  h();
  var Iu = Je();
  function Ct(r) {
    this._types = r || Iu, this.text = {}, this.binary = {};
  }
  a(Ct, "TypeOverrides");
  Ct.prototype.getOverrides = function(r) {
    switch (r) {
      case "text":
        return this.text;
      case "binary":
        return this.binary;
      default:
        return {};
    }
  };
  Ct.prototype.setTypeParser = function(r, e, t) {
    typeof e == "function" && (t = e, e = "text"), this.getOverrides(e)[r] = t;
  };
  Ct.prototype.getTypeParser = function(r, e) {
    return e = e || "text", this.getOverrides(e)[r] || this._types.getTypeParser(r, e);
  };
  is.exports = Ct;
});
function Xe(r) {
  let e = 1779033703, t = 3144134277, n = 1013904242, i = 2773480762, s = 1359893119, o = 2600822924, u = 528734635, c = 1541459225, l = 0, f = 0, m = [
    1116352408,
    1899447441,
    3049323471,
    3921009573,
    961987163,
    1508970993,
    2453635748,
    2870763221,
    3624381080,
    310598401,
    607225278,
    1426881987,
    1925078388,
    2162078206,
    2614888103,
    3248222580,
    3835390401,
    4022224774,
    264347078,
    604807628,
    770255983,
    1249150122,
    1555081692,
    1996064986,
    2554220882,
    2821834349,
    2952996808,
    3210313671,
    3336571891,
    3584528711,
    113926993,
    338241895,
    666307205,
    773529912,
    1294757372,
    1396182291,
    1695183700,
    1986661051,
    2177026350,
    2456956037,
    2730485921,
    2820302411,
    3259730800,
    3345764771,
    3516065817,
    3600352804,
    4094571909,
    275423344,
    430227734,
    506948616,
    659060556,
    883997877,
    958139571,
    1322822218,
    1537002063,
    1747873779,
    1955562222,
    2024104815,
    2227730452,
    2361852424,
    2428436474,
    2756734187,
    3204031479,
    3329325298
  ], g = a((I, C) => I >>> C | I << 32 - C, "rrot"), w = new Uint32Array(64), S = new Uint8Array(64), k = a(() => {
    for (let R = 0, $ = 0; R < 16; R++, $ += 4) w[R] = S[$] << 24 | S[$ + 1] << 16 | S[$ + 2] << 8 | S[$ + 3];
    for (let R = 16; R < 64; R++) {
      let $ = g(w[R - 15], 7) ^ g(w[R - 15], 18) ^ w[R - 15] >>> 3, Ee = g(
        w[R - 2],
        17
      ) ^ g(w[R - 2], 19) ^ w[R - 2] >>> 10;
      w[R] = w[R - 16] + $ + w[R - 7] + Ee | 0;
    }
    let I = e, C = t, re = n, ne = i, j = s, oe = o, ae = u, me = c;
    for (let R = 0; R < 64; R++) {
      let $ = g(j, 6) ^ g(j, 11) ^ g(j, 25), Ee = j & oe ^ ~j & ae, ue = me + $ + Ee + m[R] + w[R] | 0, Te = g(I, 2) ^ g(
        I,
        13
      ) ^ g(I, 22), ce = I & C ^ I & re ^ C & re, G = Te + ce | 0;
      me = ae, ae = oe, oe = j, j = ne + ue | 0, ne = re, re = C, C = I, I = ue + G | 0;
    }
    e = e + I | 0, t = t + C | 0, n = n + re | 0, i = i + ne | 0, s = s + j | 0, o = o + oe | 0, u = u + ae | 0, c = c + me | 0, f = 0;
  }, "process"), Q = a(
    (I) => {
      typeof I == "string" && (I = new TextEncoder().encode(I));
      for (let C = 0; C < I.length; C++) S[f++] = I[C], f === 64 && k();
      l += I.length;
    },
    "add"
  ), he = a(() => {
    if (S[f++] = 128, f == 64 && k(), f + 8 > 64) {
      for (; f < 64; ) S[f++] = 0;
      k();
    }
    for (; f < 58; ) S[f++] = 0;
    let I = l * 8;
    S[f++] = I / 1099511627776 & 255, S[f++] = I / 4294967296 & 255, S[f++] = I >>> 24, S[f++] = I >>> 16 & 255, S[f++] = I >>> 8 & 255, S[f++] = I & 255, k();
    let C = new Uint8Array(32);
    return C[0] = e >>> 24, C[1] = e >>> 16 & 255, C[2] = e >>> 8 & 255, C[3] = e & 255, C[4] = t >>> 24, C[5] = t >>> 16 & 255, C[6] = t >>> 8 & 255, C[7] = t & 255, C[8] = n >>> 24, C[9] = n >>> 16 & 255, C[10] = n >>> 8 & 255, C[11] = n & 255, C[12] = i >>> 24, C[13] = i >>> 16 & 255, C[14] = i >>> 8 & 255, C[15] = i & 255, C[16] = s >>> 24, C[17] = s >>> 16 & 255, C[18] = s >>> 8 & 255, C[19] = s & 255, C[20] = o >>> 24, C[21] = o >>> 16 & 255, C[22] = o >>> 8 & 255, C[23] = o & 255, C[24] = u >>> 24, C[25] = u >>> 16 & 255, C[26] = u >>> 8 & 255, C[27] = u & 255, C[28] = c >>> 24, C[29] = c >>> 16 & 255, C[30] = c >>> 8 & 255, C[31] = c & 255, C;
  }, "digest");
  return r === void 0 ? { add: Q, digest: he } : (Q(r), he());
}
var ss = K(() => {
  "use strict";
  h();
  a(Xe, "sha256");
});
var M;
var et;
var os = K(() => {
  "use strict";
  h();
  M = class M2 {
    constructor() {
      E(this, "_dataLength", 0);
      E(this, "_bufferLength", 0);
      E(this, "_state", new Int32Array(4));
      E(this, "_buffer", new ArrayBuffer(68));
      E(this, "_buffer8");
      E(this, "_buffer32");
      this._buffer8 = new Uint8Array(this._buffer, 0, 68), this._buffer32 = new Uint32Array(this._buffer, 0, 17), this.start();
    }
    static hashByteArray(e, t = false) {
      return this.onePassHasher.start().appendByteArray(
        e
      ).end(t);
    }
    static hashStr(e, t = false) {
      return this.onePassHasher.start().appendStr(e).end(t);
    }
    static hashAsciiStr(e, t = false) {
      return this.onePassHasher.start().appendAsciiStr(e).end(t);
    }
    static _hex(e) {
      let t = M2.hexChars, n = M2.hexOut, i, s, o, u;
      for (u = 0; u < 4; u += 1) for (s = u * 8, i = e[u], o = 0; o < 8; o += 2) n[s + 1 + o] = t.charAt(i & 15), i >>>= 4, n[s + 0 + o] = t.charAt(
        i & 15
      ), i >>>= 4;
      return n.join("");
    }
    static _md5cycle(e, t) {
      let n = e[0], i = e[1], s = e[2], o = e[3];
      n += (i & s | ~i & o) + t[0] - 680876936 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[1] - 389564586 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[2] + 606105819 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[3] - 1044525330 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[4] - 176418897 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[5] + 1200080426 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[6] - 1473231341 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[7] - 45705983 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[8] + 1770035416 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[9] - 1958414417 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[10] - 42063 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[11] - 1990404162 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[12] + 1804603682 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[13] - 40341101 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[14] - 1502002290 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[15] + 1236535329 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & o | s & ~o) + t[1] - 165796510 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[6] - 1069501632 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[11] + 643717713 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[0] - 373897302 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[5] - 701558691 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[10] + 38016083 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[15] - 660478335 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[4] - 405537848 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[9] + 568446438 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[14] - 1019803690 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[3] - 187363961 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[8] + 1163531501 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[13] - 1444681467 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[2] - 51403784 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[7] + 1735328473 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[12] - 1926607734 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i ^ s ^ o) + t[5] - 378558 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[8] - 2022574463 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[11] + 1839030562 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[14] - 35309556 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[1] - 1530992060 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[4] + 1272893353 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[7] - 155497632 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[10] - 1094730640 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[13] + 681279174 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[0] - 358537222 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[3] - 722521979 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[6] + 76029189 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[9] - 640364487 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[12] - 421815835 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[15] + 530742520 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[2] - 995338651 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (s ^ (i | ~o)) + t[0] - 198630844 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[7] + 1126891415 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[14] - 1416354905 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[5] - 57434055 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[12] + 1700485571 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[3] - 1894986606 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[10] - 1051523 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[1] - 2054922799 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[8] + 1873313359 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[15] - 30611744 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[6] - 1560198380 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[13] + 1309151649 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[4] - 145523070 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[11] - 1120210379 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[2] + 718787259 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[9] - 343485551 | 0, i = (i << 21 | i >>> 11) + s | 0, e[0] = n + e[0] | 0, e[1] = i + e[1] | 0, e[2] = s + e[2] | 0, e[3] = o + e[3] | 0;
    }
    start() {
      return this._dataLength = 0, this._bufferLength = 0, this._state.set(M2.stateIdentity), this;
    }
    appendStr(e) {
      let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o;
      for (o = 0; o < e.length; o += 1) {
        if (s = e.charCodeAt(o), s < 128) t[i++] = s;
        else if (s < 2048) t[i++] = (s >>> 6) + 192, t[i++] = s & 63 | 128;
        else if (s < 55296 || s > 56319) t[i++] = (s >>> 12) + 224, t[i++] = s >>> 6 & 63 | 128, t[i++] = s & 63 | 128;
        else {
          if (s = (s - 55296) * 1024 + (e.charCodeAt(++o) - 56320) + 65536, s > 1114111) throw new Error(
            "Unicode standard supports code points up to U+10FFFF"
          );
          t[i++] = (s >>> 18) + 240, t[i++] = s >>> 12 & 63 | 128, t[i++] = s >>> 6 & 63 | 128, t[i++] = s & 63 | 128;
        }
        i >= 64 && (this._dataLength += 64, M2._md5cycle(this._state, n), i -= 64, n[0] = n[16]);
      }
      return this._bufferLength = i, this;
    }
    appendAsciiStr(e) {
      let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o = 0;
      for (; ; ) {
        for (s = Math.min(e.length - o, 64 - i); s--; ) t[i++] = e.charCodeAt(o++);
        if (i < 64) break;
        this._dataLength += 64, M2._md5cycle(this._state, n), i = 0;
      }
      return this._bufferLength = i, this;
    }
    appendByteArray(e) {
      let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o = 0;
      for (; ; ) {
        for (s = Math.min(e.length - o, 64 - i); s--; ) t[i++] = e[o++];
        if (i < 64) break;
        this._dataLength += 64, M2._md5cycle(this._state, n), i = 0;
      }
      return this._bufferLength = i, this;
    }
    getState() {
      let e = this._state;
      return { buffer: String.fromCharCode.apply(null, Array.from(this._buffer8)), buflen: this._bufferLength, length: this._dataLength, state: [e[0], e[1], e[2], e[3]] };
    }
    setState(e) {
      let t = e.buffer, n = e.state, i = this._state, s;
      for (this._dataLength = e.length, this._bufferLength = e.buflen, i[0] = n[0], i[1] = n[1], i[2] = n[2], i[3] = n[3], s = 0; s < t.length; s += 1) this._buffer8[s] = t.charCodeAt(s);
    }
    end(e = false) {
      let t = this._bufferLength, n = this._buffer8, i = this._buffer32, s = (t >> 2) + 1;
      this._dataLength += t;
      let o = this._dataLength * 8;
      if (n[t] = 128, n[t + 1] = n[t + 2] = n[t + 3] = 0, i.set(M2.buffer32Identity.subarray(s), s), t > 55 && (M2._md5cycle(this._state, i), i.set(M2.buffer32Identity)), o <= 4294967295) i[14] = o;
      else {
        let u = o.toString(16).match(/(.*?)(.{0,8})$/);
        if (u === null) return;
        let c = parseInt(
          u[2],
          16
        ), l = parseInt(u[1], 16) || 0;
        i[14] = c, i[15] = l;
      }
      return M2._md5cycle(this._state, i), e ? this._state : M2._hex(
        this._state
      );
    }
  };
  a(M, "Md5"), E(M, "stateIdentity", new Int32Array([1732584193, -271733879, -1732584194, 271733878])), E(M, "buffer32Identity", new Int32Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])), E(M, "hexChars", "0123456789abcdef"), E(M, "hexOut", []), E(M, "onePassHasher", new M());
  et = M;
});
var lr = {};
se(lr, { createHash: () => Ru, createHmac: () => Lu, randomBytes: () => Pu });
function Pu(r) {
  return crypto.getRandomValues(d.alloc(r));
}
function Ru(r) {
  if (r === "sha256") return { update: a(function(e) {
    return { digest: a(
      function() {
        return d.from(Xe(e));
      },
      "digest"
    ) };
  }, "update") };
  if (r === "md5") return { update: a(function(e) {
    return {
      digest: a(function() {
        return typeof e == "string" ? et.hashStr(e) : et.hashByteArray(e);
      }, "digest")
    };
  }, "update") };
  throw new Error(`Hash type '${r}' not supported`);
}
function Lu(r, e) {
  if (r !== "sha256") throw new Error(`Only sha256 is supported (requested: '${r}')`);
  return { update: a(function(t) {
    return { digest: a(
      function() {
        typeof e == "string" && (e = new TextEncoder().encode(e)), typeof t == "string" && (t = new TextEncoder().encode(
          t
        ));
        let n = e.length;
        if (n > 64) e = Xe(e);
        else if (n < 64) {
          let c = new Uint8Array(64);
          c.set(e), e = c;
        }
        let i = new Uint8Array(
          64
        ), s = new Uint8Array(64);
        for (let c = 0; c < 64; c++) i[c] = 54 ^ e[c], s[c] = 92 ^ e[c];
        let o = new Uint8Array(t.length + 64);
        o.set(i, 0), o.set(t, 64);
        let u = new Uint8Array(96);
        return u.set(s, 0), u.set(Xe(o), 64), d.from(Xe(u));
      },
      "digest"
    ) };
  }, "update") };
}
var fr = K(() => {
  "use strict";
  h();
  ss();
  os();
  a(Pu, "randomBytes");
  a(Ru, "createHash");
  a(Lu, "createHmac");
});
var tt = T((Sh, hr) => {
  "use strict";
  h();
  hr.exports = {
    host: "localhost",
    user: y.platform === "win32" ? y.env.USERNAME : y.env.USER,
    database: void 0,
    password: null,
    connectionString: void 0,
    port: 5432,
    rows: 0,
    binary: false,
    max: 10,
    idleTimeoutMillis: 3e4,
    client_encoding: "",
    ssl: false,
    application_name: void 0,
    fallback_application_name: void 0,
    options: void 0,
    parseInputDatesAsUTC: false,
    statement_timeout: false,
    lock_timeout: false,
    idle_in_transaction_session_timeout: false,
    query_timeout: false,
    connect_timeout: 0,
    keepalives: 1,
    keepalives_idle: 0
  };
  var ke = Je(), Bu = ke.getTypeParser(20, "text"), Fu = ke.getTypeParser(
    1016,
    "text"
  );
  hr.exports.__defineSetter__("parseInt8", function(r) {
    ke.setTypeParser(20, "text", r ? ke.getTypeParser(
      23,
      "text"
    ) : Bu), ke.setTypeParser(1016, "text", r ? ke.getTypeParser(1007, "text") : Fu);
  });
});
var rt = T((Ah, us) => {
  "use strict";
  h();
  var Mu = (fr(), O(lr)), ku = tt();
  function Ou(r) {
    var e = r.replace(
      /\\/g,
      "\\\\"
    ).replace(/"/g, '\\"');
    return '"' + e + '"';
  }
  a(Ou, "escapeElement");
  function as(r) {
    for (var e = "{", t = 0; t < r.length; t++) t > 0 && (e = e + ","), r[t] === null || typeof r[t] > "u" ? e = e + "NULL" : Array.isArray(r[t]) ? e = e + as(r[t]) : r[t] instanceof d ? e += "\\\\x" + r[t].toString("hex") : e += Ou(Tt(r[t]));
    return e = e + "}", e;
  }
  a(as, "arrayString");
  var Tt = a(function(r, e) {
    if (r == null) return null;
    if (r instanceof d) return r;
    if (ArrayBuffer.isView(r)) {
      var t = d.from(r.buffer, r.byteOffset, r.byteLength);
      return t.length === r.byteLength ? t : t.slice(r.byteOffset, r.byteOffset + r.byteLength);
    }
    return r instanceof Date ? ku.parseInputDatesAsUTC ? Qu(r) : Du(r) : Array.isArray(r) ? as(r) : typeof r == "object" ? Uu(r, e) : r.toString();
  }, "prepareValue");
  function Uu(r, e) {
    if (r && typeof r.toPostgres == "function") {
      if (e = e || [], e.indexOf(r) !== -1) throw new Error('circular reference detected while preparing "' + r + '" for query');
      return e.push(r), Tt(r.toPostgres(Tt), e);
    }
    return JSON.stringify(r);
  }
  a(Uu, "prepareObject");
  function W(r, e) {
    for (r = "" + r; r.length < e; ) r = "0" + r;
    return r;
  }
  a(W, "pad");
  function Du(r) {
    var e = -r.getTimezoneOffset(), t = r.getFullYear(), n = t < 1;
    n && (t = Math.abs(t) + 1);
    var i = W(t, 4) + "-" + W(r.getMonth() + 1, 2) + "-" + W(r.getDate(), 2) + "T" + W(
      r.getHours(),
      2
    ) + ":" + W(r.getMinutes(), 2) + ":" + W(r.getSeconds(), 2) + "." + W(r.getMilliseconds(), 3);
    return e < 0 ? (i += "-", e *= -1) : i += "+", i += W(Math.floor(e / 60), 2) + ":" + W(e % 60, 2), n && (i += " BC"), i;
  }
  a(Du, "dateToString");
  function Qu(r) {
    var e = r.getUTCFullYear(), t = e < 1;
    t && (e = Math.abs(e) + 1);
    var n = W(e, 4) + "-" + W(r.getUTCMonth() + 1, 2) + "-" + W(r.getUTCDate(), 2) + "T" + W(r.getUTCHours(), 2) + ":" + W(r.getUTCMinutes(), 2) + ":" + W(r.getUTCSeconds(), 2) + "." + W(
      r.getUTCMilliseconds(),
      3
    );
    return n += "+00:00", t && (n += " BC"), n;
  }
  a(Qu, "dateToStringUTC");
  function qu(r, e, t) {
    return r = typeof r == "string" ? { text: r } : r, e && (typeof e == "function" ? r.callback = e : r.values = e), t && (r.callback = t), r;
  }
  a(qu, "normalizeQueryConfig");
  var pr = a(function(r) {
    return Mu.createHash("md5").update(r, "utf-8").digest("hex");
  }, "md5"), Nu = a(
    function(r, e, t) {
      var n = pr(e + r), i = pr(d.concat([d.from(n), t]));
      return "md5" + i;
    },
    "postgresMd5PasswordHash"
  );
  us.exports = {
    prepareValue: a(function(e) {
      return Tt(e);
    }, "prepareValueWrapper"),
    normalizeQueryConfig: qu,
    postgresMd5PasswordHash: Nu,
    md5: pr
  };
});
var nt = {};
se(nt, { default: () => ju });
var ju;
var it = K(() => {
  "use strict";
  h();
  ju = {};
});
var xs = T((qh, bs) => {
  "use strict";
  h();
  var dr = (fr(), O(lr));
  function $u(r) {
    if (r.indexOf("SCRAM-SHA-256") === -1) throw new Error("SASL: Only mechanism SCRAM-SHA-256 is currently supported");
    let e = dr.randomBytes(
      18
    ).toString("base64");
    return { mechanism: "SCRAM-SHA-256", clientNonce: e, response: "n,,n=*,r=" + e, message: "SASLInitialResponse" };
  }
  a($u, "startSession");
  function Gu(r, e, t) {
    if (r.message !== "SASLInitialResponse") throw new Error(
      "SASL: Last message was not SASLInitialResponse"
    );
    if (typeof e != "string") throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a string");
    if (typeof t != "string") throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: serverData must be a string");
    let n = zu(t);
    if (n.nonce.startsWith(r.clientNonce)) {
      if (n.nonce.length === r.clientNonce.length) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce is too short");
    } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce does not start with client nonce");
    var i = d.from(n.salt, "base64"), s = Ju(e, i, n.iteration), o = Oe(s, "Client Key"), u = Zu(
      o
    ), c = "n=*,r=" + r.clientNonce, l = "r=" + n.nonce + ",s=" + n.salt + ",i=" + n.iteration, f = "c=biws,r=" + n.nonce, m = c + "," + l + "," + f, g = Oe(u, m), w = ws(o, g), S = w.toString("base64"), k = Oe(s, "Server Key"), Q = Oe(k, m);
    r.message = "SASLResponse", r.serverSignature = Q.toString("base64"), r.response = f + ",p=" + S;
  }
  a(Gu, "continueSession");
  function Ku(r, e) {
    if (r.message !== "SASLResponse") throw new Error("SASL: Last message was not SASLResponse");
    if (typeof e != "string") throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: serverData must be a string");
    let { serverSignature: t } = Yu(
      e
    );
    if (t !== r.serverSignature) throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature does not match");
  }
  a(Ku, "finalizeSession");
  function Vu(r) {
    if (typeof r != "string") throw new TypeError("SASL: text must be a string");
    return r.split("").map((e, t) => r.charCodeAt(t)).every((e) => e >= 33 && e <= 43 || e >= 45 && e <= 126);
  }
  a(Vu, "isPrintableChars");
  function ms(r) {
    return /^(?:[a-zA-Z0-9+/]{4})*(?:[a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(r);
  }
  a(ms, "isBase64");
  function gs(r) {
    if (typeof r != "string") throw new TypeError("SASL: attribute pairs text must be a string");
    return new Map(r.split(",").map((e) => {
      if (!/^.=/.test(e)) throw new Error("SASL: Invalid attribute pair entry");
      let t = e[0], n = e.substring(2);
      return [t, n];
    }));
  }
  a(gs, "parseAttributePairs");
  function zu(r) {
    let e = gs(r), t = e.get("r");
    if (t) {
      if (!Vu(t)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce must only contain printable characters");
    } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce missing");
    let n = e.get("s");
    if (n) {
      if (!ms(n)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt must be base64");
    } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt missing");
    let i = e.get("i");
    if (i) {
      if (!/^[1-9][0-9]*$/.test(i)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: invalid iteration count");
    } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: iteration missing");
    let s = parseInt(i, 10);
    return { nonce: t, salt: n, iteration: s };
  }
  a(zu, "parseServerFirstMessage");
  function Yu(r) {
    let t = gs(r).get("v");
    if (t) {
      if (!ms(t)) throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature must be base64");
    } else throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature is missing");
    return { serverSignature: t };
  }
  a(Yu, "parseServerFinalMessage");
  function ws(r, e) {
    if (!d.isBuffer(r)) throw new TypeError("first argument must be a Buffer");
    if (!d.isBuffer(e)) throw new TypeError(
      "second argument must be a Buffer"
    );
    if (r.length !== e.length) throw new Error("Buffer lengths must match");
    if (r.length === 0) throw new Error("Buffers cannot be empty");
    return d.from(r.map((t, n) => r[n] ^ e[n]));
  }
  a(ws, "xorBuffers");
  function Zu(r) {
    return dr.createHash("sha256").update(r).digest();
  }
  a(Zu, "sha256");
  function Oe(r, e) {
    return dr.createHmac("sha256", r).update(e).digest();
  }
  a(Oe, "hmacSha256");
  function Ju(r, e, t) {
    for (var n = Oe(
      r,
      d.concat([e, d.from([0, 0, 0, 1])])
    ), i = n, s = 0; s < t - 1; s++) n = Oe(r, n), i = ws(i, n);
    return i;
  }
  a(Ju, "Hi");
  bs.exports = { startSession: $u, continueSession: Gu, finalizeSession: Ku };
});
var yr = {};
se(yr, { join: () => Xu });
function Xu(...r) {
  return r.join("/");
}
var mr = K(() => {
  "use strict";
  h();
  a(
    Xu,
    "join"
  );
});
var gr = {};
se(gr, { stat: () => ec });
function ec(r, e) {
  e(new Error("No filesystem"));
}
var wr = K(() => {
  "use strict";
  h();
  a(ec, "stat");
});
var br = {};
se(br, { default: () => tc });
var tc;
var xr = K(() => {
  "use strict";
  h();
  tc = {};
});
var vs = {};
se(vs, { StringDecoder: () => vr });
var Sr;
var vr;
var Ss = K(() => {
  "use strict";
  h();
  Sr = class Sr {
    constructor(e) {
      E(this, "td");
      this.td = new TextDecoder(e);
    }
    write(e) {
      return this.td.decode(e, { stream: true });
    }
    end(e) {
      return this.td.decode(e);
    }
  };
  a(Sr, "StringDecoder");
  vr = Sr;
});
var _s = T((Yh, Cs) => {
  "use strict";
  h();
  var { Transform: rc } = (xr(), O(br)), { StringDecoder: nc } = (Ss(), O(vs)), Se = /* @__PURE__ */ Symbol(
    "last"
  ), It = /* @__PURE__ */ Symbol("decoder");
  function ic(r, e, t) {
    let n;
    if (this.overflow) {
      if (n = this[It].write(r).split(
        this.matcher
      ), n.length === 1) return t();
      n.shift(), this.overflow = false;
    } else this[Se] += this[It].write(r), n = this[Se].split(this.matcher);
    this[Se] = n.pop();
    for (let i = 0; i < n.length; i++) try {
      As(this, this.mapper(n[i]));
    } catch (s) {
      return t(s);
    }
    if (this.overflow = this[Se].length > this.maxLength, this.overflow && !this.skipOverflow) {
      t(new Error(
        "maximum buffer reached"
      ));
      return;
    }
    t();
  }
  a(ic, "transform");
  function sc(r) {
    if (this[Se] += this[It].end(), this[Se])
      try {
        As(this, this.mapper(this[Se]));
      } catch (e) {
        return r(e);
      }
    r();
  }
  a(sc, "flush");
  function As(r, e) {
    e !== void 0 && r.push(e);
  }
  a(As, "push");
  function Es(r) {
    return r;
  }
  a(Es, "noop");
  function oc(r, e, t) {
    switch (r = r || /\r?\n/, e = e || Es, t = t || {}, arguments.length) {
      case 1:
        typeof r == "function" ? (e = r, r = /\r?\n/) : typeof r == "object" && !(r instanceof RegExp) && !r[Symbol.split] && (t = r, r = /\r?\n/);
        break;
      case 2:
        typeof r == "function" ? (t = e, e = r, r = /\r?\n/) : typeof e == "object" && (t = e, e = Es);
    }
    t = Object.assign({}, t), t.autoDestroy = true, t.transform = ic, t.flush = sc, t.readableObjectMode = true;
    let n = new rc(t);
    return n[Se] = "", n[It] = new nc("utf8"), n.matcher = r, n.mapper = e, n.maxLength = t.maxLength, n.skipOverflow = t.skipOverflow || false, n.overflow = false, n._destroy = function(i, s) {
      this._writableState.errorEmitted = false, s(i);
    }, n;
  }
  a(oc, "split");
  Cs.exports = oc;
});
var Ps = T((Xh, ye) => {
  "use strict";
  h();
  var Ts = (mr(), O(yr)), ac = (xr(), O(br)).Stream, uc = _s(), Is = (it(), O(nt)), cc = 5432, Pt = y.platform === "win32", st = y.stderr, lc = 56, fc = 7, hc = 61440, pc = 32768;
  function dc(r) {
    return (r & hc) == pc;
  }
  a(dc, "isRegFile");
  var Ue = ["host", "port", "database", "user", "password"], Er = Ue.length, yc = Ue[Er - 1];
  function Ar() {
    var r = st instanceof ac && st.writable === true;
    if (r) {
      var e = Array.prototype.slice.call(arguments).concat(`
`);
      st.write(Is.format.apply(Is, e));
    }
  }
  a(Ar, "warn");
  Object.defineProperty(ye.exports, "isWin", { get: a(function() {
    return Pt;
  }, "get"), set: a(function(r) {
    Pt = r;
  }, "set") });
  ye.exports.warnTo = function(r) {
    var e = st;
    return st = r, e;
  };
  ye.exports.getFileName = function(r) {
    var e = r || y.env, t = e.PGPASSFILE || (Pt ? Ts.join(e.APPDATA || "./", "postgresql", "pgpass.conf") : Ts.join(e.HOME || "./", ".pgpass"));
    return t;
  };
  ye.exports.usePgPass = function(r, e) {
    return Object.prototype.hasOwnProperty.call(y.env, "PGPASSWORD") ? false : Pt ? true : (e = e || "<unkn>", dc(r.mode) ? r.mode & (lc | fc) ? (Ar('WARNING: password file "%s" has group or world access; permissions should be u=rw (0600) or less', e), false) : true : (Ar('WARNING: password file "%s" is not a plain file', e), false));
  };
  var mc = ye.exports.match = function(r, e) {
    return Ue.slice(0, -1).reduce(function(t, n, i) {
      return i == 1 && Number(r[n] || cc) === Number(
        e[n]
      ) ? t && true : t && (e[n] === "*" || e[n] === r[n]);
    }, true);
  };
  ye.exports.getPassword = function(r, e, t) {
    var n, i = e.pipe(
      uc()
    );
    function s(c) {
      var l = gc(c);
      l && wc(l) && mc(r, l) && (n = l[yc], i.end());
    }
    a(s, "onLine");
    var o = a(function() {
      e.destroy(), t(n);
    }, "onEnd"), u = a(function(c) {
      e.destroy(), Ar("WARNING: error on reading file: %s", c), t(
        void 0
      );
    }, "onErr");
    e.on("error", u), i.on("data", s).on("end", o).on("error", u);
  };
  var gc = ye.exports.parseLine = function(r) {
    if (r.length < 11 || r.match(/^\s+#/)) return null;
    for (var e = "", t = "", n = 0, i = 0, s = 0, o = {}, u = false, c = a(
      function(f, m, g) {
        var w = r.substring(m, g);
        Object.hasOwnProperty.call(y.env, "PGPASS_NO_DEESCAPE") || (w = w.replace(/\\([:\\])/g, "$1")), o[Ue[f]] = w;
      },
      "addToObj"
    ), l = 0; l < r.length - 1; l += 1) {
      if (e = r.charAt(l + 1), t = r.charAt(
        l
      ), u = n == Er - 1, u) {
        c(n, i);
        break;
      }
      l >= 0 && e == ":" && t !== "\\" && (c(n, i, l + 1), i = l + 2, n += 1);
    }
    return o = Object.keys(o).length === Er ? o : null, o;
  }, wc = ye.exports.isValidEntry = function(r) {
    for (var e = { 0: function(o) {
      return o.length > 0;
    }, 1: function(o) {
      return o === "*" ? true : (o = Number(o), isFinite(o) && o > 0 && o < 9007199254740992 && Math.floor(o) === o);
    }, 2: function(o) {
      return o.length > 0;
    }, 3: function(o) {
      return o.length > 0;
    }, 4: function(o) {
      return o.length > 0;
    } }, t = 0; t < Ue.length; t += 1) {
      var n = e[t], i = r[Ue[t]] || "", s = n(i);
      if (!s) return false;
    }
    return true;
  };
});
var Ls = T((np, Cr) => {
  "use strict";
  h();
  var rp = (mr(), O(yr)), Rs = (wr(), O(gr)), Rt = Ps();
  Cr.exports = function(r, e) {
    var t = Rt.getFileName();
    Rs.stat(t, function(n, i) {
      if (n || !Rt.usePgPass(i, t)) return e(void 0);
      var s = Rs.createReadStream(
        t
      );
      Rt.getPassword(r, s, e);
    });
  };
  Cr.exports.warnTo = Rt.warnTo;
});
var Bs = {};
se(Bs, { default: () => bc });
var bc;
var Fs = K(() => {
  "use strict";
  h();
  bc = {};
});
var Ms = {};
se(Ms, { parse: () => xc });
function xc(r, e = false) {
  let { protocol: t } = new URL(r), n = "http:" + r.substring(
    t.length
  ), { username: i, password: s, host: o, hostname: u, port: c, pathname: l, search: f, searchParams: m, hash: g } = new URL(
    n
  );
  s = decodeURIComponent(s), i = decodeURIComponent(i), l = decodeURIComponent(l);
  let w = i + ":" + s, S = e ? Object.fromEntries(m.entries()) : f;
  return {
    href: r,
    protocol: t,
    auth: w,
    username: i,
    password: s,
    host: o,
    hostname: u,
    port: c,
    pathname: l,
    search: f,
    query: S,
    hash: g
  };
}
var ks = K(() => {
  "use strict";
  h();
  a(xc, "parse");
});
var Ir = T((up, Os) => {
  "use strict";
  h();
  var vc = (ks(), O(Ms)), _r = (wr(), O(gr));
  function Tr(r) {
    if (r.charAt(0) === "/") {
      var t = r.split(" ");
      return { host: t[0], database: t[1] };
    }
    var e = vc.parse(/ |%[^a-f0-9]|%[a-f0-9][^a-f0-9]/i.test(r) ? encodeURI(r).replace(/\%25(\d\d)/g, "%$1") : r, true), t = e.query;
    for (var n in t) Array.isArray(t[n]) && (t[n] = t[n][t[n].length - 1]);
    var i = (e.auth || ":").split(":");
    if (t.user = i[0], t.password = i.splice(1).join(
      ":"
    ), t.port = e.port, e.protocol == "socket:") return t.host = decodeURI(e.pathname), t.database = e.query.db, t.client_encoding = e.query.encoding, t;
    t.host || (t.host = e.hostname);
    var s = e.pathname;
    if (!t.host && s && /^%2f/i.test(s)) {
      var o = s.split("/");
      t.host = decodeURIComponent(o[0]), s = o.splice(1).join("/");
    }
    switch (s && s.charAt(
      0
    ) === "/" && (s = s.slice(1) || null), t.database = s && decodeURI(s), (t.ssl === "true" || t.ssl === "1") && (t.ssl = true), t.ssl === "0" && (t.ssl = false), (t.sslcert || t.sslkey || t.sslrootcert || t.sslmode) && (t.ssl = {}), t.sslcert && (t.ssl.cert = _r.readFileSync(t.sslcert).toString()), t.sslkey && (t.ssl.key = _r.readFileSync(t.sslkey).toString()), t.sslrootcert && (t.ssl.ca = _r.readFileSync(t.sslrootcert).toString()), t.sslmode) {
      case "disable": {
        t.ssl = false;
        break;
      }
      case "prefer":
      case "require":
      case "verify-ca":
      case "verify-full":
        break;
      case "no-verify": {
        t.ssl.rejectUnauthorized = false;
        break;
      }
    }
    return t;
  }
  a(Tr, "parse");
  Os.exports = Tr;
  Tr.parse = Tr;
});
var Lt = T((fp, Qs) => {
  "use strict";
  h();
  var Sc = (Fs(), O(Bs)), Ds = tt(), Us = Ir().parse, H = a(function(r, e, t) {
    return t === void 0 ? t = y.env["PG" + r.toUpperCase()] : t === false || (t = y.env[t]), e[r] || t || Ds[r];
  }, "val"), Ec = a(function() {
    switch (y.env.PGSSLMODE) {
      case "disable":
        return false;
      case "prefer":
      case "require":
      case "verify-ca":
      case "verify-full":
        return true;
      case "no-verify":
        return { rejectUnauthorized: false };
    }
    return Ds.ssl;
  }, "readSSLConfigFromEnvironment"), De = a(function(r) {
    return "'" + ("" + r).replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'";
  }, "quoteParamValue"), te = a(function(r, e, t) {
    var n = e[t];
    n != null && r.push(t + "=" + De(n));
  }, "add"), Rr = class Rr {
    constructor(e) {
      e = typeof e == "string" ? Us(e) : e || {}, e.connectionString && (e = Object.assign({}, e, Us(e.connectionString))), this.user = H("user", e), this.database = H("database", e), this.database === void 0 && (this.database = this.user), this.port = parseInt(H("port", e), 10), this.host = H("host", e), Object.defineProperty(this, "password", {
        configurable: true,
        enumerable: false,
        writable: true,
        value: H("password", e)
      }), this.binary = H("binary", e), this.options = H("options", e), this.ssl = typeof e.ssl > "u" ? Ec() : e.ssl, typeof this.ssl == "string" && this.ssl === "true" && (this.ssl = true), this.ssl === "no-verify" && (this.ssl = { rejectUnauthorized: false }), this.ssl && this.ssl.key && Object.defineProperty(this.ssl, "key", { enumerable: false }), this.client_encoding = H("client_encoding", e), this.replication = H("replication", e), this.isDomainSocket = !(this.host || "").indexOf("/"), this.application_name = H("application_name", e, "PGAPPNAME"), this.fallback_application_name = H("fallback_application_name", e, false), this.statement_timeout = H("statement_timeout", e, false), this.lock_timeout = H("lock_timeout", e, false), this.idle_in_transaction_session_timeout = H("idle_in_transaction_session_timeout", e, false), this.query_timeout = H("query_timeout", e, false), e.connectionTimeoutMillis === void 0 ? this.connect_timeout = y.env.PGCONNECT_TIMEOUT || 0 : this.connect_timeout = Math.floor(e.connectionTimeoutMillis / 1e3), e.keepAlive === false ? this.keepalives = 0 : e.keepAlive === true && (this.keepalives = 1), typeof e.keepAliveInitialDelayMillis == "number" && (this.keepalives_idle = Math.floor(e.keepAliveInitialDelayMillis / 1e3));
    }
    getLibpqConnectionString(e) {
      var t = [];
      te(t, this, "user"), te(t, this, "password"), te(t, this, "port"), te(t, this, "application_name"), te(
        t,
        this,
        "fallback_application_name"
      ), te(t, this, "connect_timeout"), te(t, this, "options");
      var n = typeof this.ssl == "object" ? this.ssl : this.ssl ? { sslmode: this.ssl } : {};
      if (te(t, n, "sslmode"), te(t, n, "sslca"), te(t, n, "sslkey"), te(t, n, "sslcert"), te(t, n, "sslrootcert"), this.database && t.push("dbname=" + De(this.database)), this.replication && t.push("replication=" + De(this.replication)), this.host && t.push("host=" + De(this.host)), this.isDomainSocket) return e(null, t.join(" "));
      this.client_encoding && t.push("client_encoding=" + De(this.client_encoding)), Sc.lookup(this.host, function(i, s) {
        return i ? e(i, null) : (t.push("hostaddr=" + De(s)), e(null, t.join(" ")));
      });
    }
  };
  a(Rr, "ConnectionParameters");
  var Pr = Rr;
  Qs.exports = Pr;
});
var Ws = T((dp, Ns) => {
  "use strict";
  h();
  var Ac = Je(), qs = /^([A-Za-z]+)(?: (\d+))?(?: (\d+))?/, Br = class Br {
    constructor(e, t) {
      this.command = null, this.rowCount = null, this.oid = null, this.rows = [], this.fields = [], this._parsers = void 0, this._types = t, this.RowCtor = null, this.rowAsArray = e === "array", this.rowAsArray && (this.parseRow = this._parseRowAsArray);
    }
    addCommandComplete(e) {
      var t;
      e.text ? t = qs.exec(e.text) : t = qs.exec(e.command), t && (this.command = t[1], t[3] ? (this.oid = parseInt(
        t[2],
        10
      ), this.rowCount = parseInt(t[3], 10)) : t[2] && (this.rowCount = parseInt(t[2], 10)));
    }
    _parseRowAsArray(e) {
      for (var t = new Array(
        e.length
      ), n = 0, i = e.length; n < i; n++) {
        var s = e[n];
        s !== null ? t[n] = this._parsers[n](s) : t[n] = null;
      }
      return t;
    }
    parseRow(e) {
      for (var t = {}, n = 0, i = e.length; n < i; n++) {
        var s = e[n], o = this.fields[n].name;
        s !== null ? t[o] = this._parsers[n](
          s
        ) : t[o] = null;
      }
      return t;
    }
    addRow(e) {
      this.rows.push(e);
    }
    addFields(e) {
      this.fields = e, this.fields.length && (this._parsers = new Array(e.length));
      for (var t = 0; t < e.length; t++) {
        var n = e[t];
        this._types ? this._parsers[t] = this._types.getTypeParser(n.dataTypeID, n.format || "text") : this._parsers[t] = Ac.getTypeParser(n.dataTypeID, n.format || "text");
      }
    }
  };
  a(Br, "Result");
  var Lr = Br;
  Ns.exports = Lr;
});
var Gs = T((gp, $s) => {
  "use strict";
  h();
  var { EventEmitter: Cc } = ve(), Hs = Ws(), js = rt(), Mr = class Mr extends Cc {
    constructor(e, t, n) {
      super(), e = js.normalizeQueryConfig(e, t, n), this.text = e.text, this.values = e.values, this.rows = e.rows, this.types = e.types, this.name = e.name, this.binary = e.binary, this.portal = e.portal || "", this.callback = e.callback, this._rowMode = e.rowMode, y.domain && e.callback && (this.callback = y.domain.bind(e.callback)), this._result = new Hs(this._rowMode, this.types), this._results = this._result, this.isPreparedStatement = false, this._canceledDueToError = false, this._promise = null;
    }
    requiresPreparation() {
      return this.name || this.rows ? true : !this.text || !this.values ? false : this.values.length > 0;
    }
    _checkForMultirow() {
      this._result.command && (Array.isArray(this._results) || (this._results = [this._result]), this._result = new Hs(this._rowMode, this.types), this._results.push(this._result));
    }
    handleRowDescription(e) {
      this._checkForMultirow(), this._result.addFields(e.fields), this._accumulateRows = this.callback || !this.listeners("row").length;
    }
    handleDataRow(e) {
      let t;
      if (!this._canceledDueToError) {
        try {
          t = this._result.parseRow(
            e.fields
          );
        } catch (n) {
          this._canceledDueToError = n;
          return;
        }
        this.emit("row", t, this._result), this._accumulateRows && this._result.addRow(t);
      }
    }
    handleCommandComplete(e, t) {
      this._checkForMultirow(), this._result.addCommandComplete(
        e
      ), this.rows && t.sync();
    }
    handleEmptyQuery(e) {
      this.rows && e.sync();
    }
    handleError(e, t) {
      if (this._canceledDueToError && (e = this._canceledDueToError, this._canceledDueToError = false), this.callback) return this.callback(e);
      this.emit("error", e);
    }
    handleReadyForQuery(e) {
      if (this._canceledDueToError) return this.handleError(
        this._canceledDueToError,
        e
      );
      if (this.callback) try {
        this.callback(null, this._results);
      } catch (t) {
        y.nextTick(() => {
          throw t;
        });
      }
      this.emit(
        "end",
        this._results
      );
    }
    submit(e) {
      if (typeof this.text != "string" && typeof this.name != "string") return new Error(
        "A query must have either text or a name. Supplying neither is unsupported."
      );
      let t = e.parsedStatements[this.name];
      return this.text && t && this.text !== t ? new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`) : this.values && !Array.isArray(this.values) ? new Error("Query values must be an array") : (this.requiresPreparation() ? this.prepare(e) : e.query(this.text), null);
    }
    hasBeenParsed(e) {
      return this.name && e.parsedStatements[this.name];
    }
    handlePortalSuspended(e) {
      this._getRows(e, this.rows);
    }
    _getRows(e, t) {
      e.execute({ portal: this.portal, rows: t }), t ? e.flush() : e.sync();
    }
    prepare(e) {
      this.isPreparedStatement = true, this.hasBeenParsed(e) || e.parse({ text: this.text, name: this.name, types: this.types });
      try {
        e.bind({ portal: this.portal, statement: this.name, values: this.values, binary: this.binary, valueMapper: js.prepareValue });
      } catch (t) {
        this.handleError(t, e);
        return;
      }
      e.describe({ type: "P", name: this.portal || "" }), this._getRows(e, this.rows);
    }
    handleCopyInResponse(e) {
      e.sendCopyFail("No source stream defined");
    }
    handleCopyData(e, t) {
    }
  };
  a(Mr, "Query");
  var Fr = Mr;
  $s.exports = Fr;
});
var ln = T((_) => {
  "use strict";
  h();
  Object.defineProperty(_, "__esModule", { value: true });
  _.NoticeMessage = _.DataRowMessage = _.CommandCompleteMessage = _.ReadyForQueryMessage = _.NotificationResponseMessage = _.BackendKeyDataMessage = _.AuthenticationMD5Password = _.ParameterStatusMessage = _.ParameterDescriptionMessage = _.RowDescriptionMessage = _.Field = _.CopyResponse = _.CopyDataMessage = _.DatabaseError = _.copyDone = _.emptyQuery = _.replicationStart = _.portalSuspended = _.noData = _.closeComplete = _.bindComplete = _.parseComplete = void 0;
  _.parseComplete = { name: "parseComplete", length: 5 };
  _.bindComplete = { name: "bindComplete", length: 5 };
  _.closeComplete = { name: "closeComplete", length: 5 };
  _.noData = { name: "noData", length: 5 };
  _.portalSuspended = { name: "portalSuspended", length: 5 };
  _.replicationStart = { name: "replicationStart", length: 4 };
  _.emptyQuery = { name: "emptyQuery", length: 4 };
  _.copyDone = { name: "copyDone", length: 4 };
  var zr = class zr extends Error {
    constructor(e, t, n) {
      super(e), this.length = t, this.name = n;
    }
  };
  a(zr, "DatabaseError");
  var kr = zr;
  _.DatabaseError = kr;
  var Yr = class Yr {
    constructor(e, t) {
      this.length = e, this.chunk = t, this.name = "copyData";
    }
  };
  a(Yr, "CopyDataMessage");
  var Or = Yr;
  _.CopyDataMessage = Or;
  var Zr = class Zr {
    constructor(e, t, n, i) {
      this.length = e, this.name = t, this.binary = n, this.columnTypes = new Array(i);
    }
  };
  a(Zr, "CopyResponse");
  var Ur = Zr;
  _.CopyResponse = Ur;
  var Jr = class Jr {
    constructor(e, t, n, i, s, o, u) {
      this.name = e, this.tableID = t, this.columnID = n, this.dataTypeID = i, this.dataTypeSize = s, this.dataTypeModifier = o, this.format = u;
    }
  };
  a(Jr, "Field");
  var Dr = Jr;
  _.Field = Dr;
  var Xr = class Xr {
    constructor(e, t) {
      this.length = e, this.fieldCount = t, this.name = "rowDescription", this.fields = new Array(this.fieldCount);
    }
  };
  a(Xr, "RowDescriptionMessage");
  var Qr = Xr;
  _.RowDescriptionMessage = Qr;
  var en = class en {
    constructor(e, t) {
      this.length = e, this.parameterCount = t, this.name = "parameterDescription", this.dataTypeIDs = new Array(this.parameterCount);
    }
  };
  a(en, "ParameterDescriptionMessage");
  var qr = en;
  _.ParameterDescriptionMessage = qr;
  var tn = class tn {
    constructor(e, t, n) {
      this.length = e, this.parameterName = t, this.parameterValue = n, this.name = "parameterStatus";
    }
  };
  a(tn, "ParameterStatusMessage");
  var Nr = tn;
  _.ParameterStatusMessage = Nr;
  var rn = class rn {
    constructor(e, t) {
      this.length = e, this.salt = t, this.name = "authenticationMD5Password";
    }
  };
  a(rn, "AuthenticationMD5Password");
  var Wr = rn;
  _.AuthenticationMD5Password = Wr;
  var nn = class nn {
    constructor(e, t, n) {
      this.length = e, this.processID = t, this.secretKey = n, this.name = "backendKeyData";
    }
  };
  a(nn, "BackendKeyDataMessage");
  var Hr = nn;
  _.BackendKeyDataMessage = Hr;
  var sn = class sn {
    constructor(e, t, n, i) {
      this.length = e, this.processId = t, this.channel = n, this.payload = i, this.name = "notification";
    }
  };
  a(sn, "NotificationResponseMessage");
  var jr = sn;
  _.NotificationResponseMessage = jr;
  var on = class on {
    constructor(e, t) {
      this.length = e, this.status = t, this.name = "readyForQuery";
    }
  };
  a(on, "ReadyForQueryMessage");
  var $r = on;
  _.ReadyForQueryMessage = $r;
  var an = class an {
    constructor(e, t) {
      this.length = e, this.text = t, this.name = "commandComplete";
    }
  };
  a(an, "CommandCompleteMessage");
  var Gr = an;
  _.CommandCompleteMessage = Gr;
  var un = class un {
    constructor(e, t) {
      this.length = e, this.fields = t, this.name = "dataRow", this.fieldCount = t.length;
    }
  };
  a(un, "DataRowMessage");
  var Kr = un;
  _.DataRowMessage = Kr;
  var cn = class cn {
    constructor(e, t) {
      this.length = e, this.message = t, this.name = "notice";
    }
  };
  a(cn, "NoticeMessage");
  var Vr = cn;
  _.NoticeMessage = Vr;
});
var Ks = T((Bt) => {
  "use strict";
  h();
  Object.defineProperty(Bt, "__esModule", { value: true });
  Bt.Writer = void 0;
  var hn = class hn {
    constructor(e = 256) {
      this.size = e, this.offset = 5, this.headerPosition = 0, this.buffer = d.allocUnsafe(e);
    }
    ensure(e) {
      if (this.buffer.length - this.offset < e) {
        let n = this.buffer, i = n.length + (n.length >> 1) + e;
        this.buffer = d.allocUnsafe(i), n.copy(
          this.buffer
        );
      }
    }
    addInt32(e) {
      return this.ensure(4), this.buffer[this.offset++] = e >>> 24 & 255, this.buffer[this.offset++] = e >>> 16 & 255, this.buffer[this.offset++] = e >>> 8 & 255, this.buffer[this.offset++] = e >>> 0 & 255, this;
    }
    addInt16(e) {
      return this.ensure(2), this.buffer[this.offset++] = e >>> 8 & 255, this.buffer[this.offset++] = e >>> 0 & 255, this;
    }
    addCString(e) {
      if (!e) this.ensure(1);
      else {
        let t = d.byteLength(e);
        this.ensure(t + 1), this.buffer.write(e, this.offset, "utf-8"), this.offset += t;
      }
      return this.buffer[this.offset++] = 0, this;
    }
    addString(e = "") {
      let t = d.byteLength(e);
      return this.ensure(t), this.buffer.write(e, this.offset), this.offset += t, this;
    }
    addInt32PrefixedString(e) {
      let t = d.byteLength(e);
      this.ensure(4 + t);
      let n = this.buffer, i = this.offset;
      return n[i++] = t >>> 24 & 255, n[i++] = t >>> 16 & 255, n[i++] = t >>> 8 & 255, n[i++] = t >>> 0 & 255, n.write(e, i, "utf-8"), this.offset = i + t, this;
    }
    add(e) {
      return this.ensure(e.length), e.copy(this.buffer, this.offset), this.offset += e.length, this;
    }
    join(e) {
      if (e) {
        this.buffer[this.headerPosition] = e;
        let t = this.offset - (this.headerPosition + 1);
        this.buffer.writeInt32BE(t, this.headerPosition + 1);
      }
      return this.buffer.slice(e ? 0 : 5, this.offset);
    }
    flush(e) {
      let t = this.join(e);
      return this.offset = 5, this.headerPosition = 0, this.buffer = d.allocUnsafe(this.size), t;
    }
    clear() {
      this.offset = 5, this.headerPosition = 0;
    }
  };
  a(hn, "Writer");
  var fn = hn;
  Bt.Writer = fn;
});
var zs = T((Mt) => {
  "use strict";
  h();
  Object.defineProperty(Mt, "__esModule", { value: true });
  Mt.serialize = void 0;
  var pn = Ks(), L = new pn.Writer(), _c = a((r) => {
    L.addInt16(3).addInt16(0);
    for (let n of Object.keys(r)) L.addCString(
      n
    ).addCString(r[n]);
    L.addCString("client_encoding").addCString("UTF8");
    let e = L.addCString("").flush(), t = e.length + 4;
    return new pn.Writer().addInt32(t).add(e).flush();
  }, "startup"), Tc = a(() => {
    let r = d.allocUnsafe(
      8
    );
    return r.writeInt32BE(8, 0), r.writeInt32BE(80877103, 4), r;
  }, "requestSsl"), Ic = a((r) => L.addCString(r).flush(
    112
  ), "password"), Pc = a(function(r, e) {
    return L.addCString(r).addInt32PrefixedString(e), L.flush(112);
  }, "sendSASLInitialResponseMessage"), Rc = a(function(r) {
    return L.addString(r).flush(112);
  }, "sendSCRAMClientFinalMessage"), Lc = a((r) => L.addCString(r).flush(81), "query"), Vs = [], Bc = a((r) => {
    let e = r.name || "";
    e.length > 63 && (console.error("Warning! Postgres only supports 63 characters for query names."), console.error("You supplied %s (%s)", e, e.length), console.error("This can cause conflicts and silent errors executing queries"));
    let t = r.types || Vs, n = t.length, i = L.addCString(e).addCString(r.text).addInt16(n);
    for (let s = 0; s < n; s++) i.addInt32(t[s]);
    return L.flush(80);
  }, "parse"), Qe = new pn.Writer(), Fc = a(function(r, e) {
    for (let t = 0; t < r.length; t++) {
      let n = e ? e(r[t], t) : r[t];
      n == null ? (L.addInt16(0), Qe.addInt32(-1)) : n instanceof d ? (L.addInt16(
        1
      ), Qe.addInt32(n.length), Qe.add(n)) : (L.addInt16(0), Qe.addInt32PrefixedString(n));
    }
  }, "writeValues"), Mc = a(
    (r = {}) => {
      let e = r.portal || "", t = r.statement || "", n = r.binary || false, i = r.values || Vs, s = i.length;
      L.addCString(
        e
      ).addCString(t), L.addInt16(s);
      try {
        Fc(i, r.valueMapper);
      } catch (o) {
        throw L.clear(), Qe.clear(), o;
      }
      return L.addInt16(s), L.add(Qe.flush()), L.addInt16(1), L.addInt16(n ? 1 : 0), L.flush(66);
    },
    "bind"
  ), kc = d.from([
    69,
    0,
    0,
    0,
    9,
    0,
    0,
    0,
    0,
    0
  ]), Oc = a((r) => {
    if (!r || !r.portal && !r.rows) return kc;
    let e = r.portal || "", t = r.rows || 0, n = d.byteLength(
      e
    ), i = 4 + n + 1 + 4, s = d.allocUnsafe(1 + i);
    return s[0] = 69, s.writeInt32BE(i, 1), s.write(e, 5, "utf-8"), s[n + 5] = 0, s.writeUInt32BE(t, s.length - 4), s;
  }, "execute"), Uc = a((r, e) => {
    let t = d.allocUnsafe(16);
    return t.writeInt32BE(
      16,
      0
    ), t.writeInt16BE(1234, 4), t.writeInt16BE(5678, 6), t.writeInt32BE(r, 8), t.writeInt32BE(e, 12), t;
  }, "cancel"), dn = a((r, e) => {
    let n = 4 + d.byteLength(e) + 1, i = d.allocUnsafe(1 + n);
    return i[0] = r, i.writeInt32BE(n, 1), i.write(e, 5, "utf-8"), i[n] = 0, i;
  }, "cstringMessage"), Dc = L.addCString("P").flush(68), Qc = L.addCString("S").flush(68), qc = a((r) => r.name ? dn(68, `${r.type}${r.name || ""}`) : r.type === "P" ? Dc : Qc, "describe"), Nc = a((r) => {
    let e = `${r.type}${r.name || ""}`;
    return dn(67, e);
  }, "close"), Wc = a((r) => L.add(r).flush(100), "copyData"), Hc = a((r) => dn(
    102,
    r
  ), "copyFail"), Ft = a((r) => d.from([r, 0, 0, 0, 4]), "codeOnlyBuffer"), jc = Ft(72), $c = Ft(83), Gc = Ft(88), Kc = Ft(99), Vc = {
    startup: _c,
    password: Ic,
    requestSsl: Tc,
    sendSASLInitialResponseMessage: Pc,
    sendSCRAMClientFinalMessage: Rc,
    query: Lc,
    parse: Bc,
    bind: Mc,
    execute: Oc,
    describe: qc,
    close: Nc,
    flush: a(() => jc, "flush"),
    sync: a(() => $c, "sync"),
    end: a(() => Gc, "end"),
    copyData: Wc,
    copyDone: a(() => Kc, "copyDone"),
    copyFail: Hc,
    cancel: Uc
  };
  Mt.serialize = Vc;
});
var Ys = T((kt) => {
  "use strict";
  h();
  Object.defineProperty(kt, "__esModule", { value: true });
  kt.BufferReader = void 0;
  var mn = class mn {
    constructor(e = 0) {
      this.offset = e, this.buffer = d.allocUnsafe(0), this.encoding = "utf-8";
    }
    setBuffer(e, t) {
      this.offset = e, this.buffer = t;
    }
    int16() {
      let e = this.buffer.readInt16BE(this.offset);
      return this.offset += 2, e;
    }
    byte() {
      let e = this.buffer[this.offset];
      return this.offset++, e;
    }
    int32() {
      let e = this.buffer.readInt32BE(
        this.offset
      );
      return this.offset += 4, e;
    }
    uint32() {
      let e = this.buffer.readUInt32BE(this.offset);
      return this.offset += 4, e;
    }
    string(e) {
      let t = this.buffer.toString(this.encoding, this.offset, this.offset + e);
      return this.offset += e, t;
    }
    cstring() {
      let e = this.offset, t = e;
      for (; this.buffer[t++]; ) ;
      return this.offset = t, this.buffer.toString(this.encoding, e, t - 1);
    }
    bytes(e) {
      let t = this.buffer.slice(this.offset, this.offset + e);
      return this.offset += e, t;
    }
  };
  a(mn, "BufferReader");
  var yn = mn;
  kt.BufferReader = yn;
});
var eo = T((Ot) => {
  "use strict";
  h();
  Object.defineProperty(Ot, "__esModule", { value: true });
  Ot.Parser = void 0;
  var F = ln(), zc = Ys(), wn = 1, Yc = 4, Zs = wn + Yc, Z = -1, gn = d.allocUnsafe(0), xn = class xn {
    constructor(e) {
      if (this.buffer = gn, this.bufferLength = 0, this.bufferOffset = 0, this.reader = new zc.BufferReader(), e?.mode === "binary") throw new Error(
        "Binary mode not supported yet"
      );
      this.mode = e?.mode || "text";
    }
    parse(e, t) {
      this.mergeBuffer(e);
      let n = this.bufferOffset + this.bufferLength, i = this.bufferOffset;
      for (; i + Zs <= n; ) {
        let s = this.buffer[i], o = this.buffer.readUInt32BE(i + wn), u = wn + o;
        if (u + i <= n) {
          let c = this.handlePacket(i + Zs, s, o, this.buffer);
          t(c), i += u;
        } else break;
      }
      i === n ? (this.buffer = gn, this.bufferLength = 0, this.bufferOffset = 0) : (this.bufferLength = n - i, this.bufferOffset = i);
    }
    mergeBuffer(e) {
      if (this.bufferLength > 0) {
        let t = this.bufferLength + e.byteLength;
        if (t + this.bufferOffset > this.buffer.byteLength) {
          let i;
          if (t <= this.buffer.byteLength && this.bufferOffset >= this.bufferLength) i = this.buffer;
          else {
            let s = this.buffer.byteLength * 2;
            for (; t >= s; ) s *= 2;
            i = d.allocUnsafe(s);
          }
          this.buffer.copy(i, 0, this.bufferOffset, this.bufferOffset + this.bufferLength), this.buffer = i, this.bufferOffset = 0;
        }
        e.copy(
          this.buffer,
          this.bufferOffset + this.bufferLength
        ), this.bufferLength = t;
      } else this.buffer = e, this.bufferOffset = 0, this.bufferLength = e.byteLength;
    }
    handlePacket(e, t, n, i) {
      let { reader: s } = this;
      s.setBuffer(e, i);
      let o;
      switch (t) {
        case 50:
          o = F.bindComplete;
          break;
        case 49:
          o = F.parseComplete;
          break;
        case 51:
          o = F.closeComplete;
          break;
        case 110:
          o = F.noData;
          break;
        case 115:
          o = F.portalSuspended;
          break;
        case 99:
          o = F.copyDone;
          break;
        case 87:
          o = F.replicationStart;
          break;
        case 73:
          o = F.emptyQuery;
          break;
        case 68:
          o = ol(s);
          break;
        case 67:
          o = Jc(s);
          break;
        case 90:
          o = Zc(s);
          break;
        case 65:
          o = rl(s);
          break;
        case 82:
          o = cl(s, n);
          break;
        case 83:
          o = al(s);
          break;
        case 75:
          o = ul(s);
          break;
        case 69:
          o = Js(s, "error");
          break;
        case 78:
          o = Js(s, "notice");
          break;
        case 84:
          o = nl(s);
          break;
        case 116:
          o = sl(s);
          break;
        case 71:
          o = el(
            s
          );
          break;
        case 72:
          o = tl(s);
          break;
        case 100:
          o = Xc(s, n);
          break;
        default:
          return new F.DatabaseError("received invalid response: " + t.toString(16), n, "error");
      }
      return s.setBuffer(0, gn), o.length = n, o;
    }
  };
  a(xn, "Parser");
  var bn = xn;
  Ot.Parser = bn;
  var Zc = a((r) => {
    let e = r.string(1);
    return new F.ReadyForQueryMessage(Z, e);
  }, "parseReadyForQueryMessage"), Jc = a((r) => {
    let e = r.cstring();
    return new F.CommandCompleteMessage(Z, e);
  }, "parseCommandCompleteMessage"), Xc = a((r, e) => {
    let t = r.bytes(e - 4);
    return new F.CopyDataMessage(Z, t);
  }, "parseCopyData"), el = a((r) => Xs(r, "copyInResponse"), "parseCopyInMessage"), tl = a((r) => Xs(r, "copyOutResponse"), "parseCopyOutMessage"), Xs = a((r, e) => {
    let t = r.byte() !== 0, n = r.int16(), i = new F.CopyResponse(Z, e, t, n);
    for (let s = 0; s < n; s++) i.columnTypes[s] = r.int16();
    return i;
  }, "parseCopyMessage"), rl = a((r) => {
    let e = r.int32(), t = r.cstring(), n = r.cstring();
    return new F.NotificationResponseMessage(Z, e, t, n);
  }, "parseNotificationMessage"), nl = a((r) => {
    let e = r.int16(), t = new F.RowDescriptionMessage(Z, e);
    for (let n = 0; n < e; n++) t.fields[n] = il(r);
    return t;
  }, "parseRowDescriptionMessage"), il = a((r) => {
    let e = r.cstring(), t = r.uint32(), n = r.int16(), i = r.uint32(), s = r.int16(), o = r.int32(), u = r.int16() === 0 ? "text" : "binary";
    return new F.Field(e, t, n, i, s, o, u);
  }, "parseField"), sl = a((r) => {
    let e = r.int16(), t = new F.ParameterDescriptionMessage(Z, e);
    for (let n = 0; n < e; n++) t.dataTypeIDs[n] = r.uint32();
    return t;
  }, "parseParameterDescriptionMessage"), ol = a((r) => {
    let e = r.int16(), t = new Array(e);
    for (let n = 0; n < e; n++) {
      let i = r.int32();
      t[n] = i === -1 ? null : r.string(i);
    }
    return new F.DataRowMessage(Z, t);
  }, "parseDataRowMessage"), al = a((r) => {
    let e = r.cstring(), t = r.cstring();
    return new F.ParameterStatusMessage(Z, e, t);
  }, "parseParameterStatusMessage"), ul = a((r) => {
    let e = r.int32(), t = r.int32();
    return new F.BackendKeyDataMessage(
      Z,
      e,
      t
    );
  }, "parseBackendKeyData"), cl = a((r, e) => {
    let t = r.int32(), n = { name: "authenticationOk", length: e };
    switch (t) {
      case 0:
        break;
      case 3:
        n.length === 8 && (n.name = "authenticationCleartextPassword");
        break;
      case 5:
        if (n.length === 12) {
          n.name = "authenticationMD5Password";
          let i = r.bytes(4);
          return new F.AuthenticationMD5Password(Z, i);
        }
        break;
      case 10:
        {
          n.name = "authenticationSASL", n.mechanisms = [];
          let i;
          do
            i = r.cstring(), i && n.mechanisms.push(i);
          while (i);
        }
        break;
      case 11:
        n.name = "authenticationSASLContinue", n.data = r.string(e - 8);
        break;
      case 12:
        n.name = "authenticationSASLFinal", n.data = r.string(e - 8);
        break;
      default:
        throw new Error("Unknown authenticationOk message type " + t);
    }
    return n;
  }, "parseAuthenticationResponse"), Js = a((r, e) => {
    let t = {}, n = r.string(1);
    for (; n !== "\0"; ) t[n] = r.cstring(), n = r.string(1);
    let i = t.M, s = e === "notice" ? new F.NoticeMessage(Z, i) : new F.DatabaseError(
      i,
      Z,
      e
    );
    return s.severity = t.S, s.code = t.C, s.detail = t.D, s.hint = t.H, s.position = t.P, s.internalPosition = t.p, s.internalQuery = t.q, s.where = t.W, s.schema = t.s, s.table = t.t, s.column = t.c, s.dataType = t.d, s.constraint = t.n, s.file = t.F, s.line = t.L, s.routine = t.R, s;
  }, "parseErrorMessage");
});
var vn = T((_e) => {
  "use strict";
  h();
  Object.defineProperty(_e, "__esModule", { value: true });
  _e.DatabaseError = _e.serialize = void 0;
  _e.parse = pl;
  var ll = ln();
  Object.defineProperty(_e, "DatabaseError", { enumerable: true, get: a(
    function() {
      return ll.DatabaseError;
    },
    "get"
  ) });
  var fl = zs();
  Object.defineProperty(_e, "serialize", {
    enumerable: true,
    get: a(function() {
      return fl.serialize;
    }, "get")
  });
  var hl = eo();
  function pl(r, e) {
    let t = new hl.Parser();
    return r.on("data", (n) => t.parse(n, e)), new Promise((n) => r.on("end", () => n()));
  }
  a(pl, "parse");
});
var to = {};
se(to, { connect: () => dl });
function dl({ socket: r, servername: e }) {
  return r.startTls(e), r;
}
var ro = K(
  () => {
    "use strict";
    h();
    a(dl, "connect");
  }
);
var An = T((qp, so) => {
  "use strict";
  h();
  var no = (Ge(), O(Ti)), yl = ve().EventEmitter, { parse: ml, serialize: D } = vn(), io = D.flush(), gl = D.sync(), wl = D.end(), En = class En extends yl {
    constructor(e) {
      super(), e = e || {}, this.stream = e.stream || new no.Socket(), this._keepAlive = e.keepAlive, this._keepAliveInitialDelayMillis = e.keepAliveInitialDelayMillis, this.lastBuffer = false, this.parsedStatements = {}, this.ssl = e.ssl || false, this._ending = false, this._emitMessage = false;
      var t = this;
      this.on("newListener", function(n) {
        n === "message" && (t._emitMessage = true);
      });
    }
    connect(e, t) {
      var n = this;
      this._connecting = true, this.stream.setNoDelay(true), this.stream.connect(e, t), this.stream.once("connect", function() {
        n._keepAlive && n.stream.setKeepAlive(true, n._keepAliveInitialDelayMillis), n.emit("connect");
      });
      let i = a(function(s) {
        n._ending && (s.code === "ECONNRESET" || s.code === "EPIPE") || n.emit("error", s);
      }, "reportStreamError");
      if (this.stream.on("error", i), this.stream.on("close", function() {
        n.emit("end");
      }), !this.ssl) return this.attachListeners(
        this.stream
      );
      this.stream.once("data", function(s) {
        var o = s.toString("utf8");
        switch (o) {
          case "S":
            break;
          case "N":
            return n.stream.end(), n.emit("error", new Error("The server does not support SSL connections"));
          default:
            return n.stream.end(), n.emit("error", new Error("There was an error establishing an SSL connection"));
        }
        var u = (ro(), O(to));
        let c = { socket: n.stream };
        n.ssl !== true && (Object.assign(c, n.ssl), "key" in n.ssl && (c.key = n.ssl.key)), no.isIP(t) === 0 && (c.servername = t);
        try {
          n.stream = u.connect(c);
        } catch (l) {
          return n.emit(
            "error",
            l
          );
        }
        n.attachListeners(n.stream), n.stream.on("error", i), n.emit("sslconnect");
      });
    }
    attachListeners(e) {
      e.on(
        "end",
        () => {
          this.emit("end");
        }
      ), ml(e, (t) => {
        var n = t.name === "error" ? "errorMessage" : t.name;
        this._emitMessage && this.emit("message", t), this.emit(n, t);
      });
    }
    requestSsl() {
      this.stream.write(D.requestSsl());
    }
    startup(e) {
      this.stream.write(D.startup(e));
    }
    cancel(e, t) {
      this._send(D.cancel(e, t));
    }
    password(e) {
      this._send(D.password(e));
    }
    sendSASLInitialResponseMessage(e, t) {
      this._send(D.sendSASLInitialResponseMessage(e, t));
    }
    sendSCRAMClientFinalMessage(e) {
      this._send(D.sendSCRAMClientFinalMessage(
        e
      ));
    }
    _send(e) {
      return this.stream.writable ? this.stream.write(e) : false;
    }
    query(e) {
      this._send(D.query(e));
    }
    parse(e) {
      this._send(D.parse(e));
    }
    bind(e) {
      this._send(D.bind(e));
    }
    execute(e) {
      this._send(D.execute(e));
    }
    flush() {
      this.stream.writable && this.stream.write(io);
    }
    sync() {
      this._ending = true, this._send(io), this._send(gl);
    }
    ref() {
      this.stream.ref();
    }
    unref() {
      this.stream.unref();
    }
    end() {
      if (this._ending = true, !this._connecting || !this.stream.writable) {
        this.stream.end();
        return;
      }
      return this.stream.write(wl, () => {
        this.stream.end();
      });
    }
    close(e) {
      this._send(D.close(e));
    }
    describe(e) {
      this._send(D.describe(e));
    }
    sendCopyFromChunk(e) {
      this._send(D.copyData(e));
    }
    endCopyFrom() {
      this._send(D.copyDone());
    }
    sendCopyFail(e) {
      this._send(D.copyFail(e));
    }
  };
  a(En, "Connection");
  var Sn = En;
  so.exports = Sn;
});
var uo = T((jp, ao) => {
  "use strict";
  h();
  var bl = ve().EventEmitter, Hp = (it(), O(nt)), xl = rt(), Cn = xs(), vl = Ls(), Sl = _t(), El = Lt(), oo = Gs(), Al = tt(), Cl = An(), _n = class _n extends bl {
    constructor(e) {
      super(), this.connectionParameters = new El(e), this.user = this.connectionParameters.user, this.database = this.connectionParameters.database, this.port = this.connectionParameters.port, this.host = this.connectionParameters.host, Object.defineProperty(
        this,
        "password",
        { configurable: true, enumerable: false, writable: true, value: this.connectionParameters.password }
      ), this.replication = this.connectionParameters.replication;
      var t = e || {};
      this._Promise = t.Promise || b.Promise, this._types = new Sl(t.types), this._ending = false, this._connecting = false, this._connected = false, this._connectionError = false, this._queryable = true, this.connection = t.connection || new Cl({ stream: t.stream, ssl: this.connectionParameters.ssl, keepAlive: t.keepAlive || false, keepAliveInitialDelayMillis: t.keepAliveInitialDelayMillis || 0, encoding: this.connectionParameters.client_encoding || "utf8" }), this.queryQueue = [], this.binary = t.binary || Al.binary, this.processID = null, this.secretKey = null, this.ssl = this.connectionParameters.ssl || false, this.ssl && this.ssl.key && Object.defineProperty(this.ssl, "key", { enumerable: false }), this._connectionTimeoutMillis = t.connectionTimeoutMillis || 0;
    }
    _errorAllQueries(e) {
      let t = a((n) => {
        y.nextTick(() => {
          n.handleError(e, this.connection);
        });
      }, "enqueueError");
      this.activeQuery && (t(this.activeQuery), this.activeQuery = null), this.queryQueue.forEach(t), this.queryQueue.length = 0;
    }
    _connect(e) {
      var t = this, n = this.connection;
      if (this._connectionCallback = e, this._connecting || this._connected) {
        let i = new Error("Client has already been connected. You cannot reuse a client.");
        y.nextTick(
          () => {
            e(i);
          }
        );
        return;
      }
      this._connecting = true, this.connectionTimeoutHandle, this._connectionTimeoutMillis > 0 && (this.connectionTimeoutHandle = setTimeout(() => {
        n._ending = true, n.stream.destroy(new Error("timeout expired"));
      }, this._connectionTimeoutMillis)), this.host && this.host.indexOf("/") === 0 ? n.connect(this.host + "/.s.PGSQL." + this.port) : n.connect(this.port, this.host), n.on("connect", function() {
        t.ssl ? n.requestSsl() : n.startup(t.getStartupConf());
      }), n.on("sslconnect", function() {
        n.startup(t.getStartupConf());
      }), this._attachListeners(
        n
      ), n.once("end", () => {
        let i = this._ending ? new Error("Connection terminated") : new Error("Connection terminated unexpectedly");
        clearTimeout(this.connectionTimeoutHandle), this._errorAllQueries(i), this._ending || (this._connecting && !this._connectionError ? this._connectionCallback ? this._connectionCallback(i) : this._handleErrorEvent(i) : this._connectionError || this._handleErrorEvent(i)), y.nextTick(() => {
          this.emit("end");
        });
      });
    }
    connect(e) {
      if (e) {
        this._connect(e);
        return;
      }
      return new this._Promise((t, n) => {
        this._connect((i) => {
          i ? n(i) : t();
        });
      });
    }
    _attachListeners(e) {
      e.on("authenticationCleartextPassword", this._handleAuthCleartextPassword.bind(this)), e.on("authenticationMD5Password", this._handleAuthMD5Password.bind(this)), e.on("authenticationSASL", this._handleAuthSASL.bind(this)), e.on("authenticationSASLContinue", this._handleAuthSASLContinue.bind(this)), e.on("authenticationSASLFinal", this._handleAuthSASLFinal.bind(this)), e.on("backendKeyData", this._handleBackendKeyData.bind(this)), e.on("error", this._handleErrorEvent.bind(this)), e.on("errorMessage", this._handleErrorMessage.bind(this)), e.on("readyForQuery", this._handleReadyForQuery.bind(this)), e.on("notice", this._handleNotice.bind(this)), e.on("rowDescription", this._handleRowDescription.bind(this)), e.on("dataRow", this._handleDataRow.bind(this)), e.on("portalSuspended", this._handlePortalSuspended.bind(
        this
      )), e.on("emptyQuery", this._handleEmptyQuery.bind(this)), e.on("commandComplete", this._handleCommandComplete.bind(this)), e.on("parseComplete", this._handleParseComplete.bind(this)), e.on("copyInResponse", this._handleCopyInResponse.bind(this)), e.on("copyData", this._handleCopyData.bind(this)), e.on("notification", this._handleNotification.bind(this));
    }
    _checkPgPass(e) {
      let t = this.connection;
      typeof this.password == "function" ? this._Promise.resolve().then(() => this.password()).then((n) => {
        if (n !== void 0) {
          if (typeof n != "string") {
            t.emit("error", new TypeError(
              "Password must be a string"
            ));
            return;
          }
          this.connectionParameters.password = this.password = n;
        } else this.connectionParameters.password = this.password = null;
        e();
      }).catch((n) => {
        t.emit("error", n);
      }) : this.password !== null ? e() : vl(
        this.connectionParameters,
        (n) => {
          n !== void 0 && (this.connectionParameters.password = this.password = n), e();
        }
      );
    }
    _handleAuthCleartextPassword(e) {
      this._checkPgPass(() => {
        this.connection.password(this.password);
      });
    }
    _handleAuthMD5Password(e) {
      this._checkPgPass(
        () => {
          let t = xl.postgresMd5PasswordHash(this.user, this.password, e.salt);
          this.connection.password(t);
        }
      );
    }
    _handleAuthSASL(e) {
      this._checkPgPass(() => {
        this.saslSession = Cn.startSession(e.mechanisms), this.connection.sendSASLInitialResponseMessage(
          this.saslSession.mechanism,
          this.saslSession.response
        );
      });
    }
    _handleAuthSASLContinue(e) {
      Cn.continueSession(
        this.saslSession,
        this.password,
        e.data
      ), this.connection.sendSCRAMClientFinalMessage(this.saslSession.response);
    }
    _handleAuthSASLFinal(e) {
      Cn.finalizeSession(this.saslSession, e.data), this.saslSession = null;
    }
    _handleBackendKeyData(e) {
      this.processID = e.processID, this.secretKey = e.secretKey;
    }
    _handleReadyForQuery(e) {
      this._connecting && (this._connecting = false, this._connected = true, clearTimeout(this.connectionTimeoutHandle), this._connectionCallback && (this._connectionCallback(null, this), this._connectionCallback = null), this.emit("connect"));
      let { activeQuery: t } = this;
      this.activeQuery = null, this.readyForQuery = true, t && t.handleReadyForQuery(this.connection), this._pulseQueryQueue();
    }
    _handleErrorWhileConnecting(e) {
      if (!this._connectionError) {
        if (this._connectionError = true, clearTimeout(this.connectionTimeoutHandle), this._connectionCallback) return this._connectionCallback(e);
        this.emit("error", e);
      }
    }
    _handleErrorEvent(e) {
      if (this._connecting) return this._handleErrorWhileConnecting(e);
      this._queryable = false, this._errorAllQueries(e), this.emit("error", e);
    }
    _handleErrorMessage(e) {
      if (this._connecting) return this._handleErrorWhileConnecting(e);
      let t = this.activeQuery;
      if (!t) {
        this._handleErrorEvent(e);
        return;
      }
      this.activeQuery = null, t.handleError(
        e,
        this.connection
      );
    }
    _handleRowDescription(e) {
      this.activeQuery.handleRowDescription(e);
    }
    _handleDataRow(e) {
      this.activeQuery.handleDataRow(e);
    }
    _handlePortalSuspended(e) {
      this.activeQuery.handlePortalSuspended(this.connection);
    }
    _handleEmptyQuery(e) {
      this.activeQuery.handleEmptyQuery(this.connection);
    }
    _handleCommandComplete(e) {
      this.activeQuery.handleCommandComplete(e, this.connection);
    }
    _handleParseComplete(e) {
      this.activeQuery.name && (this.connection.parsedStatements[this.activeQuery.name] = this.activeQuery.text);
    }
    _handleCopyInResponse(e) {
      this.activeQuery.handleCopyInResponse(this.connection);
    }
    _handleCopyData(e) {
      this.activeQuery.handleCopyData(
        e,
        this.connection
      );
    }
    _handleNotification(e) {
      this.emit("notification", e);
    }
    _handleNotice(e) {
      this.emit("notice", e);
    }
    getStartupConf() {
      var e = this.connectionParameters, t = { user: e.user, database: e.database }, n = e.application_name || e.fallback_application_name;
      return n && (t.application_name = n), e.replication && (t.replication = "" + e.replication), e.statement_timeout && (t.statement_timeout = String(parseInt(e.statement_timeout, 10))), e.lock_timeout && (t.lock_timeout = String(parseInt(e.lock_timeout, 10))), e.idle_in_transaction_session_timeout && (t.idle_in_transaction_session_timeout = String(parseInt(e.idle_in_transaction_session_timeout, 10))), e.options && (t.options = e.options), t;
    }
    cancel(e, t) {
      if (e.activeQuery === t) {
        var n = this.connection;
        this.host && this.host.indexOf("/") === 0 ? n.connect(this.host + "/.s.PGSQL." + this.port) : n.connect(this.port, this.host), n.on("connect", function() {
          n.cancel(
            e.processID,
            e.secretKey
          );
        });
      } else e.queryQueue.indexOf(t) !== -1 && e.queryQueue.splice(e.queryQueue.indexOf(t), 1);
    }
    setTypeParser(e, t, n) {
      return this._types.setTypeParser(e, t, n);
    }
    getTypeParser(e, t) {
      return this._types.getTypeParser(e, t);
    }
    escapeIdentifier(e) {
      return '"' + e.replace(/"/g, '""') + '"';
    }
    escapeLiteral(e) {
      for (var t = false, n = "'", i = 0; i < e.length; i++) {
        var s = e[i];
        s === "'" ? n += s + s : s === "\\" ? (n += s + s, t = true) : n += s;
      }
      return n += "'", t === true && (n = " E" + n), n;
    }
    _pulseQueryQueue() {
      if (this.readyForQuery === true) if (this.activeQuery = this.queryQueue.shift(), this.activeQuery) {
        this.readyForQuery = false, this.hasExecuted = true;
        let e = this.activeQuery.submit(this.connection);
        e && y.nextTick(() => {
          this.activeQuery.handleError(e, this.connection), this.readyForQuery = true, this._pulseQueryQueue();
        });
      } else this.hasExecuted && (this.activeQuery = null, this.emit("drain"));
    }
    query(e, t, n) {
      var i, s, o, u, c;
      if (e == null) throw new TypeError(
        "Client was passed a null or undefined query"
      );
      return typeof e.submit == "function" ? (o = e.query_timeout || this.connectionParameters.query_timeout, s = i = e, typeof t == "function" && (i.callback = i.callback || t)) : (o = this.connectionParameters.query_timeout, i = new oo(e, t, n), i.callback || (s = new this._Promise((l, f) => {
        i.callback = (m, g) => m ? f(m) : l(g);
      }))), o && (c = i.callback, u = setTimeout(() => {
        var l = new Error("Query read timeout");
        y.nextTick(
          () => {
            i.handleError(l, this.connection);
          }
        ), c(l), i.callback = () => {
        };
        var f = this.queryQueue.indexOf(i);
        f > -1 && this.queryQueue.splice(f, 1), this._pulseQueryQueue();
      }, o), i.callback = (l, f) => {
        clearTimeout(u), c(l, f);
      }), this.binary && !i.binary && (i.binary = true), i._result && !i._result._types && (i._result._types = this._types), this._queryable ? this._ending ? (y.nextTick(() => {
        i.handleError(new Error("Client was closed and is not queryable"), this.connection);
      }), s) : (this.queryQueue.push(i), this._pulseQueryQueue(), s) : (y.nextTick(() => {
        i.handleError(new Error("Client has encountered a connection error and is not queryable"), this.connection);
      }), s);
    }
    ref() {
      this.connection.ref();
    }
    unref() {
      this.connection.unref();
    }
    end(e) {
      if (this._ending = true, !this.connection._connecting) if (e) e();
      else return this._Promise.resolve();
      if (this.activeQuery || !this._queryable ? this.connection.stream.destroy() : this.connection.end(), e) this.connection.once("end", e);
      else return new this._Promise((t) => {
        this.connection.once("end", t);
      });
    }
  };
  a(_n, "Client");
  var Ut = _n;
  Ut.Query = oo;
  ao.exports = Ut;
});
var ho = T((Kp, fo) => {
  "use strict";
  h();
  var _l = ve().EventEmitter, co = a(function() {
  }, "NOOP"), lo = a((r, e) => {
    let t = r.findIndex(e);
    return t === -1 ? void 0 : r.splice(t, 1)[0];
  }, "removeWhere"), Pn = class Pn {
    constructor(e, t, n) {
      this.client = e, this.idleListener = t, this.timeoutId = n;
    }
  };
  a(Pn, "IdleItem");
  var Tn = Pn, Rn = class Rn {
    constructor(e) {
      this.callback = e;
    }
  };
  a(Rn, "PendingItem");
  var qe = Rn;
  function Tl() {
    throw new Error("Release called on client which has already been released to the pool.");
  }
  a(Tl, "throwOnDoubleRelease");
  function Dt(r, e) {
    if (e)
      return { callback: e, result: void 0 };
    let t, n, i = a(function(o, u) {
      o ? t(o) : n(u);
    }, "cb"), s = new r(function(o, u) {
      n = o, t = u;
    }).catch((o) => {
      throw Error.captureStackTrace(o), o;
    });
    return { callback: i, result: s };
  }
  a(Dt, "promisify");
  function Il(r, e) {
    return a(function t(n) {
      n.client = e, e.removeListener("error", t), e.on("error", () => {
        r.log(
          "additional client error after disconnection due to error",
          n
        );
      }), r._remove(e), r.emit("error", n, e);
    }, "idleListener");
  }
  a(Il, "makeIdleListener");
  var Ln = class Ln extends _l {
    constructor(e, t) {
      super(), this.options = Object.assign({}, e), e != null && "password" in e && Object.defineProperty(this.options, "password", {
        configurable: true,
        enumerable: false,
        writable: true,
        value: e.password
      }), e != null && e.ssl && e.ssl.key && Object.defineProperty(this.options.ssl, "key", { enumerable: false }), this.options.max = this.options.max || this.options.poolSize || 10, this.options.min = this.options.min || 0, this.options.maxUses = this.options.maxUses || 1 / 0, this.options.allowExitOnIdle = this.options.allowExitOnIdle || false, this.options.maxLifetimeSeconds = this.options.maxLifetimeSeconds || 0, this.log = this.options.log || function() {
      }, this.Client = this.options.Client || t || ot().Client, this.Promise = this.options.Promise || b.Promise, typeof this.options.idleTimeoutMillis > "u" && (this.options.idleTimeoutMillis = 1e4), this._clients = [], this._idle = [], this._expired = /* @__PURE__ */ new WeakSet(), this._pendingQueue = [], this._endCallback = void 0, this.ending = false, this.ended = false;
    }
    _isFull() {
      return this._clients.length >= this.options.max;
    }
    _isAboveMin() {
      return this._clients.length > this.options.min;
    }
    _pulseQueue() {
      if (this.log("pulse queue"), this.ended) {
        this.log("pulse queue ended");
        return;
      }
      if (this.ending) {
        this.log("pulse queue on ending"), this._idle.length && this._idle.slice().map((t) => {
          this._remove(t.client);
        }), this._clients.length || (this.ended = true, this._endCallback());
        return;
      }
      if (!this._pendingQueue.length) {
        this.log("no queued requests");
        return;
      }
      if (!this._idle.length && this._isFull()) return;
      let e = this._pendingQueue.shift();
      if (this._idle.length) {
        let t = this._idle.pop();
        clearTimeout(
          t.timeoutId
        );
        let n = t.client;
        n.ref && n.ref();
        let i = t.idleListener;
        return this._acquireClient(n, e, i, false);
      }
      if (!this._isFull()) return this.newClient(e);
      throw new Error("unexpected condition");
    }
    _remove(e) {
      let t = lo(
        this._idle,
        (n) => n.client === e
      );
      t !== void 0 && clearTimeout(t.timeoutId), this._clients = this._clients.filter(
        (n) => n !== e
      ), e.end(), this.emit("remove", e);
    }
    connect(e) {
      if (this.ending) {
        let i = new Error("Cannot use a pool after calling end on the pool");
        return e ? e(i) : this.Promise.reject(i);
      }
      let t = Dt(this.Promise, e), n = t.result;
      if (this._isFull() || this._idle.length) {
        if (this._idle.length && y.nextTick(() => this._pulseQueue()), !this.options.connectionTimeoutMillis) return this._pendingQueue.push(new qe(t.callback)), n;
        let i = a((u, c, l) => {
          clearTimeout(o), t.callback(u, c, l);
        }, "queueCallback"), s = new qe(i), o = setTimeout(() => {
          lo(
            this._pendingQueue,
            (u) => u.callback === i
          ), s.timedOut = true, t.callback(new Error("timeout exceeded when trying to connect"));
        }, this.options.connectionTimeoutMillis);
        return o.unref && o.unref(), this._pendingQueue.push(s), n;
      }
      return this.newClient(new qe(t.callback)), n;
    }
    newClient(e) {
      let t = new this.Client(this.options);
      this._clients.push(
        t
      );
      let n = Il(this, t);
      this.log("checking client timeout");
      let i, s = false;
      this.options.connectionTimeoutMillis && (i = setTimeout(() => {
        this.log("ending client due to timeout"), s = true, t.connection ? t.connection.stream.destroy() : t.end();
      }, this.options.connectionTimeoutMillis)), this.log("connecting new client"), t.connect((o) => {
        if (i && clearTimeout(i), t.on("error", n), o) this.log("client failed to connect", o), this._clients = this._clients.filter((u) => u !== t), s && (o = new Error("Connection terminated due to connection timeout", { cause: o })), this._pulseQueue(), e.timedOut || e.callback(o, void 0, co);
        else {
          if (this.log("new client connected"), this.options.maxLifetimeSeconds !== 0) {
            let u = setTimeout(() => {
              this.log("ending client due to expired lifetime"), this._expired.add(t), this._idle.findIndex((l) => l.client === t) !== -1 && this._acquireClient(
                t,
                new qe((l, f, m) => m()),
                n,
                false
              );
            }, this.options.maxLifetimeSeconds * 1e3);
            u.unref(), t.once("end", () => clearTimeout(u));
          }
          return this._acquireClient(t, e, n, true);
        }
      });
    }
    _acquireClient(e, t, n, i) {
      i && this.emit("connect", e), this.emit("acquire", e), e.release = this._releaseOnce(e, n), e.removeListener("error", n), t.timedOut ? i && this.options.verify ? this.options.verify(e, e.release) : e.release() : i && this.options.verify ? this.options.verify(e, (s) => {
        if (s) return e.release(s), t.callback(s, void 0, co);
        t.callback(void 0, e, e.release);
      }) : t.callback(void 0, e, e.release);
    }
    _releaseOnce(e, t) {
      let n = false;
      return (i) => {
        n && Tl(), n = true, this._release(e, t, i);
      };
    }
    _release(e, t, n) {
      if (e.on("error", t), e._poolUseCount = (e._poolUseCount || 0) + 1, this.emit("release", n, e), n || this.ending || !e._queryable || e._ending || e._poolUseCount >= this.options.maxUses) {
        e._poolUseCount >= this.options.maxUses && this.log("remove expended client"), this._remove(e), this._pulseQueue();
        return;
      }
      if (this._expired.has(e)) {
        this.log("remove expired client"), this._expired.delete(e), this._remove(e), this._pulseQueue();
        return;
      }
      let s;
      this.options.idleTimeoutMillis && this._isAboveMin() && (s = setTimeout(() => {
        this.log("remove idle client"), this._remove(e);
      }, this.options.idleTimeoutMillis), this.options.allowExitOnIdle && s.unref()), this.options.allowExitOnIdle && e.unref(), this._idle.push(new Tn(
        e,
        t,
        s
      )), this._pulseQueue();
    }
    query(e, t, n) {
      if (typeof e == "function") {
        let s = Dt(this.Promise, e);
        return x(function() {
          return s.callback(new Error("Passing a function as the first parameter to pool.query is not supported"));
        }), s.result;
      }
      typeof t == "function" && (n = t, t = void 0);
      let i = Dt(this.Promise, n);
      return n = i.callback, this.connect((s, o) => {
        if (s) return n(s);
        let u = false, c = a((l) => {
          u || (u = true, o.release(l), n(l));
        }, "onError");
        o.once("error", c), this.log("dispatching query");
        try {
          o.query(e, t, (l, f) => {
            if (this.log("query dispatched"), o.removeListener(
              "error",
              c
            ), !u) return u = true, o.release(l), l ? n(l) : n(void 0, f);
          });
        } catch (l) {
          return o.release(l), n(l);
        }
      }), i.result;
    }
    end(e) {
      if (this.log("ending"), this.ending) {
        let n = new Error("Called end on pool more than once");
        return e ? e(n) : this.Promise.reject(n);
      }
      this.ending = true;
      let t = Dt(this.Promise, e);
      return this._endCallback = t.callback, this._pulseQueue(), t.result;
    }
    get waitingCount() {
      return this._pendingQueue.length;
    }
    get idleCount() {
      return this._idle.length;
    }
    get expiredCount() {
      return this._clients.reduce((e, t) => e + (this._expired.has(t) ? 1 : 0), 0);
    }
    get totalCount() {
      return this._clients.length;
    }
  };
  a(Ln, "Pool");
  var In = Ln;
  fo.exports = In;
});
var po = {};
se(po, { default: () => Pl });
var Pl;
var yo = K(() => {
  "use strict";
  h();
  Pl = {};
});
var mo = T((Zp, Rl) => {
  Rl.exports = { name: "pg", version: "8.8.0", description: "PostgreSQL client - pure javascript & libpq with the same API", keywords: [
    "database",
    "libpq",
    "pg",
    "postgre",
    "postgres",
    "postgresql",
    "rdbms"
  ], homepage: "https://github.com/brianc/node-postgres", repository: { type: "git", url: "git://github.com/brianc/node-postgres.git", directory: "packages/pg" }, author: "Brian Carlson <brian.m.carlson@gmail.com>", main: "./lib", dependencies: { "buffer-writer": "2.0.0", "packet-reader": "1.0.0", "pg-connection-string": "^2.5.0", "pg-pool": "^3.5.2", "pg-protocol": "^1.5.0", "pg-types": "^2.1.0", pgpass: "1.x" }, devDependencies: {
    async: "2.6.4",
    bluebird: "3.5.2",
    co: "4.6.0",
    "pg-copy-streams": "0.3.0"
  }, peerDependencies: { "pg-native": ">=3.0.1" }, peerDependenciesMeta: { "pg-native": { optional: true } }, scripts: { test: "make test-all" }, files: ["lib", "SPONSORS.md"], license: "MIT", engines: { node: ">= 8.0.0" }, gitHead: "c99fb2c127ddf8d712500db2c7b9a5491a178655" };
});
var bo = T((Jp, wo) => {
  "use strict";
  h();
  var go = ve().EventEmitter, Ll = (it(), O(nt)), Bn = rt(), Ne = wo.exports = function(r, e, t) {
    go.call(this), r = Bn.normalizeQueryConfig(r, e, t), this.text = r.text, this.values = r.values, this.name = r.name, this.callback = r.callback, this.state = "new", this._arrayMode = r.rowMode === "array", this._emitRowEvents = false, this.on("newListener", function(n) {
      n === "row" && (this._emitRowEvents = true);
    }.bind(this));
  };
  Ll.inherits(Ne, go);
  var Bl = { sqlState: "code", statementPosition: "position", messagePrimary: "message", context: "where", schemaName: "schema", tableName: "table", columnName: "column", dataTypeName: "dataType", constraintName: "constraint", sourceFile: "file", sourceLine: "line", sourceFunction: "routine" };
  Ne.prototype.handleError = function(r) {
    var e = this.native.pq.resultErrorFields();
    if (e) for (var t in e) {
      var n = Bl[t] || t;
      r[n] = e[t];
    }
    this.callback ? this.callback(r) : this.emit("error", r), this.state = "error";
  };
  Ne.prototype.then = function(r, e) {
    return this._getPromise().then(
      r,
      e
    );
  };
  Ne.prototype.catch = function(r) {
    return this._getPromise().catch(r);
  };
  Ne.prototype._getPromise = function() {
    return this._promise ? this._promise : (this._promise = new Promise(function(r, e) {
      this._once("end", r), this._once("error", e);
    }.bind(this)), this._promise);
  };
  Ne.prototype.submit = function(r) {
    this.state = "running";
    var e = this;
    this.native = r.native, r.native.arrayMode = this._arrayMode;
    var t = a(function(s, o, u) {
      if (r.native.arrayMode = false, x(function() {
        e.emit("_done");
      }), s) return e.handleError(s);
      e._emitRowEvents && (u.length > 1 ? o.forEach(
        (c, l) => {
          c.forEach((f) => {
            e.emit("row", f, u[l]);
          });
        }
      ) : o.forEach(function(c) {
        e.emit("row", c, u);
      })), e.state = "end", e.emit("end", u), e.callback && e.callback(null, u);
    }, "after");
    if (y.domain && (t = y.domain.bind(t)), this.name) {
      this.name.length > 63 && (console.error("Warning! Postgres only supports 63 characters for query names."), console.error("You supplied %s (%s)", this.name, this.name.length), console.error("This can cause conflicts and silent errors executing queries"));
      var n = (this.values || []).map(Bn.prepareValue);
      if (r.namedQueries[this.name]) {
        if (this.text && r.namedQueries[this.name] !== this.text) {
          let s = new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`);
          return t(s);
        }
        return r.native.execute(this.name, n, t);
      }
      return r.native.prepare(this.name, this.text, n.length, function(s) {
        return s ? t(s) : (r.namedQueries[e.name] = e.text, e.native.execute(e.name, n, t));
      });
    } else if (this.values) {
      if (!Array.isArray(
        this.values
      )) {
        let s = new Error("Query values must be an array");
        return t(s);
      }
      var i = this.values.map(Bn.prepareValue);
      r.native.query(this.text, i, t);
    } else r.native.query(this.text, t);
  };
});
var Eo = T((rd, So) => {
  "use strict";
  h();
  var Fl = (yo(), O(po)), Ml = _t(), td = mo(), xo = ve().EventEmitter, kl = (it(), O(nt)), Ol = Lt(), vo = bo(), Y = So.exports = function(r) {
    xo.call(this), r = r || {}, this._Promise = r.Promise || b.Promise, this._types = new Ml(r.types), this.native = new Fl({ types: this._types }), this._queryQueue = [], this._ending = false, this._connecting = false, this._connected = false, this._queryable = true;
    var e = this.connectionParameters = new Ol(r);
    this.user = e.user, Object.defineProperty(this, "password", { configurable: true, enumerable: false, writable: true, value: e.password }), this.database = e.database, this.host = e.host, this.port = e.port, this.namedQueries = {};
  };
  Y.Query = vo;
  kl.inherits(Y, xo);
  Y.prototype._errorAllQueries = function(r) {
    let e = a((t) => {
      y.nextTick(() => {
        t.native = this.native, t.handleError(r);
      });
    }, "enqueueError");
    this._hasActiveQuery() && (e(this._activeQuery), this._activeQuery = null), this._queryQueue.forEach(e), this._queryQueue.length = 0;
  };
  Y.prototype._connect = function(r) {
    var e = this;
    if (this._connecting) {
      y.nextTick(() => r(new Error("Client has already been connected. You cannot reuse a client.")));
      return;
    }
    this._connecting = true, this.connectionParameters.getLibpqConnectionString(function(t, n) {
      if (t) return r(t);
      e.native.connect(n, function(i) {
        if (i) return e.native.end(), r(i);
        e._connected = true, e.native.on("error", function(s) {
          e._queryable = false, e._errorAllQueries(s), e.emit("error", s);
        }), e.native.on("notification", function(s) {
          e.emit("notification", { channel: s.relname, payload: s.extra });
        }), e.emit("connect"), e._pulseQueryQueue(true), r();
      });
    });
  };
  Y.prototype.connect = function(r) {
    if (r) {
      this._connect(r);
      return;
    }
    return new this._Promise((e, t) => {
      this._connect((n) => {
        n ? t(n) : e();
      });
    });
  };
  Y.prototype.query = function(r, e, t) {
    var n, i, s, o, u;
    if (r == null) throw new TypeError("Client was passed a null or undefined query");
    if (typeof r.submit == "function") s = r.query_timeout || this.connectionParameters.query_timeout, i = n = r, typeof e == "function" && (r.callback = e);
    else if (s = this.connectionParameters.query_timeout, n = new vo(r, e, t), !n.callback) {
      let c, l;
      i = new this._Promise((f, m) => {
        c = f, l = m;
      }), n.callback = (f, m) => f ? l(f) : c(m);
    }
    return s && (u = n.callback, o = setTimeout(() => {
      var c = new Error(
        "Query read timeout"
      );
      y.nextTick(() => {
        n.handleError(c, this.connection);
      }), u(c), n.callback = () => {
      };
      var l = this._queryQueue.indexOf(n);
      l > -1 && this._queryQueue.splice(l, 1), this._pulseQueryQueue();
    }, s), n.callback = (c, l) => {
      clearTimeout(o), u(c, l);
    }), this._queryable ? this._ending ? (n.native = this.native, y.nextTick(() => {
      n.handleError(
        new Error("Client was closed and is not queryable")
      );
    }), i) : (this._queryQueue.push(n), this._pulseQueryQueue(), i) : (n.native = this.native, y.nextTick(() => {
      n.handleError(new Error("Client has encountered a connection error and is not queryable"));
    }), i);
  };
  Y.prototype.end = function(r) {
    var e = this;
    this._ending = true, this._connected || this.once("connect", this.end.bind(this, r));
    var t;
    return r || (t = new this._Promise(function(n, i) {
      r = a((s) => s ? i(s) : n(), "cb");
    })), this.native.end(function() {
      e._errorAllQueries(new Error("Connection terminated")), y.nextTick(() => {
        e.emit("end"), r && r();
      });
    }), t;
  };
  Y.prototype._hasActiveQuery = function() {
    return this._activeQuery && this._activeQuery.state !== "error" && this._activeQuery.state !== "end";
  };
  Y.prototype._pulseQueryQueue = function(r) {
    if (this._connected && !this._hasActiveQuery()) {
      var e = this._queryQueue.shift();
      if (!e) {
        r || this.emit("drain");
        return;
      }
      this._activeQuery = e, e.submit(this);
      var t = this;
      e.once("_done", function() {
        t._pulseQueryQueue();
      });
    }
  };
  Y.prototype.cancel = function(r) {
    this._activeQuery === r ? this.native.cancel(function() {
    }) : this._queryQueue.indexOf(r) !== -1 && this._queryQueue.splice(this._queryQueue.indexOf(r), 1);
  };
  Y.prototype.ref = function() {
  };
  Y.prototype.unref = function() {
  };
  Y.prototype.setTypeParser = function(r, e, t) {
    return this._types.setTypeParser(
      r,
      e,
      t
    );
  };
  Y.prototype.getTypeParser = function(r, e) {
    return this._types.getTypeParser(r, e);
  };
});
var Fn = T((sd, Ao) => {
  "use strict";
  h();
  Ao.exports = Eo();
});
var ot = T((ad2, at) => {
  "use strict";
  h();
  var Ul = uo(), Dl = tt(), Ql = An(), ql = ho(), { DatabaseError: Nl } = vn(), Wl = a(
    (r) => {
      var e;
      return e = class extends ql {
        constructor(n) {
          super(n, r);
        }
      }, a(e, "BoundPool"), e;
    },
    "poolFactory"
  ), Mn = a(
    function(r) {
      this.defaults = Dl, this.Client = r, this.Query = this.Client.Query, this.Pool = Wl(this.Client), this._pools = [], this.Connection = Ql, this.types = Je(), this.DatabaseError = Nl;
    },
    "PG"
  );
  typeof y.env.NODE_PG_FORCE_NATIVE < "u" ? at.exports = new Mn(Fn()) : (at.exports = new Mn(Ul), Object.defineProperty(at.exports, "native", {
    configurable: true,
    enumerable: false,
    get() {
      var r = null;
      try {
        r = new Mn(Fn());
      } catch (e) {
        if (e.code !== "MODULE_NOT_FOUND") throw e;
      }
      return Object.defineProperty(at.exports, "native", { value: r }), r;
    }
  }));
});
h();
h();
h();
var da = Object.defineProperty;
var ya = Object.defineProperties;
var ma = Object.getOwnPropertyDescriptors;
var oi = Object.getOwnPropertySymbols;
var ga = Object.prototype.hasOwnProperty;
var wa = Object.prototype.propertyIsEnumerable;
var ai = a(
  (r, e, t) => e in r ? da(r, e, { enumerable: true, configurable: true, writable: true, value: t }) : r[e] = t,
  "__defNormalProp"
);
var ba = a((r, e) => {
  for (var t in e || (e = {})) ga.call(e, t) && ai(r, t, e[t]);
  if (oi) for (var t of oi(e)) wa.call(e, t) && ai(r, t, e[t]);
  return r;
}, "__spreadValues");
var xa = a((r, e) => ya(r, ma(e)), "__spreadProps");
var va = 1008e3;
var ui = new Uint8Array(
  new Uint16Array([258]).buffer
)[0] === 2;
var Sa = new TextDecoder();
var Yt = new TextEncoder();
var pt = Yt.encode("0123456789abcdef");
var dt = Yt.encode("0123456789ABCDEF");
var Ea = Yt.encode("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/");
var ci = Ea.slice();
ci[62] = 45;
ci[63] = 95;
var He;
var yt;
function Aa(r, { alphabet: e, scratchArr: t } = {}) {
  if (!He) if (He = new Uint16Array(256), yt = new Uint16Array(256), ui) for (let S = 0; S < 256; S++) He[S] = pt[S & 15] << 8 | pt[S >>> 4], yt[S] = dt[S & 15] << 8 | dt[S >>> 4];
  else for (let S = 0; S < 256; S++) He[S] = pt[S & 15] | pt[S >>> 4] << 8, yt[S] = dt[S & 15] | dt[S >>> 4] << 8;
  r.byteOffset % 4 !== 0 && (r = new Uint8Array(r));
  let n = r.length, i = n >>> 1, s = n >>> 2, o = t || new Uint16Array(n), u = new Uint32Array(
    r.buffer,
    r.byteOffset,
    s
  ), c = new Uint32Array(o.buffer, o.byteOffset, i), l = e === "upper" ? yt : He, f = 0, m = 0, g;
  if (ui)
    for (; f < s; ) g = u[f++], c[m++] = l[g >>> 8 & 255] << 16 | l[g & 255], c[m++] = l[g >>> 24] << 16 | l[g >>> 16 & 255];
  else for (; f < s; )
    g = u[f++], c[m++] = l[g >>> 24] << 16 | l[g >>> 16 & 255], c[m++] = l[g >>> 8 & 255] << 16 | l[g & 255];
  for (f <<= 2; f < n; ) o[f] = l[r[f++]];
  return Sa.decode(o.subarray(0, n));
}
a(Aa, "_toHex");
function Ca(r, e = {}) {
  let t = "", n = r.length, i = va >>> 1, s = Math.ceil(n / i), o = new Uint16Array(s > 1 ? i : n), u = xa(ba({}, e), { scratchArr: o });
  for (let c = 0; c < s; c++) {
    let l = c * i, f = l + i;
    t += Aa(r.subarray(l, f), u);
  }
  return t;
}
a(Ca, "_toHexChunked");
function li(r, e = {}) {
  return e.alphabet !== "upper" && typeof r.toHex == "function" ? r.toHex() : Ca(r, e);
}
a(li, "toHex");
h();
h();
var Zt = class Zt2 {
  constructor(e, t, n) {
    E(this, "execute", e);
    E(this, "queryData", t);
    E(this, "opts", n);
  }
  then(e, t) {
    return this.execute(this.queryData, this.opts).then(e, t);
  }
  catch(e) {
    return this.execute(
      this.queryData,
      this.opts
    ).catch(e);
  }
  finally(e) {
    return this.execute(this.queryData, this.opts).finally(e);
  }
};
a(Zt, "NeonQueryPromise");
var xe = Zt;
var mt = class mt2 {
  constructor(e, t) {
    E(this, "strings", e);
    E(this, "values", t);
  }
  toParameterizedQuery(e = {
    query: "",
    params: []
  }) {
    let { strings: t, values: n } = this;
    for (let i = 0, s = t.length; i < s; i++) if (e.query += t[i], i < n.length) {
      let o = n[i];
      if (o instanceof $e) e.query += o.sql;
      else if (o instanceof xe) if (o.queryData instanceof mt2) o.queryData.toParameterizedQuery(e);
      else {
        if (o.queryData.params?.length) throw new Error("This query is not composable");
        e.query += o.queryData.query;
      }
      else {
        let { params: u } = e;
        u.push(o), e.query += "$" + u.length, (o instanceof d || ArrayBuffer.isView(o)) && (e.query += "::bytea");
      }
    }
    return e;
  }
};
a(mt, "SqlTemplate");
var je = mt;
var Jt = class Jt2 {
  constructor(e) {
    E(this, "sql", e);
  }
};
a(Jt, "UnsafeRawSql");
var $e = Jt;
h();
function gt() {
  typeof window < "u" && typeof document < "u" && typeof console < "u" && typeof console.warn == "function" && console.warn(`          
        ************************************************************
        *                                                          *
        *  WARNING: Running SQL directly from the browser can have *
        *  security implications. Even if your database is         *
        *  protected by Row-Level Security (RLS), use it at your   *
        *  own risk. This approach is great for fast prototyping,  *
        *  but ensure proper safeguards are in place to prevent    *
        *  misuse or execution of expensive SQL queries by your    *
        *  end users.                                              *
        *                                                          *
        *  If you've assessed the risks, suppress this message     *
        *  using the disableWarningInBrowsers configuration        *
        *  parameter.                                              *
        *                                                          *
        ************************************************************`);
}
a(gt, "warnIfBrowser");
h();
h();
var wt = class wt2 extends Error {
  constructor(t) {
    super(t);
    E(this, "name", "NeonDbError");
    E(this, "severity");
    E(this, "code");
    E(this, "detail");
    E(this, "hint");
    E(this, "position");
    E(this, "internalPosition");
    E(
      this,
      "internalQuery"
    );
    E(this, "where");
    E(this, "schema");
    E(this, "table");
    E(this, "column");
    E(this, "dataType");
    E(this, "constraint");
    E(this, "file");
    E(this, "line");
    E(this, "routine");
    E(this, "sourceError");
    "captureStackTrace" in Error && typeof Error.captureStackTrace == "function" && Error.captureStackTrace(this, wt2);
  }
};
a(
  wt,
  "NeonDbError"
);
var N = wt;
var fi = ["severity", "code", "detail", "hint", "position", "internalPosition", "internalQuery", "where", "schema", "table", "column", "dataType", "constraint", "file", "line", "routine"];
function hi(r, e) {
  let t, n;
  try {
    t = new URL(r).protocol, n = new URL("http:" + r.slice(t.length));
  } catch {
    throw new N(
      `Database connection string provided to neon() is not a valid URL (connection string: ${r})`
    );
  }
  let {
    username: i,
    hostname: s,
    pathname: o
  } = n;
  if (t !== "postgres:" && t !== "postgresql:" || e && (!i || !s || s === "-" || !o || o === "/")) throw new N(
    "Wrong URL scheme or missing user, host or database in connection parameters"
  );
  return n;
}
a(hi, "URLFromPgConnectionString");
function _a(r) {
  return "postgresql:" + r.href.slice(r.protocol.length);
}
a(_a, "pgConnectionStringFromURL");
var Ta = ["connectionString", "user", "username", "password", "host", "hostname", "port", "database"];
var Ia = { database: "pathname", user: "username", host: "hostname" };
function pi(...r) {
  let e = {};
  for (let t of r) e = t.connectionString !== void 0 ? t : { ...e, ...t };
  return e;
}
a(pi, "mergeConnectionParams");
async function di(r = "postgresql://-", e = {}, t = {}) {
  if (e.connectionString !== void 0 && (r = e.connectionString), typeof r == "function" && (r = await r()), typeof r != "string") throw new N("Connection string must be a string or a function resolving to one");
  if (e.user !== void 0 && e.username !== void 0) throw new N("Please specify one only of user and username");
  if (e.host !== void 0 && e.hostname !== void 0) throw new N("Please specify one only of host and hostname");
  let n = hi(r, false);
  await Promise.all(Ta.map(async (u) => {
    if (u === "connectionString") return;
    let c = e[u];
    if (typeof c == "function" && (c = await c()), c === void 0) return;
    if (typeof c != "string" && !(u === "port" && typeof c == "number")) {
      let f = u === "port" ? " or a number" : "";
      throw new N(`Connection parameter "${u}" must be a string${f} or a function resolving to one`);
    }
    let l = Ia[u] ?? u;
    n[l] = c;
  }));
  let { searchParams: i } = n;
  for (let u in t) i.has(u) || i.append(u, t[u]);
  let s = _a(n), o = hi(s, true);
  return { resolvedConnectionString: s, resolvedURL: o };
}
a(di, "resolveConnectionParams");
Ge();
h();
var vt = "pkg:npm/%40neondatabase/serverless@1.2.2";
var ps = we(_t());
var ds = we(rt());
var cs = "transaction() expects an array of queries, or a function returning an array of queries";
function Wu(r) {
  return r instanceof d ? "\\x" + li(r) : r;
}
a(Wu, "encodeBuffersAsBytea");
function ls(r) {
  return typeof r != "string" ? r : String.prototype.toWellFormed ? r.toWellFormed() : r.replace(
    /[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF]|[\uDC00-\uDFFF]/g,
    (e) => e.length === 2 ? e : "\uFFFD"
  );
}
a(ls, "stringToWellFormed");
function fs(r) {
  let { query: e, params: t } = r instanceof je ? r.toParameterizedQuery() : r;
  return { query: ls(e), params: t.map((n) => Wu(ls((0, ds.prepareValue)(n)))) };
}
a(
  fs,
  "prepareQuery"
);
function ys(r, e = {}) {
  typeof r != "string" && (e = r ?? {}, r = void 0);
  let {
    arrayMode: t,
    fullResults: n,
    fetchOptions: i,
    isolationLevel: s,
    readOnly: o,
    deferrable: u,
    authToken: c,
    disableWarningInBrowsers: l
  } = e;
  function f(g, ...w) {
    if (!(Array.isArray(g) && Array.isArray(g.raw) && Array.isArray(w))) throw new Error('This function can now be called only as a tagged-template function: sql`SELECT ${value}`, not sql("SELECT $1", [value], options). For a conventional function call with value placeholders ($1, $2, etc.), use sql.query("SELECT $1", [value], options).');
    return new xe(m, new je(g, w));
  }
  a(f, "templateFn"), f.query = (g, w, S) => new xe(
    m,
    { query: g, params: w ?? [] },
    S
  ), f.unsafe = (g) => new $e(g), f.transaction = async (g, w) => {
    if (typeof g == "function" && (g = g(f)), !Array.isArray(g)) throw new Error(cs);
    g.forEach((Q) => {
      if (!(Q instanceof xe)) throw new Error(cs);
    });
    let S = g.map((Q) => Q.queryData), k = g.map((Q) => Q.opts ?? {});
    return m(S, k, w);
  };
  async function m(g, w, S) {
    let {
      fetchEndpoint: k,
      fetchFunction: Q
    } = de, he = Array.isArray(g) ? { queries: g.map((G) => fs(G)) } : fs(g), I = i ?? {}, C = t ?? false, re = n ?? false, ne = s, j = o, oe = u;
    S !== void 0 && (S.fetchOptions !== void 0 && (I = { ...I, ...S.fetchOptions }), S.arrayMode !== void 0 && (C = S.arrayMode), S.fullResults !== void 0 && (re = S.fullResults), S.isolationLevel !== void 0 && (ne = S.isolationLevel), S.readOnly !== void 0 && (j = S.readOnly), S.deferrable !== void 0 && (oe = S.deferrable)), w !== void 0 && !Array.isArray(
      w
    ) && w.fetchOptions !== void 0 && (I = { ...I, ...w.fetchOptions });
    let ae = c;
    !Array.isArray(w) && w?.authToken !== void 0 && (ae = w.authToken);
    let me = pi(e, S ?? {}, Array.isArray(w) || !w ? {} : w), { resolvedConnectionString: R, resolvedURL: $ } = await di(
      r,
      me,
      { application_name: vt }
    ), Ee = typeof k == "function" ? k($.hostname, $.port, { jwtAuth: ae !== void 0 }) : k, ue = {
      "Neon-Connection-String": R,
      "Neon-Raw-Text-Output": "true",
      "Neon-Array-Mode": "true"
    }, Te = await Hu(ae);
    Te && (ue.Authorization = `Bearer ${Te}`), Array.isArray(g) && (ne !== void 0 && (ue["Neon-Batch-Isolation-Level"] = ne), j !== void 0 && (ue["Neon-Batch-Read-Only"] = String(j)), oe !== void 0 && (ue["Neon-Batch-Deferrable"] = String(
      oe
    ))), l || de.disableWarningInBrowsers || gt();
    let ce;
    try {
      ce = await (Q ?? fetch)(Ee, { method: "POST", body: JSON.stringify(he), headers: ue, ...I });
    } catch (G) {
      let q = new N(`Error connecting to database: ${G}`);
      throw q.sourceError = G, q;
    }
    if (ce.ok) {
      let G = await ce.json();
      if (Array.isArray(g)) {
        let q = G.results;
        if (!Array.isArray(q)) throw new N(
          "Neon internal error: unexpected result format"
        );
        return q.map((ge, J) => {
          let ie = w[J] ?? {}, Qt = ie.arrayMode ?? C, Po = ie.fullResults ?? re;
          return hs(ge, { arrayMode: Qt, fullResults: Po, types: ie.types });
        });
      } else {
        let q = w ?? {}, ge = q.arrayMode ?? C, J = q.fullResults ?? re;
        return hs(G, { arrayMode: ge, fullResults: J, types: q.types });
      }
    } else {
      let { status: G } = ce;
      if (G === 400) {
        let q = await ce.json(), ge = new N(q.message);
        for (let J of fi) ge[J] = q[J] ?? void 0;
        throw ge;
      } else {
        let q = await ce.text();
        throw new N(`Server error (HTTP status ${G}): ${q}`);
      }
    }
  }
  return a(
    m,
    "execute"
  ), f;
}
a(ys, "neon");
function hs(r, { arrayMode: e, fullResults: t, types: n }) {
  let i = new ps.default(
    n
  ), s = r.fields.map((c) => c.name), o = r.fields.map((c) => i.getTypeParser(c.dataTypeID)), u = e === true ? r.rows.map((c) => c.map((l, f) => l === null ? null : o[f](l))) : r.rows.map((c) => Object.fromEntries(c.map((l, f) => [s[f], l === null ? null : o[f](l)])));
  return t ? (r.viaNeonFetch = true, r.rowAsArray = e, r.rows = u, r._parsers = o, r._types = i, r) : u;
}
a(hs, "processQueryResult");
async function Hu(r) {
  if (typeof r == "string") return r;
  if (typeof r == "function") try {
    return await Promise.resolve(r());
  } catch (e) {
    let t = new N("Error getting auth token.");
    throw e instanceof Error && (t = new N(`Error getting auth token: ${e.message}`)), t;
  }
}
a(Hu, "getAuthToken");
h();
h();
var _o = we(ot());
h();
var Co = we(ot());
var kn = class kn2 extends Co.Client {
  constructor(t) {
    let n = typeof t == "string" ? { connectionString: t } : {
      ...t,
      ...t && "password" in t ? { password: t.password } : {}
    };
    super({ fallback_application_name: vt, ...n });
    E(this, "config", t);
  }
  get neonConfig() {
    return this.connection.stream;
  }
  connect(t) {
    let { neonConfig: n } = this;
    n.forceDisablePgSSL && (this.ssl = this.connection.ssl = false), this.ssl && n.useSecureWebSocket && console.warn("SSL is enabled for both Postgres (e.g. ?sslmode=require in the connection string + forceDisablePgSSL = false) and the WebSocket tunnel (useSecureWebSocket = true). Double encryption will increase latency and CPU usage. It may be appropriate to disable SSL in the Postgres connection parameters or set forceDisablePgSSL = true.");
    let i = typeof this.config != "string" && this.config?.host !== void 0 || typeof this.config != "string" && this.config?.connectionString !== void 0 || y.env.PGHOST !== void 0, s = y.env.USER ?? y.env.USERNAME;
    if (!i && this.host === "localhost" && this.user === s && this.database === s && this.password === null) throw new Error(`No database host or connection string was set, and key parameters have default values (host: localhost, user: ${s}, db: ${s}, password: null). Is an environment variable missing? Alternatively, if you intended to connect with these parameters, please set the host to 'localhost' explicitly.`);
    let o = super.connect(
      t
    ), u = n.pipelineTLS && this.ssl, c = n.pipelineConnect === "password";
    if (!u && !n.pipelineConnect) return o;
    let l = this.connection;
    if (u && l.on("connect", () => l.stream.emit("data", "S")), c) {
      l.removeAllListeners("authenticationCleartextPassword"), l.removeAllListeners("readyForQuery"), l.once("readyForQuery", () => l.on("readyForQuery", this._handleReadyForQuery.bind(this)));
      let f = this.password, m = Promise.resolve(typeof f == "function" ? f() : f), g = this.ssl ? "sslconnect" : "connect";
      l.on(g, () => {
        this.neonConfig.disableWarningInBrowsers || gt(), m.then((w) => {
          this.password = w, this._handleAuthCleartextPassword(), this._handleReadyForQuery();
        }).catch(
          (w) => l.emit("error", w)
        );
      });
    }
    return o;
  }
  async _handleAuthSASLContinue(t) {
    if (typeof crypto > "u" || crypto.subtle === void 0 || crypto.subtle.importKey === void 0) throw new Error("Cannot use SASL auth when `crypto.subtle` is not defined");
    let n = crypto.subtle, i = this.saslSession, s = this.password, o = t.data;
    if (i.message !== "SASLInitialResponse" || typeof s != "string" || typeof o != "string") throw new Error("SASL: protocol error");
    let u = Object.fromEntries(o.split(",").map((J) => {
      if (!/^.=/.test(J)) throw new Error("SASL: Invalid attribute pair entry");
      let ie = J[0], Qt = J.substring(2);
      return [ie, Qt];
    })), c = u.r, l = u.s, f = u.i;
    if (!c || !/^[!-+--~]+$/.test(c))
      throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce missing/unprintable");
    if (!l || !/^(?:[a-zA-Z0-9+/]{4})*(?:[a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(l)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt missing/not base64");
    if (!f || !/^[1-9][0-9]*$/.test(f)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: missing/invalid iteration count");
    if (!c.startsWith(
      i.clientNonce
    )) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce does not start with client nonce");
    if (c.length === i.clientNonce.length) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce is too short");
    let m = parseInt(f, 10), g = d.from(l, "base64"), w = new TextEncoder(), S = w.encode(s), k = await n.importKey("raw", S, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), Q = new Uint8Array(await n.sign("HMAC", k, d.concat([g, d.from([0, 0, 0, 1])]))), he = Q;
    for (var I = 0; I < m - 1; I++) Q = new Uint8Array(await n.sign("HMAC", k, Q)), he = d.from(he.map((J, ie) => he[ie] ^ Q[ie]));
    let C = he, re = await n.importKey("raw", C, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), ne = new Uint8Array(await n.sign("HMAC", re, w.encode("Client Key"))), j = await n.digest("SHA-256", ne), oe = "n=*,r=" + i.clientNonce, ae = "r=" + c + ",s=" + l + ",i=" + m, me = "c=biws,r=" + c, R = oe + "," + ae + "," + me, $ = await n.importKey("raw", j, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]);
    var Ee = new Uint8Array(await n.sign("HMAC", $, w.encode(R))), ue = d.from(ne.map((J, ie) => ne[ie] ^ Ee[ie])), Te = ue.toString("base64");
    let ce = await n.importKey("raw", C, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), G = await n.sign("HMAC", ce, w.encode("Server Key")), q = await n.importKey("raw", G, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]);
    var ge = d.from(await n.sign("HMAC", q, w.encode(R)));
    i.message = "SASLResponse", i.serverSignature = ge.toString("base64"), i.response = me + ",p=" + Te, this.connection.sendSCRAMClientFinalMessage(
      this.saslSession.response
    );
  }
};
a(kn, "NeonClient");
var ut = kn;
Ge();
var To = we(Lt());
var Hl = ["options", "application_name", "fallback_application_name", "replication", "statement_timeout", "lock_timeout", "idle_in_transaction_session_timeout", "query_timeout"];
var Un = class Un2 extends _o.Pool {
  constructor() {
    super(...arguments);
    E(this, "Client", ut);
    E(this, "hasFetchUnsupportedListeners", false);
    E(this, "addListener", this.on);
  }
  on(t, n) {
    return t !== "error" && (this.hasFetchUnsupportedListeners = true), super.on(t, n);
  }
  query(t, n, i) {
    if (!de.poolQueryViaFetch || this.hasFetchUnsupportedListeners || typeof t == "function") return super.query(
      t,
      n,
      i
    );
    let s;
    try {
      s = new To.default(this.options);
    } catch {
      return super.query(t, n, i);
    }
    if (Hl.some((c) => s[c]))
      return super.query(t, n, i);
    typeof n == "function" && (i = n, n = void 0);
    let o = a(async () => {
      let c = encodeURIComponent, l = encodeURI, f = `postgresql://${c(s.user)}@${c(s.host)}/${l(s.database)}`;
      return ys(f, { password: s.password ?? void 0, fullResults: true, arrayMode: t.rowMode === "array" }).query(typeof t == "string" ? t : t.text, n ?? t.values ?? [], { types: t.types ?? this.options?.types });
    }, "queryViaFetch"), u = new this.Promise((c) => c(o()));
    if (i) {
      u.then(
        (c) => i(void 0, c),
        (c) => i(c)
      );
      return;
    }
    return u;
  }
};
a(Un, "NeonPool");
Ge();
var ct = we(ot());
h();
var Io = we(Ir());
function jl(r) {
  return Object.entries(r).reduce((t, [n, i]) => (i != null && (t[n] = i), t), /* @__PURE__ */ Object.create(null));
}
a(jl, "toConnectionOptions");
function $l(r) {
  return Object.entries(r).reduce((t, [n, i]) => {
    if (n === "ssl") {
      let s = i;
      typeof s == "boolean" && (t[n] = s), typeof s == "object" && (t[n] = jl(s));
    } else if (i != null) if (n === "port") {
      if (i !== "") {
        let s = parseInt(i, 10);
        if (isNaN(s)) throw new Error(`Invalid ${n}: ${i}`);
        t[n] = s;
      }
    } else t[n] = i;
    return t;
  }, /* @__PURE__ */ Object.create(null));
}
a($l, "toClientConfig");
function Gl(r) {
  return $l((0, Io.parse)(r));
}
a(
  Gl,
  "parseIntoClientConfig"
);
var export_DatabaseError = ct.DatabaseError;
var export_defaults = ct.defaults;
var export_escapeIdentifier = ct.escapeIdentifier;
var export_escapeLiteral = ct.escapeLiteral;
var export_types = ct.types;

// server/db.ts
var driver = null;
function db() {
  if (driver) return driver;
  const url = process.env.DATABASE_URL;
  if (!url) throw new HttpError(503, "DATABASE_URL n\xE3o configurada");
  const sql = ys(url);
  driver = (text, params = []) => sql.query(text, params);
  return driver;
}
var HttpError = class extends Error {
  constructor(status, msg) {
    super(msg);
    this.status = status;
  }
};
var SCHEMA = [
  `create table if not exists users (id text primary key, email text unique not null, name text not null, role text not null default 'conteudo', pass_hash text not null, created_at timestamptz not null default now(), last_login timestamptz)`,
  `create table if not exists app_state (id int primary key, doc jsonb not null, version int not null default 1, updated_at timestamptz not null default now(), updated_by text)`,
  `create table if not exists kv (k text primary key, v jsonb not null, updated_at timestamptz not null default now())`,
  `create table if not exists orders (order_id text primary key, parent_order_id text, status text not null, product_id text, product_name text, created_at timestamptz, approved_at timestamptz, refunded_at timestamptz, net_cents int, gross_cents int, fee_cents int, payment_method text, utm_source text, utm_medium text, utm_campaign text, utm_content text, utm_term text, src text, sck text, source text not null, raw jsonb, updated_at timestamptz not null default now())`,
  `create index if not exists orders_created_idx on orders (created_at)`,
  `create table if not exists order_events (id bigserial primary key, order_id text, event_type text, status text, signature_ok boolean not null, received_at timestamptz not null default now(), raw jsonb)`,
  `create table if not exists meta_insights (date date not null, ad_id text not null, account_id text, campaign_id text, campaign_name text, adset_id text, adset_name text, ad_name text, spend_cents int not null default 0, impressions int not null default 0, clicks int not null default 0, link_clicks int not null default 0, landing_views int not null default 0, initiated int not null default 0, pixel_purchases int not null default 0, updated_at timestamptz not null default now(), primary key (date, ad_id))`,
  `create index if not exists meta_insights_campaign_idx on meta_insights (campaign_id, date)`,
  `create table if not exists meta_objects (id text primary key, level text not null, account_id text, parent_id text, campaign_id text, name text, status text, effective_status text, daily_budget_cents int, lifetime_budget_cents int, objective text, updated_at timestamptz not null default now())`,
  `create table if not exists campaign_settings (campaign_id text primary key, product_id text, loss_limit_cents int, cpa_ref_cents int, updated_by text, updated_at timestamptz not null default now())`,
  `create table if not exists products (id text primary key, name text not null, niche text, subcategory text, updated_at timestamptz not null default now())`,
  `create table if not exists sync_runs (id bigserial primary key, source text not null, started_at timestamptz not null default now(), finished_at timestamptz, ok boolean, detail text)`,
  `create table if not exists hermes_recs (id text primary key, created_at timestamptz not null default now(), severity text not null, title text not null, evidence jsonb not null default '[]', action text not null, needs_approval boolean not null default false, campaign_id text, ad_id text, impact_cents int, status text not null default 'aberta', decided_by text, decided_at timestamptz, decision_note text)`,
  `create table if not exists actions (id text primary key, key text unique not null, kind text not null, target_id text not null, target_name text, payload jsonb, status text not null default 'proposta', reason text, requested_by text not null, approved_by text, result text, created_at timestamptz not null default now(), updated_at timestamptz not null default now())`,
  `create table if not exists audit (id bigserial primary key, ts timestamptz not null default now(), author text not null, action text not null, target text, reason text, before text, after text, effect text)`
];
var schemaReady = null;
function ensureSchema() {
  if (!schemaReady) schemaReady = (async () => {
    const q = db();
    for (const s of SCHEMA) await q(s);
  })().catch((e) => {
    schemaReady = null;
    throw e;
  });
  return schemaReady;
}
async function kvGet(k) {
  const r = await db()("select v from kv where k = $1", [k]);
  return r[0]?.v ?? null;
}
async function kvSet(k, v2) {
  await db()("insert into kv (k, v, updated_at) values ($1, $2, now()) on conflict (k) do update set v = excluded.v, updated_at = now()", [k, JSON.stringify(v2)]);
}
async function audit(author, action, target, reason = "", before = "", after = "", effect = "") {
  await db()("insert into audit (author, action, target, reason, before, after, effect) values ($1,$2,$3,$4,$5,$6,$7)", [author, action, target, reason, before, after, effect]);
}
async function runSync(source, fn) {
  const [r] = await db()("insert into sync_runs (source) values ($1) returning id", [source]);
  try {
    const out = await fn();
    await db()("update sync_runs set finished_at = now(), ok = true, detail = $2 where id = $1", [r.id, JSON.stringify(out).slice(0, 2e3)]);
    return out;
  } catch (e) {
    await db()("update sync_runs set finished_at = now(), ok = false, detail = $2 where id = $1", [r.id, String(e?.message ?? e).slice(0, 2e3)]);
    throw e;
  }
}

// server/auth.ts
import { scryptSync, randomBytes as randomBytes2, timingSafeEqual, createHmac } from "node:crypto";

// server/secrets.ts
import { randomBytes } from "node:crypto";
var cache = /* @__PURE__ */ new Map();
async function getSecret(name) {
  const env = process.env[name];
  if (env && env.length >= 16) return env;
  if (cache.has(name)) return cache.get(name);
  let v2 = (await kvGet(`secret:${name}`))?.v;
  if (!v2) {
    v2 = randomBytes(32).toString("base64url");
    await kvSet(`secret:${name}`, { v: v2 });
    v2 = (await kvGet(`secret:${name}`)).v;
  }
  cache.set(name, v2);
  return v2;
}
async function rotateSecret(name) {
  if (process.env[name]) throw new Error(`${name} est\xE1 definido na Vercel; troque por l\xE1`);
  const v2 = randomBytes(32).toString("base64url");
  await kvSet(`secret:${name}`, { v: v2 });
  cache.set(name, v2);
  return v2;
}
var secretFromEnv = (name) => !!process.env[name];

// server/auth.ts
var PERMS = {
  admin: ["criar-operacao", "aprovar-conteudo", "propor-midia", "aprovar-midia", "financeiro", "configurar"],
  trafego: ["criar-operacao", "propor-midia"],
  conteudo: ["criar-operacao", "aprovar-conteudo"]
};
var can = (u, p) => PERMS[u.role]?.includes(p) ?? false;
function hashPassword(pw) {
  const salt = randomBytes2(16);
  const h2 = scryptSync(pw, salt, 64);
  return `scrypt$${salt.toString("base64")}$${h2.toString("base64")}`;
}
function checkPassword(pw, stored) {
  const [alg, s, h2] = stored.split("$");
  if (alg !== "scrypt") return false;
  const want = Buffer.from(h2, "base64");
  const got = scryptSync(pw, Buffer.from(s, "base64"), want.length);
  return timingSafeEqual(want, got);
}
var safeEq = (a2, b2) => {
  const x2 = Buffer.from(a2), y2 = Buffer.from(b2);
  return x2.length === y2.length && timingSafeEqual(x2, y2);
};
var COOKIE = "md_session";
var secret = () => getSecret("SESSION_SECRET");
var b64u = (b2) => Buffer.from(b2).toString("base64url");
async function sessionCookie(uid, days = 7) {
  const payload = b64u(JSON.stringify({ uid, exp: Date.now() + days * 864e5 }));
  const sig = createHmac("sha256", await secret()).update(payload).digest("base64url");
  return `${COOKIE}=${payload}.${sig}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${days * 86400}`;
}
var clearCookie = () => `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
async function readSession(req) {
  const c = (req.headers.get("cookie") ?? "").split(/;\s*/).find((x2) => x2.startsWith(COOKIE + "="));
  if (!c) return null;
  const [payload, sig] = c.slice(COOKIE.length + 1).split(".");
  if (!payload || !sig) return null;
  const want = createHmac("sha256", await secret()).update(payload).digest("base64url");
  if (!safeEq(want, sig)) return null;
  try {
    const { uid, exp } = JSON.parse(Buffer.from(payload, "base64url").toString());
    return exp > Date.now() ? uid : null;
  } catch {
    return null;
  }
}
async function currentUser(req) {
  const uid = await readSession(req);
  if (!uid) return null;
  const r = await db()("select id, email, name, role from users where id = $1", [uid]);
  return r[0] ?? null;
}
async function requireUser(req, perm) {
  const u = await currentUser(req);
  if (!u) throw new HttpError(401, "Fa\xE7a login");
  if (perm && !can(u, perm)) throw new HttpError(403, "Seu papel n\xE3o permite esta a\xE7\xE3o");
  return u;
}
async function bearerOk(req, envName) {
  const want = envName === "HERMES_MCP_TOKEN" ? await getSecret("HERMES_MCP_TOKEN") : process.env[envName];
  const got = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  return !!want && want.length >= 16 && safeEq(want, got);
}

// server/kiwify.ts
import { createHmac as createHmac2 } from "node:crypto";
var BASE = "https://public-api.kiwify.com/v1";
var kiwifyConfigured = () => !!(process.env.KIWIFY_CLIENT_ID && process.env.KIWIFY_CLIENT_SECRET && process.env.KIWIFY_ACCOUNT_ID);
var WEBHOOK_TRIGGERS = ["compra_aprovada", "compra_recusada", "compra_reembolsada", "chargeback", "pix_gerado", "boleto_gerado"];
async function token() {
  const cached = await kvGet("kiwify_token");
  if (cached && cached.exp > Date.now() + 6e4) return cached.token;
  if (!kiwifyConfigured()) throw new HttpError(503, "Kiwify n\xE3o configurada (KIWIFY_CLIENT_ID, KIWIFY_CLIENT_SECRET, KIWIFY_ACCOUNT_ID)");
  const r = await fetch(`${BASE}/oauth/token`, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: process.env.KIWIFY_CLIENT_ID, client_secret: process.env.KIWIFY_CLIENT_SECRET }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new HttpError(502, `Kiwify OAuth falhou: ${j.message ?? r.status}`);
  const ttl = Number(j.expires_in) || 86400;
  await kvSet("kiwify_token", { token: j.access_token, exp: Date.now() + ttl * 1e3 });
  return j.access_token;
}
async function kfetch(path, init = {}, retry = true) {
  const r = await fetch(`${BASE}${path}`, { ...init, headers: { ...init.headers ?? {}, authorization: `Bearer ${await token()}`, "x-kiwify-account-id": process.env.KIWIFY_ACCOUNT_ID, accept: "application/json", ...init.body ? { "content-type": "application/json" } : {} } });
  if (r.status === 401 && retry) {
    await kvSet("kiwify_token", { token: "", exp: 0 });
    return kfetch(path, init, false);
  }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new HttpError(r.status === 429 ? 429 : 502, `Kiwify ${path}: ${j.message ?? j.error ?? r.status}`);
  return j;
}
var cents = (v2) => {
  if (v2 == null || v2 === "") return null;
  const n = Number(v2);
  if (!Number.isFinite(n)) return null;
  return process.env.KIWIFY_AMOUNT_UNIT === "reais" ? Math.round(n * 100) : Math.round(n);
};
var ts = (v2) => v2 ? new Date(String(v2).replace(" ", "T")).toISOString() : null;
function normalizeSale(s) {
  const id = s?.id ?? s?.order_id;
  if (!id) return null;
  const t = s.tracking ?? s.TrackingParameters ?? {};
  const pay = s.payment ?? {};
  const com = s.Commissions ?? {};
  const net = cents(s.net_amount ?? pay.net_amount ?? com.my_commission);
  const gross = cents(pay.charge_amount ?? com.charge_amount ?? s.charge_amount);
  return {
    order_id: String(id),
    parent_order_id: s.parent_order_id ?? s.parent_order ?? null,
    status: String(s.status ?? s.order_status ?? "desconhecido"),
    product_id: s.product?.id ?? s.Product?.product_id ?? null,
    product_name: s.product?.name ?? s.Product?.product_name ?? null,
    created_at: ts(s.created_at),
    approved_at: ts(s.approved_date),
    refunded_at: ts(s.refunded_at),
    net_cents: net,
    gross_cents: gross,
    fee_cents: gross != null && net != null ? gross - net : null,
    payment_method: s.payment_method ?? null,
    utm_source: t.utm_source ?? null,
    utm_medium: t.utm_medium ?? null,
    utm_campaign: t.utm_campaign ?? null,
    utm_content: t.utm_content ?? null,
    utm_term: t.utm_term ?? null,
    src: t.src ?? null,
    sck: t.sck ?? null
  };
}
function scrub(s) {
  const c = structuredClone(s ?? {});
  delete c.customer;
  delete c.Customer;
  delete c.card_last_digits;
  delete c.card_last4digits;
  if (c.affiliate_commission) delete c.affiliate_commission.email;
  return c;
}
async function upsertOrder(o, source, raw) {
  await db()(
    `insert into orders (order_id, parent_order_id, status, product_id, product_name, created_at, approved_at, refunded_at, net_cents, gross_cents, fee_cents, payment_method, utm_source, utm_medium, utm_campaign, utm_content, utm_term, src, sck, source, raw, updated_at)
    values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21, now())
    on conflict (order_id) do update set parent_order_id = coalesce(excluded.parent_order_id, orders.parent_order_id), status = excluded.status,
      product_id = coalesce(excluded.product_id, orders.product_id), product_name = coalesce(excluded.product_name, orders.product_name),
      created_at = coalesce(orders.created_at, excluded.created_at), approved_at = coalesce(excluded.approved_at, orders.approved_at), refunded_at = coalesce(excluded.refunded_at, orders.refunded_at),
      net_cents = coalesce(excluded.net_cents, orders.net_cents), gross_cents = coalesce(excluded.gross_cents, orders.gross_cents), fee_cents = coalesce(excluded.fee_cents, orders.fee_cents),
      payment_method = coalesce(excluded.payment_method, orders.payment_method), utm_source = coalesce(excluded.utm_source, orders.utm_source), utm_medium = coalesce(excluded.utm_medium, orders.utm_medium),
      utm_campaign = coalesce(excluded.utm_campaign, orders.utm_campaign), utm_content = coalesce(excluded.utm_content, orders.utm_content), utm_term = coalesce(excluded.utm_term, orders.utm_term),
      src = coalesce(excluded.src, orders.src), sck = coalesce(excluded.sck, orders.sck), source = case when excluded.source = 'api' then 'api' else orders.source end, raw = excluded.raw, updated_at = now()`,
    [o.order_id, o.parent_order_id, o.status, o.product_id, o.product_name, o.created_at, o.approved_at, o.refunded_at, o.net_cents, o.gross_cents, o.fee_cents, o.payment_method, o.utm_source, o.utm_medium, o.utm_campaign, o.utm_content, o.utm_term, o.src, o.sck, source, JSON.stringify(scrub(raw))]
  );
  if (o.product_id) await db()("insert into products (id, name) values ($1, $2) on conflict (id) do update set name = coalesce(excluded.name, products.name), updated_at = now()", [o.product_id, o.product_name ?? o.product_id]);
}
var day = (d2) => d2.toISOString().slice(0, 10);
async function syncSales(days = 7) {
  const end = /* @__PURE__ */ new Date();
  const start = new Date(Date.now() - Math.min(days, 90) * 864e5);
  let page = 1, total = 0, pages = 0;
  for (; pages < 50; pages++, page++) {
    const qs = new URLSearchParams({ start_date: day(start), end_date: day(end), page_size: "100", page_number: String(page) });
    const j = await kfetch(`/sales?${qs}`);
    const rows = j.data ?? j.sales ?? j.results ?? [];
    for (const s of rows) {
      const o = normalizeSale(s);
      if (o) {
        await upsertOrder(o, "api", s);
        total++;
      }
    }
    const count = Number(j.pagination?.count ?? 0), size = Number(j.pagination?.page_size ?? 100);
    if (!rows.length || count && page * size >= count) break;
  }
  await kvSet("kiwify_last_sync", { at: (/* @__PURE__ */ new Date()).toISOString(), days, total });
  return { vendas: total, paginas: pages + 1, de: day(start), ate: day(end) };
}
async function verifySignature(raw, signature) {
  const tokenW = await getSecret("KIWIFY_WEBHOOK_TOKEN");
  if (!tokenW || !signature) return false;
  const want = createHmac2("sha1", tokenW).update(raw, "utf8").digest("hex");
  return safeEq(want, signature.toLowerCase());
}
async function handleWebhook(req) {
  const raw = await req.text();
  const sig = new URL(req.url).searchParams.get("signature");
  const ok = await verifySignature(raw, sig);
  let body2 = null;
  try {
    body2 = JSON.parse(raw);
  } catch {
  }
  await db()("insert into order_events (order_id, event_type, status, signature_ok, raw) values ($1,$2,$3,$4,$5)", [body2?.order_id ?? null, body2?.webhook_event_type ?? null, body2?.order_status ?? null, ok, JSON.stringify(scrub(body2))]);
  if (!ok) throw new HttpError(401, "Assinatura inv\xE1lida");
  if (!body2?.order_id) return { recebido: true, ignorado: "sem order_id" };
  if (kiwifyConfigured()) {
    try {
      const s = await kfetch(`/sales/${encodeURIComponent(body2.order_id)}`);
      const o2 = normalizeSale(s);
      if (o2) {
        await upsertOrder(o2, "api", s);
        return { recebido: true, fonte: "api" };
      }
    } catch {
    }
  }
  const o = normalizeSale(body2);
  if (o) await upsertOrder(o, "webhook", body2);
  return { recebido: true, fonte: "webhook" };
}
async function registerWebhook(origin2, author) {
  const url = `${origin2}/api/webhooks/kiwify`;
  const list = await kfetch("/webhooks");
  const items = list.data ?? list.webhooks ?? (Array.isArray(list) ? list : []);
  const body2 = { name: "Matra Digital", url, products: "all", triggers: WEBHOOK_TRIGGERS, token: await getSecret("KIWIFY_WEBHOOK_TOKEN") };
  const existing = items.find((w) => w.url === url);
  const res = existing ? await kfetch(`/webhooks/${existing.id}`, { method: "PUT", body: JSON.stringify(body2) }) : await kfetch("/webhooks", { method: "POST", body: JSON.stringify(body2) });
  await kvSet("kiwify_webhook", { id: res.id ?? existing?.id, url, at: (/* @__PURE__ */ new Date()).toISOString() });
  await audit(author, existing ? "Atualizar webhook Kiwify" : "Registrar webhook Kiwify", url, "", "", WEBHOOK_TRIGGERS.join(","), "Real");
  return { id: res.id ?? existing?.id, url, atualizado: !!existing };
}

// server/meta.ts
var ver = () => process.env.META_API_VERSION || "v26.0";
var metaConfigured = () => !!(process.env.META_ACCESS_TOKEN && process.env.META_AD_ACCOUNT_IDS);
var metaWriteEnabled = () => process.env.META_WRITE_ENABLED === "true";
var accounts = () => (process.env.META_AD_ACCOUNT_IDS ?? "").split(",").map((s) => s.trim()).filter(Boolean).map((a2) => a2.startsWith("act_") ? a2 : `act_${a2}`);
async function graph(path, params = {}, method = "GET") {
  if (!metaConfigured()) throw new HttpError(503, "Meta n\xE3o configurada (META_ACCESS_TOKEN, META_AD_ACCOUNT_IDS)");
  const url = path.startsWith("https://") ? new URL(path) : new URL(`https://graph.facebook.com/${ver()}/${path}`);
  const body2 = new URLSearchParams({ ...params, access_token: process.env.META_ACCESS_TOKEN });
  const r = method === "GET" ? await fetch(path.startsWith("https://") ? url : `${url}?${body2}`) : await fetch(url, { method: "POST", body: body2 });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new HttpError(502, `Meta: ${j.error?.message ?? r.status}`);
  return j;
}
async function* paged(path, params) {
  let j = await graph(path, params);
  for (let i = 0; i < 100; i++) {
    for (const x2 of j.data ?? []) yield x2;
    if (!j.paging?.next) break;
    j = await graph(j.paging.next);
  }
}
var act = (actions, types) => Math.max(0, ...(actions ?? []).filter((a2) => types.includes(a2.action_type)).map((a2) => Math.round(Number(a2.value) || 0)));
var cents2 = (v2) => Math.round((Number(v2) || 0) * 100);
async function syncInsights(days = 7) {
  const until = /* @__PURE__ */ new Date();
  const since = new Date(Date.now() - days * 864e5);
  const tr2 = JSON.stringify({ since: since.toISOString().slice(0, 10), until: until.toISOString().slice(0, 10) });
  let rows = 0;
  for (const acc of accounts()) {
    for await (const x2 of paged(`${acc}/insights`, { level: "ad", time_increment: "1", time_range: tr2, limit: "500", fields: "date_start,account_id,campaign_id,campaign_name,adset_id,adset_name,ad_id,ad_name,spend,impressions,clicks,inline_link_clicks,actions" })) {
      await db()(
        `insert into meta_insights (date, ad_id, account_id, campaign_id, campaign_name, adset_id, adset_name, ad_name, spend_cents, impressions, clicks, link_clicks, landing_views, initiated, pixel_purchases, updated_at)
        values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15, now())
        on conflict (date, ad_id) do update set campaign_id = excluded.campaign_id, campaign_name = excluded.campaign_name, adset_id = excluded.adset_id, adset_name = excluded.adset_name, ad_name = excluded.ad_name,
          spend_cents = excluded.spend_cents, impressions = excluded.impressions, clicks = excluded.clicks, link_clicks = excluded.link_clicks, landing_views = excluded.landing_views, initiated = excluded.initiated, pixel_purchases = excluded.pixel_purchases, updated_at = now()`,
        [
          x2.date_start,
          x2.ad_id,
          x2.account_id,
          x2.campaign_id,
          x2.campaign_name,
          x2.adset_id,
          x2.adset_name,
          x2.ad_name,
          cents2(x2.spend),
          Number(x2.impressions) || 0,
          Number(x2.clicks) || 0,
          Number(x2.inline_link_clicks) || 0,
          act(x2.actions, ["landing_page_view"]),
          act(x2.actions, ["initiate_checkout", "omni_initiated_checkout", "offsite_conversion.fb_pixel_initiate_checkout"]),
          act(x2.actions, ["purchase", "omni_purchase", "offsite_conversion.fb_pixel_purchase"])
        ]
      );
      rows++;
    }
  }
  const objs = await syncObjects();
  await kvSet("meta_last_sync", { at: (/* @__PURE__ */ new Date()).toISOString(), days, rows, objs });
  return { linhas: rows, objetos: objs, contas: accounts().length };
}
async function syncObjects() {
  let n = 0;
  const up = (o, level, acc, parent, campaign) => db()(
    `insert into meta_objects (id, level, account_id, parent_id, campaign_id, name, status, effective_status, daily_budget_cents, lifetime_budget_cents, objective, updated_at)
    values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11, now()) on conflict (id) do update set name = excluded.name, status = excluded.status, effective_status = excluded.effective_status,
    daily_budget_cents = excluded.daily_budget_cents, lifetime_budget_cents = excluded.lifetime_budget_cents, objective = excluded.objective, parent_id = excluded.parent_id, campaign_id = excluded.campaign_id, updated_at = now()`,
    [o.id, level, acc, parent, campaign, o.name, o.status, o.effective_status, o.daily_budget ? Number(o.daily_budget) : null, o.lifetime_budget ? Number(o.lifetime_budget) : null, o.objective ?? null]
  );
  for (const acc of accounts()) {
    for await (const c of paged(`${acc}/campaigns`, { fields: "id,name,status,effective_status,daily_budget,lifetime_budget,objective", limit: "200" })) {
      await up(c, "campaign", acc, null, c.id);
      n++;
    }
    for await (const s of paged(`${acc}/adsets`, { fields: "id,name,campaign_id,status,effective_status,daily_budget,lifetime_budget", limit: "200" })) {
      await up(s, "adset", acc, s.campaign_id, s.campaign_id);
      n++;
    }
    for await (const a2 of paged(`${acc}/ads`, { fields: "id,name,adset_id,campaign_id,status,effective_status", limit: "200" })) {
      await up(a2, "ad", acc, a2.adset_id, a2.campaign_id);
      n++;
    }
  }
  return n;
}
async function executeAction(a2, author) {
  if (!metaWriteEnabled()) return { executada: false, resultado: "Aprovada, mas a execu\xE7\xE3o est\xE1 desativada (META_WRITE_ENABLED n\xE3o \xE9 true). Nenhuma altera\xE7\xE3o foi feita na conta." };
  let params;
  if (a2.kind === "pausar") params = { status: "PAUSED" };
  else if (a2.kind === "ativar") params = { status: "ACTIVE" };
  else if (a2.kind === "verba") {
    const v2 = Number(a2.payload?.daily_budget_cents);
    if (!Number.isInteger(v2) || v2 <= 0) throw new HttpError(400, "Verba inv\xE1lida");
    params = { daily_budget: String(v2) };
  } else throw new HttpError(400, "Tipo de a\xE7\xE3o desconhecido");
  const r = await graph(a2.target_id, params, "POST");
  await audit(author, `Executar ${a2.kind} na Meta`, a2.target_id, "", "", JSON.stringify(params), r.success ? "Real: aplicado na conta" : "Real: resposta sem sucesso");
  return { executada: !!r.success, resultado: r.success ? "Aplicada na conta de an\xFAncios." : "A Meta n\xE3o confirmou a altera\xE7\xE3o." };
}

// src/lib/format.ts
var brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
var dec2 = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
var dec1 = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
var int = new Intl.NumberFormat("pt-BR");
var brlFmt = (cents3) => cents3 == null || !Number.isFinite(cents3) ? "\u2014" : brl.format(cents3 / 100).replace(/ /g, " ");
var ratio = (n, d2) => d2 === 0 ? null : { n, d: d2 };
function addDays(d2, n) {
  const [y2, m, dd] = d2.split("-").map(Number);
  const t = new Date(Date.UTC(y2, m - 1, dd + n));
  return t.toISOString().slice(0, 10);
}
function daysBetween(a2, b2) {
  const ta = Date.UTC(+a2.slice(0, 4), +a2.slice(5, 7) - 1, +a2.slice(8, 10));
  const tb = Date.UTC(+b2.slice(0, 4), +b2.slice(5, 7) - 1, +b2.slice(8, 10));
  return Math.round((tb - ta) / 864e5);
}
function rangeDays(from, to2) {
  const out = [];
  for (let d2 = from; d2 <= to2; d2 = addDays(d2, 1)) out.push(d2);
  return out;
}

// src/data/simulation.ts
var SIM_END = "2026-12-14";
var SIM_START = addDays(SIM_END, -29);
var SIM_PAGES = [
  { id: "sp-run", nome: "Corre Comigo (Sim.)", nicho: "Esportes", followers: 1320, productIds: ["sp-run5k"] },
  { id: "sp-iron", nome: "Iron Di\xE1rio (Sim.)", nicho: "Esportes", followers: 980, productIds: ["sp-iron"] },
  { id: "sp-futsal", nome: "Futsal em 30s (Sim.)", nicho: "Esportes", followers: 1105, productIds: ["sp-futsal"] },
  { id: "sp-fe1", nome: "F\xE9 no Dia (Sim.)", nicho: "Conte\xFAdo crist\xE3o", followers: 640, productIds: ["sp-fe"] },
  { id: "sp-fe2", nome: "Palavra Curta (Sim.)", nicho: "Conte\xFAdo crist\xE3o", followers: 410, productIds: ["sp-fe"] }
];
var SIM_PRODUCTS = [
  { id: "sp-run5k", nome: "Run5K (Sim.)", nicho: "Esportes", subcategoria: "Corrida", operacao: "Esportes \xB7 Corrida", cpaRefCents: 1750, checkout: "ok" },
  { id: "sp-iron", nome: "Iron (Sim.)", nicho: "Esportes", subcategoria: "Muscula\xE7\xE3o", operacao: "Esportes \xB7 Muscula\xE7\xE3o", cpaRefCents: 1800, checkout: "ok" },
  { id: "sp-futsal", nome: "Futsal (Sim.)", nicho: "Esportes", subcategoria: "Futsal", operacao: "Esportes \xB7 Futsal", cpaRefCents: null, checkout: "falha", checkoutNota: "Verifica\xE7\xE3o do link do checkout falhou \xE0s 16:40 (simulado)" },
  { id: "sp-fe", nome: "Devocional A (Sim.)", nicho: "Conte\xFAdo crist\xE3o", subcategoria: "Devocional", operacao: "Crist\xE3o \xB7 Devocional", cpaRefCents: null, checkout: "ok" }
];
var ad = (id, nome, hook) => ({ id, nome, creativeId: "cr-" + id, creativeNome: "Criativo " + nome, hook });
var SIM_CAMPAIGNS = [
  {
    id: "c-a",
    nome: "Run5K | P\xFAblico aberto A",
    productId: "sp-run5k",
    pageId: "sp-run",
    startOffset: 0,
    diaCents: 9e3,
    roas: 2.05,
    limitePerdaCents: 6e4,
    adsets: [{ id: "as-a1", nome: "Aberto BR 18-55", publico: "Aberto", aprendizado: "Conclu\xEDdo", ads: [ad("ad-a1", "A1 \xB7 Andar tamb\xE9m conta", "Voc\xEA n\xE3o precisa correr r\xE1pido para completar 5 km"), ad("ad-a2", "A2 \xB7 Semana 1", "Como \xE9 a semana 1 do plano")] }],
    mudancas: []
  },
  {
    id: "c-b",
    nome: "Run5K | P\xFAblico aberto B",
    productId: "sp-run5k",
    pageId: "sp-run",
    startOffset: 0,
    diaCents: 4500,
    roas: 0.4,
    limitePerdaCents: 3e4,
    adsets: [{ id: "as-b1", nome: "Aberto BR 25-45", publico: "Aberto", aprendizado: "Limitado", ads: [ad("ad-b1", "B1 \xB7 T\xEAnis certo", "O t\xEAnis certo para come\xE7ar"), ad("ad-b2", "B2 \xB7 Prova de 5 km", "Sua primeira prova")] }],
    mudancas: [{ date: addDays(SIM_END, -9), texto: "Troca de criativo B2" }]
  },
  {
    id: "c-c",
    nome: "Iron | P\xFAblico aberto",
    productId: "sp-iron",
    pageId: "sp-iron",
    startOffset: 0,
    diaCents: 7e3,
    roas: 1.45,
    limitePerdaCents: 5e4,
    adsets: [{ id: "as-c1", nome: "Aberto BR 18-45", publico: "Aberto", aprendizado: "Conclu\xEDdo", ads: [ad("ad-c1", "C1 \xB7 Sem improviso", "Chegou na academia e n\xE3o sabe o que treinar?"), ad("ad-c2", "C2 \xB7 Ficha pronta", "Ficha pronta para cada dia")] }],
    mudancas: []
  },
  {
    id: "c-d",
    nome: "Iron | Remarketing",
    productId: "sp-iron",
    pageId: "sp-iron",
    startOffset: 10,
    diaCents: 2500,
    roas: 1.75,
    limitePerdaCents: null,
    adsets: [{ id: "as-d1", nome: "Visitantes 14 dias", publico: "Remarketing", aprendizado: "Em aprendizado", ads: [ad("ad-d1", "D1 \xB7 Prova social sem depoimento", "Ainda pensando na ficha?")] }],
    mudancas: []
  },
  {
    id: "c-e",
    nome: "Futsal | Teste de criativo",
    productId: "sp-futsal",
    pageId: "sp-futsal",
    startOffset: 5,
    diaCents: 5e3,
    roas: 1.08,
    limitePerdaCents: 4e4,
    adsets: [{ id: "as-e1", nome: "Aberto BR 16-50", publico: "Aberto", aprendizado: "Conclu\xEDdo", ads: [ad("ad-e1", "E1 \xB7 Falta acumulada", "Voc\xEA sabe o que \xE9 falta acumulada?"), ad("ad-e2", "E2 \xB7 Rod\xEDzio 3-1", "Seu filho joga e voc\xEA n\xE3o entende o rod\xEDzio?")] }],
    mudancas: [{ date: addDays(SIM_END, -6), texto: "Novo link da p\xE1gina intermedi\xE1ria" }]
  },
  {
    id: "c-f",
    nome: "Devocional A | Teste",
    productId: "sp-fe",
    pageId: "sp-fe1",
    startOffset: 26,
    diaCents: 4e3,
    roas: 0,
    limitePerdaCents: null,
    adsets: [{ id: "as-f1", nome: "Aberto BR 25-60", publico: "Aberto", aprendizado: "Em aprendizado", ads: [ad("ad-f1", "F1 \xB7 Const\xE2ncia", "Voc\xEA come\xE7a planos de leitura e para?")] }],
    mudancas: []
  }
];
var SHARED_BUDGET = { id: "shared-esportes", nome: "Verba compartilhada Esportes (CBO sem divis\xE3o confi\xE1vel)", startOffset: 20, diaCents: 1200 };
var SIM_SYNC = "15/12/2026 06:00 (Simula\xE7\xE3o)";
function mulberry32(a2) {
  return () => {
    a2 |= 0;
    a2 = a2 + 1831565813 | 0;
    let t = Math.imul(a2 ^ a2 >>> 15, 1 | a2);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var cache2 = null;
function simDataset() {
  if (cache2) return cache2;
  const rnd = mulberry32(20261215);
  const spend = [];
  const events = [];
  const days = rangeDays(SIM_START, SIM_END);
  let oc = 1e3;
  const ts2 = (d2, h2) => `${d2}T${String(Math.min(23, Math.max(0, h2))).padStart(2, "0")}:${String(Math.floor(rnd() * 60)).padStart(2, "0")}:00-03:00`;
  const mkOrder = (date, productId, claims, extra = {}) => {
    const id = "SIM-" + oc++;
    const r = rnd();
    const status = r < 0.04 ? "pix_pendente" : r < 0.06 ? "boleto_gerado" : "aprovado";
    const informaLiquido = rnd() < 0.5;
    const bump = rnd() < 0.25;
    const hour = 8 + Math.floor(rnd() * 14);
    const e = {
      eventId: id + "-1",
      orderId: id,
      ts: ts2(date, hour),
      date,
      productId,
      status,
      grossCents: 2990,
      feeCents: 360,
      netCents: informaLiquido ? 2630 : null,
      bumpGrossCents: bump ? 990 : 0,
      bumpFeeCents: bump ? 120 : 0,
      bumpNetCents: bump && informaLiquido ? 870 : bump ? null : 0,
      claims: claims.map((c) => ({ ...c, ts: ts2(date, hour - 1) })),
      repurchase: rnd() < 0.03,
      base: "simulacao",
      ...extra
    };
    events.push(e);
    if (rnd() < 0.04) events.push({ ...e, eventId: id + "-dup" });
    if (status === "aprovado" && rnd() < 0.035) {
      const d2 = addDays(date, 2);
      if (d2 <= SIM_END) events.push({ ...e, eventId: id + "-ref", status: rnd() < 0.7 ? "reembolsado" : "estornado", ts: ts2(d2, 12) });
    }
  };
  days.forEach((date, i) => {
    for (const c of SIM_CAMPAIGNS) {
      if (i < c.startOffset) continue;
      const ads = c.adsets.flatMap((s) => s.ads.map((a2) => ({ s, a: a2 })));
      const daySpend = Math.round(c.diaCents * (0.8 + rnd() * 0.4));
      ads.forEach(({ s, a: a2 }, k) => {
        const share = ads.length === 1 ? 1 : k === 0 ? 0.6 : 0.4;
        const cents3 = Math.round(daySpend * share);
        const imp = Math.round(cents3 * (2.2 + rnd()));
        const clicks = Math.round(imp * 0.013);
        const visits = Math.round(clicks * (a2.id === "ad-e2" && date >= addDays(SIM_END, -6) ? 0.32 : 0.86));
        const initiated = Math.round(visits * 0.14);
        spend.push({ date, campaignId: c.id, adsetId: s.id, adId: a2.id, cents: cents3, impressions: imp, clicks, visits, initiated });
        const boost = c.id === "c-a" ? k === 0 ? 1.25 : 0.62 : 1;
        const exp = cents3 * c.roas * boost * (0.75 + rnd() * 0.5) / 2800;
        let n = Math.floor(exp) + (rnd() < exp % 1 ? 1 : 0);
        while (n-- > 0) {
          const claims = [{ campaignId: c.id, adsetId: s.id, adId: a2.id, creativeId: a2.creativeId, ts: "", source: "utm", productId: c.productId }];
          const other = SIM_CAMPAIGNS.find((o) => o.productId === c.productId && o.id !== c.id && i >= o.startOffset);
          if (other && rnd() < 0.12) claims.unshift({ campaignId: other.id, adsetId: other.adsets[0].id, adId: other.adsets[0].ads[0].id, ts: "", source: "pixel", productId: c.productId });
          if (rnd() < 0.05) claims.push({ campaignId: "c-c", adsetId: "as-c1", adId: "ad-c1", ts: "", source: "pixel", productId: c.productId === "sp-iron" ? "sp-run5k" : "sp-iron" });
          mkOrder(date, c.productId, claims);
        }
      });
    }
    if (i >= SHARED_BUDGET.startOffset) spend.push({ date, campaignId: SHARED_BUDGET.id, adsetId: "shared", adId: "shared", cents: SHARED_BUDGET.diaCents, impressions: 900, clicks: 11, visits: 9, initiated: 1 });
    for (const p of SIM_PAGES) {
      const n = Math.floor(rnd() * (p.followers > 1e3 ? 2.4 : 1.4));
      for (let k = 0; k < n; k++) mkOrder(date, p.productIds[0], [], { organicPageId: p.id, organicVideoId: `vid-${p.id}-${date}` });
    }
    const u = rnd() < 0.55 ? 1 : 0;
    for (let k = 0; k < u; k++) mkOrder(date, SIM_PRODUCTS[Math.floor(rnd() * 3)].id, []);
  });
  cache2 = { spend, events };
  return cache2;
}

// src/data/dataset.ts
var simCache = null;
function simDS() {
  if (!simCache) {
    const d2 = simDataset();
    simCache = { id: "sim", kind: "sim", start: SIM_START, end: SIM_END, spend: d2.spend, events: d2.events, pages: SIM_PAGES, products: SIM_PRODUCTS, campaigns: SIM_CAMPAIGNS, shared: SHARED_BUDGET, syncLabel: SIM_SYNC };
  }
  return simCache;
}
var active = null;
var real = null;
var ds2 = () => active ?? simDS();
var EMPTY_REAL = { id: "real-vazio", kind: "real", start: "2026-01-01", end: "2026-01-01", spend: [], events: [], pages: [], products: [], campaigns: [], shared: null, syncLabel: "" };
function setActive(kind) {
  active = kind === "real" ? real ?? EMPTY_REAL : simDS();
}
function setReal(d2) {
  real = d2;
  if (active?.kind === "real") active = d2 ?? EMPTY_REAL;
}
var ORGANIC_SOURCES = ["ig", "instagram", "tiktok", "tt", "bio", "linkbio", "organico", "org\xE2nico", "organic", "youtube", "yt", "shorts", "reels", "stories", "whatsapp", "wpp", "linktree"];
var ORGANIC_MEDIUM = ["organico", "org\xE2nico", "organic", "social", "bio", "perfil"];
function spDate(iso) {
  if (!iso) return "1970-01-01";
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));
}
function mapStatus(s, pm) {
  const x2 = s.toLowerCase();
  if (["paid", "approved", "authorized", "complete", "completed"].includes(x2)) return "aprovado";
  if (["refunded", "refund_requested", "pending_refund"].includes(x2)) return "reembolsado";
  if (["chargedback", "chargeback"].includes(x2)) return "estornado";
  if (["refused", "canceled", "cancelled"].includes(x2)) return "cancelado";
  return pm === "boleto" ? "boleto_gerado" : "pix_pendente";
}
function buildReal(inp) {
  const ads = /* @__PURE__ */ new Map();
  for (const i of inp.insights) ads.set(i.ad_id, { campaign: i.campaign_id, adset: i.adset_id });
  for (const o of inp.objects) if (o.level === "ad" && o.campaign_id) ads.set(o.id, { campaign: o.campaign_id, adset: o.parent_id ?? "" });
  const campIds = /* @__PURE__ */ new Set([...inp.insights.map((i) => i.campaign_id), ...inp.objects.filter((o) => o.level === "campaign").map((o) => o.id)]);
  const adsets = new Map(inp.objects.filter((o) => o.level === "adset").map((o) => [o.id, o.campaign_id ?? ""]));
  const campByName = /* @__PURE__ */ new Map();
  for (const i of inp.insights) campByName.set(i.campaign_name.toLowerCase(), i.campaign_id);
  for (const o of inp.objects) if (o.level === "campaign") campByName.set(o.name.toLowerCase(), o.id);
  const claimFor = (o, ts2, productId) => {
    for (const v2 of [o.utm_content, o.utm_term]) if (v2 && ads.has(v2)) {
      const a2 = ads.get(v2);
      return { campaignId: a2.campaign, adsetId: a2.adset, adId: v2, ts: ts2, source: "utm", productId };
    }
    if (o.utm_term && adsets.has(o.utm_term)) return { campaignId: adsets.get(o.utm_term), adsetId: o.utm_term, ts: ts2, source: "utm", productId };
    if (o.utm_campaign && campIds.has(o.utm_campaign)) return { campaignId: o.utm_campaign, ts: ts2, source: "utm", productId };
    if (o.utm_campaign && campByName.has(o.utm_campaign.toLowerCase())) return { campaignId: campByName.get(o.utm_campaign.toLowerCase()), ts: ts2, source: "utm", productId };
    return null;
  };
  const byId = new Map(inp.orders.map((o) => [o.order_id, o]));
  const children = /* @__PURE__ */ new Map();
  for (const o of inp.orders) if (o.parent_order_id && byId.has(o.parent_order_id)) {
    const l = children.get(o.parent_order_id) ?? [];
    l.push(o);
    children.set(o.parent_order_id, l);
  }
  const events = [];
  for (const o of inp.orders) {
    if (o.parent_order_id && byId.has(o.parent_order_id)) continue;
    const ts2 = o.approved_at ?? o.created_at ?? (/* @__PURE__ */ new Date(0)).toISOString();
    const productId = o.product_id ?? "sem-produto";
    const kids = (children.get(o.order_id) ?? []).filter((k) => mapStatus(k.status, k.payment_method) === "aprovado");
    const claim = claimFor(o, ts2, productId);
    const src = (o.utm_source ?? "").toLowerCase(), med = (o.utm_medium ?? "").toLowerCase();
    const organic = !claim && (ORGANIC_SOURCES.includes(src) || ORGANIC_MEDIUM.includes(med));
    events.push({
      eventId: o.order_id,
      orderId: o.order_id,
      ts: ts2,
      date: spDate(ts2),
      productId,
      status: mapStatus(o.status, o.payment_method),
      grossCents: o.gross_cents ?? o.net_cents ?? 0,
      feeCents: o.fee_cents ?? 0,
      netCents: o.net_cents,
      bumpGrossCents: kids.reduce((a2, k) => a2 + (k.gross_cents ?? k.net_cents ?? 0), 0),
      bumpFeeCents: kids.reduce((a2, k) => a2 + (k.fee_cents ?? 0), 0),
      bumpNetCents: kids.reduce((a2, k) => a2 + (k.net_cents ?? 0), 0),
      claims: claim ? [claim] : [],
      organicPageId: organic ? `org-${src || med}` : void 0,
      base: "real"
    });
  }
  const spend = inp.insights.map((i) => ({ date: String(i.date).slice(0, 10), campaignId: i.campaign_id, adsetId: i.adset_id, adId: i.ad_id, cents: i.spend_cents, impressions: i.impressions, clicks: i.link_clicks, visits: i.landing_views, initiated: i.initiated }));
  const products = inp.products.map((p) => ({ id: p.id, nome: p.name, nicho: p.niche ?? "Sem nicho", subcategoria: p.subcategory ?? "Sem subcategoria", operacao: [p.niche, p.subcategory].filter(Boolean).join(" \xB7 ") || p.name, cpaRefCents: null, checkout: "ok" }));
  if (events.some((e) => e.productId === "sem-produto")) products.push({ id: "sem-produto", nome: "Sem produto", nicho: "Sem nicho", subcategoria: "\u2014", operacao: "\u2014", cpaRefCents: null, checkout: "ok" });
  const settings = new Map(inp.settings.map((s) => [s.campaign_id, s]));
  const votes = /* @__PURE__ */ new Map();
  for (const e of events) for (const c of e.claims) {
    const m = votes.get(c.campaignId) ?? /* @__PURE__ */ new Map();
    m.set(e.productId, (m.get(e.productId) ?? 0) + 1);
    votes.set(c.campaignId, m);
  }
  const allDates = [...spend.map((s) => s.date), ...events.map((e) => e.date)].filter((d2) => d2 > "2000").sort();
  const yesterday = new Date(Date.parse(inp.today + "T12:00:00Z") - 864e5).toISOString().slice(0, 10);
  const end = yesterday, start = allDates[0] && allDates[0] < end ? allDates[0] : end;
  const campaigns = [...campIds].map((id) => {
    const ins = inp.insights.filter((i) => i.campaign_id === id);
    const obj = inp.objects.find((o) => o.id === id);
    const st = settings.get(id);
    const voted = [...(votes.get(id) ?? /* @__PURE__ */ new Map()).entries()].sort((a2, b2) => b2[1] - a2[1])[0]?.[0];
    const productId = st?.product_id ?? voted ?? "sem-produto";
    const first = ins.map((i) => String(i.date).slice(0, 10)).sort()[0] ?? start;
    const adsetIds = [.../* @__PURE__ */ new Set([...ins.map((i) => i.adset_id), ...inp.objects.filter((o) => o.level === "adset" && o.campaign_id === id).map((o) => o.id)])];
    return {
      id,
      nome: obj?.name ?? ins[0]?.campaign_name ?? id,
      productId,
      pageId: "",
      startOffset: Math.max(0, Math.round((Date.parse(first) - Date.parse(start)) / 864e5)),
      diaCents: obj?.daily_budget_cents ?? 0,
      roas: 0,
      limitePerdaCents: st?.loss_limit_cents ?? null,
      mudancas: [],
      adsets: adsetIds.map((sid) => {
        const o = inp.objects.find((x2) => x2.id === sid);
        const adIds = [.../* @__PURE__ */ new Set([...ins.filter((i) => i.adset_id === sid).map((i) => i.ad_id), ...inp.objects.filter((x2) => x2.level === "ad" && x2.parent_id === sid).map((x2) => x2.id)])];
        return {
          id: sid,
          nome: o?.name ?? ins.find((i) => i.adset_id === sid)?.adset_name ?? sid,
          publico: "\u2014",
          aprendizado: o?.effective_status ?? "\u2014",
          ads: adIds.map((aid) => {
            const ao = inp.objects.find((x2) => x2.id === aid);
            const nm = ao?.name ?? ins.find((i) => i.ad_id === aid)?.ad_name ?? aid;
            return { id: aid, nome: nm, creativeId: "cr-" + aid, creativeNome: nm, hook: nm };
          })
        };
      })
    };
  });
  for (const p of products) {
    const st = inp.settings.find((s) => s.product_id === p.id && s.cpa_ref_cents);
    if (st) p.cpaRefCents = st.cpa_ref_cents;
  }
  const orgPages = [...new Set(events.map((e) => e.organicPageId).filter(Boolean))];
  const pages = orgPages.map((id) => ({ id, nome: "Org\xE2nico: " + id.slice(4), nicho: "\u2014", followers: 0, productIds: [...new Set(events.filter((e) => e.organicPageId === id).map((e) => e.productId))] }));
  return { id: "real-" + inp.lastSync, kind: "real", start, end, spend, events, pages, products, campaigns, shared: null, syncLabel: inp.lastSync };
}
var dsCampaign = (id) => ds2().campaigns.find((c) => c.id === id);
var dsProduct = (id) => ds2().products.find((p) => p.id === id);

// server/data.ts
async function loadRealInput(days = 120) {
  const since = new Date(Date.now() - days * 864e5).toISOString();
  const sinceDate = since.slice(0, 10);
  const [orders, insights, objects, settings, products, k, m] = await Promise.all([
    db()(`select order_id, parent_order_id, status, product_id, product_name, created_at, approved_at, net_cents, gross_cents, fee_cents, payment_method, utm_source, utm_medium, utm_campaign, utm_content, utm_term from orders where coalesce(approved_at, created_at) >= $1`, [since]),
    db()(`select to_char(date, 'YYYY-MM-DD') as date, ad_id, campaign_id, campaign_name, adset_id, adset_name, ad_name, spend_cents, impressions, link_clicks, landing_views, initiated from meta_insights where date >= $1`, [sinceDate]),
    db()("select id, level, parent_id, campaign_id, name, status, effective_status, daily_budget_cents from meta_objects"),
    db()("select campaign_id, product_id, loss_limit_cents, cpa_ref_cents from campaign_settings"),
    db()("select id, name, niche, subcategory from products"),
    kvGet("kiwify_last_sync"),
    kvGet("meta_last_sync")
  ]);
  const iso = (v2) => v2 instanceof Date ? v2.toISOString() : v2 ?? null;
  const last = [k?.at, m?.at].filter(Boolean).sort().pop() ?? "";
  return {
    orders: orders.map((o) => ({ ...o, created_at: iso(o.created_at), approved_at: iso(o.approved_at) })),
    insights,
    objects,
    settings,
    products,
    lastSync: last,
    today: spDate((/* @__PURE__ */ new Date()).toISOString())
  };
}

// server/mcp.ts
import { randomUUID } from "node:crypto";

// src/lib/hermes.ts
var META_NUM = 150;
var BAND_LABEL = {
  na: "N\xE3o aplic\xE1vel",
  perda: "Perda ap\xF3s m\xEDdia",
  apertado: "Apertado",
  promissor: "Promissor",
  bom: "Bom",
  "muito-bom": "Muito bom",
  excelente: "Excelente"
};
function band(R, G) {
  if (G <= 0) return "na";
  const x2 = R * 100;
  if (x2 < G * 100) return "perda";
  if (x2 < G * 120) return "apertado";
  if (x2 < G * 140) return "promissor";
  if (x2 < G * 160) return "bom";
  if (x2 < G * 200) return "muito-bom";
  return "excelente";
}
function metaAtingida(R, G) {
  if (G <= 0) return null;
  return R * 100 >= G * META_NUM;
}
function metrics(G, R, N2, T2 = null) {
  return {
    G,
    R,
    N: N2,
    T: T2,
    roas: ratio(R, G),
    saldoMidia: R - G,
    retornoPct: G > 0 ? 100 * (R - G) / G : null,
    margemPct: R > 0 ? 100 * (R - G) / R : null,
    cpa: N2 > 0 ? G / N2 : null,
    // gasto positivo e zero pedidos => sem valor
    ticket: N2 > 0 ? R / N2 : null,
    cpaMeta: N2 > 0 ? R / N2 / 1.5 : null,
    saldoGlobal: T2 == null ? null : T2 - G,
    faltaMeta: Math.max(0, (3 * G - 2 * R) / 2),
    band: band(R, G),
    meta: metaAtingida(R, G)
  };
}
function compensation(items, gastoSemAlocacao = 0, fmt = (c) => String(c)) {
  const G = items.reduce((a2, i) => a2 + i.G, 0) + gastoSemAlocacao;
  const R = items.reduce((a2, i) => a2 + i.R, 0);
  const ganhadores = items.filter((i) => i.R - i.G > 0).sort((a2, b2) => b2.R - b2.G - (a2.R - a2.G));
  const perdedores = items.filter((i) => i.R - i.G < 0).sort((a2, b2) => a2.R - a2.G - (b2.R - b2.G));
  const positivos = ganhadores.reduce((a2, i) => a2 + (i.R - i.G), 0);
  const perdas = perdedores.reduce((a2, i) => a2 + (i.G - i.R), 0) + gastoSemAlocacao;
  const consumidoPct = positivos > 0 ? 100 * perdas / positivos : null;
  let mensagem;
  if (positivos === 0) mensagem = "Nenhuma campanha gerou saldo positivo ap\xF3s m\xEDdia; percentual de compensa\xE7\xE3o inaplic\xE1vel.";
  else if (perdas === 0) mensagem = `Nenhuma perda no per\xEDodo: ${fmt(positivos)} de saldo positivo preservados.`;
  else if (perdedores.length === 1 && ganhadores.length === 1 && !gastoSemAlocacao)
    mensagem = `A campanha ${perdedores[0].label} consumiu ${fmt(perdas)} dos ${fmt(positivos)} gerados pela campanha ${ganhadores[0].label} ap\xF3s m\xEDdia.`;
  else
    mensagem = `${perdedores.length} ${perdedores.length === 1 ? "campanha com perda consumiu" : "campanhas com perda consumiram"}${gastoSemAlocacao ? " (com verba sem aloca\xE7\xE3o)" : ""} ${fmt(perdas)} dos ${fmt(positivos)} gerados por ${ganhadores.length} ${ganhadores.length === 1 ? "campanha positiva" : "campanhas positivas"} ap\xF3s m\xEDdia.`;
  return { G, R, roas: ratio(R, G), saldo: R - G, positivos, perdas, consumidoPct, ganhadores, perdedores, semAlocacao: gastoSemAlocacao, mensagem };
}
function normalizeOrders(events) {
  const map = /* @__PURE__ */ new Map();
  const seen = /* @__PURE__ */ new Set();
  let dup = 0;
  for (const e of [...events].sort((a2, b2) => a2.ts.localeCompare(b2.ts))) {
    const key = e.orderId + "|" + e.status;
    if (seen.has(key)) {
      dup++;
      continue;
    }
    seen.add(key);
    const prev = map.get(e.orderId);
    map.set(e.orderId, { ...e, events: (prev?.events ?? 0) + 1, date: prev?.date ?? e.date });
  }
  const orders = [...map.values()];
  return {
    orders,
    stats: {
      eventos: events.length,
      duplicados: dup,
      unicos: orders.length,
      aprovados: orders.filter((o) => o.status === "aprovado").length,
      pendentes: orders.filter((o) => o.status === "pix_pendente" || o.status === "boleto_gerado").length,
      devolvidos: orders.filter((o) => o.status === "reembolsado" || o.status === "estornado").length
    }
  };
}
var netMain = (o) => o.netCents != null ? o.netCents : o.grossCents - o.feeCents;
var netBump = (o) => o.bumpNetCents != null ? o.bumpNetCents : o.bumpGrossCents - o.bumpFeeCents;
var netTotal = (o) => o.status === "aprovado" ? netMain(o) + netBump(o) : 0;
function attribute(o) {
  const minTs = addDays(o.ts.slice(0, 10), -7);
  const valid = o.claims.filter((c) => c.productId === o.productId && c.ts <= o.ts && c.ts.slice(0, 10) >= minTs);
  if (valid.length) {
    const last = valid.reduce((a2, b2) => b2.ts > a2.ts ? b2 : a2);
    return { kind: "pago", claim: last, descartadas: o.claims.length - 1 };
  }
  if (o.organicPageId) return { kind: "organico", pageId: o.organicPageId, videoId: o.organicVideoId };
  return { kind: "desconhecida" };
}
function emptyAgg() {
  return { G: 0, R: 0, N: 0, Rentrada: 0, Radicional: 0, recompra: 0, organico: 0, desconhecida: 0, T: 0 };
}
function aggregate(orders, spend, f, groupBy) {
  const total = emptyAgg();
  const groups = /* @__PURE__ */ new Map();
  const g = (k) => {
    if (!groups.has(k)) groups.set(k, emptyAgg());
    return groups.get(k);
  };
  for (const s of spend) {
    if (s.date < f.from || s.date > f.to) continue;
    if (f.campaignIds && !f.campaignIds.has(s.campaignId)) continue;
    total.G += s.cents;
    if (groupBy) g(groupBy({ campaignId: s.campaignId, adsetId: s.adsetId, adId: s.adId, ts: "", source: "utm", productId: "" })).G += s.cents;
  }
  for (const o of orders) {
    if (o.status !== "aprovado" || o.date < f.from || o.date > f.to) continue;
    if (f.productIds && !f.productIds.has(o.productId)) continue;
    const v2 = netTotal(o);
    const a2 = attribute(o);
    if (f.campaignIds && (a2.kind !== "pago" || !f.campaignIds.has(a2.claim.campaignId))) continue;
    total.T += v2;
    if (a2.kind === "pago") {
      if (o.repurchase) {
        total.recompra += v2;
        continue;
      }
      total.R += v2;
      total.N += 1;
      total.Rentrada += netMain(o);
      total.Radicional += netBump(o);
      if (groupBy) {
        const x2 = g(groupBy(a2.claim));
        x2.R += v2;
        x2.N += 1;
        x2.T += v2;
        x2.Rentrada += netMain(o);
        x2.Radicional += netBump(o);
      }
    } else if (a2.kind === "organico") total.organico += v2;
    else total.desconhecida += v2;
  }
  return { total, groups };
}
function fragilidade(vendas, G) {
  if (!vendas.length || G <= 0) return false;
  const R = vendas.reduce((a2, b2) => a2 + b2, 0);
  const max = Math.max(...vendas);
  return metaAtingida(R, G) !== metaAtingida(R - max, G);
}
function windowRange(lastComplete, days) {
  return { from: addDays(lastComplete, -(days - 1)), to: lastComplete };
}
function decisao(m, maduro) {
  if (m.G === 0) return "Sem gasto no per\xEDodo";
  if (!maduro) return "Janela parcial: observar, sem concluir";
  if (m.band === "perda") return "Priorizar revis\xE3o da campanha deficit\xE1ria";
  if (!m.meta) return "Rodar um teste por vez";
  return "Acompanhar consist\xEAncia antes de expandir";
}

// src/lib/analytics.ts
var normCache = /* @__PURE__ */ new Map();
function simOrders() {
  const d2 = ds2();
  if (!normCache.has(d2.id)) normCache.set(d2.id, normalizeOrders(d2.events));
  return normCache.get(d2.id);
}
function productScope(f) {
  let ps2 = ds2().products;
  if (f.nicho) ps2 = ps2.filter((p) => p.nicho === f.nicho);
  if (f.productId) ps2 = ps2.filter((p) => p.id === f.productId);
  if (f.pageId) {
    const pg = ds2().pages.find((p) => p.id === f.pageId);
    if (pg) ps2 = ps2.filter((p) => pg.productIds.includes(p.id));
  }
  return new Set(ps2.map((p) => p.id));
}
function campaignScope(f) {
  const ps2 = productScope(f);
  return new Set(ds2().campaigns.filter((c) => ps2.has(c.productId) && (!f.pageId || c.pageId === f.pageId)).map((c) => c.id));
}
var scopeHasShared = (f) => !!ds2().shared && !f.productId && !f.pageId && (!f.nicho || f.nicho === "Esportes");
function totals(f) {
  const { orders } = simOrders();
  const { spend } = ds2();
  const cs2 = campaignScope(f);
  const ps2 = productScope(f);
  const camp = aggregate(orders, spend, { from: f.from, to: f.to, campaignIds: cs2, productIds: ps2 });
  const all = aggregate(orders, [], { from: f.from, to: f.to, productIds: ps2 });
  const semAlocacao = scopeHasShared(f) ? spend.filter((s) => s.campaignId === ds2().shared?.id && s.date >= f.from && s.date <= f.to).reduce((a2, s) => a2 + s.cents, 0) : 0;
  const G = camp.total.G + semAlocacao;
  const pedidosAprovados = orders.filter((o) => o.status === "aprovado" && o.date >= f.from && o.date <= f.to && ps2.has(o.productId)).length;
  let T2 = all.total.T;
  const organico = all.total.organico, desconhecida = all.total.desconhecida;
  if (f.canal === "pago") T2 = camp.total.R + camp.total.recompra;
  if (f.canal === "organico") T2 = organico;
  if (f.canal === "desconhecida") T2 = desconhecida;
  return { G, R: camp.total.R, N: camp.total.N, T: T2, organico, desconhecida, recompra: all.total.recompra, semAlocacao, pedidosAprovados, m: metrics(G, camp.total.R, camp.total.N, T2) };
}
function campaignRows(f) {
  const { orders } = simOrders();
  const { spend } = ds2();
  const cs2 = campaignScope(f);
  const { groups } = aggregate(orders, spend, { from: f.from, to: f.to, campaignIds: cs2 }, (c) => c.campaignId);
  const life = aggregate(orders, spend, { from: ds2().start, to: ds2().end, campaignIds: cs2 }, (c) => c.campaignId).groups;
  return ds2().campaigns.filter((c) => cs2.has(c.id)).map((c) => {
    const g = groups.get(c.id) ?? { G: 0, R: 0, N: 0, T: 0 };
    const lv = life.get(c.id) ?? { G: 0, R: 0 };
    const inicio = addDays(ds2().start, c.startOffset);
    const diasVeiculacao = spend.filter((s) => s.campaignId === c.id && s.date >= f.from && s.date <= f.to && s.adId === c.adsets[0].ads[0].id).length;
    const maduro = daysBetween(inicio, f.to) + 1 >= 7 && diasVeiculacao >= 3;
    const m = metrics(g.G, g.R, g.N);
    return { id: c.id, nome: c.nome, productId: c.productId, produto: dsProduct(c.productId)?.nome ?? c.productId, pageId: c.pageId, m, maduro, diasVeiculacao, decisao: decisao(m, maduro), limite: c.limitePerdaCents, saldoVida: lv.R - lv.G, inicio };
  });
}
function adRows(campaignId, f) {
  const { orders } = simOrders();
  const { spend } = ds2();
  const { groups } = aggregate(orders, spend, { from: f.from, to: f.to, campaignIds: /* @__PURE__ */ new Set([campaignId]) }, (c2) => c2.adId ?? "");
  const c = dsCampaign(campaignId);
  return c.adsets.flatMap((s) => s.ads.map((a2) => {
    const g = groups.get(a2.id) ?? { G: 0, R: 0, N: 0 };
    const rows = spend.filter((x2) => x2.adId === a2.id && x2.date >= f.from && x2.date <= f.to);
    const fun = rows.reduce((acc, x2) => ({ imp: acc.imp + x2.impressions, clicks: acc.clicks + x2.clicks, visits: acc.visits + x2.visits, initiated: acc.initiated + x2.initiated }), { imp: 0, clicks: 0, visits: 0, initiated: 0 });
    return { adset: s, ad: a2, m: metrics(g.G, g.R, g.N), fun };
  }));
}
function comp(f) {
  const rows = campaignRows(f);
  const t = totals(f);
  return compensation(rows.map((r) => ({ id: r.id, label: r.nome, G: r.m.G, R: r.m.R })), t.semAlocacao, brlFmt);
}
function ordersInScope(f, extra) {
  const { orders } = simOrders();
  const ps2 = productScope(f);
  return orders.filter((o) => o.date >= f.from && o.date <= f.to && ps2.has(o.productId)).map((o) => ({ o, a: attribute(o) })).filter((x2) => !extra?.campaignId || x2.a.kind === "pago" && x2.a.claim.campaignId === extra.campaignId).filter((x2) => !f.canal || f.canal === "todos" || x2.a.kind === f.canal);
}
var B = () => ds2().kind === "real" ? "reais" : "simulacao";
var SEV = { critica: 0, alta: 1, media: 2, info: 3 };
var recCache = /* @__PURE__ */ new Map();
function simRecs() {
  const k = ds2().id;
  if (!recCache.has(k)) recCache.set(k, computeRecs());
  return recCache.get(k);
}
function computeRecs() {
  const recs = [];
  const last = ds2().end;
  const w7 = windowRange(last, 7), w14 = windowRange(last, 14), w3 = windowRange(last, 3);
  const life = { from: ds2().start, to: ds2().end };
  const rows7 = campaignRows(w7);
  const rowsLife = campaignRows(life);
  for (const p of ds2().products) if (p.checkout === "falha") {
    const exp = rows7.filter((r) => r.productId === p.id).reduce((a2, r) => a2 + r.m.G, 0) / 7;
    recs.push({ id: "checkout-" + p.id, severidade: "critica", impactoCents: Math.round(exp), titulo: `Checkout de ${p.nome} indispon\xEDvel`, evidencia: [p.checkoutNota ?? "", `Gasto m\xE9dio di\xE1rio exposto: ${brlFmt(Math.round(exp))}`], acao: "Conferir link e pagamento; pausar an\xFAncios depende de aprova\xE7\xE3o", aprovacao: true, tipo: "Alerta imediato", alvo: { view: "trafego", productId: p.id, from: w3.from, to: w3.to }, base: B() });
  }
  for (const r of rowsLife) {
    const c = dsCampaign(r.id);
    if (r.limite == null && r.m.G > 0) recs.push({ id: "lim-" + r.id, severidade: "media", impactoCents: Math.max(0, -r.saldoVida), titulo: `${r.nome}: limite de perda pendente`, evidencia: [`Gasto desde o in\xEDcio: ${brlFmt(r.m.G)}`, `Saldo da m\xEDdia acumulado: ${brlFmt(r.saldoVida)}`, "Sem teto aprovado n\xE3o h\xE1 como avaliar exposi\xE7\xE3o"], acao: "Definir limite de perda aprovado", aprovacao: true, tipo: "Alerta imediato", alvo: { view: "trafego", campaignId: r.id, from: life.from, to: life.to }, base: B() });
    else if (r.limite != null && -r.saldoVida >= r.limite) recs.push({ id: "lim-" + r.id, severidade: "critica", impactoCents: -r.saldoVida, titulo: `${r.nome}: limite de perda atingido`, evidencia: [`Perda acumulada ${brlFmt(-r.saldoVida)} \u2265 limite aprovado ${brlFmt(r.limite)}`, `ROAS desde o in\xEDcio: ${r.m.roas ? (r.m.roas.n / r.m.roas.d).toFixed(2).replace(".", ",") + "x" : "\u2014"}`], acao: "Revisar a campanha; pausar depende de aprova\xE7\xE3o", aprovacao: true, tipo: "Alerta imediato", alvo: { view: "trafego", campaignId: r.id, from: life.from, to: life.to }, base: B() });
    const prod = dsProduct(c.productId);
    if (r.m.N === 0 && r.m.G > 0) {
      if (prod.cpaRefCents) {
        if (r.m.G >= 3 * prod.cpaRefCents) recs.push({ id: "cpa3-" + r.id, severidade: "alta", impactoCents: r.m.G, titulo: `${r.nome}: sem pedido pago ap\xF3s 3\xD7 o CPA-alvo`, evidencia: [`Gasto ${brlFmt(r.m.G)} \u2265 3 \xD7 ${brlFmt(prod.cpaRefCents)}`], acao: "Conferir entrega, checkout, pagamentos e atraso de atribui\xE7\xE3o (sem pausa autom\xE1tica)", aprovacao: false, tipo: "Alerta preventivo", alvo: { view: "trafego", campaignId: r.id, from: life.from, to: life.to }, base: B() });
      } else recs.push({ id: "cpa3-" + r.id, severidade: "info", impactoCents: r.m.G, titulo: `${r.nome}: sem pedidos e sem CPA de refer\xEAncia`, evidencia: [`Gasto ${brlFmt(r.m.G)}, 0 pedidos confirmados`, "Sem hist\xF3rico compar\xE1vel ou refer\xEAncia aprovada: gatilho de 3\xD7 CPA n\xE3o aplicado"], acao: "Aprovar uma refer\xEAncia de CPA para o produto", aprovacao: true, tipo: "Observa\xE7\xE3o", alvo: { view: "trafego", campaignId: r.id, from: life.from, to: life.to }, base: B() });
    }
  }
  const t3 = totals(w3);
  if (t3.T > 0 && t3.desconhecida / t3.T > 0.08) recs.push({ id: "atrib", severidade: "media", impactoCents: t3.desconhecida, titulo: "Receita sem origem nos \xFAltimos 3 dias", evidencia: [`${brlFmt(t3.desconhecida)} de ${brlFmt(t3.T)} (${(100 * t3.desconhecida / t3.T).toFixed(1).replace(".", ",")}%) sem origem`, "N\xE3o \xE9 rateada entre campanhas"], acao: "Conferir par\xE2metros dos links e eventos do checkout", aprovacao: false, tipo: "Qualidade de dados", alvo: { view: "vendas", from: w3.from, to: w3.to }, base: B() });
  for (const r of rows7) {
    if (!r.maduro || r.m.G === 0) continue;
    if (r.m.band === "perda") recs.push({ id: "roas-" + r.id, severidade: "alta", impactoCents: -r.m.saldoMidia, titulo: `${r.nome}: perda ap\xF3s m\xEDdia em 7 dias`, evidencia: [`Gasto ${brlFmt(r.m.G)}, receita atribu\xEDda ${brlFmt(r.m.R)}, ${r.m.N} pedidos`, `ROAS ${(r.m.roas.n / r.m.roas.d).toFixed(2).replace(".", ",")}x \u2014 faixa Perda`, "Atribui\xE7\xE3o indica cr\xE9dito, n\xE3o causa: verificar sobreposi\xE7\xE3o com outras campanhas do produto"], acao: "Priorizar revis\xE3o: p\xFAblico e criativo, um teste por vez", aprovacao: true, tipo: "Revis\xE3o principal (7 dias)", alvo: { view: "trafego", campaignId: r.id, from: w7.from, to: w7.to }, base: B() });
    else if (!r.m.meta) recs.push({ id: "roas-" + r.id, severidade: "media", impactoCents: Math.round(r.m.faltaMeta), titulo: `${r.nome}: abaixo da meta de 1,50x`, evidencia: [`ROAS ${(r.m.roas.n / r.m.roas.d).toFixed(2).replace(".", ",")}x \u2014 faixa ${r.m.band}`, `Faltam ${brlFmt(Math.round(r.m.faltaMeta))} de receita atribu\xEDda para a meta`], acao: "Rodar um teste por vez (gancho ou oferta)", aprovacao: false, tipo: "Revis\xE3o principal (7 dias)", alvo: { view: "trafego", campaignId: r.id, from: w7.from, to: w7.to }, base: B() });
  }
  const wA = windowRange(addDays(last, -7), 7);
  const rowsA = campaignRows(wA);
  const { orders } = simOrders();
  for (const r of rows7) {
    const a2 = rowsA.find((x2) => x2.id === r.id);
    if (!a2 || !r.m.meta || !a2.m.meta) continue;
    const vendas = orders.filter((o) => o.status === "aprovado" && o.date >= w14.from && o.date <= w14.to).map((o) => ({ o, at: attribute(o) })).filter((x2) => x2.at.kind === "pago" && x2.at.claim.campaignId === r.id && !x2.o.repurchase).map((x2) => netTotal(x2.o));
    const G14 = r.m.G + a2.m.G;
    const fragil = fragilidade(vendas, G14) || vendas.length < 15;
    recs.push({ id: "exp-" + r.id, severidade: "info", impactoCents: r.m.saldoMidia + a2.m.saldoMidia, titulo: fragil ? `${r.nome}: meta em duas semanas, volume fr\xE1gil` : `${r.nome}: candidata \xE0 expans\xE3o`, evidencia: [`Semana anterior ${(a2.m.roas.n / a2.m.roas.d).toFixed(2).replace(".", ",")}x e \xFAltima semana ${(r.m.roas.n / r.m.roas.d).toFixed(2).replace(".", ",")}x`, `${vendas.length} vendas pagas em 14 dias`, fragil ? "Retirar a maior venda ou o baixo volume pode mudar a conclus\xE3o" : "Retirar a maior venda n\xE3o muda o atingimento da meta", "Custos de ferramentas, equipe e impostos ainda n\xE3o rateados"], acao: fragil ? "Acompanhar mais uma semana" : "Propor aumento gradual de verba (aprova\xE7\xE3o)", aprovacao: !fragil, tipo: "Consist\xEAncia (14 dias)", alvo: { view: "trafego", campaignId: r.id, from: w14.from, to: w14.to }, base: B() });
  }
  for (const c of ds2().campaigns) for (const row of adRows(c.id, w3)) {
    const { fun, ad: ad2 } = row;
    if (fun.clicks > 30 && fun.visits / fun.clicks < 0.5) recs.push({ id: "fun-" + ad2.id, severidade: "alta", impactoCents: row.m.G, titulo: `${ad2.nome}: cliques sem visitas v\xE1lidas`, evidencia: [`${fun.clicks} cliques e ${fun.visits} visitas em 3 dias (${Math.round(100 * fun.visits / fun.clicks)}%)`, `Mudan\xE7a registrada: ${c.mudancas.map((m) => m.texto).join("; ") || "\u2014"}`, "Hip\xF3tese: link ou carregamento da p\xE1gina"], acao: "Conferir link e tempo de carregamento", aprovacao: false, tipo: "Gargalo de funil", alvo: { view: "trafego", campaignId: c.id, adId: ad2.id, from: w3.from, to: w3.to }, base: B() });
  }
  const allAds = ds2().campaigns.flatMap((c) => adRows(c.id, w7).map((a2) => ({ ...a2, cid: c.id, cnome: c.nome }))).filter((a2) => a2.m.N >= 3).sort((a2, b2) => b2.m.saldoMidia - a2.m.saldoMidia);
  const ads = allAds;
  if (ads[0] && ads[0].m.meta) recs.push({ id: "var-" + ads[0].ad.id, severidade: "info", impactoCents: ads[0].m.saldoMidia, titulo: `${ads[0].ad.nome}: criativo vencedor (${ads[0].cnome})`, evidencia: [`ROAS ${(ads[0].m.roas.n / ads[0].m.roas.d).toFixed(2).replace(".", ",")}x em 7 dias, ${ads[0].m.N} pedidos`, `Gancho: "${ads[0].ad.hook}"`], acao: "Gerar 3 varia\xE7\xF5es no est\xFAdio", aprovacao: false, tipo: "Aprendizado", alvo: { view: "trafego", campaignId: ads[0].cid, adId: ads[0].ad.id, from: w7.from, to: w7.to }, base: B() });
  return recs.sort((a2, b2) => SEV[a2.severidade] - SEV[b2.severidade] || b2.impactoCents - a2.impactoCents);
}

// server/mcp.ts
var PROTOCOLS = ["2025-06-18", "2025-03-26", "2024-11-05"];
var reais = (c) => c == null ? null : Math.round(c) / 100;
var ratio2 = (r) => r ? Math.round(r.n / r.d * 1e4) / 1e4 : null;
async function realWindow(dias) {
  setReal(buildReal(await loadRealInput(Math.max(30, dias + 7))));
  setActive("real");
  const d2 = ds2();
  return { ...windowRange(d2.end, Math.max(1, Math.min(90, dias))), dsid: d2.id };
}
var TOOLS = [
  {
    name: "resumo_operacao",
    description: "Resumo da Matra Digital em uma janela de dias completos (fuso America/Sao_Paulo): receita l\xEDquida total, gasto efetivo, ROAS l\xEDquido pago, faixa da r\xE9gua v1.0, compensa\xE7\xE3o entre campanhas e receita sem origem. Valores em reais.",
    inputSchema: { type: "object", properties: { dias: { type: "integer", minimum: 1, maximum: 90, default: 7 } } },
    run: async (a2) => {
      const w = await realWindow(a2.dias ?? 7);
      const t = totals(w);
      const c = comp(w);
      return {
        periodo: w,
        ultima_sincronizacao: ds2().syncLabel,
        receita_liquida_total: reais(t.T),
        gasto_efetivo: reais(t.G),
        receita_paga_atribuida: reais(t.R),
        pedidos_pagos_atribuidos: t.N,
        pedidos_aprovados: t.pedidosAprovados,
        roas_liquido_pago: ratio2(t.m.roas),
        faixa: BAND_LABEL[t.m.band],
        meta_1_50_atingida: t.m.meta,
        saldo_global_apos_midia: reais(t.T - t.G),
        receita_organica: reais(t.organico),
        receita_sem_origem: reais(t.desconhecida),
        compensacao: { mensagem: c.mensagem, saldos_positivos: reais(c.positivos), perdas: reais(c.perdas), percentual_consumido: c.consumidoPct },
        aviso: "Saldo ap\xF3s m\xEDdia n\xE3o \xE9 lucro l\xEDquido. Atribui\xE7\xE3o: \xFAltimo clique pago pelas UTMs do checkout (utm_content = ID do an\xFAncio)."
      };
    }
  },
  {
    name: "campanhas",
    description: "M\xE9tricas por campanha na janela: gasto, pedidos, receita atribu\xEDda, CPA, ROAS, saldo, faixa, meta, decis\xE3o sugerida pela r\xE9gua, limite de perda e saldo desde o in\xEDcio.",
    inputSchema: { type: "object", properties: { dias: { type: "integer", minimum: 1, maximum: 90, default: 7 } } },
    run: async (a2) => {
      const w = await realWindow(a2.dias ?? 7);
      return campaignRows(w).map((r) => ({ id: r.id, nome: r.nome, produto: r.produto, gasto: reais(r.m.G), pedidos: r.m.N, receita: reais(r.m.R), cpa: reais(r.m.cpa), roas: ratio2(r.m.roas), saldo: reais(r.m.saldoMidia), faixa: BAND_LABEL[r.m.band], meta: r.m.meta, janela_madura: r.maduro, decisao: r.decisao, limite_perda: r.limite == null ? "pendente" : reais(r.limite), saldo_desde_inicio: reais(r.saldoVida) }));
    }
  },
  {
    name: "anuncios",
    description: "M\xE9tricas e funil por an\xFAncio de uma campanha (cliques no link, visualiza\xE7\xF5es da p\xE1gina, pagamentos iniciados, pedidos).",
    inputSchema: { type: "object", required: ["campanha_id"], properties: { campanha_id: { type: "string" }, dias: { type: "integer", minimum: 1, maximum: 90, default: 7 } } },
    run: async (a2) => {
      const w = await realWindow(a2.dias ?? 7);
      return adRows(String(a2.campanha_id), w).map((x2) => ({ anuncio_id: x2.ad.id, nome: x2.ad.nome, conjunto: x2.adset.nome, gasto: reais(x2.m.G), pedidos: x2.m.N, receita: reais(x2.m.R), roas: ratio2(x2.m.roas), faixa: BAND_LABEL[x2.m.band], cliques: x2.fun.clicks, visitas: x2.fun.visits, pagamentos_iniciados: x2.fun.initiated }));
    }
  },
  {
    name: "pedidos",
    description: "Pedidos do checkout na janela, sem dados pessoais: id, data, produto, status, l\xEDquido e origem atribu\xEDda.",
    inputSchema: { type: "object", properties: { dias: { type: "integer", minimum: 1, maximum: 30, default: 3 }, status: { type: "string", enum: ["aprovado", "pix_pendente", "boleto_gerado", "reembolsado", "estornado", "cancelado"] } } },
    run: async (a2) => {
      const w = await realWindow(a2.dias ?? 3);
      return ordersInScope(w).filter((x2) => !a2.status || x2.o.status === a2.status).slice(0, 300).map((x2) => ({ pedido: x2.o.orderId, data: x2.o.date, produto: ds2().products.find((p) => p.id === x2.o.productId)?.nome ?? x2.o.productId, status: x2.o.status, liquido: reais(netTotal(x2.o)), origem: x2.a.kind, campanha_id: x2.a.kind === "pago" ? x2.a.claim.campaignId : null, anuncio_id: x2.a.kind === "pago" ? x2.a.claim.adId ?? null : null }));
    }
  },
  {
    name: "alertas_da_regua",
    description: "Alertas e recomenda\xE7\xF5es calculados pelo painel com a r\xE9gua v1.0 sobre os dados reais (limite de perda, perda em 7 dias, abaixo da meta, consist\xEAncia em 14 dias, gargalos de funil, criativo vencedor).",
    inputSchema: { type: "object", properties: {} },
    run: async () => {
      await realWindow(7);
      return simRecs().map((r) => ({ id: r.id, severidade: r.severidade, titulo: r.titulo, evidencias: r.evidencia, acao: r.acao, requer_aprovacao: r.aprovacao, impacto_reais: reais(r.impactoCents), campanha_id: r.alvo.campaignId ?? null, anuncio_id: r.alvo.adId ?? null }));
    }
  },
  {
    name: "criativos_vencedores",
    description: "An\xFAncios com melhor saldo ap\xF3s m\xEDdia na janela, para orientar os pr\xF3ximos roteiros (aprendizados para o Claude).",
    inputSchema: { type: "object", properties: { dias: { type: "integer", minimum: 3, maximum: 60, default: 14 }, limite: { type: "integer", minimum: 1, maximum: 20, default: 5 } } },
    run: async (a2) => {
      const w = await realWindow(a2.dias ?? 14);
      return ds2().campaigns.flatMap((c) => adRows(c.id, w).map((x2) => ({ campanha: c.nome, anuncio_id: x2.ad.id, anuncio: x2.ad.nome, pedidos: x2.m.N, roas: ratio2(x2.m.roas), saldo: reais(x2.m.saldoMidia) }))).filter((x2) => x2.pedidos > 0).sort((p, q) => (q.saldo ?? 0) - (p.saldo ?? 0)).slice(0, a2.limite ?? 5);
    }
  },
  {
    name: "registrar_recomendacao",
    description: "Registra uma recomenda\xE7\xE3o do Hermes na fila do painel. N\xE3o executa nada. Use evid\xEAncias com n\xFAmeros e indique se depende de aprova\xE7\xE3o humana.",
    inputSchema: { type: "object", required: ["titulo", "severidade", "evidencias", "acao"], properties: { titulo: { type: "string", maxLength: 200 }, severidade: { type: "string", enum: ["critica", "alta", "media", "info"] }, evidencias: { type: "array", items: { type: "string" }, maxItems: 10 }, acao: { type: "string", maxLength: 500 }, requer_aprovacao: { type: "boolean", default: true }, campanha_id: { type: "string" }, anuncio_id: { type: "string" }, impacto_reais: { type: "number" } } },
    run: async (a2) => {
      const id = "hr-" + randomUUID();
      await db()("insert into hermes_recs (id, severity, title, evidence, action, needs_approval, campaign_id, ad_id, impact_cents) values ($1,$2,$3,$4,$5,$6,$7,$8,$9)", [id, a2.severidade, String(a2.titulo).slice(0, 200), JSON.stringify((a2.evidencias ?? []).map((e) => String(e).slice(0, 400)).slice(0, 10)), String(a2.acao).slice(0, 500), a2.requer_aprovacao !== false, a2.campanha_id ?? null, a2.anuncio_id ?? null, a2.impacto_reais == null ? null : Math.round(Number(a2.impacto_reais) * 100)]);
      await audit("Hermes", "Registrar recomenda\xE7\xE3o", String(a2.titulo).slice(0, 200), "", "", a2.severidade, "Fila do painel");
      return { id, status: "aberta" };
    }
  },
  {
    name: "propor_acao",
    description: "Prop\xF5e pausar, ativar ou alterar a verba di\xE1ria de uma campanha, conjunto ou an\xFAncio. Fica pendente at\xE9 uma pessoa com permiss\xE3o aprovar no painel. Reenvio id\xEAntico n\xE3o duplica.",
    inputSchema: { type: "object", required: ["tipo", "alvo_id", "motivo"], properties: { tipo: { type: "string", enum: ["pausar", "ativar", "verba"] }, alvo_id: { type: "string" }, alvo_nome: { type: "string" }, verba_diaria_reais: { type: "number", minimum: 1 }, motivo: { type: "string", maxLength: 500 } } },
    run: async (a2) => proposeAction({ kind: a2.tipo, target_id: a2.alvo_id, target_name: a2.alvo_nome, daily_budget_cents: a2.verba_diaria_reais ? Math.round(a2.verba_diaria_reais * 100) : void 0, reason: a2.motivo }, "Hermes")
  },
  {
    name: "aprovacoes",
    description: "Situa\xE7\xE3o das a\xE7\xF5es propostas e das recomenda\xE7\xF5es do Hermes (pendentes, aprovadas, rejeitadas, executadas).",
    inputSchema: { type: "object", properties: {} },
    run: async () => ({
      acoes: await db()("select id, kind as tipo, target_id as alvo_id, target_name as alvo, payload, status, reason as motivo, requested_by as pedido_por, approved_by as decidido_por, result as resultado, created_at from actions order by created_at desc limit 50"),
      recomendacoes: await db()("select id, title as titulo, severity as severidade, status, decided_by as decidido_por, decision_note as nota, created_at from hermes_recs order by created_at desc limit 50")
    })
  },
  {
    name: "sincronizar",
    description: "Busca dados novos da Kiwify e do Gerenciador de An\xFAncios (Meta).",
    inputSchema: { type: "object", properties: { dias: { type: "integer", minimum: 1, maximum: 30, default: 3 } } },
    run: async (a2) => syncAll({ kiwify: a2.dias ?? 3, meta: a2.dias ?? 3 })
  }
];
var rpc = (id, result) => ({ jsonrpc: "2.0", id, result });
var rpcErr = (id, code, message) => ({ jsonrpc: "2.0", id, error: { code, message } });
async function one(m) {
  if (!m || m.jsonrpc !== "2.0" || typeof m.method !== "string") return rpcErr(m?.id ?? null, -32600, "Requisi\xE7\xE3o inv\xE1lida");
  const isNote = m.id === void 0;
  switch (m.method) {
    case "initialize": {
      const v2 = PROTOCOLS.includes(m.params?.protocolVersion) ? m.params.protocolVersion : PROTOCOLS[0];
      return rpc(m.id, { protocolVersion: v2, capabilities: { tools: { listChanged: false } }, serverInfo: { name: "matra-digital", version: "1.0.0" }, instructions: "Dados da Matra Digital (Kiwify + Meta). Valores em reais. Voc\xEA pode ler, registrar recomenda\xE7\xF5es e propor a\xE7\xF5es; qualquer altera\xE7\xE3o na conta de an\xFAncios exige aprova\xE7\xE3o humana no painel." });
    }
    case "ping":
      return rpc(m.id, {});
    case "tools/list":
      return rpc(m.id, { tools: TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) });
    case "tools/call": {
      const t = TOOLS.find((x2) => x2.name === m.params?.name);
      if (!t) return rpcErr(m.id, -32602, `Ferramenta desconhecida: ${m.params?.name}`);
      try {
        const out = await t.run(m.params?.arguments ?? {});
        return rpc(m.id, { content: [{ type: "text", text: JSON.stringify(out, null, 1) }], structuredContent: Array.isArray(out) ? { itens: out } : out, isError: false });
      } catch (e) {
        return rpc(m.id, { content: [{ type: "text", text: `Erro: ${e.message}` }], isError: true });
      }
    }
    default:
      return isNote ? null : rpcErr(m.id, -32601, `M\xE9todo n\xE3o suportado: ${m.method}`);
  }
}
async function handleMcp(req) {
  if (!await bearerOk(req, "HERMES_MCP_TOKEN")) throw new HttpError(401, "Token do Hermes inv\xE1lido");
  let msg;
  try {
    msg = await req.json();
  } catch {
    return Response.json(rpcErr(null, -32700, "JSON inv\xE1lido"), { status: 400 });
  }
  const batch = Array.isArray(msg);
  const out = (await Promise.all((batch ? msg : [msg]).map(one))).filter(Boolean);
  if (!out.length) return new Response(null, { status: 202 });
  return Response.json(batch ? out : out[0], { headers: { "cache-control": "no-store" } });
}

// server/router.ts
var json = (body2, status = 200, headers = {}) => new Response(JSON.stringify(body2), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } });
async function body(req) {
  try {
    return await req.json();
  } catch {
    throw new HttpError(400, "JSON inv\xE1lido");
  }
}
var str = (v2, max = 200) => typeof v2 === "string" ? v2.trim().slice(0, max) : "";
var origin = (req) => {
  const u = new URL(req.url);
  return `${req.headers.get("x-forwarded-proto") ?? u.protocol.replace(":", "")}://${req.headers.get("x-forwarded-host") ?? u.host}`;
};
async function syncAll(days = {}) {
  const out = {};
  if (kiwifyConfigured()) {
    try {
      out.kiwify = await runSync("kiwify", () => syncSales(days.kiwify ?? 7));
    } catch (e) {
      out.kiwify = { erro: e.message };
    }
  } else out.kiwify = { erro: "n\xE3o configurada" };
  if (metaConfigured()) {
    try {
      out.meta = await runSync("meta", () => syncInsights(days.meta ?? 7));
    } catch (e) {
      out.meta = { erro: e.message };
    }
  } else out.meta = { erro: "n\xE3o configurada" };
  return out;
}
var routes = {
  "GET auth/me": async (req) => {
    const u = await currentUser(req);
    if (u) return json({ user: u });
    const [{ n }] = await db()("select count(*)::int as n from users");
    return json({ erro: "Fa\xE7a login", needsSetup: n === 0 }, 401);
  },
  "POST auth/setup": async (req) => {
    const b2 = await body(req);
    const [{ n }] = await db()("select count(*)::int as n from users");
    if (n > 0) throw new HttpError(409, "O primeiro acesso j\xE1 foi feito");
    const code = process.env.SETUP_CODE;
    if (!code || !safeEq(code, str(b2.code, 200))) throw new HttpError(403, "C\xF3digo de primeiro acesso inv\xE1lido");
    const email = str(b2.email).toLowerCase(), name = str(b2.name, 80), pw = String(b2.password ?? "");
    if (!/^[^@\s]+@[^@\s]+$/.test(email) || name.length < 2 || pw.length < 10) throw new HttpError(400, "Informe nome, e-mail v\xE1lido e senha com pelo menos 10 caracteres");
    const id = "u-" + randomUUID2();
    await db()("insert into users (id, email, name, role, pass_hash) values ($1,$2,$3,$4,$5)", [id, email, name, "admin", hashPassword(pw)]);
    await audit(name, "Primeiro acesso", email, "", "", "admin", "Real");
    return json({ user: { id, email, name, role: "admin" } }, 200, { "set-cookie": await sessionCookie(id) });
  },
  "POST auth/login": async (req) => {
    const b2 = await body(req);
    const r = await db()("select id, email, name, role, pass_hash from users where email = $1", [str(b2.email).toLowerCase()]);
    const u = r[0];
    if (!u || !checkPassword(String(b2.password ?? ""), u.pass_hash)) {
      await new Promise((res) => setTimeout(res, 600));
      throw new HttpError(401, "E-mail ou senha incorretos");
    }
    await db()("update users set last_login = now() where id = $1", [u.id]);
    return json({ user: { id: u.id, email: u.email, name: u.name, role: u.role } }, 200, { "set-cookie": await sessionCookie(u.id) });
  },
  "POST auth/logout": async () => json({ ok: true }, 200, { "set-cookie": clearCookie() }),
  "GET users": async (req) => {
    await requireUser(req);
    return json({ users: await db()("select id, email, name, role, last_login from users order by created_at") });
  },
  "POST users": async (req) => {
    const me = await requireUser(req, "configurar");
    const b2 = await body(req);
    const email = str(b2.email).toLowerCase(), name = str(b2.name, 80), role = ["admin", "trafego", "conteudo"].includes(b2.role) ? b2.role : "conteudo", pw = String(b2.password ?? "");
    if (!/^[^@\s]+@[^@\s]+$/.test(email) || name.length < 2 || pw.length < 10) throw new HttpError(400, "Nome, e-mail e senha inicial (m\xEDn. 10 caracteres)");
    const id = "u-" + randomUUID2();
    await db()("insert into users (id, email, name, role, pass_hash) values ($1,$2,$3,$4,$5)", [id, email, name, role, hashPassword(pw)]).catch(() => {
      throw new HttpError(409, "E-mail j\xE1 cadastrado");
    });
    await audit(me.name, "Adicionar pessoa", email, "", "", role, "Real");
    return json({ id });
  },
  "PATCH users": async (req) => {
    const me = await requireUser(req);
    const b2 = await body(req);
    if (b2.password) {
      if (b2.id !== me.id && !can(me, "configurar")) throw new HttpError(403, "Sem permiss\xE3o");
      if (String(b2.password).length < 10) throw new HttpError(400, "Senha com pelo menos 10 caracteres");
      await db()("update users set pass_hash = $2 where id = $1", [b2.id, hashPassword(String(b2.password))]);
      await audit(me.name, "Trocar senha", b2.id, "", "", "", "Real");
    }
    if (b2.role) {
      if (!can(me, "configurar")) throw new HttpError(403, "Sem permiss\xE3o");
      if (b2.id === me.id && b2.role !== "admin") throw new HttpError(400, "Voc\xEA n\xE3o pode remover seu pr\xF3prio papel de administra\xE7\xE3o");
      const [prev] = await db()("select role from users where id = $1", [b2.id]);
      await db()("update users set role = $2 where id = $1", [b2.id, b2.role]);
      await audit(me.name, "Alterar papel", b2.id, "", prev?.role ?? "", b2.role, "Real");
    }
    return json({ ok: true });
  },
  "GET state": async (req) => {
    await requireUser(req);
    const r = await db()("select doc, version, updated_at, updated_by from app_state where id = 1");
    return json(r[0] ?? { doc: null, version: 0 });
  },
  "PUT state": async (req) => {
    const me = await requireUser(req);
    const b2 = await body(req);
    if (!b2.doc || typeof b2.version !== "number") throw new HttpError(400, "doc e version obrigat\xF3rios");
    const raw = JSON.stringify(b2.doc);
    if (raw.length > 4e6) throw new HttpError(413, "Estado grande demais");
    if (b2.version === 0) {
      const r2 = await db()("insert into app_state (id, doc, version, updated_by) values (1, $1, 1, $2) on conflict (id) do nothing returning version", [raw, me.name]);
      if (!r2.length) throw new HttpError(409, "Estado j\xE1 existe");
      return json({ version: 1 });
    }
    const r = await db()("update app_state set doc = $1, version = version + 1, updated_at = now(), updated_by = $3 where id = 1 and version = $2 returning version", [raw, b2.version, me.name]);
    if (!r.length) throw new HttpError(409, "Vers\xE3o desatualizada");
    return json({ version: r[0].version });
  },
  "GET data": async (req) => {
    await requireUser(req);
    return json(await loadRealInput(120));
  },
  "POST sync": async (req) => {
    const me = await requireUser(req);
    const b2 = await body(req).catch(() => ({}));
    const out = await syncAll({ kiwify: Math.min(90, Number(b2.dias) || 7), meta: Math.min(90, Number(b2.dias) || 7) });
    await audit(me.name, "Sincronizar", "Kiwify e Meta", "", "", JSON.stringify(out).slice(0, 300), "Real");
    return json(out);
  },
  "GET cron": async (req) => {
    if (!await bearerOk(req, "CRON_SECRET")) throw new HttpError(401, "N\xE3o autorizado");
    return json(await syncAll({ kiwify: 3, meta: 3 }));
  },
  "POST webhooks/kiwify": async (req) => json(await handleWebhook(req)),
  "GET integrations/status": async (req) => {
    await requireUser(req);
    const [kLast, mLast, wh] = await Promise.all([kvGet("kiwify_last_sync"), kvGet("meta_last_sync"), kvGet("kiwify_webhook")]);
    const [counts] = await db()(`select (select count(*)::int from orders) as pedidos, (select count(*)::int from meta_insights) as insights, (select count(*)::int from order_events where received_at > now() - interval '7 days') as eventos7d, (select count(*)::int from order_events where signature_ok = false and received_at > now() - interval '7 days') as rejeitados7d`);
    const sample = await db()("select order_id, status, net_cents, gross_cents, product_name, created_at from orders order by created_at desc nulls last limit 3");
    const runs = await db()("select source, started_at, finished_at, ok, detail from sync_runs order by id desc limit 8");
    const o = origin(req);
    return json({
      kiwify: { configurada: kiwifyConfigured(), webhookToken: true, webhook: wh, ultima: kLast, unidade: process.env.KIWIFY_AMOUNT_UNIT === "reais" ? "reais" : "centavos", webhookUrl: `${o}/api/webhooks/kiwify` },
      meta: { configurada: metaConfigured(), escrita: metaWriteEnabled(), ultima: mLast, versao: process.env.META_API_VERSION || "v26.0", contas: (process.env.META_AD_ACCOUNT_IDS ?? "").split(",").filter(Boolean).length },
      hermes: { configurado: true, url: `${o}/api/mcp`, tokenNaVercel: secretFromEnv("HERMES_MCP_TOKEN") },
      cron: !!process.env.CRON_SECRET,
      contagens: counts,
      amostra: sample,
      execucoes: runs
    });
  },
  "POST integrations/hermes-token": async (req) => {
    const me = await requireUser(req, "configurar");
    const b2 = await body(req).catch(() => ({}));
    const token2 = b2.rotate ? await rotateSecret("HERMES_MCP_TOKEN") : await getSecret("HERMES_MCP_TOKEN");
    await audit(me.name, b2.rotate ? "Gerar novo token do Hermes" : "Ver token do Hermes", "MCP", "", "", "", "Real");
    return json({ token: token2 });
  },
  "POST integrations/kiwify/webhook": async (req) => {
    const me = await requireUser(req, "configurar");
    return json(await registerWebhook(origin(req), me.name));
  },
  "PUT campaign-settings": async (req) => {
    const me = await requireUser(req, "propor-midia");
    const b2 = await body(req);
    const cid = str(b2.campaign_id, 64);
    if (!cid) throw new HttpError(400, "campaign_id obrigat\xF3rio");
    const n = (v2) => v2 === null || v2 === "" || v2 === void 0 ? null : Math.max(0, Math.round(Number(v2)));
    await db()(`insert into campaign_settings (campaign_id, product_id, loss_limit_cents, cpa_ref_cents, updated_by) values ($1,$2,$3,$4,$5)
      on conflict (campaign_id) do update set product_id = excluded.product_id, loss_limit_cents = excluded.loss_limit_cents, cpa_ref_cents = excluded.cpa_ref_cents, updated_by = excluded.updated_by, updated_at = now()`, [cid, str(b2.product_id, 64) || null, n(b2.loss_limit_cents), n(b2.cpa_ref_cents), me.name]);
    await audit(me.name, "Configurar campanha", cid, "", "", JSON.stringify(b2).slice(0, 300), "Real");
    return json({ ok: true });
  },
  "PUT products": async (req) => {
    const me = await requireUser(req, "configurar");
    const b2 = await body(req);
    await db()("update products set niche = $2, subcategory = $3, updated_at = now() where id = $1", [str(b2.id, 64), str(b2.niche, 80) || null, str(b2.subcategory, 80) || null]);
    await audit(me.name, "Classificar produto", str(b2.id, 64), "", "", `${b2.niche}/${b2.subcategory}`, "Real");
    return json({ ok: true });
  },
  "POST actions": async (req) => {
    const me = await requireUser(req, "propor-midia");
    return json(await proposeAction(await body(req), me.name));
  },
  "POST actions/decide": async (req) => {
    const me = await requireUser(req, "aprovar-midia");
    const b2 = await body(req);
    const [a2] = await db()("select * from actions where id = $1", [str(b2.id, 64)]);
    if (!a2) throw new HttpError(404, "A\xE7\xE3o n\xE3o encontrada");
    if (a2.status !== "proposta") throw new HttpError(409, `A\xE7\xE3o j\xE1 est\xE1 ${a2.status}`);
    if (b2.decision === "rejeitar") {
      await db()("update actions set status = 'rejeitada', approved_by = $2, result = $3, updated_at = now() where id = $1", [a2.id, me.name, str(b2.note, 500)]);
      await audit(me.name, "Rejeitar a\xE7\xE3o", a2.target_name ?? a2.target_id, str(b2.note, 500), "proposta", "rejeitada", "Nenhum");
      return json({ status: "rejeitada" });
    }
    const lock = await db()("update actions set status = 'executando', approved_by = $2, updated_at = now() where id = $1 and status = 'proposta' returning id", [a2.id, me.name]);
    if (!lock.length) throw new HttpError(409, "A\xE7\xE3o j\xE1 em processamento");
    try {
      const r = await executeAction(a2, me.name);
      const st = r.executada ? "executada" : "aprovada";
      await db()("update actions set status = $2, result = $3, updated_at = now() where id = $1", [a2.id, st, r.resultado]);
      await audit(me.name, "Aprovar a\xE7\xE3o", a2.target_name ?? a2.target_id, str(b2.note, 500), "proposta", st, r.resultado);
      return json({ status: st, resultado: r.resultado });
    } catch (e) {
      await db()("update actions set status = 'falhou', result = $2, updated_at = now() where id = $1", [a2.id, String(e.message).slice(0, 500)]);
      throw e;
    }
  },
  "POST hermes-recs/decide": async (req) => {
    const me = await requireUser(req, "aprovar-midia");
    const b2 = await body(req);
    const st = ["aprovada", "rejeitada", "adiada"].includes(b2.status) ? b2.status : null;
    if (!st) throw new HttpError(400, "status inv\xE1lido");
    await db()("update hermes_recs set status = $2, decided_by = $3, decided_at = now(), decision_note = $4 where id = $1", [str(b2.id, 64), st, me.name, str(b2.note, 500)]);
    await audit(me.name, `Recomenda\xE7\xE3o do Hermes ${st}`, str(b2.id, 64), str(b2.note, 500), "aberta", st, "Registro");
    return json({ ok: true });
  },
  "GET hermes-feed": async (req) => {
    await requireUser(req);
    return json({ recs: await db()("select * from hermes_recs order by created_at desc limit 100"), actions: await db()("select * from actions order by created_at desc limit 100") });
  },
  "GET audit": async (req) => {
    await requireUser(req);
    return json({ audit: await db()("select * from audit order by id desc limit 300") });
  },
  "POST mcp": async (req) => handleMcp(req),
  "GET mcp": async () => new Response(null, { status: 405, headers: { allow: "POST" } }),
  "DELETE mcp": async () => new Response(null, { status: 405, headers: { allow: "POST" } })
};
async function proposeAction(b2, author) {
  const kind = ["pausar", "ativar", "verba"].includes(b2.kind) ? b2.kind : null;
  const target = str(b2.target_id, 64);
  if (!kind || !target) throw new HttpError(400, "kind (pausar|ativar|verba) e target_id obrigat\xF3rios");
  const payload = kind === "verba" ? { daily_budget_cents: Math.round(Number(b2.daily_budget_cents)) } : {};
  if (kind === "verba" && !(payload.daily_budget_cents > 0)) throw new HttpError(400, "daily_budget_cents inv\xE1lido");
  const key = `${kind}:${target}:${payload.daily_budget_cents ?? ""}`;
  const open = await db()("select id, status from actions where key = $1", [key]);
  if (open[0] && ["proposta", "executando"].includes(open[0].status)) return { id: open[0].id, duplicado: true, status: open[0].status };
  const id = "act-" + randomUUID2();
  const k = open[0] ? `${key}#${Date.now()}` : key;
  await db()("insert into actions (id, key, kind, target_id, target_name, payload, reason, requested_by) values ($1,$2,$3,$4,$5,$6,$7,$8)", [id, k, kind, target, str(b2.target_name, 200) || target, JSON.stringify(payload), str(b2.reason, 500), author]);
  await audit(author, `Propor ${kind}`, str(b2.target_name, 200) || target, str(b2.reason, 500), "", JSON.stringify(payload), "Aguardando aprova\xE7\xE3o");
  return { id, duplicado: false, status: "proposta" };
}
async function handle(req) {
  const url = new URL(req.url);
  const route = (url.searchParams.get("route") ?? url.pathname.replace(/^\/api\/?/, "")).replace(/\/+$/, "");
  const h2 = routes[`${req.method} ${route}`];
  if (!h2) return json({ erro: "Rota n\xE3o encontrada" }, 404);
  try {
    await ensureSchema();
    return await h2(req, url);
  } catch (e) {
    const status = e instanceof HttpError ? e.status : 500;
    if (status >= 500) console.error("[api]", route, e);
    return json({ erro: status >= 500 && !(e instanceof HttpError) ? "Erro interno" : e.message }, status);
  }
}

// server/entry.ts
var entry_default = { fetch: handle };
export {
  entry_default as default
};
/*! Bundled license information:

@neondatabase/serverless/index.mjs:
  (*! Bundled license information:
  
  ieee754/index.js:
    (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)
  
  buffer/index.js:
    (*!
     * The buffer module from node.js, for the browser.
     *
     * @author   Feross Aboukhadijeh <https://feross.org>
     * @license  MIT
     *)
  *)
*/
