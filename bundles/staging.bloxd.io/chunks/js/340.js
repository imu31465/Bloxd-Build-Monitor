/*! For license information please see dgk76.340.b5f45bd2.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  45451: kk => {
    kk.exports = function(kk) {
      return null != kk && null != kk.constructor && "function" === typeof kk.constructor.isBuffer && kk.constructor.isBuffer(kk)
    }
  },
  45430: (kk, Rk, jk) => {
    var rk = jk(45438),
      Yk = jk(45445),
      Qk = jk(45451);
    jk.g.__TYPEDARRAY_POOL || (jk.g.__TYPEDARRAY_POOL = {
      UINT8: Yk([32, 0]),
      UINT16: Yk([32, 0]),
      UINT32: Yk([32, 0]),
      INT8: Yk([32, 0]),
      INT16: Yk([32, 0]),
      INT32: Yk([32, 0]),
      FLOAT: Yk([32, 0]),
      DOUBLE: Yk([32, 0]),
      DATA: Yk([32, 0]),
      UINT8C: Yk([32, 0]),
      BUFFER: Yk([32, 0])
    });
    var wk = "undefined" !== typeof Uint8ClampedArray,
      Tk = jk.g.__TYPEDARRAY_POOL;
    Tk.UINT8C || (Tk.UINT8C = Yk([32, 0])), Tk.BUFFER || (Tk.BUFFER = Yk([32, 0]));
    var ck = Tk.DATA,
      yk = Tk.BUFFER;

    function Uk(kk) {
      if (kk) {
        var Rk = kk.length || kk.byteLength,
          jk = rk.log2(Rk);
        ck[jk].push(kk)
      }
    }

    function Ak(kk) {
      kk = rk.nextPow2(kk);
      var Rk = rk.log2(kk),
        jk = ck[Rk];
      return jk.length > 0 ? jk.pop() : new ArrayBuffer(kk)
    }

    function Ck(kk) {
      return new Uint8Array(Ak(kk), 0, kk)
    }

    function Ek(kk) {
      return new Uint16Array(Ak(2 * kk), 0, kk)
    }

    function Gk(kk) {
      return new Uint32Array(Ak(4 * kk), 0, kk)
    }

    function Lk(kk) {
      return new Int8Array(Ak(kk), 0, kk)
    }

    function Dk(kk) {
      return new Int16Array(Ak(2 * kk), 0, kk)
    }

    function bk(kk) {
      return new Int32Array(Ak(4 * kk), 0, kk)
    }

    function Bk(kk) {
      return new Float32Array(Ak(4 * kk), 0, kk)
    }

    function Ik(kk) {
      return new Float64Array(Ak(8 * kk), 0, kk)
    }

    function dk(kk) {
      return wk ? new Uint8ClampedArray(Ak(kk), 0, kk) : Ck(kk)
    }

    function lk(kk) {
      return new DataView(Ak(kk), 0, kk)
    }
    Rk.free = function(kk) {
      if (Qk(kk)) yk[rk.log2(kk.length)].push(kk);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(kk) && (kk = kk.buffer), !kk) return;
        var Rk = kk.length || kk.byteLength,
          jk = 0 | rk.log2(Rk);
        ck[jk].push(kk)
      }
    }, Rk.freeUint8 = Rk.freeUint16 = Rk.freeUint32 = Rk.freeInt8 = Rk.freeInt16 = Rk.freeInt32 = Rk.freeFloat32 = Rk.freeFloat = Rk.freeFloat64 = Rk.freeDouble = Rk.freeUint8Clamped = Rk.freeDataView = function(kk) {
      Uk(kk.buffer)
    }, Rk.freeArrayBuffer = Uk, Rk.freeBuffer = function(kk) {
      yk[rk.log2(kk.length)].push(kk)
    }, Rk.malloc = function(kk, Rk) {
      if (void 0 === Rk || "arraybuffer" === Rk) return Ak(kk);
      switch (Rk) {
        case "uint8":
          return Ck(kk);
        case "uint16":
          return Ek(kk);
        case "uint32":
          return Gk(kk);
        case "int8":
          return Lk(kk);
        case "int16":
          return Dk(kk);
        case "int32":
          return bk(kk);
        case "float":
        case "float32":
          return Bk(kk);
        case "double":
        case "float64":
          return Ik(kk);
        case "uint8_clamped":
          return dk(kk);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return lk(kk);
        default:
          return null
      }
      return null
    }, Rk.mallocArrayBuffer = Ak, Rk.mallocUint8 = Ck, Rk.mallocUint16 = Ek, Rk.mallocUint32 = Gk, Rk.mallocInt8 = Lk, Rk.mallocInt16 = Dk, Rk.mallocInt32 = bk, Rk.mallocFloat32 = Rk.mallocFloat = Bk, Rk.mallocFloat64 = Rk.mallocDouble = Ik, Rk.mallocUint8Clamped = dk, Rk.mallocDataView = lk, Rk.clearCache = function() {
      for (var kk = 0; kk < 32; ++kk) Tk.UINT8[kk].length = 0, Tk.UINT16[kk].length = 0, Tk.UINT32[kk].length = 0, Tk.INT8[kk].length = 0, Tk.INT16[kk].length = 0, Tk.INT32[kk].length = 0, Tk.FLOAT[kk].length = 0, Tk.DOUBLE[kk].length = 0, Tk.UINT8C[kk].length = 0, ck[kk].length = 0, yk[kk].length = 0
    }
  },
  45438: (kk, Rk) => {
    function jk(kk) {
      var Rk = 32;
      return (kk &= -kk) && Rk--, 65535 & kk && (Rk -= 16), 16711935 & kk && (Rk -= 8), 252645135 & kk && (Rk -= 4), 858993459 & kk && (Rk -= 2), 1431655765 & kk && (Rk -= 1), Rk
    }
    Rk.INT_BITS = 32, Rk.INT_MAX = 2147483647, Rk.INT_MIN = -1 << 31, Rk.sign = function(kk) {
      return (kk > 0) - (kk < 0)
    }, Rk.abs = function(kk) {
      var Rk = kk >> 31;
      return (kk ^ Rk) - Rk
    }, Rk.min = function(kk, Rk) {
      return Rk ^ (kk ^ Rk) & -(kk < Rk)
    }, Rk.max = function(kk, Rk) {
      return kk ^ (kk ^ Rk) & -(kk < Rk)
    }, Rk.isPow2 = function(kk) {
      return !(kk & kk - 1) && !!kk
    }, Rk.log2 = function(kk) {
      var Rk, jk;
      return Rk = (kk > 65535) << 4, Rk |= jk = ((kk >>>= Rk) > 255) << 3, Rk |= jk = ((kk >>>= jk) > 15) << 2, (Rk |= jk = ((kk >>>= jk) > 3) << 1) | (kk >>>= jk) >> 1
    }, Rk.log10 = function(kk) {
      return kk >= 1e9 ? 9 : kk >= 1e8 ? 8 : kk >= 1e7 ? 7 : kk >= 1e6 ? 6 : kk >= 1e5 ? 5 : kk >= 1e4 ? 4 : kk >= 1e3 ? 3 : kk >= 100 ? 2 : kk >= 10 ? 1 : 0
    }, Rk.popCount = function(kk) {
      return 16843009 * ((kk = (858993459 & (kk -= kk >>> 1 & 1431655765)) + (kk >>> 2 & 858993459)) + (kk >>> 4) & 252645135) >>> 24
    }, Rk.countTrailingZeros = jk, Rk.nextPow2 = function(kk) {
      return kk += 0 === kk, --kk, kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) + 1
    }, Rk.prevPow2 = function(kk) {
      return kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) - (kk >>> 1)
    }, Rk.parity = function(kk) {
      return kk ^= kk >>> 16, kk ^= kk >>> 8, kk ^= kk >>> 4, 27030 >>> (kk &= 15) & 1
    };
    var rk = new Array(256);
    ! function(kk) {
      for (var Rk = 0; Rk < 256; ++Rk) {
        var jk = Rk,
          rk = Rk,
          Yk = 7;
        for (jk >>>= 1; jk; jk >>>= 1) rk <<= 1, rk |= 1 & jk, --Yk;
        kk[Rk] = rk << Yk & 255
      }
    }(rk), Rk.reverse = function(kk) {
      return rk[255 & kk] << 24 | rk[kk >>> 8 & 255] << 16 | rk[kk >>> 16 & 255] << 8 | rk[kk >>> 24 & 255]
    }, Rk.interleave2 = function(kk, Rk) {
      return (kk = 1431655765 & ((kk = 858993459 & ((kk = 252645135 & ((kk = 16711935 & ((kk &= 65535) | kk << 8)) | kk << 4)) | kk << 2)) | kk << 1)) | (Rk = 1431655765 & ((Rk = 858993459 & ((Rk = 252645135 & ((Rk = 16711935 & ((Rk &= 65535) | Rk << 8)) | Rk << 4)) | Rk << 2)) | Rk << 1)) << 1
    }, Rk.deinterleave2 = function(kk, Rk) {
      return (kk = 65535 & ((kk = 16711935 & ((kk = 252645135 & ((kk = 858993459 & ((kk = kk >>> Rk & 1431655765) | kk >>> 1)) | kk >>> 2)) | kk >>> 4)) | kk >>> 16)) << 16 >> 16
    }, Rk.interleave3 = function(kk, Rk, jk) {
      return kk = 1227133513 & ((kk = 3272356035 & ((kk = 251719695 & ((kk = 4278190335 & ((kk &= 1023) | kk << 16)) | kk << 8)) | kk << 4)) | kk << 2), (kk |= (Rk = 1227133513 & ((Rk = 3272356035 & ((Rk = 251719695 & ((Rk = 4278190335 & ((Rk &= 1023) | Rk << 16)) | Rk << 8)) | Rk << 4)) | Rk << 2)) << 1) | (jk = 1227133513 & ((jk = 3272356035 & ((jk = 251719695 & ((jk = 4278190335 & ((jk &= 1023) | jk << 16)) | jk << 8)) | jk << 4)) | jk << 2)) << 2
    }, Rk.deinterleave3 = function(kk, Rk) {
      return (kk = 1023 & ((kk = 4278190335 & ((kk = 251719695 & ((kk = 3272356035 & ((kk = kk >>> Rk & 1227133513) | kk >>> 2)) | kk >>> 4)) | kk >>> 8)) | kk >>> 16)) << 22 >> 22
    }, Rk.nextCombination = function(kk) {
      var Rk = kk | kk - 1;
      return Rk + 1 | (~Rk & -~Rk) - 1 >>> jk(kk) + 1
    }
  },
  45423: (kk, Rk, jk) => {
    kk.exports = function(kk, Rk, jk) {
      switch (arguments.length) {
        case 1:
          return rk = [], yk(Yk = kk, Yk, Uk, !0), rk;
        case 2:
          return "function" === typeof Rk ? yk(kk, kk, Rk, !0) : function(kk, Rk) {
            return rk = [], yk(kk, Rk, Uk, !1), rk
          }(kk, Rk);
        case 3:
          return yk(kk, Rk, jk, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var Yk
    };
    var rk, Yk = jk(45430),
      Qk = jk(45457),
      wk = jk(45466);

    function Tk(kk, Rk) {
      for (var jk = 0; jk < kk; ++jk)
        if (!(Rk[jk] <= Rk[jk + kk])) return !0;
      return !1
    }

    function ck(kk, Rk, jk, rk) {
      for (var Yk = 0, Qk = 0, wk = 0, ck = kk.length; wk < ck; ++wk) {
        var yk = kk[wk];
        if (!Tk(Rk, yk)) {
          for (var Uk = 0; Uk < 2 * Rk; ++Uk) jk[Yk++] = yk[Uk];
          rk[Qk++] = wk
        }
      }
      return Qk
    }

    function yk(kk, Rk, jk, rk) {
      var Tk = kk.length,
        yk = Rk.length;
      if (!(Tk <= 0 || yk <= 0)) {
        var Uk = kk[0].length >>> 1;
        if (!(Uk <= 0)) {
          var Ak, Ck = Yk.mallocDouble(2 * Uk * Tk),
            Ek = Yk.mallocInt32(Tk);
          if ((Tk = ck(kk, Uk, Ck, Ek)) > 0) {
            if (1 === Uk && rk) Qk.init(Tk), Ak = Qk.sweepComplete(Uk, jk, 0, Tk, Ck, Ek, 0, Tk, Ck, Ek);
            else {
              var Gk = Yk.mallocDouble(2 * Uk * yk),
                Lk = Yk.mallocInt32(yk);
              (yk = ck(Rk, Uk, Gk, Lk)) > 0 && (Qk.init(Tk + yk), Ak = 1 === Uk ? Qk.sweepBipartite(Uk, jk, 0, Tk, Ck, Ek, 0, yk, Gk, Lk) : wk(Uk, jk, rk, Tk, Ck, Ek, yk, Gk, Lk), Yk.free(Gk), Yk.free(Lk))
            }
            Yk.free(Ck), Yk.free(Ek)
          }
          return Ak
        }
      }
    }

    function Uk(kk, Rk) {
      rk.push([kk, Rk])
    }
  },
  45473: (kk, Rk) => {
    var jk = "d",
      rk = "ax",
      Yk = "fp",
      Qk = "es",
      wk = "rs",
      Tk = "re",
      ck = "rb",
      yk = "bs",
      Uk = "be",
      Ak = "bb",
      Ck = [jk, rk, "vv", wk, Tk, ck, "ri", yk, Uk, Ak, "bi"];

    function Ek(kk) {
      var Rk = "bruteForce" + (kk ? "Full" : "Partial"),
        rk = [],
        wk = Ck.slice();
      kk || wk.splice(3, 0, Yk);
      var Tk = ["function " + Rk + "(" + wk.join() + "){"];

      function ck(Rk, Yk) {
        var wk = function(kk, Rk, rk) {
          var Yk = "bruteForce" + (kk ? "Red" : "Blue") + (Rk ? "Flip" : "") + (rk ? "Full" : ""),
            wk = ["function ", Yk, "(", Ck.join(), "){", "var ", Qk, "=2*", jk, ";"],
            Tk = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            ck = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (rk ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return kk ? wk.push(Tk, "Q", ":", ck) : wk.push(ck, "Q", ":", Tk), rk ? wk.push("if(y1<x0||x1<y0)continue;") : Rk ? wk.push("if(y0<=x0||x1<y0)continue;") : wk.push("if(y0<x0||x1<y0)continue;"), wk.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), Rk ? wk.push("yi,xi") : wk.push("xi,yi"), wk.push(");if(rv!==void 0)return rv;}}}"), {
            name: Yk,
            code: wk.join("")
          }
        }(Rk, Yk, kk);
        rk.push(wk.code), Tk.push("return " + wk.name + "(" + Ck.join() + ");")
      }
      Tk.push("if(re-rs>be-bs){"), kk ? (ck(!0, !1), Tk.push("}else{"), ck(!1, !1)) : (Tk.push("if(fp){"), ck(!0, !0), Tk.push("}else{"), ck(!0, !1), Tk.push("}}else{if(fp){"), ck(!1, !0), Tk.push("}else{"), ck(!1, !1), Tk.push("}")), Tk.push("}}return " + Rk);
      var yk = rk.join("") + Tk.join("");
      return new Function(yk)()
    }
    Rk.partial = Ek(!1), Rk.full = Ek(!0)
  },
  45466: (kk, Rk, jk) => {
    kk.exports = function(kk, Rk, jk, Qk, Uk, pk, zk, Fk, Hk) {
      ! function(kk, Rk) {
        var jk = 8 * Yk.log2(Rk + 1) * (kk + 1) | 0,
          Qk = Yk.nextPow2(dk * jk);
        Sk.length < Qk && (rk.free(Sk), Sk = rk.mallocInt32(Qk));
        var wk = Yk.nextPow2(lk * jk);
        qk.length < wk && (rk.free(qk), qk = rk.mallocDouble(wk))
      }(kk, Qk + zk);
      var Zk, tk = 0,
        Xk = 2 * kk;
      nk(tk++, 0, 0, Qk, 0, zk, jk ? 16 : 0, -1 / 0, 1 / 0), jk || nk(tk++, 0, 0, zk, 0, Qk, 1, -1 / 0, 1 / 0);
      for (; tk > 0;) {
        var xk = (tk -= 1) * dk,
          Jk = Sk[xk],
          Nk = Sk[xk + 1],
          vk = Sk[xk + 2],
          fk = Sk[xk + 3],
          ik = Sk[xk + 4],
          Vk = Sk[xk + 5],
          sk = tk * lk,
          uk = qk[sk],
          Pk = qk[sk + 1],
          mk = 1 & Vk,
          hk = !!(16 & Vk),
          gk = Uk,
          ek = pk,
          Wk = Fk,
          Ok = Hk;
        if (mk && (gk = Fk, ek = Hk, Wk = Uk, Ok = pk), !(2 & Vk && Nk >= (vk = Dk(kk, Jk, Nk, vk, gk, ek, Pk))) && !(4 & Vk && (Nk = bk(kk, Jk, Nk, vk, gk, ek, uk)) >= vk)) {
          var Mk = vk - Nk,
            kR = ik - fk;
          if (hk) {
            if (kk * Mk * (Mk + kR) < Ek) {
              if (void 0 !== (Zk = ck.scanComplete(kk, Jk, Rk, Nk, vk, gk, ek, fk, ik, Wk, Ok))) return Zk;
              continue
            }
          } else {
            if (kk * Math.min(Mk, kR) < Ak) {
              if (void 0 !== (Zk = wk(kk, Jk, Rk, mk, Nk, vk, gk, ek, fk, ik, Wk, Ok))) return Zk;
              continue
            }
            if (kk * Mk * kR < Ck) {
              if (void 0 !== (Zk = ck.scanBipartite(kk, Jk, Rk, mk, Nk, vk, gk, ek, fk, ik, Wk, Ok))) return Zk;
              continue
            }
          }
          var RR = Gk(kk, Jk, Nk, vk, gk, ek, uk, Pk);
          if (Nk < RR)
            if (kk * (RR - Nk) < Ak) {
              if (void 0 !== (Zk = Tk(kk, Jk + 1, Rk, Nk, RR, gk, ek, fk, ik, Wk, Ok))) return Zk
            } else if (Jk === kk - 2) {
            if (void 0 !== (Zk = mk ? ck.sweepBipartite(kk, Rk, fk, ik, Wk, Ok, Nk, RR, gk, ek) : ck.sweepBipartite(kk, Rk, Nk, RR, gk, ek, fk, ik, Wk, Ok))) return Zk
          } else nk(tk++, Jk + 1, Nk, RR, fk, ik, mk, -1 / 0, 1 / 0), nk(tk++, Jk + 1, fk, ik, Nk, RR, 1 ^ mk, -1 / 0, 1 / 0);
          if (RR < vk) {
            var jR = yk(kk, Jk, fk, ik, Wk, Ok),
              rR = Wk[Xk * jR + Jk],
              YR = Lk(kk, Jk, jR, ik, Wk, Ok, rR);
            if (YR < ik && nk(tk++, Jk, RR, vk, YR, ik, (4 | mk) + (hk ? 16 : 0), rR, Pk), fk < jR && nk(tk++, Jk, RR, vk, fk, jR, (2 | mk) + (hk ? 16 : 0), uk, rR), jR + 1 === YR) {
              if (void 0 !== (Zk = hk ? ak(kk, Jk, Rk, RR, vk, gk, ek, jR, Wk, Ok[jR]) : Kk(kk, Jk, Rk, mk, RR, vk, gk, ek, jR, Wk, Ok[jR]))) return Zk
            } else if (jR < YR) {
              var QR;
              if (hk) {
                if (RR < (QR = Bk(kk, Jk, RR, vk, gk, ek, rR))) {
                  var wR = Lk(kk, Jk, RR, QR, gk, ek, rR);
                  if (Jk === kk - 2) {
                    if (RR < wR && void 0 !== (Zk = ck.sweepComplete(kk, Rk, RR, wR, gk, ek, jR, YR, Wk, Ok))) return Zk;
                    if (wR < QR && void 0 !== (Zk = ck.sweepBipartite(kk, Rk, wR, QR, gk, ek, jR, YR, Wk, Ok))) return Zk
                  } else RR < wR && nk(tk++, Jk + 1, RR, wR, jR, YR, 16, -1 / 0, 1 / 0), wR < QR && (nk(tk++, Jk + 1, wR, QR, jR, YR, 0, -1 / 0, 1 / 0), nk(tk++, Jk + 1, jR, YR, wR, QR, 1, -1 / 0, 1 / 0))
                }
              } else RR < (QR = mk ? Ik(kk, Jk, RR, vk, gk, ek, rR) : Bk(kk, Jk, RR, vk, gk, ek, rR)) && (Jk === kk - 2 ? Zk = mk ? ck.sweepBipartite(kk, Rk, jR, YR, Wk, Ok, RR, QR, gk, ek) : ck.sweepBipartite(kk, Rk, RR, QR, gk, ek, jR, YR, Wk, Ok) : (nk(tk++, Jk + 1, RR, QR, jR, YR, mk, -1 / 0, 1 / 0), nk(tk++, Jk + 1, jR, YR, RR, QR, 1 ^ mk, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var rk = jk(45430),
      Yk = jk(45438),
      Qk = jk(45473),
      wk = Qk.partial,
      Tk = Qk.full,
      ck = jk(45457),
      yk = jk(45477),
      Uk = jk(45479),
      Ak = 128,
      Ck = 1 << 22,
      Ek = 1 << 22,
      Gk = Uk("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      Lk = Uk("lo===p0", ["p0"]),
      Dk = Uk("lo<p0", ["p0"]),
      bk = Uk("hi<=p0", ["p0"]),
      Bk = Uk("lo<=p0&&p0<=hi", ["p0"]),
      Ik = Uk("lo<p0&&p0<=hi", ["p0"]),
      dk = 6,
      lk = 2,
      Sk = rk.mallocInt32(1024),
      qk = rk.mallocDouble(1024);

    function nk(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
      var yk = dk * kk;
      Sk[yk] = Rk, Sk[yk + 1] = jk, Sk[yk + 2] = rk, Sk[yk + 3] = Yk, Sk[yk + 4] = Qk, Sk[yk + 5] = wk;
      var Uk = lk * kk;
      qk[Uk] = Tk, qk[Uk + 1] = ck
    }

    function Kk(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk) {
      var Ak = 2 * kk,
        Ck = ck * Ak,
        Ek = yk[Ck + Rk];
      kk: for (var Gk = Yk, Lk = Yk * Ak; Gk < Qk; ++Gk, Lk += Ak) {
        var Dk = wk[Lk + Rk],
          bk = wk[Lk + Rk + kk];
        if (!(Ek < Dk || bk < Ek) && (!rk || Ek !== Dk)) {
          for (var Bk, Ik = Tk[Gk], dk = Rk + 1; dk < kk; ++dk) {
            Dk = wk[Lk + dk], bk = wk[Lk + dk + kk];
            var lk = yk[Ck + dk],
              Sk = yk[Ck + dk + kk];
            if (bk < lk || Sk < Dk) continue kk
          }
          if (void 0 !== (Bk = rk ? jk(Uk, Ik) : jk(Ik, Uk))) return Bk
        }
      }
    }

    function ak(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk) {
      var Uk = 2 * kk,
        Ak = Tk * Uk,
        Ck = ck[Ak + Rk];
      kk: for (var Ek = rk, Gk = rk * Uk; Ek < Yk; ++Ek, Gk += Uk) {
        var Lk = wk[Ek];
        if (Lk !== yk) {
          var Dk = Qk[Gk + Rk],
            bk = Qk[Gk + Rk + kk];
          if (!(Ck < Dk || bk < Ck)) {
            for (var Bk = Rk + 1; Bk < kk; ++Bk) {
              Dk = Qk[Gk + Bk], bk = Qk[Gk + Bk + kk];
              var Ik = ck[Ak + Bk],
                dk = ck[Ak + Bk + kk];
              if (bk < Ik || dk < Dk) continue kk
            }
            var lk = jk(Lk, yk);
            if (void 0 !== lk) return lk
          }
        }
      }
    }
  },
  45477: (kk, Rk, jk) => {
    kk.exports = function(kk, Rk, jk, wk, Tk, ck) {
      if (wk <= jk + 1) return jk;
      var yk = jk,
        Uk = wk,
        Ak = wk + jk >>> 1,
        Ck = 2 * kk,
        Ek = Ak,
        Gk = Tk[Ck * Ak + Rk];
      for (; yk < Uk;) {
        if (Uk - yk < Yk) {
          Qk(kk, Rk, yk, Uk, Tk, ck), Gk = Tk[Ck * Ak + Rk];
          break
        }
        var Lk = Uk - yk,
          Dk = Math.random() * Lk + yk | 0,
          bk = Tk[Ck * Dk + Rk],
          Bk = Math.random() * Lk + yk | 0,
          Ik = Tk[Ck * Bk + Rk],
          dk = Math.random() * Lk + yk | 0,
          lk = Tk[Ck * dk + Rk];
        bk <= Ik ? lk >= Ik ? (Ek = Bk, Gk = Ik) : bk >= lk ? (Ek = Dk, Gk = bk) : (Ek = dk, Gk = lk) : Ik >= lk ? (Ek = Bk, Gk = Ik) : lk >= bk ? (Ek = Dk, Gk = bk) : (Ek = dk, Gk = lk);
        for (var Sk = Ck * (Uk - 1), qk = Ck * Ek, nk = 0; nk < Ck; ++nk, ++Sk, ++qk) {
          var Kk = Tk[Sk];
          Tk[Sk] = Tk[qk], Tk[qk] = Kk
        }
        var ak = ck[Uk - 1];
        ck[Uk - 1] = ck[Ek], ck[Ek] = ak;
        for (Sk = Ck * (Uk - 1), qk = Ck * (Ek = rk(kk, Rk, yk, Uk - 1, Tk, ck, Gk)), nk = 0; nk < Ck; ++nk, ++Sk, ++qk) {
          Kk = Tk[Sk];
          Tk[Sk] = Tk[qk], Tk[qk] = Kk
        }
        ak = ck[Uk - 1];
        if (ck[Uk - 1] = ck[Ek], ck[Ek] = ak, Ak < Ek) {
          for (Uk = Ek - 1; yk < Uk && Tk[Ck * (Uk - 1) + Rk] === Gk;) Uk -= 1;
          Uk += 1
        } else {
          if (!(Ek < Ak)) break;
          for (yk = Ek + 1; yk < Uk && Tk[Ck * yk + Rk] === Gk;) yk += 1
        }
      }
      return rk(kk, Rk, jk, Ak, Tk, ck, Tk[Ck * Ak + Rk])
    };
    var rk = jk(45479)("lo<p0", ["p0"]),
      Yk = 8;

    function Qk(kk, Rk, jk, rk, Yk, Qk) {
      for (var wk = 2 * kk, Tk = wk * (jk + 1) + Rk, ck = jk + 1; ck < rk; ++ck, Tk += wk)
        for (var yk = Yk[Tk], Uk = ck, Ak = wk * (ck - 1); Uk > jk && Yk[Ak + Rk] > yk; --Uk, Ak -= wk) {
          for (var Ck = Ak, Ek = Ak + wk, Gk = 0; Gk < wk; ++Gk, ++Ck, ++Ek) {
            var Lk = Yk[Ck];
            Yk[Ck] = Yk[Ek], Yk[Ek] = Lk
          }
          var Dk = Qk[Uk];
          Qk[Uk] = Qk[Uk - 1], Qk[Uk - 1] = Dk
        }
    }
  },
  45479: kk => {
    kk.exports = function(kk, jk) {
      var rk = "abcdef".split("").concat(jk),
        Yk = [];
      kk.indexOf("lo") >= 0 && Yk.push("lo=e[k+n]");
      kk.indexOf("hi") >= 0 && Yk.push("hi=e[k+o]");
      return rk.push(Rk.replace("_", Yk.join()).replace("$", kk)), Function.apply(void 0, rk)
    };
    var Rk = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  45462: kk => {
    kk.exports = function(kk, rk) {
      rk <= 4 * Rk ? jk(0, rk - 1, kk) : yk(0, rk - 1, kk)
    };
    var Rk = 32;

    function jk(kk, Rk, jk) {
      for (var rk = 2 * (kk + 1), Yk = kk + 1; Yk <= Rk; ++Yk) {
        for (var Qk = jk[rk++], wk = jk[rk++], Tk = Yk, ck = rk - 2; Tk-- > kk;) {
          var yk = jk[ck - 2],
            Uk = jk[ck - 1];
          if (yk < Qk) break;
          if (yk === Qk && Uk < wk) break;
          jk[ck] = yk, jk[ck + 1] = Uk, ck -= 2
        }
        jk[ck] = Qk, jk[ck + 1] = wk
      }
    }

    function rk(kk, Rk, jk) {
      Rk *= 2;
      var rk = jk[kk *= 2],
        Yk = jk[kk + 1];
      jk[kk] = jk[Rk], jk[kk + 1] = jk[Rk + 1], jk[Rk] = rk, jk[Rk + 1] = Yk
    }

    function Yk(kk, Rk, jk) {
      Rk *= 2, jk[kk *= 2] = jk[Rk], jk[kk + 1] = jk[Rk + 1]
    }

    function Qk(kk, Rk, jk, rk) {
      Rk *= 2, jk *= 2;
      var Yk = rk[kk *= 2],
        Qk = rk[kk + 1];
      rk[kk] = rk[Rk], rk[kk + 1] = rk[Rk + 1], rk[Rk] = rk[jk], rk[Rk + 1] = rk[jk + 1], rk[jk] = Yk, rk[jk + 1] = Qk
    }

    function wk(kk, Rk, jk, rk, Yk) {
      Rk *= 2, Yk[kk *= 2] = Yk[Rk], Yk[Rk] = jk, Yk[kk + 1] = Yk[Rk + 1], Yk[Rk + 1] = rk
    }

    function Tk(kk, Rk, jk) {
      Rk *= 2;
      var rk = jk[kk *= 2],
        Yk = jk[Rk];
      return !(rk < Yk) && (rk !== Yk || jk[kk + 1] > jk[Rk + 1])
    }

    function ck(kk, Rk, jk, rk) {
      var Yk = rk[kk *= 2];
      return Yk < Rk || Yk === Rk && rk[kk + 1] < jk
    }

    function yk(kk, Uk, Ak) {
      var Ck = (Uk - kk + 1) / 6 | 0,
        Ek = kk + Ck,
        Gk = Uk - Ck,
        Lk = kk + Uk >> 1,
        Dk = Lk - Ck,
        bk = Lk + Ck,
        Bk = Ek,
        Ik = Dk,
        dk = Lk,
        lk = bk,
        Sk = Gk,
        qk = kk + 1,
        nk = Uk - 1,
        Kk = 0;
      Tk(Bk, Ik, Ak) && (Kk = Bk, Bk = Ik, Ik = Kk), Tk(lk, Sk, Ak) && (Kk = lk, lk = Sk, Sk = Kk), Tk(Bk, dk, Ak) && (Kk = Bk, Bk = dk, dk = Kk), Tk(Ik, dk, Ak) && (Kk = Ik, Ik = dk, dk = Kk), Tk(Bk, lk, Ak) && (Kk = Bk, Bk = lk, lk = Kk), Tk(dk, lk, Ak) && (Kk = dk, dk = lk, lk = Kk), Tk(Ik, Sk, Ak) && (Kk = Ik, Ik = Sk, Sk = Kk), Tk(Ik, dk, Ak) && (Kk = Ik, Ik = dk, dk = Kk), Tk(lk, Sk, Ak) && (Kk = lk, lk = Sk, Sk = Kk);
      for (var ak = Ak[2 * Ik], pk = Ak[2 * Ik + 1], zk = Ak[2 * lk], Fk = Ak[2 * lk + 1], Hk = 2 * Bk, Zk = 2 * dk, tk = 2 * Sk, Xk = 2 * Ek, xk = 2 * Lk, Jk = 2 * Gk, Nk = 0; Nk < 2; ++Nk) {
        var vk = Ak[Hk + Nk],
          fk = Ak[Zk + Nk],
          ik = Ak[tk + Nk];
        Ak[Xk + Nk] = vk, Ak[xk + Nk] = fk, Ak[Jk + Nk] = ik
      }
      Yk(Dk, kk, Ak), Yk(bk, Uk, Ak);
      for (var Vk = qk; Vk <= nk; ++Vk)
        if (ck(Vk, ak, pk, Ak)) Vk !== qk && rk(Vk, qk, Ak), ++qk;
        else if (!ck(Vk, zk, Fk, Ak))
        for (;;) {
          if (ck(nk, zk, Fk, Ak)) {
            ck(nk, ak, pk, Ak) ? (Qk(Vk, qk, nk, Ak), ++qk, --nk) : (rk(Vk, nk, Ak), --nk);
            break
          }
          if (--nk < Vk) break
        }
      wk(kk, qk - 1, ak, pk, Ak), wk(Uk, nk + 1, zk, Fk, Ak), qk - 2 - kk <= Rk ? jk(kk, qk - 2, Ak) : yk(kk, qk - 2, Ak), Uk - (nk + 2) <= Rk ? jk(nk + 2, Uk, Ak) : yk(nk + 2, Uk, Ak), nk - qk <= Rk ? jk(qk, nk, Ak) : yk(qk, nk, Ak)
    }
  },
  45457: (kk, Rk, jk) => {
    kk.exports = {
      init: function(kk) {
        var Rk = Yk.nextPow2(kk);
        ck.length < Rk && (rk.free(ck), ck = rk.mallocInt32(Rk));
        yk.length < Rk && (rk.free(yk), yk = rk.mallocInt32(Rk));
        Uk.length < Rk && (rk.free(Uk), Uk = rk.mallocInt32(Rk));
        Ak.length < Rk && (rk.free(Ak), Ak = rk.mallocInt32(Rk));
        Ck.length < Rk && (rk.free(Ck), Ck = rk.mallocInt32(Rk));
        Ek.length < Rk && (rk.free(Ek), Ek = rk.mallocInt32(Rk));
        var jk = 8 * Rk;
        Gk.length < jk && (rk.free(Gk), Gk = rk.mallocDouble(jk))
      },
      sweepBipartite: function(kk, Rk, jk, rk, Yk, Tk, Ck, Ek, bk, Bk) {
        for (var Ik = 0, dk = 2 * kk, lk = kk - 1, Sk = dk - 1, qk = jk; qk < rk; ++qk) {
          var nk = Tk[qk],
            Kk = dk * qk;
          Gk[Ik++] = Yk[Kk + lk], Gk[Ik++] = -(nk + 1), Gk[Ik++] = Yk[Kk + Sk], Gk[Ik++] = nk
        }
        for (qk = Ck; qk < Ek; ++qk) {
          nk = Bk[qk] + wk;
          var ak = dk * qk;
          Gk[Ik++] = bk[ak + lk], Gk[Ik++] = -nk, Gk[Ik++] = bk[ak + Sk], Gk[Ik++] = nk
        }
        var pk = Ik >>> 1;
        Qk(Gk, pk);
        var zk = 0,
          Fk = 0;
        for (qk = 0; qk < pk; ++qk) {
          var Hk = 0 | Gk[2 * qk + 1];
          if (Hk >= wk) Lk(Uk, Ak, Fk--, Hk = Hk - wk | 0);
          else if (Hk >= 0) Lk(ck, yk, zk--, Hk);
          else if (Hk <= -wk) {
            Hk = -Hk - wk | 0;
            for (var Zk = 0; Zk < zk; ++Zk) {
              if (void 0 !== (tk = Rk(ck[Zk], Hk))) return tk
            }
            Dk(Uk, Ak, Fk++, Hk)
          } else {
            Hk = -Hk - 1 | 0;
            for (Zk = 0; Zk < Fk; ++Zk) {
              var tk;
              if (void 0 !== (tk = Rk(Hk, Uk[Zk]))) return tk
            }
            Dk(ck, yk, zk++, Hk)
          }
        }
      },
      sweepComplete: function(kk, Rk, jk, rk, Yk, wk, Tk, bk, Bk, Ik) {
        for (var dk = 0, lk = 2 * kk, Sk = kk - 1, qk = lk - 1, nk = jk; nk < rk; ++nk) {
          var Kk = wk[nk] + 1 << 1,
            ak = lk * nk;
          Gk[dk++] = Yk[ak + Sk], Gk[dk++] = -Kk, Gk[dk++] = Yk[ak + qk], Gk[dk++] = Kk
        }
        for (nk = Tk; nk < bk; ++nk) {
          Kk = Ik[nk] + 1 << 1;
          var pk = lk * nk;
          Gk[dk++] = Bk[pk + Sk], Gk[dk++] = 1 | -Kk, Gk[dk++] = Bk[pk + qk], Gk[dk++] = 1 | Kk
        }
        var zk = dk >>> 1;
        Qk(Gk, zk);
        var Fk = 0,
          Hk = 0,
          Zk = 0;
        for (nk = 0; nk < zk; ++nk) {
          var tk = 0 | Gk[2 * nk + 1],
            Xk = 1 & tk;
          if (nk < zk - 1 && tk >> 1 === Gk[2 * nk + 3] >> 1 && (Xk = 2, nk += 1), tk < 0) {
            for (var xk = -(tk >> 1) - 1, Jk = 0; Jk < Zk; ++Jk) {
              if (void 0 !== (Nk = Rk(Ck[Jk], xk))) return Nk
            }
            if (0 !== Xk)
              for (Jk = 0; Jk < Fk; ++Jk) {
                if (void 0 !== (Nk = Rk(ck[Jk], xk))) return Nk
              }
            if (1 !== Xk)
              for (Jk = 0; Jk < Hk; ++Jk) {
                var Nk;
                if (void 0 !== (Nk = Rk(Uk[Jk], xk))) return Nk
              }
            0 === Xk ? Dk(ck, yk, Fk++, xk) : 1 === Xk ? Dk(Uk, Ak, Hk++, xk) : 2 === Xk && Dk(Ck, Ek, Zk++, xk)
          } else {
            xk = (tk >> 1) - 1;
            0 === Xk ? Lk(ck, yk, Fk--, xk) : 1 === Xk ? Lk(Uk, Ak, Hk--, xk) : 2 === Xk && Lk(Ck, Ek, Zk--, xk)
          }
        }
      },
      scanBipartite: function(kk, Rk, jk, rk, Yk, Tk, Uk, Ak, Ck, Ek, bk, Bk) {
        var Ik = 0,
          dk = 2 * kk,
          lk = Rk,
          Sk = Rk + kk,
          qk = 1,
          nk = 1;
        rk ? nk = wk : qk = wk;
        for (var Kk = Yk; Kk < Tk; ++Kk) {
          var ak = Kk + qk,
            pk = dk * Kk;
          Gk[Ik++] = Uk[pk + lk], Gk[Ik++] = -ak, Gk[Ik++] = Uk[pk + Sk], Gk[Ik++] = ak
        }
        for (Kk = Ck; Kk < Ek; ++Kk) {
          ak = Kk + nk;
          var zk = dk * Kk;
          Gk[Ik++] = bk[zk + lk], Gk[Ik++] = -ak
        }
        var Fk = Ik >>> 1;
        Qk(Gk, Fk);
        var Hk = 0;
        for (Kk = 0; Kk < Fk; ++Kk) {
          var Zk = 0 | Gk[2 * Kk + 1];
          if (Zk < 0) {
            var tk = !1;
            if ((ak = -Zk) >= wk ? (tk = !rk, ak -= wk) : (tk = !!rk, ak -= 1), tk) Dk(ck, yk, Hk++, ak);
            else {
              var Xk = Bk[ak],
                xk = dk * ak,
                Jk = bk[xk + Rk + 1],
                Nk = bk[xk + Rk + 1 + kk];
              kk: for (var vk = 0; vk < Hk; ++vk) {
                var fk = ck[vk],
                  ik = dk * fk;
                if (!(Nk < Uk[ik + Rk + 1] || Uk[ik + Rk + 1 + kk] < Jk)) {
                  for (var Vk = Rk + 2; Vk < kk; ++Vk)
                    if (bk[xk + Vk + kk] < Uk[ik + Vk] || Uk[ik + Vk + kk] < bk[xk + Vk]) continue kk;
                  var sk, uk = Ak[fk];
                  if (void 0 !== (sk = rk ? jk(Xk, uk) : jk(uk, Xk))) return sk
                }
              }
            }
          } else Lk(ck, yk, Hk--, Zk - qk)
        }
      },
      scanComplete: function(kk, Rk, jk, rk, Yk, Tk, yk, Uk, Ak, Ck, Ek) {
        for (var Lk = 0, Dk = 2 * kk, bk = Rk, Bk = Rk + kk, Ik = rk; Ik < Yk; ++Ik) {
          var dk = Ik + wk,
            lk = Dk * Ik;
          Gk[Lk++] = Tk[lk + bk], Gk[Lk++] = -dk, Gk[Lk++] = Tk[lk + Bk], Gk[Lk++] = dk
        }
        for (Ik = Uk; Ik < Ak; ++Ik) {
          dk = Ik + 1;
          var Sk = Dk * Ik;
          Gk[Lk++] = Ck[Sk + bk], Gk[Lk++] = -dk
        }
        var qk = Lk >>> 1;
        Qk(Gk, qk);
        var nk = 0;
        for (Ik = 0; Ik < qk; ++Ik) {
          var Kk = 0 | Gk[2 * Ik + 1];
          if (Kk < 0) {
            if ((dk = -Kk) >= wk) ck[nk++] = dk - wk;
            else {
              var ak = Ek[dk -= 1],
                pk = Dk * dk,
                zk = Ck[pk + Rk + 1],
                Fk = Ck[pk + Rk + 1 + kk];
              kk: for (var Hk = 0; Hk < nk; ++Hk) {
                var Zk = ck[Hk],
                  tk = yk[Zk];
                if (tk === ak) break;
                var Xk = Dk * Zk;
                if (!(Fk < Tk[Xk + Rk + 1] || Tk[Xk + Rk + 1 + kk] < zk)) {
                  for (var xk = Rk + 2; xk < kk; ++xk)
                    if (Ck[pk + xk + kk] < Tk[Xk + xk] || Tk[Xk + xk + kk] < Ck[pk + xk]) continue kk;
                  var Jk = jk(tk, ak);
                  if (void 0 !== Jk) return Jk
                }
              }
            }
          } else {
            for (dk = Kk - wk, Hk = nk - 1; Hk >= 0; --Hk)
              if (ck[Hk] === dk) {
                for (xk = Hk + 1; xk < nk; ++xk) ck[xk - 1] = ck[xk];
                break
              }-- nk
          }
        }
      }
    };
    var rk = jk(45430),
      Yk = jk(45438),
      Qk = jk(45462),
      wk = 1 << 28,
      Tk = 1024,
      ck = rk.mallocInt32(Tk),
      yk = rk.mallocInt32(Tk),
      Uk = rk.mallocInt32(Tk),
      Ak = rk.mallocInt32(Tk),
      Ck = rk.mallocInt32(Tk),
      Ek = rk.mallocInt32(Tk),
      Gk = rk.mallocDouble(8192);

    function Lk(kk, Rk, jk, rk) {
      var Yk = Rk[rk],
        Qk = kk[jk - 1];
      kk[Yk] = Qk, Rk[Qk] = Yk
    }

    function Dk(kk, Rk, jk, rk) {
      kk[jk] = rk, Rk[rk] = jk
    }
  },
  45445: kk => {
    function Rk(kk, jk, rk) {
      var Yk = 0 | kk[rk];
      if (Yk <= 0) return [];
      var Qk, wk = new Array(Yk);
      if (rk === kk.length - 1)
        for (Qk = 0; Qk < Yk; ++Qk) wk[Qk] = jk;
      else
        for (Qk = 0; Qk < Yk; ++Qk) wk[Qk] = Rk(kk, jk, rk + 1);
      return wk
    }
    kk.exports = function(kk, jk) {
      switch ("undefined" === typeof jk && (jk = 0), typeof kk) {
        case "number":
          if (kk > 0) return function(kk, Rk) {
            var jk, rk;
            for (jk = new Array(kk), rk = 0; rk < kk; ++rk) jk[rk] = Rk;
            return jk
          }(0 | kk, jk);
          break;
        case "object":
          if ("number" === typeof kk.length) return Rk(kk, jk, 0)
      }
      return []
    }
  },
  45404: (kk, Rk, jk) => {
    kk.exports = function() {
      var kk = this;
      this.components = {}, this.comps = this.components;
      var Rk = this.components,
        jk = 1,
        Yk = {},
        Qk = [],
        wk = [],
        Tk = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function ck(kk, jk) {
        var rk = Rk[jk],
          Qk = Yk[jk],
          wk = Qk.hash[kk];
        wk && (Qk.remove(kk), rk.vx && (rk.multi ? (wk.forEach((Rk => {
          Rk && rk.vx(kk, Rk)
        })), wk.length = 0) : rk.vx(kk, wk)), Tk.removals.push(Qk), yk())
      }

      function yk() {
        Tk.timeout || (Tk.timeout = !0, setTimeout(Uk, 1))
      }

      function Uk() {
        Tk.timeout = !1, Ak()
      }

      function Ak() {
        Tk.multiComps.length && function(kk) {
          for (var Rk = 0; Rk < kk.length; Rk++) {
            var {
              entID: jk,
              data: rk
            } = kk[Rk], Yk = rk.hash[jk];
            if (Yk) {
              for (var Qk = 0; Qk < Yk.length; Qk++) Yk[Qk] || (Yk.splice(Qk, 1), Qk--);
              0 === Yk.length && (rk.remove(jk), Tk.removals.push(rk))
            }
          }
          kk.length = 0
        }(Tk.multiComps), Tk.removals.length && function(kk) {
          for (var Rk = 0; Rk < kk.length; Rk++) {
            kk[Rk].flush()
          }
          kk.length = 0
        }(Tk.removals)
      }
      this.fYk = Yk, this._systems = Qk, this._renderSystems = wk, this.VYk = function(Rk) {
        var rk = jk++;
        return Array.isArray(Rk) && Rk.forEach((Rk => kk.w6(rk, Rk))), rk
      }, this.deleteEntity = function(Rk) {
        return Object.keys(Yk).forEach((kk => {
          Yk[kk].hash[Rk] && ck(Rk, kk)
        })), kk
      }, this.iYk = function(kk) {
        if (!kk) throw new Error("Missing component definition");
        var jk = kk.name;
        if (!jk) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof jk) throw new Error("Component name must be a string.");
        if ("" === jk) throw new Error("Component name must be a non-empty string.");
        if (Yk[jk]) throw new Error(`Component ${jk} already exists.`);
        var Tk = {};
        return Tk.name = jk, Tk.multi = !!kk.multi, Tk.order = isNaN(kk.order) ? 99 : kk.order, Tk.stateConstructor = kk.stateConstructor || null, Tk.state = kk.state || {}, Tk.SF = kk.SF || null, Tk.vx = kk.vx || null, Tk.system = kk.system || null, Tk.YH = kk.YH || null, Rk[jk] = Tk, Yk[jk] = new rk, Yk[jk]._pendingMultiCleanup = !1, Yk[jk]._multiCleanupIDs = Tk.multi ? [] : null, Tk.system && (Qk.push(jk), Qk.sort(((kk, jk) => Rk[kk].order - Rk[jk].order))), Tk.YH && (wk.push(jk), wk.sort(((kk, jk) => Rk[kk].order - Rk[jk].order))), jk
      }, this.overwriteComponent = function(kk, jk) {
        var rk = Rk[kk];
        if (!rk) throw new Error(`Unknown component: ${kk}`);
        if (!jk) throw new Error("Missing component definition");
        if (rk.name !== jk.name) throw new Error("Overwriting component must use the same name property.");
        var Tk = {};
        Tk.name = kk, Tk.multi = !!jk.multi, Tk.order = isNaN(jk.order) ? 99 : jk.order, Tk.state = jk.state || {}, Tk.SF = jk.SF || null, Tk.vx = jk.vx || null, Tk.system = jk.system || null, Tk.YH = jk.YH || null, Rk[kk] = Tk, Yk[kk]._pendingMultiCleanup = !1, Yk[kk]._multiCleanupIDs = Tk.multi ? [] : null;
        var ck = Qk.indexOf(kk);
        Tk.system && ck < 0 && Qk.push(kk), !Tk.system && ck >= 0 && Qk.splice(ck, 1), Qk.sort(((kk, jk) => Rk[kk].order - Rk[jk].order));
        var yk = wk.indexOf(kk);
        Tk.YH && yk < 0 && wk.push(kk), !Tk.YH && yk >= 0 && wk.splice(yk, 1), wk.sort(((kk, jk) => Rk[kk].order - Rk[jk].order));
        var Uk = Tk.state;
        return this.uYk(kk).forEach((kk => {
          for (var Rk in Uk) Rk in kk || (kk[Rk] = Uk[Rk]);
          Tk.SF && Tk.SF(kk.PYk, kk)
        })), kk
      }, this.deleteComponent = function(jk) {
        var rk = Yk[jk];
        if (!rk) throw new Error(`Unknown component: ${jk}`);
        rk.flush(), rk.list.forEach((kk => {
          kk && ck(kk.PYk || kk[0].PYk, jk)
        }));
        var Tk = Qk.indexOf(jk),
          yk = wk.indexOf(jk);
        return Tk > -1 && Qk.splice(Tk, 1), yk > -1 && wk.splice(yk, 1), Yk[jk].dispose(), delete Yk[jk], delete Rk[jk], kk
      }, this.w6 = function(kk, jk, rk) {
        var Qk, wk = Rk[jk],
          Tk = Yk[jk];
        if (!Tk) throw new Error(`Unknown component: ${jk}.`);
        if (Tk.hash[kk] && !wk.multi) throw new Error(`Entity ${kk} already has component: ${jk}.`);
        if (wk.stateConstructor) {
          if (!(Qk = new wk.stateConstructor).hasOwnProperty("PYk")) throw new Error(`Component ${wk.name} stateConstructor type does not have property __id`);
          Object.assign(Qk, wk.state, rk)
        } else Qk = {
          PYk: kk,
          ...wk.state,
          ...rk
        };
        if (Qk.PYk = kk, wk.multi) {
          var ck = Tk.hash[kk];
          ck || (ck = [], Tk.add(kk, ck)), ck.push(Qk)
        } else Tk.add(kk, Qk);
        return wk.SF && wk.SF(kk, Qk), this
      }, this.mYk = function(kk, Rk) {
        var jk = Yk[Rk];
        if (!jk) throw new Error(`Unknown component: ${Rk}.`);
        return !!jk.hash[kk]
      }, this.sYk = function(Rk, jk) {
        if (!Yk[jk]) throw new Error(`Unknown component: ${jk}.`);
        return ck(Rk, jk), kk
      }, this.getState = function(kk, Rk) {
        var jk = Yk[Rk];
        if (!jk) throw new Error(`Unknown component: ${Rk}.`);
        return jk.hash[kk]
      }, this.uYk = function(kk) {
        var Rk = Yk[kk];
        if (!Rk) throw new Error(`Unknown component: ${kk}.`);
        return Ak(), Rk.list
      }, this.hYk = function(kk) {
        if (!Yk[kk]) throw new Error(`Unknown component: ${kk}.`);
        var Rk = Yk[kk].hash;
        return kk => Rk[kk]
      }, this.gYk = function(kk) {
        if (!Yk[kk]) throw new Error(`Unknown component: ${kk}.`);
        var Rk = Yk[kk].hash;
        return kk => !!Rk[kk]
      }, this.vA = function(jk) {
        Ak();
        for (var rk = 0; rk < Qk.length; rk++) {
          var wk = Qk[rk],
            Tk = Rk[wk],
            ck = Yk[wk];
          Tk.system(jk, ck.list), Ak()
        }
        return kk
      }, this.render = function(jk) {
        Ak();
        for (var rk = 0; rk < wk.length; rk++) {
          var Qk = wk[rk],
            Tk = Rk[Qk],
            ck = Yk[Qk];
          Tk.YH(jk, ck.list), Ak()
        }
        return kk
      }, this.removeMultiComponent = function(jk, rk, Qk) {
        var wk = Rk[rk],
          ck = Yk[rk];
        if (!ck) throw new Error(`Unknown component: ${rk}.`);
        if (!wk.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(kk, Rk, jk, rk) {
          var Yk = jk.hash[kk];
          if (Yk) {
            var Qk = Yk[rk];
            Qk && (Yk[rk] = null, Rk.vx && Rk.vx(kk, Qk), Tk.multiComps.push({
              entID: kk,
              data: jk
            }), yk())
          }
        }(jk, wk, ck, Qk), kk
      }
    };
    var rk = jk(45407)
  },
  45407: kk => {
    function Rk(kk, Rk) {
      var jk = kk._map[Rk];
      if (delete kk.hash[Rk], delete kk._map[Rk], jk === kk.list.length - 1) kk.list.pop(), kk._idList.pop();
      else {
        var rk = kk.list.pop();
        kk.list[jk] = rk;
        var Yk = kk._idList.pop();
        kk._idList[jk] = Yk, kk._map[Yk] = jk
      }
    }
    kk.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(kk, Rk) {
        if ("number" === typeof this._map[kk]) {
          var jk = this._map[kk];
          this.hash[kk] = Rk, this.list[jk] = Rk, this._idList[jk] = kk
        } else this._map[kk] = this.list.length, this.hash[kk] = Rk, this.list.push(Rk), this._idList.push(kk)
      }
      remove(kk) {
        var Rk = this._map[kk];
        this.hash[kk] = null, this.list[Rk] = null, this._pendingRemovals.push(kk)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var kk = 0; kk < this._pendingRemovals.length; kk++) {
          var jk = this._pendingRemovals[kk];
          null === this.hash[jk] && Rk(this, jk)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  45365: kk => {
    kk.exports = function(kk) {
      for (var Rk = new Array(kk), jk = 0; jk < kk; ++jk) Rk[jk] = jk;
      return Rk
    }
  },
  45373: kk => {
    function Rk(kk) {
      return !!kk.constructor && "function" === typeof kk.constructor.isBuffer && kk.constructor.isBuffer(kk)
    }
    kk.exports = function(kk) {
      return null != kk && (Rk(kk) || function(kk) {
        return "function" === typeof kk.readFloatLE && "function" === typeof kk.slice && Rk(kk.slice(0, 0))
      }(kk) || !!kk._isBuffer)
    }
  },
  45536: (kk, Rk, jk) => {
    kk = jk.nmd(kk);
    var rk = "__lodash_hash_undefined__",
      Yk = 9007199254740991,
      Qk = "[object Arguments]",
      wk = "[object Boolean]",
      Tk = "[object Date]",
      ck = "[object Function]",
      yk = "[object GeneratorFunction]",
      Uk = "[object Map]",
      Ak = "[object Number]",
      Ck = "[object Object]",
      Ek = "[object Promise]",
      Gk = "[object RegExp]",
      Lk = "[object Set]",
      Dk = "[object String]",
      bk = "[object Symbol]",
      Bk = "[object WeakMap]",
      Ik = "[object ArrayBuffer]",
      dk = "[object DataView]",
      lk = "[object Float32Array]",
      Sk = "[object Float64Array]",
      qk = "[object Int8Array]",
      nk = "[object Int16Array]",
      Kk = "[object Int32Array]",
      ak = "[object Uint8Array]",
      pk = "[object Uint8ClampedArray]",
      zk = "[object Uint16Array]",
      Fk = "[object Uint32Array]",
      Hk = /\w*$/,
      Zk = /^\[object .+?Constructor\]$/,
      tk = /^(?:0|[1-9]\d*)$/,
      Xk = {};
    Xk[Qk] = Xk["[object Array]"] = Xk[Ik] = Xk[dk] = Xk[wk] = Xk[Tk] = Xk[lk] = Xk[Sk] = Xk[qk] = Xk[nk] = Xk[Kk] = Xk[Uk] = Xk[Ak] = Xk[Ck] = Xk[Gk] = Xk[Lk] = Xk[Dk] = Xk[bk] = Xk[ak] = Xk[pk] = Xk[zk] = Xk[Fk] = !0, Xk["[object Error]"] = Xk[ck] = Xk[Bk] = !1;
    var xk = "object" == typeof jk.g && jk.g && jk.g.Object === Object && jk.g,
      Jk = "object" == typeof self && self && self.Object === Object && self,
      Nk = xk || Jk || Function("return this")(),
      vk = Rk && !Rk.nodeType && Rk,
      fk = vk && kk && !kk.nodeType && kk,
      ik = fk && fk.exports === vk;

    function Vk(kk, Rk) {
      return kk.set(Rk[0], Rk[1]), kk
    }

    function sk(kk, Rk) {
      return kk.add(Rk), kk
    }

    function uk(kk, Rk, jk, rk) {
      var Yk = -1,
        Qk = kk ? kk.length : 0;
      for (rk && Qk && (jk = kk[++Yk]); ++Yk < Qk;) jk = Rk(jk, kk[Yk], Yk, kk);
      return jk
    }

    function Pk(kk) {
      var Rk = !1;
      if (null != kk && "function" != typeof kk.toString) try {
        Rk = !!(kk + "")
      } catch (jk) {}
      return Rk
    }

    function mk(kk) {
      var Rk = -1,
        jk = Array(kk.size);
      return kk.forEach((function(kk, rk) {
        jk[++Rk] = [rk, kk]
      })), jk
    }

    function hk(kk, Rk) {
      return function(jk) {
        return kk(Rk(jk))
      }
    }

    function gk(kk) {
      var Rk = -1,
        jk = Array(kk.size);
      return kk.forEach((function(kk) {
        jk[++Rk] = kk
      })), jk
    }
    var ek = Array.prototype,
      Wk = Function.prototype,
      Ok = Object.prototype,
      Mk = Nk["__core-js_shared__"],
      kR = function() {
        var kk = /[^.]+$/.exec(Mk && Mk.keys && Mk.keys.IE_PROTO || "");
        return kk ? "Symbol(src)_1." + kk : ""
      }(),
      RR = Wk.toString,
      jR = Ok.hasOwnProperty,
      rR = Ok.toString,
      YR = RegExp("^" + RR.call(jR).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      QR = ik ? Nk.GA : void 0,
      wR = Nk.Symbol,
      TR = Nk.Uint8Array,
      cR = hk(Object.getPrototypeOf, Object),
      yR = Object.create,
      UR = Ok.propertyIsEnumerable,
      AR = ek.splice,
      CR = Object.getOwnPropertySymbols,
      ER = QR ? QR.isBuffer : void 0,
      GR = hk(Object.keys, Object),
      LR = iR(Nk, "DataView"),
      DR = iR(Nk, "Map"),
      bR = iR(Nk, "Promise"),
      BR = iR(Nk, "Set"),
      IR = iR(Nk, "WeakMap"),
      dR = iR(Object, "create"),
      lR = mR(LR),
      SR = mR(DR),
      qR = mR(bR),
      nR = mR(BR),
      KR = mR(IR),
      aR = wR ? wR.prototype : void 0,
      pR = aR ? aR.valueOf : void 0;

    function zR(kk) {
      var Rk = -1,
        jk = kk ? kk.length : 0;
      for (this.clear(); ++Rk < jk;) {
        var rk = kk[Rk];
        this.set(rk[0], rk[1])
      }
    }

    function FR(kk) {
      var Rk = -1,
        jk = kk ? kk.length : 0;
      for (this.clear(); ++Rk < jk;) {
        var rk = kk[Rk];
        this.set(rk[0], rk[1])
      }
    }

    function HR(kk) {
      var Rk = -1,
        jk = kk ? kk.length : 0;
      for (this.clear(); ++Rk < jk;) {
        var rk = kk[Rk];
        this.set(rk[0], rk[1])
      }
    }

    function ZR(kk) {
      this.__data__ = new FR(kk)
    }

    function oR(kk, Rk) {
      var jk = gR(kk) || function(kk) {
          return function(kk) {
            return function(kk) {
              return !!kk && "object" == typeof kk
            }(kk) && eR(kk)
          }(kk) && jR.call(kk, "callee") && (!UR.call(kk, "callee") || rR.call(kk) == Qk)
        }(kk) ? function(kk, Rk) {
          for (var jk = -1, rk = Array(kk); ++jk < kk;) rk[jk] = Rk(jk);
          return rk
        }(kk.length, String) : [],
        rk = jk.length,
        Yk = !!rk;
      for (var wk in kk) !Rk && !jR.call(kk, wk) || Yk && ("length" == wk || uR(wk, rk)) || jk.push(wk);
      return jk
    }

    function tR(kk, Rk, jk) {
      var rk = kk[Rk];
      jR.call(kk, Rk) && hR(rk, jk) && (void 0 !== jk || Rk in kk) || (kk[Rk] = jk)
    }

    function XR(kk, Rk) {
      for (var jk = kk.length; jk--;)
        if (hR(kk[jk][0], Rk)) return jk;
      return -1
    }

    function xR(kk, Rk, jk, rk, Yk, Ek, Bk) {
      var Zk;
      if (rk && (Zk = Ek ? rk(kk, Yk, Ek, Bk) : rk(kk)), void 0 !== Zk) return Zk;
      if (!MR(kk)) return kk;
      var tk = gR(kk);
      if (tk) {
        if (Zk = function(kk) {
            var Rk = kk.length,
              jk = kk.constructor(Rk);
            Rk && "string" == typeof kk[0] && jR.call(kk, "index") && (jk.index = kk.index, jk.input = kk.input);
            return jk
          }(kk), !Rk) return function(kk, Rk) {
          var jk = -1,
            rk = kk.length;
          Rk || (Rk = Array(rk));
          for (; ++jk < rk;) Rk[jk] = kk[jk];
          return Rk
        }(kk, Zk)
      } else {
        var xk = sR(kk),
          Jk = xk == ck || xk == yk;
        if (WR(kk)) return function(kk, Rk) {
          if (Rk) return kk.slice();
          var jk = new kk.constructor(kk.length);
          return kk.copy(jk), jk
        }(kk, Rk);
        if (xk == Ck || xk == Qk || Jk && !Ek) {
          if (Pk(kk)) return Ek ? kk : {};
          if (Zk = function(kk) {
              return "function" != typeof kk.constructor || PR(kk) ? {} : (Rk = cR(kk), MR(Rk) ? yR(Rk) : {});
              var Rk
            }(Jk ? {} : kk), !Rk) return function(kk, Rk) {
            return vR(kk, VR(kk), Rk)
          }(kk, function(kk, Rk) {
            return kk && vR(Rk, kj(Rk), kk)
          }(Zk, kk))
        } else {
          if (!Xk[xk]) return Ek ? kk : {};
          Zk = function(kk, Rk, jk, rk) {
            var Yk = kk.constructor;
            switch (Rk) {
              case Ik:
                return NR(kk);
              case wk:
              case Tk:
                return new Yk(+kk);
              case dk:
                return function(kk, Rk) {
                  var jk = Rk ? NR(kk.buffer) : kk.buffer;
                  return new kk.constructor(jk, kk.byteOffset, kk.byteLength)
                }(kk, rk);
              case lk:
              case Sk:
              case qk:
              case nk:
              case Kk:
              case ak:
              case pk:
              case zk:
              case Fk:
                return function(kk, Rk) {
                  var jk = Rk ? NR(kk.buffer) : kk.buffer;
                  return new kk.constructor(jk, kk.byteOffset, kk.length)
                }(kk, rk);
              case Uk:
                return function(kk, Rk, jk) {
                  var rk = Rk ? jk(mk(kk), !0) : mk(kk);
                  return uk(rk, Vk, new kk.constructor)
                }(kk, rk, jk);
              case Ak:
              case Dk:
                return new Yk(kk);
              case Gk:
                return function(kk) {
                  var Rk = new kk.constructor(kk.source, Hk.exec(kk));
                  return Rk.lastIndex = kk.lastIndex, Rk
                }(kk);
              case Lk:
                return function(kk, Rk, jk) {
                  var rk = Rk ? jk(gk(kk), !0) : gk(kk);
                  return uk(rk, sk, new kk.constructor)
                }(kk, rk, jk);
              case bk:
                return Qk = kk, pR ? Object(pR.call(Qk)) : {}
            }
            var Qk
          }(kk, xk, xR, Rk)
        }
      }
      Bk || (Bk = new ZR);
      var Nk = Bk.get(kk);
      if (Nk) return Nk;
      if (Bk.set(kk, Zk), !tk) var vk = jk ? function(kk) {
        return function(kk, Rk, jk) {
          var rk = Rk(kk);
          return gR(kk) ? rk : function(kk, Rk) {
            for (var jk = -1, rk = Rk.length, Yk = kk.length; ++jk < rk;) kk[Yk + jk] = Rk[jk];
            return kk
          }(rk, jk(kk))
        }(kk, kj, VR)
      }(kk) : kj(kk);
      return function(kk, Rk) {
        for (var jk = -1, rk = kk ? kk.length : 0; ++jk < rk && !1 !== Rk(kk[jk], jk, kk););
      }(vk || kk, (function(Yk, Qk) {
        vk && (Yk = kk[Qk = Yk]), tR(Zk, Qk, xR(Yk, Rk, jk, rk, Qk, kk, Bk))
      })), Zk
    }

    function JR(kk) {
      return !(!MR(kk) || (Rk = kk, kR && kR in Rk)) && (OR(kk) || Pk(kk) ? YR : Zk).test(mR(kk));
      var Rk
    }

    function NR(kk) {
      var Rk = new kk.constructor(kk.byteLength);
      return new TR(Rk).set(new TR(kk)), Rk
    }

    function vR(kk, Rk, jk, rk) {
      jk || (jk = {});
      for (var Yk = -1, Qk = Rk.length; ++Yk < Qk;) {
        var wk = Rk[Yk],
          Tk = rk ? rk(jk[wk], kk[wk], wk, jk, kk) : void 0;
        tR(jk, wk, void 0 === Tk ? kk[wk] : Tk)
      }
      return jk
    }

    function fR(kk, Rk) {
      var jk = kk.__data__;
      return function(kk) {
        var Rk = typeof kk;
        return "string" == Rk || "number" == Rk || "symbol" == Rk || "boolean" == Rk ? "__proto__" !== kk : null === kk
      }(Rk) ? jk["string" == typeof Rk ? "string" : "hash"] : jk.map
    }

    function iR(kk, Rk) {
      var jk = function(kk, Rk) {
        return null == kk ? void 0 : kk[Rk]
      }(kk, Rk);
      return JR(jk) ? jk : void 0
    }
    zR.prototype.clear = function() {
      this.__data__ = dR ? dR(null) : {}
    }, zR.prototype.delete = function(kk) {
      return this.has(kk) && delete this.__data__[kk]
    }, zR.prototype.get = function(kk) {
      var Rk = this.__data__;
      if (dR) {
        var jk = Rk[kk];
        return jk === rk ? void 0 : jk
      }
      return jR.call(Rk, kk) ? Rk[kk] : void 0
    }, zR.prototype.has = function(kk) {
      var Rk = this.__data__;
      return dR ? void 0 !== Rk[kk] : jR.call(Rk, kk)
    }, zR.prototype.set = function(kk, Rk) {
      return this.__data__[kk] = dR && void 0 === Rk ? rk : Rk, this
    }, FR.prototype.clear = function() {
      this.__data__ = []
    }, FR.prototype.delete = function(kk) {
      var Rk = this.__data__,
        jk = XR(Rk, kk);
      return !(jk < 0) && (jk == Rk.length - 1 ? Rk.pop() : AR.call(Rk, jk, 1), !0)
    }, FR.prototype.get = function(kk) {
      var Rk = this.__data__,
        jk = XR(Rk, kk);
      return jk < 0 ? void 0 : Rk[jk][1]
    }, FR.prototype.has = function(kk) {
      return XR(this.__data__, kk) > -1
    }, FR.prototype.set = function(kk, Rk) {
      var jk = this.__data__,
        rk = XR(jk, kk);
      return rk < 0 ? jk.push([kk, Rk]) : jk[rk][1] = Rk, this
    }, HR.prototype.clear = function() {
      this.__data__ = {
        hash: new zR,
        map: new(DR || FR),
        string: new zR
      }
    }, HR.prototype.delete = function(kk) {
      return fR(this, kk).delete(kk)
    }, HR.prototype.get = function(kk) {
      return fR(this, kk).get(kk)
    }, HR.prototype.has = function(kk) {
      return fR(this, kk).has(kk)
    }, HR.prototype.set = function(kk, Rk) {
      return fR(this, kk).set(kk, Rk), this
    }, ZR.prototype.clear = function() {
      this.__data__ = new FR
    }, ZR.prototype.delete = function(kk) {
      return this.__data__.delete(kk)
    }, ZR.prototype.get = function(kk) {
      return this.__data__.get(kk)
    }, ZR.prototype.has = function(kk) {
      return this.__data__.has(kk)
    }, ZR.prototype.set = function(kk, Rk) {
      var jk = this.__data__;
      if (jk instanceof FR) {
        var rk = jk.__data__;
        if (!DR || rk.length < 199) return rk.push([kk, Rk]), this;
        jk = this.__data__ = new HR(rk)
      }
      return jk.set(kk, Rk), this
    };
    var VR = CR ? hk(CR, Object) : function() {
        return []
      },
      sR = function(kk) {
        return rR.call(kk)
      };

    function uR(kk, Rk) {
      return !!(Rk = null == Rk ? Yk : Rk) && ("number" == typeof kk || tk.test(kk)) && kk > -1 && kk % 1 == 0 && kk < Rk
    }

    function PR(kk) {
      var Rk = kk && kk.constructor;
      return kk === ("function" == typeof Rk && Rk.prototype || Ok)
    }

    function mR(kk) {
      if (null != kk) {
        try {
          return RR.call(kk)
        } catch (Rk) {}
        try {
          return kk + ""
        } catch (Rk) {}
      }
      return ""
    }

    function hR(kk, Rk) {
      return kk === Rk || kk !== kk && Rk !== Rk
    }(LR && sR(new LR(new ArrayBuffer(1))) != dk || DR && sR(new DR) != Uk || bR && sR(bR.resolve()) != Ek || BR && sR(new BR) != Lk || IR && sR(new IR) != Bk) && (sR = function(kk) {
      var Rk = rR.call(kk),
        jk = Rk == Ck ? kk.constructor : void 0,
        rk = jk ? mR(jk) : void 0;
      if (rk) switch (rk) {
        case lR:
          return dk;
        case SR:
          return Uk;
        case qR:
          return Ek;
        case nR:
          return Lk;
        case KR:
          return Bk
      }
      return Rk
    });
    var gR = Array.isArray;

    function eR(kk) {
      return null != kk && function(kk) {
        return "number" == typeof kk && kk > -1 && kk % 1 == 0 && kk <= Yk
      }(kk.length) && !OR(kk)
    }
    var WR = ER || function() {
      return !1
    };

    function OR(kk) {
      var Rk = MR(kk) ? rR.call(kk) : "";
      return Rk == ck || Rk == yk
    }

    function MR(kk) {
      var Rk = typeof kk;
      return !!kk && ("object" == Rk || "function" == Rk)
    }

    function kj(kk) {
      return eR(kk) ? oR(kk) : function(kk) {
        if (!PR(kk)) return GR(kk);
        var Rk = [];
        for (var jk in Object(kk)) jR.call(kk, jk) && "constructor" != jk && Rk.push(jk);
        return Rk
      }(kk)
    }
    kk.exports = function(kk) {
      return xR(kk, !0, !0)
    }
  },
  45363: (kk, Rk, jk) => {
    var rk = jk(45365),
      Yk = jk(45373),
      Qk = "undefined" !== typeof Float64Array;

    function wk(kk, Rk) {
      return kk[0] - Rk[0]
    }

    function Tk() {
      var kk, Rk = this.stride,
        jk = new Array(Rk.length);
      for (kk = 0; kk < jk.length; ++kk) jk[kk] = [Math.abs(Rk[kk]), kk];
      jk.sort(wk);
      var rk = new Array(jk.length);
      for (kk = 0; kk < rk.length; ++kk) rk[kk] = jk[kk][1];
      return rk
    }

    function ck(kk, Rk) {
      var jk = ["View", Rk, "d", kk].join("");
      Rk < 0 && (jk = "View_Nil" + kk);
      var Yk = "generic" === kk;
      if (-1 === Rk) {
        var Qk = "function " + jk + "(a){this.data=a;};var proto=" + jk + ".prototype;proto.dtype='" + kk + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + jk + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + jk + "(a){return new " + jk + "(a);}";
        return new Function(Qk)()
      }
      if (0 === Rk) {
        Qk = "function " + jk + "(a,d) {this.data = a;this.offset = d};var proto=" + jk + ".prototype;proto.dtype='" + kk + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + jk + "_copy() {return new " + jk + "(this.data,this.offset)};proto.pick=function " + jk + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + jk + "_get(){return " + (Yk ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + jk + "_set(v){return " + (Yk ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + jk + "(a,b,c,d){return new " + jk + "(a,d)}";
        return new Function("TrivialArray", Qk)(yk[kk][0])
      }
      Qk = ["'use strict'"];
      var wk = rk(Rk),
        ck = wk.map((function(kk) {
          return "i" + kk
        })),
        Uk = "this.offset+" + wk.map((function(kk) {
          return "this.stride[" + kk + "]*i" + kk
        })).join("+"),
        Ak = wk.map((function(kk) {
          return "b" + kk
        })).join(","),
        Ck = wk.map((function(kk) {
          return "c" + kk
        })).join(",");
      Qk.push("function " + jk + "(a," + Ak + "," + Ck + ",d){this.data=a", "this.shape=[" + Ak + "]", "this.stride=[" + Ck + "]", "this.offset=d|0}", "var proto=" + jk + ".prototype", "proto.dtype='" + kk + "'", "proto.dimension=" + Rk), Qk.push("Object.defineProperty(proto,'size',{get:function " + jk + "_size(){return " + wk.map((function(kk) {
        return "this.shape[" + kk + "]"
      })).join("*"), "}})"), 1 === Rk ? Qk.push("proto.order=[0]") : (Qk.push("Object.defineProperty(proto,'order',{get:"), Rk < 4 ? (Qk.push("function " + jk + "_order(){"), 2 === Rk ? Qk.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === Rk && Qk.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : Qk.push("ORDER})")), Qk.push("proto.set=function " + jk + "_set(" + ck.join(",") + ",v){"), Yk ? Qk.push("return this.data.set(" + Uk + ",v)}") : Qk.push("return this.data[" + Uk + "]=v}"), Qk.push("proto.get=function " + jk + "_get(" + ck.join(",") + "){"), Yk ? Qk.push("return this.data.get(" + Uk + ")}") : Qk.push("return this.data[" + Uk + "]}"), Qk.push("proto.index=function " + jk + "_index(", ck.join(), "){return " + Uk + "}"), Qk.push("proto.hi=function " + jk + "_hi(" + ck.join(",") + "){return new " + jk + "(this.data," + wk.map((function(kk) {
        return ["(typeof i", kk, "!=='number'||i", kk, "<0)?this.shape[", kk, "]:i", kk, "|0"].join("")
      })).join(",") + "," + wk.map((function(kk) {
        return "this.stride[" + kk + "]"
      })).join(",") + ",this.offset)}");
      var Ek = wk.map((function(kk) {
          return "a" + kk + "=this.shape[" + kk + "]"
        })),
        Gk = wk.map((function(kk) {
          return "c" + kk + "=this.stride[" + kk + "]"
        }));
      Qk.push("proto.lo=function " + jk + "_lo(" + ck.join(",") + "){var b=this.offset,d=0," + Ek.join(",") + "," + Gk.join(","));
      for (var Lk = 0; Lk < Rk; ++Lk) Qk.push("if(typeof i" + Lk + "==='number'&&i" + Lk + ">=0){d=i" + Lk + "|0;b+=c" + Lk + "*d;a" + Lk + "-=d}");
      Qk.push("return new " + jk + "(this.data," + wk.map((function(kk) {
        return "a" + kk
      })).join(",") + "," + wk.map((function(kk) {
        return "c" + kk
      })).join(",") + ",b)}"), Qk.push("proto.step=function " + jk + "_step(" + ck.join(",") + "){var " + wk.map((function(kk) {
        return "a" + kk + "=this.shape[" + kk + "]"
      })).join(",") + "," + wk.map((function(kk) {
        return "b" + kk + "=this.stride[" + kk + "]"
      })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
      for (Lk = 0; Lk < Rk; ++Lk) Qk.push("if(typeof i" + Lk + "==='number'){d=i" + Lk + "|0;if(d<0){c+=b" + Lk + "*(a" + Lk + "-1);a" + Lk + "=ceil(-a" + Lk + "/d)}else{a" + Lk + "=ceil(a" + Lk + "/d)}b" + Lk + "*=d}");
      Qk.push("return new " + jk + "(this.data," + wk.map((function(kk) {
        return "a" + kk
      })).join(",") + "," + wk.map((function(kk) {
        return "b" + kk
      })).join(",") + ",c)}");
      var Dk = new Array(Rk),
        bk = new Array(Rk);
      for (Lk = 0; Lk < Rk; ++Lk) Dk[Lk] = "a[i" + Lk + "]", bk[Lk] = "b[i" + Lk + "]";
      Qk.push("proto.transpose=function " + jk + "_transpose(" + ck + "){" + ck.map((function(kk, Rk) {
        return kk + "=(" + kk + "===undefined?" + Rk + ":" + kk + "|0)"
      })).join(";"), "var a=this.shape,b=this.stride;return new " + jk + "(this.data," + Dk.join(",") + "," + bk.join(",") + ",this.offset)}"), Qk.push("proto.pick=function " + jk + "_pick(" + ck + "){var a=[],b=[],c=this.offset");
      for (Lk = 0; Lk < Rk; ++Lk) Qk.push("if(typeof i" + Lk + "==='number'&&i" + Lk + ">=0){c=(c+this.stride[" + Lk + "]*i" + Lk + ")|0}else{a.push(this.shape[" + Lk + "]);b.push(this.stride[" + Lk + "])}");
      return Qk.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), Qk.push("return function construct_" + jk + "(data,shape,stride,offset){return new " + jk + "(data," + wk.map((function(kk) {
        return "shape[" + kk + "]"
      })).join(",") + "," + wk.map((function(kk) {
        return "stride[" + kk + "]"
      })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", Qk.join("\n"))(yk[kk], Tk)
    }
    var yk = {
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
    kk.exports = function(kk, Rk, jk, rk) {
      if (void 0 === kk) return (0, yk.array[0])([]);
      "number" === typeof kk && (kk = [kk]), void 0 === Rk && (Rk = [kk.length]);
      var wk = Rk.length;
      if (void 0 === jk) {
        jk = new Array(wk);
        for (var Tk = wk - 1, Uk = 1; Tk >= 0; --Tk) jk[Tk] = Uk, Uk *= Rk[Tk]
      }
      if (void 0 === rk) {
        rk = 0;
        for (Tk = 0; Tk < wk; ++Tk) jk[Tk] < 0 && (rk -= (Rk[Tk] - 1) * jk[Tk])
      }
      for (var Ak = function(kk) {
          if (Yk(kk)) return "buffer";
          if (Qk) switch (Object.prototype.toString.call(kk)) {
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
          return Array.isArray(kk) ? "array" : "generic"
        }(kk), Ck = yk[Ak]; Ck.length <= wk + 1;) Ck.push(ck(Ak, Ck.length - 1));
      return (0, Ck[wk + 1])(kk, Rk, jk, rk)
    }
  },
  45564: kk => {
    function Rk(kk, Rk, jk) {
      for (var rk = kk.length, Yk = -1 / 0, Qk = 1 / 0, wk = 0; wk < rk; wk++) {
        var Tk = (jk[0][wk] - kk[wk]) / Rk[wk],
          ck = (jk[1][wk] - kk[wk]) / Rk[wk];
        if (Tk > ck) {
          var yk = Tk;
          Tk = ck, ck = yk
        }
        if (ck < Yk || Tk > Qk) return 1 / 0;
        Tk > Yk && (Yk = Tk), ck < Qk && (Qk = ck)
      }
      return Yk > Qk ? 1 / 0 : Yk
    }
    kk.exports = function(kk, jk, rk, Yk) {
      var Qk = Rk(jk, rk, Yk);
      if (Qk === 1 / 0) kk = null;
      else {
        kk = kk || [];
        for (var wk = 0; wk < jk.length; wk++) kk[wk] = jk[wk] + rk[wk] * Qk
      }
      return kk
    }, kk.exports.distance = Rk
  },
  43129: (kk, Rk, jk) => {
    var rk = jk(43138);

    function Yk(kk) {
      for (var Rk, jk, Yk = 0, Qk = kk.length, wk = 0; wk < kk.length;) {
        for (Rk = kk[wk], jk = 0; wk < Qk && kk[wk] === Rk;) ++wk, ++jk;
        Yk += rk.log2(jk) / 7 | 0, Yk += rk.log2(Rk >>> 0) / 7 | 0, Yk += 2
      }
      return Yk
    }
    Rk.size = Yk, Rk.encode = function(kk, Rk) {
      Rk || (Rk = new Uint8Array(Yk(kk)));
      for (var jk, rk, Qk = 0, wk = Rk.length, Tk = 0; Tk < kk.length;) {
        for (jk = kk[Tk], rk = 0; Tk < kk.length && kk[Tk] === jk;) ++Tk, ++rk;
        for (; Qk < wk && rk >= 128;) Rk[Qk++] = 128 + (127 & rk), rk >>>= 7;
        if (Qk >= wk) throw new Error("RLE buffer overflow");
        for (Rk[Qk++] = rk, jk >>>= 0; Qk < wk && jk >= 128;) Rk[Qk++] = 128 + (127 & jk), jk >>>= 7;
        if (Qk >= wk) throw new Error("RLE buffer overflow");
        Rk[Qk++] = jk
      }
      return Rk
    }, Rk.decode = function(kk, Rk) {
      for (var jk, rk, Yk, Qk, wk = Rk.length, Tk = kk.length, ck = 0, yk = 0; yk < Tk;) {
        for (jk = 0, rk = 0; yk < Tk && kk[yk] >= 128;) jk += (127 & kk[yk++]) << rk, rk += 7;
        if (jk += kk[yk++] << rk, yk >= Tk) throw new Error("RLE buffer underrun");
        if (ck + jk > wk) throw new Error("Chunk buffer overflow");
        for (Yk = 0, rk = 0; yk < Tk && kk[yk] >= 128;) Yk += (127 & kk[yk++]) << rk, rk += 7;
        if (yk >= Tk) throw new Error("RLE buffer underrun");
        for (Yk += kk[yk++] << rk, Qk = 0; Qk < jk; ++Qk) Rk[ck++] = Yk
      }
      return Rk
    }
  },
  43138: (kk, Rk) => {
    function jk(kk) {
      var Rk = 32;
      return (kk &= -kk) && Rk--, 65535 & kk && (Rk -= 16), 16711935 & kk && (Rk -= 8), 252645135 & kk && (Rk -= 4), 858993459 & kk && (Rk -= 2), 1431655765 & kk && (Rk -= 1), Rk
    }
    Rk.INT_BITS = 32, Rk.INT_MAX = 2147483647, Rk.INT_MIN = -1 << 31, Rk.sign = function(kk) {
      return (kk > 0) - (kk < 0)
    }, Rk.abs = function(kk) {
      var Rk = kk >> 31;
      return (kk ^ Rk) - Rk
    }, Rk.min = function(kk, Rk) {
      return Rk ^ (kk ^ Rk) & -(kk < Rk)
    }, Rk.max = function(kk, Rk) {
      return kk ^ (kk ^ Rk) & -(kk < Rk)
    }, Rk.isPow2 = function(kk) {
      return !(kk & kk - 1) && !!kk
    }, Rk.log2 = function(kk) {
      var Rk, jk;
      return Rk = (kk > 65535) << 4, Rk |= jk = ((kk >>>= Rk) > 255) << 3, Rk |= jk = ((kk >>>= jk) > 15) << 2, (Rk |= jk = ((kk >>>= jk) > 3) << 1) | (kk >>>= jk) >> 1
    }, Rk.log10 = function(kk) {
      return kk >= 1e9 ? 9 : kk >= 1e8 ? 8 : kk >= 1e7 ? 7 : kk >= 1e6 ? 6 : kk >= 1e5 ? 5 : kk >= 1e4 ? 4 : kk >= 1e3 ? 3 : kk >= 100 ? 2 : kk >= 10 ? 1 : 0
    }, Rk.popCount = function(kk) {
      return 16843009 * ((kk = (858993459 & (kk -= kk >>> 1 & 1431655765)) + (kk >>> 2 & 858993459)) + (kk >>> 4) & 252645135) >>> 24
    }, Rk.countTrailingZeros = jk, Rk.nextPow2 = function(kk) {
      return kk += 0 === kk, --kk, kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) + 1
    }, Rk.prevPow2 = function(kk) {
      return kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) - (kk >>> 1)
    }, Rk.parity = function(kk) {
      return kk ^= kk >>> 16, kk ^= kk >>> 8, kk ^= kk >>> 4, 27030 >>> (kk &= 15) & 1
    };
    var rk = new Array(256);
    ! function(kk) {
      for (var Rk = 0; Rk < 256; ++Rk) {
        var jk = Rk,
          rk = Rk,
          Yk = 7;
        for (jk >>>= 1; jk; jk >>>= 1) rk <<= 1, rk |= 1 & jk, --Yk;
        kk[Rk] = rk << Yk & 255
      }
    }(rk), Rk.reverse = function(kk) {
      return rk[255 & kk] << 24 | rk[kk >>> 8 & 255] << 16 | rk[kk >>> 16 & 255] << 8 | rk[kk >>> 24 & 255]
    }, Rk.interleave2 = function(kk, Rk) {
      return (kk = 1431655765 & ((kk = 858993459 & ((kk = 252645135 & ((kk = 16711935 & ((kk &= 65535) | kk << 8)) | kk << 4)) | kk << 2)) | kk << 1)) | (Rk = 1431655765 & ((Rk = 858993459 & ((Rk = 252645135 & ((Rk = 16711935 & ((Rk &= 65535) | Rk << 8)) | Rk << 4)) | Rk << 2)) | Rk << 1)) << 1
    }, Rk.deinterleave2 = function(kk, Rk) {
      return (kk = 65535 & ((kk = 16711935 & ((kk = 252645135 & ((kk = 858993459 & ((kk = kk >>> Rk & 1431655765) | kk >>> 1)) | kk >>> 2)) | kk >>> 4)) | kk >>> 16)) << 16 >> 16
    }, Rk.interleave3 = function(kk, Rk, jk) {
      return kk = 1227133513 & ((kk = 3272356035 & ((kk = 251719695 & ((kk = 4278190335 & ((kk &= 1023) | kk << 16)) | kk << 8)) | kk << 4)) | kk << 2), (kk |= (Rk = 1227133513 & ((Rk = 3272356035 & ((Rk = 251719695 & ((Rk = 4278190335 & ((Rk &= 1023) | Rk << 16)) | Rk << 8)) | Rk << 4)) | Rk << 2)) << 1) | (jk = 1227133513 & ((jk = 3272356035 & ((jk = 251719695 & ((jk = 4278190335 & ((jk &= 1023) | jk << 16)) | jk << 8)) | jk << 4)) | jk << 2)) << 2
    }, Rk.deinterleave3 = function(kk, Rk) {
      return (kk = 1023 & ((kk = 4278190335 & ((kk = 251719695 & ((kk = 3272356035 & ((kk = kk >>> Rk & 1227133513) | kk >>> 2)) | kk >>> 4)) | kk >>> 8)) | kk >>> 16)) << 22 >> 22
    }, Rk.nextCombination = function(kk) {
      var Rk = kk | kk - 1;
      return Rk + 1 | (~Rk & -~Rk) - 1 >>> jk(kk) + 1
    }
  },
  44772: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Lk,
      e: () => Ck,
      g: () => Ek,
      i: () => ck,
      j: () => Ak,
      n: () => Uk,
      q: () => yk
    });
    var rk = jk(43312),
      Yk = jk(43378),
      Qk = jk(43326);
    class wk {
      constructor(kk, Rk, jk) {
        this.name = kk, this.from = Rk, this.to = jk
      }
      clone() {
        return new wk(this.name, this.from, this.to)
      }
    }
    var Tk = jk(43367);
    const ck = Object.freeze(new rk.g(0, 0, 0, 0)),
      yk = Object.freeze(rk.q.Zero()),
      Uk = Object.freeze(rk.n.Zero()),
      Ak = Object.freeze(Tk.c.Zero()),
      Ck = Object.freeze(Yk.d.Black()),
      Ek = Object.freeze(new Yk.e(0, 0, 0, 0)),
      Gk = {
        key: 0,
        repeatCount: 0,
        vQ: 2
      };
    class Lk {
      static _PrepareAnimation(kk, Rk, jk, Qk, wk, ck, yk, Uk) {
        let Ak;
        if (!isNaN(parseFloat(wk)) && isFinite(wk) ? Ak = Lk.ANIMATIONTYPE_FLOAT : wk instanceof rk.g ? Ak = Lk.ANIMATIONTYPE_QUATERNION : wk instanceof rk.q ? Ak = Lk.ANIMATIONTYPE_VECTOR3 : wk instanceof rk.n ? Ak = Lk.ANIMATIONTYPE_VECTOR2 : wk instanceof Yk.d ? Ak = Lk.ANIMATIONTYPE_COLOR3 : wk instanceof Yk.e ? Ak = Lk.ANIMATIONTYPE_COLOR4 : wk instanceof Tk.c && (Ak = Lk.ANIMATIONTYPE_SIZE), void 0 == Ak) return null;
        const Ck = new Lk(kk, Rk, jk, Ak, yk),
          Ek = [{
            frame: 0,
            value: wk
          }, {
            frame: Qk,
            value: ck
          }];
        return Ck.setKeys(Ek), void 0 !== Uk && Ck.setEasingFunction(Uk), Ck
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const kk of this._runtimeAnimations)
          if (!kk.isStopped()) return !0;
        return !1
      }
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        this.name = kk, this.targetProperty = Rk, this.framePerSecond = jk, this.dataType = rk, this.vQ = Yk, this.enableBlending = Qk, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = Rk.split("."), this.dataType = rk, this.vQ = void 0 === Yk ? Lk.ANIMATIONLOOPMODE_CYCLE : Yk, this.uniqueId = Lk._UniqueIdGenerator++
      }
      toString(kk) {
        let Rk = "Name: " + this.name + ", property: " + this.targetProperty;
        if (Rk += ", datatype: " + ["Float", "jF", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], Rk += ", nKeys: " + (this._keys ? this._keys.length : "none"), Rk += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), kk) {
          Rk += ", Ranges: {";
          let kk = !0;
          for (const jk in this._ranges) kk || (Rk += ", "), kk = !1, Rk += jk;
          Rk += "}"
        }
        return Rk
      }
      addEvent(kk) {
        this._events.push(kk), this._events.sort(((kk, Rk) => kk.frame - Rk.frame))
      }
      removeEvents(kk) {
        for (let Rk = 0; Rk < this._events.length; Rk++) this._events[Rk].frame === kk && (this._events.splice(Rk, 1), Rk--)
      }
      getEvents() {
        return this._events
      }
      createRange(kk, Rk, jk) {
        this._ranges[kk] || (this._ranges[kk] = new wk(kk, Rk, jk))
      }
      deleteRange(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const jk = this._ranges[kk];
        if (jk) {
          if (Rk) {
            const kk = jk.from,
              Rk = jk.to;
            for (let jk = this._keys.length - 1; jk >= 0; jk--) this._keys[jk].frame >= kk && this._keys[jk].frame <= Rk && this._keys.splice(jk, 1)
          }
          this._ranges[kk] = null
        }
      }
      getRange(kk) {
        return this._ranges[kk]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let kk = 0;
        for (let Rk = 0, jk = this._keys.length; Rk < jk; Rk++) kk < this._keys[Rk].frame && (kk = this._keys[Rk].frame);
        return kk
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(kk) {
        this._easingFunction = kk
      }
      floatInterpolateFunction(kk, Rk, jk) {
        return (0, Qk.l)(kk, Rk, jk)
      }
      floatInterpolateFunctionWithTangents(kk, Rk, jk, rk, Yk) {
        return (0, Qk.g)(kk, Rk, jk, rk, Yk)
      }
      quaternionInterpolateFunction(kk, Rk, jk) {
        return rk.g.Slerp(kk, Rk, jk)
      }
      quaternionInterpolateFunctionWithTangents(kk, Rk, jk, Yk, Qk) {
        return rk.g.Hermite(kk, Rk, jk, Yk, Qk).normalize()
      }
      vector3InterpolateFunction(kk, Rk, jk) {
        return rk.q.Lerp(kk, Rk, jk)
      }
      vector3InterpolateFunctionWithTangents(kk, Rk, jk, Yk, Qk) {
        return rk.q.Hermite(kk, Rk, jk, Yk, Qk)
      }
      vector2InterpolateFunction(kk, Rk, jk) {
        return rk.n.Lerp(kk, Rk, jk)
      }
      vector2InterpolateFunctionWithTangents(kk, Rk, jk, Yk, Qk) {
        return rk.n.Hermite(kk, Rk, jk, Yk, Qk)
      }
      sizeInterpolateFunction(kk, Rk, jk) {
        return Tk.c.Lerp(kk, Rk, jk)
      }
      color3InterpolateFunction(kk, Rk, jk) {
        return Yk.d.Lerp(kk, Rk, jk)
      }
      color3InterpolateFunctionWithTangents(kk, Rk, jk, rk, Qk) {
        return Yk.d.Hermite(kk, Rk, jk, rk, Qk)
      }
      color4InterpolateFunction(kk, Rk, jk) {
        return Yk.e.Lerp(kk, Rk, jk)
      }
      color4InterpolateFunctionWithTangents(kk, Rk, jk, rk, Qk) {
        return Yk.e.Hermite(kk, Rk, jk, rk, Qk)
      }
      _getKeyValue(kk) {
        return "function" === typeof kk ? kk() : kk
      }
      evaluate(kk) {
        return Gk.key = 0, this._interpolate(kk, Gk)
      }
      _interpolate(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (Rk.vQ === Lk.ANIMATIONLOOPMODE_CONSTANT && Rk.repeatCount > 0) return Rk.highLimitValue.clone ? Rk.highLimitValue.clone() : Rk.highLimitValue;
        const rk = this._keys;
        let Yk;
        if (this._coreAnimation) Yk = this._coreAnimation._key;
        else {
          const Qk = rk.length;
          for (Yk = Rk.key; Yk >= 0 && kk < rk[Yk].frame;) --Yk;
          for (; Yk + 1 <= Qk - 1 && kk >= rk[Yk + 1].frame;) ++Yk;
          if (Rk.key = Yk, Yk < 0) return jk ? void 0 : this._getKeyValue(rk[0].value);
          if (Yk + 1 > Qk - 1) return jk ? void 0 : this._getKeyValue(rk[Qk - 1].value);
          this._key = Yk
        }
        const Qk = rk[Yk],
          wk = rk[Yk + 1];
        if (jk && (kk === Qk.frame || kk === wk.frame)) return;
        const Tk = this._getKeyValue(Qk.value),
          Gk = this._getKeyValue(wk.value);
        if (1 === Qk.interpolation) return wk.frame > kk ? Tk : Gk;
        const Dk = void 0 !== Qk.outTangent && void 0 !== wk.inTangent,
          bk = wk.frame - Qk.frame;
        let Bk = (kk - Qk.frame) / bk;
        const Ik = Qk.easingFunction || this.getEasingFunction();
        switch (Ik && (Bk = Ik.ease(Bk)), this.dataType) {
          case Lk.ANIMATIONTYPE_FLOAT: {
            const kk = Dk ? this.floatInterpolateFunctionWithTangents(Tk, Qk.outTangent * bk, Gk, wk.inTangent * bk, Bk) : this.floatInterpolateFunction(Tk, Gk, Bk);
            switch (Rk.vQ) {
              case Lk.ANIMATIONLOOPMODE_CYCLE:
              case Lk.ANIMATIONLOOPMODE_CONSTANT:
              case Lk.ANIMATIONLOOPMODE_YOYO:
                return kk;
              case Lk.ANIMATIONLOOPMODE_RELATIVE:
              case Lk.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (Rk.offsetValue ?? 0) * Rk.repeatCount + kk
            }
            break
          }
          case Lk.ANIMATIONTYPE_QUATERNION: {
            const kk = Dk ? this.quaternionInterpolateFunctionWithTangents(Tk, Qk.outTangent.scale(bk), Gk, wk.inTangent.scale(bk), Bk) : this.quaternionInterpolateFunction(Tk, Gk, Bk);
            switch (Rk.vQ) {
              case Lk.ANIMATIONLOOPMODE_CYCLE:
              case Lk.ANIMATIONLOOPMODE_CONSTANT:
              case Lk.ANIMATIONLOOPMODE_YOYO:
                return kk;
              case Lk.ANIMATIONLOOPMODE_RELATIVE:
              case Lk.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return kk.addInPlace((Rk.offsetValue || ck).scale(Rk.repeatCount))
            }
            return kk
          }
          case Lk.ANIMATIONTYPE_VECTOR3: {
            const kk = Dk ? this.vector3InterpolateFunctionWithTangents(Tk, Qk.outTangent.scale(bk), Gk, wk.inTangent.scale(bk), Bk) : this.vector3InterpolateFunction(Tk, Gk, Bk);
            switch (Rk.vQ) {
              case Lk.ANIMATIONLOOPMODE_CYCLE:
              case Lk.ANIMATIONLOOPMODE_CONSTANT:
              case Lk.ANIMATIONLOOPMODE_YOYO:
                return kk;
              case Lk.ANIMATIONLOOPMODE_RELATIVE:
              case Lk.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return kk.add((Rk.offsetValue || yk).scale(Rk.repeatCount))
            }
            break
          }
          case Lk.ANIMATIONTYPE_VECTOR2: {
            const kk = Dk ? this.vector2InterpolateFunctionWithTangents(Tk, Qk.outTangent.scale(bk), Gk, wk.inTangent.scale(bk), Bk) : this.vector2InterpolateFunction(Tk, Gk, Bk);
            switch (Rk.vQ) {
              case Lk.ANIMATIONLOOPMODE_CYCLE:
              case Lk.ANIMATIONLOOPMODE_CONSTANT:
              case Lk.ANIMATIONLOOPMODE_YOYO:
                return kk;
              case Lk.ANIMATIONLOOPMODE_RELATIVE:
              case Lk.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return kk.add((Rk.offsetValue || Uk).scale(Rk.repeatCount))
            }
            break
          }
          case Lk.ANIMATIONTYPE_SIZE:
            switch (Rk.vQ) {
              case Lk.ANIMATIONLOOPMODE_CYCLE:
              case Lk.ANIMATIONLOOPMODE_CONSTANT:
              case Lk.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(Tk, Gk, Bk);
              case Lk.ANIMATIONLOOPMODE_RELATIVE:
              case Lk.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(Tk, Gk, Bk).add((Rk.offsetValue || Ak).scale(Rk.repeatCount))
            }
            break;
          case Lk.ANIMATIONTYPE_COLOR3: {
            const kk = Dk ? this.color3InterpolateFunctionWithTangents(Tk, Qk.outTangent.scale(bk), Gk, wk.inTangent.scale(bk), Bk) : this.color3InterpolateFunction(Tk, Gk, Bk);
            switch (Rk.vQ) {
              case Lk.ANIMATIONLOOPMODE_CYCLE:
              case Lk.ANIMATIONLOOPMODE_CONSTANT:
              case Lk.ANIMATIONLOOPMODE_YOYO:
                return kk;
              case Lk.ANIMATIONLOOPMODE_RELATIVE:
              case Lk.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return kk.add((Rk.offsetValue || Ck).scale(Rk.repeatCount))
            }
            break
          }
          case Lk.ANIMATIONTYPE_COLOR4: {
            const kk = Dk ? this.color4InterpolateFunctionWithTangents(Tk, Qk.outTangent.scale(bk), Gk, wk.inTangent.scale(bk), Bk) : this.color4InterpolateFunction(Tk, Gk, Bk);
            switch (Rk.vQ) {
              case Lk.ANIMATIONLOOPMODE_CYCLE:
              case Lk.ANIMATIONLOOPMODE_CONSTANT:
              case Lk.ANIMATIONLOOPMODE_YOYO:
                return kk;
              case Lk.ANIMATIONLOOPMODE_RELATIVE:
              case Lk.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return kk.add((Rk.offsetValue || Ek).scale(Rk.repeatCount))
            }
            break
          }
          case Lk.ANIMATIONTYPE_MATRIX:
            switch (Rk.vQ) {
              case Lk.ANIMATIONLOOPMODE_CYCLE:
              case Lk.ANIMATIONLOOPMODE_CONSTANT:
              case Lk.ANIMATIONLOOPMODE_YOYO:
                return Lk.AllowMatricesInterpolation ? this.matrixInterpolateFunction(Tk, Gk, Bk, Rk.workValue) : Tk;
              case Lk.ANIMATIONLOOPMODE_RELATIVE:
              case Lk.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return Tk
            }
        }
        return 0
      }
      matrixInterpolateFunction(kk, Rk, jk, Yk) {
        return Lk.AllowMatrixDecomposeForInterpolation ? Yk ? (rk.e.DecomposeLerpToRef(kk, Rk, jk, Yk), Yk) : rk.e.DecomposeLerp(kk, Rk, jk) : Yk ? (rk.e.LerpToRef(kk, Rk, jk, Yk), Yk) : rk.e.Lerp(kk, Rk, jk)
      }
      clone() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Rk = new Lk(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.vQ);
        if (Rk.enableBlending = this.enableBlending, Rk.blendingSpeed = this.blendingSpeed, this._keys && Rk.setKeys(this._keys, !1, kk), this._ranges) {
          Rk._ranges = {};
          for (const kk in this._ranges) {
            const jk = this._ranges[kk];
            jk && (Rk._ranges[kk] = jk.clone())
          }
        }
        return Rk
      }
      setKeys(kk) {
        let Rk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = kk;
        else if (this._keys = kk.slice(0), Rk)
          for (let jk = 0; jk < this._keys.length; jk++) {
            const kk = this._keys[jk];
            this._keys[jk] = {
              frame: kk.frame,
              value: kk.value.clone ? kk.value.clone() : kk.value,
              inTangent: kk.inTangent && kk.inTangent.clone ? kk.inTangent.clone() : kk.inTangent,
              outTangent: kk.outTangent && kk.outTangent.clone ? kk.outTangent.clone() : kk.outTangent,
              interpolation: kk.interpolation,
              lockedTangent: kk.lockedTangent,
              easingFunction: kk.easingFunction
            }
          }
      }
      createKeyForFrame(kk) {
        Gk.key = 0;
        const Rk = this._interpolate(kk, Gk, !0);
        if (!Rk) return this._keys[Gk.key].frame === kk ? Gk.key : Gk.key + 1;
        const jk = {
          frame: kk,
          value: Rk.clone ? Rk.clone() : Rk
        };
        return this._keys.splice(Gk.key + 1, 0, jk), Gk.key + 1
      }
      serialize() {
        const kk = {};
        kk.name = this.name, kk.property = this.targetProperty, kk.framePerSecond = this.framePerSecond, kk.dataType = this.dataType, kk.loopBehavior = this.vQ, kk.enableBlending = this.enableBlending, kk.blendingSpeed = this.blendingSpeed;
        const Rk = this.dataType;
        kk.keys = [];
        const jk = this.getKeys();
        for (let rk = 0; rk < jk.length; rk++) {
          const Yk = jk[rk],
            Qk = {};
          switch (Qk.frame = Yk.frame, Rk) {
            case Lk.ANIMATIONTYPE_FLOAT:
              Qk.values = [Yk.value], void 0 !== Yk.inTangent && Qk.values.push(Yk.inTangent), void 0 !== Yk.outTangent && (void 0 === Yk.inTangent && Qk.values.push(void 0), Qk.values.push(Yk.outTangent)), void 0 !== Yk.interpolation && (void 0 === Yk.inTangent && Qk.values.push(void 0), void 0 === Yk.outTangent && Qk.values.push(void 0), Qk.values.push(Yk.interpolation));
              break;
            case Lk.ANIMATIONTYPE_QUATERNION:
            case Lk.ANIMATIONTYPE_MATRIX:
            case Lk.ANIMATIONTYPE_VECTOR3:
            case Lk.ANIMATIONTYPE_COLOR3:
            case Lk.ANIMATIONTYPE_COLOR4:
              Qk.values = Yk.value.Ojk(), void 0 != Yk.inTangent && Qk.values.push(Yk.inTangent.Ojk()), void 0 != Yk.outTangent && (void 0 === Yk.inTangent && Qk.values.push(void 0), Qk.values.push(Yk.outTangent.Ojk())), void 0 !== Yk.interpolation && (void 0 === Yk.inTangent && Qk.values.push(void 0), void 0 === Yk.outTangent && Qk.values.push(void 0), Qk.values.push(Yk.interpolation))
          }
          kk.keys.push(Qk)
        }
        kk.AC = [];
        for (const rk in this._ranges) {
          const Rk = this._ranges[rk];
          if (!Rk) continue;
          const jk = {};
          jk.name = rk, jk.from = Rk.from, jk.to = Rk.to, kk.AC.push(jk)
        }
        return kk
      }
      static _UniversalLerp(kk, Rk, jk) {
        const rk = kk.constructor;
        return rk.Lerp ? rk.Lerp(kk, Rk, jk) : rk.Slerp ? rk.Slerp(kk, Rk, jk) : kk.toFixed ? kk * (1 - jk) + jk * Rk : Rk
      }
    }
    Lk._UniqueIdGenerator = 0, Lk.AllowMatricesInterpolation = !1, Lk.AllowMatrixDecomposeForInterpolation = !0, Lk.InheritOriginalValueFromActiveAnimations = !1, Lk.SnippetUrl = "https://snippet.babylonjs.com", Lk.ANIMATIONTYPE_FLOAT = 0, Lk.ANIMATIONTYPE_VECTOR3 = 1, Lk.ANIMATIONTYPE_QUATERNION = 2, Lk.ANIMATIONTYPE_MATRIX = 3, Lk.ANIMATIONTYPE_COLOR3 = 4, Lk.ANIMATIONTYPE_COLOR4 = 7, Lk.ANIMATIONTYPE_VECTOR2 = 5, Lk.ANIMATIONTYPE_SIZE = 6, Lk.ANIMATIONLOOPMODE_RELATIVE = 0, Lk.ANIMATIONLOOPMODE_CYCLE = 1, Lk.ANIMATIONLOOPMODE_CONSTANT = 2, Lk.ANIMATIONLOOPMODE_YOYO = 4, Lk.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5
  },
  45633: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk.c,
      f: () => rk.i
    });
    var rk = jk(43466);
    (0, rk.e)()
  },
  44765: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Vk
    });
    var rk, Yk = jk(43345),
      Qk = jk(43352),
      wk = jk(43169),
      Tk = jk(43312),
      ck = jk(43326),
      yk = jk(43554),
      Uk = jk(43696),
      Ak = jk(43512),
      Ck = jk(43237),
      Ek = jk(43317);
    class Gk {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(kk) {
        this._zoomStopsAnimation = kk
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(kk) {
        this._idleRotationSpeed = kk
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(kk) {
        this._idleRotationWaitTime = kk
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(kk) {
        this._idleRotationSpinupTime = kk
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
      attach(kk) {
        this._attachedCamera = kk;
        const Rk = this._attachedCamera.e_();
        this._onPrePointerObservableObserver = Rk.onPrePointerObservable.add((kk => {
          kk.type !== Ak.b.POINTERDOWN ? kk.type === Ak.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = kk.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const kk = Ck.c.Now;
          let Rk = 0;
          null != this._lastFrameTime && (Rk = kk - this._lastFrameTime), this._lastFrameTime = kk, this._applyUserInteraction();
          const jk = kk - this._lastInteractionTime - this._idleRotationWaitTime,
            rk = Math.max(Math.min(jk / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * rk, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Rk / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const kk = this._attachedCamera.e_();
        this._onPrePointerObservableObserver && kk.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(kk) {
        this._lastInteractionTime = kk ?? Ck.c.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < Ek.e
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let kk = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (kk = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? kk : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = Ck.c.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }! function(kk) {
      kk[kk.CW = 0] = "CW", kk[kk.CCW = 1] = "CCW"
    }(rk || (rk = {}));
    class Lk {
      constructor() {
        this._easingMode = Lk.EASINGMODE_EASEIN
      }
      setEasingMode(kk) {
        const Rk = Math.min(Math.max(kk, 0), 2);
        this._easingMode = Rk
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(kk) {
        throw new Error("You must implement this method")
      }
      ease(kk) {
        switch (this._easingMode) {
          case Lk.EASINGMODE_EASEIN:
            return this.easeInCore(kk);
          case Lk.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - kk)
        }
        return kk >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - kk))) + .5 : .5 * this.easeInCore(2 * kk)
      }
    }
    Lk.EASINGMODE_EASEIN = 0, Lk.EASINGMODE_EASEOUT = 1, Lk.EASINGMODE_EASEINOUT = 2;
    var Dk = jk(44772);
    class bk {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(kk) {
        if (this._autoTransitionRange === kk) return;
        this._autoTransitionRange = kk;
        const Rk = this._attachedCamera;
        Rk && (kk ? this._onMeshTargetChangedObserver = Rk.onMeshTargetChangedObservable.add((kk => {
          if (kk && (kk.computeWorldMatrix(!0), kk.B3)) {
            const Rk = kk.B3().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * Rk, this.upperRadiusTransitionRange = .05 * Rk
          }
        })) : this._onMeshTargetChangedObserver && Rk.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(kk) {
        this._attachedCamera = kk, this._onAfterCheckInputsObserver = kk.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(kk) {
        return !!this._attachedCamera && (this._attachedCamera.radius === kk && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(kk) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (bk.EasingFunction.setEasingMode(bk.EasingMode), this._radiusBounceTransition = Dk.c.CreateAnimation("radius", Dk.c.ANIMATIONTYPE_FLOAT, 60, bk.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const Rk = Dk.c.TransitionTo("radius", this._attachedCamera.radius + kk, this._attachedCamera, this._attachedCamera.e_(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        Rk && this._animatables.push(Rk)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    bk.EasingFunction = new class extends Lk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = kk
      }
      easeInCore(kk) {
        const Rk = Math.max(0, this.amplitude);
        return Math.pow(kk, 3) - kk * Rk * Math.sin(3.141592653589793 * kk)
      }
    }(.3), bk.EasingMode = Lk.EASINGMODE_EASEOUT;
    class Bk {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new wk.e, this._mode = Bk.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(kk) {
        this._mode = kk
      }
      get mode() {
        return this._mode
      }
      set radiusScale(kk) {
        this._radiusScale = kk
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(kk) {
        this._positionScale = kk
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(kk) {
        this._defaultElevation = kk
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(kk) {
        this._elevationReturnTime = kk
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(kk) {
        this._elevationReturnWaitTime = kk
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(kk) {
        this._zoomStopsAnimation = kk
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(kk) {
        this._framingTime = kk
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(kk) {
        this._attachedCamera = kk;
        const Rk = this._attachedCamera.e_();
        Bk.EasingFunction.setEasingMode(Bk.EasingMode), this._onPrePointerObservableObserver = Rk.onPrePointerObservable.add((kk => {
          kk.type !== Ak.b.POINTERDOWN ? kk.type === Ak.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = kk.onMeshTargetChangedObservable.add((kk => {
          kk && kk.B3 && this.zoomOnMesh(kk, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = kk.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const kk = this._attachedCamera.e_();
        this._onPrePointerObservableObserver && kk.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        kk.computeWorldMatrix(!0);
        const rk = kk.B3().boundingBox;
        this.zoomOnBoundingInfo(rk.minimumWorld, rk.maximumWorld, Rk, jk)
      }
      zoomOnMeshHierarchy(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        kk.computeWorldMatrix(!0);
        const rk = kk.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(rk.min, rk.max, Rk, jk)
      }
      zoomOnMeshesHierarchy(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const rk = new Tk.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          Yk = new Tk.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let Qk = 0; Qk < kk.length; Qk++) {
          const Rk = kk[Qk].getHierarchyBoundingVectors(!0);
          Tk.q.CheckExtends(Rk.min, rk, Yk), Tk.q.CheckExtends(Rk.max, rk, Yk)
        }
        this.zoomOnBoundingInfo(rk, Yk, Rk, jk)
      }
      zoomOnBoundingInfo(kk, Rk) {
        let jk, rk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const Qk = kk.y,
          wk = Qk + (Rk.y - Qk) * this._positionScale,
          ck = Rk.subtract(kk).scale(.5);
        if (!isFinite(wk)) return !1;
        if (rk) jk = new Tk.q(0, wk, 0);
        else {
          const Rk = kk.add(ck);
          jk = new Tk.q(Rk.x, wk, Rk.z)
        }
        this._vectorTransition || (this._vectorTransition = Dk.c.CreateAnimation("target", Dk.c.ANIMATIONTYPE_VECTOR3, 60, Bk.EasingFunction)), this._betaIsAnimating = !0;
        let yk = Dk.c.TransitionTo("target", jk, this._attachedCamera, this._attachedCamera.e_(), 60, this._vectorTransition, this._framingTime);
        yk && this._animatables.push(yk);
        let Uk = 0;
        if (this._mode === Bk.FitFrustumSidesMode) {
          const jk = this._calculateLowerRadiusFromModelBoundingSphere(kk, Rk);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = ck.length() + this._attachedCamera.minZ), Uk = jk
        } else this._mode === Bk.IgnoreBoundsSizeMode && (Uk = this._calculateLowerRadiusFromModelBoundingSphere(kk, Rk), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const jk = Rk.subtract(kk).length();
          this._attachedCamera.panningSensibility = 5e3 / jk, this._attachedCamera.wheelPrecision = 100 / Uk
        }
        return this._radiusTransition || (this._radiusTransition = Dk.c.CreateAnimation("radius", Dk.c.ANIMATIONTYPE_FLOAT, 60, Bk.EasingFunction)), yk = Dk.c.TransitionTo("radius", Uk, this._attachedCamera, this._attachedCamera.e_(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), Yk && Yk(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), yk && this._animatables.push(yk), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(kk, Rk) {
        const jk = this._attachedCamera;
        if (!jk) return 0;
        let rk = jk._calculateLowerRadiusFromModelBoundingSphere(kk, Rk, this._radiusScale);
        return jk.lowerRadiusLimit && this._mode === Bk.IgnoreBoundsSizeMode && (rk = rk < jk.lowerRadiusLimit ? jk.lowerRadiusLimit : rk), jk.upperRadiusLimit && (rk = rk > jk.upperRadiusLimit ? jk.upperRadiusLimit : rk), rk
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const kk = Ck.c.Now - this._lastInteractionTime,
          Rk = .5 * Math.PI - this._defaultElevation,
          jk = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > jk && kk >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = Dk.c.CreateAnimation("beta", Dk.c.ANIMATIONTYPE_FLOAT, 60, Bk.EasingFunction));
          const kk = Dk.c.TransitionTo("beta", Rk, this._attachedCamera, this._attachedCamera.e_(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          kk && this._animatables.push(kk)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = Ck.c.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    Bk.EasingFunction = new class extends Lk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = kk
      }
      easeInCore(kk) {
        return this.exponent <= 0 ? kk : (Math.exp(this.exponent * kk) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, Bk.EasingMode = Lk.EASINGMODE_EASEINOUT, Bk.IgnoreBoundsSizeMode = 0, Bk.FitFrustumSidesMode = 1;
    var Ik = jk(43552),
      dk = jk(43549),
      lk = jk(43578),
      Sk = jk(43420);
    let qk = (() => {
        var kk;
        let Rk, jk = [],
          rk = [];
        return kk = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, Yk.j)(this, jk, [0, 1, 2]), this._pointerInput = (0, Yk.j)(this, rk)
          }
          attachControl(kk) {
            kk = Sk.f.BackCompatCameraNoPreventDefault(arguments);
            const Rk = this.camera.YB(),
              jk = Rk.getInputElement();
            let rk = 0,
              Yk = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = Qk => {
              const wk = Qk.event,
                Tk = "touch" === wk.pointerType;
              if (Qk.type !== Ak.b.POINTERMOVE && -1 === this.buttons.indexOf(wk.button)) return;
              const ck = wk.target;
              if (this._altKey = wk.altKey, this._ctrlKey = wk.ctrlKey, this._metaKey = wk.metaKey, this._shiftKey = wk.shiftKey, this._buttonsPressed = wk.buttons, Rk.isPointerLock) {
                const kk = wk.movementX,
                  Rk = wk.movementY;
                this.onTouch(null, kk, Rk), this._pointA = null, this._pointB = null
              } else {
                if (Qk.type !== Ak.b.POINTERDOWN && Qk.type !== Ak.b.POINTERDOUBLETAP && Tk && this._pointA?.pointerId !== wk.pointerId && this._pointB?.pointerId !== wk.pointerId) return;
                if (Qk.type !== Ak.b.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !Tk)
                  if (Qk.type === Ak.b.POINTERDOUBLETAP) this.onDoubleTap(wk.pointerType, wk);
                  else if (Qk.type !== Ak.b.POINTERUP || this._currentMousePointerIdDown !== wk.pointerId && !Tk) {
                  if (Qk.type === Ak.b.POINTERMOVE)
                    if (kk || wk.preventDefault(), this._pointA && null === this._pointB) {
                      const kk = wk.clientX - this._pointA.x,
                        Rk = wk.clientY - this._pointA.y;
                      this._pointA.x = wk.clientX, this._pointA.y = wk.clientY, this.onTouch(this._pointA, kk, Rk)
                    } else if (this._pointA && this._pointB) {
                    const kk = this._pointA.pointerId === wk.pointerId ? this._pointA : this._pointB;
                    kk.x = wk.clientX, kk.y = wk.clientY;
                    const Rk = this._pointA.x - this._pointB.x,
                      jk = this._pointA.y - this._pointB.y,
                      Tk = Rk * Rk + jk * jk,
                      ck = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: wk.pointerId,
                        type: Qk.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, rk, Tk, Yk, ck), Yk = ck, rk = Tk
                  }
                } else {
                  try {
                    ck?.releasePointerCapture(wk.pointerId)
                  } catch (yk) {}
                  Tk || (this._pointB = null), Rk._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == wk.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == wk.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== rk || Yk) && (this.onMultiTouch(this._pointA, this._pointB, rk, 0, Yk, null), rk = 0, Yk = null), this._currentMousePointerIdDown = -1, this.onButtonUp(wk), kk || wk.preventDefault()
                } else {
                  try {
                    ck?.setPointerCapture(wk.pointerId)
                  } catch (yk) {}
                  if (null === this._pointA) this._pointA = {
                    x: wk.clientX,
                    y: wk.clientY,
                    pointerId: wk.pointerId,
                    type: wk.pointerType,
                    button: wk.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: wk.clientX,
                      y: wk.clientY,
                      pointerId: wk.pointerId,
                      type: wk.pointerType,
                      button: wk.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || Tk || (this._currentMousePointerIdDown = wk.pointerId), this.onButtonDown(wk), kk || (wk.preventDefault(), jk && jk.focus())
                }
              }
            }, this._observer = this.camera.e_()._inputManager._addCameraPointerObserver(this._pointerInput, Ak.b.POINTERDOWN | Ak.b.POINTERUP | Ak.b.POINTERMOVE | Ak.b.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, rk = 0, Yk = null, this.onLostFocus()
            }, this._contextMenuBind = kk => this.onContextMenu(kk), jk && jk.addEventListener("contextmenu", this._contextMenuBind, !1);
            const Qk = this.camera.e_().YB().getHostWindow();
            Qk && Sk.f.RegisterTopRootEvents(Qk, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const kk = this.camera.e_().YB().getHostWindow();
              kk && Sk.f.UnregisterTopRootEvents(kk, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.e_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const kk = this.camera.e_().YB().getInputElement();
                kk && kk.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(kk, Rk) {}
          onTouch(kk, Rk, jk) {}
          onMultiTouch(kk, Rk, jk, rk, Yk, Qk) {}
          onContextMenu(kk) {
            kk.preventDefault()
          }
          onButtonDown(kk) {}
          onButtonUp(kk) {}
          onLostFocus() {}
        }, (() => {
          const wk = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Rk = [(0, Qk.L)()], (0, Yk.i)(null, null, Rk, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: kk => "buttons" in kk,
              get: kk => kk.buttons,
              set: (kk, Rk) => {
                kk.buttons = Rk
              }
            },
            metadata: wk
          }, jk, rk), wk && Object.defineProperty(kk, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: wk
          })
        })(), kk
      })(),
      nk = (() => {
        var kk;
        let Rk, jk, rk, wk = qk,
          Tk = [],
          ck = [],
          yk = [],
          Uk = [],
          Ak = [],
          Ck = [];
        return kk = class extends wk {
          constructor() {
            super(...arguments), this.pinchZoom = (0, Yk.j)(this, Tk, !0), this.multiTouchPanning = ((0, Yk.j)(this, ck), (0, Yk.j)(this, yk, !0)), this.multiTouchPanAndZoom = ((0, Yk.j)(this, Uk), (0, Yk.j)(this, Ak, !0)), this._isPinching = ((0, Yk.j)(this, Ck), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(kk, Rk) {}
          _computeMultiTouchPanning(kk, Rk) {}
          onMultiTouch(kk, Rk, jk, rk, Yk, Qk) {
            0 === jk && null === Yk || 0 === rk && null === Qk || (this.multiTouchPanAndZoom ? (this._computePinchZoom(jk, rk), this._computeMultiTouchPanning(Yk, Qk)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(jk, rk), this._isPinching = !0) : this._computeMultiTouchPanning(Yk, Qk)) : this.multiTouchPanning ? this._computeMultiTouchPanning(Yk, Qk) : this.pinchZoom && this._computePinchZoom(jk, rk))
          }
          onButtonUp(kk) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const Ek = "function" === typeof Symbol && Symbol.metadata ? Object.create(wk[Symbol.metadata] ?? null) : void 0;
          Rk = [(0, Qk.L)()], jk = [(0, Qk.L)()], rk = [(0, Qk.L)()], (0, Yk.i)(null, null, Rk, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: kk => "pinchZoom" in kk,
              get: kk => kk.pinchZoom,
              set: (kk, Rk) => {
                kk.pinchZoom = Rk
              }
            },
            metadata: Ek
          }, Tk, ck), (0, Yk.i)(null, null, jk, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: kk => "multiTouchPanning" in kk,
              get: kk => kk.multiTouchPanning,
              set: (kk, Rk) => {
                kk.multiTouchPanning = Rk
              }
            },
            metadata: Ek
          }, yk, Uk), (0, Yk.i)(null, null, rk, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: kk => "multiTouchPanAndZoom" in kk,
              get: kk => kk.multiTouchPanAndZoom,
              set: (kk, Rk) => {
                kk.multiTouchPanAndZoom = Rk
              }
            },
            metadata: Ek
          }, Ak, Ck), Ek && Object.defineProperty(kk, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ek
          })
        })(), kk
      })(),
      Kk = (() => {
        var kk;
        let Rk, jk, rk, wk, Tk, ck, yk, Uk = nk,
          Ak = [],
          Ck = [],
          Ek = [],
          Gk = [],
          Lk = [],
          Dk = [],
          bk = [],
          Bk = [],
          Ik = [],
          dk = [],
          lk = [],
          Sk = [],
          qk = [],
          Kk = [];
        return kk = class extends Uk {
          constructor() {
            super(...arguments), this.buttons = (0, Yk.j)(this, Ak, [0, 1, 2]), this.angularSensibilityX = ((0, Yk.j)(this, Ck), (0, Yk.j)(this, Ek, 1e3)), this.angularSensibilityY = ((0, Yk.j)(this, Gk), (0, Yk.j)(this, Lk, 1e3)), this.pinchPrecision = ((0, Yk.j)(this, Dk), (0, Yk.j)(this, bk, 12)), this.pinchDeltaPercentage = ((0, Yk.j)(this, Bk), (0, Yk.j)(this, Ik, 0)), this.useNaturalPinchZoom = ((0, Yk.j)(this, dk), (0, Yk.j)(this, lk, !1)), this.panningSensibility = ((0, Yk.j)(this, Sk), (0, Yk.j)(this, qk, 1e3)), this.pinchInwards = ((0, Yk.j)(this, Kk), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(kk, Rk) {
            if (kk && Rk) {
              const jk = Rk.x - kk.x,
                rk = Rk.y - kk.y,
                Yk = this.camera.movement.input.getEntry("pointer", "pan"),
                Qk = Yk?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== Qk && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -jk * Qk, this.camera.movement.panAccumulatedPixels.y += rk * Qk)
            }
          }
          _computePinchZoom(Rk, jk) {
            const rk = this.camera.radius || kk.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = rk * Math.sqrt(Rk) / Math.sqrt(jk);
            else if (this.pinchDeltaPercentage) {
              const kk = .001 * (jk - Rk) * rk * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += kk
            } else {
              const kk = (jk - Rk) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += kk
            }
          }
          onTouch(kk, Rk, jk) {
            const rk = this._activeEntry ?? (this.camera.YB().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (rk)
              if ("pan" === rk.interaction) {
                const kk = rk.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== kk && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Rk * kk, this.camera.movement.panAccumulatedPixels.y += jk * kk)
              } else if ("rotate" === rk.interaction) {
              const kk = rk.Tm ?? rk.sensitivity ?? 1 / this.angularSensibilityX,
                Yk = rk.qm ?? rk.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -Rk * kk, this.camera.movement.rotationAccumulatedPixels.y += -jk * Yk
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(kk, Rk, jk, rk, Yk, Qk) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(rk) - Math.sqrt(jk)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(kk, Rk, jk, rk, Yk, Qk)
          }
          onButtonDown(kk) {
            this._pointerConditions.button = kk.button, this._pointerModifiers.ctrl = kk.ctrlKey, this._pointerModifiers.alt = kk.altKey, this._pointerModifiers.shift = kk.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(kk)
          }
          onButtonUp(kk) {
            this._activeEntry = null, super.onButtonUp(kk)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const nk = "function" === typeof Symbol && Symbol.metadata ? Object.create(Uk[Symbol.metadata] ?? null) : void 0;
          Rk = [(0, Qk.L)()], jk = [(0, Qk.L)()], rk = [(0, Qk.L)()], wk = [(0, Qk.L)()], Tk = [(0, Qk.L)()], ck = [(0, Qk.L)()], yk = [(0, Qk.L)()], (0, Yk.i)(null, null, Rk, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: kk => "buttons" in kk,
              get: kk => kk.buttons,
              set: (kk, Rk) => {
                kk.buttons = Rk
              }
            },
            metadata: nk
          }, Ak, Ck), (0, Yk.i)(null, null, jk, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: kk => "angularSensibilityX" in kk,
              get: kk => kk.angularSensibilityX,
              set: (kk, Rk) => {
                kk.angularSensibilityX = Rk
              }
            },
            metadata: nk
          }, Ek, Gk), (0, Yk.i)(null, null, rk, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: kk => "angularSensibilityY" in kk,
              get: kk => kk.angularSensibilityY,
              set: (kk, Rk) => {
                kk.angularSensibilityY = Rk
              }
            },
            metadata: nk
          }, Lk, Dk), (0, Yk.i)(null, null, wk, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: kk => "pinchPrecision" in kk,
              get: kk => kk.pinchPrecision,
              set: (kk, Rk) => {
                kk.pinchPrecision = Rk
              }
            },
            metadata: nk
          }, bk, Bk), (0, Yk.i)(null, null, Tk, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: kk => "pinchDeltaPercentage" in kk,
              get: kk => kk.pinchDeltaPercentage,
              set: (kk, Rk) => {
                kk.pinchDeltaPercentage = Rk
              }
            },
            metadata: nk
          }, Ik, dk), (0, Yk.i)(null, null, ck, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: kk => "useNaturalPinchZoom" in kk,
              get: kk => kk.useNaturalPinchZoom,
              set: (kk, Rk) => {
                kk.useNaturalPinchZoom = Rk
              }
            },
            metadata: nk
          }, lk, Sk), (0, Yk.i)(null, null, yk, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: kk => "panningSensibility" in kk,
              get: kk => kk.panningSensibility,
              set: (kk, Rk) => {
                kk.panningSensibility = Rk
              }
            },
            metadata: nk
          }, qk, Kk), nk && Object.defineProperty(kk, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nk
          })
        })(), kk.MinimumRadiusForPinch = .001, kk
      })();
    lk.d.ArcRotateCameraPointersInput = Kk;
    var ak = jk(43519);
    let pk = (() => {
      var kk;
      let Rk, jk, rk, wk, ck, yk, Uk, Ak, Ck, Ek, Gk, Lk = [],
        Dk = [],
        bk = [],
        Bk = [],
        Ik = [],
        dk = [],
        lk = [],
        qk = [],
        nk = [],
        Kk = [],
        pk = [],
        zk = [],
        Fk = [],
        Hk = [],
        Zk = [],
        tk = [],
        Xk = [],
        xk = [],
        Jk = [],
        Nk = [],
        vk = [];
      return kk = class {
        constructor() {
          this.camera = (0, Yk.j)(this, Lk), this.keysUp = (0, Yk.j)(this, Dk, [38]), this.keysDown = ((0, Yk.j)(this, bk), (0, Yk.j)(this, Bk, [40])), this.keysLeft = ((0, Yk.j)(this, Ik), (0, Yk.j)(this, dk, [37])), this.keysRight = ((0, Yk.j)(this, lk), (0, Yk.j)(this, qk, [39])), this.keysReset = ((0, Yk.j)(this, nk), (0, Yk.j)(this, Kk, [220])), this.keysZoomIn = ((0, Yk.j)(this, pk), (0, Yk.j)(this, zk, [187, 107])), this.keysZoomOut = ((0, Yk.j)(this, Fk), (0, Yk.j)(this, Hk, [189, 109])), this.panningSensibility = ((0, Yk.j)(this, Zk), (0, Yk.j)(this, tk, 50)), this.zoomingSensibility = ((0, Yk.j)(this, Xk), (0, Yk.j)(this, xk, 25)), this.angularSpeed = ((0, Yk.j)(this, Jk), (0, Yk.j)(this, Nk, .01)), this._useAltToZoom = ((0, Yk.j)(this, vk), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new Tk.n, this._panDirection = new Tk.n
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(kk) {
          this._useAltToZoom = kk, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const kk = this.camera.movement.input,
            Rk = kk.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && Rk ? kk.inputMap.splice(kk.inputMap.indexOf(Rk), 1) : this._useAltToZoom && !Rk && kk.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(kk) {
          kk = Sk.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.e_(), this._engine = this._scene.YB(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Rk => {
            const jk = Rk.event;
            if (!jk.metaKey)
              if (Rk.type === ak.e.KEYDOWN) {
                if (this._ctrlPressed = jk.ctrlKey, this._altPressed = jk.altKey, -1 !== this.keysUp.indexOf(jk.keyCode) || -1 !== this.keysDown.indexOf(jk.keyCode) || -1 !== this.keysLeft.indexOf(jk.keyCode) || -1 !== this.keysRight.indexOf(jk.keyCode) || -1 !== this.keysReset.indexOf(jk.keyCode) || -1 !== this.keysZoomIn.indexOf(jk.keyCode) || -1 !== this.keysZoomOut.indexOf(jk.keyCode)) {
                  -1 === this._keys.indexOf(jk.keyCode) && this._keys.push(jk.keyCode), jk.preventDefault && (kk || jk.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(jk.keyCode) || -1 !== this.keysDown.indexOf(jk.keyCode) || -1 !== this.keysLeft.indexOf(jk.keyCode) || -1 !== this.keysRight.indexOf(jk.keyCode) || -1 !== this.keysReset.indexOf(jk.keyCode) || -1 !== this.keysZoomIn.indexOf(jk.keyCode) || -1 !== this.keysZoomOut.indexOf(jk.keyCode)) {
              const Rk = this._keys.indexOf(jk.keyCode);
              Rk >= 0 && this._keys.splice(Rk, 1), jk.preventDefault && (kk || jk.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const kk = this.camera,
              Rk = kk.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const jk = this._rotateDirection.set(0, 0),
              rk = this._panDirection.set(0, 0);
            let Yk = 0,
              Qk = 0;
            for (let wk = 0; wk < this._keys.length; wk++) {
              const Tk = this._keys[wk];
              if (this._keyboardConditions.key = Tk, -1 === this.keysReset.indexOf(Tk)) {
                const kk = Rk.resolveInteraction("keyboard", this._keyboardConditions);
                if (kk)
                  if ("pan" === kk.interaction) Qk = Math.max(Qk, kk.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(Tk) ? rk.x -= 1 : -1 !== this.keysRight.indexOf(Tk) ? rk.x += 1 : -1 !== this.keysUp.indexOf(Tk) ? rk.y += 1 : -1 !== this.keysDown.indexOf(Tk) && (rk.y -= 1);
                  else if ("zoom" === kk.interaction) {
                  const jk = kk.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(Tk) || -1 !== this.keysZoomIn.indexOf(Tk) ? Rk.handlers.zoom(jk) : -1 === this.keysDown.indexOf(Tk) && -1 === this.keysZoomOut.indexOf(Tk) || Rk.handlers.zoom(-jk)
                } else "rotate" === kk.interaction && (Yk = Math.max(Yk, kk.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(Tk) ? jk.x -= 1 : -1 !== this.keysRight.indexOf(Tk) ? jk.x += 1 : -1 !== this.keysUp.indexOf(Tk) ? jk.y -= 1 : -1 !== this.keysDown.indexOf(Tk) && (jk.y += 1))
              } - 1 !== this.keysReset.indexOf(Tk) && kk.useInputToRestoreState && kk.restoreState()
            }
            0 === jk.x && 0 === jk.y || (jk.normalize().scaleInPlace(Yk), Rk.handlers.rotate(jk.x, jk.y)), 0 === rk.x && 0 === rk.y || (rk.normalize().scaleInPlace(Qk), Rk.handlers.pan(rk.x, rk.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const Tk = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Rk = [(0, Qk.L)()], jk = [(0, Qk.L)()], rk = [(0, Qk.L)()], wk = [(0, Qk.L)()], ck = [(0, Qk.L)()], yk = [(0, Qk.L)()], Uk = [(0, Qk.L)()], Ak = [(0, Qk.L)()], Ck = [(0, Qk.L)()], Ek = [(0, Qk.L)()], Gk = [(0, Qk.L)()], (0, Yk.i)(kk, null, Gk, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: kk => "useAltToZoom" in kk,
            get: kk => kk.useAltToZoom
          },
          metadata: Tk
        }, null, Lk), (0, Yk.i)(null, null, Rk, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysUp" in kk,
            get: kk => kk.keysUp,
            set: (kk, Rk) => {
              kk.keysUp = Rk
            }
          },
          metadata: Tk
        }, Dk, bk), (0, Yk.i)(null, null, jk, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysDown" in kk,
            get: kk => kk.keysDown,
            set: (kk, Rk) => {
              kk.keysDown = Rk
            }
          },
          metadata: Tk
        }, Bk, Ik), (0, Yk.i)(null, null, rk, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysLeft" in kk,
            get: kk => kk.keysLeft,
            set: (kk, Rk) => {
              kk.keysLeft = Rk
            }
          },
          metadata: Tk
        }, dk, lk), (0, Yk.i)(null, null, wk, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysRight" in kk,
            get: kk => kk.keysRight,
            set: (kk, Rk) => {
              kk.keysRight = Rk
            }
          },
          metadata: Tk
        }, qk, nk), (0, Yk.i)(null, null, ck, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysReset" in kk,
            get: kk => kk.keysReset,
            set: (kk, Rk) => {
              kk.keysReset = Rk
            }
          },
          metadata: Tk
        }, Kk, pk), (0, Yk.i)(null, null, yk, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysZoomIn" in kk,
            get: kk => kk.keysZoomIn,
            set: (kk, Rk) => {
              kk.keysZoomIn = Rk
            }
          },
          metadata: Tk
        }, zk, Fk), (0, Yk.i)(null, null, Uk, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: kk => "keysZoomOut" in kk,
            get: kk => kk.keysZoomOut,
            set: (kk, Rk) => {
              kk.keysZoomOut = Rk
            }
          },
          metadata: Tk
        }, Hk, Zk), (0, Yk.i)(null, null, Ak, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: kk => "panningSensibility" in kk,
            get: kk => kk.panningSensibility,
            set: (kk, Rk) => {
              kk.panningSensibility = Rk
            }
          },
          metadata: Tk
        }, tk, Xk), (0, Yk.i)(null, null, Ck, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: kk => "zoomingSensibility" in kk,
            get: kk => kk.zoomingSensibility,
            set: (kk, Rk) => {
              kk.zoomingSensibility = Rk
            }
          },
          metadata: Tk
        }, xk, Jk), (0, Yk.i)(null, null, Ek, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: kk => "angularSpeed" in kk,
            get: kk => kk.angularSpeed,
            set: (kk, Rk) => {
              kk.angularSpeed = Rk
            }
          },
          metadata: Tk
        }, Nk, vk), Tk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Tk
        })
      })(), kk
    })();
    lk.d.ArcRotateCameraKeyboardMoveInput = pk;
    var zk = jk(43539),
      Fk = jk(43524);
    let Hk = (() => {
      var kk;
      let Rk, jk, rk, wk = [],
        yk = [],
        Uk = [],
        Ck = [],
        Gk = [],
        Lk = [];
      return kk = class {
        constructor() {
          this.wheelPrecision = (0, Yk.j)(this, wk, 3), this.zoomToMouseLocation = ((0, Yk.j)(this, yk), (0, Yk.j)(this, Uk, !1)), this.wheelDeltaPercentage = ((0, Yk.j)(this, Ck), (0, Yk.j)(this, Gk, 0)), this.customComputeDeltaFromMouseWheel = ((0, Yk.j)(this, Lk), null), this._viewOffset = new Tk.q(0, 0, 0), this._globalOffset = new Tk.q(0, 0, 0), this._inertialPanning = Tk.q.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(kk, Rk) {
          let jk;
          const rk = .01 * kk * this.wheelDeltaPercentage * Rk;
          return jk = kk > 0 ? rk / (1 + this.wheelDeltaPercentage) : rk * (1 + this.wheelDeltaPercentage), jk
        }
        attachControl(kk) {
          kk = Sk.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = Rk => {
            if (Rk.type !== Ak.b.POINTERWHEEL) return;
            const jk = Rk.event;
            let rk;
            const Yk = jk.deltaMode === Fk.d.DOM_DELTA_LINE ? 40 : 1,
              Qk = -jk.deltaY * Yk;
            if (this.customComputeDeltaFromMouseWheel) rk = this.customComputeDeltaFromMouseWheel(Qk, this, jk);
            else if (this.wheelDeltaPercentage) {
              if (rk = this._computeDeltaFromMouseWheelLegacyEvent(Qk, this.camera.radius), rk > 0) {
                const kk = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let Rk = this.camera.radius,
                  jk = kk + rk;
                for (let rk = 0; rk < 20 && !(Rk <= jk) && !(Math.abs(jk * this.camera.inertia) < .001); rk++) Rk -= jk, jk *= this.camera.inertia;
                Rk = (0, ck.d)(Rk, 0, Number.MAX_VALUE), rk = this._computeDeltaFromMouseWheelLegacyEvent(Qk, Rk)
              }
            } else {
              const kk = this.camera.movement.input.getEntry("wheel", "zoom");
              rk = Qk * (kk?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            rk && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(rk)) : this.camera.movement.zoomAccumulatedPixels += rk), jk.preventDefault && (kk || jk.preventDefault())
          }, this._observer = this.camera.e_()._inputManager._addCameraPointerObserver(this._wheel, Ak.b.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.B_(0)
        }
        detachControl() {
          this._observer && (this.camera.e_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const kk = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(kk.inertialAlphaOffset) + Math.abs(kk.inertialBetaOffset) + Math.abs(kk.inertialRadiusOffset)) {
            this._updateHitPlane(), kk.target.addInPlace(this._inertialPanning), kk.radius -= this._zoomToMouseRadiusOffset;
            const Rk = kk.movement.getFrameIndependentDecay(kk.inertia);
            this._inertialPanning.scaleInPlace(Rk), this._zoomToMouseRadiusOffset *= Rk, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < Ek.e && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const kk = this.camera,
            Rk = kk.target.subtract(kk.position);
          this._hitPlane = zk.c.FromPositionAndNormal(kk.target, Rk)
        }
        _getPosition() {
          const kk = this.camera,
            Rk = kk.e_(),
            jk = Rk.createPickingRay(Rk.pointerX, Rk.pointerY, Tk.e.Identity(), kk, !1);
          0 === kk.targetScreenOffset.x && 0 === kk.targetScreenOffset.y || (this._viewOffset.set(kk.targetScreenOffset.x, kk.targetScreenOffset.y, 0), kk.getViewMatrix().invertToRef(kk._cameraTransformMatrix), this._globalOffset = Tk.q.TransformNormal(this._viewOffset, kk._cameraTransformMatrix), jk.origin.addInPlace(this._globalOffset));
          let rk = 0;
          return this._hitPlane && (rk = jk.intersectsPlane(this._hitPlane) ?? 0), jk.origin.addInPlace(jk.direction.scaleInPlace(rk))
        }
        _zoomToMouse(kk) {
          const Rk = this.camera,
            jk = 1 - Rk.inertia,
            rk = Rk.movement.getFrameIndependentInputScale(Rk.inertia);
          if (Rk.lowerRadiusLimit) {
            const Yk = Rk.lowerRadiusLimit ?? 0;
            Rk.radius - (this._zoomToMouseRadiusOffset + kk * rk) / jk < Yk && (kk = ((Rk.radius - Yk) * jk - this._zoomToMouseRadiusOffset) / rk)
          }
          if (Rk.upperRadiusLimit) {
            const Yk = Rk.upperRadiusLimit ?? 0;
            Rk.radius - (this._zoomToMouseRadiusOffset + kk * rk) / jk > Yk && (kk = ((Rk.radius - Yk) * jk - this._zoomToMouseRadiusOffset) / rk)
          }
          const Yk = kk / jk / Rk.radius,
            Qk = this._getPosition(),
            wk = Tk.l.jF[6];
          Qk.subtractToRef(Rk.target, wk), wk.scaleInPlace(Yk), wk.scaleInPlace(jk), wk.scaleInPlace(rk), this._inertialPanning.addInPlace(wk), this._zoomToMouseRadiusOffset += kk * rk
        }
        _zeroIfClose(kk) {
          Math.abs(kk.x) < Ek.e && (kk.x = 0), Math.abs(kk.y) < Ek.e && (kk.y = 0), Math.abs(kk.z) < Ek.e && (kk.z = 0)
        }
      }, (() => {
        const Tk = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Rk = [(0, Qk.L)()], jk = [(0, Qk.L)()], rk = [(0, Qk.L)()], (0, Yk.i)(null, null, Rk, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: kk => "wheelPrecision" in kk,
            get: kk => kk.wheelPrecision,
            set: (kk, Rk) => {
              kk.wheelPrecision = Rk
            }
          },
          metadata: Tk
        }, wk, yk), (0, Yk.i)(null, null, jk, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: kk => "zoomToMouseLocation" in kk,
            get: kk => kk.zoomToMouseLocation,
            set: (kk, Rk) => {
              kk.zoomToMouseLocation = Rk
            }
          },
          metadata: Tk
        }, Uk, Ck), (0, Yk.i)(null, null, rk, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: kk => "wheelDeltaPercentage" in kk,
            get: kk => kk.wheelDeltaPercentage,
            set: (kk, Rk) => {
              kk.wheelDeltaPercentage = Rk
            }
          },
          metadata: Tk
        }, Gk, Lk), Tk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Tk
        })
      })(), kk
    })();
    lk.d.ArcRotateCameraMouseWheelInput = Hk;
    var Zk, tk, Xk = jk(43216);
    class xk extends lk.e {
      constructor(kk) {
        super(kk)
      }
      addMouseWheel() {
        return this.add(new Hk), this
      }
      addPointers() {
        return this.add(new Kk), this
      }
      addKeyboard() {
        return this.add(new pk), this
      }
    }(Zk = xk.prototype).addVRDeviceOrientation ?? (Zk.addVRDeviceOrientation = (0, Xk.m)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (tk = xk.prototype).addGamepad ?? (tk.addGamepad = (0, Xk.m)("ArcRotateCameraInputsManager", "addGamepad"));
    var Jk = jk(43336),
      Nk = jk(43571),
      vk = jk(43573);
    class fk extends Nk.c {
      constructor(kk, Rk, jk) {
        super(kk, Rk, jk), this.input = new vk.b({
          pan: (kk, Rk) => {
            this.panAccumulatedPixels.x += kk, this.panAccumulatedPixels.y += Rk
          },
          rotate: (kk, Rk) => {
            this.rotationAccumulatedPixels.x += kk, this.rotationAccumulatedPixels.y += Rk
          },
          zoom: kk => {
            this.zoomAccumulatedPixels += kk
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

    function ik(kk, Rk) {
      return isNaN(kk) ? Rk : kk
    }
    let Vk = (() => {
        var kk;
        let Rk, jk, rk, yk, Ak, Ck, Lk, Dk, lk, qk, nk, Kk, ak, pk, zk, Fk, Hk, Zk, tk, Xk, Jk, Nk, vk, Vk, sk, uk, Pk, mk, hk = dk.c,
          gk = [],
          ek = [],
          Wk = [],
          Ok = [],
          Mk = [],
          kR = [],
          RR = [],
          jR = [],
          rR = [],
          YR = [],
          QR = [],
          wR = [],
          TR = [],
          cR = [],
          yR = [],
          UR = [],
          AR = [],
          CR = [],
          ER = [],
          GR = [],
          LR = [],
          DR = [],
          bR = [],
          BR = [],
          IR = [],
          dR = [],
          lR = [],
          SR = [],
          qR = [],
          nR = [],
          KR = [],
          aR = [],
          pR = [],
          zR = [],
          FR = [],
          HR = [],
          ZR = [],
          oR = [],
          tR = [],
          XR = [],
          xR = [],
          JR = [],
          NR = [],
          vR = [],
          fR = [],
          iR = [],
          VR = [];
        return kk = class extends hk {
          get target() {
            return this.iA
          }
          set target(kk) {
            this.setTarget(kk)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(kk) {
            kk && this.setTarget(kk)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(kk) {
            this.setPosition(kk)
          }
          set upVector(kk) {
            this._upToYMatrix || (this._yToUpMatrix = new Tk.e, this._upToYMatrix = new Tk.e, this._upVector = Tk.q.Zero()), kk.normalize(), this._upVector.U_(kk), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            Tk.e.RotationAlignToRef(Tk.q.UpReadOnly, this._upVector, this._yToUpMatrix), Tk.e.RotationAlignToRef(this._upVector, Tk.q.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const kk = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(kk) < this._rotationEpsilon ? 0 : kk
          }
          set inertialAlphaOffset(kk) {
            this._inertialAlphaOffset = kk, 0 === kk && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const kk = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(kk) < this._rotationEpsilon ? 0 : kk
          }
          set inertialBetaOffset(kk) {
            this._inertialBetaOffset = kk, 0 === kk && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const kk = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(kk) < this._rotationEpsilon ? 0 : kk
          }
          set inertialRadiusOffset(kk) {
            this._inertialRadiusOffset = kk, 0 === kk && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(kk) {
            this._panningInertia = kk, this.movement && (this.movement.panInertia = kk)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(kk) {
            this._inertia = kk, this.movement && (this.movement.rotationInertia = kk, this.movement.zoomInertia = kk)
          }
          get angularSensibilityX() {
            const kk = this.inputs.attached.pointers;
            return kk ? kk.angularSensibilityX : 0
          }
          set angularSensibilityX(kk) {
            const Rk = this.inputs.attached.pointers;
            Rk && (Rk.angularSensibilityX = kk)
          }
          get angularSensibilityY() {
            const kk = this.inputs.attached.pointers;
            return kk ? kk.angularSensibilityY : 0
          }
          set angularSensibilityY(kk) {
            const Rk = this.inputs.attached.pointers;
            Rk && (Rk.angularSensibilityY = kk)
          }
          get pinchPrecision() {
            const kk = this.inputs.attached.pointers;
            return kk ? kk.pinchPrecision : 0
          }
          set pinchPrecision(kk) {
            const Rk = this.inputs.attached.pointers;
            Rk && (Rk.pinchPrecision = kk)
          }
          get pinchDeltaPercentage() {
            const kk = this.inputs.attached.pointers;
            return kk ? kk.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(kk) {
            const Rk = this.inputs.attached.pointers;
            Rk && (Rk.pinchDeltaPercentage = kk)
          }
          get useNaturalPinchZoom() {
            const kk = this.inputs.attached.pointers;
            return !!kk && kk.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(kk) {
            const Rk = this.inputs.attached.pointers;
            Rk && (Rk.useNaturalPinchZoom = kk)
          }
          get panningSensibility() {
            const kk = this.inputs.attached.pointers;
            return kk ? kk.panningSensibility : 0
          }
          set panningSensibility(kk) {
            const Rk = this.inputs.attached.pointers;
            Rk && (Rk.panningSensibility = kk)
          }
          get keysUp() {
            const kk = this.inputs.attached.keyboard;
            return kk ? kk.keysUp : []
          }
          set keysUp(kk) {
            const Rk = this.inputs.attached.keyboard;
            Rk && (Rk.keysUp = kk)
          }
          get keysDown() {
            const kk = this.inputs.attached.keyboard;
            return kk ? kk.keysDown : []
          }
          set keysDown(kk) {
            const Rk = this.inputs.attached.keyboard;
            Rk && (Rk.keysDown = kk)
          }
          get keysLeft() {
            const kk = this.inputs.attached.keyboard;
            return kk ? kk.keysLeft : []
          }
          set keysLeft(kk) {
            const Rk = this.inputs.attached.keyboard;
            Rk && (Rk.keysLeft = kk)
          }
          get keysRight() {
            const kk = this.inputs.attached.keyboard;
            return kk ? kk.keysRight : []
          }
          set keysRight(kk) {
            const Rk = this.inputs.attached.keyboard;
            Rk && (Rk.keysRight = kk)
          }
          get wheelPrecision() {
            const kk = this.inputs.attached.mousewheel;
            return kk ? kk.wheelPrecision : 0
          }
          set wheelPrecision(kk) {
            const Rk = this.inputs.attached.mousewheel;
            Rk && (Rk.wheelPrecision = kk)
          }
          get zoomToMouseLocation() {
            const kk = this.inputs.attached.mousewheel;
            return !!kk && kk.zoomToMouseLocation
          }
          set zoomToMouseLocation(kk) {
            const Rk = this.inputs.attached.mousewheel;
            Rk && (Rk.zoomToMouseLocation = kk)
          }
          get wheelDeltaPercentage() {
            const kk = this.inputs.attached.mousewheel;
            return kk ? kk.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(kk) {
            const Rk = this.inputs.attached.mousewheel;
            Rk && (Rk.wheelDeltaPercentage = kk)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(kk) {
            this._useCtrlForPanningInternal = kk;
            const Rk = this.movement.input,
              jk = Rk.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !kk && jk ? Rk.inputMap.splice(Rk.inputMap.indexOf(jk), 1) : kk && !jk && Rk.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const rk = Rk.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !kk && rk ? Rk.inputMap.splice(Rk.inputMap.indexOf(rk), 1) : kk && !rk && Rk.addEntry({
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
          set _panningMouseButton(kk) {
            this._panningMouseButtonInternal = kk;
            const Rk = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            Rk && (Rk.button = kk)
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
          set useBouncingBehavior(kk) {
            kk !== this.useBouncingBehavior && (kk ? (this._bouncingBehavior = new bk, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(kk) {
            kk !== this.useFramingBehavior && (kk ? (this._framingBehavior = new Bk, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(kk) {
            kk !== this.useAutoRotationBehavior && (kk ? (this._autoRotationBehavior = new Gk, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(kk, Rk, jk, rk, Qk, ck) {
            var yk;
            let Uk = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(kk, Tk.q.Zero(), ck, Uk), yk = this, this.alpha = ((0, Yk.j)(this, gk), (0, Yk.j)(this, ek, void 0)), this.beta = ((0, Yk.j)(this, Wk), (0, Yk.j)(this, Ok, void 0)), this.radius = ((0, Yk.j)(this, Mk), (0, Yk.j)(this, kR, void 0)), this.overrideCloneAlphaBetaRadius = ((0, Yk.j)(this, RR), (0, Yk.j)(this, jR, void 0)), this.iA = ((0, Yk.j)(this, rR), (0, Yk.j)(this, YR, void 0)), this._targetHost = ((0, Yk.j)(this, QR), (0, Yk.j)(this, wR, void 0)), this._upToYMatrix = (0, Yk.j)(this, TR), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, Yk.j)(this, cR, null), this.upperAlphaLimit = ((0, Yk.j)(this, yR), (0, Yk.j)(this, UR, null)), this.lowerBetaLimit = ((0, Yk.j)(this, AR), (0, Yk.j)(this, CR, .01)), this.upperBetaLimit = ((0, Yk.j)(this, ER), (0, Yk.j)(this, GR, Math.PI - .01)), this.lowerRadiusLimit = ((0, Yk.j)(this, LR), (0, Yk.j)(this, DR, null)), this.upperRadiusLimit = ((0, Yk.j)(this, bR), (0, Yk.j)(this, BR, null)), this.lowerTargetYLimit = ((0, Yk.j)(this, IR), (0, Yk.j)(this, dR, -1 / 0)), this.inertialPanningX = ((0, Yk.j)(this, lR), (0, Yk.j)(this, SR, 0)), this.inertialPanningY = ((0, Yk.j)(this, qR), (0, Yk.j)(this, nR, 0)), this.pinchToPanMaxDistance = ((0, Yk.j)(this, KR), (0, Yk.j)(this, aR, 20)), this.panningDistanceLimit = ((0, Yk.j)(this, pR), (0, Yk.j)(this, zR, null)), this.panningOriginTarget = ((0, Yk.j)(this, FR), (0, Yk.j)(this, HR, Tk.q.Zero())), this._panningInertia = ((0, Yk.j)(this, ZR), .9), this._inertia = .9, this.zoomOnFactor = (0, Yk.j)(this, oR, 1), this.targetScreenOffset = ((0, Yk.j)(this, tR), (0, Yk.j)(this, XR, Tk.n.Zero())), this.allowUpsideDown = ((0, Yk.j)(this, xR), (0, Yk.j)(this, JR, !0)), this.useInputToRestoreState = ((0, Yk.j)(this, NR), (0, Yk.j)(this, vR, !0)), this.restoreStateInterpolationFactor = ((0, Yk.j)(this, fR), (0, Yk.j)(this, iR, 0)), this._currentInterpolationFactor = ((0, Yk.j)(this, VR), 0), this._viewMatrix = new Tk.e, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new Tk.q(1, 1, 0), this._transformedDirection = new Tk.q, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new wk.e, this.checkCollisions = !1, this.collisionRadius = new Tk.q(.5, .5, .5), this._previousPosition = Tk.q.Zero(), this._collisionVelocity = Tk.q.Zero(), this._newPosition = Tk.q.Zero(), this._computationVector = Tk.q.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new Tk.q(NaN, NaN, NaN), this._goalTargetScreenOffset = new Tk.n(NaN, NaN), this._onCollisionPositionChange = function(kk, Rk) {
              let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              jk ? (yk.setPosition(Rk), yk.SG && yk.SG(jk)) : yk._previousPosition.U_(yk._position);
              const rk = Math.cos(yk.alpha),
                Yk = Math.sin(yk.alpha),
                Qk = Math.cos(yk.beta);
              let wk = Math.sin(yk.beta);
              0 === wk && (wk = 1e-4);
              const Tk = yk._getTargetPosition();
              yk._computationVector.jrk(yk.radius * rk * wk, yk.radius * Qk, yk.radius * Yk * wk), Tk.addToRef(yk._computationVector, yk._newPosition), yk._position.U_(yk._newPosition);
              let ck = yk.upVector;
              yk.allowUpsideDown && yk.beta < 0 && (ck = ck.clone(), ck = ck.MC()), yk._computeViewMatrix(yk._position, Tk, ck), yk._viewMatrix.addAtIndex(12, yk.targetScreenOffset.x), yk._viewMatrix.addAtIndex(13, yk.targetScreenOffset.y), yk._collisionTriggered = !1
            }, this.iA = Tk.q.Zero(), Qk && this.setTarget(Qk), this.alpha = Rk, this.beta = jk, this.radius = rk, this.getViewMatrix(), this.inputs = new xk(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new fk(this.e_(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.iA = new Tk.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = Tk.n.Zero()
          }
          _updateCache(kk) {
            kk || super._updateCache(), this._cache.iA.U_(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.U_(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const kk = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? kk.addToRef(this._targetBoundingCenter, this.iA) : this.iA.U_(kk)
            }
            const kk = this._getLockedTargetPosition();
            return kk || this.iA
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > Ek.e && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              Qk = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != Qk ? this._currentInterpolationFactor = Qk : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = ik(kk, this._goalAlpha), this._goalBeta = ik(Rk, this._goalBeta), this._goalRadius = ik(jk, this._goalRadius), this._goalTarget.set(ik(rk.x, this._goalTarget.x), ik(rk.y, this._goalTarget.y), ik(rk.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(ik(Yk.x, this._goalTargetScreenOffset.x), ik(Yk.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, ck.d)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, ck.d)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, ck.d)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, ck.d)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.iA.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(kk, Rk) {
            let jk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const Yk = arguments;
            Rk = Sk.f.BackCompatCameraNoPreventDefault(Yk), this._useCtrlForPanning = jk, this._panningMouseButton = rk, "boolean" === typeof Yk[0] && (Yk.length > 1 && (this._useCtrlForPanning = Yk[1]), Yk.length > 2 && (this._panningMouseButton = Yk[2])), this.inputs.attachElement(Rk), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(kk, Rk, jk) {
            const rk = this.invertRotation ? -1 : 1;
            let Yk = kk * this._calculateHandednessMultiplier();
            this.beta < 0 && (Yk *= -1), this.alpha += Yk * rk, this.beta += Rk * rk, this.radius -= jk
          }
          _applyPanDelta(kk, Rk) {
            const jk = Tk.l.jF[0].jrk(kk, Rk, Rk);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), jk.multiplyInPlace(this.panningAxis), Tk.q.TransformNormalToRef(jk, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const kk = this.upVector,
                Rk = Tk.q.CrossToRef(this._transformedDirection, kk, this._transformedDirection);
              Tk.q.CrossToRef(kk, Rk, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.iA);
                Tk.q.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.iA.U_(this._transformedDirection)
              } else {
                if (this.parent) {
                  const kk = Tk.l.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(kk), kk.transposeToRef(kk), Tk.q.TransformCoordinatesToRef(this._transformedDirection, kk, this._transformedDirection)
                }
                this.iA.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let kk = !1;
            this.movement.computeCurrentFrameDeltas();
            const Rk = this.movement.rotationDeltaCurrentFrame,
              jk = this.movement.zoomDeltaCurrentFrame,
              rk = this.movement.panDeltaCurrentFrame;
            if (0 === Rk.x && 0 === Rk.y && 0 === jk && 0 === rk.x && 0 === rk.y || (kk = !0, 0 === Rk.x && 0 === Rk.y && 0 === jk || this._applyRotationAndZoomDelta(Rk.x, Rk.y, jk), 0 === rk.x && 0 === rk.y || this._applyPanDelta(rk.x, rk.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), kk = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const Rk = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < Rk && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Rk && (this.inertialPanningY = 0), kk = !0
            }
            if (kk) this.stopInterpolation();
            else if (this._isInterpolating) {
              let kk = !1;
              const Rk = this._scene.YB().getDeltaTime() / 1e3,
                jk = 1 - Math.pow(2, -Rk / this._currentInterpolationFactor),
                rk = ik(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const Rk = Tk.l.jF[0].set(ik(this._goalTarget.x, this.iA.x), ik(this._goalTarget.y, this.iA.y), ik(this._goalTarget.z, this.iA.z));
                Tk.q.LerpToRef(this.target, Rk, jk, this.iA), 10 * Tk.q.Distance(this.target, Rk) / rk < Ek.e ? (this._goalTarget.set(NaN, NaN, NaN), this.target.U_(Rk), this.setTarget(this.target, !1, !0, !0)) : kk = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const Rk = Tk.g.RotationAlphaBetaGammaToRef(ik(this._goalAlpha, this.alpha), ik(this._goalBeta, this.beta), 0, Tk.l.Quaternion[0]),
                  rk = Tk.g.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, Tk.l.Quaternion[1]),
                  Yk = Tk.g.SlerpToRef(rk, Rk, jk, Tk.l.Quaternion[2]);
                Yk.normalize();
                const Qk = Yk.toAlphaBetaGammaToRef(Tk.l.jF[0]);
                if (this.alpha = Qk.x, this.beta = Qk.y, Yk.isApprox(Rk, Ek.e / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const kk = Rk.toAlphaBetaGammaToRef(Tk.l.jF[0]);
                  this.alpha = kk.x, this.beta = kk.y
                } else kk = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (rk - this.radius) * jk, Math.abs(rk / this.radius - 1) < Ek.e ? (this._goalRadius = NaN, this.radius = rk) : kk = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const Rk = Tk.l.Vector2[0].set(ik(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), ik(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                Tk.n.LerpToRef(this.targetScreenOffset, Rk, jk, this.targetScreenOffset), Tk.n.Distance(this.targetScreenOffset, Rk) < Ek.e ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.U_(Rk)) : kk = !0
              }
              this._isInterpolating = kk
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Tk.q.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const kk = this.alpha;
            var Rk, jk;
            this.alpha = function(kk) {
              let Rk = Math.PI / 2;
              return 0 === kk.x && 0 === kk.z || (Rk = Math.acos(kk.x / Math.sqrt(Math.pow(kk.x, 2) + Math.pow(kk.z, 2)))), kk.z < 0 && (Rk = 2 * Math.PI - Rk), Rk
            }(this._computationVector), this.beta = (Rk = this._computationVector.y, jk = this.radius, Math.acos(Rk / jk));
            const rk = Math.round((kk - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * rk * Math.PI, this._checkLimits()
          }
          setPosition(kk) {
            this._position.equals(kk) || (this._position.U_(kk), this.rebuildAnglesAndRadius())
          }
          setTarget(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (rk = this.overrideCloneAlphaBetaRadius ?? rk, kk.computeWorldMatrix) Rk && kk.B3 ? this._targetBoundingCenter = kk.B3().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, kk.computeWorldMatrix(), this._targetHost = kk, this.iA = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const Rk = kk,
                rk = this._getTargetPosition();
              if (rk && !jk && rk.equals(Rk)) return;
              this._targetHost = null, this.iA = Rk, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            rk || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const kk = Math.cos(this.alpha),
              Rk = Math.sin(this.alpha),
              jk = Math.cos(this.beta);
            let rk = Math.sin(this.beta);
            0 === rk && (rk = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const Yk = this._getTargetPosition();
            if (this._computationVector.jrk(this.radius * kk * rk, this.radius * jk, this.radius * Rk * rk), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Tk.q.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), Yk.addToRef(this._computationVector, this._newPosition), this.e_().collisionsEnabled && this.checkCollisions) {
              const kk = this.e_().collisionCoordinator;
              this._collider || (this._collider = kk.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, kk.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.U_(this._newPosition);
              let kk = this.upVector;
              this.allowUpsideDown && rk < 0 && (kk = kk.MC()), this._computeViewMatrix(this._position, Yk, kk), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.U_(Yk), this._viewMatrix
          }
          zoomOn(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            kk = kk || this.e_().meshes;
            const jk = Uk.b.MinMax(kk);
            let rk = this._calculateLowerRadiusFromModelBoundingSphere(jk.min, jk.max);
            if (rk = Math.max(Math.min(rk, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = rk * this.zoomOnFactor, this.mode === Ik.e.ORTHOGRAPHIC_CAMERA) {
              const kk = this.e_().YB().getAspectRatio(this),
                Rk = rk * this.zoomOnFactor / 2;
              this.orthoLeft = -Rk * kk, this.orthoRight = Rk * kk, this.orthoBottom = -Rk, this.orthoTop = Rk
            }
            this.focusOn({
              min: jk.min,
              max: jk.max,
              distance: rk
            }, Rk)
          }
          focusOn(kk) {
            let Rk, jk, rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === kk.min) {
              const rk = kk || this.e_().meshes;
              Rk = Uk.b.MinMax(rk), jk = Tk.q.Distance(Rk.min, Rk.max)
            } else {
              Rk = kk, jk = kk.distance
            }
            this.iA = Uk.b.Center(Rk), rk || (this.maxZ = 2 * jk)
          }
          createRigCamera(Rk, jk) {
            let rk = 0;
            switch (this.cameraRigMode) {
              case Ik.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Ik.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Ik.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Ik.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case Ik.e.RIG_MODE_VR:
                rk = this._cameraRigParams.stereoHalfAngle * (0 === jk ? 1 : -1);
                break;
              case Ik.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                rk = this._cameraRigParams.stereoHalfAngle * (0 === jk ? -1 : 1)
            }
            const Yk = new kk(Rk, this.alpha + rk, this.beta, this.radius, this.iA, this.e_());
            return Yk._cameraRigParams = {}, Yk.isRigCamera = !0, Yk.rigParent = this, Yk.upVector = this.upVector, Yk.mode = this.mode, Yk.orthoLeft = this.orthoLeft, Yk.orthoRight = this.orthoRight, Yk.orthoBottom = this.orthoBottom, Yk.orthoTop = this.orthoTop, Yk
          }
          _updateRigCameras() {
            const kk = this._rigCameras[0],
              Rk = this._rigCameras[1];
            switch (kk.beta = Rk.beta = this.beta, this.cameraRigMode) {
              case Ik.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Ik.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Ik.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Ik.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case Ik.e.RIG_MODE_VR:
                kk.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Rk.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case Ik.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                kk.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Rk.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(kk, Rk) {
            let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const rk = Tk.q.Distance(kk, Rk),
              Yk = this.e_().YB().getAspectRatio(this),
              Qk = Math.tan(this.fov / 2),
              wk = Qk * Yk,
              ck = .5 * rk * jk,
              yk = ck * Math.sqrt(1 + 1 / (wk * wk)),
              Uk = ck * Math.sqrt(1 + 1 / (Qk * Qk));
            return Math.max(yk, Uk)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const wk = "function" === typeof Symbol && Symbol.metadata ? Object.create(hk[Symbol.metadata] ?? null) : void 0;
          Rk = [(0, Qk.L)()], jk = [(0, Qk.L)()], rk = [(0, Qk.L)()], yk = [(0, Qk.L)()], Ak = [(0, Qk.J)("target")], Ck = [(0, Qk.x)("targetHost")], Lk = [(0, Qk.L)()], Dk = [(0, Qk.L)()], lk = [(0, Qk.L)()], qk = [(0, Qk.L)()], nk = [(0, Qk.L)()], Kk = [(0, Qk.L)()], ak = [(0, Qk.L)()], pk = [(0, Qk.L)()], zk = [(0, Qk.L)()], Fk = [(0, Qk.L)()], Hk = [(0, Qk.L)()], Zk = [(0, Qk.L)()], tk = [(0, Qk.L)()], Xk = [(0, Qk.L)()], Jk = [(0, Qk.J)()], Nk = [(0, Qk.L)()], vk = [(0, Qk.L)()], Vk = [(0, Qk.L)()], sk = [(0, Qk.I)()], uk = [(0, Qk.L)()], Pk = [(0, Qk.L)()], mk = [(0, Qk.L)()], (0, Yk.i)(kk, null, Lk, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: kk => "inertialAlphaOffset" in kk,
              get: kk => kk.inertialAlphaOffset
            },
            metadata: wk
          }, null, gk), (0, Yk.i)(kk, null, Dk, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: kk => "inertialBetaOffset" in kk,
              get: kk => kk.inertialBetaOffset
            },
            metadata: wk
          }, null, gk), (0, Yk.i)(kk, null, lk, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: kk => "inertialRadiusOffset" in kk,
              get: kk => kk.inertialRadiusOffset
            },
            metadata: wk
          }, null, gk), (0, Yk.i)(kk, null, Nk, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: kk => "panningInertia" in kk,
              get: kk => kk.panningInertia
            },
            metadata: wk
          }, null, gk), (0, Yk.i)(kk, null, vk, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: kk => "zoomToMouseLocation" in kk,
              get: kk => kk.zoomToMouseLocation
            },
            metadata: wk
          }, null, gk), (0, Yk.i)(null, null, Rk, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: kk => "alpha" in kk,
              get: kk => kk.alpha,
              set: (kk, Rk) => {
                kk.alpha = Rk
              }
            },
            metadata: wk
          }, ek, Wk), (0, Yk.i)(null, null, jk, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: kk => "beta" in kk,
              get: kk => kk.beta,
              set: (kk, Rk) => {
                kk.beta = Rk
              }
            },
            metadata: wk
          }, Ok, Mk), (0, Yk.i)(null, null, rk, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: kk => "radius" in kk,
              get: kk => kk.radius,
              set: (kk, Rk) => {
                kk.radius = Rk
              }
            },
            metadata: wk
          }, kR, RR), (0, Yk.i)(null, null, yk, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: kk => "overrideCloneAlphaBetaRadius" in kk,
              get: kk => kk.overrideCloneAlphaBetaRadius,
              set: (kk, Rk) => {
                kk.overrideCloneAlphaBetaRadius = Rk
              }
            },
            metadata: wk
          }, jR, rR), (0, Yk.i)(null, null, Ak, {
            kind: "field",
            name: "iA",
            static: !1,
            private: !1,
            access: {
              has: kk => "iA" in kk,
              get: kk => kk.iA,
              set: (kk, Rk) => {
                kk.iA = Rk
              }
            },
            metadata: wk
          }, YR, QR), (0, Yk.i)(null, null, Ck, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: kk => "_targetHost" in kk,
              get: kk => kk._targetHost,
              set: (kk, Rk) => {
                kk._targetHost = Rk
              }
            },
            metadata: wk
          }, wR, TR), (0, Yk.i)(null, null, qk, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: kk => "lowerAlphaLimit" in kk,
              get: kk => kk.lowerAlphaLimit,
              set: (kk, Rk) => {
                kk.lowerAlphaLimit = Rk
              }
            },
            metadata: wk
          }, cR, yR), (0, Yk.i)(null, null, nk, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: kk => "upperAlphaLimit" in kk,
              get: kk => kk.upperAlphaLimit,
              set: (kk, Rk) => {
                kk.upperAlphaLimit = Rk
              }
            },
            metadata: wk
          }, UR, AR), (0, Yk.i)(null, null, Kk, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: kk => "lowerBetaLimit" in kk,
              get: kk => kk.lowerBetaLimit,
              set: (kk, Rk) => {
                kk.lowerBetaLimit = Rk
              }
            },
            metadata: wk
          }, CR, ER), (0, Yk.i)(null, null, ak, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: kk => "upperBetaLimit" in kk,
              get: kk => kk.upperBetaLimit,
              set: (kk, Rk) => {
                kk.upperBetaLimit = Rk
              }
            },
            metadata: wk
          }, GR, LR), (0, Yk.i)(null, null, pk, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: kk => "lowerRadiusLimit" in kk,
              get: kk => kk.lowerRadiusLimit,
              set: (kk, Rk) => {
                kk.lowerRadiusLimit = Rk
              }
            },
            metadata: wk
          }, DR, bR), (0, Yk.i)(null, null, zk, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: kk => "upperRadiusLimit" in kk,
              get: kk => kk.upperRadiusLimit,
              set: (kk, Rk) => {
                kk.upperRadiusLimit = Rk
              }
            },
            metadata: wk
          }, BR, IR), (0, Yk.i)(null, null, Fk, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: kk => "lowerTargetYLimit" in kk,
              get: kk => kk.lowerTargetYLimit,
              set: (kk, Rk) => {
                kk.lowerTargetYLimit = Rk
              }
            },
            metadata: wk
          }, dR, lR), (0, Yk.i)(null, null, Hk, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: kk => "inertialPanningX" in kk,
              get: kk => kk.inertialPanningX,
              set: (kk, Rk) => {
                kk.inertialPanningX = Rk
              }
            },
            metadata: wk
          }, SR, qR), (0, Yk.i)(null, null, Zk, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: kk => "inertialPanningY" in kk,
              get: kk => kk.inertialPanningY,
              set: (kk, Rk) => {
                kk.inertialPanningY = Rk
              }
            },
            metadata: wk
          }, nR, KR), (0, Yk.i)(null, null, tk, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: kk => "pinchToPanMaxDistance" in kk,
              get: kk => kk.pinchToPanMaxDistance,
              set: (kk, Rk) => {
                kk.pinchToPanMaxDistance = Rk
              }
            },
            metadata: wk
          }, aR, pR), (0, Yk.i)(null, null, Xk, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: kk => "panningDistanceLimit" in kk,
              get: kk => kk.panningDistanceLimit,
              set: (kk, Rk) => {
                kk.panningDistanceLimit = Rk
              }
            },
            metadata: wk
          }, zR, FR), (0, Yk.i)(null, null, Jk, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: kk => "panningOriginTarget" in kk,
              get: kk => kk.panningOriginTarget,
              set: (kk, Rk) => {
                kk.panningOriginTarget = Rk
              }
            },
            metadata: wk
          }, HR, ZR), (0, Yk.i)(null, null, Vk, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: kk => "zoomOnFactor" in kk,
              get: kk => kk.zoomOnFactor,
              set: (kk, Rk) => {
                kk.zoomOnFactor = Rk
              }
            },
            metadata: wk
          }, oR, tR), (0, Yk.i)(null, null, sk, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: kk => "targetScreenOffset" in kk,
              get: kk => kk.targetScreenOffset,
              set: (kk, Rk) => {
                kk.targetScreenOffset = Rk
              }
            },
            metadata: wk
          }, XR, xR), (0, Yk.i)(null, null, uk, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: kk => "allowUpsideDown" in kk,
              get: kk => kk.allowUpsideDown,
              set: (kk, Rk) => {
                kk.allowUpsideDown = Rk
              }
            },
            metadata: wk
          }, JR, NR), (0, Yk.i)(null, null, Pk, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: kk => "useInputToRestoreState" in kk,
              get: kk => kk.useInputToRestoreState,
              set: (kk, Rk) => {
                kk.useInputToRestoreState = Rk
              }
            },
            metadata: wk
          }, vR, fR), (0, Yk.i)(null, null, mk, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: kk => "restoreStateInterpolationFactor" in kk,
              get: kk => kk.restoreStateInterpolationFactor,
              set: (kk, Rk) => {
                kk.restoreStateInterpolationFactor = Rk
              }
            },
            metadata: wk
          }, iR, VR), wk && Object.defineProperty(kk, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: wk
          })
        })(), kk
      })(),
      sk = !1;
    sk || (sk = !0, yk.c.AddNodeConstructor("ArcRotateCamera", ((kk, Rk) => () => new Vk(kk, 0, 0, 1, Tk.q.Zero(), Rk))), (0, Jk.d)("BABYLON.ArcRotateCamera", Vk))
  },
  45610: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ik
    });
    var rk = jk(43345),
      Yk = jk(43352),
      Qk = jk(43221),
      wk = jk(43312),
      Tk = jk(43339),
      ck = jk(45615),
      yk = jk(43336),
      Uk = jk(43169),
      Ak = jk(43369),
      Ck = jk(43162),
      Ek = jk(43185),
      Gk = jk(43385),
      Lk = jk(43363),
      Dk = jk(43409);
    var bk = jk(43228);
    let Bk = !1;
    let Ik = (() => {
        var kk;
        let Rk, jk, yk, Ik, dk, lk, Sk, qk, nk, Kk = Tk.b,
          ak = [],
          pk = [],
          zk = [],
          Fk = [],
          Hk = [],
          Zk = [],
          tk = [],
          Xk = [],
          xk = [],
          Jk = [],
          Nk = [],
          vk = [],
          fk = [],
          ik = [],
          Vk = [];
        return kk = class extends Kk {
          set boundingBoxSize(kk) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(kk)) return;
            this._boundingBoxSize = kk;
            const Rk = this.e_();
            Rk && Rk.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(kk) {
            this._rotationY = kk, this.setReflectionTextureMatrix(wk.e.RotationY(this._rotationY))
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
          constructor(kk, Rk) {
            let jk, Yk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              yk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ak = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Ik = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              dk = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              lk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Sk = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              qk = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              nk = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              Kk = arguments.length > 13 ? arguments[13] : void 0,
              sk = arguments.length > 14 ? arguments[14] : void 0;
            super(Rk), this._delayedOnLoad = (0, rk.j)(this, ak), this.onLoadObservable = new Uk.e, this.url = (0, rk.j)(this, pk, void 0), this.boundingBoxPosition = ((0, rk.j)(this, zk), (0, rk.j)(this, Fk, wk.q.Zero())), this._boundingBoxSize = (0, rk.j)(this, Hk), this._rotationY = 0, this._files = (0, rk.j)(this, Zk, null), this._forcedExtension = ((0, rk.j)(this, tk), (0, rk.j)(this, Xk, null)), this._extensions = ((0, rk.j)(this, xk), (0, rk.j)(this, Jk, null)), this._textureMatrix = ((0, rk.j)(this, Nk), (0, rk.j)(this, vk, void 0)), this._textureMatrixRefraction = ((0, rk.j)(this, fk), (0, rk.j)(this, ik, new wk.e)), this._format = (0, rk.j)(this, Vk), this._buffer = null, Bk || (Bk = !0, bk.e.prototype._partialLoadFile = function(kk, Rk, jk, rk) {
              let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(kk, (kk => {
                jk[Rk] = kk, jk._internalCount++, 6 === jk._internalCount && rk(jk)
              }), void 0, void 0, !0, ((kk, Rk) => {
                Yk && kk && Yk(kk.status + " " + kk.statusText, Rk)
              }))
            }, bk.e.prototype._cascadeLoadFiles = function(kk, Rk, jk) {
              let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const Yk = [];
              Yk._internalCount = 0;
              for (let Qk = 0; Qk < 6; Qk++) this._partialLoadFile(jk[Qk], Qk, Yk, Rk, rk)
            }, bk.e.prototype._cascadeLoadImgs = function(kk, Rk, jk, rk) {
              let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Qk = arguments.length > 5 ? arguments[5] : void 0;
              const wk = [];
              wk._internalCount = 0;
              for (let Tk = 0; Tk < 6; Tk++) this._partialLoadImg(rk[Tk], Tk, wk, kk, Rk, jk, Yk, Qk)
            }, bk.e.prototype._partialLoadImg = function(kk, Rk, jk, rk, Yk, Qk) {
              let wk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                Tk = arguments.length > 7 ? arguments[7] : void 0;
              const ck = (0, Lk.d)();
              (0, Gk.m)(kk, (kk => {
                jk[Rk] = kk, jk._internalCount++, rk && rk.removePendingData(ck), 6 === jk._internalCount && Qk && Qk(Yk, jk)
              }), ((kk, Rk) => {
                rk && rk.removePendingData(ck), wk && wk(kk, Rk)
              }), rk ? rk.offlineProvider : null, Tk), rk && rk.addPendingData(ck)
            }, bk.e.prototype.createCubeTextureBase = function(kk, Rk, jk, rk) {
              let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                wk = arguments.length > 6 ? arguments[6] : void 0,
                Tk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                ck = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                yk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                Uk = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                Ak = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                Gk = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                Lk = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                bk = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                Bk = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const Ik = Ak || new Ck.e(this, 7);
              Ik.isCube = !0, Ik.url = kk, Ik.generateMipMaps = !rk, Ik._lodGenerationScale = yk, Ik._lodGenerationOffset = Uk, Ik._useSRGBBuffer = !!bk && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!rk), Ik !== Ak && (Ik.label = kk.substring(0, 60)), this._doNotHandleContextLost || (Ik._extension = Tk, Ik._files = jk, Ik._buffer = Bk);
              const dk = kk;
              this._transformTextureUrl && !Ak && (kk = this._transformTextureUrl(kk));
              const lk = Tk ?? function(kk) {
                  const Rk = kk.split("?")[0],
                    jk = Rk.lastIndexOf(".");
                  return jk > -1 ? Rk.substring(jk).toLowerCase() : ""
                }(kk),
                Sk = (0, Dk.c)(lk),
                qk = (kk, Rk) => {
                  Ik.dispose(), Qk ? Qk(kk, Rk) : kk && Ek.b.Warn(kk)
                },
                nk = (Qk, Ak) => {
                  kk === dk ? Qk && qk(Qk.status + " " + Qk.statusText, Ak) : (Ek.b.Warn(`Failed to load ${kk}, falling back to the ${dk}`), this.createCubeTextureBase(dk, Rk, jk, !!rk, Yk, qk, wk, Tk, ck, yk, Uk, Ik, Gk, Lk, bk, Bk))
                };
              if (Sk) Sk.then((rk => {
                const Qk = kk => {
                  Gk && Gk(Ik, kk), rk.loadCubeData(kk, Ik, ck, Yk, ((kk, Rk) => {
                    qk(kk, Rk)
                  }))
                };
                Bk ? Qk(Bk) : jk && 6 === jk.length ? rk.supportCascades ? this._cascadeLoadFiles(Rk, (kk => Qk(kk.map((kk => new Uint8Array(kk))))), jk, qk) : qk("Textures type does not support cascades.") : this._loadFile(kk, (kk => Qk(new Uint8Array(kk))), void 0, Rk ? Rk.offlineProvider || null : void 0, !0, nk)
              }));
              else {
                if (!jk || 0 === jk.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(Rk, Ik, ((kk, Rk) => {
                  Lk && Lk(kk, Rk)
                }), jk, qk)
              }
              return this._internalTexturesCache.push(Ik), Ik
            }), this.name = kk, this.url = kk, this._noMipmap = Qk, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = wk.e.Identity(), this.coordinatesMode = ck.g.CUBIC_MODE;
            let uk = null;
            null === Yk || Array.isArray(Yk) ? (this._noMipmap = Qk, this._format = Ik, this._createPolynomials = Sk, jk = Yk, this._loaderOptions = Kk, this._useSRGBBuffer = sk, this._lodScale = qk, this._lodOffset = nk) : (jk = Yk.extensions ?? null, this._noMipmap = Yk.noMipmap ?? !1, Tk = Yk.files ?? null, uk = Yk.buffer ?? null, this._format = Yk.format ?? 5, dk = Yk.prefiltered ?? !1, lk = Yk.forcedExtension ?? null, this._createPolynomials = Yk.createPolynomials ?? !1, this._lodScale = Yk.lodScale ?? .8, this._lodOffset = Yk.lodOffset ?? 0, this._loaderOptions = Yk.loaderOptions, this._useSRGBBuffer = Yk.useSRGBBuffer, this._sphericalPolynomialTargetSize = Yk.sphericalPolynomialTargetSize ?? 0, yk = Yk.onLoad ?? null, Ak = Yk.onError ?? null), (kk || Tk) && this.updateURL(kk, lk, yk, dk, Ak, jk, this.e_()?.useDelayedTextureLoading, Tk, uk)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              wk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              Tk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              ck = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = kk), this.url = kk, Rk && (this._forcedExtension = Rk);
            const yk = kk.lastIndexOf("."),
              Uk = Rk || (yk > -1 ? kk.substring(yk).toLowerCase() : ""),
              Ak = 0 === Uk.indexOf(".dds"),
              Ck = 0 === Uk.indexOf(".env"),
              Ek = 0 === Uk.indexOf(".basis");
            if (Ck ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = rk, rk && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), Tk) this._files = Tk;
            else if (Ek || Ck || Ak || Qk || (Qk = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, Qk) {
              for (let Rk = 0; Rk < Qk.length; Rk++) this._files.push(kk + Qk[Rk]);
              this._extensions = Qk
            }
            this._buffer = ck, wk ? (this.delayLoadState = 4, this._delayedOnLoad = jk, this._delayedOnError = Yk) : this._loadTexture(jk, Yk)
          }
          delayLoad(kk) {
            4 === this.delayLoadState && (kk && (this._forcedExtension = kk), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(kk) {
            if (kk.updateFlag === this._textureMatrix.updateFlag) return;
            if (kk.isIdentity() !== this._textureMatrix.isIdentity() && this.e_()?.markAllMaterialsAsDirty(1, (kk => -1 !== kk.getActiveTextures().indexOf(this))), this._textureMatrix = kk, !this.e_()?.useRightHandedSystem) return;
            const Rk = wk.l.jF[0],
              jk = wk.l.Quaternion[0],
              rk = wk.l.jF[1];
            this._textureMatrix.decompose(Rk, jk, rk), jk.z *= -1, jk.w *= -1, wk.e.ComposeToRef(Rk, jk, rk, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.e_()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const jk = this.e_(),
              rk = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const Yk = () => {
                this.onLoadObservable.notifyObservers(this), rk && (rk.dispose(), this.e_()?.markAllMaterialsAsDirty(1)), kk && kk()
              },
              wk = (kk, jk) => {
                this._loadingError = !0, this._errorObject = {
                  message: kk,
                  exception: jk
                }, Rk && Rk(kk, jk), ck.g.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? Qk.b.SetImmediate((() => Yk())) : this._texture.onLoadedObservable.add((() => Yk())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, jk, this._lodScale, this._lodOffset, kk, wk, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, jk, this._files, this._noMipmap, kk, wk, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let Rk = 0;
            const jk = this.irradianceTexture,
              rk = Ak.d.Clone((() => {
                const jk = new kk(this.url, this.e_() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return Rk = jk.uniqueId, jk
              }), this);
            return rk.uniqueId = Rk, jk && !this.irradianceTexture && (this.irradianceTexture = jk), rk
          }
        }, (() => {
          const Qk = "function" === typeof Symbol && Symbol.metadata ? Object.create(Kk[Symbol.metadata] ?? null) : void 0;
          Rk = [(0, Yk.L)()], jk = [(0, Yk.J)()], yk = [(0, Yk.J)()], Ik = [(0, Yk.L)("rotationY")], dk = [(0, Yk.L)("files")], lk = [(0, Yk.L)("forcedExtension")], Sk = [(0, Yk.L)("extensions")], qk = [(0, Yk.u)("textureMatrix")], nk = [(0, Yk.u)("textureMatrixRefraction")], (0, rk.i)(kk, null, yk, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: kk => "boundingBoxSize" in kk,
              get: kk => kk.boundingBoxSize
            },
            metadata: Qk
          }, null, ak), (0, rk.i)(kk, null, Ik, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: kk => "rotationY" in kk,
              set: (kk, Rk) => {
                kk.rotationY = Rk
              }
            },
            metadata: Qk
          }, null, ak), (0, rk.i)(null, null, Rk, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: kk => "url" in kk,
              get: kk => kk.url,
              set: (kk, Rk) => {
                kk.url = Rk
              }
            },
            metadata: Qk
          }, pk, zk), (0, rk.i)(null, null, jk, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: kk => "boundingBoxPosition" in kk,
              get: kk => kk.boundingBoxPosition,
              set: (kk, Rk) => {
                kk.boundingBoxPosition = Rk
              }
            },
            metadata: Qk
          }, Fk, Hk), (0, rk.i)(null, null, dk, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: kk => "_files" in kk,
              get: kk => kk._files,
              set: (kk, Rk) => {
                kk._files = Rk
              }
            },
            metadata: Qk
          }, Zk, tk), (0, rk.i)(null, null, lk, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: kk => "_forcedExtension" in kk,
              get: kk => kk._forcedExtension,
              set: (kk, Rk) => {
                kk._forcedExtension = Rk
              }
            },
            metadata: Qk
          }, Xk, xk), (0, rk.i)(null, null, Sk, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: kk => "_extensions" in kk,
              get: kk => kk._extensions,
              set: (kk, Rk) => {
                kk._extensions = Rk
              }
            },
            metadata: Qk
          }, Jk, Nk), (0, rk.i)(null, null, qk, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: kk => "_textureMatrix" in kk,
              get: kk => kk._textureMatrix,
              set: (kk, Rk) => {
                kk._textureMatrix = Rk
              }
            },
            metadata: Qk
          }, vk, fk), (0, rk.i)(null, null, nk, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: kk => "_textureMatrixRefraction" in kk,
              get: kk => kk._textureMatrixRefraction,
              set: (kk, Rk) => {
                kk._textureMatrixRefraction = Rk
              }
            },
            metadata: Qk
          }, ik, Vk), Qk && Object.defineProperty(kk, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Qk
          })
        })(), kk
      })(),
      dk = !1;

    function lk(kk, Rk, jk) {
      let rk = "";
      for (const Yk of kk) rk += Yk;
      return new Ik(rk, Rk, null, jk, kk)
    }

    function Sk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        rk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Yk = Rk.useDelayedTextureLoading;
      Rk.useDelayedTextureLoading = !1;
      const Qk = new Ik(kk, Rk, null, !1, null, null, null, void 0, !0, jk, rk);
      return Rk.useDelayedTextureLoading = Yk, Qk
    }

    function qk(kk, Rk, jk) {
      const rk = Ak.d.Parse((() => {
        let rk = !1;
        return kk.prefiltered && (rk = kk.prefiltered), new Ik(jk + (kk.url ?? kk.name), Rk, kk.extensions, !1, kk.files || null, null, null, void 0, rk, kk.forcedExtension)
      }), kk, Rk);
      if (kk.boundingBoxPosition && (rk.boundingBoxPosition = wk.q.FromArray(kk.boundingBoxPosition)), kk.boundingBoxSize && (rk.boundingBoxSize = wk.q.FromArray(kk.boundingBoxSize)), kk.animations)
        for (let Yk = 0; Yk < kk.animations.length; Yk++) {
          const Rk = kk.animations[Yk],
            jk = (0, yk.c)("BABYLON.Animation");
          jk && rk.animations.push(jk.Parse(Rk))
        }
      return rk
    }
    dk || (dk = !0, Ik.CreateFromImages = lk, Ik.CreateFromPrefilteredData = Sk, Ik.Parse = qk, ck.g._CubeTextureParser = qk, (0, yk.d)("BABYLON.CubeTexture", Ik))
  },
  45649: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => yk
    });
    var rk = jk(43185),
      Yk = jk(45615),
      Qk = jk(43266),
      wk = jk(43176),
      Tk = jk(43162);
    let ck = !1;
    class yk extends Yk.g {
      constructor(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Uk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          Ak = arguments.length > 6 ? arguments[6] : void 0;
        const Ck = !jk || jk._isScene;
        super(null, Ck ? jk : jk?.OR, Ck ? !rk : jk, Ak, yk, void 0, void 0, void 0, void 0, Uk), ck || (ck = !0, wk.ThinEngine.prototype.createDynamicTexture = function(kk, Rk, jk, rk) {
          const Yk = new Tk.e(this, 4);
          return Yk.baseWidth = kk, Yk.baseHeight = Rk, jk && (kk = this.needPOTTextures ? (0, Qk.g)(kk, this._caps.maxTextureSize) : kk, Rk = this.needPOTTextures ? (0, Qk.g)(Rk, this._caps.maxTextureSize) : Rk), Yk.width = kk, Yk.height = Rk, Yk.isReady = !1, Yk.generateMipMaps = jk, Yk.samplingMode = rk, this.updateTextureSamplingMode(rk, Yk), this._internalTexturesCache.push(Yk), Yk
        }, wk.ThinEngine.prototype.updateDynamicTexture = function(kk, Rk, jk) {
          let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Yk = arguments.length > 4 ? arguments[4] : void 0,
            Qk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!kk) return;
          const wk = this._gl,
            Tk = wk.TEXTURE_2D,
            ck = this._bindTextureDirectly(Tk, kk, !0, Qk);
          this._unpackFlipY(void 0 === jk ? kk.invertY : jk), rk && wk.pixelStorei(wk.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const yk = this._getWebGLTextureType(kk.type),
            Uk = this._getInternalFormat(Yk || kk.format),
            Ak = this._getRGBABufferInternalSizedFormat(kk.type, Uk);
          wk.texImage2D(Tk, 0, Ak, Uk, yk, Rk), kk.generateMipMaps && wk.generateMipmap(Tk), ck || this._bindTextureDirectly(Tk, null), rk && wk.pixelStorei(wk.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), Yk && (kk.format = Yk), kk._dynamicTextureSource = Rk, kk._premulAlpha = rk, kk.invertY = jk || !1, kk.isReady = !0
        }), this.name = kk, this.wrapU = Yk.g.CLAMP_ADDRESSMODE, this.wrapV = Yk.g.CLAMP_ADDRESSMODE, this._generateMipMaps = rk;
        const Ek = this._getEngine();
        if (!Ek) return;
        if (Rk.getContext) this._canvas = Rk, this._ownCanvas = !1, this._texture = Ek.createDynamicTexture(this._canvas.width, this._canvas.height, rk, yk);
        else {
          this._canvas = Ek.createCanvas(1, 1), this._ownCanvas = !0;
          const kk = Rk;
          kk.width || 0 === kk.width ? this._texture = Ek.createDynamicTexture(kk.width, kk.height, rk, yk) : this._texture = Ek.createDynamicTexture(Rk, Rk, rk, yk)
        }
        const Gk = this.getSize();
        this._canvas.width !== Gk.width && (this._canvas.width = Gk.width), this._canvas.height !== Gk.height && (this._canvas.height = Gk.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(kk) {
        this._canvas.width = kk.width, this._canvas.height = kk.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(kk.width, kk.height, this._generateMipMaps, this.samplingMode)
      }
      scale(kk) {
        const Rk = this.getSize();
        Rk.width *= kk, Rk.height *= kk, this._recreate(Rk)
      }
      scaleTo(kk, Rk) {
        const jk = this.getSize();
        jk.width = kk, jk.height = Rk, this._recreate(jk)
      }
      getContext() {
        return this._context
      }
      clear(kk) {
        const Rk = this.getSize();
        kk && (this._context.fillStyle = kk), this._context.clearRect(0, 0, Rk.width, Rk.height)
      }
      update(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === kk || kk, Rk, this._format || void 0, void 0, jk)
      }
      drawText(kk, Rk, jk, rk, Yk, Qk, wk) {
        let Tk = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const ck = this.getSize();
        if (Qk && (this._context.fillStyle = Qk, this._context.fillRect(0, 0, ck.width, ck.height)), this._context.font = rk, null === Rk || void 0 === Rk) {
          const jk = this._context.measureText(kk);
          Rk = (ck.width - jk.width) / 2
        }
        if (null === jk || void 0 === jk) {
          const kk = parseInt(rk.replace(/\D/g, ""));
          jk = ck.height / 2 + kk / 3.65
        }
        this._context.fillStyle = Yk || "", this._context.fillText(kk, Rk, jk), Tk && this.update(wk)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const kk = this.e_();
        if (!kk) return this;
        const Rk = this.getSize(),
          jk = new yk(this.name, Rk, kk, this._generateMipMaps);
        return jk.hasAlpha = this.hasAlpha, jk.level = this.level, jk.wrapU = this.wrapU, jk.wrapV = this.wrapV, jk
      }
      serialize() {
        const kk = this.e_();
        kk && !kk.isReady() && rk.b.Warn("The scene must be ready before serializing the dynamic texture");
        const Rk = super.serialize();
        return yk._IsCanvasElement(this._canvas) && (Rk.base64String = this._canvas.toDataURL()), Rk.invertY = this._invertY, Rk.samplingMode = this.samplingMode, Rk
      }
      static _IsCanvasElement(kk) {
        return void 0 !== kk.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  45627: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk
    });
    var rk = jk(45615);
    class Yk extends rk.g {
      get depth() {
        return this._depth
      }
      constructor(kk, Rk, jk, Yk, Qk, wk) {
        let Tk = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          ck = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          yk = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : rk.g.TRILINEAR_SAMPLINGMODE,
          Uk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Ak = arguments.length > 10 ? arguments[10] : void 0,
          Ck = arguments.length > 11 ? arguments[11] : void 0;
        super(null, wk, !Tk, ck), this.format = Qk, this._texture = wk.YB().createRawTexture2DArray(kk, Rk, jk, Yk, Qk, Tk, ck, yk, null, Uk, Ak ?? 0, Ck), this._depth = Yk, this.is2DArray = !0
      }
      update(kk) {
        this.updateMipLevel(kk, 0)
      }
      updateMipLevel(kk, Rk) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, kk, this._texture.format, this._texture.invertY, null, this._texture.type, Rk)
      }
      static CreateRGBATexture(kk, Rk, jk, rk, Qk) {
        return new Yk(kk, Rk, jk, rk, 5, Qk, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  45617: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk.g
    });
    var rk = jk(45615);
    (0, rk.c)()
  },
  45622: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk.c
    });
    var rk = jk(43668);
    (0, rk.d)()
  },
  45589: (kk, Rk, jk) => {
    (0, jk(43757).d)()
  },
  45638: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk.b
    });
    var rk = jk(43696);
    (0, rk.e)()
  },
  44775: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk.h
    });
    var rk = jk(43742);
    (0, rk.d)()
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);