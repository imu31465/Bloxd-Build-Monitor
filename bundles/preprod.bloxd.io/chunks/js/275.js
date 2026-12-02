/*! For license information please see e4gpbt.275.e46716ed.chunk.js.LICENSE.txt */
export const id = 275;
export const ids = [275, 282];
export const modules = {
  41193: VV => {
    VV.exports = function(VV) {
      return null != VV && null != VV.constructor && "function" === typeof VV.constructor.isBuffer && VV.constructor.isBuffer(VV)
    }
  },
  41176: (VV, XV, PV) => {
    var tV = PV(41183),
      pV = PV(41190),
      fV = PV(41193);
    PV.g.__TYPEDARRAY_POOL || (PV.g.__TYPEDARRAY_POOL = {
      UINT8: pV([32, 0]),
      UINT16: pV([32, 0]),
      UINT32: pV([32, 0]),
      INT8: pV([32, 0]),
      INT16: pV([32, 0]),
      INT32: pV([32, 0]),
      FLOAT: pV([32, 0]),
      DOUBLE: pV([32, 0]),
      DATA: pV([32, 0]),
      UINT8C: pV([32, 0]),
      BUFFER: pV([32, 0])
    });
    var IV = "undefined" !== typeof Uint8ClampedArray,
      SV = PV.g.__TYPEDARRAY_POOL;
    SV.UINT8C || (SV.UINT8C = pV([32, 0])), SV.BUFFER || (SV.BUFFER = pV([32, 0]));
    var gV = SV.DATA,
      jV = SV.BUFFER;

    function ZV(VV) {
      if (VV) {
        var XV = VV.length || VV.byteLength,
          PV = tV.log2(XV);
        gV[PV].push(VV)
      }
    }

    function cV(VV) {
      VV = tV.nextPow2(VV);
      var XV = tV.log2(VV),
        PV = gV[XV];
      return PV.length > 0 ? PV.pop() : new ArrayBuffer(VV)
    }

    function bV(VV) {
      return new Uint8Array(cV(VV), 0, VV)
    }

    function kV(VV) {
      return new Uint16Array(cV(2 * VV), 0, VV)
    }

    function LV(VV) {
      return new Uint32Array(cV(4 * VV), 0, VV)
    }

    function TV(VV) {
      return new Int8Array(cV(VV), 0, VV)
    }

    function wV(VV) {
      return new Int16Array(cV(2 * VV), 0, VV)
    }

    function nV(VV) {
      return new Int32Array(cV(4 * VV), 0, VV)
    }

    function eV(VV) {
      return new Float32Array(cV(4 * VV), 0, VV)
    }

    function sV(VV) {
      return new Float64Array(cV(8 * VV), 0, VV)
    }

    function YV(VV) {
      return IV ? new Uint8ClampedArray(cV(VV), 0, VV) : bV(VV)
    }

    function UV(VV) {
      return new DataView(cV(VV), 0, VV)
    }
    XV.free = function(VV) {
      if (fV(VV)) jV[tV.log2(VV.length)].push(VV);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(VV) && (VV = VV.buffer), !VV) return;
        var XV = VV.length || VV.byteLength,
          PV = 0 | tV.log2(XV);
        gV[PV].push(VV)
      }
    }, XV.freeUint8 = XV.freeUint16 = XV.freeUint32 = XV.freeInt8 = XV.freeInt16 = XV.freeInt32 = XV.freeFloat32 = XV.freeFloat = XV.freeFloat64 = XV.freeDouble = XV.freeUint8Clamped = XV.freeDataView = function(VV) {
      ZV(VV.buffer)
    }, XV.freeArrayBuffer = ZV, XV.freeBuffer = function(VV) {
      jV[tV.log2(VV.length)].push(VV)
    }, XV.malloc = function(VV, XV) {
      if (void 0 === XV || "arraybuffer" === XV) return cV(VV);
      switch (XV) {
        case "uint8":
          return bV(VV);
        case "uint16":
          return kV(VV);
        case "uint32":
          return LV(VV);
        case "int8":
          return TV(VV);
        case "int16":
          return wV(VV);
        case "int32":
          return nV(VV);
        case "float":
        case "float32":
          return eV(VV);
        case "double":
        case "float64":
          return sV(VV);
        case "uint8_clamped":
          return YV(VV);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return UV(VV);
        default:
          return null
      }
      return null
    }, XV.mallocArrayBuffer = cV, XV.mallocUint8 = bV, XV.mallocUint16 = kV, XV.mallocUint32 = LV, XV.mallocInt8 = TV, XV.mallocInt16 = wV, XV.mallocInt32 = nV, XV.mallocFloat32 = XV.mallocFloat = eV, XV.mallocFloat64 = XV.mallocDouble = sV, XV.mallocUint8Clamped = YV, XV.mallocDataView = UV, XV.clearCache = function() {
      for (var VV = 0; VV < 32; ++VV) SV.UINT8[VV].length = 0, SV.UINT16[VV].length = 0, SV.UINT32[VV].length = 0, SV.INT8[VV].length = 0, SV.INT16[VV].length = 0, SV.INT32[VV].length = 0, SV.FLOAT[VV].length = 0, SV.DOUBLE[VV].length = 0, SV.UINT8C[VV].length = 0, gV[VV].length = 0, jV[VV].length = 0
    }
  },
  41183: (VV, XV) => {
    function PV(VV) {
      var XV = 32;
      return (VV &= -VV) && XV--, 65535 & VV && (XV -= 16), 16711935 & VV && (XV -= 8), 252645135 & VV && (XV -= 4), 858993459 & VV && (XV -= 2), 1431655765 & VV && (XV -= 1), XV
    }
    XV.INT_BITS = 32, XV.INT_MAX = 2147483647, XV.INT_MIN = -1 << 31, XV.sign = function(VV) {
      return (VV > 0) - (VV < 0)
    }, XV.abs = function(VV) {
      var XV = VV >> 31;
      return (VV ^ XV) - XV
    }, XV.min = function(VV, XV) {
      return XV ^ (VV ^ XV) & -(VV < XV)
    }, XV.max = function(VV, XV) {
      return VV ^ (VV ^ XV) & -(VV < XV)
    }, XV.isPow2 = function(VV) {
      return !(VV & VV - 1) && !!VV
    }, XV.log2 = function(VV) {
      var XV, PV;
      return XV = (VV > 65535) << 4, XV |= PV = ((VV >>>= XV) > 255) << 3, XV |= PV = ((VV >>>= PV) > 15) << 2, (XV |= PV = ((VV >>>= PV) > 3) << 1) | (VV >>>= PV) >> 1
    }, XV.log10 = function(VV) {
      return VV >= 1e9 ? 9 : VV >= 1e8 ? 8 : VV >= 1e7 ? 7 : VV >= 1e6 ? 6 : VV >= 1e5 ? 5 : VV >= 1e4 ? 4 : VV >= 1e3 ? 3 : VV >= 100 ? 2 : VV >= 10 ? 1 : 0
    }, XV.popCount = function(VV) {
      return 16843009 * ((VV = (858993459 & (VV -= VV >>> 1 & 1431655765)) + (VV >>> 2 & 858993459)) + (VV >>> 4) & 252645135) >>> 24
    }, XV.countTrailingZeros = PV, XV.nextPow2 = function(VV) {
      return VV += 0 === VV, --VV, VV |= VV >>> 1, VV |= VV >>> 2, VV |= VV >>> 4, VV |= VV >>> 8, (VV |= VV >>> 16) + 1
    }, XV.prevPow2 = function(VV) {
      return VV |= VV >>> 1, VV |= VV >>> 2, VV |= VV >>> 4, VV |= VV >>> 8, (VV |= VV >>> 16) - (VV >>> 1)
    }, XV.parity = function(VV) {
      return VV ^= VV >>> 16, VV ^= VV >>> 8, VV ^= VV >>> 4, 27030 >>> (VV &= 15) & 1
    };
    var tV = new Array(256);
    ! function(VV) {
      for (var XV = 0; XV < 256; ++XV) {
        var PV = XV,
          tV = XV,
          pV = 7;
        for (PV >>>= 1; PV; PV >>>= 1) tV <<= 1, tV |= 1 & PV, --pV;
        VV[XV] = tV << pV & 255
      }
    }(tV), XV.reverse = function(VV) {
      return tV[255 & VV] << 24 | tV[VV >>> 8 & 255] << 16 | tV[VV >>> 16 & 255] << 8 | tV[VV >>> 24 & 255]
    }, XV.interleave2 = function(VV, XV) {
      return (VV = 1431655765 & ((VV = 858993459 & ((VV = 252645135 & ((VV = 16711935 & ((VV &= 65535) | VV << 8)) | VV << 4)) | VV << 2)) | VV << 1)) | (XV = 1431655765 & ((XV = 858993459 & ((XV = 252645135 & ((XV = 16711935 & ((XV &= 65535) | XV << 8)) | XV << 4)) | XV << 2)) | XV << 1)) << 1
    }, XV.deinterleave2 = function(VV, XV) {
      return (VV = 65535 & ((VV = 16711935 & ((VV = 252645135 & ((VV = 858993459 & ((VV = VV >>> XV & 1431655765) | VV >>> 1)) | VV >>> 2)) | VV >>> 4)) | VV >>> 16)) << 16 >> 16
    }, XV.interleave3 = function(VV, XV, PV) {
      return VV = 1227133513 & ((VV = 3272356035 & ((VV = 251719695 & ((VV = 4278190335 & ((VV &= 1023) | VV << 16)) | VV << 8)) | VV << 4)) | VV << 2), (VV |= (XV = 1227133513 & ((XV = 3272356035 & ((XV = 251719695 & ((XV = 4278190335 & ((XV &= 1023) | XV << 16)) | XV << 8)) | XV << 4)) | XV << 2)) << 1) | (PV = 1227133513 & ((PV = 3272356035 & ((PV = 251719695 & ((PV = 4278190335 & ((PV &= 1023) | PV << 16)) | PV << 8)) | PV << 4)) | PV << 2)) << 2
    }, XV.deinterleave3 = function(VV, XV) {
      return (VV = 1023 & ((VV = 4278190335 & ((VV = 251719695 & ((VV = 3272356035 & ((VV = VV >>> XV & 1227133513) | VV >>> 2)) | VV >>> 4)) | VV >>> 8)) | VV >>> 16)) << 22 >> 22
    }, XV.nextCombination = function(VV) {
      var XV = VV | VV - 1;
      return XV + 1 | (~XV & -~XV) - 1 >>> PV(VV) + 1
    }
  },
  41169: (VV, XV, PV) => {
    VV.exports = function(VV, XV, PV) {
      switch (arguments.length) {
        case 1:
          return tV = [], jV(pV = VV, pV, ZV, !0), tV;
        case 2:
          return "function" === typeof XV ? jV(VV, VV, XV, !0) : function(VV, XV) {
            return tV = [], jV(VV, XV, ZV, !1), tV
          }(VV, XV);
        case 3:
          return jV(VV, XV, PV, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var pV
    };
    var tV, pV = PV(41176),
      fV = PV(41198),
      IV = PV(41208);

    function SV(VV, XV) {
      for (var PV = 0; PV < VV; ++PV)
        if (!(XV[PV] <= XV[PV + VV])) return !0;
      return !1
    }

    function gV(VV, XV, PV, tV) {
      for (var pV = 0, fV = 0, IV = 0, gV = VV.length; IV < gV; ++IV) {
        var jV = VV[IV];
        if (!SV(XV, jV)) {
          for (var ZV = 0; ZV < 2 * XV; ++ZV) PV[pV++] = jV[ZV];
          tV[fV++] = IV
        }
      }
      return fV
    }

    function jV(VV, XV, PV, tV) {
      var SV = VV.length,
        jV = XV.length;
      if (!(SV <= 0 || jV <= 0)) {
        var ZV = VV[0].length >>> 1;
        if (!(ZV <= 0)) {
          var cV, bV = pV.mallocDouble(2 * ZV * SV),
            kV = pV.mallocInt32(SV);
          if ((SV = gV(VV, ZV, bV, kV)) > 0) {
            if (1 === ZV && tV) fV.init(SV), cV = fV.sweepComplete(ZV, PV, 0, SV, bV, kV, 0, SV, bV, kV);
            else {
              var LV = pV.mallocDouble(2 * ZV * jV),
                TV = pV.mallocInt32(jV);
              (jV = gV(XV, ZV, LV, TV)) > 0 && (fV.init(SV + jV), cV = 1 === ZV ? fV.sweepBipartite(ZV, PV, 0, SV, bV, kV, 0, jV, LV, TV) : IV(ZV, PV, tV, SV, bV, kV, jV, LV, TV), pV.free(LV), pV.free(TV))
            }
            pV.free(bV), pV.free(kV)
          }
          return cV
        }
      }
    }

    function ZV(VV, XV) {
      tV.push([VV, XV])
    }
  },
  41215: (VV, XV) => {
    var PV = "d",
      tV = "ax",
      pV = "fp",
      fV = "es",
      IV = "rs",
      SV = "re",
      gV = "rb",
      jV = "bs",
      ZV = "be",
      cV = "bb",
      bV = [PV, tV, "vv", IV, SV, gV, "ri", jV, ZV, cV, "bi"];

    function kV(VV) {
      var XV = "bruteForce" + (VV ? "Full" : "Partial"),
        tV = [],
        IV = bV.slice();
      VV || IV.splice(3, 0, pV);
      var SV = ["function " + XV + "(" + IV.join() + "){"];

      function gV(XV, pV) {
        var IV = function(VV, XV, tV) {
          var pV = "bruteForce" + (VV ? "Red" : "Blue") + (XV ? "Flip" : "") + (tV ? "Full" : ""),
            IV = ["function ", pV, "(", bV.join(), "){", "var ", fV, "=2*", PV, ";"],
            SV = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            gV = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (tV ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return VV ? IV.push(SV, "Q", ":", gV) : IV.push(gV, "Q", ":", SV), tV ? IV.push("if(y1<x0||x1<y0)continue;") : XV ? IV.push("if(y0<=x0||x1<y0)continue;") : IV.push("if(y0<x0||x1<y0)continue;"), IV.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), XV ? IV.push("yi,xi") : IV.push("xi,yi"), IV.push(");if(rv!==void 0)return rv;}}}"), {
            name: pV,
            code: IV.join("")
          }
        }(XV, pV, VV);
        tV.push(IV.code), SV.push("return " + IV.name + "(" + bV.join() + ");")
      }
      SV.push("if(re-rs>be-bs){"), VV ? (gV(!0, !1), SV.push("}else{"), gV(!1, !1)) : (SV.push("if(fp){"), gV(!0, !0), SV.push("}else{"), gV(!0, !1), SV.push("}}else{if(fp){"), gV(!1, !0), SV.push("}else{"), gV(!1, !1), SV.push("}")), SV.push("}}return " + XV);
      var jV = tV.join("") + SV.join("");
      return new Function(jV)()
    }
    XV.partial = kV(!1), XV.full = kV(!0)
  },
  41208: (VV, XV, PV) => {
    VV.exports = function(VV, XV, PV, fV, ZV, KV, rV, WV, dV) {
      ! function(VV, XV) {
        var PV = 8 * pV.log2(XV + 1) * (VV + 1) | 0,
          fV = pV.nextPow2(YV * PV);
        CV.length < fV && (tV.free(CV), CV = tV.mallocInt32(fV));
        var IV = pV.nextPow2(UV * PV);
        lV.length < IV && (tV.free(lV), lV = tV.mallocDouble(IV))
      }(VV, fV + rV);
      var aV, iV = 0,
        zV = 2 * VV;
      EV(iV++, 0, 0, fV, 0, rV, PV ? 16 : 0, -1 / 0, 1 / 0), PV || EV(iV++, 0, 0, rV, 0, fV, 1, -1 / 0, 1 / 0);
      for (; iV > 0;) {
        var uV = (iV -= 1) * YV,
          vV = CV[uV],
          DV = CV[uV + 1],
          BV = CV[uV + 2],
          QV = CV[uV + 3],
          oV = CV[uV + 4],
          hV = CV[uV + 5],
          qV = iV * UV,
          GV = lV[qV],
          JV = lV[qV + 1],
          NV = 1 & hV,
          RV = !!(16 & hV),
          MV = ZV,
          AV = KV,
          yV = WV,
          xV = dV;
        if (NV && (MV = WV, AV = dV, yV = ZV, xV = KV), !(2 & hV && DV >= (BV = wV(VV, vV, DV, BV, MV, AV, JV))) && !(4 & hV && (DV = nV(VV, vV, DV, BV, MV, AV, GV)) >= BV)) {
          var HV = BV - DV,
            mV = oV - QV;
          if (RV) {
            if (VV * HV * (HV + mV) < kV) {
              if (void 0 !== (aV = gV.scanComplete(VV, vV, XV, DV, BV, MV, AV, QV, oV, yV, xV))) return aV;
              continue
            }
          } else {
            if (VV * Math.min(HV, mV) < cV) {
              if (void 0 !== (aV = IV(VV, vV, XV, NV, DV, BV, MV, AV, QV, oV, yV, xV))) return aV;
              continue
            }
            if (VV * HV * mV < bV) {
              if (void 0 !== (aV = gV.scanBipartite(VV, vV, XV, NV, DV, BV, MV, AV, QV, oV, yV, xV))) return aV;
              continue
            }
          }
          var VX = LV(VV, vV, DV, BV, MV, AV, GV, JV);
          if (DV < VX)
            if (VV * (VX - DV) < cV) {
              if (void 0 !== (aV = SV(VV, vV + 1, XV, DV, VX, MV, AV, QV, oV, yV, xV))) return aV
            } else if (vV === VV - 2) {
            if (void 0 !== (aV = NV ? gV.sweepBipartite(VV, XV, QV, oV, yV, xV, DV, VX, MV, AV) : gV.sweepBipartite(VV, XV, DV, VX, MV, AV, QV, oV, yV, xV))) return aV
          } else EV(iV++, vV + 1, DV, VX, QV, oV, NV, -1 / 0, 1 / 0), EV(iV++, vV + 1, QV, oV, DV, VX, 1 ^ NV, -1 / 0, 1 / 0);
          if (VX < BV) {
            var XX = jV(VV, vV, QV, oV, yV, xV),
              PX = yV[zV * XX + vV],
              tX = TV(VV, vV, XX, oV, yV, xV, PX);
            if (tX < oV && EV(iV++, vV, VX, BV, tX, oV, (4 | NV) + (RV ? 16 : 0), PX, JV), QV < XX && EV(iV++, vV, VX, BV, QV, XX, (2 | NV) + (RV ? 16 : 0), GV, PX), XX + 1 === tX) {
              if (void 0 !== (aV = RV ? FV(VV, vV, XV, VX, BV, MV, AV, XX, yV, xV[XX]) : OV(VV, vV, XV, NV, VX, BV, MV, AV, XX, yV, xV[XX]))) return aV
            } else if (XX < tX) {
              var pX;
              if (RV) {
                if (VX < (pX = eV(VV, vV, VX, BV, MV, AV, PX))) {
                  var fX = TV(VV, vV, VX, pX, MV, AV, PX);
                  if (vV === VV - 2) {
                    if (VX < fX && void 0 !== (aV = gV.sweepComplete(VV, XV, VX, fX, MV, AV, XX, tX, yV, xV))) return aV;
                    if (fX < pX && void 0 !== (aV = gV.sweepBipartite(VV, XV, fX, pX, MV, AV, XX, tX, yV, xV))) return aV
                  } else VX < fX && EV(iV++, vV + 1, VX, fX, XX, tX, 16, -1 / 0, 1 / 0), fX < pX && (EV(iV++, vV + 1, fX, pX, XX, tX, 0, -1 / 0, 1 / 0), EV(iV++, vV + 1, XX, tX, fX, pX, 1, -1 / 0, 1 / 0))
                }
              } else VX < (pX = NV ? sV(VV, vV, VX, BV, MV, AV, PX) : eV(VV, vV, VX, BV, MV, AV, PX)) && (vV === VV - 2 ? aV = NV ? gV.sweepBipartite(VV, XV, XX, tX, yV, xV, VX, pX, MV, AV) : gV.sweepBipartite(VV, XV, VX, pX, MV, AV, XX, tX, yV, xV) : (EV(iV++, vV + 1, VX, pX, XX, tX, NV, -1 / 0, 1 / 0), EV(iV++, vV + 1, XX, tX, VX, pX, 1 ^ NV, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var tV = PV(41176),
      pV = PV(41183),
      fV = PV(41215),
      IV = fV.partial,
      SV = fV.full,
      gV = PV(41198),
      jV = PV(41224),
      ZV = PV(41233),
      cV = 128,
      bV = 1 << 22,
      kV = 1 << 22,
      LV = ZV("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      TV = ZV("lo===p0", ["p0"]),
      wV = ZV("lo<p0", ["p0"]),
      nV = ZV("hi<=p0", ["p0"]),
      eV = ZV("lo<=p0&&p0<=hi", ["p0"]),
      sV = ZV("lo<p0&&p0<=hi", ["p0"]),
      YV = 6,
      UV = 2,
      CV = tV.mallocInt32(1024),
      lV = tV.mallocDouble(1024);

    function EV(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
      var jV = YV * VV;
      CV[jV] = XV, CV[jV + 1] = PV, CV[jV + 2] = tV, CV[jV + 3] = pV, CV[jV + 4] = fV, CV[jV + 5] = IV;
      var ZV = UV * VV;
      lV[ZV] = SV, lV[ZV + 1] = gV
    }

    function OV(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV) {
      var cV = 2 * VV,
        bV = gV * cV,
        kV = jV[bV + XV];
      VV: for (var LV = pV, TV = pV * cV; LV < fV; ++LV, TV += cV) {
        var wV = IV[TV + XV],
          nV = IV[TV + XV + VV];
        if (!(kV < wV || nV < kV) && (!tV || kV !== wV)) {
          for (var eV, sV = SV[LV], YV = XV + 1; YV < VV; ++YV) {
            wV = IV[TV + YV], nV = IV[TV + YV + VV];
            var UV = jV[bV + YV],
              CV = jV[bV + YV + VV];
            if (nV < UV || CV < wV) continue VV
          }
          if (void 0 !== (eV = tV ? PV(ZV, sV) : PV(sV, ZV))) return eV
        }
      }
    }

    function FV(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
      var ZV = 2 * VV,
        cV = SV * ZV,
        bV = gV[cV + XV];
      VV: for (var kV = tV, LV = tV * ZV; kV < pV; ++kV, LV += ZV) {
        var TV = IV[kV];
        if (TV !== jV) {
          var wV = fV[LV + XV],
            nV = fV[LV + XV + VV];
          if (!(bV < wV || nV < bV)) {
            for (var eV = XV + 1; eV < VV; ++eV) {
              wV = fV[LV + eV], nV = fV[LV + eV + VV];
              var sV = gV[cV + eV],
                YV = gV[cV + eV + VV];
              if (nV < sV || YV < wV) continue VV
            }
            var UV = PV(TV, jV);
            if (void 0 !== UV) return UV
          }
        }
      }
    }
  },
  41224: (VV, XV, PV) => {
    VV.exports = function(VV, XV, PV, IV, SV, gV) {
      if (IV <= PV + 1) return PV;
      var jV = PV,
        ZV = IV,
        cV = IV + PV >>> 1,
        bV = 2 * VV,
        kV = cV,
        LV = SV[bV * cV + XV];
      for (; jV < ZV;) {
        if (ZV - jV < pV) {
          fV(VV, XV, jV, ZV, SV, gV), LV = SV[bV * cV + XV];
          break
        }
        var TV = ZV - jV,
          wV = Math.random() * TV + jV | 0,
          nV = SV[bV * wV + XV],
          eV = Math.random() * TV + jV | 0,
          sV = SV[bV * eV + XV],
          YV = Math.random() * TV + jV | 0,
          UV = SV[bV * YV + XV];
        nV <= sV ? UV >= sV ? (kV = eV, LV = sV) : nV >= UV ? (kV = wV, LV = nV) : (kV = YV, LV = UV) : sV >= UV ? (kV = eV, LV = sV) : UV >= nV ? (kV = wV, LV = nV) : (kV = YV, LV = UV);
        for (var CV = bV * (ZV - 1), lV = bV * kV, EV = 0; EV < bV; ++EV, ++CV, ++lV) {
          var OV = SV[CV];
          SV[CV] = SV[lV], SV[lV] = OV
        }
        var FV = gV[ZV - 1];
        gV[ZV - 1] = gV[kV], gV[kV] = FV;
        for (CV = bV * (ZV - 1), lV = bV * (kV = tV(VV, XV, jV, ZV - 1, SV, gV, LV)), EV = 0; EV < bV; ++EV, ++CV, ++lV) {
          OV = SV[CV];
          SV[CV] = SV[lV], SV[lV] = OV
        }
        FV = gV[ZV - 1];
        if (gV[ZV - 1] = gV[kV], gV[kV] = FV, cV < kV) {
          for (ZV = kV - 1; jV < ZV && SV[bV * (ZV - 1) + XV] === LV;) ZV -= 1;
          ZV += 1
        } else {
          if (!(kV < cV)) break;
          for (jV = kV + 1; jV < ZV && SV[bV * jV + XV] === LV;) jV += 1
        }
      }
      return tV(VV, XV, PV, cV, SV, gV, SV[bV * cV + XV])
    };
    var tV = PV(41233)("lo<p0", ["p0"]),
      pV = 8;

    function fV(VV, XV, PV, tV, pV, fV) {
      for (var IV = 2 * VV, SV = IV * (PV + 1) + XV, gV = PV + 1; gV < tV; ++gV, SV += IV)
        for (var jV = pV[SV], ZV = gV, cV = IV * (gV - 1); ZV > PV && pV[cV + XV] > jV; --ZV, cV -= IV) {
          for (var bV = cV, kV = cV + IV, LV = 0; LV < IV; ++LV, ++bV, ++kV) {
            var TV = pV[bV];
            pV[bV] = pV[kV], pV[kV] = TV
          }
          var wV = fV[ZV];
          fV[ZV] = fV[ZV - 1], fV[ZV - 1] = wV
        }
    }
  },
  41233: VV => {
    VV.exports = function(VV, PV) {
      var tV = "abcdef".split("").concat(PV),
        pV = [];
      VV.indexOf("lo") >= 0 && pV.push("lo=e[k+n]");
      VV.indexOf("hi") >= 0 && pV.push("hi=e[k+o]");
      return tV.push(XV.replace("_", pV.join()).replace("$", VV)), Function.apply(void 0, tV)
    };
    var XV = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  41206: VV => {
    VV.exports = function(VV, tV) {
      tV <= 4 * XV ? PV(0, tV - 1, VV) : jV(0, tV - 1, VV)
    };
    var XV = 32;

    function PV(VV, XV, PV) {
      for (var tV = 2 * (VV + 1), pV = VV + 1; pV <= XV; ++pV) {
        for (var fV = PV[tV++], IV = PV[tV++], SV = pV, gV = tV - 2; SV-- > VV;) {
          var jV = PV[gV - 2],
            ZV = PV[gV - 1];
          if (jV < fV) break;
          if (jV === fV && ZV < IV) break;
          PV[gV] = jV, PV[gV + 1] = ZV, gV -= 2
        }
        PV[gV] = fV, PV[gV + 1] = IV
      }
    }

    function tV(VV, XV, PV) {
      XV *= 2;
      var tV = PV[VV *= 2],
        pV = PV[VV + 1];
      PV[VV] = PV[XV], PV[VV + 1] = PV[XV + 1], PV[XV] = tV, PV[XV + 1] = pV
    }

    function pV(VV, XV, PV) {
      XV *= 2, PV[VV *= 2] = PV[XV], PV[VV + 1] = PV[XV + 1]
    }

    function fV(VV, XV, PV, tV) {
      XV *= 2, PV *= 2;
      var pV = tV[VV *= 2],
        fV = tV[VV + 1];
      tV[VV] = tV[XV], tV[VV + 1] = tV[XV + 1], tV[XV] = tV[PV], tV[XV + 1] = tV[PV + 1], tV[PV] = pV, tV[PV + 1] = fV
    }

    function IV(VV, XV, PV, tV, pV) {
      XV *= 2, pV[VV *= 2] = pV[XV], pV[XV] = PV, pV[VV + 1] = pV[XV + 1], pV[XV + 1] = tV
    }

    function SV(VV, XV, PV) {
      XV *= 2;
      var tV = PV[VV *= 2],
        pV = PV[XV];
      return !(tV < pV) && (tV !== pV || PV[VV + 1] > PV[XV + 1])
    }

    function gV(VV, XV, PV, tV) {
      var pV = tV[VV *= 2];
      return pV < XV || pV === XV && tV[VV + 1] < PV
    }

    function jV(VV, ZV, cV) {
      var bV = (ZV - VV + 1) / 6 | 0,
        kV = VV + bV,
        LV = ZV - bV,
        TV = VV + ZV >> 1,
        wV = TV - bV,
        nV = TV + bV,
        eV = kV,
        sV = wV,
        YV = TV,
        UV = nV,
        CV = LV,
        lV = VV + 1,
        EV = ZV - 1,
        OV = 0;
      SV(eV, sV, cV) && (OV = eV, eV = sV, sV = OV), SV(UV, CV, cV) && (OV = UV, UV = CV, CV = OV), SV(eV, YV, cV) && (OV = eV, eV = YV, YV = OV), SV(sV, YV, cV) && (OV = sV, sV = YV, YV = OV), SV(eV, UV, cV) && (OV = eV, eV = UV, UV = OV), SV(YV, UV, cV) && (OV = YV, YV = UV, UV = OV), SV(sV, CV, cV) && (OV = sV, sV = CV, CV = OV), SV(sV, YV, cV) && (OV = sV, sV = YV, YV = OV), SV(UV, CV, cV) && (OV = UV, UV = CV, CV = OV);
      for (var FV = cV[2 * sV], KV = cV[2 * sV + 1], rV = cV[2 * UV], WV = cV[2 * UV + 1], dV = 2 * eV, aV = 2 * YV, iV = 2 * CV, zV = 2 * kV, uV = 2 * TV, vV = 2 * LV, DV = 0; DV < 2; ++DV) {
        var BV = cV[dV + DV],
          QV = cV[aV + DV],
          oV = cV[iV + DV];
        cV[zV + DV] = BV, cV[uV + DV] = QV, cV[vV + DV] = oV
      }
      pV(wV, VV, cV), pV(nV, ZV, cV);
      for (var hV = lV; hV <= EV; ++hV)
        if (gV(hV, FV, KV, cV)) hV !== lV && tV(hV, lV, cV), ++lV;
        else if (!gV(hV, rV, WV, cV))
        for (;;) {
          if (gV(EV, rV, WV, cV)) {
            gV(EV, FV, KV, cV) ? (fV(hV, lV, EV, cV), ++lV, --EV) : (tV(hV, EV, cV), --EV);
            break
          }
          if (--EV < hV) break
        }
      IV(VV, lV - 1, FV, KV, cV), IV(ZV, EV + 1, rV, WV, cV), lV - 2 - VV <= XV ? PV(VV, lV - 2, cV) : jV(VV, lV - 2, cV), ZV - (EV + 2) <= XV ? PV(EV + 2, ZV, cV) : jV(EV + 2, ZV, cV), EV - lV <= XV ? PV(lV, EV, cV) : jV(lV, EV, cV)
    }
  },
  41198: (VV, XV, PV) => {
    VV.exports = {
      init: function(VV) {
        var XV = pV.nextPow2(VV);
        gV.length < XV && (tV.free(gV), gV = tV.mallocInt32(XV));
        jV.length < XV && (tV.free(jV), jV = tV.mallocInt32(XV));
        ZV.length < XV && (tV.free(ZV), ZV = tV.mallocInt32(XV));
        cV.length < XV && (tV.free(cV), cV = tV.mallocInt32(XV));
        bV.length < XV && (tV.free(bV), bV = tV.mallocInt32(XV));
        kV.length < XV && (tV.free(kV), kV = tV.mallocInt32(XV));
        var PV = 8 * XV;
        LV.length < PV && (tV.free(LV), LV = tV.mallocDouble(PV))
      },
      sweepBipartite: function(VV, XV, PV, tV, pV, SV, bV, kV, nV, eV) {
        for (var sV = 0, YV = 2 * VV, UV = VV - 1, CV = YV - 1, lV = PV; lV < tV; ++lV) {
          var EV = SV[lV],
            OV = YV * lV;
          LV[sV++] = pV[OV + UV], LV[sV++] = -(EV + 1), LV[sV++] = pV[OV + CV], LV[sV++] = EV
        }
        for (lV = bV; lV < kV; ++lV) {
          EV = eV[lV] + IV;
          var FV = YV * lV;
          LV[sV++] = nV[FV + UV], LV[sV++] = -EV, LV[sV++] = nV[FV + CV], LV[sV++] = EV
        }
        var KV = sV >>> 1;
        fV(LV, KV);
        var rV = 0,
          WV = 0;
        for (lV = 0; lV < KV; ++lV) {
          var dV = 0 | LV[2 * lV + 1];
          if (dV >= IV) TV(ZV, cV, WV--, dV = dV - IV | 0);
          else if (dV >= 0) TV(gV, jV, rV--, dV);
          else if (dV <= -IV) {
            dV = -dV - IV | 0;
            for (var aV = 0; aV < rV; ++aV) {
              if (void 0 !== (iV = XV(gV[aV], dV))) return iV
            }
            wV(ZV, cV, WV++, dV)
          } else {
            dV = -dV - 1 | 0;
            for (aV = 0; aV < WV; ++aV) {
              var iV;
              if (void 0 !== (iV = XV(dV, ZV[aV]))) return iV
            }
            wV(gV, jV, rV++, dV)
          }
        }
      },
      sweepComplete: function(VV, XV, PV, tV, pV, IV, SV, nV, eV, sV) {
        for (var YV = 0, UV = 2 * VV, CV = VV - 1, lV = UV - 1, EV = PV; EV < tV; ++EV) {
          var OV = IV[EV] + 1 << 1,
            FV = UV * EV;
          LV[YV++] = pV[FV + CV], LV[YV++] = -OV, LV[YV++] = pV[FV + lV], LV[YV++] = OV
        }
        for (EV = SV; EV < nV; ++EV) {
          OV = sV[EV] + 1 << 1;
          var KV = UV * EV;
          LV[YV++] = eV[KV + CV], LV[YV++] = 1 | -OV, LV[YV++] = eV[KV + lV], LV[YV++] = 1 | OV
        }
        var rV = YV >>> 1;
        fV(LV, rV);
        var WV = 0,
          dV = 0,
          aV = 0;
        for (EV = 0; EV < rV; ++EV) {
          var iV = 0 | LV[2 * EV + 1],
            zV = 1 & iV;
          if (EV < rV - 1 && iV >> 1 === LV[2 * EV + 3] >> 1 && (zV = 2, EV += 1), iV < 0) {
            for (var uV = -(iV >> 1) - 1, vV = 0; vV < aV; ++vV) {
              if (void 0 !== (DV = XV(bV[vV], uV))) return DV
            }
            if (0 !== zV)
              for (vV = 0; vV < WV; ++vV) {
                if (void 0 !== (DV = XV(gV[vV], uV))) return DV
              }
            if (1 !== zV)
              for (vV = 0; vV < dV; ++vV) {
                var DV;
                if (void 0 !== (DV = XV(ZV[vV], uV))) return DV
              }
            0 === zV ? wV(gV, jV, WV++, uV) : 1 === zV ? wV(ZV, cV, dV++, uV) : 2 === zV && wV(bV, kV, aV++, uV)
          } else {
            uV = (iV >> 1) - 1;
            0 === zV ? TV(gV, jV, WV--, uV) : 1 === zV ? TV(ZV, cV, dV--, uV) : 2 === zV && TV(bV, kV, aV--, uV)
          }
        }
      },
      scanBipartite: function(VV, XV, PV, tV, pV, SV, ZV, cV, bV, kV, nV, eV) {
        var sV = 0,
          YV = 2 * VV,
          UV = XV,
          CV = XV + VV,
          lV = 1,
          EV = 1;
        tV ? EV = IV : lV = IV;
        for (var OV = pV; OV < SV; ++OV) {
          var FV = OV + lV,
            KV = YV * OV;
          LV[sV++] = ZV[KV + UV], LV[sV++] = -FV, LV[sV++] = ZV[KV + CV], LV[sV++] = FV
        }
        for (OV = bV; OV < kV; ++OV) {
          FV = OV + EV;
          var rV = YV * OV;
          LV[sV++] = nV[rV + UV], LV[sV++] = -FV
        }
        var WV = sV >>> 1;
        fV(LV, WV);
        var dV = 0;
        for (OV = 0; OV < WV; ++OV) {
          var aV = 0 | LV[2 * OV + 1];
          if (aV < 0) {
            var iV = !1;
            if ((FV = -aV) >= IV ? (iV = !tV, FV -= IV) : (iV = !!tV, FV -= 1), iV) wV(gV, jV, dV++, FV);
            else {
              var zV = eV[FV],
                uV = YV * FV,
                vV = nV[uV + XV + 1],
                DV = nV[uV + XV + 1 + VV];
              VV: for (var BV = 0; BV < dV; ++BV) {
                var QV = gV[BV],
                  oV = YV * QV;
                if (!(DV < ZV[oV + XV + 1] || ZV[oV + XV + 1 + VV] < vV)) {
                  for (var hV = XV + 2; hV < VV; ++hV)
                    if (nV[uV + hV + VV] < ZV[oV + hV] || ZV[oV + hV + VV] < nV[uV + hV]) continue VV;
                  var qV, GV = cV[QV];
                  if (void 0 !== (qV = tV ? PV(zV, GV) : PV(GV, zV))) return qV
                }
              }
            }
          } else TV(gV, jV, dV--, aV - lV)
        }
      },
      scanComplete: function(VV, XV, PV, tV, pV, SV, jV, ZV, cV, bV, kV) {
        for (var TV = 0, wV = 2 * VV, nV = XV, eV = XV + VV, sV = tV; sV < pV; ++sV) {
          var YV = sV + IV,
            UV = wV * sV;
          LV[TV++] = SV[UV + nV], LV[TV++] = -YV, LV[TV++] = SV[UV + eV], LV[TV++] = YV
        }
        for (sV = ZV; sV < cV; ++sV) {
          YV = sV + 1;
          var CV = wV * sV;
          LV[TV++] = bV[CV + nV], LV[TV++] = -YV
        }
        var lV = TV >>> 1;
        fV(LV, lV);
        var EV = 0;
        for (sV = 0; sV < lV; ++sV) {
          var OV = 0 | LV[2 * sV + 1];
          if (OV < 0) {
            if ((YV = -OV) >= IV) gV[EV++] = YV - IV;
            else {
              var FV = kV[YV -= 1],
                KV = wV * YV,
                rV = bV[KV + XV + 1],
                WV = bV[KV + XV + 1 + VV];
              VV: for (var dV = 0; dV < EV; ++dV) {
                var aV = gV[dV],
                  iV = jV[aV];
                if (iV === FV) break;
                var zV = wV * aV;
                if (!(WV < SV[zV + XV + 1] || SV[zV + XV + 1 + VV] < rV)) {
                  for (var uV = XV + 2; uV < VV; ++uV)
                    if (bV[KV + uV + VV] < SV[zV + uV] || SV[zV + uV + VV] < bV[KV + uV]) continue VV;
                  var vV = PV(iV, FV);
                  if (void 0 !== vV) return vV
                }
              }
            }
          } else {
            for (YV = OV - IV, dV = EV - 1; dV >= 0; --dV)
              if (gV[dV] === YV) {
                for (uV = dV + 1; uV < EV; ++uV) gV[uV - 1] = gV[uV];
                break
              }-- EV
          }
        }
      }
    };
    var tV = PV(41176),
      pV = PV(41183),
      fV = PV(41206),
      IV = 1 << 28,
      SV = 1024,
      gV = tV.mallocInt32(SV),
      jV = tV.mallocInt32(SV),
      ZV = tV.mallocInt32(SV),
      cV = tV.mallocInt32(SV),
      bV = tV.mallocInt32(SV),
      kV = tV.mallocInt32(SV),
      LV = tV.mallocDouble(8192);

    function TV(VV, XV, PV, tV) {
      var pV = XV[tV],
        fV = VV[PV - 1];
      VV[pV] = fV, XV[fV] = pV
    }

    function wV(VV, XV, PV, tV) {
      VV[PV] = tV, XV[tV] = PV
    }
  },
  41190: VV => {
    function XV(VV, PV, tV) {
      var pV = 0 | VV[tV];
      if (pV <= 0) return [];
      var fV, IV = new Array(pV);
      if (tV === VV.length - 1)
        for (fV = 0; fV < pV; ++fV) IV[fV] = PV;
      else
        for (fV = 0; fV < pV; ++fV) IV[fV] = XV(VV, PV, tV + 1);
      return IV
    }
    VV.exports = function(VV, PV) {
      switch ("undefined" === typeof PV && (PV = 0), typeof VV) {
        case "number":
          if (VV > 0) return function(VV, XV) {
            var PV, tV;
            for (PV = new Array(VV), tV = 0; tV < VV; ++tV) PV[tV] = XV;
            return PV
          }(0 | VV, PV);
          break;
        case "object":
          if ("number" === typeof VV.length) return XV(VV, PV, 0)
      }
      return []
    }
  },
  41135: (VV, XV, PV) => {
    VV.exports = function() {
      var VV = this;
      this.components = {}, this.comps = this.components;
      var XV = this.components,
        PV = 1,
        pV = {},
        fV = [],
        IV = [],
        SV = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function gV(VV, PV) {
        var tV = XV[PV],
          fV = pV[PV],
          IV = fV.hash[VV];
        IV && (fV.remove(VV), tV.rG && (tV.multi ? (IV.forEach((XV => {
          XV && tV.rG(VV, XV)
        })), IV.length = 0) : tV.rG(VV, IV)), SV.removals.push(fV), jV())
      }

      function jV() {
        SV.timeout || (SV.timeout = !0, setTimeout(ZV, 1))
      }

      function ZV() {
        SV.timeout = !1, cV()
      }

      function cV() {
        SV.multiComps.length && function(VV) {
          for (var XV = 0; XV < VV.length; XV++) {
            var {
              entID: PV,
              data: tV
            } = VV[XV], pV = tV.hash[PV];
            if (pV) {
              for (var fV = 0; fV < pV.length; fV++) pV[fV] || (pV.splice(fV, 1), fV--);
              0 === pV.length && (tV.remove(PV), SV.removals.push(tV))
            }
          }
          VV.length = 0
        }(SV.multiComps), SV.removals.length && function(VV) {
          for (var XV = 0; XV < VV.length; XV++) {
            VV[XV].flush()
          }
          VV.length = 0
        }(SV.removals)
      }
      this.ET = pV, this._systems = fV, this._renderSystems = IV, this.y5 = function(XV) {
        var tV = PV++;
        return Array.isArray(XV) && XV.forEach((XV => VV.mN(tV, XV))), tV
      }, this.deleteEntity = function(XV) {
        return Object.keys(pV).forEach((VV => {
          pV[VV].hash[XV] && gV(XV, VV)
        })), VV
      }, this.AtV = function(VV) {
        if (!VV) throw new Error("Missing component definition");
        var PV = VV.name;
        if (!PV) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof PV) throw new Error("Component name must be a string.");
        if ("" === PV) throw new Error("Component name must be a non-empty string.");
        if (pV[PV]) throw new Error(`Component ${PV} already exists.`);
        var SV = {};
        return SV.name = PV, SV.multi = !!VV.multi, SV.order = isNaN(VV.order) ? 99 : VV.order, SV.stateConstructor = VV.stateConstructor || null, SV.state = VV.state || {}, SV.uE = VV.uE || null, SV.rG = VV.rG || null, SV.system = VV.system || null, SV.qE = VV.qE || null, XV[PV] = SV, pV[PV] = new tV, pV[PV]._pendingMultiCleanup = !1, pV[PV]._multiCleanupIDs = SV.multi ? [] : null, SV.system && (fV.push(PV), fV.sort(((VV, PV) => XV[VV].order - XV[PV].order))), SV.qE && (IV.push(PV), IV.sort(((VV, PV) => XV[VV].order - XV[PV].order))), PV
      }, this.overwriteComponent = function(VV, PV) {
        var tV = XV[VV];
        if (!tV) throw new Error(`Unknown component: ${VV}`);
        if (!PV) throw new Error("Missing component definition");
        if (tV.name !== PV.name) throw new Error("Overwriting component must use the same name property.");
        var SV = {};
        SV.name = VV, SV.multi = !!PV.multi, SV.order = isNaN(PV.order) ? 99 : PV.order, SV.state = PV.state || {}, SV.uE = PV.uE || null, SV.rG = PV.rG || null, SV.system = PV.system || null, SV.qE = PV.qE || null, XV[VV] = SV, pV[VV]._pendingMultiCleanup = !1, pV[VV]._multiCleanupIDs = SV.multi ? [] : null;
        var gV = fV.indexOf(VV);
        SV.system && gV < 0 && fV.push(VV), !SV.system && gV >= 0 && fV.splice(gV, 1), fV.sort(((VV, PV) => XV[VV].order - XV[PV].order));
        var jV = IV.indexOf(VV);
        SV.qE && jV < 0 && IV.push(VV), !SV.qE && jV >= 0 && IV.splice(jV, 1), IV.sort(((VV, PV) => XV[VV].order - XV[PV].order));
        var ZV = SV.state;
        return this.hN(VV).forEach((VV => {
          for (var XV in ZV) XV in VV || (VV[XV] = ZV[XV]);
          SV.uE && SV.uE(VV.yN, VV)
        })), VV
      }, this.deleteComponent = function(PV) {
        var tV = pV[PV];
        if (!tV) throw new Error(`Unknown component: ${PV}`);
        tV.flush(), tV.list.forEach((VV => {
          VV && gV(VV.yN || VV[0].yN, PV)
        }));
        var SV = fV.indexOf(PV),
          jV = IV.indexOf(PV);
        return SV > -1 && fV.splice(SV, 1), jV > -1 && IV.splice(jV, 1), pV[PV].dispose(), delete pV[PV], delete XV[PV], VV
      }, this.mN = function(VV, PV, tV) {
        var fV, IV = XV[PV],
          SV = pV[PV];
        if (!SV) throw new Error(`Unknown component: ${PV}.`);
        if (SV.hash[VV] && !IV.multi) throw new Error(`Entity ${VV} already has component: ${PV}.`);
        if (IV.stateConstructor) {
          if (!(fV = new IV.stateConstructor).hasOwnProperty("yN")) throw new Error(`Component ${IV.name} stateConstructor type does not have property __id`);
          Object.assign(fV, IV.state, tV)
        } else fV = {
          yN: VV,
          ...IV.state,
          ...tV
        };
        if (fV.yN = VV, IV.multi) {
          var gV = SV.hash[VV];
          gV || (gV = [], SV.add(VV, gV)), gV.push(fV)
        } else SV.add(VV, fV);
        return IV.uE && IV.uE(VV, fV), this
      }, this.MPV = function(VV, XV) {
        var PV = pV[XV];
        if (!PV) throw new Error(`Unknown component: ${XV}.`);
        return !!PV.hash[VV]
      }, this.pR = function(XV, PV) {
        if (!pV[PV]) throw new Error(`Unknown component: ${PV}.`);
        return gV(XV, PV), VV
      }, this.getState = function(VV, XV) {
        var PV = pV[XV];
        if (!PV) throw new Error(`Unknown component: ${XV}.`);
        return PV.hash[VV]
      }, this.hN = function(VV) {
        var XV = pV[VV];
        if (!XV) throw new Error(`Unknown component: ${VV}.`);
        return cV(), XV.list
      }, this.KtV = function(VV) {
        if (!pV[VV]) throw new Error(`Unknown component: ${VV}.`);
        var XV = pV[VV].hash;
        return VV => XV[VV]
      }, this.ztV = function(VV) {
        if (!pV[VV]) throw new Error(`Unknown component: ${VV}.`);
        var XV = pV[VV].hash;
        return VV => !!XV[VV]
      }, this.rc = function(PV) {
        cV();
        for (var tV = 0; tV < fV.length; tV++) {
          var IV = fV[tV],
            SV = XV[IV],
            gV = pV[IV];
          SV.system(PV, gV.list), cV()
        }
        return VV
      }, this.render = function(PV) {
        cV();
        for (var tV = 0; tV < IV.length; tV++) {
          var fV = IV[tV],
            SV = XV[fV],
            gV = pV[fV];
          SV.qE(PV, gV.list), cV()
        }
        return VV
      }, this.removeMultiComponent = function(PV, tV, fV) {
        var IV = XV[tV],
          gV = pV[tV];
        if (!gV) throw new Error(`Unknown component: ${tV}.`);
        if (!IV.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(VV, XV, PV, tV) {
          var pV = PV.hash[VV];
          if (pV) {
            var fV = pV[tV];
            fV && (pV[tV] = null, XV.rG && XV.rG(VV, fV), SV.multiComps.push({
              entID: VV,
              data: PV
            }), jV())
          }
        }(PV, IV, gV, fV), VV
      }
    };
    var tV = PV(41144)
  },
  41144: VV => {
    function XV(VV, XV) {
      var PV = VV._map[XV];
      if (delete VV.hash[XV], delete VV._map[XV], PV === VV.list.length - 1) VV.list.pop(), VV._idList.pop();
      else {
        var tV = VV.list.pop();
        VV.list[PV] = tV;
        var pV = VV._idList.pop();
        VV._idList[PV] = pV, VV._map[pV] = PV
      }
    }
    VV.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(VV, XV) {
        if ("number" === typeof this._map[VV]) {
          var PV = this._map[VV];
          this.hash[VV] = XV, this.list[PV] = XV, this._idList[PV] = VV
        } else this._map[VV] = this.list.length, this.hash[VV] = XV, this.list.push(XV), this._idList.push(VV)
      }
      remove(VV) {
        var XV = this._map[VV];
        this.hash[VV] = null, this.list[XV] = null, this._pendingRemovals.push(VV)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var VV = 0; VV < this._pendingRemovals.length; VV++) {
          var PV = this._pendingRemovals[VV];
          null === this.hash[PV] && XV(this, PV)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  40309: VV => {
    VV.exports = function(VV, XV, PV, tV, pV, fV) {
      var IV = +XV[0],
        SV = +XV[1],
        gV = +XV[2],
        jV = +PV[0],
        ZV = +PV[1],
        cV = +PV[2],
        bV = Math.sqrt(jV * jV + ZV * ZV + cV * cV);
      if (0 === bV) throw new Error("Can't raycast along a zero vector");
      return function(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
        for (var ZV = 0, cV = Math.floor, bV = 0 | cV(XV), kV = 0 | cV(PV), LV = 0 | cV(tV), TV = pV > 0 ? 1 : -1, wV = fV > 0 ? 1 : -1, nV = IV > 0 ? 1 : -1, eV = Math.abs(1 / pV), sV = Math.abs(1 / fV), YV = Math.abs(1 / IV), UV = eV < 1 / 0 ? eV * (TV > 0 ? bV + 1 - XV : XV - bV) : 1 / 0, CV = sV < 1 / 0 ? sV * (wV > 0 ? kV + 1 - PV : PV - kV) : 1 / 0, lV = YV < 1 / 0 ? YV * (nV > 0 ? LV + 1 - tV : tV - LV) : 1 / 0, EV = -1; ZV <= SV;) {
          var OV = VV(bV, kV, LV);
          if (OV) return gV && (gV[0] = XV + ZV * pV, gV[1] = PV + ZV * fV, gV[2] = tV + ZV * IV), jV && (jV[0] = jV[1] = jV[2] = 0, 0 === EV && (jV[0] = -TV), 1 === EV && (jV[1] = -wV), 2 === EV && (jV[2] = -nV)), OV;
          UV < CV ? UV < lV ? (bV += TV, ZV = UV, UV += eV, EV = 0) : (LV += nV, ZV = lV, lV += YV, EV = 2) : CV < lV ? (kV += wV, ZV = CV, CV += sV, EV = 1) : (LV += nV, ZV = lV, lV += YV, EV = 2)
        }
        return gV && (gV[0] = XV + ZV * pV, gV[1] = PV + ZV * fV, gV[2] = tV + ZV * IV), jV && (jV[0] = jV[1] = jV[2] = 0), 0
      }(VV, IV, SV, gV, jV /= bV, ZV /= bV, cV /= bV, tV = "undefined" === typeof tV ? 64 : +tV, pV, fV)
    }
  },
  40941: (VV, XV, PV) => {
    VV = PV.nmd(VV);
    var tV = "__lodash_hash_undefined__",
      pV = 9007199254740991,
      fV = "[object Arguments]",
      IV = "[object Boolean]",
      SV = "[object Date]",
      gV = "[object Function]",
      jV = "[object GeneratorFunction]",
      ZV = "[object Map]",
      cV = "[object Number]",
      bV = "[object Object]",
      kV = "[object Promise]",
      LV = "[object RegExp]",
      TV = "[object Set]",
      wV = "[object String]",
      nV = "[object Symbol]",
      eV = "[object WeakMap]",
      sV = "[object ArrayBuffer]",
      YV = "[object DataView]",
      UV = "[object Float32Array]",
      CV = "[object Float64Array]",
      lV = "[object Int8Array]",
      EV = "[object Int16Array]",
      OV = "[object Int32Array]",
      FV = "[object Uint8Array]",
      KV = "[object Uint8ClampedArray]",
      rV = "[object Uint16Array]",
      WV = "[object Uint32Array]",
      dV = /\w*$/,
      aV = /^\[object .+?Constructor\]$/,
      iV = /^(?:0|[1-9]\d*)$/,
      zV = {};
    zV[fV] = zV["[object Array]"] = zV[sV] = zV[YV] = zV[IV] = zV[SV] = zV[UV] = zV[CV] = zV[lV] = zV[EV] = zV[OV] = zV[ZV] = zV[cV] = zV[bV] = zV[LV] = zV[TV] = zV[wV] = zV[nV] = zV[FV] = zV[KV] = zV[rV] = zV[WV] = !0, zV["[object Error]"] = zV[gV] = zV[eV] = !1;
    var uV = "object" == typeof PV.g && PV.g && PV.g.Object === Object && PV.g,
      vV = "object" == typeof self && self && self.Object === Object && self,
      DV = uV || vV || Function("return this")(),
      BV = XV && !XV.nodeType && XV,
      QV = BV && VV && !VV.nodeType && VV,
      oV = QV && QV.exports === BV;

    function hV(VV, XV) {
      return VV.set(XV[0], XV[1]), VV
    }

    function qV(VV, XV) {
      return VV.add(XV), VV
    }

    function GV(VV, XV, PV, tV) {
      var pV = -1,
        fV = VV ? VV.length : 0;
      for (tV && fV && (PV = VV[++pV]); ++pV < fV;) PV = XV(PV, VV[pV], pV, VV);
      return PV
    }

    function JV(VV) {
      var XV = !1;
      if (null != VV && "function" != typeof VV.toString) try {
        XV = !!(VV + "")
      } catch (PV) {}
      return XV
    }

    function NV(VV) {
      var XV = -1,
        PV = Array(VV.size);
      return VV.forEach((function(VV, tV) {
        PV[++XV] = [tV, VV]
      })), PV
    }

    function RV(VV, XV) {
      return function(PV) {
        return VV(XV(PV))
      }
    }

    function MV(VV) {
      var XV = -1,
        PV = Array(VV.size);
      return VV.forEach((function(VV) {
        PV[++XV] = VV
      })), PV
    }
    var AV = Array.prototype,
      yV = Function.prototype,
      xV = Object.prototype,
      HV = DV["__core-js_shared__"],
      mV = function() {
        var VV = /[^.]+$/.exec(HV && HV.keys && HV.keys.IE_PROTO || "");
        return VV ? "Symbol(src)_1." + VV : ""
      }(),
      VX = yV.toString,
      XX = xV.hasOwnProperty,
      PX = xV.toString,
      tX = RegExp("^" + VX.call(XX).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      pX = oV ? DV.Vc : void 0,
      fX = DV.Symbol,
      IX = DV.Uint8Array,
      SX = RV(Object.getPrototypeOf, Object),
      gX = Object.create,
      jX = xV.propertyIsEnumerable,
      ZX = AV.splice,
      cX = Object.getOwnPropertySymbols,
      bX = pX ? pX.isBuffer : void 0,
      kX = RV(Object.keys, Object),
      LX = oX(DV, "DataView"),
      TX = oX(DV, "Map"),
      wX = oX(DV, "Promise"),
      nX = oX(DV, "Set"),
      eX = oX(DV, "WeakMap"),
      sX = oX(Object, "create"),
      YX = NX(LX),
      UX = NX(TX),
      CX = NX(wX),
      lX = NX(nX),
      EX = NX(eX),
      OX = fX ? fX.prototype : void 0,
      FX = OX ? OX.valueOf : void 0;

    function KX(VV) {
      var XV = -1,
        PV = VV ? VV.length : 0;
      for (this.clear(); ++XV < PV;) {
        var tV = VV[XV];
        this.set(tV[0], tV[1])
      }
    }

    function rX(VV) {
      var XV = -1,
        PV = VV ? VV.length : 0;
      for (this.clear(); ++XV < PV;) {
        var tV = VV[XV];
        this.set(tV[0], tV[1])
      }
    }

    function WX(VV) {
      var XV = -1,
        PV = VV ? VV.length : 0;
      for (this.clear(); ++XV < PV;) {
        var tV = VV[XV];
        this.set(tV[0], tV[1])
      }
    }

    function dX(VV) {
      this.__data__ = new rX(VV)
    }

    function aX(VV, XV) {
      var PV = MX(VV) || function(VV) {
          return function(VV) {
            return function(VV) {
              return !!VV && "object" == typeof VV
            }(VV) && AX(VV)
          }(VV) && XX.call(VV, "callee") && (!jX.call(VV, "callee") || PX.call(VV) == fV)
        }(VV) ? function(VV, XV) {
          for (var PV = -1, tV = Array(VV); ++PV < VV;) tV[PV] = XV(PV);
          return tV
        }(VV.length, String) : [],
        tV = PV.length,
        pV = !!tV;
      for (var IV in VV) !XV && !XX.call(VV, IV) || pV && ("length" == IV || GX(IV, tV)) || PV.push(IV);
      return PV
    }

    function iX(VV, XV, PV) {
      var tV = VV[XV];
      XX.call(VV, XV) && RX(tV, PV) && (void 0 !== PV || XV in VV) || (VV[XV] = PV)
    }

    function zX(VV, XV) {
      for (var PV = VV.length; PV--;)
        if (RX(VV[PV][0], XV)) return PV;
      return -1
    }

    function uX(VV, XV, PV, tV, pV, kV, eV) {
      var aV;
      if (tV && (aV = kV ? tV(VV, pV, kV, eV) : tV(VV)), void 0 !== aV) return aV;
      if (!HX(VV)) return VV;
      var iV = MX(VV);
      if (iV) {
        if (aV = function(VV) {
            var XV = VV.length,
              PV = VV.constructor(XV);
            XV && "string" == typeof VV[0] && XX.call(VV, "index") && (PV.index = VV.index, PV.input = VV.input);
            return PV
          }(VV), !XV) return function(VV, XV) {
          var PV = -1,
            tV = VV.length;
          XV || (XV = Array(tV));
          for (; ++PV < tV;) XV[PV] = VV[PV];
          return XV
        }(VV, aV)
      } else {
        var uV = qX(VV),
          vV = uV == gV || uV == jV;
        if (yX(VV)) return function(VV, XV) {
          if (XV) return VV.slice();
          var PV = new VV.constructor(VV.length);
          return VV.copy(PV), PV
        }(VV, XV);
        if (uV == bV || uV == fV || vV && !kV) {
          if (JV(VV)) return kV ? VV : {};
          if (aV = function(VV) {
              return "function" != typeof VV.constructor || JX(VV) ? {} : (XV = SX(VV), HX(XV) ? gX(XV) : {});
              var XV
            }(vV ? {} : VV), !XV) return function(VV, XV) {
            return BX(VV, hX(VV), XV)
          }(VV, function(VV, XV) {
            return VV && BX(XV, mX(XV), VV)
          }(aV, VV))
        } else {
          if (!zV[uV]) return kV ? VV : {};
          aV = function(VV, XV, PV, tV) {
            var pV = VV.constructor;
            switch (XV) {
              case sV:
                return DX(VV);
              case IV:
              case SV:
                return new pV(+VV);
              case YV:
                return function(VV, XV) {
                  var PV = XV ? DX(VV.buffer) : VV.buffer;
                  return new VV.constructor(PV, VV.byteOffset, VV.byteLength)
                }(VV, tV);
              case UV:
              case CV:
              case lV:
              case EV:
              case OV:
              case FV:
              case KV:
              case rV:
              case WV:
                return function(VV, XV) {
                  var PV = XV ? DX(VV.buffer) : VV.buffer;
                  return new VV.constructor(PV, VV.byteOffset, VV.length)
                }(VV, tV);
              case ZV:
                return function(VV, XV, PV) {
                  var tV = XV ? PV(NV(VV), !0) : NV(VV);
                  return GV(tV, hV, new VV.constructor)
                }(VV, tV, PV);
              case cV:
              case wV:
                return new pV(VV);
              case LV:
                return function(VV) {
                  var XV = new VV.constructor(VV.source, dV.exec(VV));
                  return XV.lastIndex = VV.lastIndex, XV
                }(VV);
              case TV:
                return function(VV, XV, PV) {
                  var tV = XV ? PV(MV(VV), !0) : MV(VV);
                  return GV(tV, qV, new VV.constructor)
                }(VV, tV, PV);
              case nV:
                return fV = VV, FX ? Object(FX.call(fV)) : {}
            }
            var fV
          }(VV, uV, uX, XV)
        }
      }
      eV || (eV = new dX);
      var DV = eV.get(VV);
      if (DV) return DV;
      if (eV.set(VV, aV), !iV) var BV = PV ? function(VV) {
        return function(VV, XV, PV) {
          var tV = XV(VV);
          return MX(VV) ? tV : function(VV, XV) {
            for (var PV = -1, tV = XV.length, pV = VV.length; ++PV < tV;) VV[pV + PV] = XV[PV];
            return VV
          }(tV, PV(VV))
        }(VV, mX, hX)
      }(VV) : mX(VV);
      return function(VV, XV) {
        for (var PV = -1, tV = VV ? VV.length : 0; ++PV < tV && !1 !== XV(VV[PV], PV, VV););
      }(BV || VV, (function(pV, fV) {
        BV && (pV = VV[fV = pV]), iX(aV, fV, uX(pV, XV, PV, tV, fV, VV, eV))
      })), aV
    }

    function vX(VV) {
      return !(!HX(VV) || (XV = VV, mV && mV in XV)) && (xX(VV) || JV(VV) ? tX : aV).test(NX(VV));
      var XV
    }

    function DX(VV) {
      var XV = new VV.constructor(VV.byteLength);
      return new IX(XV).set(new IX(VV)), XV
    }

    function BX(VV, XV, PV, tV) {
      PV || (PV = {});
      for (var pV = -1, fV = XV.length; ++pV < fV;) {
        var IV = XV[pV],
          SV = tV ? tV(PV[IV], VV[IV], IV, PV, VV) : void 0;
        iX(PV, IV, void 0 === SV ? VV[IV] : SV)
      }
      return PV
    }

    function QX(VV, XV) {
      var PV = VV.__data__;
      return function(VV) {
        var XV = typeof VV;
        return "string" == XV || "number" == XV || "symbol" == XV || "boolean" == XV ? "__proto__" !== VV : null === VV
      }(XV) ? PV["string" == typeof XV ? "string" : "hash"] : PV.map
    }

    function oX(VV, XV) {
      var PV = function(VV, XV) {
        return null == VV ? void 0 : VV[XV]
      }(VV, XV);
      return vX(PV) ? PV : void 0
    }
    KX.prototype.clear = function() {
      this.__data__ = sX ? sX(null) : {}
    }, KX.prototype.delete = function(VV) {
      return this.has(VV) && delete this.__data__[VV]
    }, KX.prototype.get = function(VV) {
      var XV = this.__data__;
      if (sX) {
        var PV = XV[VV];
        return PV === tV ? void 0 : PV
      }
      return XX.call(XV, VV) ? XV[VV] : void 0
    }, KX.prototype.has = function(VV) {
      var XV = this.__data__;
      return sX ? void 0 !== XV[VV] : XX.call(XV, VV)
    }, KX.prototype.set = function(VV, XV) {
      return this.__data__[VV] = sX && void 0 === XV ? tV : XV, this
    }, rX.prototype.clear = function() {
      this.__data__ = []
    }, rX.prototype.delete = function(VV) {
      var XV = this.__data__,
        PV = zX(XV, VV);
      return !(PV < 0) && (PV == XV.length - 1 ? XV.pop() : ZX.call(XV, PV, 1), !0)
    }, rX.prototype.get = function(VV) {
      var XV = this.__data__,
        PV = zX(XV, VV);
      return PV < 0 ? void 0 : XV[PV][1]
    }, rX.prototype.has = function(VV) {
      return zX(this.__data__, VV) > -1
    }, rX.prototype.set = function(VV, XV) {
      var PV = this.__data__,
        tV = zX(PV, VV);
      return tV < 0 ? PV.push([VV, XV]) : PV[tV][1] = XV, this
    }, WX.prototype.clear = function() {
      this.__data__ = {
        hash: new KX,
        map: new(TX || rX),
        string: new KX
      }
    }, WX.prototype.delete = function(VV) {
      return QX(this, VV).delete(VV)
    }, WX.prototype.get = function(VV) {
      return QX(this, VV).get(VV)
    }, WX.prototype.has = function(VV) {
      return QX(this, VV).has(VV)
    }, WX.prototype.set = function(VV, XV) {
      return QX(this, VV).set(VV, XV), this
    }, dX.prototype.clear = function() {
      this.__data__ = new rX
    }, dX.prototype.delete = function(VV) {
      return this.__data__.delete(VV)
    }, dX.prototype.get = function(VV) {
      return this.__data__.get(VV)
    }, dX.prototype.has = function(VV) {
      return this.__data__.has(VV)
    }, dX.prototype.set = function(VV, XV) {
      var PV = this.__data__;
      if (PV instanceof rX) {
        var tV = PV.__data__;
        if (!TX || tV.length < 199) return tV.push([VV, XV]), this;
        PV = this.__data__ = new WX(tV)
      }
      return PV.set(VV, XV), this
    };
    var hX = cX ? RV(cX, Object) : function() {
        return []
      },
      qX = function(VV) {
        return PX.call(VV)
      };

    function GX(VV, XV) {
      return !!(XV = null == XV ? pV : XV) && ("number" == typeof VV || iV.test(VV)) && VV > -1 && VV % 1 == 0 && VV < XV
    }

    function JX(VV) {
      var XV = VV && VV.constructor;
      return VV === ("function" == typeof XV && XV.prototype || xV)
    }

    function NX(VV) {
      if (null != VV) {
        try {
          return VX.call(VV)
        } catch (XV) {}
        try {
          return VV + ""
        } catch (XV) {}
      }
      return ""
    }

    function RX(VV, XV) {
      return VV === XV || VV !== VV && XV !== XV
    }(LX && qX(new LX(new ArrayBuffer(1))) != YV || TX && qX(new TX) != ZV || wX && qX(wX.resolve()) != kV || nX && qX(new nX) != TV || eX && qX(new eX) != eV) && (qX = function(VV) {
      var XV = PX.call(VV),
        PV = XV == bV ? VV.constructor : void 0,
        tV = PV ? NX(PV) : void 0;
      if (tV) switch (tV) {
        case YX:
          return YV;
        case UX:
          return ZV;
        case CX:
          return kV;
        case lX:
          return TV;
        case EX:
          return eV
      }
      return XV
    });
    var MX = Array.isArray;

    function AX(VV) {
      return null != VV && function(VV) {
        return "number" == typeof VV && VV > -1 && VV % 1 == 0 && VV <= pV
      }(VV.length) && !xX(VV)
    }
    var yX = bX || function() {
      return !1
    };

    function xX(VV) {
      var XV = HX(VV) ? PX.call(VV) : "";
      return XV == gV || XV == jV
    }

    function HX(VV) {
      var XV = typeof VV;
      return !!VV && ("object" == XV || "function" == XV)
    }

    function mX(VV) {
      return AX(VV) ? aX(VV) : function(VV) {
        if (!JX(VV)) return kX(VV);
        var XV = [];
        for (var PV in Object(VV)) XX.call(VV, PV) && "constructor" != PV && XV.push(PV);
        return XV
      }(VV)
    }
    VV.exports = function(VV) {
      return uX(VV, !0, !0)
    }
  },
  41382: VV => {
    function XV(VV, XV, PV) {
      for (var tV = VV.length, pV = -1 / 0, fV = 1 / 0, IV = 0; IV < tV; IV++) {
        var SV = (PV[0][IV] - VV[IV]) / XV[IV],
          gV = (PV[1][IV] - VV[IV]) / XV[IV];
        if (SV > gV) {
          var jV = SV;
          SV = gV, gV = jV
        }
        if (gV < pV || SV > fV) return 1 / 0;
        SV > pV && (pV = SV), gV < fV && (fV = gV)
      }
      return pV > fV ? 1 / 0 : pV
    }
    VV.exports = function(VV, PV, tV, pV) {
      var fV = XV(PV, tV, pV);
      if (fV === 1 / 0) VV = null;
      else {
        VV = VV || [];
        for (var IV = 0; IV < PV.length; IV++) VV[IV] = PV[IV] + tV[IV] * fV
      }
      return VV
    }, VV.exports.distance = XV
  },
  40605: (VV, XV, PV) => {
    var tV = PV(40611);

    function pV(VV) {
      for (var XV, PV, pV = 0, fV = VV.length, IV = 0; IV < VV.length;) {
        for (XV = VV[IV], PV = 0; IV < fV && VV[IV] === XV;) ++IV, ++PV;
        pV += tV.log2(PV) / 7 | 0, pV += tV.log2(XV >>> 0) / 7 | 0, pV += 2
      }
      return pV
    }
    XV.size = pV, XV.encode = function(VV, XV) {
      XV || (XV = new Uint8Array(pV(VV)));
      for (var PV, tV, fV = 0, IV = XV.length, SV = 0; SV < VV.length;) {
        for (PV = VV[SV], tV = 0; SV < VV.length && VV[SV] === PV;) ++SV, ++tV;
        for (; fV < IV && tV >= 128;) XV[fV++] = 128 + (127 & tV), tV >>>= 7;
        if (fV >= IV) throw new Error("RLE buffer overflow");
        for (XV[fV++] = tV, PV >>>= 0; fV < IV && PV >= 128;) XV[fV++] = 128 + (127 & PV), PV >>>= 7;
        if (fV >= IV) throw new Error("RLE buffer overflow");
        XV[fV++] = PV
      }
      return XV
    }, XV.decode = function(VV, XV) {
      for (var PV, tV, pV, fV, IV = XV.length, SV = VV.length, gV = 0, jV = 0; jV < SV;) {
        for (PV = 0, tV = 0; jV < SV && VV[jV] >= 128;) PV += (127 & VV[jV++]) << tV, tV += 7;
        if (PV += VV[jV++] << tV, jV >= SV) throw new Error("RLE buffer underrun");
        if (gV + PV > IV) throw new Error("Chunk buffer overflow");
        for (pV = 0, tV = 0; jV < SV && VV[jV] >= 128;) pV += (127 & VV[jV++]) << tV, tV += 7;
        if (jV >= SV) throw new Error("RLE buffer underrun");
        for (pV += VV[jV++] << tV, fV = 0; fV < PV; ++fV) XV[gV++] = pV
      }
      return XV
    }
  },
  40611: (VV, XV) => {
    function PV(VV) {
      var XV = 32;
      return (VV &= -VV) && XV--, 65535 & VV && (XV -= 16), 16711935 & VV && (XV -= 8), 252645135 & VV && (XV -= 4), 858993459 & VV && (XV -= 2), 1431655765 & VV && (XV -= 1), XV
    }
    XV.INT_BITS = 32, XV.INT_MAX = 2147483647, XV.INT_MIN = -1 << 31, XV.sign = function(VV) {
      return (VV > 0) - (VV < 0)
    }, XV.abs = function(VV) {
      var XV = VV >> 31;
      return (VV ^ XV) - XV
    }, XV.min = function(VV, XV) {
      return XV ^ (VV ^ XV) & -(VV < XV)
    }, XV.max = function(VV, XV) {
      return VV ^ (VV ^ XV) & -(VV < XV)
    }, XV.isPow2 = function(VV) {
      return !(VV & VV - 1) && !!VV
    }, XV.log2 = function(VV) {
      var XV, PV;
      return XV = (VV > 65535) << 4, XV |= PV = ((VV >>>= XV) > 255) << 3, XV |= PV = ((VV >>>= PV) > 15) << 2, (XV |= PV = ((VV >>>= PV) > 3) << 1) | (VV >>>= PV) >> 1
    }, XV.log10 = function(VV) {
      return VV >= 1e9 ? 9 : VV >= 1e8 ? 8 : VV >= 1e7 ? 7 : VV >= 1e6 ? 6 : VV >= 1e5 ? 5 : VV >= 1e4 ? 4 : VV >= 1e3 ? 3 : VV >= 100 ? 2 : VV >= 10 ? 1 : 0
    }, XV.popCount = function(VV) {
      return 16843009 * ((VV = (858993459 & (VV -= VV >>> 1 & 1431655765)) + (VV >>> 2 & 858993459)) + (VV >>> 4) & 252645135) >>> 24
    }, XV.countTrailingZeros = PV, XV.nextPow2 = function(VV) {
      return VV += 0 === VV, --VV, VV |= VV >>> 1, VV |= VV >>> 2, VV |= VV >>> 4, VV |= VV >>> 8, (VV |= VV >>> 16) + 1
    }, XV.prevPow2 = function(VV) {
      return VV |= VV >>> 1, VV |= VV >>> 2, VV |= VV >>> 4, VV |= VV >>> 8, (VV |= VV >>> 16) - (VV >>> 1)
    }, XV.parity = function(VV) {
      return VV ^= VV >>> 16, VV ^= VV >>> 8, VV ^= VV >>> 4, 27030 >>> (VV &= 15) & 1
    };
    var tV = new Array(256);
    ! function(VV) {
      for (var XV = 0; XV < 256; ++XV) {
        var PV = XV,
          tV = XV,
          pV = 7;
        for (PV >>>= 1; PV; PV >>>= 1) tV <<= 1, tV |= 1 & PV, --pV;
        VV[XV] = tV << pV & 255
      }
    }(tV), XV.reverse = function(VV) {
      return tV[255 & VV] << 24 | tV[VV >>> 8 & 255] << 16 | tV[VV >>> 16 & 255] << 8 | tV[VV >>> 24 & 255]
    }, XV.interleave2 = function(VV, XV) {
      return (VV = 1431655765 & ((VV = 858993459 & ((VV = 252645135 & ((VV = 16711935 & ((VV &= 65535) | VV << 8)) | VV << 4)) | VV << 2)) | VV << 1)) | (XV = 1431655765 & ((XV = 858993459 & ((XV = 252645135 & ((XV = 16711935 & ((XV &= 65535) | XV << 8)) | XV << 4)) | XV << 2)) | XV << 1)) << 1
    }, XV.deinterleave2 = function(VV, XV) {
      return (VV = 65535 & ((VV = 16711935 & ((VV = 252645135 & ((VV = 858993459 & ((VV = VV >>> XV & 1431655765) | VV >>> 1)) | VV >>> 2)) | VV >>> 4)) | VV >>> 16)) << 16 >> 16
    }, XV.interleave3 = function(VV, XV, PV) {
      return VV = 1227133513 & ((VV = 3272356035 & ((VV = 251719695 & ((VV = 4278190335 & ((VV &= 1023) | VV << 16)) | VV << 8)) | VV << 4)) | VV << 2), (VV |= (XV = 1227133513 & ((XV = 3272356035 & ((XV = 251719695 & ((XV = 4278190335 & ((XV &= 1023) | XV << 16)) | XV << 8)) | XV << 4)) | XV << 2)) << 1) | (PV = 1227133513 & ((PV = 3272356035 & ((PV = 251719695 & ((PV = 4278190335 & ((PV &= 1023) | PV << 16)) | PV << 8)) | PV << 4)) | PV << 2)) << 2
    }, XV.deinterleave3 = function(VV, XV) {
      return (VV = 1023 & ((VV = 4278190335 & ((VV = 251719695 & ((VV = 3272356035 & ((VV = VV >>> XV & 1227133513) | VV >>> 2)) | VV >>> 4)) | VV >>> 8)) | VV >>> 16)) << 22 >> 22
    }, XV.nextCombination = function(VV) {
      var XV = VV | VV - 1;
      return XV + 1 | (~XV & -~XV) - 1 >>> PV(VV) + 1
    }
  },
  40082: (VV, XV, PV) => {
    PV.d(XV, {
      Color3: () => tV.d,
      c: () => tV.e
    });
    var tV = PV(40089);
    (0, tV.h)()
  },
  40643: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(40651);
    class pV {
      static GetPlanes(VV) {
        const XV = [];
        for (let PV = 0; PV < 6; PV++) XV.push(new tV.d(0, 0, 0, 0));
        return pV.GetPlanesToRef(VV, XV), XV
      }
      static GetNearPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[2], XV.normal.y = PV[7] + PV[6], XV.normal.z = PV[11] + PV[10], XV.d = PV[15] + PV[14], XV.normalize()
      }
      static GetFarPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[2], XV.normal.y = PV[7] - PV[6], XV.normal.z = PV[11] - PV[10], XV.d = PV[15] - PV[14], XV.normalize()
      }
      static GetLeftPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[0], XV.normal.y = PV[7] + PV[4], XV.normal.z = PV[11] + PV[8], XV.d = PV[15] + PV[12], XV.normalize()
      }
      static GetRightPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[0], XV.normal.y = PV[7] - PV[4], XV.normal.z = PV[11] - PV[8], XV.d = PV[15] - PV[12], XV.normalize()
      }
      static GetTopPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[1], XV.normal.y = PV[7] - PV[5], XV.normal.z = PV[11] - PV[9], XV.d = PV[15] - PV[13], XV.normalize()
      }
      static GetBottomPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[1], XV.normal.y = PV[7] + PV[5], XV.normal.z = PV[11] + PV[9], XV.d = PV[15] + PV[13], XV.normalize()
      }
      static GetPlanesToRef(VV, XV) {
        pV.GetNearPlaneToRef(VV, XV[0]), pV.GetFarPlaneToRef(VV, XV[1]), pV.GetLeftPlaneToRef(VV, XV[2]), pV.GetRightPlaneToRef(VV, XV[3]), pV.GetTopPlaneToRef(VV, XV[4]), pV.GetBottomPlaneToRef(VV, XV[5])
      }
      static IsPointInFrustum(VV, XV) {
        for (let PV = 0; PV < 6; PV++)
          if (XV[PV].dotCoordinate(VV) < 0) return !1;
        return !0
      }
    }
  },
  40651: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(39969);
    class pV {
      constructor(VV, XV, PV, pV) {
        this.normal = new tV.o(VV, XV, PV), this.d = pV
      }
      lfV() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new pV(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let VV = this.normal.getHashCode();
        return VV = 397 * VV ^ this.d, VV
      }
      normalize() {
        const VV = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let XV = 0;
        return 0 !== VV && (XV = 1 / VV), this.normal.x *= XV, this.normal.y *= XV, this.normal.z *= XV, this.d *= XV, this
      }
      transform(VV) {
        const XV = pV._TmpMatrix;
        VV.invertToRef(XV);
        const PV = XV.m,
          tV = this.normal.x,
          fV = this.normal.y,
          IV = this.normal.z,
          SV = this.d,
          gV = tV * PV[0] + fV * PV[1] + IV * PV[2] + SV * PV[3],
          jV = tV * PV[4] + fV * PV[5] + IV * PV[6] + SV * PV[7],
          ZV = tV * PV[8] + fV * PV[9] + IV * PV[10] + SV * PV[11],
          cV = tV * PV[12] + fV * PV[13] + IV * PV[14] + SV * PV[15];
        return new pV(gV, jV, ZV, cV)
      }
      dotCoordinate(VV) {
        return this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z + this.d
      }
      copyFromPoints(VV, XV, PV) {
        const tV = XV.x - VV.x,
          pV = XV.y - VV.y,
          fV = XV.z - VV.z,
          IV = PV.x - VV.x,
          SV = PV.y - VV.y,
          gV = PV.z - VV.z,
          jV = pV * gV - fV * SV,
          ZV = fV * IV - tV * gV,
          cV = tV * SV - pV * IV,
          bV = Math.sqrt(jV * jV + ZV * ZV + cV * cV);
        let kV;
        return kV = 0 !== bV ? 1 / bV : 0, this.normal.x = jV * kV, this.normal.y = ZV * kV, this.normal.z = cV * kV, this.d = -(this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z), this
      }
      isFrontFacingTo(VV, XV) {
        return tV.o.Dot(this.normal, VV) <= XV
      }
      signedDistanceTo(VV) {
        return tV.o.Dot(VV, this.normal) + this.d
      }
      static FromArray(VV) {
        return new pV(VV[0], VV[1], VV[2], VV[3])
      }
      static FromPoints(VV, XV, PV) {
        const tV = new pV(0, 0, 0, 0);
        return tV.copyFromPoints(VV, XV, PV), tV
      }
      static FromPositionAndNormal(VV, XV) {
        const PV = new pV(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(VV, XV, PV)
      }
      static FromPositionAndNormalToRef(VV, XV, PV) {
        return PV.normal.oB(XV), PV.normal.normalize(), PV.d = -VV.dot(PV.normal), PV
      }
      static SignedDistanceToPlaneFromPositionAndNormal(VV, XV, PV) {
        const pV = -(XV.x * VV.x + XV.y * VV.y + XV.z * VV.z);
        return tV.o.Dot(PV, XV) + pV
      }
    }
    pV._TmpMatrix = tV.b.Identity()
  },
  39964: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      Matrix: () => tV.b,
      Quaternion: () => tV.f,
      RegisterMathVector: () => tV.i,
      TmpVectors: () => tV.l,
      Vector2: () => tV.n,
      hL: () => tV.o,
      Vector4: () => tV.r
    });
    var tV = PV(39969);
    (0, tV.i)()
  },
  40991: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    class tV {
      constructor(VV, XV, PV, tV) {
        this.x = VV, this.y = XV, this.width = PV, this.height = tV
      }
      toGlobal(VV, XV) {
        return new tV(this.x * VV, this.y * XV, this.width * VV, this.height * XV)
      }
      toGlobalToRef(VV, XV, PV) {
        return PV.x = this.x * VV, PV.y = this.y * XV, PV.width = this.width * VV, PV.height = this.height * XV, this
      }
      clone() {
        return new tV(this.x, this.y, this.width, this.height)
      }
    }
  },
  40790: (VV, XV, PV) => {
    function tV() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (VV => {
        const XV = 16 * Math.random() | 0;
        return ("x" === VV ? XV : 3 & XV | 8).toString(16)
      }))
    }
    PV.d(XV, {
      b: () => tV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);