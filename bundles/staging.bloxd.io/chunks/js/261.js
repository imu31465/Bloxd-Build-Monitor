/*! For license information please see 75ii39.261.68b1713d.chunk.js.LICENSE.txt */
export const id = 261;
export const ids = [261, 268];
export const modules = {
  39794: JJ => {
    JJ.exports = function(JJ) {
      return null != JJ && null != JJ.constructor && "function" === typeof JJ.constructor.isBuffer && JJ.constructor.isBuffer(JJ)
    }
  },
  39782: (JJ, ZJ, cJ) => {
    var eJ = cJ(39785),
      sJ = cJ(39791),
      nJ = cJ(39794);
    cJ.g.__TYPEDARRAY_POOL || (cJ.g.__TYPEDARRAY_POOL = {
      UINT8: sJ([32, 0]),
      UINT16: sJ([32, 0]),
      UINT32: sJ([32, 0]),
      INT8: sJ([32, 0]),
      INT16: sJ([32, 0]),
      INT32: sJ([32, 0]),
      FLOAT: sJ([32, 0]),
      DOUBLE: sJ([32, 0]),
      DATA: sJ([32, 0]),
      UINT8C: sJ([32, 0]),
      BUFFER: sJ([32, 0])
    });
    var WJ = "undefined" !== typeof Uint8ClampedArray,
      PJ = cJ.g.__TYPEDARRAY_POOL;
    PJ.UINT8C || (PJ.UINT8C = sJ([32, 0])), PJ.BUFFER || (PJ.BUFFER = sJ([32, 0]));
    var xJ = PJ.DATA,
      FJ = PJ.BUFFER;

    function iJ(JJ) {
      if (JJ) {
        var ZJ = JJ.length || JJ.byteLength,
          cJ = eJ.log2(ZJ);
        xJ[cJ].push(JJ)
      }
    }

    function hJ(JJ) {
      JJ = eJ.nextPow2(JJ);
      var ZJ = eJ.log2(JJ),
        cJ = xJ[ZJ];
      return cJ.length > 0 ? cJ.pop() : new ArrayBuffer(JJ)
    }

    function SJ(JJ) {
      return new Uint8Array(hJ(JJ), 0, JJ)
    }

    function RJ(JJ) {
      return new Uint16Array(hJ(2 * JJ), 0, JJ)
    }

    function CJ(JJ) {
      return new Uint32Array(hJ(4 * JJ), 0, JJ)
    }

    function tJ(JJ) {
      return new Int8Array(hJ(JJ), 0, JJ)
    }

    function gJ(JJ) {
      return new Int16Array(hJ(2 * JJ), 0, JJ)
    }

    function pJ(JJ) {
      return new Int32Array(hJ(4 * JJ), 0, JJ)
    }

    function qJ(JJ) {
      return new Float32Array(hJ(4 * JJ), 0, JJ)
    }

    function jJ(JJ) {
      return new Float64Array(hJ(8 * JJ), 0, JJ)
    }

    function IJ(JJ) {
      return WJ ? new Uint8ClampedArray(hJ(JJ), 0, JJ) : SJ(JJ)
    }

    function wJ(JJ) {
      return new DataView(hJ(JJ), 0, JJ)
    }
    ZJ.free = function(JJ) {
      if (nJ(JJ)) FJ[eJ.log2(JJ.length)].push(JJ);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(JJ) && (JJ = JJ.buffer), !JJ) return;
        var ZJ = JJ.length || JJ.byteLength,
          cJ = 0 | eJ.log2(ZJ);
        xJ[cJ].push(JJ)
      }
    }, ZJ.freeUint8 = ZJ.freeUint16 = ZJ.freeUint32 = ZJ.freeInt8 = ZJ.freeInt16 = ZJ.freeInt32 = ZJ.freeFloat32 = ZJ.freeFloat = ZJ.freeFloat64 = ZJ.freeDouble = ZJ.freeUint8Clamped = ZJ.freeDataView = function(JJ) {
      iJ(JJ.buffer)
    }, ZJ.freeArrayBuffer = iJ, ZJ.freeBuffer = function(JJ) {
      FJ[eJ.log2(JJ.length)].push(JJ)
    }, ZJ.malloc = function(JJ, ZJ) {
      if (void 0 === ZJ || "arraybuffer" === ZJ) return hJ(JJ);
      switch (ZJ) {
        case "uint8":
          return SJ(JJ);
        case "uint16":
          return RJ(JJ);
        case "uint32":
          return CJ(JJ);
        case "int8":
          return tJ(JJ);
        case "int16":
          return gJ(JJ);
        case "int32":
          return pJ(JJ);
        case "float":
        case "float32":
          return qJ(JJ);
        case "double":
        case "float64":
          return jJ(JJ);
        case "uint8_clamped":
          return IJ(JJ);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return wJ(JJ);
        default:
          return null
      }
      return null
    }, ZJ.mallocArrayBuffer = hJ, ZJ.mallocUint8 = SJ, ZJ.mallocUint16 = RJ, ZJ.mallocUint32 = CJ, ZJ.mallocInt8 = tJ, ZJ.mallocInt16 = gJ, ZJ.mallocInt32 = pJ, ZJ.mallocFloat32 = ZJ.mallocFloat = qJ, ZJ.mallocFloat64 = ZJ.mallocDouble = jJ, ZJ.mallocUint8Clamped = IJ, ZJ.mallocDataView = wJ, ZJ.clearCache = function() {
      for (var JJ = 0; JJ < 32; ++JJ) PJ.UINT8[JJ].length = 0, PJ.UINT16[JJ].length = 0, PJ.UINT32[JJ].length = 0, PJ.INT8[JJ].length = 0, PJ.INT16[JJ].length = 0, PJ.INT32[JJ].length = 0, PJ.FLOAT[JJ].length = 0, PJ.DOUBLE[JJ].length = 0, PJ.UINT8C[JJ].length = 0, xJ[JJ].length = 0, FJ[JJ].length = 0
    }
  },
  39785: (JJ, ZJ) => {
    function cJ(JJ) {
      var ZJ = 32;
      return (JJ &= -JJ) && ZJ--, 65535 & JJ && (ZJ -= 16), 16711935 & JJ && (ZJ -= 8), 252645135 & JJ && (ZJ -= 4), 858993459 & JJ && (ZJ -= 2), 1431655765 & JJ && (ZJ -= 1), ZJ
    }
    ZJ.INT_BITS = 32, ZJ.INT_MAX = 2147483647, ZJ.INT_MIN = -1 << 31, ZJ.sign = function(JJ) {
      return (JJ > 0) - (JJ < 0)
    }, ZJ.abs = function(JJ) {
      var ZJ = JJ >> 31;
      return (JJ ^ ZJ) - ZJ
    }, ZJ.min = function(JJ, ZJ) {
      return ZJ ^ (JJ ^ ZJ) & -(JJ < ZJ)
    }, ZJ.max = function(JJ, ZJ) {
      return JJ ^ (JJ ^ ZJ) & -(JJ < ZJ)
    }, ZJ.isPow2 = function(JJ) {
      return !(JJ & JJ - 1) && !!JJ
    }, ZJ.log2 = function(JJ) {
      var ZJ, cJ;
      return ZJ = (JJ > 65535) << 4, ZJ |= cJ = ((JJ >>>= ZJ) > 255) << 3, ZJ |= cJ = ((JJ >>>= cJ) > 15) << 2, (ZJ |= cJ = ((JJ >>>= cJ) > 3) << 1) | (JJ >>>= cJ) >> 1
    }, ZJ.log10 = function(JJ) {
      return JJ >= 1e9 ? 9 : JJ >= 1e8 ? 8 : JJ >= 1e7 ? 7 : JJ >= 1e6 ? 6 : JJ >= 1e5 ? 5 : JJ >= 1e4 ? 4 : JJ >= 1e3 ? 3 : JJ >= 100 ? 2 : JJ >= 10 ? 1 : 0
    }, ZJ.popCount = function(JJ) {
      return 16843009 * ((JJ = (858993459 & (JJ -= JJ >>> 1 & 1431655765)) + (JJ >>> 2 & 858993459)) + (JJ >>> 4) & 252645135) >>> 24
    }, ZJ.countTrailingZeros = cJ, ZJ.nextPow2 = function(JJ) {
      return JJ += 0 === JJ, --JJ, JJ |= JJ >>> 1, JJ |= JJ >>> 2, JJ |= JJ >>> 4, JJ |= JJ >>> 8, (JJ |= JJ >>> 16) + 1
    }, ZJ.prevPow2 = function(JJ) {
      return JJ |= JJ >>> 1, JJ |= JJ >>> 2, JJ |= JJ >>> 4, JJ |= JJ >>> 8, (JJ |= JJ >>> 16) - (JJ >>> 1)
    }, ZJ.parity = function(JJ) {
      return JJ ^= JJ >>> 16, JJ ^= JJ >>> 8, JJ ^= JJ >>> 4, 27030 >>> (JJ &= 15) & 1
    };
    var eJ = new Array(256);
    ! function(JJ) {
      for (var ZJ = 0; ZJ < 256; ++ZJ) {
        var cJ = ZJ,
          eJ = ZJ,
          sJ = 7;
        for (cJ >>>= 1; cJ; cJ >>>= 1) eJ <<= 1, eJ |= 1 & cJ, --sJ;
        JJ[ZJ] = eJ << sJ & 255
      }
    }(eJ), ZJ.reverse = function(JJ) {
      return eJ[255 & JJ] << 24 | eJ[JJ >>> 8 & 255] << 16 | eJ[JJ >>> 16 & 255] << 8 | eJ[JJ >>> 24 & 255]
    }, ZJ.interleave2 = function(JJ, ZJ) {
      return (JJ = 1431655765 & ((JJ = 858993459 & ((JJ = 252645135 & ((JJ = 16711935 & ((JJ &= 65535) | JJ << 8)) | JJ << 4)) | JJ << 2)) | JJ << 1)) | (ZJ = 1431655765 & ((ZJ = 858993459 & ((ZJ = 252645135 & ((ZJ = 16711935 & ((ZJ &= 65535) | ZJ << 8)) | ZJ << 4)) | ZJ << 2)) | ZJ << 1)) << 1
    }, ZJ.deinterleave2 = function(JJ, ZJ) {
      return (JJ = 65535 & ((JJ = 16711935 & ((JJ = 252645135 & ((JJ = 858993459 & ((JJ = JJ >>> ZJ & 1431655765) | JJ >>> 1)) | JJ >>> 2)) | JJ >>> 4)) | JJ >>> 16)) << 16 >> 16
    }, ZJ.interleave3 = function(JJ, ZJ, cJ) {
      return JJ = 1227133513 & ((JJ = 3272356035 & ((JJ = 251719695 & ((JJ = 4278190335 & ((JJ &= 1023) | JJ << 16)) | JJ << 8)) | JJ << 4)) | JJ << 2), (JJ |= (ZJ = 1227133513 & ((ZJ = 3272356035 & ((ZJ = 251719695 & ((ZJ = 4278190335 & ((ZJ &= 1023) | ZJ << 16)) | ZJ << 8)) | ZJ << 4)) | ZJ << 2)) << 1) | (cJ = 1227133513 & ((cJ = 3272356035 & ((cJ = 251719695 & ((cJ = 4278190335 & ((cJ &= 1023) | cJ << 16)) | cJ << 8)) | cJ << 4)) | cJ << 2)) << 2
    }, ZJ.deinterleave3 = function(JJ, ZJ) {
      return (JJ = 1023 & ((JJ = 4278190335 & ((JJ = 251719695 & ((JJ = 3272356035 & ((JJ = JJ >>> ZJ & 1227133513) | JJ >>> 2)) | JJ >>> 4)) | JJ >>> 8)) | JJ >>> 16)) << 22 >> 22
    }, ZJ.nextCombination = function(JJ) {
      var ZJ = JJ | JJ - 1;
      return ZJ + 1 | (~ZJ & -~ZJ) - 1 >>> cJ(JJ) + 1
    }
  },
  39773: (JJ, ZJ, cJ) => {
    JJ.exports = function(JJ, ZJ, cJ) {
      switch (arguments.length) {
        case 1:
          return eJ = [], FJ(sJ = JJ, sJ, iJ, !0), eJ;
        case 2:
          return "function" === typeof ZJ ? FJ(JJ, JJ, ZJ, !0) : function(JJ, ZJ) {
            return eJ = [], FJ(JJ, ZJ, iJ, !1), eJ
          }(JJ, ZJ);
        case 3:
          return FJ(JJ, ZJ, cJ, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var sJ
    };
    var eJ, sJ = cJ(39782),
      nJ = cJ(39796),
      WJ = cJ(39801);

    function PJ(JJ, ZJ) {
      for (var cJ = 0; cJ < JJ; ++cJ)
        if (!(ZJ[cJ] <= ZJ[cJ + JJ])) return !0;
      return !1
    }

    function xJ(JJ, ZJ, cJ, eJ) {
      for (var sJ = 0, nJ = 0, WJ = 0, xJ = JJ.length; WJ < xJ; ++WJ) {
        var FJ = JJ[WJ];
        if (!PJ(ZJ, FJ)) {
          for (var iJ = 0; iJ < 2 * ZJ; ++iJ) cJ[sJ++] = FJ[iJ];
          eJ[nJ++] = WJ
        }
      }
      return nJ
    }

    function FJ(JJ, ZJ, cJ, eJ) {
      var PJ = JJ.length,
        FJ = ZJ.length;
      if (!(PJ <= 0 || FJ <= 0)) {
        var iJ = JJ[0].length >>> 1;
        if (!(iJ <= 0)) {
          var hJ, SJ = sJ.mallocDouble(2 * iJ * PJ),
            RJ = sJ.mallocInt32(PJ);
          if ((PJ = xJ(JJ, iJ, SJ, RJ)) > 0) {
            if (1 === iJ && eJ) nJ.init(PJ), hJ = nJ.sweepComplete(iJ, cJ, 0, PJ, SJ, RJ, 0, PJ, SJ, RJ);
            else {
              var CJ = sJ.mallocDouble(2 * iJ * FJ),
                tJ = sJ.mallocInt32(FJ);
              (FJ = xJ(ZJ, iJ, CJ, tJ)) > 0 && (nJ.init(PJ + FJ), hJ = 1 === iJ ? nJ.sweepBipartite(iJ, cJ, 0, PJ, SJ, RJ, 0, FJ, CJ, tJ) : WJ(iJ, cJ, eJ, PJ, SJ, RJ, FJ, CJ, tJ), sJ.free(CJ), sJ.free(tJ))
            }
            sJ.free(SJ), sJ.free(RJ)
          }
          return hJ
        }
      }
    }

    function iJ(JJ, ZJ) {
      eJ.push([JJ, ZJ])
    }
  },
  39810: (JJ, ZJ) => {
    var cJ = "d",
      eJ = "ax",
      sJ = "fp",
      nJ = "es",
      WJ = "rs",
      PJ = "re",
      xJ = "rb",
      FJ = "bs",
      iJ = "be",
      hJ = "bb",
      SJ = [cJ, eJ, "vv", WJ, PJ, xJ, "ri", FJ, iJ, hJ, "bi"];

    function RJ(JJ) {
      var ZJ = "bruteForce" + (JJ ? "Full" : "Partial"),
        eJ = [],
        WJ = SJ.slice();
      JJ || WJ.splice(3, 0, sJ);
      var PJ = ["function " + ZJ + "(" + WJ.join() + "){"];

      function xJ(ZJ, sJ) {
        var WJ = function(JJ, ZJ, eJ) {
          var sJ = "bruteForce" + (JJ ? "Red" : "Blue") + (ZJ ? "Flip" : "") + (eJ ? "Full" : ""),
            WJ = ["function ", sJ, "(", SJ.join(), "){", "var ", nJ, "=2*", cJ, ";"],
            PJ = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            xJ = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (eJ ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return JJ ? WJ.push(PJ, "Q", ":", xJ) : WJ.push(xJ, "Q", ":", PJ), eJ ? WJ.push("if(y1<x0||x1<y0)continue;") : ZJ ? WJ.push("if(y0<=x0||x1<y0)continue;") : WJ.push("if(y0<x0||x1<y0)continue;"), WJ.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), ZJ ? WJ.push("yi,xi") : WJ.push("xi,yi"), WJ.push(");if(rv!==void 0)return rv;}}}"), {
            name: sJ,
            code: WJ.join("")
          }
        }(ZJ, sJ, JJ);
        eJ.push(WJ.code), PJ.push("return " + WJ.name + "(" + SJ.join() + ");")
      }
      PJ.push("if(re-rs>be-bs){"), JJ ? (xJ(!0, !1), PJ.push("}else{"), xJ(!1, !1)) : (PJ.push("if(fp){"), xJ(!0, !0), PJ.push("}else{"), xJ(!0, !1), PJ.push("}}else{if(fp){"), xJ(!1, !0), PJ.push("}else{"), xJ(!1, !1), PJ.push("}")), PJ.push("}}return " + ZJ);
      var FJ = eJ.join("") + PJ.join("");
      return new Function(FJ)()
    }
    ZJ.partial = RJ(!1), ZJ.full = RJ(!0)
  },
  39801: (JJ, ZJ, cJ) => {
    JJ.exports = function(JJ, ZJ, cJ, nJ, iJ, aJ, vJ, zJ, QJ) {
      ! function(JJ, ZJ) {
        var cJ = 8 * sJ.log2(ZJ + 1) * (JJ + 1) | 0,
          nJ = sJ.nextPow2(IJ * cJ);
        LJ.length < nJ && (eJ.free(LJ), LJ = eJ.mallocInt32(nJ));
        var WJ = sJ.nextPow2(wJ * cJ);
        AJ.length < WJ && (eJ.free(AJ), AJ = eJ.mallocDouble(WJ))
      }(JJ, nJ + vJ);
      var VJ, GJ = 0,
        kJ = 2 * JJ;
      bJ(GJ++, 0, 0, nJ, 0, vJ, cJ ? 16 : 0, -1 / 0, 1 / 0), cJ || bJ(GJ++, 0, 0, vJ, 0, nJ, 1, -1 / 0, 1 / 0);
      for (; GJ > 0;) {
        var dJ = (GJ -= 1) * IJ,
          MJ = LJ[dJ],
          YJ = LJ[dJ + 1],
          uJ = LJ[dJ + 2],
          OJ = LJ[dJ + 3],
          KJ = LJ[dJ + 4],
          lJ = LJ[dJ + 5],
          NJ = GJ * wJ,
          yJ = AJ[NJ],
          DJ = AJ[NJ + 1],
          BJ = 1 & lJ,
          rJ = !!(16 & lJ),
          mJ = iJ,
          fJ = aJ,
          XJ = zJ,
          UJ = QJ;
        if (BJ && (mJ = zJ, fJ = QJ, XJ = iJ, UJ = aJ), !(2 & lJ && YJ >= (uJ = gJ(JJ, MJ, YJ, uJ, mJ, fJ, DJ))) && !(4 & lJ && (YJ = pJ(JJ, MJ, YJ, uJ, mJ, fJ, yJ)) >= uJ)) {
          var TJ = uJ - YJ,
            oJ = KJ - OJ;
          if (rJ) {
            if (JJ * TJ * (TJ + oJ) < RJ) {
              if (void 0 !== (VJ = xJ.scanComplete(JJ, MJ, ZJ, YJ, uJ, mJ, fJ, OJ, KJ, XJ, UJ))) return VJ;
              continue
            }
          } else {
            if (JJ * Math.min(TJ, oJ) < hJ) {
              if (void 0 !== (VJ = WJ(JJ, MJ, ZJ, BJ, YJ, uJ, mJ, fJ, OJ, KJ, XJ, UJ))) return VJ;
              continue
            }
            if (JJ * TJ * oJ < SJ) {
              if (void 0 !== (VJ = xJ.scanBipartite(JJ, MJ, ZJ, BJ, YJ, uJ, mJ, fJ, OJ, KJ, XJ, UJ))) return VJ;
              continue
            }
          }
          var JZ = CJ(JJ, MJ, YJ, uJ, mJ, fJ, yJ, DJ);
          if (YJ < JZ)
            if (JJ * (JZ - YJ) < hJ) {
              if (void 0 !== (VJ = PJ(JJ, MJ + 1, ZJ, YJ, JZ, mJ, fJ, OJ, KJ, XJ, UJ))) return VJ
            } else if (MJ === JJ - 2) {
            if (void 0 !== (VJ = BJ ? xJ.sweepBipartite(JJ, ZJ, OJ, KJ, XJ, UJ, YJ, JZ, mJ, fJ) : xJ.sweepBipartite(JJ, ZJ, YJ, JZ, mJ, fJ, OJ, KJ, XJ, UJ))) return VJ
          } else bJ(GJ++, MJ + 1, YJ, JZ, OJ, KJ, BJ, -1 / 0, 1 / 0), bJ(GJ++, MJ + 1, OJ, KJ, YJ, JZ, 1 ^ BJ, -1 / 0, 1 / 0);
          if (JZ < uJ) {
            var ZZ = FJ(JJ, MJ, OJ, KJ, XJ, UJ),
              cZ = XJ[kJ * ZZ + MJ],
              eZ = tJ(JJ, MJ, ZZ, KJ, XJ, UJ, cZ);
            if (eZ < KJ && bJ(GJ++, MJ, JZ, uJ, eZ, KJ, (4 | BJ) + (rJ ? 16 : 0), cZ, DJ), OJ < ZZ && bJ(GJ++, MJ, JZ, uJ, OJ, ZZ, (2 | BJ) + (rJ ? 16 : 0), yJ, cZ), ZZ + 1 === eZ) {
              if (void 0 !== (VJ = rJ ? HJ(JJ, MJ, ZJ, JZ, uJ, mJ, fJ, ZZ, XJ, UJ[ZZ]) : EJ(JJ, MJ, ZJ, BJ, JZ, uJ, mJ, fJ, ZZ, XJ, UJ[ZZ]))) return VJ
            } else if (ZZ < eZ) {
              var sZ;
              if (rJ) {
                if (JZ < (sZ = qJ(JJ, MJ, JZ, uJ, mJ, fJ, cZ))) {
                  var nZ = tJ(JJ, MJ, JZ, sZ, mJ, fJ, cZ);
                  if (MJ === JJ - 2) {
                    if (JZ < nZ && void 0 !== (VJ = xJ.sweepComplete(JJ, ZJ, JZ, nZ, mJ, fJ, ZZ, eZ, XJ, UJ))) return VJ;
                    if (nZ < sZ && void 0 !== (VJ = xJ.sweepBipartite(JJ, ZJ, nZ, sZ, mJ, fJ, ZZ, eZ, XJ, UJ))) return VJ
                  } else JZ < nZ && bJ(GJ++, MJ + 1, JZ, nZ, ZZ, eZ, 16, -1 / 0, 1 / 0), nZ < sZ && (bJ(GJ++, MJ + 1, nZ, sZ, ZZ, eZ, 0, -1 / 0, 1 / 0), bJ(GJ++, MJ + 1, ZZ, eZ, nZ, sZ, 1, -1 / 0, 1 / 0))
                }
              } else JZ < (sZ = BJ ? jJ(JJ, MJ, JZ, uJ, mJ, fJ, cZ) : qJ(JJ, MJ, JZ, uJ, mJ, fJ, cZ)) && (MJ === JJ - 2 ? VJ = BJ ? xJ.sweepBipartite(JJ, ZJ, ZZ, eZ, XJ, UJ, JZ, sZ, mJ, fJ) : xJ.sweepBipartite(JJ, ZJ, JZ, sZ, mJ, fJ, ZZ, eZ, XJ, UJ) : (bJ(GJ++, MJ + 1, JZ, sZ, ZZ, eZ, BJ, -1 / 0, 1 / 0), bJ(GJ++, MJ + 1, ZZ, eZ, JZ, sZ, 1 ^ BJ, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var eJ = cJ(39782),
      sJ = cJ(39785),
      nJ = cJ(39810),
      WJ = nJ.partial,
      PJ = nJ.full,
      xJ = cJ(39796),
      FJ = cJ(39814),
      iJ = cJ(39823),
      hJ = 128,
      SJ = 1 << 22,
      RJ = 1 << 22,
      CJ = iJ("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      tJ = iJ("lo===p0", ["p0"]),
      gJ = iJ("lo<p0", ["p0"]),
      pJ = iJ("hi<=p0", ["p0"]),
      qJ = iJ("lo<=p0&&p0<=hi", ["p0"]),
      jJ = iJ("lo<p0&&p0<=hi", ["p0"]),
      IJ = 6,
      wJ = 2,
      LJ = eJ.mallocInt32(1024),
      AJ = eJ.mallocDouble(1024);

    function bJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
      var FJ = IJ * JJ;
      LJ[FJ] = ZJ, LJ[FJ + 1] = cJ, LJ[FJ + 2] = eJ, LJ[FJ + 3] = sJ, LJ[FJ + 4] = nJ, LJ[FJ + 5] = WJ;
      var iJ = wJ * JJ;
      AJ[iJ] = PJ, AJ[iJ + 1] = xJ
    }

    function EJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ) {
      var hJ = 2 * JJ,
        SJ = xJ * hJ,
        RJ = FJ[SJ + ZJ];
      JJ: for (var CJ = sJ, tJ = sJ * hJ; CJ < nJ; ++CJ, tJ += hJ) {
        var gJ = WJ[tJ + ZJ],
          pJ = WJ[tJ + ZJ + JJ];
        if (!(RJ < gJ || pJ < RJ) && (!eJ || RJ !== gJ)) {
          for (var qJ, jJ = PJ[CJ], IJ = ZJ + 1; IJ < JJ; ++IJ) {
            gJ = WJ[tJ + IJ], pJ = WJ[tJ + IJ + JJ];
            var wJ = FJ[SJ + IJ],
              LJ = FJ[SJ + IJ + JJ];
            if (pJ < wJ || LJ < gJ) continue JJ
          }
          if (void 0 !== (qJ = eJ ? cJ(iJ, jJ) : cJ(jJ, iJ))) return qJ
        }
      }
    }

    function HJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ) {
      var iJ = 2 * JJ,
        hJ = PJ * iJ,
        SJ = xJ[hJ + ZJ];
      JJ: for (var RJ = eJ, CJ = eJ * iJ; RJ < sJ; ++RJ, CJ += iJ) {
        var tJ = WJ[RJ];
        if (tJ !== FJ) {
          var gJ = nJ[CJ + ZJ],
            pJ = nJ[CJ + ZJ + JJ];
          if (!(SJ < gJ || pJ < SJ)) {
            for (var qJ = ZJ + 1; qJ < JJ; ++qJ) {
              gJ = nJ[CJ + qJ], pJ = nJ[CJ + qJ + JJ];
              var jJ = xJ[hJ + qJ],
                IJ = xJ[hJ + qJ + JJ];
              if (pJ < jJ || IJ < gJ) continue JJ
            }
            var wJ = cJ(tJ, FJ);
            if (void 0 !== wJ) return wJ
          }
        }
      }
    }
  },
  39814: (JJ, ZJ, cJ) => {
    JJ.exports = function(JJ, ZJ, cJ, WJ, PJ, xJ) {
      if (WJ <= cJ + 1) return cJ;
      var FJ = cJ,
        iJ = WJ,
        hJ = WJ + cJ >>> 1,
        SJ = 2 * JJ,
        RJ = hJ,
        CJ = PJ[SJ * hJ + ZJ];
      for (; FJ < iJ;) {
        if (iJ - FJ < sJ) {
          nJ(JJ, ZJ, FJ, iJ, PJ, xJ), CJ = PJ[SJ * hJ + ZJ];
          break
        }
        var tJ = iJ - FJ,
          gJ = Math.random() * tJ + FJ | 0,
          pJ = PJ[SJ * gJ + ZJ],
          qJ = Math.random() * tJ + FJ | 0,
          jJ = PJ[SJ * qJ + ZJ],
          IJ = Math.random() * tJ + FJ | 0,
          wJ = PJ[SJ * IJ + ZJ];
        pJ <= jJ ? wJ >= jJ ? (RJ = qJ, CJ = jJ) : pJ >= wJ ? (RJ = gJ, CJ = pJ) : (RJ = IJ, CJ = wJ) : jJ >= wJ ? (RJ = qJ, CJ = jJ) : wJ >= pJ ? (RJ = gJ, CJ = pJ) : (RJ = IJ, CJ = wJ);
        for (var LJ = SJ * (iJ - 1), AJ = SJ * RJ, bJ = 0; bJ < SJ; ++bJ, ++LJ, ++AJ) {
          var EJ = PJ[LJ];
          PJ[LJ] = PJ[AJ], PJ[AJ] = EJ
        }
        var HJ = xJ[iJ - 1];
        xJ[iJ - 1] = xJ[RJ], xJ[RJ] = HJ;
        for (LJ = SJ * (iJ - 1), AJ = SJ * (RJ = eJ(JJ, ZJ, FJ, iJ - 1, PJ, xJ, CJ)), bJ = 0; bJ < SJ; ++bJ, ++LJ, ++AJ) {
          EJ = PJ[LJ];
          PJ[LJ] = PJ[AJ], PJ[AJ] = EJ
        }
        HJ = xJ[iJ - 1];
        if (xJ[iJ - 1] = xJ[RJ], xJ[RJ] = HJ, hJ < RJ) {
          for (iJ = RJ - 1; FJ < iJ && PJ[SJ * (iJ - 1) + ZJ] === CJ;) iJ -= 1;
          iJ += 1
        } else {
          if (!(RJ < hJ)) break;
          for (FJ = RJ + 1; FJ < iJ && PJ[SJ * FJ + ZJ] === CJ;) FJ += 1
        }
      }
      return eJ(JJ, ZJ, cJ, hJ, PJ, xJ, PJ[SJ * hJ + ZJ])
    };
    var eJ = cJ(39823)("lo<p0", ["p0"]),
      sJ = 8;

    function nJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      for (var WJ = 2 * JJ, PJ = WJ * (cJ + 1) + ZJ, xJ = cJ + 1; xJ < eJ; ++xJ, PJ += WJ)
        for (var FJ = sJ[PJ], iJ = xJ, hJ = WJ * (xJ - 1); iJ > cJ && sJ[hJ + ZJ] > FJ; --iJ, hJ -= WJ) {
          for (var SJ = hJ, RJ = hJ + WJ, CJ = 0; CJ < WJ; ++CJ, ++SJ, ++RJ) {
            var tJ = sJ[SJ];
            sJ[SJ] = sJ[RJ], sJ[RJ] = tJ
          }
          var gJ = nJ[iJ];
          nJ[iJ] = nJ[iJ - 1], nJ[iJ - 1] = gJ
        }
    }
  },
  39823: JJ => {
    JJ.exports = function(JJ, cJ) {
      var eJ = "abcdef".split("").concat(cJ),
        sJ = [];
      JJ.indexOf("lo") >= 0 && sJ.push("lo=e[k+n]");
      JJ.indexOf("hi") >= 0 && sJ.push("hi=e[k+o]");
      return eJ.push(ZJ.replace("_", sJ.join()).replace("$", JJ)), Function.apply(void 0, eJ)
    };
    var ZJ = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  39798: JJ => {
    JJ.exports = function(JJ, eJ) {
      eJ <= 4 * ZJ ? cJ(0, eJ - 1, JJ) : FJ(0, eJ - 1, JJ)
    };
    var ZJ = 32;

    function cJ(JJ, ZJ, cJ) {
      for (var eJ = 2 * (JJ + 1), sJ = JJ + 1; sJ <= ZJ; ++sJ) {
        for (var nJ = cJ[eJ++], WJ = cJ[eJ++], PJ = sJ, xJ = eJ - 2; PJ-- > JJ;) {
          var FJ = cJ[xJ - 2],
            iJ = cJ[xJ - 1];
          if (FJ < nJ) break;
          if (FJ === nJ && iJ < WJ) break;
          cJ[xJ] = FJ, cJ[xJ + 1] = iJ, xJ -= 2
        }
        cJ[xJ] = nJ, cJ[xJ + 1] = WJ
      }
    }

    function eJ(JJ, ZJ, cJ) {
      ZJ *= 2;
      var eJ = cJ[JJ *= 2],
        sJ = cJ[JJ + 1];
      cJ[JJ] = cJ[ZJ], cJ[JJ + 1] = cJ[ZJ + 1], cJ[ZJ] = eJ, cJ[ZJ + 1] = sJ
    }

    function sJ(JJ, ZJ, cJ) {
      ZJ *= 2, cJ[JJ *= 2] = cJ[ZJ], cJ[JJ + 1] = cJ[ZJ + 1]
    }

    function nJ(JJ, ZJ, cJ, eJ) {
      ZJ *= 2, cJ *= 2;
      var sJ = eJ[JJ *= 2],
        nJ = eJ[JJ + 1];
      eJ[JJ] = eJ[ZJ], eJ[JJ + 1] = eJ[ZJ + 1], eJ[ZJ] = eJ[cJ], eJ[ZJ + 1] = eJ[cJ + 1], eJ[cJ] = sJ, eJ[cJ + 1] = nJ
    }

    function WJ(JJ, ZJ, cJ, eJ, sJ) {
      ZJ *= 2, sJ[JJ *= 2] = sJ[ZJ], sJ[ZJ] = cJ, sJ[JJ + 1] = sJ[ZJ + 1], sJ[ZJ + 1] = eJ
    }

    function PJ(JJ, ZJ, cJ) {
      ZJ *= 2;
      var eJ = cJ[JJ *= 2],
        sJ = cJ[ZJ];
      return !(eJ < sJ) && (eJ !== sJ || cJ[JJ + 1] > cJ[ZJ + 1])
    }

    function xJ(JJ, ZJ, cJ, eJ) {
      var sJ = eJ[JJ *= 2];
      return sJ < ZJ || sJ === ZJ && eJ[JJ + 1] < cJ
    }

    function FJ(JJ, iJ, hJ) {
      var SJ = (iJ - JJ + 1) / 6 | 0,
        RJ = JJ + SJ,
        CJ = iJ - SJ,
        tJ = JJ + iJ >> 1,
        gJ = tJ - SJ,
        pJ = tJ + SJ,
        qJ = RJ,
        jJ = gJ,
        IJ = tJ,
        wJ = pJ,
        LJ = CJ,
        AJ = JJ + 1,
        bJ = iJ - 1,
        EJ = 0;
      PJ(qJ, jJ, hJ) && (EJ = qJ, qJ = jJ, jJ = EJ), PJ(wJ, LJ, hJ) && (EJ = wJ, wJ = LJ, LJ = EJ), PJ(qJ, IJ, hJ) && (EJ = qJ, qJ = IJ, IJ = EJ), PJ(jJ, IJ, hJ) && (EJ = jJ, jJ = IJ, IJ = EJ), PJ(qJ, wJ, hJ) && (EJ = qJ, qJ = wJ, wJ = EJ), PJ(IJ, wJ, hJ) && (EJ = IJ, IJ = wJ, wJ = EJ), PJ(jJ, LJ, hJ) && (EJ = jJ, jJ = LJ, LJ = EJ), PJ(jJ, IJ, hJ) && (EJ = jJ, jJ = IJ, IJ = EJ), PJ(wJ, LJ, hJ) && (EJ = wJ, wJ = LJ, LJ = EJ);
      for (var HJ = hJ[2 * jJ], aJ = hJ[2 * jJ + 1], vJ = hJ[2 * wJ], zJ = hJ[2 * wJ + 1], QJ = 2 * qJ, VJ = 2 * IJ, GJ = 2 * LJ, kJ = 2 * RJ, dJ = 2 * tJ, MJ = 2 * CJ, YJ = 0; YJ < 2; ++YJ) {
        var uJ = hJ[QJ + YJ],
          OJ = hJ[VJ + YJ],
          KJ = hJ[GJ + YJ];
        hJ[kJ + YJ] = uJ, hJ[dJ + YJ] = OJ, hJ[MJ + YJ] = KJ
      }
      sJ(gJ, JJ, hJ), sJ(pJ, iJ, hJ);
      for (var lJ = AJ; lJ <= bJ; ++lJ)
        if (xJ(lJ, HJ, aJ, hJ)) lJ !== AJ && eJ(lJ, AJ, hJ), ++AJ;
        else if (!xJ(lJ, vJ, zJ, hJ))
        for (;;) {
          if (xJ(bJ, vJ, zJ, hJ)) {
            xJ(bJ, HJ, aJ, hJ) ? (nJ(lJ, AJ, bJ, hJ), ++AJ, --bJ) : (eJ(lJ, bJ, hJ), --bJ);
            break
          }
          if (--bJ < lJ) break
        }
      WJ(JJ, AJ - 1, HJ, aJ, hJ), WJ(iJ, bJ + 1, vJ, zJ, hJ), AJ - 2 - JJ <= ZJ ? cJ(JJ, AJ - 2, hJ) : FJ(JJ, AJ - 2, hJ), iJ - (bJ + 2) <= ZJ ? cJ(bJ + 2, iJ, hJ) : FJ(bJ + 2, iJ, hJ), bJ - AJ <= ZJ ? cJ(AJ, bJ, hJ) : FJ(AJ, bJ, hJ)
    }
  },
  39796: (JJ, ZJ, cJ) => {
    JJ.exports = {
      init: function(JJ) {
        var ZJ = sJ.nextPow2(JJ);
        xJ.length < ZJ && (eJ.free(xJ), xJ = eJ.mallocInt32(ZJ));
        FJ.length < ZJ && (eJ.free(FJ), FJ = eJ.mallocInt32(ZJ));
        iJ.length < ZJ && (eJ.free(iJ), iJ = eJ.mallocInt32(ZJ));
        hJ.length < ZJ && (eJ.free(hJ), hJ = eJ.mallocInt32(ZJ));
        SJ.length < ZJ && (eJ.free(SJ), SJ = eJ.mallocInt32(ZJ));
        RJ.length < ZJ && (eJ.free(RJ), RJ = eJ.mallocInt32(ZJ));
        var cJ = 8 * ZJ;
        CJ.length < cJ && (eJ.free(CJ), CJ = eJ.mallocDouble(cJ))
      },
      sweepBipartite: function(JJ, ZJ, cJ, eJ, sJ, PJ, SJ, RJ, pJ, qJ) {
        for (var jJ = 0, IJ = 2 * JJ, wJ = JJ - 1, LJ = IJ - 1, AJ = cJ; AJ < eJ; ++AJ) {
          var bJ = PJ[AJ],
            EJ = IJ * AJ;
          CJ[jJ++] = sJ[EJ + wJ], CJ[jJ++] = -(bJ + 1), CJ[jJ++] = sJ[EJ + LJ], CJ[jJ++] = bJ
        }
        for (AJ = SJ; AJ < RJ; ++AJ) {
          bJ = qJ[AJ] + WJ;
          var HJ = IJ * AJ;
          CJ[jJ++] = pJ[HJ + wJ], CJ[jJ++] = -bJ, CJ[jJ++] = pJ[HJ + LJ], CJ[jJ++] = bJ
        }
        var aJ = jJ >>> 1;
        nJ(CJ, aJ);
        var vJ = 0,
          zJ = 0;
        for (AJ = 0; AJ < aJ; ++AJ) {
          var QJ = 0 | CJ[2 * AJ + 1];
          if (QJ >= WJ) tJ(iJ, hJ, zJ--, QJ = QJ - WJ | 0);
          else if (QJ >= 0) tJ(xJ, FJ, vJ--, QJ);
          else if (QJ <= -WJ) {
            QJ = -QJ - WJ | 0;
            for (var VJ = 0; VJ < vJ; ++VJ) {
              if (void 0 !== (GJ = ZJ(xJ[VJ], QJ))) return GJ
            }
            gJ(iJ, hJ, zJ++, QJ)
          } else {
            QJ = -QJ - 1 | 0;
            for (VJ = 0; VJ < zJ; ++VJ) {
              var GJ;
              if (void 0 !== (GJ = ZJ(QJ, iJ[VJ]))) return GJ
            }
            gJ(xJ, FJ, vJ++, QJ)
          }
        }
      },
      sweepComplete: function(JJ, ZJ, cJ, eJ, sJ, WJ, PJ, pJ, qJ, jJ) {
        for (var IJ = 0, wJ = 2 * JJ, LJ = JJ - 1, AJ = wJ - 1, bJ = cJ; bJ < eJ; ++bJ) {
          var EJ = WJ[bJ] + 1 << 1,
            HJ = wJ * bJ;
          CJ[IJ++] = sJ[HJ + LJ], CJ[IJ++] = -EJ, CJ[IJ++] = sJ[HJ + AJ], CJ[IJ++] = EJ
        }
        for (bJ = PJ; bJ < pJ; ++bJ) {
          EJ = jJ[bJ] + 1 << 1;
          var aJ = wJ * bJ;
          CJ[IJ++] = qJ[aJ + LJ], CJ[IJ++] = 1 | -EJ, CJ[IJ++] = qJ[aJ + AJ], CJ[IJ++] = 1 | EJ
        }
        var vJ = IJ >>> 1;
        nJ(CJ, vJ);
        var zJ = 0,
          QJ = 0,
          VJ = 0;
        for (bJ = 0; bJ < vJ; ++bJ) {
          var GJ = 0 | CJ[2 * bJ + 1],
            kJ = 1 & GJ;
          if (bJ < vJ - 1 && GJ >> 1 === CJ[2 * bJ + 3] >> 1 && (kJ = 2, bJ += 1), GJ < 0) {
            for (var dJ = -(GJ >> 1) - 1, MJ = 0; MJ < VJ; ++MJ) {
              if (void 0 !== (YJ = ZJ(SJ[MJ], dJ))) return YJ
            }
            if (0 !== kJ)
              for (MJ = 0; MJ < zJ; ++MJ) {
                if (void 0 !== (YJ = ZJ(xJ[MJ], dJ))) return YJ
              }
            if (1 !== kJ)
              for (MJ = 0; MJ < QJ; ++MJ) {
                var YJ;
                if (void 0 !== (YJ = ZJ(iJ[MJ], dJ))) return YJ
              }
            0 === kJ ? gJ(xJ, FJ, zJ++, dJ) : 1 === kJ ? gJ(iJ, hJ, QJ++, dJ) : 2 === kJ && gJ(SJ, RJ, VJ++, dJ)
          } else {
            dJ = (GJ >> 1) - 1;
            0 === kJ ? tJ(xJ, FJ, zJ--, dJ) : 1 === kJ ? tJ(iJ, hJ, QJ--, dJ) : 2 === kJ && tJ(SJ, RJ, VJ--, dJ)
          }
        }
      },
      scanBipartite: function(JJ, ZJ, cJ, eJ, sJ, PJ, iJ, hJ, SJ, RJ, pJ, qJ) {
        var jJ = 0,
          IJ = 2 * JJ,
          wJ = ZJ,
          LJ = ZJ + JJ,
          AJ = 1,
          bJ = 1;
        eJ ? bJ = WJ : AJ = WJ;
        for (var EJ = sJ; EJ < PJ; ++EJ) {
          var HJ = EJ + AJ,
            aJ = IJ * EJ;
          CJ[jJ++] = iJ[aJ + wJ], CJ[jJ++] = -HJ, CJ[jJ++] = iJ[aJ + LJ], CJ[jJ++] = HJ
        }
        for (EJ = SJ; EJ < RJ; ++EJ) {
          HJ = EJ + bJ;
          var vJ = IJ * EJ;
          CJ[jJ++] = pJ[vJ + wJ], CJ[jJ++] = -HJ
        }
        var zJ = jJ >>> 1;
        nJ(CJ, zJ);
        var QJ = 0;
        for (EJ = 0; EJ < zJ; ++EJ) {
          var VJ = 0 | CJ[2 * EJ + 1];
          if (VJ < 0) {
            var GJ = !1;
            if ((HJ = -VJ) >= WJ ? (GJ = !eJ, HJ -= WJ) : (GJ = !!eJ, HJ -= 1), GJ) gJ(xJ, FJ, QJ++, HJ);
            else {
              var kJ = qJ[HJ],
                dJ = IJ * HJ,
                MJ = pJ[dJ + ZJ + 1],
                YJ = pJ[dJ + ZJ + 1 + JJ];
              JJ: for (var uJ = 0; uJ < QJ; ++uJ) {
                var OJ = xJ[uJ],
                  KJ = IJ * OJ;
                if (!(YJ < iJ[KJ + ZJ + 1] || iJ[KJ + ZJ + 1 + JJ] < MJ)) {
                  for (var lJ = ZJ + 2; lJ < JJ; ++lJ)
                    if (pJ[dJ + lJ + JJ] < iJ[KJ + lJ] || iJ[KJ + lJ + JJ] < pJ[dJ + lJ]) continue JJ;
                  var NJ, yJ = hJ[OJ];
                  if (void 0 !== (NJ = eJ ? cJ(kJ, yJ) : cJ(yJ, kJ))) return NJ
                }
              }
            }
          } else tJ(xJ, FJ, QJ--, VJ - AJ)
        }
      },
      scanComplete: function(JJ, ZJ, cJ, eJ, sJ, PJ, FJ, iJ, hJ, SJ, RJ) {
        for (var tJ = 0, gJ = 2 * JJ, pJ = ZJ, qJ = ZJ + JJ, jJ = eJ; jJ < sJ; ++jJ) {
          var IJ = jJ + WJ,
            wJ = gJ * jJ;
          CJ[tJ++] = PJ[wJ + pJ], CJ[tJ++] = -IJ, CJ[tJ++] = PJ[wJ + qJ], CJ[tJ++] = IJ
        }
        for (jJ = iJ; jJ < hJ; ++jJ) {
          IJ = jJ + 1;
          var LJ = gJ * jJ;
          CJ[tJ++] = SJ[LJ + pJ], CJ[tJ++] = -IJ
        }
        var AJ = tJ >>> 1;
        nJ(CJ, AJ);
        var bJ = 0;
        for (jJ = 0; jJ < AJ; ++jJ) {
          var EJ = 0 | CJ[2 * jJ + 1];
          if (EJ < 0) {
            if ((IJ = -EJ) >= WJ) xJ[bJ++] = IJ - WJ;
            else {
              var HJ = RJ[IJ -= 1],
                aJ = gJ * IJ,
                vJ = SJ[aJ + ZJ + 1],
                zJ = SJ[aJ + ZJ + 1 + JJ];
              JJ: for (var QJ = 0; QJ < bJ; ++QJ) {
                var VJ = xJ[QJ],
                  GJ = FJ[VJ];
                if (GJ === HJ) break;
                var kJ = gJ * VJ;
                if (!(zJ < PJ[kJ + ZJ + 1] || PJ[kJ + ZJ + 1 + JJ] < vJ)) {
                  for (var dJ = ZJ + 2; dJ < JJ; ++dJ)
                    if (SJ[aJ + dJ + JJ] < PJ[kJ + dJ] || PJ[kJ + dJ + JJ] < SJ[aJ + dJ]) continue JJ;
                  var MJ = cJ(GJ, HJ);
                  if (void 0 !== MJ) return MJ
                }
              }
            }
          } else {
            for (IJ = EJ - WJ, QJ = bJ - 1; QJ >= 0; --QJ)
              if (xJ[QJ] === IJ) {
                for (dJ = QJ + 1; dJ < bJ; ++dJ) xJ[dJ - 1] = xJ[dJ];
                break
              }-- bJ
          }
        }
      }
    };
    var eJ = cJ(39782),
      sJ = cJ(39785),
      nJ = cJ(39798),
      WJ = 1 << 28,
      PJ = 1024,
      xJ = eJ.mallocInt32(PJ),
      FJ = eJ.mallocInt32(PJ),
      iJ = eJ.mallocInt32(PJ),
      hJ = eJ.mallocInt32(PJ),
      SJ = eJ.mallocInt32(PJ),
      RJ = eJ.mallocInt32(PJ),
      CJ = eJ.mallocDouble(8192);

    function tJ(JJ, ZJ, cJ, eJ) {
      var sJ = ZJ[eJ],
        nJ = JJ[cJ - 1];
      JJ[sJ] = nJ, ZJ[nJ] = sJ
    }

    function gJ(JJ, ZJ, cJ, eJ) {
      JJ[cJ] = eJ, ZJ[eJ] = cJ
    }
  },
  39791: JJ => {
    function ZJ(JJ, cJ, eJ) {
      var sJ = 0 | JJ[eJ];
      if (sJ <= 0) return [];
      var nJ, WJ = new Array(sJ);
      if (eJ === JJ.length - 1)
        for (nJ = 0; nJ < sJ; ++nJ) WJ[nJ] = cJ;
      else
        for (nJ = 0; nJ < sJ; ++nJ) WJ[nJ] = ZJ(JJ, cJ, eJ + 1);
      return WJ
    }
    JJ.exports = function(JJ, cJ) {
      switch ("undefined" === typeof cJ && (cJ = 0), typeof JJ) {
        case "number":
          if (JJ > 0) return function(JJ, ZJ) {
            var cJ, eJ;
            for (cJ = new Array(JJ), eJ = 0; eJ < JJ; ++eJ) cJ[eJ] = ZJ;
            return cJ
          }(0 | JJ, cJ);
          break;
        case "object":
          if ("number" === typeof JJ.length) return ZJ(JJ, cJ, 0)
      }
      return []
    }
  },
  39738: (JJ, ZJ, cJ) => {
    JJ.exports = function() {
      var JJ = this;
      this.components = {}, this.comps = this.components;
      var ZJ = this.components,
        cJ = 1,
        sJ = {},
        nJ = [],
        WJ = [],
        PJ = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function xJ(JJ, cJ) {
        var eJ = ZJ[cJ],
          nJ = sJ[cJ],
          WJ = nJ.hash[JJ];
        WJ && (nJ.remove(JJ), eJ.wG && (eJ.multi ? (WJ.forEach((ZJ => {
          ZJ && eJ.wG(JJ, ZJ)
        })), WJ.length = 0) : eJ.wG(JJ, WJ)), PJ.removals.push(nJ), FJ())
      }

      function FJ() {
        PJ.timeout || (PJ.timeout = !0, setTimeout(iJ, 1))
      }

      function iJ() {
        PJ.timeout = !1, hJ()
      }

      function hJ() {
        PJ.multiComps.length && function(JJ) {
          for (var ZJ = 0; ZJ < JJ.length; ZJ++) {
            var {
              entID: cJ,
              data: eJ
            } = JJ[ZJ], sJ = eJ.hash[cJ];
            if (sJ) {
              for (var nJ = 0; nJ < sJ.length; nJ++) sJ[nJ] || (sJ.splice(nJ, 1), nJ--);
              0 === sJ.length && (eJ.remove(cJ), PJ.removals.push(eJ))
            }
          }
          JJ.length = 0
        }(PJ.multiComps), PJ.removals.length && function(JJ) {
          for (var ZJ = 0; ZJ < JJ.length; ZJ++) {
            JJ[ZJ].flush()
          }
          JJ.length = 0
        }(PJ.removals)
      }
      this.Nt = sJ, this._systems = nJ, this._renderSystems = WJ, this.BX = function(ZJ) {
        var eJ = cJ++;
        return Array.isArray(ZJ) && ZJ.forEach((ZJ => JJ.aY(eJ, ZJ))), eJ
      }, this.deleteEntity = function(ZJ) {
        return Object.keys(sJ).forEach((JJ => {
          sJ[JJ].hash[ZJ] && xJ(ZJ, JJ)
        })), JJ
      }, this.LcJ = function(JJ) {
        if (!JJ) throw new Error("Missing component definition");
        var cJ = JJ.name;
        if (!cJ) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof cJ) throw new Error("Component name must be a string.");
        if ("" === cJ) throw new Error("Component name must be a non-empty string.");
        if (sJ[cJ]) throw new Error(`Component ${cJ} already exists.`);
        var PJ = {};
        return PJ.name = cJ, PJ.multi = !!JJ.multi, PJ.order = isNaN(JJ.order) ? 99 : JJ.order, PJ.stateConstructor = JJ.stateConstructor || null, PJ.state = JJ.state || {}, PJ.qE = JJ.qE || null, PJ.wG = JJ.wG || null, PJ.system = JJ.system || null, PJ.QE = JJ.QE || null, ZJ[cJ] = PJ, sJ[cJ] = new eJ, sJ[cJ]._pendingMultiCleanup = !1, sJ[cJ]._multiCleanupIDs = PJ.multi ? [] : null, PJ.system && (nJ.push(cJ), nJ.sort(((JJ, cJ) => ZJ[JJ].order - ZJ[cJ].order))), PJ.QE && (WJ.push(cJ), WJ.sort(((JJ, cJ) => ZJ[JJ].order - ZJ[cJ].order))), cJ
      }, this.overwriteComponent = function(JJ, cJ) {
        var eJ = ZJ[JJ];
        if (!eJ) throw new Error(`Unknown component: ${JJ}`);
        if (!cJ) throw new Error("Missing component definition");
        if (eJ.name !== cJ.name) throw new Error("Overwriting component must use the same name property.");
        var PJ = {};
        PJ.name = JJ, PJ.multi = !!cJ.multi, PJ.order = isNaN(cJ.order) ? 99 : cJ.order, PJ.state = cJ.state || {}, PJ.qE = cJ.qE || null, PJ.wG = cJ.wG || null, PJ.system = cJ.system || null, PJ.QE = cJ.QE || null, ZJ[JJ] = PJ, sJ[JJ]._pendingMultiCleanup = !1, sJ[JJ]._multiCleanupIDs = PJ.multi ? [] : null;
        var xJ = nJ.indexOf(JJ);
        PJ.system && xJ < 0 && nJ.push(JJ), !PJ.system && xJ >= 0 && nJ.splice(xJ, 1), nJ.sort(((JJ, cJ) => ZJ[JJ].order - ZJ[cJ].order));
        var FJ = WJ.indexOf(JJ);
        PJ.QE && FJ < 0 && WJ.push(JJ), !PJ.QE && FJ >= 0 && WJ.splice(FJ, 1), WJ.sort(((JJ, cJ) => ZJ[JJ].order - ZJ[cJ].order));
        var iJ = PJ.state;
        return this.bY(JJ).forEach((JJ => {
          for (var ZJ in iJ) ZJ in JJ || (JJ[ZJ] = iJ[ZJ]);
          PJ.qE && PJ.qE(JJ.EY, JJ)
        })), JJ
      }, this.deleteComponent = function(cJ) {
        var eJ = sJ[cJ];
        if (!eJ) throw new Error(`Unknown component: ${cJ}`);
        eJ.flush(), eJ.list.forEach((JJ => {
          JJ && xJ(JJ.EY || JJ[0].EY, cJ)
        }));
        var PJ = nJ.indexOf(cJ),
          FJ = WJ.indexOf(cJ);
        return PJ > -1 && nJ.splice(PJ, 1), FJ > -1 && WJ.splice(FJ, 1), sJ[cJ].dispose(), delete sJ[cJ], delete ZJ[cJ], JJ
      }, this.aY = function(JJ, cJ, eJ) {
        var nJ, WJ = ZJ[cJ],
          PJ = sJ[cJ];
        if (!PJ) throw new Error(`Unknown component: ${cJ}.`);
        if (PJ.hash[JJ] && !WJ.multi) throw new Error(`Entity ${JJ} already has component: ${cJ}.`);
        if (WJ.stateConstructor) {
          if (!(nJ = new WJ.stateConstructor).hasOwnProperty("EY")) throw new Error(`Component ${WJ.name} stateConstructor type does not have property __id`);
          Object.assign(nJ, WJ.state, eJ)
        } else nJ = {
          EY: JJ,
          ...WJ.state,
          ...eJ
        };
        if (nJ.EY = JJ, WJ.multi) {
          var xJ = PJ.hash[JJ];
          xJ || (xJ = [], PJ.add(JJ, xJ)), xJ.push(nJ)
        } else PJ.add(JJ, nJ);
        return WJ.qE && WJ.qE(JJ, nJ), this
      }, this.wZJ = function(JJ, ZJ) {
        var cJ = sJ[ZJ];
        if (!cJ) throw new Error(`Unknown component: ${ZJ}.`);
        return !!cJ.hash[JJ]
      }, this.vY = function(ZJ, cJ) {
        if (!sJ[cJ]) throw new Error(`Unknown component: ${cJ}.`);
        return xJ(ZJ, cJ), JJ
      }, this.getState = function(JJ, ZJ) {
        var cJ = sJ[ZJ];
        if (!cJ) throw new Error(`Unknown component: ${ZJ}.`);
        return cJ.hash[JJ]
      }, this.bY = function(JJ) {
        var ZJ = sJ[JJ];
        if (!ZJ) throw new Error(`Unknown component: ${JJ}.`);
        return hJ(), ZJ.list
      }, this.ccJ = function(JJ) {
        if (!sJ[JJ]) throw new Error(`Unknown component: ${JJ}.`);
        var ZJ = sJ[JJ].hash;
        return JJ => ZJ[JJ]
      }, this.xcJ = function(JJ) {
        if (!sJ[JJ]) throw new Error(`Unknown component: ${JJ}.`);
        var ZJ = sJ[JJ].hash;
        return JJ => !!ZJ[JJ]
      }, this.rh = function(cJ) {
        hJ();
        for (var eJ = 0; eJ < nJ.length; eJ++) {
          var WJ = nJ[eJ],
            PJ = ZJ[WJ],
            xJ = sJ[WJ];
          PJ.system(cJ, xJ.list), hJ()
        }
        return JJ
      }, this.render = function(cJ) {
        hJ();
        for (var eJ = 0; eJ < WJ.length; eJ++) {
          var nJ = WJ[eJ],
            PJ = ZJ[nJ],
            xJ = sJ[nJ];
          PJ.QE(cJ, xJ.list), hJ()
        }
        return JJ
      }, this.removeMultiComponent = function(cJ, eJ, nJ) {
        var WJ = ZJ[eJ],
          xJ = sJ[eJ];
        if (!xJ) throw new Error(`Unknown component: ${eJ}.`);
        if (!WJ.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(JJ, ZJ, cJ, eJ) {
          var sJ = cJ.hash[JJ];
          if (sJ) {
            var nJ = sJ[eJ];
            nJ && (sJ[eJ] = null, ZJ.wG && ZJ.wG(JJ, nJ), PJ.multiComps.push({
              entID: JJ,
              data: cJ
            }), FJ())
          }
        }(cJ, WJ, xJ, nJ), JJ
      }
    };
    var eJ = cJ(39745)
  },
  39745: JJ => {
    function ZJ(JJ, ZJ) {
      var cJ = JJ._map[ZJ];
      if (delete JJ.hash[ZJ], delete JJ._map[ZJ], cJ === JJ.list.length - 1) JJ.list.pop(), JJ._idList.pop();
      else {
        var eJ = JJ.list.pop();
        JJ.list[cJ] = eJ;
        var sJ = JJ._idList.pop();
        JJ._idList[cJ] = sJ, JJ._map[sJ] = cJ
      }
    }
    JJ.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(JJ, ZJ) {
        if ("number" === typeof this._map[JJ]) {
          var cJ = this._map[JJ];
          this.hash[JJ] = ZJ, this.list[cJ] = ZJ, this._idList[cJ] = JJ
        } else this._map[JJ] = this.list.length, this.hash[JJ] = ZJ, this.list.push(ZJ), this._idList.push(JJ)
      }
      remove(JJ) {
        var ZJ = this._map[JJ];
        this.hash[JJ] = null, this.list[ZJ] = null, this._pendingRemovals.push(JJ)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var JJ = 0; JJ < this._pendingRemovals.length; JJ++) {
          var cJ = this._pendingRemovals[JJ];
          null === this.hash[cJ] && ZJ(this, cJ)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  39532: (JJ, ZJ, cJ) => {
    JJ = cJ.nmd(JJ);
    var eJ = "__lodash_hash_undefined__",
      sJ = 9007199254740991,
      nJ = "[object Arguments]",
      WJ = "[object Boolean]",
      PJ = "[object Date]",
      xJ = "[object Function]",
      FJ = "[object GeneratorFunction]",
      iJ = "[object Map]",
      hJ = "[object Number]",
      SJ = "[object Object]",
      RJ = "[object Promise]",
      CJ = "[object RegExp]",
      tJ = "[object Set]",
      gJ = "[object String]",
      pJ = "[object Symbol]",
      qJ = "[object WeakMap]",
      jJ = "[object ArrayBuffer]",
      IJ = "[object DataView]",
      wJ = "[object Float32Array]",
      LJ = "[object Float64Array]",
      AJ = "[object Int8Array]",
      bJ = "[object Int16Array]",
      EJ = "[object Int32Array]",
      HJ = "[object Uint8Array]",
      aJ = "[object Uint8ClampedArray]",
      vJ = "[object Uint16Array]",
      zJ = "[object Uint32Array]",
      QJ = /\w*$/,
      VJ = /^\[object .+?Constructor\]$/,
      GJ = /^(?:0|[1-9]\d*)$/,
      kJ = {};
    kJ[nJ] = kJ["[object Array]"] = kJ[jJ] = kJ[IJ] = kJ[WJ] = kJ[PJ] = kJ[wJ] = kJ[LJ] = kJ[AJ] = kJ[bJ] = kJ[EJ] = kJ[iJ] = kJ[hJ] = kJ[SJ] = kJ[CJ] = kJ[tJ] = kJ[gJ] = kJ[pJ] = kJ[HJ] = kJ[aJ] = kJ[vJ] = kJ[zJ] = !0, kJ["[object Error]"] = kJ[xJ] = kJ[qJ] = !1;
    var dJ = "object" == typeof cJ.g && cJ.g && cJ.g.Object === Object && cJ.g,
      MJ = "object" == typeof self && self && self.Object === Object && self,
      YJ = dJ || MJ || Function("return this")(),
      uJ = ZJ && !ZJ.nodeType && ZJ,
      OJ = uJ && JJ && !JJ.nodeType && JJ,
      KJ = OJ && OJ.exports === uJ;

    function lJ(JJ, ZJ) {
      return JJ.set(ZJ[0], ZJ[1]), JJ
    }

    function NJ(JJ, ZJ) {
      return JJ.add(ZJ), JJ
    }

    function yJ(JJ, ZJ, cJ, eJ) {
      var sJ = -1,
        nJ = JJ ? JJ.length : 0;
      for (eJ && nJ && (cJ = JJ[++sJ]); ++sJ < nJ;) cJ = ZJ(cJ, JJ[sJ], sJ, JJ);
      return cJ
    }

    function DJ(JJ) {
      var ZJ = !1;
      if (null != JJ && "function" != typeof JJ.toString) try {
        ZJ = !!(JJ + "")
      } catch (cJ) {}
      return ZJ
    }

    function BJ(JJ) {
      var ZJ = -1,
        cJ = Array(JJ.size);
      return JJ.forEach((function(JJ, eJ) {
        cJ[++ZJ] = [eJ, JJ]
      })), cJ
    }

    function rJ(JJ, ZJ) {
      return function(cJ) {
        return JJ(ZJ(cJ))
      }
    }

    function mJ(JJ) {
      var ZJ = -1,
        cJ = Array(JJ.size);
      return JJ.forEach((function(JJ) {
        cJ[++ZJ] = JJ
      })), cJ
    }
    var fJ = Array.prototype,
      XJ = Function.prototype,
      UJ = Object.prototype,
      TJ = YJ["__core-js_shared__"],
      oJ = function() {
        var JJ = /[^.]+$/.exec(TJ && TJ.keys && TJ.keys.IE_PROTO || "");
        return JJ ? "Symbol(src)_1." + JJ : ""
      }(),
      JZ = XJ.toString,
      ZZ = UJ.hasOwnProperty,
      cZ = UJ.toString,
      eZ = RegExp("^" + JZ.call(ZZ).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      sZ = KJ ? YJ.qh : void 0,
      nZ = YJ.Symbol,
      WZ = YJ.Uint8Array,
      PZ = rJ(Object.getPrototypeOf, Object),
      xZ = Object.create,
      FZ = UJ.propertyIsEnumerable,
      iZ = fJ.splice,
      hZ = Object.getOwnPropertySymbols,
      SZ = sZ ? sZ.isBuffer : void 0,
      RZ = rJ(Object.keys, Object),
      CZ = KZ(YJ, "DataView"),
      tZ = KZ(YJ, "Map"),
      gZ = KZ(YJ, "Promise"),
      pZ = KZ(YJ, "Set"),
      qZ = KZ(YJ, "WeakMap"),
      jZ = KZ(Object, "create"),
      IZ = BZ(CZ),
      wZ = BZ(tZ),
      LZ = BZ(gZ),
      AZ = BZ(pZ),
      bZ = BZ(qZ),
      EZ = nZ ? nZ.prototype : void 0,
      HZ = EZ ? EZ.valueOf : void 0;

    function aZ(JJ) {
      var ZJ = -1,
        cJ = JJ ? JJ.length : 0;
      for (this.clear(); ++ZJ < cJ;) {
        var eJ = JJ[ZJ];
        this.set(eJ[0], eJ[1])
      }
    }

    function vZ(JJ) {
      var ZJ = -1,
        cJ = JJ ? JJ.length : 0;
      for (this.clear(); ++ZJ < cJ;) {
        var eJ = JJ[ZJ];
        this.set(eJ[0], eJ[1])
      }
    }

    function zZ(JJ) {
      var ZJ = -1,
        cJ = JJ ? JJ.length : 0;
      for (this.clear(); ++ZJ < cJ;) {
        var eJ = JJ[ZJ];
        this.set(eJ[0], eJ[1])
      }
    }

    function QZ(JJ) {
      this.__data__ = new vZ(JJ)
    }

    function VZ(JJ, ZJ) {
      var cJ = mZ(JJ) || function(JJ) {
          return function(JJ) {
            return function(JJ) {
              return !!JJ && "object" == typeof JJ
            }(JJ) && fZ(JJ)
          }(JJ) && ZZ.call(JJ, "callee") && (!FZ.call(JJ, "callee") || cZ.call(JJ) == nJ)
        }(JJ) ? function(JJ, ZJ) {
          for (var cJ = -1, eJ = Array(JJ); ++cJ < JJ;) eJ[cJ] = ZJ(cJ);
          return eJ
        }(JJ.length, String) : [],
        eJ = cJ.length,
        sJ = !!eJ;
      for (var WJ in JJ) !ZJ && !ZZ.call(JJ, WJ) || sJ && ("length" == WJ || yZ(WJ, eJ)) || cJ.push(WJ);
      return cJ
    }

    function GZ(JJ, ZJ, cJ) {
      var eJ = JJ[ZJ];
      ZZ.call(JJ, ZJ) && rZ(eJ, cJ) && (void 0 !== cJ || ZJ in JJ) || (JJ[ZJ] = cJ)
    }

    function kZ(JJ, ZJ) {
      for (var cJ = JJ.length; cJ--;)
        if (rZ(JJ[cJ][0], ZJ)) return cJ;
      return -1
    }

    function dZ(JJ, ZJ, cJ, eJ, sJ, RJ, qJ) {
      var VJ;
      if (eJ && (VJ = RJ ? eJ(JJ, sJ, RJ, qJ) : eJ(JJ)), void 0 !== VJ) return VJ;
      if (!TZ(JJ)) return JJ;
      var GJ = mZ(JJ);
      if (GJ) {
        if (VJ = function(JJ) {
            var ZJ = JJ.length,
              cJ = JJ.constructor(ZJ);
            ZJ && "string" == typeof JJ[0] && ZZ.call(JJ, "index") && (cJ.index = JJ.index, cJ.input = JJ.input);
            return cJ
          }(JJ), !ZJ) return function(JJ, ZJ) {
          var cJ = -1,
            eJ = JJ.length;
          ZJ || (ZJ = Array(eJ));
          for (; ++cJ < eJ;) ZJ[cJ] = JJ[cJ];
          return ZJ
        }(JJ, VJ)
      } else {
        var dJ = NZ(JJ),
          MJ = dJ == xJ || dJ == FJ;
        if (XZ(JJ)) return function(JJ, ZJ) {
          if (ZJ) return JJ.slice();
          var cJ = new JJ.constructor(JJ.length);
          return JJ.copy(cJ), cJ
        }(JJ, ZJ);
        if (dJ == SJ || dJ == nJ || MJ && !RJ) {
          if (DJ(JJ)) return RJ ? JJ : {};
          if (VJ = function(JJ) {
              return "function" != typeof JJ.constructor || DZ(JJ) ? {} : (ZJ = PZ(JJ), TZ(ZJ) ? xZ(ZJ) : {});
              var ZJ
            }(MJ ? {} : JJ), !ZJ) return function(JJ, ZJ) {
            return uZ(JJ, lZ(JJ), ZJ)
          }(JJ, function(JJ, ZJ) {
            return JJ && uZ(ZJ, oZ(ZJ), JJ)
          }(VJ, JJ))
        } else {
          if (!kJ[dJ]) return RJ ? JJ : {};
          VJ = function(JJ, ZJ, cJ, eJ) {
            var sJ = JJ.constructor;
            switch (ZJ) {
              case jJ:
                return YZ(JJ);
              case WJ:
              case PJ:
                return new sJ(+JJ);
              case IJ:
                return function(JJ, ZJ) {
                  var cJ = ZJ ? YZ(JJ.buffer) : JJ.buffer;
                  return new JJ.constructor(cJ, JJ.byteOffset, JJ.byteLength)
                }(JJ, eJ);
              case wJ:
              case LJ:
              case AJ:
              case bJ:
              case EJ:
              case HJ:
              case aJ:
              case vJ:
              case zJ:
                return function(JJ, ZJ) {
                  var cJ = ZJ ? YZ(JJ.buffer) : JJ.buffer;
                  return new JJ.constructor(cJ, JJ.byteOffset, JJ.length)
                }(JJ, eJ);
              case iJ:
                return function(JJ, ZJ, cJ) {
                  var eJ = ZJ ? cJ(BJ(JJ), !0) : BJ(JJ);
                  return yJ(eJ, lJ, new JJ.constructor)
                }(JJ, eJ, cJ);
              case hJ:
              case gJ:
                return new sJ(JJ);
              case CJ:
                return function(JJ) {
                  var ZJ = new JJ.constructor(JJ.source, QJ.exec(JJ));
                  return ZJ.lastIndex = JJ.lastIndex, ZJ
                }(JJ);
              case tJ:
                return function(JJ, ZJ, cJ) {
                  var eJ = ZJ ? cJ(mJ(JJ), !0) : mJ(JJ);
                  return yJ(eJ, NJ, new JJ.constructor)
                }(JJ, eJ, cJ);
              case pJ:
                return nJ = JJ, HZ ? Object(HZ.call(nJ)) : {}
            }
            var nJ
          }(JJ, dJ, dZ, ZJ)
        }
      }
      qJ || (qJ = new QZ);
      var YJ = qJ.get(JJ);
      if (YJ) return YJ;
      if (qJ.set(JJ, VJ), !GJ) var uJ = cJ ? function(JJ) {
        return function(JJ, ZJ, cJ) {
          var eJ = ZJ(JJ);
          return mZ(JJ) ? eJ : function(JJ, ZJ) {
            for (var cJ = -1, eJ = ZJ.length, sJ = JJ.length; ++cJ < eJ;) JJ[sJ + cJ] = ZJ[cJ];
            return JJ
          }(eJ, cJ(JJ))
        }(JJ, oZ, lZ)
      }(JJ) : oZ(JJ);
      return function(JJ, ZJ) {
        for (var cJ = -1, eJ = JJ ? JJ.length : 0; ++cJ < eJ && !1 !== ZJ(JJ[cJ], cJ, JJ););
      }(uJ || JJ, (function(sJ, nJ) {
        uJ && (sJ = JJ[nJ = sJ]), GZ(VJ, nJ, dZ(sJ, ZJ, cJ, eJ, nJ, JJ, qJ))
      })), VJ
    }

    function MZ(JJ) {
      return !(!TZ(JJ) || (ZJ = JJ, oJ && oJ in ZJ)) && (UZ(JJ) || DJ(JJ) ? eZ : VJ).test(BZ(JJ));
      var ZJ
    }

    function YZ(JJ) {
      var ZJ = new JJ.constructor(JJ.byteLength);
      return new WZ(ZJ).set(new WZ(JJ)), ZJ
    }

    function uZ(JJ, ZJ, cJ, eJ) {
      cJ || (cJ = {});
      for (var sJ = -1, nJ = ZJ.length; ++sJ < nJ;) {
        var WJ = ZJ[sJ],
          PJ = eJ ? eJ(cJ[WJ], JJ[WJ], WJ, cJ, JJ) : void 0;
        GZ(cJ, WJ, void 0 === PJ ? JJ[WJ] : PJ)
      }
      return cJ
    }

    function OZ(JJ, ZJ) {
      var cJ = JJ.__data__;
      return function(JJ) {
        var ZJ = typeof JJ;
        return "string" == ZJ || "number" == ZJ || "symbol" == ZJ || "boolean" == ZJ ? "__proto__" !== JJ : null === JJ
      }(ZJ) ? cJ["string" == typeof ZJ ? "string" : "hash"] : cJ.map
    }

    function KZ(JJ, ZJ) {
      var cJ = function(JJ, ZJ) {
        return null == JJ ? void 0 : JJ[ZJ]
      }(JJ, ZJ);
      return MZ(cJ) ? cJ : void 0
    }
    aZ.prototype.clear = function() {
      this.__data__ = jZ ? jZ(null) : {}
    }, aZ.prototype.delete = function(JJ) {
      return this.has(JJ) && delete this.__data__[JJ]
    }, aZ.prototype.get = function(JJ) {
      var ZJ = this.__data__;
      if (jZ) {
        var cJ = ZJ[JJ];
        return cJ === eJ ? void 0 : cJ
      }
      return ZZ.call(ZJ, JJ) ? ZJ[JJ] : void 0
    }, aZ.prototype.has = function(JJ) {
      var ZJ = this.__data__;
      return jZ ? void 0 !== ZJ[JJ] : ZZ.call(ZJ, JJ)
    }, aZ.prototype.set = function(JJ, ZJ) {
      return this.__data__[JJ] = jZ && void 0 === ZJ ? eJ : ZJ, this
    }, vZ.prototype.clear = function() {
      this.__data__ = []
    }, vZ.prototype.delete = function(JJ) {
      var ZJ = this.__data__,
        cJ = kZ(ZJ, JJ);
      return !(cJ < 0) && (cJ == ZJ.length - 1 ? ZJ.pop() : iZ.call(ZJ, cJ, 1), !0)
    }, vZ.prototype.get = function(JJ) {
      var ZJ = this.__data__,
        cJ = kZ(ZJ, JJ);
      return cJ < 0 ? void 0 : ZJ[cJ][1]
    }, vZ.prototype.has = function(JJ) {
      return kZ(this.__data__, JJ) > -1
    }, vZ.prototype.set = function(JJ, ZJ) {
      var cJ = this.__data__,
        eJ = kZ(cJ, JJ);
      return eJ < 0 ? cJ.push([JJ, ZJ]) : cJ[eJ][1] = ZJ, this
    }, zZ.prototype.clear = function() {
      this.__data__ = {
        hash: new aZ,
        map: new(tZ || vZ),
        string: new aZ
      }
    }, zZ.prototype.delete = function(JJ) {
      return OZ(this, JJ).delete(JJ)
    }, zZ.prototype.get = function(JJ) {
      return OZ(this, JJ).get(JJ)
    }, zZ.prototype.has = function(JJ) {
      return OZ(this, JJ).has(JJ)
    }, zZ.prototype.set = function(JJ, ZJ) {
      return OZ(this, JJ).set(JJ, ZJ), this
    }, QZ.prototype.clear = function() {
      this.__data__ = new vZ
    }, QZ.prototype.delete = function(JJ) {
      return this.__data__.delete(JJ)
    }, QZ.prototype.get = function(JJ) {
      return this.__data__.get(JJ)
    }, QZ.prototype.has = function(JJ) {
      return this.__data__.has(JJ)
    }, QZ.prototype.set = function(JJ, ZJ) {
      var cJ = this.__data__;
      if (cJ instanceof vZ) {
        var eJ = cJ.__data__;
        if (!tZ || eJ.length < 199) return eJ.push([JJ, ZJ]), this;
        cJ = this.__data__ = new zZ(eJ)
      }
      return cJ.set(JJ, ZJ), this
    };
    var lZ = hZ ? rJ(hZ, Object) : function() {
        return []
      },
      NZ = function(JJ) {
        return cZ.call(JJ)
      };

    function yZ(JJ, ZJ) {
      return !!(ZJ = null == ZJ ? sJ : ZJ) && ("number" == typeof JJ || GJ.test(JJ)) && JJ > -1 && JJ % 1 == 0 && JJ < ZJ
    }

    function DZ(JJ) {
      var ZJ = JJ && JJ.constructor;
      return JJ === ("function" == typeof ZJ && ZJ.prototype || UJ)
    }

    function BZ(JJ) {
      if (null != JJ) {
        try {
          return JZ.call(JJ)
        } catch (ZJ) {}
        try {
          return JJ + ""
        } catch (ZJ) {}
      }
      return ""
    }

    function rZ(JJ, ZJ) {
      return JJ === ZJ || JJ !== JJ && ZJ !== ZJ
    }(CZ && NZ(new CZ(new ArrayBuffer(1))) != IJ || tZ && NZ(new tZ) != iJ || gZ && NZ(gZ.resolve()) != RJ || pZ && NZ(new pZ) != tJ || qZ && NZ(new qZ) != qJ) && (NZ = function(JJ) {
      var ZJ = cZ.call(JJ),
        cJ = ZJ == SJ ? JJ.constructor : void 0,
        eJ = cJ ? BZ(cJ) : void 0;
      if (eJ) switch (eJ) {
        case IZ:
          return IJ;
        case wZ:
          return iJ;
        case LZ:
          return RJ;
        case AZ:
          return tJ;
        case bZ:
          return qJ
      }
      return ZJ
    });
    var mZ = Array.isArray;

    function fZ(JJ) {
      return null != JJ && function(JJ) {
        return "number" == typeof JJ && JJ > -1 && JJ % 1 == 0 && JJ <= sJ
      }(JJ.length) && !UZ(JJ)
    }
    var XZ = SZ || function() {
      return !1
    };

    function UZ(JJ) {
      var ZJ = TZ(JJ) ? cZ.call(JJ) : "";
      return ZJ == xJ || ZJ == FJ
    }

    function TZ(JJ) {
      var ZJ = typeof JJ;
      return !!JJ && ("object" == ZJ || "function" == ZJ)
    }

    function oZ(JJ) {
      return fZ(JJ) ? VZ(JJ) : function(JJ) {
        if (!DZ(JJ)) return RZ(JJ);
        var ZJ = [];
        for (var cJ in Object(JJ)) ZZ.call(JJ, cJ) && "constructor" != cJ && ZJ.push(cJ);
        return ZJ
      }(JJ)
    }
    JJ.exports = function(JJ) {
      return dZ(JJ, !0, !0)
    }
  },
  39940: JJ => {
    function ZJ(JJ, ZJ, cJ) {
      for (var eJ = JJ.length, sJ = -1 / 0, nJ = 1 / 0, WJ = 0; WJ < eJ; WJ++) {
        var PJ = (cJ[0][WJ] - JJ[WJ]) / ZJ[WJ],
          xJ = (cJ[1][WJ] - JJ[WJ]) / ZJ[WJ];
        if (PJ > xJ) {
          var FJ = PJ;
          PJ = xJ, xJ = FJ
        }
        if (xJ < sJ || PJ > nJ) return 1 / 0;
        PJ > sJ && (sJ = PJ), xJ < nJ && (nJ = xJ)
      }
      return sJ > nJ ? 1 / 0 : sJ
    }
    JJ.exports = function(JJ, cJ, eJ, sJ) {
      var nJ = ZJ(cJ, eJ, sJ);
      if (nJ === 1 / 0) JJ = null;
      else {
        JJ = JJ || [];
        for (var WJ = 0; WJ < cJ.length; WJ++) JJ[WJ] = cJ[WJ] + eJ[WJ] * nJ
      }
      return JJ
    }, JJ.exports.distance = ZJ
  },
  39230: (JJ, ZJ, cJ) => {
    var eJ = cJ(39232);

    function sJ(JJ) {
      for (var ZJ, cJ, sJ = 0, nJ = JJ.length, WJ = 0; WJ < JJ.length;) {
        for (ZJ = JJ[WJ], cJ = 0; WJ < nJ && JJ[WJ] === ZJ;) ++WJ, ++cJ;
        sJ += eJ.log2(cJ) / 7 | 0, sJ += eJ.log2(ZJ >>> 0) / 7 | 0, sJ += 2
      }
      return sJ
    }
    ZJ.size = sJ, ZJ.encode = function(JJ, ZJ) {
      ZJ || (ZJ = new Uint8Array(sJ(JJ)));
      for (var cJ, eJ, nJ = 0, WJ = ZJ.length, PJ = 0; PJ < JJ.length;) {
        for (cJ = JJ[PJ], eJ = 0; PJ < JJ.length && JJ[PJ] === cJ;) ++PJ, ++eJ;
        for (; nJ < WJ && eJ >= 128;) ZJ[nJ++] = 128 + (127 & eJ), eJ >>>= 7;
        if (nJ >= WJ) throw new Error("RLE buffer overflow");
        for (ZJ[nJ++] = eJ, cJ >>>= 0; nJ < WJ && cJ >= 128;) ZJ[nJ++] = 128 + (127 & cJ), cJ >>>= 7;
        if (nJ >= WJ) throw new Error("RLE buffer overflow");
        ZJ[nJ++] = cJ
      }
      return ZJ
    }, ZJ.decode = function(JJ, ZJ) {
      for (var cJ, eJ, sJ, nJ, WJ = ZJ.length, PJ = JJ.length, xJ = 0, FJ = 0; FJ < PJ;) {
        for (cJ = 0, eJ = 0; FJ < PJ && JJ[FJ] >= 128;) cJ += (127 & JJ[FJ++]) << eJ, eJ += 7;
        if (cJ += JJ[FJ++] << eJ, FJ >= PJ) throw new Error("RLE buffer underrun");
        if (xJ + cJ > WJ) throw new Error("Chunk buffer overflow");
        for (sJ = 0, eJ = 0; FJ < PJ && JJ[FJ] >= 128;) sJ += (127 & JJ[FJ++]) << eJ, eJ += 7;
        if (FJ >= PJ) throw new Error("RLE buffer underrun");
        for (sJ += JJ[FJ++] << eJ, nJ = 0; nJ < cJ; ++nJ) ZJ[xJ++] = sJ
      }
      return ZJ
    }
  },
  39232: (JJ, ZJ) => {
    function cJ(JJ) {
      var ZJ = 32;
      return (JJ &= -JJ) && ZJ--, 65535 & JJ && (ZJ -= 16), 16711935 & JJ && (ZJ -= 8), 252645135 & JJ && (ZJ -= 4), 858993459 & JJ && (ZJ -= 2), 1431655765 & JJ && (ZJ -= 1), ZJ
    }
    ZJ.INT_BITS = 32, ZJ.INT_MAX = 2147483647, ZJ.INT_MIN = -1 << 31, ZJ.sign = function(JJ) {
      return (JJ > 0) - (JJ < 0)
    }, ZJ.abs = function(JJ) {
      var ZJ = JJ >> 31;
      return (JJ ^ ZJ) - ZJ
    }, ZJ.min = function(JJ, ZJ) {
      return ZJ ^ (JJ ^ ZJ) & -(JJ < ZJ)
    }, ZJ.max = function(JJ, ZJ) {
      return JJ ^ (JJ ^ ZJ) & -(JJ < ZJ)
    }, ZJ.isPow2 = function(JJ) {
      return !(JJ & JJ - 1) && !!JJ
    }, ZJ.log2 = function(JJ) {
      var ZJ, cJ;
      return ZJ = (JJ > 65535) << 4, ZJ |= cJ = ((JJ >>>= ZJ) > 255) << 3, ZJ |= cJ = ((JJ >>>= cJ) > 15) << 2, (ZJ |= cJ = ((JJ >>>= cJ) > 3) << 1) | (JJ >>>= cJ) >> 1
    }, ZJ.log10 = function(JJ) {
      return JJ >= 1e9 ? 9 : JJ >= 1e8 ? 8 : JJ >= 1e7 ? 7 : JJ >= 1e6 ? 6 : JJ >= 1e5 ? 5 : JJ >= 1e4 ? 4 : JJ >= 1e3 ? 3 : JJ >= 100 ? 2 : JJ >= 10 ? 1 : 0
    }, ZJ.popCount = function(JJ) {
      return 16843009 * ((JJ = (858993459 & (JJ -= JJ >>> 1 & 1431655765)) + (JJ >>> 2 & 858993459)) + (JJ >>> 4) & 252645135) >>> 24
    }, ZJ.countTrailingZeros = cJ, ZJ.nextPow2 = function(JJ) {
      return JJ += 0 === JJ, --JJ, JJ |= JJ >>> 1, JJ |= JJ >>> 2, JJ |= JJ >>> 4, JJ |= JJ >>> 8, (JJ |= JJ >>> 16) + 1
    }, ZJ.prevPow2 = function(JJ) {
      return JJ |= JJ >>> 1, JJ |= JJ >>> 2, JJ |= JJ >>> 4, JJ |= JJ >>> 8, (JJ |= JJ >>> 16) - (JJ >>> 1)
    }, ZJ.parity = function(JJ) {
      return JJ ^= JJ >>> 16, JJ ^= JJ >>> 8, JJ ^= JJ >>> 4, 27030 >>> (JJ &= 15) & 1
    };
    var eJ = new Array(256);
    ! function(JJ) {
      for (var ZJ = 0; ZJ < 256; ++ZJ) {
        var cJ = ZJ,
          eJ = ZJ,
          sJ = 7;
        for (cJ >>>= 1; cJ; cJ >>>= 1) eJ <<= 1, eJ |= 1 & cJ, --sJ;
        JJ[ZJ] = eJ << sJ & 255
      }
    }(eJ), ZJ.reverse = function(JJ) {
      return eJ[255 & JJ] << 24 | eJ[JJ >>> 8 & 255] << 16 | eJ[JJ >>> 16 & 255] << 8 | eJ[JJ >>> 24 & 255]
    }, ZJ.interleave2 = function(JJ, ZJ) {
      return (JJ = 1431655765 & ((JJ = 858993459 & ((JJ = 252645135 & ((JJ = 16711935 & ((JJ &= 65535) | JJ << 8)) | JJ << 4)) | JJ << 2)) | JJ << 1)) | (ZJ = 1431655765 & ((ZJ = 858993459 & ((ZJ = 252645135 & ((ZJ = 16711935 & ((ZJ &= 65535) | ZJ << 8)) | ZJ << 4)) | ZJ << 2)) | ZJ << 1)) << 1
    }, ZJ.deinterleave2 = function(JJ, ZJ) {
      return (JJ = 65535 & ((JJ = 16711935 & ((JJ = 252645135 & ((JJ = 858993459 & ((JJ = JJ >>> ZJ & 1431655765) | JJ >>> 1)) | JJ >>> 2)) | JJ >>> 4)) | JJ >>> 16)) << 16 >> 16
    }, ZJ.interleave3 = function(JJ, ZJ, cJ) {
      return JJ = 1227133513 & ((JJ = 3272356035 & ((JJ = 251719695 & ((JJ = 4278190335 & ((JJ &= 1023) | JJ << 16)) | JJ << 8)) | JJ << 4)) | JJ << 2), (JJ |= (ZJ = 1227133513 & ((ZJ = 3272356035 & ((ZJ = 251719695 & ((ZJ = 4278190335 & ((ZJ &= 1023) | ZJ << 16)) | ZJ << 8)) | ZJ << 4)) | ZJ << 2)) << 1) | (cJ = 1227133513 & ((cJ = 3272356035 & ((cJ = 251719695 & ((cJ = 4278190335 & ((cJ &= 1023) | cJ << 16)) | cJ << 8)) | cJ << 4)) | cJ << 2)) << 2
    }, ZJ.deinterleave3 = function(JJ, ZJ) {
      return (JJ = 1023 & ((JJ = 4278190335 & ((JJ = 251719695 & ((JJ = 3272356035 & ((JJ = JJ >>> ZJ & 1227133513) | JJ >>> 2)) | JJ >>> 4)) | JJ >>> 8)) | JJ >>> 16)) << 22 >> 22
    }, ZJ.nextCombination = function(JJ) {
      var ZJ = JJ | JJ - 1;
      return ZJ + 1 | (~ZJ & -~ZJ) - 1 >>> cJ(JJ) + 1
    }
  },
  38699: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      Color3: () => eJ.b,
      b: () => eJ.f
    });
    var eJ = cJ(38702);
    (0, eJ.g)()
  },
  39259: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(39268);
    class sJ {
      static GetPlanes(JJ) {
        const ZJ = [];
        for (let cJ = 0; cJ < 6; cJ++) ZJ.push(new eJ.c(0, 0, 0, 0));
        return sJ.GetPlanesToRef(JJ, ZJ), ZJ
      }
      static GetNearPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[2], ZJ.normal.y = cJ[7] + cJ[6], ZJ.normal.z = cJ[11] + cJ[10], ZJ.d = cJ[15] + cJ[14], ZJ.normalize()
      }
      static GetFarPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[2], ZJ.normal.y = cJ[7] - cJ[6], ZJ.normal.z = cJ[11] - cJ[10], ZJ.d = cJ[15] - cJ[14], ZJ.normalize()
      }
      static GetLeftPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[0], ZJ.normal.y = cJ[7] + cJ[4], ZJ.normal.z = cJ[11] + cJ[8], ZJ.d = cJ[15] + cJ[12], ZJ.normalize()
      }
      static GetRightPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[0], ZJ.normal.y = cJ[7] - cJ[4], ZJ.normal.z = cJ[11] - cJ[8], ZJ.d = cJ[15] - cJ[12], ZJ.normalize()
      }
      static GetTopPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[1], ZJ.normal.y = cJ[7] - cJ[5], ZJ.normal.z = cJ[11] - cJ[9], ZJ.d = cJ[15] - cJ[13], ZJ.normalize()
      }
      static GetBottomPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[1], ZJ.normal.y = cJ[7] + cJ[5], ZJ.normal.z = cJ[11] + cJ[9], ZJ.d = cJ[15] + cJ[13], ZJ.normalize()
      }
      static GetPlanesToRef(JJ, ZJ) {
        sJ.GetNearPlaneToRef(JJ, ZJ[0]), sJ.GetFarPlaneToRef(JJ, ZJ[1]), sJ.GetLeftPlaneToRef(JJ, ZJ[2]), sJ.GetRightPlaneToRef(JJ, ZJ[3]), sJ.GetTopPlaneToRef(JJ, ZJ[4]), sJ.GetBottomPlaneToRef(JJ, ZJ[5])
      }
      static IsPointInFrustum(JJ, ZJ) {
        for (let cJ = 0; cJ < 6; cJ++)
          if (ZJ[cJ].dotCoordinate(JJ) < 0) return !1;
        return !0
      }
    }
  },
  39268: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ
    });
    var eJ = cJ(38579);
    class sJ {
      constructor(JJ, ZJ, cJ, sJ) {
        this.normal = new eJ.o(JJ, ZJ, cJ), this.d = sJ
      }
      gsJ() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sJ(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let JJ = this.normal.getHashCode();
        return JJ = 397 * JJ ^ this.d, JJ
      }
      normalize() {
        const JJ = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let ZJ = 0;
        return 0 !== JJ && (ZJ = 1 / JJ), this.normal.x *= ZJ, this.normal.y *= ZJ, this.normal.z *= ZJ, this.d *= ZJ, this
      }
      transform(JJ) {
        const ZJ = sJ._TmpMatrix;
        JJ.invertToRef(ZJ);
        const cJ = ZJ.m,
          eJ = this.normal.x,
          nJ = this.normal.y,
          WJ = this.normal.z,
          PJ = this.d,
          xJ = eJ * cJ[0] + nJ * cJ[1] + WJ * cJ[2] + PJ * cJ[3],
          FJ = eJ * cJ[4] + nJ * cJ[5] + WJ * cJ[6] + PJ * cJ[7],
          iJ = eJ * cJ[8] + nJ * cJ[9] + WJ * cJ[10] + PJ * cJ[11],
          hJ = eJ * cJ[12] + nJ * cJ[13] + WJ * cJ[14] + PJ * cJ[15];
        return new sJ(xJ, FJ, iJ, hJ)
      }
      dotCoordinate(JJ) {
        return this.normal.x * JJ.x + this.normal.y * JJ.y + this.normal.z * JJ.z + this.d
      }
      copyFromPoints(JJ, ZJ, cJ) {
        const eJ = ZJ.x - JJ.x,
          sJ = ZJ.y - JJ.y,
          nJ = ZJ.z - JJ.z,
          WJ = cJ.x - JJ.x,
          PJ = cJ.y - JJ.y,
          xJ = cJ.z - JJ.z,
          FJ = sJ * xJ - nJ * PJ,
          iJ = nJ * WJ - eJ * xJ,
          hJ = eJ * PJ - sJ * WJ,
          SJ = Math.sqrt(FJ * FJ + iJ * iJ + hJ * hJ);
        let RJ;
        return RJ = 0 !== SJ ? 1 / SJ : 0, this.normal.x = FJ * RJ, this.normal.y = iJ * RJ, this.normal.z = hJ * RJ, this.d = -(this.normal.x * JJ.x + this.normal.y * JJ.y + this.normal.z * JJ.z), this
      }
      isFrontFacingTo(JJ, ZJ) {
        return eJ.o.Dot(this.normal, JJ) <= ZJ
      }
      signedDistanceTo(JJ) {
        return eJ.o.Dot(JJ, this.normal) + this.d
      }
      static FromArray(JJ) {
        return new sJ(JJ[0], JJ[1], JJ[2], JJ[3])
      }
      static FromPoints(JJ, ZJ, cJ) {
        const eJ = new sJ(0, 0, 0, 0);
        return eJ.copyFromPoints(JJ, ZJ, cJ), eJ
      }
      static FromPositionAndNormal(JJ, ZJ) {
        const cJ = new sJ(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(JJ, ZJ, cJ)
      }
      static FromPositionAndNormalToRef(JJ, ZJ, cJ) {
        return cJ.normal.yV(ZJ), cJ.normal.normalize(), cJ.d = -JJ.dot(cJ.normal), cJ
      }
      static SignedDistanceToPlaneFromPositionAndNormal(JJ, ZJ, cJ) {
        const sJ = -(ZJ.x * JJ.x + ZJ.y * JJ.y + ZJ.z * JJ.z);
        return eJ.o.Dot(cJ, ZJ) + sJ
      }
    }
    sJ._TmpMatrix = eJ.e.Identity()
  },
  38576: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      Matrix: () => eJ.e,
      Quaternion: () => eJ.f,
      RegisterMathVector: () => eJ.j,
      TmpVectors: () => eJ.k,
      Vector2: () => eJ.n,
      Jt: () => eJ.o,
      Vector4: () => eJ.r
    });
    var eJ = cJ(38579);
    (0, eJ.j)()
  },
  39584: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    class eJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.x = JJ, this.y = ZJ, this.width = cJ, this.height = eJ
      }
      toGlobal(JJ, ZJ) {
        return new eJ(this.x * JJ, this.y * ZJ, this.width * JJ, this.height * ZJ)
      }
      toGlobalToRef(JJ, ZJ, cJ) {
        return cJ.x = this.x * JJ, cJ.y = this.y * ZJ, cJ.width = this.width * JJ, cJ.height = this.height * ZJ, this
      }
      clone() {
        return new eJ(this.x, this.y, this.width, this.height)
      }
    }
  },
  39407: (JJ, ZJ, cJ) => {
    function eJ() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (JJ => {
        const ZJ = 16 * Math.random() | 0;
        return ("x" === JJ ? ZJ : 3 & ZJ | 8).toString(16)
      }))
    }
    cJ.d(ZJ, {
      c: () => eJ
    })
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);