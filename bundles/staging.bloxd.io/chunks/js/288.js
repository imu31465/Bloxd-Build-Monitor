/*! For license information please see d74n7s.288.cde0b62f.chunk.js.LICENSE.txt */
export const id = 288;
export const ids = [288, 295];
export const modules = {
  41543: ss => {
    ss.exports = function(ss) {
      return null != ss && null != ss.constructor && "function" === typeof ss.constructor.isBuffer && ss.constructor.isBuffer(ss)
    }
  },
  41531: (ss, ds, xs) => {
    var fs = xs(41533),
      Bs = xs(41541),
      Gs = xs(41543);
    xs.g.__TYPEDARRAY_POOL || (xs.g.__TYPEDARRAY_POOL = {
      UINT8: Bs([32, 0]),
      UINT16: Bs([32, 0]),
      UINT32: Bs([32, 0]),
      INT8: Bs([32, 0]),
      INT16: Bs([32, 0]),
      INT32: Bs([32, 0]),
      FLOAT: Bs([32, 0]),
      DOUBLE: Bs([32, 0]),
      DATA: Bs([32, 0]),
      UINT8C: Bs([32, 0]),
      BUFFER: Bs([32, 0])
    });
    var Ys = "undefined" !== typeof Uint8ClampedArray,
      Xs = xs.g.__TYPEDARRAY_POOL;
    Xs.UINT8C || (Xs.UINT8C = Bs([32, 0])), Xs.BUFFER || (Xs.BUFFER = Bs([32, 0]));
    var rs = Xs.DATA,
      Es = Xs.BUFFER;

    function qs(ss) {
      if (ss) {
        var ds = ss.length || ss.byteLength,
          xs = fs.log2(ds);
        rs[xs].push(ss)
      }
    }

    function Ns(ss) {
      ss = fs.nextPow2(ss);
      var ds = fs.log2(ss),
        xs = rs[ds];
      return xs.length > 0 ? xs.pop() : new ArrayBuffer(ss)
    }

    function Ks(ss) {
      return new Uint8Array(Ns(ss), 0, ss)
    }

    function ws(ss) {
      return new Uint16Array(Ns(2 * ss), 0, ss)
    }

    function Ls(ss) {
      return new Uint32Array(Ns(4 * ss), 0, ss)
    }

    function Vs(ss) {
      return new Int8Array(Ns(ss), 0, ss)
    }

    function Fs(ss) {
      return new Int16Array(Ns(2 * ss), 0, ss)
    }

    function is(ss) {
      return new Int32Array(Ns(4 * ss), 0, ss)
    }

    function Os(ss) {
      return new Float32Array(Ns(4 * ss), 0, ss)
    }

    function ps(ss) {
      return new Float64Array(Ns(8 * ss), 0, ss)
    }

    function us(ss) {
      return Ys ? new Uint8ClampedArray(Ns(ss), 0, ss) : Ks(ss)
    }

    function gs(ss) {
      return new DataView(Ns(ss), 0, ss)
    }
    ds.free = function(ss) {
      if (Gs(ss)) Es[fs.log2(ss.length)].push(ss);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(ss) && (ss = ss.buffer), !ss) return;
        var ds = ss.length || ss.byteLength,
          xs = 0 | fs.log2(ds);
        rs[xs].push(ss)
      }
    }, ds.freeUint8 = ds.freeUint16 = ds.freeUint32 = ds.freeInt8 = ds.freeInt16 = ds.freeInt32 = ds.freeFloat32 = ds.freeFloat = ds.freeFloat64 = ds.freeDouble = ds.freeUint8Clamped = ds.freeDataView = function(ss) {
      qs(ss.buffer)
    }, ds.freeArrayBuffer = qs, ds.freeBuffer = function(ss) {
      Es[fs.log2(ss.length)].push(ss)
    }, ds.malloc = function(ss, ds) {
      if (void 0 === ds || "arraybuffer" === ds) return Ns(ss);
      switch (ds) {
        case "uint8":
          return Ks(ss);
        case "uint16":
          return ws(ss);
        case "uint32":
          return Ls(ss);
        case "int8":
          return Vs(ss);
        case "int16":
          return Fs(ss);
        case "int32":
          return is(ss);
        case "float":
        case "float32":
          return Os(ss);
        case "double":
        case "float64":
          return ps(ss);
        case "uint8_clamped":
          return us(ss);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return gs(ss);
        default:
          return null
      }
      return null
    }, ds.mallocArrayBuffer = Ns, ds.mallocUint8 = Ks, ds.mallocUint16 = ws, ds.mallocUint32 = Ls, ds.mallocInt8 = Vs, ds.mallocInt16 = Fs, ds.mallocInt32 = is, ds.mallocFloat32 = ds.mallocFloat = Os, ds.mallocFloat64 = ds.mallocDouble = ps, ds.mallocUint8Clamped = us, ds.mallocDataView = gs, ds.clearCache = function() {
      for (var ss = 0; ss < 32; ++ss) Xs.UINT8[ss].length = 0, Xs.UINT16[ss].length = 0, Xs.UINT32[ss].length = 0, Xs.INT8[ss].length = 0, Xs.INT16[ss].length = 0, Xs.INT32[ss].length = 0, Xs.FLOAT[ss].length = 0, Xs.DOUBLE[ss].length = 0, Xs.UINT8C[ss].length = 0, rs[ss].length = 0, Es[ss].length = 0
    }
  },
  41533: (ss, ds) => {
    function xs(ss) {
      var ds = 32;
      return (ss &= -ss) && ds--, 65535 & ss && (ds -= 16), 16711935 & ss && (ds -= 8), 252645135 & ss && (ds -= 4), 858993459 & ss && (ds -= 2), 1431655765 & ss && (ds -= 1), ds
    }
    ds.INT_BITS = 32, ds.INT_MAX = 2147483647, ds.INT_MIN = -1 << 31, ds.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, ds.abs = function(ss) {
      var ds = ss >> 31;
      return (ss ^ ds) - ds
    }, ds.min = function(ss, ds) {
      return ds ^ (ss ^ ds) & -(ss < ds)
    }, ds.max = function(ss, ds) {
      return ss ^ (ss ^ ds) & -(ss < ds)
    }, ds.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, ds.log2 = function(ss) {
      var ds, xs;
      return ds = (ss > 65535) << 4, ds |= xs = ((ss >>>= ds) > 255) << 3, ds |= xs = ((ss >>>= xs) > 15) << 2, (ds |= xs = ((ss >>>= xs) > 3) << 1) | (ss >>>= xs) >> 1
    }, ds.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, ds.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, ds.countTrailingZeros = xs, ds.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, ds.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, ds.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var fs = new Array(256);
    ! function(ss) {
      for (var ds = 0; ds < 256; ++ds) {
        var xs = ds,
          fs = ds,
          Bs = 7;
        for (xs >>>= 1; xs; xs >>>= 1) fs <<= 1, fs |= 1 & xs, --Bs;
        ss[ds] = fs << Bs & 255
      }
    }(fs), ds.reverse = function(ss) {
      return fs[255 & ss] << 24 | fs[ss >>> 8 & 255] << 16 | fs[ss >>> 16 & 255] << 8 | fs[ss >>> 24 & 255]
    }, ds.interleave2 = function(ss, ds) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (ds = 1431655765 & ((ds = 858993459 & ((ds = 252645135 & ((ds = 16711935 & ((ds &= 65535) | ds << 8)) | ds << 4)) | ds << 2)) | ds << 1)) << 1
    }, ds.deinterleave2 = function(ss, ds) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> ds & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, ds.interleave3 = function(ss, ds, xs) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (ds = 1227133513 & ((ds = 3272356035 & ((ds = 251719695 & ((ds = 4278190335 & ((ds &= 1023) | ds << 16)) | ds << 8)) | ds << 4)) | ds << 2)) << 1) | (xs = 1227133513 & ((xs = 3272356035 & ((xs = 251719695 & ((xs = 4278190335 & ((xs &= 1023) | xs << 16)) | xs << 8)) | xs << 4)) | xs << 2)) << 2
    }, ds.deinterleave3 = function(ss, ds) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> ds & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, ds.nextCombination = function(ss) {
      var ds = ss | ss - 1;
      return ds + 1 | (~ds & -~ds) - 1 >>> xs(ss) + 1
    }
  },
  41526: (ss, ds, xs) => {
    ss.exports = function(ss, ds, xs) {
      switch (arguments.length) {
        case 1:
          return fs = [], Es(Bs = ss, Bs, qs, !0), fs;
        case 2:
          return "function" === typeof ds ? Es(ss, ss, ds, !0) : function(ss, ds) {
            return fs = [], Es(ss, ds, qs, !1), fs
          }(ss, ds);
        case 3:
          return Es(ss, ds, xs, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var Bs
    };
    var fs, Bs = xs(41531),
      Gs = xs(41550),
      Ys = xs(41560);

    function Xs(ss, ds) {
      for (var xs = 0; xs < ss; ++xs)
        if (!(ds[xs] <= ds[xs + ss])) return !0;
      return !1
    }

    function rs(ss, ds, xs, fs) {
      for (var Bs = 0, Gs = 0, Ys = 0, rs = ss.length; Ys < rs; ++Ys) {
        var Es = ss[Ys];
        if (!Xs(ds, Es)) {
          for (var qs = 0; qs < 2 * ds; ++qs) xs[Bs++] = Es[qs];
          fs[Gs++] = Ys
        }
      }
      return Gs
    }

    function Es(ss, ds, xs, fs) {
      var Xs = ss.length,
        Es = ds.length;
      if (!(Xs <= 0 || Es <= 0)) {
        var qs = ss[0].length >>> 1;
        if (!(qs <= 0)) {
          var Ns, Ks = Bs.mallocDouble(2 * qs * Xs),
            ws = Bs.mallocInt32(Xs);
          if ((Xs = rs(ss, qs, Ks, ws)) > 0) {
            if (1 === qs && fs) Gs.init(Xs), Ns = Gs.sweepComplete(qs, xs, 0, Xs, Ks, ws, 0, Xs, Ks, ws);
            else {
              var Ls = Bs.mallocDouble(2 * qs * Es),
                Vs = Bs.mallocInt32(Es);
              (Es = rs(ds, qs, Ls, Vs)) > 0 && (Gs.init(Xs + Es), Ns = 1 === qs ? Gs.sweepBipartite(qs, xs, 0, Xs, Ks, ws, 0, Es, Ls, Vs) : Ys(qs, xs, fs, Xs, Ks, ws, Es, Ls, Vs), Bs.free(Ls), Bs.free(Vs))
            }
            Bs.free(Ks), Bs.free(ws)
          }
          return Ns
        }
      }
    }

    function qs(ss, ds) {
      fs.push([ss, ds])
    }
  },
  41568: (ss, ds) => {
    var xs = "d",
      fs = "ax",
      Bs = "fp",
      Gs = "es",
      Ys = "rs",
      Xs = "re",
      rs = "rb",
      Es = "bs",
      qs = "be",
      Ns = "bb",
      Ks = [xs, fs, "vv", Ys, Xs, rs, "ri", Es, qs, Ns, "bi"];

    function ws(ss) {
      var ds = "bruteForce" + (ss ? "Full" : "Partial"),
        fs = [],
        Ys = Ks.slice();
      ss || Ys.splice(3, 0, Bs);
      var Xs = ["function " + ds + "(" + Ys.join() + "){"];

      function rs(ds, Bs) {
        var Ys = function(ss, ds, fs) {
          var Bs = "bruteForce" + (ss ? "Red" : "Blue") + (ds ? "Flip" : "") + (fs ? "Full" : ""),
            Ys = ["function ", Bs, "(", Ks.join(), "){", "var ", Gs, "=2*", xs, ";"],
            Xs = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            rs = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (fs ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return ss ? Ys.push(Xs, "Q", ":", rs) : Ys.push(rs, "Q", ":", Xs), fs ? Ys.push("if(y1<x0||x1<y0)continue;") : ds ? Ys.push("if(y0<=x0||x1<y0)continue;") : Ys.push("if(y0<x0||x1<y0)continue;"), Ys.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), ds ? Ys.push("yi,xi") : Ys.push("xi,yi"), Ys.push(");if(rv!==void 0)return rv;}}}"), {
            name: Bs,
            code: Ys.join("")
          }
        }(ds, Bs, ss);
        fs.push(Ys.code), Xs.push("return " + Ys.name + "(" + Ks.join() + ");")
      }
      Xs.push("if(re-rs>be-bs){"), ss ? (rs(!0, !1), Xs.push("}else{"), rs(!1, !1)) : (Xs.push("if(fp){"), rs(!0, !0), Xs.push("}else{"), rs(!0, !1), Xs.push("}}else{if(fp){"), rs(!1, !0), Xs.push("}else{"), rs(!1, !1), Xs.push("}")), Xs.push("}}return " + ds);
      var Es = fs.join("") + Xs.join("");
      return new Function(Es)()
    }
    ds.partial = ws(!1), ds.full = ws(!0)
  },
  41560: (ss, ds, xs) => {
    ss.exports = function(ss, ds, xs, Gs, qs, cs, Hs, vs, Us) {
      ! function(ss, ds) {
        var xs = 8 * Bs.log2(ds + 1) * (ss + 1) | 0,
          Gs = Bs.nextPow2(us * xs);
        es.length < Gs && (fs.free(es), es = fs.mallocInt32(Gs));
        var Ys = Bs.nextPow2(gs * xs);
        Rs.length < Ys && (fs.free(Rs), Rs = fs.mallocDouble(Ys))
      }(ss, Gs + Hs);
      var Ts, ys = 0,
        Zs = 2 * ss;
      Ss(ys++, 0, 0, Gs, 0, Hs, xs ? 16 : 0, -1 / 0, 1 / 0), xs || Ss(ys++, 0, 0, Hs, 0, Gs, 1, -1 / 0, 1 / 0);
      for (; ys > 0;) {
        var Cs = (ys -= 1) * us,
          As = es[Cs],
          zs = es[Cs + 1],
          as = es[Cs + 2],
          ls = es[Cs + 3],
          os = es[Cs + 4],
          ms = es[Cs + 5],
          Is = ys * gs,
          Qs = Rs[Is],
          ks = Rs[Is + 1],
          Ps = 1 & ms,
          ns = !!(16 & ms),
          Ms = qs,
          ts = cs,
          hs = vs,
          Ds = Us;
        if (Ps && (Ms = vs, ts = Us, hs = qs, Ds = cs), !(2 & ms && zs >= (as = Fs(ss, As, zs, as, Ms, ts, ks))) && !(4 & ms && (zs = is(ss, As, zs, as, Ms, ts, Qs)) >= as)) {
          var sj = as - zs,
            jj = os - ls;
          if (ns) {
            if (ss * sj * (sj + jj) < ws) {
              if (void 0 !== (Ts = rs.scanComplete(ss, As, ds, zs, as, Ms, ts, ls, os, hs, Ds))) return Ts;
              continue
            }
          } else {
            if (ss * Math.min(sj, jj) < Ns) {
              if (void 0 !== (Ts = Ys(ss, As, ds, Ps, zs, as, Ms, ts, ls, os, hs, Ds))) return Ts;
              continue
            }
            if (ss * sj * jj < Ks) {
              if (void 0 !== (Ts = rs.scanBipartite(ss, As, ds, Ps, zs, as, Ms, ts, ls, os, hs, Ds))) return Ts;
              continue
            }
          }
          var dj = Ls(ss, As, zs, as, Ms, ts, Qs, ks);
          if (zs < dj)
            if (ss * (dj - zs) < Ns) {
              if (void 0 !== (Ts = Xs(ss, As + 1, ds, zs, dj, Ms, ts, ls, os, hs, Ds))) return Ts
            } else if (As === ss - 2) {
            if (void 0 !== (Ts = Ps ? rs.sweepBipartite(ss, ds, ls, os, hs, Ds, zs, dj, Ms, ts) : rs.sweepBipartite(ss, ds, zs, dj, Ms, ts, ls, os, hs, Ds))) return Ts
          } else Ss(ys++, As + 1, zs, dj, ls, os, Ps, -1 / 0, 1 / 0), Ss(ys++, As + 1, ls, os, zs, dj, 1 ^ Ps, -1 / 0, 1 / 0);
          if (dj < as) {
            var xj = Es(ss, As, ls, os, hs, Ds),
              fj = hs[Zs * xj + As],
              Jj = Vs(ss, As, xj, os, hs, Ds, fj);
            if (Jj < os && Ss(ys++, As, dj, as, Jj, os, (4 | Ps) + (ns ? 16 : 0), fj, ks), ls < xj && Ss(ys++, As, dj, as, ls, xj, (2 | Ps) + (ns ? 16 : 0), Qs, fj), xj + 1 === Jj) {
              if (void 0 !== (Ts = ns ? Ws(ss, As, ds, dj, as, Ms, ts, xj, hs, Ds[xj]) : bs(ss, As, ds, Ps, dj, as, Ms, ts, xj, hs, Ds[xj]))) return Ts
            } else if (xj < Jj) {
              var Bj;
              if (ns) {
                if (dj < (Bj = Os(ss, As, dj, as, Ms, ts, fj))) {
                  var Gj = Vs(ss, As, dj, Bj, Ms, ts, fj);
                  if (As === ss - 2) {
                    if (dj < Gj && void 0 !== (Ts = rs.sweepComplete(ss, ds, dj, Gj, Ms, ts, xj, Jj, hs, Ds))) return Ts;
                    if (Gj < Bj && void 0 !== (Ts = rs.sweepBipartite(ss, ds, Gj, Bj, Ms, ts, xj, Jj, hs, Ds))) return Ts
                  } else dj < Gj && Ss(ys++, As + 1, dj, Gj, xj, Jj, 16, -1 / 0, 1 / 0), Gj < Bj && (Ss(ys++, As + 1, Gj, Bj, xj, Jj, 0, -1 / 0, 1 / 0), Ss(ys++, As + 1, xj, Jj, Gj, Bj, 1, -1 / 0, 1 / 0))
                }
              } else dj < (Bj = Ps ? ps(ss, As, dj, as, Ms, ts, fj) : Os(ss, As, dj, as, Ms, ts, fj)) && (As === ss - 2 ? Ts = Ps ? rs.sweepBipartite(ss, ds, xj, Jj, hs, Ds, dj, Bj, Ms, ts) : rs.sweepBipartite(ss, ds, dj, Bj, Ms, ts, xj, Jj, hs, Ds) : (Ss(ys++, As + 1, dj, Bj, xj, Jj, Ps, -1 / 0, 1 / 0), Ss(ys++, As + 1, xj, Jj, dj, Bj, 1 ^ Ps, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var fs = xs(41531),
      Bs = xs(41533),
      Gs = xs(41568),
      Ys = Gs.partial,
      Xs = Gs.full,
      rs = xs(41550),
      Es = xs(41572),
      qs = xs(41578),
      Ns = 128,
      Ks = 1 << 22,
      ws = 1 << 22,
      Ls = qs("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      Vs = qs("lo===p0", ["p0"]),
      Fs = qs("lo<p0", ["p0"]),
      is = qs("hi<=p0", ["p0"]),
      Os = qs("lo<=p0&&p0<=hi", ["p0"]),
      ps = qs("lo<p0&&p0<=hi", ["p0"]),
      us = 6,
      gs = 2,
      es = fs.mallocInt32(1024),
      Rs = fs.mallocDouble(1024);

    function Ss(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
      var Es = us * ss;
      es[Es] = ds, es[Es + 1] = xs, es[Es + 2] = fs, es[Es + 3] = Bs, es[Es + 4] = Gs, es[Es + 5] = Ys;
      var qs = gs * ss;
      Rs[qs] = Xs, Rs[qs + 1] = rs
    }

    function bs(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
      var Ns = 2 * ss,
        Ks = rs * Ns,
        ws = Es[Ks + ds];
      ss: for (var Ls = Bs, Vs = Bs * Ns; Ls < Gs; ++Ls, Vs += Ns) {
        var Fs = Ys[Vs + ds],
          is = Ys[Vs + ds + ss];
        if (!(ws < Fs || is < ws) && (!fs || ws !== Fs)) {
          for (var Os, ps = Xs[Ls], us = ds + 1; us < ss; ++us) {
            Fs = Ys[Vs + us], is = Ys[Vs + us + ss];
            var gs = Es[Ks + us],
              es = Es[Ks + us + ss];
            if (is < gs || es < Fs) continue ss
          }
          if (void 0 !== (Os = fs ? xs(qs, ps) : xs(ps, qs))) return Os
        }
      }
    }

    function Ws(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
      var qs = 2 * ss,
        Ns = Xs * qs,
        Ks = rs[Ns + ds];
      ss: for (var ws = fs, Ls = fs * qs; ws < Bs; ++ws, Ls += qs) {
        var Vs = Ys[ws];
        if (Vs !== Es) {
          var Fs = Gs[Ls + ds],
            is = Gs[Ls + ds + ss];
          if (!(Ks < Fs || is < Ks)) {
            for (var Os = ds + 1; Os < ss; ++Os) {
              Fs = Gs[Ls + Os], is = Gs[Ls + Os + ss];
              var ps = rs[Ns + Os],
                us = rs[Ns + Os + ss];
              if (is < ps || us < Fs) continue ss
            }
            var gs = xs(Vs, Es);
            if (void 0 !== gs) return gs
          }
        }
      }
    }
  },
  41572: (ss, ds, xs) => {
    ss.exports = function(ss, ds, xs, Ys, Xs, rs) {
      if (Ys <= xs + 1) return xs;
      var Es = xs,
        qs = Ys,
        Ns = Ys + xs >>> 1,
        Ks = 2 * ss,
        ws = Ns,
        Ls = Xs[Ks * Ns + ds];
      for (; Es < qs;) {
        if (qs - Es < Bs) {
          Gs(ss, ds, Es, qs, Xs, rs), Ls = Xs[Ks * Ns + ds];
          break
        }
        var Vs = qs - Es,
          Fs = Math.random() * Vs + Es | 0,
          is = Xs[Ks * Fs + ds],
          Os = Math.random() * Vs + Es | 0,
          ps = Xs[Ks * Os + ds],
          us = Math.random() * Vs + Es | 0,
          gs = Xs[Ks * us + ds];
        is <= ps ? gs >= ps ? (ws = Os, Ls = ps) : is >= gs ? (ws = Fs, Ls = is) : (ws = us, Ls = gs) : ps >= gs ? (ws = Os, Ls = ps) : gs >= is ? (ws = Fs, Ls = is) : (ws = us, Ls = gs);
        for (var es = Ks * (qs - 1), Rs = Ks * ws, Ss = 0; Ss < Ks; ++Ss, ++es, ++Rs) {
          var bs = Xs[es];
          Xs[es] = Xs[Rs], Xs[Rs] = bs
        }
        var Ws = rs[qs - 1];
        rs[qs - 1] = rs[ws], rs[ws] = Ws;
        for (es = Ks * (qs - 1), Rs = Ks * (ws = fs(ss, ds, Es, qs - 1, Xs, rs, Ls)), Ss = 0; Ss < Ks; ++Ss, ++es, ++Rs) {
          bs = Xs[es];
          Xs[es] = Xs[Rs], Xs[Rs] = bs
        }
        Ws = rs[qs - 1];
        if (rs[qs - 1] = rs[ws], rs[ws] = Ws, Ns < ws) {
          for (qs = ws - 1; Es < qs && Xs[Ks * (qs - 1) + ds] === Ls;) qs -= 1;
          qs += 1
        } else {
          if (!(ws < Ns)) break;
          for (Es = ws + 1; Es < qs && Xs[Ks * Es + ds] === Ls;) Es += 1
        }
      }
      return fs(ss, ds, xs, Ns, Xs, rs, Xs[Ks * Ns + ds])
    };
    var fs = xs(41578)("lo<p0", ["p0"]),
      Bs = 8;

    function Gs(ss, ds, xs, fs, Bs, Gs) {
      for (var Ys = 2 * ss, Xs = Ys * (xs + 1) + ds, rs = xs + 1; rs < fs; ++rs, Xs += Ys)
        for (var Es = Bs[Xs], qs = rs, Ns = Ys * (rs - 1); qs > xs && Bs[Ns + ds] > Es; --qs, Ns -= Ys) {
          for (var Ks = Ns, ws = Ns + Ys, Ls = 0; Ls < Ys; ++Ls, ++Ks, ++ws) {
            var Vs = Bs[Ks];
            Bs[Ks] = Bs[ws], Bs[ws] = Vs
          }
          var Fs = Gs[qs];
          Gs[qs] = Gs[qs - 1], Gs[qs - 1] = Fs
        }
    }
  },
  41578: ss => {
    ss.exports = function(ss, xs) {
      var fs = "abcdef".split("").concat(xs),
        Bs = [];
      ss.indexOf("lo") >= 0 && Bs.push("lo=e[k+n]");
      ss.indexOf("hi") >= 0 && Bs.push("hi=e[k+o]");
      return fs.push(ds.replace("_", Bs.join()).replace("$", ss)), Function.apply(void 0, fs)
    };
    var ds = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  41558: ss => {
    ss.exports = function(ss, fs) {
      fs <= 4 * ds ? xs(0, fs - 1, ss) : Es(0, fs - 1, ss)
    };
    var ds = 32;

    function xs(ss, ds, xs) {
      for (var fs = 2 * (ss + 1), Bs = ss + 1; Bs <= ds; ++Bs) {
        for (var Gs = xs[fs++], Ys = xs[fs++], Xs = Bs, rs = fs - 2; Xs-- > ss;) {
          var Es = xs[rs - 2],
            qs = xs[rs - 1];
          if (Es < Gs) break;
          if (Es === Gs && qs < Ys) break;
          xs[rs] = Es, xs[rs + 1] = qs, rs -= 2
        }
        xs[rs] = Gs, xs[rs + 1] = Ys
      }
    }

    function fs(ss, ds, xs) {
      ds *= 2;
      var fs = xs[ss *= 2],
        Bs = xs[ss + 1];
      xs[ss] = xs[ds], xs[ss + 1] = xs[ds + 1], xs[ds] = fs, xs[ds + 1] = Bs
    }

    function Bs(ss, ds, xs) {
      ds *= 2, xs[ss *= 2] = xs[ds], xs[ss + 1] = xs[ds + 1]
    }

    function Gs(ss, ds, xs, fs) {
      ds *= 2, xs *= 2;
      var Bs = fs[ss *= 2],
        Gs = fs[ss + 1];
      fs[ss] = fs[ds], fs[ss + 1] = fs[ds + 1], fs[ds] = fs[xs], fs[ds + 1] = fs[xs + 1], fs[xs] = Bs, fs[xs + 1] = Gs
    }

    function Ys(ss, ds, xs, fs, Bs) {
      ds *= 2, Bs[ss *= 2] = Bs[ds], Bs[ds] = xs, Bs[ss + 1] = Bs[ds + 1], Bs[ds + 1] = fs
    }

    function Xs(ss, ds, xs) {
      ds *= 2;
      var fs = xs[ss *= 2],
        Bs = xs[ds];
      return !(fs < Bs) && (fs !== Bs || xs[ss + 1] > xs[ds + 1])
    }

    function rs(ss, ds, xs, fs) {
      var Bs = fs[ss *= 2];
      return Bs < ds || Bs === ds && fs[ss + 1] < xs
    }

    function Es(ss, qs, Ns) {
      var Ks = (qs - ss + 1) / 6 | 0,
        ws = ss + Ks,
        Ls = qs - Ks,
        Vs = ss + qs >> 1,
        Fs = Vs - Ks,
        is = Vs + Ks,
        Os = ws,
        ps = Fs,
        us = Vs,
        gs = is,
        es = Ls,
        Rs = ss + 1,
        Ss = qs - 1,
        bs = 0;
      Xs(Os, ps, Ns) && (bs = Os, Os = ps, ps = bs), Xs(gs, es, Ns) && (bs = gs, gs = es, es = bs), Xs(Os, us, Ns) && (bs = Os, Os = us, us = bs), Xs(ps, us, Ns) && (bs = ps, ps = us, us = bs), Xs(Os, gs, Ns) && (bs = Os, Os = gs, gs = bs), Xs(us, gs, Ns) && (bs = us, us = gs, gs = bs), Xs(ps, es, Ns) && (bs = ps, ps = es, es = bs), Xs(ps, us, Ns) && (bs = ps, ps = us, us = bs), Xs(gs, es, Ns) && (bs = gs, gs = es, es = bs);
      for (var Ws = Ns[2 * ps], cs = Ns[2 * ps + 1], Hs = Ns[2 * gs], vs = Ns[2 * gs + 1], Us = 2 * Os, Ts = 2 * us, ys = 2 * es, Zs = 2 * ws, Cs = 2 * Vs, As = 2 * Ls, zs = 0; zs < 2; ++zs) {
        var as = Ns[Us + zs],
          ls = Ns[Ts + zs],
          os = Ns[ys + zs];
        Ns[Zs + zs] = as, Ns[Cs + zs] = ls, Ns[As + zs] = os
      }
      Bs(Fs, ss, Ns), Bs(is, qs, Ns);
      for (var ms = Rs; ms <= Ss; ++ms)
        if (rs(ms, Ws, cs, Ns)) ms !== Rs && fs(ms, Rs, Ns), ++Rs;
        else if (!rs(ms, Hs, vs, Ns))
        for (;;) {
          if (rs(Ss, Hs, vs, Ns)) {
            rs(Ss, Ws, cs, Ns) ? (Gs(ms, Rs, Ss, Ns), ++Rs, --Ss) : (fs(ms, Ss, Ns), --Ss);
            break
          }
          if (--Ss < ms) break
        }
      Ys(ss, Rs - 1, Ws, cs, Ns), Ys(qs, Ss + 1, Hs, vs, Ns), Rs - 2 - ss <= ds ? xs(ss, Rs - 2, Ns) : Es(ss, Rs - 2, Ns), qs - (Ss + 2) <= ds ? xs(Ss + 2, qs, Ns) : Es(Ss + 2, qs, Ns), Ss - Rs <= ds ? xs(Rs, Ss, Ns) : Es(Rs, Ss, Ns)
    }
  },
  41550: (ss, ds, xs) => {
    ss.exports = {
      init: function(ss) {
        var ds = Bs.nextPow2(ss);
        rs.length < ds && (fs.free(rs), rs = fs.mallocInt32(ds));
        Es.length < ds && (fs.free(Es), Es = fs.mallocInt32(ds));
        qs.length < ds && (fs.free(qs), qs = fs.mallocInt32(ds));
        Ns.length < ds && (fs.free(Ns), Ns = fs.mallocInt32(ds));
        Ks.length < ds && (fs.free(Ks), Ks = fs.mallocInt32(ds));
        ws.length < ds && (fs.free(ws), ws = fs.mallocInt32(ds));
        var xs = 8 * ds;
        Ls.length < xs && (fs.free(Ls), Ls = fs.mallocDouble(xs))
      },
      sweepBipartite: function(ss, ds, xs, fs, Bs, Xs, Ks, ws, is, Os) {
        for (var ps = 0, us = 2 * ss, gs = ss - 1, es = us - 1, Rs = xs; Rs < fs; ++Rs) {
          var Ss = Xs[Rs],
            bs = us * Rs;
          Ls[ps++] = Bs[bs + gs], Ls[ps++] = -(Ss + 1), Ls[ps++] = Bs[bs + es], Ls[ps++] = Ss
        }
        for (Rs = Ks; Rs < ws; ++Rs) {
          Ss = Os[Rs] + Ys;
          var Ws = us * Rs;
          Ls[ps++] = is[Ws + gs], Ls[ps++] = -Ss, Ls[ps++] = is[Ws + es], Ls[ps++] = Ss
        }
        var cs = ps >>> 1;
        Gs(Ls, cs);
        var Hs = 0,
          vs = 0;
        for (Rs = 0; Rs < cs; ++Rs) {
          var Us = 0 | Ls[2 * Rs + 1];
          if (Us >= Ys) Vs(qs, Ns, vs--, Us = Us - Ys | 0);
          else if (Us >= 0) Vs(rs, Es, Hs--, Us);
          else if (Us <= -Ys) {
            Us = -Us - Ys | 0;
            for (var Ts = 0; Ts < Hs; ++Ts) {
              if (void 0 !== (ys = ds(rs[Ts], Us))) return ys
            }
            Fs(qs, Ns, vs++, Us)
          } else {
            Us = -Us - 1 | 0;
            for (Ts = 0; Ts < vs; ++Ts) {
              var ys;
              if (void 0 !== (ys = ds(Us, qs[Ts]))) return ys
            }
            Fs(rs, Es, Hs++, Us)
          }
        }
      },
      sweepComplete: function(ss, ds, xs, fs, Bs, Ys, Xs, is, Os, ps) {
        for (var us = 0, gs = 2 * ss, es = ss - 1, Rs = gs - 1, Ss = xs; Ss < fs; ++Ss) {
          var bs = Ys[Ss] + 1 << 1,
            Ws = gs * Ss;
          Ls[us++] = Bs[Ws + es], Ls[us++] = -bs, Ls[us++] = Bs[Ws + Rs], Ls[us++] = bs
        }
        for (Ss = Xs; Ss < is; ++Ss) {
          bs = ps[Ss] + 1 << 1;
          var cs = gs * Ss;
          Ls[us++] = Os[cs + es], Ls[us++] = 1 | -bs, Ls[us++] = Os[cs + Rs], Ls[us++] = 1 | bs
        }
        var Hs = us >>> 1;
        Gs(Ls, Hs);
        var vs = 0,
          Us = 0,
          Ts = 0;
        for (Ss = 0; Ss < Hs; ++Ss) {
          var ys = 0 | Ls[2 * Ss + 1],
            Zs = 1 & ys;
          if (Ss < Hs - 1 && ys >> 1 === Ls[2 * Ss + 3] >> 1 && (Zs = 2, Ss += 1), ys < 0) {
            for (var Cs = -(ys >> 1) - 1, As = 0; As < Ts; ++As) {
              if (void 0 !== (zs = ds(Ks[As], Cs))) return zs
            }
            if (0 !== Zs)
              for (As = 0; As < vs; ++As) {
                if (void 0 !== (zs = ds(rs[As], Cs))) return zs
              }
            if (1 !== Zs)
              for (As = 0; As < Us; ++As) {
                var zs;
                if (void 0 !== (zs = ds(qs[As], Cs))) return zs
              }
            0 === Zs ? Fs(rs, Es, vs++, Cs) : 1 === Zs ? Fs(qs, Ns, Us++, Cs) : 2 === Zs && Fs(Ks, ws, Ts++, Cs)
          } else {
            Cs = (ys >> 1) - 1;
            0 === Zs ? Vs(rs, Es, vs--, Cs) : 1 === Zs ? Vs(qs, Ns, Us--, Cs) : 2 === Zs && Vs(Ks, ws, Ts--, Cs)
          }
        }
      },
      scanBipartite: function(ss, ds, xs, fs, Bs, Xs, qs, Ns, Ks, ws, is, Os) {
        var ps = 0,
          us = 2 * ss,
          gs = ds,
          es = ds + ss,
          Rs = 1,
          Ss = 1;
        fs ? Ss = Ys : Rs = Ys;
        for (var bs = Bs; bs < Xs; ++bs) {
          var Ws = bs + Rs,
            cs = us * bs;
          Ls[ps++] = qs[cs + gs], Ls[ps++] = -Ws, Ls[ps++] = qs[cs + es], Ls[ps++] = Ws
        }
        for (bs = Ks; bs < ws; ++bs) {
          Ws = bs + Ss;
          var Hs = us * bs;
          Ls[ps++] = is[Hs + gs], Ls[ps++] = -Ws
        }
        var vs = ps >>> 1;
        Gs(Ls, vs);
        var Us = 0;
        for (bs = 0; bs < vs; ++bs) {
          var Ts = 0 | Ls[2 * bs + 1];
          if (Ts < 0) {
            var ys = !1;
            if ((Ws = -Ts) >= Ys ? (ys = !fs, Ws -= Ys) : (ys = !!fs, Ws -= 1), ys) Fs(rs, Es, Us++, Ws);
            else {
              var Zs = Os[Ws],
                Cs = us * Ws,
                As = is[Cs + ds + 1],
                zs = is[Cs + ds + 1 + ss];
              ss: for (var as = 0; as < Us; ++as) {
                var ls = rs[as],
                  os = us * ls;
                if (!(zs < qs[os + ds + 1] || qs[os + ds + 1 + ss] < As)) {
                  for (var ms = ds + 2; ms < ss; ++ms)
                    if (is[Cs + ms + ss] < qs[os + ms] || qs[os + ms + ss] < is[Cs + ms]) continue ss;
                  var Is, Qs = Ns[ls];
                  if (void 0 !== (Is = fs ? xs(Zs, Qs) : xs(Qs, Zs))) return Is
                }
              }
            }
          } else Vs(rs, Es, Us--, Ts - Rs)
        }
      },
      scanComplete: function(ss, ds, xs, fs, Bs, Xs, Es, qs, Ns, Ks, ws) {
        for (var Vs = 0, Fs = 2 * ss, is = ds, Os = ds + ss, ps = fs; ps < Bs; ++ps) {
          var us = ps + Ys,
            gs = Fs * ps;
          Ls[Vs++] = Xs[gs + is], Ls[Vs++] = -us, Ls[Vs++] = Xs[gs + Os], Ls[Vs++] = us
        }
        for (ps = qs; ps < Ns; ++ps) {
          us = ps + 1;
          var es = Fs * ps;
          Ls[Vs++] = Ks[es + is], Ls[Vs++] = -us
        }
        var Rs = Vs >>> 1;
        Gs(Ls, Rs);
        var Ss = 0;
        for (ps = 0; ps < Rs; ++ps) {
          var bs = 0 | Ls[2 * ps + 1];
          if (bs < 0) {
            if ((us = -bs) >= Ys) rs[Ss++] = us - Ys;
            else {
              var Ws = ws[us -= 1],
                cs = Fs * us,
                Hs = Ks[cs + ds + 1],
                vs = Ks[cs + ds + 1 + ss];
              ss: for (var Us = 0; Us < Ss; ++Us) {
                var Ts = rs[Us],
                  ys = Es[Ts];
                if (ys === Ws) break;
                var Zs = Fs * Ts;
                if (!(vs < Xs[Zs + ds + 1] || Xs[Zs + ds + 1 + ss] < Hs)) {
                  for (var Cs = ds + 2; Cs < ss; ++Cs)
                    if (Ks[cs + Cs + ss] < Xs[Zs + Cs] || Xs[Zs + Cs + ss] < Ks[cs + Cs]) continue ss;
                  var As = xs(ys, Ws);
                  if (void 0 !== As) return As
                }
              }
            }
          } else {
            for (us = bs - Ys, Us = Ss - 1; Us >= 0; --Us)
              if (rs[Us] === us) {
                for (Cs = Us + 1; Cs < Ss; ++Cs) rs[Cs - 1] = rs[Cs];
                break
              }-- Ss
          }
        }
      }
    };
    var fs = xs(41531),
      Bs = xs(41533),
      Gs = xs(41558),
      Ys = 1 << 28,
      Xs = 1024,
      rs = fs.mallocInt32(Xs),
      Es = fs.mallocInt32(Xs),
      qs = fs.mallocInt32(Xs),
      Ns = fs.mallocInt32(Xs),
      Ks = fs.mallocInt32(Xs),
      ws = fs.mallocInt32(Xs),
      Ls = fs.mallocDouble(8192);

    function Vs(ss, ds, xs, fs) {
      var Bs = ds[fs],
        Gs = ss[xs - 1];
      ss[Bs] = Gs, ds[Gs] = Bs
    }

    function Fs(ss, ds, xs, fs) {
      ss[xs] = fs, ds[fs] = xs
    }
  },
  41541: ss => {
    function ds(ss, xs, fs) {
      var Bs = 0 | ss[fs];
      if (Bs <= 0) return [];
      var Gs, Ys = new Array(Bs);
      if (fs === ss.length - 1)
        for (Gs = 0; Gs < Bs; ++Gs) Ys[Gs] = xs;
      else
        for (Gs = 0; Gs < Bs; ++Gs) Ys[Gs] = ds(ss, xs, fs + 1);
      return Ys
    }
    ss.exports = function(ss, xs) {
      switch ("undefined" === typeof xs && (xs = 0), typeof ss) {
        case "number":
          if (ss > 0) return function(ss, ds) {
            var xs, fs;
            for (xs = new Array(ss), fs = 0; fs < ss; ++fs) xs[fs] = ds;
            return xs
          }(0 | ss, xs);
          break;
        case "object":
          if ("number" === typeof ss.length) return ds(ss, xs, 0)
      }
      return []
    }
  },
  41483: (ss, ds, xs) => {
    ss.exports = function() {
      var ss = this;
      this.components = {}, this.comps = this.components;
      var ds = this.components,
        xs = 1,
        Bs = {},
        Gs = [],
        Ys = [],
        Xs = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function rs(ss, xs) {
        var fs = ds[xs],
          Gs = Bs[xs],
          Ys = Gs.hash[ss];
        Ys && (Gs.remove(ss), fs.rD && (fs.multi ? (Ys.forEach((ds => {
          ds && fs.rD(ss, ds)
        })), Ys.length = 0) : fs.rD(ss, Ys)), Xs.removals.push(Gs), Es())
      }

      function Es() {
        Xs.timeout || (Xs.timeout = !0, setTimeout(qs, 1))
      }

      function qs() {
        Xs.timeout = !1, Ns()
      }

      function Ns() {
        Xs.multiComps.length && function(ss) {
          for (var ds = 0; ds < ss.length; ds++) {
            var {
              entID: xs,
              data: fs
            } = ss[ds], Bs = fs.hash[xs];
            if (Bs) {
              for (var Gs = 0; Gs < Bs.length; Gs++) Bs[Gs] || (Bs.splice(Gs, 1), Gs--);
              0 === Bs.length && (fs.remove(xs), Xs.removals.push(fs))
            }
          }
          ss.length = 0
        }(Xs.multiComps), Xs.removals.length && function(ss) {
          for (var ds = 0; ds < ss.length; ds++) {
            ss[ds].flush()
          }
          ss.length = 0
        }(Xs.removals)
      }
      this.Ww = Bs, this._systems = Gs, this._renderSystems = Ys, this.ujs = function(ds) {
        var fs = xs++;
        return Array.isArray(ds) && ds.forEach((ds => ss.R_(fs, ds))), fs
      }, this.deleteEntity = function(ds) {
        return Object.keys(Bs).forEach((ss => {
          Bs[ss].hash[ds] && rs(ds, ss)
        })), ss
      }, this.DJs = function(ss) {
        if (!ss) throw new Error("Missing component definition");
        var xs = ss.name;
        if (!xs) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof xs) throw new Error("Component name must be a string.");
        if ("" === xs) throw new Error("Component name must be a non-empty string.");
        if (Bs[xs]) throw new Error(`Component ${xs} already exists.`);
        var Xs = {};
        return Xs.name = xs, Xs.multi = !!ss.multi, Xs.order = isNaN(ss.order) ? 99 : ss.order, Xs.stateConstructor = ss.stateConstructor || null, Xs.state = ss.state || {}, Xs.pH = ss.pH || null, Xs.rD = ss.rD || null, Xs.system = ss.system || null, Xs.UH = ss.UH || null, ds[xs] = Xs, Bs[xs] = new fs, Bs[xs]._pendingMultiCleanup = !1, Bs[xs]._multiCleanupIDs = Xs.multi ? [] : null, Xs.system && (Gs.push(xs), Gs.sort(((ss, xs) => ds[ss].order - ds[xs].order))), Xs.UH && (Ys.push(xs), Ys.sort(((ss, xs) => ds[ss].order - ds[xs].order))), xs
      }, this.overwriteComponent = function(ss, xs) {
        var fs = ds[ss];
        if (!fs) throw new Error(`Unknown component: ${ss}`);
        if (!xs) throw new Error("Missing component definition");
        if (fs.name !== xs.name) throw new Error("Overwriting component must use the same name property.");
        var Xs = {};
        Xs.name = ss, Xs.multi = !!xs.multi, Xs.order = isNaN(xs.order) ? 99 : xs.order, Xs.state = xs.state || {}, Xs.pH = xs.pH || null, Xs.rD = xs.rD || null, Xs.system = xs.system || null, Xs.UH = xs.UH || null, ds[ss] = Xs, Bs[ss]._pendingMultiCleanup = !1, Bs[ss]._multiCleanupIDs = Xs.multi ? [] : null;
        var rs = Gs.indexOf(ss);
        Xs.system && rs < 0 && Gs.push(ss), !Xs.system && rs >= 0 && Gs.splice(rs, 1), Gs.sort(((ss, xs) => ds[ss].order - ds[xs].order));
        var Es = Ys.indexOf(ss);
        Xs.UH && Es < 0 && Ys.push(ss), !Xs.UH && Es >= 0 && Ys.splice(Es, 1), Ys.sort(((ss, xs) => ds[ss].order - ds[xs].order));
        var qs = Xs.state;
        return this.F_(ss).forEach((ss => {
          for (var ds in qs) ds in ss || (ss[ds] = qs[ds]);
          Xs.pH && Xs.pH(ss.e_, ss)
        })), ss
      }, this.deleteComponent = function(xs) {
        var fs = Bs[xs];
        if (!fs) throw new Error(`Unknown component: ${xs}`);
        fs.flush(), fs.list.forEach((ss => {
          ss && rs(ss.e_ || ss[0].e_, xs)
        }));
        var Xs = Gs.indexOf(xs),
          Es = Ys.indexOf(xs);
        return Xs > -1 && Gs.splice(Xs, 1), Es > -1 && Ys.splice(Es, 1), Bs[xs].dispose(), delete Bs[xs], delete ds[xs], ss
      }, this.R_ = function(ss, xs, fs) {
        var Gs, Ys = ds[xs],
          Xs = Bs[xs];
        if (!Xs) throw new Error(`Unknown component: ${xs}.`);
        if (Xs.hash[ss] && !Ys.multi) throw new Error(`Entity ${ss} already has component: ${xs}.`);
        if (Ys.stateConstructor) {
          if (!(Gs = new Ys.stateConstructor).hasOwnProperty("e_")) throw new Error(`Component ${Ys.name} stateConstructor type does not have property __id`);
          Object.assign(Gs, Ys.state, fs)
        } else Gs = {
          e_: ss,
          ...Ys.state,
          ...fs
        };
        if (Gs.e_ = ss, Ys.multi) {
          var rs = Xs.hash[ss];
          rs || (rs = [], Xs.add(ss, rs)), rs.push(Gs)
        } else Xs.add(ss, Gs);
        return Ys.pH && Ys.pH(ss, Gs), this
      }, this.tfs = function(ss, ds) {
        var xs = Bs[ds];
        if (!xs) throw new Error(`Unknown component: ${ds}.`);
        return !!xs.hash[ss]
      }, this.S_ = function(ds, xs) {
        if (!Bs[xs]) throw new Error(`Unknown component: ${xs}.`);
        return rs(ds, xs), ss
      }, this.getState = function(ss, ds) {
        var xs = Bs[ds];
        if (!xs) throw new Error(`Unknown component: ${ds}.`);
        return xs.hash[ss]
      }, this.F_ = function(ss) {
        var ds = Bs[ss];
        if (!ds) throw new Error(`Unknown component: ${ss}.`);
        return Ns(), ds.list
      }, this.HJs = function(ss) {
        if (!Bs[ss]) throw new Error(`Unknown component: ${ss}.`);
        var ds = Bs[ss].hash;
        return ss => ds[ss]
      }, this.CJs = function(ss) {
        if (!Bs[ss]) throw new Error(`Unknown component: ${ss}.`);
        var ds = Bs[ss].hash;
        return ss => !!ds[ss]
      }, this.zE = function(xs) {
        Ns();
        for (var fs = 0; fs < Gs.length; fs++) {
          var Ys = Gs[fs],
            Xs = ds[Ys],
            rs = Bs[Ys];
          Xs.system(xs, rs.list), Ns()
        }
        return ss
      }, this.render = function(xs) {
        Ns();
        for (var fs = 0; fs < Ys.length; fs++) {
          var Gs = Ys[fs],
            Xs = ds[Gs],
            rs = Bs[Gs];
          Xs.UH(xs, rs.list), Ns()
        }
        return ss
      }, this.removeMultiComponent = function(xs, fs, Gs) {
        var Ys = ds[fs],
          rs = Bs[fs];
        if (!rs) throw new Error(`Unknown component: ${fs}.`);
        if (!Ys.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(ss, ds, xs, fs) {
          var Bs = xs.hash[ss];
          if (Bs) {
            var Gs = Bs[fs];
            Gs && (Bs[fs] = null, ds.rD && ds.rD(ss, Gs), Xs.multiComps.push({
              entID: ss,
              data: xs
            }), Es())
          }
        }(xs, Ys, rs, Gs), ss
      }
    };
    var fs = xs(41489)
  },
  41489: ss => {
    function ds(ss, ds) {
      var xs = ss._map[ds];
      if (delete ss.hash[ds], delete ss._map[ds], xs === ss.list.length - 1) ss.list.pop(), ss._idList.pop();
      else {
        var fs = ss.list.pop();
        ss.list[xs] = fs;
        var Bs = ss._idList.pop();
        ss._idList[xs] = Bs, ss._map[Bs] = xs
      }
    }
    ss.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(ss, ds) {
        if ("number" === typeof this._map[ss]) {
          var xs = this._map[ss];
          this.hash[ss] = ds, this.list[xs] = ds, this._idList[xs] = ss
        } else this._map[ss] = this.list.length, this.hash[ss] = ds, this.list.push(ds), this._idList.push(ss)
      }
      remove(ss) {
        var ds = this._map[ss];
        this.hash[ss] = null, this.list[ds] = null, this._pendingRemovals.push(ss)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var ss = 0; ss < this._pendingRemovals.length; ss++) {
          var xs = this._pendingRemovals[ss];
          null === this.hash[xs] && ds(this, xs)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  41289: (ss, ds, xs) => {
    ss = xs.nmd(ss);
    var fs = "__lodash_hash_undefined__",
      Bs = 9007199254740991,
      Gs = "[object Arguments]",
      Ys = "[object Boolean]",
      Xs = "[object Date]",
      rs = "[object Function]",
      Es = "[object GeneratorFunction]",
      qs = "[object Map]",
      Ns = "[object Number]",
      Ks = "[object Object]",
      ws = "[object Promise]",
      Ls = "[object RegExp]",
      Vs = "[object Set]",
      Fs = "[object String]",
      is = "[object Symbol]",
      Os = "[object WeakMap]",
      ps = "[object ArrayBuffer]",
      us = "[object DataView]",
      gs = "[object Float32Array]",
      es = "[object Float64Array]",
      Rs = "[object Int8Array]",
      Ss = "[object Int16Array]",
      bs = "[object Int32Array]",
      Ws = "[object Uint8Array]",
      cs = "[object Uint8ClampedArray]",
      Hs = "[object Uint16Array]",
      vs = "[object Uint32Array]",
      Us = /\w*$/,
      Ts = /^\[object .+?Constructor\]$/,
      ys = /^(?:0|[1-9]\d*)$/,
      Zs = {};
    Zs[Gs] = Zs["[object Array]"] = Zs[ps] = Zs[us] = Zs[Ys] = Zs[Xs] = Zs[gs] = Zs[es] = Zs[Rs] = Zs[Ss] = Zs[bs] = Zs[qs] = Zs[Ns] = Zs[Ks] = Zs[Ls] = Zs[Vs] = Zs[Fs] = Zs[is] = Zs[Ws] = Zs[cs] = Zs[Hs] = Zs[vs] = !0, Zs["[object Error]"] = Zs[rs] = Zs[Os] = !1;
    var Cs = "object" == typeof xs.g && xs.g && xs.g.Object === Object && xs.g,
      As = "object" == typeof self && self && self.Object === Object && self,
      zs = Cs || As || Function("return this")(),
      as = ds && !ds.nodeType && ds,
      ls = as && ss && !ss.nodeType && ss,
      os = ls && ls.exports === as;

    function ms(ss, ds) {
      return ss.set(ds[0], ds[1]), ss
    }

    function Is(ss, ds) {
      return ss.add(ds), ss
    }

    function Qs(ss, ds, xs, fs) {
      var Bs = -1,
        Gs = ss ? ss.length : 0;
      for (fs && Gs && (xs = ss[++Bs]); ++Bs < Gs;) xs = ds(xs, ss[Bs], Bs, ss);
      return xs
    }

    function ks(ss) {
      var ds = !1;
      if (null != ss && "function" != typeof ss.toString) try {
        ds = !!(ss + "")
      } catch (xs) {}
      return ds
    }

    function Ps(ss) {
      var ds = -1,
        xs = Array(ss.size);
      return ss.forEach((function(ss, fs) {
        xs[++ds] = [fs, ss]
      })), xs
    }

    function ns(ss, ds) {
      return function(xs) {
        return ss(ds(xs))
      }
    }

    function Ms(ss) {
      var ds = -1,
        xs = Array(ss.size);
      return ss.forEach((function(ss) {
        xs[++ds] = ss
      })), xs
    }
    var ts = Array.prototype,
      hs = Function.prototype,
      Ds = Object.prototype,
      sj = zs["__core-js_shared__"],
      jj = function() {
        var ss = /[^.]+$/.exec(sj && sj.keys && sj.keys.IE_PROTO || "");
        return ss ? "Symbol(src)_1." + ss : ""
      }(),
      dj = hs.toString,
      xj = Ds.hasOwnProperty,
      fj = Ds.toString,
      Jj = RegExp("^" + dj.call(xj).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      Bj = os ? zs.qE : void 0,
      Gj = zs.Symbol,
      Yj = zs.Uint8Array,
      Xj = ns(Object.getPrototypeOf, Object),
      rj = Object.create,
      Ej = Ds.propertyIsEnumerable,
      qj = ts.splice,
      Nj = Object.getOwnPropertySymbols,
      Kj = Bj ? Bj.isBuffer : void 0,
      wj = ns(Object.keys, Object),
      Lj = oj(zs, "DataView"),
      Vj = oj(zs, "Map"),
      Fj = oj(zs, "Promise"),
      ij = oj(zs, "Set"),
      Oj = oj(zs, "WeakMap"),
      pj = oj(Object, "create"),
      uj = Pj(Lj),
      gj = Pj(Vj),
      ej = Pj(Fj),
      Rj = Pj(ij),
      Sj = Pj(Oj),
      bj = Gj ? Gj.prototype : void 0,
      Wj = bj ? bj.valueOf : void 0;

    function cj(ss) {
      var ds = -1,
        xs = ss ? ss.length : 0;
      for (this.clear(); ++ds < xs;) {
        var fs = ss[ds];
        this.set(fs[0], fs[1])
      }
    }

    function Hj(ss) {
      var ds = -1,
        xs = ss ? ss.length : 0;
      for (this.clear(); ++ds < xs;) {
        var fs = ss[ds];
        this.set(fs[0], fs[1])
      }
    }

    function vj(ss) {
      var ds = -1,
        xs = ss ? ss.length : 0;
      for (this.clear(); ++ds < xs;) {
        var fs = ss[ds];
        this.set(fs[0], fs[1])
      }
    }

    function Uj(ss) {
      this.__data__ = new Hj(ss)
    }

    function Tj(ss, ds) {
      var xs = Mj(ss) || function(ss) {
          return function(ss) {
            return function(ss) {
              return !!ss && "object" == typeof ss
            }(ss) && tj(ss)
          }(ss) && xj.call(ss, "callee") && (!Ej.call(ss, "callee") || fj.call(ss) == Gs)
        }(ss) ? function(ss, ds) {
          for (var xs = -1, fs = Array(ss); ++xs < ss;) fs[xs] = ds(xs);
          return fs
        }(ss.length, String) : [],
        fs = xs.length,
        Bs = !!fs;
      for (var Ys in ss) !ds && !xj.call(ss, Ys) || Bs && ("length" == Ys || Qj(Ys, fs)) || xs.push(Ys);
      return xs
    }

    function yj(ss, ds, xs) {
      var fs = ss[ds];
      xj.call(ss, ds) && nj(fs, xs) && (void 0 !== xs || ds in ss) || (ss[ds] = xs)
    }

    function Zj(ss, ds) {
      for (var xs = ss.length; xs--;)
        if (nj(ss[xs][0], ds)) return xs;
      return -1
    }

    function Cj(ss, ds, xs, fs, Bs, ws, Os) {
      var Ts;
      if (fs && (Ts = ws ? fs(ss, Bs, ws, Os) : fs(ss)), void 0 !== Ts) return Ts;
      if (!sd(ss)) return ss;
      var ys = Mj(ss);
      if (ys) {
        if (Ts = function(ss) {
            var ds = ss.length,
              xs = ss.constructor(ds);
            ds && "string" == typeof ss[0] && xj.call(ss, "index") && (xs.index = ss.index, xs.input = ss.input);
            return xs
          }(ss), !ds) return function(ss, ds) {
          var xs = -1,
            fs = ss.length;
          ds || (ds = Array(fs));
          for (; ++xs < fs;) ds[xs] = ss[xs];
          return ds
        }(ss, Ts)
      } else {
        var Cs = Ij(ss),
          As = Cs == rs || Cs == Es;
        if (hj(ss)) return function(ss, ds) {
          if (ds) return ss.slice();
          var xs = new ss.constructor(ss.length);
          return ss.copy(xs), xs
        }(ss, ds);
        if (Cs == Ks || Cs == Gs || As && !ws) {
          if (ks(ss)) return ws ? ss : {};
          if (Ts = function(ss) {
              return "function" != typeof ss.constructor || kj(ss) ? {} : (ds = Xj(ss), sd(ds) ? rj(ds) : {});
              var ds
            }(As ? {} : ss), !ds) return function(ss, ds) {
            return aj(ss, mj(ss), ds)
          }(ss, function(ss, ds) {
            return ss && aj(ds, jd(ds), ss)
          }(Ts, ss))
        } else {
          if (!Zs[Cs]) return ws ? ss : {};
          Ts = function(ss, ds, xs, fs) {
            var Bs = ss.constructor;
            switch (ds) {
              case ps:
                return zj(ss);
              case Ys:
              case Xs:
                return new Bs(+ss);
              case us:
                return function(ss, ds) {
                  var xs = ds ? zj(ss.buffer) : ss.buffer;
                  return new ss.constructor(xs, ss.byteOffset, ss.byteLength)
                }(ss, fs);
              case gs:
              case es:
              case Rs:
              case Ss:
              case bs:
              case Ws:
              case cs:
              case Hs:
              case vs:
                return function(ss, ds) {
                  var xs = ds ? zj(ss.buffer) : ss.buffer;
                  return new ss.constructor(xs, ss.byteOffset, ss.length)
                }(ss, fs);
              case qs:
                return function(ss, ds, xs) {
                  var fs = ds ? xs(Ps(ss), !0) : Ps(ss);
                  return Qs(fs, ms, new ss.constructor)
                }(ss, fs, xs);
              case Ns:
              case Fs:
                return new Bs(ss);
              case Ls:
                return function(ss) {
                  var ds = new ss.constructor(ss.source, Us.exec(ss));
                  return ds.lastIndex = ss.lastIndex, ds
                }(ss);
              case Vs:
                return function(ss, ds, xs) {
                  var fs = ds ? xs(Ms(ss), !0) : Ms(ss);
                  return Qs(fs, Is, new ss.constructor)
                }(ss, fs, xs);
              case is:
                return Gs = ss, Wj ? Object(Wj.call(Gs)) : {}
            }
            var Gs
          }(ss, Cs, Cj, ds)
        }
      }
      Os || (Os = new Uj);
      var zs = Os.get(ss);
      if (zs) return zs;
      if (Os.set(ss, Ts), !ys) var as = xs ? function(ss) {
        return function(ss, ds, xs) {
          var fs = ds(ss);
          return Mj(ss) ? fs : function(ss, ds) {
            for (var xs = -1, fs = ds.length, Bs = ss.length; ++xs < fs;) ss[Bs + xs] = ds[xs];
            return ss
          }(fs, xs(ss))
        }(ss, jd, mj)
      }(ss) : jd(ss);
      return function(ss, ds) {
        for (var xs = -1, fs = ss ? ss.length : 0; ++xs < fs && !1 !== ds(ss[xs], xs, ss););
      }(as || ss, (function(Bs, Gs) {
        as && (Bs = ss[Gs = Bs]), yj(Ts, Gs, Cj(Bs, ds, xs, fs, Gs, ss, Os))
      })), Ts
    }

    function Aj(ss) {
      return !(!sd(ss) || (ds = ss, jj && jj in ds)) && (Dj(ss) || ks(ss) ? Jj : Ts).test(Pj(ss));
      var ds
    }

    function zj(ss) {
      var ds = new ss.constructor(ss.byteLength);
      return new Yj(ds).set(new Yj(ss)), ds
    }

    function aj(ss, ds, xs, fs) {
      xs || (xs = {});
      for (var Bs = -1, Gs = ds.length; ++Bs < Gs;) {
        var Ys = ds[Bs],
          Xs = fs ? fs(xs[Ys], ss[Ys], Ys, xs, ss) : void 0;
        yj(xs, Ys, void 0 === Xs ? ss[Ys] : Xs)
      }
      return xs
    }

    function lj(ss, ds) {
      var xs = ss.__data__;
      return function(ss) {
        var ds = typeof ss;
        return "string" == ds || "number" == ds || "symbol" == ds || "boolean" == ds ? "__proto__" !== ss : null === ss
      }(ds) ? xs["string" == typeof ds ? "string" : "hash"] : xs.map
    }

    function oj(ss, ds) {
      var xs = function(ss, ds) {
        return null == ss ? void 0 : ss[ds]
      }(ss, ds);
      return Aj(xs) ? xs : void 0
    }
    cj.prototype.clear = function() {
      this.__data__ = pj ? pj(null) : {}
    }, cj.prototype.delete = function(ss) {
      return this.has(ss) && delete this.__data__[ss]
    }, cj.prototype.get = function(ss) {
      var ds = this.__data__;
      if (pj) {
        var xs = ds[ss];
        return xs === fs ? void 0 : xs
      }
      return xj.call(ds, ss) ? ds[ss] : void 0
    }, cj.prototype.has = function(ss) {
      var ds = this.__data__;
      return pj ? void 0 !== ds[ss] : xj.call(ds, ss)
    }, cj.prototype.set = function(ss, ds) {
      return this.__data__[ss] = pj && void 0 === ds ? fs : ds, this
    }, Hj.prototype.clear = function() {
      this.__data__ = []
    }, Hj.prototype.delete = function(ss) {
      var ds = this.__data__,
        xs = Zj(ds, ss);
      return !(xs < 0) && (xs == ds.length - 1 ? ds.pop() : qj.call(ds, xs, 1), !0)
    }, Hj.prototype.get = function(ss) {
      var ds = this.__data__,
        xs = Zj(ds, ss);
      return xs < 0 ? void 0 : ds[xs][1]
    }, Hj.prototype.has = function(ss) {
      return Zj(this.__data__, ss) > -1
    }, Hj.prototype.set = function(ss, ds) {
      var xs = this.__data__,
        fs = Zj(xs, ss);
      return fs < 0 ? xs.push([ss, ds]) : xs[fs][1] = ds, this
    }, vj.prototype.clear = function() {
      this.__data__ = {
        hash: new cj,
        map: new(Vj || Hj),
        string: new cj
      }
    }, vj.prototype.delete = function(ss) {
      return lj(this, ss).delete(ss)
    }, vj.prototype.get = function(ss) {
      return lj(this, ss).get(ss)
    }, vj.prototype.has = function(ss) {
      return lj(this, ss).has(ss)
    }, vj.prototype.set = function(ss, ds) {
      return lj(this, ss).set(ss, ds), this
    }, Uj.prototype.clear = function() {
      this.__data__ = new Hj
    }, Uj.prototype.delete = function(ss) {
      return this.__data__.delete(ss)
    }, Uj.prototype.get = function(ss) {
      return this.__data__.get(ss)
    }, Uj.prototype.has = function(ss) {
      return this.__data__.has(ss)
    }, Uj.prototype.set = function(ss, ds) {
      var xs = this.__data__;
      if (xs instanceof Hj) {
        var fs = xs.__data__;
        if (!Vj || fs.length < 199) return fs.push([ss, ds]), this;
        xs = this.__data__ = new vj(fs)
      }
      return xs.set(ss, ds), this
    };
    var mj = Nj ? ns(Nj, Object) : function() {
        return []
      },
      Ij = function(ss) {
        return fj.call(ss)
      };

    function Qj(ss, ds) {
      return !!(ds = null == ds ? Bs : ds) && ("number" == typeof ss || ys.test(ss)) && ss > -1 && ss % 1 == 0 && ss < ds
    }

    function kj(ss) {
      var ds = ss && ss.constructor;
      return ss === ("function" == typeof ds && ds.prototype || Ds)
    }

    function Pj(ss) {
      if (null != ss) {
        try {
          return dj.call(ss)
        } catch (ds) {}
        try {
          return ss + ""
        } catch (ds) {}
      }
      return ""
    }

    function nj(ss, ds) {
      return ss === ds || ss !== ss && ds !== ds
    }(Lj && Ij(new Lj(new ArrayBuffer(1))) != us || Vj && Ij(new Vj) != qs || Fj && Ij(Fj.resolve()) != ws || ij && Ij(new ij) != Vs || Oj && Ij(new Oj) != Os) && (Ij = function(ss) {
      var ds = fj.call(ss),
        xs = ds == Ks ? ss.constructor : void 0,
        fs = xs ? Pj(xs) : void 0;
      if (fs) switch (fs) {
        case uj:
          return us;
        case gj:
          return qs;
        case ej:
          return ws;
        case Rj:
          return Vs;
        case Sj:
          return Os
      }
      return ds
    });
    var Mj = Array.isArray;

    function tj(ss) {
      return null != ss && function(ss) {
        return "number" == typeof ss && ss > -1 && ss % 1 == 0 && ss <= Bs
      }(ss.length) && !Dj(ss)
    }
    var hj = Kj || function() {
      return !1
    };

    function Dj(ss) {
      var ds = sd(ss) ? fj.call(ss) : "";
      return ds == rs || ds == Es
    }

    function sd(ss) {
      var ds = typeof ss;
      return !!ss && ("object" == ds || "function" == ds)
    }

    function jd(ss) {
      return tj(ss) ? Tj(ss) : function(ss) {
        if (!kj(ss)) return wj(ss);
        var ds = [];
        for (var xs in Object(ss)) xj.call(ss, xs) && "constructor" != xs && ds.push(xs);
        return ds
      }(ss)
    }
    ss.exports = function(ss) {
      return Cj(ss, !0, !0)
    }
  },
  41700: ss => {
    function ds(ss, ds, xs) {
      for (var fs = ss.length, Bs = -1 / 0, Gs = 1 / 0, Ys = 0; Ys < fs; Ys++) {
        var Xs = (xs[0][Ys] - ss[Ys]) / ds[Ys],
          rs = (xs[1][Ys] - ss[Ys]) / ds[Ys];
        if (Xs > rs) {
          var Es = Xs;
          Xs = rs, rs = Es
        }
        if (rs < Bs || Xs > Gs) return 1 / 0;
        Xs > Bs && (Bs = Xs), rs < Gs && (Gs = rs)
      }
      return Bs > Gs ? 1 / 0 : Bs
    }
    ss.exports = function(ss, xs, fs, Bs) {
      var Gs = ds(xs, fs, Bs);
      if (Gs === 1 / 0) ss = null;
      else {
        ss = ss || [];
        for (var Ys = 0; Ys < xs.length; Ys++) ss[Ys] = xs[Ys] + fs[Ys] * Gs
      }
      return ss
    }, ss.exports.distance = ds
  },
  40965: (ss, ds, xs) => {
    var fs = xs(40967);

    function Bs(ss) {
      for (var ds, xs, Bs = 0, Gs = ss.length, Ys = 0; Ys < ss.length;) {
        for (ds = ss[Ys], xs = 0; Ys < Gs && ss[Ys] === ds;) ++Ys, ++xs;
        Bs += fs.log2(xs) / 7 | 0, Bs += fs.log2(ds >>> 0) / 7 | 0, Bs += 2
      }
      return Bs
    }
    ds.size = Bs, ds.encode = function(ss, ds) {
      ds || (ds = new Uint8Array(Bs(ss)));
      for (var xs, fs, Gs = 0, Ys = ds.length, Xs = 0; Xs < ss.length;) {
        for (xs = ss[Xs], fs = 0; Xs < ss.length && ss[Xs] === xs;) ++Xs, ++fs;
        for (; Gs < Ys && fs >= 128;) ds[Gs++] = 128 + (127 & fs), fs >>>= 7;
        if (Gs >= Ys) throw new Error("RLE buffer overflow");
        for (ds[Gs++] = fs, xs >>>= 0; Gs < Ys && xs >= 128;) ds[Gs++] = 128 + (127 & xs), xs >>>= 7;
        if (Gs >= Ys) throw new Error("RLE buffer overflow");
        ds[Gs++] = xs
      }
      return ds
    }, ds.decode = function(ss, ds) {
      for (var xs, fs, Bs, Gs, Ys = ds.length, Xs = ss.length, rs = 0, Es = 0; Es < Xs;) {
        for (xs = 0, fs = 0; Es < Xs && ss[Es] >= 128;) xs += (127 & ss[Es++]) << fs, fs += 7;
        if (xs += ss[Es++] << fs, Es >= Xs) throw new Error("RLE buffer underrun");
        if (rs + xs > Ys) throw new Error("Chunk buffer overflow");
        for (Bs = 0, fs = 0; Es < Xs && ss[Es] >= 128;) Bs += (127 & ss[Es++]) << fs, fs += 7;
        if (Es >= Xs) throw new Error("RLE buffer underrun");
        for (Bs += ss[Es++] << fs, Gs = 0; Gs < xs; ++Gs) ds[rs++] = Bs
      }
      return ds
    }
  },
  40967: (ss, ds) => {
    function xs(ss) {
      var ds = 32;
      return (ss &= -ss) && ds--, 65535 & ss && (ds -= 16), 16711935 & ss && (ds -= 8), 252645135 & ss && (ds -= 4), 858993459 & ss && (ds -= 2), 1431655765 & ss && (ds -= 1), ds
    }
    ds.INT_BITS = 32, ds.INT_MAX = 2147483647, ds.INT_MIN = -1 << 31, ds.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, ds.abs = function(ss) {
      var ds = ss >> 31;
      return (ss ^ ds) - ds
    }, ds.min = function(ss, ds) {
      return ds ^ (ss ^ ds) & -(ss < ds)
    }, ds.max = function(ss, ds) {
      return ss ^ (ss ^ ds) & -(ss < ds)
    }, ds.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, ds.log2 = function(ss) {
      var ds, xs;
      return ds = (ss > 65535) << 4, ds |= xs = ((ss >>>= ds) > 255) << 3, ds |= xs = ((ss >>>= xs) > 15) << 2, (ds |= xs = ((ss >>>= xs) > 3) << 1) | (ss >>>= xs) >> 1
    }, ds.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, ds.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, ds.countTrailingZeros = xs, ds.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, ds.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, ds.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var fs = new Array(256);
    ! function(ss) {
      for (var ds = 0; ds < 256; ++ds) {
        var xs = ds,
          fs = ds,
          Bs = 7;
        for (xs >>>= 1; xs; xs >>>= 1) fs <<= 1, fs |= 1 & xs, --Bs;
        ss[ds] = fs << Bs & 255
      }
    }(fs), ds.reverse = function(ss) {
      return fs[255 & ss] << 24 | fs[ss >>> 8 & 255] << 16 | fs[ss >>> 16 & 255] << 8 | fs[ss >>> 24 & 255]
    }, ds.interleave2 = function(ss, ds) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (ds = 1431655765 & ((ds = 858993459 & ((ds = 252645135 & ((ds = 16711935 & ((ds &= 65535) | ds << 8)) | ds << 4)) | ds << 2)) | ds << 1)) << 1
    }, ds.deinterleave2 = function(ss, ds) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> ds & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, ds.interleave3 = function(ss, ds, xs) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (ds = 1227133513 & ((ds = 3272356035 & ((ds = 251719695 & ((ds = 4278190335 & ((ds &= 1023) | ds << 16)) | ds << 8)) | ds << 4)) | ds << 2)) << 1) | (xs = 1227133513 & ((xs = 3272356035 & ((xs = 251719695 & ((xs = 4278190335 & ((xs &= 1023) | xs << 16)) | xs << 8)) | xs << 4)) | xs << 2)) << 2
    }, ds.deinterleave3 = function(ss, ds) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> ds & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, ds.nextCombination = function(ss) {
      var ds = ss | ss - 1;
      return ds + 1 | (~ds & -~ds) - 1 >>> xs(ss) + 1
    }
  },
  40387: (ss, ds, xs) => {
    xs.d(ds, {
      Color3: () => fs.c,
      b: () => fs.d
    });
    var fs = xs(40390);
    (0, fs.g)()
  },
  40990: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    var fs = xs(40997);
    class Bs {
      static GetPlanes(ss) {
        const ds = [];
        for (let xs = 0; xs < 6; xs++) ds.push(new fs.b(0, 0, 0, 0));
        return Bs.GetPlanesToRef(ss, ds), ds
      }
      static GetNearPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[2], ds.normal.y = xs[7] + xs[6], ds.normal.z = xs[11] + xs[10], ds.d = xs[15] + xs[14], ds.normalize()
      }
      static GetFarPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[2], ds.normal.y = xs[7] - xs[6], ds.normal.z = xs[11] - xs[10], ds.d = xs[15] - xs[14], ds.normalize()
      }
      static GetLeftPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[0], ds.normal.y = xs[7] + xs[4], ds.normal.z = xs[11] + xs[8], ds.d = xs[15] + xs[12], ds.normalize()
      }
      static GetRightPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[0], ds.normal.y = xs[7] - xs[4], ds.normal.z = xs[11] - xs[8], ds.d = xs[15] - xs[12], ds.normalize()
      }
      static GetTopPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[1], ds.normal.y = xs[7] - xs[5], ds.normal.z = xs[11] - xs[9], ds.d = xs[15] - xs[13], ds.normalize()
      }
      static GetBottomPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[1], ds.normal.y = xs[7] + xs[5], ds.normal.z = xs[11] + xs[9], ds.d = xs[15] + xs[13], ds.normalize()
      }
      static GetPlanesToRef(ss, ds) {
        Bs.GetNearPlaneToRef(ss, ds[0]), Bs.GetFarPlaneToRef(ss, ds[1]), Bs.GetLeftPlaneToRef(ss, ds[2]), Bs.GetRightPlaneToRef(ss, ds[3]), Bs.GetTopPlaneToRef(ss, ds[4]), Bs.GetBottomPlaneToRef(ss, ds[5])
      }
      static IsPointInFrustum(ss, ds) {
        for (let xs = 0; xs < 6; xs++)
          if (ds[xs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  40997: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    var fs = xs(40273);
    class Bs {
      constructor(ss, ds, xs, Bs) {
        this.normal = new fs.o(ss, ds, xs), this.d = Bs
      }
      cGs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Bs(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let ds = 0;
        return 0 !== ss && (ds = 1 / ss), this.normal.x *= ds, this.normal.y *= ds, this.normal.z *= ds, this.d *= ds, this
      }
      transform(ss) {
        const ds = Bs._TmpMatrix;
        ss.invertToRef(ds);
        const xs = ds.m,
          fs = this.normal.x,
          Gs = this.normal.y,
          Ys = this.normal.z,
          Xs = this.d,
          rs = fs * xs[0] + Gs * xs[1] + Ys * xs[2] + Xs * xs[3],
          Es = fs * xs[4] + Gs * xs[5] + Ys * xs[6] + Xs * xs[7],
          qs = fs * xs[8] + Gs * xs[9] + Ys * xs[10] + Xs * xs[11],
          Ns = fs * xs[12] + Gs * xs[13] + Ys * xs[14] + Xs * xs[15];
        return new Bs(rs, Es, qs, Ns)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, ds, xs) {
        const fs = ds.x - ss.x,
          Bs = ds.y - ss.y,
          Gs = ds.z - ss.z,
          Ys = xs.x - ss.x,
          Xs = xs.y - ss.y,
          rs = xs.z - ss.z,
          Es = Bs * rs - Gs * Xs,
          qs = Gs * Ys - fs * rs,
          Ns = fs * Xs - Bs * Ys,
          Ks = Math.sqrt(Es * Es + qs * qs + Ns * Ns);
        let ws;
        return ws = 0 !== Ks ? 1 / Ks : 0, this.normal.x = Es * ws, this.normal.y = qs * ws, this.normal.z = Ns * ws, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, ds) {
        return fs.o.Dot(this.normal, ss) <= ds
      }
      signedDistanceTo(ss) {
        return fs.o.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new Bs(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, ds, xs) {
        const fs = new Bs(0, 0, 0, 0);
        return fs.copyFromPoints(ss, ds, xs), fs
      }
      static FromPositionAndNormal(ss, ds) {
        const xs = new Bs(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, ds, xs)
      }
      static FromPositionAndNormalToRef(ss, ds, xs) {
        return xs.normal.Xk(ds), xs.normal.normalize(), xs.d = -ss.dot(xs.normal), xs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, ds, xs) {
        const Bs = -(ds.x * ss.x + ds.y * ss.y + ds.z * ss.z);
        return fs.o.Dot(xs, ds) + Bs
      }
    }
    Bs._TmpMatrix = fs.d.Identity()
  },
  40271: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      Matrix: () => fs.d,
      Quaternion: () => fs.f,
      RegisterMathVector: () => fs.j,
      TmpVectors: () => fs.k,
      Vector2: () => fs.m,
      kK: () => fs.o,
      Vector4: () => fs.p
    });
    var fs = xs(40273);
    (0, fs.j)()
  },
  41336: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs {
      constructor(ss, ds, xs, fs) {
        this.x = ss, this.y = ds, this.width = xs, this.height = fs
      }
      toGlobal(ss, ds) {
        return new fs(this.x * ss, this.y * ds, this.width * ss, this.height * ds)
      }
      toGlobalToRef(ss, ds, xs) {
        return xs.x = this.x * ss, xs.y = this.y * ds, xs.width = this.width * ss, xs.height = this.height * ds, this
      }
      clone() {
        return new fs(this.x, this.y, this.width, this.height)
      }
    }
  },
  41150: (ss, ds, xs) => {
    function fs() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const ds = 16 * Math.random() | 0;
        return ("x" === ss ? ds : 3 & ds | 8).toString(16)
      }))
    }
    xs.d(ds, {
      d: () => fs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);