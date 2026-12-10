/*! For license information please see b4ruis.298.f84e5fcb.chunk.js.LICENSE.txt */
export const id = 298;
export const ids = [298];
export const modules = {
  43219: ff => {
    ff.exports = function(ff) {
      return null != ff && null != ff.constructor && "function" === typeof ff.constructor.isBuffer && ff.constructor.isBuffer(ff)
    }
  },
  43203: (ff, tf, If) => {
    var bf = If(43207),
      ef = If(43214),
      Lf = If(43219);
    If.g.__TYPEDARRAY_POOL || (If.g.__TYPEDARRAY_POOL = {
      UINT8: ef([32, 0]),
      UINT16: ef([32, 0]),
      UINT32: ef([32, 0]),
      INT8: ef([32, 0]),
      INT16: ef([32, 0]),
      INT32: ef([32, 0]),
      FLOAT: ef([32, 0]),
      DOUBLE: ef([32, 0]),
      DATA: ef([32, 0]),
      UINT8C: ef([32, 0]),
      BUFFER: ef([32, 0])
    });
    var nf = "undefined" !== typeof Uint8ClampedArray,
      Ef = If.g.__TYPEDARRAY_POOL;
    Ef.UINT8C || (Ef.UINT8C = ef([32, 0])), Ef.BUFFER || (Ef.BUFFER = ef([32, 0]));
    var af = Ef.DATA,
      df = Ef.BUFFER;

    function sf(ff) {
      if (ff) {
        var tf = ff.length || ff.byteLength,
          If = bf.log2(tf);
        af[If].push(ff)
      }
    }

    function Df(ff) {
      ff = bf.nextPow2(ff);
      var tf = bf.log2(ff),
        If = af[tf];
      return If.length > 0 ? If.pop() : new ArrayBuffer(ff)
    }

    function zf(ff) {
      return new Uint8Array(Df(ff), 0, ff)
    }

    function uf(ff) {
      return new Uint16Array(Df(2 * ff), 0, ff)
    }

    function Xf(ff) {
      return new Uint32Array(Df(4 * ff), 0, ff)
    }

    function of(ff) {
      return new Int8Array(Df(ff), 0, ff)
    }

    function Cf(ff) {
      return new Int16Array(Df(2 * ff), 0, ff)
    }

    function wf(ff) {
      return new Int32Array(Df(4 * ff), 0, ff)
    }

    function Uf(ff) {
      return new Float32Array(Df(4 * ff), 0, ff)
    }

    function Jf(ff) {
      return new Float64Array(Df(8 * ff), 0, ff)
    }

    function rf(ff) {
      return nf ? new Uint8ClampedArray(Df(ff), 0, ff) : zf(ff)
    }

    function Tf(ff) {
      return new DataView(Df(ff), 0, ff)
    }
    tf.free = function(ff) {
      if (Lf(ff)) df[bf.log2(ff.length)].push(ff);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(ff) && (ff = ff.buffer), !ff) return;
        var tf = ff.length || ff.byteLength,
          If = 0 | bf.log2(tf);
        af[If].push(ff)
      }
    }, tf.freeUint8 = tf.freeUint16 = tf.freeUint32 = tf.freeInt8 = tf.freeInt16 = tf.freeInt32 = tf.freeFloat32 = tf.freeFloat = tf.freeFloat64 = tf.freeDouble = tf.freeUint8Clamped = tf.freeDataView = function(ff) {
      sf(ff.buffer)
    }, tf.freeArrayBuffer = sf, tf.freeBuffer = function(ff) {
      df[bf.log2(ff.length)].push(ff)
    }, tf.malloc = function(ff, tf) {
      if (void 0 === tf || "arraybuffer" === tf) return Df(ff);
      switch (tf) {
        case "uint8":
          return zf(ff);
        case "uint16":
          return uf(ff);
        case "uint32":
          return Xf(ff);
        case "int8":
          return of(ff);
        case "int16":
          return Cf(ff);
        case "int32":
          return wf(ff);
        case "float":
        case "float32":
          return Uf(ff);
        case "double":
        case "float64":
          return Jf(ff);
        case "uint8_clamped":
          return rf(ff);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return Tf(ff);
        default:
          return null
      }
      return null
    }, tf.mallocArrayBuffer = Df, tf.mallocUint8 = zf, tf.mallocUint16 = uf, tf.mallocUint32 = Xf, tf.mallocInt8 = of, tf.mallocInt16 = Cf, tf.mallocInt32 = wf, tf.mallocFloat32 = tf.mallocFloat = Uf, tf.mallocFloat64 = tf.mallocDouble = Jf, tf.mallocUint8Clamped = rf, tf.mallocDataView = Tf, tf.clearCache = function() {
      for (var ff = 0; ff < 32; ++ff) Ef.UINT8[ff].length = 0, Ef.UINT16[ff].length = 0, Ef.UINT32[ff].length = 0, Ef.INT8[ff].length = 0, Ef.INT16[ff].length = 0, Ef.INT32[ff].length = 0, Ef.FLOAT[ff].length = 0, Ef.DOUBLE[ff].length = 0, Ef.UINT8C[ff].length = 0, af[ff].length = 0, df[ff].length = 0
    }
  },
  43207: (ff, tf) => {
    function If(ff) {
      var tf = 32;
      return (ff &= -ff) && tf--, 65535 & ff && (tf -= 16), 16711935 & ff && (tf -= 8), 252645135 & ff && (tf -= 4), 858993459 & ff && (tf -= 2), 1431655765 & ff && (tf -= 1), tf
    }
    tf.INT_BITS = 32, tf.INT_MAX = 2147483647, tf.INT_MIN = -1 << 31, tf.sign = function(ff) {
      return (ff > 0) - (ff < 0)
    }, tf.abs = function(ff) {
      var tf = ff >> 31;
      return (ff ^ tf) - tf
    }, tf.min = function(ff, tf) {
      return tf ^ (ff ^ tf) & -(ff < tf)
    }, tf.max = function(ff, tf) {
      return ff ^ (ff ^ tf) & -(ff < tf)
    }, tf.isPow2 = function(ff) {
      return !(ff & ff - 1) && !!ff
    }, tf.log2 = function(ff) {
      var tf, If;
      return tf = (ff > 65535) << 4, tf |= If = ((ff >>>= tf) > 255) << 3, tf |= If = ((ff >>>= If) > 15) << 2, (tf |= If = ((ff >>>= If) > 3) << 1) | (ff >>>= If) >> 1
    }, tf.log10 = function(ff) {
      return ff >= 1e9 ? 9 : ff >= 1e8 ? 8 : ff >= 1e7 ? 7 : ff >= 1e6 ? 6 : ff >= 1e5 ? 5 : ff >= 1e4 ? 4 : ff >= 1e3 ? 3 : ff >= 100 ? 2 : ff >= 10 ? 1 : 0
    }, tf.popCount = function(ff) {
      return 16843009 * ((ff = (858993459 & (ff -= ff >>> 1 & 1431655765)) + (ff >>> 2 & 858993459)) + (ff >>> 4) & 252645135) >>> 24
    }, tf.countTrailingZeros = If, tf.nextPow2 = function(ff) {
      return ff += 0 === ff, --ff, ff |= ff >>> 1, ff |= ff >>> 2, ff |= ff >>> 4, ff |= ff >>> 8, (ff |= ff >>> 16) + 1
    }, tf.prevPow2 = function(ff) {
      return ff |= ff >>> 1, ff |= ff >>> 2, ff |= ff >>> 4, ff |= ff >>> 8, (ff |= ff >>> 16) - (ff >>> 1)
    }, tf.parity = function(ff) {
      return ff ^= ff >>> 16, ff ^= ff >>> 8, ff ^= ff >>> 4, 27030 >>> (ff &= 15) & 1
    };
    var bf = new Array(256);
    ! function(ff) {
      for (var tf = 0; tf < 256; ++tf) {
        var If = tf,
          bf = tf,
          ef = 7;
        for (If >>>= 1; If; If >>>= 1) bf <<= 1, bf |= 1 & If, --ef;
        ff[tf] = bf << ef & 255
      }
    }(bf), tf.reverse = function(ff) {
      return bf[255 & ff] << 24 | bf[ff >>> 8 & 255] << 16 | bf[ff >>> 16 & 255] << 8 | bf[ff >>> 24 & 255]
    }, tf.interleave2 = function(ff, tf) {
      return (ff = 1431655765 & ((ff = 858993459 & ((ff = 252645135 & ((ff = 16711935 & ((ff &= 65535) | ff << 8)) | ff << 4)) | ff << 2)) | ff << 1)) | (tf = 1431655765 & ((tf = 858993459 & ((tf = 252645135 & ((tf = 16711935 & ((tf &= 65535) | tf << 8)) | tf << 4)) | tf << 2)) | tf << 1)) << 1
    }, tf.deinterleave2 = function(ff, tf) {
      return (ff = 65535 & ((ff = 16711935 & ((ff = 252645135 & ((ff = 858993459 & ((ff = ff >>> tf & 1431655765) | ff >>> 1)) | ff >>> 2)) | ff >>> 4)) | ff >>> 16)) << 16 >> 16
    }, tf.interleave3 = function(ff, tf, If) {
      return ff = 1227133513 & ((ff = 3272356035 & ((ff = 251719695 & ((ff = 4278190335 & ((ff &= 1023) | ff << 16)) | ff << 8)) | ff << 4)) | ff << 2), (ff |= (tf = 1227133513 & ((tf = 3272356035 & ((tf = 251719695 & ((tf = 4278190335 & ((tf &= 1023) | tf << 16)) | tf << 8)) | tf << 4)) | tf << 2)) << 1) | (If = 1227133513 & ((If = 3272356035 & ((If = 251719695 & ((If = 4278190335 & ((If &= 1023) | If << 16)) | If << 8)) | If << 4)) | If << 2)) << 2
    }, tf.deinterleave3 = function(ff, tf) {
      return (ff = 1023 & ((ff = 4278190335 & ((ff = 251719695 & ((ff = 3272356035 & ((ff = ff >>> tf & 1227133513) | ff >>> 2)) | ff >>> 4)) | ff >>> 8)) | ff >>> 16)) << 22 >> 22
    }, tf.nextCombination = function(ff) {
      var tf = ff | ff - 1;
      return tf + 1 | (~tf & -~tf) - 1 >>> If(ff) + 1
    }
  },
  43197: (ff, tf, If) => {
    ff.exports = function(ff, tf, If) {
      switch (arguments.length) {
        case 1:
          return bf = [], df(ef = ff, ef, sf, !0), bf;
        case 2:
          return "function" === typeof tf ? df(ff, ff, tf, !0) : function(ff, tf) {
            return bf = [], df(ff, tf, sf, !1), bf
          }(ff, tf);
        case 3:
          return df(ff, tf, If, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var ef
    };
    var bf, ef = If(43203),
      Lf = If(43221),
      nf = If(43236);

    function Ef(ff, tf) {
      for (var If = 0; If < ff; ++If)
        if (!(tf[If] <= tf[If + ff])) return !0;
      return !1
    }

    function af(ff, tf, If, bf) {
      for (var ef = 0, Lf = 0, nf = 0, af = ff.length; nf < af; ++nf) {
        var df = ff[nf];
        if (!Ef(tf, df)) {
          for (var sf = 0; sf < 2 * tf; ++sf) If[ef++] = df[sf];
          bf[Lf++] = nf
        }
      }
      return Lf
    }

    function df(ff, tf, If, bf) {
      var Ef = ff.length,
        df = tf.length;
      if (!(Ef <= 0 || df <= 0)) {
        var sf = ff[0].length >>> 1;
        if (!(sf <= 0)) {
          var Df, zf = ef.mallocDouble(2 * sf * Ef),
            uf = ef.mallocInt32(Ef);
          if ((Ef = af(ff, sf, zf, uf)) > 0) {
            if (1 === sf && bf) Lf.init(Ef), Df = Lf.sweepComplete(sf, If, 0, Ef, zf, uf, 0, Ef, zf, uf);
            else {
              var Xf = ef.mallocDouble(2 * sf * df),
                of = ef.mallocInt32(df);
              (df = af(tf, sf, Xf, of)) > 0 && (Lf.init(Ef + df), Df = 1 === sf ? Lf.sweepBipartite(sf, If, 0, Ef, zf, uf, 0, df, Xf, of) : nf(sf, If, bf, Ef, zf, uf, df, Xf, of), ef.free(Xf), ef.free(of))
            }
            ef.free(zf), ef.free(uf)
          }
          return Df
        }
      }
    }

    function sf(ff, tf) {
      bf.push([ff, tf])
    }
  },
  43238: (ff, tf) => {
    var If = "d",
      bf = "ax",
      ef = "fp",
      Lf = "es",
      nf = "rs",
      Ef = "re",
      af = "rb",
      df = "bs",
      sf = "be",
      Df = "bb",
      zf = [If, bf, "vv", nf, Ef, af, "ri", df, sf, Df, "bi"];

    function uf(ff) {
      var tf = "bruteForce" + (ff ? "Full" : "Partial"),
        bf = [],
        nf = zf.slice();
      ff || nf.splice(3, 0, ef);
      var Ef = ["function " + tf + "(" + nf.join() + "){"];

      function af(tf, ef) {
        var nf = function(ff, tf, bf) {
          var ef = "bruteForce" + (ff ? "Red" : "Blue") + (tf ? "Flip" : "") + (bf ? "Full" : ""),
            nf = ["function ", ef, "(", zf.join(), "){", "var ", Lf, "=2*", If, ";"],
            Ef = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            af = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (bf ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return ff ? nf.push(Ef, "Q", ":", af) : nf.push(af, "Q", ":", Ef), bf ? nf.push("if(y1<x0||x1<y0)continue;") : tf ? nf.push("if(y0<=x0||x1<y0)continue;") : nf.push("if(y0<x0||x1<y0)continue;"), nf.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), tf ? nf.push("yi,xi") : nf.push("xi,yi"), nf.push(");if(rv!==void 0)return rv;}}}"), {
            name: ef,
            code: nf.join("")
          }
        }(tf, ef, ff);
        bf.push(nf.code), Ef.push("return " + nf.name + "(" + zf.join() + ");")
      }
      Ef.push("if(re-rs>be-bs){"), ff ? (af(!0, !1), Ef.push("}else{"), af(!1, !1)) : (Ef.push("if(fp){"), af(!0, !0), Ef.push("}else{"), af(!0, !1), Ef.push("}}else{if(fp){"), af(!1, !0), Ef.push("}else{"), af(!1, !1), Ef.push("}")), Ef.push("}}return " + tf);
      var df = bf.join("") + Ef.join("");
      return new Function(df)()
    }
    tf.partial = uf(!1), tf.full = uf(!0)
  },
  43236: (ff, tf, If) => {
    ff.exports = function(ff, tf, If, Lf, sf, Qf, Yf, Af, Sf) {
      ! function(ff, tf) {
        var If = 8 * ef.log2(tf + 1) * (ff + 1) | 0,
          Lf = ef.nextPow2(rf * If);
        Of.length < Lf && (bf.free(Of), Of = bf.mallocInt32(Lf));
        var nf = ef.nextPow2(Tf * If);
        kf.length < nf && (bf.free(kf), kf = bf.mallocDouble(nf))
      }(ff, Lf + Yf);
      var Vf, jf = 0,
        Rf = 2 * ff;
      Kf(jf++, 0, 0, Lf, 0, Yf, If ? 16 : 0, -1 / 0, 1 / 0), If || Kf(jf++, 0, 0, Yf, 0, Lf, 1, -1 / 0, 1 / 0);
      for (; jf > 0;) {
        var Pf = (jf -= 1) * rf,
          yf = Of[Pf],
          mf = Of[Pf + 1],
          hf = Of[Pf + 2],
          vf = Of[Pf + 3],
          Nf = Of[Pf + 4],
          Gf = Of[Pf + 5],
          Zf = jf * Tf,
          xf = kf[Zf],
          Mf = kf[Zf + 1],
          Wf = 1 & Gf,
          qf = !!(16 & Gf),
          gf = sf,
          pf = Qf,
          Ff = Af,
          Hf = Sf;
        if (Wf && (gf = Af, pf = Sf, Ff = sf, Hf = Qf), !(2 & Gf && mf >= (hf = Cf(ff, yf, mf, hf, gf, pf, Mf))) && !(4 & Gf && (mf = wf(ff, yf, mf, hf, gf, pf, xf)) >= hf)) {
          var ft = hf - mf,
            tt = Nf - vf;
          if (qf) {
            if (ff * ft * (ft + tt) < uf) {
              if (void 0 !== (Vf = af.scanComplete(ff, yf, tf, mf, hf, gf, pf, vf, Nf, Ff, Hf))) return Vf;
              continue
            }
          } else {
            if (ff * Math.min(ft, tt) < Df) {
              if (void 0 !== (Vf = nf(ff, yf, tf, Wf, mf, hf, gf, pf, vf, Nf, Ff, Hf))) return Vf;
              continue
            }
            if (ff * ft * tt < zf) {
              if (void 0 !== (Vf = af.scanBipartite(ff, yf, tf, Wf, mf, hf, gf, pf, vf, Nf, Ff, Hf))) return Vf;
              continue
            }
          }
          var It = Xf(ff, yf, mf, hf, gf, pf, xf, Mf);
          if (mf < It)
            if (ff * (It - mf) < Df) {
              if (void 0 !== (Vf = Ef(ff, yf + 1, tf, mf, It, gf, pf, vf, Nf, Ff, Hf))) return Vf
            } else if (yf === ff - 2) {
            if (void 0 !== (Vf = Wf ? af.sweepBipartite(ff, tf, vf, Nf, Ff, Hf, mf, It, gf, pf) : af.sweepBipartite(ff, tf, mf, It, gf, pf, vf, Nf, Ff, Hf))) return Vf
          } else Kf(jf++, yf + 1, mf, It, vf, Nf, Wf, -1 / 0, 1 / 0), Kf(jf++, yf + 1, vf, Nf, mf, It, 1 ^ Wf, -1 / 0, 1 / 0);
          if (It < hf) {
            var bt = df(ff, yf, vf, Nf, Ff, Hf),
              et = Ff[Rf * bt + yf],
              Lt = of(ff, yf, bt, Nf, Ff, Hf, et);
            if (Lt < Nf && Kf(jf++, yf, It, hf, Lt, Nf, (4 | Wf) + (qf ? 16 : 0), et, Mf), vf < bt && Kf(jf++, yf, It, hf, vf, bt, (2 | Wf) + (qf ? 16 : 0), xf, et), bt + 1 === Lt) {
              if (void 0 !== (Vf = qf ? Bf(ff, yf, tf, It, hf, gf, pf, bt, Ff, Hf[bt]) : lf(ff, yf, tf, Wf, It, hf, gf, pf, bt, Ff, Hf[bt]))) return Vf
            } else if (bt < Lt) {
              var nt;
              if (qf) {
                if (It < (nt = Uf(ff, yf, It, hf, gf, pf, et))) {
                  var Et = of(ff, yf, It, nt, gf, pf, et);
                  if (yf === ff - 2) {
                    if (It < Et && void 0 !== (Vf = af.sweepComplete(ff, tf, It, Et, gf, pf, bt, Lt, Ff, Hf))) return Vf;
                    if (Et < nt && void 0 !== (Vf = af.sweepBipartite(ff, tf, Et, nt, gf, pf, bt, Lt, Ff, Hf))) return Vf
                  } else It < Et && Kf(jf++, yf + 1, It, Et, bt, Lt, 16, -1 / 0, 1 / 0), Et < nt && (Kf(jf++, yf + 1, Et, nt, bt, Lt, 0, -1 / 0, 1 / 0), Kf(jf++, yf + 1, bt, Lt, Et, nt, 1, -1 / 0, 1 / 0))
                }
              } else It < (nt = Wf ? Jf(ff, yf, It, hf, gf, pf, et) : Uf(ff, yf, It, hf, gf, pf, et)) && (yf === ff - 2 ? Vf = Wf ? af.sweepBipartite(ff, tf, bt, Lt, Ff, Hf, It, nt, gf, pf) : af.sweepBipartite(ff, tf, It, nt, gf, pf, bt, Lt, Ff, Hf) : (Kf(jf++, yf + 1, It, nt, bt, Lt, Wf, -1 / 0, 1 / 0), Kf(jf++, yf + 1, bt, Lt, It, nt, 1 ^ Wf, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var bf = If(43203),
      ef = If(43207),
      Lf = If(43238),
      nf = Lf.partial,
      Ef = Lf.full,
      af = If(43221),
      df = If(43240),
      sf = If(43242),
      Df = 128,
      zf = 1 << 22,
      uf = 1 << 22,
      Xf = sf("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      of = sf("lo===p0", ["p0"]),
      Cf = sf("lo<p0", ["p0"]),
      wf = sf("hi<=p0", ["p0"]),
      Uf = sf("lo<=p0&&p0<=hi", ["p0"]),
      Jf = sf("lo<p0&&p0<=hi", ["p0"]),
      rf = 6,
      Tf = 2,
      Of = bf.mallocInt32(1024),
      kf = bf.mallocDouble(1024);

    function Kf(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
      var df = rf * ff;
      Of[df] = tf, Of[df + 1] = If, Of[df + 2] = bf, Of[df + 3] = ef, Of[df + 4] = Lf, Of[df + 5] = nf;
      var sf = Tf * ff;
      kf[sf] = Ef, kf[sf + 1] = af
    }

    function lf(ff, tf, If, bf, ef, Lf, nf, Ef, af, df, sf) {
      var Df = 2 * ff,
        zf = af * Df,
        uf = df[zf + tf];
      ff: for (var Xf = ef, of = ef * Df; Xf < Lf; ++Xf, of += Df) {
        var Cf = nf[of + tf],
          wf = nf[of + tf + ff];
        if (!(uf < Cf || wf < uf) && (!bf || uf !== Cf)) {
          for (var Uf, Jf = Ef[Xf], rf = tf + 1; rf < ff; ++rf) {
            Cf = nf[of + rf], wf = nf[of + rf + ff];
            var Tf = df[zf + rf],
              Of = df[zf + rf + ff];
            if (wf < Tf || Of < Cf) continue ff
          }
          if (void 0 !== (Uf = bf ? If(sf, Jf) : If(Jf, sf))) return Uf
        }
      }
    }

    function Bf(ff, tf, If, bf, ef, Lf, nf, Ef, af, df) {
      var sf = 2 * ff,
        Df = Ef * sf,
        zf = af[Df + tf];
      ff: for (var uf = bf, Xf = bf * sf; uf < ef; ++uf, Xf += sf) {
        var of = nf[uf];
        if (of !== df) {
          var Cf = Lf[Xf + tf],
            wf = Lf[Xf + tf + ff];
          if (!(zf < Cf || wf < zf)) {
            for (var Uf = tf + 1; Uf < ff; ++Uf) {
              Cf = Lf[Xf + Uf], wf = Lf[Xf + Uf + ff];
              var Jf = af[Df + Uf],
                rf = af[Df + Uf + ff];
              if (wf < Jf || rf < Cf) continue ff
            }
            var Tf = If(of, df);
            if (void 0 !== Tf) return Tf
          }
        }
      }
    }
  },
  43240: (ff, tf, If) => {
    ff.exports = function(ff, tf, If, nf, Ef, af) {
      if (nf <= If + 1) return If;
      var df = If,
        sf = nf,
        Df = nf + If >>> 1,
        zf = 2 * ff,
        uf = Df,
        Xf = Ef[zf * Df + tf];
      for (; df < sf;) {
        if (sf - df < ef) {
          Lf(ff, tf, df, sf, Ef, af), Xf = Ef[zf * Df + tf];
          break
        }
        var of = sf - df, Cf = Math.random() * of + df | 0, wf = Ef[zf * Cf + tf], Uf = Math.random() * of + df | 0, Jf = Ef[zf * Uf + tf], rf = Math.random() * of + df | 0, Tf = Ef[zf * rf + tf];
        wf <= Jf ? Tf >= Jf ? (uf = Uf, Xf = Jf) : wf >= Tf ? (uf = Cf, Xf = wf) : (uf = rf, Xf = Tf) : Jf >= Tf ? (uf = Uf, Xf = Jf) : Tf >= wf ? (uf = Cf, Xf = wf) : (uf = rf, Xf = Tf);
        for (var Of = zf * (sf - 1), kf = zf * uf, Kf = 0; Kf < zf; ++Kf, ++Of, ++kf) {
          var lf = Ef[Of];
          Ef[Of] = Ef[kf], Ef[kf] = lf
        }
        var Bf = af[sf - 1];
        af[sf - 1] = af[uf], af[uf] = Bf;
        for (Of = zf * (sf - 1), kf = zf * (uf = bf(ff, tf, df, sf - 1, Ef, af, Xf)), Kf = 0; Kf < zf; ++Kf, ++Of, ++kf) {
          lf = Ef[Of];
          Ef[Of] = Ef[kf], Ef[kf] = lf
        }
        Bf = af[sf - 1];
        if (af[sf - 1] = af[uf], af[uf] = Bf, Df < uf) {
          for (sf = uf - 1; df < sf && Ef[zf * (sf - 1) + tf] === Xf;) sf -= 1;
          sf += 1
        } else {
          if (!(uf < Df)) break;
          for (df = uf + 1; df < sf && Ef[zf * df + tf] === Xf;) df += 1
        }
      }
      return bf(ff, tf, If, Df, Ef, af, Ef[zf * Df + tf])
    };
    var bf = If(43242)("lo<p0", ["p0"]),
      ef = 8;

    function Lf(ff, tf, If, bf, ef, Lf) {
      for (var nf = 2 * ff, Ef = nf * (If + 1) + tf, af = If + 1; af < bf; ++af, Ef += nf)
        for (var df = ef[Ef], sf = af, Df = nf * (af - 1); sf > If && ef[Df + tf] > df; --sf, Df -= nf) {
          for (var zf = Df, uf = Df + nf, Xf = 0; Xf < nf; ++Xf, ++zf, ++uf) {
            var of = ef[zf];
            ef[zf] = ef[uf], ef[uf] = of
          }
          var Cf = Lf[sf];
          Lf[sf] = Lf[sf - 1], Lf[sf - 1] = Cf
        }
    }
  },
  43242: ff => {
    ff.exports = function(ff, If) {
      var bf = "abcdef".split("").concat(If),
        ef = [];
      ff.indexOf("lo") >= 0 && ef.push("lo=e[k+n]");
      ff.indexOf("hi") >= 0 && ef.push("hi=e[k+o]");
      return bf.push(tf.replace("_", ef.join()).replace("$", ff)), Function.apply(void 0, bf)
    };
    var tf = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  43229: ff => {
    ff.exports = function(ff, bf) {
      bf <= 4 * tf ? If(0, bf - 1, ff) : df(0, bf - 1, ff)
    };
    var tf = 32;

    function If(ff, tf, If) {
      for (var bf = 2 * (ff + 1), ef = ff + 1; ef <= tf; ++ef) {
        for (var Lf = If[bf++], nf = If[bf++], Ef = ef, af = bf - 2; Ef-- > ff;) {
          var df = If[af - 2],
            sf = If[af - 1];
          if (df < Lf) break;
          if (df === Lf && sf < nf) break;
          If[af] = df, If[af + 1] = sf, af -= 2
        }
        If[af] = Lf, If[af + 1] = nf
      }
    }

    function bf(ff, tf, If) {
      tf *= 2;
      var bf = If[ff *= 2],
        ef = If[ff + 1];
      If[ff] = If[tf], If[ff + 1] = If[tf + 1], If[tf] = bf, If[tf + 1] = ef
    }

    function ef(ff, tf, If) {
      tf *= 2, If[ff *= 2] = If[tf], If[ff + 1] = If[tf + 1]
    }

    function Lf(ff, tf, If, bf) {
      tf *= 2, If *= 2;
      var ef = bf[ff *= 2],
        Lf = bf[ff + 1];
      bf[ff] = bf[tf], bf[ff + 1] = bf[tf + 1], bf[tf] = bf[If], bf[tf + 1] = bf[If + 1], bf[If] = ef, bf[If + 1] = Lf
    }

    function nf(ff, tf, If, bf, ef) {
      tf *= 2, ef[ff *= 2] = ef[tf], ef[tf] = If, ef[ff + 1] = ef[tf + 1], ef[tf + 1] = bf
    }

    function Ef(ff, tf, If) {
      tf *= 2;
      var bf = If[ff *= 2],
        ef = If[tf];
      return !(bf < ef) && (bf !== ef || If[ff + 1] > If[tf + 1])
    }

    function af(ff, tf, If, bf) {
      var ef = bf[ff *= 2];
      return ef < tf || ef === tf && bf[ff + 1] < If
    }

    function df(ff, sf, Df) {
      var zf = (sf - ff + 1) / 6 | 0,
        uf = ff + zf,
        Xf = sf - zf,
        of = ff + sf >> 1,
        Cf = of - zf,
        wf = of + zf,
        Uf = uf,
        Jf = Cf,
        rf = of,
        Tf = wf,
        Of = Xf,
        kf = ff + 1,
        Kf = sf - 1,
        lf = 0;
      Ef(Uf, Jf, Df) && (lf = Uf, Uf = Jf, Jf = lf), Ef(Tf, Of, Df) && (lf = Tf, Tf = Of, Of = lf), Ef(Uf, rf, Df) && (lf = Uf, Uf = rf, rf = lf), Ef(Jf, rf, Df) && (lf = Jf, Jf = rf, rf = lf), Ef(Uf, Tf, Df) && (lf = Uf, Uf = Tf, Tf = lf), Ef(rf, Tf, Df) && (lf = rf, rf = Tf, Tf = lf), Ef(Jf, Of, Df) && (lf = Jf, Jf = Of, Of = lf), Ef(Jf, rf, Df) && (lf = Jf, Jf = rf, rf = lf), Ef(Tf, Of, Df) && (lf = Tf, Tf = Of, Of = lf);
      for (var Bf = Df[2 * Jf], Qf = Df[2 * Jf + 1], Yf = Df[2 * Tf], Af = Df[2 * Tf + 1], Sf = 2 * Uf, Vf = 2 * rf, jf = 2 * Of, Rf = 2 * uf, Pf = 2 * of, yf = 2 * Xf, mf = 0; mf < 2; ++mf) {
        var hf = Df[Sf + mf],
          vf = Df[Vf + mf],
          Nf = Df[jf + mf];
        Df[Rf + mf] = hf, Df[Pf + mf] = vf, Df[yf + mf] = Nf
      }
      ef(Cf, ff, Df), ef(wf, sf, Df);
      for (var Gf = kf; Gf <= Kf; ++Gf)
        if (af(Gf, Bf, Qf, Df)) Gf !== kf && bf(Gf, kf, Df), ++kf;
        else if (!af(Gf, Yf, Af, Df))
        for (;;) {
          if (af(Kf, Yf, Af, Df)) {
            af(Kf, Bf, Qf, Df) ? (Lf(Gf, kf, Kf, Df), ++kf, --Kf) : (bf(Gf, Kf, Df), --Kf);
            break
          }
          if (--Kf < Gf) break
        }
      nf(ff, kf - 1, Bf, Qf, Df), nf(sf, Kf + 1, Yf, Af, Df), kf - 2 - ff <= tf ? If(ff, kf - 2, Df) : df(ff, kf - 2, Df), sf - (Kf + 2) <= tf ? If(Kf + 2, sf, Df) : df(Kf + 2, sf, Df), Kf - kf <= tf ? If(kf, Kf, Df) : df(kf, Kf, Df)
    }
  },
  43221: (ff, tf, If) => {
    ff.exports = {
      init: function(ff) {
        var tf = ef.nextPow2(ff);
        af.length < tf && (bf.free(af), af = bf.mallocInt32(tf));
        df.length < tf && (bf.free(df), df = bf.mallocInt32(tf));
        sf.length < tf && (bf.free(sf), sf = bf.mallocInt32(tf));
        Df.length < tf && (bf.free(Df), Df = bf.mallocInt32(tf));
        zf.length < tf && (bf.free(zf), zf = bf.mallocInt32(tf));
        uf.length < tf && (bf.free(uf), uf = bf.mallocInt32(tf));
        var If = 8 * tf;
        Xf.length < If && (bf.free(Xf), Xf = bf.mallocDouble(If))
      },
      sweepBipartite: function(ff, tf, If, bf, ef, Ef, zf, uf, wf, Uf) {
        for (var Jf = 0, rf = 2 * ff, Tf = ff - 1, Of = rf - 1, kf = If; kf < bf; ++kf) {
          var Kf = Ef[kf],
            lf = rf * kf;
          Xf[Jf++] = ef[lf + Tf], Xf[Jf++] = -(Kf + 1), Xf[Jf++] = ef[lf + Of], Xf[Jf++] = Kf
        }
        for (kf = zf; kf < uf; ++kf) {
          Kf = Uf[kf] + nf;
          var Bf = rf * kf;
          Xf[Jf++] = wf[Bf + Tf], Xf[Jf++] = -Kf, Xf[Jf++] = wf[Bf + Of], Xf[Jf++] = Kf
        }
        var Qf = Jf >>> 1;
        Lf(Xf, Qf);
        var Yf = 0,
          Af = 0;
        for (kf = 0; kf < Qf; ++kf) {
          var Sf = 0 | Xf[2 * kf + 1];
          if (Sf >= nf) of(sf, Df, Af--, Sf = Sf - nf | 0);
          else if (Sf >= 0) of(af, df, Yf--, Sf);
          else if (Sf <= -nf) {
            Sf = -Sf - nf | 0;
            for (var Vf = 0; Vf < Yf; ++Vf) {
              if (void 0 !== (jf = tf(af[Vf], Sf))) return jf
            }
            Cf(sf, Df, Af++, Sf)
          } else {
            Sf = -Sf - 1 | 0;
            for (Vf = 0; Vf < Af; ++Vf) {
              var jf;
              if (void 0 !== (jf = tf(Sf, sf[Vf]))) return jf
            }
            Cf(af, df, Yf++, Sf)
          }
        }
      },
      sweepComplete: function(ff, tf, If, bf, ef, nf, Ef, wf, Uf, Jf) {
        for (var rf = 0, Tf = 2 * ff, Of = ff - 1, kf = Tf - 1, Kf = If; Kf < bf; ++Kf) {
          var lf = nf[Kf] + 1 << 1,
            Bf = Tf * Kf;
          Xf[rf++] = ef[Bf + Of], Xf[rf++] = -lf, Xf[rf++] = ef[Bf + kf], Xf[rf++] = lf
        }
        for (Kf = Ef; Kf < wf; ++Kf) {
          lf = Jf[Kf] + 1 << 1;
          var Qf = Tf * Kf;
          Xf[rf++] = Uf[Qf + Of], Xf[rf++] = 1 | -lf, Xf[rf++] = Uf[Qf + kf], Xf[rf++] = 1 | lf
        }
        var Yf = rf >>> 1;
        Lf(Xf, Yf);
        var Af = 0,
          Sf = 0,
          Vf = 0;
        for (Kf = 0; Kf < Yf; ++Kf) {
          var jf = 0 | Xf[2 * Kf + 1],
            Rf = 1 & jf;
          if (Kf < Yf - 1 && jf >> 1 === Xf[2 * Kf + 3] >> 1 && (Rf = 2, Kf += 1), jf < 0) {
            for (var Pf = -(jf >> 1) - 1, yf = 0; yf < Vf; ++yf) {
              if (void 0 !== (mf = tf(zf[yf], Pf))) return mf
            }
            if (0 !== Rf)
              for (yf = 0; yf < Af; ++yf) {
                if (void 0 !== (mf = tf(af[yf], Pf))) return mf
              }
            if (1 !== Rf)
              for (yf = 0; yf < Sf; ++yf) {
                var mf;
                if (void 0 !== (mf = tf(sf[yf], Pf))) return mf
              }
            0 === Rf ? Cf(af, df, Af++, Pf) : 1 === Rf ? Cf(sf, Df, Sf++, Pf) : 2 === Rf && Cf(zf, uf, Vf++, Pf)
          } else {
            Pf = (jf >> 1) - 1;
            0 === Rf ? of(af, df, Af--, Pf) : 1 === Rf ? of(sf, Df, Sf--, Pf) : 2 === Rf && of(zf, uf, Vf--, Pf)
          }
        }
      },
      scanBipartite: function(ff, tf, If, bf, ef, Ef, sf, Df, zf, uf, wf, Uf) {
        var Jf = 0,
          rf = 2 * ff,
          Tf = tf,
          Of = tf + ff,
          kf = 1,
          Kf = 1;
        bf ? Kf = nf : kf = nf;
        for (var lf = ef; lf < Ef; ++lf) {
          var Bf = lf + kf,
            Qf = rf * lf;
          Xf[Jf++] = sf[Qf + Tf], Xf[Jf++] = -Bf, Xf[Jf++] = sf[Qf + Of], Xf[Jf++] = Bf
        }
        for (lf = zf; lf < uf; ++lf) {
          Bf = lf + Kf;
          var Yf = rf * lf;
          Xf[Jf++] = wf[Yf + Tf], Xf[Jf++] = -Bf
        }
        var Af = Jf >>> 1;
        Lf(Xf, Af);
        var Sf = 0;
        for (lf = 0; lf < Af; ++lf) {
          var Vf = 0 | Xf[2 * lf + 1];
          if (Vf < 0) {
            var jf = !1;
            if ((Bf = -Vf) >= nf ? (jf = !bf, Bf -= nf) : (jf = !!bf, Bf -= 1), jf) Cf(af, df, Sf++, Bf);
            else {
              var Rf = Uf[Bf],
                Pf = rf * Bf,
                yf = wf[Pf + tf + 1],
                mf = wf[Pf + tf + 1 + ff];
              ff: for (var hf = 0; hf < Sf; ++hf) {
                var vf = af[hf],
                  Nf = rf * vf;
                if (!(mf < sf[Nf + tf + 1] || sf[Nf + tf + 1 + ff] < yf)) {
                  for (var Gf = tf + 2; Gf < ff; ++Gf)
                    if (wf[Pf + Gf + ff] < sf[Nf + Gf] || sf[Nf + Gf + ff] < wf[Pf + Gf]) continue ff;
                  var Zf, xf = Df[vf];
                  if (void 0 !== (Zf = bf ? If(Rf, xf) : If(xf, Rf))) return Zf
                }
              }
            }
          } else of(af, df, Sf--, Vf - kf)
        }
      },
      scanComplete: function(ff, tf, If, bf, ef, Ef, df, sf, Df, zf, uf) {
        for (var of = 0, Cf = 2 * ff, wf = tf, Uf = tf + ff, Jf = bf; Jf < ef; ++Jf) {
          var rf = Jf + nf,
            Tf = Cf * Jf;
          Xf[of ++] = Ef[Tf + wf], Xf[of ++] = -rf, Xf[of ++] = Ef[Tf + Uf], Xf[of ++] = rf
        }
        for (Jf = sf; Jf < Df; ++Jf) {
          rf = Jf + 1;
          var Of = Cf * Jf;
          Xf[of ++] = zf[Of + wf], Xf[of ++] = -rf
        }
        var kf = of >>> 1;
        Lf(Xf, kf);
        var Kf = 0;
        for (Jf = 0; Jf < kf; ++Jf) {
          var lf = 0 | Xf[2 * Jf + 1];
          if (lf < 0) {
            if ((rf = -lf) >= nf) af[Kf++] = rf - nf;
            else {
              var Bf = uf[rf -= 1],
                Qf = Cf * rf,
                Yf = zf[Qf + tf + 1],
                Af = zf[Qf + tf + 1 + ff];
              ff: for (var Sf = 0; Sf < Kf; ++Sf) {
                var Vf = af[Sf],
                  jf = df[Vf];
                if (jf === Bf) break;
                var Rf = Cf * Vf;
                if (!(Af < Ef[Rf + tf + 1] || Ef[Rf + tf + 1 + ff] < Yf)) {
                  for (var Pf = tf + 2; Pf < ff; ++Pf)
                    if (zf[Qf + Pf + ff] < Ef[Rf + Pf] || Ef[Rf + Pf + ff] < zf[Qf + Pf]) continue ff;
                  var yf = If(jf, Bf);
                  if (void 0 !== yf) return yf
                }
              }
            }
          } else {
            for (rf = lf - nf, Sf = Kf - 1; Sf >= 0; --Sf)
              if (af[Sf] === rf) {
                for (Pf = Sf + 1; Pf < Kf; ++Pf) af[Pf - 1] = af[Pf];
                break
              }-- Kf
          }
        }
      }
    };
    var bf = If(43203),
      ef = If(43207),
      Lf = If(43229),
      nf = 1 << 28,
      Ef = 1024,
      af = bf.mallocInt32(Ef),
      df = bf.mallocInt32(Ef),
      sf = bf.mallocInt32(Ef),
      Df = bf.mallocInt32(Ef),
      zf = bf.mallocInt32(Ef),
      uf = bf.mallocInt32(Ef),
      Xf = bf.mallocDouble(8192);

    function of(ff, tf, If, bf) {
      var ef = tf[bf],
        Lf = ff[If - 1];
      ff[ef] = Lf, tf[Lf] = ef
    }

    function Cf(ff, tf, If, bf) {
      ff[If] = bf, tf[bf] = If
    }
  },
  43214: ff => {
    function tf(ff, If, bf) {
      var ef = 0 | ff[bf];
      if (ef <= 0) return [];
      var Lf, nf = new Array(ef);
      if (bf === ff.length - 1)
        for (Lf = 0; Lf < ef; ++Lf) nf[Lf] = If;
      else
        for (Lf = 0; Lf < ef; ++Lf) nf[Lf] = tf(ff, If, bf + 1);
      return nf
    }
    ff.exports = function(ff, If) {
      switch ("undefined" === typeof If && (If = 0), typeof ff) {
        case "number":
          if (ff > 0) return function(ff, tf) {
            var If, bf;
            for (If = new Array(ff), bf = 0; bf < ff; ++bf) If[bf] = tf;
            return If
          }(0 | ff, If);
          break;
        case "object":
          if ("number" === typeof ff.length) return tf(ff, If, 0)
      }
      return []
    }
  },
  43158: (ff, tf, If) => {
    ff.exports = function() {
      var ff = this;
      this.components = {}, this.comps = this.components;
      var tf = this.components,
        If = 1,
        ef = {},
        Lf = [],
        nf = [],
        Ef = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function af(ff, If) {
        var bf = tf[If],
          Lf = ef[If],
          nf = Lf.hash[ff];
        nf && (Lf.remove(ff), bf.QV && (bf.multi ? (nf.forEach((tf => {
          tf && bf.QV(ff, tf)
        })), nf.length = 0) : bf.QV(ff, nf)), Ef.removals.push(Lf), df())
      }

      function df() {
        Ef.timeout || (Ef.timeout = !0, setTimeout(sf, 1))
      }

      function sf() {
        Ef.timeout = !1, Df()
      }

      function Df() {
        Ef.multiComps.length && function(ff) {
          for (var tf = 0; tf < ff.length; tf++) {
            var {
              entID: If,
              data: bf
            } = ff[tf], ef = bf.hash[If];
            if (ef) {
              for (var Lf = 0; Lf < ef.length; Lf++) ef[Lf] || (ef.splice(Lf, 1), Lf--);
              0 === ef.length && (bf.remove(If), Ef.removals.push(bf))
            }
          }
          ff.length = 0
        }(Ef.multiComps), Ef.removals.length && function(ff) {
          for (var tf = 0; tf < ff.length; tf++) {
            ff[tf].flush()
          }
          ff.length = 0
        }(Ef.removals)
      }
      this.Kbf = ef, this._systems = Lf, this._renderSystems = nf, this.Bbf = function(tf) {
        var bf = If++;
        return Array.isArray(tf) && tf.forEach((tf => ff.Qq(bf, tf))), bf
      }, this.deleteEntity = function(tf) {
        return Object.keys(ef).forEach((ff => {
          ef[ff].hash[tf] && af(tf, ff)
        })), ff
      }, this.lbf = function(ff) {
        if (!ff) throw new Error("Missing component definition");
        var If = ff.name;
        if (!If) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof If) throw new Error("Component name must be a string.");
        if ("" === If) throw new Error("Component name must be a non-empty string.");
        if (ef[If]) throw new Error(`Component ${If} already exists.`);
        var Ef = {};
        return Ef.name = If, Ef.multi = !!ff.multi, Ef.order = isNaN(ff.order) ? 99 : ff.order, Ef.stateConstructor = ff.stateConstructor || null, Ef.state = ff.state || {}, Ef.aK = ff.aK || null, Ef.QV = ff.QV || null, Ef.system = ff.system || null, Ef.hK = ff.hK || null, tf[If] = Ef, ef[If] = new bf, ef[If]._pendingMultiCleanup = !1, ef[If]._multiCleanupIDs = Ef.multi ? [] : null, Ef.system && (Lf.push(If), Lf.sort(((ff, If) => tf[ff].order - tf[If].order))), Ef.hK && (nf.push(If), nf.sort(((ff, If) => tf[ff].order - tf[If].order))), If
      }, this.overwriteComponent = function(ff, If) {
        var bf = tf[ff];
        if (!bf) throw new Error(`Unknown component: ${ff}`);
        if (!If) throw new Error("Missing component definition");
        if (bf.name !== If.name) throw new Error("Overwriting component must use the same name property.");
        var Ef = {};
        Ef.name = ff, Ef.multi = !!If.multi, Ef.order = isNaN(If.order) ? 99 : If.order, Ef.state = If.state || {}, Ef.aK = If.aK || null, Ef.QV = If.QV || null, Ef.system = If.system || null, Ef.hK = If.hK || null, tf[ff] = Ef, ef[ff]._pendingMultiCleanup = !1, ef[ff]._multiCleanupIDs = Ef.multi ? [] : null;
        var af = Lf.indexOf(ff);
        Ef.system && af < 0 && Lf.push(ff), !Ef.system && af >= 0 && Lf.splice(af, 1), Lf.sort(((ff, If) => tf[ff].order - tf[If].order));
        var df = nf.indexOf(ff);
        Ef.hK && df < 0 && nf.push(ff), !Ef.hK && df >= 0 && nf.splice(df, 1), nf.sort(((ff, If) => tf[ff].order - tf[If].order));
        var sf = Ef.state;
        return this.Abf(ff).forEach((ff => {
          for (var tf in sf) tf in ff || (ff[tf] = sf[tf]);
          Ef.aK && Ef.aK(ff.Sbf, ff)
        })), ff
      }, this.deleteComponent = function(If) {
        var bf = ef[If];
        if (!bf) throw new Error(`Unknown component: ${If}`);
        bf.flush(), bf.list.forEach((ff => {
          ff && af(ff.Sbf || ff[0].Sbf, If)
        }));
        var Ef = Lf.indexOf(If),
          df = nf.indexOf(If);
        return Ef > -1 && Lf.splice(Ef, 1), df > -1 && nf.splice(df, 1), ef[If].dispose(), delete ef[If], delete tf[If], ff
      }, this.Qq = function(ff, If, bf) {
        var Lf, nf = tf[If],
          Ef = ef[If];
        if (!Ef) throw new Error(`Unknown component: ${If}.`);
        if (Ef.hash[ff] && !nf.multi) throw new Error(`Entity ${ff} already has component: ${If}.`);
        if (nf.stateConstructor) {
          if (!(Lf = new nf.stateConstructor).hasOwnProperty("Sbf")) throw new Error(`Component ${nf.name} stateConstructor type does not have property __id`);
          Object.assign(Lf, nf.state, bf)
        } else Lf = {
          Sbf: ff,
          ...nf.state,
          ...bf
        };
        if (Lf.Sbf = ff, nf.multi) {
          var af = Ef.hash[ff];
          af || (af = [], Ef.add(ff, af)), af.push(Lf)
        } else Ef.add(ff, Lf);
        return nf.aK && nf.aK(ff, Lf), this
      }, this.Vbf = function(ff, tf) {
        var If = ef[tf];
        if (!If) throw new Error(`Unknown component: ${tf}.`);
        return !!If.hash[ff]
      }, this.Ybf = function(tf, If) {
        if (!ef[If]) throw new Error(`Unknown component: ${If}.`);
        return af(tf, If), ff
      }, this.getState = function(ff, tf) {
        var If = ef[tf];
        if (!If) throw new Error(`Unknown component: ${tf}.`);
        return If.hash[ff]
      }, this.Abf = function(ff) {
        var tf = ef[ff];
        if (!tf) throw new Error(`Unknown component: ${ff}.`);
        return Df(), tf.list
      }, this.jbf = function(ff) {
        if (!ef[ff]) throw new Error(`Unknown component: ${ff}.`);
        var tf = ef[ff].hash;
        return ff => tf[ff]
      }, this.Rbf = function(ff) {
        if (!ef[ff]) throw new Error(`Unknown component: ${ff}.`);
        var tf = ef[ff].hash;
        return ff => !!tf[ff]
      }, this.tD = function(If) {
        Df();
        for (var bf = 0; bf < Lf.length; bf++) {
          var nf = Lf[bf],
            Ef = tf[nf],
            af = ef[nf];
          Ef.system(If, af.list), Df()
        }
        return ff
      }, this.render = function(If) {
        Df();
        for (var bf = 0; bf < nf.length; bf++) {
          var Lf = nf[bf],
            Ef = tf[Lf],
            af = ef[Lf];
          Ef.hK(If, af.list), Df()
        }
        return ff
      }, this.removeMultiComponent = function(If, bf, Lf) {
        var nf = tf[bf],
          af = ef[bf];
        if (!af) throw new Error(`Unknown component: ${bf}.`);
        if (!nf.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(ff, tf, If, bf) {
          var ef = If.hash[ff];
          if (ef) {
            var Lf = ef[bf];
            Lf && (ef[bf] = null, tf.QV && tf.QV(ff, Lf), Ef.multiComps.push({
              entID: ff,
              data: If
            }), df())
          }
        }(If, nf, af, Lf), ff
      }
    };
    var bf = If(43161)
  },
  43161: ff => {
    function tf(ff, tf) {
      var If = ff._map[tf];
      if (delete ff.hash[tf], delete ff._map[tf], If === ff.list.length - 1) ff.list.pop(), ff._idList.pop();
      else {
        var bf = ff.list.pop();
        ff.list[If] = bf;
        var ef = ff._idList.pop();
        ff._idList[If] = ef, ff._map[ef] = If
      }
    }
    ff.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(ff, tf) {
        if ("number" === typeof this._map[ff]) {
          var If = this._map[ff];
          this.hash[ff] = tf, this.list[If] = tf, this._idList[If] = ff
        } else this._map[ff] = this.list.length, this.hash[ff] = tf, this.list.push(tf), this._idList.push(ff)
      }
      remove(ff) {
        var tf = this._map[ff];
        this.hash[ff] = null, this.list[tf] = null, this._pendingRemovals.push(ff)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var ff = 0; ff < this._pendingRemovals.length; ff++) {
          var If = this._pendingRemovals[ff];
          null === this.hash[If] && tf(this, If)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  43099: ff => {
    ff.exports = function(ff) {
      for (var tf = new Array(ff), If = 0; If < ff; ++If) tf[If] = If;
      return tf
    }
  },
  43103: ff => {
    function tf(ff) {
      return !!ff.constructor && "function" === typeof ff.constructor.isBuffer && ff.constructor.isBuffer(ff)
    }
    ff.exports = function(ff) {
      return null != ff && (tf(ff) || function(ff) {
        return "function" === typeof ff.readFloatLE && "function" === typeof ff.slice && tf(ff.slice(0, 0))
      }(ff) || !!ff._isBuffer)
    }
  },
  43299: (ff, tf, If) => {
    ff = If.nmd(ff);
    var bf = "__lodash_hash_undefined__",
      ef = 9007199254740991,
      Lf = "[object Arguments]",
      nf = "[object Boolean]",
      Ef = "[object Date]",
      af = "[object Function]",
      df = "[object GeneratorFunction]",
      sf = "[object Map]",
      Df = "[object Number]",
      zf = "[object Object]",
      uf = "[object Promise]",
      Xf = "[object RegExp]",
      of = "[object Set]",
      Cf = "[object String]",
      wf = "[object Symbol]",
      Uf = "[object WeakMap]",
      Jf = "[object ArrayBuffer]",
      rf = "[object DataView]",
      Tf = "[object Float32Array]",
      Of = "[object Float64Array]",
      kf = "[object Int8Array]",
      Kf = "[object Int16Array]",
      lf = "[object Int32Array]",
      Bf = "[object Uint8Array]",
      Qf = "[object Uint8ClampedArray]",
      Yf = "[object Uint16Array]",
      Af = "[object Uint32Array]",
      Sf = /\w*$/,
      Vf = /^\[object .+?Constructor\]$/,
      jf = /^(?:0|[1-9]\d*)$/,
      Rf = {};
    Rf[Lf] = Rf["[object Array]"] = Rf[Jf] = Rf[rf] = Rf[nf] = Rf[Ef] = Rf[Tf] = Rf[Of] = Rf[kf] = Rf[Kf] = Rf[lf] = Rf[sf] = Rf[Df] = Rf[zf] = Rf[Xf] = Rf[of] = Rf[Cf] = Rf[wf] = Rf[Bf] = Rf[Qf] = Rf[Yf] = Rf[Af] = !0, Rf["[object Error]"] = Rf[af] = Rf[Uf] = !1;
    var Pf = "object" == typeof If.g && If.g && If.g.Object === Object && If.g,
      yf = "object" == typeof self && self && self.Object === Object && self,
      mf = Pf || yf || Function("return this")(),
      hf = tf && !tf.nodeType && tf,
      vf = hf && ff && !ff.nodeType && ff,
      Nf = vf && vf.exports === hf;

    function Gf(ff, tf) {
      return ff.set(tf[0], tf[1]), ff
    }

    function Zf(ff, tf) {
      return ff.add(tf), ff
    }

    function xf(ff, tf, If, bf) {
      var ef = -1,
        Lf = ff ? ff.length : 0;
      for (bf && Lf && (If = ff[++ef]); ++ef < Lf;) If = tf(If, ff[ef], ef, ff);
      return If
    }

    function Mf(ff) {
      var tf = !1;
      if (null != ff && "function" != typeof ff.toString) try {
        tf = !!(ff + "")
      } catch (If) {}
      return tf
    }

    function Wf(ff) {
      var tf = -1,
        If = Array(ff.size);
      return ff.forEach((function(ff, bf) {
        If[++tf] = [bf, ff]
      })), If
    }

    function qf(ff, tf) {
      return function(If) {
        return ff(tf(If))
      }
    }

    function gf(ff) {
      var tf = -1,
        If = Array(ff.size);
      return ff.forEach((function(ff) {
        If[++tf] = ff
      })), If
    }
    var pf = Array.prototype,
      Ff = Function.prototype,
      Hf = Object.prototype,
      ft = mf["__core-js_shared__"],
      tt = function() {
        var ff = /[^.]+$/.exec(ft && ft.keys && ft.keys.IE_PROTO || "");
        return ff ? "Symbol(src)_1." + ff : ""
      }(),
      It = Ff.toString,
      bt = Hf.hasOwnProperty,
      et = Hf.toString,
      Lt = RegExp("^" + It.call(bt).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      nt = Nf ? mf.ks : void 0,
      Et = mf.Symbol,
      dt = mf.Uint8Array,
      ct = qf(Object.getPrototypeOf, Object),
      st = Object.create,
      Dt = Hf.propertyIsEnumerable,
      zt = pf.splice,
      ut = Object.getOwnPropertySymbols,
      Xt = nt ? nt.isBuffer : void 0,
      ot = qf(Object.keys, Object),
      Ct = Zt(mf, "DataView"),
      wt = Zt(mf, "Map"),
      Ut = Zt(mf, "Promise"),
      Jt = Zt(mf, "Set"),
      rt = Zt(mf, "WeakMap"),
      Tt = Zt(Object, "create"),
      Ot = qt(Ct),
      kt = qt(wt),
      Kt = qt(Ut),
      lt = qt(Jt),
      Bt = qt(rt),
      Qt = Et ? Et.prototype : void 0,
      Yt = Qt ? Qt.valueOf : void 0;

    function At(ff) {
      var tf = -1,
        If = ff ? ff.length : 0;
      for (this.clear(); ++tf < If;) {
        var bf = ff[tf];
        this.set(bf[0], bf[1])
      }
    }

    function St(ff) {
      var tf = -1,
        If = ff ? ff.length : 0;
      for (this.clear(); ++tf < If;) {
        var bf = ff[tf];
        this.set(bf[0], bf[1])
      }
    }

    function Vt(ff) {
      var tf = -1,
        If = ff ? ff.length : 0;
      for (this.clear(); ++tf < If;) {
        var bf = ff[tf];
        this.set(bf[0], bf[1])
      }
    }

    function jt(ff) {
      this.__data__ = new St(ff)
    }

    function Rt(ff, tf) {
      var If = pt(ff) || function(ff) {
          return function(ff) {
            return function(ff) {
              return !!ff && "object" == typeof ff
            }(ff) && Ft(ff)
          }(ff) && bt.call(ff, "callee") && (!Dt.call(ff, "callee") || et.call(ff) == Lf)
        }(ff) ? function(ff, tf) {
          for (var If = -1, bf = Array(ff); ++If < ff;) bf[If] = tf(If);
          return bf
        }(ff.length, String) : [],
        bf = If.length,
        ef = !!bf;
      for (var nf in ff) !tf && !bt.call(ff, nf) || ef && ("length" == nf || Mt(nf, bf)) || If.push(nf);
      return If
    }

    function Pt(ff, tf, If) {
      var bf = ff[tf];
      bt.call(ff, tf) && gt(bf, If) && (void 0 !== If || tf in ff) || (ff[tf] = If)
    }

    function yt(ff, tf) {
      for (var If = ff.length; If--;)
        if (gt(ff[If][0], tf)) return If;
      return -1
    }

    function mt(ff, tf, If, bf, ef, uf, Uf) {
      var Vf;
      if (bf && (Vf = uf ? bf(ff, ef, uf, Uf) : bf(ff)), void 0 !== Vf) return Vf;
      if (!tI(ff)) return ff;
      var jf = pt(ff);
      if (jf) {
        if (Vf = function(ff) {
            var tf = ff.length,
              If = ff.constructor(tf);
            tf && "string" == typeof ff[0] && bt.call(ff, "index") && (If.index = ff.index, If.input = ff.input);
            return If
          }(ff), !tf) return function(ff, tf) {
          var If = -1,
            bf = ff.length;
          tf || (tf = Array(bf));
          for (; ++If < bf;) tf[If] = ff[If];
          return tf
        }(ff, Vf)
      } else {
        var Pf = it(ff),
          yf = Pf == af || Pf == df;
        if (Ht(ff)) return function(ff, tf) {
          if (tf) return ff.slice();
          var If = new ff.constructor(ff.length);
          return ff.copy(If), If
        }(ff, tf);
        if (Pf == zf || Pf == Lf || yf && !uf) {
          if (Mf(ff)) return uf ? ff : {};
          if (Vf = function(ff) {
              return "function" != typeof ff.constructor || Wt(ff) ? {} : (tf = ct(ff), tI(tf) ? st(tf) : {});
              var tf
            }(yf ? {} : ff), !tf) return function(ff, tf) {
            return Nt(ff, xt(ff), tf)
          }(ff, function(ff, tf) {
            return ff && Nt(tf, II(tf), ff)
          }(Vf, ff))
        } else {
          if (!Rf[Pf]) return uf ? ff : {};
          Vf = function(ff, tf, If, bf) {
            var ef = ff.constructor;
            switch (tf) {
              case Jf:
                return vt(ff);
              case nf:
              case Ef:
                return new ef(+ff);
              case rf:
                return function(ff, tf) {
                  var If = tf ? vt(ff.buffer) : ff.buffer;
                  return new ff.constructor(If, ff.byteOffset, ff.byteLength)
                }(ff, bf);
              case Tf:
              case Of:
              case kf:
              case Kf:
              case lf:
              case Bf:
              case Qf:
              case Yf:
              case Af:
                return function(ff, tf) {
                  var If = tf ? vt(ff.buffer) : ff.buffer;
                  return new ff.constructor(If, ff.byteOffset, ff.length)
                }(ff, bf);
              case sf:
                return function(ff, tf, If) {
                  var bf = tf ? If(Wf(ff), !0) : Wf(ff);
                  return xf(bf, Gf, new ff.constructor)
                }(ff, bf, If);
              case Df:
              case Cf:
                return new ef(ff);
              case Xf:
                return function(ff) {
                  var tf = new ff.constructor(ff.source, Sf.exec(ff));
                  return tf.lastIndex = ff.lastIndex, tf
                }(ff);
              case of:
                return function(ff, tf, If) {
                  var bf = tf ? If(gf(ff), !0) : gf(ff);
                  return xf(bf, Zf, new ff.constructor)
                }(ff, bf, If);
              case wf:
                return Lf = ff, Yt ? Object(Yt.call(Lf)) : {}
            }
            var Lf
          }(ff, Pf, mt, tf)
        }
      }
      Uf || (Uf = new jt);
      var mf = Uf.get(ff);
      if (mf) return mf;
      if (Uf.set(ff, Vf), !jf) var hf = If ? function(ff) {
        return function(ff, tf, If) {
          var bf = tf(ff);
          return pt(ff) ? bf : function(ff, tf) {
            for (var If = -1, bf = tf.length, ef = ff.length; ++If < bf;) ff[ef + If] = tf[If];
            return ff
          }(bf, If(ff))
        }(ff, II, xt)
      }(ff) : II(ff);
      return function(ff, tf) {
        for (var If = -1, bf = ff ? ff.length : 0; ++If < bf && !1 !== tf(ff[If], If, ff););
      }(hf || ff, (function(ef, Lf) {
        hf && (ef = ff[Lf = ef]), Pt(Vf, Lf, mt(ef, tf, If, bf, Lf, ff, Uf))
      })), Vf
    }

    function ht(ff) {
      return !(!tI(ff) || (tf = ff, tt && tt in tf)) && (fI(ff) || Mf(ff) ? Lt : Vf).test(qt(ff));
      var tf
    }

    function vt(ff) {
      var tf = new ff.constructor(ff.byteLength);
      return new dt(tf).set(new dt(ff)), tf
    }

    function Nt(ff, tf, If, bf) {
      If || (If = {});
      for (var ef = -1, Lf = tf.length; ++ef < Lf;) {
        var nf = tf[ef],
          Ef = bf ? bf(If[nf], ff[nf], nf, If, ff) : void 0;
        Pt(If, nf, void 0 === Ef ? ff[nf] : Ef)
      }
      return If
    }

    function Gt(ff, tf) {
      var If = ff.__data__;
      return function(ff) {
        var tf = typeof ff;
        return "string" == tf || "number" == tf || "symbol" == tf || "boolean" == tf ? "__proto__" !== ff : null === ff
      }(tf) ? If["string" == typeof tf ? "string" : "hash"] : If.map
    }

    function Zt(ff, tf) {
      var If = function(ff, tf) {
        return null == ff ? void 0 : ff[tf]
      }(ff, tf);
      return ht(If) ? If : void 0
    }
    At.prototype.clear = function() {
      this.__data__ = Tt ? Tt(null) : {}
    }, At.prototype.delete = function(ff) {
      return this.has(ff) && delete this.__data__[ff]
    }, At.prototype.get = function(ff) {
      var tf = this.__data__;
      if (Tt) {
        var If = tf[ff];
        return If === bf ? void 0 : If
      }
      return bt.call(tf, ff) ? tf[ff] : void 0
    }, At.prototype.has = function(ff) {
      var tf = this.__data__;
      return Tt ? void 0 !== tf[ff] : bt.call(tf, ff)
    }, At.prototype.set = function(ff, tf) {
      return this.__data__[ff] = Tt && void 0 === tf ? bf : tf, this
    }, St.prototype.clear = function() {
      this.__data__ = []
    }, St.prototype.delete = function(ff) {
      var tf = this.__data__,
        If = yt(tf, ff);
      return !(If < 0) && (If == tf.length - 1 ? tf.pop() : zt.call(tf, If, 1), !0)
    }, St.prototype.get = function(ff) {
      var tf = this.__data__,
        If = yt(tf, ff);
      return If < 0 ? void 0 : tf[If][1]
    }, St.prototype.has = function(ff) {
      return yt(this.__data__, ff) > -1
    }, St.prototype.set = function(ff, tf) {
      var If = this.__data__,
        bf = yt(If, ff);
      return bf < 0 ? If.push([ff, tf]) : If[bf][1] = tf, this
    }, Vt.prototype.clear = function() {
      this.__data__ = {
        hash: new At,
        map: new(wt || St),
        string: new At
      }
    }, Vt.prototype.delete = function(ff) {
      return Gt(this, ff).delete(ff)
    }, Vt.prototype.get = function(ff) {
      return Gt(this, ff).get(ff)
    }, Vt.prototype.has = function(ff) {
      return Gt(this, ff).has(ff)
    }, Vt.prototype.set = function(ff, tf) {
      return Gt(this, ff).set(ff, tf), this
    }, jt.prototype.clear = function() {
      this.__data__ = new St
    }, jt.prototype.delete = function(ff) {
      return this.__data__.delete(ff)
    }, jt.prototype.get = function(ff) {
      return this.__data__.get(ff)
    }, jt.prototype.has = function(ff) {
      return this.__data__.has(ff)
    }, jt.prototype.set = function(ff, tf) {
      var If = this.__data__;
      if (If instanceof St) {
        var bf = If.__data__;
        if (!wt || bf.length < 199) return bf.push([ff, tf]), this;
        If = this.__data__ = new Vt(bf)
      }
      return If.set(ff, tf), this
    };
    var xt = ut ? qf(ut, Object) : function() {
        return []
      },
      it = function(ff) {
        return et.call(ff)
      };

    function Mt(ff, tf) {
      return !!(tf = null == tf ? ef : tf) && ("number" == typeof ff || jf.test(ff)) && ff > -1 && ff % 1 == 0 && ff < tf
    }

    function Wt(ff) {
      var tf = ff && ff.constructor;
      return ff === ("function" == typeof tf && tf.prototype || Hf)
    }

    function qt(ff) {
      if (null != ff) {
        try {
          return It.call(ff)
        } catch (tf) {}
        try {
          return ff + ""
        } catch (tf) {}
      }
      return ""
    }

    function gt(ff, tf) {
      return ff === tf || ff !== ff && tf !== tf
    }(Ct && it(new Ct(new ArrayBuffer(1))) != rf || wt && it(new wt) != sf || Ut && it(Ut.resolve()) != uf || Jt && it(new Jt) != of || rt && it(new rt) != Uf) && (it = function(ff) {
      var tf = et.call(ff),
        If = tf == zf ? ff.constructor : void 0,
        bf = If ? qt(If) : void 0;
      if (bf) switch (bf) {
        case Ot:
          return rf;
        case kt:
          return sf;
        case Kt:
          return uf;
        case lt:
          return of;
        case Bt:
          return Uf
      }
      return tf
    });
    var pt = Array.isArray;

    function Ft(ff) {
      return null != ff && function(ff) {
        return "number" == typeof ff && ff > -1 && ff % 1 == 0 && ff <= ef
      }(ff.length) && !fI(ff)
    }
    var Ht = Xt || function() {
      return !1
    };

    function fI(ff) {
      var tf = tI(ff) ? et.call(ff) : "";
      return tf == af || tf == df
    }

    function tI(ff) {
      var tf = typeof ff;
      return !!ff && ("object" == tf || "function" == tf)
    }

    function II(ff) {
      return Ft(ff) ? Rt(ff) : function(ff) {
        if (!Wt(ff)) return ot(ff);
        var tf = [];
        for (var If in Object(ff)) bt.call(ff, If) && "constructor" != If && tf.push(If);
        return tf
      }(ff)
    }
    ff.exports = function(ff) {
      return mt(ff, !0, !0)
    }
  },
  43096: (ff, tf, If) => {
    var bf = If(43099),
      ef = If(43103),
      Lf = "undefined" !== typeof Float64Array;

    function nf(ff, tf) {
      return ff[0] - tf[0]
    }

    function Ef() {
      var ff, tf = this.stride,
        If = new Array(tf.length);
      for (ff = 0; ff < If.length; ++ff) If[ff] = [Math.abs(tf[ff]), ff];
      If.sort(nf);
      var bf = new Array(If.length);
      for (ff = 0; ff < bf.length; ++ff) bf[ff] = If[ff][1];
      return bf
    }

    function af(ff, tf) {
      var If = ["View", tf, "d", ff].join("");
      tf < 0 && (If = "View_Nil" + ff);
      var ef = "generic" === ff;
      if (-1 === tf) {
        var Lf = "function " + If + "(a){this.data=a;};var proto=" + If + ".prototype;proto.dtype='" + ff + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + If + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + If + "(a){return new " + If + "(a);}";
        return new Function(Lf)()
      }
      if (0 === tf) {
        Lf = "function " + If + "(a,d) {this.data = a;this.offset = d};var proto=" + If + ".prototype;proto.dtype='" + ff + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + If + "_copy() {return new " + If + "(this.data,this.offset)};proto.pick=function " + If + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + If + "_get(){return " + (ef ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + If + "_set(v){return " + (ef ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + If + "(a,b,c,d){return new " + If + "(a,d)}";
        return new Function("TrivialArray", Lf)(df[ff][0])
      }
      Lf = ["'use strict'"];
      var nf = bf(tf),
        af = nf.map((function(ff) {
          return "i" + ff
        })),
        sf = "this.offset+" + nf.map((function(ff) {
          return "this.stride[" + ff + "]*i" + ff
        })).join("+"),
        Df = nf.map((function(ff) {
          return "b" + ff
        })).join(","),
        zf = nf.map((function(ff) {
          return "c" + ff
        })).join(",");
      Lf.push("function " + If + "(a," + Df + "," + zf + ",d){this.data=a", "this.shape=[" + Df + "]", "this.stride=[" + zf + "]", "this.offset=d|0}", "var proto=" + If + ".prototype", "proto.dtype='" + ff + "'", "proto.dimension=" + tf), Lf.push("Object.defineProperty(proto,'size',{get:function " + If + "_size(){return " + nf.map((function(ff) {
        return "this.shape[" + ff + "]"
      })).join("*"), "}})"), 1 === tf ? Lf.push("proto.order=[0]") : (Lf.push("Object.defineProperty(proto,'order',{get:"), tf < 4 ? (Lf.push("function " + If + "_order(){"), 2 === tf ? Lf.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === tf && Lf.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : Lf.push("ORDER})")), Lf.push("proto.set=function " + If + "_set(" + af.join(",") + ",v){"), ef ? Lf.push("return this.data.set(" + sf + ",v)}") : Lf.push("return this.data[" + sf + "]=v}"), Lf.push("proto.get=function " + If + "_get(" + af.join(",") + "){"), ef ? Lf.push("return this.data.get(" + sf + ")}") : Lf.push("return this.data[" + sf + "]}"), Lf.push("proto.index=function " + If + "_index(", af.join(), "){return " + sf + "}"), Lf.push("proto.hi=function " + If + "_hi(" + af.join(",") + "){return new " + If + "(this.data," + nf.map((function(ff) {
        return ["(typeof i", ff, "!=='number'||i", ff, "<0)?this.shape[", ff, "]:i", ff, "|0"].join("")
      })).join(",") + "," + nf.map((function(ff) {
        return "this.stride[" + ff + "]"
      })).join(",") + ",this.offset)}");
      var uf = nf.map((function(ff) {
          return "a" + ff + "=this.shape[" + ff + "]"
        })),
        Xf = nf.map((function(ff) {
          return "c" + ff + "=this.stride[" + ff + "]"
        }));
      Lf.push("proto.lo=function " + If + "_lo(" + af.join(",") + "){var b=this.offset,d=0," + uf.join(",") + "," + Xf.join(","));
      for (var of = 0; of < tf; ++of) Lf.push("if(typeof i" + of + "==='number'&&i" + of + ">=0){d=i" + of + "|0;b+=c" + of + "*d;a" + of + "-=d}");
      Lf.push("return new " + If + "(this.data," + nf.map((function(ff) {
        return "a" + ff
      })).join(",") + "," + nf.map((function(ff) {
        return "c" + ff
      })).join(",") + ",b)}"), Lf.push("proto.step=function " + If + "_step(" + af.join(",") + "){var " + nf.map((function(ff) {
        return "a" + ff + "=this.shape[" + ff + "]"
      })).join(",") + "," + nf.map((function(ff) {
        return "b" + ff + "=this.stride[" + ff + "]"
      })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
      for (of = 0; of < tf; ++of) Lf.push("if(typeof i" + of + "==='number'){d=i" + of + "|0;if(d<0){c+=b" + of + "*(a" + of + "-1);a" + of + "=ceil(-a" + of + "/d)}else{a" + of + "=ceil(a" + of + "/d)}b" + of + "*=d}");
      Lf.push("return new " + If + "(this.data," + nf.map((function(ff) {
        return "a" + ff
      })).join(",") + "," + nf.map((function(ff) {
        return "b" + ff
      })).join(",") + ",c)}");
      var Cf = new Array(tf),
        wf = new Array(tf);
      for (of = 0; of < tf; ++of) Cf[of] = "a[i" + of + "]", wf[of] = "b[i" + of + "]";
      Lf.push("proto.transpose=function " + If + "_transpose(" + af + "){" + af.map((function(ff, tf) {
        return ff + "=(" + ff + "===undefined?" + tf + ":" + ff + "|0)"
      })).join(";"), "var a=this.shape,b=this.stride;return new " + If + "(this.data," + Cf.join(",") + "," + wf.join(",") + ",this.offset)}"), Lf.push("proto.pick=function " + If + "_pick(" + af + "){var a=[],b=[],c=this.offset");
      for (of = 0; of < tf; ++of) Lf.push("if(typeof i" + of + "==='number'&&i" + of + ">=0){c=(c+this.stride[" + of + "]*i" + of + ")|0}else{a.push(this.shape[" + of + "]);b.push(this.stride[" + of + "])}");
      return Lf.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), Lf.push("return function construct_" + If + "(data,shape,stride,offset){return new " + If + "(data," + nf.map((function(ff) {
        return "shape[" + ff + "]"
      })).join(",") + "," + nf.map((function(ff) {
        return "stride[" + ff + "]"
      })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", Lf.join("\n"))(df[ff], Ef)
    }
    var df = {
      float32: [],
      float64: [],
      int8: [],
      int16: [],
      int32: [],
      uint8: [],
      uint16: [],
      uint32: [],
      array: [],
      uint8_clamped: [],
      bigint64: [],
      biguint64: [],
      buffer: [],
      generic: []
    };
    ff.exports = function(ff, tf, If, bf) {
      if (void 0 === ff) return (0, df.array[0])([]);
      "number" === typeof ff && (ff = [ff]), void 0 === tf && (tf = [ff.length]);
      var nf = tf.length;
      if (void 0 === If) {
        If = new Array(nf);
        for (var Ef = nf - 1, sf = 1; Ef >= 0; --Ef) If[Ef] = sf, sf *= tf[Ef]
      }
      if (void 0 === bf) {
        bf = 0;
        for (Ef = 0; Ef < nf; ++Ef) If[Ef] < 0 && (bf -= (tf[Ef] - 1) * If[Ef])
      }
      for (var Df = function(ff) {
          if (ef(ff)) return "buffer";
          if (Lf) switch (Object.prototype.toString.call(ff)) {
            case "[object Float64Array]":
              return "float64";
            case "[object Float32Array]":
              return "float32";
            case "[object Int8Array]":
              return "int8";
            case "[object Int16Array]":
              return "int16";
            case "[object Int32Array]":
              return "int32";
            case "[object Uint8Array]":
              return "uint8";
            case "[object Uint16Array]":
              return "uint16";
            case "[object Uint32Array]":
              return "uint32";
            case "[object Uint8ClampedArray]":
              return "uint8_clamped";
            case "[object BigInt64Array]":
              return "bigint64";
            case "[object BigUint64Array]":
              return "biguint64"
          }
          return Array.isArray(ff) ? "array" : "generic"
        }(ff), zf = df[Df]; zf.length <= nf + 1;) zf.push(af(Df, zf.length - 1));
      return (0, zf[nf + 1])(ff, tf, If, bf)
    }
  },
  43337: ff => {
    function tf(ff, tf, If) {
      for (var bf = ff.length, ef = -1 / 0, Lf = 1 / 0, nf = 0; nf < bf; nf++) {
        var Ef = (If[0][nf] - ff[nf]) / tf[nf],
          af = (If[1][nf] - ff[nf]) / tf[nf];
        if (Ef > af) {
          var df = Ef;
          Ef = af, af = df
        }
        if (af < ef || Ef > Lf) return 1 / 0;
        Ef > ef && (ef = Ef), af < Lf && (Lf = af)
      }
      return ef > Lf ? 1 / 0 : ef
    }
    ff.exports = function(ff, If, bf, ef) {
      var Lf = tf(If, bf, ef);
      if (Lf === 1 / 0) ff = null;
      else {
        ff = ff || [];
        for (var nf = 0; nf < If.length; nf++) ff[nf] = If[nf] + bf[nf] * Lf
      }
      return ff
    }, ff.exports.UD = tf
  },
  41126: (ff, tf, If) => {
    var bf = If(41129);

    function ef(ff) {
      for (var tf, If, ef = 0, Lf = ff.length, nf = 0; nf < ff.length;) {
        for (tf = ff[nf], If = 0; nf < Lf && ff[nf] === tf;) ++nf, ++If;
        ef += bf.log2(If) / 7 | 0, ef += bf.log2(tf >>> 0) / 7 | 0, ef += 2
      }
      return ef
    }
    tf.size = ef, tf.encode = function(ff, tf) {
      tf || (tf = new Uint8Array(ef(ff)));
      for (var If, bf, Lf = 0, nf = tf.length, Ef = 0; Ef < ff.length;) {
        for (If = ff[Ef], bf = 0; Ef < ff.length && ff[Ef] === If;) ++Ef, ++bf;
        for (; Lf < nf && bf >= 128;) tf[Lf++] = 128 + (127 & bf), bf >>>= 7;
        if (Lf >= nf) throw new Error("RLE buffer overflow");
        for (tf[Lf++] = bf, If >>>= 0; Lf < nf && If >= 128;) tf[Lf++] = 128 + (127 & If), If >>>= 7;
        if (Lf >= nf) throw new Error("RLE buffer overflow");
        tf[Lf++] = If
      }
      return tf
    }, tf.decode = function(ff, tf) {
      for (var If, bf, ef, Lf, nf = tf.length, Ef = ff.length, af = 0, df = 0; df < Ef;) {
        for (If = 0, bf = 0; df < Ef && ff[df] >= 128;) If += (127 & ff[df++]) << bf, bf += 7;
        if (If += ff[df++] << bf, df >= Ef) throw new Error("RLE buffer underrun");
        if (af + If > nf) throw new Error("Chunk buffer overflow");
        for (ef = 0, bf = 0; df < Ef && ff[df] >= 128;) ef += (127 & ff[df++]) << bf, bf += 7;
        if (df >= Ef) throw new Error("RLE buffer underrun");
        for (ef += ff[df++] << bf, Lf = 0; Lf < If; ++Lf) tf[af++] = ef
      }
      return tf
    }
  },
  41129: (ff, tf) => {
    function If(ff) {
      var tf = 32;
      return (ff &= -ff) && tf--, 65535 & ff && (tf -= 16), 16711935 & ff && (tf -= 8), 252645135 & ff && (tf -= 4), 858993459 & ff && (tf -= 2), 1431655765 & ff && (tf -= 1), tf
    }
    tf.INT_BITS = 32, tf.INT_MAX = 2147483647, tf.INT_MIN = -1 << 31, tf.sign = function(ff) {
      return (ff > 0) - (ff < 0)
    }, tf.abs = function(ff) {
      var tf = ff >> 31;
      return (ff ^ tf) - tf
    }, tf.min = function(ff, tf) {
      return tf ^ (ff ^ tf) & -(ff < tf)
    }, tf.max = function(ff, tf) {
      return ff ^ (ff ^ tf) & -(ff < tf)
    }, tf.isPow2 = function(ff) {
      return !(ff & ff - 1) && !!ff
    }, tf.log2 = function(ff) {
      var tf, If;
      return tf = (ff > 65535) << 4, tf |= If = ((ff >>>= tf) > 255) << 3, tf |= If = ((ff >>>= If) > 15) << 2, (tf |= If = ((ff >>>= If) > 3) << 1) | (ff >>>= If) >> 1
    }, tf.log10 = function(ff) {
      return ff >= 1e9 ? 9 : ff >= 1e8 ? 8 : ff >= 1e7 ? 7 : ff >= 1e6 ? 6 : ff >= 1e5 ? 5 : ff >= 1e4 ? 4 : ff >= 1e3 ? 3 : ff >= 100 ? 2 : ff >= 10 ? 1 : 0
    }, tf.popCount = function(ff) {
      return 16843009 * ((ff = (858993459 & (ff -= ff >>> 1 & 1431655765)) + (ff >>> 2 & 858993459)) + (ff >>> 4) & 252645135) >>> 24
    }, tf.countTrailingZeros = If, tf.nextPow2 = function(ff) {
      return ff += 0 === ff, --ff, ff |= ff >>> 1, ff |= ff >>> 2, ff |= ff >>> 4, ff |= ff >>> 8, (ff |= ff >>> 16) + 1
    }, tf.prevPow2 = function(ff) {
      return ff |= ff >>> 1, ff |= ff >>> 2, ff |= ff >>> 4, ff |= ff >>> 8, (ff |= ff >>> 16) - (ff >>> 1)
    }, tf.parity = function(ff) {
      return ff ^= ff >>> 16, ff ^= ff >>> 8, ff ^= ff >>> 4, 27030 >>> (ff &= 15) & 1
    };
    var bf = new Array(256);
    ! function(ff) {
      for (var tf = 0; tf < 256; ++tf) {
        var If = tf,
          bf = tf,
          ef = 7;
        for (If >>>= 1; If; If >>>= 1) bf <<= 1, bf |= 1 & If, --ef;
        ff[tf] = bf << ef & 255
      }
    }(bf), tf.reverse = function(ff) {
      return bf[255 & ff] << 24 | bf[ff >>> 8 & 255] << 16 | bf[ff >>> 16 & 255] << 8 | bf[ff >>> 24 & 255]
    }, tf.interleave2 = function(ff, tf) {
      return (ff = 1431655765 & ((ff = 858993459 & ((ff = 252645135 & ((ff = 16711935 & ((ff &= 65535) | ff << 8)) | ff << 4)) | ff << 2)) | ff << 1)) | (tf = 1431655765 & ((tf = 858993459 & ((tf = 252645135 & ((tf = 16711935 & ((tf &= 65535) | tf << 8)) | tf << 4)) | tf << 2)) | tf << 1)) << 1
    }, tf.deinterleave2 = function(ff, tf) {
      return (ff = 65535 & ((ff = 16711935 & ((ff = 252645135 & ((ff = 858993459 & ((ff = ff >>> tf & 1431655765) | ff >>> 1)) | ff >>> 2)) | ff >>> 4)) | ff >>> 16)) << 16 >> 16
    }, tf.interleave3 = function(ff, tf, If) {
      return ff = 1227133513 & ((ff = 3272356035 & ((ff = 251719695 & ((ff = 4278190335 & ((ff &= 1023) | ff << 16)) | ff << 8)) | ff << 4)) | ff << 2), (ff |= (tf = 1227133513 & ((tf = 3272356035 & ((tf = 251719695 & ((tf = 4278190335 & ((tf &= 1023) | tf << 16)) | tf << 8)) | tf << 4)) | tf << 2)) << 1) | (If = 1227133513 & ((If = 3272356035 & ((If = 251719695 & ((If = 4278190335 & ((If &= 1023) | If << 16)) | If << 8)) | If << 4)) | If << 2)) << 2
    }, tf.deinterleave3 = function(ff, tf) {
      return (ff = 1023 & ((ff = 4278190335 & ((ff = 251719695 & ((ff = 3272356035 & ((ff = ff >>> tf & 1227133513) | ff >>> 2)) | ff >>> 4)) | ff >>> 8)) | ff >>> 16)) << 22 >> 22
    }, tf.nextCombination = function(ff) {
      var tf = ff | ff - 1;
      return tf + 1 | (~tf & -~tf) - 1 >>> If(ff) + 1
    }
  },
  42452: (ff, tf, If) => {
    If.d(tf, {
      e: () => of,
      i: () => zf,
      l: () => uf,
      o: () => af,
      r: () => Df,
      s: () => sf,
      v: () => df
    });
    var bf = If(41332),
      ef = If(41393),
      Lf = If(41350);
    class nf {
      constructor(ff, tf, If) {
        this.name = ff, this.from = tf, this.to = If
      }
      clone() {
        return new nf(this.name, this.from, this.to)
      }
    }
    var Ef = If(41373);
    const af = Object.freeze(new bf.h(0, 0, 0, 0)),
      df = Object.freeze(bf.o.Zero()),
      sf = Object.freeze(bf.m.Zero()),
      Df = Object.freeze(Ef.c.Zero()),
      zf = Object.freeze(ef.e.Black()),
      uf = Object.freeze(new ef.f(0, 0, 0, 0)),
      Xf = {
        key: 0,
        repeatCount: 0,
        fn: 2
      };
    class of {
      static _PrepareAnimation(ff, tf, If, Lf, nf, af, df, sf) {
        let Df;
        if (!isNaN(parseFloat(nf)) && isFinite(nf) ? Df = of.ANIMATIONTYPE_FLOAT : nf instanceof bf.h ? Df = of.ANIMATIONTYPE_QUATERNION : nf instanceof bf.o ? Df = of.ANIMATIONTYPE_VECTOR3 : nf instanceof bf.m ? Df = of.ANIMATIONTYPE_VECTOR2 : nf instanceof ef.e ? Df = of.ANIMATIONTYPE_COLOR3 : nf instanceof ef.f ? Df = of.ANIMATIONTYPE_COLOR4 : nf instanceof Ef.c && (Df = of.ANIMATIONTYPE_SIZE), void 0 == Df) return null;
        const zf = new of(ff, tf, If, Df, df),
          uf = [{
            frame: 0,
            value: nf
          }, {
            frame: Lf,
            value: af
          }];
        return zf.setKeys(uf), void 0 !== sf && zf.setEasingFunction(sf), zf
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const ff of this._runtimeAnimations)
          if (!ff.isStopped()) return !0;
        return !1
      }
      constructor(ff, tf, If, bf, ef, Lf) {
        this.name = ff, this.targetProperty = tf, this.framePerSecond = If, this.dataType = bf, this.fn = ef, this.enableBlending = Lf, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = tf.split("."), this.dataType = bf, this.fn = void 0 === ef ? of.ANIMATIONLOOPMODE_CYCLE : ef, this.uniqueId = of._UniqueIdGenerator++
      }
      toString(ff) {
        let tf = "Name: " + this.name + ", property: " + this.targetProperty;
        if (tf += ", datatype: " + ["Float", "Wk", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], tf += ", nKeys: " + (this._keys ? this._keys.length : "none"), tf += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), ff) {
          tf += ", Ranges: {";
          let ff = !0;
          for (const If in this._ranges) ff || (tf += ", "), ff = !1, tf += If;
          tf += "}"
        }
        return tf
      }
      addEvent(ff) {
        this._events.push(ff), this._events.sort(((ff, tf) => ff.frame - tf.frame))
      }
      removeEvents(ff) {
        for (let tf = 0; tf < this._events.length; tf++) this._events[tf].frame === ff && (this._events.splice(tf, 1), tf--)
      }
      getEvents() {
        return this._events
      }
      createRange(ff, tf, If) {
        this._ranges[ff] || (this._ranges[ff] = new nf(ff, tf, If))
      }
      deleteRange(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const If = this._ranges[ff];
        if (If) {
          if (tf) {
            const ff = If.from,
              tf = If.to;
            for (let If = this._keys.length - 1; If >= 0; If--) this._keys[If].frame >= ff && this._keys[If].frame <= tf && this._keys.splice(If, 1)
          }
          this._ranges[ff] = null
        }
      }
      getRange(ff) {
        return this._ranges[ff]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let ff = 0;
        for (let tf = 0, If = this._keys.length; tf < If; tf++) ff < this._keys[tf].frame && (ff = this._keys[tf].frame);
        return ff
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(ff) {
        this._easingFunction = ff
      }
      floatInterpolateFunction(ff, tf, If) {
        return (0, Lf.j)(ff, tf, If)
      }
      floatInterpolateFunctionWithTangents(ff, tf, If, bf, ef) {
        return (0, Lf.e)(ff, tf, If, bf, ef)
      }
      quaternionInterpolateFunction(ff, tf, If) {
        return bf.h.Slerp(ff, tf, If)
      }
      quaternionInterpolateFunctionWithTangents(ff, tf, If, ef, Lf) {
        return bf.h.Hermite(ff, tf, If, ef, Lf).normalize()
      }
      vector3InterpolateFunction(ff, tf, If) {
        return bf.o.Lerp(ff, tf, If)
      }
      vector3InterpolateFunctionWithTangents(ff, tf, If, ef, Lf) {
        return bf.o.Hermite(ff, tf, If, ef, Lf)
      }
      vector2InterpolateFunction(ff, tf, If) {
        return bf.m.Lerp(ff, tf, If)
      }
      vector2InterpolateFunctionWithTangents(ff, tf, If, ef, Lf) {
        return bf.m.Hermite(ff, tf, If, ef, Lf)
      }
      sizeInterpolateFunction(ff, tf, If) {
        return Ef.c.Lerp(ff, tf, If)
      }
      color3InterpolateFunction(ff, tf, If) {
        return ef.e.Lerp(ff, tf, If)
      }
      color3InterpolateFunctionWithTangents(ff, tf, If, bf, Lf) {
        return ef.e.Hermite(ff, tf, If, bf, Lf)
      }
      color4InterpolateFunction(ff, tf, If) {
        return ef.f.Lerp(ff, tf, If)
      }
      color4InterpolateFunctionWithTangents(ff, tf, If, bf, Lf) {
        return ef.f.Hermite(ff, tf, If, bf, Lf)
      }
      _getKeyValue(ff) {
        return "function" === typeof ff ? ff() : ff
      }
      evaluate(ff) {
        return Xf.key = 0, this._interpolate(ff, Xf)
      }
      _interpolate(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (tf.fn === of.ANIMATIONLOOPMODE_CONSTANT && tf.repeatCount > 0) return tf.highLimitValue.clone ? tf.highLimitValue.clone() : tf.highLimitValue;
        const bf = this._keys;
        let ef;
        if (this._coreAnimation) ef = this._coreAnimation._key;
        else {
          const Lf = bf.length;
          for (ef = tf.key; ef >= 0 && ff < bf[ef].frame;) --ef;
          for (; ef + 1 <= Lf - 1 && ff >= bf[ef + 1].frame;) ++ef;
          if (tf.key = ef, ef < 0) return If ? void 0 : this._getKeyValue(bf[0].value);
          if (ef + 1 > Lf - 1) return If ? void 0 : this._getKeyValue(bf[Lf - 1].value);
          this._key = ef
        }
        const Lf = bf[ef],
          nf = bf[ef + 1];
        if (If && (ff === Lf.frame || ff === nf.frame)) return;
        const Ef = this._getKeyValue(Lf.value),
          Xf = this._getKeyValue(nf.value);
        if (1 === Lf.interpolation) return nf.frame > ff ? Ef : Xf;
        const Cf = void 0 !== Lf.outTangent && void 0 !== nf.inTangent,
          wf = nf.frame - Lf.frame;
        let Uf = (ff - Lf.frame) / wf;
        const Jf = Lf.easingFunction || this.getEasingFunction();
        switch (Jf && (Uf = Jf.ease(Uf)), this.dataType) {
          case of.ANIMATIONTYPE_FLOAT: {
            const ff = Cf ? this.floatInterpolateFunctionWithTangents(Ef, Lf.outTangent * wf, Xf, nf.inTangent * wf, Uf) : this.floatInterpolateFunction(Ef, Xf, Uf);
            switch (tf.fn) {
              case of.ANIMATIONLOOPMODE_CYCLE:
              case of.ANIMATIONLOOPMODE_CONSTANT:
              case of.ANIMATIONLOOPMODE_YOYO:
                return ff;
              case of.ANIMATIONLOOPMODE_RELATIVE:
              case of.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (tf.offsetValue ?? 0) * tf.repeatCount + ff
            }
            break
          }
          case of.ANIMATIONTYPE_QUATERNION: {
            const ff = Cf ? this.quaternionInterpolateFunctionWithTangents(Ef, Lf.outTangent.scale(wf), Xf, nf.inTangent.scale(wf), Uf) : this.quaternionInterpolateFunction(Ef, Xf, Uf);
            switch (tf.fn) {
              case of.ANIMATIONLOOPMODE_CYCLE:
              case of.ANIMATIONLOOPMODE_CONSTANT:
              case of.ANIMATIONLOOPMODE_YOYO:
                return ff;
              case of.ANIMATIONLOOPMODE_RELATIVE:
              case of.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ff.addInPlace((tf.offsetValue || af).scale(tf.repeatCount))
            }
            return ff
          }
          case of.ANIMATIONTYPE_VECTOR3: {
            const ff = Cf ? this.vector3InterpolateFunctionWithTangents(Ef, Lf.outTangent.scale(wf), Xf, nf.inTangent.scale(wf), Uf) : this.vector3InterpolateFunction(Ef, Xf, Uf);
            switch (tf.fn) {
              case of.ANIMATIONLOOPMODE_CYCLE:
              case of.ANIMATIONLOOPMODE_CONSTANT:
              case of.ANIMATIONLOOPMODE_YOYO:
                return ff;
              case of.ANIMATIONLOOPMODE_RELATIVE:
              case of.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ff.add((tf.offsetValue || df).scale(tf.repeatCount))
            }
            break
          }
          case of.ANIMATIONTYPE_VECTOR2: {
            const ff = Cf ? this.vector2InterpolateFunctionWithTangents(Ef, Lf.outTangent.scale(wf), Xf, nf.inTangent.scale(wf), Uf) : this.vector2InterpolateFunction(Ef, Xf, Uf);
            switch (tf.fn) {
              case of.ANIMATIONLOOPMODE_CYCLE:
              case of.ANIMATIONLOOPMODE_CONSTANT:
              case of.ANIMATIONLOOPMODE_YOYO:
                return ff;
              case of.ANIMATIONLOOPMODE_RELATIVE:
              case of.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ff.add((tf.offsetValue || sf).scale(tf.repeatCount))
            }
            break
          }
          case of.ANIMATIONTYPE_SIZE:
            switch (tf.fn) {
              case of.ANIMATIONLOOPMODE_CYCLE:
              case of.ANIMATIONLOOPMODE_CONSTANT:
              case of.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(Ef, Xf, Uf);
              case of.ANIMATIONLOOPMODE_RELATIVE:
              case of.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(Ef, Xf, Uf).add((tf.offsetValue || Df).scale(tf.repeatCount))
            }
            break;
          case of.ANIMATIONTYPE_COLOR3: {
            const ff = Cf ? this.color3InterpolateFunctionWithTangents(Ef, Lf.outTangent.scale(wf), Xf, nf.inTangent.scale(wf), Uf) : this.color3InterpolateFunction(Ef, Xf, Uf);
            switch (tf.fn) {
              case of.ANIMATIONLOOPMODE_CYCLE:
              case of.ANIMATIONLOOPMODE_CONSTANT:
              case of.ANIMATIONLOOPMODE_YOYO:
                return ff;
              case of.ANIMATIONLOOPMODE_RELATIVE:
              case of.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ff.add((tf.offsetValue || zf).scale(tf.repeatCount))
            }
            break
          }
          case of.ANIMATIONTYPE_COLOR4: {
            const ff = Cf ? this.color4InterpolateFunctionWithTangents(Ef, Lf.outTangent.scale(wf), Xf, nf.inTangent.scale(wf), Uf) : this.color4InterpolateFunction(Ef, Xf, Uf);
            switch (tf.fn) {
              case of.ANIMATIONLOOPMODE_CYCLE:
              case of.ANIMATIONLOOPMODE_CONSTANT:
              case of.ANIMATIONLOOPMODE_YOYO:
                return ff;
              case of.ANIMATIONLOOPMODE_RELATIVE:
              case of.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ff.add((tf.offsetValue || uf).scale(tf.repeatCount))
            }
            break
          }
          case of.ANIMATIONTYPE_MATRIX:
            switch (tf.fn) {
              case of.ANIMATIONLOOPMODE_CYCLE:
              case of.ANIMATIONLOOPMODE_CONSTANT:
              case of.ANIMATIONLOOPMODE_YOYO:
                return of.AllowMatricesInterpolation ? this.matrixInterpolateFunction(Ef, Xf, Uf, tf.workValue) : Ef;
              case of.ANIMATIONLOOPMODE_RELATIVE:
              case of.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return Ef
            }
        }
        return 0
      }
      matrixInterpolateFunction(ff, tf, If, ef) {
        return of.AllowMatrixDecomposeForInterpolation ? ef ? (bf.e.DecomposeLerpToRef(ff, tf, If, ef), ef) : bf.e.DecomposeLerp(ff, tf, If) : ef ? (bf.e.LerpToRef(ff, tf, If, ef), ef) : bf.e.Lerp(ff, tf, If)
      }
      clone() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const tf = new of(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.fn);
        if (tf.enableBlending = this.enableBlending, tf.blendingSpeed = this.blendingSpeed, this._keys && tf.setKeys(this._keys, !1, ff), this._ranges) {
          tf._ranges = {};
          for (const ff in this._ranges) {
            const If = this._ranges[ff];
            If && (tf._ranges[ff] = If.clone())
          }
        }
        return tf
      }
      setKeys(ff) {
        let tf = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = ff;
        else if (this._keys = ff.slice(0), tf)
          for (let If = 0; If < this._keys.length; If++) {
            const ff = this._keys[If];
            this._keys[If] = {
              frame: ff.frame,
              value: ff.value.clone ? ff.value.clone() : ff.value,
              inTangent: ff.inTangent && ff.inTangent.clone ? ff.inTangent.clone() : ff.inTangent,
              outTangent: ff.outTangent && ff.outTangent.clone ? ff.outTangent.clone() : ff.outTangent,
              interpolation: ff.interpolation,
              lockedTangent: ff.lockedTangent,
              easingFunction: ff.easingFunction
            }
          }
      }
      createKeyForFrame(ff) {
        Xf.key = 0;
        const tf = this._interpolate(ff, Xf, !0);
        if (!tf) return this._keys[Xf.key].frame === ff ? Xf.key : Xf.key + 1;
        const If = {
          frame: ff,
          value: tf.clone ? tf.clone() : tf
        };
        return this._keys.splice(Xf.key + 1, 0, If), Xf.key + 1
      }
      serialize() {
        const ff = {};
        ff.name = this.name, ff.property = this.targetProperty, ff.framePerSecond = this.framePerSecond, ff.dataType = this.dataType, ff.loopBehavior = this.fn, ff.enableBlending = this.enableBlending, ff.blendingSpeed = this.blendingSpeed;
        const tf = this.dataType;
        ff.keys = [];
        const If = this.getKeys();
        for (let bf = 0; bf < If.length; bf++) {
          const ef = If[bf],
            Lf = {};
          switch (Lf.frame = ef.frame, tf) {
            case of.ANIMATIONTYPE_FLOAT:
              Lf.values = [ef.value], void 0 !== ef.inTangent && Lf.values.push(ef.inTangent), void 0 !== ef.outTangent && (void 0 === ef.inTangent && Lf.values.push(void 0), Lf.values.push(ef.outTangent)), void 0 !== ef.interpolation && (void 0 === ef.inTangent && Lf.values.push(void 0), void 0 === ef.outTangent && Lf.values.push(void 0), Lf.values.push(ef.interpolation));
              break;
            case of.ANIMATIONTYPE_QUATERNION:
            case of.ANIMATIONTYPE_MATRIX:
            case of.ANIMATIONTYPE_VECTOR3:
            case of.ANIMATIONTYPE_COLOR3:
            case of.ANIMATIONTYPE_COLOR4:
              Lf.values = ef.value.Stf(), void 0 != ef.inTangent && Lf.values.push(ef.inTangent.Stf()), void 0 != ef.outTangent && (void 0 === ef.inTangent && Lf.values.push(void 0), Lf.values.push(ef.outTangent.Stf())), void 0 !== ef.interpolation && (void 0 === ef.inTangent && Lf.values.push(void 0), void 0 === ef.outTangent && Lf.values.push(void 0), Lf.values.push(ef.interpolation))
          }
          ff.keys.push(Lf)
        }
        ff.zD = [];
        for (const bf in this._ranges) {
          const tf = this._ranges[bf];
          if (!tf) continue;
          const If = {};
          If.name = bf, If.from = tf.from, If.to = tf.to, ff.zD.push(If)
        }
        return ff
      }
      static _UniversalLerp(ff, tf, If) {
        const bf = ff.constructor;
        return bf.Lerp ? bf.Lerp(ff, tf, If) : bf.Slerp ? bf.Slerp(ff, tf, If) : ff.toFixed ? ff * (1 - If) + If * tf : tf
      }
    }
    of._UniqueIdGenerator = 0, of.AllowMatricesInterpolation = !1, of.AllowMatrixDecomposeForInterpolation = !0, of.InheritOriginalValueFromActiveAnimations = !1, of.SnippetUrl = "https://snippet.babylonjs.com", of.ANIMATIONTYPE_FLOAT = 0, of.ANIMATIONTYPE_VECTOR3 = 1, of.ANIMATIONTYPE_QUATERNION = 2, of.ANIMATIONTYPE_MATRIX = 3, of.ANIMATIONTYPE_COLOR3 = 4, of.ANIMATIONTYPE_COLOR4 = 7, of.ANIMATIONTYPE_VECTOR2 = 5, of.ANIMATIONTYPE_SIZE = 6, of.ANIMATIONLOOPMODE_RELATIVE = 0, of.ANIMATIONLOOPMODE_CYCLE = 1, of.ANIMATIONLOOPMODE_CONSTANT = 2, of.ANIMATIONLOOPMODE_YOYO = 4, of.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5
  },
  43419: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf.c,
      h: () => bf.l
    });
    var bf = If(41479);
    (0, bf.e)()
  },
  42449: (ff, tf, If) => {
    If.d(tf, {
      b: () => Gf
    });
    var bf, ef = If(41363),
      Lf = If(41365),
      nf = If(41167),
      Ef = If(41332),
      af = If(41350),
      df = If(41570),
      sf = If(41739),
      Df = If(41514),
      zf = If(41259),
      uf = If(41339);
    class Xf {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(ff) {
        this._zoomStopsAnimation = ff
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(ff) {
        this._idleRotationSpeed = ff
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(ff) {
        this._idleRotationWaitTime = ff
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(ff) {
        this._idleRotationSpinupTime = ff
      }
      get idleRotationSpinupTime() {
        return this._idleRotationSpinupTime
      }
      get rotationInProgress() {
        return Math.abs(this._cameraRotationSpeed) > 0
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(ff) {
        this._attachedCamera = ff;
        const tf = this._attachedCamera.pW();
        this._onPrePointerObservableObserver = tf.onPrePointerObservable.add((ff => {
          ff.type !== Df.c.POINTERDOWN ? ff.type === Df.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = ff.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const ff = zf.e.Now;
          let tf = 0;
          null != this._lastFrameTime && (tf = ff - this._lastFrameTime), this._lastFrameTime = ff, this._applyUserInteraction();
          const If = ff - this._lastInteractionTime - this._idleRotationWaitTime,
            bf = Math.max(Math.min(If / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * bf, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (tf / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ff = this._attachedCamera.pW();
        this._onPrePointerObservableObserver && ff.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(ff) {
        this._lastInteractionTime = ff ?? zf.e.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < uf.c
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let ff = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (ff = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? ff : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = zf.e.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }! function(ff) {
      ff[ff.CW = 0] = "CW", ff[ff.CCW = 1] = "CCW"
    }(bf || (bf = {}));
    class of {
      constructor() {
        this._easingMode = of.EASINGMODE_EASEIN
      }
      setEasingMode(ff) {
        const tf = Math.min(Math.max(ff, 0), 2);
        this._easingMode = tf
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(ff) {
        throw new Error("You must implement this method")
      }
      ease(ff) {
        switch (this._easingMode) {
          case of.EASINGMODE_EASEIN:
            return this.easeInCore(ff);
          case of.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - ff)
        }
        return ff >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - ff))) + .5 : .5 * this.easeInCore(2 * ff)
      }
    }
    of.EASINGMODE_EASEIN = 0, of.EASINGMODE_EASEOUT = 1, of.EASINGMODE_EASEINOUT = 2;
    var Cf = If(42452);
    class wf {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(ff) {
        if (this._autoTransitionRange === ff) return;
        this._autoTransitionRange = ff;
        const tf = this._attachedCamera;
        tf && (ff ? this._onMeshTargetChangedObserver = tf.onMeshTargetChangedObservable.add((ff => {
          if (ff && (ff.computeWorldMatrix(!0), ff.FW)) {
            const tf = ff.FW().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * tf, this.upperRadiusTransitionRange = .05 * tf
          }
        })) : this._onMeshTargetChangedObserver && tf.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(ff) {
        this._attachedCamera = ff, this._onAfterCheckInputsObserver = ff.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(ff) {
        return !!this._attachedCamera && (this._attachedCamera.radius === ff && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(ff) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (wf.EasingFunction.setEasingMode(wf.EasingMode), this._radiusBounceTransition = Cf.e.CreateAnimation("radius", Cf.e.ANIMATIONTYPE_FLOAT, 60, wf.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const tf = Cf.e.TransitionTo("radius", this._attachedCamera.radius + ff, this._attachedCamera, this._attachedCamera.pW(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        tf && this._animatables.push(tf)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    wf.EasingFunction = new class extends of {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = ff
      }
      easeInCore(ff) {
        const tf = Math.max(0, this.amplitude);
        return Math.pow(ff, 3) - ff * tf * Math.sin(3.141592653589793 * ff)
      }
    }(.3), wf.EasingMode = of.EASINGMODE_EASEOUT;
    class Uf {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new nf.e, this._mode = Uf.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(ff) {
        this._mode = ff
      }
      get mode() {
        return this._mode
      }
      set radiusScale(ff) {
        this._radiusScale = ff
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(ff) {
        this._positionScale = ff
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(ff) {
        this._defaultElevation = ff
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(ff) {
        this._elevationReturnTime = ff
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(ff) {
        this._elevationReturnWaitTime = ff
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(ff) {
        this._zoomStopsAnimation = ff
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(ff) {
        this._framingTime = ff
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(ff) {
        this._attachedCamera = ff;
        const tf = this._attachedCamera.pW();
        Uf.EasingFunction.setEasingMode(Uf.EasingMode), this._onPrePointerObservableObserver = tf.onPrePointerObservable.add((ff => {
          ff.type !== Df.c.POINTERDOWN ? ff.type === Df.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = ff.onMeshTargetChangedObservable.add((ff => {
          ff && ff.FW && this.zoomOnMesh(ff, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = ff.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ff = this._attachedCamera.pW();
        this._onPrePointerObservableObserver && ff.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ff.computeWorldMatrix(!0);
        const bf = ff.FW().boundingBox;
        this.zoomOnBoundingInfo(bf.minimumWorld, bf.maximumWorld, tf, If)
      }
      zoomOnMeshHierarchy(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ff.computeWorldMatrix(!0);
        const bf = ff.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(bf.min, bf.max, tf, If)
      }
      zoomOnMeshesHierarchy(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const bf = new Ef.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          ef = new Ef.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let Lf = 0; Lf < ff.length; Lf++) {
          const tf = ff[Lf].getHierarchyBoundingVectors(!0);
          Ef.o.CheckExtends(tf.min, bf, ef), Ef.o.CheckExtends(tf.max, bf, ef)
        }
        this.zoomOnBoundingInfo(bf, ef, tf, If)
      }
      zoomOnBoundingInfo(ff, tf) {
        let If, bf = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const Lf = ff.y,
          nf = Lf + (tf.y - Lf) * this._positionScale,
          af = tf.subtract(ff).scale(.5);
        if (!isFinite(nf)) return !1;
        if (bf) If = new Ef.o(0, nf, 0);
        else {
          const tf = ff.add(af);
          If = new Ef.o(tf.x, nf, tf.z)
        }
        this._vectorTransition || (this._vectorTransition = Cf.e.CreateAnimation("target", Cf.e.ANIMATIONTYPE_VECTOR3, 60, Uf.EasingFunction)), this._betaIsAnimating = !0;
        let df = Cf.e.TransitionTo("target", If, this._attachedCamera, this._attachedCamera.pW(), 60, this._vectorTransition, this._framingTime);
        df && this._animatables.push(df);
        let sf = 0;
        if (this._mode === Uf.FitFrustumSidesMode) {
          const If = this._calculateLowerRadiusFromModelBoundingSphere(ff, tf);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = af.length() + this._attachedCamera.minZ), sf = If
        } else this._mode === Uf.IgnoreBoundsSizeMode && (sf = this._calculateLowerRadiusFromModelBoundingSphere(ff, tf), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const If = tf.subtract(ff).length();
          this._attachedCamera.panningSensibility = 5e3 / If, this._attachedCamera.wheelPrecision = 100 / sf
        }
        return this._radiusTransition || (this._radiusTransition = Cf.e.CreateAnimation("radius", Cf.e.ANIMATIONTYPE_FLOAT, 60, Uf.EasingFunction)), df = Cf.e.TransitionTo("radius", sf, this._attachedCamera, this._attachedCamera.pW(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), ef && ef(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), df && this._animatables.push(df), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(ff, tf) {
        const If = this._attachedCamera;
        if (!If) return 0;
        let bf = If._calculateLowerRadiusFromModelBoundingSphere(ff, tf, this._radiusScale);
        return If.lowerRadiusLimit && this._mode === Uf.IgnoreBoundsSizeMode && (bf = bf < If.lowerRadiusLimit ? If.lowerRadiusLimit : bf), If.upperRadiusLimit && (bf = bf > If.upperRadiusLimit ? If.upperRadiusLimit : bf), bf
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const ff = zf.e.Now - this._lastInteractionTime,
          tf = .5 * Math.PI - this._defaultElevation,
          If = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > If && ff >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = Cf.e.CreateAnimation("beta", Cf.e.ANIMATIONTYPE_FLOAT, 60, Uf.EasingFunction));
          const ff = Cf.e.TransitionTo("beta", tf, this._attachedCamera, this._attachedCamera.pW(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          ff && this._animatables.push(ff)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = zf.e.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    Uf.EasingFunction = new class extends of {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = ff
      }
      easeInCore(ff) {
        return this.exponent <= 0 ? ff : (Math.exp(this.exponent * ff) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, Uf.EasingMode = of.EASINGMODE_EASEINOUT, Uf.IgnoreBoundsSizeMode = 0, Uf.FitFrustumSidesMode = 1;
    var Jf = If(41564),
      rf = If(41559),
      Tf = If(41603),
      Of = If(41438);
    let kf = (() => {
        var ff;
        let tf, If = [],
          bf = [];
        return ff = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, ef.l)(this, If, [0, 1, 2]), this._pointerInput = (0, ef.l)(this, bf)
          }
          attachControl(ff) {
            ff = Of.d.BackCompatCameraNoPreventDefault(arguments);
            const tf = this.camera.mC(),
              If = tf.getInputElement();
            let bf = 0,
              ef = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = Lf => {
              const nf = Lf.event,
                Ef = "touch" === nf.pointerType;
              if (Lf.type !== Df.c.POINTERMOVE && -1 === this.buttons.indexOf(nf.button)) return;
              const af = nf.target;
              if (this._altKey = nf.altKey, this._ctrlKey = nf.ctrlKey, this._metaKey = nf.metaKey, this._shiftKey = nf.shiftKey, this._buttonsPressed = nf.buttons, tf.isPointerLock) {
                const ff = nf.movementX,
                  tf = nf.movementY;
                this.onTouch(null, ff, tf), this._pointA = null, this._pointB = null
              } else {
                if (Lf.type !== Df.c.POINTERDOWN && Lf.type !== Df.c.POINTERDOUBLETAP && Ef && this._pointA?.pointerId !== nf.pointerId && this._pointB?.pointerId !== nf.pointerId) return;
                if (Lf.type !== Df.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !Ef)
                  if (Lf.type === Df.c.POINTERDOUBLETAP) this.onDoubleTap(nf.pointerType, nf);
                  else if (Lf.type !== Df.c.POINTERUP || this._currentMousePointerIdDown !== nf.pointerId && !Ef) {
                  if (Lf.type === Df.c.POINTERMOVE)
                    if (ff || nf.preventDefault(), this._pointA && null === this._pointB) {
                      const ff = nf.clientX - this._pointA.x,
                        tf = nf.clientY - this._pointA.y;
                      this._pointA.x = nf.clientX, this._pointA.y = nf.clientY, this.onTouch(this._pointA, ff, tf)
                    } else if (this._pointA && this._pointB) {
                    const ff = this._pointA.pointerId === nf.pointerId ? this._pointA : this._pointB;
                    ff.x = nf.clientX, ff.y = nf.clientY;
                    const tf = this._pointA.x - this._pointB.x,
                      If = this._pointA.y - this._pointB.y,
                      Ef = tf * tf + If * If,
                      af = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: nf.pointerId,
                        type: Lf.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, bf, Ef, ef, af), ef = af, bf = Ef
                  }
                } else {
                  try {
                    af?.releasePointerCapture(nf.pointerId)
                  } catch (df) {}
                  Ef || (this._pointB = null), tf._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == nf.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == nf.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== bf || ef) && (this.onMultiTouch(this._pointA, this._pointB, bf, 0, ef, null), bf = 0, ef = null), this._currentMousePointerIdDown = -1, this.onButtonUp(nf), ff || nf.preventDefault()
                } else {
                  try {
                    af?.setPointerCapture(nf.pointerId)
                  } catch (df) {}
                  if (null === this._pointA) this._pointA = {
                    x: nf.clientX,
                    y: nf.clientY,
                    pointerId: nf.pointerId,
                    type: nf.pointerType,
                    button: nf.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: nf.clientX,
                      y: nf.clientY,
                      pointerId: nf.pointerId,
                      type: nf.pointerType,
                      button: nf.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || Ef || (this._currentMousePointerIdDown = nf.pointerId), this.onButtonDown(nf), ff || (nf.preventDefault(), If && If.focus())
                }
              }
            }, this._observer = this.camera.pW()._inputManager._addCameraPointerObserver(this._pointerInput, Df.c.POINTERDOWN | Df.c.POINTERUP | Df.c.POINTERMOVE | Df.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, bf = 0, ef = null, this.onLostFocus()
            }, this._contextMenuBind = ff => this.onContextMenu(ff), If && If.addEventListener("contextmenu", this._contextMenuBind, !1);
            const Lf = this.camera.pW().mC().getHostWindow();
            Lf && Of.d.RegisterTopRootEvents(Lf, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const ff = this.camera.pW().mC().getHostWindow();
              ff && Of.d.UnregisterTopRootEvents(ff, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.pW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const ff = this.camera.pW().mC().getInputElement();
                ff && ff.removeEventListener("contextmenu", this._contextMenuBind)
              }
              this._onLostFocus = null
            }
            this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._currentMousePointerIdDown = -1
          }
          getClassName() {
            return "BaseCameraPointersInput"
          }
          getSimpleName() {
            return "pointers"
          }
          onDoubleTap(ff, tf) {}
          onTouch(ff, tf, If) {}
          onMultiTouch(ff, tf, If, bf, ef, Lf) {}
          onContextMenu(ff) {
            ff.preventDefault()
          }
          onButtonDown(ff) {}
          onButtonUp(ff) {}
          onLostFocus() {}
        }, (() => {
          const nf = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          tf = [(0, Lf.J)()], (0, ef.j)(null, null, tf, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ff => "buttons" in ff,
              get: ff => ff.buttons,
              set: (ff, tf) => {
                ff.buttons = tf
              }
            },
            metadata: nf
          }, If, bf), nf && Object.defineProperty(ff, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nf
          })
        })(), ff
      })(),
      Kf = (() => {
        var ff;
        let tf, If, bf, nf = kf,
          Ef = [],
          af = [],
          df = [],
          sf = [],
          Df = [],
          zf = [];
        return ff = class extends nf {
          constructor() {
            super(...arguments), this.pinchZoom = (0, ef.l)(this, Ef, !0), this.multiTouchPanning = ((0, ef.l)(this, af), (0, ef.l)(this, df, !0)), this.multiTouchPanAndZoom = ((0, ef.l)(this, sf), (0, ef.l)(this, Df, !0)), this._isPinching = ((0, ef.l)(this, zf), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(ff, tf) {}
          _computeMultiTouchPanning(ff, tf) {}
          onMultiTouch(ff, tf, If, bf, ef, Lf) {
            0 === If && null === ef || 0 === bf && null === Lf || (this.multiTouchPanAndZoom ? (this._computePinchZoom(If, bf), this._computeMultiTouchPanning(ef, Lf)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(If, bf), this._isPinching = !0) : this._computeMultiTouchPanning(ef, Lf)) : this.multiTouchPanning ? this._computeMultiTouchPanning(ef, Lf) : this.pinchZoom && this._computePinchZoom(If, bf))
          }
          onButtonUp(ff) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const uf = "function" === typeof Symbol && Symbol.metadata ? Object.create(nf[Symbol.metadata] ?? null) : void 0;
          tf = [(0, Lf.J)()], If = [(0, Lf.J)()], bf = [(0, Lf.J)()], (0, ef.j)(null, null, tf, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ff => "pinchZoom" in ff,
              get: ff => ff.pinchZoom,
              set: (ff, tf) => {
                ff.pinchZoom = tf
              }
            },
            metadata: uf
          }, Ef, af), (0, ef.j)(null, null, If, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: ff => "multiTouchPanning" in ff,
              get: ff => ff.multiTouchPanning,
              set: (ff, tf) => {
                ff.multiTouchPanning = tf
              }
            },
            metadata: uf
          }, df, sf), (0, ef.j)(null, null, bf, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: ff => "multiTouchPanAndZoom" in ff,
              get: ff => ff.multiTouchPanAndZoom,
              set: (ff, tf) => {
                ff.multiTouchPanAndZoom = tf
              }
            },
            metadata: uf
          }, Df, zf), uf && Object.defineProperty(ff, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: uf
          })
        })(), ff
      })(),
      lf = (() => {
        var ff;
        let tf, If, bf, nf, Ef, af, df, sf = Kf,
          Df = [],
          zf = [],
          uf = [],
          Xf = [],
          of = [],
          Cf = [],
          wf = [],
          Uf = [],
          Jf = [],
          rf = [],
          Tf = [],
          Of = [],
          kf = [],
          lf = [];
        return ff = class extends sf {
          constructor() {
            super(...arguments), this.buttons = (0, ef.l)(this, Df, [0, 1, 2]), this.angularSensibilityX = ((0, ef.l)(this, zf), (0, ef.l)(this, uf, 1e3)), this.angularSensibilityY = ((0, ef.l)(this, Xf), (0, ef.l)(this, of, 1e3)), this.pinchPrecision = ((0, ef.l)(this, Cf), (0, ef.l)(this, wf, 12)), this.pinchDeltaPercentage = ((0, ef.l)(this, Uf), (0, ef.l)(this, Jf, 0)), this.useNaturalPinchZoom = ((0, ef.l)(this, rf), (0, ef.l)(this, Tf, !1)), this.panningSensibility = ((0, ef.l)(this, Of), (0, ef.l)(this, kf, 1e3)), this.pinchInwards = ((0, ef.l)(this, lf), !0), this._activeEntry = null, this._pointerLockConditions = {
              button: 0,
              modifiers: {}
            }, this._pointerModifiers = {
              ctrl: !1,
              alt: !1,
              shift: !1
            }, this._pointerConditions = {
              modifiers: this._pointerModifiers
            }
          }
          getClassName() {
            return "ArcRotateCameraPointersInput"
          }
          _computeMultiTouchPanning(ff, tf) {
            if (ff && tf) {
              const If = tf.x - ff.x,
                bf = tf.y - ff.y,
                ef = this.camera.movement.input.getEntry("pointer", "pan"),
                Lf = ef?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== Lf && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -If * Lf, this.camera.movement.panAccumulatedPixels.y += bf * Lf)
            }
          }
          _computePinchZoom(tf, If) {
            const bf = this.camera.radius || ff.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = bf * Math.sqrt(tf) / Math.sqrt(If);
            else if (this.pinchDeltaPercentage) {
              const ff = .001 * (If - tf) * bf * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ff
            } else {
              const ff = (If - tf) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ff
            }
          }
          onTouch(ff, tf, If) {
            const bf = this._activeEntry ?? (this.camera.mC().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (bf)
              if ("pan" === bf.interaction) {
                const ff = bf.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== ff && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -tf * ff, this.camera.movement.panAccumulatedPixels.y += If * ff)
              } else if ("rotate" === bf.interaction) {
              const ff = bf.lN ?? bf.sensitivity ?? 1 / this.angularSensibilityX,
                ef = bf.yN ?? bf.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -tf * ff, this.camera.movement.rotationAccumulatedPixels.y += -If * ef
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(ff, tf, If, bf, ef, Lf) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(bf) - Math.sqrt(If)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(ff, tf, If, bf, ef, Lf)
          }
          onButtonDown(ff) {
            this._pointerConditions.button = ff.button, this._pointerModifiers.ctrl = ff.ctrlKey, this._pointerModifiers.alt = ff.altKey, this._pointerModifiers.shift = ff.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(ff)
          }
          onButtonUp(ff) {
            this._activeEntry = null, super.onButtonUp(ff)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const Kf = "function" === typeof Symbol && Symbol.metadata ? Object.create(sf[Symbol.metadata] ?? null) : void 0;
          tf = [(0, Lf.J)()], If = [(0, Lf.J)()], bf = [(0, Lf.J)()], nf = [(0, Lf.J)()], Ef = [(0, Lf.J)()], af = [(0, Lf.J)()], df = [(0, Lf.J)()], (0, ef.j)(null, null, tf, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ff => "buttons" in ff,
              get: ff => ff.buttons,
              set: (ff, tf) => {
                ff.buttons = tf
              }
            },
            metadata: Kf
          }, Df, zf), (0, ef.j)(null, null, If, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: ff => "angularSensibilityX" in ff,
              get: ff => ff.angularSensibilityX,
              set: (ff, tf) => {
                ff.angularSensibilityX = tf
              }
            },
            metadata: Kf
          }, uf, Xf), (0, ef.j)(null, null, bf, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: ff => "angularSensibilityY" in ff,
              get: ff => ff.angularSensibilityY,
              set: (ff, tf) => {
                ff.angularSensibilityY = tf
              }
            },
            metadata: Kf
          }, of, Cf), (0, ef.j)(null, null, nf, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: ff => "pinchPrecision" in ff,
              get: ff => ff.pinchPrecision,
              set: (ff, tf) => {
                ff.pinchPrecision = tf
              }
            },
            metadata: Kf
          }, wf, Uf), (0, ef.j)(null, null, Ef, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: ff => "pinchDeltaPercentage" in ff,
              get: ff => ff.pinchDeltaPercentage,
              set: (ff, tf) => {
                ff.pinchDeltaPercentage = tf
              }
            },
            metadata: Kf
          }, Jf, rf), (0, ef.j)(null, null, af, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ff => "useNaturalPinchZoom" in ff,
              get: ff => ff.useNaturalPinchZoom,
              set: (ff, tf) => {
                ff.useNaturalPinchZoom = tf
              }
            },
            metadata: Kf
          }, Tf, Of), (0, ef.j)(null, null, df, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: ff => "panningSensibility" in ff,
              get: ff => ff.panningSensibility,
              set: (ff, tf) => {
                ff.panningSensibility = tf
              }
            },
            metadata: Kf
          }, kf, lf), Kf && Object.defineProperty(ff, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kf
          })
        })(), ff.MinimumRadiusForPinch = .001, ff
      })();
    Tf.b.ArcRotateCameraPointersInput = lf;
    var Bf = If(41519);
    let Qf = (() => {
      var ff;
      let tf, If, bf, nf, af, df, sf, Df, zf, uf, Xf, of = [],
        Cf = [],
        wf = [],
        Uf = [],
        Jf = [],
        rf = [],
        Tf = [],
        kf = [],
        Kf = [],
        lf = [],
        Qf = [],
        Yf = [],
        Af = [],
        Sf = [],
        Vf = [],
        jf = [],
        Rf = [],
        Pf = [],
        yf = [],
        mf = [],
        hf = [];
      return ff = class {
        constructor() {
          this.camera = (0, ef.l)(this, of), this.keysUp = (0, ef.l)(this, Cf, [38]), this.keysDown = ((0, ef.l)(this, wf), (0, ef.l)(this, Uf, [40])), this.keysLeft = ((0, ef.l)(this, Jf), (0, ef.l)(this, rf, [37])), this.keysRight = ((0, ef.l)(this, Tf), (0, ef.l)(this, kf, [39])), this.keysReset = ((0, ef.l)(this, Kf), (0, ef.l)(this, lf, [220])), this.keysZoomIn = ((0, ef.l)(this, Qf), (0, ef.l)(this, Yf, [187, 107])), this.keysZoomOut = ((0, ef.l)(this, Af), (0, ef.l)(this, Sf, [189, 109])), this.panningSensibility = ((0, ef.l)(this, Vf), (0, ef.l)(this, jf, 50)), this.zoomingSensibility = ((0, ef.l)(this, Rf), (0, ef.l)(this, Pf, 25)), this.angularSpeed = ((0, ef.l)(this, yf), (0, ef.l)(this, mf, .01)), this._useAltToZoom = ((0, ef.l)(this, hf), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new Ef.m, this._panDirection = new Ef.m
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(ff) {
          this._useAltToZoom = ff, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const ff = this.camera.movement.input,
            tf = ff.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && tf ? ff.inputMap.splice(ff.inputMap.indexOf(tf), 1) : this._useAltToZoom && !tf && ff.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(ff) {
          ff = Of.d.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.pW(), this._engine = this._scene.mC(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((tf => {
            const If = tf.event;
            if (!If.metaKey)
              if (tf.type === Bf.c.KEYDOWN) {
                if (this._ctrlPressed = If.ctrlKey, this._altPressed = If.altKey, -1 !== this.keysUp.indexOf(If.keyCode) || -1 !== this.keysDown.indexOf(If.keyCode) || -1 !== this.keysLeft.indexOf(If.keyCode) || -1 !== this.keysRight.indexOf(If.keyCode) || -1 !== this.keysReset.indexOf(If.keyCode) || -1 !== this.keysZoomIn.indexOf(If.keyCode) || -1 !== this.keysZoomOut.indexOf(If.keyCode)) {
                  -1 === this._keys.indexOf(If.keyCode) && this._keys.push(If.keyCode), If.preventDefault && (ff || If.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(If.keyCode) || -1 !== this.keysDown.indexOf(If.keyCode) || -1 !== this.keysLeft.indexOf(If.keyCode) || -1 !== this.keysRight.indexOf(If.keyCode) || -1 !== this.keysReset.indexOf(If.keyCode) || -1 !== this.keysZoomIn.indexOf(If.keyCode) || -1 !== this.keysZoomOut.indexOf(If.keyCode)) {
              const tf = this._keys.indexOf(If.keyCode);
              tf >= 0 && this._keys.splice(tf, 1), If.preventDefault && (ff || If.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ff = this.camera,
              tf = ff.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const If = this._rotateDirection.set(0, 0),
              bf = this._panDirection.set(0, 0);
            let ef = 0,
              Lf = 0;
            for (let nf = 0; nf < this._keys.length; nf++) {
              const Ef = this._keys[nf];
              if (this._keyboardConditions.key = Ef, -1 === this.keysReset.indexOf(Ef)) {
                const ff = tf.resolveInteraction("keyboard", this._keyboardConditions);
                if (ff)
                  if ("pan" === ff.interaction) Lf = Math.max(Lf, ff.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(Ef) ? bf.x -= 1 : -1 !== this.keysRight.indexOf(Ef) ? bf.x += 1 : -1 !== this.keysUp.indexOf(Ef) ? bf.y += 1 : -1 !== this.keysDown.indexOf(Ef) && (bf.y -= 1);
                  else if ("zoom" === ff.interaction) {
                  const If = ff.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(Ef) || -1 !== this.keysZoomIn.indexOf(Ef) ? tf.handlers.zoom(If) : -1 === this.keysDown.indexOf(Ef) && -1 === this.keysZoomOut.indexOf(Ef) || tf.handlers.zoom(-If)
                } else "rotate" === ff.interaction && (ef = Math.max(ef, ff.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(Ef) ? If.x -= 1 : -1 !== this.keysRight.indexOf(Ef) ? If.x += 1 : -1 !== this.keysUp.indexOf(Ef) ? If.y -= 1 : -1 !== this.keysDown.indexOf(Ef) && (If.y += 1))
              } - 1 !== this.keysReset.indexOf(Ef) && ff.useInputToRestoreState && ff.restoreState()
            }
            0 === If.x && 0 === If.y || (If.normalize().scaleInPlace(ef), tf.handlers.rotate(If.x, If.y)), 0 === bf.x && 0 === bf.y || (bf.normalize().scaleInPlace(Lf), tf.handlers.pan(bf.x, bf.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const Ef = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        tf = [(0, Lf.J)()], If = [(0, Lf.J)()], bf = [(0, Lf.J)()], nf = [(0, Lf.J)()], af = [(0, Lf.J)()], df = [(0, Lf.J)()], sf = [(0, Lf.J)()], Df = [(0, Lf.J)()], zf = [(0, Lf.J)()], uf = [(0, Lf.J)()], Xf = [(0, Lf.J)()], (0, ef.j)(ff, null, Xf, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: ff => "useAltToZoom" in ff,
            get: ff => ff.useAltToZoom
          },
          metadata: Ef
        }, null, of), (0, ef.j)(null, null, tf, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysUp" in ff,
            get: ff => ff.keysUp,
            set: (ff, tf) => {
              ff.keysUp = tf
            }
          },
          metadata: Ef
        }, Cf, wf), (0, ef.j)(null, null, If, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysDown" in ff,
            get: ff => ff.keysDown,
            set: (ff, tf) => {
              ff.keysDown = tf
            }
          },
          metadata: Ef
        }, Uf, Jf), (0, ef.j)(null, null, bf, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysLeft" in ff,
            get: ff => ff.keysLeft,
            set: (ff, tf) => {
              ff.keysLeft = tf
            }
          },
          metadata: Ef
        }, rf, Tf), (0, ef.j)(null, null, nf, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysRight" in ff,
            get: ff => ff.keysRight,
            set: (ff, tf) => {
              ff.keysRight = tf
            }
          },
          metadata: Ef
        }, kf, Kf), (0, ef.j)(null, null, af, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysReset" in ff,
            get: ff => ff.keysReset,
            set: (ff, tf) => {
              ff.keysReset = tf
            }
          },
          metadata: Ef
        }, lf, Qf), (0, ef.j)(null, null, df, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysZoomIn" in ff,
            get: ff => ff.keysZoomIn,
            set: (ff, tf) => {
              ff.keysZoomIn = tf
            }
          },
          metadata: Ef
        }, Yf, Af), (0, ef.j)(null, null, sf, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: ff => "keysZoomOut" in ff,
            get: ff => ff.keysZoomOut,
            set: (ff, tf) => {
              ff.keysZoomOut = tf
            }
          },
          metadata: Ef
        }, Sf, Vf), (0, ef.j)(null, null, Df, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: ff => "panningSensibility" in ff,
            get: ff => ff.panningSensibility,
            set: (ff, tf) => {
              ff.panningSensibility = tf
            }
          },
          metadata: Ef
        }, jf, Rf), (0, ef.j)(null, null, zf, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: ff => "zoomingSensibility" in ff,
            get: ff => ff.zoomingSensibility,
            set: (ff, tf) => {
              ff.zoomingSensibility = tf
            }
          },
          metadata: Ef
        }, Pf, yf), (0, ef.j)(null, null, uf, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: ff => "angularSpeed" in ff,
            get: ff => ff.angularSpeed,
            set: (ff, tf) => {
              ff.angularSpeed = tf
            }
          },
          metadata: Ef
        }, mf, hf), Ef && Object.defineProperty(ff, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ef
        })
      })(), ff
    })();
    Tf.b.ArcRotateCameraKeyboardMoveInput = Qf;
    var Yf = If(41545),
      Af = If(41526);
    let Sf = (() => {
      var ff;
      let tf, If, bf, nf = [],
        df = [],
        sf = [],
        zf = [],
        Xf = [],
        of = [];
      return ff = class {
        constructor() {
          this.wheelPrecision = (0, ef.l)(this, nf, 3), this.zoomToMouseLocation = ((0, ef.l)(this, df), (0, ef.l)(this, sf, !1)), this.wheelDeltaPercentage = ((0, ef.l)(this, zf), (0, ef.l)(this, Xf, 0)), this.customComputeDeltaFromMouseWheel = ((0, ef.l)(this, of), null), this._viewOffset = new Ef.o(0, 0, 0), this._globalOffset = new Ef.o(0, 0, 0), this._inertialPanning = Ef.o.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(ff, tf) {
          let If;
          const bf = .01 * ff * this.wheelDeltaPercentage * tf;
          return If = ff > 0 ? bf / (1 + this.wheelDeltaPercentage) : bf * (1 + this.wheelDeltaPercentage), If
        }
        attachControl(ff) {
          ff = Of.d.BackCompatCameraNoPreventDefault(arguments), this._wheel = tf => {
            if (tf.type !== Df.c.POINTERWHEEL) return;
            const If = tf.event;
            let bf;
            const ef = If.deltaMode === Af.d.DOM_DELTA_LINE ? 40 : 1,
              Lf = -If.deltaY * ef;
            if (this.customComputeDeltaFromMouseWheel) bf = this.customComputeDeltaFromMouseWheel(Lf, this, If);
            else if (this.wheelDeltaPercentage) {
              if (bf = this._computeDeltaFromMouseWheelLegacyEvent(Lf, this.camera.radius), bf > 0) {
                const ff = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let tf = this.camera.radius,
                  If = ff + bf;
                for (let bf = 0; bf < 20 && !(tf <= If) && !(Math.abs(If * this.camera.inertia) < .001); bf++) tf -= If, If *= this.camera.inertia;
                tf = (0, af.b)(tf, 0, Number.MAX_VALUE), bf = this._computeDeltaFromMouseWheelLegacyEvent(Lf, tf)
              }
            } else {
              const ff = this.camera.movement.input.getEntry("wheel", "zoom");
              bf = Lf * (ff?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            bf && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(bf)) : this.camera.movement.zoomAccumulatedPixels += bf), If.preventDefault && (ff || If.preventDefault())
          }, this._observer = this.camera.pW()._inputManager._addCameraPointerObserver(this._wheel, Df.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.YM(0)
        }
        detachControl() {
          this._observer && (this.camera.pW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const ff = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(ff.inertialAlphaOffset) + Math.abs(ff.inertialBetaOffset) + Math.abs(ff.inertialRadiusOffset)) {
            this._updateHitPlane(), ff.target.addInPlace(this._inertialPanning), ff.radius -= this._zoomToMouseRadiusOffset;
            const tf = ff.movement.getFrameIndependentDecay(ff.inertia);
            this._inertialPanning.scaleInPlace(tf), this._zoomToMouseRadiusOffset *= tf, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < uf.c && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const ff = this.camera,
            tf = ff.target.subtract(ff.position);
          this._hitPlane = Yf.d.FromPositionAndNormal(ff.target, tf)
        }
        _getPosition() {
          const ff = this.camera,
            tf = ff.pW(),
            If = tf.createPickingRay(tf.pointerX, tf.pointerY, Ef.e.Identity(), ff, !1);
          0 === ff.targetScreenOffset.x && 0 === ff.targetScreenOffset.y || (this._viewOffset.set(ff.targetScreenOffset.x, ff.targetScreenOffset.y, 0), ff.getViewMatrix().invertToRef(ff._cameraTransformMatrix), this._globalOffset = Ef.o.TransformNormal(this._viewOffset, ff._cameraTransformMatrix), If.origin.addInPlace(this._globalOffset));
          let bf = 0;
          return this._hitPlane && (bf = If.intersectsPlane(this._hitPlane) ?? 0), If.origin.addInPlace(If.direction.scaleInPlace(bf))
        }
        _zoomToMouse(ff) {
          const tf = this.camera,
            If = 1 - tf.inertia,
            bf = tf.movement.getFrameIndependentInputScale(tf.inertia);
          if (tf.lowerRadiusLimit) {
            const ef = tf.lowerRadiusLimit ?? 0;
            tf.radius - (this._zoomToMouseRadiusOffset + ff * bf) / If < ef && (ff = ((tf.radius - ef) * If - this._zoomToMouseRadiusOffset) / bf)
          }
          if (tf.upperRadiusLimit) {
            const ef = tf.upperRadiusLimit ?? 0;
            tf.radius - (this._zoomToMouseRadiusOffset + ff * bf) / If > ef && (ff = ((tf.radius - ef) * If - this._zoomToMouseRadiusOffset) / bf)
          }
          const ef = ff / If / tf.radius,
            Lf = this._getPosition(),
            nf = Ef.l.Wk[6];
          Lf.subtractToRef(tf.target, nf), nf.scaleInPlace(ef), nf.scaleInPlace(If), nf.scaleInPlace(bf), this._inertialPanning.addInPlace(nf), this._zoomToMouseRadiusOffset += ff * bf
        }
        _zeroIfClose(ff) {
          Math.abs(ff.x) < uf.c && (ff.x = 0), Math.abs(ff.y) < uf.c && (ff.y = 0), Math.abs(ff.z) < uf.c && (ff.z = 0)
        }
      }, (() => {
        const Ef = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        tf = [(0, Lf.J)()], If = [(0, Lf.J)()], bf = [(0, Lf.J)()], (0, ef.j)(null, null, tf, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: ff => "wheelPrecision" in ff,
            get: ff => ff.wheelPrecision,
            set: (ff, tf) => {
              ff.wheelPrecision = tf
            }
          },
          metadata: Ef
        }, nf, df), (0, ef.j)(null, null, If, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: ff => "zoomToMouseLocation" in ff,
            get: ff => ff.zoomToMouseLocation,
            set: (ff, tf) => {
              ff.zoomToMouseLocation = tf
            }
          },
          metadata: Ef
        }, sf, zf), (0, ef.j)(null, null, bf, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: ff => "wheelDeltaPercentage" in ff,
            get: ff => ff.wheelDeltaPercentage,
            set: (ff, tf) => {
              ff.wheelDeltaPercentage = tf
            }
          },
          metadata: Ef
        }, Xf, of), Ef && Object.defineProperty(ff, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ef
        })
      })(), ff
    })();
    Tf.b.ArcRotateCameraMouseWheelInput = Sf;
    var Vf, jf, Rf = If(41225);
    class Pf extends Tf.d {
      constructor(ff) {
        super(ff)
      }
      addMouseWheel() {
        return this.add(new Sf), this
      }
      addPointers() {
        return this.add(new lf), this
      }
      addKeyboard() {
        return this.add(new Qf), this
      }
    }(Vf = Pf.prototype).addVRDeviceOrientation ?? (Vf.addVRDeviceOrientation = (0, Rf.f)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (jf = Pf.prototype).addGamepad ?? (jf.addGamepad = (0, Rf.f)("ArcRotateCameraInputsManager", "addGamepad"));
    var yf = If(41357),
      mf = If(41589),
      hf = If(41598);
    class vf extends mf.b {
      constructor(ff, tf, If) {
        super(ff, tf, If), this.input = new hf.d({
          pan: (ff, tf) => {
            this.panAccumulatedPixels.x += ff, this.panAccumulatedPixels.y += tf
          },
          rotate: (ff, tf) => {
            this.rotationAccumulatedPixels.x += ff, this.rotationAccumulatedPixels.y += tf
          },
          zoom: ff => {
            this.zoomAccumulatedPixels += ff
          }
        }, (() => this._createDefaultInputMap()))
      }
      _createDefaultInputMap() {
        return [{
          source: "pointer",
          button: 0,
          modifiers: {
            ctrl: !0
          },
          interaction: "pan"
        }, {
          source: "pointer",
          button: 0,
          interaction: "rotate"
        }, {
          source: "pointer",
          button: 2,
          interaction: "pan"
        }, {
          source: "wheel",
          interaction: "zoom"
        }, {
          source: "keyboard",
          key: [187, 107, 189, 109],
          interaction: "zoom"
        }, {
          source: "keyboard",
          modifiers: {
            ctrl: !0
          },
          interaction: "pan"
        }, {
          source: "keyboard",
          modifiers: {
            alt: !0
          },
          interaction: "zoom"
        }, {
          source: "keyboard",
          interaction: "rotate"
        }]
      }
    }

    function Nf(ff, tf) {
      return isNaN(ff) ? tf : ff
    }
    let Gf = (() => {
        var ff;
        let tf, If, bf, df, Df, zf, of, Cf, Tf, kf, Kf, lf, Bf, Qf, Yf, Af, Sf, Vf, jf, Rf, yf, mf, hf, Gf, Zf, xf, Mf, Wf, qf = rf.c,
          gf = [],
          pf = [],
          Ff = [],
          Hf = [],
          ft = [],
          tt = [],
          It = [],
          bt = [],
          et = [],
          Lt = [],
          nt = [],
          Et = [],
          dt = [],
          ct = [],
          st = [],
          Dt = [],
          zt = [],
          ut = [],
          Xt = [],
          ot = [],
          Ct = [],
          wt = [],
          Ut = [],
          Jt = [],
          rt = [],
          Tt = [],
          Ot = [],
          kt = [],
          Kt = [],
          lt = [],
          Bt = [],
          Qt = [],
          Yt = [],
          At = [],
          St = [],
          Vt = [],
          jt = [],
          Rt = [],
          Pt = [],
          yt = [],
          mt = [],
          ht = [],
          vt = [],
          Nt = [],
          Gt = [],
          Zt = [],
          xt = [];
        return ff = class extends qf {
          get target() {
            return this.bD
          }
          set target(ff) {
            this.setTarget(ff)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(ff) {
            ff && this.setTarget(ff)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(ff) {
            this.setPosition(ff)
          }
          set upVector(ff) {
            this._upToYMatrix || (this._yToUpMatrix = new Ef.e, this._upToYMatrix = new Ef.e, this._upVector = Ef.o.Zero()), ff.normalize(), this._upVector.Bx(ff), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            Ef.e.RotationAlignToRef(Ef.o.UpReadOnly, this._upVector, this._yToUpMatrix), Ef.e.RotationAlignToRef(this._upVector, Ef.o.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const ff = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(ff) < this._rotationEpsilon ? 0 : ff
          }
          set inertialAlphaOffset(ff) {
            this._inertialAlphaOffset = ff, 0 === ff && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const ff = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(ff) < this._rotationEpsilon ? 0 : ff
          }
          set inertialBetaOffset(ff) {
            this._inertialBetaOffset = ff, 0 === ff && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const ff = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(ff) < this._rotationEpsilon ? 0 : ff
          }
          set inertialRadiusOffset(ff) {
            this._inertialRadiusOffset = ff, 0 === ff && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(ff) {
            this._panningInertia = ff, this.movement && (this.movement.panInertia = ff)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(ff) {
            this._inertia = ff, this.movement && (this.movement.rotationInertia = ff, this.movement.zoomInertia = ff)
          }
          get angularSensibilityX() {
            const ff = this.inputs.attached.pointers;
            return ff ? ff.angularSensibilityX : 0
          }
          set angularSensibilityX(ff) {
            const tf = this.inputs.attached.pointers;
            tf && (tf.angularSensibilityX = ff)
          }
          get angularSensibilityY() {
            const ff = this.inputs.attached.pointers;
            return ff ? ff.angularSensibilityY : 0
          }
          set angularSensibilityY(ff) {
            const tf = this.inputs.attached.pointers;
            tf && (tf.angularSensibilityY = ff)
          }
          get pinchPrecision() {
            const ff = this.inputs.attached.pointers;
            return ff ? ff.pinchPrecision : 0
          }
          set pinchPrecision(ff) {
            const tf = this.inputs.attached.pointers;
            tf && (tf.pinchPrecision = ff)
          }
          get pinchDeltaPercentage() {
            const ff = this.inputs.attached.pointers;
            return ff ? ff.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(ff) {
            const tf = this.inputs.attached.pointers;
            tf && (tf.pinchDeltaPercentage = ff)
          }
          get useNaturalPinchZoom() {
            const ff = this.inputs.attached.pointers;
            return !!ff && ff.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(ff) {
            const tf = this.inputs.attached.pointers;
            tf && (tf.useNaturalPinchZoom = ff)
          }
          get panningSensibility() {
            const ff = this.inputs.attached.pointers;
            return ff ? ff.panningSensibility : 0
          }
          set panningSensibility(ff) {
            const tf = this.inputs.attached.pointers;
            tf && (tf.panningSensibility = ff)
          }
          get keysUp() {
            const ff = this.inputs.attached.keyboard;
            return ff ? ff.keysUp : []
          }
          set keysUp(ff) {
            const tf = this.inputs.attached.keyboard;
            tf && (tf.keysUp = ff)
          }
          get keysDown() {
            const ff = this.inputs.attached.keyboard;
            return ff ? ff.keysDown : []
          }
          set keysDown(ff) {
            const tf = this.inputs.attached.keyboard;
            tf && (tf.keysDown = ff)
          }
          get keysLeft() {
            const ff = this.inputs.attached.keyboard;
            return ff ? ff.keysLeft : []
          }
          set keysLeft(ff) {
            const tf = this.inputs.attached.keyboard;
            tf && (tf.keysLeft = ff)
          }
          get keysRight() {
            const ff = this.inputs.attached.keyboard;
            return ff ? ff.keysRight : []
          }
          set keysRight(ff) {
            const tf = this.inputs.attached.keyboard;
            tf && (tf.keysRight = ff)
          }
          get wheelPrecision() {
            const ff = this.inputs.attached.mousewheel;
            return ff ? ff.wheelPrecision : 0
          }
          set wheelPrecision(ff) {
            const tf = this.inputs.attached.mousewheel;
            tf && (tf.wheelPrecision = ff)
          }
          get zoomToMouseLocation() {
            const ff = this.inputs.attached.mousewheel;
            return !!ff && ff.zoomToMouseLocation
          }
          set zoomToMouseLocation(ff) {
            const tf = this.inputs.attached.mousewheel;
            tf && (tf.zoomToMouseLocation = ff)
          }
          get wheelDeltaPercentage() {
            const ff = this.inputs.attached.mousewheel;
            return ff ? ff.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(ff) {
            const tf = this.inputs.attached.mousewheel;
            tf && (tf.wheelDeltaPercentage = ff)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(ff) {
            this._useCtrlForPanningInternal = ff;
            const tf = this.movement.input,
              If = tf.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !ff && If ? tf.inputMap.splice(tf.inputMap.indexOf(If), 1) : ff && !If && tf.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const bf = tf.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !ff && bf ? tf.inputMap.splice(tf.inputMap.indexOf(bf), 1) : ff && !bf && tf.addEntry({
              source: "pointer",
              button: 0,
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            })
          }
          get _panningMouseButton() {
            return this._panningMouseButtonInternal
          }
          set _panningMouseButton(ff) {
            this._panningMouseButtonInternal = ff;
            const tf = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            tf && (tf.button = ff)
          }
          get isInterpolating() {
            return this._isInterpolating
          }
          get bouncingBehavior() {
            return this._bouncingBehavior
          }
          get useBouncingBehavior() {
            return null != this._bouncingBehavior
          }
          set useBouncingBehavior(ff) {
            ff !== this.useBouncingBehavior && (ff ? (this._bouncingBehavior = new wf, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(ff) {
            ff !== this.useFramingBehavior && (ff ? (this._framingBehavior = new Uf, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(ff) {
            ff !== this.useAutoRotationBehavior && (ff ? (this._autoRotationBehavior = new Xf, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(ff, tf, If, bf, Lf, af) {
            var df;
            let sf = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(ff, Ef.o.Zero(), af, sf), df = this, this.alpha = ((0, ef.l)(this, gf), (0, ef.l)(this, pf, void 0)), this.beta = ((0, ef.l)(this, Ff), (0, ef.l)(this, Hf, void 0)), this.radius = ((0, ef.l)(this, ft), (0, ef.l)(this, tt, void 0)), this.overrideCloneAlphaBetaRadius = ((0, ef.l)(this, It), (0, ef.l)(this, bt, void 0)), this.bD = ((0, ef.l)(this, et), (0, ef.l)(this, Lt, void 0)), this._targetHost = ((0, ef.l)(this, nt), (0, ef.l)(this, Et, void 0)), this._upToYMatrix = (0, ef.l)(this, dt), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, ef.l)(this, ct, null), this.upperAlphaLimit = ((0, ef.l)(this, st), (0, ef.l)(this, Dt, null)), this.lowerBetaLimit = ((0, ef.l)(this, zt), (0, ef.l)(this, ut, .01)), this.upperBetaLimit = ((0, ef.l)(this, Xt), (0, ef.l)(this, ot, Math.PI - .01)), this.lowerRadiusLimit = ((0, ef.l)(this, Ct), (0, ef.l)(this, wt, null)), this.upperRadiusLimit = ((0, ef.l)(this, Ut), (0, ef.l)(this, Jt, null)), this.lowerTargetYLimit = ((0, ef.l)(this, rt), (0, ef.l)(this, Tt, -1 / 0)), this.inertialPanningX = ((0, ef.l)(this, Ot), (0, ef.l)(this, kt, 0)), this.inertialPanningY = ((0, ef.l)(this, Kt), (0, ef.l)(this, lt, 0)), this.pinchToPanMaxDistance = ((0, ef.l)(this, Bt), (0, ef.l)(this, Qt, 20)), this.panningDistanceLimit = ((0, ef.l)(this, Yt), (0, ef.l)(this, At, null)), this.panningOriginTarget = ((0, ef.l)(this, St), (0, ef.l)(this, Vt, Ef.o.Zero())), this._panningInertia = ((0, ef.l)(this, jt), .9), this._inertia = .9, this.zoomOnFactor = (0, ef.l)(this, Rt, 1), this.targetScreenOffset = ((0, ef.l)(this, Pt), (0, ef.l)(this, yt, Ef.m.Zero())), this.allowUpsideDown = ((0, ef.l)(this, mt), (0, ef.l)(this, ht, !0)), this.useInputToRestoreState = ((0, ef.l)(this, vt), (0, ef.l)(this, Nt, !0)), this.restoreStateInterpolationFactor = ((0, ef.l)(this, Gt), (0, ef.l)(this, Zt, 0)), this._currentInterpolationFactor = ((0, ef.l)(this, xt), 0), this._viewMatrix = new Ef.e, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new Ef.o(1, 1, 0), this._transformedDirection = new Ef.o, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new nf.e, this.checkCollisions = !1, this.collisionRadius = new Ef.o(.5, .5, .5), this._previousPosition = Ef.o.Zero(), this._collisionVelocity = Ef.o.Zero(), this._newPosition = Ef.o.Zero(), this._computationVector = Ef.o.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new Ef.o(NaN, NaN, NaN), this._goalTargetScreenOffset = new Ef.m(NaN, NaN), this._onCollisionPositionChange = function(ff, tf) {
              let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              If ? (df.setPosition(tf), df.Bu && df.Bu(If)) : df._previousPosition.Bx(df._position);
              const bf = Math.cos(df.alpha),
                ef = Math.sin(df.alpha),
                Lf = Math.cos(df.beta);
              let nf = Math.sin(df.beta);
              0 === nf && (nf = 1e-4);
              const Ef = df._getTargetPosition();
              df._computationVector.Ptf(df.radius * bf * nf, df.radius * Lf, df.radius * ef * nf), Ef.addToRef(df._computationVector, df._newPosition), df._position.Bx(df._newPosition);
              let af = df.upVector;
              df.allowUpsideDown && df.beta < 0 && (af = af.clone(), af = af.MD()), df._computeViewMatrix(df._position, Ef, af), df._viewMatrix.addAtIndex(12, df.targetScreenOffset.x), df._viewMatrix.addAtIndex(13, df.targetScreenOffset.y), df._collisionTriggered = !1
            }, this.bD = Ef.o.Zero(), Lf && this.setTarget(Lf), this.alpha = tf, this.beta = If, this.radius = bf, this.getViewMatrix(), this.inputs = new Pf(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new vf(this.pW(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.bD = new Ef.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = Ef.m.Zero()
          }
          _updateCache(ff) {
            ff || super._updateCache(), this._cache.bD.Bx(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.Bx(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const ff = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? ff.addToRef(this._targetBoundingCenter, this.bD) : this.bD.Bx(ff)
            }
            const ff = this._getLockedTargetPosition();
            return ff || this.bD
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > uf.c && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              Lf = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != Lf ? this._currentInterpolationFactor = Lf : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = Nf(ff, this._goalAlpha), this._goalBeta = Nf(tf, this._goalBeta), this._goalRadius = Nf(If, this._goalRadius), this._goalTarget.set(Nf(bf.x, this._goalTarget.x), Nf(bf.y, this._goalTarget.y), Nf(bf.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(Nf(ef.x, this._goalTargetScreenOffset.x), Nf(ef.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, af.b)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, af.b)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, af.b)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, af.b)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.bD.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(ff, tf) {
            let If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const ef = arguments;
            tf = Of.d.BackCompatCameraNoPreventDefault(ef), this._useCtrlForPanning = If, this._panningMouseButton = bf, "boolean" === typeof ef[0] && (ef.length > 1 && (this._useCtrlForPanning = ef[1]), ef.length > 2 && (this._panningMouseButton = ef[2])), this.inputs.attachElement(tf), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(ff, tf, If) {
            const bf = this.invertRotation ? -1 : 1;
            let ef = ff * this._calculateHandednessMultiplier();
            this.beta < 0 && (ef *= -1), this.alpha += ef * bf, this.beta += tf * bf, this.radius -= If
          }
          _applyPanDelta(ff, tf) {
            const If = Ef.l.Wk[0].Ptf(ff, tf, tf);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), If.multiplyInPlace(this.panningAxis), Ef.o.TransformNormalToRef(If, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const ff = this.upVector,
                tf = Ef.o.CrossToRef(this._transformedDirection, ff, this._transformedDirection);
              Ef.o.CrossToRef(ff, tf, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.bD);
                Ef.o.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.bD.Bx(this._transformedDirection)
              } else {
                if (this.parent) {
                  const ff = Ef.l.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(ff), ff.transposeToRef(ff), Ef.o.TransformCoordinatesToRef(this._transformedDirection, ff, this._transformedDirection)
                }
                this.bD.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let ff = !1;
            this.movement.computeCurrentFrameDeltas();
            const tf = this.movement.rotationDeltaCurrentFrame,
              If = this.movement.zoomDeltaCurrentFrame,
              bf = this.movement.panDeltaCurrentFrame;
            if (0 === tf.x && 0 === tf.y && 0 === If && 0 === bf.x && 0 === bf.y || (ff = !0, 0 === tf.x && 0 === tf.y && 0 === If || this._applyRotationAndZoomDelta(tf.x, tf.y, If), 0 === bf.x && 0 === bf.y || this._applyPanDelta(bf.x, bf.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), ff = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const tf = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < tf && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < tf && (this.inertialPanningY = 0), ff = !0
            }
            if (ff) this.stopInterpolation();
            else if (this._isInterpolating) {
              let ff = !1;
              const tf = this._scene.mC().getDeltaTime() / 1e3,
                If = 1 - Math.pow(2, -tf / this._currentInterpolationFactor),
                bf = Nf(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const tf = Ef.l.Wk[0].set(Nf(this._goalTarget.x, this.bD.x), Nf(this._goalTarget.y, this.bD.y), Nf(this._goalTarget.z, this.bD.z));
                Ef.o.LerpToRef(this.target, tf, If, this.bD), 10 * Ef.o.Distance(this.target, tf) / bf < uf.c ? (this._goalTarget.set(NaN, NaN, NaN), this.target.Bx(tf), this.setTarget(this.target, !1, !0, !0)) : ff = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const tf = Ef.h.RotationAlphaBetaGammaToRef(Nf(this._goalAlpha, this.alpha), Nf(this._goalBeta, this.beta), 0, Ef.l.Quaternion[0]),
                  bf = Ef.h.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, Ef.l.Quaternion[1]),
                  ef = Ef.h.SlerpToRef(bf, tf, If, Ef.l.Quaternion[2]);
                ef.normalize();
                const Lf = ef.toAlphaBetaGammaToRef(Ef.l.Wk[0]);
                if (this.alpha = Lf.x, this.beta = Lf.y, ef.isApprox(tf, uf.c / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const ff = tf.toAlphaBetaGammaToRef(Ef.l.Wk[0]);
                  this.alpha = ff.x, this.beta = ff.y
                } else ff = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (bf - this.radius) * If, Math.abs(bf / this.radius - 1) < uf.c ? (this._goalRadius = NaN, this.radius = bf) : ff = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const tf = Ef.l.Vector2[0].set(Nf(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), Nf(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                Ef.m.LerpToRef(this.targetScreenOffset, tf, If, this.targetScreenOffset), Ef.m.Distance(this.targetScreenOffset, tf) < uf.c ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.Bx(tf)) : ff = !0
              }
              this._isInterpolating = ff
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Ef.o.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const ff = this.alpha;
            var tf, If;
            this.alpha = function(ff) {
              let tf = Math.PI / 2;
              return 0 === ff.x && 0 === ff.z || (tf = Math.acos(ff.x / Math.sqrt(Math.pow(ff.x, 2) + Math.pow(ff.z, 2)))), ff.z < 0 && (tf = 2 * Math.PI - tf), tf
            }(this._computationVector), this.beta = (tf = this._computationVector.y, If = this.radius, Math.acos(tf / If));
            const bf = Math.round((ff - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * bf * Math.PI, this._checkLimits()
          }
          setPosition(ff) {
            this._position.equals(ff) || (this._position.Bx(ff), this.rebuildAnglesAndRadius())
          }
          setTarget(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (bf = this.overrideCloneAlphaBetaRadius ?? bf, ff.computeWorldMatrix) tf && ff.FW ? this._targetBoundingCenter = ff.FW().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, ff.computeWorldMatrix(), this._targetHost = ff, this.bD = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const tf = ff,
                bf = this._getTargetPosition();
              if (bf && !If && bf.equals(tf)) return;
              this._targetHost = null, this.bD = tf, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            bf || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const ff = Math.cos(this.alpha),
              tf = Math.sin(this.alpha),
              If = Math.cos(this.beta);
            let bf = Math.sin(this.beta);
            0 === bf && (bf = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const ef = this._getTargetPosition();
            if (this._computationVector.Ptf(this.radius * ff * bf, this.radius * If, this.radius * tf * bf), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Ef.o.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), ef.addToRef(this._computationVector, this._newPosition), this.pW().collisionsEnabled && this.checkCollisions) {
              const ff = this.pW().collisionCoordinator;
              this._collider || (this._collider = ff.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, ff.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.Bx(this._newPosition);
              let ff = this.upVector;
              this.allowUpsideDown && bf < 0 && (ff = ff.MD()), this._computeViewMatrix(this._position, ef, ff), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.Bx(ef), this._viewMatrix
          }
          zoomOn(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            ff = ff || this.pW().meshes;
            const If = sf.d.MinMax(ff);
            let bf = this._calculateLowerRadiusFromModelBoundingSphere(If.min, If.max);
            if (bf = Math.max(Math.min(bf, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = bf * this.zoomOnFactor, this.mode === Jf.d.ORTHOGRAPHIC_CAMERA) {
              const ff = this.pW().mC().getAspectRatio(this),
                tf = bf * this.zoomOnFactor / 2;
              this.orthoLeft = -tf * ff, this.orthoRight = tf * ff, this.orthoBottom = -tf, this.orthoTop = tf
            }
            this.focusOn({
              min: If.min,
              max: If.max,
              UD: bf
            }, tf)
          }
          focusOn(ff) {
            let tf, If, bf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === ff.min) {
              const bf = ff || this.pW().meshes;
              tf = sf.d.MinMax(bf), If = Ef.o.Distance(tf.min, tf.max)
            } else {
              tf = ff, If = ff.UD
            }
            this.bD = sf.d.Center(tf), bf || (this.maxZ = 2 * If)
          }
          createRigCamera(tf, If) {
            let bf = 0;
            switch (this.cameraRigMode) {
              case Jf.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Jf.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Jf.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Jf.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case Jf.d.RIG_MODE_VR:
                bf = this._cameraRigParams.stereoHalfAngle * (0 === If ? 1 : -1);
                break;
              case Jf.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                bf = this._cameraRigParams.stereoHalfAngle * (0 === If ? -1 : 1)
            }
            const ef = new ff(tf, this.alpha + bf, this.beta, this.radius, this.bD, this.pW());
            return ef._cameraRigParams = {}, ef.isRigCamera = !0, ef.rigParent = this, ef.upVector = this.upVector, ef.mode = this.mode, ef.orthoLeft = this.orthoLeft, ef.orthoRight = this.orthoRight, ef.orthoBottom = this.orthoBottom, ef.orthoTop = this.orthoTop, ef
          }
          _updateRigCameras() {
            const ff = this._rigCameras[0],
              tf = this._rigCameras[1];
            switch (ff.beta = tf.beta = this.beta, this.cameraRigMode) {
              case Jf.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Jf.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Jf.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Jf.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case Jf.d.RIG_MODE_VR:
                ff.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, tf.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case Jf.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                ff.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, tf.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(ff, tf) {
            let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const bf = Ef.o.Distance(ff, tf),
              ef = this.pW().mC().getAspectRatio(this),
              Lf = Math.tan(this.fov / 2),
              nf = Lf * ef,
              af = .5 * bf * If,
              df = af * Math.sqrt(1 + 1 / (nf * nf)),
              sf = af * Math.sqrt(1 + 1 / (Lf * Lf));
            return Math.max(df, sf)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const nf = "function" === typeof Symbol && Symbol.metadata ? Object.create(qf[Symbol.metadata] ?? null) : void 0;
          tf = [(0, Lf.J)()], If = [(0, Lf.J)()], bf = [(0, Lf.J)()], df = [(0, Lf.J)()], Df = [(0, Lf.I)("target")], zf = [(0, Lf.w)("targetHost")], of = [(0, Lf.J)()], Cf = [(0, Lf.J)()], Tf = [(0, Lf.J)()], kf = [(0, Lf.J)()], Kf = [(0, Lf.J)()], lf = [(0, Lf.J)()], Bf = [(0, Lf.J)()], Qf = [(0, Lf.J)()], Yf = [(0, Lf.J)()], Af = [(0, Lf.J)()], Sf = [(0, Lf.J)()], Vf = [(0, Lf.J)()], jf = [(0, Lf.J)()], Rf = [(0, Lf.J)()], yf = [(0, Lf.I)()], mf = [(0, Lf.J)()], hf = [(0, Lf.J)()], Gf = [(0, Lf.J)()], Zf = [(0, Lf.F)()], xf = [(0, Lf.J)()], Mf = [(0, Lf.J)()], Wf = [(0, Lf.J)()], (0, ef.j)(ff, null, of, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: ff => "inertialAlphaOffset" in ff,
              get: ff => ff.inertialAlphaOffset
            },
            metadata: nf
          }, null, gf), (0, ef.j)(ff, null, Cf, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: ff => "inertialBetaOffset" in ff,
              get: ff => ff.inertialBetaOffset
            },
            metadata: nf
          }, null, gf), (0, ef.j)(ff, null, Tf, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: ff => "inertialRadiusOffset" in ff,
              get: ff => ff.inertialRadiusOffset
            },
            metadata: nf
          }, null, gf), (0, ef.j)(ff, null, mf, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: ff => "panningInertia" in ff,
              get: ff => ff.panningInertia
            },
            metadata: nf
          }, null, gf), (0, ef.j)(ff, null, hf, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: ff => "zoomToMouseLocation" in ff,
              get: ff => ff.zoomToMouseLocation
            },
            metadata: nf
          }, null, gf), (0, ef.j)(null, null, tf, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: ff => "alpha" in ff,
              get: ff => ff.alpha,
              set: (ff, tf) => {
                ff.alpha = tf
              }
            },
            metadata: nf
          }, pf, Ff), (0, ef.j)(null, null, If, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: ff => "beta" in ff,
              get: ff => ff.beta,
              set: (ff, tf) => {
                ff.beta = tf
              }
            },
            metadata: nf
          }, Hf, ft), (0, ef.j)(null, null, bf, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: ff => "radius" in ff,
              get: ff => ff.radius,
              set: (ff, tf) => {
                ff.radius = tf
              }
            },
            metadata: nf
          }, tt, It), (0, ef.j)(null, null, df, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: ff => "overrideCloneAlphaBetaRadius" in ff,
              get: ff => ff.overrideCloneAlphaBetaRadius,
              set: (ff, tf) => {
                ff.overrideCloneAlphaBetaRadius = tf
              }
            },
            metadata: nf
          }, bt, et), (0, ef.j)(null, null, Df, {
            kind: "field",
            name: "bD",
            static: !1,
            private: !1,
            access: {
              has: ff => "bD" in ff,
              get: ff => ff.bD,
              set: (ff, tf) => {
                ff.bD = tf
              }
            },
            metadata: nf
          }, Lt, nt), (0, ef.j)(null, null, zf, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: ff => "_targetHost" in ff,
              get: ff => ff._targetHost,
              set: (ff, tf) => {
                ff._targetHost = tf
              }
            },
            metadata: nf
          }, Et, dt), (0, ef.j)(null, null, kf, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ff => "lowerAlphaLimit" in ff,
              get: ff => ff.lowerAlphaLimit,
              set: (ff, tf) => {
                ff.lowerAlphaLimit = tf
              }
            },
            metadata: nf
          }, ct, st), (0, ef.j)(null, null, Kf, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ff => "upperAlphaLimit" in ff,
              get: ff => ff.upperAlphaLimit,
              set: (ff, tf) => {
                ff.upperAlphaLimit = tf
              }
            },
            metadata: nf
          }, Dt, zt), (0, ef.j)(null, null, lf, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ff => "lowerBetaLimit" in ff,
              get: ff => ff.lowerBetaLimit,
              set: (ff, tf) => {
                ff.lowerBetaLimit = tf
              }
            },
            metadata: nf
          }, ut, Xt), (0, ef.j)(null, null, Bf, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ff => "upperBetaLimit" in ff,
              get: ff => ff.upperBetaLimit,
              set: (ff, tf) => {
                ff.upperBetaLimit = tf
              }
            },
            metadata: nf
          }, ot, Ct), (0, ef.j)(null, null, Qf, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ff => "lowerRadiusLimit" in ff,
              get: ff => ff.lowerRadiusLimit,
              set: (ff, tf) => {
                ff.lowerRadiusLimit = tf
              }
            },
            metadata: nf
          }, wt, Ut), (0, ef.j)(null, null, Yf, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ff => "upperRadiusLimit" in ff,
              get: ff => ff.upperRadiusLimit,
              set: (ff, tf) => {
                ff.upperRadiusLimit = tf
              }
            },
            metadata: nf
          }, Jt, rt), (0, ef.j)(null, null, Af, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: ff => "lowerTargetYLimit" in ff,
              get: ff => ff.lowerTargetYLimit,
              set: (ff, tf) => {
                ff.lowerTargetYLimit = tf
              }
            },
            metadata: nf
          }, Tt, Ot), (0, ef.j)(null, null, Sf, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: ff => "inertialPanningX" in ff,
              get: ff => ff.inertialPanningX,
              set: (ff, tf) => {
                ff.inertialPanningX = tf
              }
            },
            metadata: nf
          }, kt, Kt), (0, ef.j)(null, null, Vf, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: ff => "inertialPanningY" in ff,
              get: ff => ff.inertialPanningY,
              set: (ff, tf) => {
                ff.inertialPanningY = tf
              }
            },
            metadata: nf
          }, lt, Bt), (0, ef.j)(null, null, jf, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: ff => "pinchToPanMaxDistance" in ff,
              get: ff => ff.pinchToPanMaxDistance,
              set: (ff, tf) => {
                ff.pinchToPanMaxDistance = tf
              }
            },
            metadata: nf
          }, Qt, Yt), (0, ef.j)(null, null, Rf, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: ff => "panningDistanceLimit" in ff,
              get: ff => ff.panningDistanceLimit,
              set: (ff, tf) => {
                ff.panningDistanceLimit = tf
              }
            },
            metadata: nf
          }, At, St), (0, ef.j)(null, null, yf, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: ff => "panningOriginTarget" in ff,
              get: ff => ff.panningOriginTarget,
              set: (ff, tf) => {
                ff.panningOriginTarget = tf
              }
            },
            metadata: nf
          }, Vt, jt), (0, ef.j)(null, null, Gf, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: ff => "zoomOnFactor" in ff,
              get: ff => ff.zoomOnFactor,
              set: (ff, tf) => {
                ff.zoomOnFactor = tf
              }
            },
            metadata: nf
          }, Rt, Pt), (0, ef.j)(null, null, Zf, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: ff => "targetScreenOffset" in ff,
              get: ff => ff.targetScreenOffset,
              set: (ff, tf) => {
                ff.targetScreenOffset = tf
              }
            },
            metadata: nf
          }, yt, mt), (0, ef.j)(null, null, xf, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: ff => "allowUpsideDown" in ff,
              get: ff => ff.allowUpsideDown,
              set: (ff, tf) => {
                ff.allowUpsideDown = tf
              }
            },
            metadata: nf
          }, ht, vt), (0, ef.j)(null, null, Mf, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: ff => "useInputToRestoreState" in ff,
              get: ff => ff.useInputToRestoreState,
              set: (ff, tf) => {
                ff.useInputToRestoreState = tf
              }
            },
            metadata: nf
          }, Nt, Gt), (0, ef.j)(null, null, Wf, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: ff => "restoreStateInterpolationFactor" in ff,
              get: ff => ff.restoreStateInterpolationFactor,
              set: (ff, tf) => {
                ff.restoreStateInterpolationFactor = tf
              }
            },
            metadata: nf
          }, Zt, xt), nf && Object.defineProperty(ff, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nf
          })
        })(), ff
      })(),
      Zf = !1;
    Zf || (Zf = !0, df.d.AddNodeConstructor("ArcRotateCamera", ((ff, tf) => () => new Gf(ff, 0, 0, 1, Ef.o.Zero(), tf))), (0, yf.d)("BABYLON.ArcRotateCamera", Gf))
  },
  43395: (ff, tf, If) => {
    If.d(tf, {
      e: () => Jf
    });
    var bf = If(41363),
      ef = If(41365),
      Lf = If(41233),
      nf = If(41332),
      Ef = If(41360),
      af = If(43400),
      df = If(41357),
      sf = If(41167),
      Df = If(41379),
      zf = If(41162),
      uf = If(41192),
      Xf = If(41397),
      of = If(41371),
      Cf = If(41425);
    var wf = If(41242);
    let Uf = !1;
    let Jf = (() => {
        var ff;
        let tf, If, df, Jf, rf, Tf, Of, kf, Kf, lf = Ef.d,
          Bf = [],
          Qf = [],
          Yf = [],
          Af = [],
          Sf = [],
          Vf = [],
          jf = [],
          Rf = [],
          Pf = [],
          yf = [],
          mf = [],
          hf = [],
          vf = [],
          Nf = [],
          Gf = [];
        return ff = class extends lf {
          set boundingBoxSize(ff) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(ff)) return;
            this._boundingBoxSize = ff;
            const tf = this.pW();
            tf && tf.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(ff) {
            this._rotationY = ff, this.setReflectionTextureMatrix(nf.e.RotationY(this._rotationY))
          }
          get rotationY() {
            return this._rotationY
          }
          get noMipmap() {
            return this._noMipmap
          }
          get forcedExtension() {
            return this._forcedExtension
          }
          constructor(ff, tf) {
            let If, ef = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Lf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              df = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Df = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Jf = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              rf = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Tf = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Of = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              kf = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              Kf = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              lf = arguments.length > 13 ? arguments[13] : void 0,
              Zf = arguments.length > 14 ? arguments[14] : void 0;
            super(tf), this._delayedOnLoad = (0, bf.l)(this, Bf), this.onLoadObservable = new sf.e, this.url = (0, bf.l)(this, Qf, void 0), this.boundingBoxPosition = ((0, bf.l)(this, Yf), (0, bf.l)(this, Af, nf.o.Zero())), this._boundingBoxSize = (0, bf.l)(this, Sf), this._rotationY = 0, this._files = (0, bf.l)(this, Vf, null), this._forcedExtension = ((0, bf.l)(this, jf), (0, bf.l)(this, Rf, null)), this._extensions = ((0, bf.l)(this, Pf), (0, bf.l)(this, yf, null)), this._textureMatrix = ((0, bf.l)(this, mf), (0, bf.l)(this, hf, void 0)), this._textureMatrixRefraction = ((0, bf.l)(this, vf), (0, bf.l)(this, Nf, new nf.e)), this._format = (0, bf.l)(this, Gf), this._buffer = null, Uf || (Uf = !0, wf.e.prototype._partialLoadFile = function(ff, tf, If, bf) {
              let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(ff, (ff => {
                If[tf] = ff, If._internalCount++, 6 === If._internalCount && bf(If)
              }), void 0, void 0, !0, ((ff, tf) => {
                ef && ff && ef(ff.status + " " + ff.statusText, tf)
              }))
            }, wf.e.prototype._cascadeLoadFiles = function(ff, tf, If) {
              let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const ef = [];
              ef._internalCount = 0;
              for (let Lf = 0; Lf < 6; Lf++) this._partialLoadFile(If[Lf], Lf, ef, tf, bf)
            }, wf.e.prototype._cascadeLoadImgs = function(ff, tf, If, bf) {
              let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Lf = arguments.length > 5 ? arguments[5] : void 0;
              const nf = [];
              nf._internalCount = 0;
              for (let Ef = 0; Ef < 6; Ef++) this._partialLoadImg(bf[Ef], Ef, nf, ff, tf, If, ef, Lf)
            }, wf.e.prototype._partialLoadImg = function(ff, tf, If, bf, ef, Lf) {
              let nf = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                Ef = arguments.length > 7 ? arguments[7] : void 0;
              const af = (0, of.b)();
              (0, Xf.r)(ff, (ff => {
                If[tf] = ff, If._internalCount++, bf && bf.removePendingData(af), 6 === If._internalCount && Lf && Lf(ef, If)
              }), ((ff, tf) => {
                bf && bf.removePendingData(af), nf && nf(ff, tf)
              }), bf ? bf.offlineProvider : null, Ef), bf && bf.addPendingData(af)
            }, wf.e.prototype.createCubeTextureBase = function(ff, tf, If, bf) {
              let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                nf = arguments.length > 6 ? arguments[6] : void 0,
                Ef = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                af = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                df = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                sf = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                Df = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                Xf = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                of = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                wf = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                Uf = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const Jf = Df || new zf.e(this, 7);
              Jf.isCube = !0, Jf.url = ff, Jf.generateMipMaps = !bf, Jf._lodGenerationScale = df, Jf._lodGenerationOffset = sf, Jf._useSRGBBuffer = !!wf && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!bf), Jf !== Df && (Jf.label = ff.substring(0, 60)), this._doNotHandleContextLost || (Jf._extension = Ef, Jf._files = If, Jf._buffer = Uf);
              const rf = ff;
              this._transformTextureUrl && !Df && (ff = this._transformTextureUrl(ff));
              const Tf = Ef ?? function(ff) {
                  const tf = ff.split("?")[0],
                    If = tf.lastIndexOf(".");
                  return If > -1 ? tf.substring(If).toLowerCase() : ""
                }(ff),
                Of = (0, Cf.e)(Tf),
                kf = (ff, tf) => {
                  Jf.dispose(), Lf ? Lf(ff, tf) : ff && uf.c.Warn(ff)
                },
                Kf = (Lf, Df) => {
                  ff === rf ? Lf && kf(Lf.status + " " + Lf.statusText, Df) : (uf.c.Warn(`Failed to load ${ff}, falling back to the ${rf}`), this.createCubeTextureBase(rf, tf, If, !!bf, ef, kf, nf, Ef, af, df, sf, Jf, Xf, of, wf, Uf))
                };
              if (Of) Of.then((bf => {
                const Lf = ff => {
                  Xf && Xf(Jf, ff), bf.loadCubeData(ff, Jf, af, ef, ((ff, tf) => {
                    kf(ff, tf)
                  }))
                };
                Uf ? Lf(Uf) : If && 6 === If.length ? bf.supportCascades ? this._cascadeLoadFiles(tf, (ff => Lf(ff.map((ff => new Uint8Array(ff))))), If, kf) : kf("Textures type does not support cascades.") : this._loadFile(ff, (ff => Lf(new Uint8Array(ff))), void 0, tf ? tf.offlineProvider || null : void 0, !0, Kf)
              }));
              else {
                if (!If || 0 === If.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(tf, Jf, ((ff, tf) => {
                  of && of(ff, tf)
                }), If, kf)
              }
              return this._internalTexturesCache.push(Jf), Jf
            }), this.name = ff, this.url = ff, this._noMipmap = Lf, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = nf.e.Identity(), this.coordinatesMode = af.d.CUBIC_MODE;
            let xf = null;
            null === ef || Array.isArray(ef) ? (this._noMipmap = Lf, this._format = Jf, this._createPolynomials = Of, If = ef, this._loaderOptions = lf, this._useSRGBBuffer = Zf, this._lodScale = kf, this._lodOffset = Kf) : (If = ef.extensions ?? null, this._noMipmap = ef.noMipmap ?? !1, Ef = ef.files ?? null, xf = ef.buffer ?? null, this._format = ef.format ?? 5, rf = ef.prefiltered ?? !1, Tf = ef.forcedExtension ?? null, this._createPolynomials = ef.createPolynomials ?? !1, this._lodScale = ef.lodScale ?? .8, this._lodOffset = ef.lodOffset ?? 0, this._loaderOptions = ef.loaderOptions, this._useSRGBBuffer = ef.useSRGBBuffer, this._sphericalPolynomialTargetSize = ef.sphericalPolynomialTargetSize ?? 0, df = ef.onLoad ?? null, Df = ef.onError ?? null), (ff || Ef) && this.updateURL(ff, Tf, df, rf, Df, If, this.pW()?.useDelayedTextureLoading, Ef, xf)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              nf = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              Ef = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              af = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = ff), this.url = ff, tf && (this._forcedExtension = tf);
            const df = ff.lastIndexOf("."),
              sf = tf || (df > -1 ? ff.substring(df).toLowerCase() : ""),
              Df = 0 === sf.indexOf(".dds"),
              zf = 0 === sf.indexOf(".env"),
              uf = 0 === sf.indexOf(".basis");
            if (zf ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = bf, bf && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), Ef) this._files = Ef;
            else if (uf || zf || Df || Lf || (Lf = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, Lf) {
              for (let tf = 0; tf < Lf.length; tf++) this._files.push(ff + Lf[tf]);
              this._extensions = Lf
            }
            this._buffer = af, nf ? (this.delayLoadState = 4, this._delayedOnLoad = If, this._delayedOnError = ef) : this._loadTexture(If, ef)
          }
          delayLoad(ff) {
            4 === this.delayLoadState && (ff && (this._forcedExtension = ff), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(ff) {
            if (ff.updateFlag === this._textureMatrix.updateFlag) return;
            if (ff.isIdentity() !== this._textureMatrix.isIdentity() && this.pW()?.markAllMaterialsAsDirty(1, (ff => -1 !== ff.getActiveTextures().indexOf(this))), this._textureMatrix = ff, !this.pW()?.useRightHandedSystem) return;
            const tf = nf.l.Wk[0],
              If = nf.l.Quaternion[0],
              bf = nf.l.Wk[1];
            this._textureMatrix.decompose(tf, If, bf), If.z *= -1, If.w *= -1, nf.e.ComposeToRef(tf, If, bf, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.pW()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const If = this.pW(),
              bf = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const ef = () => {
                this.onLoadObservable.notifyObservers(this), bf && (bf.dispose(), this.pW()?.markAllMaterialsAsDirty(1)), ff && ff()
              },
              nf = (ff, If) => {
                this._loadingError = !0, this._errorObject = {
                  message: ff,
                  exception: If
                }, tf && tf(ff, If), af.d.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? Lf.e.SetImmediate((() => ef())) : this._texture.onLoadedObservable.add((() => ef())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, If, this._lodScale, this._lodOffset, ff, nf, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, If, this._files, this._noMipmap, ff, nf, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let tf = 0;
            const If = this.irradianceTexture,
              bf = Df.e.Clone((() => {
                const If = new ff(this.url, this.pW() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return tf = If.uniqueId, If
              }), this);
            return bf.uniqueId = tf, If && !this.irradianceTexture && (this.irradianceTexture = If), bf
          }
        }, (() => {
          const Lf = "function" === typeof Symbol && Symbol.metadata ? Object.create(lf[Symbol.metadata] ?? null) : void 0;
          tf = [(0, ef.J)()], If = [(0, ef.I)()], df = [(0, ef.I)()], Jf = [(0, ef.J)("rotationY")], rf = [(0, ef.J)("files")], Tf = [(0, ef.J)("forcedExtension")], Of = [(0, ef.J)("extensions")], kf = [(0, ef.s)("textureMatrix")], Kf = [(0, ef.s)("textureMatrixRefraction")], (0, bf.j)(ff, null, df, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: ff => "boundingBoxSize" in ff,
              get: ff => ff.boundingBoxSize
            },
            metadata: Lf
          }, null, Bf), (0, bf.j)(ff, null, Jf, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: ff => "rotationY" in ff,
              set: (ff, tf) => {
                ff.rotationY = tf
              }
            },
            metadata: Lf
          }, null, Bf), (0, bf.j)(null, null, tf, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ff => "url" in ff,
              get: ff => ff.url,
              set: (ff, tf) => {
                ff.url = tf
              }
            },
            metadata: Lf
          }, Qf, Yf), (0, bf.j)(null, null, If, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: ff => "boundingBoxPosition" in ff,
              get: ff => ff.boundingBoxPosition,
              set: (ff, tf) => {
                ff.boundingBoxPosition = tf
              }
            },
            metadata: Lf
          }, Af, Sf), (0, bf.j)(null, null, rf, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: ff => "_files" in ff,
              get: ff => ff._files,
              set: (ff, tf) => {
                ff._files = tf
              }
            },
            metadata: Lf
          }, Vf, jf), (0, bf.j)(null, null, Tf, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: ff => "_forcedExtension" in ff,
              get: ff => ff._forcedExtension,
              set: (ff, tf) => {
                ff._forcedExtension = tf
              }
            },
            metadata: Lf
          }, Rf, Pf), (0, bf.j)(null, null, Of, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: ff => "_extensions" in ff,
              get: ff => ff._extensions,
              set: (ff, tf) => {
                ff._extensions = tf
              }
            },
            metadata: Lf
          }, yf, mf), (0, bf.j)(null, null, kf, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: ff => "_textureMatrix" in ff,
              get: ff => ff._textureMatrix,
              set: (ff, tf) => {
                ff._textureMatrix = tf
              }
            },
            metadata: Lf
          }, hf, vf), (0, bf.j)(null, null, Kf, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: ff => "_textureMatrixRefraction" in ff,
              get: ff => ff._textureMatrixRefraction,
              set: (ff, tf) => {
                ff._textureMatrixRefraction = tf
              }
            },
            metadata: Lf
          }, Nf, Gf), Lf && Object.defineProperty(ff, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Lf
          })
        })(), ff
      })(),
      rf = !1;

    function Tf(ff, tf, If) {
      let bf = "";
      for (const ef of ff) bf += ef;
      return new Jf(bf, tf, null, If, ff)
    }

    function Of(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        bf = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const ef = tf.useDelayedTextureLoading;
      tf.useDelayedTextureLoading = !1;
      const Lf = new Jf(ff, tf, null, !1, null, null, null, void 0, !0, If, bf);
      return tf.useDelayedTextureLoading = ef, Lf
    }

    function kf(ff, tf, If) {
      const bf = Df.e.Parse((() => {
        let bf = !1;
        return ff.prefiltered && (bf = ff.prefiltered), new Jf(If + (ff.url ?? ff.name), tf, ff.extensions, !1, ff.files || null, null, null, void 0, bf, ff.forcedExtension)
      }), ff, tf);
      if (ff.boundingBoxPosition && (bf.boundingBoxPosition = nf.o.FromArray(ff.boundingBoxPosition)), ff.boundingBoxSize && (bf.boundingBoxSize = nf.o.FromArray(ff.boundingBoxSize)), ff.animations)
        for (let ef = 0; ef < ff.animations.length; ef++) {
          const tf = ff.animations[ef],
            If = (0, df.b)("BABYLON.Animation");
          If && bf.animations.push(If.Parse(tf))
        }
      return bf
    }
    rf || (rf = !0, Jf.CreateFromImages = Tf, Jf.CreateFromPrefilteredData = Of, Jf.Parse = kf, af.d._CubeTextureParser = kf, (0, df.d)("BABYLON.CubeTexture", Jf))
  },
  43440: (ff, tf, If) => {
    If.d(tf, {
      b: () => df
    });
    var bf = If(41192),
      ef = If(43400),
      Lf = If(41290),
      nf = If(41184),
      Ef = If(41162);
    let af = !1;
    class df extends ef.d {
      constructor(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          df = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          sf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          Df = arguments.length > 6 ? arguments[6] : void 0;
        const zf = !If || If._isScene;
        super(null, zf ? If : If?.ED, zf ? !bf : If, Df, df, void 0, void 0, void 0, void 0, sf), af || (af = !0, nf.ThinEngine.prototype.createDynamicTexture = function(ff, tf, If, bf) {
          const ef = new Ef.e(this, 4);
          return ef.baseWidth = ff, ef.baseHeight = tf, If && (ff = this.needPOTTextures ? (0, Lf.d)(ff, this._caps.maxTextureSize) : ff, tf = this.needPOTTextures ? (0, Lf.d)(tf, this._caps.maxTextureSize) : tf), ef.width = ff, ef.height = tf, ef.isReady = !1, ef.generateMipMaps = If, ef.samplingMode = bf, this.updateTextureSamplingMode(bf, ef), this._internalTexturesCache.push(ef), ef
        }, nf.ThinEngine.prototype.updateDynamicTexture = function(ff, tf, If) {
          let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            ef = arguments.length > 4 ? arguments[4] : void 0,
            Lf = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!ff) return;
          const nf = this._gl,
            Ef = nf.TEXTURE_2D,
            af = this._bindTextureDirectly(Ef, ff, !0, Lf);
          this._unpackFlipY(void 0 === If ? ff.invertY : If), bf && nf.pixelStorei(nf.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const df = this._getWebGLTextureType(ff.type),
            sf = this._getInternalFormat(ef || ff.format),
            Df = this._getRGBABufferInternalSizedFormat(ff.type, sf);
          nf.texImage2D(Ef, 0, Df, sf, df, tf), ff.generateMipMaps && nf.generateMipmap(Ef), af || this._bindTextureDirectly(Ef, null), bf && nf.pixelStorei(nf.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), ef && (ff.format = ef), ff._dynamicTextureSource = tf, ff._premulAlpha = bf, ff.invertY = If || !1, ff.isReady = !0
        }), this.name = ff, this.wrapU = ef.d.CLAMP_ADDRESSMODE, this.wrapV = ef.d.CLAMP_ADDRESSMODE, this._generateMipMaps = bf;
        const uf = this._getEngine();
        if (!uf) return;
        if (tf.getContext) this._canvas = tf, this._ownCanvas = !1, this._texture = uf.createDynamicTexture(this._canvas.width, this._canvas.height, bf, df);
        else {
          this._canvas = uf.createCanvas(1, 1), this._ownCanvas = !0;
          const ff = tf;
          ff.width || 0 === ff.width ? this._texture = uf.createDynamicTexture(ff.width, ff.height, bf, df) : this._texture = uf.createDynamicTexture(tf, tf, bf, df)
        }
        const Xf = this.getSize();
        this._canvas.width !== Xf.width && (this._canvas.width = Xf.width), this._canvas.height !== Xf.height && (this._canvas.height = Xf.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(ff) {
        this._canvas.width = ff.width, this._canvas.height = ff.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(ff.width, ff.height, this._generateMipMaps, this.samplingMode)
      }
      scale(ff) {
        const tf = this.getSize();
        tf.width *= ff, tf.height *= ff, this._recreate(tf)
      }
      scaleTo(ff, tf) {
        const If = this.getSize();
        If.width = ff, If.height = tf, this._recreate(If)
      }
      getContext() {
        return this._context
      }
      clear(ff) {
        const tf = this.getSize();
        ff && (this._context.fillStyle = ff), this._context.clearRect(0, 0, tf.width, tf.height)
      }
      update(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === ff || ff, tf, this._format || void 0, void 0, If)
      }
      drawText(ff, tf, If, bf, ef, Lf, nf) {
        let Ef = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const af = this.getSize();
        if (Lf && (this._context.fillStyle = Lf, this._context.fillRect(0, 0, af.width, af.height)), this._context.font = bf, null === tf || void 0 === tf) {
          const If = this._context.measureText(ff);
          tf = (af.width - If.width) / 2
        }
        if (null === If || void 0 === If) {
          const ff = parseInt(bf.replace(/\D/g, ""));
          If = af.height / 2 + ff / 3.65
        }
        this._context.fillStyle = ef || "", this._context.fillText(ff, tf, If), Ef && this.update(nf)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const ff = this.pW();
        if (!ff) return this;
        const tf = this.getSize(),
          If = new df(this.name, tf, ff, this._generateMipMaps);
        return If.hasAlpha = this.hasAlpha, If.level = this.level, If.wrapU = this.wrapU, If.wrapV = this.wrapV, If
      }
      serialize() {
        const ff = this.pW();
        ff && !ff.isReady() && bf.c.Warn("The scene must be ready before serializing the dynamic texture");
        const tf = super.serialize();
        return df._IsCanvasElement(this._canvas) && (tf.base64String = this._canvas.toDataURL()), tf.invertY = this._invertY, tf.samplingMode = this.samplingMode, tf
      }
      static _IsCanvasElement(ff) {
        return void 0 !== ff.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  43411: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef
    });
    var bf = If(43400);
    class ef extends bf.d {
      get depth() {
        return this._depth
      }
      constructor(ff, tf, If, ef, Lf, nf) {
        let Ef = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          af = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          df = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : bf.d.TRILINEAR_SAMPLINGMODE,
          sf = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Df = arguments.length > 10 ? arguments[10] : void 0,
          zf = arguments.length > 11 ? arguments[11] : void 0;
        super(null, nf, !Ef, af), this.format = Lf, this._texture = nf.mC().createRawTexture2DArray(ff, tf, If, ef, Lf, Ef, af, df, null, sf, Df ?? 0, zf), this._depth = ef, this.is2DArray = !0
      }
      update(ff) {
        this.updateMipLevel(ff, 0)
      }
      updateMipLevel(ff, tf) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, ff, this._texture.format, this._texture.invertY, null, this._texture.type, tf)
      }
      static CreateRGBATexture(ff, tf, If, bf, Lf) {
        return new ef(ff, tf, If, bf, 5, Lf, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  43402: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf.d
    });
    var bf = If(43400);
    (0, bf.b)()
  },
  43406: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf.d
    });
    var bf = If(41706);
    (0, bf.e)()
  },
  43376: (ff, tf, If) => {
    (0, If(41783).f)()
  },
  43428: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf.d
    });
    var bf = If(41739);
    (0, bf.g)()
  },
  42459: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf.d
    });
    var bf = If(41773);
    (0, bf.b)()
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);