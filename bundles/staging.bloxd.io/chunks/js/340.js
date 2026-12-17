/*! For license information please see a7xjci.340.8837ac5c.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  45792: UU => {
    UU.exports = function(UU) {
      return null != UU && null != UU.constructor && "function" === typeof UU.constructor.isBuffer && UU.constructor.isBuffer(UU)
    }
  },
  45777: (UU, jU, eU) => {
    var nU = eU(45782),
      FU = eU(45790),
      OU = eU(45792);
    eU.g.__TYPEDARRAY_POOL || (eU.g.__TYPEDARRAY_POOL = {
      UINT8: FU([32, 0]),
      UINT16: FU([32, 0]),
      UINT32: FU([32, 0]),
      INT8: FU([32, 0]),
      INT16: FU([32, 0]),
      INT32: FU([32, 0]),
      FLOAT: FU([32, 0]),
      DOUBLE: FU([32, 0]),
      DATA: FU([32, 0]),
      UINT8C: FU([32, 0]),
      BUFFER: FU([32, 0])
    });
    var pU = "undefined" !== typeof Uint8ClampedArray,
      KU = eU.g.__TYPEDARRAY_POOL;
    KU.UINT8C || (KU.UINT8C = FU([32, 0])), KU.BUFFER || (KU.BUFFER = FU([32, 0]));
    var TU = KU.DATA,
      wU = KU.BUFFER;

    function qU(UU) {
      if (UU) {
        var jU = UU.length || UU.byteLength,
          eU = nU.log2(jU);
        TU[eU].push(UU)
      }
    }

    function uU(UU) {
      UU = nU.nextPow2(UU);
      var jU = nU.log2(UU),
        eU = TU[jU];
      return eU.length > 0 ? eU.pop() : new ArrayBuffer(UU)
    }

    function AU(UU) {
      return new Uint8Array(uU(UU), 0, UU)
    }

    function lU(UU) {
      return new Uint16Array(uU(2 * UU), 0, UU)
    }

    function JU(UU) {
      return new Uint32Array(uU(4 * UU), 0, UU)
    }

    function WU(UU) {
      return new Int8Array(uU(UU), 0, UU)
    }

    function aU(UU) {
      return new Int16Array(uU(2 * UU), 0, UU)
    }

    function zU(UU) {
      return new Int32Array(uU(4 * UU), 0, UU)
    }

    function fU(UU) {
      return new Float32Array(uU(4 * UU), 0, UU)
    }

    function tU(UU) {
      return new Float64Array(uU(8 * UU), 0, UU)
    }

    function HU(UU) {
      return pU ? new Uint8ClampedArray(uU(UU), 0, UU) : AU(UU)
    }

    function DU(UU) {
      return new DataView(uU(UU), 0, UU)
    }
    jU.free = function(UU) {
      if (OU(UU)) wU[nU.log2(UU.length)].push(UU);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(UU) && (UU = UU.buffer), !UU) return;
        var jU = UU.length || UU.byteLength,
          eU = 0 | nU.log2(jU);
        TU[eU].push(UU)
      }
    }, jU.freeUint8 = jU.freeUint16 = jU.freeUint32 = jU.freeInt8 = jU.freeInt16 = jU.freeInt32 = jU.freeFloat32 = jU.freeFloat = jU.freeFloat64 = jU.freeDouble = jU.freeUint8Clamped = jU.freeDataView = function(UU) {
      qU(UU.buffer)
    }, jU.freeArrayBuffer = qU, jU.freeBuffer = function(UU) {
      wU[nU.log2(UU.length)].push(UU)
    }, jU.malloc = function(UU, jU) {
      if (void 0 === jU || "arraybuffer" === jU) return uU(UU);
      switch (jU) {
        case "uint8":
          return AU(UU);
        case "uint16":
          return lU(UU);
        case "uint32":
          return JU(UU);
        case "int8":
          return WU(UU);
        case "int16":
          return aU(UU);
        case "int32":
          return zU(UU);
        case "float":
        case "float32":
          return fU(UU);
        case "double":
        case "float64":
          return tU(UU);
        case "uint8_clamped":
          return HU(UU);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return DU(UU);
        default:
          return null
      }
      return null
    }, jU.mallocArrayBuffer = uU, jU.mallocUint8 = AU, jU.mallocUint16 = lU, jU.mallocUint32 = JU, jU.mallocInt8 = WU, jU.mallocInt16 = aU, jU.mallocInt32 = zU, jU.mallocFloat32 = jU.mallocFloat = fU, jU.mallocFloat64 = jU.mallocDouble = tU, jU.mallocUint8Clamped = HU, jU.mallocDataView = DU, jU.clearCache = function() {
      for (var UU = 0; UU < 32; ++UU) KU.UINT8[UU].length = 0, KU.UINT16[UU].length = 0, KU.UINT32[UU].length = 0, KU.INT8[UU].length = 0, KU.INT16[UU].length = 0, KU.INT32[UU].length = 0, KU.FLOAT[UU].length = 0, KU.DOUBLE[UU].length = 0, KU.UINT8C[UU].length = 0, TU[UU].length = 0, wU[UU].length = 0
    }
  },
  45782: (UU, jU) => {
    function eU(UU) {
      var jU = 32;
      return (UU &= -UU) && jU--, 65535 & UU && (jU -= 16), 16711935 & UU && (jU -= 8), 252645135 & UU && (jU -= 4), 858993459 & UU && (jU -= 2), 1431655765 & UU && (jU -= 1), jU
    }
    jU.INT_BITS = 32, jU.INT_MAX = 2147483647, jU.INT_MIN = -1 << 31, jU.sign = function(UU) {
      return (UU > 0) - (UU < 0)
    }, jU.abs = function(UU) {
      var jU = UU >> 31;
      return (UU ^ jU) - jU
    }, jU.min = function(UU, jU) {
      return jU ^ (UU ^ jU) & -(UU < jU)
    }, jU.max = function(UU, jU) {
      return UU ^ (UU ^ jU) & -(UU < jU)
    }, jU.isPow2 = function(UU) {
      return !(UU & UU - 1) && !!UU
    }, jU.log2 = function(UU) {
      var jU, eU;
      return jU = (UU > 65535) << 4, jU |= eU = ((UU >>>= jU) > 255) << 3, jU |= eU = ((UU >>>= eU) > 15) << 2, (jU |= eU = ((UU >>>= eU) > 3) << 1) | (UU >>>= eU) >> 1
    }, jU.log10 = function(UU) {
      return UU >= 1e9 ? 9 : UU >= 1e8 ? 8 : UU >= 1e7 ? 7 : UU >= 1e6 ? 6 : UU >= 1e5 ? 5 : UU >= 1e4 ? 4 : UU >= 1e3 ? 3 : UU >= 100 ? 2 : UU >= 10 ? 1 : 0
    }, jU.popCount = function(UU) {
      return 16843009 * ((UU = (858993459 & (UU -= UU >>> 1 & 1431655765)) + (UU >>> 2 & 858993459)) + (UU >>> 4) & 252645135) >>> 24
    }, jU.countTrailingZeros = eU, jU.nextPow2 = function(UU) {
      return UU += 0 === UU, --UU, UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) + 1
    }, jU.prevPow2 = function(UU) {
      return UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) - (UU >>> 1)
    }, jU.parity = function(UU) {
      return UU ^= UU >>> 16, UU ^= UU >>> 8, UU ^= UU >>> 4, 27030 >>> (UU &= 15) & 1
    };
    var nU = new Array(256);
    ! function(UU) {
      for (var jU = 0; jU < 256; ++jU) {
        var eU = jU,
          nU = jU,
          FU = 7;
        for (eU >>>= 1; eU; eU >>>= 1) nU <<= 1, nU |= 1 & eU, --FU;
        UU[jU] = nU << FU & 255
      }
    }(nU), jU.reverse = function(UU) {
      return nU[255 & UU] << 24 | nU[UU >>> 8 & 255] << 16 | nU[UU >>> 16 & 255] << 8 | nU[UU >>> 24 & 255]
    }, jU.interleave2 = function(UU, jU) {
      return (UU = 1431655765 & ((UU = 858993459 & ((UU = 252645135 & ((UU = 16711935 & ((UU &= 65535) | UU << 8)) | UU << 4)) | UU << 2)) | UU << 1)) | (jU = 1431655765 & ((jU = 858993459 & ((jU = 252645135 & ((jU = 16711935 & ((jU &= 65535) | jU << 8)) | jU << 4)) | jU << 2)) | jU << 1)) << 1
    }, jU.deinterleave2 = function(UU, jU) {
      return (UU = 65535 & ((UU = 16711935 & ((UU = 252645135 & ((UU = 858993459 & ((UU = UU >>> jU & 1431655765) | UU >>> 1)) | UU >>> 2)) | UU >>> 4)) | UU >>> 16)) << 16 >> 16
    }, jU.interleave3 = function(UU, jU, eU) {
      return UU = 1227133513 & ((UU = 3272356035 & ((UU = 251719695 & ((UU = 4278190335 & ((UU &= 1023) | UU << 16)) | UU << 8)) | UU << 4)) | UU << 2), (UU |= (jU = 1227133513 & ((jU = 3272356035 & ((jU = 251719695 & ((jU = 4278190335 & ((jU &= 1023) | jU << 16)) | jU << 8)) | jU << 4)) | jU << 2)) << 1) | (eU = 1227133513 & ((eU = 3272356035 & ((eU = 251719695 & ((eU = 4278190335 & ((eU &= 1023) | eU << 16)) | eU << 8)) | eU << 4)) | eU << 2)) << 2
    }, jU.deinterleave3 = function(UU, jU) {
      return (UU = 1023 & ((UU = 4278190335 & ((UU = 251719695 & ((UU = 3272356035 & ((UU = UU >>> jU & 1227133513) | UU >>> 2)) | UU >>> 4)) | UU >>> 8)) | UU >>> 16)) << 22 >> 22
    }, jU.nextCombination = function(UU) {
      var jU = UU | UU - 1;
      return jU + 1 | (~jU & -~jU) - 1 >>> eU(UU) + 1
    }
  },
  45773: (UU, jU, eU) => {
    UU.exports = function(UU, jU, eU) {
      switch (arguments.length) {
        case 1:
          return nU = [], wU(FU = UU, FU, qU, !0), nU;
        case 2:
          return "function" === typeof jU ? wU(UU, UU, jU, !0) : function(UU, jU) {
            return nU = [], wU(UU, jU, qU, !1), nU
          }(UU, jU);
        case 3:
          return wU(UU, jU, eU, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var FU
    };
    var nU, FU = eU(45777),
      OU = eU(45798),
      pU = eU(45807);

    function KU(UU, jU) {
      for (var eU = 0; eU < UU; ++eU)
        if (!(jU[eU] <= jU[eU + UU])) return !0;
      return !1
    }

    function TU(UU, jU, eU, nU) {
      for (var FU = 0, OU = 0, pU = 0, TU = UU.length; pU < TU; ++pU) {
        var wU = UU[pU];
        if (!KU(jU, wU)) {
          for (var qU = 0; qU < 2 * jU; ++qU) eU[FU++] = wU[qU];
          nU[OU++] = pU
        }
      }
      return OU
    }

    function wU(UU, jU, eU, nU) {
      var KU = UU.length,
        wU = jU.length;
      if (!(KU <= 0 || wU <= 0)) {
        var qU = UU[0].length >>> 1;
        if (!(qU <= 0)) {
          var uU, AU = FU.mallocDouble(2 * qU * KU),
            lU = FU.mallocInt32(KU);
          if ((KU = TU(UU, qU, AU, lU)) > 0) {
            if (1 === qU && nU) OU.init(KU), uU = OU.sweepComplete(qU, eU, 0, KU, AU, lU, 0, KU, AU, lU);
            else {
              var JU = FU.mallocDouble(2 * qU * wU),
                WU = FU.mallocInt32(wU);
              (wU = TU(jU, qU, JU, WU)) > 0 && (OU.init(KU + wU), uU = 1 === qU ? OU.sweepBipartite(qU, eU, 0, KU, AU, lU, 0, wU, JU, WU) : pU(qU, eU, nU, KU, AU, lU, wU, JU, WU), FU.free(JU), FU.free(WU))
            }
            FU.free(AU), FU.free(lU)
          }
          return uU
        }
      }
    }

    function qU(UU, jU) {
      nU.push([UU, jU])
    }
  },
  45814: (UU, jU) => {
    var eU = "d",
      nU = "ax",
      FU = "fp",
      OU = "es",
      pU = "rs",
      KU = "re",
      TU = "rb",
      wU = "bs",
      qU = "be",
      uU = "bb",
      AU = [eU, nU, "vv", pU, KU, TU, "ri", wU, qU, uU, "bi"];

    function lU(UU) {
      var jU = "bruteForce" + (UU ? "Full" : "Partial"),
        nU = [],
        pU = AU.slice();
      UU || pU.splice(3, 0, FU);
      var KU = ["function " + jU + "(" + pU.join() + "){"];

      function TU(jU, FU) {
        var pU = function(UU, jU, nU) {
          var FU = "bruteForce" + (UU ? "Red" : "Blue") + (jU ? "Flip" : "") + (nU ? "Full" : ""),
            pU = ["function ", FU, "(", AU.join(), "){", "var ", OU, "=2*", eU, ";"],
            KU = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            TU = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (nU ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return UU ? pU.push(KU, "Q", ":", TU) : pU.push(TU, "Q", ":", KU), nU ? pU.push("if(y1<x0||x1<y0)continue;") : jU ? pU.push("if(y0<=x0||x1<y0)continue;") : pU.push("if(y0<x0||x1<y0)continue;"), pU.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), jU ? pU.push("yi,xi") : pU.push("xi,yi"), pU.push(");if(rv!==void 0)return rv;}}}"), {
            name: FU,
            code: pU.join("")
          }
        }(jU, FU, UU);
        nU.push(pU.code), KU.push("return " + pU.name + "(" + AU.join() + ");")
      }
      KU.push("if(re-rs>be-bs){"), UU ? (TU(!0, !1), KU.push("}else{"), TU(!1, !1)) : (KU.push("if(fp){"), TU(!0, !0), KU.push("}else{"), TU(!0, !1), KU.push("}}else{if(fp){"), TU(!1, !0), KU.push("}else{"), TU(!1, !1), KU.push("}")), KU.push("}}return " + jU);
      var wU = nU.join("") + KU.join("");
      return new Function(wU)()
    }
    jU.partial = lU(!1), jU.full = lU(!0)
  },
  45807: (UU, jU, eU) => {
    UU.exports = function(UU, jU, eU, OU, qU, XU, oU, EU, BU) {
      ! function(UU, jU) {
        var eU = 8 * FU.log2(jU + 1) * (UU + 1) | 0,
          OU = FU.nextPow2(HU * eU);
        RU.length < OU && (nU.free(RU), RU = nU.mallocInt32(OU));
        var pU = FU.nextPow2(DU * eU);
        LU.length < pU && (nU.free(LU), LU = nU.mallocDouble(pU))
      }(UU, OU + oU);
      var ZU, rU = 0,
        YU = 2 * UU;
      SU(rU++, 0, 0, OU, 0, oU, eU ? 16 : 0, -1 / 0, 1 / 0), eU || SU(rU++, 0, 0, oU, 0, OU, 1, -1 / 0, 1 / 0);
      for (; rU > 0;) {
        var IU = (rU -= 1) * HU,
          GU = RU[IU],
          hU = RU[IU + 1],
          VU = RU[IU + 2],
          yU = RU[IU + 3],
          iU = RU[IU + 4],
          gU = RU[IU + 5],
          QU = rU * DU,
          CU = LU[QU],
          mU = LU[QU + 1],
          kU = 1 & gU,
          sU = !!(16 & gU),
          bU = qU,
          MU = XU,
          xU = EU,
          vU = BU;
        if (kU && (bU = EU, MU = BU, xU = qU, vU = XU), !(2 & gU && hU >= (VU = aU(UU, GU, hU, VU, bU, MU, mU))) && !(4 & gU && (hU = zU(UU, GU, hU, VU, bU, MU, CU)) >= VU)) {
          var PU = VU - hU,
            dU = iU - yU;
          if (sU) {
            if (UU * PU * (PU + dU) < lU) {
              if (void 0 !== (ZU = TU.scanComplete(UU, GU, jU, hU, VU, bU, MU, yU, iU, xU, vU))) return ZU;
              continue
            }
          } else {
            if (UU * Math.min(PU, dU) < uU) {
              if (void 0 !== (ZU = pU(UU, GU, jU, kU, hU, VU, bU, MU, yU, iU, xU, vU))) return ZU;
              continue
            }
            if (UU * PU * dU < AU) {
              if (void 0 !== (ZU = TU.scanBipartite(UU, GU, jU, kU, hU, VU, bU, MU, yU, iU, xU, vU))) return ZU;
              continue
            }
          }
          var Uj = JU(UU, GU, hU, VU, bU, MU, CU, mU);
          if (hU < Uj)
            if (UU * (Uj - hU) < uU) {
              if (void 0 !== (ZU = KU(UU, GU + 1, jU, hU, Uj, bU, MU, yU, iU, xU, vU))) return ZU
            } else if (GU === UU - 2) {
            if (void 0 !== (ZU = kU ? TU.sweepBipartite(UU, jU, yU, iU, xU, vU, hU, Uj, bU, MU) : TU.sweepBipartite(UU, jU, hU, Uj, bU, MU, yU, iU, xU, vU))) return ZU
          } else SU(rU++, GU + 1, hU, Uj, yU, iU, kU, -1 / 0, 1 / 0), SU(rU++, GU + 1, yU, iU, hU, Uj, 1 ^ kU, -1 / 0, 1 / 0);
          if (Uj < VU) {
            var jj = wU(UU, GU, yU, iU, xU, vU),
              ej = xU[YU * jj + GU],
              nj = WU(UU, GU, jj, iU, xU, vU, ej);
            if (nj < iU && SU(rU++, GU, Uj, VU, nj, iU, (4 | kU) + (sU ? 16 : 0), ej, mU), yU < jj && SU(rU++, GU, Uj, VU, yU, jj, (2 | kU) + (sU ? 16 : 0), CU, ej), jj + 1 === nj) {
              if (void 0 !== (ZU = sU ? NU(UU, GU, jU, Uj, VU, bU, MU, jj, xU, vU[jj]) : cU(UU, GU, jU, kU, Uj, VU, bU, MU, jj, xU, vU[jj]))) return ZU
            } else if (jj < nj) {
              var Fj;
              if (sU) {
                if (Uj < (Fj = fU(UU, GU, Uj, VU, bU, MU, ej))) {
                  var Oj = WU(UU, GU, Uj, Fj, bU, MU, ej);
                  if (GU === UU - 2) {
                    if (Uj < Oj && void 0 !== (ZU = TU.sweepComplete(UU, jU, Uj, Oj, bU, MU, jj, nj, xU, vU))) return ZU;
                    if (Oj < Fj && void 0 !== (ZU = TU.sweepBipartite(UU, jU, Oj, Fj, bU, MU, jj, nj, xU, vU))) return ZU
                  } else Uj < Oj && SU(rU++, GU + 1, Uj, Oj, jj, nj, 16, -1 / 0, 1 / 0), Oj < Fj && (SU(rU++, GU + 1, Oj, Fj, jj, nj, 0, -1 / 0, 1 / 0), SU(rU++, GU + 1, jj, nj, Oj, Fj, 1, -1 / 0, 1 / 0))
                }
              } else Uj < (Fj = kU ? tU(UU, GU, Uj, VU, bU, MU, ej) : fU(UU, GU, Uj, VU, bU, MU, ej)) && (GU === UU - 2 ? ZU = kU ? TU.sweepBipartite(UU, jU, jj, nj, xU, vU, Uj, Fj, bU, MU) : TU.sweepBipartite(UU, jU, Uj, Fj, bU, MU, jj, nj, xU, vU) : (SU(rU++, GU + 1, Uj, Fj, jj, nj, kU, -1 / 0, 1 / 0), SU(rU++, GU + 1, jj, nj, Uj, Fj, 1 ^ kU, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var nU = eU(45777),
      FU = eU(45782),
      OU = eU(45814),
      pU = OU.partial,
      KU = OU.full,
      TU = eU(45798),
      wU = eU(45821),
      qU = eU(45825),
      uU = 128,
      AU = 1 << 22,
      lU = 1 << 22,
      JU = qU("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      WU = qU("lo===p0", ["p0"]),
      aU = qU("lo<p0", ["p0"]),
      zU = qU("hi<=p0", ["p0"]),
      fU = qU("lo<=p0&&p0<=hi", ["p0"]),
      tU = qU("lo<p0&&p0<=hi", ["p0"]),
      HU = 6,
      DU = 2,
      RU = nU.mallocInt32(1024),
      LU = nU.mallocDouble(1024);

    function SU(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
      var wU = HU * UU;
      RU[wU] = jU, RU[wU + 1] = eU, RU[wU + 2] = nU, RU[wU + 3] = FU, RU[wU + 4] = OU, RU[wU + 5] = pU;
      var qU = DU * UU;
      LU[qU] = KU, LU[qU + 1] = TU
    }

    function cU(UU, jU, eU, nU, FU, OU, pU, KU, TU, wU, qU) {
      var uU = 2 * UU,
        AU = TU * uU,
        lU = wU[AU + jU];
      UU: for (var JU = FU, WU = FU * uU; JU < OU; ++JU, WU += uU) {
        var aU = pU[WU + jU],
          zU = pU[WU + jU + UU];
        if (!(lU < aU || zU < lU) && (!nU || lU !== aU)) {
          for (var fU, tU = KU[JU], HU = jU + 1; HU < UU; ++HU) {
            aU = pU[WU + HU], zU = pU[WU + HU + UU];
            var DU = wU[AU + HU],
              RU = wU[AU + HU + UU];
            if (zU < DU || RU < aU) continue UU
          }
          if (void 0 !== (fU = nU ? eU(qU, tU) : eU(tU, qU))) return fU
        }
      }
    }

    function NU(UU, jU, eU, nU, FU, OU, pU, KU, TU, wU) {
      var qU = 2 * UU,
        uU = KU * qU,
        AU = TU[uU + jU];
      UU: for (var lU = nU, JU = nU * qU; lU < FU; ++lU, JU += qU) {
        var WU = pU[lU];
        if (WU !== wU) {
          var aU = OU[JU + jU],
            zU = OU[JU + jU + UU];
          if (!(AU < aU || zU < AU)) {
            for (var fU = jU + 1; fU < UU; ++fU) {
              aU = OU[JU + fU], zU = OU[JU + fU + UU];
              var tU = TU[uU + fU],
                HU = TU[uU + fU + UU];
              if (zU < tU || HU < aU) continue UU
            }
            var DU = eU(WU, wU);
            if (void 0 !== DU) return DU
          }
        }
      }
    }
  },
  45821: (UU, jU, eU) => {
    UU.exports = function(UU, jU, eU, pU, KU, TU) {
      if (pU <= eU + 1) return eU;
      var wU = eU,
        qU = pU,
        uU = pU + eU >>> 1,
        AU = 2 * UU,
        lU = uU,
        JU = KU[AU * uU + jU];
      for (; wU < qU;) {
        if (qU - wU < FU) {
          OU(UU, jU, wU, qU, KU, TU), JU = KU[AU * uU + jU];
          break
        }
        var WU = qU - wU,
          aU = Math.random() * WU + wU | 0,
          zU = KU[AU * aU + jU],
          fU = Math.random() * WU + wU | 0,
          tU = KU[AU * fU + jU],
          HU = Math.random() * WU + wU | 0,
          DU = KU[AU * HU + jU];
        zU <= tU ? DU >= tU ? (lU = fU, JU = tU) : zU >= DU ? (lU = aU, JU = zU) : (lU = HU, JU = DU) : tU >= DU ? (lU = fU, JU = tU) : DU >= zU ? (lU = aU, JU = zU) : (lU = HU, JU = DU);
        for (var RU = AU * (qU - 1), LU = AU * lU, SU = 0; SU < AU; ++SU, ++RU, ++LU) {
          var cU = KU[RU];
          KU[RU] = KU[LU], KU[LU] = cU
        }
        var NU = TU[qU - 1];
        TU[qU - 1] = TU[lU], TU[lU] = NU;
        for (RU = AU * (qU - 1), LU = AU * (lU = nU(UU, jU, wU, qU - 1, KU, TU, JU)), SU = 0; SU < AU; ++SU, ++RU, ++LU) {
          cU = KU[RU];
          KU[RU] = KU[LU], KU[LU] = cU
        }
        NU = TU[qU - 1];
        if (TU[qU - 1] = TU[lU], TU[lU] = NU, uU < lU) {
          for (qU = lU - 1; wU < qU && KU[AU * (qU - 1) + jU] === JU;) qU -= 1;
          qU += 1
        } else {
          if (!(lU < uU)) break;
          for (wU = lU + 1; wU < qU && KU[AU * wU + jU] === JU;) wU += 1
        }
      }
      return nU(UU, jU, eU, uU, KU, TU, KU[AU * uU + jU])
    };
    var nU = eU(45825)("lo<p0", ["p0"]),
      FU = 8;

    function OU(UU, jU, eU, nU, FU, OU) {
      for (var pU = 2 * UU, KU = pU * (eU + 1) + jU, TU = eU + 1; TU < nU; ++TU, KU += pU)
        for (var wU = FU[KU], qU = TU, uU = pU * (TU - 1); qU > eU && FU[uU + jU] > wU; --qU, uU -= pU) {
          for (var AU = uU, lU = uU + pU, JU = 0; JU < pU; ++JU, ++AU, ++lU) {
            var WU = FU[AU];
            FU[AU] = FU[lU], FU[lU] = WU
          }
          var aU = OU[qU];
          OU[qU] = OU[qU - 1], OU[qU - 1] = aU
        }
    }
  },
  45825: UU => {
    UU.exports = function(UU, eU) {
      var nU = "abcdef".split("").concat(eU),
        FU = [];
      UU.indexOf("lo") >= 0 && FU.push("lo=e[k+n]");
      UU.indexOf("hi") >= 0 && FU.push("hi=e[k+o]");
      return nU.push(jU.replace("_", FU.join()).replace("$", UU)), Function.apply(void 0, nU)
    };
    var jU = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  45802: UU => {
    UU.exports = function(UU, nU) {
      nU <= 4 * jU ? eU(0, nU - 1, UU) : wU(0, nU - 1, UU)
    };
    var jU = 32;

    function eU(UU, jU, eU) {
      for (var nU = 2 * (UU + 1), FU = UU + 1; FU <= jU; ++FU) {
        for (var OU = eU[nU++], pU = eU[nU++], KU = FU, TU = nU - 2; KU-- > UU;) {
          var wU = eU[TU - 2],
            qU = eU[TU - 1];
          if (wU < OU) break;
          if (wU === OU && qU < pU) break;
          eU[TU] = wU, eU[TU + 1] = qU, TU -= 2
        }
        eU[TU] = OU, eU[TU + 1] = pU
      }
    }

    function nU(UU, jU, eU) {
      jU *= 2;
      var nU = eU[UU *= 2],
        FU = eU[UU + 1];
      eU[UU] = eU[jU], eU[UU + 1] = eU[jU + 1], eU[jU] = nU, eU[jU + 1] = FU
    }

    function FU(UU, jU, eU) {
      jU *= 2, eU[UU *= 2] = eU[jU], eU[UU + 1] = eU[jU + 1]
    }

    function OU(UU, jU, eU, nU) {
      jU *= 2, eU *= 2;
      var FU = nU[UU *= 2],
        OU = nU[UU + 1];
      nU[UU] = nU[jU], nU[UU + 1] = nU[jU + 1], nU[jU] = nU[eU], nU[jU + 1] = nU[eU + 1], nU[eU] = FU, nU[eU + 1] = OU
    }

    function pU(UU, jU, eU, nU, FU) {
      jU *= 2, FU[UU *= 2] = FU[jU], FU[jU] = eU, FU[UU + 1] = FU[jU + 1], FU[jU + 1] = nU
    }

    function KU(UU, jU, eU) {
      jU *= 2;
      var nU = eU[UU *= 2],
        FU = eU[jU];
      return !(nU < FU) && (nU !== FU || eU[UU + 1] > eU[jU + 1])
    }

    function TU(UU, jU, eU, nU) {
      var FU = nU[UU *= 2];
      return FU < jU || FU === jU && nU[UU + 1] < eU
    }

    function wU(UU, qU, uU) {
      var AU = (qU - UU + 1) / 6 | 0,
        lU = UU + AU,
        JU = qU - AU,
        WU = UU + qU >> 1,
        aU = WU - AU,
        zU = WU + AU,
        fU = lU,
        tU = aU,
        HU = WU,
        DU = zU,
        RU = JU,
        LU = UU + 1,
        SU = qU - 1,
        cU = 0;
      KU(fU, tU, uU) && (cU = fU, fU = tU, tU = cU), KU(DU, RU, uU) && (cU = DU, DU = RU, RU = cU), KU(fU, HU, uU) && (cU = fU, fU = HU, HU = cU), KU(tU, HU, uU) && (cU = tU, tU = HU, HU = cU), KU(fU, DU, uU) && (cU = fU, fU = DU, DU = cU), KU(HU, DU, uU) && (cU = HU, HU = DU, DU = cU), KU(tU, RU, uU) && (cU = tU, tU = RU, RU = cU), KU(tU, HU, uU) && (cU = tU, tU = HU, HU = cU), KU(DU, RU, uU) && (cU = DU, DU = RU, RU = cU);
      for (var NU = uU[2 * tU], XU = uU[2 * tU + 1], oU = uU[2 * DU], EU = uU[2 * DU + 1], BU = 2 * fU, ZU = 2 * HU, rU = 2 * RU, YU = 2 * lU, IU = 2 * WU, GU = 2 * JU, hU = 0; hU < 2; ++hU) {
        var VU = uU[BU + hU],
          yU = uU[ZU + hU],
          iU = uU[rU + hU];
        uU[YU + hU] = VU, uU[IU + hU] = yU, uU[GU + hU] = iU
      }
      FU(aU, UU, uU), FU(zU, qU, uU);
      for (var gU = LU; gU <= SU; ++gU)
        if (TU(gU, NU, XU, uU)) gU !== LU && nU(gU, LU, uU), ++LU;
        else if (!TU(gU, oU, EU, uU))
        for (;;) {
          if (TU(SU, oU, EU, uU)) {
            TU(SU, NU, XU, uU) ? (OU(gU, LU, SU, uU), ++LU, --SU) : (nU(gU, SU, uU), --SU);
            break
          }
          if (--SU < gU) break
        }
      pU(UU, LU - 1, NU, XU, uU), pU(qU, SU + 1, oU, EU, uU), LU - 2 - UU <= jU ? eU(UU, LU - 2, uU) : wU(UU, LU - 2, uU), qU - (SU + 2) <= jU ? eU(SU + 2, qU, uU) : wU(SU + 2, qU, uU), SU - LU <= jU ? eU(LU, SU, uU) : wU(LU, SU, uU)
    }
  },
  45798: (UU, jU, eU) => {
    UU.exports = {
      init: function(UU) {
        var jU = FU.nextPow2(UU);
        TU.length < jU && (nU.free(TU), TU = nU.mallocInt32(jU));
        wU.length < jU && (nU.free(wU), wU = nU.mallocInt32(jU));
        qU.length < jU && (nU.free(qU), qU = nU.mallocInt32(jU));
        uU.length < jU && (nU.free(uU), uU = nU.mallocInt32(jU));
        AU.length < jU && (nU.free(AU), AU = nU.mallocInt32(jU));
        lU.length < jU && (nU.free(lU), lU = nU.mallocInt32(jU));
        var eU = 8 * jU;
        JU.length < eU && (nU.free(JU), JU = nU.mallocDouble(eU))
      },
      sweepBipartite: function(UU, jU, eU, nU, FU, KU, AU, lU, zU, fU) {
        for (var tU = 0, HU = 2 * UU, DU = UU - 1, RU = HU - 1, LU = eU; LU < nU; ++LU) {
          var SU = KU[LU],
            cU = HU * LU;
          JU[tU++] = FU[cU + DU], JU[tU++] = -(SU + 1), JU[tU++] = FU[cU + RU], JU[tU++] = SU
        }
        for (LU = AU; LU < lU; ++LU) {
          SU = fU[LU] + pU;
          var NU = HU * LU;
          JU[tU++] = zU[NU + DU], JU[tU++] = -SU, JU[tU++] = zU[NU + RU], JU[tU++] = SU
        }
        var XU = tU >>> 1;
        OU(JU, XU);
        var oU = 0,
          EU = 0;
        for (LU = 0; LU < XU; ++LU) {
          var BU = 0 | JU[2 * LU + 1];
          if (BU >= pU) WU(qU, uU, EU--, BU = BU - pU | 0);
          else if (BU >= 0) WU(TU, wU, oU--, BU);
          else if (BU <= -pU) {
            BU = -BU - pU | 0;
            for (var ZU = 0; ZU < oU; ++ZU) {
              if (void 0 !== (rU = jU(TU[ZU], BU))) return rU
            }
            aU(qU, uU, EU++, BU)
          } else {
            BU = -BU - 1 | 0;
            for (ZU = 0; ZU < EU; ++ZU) {
              var rU;
              if (void 0 !== (rU = jU(BU, qU[ZU]))) return rU
            }
            aU(TU, wU, oU++, BU)
          }
        }
      },
      sweepComplete: function(UU, jU, eU, nU, FU, pU, KU, zU, fU, tU) {
        for (var HU = 0, DU = 2 * UU, RU = UU - 1, LU = DU - 1, SU = eU; SU < nU; ++SU) {
          var cU = pU[SU] + 1 << 1,
            NU = DU * SU;
          JU[HU++] = FU[NU + RU], JU[HU++] = -cU, JU[HU++] = FU[NU + LU], JU[HU++] = cU
        }
        for (SU = KU; SU < zU; ++SU) {
          cU = tU[SU] + 1 << 1;
          var XU = DU * SU;
          JU[HU++] = fU[XU + RU], JU[HU++] = 1 | -cU, JU[HU++] = fU[XU + LU], JU[HU++] = 1 | cU
        }
        var oU = HU >>> 1;
        OU(JU, oU);
        var EU = 0,
          BU = 0,
          ZU = 0;
        for (SU = 0; SU < oU; ++SU) {
          var rU = 0 | JU[2 * SU + 1],
            YU = 1 & rU;
          if (SU < oU - 1 && rU >> 1 === JU[2 * SU + 3] >> 1 && (YU = 2, SU += 1), rU < 0) {
            for (var IU = -(rU >> 1) - 1, GU = 0; GU < ZU; ++GU) {
              if (void 0 !== (hU = jU(AU[GU], IU))) return hU
            }
            if (0 !== YU)
              for (GU = 0; GU < EU; ++GU) {
                if (void 0 !== (hU = jU(TU[GU], IU))) return hU
              }
            if (1 !== YU)
              for (GU = 0; GU < BU; ++GU) {
                var hU;
                if (void 0 !== (hU = jU(qU[GU], IU))) return hU
              }
            0 === YU ? aU(TU, wU, EU++, IU) : 1 === YU ? aU(qU, uU, BU++, IU) : 2 === YU && aU(AU, lU, ZU++, IU)
          } else {
            IU = (rU >> 1) - 1;
            0 === YU ? WU(TU, wU, EU--, IU) : 1 === YU ? WU(qU, uU, BU--, IU) : 2 === YU && WU(AU, lU, ZU--, IU)
          }
        }
      },
      scanBipartite: function(UU, jU, eU, nU, FU, KU, qU, uU, AU, lU, zU, fU) {
        var tU = 0,
          HU = 2 * UU,
          DU = jU,
          RU = jU + UU,
          LU = 1,
          SU = 1;
        nU ? SU = pU : LU = pU;
        for (var cU = FU; cU < KU; ++cU) {
          var NU = cU + LU,
            XU = HU * cU;
          JU[tU++] = qU[XU + DU], JU[tU++] = -NU, JU[tU++] = qU[XU + RU], JU[tU++] = NU
        }
        for (cU = AU; cU < lU; ++cU) {
          NU = cU + SU;
          var oU = HU * cU;
          JU[tU++] = zU[oU + DU], JU[tU++] = -NU
        }
        var EU = tU >>> 1;
        OU(JU, EU);
        var BU = 0;
        for (cU = 0; cU < EU; ++cU) {
          var ZU = 0 | JU[2 * cU + 1];
          if (ZU < 0) {
            var rU = !1;
            if ((NU = -ZU) >= pU ? (rU = !nU, NU -= pU) : (rU = !!nU, NU -= 1), rU) aU(TU, wU, BU++, NU);
            else {
              var YU = fU[NU],
                IU = HU * NU,
                GU = zU[IU + jU + 1],
                hU = zU[IU + jU + 1 + UU];
              UU: for (var VU = 0; VU < BU; ++VU) {
                var yU = TU[VU],
                  iU = HU * yU;
                if (!(hU < qU[iU + jU + 1] || qU[iU + jU + 1 + UU] < GU)) {
                  for (var gU = jU + 2; gU < UU; ++gU)
                    if (zU[IU + gU + UU] < qU[iU + gU] || qU[iU + gU + UU] < zU[IU + gU]) continue UU;
                  var QU, CU = uU[yU];
                  if (void 0 !== (QU = nU ? eU(YU, CU) : eU(CU, YU))) return QU
                }
              }
            }
          } else WU(TU, wU, BU--, ZU - LU)
        }
      },
      scanComplete: function(UU, jU, eU, nU, FU, KU, wU, qU, uU, AU, lU) {
        for (var WU = 0, aU = 2 * UU, zU = jU, fU = jU + UU, tU = nU; tU < FU; ++tU) {
          var HU = tU + pU,
            DU = aU * tU;
          JU[WU++] = KU[DU + zU], JU[WU++] = -HU, JU[WU++] = KU[DU + fU], JU[WU++] = HU
        }
        for (tU = qU; tU < uU; ++tU) {
          HU = tU + 1;
          var RU = aU * tU;
          JU[WU++] = AU[RU + zU], JU[WU++] = -HU
        }
        var LU = WU >>> 1;
        OU(JU, LU);
        var SU = 0;
        for (tU = 0; tU < LU; ++tU) {
          var cU = 0 | JU[2 * tU + 1];
          if (cU < 0) {
            if ((HU = -cU) >= pU) TU[SU++] = HU - pU;
            else {
              var NU = lU[HU -= 1],
                XU = aU * HU,
                oU = AU[XU + jU + 1],
                EU = AU[XU + jU + 1 + UU];
              UU: for (var BU = 0; BU < SU; ++BU) {
                var ZU = TU[BU],
                  rU = wU[ZU];
                if (rU === NU) break;
                var YU = aU * ZU;
                if (!(EU < KU[YU + jU + 1] || KU[YU + jU + 1 + UU] < oU)) {
                  for (var IU = jU + 2; IU < UU; ++IU)
                    if (AU[XU + IU + UU] < KU[YU + IU] || KU[YU + IU + UU] < AU[XU + IU]) continue UU;
                  var GU = eU(rU, NU);
                  if (void 0 !== GU) return GU
                }
              }
            }
          } else {
            for (HU = cU - pU, BU = SU - 1; BU >= 0; --BU)
              if (TU[BU] === HU) {
                for (IU = BU + 1; IU < SU; ++IU) TU[IU - 1] = TU[IU];
                break
              }-- SU
          }
        }
      }
    };
    var nU = eU(45777),
      FU = eU(45782),
      OU = eU(45802),
      pU = 1 << 28,
      KU = 1024,
      TU = nU.mallocInt32(KU),
      wU = nU.mallocInt32(KU),
      qU = nU.mallocInt32(KU),
      uU = nU.mallocInt32(KU),
      AU = nU.mallocInt32(KU),
      lU = nU.mallocInt32(KU),
      JU = nU.mallocDouble(8192);

    function WU(UU, jU, eU, nU) {
      var FU = jU[nU],
        OU = UU[eU - 1];
      UU[FU] = OU, jU[OU] = FU
    }

    function aU(UU, jU, eU, nU) {
      UU[eU] = nU, jU[nU] = eU
    }
  },
  45790: UU => {
    function jU(UU, eU, nU) {
      var FU = 0 | UU[nU];
      if (FU <= 0) return [];
      var OU, pU = new Array(FU);
      if (nU === UU.length - 1)
        for (OU = 0; OU < FU; ++OU) pU[OU] = eU;
      else
        for (OU = 0; OU < FU; ++OU) pU[OU] = jU(UU, eU, nU + 1);
      return pU
    }
    UU.exports = function(UU, eU) {
      switch ("undefined" === typeof eU && (eU = 0), typeof UU) {
        case "number":
          if (UU > 0) return function(UU, jU) {
            var eU, nU;
            for (eU = new Array(UU), nU = 0; nU < UU; ++nU) eU[nU] = jU;
            return eU
          }(0 | UU, eU);
          break;
        case "object":
          if ("number" === typeof UU.length) return jU(UU, eU, 0)
      }
      return []
    }
  },
  45739: (UU, jU, eU) => {
    UU.exports = function() {
      var UU = this;
      this.components = {}, this.comps = this.components;
      var jU = this.components,
        eU = 1,
        FU = {},
        OU = [],
        pU = [],
        KU = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function TU(UU, eU) {
        var nU = jU[eU],
          OU = FU[eU],
          pU = OU.hash[UU];
        pU && (OU.remove(UU), nU.rY && (nU.multi ? (pU.forEach((jU => {
          jU && nU.rY(UU, jU)
        })), pU.length = 0) : nU.rY(UU, pU)), KU.removals.push(OU), wU())
      }

      function wU() {
        KU.timeout || (KU.timeout = !0, setTimeout(qU, 1))
      }

      function qU() {
        KU.timeout = !1, uU()
      }

      function uU() {
        KU.multiComps.length && function(UU) {
          for (var jU = 0; jU < UU.length; jU++) {
            var {
              entID: eU,
              data: nU
            } = UU[jU], FU = nU.hash[eU];
            if (FU) {
              for (var OU = 0; OU < FU.length; OU++) FU[OU] || (FU.splice(OU, 1), OU--);
              0 === FU.length && (nU.remove(eU), KU.removals.push(nU))
            }
          }
          UU.length = 0
        }(KU.multiComps), KU.removals.length && function(UU) {
          for (var jU = 0; jU < UU.length; jU++) {
            UU[jU].flush()
          }
          UU.length = 0
        }(KU.removals)
      }
      this.qFU = FU, this._systems = OU, this._renderSystems = pU, this.AFU = function(jU) {
        var nU = eU++;
        return Array.isArray(jU) && jU.forEach((jU => UU.T_(nU, jU))), nU
      }, this.deleteEntity = function(jU) {
        return Object.keys(FU).forEach((UU => {
          FU[UU].hash[jU] && TU(jU, UU)
        })), UU
      }, this.uFU = function(UU) {
        if (!UU) throw new Error("Missing component definition");
        var eU = UU.name;
        if (!eU) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof eU) throw new Error("Component name must be a string.");
        if ("" === eU) throw new Error("Component name must be a non-empty string.");
        if (FU[eU]) throw new Error(`Component ${eU} already exists.`);
        var KU = {};
        return KU.name = eU, KU.multi = !!UU.multi, KU.order = isNaN(UU.order) ? 99 : UU.order, KU.stateConstructor = UU.stateConstructor || null, KU.state = UU.state || {}, KU.dN = UU.dN || null, KU.rY = UU.rY || null, KU.system = UU.system || null, KU.pE = UU.pE || null, jU[eU] = KU, FU[eU] = new nU, FU[eU]._pendingMultiCleanup = !1, FU[eU]._multiCleanupIDs = KU.multi ? [] : null, KU.system && (OU.push(eU), OU.sort(((UU, eU) => jU[UU].order - jU[eU].order))), KU.pE && (pU.push(eU), pU.sort(((UU, eU) => jU[UU].order - jU[eU].order))), eU
      }, this.overwriteComponent = function(UU, eU) {
        var nU = jU[UU];
        if (!nU) throw new Error(`Unknown component: ${UU}`);
        if (!eU) throw new Error("Missing component definition");
        if (nU.name !== eU.name) throw new Error("Overwriting component must use the same name property.");
        var KU = {};
        KU.name = UU, KU.multi = !!eU.multi, KU.order = isNaN(eU.order) ? 99 : eU.order, KU.state = eU.state || {}, KU.dN = eU.dN || null, KU.rY = eU.rY || null, KU.system = eU.system || null, KU.pE = eU.pE || null, jU[UU] = KU, FU[UU]._pendingMultiCleanup = !1, FU[UU]._multiCleanupIDs = KU.multi ? [] : null;
        var TU = OU.indexOf(UU);
        KU.system && TU < 0 && OU.push(UU), !KU.system && TU >= 0 && OU.splice(TU, 1), OU.sort(((UU, eU) => jU[UU].order - jU[eU].order));
        var wU = pU.indexOf(UU);
        KU.pE && wU < 0 && pU.push(UU), !KU.pE && wU >= 0 && pU.splice(wU, 1), pU.sort(((UU, eU) => jU[UU].order - jU[eU].order));
        var qU = KU.state;
        return this.JFU(UU).forEach((UU => {
          for (var jU in qU) jU in UU || (UU[jU] = qU[jU]);
          KU.dN && KU.dN(UU.WFU, UU)
        })), UU
      }, this.deleteComponent = function(eU) {
        var nU = FU[eU];
        if (!nU) throw new Error(`Unknown component: ${eU}`);
        nU.flush(), nU.list.forEach((UU => {
          UU && TU(UU.WFU || UU[0].WFU, eU)
        }));
        var KU = OU.indexOf(eU),
          wU = pU.indexOf(eU);
        return KU > -1 && OU.splice(KU, 1), wU > -1 && pU.splice(wU, 1), FU[eU].dispose(), delete FU[eU], delete jU[eU], UU
      }, this.T_ = function(UU, eU, nU) {
        var OU, pU = jU[eU],
          KU = FU[eU];
        if (!KU) throw new Error(`Unknown component: ${eU}.`);
        if (KU.hash[UU] && !pU.multi) throw new Error(`Entity ${UU} already has component: ${eU}.`);
        if (pU.stateConstructor) {
          if (!(OU = new pU.stateConstructor).hasOwnProperty("WFU")) throw new Error(`Component ${pU.name} stateConstructor type does not have property __id`);
          Object.assign(OU, pU.state, nU)
        } else OU = {
          WFU: UU,
          ...pU.state,
          ...nU
        };
        if (OU.WFU = UU, pU.multi) {
          var TU = KU.hash[UU];
          TU || (TU = [], KU.add(UU, TU)), TU.push(OU)
        } else KU.add(UU, OU);
        return pU.dN && pU.dN(UU, OU), this
      }, this.aFU = function(UU, jU) {
        var eU = FU[jU];
        if (!eU) throw new Error(`Unknown component: ${jU}.`);
        return !!eU.hash[UU]
      }, this.lFU = function(jU, eU) {
        if (!FU[eU]) throw new Error(`Unknown component: ${eU}.`);
        return TU(jU, eU), UU
      }, this.getState = function(UU, jU) {
        var eU = FU[jU];
        if (!eU) throw new Error(`Unknown component: ${jU}.`);
        return eU.hash[UU]
      }, this.JFU = function(UU) {
        var jU = FU[UU];
        if (!jU) throw new Error(`Unknown component: ${UU}.`);
        return uU(), jU.list
      }, this.zFU = function(UU) {
        if (!FU[UU]) throw new Error(`Unknown component: ${UU}.`);
        var jU = FU[UU].hash;
        return UU => jU[UU]
      }, this.fFU = function(UU) {
        if (!FU[UU]) throw new Error(`Unknown component: ${UU}.`);
        var jU = FU[UU].hash;
        return UU => !!jU[UU]
      }, this.yu = function(eU) {
        uU();
        for (var nU = 0; nU < OU.length; nU++) {
          var pU = OU[nU],
            KU = jU[pU],
            TU = FU[pU];
          KU.system(eU, TU.list), uU()
        }
        return UU
      }, this.render = function(eU) {
        uU();
        for (var nU = 0; nU < pU.length; nU++) {
          var OU = pU[nU],
            KU = jU[OU],
            TU = FU[OU];
          KU.pE(eU, TU.list), uU()
        }
        return UU
      }, this.removeMultiComponent = function(eU, nU, OU) {
        var pU = jU[nU],
          TU = FU[nU];
        if (!TU) throw new Error(`Unknown component: ${nU}.`);
        if (!pU.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(UU, jU, eU, nU) {
          var FU = eU.hash[UU];
          if (FU) {
            var OU = FU[nU];
            OU && (FU[nU] = null, jU.rY && jU.rY(UU, OU), KU.multiComps.push({
              entID: UU,
              data: eU
            }), wU())
          }
        }(eU, pU, TU, OU), UU
      }
    };
    var nU = eU(45745)
  },
  45745: UU => {
    function jU(UU, jU) {
      var eU = UU._map[jU];
      if (delete UU.hash[jU], delete UU._map[jU], eU === UU.list.length - 1) UU.list.pop(), UU._idList.pop();
      else {
        var nU = UU.list.pop();
        UU.list[eU] = nU;
        var FU = UU._idList.pop();
        UU._idList[eU] = FU, UU._map[FU] = eU
      }
    }
    UU.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(UU, jU) {
        if ("number" === typeof this._map[UU]) {
          var eU = this._map[UU];
          this.hash[UU] = jU, this.list[eU] = jU, this._idList[eU] = UU
        } else this._map[UU] = this.list.length, this.hash[UU] = jU, this.list.push(jU), this._idList.push(UU)
      }
      remove(UU) {
        var jU = this._map[UU];
        this.hash[UU] = null, this.list[jU] = null, this._pendingRemovals.push(UU)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var UU = 0; UU < this._pendingRemovals.length; UU++) {
          var eU = this._pendingRemovals[UU];
          null === this.hash[eU] && jU(this, eU)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  45695: UU => {
    UU.exports = function(UU) {
      for (var jU = new Array(UU), eU = 0; eU < UU; ++eU) jU[eU] = eU;
      return jU
    }
  },
  45704: UU => {
    function jU(UU) {
      return !!UU.constructor && "function" === typeof UU.constructor.isBuffer && UU.constructor.isBuffer(UU)
    }
    UU.exports = function(UU) {
      return null != UU && (jU(UU) || function(UU) {
        return "function" === typeof UU.readFloatLE && "function" === typeof UU.slice && jU(UU.slice(0, 0))
      }(UU) || !!UU._isBuffer)
    }
  },
  45881: (UU, jU, eU) => {
    UU = eU.nmd(UU);
    var nU = "__lodash_hash_undefined__",
      FU = 9007199254740991,
      OU = "[object Arguments]",
      pU = "[object Boolean]",
      KU = "[object Date]",
      TU = "[object Function]",
      wU = "[object GeneratorFunction]",
      qU = "[object Map]",
      uU = "[object Number]",
      AU = "[object Object]",
      lU = "[object Promise]",
      JU = "[object RegExp]",
      WU = "[object Set]",
      aU = "[object String]",
      zU = "[object Symbol]",
      fU = "[object WeakMap]",
      tU = "[object ArrayBuffer]",
      HU = "[object DataView]",
      DU = "[object Float32Array]",
      RU = "[object Float64Array]",
      LU = "[object Int8Array]",
      SU = "[object Int16Array]",
      cU = "[object Int32Array]",
      NU = "[object Uint8Array]",
      XU = "[object Uint8ClampedArray]",
      oU = "[object Uint16Array]",
      EU = "[object Uint32Array]",
      BU = /\w*$/,
      ZU = /^\[object .+?Constructor\]$/,
      rU = /^(?:0|[1-9]\d*)$/,
      YU = {};
    YU[OU] = YU["[object Array]"] = YU[tU] = YU[HU] = YU[pU] = YU[KU] = YU[DU] = YU[RU] = YU[LU] = YU[SU] = YU[cU] = YU[qU] = YU[uU] = YU[AU] = YU[JU] = YU[WU] = YU[aU] = YU[zU] = YU[NU] = YU[XU] = YU[oU] = YU[EU] = !0, YU["[object Error]"] = YU[TU] = YU[fU] = !1;
    var IU = "object" == typeof eU.g && eU.g && eU.g.Object === Object && eU.g,
      GU = "object" == typeof self && self && self.Object === Object && self,
      hU = IU || GU || Function("return this")(),
      VU = jU && !jU.nodeType && jU,
      yU = VU && UU && !UU.nodeType && UU,
      iU = yU && yU.exports === VU;

    function gU(UU, jU) {
      return UU.set(jU[0], jU[1]), UU
    }

    function QU(UU, jU) {
      return UU.add(jU), UU
    }

    function CU(UU, jU, eU, nU) {
      var FU = -1,
        OU = UU ? UU.length : 0;
      for (nU && OU && (eU = UU[++FU]); ++FU < OU;) eU = jU(eU, UU[FU], FU, UU);
      return eU
    }

    function mU(UU) {
      var jU = !1;
      if (null != UU && "function" != typeof UU.toString) try {
        jU = !!(UU + "")
      } catch (eU) {}
      return jU
    }

    function kU(UU) {
      var jU = -1,
        eU = Array(UU.size);
      return UU.forEach((function(UU, nU) {
        eU[++jU] = [nU, UU]
      })), eU
    }

    function sU(UU, jU) {
      return function(eU) {
        return UU(jU(eU))
      }
    }

    function bU(UU) {
      var jU = -1,
        eU = Array(UU.size);
      return UU.forEach((function(UU) {
        eU[++jU] = UU
      })), eU
    }
    var MU = Array.prototype,
      xU = Function.prototype,
      vU = Object.prototype,
      PU = hU["__core-js_shared__"],
      dU = function() {
        var UU = /[^.]+$/.exec(PU && PU.keys && PU.keys.IE_PROTO || "");
        return UU ? "Symbol(src)_1." + UU : ""
      }(),
      Uj = xU.toString,
      jj = vU.hasOwnProperty,
      ej = vU.toString,
      nj = RegExp("^" + Uj.call(jj).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      Fj = iU ? hU.lu : void 0,
      Oj = hU.Symbol,
      pj = hU.Uint8Array,
      Kj = sU(Object.getPrototypeOf, Object),
      Tj = Object.create,
      wj = vU.propertyIsEnumerable,
      qj = MU.splice,
      uj = Object.getOwnPropertySymbols,
      Aj = Fj ? Fj.isBuffer : void 0,
      lj = sU(Object.keys, Object),
      Jj = ij(hU, "DataView"),
      Wj = ij(hU, "Map"),
      aj = ij(hU, "Promise"),
      zj = ij(hU, "Set"),
      fj = ij(hU, "WeakMap"),
      tj = ij(Object, "create"),
      Hj = kj(Jj),
      Dj = kj(Wj),
      Rj = kj(aj),
      Lj = kj(zj),
      Sj = kj(fj),
      cj = Oj ? Oj.prototype : void 0,
      Nj = cj ? cj.valueOf : void 0;

    function Xj(UU) {
      var jU = -1,
        eU = UU ? UU.length : 0;
      for (this.clear(); ++jU < eU;) {
        var nU = UU[jU];
        this.set(nU[0], nU[1])
      }
    }

    function oj(UU) {
      var jU = -1,
        eU = UU ? UU.length : 0;
      for (this.clear(); ++jU < eU;) {
        var nU = UU[jU];
        this.set(nU[0], nU[1])
      }
    }

    function Ej(UU) {
      var jU = -1,
        eU = UU ? UU.length : 0;
      for (this.clear(); ++jU < eU;) {
        var nU = UU[jU];
        this.set(nU[0], nU[1])
      }
    }

    function Bj(UU) {
      this.__data__ = new oj(UU)
    }

    function Zj(UU, jU) {
      var eU = bj(UU) || function(UU) {
          return function(UU) {
            return function(UU) {
              return !!UU && "object" == typeof UU
            }(UU) && Mj(UU)
          }(UU) && jj.call(UU, "callee") && (!wj.call(UU, "callee") || ej.call(UU) == OU)
        }(UU) ? function(UU, jU) {
          for (var eU = -1, nU = Array(UU); ++eU < UU;) nU[eU] = jU(eU);
          return nU
        }(UU.length, String) : [],
        nU = eU.length,
        FU = !!nU;
      for (var pU in UU) !jU && !jj.call(UU, pU) || FU && ("length" == pU || Cj(pU, nU)) || eU.push(pU);
      return eU
    }

    function rj(UU, jU, eU) {
      var nU = UU[jU];
      jj.call(UU, jU) && sj(nU, eU) && (void 0 !== eU || jU in UU) || (UU[jU] = eU)
    }

    function Yj(UU, jU) {
      for (var eU = UU.length; eU--;)
        if (sj(UU[eU][0], jU)) return eU;
      return -1
    }

    function Ij(UU, jU, eU, nU, FU, lU, fU) {
      var ZU;
      if (nU && (ZU = lU ? nU(UU, FU, lU, fU) : nU(UU)), void 0 !== ZU) return ZU;
      if (!Pj(UU)) return UU;
      var rU = bj(UU);
      if (rU) {
        if (ZU = function(UU) {
            var jU = UU.length,
              eU = UU.constructor(jU);
            jU && "string" == typeof UU[0] && jj.call(UU, "index") && (eU.index = UU.index, eU.input = UU.input);
            return eU
          }(UU), !jU) return function(UU, jU) {
          var eU = -1,
            nU = UU.length;
          jU || (jU = Array(nU));
          for (; ++eU < nU;) jU[eU] = UU[eU];
          return jU
        }(UU, ZU)
      } else {
        var IU = Qj(UU),
          GU = IU == TU || IU == wU;
        if (xj(UU)) return function(UU, jU) {
          if (jU) return UU.slice();
          var eU = new UU.constructor(UU.length);
          return UU.copy(eU), eU
        }(UU, jU);
        if (IU == AU || IU == OU || GU && !lU) {
          if (mU(UU)) return lU ? UU : {};
          if (ZU = function(UU) {
              return "function" != typeof UU.constructor || mj(UU) ? {} : (jU = Kj(UU), Pj(jU) ? Tj(jU) : {});
              var jU
            }(GU ? {} : UU), !jU) return function(UU, jU) {
            return Vj(UU, gj(UU), jU)
          }(UU, function(UU, jU) {
            return UU && Vj(jU, dj(jU), UU)
          }(ZU, UU))
        } else {
          if (!YU[IU]) return lU ? UU : {};
          ZU = function(UU, jU, eU, nU) {
            var FU = UU.constructor;
            switch (jU) {
              case tU:
                return hj(UU);
              case pU:
              case KU:
                return new FU(+UU);
              case HU:
                return function(UU, jU) {
                  var eU = jU ? hj(UU.buffer) : UU.buffer;
                  return new UU.constructor(eU, UU.byteOffset, UU.byteLength)
                }(UU, nU);
              case DU:
              case RU:
              case LU:
              case SU:
              case cU:
              case NU:
              case XU:
              case oU:
              case EU:
                return function(UU, jU) {
                  var eU = jU ? hj(UU.buffer) : UU.buffer;
                  return new UU.constructor(eU, UU.byteOffset, UU.length)
                }(UU, nU);
              case qU:
                return function(UU, jU, eU) {
                  var nU = jU ? eU(kU(UU), !0) : kU(UU);
                  return CU(nU, gU, new UU.constructor)
                }(UU, nU, eU);
              case uU:
              case aU:
                return new FU(UU);
              case JU:
                return function(UU) {
                  var jU = new UU.constructor(UU.source, BU.exec(UU));
                  return jU.lastIndex = UU.lastIndex, jU
                }(UU);
              case WU:
                return function(UU, jU, eU) {
                  var nU = jU ? eU(bU(UU), !0) : bU(UU);
                  return CU(nU, QU, new UU.constructor)
                }(UU, nU, eU);
              case zU:
                return OU = UU, Nj ? Object(Nj.call(OU)) : {}
            }
            var OU
          }(UU, IU, Ij, jU)
        }
      }
      fU || (fU = new Bj);
      var hU = fU.get(UU);
      if (hU) return hU;
      if (fU.set(UU, ZU), !rU) var VU = eU ? function(UU) {
        return function(UU, jU, eU) {
          var nU = jU(UU);
          return bj(UU) ? nU : function(UU, jU) {
            for (var eU = -1, nU = jU.length, FU = UU.length; ++eU < nU;) UU[FU + eU] = jU[eU];
            return UU
          }(nU, eU(UU))
        }(UU, dj, gj)
      }(UU) : dj(UU);
      return function(UU, jU) {
        for (var eU = -1, nU = UU ? UU.length : 0; ++eU < nU && !1 !== jU(UU[eU], eU, UU););
      }(VU || UU, (function(FU, OU) {
        VU && (FU = UU[OU = FU]), rj(ZU, OU, Ij(FU, jU, eU, nU, OU, UU, fU))
      })), ZU
    }

    function Gj(UU) {
      return !(!Pj(UU) || (jU = UU, dU && dU in jU)) && (vj(UU) || mU(UU) ? nj : ZU).test(kj(UU));
      var jU
    }

    function hj(UU) {
      var jU = new UU.constructor(UU.byteLength);
      return new pj(jU).set(new pj(UU)), jU
    }

    function Vj(UU, jU, eU, nU) {
      eU || (eU = {});
      for (var FU = -1, OU = jU.length; ++FU < OU;) {
        var pU = jU[FU],
          KU = nU ? nU(eU[pU], UU[pU], pU, eU, UU) : void 0;
        rj(eU, pU, void 0 === KU ? UU[pU] : KU)
      }
      return eU
    }

    function yj(UU, jU) {
      var eU = UU.__data__;
      return function(UU) {
        var jU = typeof UU;
        return "string" == jU || "number" == jU || "symbol" == jU || "boolean" == jU ? "__proto__" !== UU : null === UU
      }(jU) ? eU["string" == typeof jU ? "string" : "hash"] : eU.map
    }

    function ij(UU, jU) {
      var eU = function(UU, jU) {
        return null == UU ? void 0 : UU[jU]
      }(UU, jU);
      return Gj(eU) ? eU : void 0
    }
    Xj.prototype.clear = function() {
      this.__data__ = tj ? tj(null) : {}
    }, Xj.prototype.delete = function(UU) {
      return this.has(UU) && delete this.__data__[UU]
    }, Xj.prototype.get = function(UU) {
      var jU = this.__data__;
      if (tj) {
        var eU = jU[UU];
        return eU === nU ? void 0 : eU
      }
      return jj.call(jU, UU) ? jU[UU] : void 0
    }, Xj.prototype.has = function(UU) {
      var jU = this.__data__;
      return tj ? void 0 !== jU[UU] : jj.call(jU, UU)
    }, Xj.prototype.set = function(UU, jU) {
      return this.__data__[UU] = tj && void 0 === jU ? nU : jU, this
    }, oj.prototype.clear = function() {
      this.__data__ = []
    }, oj.prototype.delete = function(UU) {
      var jU = this.__data__,
        eU = Yj(jU, UU);
      return !(eU < 0) && (eU == jU.length - 1 ? jU.pop() : qj.call(jU, eU, 1), !0)
    }, oj.prototype.get = function(UU) {
      var jU = this.__data__,
        eU = Yj(jU, UU);
      return eU < 0 ? void 0 : jU[eU][1]
    }, oj.prototype.has = function(UU) {
      return Yj(this.__data__, UU) > -1
    }, oj.prototype.set = function(UU, jU) {
      var eU = this.__data__,
        nU = Yj(eU, UU);
      return nU < 0 ? eU.push([UU, jU]) : eU[nU][1] = jU, this
    }, Ej.prototype.clear = function() {
      this.__data__ = {
        hash: new Xj,
        map: new(Wj || oj),
        string: new Xj
      }
    }, Ej.prototype.delete = function(UU) {
      return yj(this, UU).delete(UU)
    }, Ej.prototype.get = function(UU) {
      return yj(this, UU).get(UU)
    }, Ej.prototype.has = function(UU) {
      return yj(this, UU).has(UU)
    }, Ej.prototype.set = function(UU, jU) {
      return yj(this, UU).set(UU, jU), this
    }, Bj.prototype.clear = function() {
      this.__data__ = new oj
    }, Bj.prototype.delete = function(UU) {
      return this.__data__.delete(UU)
    }, Bj.prototype.get = function(UU) {
      return this.__data__.get(UU)
    }, Bj.prototype.has = function(UU) {
      return this.__data__.has(UU)
    }, Bj.prototype.set = function(UU, jU) {
      var eU = this.__data__;
      if (eU instanceof oj) {
        var nU = eU.__data__;
        if (!Wj || nU.length < 199) return nU.push([UU, jU]), this;
        eU = this.__data__ = new Ej(nU)
      }
      return eU.set(UU, jU), this
    };
    var gj = uj ? sU(uj, Object) : function() {
        return []
      },
      Qj = function(UU) {
        return ej.call(UU)
      };

    function Cj(UU, jU) {
      return !!(jU = null == jU ? FU : jU) && ("number" == typeof UU || rU.test(UU)) && UU > -1 && UU % 1 == 0 && UU < jU
    }

    function mj(UU) {
      var jU = UU && UU.constructor;
      return UU === ("function" == typeof jU && jU.prototype || vU)
    }

    function kj(UU) {
      if (null != UU) {
        try {
          return Uj.call(UU)
        } catch (jU) {}
        try {
          return UU + ""
        } catch (jU) {}
      }
      return ""
    }

    function sj(UU, jU) {
      return UU === jU || UU !== UU && jU !== jU
    }(Jj && Qj(new Jj(new ArrayBuffer(1))) != HU || Wj && Qj(new Wj) != qU || aj && Qj(aj.resolve()) != lU || zj && Qj(new zj) != WU || fj && Qj(new fj) != fU) && (Qj = function(UU) {
      var jU = ej.call(UU),
        eU = jU == AU ? UU.constructor : void 0,
        nU = eU ? kj(eU) : void 0;
      if (nU) switch (nU) {
        case Hj:
          return HU;
        case Dj:
          return qU;
        case Rj:
          return lU;
        case Lj:
          return WU;
        case Sj:
          return fU
      }
      return jU
    });
    var bj = Array.isArray;

    function Mj(UU) {
      return null != UU && function(UU) {
        return "number" == typeof UU && UU > -1 && UU % 1 == 0 && UU <= FU
      }(UU.length) && !vj(UU)
    }
    var xj = Aj || function() {
      return !1
    };

    function vj(UU) {
      var jU = Pj(UU) ? ej.call(UU) : "";
      return jU == TU || jU == wU
    }

    function Pj(UU) {
      var jU = typeof UU;
      return !!UU && ("object" == jU || "function" == jU)
    }

    function dj(UU) {
      return Mj(UU) ? Zj(UU) : function(UU) {
        if (!mj(UU)) return lj(UU);
        var jU = [];
        for (var eU in Object(UU)) jj.call(UU, eU) && "constructor" != eU && jU.push(eU);
        return jU
      }(UU)
    }
    UU.exports = function(UU) {
      return Ij(UU, !0, !0)
    }
  },
  45693: (UU, jU, eU) => {
    var nU = eU(45695),
      FU = eU(45704),
      OU = "undefined" !== typeof Float64Array;

    function pU(UU, jU) {
      return UU[0] - jU[0]
    }

    function KU() {
      var UU, jU = this.stride,
        eU = new Array(jU.length);
      for (UU = 0; UU < eU.length; ++UU) eU[UU] = [Math.abs(jU[UU]), UU];
      eU.sort(pU);
      var nU = new Array(eU.length);
      for (UU = 0; UU < nU.length; ++UU) nU[UU] = eU[UU][1];
      return nU
    }

    function TU(UU, jU) {
      var eU = ["View", jU, "d", UU].join("");
      jU < 0 && (eU = "View_Nil" + UU);
      var FU = "generic" === UU;
      if (-1 === jU) {
        var OU = "function " + eU + "(a){this.data=a;};var proto=" + eU + ".prototype;proto.dtype='" + UU + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + eU + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + eU + "(a){return new " + eU + "(a);}";
        return new Function(OU)()
      }
      if (0 === jU) {
        OU = "function " + eU + "(a,d) {this.data = a;this.offset = d};var proto=" + eU + ".prototype;proto.dtype='" + UU + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + eU + "_copy() {return new " + eU + "(this.data,this.offset)};proto.pick=function " + eU + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + eU + "_get(){return " + (FU ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + eU + "_set(v){return " + (FU ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + eU + "(a,b,c,d){return new " + eU + "(a,d)}";
        return new Function("TrivialArray", OU)(wU[UU][0])
      }
      OU = ["'use strict'"];
      var pU = nU(jU),
        TU = pU.map((function(UU) {
          return "i" + UU
        })),
        qU = "this.offset+" + pU.map((function(UU) {
          return "this.stride[" + UU + "]*i" + UU
        })).join("+"),
        uU = pU.map((function(UU) {
          return "b" + UU
        })).join(","),
        AU = pU.map((function(UU) {
          return "c" + UU
        })).join(",");
      OU.push("function " + eU + "(a," + uU + "," + AU + ",d){this.data=a", "this.shape=[" + uU + "]", "this.stride=[" + AU + "]", "this.offset=d|0}", "var proto=" + eU + ".prototype", "proto.dtype='" + UU + "'", "proto.dimension=" + jU), OU.push("Object.defineProperty(proto,'size',{get:function " + eU + "_size(){return " + pU.map((function(UU) {
        return "this.shape[" + UU + "]"
      })).join("*"), "}})"), 1 === jU ? OU.push("proto.order=[0]") : (OU.push("Object.defineProperty(proto,'order',{get:"), jU < 4 ? (OU.push("function " + eU + "_order(){"), 2 === jU ? OU.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === jU && OU.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : OU.push("ORDER})")), OU.push("proto.set=function " + eU + "_set(" + TU.join(",") + ",v){"), FU ? OU.push("return this.data.set(" + qU + ",v)}") : OU.push("return this.data[" + qU + "]=v}"), OU.push("proto.get=function " + eU + "_get(" + TU.join(",") + "){"), FU ? OU.push("return this.data.get(" + qU + ")}") : OU.push("return this.data[" + qU + "]}"), OU.push("proto.index=function " + eU + "_index(", TU.join(), "){return " + qU + "}"), OU.push("proto.hi=function " + eU + "_hi(" + TU.join(",") + "){return new " + eU + "(this.data," + pU.map((function(UU) {
        return ["(typeof i", UU, "!=='number'||i", UU, "<0)?this.shape[", UU, "]:i", UU, "|0"].join("")
      })).join(",") + "," + pU.map((function(UU) {
        return "this.stride[" + UU + "]"
      })).join(",") + ",this.offset)}");
      var lU = pU.map((function(UU) {
          return "a" + UU + "=this.shape[" + UU + "]"
        })),
        JU = pU.map((function(UU) {
          return "c" + UU + "=this.stride[" + UU + "]"
        }));
      OU.push("proto.lo=function " + eU + "_lo(" + TU.join(",") + "){var b=this.offset,d=0," + lU.join(",") + "," + JU.join(","));
      for (var WU = 0; WU < jU; ++WU) OU.push("if(typeof i" + WU + "==='number'&&i" + WU + ">=0){d=i" + WU + "|0;b+=c" + WU + "*d;a" + WU + "-=d}");
      OU.push("return new " + eU + "(this.data," + pU.map((function(UU) {
        return "a" + UU
      })).join(",") + "," + pU.map((function(UU) {
        return "c" + UU
      })).join(",") + ",b)}"), OU.push("proto.step=function " + eU + "_step(" + TU.join(",") + "){var " + pU.map((function(UU) {
        return "a" + UU + "=this.shape[" + UU + "]"
      })).join(",") + "," + pU.map((function(UU) {
        return "b" + UU + "=this.stride[" + UU + "]"
      })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
      for (WU = 0; WU < jU; ++WU) OU.push("if(typeof i" + WU + "==='number'){d=i" + WU + "|0;if(d<0){c+=b" + WU + "*(a" + WU + "-1);a" + WU + "=ceil(-a" + WU + "/d)}else{a" + WU + "=ceil(a" + WU + "/d)}b" + WU + "*=d}");
      OU.push("return new " + eU + "(this.data," + pU.map((function(UU) {
        return "a" + UU
      })).join(",") + "," + pU.map((function(UU) {
        return "b" + UU
      })).join(",") + ",c)}");
      var aU = new Array(jU),
        zU = new Array(jU);
      for (WU = 0; WU < jU; ++WU) aU[WU] = "a[i" + WU + "]", zU[WU] = "b[i" + WU + "]";
      OU.push("proto.transpose=function " + eU + "_transpose(" + TU + "){" + TU.map((function(UU, jU) {
        return UU + "=(" + UU + "===undefined?" + jU + ":" + UU + "|0)"
      })).join(";"), "var a=this.shape,b=this.stride;return new " + eU + "(this.data," + aU.join(",") + "," + zU.join(",") + ",this.offset)}"), OU.push("proto.pick=function " + eU + "_pick(" + TU + "){var a=[],b=[],c=this.offset");
      for (WU = 0; WU < jU; ++WU) OU.push("if(typeof i" + WU + "==='number'&&i" + WU + ">=0){c=(c+this.stride[" + WU + "]*i" + WU + ")|0}else{a.push(this.shape[" + WU + "]);b.push(this.stride[" + WU + "])}");
      return OU.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), OU.push("return function construct_" + eU + "(data,shape,stride,offset){return new " + eU + "(data," + pU.map((function(UU) {
        return "shape[" + UU + "]"
      })).join(",") + "," + pU.map((function(UU) {
        return "stride[" + UU + "]"
      })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", OU.join("\n"))(wU[UU], KU)
    }
    var wU = {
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
    UU.exports = function(UU, jU, eU, nU) {
      if (void 0 === UU) return (0, wU.array[0])([]);
      "number" === typeof UU && (UU = [UU]), void 0 === jU && (jU = [UU.length]);
      var pU = jU.length;
      if (void 0 === eU) {
        eU = new Array(pU);
        for (var KU = pU - 1, qU = 1; KU >= 0; --KU) eU[KU] = qU, qU *= jU[KU]
      }
      if (void 0 === nU) {
        nU = 0;
        for (KU = 0; KU < pU; ++KU) eU[KU] < 0 && (nU -= (jU[KU] - 1) * eU[KU])
      }
      for (var uU = function(UU) {
          if (FU(UU)) return "buffer";
          if (OU) switch (Object.prototype.toString.call(UU)) {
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
          return Array.isArray(UU) ? "array" : "generic"
        }(UU), AU = wU[uU]; AU.length <= pU + 1;) AU.push(TU(uU, AU.length - 1));
      return (0, AU[pU + 1])(UU, jU, eU, nU)
    }
  },
  45920: UU => {
    function jU(UU, jU, eU) {
      for (var nU = UU.length, FU = -1 / 0, OU = 1 / 0, pU = 0; pU < nU; pU++) {
        var KU = (eU[0][pU] - UU[pU]) / jU[pU],
          TU = (eU[1][pU] - UU[pU]) / jU[pU];
        if (KU > TU) {
          var wU = KU;
          KU = TU, TU = wU
        }
        if (TU < FU || KU > OU) return 1 / 0;
        KU > FU && (FU = KU), TU < OU && (OU = TU)
      }
      return FU > OU ? 1 / 0 : FU
    }
    UU.exports = function(UU, eU, nU, FU) {
      var OU = jU(eU, nU, FU);
      if (OU === 1 / 0) UU = null;
      else {
        UU = UU || [];
        for (var pU = 0; pU < eU.length; pU++) UU[pU] = eU[pU] + nU[pU] * OU
      }
      return UU
    }, UU.exports.distance = jU
  },
  43346: (UU, jU, eU) => {
    var nU = eU(43351);

    function FU(UU) {
      for (var jU, eU, FU = 0, OU = UU.length, pU = 0; pU < UU.length;) {
        for (jU = UU[pU], eU = 0; pU < OU && UU[pU] === jU;) ++pU, ++eU;
        FU += nU.log2(eU) / 7 | 0, FU += nU.log2(jU >>> 0) / 7 | 0, FU += 2
      }
      return FU
    }
    jU.size = FU, jU.encode = function(UU, jU) {
      jU || (jU = new Uint8Array(FU(UU)));
      for (var eU, nU, OU = 0, pU = jU.length, KU = 0; KU < UU.length;) {
        for (eU = UU[KU], nU = 0; KU < UU.length && UU[KU] === eU;) ++KU, ++nU;
        for (; OU < pU && nU >= 128;) jU[OU++] = 128 + (127 & nU), nU >>>= 7;
        if (OU >= pU) throw new Error("RLE buffer overflow");
        for (jU[OU++] = nU, eU >>>= 0; OU < pU && eU >= 128;) jU[OU++] = 128 + (127 & eU), eU >>>= 7;
        if (OU >= pU) throw new Error("RLE buffer overflow");
        jU[OU++] = eU
      }
      return jU
    }, jU.decode = function(UU, jU) {
      for (var eU, nU, FU, OU, pU = jU.length, KU = UU.length, TU = 0, wU = 0; wU < KU;) {
        for (eU = 0, nU = 0; wU < KU && UU[wU] >= 128;) eU += (127 & UU[wU++]) << nU, nU += 7;
        if (eU += UU[wU++] << nU, wU >= KU) throw new Error("RLE buffer underrun");
        if (TU + eU > pU) throw new Error("Chunk buffer overflow");
        for (FU = 0, nU = 0; wU < KU && UU[wU] >= 128;) FU += (127 & UU[wU++]) << nU, nU += 7;
        if (wU >= KU) throw new Error("RLE buffer underrun");
        for (FU += UU[wU++] << nU, OU = 0; OU < eU; ++OU) jU[TU++] = FU
      }
      return jU
    }
  },
  43351: (UU, jU) => {
    function eU(UU) {
      var jU = 32;
      return (UU &= -UU) && jU--, 65535 & UU && (jU -= 16), 16711935 & UU && (jU -= 8), 252645135 & UU && (jU -= 4), 858993459 & UU && (jU -= 2), 1431655765 & UU && (jU -= 1), jU
    }
    jU.INT_BITS = 32, jU.INT_MAX = 2147483647, jU.INT_MIN = -1 << 31, jU.sign = function(UU) {
      return (UU > 0) - (UU < 0)
    }, jU.abs = function(UU) {
      var jU = UU >> 31;
      return (UU ^ jU) - jU
    }, jU.min = function(UU, jU) {
      return jU ^ (UU ^ jU) & -(UU < jU)
    }, jU.max = function(UU, jU) {
      return UU ^ (UU ^ jU) & -(UU < jU)
    }, jU.isPow2 = function(UU) {
      return !(UU & UU - 1) && !!UU
    }, jU.log2 = function(UU) {
      var jU, eU;
      return jU = (UU > 65535) << 4, jU |= eU = ((UU >>>= jU) > 255) << 3, jU |= eU = ((UU >>>= eU) > 15) << 2, (jU |= eU = ((UU >>>= eU) > 3) << 1) | (UU >>>= eU) >> 1
    }, jU.log10 = function(UU) {
      return UU >= 1e9 ? 9 : UU >= 1e8 ? 8 : UU >= 1e7 ? 7 : UU >= 1e6 ? 6 : UU >= 1e5 ? 5 : UU >= 1e4 ? 4 : UU >= 1e3 ? 3 : UU >= 100 ? 2 : UU >= 10 ? 1 : 0
    }, jU.popCount = function(UU) {
      return 16843009 * ((UU = (858993459 & (UU -= UU >>> 1 & 1431655765)) + (UU >>> 2 & 858993459)) + (UU >>> 4) & 252645135) >>> 24
    }, jU.countTrailingZeros = eU, jU.nextPow2 = function(UU) {
      return UU += 0 === UU, --UU, UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) + 1
    }, jU.prevPow2 = function(UU) {
      return UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) - (UU >>> 1)
    }, jU.parity = function(UU) {
      return UU ^= UU >>> 16, UU ^= UU >>> 8, UU ^= UU >>> 4, 27030 >>> (UU &= 15) & 1
    };
    var nU = new Array(256);
    ! function(UU) {
      for (var jU = 0; jU < 256; ++jU) {
        var eU = jU,
          nU = jU,
          FU = 7;
        for (eU >>>= 1; eU; eU >>>= 1) nU <<= 1, nU |= 1 & eU, --FU;
        UU[jU] = nU << FU & 255
      }
    }(nU), jU.reverse = function(UU) {
      return nU[255 & UU] << 24 | nU[UU >>> 8 & 255] << 16 | nU[UU >>> 16 & 255] << 8 | nU[UU >>> 24 & 255]
    }, jU.interleave2 = function(UU, jU) {
      return (UU = 1431655765 & ((UU = 858993459 & ((UU = 252645135 & ((UU = 16711935 & ((UU &= 65535) | UU << 8)) | UU << 4)) | UU << 2)) | UU << 1)) | (jU = 1431655765 & ((jU = 858993459 & ((jU = 252645135 & ((jU = 16711935 & ((jU &= 65535) | jU << 8)) | jU << 4)) | jU << 2)) | jU << 1)) << 1
    }, jU.deinterleave2 = function(UU, jU) {
      return (UU = 65535 & ((UU = 16711935 & ((UU = 252645135 & ((UU = 858993459 & ((UU = UU >>> jU & 1431655765) | UU >>> 1)) | UU >>> 2)) | UU >>> 4)) | UU >>> 16)) << 16 >> 16
    }, jU.interleave3 = function(UU, jU, eU) {
      return UU = 1227133513 & ((UU = 3272356035 & ((UU = 251719695 & ((UU = 4278190335 & ((UU &= 1023) | UU << 16)) | UU << 8)) | UU << 4)) | UU << 2), (UU |= (jU = 1227133513 & ((jU = 3272356035 & ((jU = 251719695 & ((jU = 4278190335 & ((jU &= 1023) | jU << 16)) | jU << 8)) | jU << 4)) | jU << 2)) << 1) | (eU = 1227133513 & ((eU = 3272356035 & ((eU = 251719695 & ((eU = 4278190335 & ((eU &= 1023) | eU << 16)) | eU << 8)) | eU << 4)) | eU << 2)) << 2
    }, jU.deinterleave3 = function(UU, jU) {
      return (UU = 1023 & ((UU = 4278190335 & ((UU = 251719695 & ((UU = 3272356035 & ((UU = UU >>> jU & 1227133513) | UU >>> 2)) | UU >>> 4)) | UU >>> 8)) | UU >>> 16)) << 22 >> 22
    }, jU.nextCombination = function(UU) {
      var jU = UU | UU - 1;
      return jU + 1 | (~jU & -~jU) - 1 >>> eU(UU) + 1
    }
  },
  45079: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => WU,
      h: () => AU,
      k: () => lU,
      l: () => TU,
      o: () => uU,
      r: () => qU,
      v: () => wU
    });
    var nU = eU(43547),
      FU = eU(43614),
      OU = eU(43562);
    class pU {
      constructor(UU, jU, eU) {
        this.name = UU, this.from = jU, this.to = eU
      }
      clone() {
        return new pU(this.name, this.from, this.to)
      }
    }
    var KU = eU(43598);
    const TU = Object.freeze(new nU.g(0, 0, 0, 0)),
      wU = Object.freeze(nU.s.Zero()),
      qU = Object.freeze(nU.p.Zero()),
      uU = Object.freeze(KU.c.Zero()),
      AU = Object.freeze(FU.c.Black()),
      lU = Object.freeze(new FU.g(0, 0, 0, 0)),
      JU = {
        key: 0,
        repeatCount: 0,
        Jn: 2
      };
    class WU {
      static _PrepareAnimation(UU, jU, eU, OU, pU, TU, wU, qU) {
        let uU;
        if (!isNaN(parseFloat(pU)) && isFinite(pU) ? uU = WU.ANIMATIONTYPE_FLOAT : pU instanceof nU.g ? uU = WU.ANIMATIONTYPE_QUATERNION : pU instanceof nU.s ? uU = WU.ANIMATIONTYPE_VECTOR3 : pU instanceof nU.p ? uU = WU.ANIMATIONTYPE_VECTOR2 : pU instanceof FU.c ? uU = WU.ANIMATIONTYPE_COLOR3 : pU instanceof FU.g ? uU = WU.ANIMATIONTYPE_COLOR4 : pU instanceof KU.c && (uU = WU.ANIMATIONTYPE_SIZE), void 0 == uU) return null;
        const AU = new WU(UU, jU, eU, uU, wU),
          lU = [{
            frame: 0,
            value: pU
          }, {
            frame: OU,
            value: TU
          }];
        return AU.setKeys(lU), void 0 !== qU && AU.setEasingFunction(qU), AU
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const UU of this._runtimeAnimations)
          if (!UU.isStopped()) return !0;
        return !1
      }
      constructor(UU, jU, eU, nU, FU, OU) {
        this.name = UU, this.targetProperty = jU, this.framePerSecond = eU, this.dataType = nU, this.Jn = FU, this.enableBlending = OU, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = jU.split("."), this.dataType = nU, this.Jn = void 0 === FU ? WU.ANIMATIONLOOPMODE_CYCLE : FU, this.uniqueId = WU._UniqueIdGenerator++
      }
      toString(UU) {
        let jU = "Name: " + this.name + ", property: " + this.targetProperty;
        if (jU += ", datatype: " + ["Float", "mN", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], jU += ", nKeys: " + (this._keys ? this._keys.length : "none"), jU += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), UU) {
          jU += ", Ranges: {";
          let UU = !0;
          for (const eU in this._ranges) UU || (jU += ", "), UU = !1, jU += eU;
          jU += "}"
        }
        return jU
      }
      addEvent(UU) {
        this._events.push(UU), this._events.sort(((UU, jU) => UU.frame - jU.frame))
      }
      removeEvents(UU) {
        for (let jU = 0; jU < this._events.length; jU++) this._events[jU].frame === UU && (this._events.splice(jU, 1), jU--)
      }
      getEvents() {
        return this._events
      }
      createRange(UU, jU, eU) {
        this._ranges[UU] || (this._ranges[UU] = new pU(UU, jU, eU))
      }
      deleteRange(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eU = this._ranges[UU];
        if (eU) {
          if (jU) {
            const UU = eU.from,
              jU = eU.to;
            for (let eU = this._keys.length - 1; eU >= 0; eU--) this._keys[eU].frame >= UU && this._keys[eU].frame <= jU && this._keys.splice(eU, 1)
          }
          this._ranges[UU] = null
        }
      }
      getRange(UU) {
        return this._ranges[UU]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let UU = 0;
        for (let jU = 0, eU = this._keys.length; jU < eU; jU++) UU < this._keys[jU].frame && (UU = this._keys[jU].frame);
        return UU
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(UU) {
        this._easingFunction = UU
      }
      floatInterpolateFunction(UU, jU, eU) {
        return (0, OU.p)(UU, jU, eU)
      }
      floatInterpolateFunctionWithTangents(UU, jU, eU, nU, FU) {
        return (0, OU.i)(UU, jU, eU, nU, FU)
      }
      quaternionInterpolateFunction(UU, jU, eU) {
        return nU.g.Slerp(UU, jU, eU)
      }
      quaternionInterpolateFunctionWithTangents(UU, jU, eU, FU, OU) {
        return nU.g.Hermite(UU, jU, eU, FU, OU).normalize()
      }
      vector3InterpolateFunction(UU, jU, eU) {
        return nU.s.Lerp(UU, jU, eU)
      }
      vector3InterpolateFunctionWithTangents(UU, jU, eU, FU, OU) {
        return nU.s.Hermite(UU, jU, eU, FU, OU)
      }
      vector2InterpolateFunction(UU, jU, eU) {
        return nU.p.Lerp(UU, jU, eU)
      }
      vector2InterpolateFunctionWithTangents(UU, jU, eU, FU, OU) {
        return nU.p.Hermite(UU, jU, eU, FU, OU)
      }
      sizeInterpolateFunction(UU, jU, eU) {
        return KU.c.Lerp(UU, jU, eU)
      }
      color3InterpolateFunction(UU, jU, eU) {
        return FU.c.Lerp(UU, jU, eU)
      }
      color3InterpolateFunctionWithTangents(UU, jU, eU, nU, OU) {
        return FU.c.Hermite(UU, jU, eU, nU, OU)
      }
      color4InterpolateFunction(UU, jU, eU) {
        return FU.g.Lerp(UU, jU, eU)
      }
      color4InterpolateFunctionWithTangents(UU, jU, eU, nU, OU) {
        return FU.g.Hermite(UU, jU, eU, nU, OU)
      }
      _getKeyValue(UU) {
        return "function" === typeof UU ? UU() : UU
      }
      evaluate(UU) {
        return JU.key = 0, this._interpolate(UU, JU)
      }
      _interpolate(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (jU.Jn === WU.ANIMATIONLOOPMODE_CONSTANT && jU.repeatCount > 0) return jU.highLimitValue.clone ? jU.highLimitValue.clone() : jU.highLimitValue;
        const nU = this._keys;
        let FU;
        if (this._coreAnimation) FU = this._coreAnimation._key;
        else {
          const OU = nU.length;
          for (FU = jU.key; FU >= 0 && UU < nU[FU].frame;) --FU;
          for (; FU + 1 <= OU - 1 && UU >= nU[FU + 1].frame;) ++FU;
          if (jU.key = FU, FU < 0) return eU ? void 0 : this._getKeyValue(nU[0].value);
          if (FU + 1 > OU - 1) return eU ? void 0 : this._getKeyValue(nU[OU - 1].value);
          this._key = FU
        }
        const OU = nU[FU],
          pU = nU[FU + 1];
        if (eU && (UU === OU.frame || UU === pU.frame)) return;
        const KU = this._getKeyValue(OU.value),
          JU = this._getKeyValue(pU.value);
        if (1 === OU.interpolation) return pU.frame > UU ? KU : JU;
        const aU = void 0 !== OU.outTangent && void 0 !== pU.inTangent,
          zU = pU.frame - OU.frame;
        let fU = (UU - OU.frame) / zU;
        const tU = OU.easingFunction || this.getEasingFunction();
        switch (tU && (fU = tU.ease(fU)), this.dataType) {
          case WU.ANIMATIONTYPE_FLOAT: {
            const UU = aU ? this.floatInterpolateFunctionWithTangents(KU, OU.outTangent * zU, JU, pU.inTangent * zU, fU) : this.floatInterpolateFunction(KU, JU, fU);
            switch (jU.Jn) {
              case WU.ANIMATIONLOOPMODE_CYCLE:
              case WU.ANIMATIONLOOPMODE_CONSTANT:
              case WU.ANIMATIONLOOPMODE_YOYO:
                return UU;
              case WU.ANIMATIONLOOPMODE_RELATIVE:
              case WU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (jU.offsetValue ?? 0) * jU.repeatCount + UU
            }
            break
          }
          case WU.ANIMATIONTYPE_QUATERNION: {
            const UU = aU ? this.quaternionInterpolateFunctionWithTangents(KU, OU.outTangent.scale(zU), JU, pU.inTangent.scale(zU), fU) : this.quaternionInterpolateFunction(KU, JU, fU);
            switch (jU.Jn) {
              case WU.ANIMATIONLOOPMODE_CYCLE:
              case WU.ANIMATIONLOOPMODE_CONSTANT:
              case WU.ANIMATIONLOOPMODE_YOYO:
                return UU;
              case WU.ANIMATIONLOOPMODE_RELATIVE:
              case WU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return UU.addInPlace((jU.offsetValue || TU).scale(jU.repeatCount))
            }
            return UU
          }
          case WU.ANIMATIONTYPE_VECTOR3: {
            const UU = aU ? this.vector3InterpolateFunctionWithTangents(KU, OU.outTangent.scale(zU), JU, pU.inTangent.scale(zU), fU) : this.vector3InterpolateFunction(KU, JU, fU);
            switch (jU.Jn) {
              case WU.ANIMATIONLOOPMODE_CYCLE:
              case WU.ANIMATIONLOOPMODE_CONSTANT:
              case WU.ANIMATIONLOOPMODE_YOYO:
                return UU;
              case WU.ANIMATIONLOOPMODE_RELATIVE:
              case WU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return UU.add((jU.offsetValue || wU).scale(jU.repeatCount))
            }
            break
          }
          case WU.ANIMATIONTYPE_VECTOR2: {
            const UU = aU ? this.vector2InterpolateFunctionWithTangents(KU, OU.outTangent.scale(zU), JU, pU.inTangent.scale(zU), fU) : this.vector2InterpolateFunction(KU, JU, fU);
            switch (jU.Jn) {
              case WU.ANIMATIONLOOPMODE_CYCLE:
              case WU.ANIMATIONLOOPMODE_CONSTANT:
              case WU.ANIMATIONLOOPMODE_YOYO:
                return UU;
              case WU.ANIMATIONLOOPMODE_RELATIVE:
              case WU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return UU.add((jU.offsetValue || qU).scale(jU.repeatCount))
            }
            break
          }
          case WU.ANIMATIONTYPE_SIZE:
            switch (jU.Jn) {
              case WU.ANIMATIONLOOPMODE_CYCLE:
              case WU.ANIMATIONLOOPMODE_CONSTANT:
              case WU.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(KU, JU, fU);
              case WU.ANIMATIONLOOPMODE_RELATIVE:
              case WU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(KU, JU, fU).add((jU.offsetValue || uU).scale(jU.repeatCount))
            }
            break;
          case WU.ANIMATIONTYPE_COLOR3: {
            const UU = aU ? this.color3InterpolateFunctionWithTangents(KU, OU.outTangent.scale(zU), JU, pU.inTangent.scale(zU), fU) : this.color3InterpolateFunction(KU, JU, fU);
            switch (jU.Jn) {
              case WU.ANIMATIONLOOPMODE_CYCLE:
              case WU.ANIMATIONLOOPMODE_CONSTANT:
              case WU.ANIMATIONLOOPMODE_YOYO:
                return UU;
              case WU.ANIMATIONLOOPMODE_RELATIVE:
              case WU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return UU.add((jU.offsetValue || AU).scale(jU.repeatCount))
            }
            break
          }
          case WU.ANIMATIONTYPE_COLOR4: {
            const UU = aU ? this.color4InterpolateFunctionWithTangents(KU, OU.outTangent.scale(zU), JU, pU.inTangent.scale(zU), fU) : this.color4InterpolateFunction(KU, JU, fU);
            switch (jU.Jn) {
              case WU.ANIMATIONLOOPMODE_CYCLE:
              case WU.ANIMATIONLOOPMODE_CONSTANT:
              case WU.ANIMATIONLOOPMODE_YOYO:
                return UU;
              case WU.ANIMATIONLOOPMODE_RELATIVE:
              case WU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return UU.add((jU.offsetValue || lU).scale(jU.repeatCount))
            }
            break
          }
          case WU.ANIMATIONTYPE_MATRIX:
            switch (jU.Jn) {
              case WU.ANIMATIONLOOPMODE_CYCLE:
              case WU.ANIMATIONLOOPMODE_CONSTANT:
              case WU.ANIMATIONLOOPMODE_YOYO:
                return WU.AllowMatricesInterpolation ? this.matrixInterpolateFunction(KU, JU, fU, jU.workValue) : KU;
              case WU.ANIMATIONLOOPMODE_RELATIVE:
              case WU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return KU
            }
        }
        return 0
      }
      matrixInterpolateFunction(UU, jU, eU, FU) {
        return WU.AllowMatrixDecomposeForInterpolation ? FU ? (nU.e.DecomposeLerpToRef(UU, jU, eU, FU), FU) : nU.e.DecomposeLerp(UU, jU, eU) : FU ? (nU.e.LerpToRef(UU, jU, eU, FU), FU) : nU.e.Lerp(UU, jU, eU)
      }
      clone() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jU = new WU(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.Jn);
        if (jU.enableBlending = this.enableBlending, jU.blendingSpeed = this.blendingSpeed, this._keys && jU.setKeys(this._keys, !1, UU), this._ranges) {
          jU._ranges = {};
          for (const UU in this._ranges) {
            const eU = this._ranges[UU];
            eU && (jU._ranges[UU] = eU.clone())
          }
        }
        return jU
      }
      setKeys(UU) {
        let jU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = UU;
        else if (this._keys = UU.slice(0), jU)
          for (let eU = 0; eU < this._keys.length; eU++) {
            const UU = this._keys[eU];
            this._keys[eU] = {
              frame: UU.frame,
              value: UU.value.clone ? UU.value.clone() : UU.value,
              inTangent: UU.inTangent && UU.inTangent.clone ? UU.inTangent.clone() : UU.inTangent,
              outTangent: UU.outTangent && UU.outTangent.clone ? UU.outTangent.clone() : UU.outTangent,
              interpolation: UU.interpolation,
              lockedTangent: UU.lockedTangent,
              easingFunction: UU.easingFunction
            }
          }
      }
      createKeyForFrame(UU) {
        JU.key = 0;
        const jU = this._interpolate(UU, JU, !0);
        if (!jU) return this._keys[JU.key].frame === UU ? JU.key : JU.key + 1;
        const eU = {
          frame: UU,
          value: jU.clone ? jU.clone() : jU
        };
        return this._keys.splice(JU.key + 1, 0, eU), JU.key + 1
      }
      serialize() {
        const UU = {};
        UU.name = this.name, UU.property = this.targetProperty, UU.framePerSecond = this.framePerSecond, UU.dataType = this.dataType, UU.loopBehavior = this.Jn, UU.enableBlending = this.enableBlending, UU.blendingSpeed = this.blendingSpeed;
        const jU = this.dataType;
        UU.keys = [];
        const eU = this.getKeys();
        for (let nU = 0; nU < eU.length; nU++) {
          const FU = eU[nU],
            OU = {};
          switch (OU.frame = FU.frame, jU) {
            case WU.ANIMATIONTYPE_FLOAT:
              OU.values = [FU.value], void 0 !== FU.inTangent && OU.values.push(FU.inTangent), void 0 !== FU.outTangent && (void 0 === FU.inTangent && OU.values.push(void 0), OU.values.push(FU.outTangent)), void 0 !== FU.interpolation && (void 0 === FU.inTangent && OU.values.push(void 0), void 0 === FU.outTangent && OU.values.push(void 0), OU.values.push(FU.interpolation));
              break;
            case WU.ANIMATIONTYPE_QUATERNION:
            case WU.ANIMATIONTYPE_MATRIX:
            case WU.ANIMATIONTYPE_VECTOR3:
            case WU.ANIMATIONTYPE_COLOR3:
            case WU.ANIMATIONTYPE_COLOR4:
              OU.values = FU.value.DeU(), void 0 != FU.inTangent && OU.values.push(FU.inTangent.DeU()), void 0 != FU.outTangent && (void 0 === FU.inTangent && OU.values.push(void 0), OU.values.push(FU.outTangent.DeU())), void 0 !== FU.interpolation && (void 0 === FU.inTangent && OU.values.push(void 0), void 0 === FU.outTangent && OU.values.push(void 0), OU.values.push(FU.interpolation))
          }
          UU.keys.push(OU)
        }
        UU.pA = [];
        for (const nU in this._ranges) {
          const jU = this._ranges[nU];
          if (!jU) continue;
          const eU = {};
          eU.name = nU, eU.from = jU.from, eU.to = jU.to, UU.pA.push(eU)
        }
        return UU
      }
      static _UniversalLerp(UU, jU, eU) {
        const nU = UU.constructor;
        return nU.Lerp ? nU.Lerp(UU, jU, eU) : nU.Slerp ? nU.Slerp(UU, jU, eU) : UU.toFixed ? UU * (1 - eU) + eU * jU : jU
      }
    }
    WU._UniqueIdGenerator = 0, WU.AllowMatricesInterpolation = !1, WU.AllowMatrixDecomposeForInterpolation = !0, WU.InheritOriginalValueFromActiveAnimations = !1, WU.SnippetUrl = "https://snippet.babylonjs.com", WU.ANIMATIONTYPE_FLOAT = 0, WU.ANIMATIONTYPE_VECTOR3 = 1, WU.ANIMATIONTYPE_QUATERNION = 2, WU.ANIMATIONTYPE_MATRIX = 3, WU.ANIMATIONTYPE_COLOR3 = 4, WU.ANIMATIONTYPE_COLOR4 = 7, WU.ANIMATIONTYPE_VECTOR2 = 5, WU.ANIMATIONTYPE_SIZE = 6, WU.ANIMATIONLOOPMODE_RELATIVE = 0, WU.ANIMATIONLOOPMODE_CYCLE = 1, WU.ANIMATIONLOOPMODE_CONSTANT = 2, WU.ANIMATIONLOOPMODE_YOYO = 4, WU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5
  },
  45995: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU.e,
      d: () => nU.l
    });
    var nU = eU(43723);
    (0, nU.g)()
  },
  45072: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => gU
    });
    var nU, FU = eU(43581),
      OU = eU(43589),
      pU = eU(43381),
      KU = eU(43547),
      TU = eU(43562),
      wU = eU(43807),
      qU = eU(43974),
      uU = eU(43766),
      AU = eU(43456),
      lU = eU(43551);
    class JU {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(UU) {
        this._zoomStopsAnimation = UU
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(UU) {
        this._idleRotationSpeed = UU
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(UU) {
        this._idleRotationWaitTime = UU
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(UU) {
        this._idleRotationSpinupTime = UU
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
      attach(UU) {
        this._attachedCamera = UU;
        const jU = this._attachedCamera.j_();
        this._onPrePointerObservableObserver = jU.onPrePointerObservable.add((UU => {
          UU.type !== uU.c.POINTERDOWN ? UU.type === uU.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = UU.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const UU = AU.c.Now;
          let jU = 0;
          null != this._lastFrameTime && (jU = UU - this._lastFrameTime), this._lastFrameTime = UU, this._applyUserInteraction();
          const eU = UU - this._lastInteractionTime - this._idleRotationWaitTime,
            nU = Math.max(Math.min(eU / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * nU, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (jU / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const UU = this._attachedCamera.j_();
        this._onPrePointerObservableObserver && UU.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(UU) {
        this._lastInteractionTime = UU ?? AU.c.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < lU.d
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let UU = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (UU = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? UU : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = AU.c.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }! function(UU) {
      UU[UU.CW = 0] = "CW", UU[UU.CCW = 1] = "CCW"
    }(nU || (nU = {}));
    class WU {
      constructor() {
        this._easingMode = WU.EASINGMODE_EASEIN
      }
      setEasingMode(UU) {
        const jU = Math.min(Math.max(UU, 0), 2);
        this._easingMode = jU
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(UU) {
        throw new Error("You must implement this method")
      }
      ease(UU) {
        switch (this._easingMode) {
          case WU.EASINGMODE_EASEIN:
            return this.easeInCore(UU);
          case WU.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - UU)
        }
        return UU >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - UU))) + .5 : .5 * this.easeInCore(2 * UU)
      }
    }
    WU.EASINGMODE_EASEIN = 0, WU.EASINGMODE_EASEOUT = 1, WU.EASINGMODE_EASEINOUT = 2;
    var aU = eU(45079);
    class zU {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(UU) {
        if (this._autoTransitionRange === UU) return;
        this._autoTransitionRange = UU;
        const jU = this._attachedCamera;
        jU && (UU ? this._onMeshTargetChangedObserver = jU.onMeshTargetChangedObservable.add((UU => {
          if (UU && (UU.computeWorldMatrix(!0), UU.e_)) {
            const jU = UU.e_().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * jU, this.upperRadiusTransitionRange = .05 * jU
          }
        })) : this._onMeshTargetChangedObserver && jU.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(UU) {
        this._attachedCamera = UU, this._onAfterCheckInputsObserver = UU.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(UU) {
        return !!this._attachedCamera && (this._attachedCamera.radius === UU && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(UU) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (zU.EasingFunction.setEasingMode(zU.EasingMode), this._radiusBounceTransition = aU.e.CreateAnimation("radius", aU.e.ANIMATIONTYPE_FLOAT, 60, zU.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const jU = aU.e.TransitionTo("radius", this._attachedCamera.radius + UU, this._attachedCamera, this._attachedCamera.j_(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        jU && this._animatables.push(jU)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    zU.EasingFunction = new class extends WU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = UU
      }
      easeInCore(UU) {
        const jU = Math.max(0, this.amplitude);
        return Math.pow(UU, 3) - UU * jU * Math.sin(3.141592653589793 * UU)
      }
    }(.3), zU.EasingMode = WU.EASINGMODE_EASEOUT;
    class fU {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new pU.e, this._mode = fU.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(UU) {
        this._mode = UU
      }
      get mode() {
        return this._mode
      }
      set radiusScale(UU) {
        this._radiusScale = UU
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(UU) {
        this._positionScale = UU
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(UU) {
        this._defaultElevation = UU
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(UU) {
        this._elevationReturnTime = UU
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(UU) {
        this._elevationReturnWaitTime = UU
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(UU) {
        this._zoomStopsAnimation = UU
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(UU) {
        this._framingTime = UU
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(UU) {
        this._attachedCamera = UU;
        const jU = this._attachedCamera.j_();
        fU.EasingFunction.setEasingMode(fU.EasingMode), this._onPrePointerObservableObserver = jU.onPrePointerObservable.add((UU => {
          UU.type !== uU.c.POINTERDOWN ? UU.type === uU.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = UU.onMeshTargetChangedObservable.add((UU => {
          UU && UU.e_ && this.zoomOnMesh(UU, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = UU.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const UU = this._attachedCamera.j_();
        this._onPrePointerObservableObserver && UU.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        UU.computeWorldMatrix(!0);
        const nU = UU.e_().boundingBox;
        this.zoomOnBoundingInfo(nU.minimumWorld, nU.maximumWorld, jU, eU)
      }
      zoomOnMeshHierarchy(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        UU.computeWorldMatrix(!0);
        const nU = UU.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(nU.min, nU.max, jU, eU)
      }
      zoomOnMeshesHierarchy(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const nU = new KU.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          FU = new KU.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let OU = 0; OU < UU.length; OU++) {
          const jU = UU[OU].getHierarchyBoundingVectors(!0);
          KU.s.CheckExtends(jU.min, nU, FU), KU.s.CheckExtends(jU.max, nU, FU)
        }
        this.zoomOnBoundingInfo(nU, FU, jU, eU)
      }
      zoomOnBoundingInfo(UU, jU) {
        let eU, nU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const OU = UU.y,
          pU = OU + (jU.y - OU) * this._positionScale,
          TU = jU.subtract(UU).scale(.5);
        if (!isFinite(pU)) return !1;
        if (nU) eU = new KU.s(0, pU, 0);
        else {
          const jU = UU.add(TU);
          eU = new KU.s(jU.x, pU, jU.z)
        }
        this._vectorTransition || (this._vectorTransition = aU.e.CreateAnimation("target", aU.e.ANIMATIONTYPE_VECTOR3, 60, fU.EasingFunction)), this._betaIsAnimating = !0;
        let wU = aU.e.TransitionTo("target", eU, this._attachedCamera, this._attachedCamera.j_(), 60, this._vectorTransition, this._framingTime);
        wU && this._animatables.push(wU);
        let qU = 0;
        if (this._mode === fU.FitFrustumSidesMode) {
          const eU = this._calculateLowerRadiusFromModelBoundingSphere(UU, jU);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = TU.length() + this._attachedCamera.minZ), qU = eU
        } else this._mode === fU.IgnoreBoundsSizeMode && (qU = this._calculateLowerRadiusFromModelBoundingSphere(UU, jU), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const eU = jU.subtract(UU).length();
          this._attachedCamera.panningSensibility = 5e3 / eU, this._attachedCamera.wheelPrecision = 100 / qU
        }
        return this._radiusTransition || (this._radiusTransition = aU.e.CreateAnimation("radius", aU.e.ANIMATIONTYPE_FLOAT, 60, fU.EasingFunction)), wU = aU.e.TransitionTo("radius", qU, this._attachedCamera, this._attachedCamera.j_(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), FU && FU(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), wU && this._animatables.push(wU), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(UU, jU) {
        const eU = this._attachedCamera;
        if (!eU) return 0;
        let nU = eU._calculateLowerRadiusFromModelBoundingSphere(UU, jU, this._radiusScale);
        return eU.lowerRadiusLimit && this._mode === fU.IgnoreBoundsSizeMode && (nU = nU < eU.lowerRadiusLimit ? eU.lowerRadiusLimit : nU), eU.upperRadiusLimit && (nU = nU > eU.upperRadiusLimit ? eU.upperRadiusLimit : nU), nU
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const UU = AU.c.Now - this._lastInteractionTime,
          jU = .5 * Math.PI - this._defaultElevation,
          eU = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > eU && UU >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = aU.e.CreateAnimation("beta", aU.e.ANIMATIONTYPE_FLOAT, 60, fU.EasingFunction));
          const UU = aU.e.TransitionTo("beta", jU, this._attachedCamera, this._attachedCamera.j_(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          UU && this._animatables.push(UU)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = AU.c.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    fU.EasingFunction = new class extends WU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = UU
      }
      easeInCore(UU) {
        return this.exponent <= 0 ? UU : (Math.exp(this.exponent * UU) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, fU.EasingMode = WU.EASINGMODE_EASEINOUT, fU.IgnoreBoundsSizeMode = 0, fU.FitFrustumSidesMode = 1;
    var tU = eU(43805),
      HU = eU(43799),
      DU = eU(43836),
      RU = eU(43673);
    let LU = (() => {
        var UU;
        let jU, eU = [],
          nU = [];
        return UU = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, FU.l)(this, eU, [0, 1, 2]), this._pointerInput = (0, FU.l)(this, nU)
          }
          attachControl(UU) {
            UU = RU.f.BackCompatCameraNoPreventDefault(arguments);
            const jU = this.camera.ZH(),
              eU = jU.getInputElement();
            let nU = 0,
              FU = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = OU => {
              const pU = OU.event,
                KU = "touch" === pU.pointerType;
              if (OU.type !== uU.c.POINTERMOVE && -1 === this.buttons.indexOf(pU.button)) return;
              const TU = pU.target;
              if (this._altKey = pU.altKey, this._ctrlKey = pU.ctrlKey, this._metaKey = pU.metaKey, this._shiftKey = pU.shiftKey, this._buttonsPressed = pU.buttons, jU.isPointerLock) {
                const UU = pU.movementX,
                  jU = pU.movementY;
                this.onTouch(null, UU, jU), this._pointA = null, this._pointB = null
              } else {
                if (OU.type !== uU.c.POINTERDOWN && OU.type !== uU.c.POINTERDOUBLETAP && KU && this._pointA?.pointerId !== pU.pointerId && this._pointB?.pointerId !== pU.pointerId) return;
                if (OU.type !== uU.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !KU)
                  if (OU.type === uU.c.POINTERDOUBLETAP) this.onDoubleTap(pU.pointerType, pU);
                  else if (OU.type !== uU.c.POINTERUP || this._currentMousePointerIdDown !== pU.pointerId && !KU) {
                  if (OU.type === uU.c.POINTERMOVE)
                    if (UU || pU.preventDefault(), this._pointA && null === this._pointB) {
                      const UU = pU.clientX - this._pointA.x,
                        jU = pU.clientY - this._pointA.y;
                      this._pointA.x = pU.clientX, this._pointA.y = pU.clientY, this.onTouch(this._pointA, UU, jU)
                    } else if (this._pointA && this._pointB) {
                    const UU = this._pointA.pointerId === pU.pointerId ? this._pointA : this._pointB;
                    UU.x = pU.clientX, UU.y = pU.clientY;
                    const jU = this._pointA.x - this._pointB.x,
                      eU = this._pointA.y - this._pointB.y,
                      KU = jU * jU + eU * eU,
                      TU = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: pU.pointerId,
                        type: OU.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, nU, KU, FU, TU), FU = TU, nU = KU
                  }
                } else {
                  try {
                    TU?.releasePointerCapture(pU.pointerId)
                  } catch (wU) {}
                  KU || (this._pointB = null), jU._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == pU.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == pU.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== nU || FU) && (this.onMultiTouch(this._pointA, this._pointB, nU, 0, FU, null), nU = 0, FU = null), this._currentMousePointerIdDown = -1, this.onButtonUp(pU), UU || pU.preventDefault()
                } else {
                  try {
                    TU?.setPointerCapture(pU.pointerId)
                  } catch (wU) {}
                  if (null === this._pointA) this._pointA = {
                    x: pU.clientX,
                    y: pU.clientY,
                    pointerId: pU.pointerId,
                    type: pU.pointerType,
                    button: pU.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: pU.clientX,
                      y: pU.clientY,
                      pointerId: pU.pointerId,
                      type: pU.pointerType,
                      button: pU.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || KU || (this._currentMousePointerIdDown = pU.pointerId), this.onButtonDown(pU), UU || (pU.preventDefault(), eU && eU.focus())
                }
              }
            }, this._observer = this.camera.j_()._inputManager._addCameraPointerObserver(this._pointerInput, uU.c.POINTERDOWN | uU.c.POINTERUP | uU.c.POINTERMOVE | uU.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, nU = 0, FU = null, this.onLostFocus()
            }, this._contextMenuBind = UU => this.onContextMenu(UU), eU && eU.addEventListener("contextmenu", this._contextMenuBind, !1);
            const OU = this.camera.j_().ZH().getHostWindow();
            OU && RU.f.RegisterTopRootEvents(OU, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const UU = this.camera.j_().ZH().getHostWindow();
              UU && RU.f.UnregisterTopRootEvents(UU, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.j_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const UU = this.camera.j_().ZH().getInputElement();
                UU && UU.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(UU, jU) {}
          onTouch(UU, jU, eU) {}
          onMultiTouch(UU, jU, eU, nU, FU, OU) {}
          onContextMenu(UU) {
            UU.preventDefault()
          }
          onButtonDown(UU) {}
          onButtonUp(UU) {}
          onLostFocus() {}
        }, (() => {
          const pU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          jU = [(0, OU.L)()], (0, FU.i)(null, null, jU, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: UU => "buttons" in UU,
              get: UU => UU.buttons,
              set: (UU, jU) => {
                UU.buttons = jU
              }
            },
            metadata: pU
          }, eU, nU), pU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pU
          })
        })(), UU
      })(),
      SU = (() => {
        var UU;
        let jU, eU, nU, pU = LU,
          KU = [],
          TU = [],
          wU = [],
          qU = [],
          uU = [],
          AU = [];
        return UU = class extends pU {
          constructor() {
            super(...arguments), this.pinchZoom = (0, FU.l)(this, KU, !0), this.multiTouchPanning = ((0, FU.l)(this, TU), (0, FU.l)(this, wU, !0)), this.multiTouchPanAndZoom = ((0, FU.l)(this, qU), (0, FU.l)(this, uU, !0)), this._isPinching = ((0, FU.l)(this, AU), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(UU, jU) {}
          _computeMultiTouchPanning(UU, jU) {}
          onMultiTouch(UU, jU, eU, nU, FU, OU) {
            0 === eU && null === FU || 0 === nU && null === OU || (this.multiTouchPanAndZoom ? (this._computePinchZoom(eU, nU), this._computeMultiTouchPanning(FU, OU)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(eU, nU), this._isPinching = !0) : this._computeMultiTouchPanning(FU, OU)) : this.multiTouchPanning ? this._computeMultiTouchPanning(FU, OU) : this.pinchZoom && this._computePinchZoom(eU, nU))
          }
          onButtonUp(UU) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const lU = "function" === typeof Symbol && Symbol.metadata ? Object.create(pU[Symbol.metadata] ?? null) : void 0;
          jU = [(0, OU.L)()], eU = [(0, OU.L)()], nU = [(0, OU.L)()], (0, FU.i)(null, null, jU, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: UU => "pinchZoom" in UU,
              get: UU => UU.pinchZoom,
              set: (UU, jU) => {
                UU.pinchZoom = jU
              }
            },
            metadata: lU
          }, KU, TU), (0, FU.i)(null, null, eU, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: UU => "multiTouchPanning" in UU,
              get: UU => UU.multiTouchPanning,
              set: (UU, jU) => {
                UU.multiTouchPanning = jU
              }
            },
            metadata: lU
          }, wU, qU), (0, FU.i)(null, null, nU, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: UU => "multiTouchPanAndZoom" in UU,
              get: UU => UU.multiTouchPanAndZoom,
              set: (UU, jU) => {
                UU.multiTouchPanAndZoom = jU
              }
            },
            metadata: lU
          }, uU, AU), lU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: lU
          })
        })(), UU
      })(),
      cU = (() => {
        var UU;
        let jU, eU, nU, pU, KU, TU, wU, qU = SU,
          uU = [],
          AU = [],
          lU = [],
          JU = [],
          WU = [],
          aU = [],
          zU = [],
          fU = [],
          tU = [],
          HU = [],
          DU = [],
          RU = [],
          LU = [],
          cU = [];
        return UU = class extends qU {
          constructor() {
            super(...arguments), this.buttons = (0, FU.l)(this, uU, [0, 1, 2]), this.angularSensibilityX = ((0, FU.l)(this, AU), (0, FU.l)(this, lU, 1e3)), this.angularSensibilityY = ((0, FU.l)(this, JU), (0, FU.l)(this, WU, 1e3)), this.pinchPrecision = ((0, FU.l)(this, aU), (0, FU.l)(this, zU, 12)), this.pinchDeltaPercentage = ((0, FU.l)(this, fU), (0, FU.l)(this, tU, 0)), this.useNaturalPinchZoom = ((0, FU.l)(this, HU), (0, FU.l)(this, DU, !1)), this.panningSensibility = ((0, FU.l)(this, RU), (0, FU.l)(this, LU, 1e3)), this.pinchInwards = ((0, FU.l)(this, cU), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(UU, jU) {
            if (UU && jU) {
              const eU = jU.x - UU.x,
                nU = jU.y - UU.y,
                FU = this.camera.movement.input.getEntry("pointer", "pan"),
                OU = FU?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== OU && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -eU * OU, this.camera.movement.panAccumulatedPixels.y += nU * OU)
            }
          }
          _computePinchZoom(jU, eU) {
            const nU = this.camera.radius || UU.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = nU * Math.sqrt(jU) / Math.sqrt(eU);
            else if (this.pinchDeltaPercentage) {
              const UU = .001 * (eU - jU) * nU * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += UU
            } else {
              const UU = (eU - jU) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += UU
            }
          }
          onTouch(UU, jU, eU) {
            const nU = this._activeEntry ?? (this.camera.ZH().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (nU)
              if ("pan" === nU.interaction) {
                const UU = nU.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== UU && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -jU * UU, this.camera.movement.panAccumulatedPixels.y += eU * UU)
              } else if ("rotate" === nU.interaction) {
              const UU = nU.FQ ?? nU.sensitivity ?? 1 / this.angularSensibilityX,
                FU = nU.nC ?? nU.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -jU * UU, this.camera.movement.rotationAccumulatedPixels.y += -eU * FU
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(UU, jU, eU, nU, FU, OU) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(nU) - Math.sqrt(eU)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(UU, jU, eU, nU, FU, OU)
          }
          onButtonDown(UU) {
            this._pointerConditions.button = UU.button, this._pointerModifiers.ctrl = UU.ctrlKey, this._pointerModifiers.alt = UU.altKey, this._pointerModifiers.shift = UU.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(UU)
          }
          onButtonUp(UU) {
            this._activeEntry = null, super.onButtonUp(UU)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const SU = "function" === typeof Symbol && Symbol.metadata ? Object.create(qU[Symbol.metadata] ?? null) : void 0;
          jU = [(0, OU.L)()], eU = [(0, OU.L)()], nU = [(0, OU.L)()], pU = [(0, OU.L)()], KU = [(0, OU.L)()], TU = [(0, OU.L)()], wU = [(0, OU.L)()], (0, FU.i)(null, null, jU, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: UU => "buttons" in UU,
              get: UU => UU.buttons,
              set: (UU, jU) => {
                UU.buttons = jU
              }
            },
            metadata: SU
          }, uU, AU), (0, FU.i)(null, null, eU, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: UU => "angularSensibilityX" in UU,
              get: UU => UU.angularSensibilityX,
              set: (UU, jU) => {
                UU.angularSensibilityX = jU
              }
            },
            metadata: SU
          }, lU, JU), (0, FU.i)(null, null, nU, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: UU => "angularSensibilityY" in UU,
              get: UU => UU.angularSensibilityY,
              set: (UU, jU) => {
                UU.angularSensibilityY = jU
              }
            },
            metadata: SU
          }, WU, aU), (0, FU.i)(null, null, pU, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: UU => "pinchPrecision" in UU,
              get: UU => UU.pinchPrecision,
              set: (UU, jU) => {
                UU.pinchPrecision = jU
              }
            },
            metadata: SU
          }, zU, fU), (0, FU.i)(null, null, KU, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: UU => "pinchDeltaPercentage" in UU,
              get: UU => UU.pinchDeltaPercentage,
              set: (UU, jU) => {
                UU.pinchDeltaPercentage = jU
              }
            },
            metadata: SU
          }, tU, HU), (0, FU.i)(null, null, TU, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: UU => "useNaturalPinchZoom" in UU,
              get: UU => UU.useNaturalPinchZoom,
              set: (UU, jU) => {
                UU.useNaturalPinchZoom = jU
              }
            },
            metadata: SU
          }, DU, RU), (0, FU.i)(null, null, wU, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: UU => "panningSensibility" in UU,
              get: UU => UU.panningSensibility,
              set: (UU, jU) => {
                UU.panningSensibility = jU
              }
            },
            metadata: SU
          }, LU, cU), SU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: SU
          })
        })(), UU.MinimumRadiusForPinch = .001, UU
      })();
    DU.b.ArcRotateCameraPointersInput = cU;
    var NU = eU(43769);
    let XU = (() => {
      var UU;
      let jU, eU, nU, pU, TU, wU, qU, uU, AU, lU, JU, WU = [],
        aU = [],
        zU = [],
        fU = [],
        tU = [],
        HU = [],
        DU = [],
        LU = [],
        SU = [],
        cU = [],
        XU = [],
        oU = [],
        EU = [],
        BU = [],
        ZU = [],
        rU = [],
        YU = [],
        IU = [],
        GU = [],
        hU = [],
        VU = [];
      return UU = class {
        constructor() {
          this.camera = (0, FU.l)(this, WU), this.keysUp = (0, FU.l)(this, aU, [38]), this.keysDown = ((0, FU.l)(this, zU), (0, FU.l)(this, fU, [40])), this.keysLeft = ((0, FU.l)(this, tU), (0, FU.l)(this, HU, [37])), this.keysRight = ((0, FU.l)(this, DU), (0, FU.l)(this, LU, [39])), this.keysReset = ((0, FU.l)(this, SU), (0, FU.l)(this, cU, [220])), this.keysZoomIn = ((0, FU.l)(this, XU), (0, FU.l)(this, oU, [187, 107])), this.keysZoomOut = ((0, FU.l)(this, EU), (0, FU.l)(this, BU, [189, 109])), this.panningSensibility = ((0, FU.l)(this, ZU), (0, FU.l)(this, rU, 50)), this.zoomingSensibility = ((0, FU.l)(this, YU), (0, FU.l)(this, IU, 25)), this.angularSpeed = ((0, FU.l)(this, GU), (0, FU.l)(this, hU, .01)), this._useAltToZoom = ((0, FU.l)(this, VU), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new KU.p, this._panDirection = new KU.p
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(UU) {
          this._useAltToZoom = UU, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const UU = this.camera.movement.input,
            jU = UU.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && jU ? UU.inputMap.splice(UU.inputMap.indexOf(jU), 1) : this._useAltToZoom && !jU && UU.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(UU) {
          UU = RU.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.j_(), this._engine = this._scene.ZH(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((jU => {
            const eU = jU.event;
            if (!eU.metaKey)
              if (jU.type === NU.b.KEYDOWN) {
                if (this._ctrlPressed = eU.ctrlKey, this._altPressed = eU.altKey, -1 !== this.keysUp.indexOf(eU.keyCode) || -1 !== this.keysDown.indexOf(eU.keyCode) || -1 !== this.keysLeft.indexOf(eU.keyCode) || -1 !== this.keysRight.indexOf(eU.keyCode) || -1 !== this.keysReset.indexOf(eU.keyCode) || -1 !== this.keysZoomIn.indexOf(eU.keyCode) || -1 !== this.keysZoomOut.indexOf(eU.keyCode)) {
                  -1 === this._keys.indexOf(eU.keyCode) && this._keys.push(eU.keyCode), eU.preventDefault && (UU || eU.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(eU.keyCode) || -1 !== this.keysDown.indexOf(eU.keyCode) || -1 !== this.keysLeft.indexOf(eU.keyCode) || -1 !== this.keysRight.indexOf(eU.keyCode) || -1 !== this.keysReset.indexOf(eU.keyCode) || -1 !== this.keysZoomIn.indexOf(eU.keyCode) || -1 !== this.keysZoomOut.indexOf(eU.keyCode)) {
              const jU = this._keys.indexOf(eU.keyCode);
              jU >= 0 && this._keys.splice(jU, 1), eU.preventDefault && (UU || eU.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const UU = this.camera,
              jU = UU.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const eU = this._rotateDirection.set(0, 0),
              nU = this._panDirection.set(0, 0);
            let FU = 0,
              OU = 0;
            for (let pU = 0; pU < this._keys.length; pU++) {
              const KU = this._keys[pU];
              if (this._keyboardConditions.key = KU, -1 === this.keysReset.indexOf(KU)) {
                const UU = jU.resolveInteraction("keyboard", this._keyboardConditions);
                if (UU)
                  if ("pan" === UU.interaction) OU = Math.max(OU, UU.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(KU) ? nU.x -= 1 : -1 !== this.keysRight.indexOf(KU) ? nU.x += 1 : -1 !== this.keysUp.indexOf(KU) ? nU.y += 1 : -1 !== this.keysDown.indexOf(KU) && (nU.y -= 1);
                  else if ("zoom" === UU.interaction) {
                  const eU = UU.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(KU) || -1 !== this.keysZoomIn.indexOf(KU) ? jU.handlers.zoom(eU) : -1 === this.keysDown.indexOf(KU) && -1 === this.keysZoomOut.indexOf(KU) || jU.handlers.zoom(-eU)
                } else "rotate" === UU.interaction && (FU = Math.max(FU, UU.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(KU) ? eU.x -= 1 : -1 !== this.keysRight.indexOf(KU) ? eU.x += 1 : -1 !== this.keysUp.indexOf(KU) ? eU.y -= 1 : -1 !== this.keysDown.indexOf(KU) && (eU.y += 1))
              } - 1 !== this.keysReset.indexOf(KU) && UU.useInputToRestoreState && UU.restoreState()
            }
            0 === eU.x && 0 === eU.y || (eU.normalize().scaleInPlace(FU), jU.handlers.rotate(eU.x, eU.y)), 0 === nU.x && 0 === nU.y || (nU.normalize().scaleInPlace(OU), jU.handlers.pan(nU.x, nU.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const KU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jU = [(0, OU.L)()], eU = [(0, OU.L)()], nU = [(0, OU.L)()], pU = [(0, OU.L)()], TU = [(0, OU.L)()], wU = [(0, OU.L)()], qU = [(0, OU.L)()], uU = [(0, OU.L)()], AU = [(0, OU.L)()], lU = [(0, OU.L)()], JU = [(0, OU.L)()], (0, FU.i)(UU, null, JU, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: UU => "useAltToZoom" in UU,
            get: UU => UU.useAltToZoom
          },
          metadata: KU
        }, null, WU), (0, FU.i)(null, null, jU, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysUp" in UU,
            get: UU => UU.keysUp,
            set: (UU, jU) => {
              UU.keysUp = jU
            }
          },
          metadata: KU
        }, aU, zU), (0, FU.i)(null, null, eU, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysDown" in UU,
            get: UU => UU.keysDown,
            set: (UU, jU) => {
              UU.keysDown = jU
            }
          },
          metadata: KU
        }, fU, tU), (0, FU.i)(null, null, nU, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysLeft" in UU,
            get: UU => UU.keysLeft,
            set: (UU, jU) => {
              UU.keysLeft = jU
            }
          },
          metadata: KU
        }, HU, DU), (0, FU.i)(null, null, pU, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysRight" in UU,
            get: UU => UU.keysRight,
            set: (UU, jU) => {
              UU.keysRight = jU
            }
          },
          metadata: KU
        }, LU, SU), (0, FU.i)(null, null, TU, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysReset" in UU,
            get: UU => UU.keysReset,
            set: (UU, jU) => {
              UU.keysReset = jU
            }
          },
          metadata: KU
        }, cU, XU), (0, FU.i)(null, null, wU, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysZoomIn" in UU,
            get: UU => UU.keysZoomIn,
            set: (UU, jU) => {
              UU.keysZoomIn = jU
            }
          },
          metadata: KU
        }, oU, EU), (0, FU.i)(null, null, qU, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: UU => "keysZoomOut" in UU,
            get: UU => UU.keysZoomOut,
            set: (UU, jU) => {
              UU.keysZoomOut = jU
            }
          },
          metadata: KU
        }, BU, ZU), (0, FU.i)(null, null, uU, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: UU => "panningSensibility" in UU,
            get: UU => UU.panningSensibility,
            set: (UU, jU) => {
              UU.panningSensibility = jU
            }
          },
          metadata: KU
        }, rU, YU), (0, FU.i)(null, null, AU, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: UU => "zoomingSensibility" in UU,
            get: UU => UU.zoomingSensibility,
            set: (UU, jU) => {
              UU.zoomingSensibility = jU
            }
          },
          metadata: KU
        }, IU, GU), (0, FU.i)(null, null, lU, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: UU => "angularSpeed" in UU,
            get: UU => UU.angularSpeed,
            set: (UU, jU) => {
              UU.angularSpeed = jU
            }
          },
          metadata: KU
        }, hU, VU), KU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: KU
        })
      })(), UU
    })();
    DU.b.ArcRotateCameraKeyboardMoveInput = XU;
    var oU = eU(43785),
      EU = eU(43775);
    let BU = (() => {
      var UU;
      let jU, eU, nU, pU = [],
        wU = [],
        qU = [],
        AU = [],
        JU = [],
        WU = [];
      return UU = class {
        constructor() {
          this.wheelPrecision = (0, FU.l)(this, pU, 3), this.zoomToMouseLocation = ((0, FU.l)(this, wU), (0, FU.l)(this, qU, !1)), this.wheelDeltaPercentage = ((0, FU.l)(this, AU), (0, FU.l)(this, JU, 0)), this.customComputeDeltaFromMouseWheel = ((0, FU.l)(this, WU), null), this._viewOffset = new KU.s(0, 0, 0), this._globalOffset = new KU.s(0, 0, 0), this._inertialPanning = KU.s.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(UU, jU) {
          let eU;
          const nU = .01 * UU * this.wheelDeltaPercentage * jU;
          return eU = UU > 0 ? nU / (1 + this.wheelDeltaPercentage) : nU * (1 + this.wheelDeltaPercentage), eU
        }
        attachControl(UU) {
          UU = RU.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = jU => {
            if (jU.type !== uU.c.POINTERWHEEL) return;
            const eU = jU.event;
            let nU;
            const FU = eU.deltaMode === EU.e.DOM_DELTA_LINE ? 40 : 1,
              OU = -eU.deltaY * FU;
            if (this.customComputeDeltaFromMouseWheel) nU = this.customComputeDeltaFromMouseWheel(OU, this, eU);
            else if (this.wheelDeltaPercentage) {
              if (nU = this._computeDeltaFromMouseWheelLegacyEvent(OU, this.camera.radius), nU > 0) {
                const UU = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let jU = this.camera.radius,
                  eU = UU + nU;
                for (let nU = 0; nU < 20 && !(jU <= eU) && !(Math.abs(eU * this.camera.inertia) < .001); nU++) jU -= eU, eU *= this.camera.inertia;
                jU = (0, TU.e)(jU, 0, Number.MAX_VALUE), nU = this._computeDeltaFromMouseWheelLegacyEvent(OU, jU)
              }
            } else {
              const UU = this.camera.movement.input.getEntry("wheel", "zoom");
              nU = OU * (UU?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            nU && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(nU)) : this.camera.movement.zoomAccumulatedPixels += nU), eU.preventDefault && (UU || eU.preventDefault())
          }, this._observer = this.camera.j_()._inputManager._addCameraPointerObserver(this._wheel, uU.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.RP(0)
        }
        detachControl() {
          this._observer && (this.camera.j_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const UU = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(UU.inertialAlphaOffset) + Math.abs(UU.inertialBetaOffset) + Math.abs(UU.inertialRadiusOffset)) {
            this._updateHitPlane(), UU.target.addInPlace(this._inertialPanning), UU.radius -= this._zoomToMouseRadiusOffset;
            const jU = UU.movement.getFrameIndependentDecay(UU.inertia);
            this._inertialPanning.scaleInPlace(jU), this._zoomToMouseRadiusOffset *= jU, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < lU.d && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const UU = this.camera,
            jU = UU.target.subtract(UU.position);
          this._hitPlane = oU.c.FromPositionAndNormal(UU.target, jU)
        }
        _getPosition() {
          const UU = this.camera,
            jU = UU.j_(),
            eU = jU.createPickingRay(jU.pointerX, jU.pointerY, KU.e.Identity(), UU, !1);
          0 === UU.targetScreenOffset.x && 0 === UU.targetScreenOffset.y || (this._viewOffset.set(UU.targetScreenOffset.x, UU.targetScreenOffset.y, 0), UU.getViewMatrix().invertToRef(UU._cameraTransformMatrix), this._globalOffset = KU.s.TransformNormal(this._viewOffset, UU._cameraTransformMatrix), eU.origin.addInPlace(this._globalOffset));
          let nU = 0;
          return this._hitPlane && (nU = eU.intersectsPlane(this._hitPlane) ?? 0), eU.origin.addInPlace(eU.direction.scaleInPlace(nU))
        }
        _zoomToMouse(UU) {
          const jU = this.camera,
            eU = 1 - jU.inertia,
            nU = jU.movement.getFrameIndependentInputScale(jU.inertia);
          if (jU.lowerRadiusLimit) {
            const FU = jU.lowerRadiusLimit ?? 0;
            jU.radius - (this._zoomToMouseRadiusOffset + UU * nU) / eU < FU && (UU = ((jU.radius - FU) * eU - this._zoomToMouseRadiusOffset) / nU)
          }
          if (jU.upperRadiusLimit) {
            const FU = jU.upperRadiusLimit ?? 0;
            jU.radius - (this._zoomToMouseRadiusOffset + UU * nU) / eU > FU && (UU = ((jU.radius - FU) * eU - this._zoomToMouseRadiusOffset) / nU)
          }
          const FU = UU / eU / jU.radius,
            OU = this._getPosition(),
            pU = KU.n.mN[6];
          OU.subtractToRef(jU.target, pU), pU.scaleInPlace(FU), pU.scaleInPlace(eU), pU.scaleInPlace(nU), this._inertialPanning.addInPlace(pU), this._zoomToMouseRadiusOffset += UU * nU
        }
        _zeroIfClose(UU) {
          Math.abs(UU.x) < lU.d && (UU.x = 0), Math.abs(UU.y) < lU.d && (UU.y = 0), Math.abs(UU.z) < lU.d && (UU.z = 0)
        }
      }, (() => {
        const KU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jU = [(0, OU.L)()], eU = [(0, OU.L)()], nU = [(0, OU.L)()], (0, FU.i)(null, null, jU, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelPrecision" in UU,
            get: UU => UU.wheelPrecision,
            set: (UU, jU) => {
              UU.wheelPrecision = jU
            }
          },
          metadata: KU
        }, pU, wU), (0, FU.i)(null, null, eU, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: UU => "zoomToMouseLocation" in UU,
            get: UU => UU.zoomToMouseLocation,
            set: (UU, jU) => {
              UU.zoomToMouseLocation = jU
            }
          },
          metadata: KU
        }, qU, AU), (0, FU.i)(null, null, nU, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: UU => "wheelDeltaPercentage" in UU,
            get: UU => UU.wheelDeltaPercentage,
            set: (UU, jU) => {
              UU.wheelDeltaPercentage = jU
            }
          },
          metadata: KU
        }, JU, WU), KU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: KU
        })
      })(), UU
    })();
    DU.b.ArcRotateCameraMouseWheelInput = BU;
    var ZU, rU, YU = eU(43429);
    class IU extends DU.c {
      constructor(UU) {
        super(UU)
      }
      addMouseWheel() {
        return this.add(new BU), this
      }
      addPointers() {
        return this.add(new cU), this
      }
      addKeyboard() {
        return this.add(new XU), this
      }
    }(ZU = IU.prototype).addVRDeviceOrientation ?? (ZU.addVRDeviceOrientation = (0, YU.j)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (rU = IU.prototype).addGamepad ?? (rU.addGamepad = (0, YU.j)("ArcRotateCameraInputsManager", "addGamepad"));
    var GU = eU(43576),
      hU = eU(43823),
      VU = eU(43832);
    class yU extends hU.d {
      constructor(UU, jU, eU) {
        super(UU, jU, eU), this.input = new VU.c({
          pan: (UU, jU) => {
            this.panAccumulatedPixels.x += UU, this.panAccumulatedPixels.y += jU
          },
          rotate: (UU, jU) => {
            this.rotationAccumulatedPixels.x += UU, this.rotationAccumulatedPixels.y += jU
          },
          zoom: UU => {
            this.zoomAccumulatedPixels += UU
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

    function iU(UU, jU) {
      return isNaN(UU) ? jU : UU
    }
    let gU = (() => {
        var UU;
        let jU, eU, nU, wU, uU, AU, WU, aU, DU, LU, SU, cU, NU, XU, oU, EU, BU, ZU, rU, YU, GU, hU, VU, gU, QU, CU, mU, kU, sU = HU.b,
          bU = [],
          MU = [],
          xU = [],
          vU = [],
          PU = [],
          dU = [],
          Uj = [],
          jj = [],
          ej = [],
          nj = [],
          Fj = [],
          Oj = [],
          pj = [],
          Kj = [],
          Tj = [],
          wj = [],
          qj = [],
          uj = [],
          Aj = [],
          lj = [],
          Jj = [],
          Wj = [],
          aj = [],
          zj = [],
          fj = [],
          tj = [],
          Hj = [],
          Dj = [],
          Rj = [],
          Lj = [],
          Sj = [],
          cj = [],
          Nj = [],
          Xj = [],
          oj = [],
          Ej = [],
          Bj = [],
          Zj = [],
          rj = [],
          Yj = [],
          Ij = [],
          Gj = [],
          hj = [],
          Vj = [],
          yj = [],
          ij = [],
          gj = [];
        return UU = class extends sU {
          get target() {
            return this.iu
          }
          set target(UU) {
            this.setTarget(UU)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(UU) {
            UU && this.setTarget(UU)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(UU) {
            this.setPosition(UU)
          }
          set upVector(UU) {
            this._upToYMatrix || (this._yToUpMatrix = new KU.e, this._upToYMatrix = new KU.e, this._upVector = KU.s.Zero()), UU.normalize(), this._upVector.Ix(UU), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            KU.e.RotationAlignToRef(KU.s.UpReadOnly, this._upVector, this._yToUpMatrix), KU.e.RotationAlignToRef(this._upVector, KU.s.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const UU = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(UU) < this._rotationEpsilon ? 0 : UU
          }
          set inertialAlphaOffset(UU) {
            this._inertialAlphaOffset = UU, 0 === UU && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const UU = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(UU) < this._rotationEpsilon ? 0 : UU
          }
          set inertialBetaOffset(UU) {
            this._inertialBetaOffset = UU, 0 === UU && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const UU = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(UU) < this._rotationEpsilon ? 0 : UU
          }
          set inertialRadiusOffset(UU) {
            this._inertialRadiusOffset = UU, 0 === UU && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(UU) {
            this._panningInertia = UU, this.movement && (this.movement.panInertia = UU)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(UU) {
            this._inertia = UU, this.movement && (this.movement.rotationInertia = UU, this.movement.zoomInertia = UU)
          }
          get angularSensibilityX() {
            const UU = this.inputs.attached.pointers;
            return UU ? UU.angularSensibilityX : 0
          }
          set angularSensibilityX(UU) {
            const jU = this.inputs.attached.pointers;
            jU && (jU.angularSensibilityX = UU)
          }
          get angularSensibilityY() {
            const UU = this.inputs.attached.pointers;
            return UU ? UU.angularSensibilityY : 0
          }
          set angularSensibilityY(UU) {
            const jU = this.inputs.attached.pointers;
            jU && (jU.angularSensibilityY = UU)
          }
          get pinchPrecision() {
            const UU = this.inputs.attached.pointers;
            return UU ? UU.pinchPrecision : 0
          }
          set pinchPrecision(UU) {
            const jU = this.inputs.attached.pointers;
            jU && (jU.pinchPrecision = UU)
          }
          get pinchDeltaPercentage() {
            const UU = this.inputs.attached.pointers;
            return UU ? UU.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(UU) {
            const jU = this.inputs.attached.pointers;
            jU && (jU.pinchDeltaPercentage = UU)
          }
          get useNaturalPinchZoom() {
            const UU = this.inputs.attached.pointers;
            return !!UU && UU.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(UU) {
            const jU = this.inputs.attached.pointers;
            jU && (jU.useNaturalPinchZoom = UU)
          }
          get panningSensibility() {
            const UU = this.inputs.attached.pointers;
            return UU ? UU.panningSensibility : 0
          }
          set panningSensibility(UU) {
            const jU = this.inputs.attached.pointers;
            jU && (jU.panningSensibility = UU)
          }
          get keysUp() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysUp : []
          }
          set keysUp(UU) {
            const jU = this.inputs.attached.keyboard;
            jU && (jU.keysUp = UU)
          }
          get keysDown() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysDown : []
          }
          set keysDown(UU) {
            const jU = this.inputs.attached.keyboard;
            jU && (jU.keysDown = UU)
          }
          get keysLeft() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysLeft : []
          }
          set keysLeft(UU) {
            const jU = this.inputs.attached.keyboard;
            jU && (jU.keysLeft = UU)
          }
          get keysRight() {
            const UU = this.inputs.attached.keyboard;
            return UU ? UU.keysRight : []
          }
          set keysRight(UU) {
            const jU = this.inputs.attached.keyboard;
            jU && (jU.keysRight = UU)
          }
          get wheelPrecision() {
            const UU = this.inputs.attached.mousewheel;
            return UU ? UU.wheelPrecision : 0
          }
          set wheelPrecision(UU) {
            const jU = this.inputs.attached.mousewheel;
            jU && (jU.wheelPrecision = UU)
          }
          get zoomToMouseLocation() {
            const UU = this.inputs.attached.mousewheel;
            return !!UU && UU.zoomToMouseLocation
          }
          set zoomToMouseLocation(UU) {
            const jU = this.inputs.attached.mousewheel;
            jU && (jU.zoomToMouseLocation = UU)
          }
          get wheelDeltaPercentage() {
            const UU = this.inputs.attached.mousewheel;
            return UU ? UU.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(UU) {
            const jU = this.inputs.attached.mousewheel;
            jU && (jU.wheelDeltaPercentage = UU)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(UU) {
            this._useCtrlForPanningInternal = UU;
            const jU = this.movement.input,
              eU = jU.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !UU && eU ? jU.inputMap.splice(jU.inputMap.indexOf(eU), 1) : UU && !eU && jU.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const nU = jU.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !UU && nU ? jU.inputMap.splice(jU.inputMap.indexOf(nU), 1) : UU && !nU && jU.addEntry({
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
          set _panningMouseButton(UU) {
            this._panningMouseButtonInternal = UU;
            const jU = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            jU && (jU.button = UU)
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
          set useBouncingBehavior(UU) {
            UU !== this.useBouncingBehavior && (UU ? (this._bouncingBehavior = new zU, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(UU) {
            UU !== this.useFramingBehavior && (UU ? (this._framingBehavior = new fU, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(UU) {
            UU !== this.useAutoRotationBehavior && (UU ? (this._autoRotationBehavior = new JU, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(UU, jU, eU, nU, OU, TU) {
            var wU;
            let qU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(UU, KU.s.Zero(), TU, qU), wU = this, this.alpha = ((0, FU.l)(this, bU), (0, FU.l)(this, MU, void 0)), this.beta = ((0, FU.l)(this, xU), (0, FU.l)(this, vU, void 0)), this.radius = ((0, FU.l)(this, PU), (0, FU.l)(this, dU, void 0)), this.overrideCloneAlphaBetaRadius = ((0, FU.l)(this, Uj), (0, FU.l)(this, jj, void 0)), this.iu = ((0, FU.l)(this, ej), (0, FU.l)(this, nj, void 0)), this._targetHost = ((0, FU.l)(this, Fj), (0, FU.l)(this, Oj, void 0)), this._upToYMatrix = (0, FU.l)(this, pj), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, FU.l)(this, Kj, null), this.upperAlphaLimit = ((0, FU.l)(this, Tj), (0, FU.l)(this, wj, null)), this.lowerBetaLimit = ((0, FU.l)(this, qj), (0, FU.l)(this, uj, .01)), this.upperBetaLimit = ((0, FU.l)(this, Aj), (0, FU.l)(this, lj, Math.PI - .01)), this.lowerRadiusLimit = ((0, FU.l)(this, Jj), (0, FU.l)(this, Wj, null)), this.upperRadiusLimit = ((0, FU.l)(this, aj), (0, FU.l)(this, zj, null)), this.lowerTargetYLimit = ((0, FU.l)(this, fj), (0, FU.l)(this, tj, -1 / 0)), this.inertialPanningX = ((0, FU.l)(this, Hj), (0, FU.l)(this, Dj, 0)), this.inertialPanningY = ((0, FU.l)(this, Rj), (0, FU.l)(this, Lj, 0)), this.pinchToPanMaxDistance = ((0, FU.l)(this, Sj), (0, FU.l)(this, cj, 20)), this.panningDistanceLimit = ((0, FU.l)(this, Nj), (0, FU.l)(this, Xj, null)), this.panningOriginTarget = ((0, FU.l)(this, oj), (0, FU.l)(this, Ej, KU.s.Zero())), this._panningInertia = ((0, FU.l)(this, Bj), .9), this._inertia = .9, this.zoomOnFactor = (0, FU.l)(this, Zj, 1), this.targetScreenOffset = ((0, FU.l)(this, rj), (0, FU.l)(this, Yj, KU.p.Zero())), this.allowUpsideDown = ((0, FU.l)(this, Ij), (0, FU.l)(this, Gj, !0)), this.useInputToRestoreState = ((0, FU.l)(this, hj), (0, FU.l)(this, Vj, !0)), this.restoreStateInterpolationFactor = ((0, FU.l)(this, yj), (0, FU.l)(this, ij, 0)), this._currentInterpolationFactor = ((0, FU.l)(this, gj), 0), this._viewMatrix = new KU.e, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new KU.s(1, 1, 0), this._transformedDirection = new KU.s, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new pU.e, this.checkCollisions = !1, this.collisionRadius = new KU.s(.5, .5, .5), this._previousPosition = KU.s.Zero(), this._collisionVelocity = KU.s.Zero(), this._newPosition = KU.s.Zero(), this._computationVector = KU.s.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new KU.s(NaN, NaN, NaN), this._goalTargetScreenOffset = new KU.p(NaN, NaN), this._onCollisionPositionChange = function(UU, jU) {
              let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              eU ? (wU.setPosition(jU), wU.WJ && wU.WJ(eU)) : wU._previousPosition.Ix(wU._position);
              const nU = Math.cos(wU.alpha),
                FU = Math.sin(wU.alpha),
                OU = Math.cos(wU.beta);
              let pU = Math.sin(wU.beta);
              0 === pU && (pU = 1e-4);
              const KU = wU._getTargetPosition();
              wU._computationVector.ceU(wU.radius * nU * pU, wU.radius * OU, wU.radius * FU * pU), KU.addToRef(wU._computationVector, wU._newPosition), wU._position.Ix(wU._newPosition);
              let TU = wU.upVector;
              wU.allowUpsideDown && wU.beta < 0 && (TU = TU.clone(), TU = TU.BA()), wU._computeViewMatrix(wU._position, KU, TU), wU._viewMatrix.addAtIndex(12, wU.targetScreenOffset.x), wU._viewMatrix.addAtIndex(13, wU.targetScreenOffset.y), wU._collisionTriggered = !1
            }, this.iu = KU.s.Zero(), OU && this.setTarget(OU), this.alpha = jU, this.beta = eU, this.radius = nU, this.getViewMatrix(), this.inputs = new IU(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new yU(this.j_(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.iu = new KU.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = KU.p.Zero()
          }
          _updateCache(UU) {
            UU || super._updateCache(), this._cache.iu.Ix(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.Ix(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const UU = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? UU.addToRef(this._targetBoundingCenter, this.iu) : this.iu.Ix(UU)
            }
            const UU = this._getLockedTargetPosition();
            return UU || this.iu
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > lU.d && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              OU = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != OU ? this._currentInterpolationFactor = OU : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = iU(UU, this._goalAlpha), this._goalBeta = iU(jU, this._goalBeta), this._goalRadius = iU(eU, this._goalRadius), this._goalTarget.set(iU(nU.x, this._goalTarget.x), iU(nU.y, this._goalTarget.y), iU(nU.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(iU(FU.x, this._goalTargetScreenOffset.x), iU(FU.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, TU.e)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, TU.e)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, TU.e)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, TU.e)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.iu.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(UU, jU) {
            let eU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const FU = arguments;
            jU = RU.f.BackCompatCameraNoPreventDefault(FU), this._useCtrlForPanning = eU, this._panningMouseButton = nU, "boolean" === typeof FU[0] && (FU.length > 1 && (this._useCtrlForPanning = FU[1]), FU.length > 2 && (this._panningMouseButton = FU[2])), this.inputs.attachElement(jU), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(UU, jU, eU) {
            const nU = this.invertRotation ? -1 : 1;
            let FU = UU * this._calculateHandednessMultiplier();
            this.beta < 0 && (FU *= -1), this.alpha += FU * nU, this.beta += jU * nU, this.radius -= eU
          }
          _applyPanDelta(UU, jU) {
            const eU = KU.n.mN[0].ceU(UU, jU, jU);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), eU.multiplyInPlace(this.panningAxis), KU.s.TransformNormalToRef(eU, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const UU = this.upVector,
                jU = KU.s.CrossToRef(this._transformedDirection, UU, this._transformedDirection);
              KU.s.CrossToRef(UU, jU, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.iu);
                KU.s.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.iu.Ix(this._transformedDirection)
              } else {
                if (this.parent) {
                  const UU = KU.n.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(UU), UU.transposeToRef(UU), KU.s.TransformCoordinatesToRef(this._transformedDirection, UU, this._transformedDirection)
                }
                this.iu.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let UU = !1;
            this.movement.computeCurrentFrameDeltas();
            const jU = this.movement.rotationDeltaCurrentFrame,
              eU = this.movement.zoomDeltaCurrentFrame,
              nU = this.movement.panDeltaCurrentFrame;
            if (0 === jU.x && 0 === jU.y && 0 === eU && 0 === nU.x && 0 === nU.y || (UU = !0, 0 === jU.x && 0 === jU.y && 0 === eU || this._applyRotationAndZoomDelta(jU.x, jU.y, eU), 0 === nU.x && 0 === nU.y || this._applyPanDelta(nU.x, nU.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), UU = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const jU = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < jU && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < jU && (this.inertialPanningY = 0), UU = !0
            }
            if (UU) this.stopInterpolation();
            else if (this._isInterpolating) {
              let UU = !1;
              const jU = this._scene.ZH().getDeltaTime() / 1e3,
                eU = 1 - Math.pow(2, -jU / this._currentInterpolationFactor),
                nU = iU(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const jU = KU.n.mN[0].set(iU(this._goalTarget.x, this.iu.x), iU(this._goalTarget.y, this.iu.y), iU(this._goalTarget.z, this.iu.z));
                KU.s.LerpToRef(this.target, jU, eU, this.iu), 10 * KU.s.Distance(this.target, jU) / nU < lU.d ? (this._goalTarget.set(NaN, NaN, NaN), this.target.Ix(jU), this.setTarget(this.target, !1, !0, !0)) : UU = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const jU = KU.g.RotationAlphaBetaGammaToRef(iU(this._goalAlpha, this.alpha), iU(this._goalBeta, this.beta), 0, KU.n.Quaternion[0]),
                  nU = KU.g.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, KU.n.Quaternion[1]),
                  FU = KU.g.SlerpToRef(nU, jU, eU, KU.n.Quaternion[2]);
                FU.normalize();
                const OU = FU.toAlphaBetaGammaToRef(KU.n.mN[0]);
                if (this.alpha = OU.x, this.beta = OU.y, FU.isApprox(jU, lU.d / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const UU = jU.toAlphaBetaGammaToRef(KU.n.mN[0]);
                  this.alpha = UU.x, this.beta = UU.y
                } else UU = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (nU - this.radius) * eU, Math.abs(nU / this.radius - 1) < lU.d ? (this._goalRadius = NaN, this.radius = nU) : UU = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const jU = KU.n.Vector2[0].set(iU(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), iU(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                KU.p.LerpToRef(this.targetScreenOffset, jU, eU, this.targetScreenOffset), KU.p.Distance(this.targetScreenOffset, jU) < lU.d ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.Ix(jU)) : UU = !0
              }
              this._isInterpolating = UU
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || KU.s.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const UU = this.alpha;
            var jU, eU;
            this.alpha = function(UU) {
              let jU = Math.PI / 2;
              return 0 === UU.x && 0 === UU.z || (jU = Math.acos(UU.x / Math.sqrt(Math.pow(UU.x, 2) + Math.pow(UU.z, 2)))), UU.z < 0 && (jU = 2 * Math.PI - jU), jU
            }(this._computationVector), this.beta = (jU = this._computationVector.y, eU = this.radius, Math.acos(jU / eU));
            const nU = Math.round((UU - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * nU * Math.PI, this._checkLimits()
          }
          setPosition(UU) {
            this._position.equals(UU) || (this._position.Ix(UU), this.rebuildAnglesAndRadius())
          }
          setTarget(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (nU = this.overrideCloneAlphaBetaRadius ?? nU, UU.computeWorldMatrix) jU && UU.e_ ? this._targetBoundingCenter = UU.e_().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, UU.computeWorldMatrix(), this._targetHost = UU, this.iu = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const jU = UU,
                nU = this._getTargetPosition();
              if (nU && !eU && nU.equals(jU)) return;
              this._targetHost = null, this.iu = jU, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            nU || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const UU = Math.cos(this.alpha),
              jU = Math.sin(this.alpha),
              eU = Math.cos(this.beta);
            let nU = Math.sin(this.beta);
            0 === nU && (nU = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const FU = this._getTargetPosition();
            if (this._computationVector.ceU(this.radius * UU * nU, this.radius * eU, this.radius * jU * nU), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || KU.s.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), FU.addToRef(this._computationVector, this._newPosition), this.j_().collisionsEnabled && this.checkCollisions) {
              const UU = this.j_().collisionCoordinator;
              this._collider || (this._collider = UU.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, UU.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.Ix(this._newPosition);
              let UU = this.upVector;
              this.allowUpsideDown && nU < 0 && (UU = UU.BA()), this._computeViewMatrix(this._position, FU, UU), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.Ix(FU), this._viewMatrix
          }
          zoomOn(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            UU = UU || this.j_().meshes;
            const eU = qU.c.MinMax(UU);
            let nU = this._calculateLowerRadiusFromModelBoundingSphere(eU.min, eU.max);
            if (nU = Math.max(Math.min(nU, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = nU * this.zoomOnFactor, this.mode === tU.c.ORTHOGRAPHIC_CAMERA) {
              const UU = this.j_().ZH().getAspectRatio(this),
                jU = nU * this.zoomOnFactor / 2;
              this.orthoLeft = -jU * UU, this.orthoRight = jU * UU, this.orthoBottom = -jU, this.orthoTop = jU
            }
            this.focusOn({
              min: eU.min,
              max: eU.max,
              distance: nU
            }, jU)
          }
          focusOn(UU) {
            let jU, eU, nU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === UU.min) {
              const nU = UU || this.j_().meshes;
              jU = qU.c.MinMax(nU), eU = KU.s.Distance(jU.min, jU.max)
            } else {
              jU = UU, eU = UU.distance
            }
            this.iu = qU.c.Center(jU), nU || (this.maxZ = 2 * eU)
          }
          createRigCamera(jU, eU) {
            let nU = 0;
            switch (this.cameraRigMode) {
              case tU.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case tU.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case tU.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case tU.c.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case tU.c.RIG_MODE_VR:
                nU = this._cameraRigParams.stereoHalfAngle * (0 === eU ? 1 : -1);
                break;
              case tU.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                nU = this._cameraRigParams.stereoHalfAngle * (0 === eU ? -1 : 1)
            }
            const FU = new UU(jU, this.alpha + nU, this.beta, this.radius, this.iu, this.j_());
            return FU._cameraRigParams = {}, FU.isRigCamera = !0, FU.rigParent = this, FU.upVector = this.upVector, FU.mode = this.mode, FU.orthoLeft = this.orthoLeft, FU.orthoRight = this.orthoRight, FU.orthoBottom = this.orthoBottom, FU.orthoTop = this.orthoTop, FU
          }
          _updateRigCameras() {
            const UU = this._rigCameras[0],
              jU = this._rigCameras[1];
            switch (UU.beta = jU.beta = this.beta, this.cameraRigMode) {
              case tU.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case tU.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case tU.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case tU.c.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case tU.c.RIG_MODE_VR:
                UU.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, jU.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case tU.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                UU.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, jU.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(UU, jU) {
            let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const nU = KU.s.Distance(UU, jU),
              FU = this.j_().ZH().getAspectRatio(this),
              OU = Math.tan(this.fov / 2),
              pU = OU * FU,
              TU = .5 * nU * eU,
              wU = TU * Math.sqrt(1 + 1 / (pU * pU)),
              qU = TU * Math.sqrt(1 + 1 / (OU * OU));
            return Math.max(wU, qU)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const pU = "function" === typeof Symbol && Symbol.metadata ? Object.create(sU[Symbol.metadata] ?? null) : void 0;
          jU = [(0, OU.L)()], eU = [(0, OU.L)()], nU = [(0, OU.L)()], wU = [(0, OU.L)()], uU = [(0, OU.I)("target")], AU = [(0, OU.w)("targetHost")], WU = [(0, OU.L)()], aU = [(0, OU.L)()], DU = [(0, OU.L)()], LU = [(0, OU.L)()], SU = [(0, OU.L)()], cU = [(0, OU.L)()], NU = [(0, OU.L)()], XU = [(0, OU.L)()], oU = [(0, OU.L)()], EU = [(0, OU.L)()], BU = [(0, OU.L)()], ZU = [(0, OU.L)()], rU = [(0, OU.L)()], YU = [(0, OU.L)()], GU = [(0, OU.I)()], hU = [(0, OU.L)()], VU = [(0, OU.L)()], gU = [(0, OU.L)()], QU = [(0, OU.E)()], CU = [(0, OU.L)()], mU = [(0, OU.L)()], kU = [(0, OU.L)()], (0, FU.i)(UU, null, WU, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: UU => "inertialAlphaOffset" in UU,
              get: UU => UU.inertialAlphaOffset
            },
            metadata: pU
          }, null, bU), (0, FU.i)(UU, null, aU, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: UU => "inertialBetaOffset" in UU,
              get: UU => UU.inertialBetaOffset
            },
            metadata: pU
          }, null, bU), (0, FU.i)(UU, null, DU, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: UU => "inertialRadiusOffset" in UU,
              get: UU => UU.inertialRadiusOffset
            },
            metadata: pU
          }, null, bU), (0, FU.i)(UU, null, hU, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: UU => "panningInertia" in UU,
              get: UU => UU.panningInertia
            },
            metadata: pU
          }, null, bU), (0, FU.i)(UU, null, VU, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: UU => "zoomToMouseLocation" in UU,
              get: UU => UU.zoomToMouseLocation
            },
            metadata: pU
          }, null, bU), (0, FU.i)(null, null, jU, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: UU => "alpha" in UU,
              get: UU => UU.alpha,
              set: (UU, jU) => {
                UU.alpha = jU
              }
            },
            metadata: pU
          }, MU, xU), (0, FU.i)(null, null, eU, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: UU => "beta" in UU,
              get: UU => UU.beta,
              set: (UU, jU) => {
                UU.beta = jU
              }
            },
            metadata: pU
          }, vU, PU), (0, FU.i)(null, null, nU, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: UU => "radius" in UU,
              get: UU => UU.radius,
              set: (UU, jU) => {
                UU.radius = jU
              }
            },
            metadata: pU
          }, dU, Uj), (0, FU.i)(null, null, wU, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: UU => "overrideCloneAlphaBetaRadius" in UU,
              get: UU => UU.overrideCloneAlphaBetaRadius,
              set: (UU, jU) => {
                UU.overrideCloneAlphaBetaRadius = jU
              }
            },
            metadata: pU
          }, jj, ej), (0, FU.i)(null, null, uU, {
            kind: "field",
            name: "iu",
            static: !1,
            private: !1,
            access: {
              has: UU => "iu" in UU,
              get: UU => UU.iu,
              set: (UU, jU) => {
                UU.iu = jU
              }
            },
            metadata: pU
          }, nj, Fj), (0, FU.i)(null, null, AU, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: UU => "_targetHost" in UU,
              get: UU => UU._targetHost,
              set: (UU, jU) => {
                UU._targetHost = jU
              }
            },
            metadata: pU
          }, Oj, pj), (0, FU.i)(null, null, LU, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "lowerAlphaLimit" in UU,
              get: UU => UU.lowerAlphaLimit,
              set: (UU, jU) => {
                UU.lowerAlphaLimit = jU
              }
            },
            metadata: pU
          }, Kj, Tj), (0, FU.i)(null, null, SU, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "upperAlphaLimit" in UU,
              get: UU => UU.upperAlphaLimit,
              set: (UU, jU) => {
                UU.upperAlphaLimit = jU
              }
            },
            metadata: pU
          }, wj, qj), (0, FU.i)(null, null, cU, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "lowerBetaLimit" in UU,
              get: UU => UU.lowerBetaLimit,
              set: (UU, jU) => {
                UU.lowerBetaLimit = jU
              }
            },
            metadata: pU
          }, uj, Aj), (0, FU.i)(null, null, NU, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "upperBetaLimit" in UU,
              get: UU => UU.upperBetaLimit,
              set: (UU, jU) => {
                UU.upperBetaLimit = jU
              }
            },
            metadata: pU
          }, lj, Jj), (0, FU.i)(null, null, XU, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "lowerRadiusLimit" in UU,
              get: UU => UU.lowerRadiusLimit,
              set: (UU, jU) => {
                UU.lowerRadiusLimit = jU
              }
            },
            metadata: pU
          }, Wj, aj), (0, FU.i)(null, null, oU, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "upperRadiusLimit" in UU,
              get: UU => UU.upperRadiusLimit,
              set: (UU, jU) => {
                UU.upperRadiusLimit = jU
              }
            },
            metadata: pU
          }, zj, fj), (0, FU.i)(null, null, EU, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "lowerTargetYLimit" in UU,
              get: UU => UU.lowerTargetYLimit,
              set: (UU, jU) => {
                UU.lowerTargetYLimit = jU
              }
            },
            metadata: pU
          }, tj, Hj), (0, FU.i)(null, null, BU, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: UU => "inertialPanningX" in UU,
              get: UU => UU.inertialPanningX,
              set: (UU, jU) => {
                UU.inertialPanningX = jU
              }
            },
            metadata: pU
          }, Dj, Rj), (0, FU.i)(null, null, ZU, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: UU => "inertialPanningY" in UU,
              get: UU => UU.inertialPanningY,
              set: (UU, jU) => {
                UU.inertialPanningY = jU
              }
            },
            metadata: pU
          }, Lj, Sj), (0, FU.i)(null, null, rU, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: UU => "pinchToPanMaxDistance" in UU,
              get: UU => UU.pinchToPanMaxDistance,
              set: (UU, jU) => {
                UU.pinchToPanMaxDistance = jU
              }
            },
            metadata: pU
          }, cj, Nj), (0, FU.i)(null, null, YU, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: UU => "panningDistanceLimit" in UU,
              get: UU => UU.panningDistanceLimit,
              set: (UU, jU) => {
                UU.panningDistanceLimit = jU
              }
            },
            metadata: pU
          }, Xj, oj), (0, FU.i)(null, null, GU, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: UU => "panningOriginTarget" in UU,
              get: UU => UU.panningOriginTarget,
              set: (UU, jU) => {
                UU.panningOriginTarget = jU
              }
            },
            metadata: pU
          }, Ej, Bj), (0, FU.i)(null, null, gU, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: UU => "zoomOnFactor" in UU,
              get: UU => UU.zoomOnFactor,
              set: (UU, jU) => {
                UU.zoomOnFactor = jU
              }
            },
            metadata: pU
          }, Zj, rj), (0, FU.i)(null, null, QU, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: UU => "targetScreenOffset" in UU,
              get: UU => UU.targetScreenOffset,
              set: (UU, jU) => {
                UU.targetScreenOffset = jU
              }
            },
            metadata: pU
          }, Yj, Ij), (0, FU.i)(null, null, CU, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: UU => "allowUpsideDown" in UU,
              get: UU => UU.allowUpsideDown,
              set: (UU, jU) => {
                UU.allowUpsideDown = jU
              }
            },
            metadata: pU
          }, Gj, hj), (0, FU.i)(null, null, mU, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: UU => "useInputToRestoreState" in UU,
              get: UU => UU.useInputToRestoreState,
              set: (UU, jU) => {
                UU.useInputToRestoreState = jU
              }
            },
            metadata: pU
          }, Vj, yj), (0, FU.i)(null, null, kU, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: UU => "restoreStateInterpolationFactor" in UU,
              get: UU => UU.restoreStateInterpolationFactor,
              set: (UU, jU) => {
                UU.restoreStateInterpolationFactor = jU
              }
            },
            metadata: pU
          }, ij, gj), pU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pU
          })
        })(), UU
      })(),
      QU = !1;
    QU || (QU = !0, wU.d.AddNodeConstructor("ArcRotateCamera", ((UU, jU) => () => new gU(UU, 0, 0, 1, KU.s.Zero(), jU))), (0, GU.d)("BABYLON.ArcRotateCamera", gU))
  },
  45964: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => tU
    });
    var nU = eU(43581),
      FU = eU(43589),
      OU = eU(43437),
      pU = eU(43547),
      KU = eU(43579),
      TU = eU(45966),
      wU = eU(43576),
      qU = eU(43381),
      uU = eU(43602),
      AU = eU(43372),
      lU = eU(43397),
      JU = eU(43622),
      WU = eU(43596),
      aU = eU(43648);
    var zU = eU(43443);
    let fU = !1;
    let tU = (() => {
        var UU;
        let jU, eU, wU, tU, HU, DU, RU, LU, SU, cU = KU.c,
          NU = [],
          XU = [],
          oU = [],
          EU = [],
          BU = [],
          ZU = [],
          rU = [],
          YU = [],
          IU = [],
          GU = [],
          hU = [],
          VU = [],
          yU = [],
          iU = [],
          gU = [];
        return UU = class extends cU {
          set boundingBoxSize(UU) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(UU)) return;
            this._boundingBoxSize = UU;
            const jU = this.j_();
            jU && jU.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(UU) {
            this._rotationY = UU, this.setReflectionTextureMatrix(pU.e.RotationY(this._rotationY))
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
          constructor(UU, jU) {
            let eU, FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              OU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              KU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              wU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              uU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              tU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              HU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              DU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              RU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              LU = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              SU = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              cU = arguments.length > 13 ? arguments[13] : void 0,
              QU = arguments.length > 14 ? arguments[14] : void 0;
            super(jU), this._delayedOnLoad = (0, nU.l)(this, NU), this.onLoadObservable = new qU.e, this.url = (0, nU.l)(this, XU, void 0), this.boundingBoxPosition = ((0, nU.l)(this, oU), (0, nU.l)(this, EU, pU.s.Zero())), this._boundingBoxSize = (0, nU.l)(this, BU), this._rotationY = 0, this._files = (0, nU.l)(this, ZU, null), this._forcedExtension = ((0, nU.l)(this, rU), (0, nU.l)(this, YU, null)), this._extensions = ((0, nU.l)(this, IU), (0, nU.l)(this, GU, null)), this._textureMatrix = ((0, nU.l)(this, hU), (0, nU.l)(this, VU, void 0)), this._textureMatrixRefraction = ((0, nU.l)(this, yU), (0, nU.l)(this, iU, new pU.e)), this._format = (0, nU.l)(this, gU), this._buffer = null, fU || (fU = !0, zU.b.prototype._partialLoadFile = function(UU, jU, eU, nU) {
              let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(UU, (UU => {
                eU[jU] = UU, eU._internalCount++, 6 === eU._internalCount && nU(eU)
              }), void 0, void 0, !0, ((UU, jU) => {
                FU && UU && FU(UU.status + " " + UU.statusText, jU)
              }))
            }, zU.b.prototype._cascadeLoadFiles = function(UU, jU, eU) {
              let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const FU = [];
              FU._internalCount = 0;
              for (let OU = 0; OU < 6; OU++) this._partialLoadFile(eU[OU], OU, FU, jU, nU)
            }, zU.b.prototype._cascadeLoadImgs = function(UU, jU, eU, nU) {
              let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                OU = arguments.length > 5 ? arguments[5] : void 0;
              const pU = [];
              pU._internalCount = 0;
              for (let KU = 0; KU < 6; KU++) this._partialLoadImg(nU[KU], KU, pU, UU, jU, eU, FU, OU)
            }, zU.b.prototype._partialLoadImg = function(UU, jU, eU, nU, FU, OU) {
              let pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                KU = arguments.length > 7 ? arguments[7] : void 0;
              const TU = (0, WU.d)();
              (0, JU.p)(UU, (UU => {
                eU[jU] = UU, eU._internalCount++, nU && nU.removePendingData(TU), 6 === eU._internalCount && OU && OU(FU, eU)
              }), ((UU, jU) => {
                nU && nU.removePendingData(TU), pU && pU(UU, jU)
              }), nU ? nU.offlineProvider : null, KU), nU && nU.addPendingData(TU)
            }, zU.b.prototype.createCubeTextureBase = function(UU, jU, eU, nU) {
              let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                pU = arguments.length > 6 ? arguments[6] : void 0,
                KU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                TU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                wU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                qU = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                uU = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                JU = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                WU = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                zU = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                fU = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const tU = uU || new AU.d(this, 7);
              tU.isCube = !0, tU.url = UU, tU.generateMipMaps = !nU, tU._lodGenerationScale = wU, tU._lodGenerationOffset = qU, tU._useSRGBBuffer = !!zU && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!nU), tU !== uU && (tU.label = UU.substring(0, 60)), this._doNotHandleContextLost || (tU._extension = KU, tU._files = eU, tU._buffer = fU);
              const HU = UU;
              this._transformTextureUrl && !uU && (UU = this._transformTextureUrl(UU));
              const DU = KU ?? function(UU) {
                  const jU = UU.split("?")[0],
                    eU = jU.lastIndexOf(".");
                  return eU > -1 ? jU.substring(eU).toLowerCase() : ""
                }(UU),
                RU = (0, aU.b)(DU),
                LU = (UU, jU) => {
                  tU.dispose(), OU ? OU(UU, jU) : UU && lU.d.Warn(UU)
                },
                SU = (OU, uU) => {
                  UU === HU ? OU && LU(OU.status + " " + OU.statusText, uU) : (lU.d.Warn(`Failed to load ${UU}, falling back to the ${HU}`), this.createCubeTextureBase(HU, jU, eU, !!nU, FU, LU, pU, KU, TU, wU, qU, tU, JU, WU, zU, fU))
                };
              if (RU) RU.then((nU => {
                const OU = UU => {
                  JU && JU(tU, UU), nU.loadCubeData(UU, tU, TU, FU, ((UU, jU) => {
                    LU(UU, jU)
                  }))
                };
                fU ? OU(fU) : eU && 6 === eU.length ? nU.supportCascades ? this._cascadeLoadFiles(jU, (UU => OU(UU.map((UU => new Uint8Array(UU))))), eU, LU) : LU("Textures type does not support cascades.") : this._loadFile(UU, (UU => OU(new Uint8Array(UU))), void 0, jU ? jU.offlineProvider || null : void 0, !0, SU)
              }));
              else {
                if (!eU || 0 === eU.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(jU, tU, ((UU, jU) => {
                  WU && WU(UU, jU)
                }), eU, LU)
              }
              return this._internalTexturesCache.push(tU), tU
            }), this.name = UU, this.url = UU, this._noMipmap = OU, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = pU.e.Identity(), this.coordinatesMode = TU.e.CUBIC_MODE;
            let CU = null;
            null === FU || Array.isArray(FU) ? (this._noMipmap = OU, this._format = tU, this._createPolynomials = RU, eU = FU, this._loaderOptions = cU, this._useSRGBBuffer = QU, this._lodScale = LU, this._lodOffset = SU) : (eU = FU.extensions ?? null, this._noMipmap = FU.noMipmap ?? !1, KU = FU.files ?? null, CU = FU.buffer ?? null, this._format = FU.format ?? 5, HU = FU.prefiltered ?? !1, DU = FU.forcedExtension ?? null, this._createPolynomials = FU.createPolynomials ?? !1, this._lodScale = FU.lodScale ?? .8, this._lodOffset = FU.lodOffset ?? 0, this._loaderOptions = FU.loaderOptions, this._useSRGBBuffer = FU.useSRGBBuffer, this._sphericalPolynomialTargetSize = FU.sphericalPolynomialTargetSize ?? 0, wU = FU.onLoad ?? null, uU = FU.onError ?? null), (UU || KU) && this.updateURL(UU, DU, wU, HU, uU, eU, this.j_()?.useDelayedTextureLoading, KU, CU)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              KU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              TU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = UU), this.url = UU, jU && (this._forcedExtension = jU);
            const wU = UU.lastIndexOf("."),
              qU = jU || (wU > -1 ? UU.substring(wU).toLowerCase() : ""),
              uU = 0 === qU.indexOf(".dds"),
              AU = 0 === qU.indexOf(".env"),
              lU = 0 === qU.indexOf(".basis");
            if (AU ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = nU, nU && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), KU) this._files = KU;
            else if (lU || AU || uU || OU || (OU = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, OU) {
              for (let jU = 0; jU < OU.length; jU++) this._files.push(UU + OU[jU]);
              this._extensions = OU
            }
            this._buffer = TU, pU ? (this.delayLoadState = 4, this._delayedOnLoad = eU, this._delayedOnError = FU) : this._loadTexture(eU, FU)
          }
          delayLoad(UU) {
            4 === this.delayLoadState && (UU && (this._forcedExtension = UU), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(UU) {
            if (UU.updateFlag === this._textureMatrix.updateFlag) return;
            if (UU.isIdentity() !== this._textureMatrix.isIdentity() && this.j_()?.markAllMaterialsAsDirty(1, (UU => -1 !== UU.getActiveTextures().indexOf(this))), this._textureMatrix = UU, !this.j_()?.useRightHandedSystem) return;
            const jU = pU.n.mN[0],
              eU = pU.n.Quaternion[0],
              nU = pU.n.mN[1];
            this._textureMatrix.decompose(jU, eU, nU), eU.z *= -1, eU.w *= -1, pU.e.ComposeToRef(jU, eU, nU, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.j_()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const eU = this.j_(),
              nU = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const FU = () => {
                this.onLoadObservable.notifyObservers(this), nU && (nU.dispose(), this.j_()?.markAllMaterialsAsDirty(1)), UU && UU()
              },
              pU = (UU, eU) => {
                this._loadingError = !0, this._errorObject = {
                  message: UU,
                  exception: eU
                }, jU && jU(UU, eU), TU.e.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? OU.e.SetImmediate((() => FU())) : this._texture.onLoadedObservable.add((() => FU())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, eU, this._lodScale, this._lodOffset, UU, pU, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, eU, this._files, this._noMipmap, UU, pU, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let jU = 0;
            const eU = this.irradianceTexture,
              nU = uU.b.Clone((() => {
                const eU = new UU(this.url, this.j_() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return jU = eU.uniqueId, eU
              }), this);
            return nU.uniqueId = jU, eU && !this.irradianceTexture && (this.irradianceTexture = eU), nU
          }
        }, (() => {
          const OU = "function" === typeof Symbol && Symbol.metadata ? Object.create(cU[Symbol.metadata] ?? null) : void 0;
          jU = [(0, FU.L)()], eU = [(0, FU.I)()], wU = [(0, FU.I)()], tU = [(0, FU.L)("rotationY")], HU = [(0, FU.L)("files")], DU = [(0, FU.L)("forcedExtension")], RU = [(0, FU.L)("extensions")], LU = [(0, FU.v)("textureMatrix")], SU = [(0, FU.v)("textureMatrixRefraction")], (0, nU.i)(UU, null, wU, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: UU => "boundingBoxSize" in UU,
              get: UU => UU.boundingBoxSize
            },
            metadata: OU
          }, null, NU), (0, nU.i)(UU, null, tU, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: UU => "rotationY" in UU,
              set: (UU, jU) => {
                UU.rotationY = jU
              }
            },
            metadata: OU
          }, null, NU), (0, nU.i)(null, null, jU, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: UU => "url" in UU,
              get: UU => UU.url,
              set: (UU, jU) => {
                UU.url = jU
              }
            },
            metadata: OU
          }, XU, oU), (0, nU.i)(null, null, eU, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: UU => "boundingBoxPosition" in UU,
              get: UU => UU.boundingBoxPosition,
              set: (UU, jU) => {
                UU.boundingBoxPosition = jU
              }
            },
            metadata: OU
          }, EU, BU), (0, nU.i)(null, null, HU, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: UU => "_files" in UU,
              get: UU => UU._files,
              set: (UU, jU) => {
                UU._files = jU
              }
            },
            metadata: OU
          }, ZU, rU), (0, nU.i)(null, null, DU, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: UU => "_forcedExtension" in UU,
              get: UU => UU._forcedExtension,
              set: (UU, jU) => {
                UU._forcedExtension = jU
              }
            },
            metadata: OU
          }, YU, IU), (0, nU.i)(null, null, RU, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: UU => "_extensions" in UU,
              get: UU => UU._extensions,
              set: (UU, jU) => {
                UU._extensions = jU
              }
            },
            metadata: OU
          }, GU, hU), (0, nU.i)(null, null, LU, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: UU => "_textureMatrix" in UU,
              get: UU => UU._textureMatrix,
              set: (UU, jU) => {
                UU._textureMatrix = jU
              }
            },
            metadata: OU
          }, VU, yU), (0, nU.i)(null, null, SU, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: UU => "_textureMatrixRefraction" in UU,
              get: UU => UU._textureMatrixRefraction,
              set: (UU, jU) => {
                UU._textureMatrixRefraction = jU
              }
            },
            metadata: OU
          }, iU, gU), OU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: OU
          })
        })(), UU
      })(),
      HU = !1;

    function DU(UU, jU, eU) {
      let nU = "";
      for (const FU of UU) nU += FU;
      return new tU(nU, jU, null, eU, UU)
    }

    function RU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        nU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const FU = jU.useDelayedTextureLoading;
      jU.useDelayedTextureLoading = !1;
      const OU = new tU(UU, jU, null, !1, null, null, null, void 0, !0, eU, nU);
      return jU.useDelayedTextureLoading = FU, OU
    }

    function LU(UU, jU, eU) {
      const nU = uU.b.Parse((() => {
        let nU = !1;
        return UU.prefiltered && (nU = UU.prefiltered), new tU(eU + (UU.url ?? UU.name), jU, UU.extensions, !1, UU.files || null, null, null, void 0, nU, UU.forcedExtension)
      }), UU, jU);
      if (UU.boundingBoxPosition && (nU.boundingBoxPosition = pU.s.FromArray(UU.boundingBoxPosition)), UU.boundingBoxSize && (nU.boundingBoxSize = pU.s.FromArray(UU.boundingBoxSize)), UU.animations)
        for (let FU = 0; FU < UU.animations.length; FU++) {
          const jU = UU.animations[FU],
            eU = (0, wU.c)("BABYLON.Animation");
          eU && nU.animations.push(eU.Parse(jU))
        }
      return nU
    }
    HU || (HU = !0, tU.CreateFromImages = DU, tU.CreateFromPrefilteredData = RU, tU.Parse = LU, TU.e._CubeTextureParser = LU, (0, wU.d)("BABYLON.CubeTexture", tU))
  },
  46008: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => wU
    });
    var nU = eU(43397),
      FU = eU(45966),
      OU = eU(43486),
      pU = eU(43392),
      KU = eU(43372);
    let TU = !1;
    class wU extends FU.e {
      constructor(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          wU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          qU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          uU = arguments.length > 6 ? arguments[6] : void 0;
        const AU = !eU || eU._isScene;
        super(null, AU ? eU : eU?.OF, AU ? !nU : eU, uU, wU, void 0, void 0, void 0, void 0, qU), TU || (TU = !0, pU.ThinEngine.prototype.createDynamicTexture = function(UU, jU, eU, nU) {
          const FU = new KU.d(this, 4);
          return FU.baseWidth = UU, FU.baseHeight = jU, eU && (UU = this.needPOTTextures ? (0, OU.d)(UU, this._caps.maxTextureSize) : UU, jU = this.needPOTTextures ? (0, OU.d)(jU, this._caps.maxTextureSize) : jU), FU.width = UU, FU.height = jU, FU.isReady = !1, FU.generateMipMaps = eU, FU.samplingMode = nU, this.updateTextureSamplingMode(nU, FU), this._internalTexturesCache.push(FU), FU
        }, pU.ThinEngine.prototype.updateDynamicTexture = function(UU, jU, eU) {
          let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            FU = arguments.length > 4 ? arguments[4] : void 0,
            OU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!UU) return;
          const pU = this._gl,
            KU = pU.TEXTURE_2D,
            TU = this._bindTextureDirectly(KU, UU, !0, OU);
          this._unpackFlipY(void 0 === eU ? UU.invertY : eU), nU && pU.pixelStorei(pU.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const wU = this._getWebGLTextureType(UU.type),
            qU = this._getInternalFormat(FU || UU.format),
            uU = this._getRGBABufferInternalSizedFormat(UU.type, qU);
          pU.texImage2D(KU, 0, uU, qU, wU, jU), UU.generateMipMaps && pU.generateMipmap(KU), TU || this._bindTextureDirectly(KU, null), nU && pU.pixelStorei(pU.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), FU && (UU.format = FU), UU._dynamicTextureSource = jU, UU._premulAlpha = nU, UU.invertY = eU || !1, UU.isReady = !0
        }), this.name = UU, this.wrapU = FU.e.CLAMP_ADDRESSMODE, this.wrapV = FU.e.CLAMP_ADDRESSMODE, this._generateMipMaps = nU;
        const lU = this._getEngine();
        if (!lU) return;
        if (jU.getContext) this._canvas = jU, this._ownCanvas = !1, this._texture = lU.createDynamicTexture(this._canvas.width, this._canvas.height, nU, wU);
        else {
          this._canvas = lU.createCanvas(1, 1), this._ownCanvas = !0;
          const UU = jU;
          UU.width || 0 === UU.width ? this._texture = lU.createDynamicTexture(UU.width, UU.height, nU, wU) : this._texture = lU.createDynamicTexture(jU, jU, nU, wU)
        }
        const JU = this.getSize();
        this._canvas.width !== JU.width && (this._canvas.width = JU.width), this._canvas.height !== JU.height && (this._canvas.height = JU.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(UU) {
        this._canvas.width = UU.width, this._canvas.height = UU.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(UU.width, UU.height, this._generateMipMaps, this.samplingMode)
      }
      scale(UU) {
        const jU = this.getSize();
        jU.width *= UU, jU.height *= UU, this._recreate(jU)
      }
      scaleTo(UU, jU) {
        const eU = this.getSize();
        eU.width = UU, eU.height = jU, this._recreate(eU)
      }
      getContext() {
        return this._context
      }
      clear(UU) {
        const jU = this.getSize();
        UU && (this._context.fillStyle = UU), this._context.clearRect(0, 0, jU.width, jU.height)
      }
      update(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === UU || UU, jU, this._format || void 0, void 0, eU)
      }
      drawText(UU, jU, eU, nU, FU, OU, pU) {
        let KU = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const TU = this.getSize();
        if (OU && (this._context.fillStyle = OU, this._context.fillRect(0, 0, TU.width, TU.height)), this._context.font = nU, null === jU || void 0 === jU) {
          const eU = this._context.measureText(UU);
          jU = (TU.width - eU.width) / 2
        }
        if (null === eU || void 0 === eU) {
          const UU = parseInt(nU.replace(/\D/g, ""));
          eU = TU.height / 2 + UU / 3.65
        }
        this._context.fillStyle = FU || "", this._context.fillText(UU, jU, eU), KU && this.update(pU)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const UU = this.j_();
        if (!UU) return this;
        const jU = this.getSize(),
          eU = new wU(this.name, jU, UU, this._generateMipMaps);
        return eU.hasAlpha = this.hasAlpha, eU.level = this.level, eU.wrapU = this.wrapU, eU.wrapV = this.wrapV, eU
      }
      serialize() {
        const UU = this.j_();
        UU && !UU.isReady() && nU.d.Warn("The scene must be ready before serializing the dynamic texture");
        const jU = super.serialize();
        return wU._IsCanvasElement(this._canvas) && (jU.base64String = this._canvas.toDataURL()), jU.invertY = this._invertY, jU.samplingMode = this.samplingMode, jU
      }
      static _IsCanvasElement(UU) {
        return void 0 !== UU.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  45986: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(45966);
    class FU extends nU.e {
      get depth() {
        return this._depth
      }
      constructor(UU, jU, eU, FU, OU, pU) {
        let KU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          TU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          wU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : nU.e.TRILINEAR_SAMPLINGMODE,
          qU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          uU = arguments.length > 10 ? arguments[10] : void 0,
          AU = arguments.length > 11 ? arguments[11] : void 0;
        super(null, pU, !KU, TU), this.format = OU, this._texture = pU.ZH().createRawTexture2DArray(UU, jU, eU, FU, OU, KU, TU, wU, null, qU, uU ?? 0, AU), this._depth = FU, this.is2DArray = !0
      }
      update(UU) {
        this.updateMipLevel(UU, 0)
      }
      updateMipLevel(UU, jU) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, UU, this._texture.format, this._texture.invertY, null, this._texture.type, jU)
      }
      static CreateRGBATexture(UU, jU, eU, nU, OU) {
        return new FU(UU, jU, eU, nU, 5, OU, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  45975: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU.e
    });
    var nU = eU(45966);
    (0, nU.d)()
  },
  45979: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU.d
    });
    var nU = eU(43940);
    (0, nU.e)()
  },
  45951: (UU, jU, eU) => {
    (0, eU(44031).e)()
  },
  45997: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU.c
    });
    var nU = eU(43974);
    (0, nU.d)()
  },
  45085: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU.e
    });
    var nU = eU(44023);
    (0, nU.d)()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);