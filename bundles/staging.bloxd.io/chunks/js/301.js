/*! For license information please see usu52f.301.df2239c5.chunk.js.LICENSE.txt */
export const id = 301;
export const ids = [301, 307];
export const modules = {
  42256: ss => {
    ss.exports = function(ss) {
      return null != ss && null != ss.constructor && "function" === typeof ss.constructor.isBuffer && ss.constructor.isBuffer(ss)
    }
  },
  42245: (ss, ws, Gs) => {
    var us = Gs(42250),
      ns = Gs(42254),
      cs = Gs(42256);
    Gs.g.__TYPEDARRAY_POOL || (Gs.g.__TYPEDARRAY_POOL = {
      UINT8: ns([32, 0]),
      UINT16: ns([32, 0]),
      UINT32: ns([32, 0]),
      INT8: ns([32, 0]),
      INT16: ns([32, 0]),
      INT32: ns([32, 0]),
      FLOAT: ns([32, 0]),
      DOUBLE: ns([32, 0]),
      DATA: ns([32, 0]),
      UINT8C: ns([32, 0]),
      BUFFER: ns([32, 0])
    });
    var Es = "undefined" !== typeof Uint8ClampedArray,
      Ks = Gs.g.__TYPEDARRAY_POOL;
    Ks.UINT8C || (Ks.UINT8C = ns([32, 0])), Ks.BUFFER || (Ks.BUFFER = ns([32, 0]));
    var bs = Ks.DATA,
      os = Ks.BUFFER;

    function Zs(ss) {
      if (ss) {
        var ws = ss.length || ss.byteLength,
          Gs = us.log2(ws);
        bs[Gs].push(ss)
      }
    }

    function Us(ss) {
      ss = us.nextPow2(ss);
      var ws = us.log2(ss),
        Gs = bs[ws];
      return Gs.length > 0 ? Gs.pop() : new ArrayBuffer(ss)
    }

    function Ps(ss) {
      return new Uint8Array(Us(ss), 0, ss)
    }

    function xs(ss) {
      return new Uint16Array(Us(2 * ss), 0, ss)
    }

    function qs(ss) {
      return new Uint32Array(Us(4 * ss), 0, ss)
    }

    function ks(ss) {
      return new Int8Array(Us(ss), 0, ss)
    }

    function Qs(ss) {
      return new Int16Array(Us(2 * ss), 0, ss)
    }

    function Ms(ss) {
      return new Int32Array(Us(4 * ss), 0, ss)
    }

    function ls(ss) {
      return new Float32Array(Us(4 * ss), 0, ss)
    }

    function Cs(ss) {
      return new Float64Array(Us(8 * ss), 0, ss)
    }

    function ms(ss) {
      return Es ? new Uint8ClampedArray(Us(ss), 0, ss) : Ps(ss)
    }

    function gs(ss) {
      return new DataView(Us(ss), 0, ss)
    }
    ws.free = function(ss) {
      if (cs(ss)) os[us.log2(ss.length)].push(ss);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(ss) && (ss = ss.buffer), !ss) return;
        var ws = ss.length || ss.byteLength,
          Gs = 0 | us.log2(ws);
        bs[Gs].push(ss)
      }
    }, ws.freeUint8 = ws.freeUint16 = ws.freeUint32 = ws.freeInt8 = ws.freeInt16 = ws.freeInt32 = ws.freeFloat32 = ws.freeFloat = ws.freeFloat64 = ws.freeDouble = ws.freeUint8Clamped = ws.freeDataView = function(ss) {
      Zs(ss.buffer)
    }, ws.freeArrayBuffer = Zs, ws.freeBuffer = function(ss) {
      os[us.log2(ss.length)].push(ss)
    }, ws.malloc = function(ss, ws) {
      if (void 0 === ws || "arraybuffer" === ws) return Us(ss);
      switch (ws) {
        case "uint8":
          return Ps(ss);
        case "uint16":
          return xs(ss);
        case "uint32":
          return qs(ss);
        case "int8":
          return ks(ss);
        case "int16":
          return Qs(ss);
        case "int32":
          return Ms(ss);
        case "float":
        case "float32":
          return ls(ss);
        case "double":
        case "float64":
          return Cs(ss);
        case "uint8_clamped":
          return ms(ss);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return gs(ss);
        default:
          return null
      }
      return null
    }, ws.mallocArrayBuffer = Us, ws.mallocUint8 = Ps, ws.mallocUint16 = xs, ws.mallocUint32 = qs, ws.mallocInt8 = ks, ws.mallocInt16 = Qs, ws.mallocInt32 = Ms, ws.mallocFloat32 = ws.mallocFloat = ls, ws.mallocFloat64 = ws.mallocDouble = Cs, ws.mallocUint8Clamped = ms, ws.mallocDataView = gs, ws.clearCache = function() {
      for (var ss = 0; ss < 32; ++ss) Ks.UINT8[ss].length = 0, Ks.UINT16[ss].length = 0, Ks.UINT32[ss].length = 0, Ks.INT8[ss].length = 0, Ks.INT16[ss].length = 0, Ks.INT32[ss].length = 0, Ks.FLOAT[ss].length = 0, Ks.DOUBLE[ss].length = 0, Ks.UINT8C[ss].length = 0, bs[ss].length = 0, os[ss].length = 0
    }
  },
  42250: (ss, ws) => {
    function Gs(ss) {
      var ws = 32;
      return (ss &= -ss) && ws--, 65535 & ss && (ws -= 16), 16711935 & ss && (ws -= 8), 252645135 & ss && (ws -= 4), 858993459 & ss && (ws -= 2), 1431655765 & ss && (ws -= 1), ws
    }
    ws.INT_BITS = 32, ws.INT_MAX = 2147483647, ws.INT_MIN = -1 << 31, ws.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, ws.abs = function(ss) {
      var ws = ss >> 31;
      return (ss ^ ws) - ws
    }, ws.min = function(ss, ws) {
      return ws ^ (ss ^ ws) & -(ss < ws)
    }, ws.max = function(ss, ws) {
      return ss ^ (ss ^ ws) & -(ss < ws)
    }, ws.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, ws.log2 = function(ss) {
      var ws, Gs;
      return ws = (ss > 65535) << 4, ws |= Gs = ((ss >>>= ws) > 255) << 3, ws |= Gs = ((ss >>>= Gs) > 15) << 2, (ws |= Gs = ((ss >>>= Gs) > 3) << 1) | (ss >>>= Gs) >> 1
    }, ws.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, ws.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, ws.countTrailingZeros = Gs, ws.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, ws.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, ws.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var us = new Array(256);
    ! function(ss) {
      for (var ws = 0; ws < 256; ++ws) {
        var Gs = ws,
          us = ws,
          ns = 7;
        for (Gs >>>= 1; Gs; Gs >>>= 1) us <<= 1, us |= 1 & Gs, --ns;
        ss[ws] = us << ns & 255
      }
    }(us), ws.reverse = function(ss) {
      return us[255 & ss] << 24 | us[ss >>> 8 & 255] << 16 | us[ss >>> 16 & 255] << 8 | us[ss >>> 24 & 255]
    }, ws.interleave2 = function(ss, ws) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (ws = 1431655765 & ((ws = 858993459 & ((ws = 252645135 & ((ws = 16711935 & ((ws &= 65535) | ws << 8)) | ws << 4)) | ws << 2)) | ws << 1)) << 1
    }, ws.deinterleave2 = function(ss, ws) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> ws & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, ws.interleave3 = function(ss, ws, Gs) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (ws = 1227133513 & ((ws = 3272356035 & ((ws = 251719695 & ((ws = 4278190335 & ((ws &= 1023) | ws << 16)) | ws << 8)) | ws << 4)) | ws << 2)) << 1) | (Gs = 1227133513 & ((Gs = 3272356035 & ((Gs = 251719695 & ((Gs = 4278190335 & ((Gs &= 1023) | Gs << 16)) | Gs << 8)) | Gs << 4)) | Gs << 2)) << 2
    }, ws.deinterleave3 = function(ss, ws) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> ws & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, ws.nextCombination = function(ss) {
      var ws = ss | ss - 1;
      return ws + 1 | (~ws & -~ws) - 1 >>> Gs(ss) + 1
    }
  },
  42242: (ss, ws, Gs) => {
    ss.exports = function(ss, ws, Gs) {
      switch (arguments.length) {
        case 1:
          return us = [], os(ns = ss, ns, Zs, !0), us;
        case 2:
          return "function" === typeof ws ? os(ss, ss, ws, !0) : function(ss, ws) {
            return us = [], os(ss, ws, Zs, !1), us
          }(ss, ws);
        case 3:
          return os(ss, ws, Gs, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var ns
    };
    var us, ns = Gs(42245),
      cs = Gs(42262),
      Es = Gs(42272);

    function Ks(ss, ws) {
      for (var Gs = 0; Gs < ss; ++Gs)
        if (!(ws[Gs] <= ws[Gs + ss])) return !0;
      return !1
    }

    function bs(ss, ws, Gs, us) {
      for (var ns = 0, cs = 0, Es = 0, bs = ss.length; Es < bs; ++Es) {
        var os = ss[Es];
        if (!Ks(ws, os)) {
          for (var Zs = 0; Zs < 2 * ws; ++Zs) Gs[ns++] = os[Zs];
          us[cs++] = Es
        }
      }
      return cs
    }

    function os(ss, ws, Gs, us) {
      var Ks = ss.length,
        os = ws.length;
      if (!(Ks <= 0 || os <= 0)) {
        var Zs = ss[0].length >>> 1;
        if (!(Zs <= 0)) {
          var Us, Ps = ns.mallocDouble(2 * Zs * Ks),
            xs = ns.mallocInt32(Ks);
          if ((Ks = bs(ss, Zs, Ps, xs)) > 0) {
            if (1 === Zs && us) cs.init(Ks), Us = cs.sweepComplete(Zs, Gs, 0, Ks, Ps, xs, 0, Ks, Ps, xs);
            else {
              var qs = ns.mallocDouble(2 * Zs * os),
                ks = ns.mallocInt32(os);
              (os = bs(ws, Zs, qs, ks)) > 0 && (cs.init(Ks + os), Us = 1 === Zs ? cs.sweepBipartite(Zs, Gs, 0, Ks, Ps, xs, 0, os, qs, ks) : Es(Zs, Gs, us, Ks, Ps, xs, os, qs, ks), ns.free(qs), ns.free(ks))
            }
            ns.free(Ps), ns.free(xs)
          }
          return Us
        }
      }
    }

    function Zs(ss, ws) {
      us.push([ss, ws])
    }
  },
  42277: (ss, ws) => {
    var Gs = "d",
      us = "ax",
      ns = "fp",
      cs = "es",
      Es = "rs",
      Ks = "re",
      bs = "rb",
      os = "bs",
      Zs = "be",
      Us = "bb",
      Ps = [Gs, us, "vv", Es, Ks, bs, "ri", os, Zs, Us, "bi"];

    function xs(ss) {
      var ws = "bruteForce" + (ss ? "Full" : "Partial"),
        us = [],
        Es = Ps.slice();
      ss || Es.splice(3, 0, ns);
      var Ks = ["function " + ws + "(" + Es.join() + "){"];

      function bs(ws, ns) {
        var Es = function(ss, ws, us) {
          var ns = "bruteForce" + (ss ? "Red" : "Blue") + (ws ? "Flip" : "") + (us ? "Full" : ""),
            Es = ["function ", ns, "(", Ps.join(), "){", "var ", cs, "=2*", Gs, ";"],
            Ks = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            bs = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (us ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return ss ? Es.push(Ks, "Q", ":", bs) : Es.push(bs, "Q", ":", Ks), us ? Es.push("if(y1<x0||x1<y0)continue;") : ws ? Es.push("if(y0<=x0||x1<y0)continue;") : Es.push("if(y0<x0||x1<y0)continue;"), Es.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), ws ? Es.push("yi,xi") : Es.push("xi,yi"), Es.push(");if(rv!==void 0)return rv;}}}"), {
            name: ns,
            code: Es.join("")
          }
        }(ws, ns, ss);
        us.push(Es.code), Ks.push("return " + Es.name + "(" + Ps.join() + ");")
      }
      Ks.push("if(re-rs>be-bs){"), ss ? (bs(!0, !1), Ks.push("}else{"), bs(!1, !1)) : (Ks.push("if(fp){"), bs(!0, !0), Ks.push("}else{"), bs(!0, !1), Ks.push("}}else{if(fp){"), bs(!1, !0), Ks.push("}else{"), bs(!1, !1), Ks.push("}")), Ks.push("}}return " + ws);
      var os = us.join("") + Ks.join("");
      return new Function(os)()
    }
    ws.partial = xs(!1), ws.full = xs(!0)
  },
  42272: (ss, ws, Gs) => {
    ss.exports = function(ss, ws, Gs, cs, Zs, Os, Is, es, Bs) {
      ! function(ss, ws) {
        var Gs = 8 * ns.log2(ws + 1) * (ss + 1) | 0,
          cs = ns.nextPow2(ms * Gs);
        rs.length < cs && (us.free(rs), rs = us.mallocInt32(cs));
        var Es = ns.nextPow2(gs * Gs);
        Ds.length < Es && (us.free(Ds), Ds = us.mallocDouble(Es))
      }(ss, cs + Is);
      var Hs, Ts = 0,
        hs = 2 * ss;
      ys(Ts++, 0, 0, cs, 0, Is, Gs ? 16 : 0, -1 / 0, 1 / 0), Gs || ys(Ts++, 0, 0, Is, 0, cs, 1, -1 / 0, 1 / 0);
      for (; Ts > 0;) {
        var Ss = (Ts -= 1) * ms,
          ts = rs[Ss],
          Rs = rs[Ss + 1],
          Ws = rs[Ss + 2],
          Vs = rs[Ss + 3],
          Ls = rs[Ss + 4],
          ps = rs[Ss + 5],
          vs = Ts * gs,
          Ys = Ds[vs],
          as = Ds[vs + 1],
          fs = 1 & ps,
          Ns = !!(16 & ps),
          Xs = Zs,
          As = Os,
          ds = es,
          is = Bs;
        if (fs && (Xs = es, As = Bs, ds = Zs, is = Os), !(2 & ps && Rs >= (Ws = Qs(ss, ts, Rs, Ws, Xs, As, as))) && !(4 & ps && (Rs = Ms(ss, ts, Rs, Ws, Xs, As, Ys)) >= Ws)) {
          var sw = Ws - Rs,
            ww = Ls - Vs;
          if (Ns) {
            if (ss * sw * (sw + ww) < xs) {
              if (void 0 !== (Hs = bs.scanComplete(ss, ts, ws, Rs, Ws, Xs, As, Vs, Ls, ds, is))) return Hs;
              continue
            }
          } else {
            if (ss * Math.min(sw, ww) < Us) {
              if (void 0 !== (Hs = Es(ss, ts, ws, fs, Rs, Ws, Xs, As, Vs, Ls, ds, is))) return Hs;
              continue
            }
            if (ss * sw * ww < Ps) {
              if (void 0 !== (Hs = bs.scanBipartite(ss, ts, ws, fs, Rs, Ws, Xs, As, Vs, Ls, ds, is))) return Hs;
              continue
            }
          }
          var Gw = qs(ss, ts, Rs, Ws, Xs, As, Ys, as);
          if (Rs < Gw)
            if (ss * (Gw - Rs) < Us) {
              if (void 0 !== (Hs = Ks(ss, ts + 1, ws, Rs, Gw, Xs, As, Vs, Ls, ds, is))) return Hs
            } else if (ts === ss - 2) {
            if (void 0 !== (Hs = fs ? bs.sweepBipartite(ss, ws, Vs, Ls, ds, is, Rs, Gw, Xs, As) : bs.sweepBipartite(ss, ws, Rs, Gw, Xs, As, Vs, Ls, ds, is))) return Hs
          } else ys(Ts++, ts + 1, Rs, Gw, Vs, Ls, fs, -1 / 0, 1 / 0), ys(Ts++, ts + 1, Vs, Ls, Rs, Gw, 1 ^ fs, -1 / 0, 1 / 0);
          if (Gw < Ws) {
            var uw = os(ss, ts, Vs, Ls, ds, is),
              nw = ds[hs * uw + ts],
              Ew = ks(ss, ts, uw, Ls, ds, is, nw);
            if (Ew < Ls && ys(Ts++, ts, Gw, Ws, Ew, Ls, (4 | fs) + (Ns ? 16 : 0), nw, as), Vs < uw && ys(Ts++, ts, Gw, Ws, Vs, uw, (2 | fs) + (Ns ? 16 : 0), Ys, nw), uw + 1 === Ew) {
              if (void 0 !== (Hs = Ns ? zs(ss, ts, ws, Gw, Ws, Xs, As, uw, ds, is[uw]) : Fs(ss, ts, ws, fs, Gw, Ws, Xs, As, uw, ds, is[uw]))) return Hs
            } else if (uw < Ew) {
              var Jw;
              if (Ns) {
                if (Gw < (Jw = ls(ss, ts, Gw, Ws, Xs, As, nw))) {
                  var Kw = ks(ss, ts, Gw, Jw, Xs, As, nw);
                  if (ts === ss - 2) {
                    if (Gw < Kw && void 0 !== (Hs = bs.sweepComplete(ss, ws, Gw, Kw, Xs, As, uw, Ew, ds, is))) return Hs;
                    if (Kw < Jw && void 0 !== (Hs = bs.sweepBipartite(ss, ws, Kw, Jw, Xs, As, uw, Ew, ds, is))) return Hs
                  } else Gw < Kw && ys(Ts++, ts + 1, Gw, Kw, uw, Ew, 16, -1 / 0, 1 / 0), Kw < Jw && (ys(Ts++, ts + 1, Kw, Jw, uw, Ew, 0, -1 / 0, 1 / 0), ys(Ts++, ts + 1, uw, Ew, Kw, Jw, 1, -1 / 0, 1 / 0))
                }
              } else Gw < (Jw = fs ? Cs(ss, ts, Gw, Ws, Xs, As, nw) : ls(ss, ts, Gw, Ws, Xs, As, nw)) && (ts === ss - 2 ? Hs = fs ? bs.sweepBipartite(ss, ws, uw, Ew, ds, is, Gw, Jw, Xs, As) : bs.sweepBipartite(ss, ws, Gw, Jw, Xs, As, uw, Ew, ds, is) : (ys(Ts++, ts + 1, Gw, Jw, uw, Ew, fs, -1 / 0, 1 / 0), ys(Ts++, ts + 1, uw, Ew, Gw, Jw, 1 ^ fs, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var us = Gs(42245),
      ns = Gs(42250),
      cs = Gs(42277),
      Es = cs.partial,
      Ks = cs.full,
      bs = Gs(42262),
      os = Gs(42279),
      Zs = Gs(42283),
      Us = 128,
      Ps = 1 << 22,
      xs = 1 << 22,
      qs = Zs("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      ks = Zs("lo===p0", ["p0"]),
      Qs = Zs("lo<p0", ["p0"]),
      Ms = Zs("hi<=p0", ["p0"]),
      ls = Zs("lo<=p0&&p0<=hi", ["p0"]),
      Cs = Zs("lo<p0&&p0<=hi", ["p0"]),
      ms = 6,
      gs = 2,
      rs = us.mallocInt32(1024),
      Ds = us.mallocDouble(1024);

    function ys(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
      var os = ms * ss;
      rs[os] = ws, rs[os + 1] = Gs, rs[os + 2] = us, rs[os + 3] = ns, rs[os + 4] = cs, rs[os + 5] = Es;
      var Zs = gs * ss;
      Ds[Zs] = Ks, Ds[Zs + 1] = bs
    }

    function Fs(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs) {
      var Us = 2 * ss,
        Ps = bs * Us,
        xs = os[Ps + ws];
      ss: for (var qs = ns, ks = ns * Us; qs < cs; ++qs, ks += Us) {
        var Qs = Es[ks + ws],
          Ms = Es[ks + ws + ss];
        if (!(xs < Qs || Ms < xs) && (!us || xs !== Qs)) {
          for (var ls, Cs = Ks[qs], ms = ws + 1; ms < ss; ++ms) {
            Qs = Es[ks + ms], Ms = Es[ks + ms + ss];
            var gs = os[Ps + ms],
              rs = os[Ps + ms + ss];
            if (Ms < gs || rs < Qs) continue ss
          }
          if (void 0 !== (ls = us ? Gs(Zs, Cs) : Gs(Cs, Zs))) return ls
        }
      }
    }

    function zs(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) {
      var Zs = 2 * ss,
        Us = Ks * Zs,
        Ps = bs[Us + ws];
      ss: for (var xs = us, qs = us * Zs; xs < ns; ++xs, qs += Zs) {
        var ks = Es[xs];
        if (ks !== os) {
          var Qs = cs[qs + ws],
            Ms = cs[qs + ws + ss];
          if (!(Ps < Qs || Ms < Ps)) {
            for (var ls = ws + 1; ls < ss; ++ls) {
              Qs = cs[qs + ls], Ms = cs[qs + ls + ss];
              var Cs = bs[Us + ls],
                ms = bs[Us + ls + ss];
              if (Ms < Cs || ms < Qs) continue ss
            }
            var gs = Gs(ks, os);
            if (void 0 !== gs) return gs
          }
        }
      }
    }
  },
  42279: (ss, ws, Gs) => {
    ss.exports = function(ss, ws, Gs, Es, Ks, bs) {
      if (Es <= Gs + 1) return Gs;
      var os = Gs,
        Zs = Es,
        Us = Es + Gs >>> 1,
        Ps = 2 * ss,
        xs = Us,
        qs = Ks[Ps * Us + ws];
      for (; os < Zs;) {
        if (Zs - os < ns) {
          cs(ss, ws, os, Zs, Ks, bs), qs = Ks[Ps * Us + ws];
          break
        }
        var ks = Zs - os,
          Qs = Math.random() * ks + os | 0,
          Ms = Ks[Ps * Qs + ws],
          ls = Math.random() * ks + os | 0,
          Cs = Ks[Ps * ls + ws],
          ms = Math.random() * ks + os | 0,
          gs = Ks[Ps * ms + ws];
        Ms <= Cs ? gs >= Cs ? (xs = ls, qs = Cs) : Ms >= gs ? (xs = Qs, qs = Ms) : (xs = ms, qs = gs) : Cs >= gs ? (xs = ls, qs = Cs) : gs >= Ms ? (xs = Qs, qs = Ms) : (xs = ms, qs = gs);
        for (var rs = Ps * (Zs - 1), Ds = Ps * xs, ys = 0; ys < Ps; ++ys, ++rs, ++Ds) {
          var Fs = Ks[rs];
          Ks[rs] = Ks[Ds], Ks[Ds] = Fs
        }
        var zs = bs[Zs - 1];
        bs[Zs - 1] = bs[xs], bs[xs] = zs;
        for (rs = Ps * (Zs - 1), Ds = Ps * (xs = us(ss, ws, os, Zs - 1, Ks, bs, qs)), ys = 0; ys < Ps; ++ys, ++rs, ++Ds) {
          Fs = Ks[rs];
          Ks[rs] = Ks[Ds], Ks[Ds] = Fs
        }
        zs = bs[Zs - 1];
        if (bs[Zs - 1] = bs[xs], bs[xs] = zs, Us < xs) {
          for (Zs = xs - 1; os < Zs && Ks[Ps * (Zs - 1) + ws] === qs;) Zs -= 1;
          Zs += 1
        } else {
          if (!(xs < Us)) break;
          for (os = xs + 1; os < Zs && Ks[Ps * os + ws] === qs;) os += 1
        }
      }
      return us(ss, ws, Gs, Us, Ks, bs, Ks[Ps * Us + ws])
    };
    var us = Gs(42283)("lo<p0", ["p0"]),
      ns = 8;

    function cs(ss, ws, Gs, us, ns, cs) {
      for (var Es = 2 * ss, Ks = Es * (Gs + 1) + ws, bs = Gs + 1; bs < us; ++bs, Ks += Es)
        for (var os = ns[Ks], Zs = bs, Us = Es * (bs - 1); Zs > Gs && ns[Us + ws] > os; --Zs, Us -= Es) {
          for (var Ps = Us, xs = Us + Es, qs = 0; qs < Es; ++qs, ++Ps, ++xs) {
            var ks = ns[Ps];
            ns[Ps] = ns[xs], ns[xs] = ks
          }
          var Qs = cs[Zs];
          cs[Zs] = cs[Zs - 1], cs[Zs - 1] = Qs
        }
    }
  },
  42283: ss => {
    ss.exports = function(ss, Gs) {
      var us = "abcdef".split("").concat(Gs),
        ns = [];
      ss.indexOf("lo") >= 0 && ns.push("lo=e[k+n]");
      ss.indexOf("hi") >= 0 && ns.push("hi=e[k+o]");
      return us.push(ws.replace("_", ns.join()).replace("$", ss)), Function.apply(void 0, us)
    };
    var ws = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  42267: ss => {
    ss.exports = function(ss, us) {
      us <= 4 * ws ? Gs(0, us - 1, ss) : os(0, us - 1, ss)
    };
    var ws = 32;

    function Gs(ss, ws, Gs) {
      for (var us = 2 * (ss + 1), ns = ss + 1; ns <= ws; ++ns) {
        for (var cs = Gs[us++], Es = Gs[us++], Ks = ns, bs = us - 2; Ks-- > ss;) {
          var os = Gs[bs - 2],
            Zs = Gs[bs - 1];
          if (os < cs) break;
          if (os === cs && Zs < Es) break;
          Gs[bs] = os, Gs[bs + 1] = Zs, bs -= 2
        }
        Gs[bs] = cs, Gs[bs + 1] = Es
      }
    }

    function us(ss, ws, Gs) {
      ws *= 2;
      var us = Gs[ss *= 2],
        ns = Gs[ss + 1];
      Gs[ss] = Gs[ws], Gs[ss + 1] = Gs[ws + 1], Gs[ws] = us, Gs[ws + 1] = ns
    }

    function ns(ss, ws, Gs) {
      ws *= 2, Gs[ss *= 2] = Gs[ws], Gs[ss + 1] = Gs[ws + 1]
    }

    function cs(ss, ws, Gs, us) {
      ws *= 2, Gs *= 2;
      var ns = us[ss *= 2],
        cs = us[ss + 1];
      us[ss] = us[ws], us[ss + 1] = us[ws + 1], us[ws] = us[Gs], us[ws + 1] = us[Gs + 1], us[Gs] = ns, us[Gs + 1] = cs
    }

    function Es(ss, ws, Gs, us, ns) {
      ws *= 2, ns[ss *= 2] = ns[ws], ns[ws] = Gs, ns[ss + 1] = ns[ws + 1], ns[ws + 1] = us
    }

    function Ks(ss, ws, Gs) {
      ws *= 2;
      var us = Gs[ss *= 2],
        ns = Gs[ws];
      return !(us < ns) && (us !== ns || Gs[ss + 1] > Gs[ws + 1])
    }

    function bs(ss, ws, Gs, us) {
      var ns = us[ss *= 2];
      return ns < ws || ns === ws && us[ss + 1] < Gs
    }

    function os(ss, Zs, Us) {
      var Ps = (Zs - ss + 1) / 6 | 0,
        xs = ss + Ps,
        qs = Zs - Ps,
        ks = ss + Zs >> 1,
        Qs = ks - Ps,
        Ms = ks + Ps,
        ls = xs,
        Cs = Qs,
        ms = ks,
        gs = Ms,
        rs = qs,
        Ds = ss + 1,
        ys = Zs - 1,
        Fs = 0;
      Ks(ls, Cs, Us) && (Fs = ls, ls = Cs, Cs = Fs), Ks(gs, rs, Us) && (Fs = gs, gs = rs, rs = Fs), Ks(ls, ms, Us) && (Fs = ls, ls = ms, ms = Fs), Ks(Cs, ms, Us) && (Fs = Cs, Cs = ms, ms = Fs), Ks(ls, gs, Us) && (Fs = ls, ls = gs, gs = Fs), Ks(ms, gs, Us) && (Fs = ms, ms = gs, gs = Fs), Ks(Cs, rs, Us) && (Fs = Cs, Cs = rs, rs = Fs), Ks(Cs, ms, Us) && (Fs = Cs, Cs = ms, ms = Fs), Ks(gs, rs, Us) && (Fs = gs, gs = rs, rs = Fs);
      for (var zs = Us[2 * Cs], Os = Us[2 * Cs + 1], Is = Us[2 * gs], es = Us[2 * gs + 1], Bs = 2 * ls, Hs = 2 * ms, Ts = 2 * rs, hs = 2 * xs, Ss = 2 * ks, ts = 2 * qs, Rs = 0; Rs < 2; ++Rs) {
        var Ws = Us[Bs + Rs],
          Vs = Us[Hs + Rs],
          Ls = Us[Ts + Rs];
        Us[hs + Rs] = Ws, Us[Ss + Rs] = Vs, Us[ts + Rs] = Ls
      }
      ns(Qs, ss, Us), ns(Ms, Zs, Us);
      for (var ps = Ds; ps <= ys; ++ps)
        if (bs(ps, zs, Os, Us)) ps !== Ds && us(ps, Ds, Us), ++Ds;
        else if (!bs(ps, Is, es, Us))
        for (;;) {
          if (bs(ys, Is, es, Us)) {
            bs(ys, zs, Os, Us) ? (cs(ps, Ds, ys, Us), ++Ds, --ys) : (us(ps, ys, Us), --ys);
            break
          }
          if (--ys < ps) break
        }
      Es(ss, Ds - 1, zs, Os, Us), Es(Zs, ys + 1, Is, es, Us), Ds - 2 - ss <= ws ? Gs(ss, Ds - 2, Us) : os(ss, Ds - 2, Us), Zs - (ys + 2) <= ws ? Gs(ys + 2, Zs, Us) : os(ys + 2, Zs, Us), ys - Ds <= ws ? Gs(Ds, ys, Us) : os(Ds, ys, Us)
    }
  },
  42262: (ss, ws, Gs) => {
    ss.exports = {
      init: function(ss) {
        var ws = ns.nextPow2(ss);
        bs.length < ws && (us.free(bs), bs = us.mallocInt32(ws));
        os.length < ws && (us.free(os), os = us.mallocInt32(ws));
        Zs.length < ws && (us.free(Zs), Zs = us.mallocInt32(ws));
        Us.length < ws && (us.free(Us), Us = us.mallocInt32(ws));
        Ps.length < ws && (us.free(Ps), Ps = us.mallocInt32(ws));
        xs.length < ws && (us.free(xs), xs = us.mallocInt32(ws));
        var Gs = 8 * ws;
        qs.length < Gs && (us.free(qs), qs = us.mallocDouble(Gs))
      },
      sweepBipartite: function(ss, ws, Gs, us, ns, Ks, Ps, xs, Ms, ls) {
        for (var Cs = 0, ms = 2 * ss, gs = ss - 1, rs = ms - 1, Ds = Gs; Ds < us; ++Ds) {
          var ys = Ks[Ds],
            Fs = ms * Ds;
          qs[Cs++] = ns[Fs + gs], qs[Cs++] = -(ys + 1), qs[Cs++] = ns[Fs + rs], qs[Cs++] = ys
        }
        for (Ds = Ps; Ds < xs; ++Ds) {
          ys = ls[Ds] + Es;
          var zs = ms * Ds;
          qs[Cs++] = Ms[zs + gs], qs[Cs++] = -ys, qs[Cs++] = Ms[zs + rs], qs[Cs++] = ys
        }
        var Os = Cs >>> 1;
        cs(qs, Os);
        var Is = 0,
          es = 0;
        for (Ds = 0; Ds < Os; ++Ds) {
          var Bs = 0 | qs[2 * Ds + 1];
          if (Bs >= Es) ks(Zs, Us, es--, Bs = Bs - Es | 0);
          else if (Bs >= 0) ks(bs, os, Is--, Bs);
          else if (Bs <= -Es) {
            Bs = -Bs - Es | 0;
            for (var Hs = 0; Hs < Is; ++Hs) {
              if (void 0 !== (Ts = ws(bs[Hs], Bs))) return Ts
            }
            Qs(Zs, Us, es++, Bs)
          } else {
            Bs = -Bs - 1 | 0;
            for (Hs = 0; Hs < es; ++Hs) {
              var Ts;
              if (void 0 !== (Ts = ws(Bs, Zs[Hs]))) return Ts
            }
            Qs(bs, os, Is++, Bs)
          }
        }
      },
      sweepComplete: function(ss, ws, Gs, us, ns, Es, Ks, Ms, ls, Cs) {
        for (var ms = 0, gs = 2 * ss, rs = ss - 1, Ds = gs - 1, ys = Gs; ys < us; ++ys) {
          var Fs = Es[ys] + 1 << 1,
            zs = gs * ys;
          qs[ms++] = ns[zs + rs], qs[ms++] = -Fs, qs[ms++] = ns[zs + Ds], qs[ms++] = Fs
        }
        for (ys = Ks; ys < Ms; ++ys) {
          Fs = Cs[ys] + 1 << 1;
          var Os = gs * ys;
          qs[ms++] = ls[Os + rs], qs[ms++] = 1 | -Fs, qs[ms++] = ls[Os + Ds], qs[ms++] = 1 | Fs
        }
        var Is = ms >>> 1;
        cs(qs, Is);
        var es = 0,
          Bs = 0,
          Hs = 0;
        for (ys = 0; ys < Is; ++ys) {
          var Ts = 0 | qs[2 * ys + 1],
            hs = 1 & Ts;
          if (ys < Is - 1 && Ts >> 1 === qs[2 * ys + 3] >> 1 && (hs = 2, ys += 1), Ts < 0) {
            for (var Ss = -(Ts >> 1) - 1, ts = 0; ts < Hs; ++ts) {
              if (void 0 !== (Rs = ws(Ps[ts], Ss))) return Rs
            }
            if (0 !== hs)
              for (ts = 0; ts < es; ++ts) {
                if (void 0 !== (Rs = ws(bs[ts], Ss))) return Rs
              }
            if (1 !== hs)
              for (ts = 0; ts < Bs; ++ts) {
                var Rs;
                if (void 0 !== (Rs = ws(Zs[ts], Ss))) return Rs
              }
            0 === hs ? Qs(bs, os, es++, Ss) : 1 === hs ? Qs(Zs, Us, Bs++, Ss) : 2 === hs && Qs(Ps, xs, Hs++, Ss)
          } else {
            Ss = (Ts >> 1) - 1;
            0 === hs ? ks(bs, os, es--, Ss) : 1 === hs ? ks(Zs, Us, Bs--, Ss) : 2 === hs && ks(Ps, xs, Hs--, Ss)
          }
        }
      },
      scanBipartite: function(ss, ws, Gs, us, ns, Ks, Zs, Us, Ps, xs, Ms, ls) {
        var Cs = 0,
          ms = 2 * ss,
          gs = ws,
          rs = ws + ss,
          Ds = 1,
          ys = 1;
        us ? ys = Es : Ds = Es;
        for (var Fs = ns; Fs < Ks; ++Fs) {
          var zs = Fs + Ds,
            Os = ms * Fs;
          qs[Cs++] = Zs[Os + gs], qs[Cs++] = -zs, qs[Cs++] = Zs[Os + rs], qs[Cs++] = zs
        }
        for (Fs = Ps; Fs < xs; ++Fs) {
          zs = Fs + ys;
          var Is = ms * Fs;
          qs[Cs++] = Ms[Is + gs], qs[Cs++] = -zs
        }
        var es = Cs >>> 1;
        cs(qs, es);
        var Bs = 0;
        for (Fs = 0; Fs < es; ++Fs) {
          var Hs = 0 | qs[2 * Fs + 1];
          if (Hs < 0) {
            var Ts = !1;
            if ((zs = -Hs) >= Es ? (Ts = !us, zs -= Es) : (Ts = !!us, zs -= 1), Ts) Qs(bs, os, Bs++, zs);
            else {
              var hs = ls[zs],
                Ss = ms * zs,
                ts = Ms[Ss + ws + 1],
                Rs = Ms[Ss + ws + 1 + ss];
              ss: for (var Ws = 0; Ws < Bs; ++Ws) {
                var Vs = bs[Ws],
                  Ls = ms * Vs;
                if (!(Rs < Zs[Ls + ws + 1] || Zs[Ls + ws + 1 + ss] < ts)) {
                  for (var ps = ws + 2; ps < ss; ++ps)
                    if (Ms[Ss + ps + ss] < Zs[Ls + ps] || Zs[Ls + ps + ss] < Ms[Ss + ps]) continue ss;
                  var vs, Ys = Us[Vs];
                  if (void 0 !== (vs = us ? Gs(hs, Ys) : Gs(Ys, hs))) return vs
                }
              }
            }
          } else ks(bs, os, Bs--, Hs - Ds)
        }
      },
      scanComplete: function(ss, ws, Gs, us, ns, Ks, os, Zs, Us, Ps, xs) {
        for (var ks = 0, Qs = 2 * ss, Ms = ws, ls = ws + ss, Cs = us; Cs < ns; ++Cs) {
          var ms = Cs + Es,
            gs = Qs * Cs;
          qs[ks++] = Ks[gs + Ms], qs[ks++] = -ms, qs[ks++] = Ks[gs + ls], qs[ks++] = ms
        }
        for (Cs = Zs; Cs < Us; ++Cs) {
          ms = Cs + 1;
          var rs = Qs * Cs;
          qs[ks++] = Ps[rs + Ms], qs[ks++] = -ms
        }
        var Ds = ks >>> 1;
        cs(qs, Ds);
        var ys = 0;
        for (Cs = 0; Cs < Ds; ++Cs) {
          var Fs = 0 | qs[2 * Cs + 1];
          if (Fs < 0) {
            if ((ms = -Fs) >= Es) bs[ys++] = ms - Es;
            else {
              var zs = xs[ms -= 1],
                Os = Qs * ms,
                Is = Ps[Os + ws + 1],
                es = Ps[Os + ws + 1 + ss];
              ss: for (var Bs = 0; Bs < ys; ++Bs) {
                var Hs = bs[Bs],
                  Ts = os[Hs];
                if (Ts === zs) break;
                var hs = Qs * Hs;
                if (!(es < Ks[hs + ws + 1] || Ks[hs + ws + 1 + ss] < Is)) {
                  for (var Ss = ws + 2; Ss < ss; ++Ss)
                    if (Ps[Os + Ss + ss] < Ks[hs + Ss] || Ks[hs + Ss + ss] < Ps[Os + Ss]) continue ss;
                  var ts = Gs(Ts, zs);
                  if (void 0 !== ts) return ts
                }
              }
            }
          } else {
            for (ms = Fs - Es, Bs = ys - 1; Bs >= 0; --Bs)
              if (bs[Bs] === ms) {
                for (Ss = Bs + 1; Ss < ys; ++Ss) bs[Ss - 1] = bs[Ss];
                break
              }-- ys
          }
        }
      }
    };
    var us = Gs(42245),
      ns = Gs(42250),
      cs = Gs(42267),
      Es = 1 << 28,
      Ks = 1024,
      bs = us.mallocInt32(Ks),
      os = us.mallocInt32(Ks),
      Zs = us.mallocInt32(Ks),
      Us = us.mallocInt32(Ks),
      Ps = us.mallocInt32(Ks),
      xs = us.mallocInt32(Ks),
      qs = us.mallocDouble(8192);

    function ks(ss, ws, Gs, us) {
      var ns = ws[us],
        cs = ss[Gs - 1];
      ss[ns] = cs, ws[cs] = ns
    }

    function Qs(ss, ws, Gs, us) {
      ss[Gs] = us, ws[us] = Gs
    }
  },
  42254: ss => {
    function ws(ss, Gs, us) {
      var ns = 0 | ss[us];
      if (ns <= 0) return [];
      var cs, Es = new Array(ns);
      if (us === ss.length - 1)
        for (cs = 0; cs < ns; ++cs) Es[cs] = Gs;
      else
        for (cs = 0; cs < ns; ++cs) Es[cs] = ws(ss, Gs, us + 1);
      return Es
    }
    ss.exports = function(ss, Gs) {
      switch ("undefined" === typeof Gs && (Gs = 0), typeof ss) {
        case "number":
          if (ss > 0) return function(ss, ws) {
            var Gs, us;
            for (Gs = new Array(ss), us = 0; us < ss; ++us) Gs[us] = ws;
            return Gs
          }(0 | ss, Gs);
          break;
        case "object":
          if ("number" === typeof ss.length) return ws(ss, Gs, 0)
      }
      return []
    }
  },
  42216: (ss, ws, Gs) => {
    ss.exports = function() {
      var ss = this;
      this.components = {}, this.comps = this.components;
      var ws = this.components,
        Gs = 1,
        ns = {},
        cs = [],
        Es = [],
        Ks = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function bs(ss, Gs) {
        var us = ws[Gs],
          cs = ns[Gs],
          Es = cs.hash[ss];
        Es && (cs.remove(ss), us.uL && (us.multi ? (Es.forEach((ws => {
          ws && us.uL(ss, ws)
        })), Es.length = 0) : us.uL(ss, Es)), Ks.removals.push(cs), os())
      }

      function os() {
        Ks.timeout || (Ks.timeout = !0, setTimeout(Zs, 1))
      }

      function Zs() {
        Ks.timeout = !1, Us()
      }

      function Us() {
        Ks.multiComps.length && function(ss) {
          for (var ws = 0; ws < ss.length; ws++) {
            var {
              entID: Gs,
              data: us
            } = ss[ws], ns = us.hash[Gs];
            if (ns) {
              for (var cs = 0; cs < ns.length; cs++) ns[cs] || (ns.splice(cs, 1), cs--);
              0 === ns.length && (us.remove(Gs), Ks.removals.push(us))
            }
          }
          ss.length = 0
        }(Ks.multiComps), Ks.removals.length && function(ss) {
          for (var ws = 0; ws < ss.length; ws++) {
            ss[ws].flush()
          }
          ss.length = 0
        }(Ks.removals)
      }
      this.Rx = ns, this._systems = cs, this._renderSystems = Es, this.wws = function(ws) {
        var us = Gs++;
        return Array.isArray(ws) && ws.forEach((ws => ss.n_(us, ws))), us
      }, this.deleteEntity = function(ws) {
        return Object.keys(ns).forEach((ss => {
          ns[ss].hash[ws] && bs(ws, ss)
        })), ss
      }, this.Rcs = function(ss) {
        if (!ss) throw new Error("Missing component definition");
        var Gs = ss.name;
        if (!Gs) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof Gs) throw new Error("Component name must be a string.");
        if ("" === Gs) throw new Error("Component name must be a non-empty string.");
        if (ns[Gs]) throw new Error(`Component ${Gs} already exists.`);
        var Ks = {};
        return Ks.name = Gs, Ks.multi = !!ss.multi, Ks.order = isNaN(ss.order) ? 99 : ss.order, Ks.stateConstructor = ss.stateConstructor || null, Ks.state = ss.state || {}, Ks.uF = ss.uF || null, Ks.uL = ss.uL || null, Ks.system = ss.system || null, Ks.jF = ss.jF || null, ws[Gs] = Ks, ns[Gs] = new us, ns[Gs]._pendingMultiCleanup = !1, ns[Gs]._multiCleanupIDs = Ks.multi ? [] : null, Ks.system && (cs.push(Gs), cs.sort(((ss, Gs) => ws[ss].order - ws[Gs].order))), Ks.jF && (Es.push(Gs), Es.sort(((ss, Gs) => ws[ss].order - ws[Gs].order))), Gs
      }, this.overwriteComponent = function(ss, Gs) {
        var us = ws[ss];
        if (!us) throw new Error(`Unknown component: ${ss}`);
        if (!Gs) throw new Error("Missing component definition");
        if (us.name !== Gs.name) throw new Error("Overwriting component must use the same name property.");
        var Ks = {};
        Ks.name = ss, Ks.multi = !!Gs.multi, Ks.order = isNaN(Gs.order) ? 99 : Gs.order, Ks.state = Gs.state || {}, Ks.uF = Gs.uF || null, Ks.uL = Gs.uL || null, Ks.system = Gs.system || null, Ks.jF = Gs.jF || null, ws[ss] = Ks, ns[ss]._pendingMultiCleanup = !1, ns[ss]._multiCleanupIDs = Ks.multi ? [] : null;
        var bs = cs.indexOf(ss);
        Ks.system && bs < 0 && cs.push(ss), !Ks.system && bs >= 0 && cs.splice(bs, 1), cs.sort(((ss, Gs) => ws[ss].order - ws[Gs].order));
        var os = Es.indexOf(ss);
        Ks.jF && os < 0 && Es.push(ss), !Ks.jF && os >= 0 && Es.splice(os, 1), Es.sort(((ss, Gs) => ws[ss].order - ws[Gs].order));
        var Zs = Ks.state;
        return this.iN(ss).forEach((ss => {
          for (var ws in Zs) ws in ss || (ss[ws] = Zs[ws]);
          Ks.uF && Ks.uF(ss.lX, ss)
        })), ss
      }, this.deleteComponent = function(Gs) {
        var us = ns[Gs];
        if (!us) throw new Error(`Unknown component: ${Gs}`);
        us.flush(), us.list.forEach((ss => {
          ss && bs(ss.lX || ss[0].lX, Gs)
        }));
        var Ks = cs.indexOf(Gs),
          os = Es.indexOf(Gs);
        return Ks > -1 && cs.splice(Ks, 1), os > -1 && Es.splice(os, 1), ns[Gs].dispose(), delete ns[Gs], delete ws[Gs], ss
      }, this.n_ = function(ss, Gs, us) {
        var cs, Es = ws[Gs],
          Ks = ns[Gs];
        if (!Ks) throw new Error(`Unknown component: ${Gs}.`);
        if (Ks.hash[ss] && !Es.multi) throw new Error(`Entity ${ss} already has component: ${Gs}.`);
        if (Es.stateConstructor) {
          if (!(cs = new Es.stateConstructor).hasOwnProperty("lX")) throw new Error(`Component ${Es.name} stateConstructor type does not have property __id`);
          Object.assign(cs, Es.state, us)
        } else cs = {
          lX: ss,
          ...Es.state,
          ...us
        };
        if (cs.lX = ss, Es.multi) {
          var bs = Ks.hash[ss];
          bs || (bs = [], Ks.add(ss, bs)), bs.push(cs)
        } else Ks.add(ss, cs);
        return Es.uF && Es.uF(ss, cs), this
      }, this.gns = function(ss, ws) {
        var Gs = ns[ws];
        if (!Gs) throw new Error(`Unknown component: ${ws}.`);
        return !!Gs.hash[ss]
      }, this.E_ = function(ws, Gs) {
        if (!ns[Gs]) throw new Error(`Unknown component: ${Gs}.`);
        return bs(ws, Gs), ss
      }, this.getState = function(ss, ws) {
        var Gs = ns[ws];
        if (!Gs) throw new Error(`Unknown component: ${ws}.`);
        return Gs.hash[ss]
      }, this.iN = function(ss) {
        var ws = ns[ss];
        if (!ws) throw new Error(`Unknown component: ${ss}.`);
        return Us(), ws.list
      }, this.Zcs = function(ss) {
        if (!ns[ss]) throw new Error(`Unknown component: ${ss}.`);
        var ws = ns[ss].hash;
        return ss => ws[ss]
      }, this.Mcs = function(ss) {
        if (!ns[ss]) throw new Error(`Unknown component: ${ss}.`);
        var ws = ns[ss].hash;
        return ss => !!ws[ss]
      }, this.vo = function(Gs) {
        Us();
        for (var us = 0; us < cs.length; us++) {
          var Es = cs[us],
            Ks = ws[Es],
            bs = ns[Es];
          Ks.system(Gs, bs.list), Us()
        }
        return ss
      }, this.render = function(Gs) {
        Us();
        for (var us = 0; us < Es.length; us++) {
          var cs = Es[us],
            Ks = ws[cs],
            bs = ns[cs];
          Ks.jF(Gs, bs.list), Us()
        }
        return ss
      }, this.removeMultiComponent = function(Gs, us, cs) {
        var Es = ws[us],
          bs = ns[us];
        if (!bs) throw new Error(`Unknown component: ${us}.`);
        if (!Es.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(ss, ws, Gs, us) {
          var ns = Gs.hash[ss];
          if (ns) {
            var cs = ns[us];
            cs && (ns[us] = null, ws.uL && ws.uL(ss, cs), Ks.multiComps.push({
              entID: ss,
              data: Gs
            }), os())
          }
        }(Gs, Es, bs, cs), ss
      }
    };
    var us = Gs(42220)
  },
  42220: ss => {
    function ws(ss, ws) {
      var Gs = ss._map[ws];
      if (delete ss.hash[ws], delete ss._map[ws], Gs === ss.list.length - 1) ss.list.pop(), ss._idList.pop();
      else {
        var us = ss.list.pop();
        ss.list[Gs] = us;
        var ns = ss._idList.pop();
        ss._idList[Gs] = ns, ss._map[ns] = Gs
      }
    }
    ss.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(ss, ws) {
        if ("number" === typeof this._map[ss]) {
          var Gs = this._map[ss];
          this.hash[ss] = ws, this.list[Gs] = ws, this._idList[Gs] = ss
        } else this._map[ss] = this.list.length, this.hash[ss] = ws, this.list.push(ws), this._idList.push(ss)
      }
      remove(ss) {
        var ws = this._map[ss];
        this.hash[ss] = null, this.list[ws] = null, this._pendingRemovals.push(ss)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var ss = 0; ss < this._pendingRemovals.length; ss++) {
          var Gs = this._pendingRemovals[ss];
          null === this.hash[Gs] && ws(this, Gs)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  42031: (ss, ws, Gs) => {
    ss = Gs.nmd(ss);
    var us = "__lodash_hash_undefined__",
      ns = 9007199254740991,
      cs = "[object Arguments]",
      Es = "[object Boolean]",
      Ks = "[object Date]",
      bs = "[object Function]",
      os = "[object GeneratorFunction]",
      Zs = "[object Map]",
      Us = "[object Number]",
      Ps = "[object Object]",
      xs = "[object Promise]",
      qs = "[object RegExp]",
      ks = "[object Set]",
      Qs = "[object String]",
      Ms = "[object Symbol]",
      ls = "[object WeakMap]",
      Cs = "[object ArrayBuffer]",
      ms = "[object DataView]",
      gs = "[object Float32Array]",
      rs = "[object Float64Array]",
      Ds = "[object Int8Array]",
      ys = "[object Int16Array]",
      Fs = "[object Int32Array]",
      zs = "[object Uint8Array]",
      Os = "[object Uint8ClampedArray]",
      Is = "[object Uint16Array]",
      es = "[object Uint32Array]",
      Bs = /\w*$/,
      Hs = /^\[object .+?Constructor\]$/,
      Ts = /^(?:0|[1-9]\d*)$/,
      hs = {};
    hs[cs] = hs["[object Array]"] = hs[Cs] = hs[ms] = hs[Es] = hs[Ks] = hs[gs] = hs[rs] = hs[Ds] = hs[ys] = hs[Fs] = hs[Zs] = hs[Us] = hs[Ps] = hs[qs] = hs[ks] = hs[Qs] = hs[Ms] = hs[zs] = hs[Os] = hs[Is] = hs[es] = !0, hs["[object Error]"] = hs[bs] = hs[ls] = !1;
    var Ss = "object" == typeof Gs.g && Gs.g && Gs.g.Object === Object && Gs.g,
      ts = "object" == typeof self && self && self.Object === Object && self,
      Rs = Ss || ts || Function("return this")(),
      Ws = ws && !ws.nodeType && ws,
      Vs = Ws && ss && !ss.nodeType && ss,
      Ls = Vs && Vs.exports === Ws;

    function ps(ss, ws) {
      return ss.set(ws[0], ws[1]), ss
    }

    function vs(ss, ws) {
      return ss.add(ws), ss
    }

    function Ys(ss, ws, Gs, us) {
      var ns = -1,
        cs = ss ? ss.length : 0;
      for (us && cs && (Gs = ss[++ns]); ++ns < cs;) Gs = ws(Gs, ss[ns], ns, ss);
      return Gs
    }

    function as(ss) {
      var ws = !1;
      if (null != ss && "function" != typeof ss.toString) try {
        ws = !!(ss + "")
      } catch (Gs) {}
      return ws
    }

    function fs(ss) {
      var ws = -1,
        Gs = Array(ss.size);
      return ss.forEach((function(ss, us) {
        Gs[++ws] = [us, ss]
      })), Gs
    }

    function Ns(ss, ws) {
      return function(Gs) {
        return ss(ws(Gs))
      }
    }

    function Xs(ss) {
      var ws = -1,
        Gs = Array(ss.size);
      return ss.forEach((function(ss) {
        Gs[++ws] = ss
      })), Gs
    }
    var As = Array.prototype,
      ds = Function.prototype,
      is = Object.prototype,
      sw = Rs["__core-js_shared__"],
      ww = function() {
        var ss = /[^.]+$/.exec(sw && sw.keys && sw.keys.IE_PROTO || "");
        return ss ? "Symbol(src)_1." + ss : ""
      }(),
      Gw = ds.toString,
      uw = is.hasOwnProperty,
      nw = is.toString,
      Ew = RegExp("^" + Gw.call(uw).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      Jw = Ls ? Rs.oo : void 0,
      Kw = Rs.Symbol,
      jw = Rs.Uint8Array,
      bw = Ns(Object.getPrototypeOf, Object),
      ow = Object.create,
      Zw = is.propertyIsEnumerable,
      Uw = As.splice,
      Pw = Object.getOwnPropertySymbols,
      xw = Jw ? Jw.isBuffer : void 0,
      qw = Ns(Object.keys, Object),
      kw = pw(Rs, "DataView"),
      Qw = pw(Rs, "Map"),
      Mw = pw(Rs, "Promise"),
      lw = pw(Rs, "Set"),
      Cw = pw(Rs, "WeakMap"),
      mw = pw(Object, "create"),
      gw = Nw(kw),
      rw = Nw(Qw),
      Dw = Nw(Mw),
      yw = Nw(lw),
      Fw = Nw(Cw),
      zw = Kw ? Kw.prototype : void 0,
      Ow = zw ? zw.valueOf : void 0;

    function Iw(ss) {
      var ws = -1,
        Gs = ss ? ss.length : 0;
      for (this.clear(); ++ws < Gs;) {
        var us = ss[ws];
        this.set(us[0], us[1])
      }
    }

    function ew(ss) {
      var ws = -1,
        Gs = ss ? ss.length : 0;
      for (this.clear(); ++ws < Gs;) {
        var us = ss[ws];
        this.set(us[0], us[1])
      }
    }

    function Bw(ss) {
      var ws = -1,
        Gs = ss ? ss.length : 0;
      for (this.clear(); ++ws < Gs;) {
        var us = ss[ws];
        this.set(us[0], us[1])
      }
    }

    function Hw(ss) {
      this.__data__ = new ew(ss)
    }

    function Tw(ss, ws) {
      var Gs = Aw(ss) || function(ss) {
          return function(ss) {
            return function(ss) {
              return !!ss && "object" == typeof ss
            }(ss) && dw(ss)
          }(ss) && uw.call(ss, "callee") && (!Zw.call(ss, "callee") || nw.call(ss) == cs)
        }(ss) ? function(ss, ws) {
          for (var Gs = -1, us = Array(ss); ++Gs < ss;) us[Gs] = ws(Gs);
          return us
        }(ss.length, String) : [],
        us = Gs.length,
        ns = !!us;
      for (var Es in ss) !ws && !uw.call(ss, Es) || ns && ("length" == Es || aw(Es, us)) || Gs.push(Es);
      return Gs
    }

    function hw(ss, ws, Gs) {
      var us = ss[ws];
      uw.call(ss, ws) && Xw(us, Gs) && (void 0 !== Gs || ws in ss) || (ss[ws] = Gs)
    }

    function Sw(ss, ws) {
      for (var Gs = ss.length; Gs--;)
        if (Xw(ss[Gs][0], ws)) return Gs;
      return -1
    }

    function tw(ss, ws, Gs, us, ns, xs, ls) {
      var Hs;
      if (us && (Hs = xs ? us(ss, ns, xs, ls) : us(ss)), void 0 !== Hs) return Hs;
      if (!wG(ss)) return ss;
      var Ts = Aw(ss);
      if (Ts) {
        if (Hs = function(ss) {
            var ws = ss.length,
              Gs = ss.constructor(ws);
            ws && "string" == typeof ss[0] && uw.call(ss, "index") && (Gs.index = ss.index, Gs.input = ss.input);
            return Gs
          }(ss), !ws) return function(ss, ws) {
          var Gs = -1,
            us = ss.length;
          ws || (ws = Array(us));
          for (; ++Gs < us;) ws[Gs] = ss[Gs];
          return ws
        }(ss, Hs)
      } else {
        var Ss = Yw(ss),
          ts = Ss == bs || Ss == os;
        if (iw(ss)) return function(ss, ws) {
          if (ws) return ss.slice();
          var Gs = new ss.constructor(ss.length);
          return ss.copy(Gs), Gs
        }(ss, ws);
        if (Ss == Ps || Ss == cs || ts && !xs) {
          if (as(ss)) return xs ? ss : {};
          if (Hs = function(ss) {
              return "function" != typeof ss.constructor || fw(ss) ? {} : (ws = bw(ss), wG(ws) ? ow(ws) : {});
              var ws
            }(ts ? {} : ss), !ws) return function(ss, ws) {
            return Vw(ss, vw(ss), ws)
          }(ss, function(ss, ws) {
            return ss && Vw(ws, GG(ws), ss)
          }(Hs, ss))
        } else {
          if (!hs[Ss]) return xs ? ss : {};
          Hs = function(ss, ws, Gs, us) {
            var ns = ss.constructor;
            switch (ws) {
              case Cs:
                return Ww(ss);
              case Es:
              case Ks:
                return new ns(+ss);
              case ms:
                return function(ss, ws) {
                  var Gs = ws ? Ww(ss.buffer) : ss.buffer;
                  return new ss.constructor(Gs, ss.byteOffset, ss.byteLength)
                }(ss, us);
              case gs:
              case rs:
              case Ds:
              case ys:
              case Fs:
              case zs:
              case Os:
              case Is:
              case es:
                return function(ss, ws) {
                  var Gs = ws ? Ww(ss.buffer) : ss.buffer;
                  return new ss.constructor(Gs, ss.byteOffset, ss.length)
                }(ss, us);
              case Zs:
                return function(ss, ws, Gs) {
                  var us = ws ? Gs(fs(ss), !0) : fs(ss);
                  return Ys(us, ps, new ss.constructor)
                }(ss, us, Gs);
              case Us:
              case Qs:
                return new ns(ss);
              case qs:
                return function(ss) {
                  var ws = new ss.constructor(ss.source, Bs.exec(ss));
                  return ws.lastIndex = ss.lastIndex, ws
                }(ss);
              case ks:
                return function(ss, ws, Gs) {
                  var us = ws ? Gs(Xs(ss), !0) : Xs(ss);
                  return Ys(us, vs, new ss.constructor)
                }(ss, us, Gs);
              case Ms:
                return cs = ss, Ow ? Object(Ow.call(cs)) : {}
            }
            var cs
          }(ss, Ss, tw, ws)
        }
      }
      ls || (ls = new Hw);
      var Rs = ls.get(ss);
      if (Rs) return Rs;
      if (ls.set(ss, Hs), !Ts) var Ws = Gs ? function(ss) {
        return function(ss, ws, Gs) {
          var us = ws(ss);
          return Aw(ss) ? us : function(ss, ws) {
            for (var Gs = -1, us = ws.length, ns = ss.length; ++Gs < us;) ss[ns + Gs] = ws[Gs];
            return ss
          }(us, Gs(ss))
        }(ss, GG, vw)
      }(ss) : GG(ss);
      return function(ss, ws) {
        for (var Gs = -1, us = ss ? ss.length : 0; ++Gs < us && !1 !== ws(ss[Gs], Gs, ss););
      }(Ws || ss, (function(ns, cs) {
        Ws && (ns = ss[cs = ns]), hw(Hs, cs, tw(ns, ws, Gs, us, cs, ss, ls))
      })), Hs
    }

    function Rw(ss) {
      return !(!wG(ss) || (ws = ss, ww && ww in ws)) && (sG(ss) || as(ss) ? Ew : Hs).test(Nw(ss));
      var ws
    }

    function Ww(ss) {
      var ws = new ss.constructor(ss.byteLength);
      return new jw(ws).set(new jw(ss)), ws
    }

    function Vw(ss, ws, Gs, us) {
      Gs || (Gs = {});
      for (var ns = -1, cs = ws.length; ++ns < cs;) {
        var Es = ws[ns],
          Ks = us ? us(Gs[Es], ss[Es], Es, Gs, ss) : void 0;
        hw(Gs, Es, void 0 === Ks ? ss[Es] : Ks)
      }
      return Gs
    }

    function Lw(ss, ws) {
      var Gs = ss.__data__;
      return function(ss) {
        var ws = typeof ss;
        return "string" == ws || "number" == ws || "symbol" == ws || "boolean" == ws ? "__proto__" !== ss : null === ss
      }(ws) ? Gs["string" == typeof ws ? "string" : "hash"] : Gs.map
    }

    function pw(ss, ws) {
      var Gs = function(ss, ws) {
        return null == ss ? void 0 : ss[ws]
      }(ss, ws);
      return Rw(Gs) ? Gs : void 0
    }
    Iw.prototype.clear = function() {
      this.__data__ = mw ? mw(null) : {}
    }, Iw.prototype.delete = function(ss) {
      return this.has(ss) && delete this.__data__[ss]
    }, Iw.prototype.get = function(ss) {
      var ws = this.__data__;
      if (mw) {
        var Gs = ws[ss];
        return Gs === us ? void 0 : Gs
      }
      return uw.call(ws, ss) ? ws[ss] : void 0
    }, Iw.prototype.has = function(ss) {
      var ws = this.__data__;
      return mw ? void 0 !== ws[ss] : uw.call(ws, ss)
    }, Iw.prototype.set = function(ss, ws) {
      return this.__data__[ss] = mw && void 0 === ws ? us : ws, this
    }, ew.prototype.clear = function() {
      this.__data__ = []
    }, ew.prototype.delete = function(ss) {
      var ws = this.__data__,
        Gs = Sw(ws, ss);
      return !(Gs < 0) && (Gs == ws.length - 1 ? ws.pop() : Uw.call(ws, Gs, 1), !0)
    }, ew.prototype.get = function(ss) {
      var ws = this.__data__,
        Gs = Sw(ws, ss);
      return Gs < 0 ? void 0 : ws[Gs][1]
    }, ew.prototype.has = function(ss) {
      return Sw(this.__data__, ss) > -1
    }, ew.prototype.set = function(ss, ws) {
      var Gs = this.__data__,
        us = Sw(Gs, ss);
      return us < 0 ? Gs.push([ss, ws]) : Gs[us][1] = ws, this
    }, Bw.prototype.clear = function() {
      this.__data__ = {
        hash: new Iw,
        map: new(Qw || ew),
        string: new Iw
      }
    }, Bw.prototype.delete = function(ss) {
      return Lw(this, ss).delete(ss)
    }, Bw.prototype.get = function(ss) {
      return Lw(this, ss).get(ss)
    }, Bw.prototype.has = function(ss) {
      return Lw(this, ss).has(ss)
    }, Bw.prototype.set = function(ss, ws) {
      return Lw(this, ss).set(ss, ws), this
    }, Hw.prototype.clear = function() {
      this.__data__ = new ew
    }, Hw.prototype.delete = function(ss) {
      return this.__data__.delete(ss)
    }, Hw.prototype.get = function(ss) {
      return this.__data__.get(ss)
    }, Hw.prototype.has = function(ss) {
      return this.__data__.has(ss)
    }, Hw.prototype.set = function(ss, ws) {
      var Gs = this.__data__;
      if (Gs instanceof ew) {
        var us = Gs.__data__;
        if (!Qw || us.length < 199) return us.push([ss, ws]), this;
        Gs = this.__data__ = new Bw(us)
      }
      return Gs.set(ss, ws), this
    };
    var vw = Pw ? Ns(Pw, Object) : function() {
        return []
      },
      Yw = function(ss) {
        return nw.call(ss)
      };

    function aw(ss, ws) {
      return !!(ws = null == ws ? ns : ws) && ("number" == typeof ss || Ts.test(ss)) && ss > -1 && ss % 1 == 0 && ss < ws
    }

    function fw(ss) {
      var ws = ss && ss.constructor;
      return ss === ("function" == typeof ws && ws.prototype || is)
    }

    function Nw(ss) {
      if (null != ss) {
        try {
          return Gw.call(ss)
        } catch (ws) {}
        try {
          return ss + ""
        } catch (ws) {}
      }
      return ""
    }

    function Xw(ss, ws) {
      return ss === ws || ss !== ss && ws !== ws
    }(kw && Yw(new kw(new ArrayBuffer(1))) != ms || Qw && Yw(new Qw) != Zs || Mw && Yw(Mw.resolve()) != xs || lw && Yw(new lw) != ks || Cw && Yw(new Cw) != ls) && (Yw = function(ss) {
      var ws = nw.call(ss),
        Gs = ws == Ps ? ss.constructor : void 0,
        us = Gs ? Nw(Gs) : void 0;
      if (us) switch (us) {
        case gw:
          return ms;
        case rw:
          return Zs;
        case Dw:
          return xs;
        case yw:
          return ks;
        case Fw:
          return ls
      }
      return ws
    });
    var Aw = Array.isArray;

    function dw(ss) {
      return null != ss && function(ss) {
        return "number" == typeof ss && ss > -1 && ss % 1 == 0 && ss <= ns
      }(ss.length) && !sG(ss)
    }
    var iw = xw || function() {
      return !1
    };

    function sG(ss) {
      var ws = wG(ss) ? nw.call(ss) : "";
      return ws == bs || ws == os
    }

    function wG(ss) {
      var ws = typeof ss;
      return !!ss && ("object" == ws || "function" == ws)
    }

    function GG(ss) {
      return dw(ss) ? Tw(ss) : function(ss) {
        if (!fw(ss)) return qw(ss);
        var ws = [];
        for (var Gs in Object(ss)) uw.call(ss, Gs) && "constructor" != Gs && ws.push(Gs);
        return ws
      }(ss)
    }
    ss.exports = function(ss) {
      return tw(ss, !0, !0)
    }
  },
  42407: ss => {
    function ws(ss, ws, Gs) {
      for (var us = ss.length, ns = -1 / 0, cs = 1 / 0, Es = 0; Es < us; Es++) {
        var Ks = (Gs[0][Es] - ss[Es]) / ws[Es],
          bs = (Gs[1][Es] - ss[Es]) / ws[Es];
        if (Ks > bs) {
          var os = Ks;
          Ks = bs, bs = os
        }
        if (bs < ns || Ks > cs) return 1 / 0;
        Ks > ns && (ns = Ks), bs < cs && (cs = bs)
      }
      return ns > cs ? 1 / 0 : ns
    }
    ss.exports = function(ss, Gs, us, ns) {
      var cs = ws(Gs, us, ns);
      if (cs === 1 / 0) ss = null;
      else {
        ss = ss || [];
        for (var Es = 0; Es < Gs.length; Es++) ss[Es] = Gs[Es] + us[Es] * cs
      }
      return ss
    }, ss.exports.oU = ws
  },
  41710: (ss, ws, Gs) => {
    var us = Gs(41718);

    function ns(ss) {
      for (var ws, Gs, ns = 0, cs = ss.length, Es = 0; Es < ss.length;) {
        for (ws = ss[Es], Gs = 0; Es < cs && ss[Es] === ws;) ++Es, ++Gs;
        ns += us.log2(Gs) / 7 | 0, ns += us.log2(ws >>> 0) / 7 | 0, ns += 2
      }
      return ns
    }
    ws.size = ns, ws.encode = function(ss, ws) {
      ws || (ws = new Uint8Array(ns(ss)));
      for (var Gs, us, cs = 0, Es = ws.length, Ks = 0; Ks < ss.length;) {
        for (Gs = ss[Ks], us = 0; Ks < ss.length && ss[Ks] === Gs;) ++Ks, ++us;
        for (; cs < Es && us >= 128;) ws[cs++] = 128 + (127 & us), us >>>= 7;
        if (cs >= Es) throw new Error("RLE buffer overflow");
        for (ws[cs++] = us, Gs >>>= 0; cs < Es && Gs >= 128;) ws[cs++] = 128 + (127 & Gs), Gs >>>= 7;
        if (cs >= Es) throw new Error("RLE buffer overflow");
        ws[cs++] = Gs
      }
      return ws
    }, ws.decode = function(ss, ws) {
      for (var Gs, us, ns, cs, Es = ws.length, Ks = ss.length, bs = 0, os = 0; os < Ks;) {
        for (Gs = 0, us = 0; os < Ks && ss[os] >= 128;) Gs += (127 & ss[os++]) << us, us += 7;
        if (Gs += ss[os++] << us, os >= Ks) throw new Error("RLE buffer underrun");
        if (bs + Gs > Es) throw new Error("Chunk buffer overflow");
        for (ns = 0, us = 0; os < Ks && ss[os] >= 128;) ns += (127 & ss[os++]) << us, us += 7;
        if (os >= Ks) throw new Error("RLE buffer underrun");
        for (ns += ss[os++] << us, cs = 0; cs < Gs; ++cs) ws[bs++] = ns
      }
      return ws
    }
  },
  41718: (ss, ws) => {
    function Gs(ss) {
      var ws = 32;
      return (ss &= -ss) && ws--, 65535 & ss && (ws -= 16), 16711935 & ss && (ws -= 8), 252645135 & ss && (ws -= 4), 858993459 & ss && (ws -= 2), 1431655765 & ss && (ws -= 1), ws
    }
    ws.INT_BITS = 32, ws.INT_MAX = 2147483647, ws.INT_MIN = -1 << 31, ws.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, ws.abs = function(ss) {
      var ws = ss >> 31;
      return (ss ^ ws) - ws
    }, ws.min = function(ss, ws) {
      return ws ^ (ss ^ ws) & -(ss < ws)
    }, ws.max = function(ss, ws) {
      return ss ^ (ss ^ ws) & -(ss < ws)
    }, ws.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, ws.log2 = function(ss) {
      var ws, Gs;
      return ws = (ss > 65535) << 4, ws |= Gs = ((ss >>>= ws) > 255) << 3, ws |= Gs = ((ss >>>= Gs) > 15) << 2, (ws |= Gs = ((ss >>>= Gs) > 3) << 1) | (ss >>>= Gs) >> 1
    }, ws.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, ws.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, ws.countTrailingZeros = Gs, ws.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, ws.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, ws.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var us = new Array(256);
    ! function(ss) {
      for (var ws = 0; ws < 256; ++ws) {
        var Gs = ws,
          us = ws,
          ns = 7;
        for (Gs >>>= 1; Gs; Gs >>>= 1) us <<= 1, us |= 1 & Gs, --ns;
        ss[ws] = us << ns & 255
      }
    }(us), ws.reverse = function(ss) {
      return us[255 & ss] << 24 | us[ss >>> 8 & 255] << 16 | us[ss >>> 16 & 255] << 8 | us[ss >>> 24 & 255]
    }, ws.interleave2 = function(ss, ws) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (ws = 1431655765 & ((ws = 858993459 & ((ws = 252645135 & ((ws = 16711935 & ((ws &= 65535) | ws << 8)) | ws << 4)) | ws << 2)) | ws << 1)) << 1
    }, ws.deinterleave2 = function(ss, ws) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> ws & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, ws.interleave3 = function(ss, ws, Gs) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (ws = 1227133513 & ((ws = 3272356035 & ((ws = 251719695 & ((ws = 4278190335 & ((ws &= 1023) | ws << 16)) | ws << 8)) | ws << 4)) | ws << 2)) << 1) | (Gs = 1227133513 & ((Gs = 3272356035 & ((Gs = 251719695 & ((Gs = 4278190335 & ((Gs &= 1023) | Gs << 16)) | Gs << 8)) | Gs << 4)) | Gs << 2)) << 2
    }, ws.deinterleave3 = function(ss, ws) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> ws & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, ws.nextCombination = function(ss) {
      var ws = ss | ss - 1;
      return ws + 1 | (~ws & -~ws) - 1 >>> Gs(ss) + 1
    }
  },
  41189: (ss, ws, Gs) => {
    Gs.d(ws, {
      Color3: () => us.d,
      d: () => us.e
    });
    var us = Gs(41193);
    (0, us.i)()
  },
  41738: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(41747);
    class ns {
      static GetPlanes(ss) {
        const ws = [];
        for (let Gs = 0; Gs < 6; Gs++) ws.push(new us.e(0, 0, 0, 0));
        return ns.GetPlanesToRef(ss, ws), ws
      }
      static GetNearPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] + Gs[2], ws.normal.y = Gs[7] + Gs[6], ws.normal.z = Gs[11] + Gs[10], ws.d = Gs[15] + Gs[14], ws.normalize()
      }
      static GetFarPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] - Gs[2], ws.normal.y = Gs[7] - Gs[6], ws.normal.z = Gs[11] - Gs[10], ws.d = Gs[15] - Gs[14], ws.normalize()
      }
      static GetLeftPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] + Gs[0], ws.normal.y = Gs[7] + Gs[4], ws.normal.z = Gs[11] + Gs[8], ws.d = Gs[15] + Gs[12], ws.normalize()
      }
      static GetRightPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] - Gs[0], ws.normal.y = Gs[7] - Gs[4], ws.normal.z = Gs[11] - Gs[8], ws.d = Gs[15] - Gs[12], ws.normalize()
      }
      static GetTopPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] - Gs[1], ws.normal.y = Gs[7] - Gs[5], ws.normal.z = Gs[11] - Gs[9], ws.d = Gs[15] - Gs[13], ws.normalize()
      }
      static GetBottomPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] + Gs[1], ws.normal.y = Gs[7] + Gs[5], ws.normal.z = Gs[11] + Gs[9], ws.d = Gs[15] + Gs[13], ws.normalize()
      }
      static GetPlanesToRef(ss, ws) {
        ns.GetNearPlaneToRef(ss, ws[0]), ns.GetFarPlaneToRef(ss, ws[1]), ns.GetLeftPlaneToRef(ss, ws[2]), ns.GetRightPlaneToRef(ss, ws[3]), ns.GetTopPlaneToRef(ss, ws[4]), ns.GetBottomPlaneToRef(ss, ws[5])
      }
      static IsPointInFrustum(ss, ws) {
        for (let Gs = 0; Gs < 6; Gs++)
          if (ws[Gs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  41747: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns
    });
    var us = Gs(41092);
    class ns {
      constructor(ss, ws, Gs, ns) {
        this.normal = new us.o(ss, ws, Gs), this.d = ns
      }
      MJs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new ns(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let ws = 0;
        return 0 !== ss && (ws = 1 / ss), this.normal.x *= ws, this.normal.y *= ws, this.normal.z *= ws, this.d *= ws, this
      }
      transform(ss) {
        const ws = ns._TmpMatrix;
        ss.invertToRef(ws);
        const Gs = ws.m,
          us = this.normal.x,
          cs = this.normal.y,
          Es = this.normal.z,
          Ks = this.d,
          bs = us * Gs[0] + cs * Gs[1] + Es * Gs[2] + Ks * Gs[3],
          os = us * Gs[4] + cs * Gs[5] + Es * Gs[6] + Ks * Gs[7],
          Zs = us * Gs[8] + cs * Gs[9] + Es * Gs[10] + Ks * Gs[11],
          Us = us * Gs[12] + cs * Gs[13] + Es * Gs[14] + Ks * Gs[15];
        return new ns(bs, os, Zs, Us)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, ws, Gs) {
        const us = ws.x - ss.x,
          ns = ws.y - ss.y,
          cs = ws.z - ss.z,
          Es = Gs.x - ss.x,
          Ks = Gs.y - ss.y,
          bs = Gs.z - ss.z,
          os = ns * bs - cs * Ks,
          Zs = cs * Es - us * bs,
          Us = us * Ks - ns * Es,
          Ps = Math.sqrt(os * os + Zs * Zs + Us * Us);
        let xs;
        return xs = 0 !== Ps ? 1 / Ps : 0, this.normal.x = os * xs, this.normal.y = Zs * xs, this.normal.z = Us * xs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, ws) {
        return us.o.Dot(this.normal, ss) <= ws
      }
      signedDistanceTo(ss) {
        return us.o.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new ns(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, ws, Gs) {
        const us = new ns(0, 0, 0, 0);
        return us.copyFromPoints(ss, ws, Gs), us
      }
      static FromPositionAndNormal(ss, ws) {
        const Gs = new ns(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, ws, Gs)
      }
      static FromPositionAndNormalToRef(ss, ws, Gs) {
        return Gs.normal.iW(ws), Gs.normal.normalize(), Gs.d = -ss.dot(Gs.normal), Gs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, ws, Gs) {
        const ns = -(ws.x * ss.x + ws.y * ss.y + ws.z * ss.z);
        return us.o.Dot(Gs, ws) + ns
      }
    }
    ns._TmpMatrix = us.d.Identity()
  },
  41090: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      Matrix: () => us.d,
      Quaternion: () => us.g,
      RegisterMathVector: () => us.j,
      TmpVectors: () => us.l,
      Vector2: () => us.m,
      AP: () => us.o,
      Vector4: () => us.s
    });
    var us = Gs(41092);
    (0, us.j)()
  },
  42067: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    class us {
      constructor(ss, ws, Gs, us) {
        this.x = ss, this.y = ws, this.width = Gs, this.height = us
      }
      toGlobal(ss, ws) {
        return new us(this.x * ss, this.y * ws, this.width * ss, this.height * ws)
      }
      toGlobalToRef(ss, ws, Gs) {
        return Gs.x = this.x * ss, Gs.y = this.y * ws, Gs.width = this.width * ss, Gs.height = this.height * ws, this
      }
      clone() {
        return new us(this.x, this.y, this.width, this.height)
      }
    }
  },
  41901: (ss, ws, Gs) => {
    function us() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const ws = 16 * Math.random() | 0;
        return ("x" === ss ? ws : 3 & ws | 8).toString(16)
      }))
    }
    Gs.d(ws, {
      e: () => us
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);