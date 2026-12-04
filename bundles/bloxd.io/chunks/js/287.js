/*! For license information please see tjvbl.287.f8ba80a7.chunk.js.LICENSE.txt */
export const id = 287;
export const ids = [287, 294];
export const modules = {
  41288: FF => {
    FF.exports = function(FF) {
      return null != FF && null != FF.constructor && "function" === typeof FF.constructor.isBuffer && FF.constructor.isBuffer(FF)
    }
  },
  41269: (FF, cF, IF) => {
    var KF = IF(41271),
      sF = IF(41280),
      AF = IF(41288);
    IF.g.__TYPEDARRAY_POOL || (IF.g.__TYPEDARRAY_POOL = {
      UINT8: sF([32, 0]),
      UINT16: sF([32, 0]),
      UINT32: sF([32, 0]),
      INT8: sF([32, 0]),
      INT16: sF([32, 0]),
      INT32: sF([32, 0]),
      FLOAT: sF([32, 0]),
      DOUBLE: sF([32, 0]),
      DATA: sF([32, 0]),
      UINT8C: sF([32, 0]),
      BUFFER: sF([32, 0])
    });
    var uF = "undefined" !== typeof Uint8ClampedArray,
      iF = IF.g.__TYPEDARRAY_POOL;
    iF.UINT8C || (iF.UINT8C = sF([32, 0])), iF.BUFFER || (iF.BUFFER = sF([32, 0]));
    var bF = iF.DATA,
      oF = iF.BUFFER;

    function rF(FF) {
      if (FF) {
        var cF = FF.length || FF.byteLength,
          IF = KF.log2(cF);
        bF[IF].push(FF)
      }
    }

    function GF(FF) {
      FF = KF.nextPow2(FF);
      var cF = KF.log2(FF),
        IF = bF[cF];
      return IF.length > 0 ? IF.pop() : new ArrayBuffer(FF)
    }

    function kF(FF) {
      return new Uint8Array(GF(FF), 0, FF)
    }

    function QF(FF) {
      return new Uint16Array(GF(2 * FF), 0, FF)
    }

    function YF(FF) {
      return new Uint32Array(GF(4 * FF), 0, FF)
    }

    function zF(FF) {
      return new Int8Array(GF(FF), 0, FF)
    }

    function BF(FF) {
      return new Int16Array(GF(2 * FF), 0, FF)
    }

    function JF(FF) {
      return new Int32Array(GF(4 * FF), 0, FF)
    }

    function SF(FF) {
      return new Float32Array(GF(4 * FF), 0, FF)
    }

    function VF(FF) {
      return new Float64Array(GF(8 * FF), 0, FF)
    }

    function tF(FF) {
      return uF ? new Uint8ClampedArray(GF(FF), 0, FF) : kF(FF)
    }

    function RF(FF) {
      return new DataView(GF(FF), 0, FF)
    }
    cF.free = function(FF) {
      if (AF(FF)) oF[KF.log2(FF.length)].push(FF);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(FF) && (FF = FF.buffer), !FF) return;
        var cF = FF.length || FF.byteLength,
          IF = 0 | KF.log2(cF);
        bF[IF].push(FF)
      }
    }, cF.freeUint8 = cF.freeUint16 = cF.freeUint32 = cF.freeInt8 = cF.freeInt16 = cF.freeInt32 = cF.freeFloat32 = cF.freeFloat = cF.freeFloat64 = cF.freeDouble = cF.freeUint8Clamped = cF.freeDataView = function(FF) {
      rF(FF.buffer)
    }, cF.freeArrayBuffer = rF, cF.freeBuffer = function(FF) {
      oF[KF.log2(FF.length)].push(FF)
    }, cF.malloc = function(FF, cF) {
      if (void 0 === cF || "arraybuffer" === cF) return GF(FF);
      switch (cF) {
        case "uint8":
          return kF(FF);
        case "uint16":
          return QF(FF);
        case "uint32":
          return YF(FF);
        case "int8":
          return zF(FF);
        case "int16":
          return BF(FF);
        case "int32":
          return JF(FF);
        case "float":
        case "float32":
          return SF(FF);
        case "double":
        case "float64":
          return VF(FF);
        case "uint8_clamped":
          return tF(FF);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return RF(FF);
        default:
          return null
      }
      return null
    }, cF.mallocArrayBuffer = GF, cF.mallocUint8 = kF, cF.mallocUint16 = QF, cF.mallocUint32 = YF, cF.mallocInt8 = zF, cF.mallocInt16 = BF, cF.mallocInt32 = JF, cF.mallocFloat32 = cF.mallocFloat = SF, cF.mallocFloat64 = cF.mallocDouble = VF, cF.mallocUint8Clamped = tF, cF.mallocDataView = RF, cF.clearCache = function() {
      for (var FF = 0; FF < 32; ++FF) iF.UINT8[FF].length = 0, iF.UINT16[FF].length = 0, iF.UINT32[FF].length = 0, iF.INT8[FF].length = 0, iF.INT16[FF].length = 0, iF.INT32[FF].length = 0, iF.FLOAT[FF].length = 0, iF.DOUBLE[FF].length = 0, iF.UINT8C[FF].length = 0, bF[FF].length = 0, oF[FF].length = 0
    }
  },
  41271: (FF, cF) => {
    function IF(FF) {
      var cF = 32;
      return (FF &= -FF) && cF--, 65535 & FF && (cF -= 16), 16711935 & FF && (cF -= 8), 252645135 & FF && (cF -= 4), 858993459 & FF && (cF -= 2), 1431655765 & FF && (cF -= 1), cF
    }
    cF.INT_BITS = 32, cF.INT_MAX = 2147483647, cF.INT_MIN = -1 << 31, cF.sign = function(FF) {
      return (FF > 0) - (FF < 0)
    }, cF.abs = function(FF) {
      var cF = FF >> 31;
      return (FF ^ cF) - cF
    }, cF.min = function(FF, cF) {
      return cF ^ (FF ^ cF) & -(FF < cF)
    }, cF.max = function(FF, cF) {
      return FF ^ (FF ^ cF) & -(FF < cF)
    }, cF.isPow2 = function(FF) {
      return !(FF & FF - 1) && !!FF
    }, cF.log2 = function(FF) {
      var cF, IF;
      return cF = (FF > 65535) << 4, cF |= IF = ((FF >>>= cF) > 255) << 3, cF |= IF = ((FF >>>= IF) > 15) << 2, (cF |= IF = ((FF >>>= IF) > 3) << 1) | (FF >>>= IF) >> 1
    }, cF.log10 = function(FF) {
      return FF >= 1e9 ? 9 : FF >= 1e8 ? 8 : FF >= 1e7 ? 7 : FF >= 1e6 ? 6 : FF >= 1e5 ? 5 : FF >= 1e4 ? 4 : FF >= 1e3 ? 3 : FF >= 100 ? 2 : FF >= 10 ? 1 : 0
    }, cF.popCount = function(FF) {
      return 16843009 * ((FF = (858993459 & (FF -= FF >>> 1 & 1431655765)) + (FF >>> 2 & 858993459)) + (FF >>> 4) & 252645135) >>> 24
    }, cF.countTrailingZeros = IF, cF.nextPow2 = function(FF) {
      return FF += 0 === FF, --FF, FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) + 1
    }, cF.prevPow2 = function(FF) {
      return FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) - (FF >>> 1)
    }, cF.parity = function(FF) {
      return FF ^= FF >>> 16, FF ^= FF >>> 8, FF ^= FF >>> 4, 27030 >>> (FF &= 15) & 1
    };
    var KF = new Array(256);
    ! function(FF) {
      for (var cF = 0; cF < 256; ++cF) {
        var IF = cF,
          KF = cF,
          sF = 7;
        for (IF >>>= 1; IF; IF >>>= 1) KF <<= 1, KF |= 1 & IF, --sF;
        FF[cF] = KF << sF & 255
      }
    }(KF), cF.reverse = function(FF) {
      return KF[255 & FF] << 24 | KF[FF >>> 8 & 255] << 16 | KF[FF >>> 16 & 255] << 8 | KF[FF >>> 24 & 255]
    }, cF.interleave2 = function(FF, cF) {
      return (FF = 1431655765 & ((FF = 858993459 & ((FF = 252645135 & ((FF = 16711935 & ((FF &= 65535) | FF << 8)) | FF << 4)) | FF << 2)) | FF << 1)) | (cF = 1431655765 & ((cF = 858993459 & ((cF = 252645135 & ((cF = 16711935 & ((cF &= 65535) | cF << 8)) | cF << 4)) | cF << 2)) | cF << 1)) << 1
    }, cF.deinterleave2 = function(FF, cF) {
      return (FF = 65535 & ((FF = 16711935 & ((FF = 252645135 & ((FF = 858993459 & ((FF = FF >>> cF & 1431655765) | FF >>> 1)) | FF >>> 2)) | FF >>> 4)) | FF >>> 16)) << 16 >> 16
    }, cF.interleave3 = function(FF, cF, IF) {
      return FF = 1227133513 & ((FF = 3272356035 & ((FF = 251719695 & ((FF = 4278190335 & ((FF &= 1023) | FF << 16)) | FF << 8)) | FF << 4)) | FF << 2), (FF |= (cF = 1227133513 & ((cF = 3272356035 & ((cF = 251719695 & ((cF = 4278190335 & ((cF &= 1023) | cF << 16)) | cF << 8)) | cF << 4)) | cF << 2)) << 1) | (IF = 1227133513 & ((IF = 3272356035 & ((IF = 251719695 & ((IF = 4278190335 & ((IF &= 1023) | IF << 16)) | IF << 8)) | IF << 4)) | IF << 2)) << 2
    }, cF.deinterleave3 = function(FF, cF) {
      return (FF = 1023 & ((FF = 4278190335 & ((FF = 251719695 & ((FF = 3272356035 & ((FF = FF >>> cF & 1227133513) | FF >>> 2)) | FF >>> 4)) | FF >>> 8)) | FF >>> 16)) << 22 >> 22
    }, cF.nextCombination = function(FF) {
      var cF = FF | FF - 1;
      return cF + 1 | (~cF & -~cF) - 1 >>> IF(FF) + 1
    }
  },
  41262: (FF, cF, IF) => {
    FF.exports = function(FF, cF, IF) {
      switch (arguments.length) {
        case 1:
          return KF = [], oF(sF = FF, sF, rF, !0), KF;
        case 2:
          return "function" === typeof cF ? oF(FF, FF, cF, !0) : function(FF, cF) {
            return KF = [], oF(FF, cF, rF, !1), KF
          }(FF, cF);
        case 3:
          return oF(FF, cF, IF, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var sF
    };
    var KF, sF = IF(41269),
      AF = IF(41290),
      uF = IF(41300);

    function iF(FF, cF) {
      for (var IF = 0; IF < FF; ++IF)
        if (!(cF[IF] <= cF[IF + FF])) return !0;
      return !1
    }

    function bF(FF, cF, IF, KF) {
      for (var sF = 0, AF = 0, uF = 0, bF = FF.length; uF < bF; ++uF) {
        var oF = FF[uF];
        if (!iF(cF, oF)) {
          for (var rF = 0; rF < 2 * cF; ++rF) IF[sF++] = oF[rF];
          KF[AF++] = uF
        }
      }
      return AF
    }

    function oF(FF, cF, IF, KF) {
      var iF = FF.length,
        oF = cF.length;
      if (!(iF <= 0 || oF <= 0)) {
        var rF = FF[0].length >>> 1;
        if (!(rF <= 0)) {
          var GF, kF = sF.mallocDouble(2 * rF * iF),
            QF = sF.mallocInt32(iF);
          if ((iF = bF(FF, rF, kF, QF)) > 0) {
            if (1 === rF && KF) AF.init(iF), GF = AF.sweepComplete(rF, IF, 0, iF, kF, QF, 0, iF, kF, QF);
            else {
              var YF = sF.mallocDouble(2 * rF * oF),
                zF = sF.mallocInt32(oF);
              (oF = bF(cF, rF, YF, zF)) > 0 && (AF.init(iF + oF), GF = 1 === rF ? AF.sweepBipartite(rF, IF, 0, iF, kF, QF, 0, oF, YF, zF) : uF(rF, IF, KF, iF, kF, QF, oF, YF, zF), sF.free(YF), sF.free(zF))
            }
            sF.free(kF), sF.free(QF)
          }
          return GF
        }
      }
    }

    function rF(FF, cF) {
      KF.push([FF, cF])
    }
  },
  41303: (FF, cF) => {
    var IF = "d",
      KF = "ax",
      sF = "fp",
      AF = "es",
      uF = "rs",
      iF = "re",
      bF = "rb",
      oF = "bs",
      rF = "be",
      GF = "bb",
      kF = [IF, KF, "vv", uF, iF, bF, "ri", oF, rF, GF, "bi"];

    function QF(FF) {
      var cF = "bruteForce" + (FF ? "Full" : "Partial"),
        KF = [],
        uF = kF.slice();
      FF || uF.splice(3, 0, sF);
      var iF = ["function " + cF + "(" + uF.join() + "){"];

      function bF(cF, sF) {
        var uF = function(FF, cF, KF) {
          var sF = "bruteForce" + (FF ? "Red" : "Blue") + (cF ? "Flip" : "") + (KF ? "Full" : ""),
            uF = ["function ", sF, "(", kF.join(), "){", "var ", AF, "=2*", IF, ";"],
            iF = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            bF = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (KF ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return FF ? uF.push(iF, "Q", ":", bF) : uF.push(bF, "Q", ":", iF), KF ? uF.push("if(y1<x0||x1<y0)continue;") : cF ? uF.push("if(y0<=x0||x1<y0)continue;") : uF.push("if(y0<x0||x1<y0)continue;"), uF.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), cF ? uF.push("yi,xi") : uF.push("xi,yi"), uF.push(");if(rv!==void 0)return rv;}}}"), {
            name: sF,
            code: uF.join("")
          }
        }(cF, sF, FF);
        KF.push(uF.code), iF.push("return " + uF.name + "(" + kF.join() + ");")
      }
      iF.push("if(re-rs>be-bs){"), FF ? (bF(!0, !1), iF.push("}else{"), bF(!1, !1)) : (iF.push("if(fp){"), bF(!0, !0), iF.push("}else{"), bF(!0, !1), iF.push("}}else{if(fp){"), bF(!1, !0), iF.push("}else{"), bF(!1, !1), iF.push("}")), iF.push("}}return " + cF);
      var oF = KF.join("") + iF.join("");
      return new Function(oF)()
    }
    cF.partial = QF(!1), cF.full = QF(!0)
  },
  41300: (FF, cF, IF) => {
    FF.exports = function(FF, cF, IF, AF, rF, LF, CF, xF, aF) {
      ! function(FF, cF) {
        var IF = 8 * sF.log2(cF + 1) * (FF + 1) | 0,
          AF = sF.nextPow2(tF * IF);
        pF.length < AF && (KF.free(pF), pF = KF.mallocInt32(AF));
        var uF = sF.nextPow2(RF * IF);
        fF.length < uF && (KF.free(fF), fF = KF.mallocDouble(uF))
      }(FF, AF + CF);
      var qF, PF = 0,
        TF = 2 * FF;
      MF(PF++, 0, 0, AF, 0, CF, IF ? 16 : 0, -1 / 0, 1 / 0), IF || MF(PF++, 0, 0, CF, 0, AF, 1, -1 / 0, 1 / 0);
      for (; PF > 0;) {
        var dF = (PF -= 1) * tF,
          XF = pF[dF],
          yF = pF[dF + 1],
          lF = pF[dF + 2],
          HF = pF[dF + 3],
          OF = pF[dF + 4],
          UF = pF[dF + 5],
          hF = PF * RF,
          mF = fF[hF],
          nF = fF[hF + 1],
          ZF = 1 & UF,
          jF = !!(16 & UF),
          NF = rF,
          wF = LF,
          EF = xF,
          gF = aF;
        if (ZF && (NF = xF, wF = aF, EF = rF, gF = LF), !(2 & UF && yF >= (lF = BF(FF, XF, yF, lF, NF, wF, nF))) && !(4 & UF && (yF = JF(FF, XF, yF, lF, NF, wF, mF)) >= lF)) {
          var WF = lF - yF,
            vF = OF - HF;
          if (jF) {
            if (FF * WF * (WF + vF) < QF) {
              if (void 0 !== (qF = bF.scanComplete(FF, XF, cF, yF, lF, NF, wF, HF, OF, EF, gF))) return qF;
              continue
            }
          } else {
            if (FF * Math.min(WF, vF) < GF) {
              if (void 0 !== (qF = uF(FF, XF, cF, ZF, yF, lF, NF, wF, HF, OF, EF, gF))) return qF;
              continue
            }
            if (FF * WF * vF < kF) {
              if (void 0 !== (qF = bF.scanBipartite(FF, XF, cF, ZF, yF, lF, NF, wF, HF, OF, EF, gF))) return qF;
              continue
            }
          }
          var Fc = YF(FF, XF, yF, lF, NF, wF, mF, nF);
          if (yF < Fc)
            if (FF * (Fc - yF) < GF) {
              if (void 0 !== (qF = iF(FF, XF + 1, cF, yF, Fc, NF, wF, HF, OF, EF, gF))) return qF
            } else if (XF === FF - 2) {
            if (void 0 !== (qF = ZF ? bF.sweepBipartite(FF, cF, HF, OF, EF, gF, yF, Fc, NF, wF) : bF.sweepBipartite(FF, cF, yF, Fc, NF, wF, HF, OF, EF, gF))) return qF
          } else MF(PF++, XF + 1, yF, Fc, HF, OF, ZF, -1 / 0, 1 / 0), MF(PF++, XF + 1, HF, OF, yF, Fc, 1 ^ ZF, -1 / 0, 1 / 0);
          if (Fc < lF) {
            var cc = oF(FF, XF, HF, OF, EF, gF),
              Ic = EF[TF * cc + XF],
              Kc = zF(FF, XF, cc, OF, EF, gF, Ic);
            if (Kc < OF && MF(PF++, XF, Fc, lF, Kc, OF, (4 | ZF) + (jF ? 16 : 0), Ic, nF), HF < cc && MF(PF++, XF, Fc, lF, HF, cc, (2 | ZF) + (jF ? 16 : 0), mF, Ic), cc + 1 === Kc) {
              if (void 0 !== (qF = jF ? DF(FF, XF, cF, Fc, lF, NF, wF, cc, EF, gF[cc]) : eF(FF, XF, cF, ZF, Fc, lF, NF, wF, cc, EF, gF[cc]))) return qF
            } else if (cc < Kc) {
              var sc;
              if (jF) {
                if (Fc < (sc = SF(FF, XF, Fc, lF, NF, wF, Ic))) {
                  var Ac = zF(FF, XF, Fc, sc, NF, wF, Ic);
                  if (XF === FF - 2) {
                    if (Fc < Ac && void 0 !== (qF = bF.sweepComplete(FF, cF, Fc, Ac, NF, wF, cc, Kc, EF, gF))) return qF;
                    if (Ac < sc && void 0 !== (qF = bF.sweepBipartite(FF, cF, Ac, sc, NF, wF, cc, Kc, EF, gF))) return qF
                  } else Fc < Ac && MF(PF++, XF + 1, Fc, Ac, cc, Kc, 16, -1 / 0, 1 / 0), Ac < sc && (MF(PF++, XF + 1, Ac, sc, cc, Kc, 0, -1 / 0, 1 / 0), MF(PF++, XF + 1, cc, Kc, Ac, sc, 1, -1 / 0, 1 / 0))
                }
              } else Fc < (sc = ZF ? VF(FF, XF, Fc, lF, NF, wF, Ic) : SF(FF, XF, Fc, lF, NF, wF, Ic)) && (XF === FF - 2 ? qF = ZF ? bF.sweepBipartite(FF, cF, cc, Kc, EF, gF, Fc, sc, NF, wF) : bF.sweepBipartite(FF, cF, Fc, sc, NF, wF, cc, Kc, EF, gF) : (MF(PF++, XF + 1, Fc, sc, cc, Kc, ZF, -1 / 0, 1 / 0), MF(PF++, XF + 1, cc, Kc, Fc, sc, 1 ^ ZF, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var KF = IF(41269),
      sF = IF(41271),
      AF = IF(41303),
      uF = AF.partial,
      iF = AF.full,
      bF = IF(41290),
      oF = IF(41309),
      rF = IF(41315),
      GF = 128,
      kF = 1 << 22,
      QF = 1 << 22,
      YF = rF("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      zF = rF("lo===p0", ["p0"]),
      BF = rF("lo<p0", ["p0"]),
      JF = rF("hi<=p0", ["p0"]),
      SF = rF("lo<=p0&&p0<=hi", ["p0"]),
      VF = rF("lo<p0&&p0<=hi", ["p0"]),
      tF = 6,
      RF = 2,
      pF = KF.mallocInt32(1024),
      fF = KF.mallocDouble(1024);

    function MF(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
      var oF = tF * FF;
      pF[oF] = cF, pF[oF + 1] = IF, pF[oF + 2] = KF, pF[oF + 3] = sF, pF[oF + 4] = AF, pF[oF + 5] = uF;
      var rF = RF * FF;
      fF[rF] = iF, fF[rF + 1] = bF
    }

    function eF(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
      var GF = 2 * FF,
        kF = bF * GF,
        QF = oF[kF + cF];
      FF: for (var YF = sF, zF = sF * GF; YF < AF; ++YF, zF += GF) {
        var BF = uF[zF + cF],
          JF = uF[zF + cF + FF];
        if (!(QF < BF || JF < QF) && (!KF || QF !== BF)) {
          for (var SF, VF = iF[YF], tF = cF + 1; tF < FF; ++tF) {
            BF = uF[zF + tF], JF = uF[zF + tF + FF];
            var RF = oF[kF + tF],
              pF = oF[kF + tF + FF];
            if (JF < RF || pF < BF) continue FF
          }
          if (void 0 !== (SF = KF ? IF(rF, VF) : IF(VF, rF))) return SF
        }
      }
    }

    function DF(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
      var rF = 2 * FF,
        GF = iF * rF,
        kF = bF[GF + cF];
      FF: for (var QF = KF, YF = KF * rF; QF < sF; ++QF, YF += rF) {
        var zF = uF[QF];
        if (zF !== oF) {
          var BF = AF[YF + cF],
            JF = AF[YF + cF + FF];
          if (!(kF < BF || JF < kF)) {
            for (var SF = cF + 1; SF < FF; ++SF) {
              BF = AF[YF + SF], JF = AF[YF + SF + FF];
              var VF = bF[GF + SF],
                tF = bF[GF + SF + FF];
              if (JF < VF || tF < BF) continue FF
            }
            var RF = IF(zF, oF);
            if (void 0 !== RF) return RF
          }
        }
      }
    }
  },
  41309: (FF, cF, IF) => {
    FF.exports = function(FF, cF, IF, uF, iF, bF) {
      if (uF <= IF + 1) return IF;
      var oF = IF,
        rF = uF,
        GF = uF + IF >>> 1,
        kF = 2 * FF,
        QF = GF,
        YF = iF[kF * GF + cF];
      for (; oF < rF;) {
        if (rF - oF < sF) {
          AF(FF, cF, oF, rF, iF, bF), YF = iF[kF * GF + cF];
          break
        }
        var zF = rF - oF,
          BF = Math.random() * zF + oF | 0,
          JF = iF[kF * BF + cF],
          SF = Math.random() * zF + oF | 0,
          VF = iF[kF * SF + cF],
          tF = Math.random() * zF + oF | 0,
          RF = iF[kF * tF + cF];
        JF <= VF ? RF >= VF ? (QF = SF, YF = VF) : JF >= RF ? (QF = BF, YF = JF) : (QF = tF, YF = RF) : VF >= RF ? (QF = SF, YF = VF) : RF >= JF ? (QF = BF, YF = JF) : (QF = tF, YF = RF);
        for (var pF = kF * (rF - 1), fF = kF * QF, MF = 0; MF < kF; ++MF, ++pF, ++fF) {
          var eF = iF[pF];
          iF[pF] = iF[fF], iF[fF] = eF
        }
        var DF = bF[rF - 1];
        bF[rF - 1] = bF[QF], bF[QF] = DF;
        for (pF = kF * (rF - 1), fF = kF * (QF = KF(FF, cF, oF, rF - 1, iF, bF, YF)), MF = 0; MF < kF; ++MF, ++pF, ++fF) {
          eF = iF[pF];
          iF[pF] = iF[fF], iF[fF] = eF
        }
        DF = bF[rF - 1];
        if (bF[rF - 1] = bF[QF], bF[QF] = DF, GF < QF) {
          for (rF = QF - 1; oF < rF && iF[kF * (rF - 1) + cF] === YF;) rF -= 1;
          rF += 1
        } else {
          if (!(QF < GF)) break;
          for (oF = QF + 1; oF < rF && iF[kF * oF + cF] === YF;) oF += 1
        }
      }
      return KF(FF, cF, IF, GF, iF, bF, iF[kF * GF + cF])
    };
    var KF = IF(41315)("lo<p0", ["p0"]),
      sF = 8;

    function AF(FF, cF, IF, KF, sF, AF) {
      for (var uF = 2 * FF, iF = uF * (IF + 1) + cF, bF = IF + 1; bF < KF; ++bF, iF += uF)
        for (var oF = sF[iF], rF = bF, GF = uF * (bF - 1); rF > IF && sF[GF + cF] > oF; --rF, GF -= uF) {
          for (var kF = GF, QF = GF + uF, YF = 0; YF < uF; ++YF, ++kF, ++QF) {
            var zF = sF[kF];
            sF[kF] = sF[QF], sF[QF] = zF
          }
          var BF = AF[rF];
          AF[rF] = AF[rF - 1], AF[rF - 1] = BF
        }
    }
  },
  41315: FF => {
    FF.exports = function(FF, IF) {
      var KF = "abcdef".split("").concat(IF),
        sF = [];
      FF.indexOf("lo") >= 0 && sF.push("lo=e[k+n]");
      FF.indexOf("hi") >= 0 && sF.push("hi=e[k+o]");
      return KF.push(cF.replace("_", sF.join()).replace("$", FF)), Function.apply(void 0, KF)
    };
    var cF = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  41297: FF => {
    FF.exports = function(FF, KF) {
      KF <= 4 * cF ? IF(0, KF - 1, FF) : oF(0, KF - 1, FF)
    };
    var cF = 32;

    function IF(FF, cF, IF) {
      for (var KF = 2 * (FF + 1), sF = FF + 1; sF <= cF; ++sF) {
        for (var AF = IF[KF++], uF = IF[KF++], iF = sF, bF = KF - 2; iF-- > FF;) {
          var oF = IF[bF - 2],
            rF = IF[bF - 1];
          if (oF < AF) break;
          if (oF === AF && rF < uF) break;
          IF[bF] = oF, IF[bF + 1] = rF, bF -= 2
        }
        IF[bF] = AF, IF[bF + 1] = uF
      }
    }

    function KF(FF, cF, IF) {
      cF *= 2;
      var KF = IF[FF *= 2],
        sF = IF[FF + 1];
      IF[FF] = IF[cF], IF[FF + 1] = IF[cF + 1], IF[cF] = KF, IF[cF + 1] = sF
    }

    function sF(FF, cF, IF) {
      cF *= 2, IF[FF *= 2] = IF[cF], IF[FF + 1] = IF[cF + 1]
    }

    function AF(FF, cF, IF, KF) {
      cF *= 2, IF *= 2;
      var sF = KF[FF *= 2],
        AF = KF[FF + 1];
      KF[FF] = KF[cF], KF[FF + 1] = KF[cF + 1], KF[cF] = KF[IF], KF[cF + 1] = KF[IF + 1], KF[IF] = sF, KF[IF + 1] = AF
    }

    function uF(FF, cF, IF, KF, sF) {
      cF *= 2, sF[FF *= 2] = sF[cF], sF[cF] = IF, sF[FF + 1] = sF[cF + 1], sF[cF + 1] = KF
    }

    function iF(FF, cF, IF) {
      cF *= 2;
      var KF = IF[FF *= 2],
        sF = IF[cF];
      return !(KF < sF) && (KF !== sF || IF[FF + 1] > IF[cF + 1])
    }

    function bF(FF, cF, IF, KF) {
      var sF = KF[FF *= 2];
      return sF < cF || sF === cF && KF[FF + 1] < IF
    }

    function oF(FF, rF, GF) {
      var kF = (rF - FF + 1) / 6 | 0,
        QF = FF + kF,
        YF = rF - kF,
        zF = FF + rF >> 1,
        BF = zF - kF,
        JF = zF + kF,
        SF = QF,
        VF = BF,
        tF = zF,
        RF = JF,
        pF = YF,
        fF = FF + 1,
        MF = rF - 1,
        eF = 0;
      iF(SF, VF, GF) && (eF = SF, SF = VF, VF = eF), iF(RF, pF, GF) && (eF = RF, RF = pF, pF = eF), iF(SF, tF, GF) && (eF = SF, SF = tF, tF = eF), iF(VF, tF, GF) && (eF = VF, VF = tF, tF = eF), iF(SF, RF, GF) && (eF = SF, SF = RF, RF = eF), iF(tF, RF, GF) && (eF = tF, tF = RF, RF = eF), iF(VF, pF, GF) && (eF = VF, VF = pF, pF = eF), iF(VF, tF, GF) && (eF = VF, VF = tF, tF = eF), iF(RF, pF, GF) && (eF = RF, RF = pF, pF = eF);
      for (var DF = GF[2 * VF], LF = GF[2 * VF + 1], CF = GF[2 * RF], xF = GF[2 * RF + 1], aF = 2 * SF, qF = 2 * tF, PF = 2 * pF, TF = 2 * QF, dF = 2 * zF, XF = 2 * YF, yF = 0; yF < 2; ++yF) {
        var lF = GF[aF + yF],
          HF = GF[qF + yF],
          OF = GF[PF + yF];
        GF[TF + yF] = lF, GF[dF + yF] = HF, GF[XF + yF] = OF
      }
      sF(BF, FF, GF), sF(JF, rF, GF);
      for (var UF = fF; UF <= MF; ++UF)
        if (bF(UF, DF, LF, GF)) UF !== fF && KF(UF, fF, GF), ++fF;
        else if (!bF(UF, CF, xF, GF))
        for (;;) {
          if (bF(MF, CF, xF, GF)) {
            bF(MF, DF, LF, GF) ? (AF(UF, fF, MF, GF), ++fF, --MF) : (KF(UF, MF, GF), --MF);
            break
          }
          if (--MF < UF) break
        }
      uF(FF, fF - 1, DF, LF, GF), uF(rF, MF + 1, CF, xF, GF), fF - 2 - FF <= cF ? IF(FF, fF - 2, GF) : oF(FF, fF - 2, GF), rF - (MF + 2) <= cF ? IF(MF + 2, rF, GF) : oF(MF + 2, rF, GF), MF - fF <= cF ? IF(fF, MF, GF) : oF(fF, MF, GF)
    }
  },
  41290: (FF, cF, IF) => {
    FF.exports = {
      init: function(FF) {
        var cF = sF.nextPow2(FF);
        bF.length < cF && (KF.free(bF), bF = KF.mallocInt32(cF));
        oF.length < cF && (KF.free(oF), oF = KF.mallocInt32(cF));
        rF.length < cF && (KF.free(rF), rF = KF.mallocInt32(cF));
        GF.length < cF && (KF.free(GF), GF = KF.mallocInt32(cF));
        kF.length < cF && (KF.free(kF), kF = KF.mallocInt32(cF));
        QF.length < cF && (KF.free(QF), QF = KF.mallocInt32(cF));
        var IF = 8 * cF;
        YF.length < IF && (KF.free(YF), YF = KF.mallocDouble(IF))
      },
      sweepBipartite: function(FF, cF, IF, KF, sF, iF, kF, QF, JF, SF) {
        for (var VF = 0, tF = 2 * FF, RF = FF - 1, pF = tF - 1, fF = IF; fF < KF; ++fF) {
          var MF = iF[fF],
            eF = tF * fF;
          YF[VF++] = sF[eF + RF], YF[VF++] = -(MF + 1), YF[VF++] = sF[eF + pF], YF[VF++] = MF
        }
        for (fF = kF; fF < QF; ++fF) {
          MF = SF[fF] + uF;
          var DF = tF * fF;
          YF[VF++] = JF[DF + RF], YF[VF++] = -MF, YF[VF++] = JF[DF + pF], YF[VF++] = MF
        }
        var LF = VF >>> 1;
        AF(YF, LF);
        var CF = 0,
          xF = 0;
        for (fF = 0; fF < LF; ++fF) {
          var aF = 0 | YF[2 * fF + 1];
          if (aF >= uF) zF(rF, GF, xF--, aF = aF - uF | 0);
          else if (aF >= 0) zF(bF, oF, CF--, aF);
          else if (aF <= -uF) {
            aF = -aF - uF | 0;
            for (var qF = 0; qF < CF; ++qF) {
              if (void 0 !== (PF = cF(bF[qF], aF))) return PF
            }
            BF(rF, GF, xF++, aF)
          } else {
            aF = -aF - 1 | 0;
            for (qF = 0; qF < xF; ++qF) {
              var PF;
              if (void 0 !== (PF = cF(aF, rF[qF]))) return PF
            }
            BF(bF, oF, CF++, aF)
          }
        }
      },
      sweepComplete: function(FF, cF, IF, KF, sF, uF, iF, JF, SF, VF) {
        for (var tF = 0, RF = 2 * FF, pF = FF - 1, fF = RF - 1, MF = IF; MF < KF; ++MF) {
          var eF = uF[MF] + 1 << 1,
            DF = RF * MF;
          YF[tF++] = sF[DF + pF], YF[tF++] = -eF, YF[tF++] = sF[DF + fF], YF[tF++] = eF
        }
        for (MF = iF; MF < JF; ++MF) {
          eF = VF[MF] + 1 << 1;
          var LF = RF * MF;
          YF[tF++] = SF[LF + pF], YF[tF++] = 1 | -eF, YF[tF++] = SF[LF + fF], YF[tF++] = 1 | eF
        }
        var CF = tF >>> 1;
        AF(YF, CF);
        var xF = 0,
          aF = 0,
          qF = 0;
        for (MF = 0; MF < CF; ++MF) {
          var PF = 0 | YF[2 * MF + 1],
            TF = 1 & PF;
          if (MF < CF - 1 && PF >> 1 === YF[2 * MF + 3] >> 1 && (TF = 2, MF += 1), PF < 0) {
            for (var dF = -(PF >> 1) - 1, XF = 0; XF < qF; ++XF) {
              if (void 0 !== (yF = cF(kF[XF], dF))) return yF
            }
            if (0 !== TF)
              for (XF = 0; XF < xF; ++XF) {
                if (void 0 !== (yF = cF(bF[XF], dF))) return yF
              }
            if (1 !== TF)
              for (XF = 0; XF < aF; ++XF) {
                var yF;
                if (void 0 !== (yF = cF(rF[XF], dF))) return yF
              }
            0 === TF ? BF(bF, oF, xF++, dF) : 1 === TF ? BF(rF, GF, aF++, dF) : 2 === TF && BF(kF, QF, qF++, dF)
          } else {
            dF = (PF >> 1) - 1;
            0 === TF ? zF(bF, oF, xF--, dF) : 1 === TF ? zF(rF, GF, aF--, dF) : 2 === TF && zF(kF, QF, qF--, dF)
          }
        }
      },
      scanBipartite: function(FF, cF, IF, KF, sF, iF, rF, GF, kF, QF, JF, SF) {
        var VF = 0,
          tF = 2 * FF,
          RF = cF,
          pF = cF + FF,
          fF = 1,
          MF = 1;
        KF ? MF = uF : fF = uF;
        for (var eF = sF; eF < iF; ++eF) {
          var DF = eF + fF,
            LF = tF * eF;
          YF[VF++] = rF[LF + RF], YF[VF++] = -DF, YF[VF++] = rF[LF + pF], YF[VF++] = DF
        }
        for (eF = kF; eF < QF; ++eF) {
          DF = eF + MF;
          var CF = tF * eF;
          YF[VF++] = JF[CF + RF], YF[VF++] = -DF
        }
        var xF = VF >>> 1;
        AF(YF, xF);
        var aF = 0;
        for (eF = 0; eF < xF; ++eF) {
          var qF = 0 | YF[2 * eF + 1];
          if (qF < 0) {
            var PF = !1;
            if ((DF = -qF) >= uF ? (PF = !KF, DF -= uF) : (PF = !!KF, DF -= 1), PF) BF(bF, oF, aF++, DF);
            else {
              var TF = SF[DF],
                dF = tF * DF,
                XF = JF[dF + cF + 1],
                yF = JF[dF + cF + 1 + FF];
              FF: for (var lF = 0; lF < aF; ++lF) {
                var HF = bF[lF],
                  OF = tF * HF;
                if (!(yF < rF[OF + cF + 1] || rF[OF + cF + 1 + FF] < XF)) {
                  for (var UF = cF + 2; UF < FF; ++UF)
                    if (JF[dF + UF + FF] < rF[OF + UF] || rF[OF + UF + FF] < JF[dF + UF]) continue FF;
                  var hF, mF = GF[HF];
                  if (void 0 !== (hF = KF ? IF(TF, mF) : IF(mF, TF))) return hF
                }
              }
            }
          } else zF(bF, oF, aF--, qF - fF)
        }
      },
      scanComplete: function(FF, cF, IF, KF, sF, iF, oF, rF, GF, kF, QF) {
        for (var zF = 0, BF = 2 * FF, JF = cF, SF = cF + FF, VF = KF; VF < sF; ++VF) {
          var tF = VF + uF,
            RF = BF * VF;
          YF[zF++] = iF[RF + JF], YF[zF++] = -tF, YF[zF++] = iF[RF + SF], YF[zF++] = tF
        }
        for (VF = rF; VF < GF; ++VF) {
          tF = VF + 1;
          var pF = BF * VF;
          YF[zF++] = kF[pF + JF], YF[zF++] = -tF
        }
        var fF = zF >>> 1;
        AF(YF, fF);
        var MF = 0;
        for (VF = 0; VF < fF; ++VF) {
          var eF = 0 | YF[2 * VF + 1];
          if (eF < 0) {
            if ((tF = -eF) >= uF) bF[MF++] = tF - uF;
            else {
              var DF = QF[tF -= 1],
                LF = BF * tF,
                CF = kF[LF + cF + 1],
                xF = kF[LF + cF + 1 + FF];
              FF: for (var aF = 0; aF < MF; ++aF) {
                var qF = bF[aF],
                  PF = oF[qF];
                if (PF === DF) break;
                var TF = BF * qF;
                if (!(xF < iF[TF + cF + 1] || iF[TF + cF + 1 + FF] < CF)) {
                  for (var dF = cF + 2; dF < FF; ++dF)
                    if (kF[LF + dF + FF] < iF[TF + dF] || iF[TF + dF + FF] < kF[LF + dF]) continue FF;
                  var XF = IF(PF, DF);
                  if (void 0 !== XF) return XF
                }
              }
            }
          } else {
            for (tF = eF - uF, aF = MF - 1; aF >= 0; --aF)
              if (bF[aF] === tF) {
                for (dF = aF + 1; dF < MF; ++dF) bF[dF - 1] = bF[dF];
                break
              }-- MF
          }
        }
      }
    };
    var KF = IF(41269),
      sF = IF(41271),
      AF = IF(41297),
      uF = 1 << 28,
      iF = 1024,
      bF = KF.mallocInt32(iF),
      oF = KF.mallocInt32(iF),
      rF = KF.mallocInt32(iF),
      GF = KF.mallocInt32(iF),
      kF = KF.mallocInt32(iF),
      QF = KF.mallocInt32(iF),
      YF = KF.mallocDouble(8192);

    function zF(FF, cF, IF, KF) {
      var sF = cF[KF],
        AF = FF[IF - 1];
      FF[sF] = AF, cF[AF] = sF
    }

    function BF(FF, cF, IF, KF) {
      FF[IF] = KF, cF[KF] = IF
    }
  },
  41280: FF => {
    function cF(FF, IF, KF) {
      var sF = 0 | FF[KF];
      if (sF <= 0) return [];
      var AF, uF = new Array(sF);
      if (KF === FF.length - 1)
        for (AF = 0; AF < sF; ++AF) uF[AF] = IF;
      else
        for (AF = 0; AF < sF; ++AF) uF[AF] = cF(FF, IF, KF + 1);
      return uF
    }
    FF.exports = function(FF, IF) {
      switch ("undefined" === typeof IF && (IF = 0), typeof FF) {
        case "number":
          if (FF > 0) return function(FF, cF) {
            var IF, KF;
            for (IF = new Array(FF), KF = 0; KF < FF; ++KF) IF[KF] = cF;
            return IF
          }(0 | FF, IF);
          break;
        case "object":
          if ("number" === typeof FF.length) return cF(FF, IF, 0)
      }
      return []
    }
  },
  41230: (FF, cF, IF) => {
    FF.exports = function() {
      var FF = this;
      this.components = {}, this.comps = this.components;
      var cF = this.components,
        IF = 1,
        sF = {},
        AF = [],
        uF = [],
        iF = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function bF(FF, IF) {
        var KF = cF[IF],
          AF = sF[IF],
          uF = AF.hash[FF];
        uF && (AF.remove(FF), KF.jU && (KF.multi ? (uF.forEach((cF => {
          cF && KF.jU(FF, cF)
        })), uF.length = 0) : KF.jU(FF, uF)), iF.removals.push(AF), oF())
      }

      function oF() {
        iF.timeout || (iF.timeout = !0, setTimeout(rF, 1))
      }

      function rF() {
        iF.timeout = !1, GF()
      }

      function GF() {
        iF.multiComps.length && function(FF) {
          for (var cF = 0; cF < FF.length; cF++) {
            var {
              entID: IF,
              data: KF
            } = FF[cF], sF = KF.hash[IF];
            if (sF) {
              for (var AF = 0; AF < sF.length; AF++) sF[AF] || (sF.splice(AF, 1), AF--);
              0 === sF.length && (KF.remove(IF), iF.removals.push(KF))
            }
          }
          FF.length = 0
        }(iF.multiComps), iF.removals.length && function(FF) {
          for (var cF = 0; cF < FF.length; cF++) {
            FF[cF].flush()
          }
          FF.length = 0
        }(iF.removals)
      }
      this.lz = sF, this._systems = AF, this._renderSystems = uF, this.pFF = function(cF) {
        var KF = IF++;
        return Array.isArray(cF) && cF.forEach((cF => FF.XE(KF, cF))), KF
      }, this.deleteEntity = function(cF) {
        return Object.keys(sF).forEach((FF => {
          sF[FF].hash[cF] && bF(cF, FF)
        })), FF
      }, this.UsF = function(FF) {
        if (!FF) throw new Error("Missing component definition");
        var IF = FF.name;
        if (!IF) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof IF) throw new Error("Component name must be a string.");
        if ("" === IF) throw new Error("Component name must be a non-empty string.");
        if (sF[IF]) throw new Error(`Component ${IF} already exists.`);
        var iF = {};
        return iF.name = IF, iF.multi = !!FF.multi, iF.order = isNaN(FF.order) ? 99 : FF.order, iF.stateConstructor = FF.stateConstructor || null, iF.state = FF.state || {}, iF.PD = FF.PD || null, iF.jU = FF.jU || null, iF.system = FF.system || null, iF.lD = FF.lD || null, cF[IF] = iF, sF[IF] = new KF, sF[IF]._pendingMultiCleanup = !1, sF[IF]._multiCleanupIDs = iF.multi ? [] : null, iF.system && (AF.push(IF), AF.sort(((FF, IF) => cF[FF].order - cF[IF].order))), iF.lD && (uF.push(IF), uF.sort(((FF, IF) => cF[FF].order - cF[IF].order))), IF
      }, this.overwriteComponent = function(FF, IF) {
        var KF = cF[FF];
        if (!KF) throw new Error(`Unknown component: ${FF}`);
        if (!IF) throw new Error("Missing component definition");
        if (KF.name !== IF.name) throw new Error("Overwriting component must use the same name property.");
        var iF = {};
        iF.name = FF, iF.multi = !!IF.multi, iF.order = isNaN(IF.order) ? 99 : IF.order, iF.state = IF.state || {}, iF.PD = IF.PD || null, iF.jU = IF.jU || null, iF.system = IF.system || null, iF.lD = IF.lD || null, cF[FF] = iF, sF[FF]._pendingMultiCleanup = !1, sF[FF]._multiCleanupIDs = iF.multi ? [] : null;
        var bF = AF.indexOf(FF);
        iF.system && bF < 0 && AF.push(FF), !iF.system && bF >= 0 && AF.splice(bF, 1), AF.sort(((FF, IF) => cF[FF].order - cF[IF].order));
        var oF = uF.indexOf(FF);
        iF.lD && oF < 0 && uF.push(FF), !iF.lD && oF >= 0 && uF.splice(oF, 1), uF.sort(((FF, IF) => cF[FF].order - cF[IF].order));
        var rF = iF.state;
        return this.qE(FF).forEach((FF => {
          for (var cF in rF) cF in FF || (FF[cF] = rF[cF]);
          iF.PD && iF.PD(FF.TE, FF)
        })), FF
      }, this.deleteComponent = function(IF) {
        var KF = sF[IF];
        if (!KF) throw new Error(`Unknown component: ${IF}`);
        KF.flush(), KF.list.forEach((FF => {
          FF && bF(FF.TE || FF[0].TE, IF)
        }));
        var iF = AF.indexOf(IF),
          oF = uF.indexOf(IF);
        return iF > -1 && AF.splice(iF, 1), oF > -1 && uF.splice(oF, 1), sF[IF].dispose(), delete sF[IF], delete cF[IF], FF
      }, this.XE = function(FF, IF, KF) {
        var AF, uF = cF[IF],
          iF = sF[IF];
        if (!iF) throw new Error(`Unknown component: ${IF}.`);
        if (iF.hash[FF] && !uF.multi) throw new Error(`Entity ${FF} already has component: ${IF}.`);
        if (uF.stateConstructor) {
          if (!(AF = new uF.stateConstructor).hasOwnProperty("TE")) throw new Error(`Component ${uF.name} stateConstructor type does not have property __id`);
          Object.assign(AF, uF.state, KF)
        } else AF = {
          TE: FF,
          ...uF.state,
          ...KF
        };
        if (AF.TE = FF, uF.multi) {
          var bF = iF.hash[FF];
          bF || (bF = [], iF.add(FF, bF)), bF.push(AF)
        } else iF.add(FF, AF);
        return uF.PD && uF.PD(FF, AF), this
      }, this.lKF = function(FF, cF) {
        var IF = sF[cF];
        if (!IF) throw new Error(`Unknown component: ${cF}.`);
        return !!IF.hash[FF]
      }, this.yE = function(cF, IF) {
        if (!sF[IF]) throw new Error(`Unknown component: ${IF}.`);
        return bF(cF, IF), FF
      }, this.getState = function(FF, cF) {
        var IF = sF[cF];
        if (!IF) throw new Error(`Unknown component: ${cF}.`);
        return IF.hash[FF]
      }, this.qE = function(FF) {
        var cF = sF[FF];
        if (!cF) throw new Error(`Unknown component: ${FF}.`);
        return GF(), cF.list
      }, this.VsF = function(FF) {
        if (!sF[FF]) throw new Error(`Unknown component: ${FF}.`);
        var cF = sF[FF].hash;
        return FF => cF[FF]
      }, this.esF = function(FF) {
        if (!sF[FF]) throw new Error(`Unknown component: ${FF}.`);
        var cF = sF[FF].hash;
        return FF => !!cF[FF]
      }, this.mG = function(IF) {
        GF();
        for (var KF = 0; KF < AF.length; KF++) {
          var uF = AF[KF],
            iF = cF[uF],
            bF = sF[uF];
          iF.system(IF, bF.list), GF()
        }
        return FF
      }, this.render = function(IF) {
        GF();
        for (var KF = 0; KF < uF.length; KF++) {
          var AF = uF[KF],
            iF = cF[AF],
            bF = sF[AF];
          iF.lD(IF, bF.list), GF()
        }
        return FF
      }, this.removeMultiComponent = function(IF, KF, AF) {
        var uF = cF[KF],
          bF = sF[KF];
        if (!bF) throw new Error(`Unknown component: ${KF}.`);
        if (!uF.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(FF, cF, IF, KF) {
          var sF = IF.hash[FF];
          if (sF) {
            var AF = sF[KF];
            AF && (sF[KF] = null, cF.jU && cF.jU(FF, AF), iF.multiComps.push({
              entID: FF,
              data: IF
            }), oF())
          }
        }(IF, uF, bF, AF), FF
      }
    };
    var KF = IF(41235)
  },
  41235: FF => {
    function cF(FF, cF) {
      var IF = FF._map[cF];
      if (delete FF.hash[cF], delete FF._map[cF], IF === FF.list.length - 1) FF.list.pop(), FF._idList.pop();
      else {
        var KF = FF.list.pop();
        FF.list[IF] = KF;
        var sF = FF._idList.pop();
        FF._idList[IF] = sF, FF._map[sF] = IF
      }
    }
    FF.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(FF, cF) {
        if ("number" === typeof this._map[FF]) {
          var IF = this._map[FF];
          this.hash[FF] = cF, this.list[IF] = cF, this._idList[IF] = FF
        } else this._map[FF] = this.list.length, this.hash[FF] = cF, this.list.push(cF), this._idList.push(FF)
      }
      remove(FF) {
        var cF = this._map[FF];
        this.hash[FF] = null, this.list[cF] = null, this._pendingRemovals.push(FF)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var FF = 0; FF < this._pendingRemovals.length; FF++) {
          var IF = this._pendingRemovals[FF];
          null === this.hash[IF] && cF(this, IF)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  41026: (FF, cF, IF) => {
    FF = IF.nmd(FF);
    var KF = "__lodash_hash_undefined__",
      sF = 9007199254740991,
      AF = "[object Arguments]",
      uF = "[object Boolean]",
      iF = "[object Date]",
      bF = "[object Function]",
      oF = "[object GeneratorFunction]",
      rF = "[object Map]",
      GF = "[object Number]",
      kF = "[object Object]",
      QF = "[object Promise]",
      YF = "[object RegExp]",
      zF = "[object Set]",
      BF = "[object String]",
      JF = "[object Symbol]",
      SF = "[object WeakMap]",
      VF = "[object ArrayBuffer]",
      tF = "[object DataView]",
      RF = "[object Float32Array]",
      pF = "[object Float64Array]",
      fF = "[object Int8Array]",
      MF = "[object Int16Array]",
      eF = "[object Int32Array]",
      DF = "[object Uint8Array]",
      LF = "[object Uint8ClampedArray]",
      CF = "[object Uint16Array]",
      xF = "[object Uint32Array]",
      aF = /\w*$/,
      qF = /^\[object .+?Constructor\]$/,
      PF = /^(?:0|[1-9]\d*)$/,
      TF = {};
    TF[AF] = TF["[object Array]"] = TF[VF] = TF[tF] = TF[uF] = TF[iF] = TF[RF] = TF[pF] = TF[fF] = TF[MF] = TF[eF] = TF[rF] = TF[GF] = TF[kF] = TF[YF] = TF[zF] = TF[BF] = TF[JF] = TF[DF] = TF[LF] = TF[CF] = TF[xF] = !0, TF["[object Error]"] = TF[bF] = TF[SF] = !1;
    var dF = "object" == typeof IF.g && IF.g && IF.g.Object === Object && IF.g,
      XF = "object" == typeof self && self && self.Object === Object && self,
      yF = dF || XF || Function("return this")(),
      lF = cF && !cF.nodeType && cF,
      HF = lF && FF && !FF.nodeType && FF,
      OF = HF && HF.exports === lF;

    function UF(FF, cF) {
      return FF.set(cF[0], cF[1]), FF
    }

    function hF(FF, cF) {
      return FF.add(cF), FF
    }

    function mF(FF, cF, IF, KF) {
      var sF = -1,
        AF = FF ? FF.length : 0;
      for (KF && AF && (IF = FF[++sF]); ++sF < AF;) IF = cF(IF, FF[sF], sF, FF);
      return IF
    }

    function nF(FF) {
      var cF = !1;
      if (null != FF && "function" != typeof FF.toString) try {
        cF = !!(FF + "")
      } catch (IF) {}
      return cF
    }

    function ZF(FF) {
      var cF = -1,
        IF = Array(FF.size);
      return FF.forEach((function(FF, KF) {
        IF[++cF] = [KF, FF]
      })), IF
    }

    function jF(FF, cF) {
      return function(IF) {
        return FF(cF(IF))
      }
    }

    function NF(FF) {
      var cF = -1,
        IF = Array(FF.size);
      return FF.forEach((function(FF) {
        IF[++cF] = FF
      })), IF
    }
    var wF = Array.prototype,
      EF = Function.prototype,
      gF = Object.prototype,
      WF = yF["__core-js_shared__"],
      vF = function() {
        var FF = /[^.]+$/.exec(WF && WF.keys && WF.keys.IE_PROTO || "");
        return FF ? "Symbol(src)_1." + FF : ""
      }(),
      Fc = EF.toString,
      cc = gF.hasOwnProperty,
      Ic = gF.toString,
      Kc = RegExp("^" + Fc.call(cc).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      sc = OF ? yF.zG : void 0,
      Ac = yF.Symbol,
      uc = yF.Uint8Array,
      ic = jF(Object.getPrototypeOf, Object),
      bc = Object.create,
      oc = gF.propertyIsEnumerable,
      rc = wF.splice,
      Gc = Object.getOwnPropertySymbols,
      kc = sc ? sc.isBuffer : void 0,
      Qc = jF(Object.keys, Object),
      Yc = Oc(yF, "DataView"),
      zc = Oc(yF, "Map"),
      Bc = Oc(yF, "Promise"),
      Jc = Oc(yF, "Set"),
      Sc = Oc(yF, "WeakMap"),
      Vc = Oc(Object, "create"),
      tc = Zc(Yc),
      Rc = Zc(zc),
      pc = Zc(Bc),
      fc = Zc(Jc),
      Mc = Zc(Sc),
      ec = Ac ? Ac.prototype : void 0,
      Dc = ec ? ec.valueOf : void 0;

    function Lc(FF) {
      var cF = -1,
        IF = FF ? FF.length : 0;
      for (this.clear(); ++cF < IF;) {
        var KF = FF[cF];
        this.set(KF[0], KF[1])
      }
    }

    function Cc(FF) {
      var cF = -1,
        IF = FF ? FF.length : 0;
      for (this.clear(); ++cF < IF;) {
        var KF = FF[cF];
        this.set(KF[0], KF[1])
      }
    }

    function xc(FF) {
      var cF = -1,
        IF = FF ? FF.length : 0;
      for (this.clear(); ++cF < IF;) {
        var KF = FF[cF];
        this.set(KF[0], KF[1])
      }
    }

    function ac(FF) {
      this.__data__ = new Cc(FF)
    }

    function qc(FF, cF) {
      var IF = Nc(FF) || function(FF) {
          return function(FF) {
            return function(FF) {
              return !!FF && "object" == typeof FF
            }(FF) && wc(FF)
          }(FF) && cc.call(FF, "callee") && (!oc.call(FF, "callee") || Ic.call(FF) == AF)
        }(FF) ? function(FF, cF) {
          for (var IF = -1, KF = Array(FF); ++IF < FF;) KF[IF] = cF(IF);
          return KF
        }(FF.length, String) : [],
        KF = IF.length,
        sF = !!KF;
      for (var uF in FF) !cF && !cc.call(FF, uF) || sF && ("length" == uF || mc(uF, KF)) || IF.push(uF);
      return IF
    }

    function Pc(FF, cF, IF) {
      var KF = FF[cF];
      cc.call(FF, cF) && jc(KF, IF) && (void 0 !== IF || cF in FF) || (FF[cF] = IF)
    }

    function Tc(FF, cF) {
      for (var IF = FF.length; IF--;)
        if (jc(FF[IF][0], cF)) return IF;
      return -1
    }

    function dc(FF, cF, IF, KF, sF, QF, SF) {
      var qF;
      if (KF && (qF = QF ? KF(FF, sF, QF, SF) : KF(FF)), void 0 !== qF) return qF;
      if (!Wc(FF)) return FF;
      var PF = Nc(FF);
      if (PF) {
        if (qF = function(FF) {
            var cF = FF.length,
              IF = FF.constructor(cF);
            cF && "string" == typeof FF[0] && cc.call(FF, "index") && (IF.index = FF.index, IF.input = FF.input);
            return IF
          }(FF), !cF) return function(FF, cF) {
          var IF = -1,
            KF = FF.length;
          cF || (cF = Array(KF));
          for (; ++IF < KF;) cF[IF] = FF[IF];
          return cF
        }(FF, qF)
      } else {
        var dF = hc(FF),
          XF = dF == bF || dF == oF;
        if (Ec(FF)) return function(FF, cF) {
          if (cF) return FF.slice();
          var IF = new FF.constructor(FF.length);
          return FF.copy(IF), IF
        }(FF, cF);
        if (dF == kF || dF == AF || XF && !QF) {
          if (nF(FF)) return QF ? FF : {};
          if (qF = function(FF) {
              return "function" != typeof FF.constructor || nc(FF) ? {} : (cF = ic(FF), Wc(cF) ? bc(cF) : {});
              var cF
            }(XF ? {} : FF), !cF) return function(FF, cF) {
            return lc(FF, Uc(FF), cF)
          }(FF, function(FF, cF) {
            return FF && lc(cF, vc(cF), FF)
          }(qF, FF))
        } else {
          if (!TF[dF]) return QF ? FF : {};
          qF = function(FF, cF, IF, KF) {
            var sF = FF.constructor;
            switch (cF) {
              case VF:
                return yc(FF);
              case uF:
              case iF:
                return new sF(+FF);
              case tF:
                return function(FF, cF) {
                  var IF = cF ? yc(FF.buffer) : FF.buffer;
                  return new FF.constructor(IF, FF.byteOffset, FF.byteLength)
                }(FF, KF);
              case RF:
              case pF:
              case fF:
              case MF:
              case eF:
              case DF:
              case LF:
              case CF:
              case xF:
                return function(FF, cF) {
                  var IF = cF ? yc(FF.buffer) : FF.buffer;
                  return new FF.constructor(IF, FF.byteOffset, FF.length)
                }(FF, KF);
              case rF:
                return function(FF, cF, IF) {
                  var KF = cF ? IF(ZF(FF), !0) : ZF(FF);
                  return mF(KF, UF, new FF.constructor)
                }(FF, KF, IF);
              case GF:
              case BF:
                return new sF(FF);
              case YF:
                return function(FF) {
                  var cF = new FF.constructor(FF.source, aF.exec(FF));
                  return cF.lastIndex = FF.lastIndex, cF
                }(FF);
              case zF:
                return function(FF, cF, IF) {
                  var KF = cF ? IF(NF(FF), !0) : NF(FF);
                  return mF(KF, hF, new FF.constructor)
                }(FF, KF, IF);
              case JF:
                return AF = FF, Dc ? Object(Dc.call(AF)) : {}
            }
            var AF
          }(FF, dF, dc, cF)
        }
      }
      SF || (SF = new ac);
      var yF = SF.get(FF);
      if (yF) return yF;
      if (SF.set(FF, qF), !PF) var lF = IF ? function(FF) {
        return function(FF, cF, IF) {
          var KF = cF(FF);
          return Nc(FF) ? KF : function(FF, cF) {
            for (var IF = -1, KF = cF.length, sF = FF.length; ++IF < KF;) FF[sF + IF] = cF[IF];
            return FF
          }(KF, IF(FF))
        }(FF, vc, Uc)
      }(FF) : vc(FF);
      return function(FF, cF) {
        for (var IF = -1, KF = FF ? FF.length : 0; ++IF < KF && !1 !== cF(FF[IF], IF, FF););
      }(lF || FF, (function(sF, AF) {
        lF && (sF = FF[AF = sF]), Pc(qF, AF, dc(sF, cF, IF, KF, AF, FF, SF))
      })), qF
    }

    function Xc(FF) {
      return !(!Wc(FF) || (cF = FF, vF && vF in cF)) && (gc(FF) || nF(FF) ? Kc : qF).test(Zc(FF));
      var cF
    }

    function yc(FF) {
      var cF = new FF.constructor(FF.byteLength);
      return new uc(cF).set(new uc(FF)), cF
    }

    function lc(FF, cF, IF, KF) {
      IF || (IF = {});
      for (var sF = -1, AF = cF.length; ++sF < AF;) {
        var uF = cF[sF],
          iF = KF ? KF(IF[uF], FF[uF], uF, IF, FF) : void 0;
        Pc(IF, uF, void 0 === iF ? FF[uF] : iF)
      }
      return IF
    }

    function Hc(FF, cF) {
      var IF = FF.__data__;
      return function(FF) {
        var cF = typeof FF;
        return "string" == cF || "number" == cF || "symbol" == cF || "boolean" == cF ? "__proto__" !== FF : null === FF
      }(cF) ? IF["string" == typeof cF ? "string" : "hash"] : IF.map
    }

    function Oc(FF, cF) {
      var IF = function(FF, cF) {
        return null == FF ? void 0 : FF[cF]
      }(FF, cF);
      return Xc(IF) ? IF : void 0
    }
    Lc.prototype.clear = function() {
      this.__data__ = Vc ? Vc(null) : {}
    }, Lc.prototype.delete = function(FF) {
      return this.has(FF) && delete this.__data__[FF]
    }, Lc.prototype.get = function(FF) {
      var cF = this.__data__;
      if (Vc) {
        var IF = cF[FF];
        return IF === KF ? void 0 : IF
      }
      return cc.call(cF, FF) ? cF[FF] : void 0
    }, Lc.prototype.has = function(FF) {
      var cF = this.__data__;
      return Vc ? void 0 !== cF[FF] : cc.call(cF, FF)
    }, Lc.prototype.set = function(FF, cF) {
      return this.__data__[FF] = Vc && void 0 === cF ? KF : cF, this
    }, Cc.prototype.clear = function() {
      this.__data__ = []
    }, Cc.prototype.delete = function(FF) {
      var cF = this.__data__,
        IF = Tc(cF, FF);
      return !(IF < 0) && (IF == cF.length - 1 ? cF.pop() : rc.call(cF, IF, 1), !0)
    }, Cc.prototype.get = function(FF) {
      var cF = this.__data__,
        IF = Tc(cF, FF);
      return IF < 0 ? void 0 : cF[IF][1]
    }, Cc.prototype.has = function(FF) {
      return Tc(this.__data__, FF) > -1
    }, Cc.prototype.set = function(FF, cF) {
      var IF = this.__data__,
        KF = Tc(IF, FF);
      return KF < 0 ? IF.push([FF, cF]) : IF[KF][1] = cF, this
    }, xc.prototype.clear = function() {
      this.__data__ = {
        hash: new Lc,
        map: new(zc || Cc),
        string: new Lc
      }
    }, xc.prototype.delete = function(FF) {
      return Hc(this, FF).delete(FF)
    }, xc.prototype.get = function(FF) {
      return Hc(this, FF).get(FF)
    }, xc.prototype.has = function(FF) {
      return Hc(this, FF).has(FF)
    }, xc.prototype.set = function(FF, cF) {
      return Hc(this, FF).set(FF, cF), this
    }, ac.prototype.clear = function() {
      this.__data__ = new Cc
    }, ac.prototype.delete = function(FF) {
      return this.__data__.delete(FF)
    }, ac.prototype.get = function(FF) {
      return this.__data__.get(FF)
    }, ac.prototype.has = function(FF) {
      return this.__data__.has(FF)
    }, ac.prototype.set = function(FF, cF) {
      var IF = this.__data__;
      if (IF instanceof Cc) {
        var KF = IF.__data__;
        if (!zc || KF.length < 199) return KF.push([FF, cF]), this;
        IF = this.__data__ = new xc(KF)
      }
      return IF.set(FF, cF), this
    };
    var Uc = Gc ? jF(Gc, Object) : function() {
        return []
      },
      hc = function(FF) {
        return Ic.call(FF)
      };

    function mc(FF, cF) {
      return !!(cF = null == cF ? sF : cF) && ("number" == typeof FF || PF.test(FF)) && FF > -1 && FF % 1 == 0 && FF < cF
    }

    function nc(FF) {
      var cF = FF && FF.constructor;
      return FF === ("function" == typeof cF && cF.prototype || gF)
    }

    function Zc(FF) {
      if (null != FF) {
        try {
          return Fc.call(FF)
        } catch (cF) {}
        try {
          return FF + ""
        } catch (cF) {}
      }
      return ""
    }

    function jc(FF, cF) {
      return FF === cF || FF !== FF && cF !== cF
    }(Yc && hc(new Yc(new ArrayBuffer(1))) != tF || zc && hc(new zc) != rF || Bc && hc(Bc.resolve()) != QF || Jc && hc(new Jc) != zF || Sc && hc(new Sc) != SF) && (hc = function(FF) {
      var cF = Ic.call(FF),
        IF = cF == kF ? FF.constructor : void 0,
        KF = IF ? Zc(IF) : void 0;
      if (KF) switch (KF) {
        case tc:
          return tF;
        case Rc:
          return rF;
        case pc:
          return QF;
        case fc:
          return zF;
        case Mc:
          return SF
      }
      return cF
    });
    var Nc = Array.isArray;

    function wc(FF) {
      return null != FF && function(FF) {
        return "number" == typeof FF && FF > -1 && FF % 1 == 0 && FF <= sF
      }(FF.length) && !gc(FF)
    }
    var Ec = kc || function() {
      return !1
    };

    function gc(FF) {
      var cF = Wc(FF) ? Ic.call(FF) : "";
      return cF == bF || cF == oF
    }

    function Wc(FF) {
      var cF = typeof FF;
      return !!FF && ("object" == cF || "function" == cF)
    }

    function vc(FF) {
      return wc(FF) ? qc(FF) : function(FF) {
        if (!nc(FF)) return Qc(FF);
        var cF = [];
        for (var IF in Object(FF)) cc.call(FF, IF) && "constructor" != IF && cF.push(IF);
        return cF
      }(FF)
    }
    FF.exports = function(FF) {
      return dc(FF, !0, !0)
    }
  },
  41450: FF => {
    function cF(FF, cF, IF) {
      for (var KF = FF.length, sF = -1 / 0, AF = 1 / 0, uF = 0; uF < KF; uF++) {
        var iF = (IF[0][uF] - FF[uF]) / cF[uF],
          bF = (IF[1][uF] - FF[uF]) / cF[uF];
        if (iF > bF) {
          var oF = iF;
          iF = bF, bF = oF
        }
        if (bF < sF || iF > AF) return 1 / 0;
        iF > sF && (sF = iF), bF < AF && (AF = bF)
      }
      return sF > AF ? 1 / 0 : sF
    }
    FF.exports = function(FF, IF, KF, sF) {
      var AF = cF(IF, KF, sF);
      if (AF === 1 / 0) FF = null;
      else {
        FF = FF || [];
        for (var uF = 0; uF < IF.length; uF++) FF[uF] = IF[uF] + KF[uF] * AF
      }
      return FF
    }, FF.exports.distance = cF
  },
  40734: (FF, cF, IF) => {
    var KF = IF(40737);

    function sF(FF) {
      for (var cF, IF, sF = 0, AF = FF.length, uF = 0; uF < FF.length;) {
        for (cF = FF[uF], IF = 0; uF < AF && FF[uF] === cF;) ++uF, ++IF;
        sF += KF.log2(IF) / 7 | 0, sF += KF.log2(cF >>> 0) / 7 | 0, sF += 2
      }
      return sF
    }
    cF.size = sF, cF.encode = function(FF, cF) {
      cF || (cF = new Uint8Array(sF(FF)));
      for (var IF, KF, AF = 0, uF = cF.length, iF = 0; iF < FF.length;) {
        for (IF = FF[iF], KF = 0; iF < FF.length && FF[iF] === IF;) ++iF, ++KF;
        for (; AF < uF && KF >= 128;) cF[AF++] = 128 + (127 & KF), KF >>>= 7;
        if (AF >= uF) throw new Error("RLE buffer overflow");
        for (cF[AF++] = KF, IF >>>= 0; AF < uF && IF >= 128;) cF[AF++] = 128 + (127 & IF), IF >>>= 7;
        if (AF >= uF) throw new Error("RLE buffer overflow");
        cF[AF++] = IF
      }
      return cF
    }, cF.decode = function(FF, cF) {
      for (var IF, KF, sF, AF, uF = cF.length, iF = FF.length, bF = 0, oF = 0; oF < iF;) {
        for (IF = 0, KF = 0; oF < iF && FF[oF] >= 128;) IF += (127 & FF[oF++]) << KF, KF += 7;
        if (IF += FF[oF++] << KF, oF >= iF) throw new Error("RLE buffer underrun");
        if (bF + IF > uF) throw new Error("Chunk buffer overflow");
        for (sF = 0, KF = 0; oF < iF && FF[oF] >= 128;) sF += (127 & FF[oF++]) << KF, KF += 7;
        if (oF >= iF) throw new Error("RLE buffer underrun");
        for (sF += FF[oF++] << KF, AF = 0; AF < IF; ++AF) cF[bF++] = sF
      }
      return cF
    }
  },
  40737: (FF, cF) => {
    function IF(FF) {
      var cF = 32;
      return (FF &= -FF) && cF--, 65535 & FF && (cF -= 16), 16711935 & FF && (cF -= 8), 252645135 & FF && (cF -= 4), 858993459 & FF && (cF -= 2), 1431655765 & FF && (cF -= 1), cF
    }
    cF.INT_BITS = 32, cF.INT_MAX = 2147483647, cF.INT_MIN = -1 << 31, cF.sign = function(FF) {
      return (FF > 0) - (FF < 0)
    }, cF.abs = function(FF) {
      var cF = FF >> 31;
      return (FF ^ cF) - cF
    }, cF.min = function(FF, cF) {
      return cF ^ (FF ^ cF) & -(FF < cF)
    }, cF.max = function(FF, cF) {
      return FF ^ (FF ^ cF) & -(FF < cF)
    }, cF.isPow2 = function(FF) {
      return !(FF & FF - 1) && !!FF
    }, cF.log2 = function(FF) {
      var cF, IF;
      return cF = (FF > 65535) << 4, cF |= IF = ((FF >>>= cF) > 255) << 3, cF |= IF = ((FF >>>= IF) > 15) << 2, (cF |= IF = ((FF >>>= IF) > 3) << 1) | (FF >>>= IF) >> 1
    }, cF.log10 = function(FF) {
      return FF >= 1e9 ? 9 : FF >= 1e8 ? 8 : FF >= 1e7 ? 7 : FF >= 1e6 ? 6 : FF >= 1e5 ? 5 : FF >= 1e4 ? 4 : FF >= 1e3 ? 3 : FF >= 100 ? 2 : FF >= 10 ? 1 : 0
    }, cF.popCount = function(FF) {
      return 16843009 * ((FF = (858993459 & (FF -= FF >>> 1 & 1431655765)) + (FF >>> 2 & 858993459)) + (FF >>> 4) & 252645135) >>> 24
    }, cF.countTrailingZeros = IF, cF.nextPow2 = function(FF) {
      return FF += 0 === FF, --FF, FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) + 1
    }, cF.prevPow2 = function(FF) {
      return FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) - (FF >>> 1)
    }, cF.parity = function(FF) {
      return FF ^= FF >>> 16, FF ^= FF >>> 8, FF ^= FF >>> 4, 27030 >>> (FF &= 15) & 1
    };
    var KF = new Array(256);
    ! function(FF) {
      for (var cF = 0; cF < 256; ++cF) {
        var IF = cF,
          KF = cF,
          sF = 7;
        for (IF >>>= 1; IF; IF >>>= 1) KF <<= 1, KF |= 1 & IF, --sF;
        FF[cF] = KF << sF & 255
      }
    }(KF), cF.reverse = function(FF) {
      return KF[255 & FF] << 24 | KF[FF >>> 8 & 255] << 16 | KF[FF >>> 16 & 255] << 8 | KF[FF >>> 24 & 255]
    }, cF.interleave2 = function(FF, cF) {
      return (FF = 1431655765 & ((FF = 858993459 & ((FF = 252645135 & ((FF = 16711935 & ((FF &= 65535) | FF << 8)) | FF << 4)) | FF << 2)) | FF << 1)) | (cF = 1431655765 & ((cF = 858993459 & ((cF = 252645135 & ((cF = 16711935 & ((cF &= 65535) | cF << 8)) | cF << 4)) | cF << 2)) | cF << 1)) << 1
    }, cF.deinterleave2 = function(FF, cF) {
      return (FF = 65535 & ((FF = 16711935 & ((FF = 252645135 & ((FF = 858993459 & ((FF = FF >>> cF & 1431655765) | FF >>> 1)) | FF >>> 2)) | FF >>> 4)) | FF >>> 16)) << 16 >> 16
    }, cF.interleave3 = function(FF, cF, IF) {
      return FF = 1227133513 & ((FF = 3272356035 & ((FF = 251719695 & ((FF = 4278190335 & ((FF &= 1023) | FF << 16)) | FF << 8)) | FF << 4)) | FF << 2), (FF |= (cF = 1227133513 & ((cF = 3272356035 & ((cF = 251719695 & ((cF = 4278190335 & ((cF &= 1023) | cF << 16)) | cF << 8)) | cF << 4)) | cF << 2)) << 1) | (IF = 1227133513 & ((IF = 3272356035 & ((IF = 251719695 & ((IF = 4278190335 & ((IF &= 1023) | IF << 16)) | IF << 8)) | IF << 4)) | IF << 2)) << 2
    }, cF.deinterleave3 = function(FF, cF) {
      return (FF = 1023 & ((FF = 4278190335 & ((FF = 251719695 & ((FF = 3272356035 & ((FF = FF >>> cF & 1227133513) | FF >>> 2)) | FF >>> 4)) | FF >>> 8)) | FF >>> 16)) << 22 >> 22
    }, cF.nextCombination = function(FF) {
      var cF = FF | FF - 1;
      return cF + 1 | (~cF & -~cF) - 1 >>> IF(FF) + 1
    }
  },
  40175: (FF, cF, IF) => {
    IF.d(cF, {
      Color3: () => KF.d,
      c: () => KF.e
    });
    var KF = IF(40184);
    (0, KF.h)()
  },
  40754: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(40762);
    class sF {
      static GetPlanes(FF) {
        const cF = [];
        for (let IF = 0; IF < 6; IF++) cF.push(new KF.d(0, 0, 0, 0));
        return sF.GetPlanesToRef(FF, cF), cF
      }
      static GetNearPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[2], cF.normal.y = IF[7] + IF[6], cF.normal.z = IF[11] + IF[10], cF.d = IF[15] + IF[14], cF.normalize()
      }
      static GetFarPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[2], cF.normal.y = IF[7] - IF[6], cF.normal.z = IF[11] - IF[10], cF.d = IF[15] - IF[14], cF.normalize()
      }
      static GetLeftPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[0], cF.normal.y = IF[7] + IF[4], cF.normal.z = IF[11] + IF[8], cF.d = IF[15] + IF[12], cF.normalize()
      }
      static GetRightPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[0], cF.normal.y = IF[7] - IF[4], cF.normal.z = IF[11] - IF[8], cF.d = IF[15] - IF[12], cF.normalize()
      }
      static GetTopPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[1], cF.normal.y = IF[7] - IF[5], cF.normal.z = IF[11] - IF[9], cF.d = IF[15] - IF[13], cF.normalize()
      }
      static GetBottomPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[1], cF.normal.y = IF[7] + IF[5], cF.normal.z = IF[11] + IF[9], cF.d = IF[15] + IF[13], cF.normalize()
      }
      static GetPlanesToRef(FF, cF) {
        sF.GetNearPlaneToRef(FF, cF[0]), sF.GetFarPlaneToRef(FF, cF[1]), sF.GetLeftPlaneToRef(FF, cF[2]), sF.GetRightPlaneToRef(FF, cF[3]), sF.GetTopPlaneToRef(FF, cF[4]), sF.GetBottomPlaneToRef(FF, cF[5])
      }
      static IsPointInFrustum(FF, cF) {
        for (let IF = 0; IF < 6; IF++)
          if (cF[IF].dotCoordinate(FF) < 0) return !1;
        return !0
      }
    }
  },
  40762: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(40071);
    class sF {
      constructor(FF, cF, IF, sF) {
        this.normal = new KF.o(FF, cF, IF), this.d = sF
      }
      fuF() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sF(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let FF = this.normal.getHashCode();
        return FF = 397 * FF ^ this.d, FF
      }
      normalize() {
        const FF = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let cF = 0;
        return 0 !== FF && (cF = 1 / FF), this.normal.x *= cF, this.normal.y *= cF, this.normal.z *= cF, this.d *= cF, this
      }
      transform(FF) {
        const cF = sF._TmpMatrix;
        FF.invertToRef(cF);
        const IF = cF.m,
          KF = this.normal.x,
          AF = this.normal.y,
          uF = this.normal.z,
          iF = this.d,
          bF = KF * IF[0] + AF * IF[1] + uF * IF[2] + iF * IF[3],
          oF = KF * IF[4] + AF * IF[5] + uF * IF[6] + iF * IF[7],
          rF = KF * IF[8] + AF * IF[9] + uF * IF[10] + iF * IF[11],
          GF = KF * IF[12] + AF * IF[13] + uF * IF[14] + iF * IF[15];
        return new sF(bF, oF, rF, GF)
      }
      dotCoordinate(FF) {
        return this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z + this.d
      }
      copyFromPoints(FF, cF, IF) {
        const KF = cF.x - FF.x,
          sF = cF.y - FF.y,
          AF = cF.z - FF.z,
          uF = IF.x - FF.x,
          iF = IF.y - FF.y,
          bF = IF.z - FF.z,
          oF = sF * bF - AF * iF,
          rF = AF * uF - KF * bF,
          GF = KF * iF - sF * uF,
          kF = Math.sqrt(oF * oF + rF * rF + GF * GF);
        let QF;
        return QF = 0 !== kF ? 1 / kF : 0, this.normal.x = oF * QF, this.normal.y = rF * QF, this.normal.z = GF * QF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
      }
      isFrontFacingTo(FF, cF) {
        return KF.o.Dot(this.normal, FF) <= cF
      }
      signedDistanceTo(FF) {
        return KF.o.Dot(FF, this.normal) + this.d
      }
      static FromArray(FF) {
        return new sF(FF[0], FF[1], FF[2], FF[3])
      }
      static FromPoints(FF, cF, IF) {
        const KF = new sF(0, 0, 0, 0);
        return KF.copyFromPoints(FF, cF, IF), KF
      }
      static FromPositionAndNormal(FF, cF) {
        const IF = new sF(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(FF, cF, IF)
      }
      static FromPositionAndNormalToRef(FF, cF, IF) {
        return IF.normal.vy(cF), IF.normal.normalize(), IF.d = -FF.dot(IF.normal), IF
      }
      static SignedDistanceToPlaneFromPositionAndNormal(FF, cF, IF) {
        const sF = -(cF.x * FF.x + cF.y * FF.y + cF.z * FF.z);
        return KF.o.Dot(IF, cF) + sF
      }
    }
    sF._TmpMatrix = KF.e.Identity()
  },
  40068: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      Matrix: () => KF.e,
      Quaternion: () => KF.h,
      RegisterMathVector: () => KF.i,
      TmpVectors: () => KF.l,
      Vector2: () => KF.n,
      vY: () => KF.o,
      Vector4: () => KF.r
    });
    var KF = IF(40071);
    (0, KF.i)()
  },
  41073: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    class KF {
      constructor(FF, cF, IF, KF) {
        this.x = FF, this.y = cF, this.width = IF, this.height = KF
      }
      toGlobal(FF, cF) {
        return new KF(this.x * FF, this.y * cF, this.width * FF, this.height * cF)
      }
      toGlobalToRef(FF, cF, IF) {
        return IF.x = this.x * FF, IF.y = this.y * cF, IF.width = this.width * FF, IF.height = this.height * cF, this
      }
      clone() {
        return new KF(this.x, this.y, this.width, this.height)
      }
    }
  },
  40896: (FF, cF, IF) => {
    function KF() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
        const cF = 16 * Math.random() | 0;
        return ("x" === FF ? cF : 3 & cF | 8).toString(16)
      }))
    }
    IF.d(cF, {
      c: () => KF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);