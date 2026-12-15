/*! For license information please see bgtm8b.319.fc001298.chunk.js.LICENSE.txt */
export const id = 319;
export const ids = [319];
export const modules = {
  44251: OO => {
    OO.exports = function(OO) {
      return null != OO && null != OO.constructor && "function" === typeof OO.constructor.isBuffer && OO.constructor.isBuffer(OO)
    }
  },
  44227: (OO, yO, EO) => {
    var kO = EO(44236),
      LO = EO(44242),
      zO = EO(44251);
    EO.g.__TYPEDARRAY_POOL || (EO.g.__TYPEDARRAY_POOL = {
      UINT8: LO([32, 0]),
      UINT16: LO([32, 0]),
      UINT32: LO([32, 0]),
      INT8: LO([32, 0]),
      INT16: LO([32, 0]),
      INT32: LO([32, 0]),
      FLOAT: LO([32, 0]),
      DOUBLE: LO([32, 0]),
      DATA: LO([32, 0]),
      UINT8C: LO([32, 0]),
      BUFFER: LO([32, 0])
    });
    var nO = "undefined" !== typeof Uint8ClampedArray,
      dO = EO.g.__TYPEDARRAY_POOL;
    dO.UINT8C || (dO.UINT8C = LO([32, 0])), dO.BUFFER || (dO.BUFFER = LO([32, 0]));
    var BO = dO.DATA,
      HO = dO.BUFFER;

    function QO(OO) {
      if (OO) {
        var yO = OO.length || OO.byteLength,
          EO = kO.log2(yO);
        BO[EO].push(OO)
      }
    }

    function hO(OO) {
      OO = kO.nextPow2(OO);
      var yO = kO.log2(OO),
        EO = BO[yO];
      return EO.length > 0 ? EO.pop() : new ArrayBuffer(OO)
    }

    function VO(OO) {
      return new Uint8Array(hO(OO), 0, OO)
    }

    function tO(OO) {
      return new Uint16Array(hO(2 * OO), 0, OO)
    }

    function gO(OO) {
      return new Uint32Array(hO(4 * OO), 0, OO)
    }

    function wO(OO) {
      return new Int8Array(hO(OO), 0, OO)
    }

    function bO(OO) {
      return new Int16Array(hO(2 * OO), 0, OO)
    }

    function DO(OO) {
      return new Int32Array(hO(4 * OO), 0, OO)
    }

    function UO(OO) {
      return new Float32Array(hO(4 * OO), 0, OO)
    }

    function RO(OO) {
      return new Float64Array(hO(8 * OO), 0, OO)
    }

    function KO(OO) {
      return nO ? new Uint8ClampedArray(hO(OO), 0, OO) : VO(OO)
    }

    function cO(OO) {
      return new DataView(hO(OO), 0, OO)
    }
    yO.free = function(OO) {
      if (zO(OO)) HO[kO.log2(OO.length)].push(OO);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(OO) && (OO = OO.buffer), !OO) return;
        var yO = OO.length || OO.byteLength,
          EO = 0 | kO.log2(yO);
        BO[EO].push(OO)
      }
    }, yO.freeUint8 = yO.freeUint16 = yO.freeUint32 = yO.freeInt8 = yO.freeInt16 = yO.freeInt32 = yO.freeFloat32 = yO.freeFloat = yO.freeFloat64 = yO.freeDouble = yO.freeUint8Clamped = yO.freeDataView = function(OO) {
      QO(OO.buffer)
    }, yO.freeArrayBuffer = QO, yO.freeBuffer = function(OO) {
      HO[kO.log2(OO.length)].push(OO)
    }, yO.malloc = function(OO, yO) {
      if (void 0 === yO || "arraybuffer" === yO) return hO(OO);
      switch (yO) {
        case "uint8":
          return VO(OO);
        case "uint16":
          return tO(OO);
        case "uint32":
          return gO(OO);
        case "int8":
          return wO(OO);
        case "int16":
          return bO(OO);
        case "int32":
          return DO(OO);
        case "float":
        case "float32":
          return UO(OO);
        case "double":
        case "float64":
          return RO(OO);
        case "uint8_clamped":
          return KO(OO);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return cO(OO);
        default:
          return null
      }
      return null
    }, yO.mallocArrayBuffer = hO, yO.mallocUint8 = VO, yO.mallocUint16 = tO, yO.mallocUint32 = gO, yO.mallocInt8 = wO, yO.mallocInt16 = bO, yO.mallocInt32 = DO, yO.mallocFloat32 = yO.mallocFloat = UO, yO.mallocFloat64 = yO.mallocDouble = RO, yO.mallocUint8Clamped = KO, yO.mallocDataView = cO, yO.clearCache = function() {
      for (var OO = 0; OO < 32; ++OO) dO.UINT8[OO].length = 0, dO.UINT16[OO].length = 0, dO.UINT32[OO].length = 0, dO.INT8[OO].length = 0, dO.INT16[OO].length = 0, dO.INT32[OO].length = 0, dO.FLOAT[OO].length = 0, dO.DOUBLE[OO].length = 0, dO.UINT8C[OO].length = 0, BO[OO].length = 0, HO[OO].length = 0
    }
  },
  44236: (OO, yO) => {
    function EO(OO) {
      var yO = 32;
      return (OO &= -OO) && yO--, 65535 & OO && (yO -= 16), 16711935 & OO && (yO -= 8), 252645135 & OO && (yO -= 4), 858993459 & OO && (yO -= 2), 1431655765 & OO && (yO -= 1), yO
    }
    yO.INT_BITS = 32, yO.INT_MAX = 2147483647, yO.INT_MIN = -1 << 31, yO.sign = function(OO) {
      return (OO > 0) - (OO < 0)
    }, yO.abs = function(OO) {
      var yO = OO >> 31;
      return (OO ^ yO) - yO
    }, yO.min = function(OO, yO) {
      return yO ^ (OO ^ yO) & -(OO < yO)
    }, yO.max = function(OO, yO) {
      return OO ^ (OO ^ yO) & -(OO < yO)
    }, yO.isPow2 = function(OO) {
      return !(OO & OO - 1) && !!OO
    }, yO.log2 = function(OO) {
      var yO, EO;
      return yO = (OO > 65535) << 4, yO |= EO = ((OO >>>= yO) > 255) << 3, yO |= EO = ((OO >>>= EO) > 15) << 2, (yO |= EO = ((OO >>>= EO) > 3) << 1) | (OO >>>= EO) >> 1
    }, yO.log10 = function(OO) {
      return OO >= 1e9 ? 9 : OO >= 1e8 ? 8 : OO >= 1e7 ? 7 : OO >= 1e6 ? 6 : OO >= 1e5 ? 5 : OO >= 1e4 ? 4 : OO >= 1e3 ? 3 : OO >= 100 ? 2 : OO >= 10 ? 1 : 0
    }, yO.popCount = function(OO) {
      return 16843009 * ((OO = (858993459 & (OO -= OO >>> 1 & 1431655765)) + (OO >>> 2 & 858993459)) + (OO >>> 4) & 252645135) >>> 24
    }, yO.countTrailingZeros = EO, yO.nextPow2 = function(OO) {
      return OO += 0 === OO, --OO, OO |= OO >>> 1, OO |= OO >>> 2, OO |= OO >>> 4, OO |= OO >>> 8, (OO |= OO >>> 16) + 1
    }, yO.prevPow2 = function(OO) {
      return OO |= OO >>> 1, OO |= OO >>> 2, OO |= OO >>> 4, OO |= OO >>> 8, (OO |= OO >>> 16) - (OO >>> 1)
    }, yO.parity = function(OO) {
      return OO ^= OO >>> 16, OO ^= OO >>> 8, OO ^= OO >>> 4, 27030 >>> (OO &= 15) & 1
    };
    var kO = new Array(256);
    ! function(OO) {
      for (var yO = 0; yO < 256; ++yO) {
        var EO = yO,
          kO = yO,
          LO = 7;
        for (EO >>>= 1; EO; EO >>>= 1) kO <<= 1, kO |= 1 & EO, --LO;
        OO[yO] = kO << LO & 255
      }
    }(kO), yO.reverse = function(OO) {
      return kO[255 & OO] << 24 | kO[OO >>> 8 & 255] << 16 | kO[OO >>> 16 & 255] << 8 | kO[OO >>> 24 & 255]
    }, yO.interleave2 = function(OO, yO) {
      return (OO = 1431655765 & ((OO = 858993459 & ((OO = 252645135 & ((OO = 16711935 & ((OO &= 65535) | OO << 8)) | OO << 4)) | OO << 2)) | OO << 1)) | (yO = 1431655765 & ((yO = 858993459 & ((yO = 252645135 & ((yO = 16711935 & ((yO &= 65535) | yO << 8)) | yO << 4)) | yO << 2)) | yO << 1)) << 1
    }, yO.deinterleave2 = function(OO, yO) {
      return (OO = 65535 & ((OO = 16711935 & ((OO = 252645135 & ((OO = 858993459 & ((OO = OO >>> yO & 1431655765) | OO >>> 1)) | OO >>> 2)) | OO >>> 4)) | OO >>> 16)) << 16 >> 16
    }, yO.interleave3 = function(OO, yO, EO) {
      return OO = 1227133513 & ((OO = 3272356035 & ((OO = 251719695 & ((OO = 4278190335 & ((OO &= 1023) | OO << 16)) | OO << 8)) | OO << 4)) | OO << 2), (OO |= (yO = 1227133513 & ((yO = 3272356035 & ((yO = 251719695 & ((yO = 4278190335 & ((yO &= 1023) | yO << 16)) | yO << 8)) | yO << 4)) | yO << 2)) << 1) | (EO = 1227133513 & ((EO = 3272356035 & ((EO = 251719695 & ((EO = 4278190335 & ((EO &= 1023) | EO << 16)) | EO << 8)) | EO << 4)) | EO << 2)) << 2
    }, yO.deinterleave3 = function(OO, yO) {
      return (OO = 1023 & ((OO = 4278190335 & ((OO = 251719695 & ((OO = 3272356035 & ((OO = OO >>> yO & 1227133513) | OO >>> 2)) | OO >>> 4)) | OO >>> 8)) | OO >>> 16)) << 22 >> 22
    }, yO.nextCombination = function(OO) {
      var yO = OO | OO - 1;
      return yO + 1 | (~yO & -~yO) - 1 >>> EO(OO) + 1
    }
  },
  44222: (OO, yO, EO) => {
    OO.exports = function(OO, yO, EO) {
      switch (arguments.length) {
        case 1:
          return kO = [], HO(LO = OO, LO, QO, !0), kO;
        case 2:
          return "function" === typeof yO ? HO(OO, OO, yO, !0) : function(OO, yO) {
            return kO = [], HO(OO, yO, QO, !1), kO
          }(OO, yO);
        case 3:
          return HO(OO, yO, EO, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var LO
    };
    var kO, LO = EO(44227),
      zO = EO(44260),
      nO = EO(44264);

    function dO(OO, yO) {
      for (var EO = 0; EO < OO; ++EO)
        if (!(yO[EO] <= yO[EO + OO])) return !0;
      return !1
    }

    function BO(OO, yO, EO, kO) {
      for (var LO = 0, zO = 0, nO = 0, BO = OO.length; nO < BO; ++nO) {
        var HO = OO[nO];
        if (!dO(yO, HO)) {
          for (var QO = 0; QO < 2 * yO; ++QO) EO[LO++] = HO[QO];
          kO[zO++] = nO
        }
      }
      return zO
    }

    function HO(OO, yO, EO, kO) {
      var dO = OO.length,
        HO = yO.length;
      if (!(dO <= 0 || HO <= 0)) {
        var QO = OO[0].length >>> 1;
        if (!(QO <= 0)) {
          var hO, VO = LO.mallocDouble(2 * QO * dO),
            tO = LO.mallocInt32(dO);
          if ((dO = BO(OO, QO, VO, tO)) > 0) {
            if (1 === QO && kO) zO.init(dO), hO = zO.sweepComplete(QO, EO, 0, dO, VO, tO, 0, dO, VO, tO);
            else {
              var gO = LO.mallocDouble(2 * QO * HO),
                wO = LO.mallocInt32(HO);
              (HO = BO(yO, QO, gO, wO)) > 0 && (zO.init(dO + HO), hO = 1 === QO ? zO.sweepBipartite(QO, EO, 0, dO, VO, tO, 0, HO, gO, wO) : nO(QO, EO, kO, dO, VO, tO, HO, gO, wO), LO.free(gO), LO.free(wO))
            }
            LO.free(VO), LO.free(tO)
          }
          return hO
        }
      }
    }

    function QO(OO, yO) {
      kO.push([OO, yO])
    }
  },
  44270: (OO, yO) => {
    var EO = "d",
      kO = "ax",
      LO = "fp",
      zO = "es",
      nO = "rs",
      dO = "re",
      BO = "rb",
      HO = "bs",
      QO = "be",
      hO = "bb",
      VO = [EO, kO, "vv", nO, dO, BO, "ri", HO, QO, hO, "bi"];

    function tO(OO) {
      var yO = "bruteForce" + (OO ? "Full" : "Partial"),
        kO = [],
        nO = VO.slice();
      OO || nO.splice(3, 0, LO);
      var dO = ["function " + yO + "(" + nO.join() + "){"];

      function BO(yO, LO) {
        var nO = function(OO, yO, kO) {
          var LO = "bruteForce" + (OO ? "Red" : "Blue") + (yO ? "Flip" : "") + (kO ? "Full" : ""),
            nO = ["function ", LO, "(", VO.join(), "){", "var ", zO, "=2*", EO, ";"],
            dO = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            BO = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (kO ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return OO ? nO.push(dO, "Q", ":", BO) : nO.push(BO, "Q", ":", dO), kO ? nO.push("if(y1<x0||x1<y0)continue;") : yO ? nO.push("if(y0<=x0||x1<y0)continue;") : nO.push("if(y0<x0||x1<y0)continue;"), nO.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), yO ? nO.push("yi,xi") : nO.push("xi,yi"), nO.push(");if(rv!==void 0)return rv;}}}"), {
            name: LO,
            code: nO.join("")
          }
        }(yO, LO, OO);
        kO.push(nO.code), dO.push("return " + nO.name + "(" + VO.join() + ");")
      }
      dO.push("if(re-rs>be-bs){"), OO ? (BO(!0, !1), dO.push("}else{"), BO(!1, !1)) : (dO.push("if(fp){"), BO(!0, !0), dO.push("}else{"), BO(!0, !1), dO.push("}}else{if(fp){"), BO(!1, !0), dO.push("}else{"), BO(!1, !1), dO.push("}")), dO.push("}}return " + yO);
      var HO = kO.join("") + dO.join("");
      return new Function(HO)()
    }
    yO.partial = tO(!1), yO.full = tO(!0)
  },
  44264: (OO, yO, EO) => {
    OO.exports = function(OO, yO, EO, zO, QO, JO, pO, mO, jO) {
      ! function(OO, yO) {
        var EO = 8 * LO.log2(yO + 1) * (OO + 1) | 0,
          zO = LO.nextPow2(KO * EO);
        FO.length < zO && (kO.free(FO), FO = kO.mallocInt32(zO));
        var nO = LO.nextPow2(cO * EO);
        fO.length < nO && (kO.free(fO), fO = kO.mallocDouble(nO))
      }(OO, zO + pO);
      var sO, oO = 0,
        iO = 2 * OO;
      GO(oO++, 0, 0, zO, 0, pO, EO ? 16 : 0, -1 / 0, 1 / 0), EO || GO(oO++, 0, 0, pO, 0, zO, 1, -1 / 0, 1 / 0);
      for (; oO > 0;) {
        var lO = (oO -= 1) * KO,
          TO = FO[lO],
          uO = FO[lO + 1],
          qO = FO[lO + 2],
          xO = FO[lO + 3],
          NO = FO[lO + 4],
          IO = FO[lO + 5],
          YO = oO * cO,
          XO = fO[YO],
          aO = fO[YO + 1],
          CO = 1 & IO,
          PO = !!(16 & IO),
          rO = QO,
          WO = JO,
          AO = mO,
          eO = jO;
        if (CO && (rO = mO, WO = jO, AO = QO, eO = JO), !(2 & IO && uO >= (qO = bO(OO, TO, uO, qO, rO, WO, aO))) && !(4 & IO && (uO = DO(OO, TO, uO, qO, rO, WO, XO)) >= qO)) {
          var SO = qO - uO,
            MO = NO - xO;
          if (PO) {
            if (OO * SO * (SO + MO) < tO) {
              if (void 0 !== (sO = BO.scanComplete(OO, TO, yO, uO, qO, rO, WO, xO, NO, AO, eO))) return sO;
              continue
            }
          } else {
            if (OO * Math.min(SO, MO) < hO) {
              if (void 0 !== (sO = nO(OO, TO, yO, CO, uO, qO, rO, WO, xO, NO, AO, eO))) return sO;
              continue
            }
            if (OO * SO * MO < VO) {
              if (void 0 !== (sO = BO.scanBipartite(OO, TO, yO, CO, uO, qO, rO, WO, xO, NO, AO, eO))) return sO;
              continue
            }
          }
          var Oy = gO(OO, TO, uO, qO, rO, WO, XO, aO);
          if (uO < Oy)
            if (OO * (Oy - uO) < hO) {
              if (void 0 !== (sO = dO(OO, TO + 1, yO, uO, Oy, rO, WO, xO, NO, AO, eO))) return sO
            } else if (TO === OO - 2) {
            if (void 0 !== (sO = CO ? BO.sweepBipartite(OO, yO, xO, NO, AO, eO, uO, Oy, rO, WO) : BO.sweepBipartite(OO, yO, uO, Oy, rO, WO, xO, NO, AO, eO))) return sO
          } else GO(oO++, TO + 1, uO, Oy, xO, NO, CO, -1 / 0, 1 / 0), GO(oO++, TO + 1, xO, NO, uO, Oy, 1 ^ CO, -1 / 0, 1 / 0);
          if (Oy < qO) {
            var yy = HO(OO, TO, xO, NO, AO, eO),
              Ey = AO[iO * yy + TO],
              ky = wO(OO, TO, yy, NO, AO, eO, Ey);
            if (ky < NO && GO(oO++, TO, Oy, qO, ky, NO, (4 | CO) + (PO ? 16 : 0), Ey, aO), xO < yy && GO(oO++, TO, Oy, qO, xO, yy, (2 | CO) + (PO ? 16 : 0), XO, Ey), yy + 1 === ky) {
              if (void 0 !== (sO = PO ? vO(OO, TO, yO, Oy, qO, rO, WO, yy, AO, eO[yy]) : ZO(OO, TO, yO, CO, Oy, qO, rO, WO, yy, AO, eO[yy]))) return sO
            } else if (yy < ky) {
              var Ly;
              if (PO) {
                if (Oy < (Ly = UO(OO, TO, Oy, qO, rO, WO, Ey))) {
                  var zy = wO(OO, TO, Oy, Ly, rO, WO, Ey);
                  if (TO === OO - 2) {
                    if (Oy < zy && void 0 !== (sO = BO.sweepComplete(OO, yO, Oy, zy, rO, WO, yy, ky, AO, eO))) return sO;
                    if (zy < Ly && void 0 !== (sO = BO.sweepBipartite(OO, yO, zy, Ly, rO, WO, yy, ky, AO, eO))) return sO
                  } else Oy < zy && GO(oO++, TO + 1, Oy, zy, yy, ky, 16, -1 / 0, 1 / 0), zy < Ly && (GO(oO++, TO + 1, zy, Ly, yy, ky, 0, -1 / 0, 1 / 0), GO(oO++, TO + 1, yy, ky, zy, Ly, 1, -1 / 0, 1 / 0))
                }
              } else Oy < (Ly = CO ? RO(OO, TO, Oy, qO, rO, WO, Ey) : UO(OO, TO, Oy, qO, rO, WO, Ey)) && (TO === OO - 2 ? sO = CO ? BO.sweepBipartite(OO, yO, yy, ky, AO, eO, Oy, Ly, rO, WO) : BO.sweepBipartite(OO, yO, Oy, Ly, rO, WO, yy, ky, AO, eO) : (GO(oO++, TO + 1, Oy, Ly, yy, ky, CO, -1 / 0, 1 / 0), GO(oO++, TO + 1, yy, ky, Oy, Ly, 1 ^ CO, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var kO = EO(44227),
      LO = EO(44236),
      zO = EO(44270),
      nO = zO.partial,
      dO = zO.full,
      BO = EO(44260),
      HO = EO(44277),
      QO = EO(44279),
      hO = 128,
      VO = 1 << 22,
      tO = 1 << 22,
      gO = QO("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      wO = QO("lo===p0", ["p0"]),
      bO = QO("lo<p0", ["p0"]),
      DO = QO("hi<=p0", ["p0"]),
      UO = QO("lo<=p0&&p0<=hi", ["p0"]),
      RO = QO("lo<p0&&p0<=hi", ["p0"]),
      KO = 6,
      cO = 2,
      FO = kO.mallocInt32(1024),
      fO = kO.mallocDouble(1024);

    function GO(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
      var HO = KO * OO;
      FO[HO] = yO, FO[HO + 1] = EO, FO[HO + 2] = kO, FO[HO + 3] = LO, FO[HO + 4] = zO, FO[HO + 5] = nO;
      var QO = cO * OO;
      fO[QO] = dO, fO[QO + 1] = BO
    }

    function ZO(OO, yO, EO, kO, LO, zO, nO, dO, BO, HO, QO) {
      var hO = 2 * OO,
        VO = BO * hO,
        tO = HO[VO + yO];
      OO: for (var gO = LO, wO = LO * hO; gO < zO; ++gO, wO += hO) {
        var bO = nO[wO + yO],
          DO = nO[wO + yO + OO];
        if (!(tO < bO || DO < tO) && (!kO || tO !== bO)) {
          for (var UO, RO = dO[gO], KO = yO + 1; KO < OO; ++KO) {
            bO = nO[wO + KO], DO = nO[wO + KO + OO];
            var cO = HO[VO + KO],
              FO = HO[VO + KO + OO];
            if (DO < cO || FO < bO) continue OO
          }
          if (void 0 !== (UO = kO ? EO(QO, RO) : EO(RO, QO))) return UO
        }
      }
    }

    function vO(OO, yO, EO, kO, LO, zO, nO, dO, BO, HO) {
      var QO = 2 * OO,
        hO = dO * QO,
        VO = BO[hO + yO];
      OO: for (var tO = kO, gO = kO * QO; tO < LO; ++tO, gO += QO) {
        var wO = nO[tO];
        if (wO !== HO) {
          var bO = zO[gO + yO],
            DO = zO[gO + yO + OO];
          if (!(VO < bO || DO < VO)) {
            for (var UO = yO + 1; UO < OO; ++UO) {
              bO = zO[gO + UO], DO = zO[gO + UO + OO];
              var RO = BO[hO + UO],
                KO = BO[hO + UO + OO];
              if (DO < RO || KO < bO) continue OO
            }
            var cO = EO(wO, HO);
            if (void 0 !== cO) return cO
          }
        }
      }
    }
  },
  44277: (OO, yO, EO) => {
    OO.exports = function(OO, yO, EO, nO, dO, BO) {
      if (nO <= EO + 1) return EO;
      var HO = EO,
        QO = nO,
        hO = nO + EO >>> 1,
        VO = 2 * OO,
        tO = hO,
        gO = dO[VO * hO + yO];
      for (; HO < QO;) {
        if (QO - HO < LO) {
          zO(OO, yO, HO, QO, dO, BO), gO = dO[VO * hO + yO];
          break
        }
        var wO = QO - HO,
          bO = Math.random() * wO + HO | 0,
          DO = dO[VO * bO + yO],
          UO = Math.random() * wO + HO | 0,
          RO = dO[VO * UO + yO],
          KO = Math.random() * wO + HO | 0,
          cO = dO[VO * KO + yO];
        DO <= RO ? cO >= RO ? (tO = UO, gO = RO) : DO >= cO ? (tO = bO, gO = DO) : (tO = KO, gO = cO) : RO >= cO ? (tO = UO, gO = RO) : cO >= DO ? (tO = bO, gO = DO) : (tO = KO, gO = cO);
        for (var FO = VO * (QO - 1), fO = VO * tO, GO = 0; GO < VO; ++GO, ++FO, ++fO) {
          var ZO = dO[FO];
          dO[FO] = dO[fO], dO[fO] = ZO
        }
        var vO = BO[QO - 1];
        BO[QO - 1] = BO[tO], BO[tO] = vO;
        for (FO = VO * (QO - 1), fO = VO * (tO = kO(OO, yO, HO, QO - 1, dO, BO, gO)), GO = 0; GO < VO; ++GO, ++FO, ++fO) {
          ZO = dO[FO];
          dO[FO] = dO[fO], dO[fO] = ZO
        }
        vO = BO[QO - 1];
        if (BO[QO - 1] = BO[tO], BO[tO] = vO, hO < tO) {
          for (QO = tO - 1; HO < QO && dO[VO * (QO - 1) + yO] === gO;) QO -= 1;
          QO += 1
        } else {
          if (!(tO < hO)) break;
          for (HO = tO + 1; HO < QO && dO[VO * HO + yO] === gO;) HO += 1
        }
      }
      return kO(OO, yO, EO, hO, dO, BO, dO[VO * hO + yO])
    };
    var kO = EO(44279)("lo<p0", ["p0"]),
      LO = 8;

    function zO(OO, yO, EO, kO, LO, zO) {
      for (var nO = 2 * OO, dO = nO * (EO + 1) + yO, BO = EO + 1; BO < kO; ++BO, dO += nO)
        for (var HO = LO[dO], QO = BO, hO = nO * (BO - 1); QO > EO && LO[hO + yO] > HO; --QO, hO -= nO) {
          for (var VO = hO, tO = hO + nO, gO = 0; gO < nO; ++gO, ++VO, ++tO) {
            var wO = LO[VO];
            LO[VO] = LO[tO], LO[tO] = wO
          }
          var bO = zO[QO];
          zO[QO] = zO[QO - 1], zO[QO - 1] = bO
        }
    }
  },
  44279: OO => {
    OO.exports = function(OO, EO) {
      var kO = "abcdef".split("").concat(EO),
        LO = [];
      OO.indexOf("lo") >= 0 && LO.push("lo=e[k+n]");
      OO.indexOf("hi") >= 0 && LO.push("hi=e[k+o]");
      return kO.push(yO.replace("_", LO.join()).replace("$", OO)), Function.apply(void 0, kO)
    };
    var yO = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  44262: OO => {
    OO.exports = function(OO, kO) {
      kO <= 4 * yO ? EO(0, kO - 1, OO) : HO(0, kO - 1, OO)
    };
    var yO = 32;

    function EO(OO, yO, EO) {
      for (var kO = 2 * (OO + 1), LO = OO + 1; LO <= yO; ++LO) {
        for (var zO = EO[kO++], nO = EO[kO++], dO = LO, BO = kO - 2; dO-- > OO;) {
          var HO = EO[BO - 2],
            QO = EO[BO - 1];
          if (HO < zO) break;
          if (HO === zO && QO < nO) break;
          EO[BO] = HO, EO[BO + 1] = QO, BO -= 2
        }
        EO[BO] = zO, EO[BO + 1] = nO
      }
    }

    function kO(OO, yO, EO) {
      yO *= 2;
      var kO = EO[OO *= 2],
        LO = EO[OO + 1];
      EO[OO] = EO[yO], EO[OO + 1] = EO[yO + 1], EO[yO] = kO, EO[yO + 1] = LO
    }

    function LO(OO, yO, EO) {
      yO *= 2, EO[OO *= 2] = EO[yO], EO[OO + 1] = EO[yO + 1]
    }

    function zO(OO, yO, EO, kO) {
      yO *= 2, EO *= 2;
      var LO = kO[OO *= 2],
        zO = kO[OO + 1];
      kO[OO] = kO[yO], kO[OO + 1] = kO[yO + 1], kO[yO] = kO[EO], kO[yO + 1] = kO[EO + 1], kO[EO] = LO, kO[EO + 1] = zO
    }

    function nO(OO, yO, EO, kO, LO) {
      yO *= 2, LO[OO *= 2] = LO[yO], LO[yO] = EO, LO[OO + 1] = LO[yO + 1], LO[yO + 1] = kO
    }

    function dO(OO, yO, EO) {
      yO *= 2;
      var kO = EO[OO *= 2],
        LO = EO[yO];
      return !(kO < LO) && (kO !== LO || EO[OO + 1] > EO[yO + 1])
    }

    function BO(OO, yO, EO, kO) {
      var LO = kO[OO *= 2];
      return LO < yO || LO === yO && kO[OO + 1] < EO
    }

    function HO(OO, QO, hO) {
      var VO = (QO - OO + 1) / 6 | 0,
        tO = OO + VO,
        gO = QO - VO,
        wO = OO + QO >> 1,
        bO = wO - VO,
        DO = wO + VO,
        UO = tO,
        RO = bO,
        KO = wO,
        cO = DO,
        FO = gO,
        fO = OO + 1,
        GO = QO - 1,
        ZO = 0;
      dO(UO, RO, hO) && (ZO = UO, UO = RO, RO = ZO), dO(cO, FO, hO) && (ZO = cO, cO = FO, FO = ZO), dO(UO, KO, hO) && (ZO = UO, UO = KO, KO = ZO), dO(RO, KO, hO) && (ZO = RO, RO = KO, KO = ZO), dO(UO, cO, hO) && (ZO = UO, UO = cO, cO = ZO), dO(KO, cO, hO) && (ZO = KO, KO = cO, cO = ZO), dO(RO, FO, hO) && (ZO = RO, RO = FO, FO = ZO), dO(RO, KO, hO) && (ZO = RO, RO = KO, KO = ZO), dO(cO, FO, hO) && (ZO = cO, cO = FO, FO = ZO);
      for (var vO = hO[2 * RO], JO = hO[2 * RO + 1], pO = hO[2 * cO], mO = hO[2 * cO + 1], jO = 2 * UO, sO = 2 * KO, oO = 2 * FO, iO = 2 * tO, lO = 2 * wO, TO = 2 * gO, uO = 0; uO < 2; ++uO) {
        var qO = hO[jO + uO],
          xO = hO[sO + uO],
          NO = hO[oO + uO];
        hO[iO + uO] = qO, hO[lO + uO] = xO, hO[TO + uO] = NO
      }
      LO(bO, OO, hO), LO(DO, QO, hO);
      for (var IO = fO; IO <= GO; ++IO)
        if (BO(IO, vO, JO, hO)) IO !== fO && kO(IO, fO, hO), ++fO;
        else if (!BO(IO, pO, mO, hO))
        for (;;) {
          if (BO(GO, pO, mO, hO)) {
            BO(GO, vO, JO, hO) ? (zO(IO, fO, GO, hO), ++fO, --GO) : (kO(IO, GO, hO), --GO);
            break
          }
          if (--GO < IO) break
        }
      nO(OO, fO - 1, vO, JO, hO), nO(QO, GO + 1, pO, mO, hO), fO - 2 - OO <= yO ? EO(OO, fO - 2, hO) : HO(OO, fO - 2, hO), QO - (GO + 2) <= yO ? EO(GO + 2, QO, hO) : HO(GO + 2, QO, hO), GO - fO <= yO ? EO(fO, GO, hO) : HO(fO, GO, hO)
    }
  },
  44260: (OO, yO, EO) => {
    OO.exports = {
      init: function(OO) {
        var yO = LO.nextPow2(OO);
        BO.length < yO && (kO.free(BO), BO = kO.mallocInt32(yO));
        HO.length < yO && (kO.free(HO), HO = kO.mallocInt32(yO));
        QO.length < yO && (kO.free(QO), QO = kO.mallocInt32(yO));
        hO.length < yO && (kO.free(hO), hO = kO.mallocInt32(yO));
        VO.length < yO && (kO.free(VO), VO = kO.mallocInt32(yO));
        tO.length < yO && (kO.free(tO), tO = kO.mallocInt32(yO));
        var EO = 8 * yO;
        gO.length < EO && (kO.free(gO), gO = kO.mallocDouble(EO))
      },
      sweepBipartite: function(OO, yO, EO, kO, LO, dO, VO, tO, DO, UO) {
        for (var RO = 0, KO = 2 * OO, cO = OO - 1, FO = KO - 1, fO = EO; fO < kO; ++fO) {
          var GO = dO[fO],
            ZO = KO * fO;
          gO[RO++] = LO[ZO + cO], gO[RO++] = -(GO + 1), gO[RO++] = LO[ZO + FO], gO[RO++] = GO
        }
        for (fO = VO; fO < tO; ++fO) {
          GO = UO[fO] + nO;
          var vO = KO * fO;
          gO[RO++] = DO[vO + cO], gO[RO++] = -GO, gO[RO++] = DO[vO + FO], gO[RO++] = GO
        }
        var JO = RO >>> 1;
        zO(gO, JO);
        var pO = 0,
          mO = 0;
        for (fO = 0; fO < JO; ++fO) {
          var jO = 0 | gO[2 * fO + 1];
          if (jO >= nO) wO(QO, hO, mO--, jO = jO - nO | 0);
          else if (jO >= 0) wO(BO, HO, pO--, jO);
          else if (jO <= -nO) {
            jO = -jO - nO | 0;
            for (var sO = 0; sO < pO; ++sO) {
              if (void 0 !== (oO = yO(BO[sO], jO))) return oO
            }
            bO(QO, hO, mO++, jO)
          } else {
            jO = -jO - 1 | 0;
            for (sO = 0; sO < mO; ++sO) {
              var oO;
              if (void 0 !== (oO = yO(jO, QO[sO]))) return oO
            }
            bO(BO, HO, pO++, jO)
          }
        }
      },
      sweepComplete: function(OO, yO, EO, kO, LO, nO, dO, DO, UO, RO) {
        for (var KO = 0, cO = 2 * OO, FO = OO - 1, fO = cO - 1, GO = EO; GO < kO; ++GO) {
          var ZO = nO[GO] + 1 << 1,
            vO = cO * GO;
          gO[KO++] = LO[vO + FO], gO[KO++] = -ZO, gO[KO++] = LO[vO + fO], gO[KO++] = ZO
        }
        for (GO = dO; GO < DO; ++GO) {
          ZO = RO[GO] + 1 << 1;
          var JO = cO * GO;
          gO[KO++] = UO[JO + FO], gO[KO++] = 1 | -ZO, gO[KO++] = UO[JO + fO], gO[KO++] = 1 | ZO
        }
        var pO = KO >>> 1;
        zO(gO, pO);
        var mO = 0,
          jO = 0,
          sO = 0;
        for (GO = 0; GO < pO; ++GO) {
          var oO = 0 | gO[2 * GO + 1],
            iO = 1 & oO;
          if (GO < pO - 1 && oO >> 1 === gO[2 * GO + 3] >> 1 && (iO = 2, GO += 1), oO < 0) {
            for (var lO = -(oO >> 1) - 1, TO = 0; TO < sO; ++TO) {
              if (void 0 !== (uO = yO(VO[TO], lO))) return uO
            }
            if (0 !== iO)
              for (TO = 0; TO < mO; ++TO) {
                if (void 0 !== (uO = yO(BO[TO], lO))) return uO
              }
            if (1 !== iO)
              for (TO = 0; TO < jO; ++TO) {
                var uO;
                if (void 0 !== (uO = yO(QO[TO], lO))) return uO
              }
            0 === iO ? bO(BO, HO, mO++, lO) : 1 === iO ? bO(QO, hO, jO++, lO) : 2 === iO && bO(VO, tO, sO++, lO)
          } else {
            lO = (oO >> 1) - 1;
            0 === iO ? wO(BO, HO, mO--, lO) : 1 === iO ? wO(QO, hO, jO--, lO) : 2 === iO && wO(VO, tO, sO--, lO)
          }
        }
      },
      scanBipartite: function(OO, yO, EO, kO, LO, dO, QO, hO, VO, tO, DO, UO) {
        var RO = 0,
          KO = 2 * OO,
          cO = yO,
          FO = yO + OO,
          fO = 1,
          GO = 1;
        kO ? GO = nO : fO = nO;
        for (var ZO = LO; ZO < dO; ++ZO) {
          var vO = ZO + fO,
            JO = KO * ZO;
          gO[RO++] = QO[JO + cO], gO[RO++] = -vO, gO[RO++] = QO[JO + FO], gO[RO++] = vO
        }
        for (ZO = VO; ZO < tO; ++ZO) {
          vO = ZO + GO;
          var pO = KO * ZO;
          gO[RO++] = DO[pO + cO], gO[RO++] = -vO
        }
        var mO = RO >>> 1;
        zO(gO, mO);
        var jO = 0;
        for (ZO = 0; ZO < mO; ++ZO) {
          var sO = 0 | gO[2 * ZO + 1];
          if (sO < 0) {
            var oO = !1;
            if ((vO = -sO) >= nO ? (oO = !kO, vO -= nO) : (oO = !!kO, vO -= 1), oO) bO(BO, HO, jO++, vO);
            else {
              var iO = UO[vO],
                lO = KO * vO,
                TO = DO[lO + yO + 1],
                uO = DO[lO + yO + 1 + OO];
              OO: for (var qO = 0; qO < jO; ++qO) {
                var xO = BO[qO],
                  NO = KO * xO;
                if (!(uO < QO[NO + yO + 1] || QO[NO + yO + 1 + OO] < TO)) {
                  for (var IO = yO + 2; IO < OO; ++IO)
                    if (DO[lO + IO + OO] < QO[NO + IO] || QO[NO + IO + OO] < DO[lO + IO]) continue OO;
                  var YO, XO = hO[xO];
                  if (void 0 !== (YO = kO ? EO(iO, XO) : EO(XO, iO))) return YO
                }
              }
            }
          } else wO(BO, HO, jO--, sO - fO)
        }
      },
      scanComplete: function(OO, yO, EO, kO, LO, dO, HO, QO, hO, VO, tO) {
        for (var wO = 0, bO = 2 * OO, DO = yO, UO = yO + OO, RO = kO; RO < LO; ++RO) {
          var KO = RO + nO,
            cO = bO * RO;
          gO[wO++] = dO[cO + DO], gO[wO++] = -KO, gO[wO++] = dO[cO + UO], gO[wO++] = KO
        }
        for (RO = QO; RO < hO; ++RO) {
          KO = RO + 1;
          var FO = bO * RO;
          gO[wO++] = VO[FO + DO], gO[wO++] = -KO
        }
        var fO = wO >>> 1;
        zO(gO, fO);
        var GO = 0;
        for (RO = 0; RO < fO; ++RO) {
          var ZO = 0 | gO[2 * RO + 1];
          if (ZO < 0) {
            if ((KO = -ZO) >= nO) BO[GO++] = KO - nO;
            else {
              var vO = tO[KO -= 1],
                JO = bO * KO,
                pO = VO[JO + yO + 1],
                mO = VO[JO + yO + 1 + OO];
              OO: for (var jO = 0; jO < GO; ++jO) {
                var sO = BO[jO],
                  oO = HO[sO];
                if (oO === vO) break;
                var iO = bO * sO;
                if (!(mO < dO[iO + yO + 1] || dO[iO + yO + 1 + OO] < pO)) {
                  for (var lO = yO + 2; lO < OO; ++lO)
                    if (VO[JO + lO + OO] < dO[iO + lO] || dO[iO + lO + OO] < VO[JO + lO]) continue OO;
                  var TO = EO(oO, vO);
                  if (void 0 !== TO) return TO
                }
              }
            }
          } else {
            for (KO = ZO - nO, jO = GO - 1; jO >= 0; --jO)
              if (BO[jO] === KO) {
                for (lO = jO + 1; lO < GO; ++lO) BO[lO - 1] = BO[lO];
                break
              }-- GO
          }
        }
      }
    };
    var kO = EO(44227),
      LO = EO(44236),
      zO = EO(44262),
      nO = 1 << 28,
      dO = 1024,
      BO = kO.mallocInt32(dO),
      HO = kO.mallocInt32(dO),
      QO = kO.mallocInt32(dO),
      hO = kO.mallocInt32(dO),
      VO = kO.mallocInt32(dO),
      tO = kO.mallocInt32(dO),
      gO = kO.mallocDouble(8192);

    function wO(OO, yO, EO, kO) {
      var LO = yO[kO],
        zO = OO[EO - 1];
      OO[LO] = zO, yO[zO] = LO
    }

    function bO(OO, yO, EO, kO) {
      OO[EO] = kO, yO[kO] = EO
    }
  },
  44242: OO => {
    function yO(OO, EO, kO) {
      var LO = 0 | OO[kO];
      if (LO <= 0) return [];
      var zO, nO = new Array(LO);
      if (kO === OO.length - 1)
        for (zO = 0; zO < LO; ++zO) nO[zO] = EO;
      else
        for (zO = 0; zO < LO; ++zO) nO[zO] = yO(OO, EO, kO + 1);
      return nO
    }
    OO.exports = function(OO, EO) {
      switch ("undefined" === typeof EO && (EO = 0), typeof OO) {
        case "number":
          if (OO > 0) return function(OO, yO) {
            var EO, kO;
            for (EO = new Array(OO), kO = 0; kO < OO; ++kO) EO[kO] = yO;
            return EO
          }(0 | OO, EO);
          break;
        case "object":
          if ("number" === typeof OO.length) return yO(OO, EO, 0)
      }
      return []
    }
  },
  44187: (OO, yO, EO) => {
    OO.exports = function() {
      var OO = this;
      this.components = {}, this.comps = this.components;
      var yO = this.components,
        EO = 1,
        LO = {},
        zO = [],
        nO = [],
        dO = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function BO(OO, EO) {
        var kO = yO[EO],
          zO = LO[EO],
          nO = zO.hash[OO];
        nO && (zO.remove(OO), kO.pT && (kO.multi ? (nO.forEach((yO => {
          yO && kO.pT(OO, yO)
        })), nO.length = 0) : kO.pT(OO, nO)), dO.removals.push(zO), HO())
      }

      function HO() {
        dO.timeout || (dO.timeout = !0, setTimeout(QO, 1))
      }

      function QO() {
        dO.timeout = !1, hO()
      }

      function hO() {
        dO.multiComps.length && function(OO) {
          for (var yO = 0; yO < OO.length; yO++) {
            var {
              entID: EO,
              data: kO
            } = OO[yO], LO = kO.hash[EO];
            if (LO) {
              for (var zO = 0; zO < LO.length; zO++) LO[zO] || (LO.splice(zO, 1), zO--);
              0 === LO.length && (kO.remove(EO), dO.removals.push(kO))
            }
          }
          OO.length = 0
        }(dO.multiComps), dO.removals.length && function(OO) {
          for (var yO = 0; yO < OO.length; yO++) {
            OO[yO].flush()
          }
          OO.length = 0
        }(dO.removals)
      }
      this.pLO = LO, this._systems = zO, this._renderSystems = nO, this.jLO = function(yO) {
        var kO = EO++;
        return Array.isArray(yO) && yO.forEach((yO => OO.i_(kO, yO))), kO
      }, this.deleteEntity = function(yO) {
        return Object.keys(LO).forEach((OO => {
          LO[OO].hash[yO] && BO(yO, OO)
        })), OO
      }, this.mLO = function(OO) {
        if (!OO) throw new Error("Missing component definition");
        var EO = OO.name;
        if (!EO) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof EO) throw new Error("Component name must be a string.");
        if ("" === EO) throw new Error("Component name must be a non-empty string.");
        if (LO[EO]) throw new Error(`Component ${EO} already exists.`);
        var dO = {};
        return dO.name = EO, dO.multi = !!OO.multi, dO.order = isNaN(OO.order) ? 99 : OO.order, dO.stateConstructor = OO.stateConstructor || null, dO.state = OO.state || {}, dO.lG = OO.lG || null, dO.pT = OO.pT || null, dO.system = OO.system || null, dO.VZ = OO.VZ || null, yO[EO] = dO, LO[EO] = new kO, LO[EO]._pendingMultiCleanup = !1, LO[EO]._multiCleanupIDs = dO.multi ? [] : null, dO.system && (zO.push(EO), zO.sort(((OO, EO) => yO[OO].order - yO[EO].order))), dO.VZ && (nO.push(EO), nO.sort(((OO, EO) => yO[OO].order - yO[EO].order))), EO
      }, this.overwriteComponent = function(OO, EO) {
        var kO = yO[OO];
        if (!kO) throw new Error(`Unknown component: ${OO}`);
        if (!EO) throw new Error("Missing component definition");
        if (kO.name !== EO.name) throw new Error("Overwriting component must use the same name property.");
        var dO = {};
        dO.name = OO, dO.multi = !!EO.multi, dO.order = isNaN(EO.order) ? 99 : EO.order, dO.state = EO.state || {}, dO.lG = EO.lG || null, dO.pT = EO.pT || null, dO.system = EO.system || null, dO.VZ = EO.VZ || null, yO[OO] = dO, LO[OO]._pendingMultiCleanup = !1, LO[OO]._multiCleanupIDs = dO.multi ? [] : null;
        var BO = zO.indexOf(OO);
        dO.system && BO < 0 && zO.push(OO), !dO.system && BO >= 0 && zO.splice(BO, 1), zO.sort(((OO, EO) => yO[OO].order - yO[EO].order));
        var HO = nO.indexOf(OO);
        dO.VZ && HO < 0 && nO.push(OO), !dO.VZ && HO >= 0 && nO.splice(HO, 1), nO.sort(((OO, EO) => yO[OO].order - yO[EO].order));
        var QO = dO.state;
        return this.oLO(OO).forEach((OO => {
          for (var yO in QO) yO in OO || (OO[yO] = QO[yO]);
          dO.lG && dO.lG(OO.iLO, OO)
        })), OO
      }, this.deleteComponent = function(EO) {
        var kO = LO[EO];
        if (!kO) throw new Error(`Unknown component: ${EO}`);
        kO.flush(), kO.list.forEach((OO => {
          OO && BO(OO.iLO || OO[0].iLO, EO)
        }));
        var dO = zO.indexOf(EO),
          HO = nO.indexOf(EO);
        return dO > -1 && zO.splice(dO, 1), HO > -1 && nO.splice(HO, 1), LO[EO].dispose(), delete LO[EO], delete yO[EO], OO
      }, this.i_ = function(OO, EO, kO) {
        var zO, nO = yO[EO],
          dO = LO[EO];
        if (!dO) throw new Error(`Unknown component: ${EO}.`);
        if (dO.hash[OO] && !nO.multi) throw new Error(`Entity ${OO} already has component: ${EO}.`);
        if (nO.stateConstructor) {
          if (!(zO = new nO.stateConstructor).hasOwnProperty("iLO")) throw new Error(`Component ${nO.name} stateConstructor type does not have property __id`);
          Object.assign(zO, nO.state, kO)
        } else zO = {
          iLO: OO,
          ...nO.state,
          ...kO
        };
        if (zO.iLO = OO, nO.multi) {
          var BO = dO.hash[OO];
          BO || (BO = [], dO.add(OO, BO)), BO.push(zO)
        } else dO.add(OO, zO);
        return nO.lG && nO.lG(OO, zO), this
      }, this.lLO = function(OO, yO) {
        var EO = LO[yO];
        if (!EO) throw new Error(`Unknown component: ${yO}.`);
        return !!EO.hash[OO]
      }, this.sLO = function(yO, EO) {
        if (!LO[EO]) throw new Error(`Unknown component: ${EO}.`);
        return BO(yO, EO), OO
      }, this.getState = function(OO, yO) {
        var EO = LO[yO];
        if (!EO) throw new Error(`Unknown component: ${yO}.`);
        return EO.hash[OO]
      }, this.oLO = function(OO) {
        var yO = LO[OO];
        if (!yO) throw new Error(`Unknown component: ${OO}.`);
        return hO(), yO.list
      }, this.TLO = function(OO) {
        if (!LO[OO]) throw new Error(`Unknown component: ${OO}.`);
        var yO = LO[OO].hash;
        return OO => yO[OO]
      }, this.uLO = function(OO) {
        if (!LO[OO]) throw new Error(`Unknown component: ${OO}.`);
        var yO = LO[OO].hash;
        return OO => !!yO[OO]
      }, this.xh = function(EO) {
        hO();
        for (var kO = 0; kO < zO.length; kO++) {
          var nO = zO[kO],
            dO = yO[nO],
            BO = LO[nO];
          dO.system(EO, BO.list), hO()
        }
        return OO
      }, this.render = function(EO) {
        hO();
        for (var kO = 0; kO < nO.length; kO++) {
          var zO = nO[kO],
            dO = yO[zO],
            BO = LO[zO];
          dO.VZ(EO, BO.list), hO()
        }
        return OO
      }, this.removeMultiComponent = function(EO, kO, zO) {
        var nO = yO[kO],
          BO = LO[kO];
        if (!BO) throw new Error(`Unknown component: ${kO}.`);
        if (!nO.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(OO, yO, EO, kO) {
          var LO = EO.hash[OO];
          if (LO) {
            var zO = LO[kO];
            zO && (LO[kO] = null, yO.pT && yO.pT(OO, zO), dO.multiComps.push({
              entID: OO,
              data: EO
            }), HO())
          }
        }(EO, nO, BO, zO), OO
      }
    };
    var kO = EO(44194)
  },
  44194: OO => {
    function yO(OO, yO) {
      var EO = OO._map[yO];
      if (delete OO.hash[yO], delete OO._map[yO], EO === OO.list.length - 1) OO.list.pop(), OO._idList.pop();
      else {
        var kO = OO.list.pop();
        OO.list[EO] = kO;
        var LO = OO._idList.pop();
        OO._idList[EO] = LO, OO._map[LO] = EO
      }
    }
    OO.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(OO, yO) {
        if ("number" === typeof this._map[OO]) {
          var EO = this._map[OO];
          this.hash[OO] = yO, this.list[EO] = yO, this._idList[EO] = OO
        } else this._map[OO] = this.list.length, this.hash[OO] = yO, this.list.push(yO), this._idList.push(OO)
      }
      remove(OO) {
        var yO = this._map[OO];
        this.hash[OO] = null, this.list[yO] = null, this._pendingRemovals.push(OO)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var OO = 0; OO < this._pendingRemovals.length; OO++) {
          var EO = this._pendingRemovals[OO];
          null === this.hash[EO] && yO(this, EO)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  44130: OO => {
    OO.exports = function(OO) {
      for (var yO = new Array(OO), EO = 0; EO < OO; ++EO) yO[EO] = EO;
      return yO
    }
  },
  44136: OO => {
    function yO(OO) {
      return !!OO.constructor && "function" === typeof OO.constructor.isBuffer && OO.constructor.isBuffer(OO)
    }
    OO.exports = function(OO) {
      return null != OO && (yO(OO) || function(OO) {
        return "function" === typeof OO.readFloatLE && "function" === typeof OO.slice && yO(OO.slice(0, 0))
      }(OO) || !!OO._isBuffer)
    }
  },
  44327: (OO, yO, EO) => {
    OO = EO.nmd(OO);
    var kO = "__lodash_hash_undefined__",
      LO = 9007199254740991,
      zO = "[object Arguments]",
      nO = "[object Boolean]",
      dO = "[object Date]",
      BO = "[object Function]",
      HO = "[object GeneratorFunction]",
      QO = "[object Map]",
      hO = "[object Number]",
      VO = "[object Object]",
      tO = "[object Promise]",
      gO = "[object RegExp]",
      wO = "[object Set]",
      bO = "[object String]",
      DO = "[object Symbol]",
      UO = "[object WeakMap]",
      RO = "[object ArrayBuffer]",
      KO = "[object DataView]",
      cO = "[object Float32Array]",
      FO = "[object Float64Array]",
      fO = "[object Int8Array]",
      GO = "[object Int16Array]",
      ZO = "[object Int32Array]",
      vO = "[object Uint8Array]",
      JO = "[object Uint8ClampedArray]",
      pO = "[object Uint16Array]",
      mO = "[object Uint32Array]",
      jO = /\w*$/,
      sO = /^\[object .+?Constructor\]$/,
      oO = /^(?:0|[1-9]\d*)$/,
      iO = {};
    iO[zO] = iO["[object Array]"] = iO[RO] = iO[KO] = iO[nO] = iO[dO] = iO[cO] = iO[FO] = iO[fO] = iO[GO] = iO[ZO] = iO[QO] = iO[hO] = iO[VO] = iO[gO] = iO[wO] = iO[bO] = iO[DO] = iO[vO] = iO[JO] = iO[pO] = iO[mO] = !0, iO["[object Error]"] = iO[BO] = iO[UO] = !1;
    var lO = "object" == typeof EO.g && EO.g && EO.g.Object === Object && EO.g,
      TO = "object" == typeof self && self && self.Object === Object && self,
      uO = lO || TO || Function("return this")(),
      qO = yO && !yO.nodeType && yO,
      xO = qO && OO && !OO.nodeType && OO,
      NO = xO && xO.exports === qO;

    function IO(OO, yO) {
      return OO.set(yO[0], yO[1]), OO
    }

    function YO(OO, yO) {
      return OO.add(yO), OO
    }

    function XO(OO, yO, EO, kO) {
      var LO = -1,
        zO = OO ? OO.length : 0;
      for (kO && zO && (EO = OO[++LO]); ++LO < zO;) EO = yO(EO, OO[LO], LO, OO);
      return EO
    }

    function aO(OO) {
      var yO = !1;
      if (null != OO && "function" != typeof OO.toString) try {
        yO = !!(OO + "")
      } catch (EO) {}
      return yO
    }

    function CO(OO) {
      var yO = -1,
        EO = Array(OO.size);
      return OO.forEach((function(OO, kO) {
        EO[++yO] = [kO, OO]
      })), EO
    }

    function PO(OO, yO) {
      return function(EO) {
        return OO(yO(EO))
      }
    }

    function rO(OO) {
      var yO = -1,
        EO = Array(OO.size);
      return OO.forEach((function(OO) {
        EO[++yO] = OO
      })), EO
    }
    var WO = Array.prototype,
      AO = Function.prototype,
      eO = Object.prototype,
      SO = uO["__core-js_shared__"],
      MO = function() {
        var OO = /[^.]+$/.exec(SO && SO.keys && SO.keys.IE_PROTO || "");
        return OO ? "Symbol(src)_1." + OO : ""
      }(),
      Oy = AO.toString,
      yy = eO.hasOwnProperty,
      Ey = eO.toString,
      ky = RegExp("^" + Oy.call(yy).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      Ly = NO ? uO.Hh : void 0,
      zy = uO.Symbol,
      ny = uO.Uint8Array,
      dy = PO(Object.getPrototypeOf, Object),
      By = Object.create,
      Hy = eO.propertyIsEnumerable,
      Qy = WO.splice,
      hy = Object.getOwnPropertySymbols,
      Vy = Ly ? Ly.isBuffer : void 0,
      ty = PO(Object.keys, Object),
      gy = Ny(uO, "DataView"),
      wy = Ny(uO, "Map"),
      by = Ny(uO, "Promise"),
      Dy = Ny(uO, "Set"),
      Uy = Ny(uO, "WeakMap"),
      Ry = Ny(Object, "create"),
      Ky = Cy(gy),
      cy = Cy(wy),
      Fy = Cy(by),
      fy = Cy(Dy),
      Gy = Cy(Uy),
      Zy = zy ? zy.prototype : void 0,
      vy = Zy ? Zy.valueOf : void 0;

    function Jy(OO) {
      var yO = -1,
        EO = OO ? OO.length : 0;
      for (this.clear(); ++yO < EO;) {
        var kO = OO[yO];
        this.set(kO[0], kO[1])
      }
    }

    function py(OO) {
      var yO = -1,
        EO = OO ? OO.length : 0;
      for (this.clear(); ++yO < EO;) {
        var kO = OO[yO];
        this.set(kO[0], kO[1])
      }
    }

    function my(OO) {
      var yO = -1,
        EO = OO ? OO.length : 0;
      for (this.clear(); ++yO < EO;) {
        var kO = OO[yO];
        this.set(kO[0], kO[1])
      }
    }

    function jy(OO) {
      this.__data__ = new py(OO)
    }

    function sy(OO, yO) {
      var EO = ry(OO) || function(OO) {
          return function(OO) {
            return function(OO) {
              return !!OO && "object" == typeof OO
            }(OO) && Wy(OO)
          }(OO) && yy.call(OO, "callee") && (!Hy.call(OO, "callee") || Ey.call(OO) == zO)
        }(OO) ? function(OO, yO) {
          for (var EO = -1, kO = Array(OO); ++EO < OO;) kO[EO] = yO(EO);
          return kO
        }(OO.length, String) : [],
        kO = EO.length,
        LO = !!kO;
      for (var nO in OO) !yO && !yy.call(OO, nO) || LO && ("length" == nO || Xy(nO, kO)) || EO.push(nO);
      return EO
    }

    function oy(OO, yO, EO) {
      var kO = OO[yO];
      yy.call(OO, yO) && Py(kO, EO) && (void 0 !== EO || yO in OO) || (OO[yO] = EO)
    }

    function iy(OO, yO) {
      for (var EO = OO.length; EO--;)
        if (Py(OO[EO][0], yO)) return EO;
      return -1
    }

    function ly(OO, yO, EO, kO, LO, tO, UO) {
      var sO;
      if (kO && (sO = tO ? kO(OO, LO, tO, UO) : kO(OO)), void 0 !== sO) return sO;
      if (!Sy(OO)) return OO;
      var oO = ry(OO);
      if (oO) {
        if (sO = function(OO) {
            var yO = OO.length,
              EO = OO.constructor(yO);
            yO && "string" == typeof OO[0] && yy.call(OO, "index") && (EO.index = OO.index, EO.input = OO.input);
            return EO
          }(OO), !yO) return function(OO, yO) {
          var EO = -1,
            kO = OO.length;
          yO || (yO = Array(kO));
          for (; ++EO < kO;) yO[EO] = OO[EO];
          return yO
        }(OO, sO)
      } else {
        var lO = Yy(OO),
          TO = lO == BO || lO == HO;
        if (Ay(OO)) return function(OO, yO) {
          if (yO) return OO.slice();
          var EO = new OO.constructor(OO.length);
          return OO.copy(EO), EO
        }(OO, yO);
        if (lO == VO || lO == zO || TO && !tO) {
          if (aO(OO)) return tO ? OO : {};
          if (sO = function(OO) {
              return "function" != typeof OO.constructor || ay(OO) ? {} : (yO = dy(OO), Sy(yO) ? By(yO) : {});
              var yO
            }(TO ? {} : OO), !yO) return function(OO, yO) {
            return qy(OO, Iy(OO), yO)
          }(OO, function(OO, yO) {
            return OO && qy(yO, My(yO), OO)
          }(sO, OO))
        } else {
          if (!iO[lO]) return tO ? OO : {};
          sO = function(OO, yO, EO, kO) {
            var LO = OO.constructor;
            switch (yO) {
              case RO:
                return uy(OO);
              case nO:
              case dO:
                return new LO(+OO);
              case KO:
                return function(OO, yO) {
                  var EO = yO ? uy(OO.buffer) : OO.buffer;
                  return new OO.constructor(EO, OO.byteOffset, OO.byteLength)
                }(OO, kO);
              case cO:
              case FO:
              case fO:
              case GO:
              case ZO:
              case vO:
              case JO:
              case pO:
              case mO:
                return function(OO, yO) {
                  var EO = yO ? uy(OO.buffer) : OO.buffer;
                  return new OO.constructor(EO, OO.byteOffset, OO.length)
                }(OO, kO);
              case QO:
                return function(OO, yO, EO) {
                  var kO = yO ? EO(CO(OO), !0) : CO(OO);
                  return XO(kO, IO, new OO.constructor)
                }(OO, kO, EO);
              case hO:
              case bO:
                return new LO(OO);
              case gO:
                return function(OO) {
                  var yO = new OO.constructor(OO.source, jO.exec(OO));
                  return yO.lastIndex = OO.lastIndex, yO
                }(OO);
              case wO:
                return function(OO, yO, EO) {
                  var kO = yO ? EO(rO(OO), !0) : rO(OO);
                  return XO(kO, YO, new OO.constructor)
                }(OO, kO, EO);
              case DO:
                return zO = OO, vy ? Object(vy.call(zO)) : {}
            }
            var zO
          }(OO, lO, ly, yO)
        }
      }
      UO || (UO = new jy);
      var uO = UO.get(OO);
      if (uO) return uO;
      if (UO.set(OO, sO), !oO) var qO = EO ? function(OO) {
        return function(OO, yO, EO) {
          var kO = yO(OO);
          return ry(OO) ? kO : function(OO, yO) {
            for (var EO = -1, kO = yO.length, LO = OO.length; ++EO < kO;) OO[LO + EO] = yO[EO];
            return OO
          }(kO, EO(OO))
        }(OO, My, Iy)
      }(OO) : My(OO);
      return function(OO, yO) {
        for (var EO = -1, kO = OO ? OO.length : 0; ++EO < kO && !1 !== yO(OO[EO], EO, OO););
      }(qO || OO, (function(LO, zO) {
        qO && (LO = OO[zO = LO]), oy(sO, zO, ly(LO, yO, EO, kO, zO, OO, UO))
      })), sO
    }

    function Ty(OO) {
      return !(!Sy(OO) || (yO = OO, MO && MO in yO)) && (ey(OO) || aO(OO) ? ky : sO).test(Cy(OO));
      var yO
    }

    function uy(OO) {
      var yO = new OO.constructor(OO.byteLength);
      return new ny(yO).set(new ny(OO)), yO
    }

    function qy(OO, yO, EO, kO) {
      EO || (EO = {});
      for (var LO = -1, zO = yO.length; ++LO < zO;) {
        var nO = yO[LO],
          dO = kO ? kO(EO[nO], OO[nO], nO, EO, OO) : void 0;
        oy(EO, nO, void 0 === dO ? OO[nO] : dO)
      }
      return EO
    }

    function xy(OO, yO) {
      var EO = OO.__data__;
      return function(OO) {
        var yO = typeof OO;
        return "string" == yO || "number" == yO || "symbol" == yO || "boolean" == yO ? "__proto__" !== OO : null === OO
      }(yO) ? EO["string" == typeof yO ? "string" : "hash"] : EO.map
    }

    function Ny(OO, yO) {
      var EO = function(OO, yO) {
        return null == OO ? void 0 : OO[yO]
      }(OO, yO);
      return Ty(EO) ? EO : void 0
    }
    Jy.prototype.clear = function() {
      this.__data__ = Ry ? Ry(null) : {}
    }, Jy.prototype.delete = function(OO) {
      return this.has(OO) && delete this.__data__[OO]
    }, Jy.prototype.get = function(OO) {
      var yO = this.__data__;
      if (Ry) {
        var EO = yO[OO];
        return EO === kO ? void 0 : EO
      }
      return yy.call(yO, OO) ? yO[OO] : void 0
    }, Jy.prototype.has = function(OO) {
      var yO = this.__data__;
      return Ry ? void 0 !== yO[OO] : yy.call(yO, OO)
    }, Jy.prototype.set = function(OO, yO) {
      return this.__data__[OO] = Ry && void 0 === yO ? kO : yO, this
    }, py.prototype.clear = function() {
      this.__data__ = []
    }, py.prototype.delete = function(OO) {
      var yO = this.__data__,
        EO = iy(yO, OO);
      return !(EO < 0) && (EO == yO.length - 1 ? yO.pop() : Qy.call(yO, EO, 1), !0)
    }, py.prototype.get = function(OO) {
      var yO = this.__data__,
        EO = iy(yO, OO);
      return EO < 0 ? void 0 : yO[EO][1]
    }, py.prototype.has = function(OO) {
      return iy(this.__data__, OO) > -1
    }, py.prototype.set = function(OO, yO) {
      var EO = this.__data__,
        kO = iy(EO, OO);
      return kO < 0 ? EO.push([OO, yO]) : EO[kO][1] = yO, this
    }, my.prototype.clear = function() {
      this.__data__ = {
        hash: new Jy,
        map: new(wy || py),
        string: new Jy
      }
    }, my.prototype.delete = function(OO) {
      return xy(this, OO).delete(OO)
    }, my.prototype.get = function(OO) {
      return xy(this, OO).get(OO)
    }, my.prototype.has = function(OO) {
      return xy(this, OO).has(OO)
    }, my.prototype.set = function(OO, yO) {
      return xy(this, OO).set(OO, yO), this
    }, jy.prototype.clear = function() {
      this.__data__ = new py
    }, jy.prototype.delete = function(OO) {
      return this.__data__.delete(OO)
    }, jy.prototype.get = function(OO) {
      return this.__data__.get(OO)
    }, jy.prototype.has = function(OO) {
      return this.__data__.has(OO)
    }, jy.prototype.set = function(OO, yO) {
      var EO = this.__data__;
      if (EO instanceof py) {
        var kO = EO.__data__;
        if (!wy || kO.length < 199) return kO.push([OO, yO]), this;
        EO = this.__data__ = new my(kO)
      }
      return EO.set(OO, yO), this
    };
    var Iy = hy ? PO(hy, Object) : function() {
        return []
      },
      Yy = function(OO) {
        return Ey.call(OO)
      };

    function Xy(OO, yO) {
      return !!(yO = null == yO ? LO : yO) && ("number" == typeof OO || oO.test(OO)) && OO > -1 && OO % 1 == 0 && OO < yO
    }

    function ay(OO) {
      var yO = OO && OO.constructor;
      return OO === ("function" == typeof yO && yO.prototype || eO)
    }

    function Cy(OO) {
      if (null != OO) {
        try {
          return Oy.call(OO)
        } catch (yO) {}
        try {
          return OO + ""
        } catch (yO) {}
      }
      return ""
    }

    function Py(OO, yO) {
      return OO === yO || OO !== OO && yO !== yO
    }(gy && Yy(new gy(new ArrayBuffer(1))) != KO || wy && Yy(new wy) != QO || by && Yy(by.resolve()) != tO || Dy && Yy(new Dy) != wO || Uy && Yy(new Uy) != UO) && (Yy = function(OO) {
      var yO = Ey.call(OO),
        EO = yO == VO ? OO.constructor : void 0,
        kO = EO ? Cy(EO) : void 0;
      if (kO) switch (kO) {
        case Ky:
          return KO;
        case cy:
          return QO;
        case Fy:
          return tO;
        case fy:
          return wO;
        case Gy:
          return UO
      }
      return yO
    });
    var ry = Array.isArray;

    function Wy(OO) {
      return null != OO && function(OO) {
        return "number" == typeof OO && OO > -1 && OO % 1 == 0 && OO <= LO
      }(OO.length) && !ey(OO)
    }
    var Ay = Vy || function() {
      return !1
    };

    function ey(OO) {
      var yO = Sy(OO) ? Ey.call(OO) : "";
      return yO == BO || yO == HO
    }

    function Sy(OO) {
      var yO = typeof OO;
      return !!OO && ("object" == yO || "function" == yO)
    }

    function My(OO) {
      return Wy(OO) ? sy(OO) : function(OO) {
        if (!ay(OO)) return ty(OO);
        var yO = [];
        for (var EO in Object(OO)) yy.call(OO, EO) && "constructor" != EO && yO.push(EO);
        return yO
      }(OO)
    }
    OO.exports = function(OO) {
      return ly(OO, !0, !0)
    }
  },
  44125: (OO, yO, EO) => {
    var kO = EO(44130),
      LO = EO(44136),
      zO = "undefined" !== typeof Float64Array;

    function nO(OO, yO) {
      return OO[0] - yO[0]
    }

    function dO() {
      var OO, yO = this.stride,
        EO = new Array(yO.length);
      for (OO = 0; OO < EO.length; ++OO) EO[OO] = [Math.abs(yO[OO]), OO];
      EO.sort(nO);
      var kO = new Array(EO.length);
      for (OO = 0; OO < kO.length; ++OO) kO[OO] = EO[OO][1];
      return kO
    }

    function BO(OO, yO) {
      var EO = ["View", yO, "d", OO].join("");
      yO < 0 && (EO = "View_Nil" + OO);
      var LO = "generic" === OO;
      if (-1 === yO) {
        var zO = "function " + EO + "(a){this.data=a;};var proto=" + EO + ".prototype;proto.dtype='" + OO + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + EO + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + EO + "(a){return new " + EO + "(a);}";
        return new Function(zO)()
      }
      if (0 === yO) {
        zO = "function " + EO + "(a,d) {this.data = a;this.offset = d};var proto=" + EO + ".prototype;proto.dtype='" + OO + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + EO + "_copy() {return new " + EO + "(this.data,this.offset)};proto.pick=function " + EO + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + EO + "_get(){return " + (LO ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + EO + "_set(v){return " + (LO ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + EO + "(a,b,c,d){return new " + EO + "(a,d)}";
        return new Function("TrivialArray", zO)(HO[OO][0])
      }
      zO = ["'use strict'"];
      var nO = kO(yO),
        BO = nO.map((function(OO) {
          return "i" + OO
        })),
        QO = "this.offset+" + nO.map((function(OO) {
          return "this.stride[" + OO + "]*i" + OO
        })).join("+"),
        hO = nO.map((function(OO) {
          return "b" + OO
        })).join(","),
        VO = nO.map((function(OO) {
          return "c" + OO
        })).join(",");
      zO.push("function " + EO + "(a," + hO + "," + VO + ",d){this.data=a", "this.shape=[" + hO + "]", "this.stride=[" + VO + "]", "this.offset=d|0}", "var proto=" + EO + ".prototype", "proto.dtype='" + OO + "'", "proto.dimension=" + yO), zO.push("Object.defineProperty(proto,'size',{get:function " + EO + "_size(){return " + nO.map((function(OO) {
        return "this.shape[" + OO + "]"
      })).join("*"), "}})"), 1 === yO ? zO.push("proto.order=[0]") : (zO.push("Object.defineProperty(proto,'order',{get:"), yO < 4 ? (zO.push("function " + EO + "_order(){"), 2 === yO ? zO.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === yO && zO.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : zO.push("ORDER})")), zO.push("proto.set=function " + EO + "_set(" + BO.join(",") + ",v){"), LO ? zO.push("return this.data.set(" + QO + ",v)}") : zO.push("return this.data[" + QO + "]=v}"), zO.push("proto.get=function " + EO + "_get(" + BO.join(",") + "){"), LO ? zO.push("return this.data.get(" + QO + ")}") : zO.push("return this.data[" + QO + "]}"), zO.push("proto.index=function " + EO + "_index(", BO.join(), "){return " + QO + "}"), zO.push("proto.hi=function " + EO + "_hi(" + BO.join(",") + "){return new " + EO + "(this.data," + nO.map((function(OO) {
        return ["(typeof i", OO, "!=='number'||i", OO, "<0)?this.shape[", OO, "]:i", OO, "|0"].join("")
      })).join(",") + "," + nO.map((function(OO) {
        return "this.stride[" + OO + "]"
      })).join(",") + ",this.offset)}");
      var tO = nO.map((function(OO) {
          return "a" + OO + "=this.shape[" + OO + "]"
        })),
        gO = nO.map((function(OO) {
          return "c" + OO + "=this.stride[" + OO + "]"
        }));
      zO.push("proto.lo=function " + EO + "_lo(" + BO.join(",") + "){var b=this.offset,d=0," + tO.join(",") + "," + gO.join(","));
      for (var wO = 0; wO < yO; ++wO) zO.push("if(typeof i" + wO + "==='number'&&i" + wO + ">=0){d=i" + wO + "|0;b+=c" + wO + "*d;a" + wO + "-=d}");
      zO.push("return new " + EO + "(this.data," + nO.map((function(OO) {
        return "a" + OO
      })).join(",") + "," + nO.map((function(OO) {
        return "c" + OO
      })).join(",") + ",b)}"), zO.push("proto.step=function " + EO + "_step(" + BO.join(",") + "){var " + nO.map((function(OO) {
        return "a" + OO + "=this.shape[" + OO + "]"
      })).join(",") + "," + nO.map((function(OO) {
        return "b" + OO + "=this.stride[" + OO + "]"
      })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
      for (wO = 0; wO < yO; ++wO) zO.push("if(typeof i" + wO + "==='number'){d=i" + wO + "|0;if(d<0){c+=b" + wO + "*(a" + wO + "-1);a" + wO + "=ceil(-a" + wO + "/d)}else{a" + wO + "=ceil(a" + wO + "/d)}b" + wO + "*=d}");
      zO.push("return new " + EO + "(this.data," + nO.map((function(OO) {
        return "a" + OO
      })).join(",") + "," + nO.map((function(OO) {
        return "b" + OO
      })).join(",") + ",c)}");
      var bO = new Array(yO),
        DO = new Array(yO);
      for (wO = 0; wO < yO; ++wO) bO[wO] = "a[i" + wO + "]", DO[wO] = "b[i" + wO + "]";
      zO.push("proto.transpose=function " + EO + "_transpose(" + BO + "){" + BO.map((function(OO, yO) {
        return OO + "=(" + OO + "===undefined?" + yO + ":" + OO + "|0)"
      })).join(";"), "var a=this.shape,b=this.stride;return new " + EO + "(this.data," + bO.join(",") + "," + DO.join(",") + ",this.offset)}"), zO.push("proto.pick=function " + EO + "_pick(" + BO + "){var a=[],b=[],c=this.offset");
      for (wO = 0; wO < yO; ++wO) zO.push("if(typeof i" + wO + "==='number'&&i" + wO + ">=0){c=(c+this.stride[" + wO + "]*i" + wO + ")|0}else{a.push(this.shape[" + wO + "]);b.push(this.stride[" + wO + "])}");
      return zO.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), zO.push("return function construct_" + EO + "(data,shape,stride,offset){return new " + EO + "(data," + nO.map((function(OO) {
        return "shape[" + OO + "]"
      })).join(",") + "," + nO.map((function(OO) {
        return "stride[" + OO + "]"
      })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", zO.join("\n"))(HO[OO], dO)
    }
    var HO = {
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
    OO.exports = function(OO, yO, EO, kO) {
      if (void 0 === OO) return (0, HO.array[0])([]);
      "number" === typeof OO && (OO = [OO]), void 0 === yO && (yO = [OO.length]);
      var nO = yO.length;
      if (void 0 === EO) {
        EO = new Array(nO);
        for (var dO = nO - 1, QO = 1; dO >= 0; --dO) EO[dO] = QO, QO *= yO[dO]
      }
      if (void 0 === kO) {
        kO = 0;
        for (dO = 0; dO < nO; ++dO) EO[dO] < 0 && (kO -= (yO[dO] - 1) * EO[dO])
      }
      for (var hO = function(OO) {
          if (LO(OO)) return "buffer";
          if (zO) switch (Object.prototype.toString.call(OO)) {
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
          return Array.isArray(OO) ? "array" : "generic"
        }(OO), VO = HO[hO]; VO.length <= nO + 1;) VO.push(BO(hO, VO.length - 1));
      return (0, VO[nO + 1])(OO, yO, EO, kO)
    }
  },
  44361: OO => {
    function yO(OO, yO, EO) {
      for (var kO = OO.length, LO = -1 / 0, zO = 1 / 0, nO = 0; nO < kO; nO++) {
        var dO = (EO[0][nO] - OO[nO]) / yO[nO],
          BO = (EO[1][nO] - OO[nO]) / yO[nO];
        if (dO > BO) {
          var HO = dO;
          dO = BO, BO = HO
        }
        if (BO < LO || dO > zO) return 1 / 0;
        dO > LO && (LO = dO), BO < zO && (zO = BO)
      }
      return LO > zO ? 1 / 0 : LO
    }
    OO.exports = function(OO, EO, kO, LO) {
      var zO = yO(EO, kO, LO);
      if (zO === 1 / 0) OO = null;
      else {
        OO = OO || [];
        for (var nO = 0; nO < EO.length; nO++) OO[nO] = EO[nO] + kO[nO] * zO
      }
      return OO
    }, OO.exports.distance = yO
  },
  42011: (OO, yO, EO) => {
    var kO = EO(42017);

    function LO(OO) {
      for (var yO, EO, LO = 0, zO = OO.length, nO = 0; nO < OO.length;) {
        for (yO = OO[nO], EO = 0; nO < zO && OO[nO] === yO;) ++nO, ++EO;
        LO += kO.log2(EO) / 7 | 0, LO += kO.log2(yO >>> 0) / 7 | 0, LO += 2
      }
      return LO
    }
    yO.size = LO, yO.encode = function(OO, yO) {
      yO || (yO = new Uint8Array(LO(OO)));
      for (var EO, kO, zO = 0, nO = yO.length, dO = 0; dO < OO.length;) {
        for (EO = OO[dO], kO = 0; dO < OO.length && OO[dO] === EO;) ++dO, ++kO;
        for (; zO < nO && kO >= 128;) yO[zO++] = 128 + (127 & kO), kO >>>= 7;
        if (zO >= nO) throw new Error("RLE buffer overflow");
        for (yO[zO++] = kO, EO >>>= 0; zO < nO && EO >= 128;) yO[zO++] = 128 + (127 & EO), EO >>>= 7;
        if (zO >= nO) throw new Error("RLE buffer overflow");
        yO[zO++] = EO
      }
      return yO
    }, yO.decode = function(OO, yO) {
      for (var EO, kO, LO, zO, nO = yO.length, dO = OO.length, BO = 0, HO = 0; HO < dO;) {
        for (EO = 0, kO = 0; HO < dO && OO[HO] >= 128;) EO += (127 & OO[HO++]) << kO, kO += 7;
        if (EO += OO[HO++] << kO, HO >= dO) throw new Error("RLE buffer underrun");
        if (BO + EO > nO) throw new Error("Chunk buffer overflow");
        for (LO = 0, kO = 0; HO < dO && OO[HO] >= 128;) LO += (127 & OO[HO++]) << kO, kO += 7;
        if (HO >= dO) throw new Error("RLE buffer underrun");
        for (LO += OO[HO++] << kO, zO = 0; zO < EO; ++zO) yO[BO++] = LO
      }
      return yO
    }
  },
  42017: (OO, yO) => {
    function EO(OO) {
      var yO = 32;
      return (OO &= -OO) && yO--, 65535 & OO && (yO -= 16), 16711935 & OO && (yO -= 8), 252645135 & OO && (yO -= 4), 858993459 & OO && (yO -= 2), 1431655765 & OO && (yO -= 1), yO
    }
    yO.INT_BITS = 32, yO.INT_MAX = 2147483647, yO.INT_MIN = -1 << 31, yO.sign = function(OO) {
      return (OO > 0) - (OO < 0)
    }, yO.abs = function(OO) {
      var yO = OO >> 31;
      return (OO ^ yO) - yO
    }, yO.min = function(OO, yO) {
      return yO ^ (OO ^ yO) & -(OO < yO)
    }, yO.max = function(OO, yO) {
      return OO ^ (OO ^ yO) & -(OO < yO)
    }, yO.isPow2 = function(OO) {
      return !(OO & OO - 1) && !!OO
    }, yO.log2 = function(OO) {
      var yO, EO;
      return yO = (OO > 65535) << 4, yO |= EO = ((OO >>>= yO) > 255) << 3, yO |= EO = ((OO >>>= EO) > 15) << 2, (yO |= EO = ((OO >>>= EO) > 3) << 1) | (OO >>>= EO) >> 1
    }, yO.log10 = function(OO) {
      return OO >= 1e9 ? 9 : OO >= 1e8 ? 8 : OO >= 1e7 ? 7 : OO >= 1e6 ? 6 : OO >= 1e5 ? 5 : OO >= 1e4 ? 4 : OO >= 1e3 ? 3 : OO >= 100 ? 2 : OO >= 10 ? 1 : 0
    }, yO.popCount = function(OO) {
      return 16843009 * ((OO = (858993459 & (OO -= OO >>> 1 & 1431655765)) + (OO >>> 2 & 858993459)) + (OO >>> 4) & 252645135) >>> 24
    }, yO.countTrailingZeros = EO, yO.nextPow2 = function(OO) {
      return OO += 0 === OO, --OO, OO |= OO >>> 1, OO |= OO >>> 2, OO |= OO >>> 4, OO |= OO >>> 8, (OO |= OO >>> 16) + 1
    }, yO.prevPow2 = function(OO) {
      return OO |= OO >>> 1, OO |= OO >>> 2, OO |= OO >>> 4, OO |= OO >>> 8, (OO |= OO >>> 16) - (OO >>> 1)
    }, yO.parity = function(OO) {
      return OO ^= OO >>> 16, OO ^= OO >>> 8, OO ^= OO >>> 4, 27030 >>> (OO &= 15) & 1
    };
    var kO = new Array(256);
    ! function(OO) {
      for (var yO = 0; yO < 256; ++yO) {
        var EO = yO,
          kO = yO,
          LO = 7;
        for (EO >>>= 1; EO; EO >>>= 1) kO <<= 1, kO |= 1 & EO, --LO;
        OO[yO] = kO << LO & 255
      }
    }(kO), yO.reverse = function(OO) {
      return kO[255 & OO] << 24 | kO[OO >>> 8 & 255] << 16 | kO[OO >>> 16 & 255] << 8 | kO[OO >>> 24 & 255]
    }, yO.interleave2 = function(OO, yO) {
      return (OO = 1431655765 & ((OO = 858993459 & ((OO = 252645135 & ((OO = 16711935 & ((OO &= 65535) | OO << 8)) | OO << 4)) | OO << 2)) | OO << 1)) | (yO = 1431655765 & ((yO = 858993459 & ((yO = 252645135 & ((yO = 16711935 & ((yO &= 65535) | yO << 8)) | yO << 4)) | yO << 2)) | yO << 1)) << 1
    }, yO.deinterleave2 = function(OO, yO) {
      return (OO = 65535 & ((OO = 16711935 & ((OO = 252645135 & ((OO = 858993459 & ((OO = OO >>> yO & 1431655765) | OO >>> 1)) | OO >>> 2)) | OO >>> 4)) | OO >>> 16)) << 16 >> 16
    }, yO.interleave3 = function(OO, yO, EO) {
      return OO = 1227133513 & ((OO = 3272356035 & ((OO = 251719695 & ((OO = 4278190335 & ((OO &= 1023) | OO << 16)) | OO << 8)) | OO << 4)) | OO << 2), (OO |= (yO = 1227133513 & ((yO = 3272356035 & ((yO = 251719695 & ((yO = 4278190335 & ((yO &= 1023) | yO << 16)) | yO << 8)) | yO << 4)) | yO << 2)) << 1) | (EO = 1227133513 & ((EO = 3272356035 & ((EO = 251719695 & ((EO = 4278190335 & ((EO &= 1023) | EO << 16)) | EO << 8)) | EO << 4)) | EO << 2)) << 2
    }, yO.deinterleave3 = function(OO, yO) {
      return (OO = 1023 & ((OO = 4278190335 & ((OO = 251719695 & ((OO = 3272356035 & ((OO = OO >>> yO & 1227133513) | OO >>> 2)) | OO >>> 4)) | OO >>> 8)) | OO >>> 16)) << 22 >> 22
    }, yO.nextCombination = function(OO) {
      var yO = OO | OO - 1;
      return yO + 1 | (~yO & -~yO) - 1 >>> EO(OO) + 1
    }
  },
  43500: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => wO,
      i: () => VO,
      m: () => tO,
      n: () => BO,
      p: () => hO,
      q: () => QO,
      r: () => HO
    });
    var kO = EO(42213),
      LO = EO(42297),
      zO = EO(42229);
    class nO {
      constructor(OO, yO, EO) {
        this.name = OO, this.from = yO, this.to = EO
      }
      clone() {
        return new nO(this.name, this.from, this.to)
      }
    }
    var dO = EO(42277);
    const BO = Object.freeze(new kO.g(0, 0, 0, 0)),
      HO = Object.freeze(kO.p.Zero()),
      QO = Object.freeze(kO.o.Zero()),
      hO = Object.freeze(dO.d.Zero()),
      VO = Object.freeze(LO.d.Black()),
      tO = Object.freeze(new LO.e(0, 0, 0, 0)),
      gO = {
        key: 0,
        repeatCount: 0,
        az: 2
      };
    class wO {
      static _PrepareAnimation(OO, yO, EO, zO, nO, BO, HO, QO) {
        let hO;
        if (!isNaN(parseFloat(nO)) && isFinite(nO) ? hO = wO.ANIMATIONTYPE_FLOAT : nO instanceof kO.g ? hO = wO.ANIMATIONTYPE_QUATERNION : nO instanceof kO.p ? hO = wO.ANIMATIONTYPE_VECTOR3 : nO instanceof kO.o ? hO = wO.ANIMATIONTYPE_VECTOR2 : nO instanceof LO.d ? hO = wO.ANIMATIONTYPE_COLOR3 : nO instanceof LO.e ? hO = wO.ANIMATIONTYPE_COLOR4 : nO instanceof dO.d && (hO = wO.ANIMATIONTYPE_SIZE), void 0 == hO) return null;
        const VO = new wO(OO, yO, EO, hO, HO),
          tO = [{
            frame: 0,
            value: nO
          }, {
            frame: zO,
            value: BO
          }];
        return VO.setKeys(tO), void 0 !== QO && VO.setEasingFunction(QO), VO
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const OO of this._runtimeAnimations)
          if (!OO.isStopped()) return !0;
        return !1
      }
      constructor(OO, yO, EO, kO, LO, zO) {
        this.name = OO, this.targetProperty = yO, this.framePerSecond = EO, this.dataType = kO, this.az = LO, this.enableBlending = zO, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = yO.split("."), this.dataType = kO, this.az = void 0 === LO ? wO.ANIMATIONLOOPMODE_CYCLE : LO, this.uniqueId = wO._UniqueIdGenerator++
      }
      toString(OO) {
        let yO = "Name: " + this.name + ", property: " + this.targetProperty;
        if (yO += ", datatype: " + ["Float", "mG", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], yO += ", nKeys: " + (this._keys ? this._keys.length : "none"), yO += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), OO) {
          yO += ", Ranges: {";
          let OO = !0;
          for (const EO in this._ranges) OO || (yO += ", "), OO = !1, yO += EO;
          yO += "}"
        }
        return yO
      }
      addEvent(OO) {
        this._events.push(OO), this._events.sort(((OO, yO) => OO.frame - yO.frame))
      }
      removeEvents(OO) {
        for (let yO = 0; yO < this._events.length; yO++) this._events[yO].frame === OO && (this._events.splice(yO, 1), yO--)
      }
      getEvents() {
        return this._events
      }
      createRange(OO, yO, EO) {
        this._ranges[OO] || (this._ranges[OO] = new nO(OO, yO, EO))
      }
      deleteRange(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const EO = this._ranges[OO];
        if (EO) {
          if (yO) {
            const OO = EO.from,
              yO = EO.to;
            for (let EO = this._keys.length - 1; EO >= 0; EO--) this._keys[EO].frame >= OO && this._keys[EO].frame <= yO && this._keys.splice(EO, 1)
          }
          this._ranges[OO] = null
        }
      }
      getRange(OO) {
        return this._ranges[OO]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let OO = 0;
        for (let yO = 0, EO = this._keys.length; yO < EO; yO++) OO < this._keys[yO].frame && (OO = this._keys[yO].frame);
        return OO
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(OO) {
        this._easingFunction = OO
      }
      floatInterpolateFunction(OO, yO, EO) {
        return (0, zO.h)(OO, yO, EO)
      }
      floatInterpolateFunctionWithTangents(OO, yO, EO, kO, LO) {
        return (0, zO.d)(OO, yO, EO, kO, LO)
      }
      quaternionInterpolateFunction(OO, yO, EO) {
        return kO.g.Slerp(OO, yO, EO)
      }
      quaternionInterpolateFunctionWithTangents(OO, yO, EO, LO, zO) {
        return kO.g.Hermite(OO, yO, EO, LO, zO).normalize()
      }
      vector3InterpolateFunction(OO, yO, EO) {
        return kO.p.Lerp(OO, yO, EO)
      }
      vector3InterpolateFunctionWithTangents(OO, yO, EO, LO, zO) {
        return kO.p.Hermite(OO, yO, EO, LO, zO)
      }
      vector2InterpolateFunction(OO, yO, EO) {
        return kO.o.Lerp(OO, yO, EO)
      }
      vector2InterpolateFunctionWithTangents(OO, yO, EO, LO, zO) {
        return kO.o.Hermite(OO, yO, EO, LO, zO)
      }
      sizeInterpolateFunction(OO, yO, EO) {
        return dO.d.Lerp(OO, yO, EO)
      }
      color3InterpolateFunction(OO, yO, EO) {
        return LO.d.Lerp(OO, yO, EO)
      }
      color3InterpolateFunctionWithTangents(OO, yO, EO, kO, zO) {
        return LO.d.Hermite(OO, yO, EO, kO, zO)
      }
      color4InterpolateFunction(OO, yO, EO) {
        return LO.e.Lerp(OO, yO, EO)
      }
      color4InterpolateFunctionWithTangents(OO, yO, EO, kO, zO) {
        return LO.e.Hermite(OO, yO, EO, kO, zO)
      }
      _getKeyValue(OO) {
        return "function" === typeof OO ? OO() : OO
      }
      evaluate(OO) {
        return gO.key = 0, this._interpolate(OO, gO)
      }
      _interpolate(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (yO.az === wO.ANIMATIONLOOPMODE_CONSTANT && yO.repeatCount > 0) return yO.highLimitValue.clone ? yO.highLimitValue.clone() : yO.highLimitValue;
        const kO = this._keys;
        let LO;
        if (this._coreAnimation) LO = this._coreAnimation._key;
        else {
          const zO = kO.length;
          for (LO = yO.key; LO >= 0 && OO < kO[LO].frame;) --LO;
          for (; LO + 1 <= zO - 1 && OO >= kO[LO + 1].frame;) ++LO;
          if (yO.key = LO, LO < 0) return EO ? void 0 : this._getKeyValue(kO[0].value);
          if (LO + 1 > zO - 1) return EO ? void 0 : this._getKeyValue(kO[zO - 1].value);
          this._key = LO
        }
        const zO = kO[LO],
          nO = kO[LO + 1];
        if (EO && (OO === zO.frame || OO === nO.frame)) return;
        const dO = this._getKeyValue(zO.value),
          gO = this._getKeyValue(nO.value);
        if (1 === zO.interpolation) return nO.frame > OO ? dO : gO;
        const bO = void 0 !== zO.outTangent && void 0 !== nO.inTangent,
          DO = nO.frame - zO.frame;
        let UO = (OO - zO.frame) / DO;
        const RO = zO.easingFunction || this.getEasingFunction();
        switch (RO && (UO = RO.ease(UO)), this.dataType) {
          case wO.ANIMATIONTYPE_FLOAT: {
            const OO = bO ? this.floatInterpolateFunctionWithTangents(dO, zO.outTangent * DO, gO, nO.inTangent * DO, UO) : this.floatInterpolateFunction(dO, gO, UO);
            switch (yO.az) {
              case wO.ANIMATIONLOOPMODE_CYCLE:
              case wO.ANIMATIONLOOPMODE_CONSTANT:
              case wO.ANIMATIONLOOPMODE_YOYO:
                return OO;
              case wO.ANIMATIONLOOPMODE_RELATIVE:
              case wO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (yO.offsetValue ?? 0) * yO.repeatCount + OO
            }
            break
          }
          case wO.ANIMATIONTYPE_QUATERNION: {
            const OO = bO ? this.quaternionInterpolateFunctionWithTangents(dO, zO.outTangent.scale(DO), gO, nO.inTangent.scale(DO), UO) : this.quaternionInterpolateFunction(dO, gO, UO);
            switch (yO.az) {
              case wO.ANIMATIONLOOPMODE_CYCLE:
              case wO.ANIMATIONLOOPMODE_CONSTANT:
              case wO.ANIMATIONLOOPMODE_YOYO:
                return OO;
              case wO.ANIMATIONLOOPMODE_RELATIVE:
              case wO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return OO.addInPlace((yO.offsetValue || BO).scale(yO.repeatCount))
            }
            return OO
          }
          case wO.ANIMATIONTYPE_VECTOR3: {
            const OO = bO ? this.vector3InterpolateFunctionWithTangents(dO, zO.outTangent.scale(DO), gO, nO.inTangent.scale(DO), UO) : this.vector3InterpolateFunction(dO, gO, UO);
            switch (yO.az) {
              case wO.ANIMATIONLOOPMODE_CYCLE:
              case wO.ANIMATIONLOOPMODE_CONSTANT:
              case wO.ANIMATIONLOOPMODE_YOYO:
                return OO;
              case wO.ANIMATIONLOOPMODE_RELATIVE:
              case wO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return OO.add((yO.offsetValue || HO).scale(yO.repeatCount))
            }
            break
          }
          case wO.ANIMATIONTYPE_VECTOR2: {
            const OO = bO ? this.vector2InterpolateFunctionWithTangents(dO, zO.outTangent.scale(DO), gO, nO.inTangent.scale(DO), UO) : this.vector2InterpolateFunction(dO, gO, UO);
            switch (yO.az) {
              case wO.ANIMATIONLOOPMODE_CYCLE:
              case wO.ANIMATIONLOOPMODE_CONSTANT:
              case wO.ANIMATIONLOOPMODE_YOYO:
                return OO;
              case wO.ANIMATIONLOOPMODE_RELATIVE:
              case wO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return OO.add((yO.offsetValue || QO).scale(yO.repeatCount))
            }
            break
          }
          case wO.ANIMATIONTYPE_SIZE:
            switch (yO.az) {
              case wO.ANIMATIONLOOPMODE_CYCLE:
              case wO.ANIMATIONLOOPMODE_CONSTANT:
              case wO.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(dO, gO, UO);
              case wO.ANIMATIONLOOPMODE_RELATIVE:
              case wO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(dO, gO, UO).add((yO.offsetValue || hO).scale(yO.repeatCount))
            }
            break;
          case wO.ANIMATIONTYPE_COLOR3: {
            const OO = bO ? this.color3InterpolateFunctionWithTangents(dO, zO.outTangent.scale(DO), gO, nO.inTangent.scale(DO), UO) : this.color3InterpolateFunction(dO, gO, UO);
            switch (yO.az) {
              case wO.ANIMATIONLOOPMODE_CYCLE:
              case wO.ANIMATIONLOOPMODE_CONSTANT:
              case wO.ANIMATIONLOOPMODE_YOYO:
                return OO;
              case wO.ANIMATIONLOOPMODE_RELATIVE:
              case wO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return OO.add((yO.offsetValue || VO).scale(yO.repeatCount))
            }
            break
          }
          case wO.ANIMATIONTYPE_COLOR4: {
            const OO = bO ? this.color4InterpolateFunctionWithTangents(dO, zO.outTangent.scale(DO), gO, nO.inTangent.scale(DO), UO) : this.color4InterpolateFunction(dO, gO, UO);
            switch (yO.az) {
              case wO.ANIMATIONLOOPMODE_CYCLE:
              case wO.ANIMATIONLOOPMODE_CONSTANT:
              case wO.ANIMATIONLOOPMODE_YOYO:
                return OO;
              case wO.ANIMATIONLOOPMODE_RELATIVE:
              case wO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return OO.add((yO.offsetValue || tO).scale(yO.repeatCount))
            }
            break
          }
          case wO.ANIMATIONTYPE_MATRIX:
            switch (yO.az) {
              case wO.ANIMATIONLOOPMODE_CYCLE:
              case wO.ANIMATIONLOOPMODE_CONSTANT:
              case wO.ANIMATIONLOOPMODE_YOYO:
                return wO.AllowMatricesInterpolation ? this.matrixInterpolateFunction(dO, gO, UO, yO.workValue) : dO;
              case wO.ANIMATIONLOOPMODE_RELATIVE:
              case wO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return dO
            }
        }
        return 0
      }
      matrixInterpolateFunction(OO, yO, EO, LO) {
        return wO.AllowMatrixDecomposeForInterpolation ? LO ? (kO.d.DecomposeLerpToRef(OO, yO, EO, LO), LO) : kO.d.DecomposeLerp(OO, yO, EO) : LO ? (kO.d.LerpToRef(OO, yO, EO, LO), LO) : kO.d.Lerp(OO, yO, EO)
      }
      clone() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const yO = new wO(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.az);
        if (yO.enableBlending = this.enableBlending, yO.blendingSpeed = this.blendingSpeed, this._keys && yO.setKeys(this._keys, !1, OO), this._ranges) {
          yO._ranges = {};
          for (const OO in this._ranges) {
            const EO = this._ranges[OO];
            EO && (yO._ranges[OO] = EO.clone())
          }
        }
        return yO
      }
      setKeys(OO) {
        let yO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = OO;
        else if (this._keys = OO.slice(0), yO)
          for (let EO = 0; EO < this._keys.length; EO++) {
            const OO = this._keys[EO];
            this._keys[EO] = {
              frame: OO.frame,
              value: OO.value.clone ? OO.value.clone() : OO.value,
              inTangent: OO.inTangent && OO.inTangent.clone ? OO.inTangent.clone() : OO.inTangent,
              outTangent: OO.outTangent && OO.outTangent.clone ? OO.outTangent.clone() : OO.outTangent,
              interpolation: OO.interpolation,
              lockedTangent: OO.lockedTangent,
              easingFunction: OO.easingFunction
            }
          }
      }
      createKeyForFrame(OO) {
        gO.key = 0;
        const yO = this._interpolate(OO, gO, !0);
        if (!yO) return this._keys[gO.key].frame === OO ? gO.key : gO.key + 1;
        const EO = {
          frame: OO,
          value: yO.clone ? yO.clone() : yO
        };
        return this._keys.splice(gO.key + 1, 0, EO), gO.key + 1
      }
      serialize() {
        const OO = {};
        OO.name = this.name, OO.property = this.targetProperty, OO.framePerSecond = this.framePerSecond, OO.dataType = this.dataType, OO.loopBehavior = this.az, OO.enableBlending = this.enableBlending, OO.blendingSpeed = this.blendingSpeed;
        const yO = this.dataType;
        OO.keys = [];
        const EO = this.getKeys();
        for (let kO = 0; kO < EO.length; kO++) {
          const LO = EO[kO],
            zO = {};
          switch (zO.frame = LO.frame, yO) {
            case wO.ANIMATIONTYPE_FLOAT:
              zO.values = [LO.value], void 0 !== LO.inTangent && zO.values.push(LO.inTangent), void 0 !== LO.outTangent && (void 0 === LO.inTangent && zO.values.push(void 0), zO.values.push(LO.outTangent)), void 0 !== LO.interpolation && (void 0 === LO.inTangent && zO.values.push(void 0), void 0 === LO.outTangent && zO.values.push(void 0), zO.values.push(LO.interpolation));
              break;
            case wO.ANIMATIONTYPE_QUATERNION:
            case wO.ANIMATIONTYPE_MATRIX:
            case wO.ANIMATIONTYPE_VECTOR3:
            case wO.ANIMATIONTYPE_COLOR3:
            case wO.ANIMATIONTYPE_COLOR4:
              zO.values = LO.value.lEO(), void 0 != LO.inTangent && zO.values.push(LO.inTangent.lEO()), void 0 != LO.outTangent && (void 0 === LO.inTangent && zO.values.push(void 0), zO.values.push(LO.outTangent.lEO())), void 0 !== LO.interpolation && (void 0 === LO.inTangent && zO.values.push(void 0), void 0 === LO.outTangent && zO.values.push(void 0), zO.values.push(LO.interpolation))
          }
          OO.keys.push(zO)
        }
        OO.zV = [];
        for (const kO in this._ranges) {
          const yO = this._ranges[kO];
          if (!yO) continue;
          const EO = {};
          EO.name = kO, EO.from = yO.from, EO.to = yO.to, OO.zV.push(EO)
        }
        return OO
      }
      static _UniversalLerp(OO, yO, EO) {
        const kO = OO.constructor;
        return kO.Lerp ? kO.Lerp(OO, yO, EO) : kO.Slerp ? kO.Slerp(OO, yO, EO) : OO.toFixed ? OO * (1 - EO) + EO * yO : yO
      }
    }
    wO._UniqueIdGenerator = 0, wO.AllowMatricesInterpolation = !1, wO.AllowMatrixDecomposeForInterpolation = !0, wO.InheritOriginalValueFromActiveAnimations = !1, wO.SnippetUrl = "https://snippet.babylonjs.com", wO.ANIMATIONTYPE_FLOAT = 0, wO.ANIMATIONTYPE_VECTOR3 = 1, wO.ANIMATIONTYPE_QUATERNION = 2, wO.ANIMATIONTYPE_MATRIX = 3, wO.ANIMATIONTYPE_COLOR3 = 4, wO.ANIMATIONTYPE_COLOR4 = 7, wO.ANIMATIONTYPE_VECTOR2 = 5, wO.ANIMATIONTYPE_SIZE = 6, wO.ANIMATIONLOOPMODE_RELATIVE = 0, wO.ANIMATIONLOOPMODE_CYCLE = 1, wO.ANIMATIONLOOPMODE_CONSTANT = 2, wO.ANIMATIONLOOPMODE_YOYO = 4, wO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5
  },
  44422: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO.b,
      e: () => kO.h
    });
    var kO = EO(42406);
    (0, kO.d)()
  },
  43492: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => IO
    });
    var kO, LO = EO(42254),
      zO = EO(42259),
      nO = EO(42057),
      dO = EO(42213),
      BO = EO(42229),
      HO = EO(42494),
      QO = EO(42660),
      hO = EO(42443),
      VO = EO(42134),
      tO = EO(42222);
    class gO {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(OO) {
        this._zoomStopsAnimation = OO
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(OO) {
        this._idleRotationSpeed = OO
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(OO) {
        this._idleRotationWaitTime = OO
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(OO) {
        this._idleRotationSpinupTime = OO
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
      attach(OO) {
        this._attachedCamera = OO;
        const yO = this._attachedCamera.p_();
        this._onPrePointerObservableObserver = yO.onPrePointerObservable.add((OO => {
          OO.type !== hO.b.POINTERDOWN ? OO.type === hO.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = OO.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const OO = VO.b.Now;
          let yO = 0;
          null != this._lastFrameTime && (yO = OO - this._lastFrameTime), this._lastFrameTime = OO, this._applyUserInteraction();
          const EO = OO - this._lastInteractionTime - this._idleRotationWaitTime,
            kO = Math.max(Math.min(EO / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * kO, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (yO / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const OO = this._attachedCamera.p_();
        this._onPrePointerObservableObserver && OO.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(OO) {
        this._lastInteractionTime = OO ?? VO.b.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < tO.b
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let OO = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (OO = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? OO : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = VO.b.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }! function(OO) {
      OO[OO.CW = 0] = "CW", OO[OO.CCW = 1] = "CCW"
    }(kO || (kO = {}));
    class wO {
      constructor() {
        this._easingMode = wO.EASINGMODE_EASEIN
      }
      setEasingMode(OO) {
        const yO = Math.min(Math.max(OO, 0), 2);
        this._easingMode = yO
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(OO) {
        throw new Error("You must implement this method")
      }
      ease(OO) {
        switch (this._easingMode) {
          case wO.EASINGMODE_EASEIN:
            return this.easeInCore(OO);
          case wO.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - OO)
        }
        return OO >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - OO))) + .5 : .5 * this.easeInCore(2 * OO)
      }
    }
    wO.EASINGMODE_EASEIN = 0, wO.EASINGMODE_EASEOUT = 1, wO.EASINGMODE_EASEINOUT = 2;
    var bO = EO(43500);
    class DO {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(OO) {
        if (this._autoTransitionRange === OO) return;
        this._autoTransitionRange = OO;
        const yO = this._attachedCamera;
        yO && (OO ? this._onMeshTargetChangedObserver = yO.onMeshTargetChangedObservable.add((OO => {
          if (OO && (OO.computeWorldMatrix(!0), OO.m_)) {
            const yO = OO.m_().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * yO, this.upperRadiusTransitionRange = .05 * yO
          }
        })) : this._onMeshTargetChangedObserver && yO.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(OO) {
        this._attachedCamera = OO, this._onAfterCheckInputsObserver = OO.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(OO) {
        return !!this._attachedCamera && (this._attachedCamera.radius === OO && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(OO) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (DO.EasingFunction.setEasingMode(DO.EasingMode), this._radiusBounceTransition = bO.e.CreateAnimation("radius", bO.e.ANIMATIONTYPE_FLOAT, 60, DO.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const yO = bO.e.TransitionTo("radius", this._attachedCamera.radius + OO, this._attachedCamera, this._attachedCamera.p_(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        yO && this._animatables.push(yO)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    DO.EasingFunction = new class extends wO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = OO
      }
      easeInCore(OO) {
        const yO = Math.max(0, this.amplitude);
        return Math.pow(OO, 3) - OO * yO * Math.sin(3.141592653589793 * OO)
      }
    }(.3), DO.EasingMode = wO.EASINGMODE_EASEOUT;
    class UO {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new nO.c, this._mode = UO.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(OO) {
        this._mode = OO
      }
      get mode() {
        return this._mode
      }
      set radiusScale(OO) {
        this._radiusScale = OO
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(OO) {
        this._positionScale = OO
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(OO) {
        this._defaultElevation = OO
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(OO) {
        this._elevationReturnTime = OO
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(OO) {
        this._elevationReturnWaitTime = OO
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(OO) {
        this._zoomStopsAnimation = OO
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(OO) {
        this._framingTime = OO
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(OO) {
        this._attachedCamera = OO;
        const yO = this._attachedCamera.p_();
        UO.EasingFunction.setEasingMode(UO.EasingMode), this._onPrePointerObservableObserver = yO.onPrePointerObservable.add((OO => {
          OO.type !== hO.b.POINTERDOWN ? OO.type === hO.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = OO.onMeshTargetChangedObservable.add((OO => {
          OO && OO.m_ && this.zoomOnMesh(OO, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = OO.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const OO = this._attachedCamera.p_();
        this._onPrePointerObservableObserver && OO.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        OO.computeWorldMatrix(!0);
        const kO = OO.m_().boundingBox;
        this.zoomOnBoundingInfo(kO.minimumWorld, kO.maximumWorld, yO, EO)
      }
      zoomOnMeshHierarchy(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        OO.computeWorldMatrix(!0);
        const kO = OO.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(kO.min, kO.max, yO, EO)
      }
      zoomOnMeshesHierarchy(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const kO = new dO.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          LO = new dO.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let zO = 0; zO < OO.length; zO++) {
          const yO = OO[zO].getHierarchyBoundingVectors(!0);
          dO.p.CheckExtends(yO.min, kO, LO), dO.p.CheckExtends(yO.max, kO, LO)
        }
        this.zoomOnBoundingInfo(kO, LO, yO, EO)
      }
      zoomOnBoundingInfo(OO, yO) {
        let EO, kO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const zO = OO.y,
          nO = zO + (yO.y - zO) * this._positionScale,
          BO = yO.subtract(OO).scale(.5);
        if (!isFinite(nO)) return !1;
        if (kO) EO = new dO.p(0, nO, 0);
        else {
          const yO = OO.add(BO);
          EO = new dO.p(yO.x, nO, yO.z)
        }
        this._vectorTransition || (this._vectorTransition = bO.e.CreateAnimation("target", bO.e.ANIMATIONTYPE_VECTOR3, 60, UO.EasingFunction)), this._betaIsAnimating = !0;
        let HO = bO.e.TransitionTo("target", EO, this._attachedCamera, this._attachedCamera.p_(), 60, this._vectorTransition, this._framingTime);
        HO && this._animatables.push(HO);
        let QO = 0;
        if (this._mode === UO.FitFrustumSidesMode) {
          const EO = this._calculateLowerRadiusFromModelBoundingSphere(OO, yO);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = BO.length() + this._attachedCamera.minZ), QO = EO
        } else this._mode === UO.IgnoreBoundsSizeMode && (QO = this._calculateLowerRadiusFromModelBoundingSphere(OO, yO), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const EO = yO.subtract(OO).length();
          this._attachedCamera.panningSensibility = 5e3 / EO, this._attachedCamera.wheelPrecision = 100 / QO
        }
        return this._radiusTransition || (this._radiusTransition = bO.e.CreateAnimation("radius", bO.e.ANIMATIONTYPE_FLOAT, 60, UO.EasingFunction)), HO = bO.e.TransitionTo("radius", QO, this._attachedCamera, this._attachedCamera.p_(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), LO && LO(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), HO && this._animatables.push(HO), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(OO, yO) {
        const EO = this._attachedCamera;
        if (!EO) return 0;
        let kO = EO._calculateLowerRadiusFromModelBoundingSphere(OO, yO, this._radiusScale);
        return EO.lowerRadiusLimit && this._mode === UO.IgnoreBoundsSizeMode && (kO = kO < EO.lowerRadiusLimit ? EO.lowerRadiusLimit : kO), EO.upperRadiusLimit && (kO = kO > EO.upperRadiusLimit ? EO.upperRadiusLimit : kO), kO
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const OO = VO.b.Now - this._lastInteractionTime,
          yO = .5 * Math.PI - this._defaultElevation,
          EO = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > EO && OO >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = bO.e.CreateAnimation("beta", bO.e.ANIMATIONTYPE_FLOAT, 60, UO.EasingFunction));
          const OO = bO.e.TransitionTo("beta", yO, this._attachedCamera, this._attachedCamera.p_(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          OO && this._animatables.push(OO)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = VO.b.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    UO.EasingFunction = new class extends wO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = OO
      }
      easeInCore(OO) {
        return this.exponent <= 0 ? OO : (Math.exp(this.exponent * OO) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, UO.EasingMode = wO.EASINGMODE_EASEINOUT, UO.IgnoreBoundsSizeMode = 0, UO.FitFrustumSidesMode = 1;
    var RO = EO(42487),
      KO = EO(42483),
      cO = EO(42519),
      FO = EO(42358);
    let fO = (() => {
        var OO;
        let yO, EO = [],
          kO = [];
        return OO = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, LO.p)(this, EO, [0, 1, 2]), this._pointerInput = (0, LO.p)(this, kO)
          }
          attachControl(OO) {
            OO = FO.i.BackCompatCameraNoPreventDefault(arguments);
            const yO = this.camera.IU(),
              EO = yO.getInputElement();
            let kO = 0,
              LO = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = zO => {
              const nO = zO.event,
                dO = "touch" === nO.pointerType;
              if (zO.type !== hO.b.POINTERMOVE && -1 === this.buttons.indexOf(nO.button)) return;
              const BO = nO.target;
              if (this._altKey = nO.altKey, this._ctrlKey = nO.ctrlKey, this._metaKey = nO.metaKey, this._shiftKey = nO.shiftKey, this._buttonsPressed = nO.buttons, yO.isPointerLock) {
                const OO = nO.movementX,
                  yO = nO.movementY;
                this.onTouch(null, OO, yO), this._pointA = null, this._pointB = null
              } else {
                if (zO.type !== hO.b.POINTERDOWN && zO.type !== hO.b.POINTERDOUBLETAP && dO && this._pointA?.pointerId !== nO.pointerId && this._pointB?.pointerId !== nO.pointerId) return;
                if (zO.type !== hO.b.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !dO)
                  if (zO.type === hO.b.POINTERDOUBLETAP) this.onDoubleTap(nO.pointerType, nO);
                  else if (zO.type !== hO.b.POINTERUP || this._currentMousePointerIdDown !== nO.pointerId && !dO) {
                  if (zO.type === hO.b.POINTERMOVE)
                    if (OO || nO.preventDefault(), this._pointA && null === this._pointB) {
                      const OO = nO.clientX - this._pointA.x,
                        yO = nO.clientY - this._pointA.y;
                      this._pointA.x = nO.clientX, this._pointA.y = nO.clientY, this.onTouch(this._pointA, OO, yO)
                    } else if (this._pointA && this._pointB) {
                    const OO = this._pointA.pointerId === nO.pointerId ? this._pointA : this._pointB;
                    OO.x = nO.clientX, OO.y = nO.clientY;
                    const yO = this._pointA.x - this._pointB.x,
                      EO = this._pointA.y - this._pointB.y,
                      dO = yO * yO + EO * EO,
                      BO = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: nO.pointerId,
                        type: zO.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, kO, dO, LO, BO), LO = BO, kO = dO
                  }
                } else {
                  try {
                    BO?.releasePointerCapture(nO.pointerId)
                  } catch (HO) {}
                  dO || (this._pointB = null), yO._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == nO.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == nO.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== kO || LO) && (this.onMultiTouch(this._pointA, this._pointB, kO, 0, LO, null), kO = 0, LO = null), this._currentMousePointerIdDown = -1, this.onButtonUp(nO), OO || nO.preventDefault()
                } else {
                  try {
                    BO?.setPointerCapture(nO.pointerId)
                  } catch (HO) {}
                  if (null === this._pointA) this._pointA = {
                    x: nO.clientX,
                    y: nO.clientY,
                    pointerId: nO.pointerId,
                    type: nO.pointerType,
                    button: nO.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: nO.clientX,
                      y: nO.clientY,
                      pointerId: nO.pointerId,
                      type: nO.pointerType,
                      button: nO.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || dO || (this._currentMousePointerIdDown = nO.pointerId), this.onButtonDown(nO), OO || (nO.preventDefault(), EO && EO.focus())
                }
              }
            }, this._observer = this.camera.p_()._inputManager._addCameraPointerObserver(this._pointerInput, hO.b.POINTERDOWN | hO.b.POINTERUP | hO.b.POINTERMOVE | hO.b.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, kO = 0, LO = null, this.onLostFocus()
            }, this._contextMenuBind = OO => this.onContextMenu(OO), EO && EO.addEventListener("contextmenu", this._contextMenuBind, !1);
            const zO = this.camera.p_().IU().getHostWindow();
            zO && FO.i.RegisterTopRootEvents(zO, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const OO = this.camera.p_().IU().getHostWindow();
              OO && FO.i.UnregisterTopRootEvents(OO, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.p_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const OO = this.camera.p_().IU().getInputElement();
                OO && OO.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(OO, yO) {}
          onTouch(OO, yO, EO) {}
          onMultiTouch(OO, yO, EO, kO, LO, zO) {}
          onContextMenu(OO) {
            OO.preventDefault()
          }
          onButtonDown(OO) {}
          onButtonUp(OO) {}
          onLostFocus() {}
        }, (() => {
          const nO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          yO = [(0, zO.O)()], (0, LO.l)(null, null, yO, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: OO => "buttons" in OO,
              get: OO => OO.buttons,
              set: (OO, yO) => {
                OO.buttons = yO
              }
            },
            metadata: nO
          }, EO, kO), nO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nO
          })
        })(), OO
      })(),
      GO = (() => {
        var OO;
        let yO, EO, kO, nO = fO,
          dO = [],
          BO = [],
          HO = [],
          QO = [],
          hO = [],
          VO = [];
        return OO = class extends nO {
          constructor() {
            super(...arguments), this.pinchZoom = (0, LO.p)(this, dO, !0), this.multiTouchPanning = ((0, LO.p)(this, BO), (0, LO.p)(this, HO, !0)), this.multiTouchPanAndZoom = ((0, LO.p)(this, QO), (0, LO.p)(this, hO, !0)), this._isPinching = ((0, LO.p)(this, VO), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(OO, yO) {}
          _computeMultiTouchPanning(OO, yO) {}
          onMultiTouch(OO, yO, EO, kO, LO, zO) {
            0 === EO && null === LO || 0 === kO && null === zO || (this.multiTouchPanAndZoom ? (this._computePinchZoom(EO, kO), this._computeMultiTouchPanning(LO, zO)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(EO, kO), this._isPinching = !0) : this._computeMultiTouchPanning(LO, zO)) : this.multiTouchPanning ? this._computeMultiTouchPanning(LO, zO) : this.pinchZoom && this._computePinchZoom(EO, kO))
          }
          onButtonUp(OO) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const tO = "function" === typeof Symbol && Symbol.metadata ? Object.create(nO[Symbol.metadata] ?? null) : void 0;
          yO = [(0, zO.O)()], EO = [(0, zO.O)()], kO = [(0, zO.O)()], (0, LO.l)(null, null, yO, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: OO => "pinchZoom" in OO,
              get: OO => OO.pinchZoom,
              set: (OO, yO) => {
                OO.pinchZoom = yO
              }
            },
            metadata: tO
          }, dO, BO), (0, LO.l)(null, null, EO, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: OO => "multiTouchPanning" in OO,
              get: OO => OO.multiTouchPanning,
              set: (OO, yO) => {
                OO.multiTouchPanning = yO
              }
            },
            metadata: tO
          }, HO, QO), (0, LO.l)(null, null, kO, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: OO => "multiTouchPanAndZoom" in OO,
              get: OO => OO.multiTouchPanAndZoom,
              set: (OO, yO) => {
                OO.multiTouchPanAndZoom = yO
              }
            },
            metadata: tO
          }, hO, VO), tO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: tO
          })
        })(), OO
      })(),
      ZO = (() => {
        var OO;
        let yO, EO, kO, nO, dO, BO, HO, QO = GO,
          hO = [],
          VO = [],
          tO = [],
          gO = [],
          wO = [],
          bO = [],
          DO = [],
          UO = [],
          RO = [],
          KO = [],
          cO = [],
          FO = [],
          fO = [],
          ZO = [];
        return OO = class extends QO {
          constructor() {
            super(...arguments), this.buttons = (0, LO.p)(this, hO, [0, 1, 2]), this.angularSensibilityX = ((0, LO.p)(this, VO), (0, LO.p)(this, tO, 1e3)), this.angularSensibilityY = ((0, LO.p)(this, gO), (0, LO.p)(this, wO, 1e3)), this.pinchPrecision = ((0, LO.p)(this, bO), (0, LO.p)(this, DO, 12)), this.pinchDeltaPercentage = ((0, LO.p)(this, UO), (0, LO.p)(this, RO, 0)), this.useNaturalPinchZoom = ((0, LO.p)(this, KO), (0, LO.p)(this, cO, !1)), this.panningSensibility = ((0, LO.p)(this, FO), (0, LO.p)(this, fO, 1e3)), this.pinchInwards = ((0, LO.p)(this, ZO), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(OO, yO) {
            if (OO && yO) {
              const EO = yO.x - OO.x,
                kO = yO.y - OO.y,
                LO = this.camera.movement.input.getEntry("pointer", "pan"),
                zO = LO?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== zO && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -EO * zO, this.camera.movement.panAccumulatedPixels.y += kO * zO)
            }
          }
          _computePinchZoom(yO, EO) {
            const kO = this.camera.radius || OO.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = kO * Math.sqrt(yO) / Math.sqrt(EO);
            else if (this.pinchDeltaPercentage) {
              const OO = .001 * (EO - yO) * kO * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += OO
            } else {
              const OO = (EO - yO) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += OO
            }
          }
          onTouch(OO, yO, EO) {
            const kO = this._activeEntry ?? (this.camera.IU().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (kO)
              if ("pan" === kO.interaction) {
                const OO = kO.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== OO && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -yO * OO, this.camera.movement.panAccumulatedPixels.y += EO * OO)
              } else if ("rotate" === kO.interaction) {
              const OO = kO.nC ?? kO.sensitivity ?? 1 / this.angularSensibilityX,
                LO = kO.hC ?? kO.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -yO * OO, this.camera.movement.rotationAccumulatedPixels.y += -EO * LO
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(OO, yO, EO, kO, LO, zO) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(kO) - Math.sqrt(EO)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(OO, yO, EO, kO, LO, zO)
          }
          onButtonDown(OO) {
            this._pointerConditions.button = OO.button, this._pointerModifiers.ctrl = OO.ctrlKey, this._pointerModifiers.alt = OO.altKey, this._pointerModifiers.shift = OO.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(OO)
          }
          onButtonUp(OO) {
            this._activeEntry = null, super.onButtonUp(OO)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const GO = "function" === typeof Symbol && Symbol.metadata ? Object.create(QO[Symbol.metadata] ?? null) : void 0;
          yO = [(0, zO.O)()], EO = [(0, zO.O)()], kO = [(0, zO.O)()], nO = [(0, zO.O)()], dO = [(0, zO.O)()], BO = [(0, zO.O)()], HO = [(0, zO.O)()], (0, LO.l)(null, null, yO, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: OO => "buttons" in OO,
              get: OO => OO.buttons,
              set: (OO, yO) => {
                OO.buttons = yO
              }
            },
            metadata: GO
          }, hO, VO), (0, LO.l)(null, null, EO, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: OO => "angularSensibilityX" in OO,
              get: OO => OO.angularSensibilityX,
              set: (OO, yO) => {
                OO.angularSensibilityX = yO
              }
            },
            metadata: GO
          }, tO, gO), (0, LO.l)(null, null, kO, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: OO => "angularSensibilityY" in OO,
              get: OO => OO.angularSensibilityY,
              set: (OO, yO) => {
                OO.angularSensibilityY = yO
              }
            },
            metadata: GO
          }, wO, bO), (0, LO.l)(null, null, nO, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: OO => "pinchPrecision" in OO,
              get: OO => OO.pinchPrecision,
              set: (OO, yO) => {
                OO.pinchPrecision = yO
              }
            },
            metadata: GO
          }, DO, UO), (0, LO.l)(null, null, dO, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: OO => "pinchDeltaPercentage" in OO,
              get: OO => OO.pinchDeltaPercentage,
              set: (OO, yO) => {
                OO.pinchDeltaPercentage = yO
              }
            },
            metadata: GO
          }, RO, KO), (0, LO.l)(null, null, BO, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: OO => "useNaturalPinchZoom" in OO,
              get: OO => OO.useNaturalPinchZoom,
              set: (OO, yO) => {
                OO.useNaturalPinchZoom = yO
              }
            },
            metadata: GO
          }, cO, FO), (0, LO.l)(null, null, HO, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: OO => "panningSensibility" in OO,
              get: OO => OO.panningSensibility,
              set: (OO, yO) => {
                OO.panningSensibility = yO
              }
            },
            metadata: GO
          }, fO, ZO), GO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: GO
          })
        })(), OO.MinimumRadiusForPinch = .001, OO
      })();
    cO.e.ArcRotateCameraPointersInput = ZO;
    var vO = EO(42445);
    let JO = (() => {
      var OO;
      let yO, EO, kO, nO, BO, HO, QO, hO, VO, tO, gO, wO = [],
        bO = [],
        DO = [],
        UO = [],
        RO = [],
        KO = [],
        cO = [],
        fO = [],
        GO = [],
        ZO = [],
        JO = [],
        pO = [],
        mO = [],
        jO = [],
        sO = [],
        oO = [],
        iO = [],
        lO = [],
        TO = [],
        uO = [],
        qO = [];
      return OO = class {
        constructor() {
          this.camera = (0, LO.p)(this, wO), this.keysUp = (0, LO.p)(this, bO, [38]), this.keysDown = ((0, LO.p)(this, DO), (0, LO.p)(this, UO, [40])), this.keysLeft = ((0, LO.p)(this, RO), (0, LO.p)(this, KO, [37])), this.keysRight = ((0, LO.p)(this, cO), (0, LO.p)(this, fO, [39])), this.keysReset = ((0, LO.p)(this, GO), (0, LO.p)(this, ZO, [220])), this.keysZoomIn = ((0, LO.p)(this, JO), (0, LO.p)(this, pO, [187, 107])), this.keysZoomOut = ((0, LO.p)(this, mO), (0, LO.p)(this, jO, [189, 109])), this.panningSensibility = ((0, LO.p)(this, sO), (0, LO.p)(this, oO, 50)), this.zoomingSensibility = ((0, LO.p)(this, iO), (0, LO.p)(this, lO, 25)), this.angularSpeed = ((0, LO.p)(this, TO), (0, LO.p)(this, uO, .01)), this._useAltToZoom = ((0, LO.p)(this, qO), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new dO.o, this._panDirection = new dO.o
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(OO) {
          this._useAltToZoom = OO, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const OO = this.camera.movement.input,
            yO = OO.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && yO ? OO.inputMap.splice(OO.inputMap.indexOf(yO), 1) : this._useAltToZoom && !yO && OO.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(OO) {
          OO = FO.i.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.p_(), this._engine = this._scene.IU(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((yO => {
            const EO = yO.event;
            if (!EO.metaKey)
              if (yO.type === vO.b.KEYDOWN) {
                if (this._ctrlPressed = EO.ctrlKey, this._altPressed = EO.altKey, -1 !== this.keysUp.indexOf(EO.keyCode) || -1 !== this.keysDown.indexOf(EO.keyCode) || -1 !== this.keysLeft.indexOf(EO.keyCode) || -1 !== this.keysRight.indexOf(EO.keyCode) || -1 !== this.keysReset.indexOf(EO.keyCode) || -1 !== this.keysZoomIn.indexOf(EO.keyCode) || -1 !== this.keysZoomOut.indexOf(EO.keyCode)) {
                  -1 === this._keys.indexOf(EO.keyCode) && this._keys.push(EO.keyCode), EO.preventDefault && (OO || EO.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(EO.keyCode) || -1 !== this.keysDown.indexOf(EO.keyCode) || -1 !== this.keysLeft.indexOf(EO.keyCode) || -1 !== this.keysRight.indexOf(EO.keyCode) || -1 !== this.keysReset.indexOf(EO.keyCode) || -1 !== this.keysZoomIn.indexOf(EO.keyCode) || -1 !== this.keysZoomOut.indexOf(EO.keyCode)) {
              const yO = this._keys.indexOf(EO.keyCode);
              yO >= 0 && this._keys.splice(yO, 1), EO.preventDefault && (OO || EO.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const OO = this.camera,
              yO = OO.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const EO = this._rotateDirection.set(0, 0),
              kO = this._panDirection.set(0, 0);
            let LO = 0,
              zO = 0;
            for (let nO = 0; nO < this._keys.length; nO++) {
              const dO = this._keys[nO];
              if (this._keyboardConditions.key = dO, -1 === this.keysReset.indexOf(dO)) {
                const OO = yO.resolveInteraction("keyboard", this._keyboardConditions);
                if (OO)
                  if ("pan" === OO.interaction) zO = Math.max(zO, OO.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(dO) ? kO.x -= 1 : -1 !== this.keysRight.indexOf(dO) ? kO.x += 1 : -1 !== this.keysUp.indexOf(dO) ? kO.y += 1 : -1 !== this.keysDown.indexOf(dO) && (kO.y -= 1);
                  else if ("zoom" === OO.interaction) {
                  const EO = OO.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(dO) || -1 !== this.keysZoomIn.indexOf(dO) ? yO.handlers.zoom(EO) : -1 === this.keysDown.indexOf(dO) && -1 === this.keysZoomOut.indexOf(dO) || yO.handlers.zoom(-EO)
                } else "rotate" === OO.interaction && (LO = Math.max(LO, OO.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(dO) ? EO.x -= 1 : -1 !== this.keysRight.indexOf(dO) ? EO.x += 1 : -1 !== this.keysUp.indexOf(dO) ? EO.y -= 1 : -1 !== this.keysDown.indexOf(dO) && (EO.y += 1))
              } - 1 !== this.keysReset.indexOf(dO) && OO.useInputToRestoreState && OO.restoreState()
            }
            0 === EO.x && 0 === EO.y || (EO.normalize().scaleInPlace(LO), yO.handlers.rotate(EO.x, EO.y)), 0 === kO.x && 0 === kO.y || (kO.normalize().scaleInPlace(zO), yO.handlers.pan(kO.x, kO.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const dO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        yO = [(0, zO.O)()], EO = [(0, zO.O)()], kO = [(0, zO.O)()], nO = [(0, zO.O)()], BO = [(0, zO.O)()], HO = [(0, zO.O)()], QO = [(0, zO.O)()], hO = [(0, zO.O)()], VO = [(0, zO.O)()], tO = [(0, zO.O)()], gO = [(0, zO.O)()], (0, LO.l)(OO, null, gO, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: OO => "useAltToZoom" in OO,
            get: OO => OO.useAltToZoom
          },
          metadata: dO
        }, null, wO), (0, LO.l)(null, null, yO, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysUp" in OO,
            get: OO => OO.keysUp,
            set: (OO, yO) => {
              OO.keysUp = yO
            }
          },
          metadata: dO
        }, bO, DO), (0, LO.l)(null, null, EO, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysDown" in OO,
            get: OO => OO.keysDown,
            set: (OO, yO) => {
              OO.keysDown = yO
            }
          },
          metadata: dO
        }, UO, RO), (0, LO.l)(null, null, kO, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysLeft" in OO,
            get: OO => OO.keysLeft,
            set: (OO, yO) => {
              OO.keysLeft = yO
            }
          },
          metadata: dO
        }, KO, cO), (0, LO.l)(null, null, nO, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysRight" in OO,
            get: OO => OO.keysRight,
            set: (OO, yO) => {
              OO.keysRight = yO
            }
          },
          metadata: dO
        }, fO, GO), (0, LO.l)(null, null, BO, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysReset" in OO,
            get: OO => OO.keysReset,
            set: (OO, yO) => {
              OO.keysReset = yO
            }
          },
          metadata: dO
        }, ZO, JO), (0, LO.l)(null, null, HO, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysZoomIn" in OO,
            get: OO => OO.keysZoomIn,
            set: (OO, yO) => {
              OO.keysZoomIn = yO
            }
          },
          metadata: dO
        }, pO, mO), (0, LO.l)(null, null, QO, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysZoomOut" in OO,
            get: OO => OO.keysZoomOut,
            set: (OO, yO) => {
              OO.keysZoomOut = yO
            }
          },
          metadata: dO
        }, jO, sO), (0, LO.l)(null, null, hO, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: OO => "panningSensibility" in OO,
            get: OO => OO.panningSensibility,
            set: (OO, yO) => {
              OO.panningSensibility = yO
            }
          },
          metadata: dO
        }, oO, iO), (0, LO.l)(null, null, VO, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: OO => "zoomingSensibility" in OO,
            get: OO => OO.zoomingSensibility,
            set: (OO, yO) => {
              OO.zoomingSensibility = yO
            }
          },
          metadata: dO
        }, lO, TO), (0, LO.l)(null, null, tO, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: OO => "angularSpeed" in OO,
            get: OO => OO.angularSpeed,
            set: (OO, yO) => {
              OO.angularSpeed = yO
            }
          },
          metadata: dO
        }, uO, qO), dO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: dO
        })
      })(), OO
    })();
    cO.e.ArcRotateCameraKeyboardMoveInput = JO;
    var pO = EO(42462),
      mO = EO(42448);
    let jO = (() => {
      var OO;
      let yO, EO, kO, nO = [],
        HO = [],
        QO = [],
        VO = [],
        gO = [],
        wO = [];
      return OO = class {
        constructor() {
          this.wheelPrecision = (0, LO.p)(this, nO, 3), this.zoomToMouseLocation = ((0, LO.p)(this, HO), (0, LO.p)(this, QO, !1)), this.wheelDeltaPercentage = ((0, LO.p)(this, VO), (0, LO.p)(this, gO, 0)), this.customComputeDeltaFromMouseWheel = ((0, LO.p)(this, wO), null), this._viewOffset = new dO.p(0, 0, 0), this._globalOffset = new dO.p(0, 0, 0), this._inertialPanning = dO.p.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(OO, yO) {
          let EO;
          const kO = .01 * OO * this.wheelDeltaPercentage * yO;
          return EO = OO > 0 ? kO / (1 + this.wheelDeltaPercentage) : kO * (1 + this.wheelDeltaPercentage), EO
        }
        attachControl(OO) {
          OO = FO.i.BackCompatCameraNoPreventDefault(arguments), this._wheel = yO => {
            if (yO.type !== hO.b.POINTERWHEEL) return;
            const EO = yO.event;
            let kO;
            const LO = EO.deltaMode === mO.b.DOM_DELTA_LINE ? 40 : 1,
              zO = -EO.deltaY * LO;
            if (this.customComputeDeltaFromMouseWheel) kO = this.customComputeDeltaFromMouseWheel(zO, this, EO);
            else if (this.wheelDeltaPercentage) {
              if (kO = this._computeDeltaFromMouseWheelLegacyEvent(zO, this.camera.radius), kO > 0) {
                const OO = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let yO = this.camera.radius,
                  EO = OO + kO;
                for (let kO = 0; kO < 20 && !(yO <= EO) && !(Math.abs(EO * this.camera.inertia) < .001); kO++) yO -= EO, EO *= this.camera.inertia;
                yO = (0, BO.b)(yO, 0, Number.MAX_VALUE), kO = this._computeDeltaFromMouseWheelLegacyEvent(zO, yO)
              }
            } else {
              const OO = this.camera.movement.input.getEntry("wheel", "zoom");
              kO = zO * (OO?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            kO && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(kO)) : this.camera.movement.zoomAccumulatedPixels += kO), EO.preventDefault && (OO || EO.preventDefault())
          }, this._observer = this.camera.p_()._inputManager._addCameraPointerObserver(this._wheel, hO.b.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.H0(0)
        }
        detachControl() {
          this._observer && (this.camera.p_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const OO = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(OO.inertialAlphaOffset) + Math.abs(OO.inertialBetaOffset) + Math.abs(OO.inertialRadiusOffset)) {
            this._updateHitPlane(), OO.target.addInPlace(this._inertialPanning), OO.radius -= this._zoomToMouseRadiusOffset;
            const yO = OO.movement.getFrameIndependentDecay(OO.inertia);
            this._inertialPanning.scaleInPlace(yO), this._zoomToMouseRadiusOffset *= yO, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < tO.b && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const OO = this.camera,
            yO = OO.target.subtract(OO.position);
          this._hitPlane = pO.d.FromPositionAndNormal(OO.target, yO)
        }
        _getPosition() {
          const OO = this.camera,
            yO = OO.p_(),
            EO = yO.createPickingRay(yO.pointerX, yO.pointerY, dO.d.Identity(), OO, !1);
          0 === OO.targetScreenOffset.x && 0 === OO.targetScreenOffset.y || (this._viewOffset.set(OO.targetScreenOffset.x, OO.targetScreenOffset.y, 0), OO.getViewMatrix().invertToRef(OO._cameraTransformMatrix), this._globalOffset = dO.p.TransformNormal(this._viewOffset, OO._cameraTransformMatrix), EO.origin.addInPlace(this._globalOffset));
          let kO = 0;
          return this._hitPlane && (kO = EO.intersectsPlane(this._hitPlane) ?? 0), EO.origin.addInPlace(EO.direction.scaleInPlace(kO))
        }
        _zoomToMouse(OO) {
          const yO = this.camera,
            EO = 1 - yO.inertia,
            kO = yO.movement.getFrameIndependentInputScale(yO.inertia);
          if (yO.lowerRadiusLimit) {
            const LO = yO.lowerRadiusLimit ?? 0;
            yO.radius - (this._zoomToMouseRadiusOffset + OO * kO) / EO < LO && (OO = ((yO.radius - LO) * EO - this._zoomToMouseRadiusOffset) / kO)
          }
          if (yO.upperRadiusLimit) {
            const LO = yO.upperRadiusLimit ?? 0;
            yO.radius - (this._zoomToMouseRadiusOffset + OO * kO) / EO > LO && (OO = ((yO.radius - LO) * EO - this._zoomToMouseRadiusOffset) / kO)
          }
          const LO = OO / EO / yO.radius,
            zO = this._getPosition(),
            nO = dO.k.mG[6];
          zO.subtractToRef(yO.target, nO), nO.scaleInPlace(LO), nO.scaleInPlace(EO), nO.scaleInPlace(kO), this._inertialPanning.addInPlace(nO), this._zoomToMouseRadiusOffset += OO * kO
        }
        _zeroIfClose(OO) {
          Math.abs(OO.x) < tO.b && (OO.x = 0), Math.abs(OO.y) < tO.b && (OO.y = 0), Math.abs(OO.z) < tO.b && (OO.z = 0)
        }
      }, (() => {
        const dO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        yO = [(0, zO.O)()], EO = [(0, zO.O)()], kO = [(0, zO.O)()], (0, LO.l)(null, null, yO, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelPrecision" in OO,
            get: OO => OO.wheelPrecision,
            set: (OO, yO) => {
              OO.wheelPrecision = yO
            }
          },
          metadata: dO
        }, nO, HO), (0, LO.l)(null, null, EO, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: OO => "zoomToMouseLocation" in OO,
            get: OO => OO.zoomToMouseLocation,
            set: (OO, yO) => {
              OO.zoomToMouseLocation = yO
            }
          },
          metadata: dO
        }, QO, VO), (0, LO.l)(null, null, kO, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelDeltaPercentage" in OO,
            get: OO => OO.wheelDeltaPercentage,
            set: (OO, yO) => {
              OO.wheelDeltaPercentage = yO
            }
          },
          metadata: dO
        }, gO, wO), dO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: dO
        })
      })(), OO
    })();
    cO.e.ArcRotateCameraMouseWheelInput = jO;
    var sO, oO, iO = EO(42109);
    class lO extends cO.h {
      constructor(OO) {
        super(OO)
      }
      addMouseWheel() {
        return this.add(new jO), this
      }
      addPointers() {
        return this.add(new ZO), this
      }
      addKeyboard() {
        return this.add(new JO), this
      }
    }(sO = lO.prototype).addVRDeviceOrientation ?? (sO.addVRDeviceOrientation = (0, iO.k)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (oO = lO.prototype).addGamepad ?? (oO.addGamepad = (0, iO.k)("ArcRotateCameraInputsManager", "addGamepad"));
    var TO = EO(42246),
      uO = EO(42509),
      qO = EO(42515);
    class xO extends uO.d {
      constructor(OO, yO, EO) {
        super(OO, yO, EO), this.input = new qO.c({
          pan: (OO, yO) => {
            this.panAccumulatedPixels.x += OO, this.panAccumulatedPixels.y += yO
          },
          rotate: (OO, yO) => {
            this.rotationAccumulatedPixels.x += OO, this.rotationAccumulatedPixels.y += yO
          },
          zoom: OO => {
            this.zoomAccumulatedPixels += OO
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

    function NO(OO, yO) {
      return isNaN(OO) ? yO : OO
    }
    let IO = (() => {
        var OO;
        let yO, EO, kO, HO, hO, VO, wO, bO, cO, fO, GO, ZO, vO, JO, pO, mO, jO, sO, oO, iO, TO, uO, qO, IO, YO, XO, aO, CO, PO = KO.e,
          rO = [],
          WO = [],
          AO = [],
          eO = [],
          SO = [],
          MO = [],
          Oy = [],
          yy = [],
          Ey = [],
          ky = [],
          Ly = [],
          zy = [],
          ny = [],
          dy = [],
          By = [],
          Hy = [],
          Qy = [],
          hy = [],
          Vy = [],
          ty = [],
          gy = [],
          wy = [],
          by = [],
          Dy = [],
          Uy = [],
          Ry = [],
          Ky = [],
          cy = [],
          Fy = [],
          fy = [],
          Gy = [],
          Zy = [],
          vy = [],
          Jy = [],
          py = [],
          my = [],
          jy = [],
          sy = [],
          oy = [],
          iy = [],
          ly = [],
          Ty = [],
          uy = [],
          qy = [],
          xy = [],
          Ny = [],
          Iy = [];
        return OO = class extends PO {
          get target() {
            return this.Nh
          }
          set target(OO) {
            this.setTarget(OO)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(OO) {
            OO && this.setTarget(OO)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(OO) {
            this.setPosition(OO)
          }
          set upVector(OO) {
            this._upToYMatrix || (this._yToUpMatrix = new dO.d, this._upToYMatrix = new dO.d, this._upVector = dO.p.Zero()), OO.normalize(), this._upVector.bS(OO), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            dO.d.RotationAlignToRef(dO.p.UpReadOnly, this._upVector, this._yToUpMatrix), dO.d.RotationAlignToRef(this._upVector, dO.p.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const OO = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(OO) < this._rotationEpsilon ? 0 : OO
          }
          set inertialAlphaOffset(OO) {
            this._inertialAlphaOffset = OO, 0 === OO && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const OO = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(OO) < this._rotationEpsilon ? 0 : OO
          }
          set inertialBetaOffset(OO) {
            this._inertialBetaOffset = OO, 0 === OO && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const OO = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(OO) < this._rotationEpsilon ? 0 : OO
          }
          set inertialRadiusOffset(OO) {
            this._inertialRadiusOffset = OO, 0 === OO && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(OO) {
            this._panningInertia = OO, this.movement && (this.movement.panInertia = OO)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(OO) {
            this._inertia = OO, this.movement && (this.movement.rotationInertia = OO, this.movement.zoomInertia = OO)
          }
          get angularSensibilityX() {
            const OO = this.inputs.attached.pointers;
            return OO ? OO.angularSensibilityX : 0
          }
          set angularSensibilityX(OO) {
            const yO = this.inputs.attached.pointers;
            yO && (yO.angularSensibilityX = OO)
          }
          get angularSensibilityY() {
            const OO = this.inputs.attached.pointers;
            return OO ? OO.angularSensibilityY : 0
          }
          set angularSensibilityY(OO) {
            const yO = this.inputs.attached.pointers;
            yO && (yO.angularSensibilityY = OO)
          }
          get pinchPrecision() {
            const OO = this.inputs.attached.pointers;
            return OO ? OO.pinchPrecision : 0
          }
          set pinchPrecision(OO) {
            const yO = this.inputs.attached.pointers;
            yO && (yO.pinchPrecision = OO)
          }
          get pinchDeltaPercentage() {
            const OO = this.inputs.attached.pointers;
            return OO ? OO.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(OO) {
            const yO = this.inputs.attached.pointers;
            yO && (yO.pinchDeltaPercentage = OO)
          }
          get useNaturalPinchZoom() {
            const OO = this.inputs.attached.pointers;
            return !!OO && OO.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(OO) {
            const yO = this.inputs.attached.pointers;
            yO && (yO.useNaturalPinchZoom = OO)
          }
          get panningSensibility() {
            const OO = this.inputs.attached.pointers;
            return OO ? OO.panningSensibility : 0
          }
          set panningSensibility(OO) {
            const yO = this.inputs.attached.pointers;
            yO && (yO.panningSensibility = OO)
          }
          get keysUp() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysUp : []
          }
          set keysUp(OO) {
            const yO = this.inputs.attached.keyboard;
            yO && (yO.keysUp = OO)
          }
          get keysDown() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysDown : []
          }
          set keysDown(OO) {
            const yO = this.inputs.attached.keyboard;
            yO && (yO.keysDown = OO)
          }
          get keysLeft() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysLeft : []
          }
          set keysLeft(OO) {
            const yO = this.inputs.attached.keyboard;
            yO && (yO.keysLeft = OO)
          }
          get keysRight() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysRight : []
          }
          set keysRight(OO) {
            const yO = this.inputs.attached.keyboard;
            yO && (yO.keysRight = OO)
          }
          get wheelPrecision() {
            const OO = this.inputs.attached.mousewheel;
            return OO ? OO.wheelPrecision : 0
          }
          set wheelPrecision(OO) {
            const yO = this.inputs.attached.mousewheel;
            yO && (yO.wheelPrecision = OO)
          }
          get zoomToMouseLocation() {
            const OO = this.inputs.attached.mousewheel;
            return !!OO && OO.zoomToMouseLocation
          }
          set zoomToMouseLocation(OO) {
            const yO = this.inputs.attached.mousewheel;
            yO && (yO.zoomToMouseLocation = OO)
          }
          get wheelDeltaPercentage() {
            const OO = this.inputs.attached.mousewheel;
            return OO ? OO.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(OO) {
            const yO = this.inputs.attached.mousewheel;
            yO && (yO.wheelDeltaPercentage = OO)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(OO) {
            this._useCtrlForPanningInternal = OO;
            const yO = this.movement.input,
              EO = yO.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !OO && EO ? yO.inputMap.splice(yO.inputMap.indexOf(EO), 1) : OO && !EO && yO.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const kO = yO.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !OO && kO ? yO.inputMap.splice(yO.inputMap.indexOf(kO), 1) : OO && !kO && yO.addEntry({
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
          set _panningMouseButton(OO) {
            this._panningMouseButtonInternal = OO;
            const yO = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            yO && (yO.button = OO)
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
          set useBouncingBehavior(OO) {
            OO !== this.useBouncingBehavior && (OO ? (this._bouncingBehavior = new DO, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(OO) {
            OO !== this.useFramingBehavior && (OO ? (this._framingBehavior = new UO, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(OO) {
            OO !== this.useAutoRotationBehavior && (OO ? (this._autoRotationBehavior = new gO, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(OO, yO, EO, kO, zO, BO) {
            var HO;
            let QO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(OO, dO.p.Zero(), BO, QO), HO = this, this.alpha = ((0, LO.p)(this, rO), (0, LO.p)(this, WO, void 0)), this.beta = ((0, LO.p)(this, AO), (0, LO.p)(this, eO, void 0)), this.radius = ((0, LO.p)(this, SO), (0, LO.p)(this, MO, void 0)), this.overrideCloneAlphaBetaRadius = ((0, LO.p)(this, Oy), (0, LO.p)(this, yy, void 0)), this.Nh = ((0, LO.p)(this, Ey), (0, LO.p)(this, ky, void 0)), this._targetHost = ((0, LO.p)(this, Ly), (0, LO.p)(this, zy, void 0)), this._upToYMatrix = (0, LO.p)(this, ny), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, LO.p)(this, dy, null), this.upperAlphaLimit = ((0, LO.p)(this, By), (0, LO.p)(this, Hy, null)), this.lowerBetaLimit = ((0, LO.p)(this, Qy), (0, LO.p)(this, hy, .01)), this.upperBetaLimit = ((0, LO.p)(this, Vy), (0, LO.p)(this, ty, Math.PI - .01)), this.lowerRadiusLimit = ((0, LO.p)(this, gy), (0, LO.p)(this, wy, null)), this.upperRadiusLimit = ((0, LO.p)(this, by), (0, LO.p)(this, Dy, null)), this.lowerTargetYLimit = ((0, LO.p)(this, Uy), (0, LO.p)(this, Ry, -1 / 0)), this.inertialPanningX = ((0, LO.p)(this, Ky), (0, LO.p)(this, cy, 0)), this.inertialPanningY = ((0, LO.p)(this, Fy), (0, LO.p)(this, fy, 0)), this.pinchToPanMaxDistance = ((0, LO.p)(this, Gy), (0, LO.p)(this, Zy, 20)), this.panningDistanceLimit = ((0, LO.p)(this, vy), (0, LO.p)(this, Jy, null)), this.panningOriginTarget = ((0, LO.p)(this, py), (0, LO.p)(this, my, dO.p.Zero())), this._panningInertia = ((0, LO.p)(this, jy), .9), this._inertia = .9, this.zoomOnFactor = (0, LO.p)(this, sy, 1), this.targetScreenOffset = ((0, LO.p)(this, oy), (0, LO.p)(this, iy, dO.o.Zero())), this.allowUpsideDown = ((0, LO.p)(this, ly), (0, LO.p)(this, Ty, !0)), this.useInputToRestoreState = ((0, LO.p)(this, uy), (0, LO.p)(this, qy, !0)), this.restoreStateInterpolationFactor = ((0, LO.p)(this, xy), (0, LO.p)(this, Ny, 0)), this._currentInterpolationFactor = ((0, LO.p)(this, Iy), 0), this._viewMatrix = new dO.d, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new dO.p(1, 1, 0), this._transformedDirection = new dO.p, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new nO.c, this.checkCollisions = !1, this.collisionRadius = new dO.p(.5, .5, .5), this._previousPosition = dO.p.Zero(), this._collisionVelocity = dO.p.Zero(), this._newPosition = dO.p.Zero(), this._computationVector = dO.p.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new dO.p(NaN, NaN, NaN), this._goalTargetScreenOffset = new dO.o(NaN, NaN), this._onCollisionPositionChange = function(OO, yO) {
              let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              EO ? (HO.setPosition(yO), HO.Rg && HO.Rg(EO)) : HO._previousPosition.bS(HO._position);
              const kO = Math.cos(HO.alpha),
                LO = Math.sin(HO.alpha),
                zO = Math.cos(HO.beta);
              let nO = Math.sin(HO.beta);
              0 === nO && (nO = 1e-4);
              const dO = HO._getTargetPosition();
              HO._computationVector.xEO(HO.radius * kO * nO, HO.radius * zO, HO.radius * LO * nO), dO.addToRef(HO._computationVector, HO._newPosition), HO._position.bS(HO._newPosition);
              let BO = HO.upVector;
              HO.allowUpsideDown && HO.beta < 0 && (BO = BO.clone(), BO = BO.dt()), HO._computeViewMatrix(HO._position, dO, BO), HO._viewMatrix.addAtIndex(12, HO.targetScreenOffset.x), HO._viewMatrix.addAtIndex(13, HO.targetScreenOffset.y), HO._collisionTriggered = !1
            }, this.Nh = dO.p.Zero(), zO && this.setTarget(zO), this.alpha = yO, this.beta = EO, this.radius = kO, this.getViewMatrix(), this.inputs = new lO(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new xO(this.p_(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Nh = new dO.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = dO.o.Zero()
          }
          _updateCache(OO) {
            OO || super._updateCache(), this._cache.Nh.bS(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.bS(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const OO = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? OO.addToRef(this._targetBoundingCenter, this.Nh) : this.Nh.bS(OO)
            }
            const OO = this._getLockedTargetPosition();
            return OO || this.Nh
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > tO.b && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              zO = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != zO ? this._currentInterpolationFactor = zO : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = NO(OO, this._goalAlpha), this._goalBeta = NO(yO, this._goalBeta), this._goalRadius = NO(EO, this._goalRadius), this._goalTarget.set(NO(kO.x, this._goalTarget.x), NO(kO.y, this._goalTarget.y), NO(kO.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(NO(LO.x, this._goalTargetScreenOffset.x), NO(LO.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, BO.b)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, BO.b)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, BO.b)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, BO.b)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Nh.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(OO, yO) {
            let EO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const LO = arguments;
            yO = FO.i.BackCompatCameraNoPreventDefault(LO), this._useCtrlForPanning = EO, this._panningMouseButton = kO, "boolean" === typeof LO[0] && (LO.length > 1 && (this._useCtrlForPanning = LO[1]), LO.length > 2 && (this._panningMouseButton = LO[2])), this.inputs.attachElement(yO), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(OO, yO, EO) {
            const kO = this.invertRotation ? -1 : 1;
            let LO = OO * this._calculateHandednessMultiplier();
            this.beta < 0 && (LO *= -1), this.alpha += LO * kO, this.beta += yO * kO, this.radius -= EO
          }
          _applyPanDelta(OO, yO) {
            const EO = dO.k.mG[0].xEO(OO, yO, yO);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), EO.multiplyInPlace(this.panningAxis), dO.p.TransformNormalToRef(EO, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const OO = this.upVector,
                yO = dO.p.CrossToRef(this._transformedDirection, OO, this._transformedDirection);
              dO.p.CrossToRef(OO, yO, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Nh);
                dO.p.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Nh.bS(this._transformedDirection)
              } else {
                if (this.parent) {
                  const OO = dO.k.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(OO), OO.transposeToRef(OO), dO.p.TransformCoordinatesToRef(this._transformedDirection, OO, this._transformedDirection)
                }
                this.Nh.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let OO = !1;
            this.movement.computeCurrentFrameDeltas();
            const yO = this.movement.rotationDeltaCurrentFrame,
              EO = this.movement.zoomDeltaCurrentFrame,
              kO = this.movement.panDeltaCurrentFrame;
            if (0 === yO.x && 0 === yO.y && 0 === EO && 0 === kO.x && 0 === kO.y || (OO = !0, 0 === yO.x && 0 === yO.y && 0 === EO || this._applyRotationAndZoomDelta(yO.x, yO.y, EO), 0 === kO.x && 0 === kO.y || this._applyPanDelta(kO.x, kO.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), OO = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const yO = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < yO && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < yO && (this.inertialPanningY = 0), OO = !0
            }
            if (OO) this.stopInterpolation();
            else if (this._isInterpolating) {
              let OO = !1;
              const yO = this._scene.IU().getDeltaTime() / 1e3,
                EO = 1 - Math.pow(2, -yO / this._currentInterpolationFactor),
                kO = NO(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const yO = dO.k.mG[0].set(NO(this._goalTarget.x, this.Nh.x), NO(this._goalTarget.y, this.Nh.y), NO(this._goalTarget.z, this.Nh.z));
                dO.p.LerpToRef(this.target, yO, EO, this.Nh), 10 * dO.p.Distance(this.target, yO) / kO < tO.b ? (this._goalTarget.set(NaN, NaN, NaN), this.target.bS(yO), this.setTarget(this.target, !1, !0, !0)) : OO = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const yO = dO.g.RotationAlphaBetaGammaToRef(NO(this._goalAlpha, this.alpha), NO(this._goalBeta, this.beta), 0, dO.k.Quaternion[0]),
                  kO = dO.g.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, dO.k.Quaternion[1]),
                  LO = dO.g.SlerpToRef(kO, yO, EO, dO.k.Quaternion[2]);
                LO.normalize();
                const zO = LO.toAlphaBetaGammaToRef(dO.k.mG[0]);
                if (this.alpha = zO.x, this.beta = zO.y, LO.isApprox(yO, tO.b / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const OO = yO.toAlphaBetaGammaToRef(dO.k.mG[0]);
                  this.alpha = OO.x, this.beta = OO.y
                } else OO = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (kO - this.radius) * EO, Math.abs(kO / this.radius - 1) < tO.b ? (this._goalRadius = NaN, this.radius = kO) : OO = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const yO = dO.k.Vector2[0].set(NO(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), NO(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                dO.o.LerpToRef(this.targetScreenOffset, yO, EO, this.targetScreenOffset), dO.o.Distance(this.targetScreenOffset, yO) < tO.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.bS(yO)) : OO = !0
              }
              this._isInterpolating = OO
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || dO.p.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const OO = this.alpha;
            var yO, EO;
            this.alpha = function(OO) {
              let yO = Math.PI / 2;
              return 0 === OO.x && 0 === OO.z || (yO = Math.acos(OO.x / Math.sqrt(Math.pow(OO.x, 2) + Math.pow(OO.z, 2)))), OO.z < 0 && (yO = 2 * Math.PI - yO), yO
            }(this._computationVector), this.beta = (yO = this._computationVector.y, EO = this.radius, Math.acos(yO / EO));
            const kO = Math.round((OO - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * kO * Math.PI, this._checkLimits()
          }
          setPosition(OO) {
            this._position.equals(OO) || (this._position.bS(OO), this.rebuildAnglesAndRadius())
          }
          setTarget(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (kO = this.overrideCloneAlphaBetaRadius ?? kO, OO.computeWorldMatrix) yO && OO.m_ ? this._targetBoundingCenter = OO.m_().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, OO.computeWorldMatrix(), this._targetHost = OO, this.Nh = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const yO = OO,
                kO = this._getTargetPosition();
              if (kO && !EO && kO.equals(yO)) return;
              this._targetHost = null, this.Nh = yO, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            kO || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const OO = Math.cos(this.alpha),
              yO = Math.sin(this.alpha),
              EO = Math.cos(this.beta);
            let kO = Math.sin(this.beta);
            0 === kO && (kO = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const LO = this._getTargetPosition();
            if (this._computationVector.xEO(this.radius * OO * kO, this.radius * EO, this.radius * yO * kO), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || dO.p.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), LO.addToRef(this._computationVector, this._newPosition), this.p_().collisionsEnabled && this.checkCollisions) {
              const OO = this.p_().collisionCoordinator;
              this._collider || (this._collider = OO.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, OO.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.bS(this._newPosition);
              let OO = this.upVector;
              this.allowUpsideDown && kO < 0 && (OO = OO.dt()), this._computeViewMatrix(this._position, LO, OO), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.bS(LO), this._viewMatrix
          }
          zoomOn(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            OO = OO || this.p_().meshes;
            const EO = QO.c.MinMax(OO);
            let kO = this._calculateLowerRadiusFromModelBoundingSphere(EO.min, EO.max);
            if (kO = Math.max(Math.min(kO, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = kO * this.zoomOnFactor, this.mode === RO.e.ORTHOGRAPHIC_CAMERA) {
              const OO = this.p_().IU().getAspectRatio(this),
                yO = kO * this.zoomOnFactor / 2;
              this.orthoLeft = -yO * OO, this.orthoRight = yO * OO, this.orthoBottom = -yO, this.orthoTop = yO
            }
            this.focusOn({
              min: EO.min,
              max: EO.max,
              distance: kO
            }, yO)
          }
          focusOn(OO) {
            let yO, EO, kO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === OO.min) {
              const kO = OO || this.p_().meshes;
              yO = QO.c.MinMax(kO), EO = dO.p.Distance(yO.min, yO.max)
            } else {
              yO = OO, EO = OO.distance
            }
            this.Nh = QO.c.Center(yO), kO || (this.maxZ = 2 * EO)
          }
          createRigCamera(yO, EO) {
            let kO = 0;
            switch (this.cameraRigMode) {
              case RO.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case RO.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case RO.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case RO.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case RO.e.RIG_MODE_VR:
                kO = this._cameraRigParams.stereoHalfAngle * (0 === EO ? 1 : -1);
                break;
              case RO.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                kO = this._cameraRigParams.stereoHalfAngle * (0 === EO ? -1 : 1)
            }
            const LO = new OO(yO, this.alpha + kO, this.beta, this.radius, this.Nh, this.p_());
            return LO._cameraRigParams = {}, LO.isRigCamera = !0, LO.rigParent = this, LO.upVector = this.upVector, LO.mode = this.mode, LO.orthoLeft = this.orthoLeft, LO.orthoRight = this.orthoRight, LO.orthoBottom = this.orthoBottom, LO.orthoTop = this.orthoTop, LO
          }
          _updateRigCameras() {
            const OO = this._rigCameras[0],
              yO = this._rigCameras[1];
            switch (OO.beta = yO.beta = this.beta, this.cameraRigMode) {
              case RO.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case RO.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case RO.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case RO.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case RO.e.RIG_MODE_VR:
                OO.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, yO.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case RO.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                OO.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, yO.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(OO, yO) {
            let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const kO = dO.p.Distance(OO, yO),
              LO = this.p_().IU().getAspectRatio(this),
              zO = Math.tan(this.fov / 2),
              nO = zO * LO,
              BO = .5 * kO * EO,
              HO = BO * Math.sqrt(1 + 1 / (nO * nO)),
              QO = BO * Math.sqrt(1 + 1 / (zO * zO));
            return Math.max(HO, QO)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const nO = "function" === typeof Symbol && Symbol.metadata ? Object.create(PO[Symbol.metadata] ?? null) : void 0;
          yO = [(0, zO.O)()], EO = [(0, zO.O)()], kO = [(0, zO.O)()], HO = [(0, zO.O)()], hO = [(0, zO.N)("target")], VO = [(0, zO.z)("targetHost")], wO = [(0, zO.O)()], bO = [(0, zO.O)()], cO = [(0, zO.O)()], fO = [(0, zO.O)()], GO = [(0, zO.O)()], ZO = [(0, zO.O)()], vO = [(0, zO.O)()], JO = [(0, zO.O)()], pO = [(0, zO.O)()], mO = [(0, zO.O)()], jO = [(0, zO.O)()], sO = [(0, zO.O)()], oO = [(0, zO.O)()], iO = [(0, zO.O)()], TO = [(0, zO.N)()], uO = [(0, zO.O)()], qO = [(0, zO.O)()], IO = [(0, zO.O)()], YO = [(0, zO.J)()], XO = [(0, zO.O)()], aO = [(0, zO.O)()], CO = [(0, zO.O)()], (0, LO.l)(OO, null, wO, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: OO => "inertialAlphaOffset" in OO,
              get: OO => OO.inertialAlphaOffset
            },
            metadata: nO
          }, null, rO), (0, LO.l)(OO, null, bO, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: OO => "inertialBetaOffset" in OO,
              get: OO => OO.inertialBetaOffset
            },
            metadata: nO
          }, null, rO), (0, LO.l)(OO, null, cO, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: OO => "inertialRadiusOffset" in OO,
              get: OO => OO.inertialRadiusOffset
            },
            metadata: nO
          }, null, rO), (0, LO.l)(OO, null, uO, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: OO => "panningInertia" in OO,
              get: OO => OO.panningInertia
            },
            metadata: nO
          }, null, rO), (0, LO.l)(OO, null, qO, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: OO => "zoomToMouseLocation" in OO,
              get: OO => OO.zoomToMouseLocation
            },
            metadata: nO
          }, null, rO), (0, LO.l)(null, null, yO, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: OO => "alpha" in OO,
              get: OO => OO.alpha,
              set: (OO, yO) => {
                OO.alpha = yO
              }
            },
            metadata: nO
          }, WO, AO), (0, LO.l)(null, null, EO, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: OO => "beta" in OO,
              get: OO => OO.beta,
              set: (OO, yO) => {
                OO.beta = yO
              }
            },
            metadata: nO
          }, eO, SO), (0, LO.l)(null, null, kO, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: OO => "radius" in OO,
              get: OO => OO.radius,
              set: (OO, yO) => {
                OO.radius = yO
              }
            },
            metadata: nO
          }, MO, Oy), (0, LO.l)(null, null, HO, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: OO => "overrideCloneAlphaBetaRadius" in OO,
              get: OO => OO.overrideCloneAlphaBetaRadius,
              set: (OO, yO) => {
                OO.overrideCloneAlphaBetaRadius = yO
              }
            },
            metadata: nO
          }, yy, Ey), (0, LO.l)(null, null, hO, {
            kind: "field",
            name: "Nh",
            static: !1,
            private: !1,
            access: {
              has: OO => "Nh" in OO,
              get: OO => OO.Nh,
              set: (OO, yO) => {
                OO.Nh = yO
              }
            },
            metadata: nO
          }, ky, Ly), (0, LO.l)(null, null, VO, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: OO => "_targetHost" in OO,
              get: OO => OO._targetHost,
              set: (OO, yO) => {
                OO._targetHost = yO
              }
            },
            metadata: nO
          }, zy, ny), (0, LO.l)(null, null, fO, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "lowerAlphaLimit" in OO,
              get: OO => OO.lowerAlphaLimit,
              set: (OO, yO) => {
                OO.lowerAlphaLimit = yO
              }
            },
            metadata: nO
          }, dy, By), (0, LO.l)(null, null, GO, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "upperAlphaLimit" in OO,
              get: OO => OO.upperAlphaLimit,
              set: (OO, yO) => {
                OO.upperAlphaLimit = yO
              }
            },
            metadata: nO
          }, Hy, Qy), (0, LO.l)(null, null, ZO, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "lowerBetaLimit" in OO,
              get: OO => OO.lowerBetaLimit,
              set: (OO, yO) => {
                OO.lowerBetaLimit = yO
              }
            },
            metadata: nO
          }, hy, Vy), (0, LO.l)(null, null, vO, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "upperBetaLimit" in OO,
              get: OO => OO.upperBetaLimit,
              set: (OO, yO) => {
                OO.upperBetaLimit = yO
              }
            },
            metadata: nO
          }, ty, gy), (0, LO.l)(null, null, JO, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "lowerRadiusLimit" in OO,
              get: OO => OO.lowerRadiusLimit,
              set: (OO, yO) => {
                OO.lowerRadiusLimit = yO
              }
            },
            metadata: nO
          }, wy, by), (0, LO.l)(null, null, pO, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "upperRadiusLimit" in OO,
              get: OO => OO.upperRadiusLimit,
              set: (OO, yO) => {
                OO.upperRadiusLimit = yO
              }
            },
            metadata: nO
          }, Dy, Uy), (0, LO.l)(null, null, mO, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "lowerTargetYLimit" in OO,
              get: OO => OO.lowerTargetYLimit,
              set: (OO, yO) => {
                OO.lowerTargetYLimit = yO
              }
            },
            metadata: nO
          }, Ry, Ky), (0, LO.l)(null, null, jO, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: OO => "inertialPanningX" in OO,
              get: OO => OO.inertialPanningX,
              set: (OO, yO) => {
                OO.inertialPanningX = yO
              }
            },
            metadata: nO
          }, cy, Fy), (0, LO.l)(null, null, sO, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: OO => "inertialPanningY" in OO,
              get: OO => OO.inertialPanningY,
              set: (OO, yO) => {
                OO.inertialPanningY = yO
              }
            },
            metadata: nO
          }, fy, Gy), (0, LO.l)(null, null, oO, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: OO => "pinchToPanMaxDistance" in OO,
              get: OO => OO.pinchToPanMaxDistance,
              set: (OO, yO) => {
                OO.pinchToPanMaxDistance = yO
              }
            },
            metadata: nO
          }, Zy, vy), (0, LO.l)(null, null, iO, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "panningDistanceLimit" in OO,
              get: OO => OO.panningDistanceLimit,
              set: (OO, yO) => {
                OO.panningDistanceLimit = yO
              }
            },
            metadata: nO
          }, Jy, py), (0, LO.l)(null, null, TO, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: OO => "panningOriginTarget" in OO,
              get: OO => OO.panningOriginTarget,
              set: (OO, yO) => {
                OO.panningOriginTarget = yO
              }
            },
            metadata: nO
          }, my, jy), (0, LO.l)(null, null, IO, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: OO => "zoomOnFactor" in OO,
              get: OO => OO.zoomOnFactor,
              set: (OO, yO) => {
                OO.zoomOnFactor = yO
              }
            },
            metadata: nO
          }, sy, oy), (0, LO.l)(null, null, YO, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: OO => "targetScreenOffset" in OO,
              get: OO => OO.targetScreenOffset,
              set: (OO, yO) => {
                OO.targetScreenOffset = yO
              }
            },
            metadata: nO
          }, iy, ly), (0, LO.l)(null, null, XO, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: OO => "allowUpsideDown" in OO,
              get: OO => OO.allowUpsideDown,
              set: (OO, yO) => {
                OO.allowUpsideDown = yO
              }
            },
            metadata: nO
          }, Ty, uy), (0, LO.l)(null, null, aO, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: OO => "useInputToRestoreState" in OO,
              get: OO => OO.useInputToRestoreState,
              set: (OO, yO) => {
                OO.useInputToRestoreState = yO
              }
            },
            metadata: nO
          }, qy, xy), (0, LO.l)(null, null, CO, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: OO => "restoreStateInterpolationFactor" in OO,
              get: OO => OO.restoreStateInterpolationFactor,
              set: (OO, yO) => {
                OO.restoreStateInterpolationFactor = yO
              }
            },
            metadata: nO
          }, Ny, Iy), nO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nO
          })
        })(), OO
      })(),
      YO = !1;
    YO || (YO = !0, HO.c.AddNodeConstructor("ArcRotateCamera", ((OO, yO) => () => new IO(OO, 0, 0, 1, dO.p.Zero(), yO))), (0, TO.d)("BABYLON.ArcRotateCamera", IO))
  },
  44401: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => RO
    });
    var kO = EO(42254),
      LO = EO(42259),
      zO = EO(42117),
      nO = EO(42213),
      dO = EO(42249),
      BO = EO(44404),
      HO = EO(42246),
      QO = EO(42057),
      hO = EO(42284),
      VO = EO(42048),
      tO = EO(42079),
      gO = EO(42300),
      wO = EO(42268),
      bO = EO(42338);
    var DO = EO(42122);
    let UO = !1;
    let RO = (() => {
        var OO;
        let yO, EO, HO, RO, KO, cO, FO, fO, GO, ZO = dO.e,
          vO = [],
          JO = [],
          pO = [],
          mO = [],
          jO = [],
          sO = [],
          oO = [],
          iO = [],
          lO = [],
          TO = [],
          uO = [],
          qO = [],
          xO = [],
          NO = [],
          IO = [];
        return OO = class extends ZO {
          set boundingBoxSize(OO) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(OO)) return;
            this._boundingBoxSize = OO;
            const yO = this.p_();
            yO && yO.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(OO) {
            this._rotationY = OO, this.setReflectionTextureMatrix(nO.d.RotationY(this._rotationY))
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
          constructor(OO, yO) {
            let EO, LO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              zO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              dO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              hO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              RO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              KO = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              cO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              FO = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              fO = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              GO = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              ZO = arguments.length > 13 ? arguments[13] : void 0,
              YO = arguments.length > 14 ? arguments[14] : void 0;
            super(yO), this._delayedOnLoad = (0, kO.p)(this, vO), this.onLoadObservable = new QO.c, this.url = (0, kO.p)(this, JO, void 0), this.boundingBoxPosition = ((0, kO.p)(this, pO), (0, kO.p)(this, mO, nO.p.Zero())), this._boundingBoxSize = (0, kO.p)(this, jO), this._rotationY = 0, this._files = (0, kO.p)(this, sO, null), this._forcedExtension = ((0, kO.p)(this, oO), (0, kO.p)(this, iO, null)), this._extensions = ((0, kO.p)(this, lO), (0, kO.p)(this, TO, null)), this._textureMatrix = ((0, kO.p)(this, uO), (0, kO.p)(this, qO, void 0)), this._textureMatrixRefraction = ((0, kO.p)(this, xO), (0, kO.p)(this, NO, new nO.d)), this._format = (0, kO.p)(this, IO), this._buffer = null, UO || (UO = !0, DO.e.prototype._partialLoadFile = function(OO, yO, EO, kO) {
              let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(OO, (OO => {
                EO[yO] = OO, EO._internalCount++, 6 === EO._internalCount && kO(EO)
              }), void 0, void 0, !0, ((OO, yO) => {
                LO && OO && LO(OO.status + " " + OO.statusText, yO)
              }))
            }, DO.e.prototype._cascadeLoadFiles = function(OO, yO, EO) {
              let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const LO = [];
              LO._internalCount = 0;
              for (let zO = 0; zO < 6; zO++) this._partialLoadFile(EO[zO], zO, LO, yO, kO)
            }, DO.e.prototype._cascadeLoadImgs = function(OO, yO, EO, kO) {
              let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                zO = arguments.length > 5 ? arguments[5] : void 0;
              const nO = [];
              nO._internalCount = 0;
              for (let dO = 0; dO < 6; dO++) this._partialLoadImg(kO[dO], dO, nO, OO, yO, EO, LO, zO)
            }, DO.e.prototype._partialLoadImg = function(OO, yO, EO, kO, LO, zO) {
              let nO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                dO = arguments.length > 7 ? arguments[7] : void 0;
              const BO = (0, wO.b)();
              (0, gO.r)(OO, (OO => {
                EO[yO] = OO, EO._internalCount++, kO && kO.removePendingData(BO), 6 === EO._internalCount && zO && zO(LO, EO)
              }), ((OO, yO) => {
                kO && kO.removePendingData(BO), nO && nO(OO, yO)
              }), kO ? kO.offlineProvider : null, dO), kO && kO.addPendingData(BO)
            }, DO.e.prototype.createCubeTextureBase = function(OO, yO, EO, kO) {
              let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                nO = arguments.length > 6 ? arguments[6] : void 0,
                dO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                BO = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                HO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                QO = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                hO = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                gO = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                wO = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                DO = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                UO = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const RO = hO || new VO.e(this, 7);
              RO.isCube = !0, RO.url = OO, RO.generateMipMaps = !kO, RO._lodGenerationScale = HO, RO._lodGenerationOffset = QO, RO._useSRGBBuffer = !!DO && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!kO), RO !== hO && (RO.label = OO.substring(0, 60)), this._doNotHandleContextLost || (RO._extension = dO, RO._files = EO, RO._buffer = UO);
              const KO = OO;
              this._transformTextureUrl && !hO && (OO = this._transformTextureUrl(OO));
              const cO = dO ?? function(OO) {
                  const yO = OO.split("?")[0],
                    EO = yO.lastIndexOf(".");
                  return EO > -1 ? yO.substring(EO).toLowerCase() : ""
                }(OO),
                FO = (0, bO.b)(cO),
                fO = (OO, yO) => {
                  RO.dispose(), zO ? zO(OO, yO) : OO && tO.e.Warn(OO)
                },
                GO = (zO, hO) => {
                  OO === KO ? zO && fO(zO.status + " " + zO.statusText, hO) : (tO.e.Warn(`Failed to load ${OO}, falling back to the ${KO}`), this.createCubeTextureBase(KO, yO, EO, !!kO, LO, fO, nO, dO, BO, HO, QO, RO, gO, wO, DO, UO))
                };
              if (FO) FO.then((kO => {
                const zO = OO => {
                  gO && gO(RO, OO), kO.loadCubeData(OO, RO, BO, LO, ((OO, yO) => {
                    fO(OO, yO)
                  }))
                };
                UO ? zO(UO) : EO && 6 === EO.length ? kO.supportCascades ? this._cascadeLoadFiles(yO, (OO => zO(OO.map((OO => new Uint8Array(OO))))), EO, fO) : fO("Textures type does not support cascades.") : this._loadFile(OO, (OO => zO(new Uint8Array(OO))), void 0, yO ? yO.offlineProvider || null : void 0, !0, GO)
              }));
              else {
                if (!EO || 0 === EO.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(yO, RO, ((OO, yO) => {
                  wO && wO(OO, yO)
                }), EO, fO)
              }
              return this._internalTexturesCache.push(RO), RO
            }), this.name = OO, this.url = OO, this._noMipmap = zO, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = nO.d.Identity(), this.coordinatesMode = BO.g.CUBIC_MODE;
            let XO = null;
            null === LO || Array.isArray(LO) ? (this._noMipmap = zO, this._format = RO, this._createPolynomials = FO, EO = LO, this._loaderOptions = ZO, this._useSRGBBuffer = YO, this._lodScale = fO, this._lodOffset = GO) : (EO = LO.extensions ?? null, this._noMipmap = LO.noMipmap ?? !1, dO = LO.files ?? null, XO = LO.buffer ?? null, this._format = LO.format ?? 5, KO = LO.prefiltered ?? !1, cO = LO.forcedExtension ?? null, this._createPolynomials = LO.createPolynomials ?? !1, this._lodScale = LO.lodScale ?? .8, this._lodOffset = LO.lodOffset ?? 0, this._loaderOptions = LO.loaderOptions, this._useSRGBBuffer = LO.useSRGBBuffer, this._sphericalPolynomialTargetSize = LO.sphericalPolynomialTargetSize ?? 0, HO = LO.onLoad ?? null, hO = LO.onError ?? null), (OO || dO) && this.updateURL(OO, cO, HO, KO, hO, EO, this.p_()?.useDelayedTextureLoading, dO, XO)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              nO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              dO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              BO = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = OO), this.url = OO, yO && (this._forcedExtension = yO);
            const HO = OO.lastIndexOf("."),
              QO = yO || (HO > -1 ? OO.substring(HO).toLowerCase() : ""),
              hO = 0 === QO.indexOf(".dds"),
              VO = 0 === QO.indexOf(".env"),
              tO = 0 === QO.indexOf(".basis");
            if (VO ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = kO, kO && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), dO) this._files = dO;
            else if (tO || VO || hO || zO || (zO = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, zO) {
              for (let yO = 0; yO < zO.length; yO++) this._files.push(OO + zO[yO]);
              this._extensions = zO
            }
            this._buffer = BO, nO ? (this.delayLoadState = 4, this._delayedOnLoad = EO, this._delayedOnError = LO) : this._loadTexture(EO, LO)
          }
          delayLoad(OO) {
            4 === this.delayLoadState && (OO && (this._forcedExtension = OO), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(OO) {
            if (OO.updateFlag === this._textureMatrix.updateFlag) return;
            if (OO.isIdentity() !== this._textureMatrix.isIdentity() && this.p_()?.markAllMaterialsAsDirty(1, (OO => -1 !== OO.getActiveTextures().indexOf(this))), this._textureMatrix = OO, !this.p_()?.useRightHandedSystem) return;
            const yO = nO.k.mG[0],
              EO = nO.k.Quaternion[0],
              kO = nO.k.mG[1];
            this._textureMatrix.decompose(yO, EO, kO), EO.z *= -1, EO.w *= -1, nO.d.ComposeToRef(yO, EO, kO, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.p_()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const EO = this.p_(),
              kO = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const LO = () => {
                this.onLoadObservable.notifyObservers(this), kO && (kO.dispose(), this.p_()?.markAllMaterialsAsDirty(1)), OO && OO()
              },
              nO = (OO, EO) => {
                this._loadingError = !0, this._errorObject = {
                  message: OO,
                  exception: EO
                }, yO && yO(OO, EO), BO.g.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? zO.e.SetImmediate((() => LO())) : this._texture.onLoadedObservable.add((() => LO())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, EO, this._lodScale, this._lodOffset, OO, nO, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, EO, this._files, this._noMipmap, OO, nO, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let yO = 0;
            const EO = this.irradianceTexture,
              kO = hO.c.Clone((() => {
                const EO = new OO(this.url, this.p_() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return yO = EO.uniqueId, EO
              }), this);
            return kO.uniqueId = yO, EO && !this.irradianceTexture && (this.irradianceTexture = EO), kO
          }
        }, (() => {
          const zO = "function" === typeof Symbol && Symbol.metadata ? Object.create(ZO[Symbol.metadata] ?? null) : void 0;
          yO = [(0, LO.O)()], EO = [(0, LO.N)()], HO = [(0, LO.N)()], RO = [(0, LO.O)("rotationY")], KO = [(0, LO.O)("files")], cO = [(0, LO.O)("forcedExtension")], FO = [(0, LO.O)("extensions")], fO = [(0, LO.v)("textureMatrix")], GO = [(0, LO.v)("textureMatrixRefraction")], (0, kO.l)(OO, null, HO, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: OO => "boundingBoxSize" in OO,
              get: OO => OO.boundingBoxSize
            },
            metadata: zO
          }, null, vO), (0, kO.l)(OO, null, RO, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: OO => "rotationY" in OO,
              set: (OO, yO) => {
                OO.rotationY = yO
              }
            },
            metadata: zO
          }, null, vO), (0, kO.l)(null, null, yO, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: OO => "url" in OO,
              get: OO => OO.url,
              set: (OO, yO) => {
                OO.url = yO
              }
            },
            metadata: zO
          }, JO, pO), (0, kO.l)(null, null, EO, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: OO => "boundingBoxPosition" in OO,
              get: OO => OO.boundingBoxPosition,
              set: (OO, yO) => {
                OO.boundingBoxPosition = yO
              }
            },
            metadata: zO
          }, mO, jO), (0, kO.l)(null, null, KO, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: OO => "_files" in OO,
              get: OO => OO._files,
              set: (OO, yO) => {
                OO._files = yO
              }
            },
            metadata: zO
          }, sO, oO), (0, kO.l)(null, null, cO, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: OO => "_forcedExtension" in OO,
              get: OO => OO._forcedExtension,
              set: (OO, yO) => {
                OO._forcedExtension = yO
              }
            },
            metadata: zO
          }, iO, lO), (0, kO.l)(null, null, FO, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: OO => "_extensions" in OO,
              get: OO => OO._extensions,
              set: (OO, yO) => {
                OO._extensions = yO
              }
            },
            metadata: zO
          }, TO, uO), (0, kO.l)(null, null, fO, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: OO => "_textureMatrix" in OO,
              get: OO => OO._textureMatrix,
              set: (OO, yO) => {
                OO._textureMatrix = yO
              }
            },
            metadata: zO
          }, qO, xO), (0, kO.l)(null, null, GO, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: OO => "_textureMatrixRefraction" in OO,
              get: OO => OO._textureMatrixRefraction,
              set: (OO, yO) => {
                OO._textureMatrixRefraction = yO
              }
            },
            metadata: zO
          }, NO, IO), zO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zO
          })
        })(), OO
      })(),
      KO = !1;

    function cO(OO, yO, EO) {
      let kO = "";
      for (const LO of OO) kO += LO;
      return new RO(kO, yO, null, EO, OO)
    }

    function FO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        kO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const LO = yO.useDelayedTextureLoading;
      yO.useDelayedTextureLoading = !1;
      const zO = new RO(OO, yO, null, !1, null, null, null, void 0, !0, EO, kO);
      return yO.useDelayedTextureLoading = LO, zO
    }

    function fO(OO, yO, EO) {
      const kO = hO.c.Parse((() => {
        let kO = !1;
        return OO.prefiltered && (kO = OO.prefiltered), new RO(EO + (OO.url ?? OO.name), yO, OO.extensions, !1, OO.files || null, null, null, void 0, kO, OO.forcedExtension)
      }), OO, yO);
      if (OO.boundingBoxPosition && (kO.boundingBoxPosition = nO.p.FromArray(OO.boundingBoxPosition)), OO.boundingBoxSize && (kO.boundingBoxSize = nO.p.FromArray(OO.boundingBoxSize)), OO.animations)
        for (let LO = 0; LO < OO.animations.length; LO++) {
          const yO = OO.animations[LO],
            EO = (0, HO.c)("BABYLON.Animation");
          EO && kO.animations.push(EO.Parse(yO))
        }
      return kO
    }
    KO || (KO = !0, RO.CreateFromImages = cO, RO.CreateFromPrefilteredData = FO, RO.Parse = fO, BO.g._CubeTextureParser = fO, (0, HO.d)("BABYLON.CubeTexture", RO))
  },
  44434: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => HO
    });
    var kO = EO(42079),
      LO = EO(44404),
      zO = EO(42166),
      nO = EO(42071),
      dO = EO(42048);
    let BO = !1;
    class HO extends LO.g {
      constructor(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          QO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          hO = arguments.length > 6 ? arguments[6] : void 0;
        const VO = !EO || EO._isScene;
        super(null, VO ? EO : EO?.TO, VO ? !kO : EO, hO, HO, void 0, void 0, void 0, void 0, QO), BO || (BO = !0, nO.ThinEngine.prototype.createDynamicTexture = function(OO, yO, EO, kO) {
          const LO = new dO.e(this, 4);
          return LO.baseWidth = OO, LO.baseHeight = yO, EO && (OO = this.needPOTTextures ? (0, zO.g)(OO, this._caps.maxTextureSize) : OO, yO = this.needPOTTextures ? (0, zO.g)(yO, this._caps.maxTextureSize) : yO), LO.width = OO, LO.height = yO, LO.isReady = !1, LO.generateMipMaps = EO, LO.samplingMode = kO, this.updateTextureSamplingMode(kO, LO), this._internalTexturesCache.push(LO), LO
        }, nO.ThinEngine.prototype.updateDynamicTexture = function(OO, yO, EO) {
          let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            LO = arguments.length > 4 ? arguments[4] : void 0,
            zO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!OO) return;
          const nO = this._gl,
            dO = nO.TEXTURE_2D,
            BO = this._bindTextureDirectly(dO, OO, !0, zO);
          this._unpackFlipY(void 0 === EO ? OO.invertY : EO), kO && nO.pixelStorei(nO.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const HO = this._getWebGLTextureType(OO.type),
            QO = this._getInternalFormat(LO || OO.format),
            hO = this._getRGBABufferInternalSizedFormat(OO.type, QO);
          nO.texImage2D(dO, 0, hO, QO, HO, yO), OO.generateMipMaps && nO.generateMipmap(dO), BO || this._bindTextureDirectly(dO, null), kO && nO.pixelStorei(nO.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), LO && (OO.format = LO), OO._dynamicTextureSource = yO, OO._premulAlpha = kO, OO.invertY = EO || !1, OO.isReady = !0
        }), this.name = OO, this.wrapU = LO.g.CLAMP_ADDRESSMODE, this.wrapV = LO.g.CLAMP_ADDRESSMODE, this._generateMipMaps = kO;
        const tO = this._getEngine();
        if (!tO) return;
        if (yO.getContext) this._canvas = yO, this._ownCanvas = !1, this._texture = tO.createDynamicTexture(this._canvas.width, this._canvas.height, kO, HO);
        else {
          this._canvas = tO.createCanvas(1, 1), this._ownCanvas = !0;
          const OO = yO;
          OO.width || 0 === OO.width ? this._texture = tO.createDynamicTexture(OO.width, OO.height, kO, HO) : this._texture = tO.createDynamicTexture(yO, yO, kO, HO)
        }
        const gO = this.getSize();
        this._canvas.width !== gO.width && (this._canvas.width = gO.width), this._canvas.height !== gO.height && (this._canvas.height = gO.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(OO) {
        this._canvas.width = OO.width, this._canvas.height = OO.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(OO.width, OO.height, this._generateMipMaps, this.samplingMode)
      }
      scale(OO) {
        const yO = this.getSize();
        yO.width *= OO, yO.height *= OO, this._recreate(yO)
      }
      scaleTo(OO, yO) {
        const EO = this.getSize();
        EO.width = OO, EO.height = yO, this._recreate(EO)
      }
      getContext() {
        return this._context
      }
      clear(OO) {
        const yO = this.getSize();
        OO && (this._context.fillStyle = OO), this._context.clearRect(0, 0, yO.width, yO.height)
      }
      update(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === OO || OO, yO, this._format || void 0, void 0, EO)
      }
      drawText(OO, yO, EO, kO, LO, zO, nO) {
        let dO = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const BO = this.getSize();
        if (zO && (this._context.fillStyle = zO, this._context.fillRect(0, 0, BO.width, BO.height)), this._context.font = kO, null === yO || void 0 === yO) {
          const EO = this._context.measureText(OO);
          yO = (BO.width - EO.width) / 2
        }
        if (null === EO || void 0 === EO) {
          const OO = parseInt(kO.replace(/\D/g, ""));
          EO = BO.height / 2 + OO / 3.65
        }
        this._context.fillStyle = LO || "", this._context.fillText(OO, yO, EO), dO && this.update(nO)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const OO = this.p_();
        if (!OO) return this;
        const yO = this.getSize(),
          EO = new HO(this.name, yO, OO, this._generateMipMaps);
        return EO.hasAlpha = this.hasAlpha, EO.level = this.level, EO.wrapU = this.wrapU, EO.wrapV = this.wrapV, EO
      }
      serialize() {
        const OO = this.p_();
        OO && !OO.isReady() && kO.e.Warn("The scene must be ready before serializing the dynamic texture");
        const yO = super.serialize();
        return HO._IsCanvasElement(this._canvas) && (yO.base64String = this._canvas.toDataURL()), yO.invertY = this._invertY, yO.samplingMode = this.samplingMode, yO
      }
      static _IsCanvasElement(OO) {
        return void 0 !== OO.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  44419: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(44404);
    class LO extends kO.g {
      get depth() {
        return this._depth
      }
      constructor(OO, yO, EO, LO, zO, nO) {
        let dO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          BO = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          HO = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : kO.g.TRILINEAR_SAMPLINGMODE,
          QO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          hO = arguments.length > 10 ? arguments[10] : void 0,
          VO = arguments.length > 11 ? arguments[11] : void 0;
        super(null, nO, !dO, BO), this.format = zO, this._texture = nO.IU().createRawTexture2DArray(OO, yO, EO, LO, zO, dO, BO, HO, null, QO, hO ?? 0, VO), this._depth = LO, this.is2DArray = !0
      }
      update(OO) {
        this.updateMipLevel(OO, 0)
      }
      updateMipLevel(OO, yO) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, OO, this._texture.format, this._texture.invertY, null, this._texture.type, yO)
      }
      static CreateRGBATexture(OO, yO, EO, kO, zO) {
        return new LO(OO, yO, EO, kO, 5, zO, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  44412: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO.g
    });
    var kO = EO(44404);
    (0, kO.c)()
  },
  44414: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO.c
    });
    var kO = EO(42628);
    (0, kO.g)()
  },
  44382: (OO, yO, EO) => {
    (0, EO(42699).f)()
  },
  44425: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO.c
    });
    var kO = EO(42660);
    (0, kO.e)()
  },
  43507: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO.f
    });
    var kO = EO(42694);
    (0, kO.c)()
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);