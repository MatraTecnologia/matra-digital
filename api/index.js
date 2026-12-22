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
    var s, o, u = i * 8 - n - 1, c = (1 << u) - 1, l = c >> 1, f = -7, m = t ? i - 1 : 0, g2 = t ? -1 : 1, w = r[e + m];
    for (m += g2, s = w & (1 << -f) - 1, w >>= -f, f += u; f > 0; s = s * 256 + r[e + m], m += g2, f -= 8) ;
    for (o = s & (1 << -f) - 1, s >>= -f, f += n; f > 0; o = o * 256 + r[e + m], m += g2, f -= 8) ;
    if (s === 0) s = 1 - l;
    else {
      if (s === c) return o ? NaN : (w ? -1 : 1) * (1 / 0);
      o = o + Math.pow(2, n), s = s - l;
    }
    return (w ? -1 : 1) * o * Math.pow(2, s - n);
  };
  Nt.write = function(r, e, t, n, i, s) {
    var o, u, c, l = s * 8 - i - 1, f = (1 << l) - 1, m = f >> 1, g2 = i === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, w = n ? 0 : s - 1, S = n ? 1 : -1, k = e < 0 || e === 0 && 1 / e < 0 ? 1 : 0;
    for (e = Math.abs(e), isNaN(e) || e === 1 / 0 ? (u = isNaN(e) ? 1 : 0, o = f) : (o = Math.floor(Math.log(e) / Math.LN2), e * (c = Math.pow(2, -o)) < 1 && (o--, c *= 2), o + m >= 1 ? e += g2 / c : e += g2 * Math.pow(2, 1 - m), e * c >= 2 && (o++, c /= 2), o + m >= f ? (u = 0, o = f) : o + m >= 1 ? (u = (e * c - 1) * Math.pow(2, i), o = o + m) : (u = e * Math.pow(2, m - 1) * Math.pow(2, i), o = 0)); i >= 8; r[t + w] = u & 255, w += S, u /= 256, i -= 8) ;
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
    var m, g2 = Ha(e);
    return g2 != null ? (m = new Date(Date.UTC(i, s, o, u, c, l, f)), nr(i) && m.setUTCFullYear(i), g2 !== 0 && m.setTime(m.getTime() - g2)) : (m = new Date(i, s, o, u, c, l, f), nr(i) && m.setFullYear(i)), m;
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
    var g2 = (e + t) % 8;
    return g2 > 0 && (l = i(l, o(r[f]) >> 8 - g2, g2)), l;
  }, "parseBits"), Ji = a(function(r, e, t) {
    var n = Math.pow(2, t - 1) - 1, i = B2(r, 1), s = B2(r, t, 1);
    if (s === 0) return 0;
    var o = 1, u = a(function(l, f, m) {
      l === 0 && (l = 1);
      for (var g2 = 1; g2 <= m; g2++) o /= 2, (f & 1 << m - g2) > 0 && (l += o);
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
        var m = [], g2;
        if (l.length > 1) {
          var w = l.shift();
          for (g2 = 0; g2 < w; g2++) m[g2] = c(l, f);
          l.unshift(w);
        } else for (g2 = 0; g2 < l[0]; g2++) m[g2] = u(f);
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
  ], g2 = a((I, C) => I >>> C | I << 32 - C, "rrot"), w = new Uint32Array(64), S = new Uint8Array(64), k = a(() => {
    for (let R = 0, $ = 0; R < 16; R++, $ += 4) w[R] = S[$] << 24 | S[$ + 1] << 16 | S[$ + 2] << 8 | S[$ + 3];
    for (let R = 16; R < 64; R++) {
      let $ = g2(w[R - 15], 7) ^ g2(w[R - 15], 18) ^ w[R - 15] >>> 3, Ee = g2(
        w[R - 2],
        17
      ) ^ g2(w[R - 2], 19) ^ w[R - 2] >>> 10;
      w[R] = w[R - 16] + $ + w[R - 7] + Ee | 0;
    }
    let I = e, C = t, re = n, ne = i, j = s, oe = o, ae = u, me = c;
    for (let R = 0; R < 64; R++) {
      let $ = g2(j, 6) ^ g2(j, 11) ^ g2(j, 25), Ee = j & oe ^ ~j & ae, ue = me + $ + Ee + m[R] + w[R] | 0, Te = g2(I, 2) ^ g2(
        I,
        13
      ) ^ g2(I, 22), ce = I & C ^ I & re ^ C & re, G = Te + ce | 0;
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
    ), c = "n=*,r=" + r.clientNonce, l = "r=" + n.nonce + ",s=" + n.salt + ",i=" + n.iteration, f = "c=biws,r=" + n.nonce, m = c + "," + l + "," + f, g2 = Oe(u, m), w = ws(o, g2), S = w.toString("base64"), k = Oe(s, "Server Key"), Q = Oe(k, m);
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
      function(f, m, g2) {
        var w = r.substring(m, g2);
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
  ), { username: i, password: s, host: o, hostname: u, port: c, pathname: l, search: f, searchParams: m, hash: g2 } = new URL(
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
    hash: g2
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
        i.callback = (m, g2) => m ? f(m) : l(g2);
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
  ), c = new Uint32Array(o.buffer, o.byteOffset, i), l = e === "upper" ? yt : He, f = 0, m = 0, g2;
  if (ui)
    for (; f < s; ) g2 = u[f++], c[m++] = l[g2 >>> 8 & 255] << 16 | l[g2 & 255], c[m++] = l[g2 >>> 24] << 16 | l[g2 >>> 16 & 255];
  else for (; f < s; )
    g2 = u[f++], c[m++] = l[g2 >>> 24] << 16 | l[g2 >>> 16 & 255], c[m++] = l[g2 >>> 8 & 255] << 16 | l[g2 & 255];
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
  function f(g2, ...w) {
    if (!(Array.isArray(g2) && Array.isArray(g2.raw) && Array.isArray(w))) throw new Error('This function can now be called only as a tagged-template function: sql`SELECT ${value}`, not sql("SELECT $1", [value], options). For a conventional function call with value placeholders ($1, $2, etc.), use sql.query("SELECT $1", [value], options).');
    return new xe(m, new je(g2, w));
  }
  a(f, "templateFn"), f.query = (g2, w, S) => new xe(
    m,
    { query: g2, params: w ?? [] },
    S
  ), f.unsafe = (g2) => new $e(g2), f.transaction = async (g2, w) => {
    if (typeof g2 == "function" && (g2 = g2(f)), !Array.isArray(g2)) throw new Error(cs);
    g2.forEach((Q) => {
      if (!(Q instanceof xe)) throw new Error(cs);
    });
    let S = g2.map((Q) => Q.queryData), k = g2.map((Q) => Q.opts ?? {});
    return m(S, k, w);
  };
  async function m(g2, w, S) {
    let {
      fetchEndpoint: k,
      fetchFunction: Q
    } = de, he = Array.isArray(g2) ? { queries: g2.map((G) => fs(G)) } : fs(g2), I = i ?? {}, C = t ?? false, re = n ?? false, ne = s, j = o, oe = u;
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
    Te && (ue.Authorization = `Bearer ${Te}`), Array.isArray(g2) && (ne !== void 0 && (ue["Neon-Batch-Isolation-Level"] = ne), j !== void 0 && (ue["Neon-Batch-Read-Only"] = String(j)), oe !== void 0 && (ue["Neon-Batch-Deferrable"] = String(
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
      if (Array.isArray(g2)) {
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
      let f = this.password, m = Promise.resolve(typeof f == "function" ? f() : f), g2 = this.ssl ? "sslconnect" : "connect";
      l.on(g2, () => {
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
    let m = parseInt(f, 10), g2 = d.from(l, "base64"), w = new TextEncoder(), S = w.encode(s), k = await n.importKey("raw", S, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), Q = new Uint8Array(await n.sign("HMAC", k, d.concat([g2, d.from([0, 0, 0, 1])]))), he = Q;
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
  `alter table orders add column if not exists buyer_city text`,
  `alter table orders add column if not exists buyer_state text`,
  `alter table orders add column if not exists buyer_country text`,
  `create table if not exists order_events (id bigserial primary key, order_id text, event_type text, status text, signature_ok boolean not null, received_at timestamptz not null default now(), raw jsonb)`,
  `create table if not exists meta_insights (date date not null, ad_id text not null, account_id text, campaign_id text, campaign_name text, adset_id text, adset_name text, ad_name text, spend_cents int not null default 0, impressions int not null default 0, clicks int not null default 0, link_clicks int not null default 0, landing_views int not null default 0, initiated int not null default 0, pixel_purchases int not null default 0, updated_at timestamptz not null default now(), primary key (date, ad_id))`,
  `create index if not exists meta_insights_campaign_idx on meta_insights (campaign_id, date)`,
  `create table if not exists meta_objects (id text primary key, level text not null, account_id text, parent_id text, campaign_id text, name text, status text, effective_status text, daily_budget_cents int, lifetime_budget_cents int, objective text, updated_at timestamptz not null default now())`,
  `create table if not exists campaign_settings (campaign_id text primary key, product_id text, loss_limit_cents int, cpa_ref_cents int, updated_by text, updated_at timestamptz not null default now())`,
  `create table if not exists products (id text primary key, name text not null, niche text, subcategory text, updated_at timestamptz not null default now())`,
  `create table if not exists sync_runs (id bigserial primary key, source text not null, started_at timestamptz not null default now(), finished_at timestamptz, ok boolean, detail text)`,
  `create table if not exists hermes_recs (id text primary key, created_at timestamptz not null default now(), severity text not null, title text not null, evidence jsonb not null default '[]', action text not null, needs_approval boolean not null default false, campaign_id text, ad_id text, impact_cents int, status text not null default 'aberta', decided_by text, decided_at timestamptz, decision_note text)`,
  `create table if not exists actions (id text primary key, key text unique not null, kind text not null, target_id text not null, target_name text, payload jsonb, status text not null default 'proposta', reason text, requested_by text not null, approved_by text, result text, created_at timestamptz not null default now(), updated_at timestamptz not null default now())`,
  `create table if not exists audit (id bigserial primary key, ts timestamptz not null default now(), author text not null, action text not null, target text, reason text, before text, after text, effect text)`,
  `alter table products add column if not exists included boolean`,
  `alter table products add column if not exists operation text`,
  `alter table campaign_settings add column if not exists included boolean`,
  `create table if not exists ig_accounts (id text primary key, username text not null, name text, page_id text, page_name text, followers int, posts int, picture text, connected boolean not null default true, automacao boolean not null default false, horarios text[] not null default '{09:00,18:30}', tema jsonb not null default '{}', voice_id text, updated_at timestamptz not null default now())`,
  `create table if not exists ig_pautas (id text primary key, account_id text, formato text not null default '4-treinos', titulo text not null, spec jsonb not null, narracao jsonb not null, legenda text not null, usada_em timestamptz, origem text not null default 'banco', created_at timestamptz not null default now())`,
  `create table if not exists ig_posts (id text primary key, account_id text not null, pauta_id text, formato text not null default '4-treinos', titulo text not null, spec jsonb not null, narracao jsonb not null, legenda text not null, agendado_para timestamptz not null, status text not null default 'fila', video_url text, capa_url text, container_id text, media_id text, permalink text, erro text, tentativas int not null default 0, claimed_at timestamptz, publicado_em timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now())`,
  `create index if not exists ig_posts_status_idx on ig_posts (status, agendado_para)`,
  `create unique index if not exists ig_posts_slot_idx on ig_posts (account_id, agendado_para)`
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
  const net = cents(pay.net_amount ?? com.my_commission ?? s.net_amount);
  const gross = cents(pay.charge_amount ?? com.charge_amount ?? s.charge_amount);
  const fee = cents(pay.fee);
  const cu = s.customer ?? s.Customer ?? {};
  const ad2 = cu.address ?? {};
  const loc = (v2, max) => typeof v2 === "string" && v2.trim() ? v2.trim().slice(0, max) : null;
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
    fee_cents: fee ?? (gross != null && net != null ? gross - net : null),
    payment_method: s.payment_method ?? null,
    utm_source: t.utm_source ?? null,
    utm_medium: t.utm_medium ?? null,
    utm_campaign: t.utm_campaign ?? null,
    utm_content: t.utm_content ?? null,
    utm_term: t.utm_term ?? null,
    src: t.src ?? null,
    sck: t.sck ?? null,
    buyer_city: loc(ad2.city ?? cu.city, 80),
    buyer_state: loc(ad2.state ?? cu.state, 40),
    buyer_country: loc(cu.country ?? ad2.country, 40)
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
    `insert into orders (order_id, parent_order_id, status, product_id, product_name, created_at, approved_at, refunded_at, net_cents, gross_cents, fee_cents, payment_method, utm_source, utm_medium, utm_campaign, utm_content, utm_term, src, sck, source, raw, buyer_city, buyer_state, buyer_country, updated_at)
    values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24, now())
    on conflict (order_id) do update set parent_order_id = coalesce(excluded.parent_order_id, orders.parent_order_id), status = excluded.status,
      product_id = coalesce(excluded.product_id, orders.product_id), product_name = coalesce(excluded.product_name, orders.product_name),
      created_at = coalesce(orders.created_at, excluded.created_at), approved_at = coalesce(excluded.approved_at, orders.approved_at), refunded_at = coalesce(excluded.refunded_at, orders.refunded_at),
      net_cents = coalesce(excluded.net_cents, orders.net_cents), gross_cents = coalesce(excluded.gross_cents, orders.gross_cents), fee_cents = coalesce(excluded.fee_cents, orders.fee_cents),
      payment_method = coalesce(excluded.payment_method, orders.payment_method), utm_source = coalesce(excluded.utm_source, orders.utm_source), utm_medium = coalesce(excluded.utm_medium, orders.utm_medium),
      utm_campaign = coalesce(excluded.utm_campaign, orders.utm_campaign), utm_content = coalesce(excluded.utm_content, orders.utm_content), utm_term = coalesce(excluded.utm_term, orders.utm_term),
      src = coalesce(excluded.src, orders.src), sck = coalesce(excluded.sck, orders.sck), source = case when excluded.source = 'api' then 'api' else orders.source end, raw = excluded.raw,
      buyer_city = coalesce(excluded.buyer_city, orders.buyer_city), buyer_state = coalesce(excluded.buyer_state, orders.buyer_state), buyer_country = coalesce(excluded.buyer_country, orders.buyer_country), updated_at = now()`,
    [o.order_id, o.parent_order_id, o.status, o.product_id, o.product_name, o.created_at, o.approved_at, o.refunded_at, o.net_cents, o.gross_cents, o.fee_cents, o.payment_method, o.utm_source, o.utm_medium, o.utm_campaign, o.utm_content, o.utm_term, o.src, o.sck, source, JSON.stringify(scrub(raw)), o.buyer_city, o.buyer_state, o.buyer_country]
  );
  if (o.product_id) await db()("insert into products (id, name) values ($1, $2) on conflict (id) do update set name = coalesce(excluded.name, products.name), updated_at = now()", [o.product_id, o.product_name ?? o.product_id]);
}
var day = (d2) => d2.toISOString().slice(0, 10);
async function testKiwify() {
  await kvSet("kiwify_token", { token: "", exp: 0 });
  const qs = new URLSearchParams({ start_date: day(new Date(Date.now() - 30 * 864e5)), end_date: day(/* @__PURE__ */ new Date()), page_size: "1", page_number: "1" });
  const j = await kfetch(`/sales?${qs}`);
  return { vendas30d: Number(j.pagination?.count ?? (j.data ?? j.sales ?? []).length) };
}
async function syncSales(days = 7) {
  const end = new Date(Date.now() + 864e5);
  const start = new Date(Date.now() - Math.min(days, 89) * 864e5);
  let page = 1, total = 0, pages = 0;
  for (; pages < 50; pages++, page++) {
    const qs = new URLSearchParams({ start_date: day(start), end_date: day(end), page_size: "100", page_number: String(page), view_full_sale_details: "true" });
    const j = await kfetch(`/sales?${qs}`);
    const rows2 = j.data ?? j.sales ?? j.results ?? [];
    for (const s of rows2) {
      const o = normalizeSale(s);
      if (o) {
        await upsertOrder(o, "api", s);
        total++;
      }
    }
    const count = Number(j.pagination?.count ?? 0), size = Number(j.pagination?.page_size ?? 100);
    if (!rows2.length || count && page * size >= count) break;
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
async function testMeta() {
  const out = [];
  for (const acc of accounts()) {
    try {
      const j = await graph(acc, { fields: "name,currency,account_status" });
      out.push({ conta: acc, nome: j.name, moeda: j.currency, status: j.account_status });
    } catch (e) {
      out.push({ conta: acc, erro: e.message });
    }
  }
  return out;
}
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
  let rows2 = 0;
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
      rows2++;
    }
  }
  const objs = await syncObjects();
  await kvSet("meta_last_sync", { at: (/* @__PURE__ */ new Date()).toISOString(), days, rows: rows2, objs });
  return { linhas: rows2, objetos: objs, contas: accounts().length };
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

// server/scope.ts
var RULES = [
  { operation: "Run5K", niche: "Esportes", subcategory: "Corrida", product: /run\s*-?\s*5\s*k|\b5\s*km\b|corredor/i, campaign: /run\s*-?\s*5\s*k/i },
  { operation: "Ironman", niche: "Esportes", subcategory: "Ironman", product: /iron\s*-?\s*man/i, campaign: /iron\s*-?\s*man/i },
  { operation: "Futsal", niche: "Esportes", subcategory: "Futsal", product: /futsal/i, campaign: /futsal/i }
];
var INFO_CAMPAIGN = /^\s*\[?\s*INFO\b/i;
var ruleForProduct = (name) => RULES.find((r) => r.product.test(name ?? "")) ?? null;
var ruleForCampaign = (name) => INFO_CAMPAIGN.test(name ?? "") ? RULES.find((r) => r.campaign.test(name ?? "")) ?? null : null;
var mem = null;
var invalidateScope = () => {
  mem = null;
};
async function loadScope() {
  if (mem && Date.now() - mem.at < 15e3) return mem.v;
  const iso = (v3) => v3 instanceof Date ? v3.toISOString() : v3 ?? null;
  const [prods, camps] = await Promise.all([
    db()(`select p.id, p.name, p.niche, p.subcategory, p.included, p.operation,
            count(o.order_id)::int as pedidos, count(o.order_id) filter (where o.status in ('paid','approved') and o.parent_order_id is null)::int as aprovados,
            coalesce(sum(o.net_cents) filter (where o.status in ('paid','approved')),0)::int as liquido, max(coalesce(o.approved_at, o.created_at)) as ultima
          from products p left join orders o on o.product_id = p.id group by p.id order by max(coalesce(o.approved_at, o.created_at)) desc nulls last`),
    db()(`with c as (select campaign_id as id, max(campaign_name) as name, coalesce(sum(spend_cents) filter (where date >= current_date - 30),0)::int as gasto from meta_insights group by campaign_id
             union all select id, name, 0 from meta_objects where level = 'campaign')
          select c.id, max(c.name) as name, sum(c.gasto)::int as gasto, max(mo.effective_status) as status, max(s.product_id) as product_id, bool_or(s.included) as inc_t, bool_and(s.included) as inc_all, count(s.included)::int as inc_n
          from c left join campaign_settings s on s.campaign_id = c.id left join meta_objects mo on mo.id = c.id where c.id is not null group by c.id order by sum(c.gasto) desc`)
  ]);
  const produtos = prods.map((p) => {
    const rule = ruleForProduct(p.name);
    const auto = p.included == null;
    return {
      id: p.id,
      nome: p.name,
      incluido: auto ? !!rule : !!p.included,
      auto,
      operacao: p.operation ?? rule?.operation ?? null,
      nicho: p.niche ?? rule?.niche ?? null,
      subcategoria: p.subcategory ?? rule?.subcategory ?? null,
      pedidos: p.pedidos,
      aprovados: p.aprovados,
      liquidoCents: p.liquido,
      ultimaVenda: iso(p.ultima),
      principal: false
    };
  });
  const main = /* @__PURE__ */ new Map();
  for (const p of produtos) if (p.incluido && p.operacao) {
    const m = main.get(p.operacao);
    if (!m || p.aprovados > m.aprovados) main.set(p.operacao, p);
  }
  for (const m of main.values()) m.principal = true;
  const campanhas = camps.map((c) => {
    const rule = ruleForCampaign(c.name);
    const auto = c.inc_n === 0;
    const incluido = auto ? INFO_CAMPAIGN.test(c.name ?? "") : !!c.inc_all;
    const manualProd = c.product_id && produtos.some((p) => p.id === c.product_id) ? c.product_id : null;
    const prod = manualProd ? produtos.find((p) => p.id === manualProd) : rule ? main.get(rule.operation) : void 0;
    return { id: c.id, nome: c.name ?? c.id, incluido, auto, operacao: prod?.operacao ?? rule?.operation ?? null, produtoId: prod?.id ?? null, produtoAuto: !manualProd, gasto30dCents: c.gasto, status: c.status };
  });
  const v2 = {
    produtos,
    campanhas,
    productIds: produtos.filter((p) => p.incluido).map((p) => p.id),
    campaignIds: campanhas.filter((c) => c.incluido).map((c) => c.id),
    campaignProduct: Object.fromEntries(campanhas.filter((c) => c.incluido && c.produtoId).map((c) => [c.id, c.produtoId]))
  };
  mem = { at: Date.now(), v: v2 };
  return v2;
}
async function setProductScope(id, p) {
  const sets = [];
  const args = [id];
  if (p.incluido !== void 0) {
    args.push(p.incluido);
    sets.push(`included = $${args.length}`);
  }
  if (p.operacao !== void 0) {
    args.push(p.operacao || null);
    sets.push(`operation = $${args.length}`);
  }
  if (!sets.length) return 0;
  const r = await db()(`update products set ${sets.join(", ")}, updated_at = now() where id = $1 returning id`, args);
  invalidateScope();
  return r.length;
}
async function setCampaignScope(id, p, by) {
  await db()(`insert into campaign_settings (campaign_id, updated_by) values ($1, $2) on conflict (campaign_id) do nothing`, [id, by]);
  if (p.incluido !== void 0) await db()("update campaign_settings set included = $2, updated_by = $3, updated_at = now() where campaign_id = $1", [id, p.incluido, by]);
  if (p.produtoId !== void 0) await db()("update campaign_settings set product_id = $2, updated_by = $3, updated_at = now() where campaign_id = $1", [id, p.produtoId || null, by]);
  invalidateScope();
}

// server/data.ts
async function loadRealInput(days = 120) {
  const since = new Date(Date.now() - days * 864e5).toISOString();
  const sinceDate = since.slice(0, 10);
  const sc = await loadScope();
  const P = sc.productIds, C = sc.campaignIds;
  const [orders, insights, objects, settings, k, m] = await Promise.all([
    db()(`select order_id, parent_order_id, status, product_id, product_name, created_at, approved_at, net_cents, gross_cents, fee_cents, payment_method, utm_source, utm_medium, utm_campaign, utm_content, utm_term from orders where coalesce(approved_at, created_at) >= $1 and product_id = any($2)`, [since, P]),
    db()(`select to_char(date, 'YYYY-MM-DD') as date, ad_id, campaign_id, campaign_name, adset_id, adset_name, ad_name, spend_cents, impressions, link_clicks, landing_views, initiated from meta_insights where date >= $1 and campaign_id = any($2)`, [sinceDate, C]),
    db()("select id, level, parent_id, campaign_id, name, status, effective_status, daily_budget_cents from meta_objects where id = any($1) or campaign_id = any($1)", [C]),
    db()("select campaign_id, product_id, loss_limit_cents, cpa_ref_cents from campaign_settings where campaign_id = any($1)", [C]),
    kvGet("kiwify_last_sync"),
    kvGet("meta_last_sync")
  ]);
  const iso = (v2) => v2 instanceof Date ? v2.toISOString() : v2 ?? null;
  const last = [k?.at, m?.at].filter(Boolean).sort().pop() ?? "";
  return {
    orders: orders.map((o) => ({ ...o, created_at: iso(o.created_at), approved_at: iso(o.approved_at) })),
    insights,
    objects,
    // Campanha sem produto escolhido usa o produto principal da operação (o nome da campanha diz qual é).
    settings: [
      ...settings.map((s) => ({ ...s, product_id: s.product_id ?? sc.campaignProduct[s.campaign_id] ?? null })),
      ...Object.entries(sc.campaignProduct).filter(([cid]) => !settings.some((s) => s.campaign_id === cid)).map(([campaign_id, product_id]) => ({ campaign_id, product_id, loss_limit_cents: null, cpa_ref_cents: null }))
    ],
    products: sc.produtos.filter((p) => p.incluido).map((p) => ({ id: p.id, name: p.nome, niche: p.nicho, subcategory: p.operacao ?? p.subcategoria })),
    lastSync: last,
    today: spDate((/* @__PURE__ */ new Date()).toISOString())
  };
}

// server/instagram.ts
var ver2 = () => process.env.META_API_VERSION || "v26.0";
var REQUIRED = ["instagram_basic", "instagram_content_publish"];
async function g(path, params = {}, method = "GET", f = fetch) {
  const token3 = process.env.META_ACCESS_TOKEN;
  if (!token3) throw new HttpError(503, "Token da Meta n\xE3o configurado (Configura\xE7\xF5es \u203A Integra\xE7\xF5es)");
  const base = path.startsWith("https://") ? path : `https://graph.facebook.com/${ver2()}/${path}`;
  const q = new URLSearchParams({ ...params, access_token: token3 });
  const r = method === "GET" ? await f(path.startsWith("https://") ? base : `${base}?${q}`) : await f(base, { method: "POST", body: q });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) {
    const e = new HttpError(502, `Instagram: ${j.error?.error_user_msg || j.error?.message || r.status}`);
    e.code = j.error?.code;
    e.subcode = j.error?.error_subcode;
    throw e;
  }
  return j;
}
async function igDiscover(f = fetch) {
  let granted = [];
  let permErro = null;
  try {
    const p = await g("me/permissions", {}, "GET", f);
    granted = (p.data ?? []).filter((x2) => x2.status === "granted").map((x2) => x2.permission);
  } catch (e) {
    permErro = e.message;
  }
  const contas = [];
  let erro = null;
  try {
    let j = await g("me/accounts", { fields: "id,name,instagram_business_account{id,username,name,profile_picture_url,followers_count,media_count}", limit: "100" }, "GET", f);
    for (let i = 0; i < 20; i++) {
      for (const pg of j.data ?? []) {
        const ig = pg.instagram_business_account;
        if (ig?.id) contas.push({ id: String(ig.id), username: ig.username ?? "", name: ig.name ?? null, pageId: String(pg.id), pageName: pg.name ?? "", followers: ig.followers_count ?? null, posts: ig.media_count ?? null, picture: ig.profile_picture_url ?? null });
      }
      if (!j.paging?.next) break;
      j = await g(j.paging.next, {}, "GET", f);
    }
  } catch (e) {
    erro = e.message;
  }
  const faltam = permErro ? [] : REQUIRED.filter((s) => !granted.includes(s));
  return { permissoes: granted, faltam, permErro, contas, erro };
}
async function igSync(f = fetch) {
  const d2 = await igDiscover(f);
  if (!d2.erro) {
    const ids = d2.contas.map((c) => c.id);
    for (const c of d2.contas) await db()(
      `insert into ig_accounts (id, username, name, page_id, page_name, followers, posts, picture, connected, updated_at) values ($1,$2,$3,$4,$5,$6,$7,$8,true,now())
      on conflict (id) do update set username = excluded.username, name = excluded.name, page_id = excluded.page_id, page_name = excluded.page_name, followers = excluded.followers, posts = excluded.posts, picture = excluded.picture, connected = true, updated_at = now()`,
      [c.id, c.username, c.name, c.pageId, c.pageName, c.followers, c.posts, c.picture]
    );
    await db()("update ig_accounts set connected = false, updated_at = now() where not (id = any($1))", [ids]);
    await kvSet("ig_last_sync", { at: (/* @__PURE__ */ new Date()).toISOString(), faltam: d2.faltam, permissoes: d2.permissoes });
  }
  return d2;
}
var igLastSync = () => kvGet("ig_last_sync");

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
function metrics(G, R, N2, T3 = null) {
  return {
    G,
    R,
    N: N2,
    T: T3,
    roas: ratio(R, G),
    saldoMidia: R - G,
    retornoPct: G > 0 ? 100 * (R - G) / G : null,
    margemPct: R > 0 ? 100 * (R - G) / R : null,
    cpa: N2 > 0 ? G / N2 : null,
    // gasto positivo e zero pedidos => sem valor
    ticket: N2 > 0 ? R / N2 : null,
    cpaMeta: N2 > 0 ? R / N2 / 1.5 : null,
    saldoGlobal: T3 == null ? null : T3 - G,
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
    const key2 = e.orderId + "|" + e.status;
    if (seen.has(key2)) {
      dup++;
      continue;
    }
    seen.add(key2);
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
  const g2 = (k) => {
    if (!groups.has(k)) groups.set(k, emptyAgg());
    return groups.get(k);
  };
  for (const s of spend) {
    if (s.date < f.from || s.date > f.to) continue;
    if (f.campaignIds && !f.campaignIds.has(s.campaignId)) continue;
    total.G += s.cents;
    if (groupBy) g2(groupBy({ campaignId: s.campaignId, adsetId: s.adsetId, adId: s.adId, ts: "", source: "utm", productId: "" })).G += s.cents;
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
        const x2 = g2(groupBy(a2.claim));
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
  let T3 = all.total.T;
  const organico = all.total.organico, desconhecida = all.total.desconhecida;
  if (f.canal === "pago") T3 = camp.total.R + camp.total.recompra;
  if (f.canal === "organico") T3 = organico;
  if (f.canal === "desconhecida") T3 = desconhecida;
  return { G, R: camp.total.R, N: camp.total.N, T: T3, organico, desconhecida, recompra: all.total.recompra, semAlocacao, pedidosAprovados, m: metrics(G, camp.total.R, camp.total.N, T3) };
}
function campaignRows(f) {
  const { orders } = simOrders();
  const { spend } = ds2();
  const cs2 = campaignScope(f);
  const { groups } = aggregate(orders, spend, { from: f.from, to: f.to, campaignIds: cs2 }, (c) => c.campaignId);
  const life = aggregate(orders, spend, { from: ds2().start, to: ds2().end, campaignIds: cs2 }, (c) => c.campaignId).groups;
  return ds2().campaigns.filter((c) => cs2.has(c.id)).map((c) => {
    const g2 = groups.get(c.id) ?? { G: 0, R: 0, N: 0, T: 0 };
    const lv = life.get(c.id) ?? { G: 0, R: 0 };
    const inicio = addDays(ds2().start, c.startOffset);
    const diasVeiculacao = spend.filter((s) => s.campaignId === c.id && s.date >= f.from && s.date <= f.to && s.adId === c.adsets[0].ads[0].id).length;
    const maduro = daysBetween(inicio, f.to) + 1 >= 7 && diasVeiculacao >= 3;
    const m = metrics(g2.G, g2.R, g2.N);
    return { id: c.id, nome: c.nome, productId: c.productId, produto: dsProduct(c.productId)?.nome ?? c.productId, pageId: c.pageId, m, maduro, diasVeiculacao, decisao: decisao(m, maduro), limite: c.limitePerdaCents, saldoVida: lv.R - lv.G, inicio };
  });
}
function adRows(campaignId, f) {
  const { orders } = simOrders();
  const { spend } = ds2();
  const { groups } = aggregate(orders, spend, { from: f.from, to: f.to, campaignIds: /* @__PURE__ */ new Set([campaignId]) }, (c2) => c2.adId ?? "");
  const c = dsCampaign(campaignId);
  return c.adsets.flatMap((s) => s.ads.map((a2) => {
    const g2 = groups.get(a2.id) ?? { G: 0, R: 0, N: 0 };
    const rows2 = spend.filter((x2) => x2.adId === a2.id && x2.date >= f.from && x2.date <= f.to);
    const fun = rows2.reduce((acc, x2) => ({ imp: acc.imp + x2.impressions, clicks: acc.clicks + x2.clicks, visits: acc.visits + x2.visits, initiated: acc.initiated + x2.initiated }), { imp: 0, clicks: 0, visits: 0, initiated: 0 });
    return { adset: s, ad: a2, m: metrics(g2.G, g2.R, g2.N), fun };
  }));
}
var MIN_COBERTURA = 0.6;
var UTM_META = "utm_source=FB&utm_campaign={{campaign.id}}&utm_medium={{adset.id}}&utm_content={{ad.id}}&utm_term={{placement}}";
function utmCoverage(f, productId) {
  const { orders } = simOrders();
  const ap = orders.filter((o) => o.status === "aprovado" && o.date >= f.from && o.date <= f.to && (!productId || o.productId === productId) && !o.repurchase);
  const pago = ap.filter((o) => attribute(o).kind === "pago").length;
  return { total: ap.length, pago, pct: ap.length ? pago / ap.length : null };
}
var semUtm = (f, productId) => {
  if (ds2().kind !== "real") return false;
  const c = utmCoverage(f, productId);
  return c.total > 0 && (c.pct ?? 0) < MIN_COBERTURA;
};
function comp(f) {
  const rows2 = campaignRows(f);
  const t = totals(f);
  return compensation(rows2.map((r) => ({ id: r.id, label: r.nome, G: r.m.G, R: r.m.R })), t.semAlocacao, brlFmt);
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
  const semUtmProd = new Set(ds2().products.filter((p) => semUtm(w7, p.id) || semUtm(life, p.id)).map((p) => p.id));
  if (semUtmProd.size) {
    const cob = utmCoverage(w7);
    for (const p of ds2().products.filter((x2) => semUtmProd.has(x2.id))) {
      const t = totals({ ...w7, productId: p.id });
      if (t.G === 0) continue;
      const rel = t.T / t.G;
      recs.push({
        id: "utm-" + p.id,
        severidade: "alta",
        impactoCents: t.G,
        titulo: `${p.nome}: ROAS pago n\xE3o med\xEDvel \u2014 vendas sem UTM`,
        evidencia: [`7 dias: gasto ${brlFmt(t.G)}, receita total do produto ${brlFmt(t.T)} (rela\xE7\xE3o ${rel.toFixed(2).replace(".", ",")}x, mistura pago e org\xE2nico)`, `S\xF3 ${cob.pago} de ${cob.total} vendas aprovadas da opera\xE7\xE3o chegaram com UTM de an\xFAncio`],
        acao: `No Gerenciador, em cada an\xFAncio: Par\xE2metros de URL = ${UTM_META}. A r\xE9gua de ROAS por campanha volta a valer quando a maioria das vendas vier com UTM.`,
        aprovacao: false,
        tipo: "Qualidade de dados",
        alvo: { view: "trafego", productId: p.id, ...w7 },
        base: B()
      });
    }
  }
  for (const p of ds2().products) if (p.checkout === "falha") {
    const exp = rows7.filter((r) => r.productId === p.id).reduce((a2, r) => a2 + r.m.G, 0) / 7;
    recs.push({ id: "checkout-" + p.id, severidade: "critica", impactoCents: Math.round(exp), titulo: `Checkout de ${p.nome} indispon\xEDvel`, evidencia: [p.checkoutNota ?? "", `Gasto m\xE9dio di\xE1rio exposto: ${brlFmt(Math.round(exp))}`], acao: "Conferir link e pagamento; pausar an\xFAncios depende de aprova\xE7\xE3o", aprovacao: true, tipo: "Alerta imediato", alvo: { view: "trafego", productId: p.id, from: w3.from, to: w3.to }, base: B() });
  }
  for (const r of rowsLife) {
    const c = dsCampaign(r.id);
    if (semUtmProd.has(c.productId)) continue;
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
    if (!r.maduro || r.m.G === 0 || semUtmProd.has(r.productId)) continue;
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

// server/ga4.ts
import { createSign } from "node:crypto";

// server/geo/cities.json
var cities_default = { c: { "AE|umm al quwain city": [25.56, 55.56], "AE|ras al khaimah city": [25.79, 55.94], "AE|zayed city": [23.65, 53.71], "AE|dubai": [25.08, 55.31], "AE|sharjah": [25.34, 55.41], "AE|al fujairah city": [25.12, 56.34], "AE|al ain city": [24.19, 55.76], "AE|ajman city": [25.4, 55.48], "AE|abu dhabi": [24.45, 54.4], "AE|khalifah a city": [24.43, 54.61], "AE|bani yas city": [24.31, 54.63], "AE|musaffah": [24.36, 54.48], "AE|al shamkhah city": [24.39, 54.71], "AE|reef al fujairah city": [25.14, 56.25], "AF|bazar e yakawlang": [34.74, 66.97], "AF|taloqan": [36.74, 69.53], "AF|shibirghan": [36.67, 65.75], "AF|sar e pul": [36.22, 65.93], "AF|pul e khumri": [35.94, 68.72], "AF|maymana": [35.92, 64.78], "AF|mazar e sharif": [36.71, 67.11], "AF|kunduz": [36.73, 68.86], "AF|khost": [33.34, 69.92], "AF|khulm": [36.7, 67.7], "AF|khanabad": [36.68, 69.12], "AF|kandahar": [31.61, 65.71], "AF|kabul": [34.53, 69.17], "AF|jalalabad": [34.43, 70.45], "AF|herat": [34.35, 62.2], "AF|ghazni": [33.55, 68.42], "AF|gardez": [33.6, 69.23], "AF|charikar": [35.01, 69.17], "AF|bamyan": [34.82, 67.83], "AF|balkh": [36.76, 66.9], "AF|baghlan": [36.13, 68.71], "AF|bazarak": [35.31, 69.52], "AL|pogradec": [40.9, 20.65], "AL|korce": [40.62, 20.78], "AL|elbasan": [41.11, 20.08], "AL|vlore": [40.47, 19.48], "AL|tirana": [41.33, 19.82], "AL|shkoder": [42.07, 19.51], "AL|patos": [40.68, 19.62], "AL|fier cifci": [40.72, 19.57], "AL|fier": [40.72, 19.56], "AL|durres": [41.32, 19.45], "AM|yerevan": [40.18, 44.51], "AM|vanadzor": [40.8, 44.49], "AM|gyumri": [40.79, 43.85], "AO|uige": [-7.61, 15.06], "AO|soio": [-6.13, 12.37], "AO|n dalatando": [-9.3, 14.91], "AO|malanje": [-9.54, 16.34], "AO|luanda": [-8.84, 13.23], "AO|cabinda": [-5.55, 12.2], "AO|namibe": [-15.2, 12.15], "AO|lubango": [-14.92, 13.49], "AO|lobito": [-12.36, 13.54], "AO|cuito": [-12.38, 16.93], "AO|huambo": [-12.78, 15.74], "AO|benguela": [-12.58, 13.41], "AR|zarate": [-34.1, -59.03], "AR|wanda": [-25.97, -54.56], "AR|villa ortuzar": [-34.58, -58.47], "AR|villa ocampo": [-28.49, -59.36], "AR|villa maria grande": [-31.67, -59.9], "AR|villa lugano": [-34.68, -58.47], "AR|villa hernandarias": [-31.23, -59.98], "AR|villaguay": [-31.87, -59.03], "AR|villa gesell": [-37.26, -56.97], "AR|villa elisa": [-32.16, -58.4], "AR|villa de mayo": [-34.51, -58.68], "AR|veinticinco de mayo": [-35.43, -60.17], "AR|urdinarrain": [-32.69, -58.89], "AR|tortuguitas": [-34.48, -58.75], "AR|tigre": [-34.43, -58.58], "AR|tandil": [-37.32, -59.13], "AR|san vicente": [-26.62, -54.13], "AR|santo tome": [-31.66, -60.77], "AR|santo pipo": [-27.14, -55.41], "AR|santa rosa": [-36.62, -64.28], "AR|santa lucia": [-31.54, -68.5], "AR|santa elena": [-30.94, -59.79], "AR|san salvador": [-31.62, -58.51], "AR|san pedro": [-33.68, -59.67], "AR|san miguel": [-34.54, -58.71], "AR|san luis del palmar": [-27.51, -58.55], "AR|san lorenzo": [-28.13, -58.77], "AR|san jose de feliciano": [-30.38, -58.75], "AR|san jose": [-27.77, -55.78], "AR|san javier": [-30.58, -59.93], "AR|san isidro": [-34.47, -58.53], "AR|san clemente del tuyu": [-36.36, -56.72], "AR|saladas": [-28.25, -58.63], "AR|rosario del tala": [-32.3, -59.15], "AR|retiro": [-34.58, -58.38], "AR|resistencia": [-27.46, -58.98], "AR|reconquista": [-29.15, -59.65], "AR|quilmes": [-34.73, -58.26], "AR|puerto vilelas": [-27.51, -58.94], "AR|puerto tirol": [-27.37, -59.08], "AR|puerto rico": [-26.8, -55.02], "AR|puerto piray": [-26.47, -54.71], "AR|puerto libertad": [-25.92, -54.58], "AR|puerto iguazu": [-25.6, -54.57], "AR|puerto esperanza": [-26.02, -54.61], "AR|puerto eldorado": [-26.41, -54.69], "AR|presidencia de la plaza": [-27, -59.84], "AR|posadas": [-27.37, -55.9], "AR|pontevedra": [-34.75, -58.7], "AR|pirane": [-25.73, -59.11], "AR|pilar": [-34.46, -58.91], "AR|perugorria": [-29.34, -58.61], "AR|paso de los libres": [-29.71, -57.09], "AR|paso de la patria": [-27.32, -58.57], "AR|panambi": [-27.72, -54.92], "AR|pampa del indio": [-26.05, -59.94], "AR|palo santo": [-25.56, -59.34], "AR|obera": [-27.49, -55.12], "AR|nuestra senora del rosario de caa cati": [-27.75, -57.62], "AR|necochea": [-38.55, -58.74], "AR|muniz": [-34.56, -58.71], "AR|moron": [-34.65, -58.62], "AR|monte caseros": [-30.25, -57.64], "AR|montecarlo": [-26.57, -54.76], "AR|mocoreta": [-30.62, -57.96], "AR|merlo": [-34.67, -58.73], "AR|mercedes": [-34.65, -59.43], "AR|mburucuya": [-28.05, -58.23], "AR|margarita belen": [-27.26, -58.97], "AR|mar del plata": [-38, -57.56], "AR|malabrigo": [-29.35, -59.97], "AR|macia": [-32.17, -59.4], "AR|lujan": [-34.57, -59.1], "AR|los polvorines": [-34.5, -58.71], "AR|las toscas": [-28.35, -59.26], "AR|larroque": [-33.04, -59], "AR|la plata": [-34.92, -57.95], "AR|la paz": [-30.74, -59.65], "AR|la leonesa": [-27.04, -58.7], "AR|la cruz": [-29.17, -56.64], "AR|jardin america": [-27.04, -55.23], "AR|itati": [-27.27, -58.24], "AR|ibarreta": [-25.21, -59.86], "AR|hurlingham": [-34.59, -58.63], "AR|gualeguaychu": [-33.01, -58.52], "AR|gualeguay": [-33.14, -59.31], "AR|goya": [-29.14, -59.26], "AR|gobernador roca": [-27.19, -55.46], "AR|gobernador virasora": [-28.05, -56.03], "AR|general pacheco": [-34.45, -58.64], "AR|general jose de san martin": [-26.54, -59.34], "AR|garupa": [-27.48, -55.83], "AR|garuhape": [-26.82, -54.96], "AR|formosa": [-26.18, -58.17], "AR|fontana": [-27.42, -59.02], "AR|federal": [-30.95, -58.78], "AR|federacion": [-31.01, -57.9], "AR|esquina": [-30.01, -59.53], "AR|el soberbio": [-27.3, -54.2], "AR|el colorado": [-26.31, -59.37], "AR|el alcazar": [-26.71, -54.82], "AR|dos de mayo": [-27.02, -54.69], "AR|don torcuato": [-34.49, -58.63], "AR|dolores": [-36.31, -57.68], "AR|curuzu cuatia": [-29.79, -58.05], "AR|corrientes": [-27.47, -58.83], "AR|concordia": [-31.39, -58.02], "AR|concepcion del uruguay": [-32.48, -58.23], "AR|concepcion de la sierra": [-27.98, -55.52], "AR|comandante fontana": [-25.33, -59.68], "AR|colonia aurora": [-27.47, -54.52], "AR|colegiales": [-34.57, -58.45], "AR|clorinda": [-25.28, -57.72], "AR|chajari": [-30.75, -57.98], "AR|cerro azul": [-27.63, -55.5], "AR|capiovi": [-26.93, -55.06], "AR|candelaria": [-27.46, -55.75], "AR|campo viera": [-27.33, -55.06], "AR|campo ramon": [-27.45, -55.02], "AR|campo grande": [-27.21, -54.98], "AR|campana": [-34.16, -58.96], "AR|buenos aires": [-34.61, -58.38], "AR|bovril": [-31.34, -59.45], "AR|boedo": [-34.63, -58.42], "AR|bernardo de irigoyen": [-26.26, -53.65], "AR|berazategui": [-34.77, -58.21], "AR|belgrano": [-34.56, -58.46], "AR|barranqueras": [-27.48, -58.94], "AR|barracas": [-34.65, -58.38], "AR|balcarce": [-37.85, -58.26], "AR|azul": [-36.78, -59.86], "AR|avellaneda": [-29.12, -59.66], "AR|aristobulo del valle": [-27.1, -54.9], "AR|alvear": [-29.1, -56.55], "AR|alba posse": [-27.57, -54.68], "AR|zapala": [-38.9, -70.05], "AR|yuto": [-23.64, -64.47], "AR|yerba buena": [-26.82, -65.32], "AR|yacimiento rio turbio": [-51.57, -72.35], "AR|villa regina": [-39.1, -67.07], "AR|villa paula de sarmiento": [-31.49, -68.54], "AR|villa ojo de agua": [-29.5, -63.69], "AR|villa nueva": [-32.43, -63.25], "AR|villa maria": [-32.41, -63.24], "AR|villa la angostura": [-40.76, -71.65], "AR|villa huidobro": [-34.84, -64.59], "AR|villa general belgrano": [-31.98, -64.56], "AR|villa dolores": [-31.95, -65.19], "AR|villa de soto": [-30.86, -65], "AR|villa del totoral": [-30.82, -63.72], "AR|villa constitucion": [-33.23, -60.33], "AR|chanar ladeado": [-33.33, -62.04], "AR|villa carlos paz": [-31.42, -64.5], "AR|villa canas": [-34.01, -61.61], "AR|villa berthet": [-27.29, -60.41], "AR|villa angela": [-27.57, -60.72], "AR|villa allende": [-31.29, -64.3], "AR|viedma": [-40.81, -63], "AR|vicuna mackenna": [-33.92, -64.39], "AR|victorica": [-36.22, -65.44], "AR|victoria": [-32.62, -60.15], "AR|viale": [-31.87, -60.01], "AR|vera": [-29.46, -60.21], "AR|venado tuerto": [-33.75, -61.97], "AR|valle hermoso": [-31.12, -64.48], "AR|ushuaia": [-54.81, -68.32], "AR|unquillo": [-31.23, -64.32], "AR|trevelin": [-43.09, -71.46], "AR|tres isletas": [-26.34, -60.43], "AR|tres arroyos": [-38.37, -60.28], "AR|trelew": [-43.25, -65.31], "AR|trancas": [-26.23, -65.28], "AR|totoras": [-32.58, -61.17], "AR|tostado": [-29.23, -61.77], "AR|tinogasta": [-28.06, -67.56], "AR|tilisarao": [-32.73, -65.29], "AR|tilcara": [-23.58, -65.4], "AR|termas de rio hondo": [-27.49, -64.86], "AR|tartagal": [-22.52, -63.8], "AR|tancacha": [-32.24, -63.98], "AR|tafi viejo": [-26.73, -65.26], "AR|taco pozo": [-25.62, -63.27], "AR|suncho corral": [-27.93, -63.43], "AR|sunchales": [-30.94, -61.56], "AR|simoca": [-27.26, -65.36], "AR|sierra grande": [-41.61, -65.36], "AR|senillosa": [-39.01, -68.43], "AR|sastre": [-31.77, -61.83], "AR|sarmiento": [-45.59, -69.07], "AR|santiago del estero": [-27.8, -64.26], "AR|santa sylvina": [-27.83, -61.14], "AR|santa rosa de rio primero": [-31.15, -63.4], "AR|santa rosa de calamuchita": [-32.07, -64.54], "AR|santa fe": [-31.65, -60.71], "AR|san salvador de jujuy": [-24.19, -65.3], "AR|san ramon de la nueva oran": [-23.14, -64.32], "AR|san rafael": [-34.62, -68.33], "AR|san pedro de jujuy": [-24.23, -64.87], "AR|san nicolas de los arroyos": [-33.33, -60.21], "AR|san miguel de tucuman": [-26.82, -65.22], "AR|san martin de los andes": [-40.16, -71.35], "AR|san martin": [-33.08, -68.47], "AR|san luis": [-33.3, -66.34], "AR|san justo": [-30.79, -60.59], "AR|san juan": [-31.54, -68.54], "AR|san jose de jachal": [-30.24, -68.75], "AR|san jorge": [-31.9, -61.86], "AR|san francisco": [-31.43, -62.08], "AR|san fernando del valle de catamarca": [-28.47, -65.79], "AR|san cristobal": [-30.31, -61.24], "AR|san carlos centro": [-31.73, -61.09], "AR|san bernardo": [-27.29, -60.71], "AR|san benito": [-31.78, -60.44], "AR|san antonio oeste": [-40.73, -64.95], "AR|san agustin de valle fertil": [-30.63, -67.47], "AR|sampacho": [-33.38, -64.72], "AR|salta": [-24.79, -65.41], "AR|salsipuedes": [-31.14, -64.3], "AR|rufino": [-34.27, -62.71], "AR|rosario": [-32.95, -60.64], "AR|roldan": [-32.9, -60.91], "AR|rio tercero": [-32.17, -64.11], "AR|rio segundo": [-31.65, -63.91], "AR|rio grande": [-53.79, -67.71], "AR|rio gallegos": [-51.62, -69.22], "AR|rio cuarto": [-33.13, -64.35], "AR|rio ceballos": [-31.16, -64.32], "AR|recreo": [-29.28, -65.06], "AR|realico": [-35.04, -64.24], "AR|rawson": [-43.3, -65.1], "AR|rafaela": [-31.25, -61.49], "AR|rada tilly": [-45.92, -67.55], "AR|quitilipi": [-26.87, -60.22], "AR|quimili": [-27.65, -62.42], "AR|punta alta": [-38.88, -62.07], "AR|san julian": [-49.31, -67.73], "AR|puerto madryn": [-42.77, -65.04], "AR|puerto deseado": [-47.75, -65.89], "AR|presidencia roque saenz pena": [-26.79, -60.44], "AR|pozo del molle": [-32.02, -62.92], "AR|pocito": [-31.68, -68.58], "AR|plottier": [-38.97, -68.23], "AR|plaza huincul": [-38.93, -69.21], "AR|pico truncado": [-46.79, -67.96], "AR|pergamino": [-33.89, -60.57], "AR|perez": [-33, -60.77], "AR|parana": [-31.73, -60.53], "AR|pampa del infierno": [-26.51, -61.17], "AR|palpala": [-24.26, -65.21], "AR|palma sola": [-23.98, -64.3], "AR|oncativo": [-31.91, -63.68], "AR|oliva": [-32.04, -63.57], "AR|olavarria": [-36.89, -60.32], "AR|nueve de julio": [-35.44, -60.88], "AR|neuquen": [-38.95, -68.06], "AR|morteros": [-30.71, -62], "AR|monteros": [-27.17, -65.5], "AR|monte maiz": [-33.2, -62.6], "AR|monte cristo": [-31.34, -63.94], "AR|monte buey": [-32.92, -62.46], "AR|mina clavero": [-31.72, -65.01], "AR|mendoza": [-32.89, -68.83], "AR|marcos juarez": [-32.7, -62.11], "AR|malvinas argentinas": [-31.38, -64.06], "AR|malagueno": [-31.46, -64.36], "AR|machagai": [-26.93, -60.05], "AR|los frentones": [-26.41, -61.41], "AR|los altos": [-28.05, -65.5], "AR|lincoln": [-34.87, -61.53], "AR|libertador general san martin": [-23.81, -64.79], "AR|leones": [-32.66, -62.3], "AR|la toma": [-33.05, -65.62], "AR|las varillas": [-31.87, -62.72], "AR|las rosas": [-32.48, -61.58], "AR|las parejas": [-32.68, -61.52], "AR|las lomitas": [-24.71, -60.59], "AR|las lajitas": [-24.73, -64.19], "AR|las higueras": [-33.09, -64.29], "AR|las heras": [-46.54, -68.94], "AR|las brenas": [-27.09, -61.08], "AR|la rioja": [-29.41, -66.85], "AR|la quiaca": [-22.1, -65.59], "AR|lamarque": [-39.42, -65.7], "AR|laguna paiva": [-31.3, -60.66], "AR|laguna larga": [-31.78, -63.8], "AR|la falda": [-31.09, -64.49], "AR|la cumbre": [-30.98, -64.49], "AR|la cocha": [-27.77, -65.59], "AR|la carlota": [-33.42, -63.3], "AR|la calera": [-31.34, -64.34], "AR|laboulaye": [-34.13, -63.39], "AR|laborde": [-33.15, -62.86], "AR|justo daract": [-33.86, -65.18], "AR|justiniano posse": [-32.88, -62.68], "AR|junin de los andes": [-39.95, -71.07], "AR|junin": [-34.58, -60.94], "AR|joaquin v gonzalez": [-25.11, -64.13], "AR|jesus maria": [-30.98, -64.09], "AR|intendente alvear": [-35.23, -63.59], "AR|ingenio la esperanza": [-24.23, -64.84], "AR|ingeniero luis a huergo": [-39.07, -67.24], "AR|ingeniero jacobacci": [-41.33, -69.55], "AR|ingeniero guillermo n juarez": [-23.9, -61.85], "AR|icano": [-28.92, -65.33], "AR|humahuaca": [-23.21, -65.35], "AR|huinca renanco": [-34.84, -64.38], "AR|huillapima": [-28.73, -65.98], "AR|huerta grande": [-31.08, -64.49], "AR|hernando": [-32.43, -63.73], "AR|hermoso campo": [-27.61, -61.34], "AR|guatrache": [-37.67, -63.53], "AR|graneros": [-27.65, -65.44], "AR|granadero baigorria": [-32.86, -60.72], "AR|gobernador galvez": [-33.03, -60.64], "AR|general villegas": [-35.03, -63.01], "AR|general roca": [-39.03, -67.58], "AR|general ramirez": [-32.18, -60.2], "AR|general pinedo": [-27.32, -61.28], "AR|general pico": [-35.66, -63.76], "AR|general levalle": [-34.01, -63.92], "AR|general fernandez oro": [-38.95, -67.92], "AR|general enrique mosconi": [-22.6, -63.81], "AR|general conesa": [-40.1, -64.46], "AR|general cabrera": [-32.81, -63.87], "AR|general acha": [-37.38, -64.6], "AR|galvez": [-32.03, -61.22], "AR|gaiman": [-43.29, -65.49], "AR|funes": [-32.92, -60.81], "AR|fray luis beltran": [-39.31, -65.76], "AR|fray luis a beltran": [-32.79, -60.73], "AR|fraile pintado": [-23.94, -64.8], "AR|firmat": [-33.46, -61.48], "AR|fiambala": [-27.67, -67.62], "AR|famailla": [-27.05, -65.4], "AR|esquel": [-42.91, -71.32], "AR|esperanza": [-31.45, -60.93], "AR|embarcacion": [-23.21, -64.1], "AR|embalse": [-32.18, -64.42], "AR|el trebol": [-32.2, -61.7], "AR|el quebrachal": [-25.28, -64.07], "AR|el galpon": [-25.38, -64.65], "AR|el carril": [-25.07, -65.49], "AR|el calafate": [-50.34, -72.28], "AR|el bolson": [-41.96, -71.53], "AR|eduardo castex": [-35.92, -64.29], "AR|diamante": [-32.07, -60.64], "AR|devoto": [-31.4, -62.31], "AR|despenaderos": [-31.82, -64.29], "AR|dean funes": [-30.42, -64.35], "AR|cutral co": [-38.93, -69.23], "AR|cruz del eje": [-30.73, -64.8], "AR|cruz alta": [-33.01, -61.81], "AR|crespo": [-32.03, -60.31], "AR|cosquin": [-31.25, -64.47], "AR|corzuela": [-26.95, -60.97], "AR|corral de bustos": [-33.28, -62.18], "AR|coronel suarez": [-37.45, -61.93], "AR|coronel moldes": [-33.62, -64.6], "AR|coronel du graty": [-27.68, -60.91], "AR|coronel dorrego": [-38.72, -61.29], "AR|coronda": [-31.97, -60.92], "AR|cordoba": [-31.41, -64.18], "AR|concepcion del bermejo": [-26.6, -60.95], "AR|comodoro rivadavia": [-45.86, -67.5], "AR|clodomira": [-27.57, -64.13], "AR|cipolletti": [-38.93, -67.99], "AR|cinco saltos": [-38.82, -68.06], "AR|chos malal": [-37.38, -70.27], "AR|choele choel": [-39.29, -65.66], "AR|chivilcoy": [-34.9, -60.02], "AR|chimbas": [-31.48, -68.53], "AR|chilecito": [-29.16, -67.5], "AR|chicoana": [-25.11, -65.53], "AR|charata": [-27.21, -61.19], "AR|chamical": [-30.36, -66.31], "AR|chacabuco": [-34.64, -60.47], "AR|cervantes": [-39.05, -67.39], "AR|ceres": [-29.88, -61.95], "AR|centenario": [-38.83, -68.13], "AR|caucete": [-31.65, -68.28], "AR|catriel": [-37.88, -67.8], "AR|castelli": [-25.95, -60.62], "AR|casilda": [-33.04, -61.17], "AR|carcarana": [-32.86, -61.15], "AR|capitan bermudez": [-32.82, -60.72], "AR|capilla del monte": [-30.86, -64.53], "AR|capayan": [-28.77, -66.05], "AR|canals": [-33.57, -62.89], "AR|canada de gomez": [-32.82, -61.39], "AR|campo quijano": [-24.91, -65.64], "AR|campo largo": [-26.8, -60.84], "AR|campo gallo": [-26.58, -62.85], "AR|calingasta": [-31.33, -69.42], "AR|calilegua": [-23.77, -64.77], "AR|caleta olivia": [-46.44, -67.53], "AR|calchaqui": [-29.89, -60.29], "AR|caimancito": [-23.74, -64.59], "AR|cafayate": [-26.07, -65.98], "AR|brinkmann": [-30.87, -62.04], "AR|berrotaran": [-32.45, -64.39], "AR|beltran": [-27.83, -64.06], "AR|bell ville": [-32.63, -62.69], "AR|bella vista": [-27.03, -65.3], "AR|balnearia": [-31.01, -62.67], "AR|bahia blanca": [-38.72, -62.27], "AR|avia terai": [-26.69, -60.73], "AR|arroyo seco": [-33.15, -60.51], "AR|arroyito": [-31.42, -63.05], "AR|armstrong": [-32.78, -61.6], "AR|arias": [-33.64, -62.4], "AR|arauco": [-28.58, -66.79], "AR|apolinario saravia": [-24.43, -64], "AR|andalgala": [-27.58, -66.32], "AR|anatuya": [-28.46, -62.83], "AR|alta gracia": [-31.65, -64.43], "AR|almafuerte": [-32.19, -64.26], "AR|allen": [-38.98, -67.83], "AR|alderetes": [-26.82, -65.13], "AR|albardon": [-31.44, -68.53], "AR|aguilares": [-27.43, -65.61], "AR|adelia maria": [-33.63, -64.02], "AR|abra pampa": [-22.72, -65.7], "AR|balvanera": [-34.61, -58.4], "AR|villa santa rita": [-34.61, -58.48], "AR|villa mercedes": [-33.68, -65.46], "AR|la punta": [-33.18, -66.31], "AR|villa berna": [-31.91, -64.73], "AR|san carlos de bariloche": [-41.15, -71.31], "AR|rio turbio": [-51.54, -72.34], "AR|adrogue": [-34.8, -58.38], "AR|ingeniero pablo nogues": [-34.48, -58.71], "AR|jose c paz": [-34.52, -58.77], "AT|vienna": [48.21, 16.37], "AT|villach": [46.61, 13.86], "AT|simmering": [48.18, 16.43], "AT|salzburg": [47.8, 13.04], "AT|ottakring": [48.22, 16.3], "AT|meidling": [48.17, 16.33], "AT|linz": [48.31, 14.29], "AT|klagenfurt am worthersee": [46.62, 14.31], "AT|innsbruck": [47.26, 11.39], "AT|hietzing": [48.19, 16.3], "AT|hernals": [48.23, 16.27], "AT|graz": [47.07, 15.45], "AT|floridsdorf": [48.25, 16.4], "AT|favoriten": [48.16, 16.38], "AT|donaustadt": [48.23, 16.46], "AU|rockingham": [-32.28, 115.73], "AU|perth": [-31.95, 115.86], "AU|mandurah": [-32.53, 115.72], "AU|darwin": [-12.46, 130.84], "AU|bunbury": [-33.33, 115.64], "AU|adelaide": [-34.93, 138.6], "AU|townsville": [-19.27, 146.81], "AU|toowoomba": [-27.56, 151.95], "AU|sydney": [-33.87, 151.21], "AU|rockhampton": [-23.38, 150.51], "AU|reservoir": [-37.72, 145], "AU|newcastle": [-32.93, 151.78], "AU|melbourne": [-37.81, 144.96], "AU|maitland": [-32.73, 151.56], "AU|mackay": [-21.15, 149.17], "AU|launceston": [-41.44, 147.13], "AU|hobart": [-42.88, 147.33], "AU|gold coast": [-28, 153.43], "AU|geelong": [-38.15, 144.36], "AU|craigieburn": [-37.6, 144.95], "AU|wollongong": [-34.42, 150.89], "AU|canberra": [-35.28, 149.13], "AU|cairns": [-16.92, 145.77], "AU|bundaberg": [-24.87, 152.35], "AU|brisbane": [-27.47, 153.03], "AU|bendigo": [-36.76, 144.28], "AU|ballarat": [-37.57, 143.85], "AU|hervey bay": [-25.29, 152.77], "AU|logan city": [-27.64, 153.11], "AU|adelaide hills": [-34.91, 138.71], "AU|melbourne city centre": [-37.82, 144.97], "AZ|xankandi": [39.82, 46.75], "AZ|saatl": [39.93, 48.37], "AZ|nakhchivan": [39.21, 45.41], "AZ|lankaran": [38.75, 48.85], "AZ|sirvan": [39.94, 48.93], "AZ|yevlakh": [40.62, 47.15], "AZ|sumqay t": [40.59, 49.67], "AZ|qaracuxur": [40.4, 49.97], "AZ|sheki": [41.19, 47.17], "AZ|mingelchaur": [40.76, 47.06], "AZ|ganja": [40.68, 46.36], "AZ|baku": [40.38, 49.89], "AZ|bak xanov": [40.42, 49.97], "BA|zenica": [44.2, 17.9], "BA|tuzla": [44.54, 18.67], "BA|sarajevo": [43.85, 18.36], "BA|mostar": [43.34, 17.81], "BA|bihac": [44.82, 15.87], "BA|banja luka": [44.78, 17.19], "BB|bridgetown": [13.11, -59.62], "BD|thakurgaon": [26.03, 88.47], "BD|tungi": [23.89, 90.4], "BD|sylhet": [24.9, 91.87], "BD|jamalpur": [24.92, 89.95], "BD|shibganj": [25, 89.32], "BD|satkhira": [22.71, 89.07], "BD|sirajganj": [24.46, 89.71], "BD|netrakona": [24.88, 90.73], "BD|narsingdi": [23.92, 90.72], "BD|sandwip": [22.51, 91.45], "BD|shahzadpur": [24.18, 89.6], "BD|ramganj": [23.1, 90.85], "BD|rajshahi": [24.37, 88.6], "BD|pirojpur": [22.58, 89.98], "BD|patiya": [22.3, 91.98], "BD|narayanganj": [23.61, 90.5], "BD|nagarpur": [24.06, 89.88], "BD|mymensingh": [24.76, 90.41], "BD|maulavi bazar": [24.49, 91.77], "BD|lalmonirhat": [25.92, 89.45], "BD|laksham": [23.24, 91.12], "BD|comilla": [23.46, 91.19], "BD|rangpur": [25.75, 89.25], "BD|kushtia": [23.9, 89.12], "BD|joypur hat": [25.1, 89.03], "BD|ishurdi": [24.13, 89.07], "BD|habiganj": [24.38, 91.41], "BD|feni": [23.01, 91.4], "BD|raipur": [23.04, 90.77], "BD|dhaka": [23.71, 90.41], "BD|khagrachhari": [23.11, 91.97], "BD|bhairab bazar": [24.05, 90.98], "BD|bagerhat": [22.66, 89.79], "BD|narail": [23.16, 89.5], "BD|tungipara": [22.9, 89.9], "BD|sonargaon": [23.65, 90.62], "BD|sarishabari": [24.75, 89.83], "BD|palang": [23.22, 90.35], "BD|par naogaon": [24.8, 88.95], "BD|lakshmipur": [22.94, 90.83], "BD|faridpur": [23.61, 89.84], "BD|dinajpur": [25.63, 88.64], "BD|chittagong": [22.34, 91.83], "BD|satkania": [22.08, 92.05], "BD|cox s bazar": [21.44, 92.01], "BD|khulna": [22.81, 89.56], "BD|bhola": [22.69, 90.64], "BD|barisal": [22.7, 90.37], "BD|jessore": [23.17, 89.21], "BD|pabna": [24.01, 89.24], "BD|tangail": [24.25, 89.92], "BD|bogra": [24.85, 89.37], "BD|nawabganj": [24.59, 88.27], "BD|madaripur": [23.17, 90.21], "BD|sherpur": [25.02, 90.02], "BD|kishorganj": [24.44, 90.78], "BD|bibir hat": [22.68, 91.79], "BD|saidpur": [25.78, 88.89], "BD|puthia": [24.37, 88.83], "BD|natore": [24.41, 88.99], "BD|azimpur": [23.73, 90.39], "BD|paltan": [23.74, 90.41], "BD|joymontop": [23.79, 90.16], "BE|verviers": [50.59, 5.86], "BE|tournai": [50.61, 3.39], "BE|sint niklaas": [51.17, 4.14], "BE|seraing": [50.58, 5.5], "BE|roeselare": [50.95, 3.12], "BE|ostend": [51.22, 2.93], "BE|namur": [50.47, 4.87], "BE|mouscron": [50.74, 3.21], "BE|mons": [50.45, 3.95], "BE|mechelen": [51.03, 4.48], "BE|liege": [50.63, 5.57], "BE|leuven": [50.88, 4.7], "BE|la louviere": [50.49, 4.19], "BE|kortrijk": [50.83, 3.26], "BE|hasselt": [50.93, 5.34], "BE|gent": [51.05, 3.72], "BE|genk": [50.97, 5.5], "BE|deurne": [51.22, 4.47], "BE|charleroi": [50.41, 4.44], "BE|brussels": [50.85, 4.35], "BE|brugge": [51.21, 3.22], "BE|antwerpen": [51.22, 4.4], "BE|aalst": [50.94, 4.04], "BF|ouahigouya": [13.58, -2.42], "BF|ouagadougou": [12.37, -1.53], "BF|koudougou": [12.25, -2.36], "BF|bobo dioulasso": [11.18, -4.3], "BF|banfora": [10.63, -4.77], "BG|yambol": [42.48, 26.5], "BG|vratsa": [43.21, 23.56], "BG|vidin": [43.99, 22.88], "BG|veliko turnovo": [43.08, 25.63], "BG|varna": [43.22, 27.92], "BG|dobrich": [43.57, 27.83], "BG|stara zagora": [42.43, 25.64], "BG|sofia": [42.7, 23.32], "BG|sliven": [42.69, 26.33], "BG|shumen": [43.27, 26.92], "BG|ruse": [43.85, 25.95], "BG|plovdiv": [42.15, 24.75], "BG|pleven": [43.42, 24.62], "BG|pernik": [42.6, 23.03], "BG|pazardzhik": [42.2, 24.33], "BG|kardzhali": [41.65, 25.37], "BG|haskovo": [41.93, 25.56], "BG|kazanlak": [42.62, 25.4], "BG|gabrovo": [42.87, 25.33], "BG|burgas": [42.51, 27.47], "BG|blagoevgrad": [42.02, 23.1], "BG|asenovgrad": [42.02, 24.87], "BH|madinat hamad": [26.12, 50.51], "BH|dar kulayb": [26.07, 50.5], "BH|al muharraq": [26.26, 50.61], "BH|manama": [26.23, 50.59], "BH|ar rifa": [26.13, 50.56], "BI|bujumbura": [-3.38, 29.36], "BI|muyinga": [-2.85, 30.34], "BJ|save": [8.03, 2.49], "BJ|porto novo": [6.5, 2.6], "BJ|parakou": [9.34, 2.63], "BJ|ouidah": [6.36, 2.09], "BJ|nikki": [9.94, 3.21], "BJ|natitingou": [10.3, 1.38], "BJ|lokossa": [6.64, 1.72], "BJ|kandi": [11.13, 2.94], "BJ|djougou": [9.71, 1.67], "BJ|cotonou": [6.37, 2.42], "BJ|bohicon": [7.18, 2.07], "BJ|abomey calavi": [6.45, 2.36], "BJ|abomey": [7.18, 1.99], "BN|bandar seri begawan": [4.89, 114.94], "BO|yacuiba": [-22.02, -63.68], "BO|trinidad": [-14.83, -64.9], "BO|tiquipaya": [-17.34, -66.22], "BO|tarija": [-21.54, -64.73], "BO|sucre": [-19.03, -65.26], "BO|santa cruz de la sierra": [-17.79, -63.18], "BO|sacaba": [-17.4, -66.04], "BO|riberalta": [-11.01, -66.06], "BO|quillacollo": [-17.39, -66.28], "BO|potosi": [-19.58, -65.75], "BO|oruro": [-17.98, -67.15], "BO|montero": [-17.34, -63.25], "BO|la paz": [-16.5, -68.15], "BO|cochabamba": [-17.39, -66.16], "BR|vitorino freire": [-4.04, -45.24], "BR|vitoria do mearim": [-3.46, -44.87], "BR|vitoria de santo antao": [-8.12, -35.29], "BR|viseu": [-1.2, -46.14], "BR|conde": [-7.26, -34.91], "BR|vigia": [-0.86, -48.14], "BR|vicosa do ceara": [-3.56, -41.09], "BR|vicosa": [-20.75, -42.88], "BR|vicencia": [-7.66, -35.33], "BR|viana": [-20.39, -40.5], "BR|varzea alegre": [-5.35, -40.38], "BR|varjota": [-4.19, -40.48], "BR|vargem grande": [-3.54, -43.92], "BR|valenca do piaui": [-6.41, -41.75], "BR|urucurituba": [-3.13, -58.16], "BR|urucui": [-7.23, -44.56], "BR|urucara": [-2.54, -57.76], "BR|uruburetama": [-3.62, -39.51], "BR|urbano santos": [-3.21, -43.4], "BR|upanema": [-5.64, -37.26], "BR|uniao dos palmares": [-9.16, -36.03], "BR|uniao": [-4.59, -42.86], "BR|umirim": [-3.68, -39.35], "BR|umbuzeiro": [-7.7, -35.66], "BR|umarizal": [-5.99, -37.81], "BR|uirauna": [-6.52, -38.41], "BR|ubajara": [-3.85, -40.92], "BR|uaua": [-9.84, -39.48], "BR|tutoia": [-2.76, -42.27], "BR|turiacu": [-1.66, -45.37], "BR|tupanatinga": [-8.75, -37.34], "BR|tuntum": [-5.26, -44.65], "BR|tucurui": [-3.77, -49.68], "BR|tucuma": [-6.75, -51.16], "BR|triunfo": [-29.94, -51.72], "BR|trindade": [-16.65, -49.49], "BR|trairi": [-3.28, -39.27], "BR|traipu": [-9.97, -37], "BR|touros": [-5.2, -35.46], "BR|toritama": [-8.01, -36.06], "BR|tome acu": [-2.42, -48.15], "BR|timon": [-5.09, -42.84], "BR|timbiras": [-4.26, -43.94], "BR|timbauba": [-7.51, -35.32], "BR|tiangua": [-3.73, -40.99], "BR|terra santa": [-2.1, -56.49], "BR|teresina": [-5.09, -42.8], "BR|teixeira": [-7.22, -37.25], "BR|tavares": [-7.64, -37.88], "BR|sao joao dos inhamuns": [-6, -40.28], "BR|taquaritinga do norte": [-7.9, -36.04], "BR|taquarana": [-9.64, -36.5], "BR|taperoa": [-7.21, -36.83], "BR|tangara": [-6.2, -35.8], "BR|tamboril": [-4.83, -40.32], "BR|tamandare": [-8.76, -35.1], "BR|taipu": [-5.62, -35.6], "BR|tabira": [-7.59, -37.54], "BR|surubim": [-7.83, -35.75], "BR|sume": [-7.67, -36.88], "BR|sousa": [-6.76, -38.23], "BR|soure": [-0.72, -48.52], "BR|soledade": [-28.82, -52.51], "BR|solanea": [-6.75, -35.54], "BR|sobral": [-3.69, -40.35], "BR|sirinhaem": [-8.59, -35.12], "BR|simplicio mendes": [-7.85, -41.91], "BR|simoes": [-7.6, -40.82], "BR|severiano melo": [-5.78, -37.96], "BR|sertania": [-8.07, -37.26], "BR|serra talhada": [-7.99, -38.3], "BR|serra branca": [-6.53, -38.27], "BR|senador pompeu": [-5.59, -39.37], "BR|senador jose porfirio": [-2.59, -51.95], "BR|satuba": [-9.56, -35.82], "BR|sao tome": [-5.97, -36.08], "BR|sao sebastiao": [-23.76, -45.41], "BR|sao raimundo nonato": [-9.02, -42.7], "BR|sao raimundo das mangabeiras": [-7.02, -45.48], "BR|sao pedro do piaui": [-5.93, -42.72], "BR|sao paulo do potengi": [-5.89, -35.76], "BR|sao miguel do tapuio": [-5.5, -41.32], "BR|sao miguel dos campos": [-9.78, -36.09], "BR|sao miguel do guama": [-1.63, -47.48], "BR|sao miguel": [-5.47, -35.37], "BR|sao mateus do maranhao": [-4.04, -44.47], "BR|sao luis do quitunde": [-9.32, -35.56], "BR|sao luis": [-2.53, -44.3], "BR|sao lourenco da mata": [-8, -35.02], "BR|sao jose do egito": [-7.48, -37.27], "BR|sao jose do campestre": [-6.32, -35.71], "BR|sao jose do belmonte": [-7.86, -38.76], "BR|sao jose de ribamar": [-2.56, -44.05], "BR|sao jose de piranhas": [-7.12, -38.5], "BR|sao jose de mipibu": [-6.07, -35.24], "BR|sao jose da tapera": [-9.56, -37.38], "BR|sao jose da laje": [-9.01, -36.06], "BR|sao jose da coroa grande": [-8.9, -35.15], "BR|sao joaquim do monte": [-8.43, -35.8], "BR|sao joao dos patos": [-6.49, -43.7], "BR|sao joao do piaui": [-8.36, -42.25], "BR|sao joao de pirabas": [-0.77, -47.18], "BR|sao joao batista": [-27.28, -48.85], "BR|sao joao": [-8.88, -36.37], "BR|sao goncalo do amarante": [-3.61, -38.97], "BR|sao geraldo do araguaia": [-6.4, -48.55], "BR|sao felix do xingu": [-6.64, -51.99], "BR|sao domingos do maranhao": [-5.58, -44.39], "BR|sao caetano de odivelas": [-0.75, -48.02], "BR|sao bernardo": [-3.36, -42.42], "BR|sao bento": [-6.28, -37.75], "BR|sao benedito do rio preto": [-3.33, -43.53], "BR|santo antonio do taua": [-1.15, -48.13], "BR|santo antonio": [-6.31, -35.48], "BR|santa rita": [-7.11, -34.98], "BR|santarem": [-2.44, -54.71], "BR|santa quiteria do maranhao": [-3.52, -42.55], "BR|santa quiteria": [-4.33, -40.16], "BR|santana do mundau": [-9.17, -36.22], "BR|santana do matos": [-5.96, -36.66], "BR|santana do ipanema": [-9.38, -37.25], "BR|santana do acarau": [-3.46, -40.21], "BR|santa maria do para": [-1.35, -47.58], "BR|santa maria da boa vista": [-8.81, -39.83], "BR|santa luzia": [-19.77, -43.85], "BR|santa ines": [-3.67, -45.38], "BR|santa helena": [-2.23, -45.3], "BR|santa cruz do capibaribe": [-7.96, -36.2], "BR|santa cruz": [-6.23, -36.02], "BR|salinopolis": [-0.61, -47.36], "BR|salgueiro": [-8.07, -39.12], "BR|salgado de sao felix": [-7.36, -35.44], "BR|russas": [-4.94, -37.98], "BR|rio tinto": [-6.8, -35.08], "BR|rio largo": [-9.48, -35.85], "BR|rio formoso": [-8.67, -35.16], "BR|ribeirao": [-8.51, -35.38], "BR|riachao": [-7.36, -46.62], "BR|reriutaba": [-4.14, -40.58], "BR|remigio": [-6.95, -35.78], "BR|regeneracao": [-6.23, -42.69], "BR|redencao": [-8.03, -50.03], "BR|recife": [-8.05, -34.88], "BR|raposa": [-6.52, -44.18], "BR|quixere": [-5.07, -37.99], "BR|quixeramobim": [-5.2, -39.29], "BR|quixada": [-4.97, -39.02], "BR|quipapa": [-8.83, -36.01], "BR|quebrangulo": [-9.32, -36.47], "BR|puxinana": [-7.16, -35.96], "BR|princesa isabel": [-7.74, -37.99], "BR|presidente dutra": [-5.29, -44.49], "BR|prainha": [-1.8, -53.48], "BR|santana": [-0.06, -51.18], "BR|porto franco": [-6.34, -47.4], "BR|porto de moz": [-1.75, -52.24], "BR|porto da folha": [-9.92, -37.28], "BR|porto calvo": [-9.04, -35.4], "BR|porto": [-3.89, -42.71], "BR|portel": [-1.94, -50.82], "BR|pombos": [-8.14, -35.4], "BR|pombal": [-6.77, -37.8], "BR|poco das trincheiras": [-9.31, -37.29], "BR|poco branco": [-5.62, -35.66], "BR|pocinhos": [-7.08, -36.06], "BR|pocao de pedras": [-4.67, -44.85], "BR|pitimbu": [-7.47, -34.81], "BR|pirpirituba": [-6.78, -35.5], "BR|piripiri": [-4.27, -41.78], "BR|pirapemas": [-3.73, -44.22], "BR|piracuruca": [-3.93, -41.71], "BR|pio xii": [-3.83, -45.15], "BR|pio ix": [-6.84, -40.58], "BR|pinheiro": [-2.52, -45.08], "BR|pindare mirim": [-3.61, -45.34], "BR|pimenteiras": [-6.25, -41.42], "BR|pilar": [-9.6, -35.96], "BR|picui": [-6.51, -36.35], "BR|picos": [-7.08, -41.47], "BR|pianco": [-7.2, -37.93], "BR|petrolina": [-9.4, -40.5], "BR|jatoba": [-9.18, -38.27], "BR|pesqueira": [-8.36, -36.7], "BR|pentecoste": [-3.79, -39.27], "BR|pendencias": [-5.26, -36.72], "BR|penalva": [-3.29, -45.17], "BR|pedro velho": [-6.44, -35.22], "BR|pedro ii": [-4.42, -41.46], "BR|pedras de fogo": [-7.4, -35.12], "BR|pedra branca": [-5.45, -39.72], "BR|pedra": [-8.5, -36.94], "BR|paulo ramos": [-4.22, -45.18], "BR|paulo afonso": [-9.41, -38.21], "BR|paulista": [-7.94, -34.87], "BR|patu": [-6.11, -37.64], "BR|patos": [-7.02, -37.28], "BR|pastos bons": [-6.6, -44.08], "BR|passira": [-7.99, -35.58], "BR|passagem franca": [-6.18, -43.78], "BR|parnarama": [-5.68, -43.09], "BR|parnamirim": [-5.92, -35.26], "BR|parnaiba": [-2.9, -41.78], "BR|parintins": [-2.63, -56.74], "BR|parelhas": [-6.69, -36.66], "BR|parambu": [-6.21, -40.69], "BR|paraipaba": [-3.44, -39.15], "BR|paraibano": [-6.43, -43.98], "BR|paragominas": [-2.97, -47.48], "BR|paracuru": [-3.41, -39.03], "BR|pao de acucar": [-9.75, -37.44], "BR|palmeirais": [-5.98, -43.06], "BR|palmares": [-8.68, -35.59], "BR|pacatuba": [-3.98, -38.62], "BR|pacajus": [-4.17, -38.46], "BR|ouricuri": [-7.88, -40.08], "BR|ourem": [-1.55, -47.11], "BR|oros": [-6.24, -38.91], "BR|orobo": [-7.74, -35.6], "BR|oriximina": [-1.77, -55.87], "BR|olivenca": [-9.52, -37.19], "BR|olinda": [-8.01, -34.86], "BR|oeiras do para": [-2, -49.85], "BR|oeiras": [-7.03, -42.13], "BR|ocara": [-4.49, -38.6], "BR|obidos": [-1.92, -55.52], "BR|novo oriente": [-5.53, -40.77], "BR|novo lino": [-8.91, -35.65], "BR|nova russas": [-4.71, -40.56], "BR|nova olinda do norte": [-3.89, -59.1], "BR|nova floresta": [-6.46, -36.2], "BR|nova cruz": [-6.48, -35.43], "BR|nisia floresta": [-6.09, -35.21], "BR|nhamunda": [-2.19, -56.71], "BR|nazare da mata": [-7.74, -35.23], "BR|natuba": [-7.64, -35.55], "BR|natal": [-5.79, -35.21], "BR|murici": [-9.31, -35.94], "BR|mulungu": [-7.02, -35.46], "BR|muana": [-1.53, -49.22], "BR|morros": [-9.45, -46.3], "BR|moreno": [-8.12, -35.09], "BR|morada nova": [-5.11, -38.37], "BR|montes altos": [-5.83, -47.07], "BR|monteiro": [-7.89, -37.12], "BR|monte alegre": [-2, -54.08], "BR|montanhas": [-6.49, -35.29], "BR|monsenhor gil": [-5.56, -42.61], "BR|moncao": [-3.49, -45.25], "BR|mombaca": [-5.74, -39.63], "BR|moju": [-1.88, -48.77], "BR|mogeiro": [-7.3, -35.48], "BR|mossoro": [-5.19, -37.34], "BR|mocajuba": [-2.58, -49.51], "BR|missao velha": [-7.25, -39.14], "BR|mirador": [-6.37, -44.36], "BR|miracema do tocantins": [-9.57, -48.39], "BR|minador do negrao": [-9.31, -36.86], "BR|milagres": [-7.31, -38.95], "BR|miguel alves": [-4.17, -42.9], "BR|messias": [-9.38, -35.84], "BR|mazagao": [-0.11, -51.29], "BR|maues": [-3.38, -57.72], "BR|matriz de camaragibe": [-9.15, -35.53], "BR|matinha": [-3.1, -45.03], "BR|matias olimpio": [-3.72, -42.56], "BR|mata grande": [-9.12, -37.73], "BR|massaranduba": [-7.2, -35.79], "BR|maribondo": [-9.58, -36.31], "BR|mari": [-7.06, -35.32], "BR|marechal deodoro": [-9.71, -35.9], "BR|marco": [-3.12, -40.15], "BR|marapanim": [-0.72, -47.7], "BR|maraial": [-8.78, -35.81], "BR|maragogi": [-9.01, -35.22], "BR|maracanau": [-3.88, -38.63], "BR|maracana": [-0.77, -47.45], "BR|maracacume": [-2.04, -45.96], "BR|maraba": [-5.38, -49.13], "BR|manaira": [-7.71, -38.15], "BR|mamanguape": [-6.84, -35.13], "BR|major isidoro": [-9.53, -36.98], "BR|maceio": [-9.67, -35.74], "BR|macau": [-5.11, -36.63], "BR|macaparana": [-7.55, -35.45], "BR|macapa": [0.04, -51.07], "BR|macaiba": [-5.86, -35.35], "BR|luzilandia": [-3.46, -42.37], "BR|luis correia": [-2.88, -41.67], "BR|limoeiro do norte": [-5.15, -38.1], "BR|limoeiro do ajuru": [-1.9, -49.38], "BR|limoeiro de anadia": [-9.74, -36.5], "BR|limoeiro": [-7.87, -35.45], "BR|lavras da mangabeira": [-6.75, -38.96], "BR|lajedo": [-8.66, -36.32], "BR|lago da pedra": [-4.29, -45.24], "BR|lagoa seca": [-7.17, -35.85], "BR|lagoa nova": [-6.1, -36.48], "BR|lagoa do itaenga": [-7.94, -35.29], "BR|lagoa da canoa": [-9.83, -36.74], "BR|juruti": [-2.15, -56.09], "BR|juru": [-7.54, -37.82], "BR|juripiranga": [-7.37, -35.24], "BR|junqueiro": [-9.93, -36.48], "BR|jundia": [-8.93, -35.57], "BR|jucurutu": [-6.03, -37.02], "BR|jucas": [-6.53, -39.53], "BR|juazeiro do norte": [-7.21, -39.32], "BR|juazeirinho": [-6.82, -38.05], "BR|jua dos vieiras": [-3.53, -41.3], "BR|jose de freitas": [-4.76, -42.58], "BR|joaquim nabuco": [-8.62, -35.53], "BR|joao pessoa": [-7.11, -34.86], "BR|joao camara": [-5.54, -35.82], "BR|joao alfredo": [-7.86, -35.59], "BR|girau do ponciano": [-9.88, -36.83], "BR|jardim do serido": [-6.58, -36.77], "BR|jardim de piranhas": [-6.38, -37.35], "BR|jardim": [-21.48, -56.14], "BR|jaicos": [-7.36, -41.14], "BR|jaguaruana": [-4.83, -37.78], "BR|jaguaribe": [-5.89, -38.62], "BR|jacareacanga": [-6.22, -57.75], "BR|jacarau": [-6.61, -35.29], "BR|jaboatao": [-8.18, -35], "BR|itupiranga": [-5.13, -49.33], "BR|itaueira": [-7.6, -43.03], "BR|itatuba": [-7.37, -35.63], "BR|itaquitinga": [-7.67, -35.1], "BR|itacoatiara": [-3.14, -58.44], "BR|itaporanga": [-7.3, -38.15], "BR|itapissuma": [-7.78, -34.89], "BR|itapipoca": [-3.49, -39.58], "BR|itapecuru mirim": [-3.39, -44.36], "BR|itapage": [-3.69, -39.59], "BR|itamaraca": [-7.75, -34.83], "BR|itaituba": [-4.28, -55.98], "BR|itaitinga": [-3.97, -38.53], "BR|itainopolis": [-7.45, -41.48], "BR|itaiba": [-8.95, -37.42], "BR|itabaiana": [-10.68, -37.43], "BR|irituia": [-1.77, -47.44], "BR|iraucuba": [-3.75, -39.78], "BR|ipueiras": [-7.03, -40.45], "BR|ipubi": [-7.65, -40.15], "BR|ipu": [-4.32, -40.71], "BR|ipojuca": [-8.4, -35.06], "BR|ipanguacu": [-5.5, -36.85], "BR|inhuma": [-6.67, -41.71], "BR|inhapi": [-9.22, -37.75], "BR|inga": [-7.28, -35.6], "BR|independencia": [-5.4, -40.31], "BR|imperatriz": [-5.53, -47.49], "BR|imaculada": [-7.39, -37.51], "BR|iguatu": [-6.36, -39.3], "BR|igarape miri": [-1.97, -48.96], "BR|igarape acu": [-1.13, -47.62], "BR|igarassu": [-7.83, -34.91], "BR|igaci": [-9.54, -36.63], "BR|ico": [-6.4, -38.86], "BR|icatu": [-2.78, -44.07], "BR|ibimirim": [-8.54, -37.69], "BR|ibiapina": [-3.92, -40.89], "BR|ibateguara": [-8.97, -35.94], "BR|humberto de campos": [-2.6, -43.46], "BR|horizonte": [-4.1, -38.48], "BR|hidrolandia": [-4.41, -40.44], "BR|gurupa": [-1.4, -51.64], "BR|gurinhem": [-7.12, -35.42], "BR|guaraciaba do norte": [-4.17, -40.75], "BR|guarabira": [-6.85, -35.49], "BR|guajara": [-2.97, -57.67], "BR|guaiuba": [-4.04, -38.64], "BR|guabiraba": [-8.42, -35.67], "BR|gravata": [-8.2, -35.56], "BR|granja": [-3.12, -40.83], "BR|grajau": [-5.82, -46.14], "BR|governador dix sept rosado": [-5.46, -37.52], "BR|goianinha": [-6.26, -35.21], "BR|goiana": [-7.56, -35], "BR|gloria do goita": [-8, -35.29], "BR|gilbues": [-9.83, -45.34], "BR|gararu": [-9.97, -37.08], "BR|garanhuns": [-8.88, -36.5], "BR|gameleira": [-8.58, -35.39], "BR|fortuna": [-5.73, -44.16], "BR|fortaleza": [-3.72, -38.54], "BR|forquilha": [-3.8, -40.26], "BR|floriano": [-6.77, -43.02], "BR|floresta": [-8.6, -38.57], "BR|flores": [-7.87, -37.97], "BR|flexeiras": [-9.2, -35.78], "BR|feira nova": [-7.95, -35.39], "BR|farias brito": [-6.93, -39.57], "BR|fagundes": [-7.35, -35.77], "BR|exu": [-7.51, -39.72], "BR|eusebio": [-3.89, -38.45], "BR|extremoz": [-5.71, -35.31], "BR|estreito": [-5.78, -43.25], "BR|esperantinopolis": [-4.87, -44.71], "BR|esperantina": [-3.9, -42.23], "BR|esperanca": [-7.03, -35.86], "BR|escada": [-8.36, -35.22], "BR|elesbao veloso": [-6.2, -42.14], "BR|dona ines": [-6.61, -35.63], "BR|dom pedro": [-5.04, -44.44], "BR|dois riachos": [-9.39, -37.1], "BR|desterro": [-7.29, -37.09], "BR|demerval lobao": [-5.36, -42.68], "BR|delmiro gouveia": [-9.39, -38], "BR|custodia": [-8.09, -37.64], "BR|cururupu": [-1.83, -44.87], "BR|curuca": [-0.73, -47.85], "BR|currais novos": [-6.26, -36.52], "BR|curaca": [-8.99, -39.91], "BR|cupira": [-8.62, -35.95], "BR|cumaru": [-8.01, -35.7], "BR|cuite": [-6.48, -36.15], "BR|cruz do espirito santo": [-7.14, -35.09], "BR|cruz": [-2.92, -40.18], "BR|crato": [-7.23, -39.41], "BR|crateus": [-5.18, -40.68], "BR|coroata": [-4.13, -44.12], "BR|coremas": [-7.01, -37.95], "BR|coreau": [-3.53, -40.66], "BR|condado": [-7.59, -35.11], "BR|conceicao do araguaia": [-8.26, -49.27], "BR|colonia leopoldina": [-8.91, -35.72], "BR|colinas": [-6.03, -44.25], "BR|coite do noia": [-9.63, -36.58], "BR|coelho neto": [-4.26, -43.01], "BR|codo": [-4.46, -43.89], "BR|cocal": [-28.6, -49.33], "BR|chorozinho": [-4.3, -38.5], "BR|chapadinha": [-3.74, -43.36], "BR|cha grande": [-8.24, -35.46], "BR|cerro cora": [-6.05, -36.35], "BR|cedro": [-6.61, -39.06], "BR|ceara mirim": [-5.63, -35.43], "BR|caxias": [-4.86, -43.36], "BR|caucaia": [-3.74, -38.65], "BR|catole do rocha": [-6.34, -37.75], "BR|catende": [-8.67, -35.72], "BR|castelo do piaui": [-5.32, -41.55], "BR|castanhal": [-1.29, -47.93], "BR|cascavel": [-24.96, -53.46], "BR|carutapera": [-1.19, -46.02], "BR|caruaru": [-8.28, -35.98], "BR|carpina": [-7.85, -35.25], "BR|carolina": [-7.34, -47.46], "BR|carnaiba": [-8.7, -37.67], "BR|caririacu": [-7.04, -39.28], "BR|carire": [-3.95, -40.47], "BR|careiro da varzea": [-3.2, -59.83], "BR|caraubas": [-5.79, -37.56], "BR|capoeiras": [-8.73, -36.63], "BR|capitao poco": [-1.75, -47.06], "BR|capela": [-10.5, -37.05], "BR|capanema": [-1.2, -47.18], "BR|canto do buriti": [-8.11, -42.94], "BR|cantanhede": [-3.63, -44.38], "BR|caninde de sao francisco": [-9.66, -37.79], "BR|caninde": [-4.36, -39.31], "BR|canhotinho": [-8.88, -36.19], "BR|canguaretama": [-6.38, -35.13], "BR|candido mendes": [-1.45, -45.72], "BR|campos sales": [-7.07, -40.38], "BR|campo maior": [-4.83, -42.17], "BR|campo alegre": [-9.78, -36.35], "BR|campina grande": [-7.23, -35.88], "BR|camocim de sao felix": [-8.36, -35.76], "BR|camocim": [-2.9, -40.84], "BR|cameta": [-2.24, -49.5], "BR|cajueiro": [-9.72, -36.45], "BR|cajazeiras": [-6.89, -38.56], "BR|caico": [-6.46, -37.1], "BR|caetes": [-8.77, -36.62], "BR|cacimbinhas": [-9.4, -36.99], "BR|cacimba de dentro": [-6.64, -35.79], "BR|cachoeirinha": [-29.95, -51.09], "BR|cabrobo": [-8.51, -39.31], "BR|cabo": [-8.28, -35.03], "BR|cabedelo": [-6.98, -34.83], "BR|caapora": [-7.52, -34.91], "BR|buriti dos lopes": [-3.17, -41.87], "BR|buriti bravo": [-5.84, -43.83], "BR|bujaru": [-1.51, -48.04], "BR|buique": [-8.62, -37.16], "BR|breves": [-1.68, -50.48], "BR|brejo santo": [-7.49, -38.99], "BR|brejo da madre de deus": [-8.15, -36.37], "BR|brejo": [-3.68, -42.75], "BR|brejinho": [-6.19, -35.36], "BR|braganca": [-1.05, -46.77], "BR|borba": [-4.39, -59.59], "BR|boqueirao": [-7.48, -36.13], "BR|bonito": [-21.12, -56.48], "BR|bom jesus": [-9.07, -44.36], "BR|bom jardim": [-7.8, -35.59], "BR|bom conselho": [-9.17, -36.68], "BR|boa viagem": [-5.13, -39.73], "BR|bezerros": [-8.23, -35.8], "BR|bequimao": [-2.45, -44.78], "BR|benevides": [-1.36, -48.24], "BR|beneditinos": [-5.45, -42.37], "BR|belo jardim": [-8.34, -36.42], "BR|belem do brejo do cruz": [-6.19, -37.54], "BR|belem de sao francisco": [-8.75, -38.97], "BR|belem": [-1.46, -48.5], "BR|bela cruz": [-3.05, -40.17], "BR|beberibe": [-4.18, -38.13], "BR|bayeux": [-7.12, -34.93], "BR|baturite": [-4.33, -38.88], "BR|batalha": [-9.68, -37.12], "BR|barroquinha": [-3.02, -41.14], "BR|barro": [-6.72, -38.87], "BR|barreiros": [-8.82, -35.19], "BR|barreirinhas": [-2.76, -42.83], "BR|barreirinha": [-2.79, -57.07], "BR|barras": [-4.24, -42.29], "BR|barra do corda": [-5.51, -45.24], "BR|barra de santo antonio": [-9.4, -35.51], "BR|barcarena": [-1.51, -48.63], "BR|barbalha": [-7.31, -39.3], "BR|barauna": [-5.08, -37.62], "BR|bananeiras": [-6.75, -35.63], "BR|balsas": [-7.53, -46.04], "BR|baiao": [-2.79, -49.67], "BR|bacabal": [-4.29, -44.79], "BR|autazes": [-3.58, -59.13], "BR|aurora": [-6.94, -38.97], "BR|augusto correa": [-1.02, -46.63], "BR|atalaia": [-9.5, -36.02], "BR|assare": [-6.87, -39.87], "BR|aroeiras": [-7.55, -35.71], "BR|ares": [-6.19, -35.16], "BR|areia branca": [-4.96, -37.14], "BR|areia": [-6.96, -35.69], "BR|arcoverde": [-8.42, -37.05], "BR|araruna": [-6.56, -35.74], "BR|araripina": [-7.58, -40.5], "BR|araripe": [-7.21, -40.14], "BR|arari": [-3.45, -44.78], "BR|arara": [-6.83, -35.76], "BR|arapiraca": [-9.75, -36.66], "BR|araioses": [-2.89, -41.9], "BR|araguaina": [-7.19, -48.21], "BR|aracoiaba": [-4.37, -38.81], "BR|aracati": [-4.56, -37.77], "BR|aquiraz": [-3.9, -38.39], "BR|apodi": [-5.66, -37.8], "BR|angicos": [-5.67, -36.6], "BR|ananindeua": [-1.37, -48.37], "BR|anajatuba": [-3.26, -44.62], "BR|anadia": [-9.68, -36.3], "BR|amontada": [-3.36, -39.83], "BR|amarante do maranhao": [-5.57, -46.74], "BR|amarante": [-6.24, -42.85], "BR|amaraji": [-8.38, -35.45], "BR|altos": [-5.04, -42.46], "BR|alto longa": [-5.25, -42.21], "BR|altinho": [-8.49, -36.06], "BR|altamira": [-3.2, -52.21], "BR|almeirim": [-1.52, -52.58], "BR|alhandra": [-7.44, -34.91], "BR|alexandria": [-6.41, -38.02], "BR|alenquer": [-1.94, -54.74], "BR|alcantara": [-2.4, -44.42], "BR|alagoinha": [-6.95, -35.54], "BR|alagoa nova": [-7.07, -35.76], "BR|alagoa grande": [-7.16, -35.63], "BR|aguas belas": [-9.11, -37.12], "BR|agua preta": [-8.71, -35.53], "BR|agua branca": [-5.89, -42.64], "BR|agrestina": [-8.46, -35.94], "BR|afua": [-0.16, -50.39], "BR|afonso bezerra": [-5.5, -36.51], "BR|afogados da ingazeira": [-7.75, -37.64], "BR|acu": [-5.58, -36.91], "BR|acopiara": [-6.1, -39.45], "BR|acarau": [-2.89, -40.12], "BR|acara": [-1.96, -48.2], "BR|abreu e lima": [-7.91, -34.9], "BR|abaetetuba": [-1.72, -48.88], "BR|xique xique": [-10.82, -42.73], "BR|chavantes": [-23.04, -49.71], "BR|xanxere": [-26.88, -52.4], "BR|votuporanga": [-20.42, -49.97], "BR|votorantim": [-23.55, -47.44], "BR|volta redonda": [-22.52, -44.1], "BR|vitoria da conquista": [-14.87, -40.84], "BR|vitoria": [-20.32, -40.34], "BR|visconde do rio branco": [-21.01, -42.84], "BR|viradouro": [-20.87, -48.3], "BR|vinhedo": [-23.03, -46.98], "BR|vila velha": [-20.33, -40.29], "BR|videira": [-27.01, -51.15], "BR|vianopolis": [-16.74, -48.52], "BR|viamao": [-30.08, -51.02], "BR|vespasiano": [-19.69, -43.92], "BR|veranopolis": [-28.94, -51.55], "BR|vera cruz": [-12.63, -41.03], "BR|wenceslau braz": [-23.87, -49.8], "BR|venancio aires": [-29.61, -52.19], "BR|vazante": [-17.99, -46.91], "BR|vassouras": [-22.4, -43.66], "BR|varzelandia": [-15.7, -44.03], "BR|varzea paulista": [-23.21, -46.83], "BR|varzea grande": [-15.65, -56.13], "BR|varzea da palma": [-17.6, -44.73], "BR|varginha": [-21.55, -45.43], "BR|vargem grande do sul": [-21.83, -46.89], "BR|vargem alta": [-20.67, -41.01], "BR|valparaiso": [-21.23, -50.87], "BR|valinhos": [-22.97, -47], "BR|valente": [-11.41, -39.46], "BR|valenca": [-13.37, -39.07], "BR|vacaria": [-28.51, -50.93], "BR|urussanga": [-28.52, -49.32], "BR|urupes": [-21.2, -49.29], "BR|uruguaiana": [-29.75, -57.09], "BR|urucuca": [-14.59, -39.28], "BR|uruana": [-15.5, -49.68], "BR|uruacu": [-14.52, -49.14], "BR|uniao da vitoria": [-26.23, -51.09], "BR|unai": [-16.36, -46.91], "BR|una": [-15.29, -39.08], "BR|umuarama": [-23.77, -53.32], "BR|umbauba": [-11.38, -37.66], "BR|uberlandia": [-18.92, -48.28], "BR|uberaba": [-19.75, -47.93], "BR|ubatuba": [-23.43, -45.07], "BR|ubata": [-14.21, -39.53], "BR|ubaitaba": [-14.31, -39.32], "BR|ubaira": [-13.27, -39.66], "BR|uba": [-21.12, -42.94], "BR|turmalina": [-17.29, -42.73], "BR|tupi paulista": [-21.38, -51.57], "BR|tupancireta": [-29.08, -53.84], "BR|tupaciguara": [-18.59, -48.7], "BR|tupa": [-21.93, -50.51], "BR|tucano": [-10.96, -38.79], "BR|tubarao": [-28.47, -49.01], "BR|tres rios": [-22.12, -43.21], "BR|tres pontas": [-21.37, -45.51], "BR|tres passos": [-27.46, -53.93], "BR|tres lagoas": [-20.79, -51.7], "BR|tres de maio": [-27.77, -54.24], "BR|tres coroas": [-29.52, -50.78], "BR|tres coracoes": [-21.7, -45.25], "BR|tres barras": [-26.11, -50.32], "BR|tremembe": [-22.96, -45.55], "BR|tremedal": [-14.98, -41.41], "BR|tramandai": [-29.98, -50.13], "BR|torres": [-29.34, -49.73], "BR|tomar do geru": [-11.37, -37.84], "BR|toledo": [-24.71, -53.74], "BR|tocantins": [-21.17, -43.02], "BR|tobias barreto": [-11.18, -38], "BR|tiradentes": [-21.11, -44.18], "BR|timoteo": [-19.58, -42.65], "BR|timbo": [-26.82, -49.27], "BR|tijucas": [-27.24, -48.63], "BR|tiete": [-23.1, -47.71], "BR|tibagi": [-24.51, -50.41], "BR|teutonia": [-29.45, -51.81], "BR|terra roxa": [-23.86, -50.03], "BR|terra rica": [-22.71, -52.62], "BR|terra nova": [-12.37, -40.67], "BR|terra boa": [-23.77, -52.44], "BR|teresopolis": [-22.42, -42.98], "BR|terenos": [-20.44, -54.86], "BR|teofilo otoni": [-17.86, -41.51], "BR|teodoro sampaio": [-22.53, -52.17], "BR|telemaco borba": [-24.32, -50.62], "BR|taubate": [-23.03, -45.56], "BR|tatui": [-23.36, -47.86], "BR|taruma": [-22.75, -50.58], "BR|taquarituba": [-23.53, -49.24], "BR|taquaritinga": [-21.41, -48.5], "BR|taquari": [-29.8, -51.86], "BR|taquara": [-29.65, -50.78], "BR|tapiramuta": [-11.85, -40.79], "BR|tapes": [-30.67, -51.4], "BR|tapejara": [-28.07, -52.01], "BR|tanhacu": [-14.02, -41.25], "BR|tangua": [-22.73, -42.71], "BR|tanabi": [-20.63, -49.65], "BR|tambau": [-21.7, -47.27], "BR|taiobeiras": [-15.81, -42.23], "BR|taguatinga": [-12.4, -46.44], "BR|taboao da serra": [-23.63, -46.79], "BR|tabatinga": [-4.23, -69.94], "BR|suzano": [-23.54, -46.31], "BR|sumare": [-22.82, -47.27], "BR|sorocaba": [-23.5, -47.46], "BR|sombrio": [-29.11, -49.62], "BR|socorro": [-22.59, -46.53], "BR|sobradinho": [-12.83, -39.1], "BR|siqueira campos": [-23.69, -49.83], "BR|simao dias": [-10.74, -37.81], "BR|silvania": [-16.66, -48.61], "BR|silva jardim": [-22.65, -42.39], "BR|sidrolandia": [-20.93, -54.96], "BR|sideropolis": [-28.6, -49.42], "BR|severinia": [-20.81, -48.8], "BR|sete lagoas": [-19.47, -44.25], "BR|sertaozinho": [-21.14, -47.99], "BR|sertanopolis": [-23.06, -51.04], "BR|serro": [-18.6, -43.38], "BR|serrinha": [-11.66, -39.01], "BR|serra negra": [-22.61, -46.7], "BR|serrana": [-21.21, -47.6], "BR|serra": [-20.13, -40.31], "BR|seropedica": [-22.74, -43.71], "BR|senhor do bonfim": [-10.46, -40.19], "BR|senges": [-24.11, -49.46], "BR|senador canedo": [-16.71, -49.09], "BR|seabra": [-12.42, -41.77], "BR|schroeder": [-26.41, -49.07], "BR|saubara": [-12.74, -38.77], "BR|sarzedo": [-20.04, -44.14], "BR|sarandi": [-23.44, -51.87], "BR|saquarema": [-22.92, -42.51], "BR|sapucaia": [-29.83, -51.15], "BR|sapiranga": [-29.64, -51.01], "BR|sao vicente": [-23.96, -46.39], "BR|sao simao": [-21.48, -47.55], "BR|sao sepe": [-30.16, -53.57], "BR|sao sebastiao do passe": [-12.51, -38.5], "BR|sao sebastiao do paraiso": [-20.92, -46.99], "BR|sao sebastiao do cai": [-29.59, -51.38], "BR|sao roque": [-23.53, -47.14], "BR|sao pedro do sul": [-29.62, -54.18], "BR|sao pedro da aldeia": [-22.84, -42.1], "BR|sao pedro": [-22.55, -47.91], "BR|sao paulo": [-23.55, -46.64], "BR|sao miguel do iguacu": [-25.35, -54.24], "BR|sao miguel do araguaia": [-13.27, -50.16], "BR|sao mateus do sul": [-25.87, -50.38], "BR|sao mateus": [-18.72, -39.86], "BR|sao marcos": [-28.97, -51.07], "BR|sao manuel": [-22.73, -48.57], "BR|sao luiz gonzaga": [-28.41, -54.96], "BR|sao luis de montes belos": [-16.52, -50.37], "BR|sao lourenco do sul": [-31.37, -51.98], "BR|sao lourenco do oeste": [-26.36, -52.85], "BR|sao lourenco da serra": [-23.85, -46.94], "BR|sao lourenco": [-22.12, -45.05], "BR|sao leopoldo": [-29.76, -51.15], "BR|sao jose dos pinhais": [-25.53, -49.21], "BR|sao jose dos campos": [-23.18, -45.89], "BR|sao jose do rio preto": [-20.82, -49.38], "BR|sao jose do rio pardo": [-21.6, -46.89], "BR|sao jose do calcado": [-21.03, -41.65], "BR|sao jose": [-28.21, -49.16], "BR|sao joaquim de bicas": [-20.05, -44.27], "BR|sao joaquim da barra": [-20.58, -47.85], "BR|sao joaquim": [-28.29, -49.93], "BR|sao joao nepomuceno": [-21.54, -43.01], "BR|sao joao evangelista": [-18.55, -42.76], "BR|sao joao do paraiso": [-15.31, -42.01], "BR|sao joao de meriti": [-22.8, -43.37], "BR|sao joao del rei": [-21.14, -44.26], "BR|sao joao da ponte": [-15.93, -44.01], "BR|sao joao da boa vista": [-21.97, -46.8], "BR|sao joao da barra": [-21.64, -41.05], "BR|sao jeronimo": [-29.96, -51.72], "BR|sao gotardo": [-19.31, -46.05], "BR|sao goncalo dos campos": [-12.43, -38.97], "BR|sao goncalo do sapucai": [-21.89, -45.6], "BR|sao goncalo": [-22.83, -43.05], "BR|sao gabriel": [-30.34, -54.32], "BR|sao francisco do sul": [-26.24, -48.64], "BR|sao francisco do conde": [-12.63, -38.68], "BR|sao francisco de paula": [-29.45, -50.58], "BR|sao francisco de assis": [-29.55, -55.13], "BR|sao francisco": [-15.95, -44.86], "BR|sao fidelis": [-21.65, -41.75], "BR|sao felipe": [-14.84, -41.39], "BR|sao domingos do prata": [-19.86, -42.97], "BR|sao domingos": [-13.4, -46.32], "BR|sao desiderio": [-12.36, -44.97], "BR|sao cristovao": [-11.01, -37.21], "BR|sao carlos": [-22.02, -47.89], "BR|sao caetano do sul": [-23.62, -46.55], "BR|sao borja": [-28.66, -56], "BR|sao bernardo do campo": [-23.69, -46.56], "BR|sao bento do sul": [-26.25, -49.38], "BR|santos dumont": [-21.46, -43.55], "BR|santos": [-23.96, -46.33], "BR|santo estevao": [-12.43, -39.25], "BR|santo augusto": [-27.85, -53.78], "BR|santo antonio do sudoeste": [-26.07, -53.73], "BR|santo antonio do monte": [-20.09, -45.29], "BR|santo antonio do leverger": [-15.87, -56.08], "BR|santo antonio do amparo": [-20.95, -44.92], "BR|santo antonio de posse": [-22.61, -46.92], "BR|santo antonio de padua": [-21.54, -42.18], "BR|santo antonio de jesus": [-12.97, -39.26], "BR|santo antonio da platina": [-23.29, -50.08], "BR|santo angelo": [-28.3, -54.26], "BR|santo andre": [-23.66, -46.54], "BR|santo anastacio": [-21.84, -51.61], "BR|santo amaro das brotas": [-10.79, -37.05], "BR|santo amaro da imperatriz": [-27.69, -48.78], "BR|santo amaro": [-12.55, -38.71], "BR|santiago": [-29.19, -54.87], "BR|santa vitoria do palmar": [-33.52, -53.37], "BR|santa vitoria": [-18.84, -50.12], "BR|santa terezinha": [-10.47, -50.51], "BR|santa teresa": [-19.94, -40.6], "BR|santa rosa de viterbo": [-21.47, -47.36], "BR|santa rosa": [-27.87, -54.48], "BR|santa rita do sapucai": [-22.25, -45.7], "BR|santa rita do passa quatro": [-21.71, -47.48], "BR|santana do paraiso": [-19.36, -42.57], "BR|santana do livramento": [-30.89, -55.53], "BR|santana de parnaiba": [-23.44, -46.92], "BR|santa maria do suacui": [-18.19, -42.41], "BR|santa maria da vitoria": [-13.39, -44.2], "BR|santa maria": [-29.68, -53.81], "BR|santaluz": [-11.26, -39.37], "BR|santa leopoldina": [-20.1, -40.53], "BR|santa isabel": [-23.32, -46.22], "BR|santa helena de goias": [-17.81, -50.6], "BR|santa gertrudes": [-22.46, -47.53], "BR|santa fe do sul": [-20.21, -50.93], "BR|santa cruz do sul": [-29.72, -52.43], "BR|santa cruz do rio pardo": [-22.9, -49.63], "BR|santa cruz das palmeiras": [-21.83, -47.25], "BR|santa cruz cabralia": [-16.28, -39.02], "BR|santa cecilia": [-26.96, -50.43], "BR|santa branca": [-23.4, -45.88], "BR|santa barbara d oeste": [-22.75, -47.41], "BR|santa adelia": [-21.24, -48.8], "BR|sananduva": [-27.95, -51.81], "BR|salvador": [-12.97, -38.51], "BR|salto de pirapora": [-23.65, -47.57], "BR|salto": [-23.2, -47.29], "BR|salinas": [-16.17, -42.29], "BR|salgado": [-11.03, -37.47], "BR|sacramento": [-19.87, -47.44], "BR|sabinopolis": [-18.67, -43.08], "BR|ruy barbosa": [-12.28, -40.49], "BR|rubiataba": [-15.16, -49.8], "BR|rosario oeste": [-14.84, -56.43], "BR|rosario do sul": [-30.26, -54.91], "BR|rondonopolis": [-16.47, -54.64], "BR|rolante": [-29.65, -50.58], "BR|rolandia": [-23.31, -51.37], "BR|rodeio": [-26.92, -49.37], "BR|rio verde de mato grosso": [-18.92, -54.84], "BR|rio verde": [-17.8, -50.93], "BR|rio tavares": [-27.65, -48.47], "BR|rio real": [-11.48, -37.93], "BR|rio pomba": [-21.27, -43.18], "BR|rio piracicaba": [-19.93, -43.17], "BR|rio pardo de minas": [-15.61, -42.54], "BR|rio pardo": [-29.99, -52.38], "BR|rio novo do sul": [-20.86, -40.94], "BR|rio novo": [-21.48, -43.13], "BR|rio negro": [-26.11, -49.8], "BR|rio negrinho": [-26.25, -49.52], "BR|riolandia": [-19.98, -49.68], "BR|rio grande da serra": [-23.74, -46.4], "BR|rio grande": [-32.03, -52.1], "BR|rio do sul": [-27.21, -49.64], "BR|rio de janeiro": [-22.91, -43.18], "BR|rio das pedras": [-22.84, -47.61], "BR|rio das ostras": [-22.53, -41.94], "BR|rio claro": [-22.41, -47.56], "BR|rio casca": [-20.23, -42.65], "BR|rio brilhante": [-21.8, -54.55], "BR|rio branco do sul": [-25.19, -49.31], "BR|rio bonito": [-22.71, -42.61], "BR|rio bananal": [-19.26, -40.33], "BR|ribeiropolis": [-10.54, -37.42], "BR|ribeirao preto": [-21.18, -47.81], "BR|ribeirao pires": [-23.71, -46.41], "BR|ribeirao das neves": [-19.77, -44.09], "BR|ribeirao da ilha": [-27.7, -48.53], "BR|ribeirao branco": [-24.22, -48.77], "BR|ribeirao bonito": [-22.07, -48.18], "BR|ribeira do pombal": [-10.83, -38.54], "BR|ribas do rio pardo": [-20.44, -53.76], "BR|rialma": [-15.31, -49.58], "BR|riacho de santana": [-13.61, -42.94], "BR|riachao do jacuipe": [-11.81, -39.39], "BR|riachao do dantas": [-11.07, -37.72], "BR|riachao das neves": [-11.75, -44.91], "BR|resplendor": [-19.33, -41.26], "BR|reserva": [-24.65, -50.85], "BR|resende": [-22.47, -44.45], "BR|registro": [-24.49, -47.84], "BR|regente feijo": [-22.22, -51.3], "BR|recreio": [-21.52, -42.47], "BR|realeza": [-25.77, -53.53], "BR|raposos": [-19.97, -43.8], "BR|rancharia": [-22.23, -50.89], "BR|quirinopolis": [-18.45, -50.45], "BR|quijingue": [-10.75, -39.21], "BR|queimados": [-22.72, -43.56], "BR|queimadas": [-10.98, -39.63], "BR|quatro barras": [-25.37, -49.08], "BR|quatis": [-22.41, -44.26], "BR|quata": [-22.25, -50.7], "BR|quarai": [-30.39, -56.45], "BR|prudentopolis": [-25.21, -50.98], "BR|propria": [-10.21, -36.84], "BR|promissao": [-21.54, -49.86], "BR|presidente venceslau": [-21.88, -51.84], "BR|presidente prudente": [-22.13, -51.39], "BR|presidente olegario": [-18.42, -46.42], "BR|presidente epitacio": [-21.76, -52.12], "BR|presidente bernardes": [-22.01, -51.55], "BR|prata": [-19.31, -48.92], "BR|praia grande": [-24.01, -46.4], "BR|pradopolis": [-21.36, -48.07], "BR|prado": [-17.34, -39.22], "BR|poxoreo": [-15.84, -54.39], "BR|pouso alegre": [-22.23, -45.94], "BR|posse": [-14.09, -46.37], "BR|porto uniao": [-26.24, -51.08], "BR|porto seguro": [-16.45, -39.06], "BR|porto real do colegio": [-10.19, -36.84], "BR|porto real": [-22.42, -44.29], "BR|porto murtinho": [-21.7, -57.88], "BR|porto ferreira": [-21.85, -47.48], "BR|porto feliz": [-23.21, -47.52], "BR|porto belo": [-27.16, -48.55], "BR|porto barra do ivinheima": [-22.97, -53.67], "BR|porto alegre": [-30.03, -51.23], "BR|porteirinha": [-15.74, -43.03], "BR|portao": [-29.7, -51.24], "BR|porecatu": [-22.76, -51.38], "BR|porciuncula": [-20.96, -42.04], "BR|porangatu": [-13.44, -49.15], "BR|porangaba": [-23.18, -48.12], "BR|ponto novo": [-10.86, -40.13], "BR|pontes e lacerda": [-15.23, -59.34], "BR|ponte nova": [-20.42, -42.91], "BR|ponta pora": [-22.54, -55.73], "BR|pontalina": [-17.52, -49.45], "BR|pontal": [-21.02, -48.04], "BR|ponta grossa": [-25.09, -50.16], "BR|pompeu": [-19.22, -44.94], "BR|pompeia": [-22.11, -50.17], "BR|pomerode": [-26.74, -49.18], "BR|poco verde": [-10.71, -38.18], "BR|pocos de caldas": [-21.79, -46.56], "BR|pocone": [-16.26, -56.62], "BR|pocoes": [-14.53, -40.37], "BR|poa": [-23.53, -46.34], "BR|planaltina": [-15.62, -47.65], "BR|piuma": [-20.84, -40.72], "BR|piui": [-20.47, -45.96], "BR|pitangui": [-19.68, -44.89], "BR|pitangueiras": [-21.01, -48.22], "BR|pitanga": [-24.76, -51.76], "BR|piritiba": [-11.73, -40.56], "BR|pires do rio": [-17.3, -48.28], "BR|pirenopolis": [-15.85, -48.96], "BR|piraquara": [-25.44, -49.07], "BR|pirapozinho": [-22.28, -51.5], "BR|pirapora do bom jesus": [-23.4, -47], "BR|pirapora": [-17.34, -44.94], "BR|piranhas": [-16.43, -51.82], "BR|pirajui": [-22, -49.46], "BR|piraju": [-23.19, -49.38], "BR|pirai do sul": [-24.53, -49.95], "BR|pirai": [-22.63, -43.9], "BR|pirassununga": [-22, -47.43], "BR|piracicaba": [-22.73, -47.65], "BR|piracanjuba": [-17.3, -49.02], "BR|piracaia": [-23.05, -46.36], "BR|piquete": [-22.61, -45.18], "BR|pinheiros": [-29.78, -52.73], "BR|pinheiro machado": [-31.58, -53.38], "BR|pinheiral": [-22.51, -44], "BR|pinhao": [-25.7, -51.66], "BR|espirito santo do pinhal": [-22.12, -46.68], "BR|pindorama": [-21.19, -48.91], "BR|pindobacu": [-10.74, -40.36], "BR|pindamonhangaba": [-22.92, -45.46], "BR|pilar do sul": [-23.81, -47.72], "BR|piedade": [-23.71, -47.43], "BR|piacabucu": [-10.41, -36.43], "BR|petropolis": [-22.5, -43.18], "BR|petrolina de goias": [-16.09, -49.34], "BR|peruibe": [-24.32, -47], "BR|pereira barreto": [-20.64, -51.11], "BR|perdoes": [-21.09, -45.09], "BR|penha": [-26.77, -48.65], "BR|penedo": [-10.29, -36.59], "BR|penapolis": [-21.42, -50.08], "BR|pelotas": [-31.77, -52.34], "BR|pedro leopoldo": [-19.62, -44.04], "BR|pedreira": [-22.74, -46.9], "BR|pedregulho": [-20.26, -47.48], "BR|pedra azul": [-16.01, -41.3], "BR|pederneiras": [-22.35, -48.77], "BR|pecanha": [-18.55, -42.56], "BR|peabiru": [-23.91, -52.34], "BR|paulinia": [-22.76, -47.15], "BR|pau brasil": [-15.46, -39.65], "BR|patrocinio": [-18.94, -46.99], "BR|patos de minas": [-18.58, -46.52], "BR|pato branco": [-26.23, -52.67], "BR|paty do alferes": [-22.43, -43.42], "BR|posto da mata": [-17.89, -39.86], "BR|passos": [-20.72, -46.61], "BR|passo fundo": [-28.26, -52.41], "BR|passa quatro": [-22.39, -44.97], "BR|parobe": [-29.63, -50.83], "BR|pariquera acu": [-24.71, -47.88], "BR|paripiranga": [-10.69, -37.86], "BR|parauna": [-16.95, -50.45], "BR|paratinga": [-12.69, -43.18], "BR|paraty": [-23.22, -44.71], "BR|paranhos": [-23.89, -55.43], "BR|paranavai": [-23.07, -52.47], "BR|paranapanema": [-23.39, -48.72], "BR|paranaiba": [-19.68, -51.19], "BR|paranagua": [-25.52, -48.53], "BR|paramirim": [-13.44, -42.24], "BR|paraisopolis": [-22.55, -45.78], "BR|paraiso": [-23.58, -46.65], "BR|paraiso das aguas": [-19.02, -53.01], "BR|paraiba do sul": [-22.16, -43.29], "BR|paraguacu paulista": [-22.41, -50.58], "BR|paraguacu": [-21.55, -45.74], "BR|para de minas": [-19.86, -44.61], "BR|paracatu": [-17.22, -46.87], "BR|paracambi": [-22.61, -43.71], "BR|papagaios": [-19.45, -44.75], "BR|pantano do sul": [-27.78, -48.51], "BR|panorama": [-21.36, -51.86], "BR|pancas": [-19.23, -40.85], "BR|panambi": [-28.29, -53.5], "BR|palotina": [-24.28, -53.84], "BR|palmital": [-22.79, -50.22], "BR|palmeiras de goias": [-16.8, -49.93], "BR|palmeira das missoes": [-27.9, -53.31], "BR|palmeira": [-25.43, -50.01], "BR|palmas de monte alto": [-14.27, -43.16], "BR|palmas": [-10.17, -48.33], "BR|palmares do sul": [-30.26, -50.51], "BR|palhoca": [-27.65, -48.67], "BR|paicandu": [-23.46, -52.05], "BR|padre paraiso": [-17.07, -41.48], "BR|padre bernardo": [-15.17, -48.28], "BR|pacaembu": [-21.56, -51.26], "BR|ouro preto": [-20.39, -43.51], "BR|ouro branco": [-20.52, -43.69], "BR|ourinhos": [-22.98, -49.87], "BR|otacilio costa": [-27.48, -50.12], "BR|osvaldo cruz": [-21.8, -50.88], "BR|osorio": [-29.89, -50.27], "BR|osasco": [-23.53, -46.79], "BR|ortigueira": [-24.21, -50.95], "BR|orleans": [-28.36, -49.29], "BR|orlandia": [-20.72, -47.89], "BR|orizona": [-17.03, -48.3], "BR|oliveira dos brejinhos": [-12.32, -42.9], "BR|oliveira": [-20.7, -44.83], "BR|olindina": [-11.37, -38.33], "BR|olimpia": [-20.74, -48.91], "BR|nuporanga": [-20.73, -47.75], "BR|novo horizonte": [-21.47, -49.22], "BR|novo hamburgo": [-29.68, -51.13], "BR|novo cruzeiro": [-17.47, -41.88], "BR|nova vicosa": [-17.89, -39.37], "BR|nova venecia": [-18.71, -40.4], "BR|nova soure": [-11.23, -38.48], "BR|nova prata": [-28.78, -51.61], "BR|nova petropolis": [-29.38, -51.11], "BR|nova olimpia": [-14.8, -57.29], "BR|nova odessa": [-22.78, -47.3], "BR|nova londrina": [-22.77, -52.98], "BR|nova lima": [-19.99, -43.85], "BR|nova iguacu": [-22.76, -43.45], "BR|nova granada": [-20.53, -49.31], "BR|nova friburgo": [-22.28, -42.53], "BR|nova era": [-19.75, -43.04], "BR|nova aurora": [-22.87, -52.57], "BR|nossa senhora do socorro": [-10.85, -37.13], "BR|nossa senhora das dores": [-10.49, -37.19], "BR|nossa senhora da gloria": [-10.22, -37.42], "BR|nortelandia": [-14.45, -56.8], "BR|nobres": [-14.72, -56.33], "BR|niteroi": [-22.88, -43.1], "BR|niquelandia": [-14.47, -48.46], "BR|nilopolis": [-22.81, -43.41], "BR|nhandeara": [-20.69, -50.04], "BR|neropolis": [-16.41, -49.22], "BR|nepomuceno": [-21.23, -45.23], "BR|neopolis": [-10.32, -36.58], "BR|nazare": [-13.03, -39.01], "BR|navirai": [-23.06, -54.19], "BR|navegantes": [-26.9, -48.65], "BR|natividade": [-21.04, -41.97], "BR|nao me toque": [-28.46, -52.82], "BR|nanuque": [-17.84, -40.35], "BR|muzambinho": [-21.38, -46.53], "BR|mutum": [-19.8, -41.44], "BR|mutuipe": [-13.23, -39.5], "BR|muritiba": [-12.92, -39.25], "BR|muriae": [-21.13, -42.37], "BR|muniz freire": [-20.46, -41.41], "BR|mundo novo": [-11.86, -40.47], "BR|mucurici": [-18.09, -40.52], "BR|mucuri": [-18.09, -39.55], "BR|mozarlandia": [-14.74, -50.57], "BR|morro do chapeu": [-11.55, -41.16], "BR|morro da fumaca": [-28.65, -49.21], "BR|morro agudo": [-20.73, -48.06], "BR|morrinhos": [-17.73, -49.1], "BR|moreira sales": [-24.06, -53.01], "BR|monte siao": [-22.43, -46.57], "BR|montes claros": [-16.73, -43.86], "BR|monte santo de minas": [-21.19, -46.98], "BR|monte santo": [-10.44, -39.33], "BR|montenegro": [-29.69, -51.46], "BR|monte mor": [-22.95, -47.32], "BR|monte carmelo": [-18.72, -47.5], "BR|monte azul paulista": [-20.91, -48.64], "BR|monte azul": [-15.15, -42.87], "BR|monte aprazivel": [-20.77, -49.71], "BR|monte alto": [-21.26, -48.5], "BR|monte alegre de sergipe": [-10.03, -37.56], "BR|monte alegre de minas": [-18.87, -48.88], "BR|montanha": [-18.13, -40.36], "BR|mongagua": [-24.09, -46.62], "BR|moita bonita": [-10.58, -37.34], "BR|mogi mirim": [-22.43, -46.96], "BR|mogi guacu": [-22.37, -46.95], "BR|mogi das cruzes": [-23.52, -46.19], "BR|mococa": [-21.47, -47], "BR|mirante do paranapanema": [-22.29, -51.91], "BR|mirandopolis": [-21.13, -51.1], "BR|miranda": [-20.24, -56.38], "BR|mirai": [-21.2, -42.61], "BR|miracema": [-21.41, -42.2], "BR|miracatu": [-24.28, -47.46], "BR|mirabela": [-16.26, -44.16], "BR|mineiros": [-17.57, -52.55], "BR|minas novas": [-17.22, -42.59], "BR|mimoso do sul": [-21.06, -41.37], "BR|miguel pereira": [-22.45, -43.47], "BR|miguelopolis": [-20.18, -48.03], "BR|miguel calmon": [-11.43, -40.59], "BR|mendes": [-22.53, -43.73], "BR|medina": [-16.22, -41.48], "BR|medianeira": [-25.3, -54.09], "BR|medeiros neto": [-17.37, -40.22], "BR|maua": [-23.67, -46.46], "BR|matozinhos": [-19.56, -44.08], "BR|mato verde": [-15.4, -42.87], "BR|matipo": [-20.28, -42.34], "BR|matias barbosa": [-21.87, -43.32], "BR|mateus leme": [-19.99, -44.43], "BR|matelandia": [-25.24, -54], "BR|matao": [-21.6, -48.37], "BR|mata de sao joao": [-12.53, -38.3], "BR|mascote": [-15.56, -39.3], "BR|maruim": [-10.74, -37.08], "BR|martinopolis": [-22.15, -51.17], "BR|martinho campos": [-19.33, -45.24], "BR|maringa": [-23.43, -51.94], "BR|marilia": [-22.21, -49.95], "BR|marilandia": [-19.41, -40.54], "BR|marica": [-22.92, -42.82], "BR|mariana": [-20.38, -43.42], "BR|marialva": [-23.48, -51.79], "BR|marechal floriano": [-20.41, -40.68], "BR|marechal candido rondon": [-24.56, -54.06], "BR|mar de espanha": [-21.87, -43.01], "BR|marau": [-28.45, -52.2], "BR|marataizes": [-21.04, -40.82], "BR|maragogipe": [-12.78, -38.92], "BR|maracas": [-13.44, -40.43], "BR|maracaju": [-21.61, -55.17], "BR|maracai": [-22.61, -50.67], "BR|mantenopolis": [-18.86, -41.12], "BR|manhumirim": [-20.36, -41.96], "BR|manhuacu": [-20.26, -42.03], "BR|mangaratiba": [-22.96, -44.04], "BR|manga": [-14.76, -43.93], "BR|mandaguari": [-23.55, -51.67], "BR|mandaguacu": [-23.35, -52.1], "BR|malhador": [-10.66, -37.3], "BR|malacacheta": [-17.84, -42.08], "BR|mairipora": [-23.32, -46.59], "BR|mairinque": [-23.55, -47.18], "BR|mairi": [-11.71, -40.15], "BR|mafra": [-26.11, -49.81], "BR|madre de deus": [-12.74, -38.62], "BR|machado": [-21.67, -45.92], "BR|macaubas": [-13.02, -42.7], "BR|macatuba": [-22.5, -48.71], "BR|macae": [-22.38, -41.78], "BR|luziania": [-16.25, -47.95], "BR|luz": [-19.8, -45.69], "BR|lucelia": [-21.72, -51.02], "BR|lucas": [-16.33, -55.93], "BR|louveira": [-23.09, -46.95], "BR|lorena": [-22.73, -45.12], "BR|londrina": [-23.31, -51.16], "BR|loanda": [-22.92, -53.14], "BR|livramento do brumado": [-13.65, -41.85], "BR|lins": [-21.68, -49.74], "BR|linhares": [-19.39, -40.07], "BR|limeira": [-22.56, -47.4], "BR|lima duarte": [-21.84, -43.79], "BR|leopoldina": [-21.53, -42.64], "BR|lencois paulista": [-22.6, -48.8], "BR|leme": [-22.19, -47.39], "BR|lavras": [-21.25, -45], "BR|lauro muller": [-28.39, -49.4], "BR|laranjeiras do sul": [-25.41, -52.42], "BR|laranjeiras": [-10.81, -37.17], "BR|laranjal paulista": [-23.05, -47.84], "BR|laranja da terra": [-19.9, -41.06], "BR|lapao": [-11.38, -41.83], "BR|lapa": [-25.77, -49.72], "BR|lambari": [-21.98, -45.35], "BR|lajinha": [-20.15, -41.62], "BR|lages": [-27.82, -50.33], "BR|lajeado": [-29.47, -51.96], "BR|laje": [-10.19, -40.97], "BR|laguna": [-28.48, -48.78], "BR|lagoa vermelha": [-28.21, -51.53], "BR|lagoa santa": [-19.63, -43.9], "BR|lagoa formosa": [-18.78, -46.41], "BR|lagoa da prata": [-20.02, -45.54], "BR|lagoa": [-27.6, -48.47], "BR|lagarto": [-10.92, -37.65], "BR|ladario": [-19, -57.6], "BR|juquitiba": [-23.93, -47.07], "BR|juquia": [-24.32, -47.63], "BR|junqueiropolis": [-21.51, -51.43], "BR|jundiai": [-23.19, -46.88], "BR|julio de castilhos": [-29.23, -53.68], "BR|juiz de fora": [-21.76, -43.35], "BR|juatuba": [-19.95, -44.34], "BR|jose bonifacio": [-21.05, -49.69], "BR|joinville": [-26.3, -48.85], "BR|joao pinheiro": [-17.74, -46.17], "BR|joao neiva": [-19.76, -40.39], "BR|joao monlevade": [-19.81, -43.17], "BR|joanopolis": [-22.93, -46.28], "BR|joaima": [-16.65, -41.03], "BR|joacaba": [-27.18, -51.5], "BR|jitauna": [-14.01, -39.9], "BR|jetiba": [-20.02, -40.68], "BR|jeronimo monteiro": [-20.79, -41.39], "BR|jeremoabo": [-10.07, -38.48], "BR|jequitinhonha": [-16.43, -41], "BR|jequie": [-13.86, -40.09], "BR|jau": [-22.3, -48.56], "BR|jataizinho": [-23.25, -50.98], "BR|jatai": [-17.88, -51.72], "BR|jarinu": [-23.1, -46.73], "BR|jardinopolis": [-21.02, -47.76], "BR|jaragua do sul": [-26.49, -49.07], "BR|jaragua": [-15.76, -49.33], "BR|japoata": [-10.35, -36.8], "BR|japeri": [-22.64, -43.65], "BR|japaratuba": [-10.59, -36.94], "BR|januaria": [-15.49, -44.36], "BR|jandira": [-23.53, -46.9], "BR|jandaia do sul": [-23.6, -51.64], "BR|janauba": [-15.8, -43.31], "BR|jales": [-20.27, -50.55], "BR|jaguaruna": [-28.62, -49.03], "BR|jaguariuna": [-22.71, -46.99], "BR|jaguariaiva": [-24.24, -49.71], "BR|jaguarari": [-10.26, -40.2], "BR|jaguarao": [-32.57, -53.38], "BR|jaguaquara": [-13.53, -39.97], "BR|jacutinga": [-22.29, -46.61], "BR|jacupiranga": [-24.69, -48], "BR|jacobina": [-11.18, -40.51], "BR|jaciara": [-15.97, -54.97], "BR|jacarezinho": [-23.16, -49.97], "BR|jacarei": [-23.31, -45.97], "BR|jaboticabal": [-21.25, -48.32], "BR|ivoti": [-29.59, -51.16], "BR|iuna": [-20.35, -41.54], "BR|ituverava": [-20.34, -47.78], "BR|iturama": [-19.73, -50.2], "BR|itupeva": [-23.15, -47.06], "BR|itumbiara": [-18.42, -49.22], "BR|ituiutaba": [-18.97, -49.46], "BR|itubera": [-13.74, -39.15], "BR|ituacu": [-13.81, -41.3], "BR|itu": [-23.26, -47.3], "BR|itororo": [-15.12, -40.07], "BR|itirucu": [-13.53, -40.15], "BR|itirapina": [-22.25, -47.82], "BR|itinga": [-16.61, -41.77], "BR|itauna": [-20.08, -44.58], "BR|itau de minas": [-20.74, -46.75], "BR|itatinga": [-23.1, -48.62], "BR|itatiba": [-23.01, -46.84], "BR|itatiaia": [-22.5, -44.56], "BR|itarare": [-24.11, -49.33], "BR|itarantim": [-15.66, -40.07], "BR|itarana": [-19.87, -40.88], "BR|itaqui": [-29.13, -56.55], "BR|itaquaquecetuba": [-23.49, -46.35], "BR|itapuranga": [-15.56, -49.95], "BR|itapui": [-22.23, -48.72], "BR|itapolis": [-21.6, -48.81], "BR|itapirapua": [-15.82, -50.61], "BR|itapira": [-22.44, -46.82], "BR|itapicuru": [-11.32, -38.23], "BR|itapevi": [-23.55, -46.93], "BR|itapeva": [-23.98, -48.88], "BR|itapetininga": [-23.59, -48.05], "BR|itapetinga": [-15.25, -40.25], "BR|itaperuna": [-21.2, -41.89], "BR|itaperucu": [-25.22, -49.35], "BR|itapemirim": [-21.01, -40.83], "BR|itapema": [-27.09, -48.61], "BR|itapecerica da serra": [-23.72, -46.85], "BR|itapecerica": [-20.47, -45.13], "BR|itaparica": [-12.89, -38.68], "BR|itapaci": [-14.95, -49.55], "BR|itaocara": [-21.67, -42.08], "BR|itanhem": [-17.17, -40.33], "BR|itanhandu": [-22.3, -44.93], "BR|itanhaem": [-24.18, -46.79], "BR|itambe": [-15.24, -40.62], "BR|itambacuri": [-18.03, -41.68], "BR|itamarandiba": [-17.86, -42.86], "BR|itamaraju": [-17.04, -39.53], "BR|itajuipe": [-14.68, -39.37], "BR|itajuba": [-22.43, -45.45], "BR|itajobi": [-21.32, -49.05], "BR|itagiba": [-14.28, -39.84], "BR|itajai": [-26.91, -48.66], "BR|itai": [-23.42, -49.09], "BR|itaguai": [-22.85, -43.78], "BR|itaguacu": [-19.8, -40.86], "BR|itagi": [-14.16, -40.01], "BR|itacare": [-14.28, -39], "BR|itacarambi": [-15.1, -44.09], "BR|itabuna": [-14.79, -39.28], "BR|itaborai": [-22.74, -42.86], "BR|itabirito": [-20.25, -43.8], "BR|itabira": [-19.62, -43.23], "BR|itaberai": [-16.02, -49.81], "BR|itaberaba": [-12.53, -40.31], "BR|itabera": [-23.86, -49.14], "BR|itabaianinha": [-11.27, -37.79], "BR|irupi": [-20.35, -41.64], "BR|irece": [-11.3, -41.86], "BR|irati": [-25.47, -50.65], "BR|irara": [-12.05, -38.77], "BR|iraquara": [-12.25, -41.62], "BR|iracemapolis": [-22.58, -47.52], "BR|ipua": [-20.44, -48.01], "BR|ipora": [-16.44, -51.12], "BR|ipira": [-12.16, -39.74], "BR|ipiau": [-14.13, -39.74], "BR|ipero": [-23.35, -47.69], "BR|ipaucu": [-23.06, -49.63], "BR|ipatinga": [-19.47, -42.54], "BR|ipameri": [-17.72, -48.16], "BR|ipaba": [-19.41, -42.42], "BR|inhumas": [-16.36, -49.5], "BR|inhapim": [-19.55, -42.12], "BR|inhambupe": [-11.78, -38.35], "BR|indiaroba": [-11.52, -37.51], "BR|indaiatuba": [-23.09, -47.21], "BR|indaial": [-26.9, -49.23], "BR|imbituva": [-25.23, -50.6], "BR|imbituba": [-28.24, -48.67], "BR|ilheus": [-14.79, -39.04], "BR|ilha solteira": [-20.43, -51.34], "BR|ilhabela": [-23.78, -45.36], "BR|ijui": [-28.39, -53.91], "BR|iguatemi": [-23.68, -54.56], "BR|iguape": [-24.71, -47.56], "BR|iguai": [-14.76, -40.09], "BR|iguaba grande": [-22.84, -42.23], "BR|igrejinha": [-29.57, -50.79], "BR|igreja nova": [-10.13, -36.66], "BR|igarape": [-20.07, -44.3], "BR|igarapava": [-20.04, -47.75], "BR|igaracu do tiete": [-22.51, -48.56], "BR|iconha": [-20.79, -40.81], "BR|icara": [-28.71, -49.3], "BR|ibotirama": [-12.19, -43.22], "BR|ibiuna": [-23.66, -47.22], "BR|ibitinga": [-21.76, -48.83], "BR|ibiruba": [-28.63, -53.09], "BR|ibirite": [-20.02, -44.06], "BR|ibirataia": [-14.07, -39.64], "BR|ibirapitanga": [-14.16, -39.37], "BR|ibirama": [-27.06, -49.52], "BR|ibiracu": [-19.83, -40.37], "BR|ibipora": [-23.27, -51.05], "BR|ibipeba": [-11.64, -42.01], "BR|ibicui": [-14.84, -39.99], "BR|ibicarai": [-14.86, -39.59], "BR|ibia": [-19.48, -46.54], "BR|ibatiba": [-20.23, -41.51], "BR|ibate": [-21.95, -48], "BR|ibaiti": [-23.85, -50.19], "BR|iacu": [-12.77, -40.21], "BR|iaciara": [-14.1, -46.63], "BR|hortolandia": [-22.86, -47.22], "BR|horizontina": [-27.63, -54.31], "BR|herval": [-32.02, -53.4], "BR|gurupi": [-11.73, -49.07], "BR|guiratinga": [-16.35, -53.76], "BR|guia lopes da laguna": [-21.46, -56.11], "BR|guaxupe": [-21.31, -46.71], "BR|guarulhos": [-23.46, -46.53], "BR|guaruja": [-23.99, -46.26], "BR|guariba": [-21.36, -48.23], "BR|guaratuba": [-25.88, -48.57], "BR|guaratingueta": [-22.82, -45.19], "BR|guaratinga": [-16.59, -39.78], "BR|guararema": [-23.41, -46.03], "BR|guararapes": [-21.26, -50.64], "BR|guarapuava": [-25.39, -51.47], "BR|guarapari": [-20.67, -40.5], "BR|guaraniacu": [-25.1, -52.88], "BR|guaranesia": [-21.3, -46.8], "BR|guaramirim": [-26.47, -49], "BR|guara": [-20.43, -47.82], "BR|guapore": [-28.85, -51.89], "BR|guapo": [-16.83, -49.53], "BR|guapimirim": [-22.54, -42.98], "BR|guapiacu": [-20.79, -49.22], "BR|guanhaes": [-18.77, -42.93], "BR|guanambi": [-14.22, -42.78], "BR|guaira": [-20.32, -48.31], "BR|guacui": [-20.78, -41.68], "BR|gravatai": [-29.94, -50.99], "BR|governador valadares": [-18.85, -41.95], "BR|goiatuba": [-18.01, -49.35], "BR|goias": [-15.93, -50.14], "BR|goianira": [-16.5, -49.43], "BR|goiania": [-16.68, -49.25], "BR|goianesia": [-15.32, -49.12], "BR|goianapolis": [-16.51, -49.02], "BR|girua": [-28.03, -54.35], "BR|general salgado": [-20.65, -50.36], "BR|gaspar": [-26.93, -48.96], "BR|garibaldi": [-29.26, -51.53], "BR|garca": [-22.21, -49.66], "BR|gandu": [-13.74, -39.49], "BR|fundao": [-19.93, -40.4], "BR|frutal": [-20.02, -48.94], "BR|frei paulo": [-10.55, -37.53], "BR|frederico westphalen": [-27.36, -53.39], "BR|franco da rocha": [-23.32, -46.73], "BR|francisco sa": [-16.48, -43.49], "BR|francisco morato": [-23.28, -46.75], "BR|francisco beltrao": [-26.08, -53.05], "BR|franca": [-20.54, -47.4], "BR|foz do iguacu": [-25.55, -54.59], "BR|forquilhinha": [-28.75, -49.47], "BR|formosa do rio preto": [-11.05, -45.19], "BR|formosa": [-15.54, -47.33], "BR|formiga": [-20.46, -45.43], "BR|paulista florida": [-21.6, -51.2], "BR|florianopolis": [-27.6, -48.55], "BR|florestopolis": [-22.86, -51.39], "BR|flores da cunha": [-29.03, -51.18], "BR|firminopolis": [-16.58, -50.3], "BR|ferraz de vasconcelos": [-23.54, -46.37], "BR|fernandopolis": [-20.28, -50.25], "BR|feira de santana": [-12.27, -38.97], "BR|faxinal": [-24, -51.32], "BR|fartura": [-23.39, -49.51], "BR|farroupilha": [-29.22, -51.35], "BR|extrema": [-22.85, -46.32], "BR|eunapolis": [-16.38, -39.58], "BR|euclides da cunha": [-10.51, -39.02], "BR|estrela": [-28.06, -50.94], "BR|esteio": [-29.86, -51.18], "BR|estancia velha": [-29.65, -51.17], "BR|estancia": [-11.27, -37.44], "BR|espumoso": [-28.72, -52.85], "BR|esplanada": [-11.8, -37.94], "BR|espinosa": [-14.93, -42.82], "BR|espera feliz": [-20.65, -41.91], "BR|esmeraldas": [-19.76, -44.31], "BR|erechim": [-27.63, -52.28], "BR|entre rios": [-11.94, -38.08], "BR|engenheiro beltrao": [-23.8, -52.27], "BR|encruzilhada do sul": [-30.54, -52.52], "BR|encruzilhada": [-15.53, -40.91], "BR|encantado": [-29.24, -51.87], "BR|embu guacu": [-23.83, -46.81], "BR|embu": [-23.65, -46.85], "BR|eloi mendes": [-21.61, -45.57], "BR|elias fausto": [-23.04, -47.37], "BR|eldorado": [-23.79, -54.28], "BR|edeia": [-17.34, -49.93], "BR|ecoporanga": [-18.37, -40.83], "BR|duque de caxias": [-22.79, -43.31], "BR|duartina": [-22.41, -49.4], "BR|dourados": [-22.22, -54.81], "BR|dores do indaia": [-19.46, -45.6], "BR|dom pedrito": [-30.98, -54.67], "BR|domingos martins": [-20.36, -40.66], "BR|dois vizinhos": [-25.73, -53.06], "BR|dois corregos": [-22.37, -48.38], "BR|divinopolis": [-20.14, -44.89], "BR|divino das laranjeiras": [-18.78, -41.48], "BR|diamantino": [-14.41, -56.45], "BR|diamantina": [-18.25, -43.6], "BR|diadema": [-23.69, -46.62], "BR|descalvado": [-21.9, -47.62], "BR|curvelo": [-18.76, -44.43], "BR|curitibanos": [-27.28, -50.58], "BR|curitiba": [-25.43, -49.27], "BR|cunha": [-23.07, -44.96], "BR|cuiaba": [-15.6, -56.1], "BR|cubatao": [-23.89, -46.43], "BR|cruzilia": [-21.84, -44.81], "BR|cruzeiro do oeste": [-23.78, -53.07], "BR|cruzeiro": [-22.57, -44.97], "BR|cruz das almas": [-12.67, -39.1], "BR|cruz alta": [-28.64, -53.61], "BR|crixas": [-14.55, -49.97], "BR|cristinapolis": [-11.48, -37.76], "BR|cristalina": [-16.77, -47.62], "BR|criciuma": [-28.68, -49.37], "BR|cravinhos": [-21.34, -47.73], "BR|coxim": [-18.51, -54.76], "BR|cotia": [-23.6, -46.92], "BR|costa rica": [-23.42, -54.65], "BR|cosmopolis": [-22.65, -47.2], "BR|coruripe": [-10.13, -36.18], "BR|corupa": [-26.43, -49.24], "BR|corumba": [-19.01, -57.65], "BR|correntina": [-13.34, -44.64], "BR|correia pinto": [-27.58, -50.36], "BR|coronel vivida": [-25.98, -52.57], "BR|coronel fabriciano": [-19.52, -42.63], "BR|coromandel": [-18.47, -47.2], "BR|cornelio procopio": [-23.18, -50.65], "BR|corinto": [-18.38, -44.46], "BR|cordeiropolis": [-22.48, -47.46], "BR|cordeiro": [-22.03, -42.36], "BR|corbelia": [-24.8, -53.31], "BR|coracao de maria": [-12.23, -38.75], "BR|coracao de jesus": [-16.69, -44.36], "BR|contagem": [-19.93, -44.05], "BR|conselheiro pena": [-19.17, -41.47], "BR|conselheiro lafaiete": [-20.66, -43.79], "BR|congonhas": [-20.51, -43.86], "BR|concordia": [-27.23, -52.03], "BR|conchas": [-23.02, -48.01], "BR|conchal": [-22.33, -47.17], "BR|conceicao do rio verde": [-21.88, -45.09], "BR|conceicao do mato dentro": [-19.04, -43.42], "BR|conceicao do coite": [-11.56, -39.28], "BR|conceicao do castelo": [-20.37, -41.24], "BR|conceicao do almeida": [-12.78, -39.17], "BR|conceicao do jacuipe": [-12.32, -38.77], "BR|conceicao das alagoas": [-19.91, -48.39], "BR|conceicao da feira": [-12.51, -39], "BR|conceicao da barra": [-18.59, -39.73], "BR|colorado": [-22.84, -51.97], "BR|colombo": [-25.29, -49.22], "BR|colatina": [-19.54, -40.63], "BR|coaraci": [-14.64, -39.55], "BR|clevelandia": [-26.4, -52.47], "BR|claudio": [-20.44, -44.77], "BR|cipo": [-11.1, -38.51], "BR|cidreira": [-30.18, -50.21], "BR|cicero dantas": [-10.6, -38.38], "BR|cianorte": [-23.66, -52.6], "BR|chui": [-33.69, -53.46], "BR|chopinzinho": [-25.86, -52.52], "BR|nova xavantina": [-14.66, -52.36], "BR|charqueadas": [-29.95, -51.63], "BR|charqueada": [-22.51, -47.78], "BR|chapeco": [-27.1, -52.62], "BR|chapada dos guimaraes": [-15.46, -55.75], "BR|cerro largo": [-28.15, -54.74], "BR|cerquilho": [-23.16, -47.74], "BR|cerqueira cesar": [-23.04, -49.17], "BR|ceres": [-15.31, -49.6], "BR|centralina": [-18.58, -49.2], "BR|centenario do sul": [-22.82, -51.6], "BR|celso ramos": [-27.63, -51.34], "BR|caxias do sul": [-29.17, -51.18], "BR|caxambu": [-21.98, -44.93], "BR|cavalcante": [-13.8, -47.46], "BR|catu": [-12.35, -38.38], "BR|catanduva": [-21.14, -48.97], "BR|catalao": [-18.17, -47.95], "BR|cataguases": [-21.39, -42.7], "BR|castro alves": [-12.77, -39.43], "BR|castro": [-24.79, -50.01], "BR|castilho": [-20.87, -51.49], "BR|castelo": [-20.6, -41.18], "BR|cassilandia": [-19.11, -51.73], "BR|cassia": [-20.58, -46.92], "BR|casimiro de abreu": [-22.48, -42.2], "BR|casa branca": [-21.77, -47.09], "BR|carmo do rio verde": [-15.35, -49.71], "BR|carmo do rio claro": [-20.97, -46.12], "BR|carmo do paranaiba": [-19, -46.32], "BR|carmo do cajuru": [-20.18, -44.77], "BR|carmo": [-21.93, -42.61], "BR|carlos chagas": [-17.7, -40.77], "BR|carlos barbosa": [-29.3, -51.5], "BR|carira": [-10.36, -37.7], "BR|carinhanha": [-14.3, -43.76], "BR|cardoso": [-20.08, -49.91], "BR|carazinho": [-28.28, -52.79], "BR|caratinga": [-19.79, -42.14], "BR|caarapo": [-22.63, -54.82], "BR|carapicuiba": [-23.52, -46.83], "BR|carangola": [-20.73, -42.03], "BR|carandai": [-20.95, -43.81], "BR|carambei": [-24.95, -50.12], "BR|carai": [-17.19, -41.69], "BR|caraguatatuba": [-23.62, -45.41], "BR|capivari": [-22.99, -47.51], "BR|capitolio": [-20.62, -46.05], "BR|capinzal": [-27.34, -51.61], "BR|capinopolis": [-18.68, -49.57], "BR|capim grosso": [-11.38, -40.01], "BR|capelinha": [-17.69, -42.52], "BR|capela do alto": [-23.47, -47.73], "BR|capao da canoa": [-29.75, -50.01], "BR|capao bonito": [-24.01, -48.35], "BR|cantagalo": [-21.98, -42.37], "BR|canoinhas": [-26.18, -50.39], "BR|canoas": [-29.92, -51.18], "BR|cangucu": [-31.39, -52.68], "BR|canela": [-29.36, -50.81], "BR|candido mota": [-22.75, -50.39], "BR|candido de abreu": [-24.57, -51.33], "BR|candelaria": [-29.67, -52.79], "BR|canavieiras": [-15.67, -38.95], "BR|canarana": [-11.68, -41.77], "BR|cananeia": [-25.01, -47.93], "BR|campo verde": [-20.42, -54.07], "BR|campos novos": [-27.4, -51.22], "BR|campos gerais": [-21.23, -45.76], "BR|campos do jordao": [-22.74, -45.59], "BR|campos belos": [-13.04, -46.77], "BR|campos altos": [-19.7, -46.17], "BR|campos dos goytacazes": [-21.75, -41.33], "BR|campo mourao": [-24.04, -52.38], "BR|campo largo": [-25.46, -49.53], "BR|campo grande": [-20.44, -54.65], "BR|campo formoso": [-10.51, -40.32], "BR|campo do brito": [-10.73, -37.49], "BR|campo belo": [-20.9, -45.28], "BR|campina verde": [-19.54, -49.49], "BR|campinas": [-22.91, -47.06], "BR|campina grande do sul": [-25.31, -49.06], "BR|campestre": [-21.71, -46.25], "BR|campanha": [-21.84, -45.4], "BR|cambuquira": [-21.85, -45.3], "BR|cambui": [-22.61, -46.06], "BR|cambuci": [-21.58, -41.91], "BR|cambe": [-23.28, -51.28], "BR|cambara": [-23.05, -50.07], "BR|camaqua": [-30.85, -51.81], "BR|camapua": [-19.53, -54.04], "BR|camanducaia": [-22.76, -46.14], "BR|camamu": [-13.94, -39.1], "BR|camacari": [-12.7, -38.32], "BR|caldas novas": [-17.74, -48.63], "BR|cajuru": [-21.28, -47.3], "BR|cajati": [-24.74, -48.12], "BR|cajamar": [-23.36, -46.88], "BR|caieiras": [-23.36, -46.74], "BR|caiaponia": [-16.96, -51.81], "BR|cafelandia": [-21.8, -49.61], "BR|cafarnaum": [-11.69, -41.47], "BR|caetite": [-14.07, -42.47], "BR|caete": [-19.88, -43.67], "BR|cacule": [-14.5, -42.22], "BR|cacu": [-18.56, -51.13], "BR|caconde": [-21.53, -46.64], "BR|cachoeiro de itapemirim": [-20.85, -41.11], "BR|cachoeiras de macacu": [-22.46, -42.65], "BR|cachoeira do sul": [-30.04, -52.89], "BR|cachoeira": [-12.6, -38.97], "BR|cacequi": [-29.88, -54.82], "BR|cacapava do sul": [-30.51, -53.48], "BR|cacapava": [-23.1, -45.71], "BR|cacador": [-26.78, -51.01], "BR|cabreuva": [-23.31, -47.13], "BR|cabo frio": [-22.89, -42.03], "BR|butia": [-30.12, -51.96], "BR|buritizeiro": [-17.35, -44.96], "BR|buritis": [-15.62, -46.42], "BR|buriti alegre": [-18.14, -49.04], "BR|buritama": [-21.07, -50.15], "BR|buri": [-23.8, -48.59], "BR|boquim": [-11.15, -37.62], "BR|buerarema": [-14.96, -39.3], "BR|bueno brandao": [-22.44, -46.35], "BR|brusque": [-27.1, -48.91], "BR|brumado": [-14.2, -41.67], "BR|brumadinho": [-20.14, -44.2], "BR|brotas": [-22.28, -48.13], "BR|brodosqui": [-20.99, -47.66], "BR|brasilia de minas": [-16.21, -44.43], "BR|brasilia": [-15.78, -47.93], "BR|braganca paulista": [-22.95, -46.54], "BR|braco do norte": [-28.27, -49.17], "BR|botucatu": [-22.89, -48.44], "BR|botelhos": [-21.63, -46.39], "BR|borda da mata": [-22.27, -46.17], "BR|borborema": [-21.62, -49.07], "BR|boraceia": [-22.19, -48.78], "BR|boquira": [-12.82, -42.73], "BR|bom sucesso": [-21.03, -44.76], "BR|bom jesus dos perdoes": [-23.13, -46.47], "BR|bom jesus do itabapoana": [-21.13, -41.68], "BR|bom jesus do galho": [-19.83, -42.32], "BR|bom jesus da lapa": [-13.25, -43.42], "BR|bom despacho": [-19.74, -45.25], "BR|boituva": [-23.28, -47.67], "BR|bocaiuva": [-17.11, -43.81], "BR|boa esperanca do sul": [-21.99, -48.39], "BR|boa esperanca": [-21.09, -45.57], "BR|blumenau": [-26.92, -49.07], "BR|biritiba mirim": [-23.57, -46.04], "BR|birigui": [-21.29, -50.34], "BR|biguacu": [-27.49, -48.66], "BR|bicas": [-21.73, -43.06], "BR|betim": [-19.97, -44.2], "BR|bertioga": [-23.85, -46.14], "BR|bernardino de campos": [-23.01, -49.47], "BR|bento goncalves": [-29.17, -51.52], "BR|belo oriente": [-19.22, -42.48], "BR|belo horizonte": [-19.92, -43.94], "BR|belmonte": [-15.86, -38.88], "BR|belford roxo": [-22.76, -43.4], "BR|bela vista do paraiso": [-23, -51.19], "BR|bela vista de goias": [-16.97, -48.95], "BR|bela vista": [-22.11, -56.52], "BR|bebedouro": [-20.95, -48.48], "BR|bauru": [-22.31, -49.06], "BR|batatais": [-20.89, -47.58], "BR|bataipora": [-22.3, -53.27], "BR|bastos": [-21.92, -50.73], "BR|barueri": [-23.51, -46.88], "BR|barroso": [-21.19, -43.98], "BR|barro alto": [-11.76, -41.91], "BR|barrinha": [-21.19, -48.16], "BR|barretos": [-20.56, -48.57], "BR|barreiro do jaiba": [-15.62, -43.59], "BR|barreiras": [-12.15, -44.99], "BR|barra velha": [-26.63, -48.68], "BR|barra mansa": [-22.54, -44.17], "BR|barra dos coqueiros": [-10.91, -37.04], "BR|barra do pirai": [-22.47, -43.83], "BR|barra do garcas": [-15.89, -52.26], "BR|barra do bugres": [-15.07, -57.18], "BR|barra de sao francisco": [-18.75, -40.89], "BR|barra da estiva": [-13.63, -41.33], "BR|barra bonita": [-22.49, -48.56], "BR|barra": [-11.09, -43.14], "BR|bariri": [-22.07, -48.74], "BR|barbacena": [-21.23, -43.77], "BR|barao de melgaco": [-16.19, -55.97], "BR|barao de cocais": [-19.95, -43.49], "BR|bandeirantes": [-23.11, -50.37], "BR|bambui": [-20.01, -45.98], "BR|balneario camboriu": [-26.99, -48.63], "BR|baixo guandu": [-19.52, -41.02], "BR|baixa grande": [-11.96, -40.17], "BR|bage": [-31.33, -54.11], "BR|baependi": [-21.96, -44.89], "BR|bady bassitt": [-20.92, -49.45], "BR|avare": [-23.1, -48.93], "BR|auriflama": [-20.69, -50.55], "BR|atibaia": [-23.12, -46.55], "BR|astorga": [-23.23, -51.67], "BR|astolfo dutra": [-21.32, -42.86], "BR|assis": [-22.66, -50.41], "BR|assai": [-23.37, -50.84], "BR|aruja": [-23.4, -46.32], "BR|artur nogueira": [-22.57, -47.17], "BR|arroio grande": [-32.24, -53.09], "BR|arroio dos ratos": [-30.08, -51.73], "BR|arroio do meio": [-29.4, -51.94], "BR|arraias": [-12.93, -46.94], "BR|arraial do cabo": [-22.97, -42.03], "BR|armacao de buzios": [-22.75, -41.88], "BR|armacao": [-27.75, -48.51], "BR|arinos": [-15.92, -46.11], "BR|arenapolis": [-14.45, -56.85], "BR|areal": [-22.23, -43.11], "BR|areado": [-21.36, -46.15], "BR|arcos": [-20.28, -45.54], "BR|araxa": [-19.59, -46.94], "BR|araucaria": [-25.59, -49.41], "BR|araua": [-11.26, -37.62], "BR|araruama": [-22.87, -42.34], "BR|araras": [-22.36, -47.38], "BR|araraquara": [-21.79, -48.18], "BR|ararangua": [-28.94, -49.5], "BR|arapongas": [-23.42, -51.42], "BR|araguari": [-18.65, -48.19], "BR|araguaiana": [-15.73, -51.83], "BR|aragarcas": [-15.9, -52.25], "BR|aracuai": [-16.85, -42.07], "BR|aracruz": [-19.82, -40.27], "BR|aracoiaba da serra": [-23.51, -47.61], "BR|araci": [-11.33, -38.97], "BR|aracatuba": [-21.21, -50.43], "BR|aracaju": [-10.91, -37.07], "BR|aquidauana": [-20.47, -55.79], "BR|aquidaba": [-10.28, -37.02], "BR|apucarana": [-23.55, -51.46], "BR|apiai": [-24.51, -48.84], "BR|aparecida do taboado": [-20.09, -51.09], "BR|aparecida": [-22.85, -45.23], "BR|antonina": [-25.43, -48.71], "BR|anitapolis": [-27.9, -49.13], "BR|anicuns": [-16.46, -49.96], "BR|anguera": [-12.15, -39.25], "BR|angra dos reis": [-23.01, -44.32], "BR|angatuba": [-23.49, -48.41], "BR|andrelandia": [-21.74, -44.31], "BR|andradina": [-20.9, -51.38], "BR|andradas": [-22.07, -46.57], "BR|anastacio": [-20.48, -55.81], "BR|anapolis": [-16.33, -48.95], "BR|anage": [-14.61, -41.14], "BR|ampere": [-25.91, -53.47], "BR|amparo": [-22.7, -46.76], "BR|americo brasiliense": [-21.72, -48.1], "BR|americana": [-22.74, -47.33], "BR|america dourada": [-11.46, -41.44], "BR|amargosa": [-13.03, -39.6], "BR|alvorada": [-12.48, -49.12], "BR|alvinopolis": [-20.11, -43.05], "BR|alvares machado": [-22.08, -51.47], "BR|alto piquiri": [-24.03, -53.44], "BR|alto parana": [-23.13, -52.32], "BR|altania": [-23.87, -53.9], "BR|alto araguaia": [-17.31, -53.22], "BR|altinopolis": [-21.03, -47.37], "BR|alterosa": [-21.25, -46.14], "BR|alpinopolis": [-20.86, -46.39], "BR|almirante tamandare": [-25.32, -49.31], "BR|almenara": [-16.18, -40.69], "BR|alfredo chaves": [-20.63, -40.75], "BR|alfenas": [-21.43, -45.95], "BR|alem paraiba": [-21.89, -42.7], "BR|alegrete": [-29.78, -55.79], "BR|alegre": [-20.76, -41.53], "BR|alagoinhas": [-12.14, -38.42], "BR|aimores": [-19.5, -41.06], "BR|aguia branca": [-18.98, -40.74], "BR|agudos": [-22.47, -48.99], "BR|aguas vermelhas": [-15.75, -41.46], "BR|aguas formosas": [-17.08, -40.94], "BR|aguas de lindoia": [-22.48, -46.63], "BR|aguai": [-22.06, -46.98], "BR|afonso claudio": [-20.07, -41.12], "BR|adamantina": [-21.69, -51.07], "BR|acucena": [-19.07, -42.55], "BR|acajutiba": [-11.66, -38.02], "BR|abaete": [-19.16, -45.45], "BR|abadiania": [-16.2, -48.71], "BR|guaiba": [-30.11, -51.32], "BR|pontal do parana": [-25.67, -48.51], "BR|uarini": [-2.99, -65.11], "BR|tonantins": [-2.87, -67.8], "BR|tefe": [-3.37, -64.72], "BR|marechal thaumaturgo": [-8.94, -72.79], "BR|tarauaca": [-8.16, -70.77], "BR|sena madureira": [-9.06, -68.67], "BR|sao paulo de olivenca": [-3.38, -68.87], "BR|sao gabriel da cachoeira": [-0.12, -67.09], "BR|santo antonio do ica": [-3.1, -67.94], "BR|santa isabel do rio negro": [-0.41, -65.02], "BR|rio branco": [-9.97, -67.81], "BR|porto walter": [-8.27, -72.74], "BR|porto velho": [-8.76, -63.9], "BR|pauini": [-7.71, -66.98], "BR|novo aripuana": [-5.12, -60.38], "BR|maraa": [-1.82, -65.36], "BR|manoel urbano": [-8.84, -69.26], "BR|manicore": [-5.81, -61.3], "BR|mancio lima": [-7.61, -72.9], "BR|manaus": [-3.1, -60.02], "BR|manaquiri": [-3.32, -60.35], "BR|manacapuru": [-3.3, -60.62], "BR|jutai": [-5.18, -68.9], "BR|humaita": [-7.52, -63.03], "BR|fonte boa": [-2.51, -66.09], "BR|feijo": [-8.17, -70.35], "BR|envira": [-7.3, -70.22], "BR|eirunepe": [-6.66, -69.87], "BR|cruzeiro do sul": [-7.63, -72.68], "BR|codajas": [-3.84, -62.06], "BR|coari": [-4.08, -63.14], "BR|carauari": [-4.88, -66.9], "BR|canutama": [-6.53, -64.38], "BR|boca do acre": [-8.75, -67.4], "BR|boa vista": [2.82, -60.67], "BR|benjamin constant": [-4.38, -70.03], "BR|barcelos": [-0.97, -62.93], "BR|ariquemes": [-9.91, -63.04], "BR|aripuana": [-9.17, -60.63], "BR|anori": [-3.77, -61.64], "BR|alvaraes": [-3.22, -64.8], "BR|iranduba": [-3.28, -60.19], "BR|xapuri": [-10.65, -68.5], "BR|vilhena": [-12.74, -60.15], "BR|senador guiomard": [-10.15, -67.74], "BR|presidente medici": [-11.18, -61.9], "BR|posto fiscal rolim de moura": [-13.08, -62.28], "BR|placido de castro": [-10.34, -67.19], "BR|pimenta bueno": [-11.67, -61.19], "BR|ouro preto do oeste": [-10.75, -62.22], "BR|ji parana": [-10.89, -61.95], "BR|jaru": [-10.44, -62.47], "BR|guajara mirim": [-10.78, -65.34], "BR|cacoal": [-11.44, -61.45], "BR|brasileia": [-11.02, -68.75], "BR|alta floresta": [-9.88, -56.09], "BR|aparecida de goiania": [-16.82, -49.24], "BR|araguana": [-2.95, -45.66], "BR|campo limpo paulista": [-23.21, -46.78], "BR|fernando de noronha distrito estadual": [-3.84, -32.41], "BR|jaboatao dos guararapes": [-8.11, -35.01], "BR|lago dos rodrigues": [-4.61, -44.98], "BR|lauro de freitas": [-12.89, -38.33], "BR|lucas do rio verde": [-13.07, -55.92], "BR|minacu": [-13.53, -48.22], "BR|monte verde": [-22.86, -46.03], "BR|ourilandia do norte": [-6.75, -51.08], "BR|parauapebas": [-6.07, -49.9], "BR|pinhais": [-25.44, -49.19], "BR|portelandia": [-17.35, -52.68], "BR|rio preto da eva": [-2.7, -59.7], "BR|santa maria de jetiba": [-20.03, -40.74], "BR|simoes filho": [-12.78, -38.4], "BR|sinop": [-11.86, -55.5], "BR|teixeira de freitas": [-17.53, -39.74], "BR|vargem grande paulista": [-23.6, -47.03], "BR|xinguara": [-7.1, -49.94], "BR|cambebba": [-3.62, -38.83], "BR|ilha grande": [-23.15, -44.23], "BR|jardim paulista": [-23.57, -46.66], "BR|itacorubi": [-27.58, -48.5], "BR|corrego grande": [-27.6, -48.51], "BR|santa monica": [-27.59, -48.51], "BR|carvoeira": [-27.6, -48.53], "BR|morro da cruz": [-27.58, -48.54], "BR|saco dos limoes": [-27.61, -48.54], "BR|pantanal": [-27.61, -48.52], "BR|costeira do pirajubae": [-27.64, -48.52], "BR|carianos": [-27.66, -48.54], "BR|tapera": [-27.69, -48.55], "BR|freguesia do ribeirao da ilha": [-27.72, -48.56], "BR|atins": [-2.57, -42.74], "BR|residencia moacir pu5bhv": [-26.91, -49.37], "BR|beira rio": [-12.25, -42.76], "BR|butia inferior": [-28.07, -54.89], "BR|nova olina do marnhao": [-2.84, -45.7], "BS|nassau": [25.06, -77.34], "BT|thimphu": [27.47, 89.64], "BW|selebi phikwe": [-21.98, 27.84], "BW|molepolole": [-24.41, 25.5], "BW|gaborone": [-24.65, 25.91], "BW|francistown": [-21.17, 27.51], "BY|horad zhodzina": [54.1, 28.33], "BY|zhlobin": [52.89, 30.02], "BY|vitebsk": [55.19, 30.2], "BY|svyetlahorsk": [52.63, 29.74], "BY|slutsk": [53.03, 27.56], "BY|slonim": [53.09, 25.32], "BY|salihorsk": [52.79, 27.54], "BY|rechytsa": [52.36, 30.39], "BY|polatsk": [55.49, 28.79], "BY|pinsk": [52.12, 26.1], "BY|orsha": [54.51, 30.42], "BY|navapolatsk": [55.53, 28.6], "BY|minsk": [53.9, 27.57], "BY|mazyr": [52.05, 29.25], "BY|maladzyechna": [54.32, 26.85], "BY|mahilyow": [53.92, 30.34], "BY|lida": [53.88, 25.3], "BY|kobryn": [52.21, 24.36], "BY|hrodna": [53.69, 23.83], "BY|homyel": [52.43, 30.98], "BY|brest": [52.1, 23.69], "BY|barysaw": [54.23, 28.51], "BY|baranovichi": [53.13, 26.01], "BY|babruysk": [53.14, 29.22], "BZ|belize city": [17.5, -88.2], "CA|abbotsford": [49.06, -122.25], "CA|ajax": [43.85, -79.03], "CA|aurora": [44, -79.47], "CA|barrie": [44.4, -79.67], "CA|brampton": [43.68, -79.77], "CA|brantford": [43.13, -80.27], "CA|brossard": [45.45, -73.47], "CA|burlington": [43.39, -79.84], "CA|burnaby": [49.27, -122.95], "CA|calgary": [51.05, -114.09], "CA|cambridge": [43.36, -80.31], "CA|chilliwack": [49.17, -121.95], "CA|coquitlam": [49.28, -122.78], "CA|dartmouth": [44.67, -63.58], "CA|delta": [49.14, -122.91], "CA|drummondville": [45.88, -72.48], "CA|edmonton": [53.55, -113.47], "CA|etobicoke": [43.65, -79.57], "CA|fort mcmurray": [56.73, -111.38], "CA|fredericton": [45.95, -66.67], "CA|gatineau": [45.48, -75.7], "CA|granby": [45.4, -72.73], "CA|greater sudbury": [46.49, -80.99], "CA|guelph": [43.55, -80.26], "CA|hamilton": [43.25, -79.85], "CA|kamloops": [50.67, -120.32], "CA|kanata": [45.3, -75.92], "CA|kelowna": [49.88, -119.49], "CA|kingston": [44.23, -76.48], "CA|kitchener": [43.43, -80.51], "CA|laval": [45.57, -73.69], "CA|lethbridge": [49.7, -112.82], "CA|london": [42.98, -81.23], "CA|longueuil": [45.53, -73.52], "CA|maple ridge": [49.22, -122.6], "CA|markham": [43.87, -79.27], "CA|medicine hat": [50.04, -110.68], "CA|milton": [43.52, -79.88], "CA|mississauga": [43.58, -79.66], "CA|moncton": [46.09, -64.8], "CA|montreal": [45.51, -73.59], "CA|nanaimo": [49.17, -123.94], "CA|nepean": [45.34, -75.72], "CA|newmarket": [44.05, -79.47], "CA|new westminster": [49.21, -122.91], "CA|niagara falls": [43.1, -79.07], "CA|norfolk county": [42.83, -80.38], "CA|north bay": [46.32, -79.47], "CA|north york": [43.77, -79.42], "CA|notre dame de grace": [45.48, -73.61], "CA|oakville": [43.45, -79.68], "CA|oshawa": [43.9, -78.85], "CA|ottawa": [45.41, -75.7], "CA|peterborough": [44.3, -78.32], "CA|pickering": [43.9, -79.13], "CA|port coquitlam": [49.27, -122.77], "CA|prince george": [53.92, -122.75], "CA|red deer": [52.27, -113.8], "CA|regina": [50.45, -104.62], "CA|repentigny": [45.74, -73.45], "CA|richmond": [49.17, -123.14], "CA|richmond hill": [43.87, -79.44], "CA|saguenay": [48.42, -71.07], "CA|saint hyacinthe": [45.63, -72.96], "CA|saint jean sur richelieu": [45.31, -73.26], "CA|saint jerome": [45.78, -74], "CA|saint john": [45.27, -66.06], "CA|saint laurent": [45.5, -73.67], "CA|saint leonard": [45.59, -73.6], "CA|sarnia": [42.98, -82.4], "CA|saskatoon": [52.13, -106.67], "CA|sault ste marie": [46.52, -84.33], "CA|sherbrooke": [45.4, -71.9], "CA|sherwood park": [53.52, -113.32], "CA|st albert": [53.63, -113.64], "CA|st catharines": [43.17, -79.24], "CA|surrey": [49.11, -122.83], "CA|terrebonne": [45.7, -73.65], "CA|thunder bay": [48.38, -89.25], "CA|toronto": [43.7, -79.42], "CA|trois rivieres": [46.35, -72.55], "CA|vancouver": [49.25, -123.12], "CA|vaughan": [43.84, -79.5], "CA|victoria": [48.44, -123.35], "CA|waterloo": [43.47, -80.52], "CA|welland": [42.98, -79.25], "CA|white rock": [49.02, -122.8], "CA|windsor": [42.3, -83.02], "CA|winnipeg": [49.88, -97.15], "CA|halifax": [44.65, -63.57], "CA|st john s": [47.56, -52.71], "CA|quebec": [46.81, -71.21], "CA|levis": [46.8, -71.18], "CA|sydney": [46.14, -60.18], "CA|scarborough": [43.77, -79.26], "CA|okanagan": [50.36, -119.35], "CA|jonquiere": [48.42, -71.25], "CA|ladner": [49.09, -123.08], "CA|east york": [43.69, -79.33], "CA|willowdale": [43.77, -79.4], "CA|la haute saint charles": [46.89, -71.37], "CD|uvira": [-3.4, 29.14], "CD|tshikapa": [-6.42, 20.8], "CD|mwene ditu": [-7.01, 23.45], "CD|mweka": [-4.85, 21.56], "CD|mbuji mayi": [-6.14, 23.59], "CD|lodja": [-3.52, 23.6], "CD|lisala": [2.15, 21.52], "CD|kisangani": [0.52, 25.19], "CD|kindu": [-2.94, 25.92], "CD|kasongo": [-4.43, 26.67], "CD|kananga": [-5.9, 22.42], "CD|kamina": [-8.74, 25], "CD|kalemie": [-5.95, 29.19], "CD|kabinda": [-6.14, 24.48], "CD|isiro": [2.77, 27.62], "CD|ilebo": [-4.33, 20.59], "CD|goma": [-1.67, 29.23], "CD|gbadolite": [4.28, 21], "CD|gandajika": [-6.75, 23.95], "CD|butembo": [0.14, 29.29], "CD|buta": [2.79, 24.73], "CD|bunia": [1.56, 30.25], "CD|bumba": [2.19, 22.47], "CD|bukavu": [-2.49, 28.84], "CD|beni": [0.49, 29.47], "CD|lubumbashi": [-11.66, 27.48], "CD|likasi": [-10.98, 26.74], "CD|kolwezi": [-10.71, 25.47], "CD|kipushi": [-11.76, 27.25], "CD|moanda": [-5.93, 12.37], "CD|mbanza ngungu": [-5.26, 14.86], "CD|mbandaka": [0.05, 18.26], "CD|matadi": [-5.84, 13.46], "CD|kinshasa": [-4.33, 15.31], "CD|kikwit": [-5.04, 18.82], "CD|gemena": [3.26, 19.77], "CD|boma": [-5.85, 13.05], "CD|bandundu": [-3.32, 17.38], "CD|masina": [-4.38, 15.39], "CF|mbaiki": [3.87, 17.99], "CF|kaga bandoro": [6.99, 19.19], "CF|bimbo": [4.26, 18.42], "CF|berberati": [4.26, 15.79], "CF|bangui": [4.36, 18.55], "CG|pointe noire": [-4.78, 11.86], "CG|dolisie": [-4.2, 12.67], "CG|kayes": [-4.2, 13.29], "CG|brazzaville": [-4.27, 15.28], "CH|zurich": [47.37, 8.55], "CH|winterthur": [47.51, 8.72], "CH|sankt gallen": [47.42, 9.37], "CH|luzern": [47.05, 8.31], "CH|lugano": [46.01, 8.96], "CH|lausanne": [46.52, 6.63], "CH|geneve": [46.2, 6.15], "CH|bern": [46.95, 7.45], "CH|basel": [47.56, 7.57], "CH|zurich kreis 11": [47.42, 8.52], "CI|yamoussoukro": [6.82, -5.28], "CI|sinfra": [6.62, -5.91], "CI|san pedro": [4.75, -6.64], "CI|oume": [6.38, -5.42], "CI|man": [7.41, -7.55], "CI|korhogo": [9.46, -5.63], "CI|katiola": [8.14, -5.1], "CI|issia": [6.49, -6.59], "CI|grand bassam": [5.21, -3.74], "CI|gagnoa": [6.13, -5.95], "CI|ferkessedougou": [9.59, -5.19], "CI|divo": [5.84, -5.36], "CI|dimbokro": [6.65, -4.71], "CI|danane": [7.26, -8.15], "CI|daloa": [6.88, -6.45], "CI|dabou": [5.33, -4.38], "CI|bouake": [7.69, -5.03], "CI|bouafle": [6.99, -5.74], "CI|bondoukou": [8.04, -2.8], "CI|bingerville": [5.36, -3.89], "CI|anyama": [5.49, -4.05], "CI|agboville": [5.93, -4.21], "CI|adzope": [6.11, -3.86], "CI|abobo": [5.42, -4.02], "CI|abidjan": [5.35, -4], "CI|abengourou": [6.73, -3.5], "CI|seguela": [7.96, -6.67], "CL|yumbel": [-37.1, -72.56], "CL|vina del mar": [-33.02, -71.55], "CL|villarrica": [-39.29, -72.23], "CL|villa alemana": [-33.04, -71.37], "CL|vilcun": [-38.67, -72.23], "CL|vicuna": [-30.04, -70.71], "CL|victoria": [-38.23, -72.33], "CL|valparaiso": [-33.04, -71.63], "CL|vallenar": [-28.58, -70.76], "CL|valdivia": [-39.81, -73.25], "CL|traiguen": [-38.25, -72.67], "CL|tome": [-36.62, -72.96], "CL|tocopilla": [-22.09, -70.2], "CL|teno": [-34.87, -71.16], "CL|temuco": [-38.74, -72.6], "CL|taltal": [-25.41, -70.49], "CL|talcahuano": [-36.72, -73.12], "CL|talca": [-35.43, -71.66], "CL|talagante": [-33.66, -70.93], "CL|san vicente de tagua tagua": [-34.44, -71.08], "CL|san vicente": [-34.43, -71.08], "CL|santiago": [-33.46, -70.65], "CL|santa cruz": [-34.64, -71.37], "CL|san javier": [-35.6, -71.73], "CL|san felipe": [-32.75, -70.73], "CL|san clemente": [-35.54, -71.49], "CL|san carlos": [-36.42, -71.96], "CL|san bernardo": [-33.59, -70.7], "CL|san antonio": [-33.59, -71.61], "CL|salamanca": [-31.78, -70.96], "CL|rio bueno": [-40.33, -72.96], "CL|rengo": [-34.41, -70.86], "CL|rauco": [-34.93, -71.32], "CL|rancagua": [-34.17, -70.74], "CL|quirihue": [-36.28, -72.54], "CL|quilpue": [-33.05, -71.44], "CL|quillota": [-32.88, -71.25], "CL|purranque": [-40.91, -73.16], "CL|punta arenas": [-53.15, -70.91], "CL|puerto varas": [-41.32, -72.99], "CL|quellon": [-43.12, -73.62], "CL|puerto natales": [-51.73, -72.51], "CL|puerto montt": [-41.47, -72.94], "CL|puerto aysen": [-45.4, -72.69], "CL|puente alto": [-33.61, -70.58], "CL|pucon": [-39.28, -71.95], "CL|pitrufquen": [-38.99, -72.64], "CL|penco": [-36.74, -73], "CL|penaflor": [-33.61, -70.88], "CL|parral": [-36.14, -71.83], "CL|panguipulli": [-39.64, -72.33], "CL|paine": [-33.81, -70.74], "CL|ovalle": [-30.6, -71.2], "CL|osorno": [-40.57, -73.13], "CL|nueva imperial": [-38.74, -72.95], "CL|nacimiento": [-37.5, -72.67], "CL|mulchen": [-37.72, -72.24], "CL|monte patria": [-30.69, -70.96], "CL|molina": [-35.11, -71.28], "CL|melipilla": [-33.69, -71.22], "CL|machali": [-34.18, -70.65], "CL|lota": [-37.09, -73.16], "CL|los angeles": [-37.47, -72.35], "CL|los andes": [-32.83, -70.6], "CL|longavi": [-35.96, -71.68], "CL|loncoche": [-39.37, -72.63], "CL|llaillay": [-32.84, -70.96], "CL|linares": [-35.85, -71.59], "CL|limache": [-33.02, -71.27], "CL|lebu": [-37.61, -73.65], "CL|lautaro": [-38.53, -72.44], "CL|la union": [-40.29, -73.08], "CL|la serena": [-29.9, -71.25], "CL|lampa": [-33.29, -70.88], "CL|la ligua": [-32.45, -71.23], "CL|laja": [-37.28, -72.71], "CL|iquique": [-20.21, -70.15], "CL|illapel": [-31.63, -71.17], "CL|hacienda la calera": [-32.78, -71.22], "CL|graneros": [-34.07, -70.73], "CL|freire": [-38.95, -72.63], "CL|el monte": [-33.68, -70.98], "CL|diego de almagro": [-26.37, -70.05], "CL|dalcahue": [-42.38, -73.65], "CL|curico": [-34.98, -71.24], "CL|curanilahue": [-37.48, -73.34], "CL|coronel": [-37.03, -73.14], "CL|coquimbo": [-29.95, -71.34], "CL|copiapo": [-27.37, -70.33], "CL|constitucion": [-35.33, -72.41], "CL|concepcion": [-36.83, -73.05], "CL|collipulli": [-37.95, -72.43], "CL|coihueco": [-36.63, -71.83], "CL|coyhaique": [-45.58, -72.07], "CL|chonchi": [-42.62, -73.78], "CL|chimbarongo": [-34.71, -71.04], "CL|chillan": [-36.61, -72.1], "CL|chiguayante": [-36.93, -73.03], "CL|chicureo abajo": [-33.28, -70.65], "CL|cauquenes": [-35.97, -72.32], "CL|castro": [-42.47, -73.77], "CL|cartagena": [-33.55, -71.61], "CL|carahue": [-38.71, -73.16], "CL|canete": [-37.8, -73.4], "CL|calbuco": [-41.77, -73.13], "CL|calama": [-22.46, -68.92], "CL|cabrero": [-37.03, -72.4], "CL|bulnes": [-36.74, -72.3], "CL|buin": [-33.73, -70.74], "CL|arica": [-18.47, -70.3], "CL|arauco": [-37.25, -73.32], "CL|antofagasta": [-23.65, -70.4], "CL|angol": [-37.8, -72.72], "CL|ancud": [-41.87, -73.82], "CL|las animas": [-39.81, -73.22], "CL|la pintana": [-33.58, -70.63], "CL|lo prado": [-33.44, -70.73], "CL|villa presidente frei nunoa santiago chile": [-33.46, -70.58], "CM|yaounde": [3.87, 11.52], "CM|yagoua": [10.34, 15.23], "CM|wum": [6.38, 10.07], "CM|tiko": [4.08, 9.36], "CM|sangmelima": [2.93, 11.98], "CM|nkoteng": [4.52, 12.03], "CM|nkongsamba": [4.95, 9.94], "CM|ngaoundere": [7.33, 13.58], "CM|mora": [11.05, 14.14], "CM|mokolo": [10.74, 13.8], "CM|meiganga": [6.52, 14.3], "CM|mbouda": [5.63, 10.25], "CM|mbalmayo": [3.52, 11.5], "CM|maroua": [10.59, 14.32], "CM|loum": [4.72, 9.74], "CM|limbe": [4.02, 9.21], "CM|kumbo": [6.2, 10.67], "CM|kumba": [4.64, 9.45], "CM|kribi": [2.94, 9.91], "CM|kousseri": [12.08, 15.03], "CM|guider": [9.93, 13.95], "CM|garoua": [9.3, 13.4], "CM|foumbot": [5.51, 10.63], "CM|foumban": [5.73, 10.9], "CM|edea": [3.8, 10.13], "CM|ebolowa": [2.9, 11.15], "CM|dschang": [5.44, 10.05], "CM|douala": [4.05, 9.7], "CM|bertoua": [4.58, 13.68], "CM|bangangte": [5.14, 10.53], "CM|bamenda": [5.96, 10.15], "CM|bali": [5.89, 10.01], "CM|bafoussam": [5.48, 10.42], "CM|bafia": [4.75, 11.23], "CM|bafang": [5.16, 10.18], "CN|rikaze": [29.25, 88.88], "CN|jiuquan": [39.74, 98.52], "CN|shache": [38.42, 77.24], "CN|qamdo": [31.13, 97.18], "CN|lhasa": [29.65, 91.1], "CN|laojunmiao": [39.83, 97.73], "CN|kashgar": [39.47, 75.99], "CN|jiayuguan": [39.81, 98.29], "CN|hotan": [37.11, 79.94], "CN|deqen": [29.96, 90.72], "CN|xinyuan": [43.43, 83.25], "CN|urumqi": [43.8, 87.6], "CN|turpan": [42.95, 89.18], "CN|shihezi": [44.3, 86.04], "CN|qapqal": [43.8, 81.09], "CN|kuqa": [41.72, 82.93], "CN|korla": [41.76, 86.15], "CN|karamay": [45.58, 84.89], "CN|hami": [42.83, 93.51], "CN|changji": [44.01, 87.3], "CN|baijiantan": [45.69, 85.14], "CN|aral": [40.54, 81.27], "CN|altay": [47.85, 88.13], "CN|aksu": [41.18, 80.28], "CN|zunyi": [27.69, 106.91], "CN|zoucheng": [35.4, 116.97], "CN|yanjiang": [30.12, 104.65], "CN|zigong": [29.34, 104.78], "CN|zhuzhou": [27.83, 113.15], "CN|zhumadian": [32.98, 114.03], "CN|zhujiajiao": [31.11, 121.06], "CN|shangqiu": [34.45, 115.65], "CN|zhuji": [29.72, 120.24], "CN|mizhou": [35.99, 119.4], "CN|zhuanghe": [39.7, 122.99], "CN|zhoukou": [33.63, 114.63], "CN|zhoucun": [36.82, 117.82], "CN|yuxi": [24.36, 102.54], "CN|zhongxing": [33.7, 118.68], "CN|zhongshu": [24.52, 103.77], "CN|zhicheng": [30.3, 111.5], "CN|zhenzhou": [32.28, 119.17], "CN|zhenjiang": [32.21, 119.46], "CN|zhaobaoshan": [29.97, 121.69], "CN|zhengzhou": [34.76, 113.65], "CN|xinghua": [32.94, 119.83], "CN|zhaotong": [27.32, 103.72], "CN|zhaoqing": [23.05, 112.46], "CN|zhaogezhuang": [39.77, 118.41], "CN|zhaoyuan": [37.36, 120.41], "CN|zhanjiang": [21.28, 110.34], "CN|zhangzhou": [24.51, 117.66], "CN|zhangye": [38.93, 100.45], "CN|zibo": [36.79, 118.06], "CN|anyang": [36.1, 114.38], "CN|zhabei": [31.26, 121.46], "CN|zaozhuang": [34.86, 117.55], "CN|zaoyang": [32.13, 112.75], "CN|yuyao": [30.05, 121.15], "CN|yingchuan": [34.16, 113.46], "CN|yuxia": [34.06, 108.63], "CN|kunshan": [31.38, 120.95], "CN|yunyang": [33.45, 112.71], "CN|yunmeng chengguanzhen": [31.06, 113.77], "CN|jinghong": [21.99, 100.73], "CN|pizhou": [34.31, 117.95], "CN|yunfu": [22.93, 112.04], "CN|yuncheng": [35.02, 110.99], "CN|yulinshi": [38.29, 109.74], "CN|yulin": [22.63, 110.15], "CN|wulingyuan": [29.35, 110.54], "CN|yudong": [29.39, 106.52], "CN|yuci": [37.68, 112.73], "CN|yucheng": [34.93, 116.47], "CN|yuanping": [38.72, 112.76], "CN|qianjiang": [30.42, 112.89], "CN|heyuan": [23.73, 114.68], "CN|yongfeng": [27.45, 112.17], "CN|yongchuan": [29.35, 105.89], "CN|yishui": [35.78, 118.63], "CN|zhongxiang": [31.17, 112.58], "CN|yingshang chengguanzhen": [32.63, 116.27], "CN|chengzhong": [30.94, 113.55], "CN|yinchuan": [38.47, 106.27], "CN|yima": [34.74, 111.88], "CN|yigou": [35.81, 114.32], "CN|qingzhou": [36.7, 118.48], "CN|yichun": [47.72, 128.88], "CN|yicheng": [31.36, 119.82], "CN|yichang": [30.71, 111.28], "CN|yibin": [28.76, 104.64], "CN|yatou": [37.16, 122.44], "CN|yashan": [22.2, 109.94], "CN|yanzhou": [35.55, 116.83], "CN|yantai": [37.48, 121.44], "CN|yanliang": [34.66, 109.23], "CN|yangzhou": [32.4, 119.44], "CN|yangshuo": [24.78, 110.49], "CN|zhangjiagang": [31.87, 120.54], "CN|yangquan": [37.86, 113.56], "CN|yangliuqing": [39.14, 117], "CN|yanggu": [36.11, 115.78], "CN|yangcun": [39.36, 117.06], "CN|yancheng": [33.36, 120.16], "CN|tongshan": [34.18, 117.16], "CN|xucheng": [20.33, 110.17], "CN|shangrao": [28.45, 117.94], "CN|xunchang": [28.45, 104.71], "CN|xuchang": [34.03, 113.86], "CN|xuanzhou": [30.95, 118.76], "CN|xixiang": [35.16, 112.87], "CN|xiuying": [20, 110.29], "CN|xiulin": [29.72, 112.4], "CN|xiongzhou": [25.12, 114.3], "CN|guixi": [28.29, 117.21], "CN|xinzhou": [38.41, 112.73], "CN|xinzhi": [36.5, 111.7], "CN|xinyu": [27.8, 114.93], "CN|hancheng": [32.52, 112.35], "CN|xinyang": [32.12, 114.07], "CN|xinxiang": [35.19, 113.8], "CN|xintai": [35.9, 117.75], "CN|xinshi": [31.05, 113.14], "CN|xinpu": [34.6, 119.16], "CN|xinji": [37.9, 115.2], "CN|xining": [36.63, 101.76], "CN|shangmei": [27.74, 111.3], "CN|xingtai": [37.06, 114.49], "CN|ankang": [32.68, 109.02], "CN|xindian": [36.8, 118.29], "CN|xindi": [29.82, 113.47], "CN|feicheng": [35.26, 117.97], "CN|sanshui": [23.15, 112.89], "CN|ximeicun": [24.99, 118.39], "CN|wacheng": [33.78, 114.52], "CN|xihe": [31.69, 113.47], "CN|xichang": [27.9, 102.26], "CN|xiazhuang": [34.92, 118.64], "CN|xiazhen": [34.8, 117.11], "CN|haining": [30.54, 120.69], "CN|zijinglu": [34.76, 112.97], "CN|xiaoweizhai": [26.19, 107.51], "CN|xiaoshan": [30.17, 120.26], "CN|xiaolingwei": [32.03, 118.85], "CN|xiaogan": [30.93, 113.92], "CN|xianyang": [34.34, 108.7], "CN|xiantao": [30.37, 113.44], "CN|xianshuigu": [38.99, 117.38], "CN|xiannu": [32.43, 119.56], "CN|xianning": [29.84, 114.32], "CN|xianju": [28.85, 120.73], "CN|zhuhai": [22.28, 113.57], "CN|wenxing": [28.68, 112.88], "CN|xiangxiang": [27.73, 112.53], "CN|xiangtan": [27.85, 112.9], "CN|xiangyang": [32.04, 112.14], "CN|xiangcheng chengguanzhen": [33.85, 113.48], "CN|xi an": [34.26, 108.93], "CN|xiamen": [24.48, 118.08], "CN|wuzhou": [23.48, 111.32], "CN|wuzhen": [30.75, 120.49], "CN|wuyang": [31.99, 116.25], "CN|wuxue": [29.85, 115.55], "CN|wuxi": [31.57, 120.29], "CN|dongyang": [29.27, 120.23], "CN|changde": [29.03, 111.7], "CN|wuhu": [31.34, 118.37], "CN|wuhan": [30.58, 114.27], "CN|wuhai": [39.68, 106.82], "CN|wuda": [39.5, 106.71], "CN|wucheng": [29.6, 118.17], "CN|wenzhou": [28, 120.67], "CN|wenshang": [35.73, 116.5], "CN|wenling": [28.38, 121.38], "CN|tianfu": [37.26, 122.05], "CN|wenchang": [19.62, 110.75], "CN|weinan": [34.5, 109.51], "CN|weihai": [37.51, 122.11], "CN|weifang": [36.71, 119.1], "CN|wanxian": [30.82, 108.37], "CN|wanning": [18.8, 110.38], "CN|yinzhu": [35.88, 119.98], "CN|wafangdian": [39.62, 122.01], "CN|huangshan": [29.71, 118.31], "CN|loushanguan": [28.14, 106.82], "CN|tongzhou": [39.9, 116.66], "CN|fuding": [27.33, 120.21], "CN|tongren": [27.72, 109.19], "CN|wusong": [30.95, 117.78], "CN|tongchuan": [31.09, 105.09], "CN|tianshui": [34.58, 105.74], "CN|tianpeng": [30.99, 103.94], "CN|tianjin": [39.14, 117.18], "CN|chengtangcun": [35.08, 117.19], "CN|taozhuang": [34.85, 117.33], "CN|tantou": [26.03, 119.6], "CN|tangzhai": [34.43, 116.59], "CN|tangshan": [39.63, 118.18], "CN|tangping": [22.03, 111.94], "CN|tangjiazhuang": [39.74, 118.45], "CN|binhe": [32.69, 112.83], "CN|tanggu": [39.02, 117.65], "CN|taizhou": [32.49, 119.91], "CN|taiyuan": [37.87, 112.56], "CN|taixing": [32.17, 120.01], "CN|taishan": [22.25, 112.78], "CN|tai an": [36.19, 117.12], "CN|suzhou": [31.3, 120.6], "CN|suozhen": [36.95, 118.1], "CN|suizhou": [31.71, 113.36], "CN|suixi": [33.89, 116.77], "CN|suicheng": [33.9, 117.93], "CN|suining": [30.51, 105.57], "CN|songjiang": [31.04, 121.21], "CN|sishui": [35.65, 117.28], "CN|laixi": [36.86, 120.53], "CN|shouguang": [36.88, 118.74], "CN|shizuishan": [39.23, 106.77], "CN|shizilu": [35.17, 118.83], "CN|shiyan": [32.65, 110.78], "CN|shiwan": [23, 113.08], "CN|shitanjing": [39.23, 106.34], "CN|shiqiao": [22.95, 113.36], "CN|shiqi": [22.52, 113.39], "CN|shima": [24.45, 117.81], "CN|shilong": [23.11, 113.85], "CN|tongchuanshi": [35.07, 109.08], "CN|shijiazhuang": [38.04, 114.48], "CN|shenzhen": [22.55, 114.07], "CN|yanta": [36.24, 115.67], "CN|shenjiamen": [29.96, 122.3], "CN|shashi": [30.31, 112.24], "CN|shaping": [22.77, 112.96], "CN|shaoxing": [30, 120.58], "CN|shaowu": [27.34, 117.48], "CN|shaoguan": [24.8, 113.58], "CN|shancheng": [34.8, 116.08], "CN|shanwei": [22.78, 115.35], "CN|shantou": [23.37, 116.71], "CN|shanting": [35.08, 117.46], "CN|shanghai": [31.22, 121.46], "CN|shahecheng": [36.94, 114.51], "CN|sanya": [18.24, 109.51], "CN|sanming": [26.25, 117.62], "CN|runing": [33, 114.35], "CN|fuqing": [25.73, 119.37], "CN|jieyang": [23.54, 116.37], "CN|rizhao": [35.43, 119.46], "CN|renqiu": [38.7, 116.09], "CN|quzhou": [28.96, 118.87], "CN|qujing": [25.48, 103.78], "CN|qufu": [35.6, 116.99], "CN|quanzhou": [24.91, 118.59], "CN|zhuangyuan": [37.31, 120.83], "CN|qiongshan": [20.01, 110.35], "CN|qionghu": [28.84, 112.37], "CN|qinzhou": [21.97, 108.63], "CN|qinnan": [33.25, 119.91], "CN|qinhuangdao": [39.93, 119.59], "CN|jinjiang": [24.82, 118.57], "CN|qingshuping": [27.38, 112.02], "CN|qingquan": [30.45, 115.26], "CN|huai an": [33.59, 119.02], "CN|qingdao": [36.06, 120.38], "CN|qingyuan": [23.7, 113.03], "CN|hongqiao": [26.77, 112.11], "CN|puyang chengguanzhen": [35.71, 115.01], "CN|puyang": [29.46, 119.89], "CN|putian": [25.44, 119.01], "CN|puqi": [29.72, 113.88], "CN|pumiao": [22.76, 108.48], "CN|pulandian": [39.4, 121.97], "CN|poyang": [28.99, 116.67], "CN|pingyin": [36.28, 116.45], "CN|pingyi": [35.5, 117.63], "CN|pingxiang": [27.62, 113.85], "CN|pingshan": [22.99, 114.71], "CN|pingnan": [23.54, 110.39], "CN|pingliang": [35.54, 106.69], "CN|pingdu": [36.78, 119.95], "CN|pingdingshan": [33.74, 113.3], "CN|pengcheng": [36.43, 114.17], "CN|dadukou": [26.55, 101.71], "CN|ningyang": [35.76, 116.79], "CN|yutan": [28.26, 112.56], "CN|ninghai": [29.29, 121.42], "CN|ningbo": [29.88, 121.55], "CN|neijiang": [29.58, 105.06], "CN|nanzhou": [29.36, 112.4], "CN|nanzhang chengguanzhen": [31.78, 111.83], "CN|nanyang": [32.99, 112.53], "CN|nantong": [32.03, 120.87], "CN|pucheng": [27.92, 118.53], "CN|nanping": [26.65, 118.17], "CN|nanning": [22.82, 108.32], "CN|nanma": [36.18, 118.15], "CN|nanlong": [31.35, 106.06], "CN|nanjing": [32.06, 118.78], "CN|nangong": [37.36, 115.37], "CN|nanfeng": [23.73, 111.8], "CN|nandu": [22.85, 110.82], "CN|nanding": [36.75, 118.06], "CN|nanchong": [30.8, 106.08], "CN|nanchang": [28.68, 115.85], "CN|miyang": [24.4, 103.44], "CN|mingshui": [36.72, 117.5], "CN|mingguang": [32.78, 117.96], "CN|minggang": [32.46, 114.05], "CN|mianyang": [31.47, 104.68], "CN|mentougou": [39.94, 116.09], "CN|mengyin": [35.71, 117.93], "CN|mengcheng chengguanzhen": [33.27, 116.57], "CN|meizhou": [24.29, 116.12], "CN|wuchuan": [21.46, 110.77], "CN|majie": [25.03, 102.64], "CN|zhijiang": [30.42, 111.75], "CN|macheng": [31.18, 115.02], "CN|maba": [24.68, 113.6], "CN|lushun": [38.8, 121.27], "CN|luqiao": [28.58, 121.37], "CN|luoyang": [34.68, 112.45], "CN|luorong": [24.41, 109.61], "CN|luohe": [33.56, 114.04], "CN|luocheng": [29.38, 104.03], "CN|lucheng": [31.23, 117.28], "CN|kangding": [30, 101.96], "CN|lubu": [23.17, 112.28], "CN|luancheng": [37.88, 114.65], "CN|loudi": [27.73, 111.99], "CN|longquan": [24.67, 102.16], "CN|longgang": [37.65, 120.33], "CN|licheng": [23.3, 113.82], "CN|guankou": [28.16, 113.63], "CN|puning": [23.31, 116.17], "CN|lishui": [28.46, 119.91], "CN|lintong": [34.38, 109.21], "CN|linyi": [35.06, 118.34], "CN|linxia chengguanzhen": [35.6, 103.21], "CN|linxi": [39.71, 118.45], "CN|linshui": [36.42, 114.2], "CN|linqu": [36.52, 118.54], "CN|linqiong": [30.42, 103.46], "CN|qingnian": [36.84, 115.71], "CN|linping": [30.42, 120.3], "CN|linhai": [28.86, 121.14], "CN|lingcheng": [22.71, 110.35], "CN|lincheng": [19.91, 109.69], "CN|linfen": [36.09, 111.52], "CN|xishan": [27.67, 113.5], "CN|lichuan": [30.3, 108.85], "CN|liaocheng": [36.46, 115.98], "CN|lianzhou": [24.78, 112.37], "CN|lianran": [24.92, 102.48], "CN|wuwei": [37.93, 102.63], "CN|liangxiang": [39.74, 116.13], "CN|lianjiang": [21.65, 110.28], "CN|leshan": [29.56, 103.76], "CN|lengshuitan": [26.41, 111.6], "CN|lengshuijiang": [27.69, 111.43], "CN|leiyang": [26.4, 112.86], "CN|lecheng": [25.13, 113.35], "CN|laohekou": [32.39, 111.67], "CN|lanzhou": [36.06, 103.84], "CN|lanxi": [29.22, 119.47], "CN|lianyuan": [27.69, 111.66], "CN|langfang": [39.51, 116.69], "CN|laizhou": [37.18, 119.94], "CN|laiyang": [36.98, 120.71], "CN|laiwu": [36.19, 117.66], "CN|laibin": [23.7, 109.27], "CN|kunyang": [27.67, 120.57], "CN|kunming": [25.04, 102.72], "CN|kaiyuan": [23.7, 103.3], "CN|kaihua": [23.37, 104.28], "CN|kaifeng": [34.8, 114.31], "CN|juye": [35.39, 116.09], "CN|juegang": [32.32, 121.19], "CN|jiujiang": [29.7, 116], "CN|jishui": [33.73, 115.4], "CN|qianzhou": [28.32, 109.73], "CN|jinzhou": [41.11, 121.14], "CN|jinxiang": [27.43, 120.61], "CN|jinshi": [29.6, 111.87], "CN|jinsha": [32.09, 121.07], "CN|jinji": [23.23, 110.83], "CN|jining": [35.41, 116.58], "CN|jinhua": [29.11, 119.64], "CN|jingzhou": [30.35, 112.19], "CN|tianchang": [38, 114.02], "CN|jingmen": [31.03, 112.2], "CN|jingling": [30.65, 113.1], "CN|jingdezhen": [29.29, 117.21], "CN|jinchang": [38.5, 102.19], "CN|jincheng": [35.5, 112.83], "CN|jinan": [36.67, 117], "CN|jimo": [36.39, 120.46], "CN|jijiang": [29.29, 106.25], "CN|jiexiu": [37.02, 111.91], "CN|jieshou": [33.26, 115.36], "CN|jieshi": [22.81, 115.83], "CN|jiehu": [35.54, 118.46], "CN|jiazi": [22.88, 116.07], "CN|jiaxing": [30.75, 120.75], "CN|jiaozuo": [35.24, 113.23], "CN|jiaozhou": [36.28, 120], "CN|ningde": [26.66, 119.52], "CN|jian ou": [27.04, 118.32], "CN|jiangyan": [32.51, 120.14], "CN|jianguang": [28.19, 115.78], "CN|jiangmen": [22.58, 113.08], "CN|jiangkou": [25.49, 119.2], "CN|yangjiang": [21.86, 111.96], "CN|ji an": [27.12, 114.98], "CN|guangyuan": [32.44, 105.82], "CN|qionghai": [19.24, 110.46], "CN|huzhou": [30.87, 120.09], "CN|hutang": [31.53, 119.49], "CN|huoqiu chengguanzhen": [32.35, 116.29], "CN|humen": [22.82, 113.67], "CN|huizhou": [23.11, 114.42], "CN|huilong": [31.81, 121.66], "CN|huicheng": [23.04, 116.29], "CN|xinhui": [22.46, 113.05], "CN|huazhou": [21.63, 110.58], "CN|huayin": [34.57, 110.07], "CN|huangzhou": [30.45, 114.8], "CN|huangyan": [28.65, 121.27], "CN|huangshi": [30.25, 115.05], "CN|dasha": [23.11, 113.44], "CN|huangpi": [30.88, 114.38], "CN|huangmei": [30.19, 116.02], "CN|huanggang": [23.68, 117], "CN|daxing": [39.74, 116.33], "CN|dingcheng": [32.13, 115.04], "CN|huaiyuan chengguanzhen": [32.96, 117.17], "CN|huainan": [32.63, 117], "CN|huaicheng": [23.92, 112.18], "CN|huaihua": [27.56, 110], "CN|huaidian": [33.43, 115.03], "CN|huaibei": [33.97, 116.79], "CN|hongjiang": [27.11, 110], "CN|heze": [35.24, 115.47], "CN|hechuan": [29.99, 106.26], "CN|yiyang": [28.59, 112.33], "CN|hepo": [23.43, 115.83], "CN|hengyang": [26.89, 112.62], "CN|hengshui": [37.73, 115.7], "CN|hefei": [31.86, 117.28], "CN|hede": [33.77, 120.26], "CN|hecun": [36.53, 114.11], "CN|hebi": [35.9, 114.19], "CN|hanzhong": [33.08, 107.02], "CN|fu an": [27.06, 119.65], "CN|hanting": [36.77, 119.21], "CN|hangzhou": [30.29, 120.16], "CN|hangu": [39.25, 117.79], "CN|handan": [36.6, 114.47], "CN|hanchuan": [30.65, 113.77], "CN|haizhou": [34.58, 119.13], "CN|jiaojiang": [28.7, 121.47], "CN|haimen": [23.19, 116.61], "CN|haikou": [20.05, 110.34], "CN|guozhen": [34.37, 107.36], "CN|guli": [28.88, 120.03], "CN|guiyang": [26.58, 106.72], "CN|guiren": [33.67, 118.19], "CN|guiping": [23.39, 110.07], "CN|guilin": [25.28, 110.29], "CN|guigang": [23.1, 109.61], "CN|gucheng chengguanzhen": [32.27, 111.63], "CN|guangzhou": [23.12, 113.25], "CN|guangshui": [31.62, 114], "CN|gejiu": [23.36, 103.15], "CN|gaozhou": [21.94, 110.85], "CN|gaoyou": [32.79, 119.44], "CN|gaoping": [30.78, 106.1], "CN|gaomi": [36.38, 119.75], "CN|gaogou": [34.02, 119.19], "CN|gantang": [27.44, 111.97], "CN|fuzhou": [26.06, 119.31], "CN|fuyang": [32.9, 115.82], "CN|qingyang": [37.5, 121.26], "CN|fuling": [29.71, 107.4], "CN|foshan": [23.03, 113.13], "CN|fenyi": [27.81, 114.67], "CN|fengxian": [34.7, 116.59], "CN|fengrun": [39.83, 118.12], "CN|fengkou": [30.08, 113.33], "CN|fangshan": [39.69, 116], "CN|ezhou": [30.4, 114.83], "CN|enshi": [30.3, 109.48], "CN|encheng": [22.19, 112.3], "CN|duyun": [26.27, 107.52], "CN|duobao": [30.67, 112.69], "CN|ducheng": [23.24, 111.53], "CN|xinyi": [22.37, 110.95], "CN|shengli": [37.46, 118.49], "CN|dongtai": [32.85, 120.31], "CN|dongsheng": [39.82, 109.98], "CN|dongkan": [34, 119.83], "CN|donghai": [22.95, 115.64], "CN|dongguan": [23.02, 113.75], "CN|dongdu": [35.85, 117.7], "CN|dongcun": [36.78, 121.16], "CN|dingzhou": [38.51, 115], "CN|dingtao": [35.07, 115.57], "CN|dezhou": [37.45, 116.31], "CN|deyang": [31.13, 104.38], "CN|deqing": [30.54, 119.96], "CN|dengzhou": [37.81, 120.76], "CN|songyang": [34.46, 113.03], "CN|dazhong": [33.2, 120.46], "CN|zhangjiajie": [29.13, 110.48], "CN|daye": [30.08, 114.95], "CN|lijiang": [26.87, 100.22], "CN|dazhou": [31.22, 107.5], "CN|dawukou": [39.04, 106.4], "CN|datong": [40.09, 113.29], "CN|fenghua": [29.66, 121.41], "CN|daokou": [35.56, 114.51], "CN|danshui": [22.8, 114.47], "CN|danjiangkou": [32.54, 111.51], "CN|gushu": [31.56, 118.48], "CN|xincheng": [33.63, 115.18], "CN|daliang": [22.84, 113.25], "CN|dalian": [38.91, 121.6], "CN|dali": [25.58, 100.21], "CN|chuzhou": [32.32, 118.3], "CN|yangchun": [22.17, 111.78], "CN|yiwu": [29.32, 120.08], "CN|chongqing": [29.56, 106.55], "CN|chonglong": [29.78, 104.85], "CN|chizhou": [30.66, 117.48], "CN|chenzhou": [25.8, 113.03], "CN|chengyang": [35.58, 118.83], "CN|jiangyin": [31.91, 120.26], "CN|chengdu": [30.67, 104.07], "CN|chenghua": [23.46, 116.77], "CN|chaozhou": [23.65, 116.62], "CN|chaohu": [31.6, 117.87], "CN|changzhou": [31.77, 119.95], "CN|changzhi": [35.21, 111.74], "CN|changsha": [28.2, 112.97], "CN|changqing": [36.56, 116.73], "CN|changli": [39.7, 119.15], "CN|changleng": [28.7, 115.82], "CN|caohe": [30.23, 115.43], "CN|weining": [26.85, 104.23], "CN|cangzhou": [38.32, 116.87], "CN|caidian": [30.58, 114.03], "CN|buhe": [30.29, 112.23], "CN|bozhou": [33.88, 115.77], "CN|botou": [38.07, 116.57], "CN|boshan": [36.48, 117.83], "CN|baise city": [23.9, 106.61], "CN|binzhou": [37.37, 118.02], "CN|bijie": [27.3, 105.29], "CN|bianzhuang": [34.85, 118.04], "CN|bengbu": [32.94, 117.36], "CN|beijing": [39.91, 116.4], "CN|beihai": [21.48, 109.1], "CN|beidao": [34.57, 105.89], "CN|beidaihehaibin": [39.82, 119.52], "CN|beibei": [29.83, 106.44], "CN|baoying": [33.23, 119.31], "CN|langzhong": [31.55, 105.99], "CN|baoding": [38.85, 115.49], "CN|baiyin": [36.55, 104.17], "CN|baihe": [22.13, 107.23], "CN|shangyu": [30.02, 120.87], "CN|babu": [24.42, 111.52], "CN|anxiang": [29.4, 112.15], "CN|anshun": [26.25, 105.93], "CN|anqiu": [36.43, 119.19], "CN|anqing": [30.51, 117.05], "CN|mabai": [23.01, 104.45], "CN|anlu": [31.26, 113.68], "CN|anjiang": [27.32, 110.1], "CN|anbu": [23.45, 116.68], "CN|jiangyou": [31.77, 104.72], "CN|zhoushan": [29.99, 122.2], "CN|mudu": [31.26, 120.52], "CN|songling": [31.19, 120.72], "CN|zhongshan": [21.32, 110.57], "CN|dadonghai": [18.22, 109.51], "CN|lianghu": [29.99, 120.9], "CN|zhoucheng": [35.91, 116.31], "CN|dalianwan": [39.03, 121.7], "CN|yueyang": [29.37, 113.09], "CN|santangpu": [27.41, 111.99], "CN|zhenlai": [45.85, 123.3], "CN|zhengjiatun": [43.51, 123.51], "CN|zhaozhou": [45.68, 125.32], "CN|zhaodong": [46.07, 125.98], "CN|zhangjiakou": [40.81, 114.88], "CN|zhalantun": [48.01, 122.74], "CN|yushu": [44.8, 126.53], "CN|youhao": [47.85, 128.84], "CN|yingkou": [40.66, 122.23], "CN|yilan": [46.32, 129.55], "CN|yebaishou": [41.4, 119.64], "CN|yantongshan": [43.29, 126.01], "CN|yanji": [42.91, 129.51], "CN|yakeshi": [49.28, 120.73], "CN|zhangjiakou shi xuanhua qu": [40.61, 115.04], "CN|xiuyan": [40.29, 123.27], "CN|xinqing": [48.29, 129.52], "CN|xinmin": [41.99, 122.83], "CN|xinglongshan": [43.96, 125.47], "CN|xingcheng": [40.62, 120.72], "CN|xilin hot": [43.97, 116.03], "CN|xifeng": [42.74, 124.72], "CN|xiaoshi": [41.3, 124.12], "CN|wuchang": [44.91, 127.15], "CN|wangqing": [43.32, 129.76], "CN|hepingjie": [42.06, 126.92], "CN|wangkui": [46.83, 126.48], "CN|ulanhot": [46.08, 122.08], "CN|tumen": [42.97, 129.84], "CN|tongliao": [43.61, 122.27], "CN|tonghua": [41.72, 125.93], "CN|tieling": [42.29, 123.84], "CN|tieli": [46.98, 128.04], "CN|guangming": [45.33, 122.78], "CN|tailai": [46.39, 123.41], "CN|taikang": [46.86, 124.44], "CN|tahe": [52.33, 124.73], "CN|sujiatun": [41.66, 123.34], "CN|suileng": [47.25, 127.1], "CN|suihua": [46.64, 127], "CN|songjianghe": [42.19, 127.48], "CN|siping": [43.16, 124.38], "CN|shunyi": [40.12, 116.65], "CN|shulan": [44.42, 126.95], "CN|shuangyashan": [46.64, 131.15], "CN|shuangyang": [43.52, 125.67], "CN|shuangcheng": [45.35, 126.28], "CN|shiguai": [40.71, 110.29], "CN|shenyang": [41.79, 123.43], "CN|shanhecun": [45.71, 128.58], "CN|shanhaiguan": [40, 119.75], "CN|shangzhi": [45.21, 127.97], "CN|sanchazi": [42.08, 126.6], "CN|salaqi": [40.54, 110.51], "CN|fendou": [46.64, 124.86], "CN|taihecun": [45.76, 130.85], "CN|qiqihar": [47.34, 123.96], "CN|qinggang": [46.68, 126.11], "CN|songyuan": [45.13, 124.83], "CN|pingzhuang": [42.04, 119.29], "CN|panshi": [42.94, 126.06], "CN|panshan": [41.19, 122.05], "CN|nianzishan": [47.52, 122.88], "CN|nenjiang": [49.17, 125.22], "CN|nehe": [48.48, 124.83], "CN|nantai": [40.92, 122.8], "CN|nanpiao": [41.1, 120.75], "CN|lianhe": [47.13, 129.27], "CN|mujiayingzi": [42.12, 118.78], "CN|mudanjiang": [44.58, 129.6], "CN|mishan": [45.55, 131.88], "CN|mingyue": [43.11, 128.92], "CN|meihekou": [42.53, 125.68], "CN|manzhouli": [49.6, 117.43], "CN|longjing": [42.77, 129.42], "CN|longjiang": [47.33, 123.18], "CN|longfeng": [46.53, 125.1], "CN|liuhe": [42.24, 125.72], "CN|lishu": [43.3, 124.33], "CN|linkou": [45.29, 130.26], "CN|linjiang": [41.81, 126.91], "CN|lingyuan": [41.24, 119.4], "CN|lingdong": [46.57, 131.15], "CN|liaozhong": [41.51, 122.72], "CN|liaoyuan": [42.9, 125.14], "CN|liaoyang": [41.27, 123.17], "CN|langxiang": [46.95, 128.87], "CN|langtoucun": [40.04, 124.34], "CN|kuandian": [40.73, 124.78], "CN|kaitong": [44.81, 123.08], "CN|jixi": [45.3, 130.96], "CN|jiutai": [44.15, 125.83], "CN|jiupu": [41.07, 122.95], "CN|jishu": [44.32, 126.8], "CN|lianshan": [40.76, 120.85], "CN|jilin": [43.85, 126.56], "CN|jidong": [45.22, 131.08], "CN|minzhu": [43.72, 127.33], "CN|jiamusi": [46.8, 130.32], "CN|jalai nur": [49.45, 117.7], "CN|jiagedaqi": [50.42, 124.12], "CN|hushitai": [41.94, 123.5], "CN|hunchun": [42.87, 130.36], "CN|hulan ergi": [47.2, 123.63], "CN|hulan": [45.98, 126.6], "CN|huinan": [42.62, 126.26], "CN|huanren": [41.26, 125.37], "CN|huangnihe": [43.56, 128.02], "CN|huanan": [46.22, 130.53], "CN|huadian": [42.96, 126.75], "CN|honggang": [46.4, 124.88], "CN|hohhot": [40.81, 111.65], "CN|helong": [42.54, 129], "CN|heishan": [41.69, 122.11], "CN|heihe": [50.24, 127.49], "CN|hegang": [47.35, 130.3], "CN|harbin": [45.75, 126.65], "CN|hailun": [47.46, 126.95], "CN|hailin": [44.57, 129.39], "CN|hailar": [49.2, 119.7], "CN|haicheng": [40.85, 122.75], "CN|gongzhuling": [43.5, 124.82], "CN|gongchangling": [41.12, 123.45], "CN|genhe": [50.78, 121.52], "CN|gannan": [47.91, 123.5], "CN|fuyu": [45.18, 124.82], "CN|fuxin": [42.02, 121.66], "CN|fushun": [41.89, 123.94], "CN|fuli": [46.72, 131.14], "CN|fujin": [47.26, 132.03], "CN|beichengqu": [40.44, 113.15], "CN|fengcheng": [40.45, 124.07], "CN|erdaojiang": [41.78, 126.03], "CN|dunhua": [43.37, 128.24], "CN|dongning": [44.06, 131.12], "CN|dongling": [41.81, 123.58], "CN|dongfeng": [42.64, 125.51], "CN|dongxing": [45.36, 130.79], "CN|dehui": [44.53, 125.7], "CN|dashitou": [43.31, 128.51], "CN|dashiqiao": [40.64, 122.5], "CN|daqing": [46.58, 125], "CN|dandong": [40.13, 124.39], "CN|linghai": [41.17, 121.37], "CN|dalai": [45.5, 124.3], "CN|chifeng": [42.27, 118.96], "CN|chengzihe": [45.33, 131.07], "CN|chengde": [40.95, 117.96], "CN|chaoyang": [41.57, 120.46], "CN|changtu": [42.78, 124.1], "CN|changping": [40.22, 116.23], "CN|changling": [44.27, 124], "CN|changchun": [43.88, 125.32], "CN|chaihe": [44.76, 129.68], "CN|boli": [45.75, 130.57], "CN|benxi": [41.29, 123.77], "CN|beipiao": [41.79, 120.78], "CN|bei an": [48.27, 126.6], "CN|bayan": [46.08, 127.4], "CN|baotou": [40.58, 110.02], "CN|baoshan": [46.56, 131.42], "CN|baoqing": [46.33, 132.21], "CN|bamiantong": [44.92, 130.52], "CN|baishishan": [43.58, 127.57], "CN|baiquan": [47.61, 126.08], "CN|baicheng": [45.61, 122.82], "CN|baishan": [41.94, 126.42], "CN|anshan": [41.12, 122.99], "CN|anda": [46.4, 125.31], "CN|oroqen zizhiqi": [50.57, 123.72], "CN|acheng": [45.55, 126.98], "CN|shilin": [24.82, 103.33], "CN|changshu city": [31.65, 120.74], "CN|shixing": [24.95, 114.07], "CN|jiashan": [30.85, 120.93], "CN|fenghuang": [27.94, 109.6], "CN|zhu cheng city": [36, 119.4], "CN|shangri la": [27.83, 99.71], "CN|ordos": [39.61, 109.78], "CN|wenshan city": [23.36, 104.25], "CN|liupanshui": [26.59, 104.83], "CN|jianshui": [24.28, 101.22], "CN|huocheng": [44.05, 80.87], "CN|bayan nur": [40.74, 107.39], "CO|zipaquira": [5.02, -74], "CO|zarzal": [4.39, -76.07], "CO|zaragoza": [7.49, -74.87], "CO|zapatoca": [6.82, -73.27], "CO|zambrano": [9.75, -74.82], "CO|yumbo": [3.58, -76.49], "CO|yotoco": [3.86, -76.38], "CO|yopal": [5.34, -72.4], "CO|yondo": [7.01, -73.91], "CO|yolombo": [6.6, -75.01], "CO|yarumal": [6.96, -75.42], "CO|yaguara": [2.66, -75.52], "CO|viterbo": [5.06, -75.87], "CO|viota": [4.44, -74.52], "CO|villeta": [5.01, -74.47], "CO|villavicencio": [4.14, -73.63], "CO|villa del rosario": [7.83, -72.47], "CO|villapinzon": [5.22, -73.59], "CO|villanueva": [5.28, -71.97], "CO|villamaria": [5.05, -75.51], "CO|villagarzon": [1.04, -76.63], "CO|villa de leyva": [5.63, -73.52], "CO|venecia": [5.96, -75.74], "CO|venadillo": [4.72, -74.93], "CO|velez": [6.01, -73.67], "CO|valledupar": [10.46, -73.25], "CO|valencia": [8.26, -76.15], "CO|usiacuri": [10.74, -74.98], "CO|urumita": [10.56, -73.01], "CO|urrao": [6.32, -76.13], "CO|uribia": [11.72, -72.27], "CO|villa de san diego de ubate": [5.31, -73.82], "CO|turbo": [8.09, -76.73], "CO|turbana": [10.27, -75.44], "CO|turbaco": [10.33, -75.41], "CO|tuquerres": [1.09, -77.62], "CO|tunja": [5.54, -73.37], "CO|tumaco": [1.79, -78.79], "CO|tulua": [4.08, -76.2], "CO|tubara": [10.88, -74.98], "CO|trujillo": [4.21, -76.32], "CO|toro": [4.61, -76.08], "CO|tolu viejo": [9.45, -75.44], "CO|santiago de tolu": [9.52, -75.58], "CO|toledo": [7.31, -72.48], "CO|tocancipa": [4.97, -73.91], "CO|tocaima": [4.46, -74.63], "CO|timbiqui": [2.77, -77.67], "CO|timana": [1.97, -75.93], "CO|tierralta": [8.17, -76.06], "CO|tibu": [8.64, -72.74], "CO|tamesis": [5.66, -75.71], "CO|tame": [6.46, -71.74], "CO|talaigua viejo": [9.31, -74.59], "CO|tado": [5.27, -76.56], "CO|supia": [5.45, -75.65], "CO|sucre": [8.81, -74.72], "CO|suarez": [2.95, -76.7], "CO|suan": [10.33, -74.88], "CO|sopo": [4.91, -73.94], "CO|soplaviento": [10.39, -75.14], "CO|sonson": [5.71, -75.31], "CO|soledad": [10.92, -74.76], "CO|sogamoso": [5.71, -72.93], "CO|socorro": [6.47, -73.26], "CO|soata": [6.33, -72.68], "CO|soacha": [4.58, -74.22], "CO|sitionuevo": [10.78, -74.72], "CO|sincelejo": [9.3, -75.4], "CO|san luis de since": [9.24, -75.15], "CO|simiti": [7.96, -73.94], "CO|silvia": [2.62, -76.38], "CO|silvania": [4.4, -74.39], "CO|sibundoy": [1.2, -76.92], "CO|sibate": [4.49, -74.26], "CO|sevilla": [4.26, -75.93], "CO|segovia": [7.08, -74.7], "CO|sardinata": [8.08, -72.8], "CO|san zenon": [9.24, -74.5], "CO|san vicente de chucuri": [6.88, -73.41], "CO|san vicente": [6.29, -75.33], "CO|santuario": [6.14, -75.26], "CO|santo tomas": [10.76, -74.75], "CO|santa rosa de viterbo": [5.87, -72.98], "CO|santa rosa de osos": [6.65, -75.46], "CO|santa rosa de cabal": [4.87, -75.62], "CO|santa rosa": [10.44, -75.37], "CO|santander de quilichao": [3.01, -76.48], "CO|santa marta": [11.24, -74.2], "CO|santa lucia": [10.32, -74.96], "CO|santa catalina": [10.6, -75.29], "CO|santa barbara": [5.87, -75.57], "CO|santa ana": [9.32, -74.57], "CO|san roque": [6.49, -75.02], "CO|san rafael": [6.29, -75.03], "CO|san pelayo": [8.96, -75.84], "CO|san pedro de uraba": [8.28, -76.38], "CO|san pedro": [9.4, -75.06], "CO|san pablo": [10.05, -75.27], "CO|san onofre": [9.74, -75.53], "CO|la dorada": [5.45, -74.66], "CO|san martin": [3.7, -73.7], "CO|san marcos": [8.66, -75.13], "CO|san juan nepomuceno": [9.95, -75.08], "CO|san juan de uraba": [8.76, -76.53], "CO|san juan del cesar": [10.77, -73], "CO|san juan de betulia": [9.27, -75.24], "CO|san jacinto": [9.83, -75.12], "CO|san gil": [6.56, -73.14], "CO|san estanislao": [10.4, -75.15], "CO|sandona": [1.29, -77.47], "CO|san diego": [10.34, -73.18], "CO|san carlos": [8.8, -75.7], "CO|san bernardo del viento": [9.35, -75.95], "CO|san benito abad": [8.93, -75.03], "CO|san antonio": [9.93, -74.69], "CO|san antero": [9.37, -75.76], "CO|san andres": [12.58, -81.71], "CO|san alberto": [7.76, -73.39], "CO|san agustin": [1.88, -76.27], "CO|sampues": [9.18, -75.38], "CO|samaniego": [1.34, -77.6], "CO|salgar": [5.97, -75.97], "CO|saldana": [3.93, -75.02], "CO|salamina": [5.41, -75.49], "CO|sahagun": [8.95, -75.44], "CO|sabaneta": [6.15, -75.62], "CO|sabanalarga": [10.63, -74.92], "CO|sabanagrande": [10.79, -74.76], "CO|sabana de torres": [7.39, -73.5], "CO|rovira": [4.24, -75.24], "CO|roldanillo": [4.41, -76.15], "CO|rivera": [2.78, -75.26], "CO|risaralda": [5.17, -75.77], "CO|rio viejo": [8.59, -73.84], "CO|riosucio": [5.42, -75.7], "CO|rionegro": [6.16, -75.37], "CO|riohacha": [11.54, -72.91], "CO|riofrio": [4.16, -76.29], "CO|rio de oro": [8.29, -73.38], "CO|rioblanco": [3.53, -75.65], "CO|retiro": [6.06, -75.5], "CO|restrepo": [3.82, -76.52], "CO|repelon": [10.5, -75.12], "CO|remolino": [10.7, -74.72], "CO|remedios": [7.03, -74.69], "CO|ramiriqui": [5.4, -73.34], "CO|quinchia": [5.34, -75.73], "CO|quimbaya": [4.62, -75.76], "CO|quibdo": [5.69, -76.66], "CO|purisima de la concepcion": [9.24, -75.72], "CO|purificacion": [3.86, -74.93], "CO|pupiales": [0.87, -77.64], "CO|puerto wilches": [7.35, -73.9], "CO|puerto tejada": [3.23, -76.42], "CO|puerto santander": [8.36, -72.41], "CO|puerto salgar": [5.46, -74.65], "CO|puerto yuca": [2.94, -73.21], "CO|puerto rico": [1.91, -75.16], "CO|puerto lopez": [4.1, -72.96], "CO|puerto lleras": [3.02, -73.4], "CO|puerto leguizamo": [-0.19, -74.78], "CO|inirida": [3.87, -67.92], "CO|puerto colombia": [10.99, -74.95], "CO|puerto carreno": [6.19, -67.49], "CO|puerto boyaca": [5.98, -74.59], "CO|puerto berrio": [6.49, -74.4], "CO|puerto asis": [0.51, -76.5], "CO|puente nacional": [5.88, -73.68], "CO|puebloviejo": [10.99, -74.28], "CO|pueblorrico": [5.79, -75.84], "CO|pueblo nuevo": [8.24, -74.96], "CO|pradera": [3.42, -76.24], "CO|popayan": [2.44, -76.61], "CO|ponedera": [10.64, -74.75], "CO|polonuevo": [10.78, -74.85], "CO|playarrica": [4.06, -75.41], "CO|planeta rica": [8.41, -75.59], "CO|planadas": [3.2, -75.65], "CO|pizarro": [4.95, -77.37], "CO|salahonda": [2.04, -78.66], "CO|pivijay": [10.46, -74.62], "CO|pitalito": [1.85, -76.05], "CO|pinillos": [8.92, -74.47], "CO|pijino del carmen": [9.33, -74.45], "CO|pijao": [4.33, -75.7], "CO|piedecuesta": [6.99, -73.05], "CO|pesca": [5.55, -73.05], "CO|pereira": [4.81, -75.7], "CO|pensilvania": [5.38, -75.16], "CO|pelaya": [8.69, -73.66], "CO|payande": [4.3, -75.1], "CO|patia": [2.07, -77.05], "CO|pasto": [1.21, -77.28], "CO|pamplona": [7.38, -72.65], "CO|palmito": [9.33, -75.54], "CO|palmira": [3.54, -76.3], "CO|palmar de varela": [10.74, -74.75], "CO|palestina": [5.02, -75.63], "CO|palermo": [2.89, -75.44], "CO|paipa": [5.78, -73.12], "CO|pailitas": [8.96, -73.63], "CO|belalcazar": [2.65, -75.97], "CO|padua": [5.13, -75.14], "CO|pacora": [5.53, -75.46], "CO|pacho": [5.13, -74.16], "CO|ovejas": [9.53, -75.23], "CO|ortega": [3.94, -75.22], "CO|olaya herrera": [1.25, -77.49], "CO|ocana": [8.24, -73.36], "CO|obando": [4.58, -75.97], "CO|norcasia": [5.58, -74.89], "CO|nemocon": [5.07, -73.88], "CO|neiva": [2.93, -75.28], "CO|neira": [5.17, -75.52], "CO|necocli": [8.43, -76.79], "CO|nechi": [8.09, -74.78], "CO|natagaima": [3.62, -75.09], "CO|muzo": [5.54, -74.11], "CO|mosquera": [4.71, -74.23], "CO|morales": [2.75, -76.63], "CO|monteria": [8.75, -75.88], "CO|montenegro": [4.57, -75.75], "CO|montelibano": [7.98, -75.42], "CO|montecristo": [8.3, -74.47], "CO|monitos": [8.25, -76.05], "CO|moniquira": [5.88, -73.57], "CO|mompos": [9.24, -74.43], "CO|momil": [9.24, -75.67], "CO|mocoa": [1.15, -76.65], "CO|mitu": [1.26, -70.23], "CO|mistrato": [5.3, -75.88], "CO|miranda": [3.25, -76.23], "CO|melgar": [4.2, -74.64], "CO|medellin": [6.25, -75.56], "CO|marsella": [4.94, -75.74], "CO|marquetalia": [5.3, -75.05], "CO|san sebastian de mariquita": [5.2, -74.89], "CO|marinilla": [6.17, -75.34], "CO|maria la baja": [9.98, -75.3], "CO|manzanares": [5.25, -75.15], "CO|manizales": [5.07, -75.52], "CO|mani": [4.82, -72.28], "CO|manaure": [11.78, -72.44], "CO|manati": [10.45, -74.96], "CO|malambo": [10.86, -74.77], "CO|malaga": [6.7, -72.73], "CO|majagual": [8.54, -74.63], "CO|maicao": [11.38, -72.24], "CO|mahates": [10.23, -75.19], "CO|magangue": [9.24, -74.75], "CO|madrid": [4.73, -74.26], "CO|luruaco": [10.62, -75.15], "CO|los patios": [7.84, -72.5], "CO|los palmitos": [9.38, -75.27], "CO|lorica": [9.24, -75.81], "CO|libano": [4.92, -75.06], "CO|leticia": [-4.22, -69.94], "CO|lerida": [4.86, -74.91], "CO|lebrija": [7.11, -73.22], "CO|la virginia": [4.9, -75.88], "CO|la victoria": [4.52, -76.04], "CO|la vega": [5, -74.34], "CO|la union": [4.53, -76.1], "CO|la tebaida": [4.45, -75.79], "CO|la plata": [2.39, -75.89], "CO|la pintada": [5.75, -75.61], "CO|la paz": [10.38, -73.17], "CO|la mesa": [5.27, -73.92], "CO|la jagua de ibirico": [9.56, -73.33], "CO|la gloria": [8.62, -73.8], "CO|la estrella": [6.16, -75.64], "CO|la cruz": [1.6, -76.97], "CO|la chamba": [4.03, -74.87], "CO|la ceja": [6.03, -75.43], "CO|la calera": [4.72, -73.97], "CO|junin": [4.78, -75.02], "CO|juan de acosta": [10.83, -75.03], "CO|jerico": [5.79, -75.79], "CO|jardin": [5.6, -75.82], "CO|jamundi": [3.26, -76.53], "CO|ituango": [7.17, -75.76], "CO|itagui": [6.18, -75.6], "CO|istmina": [5.16, -76.68], "CO|ipiales": [0.83, -77.64], "CO|ibague": [4.44, -75.23], "CO|honda": [5.21, -74.74], "CO|guateque": [5.01, -73.47], "CO|guatape": [6.23, -75.16], "CO|guarne": [6.28, -75.44], "CO|guapi": [2.57, -77.89], "CO|guamo": [4.03, -74.97], "CO|guamal": [9.14, -74.22], "CO|guaitarilla": [1.13, -77.55], "CO|guaduas": [5.07, -74.59], "CO|guacari": [3.76, -76.33], "CO|granada": [3.55, -73.71], "CO|gonzalez": [8.39, -73.38], "CO|giron": [7.07, -73.17], "CO|girardot city": [4.3, -74.81], "CO|ginebra": [3.72, -76.27], "CO|gigante": [2.39, -75.55], "CO|genova": [4.32, -75.77], "CO|garzon": [2.2, -75.63], "CO|garagoa": [5.08, -73.36], "CO|gamarra": [8.32, -73.74], "CO|galeras": [9.16, -75.05], "CO|galapa": [10.9, -74.89], "CO|gaitania": [3.15, -75.82], "CO|fusagasuga": [4.34, -74.36], "CO|funza": [4.72, -74.21], "CO|fundacion": [10.52, -74.19], "CO|frontino": [6.77, -76.13], "CO|fresno": [5.15, -75.04], "CO|fonseca": [10.89, -72.85], "CO|fomeque": [4.49, -73.9], "CO|floridablanca": [7.06, -73.09], "CO|florida": [3.32, -76.23], "CO|florencia": [1.61, -75.61], "CO|flandes": [4.29, -74.82], "CO|filandia": [4.67, -75.66], "CO|filadelfia": [5.3, -75.56], "CO|falan": [5.12, -74.95], "CO|facatativa": [4.81, -74.35], "CO|espinal": [4.15, -74.88], "CO|envigado": [6.18, -75.59], "CO|el zulia": [7.93, -72.6], "CO|el tambo": [1.41, -77.39], "CO|el rosal": [4.85, -74.26], "CO|el reten": [10.61, -74.27], "CO|el pinon": [10.4, -74.82], "CO|el paujil": [1.57, -75.33], "CO|el paso": [9.66, -73.75], "CO|el molino": [10.65, -72.92], "CO|el dovio": [4.51, -76.24], "CO|el doncello": [1.68, -75.28], "CO|el copey": [10.15, -73.96], "CO|el charco": [2.48, -78.11], "CO|el cerrito": [3.69, -76.31], "CO|el carmen de bolivar": [9.72, -75.12], "CO|el carmen": [8.51, -73.45], "CO|el bordo": [2.12, -76.98], "CO|el banco": [9, -73.98], "CO|el bagre": [7.6, -74.81], "CO|duitama": [5.82, -73.03], "CO|dosquebradas": [4.84, -75.67], "CO|donmatias": [6.49, -75.39], "CO|darien": [3.93, -76.48], "CO|dagua": [3.66, -76.69], "CO|dabeiba": [7, -76.27], "CO|curumani": [9.2, -73.54], "CO|cumbal": [0.91, -77.79], "CO|cumaribo": [4.45, -69.8], "CO|cumaral": [4.27, -73.49], "CO|cucuta": [7.89, -72.51], "CO|cota": [4.81, -74.1], "CO|corozal": [9.32, -75.29], "CO|corinto": [3.17, -76.26], "CO|cordoba": [9.59, -74.83], "CO|copacabana": [6.35, -75.51], "CO|condoto": [5.09, -76.65], "CO|concordia": [6.05, -75.91], "CO|coello": [4.4, -75.29], "CO|cocorna": [6.06, -75.19], "CO|clemencia": [10.57, -75.32], "CO|cisneros": [6.54, -75.09], "CO|circasia": [4.62, -75.64], "CO|cimitarra": [6.31, -73.95], "CO|cienaga de oro": [8.87, -75.62], "CO|cienaga": [11.01, -74.25], "CO|cicuco": [9.28, -74.64], "CO|choconta": [5.14, -73.69], "CO|chivolo": [10.03, -74.62], "CO|chiriguana": [9.36, -73.6], "CO|chiquinquira": [5.62, -73.82], "CO|chinu": [9.11, -75.4], "CO|chinchina": [4.98, -75.6], "CO|chinacota": [7.61, -72.6], "CO|chimichagua": [9.26, -73.81], "CO|chigorodo": [7.67, -76.68], "CO|chicoral": [4.22, -74.98], "CO|chia": [4.86, -74.06], "CO|chaparral": [3.72, -75.48], "CO|cerro de san antonio": [10.33, -74.87], "CO|cerete": [8.88, -75.79], "CO|caucasia": [7.99, -75.19], "CO|cartago": [4.75, -75.91], "CO|cartagena": [10.4, -75.51], "CO|carmen de viboral": [6.08, -75.34], "CO|carmen de apicala": [4.15, -74.72], "CO|caqueza": [4.41, -73.95], "CO|candelaria": [3.41, -76.35], "CO|canasgordas": [6.75, -76.03], "CO|campo de la cruz": [10.38, -74.88], "CO|campoalegre": [2.68, -75.32], "CO|caloto": [3.04, -76.41], "CO|cali": [3.44, -76.52], "CO|caldas": [6.09, -75.64], "CO|calarca": [4.53, -75.64], "CO|calamar": [10.25, -74.92], "CO|cajica": [4.92, -74.03], "CO|cajamarca": [4.44, -75.43], "CO|caicedonia": [4.33, -75.83], "CO|bugalagrande": [4.21, -76.16], "CO|guadalajara de buga": [3.9, -76.3], "CO|buenavista": [9.05, -76], "CO|buenaventura": [3.88, -77.03], "CO|bucaramanga": [7.13, -73.12], "CO|bogota": [4.61, -74.08], "CO|betulia": [6.11, -75.98], "CO|bello": [6.34, -75.56], "CO|belen de umbria": [5.2, -75.87], "CO|belen": [5.99, -72.91], "CO|becerril": [9.7, -73.28], "CO|barranquilla": [10.97, -74.78], "CO|barranco de loba": [8.95, -74.11], "CO|barrancas": [10.96, -72.79], "CO|barrancabermeja": [7.07, -73.85], "CO|barbosa": [5.93, -73.62], "CO|barbacoas": [1.67, -78.14], "CO|baranoa": [10.79, -74.92], "CO|balboa": [2.04, -77.22], "CO|ayapel": [8.31, -75.14], "CO|astrea": [9.5, -73.98], "CO|guayabal": [5.03, -74.89], "CO|armenia": [4.53, -75.68], "CO|arjona": [10.25, -75.34], "CO|ariguani": [10.25, -74], "CO|arenal": [8.46, -73.94], "CO|arboletes": [8.85, -76.43], "CO|arbelaez": [4.27, -74.42], "CO|arauquita": [7.03, -71.43], "CO|arauca": [7.08, -70.76], "CO|aranzazu": [5.27, -75.49], "CO|aracataca": [10.59, -74.19], "CO|aquitania": [5.52, -72.88], "CO|apia": [5.11, -75.94], "CO|apartado": [7.88, -76.63], "CO|santa fe de antioquia": [6.56, -75.83], "CO|ansermanuevo": [4.8, -75.99], "CO|anserma": [5.33, -75.79], "CO|anolaima": [4.83, -74.5], "CO|andes": [5.66, -75.88], "CO|andalucia": [4.17, -76.17], "CO|ancuya": [1.26, -77.51], "CO|anaime": [4.4, -75.44], "CO|amalfi": [6.91, -75.08], "CO|amaga": [6.04, -75.7], "CO|algeciras": [2.52, -75.32], "CO|algarrobo": [10.19, -74.58], "CO|alcala": [4.67, -75.78], "CO|albania": [11.16, -72.59], "CO|aipe": [3.22, -75.24], "CO|aguazul": [5.17, -72.55], "CO|agua de dios": [4.38, -74.67], "CO|aguadas": [5.61, -75.46], "CO|aguachica": [8.31, -73.62], "CO|achi": [8.57, -74.56], "CO|acacias": [3.99, -73.76], "CO|abrego": [8.08, -73.22], "CO|abejorral": [5.79, -75.43], "CO|lejanias": [3.53, -74.02], "CO|curillo": [1.03, -75.92], "CO|monterrey": [4.88, -72.9], "CO|puerto gaitan": [4.31, -72.08], "CO|villa rica": [2.51, -76.85], "CO|fredonia": [5.93, -75.67], "CO|carepa": [7.76, -76.65], "CO|ciudad bolivar": [5.85, -76.03], "CO|vegachi": [6.76, -74.79], "CO|altos del rosario": [8.79, -74.17], "CO|santa rosa del sur": [7.96, -74.05], "CO|cartagena del chaira": [1.33, -74.84], "CO|agustin codazzi": [10.04, -73.24], "CO|manaure balcon del cesar": [10.39, -73.03], "CO|isnos": [1.94, -76.24], "CO|plato": [9.79, -74.78], "CO|el playon": [7.47, -73.2], "CO|valle del guamuez": [0.45, -76.92], "CO|santa isabel": [3.35, -74.98], "CO|san jose del guaviare": [2.57, -72.65], "CO|orito": [0.67, -76.87], "CO|piendamo": [2.64, -76.53], "CO|armero guyabal": [4.97, -74.9], "CR|san jose": [9.93, -84.08], "CR|san francisco": [9.99, -84.13], "CR|limon": [9.99, -83.04], "CU|trinidad": [21.8, -79.98], "CU|santiago de cuba": [20.02, -75.83], "CU|santa clara": [22.41, -79.96], "CU|san miguel del padron": [23.1, -82.33], "CU|san luis": [20.19, -75.85], "CU|san jose de las lajas": [22.96, -82.15], "CU|sancti spiritus": [21.93, -79.44], "CU|san cristobal": [22.72, -83.06], "CU|sagua la grande": [22.81, -80.08], "CU|puerto padre": [21.2, -76.6], "CU|placetas": [22.31, -79.65], "CU|pinar del rio": [22.42, -83.7], "CU|palma soriano": [20.21, -75.99], "CU|nuevitas": [21.55, -77.27], "CU|moron": [22.11, -78.63], "CU|moa": [20.66, -74.95], "CU|matanzas": [23.04, -81.58], "CU|manzanillo": [20.34, -77.12], "CU|las tunas": [20.96, -76.95], "CU|havana": [23.13, -82.38], "CU|jesus menendez": [21.16, -76.48], "CU|jaguey grande": [22.53, -81.13], "CU|holguin": [20.89, -76.26], "CU|guira de melena": [22.8, -82.51], "CU|guines": [22.84, -82.03], "CU|guantanamo": [20.14, -75.21], "CU|guanabacoa": [23.13, -82.3], "CU|florida": [21.53, -78.23], "CU|corralillo": [22.98, -80.59], "CU|contramaestre": [20.3, -76.25], "CU|consolacion del sur": [22.5, -83.51], "CU|colon": [22.72, -80.9], "CU|cienfuegos": [22.15, -80.45], "CU|ciego de avila": [21.84, -78.76], "CU|cerro": [23.11, -82.39], "CU|cardenas": [23.04, -81.21], "CU|camaguey": [21.38, -77.92], "CU|bayamo": [20.37, -76.64], "CU|bartolome maso": [20.17, -76.94], "CU|banes": [20.96, -75.72], "CU|artemisa": [22.82, -82.76], "CU|arroyo naranjo": [23.04, -82.38], "CU|alamar": [23.16, -82.28], "CU|ciudad camilo cienfuegos": [23.16, -82.33], "CU|centro habana": [23.14, -82.36], "CU|la habana vieja": [23.13, -82.35], "CU|boyeros": [23.01, -82.4], "CU|diez de octubre": [23.09, -82.36], "CV|praia": [14.93, -23.51], "CV|mindelo": [16.89, -24.98], "CW|willemstad": [12.11, -68.93], "CY|strovolos": [35.15, 33.33], "CY|nicosia": [35.18, 33.36], "CY|limassol": [34.68, 33.04], "CY|larnaca": [34.92, 33.62], "CZ|zlin": [49.23, 17.67], "CZ|usti nad labem": [50.66, 14.03], "CZ|teplice": [50.64, 13.82], "CZ|prague": [50.09, 14.42], "CZ|pilsen": [49.75, 13.38], "CZ|pardubice": [50.04, 15.78], "CZ|ostrava": [49.83, 18.28], "CZ|opava": [49.94, 17.9], "CZ|olomouc": [49.6, 17.25], "CZ|most": [50.5, 13.64], "CZ|liberec": [50.77, 15.06], "CZ|kladno": [50.15, 14.1], "CZ|karvina": [49.85, 18.54], "CZ|karlovy vary": [50.23, 12.87], "CZ|jihlava": [49.4, 15.59], "CZ|hradec kralove": [50.21, 15.83], "CZ|havirov": [49.78, 18.44], "CZ|frydek mistek": [49.68, 18.35], "CZ|decin": [50.78, 14.21], "CZ|chomutov": [50.46, 13.42], "CZ|ceske budejovice": [48.97, 14.47], "CZ|brno": [49.2, 16.61], "DE|zwickau": [50.73, 12.49], "DE|zehlendorf": [52.43, 13.25], "DE|wurzburg": [49.79, 9.95], "DE|wuppertal": [51.26, 7.15], "DE|worms": [49.63, 8.36], "DE|wolfsburg": [52.42, 10.78], "DE|wolfenbuttel": [52.16, 10.54], "DE|witten": [51.44, 7.35], "DE|winterhude": [53.6, 10], "DE|wilmersdorf": [52.48, 13.32], "DE|willich": [51.26, 6.55], "DE|wilhelmshaven": [53.53, 8.11], "DE|wiesbaden": [50.08, 8.25], "DE|wetzlar": [50.56, 8.5], "DE|wesel": [51.67, 6.62], "DE|weimar": [50.98, 11.33], "DE|wedding": [52.55, 13.36], "DE|waiblingen": [48.83, 9.32], "DE|villingen schwenningen": [48.06, 8.49], "DE|viersen": [51.25, 6.39], "DE|velbert": [51.34, 7.04], "DE|unna": [51.54, 7.69], "DE|ulm": [48.4, 9.99], "DE|tubingen": [48.52, 9.05], "DE|troisdorf": [50.81, 7.15], "DE|trier": [49.76, 6.64], "DE|tempelhof": [52.47, 13.4], "DE|stuttgart": [48.78, 9.18], "DE|stralsund": [54.31, 13.08], "DE|stolberg": [50.77, 6.23], "DE|steglitz": [52.46, 13.33], "DE|speyer": [49.32, 8.43], "DE|solingen": [51.17, 7.08], "DE|sindelfingen": [48.7, 9.02], "DE|siegen": [50.87, 8.02], "DE|schwerte": [51.44, 7.57], "DE|schwerin": [53.63, 11.41], "DE|schweinfurt": [50.05, 10.22], "DE|schwabisch gmund": [48.8, 9.8], "DE|schoneberg": [52.47, 13.35], "DE|sankt augustin": [50.78, 7.2], "DE|salzgitter": [52.16, 10.42], "DE|saarbrucken": [49.23, 7.01], "DE|russelsheim": [49.99, 8.42], "DE|rostock": [54.09, 12.14], "DE|rosenheim": [47.86, 12.12], "DE|rheine": [52.29, 7.44], "DE|reutlingen": [48.49, 9.2], "DE|remscheid": [51.18, 7.19], "DE|reinickendorf": [52.57, 13.33], "DE|regensburg": [49.02, 12.1], "DE|recklinghausen": [51.61, 7.2], "DE|ratingen": [51.3, 6.85], "DE|pulheim": [51, 6.81], "DE|prenzlauer berg": [52.54, 13.42], "DE|potsdam": [52.4, 13.07], "DE|plauen": [50.5, 12.14], "DE|pforzheim": [48.88, 8.7], "DE|passau": [48.57, 13.43], "DE|pankow": [52.57, 13.4], "DE|paderborn": [51.72, 8.75], "DE|osnabruck": [52.27, 8.05], "DE|oldenburg": [53.14, 8.21], "DE|offenburg": [48.47, 7.94], "DE|offenbach": [50.1, 8.77], "DE|oberhausen": [51.48, 6.86], "DE|nurnberg": [49.45, 11.08], "DE|nordhorn": [52.43, 7.07], "DE|norderstedt": [53.69, 9.98], "DE|nippes": [50.97, 6.95], "DE|neuwied": [50.43, 7.47], "DE|neu ulm": [48.39, 10.01], "DE|neustadt": [49.35, 8.14], "DE|neue neustadt": [52.15, 11.63], "DE|neuss": [51.2, 6.69], "DE|neumunster": [54.07, 9.98], "DE|neukolln": [52.48, 13.43], "DE|neubruck": [51.13, 6.64], "DE|neubrandenburg": [53.56, 13.28], "DE|munster": [51.96, 7.63], "DE|munich": [48.14, 11.58], "DE|mulheim": [51.43, 6.88], "DE|monchengladbach": [51.19, 6.44], "DE|moers": [51.45, 6.63], "DE|moabit": [52.53, 13.34], "DE|minden": [52.29, 8.91], "DE|menden": [51.44, 7.78], "DE|meerbusch": [51.25, 6.69], "DE|marzahn": [52.55, 13.57], "DE|marl": [51.66, 7.09], "DE|marburg an der lahn": [50.81, 8.77], "DE|mannheim": [49.49, 8.47], "DE|mainz": [49.98, 8.28], "DE|magdeburg": [52.13, 11.63], "DE|lunen": [51.62, 7.53], "DE|luneburg": [53.25, 10.41], "DE|ludwigshafen am rhein": [49.48, 8.45], "DE|ludwigsburg": [48.9, 9.19], "DE|ludenscheid": [51.22, 7.63], "DE|lubeck": [53.87, 10.69], "DE|lippstadt": [51.67, 8.34], "DE|lingen": [52.52, 7.32], "DE|lichterfelde": [52.43, 13.31], "DE|leverkusen": [51.03, 6.98], "DE|leipzig": [51.34, 12.37], "DE|langenhagen": [52.45, 9.74], "DE|langenfeld": [51.11, 6.95], "DE|landshut": [48.53, 12.16], "DE|kreuzberg": [52.5, 13.4], "DE|krefeld": [51.34, 6.55], "DE|kopenick": [52.45, 13.57], "DE|berlin kopenick": [52.44, 13.58], "DE|konstanz": [47.66, 9.18], "DE|koln": [50.93, 6.95], "DE|koblenz": [50.35, 7.58], "DE|kiel": [54.32, 10.13], "DE|kerpen": [50.87, 6.7], "DE|kempten allgau": [47.73, 10.31], "DE|kassel": [51.32, 9.5], "DE|karlsruhe": [49.01, 8.4], "DE|kaiserslautern": [49.44, 7.77], "DE|jena": [50.93, 11.59], "DE|iserlohn": [51.38, 7.7], "DE|ingolstadt": [48.77, 11.42], "DE|ibbenburen": [52.28, 7.71], "DE|hurth": [50.87, 6.87], "DE|hildesheim": [52.15, 9.95], "DE|hilden": [51.17, 6.93], "DE|herten": [51.6, 7.14], "DE|herne": [51.54, 7.23], "DE|herford": [52.11, 8.67], "DE|hellersdorf": [52.53, 13.61], "DE|heilbronn": [49.14, 9.22], "DE|heidenheim an der brenz": [48.68, 10.15], "DE|heidelberg": [49.41, 8.69], "DE|hattingen": [51.4, 7.19], "DE|harburg": [53.46, 9.98], "DE|hannover": [52.37, 9.73], "DE|hanau am main": [50.13, 8.91], "DE|hamm": [51.68, 7.82], "DE|hameln": [52.1, 9.36], "DE|wandsbek": [53.58, 10.08], "DE|marienthal": [53.57, 10.08], "DE|hamburg mitte": [53.55, 10.02], "DE|eimsbuttel": [53.57, 9.96], "DE|altona": [53.55, 9.93], "DE|hamburg": [53.55, 9.99], "DE|halle saale": [51.48, 11.98], "DE|hagen": [51.36, 7.47], "DE|gutersloh": [51.91, 8.38], "DE|gummersbach": [51.03, 7.56], "DE|grevenbroich": [51.09, 6.58], "DE|greifswald": [54.09, 13.39], "DE|gottingen": [51.53, 9.93], "DE|gorlitz": [51.16, 14.99], "DE|goppingen": [48.7, 9.65], "DE|gladbeck": [51.57, 6.99], "DE|gie en": [50.59, 8.68], "DE|gesundbrunnen": [52.55, 13.39], "DE|gera": [50.88, 12.08], "DE|gelsenkirchen": [51.51, 7.1], "DE|garbsen": [52.41, 9.59], "DE|furth": [49.48, 10.99], "DE|fulda": [50.55, 9.68], "DE|friedrichshain": [52.52, 13.45], "DE|friedrichshafen": [47.66, 9.48], "DE|freiburg": [48, 7.85], "DE|frankfurt am main": [50.12, 8.68], "DE|frankfurt oder": [52.35, 14.55], "DE|flensburg": [54.78, 9.44], "DE|euskirchen": [50.66, 6.79], "DE|esslingen": [48.74, 9.3], "DE|essen": [51.46, 7.01], "DE|eschweiler": [50.82, 6.27], "DE|erlangen": [49.59, 11.01], "DE|erfurt": [50.98, 11.03], "DE|erftstadt": [50.81, 6.79], "DE|emden": [53.37, 7.21], "DE|dusseldorf": [51.22, 6.78], "DE|duren": [50.8, 6.49], "DE|duisburg": [51.43, 6.77], "DE|dresden": [51.05, 13.74], "DE|dortmund": [51.51, 7.47], "DE|dorsten": [51.66, 6.97], "DE|dormagen": [51.1, 6.83], "DE|dinslaken": [51.56, 6.74], "DE|detmold": [51.94, 8.87], "DE|dessau": [51.84, 12.25], "DE|delmenhorst": [53.05, 8.63], "DE|darmstadt": [49.87, 8.65], "DE|cuxhaven": [53.87, 8.7], "DE|cottbus": [51.76, 14.33], "DE|chemnitz": [50.84, 12.93], "DE|charlottenburg": [52.52, 13.28], "DE|celle": [52.62, 10.08], "DE|castrop rauxel": [51.56, 7.31], "DE|bremerhaven": [53.54, 8.59], "DE|bremen": [53.08, 8.81], "DE|braunschweig": [52.27, 10.53], "DE|brandenburg an der havel": [52.42, 12.55], "DE|bottrop": [51.52, 6.93], "DE|bonn": [50.73, 7.1], "DE|bogenhausen": [48.15, 11.62], "DE|bochum": [51.48, 7.22], "DE|bocholt": [51.84, 6.62], "DE|bielefeld": [52.03, 8.53], "DE|berlin": [52.52, 13.41], "DE|bergkamen": [51.62, 7.64], "DE|bergisch gladbach": [50.99, 7.13], "DE|bergheim": [50.96, 6.64], "DE|bayreuth": [49.95, 11.58], "DE|bamberg": [49.9, 10.9], "DE|bad salzuflen": [52.09, 8.74], "DE|bad homburg vor der hohe": [50.23, 8.62], "DE|baden baden": [48.76, 8.24], "DE|augsburg": [48.37, 10.9], "DE|aschaffenburg": [49.98, 9.15], "DE|arnsberg": [51.38, 8.08], "DE|ahlen": [51.76, 7.89], "DE|aalen": [48.84, 10.09], "DE|aachen": [50.78, 6.08], "DE|mitte": [52.52, 13.4], "DE|bochum hordel": [51.5, 7.18], "DE|bergedorf": [53.48, 10.23], "DE|berlin treptow": [52.49, 13.44], "DE|neu hohenschonhausen": [52.57, 13.51], "DE|hamburg nord": [53.59, 9.98], "DJ|djibouti": [11.59, 43.15], "DJ|ali sabieh": [11.16, 42.71], "DK|vejle": [55.71, 9.54], "DK|randers": [56.46, 10.04], "DK|odense": [55.4, 10.39], "DK|copenhagen": [55.68, 12.57], "DK|kolding": [55.49, 9.47], "DK|horsens": [55.86, 9.85], "DK|frederiksberg": [55.68, 12.53], "DK|esbjerg": [55.47, 8.45], "DK|arhus": [56.16, 10.21], "DK|aalborg": [57.05, 9.92], "DO|villa francisca": [18.48, -69.89], "DO|santo domingo": [18.47, -69.89], "DO|santiago de los caballeros": [19.45, -70.7], "DO|santa cruz de barahona": [18.21, -71.1], "DO|san pedro de macoris": [18.45, -69.31], "DO|san juan de la maguana": [18.81, -71.23], "DO|san francisco de macoris": [19.3, -70.25], "DO|puerto plata": [19.79, -70.69], "DO|salvaleon de higuey": [18.62, -68.71], "DO|punta cana": [18.58, -68.4], "DO|moca": [19.39, -70.53], "DO|la romana": [18.43, -68.97], "DO|concepcion de la vega": [19.22, -70.53], "DO|bonao": [18.94, -70.41], "DO|san cristobal": [18.42, -70.1], "DO|bella vista": [18.46, -69.95], "DO|bani": [18.28, -70.33], "DO|bajos de haina": [18.42, -70.03], "DO|azua": [18.45, -70.73], "DO|santo domingo oeste": [18.5, -70], "DO|santo domingo este": [18.49, -69.86], "DZ|boumerdas": [36.77, 3.48], "DZ|tolga": [34.72, 5.38], "DZ|tlemcen": [34.88, -1.31], "DZ|tizi ouzou": [36.71, 4.05], "DZ|tissemsilt": [35.61, 1.81], "DZ|tiaret": [35.37, 1.32], "DZ|telerghma": [36.12, 6.35], "DZ|tebessa": [35.4, 8.12], "DZ|tamanrasset": [22.79, 5.52], "DZ|sour el ghozlane": [36.15, 3.69], "DZ|souk ahras": [36.29, 7.95], "DZ|sougueur": [35.19, 1.5], "DZ|skikda": [36.88, 6.91], "DZ|sig": [35.53, -0.19], "DZ|sidi moussa": [36.61, 3.09], "DZ|sidi khaled": [34.39, 4.99], "DZ|sidi bel abbes": [35.19, -0.63], "DZ|sidi aissa": [35.89, 3.77], "DZ|setif": [36.19, 5.41], "DZ|sedrata": [36.13, 7.53], "DZ|saida": [34.83, 0.15], "DZ|rouissat": [31.92, 5.35], "DZ|remchi": [35.06, -1.43], "DZ|relizane": [35.74, 0.56], "DZ|reguiba": [33.56, 6.7], "DZ|reghaia": [36.74, 3.34], "DZ|ras el oued": [35.94, 5.03], "DZ|oum el bouaghi": [35.88, 7.11], "DZ|oued rhiou": [35.96, 0.92], "DZ|ouargla": [31.95, 5.33], "DZ|oran": [35.7, -0.64], "DZ|m sila": [35.71, 4.54], "DZ|mostaganem": [35.93, 0.09], "DZ|mila": [36.45, 6.26], "DZ|metlili chaamba": [32.27, 3.63], "DZ|messaad": [34.15, 3.5], "DZ|meftah": [36.62, 3.22], "DZ|medea": [36.26, 2.75], "DZ|mascara": [35.4, 0.14], "DZ|mansoura": [34.86, -1.34], "DZ|larbaa": [36.56, 3.15], "DZ|lakhdaria": [36.56, 3.59], "DZ|laghouat": [33.8, 2.87], "DZ|ksar el boukhari": [35.89, 2.75], "DZ|ksar chellala": [35.21, 2.32], "DZ|khenchela": [35.44, 7.14], "DZ|khemis miliana": [36.26, 2.22], "DZ|jijel": [36.82, 5.76], "DZ|hassi messaoud": [31.68, 6.07], "DZ|hamma bouziane": [36.41, 6.6], "DZ|guelma": [36.46, 7.43], "DZ|ghardaia": [32.49, 3.67], "DZ|frenda": [35.07, 1.05], "DZ|es senia": [35.65, -0.62], "DZ|el oued": [33.36, 6.86], "DZ|el khroub": [36.26, 6.69], "DZ|el eulma": [36.15, 5.69], "DZ|el bayadh": [33.68, 1.02], "DZ|chlef": [36.17, 1.33], "DZ|el achir": [36.06, 4.63], "DZ|ech chettia": [36.2, 1.26], "DZ|drean": [36.68, 7.75], "DZ|djelfa": [34.67, 3.26], "DZ|djamaa": [33.53, 5.99], "DZ|dar chioukh": [34.9, 3.49], "DZ|constantine": [36.37, 6.61], "DZ|cheria": [35.27, 7.75], "DZ|chelghoum el aid": [36.16, 6.17], "DZ|bouira": [36.37, 3.9], "DZ|bougara": [36.54, 3.08], "DZ|boufarik": [36.57, 2.91], "DZ|bordj el kiffan": [36.75, 3.19], "DZ|bordj bou arreridj": [36.07, 4.76], "DZ|boghni": [36.54, 3.95], "DZ|blida": [36.47, 2.83], "DZ|biskra": [34.85, 5.73], "DZ|birkhadem": [36.71, 3.05], "DZ|birine": [35.64, 3.23], "DZ|bir el djir": [35.72, -0.55], "DZ|bir el ater": [34.74, 8.06], "DZ|besbes": [36.7, 7.85], "DZ|berrouaghia": [36.14, 2.91], "DZ|beni mered": [36.52, 2.86], "DZ|bejaia": [36.76, 5.08], "DZ|bechar": [31.62, -2.22], "DZ|batna": [35.56, 6.17], "DZ|barika": [35.39, 5.37], "DZ|baraki": [36.67, 3.1], "DZ|bab ezzouar": [36.73, 3.18], "DZ|azzaba": [36.74, 7.11], "DZ|annaba": [36.9, 7.77], "DZ|algiers": [36.73, 3.09], "DZ|akbou": [36.46, 4.53], "DZ|ain touta": [35.38, 5.9], "DZ|ain temouchent": [35.3, -1.14], "DZ|ain sefra": [32.75, -0.58], "DZ|ain oussera": [35.45, 2.91], "DZ|ain fakroun": [35.97, 6.87], "DZ|ain defla": [36.26, 1.97], "DZ|ain beida": [35.8, 7.39], "DZ|aflou": [34.11, 2.1], "EC|tulcan": [0.81, -77.72], "EC|santo domingo de los colorados": [-0.25, -79.18], "EC|riobamba": [-1.67, -78.65], "EC|quito": [-0.23, -78.52], "EC|quevedo": [-1.03, -79.46], "EC|portoviejo": [-1.05, -80.45], "EC|milagro": [-2.13, -79.59], "EC|manta": [-0.96, -80.71], "EC|machala": [-3.26, -79.96], "EC|loja": [-3.99, -79.2], "EC|latacunga": [-0.94, -78.62], "EC|la libertad": [-2.23, -80.91], "EC|ibarra": [0.35, -78.12], "EC|guayaquil": [-2.2, -79.89], "EC|esmeraldas": [0.96, -79.65], "EC|eloy alfaro": [-2.18, -79.86], "EC|cuenca": [-2.9, -79], "EC|babahoyo": [-1.8, -79.53], "EC|ambato": [-1.25, -78.62], "EC|tutamandahostel": [-0.2, -78.5], "EE|tartu": [58.38, 26.73], "EE|tallinn": [59.44, 24.75], "EE|narva": [59.38, 28.19], "EG|zefta": [30.71, 31.24], "EG|toukh": [30.35, 31.2], "EG|tanda": [30.79, 31], "EG|talkha": [31.05, 31.38], "EG|tala": [30.68, 30.94], "EG|tahta": [26.77, 31.5], "EG|sohag": [26.56, 31.69], "EG|shirbin": [31.2, 31.52], "EG|shibin al qanatir": [30.31, 31.32], "EG|shibin al kawm": [30.55, 31.01], "EG|samannud": [30.96, 31.24], "EG|samalut": [28.31, 30.71], "EG|rosetta": [31.4, 30.42], "EG|kousa": [25.92, 32.76], "EG|qina": [26.16, 32.73], "EG|qalyub": [30.18, 31.21], "EG|minyat an nasr": [31.13, 31.64], "EG|munuf": [30.47, 30.93], "EG|mersa matruh": [31.35, 27.24], "EG|manfalut": [27.31, 30.97], "EG|mallawi": [27.73, 30.84], "EG|kawm umbu": [24.48, 32.95], "EG|kafr az zayyat": [30.82, 30.82], "EG|kafr ash shaykh": [31.11, 30.94], "EG|kafr ad dawwar": [31.13, 30.13], "EG|jirja": [26.34, 31.89], "EG|isna": [25.29, 32.55], "EG|idku": [31.31, 30.3], "EG|idfu": [24.98, 32.88], "EG|ibshaway": [29.36, 30.68], "EG|halwan": [29.84, 31.3], "EG|hawsh isa": [30.91, 30.29], "EG|fuwwah": [31.2, 30.55], "EG|farshut": [26.05, 32.16], "EG|faraskur": [31.33, 31.72], "EG|faqus": [30.73, 31.8], "EG|damietta": [31.42, 31.81], "EG|diyarb najm": [30.75, 31.44], "EG|disuq": [31.13, 30.65], "EG|dishna": [26.12, 32.48], "EG|dikirnis": [31.09, 31.59], "EG|dayrut": [27.56, 30.81], "EG|damanhur": [31.03, 30.47], "EG|bush": [29.15, 31.13], "EG|port said": [31.27, 32.3], "EG|bilqas": [31.21, 31.36], "EG|bilbays": [30.42, 31.56], "EG|basyun": [30.94, 30.81], "EG|bani suwayf": [29.07, 31.1], "EG|bani mazar": [28.5, 30.8], "EG|banha": [30.46, 31.18], "EG|zagazig": [30.59, 31.5], "EG|awsim": [30.12, 31.14], "EG|at tall al kabir": [30.54, 31.79], "EG|asyut": [27.18, 31.18], "EG|aswan": [24.09, 32.9], "EG|suez": [29.97, 32.53], "EG|ashmun": [30.3, 30.98], "EG|luxor": [25.7, 32.64], "EG|al qusiyah": [27.44, 30.82], "EG|al qurayn": [30.62, 31.74], "EG|al qanatir al khayriyah": [30.19, 31.14], "EG|cairo": [30.06, 31.25], "EG|al minya": [28.09, 30.76], "EG|al matariyah": [31.18, 32.03], "EG|al manzalah": [31.16, 31.94], "EG|al mansurah": [31.04, 31.38], "EG|al manshah": [26.48, 31.8], "EG|al mahallah al kubra": [30.97, 31.17], "EG|al kharijah": [25.45, 30.55], "EG|al khankah": [30.21, 31.37], "EG|giza": [30.01, 31.21], "EG|al jammaliyah": [31.18, 31.86], "EG|ismailia": [30.6, 32.27], "EG|alexandria": [31.2, 29.92], "EG|al hawamidiyah": [29.9, 31.25], "EG|hurghada": [27.26, 33.81], "EG|al fayyum": [29.31, 30.84], "EG|al fashn": [28.82, 30.9], "EG|arish": [31.13, 33.8], "EG|akhmim": [26.56, 31.75], "EG|abu tij": [27.05, 31.32], "EG|abu qurqas": [27.93, 30.84], "EG|abu kabir": [30.73, 31.67], "EG|abnub": [27.27, 31.15], "EG|new cairo": [30.03, 31.47], "EH|laayoune": [27.14, -13.19], "EH|ma": [27.14, -13.19], "EH|dakhla": [23.68, -15.96], "ER|keren": [15.78, 38.45], "ER|asmara": [15.34, 38.93], "ES|zubia": [37.12, -3.58], "ES|zafra": [38.43, -6.42], "ES|yecla": [38.61, -1.11], "ES|yaiza": [28.96, -13.77], "ES|villena": [38.64, -0.87], "ES|villaverde del rio": [37.59, -5.87], "ES|villarrubia de los ojos": [39.22, -3.61], "ES|villarrobledo": [39.27, -2.6], "ES|vila real": [39.94, -0.1], "ES|villanueva del trabuco": [37.03, -4.34], "ES|villanueva del rio y minas": [37.66, -5.71], "ES|villanueva de la serena": [38.98, -5.8], "ES|villanueva del arzobispo": [38.17, -3.01], "ES|villanueva del ariscal": [37.4, -6.14], "ES|villanueva de cordoba": [38.32, -4.63], "ES|villanueva de castellon": [39.08, -0.51], "ES|villamartin": [36.86, -5.64], "ES|vilamarxant": [39.57, -0.62], "ES|villajoyosa": [38.51, -0.23], "ES|villafranca de los caballeros": [39.43, -3.36], "ES|villafranca de los barros": [38.56, -6.34], "ES|villa del rio": [37.98, -4.29], "ES|villacarrillo": [38.12, -3.08], "ES|es castell": [39.88, 4.29], "ES|villacanas": [39.62, -3.34], "ES|vicar": [36.83, -2.64], "ES|vera": [37.24, -1.86], "ES|velez rubio": [37.65, -2.08], "ES|velez malaga": [36.78, -4.1], "ES|vejer de la frontera": [36.25, -5.97], "ES|vega de san mateo": [28.01, -15.53], "ES|valverde del camino": [37.58, -6.75], "ES|valverde": [27.81, -17.92], "ES|valsequillo de gran canaria": [27.99, -15.5], "ES|valencina de la concepcion": [37.42, -6.07], "ES|valencia de alcantara": [39.41, -7.24], "ES|valencia": [39.47, -0.38], "ES|valdes": [36.76, -4.24], "ES|valdepenas": [38.76, -3.38], "ES|utrera": [37.19, -5.78], "ES|utiel": [39.57, -1.2], "ES|umbrete": [37.37, -6.16], "ES|ubrique": [36.68, -5.45], "ES|ubeda": [38.01, -3.37], "ES|turis": [39.38, -0.7], "ES|tuineje": [28.32, -14.05], "ES|trujillo": [39.46, -5.88], "ES|trigueros": [37.39, -6.83], "ES|trebujena": [36.87, -6.18], "ES|totana": [37.77, -1.5], "ES|torrox": [36.76, -3.95], "ES|torrijos": [39.98, -4.28], "ES|torrevieja": [37.98, -0.68], "ES|torreperogil": [38.04, -3.29], "ES|torre pacheco": [37.74, -0.95], "ES|torrent": [39.44, -0.47], "ES|torremolinos": [36.62, -4.5], "ES|torredonjimeno": [37.77, -3.96], "ES|torre del mar": [36.74, -4.09], "ES|torre del campo": [37.77, -3.9], "ES|tomelloso": [39.16, -3.02], "ES|tomares": [37.37, -6.05], "ES|toledo": [39.86, -4.02], "ES|tocina": [37.61, -5.73], "ES|tobarra": [38.59, -1.69], "ES|tinajo": [29.06, -13.68], "ES|tias": [28.96, -13.65], "ES|teulada": [38.73, 0.1], "ES|teror": [28.06, -15.55], "ES|telde": [27.99, -15.42], "ES|teguise": [29.06, -13.56], "ES|tegueste": [28.52, -16.32], "ES|tazacorte": [28.64, -17.93], "ES|tarifa": [36.01, -5.61], "ES|tarazona de la mancha": [39.25, -1.92], "ES|talayuela": [39.99, -5.61], "ES|talavera la real": [38.88, -6.77], "ES|talavera de la reina": [39.96, -4.83], "ES|tacoronte": [28.48, -16.41], "ES|tavernes de la valldigna": [39.07, -0.27], "ES|tavernes blanques": [39.5, -0.37], "ES|sueca": [39.2, -0.31], "ES|son servera": [39.62, 3.36], "ES|sonseca": [39.68, -3.97], "ES|soller": [39.77, 2.72], "ES|socuellamos": [39.29, -2.79], "ES|silla": [39.36, -0.41], "ES|sevilla": [37.38, -5.97], "ES|segorbe": [39.85, -0.48], "ES|sedavi": [39.43, -0.38], "ES|sax": [38.54, -0.82], "ES|sauzal": [28.47, -16.42], "ES|san vicent del raspeig": [38.4, -0.53], "ES|santomera": [38.06, -1.05], "ES|santiponce": [37.44, -6.04], "ES|santiago del teide": [28.29, -16.82], "ES|santiago de la ribera": [37.8, -0.81], "ES|santa ursula": [28.43, -16.49], "ES|santa pola": [38.19, -0.57], "ES|santanyi": [39.35, 3.13], "ES|santa margalida": [39.7, 3.1], "ES|santa lucia": [27.91, -15.54], "ES|santafe": [37.19, -3.72], "ES|santa eularia des riu": [38.98, 1.53], "ES|santaella": [37.56, -4.84], "ES|santa cruz de tenerife": [28.47, -16.25], "ES|santa cruz de la palma": [28.68, -17.76], "ES|santa brigida": [28.03, -15.5], "ES|san sebastian de la gomera": [28.09, -17.11], "ES|san roque": [36.21, -5.38], "ES|san pedro del pinatar": [37.84, -0.79], "ES|san pedro de alcantara": [36.49, -4.99], "ES|san nicolas": [27.99, -15.78], "ES|san miguel de salinas": [37.98, -0.79], "ES|san miguel de abona": [28.1, -16.62], "ES|sant lluis": [39.85, 4.26], "ES|sanlucar la mayor": [37.39, -6.2], "ES|sanlucar de barrameda": [36.78, -6.35], "ES|san juan del puerto": [37.32, -6.84], "ES|san juan de la rambla": [28.39, -16.65], "ES|san juan de aznalfarache": [37.36, -6.04], "ES|san juan de alicante": [38.4, -0.44], "ES|playa de san juan": [28.18, -16.82], "ES|san javier": [37.81, -0.84], "ES|san isidro": [28.08, -16.56], "ES|sangonera la verde": [37.93, -1.21], "ES|san fernando": [36.48, -6.2], "ES|la laguna": [28.49, -16.32], "ES|san clemente": [39.4, -2.43], "ES|san bartolome de tirajana": [27.92, -15.57], "ES|san bartolome": [29, -13.61], "ES|sant antoni de portmany": [38.98, 1.3], "ES|salobrena": [36.74, -3.59], "ES|sagunto": [39.68, -0.27], "ES|rute": [37.33, -4.37], "ES|rota": [36.63, -6.36], "ES|roquetas de mar": [36.76, -2.61], "ES|ronda": [36.74, -5.17], "ES|rojales": [38.09, -0.73], "ES|rocafort": [39.53, -0.4], "ES|rincon de la victoria": [36.72, -4.28], "ES|ribarroja del turia": [39.55, -0.57], "ES|requena": [39.49, -1.1], "ES|redovan": [38.12, -0.91], "ES|realejo alto": [28.38, -16.59], "ES|quintanar del rey": [39.33, -1.93], "ES|quintanar de la orden": [39.59, -3.04], "ES|quintana de la serena": [38.75, -5.67], "ES|quesada": [37.84, -3.07], "ES|pucol": [39.62, -0.3], "ES|pulpi": [37.41, -1.74], "ES|puig": [39.59, -0.3], "ES|puerto serrano": [36.92, -5.54], "ES|puerto real": [36.53, -6.19], "ES|puertollano": [38.69, -4.11], "ES|puerto del rosario": [28.5, -13.86], "ES|puerto de la cruz": [28.41, -16.55], "ES|puente genil": [37.39, -4.77], "ES|la pobla de vallbona": [39.6, -0.55], "ES|puebla de la calzada": [38.89, -6.63], "ES|priego de cordoba": [37.44, -4.2], "ES|prado del rey": [36.79, -5.56], "ES|pozoblanco": [38.38, -4.85], "ES|pozo alcon": [37.7, -2.93], "ES|posadas": [37.8, -5.11], "ES|porto cristo": [39.54, 3.33], "ES|porcuna": [37.87, -4.19], "ES|pollenca": [39.88, 3.02], "ES|playa blanca": [28.86, -13.83], "ES|pizarra": [36.77, -4.71], "ES|pinos puente": [37.25, -3.75], "ES|pinoso": [38.4, -1.04], "ES|pilas": [37.3, -6.3], "ES|pilar de la horadada": [37.87, -0.79], "ES|picassent": [39.36, -0.46], "ES|picanya": [39.43, -0.43], "ES|penarroya pueblonuevo": [38.3, -5.27], "ES|peligros": [37.23, -3.63], "ES|pedro munoz": [39.4, -2.95], "ES|pedrera": [37.23, -4.89], "ES|pedreguer": [38.79, 0.03], "ES|peal de becerro": [37.91, -3.12], "ES|paterna de rivera": [36.52, -5.87], "ES|paterna": [39.5, -0.44], "ES|paradas": [37.29, -5.5], "ES|palos de la frontera": [37.23, -6.89], "ES|palma": [39.57, 2.65], "ES|palma del rio": [37.7, -5.28], "ES|pajara": [28.35, -14.11], "ES|paiporta": [39.43, -0.42], "ES|padul": [37.02, -3.63], "ES|otura": [37.09, -3.63], "ES|osuna": [37.24, -5.1], "ES|orgiva": [36.9, -3.42], "ES|orihuela": [38.08, -0.94], "ES|ontinyent": [38.82, -0.61], "ES|onil": [38.63, -0.67], "ES|ondara": [38.83, 0.02], "ES|onda": [39.96, -0.26], "ES|olvera": [36.93, -5.27], "ES|olula del rio": [37.35, -2.3], "ES|l olleria": [38.92, -0.55], "ES|olivares": [37.42, -6.16], "ES|oliva de la frontera": [38.28, -6.92], "ES|oliva": [38.92, -0.12], "ES|olias del rey": [39.94, -3.99], "ES|ogijares": [37.12, -3.61], "ES|ocana": [39.96, -3.5], "ES|nules": [39.85, -0.16], "ES|nueva carteya": [37.59, -4.47], "ES|novelda": [38.38, -0.77], "ES|nijar": [36.97, -2.21], "ES|nerva": [37.7, -6.55], "ES|nerja": [36.75, -3.87], "ES|nazaret": [29.04, -13.56], "ES|navalmoral de la mata": [39.89, -5.54], "ES|muro del alcoy": [38.78, -0.44], "ES|muro": [39.74, 3.06], "ES|murcia": [37.99, -1.13], "ES|mula": [38.04, -1.49], "ES|mutxamel": [38.42, -0.45], "ES|moya": [28.11, -15.58], "ES|motril": [36.75, -3.52], "ES|motilla del palancar": [39.57, -1.88], "ES|mota del cuervo": [39.5, -2.87], "ES|moron de la frontera": [37.12, -5.45], "ES|moratalla": [38.19, -1.89], "ES|moral de calatrava": [38.83, -3.58], "ES|mora": [39.68, -3.77], "ES|montoro": [38.02, -4.38], "ES|montilla": [37.59, -4.64], "ES|montijo": [38.91, -6.62], "ES|montellano": [37, -5.57], "ES|montefrio": [37.32, -4.01], "ES|monovar": [38.44, -0.84], "ES|monforte del cid": [38.38, -0.73], "ES|moncada": [39.55, -0.4], "ES|monachil": [37.13, -3.54], "ES|es molinar": [39.56, 2.68], "ES|molina de segura": [38.05, -1.21], "ES|mojacar": [37.14, -1.85], "ES|moguer": [37.28, -6.84], "ES|mogan": [27.88, -15.73], "ES|mislata": [39.48, -0.42], "ES|mijas": [36.6, -4.64], "ES|miguelturra": [38.96, -3.89], "ES|miguel esteban": [39.52, -3.08], "ES|miajadas": [39.15, -5.91], "ES|merida": [38.92, -6.34], "ES|mengibar": [37.97, -3.81], "ES|membrilla": [38.97, -3.34], "ES|melilla": [35.29, -2.94], "ES|meliana": [39.53, -0.33], "ES|medina sidonia": [36.46, -5.93], "ES|mazarron": [37.6, -1.31], "ES|maspalomas": [27.76, -15.59], "ES|massamagrell": [39.57, -0.33], "ES|martos": [37.72, -3.97], "ES|marratxi": [39.62, 2.73], "ES|marmolejo": [38.05, -4.17], "ES|marchena": [37.33, -5.42], "ES|marbella": [36.52, -4.89], "ES|maracena": [37.21, -3.63], "ES|manzanares": [39, -3.37], "ES|manises": [39.49, -0.46], "ES|manilva": [36.38, -5.25], "ES|mancha real": [37.79, -3.61], "ES|manacor": [39.57, 3.21], "ES|malagon": [39.17, -3.85], "ES|malaga": [36.72, -4.42], "ES|mairena del aljarafe": [37.34, -6.06], "ES|mairena del alcor": [37.37, -5.75], "ES|mao": [39.89, 4.27], "ES|madridejos": [39.47, -3.53], "ES|macael": [37.33, -2.3], "ES|puerto lumbreras": [37.56, -1.81], "ES|lucena": [37.41, -4.49], "ES|los yebenes": [39.58, -3.87], "ES|los villares": [37.69, -3.82], "ES|los silos": [28.37, -16.82], "ES|los santos de maimona": [38.45, -6.38], "ES|los palacios y villafranca": [37.16, -5.92], "ES|los llanos de aridane": [28.66, -17.92], "ES|los gabatos": [37.63, -1], "ES|los barrios": [36.18, -5.49], "ES|los alcazares": [37.74, -0.85], "ES|lorqui": [38.08, -1.25], "ES|lorca": [37.67, -1.7], "ES|lora del rio": [37.66, -5.53], "ES|lomo de arico": [28.17, -16.48], "ES|loja": [37.17, -4.15], "ES|llucmajor": [39.49, 2.89], "ES|lloseta": [39.72, 2.87], "ES|llerena": [38.23, -6.02], "ES|lliria": [39.63, -0.6], "ES|linares": [38.1, -3.64], "ES|lepe": [37.25, -7.2], "ES|lebrija": [36.92, -6.08], "ES|la victoria de acentejo": [28.43, -16.46], "ES|la union": [37.62, -0.88], "ES|las torres de cotillas": [38.03, -1.24], "ES|las pedroneras": [39.45, -2.67], "ES|las palmas de gran canaria": [28.1, -15.41], "ES|la solana": [38.94, -3.24], "ES|las cabezas de san juan": [36.98, -5.94], "ES|la roda": [39.21, -2.16], "ES|la rinconada": [37.49, -5.98], "ES|la rambla": [37.61, -4.74], "ES|la puebla de montalban": [39.86, -4.36], "ES|la puebla del rio": [37.27, -6.06], "ES|la puebla de cazalla": [37.22, -5.31], "ES|la puebla de almoradiel": [39.6, -3.12], "ES|sa pobla": [39.77, 3.02], "ES|la palma del condado": [37.39, -6.55], "ES|la orotava": [28.39, -16.52], "ES|la oliva": [28.61, -13.93], "ES|la nucia": [38.61, -0.13], "ES|la mojonera": [37.29, -2.44], "ES|la matanza de acentejo": [28.45, -16.45], "ES|la linea de la concepcion": [36.17, -5.35], "ES|la guancha": [28.37, -16.65], "ES|l eliana": [39.57, -0.53], "ES|la carolina": [38.28, -3.62], "ES|la carlota": [37.67, -4.93], "ES|la campana": [37.57, -5.43], "ES|la algaba": [37.46, -6.01], "ES|jumilla": [38.48, -1.32], "ES|jodar": [37.84, -3.35], "ES|jimena de la frontera": [36.44, -5.45], "ES|jijona": [38.54, -0.5], "ES|jerez de los caballeros": [38.32, -6.77], "ES|jerez de la frontera": [36.69, -6.14], "ES|javea": [38.78, 0.17], "ES|xativa": [38.99, -0.52], "ES|xeraco jaraco": [39.03, -0.22], "ES|jaen": [37.77, -3.79], "ES|iznalloz": [37.39, -3.53], "ES|isla cristina": [37.2, -7.32], "ES|ingenio": [27.92, -15.43], "ES|infantes": [38.74, -3.01], "ES|inca": [39.72, 2.91], "ES|illora": [37.29, -3.88], "ES|icod de los vinos": [28.37, -16.71], "ES|ibiza": [38.91, 1.43], "ES|ibi": [38.63, -0.57], "ES|huetor vega": [37.15, -3.57], "ES|huetor tajar": [37.2, -4.05], "ES|huescar": [37.81, -2.54], "ES|huercal overa": [37.39, -1.94], "ES|huercal de almeria": [36.89, -2.44], "ES|huelva": [37.27, -6.94], "ES|huelma": [37.65, -3.46], "ES|hinojosa del duque": [38.5, -5.15], "ES|herrera": [37.36, -4.85], "ES|herencia": [39.37, -3.36], "ES|hellin": [38.51, -1.7], "ES|guimar": [28.31, -16.41], "ES|guillena": [37.54, -6.06], "ES|guia de isora": [28.21, -16.78], "ES|guia": [28.14, -15.63], "ES|guarena": [38.86, -6.1], "ES|guardamar del segura": [38.09, -0.66], "ES|guadix": [37.3, -3.14], "ES|guadassuar": [39.19, -0.48], "ES|granadilla de abona": [28.12, -16.58], "ES|granada": [37.19, -3.61], "ES|gojar": [37.1, -3.61], "ES|godella": [39.53, -0.42], "ES|gines": [37.39, -6.08], "ES|gibraleon": [37.38, -6.97], "ES|gerena": [37.53, -6.15], "ES|gelves": [37.33, -6.03], "ES|gata de gorgos": [38.77, 0.09], "ES|garrucha": [37.18, -1.82], "ES|garachico": [28.78, -17.76], "ES|gandia": [38.97, -0.18], "ES|galdar": [28.15, -15.65], "ES|fuentes de andalucia": [37.46, -5.35], "ES|fuente palmera": [37.7, -5.1], "ES|fuente obejuna": [38.27, -5.42], "ES|fuente del maestre": [38.53, -6.45], "ES|fuente alamo de murcia": [37.72, -1.17], "ES|fuengirola": [36.54, -4.62], "ES|fregenal de la sierra": [38.17, -6.65], "ES|foios": [39.53, -0.35], "ES|fortuna": [38.18, -1.13], "ES|firgas": [28.11, -15.56], "ES|fernan nunez": [37.67, -4.73], "ES|felanitx": [39.47, 3.15], "ES|estepona": [36.43, -5.15], "ES|estepa": [37.29, -4.88], "ES|espartinas": [37.38, -6.13], "ES|esparragal": [38.03, -1.08], "ES|enguera": [38.98, -0.69], "ES|el viso del alcor": [37.39, -5.72], "ES|el puerto de santa maria": [36.59, -6.23], "ES|el plan": [37.65, -1.02], "ES|el paso": [28.65, -17.88], "ES|el grao": [39.97, 0.01], "ES|el ejido": [36.78, -2.81], "ES|elda": [38.48, -0.79], "ES|el cuervo": [36.85, -6.04], "ES|el coronil": [37.08, -5.63], "ES|elche": [38.26, -0.7], "ES|el casar": [38.53, -5.93], "ES|s arenal": [39.5, 2.75], "ES|el arahal": [37.26, -5.55], "ES|el altet": [38.27, -0.54], "ES|ecija": [37.54, -5.08], "ES|durcal": [36.99, -3.57], "ES|dos hermanas": [37.28, -5.92], "ES|don benito": [38.96, -5.86], "ES|dona mencia": [37.55, -4.36], "ES|dolores": [38.14, -0.77], "ES|denia": [38.84, 0.11], "ES|daimiel": [39.07, -3.61], "ES|cullera": [39.17, -0.25], "ES|cullar vega": [37.15, -3.67], "ES|cuevas del almanzora": [37.3, -1.88], "ES|quart de poblet": [39.48, -0.44], "ES|crevillente": [38.25, -0.81], "ES|cox": [38.14, -0.89], "ES|corralejo": [28.73, -13.87], "ES|corral de almaguer": [39.76, -3.16], "ES|coria del rio": [37.29, -6.05], "ES|coria": [39.98, -6.54], "ES|cordoba": [37.89, -4.77], "ES|consuegra": [39.46, -3.61], "ES|constantina": [37.87, -5.62], "ES|conil de la frontera": [36.28, -6.09], "ES|coll d en rabassa": [39.55, 2.69], "ES|coin": [36.66, -4.76], "ES|cocentaina": [38.74, -0.44], "ES|ciudad real": [38.99, -3.93], "ES|cieza": [38.24, -1.42], "ES|churriana de la vega": [37.14, -3.65], "ES|chiva": [39.47, -0.72], "ES|xirivella": [39.47, -0.43], "ES|chipiona": [36.74, -6.44], "ES|chiclana de la frontera": [36.42, -6.14], "ES|cheste": [39.48, -0.68], "ES|ceuti": [38.08, -1.27], "ES|cenes de la vega": [37.16, -3.54], "ES|cehegin": [38.09, -1.8], "ES|cazorla": [37.91, -3], "ES|caudete": [38.71, -0.99], "ES|catral": [38.16, -0.8], "ES|catarroja": [39.4, -0.4], "ES|castuera": [38.73, -5.54], "ES|castro del rio": [37.69, -4.48], "ES|castillo de locubin": [37.53, -3.94], "ES|castilleja de la cuesta": [37.39, -6.05], "ES|castello de la plana": [39.99, -0.05], "ES|castalla": [38.6, -0.67], "ES|casariche": [37.29, -4.76], "ES|cartaya": [37.28, -7.15], "ES|estacion de cartama": [36.73, -4.62], "ES|cartama": [36.71, -4.63], "ES|cartagena": [37.61, -0.99], "ES|carrizal": [27.91, -15.41], "ES|carmona": [37.47, -5.65], "ES|carlet": [39.23, -0.52], "ES|carcaixent": [39.12, -0.45], "ES|carboneras": [37, -1.9], "ES|caravaca": [38.11, -1.86], "ES|capdepera": [39.7, 3.44], "ES|cantillana": [37.61, -5.82], "ES|can picafort": [39.77, 3.15], "ES|candelaria": [28.35, -16.37], "ES|canals": [38.96, -0.58], "ES|campos": [39.43, 3.02], "ES|campo de criptana": [39.4, -3.12], "ES|campina": [38.22, -2.98], "ES|campillos": [37.05, -4.86], "ES|el campello": [38.43, -0.4], "ES|campanario": [38.86, -5.62], "ES|camas": [37.4, -6.03], "ES|calvia": [39.57, 2.51], "ES|calp": [38.64, 0.04], "ES|callosa de segura": [38.12, -0.88], "ES|calasparra": [38.23, -1.7], "ES|cala rajada": [39.71, 3.46], "ES|calamonte": [38.89, -6.39], "ES|cadiz": [36.53, -6.29], "ES|caceres": [39.48, -6.37], "ES|cabra": [37.47, -4.44], "ES|cabeza del buey": [38.72, -5.22], "ES|burriana": [39.89, -0.08], "ES|burjassot": [39.51, -0.41], "ES|bunyola": [39.7, 2.7], "ES|bunol": [39.42, -0.78], "ES|bullas": [38.05, -1.67], "ES|bujalance": [37.9, -4.38], "ES|buenavista del norte": [28.37, -16.86], "ES|brenes": [37.55, -5.87], "ES|brena alta": [28.65, -17.78], "ES|bornos": [36.82, -5.74], "ES|bormujos": [37.37, -6.07], "ES|bonares": [37.32, -6.68], "ES|bollullos par del condado": [37.34, -6.54], "ES|bollullos de la mitacion": [37.34, -6.14], "ES|bolanos de calatrava": [38.91, -3.66], "ES|blanca": [38.18, -1.37], "ES|binissalem": [39.69, 2.84], "ES|bigastro": [38.06, -0.9], "ES|betera": [39.59, -0.46], "ES|berja": [36.85, -2.95], "ES|benissa": [38.71, 0.05], "ES|beniganim": [38.95, -0.43], "ES|benifaio": [39.28, -0.43], "ES|beniel": [38.05, -1], "ES|benidorm": [38.54, -0.13], "ES|benetusser": [39.42, -0.4], "ES|benejuzar": [38.08, -0.84], "ES|benalmadena": [36.6, -4.57], "ES|benaguasil": [39.6, -0.58], "ES|benacazon": [37.35, -6.2], "ES|betxi": [39.93, -0.2], "ES|beas de segura": [38.25, -2.89], "ES|baza": [37.49, -2.77], "ES|bargas": [39.94, -4.02], "ES|barbate": [36.19, -5.92], "ES|bailen": [38.1, -3.78], "ES|baeza": [37.99, -3.47], "ES|baena": [37.62, -4.32], "ES|badajoz": [38.88, -6.97], "ES|azuaga": [38.27, -5.68], "ES|aznalcollar": [37.52, -6.27], "ES|ayora": [39.06, -1.06], "ES|ayamonte": [37.21, -7.41], "ES|atarfe": [37.22, -3.69], "ES|atamaria": [37.6, -0.81], "ES|aspe": [38.35, -0.77], "ES|arucas": [28.12, -15.52], "ES|arta": [39.69, 3.35], "ES|arroyo de la luz": [39.49, -6.58], "ES|arrecife": [28.96, -13.55], "ES|arona": [28.1, -16.68], "ES|armilla": [37.14, -3.63], "ES|arjona": [37.93, -4.05], "ES|argamasilla de calatrava": [38.73, -4.08], "ES|argamasilla de alba": [39.13, -3.09], "ES|arcos de la frontera": [36.75, -5.81], "ES|archidona": [37.1, -4.39], "ES|archena": [38.12, -1.3], "ES|arafo": [28.34, -16.42], "ES|aracena": [37.89, -6.56], "ES|antigua": [28.42, -14.01], "ES|antequera": [37.02, -4.56], "ES|anover de tajo": [39.99, -3.77], "ES|andujar": [38.04, -4.05], "ES|andratx": [39.58, 2.42], "ES|altea": [38.6, -0.05], "ES|alora": [36.82, -4.71], "ES|almussafes": [39.28, -0.42], "ES|almunecar": [36.73, -3.69], "ES|almoradi": [38.11, -0.79], "ES|almonte": [37.26, -6.52], "ES|almodovar del rio": [37.81, -5.02], "ES|almodovar del campo": [38.71, -4.18], "ES|almeria": [36.84, -2.46], "ES|almendralejo": [38.68, -6.41], "ES|almenara": [39.75, -0.22], "ES|almassora": [39.95, -0.06], "ES|almansa": [38.87, -1.1], "ES|almagro": [38.89, -3.71], "ES|aljaraque": [37.27, -7.02], "ES|alicante": [38.35, -0.48], "ES|alhaurin el grande": [36.64, -4.69], "ES|alhaurin de la torre": [36.66, -4.56], "ES|alhama de murcia": [37.85, -1.43], "ES|alhama de granada": [37.01, -3.99], "ES|alguazas": [38.05, -1.25], "ES|algodonales": [36.88, -5.41], "ES|alginet": [39.27, -0.47], "ES|algemesi": [39.19, -0.44], "ES|algeciras": [36.13, -5.45], "ES|algarrobo": [36.77, -4.04], "ES|alfafar": [39.42, -0.38], "ES|aldaia": [39.47, -0.46], "ES|l alcudia": [39.2, -0.51], "ES|alcudia": [39.85, 3.12], "ES|alcoy": [38.71, -0.47], "ES|alzira": [39.15, -0.43], "ES|alcazar de san juan": [39.39, -3.21], "ES|alcaudete": [37.59, -4.08], "ES|alcantarilla": [37.97, -1.22], "ES|alcala la real": [37.46, -3.92], "ES|alcala del valle": [36.9, -5.17], "ES|alcala de los gazules": [36.46, -5.72], "ES|alcala de guadaira": [37.34, -5.84], "ES|alcasser": [39.37, -0.44], "ES|alburquerque": [39.22, -7], "ES|albunol": [36.79, -3.2], "ES|albox": [37.39, -2.15], "ES|alboraya": [39.5, -0.35], "ES|albolote": [37.23, -3.66], "ES|alberic": [39.12, -0.52], "ES|albatera": [38.18, -0.87], "ES|albal": [39.4, -0.42], "ES|albaida": [38.84, -0.52], "ES|albacete": [38.99, -1.86], "ES|alaior": [39.93, 4.14], "ES|alameda": [37.21, -4.66], "ES|alaquas": [39.46, -0.46], "ES|aguimes": [27.91, -15.45], "ES|aguilas": [37.41, -1.58], "ES|aguilar": [37.51, -4.66], "ES|aguadulce": [36.81, -2.57], "ES|agaete": [28.1, -15.7], "ES|adra": [36.75, -3.02], "ES|adeje": [28.12, -16.73], "ES|aceuchal": [38.65, -6.49], "ES|alcala del rio": [37.52, -5.98], "ES|abaran": [38.21, -1.4], "ES|abanilla": [38.21, -1.04], "ES|punta umbria": [37.18, -6.97], "ES|grao de murviedro": [39.64, -0.24], "ES|zumaia": [43.29, -2.25], "ES|zumarraga": [43.09, -2.31], "ES|zuera": [41.87, -0.79], "ES|zarautz": [43.28, -2.17], "ES|zaragoza": [41.66, -0.88], "ES|zamora": [41.51, -5.74], "ES|yuncos": [40.09, -3.87], "ES|viveiro": [43.66, -7.59], "ES|gasteiz vitoria": [42.85, -2.67], "ES|vinaros": [40.47, 0.48], "ES|villaviciosa de odon": [40.36, -3.9], "ES|villaviciosa": [43.48, -5.44], "ES|villaverde": [40.35, -3.7], "ES|villarejo de salvanes": [40.17, -3.27], "ES|villaquilambre": [42.65, -5.56], "ES|vilanova i la geltru": [41.22, 1.73], "ES|villanueva del pardillo": [40.49, -3.96], "ES|villanueva de la canada": [40.45, -4], "ES|vilanova de arousa": [42.56, -8.83], "ES|villamuriel de cerrato": [41.95, -4.52], "ES|villalbilla": [40.43, -3.3], "ES|vilalba": [43.3, -7.68], "ES|vilagarcia de arousa": [42.6, -8.76], "ES|vilafranca del penedes": [41.35, 1.7], "ES|villa del prado": [40.28, -4.31], "ES|villabona": [43.19, -2.05], "ES|villablino": [42.94, -6.32], "ES|atarrabia": [42.83, -1.61], "ES|vila seca": [41.11, 1.15], "ES|vilaseca": [42.06, 2.26], "ES|vilanova del cami": [41.57, 1.64], "ES|viladecans": [41.31, 2.01], "ES|vigo": [42.23, -8.72], "ES|vielha": [42.7, 0.8], "ES|vic": [41.93, 2.25], "ES|vicalvaro": [40.4, -3.6], "ES|verin": [41.94, -7.44], "ES|bergara": [43.12, -2.42], "ES|venta de banos": [41.92, -4.49], "ES|el vendrell": [41.22, 1.53], "ES|velilla de san antonio": [40.37, -3.48], "ES|vedra": [42.78, -8.48], "ES|valls": [41.29, 1.25], "ES|vallirana": [41.39, 1.93], "ES|valladolid": [41.66, -4.72], "ES|valga": [42.7, -8.64], "ES|valdovino": [43.6, -8.13], "ES|valdemoro": [40.19, -3.68], "ES|valdemorillo": [40.5, -4.07], "ES|rivas vaciamadrid": [40.33, -3.51], "ES|utebo": [41.71, -1], "ES|usurbil": [43.27, -2.05], "ES|urnieta": [43.25, -1.99], "ES|ulldecona": [40.6, 0.45], "ES|tui": [42.05, -8.64], "ES|tudela de duero": [41.58, -4.58], "ES|tudela": [42.06, -1.6], "ES|tremp": [42.17, 0.89], "ES|tossa de mar": [41.72, 2.93], "ES|tortosa": [40.81, 0.52], "ES|torroella de montgri": [42.04, 3.13], "ES|torres de la alameda": [40.4, -3.36], "ES|torrelodones": [40.58, -3.93], "ES|torrelavega": [43.35, -4.05], "ES|torrejon de la calzada": [40.2, -3.8], "ES|torrejon de ardoz": [40.46, -3.47], "ES|torredembarra": [41.15, 1.4], "ES|torreblanca": [40.22, 0.2], "ES|toro": [41.52, -5.4], "ES|torello": [42.05, 2.27], "ES|tordesillas": [41.5, -5], "ES|tordera": [41.7, 2.72], "ES|tona": [41.85, 2.23], "ES|tomino": [41.99, -8.76], "ES|tolosa": [43.13, -2.08], "ES|tineo": [43.34, -6.41], "ES|tiana": [41.48, 2.27], "ES|teia": [41.5, 2.32], "ES|tetuan de las victorias": [40.46, -3.7], "ES|teruel": [40.35, -1.11], "ES|teo": [42.75, -8.5], "ES|tauste": [41.92, -1.25], "ES|tarrega": [41.65, 1.14], "ES|terrassa": [41.57, 2.02], "ES|tarragona": [41.12, 1.25], "ES|tarazona": [41.9, -1.73], "ES|tarancon": [40.01, -3.01], "ES|taradell": [41.87, 2.29], "ES|tafalla": [42.53, -1.67], "ES|suria": [41.83, 1.75], "ES|suances": [43.43, -4.04], "ES|soria": [41.76, -2.47], "ES|sopela": [43.38, -2.98], "ES|porto do son": [42.72, -9.01], "ES|solsona": [41.99, 1.52], "ES|sitges": [41.24, 1.81], "ES|silleda": [42.7, -8.25], "ES|sevilla la nueva": [40.35, -4.03], "ES|sestao": [43.31, -3.01], "ES|sesena": [40.1, -3.7], "ES|la seu d urgell": [42.36, 1.46], "ES|sentmenat": [41.61, 2.14], "ES|segovia": [40.95, -4.12], "ES|sarria": [41.4, 2.12], "ES|cerdanyola del valles": [41.49, 2.14], "ES|sant vicenc de montalt": [41.58, 2.51], "ES|sant vicenc dels horts": [41.39, 2.01], "ES|sant vicenc de castellet": [41.67, 1.87], "ES|barakaldo": [43.3, -2.99], "ES|santurtzi": [43.33, -3.03], "ES|sants": [41.37, 2.14], "ES|santona": [43.44, -3.46], "ES|santo domingo de la calzada": [42.44, -2.95], "ES|sant just desvern": [41.38, 2.07], "ES|sant joan de vilatorrada": [41.75, 1.8], "ES|santiago de compostela": [42.88, -8.55], "ES|santa perpetua de mogoda": [41.53, 2.18], "ES|santander": [43.46, -3.8], "ES|santa marta de tormes": [40.95, -5.63], "ES|santa marta de ortigueira": [43.68, -7.85], "ES|santa maria de palautordera": [41.69, 2.45], "ES|santa maria de cayon": [43.31, -3.84], "ES|barbera del valles": [41.52, 2.12], "ES|santa eulalia de roncana": [41.65, 2.23], "ES|santa uxia de ribeira": [42.55, -8.99], "ES|santa cruz de bezana": [43.44, -3.9], "ES|santa cristina d aro": [41.82, 3], "ES|santa comba": [43.03, -8.81], "ES|santa coloma de gramenet": [41.45, 2.21], "ES|santa coloma de farners": [41.87, 2.67], "ES|santa coloma de cervello": [41.37, 2.01], "ES|san sebastian de los reyes": [40.56, -3.63], "ES|donostia san sebastian": [43.31, -1.97], "ES|sant sadurni d anoia": [41.43, 1.79], "ES|sant quirze del valles": [41.53, 2.08], "ES|sant pol de mar": [41.6, 2.62], "ES|sant pere de ribes": [41.26, 1.77], "ES|san martin de valdeiglesias": [40.36, -4.4], "ES|san martin de la vega": [40.21, -3.57], "ES|san lorenzo de el escorial": [40.59, -4.15], "ES|vilassar de mar": [41.51, 2.39], "ES|sant joan despi": [41.37, 2.06], "ES|san ildefonso": [40.9, -4.01], "ES|sanguesa zangoza": [42.57, -1.28], "ES|sanxenxo": [42.4, -8.81], "ES|san fernando de henares": [40.42, -3.53], "ES|sant feliu de llobregat": [41.38, 2.05], "ES|sant feliu de guixols": [41.78, 3.03], "ES|sant cugat del valles": [41.47, 2.09], "ES|sant celoni": [41.69, 2.49], "ES|sant carles de la rapita": [40.62, 0.6], "ES|sant boi de llobregat": [41.34, 2.04], "ES|sant andreu": [41.44, 2.19], "ES|san andres del rabanedo": [42.61, -5.62], "ES|sant andreu de llavaneres": [41.57, 2.48], "ES|sant andreu de la barca": [41.45, 1.97], "ES|san agustin del guadalix": [40.68, -3.62], "ES|sant adria de besos": [41.43, 2.22], "ES|san adrian": [42.33, -1.94], "ES|sama": [43.3, -5.68], "ES|salvatierra de mino": [42.08, -8.5], "ES|salt": [41.97, 2.79], "ES|salou": [41.08, 1.14], "ES|sallent": [41.83, 1.9], "ES|salas": [43.41, -6.26], "ES|salamanca": [40.97, -5.66], "ES|sada": [43.36, -8.26], "ES|sabinanigo": [42.52, -0.37], "ES|sabadell": [41.54, 2.11], "ES|rubi": [41.49, 2.03], "ES|roses": [42.26, 3.18], "ES|o rosal": [41.94, -8.84], "ES|riudoms": [41.13, 1.05], "ES|ripollet": [41.5, 2.16], "ES|ripoll": [42.2, 2.19], "ES|ruayer": [43.05, -5.55], "ES|ribeira": [42.75, -8.44], "ES|ribadesella": [43.46, -5.06], "ES|ribadeo": [43.54, -7.04], "ES|ribadavia": [42.29, -8.14], "ES|rianxo": [42.65, -8.82], "ES|reus": [41.16, 1.11], "ES|reocin": [43.34, -4.09], "ES|errenteria": [43.31, -1.9], "ES|reinosa": [43, -4.14], "ES|redondela": [42.28, -8.61], "ES|puigcerda": [42.43, 1.93], "ES|as pontes de garcia rodriguez": [43.45, -7.85], "ES|puente de vallecas": [40.39, -3.66], "ES|ponteareas": [42.17, -8.5], "ES|a pobra do caraminal": [42.6, -8.94], "ES|premia de mar": [41.49, 2.37], "ES|pozuelo de alarcon": [40.43, -3.81], "ES|poio": [42.45, -8.69], "ES|portugalete": [43.32, -3.02], "ES|porrino": [42.16, -8.62], "ES|pontevedra": [42.43, -8.64], "ES|ponferrada": [42.55, -6.6], "ES|polinya": [41.55, 2.15], "ES|pola de siero": [43.39, -5.66], "ES|pola de lena": [43.16, -5.83], "ES|pola de laviana": [43.25, -5.56], "ES|plasencia": [40.03, -6.09], "ES|pinto": [40.24, -3.7], "ES|pineda de mar": [41.63, 2.69], "ES|pilona": [43.35, -5.37], "ES|piera": [41.52, 1.75], "ES|piedras blancas": [43.56, -5.98], "ES|pereiro de aguiar": [42.35, -7.8], "ES|peralta": [42.34, -1.8], "ES|peniscola": [40.36, 0.41], "ES|penaranda de bracamonte": [40.9, -5.2], "ES|penafiel": [41.6, -4.11], "ES|parres": [43.35, -5.15], "ES|parla": [40.24, -3.77], "ES|parets del valles": [41.57, 2.23], "ES|paracuellos de jarama": [40.5, -3.53], "ES|pamplona": [42.82, -1.64], "ES|palleja": [41.42, 2], "ES|palencia": [42.01, -4.52], "ES|palamos": [41.85, 3.13], "ES|palafrugell": [41.92, 3.16], "ES|padron": [42.74, -8.66], "ES|oviedo": [43.36, -5.84], "ES|outes": [42.86, -8.9], "ES|outeiro de rei": [43.1, -7.61], "ES|ortuella": [43.31, -3.06], "ES|oroso": [42.98, -8.43], "ES|oropesa del mar": [40.09, 0.14], "ES|oria": [43.26, -2.02], "ES|ourense": [42.34, -7.86], "ES|ordes": [43.08, -8.41], "ES|ondarroa": [43.32, -2.42], "ES|onati": [43.03, -2.41], "ES|olot": [42.18, 2.49], "ES|olesa de montserrat": [41.54, 1.89], "ES|oleiros": [43.33, -8.32], "ES|nuevo baztan": [40.37, -3.24], "ES|nigran": [42.14, -8.81], "ES|negreira": [42.9, -8.74], "ES|navia": [43.54, -6.72], "ES|navas": [41.42, 2.19], "ES|navarcles": [41.75, 1.9], "ES|navalcarnero": [40.29, -4.01], "ES|naron": [43.5, -8.19], "ES|najera": [42.42, -2.73], "ES|muros": [42.78, -9.06], "ES|mungia": [43.35, -2.85], "ES|mugia": [43.1, -9.22], "ES|mugardos": [43.46, -8.26], "ES|moia": [41.81, 2.1], "ES|mostoles": [40.32, -3.86], "ES|mos": [43.16, -7.55], "ES|moratalaz": [40.41, -3.65], "ES|morata de tajuna": [40.23, -3.43], "ES|moralzarzal": [40.68, -3.97], "ES|moraleja": [40.07, -6.66], "ES|monzon": [41.91, 0.19], "ES|mont roig del camp": [41.09, 0.96], "ES|montornes del valles": [41.54, 2.27], "ES|montmelo": [41.55, 2.24], "ES|montehermoso": [40.09, -6.35], "ES|montblanc": [41.38, 1.16], "ES|montgat": [41.47, 2.28], "ES|monforte de lemos": [42.52, -7.51], "ES|arrasate mondragon": [43.06, -2.49], "ES|mondariz": [42.23, -8.46], "ES|montcada i reixac": [41.48, 2.18], "ES|mollet del valles": [41.54, 2.21], "ES|mollerussa": [41.63, 0.9], "ES|molins de rei": [41.42, 2.02], "ES|moana": [42.28, -8.74], "ES|miranda de ebro": [42.69, -2.95], "ES|miraflores de la sierra": [40.82, -3.76], "ES|mino": [43.35, -8.2], "ES|mieres": [43.25, -5.77], "ES|mejorada del campo": [40.39, -3.48], "ES|medina de rioseco": [41.88, -5.04], "ES|medina de pomar": [42.93, -3.49], "ES|medina del campo": [41.31, -4.91], "ES|meco": [40.55, -3.33], "ES|meano": [42.45, -8.78], "ES|mazaricos": [42.94, -8.97], "ES|mataro": [41.54, 2.44], "ES|matadepera": [41.6, 2.03], "ES|masquefa": [41.5, 1.81], "ES|el masnou": [41.48, 2.32], "ES|martorell": [41.47, 1.93], "ES|marin": [42.39, -8.7], "ES|manzanares el real": [40.73, -3.86], "ES|manresa": [41.73, 1.82], "ES|manlleu": [42, 2.28], "ES|malpica": [43.32, -8.81], "ES|malgrat de mar": [41.65, 2.74], "ES|majadahonda": [40.47, -3.87], "ES|madrid": [40.42, -3.7], "ES|lugones": [43.4, -5.81], "ES|lugo": [43.01, -7.56], "ES|luanco": [43.62, -5.79], "ES|los corrales de buelna": [43.26, -4.07], "ES|logrono": [42.47, -2.45], "ES|lloret de mar": [41.7, 2.85], "ES|laudio llodio": [43.14, -2.96], "ES|llica d amunt": [41.62, 2.23], "ES|llanca": [42.36, 3.15], "ES|llanes": [43.42, -4.75], "ES|llanera": [43.46, -5.93], "ES|llagostera": [41.83, 2.89], "ES|lezo": [43.32, -1.9], "ES|lleida": [41.62, 0.62], "ES|lekeitio": [43.36, -2.5], "ES|leon": [42.6, -5.57], "ES|leioa": [43.33, -2.99], "ES|leganes": [40.33, -3.76], "ES|las rozas de madrid": [40.49, -3.87], "ES|las navas del marques": [40.6, -4.33], "ES|las matas": [40.56, -3.89], "ES|lasarte": [43.27, -2.02], "ES|la sagrera": [41.42, 2.19], "ES|la roca del valles": [41.58, 2.33], "ES|sant pere santa caterina i la ribera": [41.38, 2.18], "ES|laredo": [43.41, -3.42], "ES|lardero": [42.43, -2.46], "ES|laracha": [43.25, -8.59], "ES|la pineda": [41.08, 1.19], "ES|la llagosta": [41.51, 2.19], "ES|lalin": [42.66, -8.11], "ES|laguna de duero": [41.58, -4.72], "ES|la garriga": [41.68, 2.28], "ES|a estrada": [42.69, -8.49], "ES|l escala": [42.13, 3.13], "ES|la cuesta": [41.08, -3.96], "ES|a coruna": [43.37, -8.4], "ES|la canonja": [41.12, 1.18], "ES|la bisbal d emporda": [41.95, 3.05], "ES|la baneza": [42.3, -5.9], "ES|l ametlla del valles": [41.67, 2.27], "ES|la almunia de dona godina": [41.48, -1.37], "ES|jaraiz de la vera": [40.06, -5.75], "ES|jaca": [42.57, -0.55], "ES|illa de arousa": [42.56, -8.87], "ES|iscar": [41.36, -4.53], "ES|irun": [43.34, -1.79], "ES|illescas": [40.12, -3.85], "ES|igualada": [41.58, 1.62], "ES|humanes de madrid": [40.25, -3.83], "ES|huesca": [42.14, -0.41], "ES|hoyo de manzanares": [40.62, -3.91], "ES|l hospitalet de llobregat": [41.36, 2.1], "ES|hortaleza": [40.47, -3.64], "ES|horta": [41.44, 2.16], "ES|hernani": [43.27, -1.98], "ES|haro": [42.58, -2.85], "ES|guitiriz": [43.18, -7.9], "ES|guijuelo": [40.56, -5.67], "ES|gernika lumo": [43.32, -2.68], "ES|guenes": [43.21, -3.09], "ES|getxo": [43.36, -3.01], "ES|guardo": [42.79, -4.85], "ES|guadarrama": [40.67, -4.09], "ES|guadalajara": [40.63, -3.16], "ES|o grove": [42.49, -8.87], "ES|grinon": [40.21, -3.85], "ES|granollers": [41.61, 2.29], "ES|grado": [43.39, -6.07], "ES|gracia": [41.4, 2.16], "ES|gondomar": [42.11, -8.75], "ES|xinzo de limia": [42.06, -7.72], "ES|gijon": [43.54, -5.66], "ES|getafe": [40.31, -3.73], "ES|girona": [41.98, 2.82], "ES|gelida": [41.43, 1.87], "ES|gava": [41.31, 2], "ES|gamonal": [42.36, -3.67], "ES|galdakao": [43.23, -2.84], "ES|galapagar": [40.58, -4], "ES|hondarribia": [43.37, -1.8], "ES|fuente el saz": [40.63, -3.51], "ES|fuensalida": [40.05, -4.21], "ES|fuenlabrada": [40.28, -3.79], "ES|fraga": [41.52, 0.35], "ES|foz": [43.57, -7.25], "ES|fisterra": [42.9, -9.26], "ES|figueres": [42.27, 2.96], "ES|fene": [43.45, -8.15], "ES|fabero": [42.77, -6.63], "ES|estella lizarra": [42.67, -2.03], "ES|esplugues de llobregat": [41.38, 2.09], "ES|esparreguera": [41.54, 1.87], "ES|ermua": [43.19, -2.5], "ES|erandio": [43.3, -2.97], "ES|el prat de llobregat": [41.33, 2.09], "ES|elorrio": [43.13, -2.54], "ES|el molar": [40.73, -3.58], "ES|empuriabrava": [42.25, 3.12], "ES|elgoibar": [43.22, -2.41], "ES|ferrol": [43.48, -8.23], "ES|el escorial": [40.58, -4.13], "ES|zalla": [43.23, -3.13], "ES|el burgo de osma": [41.59, -3.07], "ES|o barco de valdeorras": [42.42, -6.99], "ES|el astillero": [43.4, -3.82], "ES|el raval": [41.38, 2.17], "ES|el alamo": [40.23, -3.99], "ES|ejea de los caballeros": [42.13, -1.14], "ES|eibar": [43.18, -2.47], "ES|durango": [43.17, -2.63], "ES|deba": [43.3, -2.35], "ES|daganzo de arriba": [40.54, -3.45], "ES|cuntis": [42.63, -8.56], "ES|cunit": [41.2, 1.64], "ES|culleredo": [43.29, -8.39], "ES|cuenca": [40.07, -2.13], "ES|cuellar": [41.4, -4.31], "ES|cudillero": [43.56, -6.15], "ES|cubelles": [41.21, 1.67], "ES|coslada": [40.42, -3.56], "ES|cornella de llobregat": [41.35, 2.08], "ES|coristanco": [43.2, -8.75], "ES|corella": [42.12, -1.79], "ES|corbera de llobregat": [41.42, 1.92], "ES|constanti": [41.15, 1.21], "ES|colmenar viejo": [40.66, -3.77], "ES|colmenarejo": [40.56, -4.02], "ES|colmenar de oreja": [40.11, -3.39], "ES|collado villalba": [40.64, -4], "ES|collado mediano": [40.69, -4.02], "ES|colindres": [43.4, -3.45], "ES|el clot": [41.41, 2.19], "ES|zizur mayor": [42.79, -1.69], "ES|ciudad rodrigo": [40.6, -6.53], "ES|ciudad lineal": [40.45, -3.65], "ES|ciutadella": [40, 3.84], "ES|cisterniga": [41.61, -4.69], "ES|cintruenigo": [42.08, -1.8], "ES|zierbena": [43.35, -3.08], "ES|ciempozuelos": [40.16, -3.62], "ES|chantada": [42.61, -7.77], "ES|chamartin": [40.46, -3.68], "ES|cervera": [41.67, 1.27], "ES|cervello": [41.4, 1.96], "ES|cercedilla": [40.74, -4.06], "ES|centelles": [41.8, 2.22], "ES|celanova": [42.15, -7.96], "ES|cee": [42.95, -9.19], "ES|cedeira": [43.66, -8.06], "ES|castro urdiales": [43.38, -3.22], "ES|castro de rei": [43.21, -7.4], "ES|castro": [42.77, -7.58], "ES|castell platja d aro": [41.82, 3.07], "ES|castello d empuries": [42.26, 3.07], "ES|castellet": [41.26, 1.63], "ES|castelldefels": [41.28, 1.97], "ES|castellbisbal": [41.48, 1.98], "ES|castellar del valles": [41.62, 2.08], "ES|cassa de la selva": [41.89, 2.88], "ES|caspe": [41.23, -0.04], "ES|carral": [43.23, -8.36], "ES|carnota": [42.82, -9.09], "ES|cardona": [41.91, 1.68], "ES|cardedeu": [41.64, 2.36], "ES|carballo": [43.21, -8.69], "ES|o carballino": [42.43, -8.08], "ES|capellades": [41.53, 1.69], "ES|canovelles": [41.62, 2.28], "ES|cangas de onis": [43.35, -5.13], "ES|cangas del narcea": [43.18, -6.55], "ES|cangas do morrazo": [42.26, -8.78], "ES|canet de mar": [41.59, 2.58], "ES|candeleda": [40.16, -5.24], "ES|candas": [43.59, -5.77], "ES|cambrils": [41.07, 1.06], "ES|cambre": [43.29, -8.35], "ES|cambados": [42.51, -8.81], "ES|camarma de esteruelas": [40.55, -3.37], "ES|camarinas": [43.13, -9.18], "ES|camargo": [43.41, -3.88], "ES|calonge": [41.86, 3.08], "ES|calella": [41.61, 2.65], "ES|caldas de reis": [42.6, -8.64], "ES|caldes de montbui": [41.63, 2.17], "ES|calatayud": [41.35, -1.64], "ES|calahorra": [42.31, -1.97], "ES|calafell": [41.2, 1.57], "ES|cacabelos": [42.6, -6.72], "ES|cabrils": [41.53, 2.37], "ES|cabezon de la sal": [43.31, -4.24], "ES|cabanillas del campo": [40.63, -3.23], "ES|burlata": [42.83, -1.62], "ES|burgos": [42.34, -3.7], "ES|burela de cabo": [43.65, -7.4], "ES|bueu": [42.32, -8.78], "ES|brunete": [40.41, -4], "ES|briviesca": [42.55, -3.32], "ES|boiro": [42.65, -8.88], "ES|boalo": [40.72, -3.92], "ES|boadilla del monte": [40.41, -3.88], "ES|blanes": [41.67, 2.79], "ES|binefar": [41.85, 0.29], "ES|bilbao": [43.26, -2.93], "ES|bigues i riells": [41.68, 2.23], "ES|betanzos": [43.28, -8.21], "ES|berriozar": [42.83, -1.67], "ES|bermeo": [43.42, -2.72], "ES|bergondo": [43.32, -8.23], "ES|berga": [42.1, 1.85], "ES|berango": [43.37, -3], "ES|benicassim": [40.05, 0.07], "ES|benicarlo": [40.42, 0.43], "ES|benavente": [42, -5.68], "ES|bembibre": [42.62, -6.42], "ES|bejar": [40.39, -5.76], "ES|begues": [41.33, 1.93], "ES|beasain": [43.05, -2.2], "ES|baiona": [42.12, -8.85], "ES|la barceloneta": [41.38, 2.19], "ES|barcelona": [41.39, 2.16], "ES|barbastro": [42.04, 0.13], "ES|baranain": [42.81, -1.68], "ES|barajas de madrid": [40.47, -3.58], "ES|banyoles": [42.12, 2.77], "ES|balaguer": [41.79, 0.81], "ES|badalona": [41.45, 2.25], "ES|azuqueca de henares": [40.57, -3.27], "ES|azpeitia": [43.18, -2.27], "ES|azkoitia": [43.18, -2.31], "ES|aviles": [43.55, -5.92], "ES|avila": [40.66, -4.7], "ES|astorga": [42.46, -6.06], "ES|arzua": [42.93, -8.15], "ES|arteixo": [43.3, -8.51], "ES|arroyomolinos": [40.27, -3.92], "ES|arroyo de la encomienda": [41.61, -4.8], "ES|arrigorriaga": [43.21, -2.89], "ES|arnedo": [42.23, -2.1], "ES|argentona": [41.55, 2.4], "ES|arganda": [40.3, -3.44], "ES|arevalo": [41.06, -4.72], "ES|ares": [43.43, -8.24], "ES|arenys de munt": [41.61, 2.54], "ES|arenys de mar": [41.58, 2.55], "ES|arenas de san pedro": [40.21, -5.09], "ES|aretxabaleta": [43.03, -2.5], "ES|aranjuez": [40.03, -3.6], "ES|aranda de duero": [41.67, -3.69], "ES|angles": [41.96, 2.64], "ES|andorra": [40.98, -0.45], "ES|andoain": [43.22, -2.03], "ES|amurrio": [43.05, -3], "ES|amposta": [40.71, 0.58], "ES|amorebieta": [43.22, -2.73], "ES|ames": [42.9, -8.66], "ES|altsasu": [42.9, -2.17], "ES|alpicat": [41.67, 0.56], "ES|alpedrete": [40.66, -4.03], "ES|alovera": [40.59, -3.25], "ES|almazan": [41.49, -2.53], "ES|almacelles": [41.73, 0.44], "ES|allariz": [42.19, -7.8], "ES|algorta": [43.35, -3.01], "ES|algete": [40.6, -3.5], "ES|alfaro": [42.18, -1.75], "ES|alella": [41.49, 2.29], "ES|alcorcon": [40.35, -3.82], "ES|l alcora": [40.07, -0.2], "ES|alcoceber": [40.25, 0.28], "ES|alcobendas": [40.55, -3.64], "ES|alcarras": [41.57, 0.52], "ES|alcaniz": [41.05, -0.13], "ES|alcanar": [40.54, 0.48], "ES|alcala de henares": [40.48, -3.36], "ES|alcala de xivert": [40.3, 0.23], "ES|alagon": [41.77, -1.12], "ES|aguilar de campoo": [42.79, -4.26], "ES|agramunt": [41.79, 1.1], "ES|abrera": [41.52, 1.9], "ES|abegondo": [43.22, -8.28], "ES|nou barris": [41.44, 2.18], "ES|pinar de chamartin": [40.48, -3.67], "ES|santa ponsa": [39.51, 2.48], "ES|playa del ingles": [27.76, -15.58], "ES|puerto rico": [27.79, -15.71], "ES|palmanova": [39.52, 2.54], "ES|puerto del carmen": [28.92, -13.67], "ES|can pastilla": [39.54, 2.72], "ES|port de pollenca": [39.91, 3.08], "ES|costa teguise": [29, -13.5], "ES|la manga del mar menor": [37.64, -0.72], "ES|ceuta": [35.89, -5.32], "ES|sant cristofol de les fonts": [42.17, 2.5], "ES|moncloa aravaca": [40.44, -3.73], "ES|eixample": [41.39, 2.16], "ES|les corts": [41.39, 2.13], "ES|sarria sant gervasi": [41.4, 2.14], "ES|horta guinardo": [41.42, 2.17], "ES|sants montjuic": [41.37, 2.15], "ES|sant marti": [41.42, 2.2], "ES|ciutat vella": [41.38, 2.17], "ES|costa calma": [28.16, -14.23], "ES|benalup casas viejas": [36.34, -5.81], "ES|vecindario": [27.85, -15.44], "ES|arganzuela": [40.4, -3.7], "ES|san blas canillejas": [40.44, -3.62], "ES|latina": [40.39, -3.75], "ES|usera": [40.39, -3.7], "ES|chamberi": [40.43, -3.7], "ES|carabanchel": [40.39, -3.72], "ES|city center": [40.42, -3.7], "ES|retiro": [40.41, -3.68], "ES|barri gotic": [41.38, 2.18], "ES|poble sec": [41.37, 2.16], "ES|hostafrancs": [41.38, 2.14], "ES|la bordeta": [41.37, 2.14], "ES|la bonanova": [41.41, 2.13], "ES|las tres torres": [41.4, 2.13], "ES|pedralbes": [41.39, 2.11], "ES|el coll": [41.42, 2.15], "ES|el poblenou": [41.4, 2.2], "ES|el carmel": [41.42, 2.16], "ES|pego": [38.84, -0.12], "ES|l alfas del pi": [38.58, -0.1], "ES|deltebre": [40.72, 0.71], "ES|las gabias": [37.14, -3.67], "ES|delicias": [41.65, -0.91], "ES|almozara": [41.66, -0.9], "ES|montecanal": [41.63, -0.94], "ES|oliver valdefierro": [41.64, -0.93], "ES|santutxu": [43.25, -2.92], "ES|fort pienc": [41.39, 2.18], "ES|dreta de l eixample": [41.4, 2.17], "ES|vallcarca": [41.41, 2.14], "ES|sagrada familia": [41.4, 2.17], "ES|diagonal mar": [41.41, 2.22], "ES|sant marti de provencals": [41.42, 2.2], "ES|los realejos": [28.38, -16.58], "ES|pasaia": [43.33, -1.93], "ES|el entrego": [43.29, -5.64], "ES|navas de san juan": [38.18, -3.32], "ES|basauri": [43.24, -2.89], "ES|llefia": [41.44, 2.22], "ES|corvera de asturias": [43.54, -5.89], "ES|tres cantos": [40.6, -3.71], "ES|iturrama": [42.81, -1.66], "ES|ermitagana": [42.81, -1.66], "ES|primer ensanche": [42.81, -1.65], "ES|segundo ensanche": [42.81, -1.64], "ES|fuencarral el pardo": [40.5, -3.73], "ES|villa de vallecas": [40.37, -3.6], "ES|natahoyo": [43.54, -5.68], "ES|son ferrer": [39.5, 2.5], "ES|olivenza": [38.68, -7.1], "ES|la pobla de farnals": [39.57, -0.28], "ES|la gangosa vistasol": [36.81, -2.62], "ES|montbau": [41.44, 2.14], "ES|sant genis dels agudells": [41.43, 2.13], "ES|l antiga esquerra de l eixample": [41.39, 2.16], "ES|el baix guinardo": [41.41, 2.17], "ES|el parc i la llacuna del poblenou": [41.4, 2.19], "ES|la prosperitat": [41.44, 2.18], "ES|el putxet i el farro": [41.41, 2.14], "ES|provenals del poblenou": [41.41, 2.2], "ES|sant antoni": [41.38, 2.16], "ES|can baro": [41.42, 2.16], "ES|la vila de gracia": [41.4, 2.16], "ES|la nova esquerra de l eixample": [41.38, 2.15], "ES|porta": [41.43, 2.18], "ES|la font de la guatlla": [41.37, 2.14], "ES|sants badal": [41.37, 2.13], "ES|la maternitat i sant ramon": [41.38, 2.12], "ES|sant gervasi galvany": [41.4, 2.14], "ES|verdun": [41.44, 2.18], "ES|el camp d en grassot i gracia nova": [41.41, 2.17], "ES|la marina de port": [41.36, 2.14], "ES|vilapicina i la torre llobeta": [41.43, 2.17], "ES|el camp de l arpa del clot": [41.41, 2.18], "ES|el bon pastor": [41.44, 2.2], "ES|canyelles": [41.45, 2.16], "ES|la salut": [41.41, 2.15], "ES|la font d en fargues": [41.42, 2.17], "ES|el congres i els indians": [41.42, 2.18], "ES|la teixonera": [41.42, 2.15], "ES|la vall d hebron": [41.43, 2.15], "ES|la trinitat nova": [41.45, 2.18], "ES|la guineueta": [41.44, 2.17], "ES|les roquetes": [41.45, 2.18], "ES|ciutat meridiana": [41.46, 2.17], "ES|la trinitat vella": [41.45, 2.19], "ES|la vila olimpica del poblenou": [41.39, 2.2], "ES|la verneda i la pau": [41.42, 2.2], "ES|el turo de la peira": [41.43, 2.17], "ES|el besos i el maresme": [41.41, 2.22], "ES|el guinardo": [41.42, 2.17], "ES|barri de sant andreu": [41.44, 2.19], "ES|barri de les corts": [41.39, 2.13], "ES|sarriguren": [42.81, -1.6], "ET|shashemene": [7.2, 38.6], "ET|nazret": [8.55, 39.27], "ET|mek ele": [13.5, 39.48], "ET|kombolcha": [11.08, 39.74], "ET|jimma": [7.67, 36.83], "ET|jijiga": [9.35, 42.8], "ET|inda silase": [14.1, 38.28], "ET|hosa ina": [7.55, 37.85], "ET|harar": [9.31, 42.12], "ET|gondar": [12.6, 37.47], "ET|dire dawa": [9.59, 41.87], "ET|dese": [11.13, 39.63], "ET|bishoftu": [8.75, 38.98], "ET|debre mark os": [10.35, 37.73], "ET|debre birhan": [9.68, 39.53], "ET|bahir dar": [11.59, 37.39], "ET|hawassa": [7.06, 38.48], "ET|arba minch": [6.03, 37.55], "ET|addis ababa": [9.02, 38.75], "ET|adigrat": [14.28, 39.46], "ET|sodo": [6.86, 37.76], "FI|vantaa": [60.29, 25.04], "FI|vaasa": [63.1, 21.62], "FI|turku": [60.45, 22.27], "FI|tampere": [61.5, 23.79], "FI|pori": [61.48, 21.78], "FI|oulu": [65.01, 25.47], "FI|lappeenranta": [61.06, 28.19], "FI|lahti": [60.98, 25.66], "FI|kuopio": [62.89, 27.68], "FI|kotka": [60.47, 26.95], "FI|jyvaskyla": [62.24, 25.72], "FI|joensuu": [62.6, 29.76], "FI|helsinki": [60.17, 24.94], "FI|espoo": [60.21, 24.65], "FJ|suva": [-18.14, 178.44], "FJ|lautoka": [-17.62, 177.45], "FR|vitry sur seine": [48.79, 2.4], "FR|villeurbanne": [45.77, 4.88], "FR|versailles": [48.8, 2.13], "FR|venissieux": [45.7, 4.89], "FR|vannes": [47.66, -2.76], "FR|valence": [44.93, 4.91], "FR|troyes": [48.3, 4.09], "FR|tours": [47.39, 0.7], "FR|tourcoing": [50.72, 3.16], "FR|toulouse": [43.6, 1.44], "FR|toulon": [43.12, 5.93], "FR|tarbes": [43.23, 0.08], "FR|strasbourg": [48.58, 7.75], "FR|sartrouville": [48.95, 2.19], "FR|sarcelles": [49, 2.38], "FR|saint quentin": [49.85, 3.29], "FR|saint nazaire": [47.28, -2.21], "FR|saint maur des fosses": [48.79, 2.49], "FR|saint malo": [48.65, -2.01], "FR|saint etienne": [45.43, 4.39], "FR|saint denis": [48.94, 2.35], "FR|saint brieuc": [48.52, -2.77], "FR|rueil malmaison": [48.88, 2.19], "FR|rouen": [49.44, 1.1], "FR|roubaix": [50.69, 3.17], "FR|rennes": [48.11, -1.67], "FR|reims": [49.27, 4.03], "FR|quimper": [48, -4.1], "FR|poitiers": [46.58, 0.34], "FR|pessac": [44.81, -0.63], "FR|perpignan": [42.7, 2.9], "FR|pau": [43.31, -0.36], "FR|paris": [48.85, 2.35], "FR|pantin": [48.89, 2.41], "FR|orleans": [47.9, 1.9], "FR|noisy le grand": [48.85, 2.56], "FR|niort": [46.32, -0.46], "FR|nimes": [43.83, 4.36], "FR|nice": [43.7, 7.27], "FR|neuilly sur seine": [48.88, 2.27], "FR|narbonne": [43.18, 3], "FR|nantes": [47.22, -1.55], "FR|nanterre": [48.89, 2.21], "FR|nancy": [48.68, 6.18], "FR|mulhouse": [47.75, 7.33], "FR|montreuil": [48.86, 2.44], "FR|montpellier": [43.61, 3.88], "FR|montauban": [44.02, 1.36], "FR|metz": [49.12, 6.17], "FR|merignac": [44.84, -0.65], "FR|meaux": [48.96, 2.88], "FR|marseille": [43.3, 5.38], "FR|maisons alfort": [48.81, 2.44], "FR|lyon": [45.75, 4.85], "FR|lorient": [47.75, -3.37], "FR|limoges": [45.83, 1.25], "FR|lille": [50.63, 3.06], "FR|levallois perret": [48.89, 2.29], "FR|le mans": [48, 0.2], "FR|le havre": [49.49, 0.11], "FR|laval": [48.07, -0.76], "FR|la seyne sur mer": [43.1, 5.88], "FR|la roche sur yon": [46.67, -1.43], "FR|la rochelle": [46.16, -1.15], "FR|ivry sur seine": [48.82, 2.38], "FR|issy les moulineaux": [48.82, 2.28], "FR|hyeres": [43.12, 6.13], "FR|grenoble": [45.18, 5.71], "FR|frejus": [43.43, 6.74], "FR|fontenay sous bois": [48.85, 2.48], "FR|evry": [48.63, 2.44], "FR|evreux": [49.02, 1.15], "FR|dunkerque": [51.03, 2.38], "FR|drancy": [48.93, 2.45], "FR|dijon": [47.32, 5.02], "FR|creteil": [48.79, 2.47], "FR|courbevoie": [48.9, 2.26], "FR|colombes": [48.92, 2.25], "FR|colmar": [48.08, 7.36], "FR|clichy": [48.9, 2.31], "FR|clermont ferrand": [45.78, 3.09], "FR|clamart": [48.8, 2.27], "FR|cholet": [47.06, -0.88], "FR|chateauroux": [46.81, 1.69], "FR|charleville mezieres": [49.77, 4.72], "FR|champigny sur marne": [48.82, 2.49], "FR|chambery": [45.57, 5.92], "FR|chalons en champagne": [48.95, 4.37], "FR|cergy": [49.04, 2.08], "FR|cannes": [43.55, 7.01], "FR|calais": [50.95, 1.86], "FR|caen": [49.19, -0.36], "FR|brive la gaillarde": [45.16, 1.53], "FR|brest": [48.39, -4.49], "FR|bourges": [47.08, 2.4], "FR|boulogne billancourt": [48.84, 2.24], "FR|bordeaux": [44.84, -0.58], "FR|blois": [47.59, 1.33], "FR|beziers": [43.34, 3.21], "FR|besancon": [47.25, 6.02], "FR|belfort": [47.64, 6.85], "FR|beauvais": [49.43, 2.08], "FR|avignon": [43.95, 4.81], "FR|aulnay sous bois": [48.94, 2.49], "FR|aubervilliers": [48.92, 2.38], "FR|asnieres sur seine": [48.92, 2.28], "FR|arles": [43.68, 4.63], "FR|argenteuil": [48.95, 2.25], "FR|antony": [48.75, 2.3], "FR|antibes": [43.59, 7.11], "FR|angers": [47.47, -0.55], "FR|amiens": [49.9, 2.3], "FR|albi": [43.93, 2.15], "FR|ajaccio": [41.92, 8.74], "FR|aix en provence": [43.53, 5.45], "FR|villeneuve d ascq": [50.62, 3.17], "FR|marseille 08": [43.27, 5.38], "FR|marseille 10": [43.28, 5.42], "FR|marseille 09": [43.25, 5.41], "FR|marseille 11": [43.29, 5.44], "FR|marseille 12": [43.3, 5.44], "FR|marseille 13": [43.32, 5.41], "FR|marseille 14": [43.34, 5.38], "FR|marseille 15": [43.37, 5.35], "FR|saint quentin en yvelines": [48.77, 2.02], "FR|cergy pontoise": [49.04, 2.08], "GA|port gentil": [-0.72, 8.78], "GA|libreville": [0.39, 9.45], "GB|york": [53.96, -1.08], "GB|wrexham": [53.05, -2.99], "GB|worthing": [50.82, -0.38], "GB|worcester": [52.19, -2.22], "GB|wolverhampton": [52.59, -2.12], "GB|woking": [51.32, -0.56], "GB|wigan": [53.54, -2.64], "GB|widnes": [53.36, -2.73], "GB|weymouth": [50.61, -2.46], "GB|weston super mare": [51.35, -2.98], "GB|city of westminster": [51.5, -0.14], "GB|west bromwich": [52.52, -1.99], "GB|wembley": [51.55, -0.3], "GB|welwyn garden city": [51.8, -0.21], "GB|wellingborough": [52.3, -0.69], "GB|watford": [51.66, -0.4], "GB|waterlooville": [50.88, -1.03], "GB|washington": [54.9, -1.52], "GB|warrington": [53.39, -2.58], "GB|walsall": [52.59, -1.98], "GB|wallasey": [53.42, -3.06], "GB|wakefield": [53.68, -1.5], "GB|torquay": [50.46, -3.53], "GB|taunton": [51.01, -3.1], "GB|tamworth": [52.63, -1.7], "GB|swindon": [51.56, -1.78], "GB|swansea": [51.62, -3.94], "GB|sutton coldfield": [52.57, -1.82], "GB|sutton": [51.35, -0.2], "GB|sunderland": [54.9, -1.38], "GB|stroud": [51.75, -2.2], "GB|stourbridge": [52.46, -2.14], "GB|stoke on trent": [53, -2.19], "GB|stockton on tees": [54.57, -1.32], "GB|stockport": [53.41, -2.16], "GB|stevenage": [51.9, -0.2], "GB|staines": [51.43, -0.51], "GB|stafford": [52.81, -2.12], "GB|south shields": [55, -1.43], "GB|southport": [53.65, -3.01], "GB|southend on sea": [51.54, 0.71], "GB|southampton": [50.9, -1.4], "GB|southall": [51.51, -0.37], "GB|solihull": [52.41, -1.78], "GB|slough": [51.51, -0.6], "GB|shrewsbury": [52.71, -2.75], "GB|sheffield": [53.38, -1.47], "GB|scunthorpe": [53.58, -0.65], "GB|scarborough": [54.28, -0.4], "GB|salford": [53.49, -2.29], "GB|sale": [53.43, -2.32], "GB|saint peters": [51.37, 1.42], "GB|st helens": [53.45, -2.73], "GB|st albans": [51.75, -0.33], "GB|runcorn": [53.34, -2.73], "GB|rugby": [52.37, -1.26], "GB|royal tunbridge wells": [51.13, 0.26], "GB|rotherham": [53.43, -1.36], "GB|romford": [51.58, 0.19], "GB|rochdale": [53.62, -2.16], "GB|rhondda": [51.66, -3.45], "GB|reigate": [51.24, -0.21], "GB|redhill": [51.24, -0.17], "GB|redditch": [52.31, -1.95], "GB|reading": [51.46, -0.97], "GB|purley": [51.34, -0.11], "GB|preston": [53.76, -2.7], "GB|portsmouth": [50.8, -1.09], "GB|poole": [50.71, -1.98], "GB|plymouth": [50.37, -4.14], "GB|peterborough": [52.57, -0.25], "GB|paisley": [55.83, -4.43], "GB|oxford": [51.75, -1.26], "GB|oldham": [53.54, -2.12], "GB|nuneaton": [52.52, -1.47], "GB|nottingham": [52.95, -1.15], "GB|norwich": [52.63, 1.3], "GB|northampton": [52.25, -0.88], "GB|newtownabbey": [54.66, -5.91], "GB|newport": [51.59, -3], "GB|newcastle upon tyne": [54.97, -1.61], "GB|newcastle under lyme": [53, -2.23], "GB|morley": [53.74, -1.6], "GB|morecambe": [54.07, -2.86], "GB|milton keynes": [52.04, -0.76], "GB|middlesbrough": [54.58, -1.23], "GB|margate": [51.38, 1.39], "GB|mansfield": [53.13, -1.2], "GB|manchester": [53.48, -2.24], "GB|maidstone": [51.27, 0.52], "GB|maidenhead": [51.52, -0.72], "GB|macclesfield": [53.26, -2.13], "GB|luton": [51.88, -0.42], "GB|lowestoft": [52.48, 1.75], "GB|loughborough": [52.77, -1.2], "GB|londonderry county borough": [55, -7.31], "GB|derry": [55, -7.31], "GB|london": [51.51, -0.13], "GB|livingston": [55.9, -3.52], "GB|liverpool": [53.41, -2.98], "GB|littlehampton": [50.81, -0.54], "GB|lisburn": [54.52, -6.04], "GB|lincoln": [53.23, -0.54], "GB|leicester": [52.64, -1.13], "GB|leeds": [53.8, -1.55], "GB|royal leamington spa": [52.29, -1.52], "GB|kingswood": [51.45, -2.51], "GB|kingston upon hull": [53.74, -0.34], "GB|kidderminster": [52.39, -2.25], "GB|kettering": [52.4, -0.73], "GB|keighley": [53.87, -1.91], "GB|islington": [51.54, -0.1], "GB|ipswich": [52.06, 1.16], "GB|huyton": [53.41, -2.84], "GB|huddersfield": [53.65, -1.78], "GB|hove": [50.83, -0.17], "GB|hounslow": [51.47, -0.36], "GB|horsham": [51.06, -0.33], "GB|high wycombe": [51.63, -0.75], "GB|hereford": [52.06, -2.71], "GB|hemel hempstead": [51.75, -0.45], "GB|hayes": [51.52, -0.42], "GB|hastings": [50.86, 0.57], "GB|hartlepool": [54.69, -1.21], "GB|harrogate": [53.99, -1.54], "GB|harlow": [51.78, 0.11], "GB|hamilton": [55.77, -4.03], "GB|halifax": [53.72, -1.85], "GB|halesowen": [52.45, -2.05], "GB|guildford": [51.24, -0.57], "GB|grimsby": [53.57, -0.08], "GB|great yarmouth": [52.61, 1.73], "GB|grays": [51.48, 0.33], "GB|gravesend": [51.44, 0.37], "GB|gosport": [50.8, -1.13], "GB|gloucester": [51.87, -2.24], "GB|glasgow": [55.87, -4.26], "GB|gillingham": [51.39, 0.55], "GB|gateshead": [54.96, -1.6], "GB|fylde": [53.83, -2.92], "GB|folkestone": [51.08, 1.17], "GB|farnborough": [51.29, -0.76], "GB|fareham": [50.85, -1.18], "GB|exeter": [50.72, -3.53], "GB|esher": [51.37, -0.37], "GB|enfield town": [51.65, -0.08], "GB|ellesmere port": [53.28, -2.9], "GB|edinburgh": [55.95, -3.2], "GB|eastleigh": [50.97, -1.35], "GB|east kilbride": [55.76, -4.18], "GB|eastbourne": [50.77, 0.28], "GB|dunstable": [51.89, -0.52], "GB|dunfermline": [56.07, -3.46], "GB|dundee": [56.47, -2.97], "GB|dudley": [52.5, -2.08], "GB|doncaster": [53.52, -1.13], "GB|dewsbury": [53.69, -1.63], "GB|derby": [52.92, -1.48], "GB|dartford": [51.45, 0.21], "GB|darlington": [54.52, -1.55], "GB|dagenham": [51.55, 0.17], "GB|cumbernauld": [55.95, -3.99], "GB|croydon": [51.38, -0.1], "GB|crewe": [53.1, -2.44], "GB|crawley": [51.11, -0.18], "GB|coventry": [52.41, -1.51], "GB|corby": [52.5, -0.69], "GB|colchester": [51.89, 0.9], "GB|clacton on sea": [51.79, 1.16], "GB|chesterfield": [53.25, -1.42], "GB|chester": [53.19, -2.89], "GB|cheshunt": [51.7, -0.03], "GB|cheltenham": [51.9, -2.08], "GB|chelsea": [51.49, -0.17], "GB|chelmsford": [51.74, 0.47], "GB|chatham": [51.38, 0.53], "GB|castlereagh": [54.57, -5.88], "GB|castleford": [53.73, -1.36], "GB|carlisle": [54.9, -2.94], "GB|cardiff": [51.48, -3.18], "GB|canterbury": [51.28, 1.08], "GB|cannock": [52.69, -2.03], "GB|cambridge": [52.2, 0.12], "GB|bury": [53.6, -2.3], "GB|burton upon trent": [52.81, -1.64], "GB|burnley": [53.8, -2.23], "GB|buckley": [53.17, -3.08], "GB|bristol": [51.46, -2.6], "GB|brighton": [50.83, -0.14], "GB|bridgend": [51.51, -3.58], "GB|brentwood": [51.62, 0.31], "GB|brent": [51.55, -0.3], "GB|braintree": [51.88, 0.55], "GB|bradford": [53.79, -1.75], "GB|bracknell": [51.41, -0.75], "GB|bournemouth": [50.72, -1.88], "GB|bootle": [53.47, -3.02], "GB|bolton": [53.58, -2.43], "GB|bognor regis": [50.78, -0.68], "GB|bletchley": [51.99, -0.73], "GB|blackpool": [53.82, -3.05], "GB|blackburn": [53.75, -2.48], "GB|birmingham": [52.48, -1.9], "GB|birkenhead": [53.39, -3.01], "GB|bexley": [51.44, 0.15], "GB|belfast": [54.6, -5.93], "GB|bedford": [52.13, -0.47], "GB|beckenham": [51.41, -0.03], "GB|batley": [53.7, -1.63], "GB|bath": [51.38, -2.36], "GB|basingstoke": [51.26, -1.09], "GB|basildon": [51.57, 0.46], "GB|barry": [51.4, -3.28], "GB|barnsley": [53.55, -1.48], "GB|barking": [51.53, 0.08], "GB|bangor": [54.65, -5.67], "GB|aylesbury": [51.82, -0.81], "GB|ashford": [51.15, 0.87], "GB|aldershot": [51.25, -0.76], "GB|acton": [51.51, -0.28], "GB|aberdeen": [57.14, -2.1], "GB|crosby": [53.48, -3.03], "GB|tonypandy": [51.62, -3.46], "GB|telford": [52.68, -2.45], "GB|craigavon": [54.45, -6.39], "GB|battersea": [51.47, -0.16], "GB|south croydon": [51.36, -0.09], "GB|becontree": [51.55, 0.13], "GB|brixton": [51.47, -0.11], "GB|canary wharf": [51.51, -0.02], "GB|mendip": [51.24, -2.63], "GB|peckham": [51.47, -0.07], "GB|rossendale": [53.68, -2.28], "GB|high peak": [53.37, -1.85], "GB|archway": [51.57, -0.13], "GE|zugdidi": [42.51, 41.87], "GE|tbilisi": [41.69, 44.83], "GE|sokhumi": [43.01, 40.99], "GE|rustavi": [41.56, 44.98], "GE|kutaisi": [42.27, 42.69], "GE|batumi": [41.64, 41.63], "GF|cayenne": [4.93, -52.33], "GH|wa": [10.06, -2.5], "GH|teshi old town": [5.58, -0.11], "GH|tema": [5.67, -0.02], "GH|techiman": [7.59, -1.94], "GH|tamale": [9.4, -0.84], "GH|takoradi": [4.9, -1.76], "GH|tafo": [6.73, -1.61], "GH|swedru": [5.54, -0.7], "GH|sunyani": [7.34, -2.33], "GH|sekondi takoradi": [4.93, -1.76], "GH|akim oda": [5.93, -0.99], "GH|obuase": [6.2, -1.67], "GH|nungua": [5.6, -0.08], "GH|medina estates": [5.67, -0.16], "GH|kumasi": [6.69, -1.62], "GH|koforidua": [6.09, -0.26], "GH|japekrom": [7.58, -2.79], "GH|hohoe": [7.15, 0.47], "GH|ho": [6.6, 0.47], "GH|ejura": [7.39, -1.36], "GH|cape coast": [5.11, -1.25], "GH|bolgatanga": [10.79, -0.85], "GH|berekum": [7.45, -2.58], "GH|bawku": [11.06, -0.24], "GH|aflao": [6.12, 1.19], "GH|atsiaman": [5.7, -0.33], "GH|accra": [5.56, -0.2], "GM|serekunda": [13.44, -16.68], "GM|brikama": [13.27, -16.65], "GN|nzerekore": [7.76, -8.82], "GN|labe": [11.32, -12.28], "GN|kindia": [10.06, -12.87], "GN|kankan": [10.39, -9.31], "GN|gueckedou": [8.57, -10.13], "GN|coyah": [9.71, -13.38], "GN|conakry": [9.54, -13.68], "GN|camayenne": [9.54, -13.69], "GP|les abymes": [16.27, -61.51], "GQ|malabo": [3.76, 8.78], "GQ|bata": [1.86, 9.77], "GR|volos": [39.36, 22.94], "GR|vyronas": [37.96, 23.75], "GR|trikala": [39.55, 21.77], "GR|piraeus": [37.94, 23.65], "GR|petroupolis": [38.04, 23.68], "GR|peristeri": [38.02, 23.69], "GR|patra": [38.24, 21.73], "GR|palaio faliro": [37.93, 23.7], "GR|nikaia": [37.97, 23.65], "GR|nea smyrni": [37.95, 23.71], "GR|ilion": [38.03, 23.7], "GR|nea ionia": [38.04, 23.76], "GR|larisa": [39.64, 22.42], "GR|lamia": [38.9, 22.43], "GR|chania": [35.51, 24.03], "GR|chalkida": [38.46, 23.6], "GR|khalandrion": [38.02, 23.8], "GR|keratsini": [37.96, 23.62], "GR|kallithea": [37.95, 23.7], "GR|kalamata": [37.04, 22.11], "GR|irakleion": [35.33, 25.14], "GR|ioannina": [39.66, 20.85], "GR|glyfada": [37.86, 23.76], "GR|galatsi": [38.02, 23.75], "GR|agios dimitrios": [37.93, 23.73], "GR|agia paraskevi": [38.02, 23.83], "GR|athens": [37.98, 23.73], "GR|marousi": [38.05, 23.8], "GR|acharnes": [38.08, 23.73], "GR|aigaleo": [37.98, 23.68], "GR|rodos": [36.44, 28.22], "GR|thessaloniki": [40.64, 22.93], "GR|serres": [41.08, 23.55], "GR|kavala": [40.94, 24.41], "GR|katerini": [40.27, 22.51], "GR|kalamaria": [40.58, 22.95], "GR|alexandroupoli": [40.85, 25.88], "GR|ilioupoli": [37.93, 23.77], "GR|korydallos": [37.98, 23.65], "GR|zografos": [37.98, 23.77], "GT|villa nueva": [14.53, -90.59], "GT|villa canales": [14.48, -90.53], "GT|totonicapan": [14.91, -91.36], "GT|santa lucia cotzumalguapa": [14.34, -91.02], "GT|santa catarina pinula": [14.57, -90.5], "GT|san juan sacatepequez": [14.72, -90.64], "GT|san francisco el alto": [14.94, -91.44], "GT|quetzaltenango": [14.83, -91.52], "GT|puerto barrios": [15.73, -88.59], "GT|petapa": [14.5, -90.56], "GT|mixco": [14.63, -90.61], "GT|huehuetenango": [15.32, -91.47], "GT|escuintla": [14.3, -90.79], "GT|coban": [15.47, -90.37], "GT|guatemala city": [14.64, -90.51], "GT|chinautla": [14.7, -90.5], "GT|chimaltenango": [14.66, -90.82], "GT|chichicastenango": [14.94, -91.11], "GT|amatitlan": [14.48, -90.63], "GW|bissau": [11.86, -15.6], "GY|georgetown": [6.8, -58.16], "HK|tsuen wan": [22.37, 114.11], "HK|yuen long kau hui": [22.45, 114.03], "HK|kowloon": [22.32, 114.18], "HK|hong kong": [22.28, 114.17], "HN|tegucigalpa": [14.08, -87.21], "HN|san pedro sula": [15.5, -88.02], "HN|la ceiba": [15.76, -86.78], "HN|el progreso": [15.4, -87.8], "HN|comayagua": [14.45, -87.64], "HN|ciudad choluteca": [13.3, -87.19], "HN|choloma": [15.61, -87.95], "HR|zagreb": [45.81, 15.98], "HR|zadar": [44.12, 15.23], "HR|split": [43.51, 16.44], "HR|slavonski brod": [45.16, 18.02], "HR|sesvete": [45.83, 16.12], "HR|rijeka": [45.33, 14.44], "HR|pula": [44.87, 13.85], "HR|osijek": [45.55, 18.69], "HT|thomazeau": [18.65, -72.09], "HT|saint marc": [19.11, -72.69], "HT|port de paix": [19.94, -72.83], "HT|port au prince": [18.54, -72.34], "HT|tigwav": [18.43, -72.87], "HT|petionville": [18.51, -72.29], "HT|miragoane": [18.45, -73.09], "HT|leogane": [18.51, -72.63], "HT|jeremie": [18.65, -74.12], "HT|jacmel": [18.23, -72.54], "HT|gonaives": [19.45, -72.69], "HT|delmas 73": [18.54, -72.3], "HT|croix des bouquets": [18.58, -72.23], "HT|les cayes": [18.19, -73.75], "HT|carrefour": [18.54, -72.4], "HT|okap": [19.76, -72.2], "HU|szolnok": [47.18, 20.2], "HU|szeged": [46.25, 20.15], "HU|nyiregyhaza": [47.96, 21.72], "HU|miskolc": [48.1, 20.78], "HU|eger": [47.9, 20.37], "HU|debrecen": [47.53, 21.62], "HU|bekescsaba": [46.68, 21.1], "HU|zuglo": [47.52, 19.11], "HU|zalaegerszeg": [46.84, 16.84], "HU|veszprem": [47.09, 17.91], "HU|tatabanya": [47.58, 18.39], "HU|szombathely": [47.23, 16.62], "HU|szekesfehervar": [47.19, 18.41], "HU|sopron": [47.69, 16.59], "HU|pecs": [46.07, 18.23], "HU|paradsasvar": [47.91, 19.98], "HU|nagykanizsa": [46.45, 16.99], "HU|kobanya": [47.48, 19.14], "HU|kispest": [47.45, 19.14], "HU|kecskemet": [46.91, 19.69], "HU|kaposvar": [46.37, 17.8], "HU|gyor": [47.68, 17.64], "HU|erzsebetvaros": [47.5, 19.07], "HU|erd": [47.39, 18.91], "HU|dunaujvaros": [46.96, 18.94], "HU|budapest": [47.5, 19.04], "HU|budapest xii kerulet": [47.49, 19.01], "HU|budapest xi kerulet": [47.48, 19.04], "HU|budapest viii kerulet": [47.49, 19.07], "HU|budapest xiii kerulet": [47.53, 19.08], "HU|budapest iv kerulet": [47.56, 19.09], "HU|budapest xv kerulet": [47.56, 19.12], "HU|budapest xvi kerulet": [47.51, 19.17], "HU|budapest xix kerulet": [47.45, 19.15], "HU|budapest xviii kerulet": [47.44, 19.18], "HU|budapest xxii kerulet": [47.43, 19.04], "HU|budapest xxi kerulet": [47.43, 19.07], "HU|budapest xx kerulet": [47.44, 19.1], "HU|budapest xvii kerulet": [47.48, 19.25], "HU|budapest iii kerulet": [47.54, 19.05], "HU|budapest ii kerulet": [47.52, 19.02], "HU|jozsefvaros": [47.49, 19.07], "ID|tebingtinggi": [3.33, 99.16], "ID|tanjungbalai": [2.97, 99.8], "ID|sunggal": [3.58, 98.62], "ID|sibolga": [1.74, 98.78], "ID|rantauprapat": [2.1, 99.83], "ID|percut": [3.63, 98.86], "ID|perbaungan": [3.57, 98.96], "ID|pematangsiantar": [2.96, 99.07], "ID|padangsidempuan": [1.38, 99.27], "ID|medan": [3.58, 98.67], "ID|lhokseumawe": [5.18, 97.15], "ID|langsa": [4.47, 97.97], "ID|kisaran": [2.98, 99.62], "ID|kabanjahe": [3.1, 98.49], "ID|binjai": [3.6, 98.49], "ID|belawan": [3.78, 98.68], "ID|banda aceh": [5.54, 95.33], "ID|yogyakarta": [-7.8, 110.36], "ID|wonosobo": [-7.36, 109.9], "ID|weru": [-6.71, 108.5], "ID|weleri": [-6.97, 110.07], "ID|wedi": [-7.74, 110.58], "ID|watampone": [-4.54, 120.33], "ID|ungaran": [-7.14, 110.41], "ID|makassar": [-5.15, 119.43], "ID|tulungagung": [-8.07, 111.9], "ID|tulangan utara": [-7.47, 112.65], "ID|tuban": [-6.9, 112.06], "ID|ternate": [0.79, 127.38], "ID|terbanggi besar": [-4.88, 105.22], "ID|tegal": [-6.87, 109.14], "ID|tasikmalaya": [-7.33, 108.22], "ID|tarub": [-6.93, 109.17], "ID|tarakan": [3.31, 117.59], "ID|tanjung pinang": [0.92, 104.46], "ID|tanjung pandan": [-2.73, 107.63], "ID|bandar lampung": [-5.43, 105.26], "ID|tanjungagung": [-3.94, 103.8], "ID|tangerang": [-6.18, 106.63], "ID|surakarta": [-7.56, 110.83], "ID|surabaya": [-7.25, 112.75], "ID|sungai penuh": [-2.06, 101.39], "ID|sungailiat": [-1.85, 106.12], "ID|sumenep": [-7.02, 113.87], "ID|sumedang utara": [-6.85, 107.92], "ID|sumedang": [-6.86, 107.92], "ID|sumber": [-6.76, 108.48], "ID|sumbawa besar": [-8.49, 117.42], "ID|sokaraja": [-7.46, 109.29], "ID|sukabumi": [-6.92, 106.93], "ID|sragen": [-7.43, 111.02], "ID|sorong": [-0.88, 131.26], "ID|soreang": [-7.03, 107.52], "ID|sleman": [-7.72, 110.36], "ID|slawi": [-6.98, 109.14], "ID|situbondo": [-7.71, 114.01], "ID|singosari": [-7.89, 112.67], "ID|singkawang": [0.91, 108.98], "ID|sengkang": [-4.13, 120.03], "ID|singaraja": [-8.11, 115.09], "ID|sidoarjo": [-7.45, 112.72], "ID|sewon": [-7.88, 110.36], "ID|serpong": [-6.32, 106.66], "ID|serang": [-6.12, 106.15], "ID|sepatan": [-6.12, 106.58], "ID|semarang": [-6.99, 110.42], "ID|sawangan": [-6.4, 106.77], "ID|sampit": [-2.53, 112.95], "ID|sampang": [-7.19, 113.24], "ID|samarinda": [-0.49, 117.15], "ID|salatiga": [-7.33, 110.49], "ID|rengasdengklok": [-6.16, 107.3], "ID|rangkasbitung": [-6.36, 106.25], "ID|purwokerto": [-7.42, 109.23], "ID|purwodadi": [-7.09, 110.92], "ID|purwakarta": [-6.56, 107.44], "ID|purbalingga": [-7.39, 109.36], "ID|probolinggo": [-7.75, 113.22], "ID|pontianak": [-0.03, 109.33], "ID|ponorogo": [-7.87, 111.46], "ID|polewali": [-3.43, 119.34], "ID|plumbon": [-6.7, 108.47], "ID|prabumulih": [-3.43, 104.23], "ID|pemalang": [-6.89, 109.38], "ID|pekanbaru": [0.52, 101.44], "ID|pekalongan": [-6.89, 109.68], "ID|pecangaan": [-6.7, 110.71], "ID|payakumbuh": [-0.22, 100.63], "ID|pati": [-6.76, 111.04], "ID|pasuruan": [-7.65, 112.91], "ID|paseh": [-7.1, 107.76], "ID|pasarkemis": [-6.17, 106.53], "ID|parung": [-6.42, 106.73], "ID|pariaman": [-0.62, 100.12], "ID|parepare": [-4.01, 119.63], "ID|pare": [-7.77, 112.2], "ID|pangkalpinang": [-2.13, 106.11], "ID|pandeglang": [-6.31, 106.11], "ID|pandak": [-7.91, 110.29], "ID|pamulang": [-6.34, 106.74], "ID|pamekasan": [-7.16, 113.47], "ID|pamanukan": [-6.28, 107.81], "ID|palu": [-0.91, 119.87], "ID|palopo": [-2.99, 120.2], "ID|palimanan": [-6.71, 108.42], "ID|palembang": [-2.92, 104.75], "ID|palangkaraya": [-2.21, 113.92], "ID|pagar alam": [-4.03, 103.25], "ID|padang": [-0.95, 100.35], "ID|nganjuk": [-7.61, 111.9], "ID|muncar": [-8.43, 114.33], "ID|mojokerto": [-7.47, 112.43], "ID|metro": [-5.11, 105.31], "ID|mertoyudan": [-7.52, 110.23], "ID|melati": [-7.73, 110.37], "ID|mataram": [-8.58, 116.12], "ID|martapura": [-3.41, 114.86], "ID|margahayukencana": [-6.97, 107.57], "ID|manokwari": [-0.86, 134.06], "ID|mendaha": [-1.02, 103.59], "ID|manado": [1.48, 124.85], "ID|malang": [-7.98, 112.63], "ID|majalengka": [-6.84, 108.23], "ID|magelang": [-7.47, 110.22], "ID|madiun": [-7.63, 111.52], "ID|lumajang": [-8.13, 113.22], "ID|lubuklinggau": [-3.29, 102.86], "ID|loa janan": [-0.58, 117.1], "ID|lembang": [-6.81, 107.62], "ID|lawang": [-7.84, 112.69], "ID|lamongan": [-7.12, 112.42], "ID|lahat": [-3.79, 103.54], "ID|labuan bajo": [-8.5, 119.89], "ID|kuningan": [-6.98, 108.48], "ID|kudus": [-6.8, 110.84], "ID|kresek": [-6.13, 106.38], "ID|klaten": [-7.71, 110.61], "ID|klangenan": [-6.71, 108.44], "ID|kertosono": [-7.58, 112.1], "ID|kepanjen": [-8.13, 112.57], "ID|kendari": [-3.98, 122.52], "ID|kedungwuni": [-6.97, 109.65], "ID|kedungwaru": [-8.07, 111.92], "ID|kediri": [-7.82, 112.02], "ID|kebomas": [-7.17, 112.63], "ID|kawalu": [-7.38, 108.21], "ID|karangsembung": [-6.85, 108.64], "ID|karanganom": [-7.65, 110.63], "ID|jombang": [-7.55, 112.23], "ID|jember": [-8.17, 113.7], "ID|jatiwangi": [-6.73, 108.26], "ID|jatiroto": [-7.88, 111.12], "ID|jatibarang": [-6.47, 108.32], "ID|jambi city": [-1.6, 103.62], "ID|jakarta": [-6.21, 106.85], "ID|indramayu": [-6.33, 108.32], "ID|grogol": [-7.6, 110.82], "ID|gresik": [-7.15, 112.66], "ID|gorontalo": [0.54, 123.06], "ID|godean": [-7.77, 110.29], "ID|genteng": [-8.37, 114.15], "ID|gedangan": [-7.39, 112.73], "ID|galesong": [-5.32, 119.37], "ID|ende": [-8.84, 121.66], "ID|dumai": [1.67, 101.44], "ID|dukuhturi": [-6.9, 109.08], "ID|depok": [-6.4, 106.82], "ID|denpasar": [-8.65, 115.22], "ID|curug": [-6.27, 106.56], "ID|comal": [-6.91, 109.53], "ID|citeureup": [-6.49, 106.88], "ID|cirebon": [-6.71, 108.56], "ID|ciputat": [-6.24, 106.7], "ID|cimahi": [-6.87, 107.54], "ID|cileunyi": [-6.94, 107.75], "ID|cileungsir": [-6.39, 106.96], "ID|cikarang": [-6.26, 107.15], "ID|cikampek": [-6.42, 107.46], "ID|cicurug": [-6.78, 106.78], "ID|cibinong": [-6.48, 106.85], "ID|ciamis": [-7.33, 108.35], "ID|cepu": [-7.15, 111.59], "ID|caringin": [-6.71, 106.82], "ID|ciampea": [-6.55, 106.7], "ID|bukittinggi": [-0.31, 100.37], "ID|boyolali": [-7.53, 110.6], "ID|bontang": [0.13, 117.49], "ID|bondowoso": [-7.91, 113.82], "ID|bojonegoro": [-7.15, 111.88], "ID|bogor": [-6.59, 106.79], "ID|blora": [-6.97, 111.42], "ID|blitar": [-8.1, 112.17], "ID|bima": [-8.46, 118.73], "ID|besuki": [-7.73, 113.7], "ID|bengkulu": [-3.8, 102.27], "ID|bekasi": [-6.23, 106.99], "ID|baturaja": [-4.13, 104.17], "ID|batu": [-7.87, 112.53], "ID|batang": [-6.48, 110.71], "ID|barabai": [-2.58, 115.38], "ID|banyuwangi": [-8.23, 114.36], "ID|bantul": [-7.89, 110.33], "ID|banjarmasin": [-3.32, 114.59], "ID|banjaran": [-7.05, 107.59], "ID|banjar": [-8.19, 114.97], "ID|bangkalan": [-7.05, 112.74], "ID|bangil": [-7.6, 112.82], "ID|bandung": [-6.92, 107.61], "ID|balikpapan": [-1.27, 116.83], "ID|balaipungut": [1.06, 101.29], "ID|baki": [-7.61, 110.78], "ID|baekrajan": [-6.77, 110.85], "ID|astanajapura": [-6.8, 108.63], "ID|arjawinangun": [-6.65, 108.41], "ID|amuntai": [-2.42, 115.25], "ID|ambon": [-3.7, 128.18], "ID|ambarawa": [-7.26, 110.4], "ID|adiwerna": [-6.94, 109.13], "ID|padalarang": [-6.84, 107.47], "ID|ciranjang hilir": [-6.82, 107.26], "ID|cikupa": [-6.24, 106.51], "ID|teluknaga": [-6.1, 106.64], "ID|gamping lor": [-7.8, 110.33], "ID|kasihan": [-7.83, 110.33], "ID|kartasura": [-7.55, 110.74], "ID|kupang": [-10.17, 123.61], "ID|jayapura": [-2.53, 140.72], "ID|abepura": [-2.6, 140.63], "ID|batam": [1.15, 104.02], "ID|city of balikpapan": [-1.24, 116.89], "ID|south tangerang": [-6.29, 106.72], "IE|tallaght": [53.29, -6.37], "IE|luimneach": [52.66, -8.62], "IE|gaillimh": [53.27, -9.05], "IE|dublin": [53.33, -6.25], "IE|cork": [51.9, -8.47], "IL|jerusalem": [31.77, 35.22], "IL|modi in makkabbim re ut": [31.89, 35.02], "IL|jaffa": [32.05, 34.75], "IL|tel aviv": [32.08, 34.78], "IL|rishon leziyyon": [31.97, 34.79], "IL|rehovot": [31.89, 34.81], "IL|ramla": [31.93, 34.87], "IL|ramat gan": [32.08, 34.81], "IL|ra anana": [32.18, 34.87], "IL|petah tiqwa": [32.09, 34.89], "IL|netanya": [32.33, 34.86], "IL|nazareth": [32.7, 35.3], "IL|nahariyya": [33.01, 35.1], "IL|lod": [31.95, 34.89], "IL|kfar saba": [32.17, 34.91], "IL|holon": [32.01, 34.78], "IL|herzliya": [32.17, 34.83], "IL|haifa": [32.82, 34.99], "IL|hadera": [32.44, 34.9], "IL|bet shemesh": [31.73, 34.99], "IL|bnei brak": [32.08, 34.83], "IL|beersheba": [31.25, 34.79], "IL|bat yam": [32.02, 34.75], "IL|ashkelon": [31.67, 34.57], "IL|ashdod": [31.79, 34.65], "IL|west jerusalem": [31.78, 35.22], "IL|modiin ilit": [31.93, 35.04], "IN|yelahanka": [13.1, 77.6], "IN|yavatmal": [20.39, 78.13], "IN|yamunanagar": [30.13, 77.28], "IN|yadgir": [16.77, 77.14], "IN|wokha": [26.1, 94.26], "IN|washim": [20.11, 77.13], "IN|wardha": [20.74, 78.6], "IN|warangal": [18, 79.58], "IN|wanparti": [16.37, 78.07], "IN|wani": [20.06, 78.95], "IN|vrindavan": [27.58, 77.7], "IN|vriddhachalam": [11.52, 79.32], "IN|vizianagaram": [18.12, 83.41], "IN|visnagar": [23.7, 72.55], "IN|visakhapatnam": [17.68, 83.2], "IN|virudunagar": [9.59, 77.96], "IN|virar": [19.46, 72.81], "IN|vinukonda": [16.05, 79.74], "IN|villupuram": [11.94, 79.49], "IN|vijayawada": [16.51, 80.65], "IN|vidisha": [23.53, 77.81], "IN|veraval": [20.91, 70.37], "IN|vellore": [12.92, 79.13], "IN|vejalpur": [22.69, 73.56], "IN|vasco da gama": [15.4, 73.82], "IN|varanasi": [25.32, 83.01], "IN|vaniyambadi": [12.68, 78.62], "IN|valsad": [20.61, 72.93], "IN|valparai": [10.33, 76.95], "IN|vadodara": [22.3, 73.21], "IN|upleta": [21.74, 70.28], "IN|uppal kalan": [17.41, 78.56], "IN|unnao": [26.55, 80.49], "IN|unjha": [23.8, 72.39], "IN|una": [20.82, 71.04], "IN|umred": [20.85, 79.32], "IN|ullal": [12.81, 74.86], "IN|ulhasnagar": [19.22, 73.15], "IN|ujjain": [23.18, 75.78], "IN|ujhani": [28, 79.01], "IN|udumalaippettai": [10.59, 77.25], "IN|udupi": [13.33, 74.75], "IN|udhampur": [32.92, 75.14], "IN|udgir": [18.39, 77.12], "IN|udaipur": [24.59, 73.71], "IN|ooty": [11.41, 76.7], "IN|tura": [25.51, 90.2], "IN|tuni": [17.36, 82.55], "IN|tundla": [27.21, 78.24], "IN|tumkur": [13.34, 77.1], "IN|thiruvananthapuram": [8.49, 76.95], "IN|thrissur": [10.52, 76.22], "IN|tonk": [26.17, 75.79], "IN|tohana": [29.71, 75.9], "IN|titagarh": [22.74, 88.37], "IN|tiruvottiyur": [13.16, 80.3], "IN|tiruvannamalai": [12.23, 79.07], "IN|tiruvalla": [9.38, 76.57], "IN|tiruttangal": [9.48, 77.83], "IN|tirur": [10.91, 75.92], "IN|tiruppur": [11.12, 77.35], "IN|tirupati": [13.64, 79.42], "IN|tirunelveli": [8.73, 77.68], "IN|tiruchengode": [11.38, 77.89], "IN|tiruchirappalli": [10.82, 78.7], "IN|tiptur": [13.26, 76.48], "IN|tinsukia": [27.49, 95.36], "IN|tindivanam": [12.23, 79.66], "IN|tilhar": [27.96, 79.74], "IN|tikamgarh": [24.74, 78.83], "IN|thiruvarur": [10.77, 79.64], "IN|tanjore": [10.79, 79.14], "IN|thanesar": [29.97, 76.83], "IN|thane": [19.2, 72.96], "IN|tezpur": [26.63, 92.8], "IN|thenkasi": [8.96, 77.32], "IN|teni": [10.01, 77.48], "IN|tellicherry": [11.75, 75.49], "IN|tarn taran": [31.45, 74.93], "IN|tanuku": [16.75, 81.68], "IN|tandur": [17.25, 77.58], "IN|tanda": [26.55, 82.66], "IN|tambaram": [12.92, 80.13], "IN|talipparamba": [12.04, 75.36], "IN|tadpatri": [14.91, 78.01], "IN|tadepallegudem": [16.81, 81.53], "IN|suriapet": [17.14, 79.62], "IN|surendranagar": [22.73, 71.65], "IN|suratgarh": [29.32, 73.9], "IN|surat": [21.2, 72.83], "IN|supaul": [26.12, 86.6], "IN|sunam": [30.13, 75.8], "IN|sultanpur": [26.26, 82.07], "IN|sujangarh": [27.7, 74.47], "IN|srivilliputhur": [9.51, 77.63], "IN|srinagar": [34.09, 74.81], "IN|srikakulam": [18.3, 83.9], "IN|sopur": [34.29, 74.47], "IN|sonipat": [28.99, 77.02], "IN|siwan": [26.22, 84.36], "IN|sivakasi": [9.45, 77.8], "IN|siuri": [23.91, 87.53], "IN|sitapur": [27.56, 80.68], "IN|sitamarhi": [26.59, 85.49], "IN|sirsilla": [18.39, 78.81], "IN|sirsi": [14.62, 74.84], "IN|sirsa": [29.53, 75.03], "IN|sirhind": [30.64, 76.38], "IN|sira": [13.74, 76.9], "IN|sindhnur": [15.77, 76.76], "IN|shimla": [31.1, 77.17], "IN|sillod": [20.3, 75.65], "IN|silchar": [24.83, 92.8], "IN|sikar": [27.61, 75.14], "IN|sikandarabad": [28.45, 77.7], "IN|sihor": [21.71, 71.96], "IN|sidhi": [24.4, 81.88], "IN|siddipet": [18.1, 78.85], "IN|siddhapur": [23.92, 72.37], "IN|sibsagar": [26.98, 94.64], "IN|shyamnagar": [22.83, 88.37], "IN|shrirampur": [22.75, 88.34], "IN|solapur": [17.67, 75.91], "IN|shivpuri": [25.42, 77.66], "IN|shirpur": [21.35, 74.88], "IN|shimoga": [13.93, 75.57], "IN|shillong": [25.57, 91.88], "IN|siliguri": [26.71, 88.43], "IN|shikohabad": [27.11, 78.59], "IN|sherkot": [29.33, 78.57], "IN|sheopur": [25.66, 76.7], "IN|shegaon": [20.79, 76.7], "IN|shantipur": [23.25, 88.43], "IN|shamli": [29.45, 77.31], "IN|shajapur": [23.43, 76.28], "IN|shahjanpur": [27.88, 79.91], "IN|shahdol": [23.29, 81.36], "IN|shahada": [21.55, 74.47], "IN|shahabad": [27.64, 79.94], "IN|seoni": [22.09, 79.55], "IN|sendhwa": [21.69, 75.1], "IN|sehore": [23.2, 77.08], "IN|secunderabad": [17.5, 78.54], "IN|sawai madhopur": [26.02, 76.34], "IN|sattenapalle": [16.39, 80.15], "IN|satna": [24.58, 80.83], "IN|satara": [17.69, 73.99], "IN|sardarshahr": [28.44, 74.49], "IN|sangrur": [30.25, 75.84], "IN|sangli": [16.85, 74.56], "IN|sangareddi": [17.62, 78.09], "IN|sangamner": [19.57, 74.21], "IN|sandila": [27.07, 80.51], "IN|sambhal": [28.58, 78.57], "IN|sambalpur": [21.47, 83.98], "IN|samastipur": [25.86, 85.78], "IN|samalkot": [17.06, 82.18], "IN|salur": [18.52, 83.21], "IN|salem": [11.65, 78.16], "IN|sahibganj": [25.24, 87.63], "IN|sahaswan": [28.07, 78.75], "IN|saharsa": [25.87, 86.6], "IN|saharanpur": [29.97, 77.55], "IN|saugor": [23.84, 78.74], "IN|sagar": [14.16, 75.03], "IN|ropar": [30.97, 76.53], "IN|roorkee": [29.87, 77.89], "IN|rohtak": [28.89, 76.59], "IN|roha": [18.44, 73.12], "IN|robertsonpet": [12.96, 78.28], "IN|rishra": [22.72, 88.35], "IN|rishikesh": [30.11, 78.29], "IN|rewari": [28.2, 76.62], "IN|rewa": [24.53, 81.29], "IN|renukut": [24.22, 83.04], "IN|rayadrug": [14.7, 76.85], "IN|rayachoti": [14.06, 78.75], "IN|raurkela": [22.22, 84.86], "IN|ratnagiri": [16.99, 73.31], "IN|ratlam": [23.33, 75.04], "IN|rath": [25.59, 79.57], "IN|ratangarh": [28.08, 74.62], "IN|raniganj": [23.62, 87.13], "IN|ranibennur": [14.62, 75.63], "IN|ranchi": [23.34, 85.31], "IN|ranaghat": [23.18, 88.57], "IN|rampur hat": [24.18, 87.78], "IN|rampur": [28.81, 79.03], "IN|ramnagar": [29.39, 79.13], "IN|ramgundam": [18.8, 79.45], "IN|ramgarh": [23.63, 85.52], "IN|ramanathapuram": [9.37, 78.83], "IN|closepet": [12.72, 77.28], "IN|rajsamand": [25.07, 73.88], "IN|rajpura": [30.48, 76.59], "IN|raj nandgaon": [21.1, 81.03], "IN|rajkot": [22.29, 70.79], "IN|rajapalaiyam": [9.45, 77.55], "IN|rajahmundry": [17.01, 81.78], "IN|raipur": [21.23, 81.63], "IN|raigarh": [21.9, 83.4], "IN|raiganj": [25.61, 88.12], "IN|raichur": [16.21, 77.36], "IN|raghogarh": [24.44, 77.2], "IN|raebareli": [26.23, 81.23], "IN|rabkavi": [16.48, 75.11], "IN|kollam": [8.88, 76.58], "IN|puttur": [12.76, 75.2], "IN|pusad": [19.91, 77.58], "IN|puruliya": [23.33, 86.36], "IN|purnia": [25.78, 87.47], "IN|puri": [19.8, 85.82], "IN|pune": [18.52, 73.86], "IN|punasa": [22.24, 76.39], "IN|puliyangudi": [9.17, 77.4], "IN|pudukkottai": [10.38, 78.82], "IN|proddatur": [14.75, 78.55], "IN|port blair": [11.67, 92.75], "IN|porbandar": [21.64, 69.61], "IN|ponnuru": [16.07, 80.55], "IN|ponnani": [10.77, 75.93], "IN|puducherry": [11.93, 79.83], "IN|pollachi": [10.66, 77.01], "IN|pithapuram": [17.12, 82.25], "IN|pimpri": [18.62, 73.81], "IN|pilkhua": [28.71, 77.66], "IN|pilibhit": [28.63, 79.8], "IN|phaltan": [17.99, 74.43], "IN|phagwara": [31.22, 75.77], "IN|petlad": [22.48, 72.8], "IN|payyannur": [12.09, 75.2], "IN|pattukkottai": [10.42, 79.32], "IN|patna": [25.59, 85.14], "IN|patiala": [30.34, 76.39], "IN|pathankot": [32.27, 75.65], "IN|patan": [23.85, 72.13], "IN|parvatipuram": [18.78, 83.43], "IN|parli vaijnath": [18.85, 76.53], "IN|parbhani": [19.27, 76.77], "IN|paramagudi": [9.55, 78.59], "IN|paradip garh": [20.32, 86.61], "IN|panvel": [18.99, 73.11], "IN|panruti": [11.78, 79.55], "IN|panipat": [29.39, 76.97], "IN|panihati": [22.69, 88.37], "IN|pandharpur": [17.68, 75.33], "IN|panaji": [15.5, 73.83], "IN|palwal": [28.14, 77.33], "IN|paloncha": [17.6, 80.71], "IN|palani": [10.45, 77.52], "IN|pallavaram": [12.97, 80.15], "IN|palitana": [21.53, 71.82], "IN|pali": [25.77, 73.32], "IN|palghat": [10.77, 76.65], "IN|palghar": [19.7, 72.77], "IN|palasa": [18.77, 84.41], "IN|palanpur": [24.17, 72.44], "IN|palakollu": [16.52, 81.73], "IN|ottappalam": [10.77, 76.38], "IN|osmanabad": [18.18, 76.04], "IN|orai": [25.99, 79.45], "IN|ongole": [15.5, 80.04], "IN|obra": [24.42, 82.99], "IN|nuzvid": [16.79, 80.85], "IN|nowrangapur": [19.23, 82.55], "IN|north lakhimpur": [27.24, 94.1], "IN|nokha": [27.56, 73.47], "IN|nizamabad": [18.67, 78.1], "IN|nirmal": [19.1, 78.34], "IN|nipani": [16.4, 74.38], "IN|nimbahera": [24.62, 74.68], "IN|neyyattinkara": [8.4, 77.09], "IN|new delhi": [28.64, 77.22], "IN|nellore": [14.45, 79.99], "IN|nedumangad": [8.6, 77], "IN|nawalgarh": [27.85, 75.27], "IN|nawada": [24.89, 85.54], "IN|nawabganj": [26.93, 81.2], "IN|navsari": [20.94, 72.92], "IN|navadwip": [23.41, 88.37], "IN|nasirabad": [26.3, 74.73], "IN|nashik": [20, 73.79], "IN|narwana": [29.6, 76.12], "IN|narnaul": [28.04, 76.11], "IN|narela": [28.85, 77.09], "IN|narasaraopet": [16.23, 80.05], "IN|narasapur": [16.43, 81.7], "IN|nanjangud": [12.12, 76.68], "IN|nangloi jat": [28.68, 77.07], "IN|nandyal": [15.48, 78.48], "IN|nandurbar": [21.37, 74.24], "IN|nanded": [19.16, 77.31], "IN|namakkal": [11.22, 78.17], "IN|nalgonda": [17.05, 79.27], "IN|naksalbari": [26.68, 88.22], "IN|najibabad": [29.61, 78.34], "IN|najafgarh": [28.61, 76.98], "IN|naihati": [22.89, 88.42], "IN|nagpur": [21.15, 79.08], "IN|nagina": [29.44, 78.44], "IN|nagercoil": [8.18, 77.43], "IN|nagda": [23.46, 75.42], "IN|nagaur": [27.2, 73.73], "IN|negapatam": [10.76, 79.84], "IN|nadiad": [22.69, 72.86], "IN|nabha": [30.38, 76.15], "IN|mysore": [12.3, 76.64], "IN|muzaffarpur": [26.12, 85.39], "IN|muzaffarnagar": [29.47, 77.7], "IN|murwara": [23.84, 80.39], "IN|muradnagar": [28.78, 77.5], "IN|munnar": [10.09, 77.06], "IN|monghyr": [25.37, 86.47], "IN|muktsar": [30.47, 74.52], "IN|mughal sarai": [25.28, 83.12], "IN|mubarakpur": [26.09, 83.29], "IN|mothihari": [26.65, 84.92], "IN|morena": [26.5, 78], "IN|morbi": [22.82, 70.84], "IN|moradabad": [28.84, 78.78], "IN|mokameh": [25.4, 85.92], "IN|moga": [30.81, 75.17], "IN|modasa": [23.46, 73.3], "IN|mirzapur": [25.14, 82.57], "IN|mirialguda": [16.87, 79.56], "IN|mettur": [11.79, 77.8], "IN|mettupalayam": [11.3, 76.93], "IN|meerut": [28.98, 77.71], "IN|medinipur": [22.42, 87.32], "IN|mayiladuthurai": [11.1, 79.66], "IN|mawana": [29.1, 77.92], "IN|mau": [25.94, 83.56], "IN|mathura": [27.5, 77.67], "IN|masaurhi buzurg": [25.35, 85.03], "IN|mormugao": [15.39, 73.81], "IN|markapur": [15.74, 79.27], "IN|mansa": [29.99, 75.4], "IN|mannargudi": [10.67, 79.45], "IN|mannarakkat": [10.99, 76.46], "IN|manmad": [20.25, 74.44], "IN|manjeri": [11.12, 76.12], "IN|mangrol": [21.12, 70.11], "IN|mangalore": [12.92, 74.86], "IN|mangalagiri": [16.43, 80.57], "IN|mandya": [12.52, 76.9], "IN|mandsaur": [24.07, 75.07], "IN|mancheral": [18.87, 79.43], "IN|malkapur": [20.89, 76.2], "IN|maler kotla": [30.53, 75.88], "IN|malegaon": [20.55, 74.53], "IN|malaut": [30.21, 74.48], "IN|malappuram": [11.04, 76.08], "IN|makrana": [27.04, 74.72], "IN|mainpuri": [27.23, 79.03], "IN|mahoba": [25.29, 79.88], "IN|mahbubnagar": [16.74, 77.99], "IN|mahasamund": [21.11, 82.09], "IN|madurai": [9.92, 78.12], "IN|chennai": [13.09, 80.28], "IN|madhyamgram": [22.69, 88.45], "IN|madhupur": [24.27, 86.64], "IN|madhubani": [26.35, 86.07], "IN|madhipura": [25.92, 86.79], "IN|madgaon": [15.28, 73.96], "IN|madanapalle": [13.55, 78.5], "IN|machilipatnam": [16.19, 81.14], "IN|macherla": [16.48, 79.44], "IN|lunglei": [22.89, 92.74], "IN|ludhiana": [30.91, 75.85], "IN|lucknow": [26.84, 80.92], "IN|luckeesarai": [25.18, 86.09], "IN|loni": [28.75, 77.29], "IN|lonavla": [18.75, 73.41], "IN|lohardaga": [23.43, 84.68], "IN|latur": [18.4, 76.57], "IN|lalitpur": [24.69, 78.42], "IN|lakhimpur": [27.95, 80.78], "IN|laharpur": [27.71, 80.9], "IN|ladnun": [27.65, 74.4], "IN|kurnool": [15.83, 78.04], "IN|kunnamkulam": [10.65, 76.07], "IN|kundla": [21.34, 71.31], "IN|kumbakonam": [10.96, 79.39], "IN|kulti": [23.73, 86.84], "IN|kukatpalli": [17.48, 78.41], "IN|kuchaman": [27.15, 74.86], "IN|krishnanagar": [23.41, 88.49], "IN|krishnagiri": [12.52, 78.21], "IN|kozhikode": [11.25, 75.78], "IN|kovilpatti": [9.17, 77.87], "IN|kottayam": [9.59, 76.52], "IN|kottagudem": [17.55, 80.62], "IN|kota": [25.18, 75.84], "IN|kosi": [27.79, 77.44], "IN|korba": [22.35, 82.7], "IN|koratla": [18.82, 78.71], "IN|koppal": [15.35, 76.15], "IN|kopargaon": [19.88, 74.48], "IN|konnagar": [22.71, 88.34], "IN|konch": [25.99, 79.15], "IN|kollegal": [12.15, 77.11], "IN|kolhapur": [16.7, 74.23], "IN|kolar": [13.14, 78.13], "IN|kohima": [25.67, 94.11], "IN|kodar": [17, 79.97], "IN|koch bihar": [26.33, 89.45], "IN|kishangarh": [26.59, 74.85], "IN|kishanganj": [26.1, 87.96], "IN|kiratpur": [29.51, 78.21], "IN|khurja": [28.25, 77.86], "IN|khopoli": [18.79, 73.35], "IN|khatauli": [29.28, 77.73], "IN|khargone": [21.82, 75.61], "IN|khardah": [22.72, 88.38], "IN|kharagpur": [22.34, 87.33], "IN|khanna": [30.71, 76.22], "IN|khandwa": [21.82, 76.35], "IN|khammam": [17.25, 80.14], "IN|khamgaon": [20.71, 76.57], "IN|khambhat": [22.32, 72.62], "IN|khagaul": [25.58, 85.05], "IN|khadki": [18.56, 73.85], "IN|keshod": [21.3, 70.25], "IN|kayankulam": [9.18, 76.5], "IN|kavali": [14.92, 79.99], "IN|katras": [23.8, 86.3], "IN|katoya": [23.65, 88.13], "IN|katihar": [25.54, 87.57], "IN|kashipur": [29.21, 78.96], "IN|kasganj": [27.81, 78.65], "IN|kasaragod": [12.5, 74.99], "IN|karwar": [14.81, 74.13], "IN|karur": [10.96, 78.08], "IN|karol bagh": [28.65, 77.19], "IN|karnal": [29.69, 76.98], "IN|karimnagar": [18.44, 79.13], "IN|karimganj": [24.87, 92.36], "IN|karauli": [26.5, 77.03], "IN|karanja": [20.48, 77.49], "IN|karaikkudi": [10.07, 78.77], "IN|karaikal": [10.92, 79.83], "IN|karad": [17.29, 74.18], "IN|kapurthala": [31.38, 75.38], "IN|kanpur": [26.47, 80.35], "IN|kannauj": [27.06, 79.92], "IN|kannangad": [12.31, 75.11], "IN|kandukur": [15.22, 79.9], "IN|kandi": [23.96, 88.04], "IN|kanchipuram": [12.84, 79.7], "IN|kankanhalli": [12.55, 77.42], "IN|kamthi": [21.22, 79.2], "IN|cumbum": [9.74, 77.28], "IN|kamarhati": [22.67, 88.37], "IN|kamareddi": [18.32, 78.34], "IN|kalyani": [22.98, 88.48], "IN|kalyan": [19.24, 73.14], "IN|kalna": [23.22, 88.36], "IN|kaliyaganj": [25.63, 88.33], "IN|kakinada": [16.96, 82.24], "IN|kaithal": [29.8, 76.4], "IN|kairana": [29.4, 77.21], "IN|kadiri": [14.11, 78.16], "IN|kadi": [23.3, 72.33], "IN|kadayanallur": [9.07, 77.34], "IN|kanchrapara": [22.96, 88.43], "IN|junagadh": [21.52, 70.46], "IN|jumri tilaiya": [24.43, 85.53], "IN|jalandhar": [31.33, 75.58], "IN|jorhat": [26.76, 94.2], "IN|jodhpur": [26.27, 73.01], "IN|jind": [29.32, 76.32], "IN|jhunjhunun": [28.13, 75.4], "IN|jharsuguda": [21.86, 84.01], "IN|jharia": [23.74, 86.41], "IN|jhargram": [22.45, 86.99], "IN|jhansi": [25.46, 78.58], "IN|jhalawar": [24.6, 76.16], "IN|jetpur": [21.75, 70.62], "IN|jeypore": [18.86, 82.57], "IN|jaunpur": [25.75, 82.69], "IN|jatani": [20.16, 85.71], "IN|jaora": [23.64, 75.13], "IN|jangipur": [24.47, 88.08], "IN|jamuria": [23.7, 87.08], "IN|jamui": [24.93, 86.23], "IN|jamshedpur": [22.8, 86.19], "IN|jamnagar": [22.47, 70.07], "IN|jammu": [32.74, 74.87], "IN|jamkhandi": [16.5, 75.29], "IN|jamalpur": [25.31, 86.49], "IN|jalpaiguri": [26.52, 88.73], "IN|jalna": [19.84, 75.89], "IN|jalgaon": [21, 75.57], "IN|jalaun": [26.15, 79.34], "IN|jaisalmer": [26.92, 70.9], "IN|jaipur": [26.92, 75.79], "IN|jahangirabad": [28.41, 78.11], "IN|jahanabad": [25.21, 84.99], "IN|jagtial": [18.79, 78.92], "IN|jagraon": [30.79, 75.47], "IN|jagdalpur": [19.08, 82.02], "IN|jagadhri": [30.17, 77.3], "IN|jabalpur": [23.17, 79.95], "IN|itarsi": [22.61, 77.76], "IN|islampur": [26.27, 88.19], "IN|ingraj bazar": [25, 88.15], "IN|indore": [22.72, 75.83], "IN|imphal": [24.81, 93.94], "IN|ilkal": [15.96, 76.11], "IN|idappadi": [11.59, 77.84], "IN|ichalkaranji": [16.69, 74.46], "IN|hyderabad": [17.38, 78.46], "IN|hugli": [22.91, 88.4], "IN|hubli": [15.35, 75.13], "IN|hosur": [12.74, 77.83], "IN|hospet": [15.27, 76.39], "IN|hoshiarpur": [31.54, 75.91], "IN|hoshangabad": [22.75, 77.73], "IN|hisar": [29.15, 75.72], "IN|hiriyur": [13.94, 76.62], "IN|hingoli": [19.71, 77.14], "IN|hinganghat": [20.55, 78.84], "IN|hindupur": [13.83, 77.49], "IN|hindaun": [26.73, 77.04], "IN|himatnagar": [23.6, 72.97], "IN|hazaribagh": [23.99, 85.36], "IN|haveri": [14.79, 75.4], "IN|hathras": [27.6, 78.05], "IN|hassan": [13.01, 76.1], "IN|hasanpur": [28.72, 78.28], "IN|harihar": [14.51, 75.81], "IN|haridwar": [29.95, 78.16], "IN|hardoi": [27.39, 80.13], "IN|harda khas": [22.34, 77.1], "IN|hapur": [28.73, 77.78], "IN|haora": [22.58, 88.32], "IN|hanumangarh": [29.58, 74.33], "IN|hansi": [29.1, 75.96], "IN|halisahar": [22.93, 88.42], "IN|haldwani": [29.22, 79.53], "IN|hajipur": [25.69, 85.21], "IN|habra": [22.84, 88.66], "IN|gwalior": [26.23, 78.17], "IN|gurgaon": [28.46, 77.03], "IN|guntur": [16.3, 80.46], "IN|guntakal junction": [15.17, 77.36], "IN|guna": [24.65, 77.31], "IN|gulbarga": [17.34, 76.84], "IN|gudur": [14.15, 79.85], "IN|gudiyatham": [12.95, 78.87], "IN|gudivada": [16.44, 81], "IN|goyerkata": [26.7, 89.03], "IN|gosaba": [22.17, 88.8], "IN|gorakhpur": [29.45, 75.67], "IN|gobichettipalayam": [11.45, 77.44], "IN|gopalganj": [26.47, 84.44], "IN|gondia": [21.46, 80.19], "IN|gondal": [21.96, 70.8], "IN|gonda city": [27.13, 81.95], "IN|gola gokarannath": [28.08, 80.47], "IN|gokak": [16.17, 74.82], "IN|gohana": [29.14, 76.7], "IN|gohadi": [26.43, 78.44], "IN|godhra": [22.78, 73.61], "IN|goalpara": [26.18, 90.63], "IN|giridih": [24.19, 86.31], "IN|ghazipur": [25.58, 83.59], "IN|ghaziabad": [28.67, 77.44], "IN|ghatal": [22.66, 87.73], "IN|gaya": [24.8, 85], "IN|guwahati": [26.18, 91.75], "IN|gangoh": [29.78, 77.26], "IN|gangawati": [15.43, 76.53], "IN|gangarampur": [25.4, 88.53], "IN|gangapur": [26.47, 76.72], "IN|ganganagar": [29.92, 73.87], "IN|gandhinagar": [23.22, 72.68], "IN|gandhidham": [23.08, 70.13], "IN|gajraula": [28.85, 78.24], "IN|gadwal": [16.24, 77.8], "IN|gadag": [15.43, 75.63], "IN|ferozepore": [30.93, 74.61], "IN|firozabad": [27.15, 78.4], "IN|fazilka": [30.4, 74.03], "IN|fatehpur": [25.93, 80.81], "IN|fatehabad": [29.52, 75.46], "IN|farrukhabad": [27.39, 79.58], "IN|faridpur": [28.21, 79.54], "IN|faridkot": [30.67, 74.76], "IN|faridabad": [28.41, 77.31], "IN|fyzabad": [26.78, 82.15], "IN|etawah": [26.78, 79.02], "IN|erode": [11.34, 77.73], "IN|emmiganur": [15.77, 77.48], "IN|ellore": [16.71, 81.1], "IN|durgapur": [23.52, 87.31], "IN|durg": [21.19, 81.28], "IN|dumraon": [25.55, 84.15], "IN|dam dam": [22.63, 88.42], "IN|dombivli": [19.22, 73.08], "IN|dod ballapur": [13.29, 77.54], "IN|disa": [24.26, 72.18], "IN|diphu": [25.84, 93.43], "IN|dindigul": [10.37, 77.98], "IN|dimapur": [25.91, 93.72], "IN|diglur": [18.55, 77.58], "IN|dibrugarh": [27.48, 94.91], "IN|dhuri": [30.37, 75.87], "IN|dhulian": [24.68, 87.95], "IN|dhulia": [20.9, 74.78], "IN|dhuburi": [26.02, 89.99], "IN|dhrangadhra": [22.99, 71.47], "IN|dhoraji": [21.73, 70.45], "IN|dholka": [22.73, 72.44], "IN|dhenkanal": [20.66, 85.6], "IN|dhaulpur": [26.69, 77.88], "IN|dharmavaram": [14.41, 77.72], "IN|dharmapuri": [12.13, 78.16], "IN|dharapuram": [10.74, 77.53], "IN|dhar": [22.59, 75.3], "IN|dhanbad": [23.8, 86.44], "IN|dhamtari": [20.71, 81.55], "IN|dewas": [22.97, 76.06], "IN|deoria": [26.5, 83.78], "IN|deolali": [19.94, 73.83], "IN|deoband": [29.7, 77.68], "IN|delhi": [28.65, 77.23], "IN|dehri": [24.9, 84.18], "IN|dehra dun": [30.32, 78.03], "IN|davangere": [14.47, 75.93], "IN|dausa": [26.89, 76.34], "IN|datia": [25.67, 78.46], "IN|darjiling": [27.03, 88.27], "IN|darbhanga": [26.15, 85.9], "IN|dandeli": [15.27, 74.62], "IN|dinapore": [25.64, 85.05], "IN|damoh": [23.83, 79.44], "IN|daltonganj": [24.04, 84.07], "IN|dohad": [22.83, 74.26], "IN|dadri": [28.55, 77.55], "IN|dabwali": [29.95, 74.74], "IN|dabra": [25.89, 78.33], "IN|dabhoi": [22.18, 73.43], "IN|cuttack": [20.46, 85.88], "IN|cuddapah": [14.48, 78.82], "IN|cuddalore": [11.76, 79.77], "IN|coimbatore": [11.01, 76.97], "IN|cochin": [9.94, 76.26], "IN|churu": [28.3, 74.97], "IN|chopda": [21.25, 75.3], "IN|chittaurgarh": [24.89, 74.62], "IN|chitradurga": [14.22, 76.4], "IN|chirala": [15.82, 80.35], "IN|chiplun": [17.53, 73.51], "IN|chintamani": [13.4, 78.05], "IN|chilakalurupet": [16.09, 80.17], "IN|chikmagalur": [13.32, 75.77], "IN|chikhli": [20.35, 76.26], "IN|chik ballapur": [13.44, 77.73], "IN|chidambaram": [11.4, 79.69], "IN|chhindwara": [22.06, 78.94], "IN|chhibramau": [27.15, 79.5], "IN|chhatarpur": [24.92, 79.59], "IN|chapra": [25.78, 84.75], "IN|chingleput": [12.69, 79.98], "IN|chas": [23.64, 86.17], "IN|charkhi dadri": [28.59, 76.27], "IN|channapatna": [12.65, 77.21], "IN|changanacheri": [9.44, 76.54], "IN|chanda": [19.95, 79.3], "IN|chandpur": [29.13, 78.27], "IN|chandigarh": [30.74, 76.79], "IN|chanduasi": [28.45, 78.78], "IN|chandannagar": [22.86, 88.37], "IN|chamrajnagar": [11.92, 76.94], "IN|challakere": [14.32, 76.65], "IN|chalisgaon": [20.46, 75.02], "IN|chaibasa": [22.55, 85.8], "IN|kannur": [11.87, 75.36], "IN|kolkata": [22.56, 88.36], "IN|buxar": [25.58, 83.98], "IN|burhanpur": [21.31, 76.23], "IN|bundi": [25.44, 75.64], "IN|buldana": [20.53, 76.18], "IN|bulandshahr": [28.4, 77.86], "IN|budaun": [28.04, 79.13], "IN|brajarajnagar": [21.82, 83.92], "IN|brahmapur": [19.31, 84.79], "IN|botad": [22.17, 71.67], "IN|borsad": [22.41, 72.9], "IN|borivli": [19.23, 72.86], "IN|bongaigaon": [26.48, 90.56], "IN|mumbai": [19.07, 72.88], "IN|bolpur": [23.66, 87.7], "IN|bokaro": [23.79, 85.96], "IN|bodinayakkanur": [10.01, 77.35], "IN|bodhan": [18.66, 77.89], "IN|bobbili": [18.57, 83.36], "IN|biswan": [27.5, 81], "IN|bishnupur": [23.07, 87.32], "IN|bisalpur": [28.29, 79.8], "IN|etawa": [24.18, 78.2], "IN|bilimora": [20.77, 72.96], "IN|bilaspur": [22.08, 82.16], "IN|bikaner": [28.02, 73.31], "IN|bijnor": [29.37, 78.14], "IN|bijapur": [16.82, 75.72], "IN|bihar sharif": [25.2, 85.52], "IN|bidar": [17.91, 77.52], "IN|bhusaval": [21.04, 75.79], "IN|bhuj": [23.25, 69.67], "IN|bhubaneshwar": [20.27, 85.83], "IN|bhopal": [23.25, 77.4], "IN|bhongir": [17.52, 78.89], "IN|bhiwani": [28.79, 76.14], "IN|bhiwandi": [19.3, 73.06], "IN|bhind": [26.57, 78.79], "IN|bhimavaram": [16.54, 81.52], "IN|bhilwara": [25.35, 74.64], "IN|bhilai": [21.21, 81.43], "IN|bhayandar": [19.3, 72.85], "IN|bhawanipatna": [19.91, 83.17], "IN|bhavnagar": [21.76, 72.15], "IN|bhatpara": [22.87, 88.4], "IN|bathinda": [30.21, 74.94], "IN|bhatapara": [21.74, 81.95], "IN|bharuch": [21.69, 72.98], "IN|bharatpur": [27.22, 77.49], "IN|bhandara": [21.17, 79.65], "IN|bhagalpur": [25.24, 86.97], "IN|bhadreswar": [22.82, 88.34], "IN|bhadravati": [13.85, 75.71], "IN|bhadrakh": [21.05, 86.52], "IN|bhadohi": [25.4, 82.57], "IN|beypore": [11.17, 75.81], "IN|betul": [21.9, 77.9], "IN|bettiah": [26.8, 84.5], "IN|bellary": [15.14, 76.92], "IN|belgaum": [15.85, 74.5], "IN|bela": [25.92, 82], "IN|begusarai": [25.42, 86.13], "IN|beawar": [26.1, 74.32], "IN|batala": [31.81, 75.2], "IN|basti": [26.79, 82.72], "IN|basoda": [23.85, 77.94], "IN|basmat": [19.33, 77.16], "IN|basavakalyan": [17.87, 76.95], "IN|baruni": [25.48, 85.97], "IN|barsi": [18.23, 75.69], "IN|barnala": [30.37, 75.55], "IN|barmer": [25.75, 71.39], "IN|bari": [26.65, 77.62], "IN|bargarh": [21.33, 83.62], "IN|bareilly": [28.37, 79.43], "IN|bardoli": [21.12, 73.11], "IN|barddhaman": [23.26, 87.86], "IN|baraut": [29.1, 77.26], "IN|barasat": [22.72, 88.48], "IN|baranagar": [22.64, 88.38], "IN|baran": [25.1, 76.52], "IN|baramula": [34.21, 74.34], "IN|baramati": [18.15, 74.58], "IN|barakpur": [22.77, 88.36], "IN|bapatla": [15.9, 80.47], "IN|banswara": [23.54, 74.44], "IN|bansbaria": [22.95, 88.4], "IN|bankura": [23.23, 87.07], "IN|bangaon": [23.05, 88.83], "IN|bengaluru": [12.97, 77.59], "IN|banda": [25.48, 80.33], "IN|balurghat": [25.22, 88.78], "IN|balrampur": [27.43, 82.19], "IN|balotra": [25.83, 72.24], "IN|bali": [22.65, 88.34], "IN|ballalpur": [19.85, 79.35], "IN|balasore": [21.49, 86.93], "IN|balangir": [20.7, 83.49], "IN|balaghat": [21.82, 80.19], "IN|baj baj": [22.48, 88.18], "IN|baidyabati": [22.78, 88.33], "IN|bahraigh": [27.57, 81.59], "IN|baheri": [28.77, 79.5], "IN|baharampur": [24.1, 88.25], "IN|bahadurgarh": [28.69, 76.94], "IN|bagalkot": [16.19, 75.7], "IN|bagaha": [27.1, 84.09], "IN|badlapur": [19.16, 73.27], "IN|badagara": [11.6, 75.58], "IN|bada barabil": [22.11, 85.39], "IN|azamgarh": [26.07, 83.18], "IN|ajodhya": [26.8, 82.2], "IN|avadi": [13.11, 80.11], "IN|aurangabad": [19.88, 75.34], "IN|auraiya": [26.47, 79.51], "IN|attur": [11.59, 78.6], "IN|attili": [16.7, 81.6], "IN|ashoknagar": [24.58, 77.73], "IN|asansol": [23.68, 86.98], "IN|aruppukkottai": [9.51, 78.1], "IN|arcot": [12.91, 79.32], "IN|araria": [26.15, 87.51], "IN|arni": [12.67, 79.29], "IN|arambagh": [22.88, 87.78], "IN|arakkonam": [13.08, 79.67], "IN|arrah": [25.56, 84.66], "IN|aonla": [28.27, 79.17], "IN|ankleshwar": [21.63, 72.99], "IN|anjar": [23.11, 70.03], "IN|anjangaon": [21.17, 77.31], "IN|anantnag": [33.73, 75.15], "IN|anantapur": [14.68, 77.61], "IN|anand": [22.55, 72.96], "IN|anakapalle": [17.69, 83], "IN|amroha": [28.9, 78.47], "IN|amritsar": [31.62, 74.88], "IN|amreli": [21.6, 71.21], "IN|amravati": [20.93, 77.75], "IN|ambur": [12.79, 78.72], "IN|ambikapur": [23.12, 83.2], "IN|ambattur": [13.1, 80.16], "IN|ambala": [30.36, 76.8], "IN|ambajogai": [18.73, 76.39], "IN|amarnath": [19.2, 73.17], "IN|amalner": [21.04, 75.06], "IN|amalapuram": [16.58, 82.01], "IN|alwar": [27.56, 76.63], "IN|alappuzha": [9.49, 76.33], "IN|allahabad": [25.44, 81.84], "IN|alipur duar": [26.48, 89.52], "IN|aligarh": [27.88, 78.07], "IN|alandur": [13, 80.21], "IN|akot": [21.1, 77.06], "IN|akola": [20.71, 77], "IN|ajmer": [26.45, 74.64], "IN|aizawl": [23.73, 92.72], "IN|ahmadnagar": [19.09, 74.74], "IN|ahmedabad": [23.03, 72.59], "IN|agra": [27.18, 78.02], "IN|agartala": [23.84, 91.28], "IN|adoni": [15.63, 77.27], "IN|adilabad": [19.67, 78.54], "IN|achalpur": [21.26, 77.51], "IN|abu road": [24.48, 72.78], "IN|abohar": [30.14, 74.2], "IN|contai": [21.78, 87.75], "IN|haldia": [22.06, 88.11], "IN|bankra": [22.6, 88.28], "IN|nangi": [22.51, 88.22], "IN|soyibug": [34.08, 74.71], "IN|navi mumbai": [19.04, 73.02], "IN|panchkula": [30.69, 76.85], "IN|shivaji nagar": [18.53, 73.85], "IN|greater noida": [28.5, 77.54], "IN|mohali": [30.68, 76.72], "IN|pithampur": [22.6, 75.7], "IN|barbil": [22.1, 85.38], "IN|airoli": [19.15, 73], "IN|kotkapura": [30.58, 74.83], "IN|vapi": [20.37, 72.9], "IN|noida": [28.58, 77.33], "IN|singrauli": [24.2, 82.68], "IN|jaigaon": [26.85, 89.38], "IN|bellampalli": [19.06, 79.49], "IN|gaddi annaram": [17.37, 78.52], "IN|lal bahadur nagar": [17.35, 78.56], "IN|malkajgiri": [17.45, 78.53], "IN|mandamarri": [18.97, 79.47], "IN|chinnachowk": [14.48, 78.84], "IN|gajuwaka": [17.7, 83.22], "IN|ponnur": [16.07, 80.55], "IN|quthbullapur": [17.5, 78.46], "IN|palwancha": [17.58, 80.68], "IN|serilingampalle": [17.49, 78.3], "IN|ashoknagar kalyangarh": [22.86, 88.64], "IN|ramagundam": [18.76, 79.47], "IN|thoothukudi": [8.77, 78.13], "IN|gadag betageri": [15.42, 75.62], "IN|kultali": [21.9, 88.4], "IN|deoli": [28.5, 77.23], "IN|kalamassery": [10.06, 76.33], "IN|savarkundla": [21.34, 71.3], "IN|rohini": [28.74, 77.07], "IQ|zaxo": [37.15, 42.69], "IQ|umm qasr": [30.04, 47.92], "IQ|tozkhurmato": [34.89, 44.63], "IQ|sinah": [36.81, 43.04], "IQ|samarra": [34.2, 43.89], "IQ|al hamdaniya": [36.27, 43.38], "IQ|kirkuk": [35.47, 44.39], "IQ|karbala": [32.62, 44.02], "IQ|erbil": [36.18, 44.01], "IQ|halabjah": [35.18, 45.99], "IQ|soran": [36.65, 44.54], "IQ|dihok": [36.87, 42.99], "IQ|jamjamal": [35.53, 44.83], "IQ|baqubah": [33.75, 44.61], "IQ|baghdad": [33.34, 44.4], "IQ|az zubayr": [30.39, 47.7], "IQ|as sulaymaniyah": [35.56, 45.43], "IQ|as samawah": [31.33, 45.29], "IQ|ash shatrah": [31.41, 46.17], "IQ|ash shamiyah": [31.96, 44.6], "IQ|ramadi": [33.42, 43.31], "IQ|nasiriyah": [31.06, 46.26], "IQ|najaf": [32.03, 44.35], "IQ|al miqdadiyah": [33.98, 44.94], "IQ|al mawsil al jadidah": [36.33, 43.11], "IQ|mosul": [36.34, 43.12], "IQ|al kut": [32.51, 45.82], "IQ|kufa": [32.05, 44.44], "IQ|khalis": [33.81, 44.53], "IQ|al hindiyah": [32.55, 44.23], "IQ|al hillah": [32.46, 44.42], "IQ|al hayy": [32.17, 46.04], "IQ|al harithah": [30.58, 47.76], "IQ|al faw": [29.97, 48.47], "IQ|al fallujah": [33.35, 43.79], "IQ|basrah": [30.51, 47.78], "IQ|al amarah": [31.84, 47.14], "IQ|ad diwaniyah": [31.99, 44.93], "IQ|abu ghurayb": [33.31, 44.18], "IQ|al basrah al qadimah": [30.5, 47.82], "IR|alvand": [36.19, 50.06], "IR|azadshahr": [34.79, 48.57], "IR|kahriz": [34.38, 47.06], "IR|nurabad": [34.07, 47.97], "IR|qarchak": [35.43, 51.58], "IR|shahre jadide andisheh": [35.68, 51.02], "IR|khorramdarreh": [36.21, 49.2], "IR|yasuj": [30.67, 51.59], "IR|zarand": [30.81, 56.56], "IR|zanjan": [36.68, 48.5], "IR|yazd": [31.9, 54.37], "IR|varamin": [35.32, 51.65], "IR|torbat e heydariyeh": [35.27, 59.22], "IR|tehran": [35.69, 51.42], "IR|takestan": [36.07, 49.7], "IR|takab": [36.4, 47.11], "IR|tabriz": [38.08, 46.29], "IR|sirjan": [29.45, 55.68], "IR|shushtar": [32.05, 48.85], "IR|shush": [32.19, 48.24], "IR|shirvan": [37.4, 57.93], "IR|shiraz": [29.61, 52.53], "IR|shahr e kord": [32.33, 50.86], "IR|shahr e babak": [30.12, 55.12], "IR|semnan": [35.58, 53.39], "IR|saveh": [35.02, 50.36], "IR|sari": [36.56, 53.06], "IR|saqqez": [36.25, 46.27], "IR|sanandaj": [35.31, 47], "IR|salmas": [38.2, 44.77], "IR|sabzevar": [36.21, 57.68], "IR|robat karim": [35.48, 51.08], "IR|rasht": [37.28, 49.59], "IR|rafsanjan": [30.41, 55.99], "IR|quchan": [37.11, 58.51], "IR|qorveh": [35.17, 47.81], "IR|qom": [34.64, 50.88], "IR|qazvin": [36.27, 50], "IR|sarpol e zahab": [34.46, 45.86], "IR|pishva": [35.31, 51.73], "IR|piranshahr": [36.7, 45.14], "IR|parsabad": [39.65, 47.92], "IR|oshnaviyeh": [37.04, 45.1], "IR|orumiyeh": [37.55, 45.08], "IR|neyshabur": [36.21, 58.8], "IR|nazarabad": [35.95, 50.61], "IR|naqadeh": [36.96, 45.39], "IR|nahavand": [34.19, 48.37], "IR|minab": [27.13, 57.09], "IR|miandoab": [36.97, 46.11], "IR|meybod": [32.25, 54.02], "IR|masjed soleyman": [31.94, 49.3], "IR|mashhad": [36.32, 59.57], "IR|marvdasht": [29.87, 52.8], "IR|marivan": [35.52, 46.18], "IR|marand": [38.43, 45.77], "IR|malayer": [34.3, 48.82], "IR|malard": [35.67, 50.98], "IR|mahabad": [36.76, 45.72], "IR|langarud": [37.2, 50.15], "IR|kuhdasht": [33.53, 47.61], "IR|khowy": [38.55, 44.95], "IR|khorramshahr": [30.44, 48.18], "IR|khorramabad": [33.49, 48.36], "IR|khomeyn": [33.64, 50.08], "IR|khalkhal": [37.62, 48.53], "IR|kermanshah": [34.31, 47.07], "IR|kerman": [30.28, 57.08], "IR|kazerun": [29.62, 51.65], "IR|kashmar": [35.24, 58.47], "IR|karaj": [35.83, 50.99], "IR|kangavar": [34.5, 47.97], "IR|kamyaran": [34.8, 46.94], "IR|ilam": [33.64, 46.42], "IR|harsin": [34.27, 47.59], "IR|hamadan": [34.8, 48.51], "IR|gorgan": [36.84, 54.44], "IR|gonbad e kavus": [37.25, 55.17], "IR|bandar e genaveh": [29.58, 50.52], "IR|firuzabad": [28.84, 52.57], "IR|fasa": [28.94, 53.65], "IR|esfarayen": [37.08, 57.51], "IR|shahrud": [36.42, 54.98], "IR|dogonbadan": [30.36, 50.8], "IR|dehdasht": [30.79, 50.56], "IR|darab": [28.75, 54.54], "IR|damghan": [36.17, 54.34], "IR|chalus": [36.66, 51.42], "IR|bushehr": [28.97, 50.84], "IR|bukan": [36.52, 46.21], "IR|borujerd": [33.9, 48.75], "IR|borujen": [31.97, 51.29], "IR|borazjan": [29.27, 51.22], "IR|bojnurd": [37.47, 57.33], "IR|birjand": [32.87, 59.22], "IR|bijar": [35.87, 47.61], "IR|bonab": [37.34, 46.06], "IR|behshahr": [36.69, 53.55], "IR|behbahan": [30.6, 50.24], "IR|baneh": [36, 45.89], "IR|bandar e anzali": [37.47, 49.46], "IR|bandar abbas": [27.19, 56.28], "IR|bam": [29.11, 58.36], "IR|babol": [36.55, 52.68], "IR|asadabad": [34.78, 48.12], "IR|ardakan": [32.31, 54.02], "IR|ardabil": [38.25, 48.29], "IR|arak": [34.09, 49.7], "IR|amol": [36.47, 52.35], "IR|shahriar": [35.66, 51.06], "IR|aligudarz": [33.4, 49.69], "IR|akbarabad": [29.25, 52.78], "IR|ahvaz": [31.32, 48.68], "IR|ahar": [38.48, 47.07], "IR|abyek": [36.07, 50.55], "IR|abhar": [36.15, 49.22], "IR|abadeh": [31.16, 52.65], "IR|abadan": [30.34, 48.3], "IR|najafabad": [32.63, 51.37], "IR|khomeyni shahr": [32.69, 51.54], "IR|isfahan": [32.65, 51.67], "IR|zabol": [31.03, 61.49], "IR|zahedan": [29.5, 60.86], "IR|torbat e jam": [35.24, 60.62], "IR|khash": [28.22, 61.22], "IR|iranshahr": [27.2, 60.68], "IR|pasragad branch": [34.78, 48.47], "IS|reykjavik": [64.14, -21.9], "IT|vittoria": [36.95, 14.53], "IT|trapani": [38.02, 12.54], "IT|siracusa": [37.08, 15.29], "IT|reggio calabria": [38.11, 15.66], "IT|ragusa": [36.93, 14.72], "IT|quartu sant elena": [39.23, 9.25], "IT|palermo": [38.13, 13.34], "IT|messina": [38.19, 15.55], "IT|marsala": [37.8, 12.44], "IT|gela": [37.07, 14.24], "IT|cosenza": [39.3, 16.25], "IT|catanzaro": [38.88, 16.6], "IT|catania": [37.49, 15.07], "IT|caltanissetta": [37.49, 14.06], "IT|cagliari": [39.23, 9.12], "IT|bagheria": [38.08, 13.51], "IT|vigevano": [45.31, 8.85], "IT|vicenza": [45.55, 11.55], "IT|verona": [45.43, 10.98], "IT|venice": [45.44, 12.33], "IT|varese": [45.82, 8.83], "IT|udine": [46.07, 13.24], "IT|trieste": [45.65, 13.78], "IT|treviso": [45.67, 12.24], "IT|trento": [46.07, 11.12], "IT|trani": [41.28, 16.41], "IT|torre del greco": [40.79, 14.37], "IT|turin": [45.07, 7.69], "IT|terni": [42.56, 12.64], "IT|taranto": [40.46, 17.25], "IT|sesto san giovanni": [45.53, 9.23], "IT|savona": [44.31, 8.48], "IT|sassari": [40.73, 8.56], "IT|san severo": [41.69, 15.38], "IT|salerno": [40.68, 14.79], "IT|rome": [41.89, 12.51], "IT|rimini": [44.06, 12.57], "IT|reggio nell emilia": [44.7, 10.63], "IT|ravenna": [44.41, 12.2], "IT|prato": [43.88, 11.1], "IT|potenza": [40.64, 15.81], "IT|portici": [40.82, 14.34], "IT|ponticelli": [40.85, 14.33], "IT|pistoia": [43.93, 10.92], "IT|pisa": [43.71, 10.4], "IT|pianura": [40.86, 14.17], "IT|piacenza": [45.05, 9.69], "IT|pescara": [42.46, 14.2], "IT|pesaro": [43.91, 12.92], "IT|perugia": [43.11, 12.39], "IT|pavia": [45.19, 9.16], "IT|parma": [44.8, 10.33], "IT|padova": [45.41, 11.89], "IT|novara": [45.45, 8.62], "IT|naples": [40.85, 14.27], "IT|monza": [45.58, 9.27], "IT|molfetta": [41.2, 16.6], "IT|modena": [44.65, 10.93], "IT|milan": [45.46, 9.19], "IT|mestre": [45.49, 12.25], "IT|matera": [40.67, 16.6], "IT|massa": [44.04, 10.14], "IT|manfredonia": [41.63, 15.92], "IT|lucca": [43.84, 10.5], "IT|livorno": [43.54, 10.33], "IT|lido di ostia": [41.73, 12.28], "IT|legnano": [45.6, 8.92], "IT|lecce": [40.35, 18.17], "IT|latina": [41.47, 12.9], "IT|la spezia": [44.1, 9.82], "IT|imola": [44.36, 11.71], "IT|grosseto": [42.76, 11.11], "IT|giugliano in campania": [40.93, 14.2], "IT|genoa": [44.4, 8.94], "IT|gallarate": [45.66, 8.79], "IT|fuorigrotta": [40.83, 14.2], "IT|forli": [44.22, 12.04], "IT|foggia": [41.46, 15.55], "IT|florence": [43.78, 11.25], "IT|ferrara": [44.84, 11.62], "IT|ercolano": [40.81, 14.35], "IT|cremona": [45.13, 10.02], "IT|como": [45.81, 9.08], "IT|cinisello balsamo": [45.56, 9.21], "IT|cesena": [44.14, 12.24], "IT|cerignola": [41.27, 15.9], "IT|castellammare di stabia": [40.7, 14.49], "IT|casoria": [40.91, 14.29], "IT|caserta": [41.07, 14.33], "IT|carrara": [44.08, 10.1], "IT|carpi centro": [44.78, 10.88], "IT|busto arsizio": [45.61, 8.85], "IT|brindisi": [40.63, 17.94], "IT|brescia": [45.54, 10.21], "IT|bolzano": [46.49, 11.34], "IT|bologna": [44.49, 11.34], "IT|bitonto": [41.11, 16.69], "IT|bisceglie": [41.24, 16.5], "IT|bergamo": [45.7, 9.67], "IT|barletta": [41.31, 16.28], "IT|bari": [41.12, 16.87], "IT|aversa": [40.97, 14.21], "IT|asti": [44.9, 8.21], "IT|arezzo": [43.46, 11.88], "IT|andria": [41.23, 16.3], "IT|ancona": [43.59, 13.5], "IT|altamura": [40.83, 16.55], "IT|alessandria": [44.91, 8.61], "IT|afragola": [40.92, 14.31], "IT|acilia castel fusano ostia antica": [41.76, 12.33], "IT|acerra": [40.94, 14.37], "IT|guidonia montecelio": [41.99, 12.72], "IT|lamezia terme": [38.96, 16.31], "IT|san carlo all arena": [40.87, 14.26], "IT|arenella": [40.86, 14.22], "JM|spanish town": [17.99, -76.96], "JM|portmore": [17.95, -76.88], "JM|new kingston": [18.01, -76.78], "JM|montego bay": [18.47, -77.92], "JM|kingston": [18, -76.79], "JO|wadi as sir": [31.95, 35.82], "JO|madaba": [31.72, 35.79], "JO|ma an": [30.2, 35.73], "JO|irbid": [32.56, 35.85], "JO|zarqa": [32.07, 36.09], "JO|as salt": [32.04, 35.73], "JO|ar ramtha": [32.56, 36.01], "JO|amman": [31.96, 35.95], "JO|mafraq": [32.34, 36.21], "JO|aqaba": [29.53, 35.01], "JO|ajlun": [32.33, 35.75], "JO|russeifa": [32.02, 36.05], "JO|rukban": [33.31, 38.7], "JP|atsugi": [35.44, 139.37], "JP|akashi": [34.66, 135.01], "JP|zushi": [35.29, 139.58], "JP|zama": [35.49, 139.39], "JP|yukuhashi": [33.73, 130.98], "JP|yuki": [36.3, 139.88], "JP|yoshikawa": [35.89, 139.84], "JP|yono": [35.88, 139.63], "JP|yonago": [35.43, 133.33], "JP|yokosuka": [35.28, 139.67], "JP|yokohama": [35.43, 139.65], "JP|yokkaichi": [34.97, 136.62], "JP|yawata": [34.87, 135.7], "JP|honmachi": [32.5, 130.6], "JP|yashio": [35.82, 139.84], "JP|yao": [34.62, 135.6], "JP|yamaguchi": [34.18, 131.47], "JP|yaizu": [34.87, 138.32], "JP|utsunomiya": [36.57, 139.88], "JP|urayasu": [35.67, 139.89], "JP|uji": [34.89, 135.8], "JP|ueno ebisumachi": [34.76, 136.13], "JP|ueda": [36.4, 138.28], "JP|ube": [33.94, 131.25], "JP|tsuyama": [35.05, 134], "JP|tsushima": [35.17, 136.72], "JP|tsurusaki": [33.25, 131.69], "JP|tsuruoka": [38.72, 139.82], "JP|tsuruga": [35.65, 136.06], "JP|tsu": [34.73, 136.52], "JP|toyota": [35.08, 137.15], "JP|toyonaka": [34.78, 135.47], "JP|toyokawa": [34.82, 137.4], "JP|toyohashi": [34.77, 137.38], "JP|toyama": [36.7, 137.22], "JP|tottori": [35.5, 134.23], "JP|tosu": [33.37, 130.52], "JP|tondabayashicho": [34.5, 135.6], "JP|tomigusuku": [26.19, 127.68], "JP|tokyo": [35.69, 139.69], "JP|tokuyama": [34.05, 131.82], "JP|tokushima": [34.07, 134.57], "JP|tokorozawa": [35.8, 139.47], "JP|toki": [35.35, 137.18], "JP|tochigi": [36.38, 139.73], "JP|tenri": [34.58, 135.83], "JP|tateyama": [34.98, 139.87], "JP|tatebayashi": [36.25, 139.53], "JP|nishi tokyo shi": [35.73, 139.54], "JP|tanashicho": [35.73, 139.54], "JP|tanabe": [33.73, 135.37], "JP|tamano": [34.52, 133.95], "JP|takefu": [35.9, 136.17], "JP|takayama": [36.13, 137.25], "JP|takatsuki": [34.85, 135.62], "JP|takasaki": [36.33, 139.02], "JP|takarazuka": [34.8, 135.36], "JP|takaoka": [36.75, 137.02], "JP|takamatsu": [34.33, 134.05], "JP|takaishi": [34.52, 135.43], "JP|tajimi": [35.32, 137.13], "JP|tagawa": [33.63, 130.8], "JP|suzuka": [34.88, 136.58], "JP|suzaka": [36.65, 138.32], "JP|suwa": [36.04, 138.11], "JP|suita": [34.76, 135.52], "JP|soka": [35.84, 139.8], "JP|soja": [34.68, 133.75], "JP|shizuoka": [34.98, 138.38], "JP|shiraoka": [36.02, 139.66], "JP|shiojiri": [36.1, 137.97], "JP|shimonoseki": [33.95, 130.95], "JP|shimodate": [36.3, 139.98], "JP|minato": [34.22, 135.15], "JP|shimada": [34.82, 138.18], "JP|shiki": [35.83, 139.58], "JP|shibata": [37.95, 139.33], "JP|seto": [35.23, 137.1], "JP|satsumasendai": [31.82, 130.3], "JP|satte": [36.07, 139.73], "JP|sasebo": [33.17, 129.73], "JP|sano": [36.32, 139.58], "JP|sanjo": [37.62, 138.95], "JP|sandacho": [34.88, 135.23], "JP|sakurai": [34.5, 135.85], "JP|saku": [36.22, 138.48], "JP|sakata": [38.92, 139.85], "JP|sakaidecho": [34.32, 133.84], "JP|sakai": [34.58, 135.47], "JP|sakado": [35.96, 139.39], "JP|saga": [33.23, 130.3], "JP|sabae": [35.95, 136.18], "JP|oyama": [36.3, 139.8], "JP|otsu": [35, 135.87], "JP|ota": [36.3, 139.37], "JP|osaka": [34.69, 135.5], "JP|onomichi": [34.42, 133.2], "JP|ono": [34.85, 134.93], "JP|omuta": [33.03, 130.45], "JP|omura": [32.92, 129.95], "JP|ome": [35.78, 139.24], "JP|okegawa": [36, 139.56], "JP|okazaki": [34.95, 137.17], "JP|okayama": [34.65, 133.93], "JP|okaya": [36.06, 138.05], "JP|oita": [33.23, 131.6], "JP|oi": [35.85, 139.52], "JP|ogaki": [35.35, 136.62], "JP|odawara": [35.26, 139.16], "JP|obu": [35.02, 136.95], "JP|numazu": [35.1, 138.87], "JP|nogata": [33.74, 130.72], "JP|noda": [35.95, 139.87], "JP|nobeoka": [32.58, 131.67], "JP|nishio": [34.87, 137.05], "JP|nishinomiya hama": [34.72, 135.33], "JP|niitsu honcho": [37.8, 139.12], "JP|niihama": [33.96, 133.31], "JP|niigata": [37.89, 139.01], "JP|narutocho mitsuishi": [34.2, 134.61], "JP|nara shi": [34.69, 135.8], "JP|nakatsugawa": [35.48, 137.5], "JP|nakatsu": [33.6, 131.19], "JP|naha": [26.22, 127.68], "JP|nagoya": [35.18, 136.91], "JP|nago": [26.62, 127.99], "JP|nagasaki": [32.75, 129.88], "JP|nagareyama": [35.86, 139.9], "JP|nagaoka": [37.45, 138.85], "JP|nagano": [36.65, 138.18], "JP|nagahama": [35.38, 136.27], "JP|nabari": [34.62, 136.08], "JP|musashino": [35.71, 139.56], "JP|muko": [34.97, 135.7], "JP|moriyama": [35.07, 135.98], "JP|moriguchi": [34.73, 135.57], "JP|miyazaki": [31.92, 131.42], "JP|miyakonojo": [31.73, 131.07], "JP|mishima": [35.12, 138.92], "JP|mino": [34.83, 135.47], "JP|minamirinkan": [35.5, 139.44], "JP|miki": [34.8, 134.98], "JP|mihara": [34.4, 133.08], "JP|matsuto": [36.52, 136.57], "JP|matsumoto": [36.23, 137.97], "JP|matsue": [35.48, 133.05], "JP|matsudo": [35.78, 139.9], "JP|matsubara": [34.57, 135.55], "JP|marugame": [34.28, 133.78], "JP|maizuru": [35.45, 135.33], "JP|maebashi": [36.4, 139.08], "JP|maebaru chuo": [33.56, 130.2], "JP|machida": [35.54, 139.45], "JP|kyoto": [35.02, 135.75], "JP|kusatsu": [35.02, 135.97], "JP|kurume": [33.32, 130.52], "JP|kure": [34.23, 132.57], "JP|kurashiki": [34.58, 133.77], "JP|kumamoto": [32.81, 130.69], "JP|kumagaya": [36.13, 139.39], "JP|kukichuo": [36.07, 139.67], "JP|kudamatsu": [34, 131.87], "JP|koshigaya": [35.89, 139.79], "JP|konosu": [36.07, 139.52], "JP|konan": [35.33, 136.87], "JP|komatsu": [36.4, 136.45], "JP|komaki": [35.28, 136.92], "JP|kokubunji": [35.7, 139.48], "JP|kokubu matsuki": [31.73, 130.77], "JP|koga": [33.73, 130.47], "JP|kofu": [35.67, 138.57], "JP|kochi": [33.55, 133.53], "JP|kobe": [34.69, 135.18], "JP|kitakyushu": [33.85, 130.85], "JP|kishiwada": [34.47, 135.37], "JP|kisarazu": [35.38, 139.93], "JP|kiryu": [36.4, 139.33], "JP|kazo": [36.12, 139.6], "JP|kawasaki": [35.52, 139.72], "JP|kawanishi": [34.82, 135.42], "JP|kawaguchi": [35.81, 139.71], "JP|kawagoe": [35.91, 139.49], "JP|kasukabe": [35.98, 139.75], "JP|kasugai": [35.25, 136.97], "JP|kashiwazaki": [37.37, 138.55], "JP|kashiwa": [35.86, 139.98], "JP|kashihara shi": [34.51, 135.79], "JP|kashihara": [34.58, 135.62], "JP|kasaoka": [34.51, 133.5], "JP|kariya": [34.98, 136.98], "JP|karatsu": [33.44, 129.97], "JP|kanuma": [36.55, 139.73], "JP|kanoya": [31.38, 130.85], "JP|kanazawa": [36.6, 136.62], "JP|kamirenjaku": [35.69, 139.55], "JP|kameoka": [35, 135.58], "JP|kamakura": [35.31, 139.55], "JP|kakogawacho honmachi": [34.77, 134.83], "JP|kakegawa": [34.77, 138.02], "JP|kakamigahara": [35.42, 136.87], "JP|kashima shi": [35.97, 140.64], "JP|kaizuka": [34.45, 135.35], "JP|kagoshima": [31.57, 130.55], "JP|kadoma": [34.74, 135.57], "JP|izumo": [35.37, 132.77], "JP|izumisano": [34.42, 135.32], "JP|izumiotsu": [34.5, 135.4], "JP|izumi": [34.48, 135.43], "JP|iwatsuki": [35.96, 139.7], "JP|iwata": [34.7, 137.85], "JP|iwakuni": [34.16, 132.22], "JP|iwade": [34.25, 135.32], "JP|itoman": [26.13, 127.67], "JP|ito": [34.97, 139.08], "JP|itami": [34.78, 135.4], "JP|isesaki": [36.32, 139.2], "JP|isehara": [35.4, 139.31], "JP|ise": [34.48, 136.7], "JP|isahaya": [32.84, 130.04], "JP|inuyama": [35.38, 136.94], "JP|inazawa": [35.25, 136.78], "JP|ina": [35.83, 137.95], "JP|imaricho ko": [33.27, 129.88], "JP|imaichi": [36.72, 139.68], "JP|ikoma": [34.68, 135.7], "JP|ikeda": [34.82, 135.43], "JP|iizuka": [33.64, 130.69], "JP|iida": [35.52, 137.82], "JP|ichinomiya": [35.3, 136.8], "JP|ibaraki": [34.82, 135.57], "JP|honjo": [36.24, 139.19], "JP|hofu": [34.05, 131.57], "JP|hita": [33.32, 130.94], "JP|hiroshima": [34.4, 132.45], "JP|hiratsuka": [35.33, 139.34], "JP|hirakata": [34.81, 135.65], "JP|hino": [35.67, 139.4], "JP|himimachi": [36.86, 136.99], "JP|himeji": [34.82, 134.7], "JP|hikone": [35.25, 136.25], "JP|hekinan": [34.88, 136.98], "JP|hatsukaichi": [34.35, 132.33], "JP|hatogaya honcho": [35.83, 139.74], "JP|hashimoto": [34.32, 135.62], "JP|hanyu": [36.17, 139.53], "JP|hanno": [35.85, 139.32], "JP|handa": [34.88, 136.93], "JP|hamamatsu": [34.7, 137.73], "JP|hamakita": [34.8, 137.78], "JP|hadano": [35.37, 139.22], "JP|hachioji": [35.66, 139.32], "JP|omihachiman": [35.13, 136.1], "JP|gyoda": [36.14, 139.46], "JP|gushikawa": [26.36, 127.87], "JP|gotenba": [35.32, 138.94], "JP|ginowan": [26.26, 127.76], "JP|gifu shi": [35.42, 136.76], "JP|gamagori": [34.83, 137.23], "JP|futtsu": [35.31, 139.82], "JP|honcho": [35.7, 139.99], "JP|fukuyama": [34.48, 133.37], "JP|fukuroi": [34.75, 137.92], "JP|fukuoka": [33.6, 130.42], "JP|fukui shi": [36.06, 136.22], "JP|fukuchiyama": [35.3, 135.12], "JP|fukayacho": [36.2, 139.28], "JP|fujisawa": [35.35, 139.48], "JP|fujioka": [36.25, 139.07], "JP|fujinomiya": [35.22, 138.62], "JP|fujieda": [34.87, 138.27], "JP|fuji": [35.17, 138.68], "JP|fuchucho": [34.57, 133.24], "JP|daitocho": [34.71, 135.62], "JP|chofu": [35.66, 139.55], "JP|chiryu": [35, 137.03], "JP|chino": [35.99, 138.15], "JP|chikushino shi": [33.5, 130.52], "JP|chigasaki": [35.34, 139.4], "JP|chichibu": [35.99, 139.08], "JP|beppu": [33.28, 131.5], "JP|ashiya": [34.73, 135.3], "JP|ashikaga": [36.33, 139.45], "JP|anjo": [34.96, 137.08], "JP|anan": [33.92, 134.65], "JP|amagasaki": [34.72, 135.42], "JP|ageoshimo": [35.97, 139.61], "JP|okinawa": [26.34, 127.8], "JP|hasuda": [35.97, 139.65], "JP|kamifukuoka": [35.87, 139.51], "JP|sayama": [35.85, 139.41], "JP|fussa": [35.74, 139.32], "JP|asaka": [35.8, 139.6], "JP|wako": [35.79, 139.62], "JP|shimotoda": [35.82, 139.69], "JP|kimitsu": [35.35, 139.87], "JP|miura": [35.14, 139.62], "JP|wakayama": [34.23, 135.17], "JP|uwajima": [33.22, 132.56], "JP|saijo": [33.92, 133.18], "JP|matsuyama": [33.84, 132.77], "JP|yotsukaido": [35.65, 140.17], "JP|yonezawa": [37.91, 140.12], "JP|yamagata": [38.23, 140.37], "JP|yachimata": [35.65, 140.32], "JP|ushiku": [35.97, 140.13], "JP|tsukuba": [36.2, 140.1], "JP|toride": [35.9, 140.08], "JP|togane": [35.55, 140.37], "JP|tendo": [38.35, 140.37], "JP|sukagawa": [37.28, 140.38], "JP|shiroi": [35.8, 140.07], "JP|shiogama": [38.32, 141.03], "JP|sendai": [38.27, 140.87], "JP|sakura": [35.72, 140.23], "JP|ryugasaki": [35.9, 140.18], "JP|otawara": [36.87, 140.03], "JP|oami": [35.52, 140.32], "JP|narita": [35.78, 140.32], "JP|moriya": [35.93, 140], "JP|morioka": [39.7, 141.15], "JP|mooka": [36.43, 140.02], "JP|mobara": [35.43, 140.3], "JP|mizusawa": [39.13, 141.13], "JP|miyako": [39.65, 141.94], "JP|mito": [36.35, 140.45], "JP|kuroiso": [36.97, 140.05], "JP|koriyama": [37.4, 140.38], "JP|kitakami": [39.28, 141.12], "JP|kitaibaraki": [36.79, 140.75], "JP|katsuta": [36.38, 140.53], "JP|katori shi": [35.9, 140.5], "JP|iwaki": [37.05, 140.88], "JP|ishioka": [36.18, 140.27], "JP|ishinomaki": [38.42, 141.3], "JP|ichinoseki": [38.92, 141.13], "JP|ichihara": [35.52, 140.08], "JP|hitachi": [36.6, 140.65], "JP|hanamaki": [39.38, 141.12], "JP|furukawa": [38.57, 140.96], "JP|fukushima": [37.75, 140.47], "JP|chiba": [35.6, 140.12], "JP|akita": [39.72, 140.12], "JP|abiko": [35.87, 140.02], "JP|tomakomai": [42.64, 141.6], "JP|sapporo": [43.07, 141.35], "JP|otaru": [43.19, 141], "JP|odate": [40.27, 140.56], "JP|obihiro": [42.92, 143.2], "JP|noshiro": [40.21, 140.03], "JP|muroran": [42.32, 140.99], "JP|kushiro": [42.98, 144.37], "JP|kitami": [43.8, 143.89], "JP|iwamizawa": [43.2, 141.76], "JP|ishikari": [43.24, 141.35], "JP|kitahiroshima": [42.98, 141.57], "JP|hirosaki": [40.59, 140.47], "JP|hakodate": [41.78, 140.74], "JP|hachinohe": [40.5, 141.5], "JP|ebetsu": [43.11, 141.55], "JP|chitose": [42.82, 141.65], "JP|asahikawa": [43.77, 142.36], "JP|aomori": [40.82, 140.73], "JP|nanto shi": [36.57, 136.91], "JP|neyagawa": [34.77, 135.63], "JP|hitachi naka": [36.4, 140.53], "JP|onojo": [33.54, 130.48], "JP|minokamo": [35.48, 137.02], "JP|joetsu": [37.15, 138.24], "JP|saitama": [35.91, 139.66], "JP|higashimurayama": [35.75, 139.47], "JP|arashiyama": [35.01, 135.68], "JP|dazaifu": [33.51, 130.52], "JP|kamigyo ku": [35.03, 135.76], "JP|kuwana": [35.05, 136.67], "KE|thika": [-1.03, 37.07], "KE|nyeri": [-0.42, 36.95], "KE|nakuru": [-0.31, 36.07], "KE|nairobi": [-1.28, 36.82], "KE|mombasa": [-4.05, 39.66], "KE|malindi": [-3.22, 40.12], "KE|kitale": [1.02, 35.01], "KE|kisumu": [-0.1, 34.76], "KE|kapenguria": [1.24, 35.11], "KE|kakamega": [0.28, 34.75], "KE|garissa": [-0.45, 39.65], "KE|eldoret": [0.52, 35.27], "KE|busia": [0.46, 34.11], "KE|bungoma": [0.56, 34.56], "KG|tokmok": [42.84, 75.3], "KG|osh": [40.53, 72.8], "KG|naryn": [41.43, 75.99], "KG|karakol": [42.49, 78.39], "KG|kara balta": [42.81, 73.85], "KG|jalal abad": [40.93, 73], "KG|bishkek": [42.87, 74.59], "KH|phnom penh": [11.56, 104.92], "KH|ta khmau": [11.48, 104.95], "KH|takeo": [10.99, 104.78], "KH|siem reap": [13.36, 103.86], "KH|pursat": [12.54, 103.92], "KH|paoy paet": [13.66, 102.56], "KH|sihanoukville": [10.61, 103.53], "KH|kampong chhnang": [12.25, 104.67], "KH|kampong cham": [11.99, 105.46], "KH|battambang": [13.1, 103.2], "KP|wonsan": [39.15, 127.44], "KP|sunch on": [39.43, 125.93], "KP|songnim": [38.75, 125.65], "KP|sariwon": [38.51, 125.76], "KP|pyongyang": [39.03, 125.75], "KP|p yongsong": [39.25, 125.87], "KP|ongjin": [37.93, 125.36], "KP|namp o": [38.74, 125.41], "KP|kaesong": [37.97, 126.55], "KP|hungnam": [39.83, 127.62], "KP|hamhung": [39.92, 127.54], "KP|haeju": [38.04, 125.71], "KP|chaeryong up": [38.4, 125.62], "KP|anju": [39.62, 125.66], "KP|yuktae dong": [40.02, 128.16], "KP|uiju": [40.2, 124.53], "KP|sinuiju": [40.1, 124.4], "KP|rajin": [42.26, 130.28], "KP|manp o": [41.15, 126.29], "KP|kilju": [40.96, 129.33], "KP|kanggye": [40.97, 126.59], "KP|hyesan dong": [41.4, 128.19], "KP|hyesan": [41.4, 128.18], "KP|hongwon": [40.03, 127.96], "KP|chongjin": [41.8, 129.78], "KR|eisen": [36.82, 128.63], "KR|yangsan": [35.34, 129.03], "KR|yangp yong": [37.49, 127.49], "KR|yangju": [37.83, 127.06], "KR|wonju": [37.35, 127.95], "KR|wanju": [35.85, 127.15], "KR|ulsan": [35.54, 129.32], "KR|uijeongbu si": [37.74, 127.05], "KR|daejeon": [36.35, 127.38], "KR|daegu": [35.87, 128.59], "KR|boryeong": [36.35, 126.6], "KR|suwon": [37.29, 127.01], "KR|suncheon": [34.95, 127.49], "KR|seoul": [37.57, 126.98], "KR|seosan": [36.78, 126.45], "KR|sokcho": [38.21, 128.59], "KR|sangju": [36.42, 128.16], "KR|busan": [35.1, 129.03], "KR|bucheon si": [37.5, 126.78], "KR|pohang": [36.03, 129.36], "KR|osan": [37.15, 127.07], "KR|asan": [36.78, 127], "KR|okcheon": [36.3, 127.57], "KR|kosong": [38.38, 128.47], "KR|nangen": [35.41, 127.39], "KR|mungyeong": [36.59, 128.2], "KR|muan": [34.99, 126.48], "KR|mokpo": [34.81, 126.39], "KR|miryang": [35.49, 128.75], "KR|masan": [35.13, 126.83], "KR|gyeongsan si": [35.82, 128.74], "KR|gyeongju": [35.84, 129.21], "KR|kwangyang": [34.98, 127.59], "KR|gwangju": [35.15, 126.92], "KR|guri si": [37.6, 127.14], "KR|gunsan": [35.98, 126.71], "KR|gumi": [36.11, 128.34], "KR|goyang si": [37.66, 126.84], "KR|gongju": [36.46, 127.12], "KR|kyosai": [34.85, 128.59], "KR|koch ang": [35.43, 126.7], "KR|kimhae": [35.23, 128.88], "KR|gimcheon": [36.12, 128.12], "KR|gapyeong": [37.83, 127.51], "KR|gangneung": [37.75, 128.87], "KR|iksan": [35.94, 126.95], "KR|incheon": [37.46, 126.71], "KR|icheon si": [37.28, 127.44], "KR|hwasun": [35.06, 126.99], "KR|hwaseong si": [37.21, 126.82], "KR|hongseong": [36.6, 126.67], "KR|hongch on": [37.69, 127.89], "KR|chuncheon": [37.87, 127.73], "KR|jeonju": [35.82, 127.15], "KR|cheongju si": [36.64, 127.49], "KR|cheonan": [36.81, 127.15], "KR|chinju": [35.19, 128.08], "KR|chinch on": [36.86, 127.44], "KR|jeju city": [33.51, 126.52], "KR|changwon": [35.23, 128.68], "KR|anyang si": [37.39, 126.93], "KR|anseong": [37.01, 127.27], "KR|ansan si": [37.32, 126.82], "KR|andong": [36.57, 128.72], "KR|sinhyeon": [34.88, 128.63], "KR|yeosu": [34.76, 127.66], "KR|tonghae": [37.54, 129.11], "KR|pubal": [37.29, 127.51], "KR|seongnam si": [37.44, 127.14], "KR|hanam": [37.54, 127.21], "KR|hwado": [37.65, 127.31], "KR|namyangju": [37.64, 127.21], "KR|ungsang": [35.41, 129.17], "KR|wabu": [37.59, 127.22], "KR|naeso": [35.25, 128.52], "KR|hwawon": [35.8, 128.5], "KR|kwangmyong": [37.48, 126.87], "KR|sinan": [34.83, 126.11], "KR|seogwipo": [33.25, 126.56], "KR|changnyeong": [35.54, 128.5], "KR|sejong": [36.59, 127.29], "KR|jeongeup": [35.6, 126.92], "KR|yeongam": [34.8, 126.7], "KW|hawalli": [29.33, 48.03], "KW|as salimiyah": [29.33, 48.08], "KW|ar rumaythiyah": [29.31, 48.07], "KW|ar riqqah": [29.15, 48.09], "KW|kuwait city": [29.37, 47.98], "KW|al fahahil": [29.08, 48.13], "KW|al farwaniyah": [29.28, 47.96], "KW|al ahmadi": [29.08, 48.08], "KW|sabah as salim": [29.26, 48.06], "KZ|zhanaozen": [43.34, 52.86], "KZ|oral": [51.23, 51.37], "KZ|qulsary": [46.95, 54.02], "KZ|karagandy": [49.8, 73.1], "KZ|atyrau": [47.12, 51.88], "KZ|aktobe": [50.28, 57.21], "KZ|aktau": [43.65, 51.17], "KZ|zhezqazghan": [47.78, 67.77], "KZ|taraz": [42.9, 71.37], "KZ|turkestan": [43.3, 68.25], "KZ|temirtau": [50.05, 72.96], "KZ|taldykorgan": [45.02, 78.37], "KZ|shymkent": [42.3, 69.6], "KZ|semey": [50.43, 80.27], "KZ|sarkand": [45.41, 79.92], "KZ|rudnyy": [52.97, 63.12], "KZ|kyzylorda": [44.85, 65.51], "KZ|kostanay": [53.21, 63.62], "KZ|petropavl": [54.87, 69.15], "KZ|pavlodar": [52.28, 76.97], "KZ|ust kamenogorsk": [49.97, 82.61], "KZ|baikonur": [45.62, 63.32], "KZ|ridder": [50.34, 83.51], "KZ|kokshetau": [53.28, 69.4], "KZ|kentau": [43.52, 68.5], "KZ|ekibastuz": [51.72, 75.32], "KZ|balqash": [46.85, 75], "KZ|nur sultan": [51.18, 71.45], "KZ|almaty": [43.26, 76.93], "LA|vientiane": [17.97, 102.6], "LA|savannakhet": [16.57, 104.76], "LA|pakse": [15.12, 105.8], "LA|thakhek": [17.41, 104.83], "LB|zahle": [33.85, 35.9], "LB|tripoli": [34.43, 35.84], "LB|tyre": [33.27, 35.19], "LB|sidon": [33.56, 35.37], "LB|ra s bayrut": [33.9, 35.48], "LB|jounieh": [33.98, 35.62], "LB|habbouch": [33.41, 35.48], "LB|beirut": [33.89, 35.5], "LB|nabatiye et tahta": [33.38, 35.48], "LB|ghazieh": [33.52, 35.37], "LK|vavuniya": [8.75, 80.5], "LK|valvedditturai": [9.82, 80.17], "LK|trincomalee": [8.58, 81.23], "LK|point pedro": [9.82, 80.23], "LK|pita kotte": [6.89, 79.9], "LK|negombo": [7.21, 79.84], "LK|dehiwala mount lavinia": [6.84, 79.87], "LK|moratuwa": [6.77, 79.88], "LK|matara": [5.95, 80.54], "LK|maharagama": [6.85, 79.93], "LK|sri jayewardenepura kotte": [6.88, 79.91], "LK|kotikawatta": [6.93, 79.91], "LK|kolonnawa": [6.93, 79.88], "LK|katunayaka": [7.17, 79.89], "LK|kandy": [7.29, 80.63], "LK|kalmunai": [7.41, 81.83], "LK|jaffna": [9.67, 80.01], "LK|hendala": [6.99, 79.88], "LK|galle": [6.05, 80.21], "LK|dambulla": [7.86, 80.65], "LK|colombo": [6.94, 79.85], "LK|batticaloa": [7.71, 81.69], "LK|battaramulla south": [6.9, 79.92], "LK|anuradhapura": [8.31, 80.41], "LR|monrovia": [6.3, -10.8], "LS|maseru": [-29.32, 27.48], "LS|mafeteng": [-29.82, 27.24], "LT|vilnius": [54.69, 25.28], "LT|siauliai": [55.93, 23.32], "LT|panevezys": [55.73, 24.35], "LT|klaipeda": [55.71, 21.14], "LT|kaunas": [54.9, 23.91], "LT|alytus": [54.4, 24.04], "LT|dainava kaunas": [54.92, 23.97], "LT|eiguliai": [54.93, 23.93], "LU|luxembourg": [49.61, 6.13], "LV|riga": [56.95, 24.11], "LV|liepaja": [56.5, 21.01], "LV|jurmala": [56.97, 23.77], "LV|jelgava": [56.65, 23.71], "LV|daugavpils": [55.88, 26.53], "LY|tobruk": [32.09, 23.95], "LY|darnah": [32.77, 22.64], "LY|benghazi": [32.11, 20.07], "LY|al marj": [32.49, 20.83], "LY|al bayda": [32.76, 21.76], "LY|ajdabiya": [30.76, 20.23], "LY|zliten": [32.47, 14.57], "LY|yafran": [32.06, 12.53], "LY|tarhuna": [32.44, 13.63], "LY|tripoli": [32.89, 13.19], "LY|tagiura": [32.88, 13.35], "LY|sirte": [31.21, 16.59], "LY|sabratah": [32.79, 12.49], "LY|sabha": [27.04, 14.43], "LY|misratah": [32.38, 15.09], "LY|zawiya": [32.75, 12.73], "LY|gharyan": [32.17, 13.02], "LY|az zawiyah": [32.76, 12.73], "LY|al ajaylat": [32.76, 12.38], "LY|al khums": [32.65, 14.26], "LY|al jadid": [27.05, 14.4], "MA|youssoufia": [32.25, -8.53], "MA|tiznit": [29.7, -9.73], "MA|tirhanimine": [35.24, -3.95], "MA|tiflet": [33.89, -6.31], "MA|tetouan": [35.58, -5.37], "MA|temara": [33.93, -6.91], "MA|taza": [34.21, -4.01], "MA|taroudant": [30.47, -8.88], "MA|taourirt": [34.41, -2.9], "MA|tan tan": [28.44, -11.1], "MA|tangier": [35.77, -5.8], "MA|sidi slimane": [34.26, -5.93], "MA|sidi qacem": [34.22, -5.71], "MA|settat": [33, -7.62], "MA|sefrou": [33.83, -4.83], "MA|sale": [34.05, -6.8], "MA|safi": [32.3, -9.24], "MA|rabat": [34.01, -6.83], "MA|oulad teima": [30.39, -9.21], "MA|oujda angad": [34.68, -1.91], "MA|oued zem": [32.86, -6.57], "MA|ouezzane": [34.8, -5.58], "MA|ouarzazat": [30.92, -6.89], "MA|nador": [35.17, -2.93], "MA|mohammedia": [33.69, -7.38], "MA|meknes": [33.89, -5.55], "MA|marrakesh": [31.63, -8], "MA|larache": [35.19, -6.16], "MA|ksar el kebir": [35, -5.9], "MA|khouribga": [32.88, -6.91], "MA|khenifra": [32.93, -5.66], "MA|kenitra": [34.26, -6.58], "MA|ifrane": [33.53, -5.11], "MA|guercif": [34.23, -3.35], "MA|guelmim": [28.99, -10.06], "MA|fnidek": [35.85, -5.36], "MA|al fqih ben calah": [32.5, -6.69], "MA|fes al bali": [34.07, -4.95], "MA|fes": [34.03, -5], "MA|essaouira": [31.51, -9.77], "MA|el jadid": [33.26, -8.51], "MA|casablanca": [33.59, -7.61], "MA|berkane": [34.92, -2.32], "MA|beni mellal": [32.34, -6.35], "MA|berrechid": [33.27, -7.59], "MA|khemisset": [33.82, -6.07], "MA|al hoceima": [35.25, -3.94], "MA|agadir": [30.42, -9.6], "MA|errachidia": [31.93, -4.43], "MA|dakhla": [30.41, -9.56], "MA|sale al jadida": [34, -6.74], "MD|tiraspol": [46.84, 29.63], "MD|ribnita": [47.77, 29.01], "MD|chisinau": [47.01, 28.86], "MD|bender": [46.83, 29.48], "MD|balti": [47.76, 27.93], "ME|podgorica": [42.44, 19.26], "ME|niksic": [42.77, 18.94], "MG|toamasina": [-18.15, 49.4], "MG|toliara": [-23.35, 43.67], "MG|mahajanga": [-15.72, 46.32], "MG|fianarantsoa": [-21.45, 47.09], "MG|antsiranana": [-12.32, 49.29], "MG|antsirabe": [-19.87, 47.03], "MG|antanifotsy": [-19.65, 47.32], "MG|antananarivo": [-18.91, 47.54], "MG|amparafaravola": [-17.59, 48.22], "MG|ambovombe": [-25.18, 46.09], "MG|ambilobe": [-13.2, 49.05], "MK|veles": [41.72, 21.78], "MK|tetovo": [42.01, 20.97], "MK|skopje": [42, 21.43], "MK|prilep": [41.35, 21.56], "MK|ohrid": [41.12, 20.8], "MK|kumanovo": [42.13, 21.71], "MK|gostivar": [41.8, 20.91], "MK|bitola": [41.03, 21.33], "MK|cair": [42.02, 21.44], "MK|kisela voda": [41.95, 21.5], "ML|sikasso": [11.32, -5.67], "ML|segou": [13.43, -6.22], "ML|mopti": [14.48, -4.18], "ML|markala": [13.7, -6.07], "ML|koutiala": [12.39, -5.46], "ML|kayes": [14.45, -11.44], "ML|gao": [16.27, -0.04], "ML|bamako": [12.65, -8], "MM|yenangyaung": [20.47, 94.87], "MM|yamethin": [20.43, 96.14], "MM|taungoo": [18.94, 96.43], "MM|thongwa": [16.76, 96.52], "MM|thayetmyo": [19.32, 95.18], "MM|thaton": [16.92, 97.37], "MM|tharyarwady": [17.65, 95.79], "MM|dawei": [14.08, 98.19], "MM|taunggyi": [20.79, 97.04], "MM|taungdwingyi": [20.01, 95.55], "MM|tachilek": [20.45, 99.88], "MM|syriam": [16.77, 96.25], "MM|sittwe": [20.15, 92.9], "MM|shwebo": [22.57, 95.7], "MM|sagaing": [21.88, 95.98], "MM|yangon": [16.81, 96.16], "MM|pyinmana": [19.74, 96.21], "MM|pyay": [18.82, 95.22], "MM|pyapon": [16.29, 95.68], "MM|bago": [17.34, 96.48], "MM|pakokku": [21.33, 95.08], "MM|hpa an": [16.89, 97.63], "MM|nyaunglebin": [17.95, 96.72], "MM|myitkyina": [25.38, 97.4], "MM|myingyan": [21.46, 95.39], "MM|mudon": [16.26, 97.72], "MM|mawlamyine": [16.49, 97.63], "MM|monywa": [22.11, 95.14], "MM|mogok": [22.92, 96.51], "MM|minbu": [20.18, 94.88], "MM|myeik": [12.44, 98.6], "MM|meiktila": [20.88, 95.86], "MM|pyin oo lwin": [22.04, 96.46], "MM|maubin": [16.73, 95.65], "MM|mandalay": [21.97, 96.08], "MM|magway": [20.15, 94.93], "MM|lashio": [22.94, 97.75], "MM|kyaukse": [21.61, 96.14], "MM|kyaiklat": [16.45, 95.72], "MM|kawthoung": [9.98, 98.55], "MM|kanbe": [16.71, 96], "MM|hinthada": [17.65, 95.46], "MM|chauk": [20.9, 94.82], "MM|bogale": [16.29, 95.4], "MM|pathein": [16.78, 94.73], "MM|myaydo": [19.37, 95.22], "MM|nay pyi taw": [19.75, 96.13], "MM|kyain seikgyi township": [15.82, 98.25], "MN|ulan bator": [47.91, 106.88], "MN|erdenet": [49.03, 104.08], "MN|darhan": [49.49, 105.92], "MO|macau": [22.2, 113.55], "MQ|fort de france": [14.6, -61.07], "MR|nouakchott": [18.09, -15.98], "MR|nouadhibou": [20.94, -17.04], "MR|nema": [16.62, -7.26], "MR|kaedi": [16.15, -13.5], "MU|vacoas": [-20.3, 57.48], "MU|quatre bornes": [-20.26, 57.48], "MU|port louis": [-20.16, 57.5], "MU|curepipe": [-20.32, 57.53], "MU|beau bassin rose hill": [-20.23, 57.47], "MV|male": [4.18, 73.51], "MW|zomba": [-15.39, 35.32], "MW|mzuzu": [-11.47, 34.02], "MW|lilongwe": [-13.97, 33.79], "MW|blantyre": [-15.78, 35.01], "MX|cuauhtemoc": [19.45, -99.15], "MX|gonzalez": [22.83, -98.43], "MX|xicotencatl": [23, -98.94], "MX|san fernando": [24.85, -98.15], "MX|ciudad gustavo diaz ordaz": [26.23, -98.6], "MX|ciudad valles": [22, -99.01], "MX|el naranjo": [22.53, -99.33], "MX|zumpango": [19.8, -99.1], "MX|zumpango del rio": [17.65, -99.53], "MX|zongolica": [18.67, -97], "MX|santa maria zolotepec": [19.42, -99.49], "MX|zitlala": [17.69, -99.19], "MX|zimatlan de alvarez": [16.87, -96.78], "MX|zimapan": [20.74, -99.38], "MX|zempoala": [19.92, -98.67], "MX|villa zempoala": [19.44, -96.41], "MX|zaragoza": [19.77, -97.56], "MX|zaragoza de guadalupe": [19.15, -99.64], "MX|zacualtipan": [20.65, -98.66], "MX|zacatlan": [19.94, -97.96], "MX|zacatepec": [18.65, -99.19], "MX|zacapoaxtla": [19.87, -97.59], "MX|villa de zaachila": [16.95, -96.75], "MX|yehualtepec": [18.8, -97.66], "MX|yecapixtla": [18.88, -98.86], "MX|yautepec": [18.88, -99.07], "MX|yanga": [18.83, -96.8], "MX|yajalon": [17.17, -92.33], "MX|xoxocotla": [18.68, -99.25], "MX|xonacatlan": [19.41, -99.53], "MX|xocotla": [19.02, -97.1], "MX|xochitlan todos santos": [18.7, -97.78], "MX|xochitepec": [18.78, -99.23], "MX|xochimilco": [19.25, -99.1], "MX|xilitla": [21.39, -98.99], "MX|xicotepec de juarez": [20.28, -97.96], "MX|xico": [19.27, -98.95], "MX|x can": [20.86, -87.67], "MX|santa maria xadani": [16.36, -95.02], "MX|xaltianguis": [17.1, -99.72], "MX|xaltepec": [18.88, -97.61], "MX|xaloztoc": [19.41, -98.05], "MX|santa ana xalmimilulco": [19.21, -98.38], "MX|vista hermosa": [19.52, -99.22], "MX|alvaro obregon": [19.36, -99.2], "MX|villahermosa": [17.99, -92.93], "MX|gustavo adolfo madero": [19.49, -99.11], "MX|villa guerrero": [18.96, -99.64], "MX|villaflores": [16.23, -93.27], "MX|el triunfo": [17.92, -91.17], "MX|villa del carbon": [19.73, -99.46], "MX|ciudad cuauhtemoc": [22.18, -97.83], "MX|villa cuauhtemoc": [19.42, -99.56], "MX|villa corzo": [16.19, -93.27], "MX|villa comaltitlan": [15.21, -92.58], "MX|tesechoacan": [18.14, -95.66], "MX|veracruz": [19.18, -96.14], "MX|venustiano carranza": [19.44, -99.1], "MX|vega de alatorre": [20.03, -96.65], "MX|valle hermoso": [25.67, -97.81], "MX|valladolid": [20.69, -88.2], "MX|ursulo galvan": [22.73, -98.32], "MX|union hidalgo": [16.47, -94.83], "MX|uman": [20.88, -89.75], "MX|tzucacab": [20.07, -89.05], "MX|tzimol": [16.18, -92.19], "MX|tuzamapan": [19.4, -96.86], "MX|tuxtla": [16.76, -93.11], "MX|tuxtla chico": [14.94, -92.17], "MX|tuxpam de rodriguez cano": [20.96, -97.41], "MX|tulum": [20.21, -87.46], "MX|tultitlan de mariano escobedo": [19.65, -99.17], "MX|tultepec": [19.68, -99.13], "MX|tulcingo de valle": [18.04, -98.44], "MX|tulancingo": [20.08, -98.36], "MX|tula de allende": [20.05, -99.34], "MX|ciudad tula": [23, -99.71], "MX|santa rosa treinta": [18.7, -99.18], "MX|totolapan": [18.98, -98.92], "MX|san miguel topilejo": [19.2, -99.14], "MX|toluca": [19.29, -99.65], "MX|tolcayuca": [19.96, -98.92], "MX|tochtepec": [18.84, -97.82], "MX|tocatlan": [19.39, -98.03], "MX|tlayacapan": [18.96, -98.98], "MX|tlaxco": [19.61, -98.12], "MX|tlaxcoapan": [20.09, -99.22], "MX|san bernardino tlaxcalancingo": [19.03, -98.28], "MX|tlatlauquitepec": [19.85, -97.5], "MX|tlatenchi": [18.6, -99.19], "MX|tlaquiltenango": [18.63, -99.16], "MX|tlapanaloya": [19.94, -99.1], "MX|tlapa de comonfort": [17.55, -98.58], "MX|tlapacoyan": [19.96, -97.21], "MX|tlanchinol": [20.99, -98.66], "MX|tlanalapa": [19.82, -98.6], "MX|tlamacazapa": [18.5, -99.5], "MX|tlaltizapan": [18.69, -99.12], "MX|tlaltenango": [19.17, -98.34], "MX|tlalpan": [19.3, -99.16], "MX|tlalnepantla": [19.54, -99.2], "MX|tlalmanalco": [19.21, -98.8], "MX|tlalixtac de cabrera": [17.07, -96.65], "MX|tlahuelilpan": [20.13, -99.23], "MX|tlahuac": [19.29, -99.01], "MX|tlacotepec": [18.68, -97.66], "MX|tlacotalpan": [18.61, -95.66], "MX|tlacolula de matamoros": [16.95, -96.48], "MX|tlachichuca": [19.11, -97.42], "MX|tizimin": [21.14, -88.15], "MX|tizayuca": [19.84, -98.98], "MX|tixtla de guerrero": [17.57, -99.4], "MX|tixkokob": [21, -89.39], "MX|tila": [17.3, -92.43], "MX|tihuatlan": [20.71, -97.53], "MX|tierra colorada": [17.17, -99.53], "MX|ticul": [20.4, -89.54], "MX|santiago tianguistenco de galeana": [19.18, -99.47], "MX|tezontepec": [19.88, -98.82], "MX|teziutlan": [19.82, -97.36], "MX|texistepec": [17.89, -94.82], "MX|texcoco de mora": [19.51, -98.88], "MX|san gabriel tetzoyocan": [18.76, -97.7], "MX|tetepango": [20.1, -99.15], "MX|tetela del volcan": [18.89, -98.73], "MX|tequixquiac": [19.91, -99.14], "MX|tequisquiapan": [20.52, -99.89], "MX|san juan tepulco": [19.12, -97.99], "MX|cuautitlan izcalli": [19.64, -99.22], "MX|tepoztlan": [18.99, -99.1], "MX|tepotzotlan": [19.72, -99.22], "MX|tepetzintla": [21.16, -97.85], "MX|tepetlaoxtoc de hidalgo": [19.57, -98.82], "MX|tepetitla": [19.27, -98.38], "MX|tepeji del rio de ocampo": [19.9, -99.34], "MX|tepecoacuilco de trujano": [18.29, -99.46], "MX|tepeapulco": [19.79, -98.55], "MX|tepeaca": [18.97, -97.9], "MX|tepatlaxco de hidalgo": [19.08, -97.97], "MX|tepatepec": [20.25, -99.09], "MX|tepalcingo": [18.59, -98.85], "MX|teopisca": [16.54, -92.47], "MX|teoloyucan": [19.74, -99.18], "MX|teocelo": [19.39, -96.97], "MX|tenosique": [17.47, -91.42], "MX|tenango del aire": [19.16, -98.86], "MX|tenango de arista": [19.1, -99.59], "MX|tenancingo de degollado": [18.96, -99.59], "MX|tenabo": [20.04, -90.23], "MX|tempoal de sanchez": [21.52, -98.39], "MX|temozon": [20.8, -88.2], "MX|temoac": [18.77, -98.78], "MX|temixco": [18.85, -99.23], "MX|temax": [21.15, -88.94], "MX|temascalcingo": [19.92, -100], "MX|temascalapa": [19.83, -98.9], "MX|temamatla": [19.2, -98.87], "MX|teloloapan": [18.37, -99.87], "MX|tekit": [20.53, -89.33], "MX|tecax": [20.21, -89.29], "MX|tehuixtla": [18.56, -99.27], "MX|tehuacan": [18.46, -97.4], "MX|tecozautla": [20.53, -99.63], "MX|villa tecolutilla": [18.28, -93.33], "MX|tekoh": [20.74, -89.47], "MX|tecamachalco": [18.88, -97.73], "MX|tecali": [18.9, -97.97], "MX|teapa": [17.55, -92.95], "MX|teabo": [20.4, -89.28], "MX|taxco de alarcon": [18.55, -99.61], "MX|tatahuicapan": [18.25, -94.76], "MX|tapilula": [17.25, -93.02], "MX|tapachula": [14.9, -92.26], "MX|tantoyuca": [21.35, -98.23], "MX|tanquian de escobedo": [21.61, -98.66], "MX|tamulte de las sabanas": [18.16, -92.78], "MX|tamuin": [22.01, -98.78], "MX|tampico": [22.29, -97.88], "MX|tamiahua": [21.28, -97.45], "MX|tamazunchale": [21.26, -98.79], "MX|tamalin": [21.34, -97.81], "MX|tacotalpa": [17.6, -92.83], "MX|brisas barra de suchiate": [14.54, -92.22], "MX|suchiapa": [16.63, -93.1], "MX|sotuta": [20.6, -89.01], "MX|soto la marina": [23.77, -98.2], "MX|soteapan": [18.23, -94.87], "MX|soltepec": [19.12, -97.71], "MX|soledad de doblado": [19.05, -96.42], "MX|soconusco": [17.96, -94.88], "MX|simojovel de allende": [17.14, -92.71], "MX|seye": [20.84, -89.37], "MX|seybaplaya": [19.64, -90.69], "MX|sayula de aleman": [17.88, -94.96], "MX|san vicente tancuayalab": [21.72, -98.59], "MX|hueyotlipan": [18.89, -97.87], "MX|santo tomas chautla": [18.97, -98.15], "MX|santo domingo zanatepec": [16.48, -94.35], "MX|santo domingo tehuantepec": [16.32, -95.24], "MX|santo domingo petapa": [16.82, -95.14], "MX|santo domingo de guzman": [19.59, -99.78], "MX|santiago tuxtla": [18.47, -95.3], "MX|tetla": [19.44, -98.1], "MX|santiago suchilquitongo": [17.25, -96.88], "MX|pinotepa nacional": [16.34, -98.05], "MX|miahuatlan": [18.55, -97.44], "MX|santiago juxtlahuaca": [17.33, -98.01], "MX|jamiltepec": [16.28, -97.82], "MX|santiago de la pena": [20.95, -97.4], "MX|santiago alseseca": [18.85, -97.71], "MX|santiago acutzilapan": [19.79, -99.77], "MX|santiago acatlan": [18.99, -97.93], "MX|santiago tulantepec": [20.04, -98.36], "MX|santa rosalia": [27.34, -112.27], "MX|santa rita tlahuapan": [19.33, -98.58], "MX|santander jimenez": [24.22, -98.48], "MX|santa maria xonacatepec": [19.09, -98.1], "MX|santa maria texcalac": [19.42, -98.09], "MX|santa maria rayon": [19.15, -99.58], "MX|moyotzingo": [19.25, -98.4], "MX|santa maria magdalena cahuacan": [19.64, -99.41], "MX|santa maria la alta": [18.6, -97.66], "MX|santa maria ixtiyucan": [19.19, -97.81], "MX|santa maria huatulco": [15.83, -96.32], "MX|santa maria del tule": [17.05, -96.64], "MX|coronango": [19.12, -98.31], "MX|santa maria chimalhuacan": [19.42, -98.95], "MX|santa maria atzompa": [17.1, -96.78], "MX|santa maria atarasquillo": [19.33, -99.47], "MX|heroica ciudad de tlaxiaco": [17.27, -97.68], "MX|santa maria ajoloapan": [19.76, -98.96], "MX|santa maria citendeje": [19.78, -99.93], "MX|santa gertrudis": [19.73, -99.37], "MX|guillermo zuniga": [24.02, -99.2], "MX|santa cruz xoxocotlan": [17.03, -96.74], "MX|tecamac": [19.71, -98.97], "MX|santa cruz cuauhtenco": [19.25, -99.73], "MX|santa catarina yecahuizotl": [19.31, -98.96], "MX|pantelho": [17.01, -92.47], "MX|santa catarina juquila": [16.24, -97.29], "MX|santa catarina ayotzingo": [19.21, -98.93], "MX|santa catarina del monte": [19.48, -98.77], "MX|santa ana tlacotenco": [19.18, -99], "MX|santa ana nextlalpan": [19.74, -99.07], "MX|santa anita huiloac": [19.39, -98.14], "MX|santa ana hueytlalpan": [20.17, -98.31], "MX|santa ana chiautempan": [19.31, -98.19], "MX|santa ana ixtlahuatzingo santa ana": [18.97, -99.62], "MX|zinacatepec": [18.34, -97.25], "MX|san sebastian villanueva": [19.06, -97.72], "MX|san sebastian": [19.78, -99.06], "MX|huixcolotla": [18.92, -97.77], "MX|san salvador el seco": [19.13, -97.64], "MX|san salvador atenco": [19.55, -98.92], "MX|san rafael": [19.21, -98.76], "MX|villa de etla": [17.21, -96.8], "MX|san pedro tlanixco": [19.06, -99.65], "MX|san juan y san pedro tezompa": [19.21, -98.96], "MX|san pedro tapanatepec": [16.37, -94.19], "MX|san pedro pochutla": [15.75, -96.47], "MX|san pedro los banos": [19.63, -99.82], "MX|san pedro buenavista": [16.08, -93.12], "MX|san pedro arriba": [19.49, -99.56], "MX|san pablo villa de mitla": [16.92, -96.36], "MX|san pablo tecalco": [19.67, -98.96], "MX|san pablo huixtepec": [16.82, -96.78], "MX|san pablo huitzo": [17.28, -96.89], "MX|san pablo de las salinas": [19.67, -99.09], "MX|san pablo autopan": [19.36, -99.66], "MX|san pablo atlazalpan": [19.22, -98.91], "MX|apetatitlan antonio carbajal": [19.34, -98.18], "MX|san nicolas de los ranchos": [19.07, -98.49], "MX|san nicolas coatepec": [19.14, -99.43], "MX|san nicolas": [20.48, -99.94], "MX|zinacantepec": [19.28, -99.73], "MX|san miguel xoxtla": [19.17, -98.31], "MX|san miguel contla": [19.36, -98.13], "MX|san miguel panixtlahuaca": [16.26, -97.38], "MX|san miguel coatlinchan": [19.45, -98.87], "MX|chapultepec": [19.2, -99.56], "MX|san miguel canoa": [19.15, -98.1], "MX|san miguel ajusco": [19.22, -99.2], "MX|san miguel tenochtitlan": [19.76, -99.92], "MX|san matias tlalancaleca": [19.33, -98.5], "MX|san mateo xoloc": [19.71, -99.25], "MX|tlaixpan": [18.91, -97.74], "MX|mexicaltzingo": [19.21, -99.58], "MX|san mateo ixtacalco": [19.7, -99.17], "MX|san mateo del mar": [16.21, -94.98], "MX|san mateo atenco": [19.27, -99.53], "MX|san martin texmelucan de labastida": [19.28, -98.44], "MX|san martin de las piramides": [19.71, -98.84], "MX|san marcos tlacoyalco": [18.67, -97.6], "MX|san marcos": [16.8, -99.39], "MX|san marcos de leon": [19.42, -96.96], "MX|teolocholco": [19.24, -98.19], "MX|san luis acatlan": [16.81, -98.73], "MX|san lucas ojitlan": [18.06, -96.4], "MX|san lorenzo oyamel": [19.43, -99.58], "MX|san lorenzo chiautzingo": [19.2, -98.47], "MX|almecatla": [19.14, -98.24], "MX|san juan zitlaltepec": [19.81, -99.15], "MX|san juan xiutetelco": [19.8, -97.33], "MX|tianguismanalco": [18.98, -98.45], "MX|san juan tepa": [20.22, -99.07], "MX|teotihuacan": [19.69, -98.86], "MX|ixtenco": [19.25, -97.89], "MX|san juan ixtayopan": [19.23, -99], "MX|san juan del rio": [20.39, -100], "MX|san juan de las huertas": [19.25, -99.76], "MX|valle nacional": [17.78, -96.3], "MX|tuxtepec": [18.09, -96.13], "MX|san joaquin coapango": [19.54, -98.83], "MX|san jeronimo": [19.28, -99.59], "MX|san hipolito": [18.94, -97.87], "MX|san gregorio cuautzingo": [19.26, -98.86], "MX|san gaspar tonatico": [18.81, -99.67], "MX|san gabriel chilac": [18.33, -97.35], "MX|san francisco zacacalco": [19.93, -98.98], "MX|san francisco tlalcilalcalpan": [19.29, -99.77], "MX|san francisco tetlanohcan": [19.26, -98.16], "MX|san francisco telixtlahuaca": [17.3, -96.91], "MX|san francisco acuautla": [19.35, -98.86], "MX|teotlaltzingo": [19.23, -98.5], "MX|san felipe jalapa de diaz": [18.07, -96.54], "MX|villa mariano matamoros": [19.33, -98.38], "MX|san esteban tizatlan": [19.34, -98.21], "MX|san dionisio ocotepec": [16.8, -96.39], "MX|xochimanca": [19.49, -98.82], "MX|sanctorum": [19.1, -98.25], "MX|san pedro de los banos": [19.67, -99.84], "MX|san cristobal de las casas": [16.73, -92.64], "MX|san ciro de acosta": [21.65, -99.82], "MX|san carlos": [17.83, -92.53], "MX|san buenaventura": [19.3, -98.86], "MX|san bernardino": [19.48, -98.9], "MX|amaxac de guerrero": [19.35, -98.17], "MX|teontepec": [18.49, -97.53], "MX|san bartolo oxtotitlan": [19.62, -99.61], "MX|san bartolo del llano": [19.59, -99.74], "MX|san bartolo cuautlalpan": [19.82, -99.01], "MX|san antonio la isla": [19.16, -99.57], "MX|san andres tuxtla": [18.45, -95.21], "MX|san andres calpan": [19.1, -98.46], "MX|san agustin tlaxiaca": [20.12, -98.89], "MX|san agustin de las juntas": [17.01, -96.71], "MX|salto de agua": [17.55, -92.34], "MX|salina cruz": [16.18, -95.19], "MX|sabancuy": [18.97, -91.18], "MX|el rosario": [22.99, -105.86], "MX|juan rodriguez clara": [17.99, -95.4], "MX|rioverde": [21.93, -99.99], "MX|rio grande": [23.83, -103.03], "MX|rio frio de juarez": [19.35, -98.67], "MX|ciudad rio bravo": [25.99, -98.09], "MX|rio blanco": [18.83, -97.16], "MX|colonia rincon viejo": [16.89, -95.05], "MX|rinconada": [19.35, -96.57], "MX|reynosa": [26.08, -98.29], "MX|la resurreccion": [19.1, -98.13], "MX|reforma": [17.87, -93.15], "MX|rayon": [21.84, -99.64], "MX|grajales": [19.23, -97.8], "MX|rafael delgado": [18.81, -97.07], "MX|quechultenango": [17.41, -99.24], "MX|quecholac": [18.95, -97.66], "MX|putla villa de guerrero": [17.03, -97.93], "MX|puerto madero": [14.72, -92.42], "MX|puerto escondido": [15.87, -97.08], "MX|puente de ixtla": [18.61, -99.32], "MX|pueblo nuevo": [23.38, -105.38], "MX|puebla": [19.04, -98.2], "MX|progreso de alvaro obregon": [20.25, -99.19], "MX|progreso": [21.28, -89.66], "MX|progreso industrial": [19.64, -99.36], "MX|primero de mayo": [22.23, -97.82], "MX|poza rica de hidalgo": [20.53, -97.46], "MX|pomuch": [20.14, -90.17], "MX|polanco": [19.43, -99.2], "MX|playa vicente": [17.83, -95.81], "MX|playa del carmen": [20.63, -87.08], "MX|platon sanchez": [21.27, -98.37], "MX|piste": [20.7, -88.59], "MX|pinotepa de don luis": [16.43, -97.98], "MX|pijijiapan": [15.69, -93.21], "MX|piedras negras": [28.7, -100.52], "MX|pichucalco": [17.51, -93.12], "MX|peto": [20.13, -88.92], "MX|petaquillas": [17.49, -99.46], "MX|petalcingo": [17.23, -92.42], "MX|perote": [19.56, -97.24], "MX|paso de ovejas": [19.28, -96.44], "MX|paso del toro": [19.04, -96.14], "MX|paso del macho": [18.97, -96.72], "MX|paraiso": [18.4, -93.21], "MX|papantla de olarte": [20.45, -97.32], "MX|panuco": [22.05, -98.18], "MX|panotla": [19.32, -98.27], "MX|panaba": [21.3, -88.27], "MX|palmarito tochapan": [18.9, -97.64], "MX|palenque": [17.51, -91.98], "MX|pajapan": [18.26, -94.69], "MX|pachuquilla": [20.07, -98.7], "MX|pachuca de soto": [20.12, -98.73], "MX|ozumba de alzate": [19.04, -98.8], "MX|san pablo oztotepec": [19.19, -99.07], "MX|oxkutzkab": [20.31, -89.42], "MX|oxchuc": [16.79, -92.34], "MX|otumba": [19.7, -98.76], "MX|oteapan": [18, -94.67], "MX|san felipe orizatlan": [21.17, -98.61], "MX|orizaba": [18.85, -97.1], "MX|oriental": [19.38, -97.62], "MX|ometepec": [16.69, -98.41], "MX|oluta": [17.93, -94.9], "MX|olinala": [17.78, -98.74], "MX|ocozocoautla de espinosa": [16.76, -93.37], "MX|ocoyoacac": [19.27, -99.46], "MX|ocotlan de morelos": [16.79, -96.67], "MX|san francisco ocotlan": [19.13, -98.28], "MX|santa maria magdalena ocotitlan": [19.24, -99.62], "MX|ocosingo": [16.91, -92.09], "MX|ocampo": [21.65, -101.48], "MX|oaxtepec": [18.92, -98.96], "MX|oaxaca": [17.07, -96.72], "MX|nunkini": [20.4, -90.15], "MX|nuevo progreso": [26.06, -97.95], "MX|nueva villa de padilla": [24.05, -98.9], "MX|nuevo laredo": [27.48, -99.52], "MX|nopalucan": [19.22, -97.82], "MX|nogales": [31.31, -110.94], "MX|nicolas romero": [19.64, -99.31], "MX|necaxa": [20.21, -98.01], "MX|nealtican": [19.05, -98.43], "MX|naucalpan de juarez": [19.48, -99.24], "MX|naranjos": [21.35, -97.69], "MX|naolinco de victoria": [19.65, -96.87], "MX|nanchital de lazaro cardenas del rio": [18.07, -94.41], "MX|ciudad de nanacamilpa": [19.49, -98.54], "MX|nacajuca": [18.17, -93.02], "MX|muna": [20.49, -89.71], "MX|motul": [21.1, -89.28], "MX|motozintla": [15.37, -92.25], "MX|moralillo": [22.23, -97.91], "MX|mazatlan": [23.23, -106.41], "MX|montecillo": [19.46, -98.91], "MX|monte blanco": [18.97, -97.02], "MX|santiago momoxpan": [19.07, -98.27], "MX|mochitlan": [17.47, -99.37], "MX|san andres mixquic": [19.23, -98.96], "MX|mixquiahuala de juarez": [20.23, -99.21], "MX|misantla": [19.93, -96.85], "MX|miramar": [22.36, -97.9], "MX|mineral del monte": [20.14, -98.67], "MX|minatitlan": [18, -94.56], "MX|milpa alta": [19.19, -99.02], "MX|miahuatlan de porfirio diaz": [16.33, -96.6], "MX|miacatlan": [18.76, -99.36], "MX|metepec": [19.26, -99.6], "MX|merida": [20.98, -89.62], "MX|mecayapan": [18.22, -94.84], "MX|mecatlan": [20.21, -97.68], "MX|mazatecochco": [19.18, -98.19], "MX|mazatan": [14.86, -92.45], "MX|maxcanu": [20.58, -90], "MX|matias romero": [16.88, -95.04], "MX|heroica matamoros": [25.88, -97.5], "MX|martinez de la torre": [20.07, -97.06], "MX|mapastepec": [15.43, -92.9], "MX|manlio fabio altamirano": [19.09, -96.33], "MX|maltrata": [18.81, -97.28], "MX|malinalco": [18.95, -99.5], "MX|la magdalena tetela morelos": [19.05, -97.94], "MX|magdalena cuayucatepec": [18.55, -97.48], "MX|la magdalena chichicaspa": [19.41, -99.33], "MX|magdalena contreras": [19.33, -99.21], "MX|macuspana": [17.76, -92.6], "MX|macultepec": [18.15, -92.86], "MX|luis gil perez": [17.88, -93.07], "MX|reyes acozac": [19.78, -98.98], "MX|los reyes acaquilpan": [19.36, -98.98], "MX|los reyes de juarez": [18.95, -97.8], "MX|linares": [24.86, -99.57], "MX|libres": [19.47, -97.69], "MX|lerma": [19.8, -90.6], "MX|lerma de villada": [19.29, -99.51], "MX|lerdo de tejada": [18.63, -95.52], "MX|la trinitaria": [16.12, -92.05], "MX|las vigas de ramirez": [19.64, -97.1], "MX|las rosas": [16.37, -92.37], "MX|las margaritas": [16.31, -91.98], "MX|las choapas": [17.91, -94.1], "MX|las amilpas": [16.37, -94.62], "MX|magdalena atlicpac": [19.37, -98.95], "MX|la joya": [18.89, -99.12], "MX|la isla": [18.6, -96.15], "MX|la concordia": [16.12, -92.69], "MX|la concepcion de los banos": [19.68, -99.86], "MX|san antonio de la cal": [17.03, -96.7], "MX|kinchil": [20.92, -89.95], "MX|kanasin": [20.93, -89.56], "MX|juchitepec": [19.1, -98.88], "MX|juchitan de zaragoza": [16.44, -95.02], "MX|jose cardel": [19.37, -96.37], "MX|jonuta": [18.09, -92.14], "MX|jonacatepec": [18.68, -98.8], "MX|jojutla": [18.61, -99.18], "MX|jocotitlan": [19.71, -99.79], "MX|jiutepec": [18.88, -99.18], "MX|jiquipilas": [16.67, -93.65], "MX|jilotzingo": [19.87, -99.06], "MX|jilotepec de molina enriquez": [19.95, -99.53], "MX|jaumave": [23.41, -99.38], "MX|jaltocan": [21.13, -98.54], "MX|jaltipan de morelos": [17.97, -94.71], "MX|jaltepec": [20.12, -98.42], "MX|jaltenco": [19.75, -99.09], "MX|jalpan": [21.22, -99.47], "MX|jalpa de mendez": [18.18, -93.06], "MX|ex hacienda de xalpa": [19.82, -99.18], "MX|xalatlaco": [19.18, -99.42], "MX|jalapilla": [18.83, -97.09], "MX|xalapa de enriquez": [19.53, -96.92], "MX|jalapa": [16.5, -95.47], "MX|jalacingo": [19.8, -97.31], "MX|izucar de matamoros": [18.6, -98.46], "MX|izamal": [20.94, -89.02], "MX|ixtlahuaca de rayon": [19.57, -99.77], "MX|ixtepec": [16.56, -95.1], "MX|ixtapan de la sal": [18.84, -99.68], "MX|ixtapaluca": [19.32, -98.88], "MX|iztapalapa": [19.36, -99.06], "MX|ixtapa": [20.72, -105.2], "MX|ixtaczoquitlan": [18.85, -97.06], "MX|iztacalco": [19.4, -99.1], "MX|ixmiquilpan": [20.48, -99.22], "MX|ixhuatlan del cafe": [19.05, -96.98], "MX|san francisco ixhuatan": [16.35, -94.48], "MX|isla mujeres": [21.23, -86.73], "MX|isla aguada": [18.79, -91.49], "MX|villa independencia": [20.06, -97.05], "MX|iguala de la independencia": [18.35, -99.54], "MX|itzincab palomeque": [20.92, -89.7], "MX|hunucma": [21.02, -89.88], "MX|huixtla": [15.14, -92.46], "MX|huixquilucan de degollado": [19.36, -99.35], "MX|ciudad de huitzuco": [18.3, -99.33], "MX|huitzila": [19.81, -98.96], "MX|huimanguillo": [17.83, -93.39], "MX|huichapan": [20.38, -99.65], "MX|hueytamalco": [19.94, -97.29], "MX|hueyapan": [18.89, -98.68], "MX|huejutla de reyes": [21.14, -98.42], "MX|huejotzingo": [19.16, -98.41], "MX|huehuetoca": [19.83, -99.2], "MX|huehuetan": [15.02, -92.38], "MX|huayacocotla": [20.54, -98.48], "MX|huautla de jimenez": [18.13, -96.84], "MX|huauchinango": [20.17, -98.05], "MX|huatusco": [19.15, -96.97], "MX|huamuxtitlan": [17.8, -98.56], "MX|hualahuises": [24.88, -99.67], "MX|ciudad de huajuapan de leon": [17.81, -97.78], "MX|hopelchen": [19.75, -89.84], "MX|homun": [20.74, -89.28], "MX|hecelchakan": [20.18, -90.13], "MX|halacho": [20.48, -90.08], "MX|hacienda blanca": [17.14, -96.78], "MX|gutierrez zamora": [20.45, -97.09], "MX|ciudad general teran": [25.26, -99.68], "MX|comalapa": [15.66, -92.14], "MX|frontera": [26.93, -101.45], "MX|fortin de las flores": [18.91, -97], "MX|filomeno mata": [20.2, -97.7], "MX|felipe carrillo puerto": [19.58, -88.05], "MX|ezequiel montes": [20.66, -99.9], "MX|espita": [21.01, -88.31], "MX|el espinal": [16.49, -95.04], "MX|esperanza": [27.58, -109.93], "MX|escuintla": [15.32, -92.66], "MX|escarcega": [18.61, -90.75], "MX|villa emilio carranza": [19.97, -96.61], "MX|emiliano zapata": [18.84, -99.18], "MX|el tejar": [19.07, -96.16], "MX|el ocotito": [17.25, -99.52], "MX|ciudad mante": [22.74, -98.97], "MX|el llano": [20.07, -99.32], "MX|el higo": [21.77, -98.45], "MX|el castillo": [19.55, -96.86], "MX|el bosque": [17.06, -92.72], "MX|ejutla de crespo": [16.57, -96.73], "MX|ecatzingo de hidalgo": [18.96, -98.75], "MX|ecatepec de morelos": [19.6, -99.06], "MX|ebano": [22.22, -98.38], "MX|dzitbalche": [20.32, -90.06], "MX|dzilam gonzalez": [21.28, -88.93], "MX|dzidzantun": [21.25, -89.04], "MX|doxey": [20.09, -99.24], "MX|domingo arenas": [19.14, -98.46], "MX|cunduacan": [18.07, -93.17], "MX|cuitlahuac": [18.81, -96.72], "MX|cuilapan de guerrero": [16.98, -96.78], "MX|cuetzalan": [20.02, -97.52], "MX|cuernavaca": [18.93, -99.23], "MX|cuautlapan": [18.88, -97.02], "MX|cuautlancingo": [19.09, -98.27], "MX|cuautla": [18.81, -98.94], "MX|santiago cuautlalpan": [19.43, -98.9], "MX|cuautitlan": [19.67, -99.18], "MX|cuautepec de hinojosa": [20.04, -98.31], "MX|cuapiaxtla de madero": [18.92, -97.82], "MX|cuapiaxtla": [19.3, -97.77], "MX|cuanala": [19.11, -98.33], "MX|cuajinicuilapa": [16.47, -98.41], "MX|delegacion cuajimalpa de morelos": [19.37, -99.29], "MX|cuacnopalan": [18.82, -97.51], "MX|cruz grande": [16.72, -99.12], "MX|cozumel": [20.5, -86.94], "MX|coyutla": [20.25, -97.66], "MX|coyotepec": [19.78, -99.21], "MX|coyoacan": [19.35, -99.16], "MX|coxcatlan": [18.27, -97.15], "MX|cosoleacaque": [18, -94.64], "MX|cosolapa": [18.6, -96.69], "MX|coscomatepec de bravo": [19.07, -97.05], "MX|cosamaloapan": [18.37, -95.8], "MX|cordoba": [18.88, -96.93], "MX|copoya": [16.71, -93.12], "MX|copalillo": [18.03, -99.04], "MX|copala": [16.61, -98.98], "MX|copainala": [17.09, -93.21], "MX|contla": [19.33, -98.17], "MX|conkal": [21.07, -89.52], "MX|comoapan": [18.41, -95.17], "MX|comitan": [16.25, -92.14], "MX|comalcalco": [18.26, -93.22], "MX|cocoyoc": [18.88, -98.98], "MX|cocotitlan": [19.23, -98.87], "MX|coatzintla": [20.49, -97.47], "MX|coatzacoalcos": [18.15, -94.44], "MX|coatetelco": [18.73, -99.33], "MX|coatepec harinas": [18.89, -99.72], "MX|coatepec": [19.45, -96.96], "MX|santa maria coatepec": [19.11, -97.59], "MX|san juan coajomulco": [19.75, -99.97], "MX|coacoatzintla": [19.65, -96.94], "MX|coacotla": [17.94, -94.67], "MX|coacalco": [19.63, -99.11], "MX|ciudad victoria": [23.74, -99.15], "MX|ciudad serdan": [18.99, -97.45], "MX|ciudad sahagun": [19.78, -98.57], "MX|ciudad pemex": [17.88, -92.48], "MX|ciudad nezahualcoyotl": [19.4, -99.01], "MX|ciudad miguel aleman": [26.4, -99.03], "MX|ciudad mendoza": [18.81, -97.18], "MX|ciudad madero": [22.27, -97.84], "MX|ciudad hidalgo": [19.69, -100.55], "MX|ciudad fernandez": [21.94, -100.01], "MX|mexico city": [19.43, -99.13], "MX|ciudad del maiz": [22.4, -99.6], "MX|ciudad del carmen": [18.65, -91.83], "MX|ciudad camargo": [26.31, -98.83], "MX|citlaltepec": [21.33, -97.88], "MX|cintalapa de figueroa": [16.68, -93.72], "MX|chontalpa": [17.67, -93.48], "MX|san pedro chochula": [19.26, -99.49], "MX|cholula": [19.06, -98.3], "MX|cholul": [21.04, -89.56], "MX|chocaman": [19.01, -97.03], "MX|chinampa de gorostiza": [21.36, -97.73], "MX|chinameca": [18.02, -94.68], "MX|china": [25.7, -99.23], "MX|san francisco chimalpa": [19.44, -99.34], "MX|chilpancingo": [17.55, -99.51], "MX|chilon": [17.11, -92.27], "MX|chilapa de alvarez": [17.6, -99.17], "MX|chinautla": [19.82, -97.39], "MX|chignahuapan": [19.84, -98.03], "MX|chietla": [18.52, -98.58], "MX|chicxulub puerto": [21.3, -89.6], "MX|chiconcuac": [19.56, -98.9], "MX|chicomuselo": [15.74, -92.28], "MX|chicoloapan": [19.42, -98.9], "MX|chichimila": [20.63, -88.22], "MX|chichihualco": [17.66, -99.68], "MX|chichen itza": [20.67, -88.57], "MX|chiautla de tapia": [18.3, -98.6], "MX|chiautla": [19.55, -98.88], "MX|chiapa de corzo": [16.71, -93.01], "MX|chetumal": [18.51, -88.3], "MX|chemax": [20.66, -87.94], "MX|chanal": [16.66, -92.26], "MX|champoton": [19.35, -90.72], "MX|chalco": [19.26, -98.9], "MX|chahuites": [16.29, -94.19], "MX|chahuite": [16.3, -94.18], "MX|cerro azul": [21.19, -97.74], "MX|ciudad cerralvo": [26.08, -99.62], "MX|celestun": [20.86, -90.4], "MX|caucel": [21.02, -89.7], "MX|catemaco": [18.42, -95.11], "MX|carlos a carrillo": [18.37, -95.75], "MX|cardenas": [18, -93.38], "MX|capulhuac de mirafuentes": [19.19, -99.47], "MX|cancun": [21.17, -86.85], "MX|campeche": [19.84, -90.53], "MX|camargo": [27.68, -105.17], "MX|san martin caltenco": [18.88, -97.82], "MX|calpulalpan": [19.59, -98.57], "MX|calkini": [20.37, -90.05], "MX|calixtlahuaca": [19.34, -99.69], "MX|calimaya": [19.16, -99.62], "MX|calderitas": [18.56, -88.26], "MX|cadereyta jimenez": [25.59, -100], "MX|cadereyta": [25.58, -99.98], "MX|san lorenzo cacaotepec": [17.13, -96.8], "MX|cacalomacan": [19.25, -99.71], "MX|cacalchen": [20.98, -89.23], "MX|cacahoatan": [14.99, -92.16], "MX|buenavista de cuellar": [18.46, -99.41], "MX|buctzotz": [21.2, -88.79], "MX|bochil": [17, -92.89], "MX|miguel bocanegra": [19.85, -99.11], "MX|boca del rio": [19.1, -96.1], "MX|berriozabal": [16.8, -93.27], "MX|belen": [17.79, -92.61], "MX|becal": [20.44, -90.03], "MX|banderilla": [19.59, -96.94], "MX|balancan": [17.81, -91.54], "MX|bajos del ejido": [16.96, -99.97], "MX|bachajon": [17.04, -92.19], "MX|bacalar": [18.68, -88.39], "MX|azcapotzalco": [19.49, -99.19], "MX|ayutla de los libres": [16.96, -99.1], "MX|ayapango": [19.13, -98.8], "MX|ayapa": [18.22, -93.11], "MX|ciudad ayala": [18.77, -98.98], "MX|axochiapan": [18.5, -98.75], "MX|atzacan": [18.91, -97.08], "MX|atoyatempan": [18.82, -97.91], "MX|atotonilco de tula": [20.01, -99.22], "MX|atotonilco el grande": [20.29, -98.67], "MX|atlixco": [18.91, -98.44], "MX|atliaca": [17.65, -99.37], "MX|atlautla": [19.02, -98.78], "MX|atlatlahucan": [18.93, -98.9], "MX|san bartolome atlatlahuca": [19.07, -99.61], "MX|atlacomulco de fabela": [19.8, -99.87], "MX|ciudad lopez mateos": [19.56, -99.26], "MX|atizapan": [19.25, -99.55], "MX|atitalaquia": [20.06, -99.22], "MX|atencingo": [18.51, -98.61], "MX|atempan": [19.84, -97.46], "MX|asuncion nochixtlan": [17.46, -97.23], "MX|asuncion ixtaltepec": [16.5, -95.06], "MX|apizaco": [19.41, -98.14], "MX|apaxtla de castrejon": [18.13, -99.93], "MX|apaxco de ocampo": [19.98, -99.17], "MX|san pedro apatlaco": [18.79, -98.96], "MX|apan": [19.71, -98.45], "MX|anton lizardo": [19.06, -95.99], "MX|angel r cabada": [18.6, -95.45], "MX|jaltenango de la paz": [15.87, -92.72], "MX|anenecuilco": [18.78, -98.99], "MX|anahuac": [27.24, -100.13], "MX|amozoc de mota": [19.05, -98.04], "MX|san miguel ameyalco": [19.31, -99.46], "MX|amecameca": [19.12, -98.77], "MX|amayuca": [18.72, -98.8], "MX|amatlan de los reyes": [18.85, -96.92], "MX|amacuzac": [18.6, -99.37], "MX|alvarado": [18.77, -95.76], "MX|altotonga": [19.77, -97.25], "MX|altepexi": [18.37, -97.3], "MX|altamirano": [16.73, -92.04], "MX|altamira": [22.39, -97.94], "MX|alpuyeca": [18.74, -99.26], "MX|almoloya del rio": [19.16, -99.49], "MX|allende": [18.16, -94.39], "MX|axtla de terrazas": [21.44, -98.88], "MX|aldama": [28.84, -105.91], "MX|villa aldama": [18.24, -93.35], "MX|alamo": [20.91, -97.68], "MX|akil": [20.27, -89.35], "MX|ajalpan": [18.38, -97.26], "MX|agua dulce": [18.14, -94.15], "MX|acultzingo": [18.72, -97.3], "MX|acuitlapilco": [19.27, -98.24], "MX|actopan": [20.27, -98.94], "MX|san lorenzo acopilco": [19.33, -99.33], "MX|acolman de netzahualcoyotl": [19.64, -98.91], "MX|acayucan": [17.95, -94.91], "MX|acayuca": [20.03, -98.84], "MX|acatzingo": [18.98, -97.78], "MX|acatlan de perez figueroa": [18.54, -96.61], "MX|acatlan de osorio": [18.2, -98.05], "MX|acapulco de juarez": [16.85, -99.91], "MX|acapetahua": [15.28, -92.69], "MX|acanceh": [20.81, -89.45], "MX|acamixtla": [18.57, -99.57], "MX|acambay": [19.96, -99.84], "MX|acala": [16.56, -92.8], "MX|acajete": [19.11, -97.95], "MX|san antonio acahualco": [19.27, -99.77], "MX|acacoyagua": [15.34, -92.68], "MX|abasolo": [20.45, -101.53], "MX|ajacuba": [20.09, -99.12], "MX|villa avila camacho": [20.39, -97.88], "MX|miraflores": [19.22, -98.81], "MX|concepcion jolalpan": [19.58, -98.85], "MX|valente diaz": [19.16, -96.22], "MX|galeana": [18.64, -99.21], "MX|santiago tlacotepec": [19.23, -99.67], "MX|san juan colorado": [16.46, -97.95], "MX|santos reyes nopala": [16.11, -97.14], "MX|bajos de chila": [15.92, -97.12], "MX|tamazulapam villa del progreso": [17.68, -97.57], "MX|teotitlan": [18.13, -97.07], "MX|tezonapa": [18.61, -96.68], "MX|temascal": [18.24, -96.4], "MX|isla soyaltepec": [18.2, -96.48], "MX|vicente camalote": [18.51, -96.53], "MX|tierra blanca": [18.45, -96.36], "MX|san jacinto amilpas": [17.1, -96.76], "MX|san antonino castillo velasco": [16.8, -96.68], "MX|santa maria jalapa del marques": [16.44, -95.44], "MX|san blas atempa": [16.33, -95.23], "MX|miguel hidalgo": [19.43, -99.2], "MX|quintin arauz": [18.37, -93.22], "MX|chichicapa": [18.26, -93.18], "MX|villa vicente guerrero": [19.12, -98.17], "MX|villa la venta": [18.1, -94.05], "MX|medellin y madero segunda seccion": [18.11, -92.85], "MX|rio viejo primera seccion": [17.94, -92.98], "MX|parilla": [17.92, -92.92], "MX|playas del rosario": [17.85, -92.93], "MX|rio de teapa": [17.78, -92.9], "MX|la curva": [17.87, -92.49], "MX|huitel": [20.17, -99.28], "MX|presas": [20.16, -99.25], "MX|cardonal": [20.06, -99.23], "MX|benito juarez": [19.37, -99.16], "MX|san benito xaltocan": [19.41, -98.17], "MX|zimatepec": [19.42, -98.16], "MX|san jose tetel": [19.43, -98.16], "MX|san luis apizaquito": [19.43, -98.12], "MX|san jose teacalco": [19.34, -98.06], "MX|san andres ahuashuatepec": [19.38, -98.11], "MX|san jose xicohtencatl": [19.35, -97.83], "MX|villa de el carmen tequexquitla": [19.32, -97.65], "MX|huamantla": [19.31, -97.93], "MX|ignacio zaragoza": [19.29, -97.92], "MX|zitlaltepec": [19.2, -97.91], "MX|tetlanohcan": [19.26, -98.16], "MX|xicohtzinco": [19.17, -98.23], "MX|la magdalena tlaltelulco": [19.28, -98.2], "MX|santa maria ixtulco": [19.33, -98.21], "MX|san juan huactzinco": [19.23, -98.25], "MX|zacatelco": [19.22, -98.24], "MX|san damian texoloc": [19.28, -98.29], "MX|tlaxcala": [19.32, -98.2], "MX|totolac": [19.33, -98.26], "MX|santa ana nopalucan": [19.3, -98.33], "MX|villa alta": [19.29, -98.4], "MX|papalotla": [19.17, -98.2], "MX|tenancingo": [19.15, -98.2], "MX|san isidro buen suceso": [19.15, -98.1], "MX|juarez": [31.72, -106.46], "MX|rincon chamula": [17.21, -92.94], "MX|san juan cancuc": [16.89, -92.37], "MX|benemerito de las americas": [16.52, -90.65], "MX|frontera corozal": [16.81, -90.88], "MX|san francisco pujiltic": [16.28, -92.45], "MX|el parral": [16.37, -93.01], "MX|revolucion mexicana": [16.17, -93.08], "MX|jesus maria garza": [16.4, -93.29], "MX|tonala": [20.62, -103.23], "MX|arriaga": [16.24, -93.9], "MX|paredon": [16.05, -93.87], "MX|pilcaya": [18.75, -99.68], "MX|san gaspar tlahuelilpan": [19.24, -99.55], "MX|santa cruz atizapan": [19.18, -99.49], "MX|tepetlixpa": [19.03, -98.82], "MX|san juan tehuixtitlan": [19.05, -98.77], "MX|san matias cuijingo": [19.08, -98.85], "MX|la candelaria tlapala": [19.24, -98.85], "MX|san mateo huitzilzingo": [19.23, -98.93], "MX|santa maria huexoculco": [19.26, -98.82], "MX|san martin cuautlalpan": [19.28, -98.83], "MX|san marcos huixtoco": [19.3, -98.86], "MX|lomas de san sebastian": [19.38, -98.93], "MX|san sebastian chimalpa": [19.38, -98.96], "MX|tequexquinahuac": [19.48, -98.82], "MX|xocotlan": [19.52, -98.85], "MX|san miguel tlaixpan": [19.51, -98.81], "MX|san jeronimo amanalco": [19.52, -98.76], "MX|tulantongo": [19.53, -98.87], "MX|san cristobal nexquipayac": [19.58, -98.93], "MX|tequisistlan": [19.6, -98.94], "MX|tezoyuca": [19.59, -98.91], "MX|tepexpan": [19.61, -98.94], "MX|san bartolo": [19.83, -99.19], "MX|santa catarina": [25.67, -100.46], "MX|san lorenzo tlalmimilolpan": [19.67, -98.87], "MX|san sebastian xolalpa": [19.68, -98.85], "MX|santa ana tlachiahualpa": [19.77, -98.91], "MX|san luis tecuhautitlan": [19.77, -98.89], "MX|santiago yancuitlalpan": [19.38, -99.3], "MX|villa lazaro cardenas": [20.46, -97.7], "MX|ciudad de tlatlauquitepec": [19.85, -97.5], "MX|san andres cholula": [19.05, -98.3], "MX|guadalupe victoria": [32.29, -115.11], "MX|chapulco": [18.63, -97.4], "MX|actipan de morelos": [18.96, -97.8], "MX|ciudad de chiautla de tapia": [18.3, -98.6], "MX|tehuitzingo": [18.33, -98.28], "MX|jolalpan": [18.32, -98.84], "MX|tres palos": [16.83, -99.78], "MX|marquelia": [16.58, -98.82], "MX|kantunilkin": [21.1, -87.49], "MX|alfredo v bonfil": [21.09, -86.85], "MX|leona vicario": [20.99, -87.2], "MX|jose maria morelos": [19.75, -88.71], "MX|cabezas": [19.37, -96.38], "MX|las amapolas": [19.15, -96.2], "MX|general miguel aleman": [18.89, -96.79], "MX|penuela": [18.86, -96.89], "MX|mundo nuevo": [18.09, -94.39], "MX|totolapa": [20.56, -97.48], "MX|plan de ayala": [20.55, -97.47], "MX|alto lucero": [20.95, -97.44], "MX|loma bonita": [18.11, -95.88], "MX|isla": [18.03, -95.53], "MX|juan diaz covarrubias": [18.16, -95.19], "MX|villa progreso": [20.64, -99.84], "MX|la llave": [20.47, -99.99], "MX|emiliano zapata santo domingo": [19.58, -99.79], "MX|santiago citendeje": [19.78, -99.93], "MX|san francisco tepeolulco": [19.83, -99.99], "MX|san lorenzo tlacotepec": [19.81, -99.91], "MX|san pedro abajo": [19.48, -99.57], "MX|san andres cuexcontitlan": [19.36, -99.62], "MX|la cabecera": [19.36, -99.75], "MX|san marcos yachihuacaltepec": [19.32, -99.68], "MX|santiaguito tlalcilalcalli": [19.34, -99.73], "MX|san mateo otzacatipan": [19.33, -99.6], "MX|san pedro totoltepec": [19.31, -99.57], "MX|santa maria totoltepec": [19.31, -99.59], "MX|el cerrillo vista hermosa": [19.32, -99.54], "MX|san antonio buenavista": [19.26, -99.71], "MX|san felipe tlalmimilolpan": [19.24, -99.64], "MX|san francisco cuaxusco": [19.27, -99.62], "MX|san miguel totocuitlapilco": [19.23, -99.59], "MX|san pedro tultepec": [19.27, -99.51], "MX|san bartolome tlaltelulco": [19.23, -99.63], "MX|san juan tilapa": [19.22, -99.66], "MX|santa maria nativitas": [19.21, -99.63], "MX|san pedro tlaltizapan": [19.2, -99.5], "MX|san andres ocotlan": [19.19, -99.59], "MX|san pedro zictepec": [19.04, -99.58], "MX|santa maria jajalpa": [19.11, -99.54], "MX|santiago tilapa": [19.19, -99.42], "MX|tres marias": [19.05, -99.24], "MX|san pedro cholula": [19.26, -99.49], "MX|san mateo atarasquillo": [19.32, -99.46], "MX|san pedro atocpan": [19.2, -99.05], "MX|san salvador cuauhtenco": [19.19, -99.09], "MX|huixquilucan": [19.36, -99.35], "MX|zacamulpa": [19.36, -99.33], "MX|san bartolome coatepec": [19.4, -99.31], "MX|santa ana jilotzingo": [19.46, -99.49], "MX|san jose el vidrio": [19.65, -99.38], "MX|san miguel vindho": [19.99, -99.32], "MX|salitrillo": [19.83, -99.22], "MX|melchor ocampo": [19.7, -99.14], "MX|huilango": [19.68, -99.26], "MX|santiago teyahualco": [19.66, -99.12], "MX|tonanitla": [19.69, -99.05], "MX|ojo de agua": [19.68, -99.01], "MX|santo tomas chiconautla": [19.64, -99.01], "MX|buenavista": [19.61, -99.17], "MX|san ignacio rio muerto": [27.42, -110.25], "MX|francisco javier mina": [27.46, -110.11], "MX|vicam": [27.64, -110.29], "MX|miguel aleman la doce": [28.84, -111.48], "MX|los zacatones": [22.96, -102.06], "MX|dulce grande": [23, -102.17], "MX|lazaro cardenas": [30.53, -115.93], "MX|ejido benito juarez": [30.15, -106.88], "MX|adolfo lopez mateos": [28.47, -107.3], "MX|isla del bosque": [22.73, -105.85], "MX|concordia": [23.29, -106.06], "MX|eldorado": [24.32, -107.37], "MX|leyva solano": [25.66, -108.64], "MX|adolfo ruiz cortines": [25.7, -108.72], "MX|cihuatlan": [19.24, -104.57], "MX|minas de barroteran": [27.65, -101.28], "MX|camalu": [30.84, -116.06], "MX|santa isabel": [32.63, -115.58], "MX|estacion coahuila": [32.19, -115], "MX|doctor alberto oviedo mota": [32.23, -115.17], "MX|colonia venustiano carranza": [32.24, -115.17], "MX|delta": [32.35, -115.2], "MX|zinapecuaro": [19.86, -100.83], "MX|ixtapa zihuatanejo": [17.64, -101.55], "MX|villa zaragoza": [22.04, -100.73], "MX|zapotlanejo": [20.62, -103.07], "MX|zapotiltic": [19.63, -103.42], "MX|zapopan": [20.72, -103.38], "MX|zamora": [19.99, -102.28], "MX|zacoalco de torres": [20.23, -103.57], "MX|zacatecas": [22.77, -102.58], "MX|zacapu": [19.82, -101.79], "MX|yuriria": [20.21, -101.13], "MX|yurecuaro": [20.34, -102.28], "MX|yerbabuena": [20.96, -101.27], "MX|yahualica de gonzalez gallo": [21.18, -102.89], "MX|vista hermosa de negrete": [20.27, -102.47], "MX|villa union": [23.19, -106.22], "MX|villanueva": [22.36, -102.88], "MX|villa madero": [19.39, -101.28], "MX|villa juarez": [24.66, -107.54], "MX|villa hidalgo": [21.68, -102.59], "MX|villagran": [20.51, -101], "MX|villa gonzalez ortega": [22.51, -101.92], "MX|villa garcia": [22.16, -101.96], "MX|santa clara del cobre": [19.41, -101.64], "MX|villa de reyes": [21.8, -100.93], "MX|el pueblito": [20.54, -100.44], "MX|garcia": [25.81, -100.6], "MX|villa de cos": [23.29, -102.35], "MX|ciudad de villa de alvarez": [19.27, -103.74], "MX|villa corona": [20.42, -103.66], "MX|miguel ahumada": [30.62, -106.51], "MX|venado": [22.93, -101.1], "MX|valtierrilla": [20.53, -101.13], "MX|valparaiso": [22.77, -103.57], "MX|valle de santiago": [20.39, -101.19], "MX|valle de bravo": [19.2, -100.13], "MX|valle de banderas": [20.81, -105.25], "MX|valentin gomez farias": [28.22, -106.58], "MX|usmajac": [19.87, -103.54], "MX|uruapan": [19.41, -102.06], "MX|uriangato": [20.14, -101.18], "MX|union de tula": [19.96, -104.27], "MX|union de san antonio": [21.13, -102.01], "MX|tuzantla": [19.2, -100.57], "MX|tuxpan": [19.56, -103.38], "MX|trancoso": [22.74, -102.37], "MX|tototlan": [20.54, -102.79], "MX|torreon": [25.54, -103.42], "MX|topolobampo": [25.6, -109.05], "MX|tomatlan": [19.94, -105.25], "MX|todos santos": [23.45, -110.22], "MX|tlaquepaque": [20.64, -103.29], "MX|tlapehuala": [18.24, -100.54], "MX|tlajomulco de zuniga": [20.47, -103.45], "MX|tlahualilo de zaragoza": [26.11, -103.44], "MX|tizapan el alto": [20.16, -103.04], "MX|tinguindin": [19.74, -102.48], "MX|tingambato": [19.5, -101.85], "MX|tijuana": [32.5, -117], "MX|tierra nueva": [21.67, -100.57], "MX|tesistan": [20.8, -103.47], "MX|tequila": [20.88, -103.84], "MX|tepic": [21.51, -104.9], "MX|tepatitlan de morelos": [20.82, -102.76], "MX|tepalcatepec": [19.19, -102.85], "MX|teocaltiche": [21.43, -102.57], "MX|tejupilco de hidalgo": [18.9, -100.15], "MX|tecuala": [22.4, -105.46], "MX|tecpan de galeana": [17.22, -100.63], "MX|tecoman": [18.92, -103.88], "MX|tecolots": [32.57, -114.98], "MX|tecolotlan": [20.2, -104.05], "MX|tecate": [32.57, -116.63], "MX|tecalitlan": [19.47, -103.31], "MX|tayoltita": [24.1, -105.93], "MX|tarimoro": [20.28, -100.75], "MX|taretan": [19.33, -101.92], "MX|tarecuato": [19.84, -102.46], "MX|tarandacuao": [20, -100.52], "MX|tapalpa": [19.95, -103.76], "MX|tanhuato de guerrero": [20.29, -102.33], "MX|tangancicuaro de arista": [19.89, -102.21], "MX|tancitaro": [19.34, -102.36], "MX|tamazula de gordiano": [19.68, -103.25], "MX|talpa de allende": [20.38, -104.82], "MX|tala": [20.65, -103.7], "MX|tacoaleche": [22.82, -102.4], "MX|tacambaro de codallos": [19.24, -101.46], "MX|tabasco": [21.86, -102.91], "MX|sonoita": [31.86, -112.85], "MX|sombrerete": [23.63, -103.64], "MX|soledad de graciano sanchez": [22.19, -100.94], "MX|sinaloa de leyva": [25.82, -108.22], "MX|silao": [20.94, -101.43], "MX|sayula": [19.88, -103.6], "MX|saucillo": [28.03, -105.29], "MX|santiago tangamandapio": [19.96, -102.44], "MX|santiago papasquiaro": [25.04, -105.42], "MX|santiago ixcuintla": [21.81, -105.21], "MX|santiago de cuenda": [20.6, -100.99], "MX|santiago": [25.43, -100.15], "MX|santa teresa": [19.85, -99.23], "MX|santa rosa jauregui": [20.74, -100.45], "MX|santa rosa": [25.82, -100.22], "MX|santa maria del rio": [21.8, -100.74], "MX|santa maria del oro": [25.95, -105.36], "MX|santa cruz del valle": [20.53, -103.43], "MX|santa cruz de las flores": [20.48, -103.5], "MX|santa clara de valladares": [19.64, -102.49], "MX|santa barbara": [26.8, -105.82], "MX|santa anita": [20.55, -103.44], "MX|santa ana pacueco": [20.35, -102.02], "MX|santa ana maya": [20.01, -101.02], "MX|santa ana": [30.54, -111.12], "MX|san sebastian el grande": [20.53, -103.43], "MX|san pedro piedra gorda": [22.45, -102.35], "MX|san pedro itzican": [20.32, -102.95], "MX|san pedro": [25.76, -102.98], "MX|san patricio": [19.23, -104.7], "MX|san nicolas de los garza": [25.74, -100.3], "MX|san nicolas de los agustinos": [20.25, -100.97], "MX|san miguel zapotitlan": [25.95, -109.05], "MX|san miguel octopan": [20.57, -100.75], "MX|san miguel el alto": [21.03, -102.4], "MX|san miguel de allende": [20.92, -100.74], "MX|san martin hidalgo": [20.44, -103.93], "MX|san luis rio colorado": [32.46, -114.77], "MX|san luis potosi": [22.15, -100.98], "MX|san luis de la paz": [21.3, -100.52], "MX|san luis": [32.43, -116.95], "MX|cabo san lucas": [22.89, -109.91], "MX|san julian": [21.01, -102.18], "MX|san juanito": [27.97, -107.6], "MX|san juan de los lagos": [21.25, -102.33], "MX|san juan de la vega": [20.63, -100.76], "MX|san juan de abajo": [20.81, -105.19], "MX|san juan cosala": [20.29, -103.34], "MX|san jose temascatio": [20.69, -101.26], "MX|san jose iturbide": [21, -100.38], "MX|san jose el alto": [20.65, -100.38], "MX|san jose del castillo": [20.51, -103.24], "MX|san jose del cabo": [23.06, -109.7], "MX|san jose de gracia": [19.99, -103.02], "MX|san jose de lourdes": [23.28, -103.01], "MX|san jose de agua azul": [20.49, -100.66], "MX|san jeronimo de juarez": [17.14, -100.47], "MX|san jeronimito": [17.57, -101.35], "MX|san ignacio cerro gordo": [20.75, -102.53], "MX|san gabriel": [19.77, -104], "MX|san francisco del rincon": [21.02, -101.86], "MX|san francisco de los romo": [22.08, -102.27], "MX|san felipe": [21.48, -101.22], "MX|san diego de la union": [21.47, -100.87], "MX|san diego de alejandria": [20.99, -102], "MX|tlaltenango de sanchez roman": [21.78, -103.3], "MX|puerto san carlos": [24.79, -112.11], "MX|san blas": [21.54, -105.29], "MX|san bartolo de berrios": [21.61, -101.07], "MX|san andres ixtlan": [19.82, -103.47], "MX|nicolas r casillas": [20.55, -103.47], "MX|salvatierra": [20.21, -100.88], "MX|saltillo": [25.42, -101.01], "MX|salinas victoria": [25.96, -100.29], "MX|salinas de hidalgo": [22.63, -101.71], "MX|salamanca": [20.57, -101.19], "MX|sain alto": [23.58, -103.25], "MX|sahuayo de morelos": [20.06, -102.72], "MX|ciudad sabinas hidalgo": [26.5, -100.18], "MX|sabinas": [27.86, -101.12], "MX|ruiz": [21.95, -105.14], "MX|rosarito": [32.36, -117.05], "MX|rosales": [28.19, -105.56], "MX|romita": [20.87, -101.52], "MX|rincon de tamayo": [20.42, -100.75], "MX|rincon de romos": [22.23, -102.32], "MX|rancho la gloria": [32.45, -117], "MX|ramos arizpe": [25.54, -100.95], "MX|quiroga": [19.67, -101.52], "MX|quila": [24.42, -107.22], "MX|santiago de queretaro": [20.59, -100.39], "MX|estacion querendaro": [19.88, -100.95], "MX|querendaro": [19.81, -100.89], "MX|puruaran": [19.1, -101.52], "MX|puruandiro": [20.09, -101.52], "MX|purisima de bustos": [21.03, -101.88], "MX|purepero de echaiz": [19.91, -102.01], "MX|puga": [21.58, -104.82], "MX|puerto vallarta": [20.62, -105.23], "MX|puerto penasco": [31.32, -113.54], "MX|puerto palomas": [31.78, -107.63], "MX|pueblo yaqui": [27.36, -110.03], "MX|pozos de gamboa": [22.95, -102.57], "MX|potam": [27.63, -110.42], "MX|poncitlan": [20.38, -102.93], "MX|pitiquito": [30.68, -112.05], "MX|pinos": [22.3, -101.58], "MX|pihuamo": [19.25, -103.38], "MX|petatlan": [17.54, -101.27], "MX|pesqueria": [25.79, -100.05], "MX|pesqueira": [29.38, -110.9], "MX|pericos": [25.08, -107.7], "MX|periban de ramos": [19.52, -102.41], "MX|penon blanco": [24.79, -104.03], "MX|penjamo": [20.43, -101.72], "MX|la penita de jaltomba": [21.04, -105.25], "MX|pedro escobedo": [20.5, -100.14], "MX|pedernales": [19.14, -101.47], "MX|patzcuaro": [19.52, -101.61], "MX|parras de la fuente": [25.44, -102.18], "MX|paracho de verduzco": [19.65, -102.05], "MX|panindicuaro": [19.99, -101.76], "MX|palo alto": [21.92, -101.96], "MX|palau": [27.89, -101.42], "MX|pajacuaran": [20.12, -102.57], "MX|pabellon de arteaga": [22.15, -102.28], "MX|opopeo": [19.41, -101.61], "MX|ojuelos de jalisco": [21.87, -101.59], "MX|ojinaga": [29.57, -104.54], "MX|ocotlan": [20.36, -102.77], "MX|nuevo san juan parangaricutiro": [19.42, -102.13], "MX|nuevo mexico": [20.76, -103.44], "MX|nuevo ideal": [24.89, -105.08], "MX|nuevo casas grandes": [30.42, -107.91], "MX|nueva rosita": [27.94, -101.22], "MX|nueva italia de ruiz": [19.02, -102.09], "MX|nombre de dios": [23.85, -104.25], "MX|nochistlan de mejia": [21.36, -102.85], "MX|nieves": [24, -103.02], "MX|nazareno": [25.4, -103.42], "MX|navolato": [24.77, -107.7], "MX|navojoa": [27.07, -109.44], "MX|nava": [28.42, -100.77], "MX|naranjo": [25.81, -108.48], "MX|nahuatzen": [19.66, -101.92], "MX|nacozari viejo": [30.4, -109.65], "MX|nacozari de garcia": [30.37, -109.69], "MX|naco": [31.33, -109.95], "MX|moroleon": [20.13, -101.19], "MX|morelos": [19.65, -101.24], "MX|morelia": [19.7, -101.18], "MX|monterrey": [25.68, -100.32], "MX|monclova": [26.91, -101.42], "MX|mocorito": [25.48, -107.92], "MX|mochicahui": [25.95, -108.93], "MX|mision de chichimecas": [21.28, -100.49], "MX|miguel auza": [24.29, -103.45], "MX|mezcales": [20.73, -105.28], "MX|mezcala": [20.34, -103.02], "MX|mexicali": [32.63, -115.45], "MX|meoqui": [28.27, -105.48], "MX|ciudad melchor muzquiz": [27.88, -101.52], "MX|medina": [21.15, -101.62], "MX|mazamitla": [19.92, -103.02], "MX|matehuala": [23.65, -100.64], "MX|matamoros": [25.53, -103.23], "MX|mascota": [20.53, -104.79], "MX|jesus gomez portugal": [22, -102.29], "MX|marfil": [20.99, -101.28], "MX|maravatio de ocampo": [19.89, -100.44], "MX|mapimi": [25.83, -103.85], "MX|manzanillo": [19.12, -104.34], "MX|rodolfo sanchez taboada": [31.72, -116.57], "MX|magdalena de kino": [30.63, -110.96], "MX|magdalena": [20.91, -103.98], "MX|madera": [29.19, -108.15], "MX|villa luvianos": [18.92, -100.4], "MX|luis moya": [22.43, -102.25], "MX|los reyes de salgado": [19.59, -102.47], "MX|los mochis": [25.79, -109], "MX|loreto": [22.27, -101.99], "MX|lombardia": [19.16, -102.05], "MX|leon de los aldama": [21.13, -101.67], "MX|la venta del astillero": [20.73, -103.55], "MX|la tijera": [20.58, -103.44], "MX|las varas": [21.18, -105.14], "MX|las pintas de arriba": [20.57, -103.32], "MX|las juntas": [20.7, -105.25], "MX|la ribera": [20.35, -102.28], "MX|la reforma": [25.08, -108.06], "MX|queseria": [19.39, -103.57], "MX|la pila": [22.03, -100.87], "MX|la piedad": [20.34, -102.03], "MX|la paz": [24.14, -110.3], "MX|la orilla": [18, -102.23], "MX|la negreta": [20.53, -100.45], "MX|lampazos de naranjo": [27.03, -100.51], "MX|la mira tumbiscatio": [18.68, -102.28], "MX|la lira": [20.48, -100.16], "MX|la junta": [28.48, -107.33], "MX|la huerta": [19.48, -104.64], "MX|la huacana": [18.96, -101.81], "MX|lagos de moreno": [21.36, -101.94], "MX|la estancia": [20.42, -100.07], "MX|la cruz": [23.92, -106.89], "MX|constancia": [25.96, -108.9], "MX|la canada": [20.61, -100.33], "MX|la barca": [20.29, -102.55], "MX|puente grande": [20.57, -103.15], "MX|ascension": [31.09, -108], "MX|la aldea": [19.74, -101.13], "MX|juventino rosas": [20.64, -100.99], "MX|juriquilla": [20.71, -100.46], "MX|jungapeo de juarez": [19.46, -100.49], "MX|juchipila": [21.41, -103.12], "MX|ciudad benito juarez": [25.65, -100.1], "MX|juan aldama": [24.29, -103.39], "MX|juanacatlan": [20.51, -103.17], "MX|jocotepec": [20.29, -103.43], "MX|jiquilpan de juarez": [19.99, -102.72], "MX|jimenez": [28.33, -105.4], "MX|jesus maria": [21.96, -102.34], "MX|jerez de garcia salinas": [22.65, -102.99], "MX|jerecuaro": [20.15, -100.51], "MX|jaral del progreso": [20.37, -101.06], "MX|jamay": [20.29, -102.71], "MX|jalpa": [21.63, -102.98], "MX|jalostotitlan": [21.17, -102.46], "MX|xalisco": [21.45, -104.9], "MX|jala": [21.1, -104.44], "MX|jacona de plancarte": [19.95, -102.31], "MX|ixtlan del rio": [21.04, -104.37], "MX|ixtlahuacan del rio": [20.86, -103.24], "MX|ixtlahuacan de los membrillos": [20.35, -103.19], "MX|irapuato": [20.68, -101.36], "MX|iramuco": [19.96, -100.92], "MX|indaparapeo": [19.79, -100.97], "MX|imuris": [30.79, -110.85], "MX|huetamo de nunez": [18.63, -100.9], "MX|huatabampo": [26.83, -109.64], "MX|huanimaro": [20.37, -101.5], "MX|huandacareo": [19.99, -101.28], "MX|higuera de zaragoza": [25.97, -109.3], "MX|parral": [26.93, -105.67], "MX|heroica zitacuaro": [19.44, -100.36], "MX|heroica caborca": [30.72, -112.16], "MX|hermosillo": [29.1, -110.98], "MX|heroica guaymas": [27.92, -110.9], "MX|guasave": [25.57, -108.47], "MX|guanajuato": [21.02, -101.26], "MX|guamuchil": [25.46, -108.08], "MX|guadalupe y calvo": [26.09, -106.96], "MX|ciudad guadalupe victoria": [24.44, -104.12], "MX|guadalupe": [25.68, -100.26], "MX|guadalajara": [20.67, -103.39], "MX|guachochi": [26.82, -107.07], "MX|gomez palacio": [25.57, -103.5], "MX|gomez farias": [29.36, -107.74], "MX|general zuazua": [25.89, -100.11], "MX|vicente guerrero": [23.73, -103.98], "MX|juan jose rios": [25.76, -108.82], "MX|ciudad general escobedo": [25.8, -100.32], "MX|san pedro garza garcia": [25.66, -100.41], "MX|fresnillo": [23.18, -102.87], "MX|francisco i madero": [25.77, -103.27], "MX|etzatlan": [20.77, -104.08], "MX|etchojoa": [26.91, -109.63], "MX|esqueda": [30.72, -109.59], "MX|escuinapa": [22.83, -105.78], "MX|ensenada": [31.87, -116.6], "MX|encarnacion de diaz": [21.53, -102.24], "MX|empalme escobedo": [20.67, -100.75], "MX|empalme": [27.96, -110.81], "MX|el verde": [20.56, -103.28], "MX|el tobarito": [27.37, -109.89], "MX|el sauzal de rodriguez": [31.89, -116.69], "MX|el sauz": [20.48, -100.12], "MX|el salto": [23.78, -105.36], "MX|el refugio": [20.67, -103.74], "MX|el quince": [20.54, -103.28], "MX|el oro de hidalgo": [19.8, -100.13], "MX|el grullo": [19.81, -104.22], "MX|el fuerte": [26.42, -108.62], "MX|el dorado": [24.32, -107.36], "MX|coyote": [25.7, -103.28], "MX|el colomo": [19.06, -104.26], "MX|el coacoyul": [17.64, -101.48], "MX|el arenal": [20.78, -103.69], "MX|ciudad insurgentes": [25.26, -111.77], "MX|victoria de durango": [24.02, -104.66], "MX|duarte": [21.09, -101.52], "MX|doctor arroyo": [23.67, -100.18], "MX|degollado": [20.47, -102.15], "MX|san miguel cuyutlan": [20.42, -103.39], "MX|culiacan": [24.79, -107.39], "MX|cuitzeo del porvenir": [19.97, -101.14], "MX|cuitzeo la estancia": [20.34, -102.78], "MX|cueramaro": [20.63, -101.67], "MX|cuencame de ceniceros": [24.87, -103.7], "MX|cuatro cienegas de carranza": [26.99, -102.06], "MX|creel": [27.75, -107.64], "MX|coyula": [20.66, -103.23], "MX|coyuca de catalan": [18.33, -100.7], "MX|coyuca de benitez": [17.01, -100.09], "MX|cotija de la paz": [19.81, -102.7], "MX|villa de costa rica": [24.59, -107.39], "MX|cosala": [24.42, -106.69], "MX|cortazar": [20.48, -100.96], "MX|coquimatlan": [19.21, -103.81], "MX|concepcion del oro": [24.61, -101.42], "MX|compostela": [21.24, -104.9], "MX|comonfort": [20.72, -100.76], "MX|comala": [19.33, -103.76], "MX|colotlan": [22.11, -103.27], "MX|colorines": [19.18, -100.22], "MX|ampliacion colonia lazaro cardenas": [28.38, -105.62], "MX|colon": [20.78, -100.05], "MX|colima": [19.25, -103.73], "MX|cojumatlan de regules": [20.12, -102.85], "MX|cofradia": [19.43, -103.55], "MX|cocula": [20.37, -103.82], "MX|cocorit": [27.58, -109.96], "MX|coalcoman de vazquez pallares": [18.78, -103.16], "MX|ciudad obregon": [27.49, -109.94], "MX|ciudad manuel doblado": [20.73, -101.95], "MX|ciudad lerdo": [25.54, -103.52], "MX|jose mariano jimenez": [27.13, -104.92], "MX|ciudad guzman": [19.7, -103.46], "MX|guerrero": [28.55, -107.48], "MX|ciudad delicias": [28.19, -105.47], "MX|ciudad constitucion": [25.03, -111.66], "MX|ciudad altamirano": [18.36, -100.67], "MX|ciudad acuna": [29.32, -100.95], "MX|cienega de flores": [25.95, -100.17], "MX|choix": [26.71, -108.33], "MX|chilchota": [19.85, -102.12], "MX|chihuahua": [28.64, -106.09], "MX|cheran": [19.69, -101.95], "MX|chavinda": [20.01, -102.46], "MX|charo": [19.75, -101.05], "MX|charcas": [23.13, -101.11], "MX|chapala": [20.3, -103.19], "MX|cerro gordo": [20.59, -101.13], "MX|cerro de ortega": [18.75, -103.72], "MX|cerritos": [22.43, -100.28], "MX|cerano": [20.11, -101.39], "MX|celaya": [20.52, -100.82], "MX|cedral": [23.82, -100.73], "MX|castanos": [26.79, -101.43], "MX|la resolana": [19.61, -104.43], "MX|casas grandes": [30.38, -107.96], "MX|carmen": [25.94, -100.36], "MX|carapan": [19.86, -102.04], "MX|capulin": [20.48, -103.27], "MX|capilla de guadalupe": [20.83, -102.59], "MX|capacuaro": [19.55, -102.05], "MX|canitas de felipe pescador": [23.6, -102.73], "MX|canatlan": [24.53, -104.77], "MX|cananea": [30.99, -110.29], "MX|campo sesenta": [27.45, -110.1], "MX|calvillo": [21.85, -102.72], "MX|caltzontzin": [19.42, -102.01], "MX|victor rosales": [22.95, -102.7], "MX|cajititlan": [20.43, -103.31], "MX|buenavista tomatlan": [19.21, -102.59], "MX|bucerias": [20.76, -105.33], "MX|bermejillo": [25.89, -103.62], "MX|benjamin hill": [30.17, -111.11], "MX|bellavista": [20.43, -103.64], "MX|bacobampo": [26.98, -109.65], "MX|bahia de kino": [28.82, -111.94], "MX|ayutla": [20.13, -104.34], "MX|ayotlan": [20.53, -102.33], "MX|autlan de navarro": [19.77, -104.37], "MX|atoyac de alvarez": [17.21, -100.43], "MX|atoyac": [20.01, -103.52], "MX|atotonilquillo": [20.39, -103.12], "MX|atotonilco el alto": [20.55, -102.51], "MX|atequiza": [20.39, -103.14], "MX|atemajac de brizuela": [20.14, -103.73], "MX|ascencion": [31.1, -107.98], "MX|arteaga": [18.36, -102.29], "MX|villa de arriaga": [21.91, -101.38], "MX|ciudad de armeria": [18.94, -103.96], "MX|villa de arista": [22.64, -100.85], "MX|ario de rosales": [19.21, -101.71], "MX|ario de rayon": [20.03, -102.35], "MX|arcelia": [18.32, -100.28], "MX|arandas": [20.71, -102.35], "MX|santa eulalia": [28.59, -105.89], "MX|ciudad apodaca": [25.78, -100.19], "MX|apatzingan": [19.09, -102.36], "MX|apaseo el grande": [20.54, -100.68], "MX|apaseo el alto": [20.46, -100.62], "MX|antunez": [19.01, -102.2], "MX|antonio escobedo": [20.8, -104.02], "MX|san juanito de escobedo": [20.79, -104], "MX|angostura": [25.37, -108.16], "MX|angamacutiro de la union": [20.15, -101.71], "MX|angahuan": [19.55, -102.23], "MX|ameca": [20.55, -104.05], "MX|amealco": [20.19, -100.14], "MX|amatitan": [20.83, -103.73], "MX|amazcala": [20.7, -100.27], "MX|amanalco de becerra": [19.32, -100.02], "MX|altar": [30.72, -111.84], "MX|ciudad de allende": [25.28, -100.01], "MX|alamos": [27.02, -108.93], "MX|ajuchitlan del progreso": [18.15, -100.48], "MX|ajuchitlan": [20.71, -100.02], "MX|ajijic": [20.3, -103.25], "MX|ahualulco de mercado": [20.7, -103.97], "MX|ahuacatlan": [21.05, -104.48], "MX|ahome": [25.92, -109.17], "MX|aguililla": [18.74, -102.79], "MX|aguascalientes": [21.88, -102.28], "MX|agua prieta": [31.33, -109.55], "MX|acuitzio del canje": [19.5, -101.33], "MX|acatlan de juarez": [20.42, -103.59], "MX|acatic": [20.78, -102.91], "MX|acaponeta": [22.49, -105.36], "MX|acambaro": [20.03, -100.72], "MX|ojocaliente": [21.87, -102.68], "MX|jesus gomez portugal margaritas": [22, -102.29], "MX|guerrero negro": [27.97, -114.04], "MX|hidalgo": [25.97, -100.45], "MX|doctor mora": [21.14, -100.32], "MX|dolores hidalgo cuna de la independencia nacional": [21.16, -100.93], "MX|urireo": [20.21, -100.84], "MX|pastor ortiz": [20.31, -101.6], "MX|sarabia": [20.52, -101.06], "MX|mexicanos": [20.53, -101.07], "MX|san roque": [20.6, -101.34], "MX|capula": [19.67, -101.39], "MX|coahuayana de hidalgo": [18.7, -103.66], "MX|la mira": [18.03, -102.33], "MX|guacamayas": [18.02, -102.21], "MX|ciudad lazaro cardenas": [17.97, -102.22], "MX|san nicolas guadalupe": [19.61, -100.03], "MX|san jose ixtapa barrio viejo": [17.7, -101.62], "MX|san luis de la loma": [17.27, -100.89], "MX|cofradia de juarez": [18.96, -103.96], "MX|san jose del valle": [20.76, -105.23], "MX|el porvenir": [20.75, -105.24], "MX|san vicente": [20.75, -105.25], "MX|las jarretaderas": [20.69, -105.27], "MX|san pedro martir": [20.62, -100.47], "MX|santa maria magdalena": [20.6, -100.45], "MX|saldarriaga": [20.63, -100.29], "MX|la valla": [20.5, -100.03], "MX|huapinol": [17.92, -92.91], "MX|puerto aventuras": [20.5, -87.23], "MX|colonia del valle": [19.39, -99.16], "MX|colonia lindavista": [19.49, -99.12], "MX|col bosques de las lomas": [19.38, -99.27], "MX|colonia nativitas": [19.38, -99.14], "MX|las delicias": [32.41, -116.94], "MX|estacion santa engracia": [24.02, -99.2], "MX|ponciano arriaga": [22.26, -98.59], "MX|hacienda santa fe": [20.52, -103.38], "MX|fuentes del valle": [19.63, -99.14], "MX|san salvador tizatlalli": [19.26, -99.59], "MX|jardines de la silla jardines": [25.63, -100.19], "MX|san jeronimo cuatro vientos": [19.29, -98.84], "MX|san martin azcatepec": [19.69, -98.97], "MX|fraccionamiento real palmas": [25.9, -100.16], "MX|porticos de san antonio": [32.44, -117.03], "MX|san isidro": [19.34, -98.95], "MX|centro familiar la soledad": [21.14, -101.75], "MX|san jose guadalupe otzacatipan": [19.34, -99.59], "MX|las pintitas": [20.56, -103.3], "MX|san antonio tecomitl": [19.22, -98.99], "MX|licenciado benito juarez campo gobierno": [24.66, -107.54], "MX|teotihuacan de arista": [19.69, -98.86], "MX|jesus del monte": [19.38, -99.29], "MX|san jorge pueblo nuevo": [19.25, -99.63], "MX|manuel ojinaga": [29.56, -104.42], "MX|terrazas del valle": [32.49, -116.83], "MX|la ermita": [21.15, -101.73], "MX|lomas del sur": [20.49, -103.42], "MX|parque industrial ciudad mitras": [25.79, -100.45], "MX|mitras poniente": [25.78, -100.43], "MX|villa del prado 2da seccion": [32.42, -116.97], "MX|tres de mayo": [18.87, -99.21], "MX|don antonio": [19.87, -98.93], "MX|casa blanca": [19.04, -98.12], "MX|la providencia siglo xxi": [20.06, -98.72], "MX|ampliacion san mateo colonia solidaridad": [19.62, -99.15], "MX|fraccionamiento ciudad olmeca": [18.15, -94.55], "MX|san rafael tlanalapan": [19.29, -98.47], "MX|tecamac de felipe villanueva": [19.71, -98.97], "MX|venceremos": [20.55, -100.4], "MX|alborada jaltenco": [19.66, -99.07], "MX|crucecita": [15.77, -96.13], "MX|palmira": [18.88, -97.11], "MX|real del valle el paraiso fraccionamiento": [20.55, -103.37], "MX|villa del campo": [32.51, -116.74], "MX|centro de readaptacion social": [20.55, -103.19], "MX|veintidos de febrero": [19.61, -99.35], "MX|fraccionamiento geovillas los pinos": [19.22, -96.23], "MX|juan morales": [18.81, -98.92], "MX|santa maria zacatepec": [19.12, -98.37], "MX|lomas de san agustin": [20.53, -103.47], "MX|cordoba santa leticia": [18.91, -96.98], "MX|las palmas": [22.94, -109.94], "MX|san francisco tecoxpa": [19.19, -99.01], "MX|villas de la hacienda fraccionamiento": [20.53, -103.38], "MX|conjunto habitacional villas del pedregal": [19.68, -101.3], "MX|pomoca": [18.05, -92.93], "MX|puerto escondido tepeolulco puerto escondido": [19.55, -99.1], "MX|unidad habitacional jose maria morelos y pavon": [18.82, -99.26], "MX|nueva palestina": [16.82, -91.26], "MX|las veredas": [23.15, -109.71], "MX|profesor carlos hank gonzalez": [19.37, -98.94], "MX|fraccionamiento la trinidad": [19.83, -99.08], "MX|santa cruz amilpas": [17.06, -96.68], "MX|paseos de san juan": [19.78, -99.02], "MX|valle dorado inn": [20.52, -103.36], "MX|buenos aires": [18.02, -102.29], "MX|general angel flores la palma": [24.82, -107.66], "MX|brisas de zicatela": [15.84, -97.04], "MX|san antonio del coyote": [25.69, -103.29], "MX|jorge jimenez cantu": [19.31, -98.85], "MX|galaxia bonito jalisco": [20.51, -103.2], "MX|antunez morelos": [19.01, -102.2], "MX|la alameda": [20.5, -103.25], "MX|el nino": [32.51, -116.79], "MX|fraccionamiento lomas de ahuatlan": [18.95, -99.26], "MX|lomas de barrillas": [18.15, -94.53], "MX|marte r gomez tobarito": [27.37, -109.89], "MX|fraccionamiento mision del valle": [19.77, -101.12], "MX|colonia santa barbara": [19.5, -96.88], "MX|bosque de saloya": [18.02, -92.96], "MX|san lucas el grande": [19.31, -98.48], "MX|san andres azumiatla": [18.9, -98.25], "MX|rancho alegre fraccionamiento": [20.47, -103.26], "MX|ex rancho san dimas": [19.17, -99.57], "MX|jacarandas": [19.5, -96.85], "MX|el pino": [19.35, -98.95], "MX|union y progreso": [18.87, -97.12], "MX|mision san pablo": [25.74, -100.14], "MX|tenextepango": [18.73, -98.96], "MX|ejido san lorenzo cuauhtenco": [19.3, -99.75], "MX|santa catarina ayometla": [19.2, -98.21], "MX|cuichapa": [17.94, -94.28], "MX|la selva": [18.02, -92.96], "MX|los olivos": [20.44, -103.24], "MX|los ruisenores": [20.71, -103.69], "MX|barrio de mexico": [19.28, -99.83], "MX|tenango de las flores": [20.21, -97.99], "MX|independencia": [18.88, -99.12], "MX|maclovio rojas": [32.47, -116.8], "MX|san sebastian del sur": [19.79, -103.47], "MX|el suchil": [17.23, -100.64], "MX|el campanario y oradel": [27.47, -99.62], "MX|el diez": [24.72, -107.45], "MX|villa alberto andres alvarado aramburo": [27.64, -113.38], "MX|san antonio mihuacan": [19.15, -98.3], "MX|raudales malpaso": [17.19, -93.61], "MX|san nicolas tolentino": [19.36, -99.57], "MX|santa cruz del monte": [19.77, -99.23], "MX|arenal": [19.38, -98.94], "MX|san sebastian de aparicio": [19.1, -98.16], "MX|fraccionamiento colinas del sol": [19.37, -99.74], "MX|la pradera": [20.66, -100.34], "MX|lomas de santa anita": [32.54, -116.65], "MX|benito garcia el zorrillo": [31.67, -116.51], "MX|lomas verdes": [19.5, -96.89], "MX|vida mejor i": [14.87, -92.31], "MX|la constitucion toltepec": [19.35, -99.55], "MX|kilometro 30": [17, -99.78], "MX|fraccionamiento los angeles": [23.19, -106.33], "MX|rincon de nicolas romero cedros tercera manzana": [19.41, -100.3], "MX|campestre villas del alamo": [20.1, -98.71], "MX|conjunto urbano la loma i": [19.33, -99.73], "MX|javier rojo gomez": [20.07, -98.42], "MX|parque urbano napateco": [20.14, -98.34], "MX|el coporo": [19.28, -99.84], "MX|fraccionamiento arboledas san ramon": [19.09, -96.16], "MX|fraccionamiento galaxia tarimbaro": [19.76, -101.19], "MX|real del sol": [25.94, -100.18], "MX|fraccionamiento metropolis ii": [19.76, -101.2], "MX|ciudad de cuetzalan": [20.02, -97.52], "MX|colinas del roble": [20.5, -103.4], "MX|granjas ampliacion santa rosa": [19.59, -98.97], "MX|hector caballero": [25.64, -100.13], "MX|quinto barrio ejido cahuacan": [19.62, -99.42], "MX|valle de lincoln": [25.79, -100.48], "MX|quinta del cedro": [32.44, -117.07], "MX|lomas de altavista": [19.36, -98.94], "MX|unidad minera 11 de julio": [20.1, -98.72], "MX|galaxia la noria": [20.46, -103.42], "MX|monte kristal": [25.63, -100.16], "MX|la lima": [17.91, -92.93], "MX|loma la paz": [25.71, -100.13], "MX|ciudad coahuila kilometro cincuenta y siete": [32.2, -115], "MX|pedro amaro": [18.6, -99.17], "MX|adolfo lopez mateos el tamarindo": [24.9, -107.63], "MX|los arcos": [18.89, -99.02], "MX|villas de alcala": [25.92, -100.19], "MX|calera chica": [18.86, -99.18], "MX|el rincon citlaltepetl": [19.16, -97.89], "MX|san francisco de asis": [20.6, -102.56], "MX|jicaltepec autopan": [19.37, -99.64], "MX|villas de irapuato": [20.69, -101.41], "MX|arbolada los sauces": [19.82, -99.04], "MX|atoluca": [19.86, -97.35], "MX|pocitos": [21.92, -102.33], "MX|anacleto canabal 2da seccion": [17.98, -93.02], "MX|la pastoria": [19.54, -98.91], "MX|los tuzos": [20.05, -98.76], "MX|ex hacienda santa ines": [19.71, -99.07], "MX|san lorenzo axocomanitla": [19.22, -98.25], "MX|estacion bamoa": [25.71, -108.31], "MX|san juan tuxco": [19.26, -98.45], "MX|nuevo necaxa": [20.21, -98.01], "MX|villa azueta": [18.07, -95.71], "MX|san jose de los olvera": [20.55, -100.42], "MX|san miguel totoltepec": [19.32, -99.58], "MX|chalchihuapan": [18.97, -98.34], "MX|estacion huehuetan": [15.01, -92.41], "MX|zacapechpan": [19.05, -98.35], "MX|san agustin tlaxco": [19.06, -97.99], "MX|san jeronimo coyula": [18.89, -98.52], "MX|colonia del sol": [22.91, -109.93], "MX|san jose las palmas": [19.37, -98.93], "MX|tequisistlan primero": [19.6, -98.96], "MX|prados de santa rosa": [25.8, -100.23], "MX|parrilla ii": [17.88, -92.92], "MX|el naranjito": [18, -94.61], "MX|candelaria": [18.19, -91.05], "MX|tres valles": [18.24, -96.14], "MX|ixhuatlan del sureste": [18.02, -94.39], "MX|tarimbaro": [19.8, -101.18], "MY|batu pahat": [1.85, 102.93], "MY|pontian kechil": [1.49, 103.39], "MY|kampung pasir gudang baru": [1.47, 103.88], "MY|kota tinggi": [1.74, 103.9], "MY|taman senai": [1.6, 103.64], "MY|kulai": [1.66, 103.6], "MY|skudai": [1.54, 103.66], "MY|johor bahru": [1.47, 103.76], "MY|kluang": [2.03, 103.32], "MY|segamat": [2.51, 102.82], "MY|muar": [2.04, 102.57], "MY|kuala selangor": [3.35, 101.25], "MY|shah alam": [3.09, 101.53], "MY|klang": [3.04, 101.44], "MY|cukai": [4.25, 103.42], "MY|kota kinabalu": [5.97, 116.07], "MY|donggongon": [5.91, 116.1], "MY|putatan": [5.93, 116.06], "MY|semporna": [4.48, 118.61], "MY|labuan": [5.28, 115.25], "MY|lahad datu": [5.02, 118.33], "MY|sandakan": [5.84, 118.12], "MY|keningau": [5.34, 116.16], "MY|tawau": [4.24, 117.89], "MY|kulim": [5.36, 100.56], "MY|simpang empat": [4.95, 100.63], "MY|taiping": [4.85, 100.73], "MY|ipoh": [4.58, 101.08], "MY|kuala terengganu": [5.33, 103.14], "MY|malacca": [2.2, 102.24], "MY|semenyih": [2.95, 101.84], "MY|seremban": [2.73, 101.94], "MY|port dickson": [2.54, 101.81], "MY|sepang": [2.69, 101.75], "MY|temerluh": [3.45, 102.42], "MY|butterworth": [5.4, 100.36], "MY|perai": [5.38, 100.38], "MY|bukit mertajam": [5.36, 100.47], "MY|tasek glugor": [5.48, 100.5], "MY|george town": [5.41, 100.34], "MY|rawang": [3.32, 101.58], "MY|petaling jaya": [3.11, 101.61], "MY|kuala lumpur": [3.14, 101.69], "MY|ampang": [3.15, 101.77], "MY|kuantan": [3.81, 103.33], "MY|teluk intan": [4.02, 101.02], "MY|sungai petani": [5.65, 100.49], "MY|kuching": [1.55, 110.33], "MY|sibu": [2.3, 111.82], "MY|kangar": [6.44, 100.2], "MY|jitra": [6.27, 100.42], "MY|alor setar": [6.12, 100.36], "MY|kota bharu": [6.12, 102.24], "MY|bintulu": [3.17, 113.03], "MY|marudi": [4.18, 114.32], "MY|miri": [4.4, 113.99], "MY|ulu tiram": [1.6, 103.82], "MY|kampung sungai ara": [5.33, 100.27], "MY|kampong dungun": [3.22, 101.32], "MY|kampung bukit baharu": [2.22, 102.29], "MY|kampung baru subang": [3.15, 101.53], "MY|kampong baharu balakong": [3.03, 101.75], "MY|putrajaya": [2.94, 101.69], "MY|bandar labuan": [5.29, 115.27], "MY|subang jaya": [3.04, 101.58], "MY|putra heights": [2.99, 101.57], "MZ|xai xai": [-25.05, 33.64], "MZ|dondo": [-19.61, 34.74], "MZ|tete": [-16.16, 33.59], "MZ|ressano garcia": [-25.44, 32], "MZ|quelimane": [-17.88, 36.89], "MZ|pemba": [-12.97, 40.52], "MZ|nampula": [-15.12, 39.27], "MZ|nacala": [-14.56, 40.69], "MZ|montepuez": [-13.13, 39], "MZ|ilha de mocambique": [-15.03, 40.74], "MZ|maxixe": [-23.86, 35.35], "MZ|matola": [-25.96, 32.46], "MZ|maputo": [-25.97, 32.58], "MZ|mandimba": [-14.35, 35.65], "MZ|lichinga": [-13.31, 35.24], "MZ|inhambane": [-23.86, 35.38], "MZ|cuamba": [-14.8, 36.54], "MZ|chokwe": [-24.53, 32.98], "MZ|chimoio": [-19.12, 33.48], "MZ|chibuto": [-24.69, 33.53], "MZ|beira": [-19.84, 34.84], "MZ|antonio enes": [-16.23, 39.91], "NA|windhoek": [-22.56, 17.08], "NA|rundu": [-17.93, 19.77], "NA|walvis bay": [-22.96, 14.51], "NC|noumea": [-22.27, 166.45], "NE|zinder": [13.81, 8.99], "NE|tahoua": [14.89, 5.27], "NE|niamey": [13.51, 2.11], "NE|maradi": [13.5, 7.1], "NE|alaghsas": [17.02, 8.02], "NE|agadez": [16.97, 7.99], "NG|zaria": [11.11, 7.72], "NG|yola": [9.21, 12.48], "NG|wukari": [7.87, 9.78], "NG|warri": [5.52, 5.75], "NG|uyo": [5.05, 7.93], "NG|uromi": [6.7, 6.33], "NG|umuahia": [5.52, 7.49], "NG|ughelli": [5.49, 6], "NG|ugep": [5.81, 8.08], "NG|uga": [5.94, 7.08], "NG|suleja": [9.18, 7.18], "NG|sokoto": [13.06, 5.24], "NG|saki": [8.67, 3.39], "NG|shagamu": [6.85, 3.65], "NG|sapele": [5.89, 5.68], "NG|potiskum": [11.71, 11.08], "NG|port harcourt": [4.78, 7.01], "NG|pindiga": [9.98, 10.95], "NG|ozubulu": [5.96, 6.85], "NG|oyo": [7.85, 3.93], "NG|oyan": [8.05, 4.77], "NG|owo": [7.2, 5.59], "NG|owerri": [5.48, 7.03], "NG|osogbo": [7.77, 4.56], "NG|orita eruwa": [7.55, 3.43], "NG|onitsha": [6.15, 6.79], "NG|ondo": [7.09, 4.84], "NG|olupona": [7.6, 4.18], "NG|okrika": [4.74, 7.08], "NG|okigwe": [5.83, 7.35], "NG|okene": [7.55, 6.24], "NG|oke mesi": [7.82, 4.92], "NG|ohafia ifigh": [5.61, 7.81], "NG|ogaminana": [7.59, 6.22], "NG|offa": [8.15, 4.72], "NG|ode": [7.79, 5.71], "NG|obonoma": [4.71, 6.79], "NG|numan": [9.46, 12.03], "NG|nsukka": [6.86, 7.4], "NG|nnewi": [6.02, 6.92], "NG|nkwerre": [5.76, 7.1], "NG|nkpor": [6.15, 6.83], "NG|nguru": [12.88, 10.46], "NG|mubi": [10.27, 13.27], "NG|modakeke": [7.38, 4.26], "NG|minna": [9.62, 6.55], "NG|malumfashi": [11.79, 7.62], "NG|makurdi": [7.73, 8.52], "NG|makoko": [6.5, 3.39], "NG|maiduguri": [11.85, 13.16], "NG|lokoja": [7.8, 6.74], "NG|lere": [10.39, 8.57], "NG|lekki": [6.41, 4.09], "NG|lalupon": [7.47, 4.07], "NG|lagos": [6.45, 3.39], "NG|lafiagi": [8.85, 5.42], "NG|lafia": [8.49, 8.52], "NG|kuje": [8.88, 7.23], "NG|kontagora": [10.4, 5.47], "NG|kisi": [9.08, 3.85], "NG|keffi": [8.85, 7.87], "NG|kaura namoda": [12.59, 6.59], "NG|katsina": [12.99, 7.6], "NG|kano": [12, 8.52], "NG|kagoro": [9.61, 8.39], "NG|kafanchan": [9.58, 8.29], "NG|kaduna": [10.53, 7.44], "NG|jos": [9.93, 8.89], "NG|jimeta": [9.28, 12.46], "NG|jega": [12.22, 4.38], "NG|jalingo": [8.89, 11.36], "NG|iwo": [7.64, 4.18], "NG|isieke": [6.38, 8.04], "NG|ise ekiti": [7.46, 5.42], "NG|ipoti": [7.87, 5.08], "NG|inisa": [7.85, 4.33], "NG|ilorin": [8.5, 4.54], "NG|ilobu": [7.84, 4.49], "NG|ilesa": [7.63, 4.74], "NG|ila orangun": [8.02, 4.9], "NG|ikot ekpene": [5.18, 7.71], "NG|ikom": [5.97, 8.71], "NG|ikirun": [7.91, 4.67], "NG|ikire": [7.37, 4.19], "NG|ikere ekiti": [7.5, 5.23], "NG|ikeja": [6.6, 3.34], "NG|ijero ekiti": [7.82, 5.07], "NG|ijebu ode": [6.82, 3.92], "NG|ijebu jesa": [7.68, 4.82], "NG|ijebu igbo": [6.97, 4], "NG|ihiala": [5.85, 6.86], "NG|igede ekiti": [7.67, 5.13], "NG|igbo ukwu": [6.02, 7.02], "NG|igbo ora": [7.43, 3.29], "NG|igboho": [8.84, 3.76], "NG|igbara odo": [7.5, 5.06], "NG|ifo": [6.81, 3.2], "NG|idanre": [7.11, 5.12], "NG|idah": [7.11, 6.74], "NG|ibadan": [7.38, 3.91], "NG|hadejia": [12.45, 10.04], "NG|gusau": [12.17, 6.66], "NG|gombe": [10.29, 11.17], "NG|gbongan": [7.48, 4.35], "NG|gashua": [12.87, 11.04], "NG|gamboru": [12.37, 14.21], "NG|funtua": [11.52, 7.31], "NG|fiditi": [7.71, 3.92], "NG|ezza ohu": [6.44, 8.08], "NG|esuk oron": [4.8, 8.25], "NG|epe": [6.58, 3.98], "NG|enugu ukwu": [6.17, 7.01], "NG|enugu": [6.44, 7.5], "NG|emure ekiti": [7.44, 5.46], "NG|ekpoma": [6.74, 6.14], "NG|ejigbo": [7.9, 4.31], "NG|eha amufu": [6.66, 7.76], "NG|efon alaaye": [7.66, 4.92], "NG|effium": [6.63, 8.06], "NG|ebute ikorodu": [6.6, 3.49], "NG|daura": [11.55, 11.41], "NG|calabar": [4.96, 8.33], "NG|buguma": [4.74, 6.86], "NG|biu": [10.61, 12.19], "NG|birnin kebbi": [12.45, 4.2], "NG|bida": [9.08, 6.01], "NG|benin city": [6.34, 5.63], "NG|bende": [5.56, 7.63], "NG|bauchi": [10.31, 9.84], "NG|bama": [11.52, 13.69], "NG|azare": [11.67, 10.19], "NG|awka": [6.21, 7.07], "NG|auchi": [7.07, 6.26], "NG|atani": [6.01, 6.75], "NG|asaba": [6.2, 6.73], "NG|aramoko ekiti": [7.7, 5.04], "NG|apomu": [7.35, 4.18], "NG|amaigbo": [5.79, 7.84], "NG|akure": [7.25, 5.19], "NG|aku": [6.71, 7.32], "NG|agulu": [6.1, 7.06], "NG|agbor": [6.25, 6.19], "NG|afikpo": [5.89, 7.94], "NG|ado ekiti": [7.62, 5.22], "NG|abuja": [9.06, 7.5], "NG|abeokuta": [7.16, 3.35], "NG|abakaliki": [6.32, 8.11], "NG|aba": [5.11, 7.37], "NG|chakwama": [11.56, 9.66], "NI|tipitapa": [12.2, -86.1], "NI|nueva guinea": [11.69, -84.46], "NI|matagalpa": [12.93, -85.92], "NI|masaya": [11.97, -86.09], "NI|managua": [12.13, -86.25], "NI|leon": [12.44, -86.88], "NI|juigalpa": [12.11, -85.36], "NI|jinotega": [13.09, -86], "NI|granada": [11.93, -85.96], "NI|esteli": [13.09, -86.35], "NI|el viejo": [12.66, -87.17], "NI|chinandega": [12.63, -87.13], "NI|ciudad sandino": [12.16, -86.34], "NL|zwolle": [52.51, 6.09], "NL|zoetermeer": [52.06, 4.49], "NL|zeist": [52.09, 5.23], "NL|zaanstad": [52.45, 4.81], "NL|zaandam": [52.44, 4.83], "NL|vlaardingen": [51.91, 4.34], "NL|venlo": [51.37, 6.17], "NL|velsen zuid": [52.46, 4.65], "NL|veenendaal": [52.03, 5.56], "NL|utrecht": [52.09, 5.12], "NL|tilburg": [51.56, 5.09], "NL|spijkenisse": [51.85, 4.33], "NL|s hertogenbosch": [51.7, 5.3], "NL|the hague": [52.08, 4.3], "NL|schiedam": [51.92, 4.39], "NL|rotterdam": [51.92, 4.48], "NL|roosendaal": [51.53, 4.47], "NL|purmerend": [52.51, 4.96], "NL|oss": [51.77, 5.52], "NL|oosterhout": [51.65, 4.86], "NL|nijmegen": [51.84, 5.85], "NL|nieuwegein": [52.03, 5.08], "NL|maastricht": [50.85, 5.69], "NL|lelystad": [52.51, 5.48], "NL|leiden": [52.16, 4.49], "NL|leeuwarden": [53.2, 5.81], "NL|hoorn": [52.64, 5.06], "NL|hoofddorp": [52.3, 4.69], "NL|hilversum": [52.22, 5.18], "NL|hengelo": [52.27, 6.79], "NL|helmond": [51.48, 5.66], "NL|heerlen": [50.88, 5.98], "NL|hardenberg": [52.58, 6.62], "NL|haarlem": [52.38, 4.64], "NL|groningen": [53.22, 6.57], "NL|gouda": [52.02, 4.71], "NL|enschede": [52.22, 6.9], "NL|emmen": [52.78, 6.91], "NL|eindhoven": [51.44, 5.48], "NL|ede": [52.03, 5.66], "NL|dordrecht": [51.81, 4.67], "NL|deventer": [52.26, 6.16], "NL|den helder": [52.96, 4.76], "NL|delft": [52.01, 4.36], "NL|capelle aan den ijssel": [51.93, 4.58], "NL|breda": [51.59, 4.78], "NL|bergen op zoom": [51.5, 4.29], "NL|assen": [53, 6.56], "NL|arnhem": [51.98, 5.91], "NL|apeldoorn": [52.21, 5.97], "NL|amsterdam": [52.37, 4.89], "NL|amstelveen": [52.3, 4.86], "NL|amersfoort": [52.16, 5.39], "NL|alphen aan den rijn": [52.13, 4.66], "NL|almere stad": [52.37, 5.21], "NL|almelo": [52.36, 6.66], "NL|alkmaar": [52.63, 4.75], "NL|amsterdam zuidoost": [52.31, 4.97], "NO|trondheim": [63.43, 10.4], "NO|troms": [69.65, 18.96], "NO|stavanger": [58.97, 5.73], "NO|skien": [59.21, 9.61], "NO|sarpsborg": [59.28, 11.11], "NO|sandnes": [58.85, 5.74], "NO|oslo": [59.91, 10.75], "NO|kristiansand": [58.15, 8], "NO|fredrikstad": [59.22, 10.93], "NO|drammen": [59.74, 10.2], "NO|bergen": [60.39, 5.32], "NO|asker": [59.83, 10.44], "NP|pokhara": [28.27, 83.97], "NP|patan": [27.68, 85.31], "NP|mahendranagar": [28.96, 80.18], "NP|kathmandu": [27.7, 85.32], "NP|janakpur": [26.73, 85.93], "NP|hetauda": [27.43, 85.03], "NP|gulariya": [28.21, 81.35], "NP|dharan": [26.81, 87.28], "NP|dhangadhi": [28.7, 80.59], "NP|butwal": [27.7, 83.45], "NP|birganj": [27.02, 84.88], "NP|biratnagar": [26.46, 87.27], "NP|bharatpur": [27.68, 84.44], "NP|siddharthanagar": [27.5, 83.45], "NP|nepalgunj": [28.05, 81.62], "NP|inaruwa": [26.61, 87.15], "NP|triyuga": [26.79, 86.7], "NP|madhyapur thimi": [27.68, 85.39], "NZ|wellington": [-41.29, 174.78], "NZ|porirua": [-41.13, 174.85], "NZ|palmerston north": [-40.36, 175.61], "NZ|north shore": [-36.8, 174.75], "NZ|nelson": [-41.27, 173.28], "NZ|napier": [-39.49, 176.91], "NZ|manukau city": [-36.99, 174.88], "NZ|mangere": [-36.97, 174.8], "NZ|lower hutt": [-41.22, 174.92], "NZ|hastings": [-39.64, 176.85], "NZ|hamilton": [-37.78, 175.28], "NZ|dunedin": [-45.87, 170.5], "NZ|christchurch": [-43.53, 172.63], "NZ|auckland": [-36.85, 174.76], "NZ|tauranga": [-37.69, 176.17], "NZ|whangarei": [-35.73, 174.32], "NZ|rotorua": [-38.14, 176.25], "OM|sur": [22.57, 59.53], "OM|sohar": [24.35, 56.71], "OM|salalah": [17.02, 54.09], "OM|saham": [24.17, 56.89], "OM|nizwa": [22.93, 57.53], "OM|muscat": [23.58, 58.41], "OM|ibri": [23.23, 56.52], "OM|bawshar": [23.58, 58.4], "OM|barka": [23.68, 57.89], "OM|bahla": [22.98, 57.3], "OM|as suwayq": [23.85, 57.44], "OM|seeb": [23.67, 58.19], "OM|rustaq": [23.39, 57.42], "OM|al khaburah": [23.97, 57.09], "OM|al buraymi": [24.25, 55.79], "PA|tocumen": [9.09, -79.38], "PA|san miguelito": [9.05, -79.47], "PA|pedregal": [9.07, -79.43], "PA|panama": [8.99, -79.52], "PA|las cumbres": [9.09, -79.53], "PA|la chorrera": [8.88, -79.78], "PA|juan diaz": [9.05, -79.45], "PA|david": [8.43, -82.43], "PA|colon": [9.35, -79.9], "PA|arraijan": [8.95, -79.66], "PE|tumbes": [-3.57, -80.45], "PE|trujillo": [-8.12, -79.03], "PE|tingo maria": [-9.3, -76], "PE|talara": [-4.58, -81.27], "PE|sullana": [-4.9, -80.69], "PE|pucallpa": [-8.38, -74.55], "PE|piura": [-5.19, -80.63], "PE|paita": [-5.09, -81.11], "PE|jaen": [-5.71, -78.81], "PE|iquitos": [-3.75, -73.25], "PE|huaraz": [-9.53, -77.53], "PE|huanuco": [-9.93, -76.24], "PE|chulucanas": [-5.09, -80.16], "PE|chimbote": [-9.09, -78.58], "PE|chiclayo": [-6.77, -79.84], "PE|catacaos": [-5.27, -80.68], "PE|cajamarca": [-7.16, -78.5], "PE|tarma": [-11.42, -75.69], "PE|tacna": [-18.01, -70.25], "PE|santiago de surco": [-12.14, -77.01], "PE|san isidro": [-12.12, -77.05], "PE|puno": [-15.84, -70.02], "PE|pisco": [-13.71, -76.21], "PE|moquegua": [-17.2, -70.94], "PE|lima": [-12.04, -77.03], "PE|juliaca": [-15.5, -70.13], "PE|ilo": [-17.63, -71.34], "PE|ica": [-14.07, -75.73], "PE|huaral": [-11.49, -77.21], "PE|huancayo": [-12.07, -75.2], "PE|huacho": [-11.11, -77.6], "PE|cusco": [-13.52, -71.97], "PE|chosica": [-11.94, -76.71], "PE|chincha alta": [-13.41, -76.13], "PE|cerro de pasco": [-10.67, -76.26], "PE|callao": [-12.06, -77.12], "PE|ayacucho": [-13.16, -74.22], "PE|arequipa": [-16.4, -71.53], "PE|abancay": [-13.63, -72.88], "PG|port moresby": [-9.48, 147.15], "PG|lae": [-6.72, 147], "PH|zamboanga": [6.91, 122.07], "PH|victorias": [10.9, 123.07], "PH|nia valencia": [7.91, 125.09], "PH|urdaneta": [15.98, 120.57], "PH|ualog": [10.57, 123.39], "PH|tuguegarao": [17.62, 121.72], "PH|toledo": [10.38, 123.64], "PH|tinongan": [10.22, 123.04], "PH|taytay": [14.56, 121.13], "PH|tarlac city": [15.48, 120.6], "PH|tanza": [14.68, 120.94], "PH|tanay": [14.5, 121.28], "PH|tanauan": [14.09, 121.15], "PH|talisay": [10.24, 123.85], "PH|talavera": [15.59, 120.92], "PH|magugpo poblacion": [7.45, 125.8], "PH|taguig": [14.52, 121.08], "PH|tagbilaran city": [9.66, 123.85], "PH|tagaytay": [14.1, 120.93], "PH|tacurong": [6.69, 124.68], "PH|tacloban": [11.24, 125], "PH|tabaco": [13.36, 123.73], "PH|surigao": [9.79, 125.5], "PH|subic": [14.88, 120.23], "PH|sorsogon": [12.97, 123.99], "PH|solana": [17.65, 121.69], "PH|silang": [14.22, 120.97], "PH|santo tomas": [14.11, 121.14], "PH|santol": [15.16, 120.57], "PH|santiago": [16.69, 121.55], "PH|santa rosa": [14.31, 121.11], "PH|santa cruz": [14.28, 121.42], "PH|san pedro": [14.36, 121.05], "PH|san pablo": [14.07, 121.33], "PH|san miguel": [15.14, 120.98], "PH|san mateo": [14.7, 121.12], "PH|san juan": [14.6, 121.03], "PH|san jose del monte": [14.81, 121.05], "PH|san jose": [12.35, 121.07], "PH|san ildefonso": [15.08, 120.94], "PH|san fernando": [15.03, 120.68], "PH|sagay": [10.94, 123.42], "PH|roxas city": [11.59, 122.75], "PH|quezon city": [14.65, 121.05], "PH|pulong santa cruz": [14.27, 121.08], "PH|pulilan": [14.9, 120.85], "PH|puerto princesa": [9.74, 118.74], "PH|polomolok": [6.22, 125.06], "PH|polangui": [13.29, 123.49], "PH|plaridel": [14.89, 120.86], "PH|patuto": [14.12, 120.97], "PH|pasay": [14.54, 121], "PH|panalanoy": [11.25, 125.01], "PH|panabo": [7.31, 125.68], "PH|pagadian": [7.83, 123.44], "PH|ozamiz city": [8.15, 123.84], "PH|ormoc": [11.01, 124.61], "PH|olongapo": [14.83, 120.28], "PH|obando": [14.71, 120.94], "PH|norzagaray": [14.91, 121.05], "PH|navotas": [14.67, 120.95], "PH|nasugbu": [14.07, 120.63], "PH|naic": [14.32, 120.77], "PH|naga": [13.62, 123.18], "PH|muricay": [7.83, 123.48], "PH|rodriguez": [14.76, 121.2], "PH|monkayo": [7.82, 126.05], "PH|minglanilla": [10.24, 123.8], "PH|meycauayan": [14.74, 120.96], "PH|mati": [6.96, 126.22], "PH|mariveles": [14.43, 120.49], "PH|marilao": [14.76, 120.95], "PH|mariano": [8.83, 125.12], "PH|marawi city": [8, 124.28], "PH|mantampay": [8.17, 124.22], "PH|mansilingan": [10.63, 122.98], "PH|manila": [14.6, 120.98], "PH|mangaldan": [16.07, 120.4], "PH|mandaue city": [10.32, 123.92], "PH|mandaluyong city": [14.58, 121.04], "PH|manaoag": [16.04, 120.49], "PH|malungun": [6.28, 125.28], "PH|malolos": [14.84, 120.81], "PH|malaybalay": [8.16, 125.13], "PH|makati city": [14.55, 121.03], "PH|magalang": [15.22, 120.66], "PH|mabalacat city": [15.22, 120.57], "PH|lucena": [13.93, 121.62], "PH|lubao": [14.94, 120.6], "PH|los banos": [14.17, 121.24], "PH|lipa city": [13.94, 121.16], "PH|lingayen": [16.02, 120.23], "PH|limay": [14.56, 120.6], "PH|libon": [13.3, 123.44], "PH|libertad": [8.94, 125.5], "PH|legaspi": [13.14, 123.74], "PH|las pinas": [14.45, 120.98], "PH|lapu lapu city": [10.31, 123.95], "PH|laoag": [18.2, 120.6], "PH|koronadal": [6.5, 124.85], "PH|kidapawan": [7.01, 125.09], "PH|kawit": [14.44, 120.9], "PH|kalibo poblacion": [11.71, 122.36], "PH|kabankalan": [9.98, 122.81], "PH|jolo": [6.05, 121], "PH|city of isabela": [6.7, 121.97], "PH|iriga city": [13.43, 123.41], "PH|imus": [14.43, 120.94], "PH|iloilo": [10.7, 122.56], "PH|iligan city": [8.25, 124.4], "PH|iligan": [8.23, 124.24], "PH|ilagan": [17.15, 121.89], "PH|hagonoy": [14.83, 120.73], "PH|guyong": [14.84, 120.98], "PH|guiguinto": [14.83, 120.88], "PH|general trias": [14.39, 120.88], "PH|general santos": [6.11, 125.17], "PH|gapan": [15.31, 120.95], "PH|dumaguete": [9.31, 123.3], "PH|dipolog": [8.57, 123.33], "PH|dinalupihan": [14.88, 120.45], "PH|digos": [6.75, 125.36], "PH|davao": [7.07, 125.61], "PH|dasmarinas": [14.33, 120.94], "PH|dapitan": [8.66, 123.42], "PH|danao": [10.52, 124.03], "PH|dagupan": [16.04, 120.33], "PH|daet": [14.11, 122.96], "PH|cotabato": [7.22, 124.25], "PH|concepcion": [15.33, 120.66], "PH|cebu city": [10.32, 123.89], "PH|cavite city": [14.48, 120.9], "PH|catbalogan": [11.78, 124.89], "PH|carmona": [14.31, 121.06], "PH|capas": [15.33, 120.59], "PH|candelaria": [13.93, 121.42], "PH|calumpit": [14.92, 120.77], "PH|caloocan city": [14.65, 120.97], "PH|calbayog city": [12.07, 124.6], "PH|calapan": [13.41, 121.18], "PH|calamba": [14.21, 121.17], "PH|cainta": [14.58, 121.12], "PH|cagayan de oro": [8.48, 124.65], "PH|cadiz": [10.95, 123.29], "PH|cabuyao": [14.27, 121.13], "PH|cabanatuan city": [15.49, 120.97], "PH|butuan": [8.95, 125.54], "PH|bulaon": [15.08, 120.66], "PH|bulacan": [14.79, 120.88], "PH|budta": [7.2, 124.44], "PH|bocaue": [14.8, 120.93], "PH|bislig": [8.22, 126.32], "PH|binonga": [10.77, 122.98], "PH|binangonan": [14.46, 121.19], "PH|binan": [14.34, 121.08], "PH|batangas": [13.76, 121.06], "PH|batac city": [18.06, 120.56], "PH|banga": [6.42, 124.78], "PH|baliuag": [14.95, 120.9], "PH|balayan": [13.94, 120.73], "PH|balanga": [14.68, 120.54], "PH|balagtas": [14.82, 120.87], "PH|bais": [9.59, 123.12], "PH|baguio": [16.42, 120.59], "PH|bago city": [10.53, 122.83], "PH|bacoor": [14.46, 120.94], "PH|bacolod city": [10.67, 122.95], "PH|arayat": [15.15, 120.77], "PH|apalit": [14.95, 120.77], "PH|antipolo": [14.63, 121.12], "PH|angono": [14.53, 121.15], "PH|angeles city": [15.15, 120.58], "PH|malingao": [7.16, 124.48], "PH|pasig city": [14.59, 121.06], "PK|rawala kot": [33.86, 73.76], "PK|khairpur mir s": [27.53, 68.76], "PK|zhob": [31.34, 69.45], "PK|wazirabad": [32.44, 74.12], "PK|vihari": [30.04, 72.36], "PK|turbat": [26, 63.05], "PK|tordher": [33.99, 72.29], "PK|toba tek singh": [30.97, 72.48], "PK|tando muhammad khan": [25.12, 68.54], "PK|tando allahyar": [25.46, 68.72], "PK|tando adam": [25.77, 68.66], "PK|swabi": [34.12, 72.47], "PK|sukkur": [27.7, 68.86], "PK|sibi": [29.54, 67.88], "PK|sialkot": [32.49, 74.53], "PK|shujaabad": [29.88, 71.29], "PK|shorkot": [31.91, 70.88], "PK|shikarpur": [27.96, 68.64], "PK|shekhupura": [31.71, 73.99], "PK|shakargarh": [32.26, 75.16], "PK|shahkot": [31.57, 73.49], "PK|shahdadpur": [25.93, 68.62], "PK|shahdad kot": [27.85, 67.91], "PK|shabqadar": [34.22, 71.55], "PK|sargodha": [32.09, 72.67], "PK|sangla hill": [31.72, 73.38], "PK|sanghar": [26.05, 68.95], "PK|sambrial": [32.48, 74.35], "PK|sahiwal": [30.67, 73.1], "PK|saddiqabad": [28.31, 70.13], "PK|rohri": [27.69, 68.9], "PK|rawalpindi": [33.6, 73.05], "PK|rajanpur": [29.1, 70.33], "PK|rahim yar khan": [28.42, 70.3], "PK|chenab nagar": [31.76, 72.91], "PK|quetta": [30.18, 67], "PK|kambar": [27.59, 68], "PK|peshawar": [34.01, 71.58], "PK|pattoki": [31.02, 73.85], "PK|pasrur": [32.26, 74.66], "PK|pano aqil": [27.86, 69.11], "PK|pakpattan": [30.34, 73.39], "PK|okara": [30.81, 73.45], "PK|new mirpur": [33.15, 73.75], "PK|nawabshah": [26.24, 68.4], "PK|narowal": [32.1, 74.87], "PK|nankana sahib": [31.45, 73.71], "PK|muzaffargarh": [30.07, 71.19], "PK|muzaffarabad": [34.37, 73.47], "PK|muridke": [31.8, 74.26], "PK|multan": [30.2, 71.48], "PK|moro": [26.66, 68], "PK|mirpur khas": [25.53, 69.01], "PK|mingora": [34.78, 72.36], "PK|mianwali": [32.58, 71.53], "PK|mian channun": [30.44, 72.36], "PK|matli": [25.04, 68.66], "PK|mardan": [34.2, 72.05], "PK|mansehra": [34.33, 73.2], "PK|mandi bahauddin": [32.59, 73.49], "PK|malir cantonment": [24.94, 67.21], "PK|mailsi": [29.8, 72.17], "PK|lodhran": [29.53, 71.63], "PK|layyah": [30.96, 70.94], "PK|larkana": [27.56, 68.21], "PK|lala musa": [32.7, 73.96], "PK|lahore": [31.56, 74.35], "PK|kotri": [25.37, 68.31], "PK|kot malik barkhurdar": [30.2, 66.99], "PK|kotli": [33.52, 73.9], "PK|kot addu": [30.47, 70.97], "PK|kohat": [33.58, 71.45], "PK|khuzdar": [27.81, 66.61], "PK|khushab": [32.3, 72.35], "PK|kharian": [32.82, 73.89], "PK|khanpur": [28.65, 70.66], "PK|kasur": [31.12, 74.45], "PK|karachi": [24.86, 67.01], "PK|kandhkot": [28.25, 69.18], "PK|kamoke": [31.98, 74.22], "PK|kamalia": [30.73, 72.65], "PK|kahror pakka": [29.62, 71.91], "PK|kabirwala": [30.4, 71.86], "PK|jhelum": [32.93, 73.73], "PK|jhang sadr": [31.27, 72.32], "PK|jaranwala": [31.33, 73.42], "PK|jampur": [29.64, 70.6], "PK|jalalpur jattan": [32.64, 74.21], "PK|jacobabad": [28.28, 68.44], "PK|islamabad": [33.72, 73.04], "PK|hyderabad": [25.39, 68.37], "PK|hujra shah muqim": [30.74, 73.82], "PK|haveli lakha": [30.45, 73.69], "PK|hasilpur": [29.69, 72.55], "PK|harunabad": [29.61, 73.14], "PK|haripur": [34, 72.93], "PK|hafizabad": [32.07, 73.69], "PK|gwadar": [25.12, 62.33], "PK|gujrat": [32.57, 74.08], "PK|gujranwala": [32.16, 74.19], "PK|gujar khan": [33.25, 73.3], "PK|gojra": [31.15, 72.68], "PK|ghotki": [28, 69.32], "PK|faisalabad": [31.42, 73.09], "PK|dipalpur": [30.67, 73.65], "PK|dera ismail khan": [31.83, 70.9], "PK|dera ghazi khan": [30.05, 70.64], "PK|daska kalan": [32.32, 74.35], "PK|dadu": [26.73, 67.78], "PK|chunian": [30.97, 73.98], "PK|chuchar kana mandi": [31.75, 73.8], "PK|chishtian": [29.8, 72.86], "PK|chiniot": [31.72, 72.98], "PK|chichawatni": [30.53, 72.69], "PK|charsadda": [34.15, 71.74], "PK|chaman": [30.92, 66.45], "PK|chakwal": [32.93, 72.85], "PK|burewala": [30.17, 72.65], "PK|bhimbar": [32.97, 74.08], "PK|bhalwal": [32.27, 72.9], "PK|bhakkar": [31.63, 71.06], "PK|mianke mor": [31.2, 73.95], "PK|battagram": [34.68, 73.02], "PK|bahawalpur": [29.4, 71.68], "PK|bahawalnagar": [30.55, 73.39], "PK|badin": [24.66, 68.84], "PK|attock city": [33.77, 72.36], "PK|arifwala": [30.29, 73.07], "PK|ahmadpur east": [29.14, 71.26], "PK|abbottabad": [34.15, 73.21], "PK|nowshera cantonment": [34, 72], "PL|zoliborz": [52.27, 20.99], "PL|zamosc": [50.72, 23.25], "PL|wola": [52.24, 20.99], "PL|wawer": [52.2, 21.18], "PL|warsaw": [52.23, 21.01], "PL|tomaszow mazowiecki": [51.53, 20.01], "PL|tarnow": [50.01, 20.99], "PL|tarnobrzeg": [50.57, 21.68], "PL|targowek": [52.29, 21.05], "PL|suwa ki": [54.11, 22.93], "PL|starachowice": [51.04, 21.07], "PL|stalowa wola": [50.58, 22.05], "PL|srodmiescie": [52.23, 21.02], "PL|siedlce": [52.17, 22.29], "PL|rzeszow": [50.04, 22], "PL|radom": [51.4, 21.15], "PL|przemysl": [49.78, 22.77], "PL|pruszkow": [52.17, 20.81], "PL|ostrowiec swietokrzyski": [50.93, 21.39], "PL|ostro eka": [53.09, 21.58], "PL|olsztyn": [53.78, 20.49], "PL|ochota": [52.22, 20.99], "PL|nowy sacz": [49.62, 20.7], "PL|mokotow": [52.19, 21.03], "PL|mielec": [50.29, 21.42], "PL|lublin": [51.25, 22.57], "PL|omza": [53.18, 22.06], "PL|legionowo": [52.4, 20.93], "PL|kielce": [50.87, 20.63], "PL|e k": [53.83, 22.36], "PL|che m": [51.14, 23.47], "PL|bielany": [52.29, 20.94], "PL|bia ystok": [53.13, 23.16], "PL|bia o eka": [52.32, 20.97], "PL|bia a podlaska": [52.03, 23.12], "PL|bemowo": [52.25, 20.91], "PL|zory": [50.05, 18.7], "PL|zielona gora": [51.94, 15.51], "PL|zgierz": [51.86, 19.41], "PL|zawiercie": [50.49, 19.42], "PL|zabrze": [50.32, 18.79], "PL|wroc aw": [51.1, 17.03], "PL|w oc awek": [52.65, 19.07], "PL|wa brzych": [50.77, 16.28], "PL|tychy": [50.14, 18.97], "PL|torun": [53.01, 18.6], "PL|tczew": [54.09, 18.78], "PL|tarnowskie gory": [50.45, 18.86], "PL|szczecin": [53.43, 14.55], "PL|swietoch owice": [50.3, 18.92], "PL|swidnica": [50.84, 16.49], "PL|stargard": [53.34, 15.05], "PL|sosnowiec": [50.29, 19.1], "PL|s upsk": [54.46, 17.03], "PL|siemianowice slaskie": [50.33, 19.03], "PL|rybnik": [50.1, 18.54], "PL|ruda slaska": [50.26, 18.86], "PL|raciborz": [50.09, 18.22], "PL|poznan": [52.41, 16.93], "PL|p ock": [52.55, 19.71], "PL|piotrkow trybunalski": [51.41, 19.7], "PL|pi a": [53.15, 16.74], "PL|piekary slaskie": [50.38, 18.93], "PL|pabianice": [51.66, 19.35], "PL|ostrow wielkopolski": [51.66, 17.81], "PL|opole": [50.67, 17.93], "PL|mys owice": [50.21, 19.17], "PL|lubin": [51.4, 16.2], "PL|odz": [51.77, 19.47], "PL|leszno": [51.84, 16.57], "PL|legnica": [51.21, 16.16], "PL|krakow": [50.06, 19.94], "PL|koszalin": [54.19, 16.17], "PL|konin": [52.22, 18.25], "PL|kedzierzyn kozle": [50.35, 18.23], "PL|katowice": [50.26, 19.03], "PL|kalisz": [51.76, 18.09], "PL|jelenia gora": [50.9, 15.73], "PL|jaworzno": [50.21, 19.27], "PL|jastrzebie zdroj": [49.96, 18.57], "PL|inowroc aw": [52.8, 18.26], "PL|grudziadz": [53.48, 18.75], "PL|gorzow wielkopolski": [52.74, 15.23], "PL|gniezno": [52.53, 17.58], "PL|g ogow": [51.66, 16.08], "PL|gliwice": [50.3, 18.68], "PL|gdynia": [54.52, 18.53], "PL|gdansk": [54.35, 18.65], "PL|fordon": [53.15, 18.17], "PL|elblag": [54.15, 19.41], "PL|dabrowa gornicza": [50.33, 19.2], "PL|czestochowa": [50.8, 19.12], "PL|chorzow": [50.31, 18.97], "PL|bytom": [50.35, 18.93], "PL|bydgoszcz": [53.12, 18.01], "PL|bielsko biala": [49.82, 19.05], "PL|be chatow": [51.37, 19.36], "PL|bedzin": [50.33, 19.13], "PL|ursynow": [52.15, 21.05], "PL|praga po noc": [52.25, 21.03], "PL|praga po udnie": [52.24, 21.09], "PR|bayamon": [18.4, -66.16], "PR|caguas": [18.23, -66.05], "PR|carolina": [18.38, -65.96], "PR|guaynabo": [18.36, -66.11], "PR|mayaguez": [18.2, -67.14], "PR|ponce": [18.01, -66.62], "PR|san juan": [18.47, -66.11], "PR|trujillo alto": [18.35, -66.01], "PS|rafah": [31.3, 34.24], "PS|khan yunis": [31.34, 34.31], "PS|jabalya": [31.53, 34.48], "PS|gaza": [31.5, 34.47], "PS|dayr al balah": [31.42, 34.35], "PS|bayt lahya": [31.55, 34.5], "PS|nablus": [32.22, 35.25], "PS|hebron": [31.53, 35.09], "PS|east jerusalem": [31.78, 35.23], "PT|vila vicosa": [38.78, -7.42], "PT|vila real de santo antonio": [37.2, -7.42], "PT|vila nova da barquinha": [39.46, -8.44], "PT|vila franca de xira": [38.96, -8.99], "PT|vieira de leiria": [39.87, -8.93], "PT|vidigueira": [38.21, -7.8], "PT|vialonga": [38.87, -9.08], "PT|ventosa": [39.13, -9.08], "PT|vendas novas": [38.68, -8.46], "PT|vale da amoreira": [39.07, -7.7], "PT|unhos": [38.82, -9.12], "PT|trafaria": [38.67, -9.23], "PT|torres vedras": [39.09, -9.26], "PT|torres novas": [39.48, -8.54], "PT|tomar": [39.6, -8.41], "PT|tavira": [37.13, -7.65], "PT|sobreda": [38.65, -9.19], "PT|sintra": [38.8, -9.38], "PT|sines": [37.96, -8.87], "PT|silves": [37.19, -8.44], "PT|silveira": [39.11, -9.36], "PT|sesimbra": [38.44, -9.1], "PT|setubal": [38.52, -8.89], "PT|serta": [39.8, -8.1], "PT|serpa": [37.95, -7.6], "PT|sao vicente": [32.8, -17.04], "PT|sao roque": [32.67, -16.92], "PT|sao martinho": [32.64, -16.94], "PT|sao joao da talha": [38.82, -9.1], "PT|sao joao das lampas": [38.87, -9.4], "PT|sao domingos de rana": [38.7, -9.34], "PT|sao bras de alportel": [37.15, -7.89], "PT|sao bartolomeu de messines": [37.26, -8.29], "PT|santo antonio da charneca": [38.63, -9.03], "PT|santo andre": [39.06, -8.24], "PT|santiago do cacem": [38.02, -8.69], "PT|santarem": [39.23, -8.68], "PT|santana": [32.8, -16.88], "PT|santa iria da azoia": [38.84, -9.1], "PT|santa cruz": [32.69, -16.79], "PT|samora correia": [38.94, -8.87], "PT|salvaterra de magos": [39.03, -8.79], "PT|sacavem": [38.79, -9.11], "PT|rio maior": [39.34, -8.94], "PT|rio de mouro": [38.77, -9.33], "PT|ribeira brava": [32.67, -17.06], "PT|riachos": [39.44, -8.51], "PT|reguengos de monsaraz": [38.43, -7.53], "PT|redondo": [38.65, -7.55], "PT|ramada": [38.8, -9.19], "PT|quinta do anjo": [38.57, -8.94], "PT|queluz": [38.76, -9.25], "PT|queijas": [38.72, -9.26], "PT|quarteira": [37.07, -8.1], "PT|pragal": [38.67, -9.17], "PT|povoa de santo adriao": [38.8, -9.17], "PT|povoa de santa iria": [38.86, -9.06], "PT|porto salvo": [38.72, -9.3], "PT|porto de mos": [39.6, -8.82], "PT|portimao": [37.14, -8.54], "PT|portalegre": [39.29, -7.43], "PT|pontinha": [38.77, -9.2], "PT|ponte de sor": [39.25, -8.01], "PT|pombal": [39.92, -8.63], "PT|pinhal novo": [38.63, -8.91], "PT|piedade": [38.67, -9.16], "PT|peniche": [39.36, -9.38], "PT|pataias": [39.67, -9], "PT|parede": [38.69, -9.35], "PT|palmela": [38.57, -8.9], "PT|paco de arcos": [38.7, -9.29], "PT|ourem": [39.64, -8.59], "PT|olival do basto": [38.79, -9.17], "PT|olivais": [38.77, -9.11], "PT|olhao": [37.03, -7.84], "PT|oleiros": [39.92, -7.91], "PT|oeiras": [38.69, -9.31], "PT|odivelas": [38.79, -9.18], "PT|odemira": [37.6, -8.64], "PT|obidos": [39.36, -9.16], "PT|nossa senhora do monte": [32.67, -16.9], "PT|nisa": [39.51, -7.65], "PT|nazare": [39.6, -9.07], "PT|moura": [38.14, -7.45], "PT|moscavide e portela": [38.78, -9.1], "PT|montijo": [38.71, -8.97], "PT|monte real": [39.85, -8.86], "PT|montemor o novo": [38.65, -8.21], "PT|monte estoril": [38.71, -9.41], "PT|monsanto": [39.46, -8.71], "PT|monchique": [37.32, -8.56], "PT|moncarapacho": [37.08, -7.79], "PT|moita": [38.65, -8.99], "PT|milharado": [38.95, -9.2], "PT|mertola": [37.64, -7.66], "PT|mem martins": [38.79, -9.34], "PT|massama": [38.75, -9.28], "PT|marinhais": [39.05, -8.7], "PT|marinha grande": [39.75, -8.93], "PT|mafra": [38.94, -9.33], "PT|machico": [32.72, -16.77], "PT|maceira": [39.69, -8.89], "PT|lourinha": [39.24, -9.31], "PT|lourical": [40, -8.74], "PT|loures": [38.83, -9.17], "PT|loule": [37.14, -8.02], "PT|lisbon": [38.72, -9.13], "PT|linda a velha": [38.71, -9.24], "PT|leiria": [39.74, -8.81], "PT|lavradio": [38.67, -9.05], "PT|laranjeiro": [37.07, -7.81], "PT|laranjeira": [38.66, -9.15], "PT|lagos": [37.1, -8.67], "PT|lagoa": [37.74, -25.57], "PT|grandola": [38.18, -8.57], "PT|funchal": [32.67, -16.93], "PT|fontanelas": [38.85, -9.44], "PT|ferreiras": [37.13, -8.24], "PT|fazendas de almeirim": [39.18, -8.57], "PT|fatima": [39.62, -8.65], "PT|faro": [37.02, -7.93], "PT|famoes": [38.79, -9.21], "PT|evora": [38.57, -7.9], "PT|estremoz": [38.84, -7.59], "PT|estoril": [38.71, -9.4], "PT|estombar": [37.15, -8.49], "PT|ericeira": [38.96, -9.42], "PT|entroncamento": [39.47, -8.47], "PT|elvas": [38.88, -7.16], "PT|costa de caparica": [38.64, -9.24], "PT|coruche": [38.96, -8.53], "PT|corroios": [38.64, -9.15], "PT|colares": [38.8, -9.45], "PT|charneca": [38.78, -9.14], "PT|charneca de caparica": [38.62, -9.19], "PT|caxias": [38.7, -9.28], "PT|castro marim": [37.22, -7.44], "PT|castelo branco": [39.82, -7.49], "PT|castanheira do ribatejo": [38.99, -8.97], "PT|cascais": [38.7, -9.42], "PT|cartaxo": [39.16, -8.79], "PT|carregado": [39.02, -8.98], "PT|carnaxide": [38.73, -9.25], "PT|carcavelos": [38.69, -9.32], "PT|caranguejeira": [39.75, -8.71], "PT|caparica": [38.66, -9.2], "PT|canico": [32.65, -16.84], "PT|canecas": [38.81, -9.23], "PT|campo maior": [39.02, -7.06], "PT|camarate": [38.8, -9.13], "PT|camara de lobos": [32.65, -16.98], "PT|camacha": [32.68, -16.84], "PT|caldas da rainha": [39.4, -9.14], "PT|cacilhas": [38.69, -9.15], "PT|cacem": [38.77, -9.3], "PT|bombarral": [39.27, -9.16], "PT|bobadela": [38.81, -9.1], "PT|benedita": [39.42, -8.97], "PT|benavente": [38.98, -8.81], "PT|benfica": [38.75, -9.2], "PT|belas": [38.78, -9.26], "PT|beja": [38.02, -7.86], "PT|beato antonio": [38.73, -9.1], "PT|batalha": [39.66, -8.82], "PT|barreiro": [38.66, -9.07], "PT|barcarena": [38.73, -9.28], "PT|azambuja": [39.07, -8.87], "PT|atouguia da baleia": [39.34, -9.33], "PT|arruda dos vinhos": [38.98, -9.08], "PT|arrentela": [38.63, -9.1], "PT|apelacao": [38.81, -9.13], "PT|amora": [38.63, -9.12], "PT|amadora": [38.75, -9.23], "PT|alvor": [37.13, -8.59], "PT|alpiarca": [39.26, -8.58], "PT|almodovar": [37.51, -8.06], "PT|almeirim": [39.21, -8.63], "PT|almargem": [38.84, -9.27], "PT|almancil": [37.09, -8.03], "PT|almada": [38.68, -9.16], "PT|aljustrel": [37.88, -8.17], "PT|aljubarrota": [39.57, -8.93], "PT|aljezur": [37.32, -8.8], "PT|alhos vedros": [38.65, -9.02], "PT|alhandra": [38.93, -9.01], "PT|algueirao": [38.8, -9.34], "PT|alges": [38.7, -9.23], "PT|alenquer": [39.05, -9.01], "PT|aldeia de paio pires": [38.62, -9.08], "PT|alcochete": [38.76, -8.96], "PT|alcobaca": [39.55, -8.98], "PT|alcanede": [39.42, -8.82], "PT|alcains": [39.92, -7.46], "PT|alcacer do sal": [38.37, -8.51], "PT|alcabideche": [38.73, -9.41], "PT|albufeira": [37.09, -8.25], "PT|a dos cunhados": [39.15, -9.3], "PT|abrantes": [39.47, -8.2], "PT|viseu": [40.66, -7.91], "PT|vinhais": [41.84, -7.01], "PT|vilela": [41.23, -7.6], "PT|vila real": [41.3, -7.74], "PT|vilar do paraiso": [41.09, -8.62], "PT|vilar de andorinho": [41.11, -8.59], "PT|vila nova de paiva": [40.85, -7.73], "PT|vila nova de gaia": [41.12, -8.61], "PT|vila nova de foz coa": [41.08, -7.14], "PT|vila nova de famalicao": [41.41, -8.52], "PT|vila nova da telha": [41.07, -8.64], "PT|vila mea": [41.25, -8.18], "PT|vila do conde": [41.35, -8.75], "PT|viana do castelo": [41.69, -8.83], "PT|valongo": [41.19, -8.5], "PT|valega": [40.84, -8.58], "PT|vale de cambra": [40.85, -8.39], "PT|valbom": [41.13, -8.56], "PT|valadares": [41.15, -7.98], "PT|urgeses": [41.43, -8.3], "PT|trofa": [41.34, -8.56], "PT|torre de moncorvo": [41.17, -7.05], "PT|tondela": [40.52, -8.08], "PT|tavarede": [40.17, -8.85], "PT|tabuaco": [41.12, -7.57], "PT|tabua": [40.36, -8.03], "PT|soure": [40.06, -8.63], "PT|sobrado": [41.21, -8.45], "PT|silvalde": [40.99, -8.63], "PT|serzedo": [41.41, -8.23], "PT|sernancelhe": [40.9, -7.49], "PT|sequeira": [40.55, -7.23], "PT|senhora da hora": [41.19, -8.65], "PT|semelhe": [41.55, -8.46], "PT|selho": [41.42, -8.35], "PT|seia": [40.42, -7.71], "PT|sao romao do coronado": [41.29, -8.56], "PT|sao romao": [40.4, -7.71], "PT|sao pedro da cova": [41.14, -8.5], "PT|sao miguel do couto": [41.33, -8.46], "PT|sao mamede de infesta": [41.19, -8.61], "PT|sao joao de ver": [40.96, -8.55], "PT|sao joao da pesqueira": [41.15, -7.4], "PT|sao joao da madeira": [40.9, -8.49], "PT|sao joao": [40.87, -8.61], "PT|sao felix da marinha": [41.04, -8.62], "PT|santo tirso": [41.34, -8.48], "PT|santo antonio dos olivais": [40.22, -8.41], "PT|santa cruz do bispo": [41.21, -8.67], "PT|santa comba dao": [40.4, -8.13], "PT|santa clara": [40.2, -8.44], "PT|sandim": [41.04, -8.51], "PT|sande": [41.7, -8.39], "PT|sabrosa": [41.27, -7.58], "PT|rio tinto": [41.18, -8.56], "PT|rio de loba": [40.67, -7.88], "PT|ribeirao": [41.36, -8.57], "PT|refojos de basto": [41.51, -8], "PT|rebordosa": [41.22, -8.41], "PT|real": [41.56, -8.44], "PT|povoa de varzim": [41.38, -8.76], "PT|povoa de lanhoso": [41.58, -8.27], "PT|porto": [41.15, -8.61], "PT|ponte de lima": [41.77, -8.58], "PT|ponte": [41.47, -8.33], "PT|poiares": [40.21, -8.26], "PT|peso da regua": [41.16, -7.79], "PT|perozinho": [41.07, -8.59], "PT|perafita": [41.18, -8.25], "PT|penafiel": [41.21, -8.28], "PT|pedroucos": [41.19, -8.59], "PT|pedroso": [41.41, -8.75], "PT|paredes": [41.2, -8.33], "PT|pacos de ferreira": [41.28, -8.38], "PT|ovar": [40.86, -8.63], "PT|oliveira do douro": [41.12, -8.58], "PT|oliveira do bairro": [40.51, -8.49], "PT|oliveira de azemeis": [40.84, -8.48], "PT|oliveira": [41.48, -8.47], "PT|olival": [41.05, -8.54], "PT|oia": [40.54, -8.54], "PT|nogueira da regedoura": [41.01, -8.59], "PT|negrelos": [41.35, -8.4], "PT|murtosa": [40.74, -8.64], "PT|mozelos": [41.87, -8.4], "PT|moreira de conegos": [41.39, -8.34], "PT|moreira": [41.25, -8.65], "PT|mondim de basto": [41.41, -7.95], "PT|moncao": [42.08, -8.48], "PT|moimenta da beira": [40.98, -7.62], "PT|mirandela": [41.49, -7.19], "PT|miranda do douro": [41.5, -6.27], "PT|miranda do corvo": [40.09, -8.33], "PT|mira": [40.43, -8.74], "PT|merelim": [41.59, -8.47], "PT|melres": [41.07, -8.4], "PT|meadela": [41.71, -8.8], "PT|matosinhos": [41.18, -8.69], "PT|marinhas": [41.56, -8.78], "PT|margaride": [41.36, -8.2], "PT|marco de canavezes": [41.18, -8.15], "PT|mangualde": [40.6, -7.76], "PT|maia": [41.24, -8.62], "PT|madalena": [41.22, -8.33], "PT|macedo de cavaleiros": [41.54, -6.96], "PT|lousa": [40.12, -8.25], "PT|lourosa": [40.98, -8.55], "PT|lordelo": [41.23, -8.4], "PT|lobao": [40.99, -8.49], "PT|leca do bailio": [41.21, -8.63], "PT|leca da palmeira": [41.19, -8.7], "PT|lavra": [41.26, -8.72], "PT|lamego": [41.1, -7.81], "PT|lamas": [40.99, -8.57], "PT|jovim": [41.11, -8.52], "PT|joane": [41.44, -8.41], "PT|ilhavo": [40.6, -8.67], "PT|gulpilhares": [41.08, -8.63], "PT|guimaraes": [41.44, -8.3], "PT|guifoes": [41.2, -8.67], "PT|guarda": [40.54, -7.27], "PT|grijo": [41.03, -8.58], "PT|gondomar": [41.14, -8.53], "PT|gondizalves": [41.54, -8.46], "PT|gemunde": [41.27, -8.65], "PT|gandra": [41.2, -8.43], "PT|galegos": [41.56, -8.57], "PT|gafanha da nazare": [40.64, -8.71], "PT|fundao": [40.14, -7.5], "PT|freamunde": [41.29, -8.34], "PT|foz do sousa": [41.1, -8.5], "PT|foz do douro": [41.15, -8.67], "PT|figueira da foz": [40.15, -8.86], "PT|fiaes": [40.99, -8.53], "PT|ferreiros": [41.35, -8.55], "PT|felgueiras": [41.37, -8.19], "PT|feira": [40.93, -8.54], "PT|apulia e fao": [41.51, -8.77], "PT|fanzeres": [41.17, -8.53], "PT|fafe": [41.45, -8.17], "PT|esposende": [41.54, -8.78], "PT|espinho": [41.01, -8.64], "PT|esmoriz": [40.96, -8.63], "PT|esgueira": [40.65, -8.63], "PT|ermesinde": [41.22, -8.55], "PT|eixo": [40.63, -8.57], "PT|darque": [41.68, -8.77], "PT|custoias": [41.11, -7.32], "PT|cucujaes": [40.87, -8.51], "PT|covilha": [40.28, -7.51], "PT|condeixa a nova": [40.11, -8.5], "PT|coimbra": [40.21, -8.42], "PT|chaves": [41.74, -7.47], "PT|casteloes de cepeda": [41.2, -8.34], "PT|carregal do sal": [40.43, -8], "PT|carrazeda de anciaes": [41.24, -7.31], "PT|cantanhede": [40.35, -8.59], "PT|canidelo": [41.12, -8.65], "PT|canelas": [41.08, -8.6], "PT|campo": [41.19, -8.46], "PT|calendario": [41.4, -8.53], "PT|caldelas": [41.67, -8.38], "PT|caldas de vizela": [41.38, -8.31], "PT|caldas das taipas": [41.48, -8.35], "PT|cabeceiras de basto": [41.51, -7.99], "PT|buarcos": [40.17, -8.88], "PT|brito": [41.46, -8.36], "PT|branca": [40.77, -8.48], "PT|braganca": [41.81, -6.76], "PT|braga": [41.55, -8.42], "PT|bougado": [41.34, -8.55], "PT|boticas": [41.69, -7.67], "PT|beduido": [40.76, -8.56], "PT|barrosas": [41.36, -8.3], "PT|barcelos": [41.53, -8.62], "PT|baiao": [41.16, -8.03], "PT|baguim do monte": [41.19, -8.54], "PT|azenha": [41.08, -8.62], "PT|avintes": [41.11, -8.55], "PT|aves": [41.37, -8.41], "PT|aver o mar": [41.41, -8.78], "PT|aveleda": [41.52, -8.47], "PT|aveiro": [40.64, -8.65], "PT|avanca": [40.81, -8.57], "PT|assafarge": [40.16, -8.43], "PT|arvore": [41.34, -8.72], "PT|arrifana": [40.92, -8.5], "PT|argoncilhe": [41.03, -8.54], "PT|arcozelo": [41.06, -8.63], "PT|arcos de valdevez": [41.85, -8.42], "PT|arcos": [41.52, -8.42], "PT|arazede": [40.29, -8.65], "PT|aradas": [40.62, -8.64], "PT|anta": [41.27, -8.63], "PT|amarante": [41.27, -8.08], "PT|alpendurada": [41.09, -8.25], "PT|alijo": [41.28, -7.47], "PT|alfena": [41.24, -8.52], "PT|albergaria a velha": [40.69, -8.48], "PT|aguiar da beira": [40.82, -7.54], "PT|agueda": [40.58, -8.44], "PT|aguas santas": [41.21, -8.58], "PT|abraveses": [40.68, -7.92], "PT|vila franca do campo": [37.72, -25.43], "PT|rosto de cao": [37.75, -25.65], "PT|ribeira grande": [38.52, -28.7], "PT|rabo de peixe": [37.81, -25.58], "PT|praia da vitoria": [38.73, -27.07], "PT|horta": [38.54, -28.63], "PT|arrifes": [37.77, -25.7], "PT|angra do heroismo": [38.65, -27.22], "PT|quinta do conde": [38.57, -9.04], "PT|prior velho": [38.79, -9.12], "PT|valenza": [42.02, -8.63], "PT|alfragide": [38.73, -9.22], "PT|alvalade": [38.75, -9.14], "PT|ponta delgada": [37.74, -25.67], "PT|azeitao": [38.52, -9.01], "PY|ypacarai": [-25.41, -57.29], "PY|yaguaron": [-25.56, -57.28], "PY|villarrica": [-25.75, -56.44], "PY|villa hayes": [-25.09, -57.52], "PY|villa elisa": [-25.37, -57.59], "PY|tobati": [-25.26, -57.08], "PY|santa rosa misiones": [-26.89, -56.85], "PY|santa rita": [-25.78, -55.07], "PY|san pedro de ycuamandiyu": [-24.09, -57.09], "PY|san pedro del parana": [-26.83, -56.21], "PY|san lorenzo": [-25.34, -57.51], "PY|san juan nepomuceno": [-26.11, -55.94], "PY|san juan bautista": [-26.67, -57.15], "PY|san jose": [-25.53, -56.73], "PY|san isidro de curuguaty": [-24.47, -55.69], "PY|san antonio": [-25.42, -57.55], "PY|salto del guaira": [-24.06, -54.31], "PY|repatriacion": [-25.53, -55.95], "PY|quiindy": [-25.98, -57.23], "PY|puerto rosario": [-24.44, -57.14], "PY|presidente franco": [-25.56, -54.61], "PY|piribebuy": [-25.46, -57.04], "PY|pilar": [-26.86, -58.31], "PY|pedro juan caballero": [-22.55, -55.73], "PY|paraguari": [-25.62, -57.15], "PY|obligado": [-27.03, -55.63], "PY|nemby": [-25.39, -57.54], "PY|nanawua": [-25.28, -57.7], "PY|limpio": [-25.17, -57.49], "PY|lima": [-23.88, -56.48], "PY|lambare": [-25.35, -57.61], "PY|itaugua": [-25.39, -57.35], "PY|ita": [-25.5, -57.37], "PY|hohenau": [-27.07, -55.64], "PY|guarambare": [-25.49, -57.46], "PY|fernando de la mora": [-25.34, -57.52], "PY|eusebio ayala": [-25.38, -56.96], "PY|encarnacion": [-27.33, -55.87], "PY|emboscada": [-25.15, -57.35], "PY|doctor juan leon mallorquin": [-25.43, -55.25], "PY|coronel oviedo": [-25.44, -56.44], "PY|concepcion": [-23.4, -57.43], "PY|colonia menno": [-22.37, -59.82], "PY|mariano roque alonso": [-25.21, -57.53], "PY|colonia general alfredo stroessner": [-25.36, -55.71], "PY|ciudad del este": [-25.51, -54.61], "PY|carapegua": [-25.8, -57.23], "PY|capitan bado": [-23.27, -55.53], "PY|capiata": [-25.36, -57.45], "PY|caazapa": [-26.2, -56.37], "PY|caaguazu": [-25.47, -56.02], "PY|caacupe": [-25.39, -57.14], "PY|benjamin aceval": [-24.97, -57.57], "PY|bella vista": [-22.13, -56.52], "PY|juan de ayolas": [-27.39, -56.85], "PY|asuncion": [-25.29, -57.65], "PY|arquitecto tomas romero pereira": [-26.48, -55.25], "PY|aregua": [-25.31, -57.38], "PY|horqueta": [-23.34, -57.06], "PY|filadelfia": [-22.34, -60.03], "PY|nueva esperanza": [-24.51, -54.86], "QA|ar rayyan": [25.29, 51.42], "QA|doha": [25.29, 51.53], "RE|saint pierre": [-21.34, 55.48], "RE|saint paul": [-21.01, 55.27], "RE|saint denis": [-20.88, 55.45], "RE|le tampon": [-21.28, 55.52], "RO|zalau": [47.2, 23.05], "RO|vaslui": [46.63, 27.73], "RO|turda": [46.57, 23.78], "RO|tulcea": [45.18, 28.81], "RO|targu mures": [46.54, 24.56], "RO|targu jiu": [45.05, 23.28], "RO|targoviste": [44.93, 25.46], "RO|timisoara": [45.75, 21.23], "RO|suceava": [47.63, 26.25], "RO|slatina": [44.43, 24.37], "RO|sibiu": [45.8, 24.15], "RO|sfantu gheorghe": [45.87, 25.78], "RO|satu mare": [47.8, 22.86], "RO|roman": [46.92, 26.93], "RO|ramnicu valcea": [45.1, 24.37], "RO|resita": [45.3, 21.89], "RO|ploiesti": [44.95, 26.02], "RO|pitesti": [44.85, 24.87], "RO|piatra neamt": [46.92, 26.33], "RO|oradea": [47.05, 21.92], "RO|medias": [46.17, 24.35], "RO|iasi": [47.17, 27.6], "RO|hunedoara": [45.75, 22.9], "RO|giurgiu": [43.89, 25.96], "RO|galati": [45.44, 28.05], "RO|focsani": [45.7, 27.18], "RO|drobeta turnu severin": [44.63, 22.65], "RO|deva": [45.88, 22.9], "RO|craiova": [44.32, 23.8], "RO|constanta": [44.18, 28.63], "RO|cluj napoca": [46.77, 23.6], "RO|buzau": [45.15, 26.83], "RO|bucharest": [44.43, 26.11], "RO|brasov": [45.65, 25.61], "RO|braila": [45.27, 27.97], "RO|botosani": [47.75, 26.67], "RO|bistrita": [47.13, 24.5], "RO|barlad": [46.23, 27.67], "RO|baia mare": [47.66, 23.57], "RO|bacau": [46.57, 26.91], "RO|arad": [46.18, 21.32], "RO|alba iulia": [46.07, 23.58], "RO|slobozia": [44.56, 27.36], "RO|sector 1": [44.49, 26.05], "RO|sector 2": [44.45, 26.13], "RO|sector 3": [44.42, 26.17], "RO|sector 4": [44.38, 26.12], "RO|sector 5": [44.39, 26.07], "RO|sector 6": [44.44, 26.02], "RS|zrenjanin": [45.38, 20.38], "RS|zemun": [44.85, 20.4], "RS|vranje": [42.55, 21.9], "RS|smederevo": [44.66, 20.93], "RS|pancevo": [44.87, 20.64], "RS|novi pazar": [43.14, 20.51], "RS|nis": [43.32, 21.9], "RS|leskovac": [43, 21.95], "RS|krusevac": [43.58, 21.33], "RS|kraljevo": [43.73, 20.69], "RS|kragujevac": [44.02, 20.92], "RS|cacak": [43.89, 20.35], "RS|belgrade": [44.8, 20.47], "RS|valjevo": [44.28, 19.9], "RS|uzice": [43.86, 19.85], "RS|subotica": [46.1, 19.67], "RS|sabac": [44.75, 19.69], "RS|novi sad": [45.25, 19.84], "RU|sosnovka": [60.02, 30.35], "RU|zyuzino": [55.66, 37.57], "RU|zyablikovo": [55.62, 37.77], "RU|zlatoust": [55.17, 59.65], "RU|zhulebino": [55.7, 37.85], "RU|zhukovskiy": [55.6, 38.12], "RU|zhigulevsk": [53.4, 49.5], "RU|zheleznogorsk": [52.33, 35.37], "RU|zheleznodorozhnyy": [55.74, 38.02], "RU|zelenograd": [55.98, 37.18], "RU|zelenodolsk": [55.84, 48.52], "RU|zarechnyy": [53.2, 45.19], "RU|zamoskvorech ye": [55.73, 37.63], "RU|yoshkar ola": [56.64, 47.89], "RU|yeysk": [46.71, 38.27], "RU|yessentuki": [44.04, 42.86], "RU|yelets": [52.62, 38.5], "RU|yelabuga": [55.76, 52.06], "RU|yegor yevsk": [55.38, 39.03], "RU|yasenevo": [55.61, 37.52], "RU|yartsevo": [55.07, 32.7], "RU|yaroslavl": [57.63, 39.87], "RU|vyshniy volochek": [57.59, 34.56], "RU|vyksa": [55.32, 42.17], "RU|vykhino zhulebino": [55.7, 37.81], "RU|vyborg": [60.71, 28.75], "RU|vyaz ma": [55.21, 34.3], "RU|votkinsk": [57.05, 53.99], "RU|voskresensk": [55.32, 38.65], "RU|voronezh": [51.67, 39.18], "RU|altuf yevskiy": [55.88, 37.58], "RU|volzhskiy": [48.79, 44.78], "RU|volzhsk": [55.87, 48.36], "RU|vol sk": [52.05, 47.38], "RU|vologda": [59.22, 39.88], "RU|nagornyy": [55.65, 37.62], "RU|volgograd": [48.72, 44.5], "RU|volgodonsk": [47.51, 42.15], "RU|novovladykino": [55.85, 37.58], "RU|vladimir": [56.14, 40.4], "RU|vladikavkaz": [43.04, 44.67], "RU|vidnoye": [55.55, 37.71], "RU|veshnyaki": [55.72, 37.82], "RU|velikiye luki": [56.34, 30.55], "RU|vatutino": [55.88, 37.69], "RU|vagonoremont": [55.9, 37.55], "RU|uzlovaya": [53.98, 38.17], "RU|uritsk": [59.84, 30.18], "RU|ulyanovsk": [54.33, 48.39], "RU|ukhta": [63.57, 53.68], "RU|ufa": [54.74, 55.97], "RU|tver": [56.86, 35.9], "RU|tuymazy": [54.61, 53.71], "RU|tula": [54.2, 37.62], "RU|tuapse": [44.11, 39.08], "RU|troparevo": [55.66, 37.48], "RU|tol yatti": [53.53, 49.35], "RU|timashevsk": [45.62, 38.95], "RU|tikhvin": [59.65, 33.53], "RU|tikhoretsk": [45.85, 40.13], "RU|tyoply stan": [55.62, 37.49], "RU|tekstil shchiki": [55.7, 37.74], "RU|tambov": [52.73, 41.44], "RU|taganrog": [47.24, 38.9], "RU|taganskiy": [55.73, 37.67], "RU|syzran": [53.16, 48.47], "RU|syktyvkar": [61.66, 50.82], "RU|sviblovo": [55.85, 37.63], "RU|stupino": [54.9, 38.07], "RU|strogino": [55.82, 37.41], "RU|sterlitamak": [53.62, 55.95], "RU|stavropol": [45.04, 41.97], "RU|staryy oskol": [51.3, 37.84], "RU|sosnovyy bor": [59.9, 29.09], "RU|solntsevo": [55.64, 37.38], "RU|solnechnogorsk": [56.18, 36.98], "RU|solikamsk": [59.63, 56.77], "RU|sokol niki": [55.8, 37.67], "RU|sokol": [55.8, 37.52], "RU|sochi": [43.6, 39.73], "RU|smolensk": [54.78, 32.04], "RU|slavyansk na kubani": [45.26, 38.13], "RU|sibay": [52.72, 58.67], "RU|shuya": [56.85, 41.39], "RU|mikhaylovsk": [45.13, 42.03], "RU|shchukino": [55.8, 37.45], "RU|shchelkovo": [55.92, 37.97], "RU|shchekino": [54.01, 37.52], "RU|shakhty": [47.71, 40.21], "RU|severomorsk": [69.07, 33.42], "RU|severodvinsk": [64.56, 39.83], "RU|severnyy": [55.94, 37.55], "RU|serpukhov": [54.92, 37.41], "RU|sergiyev posad": [56.3, 38.13], "RU|semenovskoye": [55.68, 37.55], "RU|sarov": [54.94, 43.32], "RU|saratov": [51.54, 46.01], "RU|sarapul": [56.48, 53.8], "RU|saransk": [54.18, 45.17], "RU|saint petersburg": [59.94, 30.31], "RU|samara": [53.2, 50.15], "RU|sal sk": [46.47, 41.54], "RU|salavat": [53.38, 55.91], "RU|rzhev": [56.26, 34.33], "RU|rybinsk": [58.04, 38.84], "RU|rybatskoye": [59.84, 30.5], "RU|ryazan": [54.63, 39.69], "RU|rostov na donu": [47.23, 39.72], "RU|rossosh": [51.12, 38.51], "RU|roslavl": [53.95, 32.86], "RU|revda": [56.8, 59.93], "RU|reutov": [55.76, 37.86], "RU|ramenskoye": [55.57, 38.23], "RU|ramenki": [55.7, 37.5], "RU|pyatigorsk": [44.05, 43.06], "RU|pushkino": [56.02, 37.87], "RU|pushkin": [59.71, 30.4], "RU|pskov": [57.81, 28.35], "RU|prokhladnyy": [43.76, 44.03], "RU|kotlovka": [55.66, 37.6], "RU|pokrovskoye streshnevo": [55.81, 37.46], "RU|podolsk": [55.42, 37.55], "RU|ryazanskiy": [55.73, 37.77], "RU|petrozavodsk": [61.78, 34.35], "RU|petrodvorets": [59.9, 29.8], "RU|peterhof": [59.88, 29.9], "RU|pervoural sk": [56.91, 59.94], "RU|perm": [58.01, 56.25], "RU|novo peredelkino": [55.65, 37.34], "RU|penza": [53.2, 45], "RU|pavlovskiy posad": [55.78, 38.65], "RU|ozerki": [60.04, 30.31], "RU|otradnyy": [53.38, 51.35], "RU|ostankinskiy": [55.83, 37.62], "RU|orsk": [51.2, 58.57], "RU|orenburg": [51.77, 55.1], "RU|orel": [52.97, 36.08], "RU|orekhovo zuyevo": [55.81, 38.96], "RU|orekhovo borisovo severnoye": [55.62, 37.68], "RU|sunzha": [43.32, 45.05], "RU|oktyabr skiy": [54.48, 53.47], "RU|odintsovo": [55.68, 37.28], "RU|ochakovo matveyevskoye": [55.68, 37.45], "RU|obninsk": [55.1, 36.61], "RU|novyye kuz minki": [55.7, 37.75], "RU|novyye cheremushki": [55.7, 37.58], "RU|novotroitsk": [51.2, 58.33], "RU|novoshakhtinsk": [47.76, 39.93], "RU|novorossiysk": [44.72, 37.77], "RU|novomoskovsk": [54.01, 38.28], "RU|novokuz minki": [55.72, 37.78], "RU|novokuybyshevsk": [53.1, 49.95], "RU|novokhovrino": [55.87, 37.5], "RU|novogireyevo": [55.75, 37.82], "RU|novocherkassk": [47.42, 40.09], "RU|novocheboksarsk": [56.11, 47.48], "RU|velikiy novgorod": [58.52, 31.27], "RU|noginsk": [55.87, 38.44], "RU|nizhny tagil": [57.92, 59.97], "RU|nizhniy novgorod": [56.33, 44], "RU|nizhnekamsk": [55.64, 51.82], "RU|nikol skoye": [55.68, 37.48], "RU|nevinnomyssk": [44.63, 41.94], "RU|neftekamsk": [56.09, 54.27], "RU|nazran": [43.23, 44.77], "RU|naro fominsk": [55.39, 36.73], "RU|nal chik": [43.5, 43.62], "RU|naberezhnyye chelny": [55.73, 52.41], "RU|mytishchi": [55.91, 37.73], "RU|murom": [55.58, 42.04], "RU|murmansk": [68.98, 33.09], "RU|moscow": [55.75, 37.62], "RU|mineralnye vody": [44.21, 43.14], "RU|mikhaylovka": [50.06, 43.24], "RU|michurinsk": [52.9, 40.49], "RU|meleuz": [52.96, 55.93], "RU|maykop": [44.61, 40.11], "RU|mar ino": [55.65, 37.72], "RU|yaroslavskiy": [55.88, 37.72], "RU|makhachkala": [42.98, 47.5], "RU|magnitogorsk": [53.42, 59.05], "RU|lyublino": [55.68, 37.76], "RU|lyubertsy": [55.68, 37.89], "RU|lytkarino": [55.58, 37.91], "RU|lys va": [58.11, 57.81], "RU|lobnya": [56.01, 37.48], "RU|livny": [52.43, 37.61], "RU|liski": [50.98, 39.52], "RU|lipetsk": [52.6, 39.57], "RU|likhobory": [55.85, 37.57], "RU|lianozovo": [55.9, 37.59], "RU|komendantsky aerodrom": [60, 30.28], "RU|leninogorsk": [54.6, 52.46], "RU|tsaritsyno": [55.63, 37.65], "RU|lefortovo": [55.77, 37.7], "RU|labinsk": [44.63, 40.74], "RU|kuznetsk": [53.12, 46.6], "RU|kuz minki": [55.7, 37.8], "RU|kursk": [51.74, 36.19], "RU|kupchino": [59.85, 30.36], "RU|kungur": [57.44, 56.96], "RU|kumertau": [52.77, 55.78], "RU|kstovo": [56.15, 44.2], "RU|krymsk": [44.93, 37.99], "RU|kropotkin": [45.44, 40.58], "RU|biryulevo zapadnoye": [55.59, 37.64], "RU|krasnokamsk": [58.08, 55.76], "RU|krasnogorsk": [55.82, 37.33], "RU|krasnodar": [45.04, 38.98], "RU|presnenskiy": [55.75, 37.55], "RU|kozhukhovo": [55.7, 37.67], "RU|kozeyevo": [55.87, 37.62], "RU|kovrov": [56.36, 41.32], "RU|kotlas": [61.26, 46.65], "RU|kostroma": [57.77, 40.93], "RU|kolpino": [59.75, 30.59], "RU|kolomna": [55.08, 38.78], "RU|klintsy": [52.76, 32.24], "RU|klin": [56.33, 36.73], "RU|klimovsk": [55.36, 37.53], "RU|kizlyar": [43.85, 46.71], "RU|kislovodsk": [43.91, 42.72], "RU|kirovo chepetsk": [58.55, 50.04], "RU|kirov": [58.6, 49.66], "RU|kirishi": [59.45, 32.02], "RU|kingisepp": [59.37, 28.61], "RU|kineshma": [57.44, 42.13], "RU|kimry": [56.87, 37.35], "RU|khoroshevo mnevniki": [55.78, 37.47], "RU|khimki": [55.9, 37.43], "RU|khasavyurt": [43.25, 46.59], "RU|kazan": [55.79, 49.12], "RU|kaspiysk": [42.88, 47.64], "RU|kamyshin": [50.1, 45.42], "RU|kamensk shakhtinskiy": [48.32, 40.26], "RU|kaluga": [54.53, 36.28], "RU|korolev": [55.91, 37.83], "RU|kaliningrad": [54.71, 20.51], "RU|izmaylovo": [55.79, 37.8], "RU|izhevsk": [56.85, 53.2], "RU|ivanteyevka": [55.97, 37.92], "RU|ivanovskoye": [55.77, 37.83], "RU|ivanovo": [57, 40.97], "RU|ishimbay": [53.45, 56.04], "RU|gus khrustal nyy": [55.61, 40.65], "RU|gukovo": [48.06, 39.94], "RU|gubkin": [51.28, 37.55], "RU|groznyy": [43.31, 45.69], "RU|grazhdanka": [60.04, 30.41], "RU|gol yanovo": [55.82, 37.81], "RU|glazov": [58.14, 52.66], "RU|georgiyevsk": [44.15, 43.47], "RU|gelendzhik": [44.56, 38.08], "RU|gatchina": [59.58, 30.13], "RU|fryazino": [55.96, 38.05], "RU|fryazevo": [55.73, 38.46], "RU|fili": [55.75, 37.48], "RU|ezhva": [61.81, 50.73], "RU|engel s": [51.48, 46.11], "RU|elista": [46.31, 44.26], "RU|elektrostal": [55.79, 38.45], "RU|dzerzhinsk": [56.24, 43.46], "RU|dubna": [56.73, 37.17], "RU|dorogomilovo": [55.75, 37.57], "RU|donetsk": [48.34, 39.96], "RU|domodedovo": [55.44, 37.75], "RU|dolgoprudnyy": [55.95, 37.5], "RU|dmitrov": [56.34, 37.52], "RU|dimitrovgrad": [54.21, 49.62], "RU|derbent": [42.07, 48.29], "RU|dachnoye": [59.84, 30.26], "RU|chusovoy": [58.3, 57.81], "RU|chistopol": [55.36, 50.64], "RU|cherkessk": [44.22, 42.06], "RU|cherepovets": [59.13, 37.9], "RU|cheremushki": [55.66, 37.56], "RU|chekhov": [55.15, 37.48], "RU|cheboksary": [56.13, 47.25], "RU|chaykovskiy": [56.77, 54.11], "RU|chapayevsk": [52.98, 49.71], "RU|buzuluk": [52.78, 52.26], "RU|buynaksk": [42.82, 47.12], "RU|buguruslan": [53.66, 52.44], "RU|bugul ma": [54.54, 52.8], "RU|budennovsk": [44.78, 44.17], "RU|bryansk": [53.25, 34.37], "RU|brateyevo": [55.64, 37.76], "RU|borovichi": [58.39, 33.92], "RU|borisoglebsk": [51.37, 42.08], "RU|bor": [56.36, 44.07], "RU|bogorodskoye": [55.81, 37.72], "RU|biryulevo": [55.59, 37.68], "RU|bibirevo": [55.88, 37.6], "RU|berezniki": [59.41, 56.82], "RU|beloretsk": [53.96, 58.4], "RU|belorechensk": [44.77, 39.88], "RU|belgorod": [50.61, 36.58], "RU|belebey": [54.12, 54.12], "RU|bataysk": [47.14, 39.75], "RU|balashov": [51.55, 43.17], "RU|balashikha": [55.81, 37.96], "RU|balakovo": [52.03, 47.8], "RU|novaya balakhna": [56.49, 43.6], "RU|babushkin": [55.87, 37.73], "RU|azov": [47.11, 39.42], "RU|astrakhan": [46.35, 48.04], "RU|arzamas": [55.39, 43.84], "RU|armavir": [44.99, 41.12], "RU|arkhangel sk": [64.54, 40.54], "RU|apatity": [67.56, 33.4], "RU|anapa": [44.89, 37.32], "RU|al met yevsk": [54.9, 52.32], "RU|aleksin": [54.51, 37.07], "RU|alekseyevka": [55.63, 37.8], "RU|aleksandrov": [56.4, 38.71], "RU|levoberezhnyy": [55.85, 37.48], "RU|adler": [43.43, 39.92], "RU|pavlovo": [55.97, 43.09], "RU|zarinsk": [53.71, 84.95], "RU|yurga": [55.72, 84.89], "RU|yekaterinburg": [56.85, 60.61], "RU|vorkuta": [67.5, 64.05], "RU|verkhnyaya pyshma": [56.97, 60.58], "RU|zelenogorsk": [56.11, 94.6], "RU|tyumen": [57.15, 65.53], "RU|troitsk": [54.1, 61.58], "RU|tomsk": [56.5, 84.97], "RU|tobol sk": [58.2, 68.25], "RU|talnakh": [69.49, 88.4], "RU|surgut": [61.25, 73.42], "RU|shadrinsk": [56.09, 63.63], "RU|serov": [59.6, 60.58], "RU|rubtsovsk": [51.51, 81.21], "RU|prokop yevsk": [53.91, 86.72], "RU|polevskoy": [56.44, 60.19], "RU|omsk": [54.99, 73.37], "RU|nyagan": [62.14, 65.39], "RU|noyabrsk": [63.19, 75.44], "RU|novyy urengoy": [66.08, 76.63], "RU|novosibirsk": [55.04, 82.93], "RU|novokuznetsk": [53.76, 87.11], "RU|novoaltaysk": [53.39, 83.94], "RU|norilsk": [69.35, 88.2], "RU|nizhnevartovsk": [60.93, 76.55], "RU|nefteyugansk": [61.1, 72.6], "RU|nazarovo": [56.01, 90.4], "RU|minusinsk": [53.71, 91.69], "RU|miass": [55.05, 60.11], "RU|mezhdurechensk": [53.69, 88.06], "RU|lesosibirsk": [58.24, 92.48], "RU|leninsk kuznetsky": [54.66, 86.17], "RU|kyzyl": [51.71, 94.45], "RU|kurgan": [55.45, 65.33], "RU|krasnoyarsk": [56.02, 92.87], "RU|krasnotur insk": [59.77, 60.21], "RU|kopeysk": [55.12, 61.63], "RU|kiselevsk": [53.99, 86.66], "RU|khanty mansiysk": [61, 69], "RU|kemerovo": [55.33, 86.08], "RU|kansk": [56.2, 95.72], "RU|kamensk ural skiy": [56.42, 61.93], "RU|iskitim": [54.64, 83.3], "RU|ishim": [56.11, 69.49], "RU|gorno altaysk": [51.96, 85.92], "RU|chernogorsk": [53.82, 91.28], "RU|chelyabinsk": [55.15, 61.43], "RU|biysk": [52.54, 85.21], "RU|berezovskiy": [55.6, 86.2], "RU|berdsk": [54.76, 83.1], "RU|belovo": [54.42, 86.3], "RU|barnaul": [53.36, 83.76], "RU|asbest": [57.01, 61.46], "RU|anzhero sudzhensk": [56.08, 86.03], "RU|akademgorodok": [54.85, 83.11], "RU|achinsk": [56.27, 90.5], "RU|abakan": [53.72, 91.43], "RU|snezhinsk": [56.09, 60.73], "RU|ozersk": [55.76, 60.7], "RU|novoural sk": [57.24, 60.08], "RU|seversk": [56.6, 84.89], "RU|yakutsk": [62.03, 129.73], "RU|vladivostok": [43.11, 131.87], "RU|ust ilimsk": [58, 102.66], "RU|ussuriysk": [43.8, 131.95], "RU|usol ye sibirskoye": [52.75, 103.65], "RU|ulan ude": [51.83, 107.61], "RU|tulun": [54.56, 100.58], "RU|svobodnyy": [51.38, 128.14], "RU|neryungri": [56.67, 124.64], "RU|nakhodka": [42.81, 132.87], "RU|krasnokamensk": [50.1, 118.04], "RU|komsomolsk on amur": [50.55, 137.01], "RU|khabarovsk": [48.48, 135.08], "RU|irkutsk": [52.3, 104.3], "RU|chita": [52.03, 113.5], "RU|cheremkhovo": [53.16, 103.07], "RU|blagoveshchensk": [50.28, 127.54], "RU|birobidzhan": [48.79, 132.92], "RU|belogorsk": [50.92, 128.48], "RU|artem": [43.36, 132.19], "RU|arsen yev": [44.15, 133.28], "RU|angarsk": [52.54, 103.89], "RU|bratsk": [56.13, 101.61], "RU|khabarovsk vtoroy": [48.44, 135.13], "RU|yuzhno sakhalinsk": [46.95, 142.74], "RU|petropavlovsk kamchatsky": [53.04, 158.65], "RU|magadan": [59.56, 150.8], "RU|chertanovo yuzhnoye": [55.59, 37.6], "RU|orekhovo borisovo": [55.61, 37.73], "RU|metrogorodok": [55.81, 37.79], "RU|kogalym": [62.27, 74.48], "RU|lesnoy": [57.62, 63.08], "RU|kurortnyy": [60.17, 29.91], "RU|chernaya rechka": [59.99, 30.3], "RU|untolovo": [60.01, 30.21], "RU|petrogradka": [59.97, 30.31], "RU|vasyl evsky ostrov": [59.94, 30.25], "RU|parnas": [60.07, 30.35], "RU|kalininskiy": [60, 30.39], "RU|krasnogvargeisky": [59.97, 30.48], "RU|admiralteisky": [59.91, 30.28], "RU|akademicheskoe": [60.01, 30.39], "RU|finlyandskiy": [59.97, 30.36], "RU|centralniy": [59.93, 30.36], "RU|svetlanovskiy": [60, 30.33], "RU|vostochnoe degunino": [55.88, 37.56], "RW|musanze": [-1.5, 29.63], "RW|kigali": [-1.95, 30.06], "RW|gitarama": [-2.07, 29.76], "RW|cyangugu": [-2.48, 28.91], "RW|gisenyi": [-1.7, 29.26], "RW|byumba": [-1.58, 30.07], "RW|butare": [-2.6, 29.74], "SA|yanbu": [24.09, 38.06], "SA|tarut": [26.57, 50.04], "SA|tabuk": [28.4, 36.57], "SA|sultanah": [24.49, 39.59], "SA|sayhat": [26.48, 50.05], "SA|sakakah": [29.97, 40.21], "SA|sabya": [17.15, 42.63], "SA|qal at bishah": [20, 42.61], "SA|najran": [17.49, 44.13], "SA|mecca": [21.43, 39.83], "SA|khamis mushait": [18.3, 42.73], "SA|jizan": [16.89, 42.55], "SA|jeddah": [21.49, 39.19], "SA|ha il": [27.52, 41.69], "SA|hafar al batin": [28.43, 45.97], "SA|buraydah": [26.33, 43.97], "SA|az zulfi": [26.3, 44.82], "SA|dhahran": [26.29, 50.11], "SA|ta if": [21.27, 40.42], "SA|riyadh": [24.69, 46.72], "SA|ar rass": [25.87, 43.5], "SA|arar": [30.98, 41.04], "SA|qurayyat": [31.33, 37.34], "SA|al qatif": [26.57, 50.01], "SA|al mubarraz": [25.41, 49.59], "SA|al mithnab": [25.86, 44.22], "SA|medina": [24.47, 39.61], "SA|khobar": [26.28, 50.21], "SA|al kharj": [24.16, 47.33], "SA|al khafji": [28.44, 48.49], "SA|al jubayl": [27.02, 49.62], "SA|al hufuf": [25.36, 49.59], "SA|al bahah": [20.01, 41.47], "SA|ad dawadimi": [24.51, 44.39], "SA|dammam": [26.43, 50.1], "SA|abha": [18.22, 42.51], "SA|ash shafa": [21.07, 40.32], "SB|honiara": [-9.43, 159.95], "SD|wad medani": [14.4, 33.52], "SD|umm ruwaba": [12.91, 31.22], "SD|omdurman": [15.64, 32.48], "SD|singa": [13.15, 33.93], "SD|shendi": [16.69, 33.43], "SD|sinnar": [13.57, 33.57], "SD|rabak": [13.18, 32.74], "SD|nyala": [12.05, 24.88], "SD|kosti": [13.16, 32.66], "SD|kassala": [15.45, 36.4], "SD|kadugli": [11.01, 29.72], "SD|port sudan": [19.62, 37.22], "SD|atbara": [17.7, 33.99], "SD|an nuhud": [12.7, 28.43], "SD|el obeid": [13.18, 30.22], "SD|al qadarif": [14.03, 35.38], "SD|al manaqil": [14.25, 32.99], "SD|khartoum": [15.55, 32.53], "SD|geneina": [13.45, 22.45], "SD|el fasher": [13.63, 25.35], "SD|ad douiem": [14, 32.31], "SD|el daein": [11.46, 26.13], "SD|ed damer": [17.6, 33.97], "SD|ad damazin": [11.79, 34.36], "SD|gereida": [11.28, 25.14], "SE|umea": [63.83, 20.26], "SE|vaxjo": [56.88, 14.81], "SE|vasteras": [59.62, 16.55], "SE|vasastan": [59.35, 18.05], "SE|uppsala": [59.86, 17.64], "SE|taby": [59.44, 18.07], "SE|sundsvall": [62.39, 17.31], "SE|stockholm": [59.33, 18.07], "SE|solna": [59.36, 18], "SE|sollentuna": [59.43, 17.95], "SE|sodertalje": [59.2, 17.63], "SE|sodermalm": [59.31, 18.08], "SE|orebro": [59.27, 15.21], "SE|norrkoping": [58.59, 16.18], "SE|molndal": [57.66, 12.01], "SE|malmo": [55.61, 13], "SE|lund": [55.71, 13.19], "SE|linkoping": [58.41, 15.62], "SE|kungsholmen": [59.33, 18.04], "SE|karlstad": [59.38, 13.5], "SE|jonkoping": [57.78, 14.16], "SE|huddinge": [59.24, 17.98], "SE|helsingborg": [56.05, 12.69], "SE|haninge": [59.17, 18.14], "SE|halmstad": [56.67, 12.86], "SE|goteborg": [57.71, 11.97], "SE|gavle": [60.67, 17.14], "SE|eskilstuna": [59.37, 16.51], "SE|bromma": [59.34, 17.94], "SE|boras": [57.72, 12.94], "SG|singapore": [1.29, 103.85], "SG|woodlands": [1.44, 103.79], "SI|maribor": [46.55, 15.65], "SI|ljubljana": [46.05, 14.51], "SK|presov": [49, 21.23], "SK|poprad": [49.06, 20.3], "SK|kosice": [48.71, 21.26], "SK|zilina": [49.22, 18.74], "SK|trnava": [48.38, 17.59], "SK|trencin": [48.89, 18.04], "SK|prievidza": [48.77, 18.63], "SK|nitra": [48.31, 18.08], "SK|martin": [49.07, 18.92], "SK|bratislava": [48.15, 17.11], "SK|banska bystrica": [48.74, 19.15], "SL|makeni": [8.89, -12.04], "SL|koidu": [8.64, -10.97], "SL|kenema": [7.88, -11.19], "SL|freetown": [8.49, -13.24], "SL|bo": [7.96, -11.74], "SN|ziguinchor": [12.57, -16.27], "SN|touba": [14.85, -15.88], "SN|tiebo": [14.63, -16.23], "SN|thies nones": [14.78, -16.97], "SN|thies": [14.79, -16.93], "SN|tambacounda": [13.77, -13.67], "SN|saint louis": [16.02, -16.49], "SN|pikine": [14.76, -17.39], "SN|mbake": [14.79, -15.91], "SN|louga": [15.62, -16.22], "SN|kolda": [12.89, -14.94], "SN|kaolack": [14.15, -16.07], "SN|dakar": [14.69, -17.44], "SO|qoryooley": [1.79, 44.53], "SO|mogadishu": [2.04, 45.34], "SO|marka": [1.72, 44.77], "SO|kismayo": [-0.36, 42.55], "SO|jamaame": [0.07, 42.74], "SO|hargeysa": [9.56, 44.07], "SO|garoowe": [8.4, 48.48], "SO|gaalkacyo": [6.77, 47.43], "SO|burao": [9.52, 45.53], "SO|bosaso": [11.28, 49.18], "SO|berbera": [10.44, 45.01], "SO|beledweyne": [4.74, 45.2], "SO|baidoa": [3.11, 43.65], "SO|afgooye": [2.14, 45.12], "SO|laascaanood": [8.48, 47.36], "SR|paramaribo": [5.87, -55.17], "SS|winejok": [9.01, 27.57], "SS|wau": [7.7, 27.99], "SS|malakal": [9.53, 31.66], "SS|juba": [4.85, 31.58], "ST|sao tome": [0.34, 6.73], "SV|usulutan": [13.35, -88.45], "SV|soyapango": [13.71, -89.14], "SV|sonsonate": [13.72, -89.72], "SV|santa ana": [13.99, -89.56], "SV|san salvador": [13.69, -89.19], "SV|san miguel": [13.48, -88.18], "SV|san marcos": [13.66, -89.18], "SV|santa tecla": [13.68, -89.28], "SV|mejicanos": [13.72, -89.19], "SV|delgado": [13.72, -89.17], "SV|apopa": [13.81, -89.18], "SY|tartouss": [34.89, 35.89], "SY|tadmur": [34.56, 38.28], "SY|as salamiyah": [35.01, 37.05], "SY|manbij": [36.53, 37.95], "SY|jablah": [35.36, 35.93], "SY|idlib": [35.93, 36.63], "SY|homs": [34.73, 36.72], "SY|hamah": [35.13, 36.76], "SY|aleppo": [36.2, 37.16], "SY|douma": [33.57, 36.4], "SY|damascus": [33.51, 36.29], "SY|deir ez zor": [35.34, 40.14], "SY|darayya": [33.46, 36.23], "SY|dar a": [32.62, 36.1], "SY|i zaz": [36.59, 37.05], "SY|ayn al arab": [36.89, 38.35], "SY|at tall": [33.61, 36.31], "SY|ath thawrah": [35.84, 38.55], "SY|as suwayda": [32.71, 36.57], "SY|as safirah": [36.08, 37.37], "SY|ar rastan": [34.93, 36.73], "SY|ar raqqah": [35.95, 39.01], "SY|al mayadin": [35.02, 40.45], "SY|latakia": [35.53, 35.79], "SY|al hasakah": [36.5, 40.75], "SY|al bab": [36.37, 37.52], "SY|albu kamal": [34.45, 40.92], "SZ|mbabane": [-26.32, 31.13], "SZ|manzini": [-26.5, 31.38], "TD|abeche": [13.83, 20.83], "TD|sarh": [9.14, 18.39], "TD|n djamena": [12.11, 15.04], "TD|moundou": [8.57, 16.08], "TG|tsevie": [6.43, 1.21], "TG|sokode": [8.98, 1.13], "TG|lome": [6.13, 1.22], "TG|kpalime": [6.9, 0.63], "TG|kara": [9.55, 1.19], "TG|bassar": [9.25, 0.78], "TG|atakpame": [7.53, 1.13], "TH|ban talat yai": [7.88, 98.4], "TH|trang": [7.56, 99.61], "TH|tha maka": [13.9, 99.77], "TH|surat thani": [9.14, 99.33], "TH|ratchaburi": [13.54, 99.82], "TH|phuket": [7.89, 98.4], "TH|nakhon si thammarat": [8.43, 99.97], "TH|lampang": [18.29, 99.49], "TH|kanchanaburi": [14, 99.55], "TH|kamphaeng phet": [16.48, 99.52], "TH|hua hin": [12.57, 99.96], "TH|chumphon": [10.5, 99.18], "TH|chiang rai": [19.91, 99.83], "TH|chiang mai": [18.79, 98.98], "TH|ko samui": [9.54, 99.94], "TH|ban pong": [13.82, 99.88], "TH|ban mai": [7.2, 100.55], "TH|yala": [6.54, 101.28], "TH|uttaradit": [17.63, 100.09], "TH|udon thani": [17.42, 102.79], "TH|ubon ratchathani": [15.24, 104.85], "TH|suphan buri": [14.47, 100.12], "TH|songkhla": [7.2, 100.6], "TH|si racha": [13.17, 100.93], "TH|sattahip": [12.67, 100.9], "TH|saraburi": [14.53, 100.92], "TH|samut sakhon": [13.55, 100.27], "TH|samut prakan": [13.6, 100.6], "TH|sakon nakhon": [17.16, 104.15], "TH|rayong": [12.68, 101.26], "TH|phra pradaeng": [13.66, 100.53], "TH|phra phutthabat": [14.73, 100.8], "TH|phra nakhon si ayutthaya": [14.35, 100.58], "TH|phitsanulok": [16.82, 100.26], "TH|phetchabun": [16.42, 101.16], "TH|pak kret": [13.91, 100.5], "TH|mueang nonthaburi": [13.86, 100.51], "TH|nong khai": [17.88, 102.74], "TH|nakhon sawan": [15.7, 100.14], "TH|nakhon ratchasima": [14.97, 102.1], "TH|nakhon pathom": [13.82, 100.04], "TH|maha sarakham": [16.18, 103.3], "TH|lop buri": [14.8, 100.65], "TH|bangkok": [13.75, 100.5], "TH|krathum baen": [13.65, 100.26], "TH|klaeng": [12.78, 101.65], "TH|khon kaen": [16.45, 102.83], "TH|khlong luang": [14.06, 100.65], "TH|kalasin": [16.43, 103.51], "TH|hat yai": [7.01, 100.48], "TH|chon buri": [13.36, 100.98], "TH|chanthaburi": [12.61, 102.1], "TH|chaiyaphum": [15.81, 102.03], "TH|pattaya": [12.93, 100.88], "TH|ban lam luk ka": [13.98, 100.78], "TH|bang kruai": [13.81, 100.47], "TJ|istaravshan": [39.91, 69], "TJ|qurghonteppa": [37.83, 68.78], "TJ|kulob": [37.91, 69.78], "TJ|dushanbe": [38.54, 68.78], "TJ|khujand": [40.28, 69.62], "TJ|konibodom": [40.29, 70.43], "TL|dili": [-8.56, 125.57], "TM|balkanabat": [39.51, 54.37], "TM|ashgabat": [37.95, 58.38], "TM|turkmenbasy": [40.02, 52.96], "TM|dasoguz": [41.84, 59.97], "TM|tejen": [37.38, 60.51], "TM|mary": [37.59, 61.83], "TM|turkmenabat": [39.07, 63.58], "TM|bayramaly": [37.62, 62.17], "TN|tunis": [36.82, 10.17], "TN|tataouine": [32.93, 10.45], "TN|sousse": [35.83, 10.64], "TN|skanes": [35.78, 10.8], "TN|sfax": [34.74, 10.76], "TN|gafsa": [34.42, 8.78], "TN|gabes": [33.88, 10.1], "TN|nabeul": [36.46, 10.74], "TN|msaken": [35.73, 10.58], "TN|medenine": [33.35, 10.51], "TN|jendouba": [36.5, 8.78], "TN|zarzis": [33.5, 11.11], "TN|houmt el souk": [33.88, 10.86], "TN|la goulette": [36.82, 10.31], "TN|ben arous": [36.75, 10.22], "TN|bizerte": [37.27, 9.87], "TN|beja": [36.73, 9.18], "TN|ariana": [36.86, 10.19], "TN|kairouan": [35.68, 10.1], "TN|kasserine": [35.17, 8.84], "TN|monastir": [35.78, 10.83], "TN|la mohammedia": [36.67, 10.16], "TN|al marsa": [36.88, 10.32], "TN|hammamet": [36.4, 10.62], "TN|el hamma": [33.89, 9.8], "TN|douane": [36.45, 10.76], "TR|yuksekova": [37.57, 44.29], "TR|yozgat": [39.82, 34.8], "TR|viransehir": [37.22, 39.76], "TR|van": [38.49, 43.38], "TR|usak": [38.67, 29.41], "TR|sanl urfa": [37.17, 38.79], "TR|turgutlu": [38.5, 27.7], "TR|torbal": [38.15, 27.36], "TR|tavsanl": [39.54, 29.5], "TR|tatvan": [38.49, 42.28], "TR|tarsus": [36.92, 34.89], "TR|sorgun": [39.81, 35.19], "TR|soma": [39.19, 27.61], "TR|soke": [37.75, 27.41], "TR|siverek": [37.76, 39.32], "TR|sivas": [39.75, 37.02], "TR|s rnak": [37.51, 42.45], "TR|silvan": [38.14, 41.01], "TR|silopi": [37.24, 42.46], "TR|silifke": [36.38, 33.93], "TR|siirt": [37.93, 41.94], "TR|seydisehir": [37.42, 31.85], "TR|salihli": [38.48, 28.15], "TR|reyhanl": [36.27, 36.57], "TR|polatl": [39.58, 32.14], "TR|patnos": [39.22, 42.86], "TR|osmaniye": [37.07, 36.25], "TR|odemis": [38.23, 27.97], "TR|nusaybin": [37.07, 41.21], "TR|nizip": [37.01, 37.79], "TR|nigde": [37.97, 34.68], "TR|nevsehir": [38.63, 34.71], "TR|nazilli": [37.92, 28.32], "TR|mus": [38.73, 41.48], "TR|midyat": [37.42, 41.34], "TR|mersin": [36.81, 34.64], "TR|menemen": [38.61, 27.07], "TR|mardin": [37.31, 40.74], "TR|manisa": [38.61, 27.43], "TR|manavgat": [36.79, 31.44], "TR|malatya": [38.35, 38.32], "TR|kutahya": [39.42, 29.98], "TR|kusadas": [37.86, 27.26], "TR|kozan": [37.46, 35.82], "TR|konya": [37.87, 32.48], "TR|k z ltepe": [37.19, 40.58], "TR|k rsehir": [39.15, 34.16], "TR|k r kkale": [39.85, 33.51], "TR|k r khan": [36.5, 36.36], "TR|kilis": [36.72, 37.12], "TR|kayseri": [38.73, 35.49], "TR|karaman": [37.18, 33.22], "TR|agr": [39.72, 43.05], "TR|kahta": [37.79, 38.62], "TR|kahramanmaras": [37.58, 36.93], "TR|kadirli": [37.37, 36.1], "TR|izmir": [38.41, 27.14], "TR|isparta": [37.76, 30.55], "TR|iskenderun": [36.59, 36.17], "TR|igd r": [39.92, 44.05], "TR|gaziantep": [37.06, 37.38], "TR|fethiye": [36.64, 29.13], "TR|eskisehir": [39.78, 30.52], "TR|erzurum": [39.91, 41.28], "TR|erzincan": [39.74, 39.49], "TR|ergani": [38.27, 39.75], "TR|eregli": [37.51, 34.05], "TR|ercis": [39.03, 43.36], "TR|elbistan": [38.21, 37.2], "TR|elaz g": [38.67, 39.22], "TR|dortyol": [36.84, 36.23], "TR|dogubayaz t": [39.55, 44.08], "TR|diyarbak r": [37.91, 40.22], "TR|denizli": [37.77, 29.09], "TR|hakkari": [37.57, 43.74], "TR|cizre": [37.33, 42.18], "TR|ceyhan": [37.02, 35.82], "TR|burdur": [37.72, 30.29], "TR|bozuyuk": [39.91, 30.04], "TR|bolvadin": [38.71, 31.05], "TR|bismil": [37.85, 40.66], "TR|bingol": [38.88, 40.49], "TR|bergama": [39.12, 27.18], "TR|belek": [36.86, 31.06], "TR|batman": [37.89, 41.13], "TR|bal kesir": [39.65, 27.89], "TR|ayval k": [39.32, 26.69], "TR|ayd n": [37.85, 27.84], "TR|antalya": [36.91, 30.7], "TR|antakya": [36.21, 36.16], "TR|ankara": [39.92, 32.85], "TR|anamur": [36.08, 32.84], "TR|alanya": [36.54, 32], "TR|aksehir": [38.36, 31.42], "TR|aksaray": [38.37, 34.03], "TR|akhisar": [38.92, 27.84], "TR|ahlat": [38.75, 42.48], "TR|afyonkarahisar": [38.76, 30.54], "TR|ad yaman": [37.76, 38.28], "TR|adilcevaz": [38.8, 42.73], "TR|adana": [36.99, 35.33], "TR|batikent": [39.97, 32.73], "TR|zonguldak": [41.45, 31.79], "TR|zile": [40.3, 35.89], "TR|zeytinburnu": [40.99, 28.9], "TR|korfez": [40.77, 29.78], "TR|yalova": [40.66, 29.28], "TR|uskudar": [41.02, 29.01], "TR|unye": [41.13, 37.28], "TR|umraniye": [41.02, 29.12], "TR|turhal": [40.39, 36.08], "TR|trabzon": [41.01, 39.73], "TR|tokat": [40.31, 36.55], "TR|tekirdag": [40.98, 27.51], "TR|sisli": [41.06, 28.99], "TR|silivri": [41.07, 28.25], "TR|samsun": [41.28, 36.34], "TR|rize": [41.02, 40.52], "TR|orhangazi": [40.49, 29.31], "TR|ordu": [40.98, 37.89], "TR|mustafakemalpasa": [40.04, 28.41], "TR|merzifon": [40.87, 35.46], "TR|maltepe": [40.94, 29.16], "TR|luleburgaz": [41.4, 27.36], "TR|k rklareli": [41.74, 27.23], "TR|kavakl": [41.09, 28.33], "TR|kastamonu": [41.38, 33.78], "TR|kars": [40.6, 43.09], "TR|karabuk": [41.2, 32.63], "TR|izmit": [40.76, 29.93], "TR|istanbul": [41.01, 28.95], "TR|inegol": [40.08, 29.51], "TR|golcuk": [40.7, 29.87], "TR|giresun": [40.92, 38.39], "TR|gemlik": [40.43, 29.16], "TR|gebze": [40.8, 29.43], "TR|fatsa": [41.03, 37.5], "TR|esenyurt": [41.03, 28.68], "TR|esenler": [41.04, 28.88], "TR|erbaa": [40.67, 36.57], "TR|eminonu": [41.02, 28.97], "TR|edirne": [41.68, 26.56], "TR|duzce": [40.84, 31.16], "TR|derince": [40.76, 29.81], "TR|cubuk": [40.24, 33.03], "TR|corum": [40.55, 34.95], "TR|corlu": [41.16, 27.8], "TR|cerkezkoy": [41.29, 28], "TR|carsamba": [41.2, 36.72], "TR|khanjarah": [40.6, 33.62], "TR|canakkale": [40.16, 26.41], "TR|bursa": [40.2, 29.06], "TR|bolu": [40.74, 31.61], "TR|band rma": [40.35, 27.98], "TR|bagc lar": [41.04, 28.86], "TR|bafra": [41.57, 35.91], "TR|arnavutkoy": [41.18, 28.74], "TR|ardesen": [41.19, 40.99], "TR|amasya": [40.65, 35.83], "TR|adapazar": [40.78, 30.4], "TR|merter keresteciler": [41.01, 28.89], "TR|gungoren merter": [41.01, 28.89], "TR|atasehir": [40.98, 29.12], "TR|basaksehir": [41.09, 28.8], "TR|beylikduzu": [40.98, 28.64], "TR|buyukcekmece": [41.02, 28.59], "TR|cankaya": [39.92, 32.86], "TR|bahcelievler": [41, 28.86], "TR|sultangazi": [41.11, 28.87], "TR|sultanbeyli": [40.96, 29.27], "TR|sancaktepe": [41, 29.23], "TR|karabaglar": [38.37, 27.14], "TR|muratpasa": [36.89, 30.76], "TR|merkezefendi": [37.81, 29.04], "TT|san fernando": [10.28, -61.47], "TT|mon repos": [10.28, -61.45], "TT|chaguanas": [10.52, -61.42], "TW|douliu": [23.71, 120.54], "TW|yuanlin": [23.96, 120.58], "TW|taipei": [25.05, 121.53], "TW|tainan": [22.99, 120.21], "TW|taichung": [24.15, 120.68], "TW|daxi": [24.88, 121.29], "TW|banqiao": [25.01, 121.47], "TW|puli": [23.97, 120.97], "TW|nantou": [23.92, 120.66], "TW|magong": [23.57, 119.59], "TW|kaohsiung": [22.62, 120.31], "TW|yilan": [24.76, 121.75], "TW|hualien city": [23.98, 121.6], "TW|hsinchu": [24.8, 120.97], "TW|keelung": [25.13, 121.74], "TW|taoyuan city": [24.99, 121.3], "TW|taitung city": [22.76, 121.14], "TZ|zanzibar": [-6.16, 39.2], "TZ|uyovu": [-3.28, 31.53], "TZ|ushirombo": [-3.49, 31.96], "TZ|tanga": [-5.07, 39.1], "TZ|tabora": [-5.02, 32.83], "TZ|sumbawanga": [-7.97, 31.62], "TZ|singida": [-4.82, 34.74], "TZ|shinyanga": [-3.66, 33.42], "TZ|mwanza": [-2.52, 32.9], "TZ|musoma": [-1.5, 33.8], "TZ|mpanda": [-6.34, 31.07], "TZ|moshi": [-3.35, 37.33], "TZ|morogoro": [-6.82, 37.66], "TZ|mbeya": [-8.9, 33.45], "TZ|makumbako": [-8.85, 34.83], "TZ|kilosa": [-6.83, 36.98], "TZ|kigoma": [-4.88, 29.63], "TZ|katumba": [-9.23, 33.62], "TZ|iringa": [-7.77, 35.7], "TZ|dodoma": [-6.17, 35.74], "TZ|dar es salaam": [-6.82, 39.27], "TZ|buseresere": [-3.02, 31.87], "TZ|bunda": [-2.05, 33.87], "TZ|bukoba": [-1.33, 31.81], "TZ|bagamoyo": [-6.44, 38.9], "TZ|arusha": [-3.37, 36.68], "TZ|songea": [-10.68, 35.65], "TZ|mtwara": [-10.27, 40.18], "TZ|merelani": [-3.56, 36.98], "UA|druzhkivka": [48.63, 37.55], "UA|zhytomyr": [50.26, 28.68], "UA|zhovti vody": [48.34, 33.5], "UA|zaporizhia": [47.82, 35.19], "UA|yevpatoriya": [45.2, 33.37], "UA|yenakiyeve": [48.23, 38.21], "UA|yalta": [44.5, 34.17], "UA|vinnytsia": [49.23, 28.48], "UA|uzhgorod": [48.62, 22.3], "UA|uman": [48.75, 30.22], "UA|chystyakove": [48.04, 38.6], "UA|ternopil": [49.55, 25.59], "UA|syevyerodonets k": [48.95, 38.49], "UA|sverdlovs k": [48.09, 39.65], "UA|sumy": [50.92, 34.8], "UA|stryi": [49.26, 23.86], "UA|kadiyivka": [48.57, 38.64], "UA|snizhne": [48.03, 38.77], "UA|smila": [49.22, 31.89], "UA|sloviansk": [48.87, 37.62], "UA|simferopol": [44.96, 34.11], "UA|shostka": [51.86, 33.47], "UA|shakhtars k": [48.06, 38.44], "UA|sevastopol": [44.61, 33.52], "UA|rubizhne": [49.01, 38.38], "UA|roven ky": [48.08, 39.38], "UA|rivne": [50.62, 26.23], "UA|pryluky": [50.59, 32.39], "UA|poltava": [49.59, 34.54], "UA|pervomays k": [48.04, 30.85], "UA|pavlohrad": [48.53, 35.87], "UA|oleksandriya": [48.67, 33.12], "UA|odessa": [46.48, 30.73], "UA|novovolyns k": [50.73, 24.16], "UA|novomoskovs k": [48.64, 35.25], "UA|novohrad volynskyi": [50.59, 27.62], "UA|nova kakhovka": [46.75, 33.35], "UA|nizhyn": [51.05, 31.89], "UA|nikopol": [47.57, 34.4], "UA|mykolayiv": [46.97, 32], "UA|mukacheve": [48.44, 22.72], "UA|melitopol": [46.85, 35.37], "UA|mariupol": [47.1, 37.54], "UA|marhanets": [47.64, 34.63], "UA|makiyivka": [48.05, 37.93], "UA|lviv": [49.84, 24.02], "UA|lutsk": [50.76, 25.34], "UA|luhansk": [48.57, 39.32], "UA|lubny": [50.02, 33], "UA|lozova": [48.89, 36.32], "UA|lysychans k": [48.9, 38.44], "UA|kyiv": [50.45, 30.52], "UA|kryvyi rih": [47.91, 33.38], "UA|kremenchuk": [49.07, 33.42], "UA|krasnyy luch": [48.14, 38.94], "UA|pokrovsk": [48.28, 37.18], "UA|kramators k": [48.72, 37.56], "UA|kovel": [51.22, 24.71], "UA|korosten": [50.96, 28.64], "UA|kostyantynivka": [48.53, 37.71], "UA|konotop": [51.24, 33.2], "UA|kolomyia": [48.53, 25.04], "UA|kropyvnytskyi": [48.51, 32.26], "UA|khmelnytskyi": [49.42, 27], "UA|kherson": [46.66, 32.62], "UA|khartsyz k": [48.04, 38.15], "UA|kharkiv": [49.98, 36.25], "UA|kerch": [45.36, 36.48], "UA|kamianets podilskyi": [48.68, 26.59], "UA|kalush": [49.01, 24.37], "UA|izyum": [49.21, 37.25], "UA|izmail": [45.35, 28.84], "UA|ivano frankivsk": [48.92, 24.71], "UA|chornomors k": [46.3, 30.65], "UA|horlivka": [48.34, 38.05], "UA|feodosiya": [45.03, 35.38], "UA|fastiv": [50.08, 29.92], "UA|energodar": [47.5, 34.66], "UA|drohobych": [49.35, 23.51], "UA|donetsk": [48.02, 37.8], "UA|dnipro": [48.46, 35.04], "UA|kamianske": [48.51, 34.6], "UA|chervonohrad": [50.39, 24.24], "UA|chernivtsi": [48.29, 25.94], "UA|chernihiv": [51.51, 31.28], "UA|cherkasy": [49.43, 32.06], "UA|bryanka": [48.51, 38.67], "UA|brovary": [50.52, 30.81], "UA|boryspil": [50.35, 30.96], "UA|bilhorod dnistrovskyi": [46.19, 30.35], "UA|bila tserkva": [49.81, 30.11], "UA|berdychiv": [49.9, 28.6], "UA|berdyansk": [46.77, 36.8], "UA|bakhmut": [48.59, 38], "UA|antratsyt": [48.12, 39.09], "UA|alchevs k": [48.47, 38.82], "UA|horishni plavni": [49.01, 33.64], "UG|soroti": [1.71, 33.61], "UG|njeru": [0.44, 33.18], "UG|mukono": [0.35, 32.76], "UG|mbarara": [-0.6, 30.65], "UG|mbale": [1.08, 34.18], "UG|masaka": [-0.33, 31.73], "UG|lira": [2.25, 32.9], "UG|kitgum": [3.28, 32.89], "UG|kasese": [0.18, 30.08], "UG|kampala": [0.32, 32.58], "UG|jinja": [0.44, 33.2], "UG|gulu": [2.77, 32.3], "UG|entebbe": [0.06, 32.48], "UG|bwizibwera": [-0.59, 30.63], "UG|arua": [3.02, 30.91], "US|bay minette": [30.88, -87.77], "US|edna": [28.98, -96.65], "US|henderson": [36.04, -114.98], "US|fort hunt": [38.73, -77.06], "US|trinity": [28.18, -82.68], "US|villas": [26.55, -81.87], "US|bessemer": [33.4, -86.95], "US|paducah": [37.08, -88.6], "US|red chute": [32.56, -93.61], "US|jessup": [39.15, -76.78], "US|birmingham": [33.52, -86.8], "US|delhi hills": [39.09, -84.61], "US|turpin hills": [39.11, -84.38], "US|lugoff": [34.23, -80.69], "US|buda": [30.09, -97.84], "US|boaz": [34.2, -86.17], "US|brewton": [31.11, -87.07], "US|brook highland": [33.44, -86.67], "US|cahaba heights": [33.46, -86.73], "US|calera": [33.1, -86.75], "US|center point": [33.65, -86.68], "US|chelsea": [42.39, -71.03], "US|chickasaw": [30.76, -88.07], "US|childersburg": [33.28, -86.35], "US|clanton": [32.84, -86.63], "US|clay": [33.7, -86.6], "US|cullman": [34.17, -86.84], "US|daleville": [31.31, -85.71], "US|danville": [37.82, -122], "US|daphne": [30.6, -87.9], "US|decatur": [39.84, -88.95], "US|demopolis": [32.52, -87.84], "US|dothan": [31.22, -85.39], "US|east florence": [34.81, -87.65], "US|enterprise": [36.03, -115.24], "US|eufaula": [31.89, -85.15], "US|fairfield": [38.25, -122.04], "US|fairhope": [30.52, -87.9], "US|florence": [34.8, -87.68], "US|foley": [30.41, -87.68], "US|forestdale": [33.57, -86.9], "US|fort payne": [34.44, -85.72], "US|fultondale": [33.6, -86.79], "US|gadsden": [34.01, -86.01], "US|gardendale": [33.66, -86.81], "US|glencoe": [42.14, -87.76], "US|grayson valley": [33.65, -86.64], "US|greenville": [35.61, -77.37], "US|gulf shores": [30.25, -87.7], "US|guntersville": [34.36, -86.29], "US|hamilton": [39.4, -84.56], "US|hartselle": [34.44, -86.94], "US|harvest": [34.86, -86.75], "US|helena": [46.59, -112.04], "US|homewood": [33.47, -86.8], "US|hoover": [33.41, -86.81], "US|hueytown": [33.45, -87], "US|huntsville": [34.73, -86.59], "US|irondale": [33.54, -86.71], "US|jacksonville": [30.33, -81.66], "US|jasper": [38.39, -86.93], "US|lake purdy": [33.43, -86.68], "US|lanett": [32.87, -85.19], "US|leeds": [33.55, -86.54], "US|lincoln": [40.8, -96.67], "US|madison": [43.07, -89.4], "US|meadowbrook": [37.45, -77.47], "US|meridianville": [34.85, -86.57], "US|midfield": [33.46, -86.91], "US|millbrook": [32.48, -86.36], "US|mobile": [30.69, -88.04], "US|monroeville": [40.42, -79.79], "US|montevallo": [33.1, -86.86], "US|montgomery": [32.37, -86.3], "US|moody": [33.59, -86.49], "US|moores mill": [34.84, -86.52], "US|mountain brook": [33.5, -86.75], "US|muscle shoals": [34.74, -87.67], "US|northport": [33.23, -87.58], "US|opelika": [32.65, -85.38], "US|oneonta": [42.45, -75.06], "US|opp": [31.28, -86.26], "US|orange beach": [30.29, -87.57], "US|oxford": [34.37, -89.52], "US|ozark": [37.02, -93.21], "US|pelham": [33.29, -86.81], "US|pell city": [33.59, -86.29], "US|phenix city": [32.47, -85], "US|pike road": [32.28, -86.1], "US|pinson": [33.69, -86.68], "US|pleasant grove": [40.36, -111.74], "US|prattville": [32.46, -86.46], "US|prichard": [30.74, -88.08], "US|rainbow city": [33.95, -86.04], "US|rainsville": [34.49, -85.85], "US|roanoke": [37.27, -79.94], "US|robertsdale": [30.55, -87.71], "US|russellville": [35.28, -93.13], "US|saks": [33.7, -85.84], "US|saraland": [30.82, -88.07], "US|satsuma": [30.85, -88.06], "US|scottsboro": [34.67, -86.03], "US|selma": [36.57, -119.61], "US|sheffield": [34.77, -87.7], "US|smiths station": [32.54, -85.1], "US|southside": [33.92, -86.02], "US|spanish fort": [30.67, -87.92], "US|sylacauga": [33.17, -86.25], "US|talladega": [33.44, -86.11], "US|tarrant": [33.58, -86.77], "US|theodore": [30.55, -88.18], "US|tillmans corner": [30.59, -88.17], "US|troy": [42.61, -83.15], "US|trussville": [33.62, -86.61], "US|tuscaloosa": [33.21, -87.57], "US|tuscumbia": [34.73, -87.7], "US|tuskegee": [32.42, -85.69], "US|valley": [32.82, -85.18], "US|vestavia hills": [33.45, -86.79], "US|wetumpka": [32.54, -86.21], "US|alma": [43.38, -84.66], "US|arkadelphia": [34.12, -93.05], "US|batesville": [35.77, -91.64], "US|beebe": [35.07, -91.88], "US|bella vista": [36.48, -94.27], "US|benton": [34.56, -92.59], "US|bentonville": [36.37, -94.21], "US|berryville": [36.36, -93.57], "US|blytheville": [35.93, -89.92], "US|bryant": [34.6, -92.49], "US|cabot": [34.97, -92.02], "US|camden": [39.93, -75.12], "US|centerton": [36.36, -94.29], "US|clarksville": [36.53, -87.36], "US|conway": [35.09, -92.44], "US|crossett": [33.13, -91.96], "US|de queen": [34.04, -94.34], "US|east end": [34.55, -92.34], "US|el dorado": [33.21, -92.67], "US|farmington": [36.73, -108.22], "US|fayetteville": [35.05, -78.88], "US|forrest city": [35.01, -90.79], "US|fort smith": [35.39, -94.4], "US|greenbrier": [36.43, -86.8], "US|greenwood": [39.61, -86.11], "US|harrison": [40.97, -73.71], "US|heber springs": [35.49, -92.03], "US|hope": [33.67, -93.59], "US|hot springs": [34.5, -93.06], "US|hot springs village": [34.67, -93], "US|jonesboro": [35.84, -90.7], "US|little rock": [34.75, -92.29], "US|lowell": [42.63, -71.32], "US|magnolia": [33.27, -93.24], "US|malvern": [34.36, -92.81], "US|marion": [42.03, -91.6], "US|maumelle": [34.87, -92.4], "US|mena": [34.59, -94.24], "US|monticello": [45.31, -93.79], "US|morrilton": [35.15, -92.74], "US|mountain home": [43.13, -115.69], "US|newport": [41.49, -71.31], "US|north little rock": [34.77, -92.27], "US|osceola": [35.71, -89.97], "US|paragould": [36.06, -90.5], "US|pea ridge": [38.41, -82.32], "US|pine bluff": [34.23, -92], "US|pocahontas": [36.26, -90.97], "US|prairie grove": [35.98, -94.32], "US|rogers": [36.33, -94.12], "US|searcy": [35.25, -91.74], "US|siloam springs": [36.19, -94.54], "US|springdale": [36.19, -94.13], "US|stuttgart": [34.5, -91.55], "US|texarkana": [33.43, -94.05], "US|trumann": [35.67, -90.51], "US|van buren": [35.44, -94.35], "US|warren": [42.49, -83.01], "US|west helena": [34.55, -90.64], "US|west memphis": [35.15, -90.18], "US|white hall": [34.27, -92.09], "US|wynne": [35.22, -90.79], "US|adams morgan": [38.92, -77.04], "US|chevy chase": [38.96, -77.07], "US|shaw": [38.91, -77.02], "US|washington d c": [38.9, -77.04], "US|bear": [39.63, -75.66], "US|brookside": [39.67, -75.73], "US|claymont": [39.8, -75.46], "US|dover": [39.16, -75.52], "US|edgemoor": [39.75, -75.5], "US|elsmere": [39.01, -84.6], "US|georgetown": [30.63, -97.68], "US|glasgow": [37, -85.91], "US|hockessin": [39.79, -75.7], "US|middletown": [39.52, -84.4], "US|milford": [41.22, -73.06], "US|new castle": [41, -80.35], "US|newark": [40.74, -74.17], "US|north star": [39.76, -75.72], "US|pike creek": [39.73, -75.7], "US|pike creek valley": [39.74, -75.7], "US|seaford": [40.67, -73.49], "US|smyrna": [33.88, -84.51], "US|wilmington": [34.23, -77.94], "US|wilmington manor": [39.69, -75.58], "US|alachua": [29.75, -82.42], "US|allapattah": [25.81, -80.22], "US|altamonte springs": [28.66, -81.37], "US|andover": [45.23, -93.29], "US|apollo beach": [27.77, -82.41], "US|apopka": [28.68, -81.51], "US|arcadia": [34.14, -118.04], "US|asbury lake": [30.05, -81.82], "US|atlantic beach": [30.33, -81.4], "US|auburndale": [28.07, -81.79], "US|aventura": [25.96, -80.14], "US|avon park": [27.6, -81.51], "US|azalea park": [28.54, -81.3], "US|bartow": [27.9, -81.84], "US|bay harbor islands": [25.89, -80.13], "US|bayonet point": [28.33, -82.68], "US|bayshore gardens": [27.43, -82.59], "US|beacon square": [28.21, -82.76], "US|bee ridge": [27.28, -82.48], "US|belle glade": [26.68, -80.67], "US|belle isle": [28.46, -81.36], "US|bellview": [30.46, -87.31], "US|beverly hills": [34.07, -118.4], "US|bithlo": [28.55, -81.11], "US|bloomingdale": [27.89, -82.24], "US|boca del mar": [26.35, -80.15], "US|boca raton": [26.36, -80.08], "US|bonita springs": [26.34, -81.78], "US|boyette": [27.82, -82.22], "US|boynton beach": [26.53, -80.07], "US|bradenton": [27.5, -82.57], "US|brandon": [27.94, -82.29], "US|brent": [30.47, -87.24], "US|broadview park": [26.1, -80.21], "US|brooksville": [28.56, -82.39], "US|brownsville": [25.9, -97.5], "US|buenaventura lakes": [28.34, -81.35], "US|callaway": [30.15, -85.57], "US|cantonment": [30.61, -87.34], "US|cape canaveral": [28.41, -80.6], "US|cape coral": [26.56, -81.95], "US|carol city": [25.94, -80.25], "US|carrollwood": [28.05, -82.49], "US|carrollwood village": [28.07, -82.52], "US|casselberry": [28.68, -81.33], "US|celebration": [28.33, -81.53], "US|cheval": [28.15, -82.51], "US|citra": [29.41, -82.11], "US|citrus hills": [28.89, -82.43], "US|citrus park": [28.08, -82.57], "US|citrus ridge": [28.33, -81.64], "US|citrus springs": [29, -82.47], "US|clearwater": [27.97, -82.8], "US|clermont": [28.55, -81.77], "US|clewiston": [26.75, -80.93], "US|cocoa": [28.39, -80.74], "US|cocoa beach": [28.32, -80.61], "US|coconut creek": [26.25, -80.18], "US|coconut grove": [25.71, -80.26], "US|combee settlement": [28.06, -81.91], "US|cooper city": [26.06, -80.27], "US|coral gables": [25.72, -80.27], "US|coral springs": [26.27, -80.27], "US|coral terrace": [25.75, -80.3], "US|country walk": [25.63, -80.43], "US|country club": [25.95, -80.32], "US|crestview": [30.76, -86.57], "US|crystal lake": [42.24, -88.32], "US|cutler": [25.62, -80.31], "US|cutler ridge": [25.58, -80.35], "US|cypress gardens": [27.99, -81.69], "US|cypress lake": [26.54, -81.9], "US|dade city": [28.36, -82.2], "US|dania beach": [26.05, -80.14], "US|davie": [26.06, -80.23], "US|daytona beach": [29.21, -81.02], "US|defuniak springs": [30.72, -86.12], "US|deland": [29.03, -81.3], "US|debary": [28.88, -81.31], "US|deerfield beach": [26.32, -80.1], "US|delray beach": [26.46, -80.07], "US|deltona": [28.9, -81.26], "US|destin": [30.39, -86.5], "US|doctor phillips": [28.45, -81.49], "US|doral": [25.82, -80.36], "US|dunedin": [28.02, -82.77], "US|east lake": [28.11, -82.69], "US|east milton": [30.62, -87.02], "US|east naples": [26.14, -81.77], "US|east pensacola heights": [30.43, -87.18], "US|east perrine": [25.61, -80.34], "US|edgewater": [41.98, -87.66], "US|eglin village": [30.46, -86.54], "US|egypt lake leto": [28.02, -82.51], "US|elfers": [28.22, -82.72], "US|englewood": [39.65, -104.99], "US|ensley": [30.52, -87.27], "US|estero": [26.44, -81.81], "US|eustis": [28.85, -81.69], "US|fairview shores": [28.59, -81.39], "US|fellsmere": [27.77, -80.6], "US|fern park": [28.65, -81.35], "US|fernandina beach": [30.67, -81.46], "US|ferry pass": [30.51, -87.21], "US|fish hawk": [27.85, -82.21], "US|flagami": [25.76, -80.32], "US|fleming island": [30.09, -81.72], "US|floral city": [28.75, -82.3], "US|florida city": [25.45, -80.48], "US|florida ridge": [27.58, -80.39], "US|forest city": [28.67, -81.44], "US|fort lauderdale": [26.12, -80.14], "US|fort meade": [39.11, -76.74], "US|fort myers": [26.62, -81.84], "US|fort myers beach": [26.45, -81.95], "US|fort myers shores": [26.71, -81.75], "US|fort pierce": [27.45, -80.33], "US|fort walton beach": [30.42, -86.62], "US|fountainebleau": [25.77, -80.35], "US|fruit cove": [30.11, -81.64], "US|fruitville": [27.33, -82.46], "US|fuller heights": [27.91, -82], "US|fussels corner": [28.05, -81.86], "US|gainesville": [29.65, -82.32], "US|gateway": [26.58, -81.75], "US|gibsonton": [27.85, -82.38], "US|gifford": [27.68, -80.41], "US|gladeview": [25.84, -80.24], "US|glenvar heights": [25.71, -80.33], "US|golden gate": [26.19, -81.7], "US|golden glades": [25.91, -80.2], "US|goldenrod": [28.61, -81.29], "US|gonzalez": [30.58, -87.29], "US|goulds": [25.56, -80.38], "US|green cove springs": [29.99, -81.68], "US|greenacres city": [26.62, -80.13], "US|groveland": [28.56, -81.85], "US|gulf breeze": [30.36, -87.16], "US|gulf gate estates": [27.25, -82.51], "US|gulfport": [30.37, -89.09], "US|haines city": [28.11, -81.62], "US|hallandale beach": [25.98, -80.15], "US|heathrow": [28.76, -81.37], "US|hernando": [34.82, -89.99], "US|hialeah": [25.86, -80.28], "US|hialeah gardens": [25.87, -80.32], "US|high springs": [29.83, -82.6], "US|highland city": [27.97, -81.88], "US|hobe sound": [27.06, -80.14], "US|holiday": [28.19, -82.74], "US|holly hill": [29.24, -81.04], "US|hollywood": [34.1, -118.33], "US|homestead": [25.47, -80.48], "US|homosassa springs": [28.8, -82.58], "US|hudson": [41.24, -81.44], "US|hunters creek": [28.36, -81.42], "US|immokalee": [26.42, -81.42], "US|indian harbour beach": [28.15, -80.59], "US|indian river estates": [27.36, -80.31], "US|indiantown": [27.03, -80.49], "US|inverness": [42.12, -88.1], "US|inwood": [40.87, -73.93], "US|iona": [26.52, -81.96], "US|islamorada": [24.92, -80.63], "US|isle of normandy": [25.85, -80.14], "US|ives estates": [25.96, -80.18], "US|jacksonville beach": [30.29, -81.39], "US|jan phyl village": [28.01, -81.77], "US|jasmine estates": [28.29, -82.69], "US|jensen beach": [27.25, -80.23], "US|jupiter": [26.93, -80.09], "US|kathleen": [28.12, -82.02], "US|kendale lakes": [25.71, -80.41], "US|kendall": [25.68, -80.32], "US|kenneth city": [27.82, -82.72], "US|key biscayne": [25.69, -80.16], "US|key largo": [25.09, -80.45], "US|key west": [24.56, -81.78], "US|keystone": [28.16, -82.62], "US|kings point": [26.45, -80.14], "US|kissimmee": [28.3, -81.42], "US|lady lake": [28.92, -81.92], "US|lake alfred": [28.09, -81.72], "US|lake butler": [28.5, -81.54], "US|lake city": [30.19, -82.64], "US|lake forest": [33.65, -117.69], "US|lake lorraine": [30.44, -86.57], "US|lake lucerne": [25.97, -80.24], "US|lake magdalene": [28.07, -82.47], "US|lake park": [26.8, -80.07], "US|lake mary": [28.76, -81.32], "US|lake wales": [27.9, -81.59], "US|lake worth": [26.62, -80.07], "US|lake worth corridor": [26.62, -80.1], "US|lakeland": [28.04, -81.95], "US|lakeland highlands": [27.96, -81.95], "US|lakes by the bay": [25.57, -80.33], "US|lakeside": [30.13, -81.77], "US|lakewood park": [27.54, -80.4], "US|land o lakes": [28.22, -82.46], "US|lantana": [26.59, -80.05], "US|largo": [27.91, -82.79], "US|lauderdale lakes": [26.17, -80.21], "US|lauderdale by the sea": [26.19, -80.1], "US|lauderhill": [26.14, -80.21], "US|laurel": [39.1, -76.85], "US|lealman": [27.82, -82.68], "US|lecanto": [28.85, -82.49], "US|leesburg": [39.12, -77.56], "US|lehigh acres": [26.63, -81.62], "US|leisure city": [25.5, -80.43], "US|lighthouse point": [26.28, -80.09], "US|live oak": [36.98, -121.98], "US|lockhart": [29.88, -97.67], "US|longboat key": [27.41, -82.66], "US|longwood": [28.7, -81.34], "US|lutz": [28.15, -82.46], "US|lynn haven": [30.25, -85.65], "US|macclenny": [30.28, -82.12], "US|maitland": [28.63, -81.36], "US|mango": [27.98, -82.31], "US|marathon": [24.71, -81.09], "US|marco": [25.97, -81.73], "US|marco island": [25.94, -81.72], "US|margate": [26.24, -80.21], "US|marianna": [30.77, -85.23], "US|mascotte": [28.58, -81.89], "US|mcgregor": [26.56, -81.91], "US|meadow woods": [28.39, -81.37], "US|medulla": [27.97, -81.97], "US|melbourne": [28.08, -80.61], "US|melrose park": [41.9, -87.86], "US|memphis": [35.15, -90.05], "US|merritt island": [28.54, -80.67], "US|miami": [25.77, -80.19], "US|miami beach": [25.79, -80.13], "US|miami gardens": [25.94, -80.25], "US|miami lakes": [25.91, -80.31], "US|miami shores": [25.86, -80.19], "US|miami springs": [25.82, -80.29], "US|micco": [27.88, -80.5], "US|middleburg": [30.07, -81.86], "US|milton": [34.13, -84.3], "US|mims": [28.67, -80.84], "US|minneola": [28.57, -81.75], "US|miramar": [25.99, -80.23], "US|miramar beach": [30.37, -86.36], "US|mount dora": [28.8, -81.64], "US|myrtle grove": [30.42, -87.31], "US|naples": [26.14, -81.8], "US|naples manor": [26.09, -81.73], "US|naples park": [26.26, -81.81], "US|naranja": [25.52, -80.42], "US|navarre": [30.4, -86.86], "US|neptune beach": [30.31, -81.4], "US|new port richey": [28.24, -82.72], "US|new smyrna beach": [29.03, -80.93], "US|newberry": [34.27, -81.62], "US|niceville": [30.52, -86.48], "US|norland": [25.95, -80.21], "US|north andrews gardens": [26.19, -80.14], "US|north bay village": [25.85, -80.15], "US|north fort myers": [26.67, -81.88], "US|north lauderdale": [26.22, -80.23], "US|north miami": [25.89, -80.19], "US|north miami beach": [25.93, -80.16], "US|north palm beach": [26.82, -80.08], "US|north port": [27.04, -82.24], "US|north sarasota": [27.37, -82.52], "US|oak ridge": [36.01, -84.27], "US|oakland park": [26.17, -80.13], "US|ocala": [29.19, -82.14], "US|ocean city": [39.28, -74.57], "US|ocoee": [28.57, -81.54], "US|odessa": [31.85, -102.37], "US|ojus": [25.95, -80.15], "US|okeechobee": [27.24, -80.83], "US|oldsmar": [28.03, -82.67], "US|olympia heights": [25.73, -80.36], "US|opa locka": [25.9, -80.25], "US|orange city": [28.95, -81.3], "US|orange park": [30.17, -81.71], "US|orlando": [28.54, -81.38], "US|orlovista": [28.54, -81.46], "US|ormond beach": [29.29, -81.06], "US|ormond by the sea": [29.35, -81.07], "US|osprey": [27.2, -82.49], "US|oviedo": [28.67, -81.21], "US|pace": [30.6, -87.16], "US|pahokee": [26.82, -80.67], "US|palatka": [29.65, -81.64], "US|palm bay": [28.03, -80.59], "US|palm beach": [26.71, -80.04], "US|palm beach gardens": [26.82, -80.14], "US|palm city": [27.17, -80.27], "US|palm coast": [29.58, -81.21], "US|palm harbor": [28.08, -82.76], "US|palm springs": [33.83, -116.55], "US|palm springs north": [25.94, -80.33], "US|palm valley": [30.18, -81.39], "US|palmetto": [27.52, -82.57], "US|palmetto bay": [25.62, -80.32], "US|palmetto estates": [25.62, -80.36], "US|panama city": [30.16, -85.66], "US|panama city beach": [30.18, -85.81], "US|parkland": [47.16, -122.43], "US|pebble creek": [28.15, -82.35], "US|pelican bay": [26.23, -81.81], "US|pembroke park": [25.99, -80.17], "US|pembroke pines": [26, -80.22], "US|pensacola": [30.42, -87.22], "US|perry": [32.46, -83.73], "US|pine castle": [28.47, -81.37], "US|pine hills": [28.56, -81.45], "US|pine island ridge": [26.09, -80.27], "US|pine ridge": [28.94, -82.47], "US|pinecrest": [25.67, -80.31], "US|pinellas park": [27.84, -82.7], "US|pinewood": [25.87, -80.22], "US|plant city": [28.02, -82.11], "US|plantation": [26.13, -80.23], "US|poinciana": [28.14, -81.46], "US|pompano beach": [26.24, -80.12], "US|pompano beach highlands": [26.28, -80.11], "US|ponte vedra beach": [30.24, -81.39], "US|port charlotte": [26.98, -82.09], "US|port orange": [29.14, -81], "US|port saint john": [28.48, -80.79], "US|port saint lucie": [27.29, -80.35], "US|port salerno": [27.14, -80.2], "US|princeton": [40.35, -74.66], "US|progress village": [27.9, -82.36], "US|punta gorda": [26.93, -82.05], "US|punta gorda isles": [26.92, -82.08], "US|quincy": [42.25, -71], "US|richmond heights": [41.55, -81.51], "US|richmond west": [25.61, -80.43], "US|river park": [27.31, -80.35], "US|riverview": [27.87, -82.33], "US|riviera beach": [26.78, -80.06], "US|rockledge": [28.35, -80.73], "US|rotonda west": [26.88, -82.29], "US|royal palm beach": [26.71, -80.23], "US|ruskin": [27.72, -82.43], "US|safety harbor": [27.99, -82.69], "US|saint augustine": [29.89, -81.31], "US|saint augustine beach": [29.85, -81.27], "US|saint augustine shores": [29.81, -81.31], "US|saint cloud": [45.56, -94.16], "US|saint pete beach": [27.73, -82.74], "US|st petersburg": [27.77, -82.68], "US|san carlos park": [26.47, -81.8], "US|sanibel": [26.45, -82.02], "US|sanford": [28.8, -81.27], "US|sarasota": [27.34, -82.53], "US|sarasota springs": [27.31, -82.48], "US|satellite beach": [28.18, -80.59], "US|scott lake": [25.94, -80.23], "US|sebastian": [27.82, -80.47], "US|sebring": [27.5, -81.44], "US|seffner": [27.98, -82.28], "US|seminole": [27.84, -82.79], "US|shady hills": [28.41, -82.54], "US|siesta key": [27.27, -82.55], "US|silver springs": [29.22, -82.06], "US|silver springs shores": [29.1, -82.02], "US|sky lake": [28.46, -81.39], "US|south bay": [26.66, -80.72], "US|south bradenton": [27.46, -82.58], "US|south apopka": [28.66, -81.51], "US|south daytona": [29.17, -81], "US|south gate ridge": [27.29, -82.5], "US|south highpoint": [27.92, -82.71], "US|south miami": [25.71, -80.29], "US|south miami heights": [25.6, -80.38], "US|south pasadena": [34.12, -118.15], "US|south patrick shores": [28.2, -80.61], "US|south venice": [27.05, -82.42], "US|southchase": [28.39, -81.38], "US|southgate": [42.21, -83.19], "US|southwest ranches": [26.06, -80.34], "US|spring hill": [28.48, -82.53], "US|springfield": [37.22, -93.3], "US|starke": [29.94, -82.11], "US|stuart": [27.2, -80.25], "US|sugarmill woods": [28.73, -82.51], "US|sun city center": [27.72, -82.35], "US|sunny isles beach": [25.95, -80.12], "US|sunrise": [26.13, -80.11], "US|sunset": [25.71, -80.35], "US|surfside": [25.88, -80.13], "US|sweetwater": [25.76, -80.37], "US|tallahassee": [30.44, -84.28], "US|tamarac": [26.21, -80.25], "US|tamiami": [25.76, -80.4], "US|tampa": [27.95, -82.46], "US|tarpon springs": [28.15, -82.76], "US|tavares": [28.8, -81.73], "US|temple terrace": [28.04, -82.39], "US|tequesta": [26.97, -80.13], "US|the crossings": [25.67, -80.4], "US|the hammocks": [25.67, -80.44], "US|the villages": [28.93, -81.96], "US|thonotosassa": [28.06, -82.3], "US|three lakes": [25.64, -80.4], "US|timber pines": [28.47, -82.6], "US|titusville": [28.61, -80.81], "US|town n country": [28.01, -82.58], "US|treasure island": [27.77, -82.77], "US|union park": [28.57, -81.29], "US|university park": [25.75, -80.37], "US|upper grand lagoon": [30.16, -85.74], "US|valparaiso": [41.47, -87.06], "US|valrico": [27.94, -82.24], "US|venice": [33.99, -118.46], "US|venice gardens": [27.07, -82.41], "US|vero beach": [27.64, -80.4], "US|wahneta": [27.95, -81.73], "US|warm mineral springs": [27.06, -82.26], "US|warrington": [30.38, -87.27], "US|wedgefield": [28.49, -81.08], "US|wekiwa springs": [28.7, -81.43], "US|wellington": [26.66, -80.24], "US|wesley chapel": [28.24, -82.33], "US|westchase": [28.06, -82.61], "US|west gate": [38.78, -77.5], "US|west hollywood": [26.02, -80.18], "US|west little river": [25.86, -80.24], "US|west melbourne": [28.07, -80.65], "US|west miami": [25.76, -80.3], "US|west palm beach": [26.72, -80.05], "US|west park": [25.98, -80.2], "US|west pensacola": [30.43, -87.28], "US|west perrine": [25.61, -80.36], "US|west samoset": [27.47, -82.56], "US|west vero corridor": [27.64, -80.49], "US|west and east lealman": [27.82, -82.69], "US|westchester": [25.75, -80.33], "US|weston": [26.1, -80.4], "US|westview": [25.88, -80.24], "US|westwood lake": [25.73, -80.37], "US|wildwood": [38.58, -90.66], "US|williamsburg": [40.71, -73.95], "US|willow oak": [27.92, -82.02], "US|wilton manors": [26.16, -80.14], "US|wimauma": [27.71, -82.3], "US|winston": [28.03, -82.01], "US|winter garden": [28.57, -81.59], "US|winter haven": [28.02, -81.73], "US|winter park": [28.6, -81.34], "US|winter springs": [28.7, -81.31], "US|wright": [30.46, -86.64], "US|yulee": [30.63, -81.61], "US|zephyrhills": [28.23, -82.18], "US|acworth": [34.07, -84.68], "US|adel": [31.14, -83.42], "US|albany": [42.65, -73.76], "US|alpharetta": [34.08, -84.29], "US|americus": [32.07, -84.23], "US|athens": [33.96, -83.38], "US|atlanta": [33.75, -84.39], "US|auburn": [47.31, -122.23], "US|augusta": [33.47, -81.97], "US|austell": [33.81, -84.63], "US|bainbridge": [30.9, -84.58], "US|barnesville": [33.05, -84.16], "US|belvedere park": [33.75, -84.27], "US|braselton": [34.11, -83.76], "US|bremen": [33.72, -85.15], "US|brookhaven": [33.86, -84.34], "US|brunswick": [41.24, -81.84], "US|buford": [34.12, -84], "US|byron": [44.03, -92.65], "US|cairo": [30.88, -84.2], "US|calhoun": [34.5, -84.95], "US|camilla": [31.23, -84.21], "US|canton": [42.31, -83.48], "US|carrollton": [32.95, -96.89], "US|cartersville": [34.17, -84.8], "US|cedartown": [34.01, -85.26], "US|centerville": [39.63, -84.16], "US|chamblee": [33.89, -84.3], "US|clarkston": [33.81, -84.24], "US|college park": [38.98, -76.94], "US|columbus": [39.96, -83], "US|commerce": [34, -118.16], "US|conley": [33.64, -84.33], "US|conyers": [33.67, -84.02], "US|cordele": [31.96, -83.78], "US|country club estates": [31.21, -81.46], "US|covington": [39.08, -84.51], "US|cumming": [34.21, -84.14], "US|cusseta": [32.31, -84.77], "US|dacula": [33.99, -83.9], "US|dahlonega": [34.53, -83.98], "US|dalton": [34.77, -84.97], "US|dallas": [32.78, -96.81], "US|dock junction": [31.2, -81.52], "US|doraville": [33.9, -84.28], "US|douglas": [41.83, -87.62], "US|douglasville": [33.75, -84.75], "US|druid hills": [33.78, -84.34], "US|dublin": [37.7, -121.94], "US|duluth": [46.78, -92.11], "US|dunwoody": [33.95, -84.33], "US|east point": [33.68, -84.44], "US|eastman": [32.2, -83.18], "US|eatonton": [33.33, -83.39], "US|evans": [33.53, -82.13], "US|fair oaks": [38.64, -121.27], "US|fairburn": [33.57, -84.58], "US|fairview": [40.81, -74], "US|fitzgerald": [31.71, -83.25], "US|flowery branch": [34.19, -83.93], "US|folkston": [30.83, -82.01], "US|forest park": [33.62, -84.37], "US|fort oglethorpe": [34.95, -85.26], "US|fort valley": [32.55, -83.89], "US|garden city": [37.97, -100.87], "US|glennville": [31.94, -81.93], "US|gresham park": [33.7, -84.31], "US|griffin": [33.25, -84.26], "US|grovetown": [33.45, -82.2], "US|hampton": [37.03, -76.35], "US|hapeville": [33.66, -84.41], "US|hawkinsville": [32.28, -83.47], "US|hinesville": [31.85, -81.6], "US|holly springs": [35.65, -78.83], "US|jefferson": [29.97, -90.15], "US|jesup": [31.61, -81.89], "US|kennesaw": [34.02, -84.62], "US|kingsland": [30.8, -81.69], "US|lagrange": [33.04, -85.03], "US|lafayette": [30.22, -92.02], "US|lawrenceville": [33.96, -83.99], "US|lilburn": [33.89, -84.14], "US|lithia springs": [33.79, -84.66], "US|locust grove": [33.35, -84.11], "US|loganville": [33.84, -83.9], "US|lovejoy": [33.44, -84.31], "US|mableton": [33.82, -84.58], "US|macon": [32.84, -83.63], "US|marietta": [33.95, -84.55], "US|martinez": [38.02, -122.13], "US|mcdonough": [33.45, -84.15], "US|mcrae": [32.07, -82.9], "US|milledgeville": [33.08, -83.23], "US|monroe": [32.51, -92.12], "US|morrow": [33.58, -84.34], "US|moultrie": [31.18, -83.79], "US|mountain park": [33.84, -84.13], "US|newnan": [33.38, -84.8], "US|norcross": [33.94, -84.21], "US|north atlanta": [33.87, -84.34], "US|north decatur": [33.79, -84.31], "US|north druid hills": [33.82, -84.31], "US|panthersville": [33.71, -84.27], "US|peachtree city": [33.4, -84.6], "US|peachtree corners": [33.97, -84.22], "US|pooler": [32.12, -81.25], "US|port wentworth": [32.15, -81.16], "US|powder springs": [33.86, -84.68], "US|redan": [33.75, -84.13], "US|richmond hill": [40.7, -73.83], "US|rincon": [32.3, -81.24], "US|riverdale": [33.57, -84.41], "US|rome": [34.26, -85.16], "US|roswell": [34.02, -84.36], "US|st marys": [30.73, -81.55], "US|saint simon mills": [31.17, -81.41], "US|saint simons island": [31.15, -81.37], "US|sandersville": [32.98, -82.81], "US|sandy springs": [33.92, -84.38], "US|savannah": [32.08, -81.1], "US|scottdale": [33.79, -84.26], "US|skidaway island": [31.93, -81.05], "US|snellville": [33.86, -84.02], "US|statesboro": [32.45, -81.78], "US|stockbridge": [33.54, -84.23], "US|stone mountain": [33.81, -84.17], "US|sugar hill": [34.11, -84.03], "US|suwanee": [34.05, -84.07], "US|swainsboro": [32.6, -82.33], "US|sylvester": [31.53, -83.84], "US|thomasville": [35.88, -80.08], "US|thomaston": [32.89, -84.33], "US|thomson": [33.47, -82.5], "US|tifton": [31.45, -83.51], "US|toccoa": [34.58, -83.33], "US|tucker": [33.85, -84.22], "US|tyrone": [33.47, -84.6], "US|union city": [37.6, -122.02], "US|valdosta": [30.83, -83.28], "US|vidalia": [32.22, -82.41], "US|villa rica": [33.73, -84.92], "US|vinings": [33.86, -84.46], "US|warner robins": [32.62, -83.63], "US|waycross": [31.21, -82.36], "US|waynesboro": [38.07, -78.89], "US|whitemarsh island": [32.03, -81.02], "US|wilmington island": [32, -80.97], "US|winder": [33.99, -83.72], "US|woodstock": [34.1, -84.52], "US|alton": [38.89, -90.18], "US|bethalto": [38.91, -90.04], "US|belleville": [38.52, -89.98], "US|cahokia": [38.57, -90.19], "US|carbondale": [37.73, -89.22], "US|carlinville": [39.28, -89.88], "US|carmi": [38.09, -88.16], "US|carterville": [37.76, -89.08], "US|centralia": [46.72, -122.95], "US|centreville": [38.84, -77.43], "US|charleston": [32.78, -79.93], "US|chatham": [41.74, -87.61], "US|chester": [39.85, -75.36], "US|collinsville": [38.67, -89.98], "US|columbia": [34, -81.03], "US|du quoin": [38.01, -89.24], "US|east alton": [38.88, -90.11], "US|east saint louis": [38.62, -90.15], "US|edwardsville": [38.81, -89.95], "US|effingham": [39.12, -88.54], "US|fairview heights": [38.59, -89.99], "US|glen carbon": [38.75, -89.98], "US|godfrey": [38.96, -90.19], "US|granite city": [38.7, -90.15], "US|harrisburg": [40.27, -76.88], "US|herrin": [37.8, -89.03], "US|highland": [34.13, -117.21], "US|hillsboro": [45.52, -122.99], "US|jerseyville": [39.12, -90.33], "US|litchfield": [42.84, -71.48], "US|maryville": [35.76, -83.97], "US|mascoutah": [38.49, -89.79], "US|mattoon": [39.48, -88.37], "US|metropolis": [37.15, -88.73], "US|mount carmel": [38.41, -87.76], "US|mount vernon": [40.91, -73.84], "US|mount zion": [39.77, -88.87], "US|murphysboro": [37.76, -89.34], "US|o fallon": [38.81, -90.7], "US|olney": [39.15, -77.07], "US|pana": [39.39, -89.08], "US|paris": [33.66, -95.56], "US|pinckneyville": [38.08, -89.38], "US|pontoon beach": [38.73, -90.08], "US|robinson": [31.47, -97.11], "US|salem": [44.94, -123.04], "US|shiloh": [38.56, -89.9], "US|staunton": [38.15, -79.07], "US|swansea": [41.75, -71.19], "US|taylorville": [39.55, -89.29], "US|upper alton": [38.91, -90.15], "US|vandalia": [39.89, -84.2], "US|waterloo": [42.49, -92.34], "US|west frankfort": [37.9, -88.93], "US|wood river": [38.86, -90.1], "US|avon": [41.45, -82.04], "US|bargersville": [39.52, -86.17], "US|bedford": [32.84, -97.14], "US|beech grove": [39.72, -86.09], "US|bloomington": [44.84, -93.3], "US|boonville": [38.97, -92.74], "US|brazil": [39.52, -87.13], "US|bright": [39.22, -84.86], "US|broad ripple": [39.87, -86.14], "US|brownsburg": [39.84, -86.4], "US|carmel": [39.98, -86.12], "US|charlestown": [41.38, -71.64], "US|connersville": [39.64, -85.14], "US|cumberland": [41.97, -71.43], "US|ellettsville": [39.23, -86.62], "US|evansville": [37.97, -87.56], "US|fishers": [39.96, -86.01], "US|greencastle": [39.64, -86.86], "US|greenfield": [42.96, -88.01], "US|greensburg": [40.3, -79.54], "US|hidden valley": [39.16, -84.84], "US|huntingburg": [38.3, -86.95], "US|indianapolis": [39.77, -86.16], "US|jeffersonville": [38.28, -85.74], "US|lawrence": [38.97, -95.24], "US|linton": [39.03, -87.17], "US|martinsville": [36.69, -79.87], "US|mccordsville": [39.91, -85.92], "US|mooresville": [35.58, -80.81], "US|new albany": [38.29, -85.82], "US|new whiteland": [39.56, -86.1], "US|north madison": [38.77, -85.4], "US|north vernon": [39.01, -85.62], "US|oak park": [41.89, -87.78], "US|plainfield": [40.63, -74.41], "US|richmond": [37.55, -77.46], "US|rushville": [39.61, -85.45], "US|scottsburg": [38.69, -85.77], "US|sellersburg": [38.4, -85.75], "US|seymour": [38.96, -85.89], "US|shelbyville": [35.48, -86.46], "US|speedway": [39.8, -86.27], "US|tell city": [37.95, -86.77], "US|terre haute": [39.47, -87.41], "US|vincennes": [38.68, -87.53], "US|washington": [37.13, -113.51], "US|whitestown": [40, -86.35], "US|zionsville": [39.95, -86.26], "US|abilene": [32.45, -99.73], "US|arkansas city": [37.06, -97.04], "US|atchison": [39.56, -95.12], "US|basehor": [39.14, -94.94], "US|bonner springs": [39.06, -94.88], "US|chanute": [37.68, -95.46], "US|coffeyville": [37.04, -95.62], "US|concordia": [39.57, -97.66], "US|de soto": [38.14, -90.56], "US|derby": [37.55, -97.27], "US|emporia": [38.4, -96.18], "US|eudora": [38.94, -95.1], "US|fort scott": [37.84, -94.71], "US|gardner": [38.81, -94.93], "US|great bend": [38.36, -98.76], "US|hays": [38.88, -99.33], "US|haysville": [37.56, -97.35], "US|hutchinson": [38.06, -97.93], "US|independence": [39.09, -94.42], "US|iola": [37.92, -95.4], "US|junction city": [39.03, -96.83], "US|kansas city": [39.1, -94.58], "US|lansing": [42.73, -84.56], "US|leavenworth": [39.31, -94.92], "US|leawood": [38.97, -94.62], "US|lenexa": [38.95, -94.73], "US|manhattan": [40.78, -73.97], "US|mcpherson": [38.37, -97.66], "US|merriam": [39.02, -94.69], "US|mission": [26.22, -98.33], "US|mulvane": [37.47, -97.24], "US|newton": [42.34, -71.21], "US|olathe": [38.88, -94.82], "US|ottawa": [41.35, -88.84], "US|overland park": [38.98, -94.67], "US|paola": [38.57, -94.88], "US|park city": [40.65, -111.5], "US|parsons": [37.34, -95.26], "US|pittsburg": [38.03, -121.88], "US|prairie village": [38.99, -94.63], "US|pratt": [37.64, -98.74], "US|roeland park": [39.04, -94.63], "US|salina": [38.84, -97.61], "US|shawnee": [39.04, -94.72], "US|tonganoxie": [39.11, -95.09], "US|topeka": [39.05, -95.68], "US|valley center": [33.22, -117.03], "US|wichita": [37.69, -97.34], "US|winfield": [37.24, -97], "US|alexandria": [38.8, -77.05], "US|ashland": [37.69, -122.11], "US|bardstown": [37.81, -85.47], "US|bellevue": [47.61, -122.2], "US|berea": [41.37, -81.85], "US|bowling green": [36.99, -86.44], "US|buckner": [38.38, -85.44], "US|buechel": [38.2, -85.65], "US|burlington": [36.1, -79.44], "US|campbellsville": [37.34, -85.34], "US|central city": [33.44, -112.06], "US|cold spring": [39.02, -84.44], "US|corbin": [36.95, -84.1], "US|cynthiana": [38.39, -84.29], "US|dayton": [39.76, -84.19], "US|douglass hills": [38.24, -85.55], "US|edgewood": [39.42, -76.29], "US|elizabethtown": [37.69, -85.86], "US|erlanger": [39.02, -84.6], "US|fairdale": [38.11, -85.76], "US|fern creek": [38.16, -85.59], "US|flatwoods": [38.52, -82.72], "US|fort mitchell": [39.06, -84.55], "US|fort thomas": [39.08, -84.45], "US|fort wright": [39.05, -84.53], "US|francisville": [39.11, -84.72], "US|frankfort": [38.2, -84.87], "US|franklin": [35.93, -86.87], "US|harrodsburg": [37.76, -84.84], "US|hazard": [37.25, -83.19], "US|hebron": [41.66, -72.37], "US|highland heights": [41.55, -81.48], "US|highview": [38.14, -85.62], "US|hillview": [38.07, -85.69], "US|hopkinsville": [36.87, -87.49], "US|ironville": [38.46, -82.69], "US|jeffersontown": [38.19, -85.56], "US|knottsville": [37.77, -86.9], "US|la grange": [41.81, -87.87], "US|lawrenceburg": [38.04, -84.9], "US|lebanon": [36.21, -86.29], "US|leitchfield": [37.48, -86.29], "US|lexington": [37.99, -84.48], "US|lexington fayette": [38.05, -84.46], "US|london": [39.89, -83.45], "US|louisville": [38.25, -85.76], "US|lyndon": [38.26, -85.6], "US|madisonville": [37.33, -87.5], "US|mayfield": [36.74, -88.64], "US|maysville": [38.64, -83.74], "US|meads": [38.41, -82.71], "US|middlesboro": [36.61, -83.72], "US|morehead": [37.27, -87.18], "US|mount sterling": [38.06, -83.94], "US|mount washington": [38.05, -85.55], "US|murray": [40.67, -111.89], "US|newburg": [38.16, -85.66], "US|nicholasville": [37.88, -84.57], "US|oak grove": [45.42, -122.64], "US|oakbrook": [39, -84.69], "US|okolona": [38.14, -85.69], "US|owensboro": [37.77, -87.11], "US|pikeville": [37.48, -82.52], "US|pleasure ridge park": [38.15, -85.86], "US|radcliff": [37.84, -85.95], "US|saint matthews": [38.25, -85.66], "US|shepherdsville": [37.99, -85.72], "US|shively": [38.2, -85.82], "US|somerset": [40.5, -74.49], "US|saint dennis": [38.19, -85.85], "US|taylor mill": [39, -84.5], "US|union": [40.7, -74.26], "US|valley station": [38.11, -85.87], "US|versailles": [38.05, -84.73], "US|villa hills": [39.06, -84.59], "US|vine grove": [37.81, -85.98], "US|wilmore": [37.86, -84.66], "US|winchester": [36.13, -115.12], "US|abbeville": [29.97, -92.13], "US|baker": [30.59, -91.17], "US|bastrop": [32.78, -91.91], "US|baton rouge": [30.44, -91.19], "US|bayou cane": [29.62, -90.75], "US|belle chasse": [29.85, -89.99], "US|bogalusa": [30.79, -89.85], "US|bossier city": [32.52, -93.73], "US|breaux bridge": [30.27, -91.9], "US|bridge city": [30.02, -93.85], "US|broussard": [30.15, -91.96], "US|brownsfield": [30.55, -91.12], "US|carencro": [30.32, -92.05], "US|central": [30.55, -91.04], "US|chackbay": [29.88, -90.8], "US|chalmette": [29.94, -89.97], "US|claiborne": [32.52, -92.19], "US|crowley": [32.58, -97.36], "US|cut off": [29.54, -90.34], "US|deridder": [30.85, -93.29], "US|denham springs": [30.49, -90.96], "US|destrehan": [29.94, -90.35], "US|donaldsonville": [30.1, -90.99], "US|eden isle": [30.23, -89.8], "US|estelle": [29.85, -90.11], "US|eunice": [30.49, -92.42], "US|galliano": [29.44, -90.3], "US|gardere": [30.35, -91.14], "US|gonzales": [30.24, -90.92], "US|grambling": [32.53, -92.71], "US|gray": [29.7, -90.79], "US|gretna": [29.91, -90.05], "US|hammond": [41.58, -87.5], "US|harahan": [29.94, -90.2], "US|harvey": [41.61, -87.65], "US|houma": [29.6, -90.72], "US|inniswold": [30.4, -91.08], "US|jeanerette": [29.91, -91.66], "US|jennings": [38.72, -90.26], "US|kenner": [29.99, -90.24], "US|lacombe": [30.31, -89.94], "US|lake charles": [30.21, -93.2], "US|laplace": [30.07, -90.48], "US|larose": [29.57, -90.38], "US|leesville": [31.14, -93.26], "US|luling": [29.93, -90.37], "US|mandeville": [30.36, -90.07], "US|marksville": [31.13, -92.07], "US|marrero": [29.9, -90.1], "US|meraux": [29.93, -89.92], "US|merrydale": [30.5, -91.11], "US|metairie": [29.98, -90.15], "US|metairie terrace": [29.98, -90.16], "US|minden": [32.62, -93.29], "US|morgan city": [29.7, -91.21], "US|moss bluff": [30.3, -93.19], "US|natchitoches": [31.76, -93.09], "US|new iberia": [30, -91.82], "US|new orleans": [29.95, -90.08], "US|oak hills place": [30.36, -91.09], "US|oakdale": [44.96, -92.96], "US|old jefferson": [30.38, -91.02], "US|opelousas": [30.53, -92.08], "US|patterson": [37.47, -121.13], "US|pineville": [31.32, -92.43], "US|plaquemine": [30.29, -91.23], "US|ponchatoula": [30.44, -90.44], "US|port allen": [30.45, -91.21], "US|prairieville": [30.3, -90.97], "US|prien": [30.18, -93.27], "US|raceland": [29.73, -90.6], "US|rayne": [30.23, -92.27], "US|reserve": [30.05, -90.55], "US|river ridge": [29.96, -90.22], "US|ruston": [32.52, -92.64], "US|saint gabriel": [30.26, -91.1], "US|saint martinville": [30.13, -91.83], "US|saint rose": [29.95, -90.32], "US|schriever": [29.74, -90.81], "US|scott": [30.24, -92.09], "US|shenandoah": [30.4, -91], "US|shreveport": [32.53, -93.75], "US|slidell": [30.28, -89.78], "US|springhill": [33.01, -93.47], "US|sulphur": [30.24, -93.38], "US|tallulah": [32.41, -91.19], "US|terrytown": [29.91, -90.03], "US|thibodaux": [29.8, -90.82], "US|timberlane": [29.88, -90.03], "US|village saint george": [30.36, -91.07], "US|ville platte": [30.69, -92.27], "US|waggaman": [29.92, -90.21], "US|walker": [43, -85.77], "US|west monroe": [32.52, -92.15], "US|westwego": [29.91, -90.14], "US|woodmere": [40.63, -73.71], "US|zachary": [30.65, -91.16], "US|youngsville": [30.1, -91.99], "US|aberdeen": [45.46, -98.49], "US|accokeek": [38.67, -77.03], "US|adelphi": [39, -76.97], "US|annapolis": [38.98, -76.49], "US|arbutus": [39.25, -76.7], "US|arnold": [39.03, -76.5], "US|aspen hill": [39.08, -77.07], "US|baltimore": [39.29, -76.61], "US|baltimore highlands": [39.23, -76.64], "US|ballenger creek": [39.37, -77.44], "US|bel air": [39.54, -76.35], "US|beltsville": [39.03, -76.91], "US|bennsville": [38.61, -77.01], "US|bethesda": [38.98, -77.1], "US|bladensburg": [38.94, -76.93], "US|bowie": [38.94, -76.73], "US|bowleys quarters": [39.34, -76.39], "US|brandywine": [38.7, -76.85], "US|brock hall": [38.85, -76.76], "US|brooklyn park": [45.09, -93.36], "US|bryans road": [38.63, -77.07], "US|burtonsville": [39.11, -76.93], "US|california": [38.3, -76.51], "US|calverton": [39.06, -76.94], "US|cambridge": [42.38, -71.11], "US|camp springs": [38.8, -76.91], "US|cape saint claire": [39.04, -76.44], "US|carney": [39.39, -76.52], "US|catonsville": [39.27, -76.73], "US|charles village": [39.32, -76.61], "US|chesapeake beach": [38.69, -76.53], "US|chesapeake ranch estates": [38.35, -76.42], "US|chestertown": [39.21, -76.07], "US|cheverly": [38.93, -76.92], "US|chillum": [38.96, -76.99], "US|clarksburg": [39.28, -80.34], "US|cloverly": [39.11, -77], "US|clinton": [38.77, -76.9], "US|cockeysville": [39.48, -76.64], "US|colesville": [39.08, -77], "US|coral hills": [38.87, -76.92], "US|crofton": [39, -76.69], "US|damascus": [39.29, -77.2], "US|darnestown": [39.1, -77.29], "US|davidsonville": [38.92, -76.63], "US|district heights": [38.86, -76.89], "US|dundalk": [39.25, -76.52], "US|east riverdale": [38.96, -76.92], "US|easton": [40.69, -75.22], "US|edgemere": [40.6, -73.77], "US|eldersburg": [39.4, -76.95], "US|elkton": [39.61, -75.83], "US|elkridge": [39.21, -76.71], "US|ellicott city": [39.27, -76.8], "US|essex": [39.31, -76.47], "US|fairland": [39.08, -76.96], "US|fallston": [39.51, -76.41], "US|ferndale": [42.46, -83.13], "US|forest glen": [39.01, -77.05], "US|forestville": [38.85, -76.87], "US|fort george g mead junction": [39.13, -76.79], "US|fort washington": [38.71, -77.02], "US|four corners": [28.33, -81.65], "US|frederick": [39.41, -77.41], "US|friendly": [38.75, -76.98], "US|frostburg": [39.66, -78.93], "US|fruitland": [38.32, -75.62], "US|gaithersburg": [39.14, -77.2], "US|garrison": [39.41, -76.76], "US|germantown": [39.17, -77.27], "US|glassmanor": [38.82, -77], "US|glen burnie": [39.16, -76.62], "US|glenarden": [38.93, -76.86], "US|glenmont": [39.06, -77.05], "US|glenn dale": [38.99, -76.82], "US|goddard": [38.99, -76.85], "US|green haven": [39.14, -76.55], "US|green valley": [31.85, -110.99], "US|greenbelt": [39, -76.88], "US|hagerstown": [39.64, -77.72], "US|halfway": [39.62, -77.76], "US|hampstead": [42.87, -71.18], "US|hanover": [39.19, -76.72], "US|havre de grace": [39.55, -76.09], "US|hillandale": [39.03, -76.97], "US|hillcrest heights": [38.83, -76.96], "US|hunt valley": [39.5, -76.64], "US|hyattsville": [38.96, -76.95], "US|ilchester": [39.25, -76.76], "US|joppatowne": [39.46, -76.36], "US|kemp mill": [39.04, -77.02], "US|kettering": [39.69, -84.17], "US|la plata": [38.53, -76.98], "US|lake arbor": [38.91, -76.83], "US|lake shore": [39.11, -76.48], "US|landover": [38.93, -76.9], "US|langley park": [38.99, -76.98], "US|lanham": [38.97, -76.86], "US|lansdowne": [39.94, -75.27], "US|layhill": [39.09, -77.04], "US|lexington park": [38.27, -76.45], "US|linganore": [39.44, -77.21], "US|linthicum": [39.21, -76.65], "US|lochearn": [39.34, -76.72], "US|londontowne": [38.93, -76.55], "US|lutherville": [39.42, -76.63], "US|marlow heights": [38.83, -76.95], "US|marlton": [39.89, -74.92], "US|maryland city": [39.09, -76.82], "US|mayo": [38.89, -76.51], "US|mays chapel": [39.43, -76.65], "US|middle river": [39.33, -76.44], "US|milford mill": [39.35, -76.77], "US|mitchellville": [38.93, -76.74], "US|montgomery village": [39.18, -77.2], "US|mount airy": [36.5, -80.61], "US|mount rainier": [38.94, -76.96], "US|new carrollton": [38.97, -76.88], "US|north bel air": [39.54, -76.35], "US|north bethesda": [39.04, -77.12], "US|north kensington": [39.03, -77.07], "US|north potomac": [39.08, -77.26], "US|ocean pines": [38.4, -75.16], "US|odenton": [39.08, -76.7], "US|overlea": [39.36, -76.52], "US|owings mills": [39.42, -76.78], "US|oxon hill": [38.8, -76.99], "US|parkville": [39.38, -76.54], "US|parole": [38.98, -76.53], "US|pasadena": [29.69, -95.21], "US|perry hall": [39.41, -76.46], "US|pikesville": [39.37, -76.72], "US|poolesville": [39.15, -77.42], "US|potomac": [39.02, -77.21], "US|pumphrey": [39.22, -76.64], "US|randallstown": [39.37, -76.8], "US|redland": [39.15, -77.14], "US|reisterstown": [39.47, -76.83], "US|riverdale park": [38.96, -76.93], "US|riverside": [33.95, -117.4], "US|robinwood": [39.64, -77.66], "US|rockville": [39.08, -77.15], "US|rosaryville": [38.76, -76.81], "US|rosedale": [40.66, -73.74], "US|rossmoor": [33.79, -118.09], "US|rossville": [40.56, -74.21], "US|saint charles": [38.78, -90.48], "US|salisbury": [35.67, -80.47], "US|savage": [44.78, -93.34], "US|scaggsville": [39.15, -76.9], "US|seabrook": [38.97, -76.85], "US|severn": [39.14, -76.7], "US|severna park": [39.07, -76.55], "US|shady side": [38.84, -76.51], "US|silver hill": [38.84, -76.95], "US|silver spring": [38.99, -77.03], "US|south bel air": [39.53, -76.34], "US|south gate": [33.95, -118.21], "US|south kensington": [39.02, -77.08], "US|south laurel": [39.07, -76.85], "US|spring ridge": [39.4, -77.35], "US|stevensville": [38.98, -76.31], "US|suitland": [38.85, -76.92], "US|takoma park": [38.98, -77.01], "US|taneytown": [39.66, -77.17], "US|temple hills": [38.81, -76.95], "US|thurmont": [39.62, -77.41], "US|timonium": [39.44, -76.62], "US|towson": [39.4, -76.6], "US|travilah": [39.07, -77.26], "US|urbana": [40.11, -88.21], "US|waldorf": [38.62, -76.94], "US|walker mill": [38.88, -76.89], "US|walkersville": [39.49, -77.35], "US|west elkridge": [39.21, -76.73], "US|westminster": [39.84, -105.04], "US|westphalia": [38.85, -76.81], "US|wheaton": [41.87, -88.11], "US|white marsh": [39.38, -76.43], "US|white oak": [39.21, -84.6], "US|woodlawn": [39.32, -76.73], "US|affton": [38.55, -90.33], "US|aurora": [39.73, -104.83], "US|ballwin": [38.6, -90.55], "US|barnhart": [38.34, -90.39], "US|battlefield": [37.12, -93.37], "US|bellefontaine neighbors": [38.74, -90.23], "US|belton": [38.81, -94.53], "US|berkeley": [37.87, -122.27], "US|black jack": [38.79, -90.27], "US|blue springs": [39.02, -94.28], "US|bolivar": [37.61, -93.41], "US|bonne terre": [37.92, -90.56], "US|branson": [36.64, -93.22], "US|brentwood": [40.78, -73.25], "US|bridgeton": [39.43, -75.23], "US|cameron": [39.74, -94.24], "US|cape girardeau": [37.31, -89.52], "US|carl junction": [37.18, -94.57], "US|carthage": [37.18, -94.31], "US|caruthersville": [36.19, -89.66], "US|chesterfield": [38.66, -90.58], "US|chillicothe": [39.33, -82.98], "US|clayton": [35.65, -78.46], "US|concord": [37.98, -122.03], "US|crestwood": [38.56, -90.38], "US|creve coeur": [38.66, -90.42], "US|dardenne prairie": [38.77, -90.73], "US|dellwood": [38.75, -90.29], "US|des peres": [38.6, -90.43], "US|dexter": [36.8, -89.96], "US|east independence": [39.1, -94.36], "US|ellisville": [38.59, -90.59], "US|eureka": [40.8, -124.16], "US|excelsior springs": [39.34, -94.23], "US|ferguson": [38.74, -90.31], "US|festus": [38.22, -90.4], "US|flat river": [37.85, -90.52], "US|florissant": [38.79, -90.32], "US|fulton": [38.85, -91.95], "US|gladstone": [39.2, -94.55], "US|glasgow village": [38.75, -90.2], "US|glendale": [33.54, -112.19], "US|grain valley": [39.02, -94.2], "US|grandview": [38.89, -94.53], "US|hannibal": [39.71, -91.36], "US|harrisonville": [38.65, -94.35], "US|hazelwood": [38.77, -90.37], "US|jackson": [32.3, -90.18], "US|jefferson city": [38.58, -92.17], "US|joplin": [37.08, -94.51], "US|kearney": [40.7, -99.08], "US|kennett": [36.24, -90.06], "US|kirkwood": [38.58, -90.41], "US|ladue": [38.65, -90.38], "US|lake saint louis": [38.8, -90.79], "US|lee s summit": [38.91, -94.38], "US|lemay": [38.53, -90.28], "US|liberty": [39.25, -94.42], "US|manchester": [43, -71.45], "US|maplewood": [44.95, -93], "US|marshall": [32.54, -94.37], "US|marshfield": [44.67, -90.17], "US|maryland heights": [38.71, -90.43], "US|mehlville": [38.51, -90.32], "US|mexico": [39.17, -91.88], "US|moberly": [39.42, -92.44], "US|monett": [36.93, -93.93], "US|murphy": [33.02, -96.61], "US|neosho": [36.87, -94.37], "US|nevada": [37.84, -94.35], "US|nixa": [37.04, -93.29], "US|oakville": [38.47, -90.3], "US|olivette": [38.67, -90.38], "US|overland": [38.7, -90.36], "US|pacific": [38.48, -90.74], "US|park hills": [37.85, -90.52], "US|perryville": [37.72, -89.86], "US|pevely": [38.28, -90.4], "US|pleasant hill": [37.95, -122.06], "US|poplar bluff": [36.76, -90.39], "US|raymore": [38.8, -94.45], "US|raytown": [39.01, -94.46], "US|republic": [37.12, -93.48], "US|rolla": [37.95, -91.77], "US|saint ann": [38.73, -90.38], "US|saint john": [41.45, -87.47], "US|saint johns": [43, -84.56], "US|saint joseph": [39.77, -94.85], "US|st louis": [38.63, -90.2], "US|saint peters": [38.8, -90.63], "US|sappington": [38.54, -90.38], "US|sedalia": [38.7, -93.23], "US|shrewsbury": [42.3, -71.71], "US|sikeston": [36.88, -89.59], "US|smithville": [39.39, -94.58], "US|spanish lake": [38.79, -90.22], "US|sullivan": [38.21, -91.16], "US|sunset hills": [38.54, -90.41], "US|town and country": [38.61, -90.46], "US|university city": [38.66, -90.31], "US|valley park": [38.55, -90.49], "US|warrensburg": [38.76, -93.74], "US|warrenton": [38.71, -77.8], "US|waynesville": [35.49, -82.99], "US|webb city": [37.15, -94.46], "US|webster groves": [38.59, -90.36], "US|weldon spring": [38.71, -90.69], "US|wentzville": [38.81, -90.85], "US|west plains": [36.73, -91.85], "US|willard": [41.05, -82.73], "US|amory": [33.98, -88.49], "US|bay saint louis": [30.31, -89.33], "US|biloxi": [30.4, -88.89], "US|booneville": [34.66, -88.57], "US|byram": [32.18, -90.25], "US|carriere": [30.62, -89.65], "US|clarksdale": [34.2, -90.57], "US|cleveland": [41.5, -81.7], "US|corinth": [33.15, -97.06], "US|d iberville": [30.43, -88.89], "US|diamondhead": [30.39, -89.36], "US|flowood": [32.31, -90.14], "US|forest": [37.36, -79.29], "US|gautier": [30.39, -88.61], "US|grenada": [33.77, -89.81], "US|gulf hills": [30.43, -88.84], "US|gulf park estates": [30.39, -88.76], "US|hattiesburg": [31.33, -89.29], "US|horn lake": [34.96, -90.03], "US|indianola": [41.36, -93.56], "US|kosciusko": [33.06, -89.59], "US|latimer": [30.53, -88.87], "US|long beach": [33.77, -118.19], "US|mccomb": [31.24, -90.45], "US|meridian": [43.61, -116.39], "US|moss point": [30.41, -88.53], "US|natchez": [31.56, -91.4], "US|ocean springs": [30.41, -88.83], "US|olive branch": [34.96, -89.83], "US|pascagoula": [30.37, -88.56], "US|pass christian": [30.32, -89.25], "US|pearl": [32.27, -90.13], "US|petal": [31.35, -89.26], "US|philadelphia": [39.95, -75.16], "US|picayune": [30.53, -89.68], "US|pontotoc": [34.25, -89], "US|richland": [46.29, -119.28], "US|ridgeland": [32.43, -90.13], "US|ripley": [35.75, -89.53], "US|saltillo": [34.38, -88.68], "US|senatobia": [34.62, -89.97], "US|southaven": [34.99, -90.01], "US|saint martin": [30.44, -88.87], "US|starkville": [33.45, -88.82], "US|tupelo": [34.26, -88.7], "US|vancleave": [30.54, -88.69], "US|vicksburg": [32.35, -90.88], "US|waveland": [30.29, -89.38], "US|west gulfport": [30.4, -89.09], "US|west hattiesburg": [31.32, -89.38], "US|west point": [33.61, -88.65], "US|yazoo city": [32.86, -90.41], "US|albemarle": [35.35, -80.2], "US|apex": [35.73, -78.85], "US|archdale": [35.91, -79.97], "US|asheboro": [35.71, -79.81], "US|asheville": [35.6, -82.55], "US|ayden": [35.47, -77.42], "US|belmont": [37.52, -122.28], "US|bessemer city": [35.28, -81.28], "US|black mountain": [35.62, -82.32], "US|boiling spring lakes": [34.03, -78.07], "US|boone": [36.22, -81.67], "US|brevard": [35.23, -82.73], "US|butner": [36.13, -78.76], "US|carolina beach": [34.04, -77.89], "US|carrboro": [35.91, -79.08], "US|cary": [35.79, -78.78], "US|chapel hill": [35.91, -79.06], "US|charlotte": [35.23, -80.84], "US|cherryville": [35.38, -81.38], "US|clemmons": [36.02, -80.38], "US|conover": [35.71, -81.22], "US|cornelius": [35.49, -80.86], "US|cullowhee": [35.31, -83.18], "US|davidson": [35.5, -80.84], "US|dunn": [35.31, -78.61], "US|durham": [35.99, -78.9], "US|eden": [36.49, -79.77], "US|elizabeth city": [36.29, -76.25], "US|elon": [36.1, -79.51], "US|etowah": [35.32, -82.59], "US|fletcher": [35.43, -82.5], "US|fuquay varina": [35.58, -78.8], "US|garner": [35.71, -78.61], "US|gastonia": [35.26, -81.19], "US|gibsonville": [36.11, -79.54], "US|goldsboro": [35.38, -77.99], "US|graham": [47.05, -122.29], "US|greensboro": [36.07, -79.79], "US|half moon": [34.83, -77.46], "US|hamlet": [34.88, -79.69], "US|havelock": [34.88, -76.9], "US|hendersonville": [36.3, -86.62], "US|hickory": [35.73, -81.34], "US|high point": [35.96, -80.01], "US|hillsborough": [37.57, -122.38], "US|hope mills": [34.97, -78.95], "US|huntersville": [35.41, -80.84], "US|indian trail": [35.08, -80.67], "US|james city": [35.09, -77.03], "US|kannapolis": [35.49, -80.62], "US|kernersville": [36.12, -80.07], "US|kill devil hills": [36.03, -75.68], "US|king": [36.28, -80.36], "US|kings grant": [34.26, -77.86], "US|kings mountain": [35.25, -81.34], "US|kinston": [35.26, -77.58], "US|knightdale": [35.79, -78.48], "US|lake norman of catawba": [35.59, -80.96], "US|laurinburg": [34.77, -79.46], "US|leland": [34.26, -78.04], "US|lenoir": [35.91, -81.54], "US|lewisville": [33.05, -96.99], "US|lincolnton": [35.47, -81.25], "US|lumberton": [34.62, -79.01], "US|marvin": [34.99, -80.81], "US|masonboro": [34.18, -77.85], "US|matthews": [35.12, -80.72], "US|mebane": [36.1, -79.27], "US|mills river": [35.39, -82.57], "US|mint hill": [35.18, -80.65], "US|mocksville": [35.89, -80.56], "US|morehead city": [34.72, -76.73], "US|morganton": [35.75, -81.68], "US|morrisville": [35.82, -78.83], "US|mount holly": [35.3, -81.02], "US|murraysville": [34.3, -77.85], "US|nashville": [36.17, -86.78], "US|new bern": [35.11, -77.04], "US|oak island": [33.92, -78.16], "US|ogden": [41.22, -111.97], "US|pinehurst": [35.2, -79.47], "US|piney green": [34.72, -77.32], "US|raleigh": [35.77, -78.64], "US|reidsville": [36.35, -79.66], "US|roanoke rapids": [36.46, -77.65], "US|rockingham": [34.94, -79.77], "US|rocky mount": [35.94, -77.79], "US|rolesville": [35.92, -78.46], "US|roxboro": [36.39, -78.98], "US|sawmills": [35.82, -81.47], "US|shelby": [42.67, -83.03], "US|siler city": [35.72, -79.46], "US|silver lake": [34.09, -118.27], "US|smithfield": [41.92, -71.55], "US|south gastonia": [35.22, -81.21], "US|southern pines": [35.17, -79.39], "US|spring lake": [35.17, -78.97], "US|saint stephens": [35.76, -81.27], "US|stallings": [35.09, -80.69], "US|statesville": [35.78, -80.89], "US|stokesdale": [36.24, -79.98], "US|summerfield": [38.9, -76.87], "US|tarboro": [35.9, -77.54], "US|unionville": [35.09, -80.51], "US|wadesboro": [34.97, -80.08], "US|wake forest": [35.98, -78.51], "US|waxhaw": [34.92, -80.74], "US|weddington": [35.02, -80.76], "US|wendell": [35.78, -78.37], "US|west raleigh": [35.79, -78.66], "US|whiteville": [34.34, -78.7], "US|williamston": [35.85, -77.06], "US|wilson": [35.72, -77.92], "US|winston salem": [36.1, -80.24], "US|winterville": [35.53, -77.4], "US|woodfin": [35.63, -82.58], "US|absecon": [39.43, -74.5], "US|atco": [39.77, -74.89], "US|atlantic city": [39.36, -74.42], "US|audubon": [39.89, -75.07], "US|barrington": [41.74, -71.31], "US|bayville": [39.91, -74.15], "US|beachwood": [41.46, -81.51], "US|bellmawr": [39.87, -75.09], "US|berlin": [44.47, -71.19], "US|brigantine": [39.41, -74.36], "US|browns mills": [39.97, -74.58], "US|cape may court house": [39.08, -74.82], "US|carneys point": [39.71, -75.47], "US|cherry hill": [39.93, -75.03], "US|cherry hill mall": [39.94, -75.01], "US|cinnaminson": [40, -74.99], "US|collingswood": [39.92, -75.07], "US|crestwood village": [39.95, -74.36], "US|echelon": [39.85, -75], "US|forked river": [39.84, -74.19], "US|glassboro": [39.7, -75.11], "US|gloucester city": [39.89, -75.12], "US|greentree": [39.9, -74.96], "US|haddon heights": [39.88, -75.06], "US|haddonfield": [39.89, -75.04], "US|hammonton": [39.64, -74.8], "US|kingston estates": [39.92, -74.99], "US|lindenwold": [39.82, -75], "US|linwood": [39.34, -74.58], "US|maple shade": [39.95, -74.99], "US|margate city": [39.33, -74.5], "US|millville": [39.4, -75.04], "US|mount laurel": [39.93, -74.89], "US|mystic island": [39.54, -74.38], "US|northfield": [44.46, -93.16], "US|ocean acres": [39.74, -74.28], "US|paulsboro": [39.83, -75.24], "US|pennsauken": [39.96, -75.06], "US|pennsville": [39.65, -75.52], "US|pine hill": [39.78, -74.99], "US|pitman": [39.73, -75.13], "US|pleasantville": [39.39, -74.52], "US|pomona": [34.06, -117.75], "US|ramblewood": [39.93, -74.94], "US|runnemede": [39.85, -75.07], "US|sicklerville": [39.72, -74.97], "US|somerdale": [39.84, -75.02], "US|somers point": [39.32, -74.59], "US|south vineland": [39.45, -75.03], "US|stratford": [41.18, -73.13], "US|toms river": [39.95, -74.2], "US|ventnor city": [39.34, -74.48], "US|vincentown": [39.93, -74.75], "US|vineland": [39.49, -75.03], "US|williamstown": [39.69, -75], "US|woodbury": [44.92, -92.96], "US|beavercreek": [39.71, -84.06], "US|beckett ridge": [39.35, -84.44], "US|bellbrook": [39.64, -84.07], "US|belpre": [39.27, -81.57], "US|bexley": [39.97, -82.94], "US|blacklick estates": [39.91, -82.86], "US|blue ash": [39.23, -84.38], "US|bridgetown": [39.15, -84.64], "US|brookville": [39.84, -84.41], "US|canal winchester": [39.84, -82.8], "US|carlisle": [40.2, -77.19], "US|cheviot": [39.16, -84.61], "US|cincinnati": [39.13, -84.51], "US|circleville": [39.6, -82.95], "US|covedale": [39.12, -84.61], "US|deer park": [29.71, -95.12], "US|dent": [39.19, -84.65], "US|dry run": [39.1, -84.33], "US|eaton": [39.74, -84.64], "US|fairborn": [39.82, -84.02], "US|finneytown": [39.2, -84.52], "US|geneva": [41.89, -88.31], "US|goshen": [41.58, -85.83], "US|grandview heights": [39.98, -83.04], "US|groesbeck": [39.22, -84.59], "US|grove city": [39.88, -83.09], "US|groveport": [39.88, -82.88], "US|huber heights": [39.84, -84.12], "US|ironton": [38.54, -82.68], "US|kenwood": [41.81, -87.6], "US|lancaster": [34.7, -118.14], "US|landen": [39.31, -84.28], "US|lincoln village": [39.95, -83.13], "US|logan": [41.74, -111.83], "US|loveland": [40.4, -105.07], "US|mack": [39.16, -84.65], "US|madeira": [39.19, -84.36], "US|mason": [39.36, -84.31], "US|miamisburg": [39.64, -84.29], "US|monfort heights": [39.19, -84.6], "US|moraine": [39.71, -84.22], "US|mount healthy": [39.23, -84.55], "US|nelsonville": [39.46, -82.23], "US|new burlington": [39.26, -84.56], "US|new carlisle": [39.94, -84.03], "US|north college hill": [39.22, -84.55], "US|northbrook": [42.13, -87.83], "US|northgate": [39.25, -84.59], "US|northridge": [34.23, -118.54], "US|norwood": [42.19, -71.2], "US|oakwood": [40.56, -74.12], "US|pataskala": [40, -82.67], "US|pickerington": [39.88, -82.75], "US|portsmouth": [36.84, -76.3], "US|reading": [40.34, -75.93], "US|reynoldsburg": [39.95, -82.81], "US|sharonville": [39.27, -84.41], "US|springboro": [39.55, -84.23], "US|summerside": [39.1, -84.29], "US|the village of indian hill": [39.18, -84.34], "US|tipp city": [39.96, -84.17], "US|trenton": [40.22, -74.74], "US|trotwood": [39.8, -84.31], "US|upper arlington": [39.99, -83.06], "US|washington court house": [39.54, -83.44], "US|wellston": [39.12, -82.53], "US|west carrollton city": [39.67, -84.25], "US|wheelersburg": [38.73, -82.86], "US|whitehall": [39.97, -82.89], "US|withamsville": [39.06, -84.29], "US|wyoming": [42.91, -85.71], "US|xenia": [39.68, -83.93], "US|zanesville": [39.94, -82.01], "US|ada": [34.77, -96.68], "US|altus": [34.64, -99.33], "US|alva": [36.8, -98.67], "US|anadarko": [35.07, -98.24], "US|ardmore": [34.17, -97.14], "US|bartlesville": [36.75, -95.98], "US|bethany": [45.56, -122.87], "US|bixby": [35.94, -95.88], "US|blackwell": [36.8, -97.28], "US|blanchard": [35.14, -97.66], "US|broken arrow": [36.05, -95.79], "US|catoosa": [36.19, -95.75], "US|chickasha": [35.05, -97.94], "US|choctaw": [35.5, -97.27], "US|claremore": [36.31, -95.62], "US|coweta": [35.95, -95.65], "US|cushing": [35.99, -96.77], "US|del city": [35.44, -97.44], "US|duncan": [34.5, -97.96], "US|durant": [33.99, -96.37], "US|edmond": [35.65, -97.48], "US|el reno": [35.53, -97.96], "US|elk city": [35.41, -99.4], "US|enid": [36.4, -97.88], "US|glenpool": [35.96, -96.01], "US|grove": [36.59, -94.77], "US|guthrie": [35.88, -97.43], "US|harrah": [35.49, -97.16], "US|henryetta": [35.44, -95.98], "US|holdenville": [35.08, -96.4], "US|hugo": [45.16, -92.99], "US|idabel": [33.9, -94.83], "US|jenks": [36.02, -95.97], "US|lawton": [34.61, -98.39], "US|lone grove": [34.18, -97.26], "US|mcalester": [34.93, -95.77], "US|midwest city": [35.45, -97.4], "US|moore": [35.34, -97.49], "US|muskogee": [35.75, -95.37], "US|mustang": [35.38, -97.72], "US|newcastle": [47.54, -122.16], "US|noble": [35.14, -97.39], "US|norman": [35.22, -97.44], "US|oklahoma city": [35.47, -97.52], "US|okmulgee": [35.62, -95.96], "US|owasso": [36.27, -95.85], "US|pauls valley": [34.74, -97.22], "US|piedmont": [37.82, -122.23], "US|ponca city": [36.71, -97.09], "US|poteau": [35.05, -94.62], "US|pryor": [36.31, -95.32], "US|purcell": [35.01, -97.36], "US|sallisaw": [35.46, -94.79], "US|sand springs": [36.14, -96.11], "US|sapulpa": [36, -96.11], "US|skiatook": [36.37, -96], "US|stillwater": [36.12, -97.06], "US|tahlequah": [35.92, -94.97], "US|tecumseh": [42, -83.94], "US|the village": [35.56, -97.55], "US|tulsa": [36.15, -95.99], "US|tuttle": [35.29, -97.81], "US|vinita": [36.64, -95.15], "US|wagoner": [35.96, -95.37], "US|warr acres": [35.52, -97.62], "US|weatherford": [32.76, -97.8], "US|woodward": [36.43, -99.39], "US|yukon": [35.51, -97.76], "US|broomall": [39.98, -75.36], "US|chambersburg": [39.94, -77.66], "US|clifton heights": [39.93, -75.3], "US|coatesville": [39.98, -75.82], "US|collingdale": [39.91, -75.28], "US|darby": [39.92, -75.26], "US|drexel hill": [39.95, -75.29], "US|east york": [39.97, -76.69], "US|folsom": [38.68, -121.18], "US|folcroft": [39.89, -75.28], "US|gettysburg": [39.83, -77.23], "US|glenolden": [39.9, -75.29], "US|kennett square": [39.85, -75.71], "US|media": [39.92, -75.39], "US|millersville": [40, -76.35], "US|penn wynne": [39.99, -75.28], "US|pennsport": [39.93, -75.15], "US|prospect park": [39.89, -75.31], "US|red lion": [39.9, -76.61], "US|ridley park": [39.88, -75.32], "US|sharon hill": [39.91, -75.27], "US|swarthmore": [39.9, -75.35], "US|uniontown": [39.9, -79.72], "US|weigelstown": [39.98, -76.82], "US|west chester": [39.96, -75.61], "US|wharton": [39.93, -75.16], "US|whitman": [39.92, -75.16], "US|willow street": [39.98, -76.28], "US|woodlyn": [39.87, -75.34], "US|york": [39.96, -76.73], "US|yeadon": [39.94, -75.26], "US|aiken": [33.56, -81.72], "US|anderson": [40.11, -85.68], "US|batesburg leesville": [33.91, -81.54], "US|beaufort": [32.43, -80.67], "US|belvedere": [33.53, -81.94], "US|bennettsville": [34.62, -79.68], "US|bluffton": [32.24, -80.86], "US|boiling springs": [35.05, -81.98], "US|burton": [43, -83.62], "US|cayce": [33.97, -81.07], "US|cheraw": [34.7, -79.88], "US|clemson": [34.68, -82.84], "US|clover": [35.11, -81.23], "US|darlington": [34.3, -79.88], "US|dentsville": [34.06, -80.96], "US|dillon": [34.42, -79.37], "US|easley": [34.83, -82.6], "US|five forks": [34.8, -82.23], "US|forest acres": [34.02, -80.99], "US|fort mill": [35.01, -80.95], "US|fountain inn": [34.69, -82.2], "US|gaffney": [35.07, -81.65], "US|gantt": [34.8, -82.42], "US|goose creek": [32.98, -80.03], "US|greer": [34.94, -82.23], "US|hanahan": [32.92, -80.02], "US|hardeeville": [32.29, -81.08], "US|hartsville": [34.37, -80.07], "US|hilton head island": [32.19, -80.74], "US|hilton head": [32.22, -80.75], "US|homeland park": [34.47, -82.67], "US|irmo": [34.09, -81.18], "US|ladson": [32.99, -80.11], "US|lake wylie": [35.11, -81.04], "US|laurel bay": [32.45, -80.78], "US|laurens": [34.5, -82.01], "US|little river": [33.87, -78.61], "US|mauldin": [34.78, -82.31], "US|moncks corner": [33.2, -80.01], "US|mount pleasant": [32.79, -79.86], "US|murrells inlet": [33.55, -79.04], "US|myrtle beach": [33.69, -78.89], "US|north augusta": [33.5, -81.97], "US|north charleston": [32.85, -79.97], "US|north myrtle beach": [33.82, -78.68], "US|orangeburg": [33.49, -80.86], "US|parker": [39.52, -104.76], "US|port royal": [32.38, -80.69], "US|powdersville": [34.79, -82.49], "US|red bank": [40.35, -74.06], "US|red hill": [34, -79.26], "US|rock hill": [34.92, -81.03], "US|saint andrews": [34.05, -81.13], "US|sangaree": [33.04, -80.13], "US|sans souci": [34.88, -82.42], "US|seneca": [34.69, -82.95], "US|seven oaks": [34.05, -81.15], "US|simpsonville": [34.74, -82.25], "US|socastee": [33.68, -79], "US|spartanburg": [34.95, -81.93], "US|summerville": [33.02, -80.18], "US|sumter": [33.92, -80.34], "US|taylors": [34.92, -82.3], "US|tega cay": [35.02, -81.03], "US|valley falls": [41.91, -71.39], "US|wade hampton": [34.9, -82.33], "US|walterboro": [32.91, -80.67], "US|welcome": [34.83, -82.44], "US|west columbia": [33.99, -81.07], "US|woodfield": [34.06, -80.93], "US|alcoa": [35.79, -83.97], "US|arlington": [32.74, -97.11], "US|atoka": [35.44, -89.78], "US|bartlett": [35.2, -89.87], "US|brentwood estates": [36.03, -86.78], "US|bristol": [41.67, -72.95], "US|chattanooga": [35.05, -85.31], "US|christiana": [35.71, -86.4], "US|church hill": [36.52, -82.71], "US|collegedale": [35.05, -85.05], "US|collierville": [35.04, -89.66], "US|colonial heights": [37.27, -77.41], "US|cookeville": [36.16, -85.5], "US|crossville": [35.95, -85.03], "US|dickson": [36.08, -87.39], "US|dunlap": [41.64, -85.92], "US|dyersburg": [36.03, -89.39], "US|eagleton village": [35.8, -83.93], "US|east brainerd": [35, -85.15], "US|east chattanooga": [35.07, -85.25], "US|east ridge": [35.01, -85.25], "US|elizabethton": [36.35, -82.21], "US|erwin": [36.15, -82.42], "US|fairfield glade": [36, -84.89], "US|farragut": [35.88, -84.15], "US|forest hills": [40.72, -73.85], "US|gallatin": [36.39, -86.45], "US|goodlettsville": [36.32, -86.71], "US|green hill": [36.22, -86.55], "US|greeneville": [36.16, -82.83], "US|harriman": [35.93, -84.55], "US|humboldt": [35.82, -88.92], "US|johnson city": [36.31, -82.35], "US|jonesborough": [36.29, -82.47], "US|kingsport": [36.55, -82.56], "US|kingston": [41.93, -74], "US|knoxville": [35.96, -83.92], "US|la vergne": [36.02, -86.58], "US|lafollette": [36.38, -84.12], "US|lenoir city": [35.8, -84.26], "US|lewisburg": [35.45, -86.79], "US|loudon": [35.73, -84.33], "US|lynchburg": [37.41, -79.14], "US|martin": [36.34, -88.85], "US|mckenzie": [36.13, -88.52], "US|mcminnville": [45.21, -123.2], "US|middle valley": [35.2, -85.18], "US|milan": [35.92, -88.76], "US|millington": [35.34, -89.9], "US|morristown": [36.21, -83.29], "US|mount juliet": [36.2, -86.52], "US|munford": [35.45, -89.82], "US|murfreesboro": [35.85, -86.39], "US|new south memphis": [35.09, -90.06], "US|nolensville": [35.95, -86.67], "US|oakland": [37.8, -122.27], "US|pigeon forge": [35.79, -83.55], "US|portland": [45.52, -122.68], "US|pulaski": [37.05, -80.78], "US|rockwood": [35.87, -84.68], "US|sevierville": [35.87, -83.56], "US|signal mountain": [35.12, -85.34], "US|soddy daisy": [35.24, -85.19], "US|south cleveland": [35.14, -84.87], "US|sparta": [41.03, -74.64], "US|tullahoma": [35.36, -86.21], "US|white house": [36.47, -86.65], "US|addison": [41.93, -87.99], "US|alamo heights": [29.48, -98.47], "US|alamo": [26.18, -98.12], "US|aldine": [29.93, -95.38], "US|alice": [27.75, -98.07], "US|alief": [29.71, -95.6], "US|allen": [33.1, -96.67], "US|alton north historical": [26.3, -98.3], "US|alvin": [29.42, -95.24], "US|anderson mill": [30.45, -97.81], "US|angleton": [29.17, -95.43], "US|anna": [33.35, -96.55], "US|aransas pass": [27.91, -97.15], "US|atascocita": [30, -95.18], "US|austin": [30.27, -97.74], "US|azle": [32.9, -97.55], "US|bacliff": [29.51, -94.99], "US|balch springs": [32.73, -96.62], "US|baytown": [29.74, -94.98], "US|beaumont": [30.09, -94.1], "US|bee cave": [30.31, -97.95], "US|beeville": [28.4, -97.75], "US|bellaire": [29.71, -95.46], "US|bellmead": [31.59, -97.11], "US|benbrook": [32.67, -97.46], "US|boerne": [29.79, -98.73], "US|bonham": [33.58, -96.18], "US|brady": [31.14, -99.34], "US|breckenridge": [32.76, -98.9], "US|brenham": [30.17, -96.4], "US|briar": [33, -97.54], "US|bridgeport": [41.18, -73.19], "US|brookshire": [29.79, -95.95], "US|brownwood": [31.71, -98.99], "US|brushy creek": [30.51, -97.74], "US|bryan": [30.67, -96.37], "US|burkburnett": [34.1, -98.57], "US|burleson": [32.54, -97.32], "US|burnet": [30.76, -98.23], "US|cameron park": [38.67, -120.99], "US|cameron park colonia": [25.97, -97.48], "US|camp swift": [30.19, -97.29], "US|canyon lake": [29.88, -98.26], "US|carrizo springs": [28.52, -99.86], "US|cedar hill": [32.59, -96.96], "US|cedar park": [30.51, -97.82], "US|celina": [40.55, -84.57], "US|center": [31.51, -96.42], "US|channelview": [29.78, -95.11], "US|cibolo": [29.56, -98.23], "US|cinco ranch": [29.74, -95.76], "US|cleburne": [32.35, -97.39], "US|cloverleaf": [29.78, -95.17], "US|clute": [29.02, -95.4], "US|college station": [30.63, -96.33], "US|colleyville": [32.88, -97.16], "US|conroe": [30.31, -95.46], "US|converse": [29.52, -98.32], "US|coppell": [32.95, -97.02], "US|copperas cove": [31.12, -97.9], "US|corpus christi": [27.8, -97.4], "US|corsicana": [32.1, -96.47], "US|crockett": [31.32, -95.46], "US|crystal city": [28.68, -99.83], "US|cuero": [29.09, -97.29], "US|cypress": [33.82, -118.04], "US|desoto": [32.59, -96.86], "US|denison": [33.76, -96.54], "US|denton": [33.21, -97.13], "US|diboll": [31.19, -94.78], "US|dickinson": [46.88, -102.79], "US|doffing": [26.27, -98.39], "US|donna": [26.17, -98.05], "US|duncanville": [32.65, -96.91], "US|eagle mountain": [40.31, -112.01], "US|edinburg": [26.3, -98.16], "US|el campo": [29.2, -96.27], "US|elgin": [42.04, -88.28], "US|elsa": [26.29, -97.99], "US|ennis": [32.33, -96.63], "US|euless": [32.84, -97.08], "US|everman": [32.63, -97.29], "US|fair oaks ranch": [29.75, -98.64], "US|farmers branch": [32.93, -96.9], "US|fate": [32.94, -96.38], "US|floresville": [29.13, -98.16], "US|flower mound": [33.01, -97.1], "US|forest hill": [32.67, -97.27], "US|forney": [32.75, -96.47], "US|fort worth": [32.73, -97.32], "US|fredericksburg": [38.3, -77.46], "US|freeport": [40.66, -73.58], "US|fresno": [36.75, -119.77], "US|friendswood": [29.53, -95.2], "US|frisco": [33.15, -96.82], "US|fulshear": [29.69, -95.9], "US|galena park": [29.73, -95.23], "US|galveston": [29.3, -94.8], "US|garland": [32.91, -96.64], "US|gatesville": [31.44, -97.74], "US|giddings": [30.18, -96.94], "US|gilmer": [32.73, -94.94], "US|gladewater": [32.54, -94.94], "US|glenn heights": [32.55, -96.86], "US|granbury": [32.44, -97.79], "US|grand prairie": [32.75, -97], "US|granite shoals": [30.59, -98.38], "US|grapevine": [32.93, -97.08], "US|greatwood": [29.55, -95.68], "US|groves": [29.95, -93.92], "US|gun barrel city": [32.33, -96.15], "US|haltom city": [32.8, -97.27], "US|harker heights": [31.08, -97.66], "US|harlingen": [26.19, -97.7], "US|heath": [40.02, -82.44], "US|helotes": [29.58, -98.69], "US|hempstead": [40.71, -73.62], "US|hewitt": [31.46, -97.2], "US|hidalgo": [26.1, -98.26], "US|highland park": [42.18, -87.8], "US|highland village": [33.09, -97.05], "US|highlands": [29.82, -95.06], "US|hitchcock": [29.35, -95.02], "US|hondo": [29.35, -99.14], "US|hornsby bend": [30.25, -97.58], "US|houston": [29.76, -95.36], "US|humble": [30, -95.26], "US|hurst": [32.82, -97.17], "US|hutchins": [32.65, -96.71], "US|hutto": [30.54, -97.55], "US|ingleside": [27.88, -97.21], "US|iowa park": [33.95, -98.67], "US|irving": [32.81, -96.95], "US|jacinto city": [29.77, -95.23], "US|jersey village": [29.89, -95.56], "US|jollyville": [30.44, -97.78], "US|joshua": [32.46, -97.39], "US|kaufman": [32.59, -96.31], "US|katy": [29.79, -95.82], "US|keene": [42.93, -72.28], "US|keller": [32.93, -97.25], "US|kennedale": [32.65, -97.23], "US|kerrville": [30.05, -99.14], "US|kilgore": [32.39, -94.88], "US|killeen": [31.12, -97.73], "US|kingsville": [27.52, -97.86], "US|kirby": [29.46, -98.39], "US|kyle": [29.99, -97.88], "US|la feria": [26.16, -97.82], "US|la homa": [26.25, -98.36], "US|la marque": [29.37, -94.97], "US|la porte": [29.67, -95.02], "US|lacy lakeview": [31.63, -97.1], "US|lago vista": [30.46, -97.99], "US|lake dallas": [33.12, -97.03], "US|lake jackson": [29.03, -95.43], "US|lakehills": [29.6, -98.94], "US|lakeway": [30.36, -97.98], "US|lampasas": [31.06, -98.18], "US|laredo": [27.51, -99.51], "US|league city": [29.51, -95.09], "US|leander": [30.58, -97.85], "US|leon valley": [29.5, -98.62], "US|lindale": [32.52, -95.41], "US|little elm": [33.16, -96.94], "US|livingston": [40.8, -74.31], "US|longview": [32.5, -94.74], "US|los fresnos": [26.07, -97.48], "US|lucas": [33.08, -96.58], "US|lufkin": [31.34, -94.73], "US|manor": [30.34, -97.56], "US|mansfield": [32.56, -97.14], "US|manvel": [29.46, -95.36], "US|marble falls": [30.58, -98.28], "US|marlin": [31.31, -96.9], "US|mathis": [28.09, -97.83], "US|mcallen": [26.2, -98.23], "US|mckinney": [33.2, -96.62], "US|melissa": [33.29, -96.57], "US|mercedes": [26.15, -97.91], "US|mesquite": [32.77, -96.6], "US|mexia": [31.68, -96.48], "US|midlothian": [32.48, -96.99], "US|mila doce": [26.23, -97.96], "US|mineral wells": [32.81, -98.11], "US|mission bend": [29.69, -95.66], "US|missouri city": [29.62, -95.54], "US|mont belvieu": [29.85, -94.89], "US|murillo colonia": [26.26, -98.11], "US|nacogdoches": [31.6, -94.66], "US|navasota": [30.39, -96.09], "US|nederland": [29.97, -93.99], "US|new braunfels": [29.7, -98.12], "US|new territory": [29.59, -95.68], "US|north richland hills": [32.83, -97.23], "US|nurillo": [26.27, -98.12], "US|orange": [33.79, -117.85], "US|palestine": [31.76, -95.63], "US|palmview": [26.23, -98.37], "US|palmview south": [26.22, -98.38], "US|pearland": [29.56, -95.29], "US|pearsall": [28.89, -99.1], "US|pecan grove": [29.63, -95.73], "US|pecan plantation": [32.36, -97.68], "US|perezville": [26.22, -98.4], "US|pflugerville": [30.44, -97.62], "US|pharr": [26.19, -98.18], "US|plano": [33.02, -96.7], "US|pleasanton": [37.66, -121.87], "US|port arthur": [29.89, -93.94], "US|port isabel": [26.07, -97.21], "US|port lavaca": [28.62, -96.63], "US|port neches": [29.99, -93.96], "US|prairie view": [30.09, -95.99], "US|progreso": [26.09, -97.96], "US|prosper": [33.24, -96.8], "US|raymondville": [26.48, -97.78], "US|red oak": [32.52, -96.8], "US|rendon": [32.58, -97.24], "US|richardson": [32.95, -96.73], "US|richland hills": [32.82, -97.23], "US|rio grande city": [26.38, -98.82], "US|river oaks": [32.78, -97.39], "US|robstown": [27.79, -97.67], "US|rockdale": [30.66, -97], "US|rockwall": [32.93, -96.46], "US|rockport": [28.02, -97.06], "US|roma los saenz": [26.41, -99.02], "US|rosenberg": [29.56, -95.81], "US|round rock": [30.51, -97.68], "US|rowlett": [32.9, -96.56], "US|royse city": [32.98, -96.33], "US|rusk": [31.8, -95.15], "US|sachse": [32.98, -96.6], "US|saginaw": [43.42, -83.95], "US|san antonio": [29.42, -98.49], "US|san benito": [26.13, -97.63], "US|san juan": [26.19, -98.16], "US|san marcos": [33.14, -117.17], "US|sanger": [36.71, -119.56], "US|santa fe": [35.69, -105.94], "US|schertz": [29.55, -98.27], "US|seagoville": [32.64, -96.54], "US|sealy": [29.78, -96.16], "US|seguin": [29.57, -97.96], "US|shady hollow": [30.16, -97.86], "US|sherman": [33.64, -96.61], "US|sienna plantation": [29.49, -95.51], "US|silsbee": [30.35, -94.18], "US|sinton": [28.04, -97.51], "US|south houston": [29.66, -95.24], "US|southlake": [32.94, -97.13], "US|spring": [30.08, -95.42], "US|stafford": [29.62, -95.56], "US|stephenville": [32.22, -98.2], "US|sugar land": [29.62, -95.63], "US|sulphur springs": [33.14, -95.6], "US|sunnyvale": [37.37, -122.04], "US|taylor": [42.24, -83.27], "US|temple": [31.1, -97.34], "US|terrell": [32.74, -96.28], "US|terrell hills": [29.47, -98.45], "US|texas city": [29.38, -94.9], "US|the colony": [33.09, -96.89], "US|the woodlands": [30.16, -95.49], "US|timberwood park": [29.71, -98.48], "US|tomball": [30.1, -95.62], "US|trophy club": [33, -97.18], "US|tyler": [32.35, -95.3], "US|universal city": [34.14, -118.35], "US|uvalde": [29.21, -99.79], "US|vernon": [34.16, -99.27], "US|victoria": [28.81, -97], "US|vidor": [30.13, -94.02], "US|waco": [31.55, -97.15], "US|wake village": [33.43, -94.11], "US|watauga": [32.86, -97.25], "US|waxahachie": [32.39, -96.85], "US|webster": [42.05, -71.88], "US|wells branch": [30.45, -97.68], "US|weslaco": [26.16, -97.99], "US|west livingston": [30.7, -95], "US|west university place": [29.72, -95.43], "US|white settlement": [32.76, -97.46], "US|whitehouse": [32.23, -95.23], "US|wichita falls": [33.91, -98.49], "US|willis": [30.42, -95.48], "US|windcrest": [29.52, -98.38], "US|woodway": [31.51, -97.21], "US|wylie": [33.02, -96.54], "US|yoakum": [29.29, -97.15], "US|zapata": [26.91, -99.27], "US|abingdon": [36.71, -81.98], "US|annandale": [38.83, -77.2], "US|aquia harbour": [38.46, -77.39], "US|ashburn": [39.04, -77.49], "US|baileys crossroads": [38.85, -77.13], "US|belle haven": [38.79, -77.06], "US|bellwood": [41.88, -87.88], "US|bensley": [37.45, -77.44], "US|big stone gap": [36.88, -82.75], "US|blacksburg": [37.23, -80.41], "US|bluefield": [37.27, -81.22], "US|bon air": [37.52, -77.56], "US|brambleton": [38.98, -77.54], "US|brandermill": [37.43, -77.65], "US|bridgewater": [40.6, -74.65], "US|broadlands": [39.02, -77.52], "US|buckhall": [38.73, -77.43], "US|buena vista": [43.42, -83.9], "US|bull run": [38.78, -77.52], "US|burke": [38.79, -77.27], "US|cave spring": [37.23, -80.01], "US|chamberlayne": [37.63, -77.43], "US|chantilly": [38.89, -77.43], "US|charlottesville": [38.03, -78.48], "US|chesapeake": [36.82, -76.27], "US|christiansburg": [37.13, -80.41], "US|countryside": [39.04, -77.41], "US|crozet": [38.07, -78.7], "US|culpeper": [38.47, -78], "US|dale city": [38.64, -77.31], "US|dranesville": [39, -77.35], "US|dumfries": [38.57, -77.33], "US|dumbarton": [37.6, -77.49], "US|dunn loring": [38.89, -77.22], "US|east hampton": [37.04, -76.33], "US|east highland park": [37.58, -77.41], "US|ettrick": [37.24, -77.43], "US|fairfax": [38.85, -77.31], "US|fairfax station": [38.8, -77.33], "US|falls church": [38.88, -77.17], "US|farmville": [37.3, -78.39], "US|fishersville": [38.1, -78.97], "US|floris": [38.94, -77.41], "US|fort lee": [40.85, -73.97], "US|franconia": [38.78, -77.15], "US|front royal": [38.92, -78.19], "US|galax": [36.66, -80.92], "US|glen allen": [37.67, -77.51], "US|gloucester point": [37.25, -76.5], "US|great falls": [47.5, -111.3], "US|greenbriar": [38.87, -77.4], "US|groveton": [38.77, -77.08], "US|harrisonburg": [38.45, -78.87], "US|herndon": [38.97, -77.39], "US|highland springs": [37.55, -77.33], "US|hollins": [37.34, -79.94], "US|hollymead": [38.12, -78.44], "US|hopewell": [37.3, -77.29], "US|huntington": [38.42, -82.45], "US|hybla valley": [38.75, -77.08], "US|idylwood": [38.9, -77.21], "US|independent hill": [38.64, -77.44], "US|lake barcroft": [38.85, -77.16], "US|lake monticello": [37.92, -78.33], "US|lake ridge": [38.69, -77.3], "US|lincolnia": [38.82, -77.14], "US|linton hall": [38.76, -77.57], "US|lorton": [38.7, -77.23], "US|lowes island": [39.06, -77.35], "US|madison heights": [42.49, -83.11], "US|manassas": [38.75, -77.48], "US|manassas park": [38.78, -77.47], "US|mantua": [38.85, -77.26], "US|mclean": [38.93, -77.18], "US|mechanicsville": [37.61, -77.37], "US|merrifield": [38.87, -77.23], "US|montclair": [40.83, -74.21], "US|montrose": [38.48, -107.88], "US|new baltimore": [42.68, -82.74], "US|newington": [41.7, -72.72], "US|newport news": [37.08, -76.47], "US|norfolk": [36.85, -76.29], "US|north springfield": [38.8, -77.2], "US|oakton": [38.88, -77.3], "US|petersburg": [37.23, -77.4], "US|pimmit hills": [38.91, -77.2], "US|poquoson": [37.12, -76.35], "US|portsmouth heights": [36.82, -76.37], "US|potomac mills": [38.65, -77.29], "US|purcellville": [39.14, -77.71], "US|radford": [37.13, -80.58], "US|reston": [38.97, -77.34], "US|richlands": [37.09, -81.79], "US|rose hill": [38.79, -77.11], "US|rosslyn": [38.9, -77.07], "US|sandston": [37.52, -77.32], "US|seven corners": [38.87, -77.16], "US|short pump": [37.65, -77.61], "US|south boston": [42.33, -71.05], "US|south riding": [38.92, -77.5], "US|south suffolk": [36.72, -76.59], "US|sterling": [39.01, -77.43], "US|strasburg": [38.99, -78.36], "US|stuarts draft": [38.03, -79.03], "US|sudley": [38.79, -77.5], "US|suffolk": [36.73, -76.58], "US|sugarland run": [39.04, -77.38], "US|timberlake": [37.32, -79.26], "US|triangle": [38.55, -77.34], "US|tuckahoe": [37.59, -77.56], "US|tysons corner": [38.92, -77.23], "US|vienna": [38.9, -77.27], "US|vinton": [37.28, -79.9], "US|virginia beach": [36.85, -75.98], "US|west lynchburg": [37.4, -79.18], "US|west springfield": [42.11, -72.62], "US|wolf trap": [38.94, -77.29], "US|wyndham": [37.7, -77.61], "US|wytheville": [36.95, -81.08], "US|yorkshire": [38.79, -77.45], "US|beckley": [37.78, -81.19], "US|buckhannon": [38.99, -80.23], "US|charles town": [39.29, -77.86], "US|cheat lake": [39.67, -79.85], "US|cross lanes": [38.42, -81.79], "US|dunbar": [38.36, -81.74], "US|elkins": [38.93, -79.85], "US|fairmont": [39.49, -80.14], "US|grafton": [42.21, -71.69], "US|hurricane": [37.18, -113.29], "US|keyser": [39.44, -78.97], "US|martinsburg": [39.46, -77.96], "US|morgantown": [39.63, -79.96], "US|moundsville": [39.92, -80.74], "US|new martinsville": [39.64, -80.86], "US|nitro": [38.41, -81.84], "US|oak hill": [38.93, -77.4], "US|parkersburg": [39.27, -81.56], "US|saint albans": [38.39, -81.84], "US|south charleston": [38.37, -81.7], "US|teays valley": [38.45, -81.93], "US|sherwood": [34.82, -92.22], "US|bay city": [43.59, -83.89], "US|alabaster": [33.24, -86.82], "US|albertville": [34.27, -86.21], "US|alexander city": [32.94, -85.95], "US|andalusia": [31.31, -86.48], "US|anniston": [33.66, -85.83], "US|arab": [34.32, -86.5], "US|atmore": [31.02, -87.49], "US|attalla": [34.02, -86.09], "US|cos cob": [41.03, -73.6], "US|glendale heights": [41.91, -88.06], "US|cromwell": [41.6, -72.65], "US|east falmouth": [41.58, -70.56], "US|north andover": [42.7, -71.14], "US|revere": [42.41, -71.01], "US|danbury": [41.39, -73.45], "US|darien": [41.75, -87.97], "US|rockland": [42.13, -70.92], "US|inkster": [42.29, -83.31], "US|yardville": [40.18, -74.66], "US|watervliet": [42.73, -73.7], "US|cleveland heights": [41.52, -81.56], "US|east haddam": [41.45, -72.46], "US|east hartford": [41.78, -72.61], "US|east haven": [41.28, -72.87], "US|carnegie": [40.41, -80.08], "US|east norwalk": [41.11, -73.4], "US|ellington": [41.9, -72.47], "US|enfield": [41.98, -72.59], "US|glastonbury": [41.71, -72.61], "US|glastonbury center": [41.7, -72.6], "US|greenwich": [41.03, -73.63], "US|groton": [41.35, -72.08], "US|guilford": [41.29, -72.68], "US|hamden": [41.4, -72.9], "US|hartford": [41.76, -72.69], "US|kensington": [40.65, -73.97], "US|killingly center": [41.84, -71.87], "US|ledyard": [41.44, -72.01], "US|mansfield city": [41.77, -72.23], "US|meriden": [41.54, -72.81], "US|middlebury": [41.53, -73.13], "US|montville center": [41.48, -72.15], "US|naugatuck": [41.49, -73.05], "US|new britain": [41.66, -72.78], "US|new canaan": [41.15, -73.49], "US|new fairfield": [41.47, -73.49], "US|new haven": [41.31, -72.93], "US|new london": [41.36, -72.1], "US|new milford": [40.94, -74.02], "US|north branford": [41.33, -72.77], "US|north haven": [41.39, -72.86], "US|north stamford": [41.14, -73.54], "US|norwalk": [33.9, -118.08], "US|norwich": [41.52, -72.08], "US|old greenwich": [41.02, -73.56], "US|old saybrook": [41.29, -72.38], "US|pawcatuck": [41.38, -71.83], "US|plainville": [41.67, -72.86], "US|plymouth": [45.01, -93.46], "US|prospect": [41.5, -72.98], "US|preston city": [41.53, -71.97], "US|putnam": [41.92, -71.91], "US|ridgefield": [40.83, -74.01], "US|shelton": [41.32, -73.09], "US|sherwood manor": [42.01, -72.56], "US|south windsor": [41.82, -72.62], "US|southbury": [41.48, -73.21], "US|southwood acres": [41.96, -72.57], "US|stamford": [41.05, -73.54], "US|storrs": [41.81, -72.25], "US|terryville": [40.91, -73.07], "US|thompson": [41.96, -71.86], "US|thompsonville": [42, -72.6], "US|tolland": [41.87, -72.37], "US|torrington": [41.8, -73.12], "US|trumbull": [41.24, -73.2], "US|wallingford": [41.46, -72.82], "US|waterbury": [41.56, -73.05], "US|west hartford": [41.76, -72.74], "US|west haven": [41.27, -72.95], "US|west torrington": [41.82, -73.14], "US|westport": [41.14, -73.36], "US|wethersfield": [41.71, -72.65], "US|willimantic": [41.71, -72.21], "US|wilton": [41.2, -73.44], "US|winchester center": [41.9, -73.13], "US|windham": [41.7, -72.16], "US|windsor": [41.85, -72.64], "US|windsor locks": [41.93, -72.63], "US|winsted": [41.92, -73.06], "US|wolcott": [41.6, -72.99], "US|woodbridge": [40.56, -74.28], "US|algona": [43.07, -94.23], "US|altoona": [40.52, -78.39], "US|ames": [42.03, -93.62], "US|anamosa": [42.11, -91.29], "US|ankeny": [41.73, -93.61], "US|asbury": [42.51, -90.75], "US|atlantic": [41.4, -95.01], "US|bettendorf": [41.52, -90.52], "US|carroll": [42.07, -94.87], "US|cedar falls": [42.53, -92.45], "US|cedar rapids": [42.01, -91.64], "US|charles city": [43.07, -92.67], "US|cherokee": [42.75, -95.55], "US|clarinda": [40.74, -95.04], "US|clear lake": [43.14, -93.38], "US|clive": [41.6, -93.72], "US|coralville": [41.68, -91.58], "US|council bluffs": [41.26, -95.86], "US|creston": [41.06, -94.36], "US|davenport": [41.52, -90.58], "US|de witt": [41.82, -90.54], "US|decorah": [43.3, -91.79], "US|des moines": [41.6, -93.61], "US|dubuque": [42.5, -90.66], "US|eldridge": [41.66, -90.58], "US|estherville": [43.4, -94.83], "US|fort dodge": [42.5, -94.17], "US|fort madison": [40.63, -91.32], "US|glenwood": [41.54, -87.6], "US|grimes": [41.69, -93.79], "US|grinnell": [41.74, -92.72], "US|harlan": [41.65, -95.33], "US|hiawatha": [42.04, -91.68], "US|iowa city": [41.66, -91.53], "US|iowa falls": [42.52, -93.25], "US|johnston": [41.82, -71.51], "US|keokuk": [40.4, -91.38], "US|le mars": [42.79, -96.17], "US|maquoketa": [42.07, -90.67], "US|marshalltown": [42.05, -92.91], "US|mason city": [43.15, -93.2], "US|muscatine": [41.42, -91.04], "US|north liberty": [41.75, -91.6], "US|oelwein": [42.67, -91.91], "US|oskaloosa": [41.3, -92.64], "US|ottumwa": [41.02, -92.41], "US|pella": [41.41, -92.92], "US|sheldon": [43.18, -95.86], "US|sioux center": [43.08, -96.18], "US|sioux city": [42.5, -96.4], "US|spencer": [43.14, -95.14], "US|spirit lake": [43.42, -95.1], "US|storm lake": [42.64, -95.21], "US|urbandale": [41.63, -93.71], "US|waukee": [41.61, -93.89], "US|waverly": [42.74, -84.62], "US|webster city": [42.47, -93.82], "US|west des moines": [41.58, -93.71], "US|winterset": [41.33, -94.01], "US|albany park": [41.97, -87.72], "US|algonquin": [42.17, -88.29], "US|alsip": [41.67, -87.74], "US|antioch": [38, -121.81], "US|arlington heights": [42.09, -87.98], "US|avondale": [33.44, -112.35], "US|bartonville": [40.65, -89.65], "US|batavia": [41.85, -88.31], "US|beach park": [42.42, -87.86], "US|beardstown": [40.02, -90.42], "US|belmont cragin": [41.93, -87.77], "US|belvidere": [42.26, -88.84], "US|bensenville": [41.96, -87.94], "US|berwyn": [41.85, -87.79], "US|blue island": [41.66, -87.68], "US|bolingbrook": [41.7, -88.07], "US|boulder hill": [41.71, -88.34], "US|bourbonnais": [41.15, -87.89], "US|bradley": [41.14, -87.86], "US|braidwood": [41.27, -88.21], "US|bridgeview": [41.75, -87.8], "US|brighton park": [41.82, -87.7], "US|broadview": [41.86, -87.85], "US|brookfield": [43.06, -88.11], "US|buffalo grove": [42.15, -87.96], "US|burbank": [34.18, -118.31], "US|burr ridge": [41.75, -87.92], "US|calumet city": [41.62, -87.53], "US|calumet park": [41.66, -87.66], "US|carol stream": [41.91, -88.13], "US|carpentersville": [42.12, -88.26], "US|champaign": [40.12, -88.24], "US|channahon": [41.43, -88.23], "US|chicago": [41.85, -87.65], "US|chicago heights": [41.51, -87.64], "US|chicago lawn": [41.78, -87.7], "US|chicago ridge": [41.7, -87.78], "US|cicero": [41.85, -87.75], "US|clarendon hills": [41.8, -87.95], "US|coal city": [41.29, -88.29], "US|colona": [41.48, -90.35], "US|country club hills": [41.57, -87.72], "US|crest hill": [41.55, -88.1], "US|crete": [41.44, -87.63], "US|dekalb": [41.93, -88.75], "US|deerfield": [42.17, -87.84], "US|des plaines": [42.03, -87.88], "US|dixon": [38.45, -121.82], "US|dolton": [41.64, -87.61], "US|downers grove": [41.81, -88.01], "US|east garfield park": [41.88, -87.7], "US|east moline": [41.5, -90.44], "US|east peoria": [40.67, -89.58], "US|elburn": [41.89, -88.47], "US|elk grove village": [42, -87.97], "US|elmhurst": [40.74, -73.88], "US|elmwood park": [41.92, -87.81], "US|evanston": [42.04, -87.69], "US|evergreen park": [41.72, -87.7], "US|flossmoor": [41.54, -87.68], "US|fox lake": [42.4, -88.18], "US|frankfort square": [41.52, -87.8], "US|franklin park": [41.94, -87.87], "US|gage park": [41.8, -87.7], "US|gages lake": [42.35, -87.98], "US|galesburg": [40.95, -90.37], "US|geneseo": [42.8, -77.82], "US|genoa": [42.1, -88.69], "US|gilberts": [42.1, -88.37], "US|glen ellyn": [41.88, -88.07], "US|glenview": [42.07, -87.79], "US|goodings grove": [41.63, -87.93], "US|grand boulevard": [41.81, -87.62], "US|grandwood park": [42.39, -87.99], "US|grayslake": [42.34, -88.04], "US|gurnee": [42.37, -87.9], "US|hampshire": [42.1, -88.53], "US|hanover park": [42, -88.15], "US|harvard": [42.42, -88.61], "US|harwood heights": [41.97, -87.81], "US|hawthorn woods": [42.22, -88.05], "US|hazel crest": [41.57, -87.69], "US|hickory hills": [41.73, -87.83], "US|highwood": [42.2, -87.81], "US|hillside": [40.71, -73.79], "US|hinsdale": [41.8, -87.94], "US|hoffman estates": [42.04, -88.08], "US|homer glen": [41.6, -87.94], "US|hoopeston": [40.47, -87.67], "US|huntley": [42.17, -88.43], "US|hyde park": [41.79, -87.59], "US|irving park": [41.95, -87.74], "US|island lake": [42.28, -88.19], "US|itasca": [41.98, -88.01], "US|johnsburg": [42.38, -88.24], "US|joliet": [41.53, -88.08], "US|justice": [41.74, -87.84], "US|kankakee": [41.12, -87.86], "US|kewanee": [41.25, -89.92], "US|la grange park": [41.83, -87.86], "US|la salle": [41.33, -89.09], "US|lake bluff": [42.28, -87.83], "US|lake villa": [42.42, -88.07], "US|lake zurich": [42.2, -88.09], "US|lake in the hills": [42.18, -88.33], "US|lakemoor": [42.33, -88.2], "US|lemont": [41.67, -88], "US|libertyville": [42.28, -87.95], "US|lincoln park": [41.92, -87.65], "US|lincoln square": [41.98, -87.69], "US|lincolnshire": [42.19, -87.91], "US|lincolnwood": [42, -87.73], "US|lindenhurst": [40.69, -73.37], "US|lisle": [41.8, -88.07], "US|lockport": [41.59, -88.06], "US|logan square": [41.92, -87.7], "US|lombard": [41.88, -88.01], "US|long grove": [42.18, -88], "US|loves park": [42.32, -89.06], "US|lower west side": [41.85, -87.67], "US|lynwood": [33.93, -118.21], "US|lyons": [41.81, -87.82], "US|machesney park": [42.35, -89.04], "US|macomb": [40.46, -90.67], "US|mahomet": [40.2, -88.4], "US|manteno": [41.25, -87.83], "US|marengo": [42.25, -88.61], "US|markham": [41.59, -87.69], "US|matteson": [41.5, -87.71], "US|maywood": [33.99, -118.19], "US|mchenry": [42.33, -88.27], "US|mckinley park": [41.83, -87.67], "US|mendota": [36.75, -120.38], "US|minooka": [41.46, -88.26], "US|mokena": [41.53, -87.89], "US|moline": [41.51, -90.52], "US|monee": [41.42, -87.74], "US|monmouth": [44.85, -123.23], "US|morgan park": [41.69, -87.67], "US|morris": [41.36, -88.42], "US|morton": [40.61, -89.46], "US|morton grove": [42.04, -87.78], "US|mount greenwood": [41.7, -87.71], "US|mount prospect": [42.07, -87.94], "US|mundelein": [42.26, -88], "US|naperville": [41.79, -88.15], "US|near north side": [41.9, -87.63], "US|near south side": [41.86, -87.62], "US|new city": [41.81, -87.66], "US|new lenox": [41.51, -87.97], "US|niles": [42.02, -87.8], "US|normal": [40.51, -88.99], "US|norridge": [41.96, -87.83], "US|north aurora": [41.81, -88.33], "US|north center": [41.95, -87.68], "US|north chicago": [42.33, -87.84], "US|north lawndale": [41.86, -87.72], "US|north peoria": [40.72, -89.58], "US|north riverside": [41.84, -87.82], "US|northlake": [41.92, -87.9], "US|oak brook": [41.83, -87.93], "US|oak forest": [41.6, -87.74], "US|oak lawn": [41.71, -87.76], "US|orland hills": [41.59, -87.84], "US|orland park": [41.63, -87.85], "US|oswego": [41.68, -88.35], "US|palatine": [42.11, -88.03], "US|palos heights": [41.67, -87.8], "US|palos hills": [41.7, -87.82], "US|park forest": [41.49, -87.67], "US|park ridge": [42.01, -87.84], "US|pekin": [40.57, -89.64], "US|peoria": [33.58, -112.24], "US|peoria heights": [40.75, -89.57], "US|peru": [40.75, -86.07], "US|pingree grove": [42.07, -88.41], "US|pontiac": [42.64, -83.29], "US|poplar grove": [42.37, -88.82], "US|portage park": [41.96, -87.77], "US|posen": [41.63, -87.68], "US|prospect heights": [42.1, -87.94], "US|rantoul": [40.31, -88.16], "US|richton park": [41.48, -87.7], "US|river forest": [41.9, -87.81], "US|river grove": [41.93, -87.84], "US|robbins": [41.64, -87.7], "US|rochelle": [41.92, -89.07], "US|rock falls": [41.78, -89.69], "US|rock island": [41.51, -90.58], "US|rockford": [42.27, -89.09], "US|rockton": [42.45, -89.07], "US|rogers park": [42.01, -87.67], "US|rolling meadows": [42.08, -88.01], "US|romeoville": [41.65, -88.09], "US|roscoe": [42.41, -89.01], "US|roselle": [41.98, -88.08], "US|round lake": [42.35, -88.09], "US|round lake beach": [42.37, -88.09], "US|round lake park": [42.36, -88.08], "US|sandwich": [41.65, -88.62], "US|sauk village": [41.49, -87.57], "US|savoy": [40.05, -88.25], "US|schaumburg": [42.03, -88.08], "US|schiller park": [41.96, -87.87], "US|shorewood": [41.52, -88.2], "US|silvis": [41.51, -90.42], "US|skokie": [42.03, -87.73], "US|south beloit": [42.49, -89.04], "US|south chicago": [41.74, -87.55], "US|south elgin": [41.99, -88.29], "US|south holland": [41.6, -87.61], "US|south lawndale": [41.84, -87.71], "US|south shore": [41.76, -87.58], "US|spring grove": [42.44, -88.24], "US|spring valley": [36.11, -115.24], "US|steger": [41.47, -87.64], "US|stickney": [41.82, -87.78], "US|streamwood": [42.03, -88.18], "US|streator": [41.12, -88.84], "US|sugar grove": [41.76, -88.44], "US|summit": [40.72, -74.36], "US|sycamore": [41.99, -88.69], "US|tinley park": [41.57, -87.78], "US|uptown": [41.97, -87.65], "US|vernon hills": [42.22, -87.98], "US|villa park": [41.89, -87.99], "US|warrenville": [41.82, -88.17], "US|wasco": [35.59, -119.34], "US|watseka": [40.78, -87.74], "US|wauconda": [42.26, -88.14], "US|waukegan": [42.36, -87.84], "US|west chicago": [41.88, -88.2], "US|west dundee": [42.1, -88.28], "US|west elsdon": [41.79, -87.72], "US|west englewood": [41.78, -87.67], "US|west garfield park": [41.88, -87.73], "US|west lawn": [41.77, -87.72], "US|west ridge": [42, -87.69], "US|west town": [41.89, -87.67], "US|western springs": [41.81, -87.9], "US|westmont": [33.94, -118.3], "US|wheeling": [42.14, -87.93], "US|willow springs": [41.74, -87.86], "US|willowbrook": [33.92, -118.26], "US|wilmette": [42.07, -87.72], "US|winnetka": [42.11, -87.74], "US|winthrop harbor": [42.48, -87.82], "US|wood dale": [41.96, -87.98], "US|woodridge": [41.75, -88.05], "US|worth": [41.69, -87.8], "US|yorkville": [41.64, -88.45], "US|zion": [42.45, -87.83], "US|angola": [41.63, -85], "US|cedar lake": [41.36, -87.44], "US|chesterton": [41.61, -87.06], "US|columbia city": [41.16, -85.49], "US|crawfordsville": [40.04, -86.87], "US|crown point": [41.42, -87.37], "US|dyer": [41.49, -87.52], "US|east chicago": [41.64, -87.45], "US|elkhart": [41.68, -85.98], "US|elwood": [40.85, -73.34], "US|fort wayne": [41.13, -85.13], "US|garrett": [41.35, -85.14], "US|gary": [41.59, -87.35], "US|gas city": [40.49, -85.61], "US|granger": [41.75, -86.11], "US|griffith": [41.53, -87.42], "US|hartford city": [40.45, -85.37], "US|hobart": [41.53, -87.26], "US|huntertown": [41.23, -85.17], "US|kendallville": [41.44, -85.26], "US|kokomo": [40.49, -86.13], "US|laporte": [41.61, -86.72], "US|lake station": [41.58, -87.24], "US|lakes of the four seasons": [41.41, -87.21], "US|logansport": [40.75, -86.36], "US|merrillville": [41.48, -87.33], "US|michigan city": [41.71, -86.9], "US|mishawaka": [41.66, -86.16], "US|muncie": [40.19, -85.39], "US|munster": [41.56, -87.51], "US|nappanee": [41.44, -86], "US|noblesville": [40.05, -86.01], "US|north manchester": [41, -85.77], "US|portage": [42.2, -85.58], "US|rensselaer": [42.64, -73.74], "US|rochester": [43.15, -77.62], "US|schererville": [41.48, -87.45], "US|south bend": [41.68, -86.25], "US|south haven": [41.54, -87.14], "US|tipton": [40.28, -86.04], "US|wabash": [40.8, -85.82], "US|warsaw": [41.24, -85.85], "US|west lafayette": [40.43, -86.91], "US|westfield": [42.13, -72.75], "US|westville": [41.54, -86.9], "US|yorktown": [40.17, -85.49], "US|abington": [42.1, -70.95], "US|acton": [42.49, -71.43], "US|acushnet": [41.68, -70.91], "US|adams": [42.62, -73.12], "US|agawam": [42.07, -72.61], "US|amesbury": [42.86, -70.93], "US|amherst": [42.98, -78.8], "US|amherst center": [42.38, -72.52], "US|ashburnham": [42.64, -71.91], "US|athol": [42.6, -72.23], "US|attleboro": [41.94, -71.29], "US|barnstable": [41.7, -70.3], "US|berkley": [42.5, -83.18], "US|beverly": [42.56, -70.88], "US|beverly cove": [42.55, -70.85], "US|billerica": [42.56, -71.27], "US|blackstone": [42.02, -71.54], "US|bliss corner": [41.61, -70.94], "US|boston": [42.36, -71.06], "US|brockton": [42.08, -71.02], "US|brookline": [42.33, -71.12], "US|carver": [41.88, -70.76], "US|charlton": [42.14, -71.97], "US|chelmsford": [42.6, -71.37], "US|chicopee": [42.15, -72.61], "US|cochituate": [42.32, -71.36], "US|cohasset": [42.24, -70.8], "US|danvers": [42.58, -70.93], "US|dedham": [42.24, -71.17], "US|dighton": [41.81, -71.12], "US|dracut": [42.67, -71.3], "US|dudley": [42.05, -71.93], "US|east bridgewater": [42.03, -70.96], "US|east longmeadow": [42.06, -72.51], "US|eastham": [41.83, -69.97], "US|easthampton": [42.27, -72.67], "US|everett": [47.98, -122.2], "US|fairhaven": [41.64, -70.9], "US|fall river": [41.7, -71.16], "US|fitchburg": [42.58, -71.8], "US|foxborough": [42.07, -71.25], "US|framingham": [42.28, -71.42], "US|framingham center": [42.3, -71.44], "US|freetown": [41.77, -71.03], "US|gloucester": [42.61, -70.66], "US|halifax": [41.99, -70.86], "US|hamilton worcester": [42.26, -71.77], "US|hampden": [42.06, -72.41], "US|harwich": [41.69, -70.08], "US|haverhill": [42.78, -71.08], "US|head of westport": [41.62, -71.06], "US|hingham": [42.24, -70.89], "US|holbrook": [40.81, -73.08], "US|holden": [42.35, -71.86], "US|holliston": [42.2, -71.42], "US|holyoke": [42.2, -72.62], "US|hull": [42.3, -70.91], "US|hyannis": [41.65, -70.28], "US|jamaica plain": [42.31, -71.12], "US|leicester": [42.25, -71.91], "US|leominster": [42.53, -71.76], "US|longmeadow": [42.05, -72.58], "US|ludlow": [42.16, -72.48], "US|lynn": [42.47, -70.95], "US|lynnfield": [42.54, -71.05], "US|malden": [42.43, -71.07], "US|manchester by the sea": [42.58, -70.77], "US|marblehead": [42.5, -70.86], "US|marlborough": [42.35, -71.55], "US|marstons mills": [41.66, -70.42], "US|mashpee": [41.65, -70.48], "US|mattapoisett": [41.66, -70.82], "US|maynard": [42.43, -71.45], "US|medfield": [42.19, -71.31], "US|medford": [42.33, -122.88], "US|medway": [42.14, -71.4], "US|melrose": [42.46, -71.07], "US|mendon": [42.11, -71.55], "US|merrimac": [42.83, -71], "US|methuen": [42.73, -71.19], "US|middleborough": [41.89, -70.91], "US|middleton": [43.1, -89.5], "US|millbury": [42.19, -71.76], "US|millis": [42.17, -71.36], "US|monson": [42.1, -72.32], "US|montague": [42.54, -72.54], "US|nantucket": [41.28, -70.1], "US|natick": [42.28, -71.35], "US|needham": [42.28, -71.23], "US|new bedford": [41.64, -70.93], "US|newburyport": [42.81, -70.88], "US|north adams": [42.7, -73.11], "US|north amherst": [42.41, -72.53], "US|north chicopee": [42.18, -72.6], "US|north reading": [42.58, -71.08], "US|north scituate": [41.83, -71.59], "US|northampton": [42.33, -72.64], "US|northborough": [42.32, -71.64], "US|northbridge": [42.15, -71.65], "US|norton": [41.97, -71.19], "US|norwell": [42.16, -70.79], "US|palmer": [42.16, -72.33], "US|peabody": [42.53, -70.93], "US|pittsfield": [42.45, -73.25], "US|randolph": [42.16, -71.04], "US|raynham": [41.95, -71.07], "US|rehoboth": [41.84, -71.25], "US|saugus": [42.46, -71.01], "US|scituate": [42.2, -70.73], "US|seekonk": [41.81, -71.34], "US|sharon": [41.23, -80.49], "US|somerville": [42.39, -71.1], "US|south hadley": [42.26, -72.57], "US|south peabody": [42.51, -70.95], "US|south yarmouth": [41.67, -70.18], "US|southampton": [42.23, -72.73], "US|southborough": [42.31, -71.52], "US|southbridge": [42.08, -72.03], "US|southwick": [42.05, -72.77], "US|stoneham": [42.48, -71.1], "US|stoughton": [42.13, -71.1], "US|stow": [41.16, -81.44], "US|sudbury": [42.38, -71.42], "US|sutton": [42.15, -71.76], "US|swampscott": [42.47, -70.92], "US|taunton": [41.9, -71.09], "US|templeton": [35.55, -120.71], "US|tewksbury": [42.61, -71.23], "US|tyngsboro": [42.68, -71.42], "US|uxbridge": [42.08, -71.63], "US|wakefield": [40.9, -73.85], "US|walpole": [42.14, -71.25], "US|waltham": [42.38, -71.24], "US|ware": [42.26, -72.24], "US|watertown": [42.37, -71.18], "US|wayland": [42.36, -71.36], "US|wellesley": [42.3, -71.29], "US|west boylston": [42.37, -71.79], "US|west bridgewater": [42.02, -71.01], "US|west concord": [42.46, -71.4], "US|west yarmouth": [41.65, -70.24], "US|westford": [42.58, -71.44], "US|westwood": [42.21, -71.22], "US|weymouth": [42.22, -70.94], "US|whitinsville": [42.11, -71.67], "US|winthrop": [42.38, -70.98], "US|woburn": [42.48, -71.15], "US|worcester": [42.26, -71.8], "US|wrentham": [42.07, -71.33], "US|yarmouth": [41.71, -70.23], "US|yarmouth port": [41.7, -70.25], "US|bangor": [44.8, -68.78], "US|bath": [43.91, -69.82], "US|belfast": [44.43, -69.01], "US|biddeford": [43.49, -70.45], "US|brewer": [44.8, -68.76], "US|buxton": [43.64, -70.52], "US|caribou": [46.86, -68.01], "US|eliot": [43.15, -70.8], "US|ellsworth": [44.54, -68.42], "US|gardiner": [44.23, -69.78], "US|gorham": [43.68, -70.44], "US|harpswell center": [43.8, -69.98], "US|houlton": [46.13, -67.84], "US|kennebunk": [43.38, -70.54], "US|lewiston": [44.1, -70.21], "US|lisbon": [44.03, -70.1], "US|new gloucester": [43.96, -70.28], "US|north bath": [43.93, -69.82], "US|old orchard beach": [43.52, -70.38], "US|old town": [44.93, -68.65], "US|orono": [44.88, -68.67], "US|poland": [44.06, -70.39], "US|presque isle": [46.68, -68.02], "US|saco": [43.5, -70.44], "US|skowhegan": [44.77, -69.72], "US|south berwick": [43.23, -70.81], "US|south portland": [43.64, -70.24], "US|south portland gardens": [43.64, -70.32], "US|topsham": [43.93, -69.98], "US|turner": [44.26, -70.26], "US|waterboro": [43.54, -70.72], "US|waterville": [44.55, -69.63], "US|wells beach station": [43.32, -70.59], "US|west scarborough": [43.57, -70.39], "US|westbrook": [43.68, -70.37], "US|winslow": [35.02, -110.7], "US|york beach": [43.17, -70.61], "US|adrian": [41.9, -84.04], "US|albion": [42.24, -84.75], "US|allegan": [42.53, -85.86], "US|allen park": [42.26, -83.21], "US|allendale": [42.97, -85.95], "US|alpena": [45.06, -83.43], "US|ann arbor": [42.28, -83.74], "US|auburn hills": [42.69, -83.23], "US|battle creek": [42.32, -85.18], "US|beecher": [43.09, -83.69], "US|belding": [43.1, -85.23], "US|benton harbor": [42.12, -86.45], "US|big rapids": [43.7, -85.48], "US|brighton": [39.99, -104.82], "US|byron center": [42.81, -85.72], "US|cadillac": [44.25, -85.4], "US|center line": [42.49, -83.03], "US|clawson": [42.53, -83.15], "US|clinton township": [42.59, -82.92], "US|coldwater": [41.94, -85], "US|comstock park": [43.04, -85.67], "US|cutlerville": [42.84, -85.66], "US|dearborn": [42.32, -83.18], "US|dearborn heights": [42.34, -83.27], "US|detroit": [42.33, -83.05], "US|dowagiac": [41.98, -86.11], "US|east grand rapids": [42.94, -85.61], "US|east lansing": [42.74, -84.48], "US|eastpointe": [42.47, -82.96], "US|eastwood": [42.3, -85.55], "US|eaton rapids": [42.51, -84.66], "US|ecorse": [42.24, -83.15], "US|escanaba": [45.75, -87.06], "US|fair plain": [42.09, -86.46], "US|farmington hills": [42.49, -83.38], "US|fenton": [42.8, -83.7], "US|flat rock": [42.1, -83.29], "US|flint": [43.01, -83.69], "US|flushing": [43.06, -83.85], "US|frankenmuth": [43.33, -83.74], "US|fraser": [42.54, -82.95], "US|freeland": [43.53, -84.12], "US|grand blanc": [42.93, -83.63], "US|grand haven": [43.06, -86.23], "US|grand ledge": [42.75, -84.75], "US|grand rapids": [42.96, -85.67], "US|grandville": [42.91, -85.76], "US|grosse ile": [42.13, -83.14], "US|grosse pointe": [42.39, -82.91], "US|grosse pointe farms": [42.41, -82.89], "US|grosse pointe park": [42.38, -82.94], "US|grosse pointe woods": [42.44, -82.91], "US|hamtramck": [42.39, -83.05], "US|harper woods": [42.43, -82.92], "US|haslett": [42.75, -84.4], "US|hastings": [40.59, -98.39], "US|hazel park": [42.46, -83.1], "US|hillsdale": [41, -74.04], "US|holland": [42.79, -86.11], "US|holly": [42.79, -83.63], "US|holt": [42.64, -84.52], "US|houghton": [47.12, -88.57], "US|howell": [42.61, -83.93], "US|hudsonville": [42.87, -85.87], "US|huntington woods": [42.48, -83.17], "US|ionia": [42.99, -85.07], "US|iron mountain": [45.82, -88.07], "US|ironwood": [46.45, -90.17], "US|ishpeming": [46.49, -87.67], "US|jenison": [42.91, -85.79], "US|kalamazoo": [42.29, -85.59], "US|kentwood": [42.87, -85.64], "US|kingsford": [45.79, -88.07], "US|lake fenton": [42.85, -83.71], "US|lambertville": [41.77, -83.63], "US|lapeer": [43.05, -83.32], "US|livonia": [42.37, -83.35], "US|ludington": [43.96, -86.45], "US|manistee": [44.24, -86.32], "US|marquette": [46.54, -87.4], "US|marysville": [48.05, -122.18], "US|melvindale": [42.28, -83.18], "US|menominee": [45.11, -87.61], "US|midland": [32, -102.08], "US|mount clemens": [42.6, -82.88], "US|muskegon": [43.23, -86.25], "US|muskegon heights": [43.2, -86.24], "US|northview": [43.05, -85.6], "US|northville": [42.43, -83.48], "US|norton shores": [43.17, -86.26], "US|novi": [42.48, -83.48], "US|okemos": [42.72, -84.43], "US|owosso": [43, -84.18], "US|petoskey": [45.37, -84.96], "US|port huron": [42.97, -82.42], "US|redford": [42.38, -83.3], "US|river rouge": [42.27, -83.13], "US|rochester hills": [42.66, -83.15], "US|romulus": [42.22, -83.4], "US|roseville": [38.75, -121.29], "US|royal oak": [42.49, -83.14], "US|saint louis": [43.41, -84.61], "US|saline": [42.17, -83.78], "US|sault ste marie": [46.5, -84.35], "US|shields": [43.42, -84.06], "US|south lyon": [42.46, -83.65], "US|south monroe": [41.9, -83.42], "US|southfield": [42.47, -83.22], "US|saint clair": [42.82, -82.49], "US|saint clair shores": [42.5, -82.89], "US|sterling heights": [42.58, -83.03], "US|sturgis": [41.8, -85.42], "US|swartz creek": [42.96, -83.83], "US|temperance": [41.78, -83.57], "US|three rivers": [41.94, -85.63], "US|traverse city": [44.76, -85.62], "US|walled lake": [42.54, -83.48], "US|waterford": [42.69, -83.41], "US|wayne": [40.93, -74.28], "US|westland": [42.32, -83.4], "US|whitmore lake": [42.44, -83.75], "US|wixom": [42.52, -83.54], "US|woodhaven": [40.69, -73.86], "US|wyandotte": [42.21, -83.15], "US|ypsilanti": [42.24, -83.61], "US|zeeland": [42.81, -86.02], "US|albert lea": [43.65, -93.37], "US|anoka": [45.2, -93.39], "US|apple valley": [34.5, -117.19], "US|arden hills": [45.05, -93.16], "US|baxter": [46.34, -94.29], "US|belle plaine": [44.62, -93.77], "US|bemidji": [47.47, -94.88], "US|big lake": [45.33, -93.75], "US|blaine": [45.16, -93.23], "US|brainerd": [46.36, -94.2], "US|brooklyn center": [45.08, -93.33], "US|buffalo": [42.89, -78.88], "US|burnsville": [44.77, -93.28], "US|champlin": [45.19, -93.4], "US|chanhassen": [44.86, -93.53], "US|chaska": [44.79, -93.6], "US|cloquet": [46.72, -92.46], "US|columbia heights": [45.04, -93.26], "US|coon rapids": [45.12, -93.29], "US|corcoran": [36.1, -119.56], "US|cottage grove": [44.83, -92.94], "US|crookston": [47.77, -96.61], "US|crystal": [45.03, -93.36], "US|delano": [35.77, -119.25], "US|detroit lakes": [46.82, -95.85], "US|eagan": [44.8, -93.17], "US|east bethel": [45.32, -93.2], "US|east grand forks": [47.93, -97.02], "US|eden prairie": [44.85, -93.47], "US|edina": [44.89, -93.35], "US|elk river": [45.3, -93.57], "US|falcon heights": [44.99, -93.17], "US|faribault": [44.29, -93.27], "US|fergus falls": [46.28, -96.08], "US|forest lake": [45.28, -92.99], "US|fridley": [45.09, -93.26], "US|golden valley": [45.01, -93.35], "US|ham lake": [45.25, -93.25], "US|hermantown": [46.81, -92.24], "US|hibbing": [47.43, -92.94], "US|hopkins": [44.92, -93.46], "US|international falls": [48.6, -93.41], "US|inver grove heights": [44.85, -93.04], "US|isanti": [45.49, -93.25], "US|jordan": [44.67, -93.63], "US|kasson": [44.03, -92.75], "US|lake elmo": [45, -92.88], "US|zimmerman": [45.44, -93.59], "US|lakeville": [44.65, -93.24], "US|lino lakes": [45.16, -93.09], "US|little canada": [45.03, -93.09], "US|little falls": [40.87, -74.21], "US|mahtomedi": [45.07, -92.95], "US|mankato": [44.16, -94.01], "US|maple grove": [45.07, -93.46], "US|medina": [41.14, -81.86], "US|mendota heights": [44.88, -93.14], "US|minneapolis": [44.98, -93.26], "US|minnetonka": [44.91, -93.5], "US|minnetonka mills": [44.94, -93.44], "US|minnetrista": [44.94, -93.72], "US|montevideo": [44.95, -95.72], "US|moorhead": [46.87, -96.77], "US|mound": [44.94, -93.67], "US|mounds view": [45.1, -93.21], "US|new brighton": [45.07, -93.2], "US|new hope": [45.04, -93.39], "US|new prague": [44.54, -93.58], "US|new ulm": [44.31, -94.46], "US|north branch": [45.51, -92.98], "US|north mankato": [44.17, -94.03], "US|north saint paul": [45.01, -92.99], "US|otsego": [45.27, -93.59], "US|owatonna": [44.08, -93.23], "US|prior lake": [44.71, -93.42], "US|ramsey": [45.26, -93.45], "US|red wing": [44.56, -92.53], "US|redwood falls": [44.54, -95.12], "US|richfield": [44.88, -93.28], "US|robbinsdale": [45.03, -93.34], "US|rosemount": [44.74, -93.13], "US|saint anthony": [45.02, -93.22], "US|saint francis": [42.97, -87.88], "US|saint louis park": [44.95, -93.35], "US|saint michael": [45.21, -93.66], "US|saint paul": [44.94, -93.09], "US|saint paul park": [44.84, -92.99], "US|saint peter": [44.32, -93.96], "US|sartell": [45.62, -94.21], "US|sauk rapids": [45.59, -94.17], "US|shakopee": [44.8, -93.53], "US|shoreview": [45.08, -93.15], "US|south saint paul": [44.89, -93.03], "US|spring lake park": [45.11, -93.24], "US|stewartville": [43.86, -92.49], "US|thief river falls": [48.12, -96.18], "US|vadnais heights": [45.06, -93.07], "US|virginia": [47.52, -92.54], "US|waconia": [44.85, -93.79], "US|waite park": [45.56, -94.22], "US|waseca": [44.08, -93.51], "US|west coon rapids": [45.16, -93.35], "US|west saint paul": [44.92, -93.1], "US|white bear lake": [45.08, -93.01], "US|willmar": [45.12, -95.04], "US|winona": [44.05, -91.64], "US|worthington": [40.09, -83.02], "US|kirksville": [40.19, -92.58], "US|devils lake": [48.11, -98.87], "US|fargo": [46.88, -96.79], "US|grand forks": [47.93, -97.03], "US|jamestown": [42.1, -79.24], "US|valley city": [46.92, -98], "US|wahpeton": [46.27, -96.61], "US|west fargo": [46.87, -96.9], "US|beatrice": [40.27, -96.75], "US|blair": [41.54, -96.13], "US|chalco": [41.18, -96.15], "US|elkhorn": [42.67, -88.54], "US|fremont": [37.55, -121.99], "US|grand island": [40.93, -98.34], "US|holdrege": [40.44, -99.37], "US|la vista": [41.18, -96.03], "US|nebraska city": [40.68, -95.86], "US|omaha": [41.26, -95.94], "US|papillion": [41.15, -96.04], "US|plattsmouth": [41.01, -95.88], "US|ralston": [41.21, -96.04], "US|schuyler": [41.45, -97.06], "US|seward": [40.91, -97.1], "US|south sioux city": [42.47, -96.41], "US|atkinson": [42.84, -71.15], "US|bow bog": [43.12, -71.51], "US|claremont": [34.1, -117.72], "US|derry": [42.88, -71.33], "US|derry village": [42.89, -71.31], "US|east concord": [43.24, -71.54], "US|exeter": [36.3, -119.14], "US|gilford": [43.55, -71.41], "US|hollis": [40.71, -73.77], "US|hopkinton": [41.46, -71.78], "US|laconia": [43.53, -71.47], "US|londonderry": [42.87, -71.37], "US|merrimack": [42.87, -71.49], "US|moultonborough": [43.75, -71.4], "US|nashua": [42.77, -71.47], "US|new ipswich": [42.75, -71.85], "US|newmarket": [43.08, -70.94], "US|pembroke": [43.15, -71.46], "US|plaistow": [42.84, -71.09], "US|rindge": [42.75, -72.01], "US|rye": [40.98, -73.68], "US|sandown": [42.93, -71.19], "US|somersworth": [43.26, -70.87], "US|south hooksett": [43.03, -71.44], "US|stratham station": [43.05, -70.9], "US|suncook": [43.13, -71.45], "US|swanzey": [42.87, -72.28], "US|weare": [43.09, -71.73], "US|asbury park": [40.22, -74.01], "US|avenel": [40.58, -74.29], "US|bayonne": [40.67, -74.11], "US|bedminster": [40.43, -75.18], "US|belmar": [40.18, -74.02], "US|bergenfield": [40.93, -74], "US|berkeley heights": [40.68, -74.44], "US|bernardsville": [40.72, -74.57], "US|bloomfield": [40.81, -74.19], "US|bogota": [40.88, -74.03], "US|boonton": [40.9, -74.41], "US|bound brook": [40.57, -74.54], "US|bradley gardens": [40.56, -74.65], "US|brookdale": [40.83, -74.18], "US|budd lake": [40.87, -74.73], "US|butler": [40.86, -79.9], "US|caldwell": [43.66, -116.69], "US|carlstadt": [40.84, -74.09], "US|carteret": [40.58, -74.23], "US|cedar grove": [40.85, -74.23], "US|clark": [40.64, -74.31], "US|cliffside park": [40.82, -73.99], "US|clifton": [40.86, -74.16], "US|closter": [40.97, -73.96], "US|colonia": [40.57, -74.3], "US|cranford": [40.66, -74.3], "US|cresskill": [40.94, -73.96], "US|demarest": [40.96, -73.96], "US|dunellen": [40.59, -74.47], "US|dumont": [40.94, -74], "US|east brunswick": [40.43, -74.42], "US|east hanover": [40.82, -74.36], "US|east orange": [40.77, -74.2], "US|east rutherford": [40.83, -74.1], "US|eatontown": [40.3, -74.05], "US|edgewater park": [40.07, -74.9], "US|edison": [40.52, -74.41], "US|elizabeth": [40.66, -74.21], "US|emerson": [40.98, -74.03], "US|englewood cliffs": [40.89, -73.95], "US|ewing": [40.27, -74.8], "US|fair haven": [40.36, -74.04], "US|fair lawn": [40.94, -74.13], "US|fanwood": [40.64, -74.38], "US|finderne": [40.56, -74.58], "US|florham park": [40.79, -74.39], "US|fords": [40.53, -74.32], "US|fort dix": [40.03, -74.62], "US|franklin lakes": [41.02, -74.21], "US|freehold": [40.26, -74.27], "US|garfield": [40.88, -74.11], "US|glen ridge": [40.81, -74.2], "US|glen rock": [40.96, -74.13], "US|green knoll": [40.6, -74.61], "US|guttenberg": [40.79, -74], "US|hackensack": [40.89, -74.04], "US|hackettstown": [40.85, -74.83], "US|hamilton square": [40.23, -74.65], "US|haledon": [40.94, -74.19], "US|hasbrouck heights": [40.86, -74.08], "US|hawthorne": [33.92, -118.35], "US|heathcote": [40.39, -74.58], "US|hightstown": [40.27, -74.52], "US|hoboken": [40.74, -74.03], "US|hopatcong": [40.93, -74.66], "US|hopatcong hills": [40.94, -74.67], "US|irvington": [40.73, -74.23], "US|iselin": [40.58, -74.32], "US|jamesburg": [40.35, -74.44], "US|jersey city": [40.73, -74.08], "US|keansburg": [40.44, -74.13], "US|kearny": [40.77, -74.15], "US|kendall park": [40.42, -74.56], "US|kenilworth": [40.68, -74.29], "US|keyport": [40.43, -74.2], "US|kinnelon": [41, -74.37], "US|lake mohawk": [41.02, -74.66], "US|lakewood": [39.7, -105.08], "US|landing": [40.91, -74.67], "US|laurence harbor": [40.46, -74.25], "US|leonia": [40.86, -73.99], "US|lincroft": [40.33, -74.12], "US|linden": [40.62, -74.24], "US|little ferry": [40.85, -74.04], "US|little silver": [40.34, -74.05], "US|lodi": [38.13, -121.27], "US|long branch": [40.3, -73.99], "US|lyndhurst": [40.81, -74.12], "US|madison park": [40.45, -74.31], "US|mahwah": [41.09, -74.14], "US|manasquan": [40.13, -74.05], "US|manville": [40.54, -74.59], "US|marlboro": [40.32, -74.25], "US|matawan": [40.41, -74.23], "US|mendham": [40.78, -74.6], "US|mercerville": [40.24, -74.69], "US|metuchen": [40.54, -74.36], "US|middlesex": [40.57, -74.49], "US|midland park": [40.99, -74.14], "US|milltown": [40.46, -74.44], "US|montvale": [41.05, -74.02], "US|morganville": [40.38, -74.24], "US|morris plains": [40.82, -74.48], "US|mount arlington": [40.93, -74.63], "US|mountainside": [40.67, -74.36], "US|new brunswick": [40.49, -74.45], "US|new providence": [40.7, -74.4], "US|north arlington": [40.79, -74.13], "US|north bergen": [40.8, -74.01], "US|north caldwell": [40.86, -74.26], "US|north haledon": [40.96, -74.19], "US|north plainfield": [40.63, -74.43], "US|nutley": [40.82, -74.16], "US|oceanport": [40.32, -74.02], "US|old bridge": [40.41, -74.37], "US|old tappan": [41.01, -73.99], "US|oradell": [40.96, -74.04], "US|palisades park": [40.85, -74], "US|palmyra": [40.31, -76.59], "US|paramus": [40.94, -74.08], "US|parsippany": [40.86, -74.43], "US|passaic": [40.86, -74.13], "US|paterson": [40.92, -74.17], "US|perth amboy": [40.51, -74.27], "US|phillipsburg": [40.69, -75.19], "US|pine lake park": [40, -74.26], "US|piscataway": [40.5, -74.4], "US|point pleasant": [40.08, -74.07], "US|pompton lakes": [41.01, -74.29], "US|princeton meadows": [40.33, -74.56], "US|rahway": [40.61, -74.28], "US|ramtown": [40.12, -74.14], "US|raritan": [40.57, -74.63], "US|ridgefield park": [40.86, -74.02], "US|ridgewood": [40.7, -73.91], "US|ringwood": [41.11, -74.25], "US|river edge": [40.93, -74.04], "US|river vale": [41, -74.01], "US|robertsville": [40.35, -74.29], "US|rochelle park": [40.91, -74.08], "US|rockaway": [40.9, -74.51], "US|roseland": [38.42, -122.73], "US|roselle park": [40.66, -74.26], "US|rumson": [40.37, -74], "US|rutherford": [40.83, -74.11], "US|saddle brook": [40.9, -74.09], "US|sayreville": [40.46, -74.36], "US|sayreville junction": [40.47, -74.33], "US|scotch plains": [40.66, -74.39], "US|secaucus": [40.79, -74.06], "US|short hills": [40.75, -74.33], "US|south amboy": [40.48, -74.29], "US|south old bridge": [40.41, -74.35], "US|south orange": [40.75, -74.26], "US|south plainfield": [40.58, -74.41], "US|south river": [40.45, -74.39], "US|spotswood": [40.39, -74.4], "US|strathmore": [40.4, -74.21], "US|succasunna": [40.87, -74.64], "US|teaneck": [40.9, -74.02], "US|tenafly": [40.93, -73.96], "US|tinton falls": [40.3, -74.1], "US|totowa": [40.91, -74.21], "US|twin rivers": [40.26, -74.49], "US|union beach": [40.45, -74.18], "US|upper montclair": [40.85, -74.2], "US|upper saddle river": [41.06, -74.1], "US|verona": [40.83, -74.24], "US|voorhees": [40.48, -74.48], "US|waldwick": [41.01, -74.12], "US|wallington": [40.85, -74.11], "US|wanaque": [41.04, -74.29], "US|watchung": [40.64, -74.45], "US|weehawken": [40.77, -74.02], "US|west freehold": [40.24, -74.3], "US|west long branch": [40.29, -74.02], "US|west milford": [41.13, -74.37], "US|west new york": [40.79, -74.01], "US|west orange": [40.8, -74.24], "US|woodland park": [40.89, -74.19], "US|white horse": [40.19, -74.7], "US|white meadow lake": [40.92, -74.51], "US|willingboro": [40.03, -74.87], "US|wood ridge": [40.85, -74.09], "US|woodcliff lake": [41.02, -74.07], "US|wyckoff": [41.01, -74.17], "US|yorketown": [40.31, -74.34], "US|airmont": [41.1, -74.12], "US|albertson": [40.77, -73.64], "US|amityville": [40.68, -73.42], "US|amsterdam": [42.94, -74.19], "US|arrochar": [40.6, -74.07], "US|arverne": [40.59, -73.8], "US|astoria": [40.77, -73.93], "US|babylon": [40.7, -73.33], "US|baldwin": [40.66, -73.61], "US|baldwin harbor": [40.64, -73.61], "US|baldwinsville": [43.16, -76.33], "US|ballston spa": [43, -73.85], "US|bath beach": [40.6, -74], "US|bay shore": [40.73, -73.25], "US|bay wood": [40.75, -73.29], "US|baychester": [40.87, -73.84], "US|bayport": [40.74, -73.05], "US|bayside": [40.77, -73.78], "US|beacon": [41.5, -73.97], "US|belle harbor": [40.58, -73.85], "US|bellmore": [40.67, -73.53], "US|bensonhurst": [40.6, -73.99], "US|bergen beach": [40.62, -73.91], "US|bethpage": [40.74, -73.48], "US|big flats": [42.14, -76.94], "US|binghamton": [42.1, -75.92], "US|blauvelt": [41.06, -73.96], "US|bohemia": [40.77, -73.12], "US|borough park": [40.63, -74], "US|briarcliff manor": [41.15, -73.82], "US|brighton beach": [40.58, -73.96], "US|brockport": [43.21, -77.94], "US|the bronx": [40.85, -73.87], "US|bronxville": [40.94, -73.83], "US|brooklyn": [40.65, -73.95], "US|brooklyn heights": [40.7, -73.99], "US|bushwick": [40.69, -73.92], "US|cambria heights": [40.69, -73.74], "US|canandaigua": [42.87, -77.29], "US|canarsie": [40.64, -73.9], "US|cedarhurst": [40.62, -73.72], "US|center moriches": [40.8, -72.79], "US|centereach": [40.86, -73.1], "US|centerport": [40.89, -73.38], "US|central islip": [40.79, -73.2], "US|cheektowaga": [42.9, -78.75], "US|chestnut ridge": [41.08, -74.06], "US|chinatown": [37.8, -122.41], "US|cohoes": [42.77, -73.7], "US|cold spring harbor": [40.87, -73.46], "US|college point": [40.79, -73.85], "US|colonie": [42.72, -73.83], "US|commack": [40.84, -73.29], "US|coney island": [40.58, -73.99], "US|congers": [41.15, -73.95], "US|copiague": [40.68, -73.4], "US|coram": [40.87, -73], "US|corning": [42.14, -77.05], "US|corona": [33.88, -117.57], "US|cortland": [42.6, -76.18], "US|croton on hudson": [41.21, -73.89], "US|cypress hills": [40.68, -73.89], "US|delmar": [42.62, -73.83], "US|depew": [42.9, -78.69], "US|dix hills": [40.8, -73.34], "US|dobbs ferry": [41.01, -73.87], "US|dongan hills": [40.59, -74.1], "US|douglaston": [40.77, -73.75], "US|dunkirk": [42.48, -79.33], "US|dyker heights": [40.62, -74.01], "US|east aurora": [42.77, -78.61], "US|east elmhurst": [40.76, -73.87], "US|east farmingdale": [40.73, -73.42], "US|east flatbush": [40.65, -73.93], "US|east garden city": [40.73, -73.6], "US|east glenville": [42.89, -73.93], "US|east hills": [40.79, -73.63], "US|east islip": [40.73, -73.19], "US|east meadow": [40.71, -73.56], "US|east massapequa": [40.67, -73.44], "US|east moriches": [40.81, -72.76], "US|east new york": [40.67, -73.88], "US|east northport": [40.88, -73.32], "US|east patchogue": [40.77, -73], "US|east rochester": [43.11, -77.49], "US|east rockaway": [40.64, -73.67], "US|east setauket": [40.94, -73.11], "US|east shoreham": [40.94, -72.88], "US|east tremont": [40.85, -73.89], "US|east village": [40.73, -73.99], "US|eastchester": [40.96, -73.81], "US|eggertsville": [42.96, -78.8], "US|elmira": [42.09, -76.81], "US|elmont": [40.7, -73.71], "US|eltingville": [40.55, -74.17], "US|emerson hill": [40.61, -74.1], "US|endicott": [42.1, -76.05], "US|endwell": [42.11, -76.02], "US|fairmount": [43.05, -76.24], "US|fairport": [43.1, -77.44], "US|fallsburg": [41.73, -74.6], "US|far rockaway": [40.61, -73.76], "US|farmingdale": [40.73, -73.45], "US|farmingville": [40.83, -73.03], "US|flatbush": [40.65, -73.96], "US|flatlands": [40.62, -73.93], "US|floral park": [40.72, -73.7], "US|fordham": [40.86, -73.9], "US|fort hamilton": [40.62, -74.03], "US|fort salonga": [40.91, -73.3], "US|franklin square": [40.71, -73.68], "US|fredonia": [42.44, -79.33], "US|fresh meadows": [40.73, -73.79], "US|garden city park": [40.74, -73.66], "US|glen cove": [40.86, -73.63], "US|glen oaks": [40.75, -73.71], "US|glens falls": [43.31, -73.64], "US|gloversville": [43.05, -74.34], "US|graniteville": [40.62, -74.15], "US|gravesend": [40.6, -73.97], "US|great kills": [40.55, -74.15], "US|great neck": [40.8, -73.73], "US|great neck plaza": [40.79, -73.73], "US|greece": [43.21, -77.69], "US|greenburgh": [41.03, -73.84], "US|greenlawn": [40.87, -73.37], "US|greenpoint": [40.72, -73.95], "US|hamburg": [42.72, -78.83], "US|hamlin": [43.3, -77.92], "US|hampton bays": [40.87, -72.52], "US|harlem": [40.81, -73.95], "US|harris hill": [42.96, -78.68], "US|hartsdale": [41.02, -73.8], "US|hastings on hudson": [40.99, -73.88], "US|hauppauge": [40.83, -73.2], "US|haverstraw": [41.2, -73.96], "US|hell s kitchen": [40.76, -73.99], "US|new hempstead": [41.15, -74.03], "US|herkimer": [43.03, -74.99], "US|hewlett": [40.64, -73.7], "US|hicksville": [40.77, -73.53], "US|hillcrest": [41.13, -74.04], "US|hilton": [43.29, -77.79], "US|holtsville": [40.82, -73.05], "US|hornell": [42.33, -77.66], "US|horseheads": [42.17, -76.82], "US|howard beach": [40.66, -73.84], "US|hudson falls": [43.3, -73.59], "US|huguenot": [40.54, -74.19], "US|huntington station": [40.85, -73.41], "US|hunts point": [40.81, -73.88], "US|ilion": [43.02, -75.04], "US|irondequoit": [43.21, -77.58], "US|islip": [40.73, -73.21], "US|islip terrace": [40.74, -73.19], "US|ithaca": [42.44, -76.5], "US|jackson heights": [40.76, -73.89], "US|jamaica": [40.69, -73.81], "US|jericho": [40.79, -73.54], "US|johnstown": [40.33, -78.92], "US|kaser": [41.12, -74.07], "US|kenmore": [47.76, -122.24], "US|kew gardens": [40.71, -73.83], "US|kings bridge": [40.88, -73.91], "US|kings park": [40.89, -73.26], "US|kiryas joel": [41.34, -74.17], "US|lackawanna": [42.83, -78.82], "US|lake carmel": [41.46, -73.67], "US|lake grove": [40.85, -73.12], "US|lake mohegan": [41.32, -73.85], "US|lake ronkonkoma": [40.84, -73.13], "US|lakeview": [42.43, -75.87], "US|larchmont": [40.93, -73.75], "US|latham": [42.75, -73.76], "US|laurelton": [40.67, -73.75], "US|levittown": [40.16, -74.83], "US|little neck": [40.76, -73.73], "US|long island city": [40.74, -73.95], "US|lynbrook": [40.65, -73.67], "US|mahopac": [41.37, -73.73], "US|malone": [44.85, -74.29], "US|malverne": [40.68, -73.67], "US|mamaroneck": [40.95, -73.73], "US|manhasset": [40.8, -73.7], "US|manorhaven": [40.84, -73.71], "US|manorville": [40.87, -72.81], "US|marbletown": [41.88, -74.11], "US|mariners harbor": [40.64, -74.16], "US|maspeth": [40.72, -73.91], "US|massapequa": [40.68, -73.47], "US|massapequa park": [40.68, -73.46], "US|massena": [44.93, -74.89], "US|mastic": [40.8, -72.84], "US|mastic beach": [40.77, -72.85], "US|mattydale": [43.1, -76.15], "US|mechanicstown": [41.44, -74.39], "US|mechanicville": [42.9, -73.69], "US|melville": [40.79, -73.42], "US|merrick": [40.66, -73.55], "US|middle island": [40.88, -72.94], "US|middle village": [40.72, -73.88], "US|midland beach": [40.57, -74.09], "US|miller place": [40.96, -73], "US|mineola": [40.75, -73.64], "US|monsey": [41.11, -74.07], "US|morris heights": [40.85, -73.92], "US|morris park": [40.85, -73.85], "US|morrisania": [40.83, -73.91], "US|mott haven": [40.81, -73.92], "US|mount ivy": [41.19, -74.03], "US|mount kisco": [41.2, -73.73], "US|mount sinai": [40.95, -73.03], "US|myers corner": [41.61, -73.87], "US|nanuet": [41.09, -74.01], "US|nesconset": [40.85, -73.15], "US|new cassel": [40.76, -73.57], "US|new dorp": [40.57, -74.12], "US|new dorp beach": [40.57, -74.1], "US|new hyde park": [40.74, -73.69], "US|new paltz": [41.75, -74.09], "US|new rochelle": [40.91, -73.78], "US|new springville": [40.59, -74.16], "US|new square": [41.14, -74.03], "US|new windsor": [41.48, -74.02], "US|new york city": [40.71, -74.01], "US|newburgh": [41.5, -74.01], "US|niagara falls": [43.09, -79.06], "US|north amityville": [40.7, -73.43], "US|north babylon": [40.72, -73.32], "US|north bay shore": [40.74, -73.26], "US|north bellmore": [40.69, -73.53], "US|north bellport": [40.77, -72.94], "US|north elba": [44.24, -73.95], "US|north gates": [43.18, -77.7], "US|north hills": [34.24, -118.48], "US|north lindenhurst": [40.71, -73.38], "US|north massapequa": [40.7, -73.46], "US|north merrick": [40.69, -73.56], "US|north new hyde park": [40.74, -73.69], "US|north patchogue": [40.79, -73.01], "US|north syracuse": [43.13, -76.13], "US|north tonawanda": [43.04, -78.86], "US|north valley stream": [40.69, -73.7], "US|north wantagh": [40.69, -73.51], "US|northumberland": [43.13, -73.59], "US|nyack": [41.09, -73.92], "US|oceanside": [33.2, -117.38], "US|ogdensburg": [44.69, -75.49], "US|old bethpage": [40.76, -73.45], "US|olean": [42.08, -78.43], "US|oneida": [43.09, -75.65], "US|orange lake": [41.54, -74.1], "US|ossining": [41.16, -73.86], "US|oyster bay": [40.87, -73.53], "US|ozone park": [40.68, -73.84], "US|park slope": [40.67, -73.99], "US|parkchester": [40.84, -73.86], "US|patchogue": [40.77, -73.02], "US|pearl river": [41.06, -74.02], "US|peekskill": [41.29, -73.92], "US|pelham manor": [40.9, -73.81], "US|penn yan": [42.66, -77.05], "US|plainedge": [40.72, -73.48], "US|plainview": [40.78, -73.47], "US|plattsburgh": [44.7, -73.45], "US|port chester": [41, -73.67], "US|port jefferson": [40.95, -73.07], "US|port jefferson station": [40.93, -73.05], "US|port jervis": [41.38, -74.69], "US|port richmond": [40.63, -74.14], "US|port washington": [40.83, -73.7], "US|potsdam": [44.67, -74.98], "US|poughkeepsie": [41.7, -73.92], "US|pound ridge": [41.21, -73.57], "US|queens village": [40.73, -73.74], "US|queens": [40.68, -73.84], "US|queensbury": [43.38, -73.61], "US|rego park": [40.73, -73.85], "US|ridge": [40.89, -72.9], "US|riverhead": [40.92, -72.66], "US|rockville centre": [40.66, -73.64], "US|rocky point": [40.95, -72.93], "US|roessleville": [42.7, -73.81], "US|ronkonkoma": [40.82, -73.11], "US|roosevelt": [40.68, -73.59], "US|roslyn heights": [40.79, -73.65], "US|rotterdam": [42.79, -73.97], "US|rye brook": [41.02, -73.68], "US|saint james": [40.88, -73.16], "US|salamanca": [42.16, -78.72], "US|saranac lake": [44.33, -74.13], "US|saratoga springs": [43.08, -73.78], "US|sayville": [40.74, -73.08], "US|scarsdale": [41.01, -73.78], "US|schenectady": [42.81, -73.94], "US|scotchtown": [41.48, -74.36], "US|scotia": [42.83, -73.96], "US|sea cliff": [40.85, -73.64], "US|seaside": [36.61, -121.85], "US|selden": [40.87, -73.04], "US|seneca falls": [42.91, -76.8], "US|sheepshead bay": [40.59, -73.94], "US|shirley": [40.8, -72.87], "US|sleepy hollow": [41.09, -73.86], "US|smithtown": [40.86, -73.2], "US|solvay": [43.06, -76.21], "US|sound beach": [40.96, -72.97], "US|south beach": [40.58, -74.08], "US|south farmingdale": [40.72, -73.44], "US|south hill": [47.14, -122.27], "US|south huntington": [40.82, -73.4], "US|south lockport": [43.15, -78.7], "US|south valley stream": [40.66, -73.72], "US|southold": [41.06, -72.43], "US|southport": [42.05, -76.82], "US|springfield gardens": [40.66, -73.76], "US|springs": [41.02, -72.16], "US|spuyten duyvil": [40.88, -73.92], "US|stapleton": [40.63, -74.08], "US|staten island": [40.56, -74.14], "US|stony brook": [40.93, -73.14], "US|stony point": [41.23, -73.99], "US|suffern": [41.11, -74.15], "US|sunnyside": [40.74, -73.94], "US|syosset": [40.83, -73.5], "US|syracuse": [43.05, -76.15], "US|tappan": [41.02, -73.95], "US|tarrytown": [41.08, -73.86], "US|terrace heights": [40.72, -73.77], "US|thiells": [41.21, -74.02], "US|throgs neck": [40.82, -73.82], "US|tompkinsville": [40.64, -74.08], "US|tonawanda": [43.02, -78.88], "US|tremont": [40.85, -73.91], "US|uniondale": [40.7, -73.59], "US|unionport": [40.83, -73.85], "US|university heights": [40.86, -73.91], "US|utica": [43.1, -75.23], "US|valley cottage": [41.12, -73.96], "US|valley stream": [40.66, -73.71], "US|van nest": [40.85, -73.86], "US|viola": [41.14, -74.08], "US|volney": [43.34, -76.36], "US|wading river": [40.95, -72.84], "US|walden": [41.56, -74.19], "US|wantagh": [40.68, -73.51], "US|wappingers falls": [41.6, -73.91], "US|warwick": [41.7, -71.42], "US|washington heights": [40.85, -73.94], "US|washingtonville": [41.43, -74.17], "US|wawarsing": [41.76, -74.36], "US|wesley hills": [41.16, -74.07], "US|west albany": [42.68, -73.78], "US|west babylon": [40.72, -73.35], "US|west glens falls": [43.3, -73.68], "US|west haverstraw": [41.21, -73.99], "US|west hempstead": [40.7, -73.65], "US|west hills": [34.2, -118.64], "US|west islip": [40.71, -73.31], "US|west sayville": [40.73, -73.1], "US|west seneca": [42.85, -78.8], "US|westbury": [40.76, -73.59], "US|westerleigh": [40.62, -74.13], "US|westmere": [42.69, -73.87], "US|wheatley heights": [40.76, -73.37], "US|white plains": [41.03, -73.76], "US|whitestone": [40.79, -73.82], "US|williamsville": [42.96, -78.74], "US|williston park": [40.76, -73.64], "US|woodrow": [40.54, -74.2], "US|woodside": [40.75, -73.91], "US|wyandanch": [40.75, -73.36], "US|wykagyl": [40.94, -73.8], "US|yaphank": [40.84, -72.92], "US|yonkers": [40.93, -73.9], "US|akron": [41.08, -81.52], "US|alliance": [40.92, -81.11], "US|ashtabula": [41.87, -80.79], "US|austintown": [41.1, -80.76], "US|avon center": [41.46, -82.02], "US|avon lake": [41.51, -82.03], "US|barberton": [41.01, -81.61], "US|bay village": [41.48, -81.92], "US|bedford heights": [41.42, -81.53], "US|bellefontaine": [40.36, -83.76], "US|boardman": [41.02, -80.66], "US|brecksville": [41.32, -81.63], "US|broadview heights": [41.31, -81.69], "US|brook park": [41.4, -81.8], "US|bucyrus": [40.81, -82.98], "US|campbell": [37.29, -121.95], "US|canal fulton": [40.89, -81.6], "US|canfield": [41.03, -80.76], "US|chardon": [41.61, -81.15], "US|clyde": [41.3, -82.98], "US|collinwood": [41.56, -81.57], "US|columbiana": [40.89, -80.69], "US|conneaut": [41.95, -80.55], "US|copley": [41.1, -81.64], "US|coshocton": [40.27, -81.86], "US|cuyahoga falls": [41.13, -81.48], "US|defiance": [41.28, -84.36], "US|delaware": [40.3, -83.07], "US|delphos": [40.84, -84.34], "US|east cleveland": [41.53, -81.58], "US|east liverpool": [40.62, -80.58], "US|eastlake": [41.65, -81.45], "US|elyria": [41.37, -82.11], "US|euclid": [41.59, -81.53], "US|fairlawn": [41.13, -81.61], "US|fairview park": [41.44, -81.86], "US|findlay": [41.04, -83.65], "US|fostoria": [41.16, -83.42], "US|gahanna": [40.02, -82.88], "US|galion": [40.73, -82.79], "US|garfield heights": [41.42, -81.61], "US|girard": [41.15, -80.7], "US|glenville": [41.53, -81.62], "US|granville": [40.07, -82.52], "US|green": [40.95, -81.48], "US|hilliard": [40.03, -83.16], "US|hough": [41.51, -81.64], "US|howland center": [41.25, -80.75], "US|hubbard": [41.16, -80.57], "US|huron": [44.36, -98.21], "US|kent": [47.38, -122.23], "US|kenton": [40.65, -83.61], "US|kirtland": [36.73, -108.36], "US|lewis center": [40.2, -83.01], "US|lima": [40.74, -84.11], "US|lorain": [41.45, -82.18], "US|macedonia": [41.31, -81.51], "US|maple heights": [41.42, -81.57], "US|martins ferry": [40.1, -80.72], "US|massillon": [40.8, -81.52], "US|maumee": [41.56, -83.65], "US|mayfield heights": [41.52, -81.46], "US|mentor": [41.67, -81.34], "US|mentor on the lake": [41.71, -81.36], "US|middleburg heights": [41.36, -81.81], "US|munroe falls": [41.14, -81.44], "US|napoleon": [41.39, -84.13], "US|new franklin": [40.94, -81.54], "US|new philadelphia": [40.49, -81.45], "US|north canton": [40.88, -81.4], "US|north olmsted": [41.42, -81.92], "US|north ridgeville": [41.39, -82.02], "US|north royalton": [41.31, -81.72], "US|northwood": [40.47, -83.73], "US|oberlin": [41.29, -82.22], "US|olmsted falls": [41.38, -81.91], "US|ontario": [34.06, -117.65], "US|oregon": [41.64, -83.49], "US|orrville": [40.84, -81.76], "US|painesville": [41.72, -81.25], "US|parma": [41.4, -81.72], "US|parma heights": [41.39, -81.76], "US|pepper pike": [41.48, -81.46], "US|perry heights": [40.8, -81.47], "US|perrysburg": [41.56, -83.63], "US|piqua": [40.14, -84.24], "US|port clinton": [41.51, -82.94], "US|portage lakes": [41.01, -81.53], "US|powell": [40.16, -83.08], "US|ravenna": [41.16, -81.24], "US|rittman": [40.98, -81.78], "US|rocky river": [41.48, -81.84], "US|rossford": [41.61, -83.56], "US|saint clairsville": [40.08, -80.9], "US|saint marys": [41.43, -78.56], "US|sandusky": [41.45, -82.71], "US|seven hills": [41.4, -81.68], "US|shaker heights": [41.47, -81.54], "US|sheffield lake": [41.49, -82.1], "US|sidney": [40.28, -84.16], "US|solon": [41.39, -81.44], "US|south euclid": [41.52, -81.52], "US|steubenville": [40.37, -80.63], "US|streetsboro": [41.24, -81.35], "US|strongsville": [41.31, -81.84], "US|struthers": [41.05, -80.61], "US|sunbury": [40.86, -76.79], "US|sylvania": [41.72, -83.71], "US|tallmadge": [41.1, -81.44], "US|tiffin": [41.11, -83.18], "US|toledo": [41.66, -83.56], "US|twinsburg": [41.31, -81.44], "US|uhrichsville": [40.39, -81.35], "US|upper sandusky": [40.83, -83.28], "US|vermilion": [41.42, -82.36], "US|van wert": [40.87, -84.58], "US|vermilion on the lake": [41.43, -82.32], "US|wadsworth": [41.03, -81.73], "US|wapakoneta": [40.57, -84.19], "US|warrensville heights": [41.44, -81.54], "US|wauseon": [41.55, -84.14], "US|westerville": [40.13, -82.93], "US|westlake": [41.46, -81.92], "US|wickliffe": [41.61, -81.45], "US|willoughby": [41.64, -81.41], "US|willoughby hills": [41.6, -81.42], "US|willowick": [41.63, -81.47], "US|wooster": [40.81, -81.94], "US|youngstown": [41.1, -80.65], "US|aliquippa": [40.64, -80.24], "US|allentown": [40.61, -75.49], "US|allison park": [40.56, -79.96], "US|ambler": [40.15, -75.22], "US|ambridge": [40.59, -80.23], "US|ancient oaks": [40.55, -75.59], "US|archbald": [41.49, -75.54], "US|back mountain": [41.34, -76], "US|bala cynwyd": [40.01, -75.23], "US|beaver falls": [40.75, -80.32], "US|bellefonte": [40.91, -77.78], "US|berwick": [41.05, -76.23], "US|bethel park": [40.33, -80.04], "US|bethlehem": [40.63, -75.37], "US|birdsboro": [40.26, -75.8], "US|blakely": [41.48, -75.59], "US|blandon": [40.44, -75.89], "US|bloomsburg": [41, -76.45], "US|blue bell": [40.15, -75.27], "US|bradford": [41.96, -78.64], "US|bridgeville": [40.36, -80.11], "US|bryn mawr": [40.3, -80.09], "US|camp hill": [40.24, -76.92], "US|canonsburg": [40.26, -80.19], "US|castle shannon": [40.36, -80.02], "US|catasauqua": [40.65, -75.47], "US|chester springs": [40.1, -75.62], "US|clairton": [40.29, -79.88], "US|clarion": [41.21, -79.39], "US|clearfield": [41.11, -112.03], "US|collegeville": [40.19, -75.45], "US|colonial park": [40.3, -76.81], "US|connellsville": [40.02, -79.59], "US|conshohocken": [40.08, -75.3], "US|coraopolis": [40.52, -80.17], "US|corry": [41.92, -79.64], "US|crafton": [40.44, -80.07], "US|croydon": [40.09, -74.9], "US|dickson city": [41.47, -75.61], "US|dormont": [40.4, -80.03], "US|downingtown": [40.01, -75.7], "US|doylestown": [40.31, -75.13], "US|dresher": [40.14, -75.17], "US|dubois": [41.12, -78.76], "US|dunmore": [41.42, -75.63], "US|duquesne": [40.38, -79.86], "US|east stroudsburg": [41, -75.18], "US|economy": [40.6, -80.22], "US|edinboro": [41.87, -80.13], "US|ellwood city": [40.86, -80.29], "US|emmaus": [40.54, -75.5], "US|enola": [40.29, -76.93], "US|ephrata": [40.18, -76.18], "US|erie": [42.13, -80.09], "US|fairless hills": [40.18, -74.86], "US|fernway": [40.69, -80.13], "US|fox chapel": [40.51, -79.88], "US|fullerton": [33.87, -117.93], "US|glenside": [40.1, -75.15], "US|glenshaw": [40.53, -79.97], "US|harleysville": [40.28, -75.39], "US|hatboro": [40.17, -75.11], "US|hazleton": [40.96, -75.97], "US|hellertown": [40.58, -75.34], "US|hermitage": [41.23, -80.45], "US|hershey": [40.29, -76.65], "US|hollidaysburg": [40.43, -78.39], "US|horsham": [40.18, -75.13], "US|huntingdon": [40.48, -78.01], "US|indiana": [40.62, -79.15], "US|jeannette": [40.33, -79.62], "US|jefferson hills": [40.29, -79.93], "US|king of prussia": [40.09, -75.4], "US|kulpsville": [40.24, -75.34], "US|kutztown": [40.52, -75.78], "US|lansdale": [40.24, -75.28], "US|latrobe": [40.32, -79.38], "US|lehighton": [40.83, -75.71], "US|leola": [40.09, -76.18], "US|lewistown": [40.6, -77.57], "US|limerick": [40.23, -75.52], "US|linglestown": [40.33, -76.79], "US|lionville": [40.05, -75.66], "US|lititz": [40.16, -76.31], "US|lock haven": [41.14, -77.45], "US|lower allen": [40.23, -76.9], "US|lower burrell": [40.55, -79.76], "US|maple glen": [40.02, -79.98], "US|mckees rocks": [40.47, -80.07], "US|mckeesport": [40.35, -79.86], "US|meadville": [41.64, -80.15], "US|mechanicsburg": [40.21, -77.01], "US|monaca": [40.69, -80.27], "US|monessen": [40.15, -79.89], "US|montgomeryville": [40.25, -75.24], "US|moosic": [41.35, -75.74], "US|mount joy": [40.11, -76.5], "US|mount lebanon": [40.36, -80.05], "US|mountain top": [41.17, -75.88], "US|munhall": [40.39, -79.9], "US|murrysville": [40.43, -79.7], "US|nanticoke": [41.21, -76], "US|nazareth": [40.74, -75.31], "US|new cumberland": [40.23, -76.88], "US|new kensington": [40.57, -79.76], "US|new holland": [40.1, -76.09], "US|norristown": [40.12, -75.34], "US|north versailles": [40.38, -79.81], "US|oakmont": [40.52, -79.84], "US|oil city": [41.43, -79.71], "US|old forge": [41.37, -75.73], "US|olyphant": [41.47, -75.6], "US|oreland": [40.12, -75.18], "US|palmerton": [40.8, -75.61], "US|paoli": [40.04, -75.48], "US|park forest village": [40.81, -77.92], "US|paxtonia": [40.32, -76.79], "US|penn hills": [40.5, -79.84], "US|perkasie": [40.37, -75.29], "US|phoenixville": [40.13, -75.51], "US|pittsburgh": [40.44, -80], "US|pittston": [41.33, -75.79], "US|pleasant hills": [40.34, -79.96], "US|plum": [40.5, -79.75], "US|plymouth meeting": [40.1, -75.27], "US|pottstown": [40.25, -75.65], "US|pottsville": [40.69, -76.2], "US|progress": [40.29, -76.83], "US|punxsutawney": [40.94, -78.97], "US|quakertown": [40.44, -75.34], "US|radnor": [40.05, -75.36], "US|richboro": [40.22, -75.01], "US|sanatoga": [40.25, -75.6], "US|sayre": [41.98, -76.52], "US|schlusser": [40.24, -77.18], "US|schuylkill haven": [40.63, -76.17], "US|scranton": [41.41, -75.66], "US|selinsgrove": [40.8, -76.86], "US|shamokin": [40.79, -76.56], "US|shillington": [40.31, -75.97], "US|shippensburg": [40.05, -77.52], "US|souderton": [40.31, -75.33], "US|south williamsport": [41.23, -77], "US|state college": [40.79, -77.86], "US|steelton": [40.24, -76.84], "US|stroudsburg": [40.99, -75.19], "US|sugarcreek": [41.42, -79.88], "US|swissvale": [40.42, -79.88], "US|tacony": [40.03, -75.04], "US|tamaqua": [40.8, -75.97], "US|trooper": [40.15, -75.4], "US|turtle creek": [40.41, -79.83], "US|upper saint clair": [40.34, -80.08], "US|vandergrift": [40.6, -79.56], "US|wescosville": [40.57, -75.55], "US|west mifflin": [40.36, -79.87], "US|west norriton": [40.13, -75.38], "US|west view": [40.52, -80.03], "US|whitehall township": [40.67, -75.5], "US|wilkes barre": [41.25, -75.88], "US|wilkinsburg": [40.44, -79.88], "US|williamsport": [41.24, -77], "US|willow grove": [40.14, -75.12], "US|wyndmoor": [40.08, -75.19], "US|wyomissing": [40.33, -75.97], "US|central falls": [41.89, -71.39], "US|coventry": [41.7, -71.68], "US|cranston": [41.78, -71.44], "US|cumberland hill": [41.97, -71.47], "US|east greenwich": [41.66, -71.46], "US|east providence": [41.81, -71.37], "US|narragansett": [41.45, -71.45], "US|north kingstown": [41.55, -71.47], "US|north providence": [41.85, -71.47], "US|north smithfield": [41.97, -71.55], "US|pawtucket": [41.88, -71.38], "US|providence": [41.82, -71.41], "US|tiverton": [41.63, -71.21], "US|west warwick": [41.7, -71.52], "US|westerly": [41.38, -71.83], "US|woonsocket": [42, -71.51], "US|brookings": [44.31, -96.8], "US|mitchell": [43.71, -98.03], "US|sioux falls": [43.55, -96.7], "US|vermillion": [42.78, -96.93], "US|yankton": [42.87, -97.4], "US|barre": [44.2, -72.5], "US|bennington": [42.88, -73.2], "US|brattleboro": [42.85, -72.56], "US|colchester": [44.54, -73.15], "US|essex junction": [44.49, -73.11], "US|middlebury village": [44.02, -73.17], "US|montpelier": [44.26, -72.58], "US|rutland": [43.61, -72.97], "US|saint johnsbury": [44.42, -72.02], "US|south burlington": [44.47, -73.17], "US|williston": [48.15, -103.62], "US|winooski": [44.49, -73.19], "US|allouez": [44.48, -88.02], "US|antigo": [45.14, -89.15], "US|appleton": [44.26, -88.42], "US|ashwaubenon": [44.48, -88.07], "US|baraboo": [43.47, -89.74], "US|beaver dam": [43.46, -88.84], "US|beloit": [42.51, -89.03], "US|brown deer": [43.16, -87.96], "US|caledonia": [42.81, -87.92], "US|cedarburg": [43.3, -87.99], "US|chippewa falls": [44.94, -91.39], "US|cudahy": [33.96, -118.19], "US|de forest": [43.25, -89.34], "US|de pere": [44.45, -88.06], "US|delafield": [43.06, -88.4], "US|delavan": [42.63, -88.64], "US|eau claire": [44.81, -91.5], "US|edgerton": [42.84, -89.07], "US|elm grove": [43.04, -88.08], "US|fond du lac": [43.78, -88.44], "US|fort atkinson": [42.93, -88.84], "US|fox point": [43.16, -87.9], "US|green bay": [44.52, -88.02], "US|greendale": [42.94, -88], "US|hales corners": [42.94, -88.05], "US|hartland": [43.11, -88.34], "US|holmen": [43.96, -91.26], "US|howard": [44.54, -88.09], "US|janesville": [42.68, -89.02], "US|kaukauna": [44.28, -88.27], "US|kenosha": [42.58, -87.82], "US|kimberly": [44.27, -88.34], "US|kronenwetter": [44.82, -89.59], "US|la crosse": [43.8, -91.24], "US|lake geneva": [42.59, -88.43], "US|lake hallie": [44.88, -91.44], "US|lake mills": [43.08, -88.91], "US|little chute": [44.28, -88.32], "US|manitowoc": [44.09, -87.66], "US|marinette": [45.1, -87.63], "US|mcfarland": [35.68, -119.23], "US|menasha": [44.2, -88.45], "US|menomonee falls": [43.18, -88.12], "US|menomonie": [44.88, -91.92], "US|mequon": [43.22, -88.03], "US|merrill": [45.18, -89.68], "US|milwaukee": [43.04, -87.91], "US|monona": [43.06, -89.33], "US|mount horeb": [43.01, -89.74], "US|mukwonago": [42.87, -88.33], "US|muskego": [42.91, -88.14], "US|neenah": [44.19, -88.46], "US|new berlin": [42.98, -88.11], "US|new richmond": [45.12, -92.54], "US|north fond du lac": [43.81, -88.48], "US|north la crosse": [43.85, -91.25], "US|oak creek": [42.89, -87.86], "US|oconomowoc": [43.11, -88.5], "US|onalaska": [43.88, -91.24], "US|oshkosh": [44.02, -88.54], "US|pewaukee": [43.08, -88.26], "US|platteville": [42.73, -90.48], "US|pleasant prairie": [42.55, -87.93], "US|plover": [44.46, -89.54], "US|prairie du chien": [43.05, -91.14], "US|racine": [42.73, -87.78], "US|reedsburg": [43.53, -90], "US|rhinelander": [45.64, -89.41], "US|rib mountain": [44.91, -89.68], "US|rice lake": [45.51, -91.74], "US|richland center": [43.33, -90.39], "US|ripon": [37.74, -121.12], "US|river falls": [44.86, -92.62], "US|rothschild": [44.89, -89.62], "US|shawano": [44.78, -88.61], "US|sheboygan": [43.75, -87.71], "US|sheboygan falls": [43.73, -87.82], "US|slinger": [43.33, -88.29], "US|somers": [42.64, -87.91], "US|south milwaukee": [42.91, -87.86], "US|stevens point": [44.52, -89.57], "US|sturgeon bay": [44.83, -87.38], "US|sturtevant": [42.7, -87.89], "US|suamico": [44.63, -88.04], "US|sun prairie": [43.18, -89.21], "US|superior": [46.72, -92.1], "US|sussex": [43.13, -88.22], "US|tichigan": [42.83, -88.2], "US|tomah": [43.98, -90.5], "US|twin lakes": [39.82, -105], "US|two rivers": [44.15, -87.57], "US|waukesha": [43.01, -88.23], "US|waunakee": [43.19, -89.46], "US|waupaca": [44.36, -89.09], "US|waupun": [43.63, -88.73], "US|wausau": [44.96, -89.63], "US|wauwatosa": [43.05, -88.01], "US|west allis": [43.02, -88.01], "US|west bend": [43.43, -88.18], "US|west salem": [43.9, -91.08], "US|whitefish bay": [43.11, -87.9], "US|whitewater": [42.83, -88.73], "US|wind lake": [42.83, -88.16], "US|wisconsin rapids": [44.38, -89.82], "US|weirton": [40.42, -80.59], "US|weirton heights": [40.41, -80.54], "US|ansonia": [41.35, -73.08], "US|bethel": [41.37, -73.41], "US|branford": [41.28, -72.82], "US|cheshire": [41.5, -72.9], "US|fillmore": [34.4, -118.92], "US|bisbee": [31.45, -109.93], "US|buckeye": [33.37, -112.58], "US|bullhead city": [35.15, -114.57], "US|camp verde": [34.56, -111.85], "US|casa grande": [32.88, -111.76], "US|casas adobes": [32.32, -111], "US|catalina": [32.51, -110.92], "US|catalina foothills": [32.3, -110.92], "US|cave creek": [33.83, -111.95], "US|chandler": [33.31, -111.84], "US|chino valley": [34.76, -112.45], "US|coolidge": [32.98, -111.52], "US|corona de tucson": [31.97, -110.78], "US|cottonwood": [34.74, -112.01], "US|deer valley": [33.68, -112.13], "US|drexel heights": [32.14, -111.03], "US|el mirage": [33.61, -112.32], "US|eloy": [32.76, -111.55], "US|flagstaff": [35.2, -111.65], "US|flowing wells": [32.29, -111.01], "US|fortuna foothills": [32.66, -114.41], "US|fountain hills": [33.61, -111.72], "US|gilbert": [33.35, -111.79], "US|globe": [33.39, -110.79], "US|gold camp": [33.29, -111.3], "US|goodyear": [33.44, -112.36], "US|guadalupe": [34.97, -120.57], "US|kayenta": [36.73, -110.25], "US|kingman": [35.19, -114.05], "US|lake havasu city": [34.48, -114.32], "US|laveen": [33.36, -112.17], "US|litchfield park": [33.49, -112.36], "US|marana": [32.44, -111.23], "US|maricopa": [33.06, -112.05], "US|maryvale": [33.5, -112.18], "US|mesa": [33.42, -111.82], "US|new river": [33.92, -112.14], "US|nogales": [31.34, -110.93], "US|oro valley": [32.39, -110.97], "US|page": [36.91, -111.46], "US|paradise valley": [33.53, -111.94], "US|paulden": [34.89, -112.47], "US|payson": [40.04, -111.73], "US|phoenix": [33.45, -112.07], "US|picture rocks": [32.35, -111.25], "US|prescott": [34.54, -112.47], "US|prescott valley": [34.61, -112.32], "US|queen creek": [33.25, -111.63], "US|rio rico": [31.47, -110.98], "US|safford": [32.83, -109.71], "US|sahuarita": [31.96, -110.96], "US|san luis": [32.49, -114.78], "US|scottsdale": [33.51, -111.9], "US|sedona": [34.87, -111.76], "US|show low": [34.25, -110.03], "US|sierra vista": [31.55, -110.3], "US|snowflake": [34.51, -110.08], "US|somerton": [32.6, -114.71], "US|south tucson": [32.2, -110.97], "US|sun city": [33.6, -112.27], "US|sun city west": [33.66, -112.34], "US|sun lakes": [33.21, -111.88], "US|surprise": [33.63, -112.33], "US|tanque verde": [32.25, -110.74], "US|tempe": [33.41, -111.91], "US|tempe junction": [33.41, -111.94], "US|three points": [32.08, -111.31], "US|tolleson": [33.45, -112.26], "US|tuba city": [36.13, -111.24], "US|tucson": [32.22, -110.93], "US|tucson estates": [32.19, -111.09], "US|vail": [32.05, -110.71], "US|wickenburg": [33.97, -112.73], "US|williamson": [34.69, -112.54], "US|youngtown": [33.59, -112.3], "US|yuma": [32.73, -114.62], "US|adelanto": [34.58, -117.41], "US|agoura": [34.14, -118.74], "US|agoura hills": [34.14, -118.77], "US|alameda": [37.77, -122.26], "US|alhambra": [33.5, -112.13], "US|aliso viejo": [33.57, -117.73], "US|alondra park": [33.89, -118.33], "US|alpine": [32.84, -116.77], "US|alta sierra": [35.73, -118.55], "US|altadena": [34.19, -118.13], "US|alum rock": [37.37, -121.83], "US|american canyon": [38.17, -122.26], "US|anaheim": [33.84, -117.91], "US|antelope": [38.71, -121.33], "US|aptos": [36.98, -121.9], "US|arroyo grande": [35.12, -120.59], "US|artesia": [33.87, -118.08], "US|arvin": [35.21, -118.83], "US|atascadero": [35.49, -120.67], "US|atherton": [37.46, -122.2], "US|atwater": [37.35, -120.61], "US|august": [37.98, -121.26], "US|avenal": [36, -120.13], "US|avocado heights": [34.04, -117.99], "US|azusa": [34.13, -117.91], "US|bakersfield": [35.37, -119.02], "US|baldwin park": [34.09, -117.96], "US|banning": [33.93, -116.88], "US|barstow": [34.9, -117.02], "US|barstow heights": [34.87, -117.06], "US|bay point": [38.03, -121.96], "US|bear valley springs": [35.16, -118.63], "US|bell": [33.98, -118.19], "US|bell gardens": [33.97, -118.15], "US|bellflower": [33.88, -118.12], "US|ben lomond": [37.09, -122.09], "US|benicia": [38.05, -122.16], "US|bermuda dunes": [33.74, -116.29], "US|big bear city": [34.26, -116.85], "US|big bear lake": [34.24, -116.91], "US|blackhawk": [37.82, -121.91], "US|blythe": [33.61, -114.6], "US|bonita": [32.66, -117.03], "US|bostonia": [32.81, -116.94], "US|boyle heights": [34.03, -118.21], "US|boyes hot springs": [38.31, -122.48], "US|brawley": [32.98, -115.53], "US|brea": [33.92, -117.9], "US|buellton": [34.61, -120.19], "US|buena park": [33.87, -118], "US|burlingame": [37.58, -122.37], "US|calabasas": [34.16, -118.64], "US|calexico": [32.68, -115.5], "US|california city": [35.13, -117.99], "US|calipatria": [33.13, -115.51], "US|calistoga": [38.58, -122.58], "US|calimesa": [34, -117.06], "US|camarillo": [34.22, -119.04], "US|cambria": [35.56, -121.08], "US|canoga park": [34.2, -118.6], "US|capitola": [36.98, -121.95], "US|carlsbad": [33.16, -117.35], "US|carmichael": [38.62, -121.33], "US|carpinteria": [34.4, -119.52], "US|carson": [33.83, -118.28], "US|castaic": [34.49, -118.62], "US|castro valley": [37.69, -122.09], "US|castroville": [36.77, -121.76], "US|cathedral city": [33.78, -116.47], "US|ceres": [37.59, -120.96], "US|century city": [34.06, -118.42], "US|cerritos": [33.86, -118.06], "US|charter oak": [34.1, -117.85], "US|chatsworth": [34.26, -118.6], "US|cherry valley": [33.97, -116.98], "US|cherryland": [37.68, -122.1], "US|chico": [39.73, -121.84], "US|chino": [34.01, -117.69], "US|chino hills": [33.99, -117.76], "US|chowchilla": [37.12, -120.26], "US|chula vista": [32.64, -117.08], "US|citrus": [34.12, -117.89], "US|citrus heights": [38.71, -121.28], "US|clearlake": [38.96, -122.63], "US|cloverdale": [38.81, -123.02], "US|clovis": [36.83, -119.7], "US|coachella": [33.68, -116.17], "US|coalinga": [36.14, -120.36], "US|colton": [34.07, -117.31], "US|colusa": [39.21, -122.01], "US|compton": [33.9, -118.22], "US|coronado": [32.69, -117.18], "US|corte madera": [37.93, -122.53], "US|costa mesa": [33.64, -117.92], "US|cotati": [38.33, -122.71], "US|coto de caza": [33.6, -117.59], "US|covina": [34.09, -117.89], "US|crestline": [34.24, -117.29], "US|culver city": [34.02, -118.4], "US|cupertino": [37.32, -122.03], "US|daly city": [37.71, -122.46], "US|dana point": [33.47, -117.7], "US|davis": [38.54, -121.74], "US|del aire": [33.92, -118.37], "US|delhi": [37.43, -120.78], "US|desert hot springs": [33.96, -116.5], "US|diamond bar": [34.03, -117.81], "US|diamond springs": [38.69, -120.81], "US|dinuba": [36.54, -119.39], "US|discovery bay": [37.91, -121.6], "US|dos palos": [36.99, -120.63], "US|downey": [33.94, -118.13], "US|duarte": [34.14, -117.98], "US|earlimart": [35.88, -119.27], "US|east rancho dominguez": [33.9, -118.2], "US|east foothills": [37.38, -121.82], "US|east hemet": [33.74, -116.94], "US|east la mirada": [33.92, -117.99], "US|east los angeles": [34.02, -118.17], "US|east palo alto": [37.47, -122.14], "US|east pasadena": [34.14, -118.07], "US|east porterville": [36.06, -118.98], "US|east san gabriel": [34.09, -118.09], "US|el cajon": [32.79, -116.96], "US|el centro": [32.79, -115.56], "US|el cerrito": [37.92, -122.31], "US|el cerrito corona": [33.84, -117.52], "US|el dorado hills": [38.69, -121.08], "US|el granada": [37.5, -122.47], "US|el monte": [34.07, -118.03], "US|el rio": [34.24, -119.16], "US|el segundo": [33.92, -118.42], "US|el sobrante": [37.98, -122.3], "US|elk grove": [38.41, -121.37], "US|elverta": [38.71, -121.46], "US|emeryville": [37.83, -122.29], "US|encinitas": [33.04, -117.29], "US|encino": [34.16, -118.5], "US|escalon": [37.8, -121], "US|escondido": [33.12, -117.09], "US|eucalyptus hills": [32.88, -116.95], "US|fallbrook": [33.38, -117.25], "US|farmersville": [36.3, -119.21], "US|firebaugh": [36.86, -120.46], "US|florin": [38.5, -121.41], "US|fontana": [34.09, -117.44], "US|foothill farms": [38.68, -121.35], "US|foothill ranch": [33.69, -117.66], "US|fort bragg": [35.14, -79.01], "US|fort irwin": [35.26, -116.68], "US|foster city": [37.56, -122.27], "US|fountain valley": [33.71, -117.95], "US|fowler": [36.63, -119.68], "US|galt": [38.25, -121.3], "US|garden acres": [37.96, -121.23], "US|garden grove": [33.77, -117.94], "US|gardena": [33.89, -118.31], "US|garnet": [33.9, -116.55], "US|gilroy": [37.01, -121.57], "US|glen avon": [34.01, -117.48], "US|glendora": [34.14, -117.87], "US|gold river": [38.63, -121.25], "US|golden hills": [35.14, -118.49], "US|goleta": [34.44, -119.83], "US|good hope": [33.76, -117.27], "US|grand terrace": [34.03, -117.31], "US|granite bay": [38.76, -121.16], "US|grass valley": [39.22, -121.06], "US|greenacres": [35.38, -119.11], "US|gridley": [39.36, -121.69], "US|grover beach": [35.12, -120.62], "US|gustine": [37.26, -121], "US|hacienda heights": [33.99, -117.97], "US|half moon bay": [37.46, -122.43], "US|hanford": [36.33, -119.65], "US|hawaiian gardens": [33.83, -118.07], "US|hayward": [37.67, -122.08], "US|healdsburg": [38.61, -122.87], "US|hemet": [33.75, -116.97], "US|hercules": [38.02, -122.29], "US|hermosa beach": [33.86, -118.4], "US|hesperia": [34.43, -117.3], "US|hidden valley lake": [38.81, -122.56], "US|hollister": [36.85, -121.4], "US|holtville": [32.81, -115.38], "US|home gardens": [33.88, -117.52], "US|homeland": [33.74, -117.11], "US|hughson": [37.6, -120.87], "US|huntington beach": [33.66, -118], "US|huntington park": [33.98, -118.23], "US|imperial": [32.85, -115.57], "US|imperial beach": [32.58, -117.11], "US|indian wells": [33.72, -116.34], "US|indio": [33.72, -116.22], "US|inglewood": [33.96, -118.35], "US|interlaken": [36.95, -121.73], "US|ione": [38.35, -120.93], "US|irvine": [33.67, -117.82], "US|isla vista": [34.41, -119.86], "US|jamul": [32.72, -116.88], "US|joshua tree": [34.13, -116.31], "US|kentfield": [37.95, -122.56], "US|kerman": [36.72, -120.06], "US|keyes": [37.56, -120.92], "US|king city": [36.21, -121.13], "US|kingsburg": [36.51, -119.55], "US|koreatown": [34.06, -118.3], "US|la canada flintridge": [34.2, -118.19], "US|la habra": [33.93, -117.95], "US|la habra heights": [33.96, -117.95], "US|la jolla": [32.85, -117.27], "US|la mesa": [32.77, -117.02], "US|la mirada": [33.92, -118.01], "US|la palma": [33.85, -118.05], "US|la presa": [32.71, -117], "US|la puente": [34.02, -117.95], "US|la quinta": [33.66, -116.31], "US|la riviera": [38.57, -121.36], "US|la verne": [34.1, -117.77], "US|ladera heights": [33.99, -118.38], "US|ladera ranch": [33.57, -117.64], "US|laguna": [38.42, -121.42], "US|laguna beach": [33.54, -117.78], "US|laguna hills": [33.61, -117.71], "US|laguna niguel": [33.52, -117.71], "US|laguna woods": [33.61, -117.73], "US|lake arrowhead": [34.25, -117.19], "US|lake elsinore": [33.67, -117.33], "US|lake los angeles": [34.61, -117.83], "US|lakeland village": [33.64, -117.34], "US|lamont": [35.26, -118.91], "US|larkspur": [37.93, -122.54], "US|las flores": [34.04, -118.64], "US|lathrop": [37.82, -121.28], "US|lawndale": [33.89, -118.35], "US|lemon grove": [32.74, -117.03], "US|lemoore": [36.3, -119.78], "US|lennox": [33.94, -118.35], "US|linda": [39.13, -121.55], "US|lindsay": [36.2, -119.09], "US|livermore": [37.68, -121.77], "US|loma linda": [34.05, -117.26], "US|lomita": [33.79, -118.32], "US|lompoc": [34.64, -120.46], "US|loomis": [38.82, -121.19], "US|los alamitos": [33.8, -118.07], "US|los altos": [37.39, -122.11], "US|los altos hills": [37.38, -122.14], "US|los angeles": [34.05, -118.24], "US|los banos": [37.06, -120.85], "US|los gatos": [37.23, -121.97], "US|los osos": [35.31, -120.83], "US|los serranos": [33.97, -117.71], "US|lucerne valley": [34.44, -116.97], "US|madera": [36.96, -120.06], "US|madera acres": [37.02, -120.07], "US|magalia": [39.81, -121.58], "US|malibu": [34.03, -118.78], "US|mammoth lakes": [37.65, -118.97], "US|manhattan beach": [33.88, -118.41], "US|manteca": [37.8, -121.22], "US|marina": [36.68, -121.8], "US|marina del rey": [33.98, -118.45], "US|mayflower village": [34.12, -118.01], "US|mead valley": [33.83, -117.3], "US|mecca": [33.57, -116.08], "US|menifee": [33.73, -117.15], "US|menlo park": [37.45, -122.18], "US|mentone": [34.07, -117.13], "US|merced": [37.3, -120.48], "US|midway city": [33.74, -117.99], "US|mill valley": [37.91, -122.54], "US|millbrae": [37.6, -122.39], "US|milpitas": [37.43, -121.91], "US|jurupa valley": [33.99, -117.52], "US|mira mesa": [32.92, -117.14], "US|mira monte": [34.43, -119.29], "US|mission district": [37.76, -122.42], "US|mission viejo": [33.6, -117.67], "US|modesto": [37.64, -121], "US|monrovia": [34.15, -118], "US|montebello": [34.01, -118.11], "US|montecito": [34.44, -119.63], "US|monterey": [36.6, -121.89], "US|monterey park": [34.06, -118.12], "US|moorpark": [34.29, -118.88], "US|moraga": [37.83, -122.13], "US|moreno valley": [33.94, -117.23], "US|morgan hill": [37.13, -121.65], "US|morro bay": [35.37, -120.85], "US|mountain house": [37.78, -121.54], "US|mountain view": [37.39, -122.08], "US|murrieta": [33.55, -117.21], "US|muscoy": [34.15, -117.34], "US|napa": [38.3, -122.29], "US|national city": [32.68, -117.1], "US|newman": [37.31, -121.02], "US|newport beach": [33.62, -117.93], "US|nipomo": [35.04, -120.48], "US|norco": [33.93, -117.55], "US|north auburn": [38.93, -121.08], "US|north fair oaks": [37.47, -122.2], "US|north highlands": [38.69, -121.37], "US|north hollywood": [34.17, -118.38], "US|novato": [38.11, -122.57], "US|nuevo": [33.8, -117.15], "US|oak hills": [45.54, -122.84], "US|oakley": [38, -121.71], "US|oasis": [33.47, -116.1], "US|oceano": [35.1, -120.61], "US|oildale": [35.42, -119.02], "US|ojai": [34.45, -119.24], "US|olivehurst": [39.1, -121.55], "US|orange cove": [36.62, -119.31], "US|orangevale": [38.68, -121.23], "US|orcutt": [34.87, -120.44], "US|orinda": [37.88, -122.18], "US|orland": [39.75, -122.2], "US|orosi": [36.54, -119.29], "US|oroville": [39.51, -121.56], "US|oxnard": [34.2, -119.18], "US|pacifica": [37.61, -122.49], "US|pacific grove": [36.62, -121.92], "US|palermo": [39.44, -121.54], "US|palm desert": [33.72, -116.38], "US|palmdale": [34.58, -118.12], "US|palo alto": [37.44, -122.14], "US|palos verdes estates": [33.8, -118.39], "US|paradise": [36.1, -115.15], "US|paramount": [33.89, -118.16], "US|parkway": [38.5, -121.46], "US|parlier": [36.61, -119.53], "US|paso robles": [35.63, -120.69], "US|pedley": [33.98, -117.48], "US|perris": [33.78, -117.23], "US|petaluma": [38.23, -122.64], "US|phelan": [34.43, -117.57], "US|pico rivera": [33.98, -118.1], "US|pinole": [38, -122.3], "US|pismo beach": [35.14, -120.64], "US|pinon hills": [34.43, -117.65], "US|placentia": [33.87, -117.87], "US|placerville": [38.73, -120.8], "US|plumas lake": [39.02, -121.56], "US|pollock pines": [38.76, -120.59], "US|port hueneme": [34.15, -119.2], "US|portola hills": [33.68, -117.63], "US|porterville": [36.07, -119.02], "US|poway": [32.96, -117.04], "US|prunedale": [36.78, -121.67], "US|quartz hill": [34.65, -118.22], "US|ramona": [33.04, -116.87], "US|rancho cordova": [38.59, -121.3], "US|rancho cucamonga": [34.11, -117.59], "US|rancho mirage": [33.74, -116.41], "US|rancho murieta": [38.5, -121.09], "US|rancho palos verdes": [33.74, -118.39], "US|rancho penasquitos": [32.96, -117.12], "US|rancho san diego": [32.75, -116.94], "US|rancho santa margarita": [33.64, -117.6], "US|redlands": [34.06, -117.18], "US|redondo beach": [33.85, -118.39], "US|redwood city": [37.49, -122.24], "US|redwood shores": [37.53, -122.25], "US|reedley": [36.6, -119.45], "US|rialto": [34.11, -117.37], "US|ridgecrest": [35.62, -117.67], "US|rio del mar": [36.97, -121.9], "US|rio linda": [38.69, -121.45], "US|riverbank": [37.74, -120.94], "US|rocklin": [38.79, -121.24], "US|rodeo": [38.03, -122.27], "US|rohnert park": [38.34, -122.7], "US|rolling hills estates": [33.79, -118.36], "US|rosamond": [34.86, -118.16], "US|rosemead": [34.08, -118.07], "US|rosemont": [38.55, -121.36], "US|rowland heights": [33.98, -117.91], "US|rubidoux": [34, -117.41], "US|sacramento": [38.58, -121.49], "US|saint helena": [38.51, -122.47], "US|salida": [37.71, -121.08], "US|salinas": [36.68, -121.66], "US|san anselmo": [37.97, -122.56], "US|san bernardino": [34.11, -117.29], "US|san bruno": [37.63, -122.41], "US|san carlos": [37.51, -122.26], "US|san clemente": [33.43, -117.61], "US|san diego": [32.72, -117.16], "US|san diego country estates": [33.01, -116.78], "US|san dimas": [34.11, -117.81], "US|san fernando": [34.28, -118.44], "US|san francisco": [37.77, -122.42], "US|san gabriel": [34.1, -118.11], "US|san jacinto": [33.78, -116.96], "US|san jose": [37.34, -121.89], "US|san juan capistrano": [33.5, -117.66], "US|san leandro": [37.72, -122.16], "US|san lorenzo": [37.68, -122.12], "US|san luis obispo": [35.28, -120.66], "US|san marino": [34.12, -118.11], "US|san martin": [37.08, -121.61], "US|san mateo": [37.56, -122.33], "US|san pablo": [37.96, -122.35], "US|san pedro": [33.74, -118.29], "US|san rafael": [37.97, -122.53], "US|san ramon": [37.78, -121.98], "US|santa ana": [33.75, -117.87], "US|santa barbara": [34.42, -119.7], "US|santa clara": [37.35, -121.96], "US|santa clarita": [34.39, -118.54], "US|santa cruz": [36.97, -122.03], "US|santa fe springs": [33.95, -118.09], "US|santa maria": [34.95, -120.44], "US|santa monica": [34.02, -118.49], "US|santa paula": [34.35, -119.06], "US|santa rosa": [38.44, -122.71], "US|santee": [32.84, -116.97], "US|saranap": [37.88, -122.08], "US|saratoga": [37.26, -122.02], "US|sausalito": [37.86, -122.49], "US|scotts valley": [37.05, -122.01], "US|seal beach": [33.74, -118.1], "US|sebastopol": [38.4, -122.82], "US|shadow hills": [34.26, -118.35], "US|shafter": [35.5, -119.27], "US|sherman oaks": [34.15, -118.45], "US|sierra madre": [34.16, -118.05], "US|signal hill": [33.8, -118.17], "US|simi valley": [34.27, -118.78], "US|solana beach": [32.99, -117.27], "US|soledad": [36.42, -121.33], "US|solvang": [34.6, -120.14], "US|sonoma": [38.29, -122.46], "US|soquel": [36.99, -121.96], "US|sorrento valley": [32.9, -117.19], "US|south el monte": [34.05, -118.05], "US|south lake tahoe": [38.93, -119.98], "US|south oroville": [39.5, -121.55], "US|south san francisco": [37.65, -122.41], "US|south san gabriel": [34.05, -118.09], "US|south san jose hills": [34.01, -117.9], "US|south whittier": [33.95, -118.04], "US|south yuba city": [39.12, -121.64], "US|stanford": [37.42, -122.17], "US|stanton": [33.8, -117.99], "US|stockton": [37.96, -121.29], "US|strawberry": [37.9, -122.51], "US|studio city": [34.15, -118.4], "US|suisun": [38.24, -122.04], "US|sunland": [34.27, -118.3], "US|sunnyslope": [34.01, -117.43], "US|taft": [35.14, -119.46], "US|tamalpais valley": [37.88, -122.55], "US|tara hills": [37.99, -122.32], "US|tehachapi": [35.13, -118.45], "US|temecula": [33.49, -117.15], "US|temple city": [34.11, -118.06], "US|thermalito": [39.51, -121.59], "US|thousand oaks": [34.17, -118.84], "US|thousand palms": [33.82, -116.39], "US|tiburon": [37.87, -122.46], "US|tierra buena": [39.15, -121.67], "US|topanga": [34.09, -118.6], "US|torrance": [33.84, -118.34], "US|tracy": [37.74, -121.43], "US|truckee": [39.33, -120.18], "US|tujunga": [34.25, -118.29], "US|tulare": [36.21, -119.35], "US|turlock": [37.49, -120.85], "US|tustin": [33.75, -117.83], "US|north tustin": [33.76, -117.79], "US|twentynine palms": [34.14, -116.05], "US|ukiah": [39.15, -123.21], "US|upland": [34.1, -117.65], "US|vacaville": [38.36, -121.99], "US|valencia": [34.44, -118.61], "US|valinda": [34.05, -117.94], "US|valle vista": [33.75, -116.89], "US|vallejo": [38.1, -122.26], "US|van nuys": [34.19, -118.45], "US|vandenberg village": [34.71, -120.47], "US|ventura": [34.28, -119.29], "US|victorville": [34.54, -117.29], "US|vincent": [34.5, -118.12], "US|visalia": [36.33, -119.29], "US|vista": [33.2, -117.24], "US|waldon": [37.93, -122.06], "US|walnut": [34.02, -117.87], "US|walnut creek": [37.91, -122.06], "US|walnut park": [33.97, -118.23], "US|watsonville": [36.91, -121.76], "US|west athens": [33.92, -118.3], "US|west carson": [33.82, -118.29], "US|west rancho dominguez": [33.89, -118.27], "US|west covina": [34.07, -117.94], "US|west puente valley": [34.05, -117.97], "US|west sacramento": [38.58, -121.53], "US|westlake village": [34.15, -118.81], "US|whittier": [33.98, -118.03], "US|wildomar": [33.6, -117.28], "US|williams": [39.15, -122.15], "US|willows": [39.52, -122.19], "US|winters": [38.52, -121.97], "US|winter gardens": [32.83, -116.93], "US|winton": [37.39, -120.61], "US|woodcrest": [33.88, -117.36], "US|woodlake": [36.41, -119.1], "US|woodland": [38.68, -121.77], "US|woodland hills": [34.17, -118.61], "US|yorba linda": [33.89, -117.81], "US|yuba city": [39.14, -121.62], "US|yucaipa": [34.03, -117.04], "US|yucca valley": [34.11, -116.43], "US|alamosa": [37.47, -105.87], "US|applewood": [39.76, -105.16], "US|arvada": [39.8, -105.09], "US|aspen": [39.19, -106.82], "US|black forest": [39.01, -104.7], "US|broomfield": [39.92, -105.09], "US|canon city": [38.44, -105.24], "US|castle rock": [39.37, -104.86], "US|castlewood": [39.58, -104.9], "US|centennial": [39.58, -104.88], "US|cherry hills village": [39.64, -104.96], "US|cimarron hills": [38.86, -104.7], "US|colorado springs": [38.83, -104.82], "US|columbine": [39.59, -105.07], "US|commerce city": [39.81, -104.93], "US|cortez": [37.35, -108.59], "US|delta": [38.74, -108.07], "US|denver": [39.74, -104.98], "US|durango": [37.28, -107.88], "US|eagle": [43.7, -116.35], "US|edwards": [39.64, -106.59], "US|evergreen": [39.63, -105.32], "US|federal heights": [39.85, -105], "US|fort carson": [38.74, -104.79], "US|fountain": [38.68, -104.7], "US|fruita": [39.16, -108.73], "US|fruitvale": [39.08, -108.5], "US|gleneagle": [39.05, -104.82], "US|glenwood springs": [39.55, -107.32], "US|golden": [39.76, -105.22], "US|grand junction": [39.06, -108.55], "US|greenwood village": [39.62, -104.95], "US|gunnison": [38.55, -106.93], "US|gypsum": [39.65, -106.95], "US|highlands ranch": [39.55, -104.97], "US|ken caryl": [39.58, -105.11], "US|la junta": [37.99, -103.54], "US|lamar": [38.09, -102.62], "US|littleton": [39.61, -105.02], "US|lone tree": [39.55, -104.89], "US|manitou springs": [38.86, -104.92], "US|monument": [39.09, -104.87], "US|northglenn": [39.89, -104.99], "US|orchard mesa": [39.04, -108.55], "US|pueblo": [38.25, -104.61], "US|pueblo west": [38.35, -104.72], "US|rifle": [39.53, -107.78], "US|roxborough park": [39.47, -105.09], "US|sheridan": [44.8, -106.96], "US|sherrelwood": [39.84, -105], "US|southglenn": [39.59, -104.95], "US|stonegate": [39.53, -104.8], "US|stratmoor": [38.77, -104.78], "US|the pinery": [39.46, -104.73], "US|thornton": [39.87, -104.97], "US|trinidad": [37.17, -104.5], "US|welby": [39.84, -104.96], "US|wheat ridge": [39.77, -105.08], "US|woodmoor": [39.1, -104.85], "US|colby": [39.4, -101.05], "US|dodge city": [37.75, -100.02], "US|liberal": [37.04, -100.92], "US|ulysses": [37.58, -101.36], "US|alamogordo": [32.9, -105.96], "US|albuquerque": [35.08, -106.65], "US|anthony": [32, -106.61], "US|aztec": [36.82, -107.99], "US|belen": [34.66, -106.78], "US|bernalillo": [35.3, -106.55], "US|chaparral": [32.02, -106.39], "US|corrales": [35.24, -106.61], "US|deming": [32.27, -107.76], "US|eldorado at santa fe": [35.53, -105.93], "US|espanola": [35.99, -106.08], "US|gallup": [35.53, -108.74], "US|grants": [35.15, -107.85], "US|hobbs": [32.7, -103.14], "US|las cruces": [32.31, -106.78], "US|las vegas": [36.17, -115.14], "US|lee acres": [35.15, -106.65], "US|los alamos": [35.89, -106.31], "US|los chavez": [34.73, -106.76], "US|los lunas": [34.81, -106.73], "US|los ranchos de albuquerque": [35.16, -106.64], "US|lovington": [32.94, -103.35], "US|north valley": [35.17, -106.62], "US|portales": [34.19, -103.33], "US|raton": [36.9, -104.44], "US|rio rancho": [35.23, -106.66], "US|ruidoso": [33.33, -105.67], "US|shiprock": [36.79, -108.69], "US|silver city": [32.77, -108.28], "US|socorro": [31.65, -106.3], "US|south valley": [35.01, -106.68], "US|sunland park": [31.8, -106.58], "US|taos": [36.41, -105.57], "US|truth or consequences": [33.13, -107.25], "US|tucumcari": [35.17, -103.73], "US|white rock": [35.83, -106.2], "US|zuni pueblo": [35.07, -108.85], "US|boulder city": [35.98, -114.83], "US|carson city": [39.16, -119.77], "US|cold springs": [39.68, -119.98], "US|fallon": [39.47, -118.78], "US|fernley": [39.61, -119.25], "US|gardnerville": [38.94, -119.75], "US|gardnerville ranchos": [38.89, -119.74], "US|incline village": [39.25, -119.97], "US|johnson lane": [39.05, -119.72], "US|laughlin": [35.17, -114.57], "US|lemmon valley": [39.64, -119.84], "US|moapa valley": [36.58, -114.47], "US|north las vegas": [36.2, -115.12], "US|pahrump": [36.21, -115.98], "US|reno": [39.53, -119.81], "US|spanish springs": [39.65, -119.71], "US|sparks": [39.53, -119.75], "US|sun valley": [39.6, -119.78], "US|sunrise manor": [36.21, -115.07], "US|whitney": [36.1, -115.04], "US|guymon": [36.68, -101.48], "US|amarillo": [35.22, -101.83], "US|andrews": [32.32, -102.55], "US|big spring": [32.25, -101.48], "US|borger": [35.67, -101.4], "US|brownfield": [33.18, -102.27], "US|canutillo": [31.91, -106.6], "US|canyon": [34.98, -101.92], "US|childress": [34.43, -100.2], "US|dalhart": [36.06, -102.51], "US|del rio": [29.36, -100.9], "US|dumas": [35.87, -101.97], "US|eagle pass": [28.71, -100.5], "US|eidson road": [28.68, -100.49], "US|el paso": [31.76, -106.49], "US|fabens": [31.5, -106.16], "US|fort stockton": [30.89, -102.88], "US|hereford": [34.82, -102.4], "US|homestead meadows north": [31.85, -106.17], "US|homestead meadows south": [31.81, -106.16], "US|horizon city": [31.69, -106.21], "US|kermit": [31.86, -103.09], "US|lamesa": [32.74, -101.95], "US|levelland": [33.59, -102.38], "US|littlefield": [33.92, -102.32], "US|lubbock": [33.58, -101.86], "US|monahans": [31.59, -102.89], "US|muleshoe": [34.23, -102.72], "US|pampa": [35.54, -100.96], "US|pecos": [31.42, -103.49], "US|perryton": [36.4, -100.8], "US|post": [33.19, -101.38], "US|san angelo": [31.46, -100.44], "US|san elizario": [31.59, -106.27], "US|slaton": [33.44, -101.64], "US|snyder": [32.72, -100.92], "US|socorro mission number 1 colonia": [31.64, -106.29], "US|west odessa": [31.84, -102.5], "US|cedar city": [37.68, -113.06], "US|enoch": [37.77, -113.02], "US|ephraim": [39.36, -111.59], "US|ivins": [37.17, -113.68], "US|moab": [38.57, -109.55], "US|nephi": [39.71, -111.84], "US|price": [39.6, -110.81], "US|saint george": [37.1, -113.58], "US|santaquin": [39.98, -111.79], "US|west sedona": [34.87, -111.81], "US|indian hills": [39.09, -119.78], "US|anthem": [33.87, -112.15], "US|apache junction": [33.42, -111.55], "US|arizona city": [32.76, -111.67], "US|avra valley": [32.44, -111.32], "US|ahwatukee foothills": [33.34, -111.98], "US|big park": [34.78, -111.76], "US|rathdrum": [47.81, -116.9], "US|juneau": [58.3, -134.42], "US|ketchikan": [55.34, -131.65], "US|little cottonwood creek valley": [40.6, -111.83], "US|lea hill": [47.33, -122.18], "US|sitka": [57.05, -135.33], "US|arcata": [40.87, -124.08], "US|crescent city": [41.76, -124.2], "US|fortuna": [40.6, -124.16], "US|mckinleyville": [40.95, -124.1], "US|red bluff": [40.18, -122.24], "US|redding": [40.59, -122.39], "US|shasta lake": [40.68, -122.37], "US|susanville": [40.42, -120.65], "US|yreka": [41.74, -122.63], "US|berthoud": [40.31, -105.08], "US|boulder": [40.01, -105.27], "US|brush": [40.26, -103.62], "US|craig": [40.52, -107.55], "US|estes park": [40.38, -105.52], "US|firestone": [40.11, -104.94], "US|fort collins": [40.59, -105.08], "US|fort lupton": [40.08, -104.81], "US|fort morgan": [40.25, -103.8], "US|greeley": [40.42, -104.71], "US|lochbuie": [40.01, -104.72], "US|longmont": [40.17, -105.1], "US|milliken": [40.33, -104.86], "US|steamboat springs": [40.48, -106.83], "US|ammon": [43.47, -111.97], "US|blackfoot": [43.19, -112.34], "US|boise": [43.61, -116.2], "US|burley": [42.54, -113.79], "US|chubbuck": [42.92, -112.47], "US|coeur d alene": [47.68, -116.78], "US|emmett": [43.87, -116.5], "US|hailey": [43.52, -114.32], "US|hayden": [47.77, -116.79], "US|idaho falls": [43.47, -112.03], "US|jerome": [42.72, -114.52], "US|kuna": [43.49, -116.42], "US|lewiston orchards": [46.38, -116.98], "US|moscow": [46.73, -117], "US|nampa": [43.54, -116.56], "US|payette": [44.08, -116.93], "US|pocatello": [42.87, -112.45], "US|post falls": [47.72, -116.95], "US|preston": [42.1, -111.88], "US|rexburg": [43.83, -111.79], "US|rupert": [42.62, -113.68], "US|sandpoint": [48.28, -116.55], "US|star": [43.69, -116.49], "US|twin falls": [42.56, -114.46], "US|weiser": [44.25, -116.97], "US|anaconda": [46.13, -112.94], "US|belgrade": [45.78, -111.18], "US|billings": [45.78, -108.5], "US|bozeman": [45.68, -111.04], "US|butte": [46, -112.53], "US|columbia falls": [48.37, -114.18], "US|glendive": [47.11, -104.71], "US|havre": [48.55, -109.68], "US|kalispell": [48.2, -114.31], "US|lockwood": [45.82, -108.41], "US|miles city": [46.41, -105.84], "US|missoula": [46.87, -113.99], "US|orchard homes": [46.86, -114.05], "US|whitefish": [48.41, -114.34], "US|bismarck": [46.81, -100.78], "US|mandan": [46.83, -100.89], "US|minot": [48.23, -101.3], "US|watford city": [47.8, -103.28], "US|chadron": [42.83, -103], "US|gering": [41.83, -103.66], "US|mccook": [40.2, -100.63], "US|north platte": [41.12, -100.77], "US|scottsbluff": [41.87, -103.67], "US|elko": [40.83, -115.76], "US|spring creek": [40.73, -115.59], "US|winnemucca": [40.97, -117.74], "US|aloha": [45.49, -122.87], "US|altamont": [42.21, -121.74], "US|baker city": [44.77, -117.83], "US|beaverton": [45.49, -122.8], "US|bend": [44.06, -121.32], "US|canby": [45.26, -122.69], "US|cedar hills": [40.41, -111.76], "US|cedar mill": [45.52, -122.81], "US|central point": [42.38, -122.92], "US|clackamas": [45.41, -122.57], "US|coos bay": [43.37, -124.22], "US|corvallis": [44.56, -123.26], "US|creswell": [43.92, -123.02], "US|deschutes river woods": [43.99, -121.36], "US|eagle point": [42.47, -122.8], "US|eugene": [44.05, -123.09], "US|forest grove": [45.52, -123.11], "US|grants pass": [42.44, -123.33], "US|gresham": [45.5, -122.43], "US|happy valley": [45.45, -122.53], "US|hayesville": [44.99, -122.98], "US|hermiston": [45.84, -119.29], "US|hood river": [45.71, -121.52], "US|jennings lodge": [45.39, -122.61], "US|keizer": [44.99, -123.03], "US|klamath falls": [42.22, -121.78], "US|la grande": [45.32, -118.09], "US|lake oswego": [45.42, -122.67], "US|lents": [45.48, -122.57], "US|lincoln city": [44.96, -124.02], "US|madras": [44.63, -121.13], "US|milton freewater": [45.93, -118.39], "US|milwaukie": [45.45, -122.64], "US|molalla": [45.15, -122.58], "US|newberg": [45.3, -122.97], "US|north bend": [43.41, -124.22], "US|north portland": [45.61, -122.7], "US|oregon city": [45.36, -122.61], "US|pendleton": [45.67, -118.79], "US|prineville": [44.3, -120.83], "US|raleigh hills": [45.48, -122.76], "US|redmond": [47.67, -122.12], "US|rockcreek": [45.55, -122.88], "US|roseburg": [43.22, -123.34], "US|saint helens": [45.86, -122.81], "US|sandy": [40.59, -111.88], "US|scappoose": [45.75, -122.88], "US|silverton": [45.01, -122.78], "US|stayton": [44.8, -122.79], "US|sutherlin": [43.39, -123.31], "US|sweet home": [44.4, -122.74], "US|talent": [42.25, -122.79], "US|the dalles": [45.59, -121.18], "US|tigard": [45.43, -122.77], "US|troutdale": [45.54, -122.39], "US|tualatin": [45.38, -122.76], "US|umatilla": [45.92, -119.34], "US|west linn": [45.37, -122.61], "US|west slope": [45.5, -122.76], "US|white city": [42.44, -122.86], "US|wilsonville": [45.3, -122.77], "US|woodburn": [45.14, -122.86], "US|belle fourche": [44.67, -103.85], "US|box elder": [44.11, -103.07], "US|pierre": [44.37, -100.35], "US|rapid city": [44.08, -103.23], "US|rapid valley": [44.06, -103.15], "US|spearfish": [44.49, -103.86], "US|bluffdale": [40.49, -111.94], "US|bountiful": [40.89, -111.88], "US|brigham city": [41.51, -112.02], "US|canyon rim": [40.71, -111.82], "US|cottonwood heights": [40.62, -111.81], "US|draper": [40.52, -111.86], "US|east millcreek": [40.7, -111.81], "US|farr west": [41.3, -112.03], "US|fruit heights": [41.03, -111.9], "US|grantsville": [40.6, -112.46], "US|harrisville": [41.28, -111.99], "US|heber city": [40.51, -111.41], "US|herriman": [40.51, -112.03], "US|holladay": [40.67, -111.82], "US|hooper": [41.16, -112.12], "US|hyrum": [41.63, -111.85], "US|kaysville": [41.04, -111.94], "US|kearns": [40.66, -112], "US|layton": [41.06, -111.97], "US|lehi": [40.39, -111.85], "US|lindon": [40.34, -111.72], "US|magna": [40.71, -112.1], "US|mapleton": [40.13, -111.58], "US|midvale": [40.61, -111.9], "US|millcreek": [40.69, -111.88], "US|mount olympus": [40.69, -111.79], "US|nibley": [41.67, -111.83], "US|north logan": [41.77, -111.8], "US|north ogden": [41.31, -111.96], "US|north salt lake": [40.85, -111.91], "US|oquirrh": [40.63, -112.03], "US|orem": [40.3, -111.69], "US|plain city": [41.3, -112.09], "US|pleasant view": [41.32, -111.99], "US|provo": [40.23, -111.66], "US|riverton": [40.52, -111.94], "US|roy": [41.16, -112.03], "US|salt lake city": [40.76, -111.89], "US|sandy hills": [40.58, -111.85], "US|snyderville": [40.69, -111.54], "US|south jordan heights": [40.56, -111.95], "US|south jordan": [40.56, -111.93], "US|south ogden": [41.19, -111.97], "US|south salt lake": [40.72, -111.89], "US|south weber": [41.13, -111.93], "US|spanish fork": [40.11, -111.65], "US|springville": [40.17, -111.61], "US|stansbury park": [40.64, -112.3], "US|summit park": [40.75, -111.61], "US|taylorsville": [40.67, -111.94], "US|tooele": [40.53, -112.3], "US|tremonton": [41.71, -112.17], "US|vernal": [40.46, -109.53], "US|washington terrace": [41.17, -111.98], "US|west bountiful": [40.89, -111.9], "US|west jordan": [40.61, -111.94], "US|west valley city": [40.69, -112], "US|woods cross": [40.87, -111.89], "US|airway heights": [47.64, -117.59], "US|alderwood manor": [47.82, -122.28], "US|anacortes": [48.51, -122.61], "US|artondale": [47.3, -122.62], "US|battle ground": [45.78, -122.53], "US|bellingham": [48.76, -122.49], "US|birch bay": [48.92, -122.74], "US|bonney lake": [47.18, -122.19], "US|bothell": [47.76, -122.21], "US|boulevard park": [47.49, -122.32], "US|bremerton": [47.57, -122.63], "US|brier": [47.78, -122.27], "US|burien": [47.47, -122.35], "US|camano": [48.17, -122.53], "US|camas": [45.59, -122.4], "US|chehalis": [46.66, -122.96], "US|cheney": [47.49, -117.58], "US|college place": [46.05, -118.39], "US|connell": [46.66, -118.86], "US|cottage lake": [47.74, -122.08], "US|country homes": [47.75, -117.4], "US|dishman": [47.66, -117.28], "US|dupont": [47.1, -122.63], "US|duvall": [47.74, -121.99], "US|east port orchard": [47.52, -122.62], "US|east renton highlands": [47.48, -122.11], "US|east wenatchee": [47.42, -120.29], "US|east wenatchee bench": [47.43, -120.28], "US|edmonds": [47.81, -122.38], "US|elk plain": [47.05, -122.4], "US|ellensburg": [47, -120.55], "US|enumclaw": [47.2, -121.99], "US|fairwood": [47.45, -122.16], "US|felida": [45.71, -122.71], "US|federal way": [47.32, -122.31], "US|fife": [47.24, -122.36], "US|finley": [46.15, -119.03], "US|fircrest": [47.24, -122.52], "US|five corners": [45.68, -122.58], "US|frederickson": [47.1, -122.36], "US|gig harbor": [47.33, -122.58], "US|hazel dell": [45.67, -122.66], "US|hoquiam": [46.98, -123.89], "US|issaquah": [47.53, -122.03], "US|kelso": [46.15, -122.91], "US|kennewick": [46.21, -119.14], "US|kingsgate": [47.73, -122.18], "US|kirkland": [47.68, -122.21], "US|lacey": [47.03, -122.82], "US|lake forest park": [47.76, -122.28], "US|lake stevens": [48.02, -122.06], "US|liberty lake": [47.68, -117.12], "US|lynden": [48.95, -122.45], "US|lynnwood": [47.82, -122.32], "US|maltby": [47.81, -122.11], "US|maple valley": [47.39, -122.05], "US|martha lake": [47.85, -122.24], "US|mead": [47.77, -117.35], "US|mercer island": [47.57, -122.22], "US|mill creek": [47.86, -122.2], "US|mill plain": [45.64, -122.49], "US|minnehaha": [45.66, -122.65], "US|moses lake": [47.13, -119.28], "US|mount vista": [45.73, -122.63], "US|mountlake terrace": [47.79, -122.31], "US|mukilteo": [47.94, -122.3], "US|normandy park": [47.44, -122.34], "US|north creek": [47.82, -122.18], "US|oak harbor": [48.29, -122.64], "US|ocean shores": [46.97, -124.16], "US|olympia": [47.04, -122.9], "US|opportunity": [47.65, -117.24], "US|orchards": [45.67, -122.56], "US|orting": [47.1, -122.2], "US|othello": [46.83, -119.18], "US|parkwood": [47.53, -122.61], "US|pasco": [46.24, -119.1], "US|port angeles": [48.12, -123.43], "US|port orchard": [47.54, -122.64], "US|port townsend": [48.12, -122.76], "US|poulsbo": [47.74, -122.65], "US|prairie ridge": [47.14, -122.15], "US|prosser": [46.21, -119.77], "US|pullman": [46.73, -117.18], "US|puyallup": [47.19, -122.29], "US|renton": [47.48, -122.22], "US|salmon creek": [45.71, -122.65], "US|sammamish": [47.64, -122.08], "US|seatac": [47.45, -122.29], "US|seattle": [47.61, -122.33], "US|sedro woolley": [48.5, -122.24], "US|selah": [46.65, -120.53], "US|sequim": [48.08, -123.1], "US|shoreline": [47.76, -122.34], "US|silverdale": [47.64, -122.69], "US|snohomish": [47.91, -122.1], "US|snoqualmie": [47.53, -121.83], "US|spanaway": [47.1, -122.43], "US|spokane": [47.66, -117.43], "US|spokane valley": [47.67, -117.24], "US|stanwood": [48.24, -122.37], "US|steilacoom": [47.17, -122.6], "US|sudden valley": [48.72, -122.35], "US|sumner": [47.2, -122.24], "US|tacoma": [47.25, -122.44], "US|toppenish": [46.38, -120.31], "US|tracyton": [47.61, -122.66], "US|tukwila": [47.47, -122.26], "US|tulalip": [48.07, -122.29], "US|tumwater": [47.01, -122.91], "US|union gap": [46.56, -120.48], "US|university place": [47.24, -122.55], "US|vancouver": [45.64, -122.66], "US|vashon": [47.45, -122.46], "US|veradale": [47.65, -117.21], "US|walla walla": [46.06, -118.34], "US|waller": [47.2, -122.37], "US|walnut grove": [45.67, -122.6], "US|wapato": [46.45, -120.42], "US|washougal": [45.58, -122.35], "US|wenatchee": [47.42, -120.31], "US|west lake sammamish": [47.58, -122.1], "US|west lake stevens": [47.99, -122.1], "US|west richland": [46.3, -119.36], "US|west valley": [46.59, -120.61], "US|white center": [47.52, -122.35], "US|bainbridge island": [47.63, -122.52], "US|wollochet": [47.27, -122.58], "US|woodinville": [47.75, -122.16], "US|woods creek": [47.88, -121.9], "US|yakima": [46.6, -120.51], "US|yelm": [46.94, -122.61], "US|casper": [42.87, -106.31], "US|cheyenne": [41.14, -104.82], "US|cody": [44.53, -109.06], "US|gillette": [44.29, -105.5], "US|green river": [41.53, -109.47], "US|lander": [42.83, -108.73], "US|laramie": [41.31, -105.59], "US|ranchettes": [41.22, -104.79], "US|rawlins": [41.79, -107.24], "US|rock springs": [41.59, -109.2], "US|worland": [44.02, -107.96], "US|american fork": [40.38, -111.8], "US|kahului": [20.89, -156.47], "US|kailua": [21.4, -157.74], "US|kailua kona": [19.64, -156], "US|kalaoa": [19.73, -155.98], "US|kaneohe": [21.4, -157.8], "US|kapa a": [22.08, -159.32], "US|kihei": [20.76, -156.45], "US|lahaina": [20.87, -156.68], "US|la ie": [21.65, -157.92], "US|lihue": [21.98, -159.37], "US|ma ili": [21.42, -158.18], "US|makaha": [21.47, -158.21], "US|makakilo city": [21.35, -158.09], "US|makawao": [20.86, -156.31], "US|mililani town": [21.45, -158.02], "US|nanakuli": [21.39, -158.15], "US|pearl city": [21.4, -157.98], "US|pukalani": [20.84, -156.34], "US|village park": [21.4, -158.03], "US|wahiawa": [21.5, -158.02], "US|waianae": [21.44, -158.19], "US|wailea": [20.69, -156.44], "US|wailuku": [20.89, -156.51], "US|waimalu": [21.4, -157.94], "US|waimanalo": [21.35, -157.72], "US|waimea": [20.02, -155.67], "US|waipahu": [21.39, -158.01], "US|waipio": [21.42, -158], "US|waipi o acres": [21.46, -158.01], "US|ewa beach": [21.32, -158.01], "US|ewa gentry": [21.34, -158.03], "US|ewa villages": [21.34, -158.04], "US|halawa": [21.38, -157.92], "US|halawa heights": [21.38, -157.91], "US|hawaiian paradise park": [19.59, -154.97], "US|hilo": [19.73, -155.09], "US|holualoa": [19.62, -155.95], "US|honolulu": [21.31, -157.86], "US|aiea": [21.38, -157.93], "US|ahuimanu": [21.44, -157.84], "US|college": [64.86, -147.8], "US|eagle river": [61.32, -149.57], "US|fairbanks": [64.84, -147.72], "US|homer": [59.64, -151.55], "US|kalifornsky": [60.42, -151.29], "US|kenai": [60.55, -151.26], "US|kodiak": [57.79, -152.41], "US|meadow lakes": [61.62, -149.6], "US|tanaina": [61.63, -149.43], "US|wasilla": [61.58, -149.44], "US|anchorage": [61.22, -149.9], "US|badger": [64.8, -147.53], "US|johns creek": [34.03, -84.2], "US|helena west helena": [34.53, -90.59], "US|cutler bay": [25.58, -80.34], "US|morningside heights": [40.81, -73.96], "US|east harlem": [40.79, -73.94], "US|alafaya": [28.56, -81.21], "US|st johnsbury": [44.43, -72.02], "US|briarwood": [40.71, -73.82], "US|stevenson ranch": [34.39, -118.57], "US|village of campton hills": [41.94, -88.4], "US|kapolei": [21.34, -158.06], "US|city of milford balance": [41.22, -73.06], "US|city of sammamish": [47.6, -122.04], "US|silver firs": [47.87, -122.16], "US|verde village": [34.71, -112.01], "US|vineyard": [38.46, -121.35], "US|gramercy park": [40.74, -73.99], "US|north castle": [41.14, -73.68], "US|saddle brooke": [32.53, -110.87], "US|kew gardens hills": [40.73, -73.82], "US|conning towers nautilus park": [41.39, -72.07], "US|simsbury center": [41.88, -72.81], "US|wallingford center": [41.45, -72.82], "US|braintree": [42.2, -71], "US|newport east": [41.52, -71.29], "US|wakefield peacedale": [41.45, -71.5], "US|mansfield center": [42.02, -71.22], "US|middleborough center": [41.89, -70.93], "US|north attleborough center": [41.97, -71.32], "US|branford center": [41.28, -72.82], "US|cheshire village": [41.5, -72.9], "US|fort belvoir": [38.71, -77.15], "US|fort drum": [44.06, -75.76], "US|ashton sandy spring": [39.15, -77.01], "US|bel air north": [39.55, -76.37], "US|bel air south": [39.51, -76.32], "US|carmel hamlet": [41.41, -73.69], "US|carnot moon": [40.52, -80.22], "US|mercerville hamilton square": [40.23, -74.67], "US|moorestown lenola": [39.97, -74.96], "US|northwest harborcreek": [42.15, -79.99], "US|oxon hill glassmanor": [38.8, -76.97], "US|leisure world": [39.1, -77.07], "US|fountainhead orchard hills": [39.69, -77.72], "US|gates north gates": [43.17, -77.7], "US|glens falls north": [43.34, -73.68], "US|greater upper marlboro": [38.83, -76.75], "US|holiday city berkeley": [39.96, -74.28], "US|homeacre lyndora": [40.87, -79.92], "US|west falls church": [38.86, -77.19], "US|jefferson valley yorktown": [41.32, -73.8], "US|lanham seabrook": [38.97, -76.85], "US|lutherville timonium": [39.44, -76.61], "US|setauket east setauket": [40.93, -73.1], "US|shanor northvue": [40.91, -79.92], "US|south park township": [40.3, -79.99], "US|st charles": [38.61, -76.92], "US|suitland silver hill": [38.85, -76.93], "US|village green green ridge": [39.86, -75.43], "US|fort leonard wood": [37.71, -92.16], "US|fort riley north": [39.11, -96.81], "US|grissom air force base": [40.66, -86.15], "US|minot air force base": [48.42, -101.34], "US|montrose ghent": [41.15, -81.64], "US|saginaw township north": [43.46, -84.01], "US|champion heights": [41.29, -80.85], "US|comstock northwest": [42.32, -85.52], "US|west bloomfield township": [42.57, -83.38], "US|east lake orient park": [27.98, -82.38], "US|fort campbell north": [36.65, -87.46], "US|fort knox": [37.89, -85.96], "US|fort pierce north": [27.47, -80.36], "US|fort pierce south": [27.41, -80.35], "US|fort polk south": [31.05, -93.22], "US|greater northdale": [28.11, -82.53], "US|hutchinson island south": [27.3, -80.22], "US|inverness highlands south": [28.8, -82.34], "US|bellair meadowbrook terrace": [30.18, -81.74], "US|candler mcafee": [33.73, -84.27], "US|cocoa west": [28.36, -80.77], "US|samsula spruce creek": [29.05, -81.06], "US|sandalfoot cove": [26.34, -80.19], "US|southeast arcadia": [27.19, -81.85], "US|university": [28.07, -82.44], "US|vero beach south": [27.62, -80.41], "US|zephyrhills south": [28.21, -82.19], "US|zephyrhills west": [28.23, -82.21], "US|kendall west": [25.71, -80.44], "US|lake murray of richland": [34.12, -81.26], "US|nassau village ratliff": [30.51, -81.81], "US|new port richey east": [28.26, -82.69], "US|north weeki wachee": [28.55, -82.56], "US|palm river clair mel": [27.92, -82.38], "US|clarkston heights vineland": [46.39, -117.08], "US|air force academy": [38.99, -104.86], "US|arden arcade": [38.6, -121.38], "US|bangor trident base": [47.72, -122.71], "US|village of oak creek big park": [34.78, -111.76], "US|bonadelle ranchos madera ranchos": [36.98, -119.87], "US|bret harte": [37.6, -121.01], "US|bryn mawr skyway": [47.49, -122.24], "US|camp pendleton north": [33.31, -117.32], "US|camp pendleton south": [33.23, -117.38], "US|casa de oro mount helix": [32.76, -116.97], "US|lucas valley marinwood": [38.04, -122.58], "US|florence graham": [33.97, -118.24], "US|fort bliss": [31.81, -106.41], "US|fort hood": [31.13, -97.78], "US|joint base lewis mcchord": [47.11, -122.58], "US|garden home whitford": [45.46, -122.76], "US|gold canyon": [33.37, -111.44], "US|gunbarrel": [40.06, -105.17], "US|helena valley southeast": [46.62, -111.92], "US|helena valley west central": [46.66, -112.06], "US|hilmar irwin": [37.4, -120.85], "US|inglewood finn hill": [47.72, -122.23], "US|la crescenta montrose": [34.23, -118.24], "US|lackland air force base": [29.39, -98.62], "US|lake morton berrydale": [47.33, -122.1], "US|lakeland north": [47.33, -122.28], "US|lakeland south": [47.28, -122.28], "US|larkfield wikiup": [38.51, -122.75], "US|lemoore station": [36.26, -119.9], "US|east hill meridian": [47.41, -122.17], "US|sierra vista southeast": [31.45, -110.22], "US|new kingman butler": [35.27, -114.03], "US|oatfield": [45.41, -122.6], "US|oroville east": [39.51, -121.48], "US|otis orchards east farms": [47.71, -117.08], "US|picnic point north lynnwood": [47.86, -122.29], "US|roseburg north": [43.26, -123.3], "US|security widefield": [38.75, -104.71], "US|union hill novelty hill": [47.68, -122.03], "US|valencia west": [32.13, -111.11], "US|view park windsor hills": [34, -118.35], "US|west clarkston highland": [46.4, -117.06], "US|west haven sylvan": [45.52, -122.77], "US|west modesto": [37.62, -121.04], "US|west side highway": [46.18, -122.92], "US|west whittier los nietos": [33.98, -118.07], "US|summerlin south": [36.12, -115.33], "US|tamalpais homestead valley": [37.88, -122.54], "US|tanglewilde thompson place": [47.05, -122.78], "US|haiku pauwela": [20.92, -156.31], "US|hickam field": [21.34, -157.96], "US|marine corps base hawaii mcbh": [21.44, -157.75], "US|makakilo": [21.35, -158.09], "US|napili honokowai": [20.98, -156.68], "US|schofield barracks": [21.5, -158.07], "US|royal kunia": [21.39, -158.03], "US|waihee waiehu": [20.93, -156.5], "US|wailua homesteads": [22.07, -159.38], "US|knik fairview": [61.51, -149.6], "US|lakes": [61.61, -149.31], "US|san tan valley": [33.19, -111.53], "US|fruitridge pocket": [38.53, -121.46], "US|old fig garden": [36.8, -119.81], "US|sun village": [34.56, -117.96], "US|horizon west": [28.43, -81.62], "US|midway": [30.41, -87.01], "US|oakleaf plantation": [30.17, -81.84], "US|pasadena hills": [28.28, -82.22], "US|viera east": [28.26, -80.71], "US|viera west": [28.25, -80.73], "US|east honolulu": [21.29, -157.72], "US|ocean pointe": [21.31, -158.04], "US|marlboro village": [38.83, -76.77], "US|old jamestown": [38.83, -90.29], "US|east franklin": [40.49, -74.47], "US|tellico village": [35.68, -84.26], "US|kings park west": [38.81, -77.3], "US|bothell east": [47.81, -122.18], "US|bothell west": [47.81, -122.24], "US|eastmont": [47.9, -122.18], "US|klahanie": [47.57, -122.01], "US|mill creek east": [47.84, -122.19], "US|summit view": [47.14, -122.35], "US|rio vista": [38.16, -121.7], "US|dove valley": [39.58, -104.83], "US|enchanted hills": [35.34, -106.59], "US|detroit shoreway": [41.48, -81.73], "US|clark fulton": [41.46, -81.71], "US|the acreage": [26.79, -80.27], "US|eastvale": [33.96, -117.56], "US|contra costa centre": [37.93, -122.06], "US|west greenwich": [41.64, -71.66], "US|warren township": [40.61, -74.52], "US|castle pines north": [39.47, -104.89], "US|fairfield heights": [39.83, -86.38], "US|chicago loop": [41.88, -87.63], "US|greater grand crossing": [41.76, -87.61], "US|auburn gresham": [41.74, -87.65], "US|financial district": [40.71, -74.01], "US|sunset park": [40.65, -74.01], "US|south kingstown": [41.45, -71.52], "US|noe valley": [37.75, -122.43], "US|visitacion valley": [37.72, -122.4], "US|notre dame": [41.7, -86.24], "US|shaw heights": [39.85, -105.04], "US|northdale": [28.09, -82.51], "US|lake stickney": [47.88, -122.26], "US|picnic point": [47.88, -122.33], "US|roma": [26.41, -99.02], "US|tanglewilde": [47.05, -122.78], "US|cherry creek": [39.63, -104.88], "US|silver lakes": [34.75, -117.34], "US|spring valley lake": [34.49, -117.27], "US|kula": [20.79, -156.33], "US|elmendorf air force base": [61.26, -149.63], "US|hot springs national park": [34.53, -93.06], "US|dixiana": [33.74, -86.65], "US|cranberry township": [40.68, -80.11], "US|laurel hill": [38.72, -77.24], "US|center city": [39.95, -75.16], "US|pryor creek": [36.31, -95.32], "US|echo park": [34.08, -118.26], "US|bay harbor": [45.36, -85.08], "US|st johns": [30.08, -81.55], "US|stonecrest": [33.71, -84.13], "US|valley glen": [34.19, -118.45], "US|encanto": [33.48, -112.08], "US|james island": [32.72, -79.96], "US|communications hill": [37.29, -121.86], "UY|young": [-32.7, -57.63], "UY|trinidad": [-33.52, -56.9], "UY|treinta y tres": [-33.23, -54.38], "UY|tranqueras": [-31.2, -55.75], "UY|tarariras": [-34.27, -57.62], "UY|tacuarembo": [-31.72, -55.98], "UY|sauce": [-34.65, -56.06], "UY|sarandi grande": [-33.73, -56.33], "UY|sarandi del yi": [-33.35, -55.63], "UY|santa lucia": [-34.45, -56.39], "UY|san ramon": [-34.29, -55.96], "UY|san jose de mayo": [-34.34, -56.71], "UY|san carlos": [-34.79, -54.92], "UY|salto": [-31.38, -57.97], "UY|rosario": [-34.32, -57.35], "UY|rocha": [-34.48, -54.33], "UY|rivera": [-30.91, -55.55], "UY|rio branco": [-32.6, -53.39], "UY|punta del este": [-34.95, -54.93], "UY|progreso": [-34.67, -56.22], "UY|piriapolis": [-34.86, -55.27], "UY|paysandu": [-32.32, -58.08], "UY|paso de los toros": [-32.82, -56.52], "UY|paso de carrasco": [-34.86, -56.05], "UY|pando": [-34.72, -55.96], "UY|pan de azucar": [-34.78, -55.24], "UY|nueva palmira": [-33.87, -58.41], "UY|nueva helvecia": [-34.3, -57.23], "UY|montevideo": [-34.9, -56.19], "UY|minas": [-34.38, -55.24], "UY|mercedes": [-33.25, -58.03], "UY|melo": [-32.37, -54.17], "UY|maldonado": [-34.9, -54.95], "UY|libertad": [-34.63, -56.62], "UY|las piedras": [-34.73, -56.22], "UY|lascano": [-33.67, -54.21], "UY|la paz": [-34.76, -56.23], "UY|juan l lacaze": [-34.42, -57.45], "UY|jose pedro varela": [-33.45, -54.54], "UY|joaquin suarez": [-34.74, -56.03], "UY|guichon": [-32.36, -57.2], "UY|fray bentos": [-33.12, -58.31], "UY|florida": [-34.1, -56.21], "UY|durazno": [-33.38, -56.52], "UY|dolores": [-33.53, -58.22], "UY|delta del tigre": [-34.76, -56.36], "UY|colonia del sacramento": [-34.46, -57.84], "UY|chui": [-33.7, -53.46], "UY|castillos": [-34.2, -53.86], "UY|carmelo": [-34, -58.28], "UY|canelones": [-34.52, -56.28], "UY|bella union": [-30.26, -57.6], "UY|artigas": [-30.4, -56.47], "UY|colonia nicolich": [-34.82, -56.02], "UY|barros blancos": [-34.75, -56], "UZ|nukus": [42.45, 59.61], "UZ|xo jayli shahri": [42.41, 59.45], "UZ|oltinko l": [43.07, 58.9], "UZ|tirmiz": [37.22, 67.28], "UZ|shahrisabz": [39.06, 66.83], "UZ|samarkand": [39.65, 66.96], "UZ|qarshi": [38.86, 65.79], "UZ|kattaqo rg on shahri": [39.91, 66.27], "UZ|koson": [39.04, 65.58], "UZ|kogon shahri": [39.73, 64.55], "UZ|denov": [38.27, 67.9], "UZ|bukhara": [39.77, 64.43], "UZ|yangiyul": [41.11, 69.05], "UZ|urganch": [41.55, 60.63], "UZ|tashkent": [41.26, 69.22], "UZ|qo qon": [40.53, 70.94], "UZ|olmaliq": [40.84, 69.6], "UZ|navoiy": [40.08, 65.38], "UZ|namangan": [41, 71.67], "UZ|marg ilon": [40.47, 71.72], "UZ|asaka": [40.64, 72.24], "UZ|khiwa": [41.38, 60.36], "UZ|jizzax": [40.12, 67.83], "UZ|guliston": [40.49, 68.78], "UZ|fergana": [40.38, 71.78], "UZ|chust": [41, 71.24], "UZ|chirchiq": [41.47, 69.58], "UZ|beruniy": [41.69, 60.75], "UZ|bekobod": [40.22, 69.27], "UZ|angren": [41.02, 70.14], "UZ|andijon": [40.78, 72.34], "VE|anaco": [9.43, -64.46], "VE|alto barinas": [8.59, -70.23], "VE|yaritagua": [10.08, -69.12], "VE|villa de cura": [10.04, -67.49], "VE|valle de la pascua": [9.22, -66.01], "VE|valera": [9.32, -70.6], "VE|valencia": [10.16, -68.01], "VE|upata": [8.02, -62.41], "VE|turmero": [10.23, -67.47], "VE|tucupita": [9.06, -62.05], "VE|tinaquillo": [9.92, -68.3], "VE|santa teresa del tuy": [10.23, -66.66], "VE|san mateo": [10.21, -67.42], "VE|san juan de los morros": [9.91, -67.35], "VE|san jose de guanipa": [8.89, -64.17], "VE|san felipe": [10.34, -68.74], "VE|san cristobal": [7.77, -72.22], "VE|san carlos del zulia": [9, -71.93], "VE|san carlos": [9.66, -68.58], "VE|san antonio de los altos": [10.39, -66.95], "VE|rubio": [7.7, -72.36], "VE|la villa del rosario": [10.33, -72.31], "VE|punto fijo": [11.69, -70.2], "VE|punta cardon": [11.66, -70.21], "VE|puerto la cruz": [10.21, -64.63], "VE|puerto cabello": [10.47, -68.01], "VE|puerto ayacucho": [5.66, -67.58], "VE|porlamar": [10.96, -63.87], "VE|petare": [10.48, -66.81], "VE|palo negro": [10.17, -67.54], "VE|ocumare del tuy": [10.12, -66.78], "VE|mucumpiz": [8.42, -71.13], "VE|merida": [8.59, -71.16], "VE|mariara": [10.3, -67.72], "VE|maracay": [10.24, -67.59], "VE|maracaibo": [10.67, -71.61], "VE|maiquetia": [10.59, -66.96], "VE|machiques": [10.06, -72.55], "VE|los teques": [10.34, -67.04], "VE|los dos caminos": [10.49, -66.83], "VE|la victoria": [10.23, -67.33], "VE|guigue": [10.08, -67.78], "VE|guatire": [10.47, -66.54], "VE|guarenas": [10.47, -66.62], "VE|guanare": [9.04, -69.74], "VE|guacara": [10.23, -67.88], "VE|el vigia": [8.61, -71.66], "VE|el tocuyo": [9.79, -69.79], "VE|el tigre": [8.89, -64.25], "VE|el limon": [10.31, -67.63], "VE|el hatillo": [10.42, -66.83], "VE|ejido": [8.55, -71.24], "VE|cumana": [10.45, -64.18], "VE|cua": [10.16, -66.88], "VE|coro": [11.4, -69.67], "VE|ciudad guayana": [8.35, -62.64], "VE|ciudad bolivar": [8.13, -63.54], "VE|charallave": [10.24, -66.86], "VE|chacao": [10.5, -66.85], "VE|caucaguito": [10.49, -66.74], "VE|catia la mar": [10.61, -67.03], "VE|carupano": [10.67, -63.25], "VE|carora": [10.17, -70.08], "VE|caracas": [10.49, -66.88], "VE|calabozo": [8.92, -67.43], "VE|cagua": [10.19, -67.46], "VE|cabimas": [10.4, -71.45], "VE|baruta": [10.43, -66.88], "VE|barquisimeto": [10.06, -69.36], "VE|barinas": [8.62, -70.21], "VE|barcelona": [10.14, -64.69], "VE|araure": [9.58, -69.24], "VE|acarigua": [9.55, -69.2], "VE|maturin": [9.75, -63.18], "VE|el cafetal": [10.47, -66.83], "VE|caucaguita": [10.36, -66.8], "VE|la dolorita": [10.49, -66.79], "VE|san fernando de apure": [7.89, -67.47], "VI|saint croix": [17.73, -64.75], "VN|yen vinh": [18.67, 105.67], "VN|yen bai": [21.72, 104.91], "VN|vung tau": [10.35, 107.08], "VN|vinh long": [10.25, 105.97], "VN|vinh": [18.67, 105.69], "VN|viet tri": [21.32, 105.4], "VN|thanh pho uong bi": [21.03, 106.77], "VN|tuy hoa": [13.1, 109.32], "VN|tra vinh": [9.95, 106.34], "VN|thu dau mot": [10.98, 106.65], "VN|ho chi minh city": [10.82, 106.63], "VN|thanh hoa": [19.8, 105.77], "VN|thai nguyen": [21.59, 105.85], "VN|thai binh": [20.45, 106.34], "VN|tan an": [10.54, 106.41], "VN|tam ky": [15.57, 108.47], "VN|song cau": [13.46, 109.22], "VN|soc trang": [9.6, 105.97], "VN|sa dec": [10.29, 105.76], "VN|rach gia": [10.01, 105.08], "VN|qui nhon": [13.78, 109.22], "VN|pleiku": [13.98, 108], "VN|phan thiet": [10.93, 108.1], "VN|phan rang thap cham": [11.56, 108.99], "VN|nha trang": [12.25, 109.19], "VN|nam inh": [20.43, 106.18], "VN|my tho": [10.36, 106.36], "VN|mong cai": [21.52, 107.97], "VN|long xuyen": [10.39, 105.44], "VN|lang son": [21.85, 106.76], "VN|la gi": [10.66, 107.77], "VN|hue": [16.46, 107.6], "VN|ha long": [20.95, 107.07], "VN|hoa binh": [20.82, 105.34], "VN|hanoi": [21.02, 105.84], "VN|haiphong": [20.86, 106.68], "VN|hai duong": [20.94, 106.33], "VN|ha ong": [20.97, 105.78], "VN|uc trong": [11.74, 108.37], "VN|da nang": [16.07, 108.22], "VN|a lat": [11.95, 108.44], "VN|cu chi": [10.97, 106.49], "VN|cho dok": [10.7, 105.12], "VN|cao lanh": [10.46, 105.63], "VN|can tho": [10.04, 105.79], "VN|can gio": [10.41, 106.95], "VN|can giuoc": [10.61, 106.67], "VN|cam ranh": [11.92, 109.16], "VN|cam pha mines": [21.02, 107.3], "VN|ca mau": [9.18, 105.15], "VN|buon ma thuot": [12.67, 108.04], "VN|bim son": [20.08, 105.86], "VN|bien hoa": [10.94, 106.82], "VN|ben tre": [10.24, 106.38], "VN|bao loc": [11.55, 107.81], "VN|bac lieu": [9.29, 105.73], "VN|bac giang": [21.27, 106.19], "VN|cung kiem": [21.19, 106.16], "VN|thi xa phu my": [10.57, 107.13], "XK|ferizaj": [42.37, 21.16], "XK|suva reka": [42.36, 20.83], "XK|prizren": [42.21, 20.74], "XK|pristina": [42.67, 21.17], "XK|mitrovice": [42.88, 20.87], "XK|gjilan": [42.46, 21.47], "XK|glogovac": [42.63, 20.89], "XK|decan": [42.54, 20.29], "XK|gjakove": [42.38, 20.43], "YE|zabid": [14.2, 43.32], "YE|ta izz": [13.58, 44.02], "YE|sayyan": [15.17, 44.32], "YE|sanaa": [15.35, 44.21], "YE|sa dah": [16.94, 43.76], "YE|ibb": [13.97, 44.18], "YE|dhamar": [14.54, 44.41], "YE|amran": [15.66, 43.94], "YE|mukalla": [14.54, 49.12], "YE|al hudaydah": [14.8, 42.95], "YE|aden": [12.78, 45.04], "YT|mamoudzou": [-12.78, 45.23], "ZA|roodepoort": [-26.16, 27.87], "ZA|witbank": [-25.87, 29.23], "ZA|westonaria": [-26.32, 27.65], "ZA|welkom": [-27.98, 26.74], "ZA|warmbaths": [-24.88, 28.28], "ZA|vryheid": [-27.77, 30.79], "ZA|virginia": [-28.1, 26.87], "ZA|viljoenskroon": [-27.21, 26.95], "ZA|vereeniging": [-26.67, 27.93], "ZA|vanderbijlpark": [-26.71, 27.84], "ZA|upington": [-28.45, 21.26], "ZA|mthatha": [-31.59, 28.78], "ZA|uitenhage": [-33.76, 25.4], "ZA|tembisa": [-26, 28.23], "ZA|stilfontein": [-26.84, 26.77], "ZA|kwadukuza": [-29.33, 31.29], "ZA|standerton": [-26.93, 29.24], "ZA|springs": [-26.25, 28.4], "ZA|soweto": [-26.27, 27.86], "ZA|schweizer reneke": [-27.19, 25.33], "ZA|sasolburg": [-26.81, 27.82], "ZA|rustenburg": [-25.67, 27.24], "ZA|richards bay": [-28.78, 32.04], "ZA|randfontein": [-26.18, 27.7], "ZA|randburg": [-26.09, 28], "ZA|queenstown": [-31.9, 26.88], "ZA|pretoria": [-25.74, 28.19], "ZA|mokopane": [-24.19, 29.01], "ZA|potchefstroom": [-26.72, 27.1], "ZA|port shepstone": [-30.74, 30.45], "ZA|port elizabeth": [-33.96, 25.61], "ZA|piet retief": [-27.01, 30.81], "ZA|polokwane": [-23.9, 29.47], "ZA|pietermaritzburg": [-29.62, 30.39], "ZA|phuthaditjhaba": [-28.52, 28.82], "ZA|phalaborwa": [-23.94, 31.14], "ZA|parys": [-26.9, 27.46], "ZA|oudtshoorn": [-33.6, 22.2], "ZA|orkney": [-26.98, 26.67], "ZA|nigel": [-26.43, 28.48], "ZA|newcastle": [-27.76, 29.93], "ZA|nelspruit": [-25.47, 30.97], "ZA|mpumalanga": [-29.81, 30.64], "ZA|mossel bay": [-34.18, 22.15], "ZA|mmabatho": [-25.85, 25.63], "ZA|middelburg": [-25.78, 29.46], "ZA|mabopane": [-25.5, 28.1], "ZA|louis trichardt": [-23.04, 29.9], "ZA|lichtenburg": [-26.15, 26.16], "ZA|kutloanong": [-27.83, 26.75], "ZA|krugersdorp": [-26.09, 27.78], "ZA|kroonstad": [-27.65, 27.23], "ZA|knysna": [-34.04, 23.05], "ZA|klerksdorp": [-26.85, 26.67], "ZA|kimberley": [-28.73, 24.76], "ZA|johannesburg": [-26.2, 28.04], "ZA|heilbron": [-27.28, 27.97], "ZA|heidelberg": [-26.5, 28.36], "ZA|grahamstown": [-33.3, 26.53], "ZA|graaff reinet": [-32.25, 24.53], "ZA|ga rankuwa": [-25.62, 27.99], "ZA|fort beaufort": [-32.77, 26.63], "ZA|fochville": [-26.49, 27.49], "ZA|embalenhle": [-26.53, 29.07], "ZA|east london": [-33.02, 27.91], "ZA|durban": [-29.86, 31.03], "ZA|dundee": [-28.17, 30.23], "ZA|delmas": [-26.15, 28.68], "ZA|carletonville": [-26.36, 27.4], "ZA|brits": [-25.63, 27.78], "ZA|brakpan": [-26.24, 28.37], "ZA|botshabelo": [-29.27, 26.73], "ZA|bothaville": [-27.39, 26.62], "ZA|boksburg": [-26.21, 28.26], "ZA|bloemfontein": [-29.12, 26.21], "ZA|bhisho": [-32.85, 27.44], "ZA|bethlehem": [-28.23, 28.31], "ZA|bethal": [-26.46, 29.47], "ZA|benoni": [-26.19, 28.32], "ZA|barberton": [-25.79, 31.05], "ZA|alberton": [-26.27, 28.12], "ZA|midrand": [-25.99, 28.13], "ZA|centurion": [-25.86, 28.19], "ZA|worcester": [-33.65, 19.45], "ZA|wellington": [-33.64, 19.01], "ZA|stellenbosch": [-33.93, 18.87], "ZA|saldanha": [-33.01, 17.94], "ZA|paarl": [-33.73, 18.98], "ZA|kraaifontein": [-33.85, 18.72], "ZA|cape town": [-33.93, 18.42], "ZA|atlantis": [-33.57, 18.48], "ZA|diepsloot": [-25.93, 28.01], "ZM|ndola": [-12.96, 28.64], "ZM|mufulira": [-12.55, 28.24], "ZM|mongu": [-15.25, 23.13], "ZM|mazabuka": [-15.86, 27.75], "ZM|lusaka": [-15.41, 28.29], "ZM|luanshya": [-13.14, 28.42], "ZM|livingstone": [-17.84, 25.85], "ZM|kitwe": [-12.8, 28.21], "ZM|kasama": [-10.21, 31.18], "ZM|kalulushi": [-12.84, 28.09], "ZM|kabwe": [-14.45, 28.45], "ZM|chipata": [-13.63, 32.65], "ZM|chingola": [-12.53, 27.88], "ZM|chililabombwe": [-12.36, 27.82], "ZW|norton": [-17.88, 30.7], "ZW|mutare": [-18.97, 32.67], "ZW|masvingo": [-20.06, 30.83], "ZW|marondera": [-18.19, 31.55], "ZW|kwekwe": [-18.93, 29.81], "ZW|kadoma": [-18.33, 29.92], "ZW|harare": [-17.83, 31.05], "ZW|gweru": [-19.45, 29.82], "ZW|chinhoyi": [-17.37, 30.2], "ZW|bulawayo": [-20.15, 28.58], "ZW|epworth": [-17.89, 31.15], "ZW|chitungwiza": [-18.01, 31.08] }, k: { AD: [42.51, 1.52], AE: [25.08, 55.31], AF: [34.53, 69.17], AG: [17.12, -61.84], AI: [18.22, -63.06], AL: [41.33, 19.82], AM: [40.18, 44.51], AO: [-8.84, 13.23], AQ: [-77.85, 166.68], AR: [-34.61, -58.38], AS: [-14.28, -170.7], AT: [48.21, 16.37], AU: [-33.87, 151.21], AW: [12.52, -70.03], AX: [60.1, 19.93], AZ: [40.38, 49.89], BA: [43.85, 18.36], BB: [13.11, -59.62], BD: [23.71, 90.41], BE: [50.85, 4.35], BF: [12.37, -1.53], BG: [42.7, 23.32], BH: [26.23, 50.59], BI: [-3.38, 29.36], BJ: [6.37, 2.42], BL: [17.9, -62.85], BM: [32.38, -64.68], BN: [4.89, 114.94], BO: [-17.79, -63.18], BQ: [12.15, -68.27], BR: [-23.55, -46.64], BS: [25.06, -77.34], BT: [27.47, 89.64], BW: [-24.65, 25.91], BY: [53.9, 27.57], BZ: [17.5, -88.2], CA: [43.7, -79.42], CC: [-12.16, 96.82], CD: [-4.33, 15.31], CF: [4.36, 18.55], CG: [-4.27, 15.28], CH: [47.37, 8.55], CI: [5.35, -4], CK: [-21.21, -159.78], CL: [-33.46, -70.65], CM: [4.05, 9.7], CN: [31.22, 121.46], CO: [4.61, -74.08], CR: [9.93, -84.08], CU: [23.13, -82.38], CV: [14.93, -23.51], CW: [12.11, -68.93], CX: [-10.42, 105.68], CY: [35.18, 33.36], CZ: [50.09, 14.42], DE: [52.52, 13.41], DJ: [11.59, 43.15], DK: [55.68, 12.57], DM: [15.3, -61.39], DO: [18.47, -69.89], DZ: [36.73, 3.09], EC: [-2.2, -79.89], EE: [59.44, 24.75], EG: [30.06, 31.25], EH: [27.14, -13.19], ER: [15.34, 38.93], ES: [40.42, -3.7], ET: [9.02, 38.75], FI: [60.17, 24.94], FJ: [-18.14, 178.44], FK: [-51.69, -57.86], FM: [7.45, 151.84], FO: [62.01, -6.77], FR: [48.85, 2.35], GA: [0.39, 9.45], GB: [51.51, -0.13], GD: [12.05, -61.75], GE: [41.69, 44.83], GF: [4.93, -52.33], GG: [49.46, -2.54], GH: [5.56, -0.2], GI: [36.14, -5.35], GL: [64.18, -51.72], GM: [13.44, -16.68], GN: [9.54, -13.69], GP: [16.27, -61.51], GQ: [1.86, 9.77], GR: [37.98, 23.73], GS: [-54.28, -36.51], GT: [14.64, -90.51], GU: [13.52, 144.84], GW: [11.86, -15.6], GY: [6.8, -58.16], HK: [22.28, 114.17], HN: [14.08, -87.21], HR: [45.81, 15.98], HT: [18.54, -72.34], HU: [47.5, 19.04], ID: [-6.21, 106.85], IE: [53.33, -6.25], IL: [31.77, 35.22], IM: [54.15, -4.48], IN: [19.07, 72.88], IQ: [33.34, 44.4], IR: [35.69, 51.42], IS: [64.14, -21.9], IT: [41.89, 12.51], JE: [49.19, -2.1], JM: [18, -76.79], JO: [31.96, 35.95], JP: [35.69, 139.69], KE: [-1.28, 36.82], KG: [42.87, 74.59], KH: [11.56, 104.92], KI: [1.33, 172.98], KM: [-11.7, 43.26], KN: [17.3, -62.72], KP: [39.03, 125.75], KR: [37.57, 126.98], KW: [29.08, 48.08], KY: [19.29, -81.37], KZ: [43.26, 76.93], LA: [17.97, 102.6], LB: [33.89, 35.5], LC: [14, -61.01], LI: [47.16, 9.51], LK: [6.94, 79.85], LR: [6.3, -10.8], LS: [-29.32, 27.48], LT: [54.69, 25.28], LU: [49.61, 6.13], LV: [56.95, 24.11], LY: [32.89, 13.19], MA: [33.59, -7.61], MC: [43.73, 7.42], MD: [47.01, 28.86], ME: [42.44, 19.26], MF: [18.07, -63.08], MG: [-18.91, 47.54], MH: [7.09, 171.38], MK: [42, 21.43], ML: [12.65, -8], MM: [16.81, 96.16], MN: [47.91, 106.88], MO: [22.2, 113.55], MP: [15.21, 145.75], MQ: [14.6, -61.07], MR: [18.09, -15.98], MS: [16.79, -62.21], MT: [35.9, 14.46], MU: [-20.16, 57.5], MV: [4.18, 73.51], MW: [-13.97, 33.79], MX: [19.43, -99.13], MY: [6.12, 102.24], MZ: [-25.97, 32.58], NA: [-22.56, 17.08], NC: [-22.27, 166.45], NE: [13.51, 2.11], NF: [-29.05, 167.97], NG: [6.45, 3.39], NI: [12.13, -86.25], NL: [52.37, 4.89], NO: [59.91, 10.75], NP: [27.7, 85.32], NR: [-0.53, 166.91], NU: [-19.05, -169.92], NZ: [-36.85, 174.76], OM: [23.58, 58.41], PA: [8.99, -79.52], PE: [-12.04, -77.03], PF: [-17.55, -149.6], PG: [-9.48, 147.15], PH: [14.65, 121.05], PK: [24.86, 67.01], PL: [52.23, 21.01], PM: [46.78, -56.18], PN: [-25.07, -130.1], PR: [18.47, -66.11], PS: [31.78, 35.23], PT: [38.72, -9.13], PW: [7.34, 134.47], PY: [-25.29, -57.65], QA: [25.29, 51.53], RE: [-20.88, 55.45], RO: [44.43, 26.11], RS: [44.8, 20.47], RU: [55.75, 37.62], RW: [-1.95, 30.06], SA: [24.69, 46.72], SB: [-9.43, 159.95], SC: [-4.62, 55.46], SD: [15.55, 32.53], SE: [59.33, 18.07], SG: [1.29, 103.85], SH: [-15.94, -5.72], SI: [46.05, 14.51], SJ: [78.22, 15.65], SK: [48.15, 17.11], SL: [8.49, -13.24], SM: [43.97, 12.48], SN: [14.69, -17.44], SO: [2.04, 45.34], SR: [5.87, -55.17], SS: [4.85, 31.58], ST: [0.34, 6.73], SV: [13.69, -89.19], SX: [18.05, -63.07], SY: [36.2, 37.16], SZ: [-26.5, 31.38], TC: [21.46, -71.14], TD: [12.11, 15.04], TF: [-49.35, 70.22], TG: [6.13, 1.22], TH: [13.75, 100.5], TJ: [38.54, 68.78], TK: [-8.54, -172.52], TL: [-8.56, 125.57], TM: [37.95, 58.38], TN: [36.82, 10.17], TO: [-21.14, -175.2], TR: [41.01, 28.95], TT: [10.52, -61.42], TV: [-8.52, 179.19], TW: [25.05, 121.53], TZ: [-6.82, 39.27], UA: [50.45, 30.52], UG: [0.32, 32.58], US: [40.71, -74.01], UY: [-34.9, -56.19], UZ: [41.26, 69.22], VA: [41.9, 12.45], VC: [13.16, -61.23], VE: [10.49, -66.88], VG: [18.43, -64.62], VI: [17.73, -64.75], VN: [10.82, 106.63], VU: [-17.74, 168.31], WF: [-13.28, -176.17], WS: [-13.83, -171.77], XK: [42.67, 21.17], YE: [15.35, 44.21], YT: [-12.78, 45.23], ZA: [-33.93, 18.42], ZM: [-15.41, 28.29], ZW: [-17.83, 31.05] } };

// server/geo.ts
var T2 = cities_default;
var normCity = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
var ALIAS = { "sao paulo state": "sao paulo", brasilia: "brasilia", "federal district": "brasilia", "lisboa": "lisbon", "cidade do mexico": "mexico city", "ciudad de mexico": "mexico city" };
function geocode(countryCode, city) {
  const cc = (countryCode ?? "").toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return null;
  if (city && !/^\(not set\)$/i.test(city)) {
    const n = normCity(city);
    const hit = T2.c[`${cc}|${ALIAS[n] ?? n}`];
    if (hit) return { lat: hit[0], lon: hit[1], precision: "cidade" };
  }
  const k = T2.k[cc];
  return k ? { lat: k[0], lon: k[1], precision: "pais" } : null;
}
var UF_CAPITAL = { AC: "Rio Branco", AL: "Maceio", AP: "Macapa", AM: "Manaus", BA: "Salvador", CE: "Fortaleza", DF: "Brasilia", ES: "Vitoria", GO: "Goiania", MA: "Sao Luis", MT: "Cuiaba", MS: "Campo Grande", MG: "Belo Horizonte", PA: "Belem", PB: "Joao Pessoa", PR: "Curitiba", PE: "Recife", PI: "Teresina", RJ: "Rio de Janeiro", RN: "Natal", RS: "Porto Alegre", RO: "Porto Velho", RR: "Boa Vista", SC: "Florianopolis", SP: "Sao Paulo", SE: "Aracaju", TO: "Palmas" };
var COUNTRY_NAMES = { brasil: "BR", brazil: "BR", portugal: "PT", espanha: "ES", spain: "ES", espana: "ES", mexico: "MX", argentina: "AR", "estados unidos": "US", "united states": "US", usa: "US", paraguai: "PY", paraguay: "PY", uruguai: "UY", uruguay: "UY", chile: "CL", colombia: "CO" };
function buyerCountry(country, state) {
  if (country) {
    const c = country.trim();
    if (/^[A-Za-z]{2}$/.test(c)) return c.toUpperCase();
    const n = COUNTRY_NAMES[normCity(c)];
    if (n) return n;
  }
  if (state && UF_CAPITAL[state.trim().toUpperCase()]) return "BR";
  return null;
}
function geocodeBuyer(city, state, country) {
  const cc = buyerCountry(country, state);
  if (!cc) return null;
  const byCity = city ? geocode(cc, city) : null;
  if (byCity?.precision === "cidade") return byCity;
  const cap = cc === "BR" && state ? UF_CAPITAL[state.trim().toUpperCase()] : void 0;
  if (cap) {
    const g2 = geocode("BR", cap);
    if (g2) return { ...g2, precision: "pais" };
  }
  return geocode(cc, null);
}

// server/ga4.ts
var API = "https://analyticsdata.googleapis.com/v1beta";
var TOKEN_URL = "https://oauth2.googleapis.com/token";
var SCOPE = "https://www.googleapis.com/auth/analytics.readonly";
function gaCreds() {
  const raw = process.env.GA4_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  try {
    const txt = raw.trim().startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8");
    const j = JSON.parse(txt);
    return j.client_email && j.private_key ? { client_email: j.client_email, private_key: String(j.private_key).replace(/\\n/g, "\n") } : null;
  } catch {
    return null;
  }
}
var gaProperties = () => (process.env.GA4_PROPERTY_IDS ?? "").split(",").map((s) => s.trim().replace(/^properties\//, "")).filter((s) => /^\d+$/.test(s));
var gaConfigured = () => !!gaCreds() && gaProperties().length > 0;
var b64u2 = (s) => Buffer.from(s).toString("base64url");
function signJwt(c, now = Math.floor(Date.now() / 1e3)) {
  const head = b64u2(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64u2(JSON.stringify({ iss: c.client_email, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600 }));
  const sig = createSign("RSA-SHA256").update(`${head}.${claim}`).sign(c.private_key).toString("base64url");
  return `${head}.${claim}.${sig}`;
}
var mem2 = null;
async function resetGaToken() {
  mem2 = null;
  await kvSet("ga4_token", { token: "", exp: 0 });
  await kvSet("ga4_live", { at: 0, data: null });
  await kvSet("ga4_today", { at: 0, data: null });
}
async function token2(f) {
  if (mem2 && mem2.exp > Date.now() + 6e4) return mem2.token;
  const cached = await kvGet("ga4_token");
  if (cached && cached.exp > Date.now() + 6e4) {
    mem2 = cached;
    return cached.token;
  }
  const c = gaCreds();
  if (!c) throw new HttpError(503, "GA4 n\xE3o configurado (GA4_SERVICE_ACCOUNT_JSON)");
  const r = await f(TOKEN_URL, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: signJwt(c) }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new HttpError(502, `Google OAuth: ${j.error_description ?? j.error ?? r.status}`);
  mem2 = { token: j.access_token, exp: Date.now() + (Number(j.expires_in) || 3600) * 1e3 };
  await kvSet("ga4_token", mem2);
  return mem2.token;
}
async function call(f, property, method, body2) {
  const r = await f(`${API}/properties/${property}:${method}`, { method: "POST", headers: { authorization: `Bearer ${await token2(f)}`, "content-type": "application/json" }, body: JSON.stringify(body2) });
  const j = await r.json().catch(() => ({}));
  if (r.status === 401) mem2 = null;
  if (!r.ok) throw new HttpError(r.status === 429 ? 429 : 502, `GA4 ${property}: ${j.error?.message ?? r.status}`);
  return j;
}
var rows = (j) => (j.rows ?? []).map((r) => ({ d: (r.dimensionValues ?? []).map((v2) => String(v2.value ?? "")), m: (r.metricValues ?? []).map((v2) => Number(v2.value) || 0) }));
var FUNNEL_EVENTS = ["page_view", "view_item", "begin_checkout", "add_payment_info", "generate_lead", "purchase"];
async function gaLive(f = fetch, opts = {}) {
  const props = gaProperties();
  const out = { properties: props, activeUsers: 0, byMinute: Array(30).fill(0), points: [], countries: [], cities: [], pages: [], devices: [], events: {}, today: opts.withToday ? { sessions: 0, users: 0, sources: [] } : null, errors: [] };
  const geo = /* @__PURE__ */ new Map();
  const ctry = /* @__PURE__ */ new Map();
  const pages = /* @__PURE__ */ new Map();
  const dev = /* @__PURE__ */ new Map();
  const src = /* @__PURE__ */ new Map();
  await Promise.all(props.map(async (p) => {
    const errs = /* @__PURE__ */ new Map();
    const q = async (label, method, body2) => {
      try {
        return await call(f, p, method, body2);
      } catch (x2) {
        errs.set(x2.message, [...errs.get(x2.message) ?? [], label]);
        return null;
      }
    };
    const [g2, m, e, pg] = await Promise.all([
      q("local", "runRealtimeReport", { dimensions: [{ name: "countryId" }, { name: "country" }, { name: "city" }, { name: "deviceCategory" }], metrics: [{ name: "activeUsers" }], limit: "2000", metricAggregations: ["TOTAL"] }),
      q("por minuto", "runRealtimeReport", { dimensions: [{ name: "minutesAgo" }], metrics: [{ name: "activeUsers" }], limit: "30" }),
      // No tempo real, eventName só combina com eventCount; páginas vêm de unifiedScreenName + screenPageViews.
      q("eventos", "runRealtimeReport", { dimensions: [{ name: "eventName" }], metrics: [{ name: "eventCount" }], limit: "200" }),
      q("p\xE1ginas", "runRealtimeReport", { dimensions: [{ name: "unifiedScreenName" }], metrics: [{ name: "screenPageViews" }], limit: "200" })
    ]);
    if (g2) {
      out.activeUsers += Number(g2.totals?.[0]?.metricValues?.[0]?.value) || rows(g2).reduce((a2, r) => a2 + r.m[0], 0);
      for (const r of rows(g2)) {
        const [cc, country, city, device] = r.d;
        const u = r.m[0];
        dev.set(device || "desconhecido", (dev.get(device || "desconhecido") ?? 0) + u);
        const c = ctry.get(cc) ?? { code: cc, name: country, users: 0 };
        c.users += u;
        ctry.set(cc, c);
        const k = `${cc}|${city}`;
        const ex = geo.get(k);
        if (ex) ex.users += u;
        else {
          const pt2 = geocode(cc, city);
          if (pt2) geo.set(k, { lat: pt2.lat, lon: pt2.lon, city: city && city !== "(not set)" ? city : "", country, countryCode: cc, users: u, precision: pt2.precision });
        }
      }
    }
    if (m) for (const r of rows(m)) {
      const i = Number(r.d[0]);
      if (i >= 0 && i < 30) out.byMinute[i] += r.m[0];
    }
    if (e) for (const r of rows(e)) {
      const ev = r.d[0];
      if (FUNNEL_EVENTS.includes(ev)) out.events[ev] = (out.events[ev] ?? 0) + r.m[0];
    }
    if (pg) for (const r of rows(pg)) {
      const t = r.d[0] || "(sem t\xEDtulo)";
      pages.set(t, (pages.get(t) ?? 0) + r.m[0]);
    }
    if (opts.withToday) {
      const t = await q("hoje", "runReport", { dateRanges: [{ startDate: "today", endDate: "today" }], dimensions: [{ name: "sessionSourceMedium" }], metrics: [{ name: "sessions" }, { name: "activeUsers" }], limit: "50", metricAggregations: ["TOTAL"] });
      if (t) {
        out.today.sessions += Number(t.totals?.[0]?.metricValues?.[0]?.value) || rows(t).reduce((a2, r) => a2 + r.m[0], 0);
        out.today.users += Number(t.totals?.[0]?.metricValues?.[1]?.value) || 0;
        for (const r of rows(t)) src.set(r.d[0], (src.get(r.d[0]) ?? 0) + r.m[0]);
      }
    }
    for (const [msg, labels] of errs) out.errors.push(`${msg} (${labels.join(", ")})`);
  }));
  out.points = [...geo.values()].sort((a2, b2) => b2.users - a2.users);
  out.countries = [...ctry.values()].sort((a2, b2) => b2.users - a2.users);
  out.cities = out.points.filter((p) => p.city).slice(0, 10).map((p) => ({ city: p.city, country: p.country, users: p.users }));
  out.pages = [...pages.entries()].map(([title, users]) => ({ title, users })).sort((a2, b2) => b2.users - a2.users).slice(0, 8);
  out.devices = [...dev.entries()].map(([device, users]) => ({ device, users })).sort((a2, b2) => b2.users - a2.users);
  if (out.today) out.today.sources = [...src.entries()].map(([source, sessions]) => ({ source, sessions })).sort((a2, b2) => b2.sessions - a2.sessions).slice(0, 8);
  return out;
}

// server/live.ts
var LIVE_TTL = 2e4;
var TODAY_TTL = 5 * 6e4;
var spDayStart = (now = /* @__PURE__ */ new Date()) => (/* @__PURE__ */ new Date(`${spDate(now.toISOString())}T00:00:00-03:00`)).toISOString();
var ORGANIC = ["instagram", "ig", "tiktok", "bio", "organico", "org\xE2nico", "youtube", "stories"];
var channelOf = (o) => {
  const s = (o.utm_source ?? "").toLowerCase(), m = (o.utm_medium ?? "").toLowerCase();
  if (m === "pago" || m === "paid" || m === "cpc" || ["fb", "facebook", "meta", "ig_ads"].includes(s) || /^\d{6,}$/.test(o.utm_content ?? "")) return "pago";
  if (ORGANIC.includes(s) || m === "organico" || m === "social") return "organico";
  return "desconhecida";
};
async function gaCached() {
  if (!gaConfigured()) return null;
  const now = Date.now();
  const hit = await kvGet("ga4_live");
  if (hit && now - hit.at < LIVE_TTL) return { ...hit.data, at: new Date(hit.at).toISOString(), cached: true };
  const today = await kvGet("ga4_today");
  const needToday = !today || now - today.at > TODAY_TTL;
  const data = await gaLive(fetch, { withToday: needToday });
  if (needToday && data.today && !data.errors.length) await kvSet("ga4_today", { at: now, data: data.today });
  else if (!needToday) data.today = today.data;
  if (!data.errors.length || !hit) await kvSet("ga4_live", { at: now, data });
  return { ...data, at: new Date(now).toISOString(), cached: false };
}
var REFRESH = { kiwify: 6e4, meta: 5 * 6e4 };
async function throttled(k, fn) {
  const last = await kvGet(`live_refresh:${k}`);
  if (last && Date.now() - last.at < REFRESH[k]) return;
  await kvSet(`live_refresh:${k}`, { at: Date.now() });
  try {
    await fn();
  } catch (e) {
    console.error("[live]", k, e?.message);
  }
}
async function refreshIfStale() {
  const jobs = [];
  if (kiwifyConfigured()) jobs.push(throttled("kiwify", () => runSync("kiwify", () => syncSales(1))));
  if (metaConfigured()) jobs.push(throttled("meta", () => runSync("meta", () => syncInsights(1))));
  await Promise.race([Promise.allSettled(jobs), new Promise((r) => setTimeout(r, 2e4))]);
}
async function liveSnapshot(now = /* @__PURE__ */ new Date(), opts = {}) {
  if (opts.refresh) await refreshIfStale();
  const since = spDayStart(now), today = spDate(now.toISOString());
  const sc = await loadScope();
  const [rows2, spend, metaLast, kLast] = await Promise.all([
    db()(`select order_id, parent_order_id, status, product_name, payment_method, created_at, approved_at, net_cents, utm_source, utm_medium, utm_content, buyer_city, buyer_state, buyer_country
          from orders where coalesce(approved_at, created_at) >= $1 and product_id = any($2) order by coalesce(approved_at, created_at) desc limit 500`, [since, sc.productIds]),
    db()(`select coalesce(sum(spend_cents),0)::int as spend from meta_insights where date = $1 and campaign_id = any($2)`, [today, sc.campaignIds]),
    kvGet("meta_last_sync"),
    kvGet("kiwify_last_sync")
  ]);
  const iso = (v2) => v2 instanceof Date ? v2.toISOString() : v2 ?? null;
  const orders = rows2.map((o) => {
    const st = mapStatus(o.status, o.payment_method);
    const g2 = geocodeBuyer(o.buyer_city, o.buyer_state, o.buyer_country);
    return {
      id: o.order_id,
      bump: !!o.parent_order_id,
      status: st,
      produto: o.product_name ?? "Produto",
      em: iso(o.approved_at) ?? iso(o.created_at),
      liquido: st === "aprovado" ? o.net_cents ?? 0 : 0,
      canal: channelOf(o),
      cidade: o.buyer_city,
      uf: o.buyer_state,
      lat: g2?.lat ?? null,
      lon: g2?.lon ?? null,
      precisao: g2?.precision ?? null
    };
  });
  const ap = orders.filter((o) => o.status === "aprovado");
  const byHour = Array(24).fill(0).map((_, h2) => ({ h: h2, pedidos: 0, liquido: 0 }));
  for (const o of ap) {
    const h2 = Number(new Date(o.em).toLocaleString("en-US", { timeZone: "America/Sao_Paulo", hour: "2-digit", hourCycle: "h23" }));
    if (byHour[h2]) {
      byHour[h2].pedidos += o.bump ? 0 : 1;
      byHour[h2].liquido += o.liquido;
    }
  }
  let ga2 = null, gaErro = null;
  try {
    ga2 = await gaCached();
  } catch (e) {
    gaErro = e.message;
  }
  return {
    agora: now.toISOString(),
    hoje: today,
    kiwify: {
      liquido: ap.reduce((a2, o) => a2 + o.liquido, 0),
      aprovados: ap.filter((o) => !o.bump).length,
      bumps: ap.filter((o) => o.bump).length,
      pendentes: orders.filter((o) => o.status === "pix_pendente" || o.status === "boleto_gerado").length,
      reembolsos: orders.filter((o) => o.status === "reembolsado" || o.status === "estornado").length,
      porCanal: ["pago", "organico", "desconhecida"].map((c) => ({ canal: c, pedidos: ap.filter((o) => !o.bump && o.canal === c).length, liquido: ap.filter((o) => o.canal === c).reduce((a2, o) => a2 + o.liquido, 0) })),
      porHora: byHour,
      recentes: orders.slice(0, 40),
      ultimaSync: kLast?.at ?? null
    },
    meta: { gastoHoje: Number(spend[0]?.spend ?? 0), ultimaSync: metaLast?.at ?? null },
    ga: ga2 ? { ...ga2, configurado: true } : { configurado: false, propriedades: gaProperties().length },
    gaErro
  };
}
async function fingerprint(since) {
  const [r] = await db()(`select (select count(*)::int from orders where coalesce(approved_at, created_at) >= $1) as n, (select updated_at from kv where k = 'scope_rev') as sc,
    (select max(updated_at) from orders) as m, (select updated_at from kv where k = 'meta_last_sync') as meta, (select updated_at from kv where k = 'ga4_live') as ga`, [since]);
  return JSON.stringify(r);
}
var sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function liveStream(req, opts = {}) {
  const enc = new TextEncoder();
  const maxMs = opts.maxMs ?? 5e4, tickMs = opts.tickMs ?? 1e3;
  let closed = false;
  const stream = new ReadableStream({
    async start(ctl) {
      const send = (ev, data) => {
        if (!closed) ctl.enqueue(enc.encode(`event: ${ev}
data: ${JSON.stringify(data)}

`));
      };
      req.signal?.addEventListener("abort", () => {
        closed = true;
      });
      ctl.enqueue(enc.encode("retry: 1000\n\n"));
      const t0 = Date.now();
      let last = "", lastFull = 0;
      try {
        while (!closed && Date.now() - t0 < maxMs) {
          const now = /* @__PURE__ */ new Date();
          const fp = await fingerprint(spDayStart(now));
          if (fp !== last || Date.now() - lastFull >= LIVE_TTL) {
            last = fp;
            lastFull = Date.now();
            send("snapshot", await liveSnapshot(now));
          } else send("tick", { agora: now.toISOString() });
          void refreshIfStale();
          await sleep(tickMs);
        }
      } catch (e) {
        send("erro", { erro: e?.message ?? "erro" });
      }
      if (!closed) {
        closed = true;
        try {
          ctl.close();
        } catch {
        }
      }
    },
    cancel() {
      closed = true;
    }
  });
  return new Response(stream, { headers: { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-store, no-transform", "x-accel-buffering": "no" } });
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
    name: "ao_vivo",
    description: "Painel ao vivo de hoje (fuso America/Sao_Paulo): visitantes nos \xFAltimos 30 min e sess\xF5es do dia (Google Analytics 4, se conectado), receita l\xEDquida e pedidos aprovados de hoje (Kiwify), gasto de m\xEDdia de hoje at\xE9 a \xFAltima sincroniza\xE7\xE3o (Meta), saldo ap\xF3s m\xEDdia, convers\xE3o e principais locais e p\xE1ginas.",
    inputSchema: { type: "object", properties: {} },
    run: async () => {
      const s = await liveSnapshot();
      const ga2 = s.ga.configurado === true ? s.ga : null;
      return {
        agora: s.agora,
        receita_liquida_hoje: reais(s.kiwify.liquido),
        pedidos_aprovados: s.kiwify.aprovados,
        order_bumps: s.kiwify.bumps,
        pendentes: s.kiwify.pendentes,
        reembolsos: s.kiwify.reembolsos,
        por_canal: s.kiwify.porCanal.map((c) => ({ canal: c.canal, pedidos: c.pedidos, receita: reais(c.liquido) })),
        gasto_midia_hoje: reais(s.meta.gastoHoje),
        meta_sincronizada_em: s.meta.ultimaSync,
        saldo_apos_midia: reais(s.kiwify.liquido - s.meta.gastoHoje),
        ga4: ga2 ? { visitantes_agora: ga2.activeUsers, sessoes_hoje: ga2.today?.sessions ?? null, conversao_do_dia: ga2.today?.sessions ? Math.round(s.kiwify.aprovados / ga2.today.sessions * 1e4) / 1e4 : null, cidades: ga2.cities.slice(0, 5), paginas: ga2.pages.slice(0, 5), eventos_30min: ga2.events, origens_hoje: ga2.today?.sources.slice(0, 5) ?? [], erros: ga2.errors } : { conectado: false, erro: s.gaErro },
        aviso: "Gasto de m\xEDdia de hoje reflete a \xFAltima sincroniza\xE7\xE3o da Meta; saldo ap\xF3s m\xEDdia n\xE3o \xE9 lucro l\xEDquido."
      };
    }
  },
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

// server/creds.ts
import { createCipheriv, createDecipheriv, createHash, randomBytes as randomBytes3 } from "node:crypto";
var CRED_KEYS = ["KIWIFY_CLIENT_ID", "KIWIFY_CLIENT_SECRET", "KIWIFY_ACCOUNT_ID", "KIWIFY_AMOUNT_UNIT", "META_ACCESS_TOKEN", "META_AD_ACCOUNT_IDS", "GA4_PROPERTY_IDS", "GA4_SERVICE_ACCOUNT_JSON"];
var SECRET_KEYS = ["KIWIFY_CLIENT_SECRET", "META_ACCESS_TOKEN", "GA4_SERVICE_ACCOUNT_JSON"];
var KV = "integration_creds";
var TTL = 3e4;
var fromEnv = new Set(CRED_KEYS.filter((k) => !!process.env[k]));
var injected = /* @__PURE__ */ new Set();
var loadedAt = 0;
var loadedVersion = -1;
function key() {
  const base = process.env.CREDS_KEY || process.env.CRON_SECRET || process.env.DATABASE_URL;
  if (!base) throw new HttpError(503, "Defina CRON_SECRET na Vercel para guardar credenciais pelo painel");
  return createHash("sha256").update(`matra-digital:creds:${base}`).digest();
}
var seal = (obj) => {
  const iv = randomBytes3(12);
  const c = createCipheriv("aes-256-gcm", key(), iv);
  const ct2 = Buffer.concat([c.update(JSON.stringify(obj), "utf8"), c.final()]);
  return [iv, c.getAuthTag(), ct2].map((b2) => b2.toString("base64url")).join(".");
};
var open = (s) => {
  const [iv, tag, ct2] = s.split(".").map((x2) => Buffer.from(x2, "base64url"));
  const d2 = createDecipheriv("aes-256-gcm", key(), iv);
  d2.setAuthTag(tag);
  return JSON.parse(Buffer.concat([d2.update(ct2), d2.final()]).toString("utf8"));
};
async function readStored() {
  const s = await kvGet(KV);
  if (!s) return { values: {}, meta: null };
  try {
    return { values: open(s.data), meta: s };
  } catch {
    return { values: {}, meta: s };
  }
}
async function applyCreds(force = false) {
  if (!force && Date.now() - loadedAt < TTL) return;
  const { values, meta } = await readStored().catch(() => ({ values: {}, meta: null }));
  loadedAt = Date.now();
  if (meta && meta.v === loadedVersion && !force) return;
  loadedVersion = meta?.v ?? -1;
  for (const k of injected) if (!fromEnv.has(k)) delete process.env[k];
  injected.clear();
  for (const k of CRED_KEYS) {
    const v2 = values[k];
    if (v2 && !fromEnv.has(k)) {
      process.env[k] = v2;
      injected.add(k);
    }
  }
}
var mask = (k, v2) => SECRET_KEYS.includes(k) ? k === "GA4_SERVICE_ACCOUNT_JSON" ? "arquivo JSON guardado" : `\u2022\u2022\u2022\u2022${v2.slice(-4)}` : v2;
async function credsStatus() {
  const { values, meta } = await readStored();
  const out = {};
  for (const k of CRED_KEYS) {
    if (fromEnv.has(k)) out[k] = { origem: "vercel", valor: SECRET_KEYS.includes(k) ? "definido na Vercel" : process.env[k] ?? "" };
    else if (values[k]) out[k] = { origem: "painel", valor: mask(k, values[k]) };
    else out[k] = { origem: null, valor: null };
  }
  return { campos: out, atualizadoEm: meta?.updatedAt ?? null, atualizadoPor: meta?.updatedBy ?? null };
}
function normalizeCred(k, raw) {
  const v2 = raw.trim();
  switch (k) {
    case "KIWIFY_AMOUNT_UNIT":
      if (!["centavos", "reais"].includes(v2)) throw new HttpError(400, "Unidade da Kiwify: centavos ou reais");
      return v2;
    case "META_AD_ACCOUNT_IDS": {
      const ids = v2.split(/[\s,;]+/).map((s) => s.replace(/^act_/, "")).filter(Boolean);
      if (!ids.length || ids.some((s) => !/^\d{5,25}$/.test(s))) throw new HttpError(400, "Contas de an\xFAncio: s\xF3 n\xFAmeros (ex.: 123456789012345), separadas por v\xEDrgula");
      return ids.join(",");
    }
    case "GA4_PROPERTY_IDS": {
      const ids = v2.split(/[\s,;]+/).map((s) => s.replace(/^properties\//, "")).filter(Boolean);
      if (!ids.length || ids.some((s) => !/^\d{6,15}$/.test(s))) throw new HttpError(400, "ID da propriedade do GA4: s\xF3 n\xFAmeros (n\xE3o use o G-XXXX)");
      return ids.join(",");
    }
    case "GA4_SERVICE_ACCOUNT_JSON": {
      let j;
      try {
        j = JSON.parse(v2);
      } catch {
        throw new HttpError(400, "O arquivo da conta de servi\xE7o n\xE3o \xE9 um JSON v\xE1lido");
      }
      if (j.type !== "service_account" || !j.client_email || !String(j.private_key ?? "").includes("PRIVATE KEY")) throw new HttpError(400, "Use o arquivo .json da chave da conta de servi\xE7o (tipo service_account)");
      return JSON.stringify({ type: j.type, project_id: j.project_id, private_key_id: j.private_key_id, private_key: j.private_key, client_email: j.client_email });
    }
    case "META_ACCESS_TOKEN":
      if (!/^[A-Za-z0-9_\-|.]{40,}$/.test(v2)) throw new HttpError(400, "Token da Meta inv\xE1lido (cole o token do usu\xE1rio do sistema, sem espa\xE7os)");
      return v2;
    default:
      if (v2.length < 4 || v2.length > 300 || /\s/.test(v2)) throw new HttpError(400, `${k}: valor inv\xE1lido`);
      return v2;
  }
}
async function saveCreds(changes, author) {
  const { values, meta } = await readStored();
  const changed = [];
  for (const [k, raw] of Object.entries(changes)) {
    if (!CRED_KEYS.includes(k)) throw new HttpError(400, `Campo desconhecido: ${k}`);
    const ck = k;
    if (fromEnv.has(ck)) throw new HttpError(409, `${ck} est\xE1 definido na Vercel; troque por l\xE1`);
    if (raw === null || raw === "") {
      if (values[ck]) {
        delete values[ck];
        changed.push(ck);
      }
      continue;
    }
    if (typeof raw !== "string") throw new HttpError(400, `${ck}: valor inv\xE1lido`);
    values[ck] = normalizeCred(ck, raw);
    changed.push(ck);
  }
  if (changed.length) {
    await kvSet(KV, { v: (meta?.v ?? 0) + 1, data: seal(values), updatedAt: (/* @__PURE__ */ new Date()).toISOString(), updatedBy: author });
    await applyCreds(true);
  }
  return changed;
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
  "GET live/stream": async (req) => {
    await requireUser(req);
    return liveStream(req);
  },
  "GET live": async (req) => {
    await requireUser(req);
    return json(await liveSnapshot(/* @__PURE__ */ new Date(), { refresh: true }));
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
      ga4: { configurada: gaConfigured(), propriedades: gaProperties(), contaDeServico: gaCreds()?.client_email ?? null },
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
    const token3 = b2.rotate ? await rotateSecret("HERMES_MCP_TOKEN") : await getSecret("HERMES_MCP_TOKEN");
    await audit(me.name, b2.rotate ? "Gerar novo token do Hermes" : "Ver token do Hermes", "MCP", "", "", "", "Real");
    return json({ token: token3 });
  },
  "GET integrations/credentials": async (req) => {
    await requireUser(req, "configurar");
    return json(await credsStatus());
  },
  "PUT integrations/credentials": async (req) => {
    const me = await requireUser(req, "configurar");
    const b2 = await body(req);
    const changed = await saveCreds(b2?.values ?? {}, me.name);
    if (changed.some((k) => k.startsWith("KIWIFY"))) await kvSet("kiwify_token", { token: "", exp: 0 });
    if (changed.some((k) => k.startsWith("GA4"))) await resetGaToken();
    if (changed.length) await audit(me.name, "Atualizar credenciais de integra\xE7\xE3o", changed.join(", "), "", "", "", "Real");
    return json({ alterados: changed, ...await credsStatus() });
  },
  "POST integrations/test": async (req) => {
    const me = await requireUser(req, "configurar");
    const b2 = await body(req);
    const alvo = str(b2.alvo, 20);
    let r;
    try {
      if (alvo === "kiwify") {
        if (!kiwifyConfigured()) throw new HttpError(400, "Preencha client_id, client_secret e account_id da Kiwify");
        r = await testKiwify();
      } else if (alvo === "meta") {
        if (!metaConfigured()) throw new HttpError(400, "Preencha o token e as contas de an\xFAncio da Meta");
        const contas = await testMeta();
        if (contas.every((c) => c.erro)) throw new HttpError(502, contas[0]?.erro ?? "Meta recusou");
        r = { contas };
      } else if (alvo === "ga4") {
        if (!gaConfigured()) throw new HttpError(400, "Envie o arquivo .json da conta de servi\xE7o e o ID da propriedade");
        await resetGaToken();
        const g2 = await gaLive(fetch);
        if (g2.errors.length && !g2.activeUsers) throw new HttpError(502, g2.errors[0]);
        r = { visitantesAgora: g2.activeUsers, propriedades: g2.properties, avisos: g2.errors };
      } else throw new HttpError(400, "Alvo inv\xE1lido");
      await audit(me.name, `Testar conex\xE3o ${alvo}`, alvo, "", "", "", "OK");
      return json({ ok: true, ...r });
    } catch (e) {
      await audit(me.name, `Testar conex\xE3o ${alvo}`, alvo, "", "", "", "Falhou");
      throw e;
    }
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
  "GET instagram/accounts": async (req) => {
    await requireUser(req);
    const contas = await db()("select id, username, name, page_name, followers, posts, picture, connected, automacao, horarios, tema, voice_id, updated_at from ig_accounts order by connected desc, username");
    return json({ contas, ultimaSync: await igLastSync() });
  },
  "POST instagram/sync": async (req) => {
    const me = await requireUser(req, "configurar");
    const d2 = await igSync();
    await audit(me.name, "Instagram: sincronizar contas", `${d2.contas.length} conta(s)`, "", "", JSON.stringify({ faltam: d2.faltam, erro: d2.erro }).slice(0, 300), "Real");
    return json({ contas: d2.contas.length, faltam: d2.faltam, permissoes: d2.permissoes, erro: d2.erro, permErro: d2.permErro, nomes: d2.contas.map((c) => "@" + c.username) });
  },
  "GET scope": async (req) => {
    await requireUser(req);
    const sc = await loadScope();
    return json({ produtos: sc.produtos, campanhas: sc.campanhas });
  },
  "PUT scope/product": async (req) => {
    const me = await requireUser(req, "configurar");
    const b2 = await body(req);
    const id = str(b2.id, 64);
    const incluido = b2.incluido === null ? null : typeof b2.incluido === "boolean" ? b2.incluido : void 0;
    const operacao = b2.operacao === void 0 ? void 0 : str(b2.operacao, 60) || null;
    if (!await setProductScope(id, { incluido, operacao })) throw new HttpError(404, "Produto n\xE3o encontrado");
    await kvSet("scope_rev", { at: Date.now() });
    await audit(me.name, "Escopo: produto", id, "", "", JSON.stringify({ incluido, operacao }), "Real");
    return json({ ok: true });
  },
  "PUT scope/campaign": async (req) => {
    const me = await requireUser(req, "configurar");
    const b2 = await body(req);
    const id = str(b2.id, 64);
    if (!/^\d{1,40}$/.test(id)) throw new HttpError(400, "Campanha inv\xE1lida");
    const incluido = b2.incluido === null ? null : typeof b2.incluido === "boolean" ? b2.incluido : void 0;
    const produtoId = b2.produtoId === void 0 ? void 0 : str(b2.produtoId, 64) || null;
    await setCampaignScope(id, { incluido, produtoId }, me.name);
    await kvSet("scope_rev", { at: Date.now() });
    await audit(me.name, "Escopo: campanha", id, "", "", JSON.stringify({ incluido, produtoId }), "Real");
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
  const key2 = `${kind}:${target}:${payload.daily_budget_cents ?? ""}`;
  const open2 = await db()("select id, status from actions where key = $1", [key2]);
  if (open2[0] && ["proposta", "executando"].includes(open2[0].status)) return { id: open2[0].id, duplicado: true, status: open2[0].status };
  const id = "act-" + randomUUID2();
  const k = open2[0] ? `${key2}#${Date.now()}` : key2;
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
    await applyCreds();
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
