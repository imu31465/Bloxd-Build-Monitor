/*! For license information please see g2svyd.287.87efca22.chunk.js.LICENSE.txt */
export const id = 287;
export const ids = [287, 294];
export const modules = {
  41396: ss => {
    ss.exports = function(ss) {
      return null != ss && null != ss.constructor && "function" === typeof ss.constructor.isBuffer && ss.constructor.isBuffer(ss)
    }
  },
  41379: (ss, Cs, ts) => {
    var ks = ts(41386),
      os = ts(41393),
      Es = ts(41396);
    ts.g.__TYPEDARRAY_POOL || (ts.g.__TYPEDARRAY_POOL = {
      UINT8: os([32, 0]),
      UINT16: os([32, 0]),
      UINT32: os([32, 0]),
      INT8: os([32, 0]),
      INT16: os([32, 0]),
      INT32: os([32, 0]),
      FLOAT: os([32, 0]),
      DOUBLE: os([32, 0]),
      DATA: os([32, 0]),
      UINT8C: os([32, 0]),
      BUFFER: os([32, 0])
    });
    var Ps = "undefined" !== typeof Uint8ClampedArray,
      Os = ts.g.__TYPEDARRAY_POOL;
    Os.UINT8C || (Os.UINT8C = os([32, 0])), Os.BUFFER || (Os.BUFFER = os([32, 0]));
    var zs = Os.DATA,
      hs = Os.BUFFER;

    function ps(ss) {
      if (ss) {
        var Cs = ss.length || ss.byteLength,
          ts = ks.log2(Cs);
        zs[ts].push(ss)
      }
    }

    function xs(ss) {
      ss = ks.nextPow2(ss);
      var Cs = ks.log2(ss),
        ts = zs[Cs];
      return ts.length > 0 ? ts.pop() : new ArrayBuffer(ss)
    }

    function Ds(ss) {
      return new Uint8Array(xs(ss), 0, ss)
    }

    function qs(ss) {
      return new Uint16Array(xs(2 * ss), 0, ss)
    }

    function fs(ss) {
      return new Uint32Array(xs(4 * ss), 0, ss)
    }

    function Hs(ss) {
      return new Int8Array(xs(ss), 0, ss)
    }

    function Ts(ss) {
      return new Int16Array(xs(2 * ss), 0, ss)
    }

    function Ms(ss) {
      return new Int32Array(xs(4 * ss), 0, ss)
    }

    function ws(ss) {
      return new Float32Array(xs(4 * ss), 0, ss)
    }

    function Xs(ss) {
      return new Float64Array(xs(8 * ss), 0, ss)
    }

    function As(ss) {
      return Ps ? new Uint8ClampedArray(xs(ss), 0, ss) : Ds(ss)
    }

    function Ss(ss) {
      return new DataView(xs(ss), 0, ss)
    }
    Cs.free = function(ss) {
      if (Es(ss)) hs[ks.log2(ss.length)].push(ss);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(ss) && (ss = ss.buffer), !ss) return;
        var Cs = ss.length || ss.byteLength,
          ts = 0 | ks.log2(Cs);
        zs[ts].push(ss)
      }
    }, Cs.freeUint8 = Cs.freeUint16 = Cs.freeUint32 = Cs.freeInt8 = Cs.freeInt16 = Cs.freeInt32 = Cs.freeFloat32 = Cs.freeFloat = Cs.freeFloat64 = Cs.freeDouble = Cs.freeUint8Clamped = Cs.freeDataView = function(ss) {
      ps(ss.buffer)
    }, Cs.freeArrayBuffer = ps, Cs.freeBuffer = function(ss) {
      hs[ks.log2(ss.length)].push(ss)
    }, Cs.malloc = function(ss, Cs) {
      if (void 0 === Cs || "arraybuffer" === Cs) return xs(ss);
      switch (Cs) {
        case "uint8":
          return Ds(ss);
        case "uint16":
          return qs(ss);
        case "uint32":
          return fs(ss);
        case "int8":
          return Hs(ss);
        case "int16":
          return Ts(ss);
        case "int32":
          return Ms(ss);
        case "float":
        case "float32":
          return ws(ss);
        case "double":
        case "float64":
          return Xs(ss);
        case "uint8_clamped":
          return As(ss);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return Ss(ss);
        default:
          return null
      }
      return null
    }, Cs.mallocArrayBuffer = xs, Cs.mallocUint8 = Ds, Cs.mallocUint16 = qs, Cs.mallocUint32 = fs, Cs.mallocInt8 = Hs, Cs.mallocInt16 = Ts, Cs.mallocInt32 = Ms, Cs.mallocFloat32 = Cs.mallocFloat = ws, Cs.mallocFloat64 = Cs.mallocDouble = Xs, Cs.mallocUint8Clamped = As, Cs.mallocDataView = Ss, Cs.clearCache = function() {
      for (var ss = 0; ss < 32; ++ss) Os.UINT8[ss].length = 0, Os.UINT16[ss].length = 0, Os.UINT32[ss].length = 0, Os.INT8[ss].length = 0, Os.INT16[ss].length = 0, Os.INT32[ss].length = 0, Os.FLOAT[ss].length = 0, Os.DOUBLE[ss].length = 0, Os.UINT8C[ss].length = 0, zs[ss].length = 0, hs[ss].length = 0
    }
  },
  41386: (ss, Cs) => {
    function ts(ss) {
      var Cs = 32;
      return (ss &= -ss) && Cs--, 65535 & ss && (Cs -= 16), 16711935 & ss && (Cs -= 8), 252645135 & ss && (Cs -= 4), 858993459 & ss && (Cs -= 2), 1431655765 & ss && (Cs -= 1), Cs
    }
    Cs.INT_BITS = 32, Cs.INT_MAX = 2147483647, Cs.INT_MIN = -1 << 31, Cs.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, Cs.abs = function(ss) {
      var Cs = ss >> 31;
      return (ss ^ Cs) - Cs
    }, Cs.min = function(ss, Cs) {
      return Cs ^ (ss ^ Cs) & -(ss < Cs)
    }, Cs.max = function(ss, Cs) {
      return ss ^ (ss ^ Cs) & -(ss < Cs)
    }, Cs.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, Cs.log2 = function(ss) {
      var Cs, ts;
      return Cs = (ss > 65535) << 4, Cs |= ts = ((ss >>>= Cs) > 255) << 3, Cs |= ts = ((ss >>>= ts) > 15) << 2, (Cs |= ts = ((ss >>>= ts) > 3) << 1) | (ss >>>= ts) >> 1
    }, Cs.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, Cs.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, Cs.countTrailingZeros = ts, Cs.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, Cs.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, Cs.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var ks = new Array(256);
    ! function(ss) {
      for (var Cs = 0; Cs < 256; ++Cs) {
        var ts = Cs,
          ks = Cs,
          os = 7;
        for (ts >>>= 1; ts; ts >>>= 1) ks <<= 1, ks |= 1 & ts, --os;
        ss[Cs] = ks << os & 255
      }
    }(ks), Cs.reverse = function(ss) {
      return ks[255 & ss] << 24 | ks[ss >>> 8 & 255] << 16 | ks[ss >>> 16 & 255] << 8 | ks[ss >>> 24 & 255]
    }, Cs.interleave2 = function(ss, Cs) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (Cs = 1431655765 & ((Cs = 858993459 & ((Cs = 252645135 & ((Cs = 16711935 & ((Cs &= 65535) | Cs << 8)) | Cs << 4)) | Cs << 2)) | Cs << 1)) << 1
    }, Cs.deinterleave2 = function(ss, Cs) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> Cs & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, Cs.interleave3 = function(ss, Cs, ts) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (Cs = 1227133513 & ((Cs = 3272356035 & ((Cs = 251719695 & ((Cs = 4278190335 & ((Cs &= 1023) | Cs << 16)) | Cs << 8)) | Cs << 4)) | Cs << 2)) << 1) | (ts = 1227133513 & ((ts = 3272356035 & ((ts = 251719695 & ((ts = 4278190335 & ((ts &= 1023) | ts << 16)) | ts << 8)) | ts << 4)) | ts << 2)) << 2
    }, Cs.deinterleave3 = function(ss, Cs) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> Cs & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, Cs.nextCombination = function(ss) {
      var Cs = ss | ss - 1;
      return Cs + 1 | (~Cs & -~Cs) - 1 >>> ts(ss) + 1
    }
  },
  41375: (ss, Cs, ts) => {
    ss.exports = function(ss, Cs, ts) {
      switch (arguments.length) {
        case 1:
          return ks = [], hs(os = ss, os, ps, !0), ks;
        case 2:
          return "function" === typeof Cs ? hs(ss, ss, Cs, !0) : function(ss, Cs) {
            return ks = [], hs(ss, Cs, ps, !1), ks
          }(ss, Cs);
        case 3:
          return hs(ss, Cs, ts, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var os
    };
    var ks, os = ts(41379),
      Es = ts(41400),
      Ps = ts(41418);

    function Os(ss, Cs) {
      for (var ts = 0; ts < ss; ++ts)
        if (!(Cs[ts] <= Cs[ts + ss])) return !0;
      return !1
    }

    function zs(ss, Cs, ts, ks) {
      for (var os = 0, Es = 0, Ps = 0, zs = ss.length; Ps < zs; ++Ps) {
        var hs = ss[Ps];
        if (!Os(Cs, hs)) {
          for (var ps = 0; ps < 2 * Cs; ++ps) ts[os++] = hs[ps];
          ks[Es++] = Ps
        }
      }
      return Es
    }

    function hs(ss, Cs, ts, ks) {
      var Os = ss.length,
        hs = Cs.length;
      if (!(Os <= 0 || hs <= 0)) {
        var ps = ss[0].length >>> 1;
        if (!(ps <= 0)) {
          var xs, Ds = os.mallocDouble(2 * ps * Os),
            qs = os.mallocInt32(Os);
          if ((Os = zs(ss, ps, Ds, qs)) > 0) {
            if (1 === ps && ks) Es.init(Os), xs = Es.sweepComplete(ps, ts, 0, Os, Ds, qs, 0, Os, Ds, qs);
            else {
              var fs = os.mallocDouble(2 * ps * hs),
                Hs = os.mallocInt32(hs);
              (hs = zs(Cs, ps, fs, Hs)) > 0 && (Es.init(Os + hs), xs = 1 === ps ? Es.sweepBipartite(ps, ts, 0, Os, Ds, qs, 0, hs, fs, Hs) : Ps(ps, ts, ks, Os, Ds, qs, hs, fs, Hs), os.free(fs), os.free(Hs))
            }
            os.free(Ds), os.free(qs)
          }
          return xs
        }
      }
    }

    function ps(ss, Cs) {
      ks.push([ss, Cs])
    }
  },
  41424: (ss, Cs) => {
    var ts = "d",
      ks = "ax",
      os = "fp",
      Es = "es",
      Ps = "rs",
      Os = "re",
      zs = "rb",
      hs = "bs",
      ps = "be",
      xs = "bb",
      Ds = [ts, ks, "vv", Ps, Os, zs, "ri", hs, ps, xs, "bi"];

    function qs(ss) {
      var Cs = "bruteForce" + (ss ? "Full" : "Partial"),
        ks = [],
        Ps = Ds.slice();
      ss || Ps.splice(3, 0, os);
      var Os = ["function " + Cs + "(" + Ps.join() + "){"];

      function zs(Cs, os) {
        var Ps = function(ss, Cs, ks) {
          var os = "bruteForce" + (ss ? "Red" : "Blue") + (Cs ? "Flip" : "") + (ks ? "Full" : ""),
            Ps = ["function ", os, "(", Ds.join(), "){", "var ", Es, "=2*", ts, ";"],
            Os = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            zs = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (ks ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return ss ? Ps.push(Os, "Q", ":", zs) : Ps.push(zs, "Q", ":", Os), ks ? Ps.push("if(y1<x0||x1<y0)continue;") : Cs ? Ps.push("if(y0<=x0||x1<y0)continue;") : Ps.push("if(y0<x0||x1<y0)continue;"), Ps.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), Cs ? Ps.push("yi,xi") : Ps.push("xi,yi"), Ps.push(");if(rv!==void 0)return rv;}}}"), {
            name: os,
            code: Ps.join("")
          }
        }(Cs, os, ss);
        ks.push(Ps.code), Os.push("return " + Ps.name + "(" + Ds.join() + ");")
      }
      Os.push("if(re-rs>be-bs){"), ss ? (zs(!0, !1), Os.push("}else{"), zs(!1, !1)) : (Os.push("if(fp){"), zs(!0, !0), Os.push("}else{"), zs(!0, !1), Os.push("}}else{if(fp){"), zs(!1, !0), Os.push("}else{"), zs(!1, !1), Os.push("}")), Os.push("}}return " + Cs);
      var hs = ks.join("") + Os.join("");
      return new Function(hs)()
    }
    Cs.partial = qs(!1), Cs.full = qs(!0)
  },
  41418: (ss, Cs, ts) => {
    ss.exports = function(ss, Cs, ts, Es, ps, Gs, as, Fs, Bs) {
      ! function(ss, Cs) {
        var ts = 8 * os.log2(Cs + 1) * (ss + 1) | 0,
          Es = os.nextPow2(As * ts);
        us.length < Es && (ks.free(us), us = ks.mallocInt32(Es));
        var Ps = os.nextPow2(Ss * ts);
        ns.length < Ps && (ks.free(ns), ns = ks.mallocDouble(Ps))
      }(ss, Es + as);
      var bs, cs = 0,
        Ks = 2 * ss;
      vs(cs++, 0, 0, Es, 0, as, ts ? 16 : 0, -1 / 0, 1 / 0), ts || vs(cs++, 0, 0, as, 0, Es, 1, -1 / 0, 1 / 0);
      for (; cs > 0;) {
        var Rs = (cs -= 1) * As,
          Ls = us[Rs],
          gs = us[Rs + 1],
          Us = us[Rs + 2],
          ys = us[Rs + 3],
          Ws = us[Rs + 4],
          is = us[Rs + 5],
          rs = cs * Ss,
          Zs = ns[rs],
          Qs = ns[rs + 1],
          Is = 1 & is,
          Ys = !!(16 & is),
          ds = ps,
          es = Gs,
          Ns = Fs,
          ms = Bs;
        if (Is && (ds = Fs, es = Bs, Ns = ps, ms = Gs), !(2 & is && gs >= (Us = Ts(ss, Ls, gs, Us, ds, es, Qs))) && !(4 & is && (gs = Ms(ss, Ls, gs, Us, ds, es, Zs)) >= Us)) {
          var sC = Us - gs,
            CC = Ws - ys;
          if (Ys) {
            if (ss * sC * (sC + CC) < qs) {
              if (void 0 !== (bs = zs.scanComplete(ss, Ls, Cs, gs, Us, ds, es, ys, Ws, Ns, ms))) return bs;
              continue
            }
          } else {
            if (ss * Math.min(sC, CC) < xs) {
              if (void 0 !== (bs = Ps(ss, Ls, Cs, Is, gs, Us, ds, es, ys, Ws, Ns, ms))) return bs;
              continue
            }
            if (ss * sC * CC < Ds) {
              if (void 0 !== (bs = zs.scanBipartite(ss, Ls, Cs, Is, gs, Us, ds, es, ys, Ws, Ns, ms))) return bs;
              continue
            }
          }
          var tC = fs(ss, Ls, gs, Us, ds, es, Zs, Qs);
          if (gs < tC)
            if (ss * (tC - gs) < xs) {
              if (void 0 !== (bs = Os(ss, Ls + 1, Cs, gs, tC, ds, es, ys, Ws, Ns, ms))) return bs
            } else if (Ls === ss - 2) {
            if (void 0 !== (bs = Is ? zs.sweepBipartite(ss, Cs, ys, Ws, Ns, ms, gs, tC, ds, es) : zs.sweepBipartite(ss, Cs, gs, tC, ds, es, ys, Ws, Ns, ms))) return bs
          } else vs(cs++, Ls + 1, gs, tC, ys, Ws, Is, -1 / 0, 1 / 0), vs(cs++, Ls + 1, ys, Ws, gs, tC, 1 ^ Is, -1 / 0, 1 / 0);
          if (tC < Us) {
            var kC = hs(ss, Ls, ys, Ws, Ns, ms),
              oC = Ns[Ks * kC + Ls],
              EC = Hs(ss, Ls, kC, Ws, Ns, ms, oC);
            if (EC < Ws && vs(cs++, Ls, tC, Us, EC, Ws, (4 | Is) + (Ys ? 16 : 0), oC, Qs), ys < kC && vs(cs++, Ls, tC, Us, ys, kC, (2 | Is) + (Ys ? 16 : 0), Zs, oC), kC + 1 === EC) {
              if (void 0 !== (bs = Ys ? Vs(ss, Ls, Cs, tC, Us, ds, es, kC, Ns, ms[kC]) : ls(ss, Ls, Cs, Is, tC, Us, ds, es, kC, Ns, ms[kC]))) return bs
            } else if (kC < EC) {
              var PC;
              if (Ys) {
                if (tC < (PC = ws(ss, Ls, tC, Us, ds, es, oC))) {
                  var OC = Hs(ss, Ls, tC, PC, ds, es, oC);
                  if (Ls === ss - 2) {
                    if (tC < OC && void 0 !== (bs = zs.sweepComplete(ss, Cs, tC, OC, ds, es, kC, EC, Ns, ms))) return bs;
                    if (OC < PC && void 0 !== (bs = zs.sweepBipartite(ss, Cs, OC, PC, ds, es, kC, EC, Ns, ms))) return bs
                  } else tC < OC && vs(cs++, Ls + 1, tC, OC, kC, EC, 16, -1 / 0, 1 / 0), OC < PC && (vs(cs++, Ls + 1, OC, PC, kC, EC, 0, -1 / 0, 1 / 0), vs(cs++, Ls + 1, kC, EC, OC, PC, 1, -1 / 0, 1 / 0))
                }
              } else tC < (PC = Is ? Xs(ss, Ls, tC, Us, ds, es, oC) : ws(ss, Ls, tC, Us, ds, es, oC)) && (Ls === ss - 2 ? bs = Is ? zs.sweepBipartite(ss, Cs, kC, EC, Ns, ms, tC, PC, ds, es) : zs.sweepBipartite(ss, Cs, tC, PC, ds, es, kC, EC, Ns, ms) : (vs(cs++, Ls + 1, tC, PC, kC, EC, Is, -1 / 0, 1 / 0), vs(cs++, Ls + 1, kC, EC, tC, PC, 1 ^ Is, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var ks = ts(41379),
      os = ts(41386),
      Es = ts(41424),
      Ps = Es.partial,
      Os = Es.full,
      zs = ts(41400),
      hs = ts(41426),
      ps = ts(41429),
      xs = 128,
      Ds = 1 << 22,
      qs = 1 << 22,
      fs = ps("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      Hs = ps("lo===p0", ["p0"]),
      Ts = ps("lo<p0", ["p0"]),
      Ms = ps("hi<=p0", ["p0"]),
      ws = ps("lo<=p0&&p0<=hi", ["p0"]),
      Xs = ps("lo<p0&&p0<=hi", ["p0"]),
      As = 6,
      Ss = 2,
      us = ks.mallocInt32(1024),
      ns = ks.mallocDouble(1024);

    function vs(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
      var hs = As * ss;
      us[hs] = Cs, us[hs + 1] = ts, us[hs + 2] = ks, us[hs + 3] = os, us[hs + 4] = Es, us[hs + 5] = Ps;
      var ps = Ss * ss;
      ns[ps] = Os, ns[ps + 1] = zs
    }

    function ls(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps) {
      var xs = 2 * ss,
        Ds = zs * xs,
        qs = hs[Ds + Cs];
      ss: for (var fs = os, Hs = os * xs; fs < Es; ++fs, Hs += xs) {
        var Ts = Ps[Hs + Cs],
          Ms = Ps[Hs + Cs + ss];
        if (!(qs < Ts || Ms < qs) && (!ks || qs !== Ts)) {
          for (var ws, Xs = Os[fs], As = Cs + 1; As < ss; ++As) {
            Ts = Ps[Hs + As], Ms = Ps[Hs + As + ss];
            var Ss = hs[Ds + As],
              us = hs[Ds + As + ss];
            if (Ms < Ss || us < Ts) continue ss
          }
          if (void 0 !== (ws = ks ? ts(ps, Xs) : ts(Xs, ps))) return ws
        }
      }
    }

    function Vs(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
      var ps = 2 * ss,
        xs = Os * ps,
        Ds = zs[xs + Cs];
      ss: for (var qs = ks, fs = ks * ps; qs < os; ++qs, fs += ps) {
        var Hs = Ps[qs];
        if (Hs !== hs) {
          var Ts = Es[fs + Cs],
            Ms = Es[fs + Cs + ss];
          if (!(Ds < Ts || Ms < Ds)) {
            for (var ws = Cs + 1; ws < ss; ++ws) {
              Ts = Es[fs + ws], Ms = Es[fs + ws + ss];
              var Xs = zs[xs + ws],
                As = zs[xs + ws + ss];
              if (Ms < Xs || As < Ts) continue ss
            }
            var Ss = ts(Hs, hs);
            if (void 0 !== Ss) return Ss
          }
        }
      }
    }
  },
  41426: (ss, Cs, ts) => {
    ss.exports = function(ss, Cs, ts, Ps, Os, zs) {
      if (Ps <= ts + 1) return ts;
      var hs = ts,
        ps = Ps,
        xs = Ps + ts >>> 1,
        Ds = 2 * ss,
        qs = xs,
        fs = Os[Ds * xs + Cs];
      for (; hs < ps;) {
        if (ps - hs < os) {
          Es(ss, Cs, hs, ps, Os, zs), fs = Os[Ds * xs + Cs];
          break
        }
        var Hs = ps - hs,
          Ts = Math.random() * Hs + hs | 0,
          Ms = Os[Ds * Ts + Cs],
          ws = Math.random() * Hs + hs | 0,
          Xs = Os[Ds * ws + Cs],
          As = Math.random() * Hs + hs | 0,
          Ss = Os[Ds * As + Cs];
        Ms <= Xs ? Ss >= Xs ? (qs = ws, fs = Xs) : Ms >= Ss ? (qs = Ts, fs = Ms) : (qs = As, fs = Ss) : Xs >= Ss ? (qs = ws, fs = Xs) : Ss >= Ms ? (qs = Ts, fs = Ms) : (qs = As, fs = Ss);
        for (var us = Ds * (ps - 1), ns = Ds * qs, vs = 0; vs < Ds; ++vs, ++us, ++ns) {
          var ls = Os[us];
          Os[us] = Os[ns], Os[ns] = ls
        }
        var Vs = zs[ps - 1];
        zs[ps - 1] = zs[qs], zs[qs] = Vs;
        for (us = Ds * (ps - 1), ns = Ds * (qs = ks(ss, Cs, hs, ps - 1, Os, zs, fs)), vs = 0; vs < Ds; ++vs, ++us, ++ns) {
          ls = Os[us];
          Os[us] = Os[ns], Os[ns] = ls
        }
        Vs = zs[ps - 1];
        if (zs[ps - 1] = zs[qs], zs[qs] = Vs, xs < qs) {
          for (ps = qs - 1; hs < ps && Os[Ds * (ps - 1) + Cs] === fs;) ps -= 1;
          ps += 1
        } else {
          if (!(qs < xs)) break;
          for (hs = qs + 1; hs < ps && Os[Ds * hs + Cs] === fs;) hs += 1
        }
      }
      return ks(ss, Cs, ts, xs, Os, zs, Os[Ds * xs + Cs])
    };
    var ks = ts(41429)("lo<p0", ["p0"]),
      os = 8;

    function Es(ss, Cs, ts, ks, os, Es) {
      for (var Ps = 2 * ss, Os = Ps * (ts + 1) + Cs, zs = ts + 1; zs < ks; ++zs, Os += Ps)
        for (var hs = os[Os], ps = zs, xs = Ps * (zs - 1); ps > ts && os[xs + Cs] > hs; --ps, xs -= Ps) {
          for (var Ds = xs, qs = xs + Ps, fs = 0; fs < Ps; ++fs, ++Ds, ++qs) {
            var Hs = os[Ds];
            os[Ds] = os[qs], os[qs] = Hs
          }
          var Ts = Es[ps];
          Es[ps] = Es[ps - 1], Es[ps - 1] = Ts
        }
    }
  },
  41429: ss => {
    ss.exports = function(ss, ts) {
      var ks = "abcdef".split("").concat(ts),
        os = [];
      ss.indexOf("lo") >= 0 && os.push("lo=e[k+n]");
      ss.indexOf("hi") >= 0 && os.push("hi=e[k+o]");
      return ks.push(Cs.replace("_", os.join()).replace("$", ss)), Function.apply(void 0, ks)
    };
    var Cs = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  41409: ss => {
    ss.exports = function(ss, ks) {
      ks <= 4 * Cs ? ts(0, ks - 1, ss) : hs(0, ks - 1, ss)
    };
    var Cs = 32;

    function ts(ss, Cs, ts) {
      for (var ks = 2 * (ss + 1), os = ss + 1; os <= Cs; ++os) {
        for (var Es = ts[ks++], Ps = ts[ks++], Os = os, zs = ks - 2; Os-- > ss;) {
          var hs = ts[zs - 2],
            ps = ts[zs - 1];
          if (hs < Es) break;
          if (hs === Es && ps < Ps) break;
          ts[zs] = hs, ts[zs + 1] = ps, zs -= 2
        }
        ts[zs] = Es, ts[zs + 1] = Ps
      }
    }

    function ks(ss, Cs, ts) {
      Cs *= 2;
      var ks = ts[ss *= 2],
        os = ts[ss + 1];
      ts[ss] = ts[Cs], ts[ss + 1] = ts[Cs + 1], ts[Cs] = ks, ts[Cs + 1] = os
    }

    function os(ss, Cs, ts) {
      Cs *= 2, ts[ss *= 2] = ts[Cs], ts[ss + 1] = ts[Cs + 1]
    }

    function Es(ss, Cs, ts, ks) {
      Cs *= 2, ts *= 2;
      var os = ks[ss *= 2],
        Es = ks[ss + 1];
      ks[ss] = ks[Cs], ks[ss + 1] = ks[Cs + 1], ks[Cs] = ks[ts], ks[Cs + 1] = ks[ts + 1], ks[ts] = os, ks[ts + 1] = Es
    }

    function Ps(ss, Cs, ts, ks, os) {
      Cs *= 2, os[ss *= 2] = os[Cs], os[Cs] = ts, os[ss + 1] = os[Cs + 1], os[Cs + 1] = ks
    }

    function Os(ss, Cs, ts) {
      Cs *= 2;
      var ks = ts[ss *= 2],
        os = ts[Cs];
      return !(ks < os) && (ks !== os || ts[ss + 1] > ts[Cs + 1])
    }

    function zs(ss, Cs, ts, ks) {
      var os = ks[ss *= 2];
      return os < Cs || os === Cs && ks[ss + 1] < ts
    }

    function hs(ss, ps, xs) {
      var Ds = (ps - ss + 1) / 6 | 0,
        qs = ss + Ds,
        fs = ps - Ds,
        Hs = ss + ps >> 1,
        Ts = Hs - Ds,
        Ms = Hs + Ds,
        ws = qs,
        Xs = Ts,
        As = Hs,
        Ss = Ms,
        us = fs,
        ns = ss + 1,
        vs = ps - 1,
        ls = 0;
      Os(ws, Xs, xs) && (ls = ws, ws = Xs, Xs = ls), Os(Ss, us, xs) && (ls = Ss, Ss = us, us = ls), Os(ws, As, xs) && (ls = ws, ws = As, As = ls), Os(Xs, As, xs) && (ls = Xs, Xs = As, As = ls), Os(ws, Ss, xs) && (ls = ws, ws = Ss, Ss = ls), Os(As, Ss, xs) && (ls = As, As = Ss, Ss = ls), Os(Xs, us, xs) && (ls = Xs, Xs = us, us = ls), Os(Xs, As, xs) && (ls = Xs, Xs = As, As = ls), Os(Ss, us, xs) && (ls = Ss, Ss = us, us = ls);
      for (var Vs = xs[2 * Xs], Gs = xs[2 * Xs + 1], as = xs[2 * Ss], Fs = xs[2 * Ss + 1], Bs = 2 * ws, bs = 2 * As, cs = 2 * us, Ks = 2 * qs, Rs = 2 * Hs, Ls = 2 * fs, gs = 0; gs < 2; ++gs) {
        var Us = xs[Bs + gs],
          ys = xs[bs + gs],
          Ws = xs[cs + gs];
        xs[Ks + gs] = Us, xs[Rs + gs] = ys, xs[Ls + gs] = Ws
      }
      os(Ts, ss, xs), os(Ms, ps, xs);
      for (var is = ns; is <= vs; ++is)
        if (zs(is, Vs, Gs, xs)) is !== ns && ks(is, ns, xs), ++ns;
        else if (!zs(is, as, Fs, xs))
        for (;;) {
          if (zs(vs, as, Fs, xs)) {
            zs(vs, Vs, Gs, xs) ? (Es(is, ns, vs, xs), ++ns, --vs) : (ks(is, vs, xs), --vs);
            break
          }
          if (--vs < is) break
        }
      Ps(ss, ns - 1, Vs, Gs, xs), Ps(ps, vs + 1, as, Fs, xs), ns - 2 - ss <= Cs ? ts(ss, ns - 2, xs) : hs(ss, ns - 2, xs), ps - (vs + 2) <= Cs ? ts(vs + 2, ps, xs) : hs(vs + 2, ps, xs), vs - ns <= Cs ? ts(ns, vs, xs) : hs(ns, vs, xs)
    }
  },
  41400: (ss, Cs, ts) => {
    ss.exports = {
      init: function(ss) {
        var Cs = os.nextPow2(ss);
        zs.length < Cs && (ks.free(zs), zs = ks.mallocInt32(Cs));
        hs.length < Cs && (ks.free(hs), hs = ks.mallocInt32(Cs));
        ps.length < Cs && (ks.free(ps), ps = ks.mallocInt32(Cs));
        xs.length < Cs && (ks.free(xs), xs = ks.mallocInt32(Cs));
        Ds.length < Cs && (ks.free(Ds), Ds = ks.mallocInt32(Cs));
        qs.length < Cs && (ks.free(qs), qs = ks.mallocInt32(Cs));
        var ts = 8 * Cs;
        fs.length < ts && (ks.free(fs), fs = ks.mallocDouble(ts))
      },
      sweepBipartite: function(ss, Cs, ts, ks, os, Os, Ds, qs, Ms, ws) {
        for (var Xs = 0, As = 2 * ss, Ss = ss - 1, us = As - 1, ns = ts; ns < ks; ++ns) {
          var vs = Os[ns],
            ls = As * ns;
          fs[Xs++] = os[ls + Ss], fs[Xs++] = -(vs + 1), fs[Xs++] = os[ls + us], fs[Xs++] = vs
        }
        for (ns = Ds; ns < qs; ++ns) {
          vs = ws[ns] + Ps;
          var Vs = As * ns;
          fs[Xs++] = Ms[Vs + Ss], fs[Xs++] = -vs, fs[Xs++] = Ms[Vs + us], fs[Xs++] = vs
        }
        var Gs = Xs >>> 1;
        Es(fs, Gs);
        var as = 0,
          Fs = 0;
        for (ns = 0; ns < Gs; ++ns) {
          var Bs = 0 | fs[2 * ns + 1];
          if (Bs >= Ps) Hs(ps, xs, Fs--, Bs = Bs - Ps | 0);
          else if (Bs >= 0) Hs(zs, hs, as--, Bs);
          else if (Bs <= -Ps) {
            Bs = -Bs - Ps | 0;
            for (var bs = 0; bs < as; ++bs) {
              if (void 0 !== (cs = Cs(zs[bs], Bs))) return cs
            }
            Ts(ps, xs, Fs++, Bs)
          } else {
            Bs = -Bs - 1 | 0;
            for (bs = 0; bs < Fs; ++bs) {
              var cs;
              if (void 0 !== (cs = Cs(Bs, ps[bs]))) return cs
            }
            Ts(zs, hs, as++, Bs)
          }
        }
      },
      sweepComplete: function(ss, Cs, ts, ks, os, Ps, Os, Ms, ws, Xs) {
        for (var As = 0, Ss = 2 * ss, us = ss - 1, ns = Ss - 1, vs = ts; vs < ks; ++vs) {
          var ls = Ps[vs] + 1 << 1,
            Vs = Ss * vs;
          fs[As++] = os[Vs + us], fs[As++] = -ls, fs[As++] = os[Vs + ns], fs[As++] = ls
        }
        for (vs = Os; vs < Ms; ++vs) {
          ls = Xs[vs] + 1 << 1;
          var Gs = Ss * vs;
          fs[As++] = ws[Gs + us], fs[As++] = 1 | -ls, fs[As++] = ws[Gs + ns], fs[As++] = 1 | ls
        }
        var as = As >>> 1;
        Es(fs, as);
        var Fs = 0,
          Bs = 0,
          bs = 0;
        for (vs = 0; vs < as; ++vs) {
          var cs = 0 | fs[2 * vs + 1],
            Ks = 1 & cs;
          if (vs < as - 1 && cs >> 1 === fs[2 * vs + 3] >> 1 && (Ks = 2, vs += 1), cs < 0) {
            for (var Rs = -(cs >> 1) - 1, Ls = 0; Ls < bs; ++Ls) {
              if (void 0 !== (gs = Cs(Ds[Ls], Rs))) return gs
            }
            if (0 !== Ks)
              for (Ls = 0; Ls < Fs; ++Ls) {
                if (void 0 !== (gs = Cs(zs[Ls], Rs))) return gs
              }
            if (1 !== Ks)
              for (Ls = 0; Ls < Bs; ++Ls) {
                var gs;
                if (void 0 !== (gs = Cs(ps[Ls], Rs))) return gs
              }
            0 === Ks ? Ts(zs, hs, Fs++, Rs) : 1 === Ks ? Ts(ps, xs, Bs++, Rs) : 2 === Ks && Ts(Ds, qs, bs++, Rs)
          } else {
            Rs = (cs >> 1) - 1;
            0 === Ks ? Hs(zs, hs, Fs--, Rs) : 1 === Ks ? Hs(ps, xs, Bs--, Rs) : 2 === Ks && Hs(Ds, qs, bs--, Rs)
          }
        }
      },
      scanBipartite: function(ss, Cs, ts, ks, os, Os, ps, xs, Ds, qs, Ms, ws) {
        var Xs = 0,
          As = 2 * ss,
          Ss = Cs,
          us = Cs + ss,
          ns = 1,
          vs = 1;
        ks ? vs = Ps : ns = Ps;
        for (var ls = os; ls < Os; ++ls) {
          var Vs = ls + ns,
            Gs = As * ls;
          fs[Xs++] = ps[Gs + Ss], fs[Xs++] = -Vs, fs[Xs++] = ps[Gs + us], fs[Xs++] = Vs
        }
        for (ls = Ds; ls < qs; ++ls) {
          Vs = ls + vs;
          var as = As * ls;
          fs[Xs++] = Ms[as + Ss], fs[Xs++] = -Vs
        }
        var Fs = Xs >>> 1;
        Es(fs, Fs);
        var Bs = 0;
        for (ls = 0; ls < Fs; ++ls) {
          var bs = 0 | fs[2 * ls + 1];
          if (bs < 0) {
            var cs = !1;
            if ((Vs = -bs) >= Ps ? (cs = !ks, Vs -= Ps) : (cs = !!ks, Vs -= 1), cs) Ts(zs, hs, Bs++, Vs);
            else {
              var Ks = ws[Vs],
                Rs = As * Vs,
                Ls = Ms[Rs + Cs + 1],
                gs = Ms[Rs + Cs + 1 + ss];
              ss: for (var Us = 0; Us < Bs; ++Us) {
                var ys = zs[Us],
                  Ws = As * ys;
                if (!(gs < ps[Ws + Cs + 1] || ps[Ws + Cs + 1 + ss] < Ls)) {
                  for (var is = Cs + 2; is < ss; ++is)
                    if (Ms[Rs + is + ss] < ps[Ws + is] || ps[Ws + is + ss] < Ms[Rs + is]) continue ss;
                  var rs, Zs = xs[ys];
                  if (void 0 !== (rs = ks ? ts(Ks, Zs) : ts(Zs, Ks))) return rs
                }
              }
            }
          } else Hs(zs, hs, Bs--, bs - ns)
        }
      },
      scanComplete: function(ss, Cs, ts, ks, os, Os, hs, ps, xs, Ds, qs) {
        for (var Hs = 0, Ts = 2 * ss, Ms = Cs, ws = Cs + ss, Xs = ks; Xs < os; ++Xs) {
          var As = Xs + Ps,
            Ss = Ts * Xs;
          fs[Hs++] = Os[Ss + Ms], fs[Hs++] = -As, fs[Hs++] = Os[Ss + ws], fs[Hs++] = As
        }
        for (Xs = ps; Xs < xs; ++Xs) {
          As = Xs + 1;
          var us = Ts * Xs;
          fs[Hs++] = Ds[us + Ms], fs[Hs++] = -As
        }
        var ns = Hs >>> 1;
        Es(fs, ns);
        var vs = 0;
        for (Xs = 0; Xs < ns; ++Xs) {
          var ls = 0 | fs[2 * Xs + 1];
          if (ls < 0) {
            if ((As = -ls) >= Ps) zs[vs++] = As - Ps;
            else {
              var Vs = qs[As -= 1],
                Gs = Ts * As,
                as = Ds[Gs + Cs + 1],
                Fs = Ds[Gs + Cs + 1 + ss];
              ss: for (var Bs = 0; Bs < vs; ++Bs) {
                var bs = zs[Bs],
                  cs = hs[bs];
                if (cs === Vs) break;
                var Ks = Ts * bs;
                if (!(Fs < Os[Ks + Cs + 1] || Os[Ks + Cs + 1 + ss] < as)) {
                  for (var Rs = Cs + 2; Rs < ss; ++Rs)
                    if (Ds[Gs + Rs + ss] < Os[Ks + Rs] || Os[Ks + Rs + ss] < Ds[Gs + Rs]) continue ss;
                  var Ls = ts(cs, Vs);
                  if (void 0 !== Ls) return Ls
                }
              }
            }
          } else {
            for (As = ls - Ps, Bs = vs - 1; Bs >= 0; --Bs)
              if (zs[Bs] === As) {
                for (Rs = Bs + 1; Rs < vs; ++Rs) zs[Rs - 1] = zs[Rs];
                break
              }-- vs
          }
        }
      }
    };
    var ks = ts(41379),
      os = ts(41386),
      Es = ts(41409),
      Ps = 1 << 28,
      Os = 1024,
      zs = ks.mallocInt32(Os),
      hs = ks.mallocInt32(Os),
      ps = ks.mallocInt32(Os),
      xs = ks.mallocInt32(Os),
      Ds = ks.mallocInt32(Os),
      qs = ks.mallocInt32(Os),
      fs = ks.mallocDouble(8192);

    function Hs(ss, Cs, ts, ks) {
      var os = Cs[ks],
        Es = ss[ts - 1];
      ss[os] = Es, Cs[Es] = os
    }

    function Ts(ss, Cs, ts, ks) {
      ss[ts] = ks, Cs[ks] = ts
    }
  },
  41393: ss => {
    function Cs(ss, ts, ks) {
      var os = 0 | ss[ks];
      if (os <= 0) return [];
      var Es, Ps = new Array(os);
      if (ks === ss.length - 1)
        for (Es = 0; Es < os; ++Es) Ps[Es] = ts;
      else
        for (Es = 0; Es < os; ++Es) Ps[Es] = Cs(ss, ts, ks + 1);
      return Ps
    }
    ss.exports = function(ss, ts) {
      switch ("undefined" === typeof ts && (ts = 0), typeof ss) {
        case "number":
          if (ss > 0) return function(ss, Cs) {
            var ts, ks;
            for (ts = new Array(ss), ks = 0; ks < ss; ++ks) ts[ks] = Cs;
            return ts
          }(0 | ss, ts);
          break;
        case "object":
          if ("number" === typeof ss.length) return Cs(ss, ts, 0)
      }
      return []
    }
  },
  41332: (ss, Cs, ts) => {
    ss.exports = function() {
      var ss = this;
      this.components = {}, this.comps = this.components;
      var Cs = this.components,
        ts = 1,
        os = {},
        Es = [],
        Ps = [],
        Os = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function zs(ss, ts) {
        var ks = Cs[ts],
          Es = os[ts],
          Ps = Es.hash[ss];
        Ps && (Es.remove(ss), ks.bJ && (ks.multi ? (Ps.forEach((Cs => {
          Cs && ks.bJ(ss, Cs)
        })), Ps.length = 0) : ks.bJ(ss, Ps)), Os.removals.push(Es), hs())
      }

      function hs() {
        Os.timeout || (Os.timeout = !0, setTimeout(ps, 1))
      }

      function ps() {
        Os.timeout = !1, xs()
      }

      function xs() {
        Os.multiComps.length && function(ss) {
          for (var Cs = 0; Cs < ss.length; Cs++) {
            var {
              entID: ts,
              data: ks
            } = ss[Cs], os = ks.hash[ts];
            if (os) {
              for (var Es = 0; Es < os.length; Es++) os[Es] || (os.splice(Es, 1), Es--);
              0 === os.length && (ks.remove(ts), Os.removals.push(ks))
            }
          }
          ss.length = 0
        }(Os.multiComps), Os.removals.length && function(ss) {
          for (var Cs = 0; Cs < ss.length; Cs++) {
            ss[Cs].flush()
          }
          ss.length = 0
        }(Os.removals)
      }
      this.IH = os, this._systems = Es, this._renderSystems = Ps, this.Qss = function(Cs) {
        var ks = ts++;
        return Array.isArray(Cs) && Cs.forEach((Cs => ss.Tm(ks, Cs))), ks
      }, this.deleteEntity = function(Cs) {
        return Object.keys(os).forEach((ss => {
          os[ss].hash[Cs] && zs(Cs, ss)
        })), ss
      }, this.cEs = function(ss) {
        if (!ss) throw new Error("Missing component definition");
        var ts = ss.name;
        if (!ts) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof ts) throw new Error("Component name must be a string.");
        if ("" === ts) throw new Error("Component name must be a non-empty string.");
        if (os[ts]) throw new Error(`Component ${ts} already exists.`);
        var Os = {};
        return Os.name = ts, Os.multi = !!ss.multi, Os.order = isNaN(ss.order) ? 99 : ss.order, Os.stateConstructor = ss.stateConstructor || null, Os.state = ss.state || {}, Os.YF = ss.YF || null, Os.bJ = ss.bJ || null, Os.system = ss.system || null, Os.zB = ss.zB || null, Cs[ts] = Os, os[ts] = new ks, os[ts]._pendingMultiCleanup = !1, os[ts]._multiCleanupIDs = Os.multi ? [] : null, Os.system && (Es.push(ts), Es.sort(((ss, ts) => Cs[ss].order - Cs[ts].order))), Os.zB && (Ps.push(ts), Ps.sort(((ss, ts) => Cs[ss].order - Cs[ts].order))), ts
      }, this.overwriteComponent = function(ss, ts) {
        var ks = Cs[ss];
        if (!ks) throw new Error(`Unknown component: ${ss}`);
        if (!ts) throw new Error("Missing component definition");
        if (ks.name !== ts.name) throw new Error("Overwriting component must use the same name property.");
        var Os = {};
        Os.name = ss, Os.multi = !!ts.multi, Os.order = isNaN(ts.order) ? 99 : ts.order, Os.state = ts.state || {}, Os.YF = ts.YF || null, Os.bJ = ts.bJ || null, Os.system = ts.system || null, Os.zB = ts.zB || null, Cs[ss] = Os, os[ss]._pendingMultiCleanup = !1, os[ss]._multiCleanupIDs = Os.multi ? [] : null;
        var zs = Es.indexOf(ss);
        Os.system && zs < 0 && Es.push(ss), !Os.system && zs >= 0 && Es.splice(zs, 1), Es.sort(((ss, ts) => Cs[ss].order - Cs[ts].order));
        var hs = Ps.indexOf(ss);
        Os.zB && hs < 0 && Ps.push(ss), !Os.zB && hs >= 0 && Ps.splice(hs, 1), Ps.sort(((ss, ts) => Cs[ss].order - Cs[ts].order));
        var ps = Os.state;
        return this.iN(ss).forEach((ss => {
          for (var Cs in ps) Cs in ss || (ss[Cs] = ps[Cs]);
          Os.YF && Os.YF(ss.mN, ss)
        })), ss
      }, this.deleteComponent = function(ts) {
        var ks = os[ts];
        if (!ks) throw new Error(`Unknown component: ${ts}`);
        ks.flush(), ks.list.forEach((ss => {
          ss && zs(ss.mN || ss[0].mN, ts)
        }));
        var Os = Es.indexOf(ts),
          hs = Ps.indexOf(ts);
        return Os > -1 && Es.splice(Os, 1), hs > -1 && Ps.splice(hs, 1), os[ts].dispose(), delete os[ts], delete Cs[ts], ss
      }, this.Tm = function(ss, ts, ks) {
        var Es, Ps = Cs[ts],
          Os = os[ts];
        if (!Os) throw new Error(`Unknown component: ${ts}.`);
        if (Os.hash[ss] && !Ps.multi) throw new Error(`Entity ${ss} already has component: ${ts}.`);
        if (Ps.stateConstructor) {
          if (!(Es = new Ps.stateConstructor).hasOwnProperty("mN")) throw new Error(`Component ${Ps.name} stateConstructor type does not have property __id`);
          Object.assign(Es, Ps.state, ks)
        } else Es = {
          mN: ss,
          ...Ps.state,
          ...ks
        };
        if (Es.mN = ss, Ps.multi) {
          var zs = Os.hash[ss];
          zs || (zs = [], Os.add(ss, zs)), zs.push(Es)
        } else Os.add(ss, Es);
        return Ps.YF && Ps.YF(ss, Es), this
      }, this.Vos = function(ss, Cs) {
        var ts = os[Cs];
        if (!ts) throw new Error(`Unknown component: ${Cs}.`);
        return !!ts.hash[ss]
      }, this.Rm = function(Cs, ts) {
        if (!os[ts]) throw new Error(`Unknown component: ${ts}.`);
        return zs(Cs, ts), ss
      }, this.getState = function(ss, Cs) {
        var ts = os[Cs];
        if (!ts) throw new Error(`Unknown component: ${Cs}.`);
        return ts.hash[ss]
      }, this.iN = function(ss) {
        var Cs = os[ss];
        if (!Cs) throw new Error(`Unknown component: ${ss}.`);
        return xs(), Cs.list
      }, this.DEs = function(ss) {
        if (!os[ss]) throw new Error(`Unknown component: ${ss}.`);
        var Cs = os[ss].hash;
        return ss => Cs[ss]
      }, this.wEs = function(ss) {
        if (!os[ss]) throw new Error(`Unknown component: ${ss}.`);
        var Cs = os[ss].hash;
        return ss => !!Cs[ss]
      }, this.kD = function(ts) {
        xs();
        for (var ks = 0; ks < Es.length; ks++) {
          var Ps = Es[ks],
            Os = Cs[Ps],
            zs = os[Ps];
          Os.system(ts, zs.list), xs()
        }
        return ss
      }, this.render = function(ts) {
        xs();
        for (var ks = 0; ks < Ps.length; ks++) {
          var Es = Ps[ks],
            Os = Cs[Es],
            zs = os[Es];
          Os.zB(ts, zs.list), xs()
        }
        return ss
      }, this.removeMultiComponent = function(ts, ks, Es) {
        var Ps = Cs[ks],
          zs = os[ks];
        if (!zs) throw new Error(`Unknown component: ${ks}.`);
        if (!Ps.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(ss, Cs, ts, ks) {
          var os = ts.hash[ss];
          if (os) {
            var Es = os[ks];
            Es && (os[ks] = null, Cs.bJ && Cs.bJ(ss, Es), Os.multiComps.push({
              entID: ss,
              data: ts
            }), hs())
          }
        }(ts, Ps, zs, Es), ss
      }
    };
    var ks = ts(41334)
  },
  41334: ss => {
    function Cs(ss, Cs) {
      var ts = ss._map[Cs];
      if (delete ss.hash[Cs], delete ss._map[Cs], ts === ss.list.length - 1) ss.list.pop(), ss._idList.pop();
      else {
        var ks = ss.list.pop();
        ss.list[ts] = ks;
        var os = ss._idList.pop();
        ss._idList[ts] = os, ss._map[os] = ts
      }
    }
    ss.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(ss, Cs) {
        if ("number" === typeof this._map[ss]) {
          var ts = this._map[ss];
          this.hash[ss] = Cs, this.list[ts] = Cs, this._idList[ts] = ss
        } else this._map[ss] = this.list.length, this.hash[ss] = Cs, this.list.push(Cs), this._idList.push(ss)
      }
      remove(ss) {
        var Cs = this._map[ss];
        this.hash[ss] = null, this.list[Cs] = null, this._pendingRemovals.push(ss)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var ss = 0; ss < this._pendingRemovals.length; ss++) {
          var ts = this._pendingRemovals[ss];
          null === this.hash[ts] && Cs(this, ts)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  41132: (ss, Cs, ts) => {
    ss = ts.nmd(ss);
    var ks = "__lodash_hash_undefined__",
      os = 9007199254740991,
      Es = "[object Arguments]",
      Ps = "[object Boolean]",
      Os = "[object Date]",
      zs = "[object Function]",
      hs = "[object GeneratorFunction]",
      ps = "[object Map]",
      xs = "[object Number]",
      Ds = "[object Object]",
      qs = "[object Promise]",
      fs = "[object RegExp]",
      Hs = "[object Set]",
      Ts = "[object String]",
      Ms = "[object Symbol]",
      ws = "[object WeakMap]",
      Xs = "[object ArrayBuffer]",
      As = "[object DataView]",
      Ss = "[object Float32Array]",
      us = "[object Float64Array]",
      ns = "[object Int8Array]",
      vs = "[object Int16Array]",
      ls = "[object Int32Array]",
      Vs = "[object Uint8Array]",
      Gs = "[object Uint8ClampedArray]",
      as = "[object Uint16Array]",
      Fs = "[object Uint32Array]",
      Bs = /\w*$/,
      bs = /^\[object .+?Constructor\]$/,
      cs = /^(?:0|[1-9]\d*)$/,
      Ks = {};
    Ks[Es] = Ks["[object Array]"] = Ks[Xs] = Ks[As] = Ks[Ps] = Ks[Os] = Ks[Ss] = Ks[us] = Ks[ns] = Ks[vs] = Ks[ls] = Ks[ps] = Ks[xs] = Ks[Ds] = Ks[fs] = Ks[Hs] = Ks[Ts] = Ks[Ms] = Ks[Vs] = Ks[Gs] = Ks[as] = Ks[Fs] = !0, Ks["[object Error]"] = Ks[zs] = Ks[ws] = !1;
    var Rs = "object" == typeof ts.g && ts.g && ts.g.Object === Object && ts.g,
      Ls = "object" == typeof self && self && self.Object === Object && self,
      gs = Rs || Ls || Function("return this")(),
      Us = Cs && !Cs.nodeType && Cs,
      ys = Us && ss && !ss.nodeType && ss,
      Ws = ys && ys.exports === Us;

    function is(ss, Cs) {
      return ss.set(Cs[0], Cs[1]), ss
    }

    function rs(ss, Cs) {
      return ss.add(Cs), ss
    }

    function Zs(ss, Cs, ts, ks) {
      var os = -1,
        Es = ss ? ss.length : 0;
      for (ks && Es && (ts = ss[++os]); ++os < Es;) ts = Cs(ts, ss[os], os, ss);
      return ts
    }

    function Qs(ss) {
      var Cs = !1;
      if (null != ss && "function" != typeof ss.toString) try {
        Cs = !!(ss + "")
      } catch (ts) {}
      return Cs
    }

    function Is(ss) {
      var Cs = -1,
        ts = Array(ss.size);
      return ss.forEach((function(ss, ks) {
        ts[++Cs] = [ks, ss]
      })), ts
    }

    function Ys(ss, Cs) {
      return function(ts) {
        return ss(Cs(ts))
      }
    }

    function ds(ss) {
      var Cs = -1,
        ts = Array(ss.size);
      return ss.forEach((function(ss) {
        ts[++Cs] = ss
      })), ts
    }
    var es = Array.prototype,
      Ns = Function.prototype,
      ms = Object.prototype,
      sC = gs["__core-js_shared__"],
      CC = function() {
        var ss = /[^.]+$/.exec(sC && sC.keys && sC.keys.IE_PROTO || "");
        return ss ? "Symbol(src)_1." + ss : ""
      }(),
      tC = Ns.toString,
      kC = ms.hasOwnProperty,
      oC = ms.toString,
      EC = RegExp("^" + tC.call(kC).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      PC = Ws ? gs.lx : void 0,
      OC = gs.Symbol,
      zC = gs.Uint8Array,
      hC = Ys(Object.getPrototypeOf, Object),
      pC = Object.create,
      xC = ms.propertyIsEnumerable,
      DC = es.splice,
      qC = Object.getOwnPropertySymbols,
      fC = PC ? PC.isBuffer : void 0,
      HC = Ys(Object.keys, Object),
      TC = rC(gs, "DataView"),
      MC = rC(gs, "Map"),
      wC = rC(gs, "Promise"),
      XC = rC(gs, "Set"),
      AC = rC(gs, "WeakMap"),
      SC = rC(Object, "create"),
      uC = YC(TC),
      nC = YC(MC),
      vC = YC(wC),
      lC = YC(XC),
      VC = YC(AC),
      GC = OC ? OC.prototype : void 0,
      aC = GC ? GC.valueOf : void 0;

    function FC(ss) {
      var Cs = -1,
        ts = ss ? ss.length : 0;
      for (this.clear(); ++Cs < ts;) {
        var ks = ss[Cs];
        this.set(ks[0], ks[1])
      }
    }

    function BC(ss) {
      var Cs = -1,
        ts = ss ? ss.length : 0;
      for (this.clear(); ++Cs < ts;) {
        var ks = ss[Cs];
        this.set(ks[0], ks[1])
      }
    }

    function bC(ss) {
      var Cs = -1,
        ts = ss ? ss.length : 0;
      for (this.clear(); ++Cs < ts;) {
        var ks = ss[Cs];
        this.set(ks[0], ks[1])
      }
    }

    function cC(ss) {
      this.__data__ = new BC(ss)
    }

    function KC(ss, Cs) {
      var ts = eC(ss) || function(ss) {
          return function(ss) {
            return function(ss) {
              return !!ss && "object" == typeof ss
            }(ss) && NC(ss)
          }(ss) && kC.call(ss, "callee") && (!xC.call(ss, "callee") || oC.call(ss) == Es)
        }(ss) ? function(ss, Cs) {
          for (var ts = -1, ks = Array(ss); ++ts < ss;) ks[ts] = Cs(ts);
          return ks
        }(ss.length, String) : [],
        ks = ts.length,
        os = !!ks;
      for (var Ps in ss) !Cs && !kC.call(ss, Ps) || os && ("length" == Ps || JC(Ps, ks)) || ts.push(Ps);
      return ts
    }

    function RC(ss, Cs, ts) {
      var ks = ss[Cs];
      kC.call(ss, Cs) && dC(ks, ts) && (void 0 !== ts || Cs in ss) || (ss[Cs] = ts)
    }

    function LC(ss, Cs) {
      for (var ts = ss.length; ts--;)
        if (dC(ss[ts][0], Cs)) return ts;
      return -1
    }

    function gC(ss, Cs, ts, ks, os, qs, ws) {
      var bs;
      if (ks && (bs = qs ? ks(ss, os, qs, ws) : ks(ss)), void 0 !== bs) return bs;
      if (!st(ss)) return ss;
      var cs = eC(ss);
      if (cs) {
        if (bs = function(ss) {
            var Cs = ss.length,
              ts = ss.constructor(Cs);
            Cs && "string" == typeof ss[0] && kC.call(ss, "index") && (ts.index = ss.index, ts.input = ss.input);
            return ts
          }(ss), !Cs) return function(ss, Cs) {
          var ts = -1,
            ks = ss.length;
          Cs || (Cs = Array(ks));
          for (; ++ts < ks;) Cs[ts] = ss[ts];
          return Cs
        }(ss, bs)
      } else {
        var Rs = QC(ss),
          Ls = Rs == zs || Rs == hs;
        if (mC(ss)) return function(ss, Cs) {
          if (Cs) return ss.slice();
          var ts = new ss.constructor(ss.length);
          return ss.copy(ts), ts
        }(ss, Cs);
        if (Rs == Ds || Rs == Es || Ls && !qs) {
          if (Qs(ss)) return qs ? ss : {};
          if (bs = function(ss) {
              return "function" != typeof ss.constructor || IC(ss) ? {} : (Cs = hC(ss), st(Cs) ? pC(Cs) : {});
              var Cs
            }(Ls ? {} : ss), !Cs) return function(ss, Cs) {
            return WC(ss, ZC(ss), Cs)
          }(ss, function(ss, Cs) {
            return ss && WC(Cs, Ct(Cs), ss)
          }(bs, ss))
        } else {
          if (!Ks[Rs]) return qs ? ss : {};
          bs = function(ss, Cs, ts, ks) {
            var os = ss.constructor;
            switch (Cs) {
              case Xs:
                return yC(ss);
              case Ps:
              case Os:
                return new os(+ss);
              case As:
                return function(ss, Cs) {
                  var ts = Cs ? yC(ss.buffer) : ss.buffer;
                  return new ss.constructor(ts, ss.byteOffset, ss.byteLength)
                }(ss, ks);
              case Ss:
              case us:
              case ns:
              case vs:
              case ls:
              case Vs:
              case Gs:
              case as:
              case Fs:
                return function(ss, Cs) {
                  var ts = Cs ? yC(ss.buffer) : ss.buffer;
                  return new ss.constructor(ts, ss.byteOffset, ss.length)
                }(ss, ks);
              case ps:
                return function(ss, Cs, ts) {
                  var ks = Cs ? ts(Is(ss), !0) : Is(ss);
                  return Zs(ks, is, new ss.constructor)
                }(ss, ks, ts);
              case xs:
              case Ts:
                return new os(ss);
              case fs:
                return function(ss) {
                  var Cs = new ss.constructor(ss.source, Bs.exec(ss));
                  return Cs.lastIndex = ss.lastIndex, Cs
                }(ss);
              case Hs:
                return function(ss, Cs, ts) {
                  var ks = Cs ? ts(ds(ss), !0) : ds(ss);
                  return Zs(ks, rs, new ss.constructor)
                }(ss, ks, ts);
              case Ms:
                return Es = ss, aC ? Object(aC.call(Es)) : {}
            }
            var Es
          }(ss, Rs, gC, Cs)
        }
      }
      ws || (ws = new cC);
      var gs = ws.get(ss);
      if (gs) return gs;
      if (ws.set(ss, bs), !cs) var Us = ts ? function(ss) {
        return function(ss, Cs, ts) {
          var ks = Cs(ss);
          return eC(ss) ? ks : function(ss, Cs) {
            for (var ts = -1, ks = Cs.length, os = ss.length; ++ts < ks;) ss[os + ts] = Cs[ts];
            return ss
          }(ks, ts(ss))
        }(ss, Ct, ZC)
      }(ss) : Ct(ss);
      return function(ss, Cs) {
        for (var ts = -1, ks = ss ? ss.length : 0; ++ts < ks && !1 !== Cs(ss[ts], ts, ss););
      }(Us || ss, (function(os, Es) {
        Us && (os = ss[Es = os]), RC(bs, Es, gC(os, Cs, ts, ks, Es, ss, ws))
      })), bs
    }

    function UC(ss) {
      return !(!st(ss) || (Cs = ss, CC && CC in Cs)) && (jC(ss) || Qs(ss) ? EC : bs).test(YC(ss));
      var Cs
    }

    function yC(ss) {
      var Cs = new ss.constructor(ss.byteLength);
      return new zC(Cs).set(new zC(ss)), Cs
    }

    function WC(ss, Cs, ts, ks) {
      ts || (ts = {});
      for (var os = -1, Es = Cs.length; ++os < Es;) {
        var Ps = Cs[os],
          Os = ks ? ks(ts[Ps], ss[Ps], Ps, ts, ss) : void 0;
        RC(ts, Ps, void 0 === Os ? ss[Ps] : Os)
      }
      return ts
    }

    function iC(ss, Cs) {
      var ts = ss.__data__;
      return function(ss) {
        var Cs = typeof ss;
        return "string" == Cs || "number" == Cs || "symbol" == Cs || "boolean" == Cs ? "__proto__" !== ss : null === ss
      }(Cs) ? ts["string" == typeof Cs ? "string" : "hash"] : ts.map
    }

    function rC(ss, Cs) {
      var ts = function(ss, Cs) {
        return null == ss ? void 0 : ss[Cs]
      }(ss, Cs);
      return UC(ts) ? ts : void 0
    }
    FC.prototype.clear = function() {
      this.__data__ = SC ? SC(null) : {}
    }, FC.prototype.delete = function(ss) {
      return this.has(ss) && delete this.__data__[ss]
    }, FC.prototype.get = function(ss) {
      var Cs = this.__data__;
      if (SC) {
        var ts = Cs[ss];
        return ts === ks ? void 0 : ts
      }
      return kC.call(Cs, ss) ? Cs[ss] : void 0
    }, FC.prototype.has = function(ss) {
      var Cs = this.__data__;
      return SC ? void 0 !== Cs[ss] : kC.call(Cs, ss)
    }, FC.prototype.set = function(ss, Cs) {
      return this.__data__[ss] = SC && void 0 === Cs ? ks : Cs, this
    }, BC.prototype.clear = function() {
      this.__data__ = []
    }, BC.prototype.delete = function(ss) {
      var Cs = this.__data__,
        ts = LC(Cs, ss);
      return !(ts < 0) && (ts == Cs.length - 1 ? Cs.pop() : DC.call(Cs, ts, 1), !0)
    }, BC.prototype.get = function(ss) {
      var Cs = this.__data__,
        ts = LC(Cs, ss);
      return ts < 0 ? void 0 : Cs[ts][1]
    }, BC.prototype.has = function(ss) {
      return LC(this.__data__, ss) > -1
    }, BC.prototype.set = function(ss, Cs) {
      var ts = this.__data__,
        ks = LC(ts, ss);
      return ks < 0 ? ts.push([ss, Cs]) : ts[ks][1] = Cs, this
    }, bC.prototype.clear = function() {
      this.__data__ = {
        hash: new FC,
        map: new(MC || BC),
        string: new FC
      }
    }, bC.prototype.delete = function(ss) {
      return iC(this, ss).delete(ss)
    }, bC.prototype.get = function(ss) {
      return iC(this, ss).get(ss)
    }, bC.prototype.has = function(ss) {
      return iC(this, ss).has(ss)
    }, bC.prototype.set = function(ss, Cs) {
      return iC(this, ss).set(ss, Cs), this
    }, cC.prototype.clear = function() {
      this.__data__ = new BC
    }, cC.prototype.delete = function(ss) {
      return this.__data__.delete(ss)
    }, cC.prototype.get = function(ss) {
      return this.__data__.get(ss)
    }, cC.prototype.has = function(ss) {
      return this.__data__.has(ss)
    }, cC.prototype.set = function(ss, Cs) {
      var ts = this.__data__;
      if (ts instanceof BC) {
        var ks = ts.__data__;
        if (!MC || ks.length < 199) return ks.push([ss, Cs]), this;
        ts = this.__data__ = new bC(ks)
      }
      return ts.set(ss, Cs), this
    };
    var ZC = qC ? Ys(qC, Object) : function() {
        return []
      },
      QC = function(ss) {
        return oC.call(ss)
      };

    function JC(ss, Cs) {
      return !!(Cs = null == Cs ? os : Cs) && ("number" == typeof ss || cs.test(ss)) && ss > -1 && ss % 1 == 0 && ss < Cs
    }

    function IC(ss) {
      var Cs = ss && ss.constructor;
      return ss === ("function" == typeof Cs && Cs.prototype || ms)
    }

    function YC(ss) {
      if (null != ss) {
        try {
          return tC.call(ss)
        } catch (Cs) {}
        try {
          return ss + ""
        } catch (Cs) {}
      }
      return ""
    }

    function dC(ss, Cs) {
      return ss === Cs || ss !== ss && Cs !== Cs
    }(TC && QC(new TC(new ArrayBuffer(1))) != As || MC && QC(new MC) != ps || wC && QC(wC.resolve()) != qs || XC && QC(new XC) != Hs || AC && QC(new AC) != ws) && (QC = function(ss) {
      var Cs = oC.call(ss),
        ts = Cs == Ds ? ss.constructor : void 0,
        ks = ts ? YC(ts) : void 0;
      if (ks) switch (ks) {
        case uC:
          return As;
        case nC:
          return ps;
        case vC:
          return qs;
        case lC:
          return Hs;
        case VC:
          return ws
      }
      return Cs
    });
    var eC = Array.isArray;

    function NC(ss) {
      return null != ss && function(ss) {
        return "number" == typeof ss && ss > -1 && ss % 1 == 0 && ss <= os
      }(ss.length) && !jC(ss)
    }
    var mC = fC || function() {
      return !1
    };

    function jC(ss) {
      var Cs = st(ss) ? oC.call(ss) : "";
      return Cs == zs || Cs == hs
    }

    function st(ss) {
      var Cs = typeof ss;
      return !!ss && ("object" == Cs || "function" == Cs)
    }

    function Ct(ss) {
      return NC(ss) ? KC(ss) : function(ss) {
        if (!IC(ss)) return HC(ss);
        var Cs = [];
        for (var ts in Object(ss)) kC.call(ss, ts) && "constructor" != ts && Cs.push(ts);
        return Cs
      }(ss)
    }
    ss.exports = function(ss) {
      return gC(ss, !0, !0)
    }
  },
  41552: ss => {
    function Cs(ss, Cs, ts) {
      for (var ks = ss.length, os = -1 / 0, Es = 1 / 0, Ps = 0; Ps < ks; Ps++) {
        var Os = (ts[0][Ps] - ss[Ps]) / Cs[Ps],
          zs = (ts[1][Ps] - ss[Ps]) / Cs[Ps];
        if (Os > zs) {
          var hs = Os;
          Os = zs, zs = hs
        }
        if (zs < os || Os > Es) return 1 / 0;
        Os > os && (os = Os), zs < Es && (Es = zs)
      }
      return os > Es ? 1 / 0 : os
    }
    ss.exports = function(ss, ts, ks, os) {
      var Es = Cs(ts, ks, os);
      if (Es === 1 / 0) ss = null;
      else {
        ss = ss || [];
        for (var Ps = 0; Ps < ts.length; Ps++) ss[Ps] = ts[Ps] + ks[Ps] * Es
      }
      return ss
    }, ss.exports.distance = Cs
  },
  40815: (ss, Cs, ts) => {
    var ks = ts(40820);

    function os(ss) {
      for (var Cs, ts, os = 0, Es = ss.length, Ps = 0; Ps < ss.length;) {
        for (Cs = ss[Ps], ts = 0; Ps < Es && ss[Ps] === Cs;) ++Ps, ++ts;
        os += ks.log2(ts) / 7 | 0, os += ks.log2(Cs >>> 0) / 7 | 0, os += 2
      }
      return os
    }
    Cs.size = os, Cs.encode = function(ss, Cs) {
      Cs || (Cs = new Uint8Array(os(ss)));
      for (var ts, ks, Es = 0, Ps = Cs.length, Os = 0; Os < ss.length;) {
        for (ts = ss[Os], ks = 0; Os < ss.length && ss[Os] === ts;) ++Os, ++ks;
        for (; Es < Ps && ks >= 128;) Cs[Es++] = 128 + (127 & ks), ks >>>= 7;
        if (Es >= Ps) throw new Error("RLE buffer overflow");
        for (Cs[Es++] = ks, ts >>>= 0; Es < Ps && ts >= 128;) Cs[Es++] = 128 + (127 & ts), ts >>>= 7;
        if (Es >= Ps) throw new Error("RLE buffer overflow");
        Cs[Es++] = ts
      }
      return Cs
    }, Cs.decode = function(ss, Cs) {
      for (var ts, ks, os, Es, Ps = Cs.length, Os = ss.length, zs = 0, hs = 0; hs < Os;) {
        for (ts = 0, ks = 0; hs < Os && ss[hs] >= 128;) ts += (127 & ss[hs++]) << ks, ks += 7;
        if (ts += ss[hs++] << ks, hs >= Os) throw new Error("RLE buffer underrun");
        if (zs + ts > Ps) throw new Error("Chunk buffer overflow");
        for (os = 0, ks = 0; hs < Os && ss[hs] >= 128;) os += (127 & ss[hs++]) << ks, ks += 7;
        if (hs >= Os) throw new Error("RLE buffer underrun");
        for (os += ss[hs++] << ks, Es = 0; Es < ts; ++Es) Cs[zs++] = os
      }
      return Cs
    }
  },
  40820: (ss, Cs) => {
    function ts(ss) {
      var Cs = 32;
      return (ss &= -ss) && Cs--, 65535 & ss && (Cs -= 16), 16711935 & ss && (Cs -= 8), 252645135 & ss && (Cs -= 4), 858993459 & ss && (Cs -= 2), 1431655765 & ss && (Cs -= 1), Cs
    }
    Cs.INT_BITS = 32, Cs.INT_MAX = 2147483647, Cs.INT_MIN = -1 << 31, Cs.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, Cs.abs = function(ss) {
      var Cs = ss >> 31;
      return (ss ^ Cs) - Cs
    }, Cs.min = function(ss, Cs) {
      return Cs ^ (ss ^ Cs) & -(ss < Cs)
    }, Cs.max = function(ss, Cs) {
      return ss ^ (ss ^ Cs) & -(ss < Cs)
    }, Cs.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, Cs.log2 = function(ss) {
      var Cs, ts;
      return Cs = (ss > 65535) << 4, Cs |= ts = ((ss >>>= Cs) > 255) << 3, Cs |= ts = ((ss >>>= ts) > 15) << 2, (Cs |= ts = ((ss >>>= ts) > 3) << 1) | (ss >>>= ts) >> 1
    }, Cs.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, Cs.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, Cs.countTrailingZeros = ts, Cs.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, Cs.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, Cs.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var ks = new Array(256);
    ! function(ss) {
      for (var Cs = 0; Cs < 256; ++Cs) {
        var ts = Cs,
          ks = Cs,
          os = 7;
        for (ts >>>= 1; ts; ts >>>= 1) ks <<= 1, ks |= 1 & ts, --os;
        ss[Cs] = ks << os & 255
      }
    }(ks), Cs.reverse = function(ss) {
      return ks[255 & ss] << 24 | ks[ss >>> 8 & 255] << 16 | ks[ss >>> 16 & 255] << 8 | ks[ss >>> 24 & 255]
    }, Cs.interleave2 = function(ss, Cs) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (Cs = 1431655765 & ((Cs = 858993459 & ((Cs = 252645135 & ((Cs = 16711935 & ((Cs &= 65535) | Cs << 8)) | Cs << 4)) | Cs << 2)) | Cs << 1)) << 1
    }, Cs.deinterleave2 = function(ss, Cs) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> Cs & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, Cs.interleave3 = function(ss, Cs, ts) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (Cs = 1227133513 & ((Cs = 3272356035 & ((Cs = 251719695 & ((Cs = 4278190335 & ((Cs &= 1023) | Cs << 16)) | Cs << 8)) | Cs << 4)) | Cs << 2)) << 1) | (ts = 1227133513 & ((ts = 3272356035 & ((ts = 251719695 & ((ts = 4278190335 & ((ts &= 1023) | ts << 16)) | ts << 8)) | ts << 4)) | ts << 2)) << 2
    }, Cs.deinterleave3 = function(ss, Cs) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> Cs & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, Cs.nextCombination = function(ss) {
      var Cs = ss | ss - 1;
      return Cs + 1 | (~Cs & -~Cs) - 1 >>> ts(ss) + 1
    }
  },
  40275: (ss, Cs, ts) => {
    ts.d(Cs, {
      Color3: () => ks.c,
      d: () => ks.f
    });
    var ks = ts(40282);
    (0, ks.g)()
  },
  40833: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os
    });
    var ks = ts(40841);
    class os {
      static GetPlanes(ss) {
        const Cs = [];
        for (let ts = 0; ts < 6; ts++) Cs.push(new ks.c(0, 0, 0, 0));
        return os.GetPlanesToRef(ss, Cs), Cs
      }
      static GetNearPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[2], Cs.normal.y = ts[7] + ts[6], Cs.normal.z = ts[11] + ts[10], Cs.d = ts[15] + ts[14], Cs.normalize()
      }
      static GetFarPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[2], Cs.normal.y = ts[7] - ts[6], Cs.normal.z = ts[11] - ts[10], Cs.d = ts[15] - ts[14], Cs.normalize()
      }
      static GetLeftPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[0], Cs.normal.y = ts[7] + ts[4], Cs.normal.z = ts[11] + ts[8], Cs.d = ts[15] + ts[12], Cs.normalize()
      }
      static GetRightPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[0], Cs.normal.y = ts[7] - ts[4], Cs.normal.z = ts[11] - ts[8], Cs.d = ts[15] - ts[12], Cs.normalize()
      }
      static GetTopPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[1], Cs.normal.y = ts[7] - ts[5], Cs.normal.z = ts[11] - ts[9], Cs.d = ts[15] - ts[13], Cs.normalize()
      }
      static GetBottomPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[1], Cs.normal.y = ts[7] + ts[5], Cs.normal.z = ts[11] + ts[9], Cs.d = ts[15] + ts[13], Cs.normalize()
      }
      static GetPlanesToRef(ss, Cs) {
        os.GetNearPlaneToRef(ss, Cs[0]), os.GetFarPlaneToRef(ss, Cs[1]), os.GetLeftPlaneToRef(ss, Cs[2]), os.GetRightPlaneToRef(ss, Cs[3]), os.GetTopPlaneToRef(ss, Cs[4]), os.GetBottomPlaneToRef(ss, Cs[5])
      }
      static IsPointInFrustum(ss, Cs) {
        for (let ts = 0; ts < 6; ts++)
          if (Cs[ts].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  40841: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(40170);
    class os {
      constructor(ss, Cs, ts, os) {
        this.normal = new ks.r(ss, Cs, ts), this.d = os
      }
      xOs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new os(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Cs = 0;
        return 0 !== ss && (Cs = 1 / ss), this.normal.x *= Cs, this.normal.y *= Cs, this.normal.z *= Cs, this.d *= Cs, this
      }
      transform(ss) {
        const Cs = os._TmpMatrix;
        ss.invertToRef(Cs);
        const ts = Cs.m,
          ks = this.normal.x,
          Es = this.normal.y,
          Ps = this.normal.z,
          Os = this.d,
          zs = ks * ts[0] + Es * ts[1] + Ps * ts[2] + Os * ts[3],
          hs = ks * ts[4] + Es * ts[5] + Ps * ts[6] + Os * ts[7],
          ps = ks * ts[8] + Es * ts[9] + Ps * ts[10] + Os * ts[11],
          xs = ks * ts[12] + Es * ts[13] + Ps * ts[14] + Os * ts[15];
        return new os(zs, hs, ps, xs)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, Cs, ts) {
        const ks = Cs.x - ss.x,
          os = Cs.y - ss.y,
          Es = Cs.z - ss.z,
          Ps = ts.x - ss.x,
          Os = ts.y - ss.y,
          zs = ts.z - ss.z,
          hs = os * zs - Es * Os,
          ps = Es * Ps - ks * zs,
          xs = ks * Os - os * Ps,
          Ds = Math.sqrt(hs * hs + ps * ps + xs * xs);
        let qs;
        return qs = 0 !== Ds ? 1 / Ds : 0, this.normal.x = hs * qs, this.normal.y = ps * qs, this.normal.z = xs * qs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, Cs) {
        return ks.r.Dot(this.normal, ss) <= Cs
      }
      signedDistanceTo(ss) {
        return ks.r.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new os(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, Cs, ts) {
        const ks = new os(0, 0, 0, 0);
        return ks.copyFromPoints(ss, Cs, ts), ks
      }
      static FromPositionAndNormal(ss, Cs) {
        const ts = new os(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, Cs, ts)
      }
      static FromPositionAndNormalToRef(ss, Cs, ts) {
        return ts.normal.UW(Cs), ts.normal.normalize(), ts.d = -ss.dot(ts.normal), ts
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, Cs, ts) {
        const os = -(Cs.x * ss.x + Cs.y * ss.y + Cs.z * ss.z);
        return ks.r.Dot(ts, Cs) + os
      }
    }
    os._TmpMatrix = ks.b.Identity()
  },
  40163: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      Matrix: () => ks.b,
      Quaternion: () => ks.d,
      RegisterMathVector: () => ks.g,
      TmpVectors: () => ks.j,
      Vector2: () => ks.n,
      pH: () => ks.r,
      Vector4: () => ks.u
    });
    var ks = ts(40170);
    (0, ks.g)()
  },
  41185: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks
    });
    class ks {
      constructor(ss, Cs, ts, ks) {
        this.x = ss, this.y = Cs, this.width = ts, this.height = ks
      }
      toGlobal(ss, Cs) {
        return new ks(this.x * ss, this.y * Cs, this.width * ss, this.height * Cs)
      }
      toGlobalToRef(ss, Cs, ts) {
        return ts.x = this.x * ss, ts.y = this.y * Cs, ts.width = this.width * ss, ts.height = this.height * Cs, this
      }
      clone() {
        return new ks(this.x, this.y, this.width, this.height)
      }
    }
  },
  40984: (ss, Cs, ts) => {
    function ks() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Cs = 16 * Math.random() | 0;
        return ("x" === ss ? Cs : 3 & Cs | 8).toString(16)
      }))
    }
    ts.d(Cs, {
      d: () => ks
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);