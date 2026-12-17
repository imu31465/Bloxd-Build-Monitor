/*! For license information please see kq0h7.340.15a5f887.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  45497: OO => {
    OO.exports = function(OO) {
      return null != OO && null != OO.constructor && "function" === typeof OO.constructor.isBuffer && OO.constructor.isBuffer(OO)
    }
  },
  45479: (OO, DO, MO) => {
    var TO = MO(45481),
      SO = MO(45490),
      HO = MO(45497);
    MO.g.__TYPEDARRAY_POOL || (MO.g.__TYPEDARRAY_POOL = {
      UINT8: SO([32, 0]),
      UINT16: SO([32, 0]),
      UINT32: SO([32, 0]),
      INT8: SO([32, 0]),
      INT16: SO([32, 0]),
      INT32: SO([32, 0]),
      FLOAT: SO([32, 0]),
      DOUBLE: SO([32, 0]),
      DATA: SO([32, 0]),
      UINT8C: SO([32, 0]),
      BUFFER: SO([32, 0])
    });
    var IO = "undefined" !== typeof Uint8ClampedArray,
      uO = MO.g.__TYPEDARRAY_POOL;
    uO.UINT8C || (uO.UINT8C = SO([32, 0])), uO.BUFFER || (uO.BUFFER = SO([32, 0]));
    var kO = uO.DATA,
      aO = uO.BUFFER;

    function QO(OO) {
      if (OO) {
        var DO = OO.length || OO.byteLength,
          MO = TO.log2(DO);
        kO[MO].push(OO)
      }
    }

    function LO(OO) {
      OO = TO.nextPow2(OO);
      var DO = TO.log2(OO),
        MO = kO[DO];
      return MO.length > 0 ? MO.pop() : new ArrayBuffer(OO)
    }

    function gO(OO) {
      return new Uint8Array(LO(OO), 0, OO)
    }

    function zO(OO) {
      return new Uint16Array(LO(2 * OO), 0, OO)
    }

    function EO(OO) {
      return new Uint32Array(LO(4 * OO), 0, OO)
    }

    function PO(OO) {
      return new Int8Array(LO(OO), 0, OO)
    }

    function xO(OO) {
      return new Int16Array(LO(2 * OO), 0, OO)
    }

    function XO(OO) {
      return new Int32Array(LO(4 * OO), 0, OO)
    }

    function pO(OO) {
      return new Float32Array(LO(4 * OO), 0, OO)
    }

    function wO(OO) {
      return new Float64Array(LO(8 * OO), 0, OO)
    }

    function CO(OO) {
      return IO ? new Uint8ClampedArray(LO(OO), 0, OO) : gO(OO)
    }

    function ZO(OO) {
      return new DataView(LO(OO), 0, OO)
    }
    DO.free = function(OO) {
      if (HO(OO)) aO[TO.log2(OO.length)].push(OO);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(OO) && (OO = OO.buffer), !OO) return;
        var DO = OO.length || OO.byteLength,
          MO = 0 | TO.log2(DO);
        kO[MO].push(OO)
      }
    }, DO.freeUint8 = DO.freeUint16 = DO.freeUint32 = DO.freeInt8 = DO.freeInt16 = DO.freeInt32 = DO.freeFloat32 = DO.freeFloat = DO.freeFloat64 = DO.freeDouble = DO.freeUint8Clamped = DO.freeDataView = function(OO) {
      QO(OO.buffer)
    }, DO.freeArrayBuffer = QO, DO.freeBuffer = function(OO) {
      aO[TO.log2(OO.length)].push(OO)
    }, DO.malloc = function(OO, DO) {
      if (void 0 === DO || "arraybuffer" === DO) return LO(OO);
      switch (DO) {
        case "uint8":
          return gO(OO);
        case "uint16":
          return zO(OO);
        case "uint32":
          return EO(OO);
        case "int8":
          return PO(OO);
        case "int16":
          return xO(OO);
        case "int32":
          return XO(OO);
        case "float":
        case "float32":
          return pO(OO);
        case "double":
        case "float64":
          return wO(OO);
        case "uint8_clamped":
          return CO(OO);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return ZO(OO);
        default:
          return null
      }
      return null
    }, DO.mallocArrayBuffer = LO, DO.mallocUint8 = gO, DO.mallocUint16 = zO, DO.mallocUint32 = EO, DO.mallocInt8 = PO, DO.mallocInt16 = xO, DO.mallocInt32 = XO, DO.mallocFloat32 = DO.mallocFloat = pO, DO.mallocFloat64 = DO.mallocDouble = wO, DO.mallocUint8Clamped = CO, DO.mallocDataView = ZO, DO.clearCache = function() {
      for (var OO = 0; OO < 32; ++OO) uO.UINT8[OO].length = 0, uO.UINT16[OO].length = 0, uO.UINT32[OO].length = 0, uO.INT8[OO].length = 0, uO.INT16[OO].length = 0, uO.INT32[OO].length = 0, uO.FLOAT[OO].length = 0, uO.DOUBLE[OO].length = 0, uO.UINT8C[OO].length = 0, kO[OO].length = 0, aO[OO].length = 0
    }
  },
  45481: (OO, DO) => {
    function MO(OO) {
      var DO = 32;
      return (OO &= -OO) && DO--, 65535 & OO && (DO -= 16), 16711935 & OO && (DO -= 8), 252645135 & OO && (DO -= 4), 858993459 & OO && (DO -= 2), 1431655765 & OO && (DO -= 1), DO
    }
    DO.INT_BITS = 32, DO.INT_MAX = 2147483647, DO.INT_MIN = -1 << 31, DO.sign = function(OO) {
      return (OO > 0) - (OO < 0)
    }, DO.abs = function(OO) {
      var DO = OO >> 31;
      return (OO ^ DO) - DO
    }, DO.min = function(OO, DO) {
      return DO ^ (OO ^ DO) & -(OO < DO)
    }, DO.max = function(OO, DO) {
      return OO ^ (OO ^ DO) & -(OO < DO)
    }, DO.isPow2 = function(OO) {
      return !(OO & OO - 1) && !!OO
    }, DO.log2 = function(OO) {
      var DO, MO;
      return DO = (OO > 65535) << 4, DO |= MO = ((OO >>>= DO) > 255) << 3, DO |= MO = ((OO >>>= MO) > 15) << 2, (DO |= MO = ((OO >>>= MO) > 3) << 1) | (OO >>>= MO) >> 1
    }, DO.log10 = function(OO) {
      return OO >= 1e9 ? 9 : OO >= 1e8 ? 8 : OO >= 1e7 ? 7 : OO >= 1e6 ? 6 : OO >= 1e5 ? 5 : OO >= 1e4 ? 4 : OO >= 1e3 ? 3 : OO >= 100 ? 2 : OO >= 10 ? 1 : 0
    }, DO.popCount = function(OO) {
      return 16843009 * ((OO = (858993459 & (OO -= OO >>> 1 & 1431655765)) + (OO >>> 2 & 858993459)) + (OO >>> 4) & 252645135) >>> 24
    }, DO.countTrailingZeros = MO, DO.nextPow2 = function(OO) {
      return OO += 0 === OO, --OO, OO |= OO >>> 1, OO |= OO >>> 2, OO |= OO >>> 4, OO |= OO >>> 8, (OO |= OO >>> 16) + 1
    }, DO.prevPow2 = function(OO) {
      return OO |= OO >>> 1, OO |= OO >>> 2, OO |= OO >>> 4, OO |= OO >>> 8, (OO |= OO >>> 16) - (OO >>> 1)
    }, DO.parity = function(OO) {
      return OO ^= OO >>> 16, OO ^= OO >>> 8, OO ^= OO >>> 4, 27030 >>> (OO &= 15) & 1
    };
    var TO = new Array(256);
    ! function(OO) {
      for (var DO = 0; DO < 256; ++DO) {
        var MO = DO,
          TO = DO,
          SO = 7;
        for (MO >>>= 1; MO; MO >>>= 1) TO <<= 1, TO |= 1 & MO, --SO;
        OO[DO] = TO << SO & 255
      }
    }(TO), DO.reverse = function(OO) {
      return TO[255 & OO] << 24 | TO[OO >>> 8 & 255] << 16 | TO[OO >>> 16 & 255] << 8 | TO[OO >>> 24 & 255]
    }, DO.interleave2 = function(OO, DO) {
      return (OO = 1431655765 & ((OO = 858993459 & ((OO = 252645135 & ((OO = 16711935 & ((OO &= 65535) | OO << 8)) | OO << 4)) | OO << 2)) | OO << 1)) | (DO = 1431655765 & ((DO = 858993459 & ((DO = 252645135 & ((DO = 16711935 & ((DO &= 65535) | DO << 8)) | DO << 4)) | DO << 2)) | DO << 1)) << 1
    }, DO.deinterleave2 = function(OO, DO) {
      return (OO = 65535 & ((OO = 16711935 & ((OO = 252645135 & ((OO = 858993459 & ((OO = OO >>> DO & 1431655765) | OO >>> 1)) | OO >>> 2)) | OO >>> 4)) | OO >>> 16)) << 16 >> 16
    }, DO.interleave3 = function(OO, DO, MO) {
      return OO = 1227133513 & ((OO = 3272356035 & ((OO = 251719695 & ((OO = 4278190335 & ((OO &= 1023) | OO << 16)) | OO << 8)) | OO << 4)) | OO << 2), (OO |= (DO = 1227133513 & ((DO = 3272356035 & ((DO = 251719695 & ((DO = 4278190335 & ((DO &= 1023) | DO << 16)) | DO << 8)) | DO << 4)) | DO << 2)) << 1) | (MO = 1227133513 & ((MO = 3272356035 & ((MO = 251719695 & ((MO = 4278190335 & ((MO &= 1023) | MO << 16)) | MO << 8)) | MO << 4)) | MO << 2)) << 2
    }, DO.deinterleave3 = function(OO, DO) {
      return (OO = 1023 & ((OO = 4278190335 & ((OO = 251719695 & ((OO = 3272356035 & ((OO = OO >>> DO & 1227133513) | OO >>> 2)) | OO >>> 4)) | OO >>> 8)) | OO >>> 16)) << 22 >> 22
    }, DO.nextCombination = function(OO) {
      var DO = OO | OO - 1;
      return DO + 1 | (~DO & -~DO) - 1 >>> MO(OO) + 1
    }
  },
  45477: (OO, DO, MO) => {
    OO.exports = function(OO, DO, MO) {
      switch (arguments.length) {
        case 1:
          return TO = [], aO(SO = OO, SO, QO, !0), TO;
        case 2:
          return "function" === typeof DO ? aO(OO, OO, DO, !0) : function(OO, DO) {
            return TO = [], aO(OO, DO, QO, !1), TO
          }(OO, DO);
        case 3:
          return aO(OO, DO, MO, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var SO
    };
    var TO, SO = MO(45479),
      HO = MO(45505),
      IO = MO(45515);

    function uO(OO, DO) {
      for (var MO = 0; MO < OO; ++MO)
        if (!(DO[MO] <= DO[MO + OO])) return !0;
      return !1
    }

    function kO(OO, DO, MO, TO) {
      for (var SO = 0, HO = 0, IO = 0, kO = OO.length; IO < kO; ++IO) {
        var aO = OO[IO];
        if (!uO(DO, aO)) {
          for (var QO = 0; QO < 2 * DO; ++QO) MO[SO++] = aO[QO];
          TO[HO++] = IO
        }
      }
      return HO
    }

    function aO(OO, DO, MO, TO) {
      var uO = OO.length,
        aO = DO.length;
      if (!(uO <= 0 || aO <= 0)) {
        var QO = OO[0].length >>> 1;
        if (!(QO <= 0)) {
          var LO, gO = SO.mallocDouble(2 * QO * uO),
            zO = SO.mallocInt32(uO);
          if ((uO = kO(OO, QO, gO, zO)) > 0) {
            if (1 === QO && TO) HO.init(uO), LO = HO.sweepComplete(QO, MO, 0, uO, gO, zO, 0, uO, gO, zO);
            else {
              var EO = SO.mallocDouble(2 * QO * aO),
                PO = SO.mallocInt32(aO);
              (aO = kO(DO, QO, EO, PO)) > 0 && (HO.init(uO + aO), LO = 1 === QO ? HO.sweepBipartite(QO, MO, 0, uO, gO, zO, 0, aO, EO, PO) : IO(QO, MO, TO, uO, gO, zO, aO, EO, PO), SO.free(EO), SO.free(PO))
            }
            SO.free(gO), SO.free(zO)
          }
          return LO
        }
      }
    }

    function QO(OO, DO) {
      TO.push([OO, DO])
    }
  },
  45519: (OO, DO) => {
    var MO = "d",
      TO = "ax",
      SO = "fp",
      HO = "es",
      IO = "rs",
      uO = "re",
      kO = "rb",
      aO = "bs",
      QO = "be",
      LO = "bb",
      gO = [MO, TO, "vv", IO, uO, kO, "ri", aO, QO, LO, "bi"];

    function zO(OO) {
      var DO = "bruteForce" + (OO ? "Full" : "Partial"),
        TO = [],
        IO = gO.slice();
      OO || IO.splice(3, 0, SO);
      var uO = ["function " + DO + "(" + IO.join() + "){"];

      function kO(DO, SO) {
        var IO = function(OO, DO, TO) {
          var SO = "bruteForce" + (OO ? "Red" : "Blue") + (DO ? "Flip" : "") + (TO ? "Full" : ""),
            IO = ["function ", SO, "(", gO.join(), "){", "var ", HO, "=2*", MO, ";"],
            uO = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            kO = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (TO ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return OO ? IO.push(uO, "Q", ":", kO) : IO.push(kO, "Q", ":", uO), TO ? IO.push("if(y1<x0||x1<y0)continue;") : DO ? IO.push("if(y0<=x0||x1<y0)continue;") : IO.push("if(y0<x0||x1<y0)continue;"), IO.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), DO ? IO.push("yi,xi") : IO.push("xi,yi"), IO.push(");if(rv!==void 0)return rv;}}}"), {
            name: SO,
            code: IO.join("")
          }
        }(DO, SO, OO);
        TO.push(IO.code), uO.push("return " + IO.name + "(" + gO.join() + ");")
      }
      uO.push("if(re-rs>be-bs){"), OO ? (kO(!0, !1), uO.push("}else{"), kO(!1, !1)) : (uO.push("if(fp){"), kO(!0, !0), uO.push("}else{"), kO(!0, !1), uO.push("}}else{if(fp){"), kO(!1, !0), uO.push("}else{"), kO(!1, !1), uO.push("}")), uO.push("}}return " + DO);
      var aO = TO.join("") + uO.join("");
      return new Function(aO)()
    }
    DO.partial = zO(!1), DO.full = zO(!0)
  },
  45515: (OO, DO, MO) => {
    OO.exports = function(OO, DO, MO, HO, QO, jO, eO, yO, iO) {
      ! function(OO, DO) {
        var MO = 8 * SO.log2(DO + 1) * (OO + 1) | 0,
          HO = SO.nextPow2(CO * MO);
        KO.length < HO && (TO.free(KO), KO = TO.mallocInt32(HO));
        var IO = SO.nextPow2(ZO * MO);
        UO.length < IO && (TO.free(UO), UO = TO.mallocDouble(IO))
      }(OO, HO + eO);
      var YO, WO = 0,
        fO = 2 * OO;
      sO(WO++, 0, 0, HO, 0, eO, MO ? 16 : 0, -1 / 0, 1 / 0), MO || sO(WO++, 0, 0, eO, 0, HO, 1, -1 / 0, 1 / 0);
      for (; WO > 0;) {
        var NO = (WO -= 1) * CO,
          lO = KO[NO],
          dO = KO[NO + 1],
          qO = KO[NO + 2],
          hO = KO[NO + 3],
          rO = KO[NO + 4],
          cO = KO[NO + 5],
          JO = WO * ZO,
          BO = UO[JO],
          mO = UO[JO + 1],
          FO = 1 & cO,
          tO = !!(16 & cO),
          oO = QO,
          vO = jO,
          VO = yO,
          bO = iO;
        if (FO && (oO = yO, vO = iO, VO = QO, bO = jO), !(2 & cO && dO >= (qO = xO(OO, lO, dO, qO, oO, vO, mO))) && !(4 & cO && (dO = XO(OO, lO, dO, qO, oO, vO, BO)) >= qO)) {
          var GO = qO - dO,
            nO = rO - hO;
          if (tO) {
            if (OO * GO * (GO + nO) < zO) {
              if (void 0 !== (YO = kO.scanComplete(OO, lO, DO, dO, qO, oO, vO, hO, rO, VO, bO))) return YO;
              continue
            }
          } else {
            if (OO * Math.min(GO, nO) < LO) {
              if (void 0 !== (YO = IO(OO, lO, DO, FO, dO, qO, oO, vO, hO, rO, VO, bO))) return YO;
              continue
            }
            if (OO * GO * nO < gO) {
              if (void 0 !== (YO = kO.scanBipartite(OO, lO, DO, FO, dO, qO, oO, vO, hO, rO, VO, bO))) return YO;
              continue
            }
          }
          var OD = EO(OO, lO, dO, qO, oO, vO, BO, mO);
          if (dO < OD)
            if (OO * (OD - dO) < LO) {
              if (void 0 !== (YO = uO(OO, lO + 1, DO, dO, OD, oO, vO, hO, rO, VO, bO))) return YO
            } else if (lO === OO - 2) {
            if (void 0 !== (YO = FO ? kO.sweepBipartite(OO, DO, hO, rO, VO, bO, dO, OD, oO, vO) : kO.sweepBipartite(OO, DO, dO, OD, oO, vO, hO, rO, VO, bO))) return YO
          } else sO(WO++, lO + 1, dO, OD, hO, rO, FO, -1 / 0, 1 / 0), sO(WO++, lO + 1, hO, rO, dO, OD, 1 ^ FO, -1 / 0, 1 / 0);
          if (OD < qO) {
            var DD = aO(OO, lO, hO, rO, VO, bO),
              MD = VO[fO * DD + lO],
              TD = PO(OO, lO, DD, rO, VO, bO, MD);
            if (TD < rO && sO(WO++, lO, OD, qO, TD, rO, (4 | FO) + (tO ? 16 : 0), MD, mO), hO < DD && sO(WO++, lO, OD, qO, hO, DD, (2 | FO) + (tO ? 16 : 0), BO, MD), DD + 1 === TD) {
              if (void 0 !== (YO = tO ? RO(OO, lO, DO, OD, qO, oO, vO, DD, VO, bO[DD]) : AO(OO, lO, DO, FO, OD, qO, oO, vO, DD, VO, bO[DD]))) return YO
            } else if (DD < TD) {
              var SD;
              if (tO) {
                if (OD < (SD = pO(OO, lO, OD, qO, oO, vO, MD))) {
                  var HD = PO(OO, lO, OD, SD, oO, vO, MD);
                  if (lO === OO - 2) {
                    if (OD < HD && void 0 !== (YO = kO.sweepComplete(OO, DO, OD, HD, oO, vO, DD, TD, VO, bO))) return YO;
                    if (HD < SD && void 0 !== (YO = kO.sweepBipartite(OO, DO, HD, SD, oO, vO, DD, TD, VO, bO))) return YO
                  } else OD < HD && sO(WO++, lO + 1, OD, HD, DD, TD, 16, -1 / 0, 1 / 0), HD < SD && (sO(WO++, lO + 1, HD, SD, DD, TD, 0, -1 / 0, 1 / 0), sO(WO++, lO + 1, DD, TD, HD, SD, 1, -1 / 0, 1 / 0))
                }
              } else OD < (SD = FO ? wO(OO, lO, OD, qO, oO, vO, MD) : pO(OO, lO, OD, qO, oO, vO, MD)) && (lO === OO - 2 ? YO = FO ? kO.sweepBipartite(OO, DO, DD, TD, VO, bO, OD, SD, oO, vO) : kO.sweepBipartite(OO, DO, OD, SD, oO, vO, DD, TD, VO, bO) : (sO(WO++, lO + 1, OD, SD, DD, TD, FO, -1 / 0, 1 / 0), sO(WO++, lO + 1, DD, TD, OD, SD, 1 ^ FO, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var TO = MO(45479),
      SO = MO(45481),
      HO = MO(45519),
      IO = HO.partial,
      uO = HO.full,
      kO = MO(45505),
      aO = MO(45526),
      QO = MO(45531),
      LO = 128,
      gO = 1 << 22,
      zO = 1 << 22,
      EO = QO("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      PO = QO("lo===p0", ["p0"]),
      xO = QO("lo<p0", ["p0"]),
      XO = QO("hi<=p0", ["p0"]),
      pO = QO("lo<=p0&&p0<=hi", ["p0"]),
      wO = QO("lo<p0&&p0<=hi", ["p0"]),
      CO = 6,
      ZO = 2,
      KO = TO.mallocInt32(1024),
      UO = TO.mallocDouble(1024);

    function sO(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
      var aO = CO * OO;
      KO[aO] = DO, KO[aO + 1] = MO, KO[aO + 2] = TO, KO[aO + 3] = SO, KO[aO + 4] = HO, KO[aO + 5] = IO;
      var QO = ZO * OO;
      UO[QO] = uO, UO[QO + 1] = kO
    }

    function AO(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO) {
      var LO = 2 * OO,
        gO = kO * LO,
        zO = aO[gO + DO];
      OO: for (var EO = SO, PO = SO * LO; EO < HO; ++EO, PO += LO) {
        var xO = IO[PO + DO],
          XO = IO[PO + DO + OO];
        if (!(zO < xO || XO < zO) && (!TO || zO !== xO)) {
          for (var pO, wO = uO[EO], CO = DO + 1; CO < OO; ++CO) {
            xO = IO[PO + CO], XO = IO[PO + CO + OO];
            var ZO = aO[gO + CO],
              KO = aO[gO + CO + OO];
            if (XO < ZO || KO < xO) continue OO
          }
          if (void 0 !== (pO = TO ? MO(QO, wO) : MO(wO, QO))) return pO
        }
      }
    }

    function RO(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO) {
      var QO = 2 * OO,
        LO = uO * QO,
        gO = kO[LO + DO];
      OO: for (var zO = TO, EO = TO * QO; zO < SO; ++zO, EO += QO) {
        var PO = IO[zO];
        if (PO !== aO) {
          var xO = HO[EO + DO],
            XO = HO[EO + DO + OO];
          if (!(gO < xO || XO < gO)) {
            for (var pO = DO + 1; pO < OO; ++pO) {
              xO = HO[EO + pO], XO = HO[EO + pO + OO];
              var wO = kO[LO + pO],
                CO = kO[LO + pO + OO];
              if (XO < wO || CO < xO) continue OO
            }
            var ZO = MO(PO, aO);
            if (void 0 !== ZO) return ZO
          }
        }
      }
    }
  },
  45526: (OO, DO, MO) => {
    OO.exports = function(OO, DO, MO, IO, uO, kO) {
      if (IO <= MO + 1) return MO;
      var aO = MO,
        QO = IO,
        LO = IO + MO >>> 1,
        gO = 2 * OO,
        zO = LO,
        EO = uO[gO * LO + DO];
      for (; aO < QO;) {
        if (QO - aO < SO) {
          HO(OO, DO, aO, QO, uO, kO), EO = uO[gO * LO + DO];
          break
        }
        var PO = QO - aO,
          xO = Math.random() * PO + aO | 0,
          XO = uO[gO * xO + DO],
          pO = Math.random() * PO + aO | 0,
          wO = uO[gO * pO + DO],
          CO = Math.random() * PO + aO | 0,
          ZO = uO[gO * CO + DO];
        XO <= wO ? ZO >= wO ? (zO = pO, EO = wO) : XO >= ZO ? (zO = xO, EO = XO) : (zO = CO, EO = ZO) : wO >= ZO ? (zO = pO, EO = wO) : ZO >= XO ? (zO = xO, EO = XO) : (zO = CO, EO = ZO);
        for (var KO = gO * (QO - 1), UO = gO * zO, sO = 0; sO < gO; ++sO, ++KO, ++UO) {
          var AO = uO[KO];
          uO[KO] = uO[UO], uO[UO] = AO
        }
        var RO = kO[QO - 1];
        kO[QO - 1] = kO[zO], kO[zO] = RO;
        for (KO = gO * (QO - 1), UO = gO * (zO = TO(OO, DO, aO, QO - 1, uO, kO, EO)), sO = 0; sO < gO; ++sO, ++KO, ++UO) {
          AO = uO[KO];
          uO[KO] = uO[UO], uO[UO] = AO
        }
        RO = kO[QO - 1];
        if (kO[QO - 1] = kO[zO], kO[zO] = RO, LO < zO) {
          for (QO = zO - 1; aO < QO && uO[gO * (QO - 1) + DO] === EO;) QO -= 1;
          QO += 1
        } else {
          if (!(zO < LO)) break;
          for (aO = zO + 1; aO < QO && uO[gO * aO + DO] === EO;) aO += 1
        }
      }
      return TO(OO, DO, MO, LO, uO, kO, uO[gO * LO + DO])
    };
    var TO = MO(45531)("lo<p0", ["p0"]),
      SO = 8;

    function HO(OO, DO, MO, TO, SO, HO) {
      for (var IO = 2 * OO, uO = IO * (MO + 1) + DO, kO = MO + 1; kO < TO; ++kO, uO += IO)
        for (var aO = SO[uO], QO = kO, LO = IO * (kO - 1); QO > MO && SO[LO + DO] > aO; --QO, LO -= IO) {
          for (var gO = LO, zO = LO + IO, EO = 0; EO < IO; ++EO, ++gO, ++zO) {
            var PO = SO[gO];
            SO[gO] = SO[zO], SO[zO] = PO
          }
          var xO = HO[QO];
          HO[QO] = HO[QO - 1], HO[QO - 1] = xO
        }
    }
  },
  45531: OO => {
    OO.exports = function(OO, MO) {
      var TO = "abcdef".split("").concat(MO),
        SO = [];
      OO.indexOf("lo") >= 0 && SO.push("lo=e[k+n]");
      OO.indexOf("hi") >= 0 && SO.push("hi=e[k+o]");
      return TO.push(DO.replace("_", SO.join()).replace("$", OO)), Function.apply(void 0, TO)
    };
    var DO = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  45511: OO => {
    OO.exports = function(OO, TO) {
      TO <= 4 * DO ? MO(0, TO - 1, OO) : aO(0, TO - 1, OO)
    };
    var DO = 32;

    function MO(OO, DO, MO) {
      for (var TO = 2 * (OO + 1), SO = OO + 1; SO <= DO; ++SO) {
        for (var HO = MO[TO++], IO = MO[TO++], uO = SO, kO = TO - 2; uO-- > OO;) {
          var aO = MO[kO - 2],
            QO = MO[kO - 1];
          if (aO < HO) break;
          if (aO === HO && QO < IO) break;
          MO[kO] = aO, MO[kO + 1] = QO, kO -= 2
        }
        MO[kO] = HO, MO[kO + 1] = IO
      }
    }

    function TO(OO, DO, MO) {
      DO *= 2;
      var TO = MO[OO *= 2],
        SO = MO[OO + 1];
      MO[OO] = MO[DO], MO[OO + 1] = MO[DO + 1], MO[DO] = TO, MO[DO + 1] = SO
    }

    function SO(OO, DO, MO) {
      DO *= 2, MO[OO *= 2] = MO[DO], MO[OO + 1] = MO[DO + 1]
    }

    function HO(OO, DO, MO, TO) {
      DO *= 2, MO *= 2;
      var SO = TO[OO *= 2],
        HO = TO[OO + 1];
      TO[OO] = TO[DO], TO[OO + 1] = TO[DO + 1], TO[DO] = TO[MO], TO[DO + 1] = TO[MO + 1], TO[MO] = SO, TO[MO + 1] = HO
    }

    function IO(OO, DO, MO, TO, SO) {
      DO *= 2, SO[OO *= 2] = SO[DO], SO[DO] = MO, SO[OO + 1] = SO[DO + 1], SO[DO + 1] = TO
    }

    function uO(OO, DO, MO) {
      DO *= 2;
      var TO = MO[OO *= 2],
        SO = MO[DO];
      return !(TO < SO) && (TO !== SO || MO[OO + 1] > MO[DO + 1])
    }

    function kO(OO, DO, MO, TO) {
      var SO = TO[OO *= 2];
      return SO < DO || SO === DO && TO[OO + 1] < MO
    }

    function aO(OO, QO, LO) {
      var gO = (QO - OO + 1) / 6 | 0,
        zO = OO + gO,
        EO = QO - gO,
        PO = OO + QO >> 1,
        xO = PO - gO,
        XO = PO + gO,
        pO = zO,
        wO = xO,
        CO = PO,
        ZO = XO,
        KO = EO,
        UO = OO + 1,
        sO = QO - 1,
        AO = 0;
      uO(pO, wO, LO) && (AO = pO, pO = wO, wO = AO), uO(ZO, KO, LO) && (AO = ZO, ZO = KO, KO = AO), uO(pO, CO, LO) && (AO = pO, pO = CO, CO = AO), uO(wO, CO, LO) && (AO = wO, wO = CO, CO = AO), uO(pO, ZO, LO) && (AO = pO, pO = ZO, ZO = AO), uO(CO, ZO, LO) && (AO = CO, CO = ZO, ZO = AO), uO(wO, KO, LO) && (AO = wO, wO = KO, KO = AO), uO(wO, CO, LO) && (AO = wO, wO = CO, CO = AO), uO(ZO, KO, LO) && (AO = ZO, ZO = KO, KO = AO);
      for (var RO = LO[2 * wO], jO = LO[2 * wO + 1], eO = LO[2 * ZO], yO = LO[2 * ZO + 1], iO = 2 * pO, YO = 2 * CO, WO = 2 * KO, fO = 2 * zO, NO = 2 * PO, lO = 2 * EO, dO = 0; dO < 2; ++dO) {
        var qO = LO[iO + dO],
          hO = LO[YO + dO],
          rO = LO[WO + dO];
        LO[fO + dO] = qO, LO[NO + dO] = hO, LO[lO + dO] = rO
      }
      SO(xO, OO, LO), SO(XO, QO, LO);
      for (var cO = UO; cO <= sO; ++cO)
        if (kO(cO, RO, jO, LO)) cO !== UO && TO(cO, UO, LO), ++UO;
        else if (!kO(cO, eO, yO, LO))
        for (;;) {
          if (kO(sO, eO, yO, LO)) {
            kO(sO, RO, jO, LO) ? (HO(cO, UO, sO, LO), ++UO, --sO) : (TO(cO, sO, LO), --sO);
            break
          }
          if (--sO < cO) break
        }
      IO(OO, UO - 1, RO, jO, LO), IO(QO, sO + 1, eO, yO, LO), UO - 2 - OO <= DO ? MO(OO, UO - 2, LO) : aO(OO, UO - 2, LO), QO - (sO + 2) <= DO ? MO(sO + 2, QO, LO) : aO(sO + 2, QO, LO), sO - UO <= DO ? MO(UO, sO, LO) : aO(UO, sO, LO)
    }
  },
  45505: (OO, DO, MO) => {
    OO.exports = {
      init: function(OO) {
        var DO = SO.nextPow2(OO);
        kO.length < DO && (TO.free(kO), kO = TO.mallocInt32(DO));
        aO.length < DO && (TO.free(aO), aO = TO.mallocInt32(DO));
        QO.length < DO && (TO.free(QO), QO = TO.mallocInt32(DO));
        LO.length < DO && (TO.free(LO), LO = TO.mallocInt32(DO));
        gO.length < DO && (TO.free(gO), gO = TO.mallocInt32(DO));
        zO.length < DO && (TO.free(zO), zO = TO.mallocInt32(DO));
        var MO = 8 * DO;
        EO.length < MO && (TO.free(EO), EO = TO.mallocDouble(MO))
      },
      sweepBipartite: function(OO, DO, MO, TO, SO, uO, gO, zO, XO, pO) {
        for (var wO = 0, CO = 2 * OO, ZO = OO - 1, KO = CO - 1, UO = MO; UO < TO; ++UO) {
          var sO = uO[UO],
            AO = CO * UO;
          EO[wO++] = SO[AO + ZO], EO[wO++] = -(sO + 1), EO[wO++] = SO[AO + KO], EO[wO++] = sO
        }
        for (UO = gO; UO < zO; ++UO) {
          sO = pO[UO] + IO;
          var RO = CO * UO;
          EO[wO++] = XO[RO + ZO], EO[wO++] = -sO, EO[wO++] = XO[RO + KO], EO[wO++] = sO
        }
        var jO = wO >>> 1;
        HO(EO, jO);
        var eO = 0,
          yO = 0;
        for (UO = 0; UO < jO; ++UO) {
          var iO = 0 | EO[2 * UO + 1];
          if (iO >= IO) PO(QO, LO, yO--, iO = iO - IO | 0);
          else if (iO >= 0) PO(kO, aO, eO--, iO);
          else if (iO <= -IO) {
            iO = -iO - IO | 0;
            for (var YO = 0; YO < eO; ++YO) {
              if (void 0 !== (WO = DO(kO[YO], iO))) return WO
            }
            xO(QO, LO, yO++, iO)
          } else {
            iO = -iO - 1 | 0;
            for (YO = 0; YO < yO; ++YO) {
              var WO;
              if (void 0 !== (WO = DO(iO, QO[YO]))) return WO
            }
            xO(kO, aO, eO++, iO)
          }
        }
      },
      sweepComplete: function(OO, DO, MO, TO, SO, IO, uO, XO, pO, wO) {
        for (var CO = 0, ZO = 2 * OO, KO = OO - 1, UO = ZO - 1, sO = MO; sO < TO; ++sO) {
          var AO = IO[sO] + 1 << 1,
            RO = ZO * sO;
          EO[CO++] = SO[RO + KO], EO[CO++] = -AO, EO[CO++] = SO[RO + UO], EO[CO++] = AO
        }
        for (sO = uO; sO < XO; ++sO) {
          AO = wO[sO] + 1 << 1;
          var jO = ZO * sO;
          EO[CO++] = pO[jO + KO], EO[CO++] = 1 | -AO, EO[CO++] = pO[jO + UO], EO[CO++] = 1 | AO
        }
        var eO = CO >>> 1;
        HO(EO, eO);
        var yO = 0,
          iO = 0,
          YO = 0;
        for (sO = 0; sO < eO; ++sO) {
          var WO = 0 | EO[2 * sO + 1],
            fO = 1 & WO;
          if (sO < eO - 1 && WO >> 1 === EO[2 * sO + 3] >> 1 && (fO = 2, sO += 1), WO < 0) {
            for (var NO = -(WO >> 1) - 1, lO = 0; lO < YO; ++lO) {
              if (void 0 !== (dO = DO(gO[lO], NO))) return dO
            }
            if (0 !== fO)
              for (lO = 0; lO < yO; ++lO) {
                if (void 0 !== (dO = DO(kO[lO], NO))) return dO
              }
            if (1 !== fO)
              for (lO = 0; lO < iO; ++lO) {
                var dO;
                if (void 0 !== (dO = DO(QO[lO], NO))) return dO
              }
            0 === fO ? xO(kO, aO, yO++, NO) : 1 === fO ? xO(QO, LO, iO++, NO) : 2 === fO && xO(gO, zO, YO++, NO)
          } else {
            NO = (WO >> 1) - 1;
            0 === fO ? PO(kO, aO, yO--, NO) : 1 === fO ? PO(QO, LO, iO--, NO) : 2 === fO && PO(gO, zO, YO--, NO)
          }
        }
      },
      scanBipartite: function(OO, DO, MO, TO, SO, uO, QO, LO, gO, zO, XO, pO) {
        var wO = 0,
          CO = 2 * OO,
          ZO = DO,
          KO = DO + OO,
          UO = 1,
          sO = 1;
        TO ? sO = IO : UO = IO;
        for (var AO = SO; AO < uO; ++AO) {
          var RO = AO + UO,
            jO = CO * AO;
          EO[wO++] = QO[jO + ZO], EO[wO++] = -RO, EO[wO++] = QO[jO + KO], EO[wO++] = RO
        }
        for (AO = gO; AO < zO; ++AO) {
          RO = AO + sO;
          var eO = CO * AO;
          EO[wO++] = XO[eO + ZO], EO[wO++] = -RO
        }
        var yO = wO >>> 1;
        HO(EO, yO);
        var iO = 0;
        for (AO = 0; AO < yO; ++AO) {
          var YO = 0 | EO[2 * AO + 1];
          if (YO < 0) {
            var WO = !1;
            if ((RO = -YO) >= IO ? (WO = !TO, RO -= IO) : (WO = !!TO, RO -= 1), WO) xO(kO, aO, iO++, RO);
            else {
              var fO = pO[RO],
                NO = CO * RO,
                lO = XO[NO + DO + 1],
                dO = XO[NO + DO + 1 + OO];
              OO: for (var qO = 0; qO < iO; ++qO) {
                var hO = kO[qO],
                  rO = CO * hO;
                if (!(dO < QO[rO + DO + 1] || QO[rO + DO + 1 + OO] < lO)) {
                  for (var cO = DO + 2; cO < OO; ++cO)
                    if (XO[NO + cO + OO] < QO[rO + cO] || QO[rO + cO + OO] < XO[NO + cO]) continue OO;
                  var JO, BO = LO[hO];
                  if (void 0 !== (JO = TO ? MO(fO, BO) : MO(BO, fO))) return JO
                }
              }
            }
          } else PO(kO, aO, iO--, YO - UO)
        }
      },
      scanComplete: function(OO, DO, MO, TO, SO, uO, aO, QO, LO, gO, zO) {
        for (var PO = 0, xO = 2 * OO, XO = DO, pO = DO + OO, wO = TO; wO < SO; ++wO) {
          var CO = wO + IO,
            ZO = xO * wO;
          EO[PO++] = uO[ZO + XO], EO[PO++] = -CO, EO[PO++] = uO[ZO + pO], EO[PO++] = CO
        }
        for (wO = QO; wO < LO; ++wO) {
          CO = wO + 1;
          var KO = xO * wO;
          EO[PO++] = gO[KO + XO], EO[PO++] = -CO
        }
        var UO = PO >>> 1;
        HO(EO, UO);
        var sO = 0;
        for (wO = 0; wO < UO; ++wO) {
          var AO = 0 | EO[2 * wO + 1];
          if (AO < 0) {
            if ((CO = -AO) >= IO) kO[sO++] = CO - IO;
            else {
              var RO = zO[CO -= 1],
                jO = xO * CO,
                eO = gO[jO + DO + 1],
                yO = gO[jO + DO + 1 + OO];
              OO: for (var iO = 0; iO < sO; ++iO) {
                var YO = kO[iO],
                  WO = aO[YO];
                if (WO === RO) break;
                var fO = xO * YO;
                if (!(yO < uO[fO + DO + 1] || uO[fO + DO + 1 + OO] < eO)) {
                  for (var NO = DO + 2; NO < OO; ++NO)
                    if (gO[jO + NO + OO] < uO[fO + NO] || uO[fO + NO + OO] < gO[jO + NO]) continue OO;
                  var lO = MO(WO, RO);
                  if (void 0 !== lO) return lO
                }
              }
            }
          } else {
            for (CO = AO - IO, iO = sO - 1; iO >= 0; --iO)
              if (kO[iO] === CO) {
                for (NO = iO + 1; NO < sO; ++NO) kO[NO - 1] = kO[NO];
                break
              }-- sO
          }
        }
      }
    };
    var TO = MO(45479),
      SO = MO(45481),
      HO = MO(45511),
      IO = 1 << 28,
      uO = 1024,
      kO = TO.mallocInt32(uO),
      aO = TO.mallocInt32(uO),
      QO = TO.mallocInt32(uO),
      LO = TO.mallocInt32(uO),
      gO = TO.mallocInt32(uO),
      zO = TO.mallocInt32(uO),
      EO = TO.mallocDouble(8192);

    function PO(OO, DO, MO, TO) {
      var SO = DO[TO],
        HO = OO[MO - 1];
      OO[SO] = HO, DO[HO] = SO
    }

    function xO(OO, DO, MO, TO) {
      OO[MO] = TO, DO[TO] = MO
    }
  },
  45490: OO => {
    function DO(OO, MO, TO) {
      var SO = 0 | OO[TO];
      if (SO <= 0) return [];
      var HO, IO = new Array(SO);
      if (TO === OO.length - 1)
        for (HO = 0; HO < SO; ++HO) IO[HO] = MO;
      else
        for (HO = 0; HO < SO; ++HO) IO[HO] = DO(OO, MO, TO + 1);
      return IO
    }
    OO.exports = function(OO, MO) {
      switch ("undefined" === typeof MO && (MO = 0), typeof OO) {
        case "number":
          if (OO > 0) return function(OO, DO) {
            var MO, TO;
            for (MO = new Array(OO), TO = 0; TO < OO; ++TO) MO[TO] = DO;
            return MO
          }(0 | OO, MO);
          break;
        case "object":
          if ("number" === typeof OO.length) return DO(OO, MO, 0)
      }
      return []
    }
  },
  45443: (OO, DO, MO) => {
    OO.exports = function() {
      var OO = this;
      this.components = {}, this.comps = this.components;
      var DO = this.components,
        MO = 1,
        SO = {},
        HO = [],
        IO = [],
        uO = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function kO(OO, MO) {
        var TO = DO[MO],
          HO = SO[MO],
          IO = HO.hash[OO];
        IO && (HO.remove(OO), TO.pY && (TO.multi ? (IO.forEach((DO => {
          DO && TO.pY(OO, DO)
        })), IO.length = 0) : TO.pY(OO, IO)), uO.removals.push(HO), aO())
      }

      function aO() {
        uO.timeout || (uO.timeout = !0, setTimeout(QO, 1))
      }

      function QO() {
        uO.timeout = !1, LO()
      }

      function LO() {
        uO.multiComps.length && function(OO) {
          for (var DO = 0; DO < OO.length; DO++) {
            var {
              entID: MO,
              data: TO
            } = OO[DO], SO = TO.hash[MO];
            if (SO) {
              for (var HO = 0; HO < SO.length; HO++) SO[HO] || (SO.splice(HO, 1), HO--);
              0 === SO.length && (TO.remove(MO), uO.removals.push(TO))
            }
          }
          OO.length = 0
        }(uO.multiComps), uO.removals.length && function(OO) {
          for (var DO = 0; DO < OO.length; DO++) {
            OO[DO].flush()
          }
          OO.length = 0
        }(uO.removals)
      }
      this.HSO = SO, this._systems = HO, this._renderSystems = IO, this.kSO = function(DO) {
        var TO = MO++;
        return Array.isArray(DO) && DO.forEach((DO => OO.rG(TO, DO))), TO
      }, this.deleteEntity = function(DO) {
        return Object.keys(SO).forEach((OO => {
          SO[OO].hash[DO] && kO(DO, OO)
        })), OO
      }, this.uSO = function(OO) {
        if (!OO) throw new Error("Missing component definition");
        var MO = OO.name;
        if (!MO) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof MO) throw new Error("Component name must be a string.");
        if ("" === MO) throw new Error("Component name must be a non-empty string.");
        if (SO[MO]) throw new Error(`Component ${MO} already exists.`);
        var uO = {};
        return uO.name = MO, uO.multi = !!OO.multi, uO.order = isNaN(OO.order) ? 99 : OO.order, uO.stateConstructor = OO.stateConstructor || null, uO.state = OO.state || {}, uO.GK = OO.GK || null, uO.pY = OO.pY || null, uO.system = OO.system || null, uO.KU = OO.KU || null, DO[MO] = uO, SO[MO] = new TO, SO[MO]._pendingMultiCleanup = !1, SO[MO]._multiCleanupIDs = uO.multi ? [] : null, uO.system && (HO.push(MO), HO.sort(((OO, MO) => DO[OO].order - DO[MO].order))), uO.KU && (IO.push(MO), IO.sort(((OO, MO) => DO[OO].order - DO[MO].order))), MO
      }, this.overwriteComponent = function(OO, MO) {
        var TO = DO[OO];
        if (!TO) throw new Error(`Unknown component: ${OO}`);
        if (!MO) throw new Error("Missing component definition");
        if (TO.name !== MO.name) throw new Error("Overwriting component must use the same name property.");
        var uO = {};
        uO.name = OO, uO.multi = !!MO.multi, uO.order = isNaN(MO.order) ? 99 : MO.order, uO.state = MO.state || {}, uO.GK = MO.GK || null, uO.pY = MO.pY || null, uO.system = MO.system || null, uO.KU = MO.KU || null, DO[OO] = uO, SO[OO]._pendingMultiCleanup = !1, SO[OO]._multiCleanupIDs = uO.multi ? [] : null;
        var kO = HO.indexOf(OO);
        uO.system && kO < 0 && HO.push(OO), !uO.system && kO >= 0 && HO.splice(kO, 1), HO.sort(((OO, MO) => DO[OO].order - DO[MO].order));
        var aO = IO.indexOf(OO);
        uO.KU && aO < 0 && IO.push(OO), !uO.KU && aO >= 0 && IO.splice(aO, 1), IO.sort(((OO, MO) => DO[OO].order - DO[MO].order));
        var QO = uO.state;
        return this.QSO(OO).forEach((OO => {
          for (var DO in QO) DO in OO || (OO[DO] = QO[DO]);
          uO.GK && uO.GK(OO.gSO, OO)
        })), OO
      }, this.deleteComponent = function(MO) {
        var TO = SO[MO];
        if (!TO) throw new Error(`Unknown component: ${MO}`);
        TO.flush(), TO.list.forEach((OO => {
          OO && kO(OO.gSO || OO[0].gSO, MO)
        }));
        var uO = HO.indexOf(MO),
          aO = IO.indexOf(MO);
        return uO > -1 && HO.splice(uO, 1), aO > -1 && IO.splice(aO, 1), SO[MO].dispose(), delete SO[MO], delete DO[MO], OO
      }, this.rG = function(OO, MO, TO) {
        var HO, IO = DO[MO],
          uO = SO[MO];
        if (!uO) throw new Error(`Unknown component: ${MO}.`);
        if (uO.hash[OO] && !IO.multi) throw new Error(`Entity ${OO} already has component: ${MO}.`);
        if (IO.stateConstructor) {
          if (!(HO = new IO.stateConstructor).hasOwnProperty("gSO")) throw new Error(`Component ${IO.name} stateConstructor type does not have property __id`);
          Object.assign(HO, IO.state, TO)
        } else HO = {
          gSO: OO,
          ...IO.state,
          ...TO
        };
        if (HO.gSO = OO, IO.multi) {
          var kO = uO.hash[OO];
          kO || (kO = [], uO.add(OO, kO)), kO.push(HO)
        } else uO.add(OO, HO);
        return IO.GK && IO.GK(OO, HO), this
      }, this.zSO = function(OO, DO) {
        var MO = SO[DO];
        if (!MO) throw new Error(`Unknown component: ${DO}.`);
        return !!MO.hash[OO]
      }, this.aSO = function(DO, MO) {
        if (!SO[MO]) throw new Error(`Unknown component: ${MO}.`);
        return kO(DO, MO), OO
      }, this.getState = function(OO, DO) {
        var MO = SO[DO];
        if (!MO) throw new Error(`Unknown component: ${DO}.`);
        return MO.hash[OO]
      }, this.QSO = function(OO) {
        var DO = SO[OO];
        if (!DO) throw new Error(`Unknown component: ${OO}.`);
        return LO(), DO.list
      }, this.PSO = function(OO) {
        if (!SO[OO]) throw new Error(`Unknown component: ${OO}.`);
        var DO = SO[OO].hash;
        return OO => DO[OO]
      }, this.xSO = function(OO) {
        if (!SO[OO]) throw new Error(`Unknown component: ${OO}.`);
        var DO = SO[OO].hash;
        return OO => !!DO[OO]
      }, this.fL = function(MO) {
        LO();
        for (var TO = 0; TO < HO.length; TO++) {
          var IO = HO[TO],
            uO = DO[IO],
            kO = SO[IO];
          uO.system(MO, kO.list), LO()
        }
        return OO
      }, this.render = function(MO) {
        LO();
        for (var TO = 0; TO < IO.length; TO++) {
          var HO = IO[TO],
            uO = DO[HO],
            kO = SO[HO];
          uO.KU(MO, kO.list), LO()
        }
        return OO
      }, this.removeMultiComponent = function(MO, TO, HO) {
        var IO = DO[TO],
          kO = SO[TO];
        if (!kO) throw new Error(`Unknown component: ${TO}.`);
        if (!IO.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(OO, DO, MO, TO) {
          var SO = MO.hash[OO];
          if (SO) {
            var HO = SO[TO];
            HO && (SO[TO] = null, DO.pY && DO.pY(OO, HO), uO.multiComps.push({
              entID: OO,
              data: MO
            }), aO())
          }
        }(MO, IO, kO, HO), OO
      }
    };
    var TO = MO(45447)
  },
  45447: OO => {
    function DO(OO, DO) {
      var MO = OO._map[DO];
      if (delete OO.hash[DO], delete OO._map[DO], MO === OO.list.length - 1) OO.list.pop(), OO._idList.pop();
      else {
        var TO = OO.list.pop();
        OO.list[MO] = TO;
        var SO = OO._idList.pop();
        OO._idList[MO] = SO, OO._map[SO] = MO
      }
    }
    OO.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(OO, DO) {
        if ("number" === typeof this._map[OO]) {
          var MO = this._map[OO];
          this.hash[OO] = DO, this.list[MO] = DO, this._idList[MO] = OO
        } else this._map[OO] = this.list.length, this.hash[OO] = DO, this.list.push(DO), this._idList.push(OO)
      }
      remove(OO) {
        var DO = this._map[OO];
        this.hash[OO] = null, this.list[DO] = null, this._pendingRemovals.push(OO)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var OO = 0; OO < this._pendingRemovals.length; OO++) {
          var MO = this._pendingRemovals[OO];
          null === this.hash[MO] && DO(this, MO)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  45389: OO => {
    OO.exports = function(OO) {
      for (var DO = new Array(OO), MO = 0; MO < OO; ++MO) DO[MO] = MO;
      return DO
    }
  },
  45397: OO => {
    function DO(OO) {
      return !!OO.constructor && "function" === typeof OO.constructor.isBuffer && OO.constructor.isBuffer(OO)
    }
    OO.exports = function(OO) {
      return null != OO && (DO(OO) || function(OO) {
        return "function" === typeof OO.readFloatLE && "function" === typeof OO.slice && DO(OO.slice(0, 0))
      }(OO) || !!OO._isBuffer)
    }
  },
  45581: (OO, DO, MO) => {
    OO = MO.nmd(OO);
    var TO = "__lodash_hash_undefined__",
      SO = 9007199254740991,
      HO = "[object Arguments]",
      IO = "[object Boolean]",
      uO = "[object Date]",
      kO = "[object Function]",
      aO = "[object GeneratorFunction]",
      QO = "[object Map]",
      LO = "[object Number]",
      gO = "[object Object]",
      zO = "[object Promise]",
      EO = "[object RegExp]",
      PO = "[object Set]",
      xO = "[object String]",
      XO = "[object Symbol]",
      pO = "[object WeakMap]",
      wO = "[object ArrayBuffer]",
      CO = "[object DataView]",
      ZO = "[object Float32Array]",
      KO = "[object Float64Array]",
      UO = "[object Int8Array]",
      sO = "[object Int16Array]",
      AO = "[object Int32Array]",
      RO = "[object Uint8Array]",
      jO = "[object Uint8ClampedArray]",
      eO = "[object Uint16Array]",
      yO = "[object Uint32Array]",
      iO = /\w*$/,
      YO = /^\[object .+?Constructor\]$/,
      WO = /^(?:0|[1-9]\d*)$/,
      fO = {};
    fO[HO] = fO["[object Array]"] = fO[wO] = fO[CO] = fO[IO] = fO[uO] = fO[ZO] = fO[KO] = fO[UO] = fO[sO] = fO[AO] = fO[QO] = fO[LO] = fO[gO] = fO[EO] = fO[PO] = fO[xO] = fO[XO] = fO[RO] = fO[jO] = fO[eO] = fO[yO] = !0, fO["[object Error]"] = fO[kO] = fO[pO] = !1;
    var NO = "object" == typeof MO.g && MO.g && MO.g.Object === Object && MO.g,
      lO = "object" == typeof self && self && self.Object === Object && self,
      dO = NO || lO || Function("return this")(),
      qO = DO && !DO.nodeType && DO,
      hO = qO && OO && !OO.nodeType && OO,
      rO = hO && hO.exports === qO;

    function cO(OO, DO) {
      return OO.set(DO[0], DO[1]), OO
    }

    function JO(OO, DO) {
      return OO.add(DO), OO
    }

    function BO(OO, DO, MO, TO) {
      var SO = -1,
        HO = OO ? OO.length : 0;
      for (TO && HO && (MO = OO[++SO]); ++SO < HO;) MO = DO(MO, OO[SO], SO, OO);
      return MO
    }

    function mO(OO) {
      var DO = !1;
      if (null != OO && "function" != typeof OO.toString) try {
        DO = !!(OO + "")
      } catch (MO) {}
      return DO
    }

    function FO(OO) {
      var DO = -1,
        MO = Array(OO.size);
      return OO.forEach((function(OO, TO) {
        MO[++DO] = [TO, OO]
      })), MO
    }

    function tO(OO, DO) {
      return function(MO) {
        return OO(DO(MO))
      }
    }

    function oO(OO) {
      var DO = -1,
        MO = Array(OO.size);
      return OO.forEach((function(OO) {
        MO[++DO] = OO
      })), MO
    }
    var vO = Array.prototype,
      VO = Function.prototype,
      bO = Object.prototype,
      GO = dO["__core-js_shared__"],
      nO = function() {
        var OO = /[^.]+$/.exec(GO && GO.keys && GO.keys.IE_PROTO || "");
        return OO ? "Symbol(src)_1." + OO : ""
      }(),
      OD = VO.toString,
      DD = bO.hasOwnProperty,
      MD = bO.toString,
      TD = RegExp("^" + OD.call(DD).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      SD = rO ? dO.aL : void 0,
      HD = dO.Symbol,
      ID = dO.Uint8Array,
      uD = tO(Object.getPrototypeOf, Object),
      kD = Object.create,
      aD = bO.propertyIsEnumerable,
      QD = vO.splice,
      LD = Object.getOwnPropertySymbols,
      gD = SD ? SD.isBuffer : void 0,
      zD = tO(Object.keys, Object),
      ED = rD(dO, "DataView"),
      PD = rD(dO, "Map"),
      xD = rD(dO, "Promise"),
      XD = rD(dO, "Set"),
      pD = rD(dO, "WeakMap"),
      wD = rD(Object, "create"),
      CD = FD(ED),
      ZD = FD(PD),
      KD = FD(xD),
      UD = FD(XD),
      sD = FD(pD),
      AD = HD ? HD.prototype : void 0,
      RD = AD ? AD.valueOf : void 0;

    function jD(OO) {
      var DO = -1,
        MO = OO ? OO.length : 0;
      for (this.clear(); ++DO < MO;) {
        var TO = OO[DO];
        this.set(TO[0], TO[1])
      }
    }

    function eD(OO) {
      var DO = -1,
        MO = OO ? OO.length : 0;
      for (this.clear(); ++DO < MO;) {
        var TO = OO[DO];
        this.set(TO[0], TO[1])
      }
    }

    function yD(OO) {
      var DO = -1,
        MO = OO ? OO.length : 0;
      for (this.clear(); ++DO < MO;) {
        var TO = OO[DO];
        this.set(TO[0], TO[1])
      }
    }

    function iD(OO) {
      this.__data__ = new eD(OO)
    }

    function YD(OO, DO) {
      var MO = oD(OO) || function(OO) {
          return function(OO) {
            return function(OO) {
              return !!OO && "object" == typeof OO
            }(OO) && vD(OO)
          }(OO) && DD.call(OO, "callee") && (!aD.call(OO, "callee") || MD.call(OO) == HO)
        }(OO) ? function(OO, DO) {
          for (var MO = -1, TO = Array(OO); ++MO < OO;) TO[MO] = DO(MO);
          return TO
        }(OO.length, String) : [],
        TO = MO.length,
        SO = !!TO;
      for (var IO in OO) !DO && !DD.call(OO, IO) || SO && ("length" == IO || BD(IO, TO)) || MO.push(IO);
      return MO
    }

    function WD(OO, DO, MO) {
      var TO = OO[DO];
      DD.call(OO, DO) && tD(TO, MO) && (void 0 !== MO || DO in OO) || (OO[DO] = MO)
    }

    function fD(OO, DO) {
      for (var MO = OO.length; MO--;)
        if (tD(OO[MO][0], DO)) return MO;
      return -1
    }

    function ND(OO, DO, MO, TO, SO, zO, pO) {
      var YO;
      if (TO && (YO = zO ? TO(OO, SO, zO, pO) : TO(OO)), void 0 !== YO) return YO;
      if (!GD(OO)) return OO;
      var WO = oD(OO);
      if (WO) {
        if (YO = function(OO) {
            var DO = OO.length,
              MO = OO.constructor(DO);
            DO && "string" == typeof OO[0] && DD.call(OO, "index") && (MO.index = OO.index, MO.input = OO.input);
            return MO
          }(OO), !DO) return function(OO, DO) {
          var MO = -1,
            TO = OO.length;
          DO || (DO = Array(TO));
          for (; ++MO < TO;) DO[MO] = OO[MO];
          return DO
        }(OO, YO)
      } else {
        var NO = JD(OO),
          lO = NO == kO || NO == aO;
        if (VD(OO)) return function(OO, DO) {
          if (DO) return OO.slice();
          var MO = new OO.constructor(OO.length);
          return OO.copy(MO), MO
        }(OO, DO);
        if (NO == gO || NO == HO || lO && !zO) {
          if (mO(OO)) return zO ? OO : {};
          if (YO = function(OO) {
              return "function" != typeof OO.constructor || mD(OO) ? {} : (DO = uD(OO), GD(DO) ? kD(DO) : {});
              var DO
            }(lO ? {} : OO), !DO) return function(OO, DO) {
            return qD(OO, cD(OO), DO)
          }(OO, function(OO, DO) {
            return OO && qD(DO, nD(DO), OO)
          }(YO, OO))
        } else {
          if (!fO[NO]) return zO ? OO : {};
          YO = function(OO, DO, MO, TO) {
            var SO = OO.constructor;
            switch (DO) {
              case wO:
                return dD(OO);
              case IO:
              case uO:
                return new SO(+OO);
              case CO:
                return function(OO, DO) {
                  var MO = DO ? dD(OO.buffer) : OO.buffer;
                  return new OO.constructor(MO, OO.byteOffset, OO.byteLength)
                }(OO, TO);
              case ZO:
              case KO:
              case UO:
              case sO:
              case AO:
              case RO:
              case jO:
              case eO:
              case yO:
                return function(OO, DO) {
                  var MO = DO ? dD(OO.buffer) : OO.buffer;
                  return new OO.constructor(MO, OO.byteOffset, OO.length)
                }(OO, TO);
              case QO:
                return function(OO, DO, MO) {
                  var TO = DO ? MO(FO(OO), !0) : FO(OO);
                  return BO(TO, cO, new OO.constructor)
                }(OO, TO, MO);
              case LO:
              case xO:
                return new SO(OO);
              case EO:
                return function(OO) {
                  var DO = new OO.constructor(OO.source, iO.exec(OO));
                  return DO.lastIndex = OO.lastIndex, DO
                }(OO);
              case PO:
                return function(OO, DO, MO) {
                  var TO = DO ? MO(oO(OO), !0) : oO(OO);
                  return BO(TO, JO, new OO.constructor)
                }(OO, TO, MO);
              case XO:
                return HO = OO, RD ? Object(RD.call(HO)) : {}
            }
            var HO
          }(OO, NO, ND, DO)
        }
      }
      pO || (pO = new iD);
      var dO = pO.get(OO);
      if (dO) return dO;
      if (pO.set(OO, YO), !WO) var qO = MO ? function(OO) {
        return function(OO, DO, MO) {
          var TO = DO(OO);
          return oD(OO) ? TO : function(OO, DO) {
            for (var MO = -1, TO = DO.length, SO = OO.length; ++MO < TO;) OO[SO + MO] = DO[MO];
            return OO
          }(TO, MO(OO))
        }(OO, nD, cD)
      }(OO) : nD(OO);
      return function(OO, DO) {
        for (var MO = -1, TO = OO ? OO.length : 0; ++MO < TO && !1 !== DO(OO[MO], MO, OO););
      }(qO || OO, (function(SO, HO) {
        qO && (SO = OO[HO = SO]), WD(YO, HO, ND(SO, DO, MO, TO, HO, OO, pO))
      })), YO
    }

    function lD(OO) {
      return !(!GD(OO) || (DO = OO, nO && nO in DO)) && (bD(OO) || mO(OO) ? TD : YO).test(FD(OO));
      var DO
    }

    function dD(OO) {
      var DO = new OO.constructor(OO.byteLength);
      return new ID(DO).set(new ID(OO)), DO
    }

    function qD(OO, DO, MO, TO) {
      MO || (MO = {});
      for (var SO = -1, HO = DO.length; ++SO < HO;) {
        var IO = DO[SO],
          uO = TO ? TO(MO[IO], OO[IO], IO, MO, OO) : void 0;
        WD(MO, IO, void 0 === uO ? OO[IO] : uO)
      }
      return MO
    }

    function hD(OO, DO) {
      var MO = OO.__data__;
      return function(OO) {
        var DO = typeof OO;
        return "string" == DO || "number" == DO || "symbol" == DO || "boolean" == DO ? "__proto__" !== OO : null === OO
      }(DO) ? MO["string" == typeof DO ? "string" : "hash"] : MO.map
    }

    function rD(OO, DO) {
      var MO = function(OO, DO) {
        return null == OO ? void 0 : OO[DO]
      }(OO, DO);
      return lD(MO) ? MO : void 0
    }
    jD.prototype.clear = function() {
      this.__data__ = wD ? wD(null) : {}
    }, jD.prototype.delete = function(OO) {
      return this.has(OO) && delete this.__data__[OO]
    }, jD.prototype.get = function(OO) {
      var DO = this.__data__;
      if (wD) {
        var MO = DO[OO];
        return MO === TO ? void 0 : MO
      }
      return DD.call(DO, OO) ? DO[OO] : void 0
    }, jD.prototype.has = function(OO) {
      var DO = this.__data__;
      return wD ? void 0 !== DO[OO] : DD.call(DO, OO)
    }, jD.prototype.set = function(OO, DO) {
      return this.__data__[OO] = wD && void 0 === DO ? TO : DO, this
    }, eD.prototype.clear = function() {
      this.__data__ = []
    }, eD.prototype.delete = function(OO) {
      var DO = this.__data__,
        MO = fD(DO, OO);
      return !(MO < 0) && (MO == DO.length - 1 ? DO.pop() : QD.call(DO, MO, 1), !0)
    }, eD.prototype.get = function(OO) {
      var DO = this.__data__,
        MO = fD(DO, OO);
      return MO < 0 ? void 0 : DO[MO][1]
    }, eD.prototype.has = function(OO) {
      return fD(this.__data__, OO) > -1
    }, eD.prototype.set = function(OO, DO) {
      var MO = this.__data__,
        TO = fD(MO, OO);
      return TO < 0 ? MO.push([OO, DO]) : MO[TO][1] = DO, this
    }, yD.prototype.clear = function() {
      this.__data__ = {
        hash: new jD,
        map: new(PD || eD),
        string: new jD
      }
    }, yD.prototype.delete = function(OO) {
      return hD(this, OO).delete(OO)
    }, yD.prototype.get = function(OO) {
      return hD(this, OO).get(OO)
    }, yD.prototype.has = function(OO) {
      return hD(this, OO).has(OO)
    }, yD.prototype.set = function(OO, DO) {
      return hD(this, OO).set(OO, DO), this
    }, iD.prototype.clear = function() {
      this.__data__ = new eD
    }, iD.prototype.delete = function(OO) {
      return this.__data__.delete(OO)
    }, iD.prototype.get = function(OO) {
      return this.__data__.get(OO)
    }, iD.prototype.has = function(OO) {
      return this.__data__.has(OO)
    }, iD.prototype.set = function(OO, DO) {
      var MO = this.__data__;
      if (MO instanceof eD) {
        var TO = MO.__data__;
        if (!PD || TO.length < 199) return TO.push([OO, DO]), this;
        MO = this.__data__ = new yD(TO)
      }
      return MO.set(OO, DO), this
    };
    var cD = LD ? tO(LD, Object) : function() {
        return []
      },
      JD = function(OO) {
        return MD.call(OO)
      };

    function BD(OO, DO) {
      return !!(DO = null == DO ? SO : DO) && ("number" == typeof OO || WO.test(OO)) && OO > -1 && OO % 1 == 0 && OO < DO
    }

    function mD(OO) {
      var DO = OO && OO.constructor;
      return OO === ("function" == typeof DO && DO.prototype || bO)
    }

    function FD(OO) {
      if (null != OO) {
        try {
          return OD.call(OO)
        } catch (DO) {}
        try {
          return OO + ""
        } catch (DO) {}
      }
      return ""
    }

    function tD(OO, DO) {
      return OO === DO || OO !== OO && DO !== DO
    }(ED && JD(new ED(new ArrayBuffer(1))) != CO || PD && JD(new PD) != QO || xD && JD(xD.resolve()) != zO || XD && JD(new XD) != PO || pD && JD(new pD) != pO) && (JD = function(OO) {
      var DO = MD.call(OO),
        MO = DO == gO ? OO.constructor : void 0,
        TO = MO ? FD(MO) : void 0;
      if (TO) switch (TO) {
        case CD:
          return CO;
        case ZD:
          return QO;
        case KD:
          return zO;
        case UD:
          return PO;
        case sD:
          return pO
      }
      return DO
    });
    var oD = Array.isArray;

    function vD(OO) {
      return null != OO && function(OO) {
        return "number" == typeof OO && OO > -1 && OO % 1 == 0 && OO <= SO
      }(OO.length) && !bD(OO)
    }
    var VD = gD || function() {
      return !1
    };

    function bD(OO) {
      var DO = GD(OO) ? MD.call(OO) : "";
      return DO == kO || DO == aO
    }

    function GD(OO) {
      var DO = typeof OO;
      return !!OO && ("object" == DO || "function" == DO)
    }

    function nD(OO) {
      return vD(OO) ? YD(OO) : function(OO) {
        if (!mD(OO)) return zD(OO);
        var DO = [];
        for (var MO in Object(OO)) DD.call(OO, MO) && "constructor" != MO && DO.push(MO);
        return DO
      }(OO)
    }
    OO.exports = function(OO) {
      return ND(OO, !0, !0)
    }
  },
  45382: (OO, DO, MO) => {
    var TO = MO(45389),
      SO = MO(45397),
      HO = "undefined" !== typeof Float64Array;

    function IO(OO, DO) {
      return OO[0] - DO[0]
    }

    function uO() {
      var OO, DO = this.stride,
        MO = new Array(DO.length);
      for (OO = 0; OO < MO.length; ++OO) MO[OO] = [Math.abs(DO[OO]), OO];
      MO.sort(IO);
      var TO = new Array(MO.length);
      for (OO = 0; OO < TO.length; ++OO) TO[OO] = MO[OO][1];
      return TO
    }

    function kO(OO, DO) {
      var MO = ["View", DO, "d", OO].join("");
      DO < 0 && (MO = "View_Nil" + OO);
      var SO = "generic" === OO;
      if (-1 === DO) {
        var HO = "function " + MO + "(a){this.data=a;};var proto=" + MO + ".prototype;proto.dtype='" + OO + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + MO + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + MO + "(a){return new " + MO + "(a);}";
        return new Function(HO)()
      }
      if (0 === DO) {
        HO = "function " + MO + "(a,d) {this.data = a;this.offset = d};var proto=" + MO + ".prototype;proto.dtype='" + OO + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + MO + "_copy() {return new " + MO + "(this.data,this.offset)};proto.pick=function " + MO + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + MO + "_get(){return " + (SO ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + MO + "_set(v){return " + (SO ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + MO + "(a,b,c,d){return new " + MO + "(a,d)}";
        return new Function("TrivialArray", HO)(aO[OO][0])
      }
      HO = ["'use strict'"];
      var IO = TO(DO),
        kO = IO.map((function(OO) {
          return "i" + OO
        })),
        QO = "this.offset+" + IO.map((function(OO) {
          return "this.stride[" + OO + "]*i" + OO
        })).join("+"),
        LO = IO.map((function(OO) {
          return "b" + OO
        })).join(","),
        gO = IO.map((function(OO) {
          return "c" + OO
        })).join(",");
      HO.push("function " + MO + "(a," + LO + "," + gO + ",d){this.data=a", "this.shape=[" + LO + "]", "this.stride=[" + gO + "]", "this.offset=d|0}", "var proto=" + MO + ".prototype", "proto.dtype='" + OO + "'", "proto.dimension=" + DO), HO.push("Object.defineProperty(proto,'size',{get:function " + MO + "_size(){return " + IO.map((function(OO) {
        return "this.shape[" + OO + "]"
      })).join("*"), "}})"), 1 === DO ? HO.push("proto.order=[0]") : (HO.push("Object.defineProperty(proto,'order',{get:"), DO < 4 ? (HO.push("function " + MO + "_order(){"), 2 === DO ? HO.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === DO && HO.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : HO.push("ORDER})")), HO.push("proto.set=function " + MO + "_set(" + kO.join(",") + ",v){"), SO ? HO.push("return this.data.set(" + QO + ",v)}") : HO.push("return this.data[" + QO + "]=v}"), HO.push("proto.get=function " + MO + "_get(" + kO.join(",") + "){"), SO ? HO.push("return this.data.get(" + QO + ")}") : HO.push("return this.data[" + QO + "]}"), HO.push("proto.index=function " + MO + "_index(", kO.join(), "){return " + QO + "}"), HO.push("proto.hi=function " + MO + "_hi(" + kO.join(",") + "){return new " + MO + "(this.data," + IO.map((function(OO) {
        return ["(typeof i", OO, "!=='number'||i", OO, "<0)?this.shape[", OO, "]:i", OO, "|0"].join("")
      })).join(",") + "," + IO.map((function(OO) {
        return "this.stride[" + OO + "]"
      })).join(",") + ",this.offset)}");
      var zO = IO.map((function(OO) {
          return "a" + OO + "=this.shape[" + OO + "]"
        })),
        EO = IO.map((function(OO) {
          return "c" + OO + "=this.stride[" + OO + "]"
        }));
      HO.push("proto.lo=function " + MO + "_lo(" + kO.join(",") + "){var b=this.offset,d=0," + zO.join(",") + "," + EO.join(","));
      for (var PO = 0; PO < DO; ++PO) HO.push("if(typeof i" + PO + "==='number'&&i" + PO + ">=0){d=i" + PO + "|0;b+=c" + PO + "*d;a" + PO + "-=d}");
      HO.push("return new " + MO + "(this.data," + IO.map((function(OO) {
        return "a" + OO
      })).join(",") + "," + IO.map((function(OO) {
        return "c" + OO
      })).join(",") + ",b)}"), HO.push("proto.step=function " + MO + "_step(" + kO.join(",") + "){var " + IO.map((function(OO) {
        return "a" + OO + "=this.shape[" + OO + "]"
      })).join(",") + "," + IO.map((function(OO) {
        return "b" + OO + "=this.stride[" + OO + "]"
      })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
      for (PO = 0; PO < DO; ++PO) HO.push("if(typeof i" + PO + "==='number'){d=i" + PO + "|0;if(d<0){c+=b" + PO + "*(a" + PO + "-1);a" + PO + "=ceil(-a" + PO + "/d)}else{a" + PO + "=ceil(a" + PO + "/d)}b" + PO + "*=d}");
      HO.push("return new " + MO + "(this.data," + IO.map((function(OO) {
        return "a" + OO
      })).join(",") + "," + IO.map((function(OO) {
        return "b" + OO
      })).join(",") + ",c)}");
      var xO = new Array(DO),
        XO = new Array(DO);
      for (PO = 0; PO < DO; ++PO) xO[PO] = "a[i" + PO + "]", XO[PO] = "b[i" + PO + "]";
      HO.push("proto.transpose=function " + MO + "_transpose(" + kO + "){" + kO.map((function(OO, DO) {
        return OO + "=(" + OO + "===undefined?" + DO + ":" + OO + "|0)"
      })).join(";"), "var a=this.shape,b=this.stride;return new " + MO + "(this.data," + xO.join(",") + "," + XO.join(",") + ",this.offset)}"), HO.push("proto.pick=function " + MO + "_pick(" + kO + "){var a=[],b=[],c=this.offset");
      for (PO = 0; PO < DO; ++PO) HO.push("if(typeof i" + PO + "==='number'&&i" + PO + ">=0){c=(c+this.stride[" + PO + "]*i" + PO + ")|0}else{a.push(this.shape[" + PO + "]);b.push(this.stride[" + PO + "])}");
      return HO.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), HO.push("return function construct_" + MO + "(data,shape,stride,offset){return new " + MO + "(data," + IO.map((function(OO) {
        return "shape[" + OO + "]"
      })).join(",") + "," + IO.map((function(OO) {
        return "stride[" + OO + "]"
      })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", HO.join("\n"))(aO[OO], uO)
    }
    var aO = {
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
    OO.exports = function(OO, DO, MO, TO) {
      if (void 0 === OO) return (0, aO.array[0])([]);
      "number" === typeof OO && (OO = [OO]), void 0 === DO && (DO = [OO.length]);
      var IO = DO.length;
      if (void 0 === MO) {
        MO = new Array(IO);
        for (var uO = IO - 1, QO = 1; uO >= 0; --uO) MO[uO] = QO, QO *= DO[uO]
      }
      if (void 0 === TO) {
        TO = 0;
        for (uO = 0; uO < IO; ++uO) MO[uO] < 0 && (TO -= (DO[uO] - 1) * MO[uO])
      }
      for (var LO = function(OO) {
          if (SO(OO)) return "buffer";
          if (HO) switch (Object.prototype.toString.call(OO)) {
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
        }(OO), gO = aO[LO]; gO.length <= IO + 1;) gO.push(kO(LO, gO.length - 1));
      return (0, gO[IO + 1])(OO, DO, MO, TO)
    }
  },
  45619: OO => {
    function DO(OO, DO, MO) {
      for (var TO = OO.length, SO = -1 / 0, HO = 1 / 0, IO = 0; IO < TO; IO++) {
        var uO = (MO[0][IO] - OO[IO]) / DO[IO],
          kO = (MO[1][IO] - OO[IO]) / DO[IO];
        if (uO > kO) {
          var aO = uO;
          uO = kO, kO = aO
        }
        if (kO < SO || uO > HO) return 1 / 0;
        uO > SO && (SO = uO), kO < HO && (HO = kO)
      }
      return SO > HO ? 1 / 0 : SO
    }
    OO.exports = function(OO, MO, TO, SO) {
      var HO = DO(MO, TO, SO);
      if (HO === 1 / 0) OO = null;
      else {
        OO = OO || [];
        for (var IO = 0; IO < MO.length; IO++) OO[IO] = MO[IO] + TO[IO] * HO
      }
      return OO
    }, OO.exports.distance = DO
  },
  42989: (OO, DO, MO) => {
    var TO = MO(42991);

    function SO(OO) {
      for (var DO, MO, SO = 0, HO = OO.length, IO = 0; IO < OO.length;) {
        for (DO = OO[IO], MO = 0; IO < HO && OO[IO] === DO;) ++IO, ++MO;
        SO += TO.log2(MO) / 7 | 0, SO += TO.log2(DO >>> 0) / 7 | 0, SO += 2
      }
      return SO
    }
    DO.size = SO, DO.encode = function(OO, DO) {
      DO || (DO = new Uint8Array(SO(OO)));
      for (var MO, TO, HO = 0, IO = DO.length, uO = 0; uO < OO.length;) {
        for (MO = OO[uO], TO = 0; uO < OO.length && OO[uO] === MO;) ++uO, ++TO;
        for (; HO < IO && TO >= 128;) DO[HO++] = 128 + (127 & TO), TO >>>= 7;
        if (HO >= IO) throw new Error("RLE buffer overflow");
        for (DO[HO++] = TO, MO >>>= 0; HO < IO && MO >= 128;) DO[HO++] = 128 + (127 & MO), MO >>>= 7;
        if (HO >= IO) throw new Error("RLE buffer overflow");
        DO[HO++] = MO
      }
      return DO
    }, DO.decode = function(OO, DO) {
      for (var MO, TO, SO, HO, IO = DO.length, uO = OO.length, kO = 0, aO = 0; aO < uO;) {
        for (MO = 0, TO = 0; aO < uO && OO[aO] >= 128;) MO += (127 & OO[aO++]) << TO, TO += 7;
        if (MO += OO[aO++] << TO, aO >= uO) throw new Error("RLE buffer underrun");
        if (kO + MO > IO) throw new Error("Chunk buffer overflow");
        for (SO = 0, TO = 0; aO < uO && OO[aO] >= 128;) SO += (127 & OO[aO++]) << TO, TO += 7;
        if (aO >= uO) throw new Error("RLE buffer underrun");
        for (SO += OO[aO++] << TO, HO = 0; HO < MO; ++HO) DO[kO++] = SO
      }
      return DO
    }
  },
  42991: (OO, DO) => {
    function MO(OO) {
      var DO = 32;
      return (OO &= -OO) && DO--, 65535 & OO && (DO -= 16), 16711935 & OO && (DO -= 8), 252645135 & OO && (DO -= 4), 858993459 & OO && (DO -= 2), 1431655765 & OO && (DO -= 1), DO
    }
    DO.INT_BITS = 32, DO.INT_MAX = 2147483647, DO.INT_MIN = -1 << 31, DO.sign = function(OO) {
      return (OO > 0) - (OO < 0)
    }, DO.abs = function(OO) {
      var DO = OO >> 31;
      return (OO ^ DO) - DO
    }, DO.min = function(OO, DO) {
      return DO ^ (OO ^ DO) & -(OO < DO)
    }, DO.max = function(OO, DO) {
      return OO ^ (OO ^ DO) & -(OO < DO)
    }, DO.isPow2 = function(OO) {
      return !(OO & OO - 1) && !!OO
    }, DO.log2 = function(OO) {
      var DO, MO;
      return DO = (OO > 65535) << 4, DO |= MO = ((OO >>>= DO) > 255) << 3, DO |= MO = ((OO >>>= MO) > 15) << 2, (DO |= MO = ((OO >>>= MO) > 3) << 1) | (OO >>>= MO) >> 1
    }, DO.log10 = function(OO) {
      return OO >= 1e9 ? 9 : OO >= 1e8 ? 8 : OO >= 1e7 ? 7 : OO >= 1e6 ? 6 : OO >= 1e5 ? 5 : OO >= 1e4 ? 4 : OO >= 1e3 ? 3 : OO >= 100 ? 2 : OO >= 10 ? 1 : 0
    }, DO.popCount = function(OO) {
      return 16843009 * ((OO = (858993459 & (OO -= OO >>> 1 & 1431655765)) + (OO >>> 2 & 858993459)) + (OO >>> 4) & 252645135) >>> 24
    }, DO.countTrailingZeros = MO, DO.nextPow2 = function(OO) {
      return OO += 0 === OO, --OO, OO |= OO >>> 1, OO |= OO >>> 2, OO |= OO >>> 4, OO |= OO >>> 8, (OO |= OO >>> 16) + 1
    }, DO.prevPow2 = function(OO) {
      return OO |= OO >>> 1, OO |= OO >>> 2, OO |= OO >>> 4, OO |= OO >>> 8, (OO |= OO >>> 16) - (OO >>> 1)
    }, DO.parity = function(OO) {
      return OO ^= OO >>> 16, OO ^= OO >>> 8, OO ^= OO >>> 4, 27030 >>> (OO &= 15) & 1
    };
    var TO = new Array(256);
    ! function(OO) {
      for (var DO = 0; DO < 256; ++DO) {
        var MO = DO,
          TO = DO,
          SO = 7;
        for (MO >>>= 1; MO; MO >>>= 1) TO <<= 1, TO |= 1 & MO, --SO;
        OO[DO] = TO << SO & 255
      }
    }(TO), DO.reverse = function(OO) {
      return TO[255 & OO] << 24 | TO[OO >>> 8 & 255] << 16 | TO[OO >>> 16 & 255] << 8 | TO[OO >>> 24 & 255]
    }, DO.interleave2 = function(OO, DO) {
      return (OO = 1431655765 & ((OO = 858993459 & ((OO = 252645135 & ((OO = 16711935 & ((OO &= 65535) | OO << 8)) | OO << 4)) | OO << 2)) | OO << 1)) | (DO = 1431655765 & ((DO = 858993459 & ((DO = 252645135 & ((DO = 16711935 & ((DO &= 65535) | DO << 8)) | DO << 4)) | DO << 2)) | DO << 1)) << 1
    }, DO.deinterleave2 = function(OO, DO) {
      return (OO = 65535 & ((OO = 16711935 & ((OO = 252645135 & ((OO = 858993459 & ((OO = OO >>> DO & 1431655765) | OO >>> 1)) | OO >>> 2)) | OO >>> 4)) | OO >>> 16)) << 16 >> 16
    }, DO.interleave3 = function(OO, DO, MO) {
      return OO = 1227133513 & ((OO = 3272356035 & ((OO = 251719695 & ((OO = 4278190335 & ((OO &= 1023) | OO << 16)) | OO << 8)) | OO << 4)) | OO << 2), (OO |= (DO = 1227133513 & ((DO = 3272356035 & ((DO = 251719695 & ((DO = 4278190335 & ((DO &= 1023) | DO << 16)) | DO << 8)) | DO << 4)) | DO << 2)) << 1) | (MO = 1227133513 & ((MO = 3272356035 & ((MO = 251719695 & ((MO = 4278190335 & ((MO &= 1023) | MO << 16)) | MO << 8)) | MO << 4)) | MO << 2)) << 2
    }, DO.deinterleave3 = function(OO, DO) {
      return (OO = 1023 & ((OO = 4278190335 & ((OO = 251719695 & ((OO = 3272356035 & ((OO = OO >>> DO & 1227133513) | OO >>> 2)) | OO >>> 4)) | OO >>> 8)) | OO >>> 16)) << 22 >> 22
    }, DO.nextCombination = function(OO) {
      var DO = OO | OO - 1;
      return DO + 1 | (~DO & -~DO) - 1 >>> MO(OO) + 1
    }
  },
  44731: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => PO,
      f: () => gO,
      h: () => zO,
      j: () => kO,
      n: () => LO,
      o: () => QO,
      s: () => aO
    });
    var TO = MO(43183),
      SO = MO(43256),
      HO = MO(43201);
    class IO {
      constructor(OO, DO, MO) {
        this.name = OO, this.from = DO, this.to = MO
      }
      clone() {
        return new IO(this.name, this.from, this.to)
      }
    }
    var uO = MO(43240);
    const kO = Object.freeze(new TO.g(0, 0, 0, 0)),
      aO = Object.freeze(TO.p.Zero()),
      QO = Object.freeze(TO.m.Zero()),
      LO = Object.freeze(uO.b.Zero()),
      gO = Object.freeze(SO.c.Black()),
      zO = Object.freeze(new SO.e(0, 0, 0, 0)),
      EO = {
        key: 0,
        repeatCount: 0,
        kT: 2
      };
    class PO {
      static _PrepareAnimation(OO, DO, MO, HO, IO, kO, aO, QO) {
        let LO;
        if (!isNaN(parseFloat(IO)) && isFinite(IO) ? LO = PO.ANIMATIONTYPE_FLOAT : IO instanceof TO.g ? LO = PO.ANIMATIONTYPE_QUATERNION : IO instanceof TO.p ? LO = PO.ANIMATIONTYPE_VECTOR3 : IO instanceof TO.m ? LO = PO.ANIMATIONTYPE_VECTOR2 : IO instanceof SO.c ? LO = PO.ANIMATIONTYPE_COLOR3 : IO instanceof SO.e ? LO = PO.ANIMATIONTYPE_COLOR4 : IO instanceof uO.b && (LO = PO.ANIMATIONTYPE_SIZE), void 0 == LO) return null;
        const gO = new PO(OO, DO, MO, LO, aO),
          zO = [{
            frame: 0,
            value: IO
          }, {
            frame: HO,
            value: kO
          }];
        return gO.setKeys(zO), void 0 !== QO && gO.setEasingFunction(QO), gO
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const OO of this._runtimeAnimations)
          if (!OO.isStopped()) return !0;
        return !1
      }
      constructor(OO, DO, MO, TO, SO, HO) {
        this.name = OO, this.targetProperty = DO, this.framePerSecond = MO, this.dataType = TO, this.kT = SO, this.enableBlending = HO, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = DO.split("."), this.dataType = TO, this.kT = void 0 === SO ? PO.ANIMATIONLOOPMODE_CYCLE : SO, this.uniqueId = PO._UniqueIdGenerator++
      }
      toString(OO) {
        let DO = "Name: " + this.name + ", property: " + this.targetProperty;
        if (DO += ", datatype: " + ["Float", "rK", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], DO += ", nKeys: " + (this._keys ? this._keys.length : "none"), DO += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), OO) {
          DO += ", Ranges: {";
          let OO = !0;
          for (const MO in this._ranges) OO || (DO += ", "), OO = !1, DO += MO;
          DO += "}"
        }
        return DO
      }
      addEvent(OO) {
        this._events.push(OO), this._events.sort(((OO, DO) => OO.frame - DO.frame))
      }
      removeEvents(OO) {
        for (let DO = 0; DO < this._events.length; DO++) this._events[DO].frame === OO && (this._events.splice(DO, 1), DO--)
      }
      getEvents() {
        return this._events
      }
      createRange(OO, DO, MO) {
        this._ranges[OO] || (this._ranges[OO] = new IO(OO, DO, MO))
      }
      deleteRange(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const MO = this._ranges[OO];
        if (MO) {
          if (DO) {
            const OO = MO.from,
              DO = MO.to;
            for (let MO = this._keys.length - 1; MO >= 0; MO--) this._keys[MO].frame >= OO && this._keys[MO].frame <= DO && this._keys.splice(MO, 1)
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
        for (let DO = 0, MO = this._keys.length; DO < MO; DO++) OO < this._keys[DO].frame && (OO = this._keys[DO].frame);
        return OO
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(OO) {
        this._easingFunction = OO
      }
      floatInterpolateFunction(OO, DO, MO) {
        return (0, HO.l)(OO, DO, MO)
      }
      floatInterpolateFunctionWithTangents(OO, DO, MO, TO, SO) {
        return (0, HO.f)(OO, DO, MO, TO, SO)
      }
      quaternionInterpolateFunction(OO, DO, MO) {
        return TO.g.Slerp(OO, DO, MO)
      }
      quaternionInterpolateFunctionWithTangents(OO, DO, MO, SO, HO) {
        return TO.g.Hermite(OO, DO, MO, SO, HO).normalize()
      }
      vector3InterpolateFunction(OO, DO, MO) {
        return TO.p.Lerp(OO, DO, MO)
      }
      vector3InterpolateFunctionWithTangents(OO, DO, MO, SO, HO) {
        return TO.p.Hermite(OO, DO, MO, SO, HO)
      }
      vector2InterpolateFunction(OO, DO, MO) {
        return TO.m.Lerp(OO, DO, MO)
      }
      vector2InterpolateFunctionWithTangents(OO, DO, MO, SO, HO) {
        return TO.m.Hermite(OO, DO, MO, SO, HO)
      }
      sizeInterpolateFunction(OO, DO, MO) {
        return uO.b.Lerp(OO, DO, MO)
      }
      color3InterpolateFunction(OO, DO, MO) {
        return SO.c.Lerp(OO, DO, MO)
      }
      color3InterpolateFunctionWithTangents(OO, DO, MO, TO, HO) {
        return SO.c.Hermite(OO, DO, MO, TO, HO)
      }
      color4InterpolateFunction(OO, DO, MO) {
        return SO.e.Lerp(OO, DO, MO)
      }
      color4InterpolateFunctionWithTangents(OO, DO, MO, TO, HO) {
        return SO.e.Hermite(OO, DO, MO, TO, HO)
      }
      _getKeyValue(OO) {
        return "function" === typeof OO ? OO() : OO
      }
      evaluate(OO) {
        return EO.key = 0, this._interpolate(OO, EO)
      }
      _interpolate(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (DO.kT === PO.ANIMATIONLOOPMODE_CONSTANT && DO.repeatCount > 0) return DO.highLimitValue.clone ? DO.highLimitValue.clone() : DO.highLimitValue;
        const TO = this._keys;
        let SO;
        if (this._coreAnimation) SO = this._coreAnimation._key;
        else {
          const HO = TO.length;
          for (SO = DO.key; SO >= 0 && OO < TO[SO].frame;) --SO;
          for (; SO + 1 <= HO - 1 && OO >= TO[SO + 1].frame;) ++SO;
          if (DO.key = SO, SO < 0) return MO ? void 0 : this._getKeyValue(TO[0].value);
          if (SO + 1 > HO - 1) return MO ? void 0 : this._getKeyValue(TO[HO - 1].value);
          this._key = SO
        }
        const HO = TO[SO],
          IO = TO[SO + 1];
        if (MO && (OO === HO.frame || OO === IO.frame)) return;
        const uO = this._getKeyValue(HO.value),
          EO = this._getKeyValue(IO.value);
        if (1 === HO.interpolation) return IO.frame > OO ? uO : EO;
        const xO = void 0 !== HO.outTangent && void 0 !== IO.inTangent,
          XO = IO.frame - HO.frame;
        let pO = (OO - HO.frame) / XO;
        const wO = HO.easingFunction || this.getEasingFunction();
        switch (wO && (pO = wO.ease(pO)), this.dataType) {
          case PO.ANIMATIONTYPE_FLOAT: {
            const OO = xO ? this.floatInterpolateFunctionWithTangents(uO, HO.outTangent * XO, EO, IO.inTangent * XO, pO) : this.floatInterpolateFunction(uO, EO, pO);
            switch (DO.kT) {
              case PO.ANIMATIONLOOPMODE_CYCLE:
              case PO.ANIMATIONLOOPMODE_CONSTANT:
              case PO.ANIMATIONLOOPMODE_YOYO:
                return OO;
              case PO.ANIMATIONLOOPMODE_RELATIVE:
              case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (DO.offsetValue ?? 0) * DO.repeatCount + OO
            }
            break
          }
          case PO.ANIMATIONTYPE_QUATERNION: {
            const OO = xO ? this.quaternionInterpolateFunctionWithTangents(uO, HO.outTangent.scale(XO), EO, IO.inTangent.scale(XO), pO) : this.quaternionInterpolateFunction(uO, EO, pO);
            switch (DO.kT) {
              case PO.ANIMATIONLOOPMODE_CYCLE:
              case PO.ANIMATIONLOOPMODE_CONSTANT:
              case PO.ANIMATIONLOOPMODE_YOYO:
                return OO;
              case PO.ANIMATIONLOOPMODE_RELATIVE:
              case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return OO.addInPlace((DO.offsetValue || kO).scale(DO.repeatCount))
            }
            return OO
          }
          case PO.ANIMATIONTYPE_VECTOR3: {
            const OO = xO ? this.vector3InterpolateFunctionWithTangents(uO, HO.outTangent.scale(XO), EO, IO.inTangent.scale(XO), pO) : this.vector3InterpolateFunction(uO, EO, pO);
            switch (DO.kT) {
              case PO.ANIMATIONLOOPMODE_CYCLE:
              case PO.ANIMATIONLOOPMODE_CONSTANT:
              case PO.ANIMATIONLOOPMODE_YOYO:
                return OO;
              case PO.ANIMATIONLOOPMODE_RELATIVE:
              case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return OO.add((DO.offsetValue || aO).scale(DO.repeatCount))
            }
            break
          }
          case PO.ANIMATIONTYPE_VECTOR2: {
            const OO = xO ? this.vector2InterpolateFunctionWithTangents(uO, HO.outTangent.scale(XO), EO, IO.inTangent.scale(XO), pO) : this.vector2InterpolateFunction(uO, EO, pO);
            switch (DO.kT) {
              case PO.ANIMATIONLOOPMODE_CYCLE:
              case PO.ANIMATIONLOOPMODE_CONSTANT:
              case PO.ANIMATIONLOOPMODE_YOYO:
                return OO;
              case PO.ANIMATIONLOOPMODE_RELATIVE:
              case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return OO.add((DO.offsetValue || QO).scale(DO.repeatCount))
            }
            break
          }
          case PO.ANIMATIONTYPE_SIZE:
            switch (DO.kT) {
              case PO.ANIMATIONLOOPMODE_CYCLE:
              case PO.ANIMATIONLOOPMODE_CONSTANT:
              case PO.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(uO, EO, pO);
              case PO.ANIMATIONLOOPMODE_RELATIVE:
              case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(uO, EO, pO).add((DO.offsetValue || LO).scale(DO.repeatCount))
            }
            break;
          case PO.ANIMATIONTYPE_COLOR3: {
            const OO = xO ? this.color3InterpolateFunctionWithTangents(uO, HO.outTangent.scale(XO), EO, IO.inTangent.scale(XO), pO) : this.color3InterpolateFunction(uO, EO, pO);
            switch (DO.kT) {
              case PO.ANIMATIONLOOPMODE_CYCLE:
              case PO.ANIMATIONLOOPMODE_CONSTANT:
              case PO.ANIMATIONLOOPMODE_YOYO:
                return OO;
              case PO.ANIMATIONLOOPMODE_RELATIVE:
              case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return OO.add((DO.offsetValue || gO).scale(DO.repeatCount))
            }
            break
          }
          case PO.ANIMATIONTYPE_COLOR4: {
            const OO = xO ? this.color4InterpolateFunctionWithTangents(uO, HO.outTangent.scale(XO), EO, IO.inTangent.scale(XO), pO) : this.color4InterpolateFunction(uO, EO, pO);
            switch (DO.kT) {
              case PO.ANIMATIONLOOPMODE_CYCLE:
              case PO.ANIMATIONLOOPMODE_CONSTANT:
              case PO.ANIMATIONLOOPMODE_YOYO:
                return OO;
              case PO.ANIMATIONLOOPMODE_RELATIVE:
              case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return OO.add((DO.offsetValue || zO).scale(DO.repeatCount))
            }
            break
          }
          case PO.ANIMATIONTYPE_MATRIX:
            switch (DO.kT) {
              case PO.ANIMATIONLOOPMODE_CYCLE:
              case PO.ANIMATIONLOOPMODE_CONSTANT:
              case PO.ANIMATIONLOOPMODE_YOYO:
                return PO.AllowMatricesInterpolation ? this.matrixInterpolateFunction(uO, EO, pO, DO.workValue) : uO;
              case PO.ANIMATIONLOOPMODE_RELATIVE:
              case PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return uO
            }
        }
        return 0
      }
      matrixInterpolateFunction(OO, DO, MO, SO) {
        return PO.AllowMatrixDecomposeForInterpolation ? SO ? (TO.d.DecomposeLerpToRef(OO, DO, MO, SO), SO) : TO.d.DecomposeLerp(OO, DO, MO) : SO ? (TO.d.LerpToRef(OO, DO, MO, SO), SO) : TO.d.Lerp(OO, DO, MO)
      }
      clone() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DO = new PO(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.kT);
        if (DO.enableBlending = this.enableBlending, DO.blendingSpeed = this.blendingSpeed, this._keys && DO.setKeys(this._keys, !1, OO), this._ranges) {
          DO._ranges = {};
          for (const OO in this._ranges) {
            const MO = this._ranges[OO];
            MO && (DO._ranges[OO] = MO.clone())
          }
        }
        return DO
      }
      setKeys(OO) {
        let DO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = OO;
        else if (this._keys = OO.slice(0), DO)
          for (let MO = 0; MO < this._keys.length; MO++) {
            const OO = this._keys[MO];
            this._keys[MO] = {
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
        EO.key = 0;
        const DO = this._interpolate(OO, EO, !0);
        if (!DO) return this._keys[EO.key].frame === OO ? EO.key : EO.key + 1;
        const MO = {
          frame: OO,
          value: DO.clone ? DO.clone() : DO
        };
        return this._keys.splice(EO.key + 1, 0, MO), EO.key + 1
      }
      serialize() {
        const OO = {};
        OO.name = this.name, OO.property = this.targetProperty, OO.framePerSecond = this.framePerSecond, OO.dataType = this.dataType, OO.loopBehavior = this.kT, OO.enableBlending = this.enableBlending, OO.blendingSpeed = this.blendingSpeed;
        const DO = this.dataType;
        OO.keys = [];
        const MO = this.getKeys();
        for (let TO = 0; TO < MO.length; TO++) {
          const SO = MO[TO],
            HO = {};
          switch (HO.frame = SO.frame, DO) {
            case PO.ANIMATIONTYPE_FLOAT:
              HO.values = [SO.value], void 0 !== SO.inTangent && HO.values.push(SO.inTangent), void 0 !== SO.outTangent && (void 0 === SO.inTangent && HO.values.push(void 0), HO.values.push(SO.outTangent)), void 0 !== SO.interpolation && (void 0 === SO.inTangent && HO.values.push(void 0), void 0 === SO.outTangent && HO.values.push(void 0), HO.values.push(SO.interpolation));
              break;
            case PO.ANIMATIONTYPE_QUATERNION:
            case PO.ANIMATIONTYPE_MATRIX:
            case PO.ANIMATIONTYPE_VECTOR3:
            case PO.ANIMATIONTYPE_COLOR3:
            case PO.ANIMATIONTYPE_COLOR4:
              HO.values = SO.value.QMO(), void 0 != SO.inTangent && HO.values.push(SO.inTangent.QMO()), void 0 != SO.outTangent && (void 0 === SO.inTangent && HO.values.push(void 0), HO.values.push(SO.outTangent.QMO())), void 0 !== SO.interpolation && (void 0 === SO.inTangent && HO.values.push(void 0), void 0 === SO.outTangent && HO.values.push(void 0), HO.values.push(SO.interpolation))
          }
          OO.keys.push(HO)
        }
        OO.nL = [];
        for (const TO in this._ranges) {
          const DO = this._ranges[TO];
          if (!DO) continue;
          const MO = {};
          MO.name = TO, MO.from = DO.from, MO.to = DO.to, OO.nL.push(MO)
        }
        return OO
      }
      static _UniversalLerp(OO, DO, MO) {
        const TO = OO.constructor;
        return TO.Lerp ? TO.Lerp(OO, DO, MO) : TO.Slerp ? TO.Slerp(OO, DO, MO) : OO.toFixed ? OO * (1 - MO) + MO * DO : DO
      }
    }
    PO._UniqueIdGenerator = 0, PO.AllowMatricesInterpolation = !1, PO.AllowMatrixDecomposeForInterpolation = !0, PO.InheritOriginalValueFromActiveAnimations = !1, PO.SnippetUrl = "https://snippet.babylonjs.com", PO.ANIMATIONTYPE_FLOAT = 0, PO.ANIMATIONTYPE_VECTOR3 = 1, PO.ANIMATIONTYPE_QUATERNION = 2, PO.ANIMATIONTYPE_MATRIX = 3, PO.ANIMATIONTYPE_COLOR3 = 4, PO.ANIMATIONTYPE_COLOR4 = 7, PO.ANIMATIONTYPE_VECTOR2 = 5, PO.ANIMATIONTYPE_SIZE = 6, PO.ANIMATIONLOOPMODE_RELATIVE = 0, PO.ANIMATIONLOOPMODE_CYCLE = 1, PO.ANIMATIONLOOPMODE_CONSTANT = 2, PO.ANIMATIONLOOPMODE_YOYO = 4, PO.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5
  },
  45701: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO.e,
      f: () => TO.l
    });
    var TO = MO(43360);
    (0, TO.g)()
  },
  44728: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => cO
    });
    var TO, SO = MO(43223),
      HO = MO(43227),
      IO = MO(43027),
      uO = MO(43183),
      kO = MO(43201),
      aO = MO(43467),
      QO = MO(43635),
      LO = MO(43405),
      gO = MO(43093),
      zO = MO(43192);
    class EO {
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
        const DO = this._attachedCamera.iG();
        this._onPrePointerObservableObserver = DO.onPrePointerObservable.add((OO => {
          OO.type !== LO.e.POINTERDOWN ? OO.type === LO.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = OO.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const OO = gO.d.Now;
          let DO = 0;
          null != this._lastFrameTime && (DO = OO - this._lastFrameTime), this._lastFrameTime = OO, this._applyUserInteraction();
          const MO = OO - this._lastInteractionTime - this._idleRotationWaitTime,
            TO = Math.max(Math.min(MO / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * TO, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (DO / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const OO = this._attachedCamera.iG();
        this._onPrePointerObservableObserver && OO.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(OO) {
        this._lastInteractionTime = OO ?? gO.d.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < zO.b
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
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = gO.d.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }! function(OO) {
      OO[OO.CW = 0] = "CW", OO[OO.CCW = 1] = "CCW"
    }(TO || (TO = {}));
    class PO {
      constructor() {
        this._easingMode = PO.EASINGMODE_EASEIN
      }
      setEasingMode(OO) {
        const DO = Math.min(Math.max(OO, 0), 2);
        this._easingMode = DO
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(OO) {
        throw new Error("You must implement this method")
      }
      ease(OO) {
        switch (this._easingMode) {
          case PO.EASINGMODE_EASEIN:
            return this.easeInCore(OO);
          case PO.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - OO)
        }
        return OO >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - OO))) + .5 : .5 * this.easeInCore(2 * OO)
      }
    }
    PO.EASINGMODE_EASEIN = 0, PO.EASINGMODE_EASEOUT = 1, PO.EASINGMODE_EASEINOUT = 2;
    var xO = MO(44731);
    class XO {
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
        const DO = this._attachedCamera;
        DO && (OO ? this._onMeshTargetChangedObserver = DO.onMeshTargetChangedObservable.add((OO => {
          if (OO && (OO.computeWorldMatrix(!0), OO.YG)) {
            const DO = OO.YG().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * DO, this.upperRadiusTransitionRange = .05 * DO
          }
        })) : this._onMeshTargetChangedObserver && DO.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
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
        this._radiusBounceTransition || (XO.EasingFunction.setEasingMode(XO.EasingMode), this._radiusBounceTransition = xO.b.CreateAnimation("radius", xO.b.ANIMATIONTYPE_FLOAT, 60, XO.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const DO = xO.b.TransitionTo("radius", this._attachedCamera.radius + OO, this._attachedCamera, this._attachedCamera.iG(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        DO && this._animatables.push(DO)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    XO.EasingFunction = new class extends PO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = OO
      }
      easeInCore(OO) {
        const DO = Math.max(0, this.amplitude);
        return Math.pow(OO, 3) - OO * DO * Math.sin(3.141592653589793 * OO)
      }
    }(.3), XO.EasingMode = PO.EASINGMODE_EASEOUT;
    class pO {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new IO.b, this._mode = pO.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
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
        const DO = this._attachedCamera.iG();
        pO.EasingFunction.setEasingMode(pO.EasingMode), this._onPrePointerObservableObserver = DO.onPrePointerObservable.add((OO => {
          OO.type !== LO.e.POINTERDOWN ? OO.type === LO.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = OO.onMeshTargetChangedObservable.add((OO => {
          OO && OO.YG && this.zoomOnMesh(OO, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = OO.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const OO = this._attachedCamera.iG();
        this._onPrePointerObservableObserver && OO.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        OO.computeWorldMatrix(!0);
        const TO = OO.YG().boundingBox;
        this.zoomOnBoundingInfo(TO.minimumWorld, TO.maximumWorld, DO, MO)
      }
      zoomOnMeshHierarchy(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        OO.computeWorldMatrix(!0);
        const TO = OO.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(TO.min, TO.max, DO, MO)
      }
      zoomOnMeshesHierarchy(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const TO = new uO.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          SO = new uO.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let HO = 0; HO < OO.length; HO++) {
          const DO = OO[HO].getHierarchyBoundingVectors(!0);
          uO.p.CheckExtends(DO.min, TO, SO), uO.p.CheckExtends(DO.max, TO, SO)
        }
        this.zoomOnBoundingInfo(TO, SO, DO, MO)
      }
      zoomOnBoundingInfo(OO, DO) {
        let MO, TO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const HO = OO.y,
          IO = HO + (DO.y - HO) * this._positionScale,
          kO = DO.subtract(OO).scale(.5);
        if (!isFinite(IO)) return !1;
        if (TO) MO = new uO.p(0, IO, 0);
        else {
          const DO = OO.add(kO);
          MO = new uO.p(DO.x, IO, DO.z)
        }
        this._vectorTransition || (this._vectorTransition = xO.b.CreateAnimation("target", xO.b.ANIMATIONTYPE_VECTOR3, 60, pO.EasingFunction)), this._betaIsAnimating = !0;
        let aO = xO.b.TransitionTo("target", MO, this._attachedCamera, this._attachedCamera.iG(), 60, this._vectorTransition, this._framingTime);
        aO && this._animatables.push(aO);
        let QO = 0;
        if (this._mode === pO.FitFrustumSidesMode) {
          const MO = this._calculateLowerRadiusFromModelBoundingSphere(OO, DO);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = kO.length() + this._attachedCamera.minZ), QO = MO
        } else this._mode === pO.IgnoreBoundsSizeMode && (QO = this._calculateLowerRadiusFromModelBoundingSphere(OO, DO), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const MO = DO.subtract(OO).length();
          this._attachedCamera.panningSensibility = 5e3 / MO, this._attachedCamera.wheelPrecision = 100 / QO
        }
        return this._radiusTransition || (this._radiusTransition = xO.b.CreateAnimation("radius", xO.b.ANIMATIONTYPE_FLOAT, 60, pO.EasingFunction)), aO = xO.b.TransitionTo("radius", QO, this._attachedCamera, this._attachedCamera.iG(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), SO && SO(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), aO && this._animatables.push(aO), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(OO, DO) {
        const MO = this._attachedCamera;
        if (!MO) return 0;
        let TO = MO._calculateLowerRadiusFromModelBoundingSphere(OO, DO, this._radiusScale);
        return MO.lowerRadiusLimit && this._mode === pO.IgnoreBoundsSizeMode && (TO = TO < MO.lowerRadiusLimit ? MO.lowerRadiusLimit : TO), MO.upperRadiusLimit && (TO = TO > MO.upperRadiusLimit ? MO.upperRadiusLimit : TO), TO
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const OO = gO.d.Now - this._lastInteractionTime,
          DO = .5 * Math.PI - this._defaultElevation,
          MO = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > MO && OO >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = xO.b.CreateAnimation("beta", xO.b.ANIMATIONTYPE_FLOAT, 60, pO.EasingFunction));
          const OO = xO.b.TransitionTo("beta", DO, this._attachedCamera, this._attachedCamera.iG(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          OO && this._animatables.push(OO)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = gO.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    pO.EasingFunction = new class extends PO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = OO
      }
      easeInCore(OO) {
        return this.exponent <= 0 ? OO : (Math.exp(this.exponent * OO) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, pO.EasingMode = PO.EASINGMODE_EASEINOUT, pO.IgnoreBoundsSizeMode = 0, pO.FitFrustumSidesMode = 1;
    var wO = MO(43461),
      CO = MO(43452),
      ZO = MO(43493),
      KO = MO(43320);
    let UO = (() => {
        var OO;
        let DO, MO = [],
          TO = [];
        return OO = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, SO.m)(this, MO, [0, 1, 2]), this._pointerInput = (0, SO.m)(this, TO)
          }
          attachControl(OO) {
            OO = KO.f.BackCompatCameraNoPreventDefault(arguments);
            const DO = this.camera.Dp(),
              MO = DO.getInputElement();
            let TO = 0,
              SO = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = HO => {
              const IO = HO.event,
                uO = "touch" === IO.pointerType;
              if (HO.type !== LO.e.POINTERMOVE && -1 === this.buttons.indexOf(IO.button)) return;
              const kO = IO.target;
              if (this._altKey = IO.altKey, this._ctrlKey = IO.ctrlKey, this._metaKey = IO.metaKey, this._shiftKey = IO.shiftKey, this._buttonsPressed = IO.buttons, DO.isPointerLock) {
                const OO = IO.movementX,
                  DO = IO.movementY;
                this.onTouch(null, OO, DO), this._pointA = null, this._pointB = null
              } else {
                if (HO.type !== LO.e.POINTERDOWN && HO.type !== LO.e.POINTERDOUBLETAP && uO && this._pointA?.pointerId !== IO.pointerId && this._pointB?.pointerId !== IO.pointerId) return;
                if (HO.type !== LO.e.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !uO)
                  if (HO.type === LO.e.POINTERDOUBLETAP) this.onDoubleTap(IO.pointerType, IO);
                  else if (HO.type !== LO.e.POINTERUP || this._currentMousePointerIdDown !== IO.pointerId && !uO) {
                  if (HO.type === LO.e.POINTERMOVE)
                    if (OO || IO.preventDefault(), this._pointA && null === this._pointB) {
                      const OO = IO.clientX - this._pointA.x,
                        DO = IO.clientY - this._pointA.y;
                      this._pointA.x = IO.clientX, this._pointA.y = IO.clientY, this.onTouch(this._pointA, OO, DO)
                    } else if (this._pointA && this._pointB) {
                    const OO = this._pointA.pointerId === IO.pointerId ? this._pointA : this._pointB;
                    OO.x = IO.clientX, OO.y = IO.clientY;
                    const DO = this._pointA.x - this._pointB.x,
                      MO = this._pointA.y - this._pointB.y,
                      uO = DO * DO + MO * MO,
                      kO = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: IO.pointerId,
                        type: HO.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, TO, uO, SO, kO), SO = kO, TO = uO
                  }
                } else {
                  try {
                    kO?.releasePointerCapture(IO.pointerId)
                  } catch (aO) {}
                  uO || (this._pointB = null), DO._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == IO.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == IO.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== TO || SO) && (this.onMultiTouch(this._pointA, this._pointB, TO, 0, SO, null), TO = 0, SO = null), this._currentMousePointerIdDown = -1, this.onButtonUp(IO), OO || IO.preventDefault()
                } else {
                  try {
                    kO?.setPointerCapture(IO.pointerId)
                  } catch (aO) {}
                  if (null === this._pointA) this._pointA = {
                    x: IO.clientX,
                    y: IO.clientY,
                    pointerId: IO.pointerId,
                    type: IO.pointerType,
                    button: IO.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: IO.clientX,
                      y: IO.clientY,
                      pointerId: IO.pointerId,
                      type: IO.pointerType,
                      button: IO.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || uO || (this._currentMousePointerIdDown = IO.pointerId), this.onButtonDown(IO), OO || (IO.preventDefault(), MO && MO.focus())
                }
              }
            }, this._observer = this.camera.iG()._inputManager._addCameraPointerObserver(this._pointerInput, LO.e.POINTERDOWN | LO.e.POINTERUP | LO.e.POINTERMOVE | LO.e.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, TO = 0, SO = null, this.onLostFocus()
            }, this._contextMenuBind = OO => this.onContextMenu(OO), MO && MO.addEventListener("contextmenu", this._contextMenuBind, !1);
            const HO = this.camera.iG().Dp().getHostWindow();
            HO && KO.f.RegisterTopRootEvents(HO, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const OO = this.camera.iG().Dp().getHostWindow();
              OO && KO.f.UnregisterTopRootEvents(OO, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.iG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const OO = this.camera.iG().Dp().getInputElement();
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
          onDoubleTap(OO, DO) {}
          onTouch(OO, DO, MO) {}
          onMultiTouch(OO, DO, MO, TO, SO, HO) {}
          onContextMenu(OO) {
            OO.preventDefault()
          }
          onButtonDown(OO) {}
          onButtonUp(OO) {}
          onLostFocus() {}
        }, (() => {
          const IO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          DO = [(0, HO.J)()], (0, SO.j)(null, null, DO, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: OO => "buttons" in OO,
              get: OO => OO.buttons,
              set: (OO, DO) => {
                OO.buttons = DO
              }
            },
            metadata: IO
          }, MO, TO), IO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: IO
          })
        })(), OO
      })(),
      sO = (() => {
        var OO;
        let DO, MO, TO, IO = UO,
          uO = [],
          kO = [],
          aO = [],
          QO = [],
          LO = [],
          gO = [];
        return OO = class extends IO {
          constructor() {
            super(...arguments), this.pinchZoom = (0, SO.m)(this, uO, !0), this.multiTouchPanning = ((0, SO.m)(this, kO), (0, SO.m)(this, aO, !0)), this.multiTouchPanAndZoom = ((0, SO.m)(this, QO), (0, SO.m)(this, LO, !0)), this._isPinching = ((0, SO.m)(this, gO), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(OO, DO) {}
          _computeMultiTouchPanning(OO, DO) {}
          onMultiTouch(OO, DO, MO, TO, SO, HO) {
            0 === MO && null === SO || 0 === TO && null === HO || (this.multiTouchPanAndZoom ? (this._computePinchZoom(MO, TO), this._computeMultiTouchPanning(SO, HO)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(MO, TO), this._isPinching = !0) : this._computeMultiTouchPanning(SO, HO)) : this.multiTouchPanning ? this._computeMultiTouchPanning(SO, HO) : this.pinchZoom && this._computePinchZoom(MO, TO))
          }
          onButtonUp(OO) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const zO = "function" === typeof Symbol && Symbol.metadata ? Object.create(IO[Symbol.metadata] ?? null) : void 0;
          DO = [(0, HO.J)()], MO = [(0, HO.J)()], TO = [(0, HO.J)()], (0, SO.j)(null, null, DO, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: OO => "pinchZoom" in OO,
              get: OO => OO.pinchZoom,
              set: (OO, DO) => {
                OO.pinchZoom = DO
              }
            },
            metadata: zO
          }, uO, kO), (0, SO.j)(null, null, MO, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: OO => "multiTouchPanning" in OO,
              get: OO => OO.multiTouchPanning,
              set: (OO, DO) => {
                OO.multiTouchPanning = DO
              }
            },
            metadata: zO
          }, aO, QO), (0, SO.j)(null, null, TO, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: OO => "multiTouchPanAndZoom" in OO,
              get: OO => OO.multiTouchPanAndZoom,
              set: (OO, DO) => {
                OO.multiTouchPanAndZoom = DO
              }
            },
            metadata: zO
          }, LO, gO), zO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zO
          })
        })(), OO
      })(),
      AO = (() => {
        var OO;
        let DO, MO, TO, IO, uO, kO, aO, QO = sO,
          LO = [],
          gO = [],
          zO = [],
          EO = [],
          PO = [],
          xO = [],
          XO = [],
          pO = [],
          wO = [],
          CO = [],
          ZO = [],
          KO = [],
          UO = [],
          AO = [];
        return OO = class extends QO {
          constructor() {
            super(...arguments), this.buttons = (0, SO.m)(this, LO, [0, 1, 2]), this.angularSensibilityX = ((0, SO.m)(this, gO), (0, SO.m)(this, zO, 1e3)), this.angularSensibilityY = ((0, SO.m)(this, EO), (0, SO.m)(this, PO, 1e3)), this.pinchPrecision = ((0, SO.m)(this, xO), (0, SO.m)(this, XO, 12)), this.pinchDeltaPercentage = ((0, SO.m)(this, pO), (0, SO.m)(this, wO, 0)), this.useNaturalPinchZoom = ((0, SO.m)(this, CO), (0, SO.m)(this, ZO, !1)), this.panningSensibility = ((0, SO.m)(this, KO), (0, SO.m)(this, UO, 1e3)), this.pinchInwards = ((0, SO.m)(this, AO), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(OO, DO) {
            if (OO && DO) {
              const MO = DO.x - OO.x,
                TO = DO.y - OO.y,
                SO = this.camera.movement.input.getEntry("pointer", "pan"),
                HO = SO?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== HO && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -MO * HO, this.camera.movement.panAccumulatedPixels.y += TO * HO)
            }
          }
          _computePinchZoom(DO, MO) {
            const TO = this.camera.radius || OO.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = TO * Math.sqrt(DO) / Math.sqrt(MO);
            else if (this.pinchDeltaPercentage) {
              const OO = .001 * (MO - DO) * TO * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += OO
            } else {
              const OO = (MO - DO) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += OO
            }
          }
          onTouch(OO, DO, MO) {
            const TO = this._activeEntry ?? (this.camera.Dp().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (TO)
              if ("pan" === TO.interaction) {
                const OO = TO.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== OO && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -DO * OO, this.camera.movement.panAccumulatedPixels.y += MO * OO)
              } else if ("rotate" === TO.interaction) {
              const OO = TO.mq ?? TO.sensitivity ?? 1 / this.angularSensibilityX,
                SO = TO.Fq ?? TO.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -DO * OO, this.camera.movement.rotationAccumulatedPixels.y += -MO * SO
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(OO, DO, MO, TO, SO, HO) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(TO) - Math.sqrt(MO)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(OO, DO, MO, TO, SO, HO)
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
          const sO = "function" === typeof Symbol && Symbol.metadata ? Object.create(QO[Symbol.metadata] ?? null) : void 0;
          DO = [(0, HO.J)()], MO = [(0, HO.J)()], TO = [(0, HO.J)()], IO = [(0, HO.J)()], uO = [(0, HO.J)()], kO = [(0, HO.J)()], aO = [(0, HO.J)()], (0, SO.j)(null, null, DO, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: OO => "buttons" in OO,
              get: OO => OO.buttons,
              set: (OO, DO) => {
                OO.buttons = DO
              }
            },
            metadata: sO
          }, LO, gO), (0, SO.j)(null, null, MO, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: OO => "angularSensibilityX" in OO,
              get: OO => OO.angularSensibilityX,
              set: (OO, DO) => {
                OO.angularSensibilityX = DO
              }
            },
            metadata: sO
          }, zO, EO), (0, SO.j)(null, null, TO, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: OO => "angularSensibilityY" in OO,
              get: OO => OO.angularSensibilityY,
              set: (OO, DO) => {
                OO.angularSensibilityY = DO
              }
            },
            metadata: sO
          }, PO, xO), (0, SO.j)(null, null, IO, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: OO => "pinchPrecision" in OO,
              get: OO => OO.pinchPrecision,
              set: (OO, DO) => {
                OO.pinchPrecision = DO
              }
            },
            metadata: sO
          }, XO, pO), (0, SO.j)(null, null, uO, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: OO => "pinchDeltaPercentage" in OO,
              get: OO => OO.pinchDeltaPercentage,
              set: (OO, DO) => {
                OO.pinchDeltaPercentage = DO
              }
            },
            metadata: sO
          }, wO, CO), (0, SO.j)(null, null, kO, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: OO => "useNaturalPinchZoom" in OO,
              get: OO => OO.useNaturalPinchZoom,
              set: (OO, DO) => {
                OO.useNaturalPinchZoom = DO
              }
            },
            metadata: sO
          }, ZO, KO), (0, SO.j)(null, null, aO, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: OO => "panningSensibility" in OO,
              get: OO => OO.panningSensibility,
              set: (OO, DO) => {
                OO.panningSensibility = DO
              }
            },
            metadata: sO
          }, UO, AO), sO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sO
          })
        })(), OO.MinimumRadiusForPinch = .001, OO
      })();
    ZO.b.ArcRotateCameraPointersInput = AO;
    var RO = MO(43409);
    let jO = (() => {
      var OO;
      let DO, MO, TO, IO, kO, aO, QO, LO, gO, zO, EO, PO = [],
        xO = [],
        XO = [],
        pO = [],
        wO = [],
        CO = [],
        ZO = [],
        UO = [],
        sO = [],
        AO = [],
        jO = [],
        eO = [],
        yO = [],
        iO = [],
        YO = [],
        WO = [],
        fO = [],
        NO = [],
        lO = [],
        dO = [],
        qO = [];
      return OO = class {
        constructor() {
          this.camera = (0, SO.m)(this, PO), this.keysUp = (0, SO.m)(this, xO, [38]), this.keysDown = ((0, SO.m)(this, XO), (0, SO.m)(this, pO, [40])), this.keysLeft = ((0, SO.m)(this, wO), (0, SO.m)(this, CO, [37])), this.keysRight = ((0, SO.m)(this, ZO), (0, SO.m)(this, UO, [39])), this.keysReset = ((0, SO.m)(this, sO), (0, SO.m)(this, AO, [220])), this.keysZoomIn = ((0, SO.m)(this, jO), (0, SO.m)(this, eO, [187, 107])), this.keysZoomOut = ((0, SO.m)(this, yO), (0, SO.m)(this, iO, [189, 109])), this.panningSensibility = ((0, SO.m)(this, YO), (0, SO.m)(this, WO, 50)), this.zoomingSensibility = ((0, SO.m)(this, fO), (0, SO.m)(this, NO, 25)), this.angularSpeed = ((0, SO.m)(this, lO), (0, SO.m)(this, dO, .01)), this._useAltToZoom = ((0, SO.m)(this, qO), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new uO.m, this._panDirection = new uO.m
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
            DO = OO.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && DO ? OO.inputMap.splice(OO.inputMap.indexOf(DO), 1) : this._useAltToZoom && !DO && OO.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(OO) {
          OO = KO.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.iG(), this._engine = this._scene.Dp(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((DO => {
            const MO = DO.event;
            if (!MO.metaKey)
              if (DO.type === RO.d.KEYDOWN) {
                if (this._ctrlPressed = MO.ctrlKey, this._altPressed = MO.altKey, -1 !== this.keysUp.indexOf(MO.keyCode) || -1 !== this.keysDown.indexOf(MO.keyCode) || -1 !== this.keysLeft.indexOf(MO.keyCode) || -1 !== this.keysRight.indexOf(MO.keyCode) || -1 !== this.keysReset.indexOf(MO.keyCode) || -1 !== this.keysZoomIn.indexOf(MO.keyCode) || -1 !== this.keysZoomOut.indexOf(MO.keyCode)) {
                  -1 === this._keys.indexOf(MO.keyCode) && this._keys.push(MO.keyCode), MO.preventDefault && (OO || MO.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(MO.keyCode) || -1 !== this.keysDown.indexOf(MO.keyCode) || -1 !== this.keysLeft.indexOf(MO.keyCode) || -1 !== this.keysRight.indexOf(MO.keyCode) || -1 !== this.keysReset.indexOf(MO.keyCode) || -1 !== this.keysZoomIn.indexOf(MO.keyCode) || -1 !== this.keysZoomOut.indexOf(MO.keyCode)) {
              const DO = this._keys.indexOf(MO.keyCode);
              DO >= 0 && this._keys.splice(DO, 1), MO.preventDefault && (OO || MO.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const OO = this.camera,
              DO = OO.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const MO = this._rotateDirection.set(0, 0),
              TO = this._panDirection.set(0, 0);
            let SO = 0,
              HO = 0;
            for (let IO = 0; IO < this._keys.length; IO++) {
              const uO = this._keys[IO];
              if (this._keyboardConditions.key = uO, -1 === this.keysReset.indexOf(uO)) {
                const OO = DO.resolveInteraction("keyboard", this._keyboardConditions);
                if (OO)
                  if ("pan" === OO.interaction) HO = Math.max(HO, OO.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(uO) ? TO.x -= 1 : -1 !== this.keysRight.indexOf(uO) ? TO.x += 1 : -1 !== this.keysUp.indexOf(uO) ? TO.y += 1 : -1 !== this.keysDown.indexOf(uO) && (TO.y -= 1);
                  else if ("zoom" === OO.interaction) {
                  const MO = OO.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(uO) || -1 !== this.keysZoomIn.indexOf(uO) ? DO.handlers.zoom(MO) : -1 === this.keysDown.indexOf(uO) && -1 === this.keysZoomOut.indexOf(uO) || DO.handlers.zoom(-MO)
                } else "rotate" === OO.interaction && (SO = Math.max(SO, OO.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(uO) ? MO.x -= 1 : -1 !== this.keysRight.indexOf(uO) ? MO.x += 1 : -1 !== this.keysUp.indexOf(uO) ? MO.y -= 1 : -1 !== this.keysDown.indexOf(uO) && (MO.y += 1))
              } - 1 !== this.keysReset.indexOf(uO) && OO.useInputToRestoreState && OO.restoreState()
            }
            0 === MO.x && 0 === MO.y || (MO.normalize().scaleInPlace(SO), DO.handlers.rotate(MO.x, MO.y)), 0 === TO.x && 0 === TO.y || (TO.normalize().scaleInPlace(HO), DO.handlers.pan(TO.x, TO.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const uO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DO = [(0, HO.J)()], MO = [(0, HO.J)()], TO = [(0, HO.J)()], IO = [(0, HO.J)()], kO = [(0, HO.J)()], aO = [(0, HO.J)()], QO = [(0, HO.J)()], LO = [(0, HO.J)()], gO = [(0, HO.J)()], zO = [(0, HO.J)()], EO = [(0, HO.J)()], (0, SO.j)(OO, null, EO, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: OO => "useAltToZoom" in OO,
            get: OO => OO.useAltToZoom
          },
          metadata: uO
        }, null, PO), (0, SO.j)(null, null, DO, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysUp" in OO,
            get: OO => OO.keysUp,
            set: (OO, DO) => {
              OO.keysUp = DO
            }
          },
          metadata: uO
        }, xO, XO), (0, SO.j)(null, null, MO, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysDown" in OO,
            get: OO => OO.keysDown,
            set: (OO, DO) => {
              OO.keysDown = DO
            }
          },
          metadata: uO
        }, pO, wO), (0, SO.j)(null, null, TO, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysLeft" in OO,
            get: OO => OO.keysLeft,
            set: (OO, DO) => {
              OO.keysLeft = DO
            }
          },
          metadata: uO
        }, CO, ZO), (0, SO.j)(null, null, IO, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysRight" in OO,
            get: OO => OO.keysRight,
            set: (OO, DO) => {
              OO.keysRight = DO
            }
          },
          metadata: uO
        }, UO, sO), (0, SO.j)(null, null, kO, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysReset" in OO,
            get: OO => OO.keysReset,
            set: (OO, DO) => {
              OO.keysReset = DO
            }
          },
          metadata: uO
        }, AO, jO), (0, SO.j)(null, null, aO, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysZoomIn" in OO,
            get: OO => OO.keysZoomIn,
            set: (OO, DO) => {
              OO.keysZoomIn = DO
            }
          },
          metadata: uO
        }, eO, yO), (0, SO.j)(null, null, QO, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: OO => "keysZoomOut" in OO,
            get: OO => OO.keysZoomOut,
            set: (OO, DO) => {
              OO.keysZoomOut = DO
            }
          },
          metadata: uO
        }, iO, YO), (0, SO.j)(null, null, LO, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: OO => "panningSensibility" in OO,
            get: OO => OO.panningSensibility,
            set: (OO, DO) => {
              OO.panningSensibility = DO
            }
          },
          metadata: uO
        }, WO, fO), (0, SO.j)(null, null, gO, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: OO => "zoomingSensibility" in OO,
            get: OO => OO.zoomingSensibility,
            set: (OO, DO) => {
              OO.zoomingSensibility = DO
            }
          },
          metadata: uO
        }, NO, lO), (0, SO.j)(null, null, zO, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: OO => "angularSpeed" in OO,
            get: OO => OO.angularSpeed,
            set: (OO, DO) => {
              OO.angularSpeed = DO
            }
          },
          metadata: uO
        }, dO, qO), uO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uO
        })
      })(), OO
    })();
    ZO.b.ArcRotateCameraKeyboardMoveInput = jO;
    var eO = MO(43434),
      yO = MO(43414);
    let iO = (() => {
      var OO;
      let DO, MO, TO, IO = [],
        aO = [],
        QO = [],
        gO = [],
        EO = [],
        PO = [];
      return OO = class {
        constructor() {
          this.wheelPrecision = (0, SO.m)(this, IO, 3), this.zoomToMouseLocation = ((0, SO.m)(this, aO), (0, SO.m)(this, QO, !1)), this.wheelDeltaPercentage = ((0, SO.m)(this, gO), (0, SO.m)(this, EO, 0)), this.customComputeDeltaFromMouseWheel = ((0, SO.m)(this, PO), null), this._viewOffset = new uO.p(0, 0, 0), this._globalOffset = new uO.p(0, 0, 0), this._inertialPanning = uO.p.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(OO, DO) {
          let MO;
          const TO = .01 * OO * this.wheelDeltaPercentage * DO;
          return MO = OO > 0 ? TO / (1 + this.wheelDeltaPercentage) : TO * (1 + this.wheelDeltaPercentage), MO
        }
        attachControl(OO) {
          OO = KO.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = DO => {
            if (DO.type !== LO.e.POINTERWHEEL) return;
            const MO = DO.event;
            let TO;
            const SO = MO.deltaMode === yO.b.DOM_DELTA_LINE ? 40 : 1,
              HO = -MO.deltaY * SO;
            if (this.customComputeDeltaFromMouseWheel) TO = this.customComputeDeltaFromMouseWheel(HO, this, MO);
            else if (this.wheelDeltaPercentage) {
              if (TO = this._computeDeltaFromMouseWheelLegacyEvent(HO, this.camera.radius), TO > 0) {
                const OO = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let DO = this.camera.radius,
                  MO = OO + TO;
                for (let TO = 0; TO < 20 && !(DO <= MO) && !(Math.abs(MO * this.camera.inertia) < .001); TO++) DO -= MO, MO *= this.camera.inertia;
                DO = (0, kO.e)(DO, 0, Number.MAX_VALUE), TO = this._computeDeltaFromMouseWheelLegacyEvent(HO, DO)
              }
            } else {
              const OO = this.camera.movement.input.getEntry("wheel", "zoom");
              TO = HO * (OO?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            TO && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(TO)) : this.camera.movement.zoomAccumulatedPixels += TO), MO.preventDefault && (OO || MO.preventDefault())
          }, this._observer = this.camera.iG()._inputManager._addCameraPointerObserver(this._wheel, LO.e.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.Qv(0)
        }
        detachControl() {
          this._observer && (this.camera.iG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const OO = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(OO.inertialAlphaOffset) + Math.abs(OO.inertialBetaOffset) + Math.abs(OO.inertialRadiusOffset)) {
            this._updateHitPlane(), OO.target.addInPlace(this._inertialPanning), OO.radius -= this._zoomToMouseRadiusOffset;
            const DO = OO.movement.getFrameIndependentDecay(OO.inertia);
            this._inertialPanning.scaleInPlace(DO), this._zoomToMouseRadiusOffset *= DO, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < zO.b && (this._zoomToMouseRadiusOffset = 0)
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
            DO = OO.target.subtract(OO.position);
          this._hitPlane = eO.b.FromPositionAndNormal(OO.target, DO)
        }
        _getPosition() {
          const OO = this.camera,
            DO = OO.iG(),
            MO = DO.createPickingRay(DO.pointerX, DO.pointerY, uO.d.Identity(), OO, !1);
          0 === OO.targetScreenOffset.x && 0 === OO.targetScreenOffset.y || (this._viewOffset.set(OO.targetScreenOffset.x, OO.targetScreenOffset.y, 0), OO.getViewMatrix().invertToRef(OO._cameraTransformMatrix), this._globalOffset = uO.p.TransformNormal(this._viewOffset, OO._cameraTransformMatrix), MO.origin.addInPlace(this._globalOffset));
          let TO = 0;
          return this._hitPlane && (TO = MO.intersectsPlane(this._hitPlane) ?? 0), MO.origin.addInPlace(MO.direction.scaleInPlace(TO))
        }
        _zoomToMouse(OO) {
          const DO = this.camera,
            MO = 1 - DO.inertia,
            TO = DO.movement.getFrameIndependentInputScale(DO.inertia);
          if (DO.lowerRadiusLimit) {
            const SO = DO.lowerRadiusLimit ?? 0;
            DO.radius - (this._zoomToMouseRadiusOffset + OO * TO) / MO < SO && (OO = ((DO.radius - SO) * MO - this._zoomToMouseRadiusOffset) / TO)
          }
          if (DO.upperRadiusLimit) {
            const SO = DO.upperRadiusLimit ?? 0;
            DO.radius - (this._zoomToMouseRadiusOffset + OO * TO) / MO > SO && (OO = ((DO.radius - SO) * MO - this._zoomToMouseRadiusOffset) / TO)
          }
          const SO = OO / MO / DO.radius,
            HO = this._getPosition(),
            IO = uO.i.rK[6];
          HO.subtractToRef(DO.target, IO), IO.scaleInPlace(SO), IO.scaleInPlace(MO), IO.scaleInPlace(TO), this._inertialPanning.addInPlace(IO), this._zoomToMouseRadiusOffset += OO * TO
        }
        _zeroIfClose(OO) {
          Math.abs(OO.x) < zO.b && (OO.x = 0), Math.abs(OO.y) < zO.b && (OO.y = 0), Math.abs(OO.z) < zO.b && (OO.z = 0)
        }
      }, (() => {
        const uO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DO = [(0, HO.J)()], MO = [(0, HO.J)()], TO = [(0, HO.J)()], (0, SO.j)(null, null, DO, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelPrecision" in OO,
            get: OO => OO.wheelPrecision,
            set: (OO, DO) => {
              OO.wheelPrecision = DO
            }
          },
          metadata: uO
        }, IO, aO), (0, SO.j)(null, null, MO, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: OO => "zoomToMouseLocation" in OO,
            get: OO => OO.zoomToMouseLocation,
            set: (OO, DO) => {
              OO.zoomToMouseLocation = DO
            }
          },
          metadata: uO
        }, QO, gO), (0, SO.j)(null, null, TO, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: OO => "wheelDeltaPercentage" in OO,
            get: OO => OO.wheelDeltaPercentage,
            set: (OO, DO) => {
              OO.wheelDeltaPercentage = DO
            }
          },
          metadata: uO
        }, EO, PO), uO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uO
        })
      })(), OO
    })();
    ZO.b.ArcRotateCameraMouseWheelInput = iO;
    var YO, WO, fO = MO(43074);
    class NO extends ZO.e {
      constructor(OO) {
        super(OO)
      }
      addMouseWheel() {
        return this.add(new iO), this
      }
      addPointers() {
        return this.add(new AO), this
      }
      addKeyboard() {
        return this.add(new jO), this
      }
    }(YO = NO.prototype).addVRDeviceOrientation ?? (YO.addVRDeviceOrientation = (0, fO.h)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (WO = NO.prototype).addGamepad ?? (WO.addGamepad = (0, fO.h)("ArcRotateCameraInputsManager", "addGamepad"));
    var lO = MO(43214),
      dO = MO(43486),
      qO = MO(43491);
    class hO extends dO.c {
      constructor(OO, DO, MO) {
        super(OO, DO, MO), this.input = new qO.b({
          pan: (OO, DO) => {
            this.panAccumulatedPixels.x += OO, this.panAccumulatedPixels.y += DO
          },
          rotate: (OO, DO) => {
            this.rotationAccumulatedPixels.x += OO, this.rotationAccumulatedPixels.y += DO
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

    function rO(OO, DO) {
      return isNaN(OO) ? DO : OO
    }
    let cO = (() => {
        var OO;
        let DO, MO, TO, aO, LO, gO, PO, xO, ZO, UO, sO, AO, RO, jO, eO, yO, iO, YO, WO, fO, lO, dO, qO, cO, JO, BO, mO, FO, tO = CO.d,
          oO = [],
          vO = [],
          VO = [],
          bO = [],
          GO = [],
          nO = [],
          OD = [],
          DD = [],
          MD = [],
          TD = [],
          SD = [],
          HD = [],
          ID = [],
          uD = [],
          kD = [],
          aD = [],
          QD = [],
          LD = [],
          gD = [],
          zD = [],
          ED = [],
          PD = [],
          xD = [],
          XD = [],
          pD = [],
          wD = [],
          CD = [],
          ZD = [],
          KD = [],
          UD = [],
          sD = [],
          AD = [],
          RD = [],
          jD = [],
          eD = [],
          yD = [],
          iD = [],
          YD = [],
          WD = [],
          fD = [],
          ND = [],
          lD = [],
          dD = [],
          qD = [],
          hD = [],
          rD = [],
          cD = [];
        return OO = class extends tO {
          get target() {
            return this.NL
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
            this._upToYMatrix || (this._yToUpMatrix = new uO.d, this._upToYMatrix = new uO.d, this._upVector = uO.p.Zero()), OO.normalize(), this._upVector.lF(OO), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            uO.d.RotationAlignToRef(uO.p.UpReadOnly, this._upVector, this._yToUpMatrix), uO.d.RotationAlignToRef(this._upVector, uO.p.UpReadOnly, this._upToYMatrix)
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
            const DO = this.inputs.attached.pointers;
            DO && (DO.angularSensibilityX = OO)
          }
          get angularSensibilityY() {
            const OO = this.inputs.attached.pointers;
            return OO ? OO.angularSensibilityY : 0
          }
          set angularSensibilityY(OO) {
            const DO = this.inputs.attached.pointers;
            DO && (DO.angularSensibilityY = OO)
          }
          get pinchPrecision() {
            const OO = this.inputs.attached.pointers;
            return OO ? OO.pinchPrecision : 0
          }
          set pinchPrecision(OO) {
            const DO = this.inputs.attached.pointers;
            DO && (DO.pinchPrecision = OO)
          }
          get pinchDeltaPercentage() {
            const OO = this.inputs.attached.pointers;
            return OO ? OO.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(OO) {
            const DO = this.inputs.attached.pointers;
            DO && (DO.pinchDeltaPercentage = OO)
          }
          get useNaturalPinchZoom() {
            const OO = this.inputs.attached.pointers;
            return !!OO && OO.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(OO) {
            const DO = this.inputs.attached.pointers;
            DO && (DO.useNaturalPinchZoom = OO)
          }
          get panningSensibility() {
            const OO = this.inputs.attached.pointers;
            return OO ? OO.panningSensibility : 0
          }
          set panningSensibility(OO) {
            const DO = this.inputs.attached.pointers;
            DO && (DO.panningSensibility = OO)
          }
          get keysUp() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysUp : []
          }
          set keysUp(OO) {
            const DO = this.inputs.attached.keyboard;
            DO && (DO.keysUp = OO)
          }
          get keysDown() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysDown : []
          }
          set keysDown(OO) {
            const DO = this.inputs.attached.keyboard;
            DO && (DO.keysDown = OO)
          }
          get keysLeft() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysLeft : []
          }
          set keysLeft(OO) {
            const DO = this.inputs.attached.keyboard;
            DO && (DO.keysLeft = OO)
          }
          get keysRight() {
            const OO = this.inputs.attached.keyboard;
            return OO ? OO.keysRight : []
          }
          set keysRight(OO) {
            const DO = this.inputs.attached.keyboard;
            DO && (DO.keysRight = OO)
          }
          get wheelPrecision() {
            const OO = this.inputs.attached.mousewheel;
            return OO ? OO.wheelPrecision : 0
          }
          set wheelPrecision(OO) {
            const DO = this.inputs.attached.mousewheel;
            DO && (DO.wheelPrecision = OO)
          }
          get zoomToMouseLocation() {
            const OO = this.inputs.attached.mousewheel;
            return !!OO && OO.zoomToMouseLocation
          }
          set zoomToMouseLocation(OO) {
            const DO = this.inputs.attached.mousewheel;
            DO && (DO.zoomToMouseLocation = OO)
          }
          get wheelDeltaPercentage() {
            const OO = this.inputs.attached.mousewheel;
            return OO ? OO.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(OO) {
            const DO = this.inputs.attached.mousewheel;
            DO && (DO.wheelDeltaPercentage = OO)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(OO) {
            this._useCtrlForPanningInternal = OO;
            const DO = this.movement.input,
              MO = DO.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !OO && MO ? DO.inputMap.splice(DO.inputMap.indexOf(MO), 1) : OO && !MO && DO.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const TO = DO.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !OO && TO ? DO.inputMap.splice(DO.inputMap.indexOf(TO), 1) : OO && !TO && DO.addEntry({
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
            const DO = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            DO && (DO.button = OO)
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
            OO !== this.useBouncingBehavior && (OO ? (this._bouncingBehavior = new XO, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(OO) {
            OO !== this.useFramingBehavior && (OO ? (this._framingBehavior = new pO, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(OO) {
            OO !== this.useAutoRotationBehavior && (OO ? (this._autoRotationBehavior = new EO, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(OO, DO, MO, TO, HO, kO) {
            var aO;
            let QO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(OO, uO.p.Zero(), kO, QO), aO = this, this.alpha = ((0, SO.m)(this, oO), (0, SO.m)(this, vO, void 0)), this.beta = ((0, SO.m)(this, VO), (0, SO.m)(this, bO, void 0)), this.radius = ((0, SO.m)(this, GO), (0, SO.m)(this, nO, void 0)), this.overrideCloneAlphaBetaRadius = ((0, SO.m)(this, OD), (0, SO.m)(this, DD, void 0)), this.NL = ((0, SO.m)(this, MD), (0, SO.m)(this, TD, void 0)), this._targetHost = ((0, SO.m)(this, SD), (0, SO.m)(this, HD, void 0)), this._upToYMatrix = (0, SO.m)(this, ID), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, SO.m)(this, uD, null), this.upperAlphaLimit = ((0, SO.m)(this, kD), (0, SO.m)(this, aD, null)), this.lowerBetaLimit = ((0, SO.m)(this, QD), (0, SO.m)(this, LD, .01)), this.upperBetaLimit = ((0, SO.m)(this, gD), (0, SO.m)(this, zD, Math.PI - .01)), this.lowerRadiusLimit = ((0, SO.m)(this, ED), (0, SO.m)(this, PD, null)), this.upperRadiusLimit = ((0, SO.m)(this, xD), (0, SO.m)(this, XD, null)), this.lowerTargetYLimit = ((0, SO.m)(this, pD), (0, SO.m)(this, wD, -1 / 0)), this.inertialPanningX = ((0, SO.m)(this, CD), (0, SO.m)(this, ZD, 0)), this.inertialPanningY = ((0, SO.m)(this, KD), (0, SO.m)(this, UD, 0)), this.pinchToPanMaxDistance = ((0, SO.m)(this, sD), (0, SO.m)(this, AD, 20)), this.panningDistanceLimit = ((0, SO.m)(this, RD), (0, SO.m)(this, jD, null)), this.panningOriginTarget = ((0, SO.m)(this, eD), (0, SO.m)(this, yD, uO.p.Zero())), this._panningInertia = ((0, SO.m)(this, iD), .9), this._inertia = .9, this.zoomOnFactor = (0, SO.m)(this, YD, 1), this.targetScreenOffset = ((0, SO.m)(this, WD), (0, SO.m)(this, fD, uO.m.Zero())), this.allowUpsideDown = ((0, SO.m)(this, ND), (0, SO.m)(this, lD, !0)), this.useInputToRestoreState = ((0, SO.m)(this, dD), (0, SO.m)(this, qD, !0)), this.restoreStateInterpolationFactor = ((0, SO.m)(this, hD), (0, SO.m)(this, rD, 0)), this._currentInterpolationFactor = ((0, SO.m)(this, cD), 0), this._viewMatrix = new uO.d, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new uO.p(1, 1, 0), this._transformedDirection = new uO.p, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new IO.b, this.checkCollisions = !1, this.collisionRadius = new uO.p(.5, .5, .5), this._previousPosition = uO.p.Zero(), this._collisionVelocity = uO.p.Zero(), this._newPosition = uO.p.Zero(), this._computationVector = uO.p.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new uO.p(NaN, NaN, NaN), this._goalTargetScreenOffset = new uO.m(NaN, NaN), this._onCollisionPositionChange = function(OO, DO) {
              let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              MO ? (aO.setPosition(DO), aO.ZE && aO.ZE(MO)) : aO._previousPosition.lF(aO._position);
              const TO = Math.cos(aO.alpha),
                SO = Math.sin(aO.alpha),
                HO = Math.cos(aO.beta);
              let IO = Math.sin(aO.beta);
              0 === IO && (IO = 1e-4);
              const uO = aO._getTargetPosition();
              aO._computationVector.EMO(aO.radius * TO * IO, aO.radius * HO, aO.radius * SO * IO), uO.addToRef(aO._computationVector, aO._newPosition), aO._position.lF(aO._newPosition);
              let kO = aO.upVector;
              aO.allowUpsideDown && aO.beta < 0 && (kO = kO.clone(), kO = kO.Tz()), aO._computeViewMatrix(aO._position, uO, kO), aO._viewMatrix.addAtIndex(12, aO.targetScreenOffset.x), aO._viewMatrix.addAtIndex(13, aO.targetScreenOffset.y), aO._collisionTriggered = !1
            }, this.NL = uO.p.Zero(), HO && this.setTarget(HO), this.alpha = DO, this.beta = MO, this.radius = TO, this.getViewMatrix(), this.inputs = new NO(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new hO(this.iG(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.NL = new uO.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = uO.m.Zero()
          }
          _updateCache(OO) {
            OO || super._updateCache(), this._cache.NL.lF(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.lF(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const OO = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? OO.addToRef(this._targetBoundingCenter, this.NL) : this.NL.lF(OO)
            }
            const OO = this._getLockedTargetPosition();
            return OO || this.NL
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > zO.b && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              HO = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != HO ? this._currentInterpolationFactor = HO : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = rO(OO, this._goalAlpha), this._goalBeta = rO(DO, this._goalBeta), this._goalRadius = rO(MO, this._goalRadius), this._goalTarget.set(rO(TO.x, this._goalTarget.x), rO(TO.y, this._goalTarget.y), rO(TO.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(rO(SO.x, this._goalTargetScreenOffset.x), rO(SO.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, kO.e)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, kO.e)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, kO.e)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, kO.e)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.NL.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(OO, DO) {
            let MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const SO = arguments;
            DO = KO.f.BackCompatCameraNoPreventDefault(SO), this._useCtrlForPanning = MO, this._panningMouseButton = TO, "boolean" === typeof SO[0] && (SO.length > 1 && (this._useCtrlForPanning = SO[1]), SO.length > 2 && (this._panningMouseButton = SO[2])), this.inputs.attachElement(DO), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(OO, DO, MO) {
            const TO = this.invertRotation ? -1 : 1;
            let SO = OO * this._calculateHandednessMultiplier();
            this.beta < 0 && (SO *= -1), this.alpha += SO * TO, this.beta += DO * TO, this.radius -= MO
          }
          _applyPanDelta(OO, DO) {
            const MO = uO.i.rK[0].EMO(OO, DO, DO);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), MO.multiplyInPlace(this.panningAxis), uO.p.TransformNormalToRef(MO, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const OO = this.upVector,
                DO = uO.p.CrossToRef(this._transformedDirection, OO, this._transformedDirection);
              uO.p.CrossToRef(OO, DO, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.NL);
                uO.p.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.NL.lF(this._transformedDirection)
              } else {
                if (this.parent) {
                  const OO = uO.i.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(OO), OO.transposeToRef(OO), uO.p.TransformCoordinatesToRef(this._transformedDirection, OO, this._transformedDirection)
                }
                this.NL.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let OO = !1;
            this.movement.computeCurrentFrameDeltas();
            const DO = this.movement.rotationDeltaCurrentFrame,
              MO = this.movement.zoomDeltaCurrentFrame,
              TO = this.movement.panDeltaCurrentFrame;
            if (0 === DO.x && 0 === DO.y && 0 === MO && 0 === TO.x && 0 === TO.y || (OO = !0, 0 === DO.x && 0 === DO.y && 0 === MO || this._applyRotationAndZoomDelta(DO.x, DO.y, MO), 0 === TO.x && 0 === TO.y || this._applyPanDelta(TO.x, TO.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), OO = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const DO = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < DO && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < DO && (this.inertialPanningY = 0), OO = !0
            }
            if (OO) this.stopInterpolation();
            else if (this._isInterpolating) {
              let OO = !1;
              const DO = this._scene.Dp().getDeltaTime() / 1e3,
                MO = 1 - Math.pow(2, -DO / this._currentInterpolationFactor),
                TO = rO(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const DO = uO.i.rK[0].set(rO(this._goalTarget.x, this.NL.x), rO(this._goalTarget.y, this.NL.y), rO(this._goalTarget.z, this.NL.z));
                uO.p.LerpToRef(this.target, DO, MO, this.NL), 10 * uO.p.Distance(this.target, DO) / TO < zO.b ? (this._goalTarget.set(NaN, NaN, NaN), this.target.lF(DO), this.setTarget(this.target, !1, !0, !0)) : OO = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const DO = uO.g.RotationAlphaBetaGammaToRef(rO(this._goalAlpha, this.alpha), rO(this._goalBeta, this.beta), 0, uO.i.Quaternion[0]),
                  TO = uO.g.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, uO.i.Quaternion[1]),
                  SO = uO.g.SlerpToRef(TO, DO, MO, uO.i.Quaternion[2]);
                SO.normalize();
                const HO = SO.toAlphaBetaGammaToRef(uO.i.rK[0]);
                if (this.alpha = HO.x, this.beta = HO.y, SO.isApprox(DO, zO.b / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const OO = DO.toAlphaBetaGammaToRef(uO.i.rK[0]);
                  this.alpha = OO.x, this.beta = OO.y
                } else OO = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (TO - this.radius) * MO, Math.abs(TO / this.radius - 1) < zO.b ? (this._goalRadius = NaN, this.radius = TO) : OO = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const DO = uO.i.Vector2[0].set(rO(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), rO(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                uO.m.LerpToRef(this.targetScreenOffset, DO, MO, this.targetScreenOffset), uO.m.Distance(this.targetScreenOffset, DO) < zO.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.lF(DO)) : OO = !0
              }
              this._isInterpolating = OO
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || uO.p.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const OO = this.alpha;
            var DO, MO;
            this.alpha = function(OO) {
              let DO = Math.PI / 2;
              return 0 === OO.x && 0 === OO.z || (DO = Math.acos(OO.x / Math.sqrt(Math.pow(OO.x, 2) + Math.pow(OO.z, 2)))), OO.z < 0 && (DO = 2 * Math.PI - DO), DO
            }(this._computationVector), this.beta = (DO = this._computationVector.y, MO = this.radius, Math.acos(DO / MO));
            const TO = Math.round((OO - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * TO * Math.PI, this._checkLimits()
          }
          setPosition(OO) {
            this._position.equals(OO) || (this._position.lF(OO), this.rebuildAnglesAndRadius())
          }
          setTarget(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (TO = this.overrideCloneAlphaBetaRadius ?? TO, OO.computeWorldMatrix) DO && OO.YG ? this._targetBoundingCenter = OO.YG().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, OO.computeWorldMatrix(), this._targetHost = OO, this.NL = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const DO = OO,
                TO = this._getTargetPosition();
              if (TO && !MO && TO.equals(DO)) return;
              this._targetHost = null, this.NL = DO, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            TO || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const OO = Math.cos(this.alpha),
              DO = Math.sin(this.alpha),
              MO = Math.cos(this.beta);
            let TO = Math.sin(this.beta);
            0 === TO && (TO = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const SO = this._getTargetPosition();
            if (this._computationVector.EMO(this.radius * OO * TO, this.radius * MO, this.radius * DO * TO), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || uO.p.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), SO.addToRef(this._computationVector, this._newPosition), this.iG().collisionsEnabled && this.checkCollisions) {
              const OO = this.iG().collisionCoordinator;
              this._collider || (this._collider = OO.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, OO.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.lF(this._newPosition);
              let OO = this.upVector;
              this.allowUpsideDown && TO < 0 && (OO = OO.Tz()), this._computeViewMatrix(this._position, SO, OO), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.lF(SO), this._viewMatrix
          }
          zoomOn(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            OO = OO || this.iG().meshes;
            const MO = QO.d.MinMax(OO);
            let TO = this._calculateLowerRadiusFromModelBoundingSphere(MO.min, MO.max);
            if (TO = Math.max(Math.min(TO, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = TO * this.zoomOnFactor, this.mode === wO.b.ORTHOGRAPHIC_CAMERA) {
              const OO = this.iG().Dp().getAspectRatio(this),
                DO = TO * this.zoomOnFactor / 2;
              this.orthoLeft = -DO * OO, this.orthoRight = DO * OO, this.orthoBottom = -DO, this.orthoTop = DO
            }
            this.focusOn({
              min: MO.min,
              max: MO.max,
              distance: TO
            }, DO)
          }
          focusOn(OO) {
            let DO, MO, TO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === OO.min) {
              const TO = OO || this.iG().meshes;
              DO = QO.d.MinMax(TO), MO = uO.p.Distance(DO.min, DO.max)
            } else {
              DO = OO, MO = OO.distance
            }
            this.NL = QO.d.Center(DO), TO || (this.maxZ = 2 * MO)
          }
          createRigCamera(DO, MO) {
            let TO = 0;
            switch (this.cameraRigMode) {
              case wO.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case wO.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case wO.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case wO.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case wO.b.RIG_MODE_VR:
                TO = this._cameraRigParams.stereoHalfAngle * (0 === MO ? 1 : -1);
                break;
              case wO.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                TO = this._cameraRigParams.stereoHalfAngle * (0 === MO ? -1 : 1)
            }
            const SO = new OO(DO, this.alpha + TO, this.beta, this.radius, this.NL, this.iG());
            return SO._cameraRigParams = {}, SO.isRigCamera = !0, SO.rigParent = this, SO.upVector = this.upVector, SO.mode = this.mode, SO.orthoLeft = this.orthoLeft, SO.orthoRight = this.orthoRight, SO.orthoBottom = this.orthoBottom, SO.orthoTop = this.orthoTop, SO
          }
          _updateRigCameras() {
            const OO = this._rigCameras[0],
              DO = this._rigCameras[1];
            switch (OO.beta = DO.beta = this.beta, this.cameraRigMode) {
              case wO.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case wO.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case wO.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case wO.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case wO.b.RIG_MODE_VR:
                OO.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, DO.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case wO.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                OO.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, DO.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(OO, DO) {
            let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const TO = uO.p.Distance(OO, DO),
              SO = this.iG().Dp().getAspectRatio(this),
              HO = Math.tan(this.fov / 2),
              IO = HO * SO,
              kO = .5 * TO * MO,
              aO = kO * Math.sqrt(1 + 1 / (IO * IO)),
              QO = kO * Math.sqrt(1 + 1 / (HO * HO));
            return Math.max(aO, QO)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const IO = "function" === typeof Symbol && Symbol.metadata ? Object.create(tO[Symbol.metadata] ?? null) : void 0;
          DO = [(0, HO.J)()], MO = [(0, HO.J)()], TO = [(0, HO.J)()], aO = [(0, HO.J)()], LO = [(0, HO.I)("target")], gO = [(0, HO.v)("targetHost")], PO = [(0, HO.J)()], xO = [(0, HO.J)()], ZO = [(0, HO.J)()], UO = [(0, HO.J)()], sO = [(0, HO.J)()], AO = [(0, HO.J)()], RO = [(0, HO.J)()], jO = [(0, HO.J)()], eO = [(0, HO.J)()], yO = [(0, HO.J)()], iO = [(0, HO.J)()], YO = [(0, HO.J)()], WO = [(0, HO.J)()], fO = [(0, HO.J)()], lO = [(0, HO.I)()], dO = [(0, HO.J)()], qO = [(0, HO.J)()], cO = [(0, HO.J)()], JO = [(0, HO.E)()], BO = [(0, HO.J)()], mO = [(0, HO.J)()], FO = [(0, HO.J)()], (0, SO.j)(OO, null, PO, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: OO => "inertialAlphaOffset" in OO,
              get: OO => OO.inertialAlphaOffset
            },
            metadata: IO
          }, null, oO), (0, SO.j)(OO, null, xO, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: OO => "inertialBetaOffset" in OO,
              get: OO => OO.inertialBetaOffset
            },
            metadata: IO
          }, null, oO), (0, SO.j)(OO, null, ZO, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: OO => "inertialRadiusOffset" in OO,
              get: OO => OO.inertialRadiusOffset
            },
            metadata: IO
          }, null, oO), (0, SO.j)(OO, null, dO, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: OO => "panningInertia" in OO,
              get: OO => OO.panningInertia
            },
            metadata: IO
          }, null, oO), (0, SO.j)(OO, null, qO, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: OO => "zoomToMouseLocation" in OO,
              get: OO => OO.zoomToMouseLocation
            },
            metadata: IO
          }, null, oO), (0, SO.j)(null, null, DO, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: OO => "alpha" in OO,
              get: OO => OO.alpha,
              set: (OO, DO) => {
                OO.alpha = DO
              }
            },
            metadata: IO
          }, vO, VO), (0, SO.j)(null, null, MO, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: OO => "beta" in OO,
              get: OO => OO.beta,
              set: (OO, DO) => {
                OO.beta = DO
              }
            },
            metadata: IO
          }, bO, GO), (0, SO.j)(null, null, TO, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: OO => "radius" in OO,
              get: OO => OO.radius,
              set: (OO, DO) => {
                OO.radius = DO
              }
            },
            metadata: IO
          }, nO, OD), (0, SO.j)(null, null, aO, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: OO => "overrideCloneAlphaBetaRadius" in OO,
              get: OO => OO.overrideCloneAlphaBetaRadius,
              set: (OO, DO) => {
                OO.overrideCloneAlphaBetaRadius = DO
              }
            },
            metadata: IO
          }, DD, MD), (0, SO.j)(null, null, LO, {
            kind: "field",
            name: "NL",
            static: !1,
            private: !1,
            access: {
              has: OO => "NL" in OO,
              get: OO => OO.NL,
              set: (OO, DO) => {
                OO.NL = DO
              }
            },
            metadata: IO
          }, TD, SD), (0, SO.j)(null, null, gO, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: OO => "_targetHost" in OO,
              get: OO => OO._targetHost,
              set: (OO, DO) => {
                OO._targetHost = DO
              }
            },
            metadata: IO
          }, HD, ID), (0, SO.j)(null, null, UO, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "lowerAlphaLimit" in OO,
              get: OO => OO.lowerAlphaLimit,
              set: (OO, DO) => {
                OO.lowerAlphaLimit = DO
              }
            },
            metadata: IO
          }, uD, kD), (0, SO.j)(null, null, sO, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "upperAlphaLimit" in OO,
              get: OO => OO.upperAlphaLimit,
              set: (OO, DO) => {
                OO.upperAlphaLimit = DO
              }
            },
            metadata: IO
          }, aD, QD), (0, SO.j)(null, null, AO, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "lowerBetaLimit" in OO,
              get: OO => OO.lowerBetaLimit,
              set: (OO, DO) => {
                OO.lowerBetaLimit = DO
              }
            },
            metadata: IO
          }, LD, gD), (0, SO.j)(null, null, RO, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "upperBetaLimit" in OO,
              get: OO => OO.upperBetaLimit,
              set: (OO, DO) => {
                OO.upperBetaLimit = DO
              }
            },
            metadata: IO
          }, zD, ED), (0, SO.j)(null, null, jO, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "lowerRadiusLimit" in OO,
              get: OO => OO.lowerRadiusLimit,
              set: (OO, DO) => {
                OO.lowerRadiusLimit = DO
              }
            },
            metadata: IO
          }, PD, xD), (0, SO.j)(null, null, eO, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "upperRadiusLimit" in OO,
              get: OO => OO.upperRadiusLimit,
              set: (OO, DO) => {
                OO.upperRadiusLimit = DO
              }
            },
            metadata: IO
          }, XD, pD), (0, SO.j)(null, null, yO, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "lowerTargetYLimit" in OO,
              get: OO => OO.lowerTargetYLimit,
              set: (OO, DO) => {
                OO.lowerTargetYLimit = DO
              }
            },
            metadata: IO
          }, wD, CD), (0, SO.j)(null, null, iO, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: OO => "inertialPanningX" in OO,
              get: OO => OO.inertialPanningX,
              set: (OO, DO) => {
                OO.inertialPanningX = DO
              }
            },
            metadata: IO
          }, ZD, KD), (0, SO.j)(null, null, YO, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: OO => "inertialPanningY" in OO,
              get: OO => OO.inertialPanningY,
              set: (OO, DO) => {
                OO.inertialPanningY = DO
              }
            },
            metadata: IO
          }, UD, sD), (0, SO.j)(null, null, WO, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: OO => "pinchToPanMaxDistance" in OO,
              get: OO => OO.pinchToPanMaxDistance,
              set: (OO, DO) => {
                OO.pinchToPanMaxDistance = DO
              }
            },
            metadata: IO
          }, AD, RD), (0, SO.j)(null, null, fO, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: OO => "panningDistanceLimit" in OO,
              get: OO => OO.panningDistanceLimit,
              set: (OO, DO) => {
                OO.panningDistanceLimit = DO
              }
            },
            metadata: IO
          }, jD, eD), (0, SO.j)(null, null, lO, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: OO => "panningOriginTarget" in OO,
              get: OO => OO.panningOriginTarget,
              set: (OO, DO) => {
                OO.panningOriginTarget = DO
              }
            },
            metadata: IO
          }, yD, iD), (0, SO.j)(null, null, cO, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: OO => "zoomOnFactor" in OO,
              get: OO => OO.zoomOnFactor,
              set: (OO, DO) => {
                OO.zoomOnFactor = DO
              }
            },
            metadata: IO
          }, YD, WD), (0, SO.j)(null, null, JO, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: OO => "targetScreenOffset" in OO,
              get: OO => OO.targetScreenOffset,
              set: (OO, DO) => {
                OO.targetScreenOffset = DO
              }
            },
            metadata: IO
          }, fD, ND), (0, SO.j)(null, null, BO, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: OO => "allowUpsideDown" in OO,
              get: OO => OO.allowUpsideDown,
              set: (OO, DO) => {
                OO.allowUpsideDown = DO
              }
            },
            metadata: IO
          }, lD, dD), (0, SO.j)(null, null, mO, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: OO => "useInputToRestoreState" in OO,
              get: OO => OO.useInputToRestoreState,
              set: (OO, DO) => {
                OO.useInputToRestoreState = DO
              }
            },
            metadata: IO
          }, qD, hD), (0, SO.j)(null, null, FO, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: OO => "restoreStateInterpolationFactor" in OO,
              get: OO => OO.restoreStateInterpolationFactor,
              set: (OO, DO) => {
                OO.restoreStateInterpolationFactor = DO
              }
            },
            metadata: IO
          }, rD, cD), IO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: IO
          })
        })(), OO
      })(),
      JO = !1;
    JO || (JO = !0, aO.d.AddNodeConstructor("ArcRotateCamera", ((OO, DO) => () => new cO(OO, 0, 0, 1, uO.p.Zero(), DO))), (0, lO.d)("BABYLON.ArcRotateCamera", cO))
  },
  45670: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => wO
    });
    var TO = MO(43223),
      SO = MO(43227),
      HO = MO(43085),
      IO = MO(43183),
      uO = MO(43220),
      kO = MO(45678),
      aO = MO(43214),
      QO = MO(43027),
      LO = MO(43247),
      gO = MO(43022),
      zO = MO(43048),
      EO = MO(43263),
      PO = MO(43232),
      xO = MO(43302);
    var XO = MO(43088);
    let pO = !1;
    let wO = (() => {
        var OO;
        let DO, MO, aO, wO, CO, ZO, KO, UO, sO, AO = uO.e,
          RO = [],
          jO = [],
          eO = [],
          yO = [],
          iO = [],
          YO = [],
          WO = [],
          fO = [],
          NO = [],
          lO = [],
          dO = [],
          qO = [],
          hO = [],
          rO = [],
          cO = [];
        return OO = class extends AO {
          set boundingBoxSize(OO) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(OO)) return;
            this._boundingBoxSize = OO;
            const DO = this.iG();
            DO && DO.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(OO) {
            this._rotationY = OO, this.setReflectionTextureMatrix(IO.d.RotationY(this._rotationY))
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
          constructor(OO, DO) {
            let MO, SO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              HO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              uO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              aO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              LO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              wO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              CO = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              ZO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              KO = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              UO = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              sO = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              AO = arguments.length > 13 ? arguments[13] : void 0,
              JO = arguments.length > 14 ? arguments[14] : void 0;
            super(DO), this._delayedOnLoad = (0, TO.m)(this, RO), this.onLoadObservable = new QO.b, this.url = (0, TO.m)(this, jO, void 0), this.boundingBoxPosition = ((0, TO.m)(this, eO), (0, TO.m)(this, yO, IO.p.Zero())), this._boundingBoxSize = (0, TO.m)(this, iO), this._rotationY = 0, this._files = (0, TO.m)(this, YO, null), this._forcedExtension = ((0, TO.m)(this, WO), (0, TO.m)(this, fO, null)), this._extensions = ((0, TO.m)(this, NO), (0, TO.m)(this, lO, null)), this._textureMatrix = ((0, TO.m)(this, dO), (0, TO.m)(this, qO, void 0)), this._textureMatrixRefraction = ((0, TO.m)(this, hO), (0, TO.m)(this, rO, new IO.d)), this._format = (0, TO.m)(this, cO), this._buffer = null, pO || (pO = !0, XO.d.prototype._partialLoadFile = function(OO, DO, MO, TO) {
              let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(OO, (OO => {
                MO[DO] = OO, MO._internalCount++, 6 === MO._internalCount && TO(MO)
              }), void 0, void 0, !0, ((OO, DO) => {
                SO && OO && SO(OO.status + " " + OO.statusText, DO)
              }))
            }, XO.d.prototype._cascadeLoadFiles = function(OO, DO, MO) {
              let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const SO = [];
              SO._internalCount = 0;
              for (let HO = 0; HO < 6; HO++) this._partialLoadFile(MO[HO], HO, SO, DO, TO)
            }, XO.d.prototype._cascadeLoadImgs = function(OO, DO, MO, TO) {
              let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                HO = arguments.length > 5 ? arguments[5] : void 0;
              const IO = [];
              IO._internalCount = 0;
              for (let uO = 0; uO < 6; uO++) this._partialLoadImg(TO[uO], uO, IO, OO, DO, MO, SO, HO)
            }, XO.d.prototype._partialLoadImg = function(OO, DO, MO, TO, SO, HO) {
              let IO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                uO = arguments.length > 7 ? arguments[7] : void 0;
              const kO = (0, PO.d)();
              (0, EO.p)(OO, (OO => {
                MO[DO] = OO, MO._internalCount++, TO && TO.removePendingData(kO), 6 === MO._internalCount && HO && HO(SO, MO)
              }), ((OO, DO) => {
                TO && TO.removePendingData(kO), IO && IO(OO, DO)
              }), TO ? TO.offlineProvider : null, uO), TO && TO.addPendingData(kO)
            }, XO.d.prototype.createCubeTextureBase = function(OO, DO, MO, TO) {
              let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                IO = arguments.length > 6 ? arguments[6] : void 0,
                uO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                kO = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                aO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                QO = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                LO = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                EO = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                PO = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                XO = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                pO = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const wO = LO || new gO.e(this, 7);
              wO.isCube = !0, wO.url = OO, wO.generateMipMaps = !TO, wO._lodGenerationScale = aO, wO._lodGenerationOffset = QO, wO._useSRGBBuffer = !!XO && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!TO), wO !== LO && (wO.label = OO.substring(0, 60)), this._doNotHandleContextLost || (wO._extension = uO, wO._files = MO, wO._buffer = pO);
              const CO = OO;
              this._transformTextureUrl && !LO && (OO = this._transformTextureUrl(OO));
              const ZO = uO ?? function(OO) {
                  const DO = OO.split("?")[0],
                    MO = DO.lastIndexOf(".");
                  return MO > -1 ? DO.substring(MO).toLowerCase() : ""
                }(OO),
                KO = (0, xO.d)(ZO),
                UO = (OO, DO) => {
                  wO.dispose(), HO ? HO(OO, DO) : OO && zO.e.Warn(OO)
                },
                sO = (HO, LO) => {
                  OO === CO ? HO && UO(HO.status + " " + HO.statusText, LO) : (zO.e.Warn(`Failed to load ${OO}, falling back to the ${CO}`), this.createCubeTextureBase(CO, DO, MO, !!TO, SO, UO, IO, uO, kO, aO, QO, wO, EO, PO, XO, pO))
                };
              if (KO) KO.then((TO => {
                const HO = OO => {
                  EO && EO(wO, OO), TO.loadCubeData(OO, wO, kO, SO, ((OO, DO) => {
                    UO(OO, DO)
                  }))
                };
                pO ? HO(pO) : MO && 6 === MO.length ? TO.supportCascades ? this._cascadeLoadFiles(DO, (OO => HO(OO.map((OO => new Uint8Array(OO))))), MO, UO) : UO("Textures type does not support cascades.") : this._loadFile(OO, (OO => HO(new Uint8Array(OO))), void 0, DO ? DO.offlineProvider || null : void 0, !0, sO)
              }));
              else {
                if (!MO || 0 === MO.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(DO, wO, ((OO, DO) => {
                  PO && PO(OO, DO)
                }), MO, UO)
              }
              return this._internalTexturesCache.push(wO), wO
            }), this.name = OO, this.url = OO, this._noMipmap = HO, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = IO.d.Identity(), this.coordinatesMode = kO.g.CUBIC_MODE;
            let BO = null;
            null === SO || Array.isArray(SO) ? (this._noMipmap = HO, this._format = wO, this._createPolynomials = KO, MO = SO, this._loaderOptions = AO, this._useSRGBBuffer = JO, this._lodScale = UO, this._lodOffset = sO) : (MO = SO.extensions ?? null, this._noMipmap = SO.noMipmap ?? !1, uO = SO.files ?? null, BO = SO.buffer ?? null, this._format = SO.format ?? 5, CO = SO.prefiltered ?? !1, ZO = SO.forcedExtension ?? null, this._createPolynomials = SO.createPolynomials ?? !1, this._lodScale = SO.lodScale ?? .8, this._lodOffset = SO.lodOffset ?? 0, this._loaderOptions = SO.loaderOptions, this._useSRGBBuffer = SO.useSRGBBuffer, this._sphericalPolynomialTargetSize = SO.sphericalPolynomialTargetSize ?? 0, aO = SO.onLoad ?? null, LO = SO.onError ?? null), (OO || uO) && this.updateURL(OO, ZO, aO, CO, LO, MO, this.iG()?.useDelayedTextureLoading, uO, BO)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              IO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              uO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              kO = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = OO), this.url = OO, DO && (this._forcedExtension = DO);
            const aO = OO.lastIndexOf("."),
              QO = DO || (aO > -1 ? OO.substring(aO).toLowerCase() : ""),
              LO = 0 === QO.indexOf(".dds"),
              gO = 0 === QO.indexOf(".env"),
              zO = 0 === QO.indexOf(".basis");
            if (gO ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = TO, TO && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), uO) this._files = uO;
            else if (zO || gO || LO || HO || (HO = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, HO) {
              for (let DO = 0; DO < HO.length; DO++) this._files.push(OO + HO[DO]);
              this._extensions = HO
            }
            this._buffer = kO, IO ? (this.delayLoadState = 4, this._delayedOnLoad = MO, this._delayedOnError = SO) : this._loadTexture(MO, SO)
          }
          delayLoad(OO) {
            4 === this.delayLoadState && (OO && (this._forcedExtension = OO), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(OO) {
            if (OO.updateFlag === this._textureMatrix.updateFlag) return;
            if (OO.isIdentity() !== this._textureMatrix.isIdentity() && this.iG()?.markAllMaterialsAsDirty(1, (OO => -1 !== OO.getActiveTextures().indexOf(this))), this._textureMatrix = OO, !this.iG()?.useRightHandedSystem) return;
            const DO = IO.i.rK[0],
              MO = IO.i.Quaternion[0],
              TO = IO.i.rK[1];
            this._textureMatrix.decompose(DO, MO, TO), MO.z *= -1, MO.w *= -1, IO.d.ComposeToRef(DO, MO, TO, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.iG()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const MO = this.iG(),
              TO = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const SO = () => {
                this.onLoadObservable.notifyObservers(this), TO && (TO.dispose(), this.iG()?.markAllMaterialsAsDirty(1)), OO && OO()
              },
              IO = (OO, MO) => {
                this._loadingError = !0, this._errorObject = {
                  message: OO,
                  exception: MO
                }, DO && DO(OO, MO), kO.g.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? HO.e.SetImmediate((() => SO())) : this._texture.onLoadedObservable.add((() => SO())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, MO, this._lodScale, this._lodOffset, OO, IO, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, MO, this._files, this._noMipmap, OO, IO, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let DO = 0;
            const MO = this.irradianceTexture,
              TO = LO.d.Clone((() => {
                const MO = new OO(this.url, this.iG() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return DO = MO.uniqueId, MO
              }), this);
            return TO.uniqueId = DO, MO && !this.irradianceTexture && (this.irradianceTexture = MO), TO
          }
        }, (() => {
          const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(AO[Symbol.metadata] ?? null) : void 0;
          DO = [(0, SO.J)()], MO = [(0, SO.I)()], aO = [(0, SO.I)()], wO = [(0, SO.J)("rotationY")], CO = [(0, SO.J)("files")], ZO = [(0, SO.J)("forcedExtension")], KO = [(0, SO.J)("extensions")], UO = [(0, SO.t)("textureMatrix")], sO = [(0, SO.t)("textureMatrixRefraction")], (0, TO.j)(OO, null, aO, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: OO => "boundingBoxSize" in OO,
              get: OO => OO.boundingBoxSize
            },
            metadata: HO
          }, null, RO), (0, TO.j)(OO, null, wO, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: OO => "rotationY" in OO,
              set: (OO, DO) => {
                OO.rotationY = DO
              }
            },
            metadata: HO
          }, null, RO), (0, TO.j)(null, null, DO, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: OO => "url" in OO,
              get: OO => OO.url,
              set: (OO, DO) => {
                OO.url = DO
              }
            },
            metadata: HO
          }, jO, eO), (0, TO.j)(null, null, MO, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: OO => "boundingBoxPosition" in OO,
              get: OO => OO.boundingBoxPosition,
              set: (OO, DO) => {
                OO.boundingBoxPosition = DO
              }
            },
            metadata: HO
          }, yO, iO), (0, TO.j)(null, null, CO, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: OO => "_files" in OO,
              get: OO => OO._files,
              set: (OO, DO) => {
                OO._files = DO
              }
            },
            metadata: HO
          }, YO, WO), (0, TO.j)(null, null, ZO, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: OO => "_forcedExtension" in OO,
              get: OO => OO._forcedExtension,
              set: (OO, DO) => {
                OO._forcedExtension = DO
              }
            },
            metadata: HO
          }, fO, NO), (0, TO.j)(null, null, KO, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: OO => "_extensions" in OO,
              get: OO => OO._extensions,
              set: (OO, DO) => {
                OO._extensions = DO
              }
            },
            metadata: HO
          }, lO, dO), (0, TO.j)(null, null, UO, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: OO => "_textureMatrix" in OO,
              get: OO => OO._textureMatrix,
              set: (OO, DO) => {
                OO._textureMatrix = DO
              }
            },
            metadata: HO
          }, qO, hO), (0, TO.j)(null, null, sO, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: OO => "_textureMatrixRefraction" in OO,
              get: OO => OO._textureMatrixRefraction,
              set: (OO, DO) => {
                OO._textureMatrixRefraction = DO
              }
            },
            metadata: HO
          }, rO, cO), HO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: HO
          })
        })(), OO
      })(),
      CO = !1;

    function ZO(OO, DO, MO) {
      let TO = "";
      for (const SO of OO) TO += SO;
      return new wO(TO, DO, null, MO, OO)
    }

    function KO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        TO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const SO = DO.useDelayedTextureLoading;
      DO.useDelayedTextureLoading = !1;
      const HO = new wO(OO, DO, null, !1, null, null, null, void 0, !0, MO, TO);
      return DO.useDelayedTextureLoading = SO, HO
    }

    function UO(OO, DO, MO) {
      const TO = LO.d.Parse((() => {
        let TO = !1;
        return OO.prefiltered && (TO = OO.prefiltered), new wO(MO + (OO.url ?? OO.name), DO, OO.extensions, !1, OO.files || null, null, null, void 0, TO, OO.forcedExtension)
      }), OO, DO);
      if (OO.boundingBoxPosition && (TO.boundingBoxPosition = IO.p.FromArray(OO.boundingBoxPosition)), OO.boundingBoxSize && (TO.boundingBoxSize = IO.p.FromArray(OO.boundingBoxSize)), OO.animations)
        for (let SO = 0; SO < OO.animations.length; SO++) {
          const DO = OO.animations[SO],
            MO = (0, aO.b)("BABYLON.Animation");
          MO && TO.animations.push(MO.Parse(DO))
        }
      return TO
    }
    CO || (CO = !0, wO.CreateFromImages = ZO, wO.CreateFromPrefilteredData = KO, wO.Parse = UO, kO.g._CubeTextureParser = UO, (0, aO.d)("BABYLON.CubeTexture", wO))
  },
  45717: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => aO
    });
    var TO = MO(43048),
      SO = MO(45678),
      HO = MO(43122),
      IO = MO(43037),
      uO = MO(43022);
    let kO = !1;
    class aO extends SO.g {
      constructor(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          QO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          LO = arguments.length > 6 ? arguments[6] : void 0;
        const gO = !MO || MO._isScene;
        super(null, gO ? MO : MO?.TO, gO ? !TO : MO, LO, aO, void 0, void 0, void 0, void 0, QO), kO || (kO = !0, IO.ThinEngine.prototype.createDynamicTexture = function(OO, DO, MO, TO) {
          const SO = new uO.e(this, 4);
          return SO.baseWidth = OO, SO.baseHeight = DO, MO && (OO = this.needPOTTextures ? (0, HO.g)(OO, this._caps.maxTextureSize) : OO, DO = this.needPOTTextures ? (0, HO.g)(DO, this._caps.maxTextureSize) : DO), SO.width = OO, SO.height = DO, SO.isReady = !1, SO.generateMipMaps = MO, SO.samplingMode = TO, this.updateTextureSamplingMode(TO, SO), this._internalTexturesCache.push(SO), SO
        }, IO.ThinEngine.prototype.updateDynamicTexture = function(OO, DO, MO) {
          let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            SO = arguments.length > 4 ? arguments[4] : void 0,
            HO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!OO) return;
          const IO = this._gl,
            uO = IO.TEXTURE_2D,
            kO = this._bindTextureDirectly(uO, OO, !0, HO);
          this._unpackFlipY(void 0 === MO ? OO.invertY : MO), TO && IO.pixelStorei(IO.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const aO = this._getWebGLTextureType(OO.type),
            QO = this._getInternalFormat(SO || OO.format),
            LO = this._getRGBABufferInternalSizedFormat(OO.type, QO);
          IO.texImage2D(uO, 0, LO, QO, aO, DO), OO.generateMipMaps && IO.generateMipmap(uO), kO || this._bindTextureDirectly(uO, null), TO && IO.pixelStorei(IO.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), SO && (OO.format = SO), OO._dynamicTextureSource = DO, OO._premulAlpha = TO, OO.invertY = MO || !1, OO.isReady = !0
        }), this.name = OO, this.wrapU = SO.g.CLAMP_ADDRESSMODE, this.wrapV = SO.g.CLAMP_ADDRESSMODE, this._generateMipMaps = TO;
        const zO = this._getEngine();
        if (!zO) return;
        if (DO.getContext) this._canvas = DO, this._ownCanvas = !1, this._texture = zO.createDynamicTexture(this._canvas.width, this._canvas.height, TO, aO);
        else {
          this._canvas = zO.createCanvas(1, 1), this._ownCanvas = !0;
          const OO = DO;
          OO.width || 0 === OO.width ? this._texture = zO.createDynamicTexture(OO.width, OO.height, TO, aO) : this._texture = zO.createDynamicTexture(DO, DO, TO, aO)
        }
        const EO = this.getSize();
        this._canvas.width !== EO.width && (this._canvas.width = EO.width), this._canvas.height !== EO.height && (this._canvas.height = EO.height), this._context = this._canvas.getContext("2d")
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
        const DO = this.getSize();
        DO.width *= OO, DO.height *= OO, this._recreate(DO)
      }
      scaleTo(OO, DO) {
        const MO = this.getSize();
        MO.width = OO, MO.height = DO, this._recreate(MO)
      }
      getContext() {
        return this._context
      }
      clear(OO) {
        const DO = this.getSize();
        OO && (this._context.fillStyle = OO), this._context.clearRect(0, 0, DO.width, DO.height)
      }
      update(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === OO || OO, DO, this._format || void 0, void 0, MO)
      }
      drawText(OO, DO, MO, TO, SO, HO, IO) {
        let uO = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const kO = this.getSize();
        if (HO && (this._context.fillStyle = HO, this._context.fillRect(0, 0, kO.width, kO.height)), this._context.font = TO, null === DO || void 0 === DO) {
          const MO = this._context.measureText(OO);
          DO = (kO.width - MO.width) / 2
        }
        if (null === MO || void 0 === MO) {
          const OO = parseInt(TO.replace(/\D/g, ""));
          MO = kO.height / 2 + OO / 3.65
        }
        this._context.fillStyle = SO || "", this._context.fillText(OO, DO, MO), uO && this.update(IO)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const OO = this.iG();
        if (!OO) return this;
        const DO = this.getSize(),
          MO = new aO(this.name, DO, OO, this._generateMipMaps);
        return MO.hasAlpha = this.hasAlpha, MO.level = this.level, MO.wrapU = this.wrapU, MO.wrapV = this.wrapV, MO
      }
      serialize() {
        const OO = this.iG();
        OO && !OO.isReady() && TO.e.Warn("The scene must be ready before serializing the dynamic texture");
        const DO = super.serialize();
        return aO._IsCanvasElement(this._canvas) && (DO.base64String = this._canvas.toDataURL()), DO.invertY = this._invertY, DO.samplingMode = this.samplingMode, DO
      }
      static _IsCanvasElement(OO) {
        return void 0 !== OO.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  45694: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO
    });
    var TO = MO(45678);
    class SO extends TO.g {
      get depth() {
        return this._depth
      }
      constructor(OO, DO, MO, SO, HO, IO) {
        let uO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          kO = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          aO = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : TO.g.TRILINEAR_SAMPLINGMODE,
          QO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          LO = arguments.length > 10 ? arguments[10] : void 0,
          gO = arguments.length > 11 ? arguments[11] : void 0;
        super(null, IO, !uO, kO), this.format = HO, this._texture = IO.Dp().createRawTexture2DArray(OO, DO, MO, SO, HO, uO, kO, aO, null, QO, LO ?? 0, gO), this._depth = SO, this.is2DArray = !0
      }
      update(OO) {
        this.updateMipLevel(OO, 0)
      }
      updateMipLevel(OO, DO) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, OO, this._texture.format, this._texture.invertY, null, this._texture.type, DO)
      }
      static CreateRGBATexture(OO, DO, MO, TO, HO) {
        return new SO(OO, DO, MO, TO, 5, HO, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  45680: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO.g
    });
    var TO = MO(45678);
    (0, TO.c)()
  },
  45689: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO.c
    });
    var TO = MO(43605);
    (0, TO.g)()
  },
  45655: (OO, DO, MO) => {
    (0, MO(43688).e)()
  },
  45706: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO.d
    });
    var TO = MO(43635);
    (0, TO.g)()
  },
  44733: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO.g
    });
    var TO = MO(43675);
    (0, TO.e)()
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);