/*! For license information please see gn1nl.288.d9b80ed5.chunk.js.LICENSE.txt */
export const id = 288;
export const ids = [288, 295];
export const modules = {
  41619: UU => {
    UU.exports = function(UU) {
      return null != UU && null != UU.constructor && "function" === typeof UU.constructor.isBuffer && UU.constructor.isBuffer(UU)
    }
  },
  41607: (UU, uU, FU) => {
    var tU = FU(41612),
      aU = FU(41617),
      gU = FU(41619);
    FU.g.__TYPEDARRAY_POOL || (FU.g.__TYPEDARRAY_POOL = {
      UINT8: aU([32, 0]),
      UINT16: aU([32, 0]),
      UINT32: aU([32, 0]),
      INT8: aU([32, 0]),
      INT16: aU([32, 0]),
      INT32: aU([32, 0]),
      FLOAT: aU([32, 0]),
      DOUBLE: aU([32, 0]),
      DATA: aU([32, 0]),
      UINT8C: aU([32, 0]),
      BUFFER: aU([32, 0])
    });
    var pU = "undefined" !== typeof Uint8ClampedArray,
      nU = FU.g.__TYPEDARRAY_POOL;
    nU.UINT8C || (nU.UINT8C = aU([32, 0])), nU.BUFFER || (nU.BUFFER = aU([32, 0]));
    var NU = nU.DATA,
      dU = nU.BUFFER;

    function AU(UU) {
      if (UU) {
        var uU = UU.length || UU.byteLength,
          FU = tU.log2(uU);
        NU[FU].push(UU)
      }
    }

    function oU(UU) {
      UU = tU.nextPow2(UU);
      var uU = tU.log2(UU),
        FU = NU[uU];
      return FU.length > 0 ? FU.pop() : new ArrayBuffer(UU)
    }

    function WU(UU) {
      return new Uint8Array(oU(UU), 0, UU)
    }

    function KU(UU) {
      return new Uint16Array(oU(2 * UU), 0, UU)
    }

    function xU(UU) {
      return new Uint32Array(oU(4 * UU), 0, UU)
    }

    function LU(UU) {
      return new Int8Array(oU(UU), 0, UU)
    }

    function eU(UU) {
      return new Int16Array(oU(2 * UU), 0, UU)
    }

    function bU(UU) {
      return new Int32Array(oU(4 * UU), 0, UU)
    }

    function qU(UU) {
      return new Float32Array(oU(4 * UU), 0, UU)
    }

    function CU(UU) {
      return new Float64Array(oU(8 * UU), 0, UU)
    }

    function vU(UU) {
      return pU ? new Uint8ClampedArray(oU(UU), 0, UU) : WU(UU)
    }

    function iU(UU) {
      return new DataView(oU(UU), 0, UU)
    }
    uU.free = function(UU) {
      if (gU(UU)) dU[tU.log2(UU.length)].push(UU);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(UU) && (UU = UU.buffer), !UU) return;
        var uU = UU.length || UU.byteLength,
          FU = 0 | tU.log2(uU);
        NU[FU].push(UU)
      }
    }, uU.freeUint8 = uU.freeUint16 = uU.freeUint32 = uU.freeInt8 = uU.freeInt16 = uU.freeInt32 = uU.freeFloat32 = uU.freeFloat = uU.freeFloat64 = uU.freeDouble = uU.freeUint8Clamped = uU.freeDataView = function(UU) {
      AU(UU.buffer)
    }, uU.freeArrayBuffer = AU, uU.freeBuffer = function(UU) {
      dU[tU.log2(UU.length)].push(UU)
    }, uU.malloc = function(UU, uU) {
      if (void 0 === uU || "arraybuffer" === uU) return oU(UU);
      switch (uU) {
        case "uint8":
          return WU(UU);
        case "uint16":
          return KU(UU);
        case "uint32":
          return xU(UU);
        case "int8":
          return LU(UU);
        case "int16":
          return eU(UU);
        case "int32":
          return bU(UU);
        case "float":
        case "float32":
          return qU(UU);
        case "double":
        case "float64":
          return CU(UU);
        case "uint8_clamped":
          return vU(UU);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return iU(UU);
        default:
          return null
      }
      return null
    }, uU.mallocArrayBuffer = oU, uU.mallocUint8 = WU, uU.mallocUint16 = KU, uU.mallocUint32 = xU, uU.mallocInt8 = LU, uU.mallocInt16 = eU, uU.mallocInt32 = bU, uU.mallocFloat32 = uU.mallocFloat = qU, uU.mallocFloat64 = uU.mallocDouble = CU, uU.mallocUint8Clamped = vU, uU.mallocDataView = iU, uU.clearCache = function() {
      for (var UU = 0; UU < 32; ++UU) nU.UINT8[UU].length = 0, nU.UINT16[UU].length = 0, nU.UINT32[UU].length = 0, nU.INT8[UU].length = 0, nU.INT16[UU].length = 0, nU.INT32[UU].length = 0, nU.FLOAT[UU].length = 0, nU.DOUBLE[UU].length = 0, nU.UINT8C[UU].length = 0, NU[UU].length = 0, dU[UU].length = 0
    }
  },
  41612: (UU, uU) => {
    function FU(UU) {
      var uU = 32;
      return (UU &= -UU) && uU--, 65535 & UU && (uU -= 16), 16711935 & UU && (uU -= 8), 252645135 & UU && (uU -= 4), 858993459 & UU && (uU -= 2), 1431655765 & UU && (uU -= 1), uU
    }
    uU.INT_BITS = 32, uU.INT_MAX = 2147483647, uU.INT_MIN = -1 << 31, uU.sign = function(UU) {
      return (UU > 0) - (UU < 0)
    }, uU.abs = function(UU) {
      var uU = UU >> 31;
      return (UU ^ uU) - uU
    }, uU.min = function(UU, uU) {
      return uU ^ (UU ^ uU) & -(UU < uU)
    }, uU.max = function(UU, uU) {
      return UU ^ (UU ^ uU) & -(UU < uU)
    }, uU.isPow2 = function(UU) {
      return !(UU & UU - 1) && !!UU
    }, uU.log2 = function(UU) {
      var uU, FU;
      return uU = (UU > 65535) << 4, uU |= FU = ((UU >>>= uU) > 255) << 3, uU |= FU = ((UU >>>= FU) > 15) << 2, (uU |= FU = ((UU >>>= FU) > 3) << 1) | (UU >>>= FU) >> 1
    }, uU.log10 = function(UU) {
      return UU >= 1e9 ? 9 : UU >= 1e8 ? 8 : UU >= 1e7 ? 7 : UU >= 1e6 ? 6 : UU >= 1e5 ? 5 : UU >= 1e4 ? 4 : UU >= 1e3 ? 3 : UU >= 100 ? 2 : UU >= 10 ? 1 : 0
    }, uU.popCount = function(UU) {
      return 16843009 * ((UU = (858993459 & (UU -= UU >>> 1 & 1431655765)) + (UU >>> 2 & 858993459)) + (UU >>> 4) & 252645135) >>> 24
    }, uU.countTrailingZeros = FU, uU.nextPow2 = function(UU) {
      return UU += 0 === UU, --UU, UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) + 1
    }, uU.prevPow2 = function(UU) {
      return UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) - (UU >>> 1)
    }, uU.parity = function(UU) {
      return UU ^= UU >>> 16, UU ^= UU >>> 8, UU ^= UU >>> 4, 27030 >>> (UU &= 15) & 1
    };
    var tU = new Array(256);
    ! function(UU) {
      for (var uU = 0; uU < 256; ++uU) {
        var FU = uU,
          tU = uU,
          aU = 7;
        for (FU >>>= 1; FU; FU >>>= 1) tU <<= 1, tU |= 1 & FU, --aU;
        UU[uU] = tU << aU & 255
      }
    }(tU), uU.reverse = function(UU) {
      return tU[255 & UU] << 24 | tU[UU >>> 8 & 255] << 16 | tU[UU >>> 16 & 255] << 8 | tU[UU >>> 24 & 255]
    }, uU.interleave2 = function(UU, uU) {
      return (UU = 1431655765 & ((UU = 858993459 & ((UU = 252645135 & ((UU = 16711935 & ((UU &= 65535) | UU << 8)) | UU << 4)) | UU << 2)) | UU << 1)) | (uU = 1431655765 & ((uU = 858993459 & ((uU = 252645135 & ((uU = 16711935 & ((uU &= 65535) | uU << 8)) | uU << 4)) | uU << 2)) | uU << 1)) << 1
    }, uU.deinterleave2 = function(UU, uU) {
      return (UU = 65535 & ((UU = 16711935 & ((UU = 252645135 & ((UU = 858993459 & ((UU = UU >>> uU & 1431655765) | UU >>> 1)) | UU >>> 2)) | UU >>> 4)) | UU >>> 16)) << 16 >> 16
    }, uU.interleave3 = function(UU, uU, FU) {
      return UU = 1227133513 & ((UU = 3272356035 & ((UU = 251719695 & ((UU = 4278190335 & ((UU &= 1023) | UU << 16)) | UU << 8)) | UU << 4)) | UU << 2), (UU |= (uU = 1227133513 & ((uU = 3272356035 & ((uU = 251719695 & ((uU = 4278190335 & ((uU &= 1023) | uU << 16)) | uU << 8)) | uU << 4)) | uU << 2)) << 1) | (FU = 1227133513 & ((FU = 3272356035 & ((FU = 251719695 & ((FU = 4278190335 & ((FU &= 1023) | FU << 16)) | FU << 8)) | FU << 4)) | FU << 2)) << 2
    }, uU.deinterleave3 = function(UU, uU) {
      return (UU = 1023 & ((UU = 4278190335 & ((UU = 251719695 & ((UU = 3272356035 & ((UU = UU >>> uU & 1227133513) | UU >>> 2)) | UU >>> 4)) | UU >>> 8)) | UU >>> 16)) << 22 >> 22
    }, uU.nextCombination = function(UU) {
      var uU = UU | UU - 1;
      return uU + 1 | (~uU & -~uU) - 1 >>> FU(UU) + 1
    }
  },
  41601: (UU, uU, FU) => {
    UU.exports = function(UU, uU, FU) {
      switch (arguments.length) {
        case 1:
          return tU = [], dU(aU = UU, aU, AU, !0), tU;
        case 2:
          return "function" === typeof uU ? dU(UU, UU, uU, !0) : function(UU, uU) {
            return tU = [], dU(UU, uU, AU, !1), tU
          }(UU, uU);
        case 3:
          return dU(UU, uU, FU, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var aU
    };
    var tU, aU = FU(41607),
      gU = FU(41622),
      pU = FU(41635);

    function nU(UU, uU) {
      for (var FU = 0; FU < UU; ++FU)
        if (!(uU[FU] <= uU[FU + UU])) return !0;
      return !1
    }

    function NU(UU, uU, FU, tU) {
      for (var aU = 0, gU = 0, pU = 0, NU = UU.length; pU < NU; ++pU) {
        var dU = UU[pU];
        if (!nU(uU, dU)) {
          for (var AU = 0; AU < 2 * uU; ++AU) FU[aU++] = dU[AU];
          tU[gU++] = pU
        }
      }
      return gU
    }

    function dU(UU, uU, FU, tU) {
      var nU = UU.length,
        dU = uU.length;
      if (!(nU <= 0 || dU <= 0)) {
        var AU = UU[0].length >>> 1;
        if (!(AU <= 0)) {
          var oU, WU = aU.mallocDouble(2 * AU * nU),
            KU = aU.mallocInt32(nU);
          if ((nU = NU(UU, AU, WU, KU)) > 0) {
            if (1 === AU && tU) gU.init(nU), oU = gU.sweepComplete(AU, FU, 0, nU, WU, KU, 0, nU, WU, KU);
            else {
              var xU = aU.mallocDouble(2 * AU * dU),
                LU = aU.mallocInt32(dU);
              (dU = NU(uU, AU, xU, LU)) > 0 && (gU.init(nU + dU), oU = 1 === AU ? gU.sweepBipartite(AU, FU, 0, nU, WU, KU, 0, dU, xU, LU) : pU(AU, FU, tU, nU, WU, KU, dU, xU, LU), aU.free(xU), aU.free(LU))
            }
            aU.free(WU), aU.free(KU)
          }
          return oU
        }
      }
    }

    function AU(UU, uU) {
      tU.push([UU, uU])
    }
  },
  41643: (UU, uU) => {
    var FU = "d",
      tU = "ax",
      aU = "fp",
      gU = "es",
      pU = "rs",
      nU = "re",
      NU = "rb",
      dU = "bs",
      AU = "be",
      oU = "bb",
      WU = [FU, tU, "vv", pU, nU, NU, "ri", dU, AU, oU, "bi"];

    function KU(UU) {
      var uU = "bruteForce" + (UU ? "Full" : "Partial"),
        tU = [],
        pU = WU.slice();
      UU || pU.splice(3, 0, aU);
      var nU = ["function " + uU + "(" + pU.join() + "){"];

      function NU(uU, aU) {
        var pU = function(UU, uU, tU) {
          var aU = "bruteForce" + (UU ? "Red" : "Blue") + (uU ? "Flip" : "") + (tU ? "Full" : ""),
            pU = ["function ", aU, "(", WU.join(), "){", "var ", gU, "=2*", FU, ";"],
            nU = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            NU = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (tU ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return UU ? pU.push(nU, "Q", ":", NU) : pU.push(NU, "Q", ":", nU), tU ? pU.push("if(y1<x0||x1<y0)continue;") : uU ? pU.push("if(y0<=x0||x1<y0)continue;") : pU.push("if(y0<x0||x1<y0)continue;"), pU.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), uU ? pU.push("yi,xi") : pU.push("xi,yi"), pU.push(");if(rv!==void 0)return rv;}}}"), {
            name: aU,
            code: pU.join("")
          }
        }(uU, aU, UU);
        tU.push(pU.code), nU.push("return " + pU.name + "(" + WU.join() + ");")
      }
      nU.push("if(re-rs>be-bs){"), UU ? (NU(!0, !1), nU.push("}else{"), NU(!1, !1)) : (nU.push("if(fp){"), NU(!0, !0), nU.push("}else{"), NU(!0, !1), nU.push("}}else{if(fp){"), NU(!1, !0), nU.push("}else{"), NU(!1, !1), nU.push("}")), nU.push("}}return " + uU);
      var dU = tU.join("") + nU.join("");
      return new Function(dU)()
    }
    uU.partial = KU(!1), uU.full = KU(!0)
  },
  41635: (UU, uU, FU) => {
    UU.exports = function(UU, uU, FU, gU, AU, yU, cU, zU, JU) {
      ! function(UU, uU) {
        var FU = 8 * aU.log2(uU + 1) * (UU + 1) | 0,
          gU = aU.nextPow2(vU * FU);
        sU.length < gU && (tU.free(sU), sU = tU.mallocInt32(gU));
        var pU = aU.nextPow2(iU * FU);
        GU.length < pU && (tU.free(GU), GU = tU.mallocDouble(pU))
      }(UU, gU + cU);
      var SU, ZU = 0,
        jU = 2 * UU;
      PU(ZU++, 0, 0, gU, 0, cU, FU ? 16 : 0, -1 / 0, 1 / 0), FU || PU(ZU++, 0, 0, cU, 0, gU, 1, -1 / 0, 1 / 0);
      for (; ZU > 0;) {
        var QU = (ZU -= 1) * vU,
          rU = sU[QU],
          IU = sU[QU + 1],
          kU = sU[QU + 2],
          BU = sU[QU + 3],
          MU = sU[QU + 4],
          XU = sU[QU + 5],
          RU = ZU * iU,
          fU = GU[RU],
          lU = GU[RU + 1],
          OU = 1 & XU,
          TU = !!(16 & XU),
          HU = AU,
          mU = yU,
          wU = zU,
          YU = JU;
        if (OU && (HU = zU, mU = JU, wU = AU, YU = yU), !(2 & XU && IU >= (kU = eU(UU, rU, IU, kU, HU, mU, lU))) && !(4 & XU && (IU = bU(UU, rU, IU, kU, HU, mU, fU)) >= kU)) {
          var VU = kU - IU,
            DU = MU - BU;
          if (TU) {
            if (UU * VU * (VU + DU) < KU) {
              if (void 0 !== (SU = NU.scanComplete(UU, rU, uU, IU, kU, HU, mU, BU, MU, wU, YU))) return SU;
              continue
            }
          } else {
            if (UU * Math.min(VU, DU) < oU) {
              if (void 0 !== (SU = pU(UU, rU, uU, OU, IU, kU, HU, mU, BU, MU, wU, YU))) return SU;
              continue
            }
            if (UU * VU * DU < WU) {
              if (void 0 !== (SU = NU.scanBipartite(UU, rU, uU, OU, IU, kU, HU, mU, BU, MU, wU, YU))) return SU;
              continue
            }
          }
          var Uu = xU(UU, rU, IU, kU, HU, mU, fU, lU);
          if (IU < Uu)
            if (UU * (Uu - IU) < oU) {
              if (void 0 !== (SU = nU(UU, rU + 1, uU, IU, Uu, HU, mU, BU, MU, wU, YU))) return SU
            } else if (rU === UU - 2) {
            if (void 0 !== (SU = OU ? NU.sweepBipartite(UU, uU, BU, MU, wU, YU, IU, Uu, HU, mU) : NU.sweepBipartite(UU, uU, IU, Uu, HU, mU, BU, MU, wU, YU))) return SU
          } else PU(ZU++, rU + 1, IU, Uu, BU, MU, OU, -1 / 0, 1 / 0), PU(ZU++, rU + 1, BU, MU, IU, Uu, 1 ^ OU, -1 / 0, 1 / 0);
          if (Uu < kU) {
            var uu = dU(UU, rU, BU, MU, wU, YU),
              Fu = wU[jU * uu + rU],
              tu = LU(UU, rU, uu, MU, wU, YU, Fu);
            if (tu < MU && PU(ZU++, rU, Uu, kU, tu, MU, (4 | OU) + (TU ? 16 : 0), Fu, lU), BU < uu && PU(ZU++, rU, Uu, kU, BU, uu, (2 | OU) + (TU ? 16 : 0), fU, Fu), uu + 1 === tu) {
              if (void 0 !== (SU = TU ? EU(UU, rU, uU, Uu, kU, HU, mU, uu, wU, YU[uu]) : hU(UU, rU, uU, OU, Uu, kU, HU, mU, uu, wU, YU[uu]))) return SU
            } else if (uu < tu) {
              var au;
              if (TU) {
                if (Uu < (au = qU(UU, rU, Uu, kU, HU, mU, Fu))) {
                  var gu = LU(UU, rU, Uu, au, HU, mU, Fu);
                  if (rU === UU - 2) {
                    if (Uu < gu && void 0 !== (SU = NU.sweepComplete(UU, uU, Uu, gu, HU, mU, uu, tu, wU, YU))) return SU;
                    if (gu < au && void 0 !== (SU = NU.sweepBipartite(UU, uU, gu, au, HU, mU, uu, tu, wU, YU))) return SU
                  } else Uu < gu && PU(ZU++, rU + 1, Uu, gu, uu, tu, 16, -1 / 0, 1 / 0), gu < au && (PU(ZU++, rU + 1, gu, au, uu, tu, 0, -1 / 0, 1 / 0), PU(ZU++, rU + 1, uu, tu, gu, au, 1, -1 / 0, 1 / 0))
                }
              } else Uu < (au = OU ? CU(UU, rU, Uu, kU, HU, mU, Fu) : qU(UU, rU, Uu, kU, HU, mU, Fu)) && (rU === UU - 2 ? SU = OU ? NU.sweepBipartite(UU, uU, uu, tu, wU, YU, Uu, au, HU, mU) : NU.sweepBipartite(UU, uU, Uu, au, HU, mU, uu, tu, wU, YU) : (PU(ZU++, rU + 1, Uu, au, uu, tu, OU, -1 / 0, 1 / 0), PU(ZU++, rU + 1, uu, tu, Uu, au, 1 ^ OU, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var tU = FU(41607),
      aU = FU(41612),
      gU = FU(41643),
      pU = gU.partial,
      nU = gU.full,
      NU = FU(41622),
      dU = FU(41646),
      AU = FU(41651),
      oU = 128,
      WU = 1 << 22,
      KU = 1 << 22,
      xU = AU("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      LU = AU("lo===p0", ["p0"]),
      eU = AU("lo<p0", ["p0"]),
      bU = AU("hi<=p0", ["p0"]),
      qU = AU("lo<=p0&&p0<=hi", ["p0"]),
      CU = AU("lo<p0&&p0<=hi", ["p0"]),
      vU = 6,
      iU = 2,
      sU = tU.mallocInt32(1024),
      GU = tU.mallocDouble(1024);

    function PU(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
      var dU = vU * UU;
      sU[dU] = uU, sU[dU + 1] = FU, sU[dU + 2] = tU, sU[dU + 3] = aU, sU[dU + 4] = gU, sU[dU + 5] = pU;
      var AU = iU * UU;
      GU[AU] = nU, GU[AU + 1] = NU
    }

    function hU(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
      var oU = 2 * UU,
        WU = NU * oU,
        KU = dU[WU + uU];
      UU: for (var xU = aU, LU = aU * oU; xU < gU; ++xU, LU += oU) {
        var eU = pU[LU + uU],
          bU = pU[LU + uU + UU];
        if (!(KU < eU || bU < KU) && (!tU || KU !== eU)) {
          for (var qU, CU = nU[xU], vU = uU + 1; vU < UU; ++vU) {
            eU = pU[LU + vU], bU = pU[LU + vU + UU];
            var iU = dU[WU + vU],
              sU = dU[WU + vU + UU];
            if (bU < iU || sU < eU) continue UU
          }
          if (void 0 !== (qU = tU ? FU(AU, CU) : FU(CU, AU))) return qU
        }
      }
    }

    function EU(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
      var AU = 2 * UU,
        oU = nU * AU,
        WU = NU[oU + uU];
      UU: for (var KU = tU, xU = tU * AU; KU < aU; ++KU, xU += AU) {
        var LU = pU[KU];
        if (LU !== dU) {
          var eU = gU[xU + uU],
            bU = gU[xU + uU + UU];
          if (!(WU < eU || bU < WU)) {
            for (var qU = uU + 1; qU < UU; ++qU) {
              eU = gU[xU + qU], bU = gU[xU + qU + UU];
              var CU = NU[oU + qU],
                vU = NU[oU + qU + UU];
              if (bU < CU || vU < eU) continue UU
            }
            var iU = FU(LU, dU);
            if (void 0 !== iU) return iU
          }
        }
      }
    }
  },
  41646: (UU, uU, FU) => {
    UU.exports = function(UU, uU, FU, pU, nU, NU) {
      if (pU <= FU + 1) return FU;
      var dU = FU,
        AU = pU,
        oU = pU + FU >>> 1,
        WU = 2 * UU,
        KU = oU,
        xU = nU[WU * oU + uU];
      for (; dU < AU;) {
        if (AU - dU < aU) {
          gU(UU, uU, dU, AU, nU, NU), xU = nU[WU * oU + uU];
          break
        }
        var LU = AU - dU,
          eU = Math.random() * LU + dU | 0,
          bU = nU[WU * eU + uU],
          qU = Math.random() * LU + dU | 0,
          CU = nU[WU * qU + uU],
          vU = Math.random() * LU + dU | 0,
          iU = nU[WU * vU + uU];
        bU <= CU ? iU >= CU ? (KU = qU, xU = CU) : bU >= iU ? (KU = eU, xU = bU) : (KU = vU, xU = iU) : CU >= iU ? (KU = qU, xU = CU) : iU >= bU ? (KU = eU, xU = bU) : (KU = vU, xU = iU);
        for (var sU = WU * (AU - 1), GU = WU * KU, PU = 0; PU < WU; ++PU, ++sU, ++GU) {
          var hU = nU[sU];
          nU[sU] = nU[GU], nU[GU] = hU
        }
        var EU = NU[AU - 1];
        NU[AU - 1] = NU[KU], NU[KU] = EU;
        for (sU = WU * (AU - 1), GU = WU * (KU = tU(UU, uU, dU, AU - 1, nU, NU, xU)), PU = 0; PU < WU; ++PU, ++sU, ++GU) {
          hU = nU[sU];
          nU[sU] = nU[GU], nU[GU] = hU
        }
        EU = NU[AU - 1];
        if (NU[AU - 1] = NU[KU], NU[KU] = EU, oU < KU) {
          for (AU = KU - 1; dU < AU && nU[WU * (AU - 1) + uU] === xU;) AU -= 1;
          AU += 1
        } else {
          if (!(KU < oU)) break;
          for (dU = KU + 1; dU < AU && nU[WU * dU + uU] === xU;) dU += 1
        }
      }
      return tU(UU, uU, FU, oU, nU, NU, nU[WU * oU + uU])
    };
    var tU = FU(41651)("lo<p0", ["p0"]),
      aU = 8;

    function gU(UU, uU, FU, tU, aU, gU) {
      for (var pU = 2 * UU, nU = pU * (FU + 1) + uU, NU = FU + 1; NU < tU; ++NU, nU += pU)
        for (var dU = aU[nU], AU = NU, oU = pU * (NU - 1); AU > FU && aU[oU + uU] > dU; --AU, oU -= pU) {
          for (var WU = oU, KU = oU + pU, xU = 0; xU < pU; ++xU, ++WU, ++KU) {
            var LU = aU[WU];
            aU[WU] = aU[KU], aU[KU] = LU
          }
          var eU = gU[AU];
          gU[AU] = gU[AU - 1], gU[AU - 1] = eU
        }
    }
  },
  41651: UU => {
    UU.exports = function(UU, FU) {
      var tU = "abcdef".split("").concat(FU),
        aU = [];
      UU.indexOf("lo") >= 0 && aU.push("lo=e[k+n]");
      UU.indexOf("hi") >= 0 && aU.push("hi=e[k+o]");
      return tU.push(uU.replace("_", aU.join()).replace("$", UU)), Function.apply(void 0, tU)
    };
    var uU = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  41626: UU => {
    UU.exports = function(UU, tU) {
      tU <= 4 * uU ? FU(0, tU - 1, UU) : dU(0, tU - 1, UU)
    };
    var uU = 32;

    function FU(UU, uU, FU) {
      for (var tU = 2 * (UU + 1), aU = UU + 1; aU <= uU; ++aU) {
        for (var gU = FU[tU++], pU = FU[tU++], nU = aU, NU = tU - 2; nU-- > UU;) {
          var dU = FU[NU - 2],
            AU = FU[NU - 1];
          if (dU < gU) break;
          if (dU === gU && AU < pU) break;
          FU[NU] = dU, FU[NU + 1] = AU, NU -= 2
        }
        FU[NU] = gU, FU[NU + 1] = pU
      }
    }

    function tU(UU, uU, FU) {
      uU *= 2;
      var tU = FU[UU *= 2],
        aU = FU[UU + 1];
      FU[UU] = FU[uU], FU[UU + 1] = FU[uU + 1], FU[uU] = tU, FU[uU + 1] = aU
    }

    function aU(UU, uU, FU) {
      uU *= 2, FU[UU *= 2] = FU[uU], FU[UU + 1] = FU[uU + 1]
    }

    function gU(UU, uU, FU, tU) {
      uU *= 2, FU *= 2;
      var aU = tU[UU *= 2],
        gU = tU[UU + 1];
      tU[UU] = tU[uU], tU[UU + 1] = tU[uU + 1], tU[uU] = tU[FU], tU[uU + 1] = tU[FU + 1], tU[FU] = aU, tU[FU + 1] = gU
    }

    function pU(UU, uU, FU, tU, aU) {
      uU *= 2, aU[UU *= 2] = aU[uU], aU[uU] = FU, aU[UU + 1] = aU[uU + 1], aU[uU + 1] = tU
    }

    function nU(UU, uU, FU) {
      uU *= 2;
      var tU = FU[UU *= 2],
        aU = FU[uU];
      return !(tU < aU) && (tU !== aU || FU[UU + 1] > FU[uU + 1])
    }

    function NU(UU, uU, FU, tU) {
      var aU = tU[UU *= 2];
      return aU < uU || aU === uU && tU[UU + 1] < FU
    }

    function dU(UU, AU, oU) {
      var WU = (AU - UU + 1) / 6 | 0,
        KU = UU + WU,
        xU = AU - WU,
        LU = UU + AU >> 1,
        eU = LU - WU,
        bU = LU + WU,
        qU = KU,
        CU = eU,
        vU = LU,
        iU = bU,
        sU = xU,
        GU = UU + 1,
        PU = AU - 1,
        hU = 0;
      nU(qU, CU, oU) && (hU = qU, qU = CU, CU = hU), nU(iU, sU, oU) && (hU = iU, iU = sU, sU = hU), nU(qU, vU, oU) && (hU = qU, qU = vU, vU = hU), nU(CU, vU, oU) && (hU = CU, CU = vU, vU = hU), nU(qU, iU, oU) && (hU = qU, qU = iU, iU = hU), nU(vU, iU, oU) && (hU = vU, vU = iU, iU = hU), nU(CU, sU, oU) && (hU = CU, CU = sU, sU = hU), nU(CU, vU, oU) && (hU = CU, CU = vU, vU = hU), nU(iU, sU, oU) && (hU = iU, iU = sU, sU = hU);
      for (var EU = oU[2 * CU], yU = oU[2 * CU + 1], cU = oU[2 * iU], zU = oU[2 * iU + 1], JU = 2 * qU, SU = 2 * vU, ZU = 2 * sU, jU = 2 * KU, QU = 2 * LU, rU = 2 * xU, IU = 0; IU < 2; ++IU) {
        var kU = oU[JU + IU],
          BU = oU[SU + IU],
          MU = oU[ZU + IU];
        oU[jU + IU] = kU, oU[QU + IU] = BU, oU[rU + IU] = MU
      }
      aU(eU, UU, oU), aU(bU, AU, oU);
      for (var XU = GU; XU <= PU; ++XU)
        if (NU(XU, EU, yU, oU)) XU !== GU && tU(XU, GU, oU), ++GU;
        else if (!NU(XU, cU, zU, oU))
        for (;;) {
          if (NU(PU, cU, zU, oU)) {
            NU(PU, EU, yU, oU) ? (gU(XU, GU, PU, oU), ++GU, --PU) : (tU(XU, PU, oU), --PU);
            break
          }
          if (--PU < XU) break
        }
      pU(UU, GU - 1, EU, yU, oU), pU(AU, PU + 1, cU, zU, oU), GU - 2 - UU <= uU ? FU(UU, GU - 2, oU) : dU(UU, GU - 2, oU), AU - (PU + 2) <= uU ? FU(PU + 2, AU, oU) : dU(PU + 2, AU, oU), PU - GU <= uU ? FU(GU, PU, oU) : dU(GU, PU, oU)
    }
  },
  41622: (UU, uU, FU) => {
    UU.exports = {
      init: function(UU) {
        var uU = aU.nextPow2(UU);
        NU.length < uU && (tU.free(NU), NU = tU.mallocInt32(uU));
        dU.length < uU && (tU.free(dU), dU = tU.mallocInt32(uU));
        AU.length < uU && (tU.free(AU), AU = tU.mallocInt32(uU));
        oU.length < uU && (tU.free(oU), oU = tU.mallocInt32(uU));
        WU.length < uU && (tU.free(WU), WU = tU.mallocInt32(uU));
        KU.length < uU && (tU.free(KU), KU = tU.mallocInt32(uU));
        var FU = 8 * uU;
        xU.length < FU && (tU.free(xU), xU = tU.mallocDouble(FU))
      },
      sweepBipartite: function(UU, uU, FU, tU, aU, nU, WU, KU, bU, qU) {
        for (var CU = 0, vU = 2 * UU, iU = UU - 1, sU = vU - 1, GU = FU; GU < tU; ++GU) {
          var PU = nU[GU],
            hU = vU * GU;
          xU[CU++] = aU[hU + iU], xU[CU++] = -(PU + 1), xU[CU++] = aU[hU + sU], xU[CU++] = PU
        }
        for (GU = WU; GU < KU; ++GU) {
          PU = qU[GU] + pU;
          var EU = vU * GU;
          xU[CU++] = bU[EU + iU], xU[CU++] = -PU, xU[CU++] = bU[EU + sU], xU[CU++] = PU
        }
        var yU = CU >>> 1;
        gU(xU, yU);
        var cU = 0,
          zU = 0;
        for (GU = 0; GU < yU; ++GU) {
          var JU = 0 | xU[2 * GU + 1];
          if (JU >= pU) LU(AU, oU, zU--, JU = JU - pU | 0);
          else if (JU >= 0) LU(NU, dU, cU--, JU);
          else if (JU <= -pU) {
            JU = -JU - pU | 0;
            for (var SU = 0; SU < cU; ++SU) {
              if (void 0 !== (ZU = uU(NU[SU], JU))) return ZU
            }
            eU(AU, oU, zU++, JU)
          } else {
            JU = -JU - 1 | 0;
            for (SU = 0; SU < zU; ++SU) {
              var ZU;
              if (void 0 !== (ZU = uU(JU, AU[SU]))) return ZU
            }
            eU(NU, dU, cU++, JU)
          }
        }
      },
      sweepComplete: function(UU, uU, FU, tU, aU, pU, nU, bU, qU, CU) {
        for (var vU = 0, iU = 2 * UU, sU = UU - 1, GU = iU - 1, PU = FU; PU < tU; ++PU) {
          var hU = pU[PU] + 1 << 1,
            EU = iU * PU;
          xU[vU++] = aU[EU + sU], xU[vU++] = -hU, xU[vU++] = aU[EU + GU], xU[vU++] = hU
        }
        for (PU = nU; PU < bU; ++PU) {
          hU = CU[PU] + 1 << 1;
          var yU = iU * PU;
          xU[vU++] = qU[yU + sU], xU[vU++] = 1 | -hU, xU[vU++] = qU[yU + GU], xU[vU++] = 1 | hU
        }
        var cU = vU >>> 1;
        gU(xU, cU);
        var zU = 0,
          JU = 0,
          SU = 0;
        for (PU = 0; PU < cU; ++PU) {
          var ZU = 0 | xU[2 * PU + 1],
            jU = 1 & ZU;
          if (PU < cU - 1 && ZU >> 1 === xU[2 * PU + 3] >> 1 && (jU = 2, PU += 1), ZU < 0) {
            for (var QU = -(ZU >> 1) - 1, rU = 0; rU < SU; ++rU) {
              if (void 0 !== (IU = uU(WU[rU], QU))) return IU
            }
            if (0 !== jU)
              for (rU = 0; rU < zU; ++rU) {
                if (void 0 !== (IU = uU(NU[rU], QU))) return IU
              }
            if (1 !== jU)
              for (rU = 0; rU < JU; ++rU) {
                var IU;
                if (void 0 !== (IU = uU(AU[rU], QU))) return IU
              }
            0 === jU ? eU(NU, dU, zU++, QU) : 1 === jU ? eU(AU, oU, JU++, QU) : 2 === jU && eU(WU, KU, SU++, QU)
          } else {
            QU = (ZU >> 1) - 1;
            0 === jU ? LU(NU, dU, zU--, QU) : 1 === jU ? LU(AU, oU, JU--, QU) : 2 === jU && LU(WU, KU, SU--, QU)
          }
        }
      },
      scanBipartite: function(UU, uU, FU, tU, aU, nU, AU, oU, WU, KU, bU, qU) {
        var CU = 0,
          vU = 2 * UU,
          iU = uU,
          sU = uU + UU,
          GU = 1,
          PU = 1;
        tU ? PU = pU : GU = pU;
        for (var hU = aU; hU < nU; ++hU) {
          var EU = hU + GU,
            yU = vU * hU;
          xU[CU++] = AU[yU + iU], xU[CU++] = -EU, xU[CU++] = AU[yU + sU], xU[CU++] = EU
        }
        for (hU = WU; hU < KU; ++hU) {
          EU = hU + PU;
          var cU = vU * hU;
          xU[CU++] = bU[cU + iU], xU[CU++] = -EU
        }
        var zU = CU >>> 1;
        gU(xU, zU);
        var JU = 0;
        for (hU = 0; hU < zU; ++hU) {
          var SU = 0 | xU[2 * hU + 1];
          if (SU < 0) {
            var ZU = !1;
            if ((EU = -SU) >= pU ? (ZU = !tU, EU -= pU) : (ZU = !!tU, EU -= 1), ZU) eU(NU, dU, JU++, EU);
            else {
              var jU = qU[EU],
                QU = vU * EU,
                rU = bU[QU + uU + 1],
                IU = bU[QU + uU + 1 + UU];
              UU: for (var kU = 0; kU < JU; ++kU) {
                var BU = NU[kU],
                  MU = vU * BU;
                if (!(IU < AU[MU + uU + 1] || AU[MU + uU + 1 + UU] < rU)) {
                  for (var XU = uU + 2; XU < UU; ++XU)
                    if (bU[QU + XU + UU] < AU[MU + XU] || AU[MU + XU + UU] < bU[QU + XU]) continue UU;
                  var RU, fU = oU[BU];
                  if (void 0 !== (RU = tU ? FU(jU, fU) : FU(fU, jU))) return RU
                }
              }
            }
          } else LU(NU, dU, JU--, SU - GU)
        }
      },
      scanComplete: function(UU, uU, FU, tU, aU, nU, dU, AU, oU, WU, KU) {
        for (var LU = 0, eU = 2 * UU, bU = uU, qU = uU + UU, CU = tU; CU < aU; ++CU) {
          var vU = CU + pU,
            iU = eU * CU;
          xU[LU++] = nU[iU + bU], xU[LU++] = -vU, xU[LU++] = nU[iU + qU], xU[LU++] = vU
        }
        for (CU = AU; CU < oU; ++CU) {
          vU = CU + 1;
          var sU = eU * CU;
          xU[LU++] = WU[sU + bU], xU[LU++] = -vU
        }
        var GU = LU >>> 1;
        gU(xU, GU);
        var PU = 0;
        for (CU = 0; CU < GU; ++CU) {
          var hU = 0 | xU[2 * CU + 1];
          if (hU < 0) {
            if ((vU = -hU) >= pU) NU[PU++] = vU - pU;
            else {
              var EU = KU[vU -= 1],
                yU = eU * vU,
                cU = WU[yU + uU + 1],
                zU = WU[yU + uU + 1 + UU];
              UU: for (var JU = 0; JU < PU; ++JU) {
                var SU = NU[JU],
                  ZU = dU[SU];
                if (ZU === EU) break;
                var jU = eU * SU;
                if (!(zU < nU[jU + uU + 1] || nU[jU + uU + 1 + UU] < cU)) {
                  for (var QU = uU + 2; QU < UU; ++QU)
                    if (WU[yU + QU + UU] < nU[jU + QU] || nU[jU + QU + UU] < WU[yU + QU]) continue UU;
                  var rU = FU(ZU, EU);
                  if (void 0 !== rU) return rU
                }
              }
            }
          } else {
            for (vU = hU - pU, JU = PU - 1; JU >= 0; --JU)
              if (NU[JU] === vU) {
                for (QU = JU + 1; QU < PU; ++QU) NU[QU - 1] = NU[QU];
                break
              }-- PU
          }
        }
      }
    };
    var tU = FU(41607),
      aU = FU(41612),
      gU = FU(41626),
      pU = 1 << 28,
      nU = 1024,
      NU = tU.mallocInt32(nU),
      dU = tU.mallocInt32(nU),
      AU = tU.mallocInt32(nU),
      oU = tU.mallocInt32(nU),
      WU = tU.mallocInt32(nU),
      KU = tU.mallocInt32(nU),
      xU = tU.mallocDouble(8192);

    function LU(UU, uU, FU, tU) {
      var aU = uU[tU],
        gU = UU[FU - 1];
      UU[aU] = gU, uU[gU] = aU
    }

    function eU(UU, uU, FU, tU) {
      UU[FU] = tU, uU[tU] = FU
    }
  },
  41617: UU => {
    function uU(UU, FU, tU) {
      var aU = 0 | UU[tU];
      if (aU <= 0) return [];
      var gU, pU = new Array(aU);
      if (tU === UU.length - 1)
        for (gU = 0; gU < aU; ++gU) pU[gU] = FU;
      else
        for (gU = 0; gU < aU; ++gU) pU[gU] = uU(UU, FU, tU + 1);
      return pU
    }
    UU.exports = function(UU, FU) {
      switch ("undefined" === typeof FU && (FU = 0), typeof UU) {
        case "number":
          if (UU > 0) return function(UU, uU) {
            var FU, tU;
            for (FU = new Array(UU), tU = 0; tU < UU; ++tU) FU[tU] = uU;
            return FU
          }(0 | UU, FU);
          break;
        case "object":
          if ("number" === typeof UU.length) return uU(UU, FU, 0)
      }
      return []
    }
  },
  41571: (UU, uU, FU) => {
    UU.exports = function() {
      var UU = this;
      this.components = {}, this.comps = this.components;
      var uU = this.components,
        FU = 1,
        aU = {},
        gU = [],
        pU = [],
        nU = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function NU(UU, FU) {
        var tU = uU[FU],
          gU = aU[FU],
          pU = gU.hash[UU];
        pU && (gU.remove(UU), tU.qT && (tU.multi ? (pU.forEach((uU => {
          uU && tU.qT(UU, uU)
        })), pU.length = 0) : tU.qT(UU, pU)), nU.removals.push(gU), dU())
      }

      function dU() {
        nU.timeout || (nU.timeout = !0, setTimeout(AU, 1))
      }

      function AU() {
        nU.timeout = !1, oU()
      }

      function oU() {
        nU.multiComps.length && function(UU) {
          for (var uU = 0; uU < UU.length; uU++) {
            var {
              entID: FU,
              data: tU
            } = UU[uU], aU = tU.hash[FU];
            if (aU) {
              for (var gU = 0; gU < aU.length; gU++) aU[gU] || (aU.splice(gU, 1), gU--);
              0 === aU.length && (tU.remove(FU), nU.removals.push(tU))
            }
          }
          UU.length = 0
        }(nU.multiComps), nU.removals.length && function(UU) {
          for (var uU = 0; uU < UU.length; uU++) {
            UU[uU].flush()
          }
          UU.length = 0
        }(nU.removals)
      }
      this.ML = aU, this._systems = gU, this._renderSystems = pU, this.iUU = function(uU) {
        var tU = FU++;
        return Array.isArray(uU) && uU.forEach((uU => UU.cV(tU, uU))), tU
      }, this.deleteEntity = function(uU) {
        return Object.keys(aU).forEach((UU => {
          aU[UU].hash[uU] && NU(uU, UU)
        })), UU
      }, this.QaU = function(UU) {
        if (!UU) throw new Error("Missing component definition");
        var FU = UU.name;
        if (!FU) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof FU) throw new Error("Component name must be a string.");
        if ("" === FU) throw new Error("Component name must be a non-empty string.");
        if (aU[FU]) throw new Error(`Component ${FU} already exists.`);
        var nU = {};
        return nU.name = FU, nU.multi = !!UU.multi, nU.order = isNaN(UU.order) ? 99 : UU.order, nU.stateConstructor = UU.stateConstructor || null, nU.state = UU.state || {}, nU.vy = UU.vy || null, nU.qT = UU.qT || null, nU.system = UU.system || null, nU.Py = UU.Py || null, uU[FU] = nU, aU[FU] = new tU, aU[FU]._pendingMultiCleanup = !1, aU[FU]._multiCleanupIDs = nU.multi ? [] : null, nU.system && (gU.push(FU), gU.sort(((UU, FU) => uU[UU].order - uU[FU].order))), nU.Py && (pU.push(FU), pU.sort(((UU, FU) => uU[UU].order - uU[FU].order))), FU
      }, this.overwriteComponent = function(UU, FU) {
        var tU = uU[UU];
        if (!tU) throw new Error(`Unknown component: ${UU}`);
        if (!FU) throw new Error("Missing component definition");
        if (tU.name !== FU.name) throw new Error("Overwriting component must use the same name property.");
        var nU = {};
        nU.name = UU, nU.multi = !!FU.multi, nU.order = isNaN(FU.order) ? 99 : FU.order, nU.state = FU.state || {}, nU.vy = FU.vy || null, nU.qT = FU.qT || null, nU.system = FU.system || null, nU.Py = FU.Py || null, uU[UU] = nU, aU[UU]._pendingMultiCleanup = !1, aU[UU]._multiCleanupIDs = nU.multi ? [] : null;
        var NU = gU.indexOf(UU);
        nU.system && NU < 0 && gU.push(UU), !nU.system && NU >= 0 && gU.splice(NU, 1), gU.sort(((UU, FU) => uU[UU].order - uU[FU].order));
        var dU = pU.indexOf(UU);
        nU.Py && dU < 0 && pU.push(UU), !nU.Py && dU >= 0 && pU.splice(dU, 1), pU.sort(((UU, FU) => uU[UU].order - uU[FU].order));
        var AU = nU.state;
        return this.oV(UU).forEach((UU => {
          for (var uU in AU) uU in UU || (UU[uU] = AU[uU]);
          nU.vy && nU.vy(UU.GV, UU)
        })), UU
      }, this.deleteComponent = function(FU) {
        var tU = aU[FU];
        if (!tU) throw new Error(`Unknown component: ${FU}`);
        tU.flush(), tU.list.forEach((UU => {
          UU && NU(UU.GV || UU[0].GV, FU)
        }));
        var nU = gU.indexOf(FU),
          dU = pU.indexOf(FU);
        return nU > -1 && gU.splice(nU, 1), dU > -1 && pU.splice(dU, 1), aU[FU].dispose(), delete aU[FU], delete uU[FU], UU
      }, this.cV = function(UU, FU, tU) {
        var gU, pU = uU[FU],
          nU = aU[FU];
        if (!nU) throw new Error(`Unknown component: ${FU}.`);
        if (nU.hash[UU] && !pU.multi) throw new Error(`Entity ${UU} already has component: ${FU}.`);
        if (pU.stateConstructor) {
          if (!(gU = new pU.stateConstructor).hasOwnProperty("GV")) throw new Error(`Component ${pU.name} stateConstructor type does not have property __id`);
          Object.assign(gU, pU.state, tU)
        } else gU = {
          GV: UU,
          ...pU.state,
          ...tU
        };
        if (gU.GV = UU, pU.multi) {
          var NU = nU.hash[UU];
          NU || (NU = [], nU.add(UU, NU)), NU.push(gU)
        } else nU.add(UU, gU);
        return pU.vy && pU.vy(UU, gU), this
      }, this.ZtU = function(UU, uU) {
        var FU = aU[uU];
        if (!FU) throw new Error(`Unknown component: ${uU}.`);
        return !!FU.hash[UU]
      }, this.JV = function(uU, FU) {
        if (!aU[FU]) throw new Error(`Unknown component: ${FU}.`);
        return NU(uU, FU), UU
      }, this.getState = function(UU, uU) {
        var FU = aU[uU];
        if (!FU) throw new Error(`Unknown component: ${uU}.`);
        return FU.hash[UU]
      }, this.oV = function(UU) {
        var uU = aU[UU];
        if (!uU) throw new Error(`Unknown component: ${UU}.`);
        return oU(), uU.list
      }, this.xaU = function(UU) {
        if (!aU[UU]) throw new Error(`Unknown component: ${UU}.`);
        var uU = aU[UU].hash;
        return UU => uU[UU]
      }, this.vaU = function(UU) {
        if (!aU[UU]) throw new Error(`Unknown component: ${UU}.`);
        var uU = aU[UU].hash;
        return UU => !!uU[UU]
      }, this.Bo = function(FU) {
        oU();
        for (var tU = 0; tU < gU.length; tU++) {
          var pU = gU[tU],
            nU = uU[pU],
            NU = aU[pU];
          nU.system(FU, NU.list), oU()
        }
        return UU
      }, this.render = function(FU) {
        oU();
        for (var tU = 0; tU < pU.length; tU++) {
          var gU = pU[tU],
            nU = uU[gU],
            NU = aU[gU];
          nU.Py(FU, NU.list), oU()
        }
        return UU
      }, this.removeMultiComponent = function(FU, tU, gU) {
        var pU = uU[tU],
          NU = aU[tU];
        if (!NU) throw new Error(`Unknown component: ${tU}.`);
        if (!pU.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(UU, uU, FU, tU) {
          var aU = FU.hash[UU];
          if (aU) {
            var gU = aU[tU];
            gU && (aU[tU] = null, uU.qT && uU.qT(UU, gU), nU.multiComps.push({
              entID: UU,
              data: FU
            }), dU())
          }
        }(FU, pU, NU, gU), UU
      }
    };
    var tU = FU(41579)
  },
  41579: UU => {
    function uU(UU, uU) {
      var FU = UU._map[uU];
      if (delete UU.hash[uU], delete UU._map[uU], FU === UU.list.length - 1) UU.list.pop(), UU._idList.pop();
      else {
        var tU = UU.list.pop();
        UU.list[FU] = tU;
        var aU = UU._idList.pop();
        UU._idList[FU] = aU, UU._map[aU] = FU
      }
    }
    UU.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(UU, uU) {
        if ("number" === typeof this._map[UU]) {
          var FU = this._map[UU];
          this.hash[UU] = uU, this.list[FU] = uU, this._idList[FU] = UU
        } else this._map[UU] = this.list.length, this.hash[UU] = uU, this.list.push(uU), this._idList.push(UU)
      }
      remove(UU) {
        var uU = this._map[UU];
        this.hash[UU] = null, this.list[uU] = null, this._pendingRemovals.push(UU)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var UU = 0; UU < this._pendingRemovals.length; UU++) {
          var FU = this._pendingRemovals[UU];
          null === this.hash[FU] && uU(this, FU)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  41390: (UU, uU, FU) => {
    UU = FU.nmd(UU);
    var tU = "__lodash_hash_undefined__",
      aU = 9007199254740991,
      gU = "[object Arguments]",
      pU = "[object Boolean]",
      nU = "[object Date]",
      NU = "[object Function]",
      dU = "[object GeneratorFunction]",
      AU = "[object Map]",
      oU = "[object Number]",
      WU = "[object Object]",
      KU = "[object Promise]",
      xU = "[object RegExp]",
      LU = "[object Set]",
      eU = "[object String]",
      bU = "[object Symbol]",
      qU = "[object WeakMap]",
      CU = "[object ArrayBuffer]",
      vU = "[object DataView]",
      iU = "[object Float32Array]",
      sU = "[object Float64Array]",
      GU = "[object Int8Array]",
      PU = "[object Int16Array]",
      hU = "[object Int32Array]",
      EU = "[object Uint8Array]",
      yU = "[object Uint8ClampedArray]",
      cU = "[object Uint16Array]",
      zU = "[object Uint32Array]",
      JU = /\w*$/,
      SU = /^\[object .+?Constructor\]$/,
      ZU = /^(?:0|[1-9]\d*)$/,
      jU = {};
    jU[gU] = jU["[object Array]"] = jU[CU] = jU[vU] = jU[pU] = jU[nU] = jU[iU] = jU[sU] = jU[GU] = jU[PU] = jU[hU] = jU[AU] = jU[oU] = jU[WU] = jU[xU] = jU[LU] = jU[eU] = jU[bU] = jU[EU] = jU[yU] = jU[cU] = jU[zU] = !0, jU["[object Error]"] = jU[NU] = jU[qU] = !1;
    var QU = "object" == typeof FU.g && FU.g && FU.g.Object === Object && FU.g,
      rU = "object" == typeof self && self && self.Object === Object && self,
      IU = QU || rU || Function("return this")(),
      kU = uU && !uU.nodeType && uU,
      BU = kU && UU && !UU.nodeType && UU,
      MU = BU && BU.exports === kU;

    function XU(UU, uU) {
      return UU.set(uU[0], uU[1]), UU
    }

    function RU(UU, uU) {
      return UU.add(uU), UU
    }

    function fU(UU, uU, FU, tU) {
      var aU = -1,
        gU = UU ? UU.length : 0;
      for (tU && gU && (FU = UU[++aU]); ++aU < gU;) FU = uU(FU, UU[aU], aU, UU);
      return FU
    }

    function lU(UU) {
      var uU = !1;
      if (null != UU && "function" != typeof UU.toString) try {
        uU = !!(UU + "")
      } catch (FU) {}
      return uU
    }

    function OU(UU) {
      var uU = -1,
        FU = Array(UU.size);
      return UU.forEach((function(UU, tU) {
        FU[++uU] = [tU, UU]
      })), FU
    }

    function TU(UU, uU) {
      return function(FU) {
        return UU(uU(FU))
      }
    }

    function HU(UU) {
      var uU = -1,
        FU = Array(UU.size);
      return UU.forEach((function(UU) {
        FU[++uU] = UU
      })), FU
    }
    var mU = Array.prototype,
      wU = Function.prototype,
      YU = Object.prototype,
      VU = IU["__core-js_shared__"],
      DU = function() {
        var UU = /[^.]+$/.exec(VU && VU.keys && VU.keys.IE_PROTO || "");
        return UU ? "Symbol(src)_1." + UU : ""
      }(),
      Uu = wU.toString,
      uu = YU.hasOwnProperty,
      Fu = YU.toString,
      tu = RegExp("^" + Uu.call(uu).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      au = MU ? IU.po : void 0,
      gu = IU.Symbol,
      pu = IU.Uint8Array,
      nu = TU(Object.getPrototypeOf, Object),
      Nu = Object.create,
      du = YU.propertyIsEnumerable,
      Au = mU.splice,
      ou = Object.getOwnPropertySymbols,
      Wu = au ? au.isBuffer : void 0,
      Ku = TU(Object.keys, Object),
      xu = Mu(IU, "DataView"),
      Lu = Mu(IU, "Map"),
      eu = Mu(IU, "Promise"),
      bu = Mu(IU, "Set"),
      qu = Mu(IU, "WeakMap"),
      Cu = Mu(Object, "create"),
      vu = Ou(xu),
      iu = Ou(Lu),
      su = Ou(eu),
      Gu = Ou(bu),
      Pu = Ou(qu),
      hu = gu ? gu.prototype : void 0,
      Eu = hu ? hu.valueOf : void 0;

    function yu(UU) {
      var uU = -1,
        FU = UU ? UU.length : 0;
      for (this.clear(); ++uU < FU;) {
        var tU = UU[uU];
        this.set(tU[0], tU[1])
      }
    }

    function cu(UU) {
      var uU = -1,
        FU = UU ? UU.length : 0;
      for (this.clear(); ++uU < FU;) {
        var tU = UU[uU];
        this.set(tU[0], tU[1])
      }
    }

    function zu(UU) {
      var uU = -1,
        FU = UU ? UU.length : 0;
      for (this.clear(); ++uU < FU;) {
        var tU = UU[uU];
        this.set(tU[0], tU[1])
      }
    }

    function Ju(UU) {
      this.__data__ = new cu(UU)
    }

    function Su(UU, uU) {
      var FU = Hu(UU) || function(UU) {
          return function(UU) {
            return function(UU) {
              return !!UU && "object" == typeof UU
            }(UU) && mu(UU)
          }(UU) && uu.call(UU, "callee") && (!du.call(UU, "callee") || Fu.call(UU) == gU)
        }(UU) ? function(UU, uU) {
          for (var FU = -1, tU = Array(UU); ++FU < UU;) tU[FU] = uU(FU);
          return tU
        }(UU.length, String) : [],
        tU = FU.length,
        aU = !!tU;
      for (var pU in UU) !uU && !uu.call(UU, pU) || aU && ("length" == pU || fu(pU, tU)) || FU.push(pU);
      return FU
    }

    function Zu(UU, uU, FU) {
      var tU = UU[uU];
      uu.call(UU, uU) && Tu(tU, FU) && (void 0 !== FU || uU in UU) || (UU[uU] = FU)
    }

    function ju(UU, uU) {
      for (var FU = UU.length; FU--;)
        if (Tu(UU[FU][0], uU)) return FU;
      return -1
    }

    function Qu(UU, uU, FU, tU, aU, KU, qU) {
      var SU;
      if (tU && (SU = KU ? tU(UU, aU, KU, qU) : tU(UU)), void 0 !== SU) return SU;
      if (!Vu(UU)) return UU;
      var ZU = Hu(UU);
      if (ZU) {
        if (SU = function(UU) {
            var uU = UU.length,
              FU = UU.constructor(uU);
            uU && "string" == typeof UU[0] && uu.call(UU, "index") && (FU.index = UU.index, FU.input = UU.input);
            return FU
          }(UU), !uU) return function(UU, uU) {
          var FU = -1,
            tU = UU.length;
          uU || (uU = Array(tU));
          for (; ++FU < tU;) uU[FU] = UU[FU];
          return uU
        }(UU, SU)
      } else {
        var QU = Ru(UU),
          rU = QU == NU || QU == dU;
        if (wu(UU)) return function(UU, uU) {
          if (uU) return UU.slice();
          var FU = new UU.constructor(UU.length);
          return UU.copy(FU), FU
        }(UU, uU);
        if (QU == WU || QU == gU || rU && !KU) {
          if (lU(UU)) return KU ? UU : {};
          if (SU = function(UU) {
              return "function" != typeof UU.constructor || lu(UU) ? {} : (uU = nu(UU), Vu(uU) ? Nu(uU) : {});
              var uU
            }(rU ? {} : UU), !uU) return function(UU, uU) {
            return ku(UU, Xu(UU), uU)
          }(UU, function(UU, uU) {
            return UU && ku(uU, Du(uU), UU)
          }(SU, UU))
        } else {
          if (!jU[QU]) return KU ? UU : {};
          SU = function(UU, uU, FU, tU) {
            var aU = UU.constructor;
            switch (uU) {
              case CU:
                return Iu(UU);
              case pU:
              case nU:
                return new aU(+UU);
              case vU:
                return function(UU, uU) {
                  var FU = uU ? Iu(UU.buffer) : UU.buffer;
                  return new UU.constructor(FU, UU.byteOffset, UU.byteLength)
                }(UU, tU);
              case iU:
              case sU:
              case GU:
              case PU:
              case hU:
              case EU:
              case yU:
              case cU:
              case zU:
                return function(UU, uU) {
                  var FU = uU ? Iu(UU.buffer) : UU.buffer;
                  return new UU.constructor(FU, UU.byteOffset, UU.length)
                }(UU, tU);
              case AU:
                return function(UU, uU, FU) {
                  var tU = uU ? FU(OU(UU), !0) : OU(UU);
                  return fU(tU, XU, new UU.constructor)
                }(UU, tU, FU);
              case oU:
              case eU:
                return new aU(UU);
              case xU:
                return function(UU) {
                  var uU = new UU.constructor(UU.source, JU.exec(UU));
                  return uU.lastIndex = UU.lastIndex, uU
                }(UU);
              case LU:
                return function(UU, uU, FU) {
                  var tU = uU ? FU(HU(UU), !0) : HU(UU);
                  return fU(tU, RU, new UU.constructor)
                }(UU, tU, FU);
              case bU:
                return gU = UU, Eu ? Object(Eu.call(gU)) : {}
            }
            var gU
          }(UU, QU, Qu, uU)
        }
      }
      qU || (qU = new Ju);
      var IU = qU.get(UU);
      if (IU) return IU;
      if (qU.set(UU, SU), !ZU) var kU = FU ? function(UU) {
        return function(UU, uU, FU) {
          var tU = uU(UU);
          return Hu(UU) ? tU : function(UU, uU) {
            for (var FU = -1, tU = uU.length, aU = UU.length; ++FU < tU;) UU[aU + FU] = uU[FU];
            return UU
          }(tU, FU(UU))
        }(UU, Du, Xu)
      }(UU) : Du(UU);
      return function(UU, uU) {
        for (var FU = -1, tU = UU ? UU.length : 0; ++FU < tU && !1 !== uU(UU[FU], FU, UU););
      }(kU || UU, (function(aU, gU) {
        kU && (aU = UU[gU = aU]), Zu(SU, gU, Qu(aU, uU, FU, tU, gU, UU, qU))
      })), SU
    }

    function ru(UU) {
      return !(!Vu(UU) || (uU = UU, DU && DU in uU)) && (Yu(UU) || lU(UU) ? tu : SU).test(Ou(UU));
      var uU
    }

    function Iu(UU) {
      var uU = new UU.constructor(UU.byteLength);
      return new pu(uU).set(new pu(UU)), uU
    }

    function ku(UU, uU, FU, tU) {
      FU || (FU = {});
      for (var aU = -1, gU = uU.length; ++aU < gU;) {
        var pU = uU[aU],
          nU = tU ? tU(FU[pU], UU[pU], pU, FU, UU) : void 0;
        Zu(FU, pU, void 0 === nU ? UU[pU] : nU)
      }
      return FU
    }

    function Bu(UU, uU) {
      var FU = UU.__data__;
      return function(UU) {
        var uU = typeof UU;
        return "string" == uU || "number" == uU || "symbol" == uU || "boolean" == uU ? "__proto__" !== UU : null === UU
      }(uU) ? FU["string" == typeof uU ? "string" : "hash"] : FU.map
    }

    function Mu(UU, uU) {
      var FU = function(UU, uU) {
        return null == UU ? void 0 : UU[uU]
      }(UU, uU);
      return ru(FU) ? FU : void 0
    }
    yu.prototype.clear = function() {
      this.__data__ = Cu ? Cu(null) : {}
    }, yu.prototype.delete = function(UU) {
      return this.has(UU) && delete this.__data__[UU]
    }, yu.prototype.get = function(UU) {
      var uU = this.__data__;
      if (Cu) {
        var FU = uU[UU];
        return FU === tU ? void 0 : FU
      }
      return uu.call(uU, UU) ? uU[UU] : void 0
    }, yu.prototype.has = function(UU) {
      var uU = this.__data__;
      return Cu ? void 0 !== uU[UU] : uu.call(uU, UU)
    }, yu.prototype.set = function(UU, uU) {
      return this.__data__[UU] = Cu && void 0 === uU ? tU : uU, this
    }, cu.prototype.clear = function() {
      this.__data__ = []
    }, cu.prototype.delete = function(UU) {
      var uU = this.__data__,
        FU = ju(uU, UU);
      return !(FU < 0) && (FU == uU.length - 1 ? uU.pop() : Au.call(uU, FU, 1), !0)
    }, cu.prototype.get = function(UU) {
      var uU = this.__data__,
        FU = ju(uU, UU);
      return FU < 0 ? void 0 : uU[FU][1]
    }, cu.prototype.has = function(UU) {
      return ju(this.__data__, UU) > -1
    }, cu.prototype.set = function(UU, uU) {
      var FU = this.__data__,
        tU = ju(FU, UU);
      return tU < 0 ? FU.push([UU, uU]) : FU[tU][1] = uU, this
    }, zu.prototype.clear = function() {
      this.__data__ = {
        hash: new yu,
        map: new(Lu || cu),
        string: new yu
      }
    }, zu.prototype.delete = function(UU) {
      return Bu(this, UU).delete(UU)
    }, zu.prototype.get = function(UU) {
      return Bu(this, UU).get(UU)
    }, zu.prototype.has = function(UU) {
      return Bu(this, UU).has(UU)
    }, zu.prototype.set = function(UU, uU) {
      return Bu(this, UU).set(UU, uU), this
    }, Ju.prototype.clear = function() {
      this.__data__ = new cu
    }, Ju.prototype.delete = function(UU) {
      return this.__data__.delete(UU)
    }, Ju.prototype.get = function(UU) {
      return this.__data__.get(UU)
    }, Ju.prototype.has = function(UU) {
      return this.__data__.has(UU)
    }, Ju.prototype.set = function(UU, uU) {
      var FU = this.__data__;
      if (FU instanceof cu) {
        var tU = FU.__data__;
        if (!Lu || tU.length < 199) return tU.push([UU, uU]), this;
        FU = this.__data__ = new zu(tU)
      }
      return FU.set(UU, uU), this
    };
    var Xu = ou ? TU(ou, Object) : function() {
        return []
      },
      Ru = function(UU) {
        return Fu.call(UU)
      };

    function fu(UU, uU) {
      return !!(uU = null == uU ? aU : uU) && ("number" == typeof UU || ZU.test(UU)) && UU > -1 && UU % 1 == 0 && UU < uU
    }

    function lu(UU) {
      var uU = UU && UU.constructor;
      return UU === ("function" == typeof uU && uU.prototype || YU)
    }

    function Ou(UU) {
      if (null != UU) {
        try {
          return Uu.call(UU)
        } catch (uU) {}
        try {
          return UU + ""
        } catch (uU) {}
      }
      return ""
    }

    function Tu(UU, uU) {
      return UU === uU || UU !== UU && uU !== uU
    }(xu && Ru(new xu(new ArrayBuffer(1))) != vU || Lu && Ru(new Lu) != AU || eu && Ru(eu.resolve()) != KU || bu && Ru(new bu) != LU || qu && Ru(new qu) != qU) && (Ru = function(UU) {
      var uU = Fu.call(UU),
        FU = uU == WU ? UU.constructor : void 0,
        tU = FU ? Ou(FU) : void 0;
      if (tU) switch (tU) {
        case vu:
          return vU;
        case iu:
          return AU;
        case su:
          return KU;
        case Gu:
          return LU;
        case Pu:
          return qU
      }
      return uU
    });
    var Hu = Array.isArray;

    function mu(UU) {
      return null != UU && function(UU) {
        return "number" == typeof UU && UU > -1 && UU % 1 == 0 && UU <= aU
      }(UU.length) && !Yu(UU)
    }
    var wu = Wu || function() {
      return !1
    };

    function Yu(UU) {
      var uU = Vu(UU) ? Fu.call(UU) : "";
      return uU == NU || uU == dU
    }

    function Vu(UU) {
      var uU = typeof UU;
      return !!UU && ("object" == uU || "function" == uU)
    }

    function Du(UU) {
      return mu(UU) ? Su(UU) : function(UU) {
        if (!lu(UU)) return Ku(UU);
        var uU = [];
        for (var FU in Object(UU)) uu.call(UU, FU) && "constructor" != FU && uU.push(FU);
        return uU
      }(UU)
    }
    UU.exports = function(UU) {
      return Qu(UU, !0, !0)
    }
  },
  41763: UU => {
    function uU(UU, uU, FU) {
      for (var tU = UU.length, aU = -1 / 0, gU = 1 / 0, pU = 0; pU < tU; pU++) {
        var nU = (FU[0][pU] - UU[pU]) / uU[pU],
          NU = (FU[1][pU] - UU[pU]) / uU[pU];
        if (nU > NU) {
          var dU = nU;
          nU = NU, NU = dU
        }
        if (NU < aU || nU > gU) return 1 / 0;
        nU > aU && (aU = nU), NU < gU && (gU = NU)
      }
      return aU > gU ? 1 / 0 : aU
    }
    UU.exports = function(UU, FU, tU, aU) {
      var gU = uU(FU, tU, aU);
      if (gU === 1 / 0) UU = null;
      else {
        UU = UU || [];
        for (var pU = 0; pU < FU.length; pU++) UU[pU] = FU[pU] + tU[pU] * gU
      }
      return UU
    }, UU.exports.distance = uU
  },
  41041: (UU, uU, FU) => {
    var tU = FU(41044);

    function aU(UU) {
      for (var uU, FU, aU = 0, gU = UU.length, pU = 0; pU < UU.length;) {
        for (uU = UU[pU], FU = 0; pU < gU && UU[pU] === uU;) ++pU, ++FU;
        aU += tU.log2(FU) / 7 | 0, aU += tU.log2(uU >>> 0) / 7 | 0, aU += 2
      }
      return aU
    }
    uU.size = aU, uU.encode = function(UU, uU) {
      uU || (uU = new Uint8Array(aU(UU)));
      for (var FU, tU, gU = 0, pU = uU.length, nU = 0; nU < UU.length;) {
        for (FU = UU[nU], tU = 0; nU < UU.length && UU[nU] === FU;) ++nU, ++tU;
        for (; gU < pU && tU >= 128;) uU[gU++] = 128 + (127 & tU), tU >>>= 7;
        if (gU >= pU) throw new Error("RLE buffer overflow");
        for (uU[gU++] = tU, FU >>>= 0; gU < pU && FU >= 128;) uU[gU++] = 128 + (127 & FU), FU >>>= 7;
        if (gU >= pU) throw new Error("RLE buffer overflow");
        uU[gU++] = FU
      }
      return uU
    }, uU.decode = function(UU, uU) {
      for (var FU, tU, aU, gU, pU = uU.length, nU = UU.length, NU = 0, dU = 0; dU < nU;) {
        for (FU = 0, tU = 0; dU < nU && UU[dU] >= 128;) FU += (127 & UU[dU++]) << tU, tU += 7;
        if (FU += UU[dU++] << tU, dU >= nU) throw new Error("RLE buffer underrun");
        if (NU + FU > pU) throw new Error("Chunk buffer overflow");
        for (aU = 0, tU = 0; dU < nU && UU[dU] >= 128;) aU += (127 & UU[dU++]) << tU, tU += 7;
        if (dU >= nU) throw new Error("RLE buffer underrun");
        for (aU += UU[dU++] << tU, gU = 0; gU < FU; ++gU) uU[NU++] = aU
      }
      return uU
    }
  },
  41044: (UU, uU) => {
    function FU(UU) {
      var uU = 32;
      return (UU &= -UU) && uU--, 65535 & UU && (uU -= 16), 16711935 & UU && (uU -= 8), 252645135 & UU && (uU -= 4), 858993459 & UU && (uU -= 2), 1431655765 & UU && (uU -= 1), uU
    }
    uU.INT_BITS = 32, uU.INT_MAX = 2147483647, uU.INT_MIN = -1 << 31, uU.sign = function(UU) {
      return (UU > 0) - (UU < 0)
    }, uU.abs = function(UU) {
      var uU = UU >> 31;
      return (UU ^ uU) - uU
    }, uU.min = function(UU, uU) {
      return uU ^ (UU ^ uU) & -(UU < uU)
    }, uU.max = function(UU, uU) {
      return UU ^ (UU ^ uU) & -(UU < uU)
    }, uU.isPow2 = function(UU) {
      return !(UU & UU - 1) && !!UU
    }, uU.log2 = function(UU) {
      var uU, FU;
      return uU = (UU > 65535) << 4, uU |= FU = ((UU >>>= uU) > 255) << 3, uU |= FU = ((UU >>>= FU) > 15) << 2, (uU |= FU = ((UU >>>= FU) > 3) << 1) | (UU >>>= FU) >> 1
    }, uU.log10 = function(UU) {
      return UU >= 1e9 ? 9 : UU >= 1e8 ? 8 : UU >= 1e7 ? 7 : UU >= 1e6 ? 6 : UU >= 1e5 ? 5 : UU >= 1e4 ? 4 : UU >= 1e3 ? 3 : UU >= 100 ? 2 : UU >= 10 ? 1 : 0
    }, uU.popCount = function(UU) {
      return 16843009 * ((UU = (858993459 & (UU -= UU >>> 1 & 1431655765)) + (UU >>> 2 & 858993459)) + (UU >>> 4) & 252645135) >>> 24
    }, uU.countTrailingZeros = FU, uU.nextPow2 = function(UU) {
      return UU += 0 === UU, --UU, UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) + 1
    }, uU.prevPow2 = function(UU) {
      return UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) - (UU >>> 1)
    }, uU.parity = function(UU) {
      return UU ^= UU >>> 16, UU ^= UU >>> 8, UU ^= UU >>> 4, 27030 >>> (UU &= 15) & 1
    };
    var tU = new Array(256);
    ! function(UU) {
      for (var uU = 0; uU < 256; ++uU) {
        var FU = uU,
          tU = uU,
          aU = 7;
        for (FU >>>= 1; FU; FU >>>= 1) tU <<= 1, tU |= 1 & FU, --aU;
        UU[uU] = tU << aU & 255
      }
    }(tU), uU.reverse = function(UU) {
      return tU[255 & UU] << 24 | tU[UU >>> 8 & 255] << 16 | tU[UU >>> 16 & 255] << 8 | tU[UU >>> 24 & 255]
    }, uU.interleave2 = function(UU, uU) {
      return (UU = 1431655765 & ((UU = 858993459 & ((UU = 252645135 & ((UU = 16711935 & ((UU &= 65535) | UU << 8)) | UU << 4)) | UU << 2)) | UU << 1)) | (uU = 1431655765 & ((uU = 858993459 & ((uU = 252645135 & ((uU = 16711935 & ((uU &= 65535) | uU << 8)) | uU << 4)) | uU << 2)) | uU << 1)) << 1
    }, uU.deinterleave2 = function(UU, uU) {
      return (UU = 65535 & ((UU = 16711935 & ((UU = 252645135 & ((UU = 858993459 & ((UU = UU >>> uU & 1431655765) | UU >>> 1)) | UU >>> 2)) | UU >>> 4)) | UU >>> 16)) << 16 >> 16
    }, uU.interleave3 = function(UU, uU, FU) {
      return UU = 1227133513 & ((UU = 3272356035 & ((UU = 251719695 & ((UU = 4278190335 & ((UU &= 1023) | UU << 16)) | UU << 8)) | UU << 4)) | UU << 2), (UU |= (uU = 1227133513 & ((uU = 3272356035 & ((uU = 251719695 & ((uU = 4278190335 & ((uU &= 1023) | uU << 16)) | uU << 8)) | uU << 4)) | uU << 2)) << 1) | (FU = 1227133513 & ((FU = 3272356035 & ((FU = 251719695 & ((FU = 4278190335 & ((FU &= 1023) | FU << 16)) | FU << 8)) | FU << 4)) | FU << 2)) << 2
    }, uU.deinterleave3 = function(UU, uU) {
      return (UU = 1023 & ((UU = 4278190335 & ((UU = 251719695 & ((UU = 3272356035 & ((UU = UU >>> uU & 1227133513) | UU >>> 2)) | UU >>> 4)) | UU >>> 8)) | UU >>> 16)) << 22 >> 22
    }, uU.nextCombination = function(UU) {
      var uU = UU | UU - 1;
      return uU + 1 | (~uU & -~uU) - 1 >>> FU(UU) + 1
    }
  },
  40512: (UU, uU, FU) => {
    FU.d(uU, {
      Color3: () => tU.c,
      d: () => tU.e
    });
    var tU = FU(40516);
    (0, tU.f)()
  },
  41077: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(41083);
    class aU {
      static GetPlanes(UU) {
        const uU = [];
        for (let FU = 0; FU < 6; FU++) uU.push(new tU.b(0, 0, 0, 0));
        return aU.GetPlanesToRef(UU, uU), uU
      }
      static GetNearPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[2], uU.normal.y = FU[7] + FU[6], uU.normal.z = FU[11] + FU[10], uU.d = FU[15] + FU[14], uU.normalize()
      }
      static GetFarPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[2], uU.normal.y = FU[7] - FU[6], uU.normal.z = FU[11] - FU[10], uU.d = FU[15] - FU[14], uU.normalize()
      }
      static GetLeftPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[0], uU.normal.y = FU[7] + FU[4], uU.normal.z = FU[11] + FU[8], uU.d = FU[15] + FU[12], uU.normalize()
      }
      static GetRightPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[0], uU.normal.y = FU[7] - FU[4], uU.normal.z = FU[11] - FU[8], uU.d = FU[15] - FU[12], uU.normalize()
      }
      static GetTopPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[1], uU.normal.y = FU[7] - FU[5], uU.normal.z = FU[11] - FU[9], uU.d = FU[15] - FU[13], uU.normalize()
      }
      static GetBottomPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[1], uU.normal.y = FU[7] + FU[5], uU.normal.z = FU[11] + FU[9], uU.d = FU[15] + FU[13], uU.normalize()
      }
      static GetPlanesToRef(UU, uU) {
        aU.GetNearPlaneToRef(UU, uU[0]), aU.GetFarPlaneToRef(UU, uU[1]), aU.GetLeftPlaneToRef(UU, uU[2]), aU.GetRightPlaneToRef(UU, uU[3]), aU.GetTopPlaneToRef(UU, uU[4]), aU.GetBottomPlaneToRef(UU, uU[5])
      }
      static IsPointInFrustum(UU, uU) {
        for (let FU = 0; FU < 6; FU++)
          if (uU[FU].dotCoordinate(UU) < 0) return !1;
        return !0
      }
    }
  },
  41083: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(40401);
    class aU {
      constructor(UU, uU, FU, aU) {
        this.normal = new tU.p(UU, uU, FU), this.d = aU
      }
      opU() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aU(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let UU = this.normal.getHashCode();
        return UU = 397 * UU ^ this.d, UU
      }
      normalize() {
        const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let uU = 0;
        return 0 !== UU && (uU = 1 / UU), this.normal.x *= uU, this.normal.y *= uU, this.normal.z *= uU, this.d *= uU, this
      }
      transform(UU) {
        const uU = aU._TmpMatrix;
        UU.invertToRef(uU);
        const FU = uU.m,
          tU = this.normal.x,
          gU = this.normal.y,
          pU = this.normal.z,
          nU = this.d,
          NU = tU * FU[0] + gU * FU[1] + pU * FU[2] + nU * FU[3],
          dU = tU * FU[4] + gU * FU[5] + pU * FU[6] + nU * FU[7],
          AU = tU * FU[8] + gU * FU[9] + pU * FU[10] + nU * FU[11],
          oU = tU * FU[12] + gU * FU[13] + pU * FU[14] + nU * FU[15];
        return new aU(NU, dU, AU, oU)
      }
      dotCoordinate(UU) {
        return this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z + this.d
      }
      copyFromPoints(UU, uU, FU) {
        const tU = uU.x - UU.x,
          aU = uU.y - UU.y,
          gU = uU.z - UU.z,
          pU = FU.x - UU.x,
          nU = FU.y - UU.y,
          NU = FU.z - UU.z,
          dU = aU * NU - gU * nU,
          AU = gU * pU - tU * NU,
          oU = tU * nU - aU * pU,
          WU = Math.sqrt(dU * dU + AU * AU + oU * oU);
        let KU;
        return KU = 0 !== WU ? 1 / WU : 0, this.normal.x = dU * KU, this.normal.y = AU * KU, this.normal.z = oU * KU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
      }
      isFrontFacingTo(UU, uU) {
        return tU.p.Dot(this.normal, UU) <= uU
      }
      signedDistanceTo(UU) {
        return tU.p.Dot(UU, this.normal) + this.d
      }
      static FromArray(UU) {
        return new aU(UU[0], UU[1], UU[2], UU[3])
      }
      static FromPoints(UU, uU, FU) {
        const tU = new aU(0, 0, 0, 0);
        return tU.copyFromPoints(UU, uU, FU), tU
      }
      static FromPositionAndNormal(UU, uU) {
        const FU = new aU(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(UU, uU, FU)
      }
      static FromPositionAndNormalToRef(UU, uU, FU) {
        return FU.normal.XM(uU), FU.normal.normalize(), FU.d = -UU.dot(FU.normal), FU
      }
      static SignedDistanceToPlaneFromPositionAndNormal(UU, uU, FU) {
        const aU = -(uU.x * UU.x + uU.y * UU.y + uU.z * UU.z);
        return tU.p.Dot(FU, uU) + aU
      }
    }
    aU._TmpMatrix = tU.e.Identity()
  },
  40392: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      Matrix: () => tU.e,
      Quaternion: () => tU.h,
      RegisterMathVector: () => tU.j,
      TmpVectors: () => tU.m,
      Vector2: () => tU.n,
      tL: () => tU.p,
      Vector4: () => tU.s
    });
    var tU = FU(40401);
    (0, tU.j)()
  },
  41436: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    class tU {
      constructor(UU, uU, FU, tU) {
        this.x = UU, this.y = uU, this.width = FU, this.height = tU
      }
      toGlobal(UU, uU) {
        return new tU(this.x * UU, this.y * uU, this.width * UU, this.height * uU)
      }
      toGlobalToRef(UU, uU, FU) {
        return FU.x = this.x * UU, FU.y = this.y * uU, FU.width = this.width * UU, FU.height = this.height * uU, this
      }
      clone() {
        return new tU(this.x, this.y, this.width, this.height)
      }
    }
  },
  41232: (UU, uU, FU) => {
    function tU() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
        const uU = 16 * Math.random() | 0;
        return ("x" === UU ? uU : 3 & uU | 8).toString(16)
      }))
    }
    FU.d(uU, {
      d: () => tU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);