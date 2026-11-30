/*! For license information please see u1vbvt.268.72aeb343.chunk.js.LICENSE.txt */
export const id = 268;
export const ids = [268, 275];
export const modules = {
  40373: CC => {
    CC.exports = function(CC) {
      return null != CC && null != CC.constructor && "function" === typeof CC.constructor.isBuffer && CC.constructor.isBuffer(CC)
    }
  },
  40352: (CC, DC, lC) => {
    var oC = lC(40359),
      aC = lC(40364),
      PC = lC(40373);
    lC.g.__TYPEDARRAY_POOL || (lC.g.__TYPEDARRAY_POOL = {
      UINT8: aC([32, 0]),
      UINT16: aC([32, 0]),
      UINT32: aC([32, 0]),
      INT8: aC([32, 0]),
      INT16: aC([32, 0]),
      INT32: aC([32, 0]),
      FLOAT: aC([32, 0]),
      DOUBLE: aC([32, 0]),
      DATA: aC([32, 0]),
      UINT8C: aC([32, 0]),
      BUFFER: aC([32, 0])
    });
    var AC = "undefined" !== typeof Uint8ClampedArray,
      KC = lC.g.__TYPEDARRAY_POOL;
    KC.UINT8C || (KC.UINT8C = aC([32, 0])), KC.BUFFER || (KC.BUFFER = aC([32, 0]));
    var LC = KC.DATA,
      vC = KC.BUFFER;

    function bC(CC) {
      if (CC) {
        var DC = CC.length || CC.byteLength,
          lC = oC.log2(DC);
        LC[lC].push(CC)
      }
    }

    function cC(CC) {
      CC = oC.nextPow2(CC);
      var DC = oC.log2(CC),
        lC = LC[DC];
      return lC.length > 0 ? lC.pop() : new ArrayBuffer(CC)
    }

    function hC(CC) {
      return new Uint8Array(cC(CC), 0, CC)
    }

    function kC(CC) {
      return new Uint16Array(cC(2 * CC), 0, CC)
    }

    function QC(CC) {
      return new Uint32Array(cC(4 * CC), 0, CC)
    }

    function rC(CC) {
      return new Int8Array(cC(CC), 0, CC)
    }

    function yC(CC) {
      return new Int16Array(cC(2 * CC), 0, CC)
    }

    function iC(CC) {
      return new Int32Array(cC(4 * CC), 0, CC)
    }

    function XC(CC) {
      return new Float32Array(cC(4 * CC), 0, CC)
    }

    function RC(CC) {
      return new Float64Array(cC(8 * CC), 0, CC)
    }

    function EC(CC) {
      return AC ? new Uint8ClampedArray(cC(CC), 0, CC) : hC(CC)
    }

    function xC(CC) {
      return new DataView(cC(CC), 0, CC)
    }
    DC.free = function(CC) {
      if (PC(CC)) vC[oC.log2(CC.length)].push(CC);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(CC) && (CC = CC.buffer), !CC) return;
        var DC = CC.length || CC.byteLength,
          lC = 0 | oC.log2(DC);
        LC[lC].push(CC)
      }
    }, DC.freeUint8 = DC.freeUint16 = DC.freeUint32 = DC.freeInt8 = DC.freeInt16 = DC.freeInt32 = DC.freeFloat32 = DC.freeFloat = DC.freeFloat64 = DC.freeDouble = DC.freeUint8Clamped = DC.freeDataView = function(CC) {
      bC(CC.buffer)
    }, DC.freeArrayBuffer = bC, DC.freeBuffer = function(CC) {
      vC[oC.log2(CC.length)].push(CC)
    }, DC.malloc = function(CC, DC) {
      if (void 0 === DC || "arraybuffer" === DC) return cC(CC);
      switch (DC) {
        case "uint8":
          return hC(CC);
        case "uint16":
          return kC(CC);
        case "uint32":
          return QC(CC);
        case "int8":
          return rC(CC);
        case "int16":
          return yC(CC);
        case "int32":
          return iC(CC);
        case "float":
        case "float32":
          return XC(CC);
        case "double":
        case "float64":
          return RC(CC);
        case "uint8_clamped":
          return EC(CC);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return xC(CC);
        default:
          return null
      }
      return null
    }, DC.mallocArrayBuffer = cC, DC.mallocUint8 = hC, DC.mallocUint16 = kC, DC.mallocUint32 = QC, DC.mallocInt8 = rC, DC.mallocInt16 = yC, DC.mallocInt32 = iC, DC.mallocFloat32 = DC.mallocFloat = XC, DC.mallocFloat64 = DC.mallocDouble = RC, DC.mallocUint8Clamped = EC, DC.mallocDataView = xC, DC.clearCache = function() {
      for (var CC = 0; CC < 32; ++CC) KC.UINT8[CC].length = 0, KC.UINT16[CC].length = 0, KC.UINT32[CC].length = 0, KC.INT8[CC].length = 0, KC.INT16[CC].length = 0, KC.INT32[CC].length = 0, KC.FLOAT[CC].length = 0, KC.DOUBLE[CC].length = 0, KC.UINT8C[CC].length = 0, LC[CC].length = 0, vC[CC].length = 0
    }
  },
  40359: (CC, DC) => {
    function lC(CC) {
      var DC = 32;
      return (CC &= -CC) && DC--, 65535 & CC && (DC -= 16), 16711935 & CC && (DC -= 8), 252645135 & CC && (DC -= 4), 858993459 & CC && (DC -= 2), 1431655765 & CC && (DC -= 1), DC
    }
    DC.INT_BITS = 32, DC.INT_MAX = 2147483647, DC.INT_MIN = -1 << 31, DC.sign = function(CC) {
      return (CC > 0) - (CC < 0)
    }, DC.abs = function(CC) {
      var DC = CC >> 31;
      return (CC ^ DC) - DC
    }, DC.min = function(CC, DC) {
      return DC ^ (CC ^ DC) & -(CC < DC)
    }, DC.max = function(CC, DC) {
      return CC ^ (CC ^ DC) & -(CC < DC)
    }, DC.isPow2 = function(CC) {
      return !(CC & CC - 1) && !!CC
    }, DC.log2 = function(CC) {
      var DC, lC;
      return DC = (CC > 65535) << 4, DC |= lC = ((CC >>>= DC) > 255) << 3, DC |= lC = ((CC >>>= lC) > 15) << 2, (DC |= lC = ((CC >>>= lC) > 3) << 1) | (CC >>>= lC) >> 1
    }, DC.log10 = function(CC) {
      return CC >= 1e9 ? 9 : CC >= 1e8 ? 8 : CC >= 1e7 ? 7 : CC >= 1e6 ? 6 : CC >= 1e5 ? 5 : CC >= 1e4 ? 4 : CC >= 1e3 ? 3 : CC >= 100 ? 2 : CC >= 10 ? 1 : 0
    }, DC.popCount = function(CC) {
      return 16843009 * ((CC = (858993459 & (CC -= CC >>> 1 & 1431655765)) + (CC >>> 2 & 858993459)) + (CC >>> 4) & 252645135) >>> 24
    }, DC.countTrailingZeros = lC, DC.nextPow2 = function(CC) {
      return CC += 0 === CC, --CC, CC |= CC >>> 1, CC |= CC >>> 2, CC |= CC >>> 4, CC |= CC >>> 8, (CC |= CC >>> 16) + 1
    }, DC.prevPow2 = function(CC) {
      return CC |= CC >>> 1, CC |= CC >>> 2, CC |= CC >>> 4, CC |= CC >>> 8, (CC |= CC >>> 16) - (CC >>> 1)
    }, DC.parity = function(CC) {
      return CC ^= CC >>> 16, CC ^= CC >>> 8, CC ^= CC >>> 4, 27030 >>> (CC &= 15) & 1
    };
    var oC = new Array(256);
    ! function(CC) {
      for (var DC = 0; DC < 256; ++DC) {
        var lC = DC,
          oC = DC,
          aC = 7;
        for (lC >>>= 1; lC; lC >>>= 1) oC <<= 1, oC |= 1 & lC, --aC;
        CC[DC] = oC << aC & 255
      }
    }(oC), DC.reverse = function(CC) {
      return oC[255 & CC] << 24 | oC[CC >>> 8 & 255] << 16 | oC[CC >>> 16 & 255] << 8 | oC[CC >>> 24 & 255]
    }, DC.interleave2 = function(CC, DC) {
      return (CC = 1431655765 & ((CC = 858993459 & ((CC = 252645135 & ((CC = 16711935 & ((CC &= 65535) | CC << 8)) | CC << 4)) | CC << 2)) | CC << 1)) | (DC = 1431655765 & ((DC = 858993459 & ((DC = 252645135 & ((DC = 16711935 & ((DC &= 65535) | DC << 8)) | DC << 4)) | DC << 2)) | DC << 1)) << 1
    }, DC.deinterleave2 = function(CC, DC) {
      return (CC = 65535 & ((CC = 16711935 & ((CC = 252645135 & ((CC = 858993459 & ((CC = CC >>> DC & 1431655765) | CC >>> 1)) | CC >>> 2)) | CC >>> 4)) | CC >>> 16)) << 16 >> 16
    }, DC.interleave3 = function(CC, DC, lC) {
      return CC = 1227133513 & ((CC = 3272356035 & ((CC = 251719695 & ((CC = 4278190335 & ((CC &= 1023) | CC << 16)) | CC << 8)) | CC << 4)) | CC << 2), (CC |= (DC = 1227133513 & ((DC = 3272356035 & ((DC = 251719695 & ((DC = 4278190335 & ((DC &= 1023) | DC << 16)) | DC << 8)) | DC << 4)) | DC << 2)) << 1) | (lC = 1227133513 & ((lC = 3272356035 & ((lC = 251719695 & ((lC = 4278190335 & ((lC &= 1023) | lC << 16)) | lC << 8)) | lC << 4)) | lC << 2)) << 2
    }, DC.deinterleave3 = function(CC, DC) {
      return (CC = 1023 & ((CC = 4278190335 & ((CC = 251719695 & ((CC = 3272356035 & ((CC = CC >>> DC & 1227133513) | CC >>> 2)) | CC >>> 4)) | CC >>> 8)) | CC >>> 16)) << 22 >> 22
    }, DC.nextCombination = function(CC) {
      var DC = CC | CC - 1;
      return DC + 1 | (~DC & -~DC) - 1 >>> lC(CC) + 1
    }
  },
  40345: (CC, DC, lC) => {
    CC.exports = function(CC, DC, lC) {
      switch (arguments.length) {
        case 1:
          return oC = [], vC(aC = CC, aC, bC, !0), oC;
        case 2:
          return "function" === typeof DC ? vC(CC, CC, DC, !0) : function(CC, DC) {
            return oC = [], vC(CC, DC, bC, !1), oC
          }(CC, DC);
        case 3:
          return vC(CC, DC, lC, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var aC
    };
    var oC, aC = lC(40352),
      PC = lC(40375),
      AC = lC(40384);

    function KC(CC, DC) {
      for (var lC = 0; lC < CC; ++lC)
        if (!(DC[lC] <= DC[lC + CC])) return !0;
      return !1
    }

    function LC(CC, DC, lC, oC) {
      for (var aC = 0, PC = 0, AC = 0, LC = CC.length; AC < LC; ++AC) {
        var vC = CC[AC];
        if (!KC(DC, vC)) {
          for (var bC = 0; bC < 2 * DC; ++bC) lC[aC++] = vC[bC];
          oC[PC++] = AC
        }
      }
      return PC
    }

    function vC(CC, DC, lC, oC) {
      var KC = CC.length,
        vC = DC.length;
      if (!(KC <= 0 || vC <= 0)) {
        var bC = CC[0].length >>> 1;
        if (!(bC <= 0)) {
          var cC, hC = aC.mallocDouble(2 * bC * KC),
            kC = aC.mallocInt32(KC);
          if ((KC = LC(CC, bC, hC, kC)) > 0) {
            if (1 === bC && oC) PC.init(KC), cC = PC.sweepComplete(bC, lC, 0, KC, hC, kC, 0, KC, hC, kC);
            else {
              var QC = aC.mallocDouble(2 * bC * vC),
                rC = aC.mallocInt32(vC);
              (vC = LC(DC, bC, QC, rC)) > 0 && (PC.init(KC + vC), cC = 1 === bC ? PC.sweepBipartite(bC, lC, 0, KC, hC, kC, 0, vC, QC, rC) : AC(bC, lC, oC, KC, hC, kC, vC, QC, rC), aC.free(QC), aC.free(rC))
            }
            aC.free(hC), aC.free(kC)
          }
          return cC
        }
      }
    }

    function bC(CC, DC) {
      oC.push([CC, DC])
    }
  },
  40386: (CC, DC) => {
    var lC = "d",
      oC = "ax",
      aC = "fp",
      PC = "es",
      AC = "rs",
      KC = "re",
      LC = "rb",
      vC = "bs",
      bC = "be",
      cC = "bb",
      hC = [lC, oC, "vv", AC, KC, LC, "ri", vC, bC, cC, "bi"];

    function kC(CC) {
      var DC = "bruteForce" + (CC ? "Full" : "Partial"),
        oC = [],
        AC = hC.slice();
      CC || AC.splice(3, 0, aC);
      var KC = ["function " + DC + "(" + AC.join() + "){"];

      function LC(DC, aC) {
        var AC = function(CC, DC, oC) {
          var aC = "bruteForce" + (CC ? "Red" : "Blue") + (DC ? "Flip" : "") + (oC ? "Full" : ""),
            AC = ["function ", aC, "(", hC.join(), "){", "var ", PC, "=2*", lC, ";"],
            KC = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            LC = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (oC ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return CC ? AC.push(KC, "Q", ":", LC) : AC.push(LC, "Q", ":", KC), oC ? AC.push("if(y1<x0||x1<y0)continue;") : DC ? AC.push("if(y0<=x0||x1<y0)continue;") : AC.push("if(y0<x0||x1<y0)continue;"), AC.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), DC ? AC.push("yi,xi") : AC.push("xi,yi"), AC.push(");if(rv!==void 0)return rv;}}}"), {
            name: aC,
            code: AC.join("")
          }
        }(DC, aC, CC);
        oC.push(AC.code), KC.push("return " + AC.name + "(" + hC.join() + ");")
      }
      KC.push("if(re-rs>be-bs){"), CC ? (LC(!0, !1), KC.push("}else{"), LC(!1, !1)) : (KC.push("if(fp){"), LC(!0, !0), KC.push("}else{"), LC(!0, !1), KC.push("}}else{if(fp){"), LC(!1, !0), KC.push("}else{"), LC(!1, !1), KC.push("}")), KC.push("}}return " + DC);
      var vC = oC.join("") + KC.join("");
      return new Function(vC)()
    }
    DC.partial = kC(!1), DC.full = kC(!0)
  },
  40384: (CC, DC, lC) => {
    CC.exports = function(CC, DC, lC, PC, bC, BC, sC, ZC, UC) {
      ! function(CC, DC) {
        var lC = 8 * aC.log2(DC + 1) * (CC + 1) | 0,
          PC = aC.nextPow2(EC * lC);
        nC.length < PC && (oC.free(nC), nC = oC.mallocInt32(PC));
        var AC = aC.nextPow2(xC * lC);
        wC.length < AC && (oC.free(wC), wC = oC.mallocDouble(AC))
      }(CC, PC + sC);
      var TC, dC = 0,
        MC = 2 * CC;
      uC(dC++, 0, 0, PC, 0, sC, lC ? 16 : 0, -1 / 0, 1 / 0), lC || uC(dC++, 0, 0, sC, 0, PC, 1, -1 / 0, 1 / 0);
      for (; dC > 0;) {
        var IC = (dC -= 1) * EC,
          eC = nC[IC],
          qC = nC[IC + 1],
          tC = nC[IC + 2],
          FC = nC[IC + 3],
          JC = nC[IC + 4],
          OC = nC[IC + 5],
          VC = dC * xC,
          HC = wC[VC],
          WC = wC[VC + 1],
          mC = 1 & OC,
          fC = !!(16 & OC),
          GC = bC,
          gC = BC,
          zC = ZC,
          YC = UC;
        if (mC && (GC = ZC, gC = UC, zC = bC, YC = BC), !(2 & OC && qC >= (tC = yC(CC, eC, qC, tC, GC, gC, WC))) && !(4 & OC && (qC = iC(CC, eC, qC, tC, GC, gC, HC)) >= tC)) {
          var NC = tC - qC,
            pC = JC - FC;
          if (fC) {
            if (CC * NC * (NC + pC) < kC) {
              if (void 0 !== (TC = LC.scanComplete(CC, eC, DC, qC, tC, GC, gC, FC, JC, zC, YC))) return TC;
              continue
            }
          } else {
            if (CC * Math.min(NC, pC) < cC) {
              if (void 0 !== (TC = AC(CC, eC, DC, mC, qC, tC, GC, gC, FC, JC, zC, YC))) return TC;
              continue
            }
            if (CC * NC * pC < hC) {
              if (void 0 !== (TC = LC.scanBipartite(CC, eC, DC, mC, qC, tC, GC, gC, FC, JC, zC, YC))) return TC;
              continue
            }
          }
          var CD = QC(CC, eC, qC, tC, GC, gC, HC, WC);
          if (qC < CD)
            if (CC * (CD - qC) < cC) {
              if (void 0 !== (TC = KC(CC, eC + 1, DC, qC, CD, GC, gC, FC, JC, zC, YC))) return TC
            } else if (eC === CC - 2) {
            if (void 0 !== (TC = mC ? LC.sweepBipartite(CC, DC, FC, JC, zC, YC, qC, CD, GC, gC) : LC.sweepBipartite(CC, DC, qC, CD, GC, gC, FC, JC, zC, YC))) return TC
          } else uC(dC++, eC + 1, qC, CD, FC, JC, mC, -1 / 0, 1 / 0), uC(dC++, eC + 1, FC, JC, qC, CD, 1 ^ mC, -1 / 0, 1 / 0);
          if (CD < tC) {
            var DD = vC(CC, eC, FC, JC, zC, YC),
              lD = zC[MC * DD + eC],
              oD = rC(CC, eC, DD, JC, zC, YC, lD);
            if (oD < JC && uC(dC++, eC, CD, tC, oD, JC, (4 | mC) + (fC ? 16 : 0), lD, WC), FC < DD && uC(dC++, eC, CD, tC, FC, DD, (2 | mC) + (fC ? 16 : 0), HC, lD), DD + 1 === oD) {
              if (void 0 !== (TC = fC ? SC(CC, eC, DC, CD, tC, GC, gC, DD, zC, YC[DD]) : jC(CC, eC, DC, mC, CD, tC, GC, gC, DD, zC, YC[DD]))) return TC
            } else if (DD < oD) {
              var aD;
              if (fC) {
                if (CD < (aD = XC(CC, eC, CD, tC, GC, gC, lD))) {
                  var PD = rC(CC, eC, CD, aD, GC, gC, lD);
                  if (eC === CC - 2) {
                    if (CD < PD && void 0 !== (TC = LC.sweepComplete(CC, DC, CD, PD, GC, gC, DD, oD, zC, YC))) return TC;
                    if (PD < aD && void 0 !== (TC = LC.sweepBipartite(CC, DC, PD, aD, GC, gC, DD, oD, zC, YC))) return TC
                  } else CD < PD && uC(dC++, eC + 1, CD, PD, DD, oD, 16, -1 / 0, 1 / 0), PD < aD && (uC(dC++, eC + 1, PD, aD, DD, oD, 0, -1 / 0, 1 / 0), uC(dC++, eC + 1, DD, oD, PD, aD, 1, -1 / 0, 1 / 0))
                }
              } else CD < (aD = mC ? RC(CC, eC, CD, tC, GC, gC, lD) : XC(CC, eC, CD, tC, GC, gC, lD)) && (eC === CC - 2 ? TC = mC ? LC.sweepBipartite(CC, DC, DD, oD, zC, YC, CD, aD, GC, gC) : LC.sweepBipartite(CC, DC, CD, aD, GC, gC, DD, oD, zC, YC) : (uC(dC++, eC + 1, CD, aD, DD, oD, mC, -1 / 0, 1 / 0), uC(dC++, eC + 1, DD, oD, CD, aD, 1 ^ mC, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var oC = lC(40352),
      aC = lC(40359),
      PC = lC(40386),
      AC = PC.partial,
      KC = PC.full,
      LC = lC(40375),
      vC = lC(40393),
      bC = lC(40395),
      cC = 128,
      hC = 1 << 22,
      kC = 1 << 22,
      QC = bC("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      rC = bC("lo===p0", ["p0"]),
      yC = bC("lo<p0", ["p0"]),
      iC = bC("hi<=p0", ["p0"]),
      XC = bC("lo<=p0&&p0<=hi", ["p0"]),
      RC = bC("lo<p0&&p0<=hi", ["p0"]),
      EC = 6,
      xC = 2,
      nC = oC.mallocInt32(1024),
      wC = oC.mallocDouble(1024);

    function uC(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
      var vC = EC * CC;
      nC[vC] = DC, nC[vC + 1] = lC, nC[vC + 2] = oC, nC[vC + 3] = aC, nC[vC + 4] = PC, nC[vC + 5] = AC;
      var bC = xC * CC;
      wC[bC] = KC, wC[bC + 1] = LC
    }

    function jC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
      var cC = 2 * CC,
        hC = LC * cC,
        kC = vC[hC + DC];
      CC: for (var QC = aC, rC = aC * cC; QC < PC; ++QC, rC += cC) {
        var yC = AC[rC + DC],
          iC = AC[rC + DC + CC];
        if (!(kC < yC || iC < kC) && (!oC || kC !== yC)) {
          for (var XC, RC = KC[QC], EC = DC + 1; EC < CC; ++EC) {
            yC = AC[rC + EC], iC = AC[rC + EC + CC];
            var xC = vC[hC + EC],
              nC = vC[hC + EC + CC];
            if (iC < xC || nC < yC) continue CC
          }
          if (void 0 !== (XC = oC ? lC(bC, RC) : lC(RC, bC))) return XC
        }
      }
    }

    function SC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
      var bC = 2 * CC,
        cC = KC * bC,
        hC = LC[cC + DC];
      CC: for (var kC = oC, QC = oC * bC; kC < aC; ++kC, QC += bC) {
        var rC = AC[kC];
        if (rC !== vC) {
          var yC = PC[QC + DC],
            iC = PC[QC + DC + CC];
          if (!(hC < yC || iC < hC)) {
            for (var XC = DC + 1; XC < CC; ++XC) {
              yC = PC[QC + XC], iC = PC[QC + XC + CC];
              var RC = LC[cC + XC],
                EC = LC[cC + XC + CC];
              if (iC < RC || EC < yC) continue CC
            }
            var xC = lC(rC, vC);
            if (void 0 !== xC) return xC
          }
        }
      }
    }
  },
  40393: (CC, DC, lC) => {
    CC.exports = function(CC, DC, lC, AC, KC, LC) {
      if (AC <= lC + 1) return lC;
      var vC = lC,
        bC = AC,
        cC = AC + lC >>> 1,
        hC = 2 * CC,
        kC = cC,
        QC = KC[hC * cC + DC];
      for (; vC < bC;) {
        if (bC - vC < aC) {
          PC(CC, DC, vC, bC, KC, LC), QC = KC[hC * cC + DC];
          break
        }
        var rC = bC - vC,
          yC = Math.random() * rC + vC | 0,
          iC = KC[hC * yC + DC],
          XC = Math.random() * rC + vC | 0,
          RC = KC[hC * XC + DC],
          EC = Math.random() * rC + vC | 0,
          xC = KC[hC * EC + DC];
        iC <= RC ? xC >= RC ? (kC = XC, QC = RC) : iC >= xC ? (kC = yC, QC = iC) : (kC = EC, QC = xC) : RC >= xC ? (kC = XC, QC = RC) : xC >= iC ? (kC = yC, QC = iC) : (kC = EC, QC = xC);
        for (var nC = hC * (bC - 1), wC = hC * kC, uC = 0; uC < hC; ++uC, ++nC, ++wC) {
          var jC = KC[nC];
          KC[nC] = KC[wC], KC[wC] = jC
        }
        var SC = LC[bC - 1];
        LC[bC - 1] = LC[kC], LC[kC] = SC;
        for (nC = hC * (bC - 1), wC = hC * (kC = oC(CC, DC, vC, bC - 1, KC, LC, QC)), uC = 0; uC < hC; ++uC, ++nC, ++wC) {
          jC = KC[nC];
          KC[nC] = KC[wC], KC[wC] = jC
        }
        SC = LC[bC - 1];
        if (LC[bC - 1] = LC[kC], LC[kC] = SC, cC < kC) {
          for (bC = kC - 1; vC < bC && KC[hC * (bC - 1) + DC] === QC;) bC -= 1;
          bC += 1
        } else {
          if (!(kC < cC)) break;
          for (vC = kC + 1; vC < bC && KC[hC * vC + DC] === QC;) vC += 1
        }
      }
      return oC(CC, DC, lC, cC, KC, LC, KC[hC * cC + DC])
    };
    var oC = lC(40395)("lo<p0", ["p0"]),
      aC = 8;

    function PC(CC, DC, lC, oC, aC, PC) {
      for (var AC = 2 * CC, KC = AC * (lC + 1) + DC, LC = lC + 1; LC < oC; ++LC, KC += AC)
        for (var vC = aC[KC], bC = LC, cC = AC * (LC - 1); bC > lC && aC[cC + DC] > vC; --bC, cC -= AC) {
          for (var hC = cC, kC = cC + AC, QC = 0; QC < AC; ++QC, ++hC, ++kC) {
            var rC = aC[hC];
            aC[hC] = aC[kC], aC[kC] = rC
          }
          var yC = PC[bC];
          PC[bC] = PC[bC - 1], PC[bC - 1] = yC
        }
    }
  },
  40395: CC => {
    CC.exports = function(CC, lC) {
      var oC = "abcdef".split("").concat(lC),
        aC = [];
      CC.indexOf("lo") >= 0 && aC.push("lo=e[k+n]");
      CC.indexOf("hi") >= 0 && aC.push("hi=e[k+o]");
      return oC.push(DC.replace("_", aC.join()).replace("$", CC)), Function.apply(void 0, oC)
    };
    var DC = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  40377: CC => {
    CC.exports = function(CC, oC) {
      oC <= 4 * DC ? lC(0, oC - 1, CC) : vC(0, oC - 1, CC)
    };
    var DC = 32;

    function lC(CC, DC, lC) {
      for (var oC = 2 * (CC + 1), aC = CC + 1; aC <= DC; ++aC) {
        for (var PC = lC[oC++], AC = lC[oC++], KC = aC, LC = oC - 2; KC-- > CC;) {
          var vC = lC[LC - 2],
            bC = lC[LC - 1];
          if (vC < PC) break;
          if (vC === PC && bC < AC) break;
          lC[LC] = vC, lC[LC + 1] = bC, LC -= 2
        }
        lC[LC] = PC, lC[LC + 1] = AC
      }
    }

    function oC(CC, DC, lC) {
      DC *= 2;
      var oC = lC[CC *= 2],
        aC = lC[CC + 1];
      lC[CC] = lC[DC], lC[CC + 1] = lC[DC + 1], lC[DC] = oC, lC[DC + 1] = aC
    }

    function aC(CC, DC, lC) {
      DC *= 2, lC[CC *= 2] = lC[DC], lC[CC + 1] = lC[DC + 1]
    }

    function PC(CC, DC, lC, oC) {
      DC *= 2, lC *= 2;
      var aC = oC[CC *= 2],
        PC = oC[CC + 1];
      oC[CC] = oC[DC], oC[CC + 1] = oC[DC + 1], oC[DC] = oC[lC], oC[DC + 1] = oC[lC + 1], oC[lC] = aC, oC[lC + 1] = PC
    }

    function AC(CC, DC, lC, oC, aC) {
      DC *= 2, aC[CC *= 2] = aC[DC], aC[DC] = lC, aC[CC + 1] = aC[DC + 1], aC[DC + 1] = oC
    }

    function KC(CC, DC, lC) {
      DC *= 2;
      var oC = lC[CC *= 2],
        aC = lC[DC];
      return !(oC < aC) && (oC !== aC || lC[CC + 1] > lC[DC + 1])
    }

    function LC(CC, DC, lC, oC) {
      var aC = oC[CC *= 2];
      return aC < DC || aC === DC && oC[CC + 1] < lC
    }

    function vC(CC, bC, cC) {
      var hC = (bC - CC + 1) / 6 | 0,
        kC = CC + hC,
        QC = bC - hC,
        rC = CC + bC >> 1,
        yC = rC - hC,
        iC = rC + hC,
        XC = kC,
        RC = yC,
        EC = rC,
        xC = iC,
        nC = QC,
        wC = CC + 1,
        uC = bC - 1,
        jC = 0;
      KC(XC, RC, cC) && (jC = XC, XC = RC, RC = jC), KC(xC, nC, cC) && (jC = xC, xC = nC, nC = jC), KC(XC, EC, cC) && (jC = XC, XC = EC, EC = jC), KC(RC, EC, cC) && (jC = RC, RC = EC, EC = jC), KC(XC, xC, cC) && (jC = XC, XC = xC, xC = jC), KC(EC, xC, cC) && (jC = EC, EC = xC, xC = jC), KC(RC, nC, cC) && (jC = RC, RC = nC, nC = jC), KC(RC, EC, cC) && (jC = RC, RC = EC, EC = jC), KC(xC, nC, cC) && (jC = xC, xC = nC, nC = jC);
      for (var SC = cC[2 * RC], BC = cC[2 * RC + 1], sC = cC[2 * xC], ZC = cC[2 * xC + 1], UC = 2 * XC, TC = 2 * EC, dC = 2 * nC, MC = 2 * kC, IC = 2 * rC, eC = 2 * QC, qC = 0; qC < 2; ++qC) {
        var tC = cC[UC + qC],
          FC = cC[TC + qC],
          JC = cC[dC + qC];
        cC[MC + qC] = tC, cC[IC + qC] = FC, cC[eC + qC] = JC
      }
      aC(yC, CC, cC), aC(iC, bC, cC);
      for (var OC = wC; OC <= uC; ++OC)
        if (LC(OC, SC, BC, cC)) OC !== wC && oC(OC, wC, cC), ++wC;
        else if (!LC(OC, sC, ZC, cC))
        for (;;) {
          if (LC(uC, sC, ZC, cC)) {
            LC(uC, SC, BC, cC) ? (PC(OC, wC, uC, cC), ++wC, --uC) : (oC(OC, uC, cC), --uC);
            break
          }
          if (--uC < OC) break
        }
      AC(CC, wC - 1, SC, BC, cC), AC(bC, uC + 1, sC, ZC, cC), wC - 2 - CC <= DC ? lC(CC, wC - 2, cC) : vC(CC, wC - 2, cC), bC - (uC + 2) <= DC ? lC(uC + 2, bC, cC) : vC(uC + 2, bC, cC), uC - wC <= DC ? lC(wC, uC, cC) : vC(wC, uC, cC)
    }
  },
  40375: (CC, DC, lC) => {
    CC.exports = {
      init: function(CC) {
        var DC = aC.nextPow2(CC);
        LC.length < DC && (oC.free(LC), LC = oC.mallocInt32(DC));
        vC.length < DC && (oC.free(vC), vC = oC.mallocInt32(DC));
        bC.length < DC && (oC.free(bC), bC = oC.mallocInt32(DC));
        cC.length < DC && (oC.free(cC), cC = oC.mallocInt32(DC));
        hC.length < DC && (oC.free(hC), hC = oC.mallocInt32(DC));
        kC.length < DC && (oC.free(kC), kC = oC.mallocInt32(DC));
        var lC = 8 * DC;
        QC.length < lC && (oC.free(QC), QC = oC.mallocDouble(lC))
      },
      sweepBipartite: function(CC, DC, lC, oC, aC, KC, hC, kC, iC, XC) {
        for (var RC = 0, EC = 2 * CC, xC = CC - 1, nC = EC - 1, wC = lC; wC < oC; ++wC) {
          var uC = KC[wC],
            jC = EC * wC;
          QC[RC++] = aC[jC + xC], QC[RC++] = -(uC + 1), QC[RC++] = aC[jC + nC], QC[RC++] = uC
        }
        for (wC = hC; wC < kC; ++wC) {
          uC = XC[wC] + AC;
          var SC = EC * wC;
          QC[RC++] = iC[SC + xC], QC[RC++] = -uC, QC[RC++] = iC[SC + nC], QC[RC++] = uC
        }
        var BC = RC >>> 1;
        PC(QC, BC);
        var sC = 0,
          ZC = 0;
        for (wC = 0; wC < BC; ++wC) {
          var UC = 0 | QC[2 * wC + 1];
          if (UC >= AC) rC(bC, cC, ZC--, UC = UC - AC | 0);
          else if (UC >= 0) rC(LC, vC, sC--, UC);
          else if (UC <= -AC) {
            UC = -UC - AC | 0;
            for (var TC = 0; TC < sC; ++TC) {
              if (void 0 !== (dC = DC(LC[TC], UC))) return dC
            }
            yC(bC, cC, ZC++, UC)
          } else {
            UC = -UC - 1 | 0;
            for (TC = 0; TC < ZC; ++TC) {
              var dC;
              if (void 0 !== (dC = DC(UC, bC[TC]))) return dC
            }
            yC(LC, vC, sC++, UC)
          }
        }
      },
      sweepComplete: function(CC, DC, lC, oC, aC, AC, KC, iC, XC, RC) {
        for (var EC = 0, xC = 2 * CC, nC = CC - 1, wC = xC - 1, uC = lC; uC < oC; ++uC) {
          var jC = AC[uC] + 1 << 1,
            SC = xC * uC;
          QC[EC++] = aC[SC + nC], QC[EC++] = -jC, QC[EC++] = aC[SC + wC], QC[EC++] = jC
        }
        for (uC = KC; uC < iC; ++uC) {
          jC = RC[uC] + 1 << 1;
          var BC = xC * uC;
          QC[EC++] = XC[BC + nC], QC[EC++] = 1 | -jC, QC[EC++] = XC[BC + wC], QC[EC++] = 1 | jC
        }
        var sC = EC >>> 1;
        PC(QC, sC);
        var ZC = 0,
          UC = 0,
          TC = 0;
        for (uC = 0; uC < sC; ++uC) {
          var dC = 0 | QC[2 * uC + 1],
            MC = 1 & dC;
          if (uC < sC - 1 && dC >> 1 === QC[2 * uC + 3] >> 1 && (MC = 2, uC += 1), dC < 0) {
            for (var IC = -(dC >> 1) - 1, eC = 0; eC < TC; ++eC) {
              if (void 0 !== (qC = DC(hC[eC], IC))) return qC
            }
            if (0 !== MC)
              for (eC = 0; eC < ZC; ++eC) {
                if (void 0 !== (qC = DC(LC[eC], IC))) return qC
              }
            if (1 !== MC)
              for (eC = 0; eC < UC; ++eC) {
                var qC;
                if (void 0 !== (qC = DC(bC[eC], IC))) return qC
              }
            0 === MC ? yC(LC, vC, ZC++, IC) : 1 === MC ? yC(bC, cC, UC++, IC) : 2 === MC && yC(hC, kC, TC++, IC)
          } else {
            IC = (dC >> 1) - 1;
            0 === MC ? rC(LC, vC, ZC--, IC) : 1 === MC ? rC(bC, cC, UC--, IC) : 2 === MC && rC(hC, kC, TC--, IC)
          }
        }
      },
      scanBipartite: function(CC, DC, lC, oC, aC, KC, bC, cC, hC, kC, iC, XC) {
        var RC = 0,
          EC = 2 * CC,
          xC = DC,
          nC = DC + CC,
          wC = 1,
          uC = 1;
        oC ? uC = AC : wC = AC;
        for (var jC = aC; jC < KC; ++jC) {
          var SC = jC + wC,
            BC = EC * jC;
          QC[RC++] = bC[BC + xC], QC[RC++] = -SC, QC[RC++] = bC[BC + nC], QC[RC++] = SC
        }
        for (jC = hC; jC < kC; ++jC) {
          SC = jC + uC;
          var sC = EC * jC;
          QC[RC++] = iC[sC + xC], QC[RC++] = -SC
        }
        var ZC = RC >>> 1;
        PC(QC, ZC);
        var UC = 0;
        for (jC = 0; jC < ZC; ++jC) {
          var TC = 0 | QC[2 * jC + 1];
          if (TC < 0) {
            var dC = !1;
            if ((SC = -TC) >= AC ? (dC = !oC, SC -= AC) : (dC = !!oC, SC -= 1), dC) yC(LC, vC, UC++, SC);
            else {
              var MC = XC[SC],
                IC = EC * SC,
                eC = iC[IC + DC + 1],
                qC = iC[IC + DC + 1 + CC];
              CC: for (var tC = 0; tC < UC; ++tC) {
                var FC = LC[tC],
                  JC = EC * FC;
                if (!(qC < bC[JC + DC + 1] || bC[JC + DC + 1 + CC] < eC)) {
                  for (var OC = DC + 2; OC < CC; ++OC)
                    if (iC[IC + OC + CC] < bC[JC + OC] || bC[JC + OC + CC] < iC[IC + OC]) continue CC;
                  var VC, HC = cC[FC];
                  if (void 0 !== (VC = oC ? lC(MC, HC) : lC(HC, MC))) return VC
                }
              }
            }
          } else rC(LC, vC, UC--, TC - wC)
        }
      },
      scanComplete: function(CC, DC, lC, oC, aC, KC, vC, bC, cC, hC, kC) {
        for (var rC = 0, yC = 2 * CC, iC = DC, XC = DC + CC, RC = oC; RC < aC; ++RC) {
          var EC = RC + AC,
            xC = yC * RC;
          QC[rC++] = KC[xC + iC], QC[rC++] = -EC, QC[rC++] = KC[xC + XC], QC[rC++] = EC
        }
        for (RC = bC; RC < cC; ++RC) {
          EC = RC + 1;
          var nC = yC * RC;
          QC[rC++] = hC[nC + iC], QC[rC++] = -EC
        }
        var wC = rC >>> 1;
        PC(QC, wC);
        var uC = 0;
        for (RC = 0; RC < wC; ++RC) {
          var jC = 0 | QC[2 * RC + 1];
          if (jC < 0) {
            if ((EC = -jC) >= AC) LC[uC++] = EC - AC;
            else {
              var SC = kC[EC -= 1],
                BC = yC * EC,
                sC = hC[BC + DC + 1],
                ZC = hC[BC + DC + 1 + CC];
              CC: for (var UC = 0; UC < uC; ++UC) {
                var TC = LC[UC],
                  dC = vC[TC];
                if (dC === SC) break;
                var MC = yC * TC;
                if (!(ZC < KC[MC + DC + 1] || KC[MC + DC + 1 + CC] < sC)) {
                  for (var IC = DC + 2; IC < CC; ++IC)
                    if (hC[BC + IC + CC] < KC[MC + IC] || KC[MC + IC + CC] < hC[BC + IC]) continue CC;
                  var eC = lC(dC, SC);
                  if (void 0 !== eC) return eC
                }
              }
            }
          } else {
            for (EC = jC - AC, UC = uC - 1; UC >= 0; --UC)
              if (LC[UC] === EC) {
                for (IC = UC + 1; IC < uC; ++IC) LC[IC - 1] = LC[IC];
                break
              }-- uC
          }
        }
      }
    };
    var oC = lC(40352),
      aC = lC(40359),
      PC = lC(40377),
      AC = 1 << 28,
      KC = 1024,
      LC = oC.mallocInt32(KC),
      vC = oC.mallocInt32(KC),
      bC = oC.mallocInt32(KC),
      cC = oC.mallocInt32(KC),
      hC = oC.mallocInt32(KC),
      kC = oC.mallocInt32(KC),
      QC = oC.mallocDouble(8192);

    function rC(CC, DC, lC, oC) {
      var aC = DC[oC],
        PC = CC[lC - 1];
      CC[aC] = PC, DC[PC] = aC
    }

    function yC(CC, DC, lC, oC) {
      CC[lC] = oC, DC[oC] = lC
    }
  },
  40364: CC => {
    function DC(CC, lC, oC) {
      var aC = 0 | CC[oC];
      if (aC <= 0) return [];
      var PC, AC = new Array(aC);
      if (oC === CC.length - 1)
        for (PC = 0; PC < aC; ++PC) AC[PC] = lC;
      else
        for (PC = 0; PC < aC; ++PC) AC[PC] = DC(CC, lC, oC + 1);
      return AC
    }
    CC.exports = function(CC, lC) {
      switch ("undefined" === typeof lC && (lC = 0), typeof CC) {
        case "number":
          if (CC > 0) return function(CC, DC) {
            var lC, oC;
            for (lC = new Array(CC), oC = 0; oC < CC; ++oC) lC[oC] = DC;
            return lC
          }(0 | CC, lC);
          break;
        case "object":
          if ("number" === typeof CC.length) return DC(CC, lC, 0)
      }
      return []
    }
  },
  40310: (CC, DC, lC) => {
    CC.exports = function() {
      var CC = this;
      this.components = {}, this.comps = this.components;
      var DC = this.components,
        lC = 1,
        aC = {},
        PC = [],
        AC = [],
        KC = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function LC(CC, lC) {
        var oC = DC[lC],
          PC = aC[lC],
          AC = PC.hash[CC];
        AC && (PC.remove(CC), oC.VJ && (oC.multi ? (AC.forEach((DC => {
          DC && oC.VJ(CC, DC)
        })), AC.length = 0) : oC.VJ(CC, AC)), KC.removals.push(PC), vC())
      }

      function vC() {
        KC.timeout || (KC.timeout = !0, setTimeout(bC, 1))
      }

      function bC() {
        KC.timeout = !1, cC()
      }

      function cC() {
        KC.multiComps.length && function(CC) {
          for (var DC = 0; DC < CC.length; DC++) {
            var {
              entID: lC,
              data: oC
            } = CC[DC], aC = oC.hash[lC];
            if (aC) {
              for (var PC = 0; PC < aC.length; PC++) aC[PC] || (aC.splice(PC, 1), PC--);
              0 === aC.length && (oC.remove(lC), KC.removals.push(oC))
            }
          }
          CC.length = 0
        }(KC.multiComps), KC.removals.length && function(CC) {
          for (var DC = 0; DC < CC.length; DC++) {
            CC[DC].flush()
          }
          CC.length = 0
        }(KC.removals)
      }
      this.wr = aC, this._systems = PC, this._renderSystems = AC, this.L_ = function(DC) {
        var oC = lC++;
        return Array.isArray(DC) && DC.forEach((DC => CC.IH(oC, DC))), oC
      }, this.deleteEntity = function(DC) {
        return Object.keys(aC).forEach((CC => {
          aC[CC].hash[DC] && LC(DC, CC)
        })), CC
      }, this.noC = function(CC) {
        if (!CC) throw new Error("Missing component definition");
        var lC = CC.name;
        if (!lC) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof lC) throw new Error("Component name must be a string.");
        if ("" === lC) throw new Error("Component name must be a non-empty string.");
        if (aC[lC]) throw new Error(`Component ${lC} already exists.`);
        var KC = {};
        return KC.name = lC, KC.multi = !!CC.multi, KC.order = isNaN(CC.order) ? 99 : CC.order, KC.stateConstructor = CC.stateConstructor || null, KC.state = CC.state || {}, KC.bZ = CC.bZ || null, KC.VJ = CC.VJ || null, KC.system = CC.system || null, KC.xZ = CC.xZ || null, DC[lC] = KC, aC[lC] = new oC, aC[lC]._pendingMultiCleanup = !1, aC[lC]._multiCleanupIDs = KC.multi ? [] : null, KC.system && (PC.push(lC), PC.sort(((CC, lC) => DC[CC].order - DC[lC].order))), KC.xZ && (AC.push(lC), AC.sort(((CC, lC) => DC[CC].order - DC[lC].order))), lC
      }, this.overwriteComponent = function(CC, lC) {
        var oC = DC[CC];
        if (!oC) throw new Error(`Unknown component: ${CC}`);
        if (!lC) throw new Error("Missing component definition");
        if (oC.name !== lC.name) throw new Error("Overwriting component must use the same name property.");
        var KC = {};
        KC.name = CC, KC.multi = !!lC.multi, KC.order = isNaN(lC.order) ? 99 : lC.order, KC.state = lC.state || {}, KC.bZ = lC.bZ || null, KC.VJ = lC.VJ || null, KC.system = lC.system || null, KC.xZ = lC.xZ || null, DC[CC] = KC, aC[CC]._pendingMultiCleanup = !1, aC[CC]._multiCleanupIDs = KC.multi ? [] : null;
        var LC = PC.indexOf(CC);
        KC.system && LC < 0 && PC.push(CC), !KC.system && LC >= 0 && PC.splice(LC, 1), PC.sort(((CC, lC) => DC[CC].order - DC[lC].order));
        var vC = AC.indexOf(CC);
        KC.xZ && vC < 0 && AC.push(CC), !KC.xZ && vC >= 0 && AC.splice(vC, 1), AC.sort(((CC, lC) => DC[CC].order - DC[lC].order));
        var bC = KC.state;
        return this.ZH(CC).forEach((CC => {
          for (var DC in bC) DC in CC || (CC[DC] = bC[DC]);
          KC.bZ && KC.bZ(CC.UH, CC)
        })), CC
      }, this.deleteComponent = function(lC) {
        var oC = aC[lC];
        if (!oC) throw new Error(`Unknown component: ${lC}`);
        oC.flush(), oC.list.forEach((CC => {
          CC && LC(CC.UH || CC[0].UH, lC)
        }));
        var KC = PC.indexOf(lC),
          vC = AC.indexOf(lC);
        return KC > -1 && PC.splice(KC, 1), vC > -1 && AC.splice(vC, 1), aC[lC].dispose(), delete aC[lC], delete DC[lC], CC
      }, this.IH = function(CC, lC, oC) {
        var PC, AC = DC[lC],
          KC = aC[lC];
        if (!KC) throw new Error(`Unknown component: ${lC}.`);
        if (KC.hash[CC] && !AC.multi) throw new Error(`Entity ${CC} already has component: ${lC}.`);
        if (AC.stateConstructor) {
          if (!(PC = new AC.stateConstructor).hasOwnProperty("UH")) throw new Error(`Component ${AC.name} stateConstructor type does not have property __id`);
          Object.assign(PC, AC.state, oC)
        } else PC = {
          UH: CC,
          ...AC.state,
          ...oC
        };
        if (PC.UH = CC, AC.multi) {
          var LC = KC.hash[CC];
          LC || (LC = [], KC.add(CC, LC)), LC.push(PC)
        } else KC.add(CC, PC);
        return AC.bZ && AC.bZ(CC, PC), this
      }, this.xlC = function(CC, DC) {
        var lC = aC[DC];
        if (!lC) throw new Error(`Unknown component: ${DC}.`);
        return !!lC.hash[CC]
      }, this.WH = function(DC, lC) {
        if (!aC[lC]) throw new Error(`Unknown component: ${lC}.`);
        return LC(DC, lC), CC
      }, this.getState = function(CC, DC) {
        var lC = aC[DC];
        if (!lC) throw new Error(`Unknown component: ${DC}.`);
        return lC.hash[CC]
      }, this.ZH = function(CC) {
        var DC = aC[CC];
        if (!DC) throw new Error(`Unknown component: ${CC}.`);
        return cC(), DC.list
      }, this.loC = function(CC) {
        if (!aC[CC]) throw new Error(`Unknown component: ${CC}.`);
        var DC = aC[CC].hash;
        return CC => DC[CC]
      }, this.LoC = function(CC) {
        if (!aC[CC]) throw new Error(`Unknown component: ${CC}.`);
        var DC = aC[CC].hash;
        return CC => !!DC[CC]
      }, this.jc = function(lC) {
        cC();
        for (var oC = 0; oC < PC.length; oC++) {
          var AC = PC[oC],
            KC = DC[AC],
            LC = aC[AC];
          KC.system(lC, LC.list), cC()
        }
        return CC
      }, this.render = function(lC) {
        cC();
        for (var oC = 0; oC < AC.length; oC++) {
          var PC = AC[oC],
            KC = DC[PC],
            LC = aC[PC];
          KC.xZ(lC, LC.list), cC()
        }
        return CC
      }, this.removeMultiComponent = function(lC, oC, PC) {
        var AC = DC[oC],
          LC = aC[oC];
        if (!LC) throw new Error(`Unknown component: ${oC}.`);
        if (!AC.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(CC, DC, lC, oC) {
          var aC = lC.hash[CC];
          if (aC) {
            var PC = aC[oC];
            PC && (aC[oC] = null, DC.VJ && DC.VJ(CC, PC), KC.multiComps.push({
              entID: CC,
              data: lC
            }), vC())
          }
        }(lC, AC, LC, PC), CC
      }
    };
    var oC = lC(40315)
  },
  40315: CC => {
    function DC(CC, DC) {
      var lC = CC._map[DC];
      if (delete CC.hash[DC], delete CC._map[DC], lC === CC.list.length - 1) CC.list.pop(), CC._idList.pop();
      else {
        var oC = CC.list.pop();
        CC.list[lC] = oC;
        var aC = CC._idList.pop();
        CC._idList[lC] = aC, CC._map[aC] = lC
      }
    }
    CC.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(CC, DC) {
        if ("number" === typeof this._map[CC]) {
          var lC = this._map[CC];
          this.hash[CC] = DC, this.list[lC] = DC, this._idList[lC] = CC
        } else this._map[CC] = this.list.length, this.hash[CC] = DC, this.list.push(DC), this._idList.push(CC)
      }
      remove(CC) {
        var DC = this._map[CC];
        this.hash[CC] = null, this.list[DC] = null, this._pendingRemovals.push(CC)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var CC = 0; CC < this._pendingRemovals.length; CC++) {
          var lC = this._pendingRemovals[CC];
          null === this.hash[lC] && DC(this, lC)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  40136: (CC, DC, lC) => {
    CC = lC.nmd(CC);
    var oC = "__lodash_hash_undefined__",
      aC = 9007199254740991,
      PC = "[object Arguments]",
      AC = "[object Boolean]",
      KC = "[object Date]",
      LC = "[object Function]",
      vC = "[object GeneratorFunction]",
      bC = "[object Map]",
      cC = "[object Number]",
      hC = "[object Object]",
      kC = "[object Promise]",
      QC = "[object RegExp]",
      rC = "[object Set]",
      yC = "[object String]",
      iC = "[object Symbol]",
      XC = "[object WeakMap]",
      RC = "[object ArrayBuffer]",
      EC = "[object DataView]",
      xC = "[object Float32Array]",
      nC = "[object Float64Array]",
      wC = "[object Int8Array]",
      uC = "[object Int16Array]",
      jC = "[object Int32Array]",
      SC = "[object Uint8Array]",
      BC = "[object Uint8ClampedArray]",
      sC = "[object Uint16Array]",
      ZC = "[object Uint32Array]",
      UC = /\w*$/,
      TC = /^\[object .+?Constructor\]$/,
      dC = /^(?:0|[1-9]\d*)$/,
      MC = {};
    MC[PC] = MC["[object Array]"] = MC[RC] = MC[EC] = MC[AC] = MC[KC] = MC[xC] = MC[nC] = MC[wC] = MC[uC] = MC[jC] = MC[bC] = MC[cC] = MC[hC] = MC[QC] = MC[rC] = MC[yC] = MC[iC] = MC[SC] = MC[BC] = MC[sC] = MC[ZC] = !0, MC["[object Error]"] = MC[LC] = MC[XC] = !1;
    var IC = "object" == typeof lC.g && lC.g && lC.g.Object === Object && lC.g,
      eC = "object" == typeof self && self && self.Object === Object && self,
      qC = IC || eC || Function("return this")(),
      tC = DC && !DC.nodeType && DC,
      FC = tC && CC && !CC.nodeType && CC,
      JC = FC && FC.exports === tC;

    function OC(CC, DC) {
      return CC.set(DC[0], DC[1]), CC
    }

    function VC(CC, DC) {
      return CC.add(DC), CC
    }

    function HC(CC, DC, lC, oC) {
      var aC = -1,
        PC = CC ? CC.length : 0;
      for (oC && PC && (lC = CC[++aC]); ++aC < PC;) lC = DC(lC, CC[aC], aC, CC);
      return lC
    }

    function WC(CC) {
      var DC = !1;
      if (null != CC && "function" != typeof CC.toString) try {
        DC = !!(CC + "")
      } catch (lC) {}
      return DC
    }

    function mC(CC) {
      var DC = -1,
        lC = Array(CC.size);
      return CC.forEach((function(CC, oC) {
        lC[++DC] = [oC, CC]
      })), lC
    }

    function fC(CC, DC) {
      return function(lC) {
        return CC(DC(lC))
      }
    }

    function GC(CC) {
      var DC = -1,
        lC = Array(CC.size);
      return CC.forEach((function(CC) {
        lC[++DC] = CC
      })), lC
    }
    var gC = Array.prototype,
      zC = Function.prototype,
      YC = Object.prototype,
      NC = qC["__core-js_shared__"],
      pC = function() {
        var CC = /[^.]+$/.exec(NC && NC.keys && NC.keys.IE_PROTO || "");
        return CC ? "Symbol(src)_1." + CC : ""
      }(),
      CD = zC.toString,
      DD = YC.hasOwnProperty,
      lD = YC.toString,
      oD = RegExp("^" + CD.call(DD).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      aD = JC ? qC.Yb : void 0,
      PD = qC.Symbol,
      AD = qC.Uint8Array,
      KD = fC(Object.getPrototypeOf, Object),
      LD = Object.create,
      vD = YC.propertyIsEnumerable,
      bD = gC.splice,
      cD = Object.getOwnPropertySymbols,
      hD = aD ? aD.isBuffer : void 0,
      kD = fC(Object.keys, Object),
      QD = JD(qC, "DataView"),
      rD = JD(qC, "Map"),
      yD = JD(qC, "Promise"),
      iD = JD(qC, "Set"),
      XD = JD(qC, "WeakMap"),
      RD = JD(Object, "create"),
      ED = mD(QD),
      xD = mD(rD),
      nD = mD(yD),
      wD = mD(iD),
      uD = mD(XD),
      jD = PD ? PD.prototype : void 0,
      SD = jD ? jD.valueOf : void 0;

    function BD(CC) {
      var DC = -1,
        lC = CC ? CC.length : 0;
      for (this.clear(); ++DC < lC;) {
        var oC = CC[DC];
        this.set(oC[0], oC[1])
      }
    }

    function sD(CC) {
      var DC = -1,
        lC = CC ? CC.length : 0;
      for (this.clear(); ++DC < lC;) {
        var oC = CC[DC];
        this.set(oC[0], oC[1])
      }
    }

    function ZD(CC) {
      var DC = -1,
        lC = CC ? CC.length : 0;
      for (this.clear(); ++DC < lC;) {
        var oC = CC[DC];
        this.set(oC[0], oC[1])
      }
    }

    function UD(CC) {
      this.__data__ = new sD(CC)
    }

    function TD(CC, DC) {
      var lC = GD(CC) || function(CC) {
          return function(CC) {
            return function(CC) {
              return !!CC && "object" == typeof CC
            }(CC) && gD(CC)
          }(CC) && DD.call(CC, "callee") && (!vD.call(CC, "callee") || lD.call(CC) == PC)
        }(CC) ? function(CC, DC) {
          for (var lC = -1, oC = Array(CC); ++lC < CC;) oC[lC] = DC(lC);
          return oC
        }(CC.length, String) : [],
        oC = lC.length,
        aC = !!oC;
      for (var AC in CC) !DC && !DD.call(CC, AC) || aC && ("length" == AC || HD(AC, oC)) || lC.push(AC);
      return lC
    }

    function dD(CC, DC, lC) {
      var oC = CC[DC];
      DD.call(CC, DC) && fD(oC, lC) && (void 0 !== lC || DC in CC) || (CC[DC] = lC)
    }

    function MD(CC, DC) {
      for (var lC = CC.length; lC--;)
        if (fD(CC[lC][0], DC)) return lC;
      return -1
    }

    function ID(CC, DC, lC, oC, aC, kC, XC) {
      var TC;
      if (oC && (TC = kC ? oC(CC, aC, kC, XC) : oC(CC)), void 0 !== TC) return TC;
      if (!ND(CC)) return CC;
      var dC = GD(CC);
      if (dC) {
        if (TC = function(CC) {
            var DC = CC.length,
              lC = CC.constructor(DC);
            DC && "string" == typeof CC[0] && DD.call(CC, "index") && (lC.index = CC.index, lC.input = CC.input);
            return lC
          }(CC), !DC) return function(CC, DC) {
          var lC = -1,
            oC = CC.length;
          DC || (DC = Array(oC));
          for (; ++lC < oC;) DC[lC] = CC[lC];
          return DC
        }(CC, TC)
      } else {
        var IC = VD(CC),
          eC = IC == LC || IC == vC;
        if (zD(CC)) return function(CC, DC) {
          if (DC) return CC.slice();
          var lC = new CC.constructor(CC.length);
          return CC.copy(lC), lC
        }(CC, DC);
        if (IC == hC || IC == PC || eC && !kC) {
          if (WC(CC)) return kC ? CC : {};
          if (TC = function(CC) {
              return "function" != typeof CC.constructor || WD(CC) ? {} : (DC = KD(CC), ND(DC) ? LD(DC) : {});
              var DC
            }(eC ? {} : CC), !DC) return function(CC, DC) {
            return tD(CC, OD(CC), DC)
          }(CC, function(CC, DC) {
            return CC && tD(DC, pD(DC), CC)
          }(TC, CC))
        } else {
          if (!MC[IC]) return kC ? CC : {};
          TC = function(CC, DC, lC, oC) {
            var aC = CC.constructor;
            switch (DC) {
              case RC:
                return qD(CC);
              case AC:
              case KC:
                return new aC(+CC);
              case EC:
                return function(CC, DC) {
                  var lC = DC ? qD(CC.buffer) : CC.buffer;
                  return new CC.constructor(lC, CC.byteOffset, CC.byteLength)
                }(CC, oC);
              case xC:
              case nC:
              case wC:
              case uC:
              case jC:
              case SC:
              case BC:
              case sC:
              case ZC:
                return function(CC, DC) {
                  var lC = DC ? qD(CC.buffer) : CC.buffer;
                  return new CC.constructor(lC, CC.byteOffset, CC.length)
                }(CC, oC);
              case bC:
                return function(CC, DC, lC) {
                  var oC = DC ? lC(mC(CC), !0) : mC(CC);
                  return HC(oC, OC, new CC.constructor)
                }(CC, oC, lC);
              case cC:
              case yC:
                return new aC(CC);
              case QC:
                return function(CC) {
                  var DC = new CC.constructor(CC.source, UC.exec(CC));
                  return DC.lastIndex = CC.lastIndex, DC
                }(CC);
              case rC:
                return function(CC, DC, lC) {
                  var oC = DC ? lC(GC(CC), !0) : GC(CC);
                  return HC(oC, VC, new CC.constructor)
                }(CC, oC, lC);
              case iC:
                return PC = CC, SD ? Object(SD.call(PC)) : {}
            }
            var PC
          }(CC, IC, ID, DC)
        }
      }
      XC || (XC = new UD);
      var qC = XC.get(CC);
      if (qC) return qC;
      if (XC.set(CC, TC), !dC) var tC = lC ? function(CC) {
        return function(CC, DC, lC) {
          var oC = DC(CC);
          return GD(CC) ? oC : function(CC, DC) {
            for (var lC = -1, oC = DC.length, aC = CC.length; ++lC < oC;) CC[aC + lC] = DC[lC];
            return CC
          }(oC, lC(CC))
        }(CC, pD, OD)
      }(CC) : pD(CC);
      return function(CC, DC) {
        for (var lC = -1, oC = CC ? CC.length : 0; ++lC < oC && !1 !== DC(CC[lC], lC, CC););
      }(tC || CC, (function(aC, PC) {
        tC && (aC = CC[PC = aC]), dD(TC, PC, ID(aC, DC, lC, oC, PC, CC, XC))
      })), TC
    }

    function eD(CC) {
      return !(!ND(CC) || (DC = CC, pC && pC in DC)) && (YD(CC) || WC(CC) ? oD : TC).test(mD(CC));
      var DC
    }

    function qD(CC) {
      var DC = new CC.constructor(CC.byteLength);
      return new AD(DC).set(new AD(CC)), DC
    }

    function tD(CC, DC, lC, oC) {
      lC || (lC = {});
      for (var aC = -1, PC = DC.length; ++aC < PC;) {
        var AC = DC[aC],
          KC = oC ? oC(lC[AC], CC[AC], AC, lC, CC) : void 0;
        dD(lC, AC, void 0 === KC ? CC[AC] : KC)
      }
      return lC
    }

    function FD(CC, DC) {
      var lC = CC.__data__;
      return function(CC) {
        var DC = typeof CC;
        return "string" == DC || "number" == DC || "symbol" == DC || "boolean" == DC ? "__proto__" !== CC : null === CC
      }(DC) ? lC["string" == typeof DC ? "string" : "hash"] : lC.map
    }

    function JD(CC, DC) {
      var lC = function(CC, DC) {
        return null == CC ? void 0 : CC[DC]
      }(CC, DC);
      return eD(lC) ? lC : void 0
    }
    BD.prototype.clear = function() {
      this.__data__ = RD ? RD(null) : {}
    }, BD.prototype.delete = function(CC) {
      return this.has(CC) && delete this.__data__[CC]
    }, BD.prototype.get = function(CC) {
      var DC = this.__data__;
      if (RD) {
        var lC = DC[CC];
        return lC === oC ? void 0 : lC
      }
      return DD.call(DC, CC) ? DC[CC] : void 0
    }, BD.prototype.has = function(CC) {
      var DC = this.__data__;
      return RD ? void 0 !== DC[CC] : DD.call(DC, CC)
    }, BD.prototype.set = function(CC, DC) {
      return this.__data__[CC] = RD && void 0 === DC ? oC : DC, this
    }, sD.prototype.clear = function() {
      this.__data__ = []
    }, sD.prototype.delete = function(CC) {
      var DC = this.__data__,
        lC = MD(DC, CC);
      return !(lC < 0) && (lC == DC.length - 1 ? DC.pop() : bD.call(DC, lC, 1), !0)
    }, sD.prototype.get = function(CC) {
      var DC = this.__data__,
        lC = MD(DC, CC);
      return lC < 0 ? void 0 : DC[lC][1]
    }, sD.prototype.has = function(CC) {
      return MD(this.__data__, CC) > -1
    }, sD.prototype.set = function(CC, DC) {
      var lC = this.__data__,
        oC = MD(lC, CC);
      return oC < 0 ? lC.push([CC, DC]) : lC[oC][1] = DC, this
    }, ZD.prototype.clear = function() {
      this.__data__ = {
        hash: new BD,
        map: new(rD || sD),
        string: new BD
      }
    }, ZD.prototype.delete = function(CC) {
      return FD(this, CC).delete(CC)
    }, ZD.prototype.get = function(CC) {
      return FD(this, CC).get(CC)
    }, ZD.prototype.has = function(CC) {
      return FD(this, CC).has(CC)
    }, ZD.prototype.set = function(CC, DC) {
      return FD(this, CC).set(CC, DC), this
    }, UD.prototype.clear = function() {
      this.__data__ = new sD
    }, UD.prototype.delete = function(CC) {
      return this.__data__.delete(CC)
    }, UD.prototype.get = function(CC) {
      return this.__data__.get(CC)
    }, UD.prototype.has = function(CC) {
      return this.__data__.has(CC)
    }, UD.prototype.set = function(CC, DC) {
      var lC = this.__data__;
      if (lC instanceof sD) {
        var oC = lC.__data__;
        if (!rD || oC.length < 199) return oC.push([CC, DC]), this;
        lC = this.__data__ = new ZD(oC)
      }
      return lC.set(CC, DC), this
    };
    var OD = cD ? fC(cD, Object) : function() {
        return []
      },
      VD = function(CC) {
        return lD.call(CC)
      };

    function HD(CC, DC) {
      return !!(DC = null == DC ? aC : DC) && ("number" == typeof CC || dC.test(CC)) && CC > -1 && CC % 1 == 0 && CC < DC
    }

    function WD(CC) {
      var DC = CC && CC.constructor;
      return CC === ("function" == typeof DC && DC.prototype || YC)
    }

    function mD(CC) {
      if (null != CC) {
        try {
          return CD.call(CC)
        } catch (DC) {}
        try {
          return CC + ""
        } catch (DC) {}
      }
      return ""
    }

    function fD(CC, DC) {
      return CC === DC || CC !== CC && DC !== DC
    }(QD && VD(new QD(new ArrayBuffer(1))) != EC || rD && VD(new rD) != bC || yD && VD(yD.resolve()) != kC || iD && VD(new iD) != rC || XD && VD(new XD) != XC) && (VD = function(CC) {
      var DC = lD.call(CC),
        lC = DC == hC ? CC.constructor : void 0,
        oC = lC ? mD(lC) : void 0;
      if (oC) switch (oC) {
        case ED:
          return EC;
        case xD:
          return bC;
        case nD:
          return kC;
        case wD:
          return rC;
        case uD:
          return XC
      }
      return DC
    });
    var GD = Array.isArray;

    function gD(CC) {
      return null != CC && function(CC) {
        return "number" == typeof CC && CC > -1 && CC % 1 == 0 && CC <= aC
      }(CC.length) && !YD(CC)
    }
    var zD = hD || function() {
      return !1
    };

    function YD(CC) {
      var DC = ND(CC) ? lD.call(CC) : "";
      return DC == LC || DC == vC
    }

    function ND(CC) {
      var DC = typeof CC;
      return !!CC && ("object" == DC || "function" == DC)
    }

    function pD(CC) {
      return gD(CC) ? TD(CC) : function(CC) {
        if (!WD(CC)) return kD(CC);
        var DC = [];
        for (var lC in Object(CC)) DD.call(CC, lC) && "constructor" != lC && DC.push(lC);
        return DC
      }(CC)
    }
    CC.exports = function(CC) {
      return ID(CC, !0, !0)
    }
  },
  40521: CC => {
    function DC(CC, DC, lC) {
      for (var oC = CC.length, aC = -1 / 0, PC = 1 / 0, AC = 0; AC < oC; AC++) {
        var KC = (lC[0][AC] - CC[AC]) / DC[AC],
          LC = (lC[1][AC] - CC[AC]) / DC[AC];
        if (KC > LC) {
          var vC = KC;
          KC = LC, LC = vC
        }
        if (LC < aC || KC > PC) return 1 / 0;
        KC > aC && (aC = KC), LC < PC && (PC = LC)
      }
      return aC > PC ? 1 / 0 : aC
    }
    CC.exports = function(CC, lC, oC, aC) {
      var PC = DC(lC, oC, aC);
      if (PC === 1 / 0) CC = null;
      else {
        CC = CC || [];
        for (var AC = 0; AC < lC.length; AC++) CC[AC] = lC[AC] + oC[AC] * PC
      }
      return CC
    }, CC.exports.distance = DC
  },
  39807: (CC, DC, lC) => {
    var oC = lC(39813);

    function aC(CC) {
      for (var DC, lC, aC = 0, PC = CC.length, AC = 0; AC < CC.length;) {
        for (DC = CC[AC], lC = 0; AC < PC && CC[AC] === DC;) ++AC, ++lC;
        aC += oC.log2(lC) / 7 | 0, aC += oC.log2(DC >>> 0) / 7 | 0, aC += 2
      }
      return aC
    }
    DC.size = aC, DC.encode = function(CC, DC) {
      DC || (DC = new Uint8Array(aC(CC)));
      for (var lC, oC, PC = 0, AC = DC.length, KC = 0; KC < CC.length;) {
        for (lC = CC[KC], oC = 0; KC < CC.length && CC[KC] === lC;) ++KC, ++oC;
        for (; PC < AC && oC >= 128;) DC[PC++] = 128 + (127 & oC), oC >>>= 7;
        if (PC >= AC) throw new Error("RLE buffer overflow");
        for (DC[PC++] = oC, lC >>>= 0; PC < AC && lC >= 128;) DC[PC++] = 128 + (127 & lC), lC >>>= 7;
        if (PC >= AC) throw new Error("RLE buffer overflow");
        DC[PC++] = lC
      }
      return DC
    }, DC.decode = function(CC, DC) {
      for (var lC, oC, aC, PC, AC = DC.length, KC = CC.length, LC = 0, vC = 0; vC < KC;) {
        for (lC = 0, oC = 0; vC < KC && CC[vC] >= 128;) lC += (127 & CC[vC++]) << oC, oC += 7;
        if (lC += CC[vC++] << oC, vC >= KC) throw new Error("RLE buffer underrun");
        if (LC + lC > AC) throw new Error("Chunk buffer overflow");
        for (aC = 0, oC = 0; vC < KC && CC[vC] >= 128;) aC += (127 & CC[vC++]) << oC, oC += 7;
        if (vC >= KC) throw new Error("RLE buffer underrun");
        for (aC += CC[vC++] << oC, PC = 0; PC < lC; ++PC) DC[LC++] = aC
      }
      return DC
    }
  },
  39813: (CC, DC) => {
    function lC(CC) {
      var DC = 32;
      return (CC &= -CC) && DC--, 65535 & CC && (DC -= 16), 16711935 & CC && (DC -= 8), 252645135 & CC && (DC -= 4), 858993459 & CC && (DC -= 2), 1431655765 & CC && (DC -= 1), DC
    }
    DC.INT_BITS = 32, DC.INT_MAX = 2147483647, DC.INT_MIN = -1 << 31, DC.sign = function(CC) {
      return (CC > 0) - (CC < 0)
    }, DC.abs = function(CC) {
      var DC = CC >> 31;
      return (CC ^ DC) - DC
    }, DC.min = function(CC, DC) {
      return DC ^ (CC ^ DC) & -(CC < DC)
    }, DC.max = function(CC, DC) {
      return CC ^ (CC ^ DC) & -(CC < DC)
    }, DC.isPow2 = function(CC) {
      return !(CC & CC - 1) && !!CC
    }, DC.log2 = function(CC) {
      var DC, lC;
      return DC = (CC > 65535) << 4, DC |= lC = ((CC >>>= DC) > 255) << 3, DC |= lC = ((CC >>>= lC) > 15) << 2, (DC |= lC = ((CC >>>= lC) > 3) << 1) | (CC >>>= lC) >> 1
    }, DC.log10 = function(CC) {
      return CC >= 1e9 ? 9 : CC >= 1e8 ? 8 : CC >= 1e7 ? 7 : CC >= 1e6 ? 6 : CC >= 1e5 ? 5 : CC >= 1e4 ? 4 : CC >= 1e3 ? 3 : CC >= 100 ? 2 : CC >= 10 ? 1 : 0
    }, DC.popCount = function(CC) {
      return 16843009 * ((CC = (858993459 & (CC -= CC >>> 1 & 1431655765)) + (CC >>> 2 & 858993459)) + (CC >>> 4) & 252645135) >>> 24
    }, DC.countTrailingZeros = lC, DC.nextPow2 = function(CC) {
      return CC += 0 === CC, --CC, CC |= CC >>> 1, CC |= CC >>> 2, CC |= CC >>> 4, CC |= CC >>> 8, (CC |= CC >>> 16) + 1
    }, DC.prevPow2 = function(CC) {
      return CC |= CC >>> 1, CC |= CC >>> 2, CC |= CC >>> 4, CC |= CC >>> 8, (CC |= CC >>> 16) - (CC >>> 1)
    }, DC.parity = function(CC) {
      return CC ^= CC >>> 16, CC ^= CC >>> 8, CC ^= CC >>> 4, 27030 >>> (CC &= 15) & 1
    };
    var oC = new Array(256);
    ! function(CC) {
      for (var DC = 0; DC < 256; ++DC) {
        var lC = DC,
          oC = DC,
          aC = 7;
        for (lC >>>= 1; lC; lC >>>= 1) oC <<= 1, oC |= 1 & lC, --aC;
        CC[DC] = oC << aC & 255
      }
    }(oC), DC.reverse = function(CC) {
      return oC[255 & CC] << 24 | oC[CC >>> 8 & 255] << 16 | oC[CC >>> 16 & 255] << 8 | oC[CC >>> 24 & 255]
    }, DC.interleave2 = function(CC, DC) {
      return (CC = 1431655765 & ((CC = 858993459 & ((CC = 252645135 & ((CC = 16711935 & ((CC &= 65535) | CC << 8)) | CC << 4)) | CC << 2)) | CC << 1)) | (DC = 1431655765 & ((DC = 858993459 & ((DC = 252645135 & ((DC = 16711935 & ((DC &= 65535) | DC << 8)) | DC << 4)) | DC << 2)) | DC << 1)) << 1
    }, DC.deinterleave2 = function(CC, DC) {
      return (CC = 65535 & ((CC = 16711935 & ((CC = 252645135 & ((CC = 858993459 & ((CC = CC >>> DC & 1431655765) | CC >>> 1)) | CC >>> 2)) | CC >>> 4)) | CC >>> 16)) << 16 >> 16
    }, DC.interleave3 = function(CC, DC, lC) {
      return CC = 1227133513 & ((CC = 3272356035 & ((CC = 251719695 & ((CC = 4278190335 & ((CC &= 1023) | CC << 16)) | CC << 8)) | CC << 4)) | CC << 2), (CC |= (DC = 1227133513 & ((DC = 3272356035 & ((DC = 251719695 & ((DC = 4278190335 & ((DC &= 1023) | DC << 16)) | DC << 8)) | DC << 4)) | DC << 2)) << 1) | (lC = 1227133513 & ((lC = 3272356035 & ((lC = 251719695 & ((lC = 4278190335 & ((lC &= 1023) | lC << 16)) | lC << 8)) | lC << 4)) | lC << 2)) << 2
    }, DC.deinterleave3 = function(CC, DC) {
      return (CC = 1023 & ((CC = 4278190335 & ((CC = 251719695 & ((CC = 3272356035 & ((CC = CC >>> DC & 1227133513) | CC >>> 2)) | CC >>> 4)) | CC >>> 8)) | CC >>> 16)) << 22 >> 22
    }, DC.nextCombination = function(CC) {
      var DC = CC | CC - 1;
      return DC + 1 | (~DC & -~DC) - 1 >>> lC(CC) + 1
    }
  },
  39266: (CC, DC, lC) => {
    lC.d(DC, {
      Color3: () => oC.e,
      e: () => oC.f
    });
    var oC = lC(39268);
    (0, oC.g)()
  },
  39847: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(39854);
    class aC {
      static GetPlanes(CC) {
        const DC = [];
        for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
        return aC.GetPlanesToRef(CC, DC), DC
      }
      static GetNearPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
      }
      static GetFarPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
      }
      static GetLeftPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
      }
      static GetRightPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[0], DC.normal.y = lC[7] - lC[4], DC.normal.z = lC[11] - lC[8], DC.d = lC[15] - lC[12], DC.normalize()
      }
      static GetTopPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[1], DC.normal.y = lC[7] - lC[5], DC.normal.z = lC[11] - lC[9], DC.d = lC[15] - lC[13], DC.normalize()
      }
      static GetBottomPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[1], DC.normal.y = lC[7] + lC[5], DC.normal.z = lC[11] + lC[9], DC.d = lC[15] + lC[13], DC.normalize()
      }
      static GetPlanesToRef(CC, DC) {
        aC.GetNearPlaneToRef(CC, DC[0]), aC.GetFarPlaneToRef(CC, DC[1]), aC.GetLeftPlaneToRef(CC, DC[2]), aC.GetRightPlaneToRef(CC, DC[3]), aC.GetTopPlaneToRef(CC, DC[4]), aC.GetBottomPlaneToRef(CC, DC[5])
      }
      static IsPointInFrustum(CC, DC) {
        for (let lC = 0; lC < 6; lC++)
          if (DC[lC].dotCoordinate(CC) < 0) return !1;
        return !0
      }
    }
  },
  39854: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(39144);
    class aC {
      constructor(CC, DC, lC, aC) {
        this.normal = new oC.k(CC, DC, lC), this.d = aC
      }
      OaC() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let CC = this.normal.getHashCode();
        return CC = 397 * CC ^ this.d, CC
      }
      normalize() {
        const CC = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let DC = 0;
        return 0 !== CC && (DC = 1 / CC), this.normal.x *= DC, this.normal.y *= DC, this.normal.z *= DC, this.d *= DC, this
      }
      transform(CC) {
        const DC = aC._TmpMatrix;
        CC.invertToRef(DC);
        const lC = DC.m,
          oC = this.normal.x,
          PC = this.normal.y,
          AC = this.normal.z,
          KC = this.d,
          LC = oC * lC[0] + PC * lC[1] + AC * lC[2] + KC * lC[3],
          vC = oC * lC[4] + PC * lC[5] + AC * lC[6] + KC * lC[7],
          bC = oC * lC[8] + PC * lC[9] + AC * lC[10] + KC * lC[11],
          cC = oC * lC[12] + PC * lC[13] + AC * lC[14] + KC * lC[15];
        return new aC(LC, vC, bC, cC)
      }
      dotCoordinate(CC) {
        return this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z + this.d
      }
      copyFromPoints(CC, DC, lC) {
        const oC = DC.x - CC.x,
          aC = DC.y - CC.y,
          PC = DC.z - CC.z,
          AC = lC.x - CC.x,
          KC = lC.y - CC.y,
          LC = lC.z - CC.z,
          vC = aC * LC - PC * KC,
          bC = PC * AC - oC * LC,
          cC = oC * KC - aC * AC,
          hC = Math.sqrt(vC * vC + bC * bC + cC * cC);
        let kC;
        return kC = 0 !== hC ? 1 / hC : 0, this.normal.x = vC * kC, this.normal.y = bC * kC, this.normal.z = cC * kC, this.d = -(this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z), this
      }
      isFrontFacingTo(CC, DC) {
        return oC.k.Dot(this.normal, CC) <= DC
      }
      signedDistanceTo(CC) {
        return oC.k.Dot(CC, this.normal) + this.d
      }
      static FromArray(CC) {
        return new aC(CC[0], CC[1], CC[2], CC[3])
      }
      static FromPoints(CC, DC, lC) {
        const oC = new aC(0, 0, 0, 0);
        return oC.copyFromPoints(CC, DC, lC), oC
      }
      static FromPositionAndNormal(CC, DC) {
        const lC = new aC(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(CC, DC, lC)
      }
      static FromPositionAndNormalToRef(CC, DC, lC) {
        return lC.normal.mF(DC), lC.normal.normalize(), lC.d = -CC.dot(lC.normal), lC
      }
      static SignedDistanceToPlaneFromPositionAndNormal(CC, DC, lC) {
        const aC = -(DC.x * CC.x + DC.y * CC.y + DC.z * CC.z);
        return oC.k.Dot(lC, DC) + aC
      }
    }
    aC._TmpMatrix = oC.d.Identity()
  },
  39136: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      Matrix: () => oC.d,
      Quaternion: () => oC.e,
      RegisterMathVector: () => oC.f,
      TmpVectors: () => oC.g,
      Vector2: () => oC.i,
      tQ: () => oC.k,
      Vector4: () => oC.l
    });
    var oC = lC(39144);
    (0, oC.f)()
  },
  40182: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC {
      constructor(CC, DC, lC, oC) {
        this.x = CC, this.y = DC, this.width = lC, this.height = oC
      }
      toGlobal(CC, DC) {
        return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
      }
      toGlobalToRef(CC, DC, lC) {
        return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
      }
      clone() {
        return new oC(this.x, this.y, this.width, this.height)
      }
    }
  },
  40003: (CC, DC, lC) => {
    function oC() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
        const DC = 16 * Math.random() | 0;
        return ("x" === CC ? DC : 3 & DC | 8).toString(16)
      }))
    }
    lC.d(DC, {
      e: () => oC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);