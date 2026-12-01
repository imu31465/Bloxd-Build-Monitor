/*! For license information please see pvr3rl.274.b9f499c2.chunk.js.LICENSE.txt */
export const id = 274;
export const ids = [274, 281];
export const modules = {
  40605: FF => {
    FF.exports = function(FF) {
      return null != FF && null != FF.constructor && "function" === typeof FF.constructor.isBuffer && FF.constructor.isBuffer(FF)
    }
  },
  40586: (FF, jF, pF) => {
    var HF = pF(40595),
      oF = pF(40598),
      vF = pF(40605);
    pF.g.__TYPEDARRAY_POOL || (pF.g.__TYPEDARRAY_POOL = {
      UINT8: oF([32, 0]),
      UINT16: oF([32, 0]),
      UINT32: oF([32, 0]),
      INT8: oF([32, 0]),
      INT16: oF([32, 0]),
      INT32: oF([32, 0]),
      FLOAT: oF([32, 0]),
      DOUBLE: oF([32, 0]),
      DATA: oF([32, 0]),
      UINT8C: oF([32, 0]),
      BUFFER: oF([32, 0])
    });
    var WF = "undefined" !== typeof Uint8ClampedArray,
      tF = pF.g.__TYPEDARRAY_POOL;
    tF.UINT8C || (tF.UINT8C = oF([32, 0])), tF.BUFFER || (tF.BUFFER = oF([32, 0]));
    var KF = tF.DATA,
      zF = tF.BUFFER;

    function CF(FF) {
      if (FF) {
        var jF = FF.length || FF.byteLength,
          pF = HF.log2(jF);
        KF[pF].push(FF)
      }
    }

    function qF(FF) {
      FF = HF.nextPow2(FF);
      var jF = HF.log2(FF),
        pF = KF[jF];
      return pF.length > 0 ? pF.pop() : new ArrayBuffer(FF)
    }

    function gF(FF) {
      return new Uint8Array(qF(FF), 0, FF)
    }

    function iF(FF) {
      return new Uint16Array(qF(2 * FF), 0, FF)
    }

    function lF(FF) {
      return new Uint32Array(qF(4 * FF), 0, FF)
    }

    function sF(FF) {
      return new Int8Array(qF(FF), 0, FF)
    }

    function ZF(FF) {
      return new Int16Array(qF(2 * FF), 0, FF)
    }

    function yF(FF) {
      return new Int32Array(qF(4 * FF), 0, FF)
    }

    function JF(FF) {
      return new Float32Array(qF(4 * FF), 0, FF)
    }

    function RF(FF) {
      return new Float64Array(qF(8 * FF), 0, FF)
    }

    function DF(FF) {
      return WF ? new Uint8ClampedArray(qF(FF), 0, FF) : gF(FF)
    }

    function hF(FF) {
      return new DataView(qF(FF), 0, FF)
    }
    jF.free = function(FF) {
      if (vF(FF)) zF[HF.log2(FF.length)].push(FF);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(FF) && (FF = FF.buffer), !FF) return;
        var jF = FF.length || FF.byteLength,
          pF = 0 | HF.log2(jF);
        KF[pF].push(FF)
      }
    }, jF.freeUint8 = jF.freeUint16 = jF.freeUint32 = jF.freeInt8 = jF.freeInt16 = jF.freeInt32 = jF.freeFloat32 = jF.freeFloat = jF.freeFloat64 = jF.freeDouble = jF.freeUint8Clamped = jF.freeDataView = function(FF) {
      CF(FF.buffer)
    }, jF.freeArrayBuffer = CF, jF.freeBuffer = function(FF) {
      zF[HF.log2(FF.length)].push(FF)
    }, jF.malloc = function(FF, jF) {
      if (void 0 === jF || "arraybuffer" === jF) return qF(FF);
      switch (jF) {
        case "uint8":
          return gF(FF);
        case "uint16":
          return iF(FF);
        case "uint32":
          return lF(FF);
        case "int8":
          return sF(FF);
        case "int16":
          return ZF(FF);
        case "int32":
          return yF(FF);
        case "float":
        case "float32":
          return JF(FF);
        case "double":
        case "float64":
          return RF(FF);
        case "uint8_clamped":
          return DF(FF);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return hF(FF);
        default:
          return null
      }
      return null
    }, jF.mallocArrayBuffer = qF, jF.mallocUint8 = gF, jF.mallocUint16 = iF, jF.mallocUint32 = lF, jF.mallocInt8 = sF, jF.mallocInt16 = ZF, jF.mallocInt32 = yF, jF.mallocFloat32 = jF.mallocFloat = JF, jF.mallocFloat64 = jF.mallocDouble = RF, jF.mallocUint8Clamped = DF, jF.mallocDataView = hF, jF.clearCache = function() {
      for (var FF = 0; FF < 32; ++FF) tF.UINT8[FF].length = 0, tF.UINT16[FF].length = 0, tF.UINT32[FF].length = 0, tF.INT8[FF].length = 0, tF.INT16[FF].length = 0, tF.INT32[FF].length = 0, tF.FLOAT[FF].length = 0, tF.DOUBLE[FF].length = 0, tF.UINT8C[FF].length = 0, KF[FF].length = 0, zF[FF].length = 0
    }
  },
  40595: (FF, jF) => {
    function pF(FF) {
      var jF = 32;
      return (FF &= -FF) && jF--, 65535 & FF && (jF -= 16), 16711935 & FF && (jF -= 8), 252645135 & FF && (jF -= 4), 858993459 & FF && (jF -= 2), 1431655765 & FF && (jF -= 1), jF
    }
    jF.INT_BITS = 32, jF.INT_MAX = 2147483647, jF.INT_MIN = -1 << 31, jF.sign = function(FF) {
      return (FF > 0) - (FF < 0)
    }, jF.abs = function(FF) {
      var jF = FF >> 31;
      return (FF ^ jF) - jF
    }, jF.min = function(FF, jF) {
      return jF ^ (FF ^ jF) & -(FF < jF)
    }, jF.max = function(FF, jF) {
      return FF ^ (FF ^ jF) & -(FF < jF)
    }, jF.isPow2 = function(FF) {
      return !(FF & FF - 1) && !!FF
    }, jF.log2 = function(FF) {
      var jF, pF;
      return jF = (FF > 65535) << 4, jF |= pF = ((FF >>>= jF) > 255) << 3, jF |= pF = ((FF >>>= pF) > 15) << 2, (jF |= pF = ((FF >>>= pF) > 3) << 1) | (FF >>>= pF) >> 1
    }, jF.log10 = function(FF) {
      return FF >= 1e9 ? 9 : FF >= 1e8 ? 8 : FF >= 1e7 ? 7 : FF >= 1e6 ? 6 : FF >= 1e5 ? 5 : FF >= 1e4 ? 4 : FF >= 1e3 ? 3 : FF >= 100 ? 2 : FF >= 10 ? 1 : 0
    }, jF.popCount = function(FF) {
      return 16843009 * ((FF = (858993459 & (FF -= FF >>> 1 & 1431655765)) + (FF >>> 2 & 858993459)) + (FF >>> 4) & 252645135) >>> 24
    }, jF.countTrailingZeros = pF, jF.nextPow2 = function(FF) {
      return FF += 0 === FF, --FF, FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) + 1
    }, jF.prevPow2 = function(FF) {
      return FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) - (FF >>> 1)
    }, jF.parity = function(FF) {
      return FF ^= FF >>> 16, FF ^= FF >>> 8, FF ^= FF >>> 4, 27030 >>> (FF &= 15) & 1
    };
    var HF = new Array(256);
    ! function(FF) {
      for (var jF = 0; jF < 256; ++jF) {
        var pF = jF,
          HF = jF,
          oF = 7;
        for (pF >>>= 1; pF; pF >>>= 1) HF <<= 1, HF |= 1 & pF, --oF;
        FF[jF] = HF << oF & 255
      }
    }(HF), jF.reverse = function(FF) {
      return HF[255 & FF] << 24 | HF[FF >>> 8 & 255] << 16 | HF[FF >>> 16 & 255] << 8 | HF[FF >>> 24 & 255]
    }, jF.interleave2 = function(FF, jF) {
      return (FF = 1431655765 & ((FF = 858993459 & ((FF = 252645135 & ((FF = 16711935 & ((FF &= 65535) | FF << 8)) | FF << 4)) | FF << 2)) | FF << 1)) | (jF = 1431655765 & ((jF = 858993459 & ((jF = 252645135 & ((jF = 16711935 & ((jF &= 65535) | jF << 8)) | jF << 4)) | jF << 2)) | jF << 1)) << 1
    }, jF.deinterleave2 = function(FF, jF) {
      return (FF = 65535 & ((FF = 16711935 & ((FF = 252645135 & ((FF = 858993459 & ((FF = FF >>> jF & 1431655765) | FF >>> 1)) | FF >>> 2)) | FF >>> 4)) | FF >>> 16)) << 16 >> 16
    }, jF.interleave3 = function(FF, jF, pF) {
      return FF = 1227133513 & ((FF = 3272356035 & ((FF = 251719695 & ((FF = 4278190335 & ((FF &= 1023) | FF << 16)) | FF << 8)) | FF << 4)) | FF << 2), (FF |= (jF = 1227133513 & ((jF = 3272356035 & ((jF = 251719695 & ((jF = 4278190335 & ((jF &= 1023) | jF << 16)) | jF << 8)) | jF << 4)) | jF << 2)) << 1) | (pF = 1227133513 & ((pF = 3272356035 & ((pF = 251719695 & ((pF = 4278190335 & ((pF &= 1023) | pF << 16)) | pF << 8)) | pF << 4)) | pF << 2)) << 2
    }, jF.deinterleave3 = function(FF, jF) {
      return (FF = 1023 & ((FF = 4278190335 & ((FF = 251719695 & ((FF = 3272356035 & ((FF = FF >>> jF & 1227133513) | FF >>> 2)) | FF >>> 4)) | FF >>> 8)) | FF >>> 16)) << 22 >> 22
    }, jF.nextCombination = function(FF) {
      var jF = FF | FF - 1;
      return jF + 1 | (~jF & -~jF) - 1 >>> pF(FF) + 1
    }
  },
  40577: (FF, jF, pF) => {
    FF.exports = function(FF, jF, pF) {
      switch (arguments.length) {
        case 1:
          return HF = [], zF(oF = FF, oF, CF, !0), HF;
        case 2:
          return "function" === typeof jF ? zF(FF, FF, jF, !0) : function(FF, jF) {
            return HF = [], zF(FF, jF, CF, !1), HF
          }(FF, jF);
        case 3:
          return zF(FF, jF, pF, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var oF
    };
    var HF, oF = pF(40586),
      vF = pF(40611),
      WF = pF(40629);

    function tF(FF, jF) {
      for (var pF = 0; pF < FF; ++pF)
        if (!(jF[pF] <= jF[pF + FF])) return !0;
      return !1
    }

    function KF(FF, jF, pF, HF) {
      for (var oF = 0, vF = 0, WF = 0, KF = FF.length; WF < KF; ++WF) {
        var zF = FF[WF];
        if (!tF(jF, zF)) {
          for (var CF = 0; CF < 2 * jF; ++CF) pF[oF++] = zF[CF];
          HF[vF++] = WF
        }
      }
      return vF
    }

    function zF(FF, jF, pF, HF) {
      var tF = FF.length,
        zF = jF.length;
      if (!(tF <= 0 || zF <= 0)) {
        var CF = FF[0].length >>> 1;
        if (!(CF <= 0)) {
          var qF, gF = oF.mallocDouble(2 * CF * tF),
            iF = oF.mallocInt32(tF);
          if ((tF = KF(FF, CF, gF, iF)) > 0) {
            if (1 === CF && HF) vF.init(tF), qF = vF.sweepComplete(CF, pF, 0, tF, gF, iF, 0, tF, gF, iF);
            else {
              var lF = oF.mallocDouble(2 * CF * zF),
                sF = oF.mallocInt32(zF);
              (zF = KF(jF, CF, lF, sF)) > 0 && (vF.init(tF + zF), qF = 1 === CF ? vF.sweepBipartite(CF, pF, 0, tF, gF, iF, 0, zF, lF, sF) : WF(CF, pF, HF, tF, gF, iF, zF, lF, sF), oF.free(lF), oF.free(sF))
            }
            oF.free(gF), oF.free(iF)
          }
          return qF
        }
      }
    }

    function CF(FF, jF) {
      HF.push([FF, jF])
    }
  },
  40633: (FF, jF) => {
    var pF = "d",
      HF = "ax",
      oF = "fp",
      vF = "es",
      WF = "rs",
      tF = "re",
      KF = "rb",
      zF = "bs",
      CF = "be",
      qF = "bb",
      gF = [pF, HF, "vv", WF, tF, KF, "ri", zF, CF, qF, "bi"];

    function iF(FF) {
      var jF = "bruteForce" + (FF ? "Full" : "Partial"),
        HF = [],
        WF = gF.slice();
      FF || WF.splice(3, 0, oF);
      var tF = ["function " + jF + "(" + WF.join() + "){"];

      function KF(jF, oF) {
        var WF = function(FF, jF, HF) {
          var oF = "bruteForce" + (FF ? "Red" : "Blue") + (jF ? "Flip" : "") + (HF ? "Full" : ""),
            WF = ["function ", oF, "(", gF.join(), "){", "var ", vF, "=2*", pF, ";"],
            tF = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            KF = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (HF ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return FF ? WF.push(tF, "Q", ":", KF) : WF.push(KF, "Q", ":", tF), HF ? WF.push("if(y1<x0||x1<y0)continue;") : jF ? WF.push("if(y0<=x0||x1<y0)continue;") : WF.push("if(y0<x0||x1<y0)continue;"), WF.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), jF ? WF.push("yi,xi") : WF.push("xi,yi"), WF.push(");if(rv!==void 0)return rv;}}}"), {
            name: oF,
            code: WF.join("")
          }
        }(jF, oF, FF);
        HF.push(WF.code), tF.push("return " + WF.name + "(" + gF.join() + ");")
      }
      tF.push("if(re-rs>be-bs){"), FF ? (KF(!0, !1), tF.push("}else{"), KF(!1, !1)) : (tF.push("if(fp){"), KF(!0, !0), tF.push("}else{"), KF(!0, !1), tF.push("}}else{if(fp){"), KF(!1, !0), tF.push("}else{"), KF(!1, !1), tF.push("}")), tF.push("}}return " + jF);
      var zF = HF.join("") + tF.join("");
      return new Function(zF)()
    }
    jF.partial = iF(!1), jF.full = iF(!0)
  },
  40629: (FF, jF, pF) => {
    FF.exports = function(FF, jF, pF, vF, CF, mF, IF, MF, TF) {
      ! function(FF, jF) {
        var pF = 8 * oF.log2(jF + 1) * (FF + 1) | 0,
          vF = oF.nextPow2(DF * pF);
        bF.length < vF && (HF.free(bF), bF = HF.mallocInt32(vF));
        var WF = oF.nextPow2(hF * pF);
        OF.length < WF && (HF.free(OF), OF = HF.mallocDouble(WF))
      }(FF, vF + IF);
      var LF, xF = 0,
        fF = 2 * FF;
      YF(xF++, 0, 0, vF, 0, IF, pF ? 16 : 0, -1 / 0, 1 / 0), pF || YF(xF++, 0, 0, IF, 0, vF, 1, -1 / 0, 1 / 0);
      for (; xF > 0;) {
        var aF = (xF -= 1) * DF,
          VF = bF[aF],
          EF = bF[aF + 1],
          dF = bF[aF + 2],
          nF = bF[aF + 3],
          BF = bF[aF + 4],
          AF = bF[aF + 5],
          UF = xF * hF,
          eF = OF[UF],
          GF = OF[UF + 1],
          SF = 1 & AF,
          wF = !!(16 & AF),
          cF = CF,
          uF = mF,
          rF = MF,
          kF = TF;
        if (SF && (cF = MF, uF = TF, rF = CF, kF = mF), !(2 & AF && EF >= (dF = ZF(FF, VF, EF, dF, cF, uF, GF))) && !(4 & AF && (EF = yF(FF, VF, EF, dF, cF, uF, eF)) >= dF)) {
          var PF = dF - EF,
            NF = BF - nF;
          if (wF) {
            if (FF * PF * (PF + NF) < iF) {
              if (void 0 !== (LF = KF.scanComplete(FF, VF, jF, EF, dF, cF, uF, nF, BF, rF, kF))) return LF;
              continue
            }
          } else {
            if (FF * Math.min(PF, NF) < qF) {
              if (void 0 !== (LF = WF(FF, VF, jF, SF, EF, dF, cF, uF, nF, BF, rF, kF))) return LF;
              continue
            }
            if (FF * PF * NF < gF) {
              if (void 0 !== (LF = KF.scanBipartite(FF, VF, jF, SF, EF, dF, cF, uF, nF, BF, rF, kF))) return LF;
              continue
            }
          }
          var Fj = lF(FF, VF, EF, dF, cF, uF, eF, GF);
          if (EF < Fj)
            if (FF * (Fj - EF) < qF) {
              if (void 0 !== (LF = tF(FF, VF + 1, jF, EF, Fj, cF, uF, nF, BF, rF, kF))) return LF
            } else if (VF === FF - 2) {
            if (void 0 !== (LF = SF ? KF.sweepBipartite(FF, jF, nF, BF, rF, kF, EF, Fj, cF, uF) : KF.sweepBipartite(FF, jF, EF, Fj, cF, uF, nF, BF, rF, kF))) return LF
          } else YF(xF++, VF + 1, EF, Fj, nF, BF, SF, -1 / 0, 1 / 0), YF(xF++, VF + 1, nF, BF, EF, Fj, 1 ^ SF, -1 / 0, 1 / 0);
          if (Fj < dF) {
            var jj = zF(FF, VF, nF, BF, rF, kF),
              pj = rF[fF * jj + VF],
              Hj = sF(FF, VF, jj, BF, rF, kF, pj);
            if (Hj < BF && YF(xF++, VF, Fj, dF, Hj, BF, (4 | SF) + (wF ? 16 : 0), pj, GF), nF < jj && YF(xF++, VF, Fj, dF, nF, jj, (2 | SF) + (wF ? 16 : 0), eF, pj), jj + 1 === Hj) {
              if (void 0 !== (LF = wF ? QF(FF, VF, jF, Fj, dF, cF, uF, jj, rF, kF[jj]) : XF(FF, VF, jF, SF, Fj, dF, cF, uF, jj, rF, kF[jj]))) return LF
            } else if (jj < Hj) {
              var oj;
              if (wF) {
                if (Fj < (oj = JF(FF, VF, Fj, dF, cF, uF, pj))) {
                  var vj = sF(FF, VF, Fj, oj, cF, uF, pj);
                  if (VF === FF - 2) {
                    if (Fj < vj && void 0 !== (LF = KF.sweepComplete(FF, jF, Fj, vj, cF, uF, jj, Hj, rF, kF))) return LF;
                    if (vj < oj && void 0 !== (LF = KF.sweepBipartite(FF, jF, vj, oj, cF, uF, jj, Hj, rF, kF))) return LF
                  } else Fj < vj && YF(xF++, VF + 1, Fj, vj, jj, Hj, 16, -1 / 0, 1 / 0), vj < oj && (YF(xF++, VF + 1, vj, oj, jj, Hj, 0, -1 / 0, 1 / 0), YF(xF++, VF + 1, jj, Hj, vj, oj, 1, -1 / 0, 1 / 0))
                }
              } else Fj < (oj = SF ? RF(FF, VF, Fj, dF, cF, uF, pj) : JF(FF, VF, Fj, dF, cF, uF, pj)) && (VF === FF - 2 ? LF = SF ? KF.sweepBipartite(FF, jF, jj, Hj, rF, kF, Fj, oj, cF, uF) : KF.sweepBipartite(FF, jF, Fj, oj, cF, uF, jj, Hj, rF, kF) : (YF(xF++, VF + 1, Fj, oj, jj, Hj, SF, -1 / 0, 1 / 0), YF(xF++, VF + 1, jj, Hj, Fj, oj, 1 ^ SF, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var HF = pF(40586),
      oF = pF(40595),
      vF = pF(40633),
      WF = vF.partial,
      tF = vF.full,
      KF = pF(40611),
      zF = pF(40636),
      CF = pF(40641),
      qF = 128,
      gF = 1 << 22,
      iF = 1 << 22,
      lF = CF("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      sF = CF("lo===p0", ["p0"]),
      ZF = CF("lo<p0", ["p0"]),
      yF = CF("hi<=p0", ["p0"]),
      JF = CF("lo<=p0&&p0<=hi", ["p0"]),
      RF = CF("lo<p0&&p0<=hi", ["p0"]),
      DF = 6,
      hF = 2,
      bF = HF.mallocInt32(1024),
      OF = HF.mallocDouble(1024);

    function YF(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
      var zF = DF * FF;
      bF[zF] = jF, bF[zF + 1] = pF, bF[zF + 2] = HF, bF[zF + 3] = oF, bF[zF + 4] = vF, bF[zF + 5] = WF;
      var CF = hF * FF;
      OF[CF] = tF, OF[CF + 1] = KF
    }

    function XF(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
      var qF = 2 * FF,
        gF = KF * qF,
        iF = zF[gF + jF];
      FF: for (var lF = oF, sF = oF * qF; lF < vF; ++lF, sF += qF) {
        var ZF = WF[sF + jF],
          yF = WF[sF + jF + FF];
        if (!(iF < ZF || yF < iF) && (!HF || iF !== ZF)) {
          for (var JF, RF = tF[lF], DF = jF + 1; DF < FF; ++DF) {
            ZF = WF[sF + DF], yF = WF[sF + DF + FF];
            var hF = zF[gF + DF],
              bF = zF[gF + DF + FF];
            if (yF < hF || bF < ZF) continue FF
          }
          if (void 0 !== (JF = HF ? pF(CF, RF) : pF(RF, CF))) return JF
        }
      }
    }

    function QF(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
      var CF = 2 * FF,
        qF = tF * CF,
        gF = KF[qF + jF];
      FF: for (var iF = HF, lF = HF * CF; iF < oF; ++iF, lF += CF) {
        var sF = WF[iF];
        if (sF !== zF) {
          var ZF = vF[lF + jF],
            yF = vF[lF + jF + FF];
          if (!(gF < ZF || yF < gF)) {
            for (var JF = jF + 1; JF < FF; ++JF) {
              ZF = vF[lF + JF], yF = vF[lF + JF + FF];
              var RF = KF[qF + JF],
                DF = KF[qF + JF + FF];
              if (yF < RF || DF < ZF) continue FF
            }
            var hF = pF(sF, zF);
            if (void 0 !== hF) return hF
          }
        }
      }
    }
  },
  40636: (FF, jF, pF) => {
    FF.exports = function(FF, jF, pF, WF, tF, KF) {
      if (WF <= pF + 1) return pF;
      var zF = pF,
        CF = WF,
        qF = WF + pF >>> 1,
        gF = 2 * FF,
        iF = qF,
        lF = tF[gF * qF + jF];
      for (; zF < CF;) {
        if (CF - zF < oF) {
          vF(FF, jF, zF, CF, tF, KF), lF = tF[gF * qF + jF];
          break
        }
        var sF = CF - zF,
          ZF = Math.random() * sF + zF | 0,
          yF = tF[gF * ZF + jF],
          JF = Math.random() * sF + zF | 0,
          RF = tF[gF * JF + jF],
          DF = Math.random() * sF + zF | 0,
          hF = tF[gF * DF + jF];
        yF <= RF ? hF >= RF ? (iF = JF, lF = RF) : yF >= hF ? (iF = ZF, lF = yF) : (iF = DF, lF = hF) : RF >= hF ? (iF = JF, lF = RF) : hF >= yF ? (iF = ZF, lF = yF) : (iF = DF, lF = hF);
        for (var bF = gF * (CF - 1), OF = gF * iF, YF = 0; YF < gF; ++YF, ++bF, ++OF) {
          var XF = tF[bF];
          tF[bF] = tF[OF], tF[OF] = XF
        }
        var QF = KF[CF - 1];
        KF[CF - 1] = KF[iF], KF[iF] = QF;
        for (bF = gF * (CF - 1), OF = gF * (iF = HF(FF, jF, zF, CF - 1, tF, KF, lF)), YF = 0; YF < gF; ++YF, ++bF, ++OF) {
          XF = tF[bF];
          tF[bF] = tF[OF], tF[OF] = XF
        }
        QF = KF[CF - 1];
        if (KF[CF - 1] = KF[iF], KF[iF] = QF, qF < iF) {
          for (CF = iF - 1; zF < CF && tF[gF * (CF - 1) + jF] === lF;) CF -= 1;
          CF += 1
        } else {
          if (!(iF < qF)) break;
          for (zF = iF + 1; zF < CF && tF[gF * zF + jF] === lF;) zF += 1
        }
      }
      return HF(FF, jF, pF, qF, tF, KF, tF[gF * qF + jF])
    };
    var HF = pF(40641)("lo<p0", ["p0"]),
      oF = 8;

    function vF(FF, jF, pF, HF, oF, vF) {
      for (var WF = 2 * FF, tF = WF * (pF + 1) + jF, KF = pF + 1; KF < HF; ++KF, tF += WF)
        for (var zF = oF[tF], CF = KF, qF = WF * (KF - 1); CF > pF && oF[qF + jF] > zF; --CF, qF -= WF) {
          for (var gF = qF, iF = qF + WF, lF = 0; lF < WF; ++lF, ++gF, ++iF) {
            var sF = oF[gF];
            oF[gF] = oF[iF], oF[iF] = sF
          }
          var ZF = vF[CF];
          vF[CF] = vF[CF - 1], vF[CF - 1] = ZF
        }
    }
  },
  40641: FF => {
    FF.exports = function(FF, pF) {
      var HF = "abcdef".split("").concat(pF),
        oF = [];
      FF.indexOf("lo") >= 0 && oF.push("lo=e[k+n]");
      FF.indexOf("hi") >= 0 && oF.push("hi=e[k+o]");
      return HF.push(jF.replace("_", oF.join()).replace("$", FF)), Function.apply(void 0, HF)
    };
    var jF = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  40620: FF => {
    FF.exports = function(FF, HF) {
      HF <= 4 * jF ? pF(0, HF - 1, FF) : zF(0, HF - 1, FF)
    };
    var jF = 32;

    function pF(FF, jF, pF) {
      for (var HF = 2 * (FF + 1), oF = FF + 1; oF <= jF; ++oF) {
        for (var vF = pF[HF++], WF = pF[HF++], tF = oF, KF = HF - 2; tF-- > FF;) {
          var zF = pF[KF - 2],
            CF = pF[KF - 1];
          if (zF < vF) break;
          if (zF === vF && CF < WF) break;
          pF[KF] = zF, pF[KF + 1] = CF, KF -= 2
        }
        pF[KF] = vF, pF[KF + 1] = WF
      }
    }

    function HF(FF, jF, pF) {
      jF *= 2;
      var HF = pF[FF *= 2],
        oF = pF[FF + 1];
      pF[FF] = pF[jF], pF[FF + 1] = pF[jF + 1], pF[jF] = HF, pF[jF + 1] = oF
    }

    function oF(FF, jF, pF) {
      jF *= 2, pF[FF *= 2] = pF[jF], pF[FF + 1] = pF[jF + 1]
    }

    function vF(FF, jF, pF, HF) {
      jF *= 2, pF *= 2;
      var oF = HF[FF *= 2],
        vF = HF[FF + 1];
      HF[FF] = HF[jF], HF[FF + 1] = HF[jF + 1], HF[jF] = HF[pF], HF[jF + 1] = HF[pF + 1], HF[pF] = oF, HF[pF + 1] = vF
    }

    function WF(FF, jF, pF, HF, oF) {
      jF *= 2, oF[FF *= 2] = oF[jF], oF[jF] = pF, oF[FF + 1] = oF[jF + 1], oF[jF + 1] = HF
    }

    function tF(FF, jF, pF) {
      jF *= 2;
      var HF = pF[FF *= 2],
        oF = pF[jF];
      return !(HF < oF) && (HF !== oF || pF[FF + 1] > pF[jF + 1])
    }

    function KF(FF, jF, pF, HF) {
      var oF = HF[FF *= 2];
      return oF < jF || oF === jF && HF[FF + 1] < pF
    }

    function zF(FF, CF, qF) {
      var gF = (CF - FF + 1) / 6 | 0,
        iF = FF + gF,
        lF = CF - gF,
        sF = FF + CF >> 1,
        ZF = sF - gF,
        yF = sF + gF,
        JF = iF,
        RF = ZF,
        DF = sF,
        hF = yF,
        bF = lF,
        OF = FF + 1,
        YF = CF - 1,
        XF = 0;
      tF(JF, RF, qF) && (XF = JF, JF = RF, RF = XF), tF(hF, bF, qF) && (XF = hF, hF = bF, bF = XF), tF(JF, DF, qF) && (XF = JF, JF = DF, DF = XF), tF(RF, DF, qF) && (XF = RF, RF = DF, DF = XF), tF(JF, hF, qF) && (XF = JF, JF = hF, hF = XF), tF(DF, hF, qF) && (XF = DF, DF = hF, hF = XF), tF(RF, bF, qF) && (XF = RF, RF = bF, bF = XF), tF(RF, DF, qF) && (XF = RF, RF = DF, DF = XF), tF(hF, bF, qF) && (XF = hF, hF = bF, bF = XF);
      for (var QF = qF[2 * RF], mF = qF[2 * RF + 1], IF = qF[2 * hF], MF = qF[2 * hF + 1], TF = 2 * JF, LF = 2 * DF, xF = 2 * bF, fF = 2 * iF, aF = 2 * sF, VF = 2 * lF, EF = 0; EF < 2; ++EF) {
        var dF = qF[TF + EF],
          nF = qF[LF + EF],
          BF = qF[xF + EF];
        qF[fF + EF] = dF, qF[aF + EF] = nF, qF[VF + EF] = BF
      }
      oF(ZF, FF, qF), oF(yF, CF, qF);
      for (var AF = OF; AF <= YF; ++AF)
        if (KF(AF, QF, mF, qF)) AF !== OF && HF(AF, OF, qF), ++OF;
        else if (!KF(AF, IF, MF, qF))
        for (;;) {
          if (KF(YF, IF, MF, qF)) {
            KF(YF, QF, mF, qF) ? (vF(AF, OF, YF, qF), ++OF, --YF) : (HF(AF, YF, qF), --YF);
            break
          }
          if (--YF < AF) break
        }
      WF(FF, OF - 1, QF, mF, qF), WF(CF, YF + 1, IF, MF, qF), OF - 2 - FF <= jF ? pF(FF, OF - 2, qF) : zF(FF, OF - 2, qF), CF - (YF + 2) <= jF ? pF(YF + 2, CF, qF) : zF(YF + 2, CF, qF), YF - OF <= jF ? pF(OF, YF, qF) : zF(OF, YF, qF)
    }
  },
  40611: (FF, jF, pF) => {
    FF.exports = {
      init: function(FF) {
        var jF = oF.nextPow2(FF);
        KF.length < jF && (HF.free(KF), KF = HF.mallocInt32(jF));
        zF.length < jF && (HF.free(zF), zF = HF.mallocInt32(jF));
        CF.length < jF && (HF.free(CF), CF = HF.mallocInt32(jF));
        qF.length < jF && (HF.free(qF), qF = HF.mallocInt32(jF));
        gF.length < jF && (HF.free(gF), gF = HF.mallocInt32(jF));
        iF.length < jF && (HF.free(iF), iF = HF.mallocInt32(jF));
        var pF = 8 * jF;
        lF.length < pF && (HF.free(lF), lF = HF.mallocDouble(pF))
      },
      sweepBipartite: function(FF, jF, pF, HF, oF, tF, gF, iF, yF, JF) {
        for (var RF = 0, DF = 2 * FF, hF = FF - 1, bF = DF - 1, OF = pF; OF < HF; ++OF) {
          var YF = tF[OF],
            XF = DF * OF;
          lF[RF++] = oF[XF + hF], lF[RF++] = -(YF + 1), lF[RF++] = oF[XF + bF], lF[RF++] = YF
        }
        for (OF = gF; OF < iF; ++OF) {
          YF = JF[OF] + WF;
          var QF = DF * OF;
          lF[RF++] = yF[QF + hF], lF[RF++] = -YF, lF[RF++] = yF[QF + bF], lF[RF++] = YF
        }
        var mF = RF >>> 1;
        vF(lF, mF);
        var IF = 0,
          MF = 0;
        for (OF = 0; OF < mF; ++OF) {
          var TF = 0 | lF[2 * OF + 1];
          if (TF >= WF) sF(CF, qF, MF--, TF = TF - WF | 0);
          else if (TF >= 0) sF(KF, zF, IF--, TF);
          else if (TF <= -WF) {
            TF = -TF - WF | 0;
            for (var LF = 0; LF < IF; ++LF) {
              if (void 0 !== (xF = jF(KF[LF], TF))) return xF
            }
            ZF(CF, qF, MF++, TF)
          } else {
            TF = -TF - 1 | 0;
            for (LF = 0; LF < MF; ++LF) {
              var xF;
              if (void 0 !== (xF = jF(TF, CF[LF]))) return xF
            }
            ZF(KF, zF, IF++, TF)
          }
        }
      },
      sweepComplete: function(FF, jF, pF, HF, oF, WF, tF, yF, JF, RF) {
        for (var DF = 0, hF = 2 * FF, bF = FF - 1, OF = hF - 1, YF = pF; YF < HF; ++YF) {
          var XF = WF[YF] + 1 << 1,
            QF = hF * YF;
          lF[DF++] = oF[QF + bF], lF[DF++] = -XF, lF[DF++] = oF[QF + OF], lF[DF++] = XF
        }
        for (YF = tF; YF < yF; ++YF) {
          XF = RF[YF] + 1 << 1;
          var mF = hF * YF;
          lF[DF++] = JF[mF + bF], lF[DF++] = 1 | -XF, lF[DF++] = JF[mF + OF], lF[DF++] = 1 | XF
        }
        var IF = DF >>> 1;
        vF(lF, IF);
        var MF = 0,
          TF = 0,
          LF = 0;
        for (YF = 0; YF < IF; ++YF) {
          var xF = 0 | lF[2 * YF + 1],
            fF = 1 & xF;
          if (YF < IF - 1 && xF >> 1 === lF[2 * YF + 3] >> 1 && (fF = 2, YF += 1), xF < 0) {
            for (var aF = -(xF >> 1) - 1, VF = 0; VF < LF; ++VF) {
              if (void 0 !== (EF = jF(gF[VF], aF))) return EF
            }
            if (0 !== fF)
              for (VF = 0; VF < MF; ++VF) {
                if (void 0 !== (EF = jF(KF[VF], aF))) return EF
              }
            if (1 !== fF)
              for (VF = 0; VF < TF; ++VF) {
                var EF;
                if (void 0 !== (EF = jF(CF[VF], aF))) return EF
              }
            0 === fF ? ZF(KF, zF, MF++, aF) : 1 === fF ? ZF(CF, qF, TF++, aF) : 2 === fF && ZF(gF, iF, LF++, aF)
          } else {
            aF = (xF >> 1) - 1;
            0 === fF ? sF(KF, zF, MF--, aF) : 1 === fF ? sF(CF, qF, TF--, aF) : 2 === fF && sF(gF, iF, LF--, aF)
          }
        }
      },
      scanBipartite: function(FF, jF, pF, HF, oF, tF, CF, qF, gF, iF, yF, JF) {
        var RF = 0,
          DF = 2 * FF,
          hF = jF,
          bF = jF + FF,
          OF = 1,
          YF = 1;
        HF ? YF = WF : OF = WF;
        for (var XF = oF; XF < tF; ++XF) {
          var QF = XF + OF,
            mF = DF * XF;
          lF[RF++] = CF[mF + hF], lF[RF++] = -QF, lF[RF++] = CF[mF + bF], lF[RF++] = QF
        }
        for (XF = gF; XF < iF; ++XF) {
          QF = XF + YF;
          var IF = DF * XF;
          lF[RF++] = yF[IF + hF], lF[RF++] = -QF
        }
        var MF = RF >>> 1;
        vF(lF, MF);
        var TF = 0;
        for (XF = 0; XF < MF; ++XF) {
          var LF = 0 | lF[2 * XF + 1];
          if (LF < 0) {
            var xF = !1;
            if ((QF = -LF) >= WF ? (xF = !HF, QF -= WF) : (xF = !!HF, QF -= 1), xF) ZF(KF, zF, TF++, QF);
            else {
              var fF = JF[QF],
                aF = DF * QF,
                VF = yF[aF + jF + 1],
                EF = yF[aF + jF + 1 + FF];
              FF: for (var dF = 0; dF < TF; ++dF) {
                var nF = KF[dF],
                  BF = DF * nF;
                if (!(EF < CF[BF + jF + 1] || CF[BF + jF + 1 + FF] < VF)) {
                  for (var AF = jF + 2; AF < FF; ++AF)
                    if (yF[aF + AF + FF] < CF[BF + AF] || CF[BF + AF + FF] < yF[aF + AF]) continue FF;
                  var UF, eF = qF[nF];
                  if (void 0 !== (UF = HF ? pF(fF, eF) : pF(eF, fF))) return UF
                }
              }
            }
          } else sF(KF, zF, TF--, LF - OF)
        }
      },
      scanComplete: function(FF, jF, pF, HF, oF, tF, zF, CF, qF, gF, iF) {
        for (var sF = 0, ZF = 2 * FF, yF = jF, JF = jF + FF, RF = HF; RF < oF; ++RF) {
          var DF = RF + WF,
            hF = ZF * RF;
          lF[sF++] = tF[hF + yF], lF[sF++] = -DF, lF[sF++] = tF[hF + JF], lF[sF++] = DF
        }
        for (RF = CF; RF < qF; ++RF) {
          DF = RF + 1;
          var bF = ZF * RF;
          lF[sF++] = gF[bF + yF], lF[sF++] = -DF
        }
        var OF = sF >>> 1;
        vF(lF, OF);
        var YF = 0;
        for (RF = 0; RF < OF; ++RF) {
          var XF = 0 | lF[2 * RF + 1];
          if (XF < 0) {
            if ((DF = -XF) >= WF) KF[YF++] = DF - WF;
            else {
              var QF = iF[DF -= 1],
                mF = ZF * DF,
                IF = gF[mF + jF + 1],
                MF = gF[mF + jF + 1 + FF];
              FF: for (var TF = 0; TF < YF; ++TF) {
                var LF = KF[TF],
                  xF = zF[LF];
                if (xF === QF) break;
                var fF = ZF * LF;
                if (!(MF < tF[fF + jF + 1] || tF[fF + jF + 1 + FF] < IF)) {
                  for (var aF = jF + 2; aF < FF; ++aF)
                    if (gF[mF + aF + FF] < tF[fF + aF] || tF[fF + aF + FF] < gF[mF + aF]) continue FF;
                  var VF = pF(xF, QF);
                  if (void 0 !== VF) return VF
                }
              }
            }
          } else {
            for (DF = XF - WF, TF = YF - 1; TF >= 0; --TF)
              if (KF[TF] === DF) {
                for (aF = TF + 1; aF < YF; ++aF) KF[aF - 1] = KF[aF];
                break
              }-- YF
          }
        }
      }
    };
    var HF = pF(40586),
      oF = pF(40595),
      vF = pF(40620),
      WF = 1 << 28,
      tF = 1024,
      KF = HF.mallocInt32(tF),
      zF = HF.mallocInt32(tF),
      CF = HF.mallocInt32(tF),
      qF = HF.mallocInt32(tF),
      gF = HF.mallocInt32(tF),
      iF = HF.mallocInt32(tF),
      lF = HF.mallocDouble(8192);

    function sF(FF, jF, pF, HF) {
      var oF = jF[HF],
        vF = FF[pF - 1];
      FF[oF] = vF, jF[vF] = oF
    }

    function ZF(FF, jF, pF, HF) {
      FF[pF] = HF, jF[HF] = pF
    }
  },
  40598: FF => {
    function jF(FF, pF, HF) {
      var oF = 0 | FF[HF];
      if (oF <= 0) return [];
      var vF, WF = new Array(oF);
      if (HF === FF.length - 1)
        for (vF = 0; vF < oF; ++vF) WF[vF] = pF;
      else
        for (vF = 0; vF < oF; ++vF) WF[vF] = jF(FF, pF, HF + 1);
      return WF
    }
    FF.exports = function(FF, pF) {
      switch ("undefined" === typeof pF && (pF = 0), typeof FF) {
        case "number":
          if (FF > 0) return function(FF, jF) {
            var pF, HF;
            for (pF = new Array(FF), HF = 0; HF < FF; ++HF) pF[HF] = jF;
            return pF
          }(0 | FF, pF);
          break;
        case "object":
          if ("number" === typeof FF.length) return jF(FF, pF, 0)
      }
      return []
    }
  },
  40542: (FF, jF, pF) => {
    FF.exports = function() {
      var FF = this;
      this.components = {}, this.comps = this.components;
      var jF = this.components,
        pF = 1,
        oF = {},
        vF = [],
        WF = [],
        tF = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function KF(FF, pF) {
        var HF = jF[pF],
          vF = oF[pF],
          WF = vF.hash[FF];
        WF && (vF.remove(FF), HF.tV && (HF.multi ? (WF.forEach((jF => {
          jF && HF.tV(FF, jF)
        })), WF.length = 0) : HF.tV(FF, WF)), tF.removals.push(vF), zF())
      }

      function zF() {
        tF.timeout || (tF.timeout = !0, setTimeout(CF, 1))
      }

      function CF() {
        tF.timeout = !1, qF()
      }

      function qF() {
        tF.multiComps.length && function(FF) {
          for (var jF = 0; jF < FF.length; jF++) {
            var {
              entID: pF,
              data: HF
            } = FF[jF], oF = HF.hash[pF];
            if (oF) {
              for (var vF = 0; vF < oF.length; vF++) oF[vF] || (oF.splice(vF, 1), vF--);
              0 === oF.length && (HF.remove(pF), tF.removals.push(HF))
            }
          }
          FF.length = 0
        }(tF.multiComps), tF.removals.length && function(FF) {
          for (var jF = 0; jF < FF.length; jF++) {
            FF[jF].flush()
          }
          FF.length = 0
        }(tF.removals)
      }
      this.Es = oF, this._systems = vF, this._renderSystems = WF, this.b_ = function(jF) {
        var HF = pF++;
        return Array.isArray(jF) && jF.forEach((jF => FF.uB(HF, jF))), HF
      }, this.deleteEntity = function(jF) {
        return Object.keys(oF).forEach((FF => {
          oF[FF].hash[jF] && KF(jF, FF)
        })), FF
      }, this.GHF = function(FF) {
        if (!FF) throw new Error("Missing component definition");
        var pF = FF.name;
        if (!pF) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof pF) throw new Error("Component name must be a string.");
        if ("" === pF) throw new Error("Component name must be a non-empty string.");
        if (oF[pF]) throw new Error(`Component ${pF} already exists.`);
        var tF = {};
        return tF.name = pF, tF.multi = !!FF.multi, tF.order = isNaN(FF.order) ? 99 : FF.order, tF.stateConstructor = FF.stateConstructor || null, tF.state = FF.state || {}, tF.rD = FF.rD || null, tF.tV = FF.tV || null, tF.system = FF.system || null, tF.LO = FF.LO || null, jF[pF] = tF, oF[pF] = new HF, oF[pF]._pendingMultiCleanup = !1, oF[pF]._multiCleanupIDs = tF.multi ? [] : null, tF.system && (vF.push(pF), vF.sort(((FF, pF) => jF[FF].order - jF[pF].order))), tF.LO && (WF.push(pF), WF.sort(((FF, pF) => jF[FF].order - jF[pF].order))), pF
      }, this.overwriteComponent = function(FF, pF) {
        var HF = jF[FF];
        if (!HF) throw new Error(`Unknown component: ${FF}`);
        if (!pF) throw new Error("Missing component definition");
        if (HF.name !== pF.name) throw new Error("Overwriting component must use the same name property.");
        var tF = {};
        tF.name = FF, tF.multi = !!pF.multi, tF.order = isNaN(pF.order) ? 99 : pF.order, tF.state = pF.state || {}, tF.rD = pF.rD || null, tF.tV = pF.tV || null, tF.system = pF.system || null, tF.LO = pF.LO || null, jF[FF] = tF, oF[FF]._pendingMultiCleanup = !1, oF[FF]._multiCleanupIDs = tF.multi ? [] : null;
        var KF = vF.indexOf(FF);
        tF.system && KF < 0 && vF.push(FF), !tF.system && KF >= 0 && vF.splice(KF, 1), vF.sort(((FF, pF) => jF[FF].order - jF[pF].order));
        var zF = WF.indexOf(FF);
        tF.LO && zF < 0 && WF.push(FF), !tF.LO && zF >= 0 && WF.splice(zF, 1), WF.sort(((FF, pF) => jF[FF].order - jF[pF].order));
        var CF = tF.state;
        return this.JB(FF).forEach((FF => {
          for (var jF in CF) jF in FF || (FF[jF] = CF[jF]);
          tF.rD && tF.rD(FF.YB, FF)
        })), FF
      }, this.deleteComponent = function(pF) {
        var HF = oF[pF];
        if (!HF) throw new Error(`Unknown component: ${pF}`);
        HF.flush(), HF.list.forEach((FF => {
          FF && KF(FF.YB || FF[0].YB, pF)
        }));
        var tF = vF.indexOf(pF),
          zF = WF.indexOf(pF);
        return tF > -1 && vF.splice(tF, 1), zF > -1 && WF.splice(zF, 1), oF[pF].dispose(), delete oF[pF], delete jF[pF], FF
      }, this.uB = function(FF, pF, HF) {
        var vF, WF = jF[pF],
          tF = oF[pF];
        if (!tF) throw new Error(`Unknown component: ${pF}.`);
        if (tF.hash[FF] && !WF.multi) throw new Error(`Entity ${FF} already has component: ${pF}.`);
        if (WF.stateConstructor) {
          if (!(vF = new WF.stateConstructor).hasOwnProperty("YB")) throw new Error(`Component ${WF.name} stateConstructor type does not have property __id`);
          Object.assign(vF, WF.state, HF)
        } else vF = {
          YB: FF,
          ...WF.state,
          ...HF
        };
        if (vF.YB = FF, WF.multi) {
          var KF = tF.hash[FF];
          KF || (KF = [], tF.add(FF, KF)), KF.push(vF)
        } else tF.add(FF, vF);
        return WF.rD && WF.rD(FF, vF), this
      }, this.ApF = function(FF, jF) {
        var pF = oF[jF];
        if (!pF) throw new Error(`Unknown component: ${jF}.`);
        return !!pF.hash[FF]
      }, this.HA = function(jF, pF) {
        if (!oF[pF]) throw new Error(`Unknown component: ${pF}.`);
        return KF(jF, pF), FF
      }, this.getState = function(FF, jF) {
        var pF = oF[jF];
        if (!pF) throw new Error(`Unknown component: ${jF}.`);
        return pF.hash[FF]
      }, this.JB = function(FF) {
        var jF = oF[FF];
        if (!jF) throw new Error(`Unknown component: ${FF}.`);
        return qF(), jF.list
      }, this.OHF = function(FF) {
        if (!oF[FF]) throw new Error(`Unknown component: ${FF}.`);
        var jF = oF[FF].hash;
        return FF => jF[FF]
      }, this.MHF = function(FF) {
        if (!oF[FF]) throw new Error(`Unknown component: ${FF}.`);
        var jF = oF[FF].hash;
        return FF => !!jF[FF]
      }, this.Mq = function(pF) {
        qF();
        for (var HF = 0; HF < vF.length; HF++) {
          var WF = vF[HF],
            tF = jF[WF],
            KF = oF[WF];
          tF.system(pF, KF.list), qF()
        }
        return FF
      }, this.render = function(pF) {
        qF();
        for (var HF = 0; HF < WF.length; HF++) {
          var vF = WF[HF],
            tF = jF[vF],
            KF = oF[vF];
          tF.LO(pF, KF.list), qF()
        }
        return FF
      }, this.removeMultiComponent = function(pF, HF, vF) {
        var WF = jF[HF],
          KF = oF[HF];
        if (!KF) throw new Error(`Unknown component: ${HF}.`);
        if (!WF.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(FF, jF, pF, HF) {
          var oF = pF.hash[FF];
          if (oF) {
            var vF = oF[HF];
            vF && (oF[HF] = null, jF.tV && jF.tV(FF, vF), tF.multiComps.push({
              entID: FF,
              data: pF
            }), zF())
          }
        }(pF, WF, KF, vF), FF
      }
    };
    var HF = pF(40551)
  },
  40551: FF => {
    function jF(FF, jF) {
      var pF = FF._map[jF];
      if (delete FF.hash[jF], delete FF._map[jF], pF === FF.list.length - 1) FF.list.pop(), FF._idList.pop();
      else {
        var HF = FF.list.pop();
        FF.list[pF] = HF;
        var oF = FF._idList.pop();
        FF._idList[pF] = oF, FF._map[oF] = pF
      }
    }
    FF.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(FF, jF) {
        if ("number" === typeof this._map[FF]) {
          var pF = this._map[FF];
          this.hash[FF] = jF, this.list[pF] = jF, this._idList[pF] = FF
        } else this._map[FF] = this.list.length, this.hash[FF] = jF, this.list.push(jF), this._idList.push(FF)
      }
      remove(FF) {
        var jF = this._map[FF];
        this.hash[FF] = null, this.list[jF] = null, this._pendingRemovals.push(FF)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var FF = 0; FF < this._pendingRemovals.length; FF++) {
          var pF = this._pendingRemovals[FF];
          null === this.hash[pF] && jF(this, pF)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  40365: (FF, jF, pF) => {
    FF = pF.nmd(FF);
    var HF = "__lodash_hash_undefined__",
      oF = 9007199254740991,
      vF = "[object Arguments]",
      WF = "[object Boolean]",
      tF = "[object Date]",
      KF = "[object Function]",
      zF = "[object GeneratorFunction]",
      CF = "[object Map]",
      qF = "[object Number]",
      gF = "[object Object]",
      iF = "[object Promise]",
      lF = "[object RegExp]",
      sF = "[object Set]",
      ZF = "[object String]",
      yF = "[object Symbol]",
      JF = "[object WeakMap]",
      RF = "[object ArrayBuffer]",
      DF = "[object DataView]",
      hF = "[object Float32Array]",
      bF = "[object Float64Array]",
      OF = "[object Int8Array]",
      YF = "[object Int16Array]",
      XF = "[object Int32Array]",
      QF = "[object Uint8Array]",
      mF = "[object Uint8ClampedArray]",
      IF = "[object Uint16Array]",
      MF = "[object Uint32Array]",
      TF = /\w*$/,
      LF = /^\[object .+?Constructor\]$/,
      xF = /^(?:0|[1-9]\d*)$/,
      fF = {};
    fF[vF] = fF["[object Array]"] = fF[RF] = fF[DF] = fF[WF] = fF[tF] = fF[hF] = fF[bF] = fF[OF] = fF[YF] = fF[XF] = fF[CF] = fF[qF] = fF[gF] = fF[lF] = fF[sF] = fF[ZF] = fF[yF] = fF[QF] = fF[mF] = fF[IF] = fF[MF] = !0, fF["[object Error]"] = fF[KF] = fF[JF] = !1;
    var aF = "object" == typeof pF.g && pF.g && pF.g.Object === Object && pF.g,
      VF = "object" == typeof self && self && self.Object === Object && self,
      EF = aF || VF || Function("return this")(),
      dF = jF && !jF.nodeType && jF,
      nF = dF && FF && !FF.nodeType && FF,
      BF = nF && nF.exports === dF;

    function AF(FF, jF) {
      return FF.set(jF[0], jF[1]), FF
    }

    function UF(FF, jF) {
      return FF.add(jF), FF
    }

    function eF(FF, jF, pF, HF) {
      var oF = -1,
        vF = FF ? FF.length : 0;
      for (HF && vF && (pF = FF[++oF]); ++oF < vF;) pF = jF(pF, FF[oF], oF, FF);
      return pF
    }

    function GF(FF) {
      var jF = !1;
      if (null != FF && "function" != typeof FF.toString) try {
        jF = !!(FF + "")
      } catch (pF) {}
      return jF
    }

    function SF(FF) {
      var jF = -1,
        pF = Array(FF.size);
      return FF.forEach((function(FF, HF) {
        pF[++jF] = [HF, FF]
      })), pF
    }

    function wF(FF, jF) {
      return function(pF) {
        return FF(jF(pF))
      }
    }

    function cF(FF) {
      var jF = -1,
        pF = Array(FF.size);
      return FF.forEach((function(FF) {
        pF[++jF] = FF
      })), pF
    }
    var uF = Array.prototype,
      rF = Function.prototype,
      kF = Object.prototype,
      PF = EF["__core-js_shared__"],
      NF = function() {
        var FF = /[^.]+$/.exec(PF && PF.keys && PF.keys.IE_PROTO || "");
        return FF ? "Symbol(src)_1." + FF : ""
      }(),
      Fj = rF.toString,
      jj = kF.hasOwnProperty,
      pj = kF.toString,
      Hj = RegExp("^" + Fj.call(jj).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      oj = BF ? EF.oq : void 0,
      vj = EF.Symbol,
      Wj = EF.Uint8Array,
      tj = wF(Object.getPrototypeOf, Object),
      Kj = Object.create,
      zj = kF.propertyIsEnumerable,
      Cj = uF.splice,
      qj = Object.getOwnPropertySymbols,
      gj = oj ? oj.isBuffer : void 0,
      ij = wF(Object.keys, Object),
      lj = Bj(EF, "DataView"),
      sj = Bj(EF, "Map"),
      Zj = Bj(EF, "Promise"),
      yj = Bj(EF, "Set"),
      Jj = Bj(EF, "WeakMap"),
      Rj = Bj(Object, "create"),
      Dj = Sj(lj),
      hj = Sj(sj),
      bj = Sj(Zj),
      Oj = Sj(yj),
      Yj = Sj(Jj),
      Xj = vj ? vj.prototype : void 0,
      Qj = Xj ? Xj.valueOf : void 0;

    function mj(FF) {
      var jF = -1,
        pF = FF ? FF.length : 0;
      for (this.clear(); ++jF < pF;) {
        var HF = FF[jF];
        this.set(HF[0], HF[1])
      }
    }

    function Ij(FF) {
      var jF = -1,
        pF = FF ? FF.length : 0;
      for (this.clear(); ++jF < pF;) {
        var HF = FF[jF];
        this.set(HF[0], HF[1])
      }
    }

    function Mj(FF) {
      var jF = -1,
        pF = FF ? FF.length : 0;
      for (this.clear(); ++jF < pF;) {
        var HF = FF[jF];
        this.set(HF[0], HF[1])
      }
    }

    function Tj(FF) {
      this.__data__ = new Ij(FF)
    }

    function Lj(FF, jF) {
      var pF = cj(FF) || function(FF) {
          return function(FF) {
            return function(FF) {
              return !!FF && "object" == typeof FF
            }(FF) && uj(FF)
          }(FF) && jj.call(FF, "callee") && (!zj.call(FF, "callee") || pj.call(FF) == vF)
        }(FF) ? function(FF, jF) {
          for (var pF = -1, HF = Array(FF); ++pF < FF;) HF[pF] = jF(pF);
          return HF
        }(FF.length, String) : [],
        HF = pF.length,
        oF = !!HF;
      for (var WF in FF) !jF && !jj.call(FF, WF) || oF && ("length" == WF || ej(WF, HF)) || pF.push(WF);
      return pF
    }

    function xj(FF, jF, pF) {
      var HF = FF[jF];
      jj.call(FF, jF) && wj(HF, pF) && (void 0 !== pF || jF in FF) || (FF[jF] = pF)
    }

    function fj(FF, jF) {
      for (var pF = FF.length; pF--;)
        if (wj(FF[pF][0], jF)) return pF;
      return -1
    }

    function aj(FF, jF, pF, HF, oF, iF, JF) {
      var LF;
      if (HF && (LF = iF ? HF(FF, oF, iF, JF) : HF(FF)), void 0 !== LF) return LF;
      if (!Pj(FF)) return FF;
      var xF = cj(FF);
      if (xF) {
        if (LF = function(FF) {
            var jF = FF.length,
              pF = FF.constructor(jF);
            jF && "string" == typeof FF[0] && jj.call(FF, "index") && (pF.index = FF.index, pF.input = FF.input);
            return pF
          }(FF), !jF) return function(FF, jF) {
          var pF = -1,
            HF = FF.length;
          jF || (jF = Array(HF));
          for (; ++pF < HF;) jF[pF] = FF[pF];
          return jF
        }(FF, LF)
      } else {
        var aF = Uj(FF),
          VF = aF == KF || aF == zF;
        if (rj(FF)) return function(FF, jF) {
          if (jF) return FF.slice();
          var pF = new FF.constructor(FF.length);
          return FF.copy(pF), pF
        }(FF, jF);
        if (aF == gF || aF == vF || VF && !iF) {
          if (GF(FF)) return iF ? FF : {};
          if (LF = function(FF) {
              return "function" != typeof FF.constructor || Gj(FF) ? {} : (jF = tj(FF), Pj(jF) ? Kj(jF) : {});
              var jF
            }(VF ? {} : FF), !jF) return function(FF, jF) {
            return dj(FF, Aj(FF), jF)
          }(FF, function(FF, jF) {
            return FF && dj(jF, Nj(jF), FF)
          }(LF, FF))
        } else {
          if (!fF[aF]) return iF ? FF : {};
          LF = function(FF, jF, pF, HF) {
            var oF = FF.constructor;
            switch (jF) {
              case RF:
                return Ej(FF);
              case WF:
              case tF:
                return new oF(+FF);
              case DF:
                return function(FF, jF) {
                  var pF = jF ? Ej(FF.buffer) : FF.buffer;
                  return new FF.constructor(pF, FF.byteOffset, FF.byteLength)
                }(FF, HF);
              case hF:
              case bF:
              case OF:
              case YF:
              case XF:
              case QF:
              case mF:
              case IF:
              case MF:
                return function(FF, jF) {
                  var pF = jF ? Ej(FF.buffer) : FF.buffer;
                  return new FF.constructor(pF, FF.byteOffset, FF.length)
                }(FF, HF);
              case CF:
                return function(FF, jF, pF) {
                  var HF = jF ? pF(SF(FF), !0) : SF(FF);
                  return eF(HF, AF, new FF.constructor)
                }(FF, HF, pF);
              case qF:
              case ZF:
                return new oF(FF);
              case lF:
                return function(FF) {
                  var jF = new FF.constructor(FF.source, TF.exec(FF));
                  return jF.lastIndex = FF.lastIndex, jF
                }(FF);
              case sF:
                return function(FF, jF, pF) {
                  var HF = jF ? pF(cF(FF), !0) : cF(FF);
                  return eF(HF, UF, new FF.constructor)
                }(FF, HF, pF);
              case yF:
                return vF = FF, Qj ? Object(Qj.call(vF)) : {}
            }
            var vF
          }(FF, aF, aj, jF)
        }
      }
      JF || (JF = new Tj);
      var EF = JF.get(FF);
      if (EF) return EF;
      if (JF.set(FF, LF), !xF) var dF = pF ? function(FF) {
        return function(FF, jF, pF) {
          var HF = jF(FF);
          return cj(FF) ? HF : function(FF, jF) {
            for (var pF = -1, HF = jF.length, oF = FF.length; ++pF < HF;) FF[oF + pF] = jF[pF];
            return FF
          }(HF, pF(FF))
        }(FF, Nj, Aj)
      }(FF) : Nj(FF);
      return function(FF, jF) {
        for (var pF = -1, HF = FF ? FF.length : 0; ++pF < HF && !1 !== jF(FF[pF], pF, FF););
      }(dF || FF, (function(oF, vF) {
        dF && (oF = FF[vF = oF]), xj(LF, vF, aj(oF, jF, pF, HF, vF, FF, JF))
      })), LF
    }

    function Vj(FF) {
      return !(!Pj(FF) || (jF = FF, NF && NF in jF)) && (kj(FF) || GF(FF) ? Hj : LF).test(Sj(FF));
      var jF
    }

    function Ej(FF) {
      var jF = new FF.constructor(FF.byteLength);
      return new Wj(jF).set(new Wj(FF)), jF
    }

    function dj(FF, jF, pF, HF) {
      pF || (pF = {});
      for (var oF = -1, vF = jF.length; ++oF < vF;) {
        var WF = jF[oF],
          tF = HF ? HF(pF[WF], FF[WF], WF, pF, FF) : void 0;
        xj(pF, WF, void 0 === tF ? FF[WF] : tF)
      }
      return pF
    }

    function nj(FF, jF) {
      var pF = FF.__data__;
      return function(FF) {
        var jF = typeof FF;
        return "string" == jF || "number" == jF || "symbol" == jF || "boolean" == jF ? "__proto__" !== FF : null === FF
      }(jF) ? pF["string" == typeof jF ? "string" : "hash"] : pF.map
    }

    function Bj(FF, jF) {
      var pF = function(FF, jF) {
        return null == FF ? void 0 : FF[jF]
      }(FF, jF);
      return Vj(pF) ? pF : void 0
    }
    mj.prototype.clear = function() {
      this.__data__ = Rj ? Rj(null) : {}
    }, mj.prototype.delete = function(FF) {
      return this.has(FF) && delete this.__data__[FF]
    }, mj.prototype.get = function(FF) {
      var jF = this.__data__;
      if (Rj) {
        var pF = jF[FF];
        return pF === HF ? void 0 : pF
      }
      return jj.call(jF, FF) ? jF[FF] : void 0
    }, mj.prototype.has = function(FF) {
      var jF = this.__data__;
      return Rj ? void 0 !== jF[FF] : jj.call(jF, FF)
    }, mj.prototype.set = function(FF, jF) {
      return this.__data__[FF] = Rj && void 0 === jF ? HF : jF, this
    }, Ij.prototype.clear = function() {
      this.__data__ = []
    }, Ij.prototype.delete = function(FF) {
      var jF = this.__data__,
        pF = fj(jF, FF);
      return !(pF < 0) && (pF == jF.length - 1 ? jF.pop() : Cj.call(jF, pF, 1), !0)
    }, Ij.prototype.get = function(FF) {
      var jF = this.__data__,
        pF = fj(jF, FF);
      return pF < 0 ? void 0 : jF[pF][1]
    }, Ij.prototype.has = function(FF) {
      return fj(this.__data__, FF) > -1
    }, Ij.prototype.set = function(FF, jF) {
      var pF = this.__data__,
        HF = fj(pF, FF);
      return HF < 0 ? pF.push([FF, jF]) : pF[HF][1] = jF, this
    }, Mj.prototype.clear = function() {
      this.__data__ = {
        hash: new mj,
        map: new(sj || Ij),
        string: new mj
      }
    }, Mj.prototype.delete = function(FF) {
      return nj(this, FF).delete(FF)
    }, Mj.prototype.get = function(FF) {
      return nj(this, FF).get(FF)
    }, Mj.prototype.has = function(FF) {
      return nj(this, FF).has(FF)
    }, Mj.prototype.set = function(FF, jF) {
      return nj(this, FF).set(FF, jF), this
    }, Tj.prototype.clear = function() {
      this.__data__ = new Ij
    }, Tj.prototype.delete = function(FF) {
      return this.__data__.delete(FF)
    }, Tj.prototype.get = function(FF) {
      return this.__data__.get(FF)
    }, Tj.prototype.has = function(FF) {
      return this.__data__.has(FF)
    }, Tj.prototype.set = function(FF, jF) {
      var pF = this.__data__;
      if (pF instanceof Ij) {
        var HF = pF.__data__;
        if (!sj || HF.length < 199) return HF.push([FF, jF]), this;
        pF = this.__data__ = new Mj(HF)
      }
      return pF.set(FF, jF), this
    };
    var Aj = qj ? wF(qj, Object) : function() {
        return []
      },
      Uj = function(FF) {
        return pj.call(FF)
      };

    function ej(FF, jF) {
      return !!(jF = null == jF ? oF : jF) && ("number" == typeof FF || xF.test(FF)) && FF > -1 && FF % 1 == 0 && FF < jF
    }

    function Gj(FF) {
      var jF = FF && FF.constructor;
      return FF === ("function" == typeof jF && jF.prototype || kF)
    }

    function Sj(FF) {
      if (null != FF) {
        try {
          return Fj.call(FF)
        } catch (jF) {}
        try {
          return FF + ""
        } catch (jF) {}
      }
      return ""
    }

    function wj(FF, jF) {
      return FF === jF || FF !== FF && jF !== jF
    }(lj && Uj(new lj(new ArrayBuffer(1))) != DF || sj && Uj(new sj) != CF || Zj && Uj(Zj.resolve()) != iF || yj && Uj(new yj) != sF || Jj && Uj(new Jj) != JF) && (Uj = function(FF) {
      var jF = pj.call(FF),
        pF = jF == gF ? FF.constructor : void 0,
        HF = pF ? Sj(pF) : void 0;
      if (HF) switch (HF) {
        case Dj:
          return DF;
        case hj:
          return CF;
        case bj:
          return iF;
        case Oj:
          return sF;
        case Yj:
          return JF
      }
      return jF
    });
    var cj = Array.isArray;

    function uj(FF) {
      return null != FF && function(FF) {
        return "number" == typeof FF && FF > -1 && FF % 1 == 0 && FF <= oF
      }(FF.length) && !kj(FF)
    }
    var rj = gj || function() {
      return !1
    };

    function kj(FF) {
      var jF = Pj(FF) ? pj.call(FF) : "";
      return jF == KF || jF == zF
    }

    function Pj(FF) {
      var jF = typeof FF;
      return !!FF && ("object" == jF || "function" == jF)
    }

    function Nj(FF) {
      return uj(FF) ? Lj(FF) : function(FF) {
        if (!Gj(FF)) return ij(FF);
        var jF = [];
        for (var pF in Object(FF)) jj.call(FF, pF) && "constructor" != pF && jF.push(pF);
        return jF
      }(FF)
    }
    FF.exports = function(FF) {
      return aj(FF, !0, !0)
    }
  },
  40758: FF => {
    function jF(FF, jF, pF) {
      for (var HF = FF.length, oF = -1 / 0, vF = 1 / 0, WF = 0; WF < HF; WF++) {
        var tF = (pF[0][WF] - FF[WF]) / jF[WF],
          KF = (pF[1][WF] - FF[WF]) / jF[WF];
        if (tF > KF) {
          var zF = tF;
          tF = KF, KF = zF
        }
        if (KF < oF || tF > vF) return 1 / 0;
        tF > oF && (oF = tF), KF < vF && (vF = KF)
      }
      return oF > vF ? 1 / 0 : oF
    }
    FF.exports = function(FF, pF, HF, oF) {
      var vF = jF(pF, HF, oF);
      if (vF === 1 / 0) FF = null;
      else {
        FF = FF || [];
        for (var WF = 0; WF < pF.length; WF++) FF[WF] = pF[WF] + HF[WF] * vF
      }
      return FF
    }, FF.exports.distance = jF
  },
  40028: (FF, jF, pF) => {
    var HF = pF(40030);

    function oF(FF) {
      for (var jF, pF, oF = 0, vF = FF.length, WF = 0; WF < FF.length;) {
        for (jF = FF[WF], pF = 0; WF < vF && FF[WF] === jF;) ++WF, ++pF;
        oF += HF.log2(pF) / 7 | 0, oF += HF.log2(jF >>> 0) / 7 | 0, oF += 2
      }
      return oF
    }
    jF.size = oF, jF.encode = function(FF, jF) {
      jF || (jF = new Uint8Array(oF(FF)));
      for (var pF, HF, vF = 0, WF = jF.length, tF = 0; tF < FF.length;) {
        for (pF = FF[tF], HF = 0; tF < FF.length && FF[tF] === pF;) ++tF, ++HF;
        for (; vF < WF && HF >= 128;) jF[vF++] = 128 + (127 & HF), HF >>>= 7;
        if (vF >= WF) throw new Error("RLE buffer overflow");
        for (jF[vF++] = HF, pF >>>= 0; vF < WF && pF >= 128;) jF[vF++] = 128 + (127 & pF), pF >>>= 7;
        if (vF >= WF) throw new Error("RLE buffer overflow");
        jF[vF++] = pF
      }
      return jF
    }, jF.decode = function(FF, jF) {
      for (var pF, HF, oF, vF, WF = jF.length, tF = FF.length, KF = 0, zF = 0; zF < tF;) {
        for (pF = 0, HF = 0; zF < tF && FF[zF] >= 128;) pF += (127 & FF[zF++]) << HF, HF += 7;
        if (pF += FF[zF++] << HF, zF >= tF) throw new Error("RLE buffer underrun");
        if (KF + pF > WF) throw new Error("Chunk buffer overflow");
        for (oF = 0, HF = 0; zF < tF && FF[zF] >= 128;) oF += (127 & FF[zF++]) << HF, HF += 7;
        if (zF >= tF) throw new Error("RLE buffer underrun");
        for (oF += FF[zF++] << HF, vF = 0; vF < pF; ++vF) jF[KF++] = oF
      }
      return jF
    }
  },
  40030: (FF, jF) => {
    function pF(FF) {
      var jF = 32;
      return (FF &= -FF) && jF--, 65535 & FF && (jF -= 16), 16711935 & FF && (jF -= 8), 252645135 & FF && (jF -= 4), 858993459 & FF && (jF -= 2), 1431655765 & FF && (jF -= 1), jF
    }
    jF.INT_BITS = 32, jF.INT_MAX = 2147483647, jF.INT_MIN = -1 << 31, jF.sign = function(FF) {
      return (FF > 0) - (FF < 0)
    }, jF.abs = function(FF) {
      var jF = FF >> 31;
      return (FF ^ jF) - jF
    }, jF.min = function(FF, jF) {
      return jF ^ (FF ^ jF) & -(FF < jF)
    }, jF.max = function(FF, jF) {
      return FF ^ (FF ^ jF) & -(FF < jF)
    }, jF.isPow2 = function(FF) {
      return !(FF & FF - 1) && !!FF
    }, jF.log2 = function(FF) {
      var jF, pF;
      return jF = (FF > 65535) << 4, jF |= pF = ((FF >>>= jF) > 255) << 3, jF |= pF = ((FF >>>= pF) > 15) << 2, (jF |= pF = ((FF >>>= pF) > 3) << 1) | (FF >>>= pF) >> 1
    }, jF.log10 = function(FF) {
      return FF >= 1e9 ? 9 : FF >= 1e8 ? 8 : FF >= 1e7 ? 7 : FF >= 1e6 ? 6 : FF >= 1e5 ? 5 : FF >= 1e4 ? 4 : FF >= 1e3 ? 3 : FF >= 100 ? 2 : FF >= 10 ? 1 : 0
    }, jF.popCount = function(FF) {
      return 16843009 * ((FF = (858993459 & (FF -= FF >>> 1 & 1431655765)) + (FF >>> 2 & 858993459)) + (FF >>> 4) & 252645135) >>> 24
    }, jF.countTrailingZeros = pF, jF.nextPow2 = function(FF) {
      return FF += 0 === FF, --FF, FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) + 1
    }, jF.prevPow2 = function(FF) {
      return FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) - (FF >>> 1)
    }, jF.parity = function(FF) {
      return FF ^= FF >>> 16, FF ^= FF >>> 8, FF ^= FF >>> 4, 27030 >>> (FF &= 15) & 1
    };
    var HF = new Array(256);
    ! function(FF) {
      for (var jF = 0; jF < 256; ++jF) {
        var pF = jF,
          HF = jF,
          oF = 7;
        for (pF >>>= 1; pF; pF >>>= 1) HF <<= 1, HF |= 1 & pF, --oF;
        FF[jF] = HF << oF & 255
      }
    }(HF), jF.reverse = function(FF) {
      return HF[255 & FF] << 24 | HF[FF >>> 8 & 255] << 16 | HF[FF >>> 16 & 255] << 8 | HF[FF >>> 24 & 255]
    }, jF.interleave2 = function(FF, jF) {
      return (FF = 1431655765 & ((FF = 858993459 & ((FF = 252645135 & ((FF = 16711935 & ((FF &= 65535) | FF << 8)) | FF << 4)) | FF << 2)) | FF << 1)) | (jF = 1431655765 & ((jF = 858993459 & ((jF = 252645135 & ((jF = 16711935 & ((jF &= 65535) | jF << 8)) | jF << 4)) | jF << 2)) | jF << 1)) << 1
    }, jF.deinterleave2 = function(FF, jF) {
      return (FF = 65535 & ((FF = 16711935 & ((FF = 252645135 & ((FF = 858993459 & ((FF = FF >>> jF & 1431655765) | FF >>> 1)) | FF >>> 2)) | FF >>> 4)) | FF >>> 16)) << 16 >> 16
    }, jF.interleave3 = function(FF, jF, pF) {
      return FF = 1227133513 & ((FF = 3272356035 & ((FF = 251719695 & ((FF = 4278190335 & ((FF &= 1023) | FF << 16)) | FF << 8)) | FF << 4)) | FF << 2), (FF |= (jF = 1227133513 & ((jF = 3272356035 & ((jF = 251719695 & ((jF = 4278190335 & ((jF &= 1023) | jF << 16)) | jF << 8)) | jF << 4)) | jF << 2)) << 1) | (pF = 1227133513 & ((pF = 3272356035 & ((pF = 251719695 & ((pF = 4278190335 & ((pF &= 1023) | pF << 16)) | pF << 8)) | pF << 4)) | pF << 2)) << 2
    }, jF.deinterleave3 = function(FF, jF) {
      return (FF = 1023 & ((FF = 4278190335 & ((FF = 251719695 & ((FF = 3272356035 & ((FF = FF >>> jF & 1227133513) | FF >>> 2)) | FF >>> 4)) | FF >>> 8)) | FF >>> 16)) << 22 >> 22
    }, jF.nextCombination = function(FF) {
      var jF = FF | FF - 1;
      return jF + 1 | (~jF & -~jF) - 1 >>> pF(FF) + 1
    }
  },
  39503: (FF, jF, pF) => {
    pF.d(jF, {
      Color3: () => HF.e,
      b: () => HF.h
    });
    var HF = pF(39509);
    (0, HF.j)()
  },
  40065: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(40074);
    class oF {
      static GetPlanes(FF) {
        const jF = [];
        for (let pF = 0; pF < 6; pF++) jF.push(new HF.d(0, 0, 0, 0));
        return oF.GetPlanesToRef(FF, jF), jF
      }
      static GetNearPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[2], jF.normal.y = pF[7] + pF[6], jF.normal.z = pF[11] + pF[10], jF.d = pF[15] + pF[14], jF.normalize()
      }
      static GetFarPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[2], jF.normal.y = pF[7] - pF[6], jF.normal.z = pF[11] - pF[10], jF.d = pF[15] - pF[14], jF.normalize()
      }
      static GetLeftPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[0], jF.normal.y = pF[7] + pF[4], jF.normal.z = pF[11] + pF[8], jF.d = pF[15] + pF[12], jF.normalize()
      }
      static GetRightPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[0], jF.normal.y = pF[7] - pF[4], jF.normal.z = pF[11] - pF[8], jF.d = pF[15] - pF[12], jF.normalize()
      }
      static GetTopPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[1], jF.normal.y = pF[7] - pF[5], jF.normal.z = pF[11] - pF[9], jF.d = pF[15] - pF[13], jF.normalize()
      }
      static GetBottomPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[1], jF.normal.y = pF[7] + pF[5], jF.normal.z = pF[11] + pF[9], jF.d = pF[15] + pF[13], jF.normalize()
      }
      static GetPlanesToRef(FF, jF) {
        oF.GetNearPlaneToRef(FF, jF[0]), oF.GetFarPlaneToRef(FF, jF[1]), oF.GetLeftPlaneToRef(FF, jF[2]), oF.GetRightPlaneToRef(FF, jF[3]), oF.GetTopPlaneToRef(FF, jF[4]), oF.GetBottomPlaneToRef(FF, jF[5])
      }
      static IsPointInFrustum(FF, jF) {
        for (let pF = 0; pF < 6; pF++)
          if (jF[pF].dotCoordinate(FF) < 0) return !1;
        return !0
      }
    }
  },
  40074: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF
    });
    var HF = pF(39410);
    class oF {
      constructor(FF, jF, pF, oF) {
        this.normal = new HF.q(FF, jF, pF), this.d = oF
      }
      RvF() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new oF(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let jF = 0;
        return 0 !== FF && (jF = 1 / FF), this.normal.x *= jF, this.normal.y *= jF, this.normal.z *= jF, this.d *= jF, this
      }
      transform(FF) {
        const jF = oF._TmpMatrix;
        FF.invertToRef(jF);
        const pF = jF.m,
          HF = this.normal.x,
          vF = this.normal.y,
          WF = this.normal.z,
          tF = this.d,
          KF = HF * pF[0] + vF * pF[1] + WF * pF[2] + tF * pF[3],
          zF = HF * pF[4] + vF * pF[5] + WF * pF[6] + tF * pF[7],
          CF = HF * pF[8] + vF * pF[9] + WF * pF[10] + tF * pF[11],
          qF = HF * pF[12] + vF * pF[13] + WF * pF[14] + tF * pF[15];
        return new oF(KF, zF, CF, qF)
      }
      dotCoordinate(FF) {
        return this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z + this.d
      }
      copyFromPoints(FF, jF, pF) {
        const HF = jF.x - FF.x,
          oF = jF.y - FF.y,
          vF = jF.z - FF.z,
          WF = pF.x - FF.x,
          tF = pF.y - FF.y,
          KF = pF.z - FF.z,
          zF = oF * KF - vF * tF,
          CF = vF * WF - HF * KF,
          qF = HF * tF - oF * WF,
          gF = Math.sqrt(zF * zF + CF * CF + qF * qF);
        let iF;
        return iF = 0 !== gF ? 1 / gF : 0, this.normal.x = zF * iF, this.normal.y = CF * iF, this.normal.z = qF * iF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
      }
      isFrontFacingTo(FF, jF) {
        return HF.q.Dot(this.normal, FF) <= jF
      }
      signedDistanceTo(FF) {
        return HF.q.Dot(FF, this.normal) + this.d
      }
      static FromArray(FF) {
        return new oF(FF[0], FF[1], FF[2], FF[3])
      }
      static FromPoints(FF, jF, pF) {
        const HF = new oF(0, 0, 0, 0);
        return HF.copyFromPoints(FF, jF, pF), HF
      }
      static FromPositionAndNormal(FF, jF) {
        const pF = new oF(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(FF, jF, pF)
      }
      static FromPositionAndNormalToRef(FF, jF, pF) {
        return pF.normal.wT(jF), pF.normal.normalize(), pF.d = -FF.dot(pF.normal), pF
      }
      static SignedDistanceToPlaneFromPositionAndNormal(FF, jF, pF) {
        const oF = -(jF.x * FF.x + jF.y * FF.y + jF.z * FF.z);
        return HF.q.Dot(pF, jF) + oF
      }
    }
    oF._TmpMatrix = HF.e.Identity()
  },
  39408: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      Matrix: () => HF.e,
      Quaternion: () => HF.f,
      RegisterMathVector: () => HF.i,
      TmpVectors: () => HF.m,
      Vector2: () => HF.o,
      wl: () => HF.q,
      Vector4: () => HF.r
    });
    var HF = pF(39410);
    (0, HF.i)()
  },
  40411: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    class HF {
      constructor(FF, jF, pF, HF) {
        this.x = FF, this.y = jF, this.width = pF, this.height = HF
      }
      toGlobal(FF, jF) {
        return new HF(this.x * FF, this.y * jF, this.width * FF, this.height * jF)
      }
      toGlobalToRef(FF, jF, pF) {
        return pF.x = this.x * FF, pF.y = this.y * jF, pF.width = this.width * FF, pF.height = this.height * jF, this
      }
      clone() {
        return new HF(this.x, this.y, this.width, this.height)
      }
    }
  },
  40227: (FF, jF, pF) => {
    function HF() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
        const jF = 16 * Math.random() | 0;
        return ("x" === FF ? jF : 3 & jF | 8).toString(16)
      }))
    }
    pF.d(jF, {
      b: () => HF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);