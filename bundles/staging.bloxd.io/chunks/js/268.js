/*! For license information please see qj933q.268.cc4b6db1.chunk.js.LICENSE.txt */
export const id = 268;
export const ids = [268, 275];
export const modules = {
  40316: ss => {
    ss.exports = function(ss) {
      return null != ss && null != ss.constructor && "function" === typeof ss.constructor.isBuffer && ss.constructor.isBuffer(ss)
    }
  },
  40298: (ss, Qs, fs) => {
    var Ts = fs(40301),
      ws = fs(40310),
      Ds = fs(40316);
    fs.g.__TYPEDARRAY_POOL || (fs.g.__TYPEDARRAY_POOL = {
      UINT8: ws([32, 0]),
      UINT16: ws([32, 0]),
      UINT32: ws([32, 0]),
      INT8: ws([32, 0]),
      INT16: ws([32, 0]),
      INT32: ws([32, 0]),
      FLOAT: ws([32, 0]),
      DOUBLE: ws([32, 0]),
      DATA: ws([32, 0]),
      UINT8C: ws([32, 0]),
      BUFFER: ws([32, 0])
    });
    var Ks = "undefined" !== typeof Uint8ClampedArray,
      ls = fs.g.__TYPEDARRAY_POOL;
    ls.UINT8C || (ls.UINT8C = ws([32, 0])), ls.BUFFER || (ls.BUFFER = ws([32, 0]));
    var Fs = ls.DATA,
      vs = ls.BUFFER;

    function Us(ss) {
      if (ss) {
        var Qs = ss.length || ss.byteLength,
          fs = Ts.log2(Qs);
        Fs[fs].push(ss)
      }
    }

    function Hs(ss) {
      ss = Ts.nextPow2(ss);
      var Qs = Ts.log2(ss),
        fs = Fs[Qs];
      return fs.length > 0 ? fs.pop() : new ArrayBuffer(ss)
    }

    function as(ss) {
      return new Uint8Array(Hs(ss), 0, ss)
    }

    function Bs(ss) {
      return new Uint16Array(Hs(2 * ss), 0, ss)
    }

    function Os(ss) {
      return new Uint32Array(Hs(4 * ss), 0, ss)
    }

    function As(ss) {
      return new Int8Array(Hs(ss), 0, ss)
    }

    function Ms(ss) {
      return new Int16Array(Hs(2 * ss), 0, ss)
    }

    function ys(ss) {
      return new Int32Array(Hs(4 * ss), 0, ss)
    }

    function es(ss) {
      return new Float32Array(Hs(4 * ss), 0, ss)
    }

    function ns(ss) {
      return new Float64Array(Hs(8 * ss), 0, ss)
    }

    function Ns(ss) {
      return Ks ? new Uint8ClampedArray(Hs(ss), 0, ss) : as(ss)
    }

    function cs(ss) {
      return new DataView(Hs(ss), 0, ss)
    }
    Qs.free = function(ss) {
      if (Ds(ss)) vs[Ts.log2(ss.length)].push(ss);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(ss) && (ss = ss.buffer), !ss) return;
        var Qs = ss.length || ss.byteLength,
          fs = 0 | Ts.log2(Qs);
        Fs[fs].push(ss)
      }
    }, Qs.freeUint8 = Qs.freeUint16 = Qs.freeUint32 = Qs.freeInt8 = Qs.freeInt16 = Qs.freeInt32 = Qs.freeFloat32 = Qs.freeFloat = Qs.freeFloat64 = Qs.freeDouble = Qs.freeUint8Clamped = Qs.freeDataView = function(ss) {
      Us(ss.buffer)
    }, Qs.freeArrayBuffer = Us, Qs.freeBuffer = function(ss) {
      vs[Ts.log2(ss.length)].push(ss)
    }, Qs.malloc = function(ss, Qs) {
      if (void 0 === Qs || "arraybuffer" === Qs) return Hs(ss);
      switch (Qs) {
        case "uint8":
          return as(ss);
        case "uint16":
          return Bs(ss);
        case "uint32":
          return Os(ss);
        case "int8":
          return As(ss);
        case "int16":
          return Ms(ss);
        case "int32":
          return ys(ss);
        case "float":
        case "float32":
          return es(ss);
        case "double":
        case "float64":
          return ns(ss);
        case "uint8_clamped":
          return Ns(ss);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return cs(ss);
        default:
          return null
      }
      return null
    }, Qs.mallocArrayBuffer = Hs, Qs.mallocUint8 = as, Qs.mallocUint16 = Bs, Qs.mallocUint32 = Os, Qs.mallocInt8 = As, Qs.mallocInt16 = Ms, Qs.mallocInt32 = ys, Qs.mallocFloat32 = Qs.mallocFloat = es, Qs.mallocFloat64 = Qs.mallocDouble = ns, Qs.mallocUint8Clamped = Ns, Qs.mallocDataView = cs, Qs.clearCache = function() {
      for (var ss = 0; ss < 32; ++ss) ls.UINT8[ss].length = 0, ls.UINT16[ss].length = 0, ls.UINT32[ss].length = 0, ls.INT8[ss].length = 0, ls.INT16[ss].length = 0, ls.INT32[ss].length = 0, ls.FLOAT[ss].length = 0, ls.DOUBLE[ss].length = 0, ls.UINT8C[ss].length = 0, Fs[ss].length = 0, vs[ss].length = 0
    }
  },
  40301: (ss, Qs) => {
    function fs(ss) {
      var Qs = 32;
      return (ss &= -ss) && Qs--, 65535 & ss && (Qs -= 16), 16711935 & ss && (Qs -= 8), 252645135 & ss && (Qs -= 4), 858993459 & ss && (Qs -= 2), 1431655765 & ss && (Qs -= 1), Qs
    }
    Qs.INT_BITS = 32, Qs.INT_MAX = 2147483647, Qs.INT_MIN = -1 << 31, Qs.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, Qs.abs = function(ss) {
      var Qs = ss >> 31;
      return (ss ^ Qs) - Qs
    }, Qs.min = function(ss, Qs) {
      return Qs ^ (ss ^ Qs) & -(ss < Qs)
    }, Qs.max = function(ss, Qs) {
      return ss ^ (ss ^ Qs) & -(ss < Qs)
    }, Qs.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, Qs.log2 = function(ss) {
      var Qs, fs;
      return Qs = (ss > 65535) << 4, Qs |= fs = ((ss >>>= Qs) > 255) << 3, Qs |= fs = ((ss >>>= fs) > 15) << 2, (Qs |= fs = ((ss >>>= fs) > 3) << 1) | (ss >>>= fs) >> 1
    }, Qs.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, Qs.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, Qs.countTrailingZeros = fs, Qs.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, Qs.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, Qs.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var Ts = new Array(256);
    ! function(ss) {
      for (var Qs = 0; Qs < 256; ++Qs) {
        var fs = Qs,
          Ts = Qs,
          ws = 7;
        for (fs >>>= 1; fs; fs >>>= 1) Ts <<= 1, Ts |= 1 & fs, --ws;
        ss[Qs] = Ts << ws & 255
      }
    }(Ts), Qs.reverse = function(ss) {
      return Ts[255 & ss] << 24 | Ts[ss >>> 8 & 255] << 16 | Ts[ss >>> 16 & 255] << 8 | Ts[ss >>> 24 & 255]
    }, Qs.interleave2 = function(ss, Qs) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (Qs = 1431655765 & ((Qs = 858993459 & ((Qs = 252645135 & ((Qs = 16711935 & ((Qs &= 65535) | Qs << 8)) | Qs << 4)) | Qs << 2)) | Qs << 1)) << 1
    }, Qs.deinterleave2 = function(ss, Qs) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> Qs & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, Qs.interleave3 = function(ss, Qs, fs) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (Qs = 1227133513 & ((Qs = 3272356035 & ((Qs = 251719695 & ((Qs = 4278190335 & ((Qs &= 1023) | Qs << 16)) | Qs << 8)) | Qs << 4)) | Qs << 2)) << 1) | (fs = 1227133513 & ((fs = 3272356035 & ((fs = 251719695 & ((fs = 4278190335 & ((fs &= 1023) | fs << 16)) | fs << 8)) | fs << 4)) | fs << 2)) << 2
    }, Qs.deinterleave3 = function(ss, Qs) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> Qs & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, Qs.nextCombination = function(ss) {
      var Qs = ss | ss - 1;
      return Qs + 1 | (~Qs & -~Qs) - 1 >>> fs(ss) + 1
    }
  },
  40296: (ss, Qs, fs) => {
    ss.exports = function(ss, Qs, fs) {
      switch (arguments.length) {
        case 1:
          return Ts = [], vs(ws = ss, ws, Us, !0), Ts;
        case 2:
          return "function" === typeof Qs ? vs(ss, ss, Qs, !0) : function(ss, Qs) {
            return Ts = [], vs(ss, Qs, Us, !1), Ts
          }(ss, Qs);
        case 3:
          return vs(ss, Qs, fs, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var ws
    };
    var Ts, ws = fs(40298),
      Ds = fs(40321),
      Ks = fs(40337);

    function ls(ss, Qs) {
      for (var fs = 0; fs < ss; ++fs)
        if (!(Qs[fs] <= Qs[fs + ss])) return !0;
      return !1
    }

    function Fs(ss, Qs, fs, Ts) {
      for (var ws = 0, Ds = 0, Ks = 0, Fs = ss.length; Ks < Fs; ++Ks) {
        var vs = ss[Ks];
        if (!ls(Qs, vs)) {
          for (var Us = 0; Us < 2 * Qs; ++Us) fs[ws++] = vs[Us];
          Ts[Ds++] = Ks
        }
      }
      return Ds
    }

    function vs(ss, Qs, fs, Ts) {
      var ls = ss.length,
        vs = Qs.length;
      if (!(ls <= 0 || vs <= 0)) {
        var Us = ss[0].length >>> 1;
        if (!(Us <= 0)) {
          var Hs, as = ws.mallocDouble(2 * Us * ls),
            Bs = ws.mallocInt32(ls);
          if ((ls = Fs(ss, Us, as, Bs)) > 0) {
            if (1 === Us && Ts) Ds.init(ls), Hs = Ds.sweepComplete(Us, fs, 0, ls, as, Bs, 0, ls, as, Bs);
            else {
              var Os = ws.mallocDouble(2 * Us * vs),
                As = ws.mallocInt32(vs);
              (vs = Fs(Qs, Us, Os, As)) > 0 && (Ds.init(ls + vs), Hs = 1 === Us ? Ds.sweepBipartite(Us, fs, 0, ls, as, Bs, 0, vs, Os, As) : Ks(Us, fs, Ts, ls, as, Bs, vs, Os, As), ws.free(Os), ws.free(As))
            }
            ws.free(as), ws.free(Bs)
          }
          return Hs
        }
      }
    }

    function Us(ss, Qs) {
      Ts.push([ss, Qs])
    }
  },
  40341: (ss, Qs) => {
    var fs = "d",
      Ts = "ax",
      ws = "fp",
      Ds = "es",
      Ks = "rs",
      ls = "re",
      Fs = "rb",
      vs = "bs",
      Us = "be",
      Hs = "bb",
      as = [fs, Ts, "vv", Ks, ls, Fs, "ri", vs, Us, Hs, "bi"];

    function Bs(ss) {
      var Qs = "bruteForce" + (ss ? "Full" : "Partial"),
        Ts = [],
        Ks = as.slice();
      ss || Ks.splice(3, 0, ws);
      var ls = ["function " + Qs + "(" + Ks.join() + "){"];

      function Fs(Qs, ws) {
        var Ks = function(ss, Qs, Ts) {
          var ws = "bruteForce" + (ss ? "Red" : "Blue") + (Qs ? "Flip" : "") + (Ts ? "Full" : ""),
            Ks = ["function ", ws, "(", as.join(), "){", "var ", Ds, "=2*", fs, ";"],
            ls = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            Fs = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Ts ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return ss ? Ks.push(ls, "Q", ":", Fs) : Ks.push(Fs, "Q", ":", ls), Ts ? Ks.push("if(y1<x0||x1<y0)continue;") : Qs ? Ks.push("if(y0<=x0||x1<y0)continue;") : Ks.push("if(y0<x0||x1<y0)continue;"), Ks.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), Qs ? Ks.push("yi,xi") : Ks.push("xi,yi"), Ks.push(");if(rv!==void 0)return rv;}}}"), {
            name: ws,
            code: Ks.join("")
          }
        }(Qs, ws, ss);
        Ts.push(Ks.code), ls.push("return " + Ks.name + "(" + as.join() + ");")
      }
      ls.push("if(re-rs>be-bs){"), ss ? (Fs(!0, !1), ls.push("}else{"), Fs(!1, !1)) : (ls.push("if(fp){"), Fs(!0, !0), ls.push("}else{"), Fs(!0, !1), ls.push("}}else{if(fp){"), Fs(!1, !0), ls.push("}else{"), Fs(!1, !1), ls.push("}")), ls.push("}}return " + Qs);
      var vs = Ts.join("") + ls.join("");
      return new Function(vs)()
    }
    Qs.partial = Bs(!1), Qs.full = Bs(!0)
  },
  40337: (ss, Qs, fs) => {
    ss.exports = function(ss, Qs, fs, Ds, Us, Ls, ds, ts, rs) {
      ! function(ss, Qs) {
        var fs = 8 * ws.log2(Qs + 1) * (ss + 1) | 0,
          Ds = ws.nextPow2(Ns * fs);
        Gs.length < Ds && (Ts.free(Gs), Gs = Ts.mallocInt32(Ds));
        var Ks = ws.nextPow2(cs * fs);
        Cs.length < Ks && (Ts.free(Cs), Cs = Ts.mallocDouble(Ks))
      }(ss, Ds + ds);
      var us, Is = 0,
        ps = 2 * ss;
      ks(Is++, 0, 0, Ds, 0, ds, fs ? 16 : 0, -1 / 0, 1 / 0), fs || ks(Is++, 0, 0, ds, 0, Ds, 1, -1 / 0, 1 / 0);
      for (; Is > 0;) {
        var xs = (Is -= 1) * Ns,
          qs = Gs[xs],
          ms = Gs[xs + 1],
          is = Gs[xs + 2],
          Vs = Gs[xs + 3],
          Es = Gs[xs + 4],
          zs = Gs[xs + 5],
          Ys = Is * cs,
          gs = Cs[Ys],
          bs = Cs[Ys + 1],
          Ws = 1 & zs,
          Xs = !!(16 & zs),
          Rs = Us,
          Ps = Ls,
          os = ts,
          Ss = rs;
        if (Ws && (Rs = ts, Ps = rs, os = Us, Ss = Ls), !(2 & zs && ms >= (is = Ms(ss, qs, ms, is, Rs, Ps, bs))) && !(4 & zs && (ms = ys(ss, qs, ms, is, Rs, Ps, gs)) >= is)) {
          var sQ = is - ms,
            QQ = Es - Vs;
          if (Xs) {
            if (ss * sQ * (sQ + QQ) < Bs) {
              if (void 0 !== (us = Fs.scanComplete(ss, qs, Qs, ms, is, Rs, Ps, Vs, Es, os, Ss))) return us;
              continue
            }
          } else {
            if (ss * Math.min(sQ, QQ) < Hs) {
              if (void 0 !== (us = Ks(ss, qs, Qs, Ws, ms, is, Rs, Ps, Vs, Es, os, Ss))) return us;
              continue
            }
            if (ss * sQ * QQ < as) {
              if (void 0 !== (us = Fs.scanBipartite(ss, qs, Qs, Ws, ms, is, Rs, Ps, Vs, Es, os, Ss))) return us;
              continue
            }
          }
          var fQ = Os(ss, qs, ms, is, Rs, Ps, gs, bs);
          if (ms < fQ)
            if (ss * (fQ - ms) < Hs) {
              if (void 0 !== (us = ls(ss, qs + 1, Qs, ms, fQ, Rs, Ps, Vs, Es, os, Ss))) return us
            } else if (qs === ss - 2) {
            if (void 0 !== (us = Ws ? Fs.sweepBipartite(ss, Qs, Vs, Es, os, Ss, ms, fQ, Rs, Ps) : Fs.sweepBipartite(ss, Qs, ms, fQ, Rs, Ps, Vs, Es, os, Ss))) return us
          } else ks(Is++, qs + 1, ms, fQ, Vs, Es, Ws, -1 / 0, 1 / 0), ks(Is++, qs + 1, Vs, Es, ms, fQ, 1 ^ Ws, -1 / 0, 1 / 0);
          if (fQ < is) {
            var TQ = vs(ss, qs, Vs, Es, os, Ss),
              wQ = os[ps * TQ + qs],
              DQ = As(ss, qs, TQ, Es, os, Ss, wQ);
            if (DQ < Es && ks(Is++, qs, fQ, is, DQ, Es, (4 | Ws) + (Xs ? 16 : 0), wQ, bs), Vs < TQ && ks(Is++, qs, fQ, is, Vs, TQ, (2 | Ws) + (Xs ? 16 : 0), gs, wQ), TQ + 1 === DQ) {
              if (void 0 !== (us = Xs ? Zs(ss, qs, Qs, fQ, is, Rs, Ps, TQ, os, Ss[TQ]) : hs(ss, qs, Qs, Ws, fQ, is, Rs, Ps, TQ, os, Ss[TQ]))) return us
            } else if (TQ < DQ) {
              var KQ;
              if (Xs) {
                if (fQ < (KQ = es(ss, qs, fQ, is, Rs, Ps, wQ))) {
                  var lQ = As(ss, qs, fQ, KQ, Rs, Ps, wQ);
                  if (qs === ss - 2) {
                    if (fQ < lQ && void 0 !== (us = Fs.sweepComplete(ss, Qs, fQ, lQ, Rs, Ps, TQ, DQ, os, Ss))) return us;
                    if (lQ < KQ && void 0 !== (us = Fs.sweepBipartite(ss, Qs, lQ, KQ, Rs, Ps, TQ, DQ, os, Ss))) return us
                  } else fQ < lQ && ks(Is++, qs + 1, fQ, lQ, TQ, DQ, 16, -1 / 0, 1 / 0), lQ < KQ && (ks(Is++, qs + 1, lQ, KQ, TQ, DQ, 0, -1 / 0, 1 / 0), ks(Is++, qs + 1, TQ, DQ, lQ, KQ, 1, -1 / 0, 1 / 0))
                }
              } else fQ < (KQ = Ws ? ns(ss, qs, fQ, is, Rs, Ps, wQ) : es(ss, qs, fQ, is, Rs, Ps, wQ)) && (qs === ss - 2 ? us = Ws ? Fs.sweepBipartite(ss, Qs, TQ, DQ, os, Ss, fQ, KQ, Rs, Ps) : Fs.sweepBipartite(ss, Qs, fQ, KQ, Rs, Ps, TQ, DQ, os, Ss) : (ks(Is++, qs + 1, fQ, KQ, TQ, DQ, Ws, -1 / 0, 1 / 0), ks(Is++, qs + 1, TQ, DQ, fQ, KQ, 1 ^ Ws, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var Ts = fs(40298),
      ws = fs(40301),
      Ds = fs(40341),
      Ks = Ds.partial,
      ls = Ds.full,
      Fs = fs(40321),
      vs = fs(40343),
      Us = fs(40346),
      Hs = 128,
      as = 1 << 22,
      Bs = 1 << 22,
      Os = Us("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      As = Us("lo===p0", ["p0"]),
      Ms = Us("lo<p0", ["p0"]),
      ys = Us("hi<=p0", ["p0"]),
      es = Us("lo<=p0&&p0<=hi", ["p0"]),
      ns = Us("lo<p0&&p0<=hi", ["p0"]),
      Ns = 6,
      cs = 2,
      Gs = Ts.mallocInt32(1024),
      Cs = Ts.mallocDouble(1024);

    function ks(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
      var vs = Ns * ss;
      Gs[vs] = Qs, Gs[vs + 1] = fs, Gs[vs + 2] = Ts, Gs[vs + 3] = ws, Gs[vs + 4] = Ds, Gs[vs + 5] = Ks;
      var Us = cs * ss;
      Cs[Us] = ls, Cs[Us + 1] = Fs
    }

    function hs(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us) {
      var Hs = 2 * ss,
        as = Fs * Hs,
        Bs = vs[as + Qs];
      ss: for (var Os = ws, As = ws * Hs; Os < Ds; ++Os, As += Hs) {
        var Ms = Ks[As + Qs],
          ys = Ks[As + Qs + ss];
        if (!(Bs < Ms || ys < Bs) && (!Ts || Bs !== Ms)) {
          for (var es, ns = ls[Os], Ns = Qs + 1; Ns < ss; ++Ns) {
            Ms = Ks[As + Ns], ys = Ks[As + Ns + ss];
            var cs = vs[as + Ns],
              Gs = vs[as + Ns + ss];
            if (ys < cs || Gs < Ms) continue ss
          }
          if (void 0 !== (es = Ts ? fs(Us, ns) : fs(ns, Us))) return es
        }
      }
    }

    function Zs(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs) {
      var Us = 2 * ss,
        Hs = ls * Us,
        as = Fs[Hs + Qs];
      ss: for (var Bs = Ts, Os = Ts * Us; Bs < ws; ++Bs, Os += Us) {
        var As = Ks[Bs];
        if (As !== vs) {
          var Ms = Ds[Os + Qs],
            ys = Ds[Os + Qs + ss];
          if (!(as < Ms || ys < as)) {
            for (var es = Qs + 1; es < ss; ++es) {
              Ms = Ds[Os + es], ys = Ds[Os + es + ss];
              var ns = Fs[Hs + es],
                Ns = Fs[Hs + es + ss];
              if (ys < ns || Ns < Ms) continue ss
            }
            var cs = fs(As, vs);
            if (void 0 !== cs) return cs
          }
        }
      }
    }
  },
  40343: (ss, Qs, fs) => {
    ss.exports = function(ss, Qs, fs, Ks, ls, Fs) {
      if (Ks <= fs + 1) return fs;
      var vs = fs,
        Us = Ks,
        Hs = Ks + fs >>> 1,
        as = 2 * ss,
        Bs = Hs,
        Os = ls[as * Hs + Qs];
      for (; vs < Us;) {
        if (Us - vs < ws) {
          Ds(ss, Qs, vs, Us, ls, Fs), Os = ls[as * Hs + Qs];
          break
        }
        var As = Us - vs,
          Ms = Math.random() * As + vs | 0,
          ys = ls[as * Ms + Qs],
          es = Math.random() * As + vs | 0,
          ns = ls[as * es + Qs],
          Ns = Math.random() * As + vs | 0,
          cs = ls[as * Ns + Qs];
        ys <= ns ? cs >= ns ? (Bs = es, Os = ns) : ys >= cs ? (Bs = Ms, Os = ys) : (Bs = Ns, Os = cs) : ns >= cs ? (Bs = es, Os = ns) : cs >= ys ? (Bs = Ms, Os = ys) : (Bs = Ns, Os = cs);
        for (var Gs = as * (Us - 1), Cs = as * Bs, ks = 0; ks < as; ++ks, ++Gs, ++Cs) {
          var hs = ls[Gs];
          ls[Gs] = ls[Cs], ls[Cs] = hs
        }
        var Zs = Fs[Us - 1];
        Fs[Us - 1] = Fs[Bs], Fs[Bs] = Zs;
        for (Gs = as * (Us - 1), Cs = as * (Bs = Ts(ss, Qs, vs, Us - 1, ls, Fs, Os)), ks = 0; ks < as; ++ks, ++Gs, ++Cs) {
          hs = ls[Gs];
          ls[Gs] = ls[Cs], ls[Cs] = hs
        }
        Zs = Fs[Us - 1];
        if (Fs[Us - 1] = Fs[Bs], Fs[Bs] = Zs, Hs < Bs) {
          for (Us = Bs - 1; vs < Us && ls[as * (Us - 1) + Qs] === Os;) Us -= 1;
          Us += 1
        } else {
          if (!(Bs < Hs)) break;
          for (vs = Bs + 1; vs < Us && ls[as * vs + Qs] === Os;) vs += 1
        }
      }
      return Ts(ss, Qs, fs, Hs, ls, Fs, ls[as * Hs + Qs])
    };
    var Ts = fs(40346)("lo<p0", ["p0"]),
      ws = 8;

    function Ds(ss, Qs, fs, Ts, ws, Ds) {
      for (var Ks = 2 * ss, ls = Ks * (fs + 1) + Qs, Fs = fs + 1; Fs < Ts; ++Fs, ls += Ks)
        for (var vs = ws[ls], Us = Fs, Hs = Ks * (Fs - 1); Us > fs && ws[Hs + Qs] > vs; --Us, Hs -= Ks) {
          for (var as = Hs, Bs = Hs + Ks, Os = 0; Os < Ks; ++Os, ++as, ++Bs) {
            var As = ws[as];
            ws[as] = ws[Bs], ws[Bs] = As
          }
          var Ms = Ds[Us];
          Ds[Us] = Ds[Us - 1], Ds[Us - 1] = Ms
        }
    }
  },
  40346: ss => {
    ss.exports = function(ss, fs) {
      var Ts = "abcdef".split("").concat(fs),
        ws = [];
      ss.indexOf("lo") >= 0 && ws.push("lo=e[k+n]");
      ss.indexOf("hi") >= 0 && ws.push("hi=e[k+o]");
      return Ts.push(Qs.replace("_", ws.join()).replace("$", ss)), Function.apply(void 0, Ts)
    };
    var Qs = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  40328: ss => {
    ss.exports = function(ss, Ts) {
      Ts <= 4 * Qs ? fs(0, Ts - 1, ss) : vs(0, Ts - 1, ss)
    };
    var Qs = 32;

    function fs(ss, Qs, fs) {
      for (var Ts = 2 * (ss + 1), ws = ss + 1; ws <= Qs; ++ws) {
        for (var Ds = fs[Ts++], Ks = fs[Ts++], ls = ws, Fs = Ts - 2; ls-- > ss;) {
          var vs = fs[Fs - 2],
            Us = fs[Fs - 1];
          if (vs < Ds) break;
          if (vs === Ds && Us < Ks) break;
          fs[Fs] = vs, fs[Fs + 1] = Us, Fs -= 2
        }
        fs[Fs] = Ds, fs[Fs + 1] = Ks
      }
    }

    function Ts(ss, Qs, fs) {
      Qs *= 2;
      var Ts = fs[ss *= 2],
        ws = fs[ss + 1];
      fs[ss] = fs[Qs], fs[ss + 1] = fs[Qs + 1], fs[Qs] = Ts, fs[Qs + 1] = ws
    }

    function ws(ss, Qs, fs) {
      Qs *= 2, fs[ss *= 2] = fs[Qs], fs[ss + 1] = fs[Qs + 1]
    }

    function Ds(ss, Qs, fs, Ts) {
      Qs *= 2, fs *= 2;
      var ws = Ts[ss *= 2],
        Ds = Ts[ss + 1];
      Ts[ss] = Ts[Qs], Ts[ss + 1] = Ts[Qs + 1], Ts[Qs] = Ts[fs], Ts[Qs + 1] = Ts[fs + 1], Ts[fs] = ws, Ts[fs + 1] = Ds
    }

    function Ks(ss, Qs, fs, Ts, ws) {
      Qs *= 2, ws[ss *= 2] = ws[Qs], ws[Qs] = fs, ws[ss + 1] = ws[Qs + 1], ws[Qs + 1] = Ts
    }

    function ls(ss, Qs, fs) {
      Qs *= 2;
      var Ts = fs[ss *= 2],
        ws = fs[Qs];
      return !(Ts < ws) && (Ts !== ws || fs[ss + 1] > fs[Qs + 1])
    }

    function Fs(ss, Qs, fs, Ts) {
      var ws = Ts[ss *= 2];
      return ws < Qs || ws === Qs && Ts[ss + 1] < fs
    }

    function vs(ss, Us, Hs) {
      var as = (Us - ss + 1) / 6 | 0,
        Bs = ss + as,
        Os = Us - as,
        As = ss + Us >> 1,
        Ms = As - as,
        ys = As + as,
        es = Bs,
        ns = Ms,
        Ns = As,
        cs = ys,
        Gs = Os,
        Cs = ss + 1,
        ks = Us - 1,
        hs = 0;
      ls(es, ns, Hs) && (hs = es, es = ns, ns = hs), ls(cs, Gs, Hs) && (hs = cs, cs = Gs, Gs = hs), ls(es, Ns, Hs) && (hs = es, es = Ns, Ns = hs), ls(ns, Ns, Hs) && (hs = ns, ns = Ns, Ns = hs), ls(es, cs, Hs) && (hs = es, es = cs, cs = hs), ls(Ns, cs, Hs) && (hs = Ns, Ns = cs, cs = hs), ls(ns, Gs, Hs) && (hs = ns, ns = Gs, Gs = hs), ls(ns, Ns, Hs) && (hs = ns, ns = Ns, Ns = hs), ls(cs, Gs, Hs) && (hs = cs, cs = Gs, Gs = hs);
      for (var Zs = Hs[2 * ns], Ls = Hs[2 * ns + 1], ds = Hs[2 * cs], ts = Hs[2 * cs + 1], rs = 2 * es, us = 2 * Ns, Is = 2 * Gs, ps = 2 * Bs, xs = 2 * As, qs = 2 * Os, ms = 0; ms < 2; ++ms) {
        var is = Hs[rs + ms],
          Vs = Hs[us + ms],
          Es = Hs[Is + ms];
        Hs[ps + ms] = is, Hs[xs + ms] = Vs, Hs[qs + ms] = Es
      }
      ws(Ms, ss, Hs), ws(ys, Us, Hs);
      for (var zs = Cs; zs <= ks; ++zs)
        if (Fs(zs, Zs, Ls, Hs)) zs !== Cs && Ts(zs, Cs, Hs), ++Cs;
        else if (!Fs(zs, ds, ts, Hs))
        for (;;) {
          if (Fs(ks, ds, ts, Hs)) {
            Fs(ks, Zs, Ls, Hs) ? (Ds(zs, Cs, ks, Hs), ++Cs, --ks) : (Ts(zs, ks, Hs), --ks);
            break
          }
          if (--ks < zs) break
        }
      Ks(ss, Cs - 1, Zs, Ls, Hs), Ks(Us, ks + 1, ds, ts, Hs), Cs - 2 - ss <= Qs ? fs(ss, Cs - 2, Hs) : vs(ss, Cs - 2, Hs), Us - (ks + 2) <= Qs ? fs(ks + 2, Us, Hs) : vs(ks + 2, Us, Hs), ks - Cs <= Qs ? fs(Cs, ks, Hs) : vs(Cs, ks, Hs)
    }
  },
  40321: (ss, Qs, fs) => {
    ss.exports = {
      init: function(ss) {
        var Qs = ws.nextPow2(ss);
        Fs.length < Qs && (Ts.free(Fs), Fs = Ts.mallocInt32(Qs));
        vs.length < Qs && (Ts.free(vs), vs = Ts.mallocInt32(Qs));
        Us.length < Qs && (Ts.free(Us), Us = Ts.mallocInt32(Qs));
        Hs.length < Qs && (Ts.free(Hs), Hs = Ts.mallocInt32(Qs));
        as.length < Qs && (Ts.free(as), as = Ts.mallocInt32(Qs));
        Bs.length < Qs && (Ts.free(Bs), Bs = Ts.mallocInt32(Qs));
        var fs = 8 * Qs;
        Os.length < fs && (Ts.free(Os), Os = Ts.mallocDouble(fs))
      },
      sweepBipartite: function(ss, Qs, fs, Ts, ws, ls, as, Bs, ys, es) {
        for (var ns = 0, Ns = 2 * ss, cs = ss - 1, Gs = Ns - 1, Cs = fs; Cs < Ts; ++Cs) {
          var ks = ls[Cs],
            hs = Ns * Cs;
          Os[ns++] = ws[hs + cs], Os[ns++] = -(ks + 1), Os[ns++] = ws[hs + Gs], Os[ns++] = ks
        }
        for (Cs = as; Cs < Bs; ++Cs) {
          ks = es[Cs] + Ks;
          var Zs = Ns * Cs;
          Os[ns++] = ys[Zs + cs], Os[ns++] = -ks, Os[ns++] = ys[Zs + Gs], Os[ns++] = ks
        }
        var Ls = ns >>> 1;
        Ds(Os, Ls);
        var ds = 0,
          ts = 0;
        for (Cs = 0; Cs < Ls; ++Cs) {
          var rs = 0 | Os[2 * Cs + 1];
          if (rs >= Ks) As(Us, Hs, ts--, rs = rs - Ks | 0);
          else if (rs >= 0) As(Fs, vs, ds--, rs);
          else if (rs <= -Ks) {
            rs = -rs - Ks | 0;
            for (var us = 0; us < ds; ++us) {
              if (void 0 !== (Is = Qs(Fs[us], rs))) return Is
            }
            Ms(Us, Hs, ts++, rs)
          } else {
            rs = -rs - 1 | 0;
            for (us = 0; us < ts; ++us) {
              var Is;
              if (void 0 !== (Is = Qs(rs, Us[us]))) return Is
            }
            Ms(Fs, vs, ds++, rs)
          }
        }
      },
      sweepComplete: function(ss, Qs, fs, Ts, ws, Ks, ls, ys, es, ns) {
        for (var Ns = 0, cs = 2 * ss, Gs = ss - 1, Cs = cs - 1, ks = fs; ks < Ts; ++ks) {
          var hs = Ks[ks] + 1 << 1,
            Zs = cs * ks;
          Os[Ns++] = ws[Zs + Gs], Os[Ns++] = -hs, Os[Ns++] = ws[Zs + Cs], Os[Ns++] = hs
        }
        for (ks = ls; ks < ys; ++ks) {
          hs = ns[ks] + 1 << 1;
          var Ls = cs * ks;
          Os[Ns++] = es[Ls + Gs], Os[Ns++] = 1 | -hs, Os[Ns++] = es[Ls + Cs], Os[Ns++] = 1 | hs
        }
        var ds = Ns >>> 1;
        Ds(Os, ds);
        var ts = 0,
          rs = 0,
          us = 0;
        for (ks = 0; ks < ds; ++ks) {
          var Is = 0 | Os[2 * ks + 1],
            ps = 1 & Is;
          if (ks < ds - 1 && Is >> 1 === Os[2 * ks + 3] >> 1 && (ps = 2, ks += 1), Is < 0) {
            for (var xs = -(Is >> 1) - 1, qs = 0; qs < us; ++qs) {
              if (void 0 !== (ms = Qs(as[qs], xs))) return ms
            }
            if (0 !== ps)
              for (qs = 0; qs < ts; ++qs) {
                if (void 0 !== (ms = Qs(Fs[qs], xs))) return ms
              }
            if (1 !== ps)
              for (qs = 0; qs < rs; ++qs) {
                var ms;
                if (void 0 !== (ms = Qs(Us[qs], xs))) return ms
              }
            0 === ps ? Ms(Fs, vs, ts++, xs) : 1 === ps ? Ms(Us, Hs, rs++, xs) : 2 === ps && Ms(as, Bs, us++, xs)
          } else {
            xs = (Is >> 1) - 1;
            0 === ps ? As(Fs, vs, ts--, xs) : 1 === ps ? As(Us, Hs, rs--, xs) : 2 === ps && As(as, Bs, us--, xs)
          }
        }
      },
      scanBipartite: function(ss, Qs, fs, Ts, ws, ls, Us, Hs, as, Bs, ys, es) {
        var ns = 0,
          Ns = 2 * ss,
          cs = Qs,
          Gs = Qs + ss,
          Cs = 1,
          ks = 1;
        Ts ? ks = Ks : Cs = Ks;
        for (var hs = ws; hs < ls; ++hs) {
          var Zs = hs + Cs,
            Ls = Ns * hs;
          Os[ns++] = Us[Ls + cs], Os[ns++] = -Zs, Os[ns++] = Us[Ls + Gs], Os[ns++] = Zs
        }
        for (hs = as; hs < Bs; ++hs) {
          Zs = hs + ks;
          var ds = Ns * hs;
          Os[ns++] = ys[ds + cs], Os[ns++] = -Zs
        }
        var ts = ns >>> 1;
        Ds(Os, ts);
        var rs = 0;
        for (hs = 0; hs < ts; ++hs) {
          var us = 0 | Os[2 * hs + 1];
          if (us < 0) {
            var Is = !1;
            if ((Zs = -us) >= Ks ? (Is = !Ts, Zs -= Ks) : (Is = !!Ts, Zs -= 1), Is) Ms(Fs, vs, rs++, Zs);
            else {
              var ps = es[Zs],
                xs = Ns * Zs,
                qs = ys[xs + Qs + 1],
                ms = ys[xs + Qs + 1 + ss];
              ss: for (var is = 0; is < rs; ++is) {
                var Vs = Fs[is],
                  Es = Ns * Vs;
                if (!(ms < Us[Es + Qs + 1] || Us[Es + Qs + 1 + ss] < qs)) {
                  for (var zs = Qs + 2; zs < ss; ++zs)
                    if (ys[xs + zs + ss] < Us[Es + zs] || Us[Es + zs + ss] < ys[xs + zs]) continue ss;
                  var Ys, gs = Hs[Vs];
                  if (void 0 !== (Ys = Ts ? fs(ps, gs) : fs(gs, ps))) return Ys
                }
              }
            }
          } else As(Fs, vs, rs--, us - Cs)
        }
      },
      scanComplete: function(ss, Qs, fs, Ts, ws, ls, vs, Us, Hs, as, Bs) {
        for (var As = 0, Ms = 2 * ss, ys = Qs, es = Qs + ss, ns = Ts; ns < ws; ++ns) {
          var Ns = ns + Ks,
            cs = Ms * ns;
          Os[As++] = ls[cs + ys], Os[As++] = -Ns, Os[As++] = ls[cs + es], Os[As++] = Ns
        }
        for (ns = Us; ns < Hs; ++ns) {
          Ns = ns + 1;
          var Gs = Ms * ns;
          Os[As++] = as[Gs + ys], Os[As++] = -Ns
        }
        var Cs = As >>> 1;
        Ds(Os, Cs);
        var ks = 0;
        for (ns = 0; ns < Cs; ++ns) {
          var hs = 0 | Os[2 * ns + 1];
          if (hs < 0) {
            if ((Ns = -hs) >= Ks) Fs[ks++] = Ns - Ks;
            else {
              var Zs = Bs[Ns -= 1],
                Ls = Ms * Ns,
                ds = as[Ls + Qs + 1],
                ts = as[Ls + Qs + 1 + ss];
              ss: for (var rs = 0; rs < ks; ++rs) {
                var us = Fs[rs],
                  Is = vs[us];
                if (Is === Zs) break;
                var ps = Ms * us;
                if (!(ts < ls[ps + Qs + 1] || ls[ps + Qs + 1 + ss] < ds)) {
                  for (var xs = Qs + 2; xs < ss; ++xs)
                    if (as[Ls + xs + ss] < ls[ps + xs] || ls[ps + xs + ss] < as[Ls + xs]) continue ss;
                  var qs = fs(Is, Zs);
                  if (void 0 !== qs) return qs
                }
              }
            }
          } else {
            for (Ns = hs - Ks, rs = ks - 1; rs >= 0; --rs)
              if (Fs[rs] === Ns) {
                for (xs = rs + 1; xs < ks; ++xs) Fs[xs - 1] = Fs[xs];
                break
              }-- ks
          }
        }
      }
    };
    var Ts = fs(40298),
      ws = fs(40301),
      Ds = fs(40328),
      Ks = 1 << 28,
      ls = 1024,
      Fs = Ts.mallocInt32(ls),
      vs = Ts.mallocInt32(ls),
      Us = Ts.mallocInt32(ls),
      Hs = Ts.mallocInt32(ls),
      as = Ts.mallocInt32(ls),
      Bs = Ts.mallocInt32(ls),
      Os = Ts.mallocDouble(8192);

    function As(ss, Qs, fs, Ts) {
      var ws = Qs[Ts],
        Ds = ss[fs - 1];
      ss[ws] = Ds, Qs[Ds] = ws
    }

    function Ms(ss, Qs, fs, Ts) {
      ss[fs] = Ts, Qs[Ts] = fs
    }
  },
  40310: ss => {
    function Qs(ss, fs, Ts) {
      var ws = 0 | ss[Ts];
      if (ws <= 0) return [];
      var Ds, Ks = new Array(ws);
      if (Ts === ss.length - 1)
        for (Ds = 0; Ds < ws; ++Ds) Ks[Ds] = fs;
      else
        for (Ds = 0; Ds < ws; ++Ds) Ks[Ds] = Qs(ss, fs, Ts + 1);
      return Ks
    }
    ss.exports = function(ss, fs) {
      switch ("undefined" === typeof fs && (fs = 0), typeof ss) {
        case "number":
          if (ss > 0) return function(ss, Qs) {
            var fs, Ts;
            for (fs = new Array(ss), Ts = 0; Ts < ss; ++Ts) fs[Ts] = Qs;
            return fs
          }(0 | ss, fs);
          break;
        case "object":
          if ("number" === typeof ss.length) return Qs(ss, fs, 0)
      }
      return []
    }
  },
  40253: (ss, Qs, fs) => {
    ss.exports = function() {
      var ss = this;
      this.components = {}, this.comps = this.components;
      var Qs = this.components,
        fs = 1,
        ws = {},
        Ds = [],
        Ks = [],
        ls = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function Fs(ss, fs) {
        var Ts = Qs[fs],
          Ds = ws[fs],
          Ks = Ds.hash[ss];
        Ks && (Ds.remove(ss), Ts.Bx && (Ts.multi ? (Ks.forEach((Qs => {
          Qs && Ts.Bx(ss, Qs)
        })), Ks.length = 0) : Ts.Bx(ss, Ks)), ls.removals.push(Ds), vs())
      }

      function vs() {
        ls.timeout || (ls.timeout = !0, setTimeout(Us, 1))
      }

      function Us() {
        ls.timeout = !1, Hs()
      }

      function Hs() {
        ls.multiComps.length && function(ss) {
          for (var Qs = 0; Qs < ss.length; Qs++) {
            var {
              entID: fs,
              data: Ts
            } = ss[Qs], ws = Ts.hash[fs];
            if (ws) {
              for (var Ds = 0; Ds < ws.length; Ds++) ws[Ds] || (ws.splice(Ds, 1), Ds--);
              0 === ws.length && (Ts.remove(fs), ls.removals.push(Ts))
            }
          }
          ss.length = 0
        }(ls.multiComps), ls.removals.length && function(ss) {
          for (var Qs = 0; Qs < ss.length; Qs++) {
            ss[Qs].flush()
          }
          ss.length = 0
        }(ls.removals)
      }
      this.AA = ws, this._systems = Ds, this._renderSystems = Ks, this.i_ = function(Qs) {
        var Ts = fs++;
        return Array.isArray(Qs) && Qs.forEach((Qs => ss.JV(Ts, Qs))), Ts
      }, this.deleteEntity = function(Qs) {
        return Object.keys(ws).forEach((ss => {
          ws[ss].hash[Qs] && Fs(Qs, ss)
        })), ss
      }, this.YTs = function(ss) {
        if (!ss) throw new Error("Missing component definition");
        var fs = ss.name;
        if (!fs) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof fs) throw new Error("Component name must be a string.");
        if ("" === fs) throw new Error("Component name must be a non-empty string.");
        if (ws[fs]) throw new Error(`Component ${fs} already exists.`);
        var ls = {};
        return ls.name = fs, ls.multi = !!ss.multi, ls.order = isNaN(ss.order) ? 99 : ss.order, ls.stateConstructor = ss.stateConstructor || null, ls.state = ss.state || {}, ls.zC = ss.zC || null, ls.Bx = ss.Bx || null, ls.system = ss.system || null, ls.gC = ss.gC || null, Qs[fs] = ls, ws[fs] = new Ts, ws[fs]._pendingMultiCleanup = !1, ws[fs]._multiCleanupIDs = ls.multi ? [] : null, ls.system && (Ds.push(fs), Ds.sort(((ss, fs) => Qs[ss].order - Qs[fs].order))), ls.gC && (Ks.push(fs), Ks.sort(((ss, fs) => Qs[ss].order - Qs[fs].order))), fs
      }, this.overwriteComponent = function(ss, fs) {
        var Ts = Qs[ss];
        if (!Ts) throw new Error(`Unknown component: ${ss}`);
        if (!fs) throw new Error("Missing component definition");
        if (Ts.name !== fs.name) throw new Error("Overwriting component must use the same name property.");
        var ls = {};
        ls.name = ss, ls.multi = !!fs.multi, ls.order = isNaN(fs.order) ? 99 : fs.order, ls.state = fs.state || {}, ls.zC = fs.zC || null, ls.Bx = fs.Bx || null, ls.system = fs.system || null, ls.gC = fs.gC || null, Qs[ss] = ls, ws[ss]._pendingMultiCleanup = !1, ws[ss]._multiCleanupIDs = ls.multi ? [] : null;
        var Fs = Ds.indexOf(ss);
        ls.system && Fs < 0 && Ds.push(ss), !ls.system && Fs >= 0 && Ds.splice(Fs, 1), Ds.sort(((ss, fs) => Qs[ss].order - Qs[fs].order));
        var vs = Ks.indexOf(ss);
        ls.gC && vs < 0 && Ks.push(ss), !ls.gC && vs >= 0 && Ks.splice(vs, 1), Ks.sort(((ss, fs) => Qs[ss].order - Qs[fs].order));
        var Us = ls.state;
        return this.hV(ss).forEach((ss => {
          for (var Qs in Us) Qs in ss || (ss[Qs] = Us[Qs]);
          ls.zC && ls.zC(ss.tV, ss)
        })), ss
      }, this.deleteComponent = function(fs) {
        var Ts = ws[fs];
        if (!Ts) throw new Error(`Unknown component: ${fs}`);
        Ts.flush(), Ts.list.forEach((ss => {
          ss && Fs(ss.tV || ss[0].tV, fs)
        }));
        var ls = Ds.indexOf(fs),
          vs = Ks.indexOf(fs);
        return ls > -1 && Ds.splice(ls, 1), vs > -1 && Ks.splice(vs, 1), ws[fs].dispose(), delete ws[fs], delete Qs[fs], ss
      }, this.JV = function(ss, fs, Ts) {
        var Ds, Ks = Qs[fs],
          ls = ws[fs];
        if (!ls) throw new Error(`Unknown component: ${fs}.`);
        if (ls.hash[ss] && !Ks.multi) throw new Error(`Entity ${ss} already has component: ${fs}.`);
        if (Ks.stateConstructor) {
          if (!(Ds = new Ks.stateConstructor).hasOwnProperty("tV")) throw new Error(`Component ${Ks.name} stateConstructor type does not have property __id`);
          Object.assign(Ds, Ks.state, Ts)
        } else Ds = {
          tV: ss,
          ...Ks.state,
          ...Ts
        };
        if (Ds.tV = ss, Ks.multi) {
          var Fs = ls.hash[ss];
          Fs || (Fs = [], ls.add(ss, Fs)), Fs.push(Ds)
        } else ls.add(ss, Ds);
        return Ks.zC && Ks.zC(ss, Ds), this
      }, this.qfs = function(ss, Qs) {
        var fs = ws[Qs];
        if (!fs) throw new Error(`Unknown component: ${Qs}.`);
        return !!fs.hash[ss]
      }, this.rV = function(Qs, fs) {
        if (!ws[fs]) throw new Error(`Unknown component: ${fs}.`);
        return Fs(Qs, fs), ss
      }, this.getState = function(ss, Qs) {
        var fs = ws[Qs];
        if (!fs) throw new Error(`Unknown component: ${Qs}.`);
        return fs.hash[ss]
      }, this.hV = function(ss) {
        var Qs = ws[ss];
        if (!Qs) throw new Error(`Unknown component: ${ss}.`);
        return Hs(), Qs.list
      }, this.cTs = function(ss) {
        if (!ws[ss]) throw new Error(`Unknown component: ${ss}.`);
        var Qs = ws[ss].hash;
        return ss => Qs[ss]
      }, this.ZTs = function(ss) {
        if (!ws[ss]) throw new Error(`Unknown component: ${ss}.`);
        var Qs = ws[ss].hash;
        return ss => !!Qs[ss]
      }, this.kH = function(fs) {
        Hs();
        for (var Ts = 0; Ts < Ds.length; Ts++) {
          var Ks = Ds[Ts],
            ls = Qs[Ks],
            Fs = ws[Ks];
          ls.system(fs, Fs.list), Hs()
        }
        return ss
      }, this.render = function(fs) {
        Hs();
        for (var Ts = 0; Ts < Ks.length; Ts++) {
          var Ds = Ks[Ts],
            ls = Qs[Ds],
            Fs = ws[Ds];
          ls.gC(fs, Fs.list), Hs()
        }
        return ss
      }, this.removeMultiComponent = function(fs, Ts, Ds) {
        var Ks = Qs[Ts],
          Fs = ws[Ts];
        if (!Fs) throw new Error(`Unknown component: ${Ts}.`);
        if (!Ks.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(ss, Qs, fs, Ts) {
          var ws = fs.hash[ss];
          if (ws) {
            var Ds = ws[Ts];
            Ds && (ws[Ts] = null, Qs.Bx && Qs.Bx(ss, Ds), ls.multiComps.push({
              entID: ss,
              data: fs
            }), vs())
          }
        }(fs, Ks, Fs, Ds), ss
      }
    };
    var Ts = fs(40256)
  },
  40256: ss => {
    function Qs(ss, Qs) {
      var fs = ss._map[Qs];
      if (delete ss.hash[Qs], delete ss._map[Qs], fs === ss.list.length - 1) ss.list.pop(), ss._idList.pop();
      else {
        var Ts = ss.list.pop();
        ss.list[fs] = Ts;
        var ws = ss._idList.pop();
        ss._idList[fs] = ws, ss._map[ws] = fs
      }
    }
    ss.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(ss, Qs) {
        if ("number" === typeof this._map[ss]) {
          var fs = this._map[ss];
          this.hash[ss] = Qs, this.list[fs] = Qs, this._idList[fs] = ss
        } else this._map[ss] = this.list.length, this.hash[ss] = Qs, this.list.push(Qs), this._idList.push(ss)
      }
      remove(ss) {
        var Qs = this._map[ss];
        this.hash[ss] = null, this.list[Qs] = null, this._pendingRemovals.push(ss)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var ss = 0; ss < this._pendingRemovals.length; ss++) {
          var fs = this._pendingRemovals[ss];
          null === this.hash[fs] && Qs(this, fs)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  40064: (ss, Qs, fs) => {
    ss = fs.nmd(ss);
    var Ts = "__lodash_hash_undefined__",
      ws = 9007199254740991,
      Ds = "[object Arguments]",
      Ks = "[object Boolean]",
      ls = "[object Date]",
      Fs = "[object Function]",
      vs = "[object GeneratorFunction]",
      Us = "[object Map]",
      Hs = "[object Number]",
      as = "[object Object]",
      Bs = "[object Promise]",
      Os = "[object RegExp]",
      As = "[object Set]",
      Ms = "[object String]",
      ys = "[object Symbol]",
      es = "[object WeakMap]",
      ns = "[object ArrayBuffer]",
      Ns = "[object DataView]",
      cs = "[object Float32Array]",
      Gs = "[object Float64Array]",
      Cs = "[object Int8Array]",
      ks = "[object Int16Array]",
      hs = "[object Int32Array]",
      Zs = "[object Uint8Array]",
      Ls = "[object Uint8ClampedArray]",
      ds = "[object Uint16Array]",
      ts = "[object Uint32Array]",
      rs = /\w*$/,
      us = /^\[object .+?Constructor\]$/,
      Is = /^(?:0|[1-9]\d*)$/,
      ps = {};
    ps[Ds] = ps["[object Array]"] = ps[ns] = ps[Ns] = ps[Ks] = ps[ls] = ps[cs] = ps[Gs] = ps[Cs] = ps[ks] = ps[hs] = ps[Us] = ps[Hs] = ps[as] = ps[Os] = ps[As] = ps[Ms] = ps[ys] = ps[Zs] = ps[Ls] = ps[ds] = ps[ts] = !0, ps["[object Error]"] = ps[Fs] = ps[es] = !1;
    var xs = "object" == typeof fs.g && fs.g && fs.g.Object === Object && fs.g,
      qs = "object" == typeof self && self && self.Object === Object && self,
      ms = xs || qs || Function("return this")(),
      is = Qs && !Qs.nodeType && Qs,
      Vs = is && ss && !ss.nodeType && ss,
      Es = Vs && Vs.exports === is;

    function zs(ss, Qs) {
      return ss.set(Qs[0], Qs[1]), ss
    }

    function Ys(ss, Qs) {
      return ss.add(Qs), ss
    }

    function gs(ss, Qs, fs, Ts) {
      var ws = -1,
        Ds = ss ? ss.length : 0;
      for (Ts && Ds && (fs = ss[++ws]); ++ws < Ds;) fs = Qs(fs, ss[ws], ws, ss);
      return fs
    }

    function bs(ss) {
      var Qs = !1;
      if (null != ss && "function" != typeof ss.toString) try {
        Qs = !!(ss + "")
      } catch (fs) {}
      return Qs
    }

    function Ws(ss) {
      var Qs = -1,
        fs = Array(ss.size);
      return ss.forEach((function(ss, Ts) {
        fs[++Qs] = [Ts, ss]
      })), fs
    }

    function Xs(ss, Qs) {
      return function(fs) {
        return ss(Qs(fs))
      }
    }

    function Rs(ss) {
      var Qs = -1,
        fs = Array(ss.size);
      return ss.forEach((function(ss) {
        fs[++Qs] = ss
      })), fs
    }
    var Ps = Array.prototype,
      os = Function.prototype,
      Ss = Object.prototype,
      sQ = ms["__core-js_shared__"],
      QQ = function() {
        var ss = /[^.]+$/.exec(sQ && sQ.keys && sQ.keys.IE_PROTO || "");
        return ss ? "Symbol(src)_1." + ss : ""
      }(),
      fQ = os.toString,
      TQ = Ss.hasOwnProperty,
      wQ = Ss.toString,
      DQ = RegExp("^" + fQ.call(TQ).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      KQ = Es ? ms.SU : void 0,
      lQ = ms.Symbol,
      FQ = ms.Uint8Array,
      vQ = Xs(Object.getPrototypeOf, Object),
      UQ = Object.create,
      HQ = Ss.propertyIsEnumerable,
      aQ = Ps.splice,
      BQ = Object.getOwnPropertySymbols,
      OQ = KQ ? KQ.isBuffer : void 0,
      AQ = Xs(Object.keys, Object),
      MQ = EQ(ms, "DataView"),
      yQ = EQ(ms, "Map"),
      eQ = EQ(ms, "Promise"),
      nQ = EQ(ms, "Set"),
      NQ = EQ(ms, "WeakMap"),
      cQ = EQ(Object, "create"),
      GQ = WQ(MQ),
      jQ = WQ(yQ),
      CQ = WQ(eQ),
      kQ = WQ(nQ),
      hQ = WQ(NQ),
      ZQ = lQ ? lQ.prototype : void 0,
      LQ = ZQ ? ZQ.valueOf : void 0;

    function dQ(ss) {
      var Qs = -1,
        fs = ss ? ss.length : 0;
      for (this.clear(); ++Qs < fs;) {
        var Ts = ss[Qs];
        this.set(Ts[0], Ts[1])
      }
    }

    function tQ(ss) {
      var Qs = -1,
        fs = ss ? ss.length : 0;
      for (this.clear(); ++Qs < fs;) {
        var Ts = ss[Qs];
        this.set(Ts[0], Ts[1])
      }
    }

    function JQ(ss) {
      var Qs = -1,
        fs = ss ? ss.length : 0;
      for (this.clear(); ++Qs < fs;) {
        var Ts = ss[Qs];
        this.set(Ts[0], Ts[1])
      }
    }

    function rQ(ss) {
      this.__data__ = new tQ(ss)
    }

    function uQ(ss, Qs) {
      var fs = RQ(ss) || function(ss) {
          return function(ss) {
            return function(ss) {
              return !!ss && "object" == typeof ss
            }(ss) && PQ(ss)
          }(ss) && TQ.call(ss, "callee") && (!HQ.call(ss, "callee") || wQ.call(ss) == Ds)
        }(ss) ? function(ss, Qs) {
          for (var fs = -1, Ts = Array(ss); ++fs < ss;) Ts[fs] = Qs(fs);
          return Ts
        }(ss.length, String) : [],
        Ts = fs.length,
        ws = !!Ts;
      for (var Ks in ss) !Qs && !TQ.call(ss, Ks) || ws && ("length" == Ks || gQ(Ks, Ts)) || fs.push(Ks);
      return fs
    }

    function IQ(ss, Qs, fs) {
      var Ts = ss[Qs];
      TQ.call(ss, Qs) && XQ(Ts, fs) && (void 0 !== fs || Qs in ss) || (ss[Qs] = fs)
    }

    function pQ(ss, Qs) {
      for (var fs = ss.length; fs--;)
        if (XQ(ss[fs][0], Qs)) return fs;
      return -1
    }

    function xQ(ss, Qs, fs, Ts, ws, Bs, es) {
      var us;
      if (Ts && (us = Bs ? Ts(ss, ws, Bs, es) : Ts(ss)), void 0 !== us) return us;
      if (!sf(ss)) return ss;
      var Is = RQ(ss);
      if (Is) {
        if (us = function(ss) {
            var Qs = ss.length,
              fs = ss.constructor(Qs);
            Qs && "string" == typeof ss[0] && TQ.call(ss, "index") && (fs.index = ss.index, fs.input = ss.input);
            return fs
          }(ss), !Qs) return function(ss, Qs) {
          var fs = -1,
            Ts = ss.length;
          Qs || (Qs = Array(Ts));
          for (; ++fs < Ts;) Qs[fs] = ss[fs];
          return Qs
        }(ss, us)
      } else {
        var xs = YQ(ss),
          qs = xs == Fs || xs == vs;
        if (oQ(ss)) return function(ss, Qs) {
          if (Qs) return ss.slice();
          var fs = new ss.constructor(ss.length);
          return ss.copy(fs), fs
        }(ss, Qs);
        if (xs == as || xs == Ds || qs && !Bs) {
          if (bs(ss)) return Bs ? ss : {};
          if (us = function(ss) {
              return "function" != typeof ss.constructor || bQ(ss) ? {} : (Qs = vQ(ss), sf(Qs) ? UQ(Qs) : {});
              var Qs
            }(qs ? {} : ss), !Qs) return function(ss, Qs) {
            return iQ(ss, zQ(ss), Qs)
          }(ss, function(ss, Qs) {
            return ss && iQ(Qs, Qf(Qs), ss)
          }(us, ss))
        } else {
          if (!ps[xs]) return Bs ? ss : {};
          us = function(ss, Qs, fs, Ts) {
            var ws = ss.constructor;
            switch (Qs) {
              case ns:
                return mQ(ss);
              case Ks:
              case ls:
                return new ws(+ss);
              case Ns:
                return function(ss, Qs) {
                  var fs = Qs ? mQ(ss.buffer) : ss.buffer;
                  return new ss.constructor(fs, ss.byteOffset, ss.byteLength)
                }(ss, Ts);
              case cs:
              case Gs:
              case Cs:
              case ks:
              case hs:
              case Zs:
              case Ls:
              case ds:
              case ts:
                return function(ss, Qs) {
                  var fs = Qs ? mQ(ss.buffer) : ss.buffer;
                  return new ss.constructor(fs, ss.byteOffset, ss.length)
                }(ss, Ts);
              case Us:
                return function(ss, Qs, fs) {
                  var Ts = Qs ? fs(Ws(ss), !0) : Ws(ss);
                  return gs(Ts, zs, new ss.constructor)
                }(ss, Ts, fs);
              case Hs:
              case Ms:
                return new ws(ss);
              case Os:
                return function(ss) {
                  var Qs = new ss.constructor(ss.source, rs.exec(ss));
                  return Qs.lastIndex = ss.lastIndex, Qs
                }(ss);
              case As:
                return function(ss, Qs, fs) {
                  var Ts = Qs ? fs(Rs(ss), !0) : Rs(ss);
                  return gs(Ts, Ys, new ss.constructor)
                }(ss, Ts, fs);
              case ys:
                return Ds = ss, LQ ? Object(LQ.call(Ds)) : {}
            }
            var Ds
          }(ss, xs, xQ, Qs)
        }
      }
      es || (es = new rQ);
      var ms = es.get(ss);
      if (ms) return ms;
      if (es.set(ss, us), !Is) var is = fs ? function(ss) {
        return function(ss, Qs, fs) {
          var Ts = Qs(ss);
          return RQ(ss) ? Ts : function(ss, Qs) {
            for (var fs = -1, Ts = Qs.length, ws = ss.length; ++fs < Ts;) ss[ws + fs] = Qs[fs];
            return ss
          }(Ts, fs(ss))
        }(ss, Qf, zQ)
      }(ss) : Qf(ss);
      return function(ss, Qs) {
        for (var fs = -1, Ts = ss ? ss.length : 0; ++fs < Ts && !1 !== Qs(ss[fs], fs, ss););
      }(is || ss, (function(ws, Ds) {
        is && (ws = ss[Ds = ws]), IQ(us, Ds, xQ(ws, Qs, fs, Ts, Ds, ss, es))
      })), us
    }

    function qQ(ss) {
      return !(!sf(ss) || (Qs = ss, QQ && QQ in Qs)) && (SQ(ss) || bs(ss) ? DQ : us).test(WQ(ss));
      var Qs
    }

    function mQ(ss) {
      var Qs = new ss.constructor(ss.byteLength);
      return new FQ(Qs).set(new FQ(ss)), Qs
    }

    function iQ(ss, Qs, fs, Ts) {
      fs || (fs = {});
      for (var ws = -1, Ds = Qs.length; ++ws < Ds;) {
        var Ks = Qs[ws],
          ls = Ts ? Ts(fs[Ks], ss[Ks], Ks, fs, ss) : void 0;
        IQ(fs, Ks, void 0 === ls ? ss[Ks] : ls)
      }
      return fs
    }

    function VQ(ss, Qs) {
      var fs = ss.__data__;
      return function(ss) {
        var Qs = typeof ss;
        return "string" == Qs || "number" == Qs || "symbol" == Qs || "boolean" == Qs ? "__proto__" !== ss : null === ss
      }(Qs) ? fs["string" == typeof Qs ? "string" : "hash"] : fs.map
    }

    function EQ(ss, Qs) {
      var fs = function(ss, Qs) {
        return null == ss ? void 0 : ss[Qs]
      }(ss, Qs);
      return qQ(fs) ? fs : void 0
    }
    dQ.prototype.clear = function() {
      this.__data__ = cQ ? cQ(null) : {}
    }, dQ.prototype.delete = function(ss) {
      return this.has(ss) && delete this.__data__[ss]
    }, dQ.prototype.get = function(ss) {
      var Qs = this.__data__;
      if (cQ) {
        var fs = Qs[ss];
        return fs === Ts ? void 0 : fs
      }
      return TQ.call(Qs, ss) ? Qs[ss] : void 0
    }, dQ.prototype.has = function(ss) {
      var Qs = this.__data__;
      return cQ ? void 0 !== Qs[ss] : TQ.call(Qs, ss)
    }, dQ.prototype.set = function(ss, Qs) {
      return this.__data__[ss] = cQ && void 0 === Qs ? Ts : Qs, this
    }, tQ.prototype.clear = function() {
      this.__data__ = []
    }, tQ.prototype.delete = function(ss) {
      var Qs = this.__data__,
        fs = pQ(Qs, ss);
      return !(fs < 0) && (fs == Qs.length - 1 ? Qs.pop() : aQ.call(Qs, fs, 1), !0)
    }, tQ.prototype.get = function(ss) {
      var Qs = this.__data__,
        fs = pQ(Qs, ss);
      return fs < 0 ? void 0 : Qs[fs][1]
    }, tQ.prototype.has = function(ss) {
      return pQ(this.__data__, ss) > -1
    }, tQ.prototype.set = function(ss, Qs) {
      var fs = this.__data__,
        Ts = pQ(fs, ss);
      return Ts < 0 ? fs.push([ss, Qs]) : fs[Ts][1] = Qs, this
    }, JQ.prototype.clear = function() {
      this.__data__ = {
        hash: new dQ,
        map: new(yQ || tQ),
        string: new dQ
      }
    }, JQ.prototype.delete = function(ss) {
      return VQ(this, ss).delete(ss)
    }, JQ.prototype.get = function(ss) {
      return VQ(this, ss).get(ss)
    }, JQ.prototype.has = function(ss) {
      return VQ(this, ss).has(ss)
    }, JQ.prototype.set = function(ss, Qs) {
      return VQ(this, ss).set(ss, Qs), this
    }, rQ.prototype.clear = function() {
      this.__data__ = new tQ
    }, rQ.prototype.delete = function(ss) {
      return this.__data__.delete(ss)
    }, rQ.prototype.get = function(ss) {
      return this.__data__.get(ss)
    }, rQ.prototype.has = function(ss) {
      return this.__data__.has(ss)
    }, rQ.prototype.set = function(ss, Qs) {
      var fs = this.__data__;
      if (fs instanceof tQ) {
        var Ts = fs.__data__;
        if (!yQ || Ts.length < 199) return Ts.push([ss, Qs]), this;
        fs = this.__data__ = new JQ(Ts)
      }
      return fs.set(ss, Qs), this
    };
    var zQ = BQ ? Xs(BQ, Object) : function() {
        return []
      },
      YQ = function(ss) {
        return wQ.call(ss)
      };

    function gQ(ss, Qs) {
      return !!(Qs = null == Qs ? ws : Qs) && ("number" == typeof ss || Is.test(ss)) && ss > -1 && ss % 1 == 0 && ss < Qs
    }

    function bQ(ss) {
      var Qs = ss && ss.constructor;
      return ss === ("function" == typeof Qs && Qs.prototype || Ss)
    }

    function WQ(ss) {
      if (null != ss) {
        try {
          return fQ.call(ss)
        } catch (Qs) {}
        try {
          return ss + ""
        } catch (Qs) {}
      }
      return ""
    }

    function XQ(ss, Qs) {
      return ss === Qs || ss !== ss && Qs !== Qs
    }(MQ && YQ(new MQ(new ArrayBuffer(1))) != Ns || yQ && YQ(new yQ) != Us || eQ && YQ(eQ.resolve()) != Bs || nQ && YQ(new nQ) != As || NQ && YQ(new NQ) != es) && (YQ = function(ss) {
      var Qs = wQ.call(ss),
        fs = Qs == as ? ss.constructor : void 0,
        Ts = fs ? WQ(fs) : void 0;
      if (Ts) switch (Ts) {
        case GQ:
          return Ns;
        case jQ:
          return Us;
        case CQ:
          return Bs;
        case kQ:
          return As;
        case hQ:
          return es
      }
      return Qs
    });
    var RQ = Array.isArray;

    function PQ(ss) {
      return null != ss && function(ss) {
        return "number" == typeof ss && ss > -1 && ss % 1 == 0 && ss <= ws
      }(ss.length) && !SQ(ss)
    }
    var oQ = OQ || function() {
      return !1
    };

    function SQ(ss) {
      var Qs = sf(ss) ? wQ.call(ss) : "";
      return Qs == Fs || Qs == vs
    }

    function sf(ss) {
      var Qs = typeof ss;
      return !!ss && ("object" == Qs || "function" == Qs)
    }

    function Qf(ss) {
      return PQ(ss) ? uQ(ss) : function(ss) {
        if (!bQ(ss)) return AQ(ss);
        var Qs = [];
        for (var fs in Object(ss)) TQ.call(ss, fs) && "constructor" != fs && Qs.push(fs);
        return Qs
      }(ss)
    }
    ss.exports = function(ss) {
      return xQ(ss, !0, !0)
    }
  },
  40458: ss => {
    function Qs(ss, Qs, fs) {
      for (var Ts = ss.length, ws = -1 / 0, Ds = 1 / 0, Ks = 0; Ks < Ts; Ks++) {
        var ls = (fs[0][Ks] - ss[Ks]) / Qs[Ks],
          Fs = (fs[1][Ks] - ss[Ks]) / Qs[Ks];
        if (ls > Fs) {
          var vs = ls;
          ls = Fs, Fs = vs
        }
        if (Fs < ws || ls > Ds) return 1 / 0;
        ls > ws && (ws = ls), Fs < Ds && (Ds = Fs)
      }
      return ws > Ds ? 1 / 0 : ws
    }
    ss.exports = function(ss, fs, Ts, ws) {
      var Ds = Qs(fs, Ts, ws);
      if (Ds === 1 / 0) ss = null;
      else {
        ss = ss || [];
        for (var Ks = 0; Ks < fs.length; Ks++) ss[Ks] = fs[Ks] + Ts[Ks] * Ds
      }
      return ss
    }, ss.exports.distance = Qs
  },
  39737: (ss, Qs, fs) => {
    var Ts = fs(39740);

    function ws(ss) {
      for (var Qs, fs, ws = 0, Ds = ss.length, Ks = 0; Ks < ss.length;) {
        for (Qs = ss[Ks], fs = 0; Ks < Ds && ss[Ks] === Qs;) ++Ks, ++fs;
        ws += Ts.log2(fs) / 7 | 0, ws += Ts.log2(Qs >>> 0) / 7 | 0, ws += 2
      }
      return ws
    }
    Qs.size = ws, Qs.encode = function(ss, Qs) {
      Qs || (Qs = new Uint8Array(ws(ss)));
      for (var fs, Ts, Ds = 0, Ks = Qs.length, ls = 0; ls < ss.length;) {
        for (fs = ss[ls], Ts = 0; ls < ss.length && ss[ls] === fs;) ++ls, ++Ts;
        for (; Ds < Ks && Ts >= 128;) Qs[Ds++] = 128 + (127 & Ts), Ts >>>= 7;
        if (Ds >= Ks) throw new Error("RLE buffer overflow");
        for (Qs[Ds++] = Ts, fs >>>= 0; Ds < Ks && fs >= 128;) Qs[Ds++] = 128 + (127 & fs), fs >>>= 7;
        if (Ds >= Ks) throw new Error("RLE buffer overflow");
        Qs[Ds++] = fs
      }
      return Qs
    }, Qs.decode = function(ss, Qs) {
      for (var fs, Ts, ws, Ds, Ks = Qs.length, ls = ss.length, Fs = 0, vs = 0; vs < ls;) {
        for (fs = 0, Ts = 0; vs < ls && ss[vs] >= 128;) fs += (127 & ss[vs++]) << Ts, Ts += 7;
        if (fs += ss[vs++] << Ts, vs >= ls) throw new Error("RLE buffer underrun");
        if (Fs + fs > Ks) throw new Error("Chunk buffer overflow");
        for (ws = 0, Ts = 0; vs < ls && ss[vs] >= 128;) ws += (127 & ss[vs++]) << Ts, Ts += 7;
        if (vs >= ls) throw new Error("RLE buffer underrun");
        for (ws += ss[vs++] << Ts, Ds = 0; Ds < fs; ++Ds) Qs[Fs++] = ws
      }
      return Qs
    }
  },
  39740: (ss, Qs) => {
    function fs(ss) {
      var Qs = 32;
      return (ss &= -ss) && Qs--, 65535 & ss && (Qs -= 16), 16711935 & ss && (Qs -= 8), 252645135 & ss && (Qs -= 4), 858993459 & ss && (Qs -= 2), 1431655765 & ss && (Qs -= 1), Qs
    }
    Qs.INT_BITS = 32, Qs.INT_MAX = 2147483647, Qs.INT_MIN = -1 << 31, Qs.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, Qs.abs = function(ss) {
      var Qs = ss >> 31;
      return (ss ^ Qs) - Qs
    }, Qs.min = function(ss, Qs) {
      return Qs ^ (ss ^ Qs) & -(ss < Qs)
    }, Qs.max = function(ss, Qs) {
      return ss ^ (ss ^ Qs) & -(ss < Qs)
    }, Qs.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, Qs.log2 = function(ss) {
      var Qs, fs;
      return Qs = (ss > 65535) << 4, Qs |= fs = ((ss >>>= Qs) > 255) << 3, Qs |= fs = ((ss >>>= fs) > 15) << 2, (Qs |= fs = ((ss >>>= fs) > 3) << 1) | (ss >>>= fs) >> 1
    }, Qs.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, Qs.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, Qs.countTrailingZeros = fs, Qs.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, Qs.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, Qs.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var Ts = new Array(256);
    ! function(ss) {
      for (var Qs = 0; Qs < 256; ++Qs) {
        var fs = Qs,
          Ts = Qs,
          ws = 7;
        for (fs >>>= 1; fs; fs >>>= 1) Ts <<= 1, Ts |= 1 & fs, --ws;
        ss[Qs] = Ts << ws & 255
      }
    }(Ts), Qs.reverse = function(ss) {
      return Ts[255 & ss] << 24 | Ts[ss >>> 8 & 255] << 16 | Ts[ss >>> 16 & 255] << 8 | Ts[ss >>> 24 & 255]
    }, Qs.interleave2 = function(ss, Qs) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (Qs = 1431655765 & ((Qs = 858993459 & ((Qs = 252645135 & ((Qs = 16711935 & ((Qs &= 65535) | Qs << 8)) | Qs << 4)) | Qs << 2)) | Qs << 1)) << 1
    }, Qs.deinterleave2 = function(ss, Qs) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> Qs & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, Qs.interleave3 = function(ss, Qs, fs) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (Qs = 1227133513 & ((Qs = 3272356035 & ((Qs = 251719695 & ((Qs = 4278190335 & ((Qs &= 1023) | Qs << 16)) | Qs << 8)) | Qs << 4)) | Qs << 2)) << 1) | (fs = 1227133513 & ((fs = 3272356035 & ((fs = 251719695 & ((fs = 4278190335 & ((fs &= 1023) | fs << 16)) | fs << 8)) | fs << 4)) | fs << 2)) << 2
    }, Qs.deinterleave3 = function(ss, Qs) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> Qs & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, Qs.nextCombination = function(ss) {
      var Qs = ss | ss - 1;
      return Qs + 1 | (~Qs & -~Qs) - 1 >>> fs(ss) + 1
    }
  },
  39164: (ss, Qs, fs) => {
    fs.d(Qs, {
      Color3: () => Ts.d,
      e: () => Ts.e
    });
    var Ts = fs(39168);
    (0, Ts.h)()
  },
  39764: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(39771);
    class ws {
      static GetPlanes(ss) {
        const Qs = [];
        for (let fs = 0; fs < 6; fs++) Qs.push(new Ts.c(0, 0, 0, 0));
        return ws.GetPlanesToRef(ss, Qs), Qs
      }
      static GetNearPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[2], Qs.normal.y = fs[7] + fs[6], Qs.normal.z = fs[11] + fs[10], Qs.d = fs[15] + fs[14], Qs.normalize()
      }
      static GetFarPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[2], Qs.normal.y = fs[7] - fs[6], Qs.normal.z = fs[11] - fs[10], Qs.d = fs[15] - fs[14], Qs.normalize()
      }
      static GetLeftPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[0], Qs.normal.y = fs[7] + fs[4], Qs.normal.z = fs[11] + fs[8], Qs.d = fs[15] + fs[12], Qs.normalize()
      }
      static GetRightPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[0], Qs.normal.y = fs[7] - fs[4], Qs.normal.z = fs[11] - fs[8], Qs.d = fs[15] - fs[12], Qs.normalize()
      }
      static GetTopPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[1], Qs.normal.y = fs[7] - fs[5], Qs.normal.z = fs[11] - fs[9], Qs.d = fs[15] - fs[13], Qs.normalize()
      }
      static GetBottomPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[1], Qs.normal.y = fs[7] + fs[5], Qs.normal.z = fs[11] + fs[9], Qs.d = fs[15] + fs[13], Qs.normalize()
      }
      static GetPlanesToRef(ss, Qs) {
        ws.GetNearPlaneToRef(ss, Qs[0]), ws.GetFarPlaneToRef(ss, Qs[1]), ws.GetLeftPlaneToRef(ss, Qs[2]), ws.GetRightPlaneToRef(ss, Qs[3]), ws.GetTopPlaneToRef(ss, Qs[4]), ws.GetBottomPlaneToRef(ss, Qs[5])
      }
      static IsPointInFrustum(ss, Qs) {
        for (let fs = 0; fs < 6; fs++)
          if (Qs[fs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  39771: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(39049);
    class ws {
      constructor(ss, Qs, fs, ws) {
        this.normal = new Ts.m(ss, Qs, fs), this.d = ws
      }
      aDs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new ws(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let ss = this.normal.getHashCode();
        return ss = 397 * ss ^ this.d, ss
      }
      normalize() {
        const ss = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Qs = 0;
        return 0 !== ss && (Qs = 1 / ss), this.normal.x *= Qs, this.normal.y *= Qs, this.normal.z *= Qs, this.d *= Qs, this
      }
      transform(ss) {
        const Qs = ws._TmpMatrix;
        ss.invertToRef(Qs);
        const fs = Qs.m,
          Ts = this.normal.x,
          Ds = this.normal.y,
          Ks = this.normal.z,
          ls = this.d,
          Fs = Ts * fs[0] + Ds * fs[1] + Ks * fs[2] + ls * fs[3],
          vs = Ts * fs[4] + Ds * fs[5] + Ks * fs[6] + ls * fs[7],
          Us = Ts * fs[8] + Ds * fs[9] + Ks * fs[10] + ls * fs[11],
          Hs = Ts * fs[12] + Ds * fs[13] + Ks * fs[14] + ls * fs[15];
        return new ws(Fs, vs, Us, Hs)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, Qs, fs) {
        const Ts = Qs.x - ss.x,
          ws = Qs.y - ss.y,
          Ds = Qs.z - ss.z,
          Ks = fs.x - ss.x,
          ls = fs.y - ss.y,
          Fs = fs.z - ss.z,
          vs = ws * Fs - Ds * ls,
          Us = Ds * Ks - Ts * Fs,
          Hs = Ts * ls - ws * Ks,
          as = Math.sqrt(vs * vs + Us * Us + Hs * Hs);
        let Bs;
        return Bs = 0 !== as ? 1 / as : 0, this.normal.x = vs * Bs, this.normal.y = Us * Bs, this.normal.z = Hs * Bs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, Qs) {
        return Ts.m.Dot(this.normal, ss) <= Qs
      }
      signedDistanceTo(ss) {
        return Ts.m.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new ws(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, Qs, fs) {
        const Ts = new ws(0, 0, 0, 0);
        return Ts.copyFromPoints(ss, Qs, fs), Ts
      }
      static FromPositionAndNormal(ss, Qs) {
        const fs = new ws(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, Qs, fs)
      }
      static FromPositionAndNormalToRef(ss, Qs, fs) {
        return fs.normal.RJ(Qs), fs.normal.normalize(), fs.d = -ss.dot(fs.normal), fs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, Qs, fs) {
        const ws = -(Qs.x * ss.x + Qs.y * ss.y + Qs.z * ss.z);
        return Ts.m.Dot(fs, Qs) + ws
      }
    }
    ws._TmpMatrix = Ts.c.Identity()
  },
  39044: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      Matrix: () => Ts.c,
      Quaternion: () => Ts.d,
      RegisterMathVector: () => Ts.g,
      TmpVectors: () => Ts.i,
      Vector2: () => Ts.k,
      rO: () => Ts.m,
      Vector4: () => Ts.n
    });
    var Ts = fs(39049);
    (0, Ts.g)()
  },
  40111: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    class Ts {
      constructor(ss, Qs, fs, Ts) {
        this.x = ss, this.y = Qs, this.width = fs, this.height = Ts
      }
      toGlobal(ss, Qs) {
        return new Ts(this.x * ss, this.y * Qs, this.width * ss, this.height * Qs)
      }
      toGlobalToRef(ss, Qs, fs) {
        return fs.x = this.x * ss, fs.y = this.y * Qs, fs.width = this.width * ss, fs.height = this.height * Qs, this
      }
      clone() {
        return new Ts(this.x, this.y, this.width, this.height)
      }
    }
  },
  39913: (ss, Qs, fs) => {
    function Ts() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Qs = 16 * Math.random() | 0;
        return ("x" === ss ? Qs : 3 & Qs | 8).toString(16)
      }))
    }
    fs.d(Qs, {
      e: () => Ts
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);