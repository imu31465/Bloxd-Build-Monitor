/*! For license information please see 03psyh.287.ebacfebd.chunk.js.LICENSE.txt */
export const id = 287;
export const ids = [287, 294];
export const modules = {
  41350: ss => {
    ss.exports = function(ss) {
      return null != ss && null != ss.constructor && "function" === typeof ss.constructor.isBuffer && ss.constructor.isBuffer(ss)
    }
  },
  41335: (ss, Ms, qs) => {
    var Ps = qs(41337),
      as = qs(41342),
      Ys = qs(41350);
    qs.g.__TYPEDARRAY_POOL || (qs.g.__TYPEDARRAY_POOL = {
      UINT8: as([32, 0]),
      UINT16: as([32, 0]),
      UINT32: as([32, 0]),
      INT8: as([32, 0]),
      INT16: as([32, 0]),
      INT32: as([32, 0]),
      FLOAT: as([32, 0]),
      DOUBLE: as([32, 0]),
      DATA: as([32, 0]),
      UINT8C: as([32, 0]),
      BUFFER: as([32, 0])
    });
    var bs = "undefined" !== typeof Uint8ClampedArray,
      gs = qs.g.__TYPEDARRAY_POOL;
    gs.UINT8C || (gs.UINT8C = as([32, 0])), gs.BUFFER || (gs.BUFFER = as([32, 0]));
    var vs = gs.DATA,
      Fs = gs.BUFFER;

    function zs(ss) {
      if (ss) {
        var Ms = ss.length || ss.byteLength,
          qs = Ps.log2(Ms);
        vs[qs].push(ss)
      }
    }

    function Xs(ss) {
      ss = Ps.nextPow2(ss);
      var Ms = Ps.log2(ss),
        qs = vs[Ms];
      return qs.length > 0 ? qs.pop() : new ArrayBuffer(ss)
    }

    function ds(ss) {
      return new Uint8Array(Xs(ss), 0, ss)
    }

    function os(ss) {
      return new Uint16Array(Xs(2 * ss), 0, ss)
    }

    function Bs(ss) {
      return new Uint32Array(Xs(4 * ss), 0, ss)
    }

    function Os(ss) {
      return new Int8Array(Xs(ss), 0, ss)
    }

    function is(ss) {
      return new Int16Array(Xs(2 * ss), 0, ss)
    }

    function Ds(ss) {
      return new Int32Array(Xs(4 * ss), 0, ss)
    }

    function ts(ss) {
      return new Float32Array(Xs(4 * ss), 0, ss)
    }

    function Gs(ss) {
      return new Float64Array(Xs(8 * ss), 0, ss)
    }

    function Zs(ss) {
      return bs ? new Uint8ClampedArray(Xs(ss), 0, ss) : ds(ss)
    }

    function Us(ss) {
      return new DataView(Xs(ss), 0, ss)
    }
    Ms.free = function(ss) {
      if (Ys(ss)) Fs[Ps.log2(ss.length)].push(ss);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(ss) && (ss = ss.buffer), !ss) return;
        var Ms = ss.length || ss.byteLength,
          qs = 0 | Ps.log2(Ms);
        vs[qs].push(ss)
      }
    }, Ms.freeUint8 = Ms.freeUint16 = Ms.freeUint32 = Ms.freeInt8 = Ms.freeInt16 = Ms.freeInt32 = Ms.freeFloat32 = Ms.freeFloat = Ms.freeFloat64 = Ms.freeDouble = Ms.freeUint8Clamped = Ms.freeDataView = function(ss) {
      zs(ss.buffer)
    }, Ms.freeArrayBuffer = zs, Ms.freeBuffer = function(ss) {
      Fs[Ps.log2(ss.length)].push(ss)
    }, Ms.malloc = function(ss, Ms) {
      if (void 0 === Ms || "arraybuffer" === Ms) return Xs(ss);
      switch (Ms) {
        case "uint8":
          return ds(ss);
        case "uint16":
          return os(ss);
        case "uint32":
          return Bs(ss);
        case "int8":
          return Os(ss);
        case "int16":
          return is(ss);
        case "int32":
          return Ds(ss);
        case "float":
        case "float32":
          return ts(ss);
        case "double":
        case "float64":
          return Gs(ss);
        case "uint8_clamped":
          return Zs(ss);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return Us(ss);
        default:
          return null
      }
      return null
    }, Ms.mallocArrayBuffer = Xs, Ms.mallocUint8 = ds, Ms.mallocUint16 = os, Ms.mallocUint32 = Bs, Ms.mallocInt8 = Os, Ms.mallocInt16 = is, Ms.mallocInt32 = Ds, Ms.mallocFloat32 = Ms.mallocFloat = ts, Ms.mallocFloat64 = Ms.mallocDouble = Gs, Ms.mallocUint8Clamped = Zs, Ms.mallocDataView = Us, Ms.clearCache = function() {
      for (var ss = 0; ss < 32; ++ss) gs.UINT8[ss].length = 0, gs.UINT16[ss].length = 0, gs.UINT32[ss].length = 0, gs.INT8[ss].length = 0, gs.INT16[ss].length = 0, gs.INT32[ss].length = 0, gs.FLOAT[ss].length = 0, gs.DOUBLE[ss].length = 0, gs.UINT8C[ss].length = 0, vs[ss].length = 0, Fs[ss].length = 0
    }
  },
  41337: (ss, Ms) => {
    function qs(ss) {
      var Ms = 32;
      return (ss &= -ss) && Ms--, 65535 & ss && (Ms -= 16), 16711935 & ss && (Ms -= 8), 252645135 & ss && (Ms -= 4), 858993459 & ss && (Ms -= 2), 1431655765 & ss && (Ms -= 1), Ms
    }
    Ms.INT_BITS = 32, Ms.INT_MAX = 2147483647, Ms.INT_MIN = -1 << 31, Ms.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, Ms.abs = function(ss) {
      var Ms = ss >> 31;
      return (ss ^ Ms) - Ms
    }, Ms.min = function(ss, Ms) {
      return Ms ^ (ss ^ Ms) & -(ss < Ms)
    }, Ms.max = function(ss, Ms) {
      return ss ^ (ss ^ Ms) & -(ss < Ms)
    }, Ms.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, Ms.log2 = function(ss) {
      var Ms, qs;
      return Ms = (ss > 65535) << 4, Ms |= qs = ((ss >>>= Ms) > 255) << 3, Ms |= qs = ((ss >>>= qs) > 15) << 2, (Ms |= qs = ((ss >>>= qs) > 3) << 1) | (ss >>>= qs) >> 1
    }, Ms.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, Ms.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, Ms.countTrailingZeros = qs, Ms.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, Ms.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, Ms.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var Ps = new Array(256);
    ! function(ss) {
      for (var Ms = 0; Ms < 256; ++Ms) {
        var qs = Ms,
          Ps = Ms,
          as = 7;
        for (qs >>>= 1; qs; qs >>>= 1) Ps <<= 1, Ps |= 1 & qs, --as;
        ss[Ms] = Ps << as & 255
      }
    }(Ps), Ms.reverse = function(ss) {
      return Ps[255 & ss] << 24 | Ps[ss >>> 8 & 255] << 16 | Ps[ss >>> 16 & 255] << 8 | Ps[ss >>> 24 & 255]
    }, Ms.interleave2 = function(ss, Ms) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (Ms = 1431655765 & ((Ms = 858993459 & ((Ms = 252645135 & ((Ms = 16711935 & ((Ms &= 65535) | Ms << 8)) | Ms << 4)) | Ms << 2)) | Ms << 1)) << 1
    }, Ms.deinterleave2 = function(ss, Ms) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> Ms & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, Ms.interleave3 = function(ss, Ms, qs) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (Ms = 1227133513 & ((Ms = 3272356035 & ((Ms = 251719695 & ((Ms = 4278190335 & ((Ms &= 1023) | Ms << 16)) | Ms << 8)) | Ms << 4)) | Ms << 2)) << 1) | (qs = 1227133513 & ((qs = 3272356035 & ((qs = 251719695 & ((qs = 4278190335 & ((qs &= 1023) | qs << 16)) | qs << 8)) | qs << 4)) | qs << 2)) << 2
    }, Ms.deinterleave3 = function(ss, Ms) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> Ms & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, Ms.nextCombination = function(ss) {
      var Ms = ss | ss - 1;
      return Ms + 1 | (~Ms & -~Ms) - 1 >>> qs(ss) + 1
    }
  },
  41326: (ss, Ms, qs) => {
    ss.exports = function(ss, Ms, qs) {
      switch (arguments.length) {
        case 1:
          return Ps = [], Fs(as = ss, as, zs, !0), Ps;
        case 2:
          return "function" === typeof Ms ? Fs(ss, ss, Ms, !0) : function(ss, Ms) {
            return Ps = [], Fs(ss, Ms, zs, !1), Ps
          }(ss, Ms);
        case 3:
          return Fs(ss, Ms, qs, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var as
    };
    var Ps, as = qs(41335),
      Ys = qs(41352),
      bs = qs(41358);

    function gs(ss, Ms) {
      for (var qs = 0; qs < ss; ++qs)
        if (!(Ms[qs] <= Ms[qs + ss])) return !0;
      return !1
    }

    function vs(ss, Ms, qs, Ps) {
      for (var as = 0, Ys = 0, bs = 0, vs = ss.length; bs < vs; ++bs) {
        var Fs = ss[bs];
        if (!gs(Ms, Fs)) {
          for (var zs = 0; zs < 2 * Ms; ++zs) qs[as++] = Fs[zs];
          Ps[Ys++] = bs
        }
      }
      return Ys
    }

    function Fs(ss, Ms, qs, Ps) {
      var gs = ss.length,
        Fs = Ms.length;
      if (!(gs <= 0 || Fs <= 0)) {
        var zs = ss[0].length >>> 1;
        if (!(zs <= 0)) {
          var Xs, ds = as.mallocDouble(2 * zs * gs),
            os = as.mallocInt32(gs);
          if ((gs = vs(ss, zs, ds, os)) > 0) {
            if (1 === zs && Ps) Ys.init(gs), Xs = Ys.sweepComplete(zs, qs, 0, gs, ds, os, 0, gs, ds, os);
            else {
              var Bs = as.mallocDouble(2 * zs * Fs),
                Os = as.mallocInt32(Fs);
              (Fs = vs(Ms, zs, Bs, Os)) > 0 && (Ys.init(gs + Fs), Xs = 1 === zs ? Ys.sweepBipartite(zs, qs, 0, gs, ds, os, 0, Fs, Bs, Os) : bs(zs, qs, Ps, gs, ds, os, Fs, Bs, Os), as.free(Bs), as.free(Os))
            }
            as.free(ds), as.free(os)
          }
          return Xs
        }
      }
    }

    function zs(ss, Ms) {
      Ps.push([ss, Ms])
    }
  },
  41367: (ss, Ms) => {
    var qs = "d",
      Ps = "ax",
      as = "fp",
      Ys = "es",
      bs = "rs",
      gs = "re",
      vs = "rb",
      Fs = "bs",
      zs = "be",
      Xs = "bb",
      ds = [qs, Ps, "vv", bs, gs, vs, "ri", Fs, zs, Xs, "bi"];

    function os(ss) {
      var Ms = "bruteForce" + (ss ? "Full" : "Partial"),
        Ps = [],
        bs = ds.slice();
      ss || bs.splice(3, 0, as);
      var gs = ["function " + Ms + "(" + bs.join() + "){"];

      function vs(Ms, as) {
        var bs = function(ss, Ms, Ps) {
          var as = "bruteForce" + (ss ? "Red" : "Blue") + (Ms ? "Flip" : "") + (Ps ? "Full" : ""),
            bs = ["function ", as, "(", ds.join(), "){", "var ", Ys, "=2*", qs, ";"],
            gs = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            vs = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Ps ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return ss ? bs.push(gs, "Q", ":", vs) : bs.push(vs, "Q", ":", gs), Ps ? bs.push("if(y1<x0||x1<y0)continue;") : Ms ? bs.push("if(y0<=x0||x1<y0)continue;") : bs.push("if(y0<x0||x1<y0)continue;"), bs.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), Ms ? bs.push("yi,xi") : bs.push("xi,yi"), bs.push(");if(rv!==void 0)return rv;}}}"), {
            name: as,
            code: bs.join("")
          }
        }(Ms, as, ss);
        Ps.push(bs.code), gs.push("return " + bs.name + "(" + ds.join() + ");")
      }
      gs.push("if(re-rs>be-bs){"), ss ? (vs(!0, !1), gs.push("}else{"), vs(!1, !1)) : (gs.push("if(fp){"), vs(!0, !0), gs.push("}else{"), vs(!0, !1), gs.push("}}else{if(fp){"), vs(!1, !0), gs.push("}else{"), vs(!1, !1), gs.push("}")), gs.push("}}return " + Ms);
      var Fs = Ps.join("") + gs.join("");
      return new Function(Fs)()
    }
    Ms.partial = os(!1), Ms.full = os(!0)
  },
  41358: (ss, Ms, qs) => {
    ss.exports = function(ss, Ms, qs, Ys, zs, ps, Hs, Ks, ns) {
      ! function(ss, Ms) {
        var qs = 8 * as.log2(Ms + 1) * (ss + 1) | 0,
          Ys = as.nextPow2(Zs * qs);
        Qs.length < Ys && (Ps.free(Qs), Qs = Ps.mallocInt32(Ys));
        var bs = as.nextPow2(Us * qs);
        Ws.length < bs && (Ps.free(Ws), Ws = Ps.mallocDouble(bs))
      }(ss, Ys + Hs);
      var Is, ks = 0,
        xs = 2 * ss;
      Es(ks++, 0, 0, Ys, 0, Hs, qs ? 16 : 0, -1 / 0, 1 / 0), qs || Es(ks++, 0, 0, Hs, 0, Ys, 1, -1 / 0, 1 / 0);
      for (; ks > 0;) {
        var Ls = (ks -= 1) * Zs,
          Ts = Qs[Ls],
          ls = Qs[Ls + 1],
          As = Qs[Ls + 2],
          fs = Qs[Ls + 3],
          Rs = Qs[Ls + 4],
          ys = Qs[Ls + 5],
          Cs = ks * Us,
          es = Ws[Cs],
          hs = Ws[Cs + 1],
          Ns = 1 & ys,
          us = !!(16 & ys),
          Vs = zs,
          ws = ps,
          rs = Ks,
          ms = ns;
        if (Ns && (Vs = Ks, ws = ns, rs = zs, ms = ps), !(2 & ys && ls >= (As = is(ss, Ts, ls, As, Vs, ws, hs))) && !(4 & ys && (ls = Ds(ss, Ts, ls, As, Vs, ws, es)) >= As)) {
          var sM = As - ls,
            MM = Rs - fs;
          if (us) {
            if (ss * sM * (sM + MM) < os) {
              if (void 0 !== (Is = vs.scanComplete(ss, Ts, Ms, ls, As, Vs, ws, fs, Rs, rs, ms))) return Is;
              continue
            }
          } else {
            if (ss * Math.min(sM, MM) < Xs) {
              if (void 0 !== (Is = bs(ss, Ts, Ms, Ns, ls, As, Vs, ws, fs, Rs, rs, ms))) return Is;
              continue
            }
            if (ss * sM * MM < ds) {
              if (void 0 !== (Is = vs.scanBipartite(ss, Ts, Ms, Ns, ls, As, Vs, ws, fs, Rs, rs, ms))) return Is;
              continue
            }
          }
          var qM = Bs(ss, Ts, ls, As, Vs, ws, es, hs);
          if (ls < qM)
            if (ss * (qM - ls) < Xs) {
              if (void 0 !== (Is = gs(ss, Ts + 1, Ms, ls, qM, Vs, ws, fs, Rs, rs, ms))) return Is
            } else if (Ts === ss - 2) {
            if (void 0 !== (Is = Ns ? vs.sweepBipartite(ss, Ms, fs, Rs, rs, ms, ls, qM, Vs, ws) : vs.sweepBipartite(ss, Ms, ls, qM, Vs, ws, fs, Rs, rs, ms))) return Is
          } else Es(ks++, Ts + 1, ls, qM, fs, Rs, Ns, -1 / 0, 1 / 0), Es(ks++, Ts + 1, fs, Rs, ls, qM, 1 ^ Ns, -1 / 0, 1 / 0);
          if (qM < As) {
            var PM = Fs(ss, Ts, fs, Rs, rs, ms),
              aM = rs[xs * PM + Ts],
              YM = Os(ss, Ts, PM, Rs, rs, ms, aM);
            if (YM < Rs && Es(ks++, Ts, qM, As, YM, Rs, (4 | Ns) + (us ? 16 : 0), aM, hs), fs < PM && Es(ks++, Ts, qM, As, fs, PM, (2 | Ns) + (us ? 16 : 0), es, aM), PM + 1 === YM) {
              if (void 0 !== (Is = us ? Ss(ss, Ts, Ms, qM, As, Vs, ws, PM, rs, ms[PM]) : cs(ss, Ts, Ms, Ns, qM, As, Vs, ws, PM, rs, ms[PM]))) return Is
            } else if (PM < YM) {
              var bM;
              if (us) {
                if (qM < (bM = ts(ss, Ts, qM, As, Vs, ws, aM))) {
                  var gM = Os(ss, Ts, qM, bM, Vs, ws, aM);
                  if (Ts === ss - 2) {
                    if (qM < gM && void 0 !== (Is = vs.sweepComplete(ss, Ms, qM, gM, Vs, ws, PM, YM, rs, ms))) return Is;
                    if (gM < bM && void 0 !== (Is = vs.sweepBipartite(ss, Ms, gM, bM, Vs, ws, PM, YM, rs, ms))) return Is
                  } else qM < gM && Es(ks++, Ts + 1, qM, gM, PM, YM, 16, -1 / 0, 1 / 0), gM < bM && (Es(ks++, Ts + 1, gM, bM, PM, YM, 0, -1 / 0, 1 / 0), Es(ks++, Ts + 1, PM, YM, gM, bM, 1, -1 / 0, 1 / 0))
                }
              } else qM < (bM = Ns ? Gs(ss, Ts, qM, As, Vs, ws, aM) : ts(ss, Ts, qM, As, Vs, ws, aM)) && (Ts === ss - 2 ? Is = Ns ? vs.sweepBipartite(ss, Ms, PM, YM, rs, ms, qM, bM, Vs, ws) : vs.sweepBipartite(ss, Ms, qM, bM, Vs, ws, PM, YM, rs, ms) : (Es(ks++, Ts + 1, qM, bM, PM, YM, Ns, -1 / 0, 1 / 0), Es(ks++, Ts + 1, PM, YM, qM, bM, 1 ^ Ns, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var Ps = qs(41335),
      as = qs(41337),
      Ys = qs(41367),
      bs = Ys.partial,
      gs = Ys.full,
      vs = qs(41352),
      Fs = qs(41369),
      zs = qs(41375),
      Xs = 128,
      ds = 1 << 22,
      os = 1 << 22,
      Bs = zs("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      Os = zs("lo===p0", ["p0"]),
      is = zs("lo<p0", ["p0"]),
      Ds = zs("hi<=p0", ["p0"]),
      ts = zs("lo<=p0&&p0<=hi", ["p0"]),
      Gs = zs("lo<p0&&p0<=hi", ["p0"]),
      Zs = 6,
      Us = 2,
      Qs = Ps.mallocInt32(1024),
      Ws = Ps.mallocDouble(1024);

    function Es(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
      var Fs = Zs * ss;
      Qs[Fs] = Ms, Qs[Fs + 1] = qs, Qs[Fs + 2] = Ps, Qs[Fs + 3] = as, Qs[Fs + 4] = Ys, Qs[Fs + 5] = bs;
      var zs = Us * ss;
      Ws[zs] = gs, Ws[zs + 1] = vs
    }

    function cs(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
      var Xs = 2 * ss,
        ds = vs * Xs,
        os = Fs[ds + Ms];
      ss: for (var Bs = as, Os = as * Xs; Bs < Ys; ++Bs, Os += Xs) {
        var is = bs[Os + Ms],
          Ds = bs[Os + Ms + ss];
        if (!(os < is || Ds < os) && (!Ps || os !== is)) {
          for (var ts, Gs = gs[Bs], Zs = Ms + 1; Zs < ss; ++Zs) {
            is = bs[Os + Zs], Ds = bs[Os + Zs + ss];
            var Us = Fs[ds + Zs],
              Qs = Fs[ds + Zs + ss];
            if (Ds < Us || Qs < is) continue ss
          }
          if (void 0 !== (ts = Ps ? qs(zs, Gs) : qs(Gs, zs))) return ts
        }
      }
    }

    function Ss(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
      var zs = 2 * ss,
        Xs = gs * zs,
        ds = vs[Xs + Ms];
      ss: for (var os = Ps, Bs = Ps * zs; os < as; ++os, Bs += zs) {
        var Os = bs[os];
        if (Os !== Fs) {
          var is = Ys[Bs + Ms],
            Ds = Ys[Bs + Ms + ss];
          if (!(ds < is || Ds < ds)) {
            for (var ts = Ms + 1; ts < ss; ++ts) {
              is = Ys[Bs + ts], Ds = Ys[Bs + ts + ss];
              var Gs = vs[Xs + ts],
                Zs = vs[Xs + ts + ss];
              if (Ds < Gs || Zs < is) continue ss
            }
            var Us = qs(Os, Fs);
            if (void 0 !== Us) return Us
          }
        }
      }
    }
  },
  41369: (ss, Ms, qs) => {
    ss.exports = function(ss, Ms, qs, bs, gs, vs) {
      if (bs <= qs + 1) return qs;
      var Fs = qs,
        zs = bs,
        Xs = bs + qs >>> 1,
        ds = 2 * ss,
        os = Xs,
        Bs = gs[ds * Xs + Ms];
      for (; Fs < zs;) {
        if (zs - Fs < as) {
          Ys(ss, Ms, Fs, zs, gs, vs), Bs = gs[ds * Xs + Ms];
          break
        }
        var Os = zs - Fs,
          is = Math.random() * Os + Fs | 0,
          Ds = gs[ds * is + Ms],
          ts = Math.random() * Os + Fs | 0,
          Gs = gs[ds * ts + Ms],
          Zs = Math.random() * Os + Fs | 0,
          Us = gs[ds * Zs + Ms];
        Ds <= Gs ? Us >= Gs ? (os = ts, Bs = Gs) : Ds >= Us ? (os = is, Bs = Ds) : (os = Zs, Bs = Us) : Gs >= Us ? (os = ts, Bs = Gs) : Us >= Ds ? (os = is, Bs = Ds) : (os = Zs, Bs = Us);
        for (var Qs = ds * (zs - 1), Ws = ds * os, Es = 0; Es < ds; ++Es, ++Qs, ++Ws) {
          var cs = gs[Qs];
          gs[Qs] = gs[Ws], gs[Ws] = cs
        }
        var Ss = vs[zs - 1];
        vs[zs - 1] = vs[os], vs[os] = Ss;
        for (Qs = ds * (zs - 1), Ws = ds * (os = Ps(ss, Ms, Fs, zs - 1, gs, vs, Bs)), Es = 0; Es < ds; ++Es, ++Qs, ++Ws) {
          cs = gs[Qs];
          gs[Qs] = gs[Ws], gs[Ws] = cs
        }
        Ss = vs[zs - 1];
        if (vs[zs - 1] = vs[os], vs[os] = Ss, Xs < os) {
          for (zs = os - 1; Fs < zs && gs[ds * (zs - 1) + Ms] === Bs;) zs -= 1;
          zs += 1
        } else {
          if (!(os < Xs)) break;
          for (Fs = os + 1; Fs < zs && gs[ds * Fs + Ms] === Bs;) Fs += 1
        }
      }
      return Ps(ss, Ms, qs, Xs, gs, vs, gs[ds * Xs + Ms])
    };
    var Ps = qs(41375)("lo<p0", ["p0"]),
      as = 8;

    function Ys(ss, Ms, qs, Ps, as, Ys) {
      for (var bs = 2 * ss, gs = bs * (qs + 1) + Ms, vs = qs + 1; vs < Ps; ++vs, gs += bs)
        for (var Fs = as[gs], zs = vs, Xs = bs * (vs - 1); zs > qs && as[Xs + Ms] > Fs; --zs, Xs -= bs) {
          for (var ds = Xs, os = Xs + bs, Bs = 0; Bs < bs; ++Bs, ++ds, ++os) {
            var Os = as[ds];
            as[ds] = as[os], as[os] = Os
          }
          var is = Ys[zs];
          Ys[zs] = Ys[zs - 1], Ys[zs - 1] = is
        }
    }
  },
  41375: ss => {
    ss.exports = function(ss, qs) {
      var Ps = "abcdef".split("").concat(qs),
        as = [];
      ss.indexOf("lo") >= 0 && as.push("lo=e[k+n]");
      ss.indexOf("hi") >= 0 && as.push("hi=e[k+o]");
      return Ps.push(Ms.replace("_", as.join()).replace("$", ss)), Function.apply(void 0, Ps)
    };
    var Ms = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  41356: ss => {
    ss.exports = function(ss, Ps) {
      Ps <= 4 * Ms ? qs(0, Ps - 1, ss) : Fs(0, Ps - 1, ss)
    };
    var Ms = 32;

    function qs(ss, Ms, qs) {
      for (var Ps = 2 * (ss + 1), as = ss + 1; as <= Ms; ++as) {
        for (var Ys = qs[Ps++], bs = qs[Ps++], gs = as, vs = Ps - 2; gs-- > ss;) {
          var Fs = qs[vs - 2],
            zs = qs[vs - 1];
          if (Fs < Ys) break;
          if (Fs === Ys && zs < bs) break;
          qs[vs] = Fs, qs[vs + 1] = zs, vs -= 2
        }
        qs[vs] = Ys, qs[vs + 1] = bs
      }
    }

    function Ps(ss, Ms, qs) {
      Ms *= 2;
      var Ps = qs[ss *= 2],
        as = qs[ss + 1];
      qs[ss] = qs[Ms], qs[ss + 1] = qs[Ms + 1], qs[Ms] = Ps, qs[Ms + 1] = as
    }

    function as(ss, Ms, qs) {
      Ms *= 2, qs[ss *= 2] = qs[Ms], qs[ss + 1] = qs[Ms + 1]
    }

    function Ys(ss, Ms, qs, Ps) {
      Ms *= 2, qs *= 2;
      var as = Ps[ss *= 2],
        Ys = Ps[ss + 1];
      Ps[ss] = Ps[Ms], Ps[ss + 1] = Ps[Ms + 1], Ps[Ms] = Ps[qs], Ps[Ms + 1] = Ps[qs + 1], Ps[qs] = as, Ps[qs + 1] = Ys
    }

    function bs(ss, Ms, qs, Ps, as) {
      Ms *= 2, as[ss *= 2] = as[Ms], as[Ms] = qs, as[ss + 1] = as[Ms + 1], as[Ms + 1] = Ps
    }

    function gs(ss, Ms, qs) {
      Ms *= 2;
      var Ps = qs[ss *= 2],
        as = qs[Ms];
      return !(Ps < as) && (Ps !== as || qs[ss + 1] > qs[Ms + 1])
    }

    function vs(ss, Ms, qs, Ps) {
      var as = Ps[ss *= 2];
      return as < Ms || as === Ms && Ps[ss + 1] < qs
    }

    function Fs(ss, zs, Xs) {
      var ds = (zs - ss + 1) / 6 | 0,
        os = ss + ds,
        Bs = zs - ds,
        Os = ss + zs >> 1,
        is = Os - ds,
        Ds = Os + ds,
        ts = os,
        Gs = is,
        Zs = Os,
        Us = Ds,
        Qs = Bs,
        Ws = ss + 1,
        Es = zs - 1,
        cs = 0;
      gs(ts, Gs, Xs) && (cs = ts, ts = Gs, Gs = cs), gs(Us, Qs, Xs) && (cs = Us, Us = Qs, Qs = cs), gs(ts, Zs, Xs) && (cs = ts, ts = Zs, Zs = cs), gs(Gs, Zs, Xs) && (cs = Gs, Gs = Zs, Zs = cs), gs(ts, Us, Xs) && (cs = ts, ts = Us, Us = cs), gs(Zs, Us, Xs) && (cs = Zs, Zs = Us, Us = cs), gs(Gs, Qs, Xs) && (cs = Gs, Gs = Qs, Qs = cs), gs(Gs, Zs, Xs) && (cs = Gs, Gs = Zs, Zs = cs), gs(Us, Qs, Xs) && (cs = Us, Us = Qs, Qs = cs);
      for (var Ss = Xs[2 * Gs], ps = Xs[2 * Gs + 1], Hs = Xs[2 * Us], Ks = Xs[2 * Us + 1], ns = 2 * ts, Is = 2 * Zs, ks = 2 * Qs, xs = 2 * os, Ls = 2 * Os, Ts = 2 * Bs, ls = 0; ls < 2; ++ls) {
        var As = Xs[ns + ls],
          fs = Xs[Is + ls],
          Rs = Xs[ks + ls];
        Xs[xs + ls] = As, Xs[Ls + ls] = fs, Xs[Ts + ls] = Rs
      }
      as(is, ss, Xs), as(Ds, zs, Xs);
      for (var ys = Ws; ys <= Es; ++ys)
        if (vs(ys, Ss, ps, Xs)) ys !== Ws && Ps(ys, Ws, Xs), ++Ws;
        else if (!vs(ys, Hs, Ks, Xs))
        for (;;) {
          if (vs(Es, Hs, Ks, Xs)) {
            vs(Es, Ss, ps, Xs) ? (Ys(ys, Ws, Es, Xs), ++Ws, --Es) : (Ps(ys, Es, Xs), --Es);
            break
          }
          if (--Es < ys) break
        }
      bs(ss, Ws - 1, Ss, ps, Xs), bs(zs, Es + 1, Hs, Ks, Xs), Ws - 2 - ss <= Ms ? qs(ss, Ws - 2, Xs) : Fs(ss, Ws - 2, Xs), zs - (Es + 2) <= Ms ? qs(Es + 2, zs, Xs) : Fs(Es + 2, zs, Xs), Es - Ws <= Ms ? qs(Ws, Es, Xs) : Fs(Ws, Es, Xs)
    }
  },
  41352: (ss, Ms, qs) => {
    ss.exports = {
      init: function(ss) {
        var Ms = as.nextPow2(ss);
        vs.length < Ms && (Ps.free(vs), vs = Ps.mallocInt32(Ms));
        Fs.length < Ms && (Ps.free(Fs), Fs = Ps.mallocInt32(Ms));
        zs.length < Ms && (Ps.free(zs), zs = Ps.mallocInt32(Ms));
        Xs.length < Ms && (Ps.free(Xs), Xs = Ps.mallocInt32(Ms));
        ds.length < Ms && (Ps.free(ds), ds = Ps.mallocInt32(Ms));
        os.length < Ms && (Ps.free(os), os = Ps.mallocInt32(Ms));
        var qs = 8 * Ms;
        Bs.length < qs && (Ps.free(Bs), Bs = Ps.mallocDouble(qs))
      },
      sweepBipartite: function(ss, Ms, qs, Ps, as, gs, ds, os, Ds, ts) {
        for (var Gs = 0, Zs = 2 * ss, Us = ss - 1, Qs = Zs - 1, Ws = qs; Ws < Ps; ++Ws) {
          var Es = gs[Ws],
            cs = Zs * Ws;
          Bs[Gs++] = as[cs + Us], Bs[Gs++] = -(Es + 1), Bs[Gs++] = as[cs + Qs], Bs[Gs++] = Es
        }
        for (Ws = ds; Ws < os; ++Ws) {
          Es = ts[Ws] + bs;
          var Ss = Zs * Ws;
          Bs[Gs++] = Ds[Ss + Us], Bs[Gs++] = -Es, Bs[Gs++] = Ds[Ss + Qs], Bs[Gs++] = Es
        }
        var ps = Gs >>> 1;
        Ys(Bs, ps);
        var Hs = 0,
          Ks = 0;
        for (Ws = 0; Ws < ps; ++Ws) {
          var ns = 0 | Bs[2 * Ws + 1];
          if (ns >= bs) Os(zs, Xs, Ks--, ns = ns - bs | 0);
          else if (ns >= 0) Os(vs, Fs, Hs--, ns);
          else if (ns <= -bs) {
            ns = -ns - bs | 0;
            for (var Is = 0; Is < Hs; ++Is) {
              if (void 0 !== (ks = Ms(vs[Is], ns))) return ks
            }
            is(zs, Xs, Ks++, ns)
          } else {
            ns = -ns - 1 | 0;
            for (Is = 0; Is < Ks; ++Is) {
              var ks;
              if (void 0 !== (ks = Ms(ns, zs[Is]))) return ks
            }
            is(vs, Fs, Hs++, ns)
          }
        }
      },
      sweepComplete: function(ss, Ms, qs, Ps, as, bs, gs, Ds, ts, Gs) {
        for (var Zs = 0, Us = 2 * ss, Qs = ss - 1, Ws = Us - 1, Es = qs; Es < Ps; ++Es) {
          var cs = bs[Es] + 1 << 1,
            Ss = Us * Es;
          Bs[Zs++] = as[Ss + Qs], Bs[Zs++] = -cs, Bs[Zs++] = as[Ss + Ws], Bs[Zs++] = cs
        }
        for (Es = gs; Es < Ds; ++Es) {
          cs = Gs[Es] + 1 << 1;
          var ps = Us * Es;
          Bs[Zs++] = ts[ps + Qs], Bs[Zs++] = 1 | -cs, Bs[Zs++] = ts[ps + Ws], Bs[Zs++] = 1 | cs
        }
        var Hs = Zs >>> 1;
        Ys(Bs, Hs);
        var Ks = 0,
          ns = 0,
          Is = 0;
        for (Es = 0; Es < Hs; ++Es) {
          var ks = 0 | Bs[2 * Es + 1],
            xs = 1 & ks;
          if (Es < Hs - 1 && ks >> 1 === Bs[2 * Es + 3] >> 1 && (xs = 2, Es += 1), ks < 0) {
            for (var Ls = -(ks >> 1) - 1, Ts = 0; Ts < Is; ++Ts) {
              if (void 0 !== (ls = Ms(ds[Ts], Ls))) return ls
            }
            if (0 !== xs)
              for (Ts = 0; Ts < Ks; ++Ts) {
                if (void 0 !== (ls = Ms(vs[Ts], Ls))) return ls
              }
            if (1 !== xs)
              for (Ts = 0; Ts < ns; ++Ts) {
                var ls;
                if (void 0 !== (ls = Ms(zs[Ts], Ls))) return ls
              }
            0 === xs ? is(vs, Fs, Ks++, Ls) : 1 === xs ? is(zs, Xs, ns++, Ls) : 2 === xs && is(ds, os, Is++, Ls)
          } else {
            Ls = (ks >> 1) - 1;
            0 === xs ? Os(vs, Fs, Ks--, Ls) : 1 === xs ? Os(zs, Xs, ns--, Ls) : 2 === xs && Os(ds, os, Is--, Ls)
          }
        }
      },
      scanBipartite: function(ss, Ms, qs, Ps, as, gs, zs, Xs, ds, os, Ds, ts) {
        var Gs = 0,
          Zs = 2 * ss,
          Us = Ms,
          Qs = Ms + ss,
          Ws = 1,
          Es = 1;
        Ps ? Es = bs : Ws = bs;
        for (var cs = as; cs < gs; ++cs) {
          var Ss = cs + Ws,
            ps = Zs * cs;
          Bs[Gs++] = zs[ps + Us], Bs[Gs++] = -Ss, Bs[Gs++] = zs[ps + Qs], Bs[Gs++] = Ss
        }
        for (cs = ds; cs < os; ++cs) {
          Ss = cs + Es;
          var Hs = Zs * cs;
          Bs[Gs++] = Ds[Hs + Us], Bs[Gs++] = -Ss
        }
        var Ks = Gs >>> 1;
        Ys(Bs, Ks);
        var ns = 0;
        for (cs = 0; cs < Ks; ++cs) {
          var Is = 0 | Bs[2 * cs + 1];
          if (Is < 0) {
            var ks = !1;
            if ((Ss = -Is) >= bs ? (ks = !Ps, Ss -= bs) : (ks = !!Ps, Ss -= 1), ks) is(vs, Fs, ns++, Ss);
            else {
              var xs = ts[Ss],
                Ls = Zs * Ss,
                Ts = Ds[Ls + Ms + 1],
                ls = Ds[Ls + Ms + 1 + ss];
              ss: for (var As = 0; As < ns; ++As) {
                var fs = vs[As],
                  Rs = Zs * fs;
                if (!(ls < zs[Rs + Ms + 1] || zs[Rs + Ms + 1 + ss] < Ts)) {
                  for (var ys = Ms + 2; ys < ss; ++ys)
                    if (Ds[Ls + ys + ss] < zs[Rs + ys] || zs[Rs + ys + ss] < Ds[Ls + ys]) continue ss;
                  var Cs, es = Xs[fs];
                  if (void 0 !== (Cs = Ps ? qs(xs, es) : qs(es, xs))) return Cs
                }
              }
            }
          } else Os(vs, Fs, ns--, Is - Ws)
        }
      },
      scanComplete: function(ss, Ms, qs, Ps, as, gs, Fs, zs, Xs, ds, os) {
        for (var Os = 0, is = 2 * ss, Ds = Ms, ts = Ms + ss, Gs = Ps; Gs < as; ++Gs) {
          var Zs = Gs + bs,
            Us = is * Gs;
          Bs[Os++] = gs[Us + Ds], Bs[Os++] = -Zs, Bs[Os++] = gs[Us + ts], Bs[Os++] = Zs
        }
        for (Gs = zs; Gs < Xs; ++Gs) {
          Zs = Gs + 1;
          var Qs = is * Gs;
          Bs[Os++] = ds[Qs + Ds], Bs[Os++] = -Zs
        }
        var Ws = Os >>> 1;
        Ys(Bs, Ws);
        var Es = 0;
        for (Gs = 0; Gs < Ws; ++Gs) {
          var cs = 0 | Bs[2 * Gs + 1];
          if (cs < 0) {
            if ((Zs = -cs) >= bs) vs[Es++] = Zs - bs;
            else {
              var Ss = os[Zs -= 1],
                ps = is * Zs,
                Hs = ds[ps + Ms + 1],
                Ks = ds[ps + Ms + 1 + ss];
              ss: for (var ns = 0; ns < Es; ++ns) {
                var Is = vs[ns],
                  ks = Fs[Is];
                if (ks === Ss) break;
                var xs = is * Is;
                if (!(Ks < gs[xs + Ms + 1] || gs[xs + Ms + 1 + ss] < Hs)) {
                  for (var Ls = Ms + 2; Ls < ss; ++Ls)
                    if (ds[ps + Ls + ss] < gs[xs + Ls] || gs[xs + Ls + ss] < ds[ps + Ls]) continue ss;
                  var Ts = qs(ks, Ss);
                  if (void 0 !== Ts) return Ts
                }
              }
            }
          } else {
            for (Zs = cs - bs, ns = Es - 1; ns >= 0; --ns)
              if (vs[ns] === Zs) {
                for (Ls = ns + 1; Ls < Es; ++Ls) vs[Ls - 1] = vs[Ls];
                break
              }-- Es
          }
        }
      }
    };
    var Ps = qs(41335),
      as = qs(41337),
      Ys = qs(41356),
      bs = 1 << 28,
      gs = 1024,
      vs = Ps.mallocInt32(gs),
      Fs = Ps.mallocInt32(gs),
      zs = Ps.mallocInt32(gs),
      Xs = Ps.mallocInt32(gs),
      ds = Ps.mallocInt32(gs),
      os = Ps.mallocInt32(gs),
      Bs = Ps.mallocDouble(8192);

    function Os(ss, Ms, qs, Ps) {
      var as = Ms[Ps],
        Ys = ss[qs - 1];
      ss[as] = Ys, Ms[Ys] = as
    }

    function is(ss, Ms, qs, Ps) {
      ss[qs] = Ps, Ms[Ps] = qs
    }
  },
  41342: ss => {
    function Ms(ss, qs, Ps) {
      var as = 0 | ss[Ps];
      if (as <= 0) return [];
      var Ys, bs = new Array(as);
      if (Ps === ss.length - 1)
        for (Ys = 0; Ys < as; ++Ys) bs[Ys] = qs;
      else
        for (Ys = 0; Ys < as; ++Ys) bs[Ys] = Ms(ss, qs, Ps + 1);
      return bs
    }
    ss.exports = function(ss, qs) {
      switch ("undefined" === typeof qs && (qs = 0), typeof ss) {
        case "number":
          if (ss > 0) return function(ss, Ms) {
            var qs, Ps;
            for (qs = new Array(ss), Ps = 0; Ps < ss; ++Ps) qs[Ps] = Ms;
            return qs
          }(0 | ss, qs);
          break;
        case "object":
          if ("number" === typeof ss.length) return Ms(ss, qs, 0)
      }
      return []
    }
  },
  41286: (ss, Ms, qs) => {
    ss.exports = function() {
      var ss = this;
      this.components = {}, this.comps = this.components;
      var Ms = this.components,
        qs = 1,
        as = {},
        Ys = [],
        bs = [],
        gs = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function vs(ss, qs) {
        var Ps = Ms[qs],
          Ys = as[qs],
          bs = Ys.hash[ss];
        bs && (Ys.remove(ss), Ps.Gy && (Ps.multi ? (bs.forEach((Ms => {
          Ms && Ps.Gy(ss, Ms)
        })), bs.length = 0) : Ps.Gy(ss, bs)), gs.removals.push(Ys), Fs())
      }

      function Fs() {
        gs.timeout || (gs.timeout = !0, setTimeout(zs, 1))
      }

      function zs() {
        gs.timeout = !1, Xs()
      }

      function Xs() {
        gs.multiComps.length && function(ss) {
          for (var Ms = 0; Ms < ss.length; Ms++) {
            var {
              entID: qs,
              data: Ps
            } = ss[Ms], as = Ps.hash[qs];
            if (as) {
              for (var Ys = 0; Ys < as.length; Ys++) as[Ys] || (as.splice(Ys, 1), Ys--);
              0 === as.length && (Ps.remove(qs), gs.removals.push(Ps))
            }
          }
          ss.length = 0
        }(gs.multiComps), gs.removals.length && function(ss) {
          for (var Ms = 0; Ms < ss.length; Ms++) {
            ss[Ms].flush()
          }
          ss.length = 0
        }(gs.removals)
      }
      this.HO = as, this._systems = Ys, this._renderSystems = bs, this.nss = function(Ms) {
        var Ps = qs++;
        return Array.isArray(Ms) && Ms.forEach((Ms => ss.lV(Ps, Ms))), Ps
      }, this.deleteEntity = function(Ms) {
        return Object.keys(as).forEach((ss => {
          as[ss].hash[Ms] && vs(Ms, ss)
        })), ss
      }, this.OYs = function(ss) {
        if (!ss) throw new Error("Missing component definition");
        var qs = ss.name;
        if (!qs) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof qs) throw new Error("Component name must be a string.");
        if ("" === qs) throw new Error("Component name must be a non-empty string.");
        if (as[qs]) throw new Error(`Component ${qs} already exists.`);
        var gs = {};
        return gs.name = qs, gs.multi = !!ss.multi, gs.order = isNaN(ss.order) ? 99 : ss.order, gs.stateConstructor = ss.stateConstructor || null, gs.state = ss.state || {}, gs.WE = ss.WE || null, gs.Gy = ss.Gy || null, gs.system = ss.system || null, gs.TE = ss.TE || null, Ms[qs] = gs, as[qs] = new Ps, as[qs]._pendingMultiCleanup = !1, as[qs]._multiCleanupIDs = gs.multi ? [] : null, gs.system && (Ys.push(qs), Ys.sort(((ss, qs) => Ms[ss].order - Ms[qs].order))), gs.TE && (bs.push(qs), bs.sort(((ss, qs) => Ms[ss].order - Ms[qs].order))), qs
      }, this.overwriteComponent = function(ss, qs) {
        var Ps = Ms[ss];
        if (!Ps) throw new Error(`Unknown component: ${ss}`);
        if (!qs) throw new Error("Missing component definition");
        if (Ps.name !== qs.name) throw new Error("Overwriting component must use the same name property.");
        var gs = {};
        gs.name = ss, gs.multi = !!qs.multi, gs.order = isNaN(qs.order) ? 99 : qs.order, gs.state = qs.state || {}, gs.WE = qs.WE || null, gs.Gy = qs.Gy || null, gs.system = qs.system || null, gs.TE = qs.TE || null, Ms[ss] = gs, as[ss]._pendingMultiCleanup = !1, as[ss]._multiCleanupIDs = gs.multi ? [] : null;
        var vs = Ys.indexOf(ss);
        gs.system && vs < 0 && Ys.push(ss), !gs.system && vs >= 0 && Ys.splice(vs, 1), Ys.sort(((ss, qs) => Ms[ss].order - Ms[qs].order));
        var Fs = bs.indexOf(ss);
        gs.TE && Fs < 0 && bs.push(ss), !gs.TE && Fs >= 0 && bs.splice(Fs, 1), bs.sort(((ss, qs) => Ms[ss].order - Ms[qs].order));
        var zs = gs.state;
        return this.cV(ss).forEach((ss => {
          for (var Ms in zs) Ms in ss || (ss[Ms] = zs[Ms]);
          gs.WE && gs.WE(ss.KV, ss)
        })), ss
      }, this.deleteComponent = function(qs) {
        var Ps = as[qs];
        if (!Ps) throw new Error(`Unknown component: ${qs}`);
        Ps.flush(), Ps.list.forEach((ss => {
          ss && vs(ss.KV || ss[0].KV, qs)
        }));
        var gs = Ys.indexOf(qs),
          Fs = bs.indexOf(qs);
        return gs > -1 && Ys.splice(gs, 1), Fs > -1 && bs.splice(Fs, 1), as[qs].dispose(), delete as[qs], delete Ms[qs], ss
      }, this.lV = function(ss, qs, Ps) {
        var Ys, bs = Ms[qs],
          gs = as[qs];
        if (!gs) throw new Error(`Unknown component: ${qs}.`);
        if (gs.hash[ss] && !bs.multi) throw new Error(`Entity ${ss} already has component: ${qs}.`);
        if (bs.stateConstructor) {
          if (!(Ys = new bs.stateConstructor).hasOwnProperty("KV")) throw new Error(`Component ${bs.name} stateConstructor type does not have property __id`);
          Object.assign(Ys, bs.state, Ps)
        } else Ys = {
          KV: ss,
          ...bs.state,
          ...Ps
        };
        if (Ys.KV = ss, bs.multi) {
          var vs = gs.hash[ss];
          vs || (vs = [], gs.add(ss, vs)), vs.push(Ys)
        } else gs.add(ss, Ys);
        return bs.WE && bs.WE(ss, Ys), this
      }, this.Pas = function(ss, Ms) {
        var qs = as[Ms];
        if (!qs) throw new Error(`Unknown component: ${Ms}.`);
        return !!qs.hash[ss]
      }, this.RV = function(Ms, qs) {
        if (!as[qs]) throw new Error(`Unknown component: ${qs}.`);
        return vs(Ms, qs), ss
      }, this.getState = function(ss, Ms) {
        var qs = as[Ms];
        if (!qs) throw new Error(`Unknown component: ${Ms}.`);
        return qs.hash[ss]
      }, this.cV = function(ss) {
        var Ms = as[ss];
        if (!Ms) throw new Error(`Unknown component: ${ss}.`);
        return Xs(), Ms.list
      }, this.uas = function(ss) {
        if (!as[ss]) throw new Error(`Unknown component: ${ss}.`);
        var Ms = as[ss].hash;
        return ss => Ms[ss]
      }, this.MYs = function(ss) {
        if (!as[ss]) throw new Error(`Unknown component: ${ss}.`);
        var Ms = as[ss].hash;
        return ss => !!Ms[ss]
      }, this.iX = function(qs) {
        Xs();
        for (var Ps = 0; Ps < Ys.length; Ps++) {
          var bs = Ys[Ps],
            gs = Ms[bs],
            vs = as[bs];
          gs.system(qs, vs.list), Xs()
        }
        return ss
      }, this.render = function(qs) {
        Xs();
        for (var Ps = 0; Ps < bs.length; Ps++) {
          var Ys = bs[Ps],
            gs = Ms[Ys],
            vs = as[Ys];
          gs.TE(qs, vs.list), Xs()
        }
        return ss
      }, this.removeMultiComponent = function(qs, Ps, Ys) {
        var bs = Ms[Ps],
          vs = as[Ps];
        if (!vs) throw new Error(`Unknown component: ${Ps}.`);
        if (!bs.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(ss, Ms, qs, Ps) {
          var as = qs.hash[ss];
          if (as) {
            var Ys = as[Ps];
            Ys && (as[Ps] = null, Ms.Gy && Ms.Gy(ss, Ys), gs.multiComps.push({
              entID: ss,
              data: qs
            }), Fs())
          }
        }(qs, bs, vs, Ys), ss
      }
    };
    var Ps = qs(41294)
  },
  41294: ss => {
    function Ms(ss, Ms) {
      var qs = ss._map[Ms];
      if (delete ss.hash[Ms], delete ss._map[Ms], qs === ss.list.length - 1) ss.list.pop(), ss._idList.pop();
      else {
        var Ps = ss.list.pop();
        ss.list[qs] = Ps;
        var as = ss._idList.pop();
        ss._idList[qs] = as, ss._map[as] = qs
      }
    }
    ss.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(ss, Ms) {
        if ("number" === typeof this._map[ss]) {
          var qs = this._map[ss];
          this.hash[ss] = Ms, this.list[qs] = Ms, this._idList[qs] = ss
        } else this._map[ss] = this.list.length, this.hash[ss] = Ms, this.list.push(Ms), this._idList.push(ss)
      }
      remove(ss) {
        var Ms = this._map[ss];
        this.hash[ss] = null, this.list[Ms] = null, this._pendingRemovals.push(ss)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var ss = 0; ss < this._pendingRemovals.length; ss++) {
          var qs = this._pendingRemovals[ss];
          null === this.hash[qs] && Ms(this, qs)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  41090: (ss, Ms, qs) => {
    ss = qs.nmd(ss);
    var Ps = "__lodash_hash_undefined__",
      as = 9007199254740991,
      Ys = "[object Arguments]",
      bs = "[object Boolean]",
      gs = "[object Date]",
      vs = "[object Function]",
      Fs = "[object GeneratorFunction]",
      zs = "[object Map]",
      Xs = "[object Number]",
      ds = "[object Object]",
      os = "[object Promise]",
      Bs = "[object RegExp]",
      Os = "[object Set]",
      is = "[object String]",
      Ds = "[object Symbol]",
      ts = "[object WeakMap]",
      Gs = "[object ArrayBuffer]",
      Zs = "[object DataView]",
      Us = "[object Float32Array]",
      Qs = "[object Float64Array]",
      Ws = "[object Int8Array]",
      Es = "[object Int16Array]",
      cs = "[object Int32Array]",
      Ss = "[object Uint8Array]",
      ps = "[object Uint8ClampedArray]",
      Hs = "[object Uint16Array]",
      Ks = "[object Uint32Array]",
      ns = /\w*$/,
      Is = /^\[object .+?Constructor\]$/,
      ks = /^(?:0|[1-9]\d*)$/,
      xs = {};
    xs[Ys] = xs["[object Array]"] = xs[Gs] = xs[Zs] = xs[bs] = xs[gs] = xs[Us] = xs[Qs] = xs[Ws] = xs[Es] = xs[cs] = xs[zs] = xs[Xs] = xs[ds] = xs[Bs] = xs[Os] = xs[is] = xs[Ds] = xs[Ss] = xs[ps] = xs[Hs] = xs[Ks] = !0, xs["[object Error]"] = xs[vs] = xs[ts] = !1;
    var Ls = "object" == typeof qs.g && qs.g && qs.g.Object === Object && qs.g,
      Ts = "object" == typeof self && self && self.Object === Object && self,
      ls = Ls || Ts || Function("return this")(),
      As = Ms && !Ms.nodeType && Ms,
      fs = As && ss && !ss.nodeType && ss,
      Rs = fs && fs.exports === As;

    function ys(ss, Ms) {
      return ss.set(Ms[0], Ms[1]), ss
    }

    function Cs(ss, Ms) {
      return ss.add(Ms), ss
    }

    function es(ss, Ms, qs, Ps) {
      var as = -1,
        Ys = ss ? ss.length : 0;
      for (Ps && Ys && (qs = ss[++as]); ++as < Ys;) qs = Ms(qs, ss[as], as, ss);
      return qs
    }

    function hs(ss) {
      var Ms = !1;
      if (null != ss && "function" != typeof ss.toString) try {
        Ms = !!(ss + "")
      } catch (qs) {}
      return Ms
    }

    function Ns(ss) {
      var Ms = -1,
        qs = Array(ss.size);
      return ss.forEach((function(ss, Ps) {
        qs[++Ms] = [Ps, ss]
      })), qs
    }

    function us(ss, Ms) {
      return function(qs) {
        return ss(Ms(qs))
      }
    }

    function Vs(ss) {
      var Ms = -1,
        qs = Array(ss.size);
      return ss.forEach((function(ss) {
        qs[++Ms] = ss
      })), qs
    }
    var ws = Array.prototype,
      rs = Function.prototype,
      ms = Object.prototype,
      sM = ls["__core-js_shared__"],
      MM = function() {
        var ss = /[^.]+$/.exec(sM && sM.keys && sM.keys.IE_PROTO || "");
        return ss ? "Symbol(src)_1." + ss : ""
      }(),
      qM = rs.toString,
      PM = ms.hasOwnProperty,
      aM = ms.toString,
      YM = RegExp("^" + qM.call(PM).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      bM = Rs ? ls.hz : void 0,
      gM = ls.Symbol,
      vM = ls.Uint8Array,
      FM = us(Object.getPrototypeOf, Object),
      zM = Object.create,
      XM = ms.propertyIsEnumerable,
      dM = ws.splice,
      oM = Object.getOwnPropertySymbols,
      BM = bM ? bM.isBuffer : void 0,
      OM = us(Object.keys, Object),
      JM = yM(ls, "DataView"),
      iM = yM(ls, "Map"),
      DM = yM(ls, "Promise"),
      tM = yM(ls, "Set"),
      GM = yM(ls, "WeakMap"),
      ZM = yM(Object, "create"),
      UM = uM(JM),
      QM = uM(iM),
      WM = uM(DM),
      EM = uM(tM),
      cM = uM(GM),
      SM = gM ? gM.prototype : void 0,
      pM = SM ? SM.valueOf : void 0;

    function HM(ss) {
      var Ms = -1,
        qs = ss ? ss.length : 0;
      for (this.clear(); ++Ms < qs;) {
        var Ps = ss[Ms];
        this.set(Ps[0], Ps[1])
      }
    }

    function KM(ss) {
      var Ms = -1,
        qs = ss ? ss.length : 0;
      for (this.clear(); ++Ms < qs;) {
        var Ps = ss[Ms];
        this.set(Ps[0], Ps[1])
      }
    }

    function nM(ss) {
      var Ms = -1,
        qs = ss ? ss.length : 0;
      for (this.clear(); ++Ms < qs;) {
        var Ps = ss[Ms];
        this.set(Ps[0], Ps[1])
      }
    }

    function IM(ss) {
      this.__data__ = new KM(ss)
    }

    function kM(ss, Ms) {
      var qs = wM(ss) || function(ss) {
          return function(ss) {
            return function(ss) {
              return !!ss && "object" == typeof ss
            }(ss) && rM(ss)
          }(ss) && PM.call(ss, "callee") && (!XM.call(ss, "callee") || aM.call(ss) == Ys)
        }(ss) ? function(ss, Ms) {
          for (var qs = -1, Ps = Array(ss); ++qs < ss;) Ps[qs] = Ms(qs);
          return Ps
        }(ss.length, String) : [],
        Ps = qs.length,
        as = !!Ps;
      for (var bs in ss) !Ms && !PM.call(ss, bs) || as && ("length" == bs || hM(bs, Ps)) || qs.push(bs);
      return qs
    }

    function xM(ss, Ms, qs) {
      var Ps = ss[Ms];
      PM.call(ss, Ms) && VM(Ps, qs) && (void 0 !== qs || Ms in ss) || (ss[Ms] = qs)
    }

    function LM(ss, Ms) {
      for (var qs = ss.length; qs--;)
        if (VM(ss[qs][0], Ms)) return qs;
      return -1
    }

    function TM(ss, Ms, qs, Ps, as, os, ts) {
      var Is;
      if (Ps && (Is = os ? Ps(ss, as, os, ts) : Ps(ss)), void 0 !== Is) return Is;
      if (!sq(ss)) return ss;
      var ks = wM(ss);
      if (ks) {
        if (Is = function(ss) {
            var Ms = ss.length,
              qs = ss.constructor(Ms);
            Ms && "string" == typeof ss[0] && PM.call(ss, "index") && (qs.index = ss.index, qs.input = ss.input);
            return qs
          }(ss), !Ms) return function(ss, Ms) {
          var qs = -1,
            Ps = ss.length;
          Ms || (Ms = Array(Ps));
          for (; ++qs < Ps;) Ms[qs] = ss[qs];
          return Ms
        }(ss, Is)
      } else {
        var Ls = eM(ss),
          Ts = Ls == vs || Ls == Fs;
        if (jM(ss)) return function(ss, Ms) {
          if (Ms) return ss.slice();
          var qs = new ss.constructor(ss.length);
          return ss.copy(qs), qs
        }(ss, Ms);
        if (Ls == ds || Ls == Ys || Ts && !os) {
          if (hs(ss)) return os ? ss : {};
          if (Is = function(ss) {
              return "function" != typeof ss.constructor || NM(ss) ? {} : (Ms = FM(ss), sq(Ms) ? zM(Ms) : {});
              var Ms
            }(Ts ? {} : ss), !Ms) return function(ss, Ms) {
            return fM(ss, CM(ss), Ms)
          }(ss, function(ss, Ms) {
            return ss && fM(Ms, Mq(Ms), ss)
          }(Is, ss))
        } else {
          if (!xs[Ls]) return os ? ss : {};
          Is = function(ss, Ms, qs, Ps) {
            var as = ss.constructor;
            switch (Ms) {
              case Gs:
                return AM(ss);
              case bs:
              case gs:
                return new as(+ss);
              case Zs:
                return function(ss, Ms) {
                  var qs = Ms ? AM(ss.buffer) : ss.buffer;
                  return new ss.constructor(qs, ss.byteOffset, ss.byteLength)
                }(ss, Ps);
              case Us:
              case Qs:
              case Ws:
              case Es:
              case cs:
              case Ss:
              case ps:
              case Hs:
              case Ks:
                return function(ss, Ms) {
                  var qs = Ms ? AM(ss.buffer) : ss.buffer;
                  return new ss.constructor(qs, ss.byteOffset, ss.length)
                }(ss, Ps);
              case zs:
                return function(ss, Ms, qs) {
                  var Ps = Ms ? qs(Ns(ss), !0) : Ns(ss);
                  return es(Ps, ys, new ss.constructor)
                }(ss, Ps, qs);
              case Xs:
              case is:
                return new as(ss);
              case Bs:
                return function(ss) {
                  var Ms = new ss.constructor(ss.source, ns.exec(ss));
                  return Ms.lastIndex = ss.lastIndex, Ms
                }(ss);
              case Os:
                return function(ss, Ms, qs) {
                  var Ps = Ms ? qs(Vs(ss), !0) : Vs(ss);
                  return es(Ps, Cs, new ss.constructor)
                }(ss, Ps, qs);
              case Ds:
                return Ys = ss, pM ? Object(pM.call(Ys)) : {}
            }
            var Ys
          }(ss, Ls, TM, Ms)
        }
      }
      ts || (ts = new IM);
      var ls = ts.get(ss);
      if (ls) return ls;
      if (ts.set(ss, Is), !ks) var As = qs ? function(ss) {
        return function(ss, Ms, qs) {
          var Ps = Ms(ss);
          return wM(ss) ? Ps : function(ss, Ms) {
            for (var qs = -1, Ps = Ms.length, as = ss.length; ++qs < Ps;) ss[as + qs] = Ms[qs];
            return ss
          }(Ps, qs(ss))
        }(ss, Mq, CM)
      }(ss) : Mq(ss);
      return function(ss, Ms) {
        for (var qs = -1, Ps = ss ? ss.length : 0; ++qs < Ps && !1 !== Ms(ss[qs], qs, ss););
      }(As || ss, (function(as, Ys) {
        As && (as = ss[Ys = as]), xM(Is, Ys, TM(as, Ms, qs, Ps, Ys, ss, ts))
      })), Is
    }

    function lM(ss) {
      return !(!sq(ss) || (Ms = ss, MM && MM in Ms)) && (mM(ss) || hs(ss) ? YM : Is).test(uM(ss));
      var Ms
    }

    function AM(ss) {
      var Ms = new ss.constructor(ss.byteLength);
      return new vM(Ms).set(new vM(ss)), Ms
    }

    function fM(ss, Ms, qs, Ps) {
      qs || (qs = {});
      for (var as = -1, Ys = Ms.length; ++as < Ys;) {
        var bs = Ms[as],
          gs = Ps ? Ps(qs[bs], ss[bs], bs, qs, ss) : void 0;
        xM(qs, bs, void 0 === gs ? ss[bs] : gs)
      }
      return qs
    }

    function RM(ss, Ms) {
      var qs = ss.__data__;
      return function(ss) {
        var Ms = typeof ss;
        return "string" == Ms || "number" == Ms || "symbol" == Ms || "boolean" == Ms ? "__proto__" !== ss : null === ss
      }(Ms) ? qs["string" == typeof Ms ? "string" : "hash"] : qs.map
    }

    function yM(ss, Ms) {
      var qs = function(ss, Ms) {
        return null == ss ? void 0 : ss[Ms]
      }(ss, Ms);
      return lM(qs) ? qs : void 0
    }
    HM.prototype.clear = function() {
      this.__data__ = ZM ? ZM(null) : {}
    }, HM.prototype.delete = function(ss) {
      return this.has(ss) && delete this.__data__[ss]
    }, HM.prototype.get = function(ss) {
      var Ms = this.__data__;
      if (ZM) {
        var qs = Ms[ss];
        return qs === Ps ? void 0 : qs
      }
      return PM.call(Ms, ss) ? Ms[ss] : void 0
    }, HM.prototype.has = function(ss) {
      var Ms = this.__data__;
      return ZM ? void 0 !== Ms[ss] : PM.call(Ms, ss)
    }, HM.prototype.set = function(ss, Ms) {
      return this.__data__[ss] = ZM && void 0 === Ms ? Ps : Ms, this
    }, KM.prototype.clear = function() {
      this.__data__ = []
    }, KM.prototype.delete = function(ss) {
      var Ms = this.__data__,
        qs = LM(Ms, ss);
      return !(qs < 0) && (qs == Ms.length - 1 ? Ms.pop() : dM.call(Ms, qs, 1), !0)
    }, KM.prototype.get = function(ss) {
      var Ms = this.__data__,
        qs = LM(Ms, ss);
      return qs < 0 ? void 0 : Ms[qs][1]
    }, KM.prototype.has = function(ss) {
      return LM(this.__data__, ss) > -1
    }, KM.prototype.set = function(ss, Ms) {
      var qs = this.__data__,
        Ps = LM(qs, ss);
      return Ps < 0 ? qs.push([ss, Ms]) : qs[Ps][1] = Ms, this
    }, nM.prototype.clear = function() {
      this.__data__ = {
        hash: new HM,
        map: new(iM || KM),
        string: new HM
      }
    }, nM.prototype.delete = function(ss) {
      return RM(this, ss).delete(ss)
    }, nM.prototype.get = function(ss) {
      return RM(this, ss).get(ss)
    }, nM.prototype.has = function(ss) {
      return RM(this, ss).has(ss)
    }, nM.prototype.set = function(ss, Ms) {
      return RM(this, ss).set(ss, Ms), this
    }, IM.prototype.clear = function() {
      this.__data__ = new KM
    }, IM.prototype.delete = function(ss) {
      return this.__data__.delete(ss)
    }, IM.prototype.get = function(ss) {
      return this.__data__.get(ss)
    }, IM.prototype.has = function(ss) {
      return this.__data__.has(ss)
    }, IM.prototype.set = function(ss, Ms) {
      var qs = this.__data__;
      if (qs instanceof KM) {
        var Ps = qs.__data__;
        if (!iM || Ps.length < 199) return Ps.push([ss, Ms]), this;
        qs = this.__data__ = new nM(Ps)
      }
      return qs.set(ss, Ms), this
    };
    var CM = oM ? us(oM, Object) : function() {
        return []
      },
      eM = function(ss) {
        return aM.call(ss)
      };

    function hM(ss, Ms) {
      return !!(Ms = null == Ms ? as : Ms) && ("number" == typeof ss || ks.test(ss)) && ss > -1 && ss % 1 == 0 && ss < Ms
    }

    function NM(ss) {
      var Ms = ss && ss.constructor;
      return ss === ("function" == typeof Ms && Ms.prototype || ms)
    }

    function uM(ss) {
      if (null != ss) {
        try {
          return qM.call(ss)
        } catch (Ms) {}
        try {
          return ss + ""
        } catch (Ms) {}
      }
      return ""
    }

    function VM(ss, Ms) {
      return ss === Ms || ss !== ss && Ms !== Ms
    }(JM && eM(new JM(new ArrayBuffer(1))) != Zs || iM && eM(new iM) != zs || DM && eM(DM.resolve()) != os || tM && eM(new tM) != Os || GM && eM(new GM) != ts) && (eM = function(ss) {
      var Ms = aM.call(ss),
        qs = Ms == ds ? ss.constructor : void 0,
        Ps = qs ? uM(qs) : void 0;
      if (Ps) switch (Ps) {
        case UM:
          return Zs;
        case QM:
          return zs;
        case WM:
          return os;
        case EM:
          return Os;
        case cM:
          return ts
      }
      return Ms
    });
    var wM = Array.isArray;

    function rM(ss) {
      return null != ss && function(ss) {
        return "number" == typeof ss && ss > -1 && ss % 1 == 0 && ss <= as
      }(ss.length) && !mM(ss)
    }
    var jM = BM || function() {
      return !1
    };

    function mM(ss) {
      var Ms = sq(ss) ? aM.call(ss) : "";
      return Ms == vs || Ms == Fs
    }

    function sq(ss) {
      var Ms = typeof ss;
      return !!ss && ("object" == Ms || "function" == Ms)
    }

    function Mq(ss) {
      return rM(ss) ? kM(ss) : function(ss) {
        if (!NM(ss)) return OM(ss);
        var Ms = [];
        for (var qs in Object(ss)) PM.call(ss, qs) && "constructor" != qs && Ms.push(qs);
        return Ms
      }(ss)
    }
    ss.exports = function(ss) {
      return TM(ss, !0, !0)
    }
  },
  41503: ss => {
    function Ms(ss, Ms, qs) {
      for (var Ps = ss.length, as = -1 / 0, Ys = 1 / 0, bs = 0; bs < Ps; bs++) {
        var gs = (qs[0][bs] - ss[bs]) / Ms[bs],
          vs = (qs[1][bs] - ss[bs]) / Ms[bs];
        if (gs > vs) {
          var Fs = gs;
          gs = vs, vs = Fs
        }
        if (vs < as || gs > Ys) return 1 / 0;
        gs > as && (as = gs), vs < Ys && (Ys = vs)
      }
      return as > Ys ? 1 / 0 : as
    }
    ss.exports = function(ss, qs, Ps, as) {
      var Ys = Ms(qs, Ps, as);
      if (Ys === 1 / 0) ss = null;
      else {
        ss = ss || [];
        for (var bs = 0; bs < qs.length; bs++) ss[bs] = qs[bs] + Ps[bs] * Ys
      }
      return ss
    }, ss.exports.distance = Ms
  },
  40781: (ss, Ms, qs) => {
    var Ps = qs(40785);

    function as(ss) {
      for (var Ms, qs, as = 0, Ys = ss.length, bs = 0; bs < ss.length;) {
        for (Ms = ss[bs], qs = 0; bs < Ys && ss[bs] === Ms;) ++bs, ++qs;
        as += Ps.log2(qs) / 7 | 0, as += Ps.log2(Ms >>> 0) / 7 | 0, as += 2
      }
      return as
    }
    Ms.size = as, Ms.encode = function(ss, Ms) {
      Ms || (Ms = new Uint8Array(as(ss)));
      for (var qs, Ps, Ys = 0, bs = Ms.length, gs = 0; gs < ss.length;) {
        for (qs = ss[gs], Ps = 0; gs < ss.length && ss[gs] === qs;) ++gs, ++Ps;
        for (; Ys < bs && Ps >= 128;) Ms[Ys++] = 128 + (127 & Ps), Ps >>>= 7;
        if (Ys >= bs) throw new Error("RLE buffer overflow");
        for (Ms[Ys++] = Ps, qs >>>= 0; Ys < bs && qs >= 128;) Ms[Ys++] = 128 + (127 & qs), qs >>>= 7;
        if (Ys >= bs) throw new Error("RLE buffer overflow");
        Ms[Ys++] = qs
      }
      return Ms
    }, Ms.decode = function(ss, Ms) {
      for (var qs, Ps, as, Ys, bs = Ms.length, gs = ss.length, vs = 0, Fs = 0; Fs < gs;) {
        for (qs = 0, Ps = 0; Fs < gs && ss[Fs] >= 128;) qs += (127 & ss[Fs++]) << Ps, Ps += 7;
        if (qs += ss[Fs++] << Ps, Fs >= gs) throw new Error("RLE buffer underrun");
        if (vs + qs > bs) throw new Error("Chunk buffer overflow");
        for (as = 0, Ps = 0; Fs < gs && ss[Fs] >= 128;) as += (127 & ss[Fs++]) << Ps, Ps += 7;
        if (Fs >= gs) throw new Error("RLE buffer underrun");
        for (as += ss[Fs++] << Ps, Ys = 0; Ys < qs; ++Ys) Ms[vs++] = as
      }
      return Ms
    }
  },
  40785: (ss, Ms) => {
    function qs(ss) {
      var Ms = 32;
      return (ss &= -ss) && Ms--, 65535 & ss && (Ms -= 16), 16711935 & ss && (Ms -= 8), 252645135 & ss && (Ms -= 4), 858993459 & ss && (Ms -= 2), 1431655765 & ss && (Ms -= 1), Ms
    }
    Ms.INT_BITS = 32, Ms.INT_MAX = 2147483647, Ms.INT_MIN = -1 << 31, Ms.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, Ms.abs = function(ss) {
      var Ms = ss >> 31;
      return (ss ^ Ms) - Ms
    }, Ms.min = function(ss, Ms) {
      return Ms ^ (ss ^ Ms) & -(ss < Ms)
    }, Ms.max = function(ss, Ms) {
      return ss ^ (ss ^ Ms) & -(ss < Ms)
    }, Ms.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, Ms.log2 = function(ss) {
      var Ms, qs;
      return Ms = (ss > 65535) << 4, Ms |= qs = ((ss >>>= Ms) > 255) << 3, Ms |= qs = ((ss >>>= qs) > 15) << 2, (Ms |= qs = ((ss >>>= qs) > 3) << 1) | (ss >>>= qs) >> 1
    }, Ms.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, Ms.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, Ms.countTrailingZeros = qs, Ms.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, Ms.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, Ms.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var Ps = new Array(256);
    ! function(ss) {
      for (var Ms = 0; Ms < 256; ++Ms) {
        var qs = Ms,
          Ps = Ms,
          as = 7;
        for (qs >>>= 1; qs; qs >>>= 1) Ps <<= 1, Ps |= 1 & qs, --as;
        ss[Ms] = Ps << as & 255
      }
    }(Ps), Ms.reverse = function(ss) {
      return Ps[255 & ss] << 24 | Ps[ss >>> 8 & 255] << 16 | Ps[ss >>> 16 & 255] << 8 | Ps[ss >>> 24 & 255]
    }, Ms.interleave2 = function(ss, Ms) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (Ms = 1431655765 & ((Ms = 858993459 & ((Ms = 252645135 & ((Ms = 16711935 & ((Ms &= 65535) | Ms << 8)) | Ms << 4)) | Ms << 2)) | Ms << 1)) << 1
    }, Ms.deinterleave2 = function(ss, Ms) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> Ms & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, Ms.interleave3 = function(ss, Ms, qs) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (Ms = 1227133513 & ((Ms = 3272356035 & ((Ms = 251719695 & ((Ms = 4278190335 & ((Ms &= 1023) | Ms << 16)) | Ms << 8)) | Ms << 4)) | Ms << 2)) << 1) | (qs = 1227133513 & ((qs = 3272356035 & ((qs = 251719695 & ((qs = 4278190335 & ((qs &= 1023) | qs << 16)) | qs << 8)) | qs << 4)) | qs << 2)) << 2
    }, Ms.deinterleave3 = function(ss, Ms) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> Ms & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, Ms.nextCombination = function(ss) {
      var Ms = ss | ss - 1;
      return Ms + 1 | (~Ms & -~Ms) - 1 >>> qs(ss) + 1
    }
  },
  40192: (ss, Ms, qs) => {
    qs.d(Ms, {
      Color3: () => Ps.c,
      c: () => Ps.f
    });
    var Ps = qs(40196);
    (0, Ps.j)()
  },
  40801: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    var Ps = qs(40809);
    class as {
      static GetPlanes(ss) {
        const Ms = [];
        for (let qs = 0; qs < 6; qs++) Ms.push(new Ps.b(0, 0, 0, 0));
        return as.GetPlanesToRef(ss, Ms), Ms
      }
      static GetNearPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] + qs[2], Ms.normal.y = qs[7] + qs[6], Ms.normal.z = qs[11] + qs[10], Ms.d = qs[15] + qs[14], Ms.normalize()
      }
      static GetFarPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] - qs[2], Ms.normal.y = qs[7] - qs[6], Ms.normal.z = qs[11] - qs[10], Ms.d = qs[15] - qs[14], Ms.normalize()
      }
      static GetLeftPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] + qs[0], Ms.normal.y = qs[7] + qs[4], Ms.normal.z = qs[11] + qs[8], Ms.d = qs[15] + qs[12], Ms.normalize()
      }
      static GetRightPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] - qs[0], Ms.normal.y = qs[7] - qs[4], Ms.normal.z = qs[11] - qs[8], Ms.d = qs[15] - qs[12], Ms.normalize()
      }
      static GetTopPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] - qs[1], Ms.normal.y = qs[7] - qs[5], Ms.normal.z = qs[11] - qs[9], Ms.d = qs[15] - qs[13], Ms.normalize()
      }
      static GetBottomPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] + qs[1], Ms.normal.y = qs[7] + qs[5], Ms.normal.z = qs[11] + qs[9], Ms.d = qs[15] + qs[13], Ms.normalize()
      }
      static GetPlanesToRef(ss, Ms) {
        as.GetNearPlaneToRef(ss, Ms[0]), as.GetFarPlaneToRef(ss, Ms[1]), as.GetLeftPlaneToRef(ss, Ms[2]), as.GetRightPlaneToRef(ss, Ms[3]), as.GetTopPlaneToRef(ss, Ms[4]), as.GetBottomPlaneToRef(ss, Ms[5])
      }
      static IsPointInFrustum(ss, Ms) {
        for (let qs = 0; qs < 6; qs++)
          if (Ms[qs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  40809: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(40067);
    class as {
      constructor(ss, Ms, qs, as) {
        this.normal = new Ps.l(ss, Ms, qs), this.d = as
      }
      mbs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new as(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Ms = 0;
        return 0 !== ss && (Ms = 1 / ss), this.normal.x *= Ms, this.normal.y *= Ms, this.normal.z *= Ms, this.d *= Ms, this
      }
      transform(ss) {
        const Ms = as._TmpMatrix;
        ss.invertToRef(Ms);
        const qs = Ms.m,
          Ps = this.normal.x,
          Ys = this.normal.y,
          bs = this.normal.z,
          gs = this.d,
          vs = Ps * qs[0] + Ys * qs[1] + bs * qs[2] + gs * qs[3],
          Fs = Ps * qs[4] + Ys * qs[5] + bs * qs[6] + gs * qs[7],
          zs = Ps * qs[8] + Ys * qs[9] + bs * qs[10] + gs * qs[11],
          Xs = Ps * qs[12] + Ys * qs[13] + bs * qs[14] + gs * qs[15];
        return new as(vs, Fs, zs, Xs)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, Ms, qs) {
        const Ps = Ms.x - ss.x,
          as = Ms.y - ss.y,
          Ys = Ms.z - ss.z,
          bs = qs.x - ss.x,
          gs = qs.y - ss.y,
          vs = qs.z - ss.z,
          Fs = as * vs - Ys * gs,
          zs = Ys * bs - Ps * vs,
          Xs = Ps * gs - as * bs,
          ds = Math.sqrt(Fs * Fs + zs * zs + Xs * Xs);
        let os;
        return os = 0 !== ds ? 1 / ds : 0, this.normal.x = Fs * os, this.normal.y = zs * os, this.normal.z = Xs * os, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, Ms) {
        return Ps.l.Dot(this.normal, ss) <= Ms
      }
      signedDistanceTo(ss) {
        return Ps.l.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new as(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, Ms, qs) {
        const Ps = new as(0, 0, 0, 0);
        return Ps.copyFromPoints(ss, Ms, qs), Ps
      }
      static FromPositionAndNormal(ss, Ms) {
        const qs = new as(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, Ms, qs)
      }
      static FromPositionAndNormalToRef(ss, Ms, qs) {
        return qs.normal.uL(Ms), qs.normal.normalize(), qs.d = -ss.dot(qs.normal), qs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, Ms, qs) {
        const as = -(Ms.x * ss.x + Ms.y * ss.y + Ms.z * ss.z);
        return Ps.l.Dot(qs, Ms) + as
      }
    }
    as._TmpMatrix = Ps.c.Identity()
  },
  40063: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      Matrix: () => Ps.c,
      Quaternion: () => Ps.f,
      RegisterMathVector: () => Ps.g,
      TmpVectors: () => Ps.i,
      Vector2: () => Ps.k,
      uB: () => Ps.l,
      Vector4: () => Ps.o
    });
    var Ps = qs(40067);
    (0, Ps.g)()
  },
  41144: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    class Ps {
      constructor(ss, Ms, qs, Ps) {
        this.x = ss, this.y = Ms, this.width = qs, this.height = Ps
      }
      toGlobal(ss, Ms) {
        return new Ps(this.x * ss, this.y * Ms, this.width * ss, this.height * Ms)
      }
      toGlobalToRef(ss, Ms, qs) {
        return qs.x = this.x * ss, qs.y = this.y * Ms, qs.width = this.width * ss, qs.height = this.height * Ms, this
      }
      clone() {
        return new Ps(this.x, this.y, this.width, this.height)
      }
    }
  },
  40945: (ss, Ms, qs) => {
    function Ps() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Ms = 16 * Math.random() | 0;
        return ("x" === ss ? Ms : 3 & Ms | 8).toString(16)
      }))
    }
    qs.d(Ms, {
      b: () => Ps
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);