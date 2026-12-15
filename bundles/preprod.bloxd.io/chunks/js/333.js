/*! For license information please see f5x29.333.af147548.chunk.js.LICENSE.txt */
export const id = 333;
export const ids = [333];
export const modules = {
  45506: DD => {
    DD.exports = function(DD) {
      return null != DD && null != DD.constructor && "function" === typeof DD.constructor.isBuffer && DD.constructor.isBuffer(DD)
    }
  },
  45490: (DD, JD, FD) => {
    var kD = FD(45492),
      sD = FD(45500),
      UD = FD(45506);
    FD.g.__TYPEDARRAY_POOL || (FD.g.__TYPEDARRAY_POOL = {
      UINT8: sD([32, 0]),
      UINT16: sD([32, 0]),
      UINT32: sD([32, 0]),
      INT8: sD([32, 0]),
      INT16: sD([32, 0]),
      INT32: sD([32, 0]),
      FLOAT: sD([32, 0]),
      DOUBLE: sD([32, 0]),
      DATA: sD([32, 0]),
      UINT8C: sD([32, 0]),
      BUFFER: sD([32, 0])
    });
    var xD = "undefined" !== typeof Uint8ClampedArray,
      dD = FD.g.__TYPEDARRAY_POOL;
    dD.UINT8C || (dD.UINT8C = sD([32, 0])), dD.BUFFER || (dD.BUFFER = sD([32, 0]));
    var uD = dD.DATA,
      pD = dD.BUFFER;

    function zD(DD) {
      if (DD) {
        var JD = DD.length || DD.byteLength,
          FD = kD.log2(JD);
        uD[FD].push(DD)
      }
    }

    function jD(DD) {
      DD = kD.nextPow2(DD);
      var JD = kD.log2(DD),
        FD = uD[JD];
      return FD.length > 0 ? FD.pop() : new ArrayBuffer(DD)
    }

    function tD(DD) {
      return new Uint8Array(jD(DD), 0, DD)
    }

    function eD(DD) {
      return new Uint16Array(jD(2 * DD), 0, DD)
    }

    function yD(DD) {
      return new Uint32Array(jD(4 * DD), 0, DD)
    }

    function hD(DD) {
      return new Int8Array(jD(DD), 0, DD)
    }

    function rD(DD) {
      return new Int16Array(jD(2 * DD), 0, DD)
    }

    function GD(DD) {
      return new Int32Array(jD(4 * DD), 0, DD)
    }

    function BD(DD) {
      return new Float32Array(jD(4 * DD), 0, DD)
    }

    function LD(DD) {
      return new Float64Array(jD(8 * DD), 0, DD)
    }

    function SD(DD) {
      return xD ? new Uint8ClampedArray(jD(DD), 0, DD) : tD(DD)
    }

    function fD(DD) {
      return new DataView(jD(DD), 0, DD)
    }
    JD.free = function(DD) {
      if (UD(DD)) pD[kD.log2(DD.length)].push(DD);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(DD) && (DD = DD.buffer), !DD) return;
        var JD = DD.length || DD.byteLength,
          FD = 0 | kD.log2(JD);
        uD[FD].push(DD)
      }
    }, JD.freeUint8 = JD.freeUint16 = JD.freeUint32 = JD.freeInt8 = JD.freeInt16 = JD.freeInt32 = JD.freeFloat32 = JD.freeFloat = JD.freeFloat64 = JD.freeDouble = JD.freeUint8Clamped = JD.freeDataView = function(DD) {
      zD(DD.buffer)
    }, JD.freeArrayBuffer = zD, JD.freeBuffer = function(DD) {
      pD[kD.log2(DD.length)].push(DD)
    }, JD.malloc = function(DD, JD) {
      if (void 0 === JD || "arraybuffer" === JD) return jD(DD);
      switch (JD) {
        case "uint8":
          return tD(DD);
        case "uint16":
          return eD(DD);
        case "uint32":
          return yD(DD);
        case "int8":
          return hD(DD);
        case "int16":
          return rD(DD);
        case "int32":
          return GD(DD);
        case "float":
        case "float32":
          return BD(DD);
        case "double":
        case "float64":
          return LD(DD);
        case "uint8_clamped":
          return SD(DD);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return fD(DD);
        default:
          return null
      }
      return null
    }, JD.mallocArrayBuffer = jD, JD.mallocUint8 = tD, JD.mallocUint16 = eD, JD.mallocUint32 = yD, JD.mallocInt8 = hD, JD.mallocInt16 = rD, JD.mallocInt32 = GD, JD.mallocFloat32 = JD.mallocFloat = BD, JD.mallocFloat64 = JD.mallocDouble = LD, JD.mallocUint8Clamped = SD, JD.mallocDataView = fD, JD.clearCache = function() {
      for (var DD = 0; DD < 32; ++DD) dD.UINT8[DD].length = 0, dD.UINT16[DD].length = 0, dD.UINT32[DD].length = 0, dD.INT8[DD].length = 0, dD.INT16[DD].length = 0, dD.INT32[DD].length = 0, dD.FLOAT[DD].length = 0, dD.DOUBLE[DD].length = 0, dD.UINT8C[DD].length = 0, uD[DD].length = 0, pD[DD].length = 0
    }
  },
  45492: (DD, JD) => {
    function FD(DD) {
      var JD = 32;
      return (DD &= -DD) && JD--, 65535 & DD && (JD -= 16), 16711935 & DD && (JD -= 8), 252645135 & DD && (JD -= 4), 858993459 & DD && (JD -= 2), 1431655765 & DD && (JD -= 1), JD
    }
    JD.INT_BITS = 32, JD.INT_MAX = 2147483647, JD.INT_MIN = -1 << 31, JD.sign = function(DD) {
      return (DD > 0) - (DD < 0)
    }, JD.abs = function(DD) {
      var JD = DD >> 31;
      return (DD ^ JD) - JD
    }, JD.min = function(DD, JD) {
      return JD ^ (DD ^ JD) & -(DD < JD)
    }, JD.max = function(DD, JD) {
      return DD ^ (DD ^ JD) & -(DD < JD)
    }, JD.isPow2 = function(DD) {
      return !(DD & DD - 1) && !!DD
    }, JD.log2 = function(DD) {
      var JD, FD;
      return JD = (DD > 65535) << 4, JD |= FD = ((DD >>>= JD) > 255) << 3, JD |= FD = ((DD >>>= FD) > 15) << 2, (JD |= FD = ((DD >>>= FD) > 3) << 1) | (DD >>>= FD) >> 1
    }, JD.log10 = function(DD) {
      return DD >= 1e9 ? 9 : DD >= 1e8 ? 8 : DD >= 1e7 ? 7 : DD >= 1e6 ? 6 : DD >= 1e5 ? 5 : DD >= 1e4 ? 4 : DD >= 1e3 ? 3 : DD >= 100 ? 2 : DD >= 10 ? 1 : 0
    }, JD.popCount = function(DD) {
      return 16843009 * ((DD = (858993459 & (DD -= DD >>> 1 & 1431655765)) + (DD >>> 2 & 858993459)) + (DD >>> 4) & 252645135) >>> 24
    }, JD.countTrailingZeros = FD, JD.nextPow2 = function(DD) {
      return DD += 0 === DD, --DD, DD |= DD >>> 1, DD |= DD >>> 2, DD |= DD >>> 4, DD |= DD >>> 8, (DD |= DD >>> 16) + 1
    }, JD.prevPow2 = function(DD) {
      return DD |= DD >>> 1, DD |= DD >>> 2, DD |= DD >>> 4, DD |= DD >>> 8, (DD |= DD >>> 16) - (DD >>> 1)
    }, JD.parity = function(DD) {
      return DD ^= DD >>> 16, DD ^= DD >>> 8, DD ^= DD >>> 4, 27030 >>> (DD &= 15) & 1
    };
    var kD = new Array(256);
    ! function(DD) {
      for (var JD = 0; JD < 256; ++JD) {
        var FD = JD,
          kD = JD,
          sD = 7;
        for (FD >>>= 1; FD; FD >>>= 1) kD <<= 1, kD |= 1 & FD, --sD;
        DD[JD] = kD << sD & 255
      }
    }(kD), JD.reverse = function(DD) {
      return kD[255 & DD] << 24 | kD[DD >>> 8 & 255] << 16 | kD[DD >>> 16 & 255] << 8 | kD[DD >>> 24 & 255]
    }, JD.interleave2 = function(DD, JD) {
      return (DD = 1431655765 & ((DD = 858993459 & ((DD = 252645135 & ((DD = 16711935 & ((DD &= 65535) | DD << 8)) | DD << 4)) | DD << 2)) | DD << 1)) | (JD = 1431655765 & ((JD = 858993459 & ((JD = 252645135 & ((JD = 16711935 & ((JD &= 65535) | JD << 8)) | JD << 4)) | JD << 2)) | JD << 1)) << 1
    }, JD.deinterleave2 = function(DD, JD) {
      return (DD = 65535 & ((DD = 16711935 & ((DD = 252645135 & ((DD = 858993459 & ((DD = DD >>> JD & 1431655765) | DD >>> 1)) | DD >>> 2)) | DD >>> 4)) | DD >>> 16)) << 16 >> 16
    }, JD.interleave3 = function(DD, JD, FD) {
      return DD = 1227133513 & ((DD = 3272356035 & ((DD = 251719695 & ((DD = 4278190335 & ((DD &= 1023) | DD << 16)) | DD << 8)) | DD << 4)) | DD << 2), (DD |= (JD = 1227133513 & ((JD = 3272356035 & ((JD = 251719695 & ((JD = 4278190335 & ((JD &= 1023) | JD << 16)) | JD << 8)) | JD << 4)) | JD << 2)) << 1) | (FD = 1227133513 & ((FD = 3272356035 & ((FD = 251719695 & ((FD = 4278190335 & ((FD &= 1023) | FD << 16)) | FD << 8)) | FD << 4)) | FD << 2)) << 2
    }, JD.deinterleave3 = function(DD, JD) {
      return (DD = 1023 & ((DD = 4278190335 & ((DD = 251719695 & ((DD = 3272356035 & ((DD = DD >>> JD & 1227133513) | DD >>> 2)) | DD >>> 4)) | DD >>> 8)) | DD >>> 16)) << 22 >> 22
    }, JD.nextCombination = function(DD) {
      var JD = DD | DD - 1;
      return JD + 1 | (~JD & -~JD) - 1 >>> FD(DD) + 1
    }
  },
  45483: (DD, JD, FD) => {
    DD.exports = function(DD, JD, FD) {
      switch (arguments.length) {
        case 1:
          return kD = [], pD(sD = DD, sD, zD, !0), kD;
        case 2:
          return "function" === typeof JD ? pD(DD, DD, JD, !0) : function(DD, JD) {
            return kD = [], pD(DD, JD, zD, !1), kD
          }(DD, JD);
        case 3:
          return pD(DD, JD, FD, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var sD
    };
    var kD, sD = FD(45490),
      UD = FD(45510),
      xD = FD(45526);

    function dD(DD, JD) {
      for (var FD = 0; FD < DD; ++FD)
        if (!(JD[FD] <= JD[FD + DD])) return !0;
      return !1
    }

    function uD(DD, JD, FD, kD) {
      for (var sD = 0, UD = 0, xD = 0, uD = DD.length; xD < uD; ++xD) {
        var pD = DD[xD];
        if (!dD(JD, pD)) {
          for (var zD = 0; zD < 2 * JD; ++zD) FD[sD++] = pD[zD];
          kD[UD++] = xD
        }
      }
      return UD
    }

    function pD(DD, JD, FD, kD) {
      var dD = DD.length,
        pD = JD.length;
      if (!(dD <= 0 || pD <= 0)) {
        var zD = DD[0].length >>> 1;
        if (!(zD <= 0)) {
          var jD, tD = sD.mallocDouble(2 * zD * dD),
            eD = sD.mallocInt32(dD);
          if ((dD = uD(DD, zD, tD, eD)) > 0) {
            if (1 === zD && kD) UD.init(dD), jD = UD.sweepComplete(zD, FD, 0, dD, tD, eD, 0, dD, tD, eD);
            else {
              var yD = sD.mallocDouble(2 * zD * pD),
                hD = sD.mallocInt32(pD);
              (pD = uD(JD, zD, yD, hD)) > 0 && (UD.init(dD + pD), jD = 1 === zD ? UD.sweepBipartite(zD, FD, 0, dD, tD, eD, 0, pD, yD, hD) : xD(zD, FD, kD, dD, tD, eD, pD, yD, hD), sD.free(yD), sD.free(hD))
            }
            sD.free(tD), sD.free(eD)
          }
          return jD
        }
      }
    }

    function zD(DD, JD) {
      kD.push([DD, JD])
    }
  },
  45529: (DD, JD) => {
    var FD = "d",
      kD = "ax",
      sD = "fp",
      UD = "es",
      xD = "rs",
      dD = "re",
      uD = "rb",
      pD = "bs",
      zD = "be",
      jD = "bb",
      tD = [FD, kD, "vv", xD, dD, uD, "ri", pD, zD, jD, "bi"];

    function eD(DD) {
      var JD = "bruteForce" + (DD ? "Full" : "Partial"),
        kD = [],
        xD = tD.slice();
      DD || xD.splice(3, 0, sD);
      var dD = ["function " + JD + "(" + xD.join() + "){"];

      function uD(JD, sD) {
        var xD = function(DD, JD, kD) {
          var sD = "bruteForce" + (DD ? "Red" : "Blue") + (JD ? "Flip" : "") + (kD ? "Full" : ""),
            xD = ["function ", sD, "(", tD.join(), "){", "var ", UD, "=2*", FD, ";"],
            dD = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            uD = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (kD ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return DD ? xD.push(dD, "Q", ":", uD) : xD.push(uD, "Q", ":", dD), kD ? xD.push("if(y1<x0||x1<y0)continue;") : JD ? xD.push("if(y0<=x0||x1<y0)continue;") : xD.push("if(y0<x0||x1<y0)continue;"), xD.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), JD ? xD.push("yi,xi") : xD.push("xi,yi"), xD.push(");if(rv!==void 0)return rv;}}}"), {
            name: sD,
            code: xD.join("")
          }
        }(JD, sD, DD);
        kD.push(xD.code), dD.push("return " + xD.name + "(" + tD.join() + ");")
      }
      dD.push("if(re-rs>be-bs){"), DD ? (uD(!0, !1), dD.push("}else{"), uD(!1, !1)) : (dD.push("if(fp){"), uD(!0, !0), dD.push("}else{"), uD(!0, !1), dD.push("}}else{if(fp){"), uD(!1, !0), dD.push("}else{"), uD(!1, !1), dD.push("}")), dD.push("}}return " + JD);
      var pD = kD.join("") + dD.join("");
      return new Function(pD)()
    }
    JD.partial = eD(!1), JD.full = eD(!0)
  },
  45526: (DD, JD, FD) => {
    DD.exports = function(DD, JD, FD, UD, zD, ZD, VD, bD, TD) {
      ! function(DD, JD) {
        var FD = 8 * sD.log2(JD + 1) * (DD + 1) | 0,
          UD = sD.nextPow2(SD * FD);
        nD.length < UD && (kD.free(nD), nD = kD.mallocInt32(UD));
        var xD = sD.nextPow2(fD * FD);
        qD.length < xD && (kD.free(qD), qD = kD.mallocDouble(xD))
      }(DD, UD + VD);
      var iD, mD = 0,
        KD = 2 * DD;
      ID(mD++, 0, 0, UD, 0, VD, FD ? 16 : 0, -1 / 0, 1 / 0), FD || ID(mD++, 0, 0, VD, 0, UD, 1, -1 / 0, 1 / 0);
      for (; mD > 0;) {
        var ED = (mD -= 1) * SD,
          YD = nD[ED],
          MD = nD[ED + 1],
          ND = nD[ED + 2],
          aD = nD[ED + 3],
          RD = nD[ED + 4],
          HD = nD[ED + 5],
          oD = mD * fD,
          gD = qD[oD],
          vD = qD[oD + 1],
          PD = 1 & HD,
          lD = !!(16 & HD),
          OD = zD,
          QD = ZD,
          XD = bD,
          wD = TD;
        if (PD && (OD = bD, QD = TD, XD = zD, wD = ZD), !(2 & HD && MD >= (ND = rD(DD, YD, MD, ND, OD, QD, vD))) && !(4 & HD && (MD = GD(DD, YD, MD, ND, OD, QD, gD)) >= ND)) {
          var WD = ND - MD,
            AD = RD - aD;
          if (lD) {
            if (DD * WD * (WD + AD) < eD) {
              if (void 0 !== (iD = uD.scanComplete(DD, YD, JD, MD, ND, OD, QD, aD, RD, XD, wD))) return iD;
              continue
            }
          } else {
            if (DD * Math.min(WD, AD) < jD) {
              if (void 0 !== (iD = xD(DD, YD, JD, PD, MD, ND, OD, QD, aD, RD, XD, wD))) return iD;
              continue
            }
            if (DD * WD * AD < tD) {
              if (void 0 !== (iD = uD.scanBipartite(DD, YD, JD, PD, MD, ND, OD, QD, aD, RD, XD, wD))) return iD;
              continue
            }
          }
          var DJ = yD(DD, YD, MD, ND, OD, QD, gD, vD);
          if (MD < DJ)
            if (DD * (DJ - MD) < jD) {
              if (void 0 !== (iD = dD(DD, YD + 1, JD, MD, DJ, OD, QD, aD, RD, XD, wD))) return iD
            } else if (YD === DD - 2) {
            if (void 0 !== (iD = PD ? uD.sweepBipartite(DD, JD, aD, RD, XD, wD, MD, DJ, OD, QD) : uD.sweepBipartite(DD, JD, MD, DJ, OD, QD, aD, RD, XD, wD))) return iD
          } else ID(mD++, YD + 1, MD, DJ, aD, RD, PD, -1 / 0, 1 / 0), ID(mD++, YD + 1, aD, RD, MD, DJ, 1 ^ PD, -1 / 0, 1 / 0);
          if (DJ < ND) {
            var JJ = pD(DD, YD, aD, RD, XD, wD),
              FJ = XD[KD * JJ + YD],
              kJ = hD(DD, YD, JJ, RD, XD, wD, FJ);
            if (kJ < RD && ID(mD++, YD, DJ, ND, kJ, RD, (4 | PD) + (lD ? 16 : 0), FJ, vD), aD < JJ && ID(mD++, YD, DJ, ND, aD, JJ, (2 | PD) + (lD ? 16 : 0), gD, FJ), JJ + 1 === kJ) {
              if (void 0 !== (iD = lD ? CD(DD, YD, JD, DJ, ND, OD, QD, JJ, XD, wD[JJ]) : cD(DD, YD, JD, PD, DJ, ND, OD, QD, JJ, XD, wD[JJ]))) return iD
            } else if (JJ < kJ) {
              var sJ;
              if (lD) {
                if (DJ < (sJ = BD(DD, YD, DJ, ND, OD, QD, FJ))) {
                  var UJ = hD(DD, YD, DJ, sJ, OD, QD, FJ);
                  if (YD === DD - 2) {
                    if (DJ < UJ && void 0 !== (iD = uD.sweepComplete(DD, JD, DJ, UJ, OD, QD, JJ, kJ, XD, wD))) return iD;
                    if (UJ < sJ && void 0 !== (iD = uD.sweepBipartite(DD, JD, UJ, sJ, OD, QD, JJ, kJ, XD, wD))) return iD
                  } else DJ < UJ && ID(mD++, YD + 1, DJ, UJ, JJ, kJ, 16, -1 / 0, 1 / 0), UJ < sJ && (ID(mD++, YD + 1, UJ, sJ, JJ, kJ, 0, -1 / 0, 1 / 0), ID(mD++, YD + 1, JJ, kJ, UJ, sJ, 1, -1 / 0, 1 / 0))
                }
              } else DJ < (sJ = PD ? LD(DD, YD, DJ, ND, OD, QD, FJ) : BD(DD, YD, DJ, ND, OD, QD, FJ)) && (YD === DD - 2 ? iD = PD ? uD.sweepBipartite(DD, JD, JJ, kJ, XD, wD, DJ, sJ, OD, QD) : uD.sweepBipartite(DD, JD, DJ, sJ, OD, QD, JJ, kJ, XD, wD) : (ID(mD++, YD + 1, DJ, sJ, JJ, kJ, PD, -1 / 0, 1 / 0), ID(mD++, YD + 1, JJ, kJ, DJ, sJ, 1 ^ PD, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var kD = FD(45490),
      sD = FD(45492),
      UD = FD(45529),
      xD = UD.partial,
      dD = UD.full,
      uD = FD(45510),
      pD = FD(45534),
      zD = FD(45540),
      jD = 128,
      tD = 1 << 22,
      eD = 1 << 22,
      yD = zD("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      hD = zD("lo===p0", ["p0"]),
      rD = zD("lo<p0", ["p0"]),
      GD = zD("hi<=p0", ["p0"]),
      BD = zD("lo<=p0&&p0<=hi", ["p0"]),
      LD = zD("lo<p0&&p0<=hi", ["p0"]),
      SD = 6,
      fD = 2,
      nD = kD.mallocInt32(1024),
      qD = kD.mallocDouble(1024);

    function ID(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
      var pD = SD * DD;
      nD[pD] = JD, nD[pD + 1] = FD, nD[pD + 2] = kD, nD[pD + 3] = sD, nD[pD + 4] = UD, nD[pD + 5] = xD;
      var zD = fD * DD;
      qD[zD] = dD, qD[zD + 1] = uD
    }

    function cD(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD, zD) {
      var jD = 2 * DD,
        tD = uD * jD,
        eD = pD[tD + JD];
      DD: for (var yD = sD, hD = sD * jD; yD < UD; ++yD, hD += jD) {
        var rD = xD[hD + JD],
          GD = xD[hD + JD + DD];
        if (!(eD < rD || GD < eD) && (!kD || eD !== rD)) {
          for (var BD, LD = dD[yD], SD = JD + 1; SD < DD; ++SD) {
            rD = xD[hD + SD], GD = xD[hD + SD + DD];
            var fD = pD[tD + SD],
              nD = pD[tD + SD + DD];
            if (GD < fD || nD < rD) continue DD
          }
          if (void 0 !== (BD = kD ? FD(zD, LD) : FD(LD, zD))) return BD
        }
      }
    }

    function CD(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD) {
      var zD = 2 * DD,
        jD = dD * zD,
        tD = uD[jD + JD];
      DD: for (var eD = kD, yD = kD * zD; eD < sD; ++eD, yD += zD) {
        var hD = xD[eD];
        if (hD !== pD) {
          var rD = UD[yD + JD],
            GD = UD[yD + JD + DD];
          if (!(tD < rD || GD < tD)) {
            for (var BD = JD + 1; BD < DD; ++BD) {
              rD = UD[yD + BD], GD = UD[yD + BD + DD];
              var LD = uD[jD + BD],
                SD = uD[jD + BD + DD];
              if (GD < LD || SD < rD) continue DD
            }
            var fD = FD(hD, pD);
            if (void 0 !== fD) return fD
          }
        }
      }
    }
  },
  45534: (DD, JD, FD) => {
    DD.exports = function(DD, JD, FD, xD, dD, uD) {
      if (xD <= FD + 1) return FD;
      var pD = FD,
        zD = xD,
        jD = xD + FD >>> 1,
        tD = 2 * DD,
        eD = jD,
        yD = dD[tD * jD + JD];
      for (; pD < zD;) {
        if (zD - pD < sD) {
          UD(DD, JD, pD, zD, dD, uD), yD = dD[tD * jD + JD];
          break
        }
        var hD = zD - pD,
          rD = Math.random() * hD + pD | 0,
          GD = dD[tD * rD + JD],
          BD = Math.random() * hD + pD | 0,
          LD = dD[tD * BD + JD],
          SD = Math.random() * hD + pD | 0,
          fD = dD[tD * SD + JD];
        GD <= LD ? fD >= LD ? (eD = BD, yD = LD) : GD >= fD ? (eD = rD, yD = GD) : (eD = SD, yD = fD) : LD >= fD ? (eD = BD, yD = LD) : fD >= GD ? (eD = rD, yD = GD) : (eD = SD, yD = fD);
        for (var nD = tD * (zD - 1), qD = tD * eD, ID = 0; ID < tD; ++ID, ++nD, ++qD) {
          var cD = dD[nD];
          dD[nD] = dD[qD], dD[qD] = cD
        }
        var CD = uD[zD - 1];
        uD[zD - 1] = uD[eD], uD[eD] = CD;
        for (nD = tD * (zD - 1), qD = tD * (eD = kD(DD, JD, pD, zD - 1, dD, uD, yD)), ID = 0; ID < tD; ++ID, ++nD, ++qD) {
          cD = dD[nD];
          dD[nD] = dD[qD], dD[qD] = cD
        }
        CD = uD[zD - 1];
        if (uD[zD - 1] = uD[eD], uD[eD] = CD, jD < eD) {
          for (zD = eD - 1; pD < zD && dD[tD * (zD - 1) + JD] === yD;) zD -= 1;
          zD += 1
        } else {
          if (!(eD < jD)) break;
          for (pD = eD + 1; pD < zD && dD[tD * pD + JD] === yD;) pD += 1
        }
      }
      return kD(DD, JD, FD, jD, dD, uD, dD[tD * jD + JD])
    };
    var kD = FD(45540)("lo<p0", ["p0"]),
      sD = 8;

    function UD(DD, JD, FD, kD, sD, UD) {
      for (var xD = 2 * DD, dD = xD * (FD + 1) + JD, uD = FD + 1; uD < kD; ++uD, dD += xD)
        for (var pD = sD[dD], zD = uD, jD = xD * (uD - 1); zD > FD && sD[jD + JD] > pD; --zD, jD -= xD) {
          for (var tD = jD, eD = jD + xD, yD = 0; yD < xD; ++yD, ++tD, ++eD) {
            var hD = sD[tD];
            sD[tD] = sD[eD], sD[eD] = hD
          }
          var rD = UD[zD];
          UD[zD] = UD[zD - 1], UD[zD - 1] = rD
        }
    }
  },
  45540: DD => {
    DD.exports = function(DD, FD) {
      var kD = "abcdef".split("").concat(FD),
        sD = [];
      DD.indexOf("lo") >= 0 && sD.push("lo=e[k+n]");
      DD.indexOf("hi") >= 0 && sD.push("hi=e[k+o]");
      return kD.push(JD.replace("_", sD.join()).replace("$", DD)), Function.apply(void 0, kD)
    };
    var JD = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  45517: DD => {
    DD.exports = function(DD, kD) {
      kD <= 4 * JD ? FD(0, kD - 1, DD) : pD(0, kD - 1, DD)
    };
    var JD = 32;

    function FD(DD, JD, FD) {
      for (var kD = 2 * (DD + 1), sD = DD + 1; sD <= JD; ++sD) {
        for (var UD = FD[kD++], xD = FD[kD++], dD = sD, uD = kD - 2; dD-- > DD;) {
          var pD = FD[uD - 2],
            zD = FD[uD - 1];
          if (pD < UD) break;
          if (pD === UD && zD < xD) break;
          FD[uD] = pD, FD[uD + 1] = zD, uD -= 2
        }
        FD[uD] = UD, FD[uD + 1] = xD
      }
    }

    function kD(DD, JD, FD) {
      JD *= 2;
      var kD = FD[DD *= 2],
        sD = FD[DD + 1];
      FD[DD] = FD[JD], FD[DD + 1] = FD[JD + 1], FD[JD] = kD, FD[JD + 1] = sD
    }

    function sD(DD, JD, FD) {
      JD *= 2, FD[DD *= 2] = FD[JD], FD[DD + 1] = FD[JD + 1]
    }

    function UD(DD, JD, FD, kD) {
      JD *= 2, FD *= 2;
      var sD = kD[DD *= 2],
        UD = kD[DD + 1];
      kD[DD] = kD[JD], kD[DD + 1] = kD[JD + 1], kD[JD] = kD[FD], kD[JD + 1] = kD[FD + 1], kD[FD] = sD, kD[FD + 1] = UD
    }

    function xD(DD, JD, FD, kD, sD) {
      JD *= 2, sD[DD *= 2] = sD[JD], sD[JD] = FD, sD[DD + 1] = sD[JD + 1], sD[JD + 1] = kD
    }

    function dD(DD, JD, FD) {
      JD *= 2;
      var kD = FD[DD *= 2],
        sD = FD[JD];
      return !(kD < sD) && (kD !== sD || FD[DD + 1] > FD[JD + 1])
    }

    function uD(DD, JD, FD, kD) {
      var sD = kD[DD *= 2];
      return sD < JD || sD === JD && kD[DD + 1] < FD
    }

    function pD(DD, zD, jD) {
      var tD = (zD - DD + 1) / 6 | 0,
        eD = DD + tD,
        yD = zD - tD,
        hD = DD + zD >> 1,
        rD = hD - tD,
        GD = hD + tD,
        BD = eD,
        LD = rD,
        SD = hD,
        fD = GD,
        nD = yD,
        qD = DD + 1,
        ID = zD - 1,
        cD = 0;
      dD(BD, LD, jD) && (cD = BD, BD = LD, LD = cD), dD(fD, nD, jD) && (cD = fD, fD = nD, nD = cD), dD(BD, SD, jD) && (cD = BD, BD = SD, SD = cD), dD(LD, SD, jD) && (cD = LD, LD = SD, SD = cD), dD(BD, fD, jD) && (cD = BD, BD = fD, fD = cD), dD(SD, fD, jD) && (cD = SD, SD = fD, fD = cD), dD(LD, nD, jD) && (cD = LD, LD = nD, nD = cD), dD(LD, SD, jD) && (cD = LD, LD = SD, SD = cD), dD(fD, nD, jD) && (cD = fD, fD = nD, nD = cD);
      for (var CD = jD[2 * LD], ZD = jD[2 * LD + 1], VD = jD[2 * fD], bD = jD[2 * fD + 1], TD = 2 * BD, iD = 2 * SD, mD = 2 * nD, KD = 2 * eD, ED = 2 * hD, YD = 2 * yD, MD = 0; MD < 2; ++MD) {
        var ND = jD[TD + MD],
          aD = jD[iD + MD],
          RD = jD[mD + MD];
        jD[KD + MD] = ND, jD[ED + MD] = aD, jD[YD + MD] = RD
      }
      sD(rD, DD, jD), sD(GD, zD, jD);
      for (var HD = qD; HD <= ID; ++HD)
        if (uD(HD, CD, ZD, jD)) HD !== qD && kD(HD, qD, jD), ++qD;
        else if (!uD(HD, VD, bD, jD))
        for (;;) {
          if (uD(ID, VD, bD, jD)) {
            uD(ID, CD, ZD, jD) ? (UD(HD, qD, ID, jD), ++qD, --ID) : (kD(HD, ID, jD), --ID);
            break
          }
          if (--ID < HD) break
        }
      xD(DD, qD - 1, CD, ZD, jD), xD(zD, ID + 1, VD, bD, jD), qD - 2 - DD <= JD ? FD(DD, qD - 2, jD) : pD(DD, qD - 2, jD), zD - (ID + 2) <= JD ? FD(ID + 2, zD, jD) : pD(ID + 2, zD, jD), ID - qD <= JD ? FD(qD, ID, jD) : pD(qD, ID, jD)
    }
  },
  45510: (DD, JD, FD) => {
    DD.exports = {
      init: function(DD) {
        var JD = sD.nextPow2(DD);
        uD.length < JD && (kD.free(uD), uD = kD.mallocInt32(JD));
        pD.length < JD && (kD.free(pD), pD = kD.mallocInt32(JD));
        zD.length < JD && (kD.free(zD), zD = kD.mallocInt32(JD));
        jD.length < JD && (kD.free(jD), jD = kD.mallocInt32(JD));
        tD.length < JD && (kD.free(tD), tD = kD.mallocInt32(JD));
        eD.length < JD && (kD.free(eD), eD = kD.mallocInt32(JD));
        var FD = 8 * JD;
        yD.length < FD && (kD.free(yD), yD = kD.mallocDouble(FD))
      },
      sweepBipartite: function(DD, JD, FD, kD, sD, dD, tD, eD, GD, BD) {
        for (var LD = 0, SD = 2 * DD, fD = DD - 1, nD = SD - 1, qD = FD; qD < kD; ++qD) {
          var ID = dD[qD],
            cD = SD * qD;
          yD[LD++] = sD[cD + fD], yD[LD++] = -(ID + 1), yD[LD++] = sD[cD + nD], yD[LD++] = ID
        }
        for (qD = tD; qD < eD; ++qD) {
          ID = BD[qD] + xD;
          var CD = SD * qD;
          yD[LD++] = GD[CD + fD], yD[LD++] = -ID, yD[LD++] = GD[CD + nD], yD[LD++] = ID
        }
        var ZD = LD >>> 1;
        UD(yD, ZD);
        var VD = 0,
          bD = 0;
        for (qD = 0; qD < ZD; ++qD) {
          var TD = 0 | yD[2 * qD + 1];
          if (TD >= xD) hD(zD, jD, bD--, TD = TD - xD | 0);
          else if (TD >= 0) hD(uD, pD, VD--, TD);
          else if (TD <= -xD) {
            TD = -TD - xD | 0;
            for (var iD = 0; iD < VD; ++iD) {
              if (void 0 !== (mD = JD(uD[iD], TD))) return mD
            }
            rD(zD, jD, bD++, TD)
          } else {
            TD = -TD - 1 | 0;
            for (iD = 0; iD < bD; ++iD) {
              var mD;
              if (void 0 !== (mD = JD(TD, zD[iD]))) return mD
            }
            rD(uD, pD, VD++, TD)
          }
        }
      },
      sweepComplete: function(DD, JD, FD, kD, sD, xD, dD, GD, BD, LD) {
        for (var SD = 0, fD = 2 * DD, nD = DD - 1, qD = fD - 1, ID = FD; ID < kD; ++ID) {
          var cD = xD[ID] + 1 << 1,
            CD = fD * ID;
          yD[SD++] = sD[CD + nD], yD[SD++] = -cD, yD[SD++] = sD[CD + qD], yD[SD++] = cD
        }
        for (ID = dD; ID < GD; ++ID) {
          cD = LD[ID] + 1 << 1;
          var ZD = fD * ID;
          yD[SD++] = BD[ZD + nD], yD[SD++] = 1 | -cD, yD[SD++] = BD[ZD + qD], yD[SD++] = 1 | cD
        }
        var VD = SD >>> 1;
        UD(yD, VD);
        var bD = 0,
          TD = 0,
          iD = 0;
        for (ID = 0; ID < VD; ++ID) {
          var mD = 0 | yD[2 * ID + 1],
            KD = 1 & mD;
          if (ID < VD - 1 && mD >> 1 === yD[2 * ID + 3] >> 1 && (KD = 2, ID += 1), mD < 0) {
            for (var ED = -(mD >> 1) - 1, YD = 0; YD < iD; ++YD) {
              if (void 0 !== (MD = JD(tD[YD], ED))) return MD
            }
            if (0 !== KD)
              for (YD = 0; YD < bD; ++YD) {
                if (void 0 !== (MD = JD(uD[YD], ED))) return MD
              }
            if (1 !== KD)
              for (YD = 0; YD < TD; ++YD) {
                var MD;
                if (void 0 !== (MD = JD(zD[YD], ED))) return MD
              }
            0 === KD ? rD(uD, pD, bD++, ED) : 1 === KD ? rD(zD, jD, TD++, ED) : 2 === KD && rD(tD, eD, iD++, ED)
          } else {
            ED = (mD >> 1) - 1;
            0 === KD ? hD(uD, pD, bD--, ED) : 1 === KD ? hD(zD, jD, TD--, ED) : 2 === KD && hD(tD, eD, iD--, ED)
          }
        }
      },
      scanBipartite: function(DD, JD, FD, kD, sD, dD, zD, jD, tD, eD, GD, BD) {
        var LD = 0,
          SD = 2 * DD,
          fD = JD,
          nD = JD + DD,
          qD = 1,
          ID = 1;
        kD ? ID = xD : qD = xD;
        for (var cD = sD; cD < dD; ++cD) {
          var CD = cD + qD,
            ZD = SD * cD;
          yD[LD++] = zD[ZD + fD], yD[LD++] = -CD, yD[LD++] = zD[ZD + nD], yD[LD++] = CD
        }
        for (cD = tD; cD < eD; ++cD) {
          CD = cD + ID;
          var VD = SD * cD;
          yD[LD++] = GD[VD + fD], yD[LD++] = -CD
        }
        var bD = LD >>> 1;
        UD(yD, bD);
        var TD = 0;
        for (cD = 0; cD < bD; ++cD) {
          var iD = 0 | yD[2 * cD + 1];
          if (iD < 0) {
            var mD = !1;
            if ((CD = -iD) >= xD ? (mD = !kD, CD -= xD) : (mD = !!kD, CD -= 1), mD) rD(uD, pD, TD++, CD);
            else {
              var KD = BD[CD],
                ED = SD * CD,
                YD = GD[ED + JD + 1],
                MD = GD[ED + JD + 1 + DD];
              DD: for (var ND = 0; ND < TD; ++ND) {
                var aD = uD[ND],
                  RD = SD * aD;
                if (!(MD < zD[RD + JD + 1] || zD[RD + JD + 1 + DD] < YD)) {
                  for (var HD = JD + 2; HD < DD; ++HD)
                    if (GD[ED + HD + DD] < zD[RD + HD] || zD[RD + HD + DD] < GD[ED + HD]) continue DD;
                  var oD, gD = jD[aD];
                  if (void 0 !== (oD = kD ? FD(KD, gD) : FD(gD, KD))) return oD
                }
              }
            }
          } else hD(uD, pD, TD--, iD - qD)
        }
      },
      scanComplete: function(DD, JD, FD, kD, sD, dD, pD, zD, jD, tD, eD) {
        for (var hD = 0, rD = 2 * DD, GD = JD, BD = JD + DD, LD = kD; LD < sD; ++LD) {
          var SD = LD + xD,
            fD = rD * LD;
          yD[hD++] = dD[fD + GD], yD[hD++] = -SD, yD[hD++] = dD[fD + BD], yD[hD++] = SD
        }
        for (LD = zD; LD < jD; ++LD) {
          SD = LD + 1;
          var nD = rD * LD;
          yD[hD++] = tD[nD + GD], yD[hD++] = -SD
        }
        var qD = hD >>> 1;
        UD(yD, qD);
        var ID = 0;
        for (LD = 0; LD < qD; ++LD) {
          var cD = 0 | yD[2 * LD + 1];
          if (cD < 0) {
            if ((SD = -cD) >= xD) uD[ID++] = SD - xD;
            else {
              var CD = eD[SD -= 1],
                ZD = rD * SD,
                VD = tD[ZD + JD + 1],
                bD = tD[ZD + JD + 1 + DD];
              DD: for (var TD = 0; TD < ID; ++TD) {
                var iD = uD[TD],
                  mD = pD[iD];
                if (mD === CD) break;
                var KD = rD * iD;
                if (!(bD < dD[KD + JD + 1] || dD[KD + JD + 1 + DD] < VD)) {
                  for (var ED = JD + 2; ED < DD; ++ED)
                    if (tD[ZD + ED + DD] < dD[KD + ED] || dD[KD + ED + DD] < tD[ZD + ED]) continue DD;
                  var YD = FD(mD, CD);
                  if (void 0 !== YD) return YD
                }
              }
            }
          } else {
            for (SD = cD - xD, TD = ID - 1; TD >= 0; --TD)
              if (uD[TD] === SD) {
                for (ED = TD + 1; ED < ID; ++ED) uD[ED - 1] = uD[ED];
                break
              }-- ID
          }
        }
      }
    };
    var kD = FD(45490),
      sD = FD(45492),
      UD = FD(45517),
      xD = 1 << 28,
      dD = 1024,
      uD = kD.mallocInt32(dD),
      pD = kD.mallocInt32(dD),
      zD = kD.mallocInt32(dD),
      jD = kD.mallocInt32(dD),
      tD = kD.mallocInt32(dD),
      eD = kD.mallocInt32(dD),
      yD = kD.mallocDouble(8192);

    function hD(DD, JD, FD, kD) {
      var sD = JD[kD],
        UD = DD[FD - 1];
      DD[sD] = UD, JD[UD] = sD
    }

    function rD(DD, JD, FD, kD) {
      DD[FD] = kD, JD[kD] = FD
    }
  },
  45500: DD => {
    function JD(DD, FD, kD) {
      var sD = 0 | DD[kD];
      if (sD <= 0) return [];
      var UD, xD = new Array(sD);
      if (kD === DD.length - 1)
        for (UD = 0; UD < sD; ++UD) xD[UD] = FD;
      else
        for (UD = 0; UD < sD; ++UD) xD[UD] = JD(DD, FD, kD + 1);
      return xD
    }
    DD.exports = function(DD, FD) {
      switch ("undefined" === typeof FD && (FD = 0), typeof DD) {
        case "number":
          if (DD > 0) return function(DD, JD) {
            var FD, kD;
            for (FD = new Array(DD), kD = 0; kD < DD; ++kD) FD[kD] = JD;
            return FD
          }(0 | DD, FD);
          break;
        case "object":
          if ("number" === typeof DD.length) return JD(DD, FD, 0)
      }
      return []
    }
  },
  45442: (DD, JD, FD) => {
    DD.exports = function() {
      var DD = this;
      this.components = {}, this.comps = this.components;
      var JD = this.components,
        FD = 1,
        sD = {},
        UD = [],
        xD = [],
        dD = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function uD(DD, FD) {
        var kD = JD[FD],
          UD = sD[FD],
          xD = UD.hash[DD];
        xD && (UD.remove(DD), kD.YK && (kD.multi ? (xD.forEach((JD => {
          JD && kD.YK(DD, JD)
        })), xD.length = 0) : kD.YK(DD, xD)), dD.removals.push(UD), pD())
      }

      function pD() {
        dD.timeout || (dD.timeout = !0, setTimeout(zD, 1))
      }

      function zD() {
        dD.timeout = !1, jD()
      }

      function jD() {
        dD.multiComps.length && function(DD) {
          for (var JD = 0; JD < DD.length; JD++) {
            var {
              entID: FD,
              data: kD
            } = DD[JD], sD = kD.hash[FD];
            if (sD) {
              for (var UD = 0; UD < sD.length; UD++) sD[UD] || (sD.splice(UD, 1), UD--);
              0 === sD.length && (kD.remove(FD), dD.removals.push(kD))
            }
          }
          DD.length = 0
        }(dD.multiComps), dD.removals.length && function(DD) {
          for (var JD = 0; JD < DD.length; JD++) {
            DD[JD].flush()
          }
          DD.length = 0
        }(dD.removals)
      }
      this.dsD = sD, this._systems = UD, this._renderSystems = xD, this.psD = function(JD) {
        var kD = FD++;
        return Array.isArray(JD) && JD.forEach((JD => DD.fW(kD, JD))), kD
      }, this.deleteEntity = function(JD) {
        return Object.keys(sD).forEach((DD => {
          sD[DD].hash[JD] && uD(JD, DD)
        })), DD
      }, this.usD = function(DD) {
        if (!DD) throw new Error("Missing component definition");
        var FD = DD.name;
        if (!FD) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof FD) throw new Error("Component name must be a string.");
        if ("" === FD) throw new Error("Component name must be a non-empty string.");
        if (sD[FD]) throw new Error(`Component ${FD} already exists.`);
        var dD = {};
        return dD.name = FD, dD.multi = !!DD.multi, dD.order = isNaN(DD.order) ? 99 : DD.order, dD.stateConstructor = DD.stateConstructor || null, dD.state = DD.state || {}, dD.uZ = DD.uZ || null, dD.YK = DD.YK || null, dD.system = DD.system || null, dD.jV = DD.jV || null, JD[FD] = dD, sD[FD] = new kD, sD[FD]._pendingMultiCleanup = !1, sD[FD]._multiCleanupIDs = dD.multi ? [] : null, dD.system && (UD.push(FD), UD.sort(((DD, FD) => JD[DD].order - JD[FD].order))), dD.jV && (xD.push(FD), xD.sort(((DD, FD) => JD[DD].order - JD[FD].order))), FD
      }, this.overwriteComponent = function(DD, FD) {
        var kD = JD[DD];
        if (!kD) throw new Error(`Unknown component: ${DD}`);
        if (!FD) throw new Error("Missing component definition");
        if (kD.name !== FD.name) throw new Error("Overwriting component must use the same name property.");
        var dD = {};
        dD.name = DD, dD.multi = !!FD.multi, dD.order = isNaN(FD.order) ? 99 : FD.order, dD.state = FD.state || {}, dD.uZ = FD.uZ || null, dD.YK = FD.YK || null, dD.system = FD.system || null, dD.jV = FD.jV || null, JD[DD] = dD, sD[DD]._pendingMultiCleanup = !1, sD[DD]._multiCleanupIDs = dD.multi ? [] : null;
        var uD = UD.indexOf(DD);
        dD.system && uD < 0 && UD.push(DD), !dD.system && uD >= 0 && UD.splice(uD, 1), UD.sort(((DD, FD) => JD[DD].order - JD[FD].order));
        var pD = xD.indexOf(DD);
        dD.jV && pD < 0 && xD.push(DD), !dD.jV && pD >= 0 && xD.splice(pD, 1), xD.sort(((DD, FD) => JD[DD].order - JD[FD].order));
        var zD = dD.state;
        return this.jsD(DD).forEach((DD => {
          for (var JD in zD) JD in DD || (DD[JD] = zD[JD]);
          dD.uZ && dD.uZ(DD.tsD, DD)
        })), DD
      }, this.deleteComponent = function(FD) {
        var kD = sD[FD];
        if (!kD) throw new Error(`Unknown component: ${FD}`);
        kD.flush(), kD.list.forEach((DD => {
          DD && uD(DD.tsD || DD[0].tsD, FD)
        }));
        var dD = UD.indexOf(FD),
          pD = xD.indexOf(FD);
        return dD > -1 && UD.splice(dD, 1), pD > -1 && xD.splice(pD, 1), sD[FD].dispose(), delete sD[FD], delete JD[FD], DD
      }, this.fW = function(DD, FD, kD) {
        var UD, xD = JD[FD],
          dD = sD[FD];
        if (!dD) throw new Error(`Unknown component: ${FD}.`);
        if (dD.hash[DD] && !xD.multi) throw new Error(`Entity ${DD} already has component: ${FD}.`);
        if (xD.stateConstructor) {
          if (!(UD = new xD.stateConstructor).hasOwnProperty("tsD")) throw new Error(`Component ${xD.name} stateConstructor type does not have property __id`);
          Object.assign(UD, xD.state, kD)
        } else UD = {
          tsD: DD,
          ...xD.state,
          ...kD
        };
        if (UD.tsD = DD, xD.multi) {
          var uD = dD.hash[DD];
          uD || (uD = [], dD.add(DD, uD)), uD.push(UD)
        } else dD.add(DD, UD);
        return xD.uZ && xD.uZ(DD, UD), this
      }, this.esD = function(DD, JD) {
        var FD = sD[JD];
        if (!FD) throw new Error(`Unknown component: ${JD}.`);
        return !!FD.hash[DD]
      }, this.zsD = function(JD, FD) {
        if (!sD[FD]) throw new Error(`Unknown component: ${FD}.`);
        return uD(JD, FD), DD
      }, this.getState = function(DD, JD) {
        var FD = sD[JD];
        if (!FD) throw new Error(`Unknown component: ${JD}.`);
        return FD.hash[DD]
      }, this.jsD = function(DD) {
        var JD = sD[DD];
        if (!JD) throw new Error(`Unknown component: ${DD}.`);
        return jD(), JD.list
      }, this.ysD = function(DD) {
        if (!sD[DD]) throw new Error(`Unknown component: ${DD}.`);
        var JD = sD[DD].hash;
        return DD => JD[DD]
      }, this.hsD = function(DD) {
        if (!sD[DD]) throw new Error(`Unknown component: ${DD}.`);
        var JD = sD[DD].hash;
        return DD => !!JD[DD]
      }, this.Yj = function(FD) {
        jD();
        for (var kD = 0; kD < UD.length; kD++) {
          var xD = UD[kD],
            dD = JD[xD],
            uD = sD[xD];
          dD.system(FD, uD.list), jD()
        }
        return DD
      }, this.render = function(FD) {
        jD();
        for (var kD = 0; kD < xD.length; kD++) {
          var UD = xD[kD],
            dD = JD[UD],
            uD = sD[UD];
          dD.jV(FD, uD.list), jD()
        }
        return DD
      }, this.removeMultiComponent = function(FD, kD, UD) {
        var xD = JD[kD],
          uD = sD[kD];
        if (!uD) throw new Error(`Unknown component: ${kD}.`);
        if (!xD.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(DD, JD, FD, kD) {
          var sD = FD.hash[DD];
          if (sD) {
            var UD = sD[kD];
            UD && (sD[kD] = null, JD.YK && JD.YK(DD, UD), dD.multiComps.push({
              entID: DD,
              data: FD
            }), pD())
          }
        }(FD, xD, uD, UD), DD
      }
    };
    var kD = FD(45451)
  },
  45451: DD => {
    function JD(DD, JD) {
      var FD = DD._map[JD];
      if (delete DD.hash[JD], delete DD._map[JD], FD === DD.list.length - 1) DD.list.pop(), DD._idList.pop();
      else {
        var kD = DD.list.pop();
        DD.list[FD] = kD;
        var sD = DD._idList.pop();
        DD._idList[FD] = sD, DD._map[sD] = FD
      }
    }
    DD.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(DD, JD) {
        if ("number" === typeof this._map[DD]) {
          var FD = this._map[DD];
          this.hash[DD] = JD, this.list[FD] = JD, this._idList[FD] = DD
        } else this._map[DD] = this.list.length, this.hash[DD] = JD, this.list.push(JD), this._idList.push(DD)
      }
      remove(DD) {
        var JD = this._map[DD];
        this.hash[DD] = null, this.list[JD] = null, this._pendingRemovals.push(DD)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var DD = 0; DD < this._pendingRemovals.length; DD++) {
          var FD = this._pendingRemovals[DD];
          null === this.hash[FD] && JD(this, FD)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  45379: DD => {
    DD.exports = function(DD) {
      for (var JD = new Array(DD), FD = 0; FD < DD; ++FD) JD[FD] = FD;
      return JD
    }
  },
  45381: DD => {
    function JD(DD) {
      return !!DD.constructor && "function" === typeof DD.constructor.isBuffer && DD.constructor.isBuffer(DD)
    }
    DD.exports = function(DD) {
      return null != DD && (JD(DD) || function(DD) {
        return "function" === typeof DD.readFloatLE && "function" === typeof DD.slice && JD(DD.slice(0, 0))
      }(DD) || !!DD._isBuffer)
    }
  },
  45608: (DD, JD, FD) => {
    DD = FD.nmd(DD);
    var kD = "__lodash_hash_undefined__",
      sD = 9007199254740991,
      UD = "[object Arguments]",
      xD = "[object Boolean]",
      dD = "[object Date]",
      uD = "[object Function]",
      pD = "[object GeneratorFunction]",
      zD = "[object Map]",
      jD = "[object Number]",
      tD = "[object Object]",
      eD = "[object Promise]",
      yD = "[object RegExp]",
      hD = "[object Set]",
      rD = "[object String]",
      GD = "[object Symbol]",
      BD = "[object WeakMap]",
      LD = "[object ArrayBuffer]",
      SD = "[object DataView]",
      fD = "[object Float32Array]",
      nD = "[object Float64Array]",
      qD = "[object Int8Array]",
      ID = "[object Int16Array]",
      cD = "[object Int32Array]",
      CD = "[object Uint8Array]",
      ZD = "[object Uint8ClampedArray]",
      VD = "[object Uint16Array]",
      bD = "[object Uint32Array]",
      TD = /\w*$/,
      iD = /^\[object .+?Constructor\]$/,
      mD = /^(?:0|[1-9]\d*)$/,
      KD = {};
    KD[UD] = KD["[object Array]"] = KD[LD] = KD[SD] = KD[xD] = KD[dD] = KD[fD] = KD[nD] = KD[qD] = KD[ID] = KD[cD] = KD[zD] = KD[jD] = KD[tD] = KD[yD] = KD[hD] = KD[rD] = KD[GD] = KD[CD] = KD[ZD] = KD[VD] = KD[bD] = !0, KD["[object Error]"] = KD[uD] = KD[BD] = !1;
    var ED = "object" == typeof FD.g && FD.g && FD.g.Object === Object && FD.g,
      YD = "object" == typeof self && self && self.Object === Object && self,
      MD = ED || YD || Function("return this")(),
      ND = JD && !JD.nodeType && JD,
      aD = ND && DD && !DD.nodeType && DD,
      RD = aD && aD.exports === ND;

    function HD(DD, JD) {
      return DD.set(JD[0], JD[1]), DD
    }

    function oD(DD, JD) {
      return DD.add(JD), DD
    }

    function gD(DD, JD, FD, kD) {
      var sD = -1,
        UD = DD ? DD.length : 0;
      for (kD && UD && (FD = DD[++sD]); ++sD < UD;) FD = JD(FD, DD[sD], sD, DD);
      return FD
    }

    function vD(DD) {
      var JD = !1;
      if (null != DD && "function" != typeof DD.toString) try {
        JD = !!(DD + "")
      } catch (FD) {}
      return JD
    }

    function PD(DD) {
      var JD = -1,
        FD = Array(DD.size);
      return DD.forEach((function(DD, kD) {
        FD[++JD] = [kD, DD]
      })), FD
    }

    function lD(DD, JD) {
      return function(FD) {
        return DD(JD(FD))
      }
    }

    function OD(DD) {
      var JD = -1,
        FD = Array(DD.size);
      return DD.forEach((function(DD) {
        FD[++JD] = DD
      })), FD
    }
    var QD = Array.prototype,
      XD = Function.prototype,
      wD = Object.prototype,
      WD = MD["__core-js_shared__"],
      AD = function() {
        var DD = /[^.]+$/.exec(WD && WD.keys && WD.keys.IE_PROTO || "");
        return DD ? "Symbol(src)_1." + DD : ""
      }(),
      DJ = XD.toString,
      JJ = wD.hasOwnProperty,
      FJ = wD.toString,
      kJ = RegExp("^" + DJ.call(JJ).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      sJ = RD ? MD.jj : void 0,
      UJ = MD.Symbol,
      xJ = MD.Uint8Array,
      dJ = lD(Object.getPrototypeOf, Object),
      uJ = Object.create,
      pJ = wD.propertyIsEnumerable,
      zJ = QD.splice,
      jJ = Object.getOwnPropertySymbols,
      tJ = sJ ? sJ.isBuffer : void 0,
      eJ = lD(Object.keys, Object),
      yJ = RJ(MD, "DataView"),
      hJ = RJ(MD, "Map"),
      rJ = RJ(MD, "Promise"),
      GJ = RJ(MD, "Set"),
      BJ = RJ(MD, "WeakMap"),
      LJ = RJ(Object, "create"),
      SJ = PJ(yJ),
      fJ = PJ(hJ),
      nJ = PJ(rJ),
      qJ = PJ(GJ),
      IJ = PJ(BJ),
      cJ = UJ ? UJ.prototype : void 0,
      CJ = cJ ? cJ.valueOf : void 0;

    function ZJ(DD) {
      var JD = -1,
        FD = DD ? DD.length : 0;
      for (this.clear(); ++JD < FD;) {
        var kD = DD[JD];
        this.set(kD[0], kD[1])
      }
    }

    function VJ(DD) {
      var JD = -1,
        FD = DD ? DD.length : 0;
      for (this.clear(); ++JD < FD;) {
        var kD = DD[JD];
        this.set(kD[0], kD[1])
      }
    }

    function bJ(DD) {
      var JD = -1,
        FD = DD ? DD.length : 0;
      for (this.clear(); ++JD < FD;) {
        var kD = DD[JD];
        this.set(kD[0], kD[1])
      }
    }

    function TJ(DD) {
      this.__data__ = new VJ(DD)
    }

    function iJ(DD, JD) {
      var FD = OJ(DD) || function(DD) {
          return function(DD) {
            return function(DD) {
              return !!DD && "object" == typeof DD
            }(DD) && QJ(DD)
          }(DD) && JJ.call(DD, "callee") && (!pJ.call(DD, "callee") || FJ.call(DD) == UD)
        }(DD) ? function(DD, JD) {
          for (var FD = -1, kD = Array(DD); ++FD < DD;) kD[FD] = JD(FD);
          return kD
        }(DD.length, String) : [],
        kD = FD.length,
        sD = !!kD;
      for (var xD in DD) !JD && !JJ.call(DD, xD) || sD && ("length" == xD || gJ(xD, kD)) || FD.push(xD);
      return FD
    }

    function mJ(DD, JD, FD) {
      var kD = DD[JD];
      JJ.call(DD, JD) && lJ(kD, FD) && (void 0 !== FD || JD in DD) || (DD[JD] = FD)
    }

    function KJ(DD, JD) {
      for (var FD = DD.length; FD--;)
        if (lJ(DD[FD][0], JD)) return FD;
      return -1
    }

    function EJ(DD, JD, FD, kD, sD, eD, BD) {
      var iD;
      if (kD && (iD = eD ? kD(DD, sD, eD, BD) : kD(DD)), void 0 !== iD) return iD;
      if (!WJ(DD)) return DD;
      var mD = OJ(DD);
      if (mD) {
        if (iD = function(DD) {
            var JD = DD.length,
              FD = DD.constructor(JD);
            JD && "string" == typeof DD[0] && JJ.call(DD, "index") && (FD.index = DD.index, FD.input = DD.input);
            return FD
          }(DD), !JD) return function(DD, JD) {
          var FD = -1,
            kD = DD.length;
          JD || (JD = Array(kD));
          for (; ++FD < kD;) JD[FD] = DD[FD];
          return JD
        }(DD, iD)
      } else {
        var ED = oJ(DD),
          YD = ED == uD || ED == pD;
        if (XJ(DD)) return function(DD, JD) {
          if (JD) return DD.slice();
          var FD = new DD.constructor(DD.length);
          return DD.copy(FD), FD
        }(DD, JD);
        if (ED == tD || ED == UD || YD && !eD) {
          if (vD(DD)) return eD ? DD : {};
          if (iD = function(DD) {
              return "function" != typeof DD.constructor || vJ(DD) ? {} : (JD = dJ(DD), WJ(JD) ? uJ(JD) : {});
              var JD
            }(YD ? {} : DD), !JD) return function(DD, JD) {
            return NJ(DD, HJ(DD), JD)
          }(DD, function(DD, JD) {
            return DD && NJ(JD, AJ(JD), DD)
          }(iD, DD))
        } else {
          if (!KD[ED]) return eD ? DD : {};
          iD = function(DD, JD, FD, kD) {
            var sD = DD.constructor;
            switch (JD) {
              case LD:
                return MJ(DD);
              case xD:
              case dD:
                return new sD(+DD);
              case SD:
                return function(DD, JD) {
                  var FD = JD ? MJ(DD.buffer) : DD.buffer;
                  return new DD.constructor(FD, DD.byteOffset, DD.byteLength)
                }(DD, kD);
              case fD:
              case nD:
              case qD:
              case ID:
              case cD:
              case CD:
              case ZD:
              case VD:
              case bD:
                return function(DD, JD) {
                  var FD = JD ? MJ(DD.buffer) : DD.buffer;
                  return new DD.constructor(FD, DD.byteOffset, DD.length)
                }(DD, kD);
              case zD:
                return function(DD, JD, FD) {
                  var kD = JD ? FD(PD(DD), !0) : PD(DD);
                  return gD(kD, HD, new DD.constructor)
                }(DD, kD, FD);
              case jD:
              case rD:
                return new sD(DD);
              case yD:
                return function(DD) {
                  var JD = new DD.constructor(DD.source, TD.exec(DD));
                  return JD.lastIndex = DD.lastIndex, JD
                }(DD);
              case hD:
                return function(DD, JD, FD) {
                  var kD = JD ? FD(OD(DD), !0) : OD(DD);
                  return gD(kD, oD, new DD.constructor)
                }(DD, kD, FD);
              case GD:
                return UD = DD, CJ ? Object(CJ.call(UD)) : {}
            }
            var UD
          }(DD, ED, EJ, JD)
        }
      }
      BD || (BD = new TJ);
      var MD = BD.get(DD);
      if (MD) return MD;
      if (BD.set(DD, iD), !mD) var ND = FD ? function(DD) {
        return function(DD, JD, FD) {
          var kD = JD(DD);
          return OJ(DD) ? kD : function(DD, JD) {
            for (var FD = -1, kD = JD.length, sD = DD.length; ++FD < kD;) DD[sD + FD] = JD[FD];
            return DD
          }(kD, FD(DD))
        }(DD, AJ, HJ)
      }(DD) : AJ(DD);
      return function(DD, JD) {
        for (var FD = -1, kD = DD ? DD.length : 0; ++FD < kD && !1 !== JD(DD[FD], FD, DD););
      }(ND || DD, (function(sD, UD) {
        ND && (sD = DD[UD = sD]), mJ(iD, UD, EJ(sD, JD, FD, kD, UD, DD, BD))
      })), iD
    }

    function YJ(DD) {
      return !(!WJ(DD) || (JD = DD, AD && AD in JD)) && (wJ(DD) || vD(DD) ? kJ : iD).test(PJ(DD));
      var JD
    }

    function MJ(DD) {
      var JD = new DD.constructor(DD.byteLength);
      return new xJ(JD).set(new xJ(DD)), JD
    }

    function NJ(DD, JD, FD, kD) {
      FD || (FD = {});
      for (var sD = -1, UD = JD.length; ++sD < UD;) {
        var xD = JD[sD],
          dD = kD ? kD(FD[xD], DD[xD], xD, FD, DD) : void 0;
        mJ(FD, xD, void 0 === dD ? DD[xD] : dD)
      }
      return FD
    }

    function aJ(DD, JD) {
      var FD = DD.__data__;
      return function(DD) {
        var JD = typeof DD;
        return "string" == JD || "number" == JD || "symbol" == JD || "boolean" == JD ? "__proto__" !== DD : null === DD
      }(JD) ? FD["string" == typeof JD ? "string" : "hash"] : FD.map
    }

    function RJ(DD, JD) {
      var FD = function(DD, JD) {
        return null == DD ? void 0 : DD[JD]
      }(DD, JD);
      return YJ(FD) ? FD : void 0
    }
    ZJ.prototype.clear = function() {
      this.__data__ = LJ ? LJ(null) : {}
    }, ZJ.prototype.delete = function(DD) {
      return this.has(DD) && delete this.__data__[DD]
    }, ZJ.prototype.get = function(DD) {
      var JD = this.__data__;
      if (LJ) {
        var FD = JD[DD];
        return FD === kD ? void 0 : FD
      }
      return JJ.call(JD, DD) ? JD[DD] : void 0
    }, ZJ.prototype.has = function(DD) {
      var JD = this.__data__;
      return LJ ? void 0 !== JD[DD] : JJ.call(JD, DD)
    }, ZJ.prototype.set = function(DD, JD) {
      return this.__data__[DD] = LJ && void 0 === JD ? kD : JD, this
    }, VJ.prototype.clear = function() {
      this.__data__ = []
    }, VJ.prototype.delete = function(DD) {
      var JD = this.__data__,
        FD = KJ(JD, DD);
      return !(FD < 0) && (FD == JD.length - 1 ? JD.pop() : zJ.call(JD, FD, 1), !0)
    }, VJ.prototype.get = function(DD) {
      var JD = this.__data__,
        FD = KJ(JD, DD);
      return FD < 0 ? void 0 : JD[FD][1]
    }, VJ.prototype.has = function(DD) {
      return KJ(this.__data__, DD) > -1
    }, VJ.prototype.set = function(DD, JD) {
      var FD = this.__data__,
        kD = KJ(FD, DD);
      return kD < 0 ? FD.push([DD, JD]) : FD[kD][1] = JD, this
    }, bJ.prototype.clear = function() {
      this.__data__ = {
        hash: new ZJ,
        map: new(hJ || VJ),
        string: new ZJ
      }
    }, bJ.prototype.delete = function(DD) {
      return aJ(this, DD).delete(DD)
    }, bJ.prototype.get = function(DD) {
      return aJ(this, DD).get(DD)
    }, bJ.prototype.has = function(DD) {
      return aJ(this, DD).has(DD)
    }, bJ.prototype.set = function(DD, JD) {
      return aJ(this, DD).set(DD, JD), this
    }, TJ.prototype.clear = function() {
      this.__data__ = new VJ
    }, TJ.prototype.delete = function(DD) {
      return this.__data__.delete(DD)
    }, TJ.prototype.get = function(DD) {
      return this.__data__.get(DD)
    }, TJ.prototype.has = function(DD) {
      return this.__data__.has(DD)
    }, TJ.prototype.set = function(DD, JD) {
      var FD = this.__data__;
      if (FD instanceof VJ) {
        var kD = FD.__data__;
        if (!hJ || kD.length < 199) return kD.push([DD, JD]), this;
        FD = this.__data__ = new bJ(kD)
      }
      return FD.set(DD, JD), this
    };
    var HJ = jJ ? lD(jJ, Object) : function() {
        return []
      },
      oJ = function(DD) {
        return FJ.call(DD)
      };

    function gJ(DD, JD) {
      return !!(JD = null == JD ? sD : JD) && ("number" == typeof DD || mD.test(DD)) && DD > -1 && DD % 1 == 0 && DD < JD
    }

    function vJ(DD) {
      var JD = DD && DD.constructor;
      return DD === ("function" == typeof JD && JD.prototype || wD)
    }

    function PJ(DD) {
      if (null != DD) {
        try {
          return DJ.call(DD)
        } catch (JD) {}
        try {
          return DD + ""
        } catch (JD) {}
      }
      return ""
    }

    function lJ(DD, JD) {
      return DD === JD || DD !== DD && JD !== JD
    }(yJ && oJ(new yJ(new ArrayBuffer(1))) != SD || hJ && oJ(new hJ) != zD || rJ && oJ(rJ.resolve()) != eD || GJ && oJ(new GJ) != hD || BJ && oJ(new BJ) != BD) && (oJ = function(DD) {
      var JD = FJ.call(DD),
        FD = JD == tD ? DD.constructor : void 0,
        kD = FD ? PJ(FD) : void 0;
      if (kD) switch (kD) {
        case SJ:
          return SD;
        case fJ:
          return zD;
        case nJ:
          return eD;
        case qJ:
          return hD;
        case IJ:
          return BD
      }
      return JD
    });
    var OJ = Array.isArray;

    function QJ(DD) {
      return null != DD && function(DD) {
        return "number" == typeof DD && DD > -1 && DD % 1 == 0 && DD <= sD
      }(DD.length) && !wJ(DD)
    }
    var XJ = tJ || function() {
      return !1
    };

    function wJ(DD) {
      var JD = WJ(DD) ? FJ.call(DD) : "";
      return JD == uD || JD == pD
    }

    function WJ(DD) {
      var JD = typeof DD;
      return !!DD && ("object" == JD || "function" == JD)
    }

    function AJ(DD) {
      return QJ(DD) ? iJ(DD) : function(DD) {
        if (!vJ(DD)) return eJ(DD);
        var JD = [];
        for (var FD in Object(DD)) JJ.call(DD, FD) && "constructor" != FD && JD.push(FD);
        return JD
      }(DD)
    }
    DD.exports = function(DD) {
      return EJ(DD, !0, !0)
    }
  },
  45377: (DD, JD, FD) => {
    var kD = FD(45379),
      sD = FD(45381),
      UD = "undefined" !== typeof Float64Array;

    function xD(DD, JD) {
      return DD[0] - JD[0]
    }

    function dD() {
      var DD, JD = this.stride,
        FD = new Array(JD.length);
      for (DD = 0; DD < FD.length; ++DD) FD[DD] = [Math.abs(JD[DD]), DD];
      FD.sort(xD);
      var kD = new Array(FD.length);
      for (DD = 0; DD < kD.length; ++DD) kD[DD] = FD[DD][1];
      return kD
    }

    function uD(DD, JD) {
      var FD = ["View", JD, "d", DD].join("");
      JD < 0 && (FD = "View_Nil" + DD);
      var sD = "generic" === DD;
      if (-1 === JD) {
        var UD = "function " + FD + "(a){this.data=a;};var proto=" + FD + ".prototype;proto.dtype='" + DD + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + FD + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + FD + "(a){return new " + FD + "(a);}";
        return new Function(UD)()
      }
      if (0 === JD) {
        UD = "function " + FD + "(a,d) {this.data = a;this.offset = d};var proto=" + FD + ".prototype;proto.dtype='" + DD + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + FD + "_copy() {return new " + FD + "(this.data,this.offset)};proto.pick=function " + FD + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + FD + "_get(){return " + (sD ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + FD + "_set(v){return " + (sD ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + FD + "(a,b,c,d){return new " + FD + "(a,d)}";
        return new Function("TrivialArray", UD)(pD[DD][0])
      }
      UD = ["'use strict'"];
      var xD = kD(JD),
        uD = xD.map((function(DD) {
          return "i" + DD
        })),
        zD = "this.offset+" + xD.map((function(DD) {
          return "this.stride[" + DD + "]*i" + DD
        })).join("+"),
        jD = xD.map((function(DD) {
          return "b" + DD
        })).join(","),
        tD = xD.map((function(DD) {
          return "c" + DD
        })).join(",");
      UD.push("function " + FD + "(a," + jD + "," + tD + ",d){this.data=a", "this.shape=[" + jD + "]", "this.stride=[" + tD + "]", "this.offset=d|0}", "var proto=" + FD + ".prototype", "proto.dtype='" + DD + "'", "proto.dimension=" + JD), UD.push("Object.defineProperty(proto,'size',{get:function " + FD + "_size(){return " + xD.map((function(DD) {
        return "this.shape[" + DD + "]"
      })).join("*"), "}})"), 1 === JD ? UD.push("proto.order=[0]") : (UD.push("Object.defineProperty(proto,'order',{get:"), JD < 4 ? (UD.push("function " + FD + "_order(){"), 2 === JD ? UD.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === JD && UD.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : UD.push("ORDER})")), UD.push("proto.set=function " + FD + "_set(" + uD.join(",") + ",v){"), sD ? UD.push("return this.data.set(" + zD + ",v)}") : UD.push("return this.data[" + zD + "]=v}"), UD.push("proto.get=function " + FD + "_get(" + uD.join(",") + "){"), sD ? UD.push("return this.data.get(" + zD + ")}") : UD.push("return this.data[" + zD + "]}"), UD.push("proto.index=function " + FD + "_index(", uD.join(), "){return " + zD + "}"), UD.push("proto.hi=function " + FD + "_hi(" + uD.join(",") + "){return new " + FD + "(this.data," + xD.map((function(DD) {
        return ["(typeof i", DD, "!=='number'||i", DD, "<0)?this.shape[", DD, "]:i", DD, "|0"].join("")
      })).join(",") + "," + xD.map((function(DD) {
        return "this.stride[" + DD + "]"
      })).join(",") + ",this.offset)}");
      var eD = xD.map((function(DD) {
          return "a" + DD + "=this.shape[" + DD + "]"
        })),
        yD = xD.map((function(DD) {
          return "c" + DD + "=this.stride[" + DD + "]"
        }));
      UD.push("proto.lo=function " + FD + "_lo(" + uD.join(",") + "){var b=this.offset,d=0," + eD.join(",") + "," + yD.join(","));
      for (var hD = 0; hD < JD; ++hD) UD.push("if(typeof i" + hD + "==='number'&&i" + hD + ">=0){d=i" + hD + "|0;b+=c" + hD + "*d;a" + hD + "-=d}");
      UD.push("return new " + FD + "(this.data," + xD.map((function(DD) {
        return "a" + DD
      })).join(",") + "," + xD.map((function(DD) {
        return "c" + DD
      })).join(",") + ",b)}"), UD.push("proto.step=function " + FD + "_step(" + uD.join(",") + "){var " + xD.map((function(DD) {
        return "a" + DD + "=this.shape[" + DD + "]"
      })).join(",") + "," + xD.map((function(DD) {
        return "b" + DD + "=this.stride[" + DD + "]"
      })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
      for (hD = 0; hD < JD; ++hD) UD.push("if(typeof i" + hD + "==='number'){d=i" + hD + "|0;if(d<0){c+=b" + hD + "*(a" + hD + "-1);a" + hD + "=ceil(-a" + hD + "/d)}else{a" + hD + "=ceil(a" + hD + "/d)}b" + hD + "*=d}");
      UD.push("return new " + FD + "(this.data," + xD.map((function(DD) {
        return "a" + DD
      })).join(",") + "," + xD.map((function(DD) {
        return "b" + DD
      })).join(",") + ",c)}");
      var rD = new Array(JD),
        GD = new Array(JD);
      for (hD = 0; hD < JD; ++hD) rD[hD] = "a[i" + hD + "]", GD[hD] = "b[i" + hD + "]";
      UD.push("proto.transpose=function " + FD + "_transpose(" + uD + "){" + uD.map((function(DD, JD) {
        return DD + "=(" + DD + "===undefined?" + JD + ":" + DD + "|0)"
      })).join(";"), "var a=this.shape,b=this.stride;return new " + FD + "(this.data," + rD.join(",") + "," + GD.join(",") + ",this.offset)}"), UD.push("proto.pick=function " + FD + "_pick(" + uD + "){var a=[],b=[],c=this.offset");
      for (hD = 0; hD < JD; ++hD) UD.push("if(typeof i" + hD + "==='number'&&i" + hD + ">=0){c=(c+this.stride[" + hD + "]*i" + hD + ")|0}else{a.push(this.shape[" + hD + "]);b.push(this.stride[" + hD + "])}");
      return UD.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), UD.push("return function construct_" + FD + "(data,shape,stride,offset){return new " + FD + "(data," + xD.map((function(DD) {
        return "shape[" + DD + "]"
      })).join(",") + "," + xD.map((function(DD) {
        return "stride[" + DD + "]"
      })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", UD.join("\n"))(pD[DD], dD)
    }
    var pD = {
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
    DD.exports = function(DD, JD, FD, kD) {
      if (void 0 === DD) return (0, pD.array[0])([]);
      "number" === typeof DD && (DD = [DD]), void 0 === JD && (JD = [DD.length]);
      var xD = JD.length;
      if (void 0 === FD) {
        FD = new Array(xD);
        for (var dD = xD - 1, zD = 1; dD >= 0; --dD) FD[dD] = zD, zD *= JD[dD]
      }
      if (void 0 === kD) {
        kD = 0;
        for (dD = 0; dD < xD; ++dD) FD[dD] < 0 && (kD -= (JD[dD] - 1) * FD[dD])
      }
      for (var jD = function(DD) {
          if (sD(DD)) return "buffer";
          if (UD) switch (Object.prototype.toString.call(DD)) {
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
          return Array.isArray(DD) ? "array" : "generic"
        }(DD), tD = pD[jD]; tD.length <= xD + 1;) tD.push(uD(jD, tD.length - 1));
      return (0, tD[xD + 1])(DD, JD, FD, kD)
    }
  },
  45642: DD => {
    function JD(DD, JD, FD) {
      for (var kD = DD.length, sD = -1 / 0, UD = 1 / 0, xD = 0; xD < kD; xD++) {
        var dD = (FD[0][xD] - DD[xD]) / JD[xD],
          uD = (FD[1][xD] - DD[xD]) / JD[xD];
        if (dD > uD) {
          var pD = dD;
          dD = uD, uD = pD
        }
        if (uD < sD || dD > UD) return 1 / 0;
        dD > sD && (sD = dD), uD < UD && (UD = uD)
      }
      return sD > UD ? 1 / 0 : sD
    }
    DD.exports = function(DD, FD, kD, sD) {
      var UD = JD(FD, kD, sD);
      if (UD === 1 / 0) DD = null;
      else {
        DD = DD || [];
        for (var xD = 0; xD < FD.length; xD++) DD[xD] = FD[xD] + kD[xD] * UD
      }
      return DD
    }, DD.exports.distance = JD
  },
  43066: (DD, JD, FD) => {
    var kD = FD(43075);

    function sD(DD) {
      for (var JD, FD, sD = 0, UD = DD.length, xD = 0; xD < DD.length;) {
        for (JD = DD[xD], FD = 0; xD < UD && DD[xD] === JD;) ++xD, ++FD;
        sD += kD.log2(FD) / 7 | 0, sD += kD.log2(JD >>> 0) / 7 | 0, sD += 2
      }
      return sD
    }
    JD.size = sD, JD.encode = function(DD, JD) {
      JD || (JD = new Uint8Array(sD(DD)));
      for (var FD, kD, UD = 0, xD = JD.length, dD = 0; dD < DD.length;) {
        for (FD = DD[dD], kD = 0; dD < DD.length && DD[dD] === FD;) ++dD, ++kD;
        for (; UD < xD && kD >= 128;) JD[UD++] = 128 + (127 & kD), kD >>>= 7;
        if (UD >= xD) throw new Error("RLE buffer overflow");
        for (JD[UD++] = kD, FD >>>= 0; UD < xD && FD >= 128;) JD[UD++] = 128 + (127 & FD), FD >>>= 7;
        if (UD >= xD) throw new Error("RLE buffer overflow");
        JD[UD++] = FD
      }
      return JD
    }, JD.decode = function(DD, JD) {
      for (var FD, kD, sD, UD, xD = JD.length, dD = DD.length, uD = 0, pD = 0; pD < dD;) {
        for (FD = 0, kD = 0; pD < dD && DD[pD] >= 128;) FD += (127 & DD[pD++]) << kD, kD += 7;
        if (FD += DD[pD++] << kD, pD >= dD) throw new Error("RLE buffer underrun");
        if (uD + FD > xD) throw new Error("Chunk buffer overflow");
        for (sD = 0, kD = 0; pD < dD && DD[pD] >= 128;) sD += (127 & DD[pD++]) << kD, kD += 7;
        if (pD >= dD) throw new Error("RLE buffer underrun");
        for (sD += DD[pD++] << kD, UD = 0; UD < FD; ++UD) JD[uD++] = sD
      }
      return JD
    }
  },
  43075: (DD, JD) => {
    function FD(DD) {
      var JD = 32;
      return (DD &= -DD) && JD--, 65535 & DD && (JD -= 16), 16711935 & DD && (JD -= 8), 252645135 & DD && (JD -= 4), 858993459 & DD && (JD -= 2), 1431655765 & DD && (JD -= 1), JD
    }
    JD.INT_BITS = 32, JD.INT_MAX = 2147483647, JD.INT_MIN = -1 << 31, JD.sign = function(DD) {
      return (DD > 0) - (DD < 0)
    }, JD.abs = function(DD) {
      var JD = DD >> 31;
      return (DD ^ JD) - JD
    }, JD.min = function(DD, JD) {
      return JD ^ (DD ^ JD) & -(DD < JD)
    }, JD.max = function(DD, JD) {
      return DD ^ (DD ^ JD) & -(DD < JD)
    }, JD.isPow2 = function(DD) {
      return !(DD & DD - 1) && !!DD
    }, JD.log2 = function(DD) {
      var JD, FD;
      return JD = (DD > 65535) << 4, JD |= FD = ((DD >>>= JD) > 255) << 3, JD |= FD = ((DD >>>= FD) > 15) << 2, (JD |= FD = ((DD >>>= FD) > 3) << 1) | (DD >>>= FD) >> 1
    }, JD.log10 = function(DD) {
      return DD >= 1e9 ? 9 : DD >= 1e8 ? 8 : DD >= 1e7 ? 7 : DD >= 1e6 ? 6 : DD >= 1e5 ? 5 : DD >= 1e4 ? 4 : DD >= 1e3 ? 3 : DD >= 100 ? 2 : DD >= 10 ? 1 : 0
    }, JD.popCount = function(DD) {
      return 16843009 * ((DD = (858993459 & (DD -= DD >>> 1 & 1431655765)) + (DD >>> 2 & 858993459)) + (DD >>> 4) & 252645135) >>> 24
    }, JD.countTrailingZeros = FD, JD.nextPow2 = function(DD) {
      return DD += 0 === DD, --DD, DD |= DD >>> 1, DD |= DD >>> 2, DD |= DD >>> 4, DD |= DD >>> 8, (DD |= DD >>> 16) + 1
    }, JD.prevPow2 = function(DD) {
      return DD |= DD >>> 1, DD |= DD >>> 2, DD |= DD >>> 4, DD |= DD >>> 8, (DD |= DD >>> 16) - (DD >>> 1)
    }, JD.parity = function(DD) {
      return DD ^= DD >>> 16, DD ^= DD >>> 8, DD ^= DD >>> 4, 27030 >>> (DD &= 15) & 1
    };
    var kD = new Array(256);
    ! function(DD) {
      for (var JD = 0; JD < 256; ++JD) {
        var FD = JD,
          kD = JD,
          sD = 7;
        for (FD >>>= 1; FD; FD >>>= 1) kD <<= 1, kD |= 1 & FD, --sD;
        DD[JD] = kD << sD & 255
      }
    }(kD), JD.reverse = function(DD) {
      return kD[255 & DD] << 24 | kD[DD >>> 8 & 255] << 16 | kD[DD >>> 16 & 255] << 8 | kD[DD >>> 24 & 255]
    }, JD.interleave2 = function(DD, JD) {
      return (DD = 1431655765 & ((DD = 858993459 & ((DD = 252645135 & ((DD = 16711935 & ((DD &= 65535) | DD << 8)) | DD << 4)) | DD << 2)) | DD << 1)) | (JD = 1431655765 & ((JD = 858993459 & ((JD = 252645135 & ((JD = 16711935 & ((JD &= 65535) | JD << 8)) | JD << 4)) | JD << 2)) | JD << 1)) << 1
    }, JD.deinterleave2 = function(DD, JD) {
      return (DD = 65535 & ((DD = 16711935 & ((DD = 252645135 & ((DD = 858993459 & ((DD = DD >>> JD & 1431655765) | DD >>> 1)) | DD >>> 2)) | DD >>> 4)) | DD >>> 16)) << 16 >> 16
    }, JD.interleave3 = function(DD, JD, FD) {
      return DD = 1227133513 & ((DD = 3272356035 & ((DD = 251719695 & ((DD = 4278190335 & ((DD &= 1023) | DD << 16)) | DD << 8)) | DD << 4)) | DD << 2), (DD |= (JD = 1227133513 & ((JD = 3272356035 & ((JD = 251719695 & ((JD = 4278190335 & ((JD &= 1023) | JD << 16)) | JD << 8)) | JD << 4)) | JD << 2)) << 1) | (FD = 1227133513 & ((FD = 3272356035 & ((FD = 251719695 & ((FD = 4278190335 & ((FD &= 1023) | FD << 16)) | FD << 8)) | FD << 4)) | FD << 2)) << 2
    }, JD.deinterleave3 = function(DD, JD) {
      return (DD = 1023 & ((DD = 4278190335 & ((DD = 251719695 & ((DD = 3272356035 & ((DD = DD >>> JD & 1227133513) | DD >>> 2)) | DD >>> 4)) | DD >>> 8)) | DD >>> 16)) << 22 >> 22
    }, JD.nextCombination = function(DD) {
      var JD = DD | DD - 1;
      return JD + 1 | (~JD & -~JD) - 1 >>> FD(DD) + 1
    }
  },
  44812: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD,
      f: () => tD,
      j: () => eD,
      l: () => uD,
      p: () => jD,
      s: () => zD,
      u: () => pD
    });
    var kD = FD(43276),
      sD = FD(43340),
      UD = FD(43292);
    class xD {
      constructor(DD, JD, FD) {
        this.name = DD, this.from = JD, this.to = FD
      }
      clone() {
        return new xD(this.name, this.from, this.to)
      }
    }
    var dD = FD(43326);
    const uD = Object.freeze(new kD.d(0, 0, 0, 0)),
      pD = Object.freeze(kD.l.Zero()),
      zD = Object.freeze(kD.k.Zero()),
      jD = Object.freeze(dD.b.Zero()),
      tD = Object.freeze(sD.d.Black()),
      eD = Object.freeze(new sD.h(0, 0, 0, 0)),
      yD = {
        key: 0,
        repeatCount: 0,
        NJ: 2
      };
    class hD {
      static _PrepareAnimation(DD, JD, FD, UD, xD, uD, pD, zD) {
        let jD;
        if (!isNaN(parseFloat(xD)) && isFinite(xD) ? jD = hD.ANIMATIONTYPE_FLOAT : xD instanceof kD.d ? jD = hD.ANIMATIONTYPE_QUATERNION : xD instanceof kD.l ? jD = hD.ANIMATIONTYPE_VECTOR3 : xD instanceof kD.k ? jD = hD.ANIMATIONTYPE_VECTOR2 : xD instanceof sD.d ? jD = hD.ANIMATIONTYPE_COLOR3 : xD instanceof sD.h ? jD = hD.ANIMATIONTYPE_COLOR4 : xD instanceof dD.b && (jD = hD.ANIMATIONTYPE_SIZE), void 0 == jD) return null;
        const tD = new hD(DD, JD, FD, jD, pD),
          eD = [{
            frame: 0,
            value: xD
          }, {
            frame: UD,
            value: uD
          }];
        return tD.setKeys(eD), void 0 !== zD && tD.setEasingFunction(zD), tD
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const DD of this._runtimeAnimations)
          if (!DD.isStopped()) return !0;
        return !1
      }
      constructor(DD, JD, FD, kD, sD, UD) {
        this.name = DD, this.targetProperty = JD, this.framePerSecond = FD, this.dataType = kD, this.NJ = sD, this.enableBlending = UD, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = JD.split("."), this.dataType = kD, this.NJ = void 0 === sD ? hD.ANIMATIONLOOPMODE_CYCLE : sD, this.uniqueId = hD._UniqueIdGenerator++
      }
      toString(DD) {
        let JD = "Name: " + this.name + ", property: " + this.targetProperty;
        if (JD += ", datatype: " + ["Float", "mC", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], JD += ", nKeys: " + (this._keys ? this._keys.length : "none"), JD += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), DD) {
          JD += ", Ranges: {";
          let DD = !0;
          for (const FD in this._ranges) DD || (JD += ", "), DD = !1, JD += FD;
          JD += "}"
        }
        return JD
      }
      addEvent(DD) {
        this._events.push(DD), this._events.sort(((DD, JD) => DD.frame - JD.frame))
      }
      removeEvents(DD) {
        for (let JD = 0; JD < this._events.length; JD++) this._events[JD].frame === DD && (this._events.splice(JD, 1), JD--)
      }
      getEvents() {
        return this._events
      }
      createRange(DD, JD, FD) {
        this._ranges[DD] || (this._ranges[DD] = new xD(DD, JD, FD))
      }
      deleteRange(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FD = this._ranges[DD];
        if (FD) {
          if (JD) {
            const DD = FD.from,
              JD = FD.to;
            for (let FD = this._keys.length - 1; FD >= 0; FD--) this._keys[FD].frame >= DD && this._keys[FD].frame <= JD && this._keys.splice(FD, 1)
          }
          this._ranges[DD] = null
        }
      }
      getRange(DD) {
        return this._ranges[DD]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let DD = 0;
        for (let JD = 0, FD = this._keys.length; JD < FD; JD++) DD < this._keys[JD].frame && (DD = this._keys[JD].frame);
        return DD
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(DD) {
        this._easingFunction = DD
      }
      floatInterpolateFunction(DD, JD, FD) {
        return (0, UD.l)(DD, JD, FD)
      }
      floatInterpolateFunctionWithTangents(DD, JD, FD, kD, sD) {
        return (0, UD.e)(DD, JD, FD, kD, sD)
      }
      quaternionInterpolateFunction(DD, JD, FD) {
        return kD.d.Slerp(DD, JD, FD)
      }
      quaternionInterpolateFunctionWithTangents(DD, JD, FD, sD, UD) {
        return kD.d.Hermite(DD, JD, FD, sD, UD).normalize()
      }
      vector3InterpolateFunction(DD, JD, FD) {
        return kD.l.Lerp(DD, JD, FD)
      }
      vector3InterpolateFunctionWithTangents(DD, JD, FD, sD, UD) {
        return kD.l.Hermite(DD, JD, FD, sD, UD)
      }
      vector2InterpolateFunction(DD, JD, FD) {
        return kD.k.Lerp(DD, JD, FD)
      }
      vector2InterpolateFunctionWithTangents(DD, JD, FD, sD, UD) {
        return kD.k.Hermite(DD, JD, FD, sD, UD)
      }
      sizeInterpolateFunction(DD, JD, FD) {
        return dD.b.Lerp(DD, JD, FD)
      }
      color3InterpolateFunction(DD, JD, FD) {
        return sD.d.Lerp(DD, JD, FD)
      }
      color3InterpolateFunctionWithTangents(DD, JD, FD, kD, UD) {
        return sD.d.Hermite(DD, JD, FD, kD, UD)
      }
      color4InterpolateFunction(DD, JD, FD) {
        return sD.h.Lerp(DD, JD, FD)
      }
      color4InterpolateFunctionWithTangents(DD, JD, FD, kD, UD) {
        return sD.h.Hermite(DD, JD, FD, kD, UD)
      }
      _getKeyValue(DD) {
        return "function" === typeof DD ? DD() : DD
      }
      evaluate(DD) {
        return yD.key = 0, this._interpolate(DD, yD)
      }
      _interpolate(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (JD.NJ === hD.ANIMATIONLOOPMODE_CONSTANT && JD.repeatCount > 0) return JD.highLimitValue.clone ? JD.highLimitValue.clone() : JD.highLimitValue;
        const kD = this._keys;
        let sD;
        if (this._coreAnimation) sD = this._coreAnimation._key;
        else {
          const UD = kD.length;
          for (sD = JD.key; sD >= 0 && DD < kD[sD].frame;) --sD;
          for (; sD + 1 <= UD - 1 && DD >= kD[sD + 1].frame;) ++sD;
          if (JD.key = sD, sD < 0) return FD ? void 0 : this._getKeyValue(kD[0].value);
          if (sD + 1 > UD - 1) return FD ? void 0 : this._getKeyValue(kD[UD - 1].value);
          this._key = sD
        }
        const UD = kD[sD],
          xD = kD[sD + 1];
        if (FD && (DD === UD.frame || DD === xD.frame)) return;
        const dD = this._getKeyValue(UD.value),
          yD = this._getKeyValue(xD.value);
        if (1 === UD.interpolation) return xD.frame > DD ? dD : yD;
        const rD = void 0 !== UD.outTangent && void 0 !== xD.inTangent,
          GD = xD.frame - UD.frame;
        let BD = (DD - UD.frame) / GD;
        const LD = UD.easingFunction || this.getEasingFunction();
        switch (LD && (BD = LD.ease(BD)), this.dataType) {
          case hD.ANIMATIONTYPE_FLOAT: {
            const DD = rD ? this.floatInterpolateFunctionWithTangents(dD, UD.outTangent * GD, yD, xD.inTangent * GD, BD) : this.floatInterpolateFunction(dD, yD, BD);
            switch (JD.NJ) {
              case hD.ANIMATIONLOOPMODE_CYCLE:
              case hD.ANIMATIONLOOPMODE_CONSTANT:
              case hD.ANIMATIONLOOPMODE_YOYO:
                return DD;
              case hD.ANIMATIONLOOPMODE_RELATIVE:
              case hD.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (JD.offsetValue ?? 0) * JD.repeatCount + DD
            }
            break
          }
          case hD.ANIMATIONTYPE_QUATERNION: {
            const DD = rD ? this.quaternionInterpolateFunctionWithTangents(dD, UD.outTangent.scale(GD), yD, xD.inTangent.scale(GD), BD) : this.quaternionInterpolateFunction(dD, yD, BD);
            switch (JD.NJ) {
              case hD.ANIMATIONLOOPMODE_CYCLE:
              case hD.ANIMATIONLOOPMODE_CONSTANT:
              case hD.ANIMATIONLOOPMODE_YOYO:
                return DD;
              case hD.ANIMATIONLOOPMODE_RELATIVE:
              case hD.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return DD.addInPlace((JD.offsetValue || uD).scale(JD.repeatCount))
            }
            return DD
          }
          case hD.ANIMATIONTYPE_VECTOR3: {
            const DD = rD ? this.vector3InterpolateFunctionWithTangents(dD, UD.outTangent.scale(GD), yD, xD.inTangent.scale(GD), BD) : this.vector3InterpolateFunction(dD, yD, BD);
            switch (JD.NJ) {
              case hD.ANIMATIONLOOPMODE_CYCLE:
              case hD.ANIMATIONLOOPMODE_CONSTANT:
              case hD.ANIMATIONLOOPMODE_YOYO:
                return DD;
              case hD.ANIMATIONLOOPMODE_RELATIVE:
              case hD.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return DD.add((JD.offsetValue || pD).scale(JD.repeatCount))
            }
            break
          }
          case hD.ANIMATIONTYPE_VECTOR2: {
            const DD = rD ? this.vector2InterpolateFunctionWithTangents(dD, UD.outTangent.scale(GD), yD, xD.inTangent.scale(GD), BD) : this.vector2InterpolateFunction(dD, yD, BD);
            switch (JD.NJ) {
              case hD.ANIMATIONLOOPMODE_CYCLE:
              case hD.ANIMATIONLOOPMODE_CONSTANT:
              case hD.ANIMATIONLOOPMODE_YOYO:
                return DD;
              case hD.ANIMATIONLOOPMODE_RELATIVE:
              case hD.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return DD.add((JD.offsetValue || zD).scale(JD.repeatCount))
            }
            break
          }
          case hD.ANIMATIONTYPE_SIZE:
            switch (JD.NJ) {
              case hD.ANIMATIONLOOPMODE_CYCLE:
              case hD.ANIMATIONLOOPMODE_CONSTANT:
              case hD.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(dD, yD, BD);
              case hD.ANIMATIONLOOPMODE_RELATIVE:
              case hD.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(dD, yD, BD).add((JD.offsetValue || jD).scale(JD.repeatCount))
            }
            break;
          case hD.ANIMATIONTYPE_COLOR3: {
            const DD = rD ? this.color3InterpolateFunctionWithTangents(dD, UD.outTangent.scale(GD), yD, xD.inTangent.scale(GD), BD) : this.color3InterpolateFunction(dD, yD, BD);
            switch (JD.NJ) {
              case hD.ANIMATIONLOOPMODE_CYCLE:
              case hD.ANIMATIONLOOPMODE_CONSTANT:
              case hD.ANIMATIONLOOPMODE_YOYO:
                return DD;
              case hD.ANIMATIONLOOPMODE_RELATIVE:
              case hD.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return DD.add((JD.offsetValue || tD).scale(JD.repeatCount))
            }
            break
          }
          case hD.ANIMATIONTYPE_COLOR4: {
            const DD = rD ? this.color4InterpolateFunctionWithTangents(dD, UD.outTangent.scale(GD), yD, xD.inTangent.scale(GD), BD) : this.color4InterpolateFunction(dD, yD, BD);
            switch (JD.NJ) {
              case hD.ANIMATIONLOOPMODE_CYCLE:
              case hD.ANIMATIONLOOPMODE_CONSTANT:
              case hD.ANIMATIONLOOPMODE_YOYO:
                return DD;
              case hD.ANIMATIONLOOPMODE_RELATIVE:
              case hD.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return DD.add((JD.offsetValue || eD).scale(JD.repeatCount))
            }
            break
          }
          case hD.ANIMATIONTYPE_MATRIX:
            switch (JD.NJ) {
              case hD.ANIMATIONLOOPMODE_CYCLE:
              case hD.ANIMATIONLOOPMODE_CONSTANT:
              case hD.ANIMATIONLOOPMODE_YOYO:
                return hD.AllowMatricesInterpolation ? this.matrixInterpolateFunction(dD, yD, BD, JD.workValue) : dD;
              case hD.ANIMATIONLOOPMODE_RELATIVE:
              case hD.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return dD
            }
        }
        return 0
      }
      matrixInterpolateFunction(DD, JD, FD, sD) {
        return hD.AllowMatrixDecomposeForInterpolation ? sD ? (kD.c.DecomposeLerpToRef(DD, JD, FD, sD), sD) : kD.c.DecomposeLerp(DD, JD, FD) : sD ? (kD.c.LerpToRef(DD, JD, FD, sD), sD) : kD.c.Lerp(DD, JD, FD)
      }
      clone() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JD = new hD(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.NJ);
        if (JD.enableBlending = this.enableBlending, JD.blendingSpeed = this.blendingSpeed, this._keys && JD.setKeys(this._keys, !1, DD), this._ranges) {
          JD._ranges = {};
          for (const DD in this._ranges) {
            const FD = this._ranges[DD];
            FD && (JD._ranges[DD] = FD.clone())
          }
        }
        return JD
      }
      setKeys(DD) {
        let JD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = DD;
        else if (this._keys = DD.slice(0), JD)
          for (let FD = 0; FD < this._keys.length; FD++) {
            const DD = this._keys[FD];
            this._keys[FD] = {
              frame: DD.frame,
              value: DD.value.clone ? DD.value.clone() : DD.value,
              inTangent: DD.inTangent && DD.inTangent.clone ? DD.inTangent.clone() : DD.inTangent,
              outTangent: DD.outTangent && DD.outTangent.clone ? DD.outTangent.clone() : DD.outTangent,
              interpolation: DD.interpolation,
              lockedTangent: DD.lockedTangent,
              easingFunction: DD.easingFunction
            }
          }
      }
      createKeyForFrame(DD) {
        yD.key = 0;
        const JD = this._interpolate(DD, yD, !0);
        if (!JD) return this._keys[yD.key].frame === DD ? yD.key : yD.key + 1;
        const FD = {
          frame: DD,
          value: JD.clone ? JD.clone() : JD
        };
        return this._keys.splice(yD.key + 1, 0, FD), yD.key + 1
      }
      serialize() {
        const DD = {};
        DD.name = this.name, DD.property = this.targetProperty, DD.framePerSecond = this.framePerSecond, DD.dataType = this.dataType, DD.loopBehavior = this.NJ, DD.enableBlending = this.enableBlending, DD.blendingSpeed = this.blendingSpeed;
        const JD = this.dataType;
        DD.keys = [];
        const FD = this.getKeys();
        for (let kD = 0; kD < FD.length; kD++) {
          const sD = FD[kD],
            UD = {};
          switch (UD.frame = sD.frame, JD) {
            case hD.ANIMATIONTYPE_FLOAT:
              UD.values = [sD.value], void 0 !== sD.inTangent && UD.values.push(sD.inTangent), void 0 !== sD.outTangent && (void 0 === sD.inTangent && UD.values.push(void 0), UD.values.push(sD.outTangent)), void 0 !== sD.interpolation && (void 0 === sD.inTangent && UD.values.push(void 0), void 0 === sD.outTangent && UD.values.push(void 0), UD.values.push(sD.interpolation));
              break;
            case hD.ANIMATIONTYPE_QUATERNION:
            case hD.ANIMATIONTYPE_MATRIX:
            case hD.ANIMATIONTYPE_VECTOR3:
            case hD.ANIMATIONTYPE_COLOR3:
            case hD.ANIMATIONTYPE_COLOR4:
              UD.values = sD.value.hFD(), void 0 != sD.inTangent && UD.values.push(sD.inTangent.hFD()), void 0 != sD.outTangent && (void 0 === sD.inTangent && UD.values.push(void 0), UD.values.push(sD.outTangent.hFD())), void 0 !== sD.interpolation && (void 0 === sD.inTangent && UD.values.push(void 0), void 0 === sD.outTangent && UD.values.push(void 0), UD.values.push(sD.interpolation))
          }
          DD.keys.push(UD)
        }
        DD.xt = [];
        for (const kD in this._ranges) {
          const JD = this._ranges[kD];
          if (!JD) continue;
          const FD = {};
          FD.name = kD, FD.from = JD.from, FD.to = JD.to, DD.xt.push(FD)
        }
        return DD
      }
      static _UniversalLerp(DD, JD, FD) {
        const kD = DD.constructor;
        return kD.Lerp ? kD.Lerp(DD, JD, FD) : kD.Slerp ? kD.Slerp(DD, JD, FD) : DD.toFixed ? DD * (1 - FD) + FD * JD : JD
      }
    }
    hD._UniqueIdGenerator = 0, hD.AllowMatricesInterpolation = !1, hD.AllowMatrixDecomposeForInterpolation = !0, hD.InheritOriginalValueFromActiveAnimations = !1, hD.SnippetUrl = "https://snippet.babylonjs.com", hD.ANIMATIONTYPE_FLOAT = 0, hD.ANIMATIONTYPE_VECTOR3 = 1, hD.ANIMATIONTYPE_QUATERNION = 2, hD.ANIMATIONTYPE_MATRIX = 3, hD.ANIMATIONTYPE_COLOR3 = 4, hD.ANIMATIONTYPE_COLOR4 = 7, hD.ANIMATIONTYPE_VECTOR2 = 5, hD.ANIMATIONTYPE_SIZE = 6, hD.ANIMATIONLOOPMODE_RELATIVE = 0, hD.ANIMATIONLOOPMODE_CYCLE = 1, hD.ANIMATIONLOOPMODE_CONSTANT = 2, hD.ANIMATIONLOOPMODE_YOYO = 4, hD.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5
  },
  45731: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD.e,
      d: () => kD.k
    });
    var kD = FD(43442);
    (0, kD.f)()
  },
  44809: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => HD
    });
    var kD, sD = FD(43307),
      UD = FD(43310),
      xD = FD(43112),
      dD = FD(43276),
      uD = FD(43292),
      pD = FD(43528),
      zD = FD(43691),
      jD = FD(43467),
      tD = FD(43194),
      eD = FD(43283);
    class yD {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(DD) {
        this._zoomStopsAnimation = DD
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(DD) {
        this._idleRotationSpeed = DD
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(DD) {
        this._idleRotationWaitTime = DD
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(DD) {
        this._idleRotationSpinupTime = DD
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
      attach(DD) {
        this._attachedCamera = DD;
        const JD = this._attachedCamera.pW();
        this._onPrePointerObservableObserver = JD.onPrePointerObservable.add((DD => {
          DD.type !== jD.d.POINTERDOWN ? DD.type === jD.d.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = DD.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const DD = tD.e.Now;
          let JD = 0;
          null != this._lastFrameTime && (JD = DD - this._lastFrameTime), this._lastFrameTime = DD, this._applyUserInteraction();
          const FD = DD - this._lastInteractionTime - this._idleRotationWaitTime,
            kD = Math.max(Math.min(FD / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * kD, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (JD / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const DD = this._attachedCamera.pW();
        this._onPrePointerObservableObserver && DD.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(DD) {
        this._lastInteractionTime = DD ?? tD.e.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < eD.e
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let DD = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (DD = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? DD : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = tD.e.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }! function(DD) {
      DD[DD.CW = 0] = "CW", DD[DD.CCW = 1] = "CCW"
    }(kD || (kD = {}));
    class hD {
      constructor() {
        this._easingMode = hD.EASINGMODE_EASEIN
      }
      setEasingMode(DD) {
        const JD = Math.min(Math.max(DD, 0), 2);
        this._easingMode = JD
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(DD) {
        throw new Error("You must implement this method")
      }
      ease(DD) {
        switch (this._easingMode) {
          case hD.EASINGMODE_EASEIN:
            return this.easeInCore(DD);
          case hD.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - DD)
        }
        return DD >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - DD))) + .5 : .5 * this.easeInCore(2 * DD)
      }
    }
    hD.EASINGMODE_EASEIN = 0, hD.EASINGMODE_EASEOUT = 1, hD.EASINGMODE_EASEINOUT = 2;
    var rD = FD(44812);
    class GD {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(DD) {
        if (this._autoTransitionRange === DD) return;
        this._autoTransitionRange = DD;
        const JD = this._attachedCamera;
        JD && (DD ? this._onMeshTargetChangedObserver = JD.onMeshTargetChangedObservable.add((DD => {
          if (DD && (DD.computeWorldMatrix(!0), DD.zW)) {
            const JD = DD.zW().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * JD, this.upperRadiusTransitionRange = .05 * JD
          }
        })) : this._onMeshTargetChangedObserver && JD.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(DD) {
        this._attachedCamera = DD, this._onAfterCheckInputsObserver = DD.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(DD) {
        return !!this._attachedCamera && (this._attachedCamera.radius === DD && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(DD) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (GD.EasingFunction.setEasingMode(GD.EasingMode), this._radiusBounceTransition = rD.d.CreateAnimation("radius", rD.d.ANIMATIONTYPE_FLOAT, 60, GD.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const JD = rD.d.TransitionTo("radius", this._attachedCamera.radius + DD, this._attachedCamera, this._attachedCamera.pW(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        JD && this._animatables.push(JD)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    GD.EasingFunction = new class extends hD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = DD
      }
      easeInCore(DD) {
        const JD = Math.max(0, this.amplitude);
        return Math.pow(DD, 3) - DD * JD * Math.sin(3.141592653589793 * DD)
      }
    }(.3), GD.EasingMode = hD.EASINGMODE_EASEOUT;
    class BD {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new xD.e, this._mode = BD.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(DD) {
        this._mode = DD
      }
      get mode() {
        return this._mode
      }
      set radiusScale(DD) {
        this._radiusScale = DD
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(DD) {
        this._positionScale = DD
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(DD) {
        this._defaultElevation = DD
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(DD) {
        this._elevationReturnTime = DD
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(DD) {
        this._elevationReturnWaitTime = DD
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(DD) {
        this._zoomStopsAnimation = DD
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(DD) {
        this._framingTime = DD
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(DD) {
        this._attachedCamera = DD;
        const JD = this._attachedCamera.pW();
        BD.EasingFunction.setEasingMode(BD.EasingMode), this._onPrePointerObservableObserver = JD.onPrePointerObservable.add((DD => {
          DD.type !== jD.d.POINTERDOWN ? DD.type === jD.d.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = DD.onMeshTargetChangedObservable.add((DD => {
          DD && DD.zW && this.zoomOnMesh(DD, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = DD.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const DD = this._attachedCamera.pW();
        this._onPrePointerObservableObserver && DD.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        DD.computeWorldMatrix(!0);
        const kD = DD.zW().boundingBox;
        this.zoomOnBoundingInfo(kD.minimumWorld, kD.maximumWorld, JD, FD)
      }
      zoomOnMeshHierarchy(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        DD.computeWorldMatrix(!0);
        const kD = DD.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(kD.min, kD.max, JD, FD)
      }
      zoomOnMeshesHierarchy(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const kD = new dD.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          sD = new dD.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let UD = 0; UD < DD.length; UD++) {
          const JD = DD[UD].getHierarchyBoundingVectors(!0);
          dD.l.CheckExtends(JD.min, kD, sD), dD.l.CheckExtends(JD.max, kD, sD)
        }
        this.zoomOnBoundingInfo(kD, sD, JD, FD)
      }
      zoomOnBoundingInfo(DD, JD) {
        let FD, kD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const UD = DD.y,
          xD = UD + (JD.y - UD) * this._positionScale,
          uD = JD.subtract(DD).scale(.5);
        if (!isFinite(xD)) return !1;
        if (kD) FD = new dD.l(0, xD, 0);
        else {
          const JD = DD.add(uD);
          FD = new dD.l(JD.x, xD, JD.z)
        }
        this._vectorTransition || (this._vectorTransition = rD.d.CreateAnimation("target", rD.d.ANIMATIONTYPE_VECTOR3, 60, BD.EasingFunction)), this._betaIsAnimating = !0;
        let pD = rD.d.TransitionTo("target", FD, this._attachedCamera, this._attachedCamera.pW(), 60, this._vectorTransition, this._framingTime);
        pD && this._animatables.push(pD);
        let zD = 0;
        if (this._mode === BD.FitFrustumSidesMode) {
          const FD = this._calculateLowerRadiusFromModelBoundingSphere(DD, JD);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = uD.length() + this._attachedCamera.minZ), zD = FD
        } else this._mode === BD.IgnoreBoundsSizeMode && (zD = this._calculateLowerRadiusFromModelBoundingSphere(DD, JD), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const FD = JD.subtract(DD).length();
          this._attachedCamera.panningSensibility = 5e3 / FD, this._attachedCamera.wheelPrecision = 100 / zD
        }
        return this._radiusTransition || (this._radiusTransition = rD.d.CreateAnimation("radius", rD.d.ANIMATIONTYPE_FLOAT, 60, BD.EasingFunction)), pD = rD.d.TransitionTo("radius", zD, this._attachedCamera, this._attachedCamera.pW(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), sD && sD(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), pD && this._animatables.push(pD), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(DD, JD) {
        const FD = this._attachedCamera;
        if (!FD) return 0;
        let kD = FD._calculateLowerRadiusFromModelBoundingSphere(DD, JD, this._radiusScale);
        return FD.lowerRadiusLimit && this._mode === BD.IgnoreBoundsSizeMode && (kD = kD < FD.lowerRadiusLimit ? FD.lowerRadiusLimit : kD), FD.upperRadiusLimit && (kD = kD > FD.upperRadiusLimit ? FD.upperRadiusLimit : kD), kD
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const DD = tD.e.Now - this._lastInteractionTime,
          JD = .5 * Math.PI - this._defaultElevation,
          FD = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > FD && DD >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = rD.d.CreateAnimation("beta", rD.d.ANIMATIONTYPE_FLOAT, 60, BD.EasingFunction));
          const DD = rD.d.TransitionTo("beta", JD, this._attachedCamera, this._attachedCamera.pW(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          DD && this._animatables.push(DD)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = tD.e.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    BD.EasingFunction = new class extends hD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = DD
      }
      easeInCore(DD) {
        return this.exponent <= 0 ? DD : (Math.exp(this.exponent * DD) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, BD.EasingMode = hD.EASINGMODE_EASEINOUT, BD.IgnoreBoundsSizeMode = 0, BD.FitFrustumSidesMode = 1;
    var LD = FD(43521),
      SD = FD(43516),
      fD = FD(43548),
      nD = FD(43397);
    let qD = (() => {
        var DD;
        let JD, FD = [],
          kD = [];
        return DD = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, sD.l)(this, FD, [0, 1, 2]), this._pointerInput = (0, sD.l)(this, kD)
          }
          attachControl(DD) {
            DD = nD.g.BackCompatCameraNoPreventDefault(arguments);
            const JD = this.camera.vG(),
              FD = JD.getInputElement();
            let kD = 0,
              sD = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = UD => {
              const xD = UD.event,
                dD = "touch" === xD.pointerType;
              if (UD.type !== jD.d.POINTERMOVE && -1 === this.buttons.indexOf(xD.button)) return;
              const uD = xD.target;
              if (this._altKey = xD.altKey, this._ctrlKey = xD.ctrlKey, this._metaKey = xD.metaKey, this._shiftKey = xD.shiftKey, this._buttonsPressed = xD.buttons, JD.isPointerLock) {
                const DD = xD.movementX,
                  JD = xD.movementY;
                this.onTouch(null, DD, JD), this._pointA = null, this._pointB = null
              } else {
                if (UD.type !== jD.d.POINTERDOWN && UD.type !== jD.d.POINTERDOUBLETAP && dD && this._pointA?.pointerId !== xD.pointerId && this._pointB?.pointerId !== xD.pointerId) return;
                if (UD.type !== jD.d.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !dD)
                  if (UD.type === jD.d.POINTERDOUBLETAP) this.onDoubleTap(xD.pointerType, xD);
                  else if (UD.type !== jD.d.POINTERUP || this._currentMousePointerIdDown !== xD.pointerId && !dD) {
                  if (UD.type === jD.d.POINTERMOVE)
                    if (DD || xD.preventDefault(), this._pointA && null === this._pointB) {
                      const DD = xD.clientX - this._pointA.x,
                        JD = xD.clientY - this._pointA.y;
                      this._pointA.x = xD.clientX, this._pointA.y = xD.clientY, this.onTouch(this._pointA, DD, JD)
                    } else if (this._pointA && this._pointB) {
                    const DD = this._pointA.pointerId === xD.pointerId ? this._pointA : this._pointB;
                    DD.x = xD.clientX, DD.y = xD.clientY;
                    const JD = this._pointA.x - this._pointB.x,
                      FD = this._pointA.y - this._pointB.y,
                      dD = JD * JD + FD * FD,
                      uD = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: xD.pointerId,
                        type: UD.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, kD, dD, sD, uD), sD = uD, kD = dD
                  }
                } else {
                  try {
                    uD?.releasePointerCapture(xD.pointerId)
                  } catch (pD) {}
                  dD || (this._pointB = null), JD._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == xD.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == xD.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== kD || sD) && (this.onMultiTouch(this._pointA, this._pointB, kD, 0, sD, null), kD = 0, sD = null), this._currentMousePointerIdDown = -1, this.onButtonUp(xD), DD || xD.preventDefault()
                } else {
                  try {
                    uD?.setPointerCapture(xD.pointerId)
                  } catch (pD) {}
                  if (null === this._pointA) this._pointA = {
                    x: xD.clientX,
                    y: xD.clientY,
                    pointerId: xD.pointerId,
                    type: xD.pointerType,
                    button: xD.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: xD.clientX,
                      y: xD.clientY,
                      pointerId: xD.pointerId,
                      type: xD.pointerType,
                      button: xD.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || dD || (this._currentMousePointerIdDown = xD.pointerId), this.onButtonDown(xD), DD || (xD.preventDefault(), FD && FD.focus())
                }
              }
            }, this._observer = this.camera.pW()._inputManager._addCameraPointerObserver(this._pointerInput, jD.d.POINTERDOWN | jD.d.POINTERUP | jD.d.POINTERMOVE | jD.d.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, kD = 0, sD = null, this.onLostFocus()
            }, this._contextMenuBind = DD => this.onContextMenu(DD), FD && FD.addEventListener("contextmenu", this._contextMenuBind, !1);
            const UD = this.camera.pW().vG().getHostWindow();
            UD && nD.g.RegisterTopRootEvents(UD, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const DD = this.camera.pW().vG().getHostWindow();
              DD && nD.g.UnregisterTopRootEvents(DD, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.pW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const DD = this.camera.pW().vG().getInputElement();
                DD && DD.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(DD, JD) {}
          onTouch(DD, JD, FD) {}
          onMultiTouch(DD, JD, FD, kD, sD, UD) {}
          onContextMenu(DD) {
            DD.preventDefault()
          }
          onButtonDown(DD) {}
          onButtonUp(DD) {}
          onLostFocus() {}
        }, (() => {
          const xD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          JD = [(0, UD.I)()], (0, sD.h)(null, null, JD, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: DD => "buttons" in DD,
              get: DD => DD.buttons,
              set: (DD, JD) => {
                DD.buttons = JD
              }
            },
            metadata: xD
          }, FD, kD), xD && Object.defineProperty(DD, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: xD
          })
        })(), DD
      })(),
      ID = (() => {
        var DD;
        let JD, FD, kD, xD = qD,
          dD = [],
          uD = [],
          pD = [],
          zD = [],
          jD = [],
          tD = [];
        return DD = class extends xD {
          constructor() {
            super(...arguments), this.pinchZoom = (0, sD.l)(this, dD, !0), this.multiTouchPanning = ((0, sD.l)(this, uD), (0, sD.l)(this, pD, !0)), this.multiTouchPanAndZoom = ((0, sD.l)(this, zD), (0, sD.l)(this, jD, !0)), this._isPinching = ((0, sD.l)(this, tD), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(DD, JD) {}
          _computeMultiTouchPanning(DD, JD) {}
          onMultiTouch(DD, JD, FD, kD, sD, UD) {
            0 === FD && null === sD || 0 === kD && null === UD || (this.multiTouchPanAndZoom ? (this._computePinchZoom(FD, kD), this._computeMultiTouchPanning(sD, UD)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(FD, kD), this._isPinching = !0) : this._computeMultiTouchPanning(sD, UD)) : this.multiTouchPanning ? this._computeMultiTouchPanning(sD, UD) : this.pinchZoom && this._computePinchZoom(FD, kD))
          }
          onButtonUp(DD) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const eD = "function" === typeof Symbol && Symbol.metadata ? Object.create(xD[Symbol.metadata] ?? null) : void 0;
          JD = [(0, UD.I)()], FD = [(0, UD.I)()], kD = [(0, UD.I)()], (0, sD.h)(null, null, JD, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: DD => "pinchZoom" in DD,
              get: DD => DD.pinchZoom,
              set: (DD, JD) => {
                DD.pinchZoom = JD
              }
            },
            metadata: eD
          }, dD, uD), (0, sD.h)(null, null, FD, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: DD => "multiTouchPanning" in DD,
              get: DD => DD.multiTouchPanning,
              set: (DD, JD) => {
                DD.multiTouchPanning = JD
              }
            },
            metadata: eD
          }, pD, zD), (0, sD.h)(null, null, kD, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: DD => "multiTouchPanAndZoom" in DD,
              get: DD => DD.multiTouchPanAndZoom,
              set: (DD, JD) => {
                DD.multiTouchPanAndZoom = JD
              }
            },
            metadata: eD
          }, jD, tD), eD && Object.defineProperty(DD, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: eD
          })
        })(), DD
      })(),
      cD = (() => {
        var DD;
        let JD, FD, kD, xD, dD, uD, pD, zD = ID,
          jD = [],
          tD = [],
          eD = [],
          yD = [],
          hD = [],
          rD = [],
          GD = [],
          BD = [],
          LD = [],
          SD = [],
          fD = [],
          nD = [],
          qD = [],
          cD = [];
        return DD = class extends zD {
          constructor() {
            super(...arguments), this.buttons = (0, sD.l)(this, jD, [0, 1, 2]), this.angularSensibilityX = ((0, sD.l)(this, tD), (0, sD.l)(this, eD, 1e3)), this.angularSensibilityY = ((0, sD.l)(this, yD), (0, sD.l)(this, hD, 1e3)), this.pinchPrecision = ((0, sD.l)(this, rD), (0, sD.l)(this, GD, 12)), this.pinchDeltaPercentage = ((0, sD.l)(this, BD), (0, sD.l)(this, LD, 0)), this.useNaturalPinchZoom = ((0, sD.l)(this, SD), (0, sD.l)(this, fD, !1)), this.panningSensibility = ((0, sD.l)(this, nD), (0, sD.l)(this, qD, 1e3)), this.pinchInwards = ((0, sD.l)(this, cD), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(DD, JD) {
            if (DD && JD) {
              const FD = JD.x - DD.x,
                kD = JD.y - DD.y,
                sD = this.camera.movement.input.getEntry("pointer", "pan"),
                UD = sD?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== UD && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -FD * UD, this.camera.movement.panAccumulatedPixels.y += kD * UD)
            }
          }
          _computePinchZoom(JD, FD) {
            const kD = this.camera.radius || DD.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = kD * Math.sqrt(JD) / Math.sqrt(FD);
            else if (this.pinchDeltaPercentage) {
              const DD = .001 * (FD - JD) * kD * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += DD
            } else {
              const DD = (FD - JD) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += DD
            }
          }
          onTouch(DD, JD, FD) {
            const kD = this._activeEntry ?? (this.camera.vG().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (kD)
              if ("pan" === kD.interaction) {
                const DD = kD.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== DD && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -JD * DD, this.camera.movement.panAccumulatedPixels.y += FD * DD)
              } else if ("rotate" === kD.interaction) {
              const DD = kD.lN ?? kD.sensitivity ?? 1 / this.angularSensibilityX,
                sD = kD.JR ?? kD.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -JD * DD, this.camera.movement.rotationAccumulatedPixels.y += -FD * sD
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(DD, JD, FD, kD, sD, UD) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(kD) - Math.sqrt(FD)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(DD, JD, FD, kD, sD, UD)
          }
          onButtonDown(DD) {
            this._pointerConditions.button = DD.button, this._pointerModifiers.ctrl = DD.ctrlKey, this._pointerModifiers.alt = DD.altKey, this._pointerModifiers.shift = DD.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(DD)
          }
          onButtonUp(DD) {
            this._activeEntry = null, super.onButtonUp(DD)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const ID = "function" === typeof Symbol && Symbol.metadata ? Object.create(zD[Symbol.metadata] ?? null) : void 0;
          JD = [(0, UD.I)()], FD = [(0, UD.I)()], kD = [(0, UD.I)()], xD = [(0, UD.I)()], dD = [(0, UD.I)()], uD = [(0, UD.I)()], pD = [(0, UD.I)()], (0, sD.h)(null, null, JD, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: DD => "buttons" in DD,
              get: DD => DD.buttons,
              set: (DD, JD) => {
                DD.buttons = JD
              }
            },
            metadata: ID
          }, jD, tD), (0, sD.h)(null, null, FD, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: DD => "angularSensibilityX" in DD,
              get: DD => DD.angularSensibilityX,
              set: (DD, JD) => {
                DD.angularSensibilityX = JD
              }
            },
            metadata: ID
          }, eD, yD), (0, sD.h)(null, null, kD, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: DD => "angularSensibilityY" in DD,
              get: DD => DD.angularSensibilityY,
              set: (DD, JD) => {
                DD.angularSensibilityY = JD
              }
            },
            metadata: ID
          }, hD, rD), (0, sD.h)(null, null, xD, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: DD => "pinchPrecision" in DD,
              get: DD => DD.pinchPrecision,
              set: (DD, JD) => {
                DD.pinchPrecision = JD
              }
            },
            metadata: ID
          }, GD, BD), (0, sD.h)(null, null, dD, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: DD => "pinchDeltaPercentage" in DD,
              get: DD => DD.pinchDeltaPercentage,
              set: (DD, JD) => {
                DD.pinchDeltaPercentage = JD
              }
            },
            metadata: ID
          }, LD, SD), (0, sD.h)(null, null, uD, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: DD => "useNaturalPinchZoom" in DD,
              get: DD => DD.useNaturalPinchZoom,
              set: (DD, JD) => {
                DD.useNaturalPinchZoom = JD
              }
            },
            metadata: ID
          }, fD, nD), (0, sD.h)(null, null, pD, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: DD => "panningSensibility" in DD,
              get: DD => DD.panningSensibility,
              set: (DD, JD) => {
                DD.panningSensibility = JD
              }
            },
            metadata: ID
          }, qD, cD), ID && Object.defineProperty(DD, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ID
          })
        })(), DD.MinimumRadiusForPinch = .001, DD
      })();
    fD.e.ArcRotateCameraPointersInput = cD;
    var CD = FD(43470);
    let ZD = (() => {
      var DD;
      let JD, FD, kD, xD, uD, pD, zD, jD, tD, eD, yD, hD = [],
        rD = [],
        GD = [],
        BD = [],
        LD = [],
        SD = [],
        fD = [],
        qD = [],
        ID = [],
        cD = [],
        ZD = [],
        VD = [],
        bD = [],
        TD = [],
        iD = [],
        mD = [],
        KD = [],
        ED = [],
        YD = [],
        MD = [],
        ND = [];
      return DD = class {
        constructor() {
          this.camera = (0, sD.l)(this, hD), this.keysUp = (0, sD.l)(this, rD, [38]), this.keysDown = ((0, sD.l)(this, GD), (0, sD.l)(this, BD, [40])), this.keysLeft = ((0, sD.l)(this, LD), (0, sD.l)(this, SD, [37])), this.keysRight = ((0, sD.l)(this, fD), (0, sD.l)(this, qD, [39])), this.keysReset = ((0, sD.l)(this, ID), (0, sD.l)(this, cD, [220])), this.keysZoomIn = ((0, sD.l)(this, ZD), (0, sD.l)(this, VD, [187, 107])), this.keysZoomOut = ((0, sD.l)(this, bD), (0, sD.l)(this, TD, [189, 109])), this.panningSensibility = ((0, sD.l)(this, iD), (0, sD.l)(this, mD, 50)), this.zoomingSensibility = ((0, sD.l)(this, KD), (0, sD.l)(this, ED, 25)), this.angularSpeed = ((0, sD.l)(this, YD), (0, sD.l)(this, MD, .01)), this._useAltToZoom = ((0, sD.l)(this, ND), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new dD.k, this._panDirection = new dD.k
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(DD) {
          this._useAltToZoom = DD, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const DD = this.camera.movement.input,
            JD = DD.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && JD ? DD.inputMap.splice(DD.inputMap.indexOf(JD), 1) : this._useAltToZoom && !JD && DD.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(DD) {
          DD = nD.g.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.pW(), this._engine = this._scene.vG(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((JD => {
            const FD = JD.event;
            if (!FD.metaKey)
              if (JD.type === CD.e.KEYDOWN) {
                if (this._ctrlPressed = FD.ctrlKey, this._altPressed = FD.altKey, -1 !== this.keysUp.indexOf(FD.keyCode) || -1 !== this.keysDown.indexOf(FD.keyCode) || -1 !== this.keysLeft.indexOf(FD.keyCode) || -1 !== this.keysRight.indexOf(FD.keyCode) || -1 !== this.keysReset.indexOf(FD.keyCode) || -1 !== this.keysZoomIn.indexOf(FD.keyCode) || -1 !== this.keysZoomOut.indexOf(FD.keyCode)) {
                  -1 === this._keys.indexOf(FD.keyCode) && this._keys.push(FD.keyCode), FD.preventDefault && (DD || FD.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(FD.keyCode) || -1 !== this.keysDown.indexOf(FD.keyCode) || -1 !== this.keysLeft.indexOf(FD.keyCode) || -1 !== this.keysRight.indexOf(FD.keyCode) || -1 !== this.keysReset.indexOf(FD.keyCode) || -1 !== this.keysZoomIn.indexOf(FD.keyCode) || -1 !== this.keysZoomOut.indexOf(FD.keyCode)) {
              const JD = this._keys.indexOf(FD.keyCode);
              JD >= 0 && this._keys.splice(JD, 1), FD.preventDefault && (DD || FD.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const DD = this.camera,
              JD = DD.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const FD = this._rotateDirection.set(0, 0),
              kD = this._panDirection.set(0, 0);
            let sD = 0,
              UD = 0;
            for (let xD = 0; xD < this._keys.length; xD++) {
              const dD = this._keys[xD];
              if (this._keyboardConditions.key = dD, -1 === this.keysReset.indexOf(dD)) {
                const DD = JD.resolveInteraction("keyboard", this._keyboardConditions);
                if (DD)
                  if ("pan" === DD.interaction) UD = Math.max(UD, DD.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(dD) ? kD.x -= 1 : -1 !== this.keysRight.indexOf(dD) ? kD.x += 1 : -1 !== this.keysUp.indexOf(dD) ? kD.y += 1 : -1 !== this.keysDown.indexOf(dD) && (kD.y -= 1);
                  else if ("zoom" === DD.interaction) {
                  const FD = DD.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(dD) || -1 !== this.keysZoomIn.indexOf(dD) ? JD.handlers.zoom(FD) : -1 === this.keysDown.indexOf(dD) && -1 === this.keysZoomOut.indexOf(dD) || JD.handlers.zoom(-FD)
                } else "rotate" === DD.interaction && (sD = Math.max(sD, DD.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(dD) ? FD.x -= 1 : -1 !== this.keysRight.indexOf(dD) ? FD.x += 1 : -1 !== this.keysUp.indexOf(dD) ? FD.y -= 1 : -1 !== this.keysDown.indexOf(dD) && (FD.y += 1))
              } - 1 !== this.keysReset.indexOf(dD) && DD.useInputToRestoreState && DD.restoreState()
            }
            0 === FD.x && 0 === FD.y || (FD.normalize().scaleInPlace(sD), JD.handlers.rotate(FD.x, FD.y)), 0 === kD.x && 0 === kD.y || (kD.normalize().scaleInPlace(UD), JD.handlers.pan(kD.x, kD.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const dD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JD = [(0, UD.I)()], FD = [(0, UD.I)()], kD = [(0, UD.I)()], xD = [(0, UD.I)()], uD = [(0, UD.I)()], pD = [(0, UD.I)()], zD = [(0, UD.I)()], jD = [(0, UD.I)()], tD = [(0, UD.I)()], eD = [(0, UD.I)()], yD = [(0, UD.I)()], (0, sD.h)(DD, null, yD, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: DD => "useAltToZoom" in DD,
            get: DD => DD.useAltToZoom
          },
          metadata: dD
        }, null, hD), (0, sD.h)(null, null, JD, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysUp" in DD,
            get: DD => DD.keysUp,
            set: (DD, JD) => {
              DD.keysUp = JD
            }
          },
          metadata: dD
        }, rD, GD), (0, sD.h)(null, null, FD, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysDown" in DD,
            get: DD => DD.keysDown,
            set: (DD, JD) => {
              DD.keysDown = JD
            }
          },
          metadata: dD
        }, BD, LD), (0, sD.h)(null, null, kD, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysLeft" in DD,
            get: DD => DD.keysLeft,
            set: (DD, JD) => {
              DD.keysLeft = JD
            }
          },
          metadata: dD
        }, SD, fD), (0, sD.h)(null, null, xD, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysRight" in DD,
            get: DD => DD.keysRight,
            set: (DD, JD) => {
              DD.keysRight = JD
            }
          },
          metadata: dD
        }, qD, ID), (0, sD.h)(null, null, uD, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysReset" in DD,
            get: DD => DD.keysReset,
            set: (DD, JD) => {
              DD.keysReset = JD
            }
          },
          metadata: dD
        }, cD, ZD), (0, sD.h)(null, null, pD, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysZoomIn" in DD,
            get: DD => DD.keysZoomIn,
            set: (DD, JD) => {
              DD.keysZoomIn = JD
            }
          },
          metadata: dD
        }, VD, bD), (0, sD.h)(null, null, zD, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: DD => "keysZoomOut" in DD,
            get: DD => DD.keysZoomOut,
            set: (DD, JD) => {
              DD.keysZoomOut = JD
            }
          },
          metadata: dD
        }, TD, iD), (0, sD.h)(null, null, jD, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: DD => "panningSensibility" in DD,
            get: DD => DD.panningSensibility,
            set: (DD, JD) => {
              DD.panningSensibility = JD
            }
          },
          metadata: dD
        }, mD, KD), (0, sD.h)(null, null, tD, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: DD => "zoomingSensibility" in DD,
            get: DD => DD.zoomingSensibility,
            set: (DD, JD) => {
              DD.zoomingSensibility = JD
            }
          },
          metadata: dD
        }, ED, YD), (0, sD.h)(null, null, eD, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: DD => "angularSpeed" in DD,
            get: DD => DD.angularSpeed,
            set: (DD, JD) => {
              DD.angularSpeed = JD
            }
          },
          metadata: dD
        }, MD, ND), dD && Object.defineProperty(DD, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: dD
        })
      })(), DD
    })();
    fD.e.ArcRotateCameraKeyboardMoveInput = ZD;
    var VD = FD(43494),
      bD = FD(43476);
    let TD = (() => {
      var DD;
      let JD, FD, kD, xD = [],
        pD = [],
        zD = [],
        tD = [],
        yD = [],
        hD = [];
      return DD = class {
        constructor() {
          this.wheelPrecision = (0, sD.l)(this, xD, 3), this.zoomToMouseLocation = ((0, sD.l)(this, pD), (0, sD.l)(this, zD, !1)), this.wheelDeltaPercentage = ((0, sD.l)(this, tD), (0, sD.l)(this, yD, 0)), this.customComputeDeltaFromMouseWheel = ((0, sD.l)(this, hD), null), this._viewOffset = new dD.l(0, 0, 0), this._globalOffset = new dD.l(0, 0, 0), this._inertialPanning = dD.l.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(DD, JD) {
          let FD;
          const kD = .01 * DD * this.wheelDeltaPercentage * JD;
          return FD = DD > 0 ? kD / (1 + this.wheelDeltaPercentage) : kD * (1 + this.wheelDeltaPercentage), FD
        }
        attachControl(DD) {
          DD = nD.g.BackCompatCameraNoPreventDefault(arguments), this._wheel = JD => {
            if (JD.type !== jD.d.POINTERWHEEL) return;
            const FD = JD.event;
            let kD;
            const sD = FD.deltaMode === bD.e.DOM_DELTA_LINE ? 40 : 1,
              UD = -FD.deltaY * sD;
            if (this.customComputeDeltaFromMouseWheel) kD = this.customComputeDeltaFromMouseWheel(UD, this, FD);
            else if (this.wheelDeltaPercentage) {
              if (kD = this._computeDeltaFromMouseWheelLegacyEvent(UD, this.camera.radius), kD > 0) {
                const DD = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let JD = this.camera.radius,
                  FD = DD + kD;
                for (let kD = 0; kD < 20 && !(JD <= FD) && !(Math.abs(FD * this.camera.inertia) < .001); kD++) JD -= FD, FD *= this.camera.inertia;
                JD = (0, uD.c)(JD, 0, Number.MAX_VALUE), kD = this._computeDeltaFromMouseWheelLegacyEvent(UD, JD)
              }
            } else {
              const DD = this.camera.movement.input.getEntry("wheel", "zoom");
              kD = UD * (DD?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            kD && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(kD)) : this.camera.movement.zoomAccumulatedPixels += kD), FD.preventDefault && (DD || FD.preventDefault())
          }, this._observer = this.camera.pW()._inputManager._addCameraPointerObserver(this._wheel, jD.d.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.JQ(0)
        }
        detachControl() {
          this._observer && (this.camera.pW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const DD = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(DD.inertialAlphaOffset) + Math.abs(DD.inertialBetaOffset) + Math.abs(DD.inertialRadiusOffset)) {
            this._updateHitPlane(), DD.target.addInPlace(this._inertialPanning), DD.radius -= this._zoomToMouseRadiusOffset;
            const JD = DD.movement.getFrameIndependentDecay(DD.inertia);
            this._inertialPanning.scaleInPlace(JD), this._zoomToMouseRadiusOffset *= JD, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < eD.e && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const DD = this.camera,
            JD = DD.target.subtract(DD.position);
          this._hitPlane = VD.c.FromPositionAndNormal(DD.target, JD)
        }
        _getPosition() {
          const DD = this.camera,
            JD = DD.pW(),
            FD = JD.createPickingRay(JD.pointerX, JD.pointerY, dD.c.Identity(), DD, !1);
          0 === DD.targetScreenOffset.x && 0 === DD.targetScreenOffset.y || (this._viewOffset.set(DD.targetScreenOffset.x, DD.targetScreenOffset.y, 0), DD.getViewMatrix().invertToRef(DD._cameraTransformMatrix), this._globalOffset = dD.l.TransformNormal(this._viewOffset, DD._cameraTransformMatrix), FD.origin.addInPlace(this._globalOffset));
          let kD = 0;
          return this._hitPlane && (kD = FD.intersectsPlane(this._hitPlane) ?? 0), FD.origin.addInPlace(FD.direction.scaleInPlace(kD))
        }
        _zoomToMouse(DD) {
          const JD = this.camera,
            FD = 1 - JD.inertia,
            kD = JD.movement.getFrameIndependentInputScale(JD.inertia);
          if (JD.lowerRadiusLimit) {
            const sD = JD.lowerRadiusLimit ?? 0;
            JD.radius - (this._zoomToMouseRadiusOffset + DD * kD) / FD < sD && (DD = ((JD.radius - sD) * FD - this._zoomToMouseRadiusOffset) / kD)
          }
          if (JD.upperRadiusLimit) {
            const sD = JD.upperRadiusLimit ?? 0;
            JD.radius - (this._zoomToMouseRadiusOffset + DD * kD) / FD > sD && (DD = ((JD.radius - sD) * FD - this._zoomToMouseRadiusOffset) / kD)
          }
          const sD = DD / FD / JD.radius,
            UD = this._getPosition(),
            xD = dD.i.mC[6];
          UD.subtractToRef(JD.target, xD), xD.scaleInPlace(sD), xD.scaleInPlace(FD), xD.scaleInPlace(kD), this._inertialPanning.addInPlace(xD), this._zoomToMouseRadiusOffset += DD * kD
        }
        _zeroIfClose(DD) {
          Math.abs(DD.x) < eD.e && (DD.x = 0), Math.abs(DD.y) < eD.e && (DD.y = 0), Math.abs(DD.z) < eD.e && (DD.z = 0)
        }
      }, (() => {
        const dD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JD = [(0, UD.I)()], FD = [(0, UD.I)()], kD = [(0, UD.I)()], (0, sD.h)(null, null, JD, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: DD => "wheelPrecision" in DD,
            get: DD => DD.wheelPrecision,
            set: (DD, JD) => {
              DD.wheelPrecision = JD
            }
          },
          metadata: dD
        }, xD, pD), (0, sD.h)(null, null, FD, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: DD => "zoomToMouseLocation" in DD,
            get: DD => DD.zoomToMouseLocation,
            set: (DD, JD) => {
              DD.zoomToMouseLocation = JD
            }
          },
          metadata: dD
        }, zD, tD), (0, sD.h)(null, null, kD, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: DD => "wheelDeltaPercentage" in DD,
            get: DD => DD.wheelDeltaPercentage,
            set: (DD, JD) => {
              DD.wheelDeltaPercentage = JD
            }
          },
          metadata: dD
        }, yD, hD), dD && Object.defineProperty(DD, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: dD
        })
      })(), DD
    })();
    fD.e.ArcRotateCameraMouseWheelInput = TD;
    var iD, mD, KD = FD(43163);
    class ED extends fD.g {
      constructor(DD) {
        super(DD)
      }
      addMouseWheel() {
        return this.add(new TD), this
      }
      addPointers() {
        return this.add(new cD), this
      }
      addKeyboard() {
        return this.add(new ZD), this
      }
    }(iD = ED.prototype).addVRDeviceOrientation ?? (iD.addVRDeviceOrientation = (0, KD.g)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (mD = ED.prototype).addGamepad ?? (mD.addGamepad = (0, KD.g)("ArcRotateCameraInputsManager", "addGamepad"));
    var YD = FD(43300),
      MD = FD(43539),
      ND = FD(43545);
    class aD extends MD.c {
      constructor(DD, JD, FD) {
        super(DD, JD, FD), this.input = new ND.d({
          pan: (DD, JD) => {
            this.panAccumulatedPixels.x += DD, this.panAccumulatedPixels.y += JD
          },
          rotate: (DD, JD) => {
            this.rotationAccumulatedPixels.x += DD, this.rotationAccumulatedPixels.y += JD
          },
          zoom: DD => {
            this.zoomAccumulatedPixels += DD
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

    function RD(DD, JD) {
      return isNaN(DD) ? JD : DD
    }
    let HD = (() => {
        var DD;
        let JD, FD, kD, pD, jD, tD, hD, rD, fD, qD, ID, cD, CD, ZD, VD, bD, TD, iD, mD, KD, YD, MD, ND, HD, oD, gD, vD, PD, lD = SD.d,
          OD = [],
          QD = [],
          XD = [],
          wD = [],
          WD = [],
          AD = [],
          DJ = [],
          JJ = [],
          FJ = [],
          kJ = [],
          sJ = [],
          UJ = [],
          xJ = [],
          dJ = [],
          uJ = [],
          pJ = [],
          zJ = [],
          jJ = [],
          tJ = [],
          eJ = [],
          yJ = [],
          hJ = [],
          rJ = [],
          GJ = [],
          BJ = [],
          LJ = [],
          SJ = [],
          fJ = [],
          nJ = [],
          qJ = [],
          IJ = [],
          cJ = [],
          CJ = [],
          ZJ = [],
          VJ = [],
          bJ = [],
          TJ = [],
          iJ = [],
          mJ = [],
          KJ = [],
          EJ = [],
          YJ = [],
          MJ = [],
          NJ = [],
          aJ = [],
          RJ = [],
          HJ = [];
        return DD = class extends lD {
          get target() {
            return this.Mj
          }
          set target(DD) {
            this.setTarget(DD)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(DD) {
            DD && this.setTarget(DD)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(DD) {
            this.setPosition(DD)
          }
          set upVector(DD) {
            this._upToYMatrix || (this._yToUpMatrix = new dD.c, this._upToYMatrix = new dD.c, this._upVector = dD.l.Zero()), DD.normalize(), this._upVector.lH(DD), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            dD.c.RotationAlignToRef(dD.l.UpReadOnly, this._upVector, this._yToUpMatrix), dD.c.RotationAlignToRef(this._upVector, dD.l.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const DD = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(DD) < this._rotationEpsilon ? 0 : DD
          }
          set inertialAlphaOffset(DD) {
            this._inertialAlphaOffset = DD, 0 === DD && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const DD = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(DD) < this._rotationEpsilon ? 0 : DD
          }
          set inertialBetaOffset(DD) {
            this._inertialBetaOffset = DD, 0 === DD && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const DD = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(DD) < this._rotationEpsilon ? 0 : DD
          }
          set inertialRadiusOffset(DD) {
            this._inertialRadiusOffset = DD, 0 === DD && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(DD) {
            this._panningInertia = DD, this.movement && (this.movement.panInertia = DD)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(DD) {
            this._inertia = DD, this.movement && (this.movement.rotationInertia = DD, this.movement.zoomInertia = DD)
          }
          get angularSensibilityX() {
            const DD = this.inputs.attached.pointers;
            return DD ? DD.angularSensibilityX : 0
          }
          set angularSensibilityX(DD) {
            const JD = this.inputs.attached.pointers;
            JD && (JD.angularSensibilityX = DD)
          }
          get angularSensibilityY() {
            const DD = this.inputs.attached.pointers;
            return DD ? DD.angularSensibilityY : 0
          }
          set angularSensibilityY(DD) {
            const JD = this.inputs.attached.pointers;
            JD && (JD.angularSensibilityY = DD)
          }
          get pinchPrecision() {
            const DD = this.inputs.attached.pointers;
            return DD ? DD.pinchPrecision : 0
          }
          set pinchPrecision(DD) {
            const JD = this.inputs.attached.pointers;
            JD && (JD.pinchPrecision = DD)
          }
          get pinchDeltaPercentage() {
            const DD = this.inputs.attached.pointers;
            return DD ? DD.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(DD) {
            const JD = this.inputs.attached.pointers;
            JD && (JD.pinchDeltaPercentage = DD)
          }
          get useNaturalPinchZoom() {
            const DD = this.inputs.attached.pointers;
            return !!DD && DD.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(DD) {
            const JD = this.inputs.attached.pointers;
            JD && (JD.useNaturalPinchZoom = DD)
          }
          get panningSensibility() {
            const DD = this.inputs.attached.pointers;
            return DD ? DD.panningSensibility : 0
          }
          set panningSensibility(DD) {
            const JD = this.inputs.attached.pointers;
            JD && (JD.panningSensibility = DD)
          }
          get keysUp() {
            const DD = this.inputs.attached.keyboard;
            return DD ? DD.keysUp : []
          }
          set keysUp(DD) {
            const JD = this.inputs.attached.keyboard;
            JD && (JD.keysUp = DD)
          }
          get keysDown() {
            const DD = this.inputs.attached.keyboard;
            return DD ? DD.keysDown : []
          }
          set keysDown(DD) {
            const JD = this.inputs.attached.keyboard;
            JD && (JD.keysDown = DD)
          }
          get keysLeft() {
            const DD = this.inputs.attached.keyboard;
            return DD ? DD.keysLeft : []
          }
          set keysLeft(DD) {
            const JD = this.inputs.attached.keyboard;
            JD && (JD.keysLeft = DD)
          }
          get keysRight() {
            const DD = this.inputs.attached.keyboard;
            return DD ? DD.keysRight : []
          }
          set keysRight(DD) {
            const JD = this.inputs.attached.keyboard;
            JD && (JD.keysRight = DD)
          }
          get wheelPrecision() {
            const DD = this.inputs.attached.mousewheel;
            return DD ? DD.wheelPrecision : 0
          }
          set wheelPrecision(DD) {
            const JD = this.inputs.attached.mousewheel;
            JD && (JD.wheelPrecision = DD)
          }
          get zoomToMouseLocation() {
            const DD = this.inputs.attached.mousewheel;
            return !!DD && DD.zoomToMouseLocation
          }
          set zoomToMouseLocation(DD) {
            const JD = this.inputs.attached.mousewheel;
            JD && (JD.zoomToMouseLocation = DD)
          }
          get wheelDeltaPercentage() {
            const DD = this.inputs.attached.mousewheel;
            return DD ? DD.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(DD) {
            const JD = this.inputs.attached.mousewheel;
            JD && (JD.wheelDeltaPercentage = DD)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(DD) {
            this._useCtrlForPanningInternal = DD;
            const JD = this.movement.input,
              FD = JD.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !DD && FD ? JD.inputMap.splice(JD.inputMap.indexOf(FD), 1) : DD && !FD && JD.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const kD = JD.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !DD && kD ? JD.inputMap.splice(JD.inputMap.indexOf(kD), 1) : DD && !kD && JD.addEntry({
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
          set _panningMouseButton(DD) {
            this._panningMouseButtonInternal = DD;
            const JD = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            JD && (JD.button = DD)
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
          set useBouncingBehavior(DD) {
            DD !== this.useBouncingBehavior && (DD ? (this._bouncingBehavior = new GD, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(DD) {
            DD !== this.useFramingBehavior && (DD ? (this._framingBehavior = new BD, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(DD) {
            DD !== this.useAutoRotationBehavior && (DD ? (this._autoRotationBehavior = new yD, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(DD, JD, FD, kD, UD, uD) {
            var pD;
            let zD = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(DD, dD.l.Zero(), uD, zD), pD = this, this.alpha = ((0, sD.l)(this, OD), (0, sD.l)(this, QD, void 0)), this.beta = ((0, sD.l)(this, XD), (0, sD.l)(this, wD, void 0)), this.radius = ((0, sD.l)(this, WD), (0, sD.l)(this, AD, void 0)), this.overrideCloneAlphaBetaRadius = ((0, sD.l)(this, DJ), (0, sD.l)(this, JJ, void 0)), this.Mj = ((0, sD.l)(this, FJ), (0, sD.l)(this, kJ, void 0)), this._targetHost = ((0, sD.l)(this, sJ), (0, sD.l)(this, UJ, void 0)), this._upToYMatrix = (0, sD.l)(this, xJ), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, sD.l)(this, dJ, null), this.upperAlphaLimit = ((0, sD.l)(this, uJ), (0, sD.l)(this, pJ, null)), this.lowerBetaLimit = ((0, sD.l)(this, zJ), (0, sD.l)(this, jJ, .01)), this.upperBetaLimit = ((0, sD.l)(this, tJ), (0, sD.l)(this, eJ, Math.PI - .01)), this.lowerRadiusLimit = ((0, sD.l)(this, yJ), (0, sD.l)(this, hJ, null)), this.upperRadiusLimit = ((0, sD.l)(this, rJ), (0, sD.l)(this, GJ, null)), this.lowerTargetYLimit = ((0, sD.l)(this, BJ), (0, sD.l)(this, LJ, -1 / 0)), this.inertialPanningX = ((0, sD.l)(this, SJ), (0, sD.l)(this, fJ, 0)), this.inertialPanningY = ((0, sD.l)(this, nJ), (0, sD.l)(this, qJ, 0)), this.pinchToPanMaxDistance = ((0, sD.l)(this, IJ), (0, sD.l)(this, cJ, 20)), this.panningDistanceLimit = ((0, sD.l)(this, CJ), (0, sD.l)(this, ZJ, null)), this.panningOriginTarget = ((0, sD.l)(this, VJ), (0, sD.l)(this, bJ, dD.l.Zero())), this._panningInertia = ((0, sD.l)(this, TJ), .9), this._inertia = .9, this.zoomOnFactor = (0, sD.l)(this, iJ, 1), this.targetScreenOffset = ((0, sD.l)(this, mJ), (0, sD.l)(this, KJ, dD.k.Zero())), this.allowUpsideDown = ((0, sD.l)(this, EJ), (0, sD.l)(this, YJ, !0)), this.useInputToRestoreState = ((0, sD.l)(this, MJ), (0, sD.l)(this, NJ, !0)), this.restoreStateInterpolationFactor = ((0, sD.l)(this, aJ), (0, sD.l)(this, RJ, 0)), this._currentInterpolationFactor = ((0, sD.l)(this, HJ), 0), this._viewMatrix = new dD.c, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new dD.l(1, 1, 0), this._transformedDirection = new dD.l, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new xD.e, this.checkCollisions = !1, this.collisionRadius = new dD.l(.5, .5, .5), this._previousPosition = dD.l.Zero(), this._collisionVelocity = dD.l.Zero(), this._newPosition = dD.l.Zero(), this._computationVector = dD.l.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new dD.l(NaN, NaN, NaN), this._goalTargetScreenOffset = new dD.k(NaN, NaN), this._onCollisionPositionChange = function(DD, JD) {
              let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              FD ? (pD.setPosition(JD), pD.Ry && pD.Ry(FD)) : pD._previousPosition.lH(pD._position);
              const kD = Math.cos(pD.alpha),
                sD = Math.sin(pD.alpha),
                UD = Math.cos(pD.beta);
              let xD = Math.sin(pD.beta);
              0 === xD && (xD = 1e-4);
              const dD = pD._getTargetPosition();
              pD._computationVector.LFD(pD.radius * kD * xD, pD.radius * UD, pD.radius * sD * xD), dD.addToRef(pD._computationVector, pD._newPosition), pD._position.lH(pD._newPosition);
              let uD = pD.upVector;
              pD.allowUpsideDown && pD.beta < 0 && (uD = uD.clone(), uD = uD.he()), pD._computeViewMatrix(pD._position, dD, uD), pD._viewMatrix.addAtIndex(12, pD.targetScreenOffset.x), pD._viewMatrix.addAtIndex(13, pD.targetScreenOffset.y), pD._collisionTriggered = !1
            }, this.Mj = dD.l.Zero(), UD && this.setTarget(UD), this.alpha = JD, this.beta = FD, this.radius = kD, this.getViewMatrix(), this.inputs = new ED(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new aD(this.pW(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Mj = new dD.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = dD.k.Zero()
          }
          _updateCache(DD) {
            DD || super._updateCache(), this._cache.Mj.lH(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.lH(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const DD = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? DD.addToRef(this._targetBoundingCenter, this.Mj) : this.Mj.lH(DD)
            }
            const DD = this._getLockedTargetPosition();
            return DD || this.Mj
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > eD.e && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              UD = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != UD ? this._currentInterpolationFactor = UD : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = RD(DD, this._goalAlpha), this._goalBeta = RD(JD, this._goalBeta), this._goalRadius = RD(FD, this._goalRadius), this._goalTarget.set(RD(kD.x, this._goalTarget.x), RD(kD.y, this._goalTarget.y), RD(kD.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(RD(sD.x, this._goalTargetScreenOffset.x), RD(sD.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, uD.c)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, uD.c)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, uD.c)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, uD.c)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Mj.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(DD, JD) {
            let FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const sD = arguments;
            JD = nD.g.BackCompatCameraNoPreventDefault(sD), this._useCtrlForPanning = FD, this._panningMouseButton = kD, "boolean" === typeof sD[0] && (sD.length > 1 && (this._useCtrlForPanning = sD[1]), sD.length > 2 && (this._panningMouseButton = sD[2])), this.inputs.attachElement(JD), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(DD, JD, FD) {
            const kD = this.invertRotation ? -1 : 1;
            let sD = DD * this._calculateHandednessMultiplier();
            this.beta < 0 && (sD *= -1), this.alpha += sD * kD, this.beta += JD * kD, this.radius -= FD
          }
          _applyPanDelta(DD, JD) {
            const FD = dD.i.mC[0].LFD(DD, JD, JD);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), FD.multiplyInPlace(this.panningAxis), dD.l.TransformNormalToRef(FD, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const DD = this.upVector,
                JD = dD.l.CrossToRef(this._transformedDirection, DD, this._transformedDirection);
              dD.l.CrossToRef(DD, JD, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Mj);
                dD.l.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Mj.lH(this._transformedDirection)
              } else {
                if (this.parent) {
                  const DD = dD.i.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(DD), DD.transposeToRef(DD), dD.l.TransformCoordinatesToRef(this._transformedDirection, DD, this._transformedDirection)
                }
                this.Mj.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let DD = !1;
            this.movement.computeCurrentFrameDeltas();
            const JD = this.movement.rotationDeltaCurrentFrame,
              FD = this.movement.zoomDeltaCurrentFrame,
              kD = this.movement.panDeltaCurrentFrame;
            if (0 === JD.x && 0 === JD.y && 0 === FD && 0 === kD.x && 0 === kD.y || (DD = !0, 0 === JD.x && 0 === JD.y && 0 === FD || this._applyRotationAndZoomDelta(JD.x, JD.y, FD), 0 === kD.x && 0 === kD.y || this._applyPanDelta(kD.x, kD.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), DD = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const JD = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < JD && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < JD && (this.inertialPanningY = 0), DD = !0
            }
            if (DD) this.stopInterpolation();
            else if (this._isInterpolating) {
              let DD = !1;
              const JD = this._scene.vG().getDeltaTime() / 1e3,
                FD = 1 - Math.pow(2, -JD / this._currentInterpolationFactor),
                kD = RD(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const JD = dD.i.mC[0].set(RD(this._goalTarget.x, this.Mj.x), RD(this._goalTarget.y, this.Mj.y), RD(this._goalTarget.z, this.Mj.z));
                dD.l.LerpToRef(this.target, JD, FD, this.Mj), 10 * dD.l.Distance(this.target, JD) / kD < eD.e ? (this._goalTarget.set(NaN, NaN, NaN), this.target.lH(JD), this.setTarget(this.target, !1, !0, !0)) : DD = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const JD = dD.d.RotationAlphaBetaGammaToRef(RD(this._goalAlpha, this.alpha), RD(this._goalBeta, this.beta), 0, dD.i.Quaternion[0]),
                  kD = dD.d.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, dD.i.Quaternion[1]),
                  sD = dD.d.SlerpToRef(kD, JD, FD, dD.i.Quaternion[2]);
                sD.normalize();
                const UD = sD.toAlphaBetaGammaToRef(dD.i.mC[0]);
                if (this.alpha = UD.x, this.beta = UD.y, sD.isApprox(JD, eD.e / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const DD = JD.toAlphaBetaGammaToRef(dD.i.mC[0]);
                  this.alpha = DD.x, this.beta = DD.y
                } else DD = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (kD - this.radius) * FD, Math.abs(kD / this.radius - 1) < eD.e ? (this._goalRadius = NaN, this.radius = kD) : DD = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const JD = dD.i.Vector2[0].set(RD(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), RD(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                dD.k.LerpToRef(this.targetScreenOffset, JD, FD, this.targetScreenOffset), dD.k.Distance(this.targetScreenOffset, JD) < eD.e ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.lH(JD)) : DD = !0
              }
              this._isInterpolating = DD
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || dD.l.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const DD = this.alpha;
            var JD, FD;
            this.alpha = function(DD) {
              let JD = Math.PI / 2;
              return 0 === DD.x && 0 === DD.z || (JD = Math.acos(DD.x / Math.sqrt(Math.pow(DD.x, 2) + Math.pow(DD.z, 2)))), DD.z < 0 && (JD = 2 * Math.PI - JD), JD
            }(this._computationVector), this.beta = (JD = this._computationVector.y, FD = this.radius, Math.acos(JD / FD));
            const kD = Math.round((DD - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * kD * Math.PI, this._checkLimits()
          }
          setPosition(DD) {
            this._position.equals(DD) || (this._position.lH(DD), this.rebuildAnglesAndRadius())
          }
          setTarget(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (kD = this.overrideCloneAlphaBetaRadius ?? kD, DD.computeWorldMatrix) JD && DD.zW ? this._targetBoundingCenter = DD.zW().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, DD.computeWorldMatrix(), this._targetHost = DD, this.Mj = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const JD = DD,
                kD = this._getTargetPosition();
              if (kD && !FD && kD.equals(JD)) return;
              this._targetHost = null, this.Mj = JD, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            kD || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const DD = Math.cos(this.alpha),
              JD = Math.sin(this.alpha),
              FD = Math.cos(this.beta);
            let kD = Math.sin(this.beta);
            0 === kD && (kD = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const sD = this._getTargetPosition();
            if (this._computationVector.LFD(this.radius * DD * kD, this.radius * FD, this.radius * JD * kD), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || dD.l.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), sD.addToRef(this._computationVector, this._newPosition), this.pW().collisionsEnabled && this.checkCollisions) {
              const DD = this.pW().collisionCoordinator;
              this._collider || (this._collider = DD.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, DD.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.lH(this._newPosition);
              let DD = this.upVector;
              this.allowUpsideDown && kD < 0 && (DD = DD.he()), this._computeViewMatrix(this._position, sD, DD), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.lH(sD), this._viewMatrix
          }
          zoomOn(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            DD = DD || this.pW().meshes;
            const FD = zD.b.MinMax(DD);
            let kD = this._calculateLowerRadiusFromModelBoundingSphere(FD.min, FD.max);
            if (kD = Math.max(Math.min(kD, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = kD * this.zoomOnFactor, this.mode === LD.b.ORTHOGRAPHIC_CAMERA) {
              const DD = this.pW().vG().getAspectRatio(this),
                JD = kD * this.zoomOnFactor / 2;
              this.orthoLeft = -JD * DD, this.orthoRight = JD * DD, this.orthoBottom = -JD, this.orthoTop = JD
            }
            this.focusOn({
              min: FD.min,
              max: FD.max,
              distance: kD
            }, JD)
          }
          focusOn(DD) {
            let JD, FD, kD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === DD.min) {
              const kD = DD || this.pW().meshes;
              JD = zD.b.MinMax(kD), FD = dD.l.Distance(JD.min, JD.max)
            } else {
              JD = DD, FD = DD.distance
            }
            this.Mj = zD.b.Center(JD), kD || (this.maxZ = 2 * FD)
          }
          createRigCamera(JD, FD) {
            let kD = 0;
            switch (this.cameraRigMode) {
              case LD.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case LD.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case LD.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case LD.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case LD.b.RIG_MODE_VR:
                kD = this._cameraRigParams.stereoHalfAngle * (0 === FD ? 1 : -1);
                break;
              case LD.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                kD = this._cameraRigParams.stereoHalfAngle * (0 === FD ? -1 : 1)
            }
            const sD = new DD(JD, this.alpha + kD, this.beta, this.radius, this.Mj, this.pW());
            return sD._cameraRigParams = {}, sD.isRigCamera = !0, sD.rigParent = this, sD.upVector = this.upVector, sD.mode = this.mode, sD.orthoLeft = this.orthoLeft, sD.orthoRight = this.orthoRight, sD.orthoBottom = this.orthoBottom, sD.orthoTop = this.orthoTop, sD
          }
          _updateRigCameras() {
            const DD = this._rigCameras[0],
              JD = this._rigCameras[1];
            switch (DD.beta = JD.beta = this.beta, this.cameraRigMode) {
              case LD.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case LD.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case LD.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case LD.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case LD.b.RIG_MODE_VR:
                DD.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, JD.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case LD.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                DD.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, JD.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(DD, JD) {
            let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const kD = dD.l.Distance(DD, JD),
              sD = this.pW().vG().getAspectRatio(this),
              UD = Math.tan(this.fov / 2),
              xD = UD * sD,
              uD = .5 * kD * FD,
              pD = uD * Math.sqrt(1 + 1 / (xD * xD)),
              zD = uD * Math.sqrt(1 + 1 / (UD * UD));
            return Math.max(pD, zD)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const xD = "function" === typeof Symbol && Symbol.metadata ? Object.create(lD[Symbol.metadata] ?? null) : void 0;
          JD = [(0, UD.I)()], FD = [(0, UD.I)()], kD = [(0, UD.I)()], pD = [(0, UD.I)()], jD = [(0, UD.G)("target")], tD = [(0, UD.w)("targetHost")], hD = [(0, UD.I)()], rD = [(0, UD.I)()], fD = [(0, UD.I)()], qD = [(0, UD.I)()], ID = [(0, UD.I)()], cD = [(0, UD.I)()], CD = [(0, UD.I)()], ZD = [(0, UD.I)()], VD = [(0, UD.I)()], bD = [(0, UD.I)()], TD = [(0, UD.I)()], iD = [(0, UD.I)()], mD = [(0, UD.I)()], KD = [(0, UD.I)()], YD = [(0, UD.G)()], MD = [(0, UD.I)()], ND = [(0, UD.I)()], HD = [(0, UD.I)()], oD = [(0, UD.D)()], gD = [(0, UD.I)()], vD = [(0, UD.I)()], PD = [(0, UD.I)()], (0, sD.h)(DD, null, hD, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: DD => "inertialAlphaOffset" in DD,
              get: DD => DD.inertialAlphaOffset
            },
            metadata: xD
          }, null, OD), (0, sD.h)(DD, null, rD, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: DD => "inertialBetaOffset" in DD,
              get: DD => DD.inertialBetaOffset
            },
            metadata: xD
          }, null, OD), (0, sD.h)(DD, null, fD, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: DD => "inertialRadiusOffset" in DD,
              get: DD => DD.inertialRadiusOffset
            },
            metadata: xD
          }, null, OD), (0, sD.h)(DD, null, MD, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: DD => "panningInertia" in DD,
              get: DD => DD.panningInertia
            },
            metadata: xD
          }, null, OD), (0, sD.h)(DD, null, ND, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: DD => "zoomToMouseLocation" in DD,
              get: DD => DD.zoomToMouseLocation
            },
            metadata: xD
          }, null, OD), (0, sD.h)(null, null, JD, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: DD => "alpha" in DD,
              get: DD => DD.alpha,
              set: (DD, JD) => {
                DD.alpha = JD
              }
            },
            metadata: xD
          }, QD, XD), (0, sD.h)(null, null, FD, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: DD => "beta" in DD,
              get: DD => DD.beta,
              set: (DD, JD) => {
                DD.beta = JD
              }
            },
            metadata: xD
          }, wD, WD), (0, sD.h)(null, null, kD, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: DD => "radius" in DD,
              get: DD => DD.radius,
              set: (DD, JD) => {
                DD.radius = JD
              }
            },
            metadata: xD
          }, AD, DJ), (0, sD.h)(null, null, pD, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: DD => "overrideCloneAlphaBetaRadius" in DD,
              get: DD => DD.overrideCloneAlphaBetaRadius,
              set: (DD, JD) => {
                DD.overrideCloneAlphaBetaRadius = JD
              }
            },
            metadata: xD
          }, JJ, FJ), (0, sD.h)(null, null, jD, {
            kind: "field",
            name: "Mj",
            static: !1,
            private: !1,
            access: {
              has: DD => "Mj" in DD,
              get: DD => DD.Mj,
              set: (DD, JD) => {
                DD.Mj = JD
              }
            },
            metadata: xD
          }, kJ, sJ), (0, sD.h)(null, null, tD, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: DD => "_targetHost" in DD,
              get: DD => DD._targetHost,
              set: (DD, JD) => {
                DD._targetHost = JD
              }
            },
            metadata: xD
          }, UJ, xJ), (0, sD.h)(null, null, qD, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: DD => "lowerAlphaLimit" in DD,
              get: DD => DD.lowerAlphaLimit,
              set: (DD, JD) => {
                DD.lowerAlphaLimit = JD
              }
            },
            metadata: xD
          }, dJ, uJ), (0, sD.h)(null, null, ID, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: DD => "upperAlphaLimit" in DD,
              get: DD => DD.upperAlphaLimit,
              set: (DD, JD) => {
                DD.upperAlphaLimit = JD
              }
            },
            metadata: xD
          }, pJ, zJ), (0, sD.h)(null, null, cD, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: DD => "lowerBetaLimit" in DD,
              get: DD => DD.lowerBetaLimit,
              set: (DD, JD) => {
                DD.lowerBetaLimit = JD
              }
            },
            metadata: xD
          }, jJ, tJ), (0, sD.h)(null, null, CD, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: DD => "upperBetaLimit" in DD,
              get: DD => DD.upperBetaLimit,
              set: (DD, JD) => {
                DD.upperBetaLimit = JD
              }
            },
            metadata: xD
          }, eJ, yJ), (0, sD.h)(null, null, ZD, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: DD => "lowerRadiusLimit" in DD,
              get: DD => DD.lowerRadiusLimit,
              set: (DD, JD) => {
                DD.lowerRadiusLimit = JD
              }
            },
            metadata: xD
          }, hJ, rJ), (0, sD.h)(null, null, VD, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: DD => "upperRadiusLimit" in DD,
              get: DD => DD.upperRadiusLimit,
              set: (DD, JD) => {
                DD.upperRadiusLimit = JD
              }
            },
            metadata: xD
          }, GJ, BJ), (0, sD.h)(null, null, bD, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: DD => "lowerTargetYLimit" in DD,
              get: DD => DD.lowerTargetYLimit,
              set: (DD, JD) => {
                DD.lowerTargetYLimit = JD
              }
            },
            metadata: xD
          }, LJ, SJ), (0, sD.h)(null, null, TD, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: DD => "inertialPanningX" in DD,
              get: DD => DD.inertialPanningX,
              set: (DD, JD) => {
                DD.inertialPanningX = JD
              }
            },
            metadata: xD
          }, fJ, nJ), (0, sD.h)(null, null, iD, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: DD => "inertialPanningY" in DD,
              get: DD => DD.inertialPanningY,
              set: (DD, JD) => {
                DD.inertialPanningY = JD
              }
            },
            metadata: xD
          }, qJ, IJ), (0, sD.h)(null, null, mD, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: DD => "pinchToPanMaxDistance" in DD,
              get: DD => DD.pinchToPanMaxDistance,
              set: (DD, JD) => {
                DD.pinchToPanMaxDistance = JD
              }
            },
            metadata: xD
          }, cJ, CJ), (0, sD.h)(null, null, KD, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: DD => "panningDistanceLimit" in DD,
              get: DD => DD.panningDistanceLimit,
              set: (DD, JD) => {
                DD.panningDistanceLimit = JD
              }
            },
            metadata: xD
          }, ZJ, VJ), (0, sD.h)(null, null, YD, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: DD => "panningOriginTarget" in DD,
              get: DD => DD.panningOriginTarget,
              set: (DD, JD) => {
                DD.panningOriginTarget = JD
              }
            },
            metadata: xD
          }, bJ, TJ), (0, sD.h)(null, null, HD, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: DD => "zoomOnFactor" in DD,
              get: DD => DD.zoomOnFactor,
              set: (DD, JD) => {
                DD.zoomOnFactor = JD
              }
            },
            metadata: xD
          }, iJ, mJ), (0, sD.h)(null, null, oD, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: DD => "targetScreenOffset" in DD,
              get: DD => DD.targetScreenOffset,
              set: (DD, JD) => {
                DD.targetScreenOffset = JD
              }
            },
            metadata: xD
          }, KJ, EJ), (0, sD.h)(null, null, gD, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: DD => "allowUpsideDown" in DD,
              get: DD => DD.allowUpsideDown,
              set: (DD, JD) => {
                DD.allowUpsideDown = JD
              }
            },
            metadata: xD
          }, YJ, MJ), (0, sD.h)(null, null, vD, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: DD => "useInputToRestoreState" in DD,
              get: DD => DD.useInputToRestoreState,
              set: (DD, JD) => {
                DD.useInputToRestoreState = JD
              }
            },
            metadata: xD
          }, NJ, aJ), (0, sD.h)(null, null, PD, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: DD => "restoreStateInterpolationFactor" in DD,
              get: DD => DD.restoreStateInterpolationFactor,
              set: (DD, JD) => {
                DD.restoreStateInterpolationFactor = JD
              }
            },
            metadata: xD
          }, RJ, HJ), xD && Object.defineProperty(DD, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: xD
          })
        })(), DD
      })(),
      oD = !1;
    oD || (oD = !0, pD.d.AddNodeConstructor("ArcRotateCamera", ((DD, JD) => () => new HD(DD, 0, 0, 1, dD.l.Zero(), JD))), (0, YD.c)("BABYLON.ArcRotateCamera", HD))
  },
  45694: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => LD
    });
    var kD = FD(43307),
      sD = FD(43310),
      UD = FD(43177),
      xD = FD(43276),
      dD = FD(43305),
      uD = FD(45703),
      pD = FD(43300),
      zD = FD(43112),
      jD = FD(43329),
      tD = FD(43105),
      eD = FD(43127),
      yD = FD(43347),
      hD = FD(43318),
      rD = FD(43379);
    var GD = FD(43182);
    let BD = !1;
    let LD = (() => {
        var DD;
        let JD, FD, pD, LD, SD, fD, nD, qD, ID, cD = dD.e,
          CD = [],
          ZD = [],
          VD = [],
          bD = [],
          TD = [],
          iD = [],
          mD = [],
          KD = [],
          ED = [],
          YD = [],
          MD = [],
          ND = [],
          aD = [],
          RD = [],
          HD = [];
        return DD = class extends cD {
          set boundingBoxSize(DD) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(DD)) return;
            this._boundingBoxSize = DD;
            const JD = this.pW();
            JD && JD.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(DD) {
            this._rotationY = DD, this.setReflectionTextureMatrix(xD.c.RotationY(this._rotationY))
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
          constructor(DD, JD) {
            let FD, sD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              UD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              dD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              pD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              jD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              LD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              SD = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              fD = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              nD = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              qD = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              ID = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              cD = arguments.length > 13 ? arguments[13] : void 0,
              oD = arguments.length > 14 ? arguments[14] : void 0;
            super(JD), this._delayedOnLoad = (0, kD.l)(this, CD), this.onLoadObservable = new zD.e, this.url = (0, kD.l)(this, ZD, void 0), this.boundingBoxPosition = ((0, kD.l)(this, VD), (0, kD.l)(this, bD, xD.l.Zero())), this._boundingBoxSize = (0, kD.l)(this, TD), this._rotationY = 0, this._files = (0, kD.l)(this, iD, null), this._forcedExtension = ((0, kD.l)(this, mD), (0, kD.l)(this, KD, null)), this._extensions = ((0, kD.l)(this, ED), (0, kD.l)(this, YD, null)), this._textureMatrix = ((0, kD.l)(this, MD), (0, kD.l)(this, ND, void 0)), this._textureMatrixRefraction = ((0, kD.l)(this, aD), (0, kD.l)(this, RD, new xD.c)), this._format = (0, kD.l)(this, HD), this._buffer = null, BD || (BD = !0, GD.e.prototype._partialLoadFile = function(DD, JD, FD, kD) {
              let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(DD, (DD => {
                FD[JD] = DD, FD._internalCount++, 6 === FD._internalCount && kD(FD)
              }), void 0, void 0, !0, ((DD, JD) => {
                sD && DD && sD(DD.status + " " + DD.statusText, JD)
              }))
            }, GD.e.prototype._cascadeLoadFiles = function(DD, JD, FD) {
              let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const sD = [];
              sD._internalCount = 0;
              for (let UD = 0; UD < 6; UD++) this._partialLoadFile(FD[UD], UD, sD, JD, kD)
            }, GD.e.prototype._cascadeLoadImgs = function(DD, JD, FD, kD) {
              let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                UD = arguments.length > 5 ? arguments[5] : void 0;
              const xD = [];
              xD._internalCount = 0;
              for (let dD = 0; dD < 6; dD++) this._partialLoadImg(kD[dD], dD, xD, DD, JD, FD, sD, UD)
            }, GD.e.prototype._partialLoadImg = function(DD, JD, FD, kD, sD, UD) {
              let xD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                dD = arguments.length > 7 ? arguments[7] : void 0;
              const uD = (0, hD.b)();
              (0, yD.p)(DD, (DD => {
                FD[JD] = DD, FD._internalCount++, kD && kD.removePendingData(uD), 6 === FD._internalCount && UD && UD(sD, FD)
              }), ((DD, JD) => {
                kD && kD.removePendingData(uD), xD && xD(DD, JD)
              }), kD ? kD.offlineProvider : null, dD), kD && kD.addPendingData(uD)
            }, GD.e.prototype.createCubeTextureBase = function(DD, JD, FD, kD) {
              let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                xD = arguments.length > 6 ? arguments[6] : void 0,
                dD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                uD = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                pD = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                zD = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                jD = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                yD = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                hD = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                GD = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                BD = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const LD = jD || new tD.b(this, 7);
              LD.isCube = !0, LD.url = DD, LD.generateMipMaps = !kD, LD._lodGenerationScale = pD, LD._lodGenerationOffset = zD, LD._useSRGBBuffer = !!GD && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!kD), LD !== jD && (LD.label = DD.substring(0, 60)), this._doNotHandleContextLost || (LD._extension = dD, LD._files = FD, LD._buffer = BD);
              const SD = DD;
              this._transformTextureUrl && !jD && (DD = this._transformTextureUrl(DD));
              const fD = dD ?? function(DD) {
                  const JD = DD.split("?")[0],
                    FD = JD.lastIndexOf(".");
                  return FD > -1 ? JD.substring(FD).toLowerCase() : ""
                }(DD),
                nD = (0, rD.c)(fD),
                qD = (DD, JD) => {
                  LD.dispose(), UD ? UD(DD, JD) : DD && eD.b.Warn(DD)
                },
                ID = (UD, jD) => {
                  DD === SD ? UD && qD(UD.status + " " + UD.statusText, jD) : (eD.b.Warn(`Failed to load ${DD}, falling back to the ${SD}`), this.createCubeTextureBase(SD, JD, FD, !!kD, sD, qD, xD, dD, uD, pD, zD, LD, yD, hD, GD, BD))
                };
              if (nD) nD.then((kD => {
                const UD = DD => {
                  yD && yD(LD, DD), kD.loadCubeData(DD, LD, uD, sD, ((DD, JD) => {
                    qD(DD, JD)
                  }))
                };
                BD ? UD(BD) : FD && 6 === FD.length ? kD.supportCascades ? this._cascadeLoadFiles(JD, (DD => UD(DD.map((DD => new Uint8Array(DD))))), FD, qD) : qD("Textures type does not support cascades.") : this._loadFile(DD, (DD => UD(new Uint8Array(DD))), void 0, JD ? JD.offlineProvider || null : void 0, !0, ID)
              }));
              else {
                if (!FD || 0 === FD.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(JD, LD, ((DD, JD) => {
                  hD && hD(DD, JD)
                }), FD, qD)
              }
              return this._internalTexturesCache.push(LD), LD
            }), this.name = DD, this.url = DD, this._noMipmap = UD, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = xD.c.Identity(), this.coordinatesMode = uD.g.CUBIC_MODE;
            let gD = null;
            null === sD || Array.isArray(sD) ? (this._noMipmap = UD, this._format = LD, this._createPolynomials = nD, FD = sD, this._loaderOptions = cD, this._useSRGBBuffer = oD, this._lodScale = qD, this._lodOffset = ID) : (FD = sD.extensions ?? null, this._noMipmap = sD.noMipmap ?? !1, dD = sD.files ?? null, gD = sD.buffer ?? null, this._format = sD.format ?? 5, SD = sD.prefiltered ?? !1, fD = sD.forcedExtension ?? null, this._createPolynomials = sD.createPolynomials ?? !1, this._lodScale = sD.lodScale ?? .8, this._lodOffset = sD.lodOffset ?? 0, this._loaderOptions = sD.loaderOptions, this._useSRGBBuffer = sD.useSRGBBuffer, this._sphericalPolynomialTargetSize = sD.sphericalPolynomialTargetSize ?? 0, pD = sD.onLoad ?? null, jD = sD.onError ?? null), (DD || dD) && this.updateURL(DD, fD, pD, SD, jD, FD, this.pW()?.useDelayedTextureLoading, dD, gD)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              xD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              dD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              uD = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = DD), this.url = DD, JD && (this._forcedExtension = JD);
            const pD = DD.lastIndexOf("."),
              zD = JD || (pD > -1 ? DD.substring(pD).toLowerCase() : ""),
              jD = 0 === zD.indexOf(".dds"),
              tD = 0 === zD.indexOf(".env"),
              eD = 0 === zD.indexOf(".basis");
            if (tD ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = kD, kD && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), dD) this._files = dD;
            else if (eD || tD || jD || UD || (UD = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, UD) {
              for (let JD = 0; JD < UD.length; JD++) this._files.push(DD + UD[JD]);
              this._extensions = UD
            }
            this._buffer = uD, xD ? (this.delayLoadState = 4, this._delayedOnLoad = FD, this._delayedOnError = sD) : this._loadTexture(FD, sD)
          }
          delayLoad(DD) {
            4 === this.delayLoadState && (DD && (this._forcedExtension = DD), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(DD) {
            if (DD.updateFlag === this._textureMatrix.updateFlag) return;
            if (DD.isIdentity() !== this._textureMatrix.isIdentity() && this.pW()?.markAllMaterialsAsDirty(1, (DD => -1 !== DD.getActiveTextures().indexOf(this))), this._textureMatrix = DD, !this.pW()?.useRightHandedSystem) return;
            const JD = xD.i.mC[0],
              FD = xD.i.Quaternion[0],
              kD = xD.i.mC[1];
            this._textureMatrix.decompose(JD, FD, kD), FD.z *= -1, FD.w *= -1, xD.c.ComposeToRef(JD, FD, kD, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.pW()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const FD = this.pW(),
              kD = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const sD = () => {
                this.onLoadObservable.notifyObservers(this), kD && (kD.dispose(), this.pW()?.markAllMaterialsAsDirty(1)), DD && DD()
              },
              xD = (DD, FD) => {
                this._loadingError = !0, this._errorObject = {
                  message: DD,
                  exception: FD
                }, JD && JD(DD, FD), uD.g.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? UD.b.SetImmediate((() => sD())) : this._texture.onLoadedObservable.add((() => sD())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, FD, this._lodScale, this._lodOffset, DD, xD, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, FD, this._files, this._noMipmap, DD, xD, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let JD = 0;
            const FD = this.irradianceTexture,
              kD = jD.b.Clone((() => {
                const FD = new DD(this.url, this.pW() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return JD = FD.uniqueId, FD
              }), this);
            return kD.uniqueId = JD, FD && !this.irradianceTexture && (this.irradianceTexture = FD), kD
          }
        }, (() => {
          const UD = "function" === typeof Symbol && Symbol.metadata ? Object.create(cD[Symbol.metadata] ?? null) : void 0;
          JD = [(0, sD.I)()], FD = [(0, sD.G)()], pD = [(0, sD.G)()], LD = [(0, sD.I)("rotationY")], SD = [(0, sD.I)("files")], fD = [(0, sD.I)("forcedExtension")], nD = [(0, sD.I)("extensions")], qD = [(0, sD.t)("textureMatrix")], ID = [(0, sD.t)("textureMatrixRefraction")], (0, kD.h)(DD, null, pD, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: DD => "boundingBoxSize" in DD,
              get: DD => DD.boundingBoxSize
            },
            metadata: UD
          }, null, CD), (0, kD.h)(DD, null, LD, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: DD => "rotationY" in DD,
              set: (DD, JD) => {
                DD.rotationY = JD
              }
            },
            metadata: UD
          }, null, CD), (0, kD.h)(null, null, JD, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: DD => "url" in DD,
              get: DD => DD.url,
              set: (DD, JD) => {
                DD.url = JD
              }
            },
            metadata: UD
          }, ZD, VD), (0, kD.h)(null, null, FD, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: DD => "boundingBoxPosition" in DD,
              get: DD => DD.boundingBoxPosition,
              set: (DD, JD) => {
                DD.boundingBoxPosition = JD
              }
            },
            metadata: UD
          }, bD, TD), (0, kD.h)(null, null, SD, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: DD => "_files" in DD,
              get: DD => DD._files,
              set: (DD, JD) => {
                DD._files = JD
              }
            },
            metadata: UD
          }, iD, mD), (0, kD.h)(null, null, fD, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: DD => "_forcedExtension" in DD,
              get: DD => DD._forcedExtension,
              set: (DD, JD) => {
                DD._forcedExtension = JD
              }
            },
            metadata: UD
          }, KD, ED), (0, kD.h)(null, null, nD, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: DD => "_extensions" in DD,
              get: DD => DD._extensions,
              set: (DD, JD) => {
                DD._extensions = JD
              }
            },
            metadata: UD
          }, YD, MD), (0, kD.h)(null, null, qD, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: DD => "_textureMatrix" in DD,
              get: DD => DD._textureMatrix,
              set: (DD, JD) => {
                DD._textureMatrix = JD
              }
            },
            metadata: UD
          }, ND, aD), (0, kD.h)(null, null, ID, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: DD => "_textureMatrixRefraction" in DD,
              get: DD => DD._textureMatrixRefraction,
              set: (DD, JD) => {
                DD._textureMatrixRefraction = JD
              }
            },
            metadata: UD
          }, RD, HD), UD && Object.defineProperty(DD, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: UD
          })
        })(), DD
      })(),
      SD = !1;

    function fD(DD, JD, FD) {
      let kD = "";
      for (const sD of DD) kD += sD;
      return new LD(kD, JD, null, FD, DD)
    }

    function nD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        kD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const sD = JD.useDelayedTextureLoading;
      JD.useDelayedTextureLoading = !1;
      const UD = new LD(DD, JD, null, !1, null, null, null, void 0, !0, FD, kD);
      return JD.useDelayedTextureLoading = sD, UD
    }

    function qD(DD, JD, FD) {
      const kD = jD.b.Parse((() => {
        let kD = !1;
        return DD.prefiltered && (kD = DD.prefiltered), new LD(FD + (DD.url ?? DD.name), JD, DD.extensions, !1, DD.files || null, null, null, void 0, kD, DD.forcedExtension)
      }), DD, JD);
      if (DD.boundingBoxPosition && (kD.boundingBoxPosition = xD.l.FromArray(DD.boundingBoxPosition)), DD.boundingBoxSize && (kD.boundingBoxSize = xD.l.FromArray(DD.boundingBoxSize)), DD.animations)
        for (let sD = 0; sD < DD.animations.length; sD++) {
          const JD = DD.animations[sD],
            FD = (0, pD.b)("BABYLON.Animation");
          FD && kD.animations.push(FD.Parse(JD))
        }
      return kD
    }
    SD || (SD = !0, LD.CreateFromImages = fD, LD.CreateFromPrefilteredData = nD, LD.Parse = qD, uD.g._CubeTextureParser = qD, (0, pD.c)("BABYLON.CubeTexture", LD))
  },
  45748: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => pD
    });
    var kD = FD(43127),
      sD = FD(45703),
      UD = FD(43231),
      xD = FD(43118),
      dD = FD(43105);
    let uD = !1;
    class pD extends sD.g {
      constructor(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          pD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          zD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          jD = arguments.length > 6 ? arguments[6] : void 0;
        const tD = !FD || FD._isScene;
        super(null, tD ? FD : FD?.OF, tD ? !kD : FD, jD, pD, void 0, void 0, void 0, void 0, zD), uD || (uD = !0, xD.ThinEngine.prototype.createDynamicTexture = function(DD, JD, FD, kD) {
          const sD = new dD.b(this, 4);
          return sD.baseWidth = DD, sD.baseHeight = JD, FD && (DD = this.needPOTTextures ? (0, UD.c)(DD, this._caps.maxTextureSize) : DD, JD = this.needPOTTextures ? (0, UD.c)(JD, this._caps.maxTextureSize) : JD), sD.width = DD, sD.height = JD, sD.isReady = !1, sD.generateMipMaps = FD, sD.samplingMode = kD, this.updateTextureSamplingMode(kD, sD), this._internalTexturesCache.push(sD), sD
        }, xD.ThinEngine.prototype.updateDynamicTexture = function(DD, JD, FD) {
          let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            sD = arguments.length > 4 ? arguments[4] : void 0,
            UD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!DD) return;
          const xD = this._gl,
            dD = xD.TEXTURE_2D,
            uD = this._bindTextureDirectly(dD, DD, !0, UD);
          this._unpackFlipY(void 0 === FD ? DD.invertY : FD), kD && xD.pixelStorei(xD.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const pD = this._getWebGLTextureType(DD.type),
            zD = this._getInternalFormat(sD || DD.format),
            jD = this._getRGBABufferInternalSizedFormat(DD.type, zD);
          xD.texImage2D(dD, 0, jD, zD, pD, JD), DD.generateMipMaps && xD.generateMipmap(dD), uD || this._bindTextureDirectly(dD, null), kD && xD.pixelStorei(xD.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), sD && (DD.format = sD), DD._dynamicTextureSource = JD, DD._premulAlpha = kD, DD.invertY = FD || !1, DD.isReady = !0
        }), this.name = DD, this.wrapU = sD.g.CLAMP_ADDRESSMODE, this.wrapV = sD.g.CLAMP_ADDRESSMODE, this._generateMipMaps = kD;
        const eD = this._getEngine();
        if (!eD) return;
        if (JD.getContext) this._canvas = JD, this._ownCanvas = !1, this._texture = eD.createDynamicTexture(this._canvas.width, this._canvas.height, kD, pD);
        else {
          this._canvas = eD.createCanvas(1, 1), this._ownCanvas = !0;
          const DD = JD;
          DD.width || 0 === DD.width ? this._texture = eD.createDynamicTexture(DD.width, DD.height, kD, pD) : this._texture = eD.createDynamicTexture(JD, JD, kD, pD)
        }
        const yD = this.getSize();
        this._canvas.width !== yD.width && (this._canvas.width = yD.width), this._canvas.height !== yD.height && (this._canvas.height = yD.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(DD) {
        this._canvas.width = DD.width, this._canvas.height = DD.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(DD.width, DD.height, this._generateMipMaps, this.samplingMode)
      }
      scale(DD) {
        const JD = this.getSize();
        JD.width *= DD, JD.height *= DD, this._recreate(JD)
      }
      scaleTo(DD, JD) {
        const FD = this.getSize();
        FD.width = DD, FD.height = JD, this._recreate(FD)
      }
      getContext() {
        return this._context
      }
      clear(DD) {
        const JD = this.getSize();
        DD && (this._context.fillStyle = DD), this._context.clearRect(0, 0, JD.width, JD.height)
      }
      update(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === DD || DD, JD, this._format || void 0, void 0, FD)
      }
      drawText(DD, JD, FD, kD, sD, UD, xD) {
        let dD = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const uD = this.getSize();
        if (UD && (this._context.fillStyle = UD, this._context.fillRect(0, 0, uD.width, uD.height)), this._context.font = kD, null === JD || void 0 === JD) {
          const FD = this._context.measureText(DD);
          JD = (uD.width - FD.width) / 2
        }
        if (null === FD || void 0 === FD) {
          const DD = parseInt(kD.replace(/\D/g, ""));
          FD = uD.height / 2 + DD / 3.65
        }
        this._context.fillStyle = sD || "", this._context.fillText(DD, JD, FD), dD && this.update(xD)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const DD = this.pW();
        if (!DD) return this;
        const JD = this.getSize(),
          FD = new pD(this.name, JD, DD, this._generateMipMaps);
        return FD.hasAlpha = this.hasAlpha, FD.level = this.level, FD.wrapU = this.wrapU, FD.wrapV = this.wrapV, FD
      }
      serialize() {
        const DD = this.pW();
        DD && !DD.isReady() && kD.b.Warn("The scene must be ready before serializing the dynamic texture");
        const JD = super.serialize();
        return pD._IsCanvasElement(this._canvas) && (JD.base64String = this._canvas.toDataURL()), JD.invertY = this._invertY, JD.samplingMode = this.samplingMode, JD
      }
      static _IsCanvasElement(DD) {
        return void 0 !== DD.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  45722: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    var kD = FD(45703);
    class sD extends kD.g {
      get depth() {
        return this._depth
      }
      constructor(DD, JD, FD, sD, UD, xD) {
        let dD = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          uD = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          pD = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : kD.g.TRILINEAR_SAMPLINGMODE,
          zD = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          jD = arguments.length > 10 ? arguments[10] : void 0,
          tD = arguments.length > 11 ? arguments[11] : void 0;
        super(null, xD, !dD, uD), this.format = UD, this._texture = xD.vG().createRawTexture2DArray(DD, JD, FD, sD, UD, dD, uD, pD, null, zD, jD ?? 0, tD), this._depth = sD, this.is2DArray = !0
      }
      update(DD) {
        this.updateMipLevel(DD, 0)
      }
      updateMipLevel(DD, JD) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, DD, this._texture.format, this._texture.invertY, null, this._texture.type, JD)
      }
      static CreateRGBATexture(DD, JD, FD, kD, UD) {
        return new sD(DD, JD, FD, kD, 5, UD, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  45712: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD.g
    });
    var kD = FD(45703);
    (0, kD.e)()
  },
  45719: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD.e
    });
    var kD = FD(43655);
    (0, kD.f)()
  },
  45672: (DD, JD, FD) => {
    (0, FD(43739).e)()
  },
  45737: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD.b
    });
    var kD = FD(43691);
    (0, kD.e)()
  },
  44820: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD.i
    });
    var kD = FD(43734);
    (0, kD.e)()
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);