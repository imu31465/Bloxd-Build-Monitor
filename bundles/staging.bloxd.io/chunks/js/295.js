/*! For license information please see i61msn.295.18eb3e7e.chunk.js.LICENSE.txt */
export const id = 295;
export const ids = [295, 302];
export const modules = {
  42228: PP => {
    PP.exports = function(PP) {
      return null != PP && null != PP.constructor && "function" === typeof PP.constructor.isBuffer && PP.constructor.isBuffer(PP)
    }
  },
  42213: (PP, JP, RP) => {
    var AP = RP(42216),
      fP = RP(42224),
      sP = RP(42228);
    RP.g.__TYPEDARRAY_POOL || (RP.g.__TYPEDARRAY_POOL = {
      UINT8: fP([32, 0]),
      UINT16: fP([32, 0]),
      UINT32: fP([32, 0]),
      INT8: fP([32, 0]),
      INT16: fP([32, 0]),
      INT32: fP([32, 0]),
      FLOAT: fP([32, 0]),
      DOUBLE: fP([32, 0]),
      DATA: fP([32, 0]),
      UINT8C: fP([32, 0]),
      BUFFER: fP([32, 0])
    });
    var SP = "undefined" !== typeof Uint8ClampedArray,
      GP = RP.g.__TYPEDARRAY_POOL;
    GP.UINT8C || (GP.UINT8C = fP([32, 0])), GP.BUFFER || (GP.BUFFER = fP([32, 0]));
    var lP = GP.DATA,
      wP = GP.BUFFER;

    function IP(PP) {
      if (PP) {
        var JP = PP.length || PP.byteLength,
          RP = AP.log2(JP);
        lP[RP].push(PP)
      }
    }

    function gP(PP) {
      PP = AP.nextPow2(PP);
      var JP = AP.log2(PP),
        RP = lP[JP];
      return RP.length > 0 ? RP.pop() : new ArrayBuffer(PP)
    }

    function jP(PP) {
      return new Uint8Array(gP(PP), 0, PP)
    }

    function vP(PP) {
      return new Uint16Array(gP(2 * PP), 0, PP)
    }

    function yP(PP) {
      return new Uint32Array(gP(4 * PP), 0, PP)
    }

    function zP(PP) {
      return new Int8Array(gP(PP), 0, PP)
    }

    function pP(PP) {
      return new Int16Array(gP(2 * PP), 0, PP)
    }

    function xP(PP) {
      return new Int32Array(gP(4 * PP), 0, PP)
    }

    function LP(PP) {
      return new Float32Array(gP(4 * PP), 0, PP)
    }

    function HP(PP) {
      return new Float64Array(gP(8 * PP), 0, PP)
    }

    function ZP(PP) {
      return SP ? new Uint8ClampedArray(gP(PP), 0, PP) : jP(PP)
    }

    function nP(PP) {
      return new DataView(gP(PP), 0, PP)
    }
    JP.free = function(PP) {
      if (sP(PP)) wP[AP.log2(PP.length)].push(PP);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(PP) && (PP = PP.buffer), !PP) return;
        var JP = PP.length || PP.byteLength,
          RP = 0 | AP.log2(JP);
        lP[RP].push(PP)
      }
    }, JP.freeUint8 = JP.freeUint16 = JP.freeUint32 = JP.freeInt8 = JP.freeInt16 = JP.freeInt32 = JP.freeFloat32 = JP.freeFloat = JP.freeFloat64 = JP.freeDouble = JP.freeUint8Clamped = JP.freeDataView = function(PP) {
      IP(PP.buffer)
    }, JP.freeArrayBuffer = IP, JP.freeBuffer = function(PP) {
      wP[AP.log2(PP.length)].push(PP)
    }, JP.malloc = function(PP, JP) {
      if (void 0 === JP || "arraybuffer" === JP) return gP(PP);
      switch (JP) {
        case "uint8":
          return jP(PP);
        case "uint16":
          return vP(PP);
        case "uint32":
          return yP(PP);
        case "int8":
          return zP(PP);
        case "int16":
          return pP(PP);
        case "int32":
          return xP(PP);
        case "float":
        case "float32":
          return LP(PP);
        case "double":
        case "float64":
          return HP(PP);
        case "uint8_clamped":
          return ZP(PP);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return nP(PP);
        default:
          return null
      }
      return null
    }, JP.mallocArrayBuffer = gP, JP.mallocUint8 = jP, JP.mallocUint16 = vP, JP.mallocUint32 = yP, JP.mallocInt8 = zP, JP.mallocInt16 = pP, JP.mallocInt32 = xP, JP.mallocFloat32 = JP.mallocFloat = LP, JP.mallocFloat64 = JP.mallocDouble = HP, JP.mallocUint8Clamped = ZP, JP.mallocDataView = nP, JP.clearCache = function() {
      for (var PP = 0; PP < 32; ++PP) GP.UINT8[PP].length = 0, GP.UINT16[PP].length = 0, GP.UINT32[PP].length = 0, GP.INT8[PP].length = 0, GP.INT16[PP].length = 0, GP.INT32[PP].length = 0, GP.FLOAT[PP].length = 0, GP.DOUBLE[PP].length = 0, GP.UINT8C[PP].length = 0, lP[PP].length = 0, wP[PP].length = 0
    }
  },
  42216: (PP, JP) => {
    function RP(PP) {
      var JP = 32;
      return (PP &= -PP) && JP--, 65535 & PP && (JP -= 16), 16711935 & PP && (JP -= 8), 252645135 & PP && (JP -= 4), 858993459 & PP && (JP -= 2), 1431655765 & PP && (JP -= 1), JP
    }
    JP.INT_BITS = 32, JP.INT_MAX = 2147483647, JP.INT_MIN = -1 << 31, JP.sign = function(PP) {
      return (PP > 0) - (PP < 0)
    }, JP.abs = function(PP) {
      var JP = PP >> 31;
      return (PP ^ JP) - JP
    }, JP.min = function(PP, JP) {
      return JP ^ (PP ^ JP) & -(PP < JP)
    }, JP.max = function(PP, JP) {
      return PP ^ (PP ^ JP) & -(PP < JP)
    }, JP.isPow2 = function(PP) {
      return !(PP & PP - 1) && !!PP
    }, JP.log2 = function(PP) {
      var JP, RP;
      return JP = (PP > 65535) << 4, JP |= RP = ((PP >>>= JP) > 255) << 3, JP |= RP = ((PP >>>= RP) > 15) << 2, (JP |= RP = ((PP >>>= RP) > 3) << 1) | (PP >>>= RP) >> 1
    }, JP.log10 = function(PP) {
      return PP >= 1e9 ? 9 : PP >= 1e8 ? 8 : PP >= 1e7 ? 7 : PP >= 1e6 ? 6 : PP >= 1e5 ? 5 : PP >= 1e4 ? 4 : PP >= 1e3 ? 3 : PP >= 100 ? 2 : PP >= 10 ? 1 : 0
    }, JP.popCount = function(PP) {
      return 16843009 * ((PP = (858993459 & (PP -= PP >>> 1 & 1431655765)) + (PP >>> 2 & 858993459)) + (PP >>> 4) & 252645135) >>> 24
    }, JP.countTrailingZeros = RP, JP.nextPow2 = function(PP) {
      return PP += 0 === PP, --PP, PP |= PP >>> 1, PP |= PP >>> 2, PP |= PP >>> 4, PP |= PP >>> 8, (PP |= PP >>> 16) + 1
    }, JP.prevPow2 = function(PP) {
      return PP |= PP >>> 1, PP |= PP >>> 2, PP |= PP >>> 4, PP |= PP >>> 8, (PP |= PP >>> 16) - (PP >>> 1)
    }, JP.parity = function(PP) {
      return PP ^= PP >>> 16, PP ^= PP >>> 8, PP ^= PP >>> 4, 27030 >>> (PP &= 15) & 1
    };
    var AP = new Array(256);
    ! function(PP) {
      for (var JP = 0; JP < 256; ++JP) {
        var RP = JP,
          AP = JP,
          fP = 7;
        for (RP >>>= 1; RP; RP >>>= 1) AP <<= 1, AP |= 1 & RP, --fP;
        PP[JP] = AP << fP & 255
      }
    }(AP), JP.reverse = function(PP) {
      return AP[255 & PP] << 24 | AP[PP >>> 8 & 255] << 16 | AP[PP >>> 16 & 255] << 8 | AP[PP >>> 24 & 255]
    }, JP.interleave2 = function(PP, JP) {
      return (PP = 1431655765 & ((PP = 858993459 & ((PP = 252645135 & ((PP = 16711935 & ((PP &= 65535) | PP << 8)) | PP << 4)) | PP << 2)) | PP << 1)) | (JP = 1431655765 & ((JP = 858993459 & ((JP = 252645135 & ((JP = 16711935 & ((JP &= 65535) | JP << 8)) | JP << 4)) | JP << 2)) | JP << 1)) << 1
    }, JP.deinterleave2 = function(PP, JP) {
      return (PP = 65535 & ((PP = 16711935 & ((PP = 252645135 & ((PP = 858993459 & ((PP = PP >>> JP & 1431655765) | PP >>> 1)) | PP >>> 2)) | PP >>> 4)) | PP >>> 16)) << 16 >> 16
    }, JP.interleave3 = function(PP, JP, RP) {
      return PP = 1227133513 & ((PP = 3272356035 & ((PP = 251719695 & ((PP = 4278190335 & ((PP &= 1023) | PP << 16)) | PP << 8)) | PP << 4)) | PP << 2), (PP |= (JP = 1227133513 & ((JP = 3272356035 & ((JP = 251719695 & ((JP = 4278190335 & ((JP &= 1023) | JP << 16)) | JP << 8)) | JP << 4)) | JP << 2)) << 1) | (RP = 1227133513 & ((RP = 3272356035 & ((RP = 251719695 & ((RP = 4278190335 & ((RP &= 1023) | RP << 16)) | RP << 8)) | RP << 4)) | RP << 2)) << 2
    }, JP.deinterleave3 = function(PP, JP) {
      return (PP = 1023 & ((PP = 4278190335 & ((PP = 251719695 & ((PP = 3272356035 & ((PP = PP >>> JP & 1227133513) | PP >>> 2)) | PP >>> 4)) | PP >>> 8)) | PP >>> 16)) << 22 >> 22
    }, JP.nextCombination = function(PP) {
      var JP = PP | PP - 1;
      return JP + 1 | (~JP & -~JP) - 1 >>> RP(PP) + 1
    }
  },
  42209: (PP, JP, RP) => {
    PP.exports = function(PP, JP, RP) {
      switch (arguments.length) {
        case 1:
          return AP = [], wP(fP = PP, fP, IP, !0), AP;
        case 2:
          return "function" === typeof JP ? wP(PP, PP, JP, !0) : function(PP, JP) {
            return AP = [], wP(PP, JP, IP, !1), AP
          }(PP, JP);
        case 3:
          return wP(PP, JP, RP, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var fP
    };
    var AP, fP = RP(42213),
      sP = RP(42230),
      SP = RP(42242);

    function GP(PP, JP) {
      for (var RP = 0; RP < PP; ++RP)
        if (!(JP[RP] <= JP[RP + PP])) return !0;
      return !1
    }

    function lP(PP, JP, RP, AP) {
      for (var fP = 0, sP = 0, SP = 0, lP = PP.length; SP < lP; ++SP) {
        var wP = PP[SP];
        if (!GP(JP, wP)) {
          for (var IP = 0; IP < 2 * JP; ++IP) RP[fP++] = wP[IP];
          AP[sP++] = SP
        }
      }
      return sP
    }

    function wP(PP, JP, RP, AP) {
      var GP = PP.length,
        wP = JP.length;
      if (!(GP <= 0 || wP <= 0)) {
        var IP = PP[0].length >>> 1;
        if (!(IP <= 0)) {
          var gP, jP = fP.mallocDouble(2 * IP * GP),
            vP = fP.mallocInt32(GP);
          if ((GP = lP(PP, IP, jP, vP)) > 0) {
            if (1 === IP && AP) sP.init(GP), gP = sP.sweepComplete(IP, RP, 0, GP, jP, vP, 0, GP, jP, vP);
            else {
              var yP = fP.mallocDouble(2 * IP * wP),
                zP = fP.mallocInt32(wP);
              (wP = lP(JP, IP, yP, zP)) > 0 && (sP.init(GP + wP), gP = 1 === IP ? sP.sweepBipartite(IP, RP, 0, GP, jP, vP, 0, wP, yP, zP) : SP(IP, RP, AP, GP, jP, vP, wP, yP, zP), fP.free(yP), fP.free(zP))
            }
            fP.free(jP), fP.free(vP)
          }
          return gP
        }
      }
    }

    function IP(PP, JP) {
      AP.push([PP, JP])
    }
  },
  42245: (PP, JP) => {
    var RP = "d",
      AP = "ax",
      fP = "fp",
      sP = "es",
      SP = "rs",
      GP = "re",
      lP = "rb",
      wP = "bs",
      IP = "be",
      gP = "bb",
      jP = [RP, AP, "vv", SP, GP, lP, "ri", wP, IP, gP, "bi"];

    function vP(PP) {
      var JP = "bruteForce" + (PP ? "Full" : "Partial"),
        AP = [],
        SP = jP.slice();
      PP || SP.splice(3, 0, fP);
      var GP = ["function " + JP + "(" + SP.join() + "){"];

      function lP(JP, fP) {
        var SP = function(PP, JP, AP) {
          var fP = "bruteForce" + (PP ? "Red" : "Blue") + (JP ? "Flip" : "") + (AP ? "Full" : ""),
            SP = ["function ", fP, "(", jP.join(), "){", "var ", sP, "=2*", RP, ";"],
            GP = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            lP = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (AP ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return PP ? SP.push(GP, "Q", ":", lP) : SP.push(lP, "Q", ":", GP), AP ? SP.push("if(y1<x0||x1<y0)continue;") : JP ? SP.push("if(y0<=x0||x1<y0)continue;") : SP.push("if(y0<x0||x1<y0)continue;"), SP.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), JP ? SP.push("yi,xi") : SP.push("xi,yi"), SP.push(");if(rv!==void 0)return rv;}}}"), {
            name: fP,
            code: SP.join("")
          }
        }(JP, fP, PP);
        AP.push(SP.code), GP.push("return " + SP.name + "(" + jP.join() + ");")
      }
      GP.push("if(re-rs>be-bs){"), PP ? (lP(!0, !1), GP.push("}else{"), lP(!1, !1)) : (GP.push("if(fp){"), lP(!0, !0), GP.push("}else{"), lP(!0, !1), GP.push("}}else{if(fp){"), lP(!1, !0), GP.push("}else{"), lP(!1, !1), GP.push("}")), GP.push("}}return " + JP);
      var wP = AP.join("") + GP.join("");
      return new Function(wP)()
    }
    JP.partial = vP(!1), JP.full = vP(!0)
  },
  42242: (PP, JP, RP) => {
    PP.exports = function(PP, JP, RP, sP, IP, iP, WP, mP, OP) {
      ! function(PP, JP) {
        var RP = 8 * fP.log2(JP + 1) * (PP + 1) | 0,
          sP = fP.nextPow2(ZP * RP);
        DP.length < sP && (AP.free(DP), DP = AP.mallocInt32(sP));
        var SP = fP.nextPow2(nP * RP);
        TP.length < SP && (AP.free(TP), TP = AP.mallocDouble(SP))
      }(PP, sP + WP);
      var rP, XP = 0,
        oP = 2 * PP;
      hP(XP++, 0, 0, sP, 0, WP, RP ? 16 : 0, -1 / 0, 1 / 0), RP || hP(XP++, 0, 0, WP, 0, sP, 1, -1 / 0, 1 / 0);
      for (; XP > 0;) {
        var NP = (XP -= 1) * ZP,
          cP = DP[NP],
          FP = DP[NP + 1],
          kP = DP[NP + 2],
          qP = DP[NP + 3],
          eP = DP[NP + 4],
          dP = DP[NP + 5],
          KP = XP * nP,
          BP = TP[KP],
          QP = TP[KP + 1],
          CP = 1 & dP,
          MP = !!(16 & dP),
          UP = IP,
          tP = iP,
          bP = mP,
          VP = OP;
        if (CP && (UP = mP, tP = OP, bP = IP, VP = iP), !(2 & dP && FP >= (kP = pP(PP, cP, FP, kP, UP, tP, QP))) && !(4 & dP && (FP = xP(PP, cP, FP, kP, UP, tP, BP)) >= kP)) {
          var EP = kP - FP,
            uP = eP - qP;
          if (MP) {
            if (PP * EP * (EP + uP) < vP) {
              if (void 0 !== (rP = lP.scanComplete(PP, cP, JP, FP, kP, UP, tP, qP, eP, bP, VP))) return rP;
              continue
            }
          } else {
            if (PP * Math.min(EP, uP) < gP) {
              if (void 0 !== (rP = SP(PP, cP, JP, CP, FP, kP, UP, tP, qP, eP, bP, VP))) return rP;
              continue
            }
            if (PP * EP * uP < jP) {
              if (void 0 !== (rP = lP.scanBipartite(PP, cP, JP, CP, FP, kP, UP, tP, qP, eP, bP, VP))) return rP;
              continue
            }
          }
          var PJ = yP(PP, cP, FP, kP, UP, tP, BP, QP);
          if (FP < PJ)
            if (PP * (PJ - FP) < gP) {
              if (void 0 !== (rP = GP(PP, cP + 1, JP, FP, PJ, UP, tP, qP, eP, bP, VP))) return rP
            } else if (cP === PP - 2) {
            if (void 0 !== (rP = CP ? lP.sweepBipartite(PP, JP, qP, eP, bP, VP, FP, PJ, UP, tP) : lP.sweepBipartite(PP, JP, FP, PJ, UP, tP, qP, eP, bP, VP))) return rP
          } else hP(XP++, cP + 1, FP, PJ, qP, eP, CP, -1 / 0, 1 / 0), hP(XP++, cP + 1, qP, eP, FP, PJ, 1 ^ CP, -1 / 0, 1 / 0);
          if (PJ < kP) {
            var JJ = wP(PP, cP, qP, eP, bP, VP),
              RJ = bP[oP * JJ + cP],
              AJ = zP(PP, cP, JJ, eP, bP, VP, RJ);
            if (AJ < eP && hP(XP++, cP, PJ, kP, AJ, eP, (4 | CP) + (MP ? 16 : 0), RJ, QP), qP < JJ && hP(XP++, cP, PJ, kP, qP, JJ, (2 | CP) + (MP ? 16 : 0), BP, RJ), JJ + 1 === AJ) {
              if (void 0 !== (rP = MP ? YP(PP, cP, JP, PJ, kP, UP, tP, JJ, bP, VP[JJ]) : aP(PP, cP, JP, CP, PJ, kP, UP, tP, JJ, bP, VP[JJ]))) return rP
            } else if (JJ < AJ) {
              var fJ;
              if (MP) {
                if (PJ < (fJ = LP(PP, cP, PJ, kP, UP, tP, RJ))) {
                  var sJ = zP(PP, cP, PJ, fJ, UP, tP, RJ);
                  if (cP === PP - 2) {
                    if (PJ < sJ && void 0 !== (rP = lP.sweepComplete(PP, JP, PJ, sJ, UP, tP, JJ, AJ, bP, VP))) return rP;
                    if (sJ < fJ && void 0 !== (rP = lP.sweepBipartite(PP, JP, sJ, fJ, UP, tP, JJ, AJ, bP, VP))) return rP
                  } else PJ < sJ && hP(XP++, cP + 1, PJ, sJ, JJ, AJ, 16, -1 / 0, 1 / 0), sJ < fJ && (hP(XP++, cP + 1, sJ, fJ, JJ, AJ, 0, -1 / 0, 1 / 0), hP(XP++, cP + 1, JJ, AJ, sJ, fJ, 1, -1 / 0, 1 / 0))
                }
              } else PJ < (fJ = CP ? HP(PP, cP, PJ, kP, UP, tP, RJ) : LP(PP, cP, PJ, kP, UP, tP, RJ)) && (cP === PP - 2 ? rP = CP ? lP.sweepBipartite(PP, JP, JJ, AJ, bP, VP, PJ, fJ, UP, tP) : lP.sweepBipartite(PP, JP, PJ, fJ, UP, tP, JJ, AJ, bP, VP) : (hP(XP++, cP + 1, PJ, fJ, JJ, AJ, CP, -1 / 0, 1 / 0), hP(XP++, cP + 1, JJ, AJ, PJ, fJ, 1 ^ CP, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var AP = RP(42213),
      fP = RP(42216),
      sP = RP(42245),
      SP = sP.partial,
      GP = sP.full,
      lP = RP(42230),
      wP = RP(42253),
      IP = RP(42260),
      gP = 128,
      jP = 1 << 22,
      vP = 1 << 22,
      yP = IP("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      zP = IP("lo===p0", ["p0"]),
      pP = IP("lo<p0", ["p0"]),
      xP = IP("hi<=p0", ["p0"]),
      LP = IP("lo<=p0&&p0<=hi", ["p0"]),
      HP = IP("lo<p0&&p0<=hi", ["p0"]),
      ZP = 6,
      nP = 2,
      DP = AP.mallocInt32(1024),
      TP = AP.mallocDouble(1024);

    function hP(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
      var wP = ZP * PP;
      DP[wP] = JP, DP[wP + 1] = RP, DP[wP + 2] = AP, DP[wP + 3] = fP, DP[wP + 4] = sP, DP[wP + 5] = SP;
      var IP = nP * PP;
      TP[IP] = GP, TP[IP + 1] = lP
    }

    function aP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
      var gP = 2 * PP,
        jP = lP * gP,
        vP = wP[jP + JP];
      PP: for (var yP = fP, zP = fP * gP; yP < sP; ++yP, zP += gP) {
        var pP = SP[zP + JP],
          xP = SP[zP + JP + PP];
        if (!(vP < pP || xP < vP) && (!AP || vP !== pP)) {
          for (var LP, HP = GP[yP], ZP = JP + 1; ZP < PP; ++ZP) {
            pP = SP[zP + ZP], xP = SP[zP + ZP + PP];
            var nP = wP[jP + ZP],
              DP = wP[jP + ZP + PP];
            if (xP < nP || DP < pP) continue PP
          }
          if (void 0 !== (LP = AP ? RP(IP, HP) : RP(HP, IP))) return LP
        }
      }
    }

    function YP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
      var IP = 2 * PP,
        gP = GP * IP,
        jP = lP[gP + JP];
      PP: for (var vP = AP, yP = AP * IP; vP < fP; ++vP, yP += IP) {
        var zP = SP[vP];
        if (zP !== wP) {
          var pP = sP[yP + JP],
            xP = sP[yP + JP + PP];
          if (!(jP < pP || xP < jP)) {
            for (var LP = JP + 1; LP < PP; ++LP) {
              pP = sP[yP + LP], xP = sP[yP + LP + PP];
              var HP = lP[gP + LP],
                ZP = lP[gP + LP + PP];
              if (xP < HP || ZP < pP) continue PP
            }
            var nP = RP(zP, wP);
            if (void 0 !== nP) return nP
          }
        }
      }
    }
  },
  42253: (PP, JP, RP) => {
    PP.exports = function(PP, JP, RP, SP, GP, lP) {
      if (SP <= RP + 1) return RP;
      var wP = RP,
        IP = SP,
        gP = SP + RP >>> 1,
        jP = 2 * PP,
        vP = gP,
        yP = GP[jP * gP + JP];
      for (; wP < IP;) {
        if (IP - wP < fP) {
          sP(PP, JP, wP, IP, GP, lP), yP = GP[jP * gP + JP];
          break
        }
        var zP = IP - wP,
          pP = Math.random() * zP + wP | 0,
          xP = GP[jP * pP + JP],
          LP = Math.random() * zP + wP | 0,
          HP = GP[jP * LP + JP],
          ZP = Math.random() * zP + wP | 0,
          nP = GP[jP * ZP + JP];
        xP <= HP ? nP >= HP ? (vP = LP, yP = HP) : xP >= nP ? (vP = pP, yP = xP) : (vP = ZP, yP = nP) : HP >= nP ? (vP = LP, yP = HP) : nP >= xP ? (vP = pP, yP = xP) : (vP = ZP, yP = nP);
        for (var DP = jP * (IP - 1), TP = jP * vP, hP = 0; hP < jP; ++hP, ++DP, ++TP) {
          var aP = GP[DP];
          GP[DP] = GP[TP], GP[TP] = aP
        }
        var YP = lP[IP - 1];
        lP[IP - 1] = lP[vP], lP[vP] = YP;
        for (DP = jP * (IP - 1), TP = jP * (vP = AP(PP, JP, wP, IP - 1, GP, lP, yP)), hP = 0; hP < jP; ++hP, ++DP, ++TP) {
          aP = GP[DP];
          GP[DP] = GP[TP], GP[TP] = aP
        }
        YP = lP[IP - 1];
        if (lP[IP - 1] = lP[vP], lP[vP] = YP, gP < vP) {
          for (IP = vP - 1; wP < IP && GP[jP * (IP - 1) + JP] === yP;) IP -= 1;
          IP += 1
        } else {
          if (!(vP < gP)) break;
          for (wP = vP + 1; wP < IP && GP[jP * wP + JP] === yP;) wP += 1
        }
      }
      return AP(PP, JP, RP, gP, GP, lP, GP[jP * gP + JP])
    };
    var AP = RP(42260)("lo<p0", ["p0"]),
      fP = 8;

    function sP(PP, JP, RP, AP, fP, sP) {
      for (var SP = 2 * PP, GP = SP * (RP + 1) + JP, lP = RP + 1; lP < AP; ++lP, GP += SP)
        for (var wP = fP[GP], IP = lP, gP = SP * (lP - 1); IP > RP && fP[gP + JP] > wP; --IP, gP -= SP) {
          for (var jP = gP, vP = gP + SP, yP = 0; yP < SP; ++yP, ++jP, ++vP) {
            var zP = fP[jP];
            fP[jP] = fP[vP], fP[vP] = zP
          }
          var pP = sP[IP];
          sP[IP] = sP[IP - 1], sP[IP - 1] = pP
        }
    }
  },
  42260: PP => {
    PP.exports = function(PP, RP) {
      var AP = "abcdef".split("").concat(RP),
        fP = [];
      PP.indexOf("lo") >= 0 && fP.push("lo=e[k+n]");
      PP.indexOf("hi") >= 0 && fP.push("hi=e[k+o]");
      return AP.push(JP.replace("_", fP.join()).replace("$", PP)), Function.apply(void 0, AP)
    };
    var JP = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  42237: PP => {
    PP.exports = function(PP, AP) {
      AP <= 4 * JP ? RP(0, AP - 1, PP) : wP(0, AP - 1, PP)
    };
    var JP = 32;

    function RP(PP, JP, RP) {
      for (var AP = 2 * (PP + 1), fP = PP + 1; fP <= JP; ++fP) {
        for (var sP = RP[AP++], SP = RP[AP++], GP = fP, lP = AP - 2; GP-- > PP;) {
          var wP = RP[lP - 2],
            IP = RP[lP - 1];
          if (wP < sP) break;
          if (wP === sP && IP < SP) break;
          RP[lP] = wP, RP[lP + 1] = IP, lP -= 2
        }
        RP[lP] = sP, RP[lP + 1] = SP
      }
    }

    function AP(PP, JP, RP) {
      JP *= 2;
      var AP = RP[PP *= 2],
        fP = RP[PP + 1];
      RP[PP] = RP[JP], RP[PP + 1] = RP[JP + 1], RP[JP] = AP, RP[JP + 1] = fP
    }

    function fP(PP, JP, RP) {
      JP *= 2, RP[PP *= 2] = RP[JP], RP[PP + 1] = RP[JP + 1]
    }

    function sP(PP, JP, RP, AP) {
      JP *= 2, RP *= 2;
      var fP = AP[PP *= 2],
        sP = AP[PP + 1];
      AP[PP] = AP[JP], AP[PP + 1] = AP[JP + 1], AP[JP] = AP[RP], AP[JP + 1] = AP[RP + 1], AP[RP] = fP, AP[RP + 1] = sP
    }

    function SP(PP, JP, RP, AP, fP) {
      JP *= 2, fP[PP *= 2] = fP[JP], fP[JP] = RP, fP[PP + 1] = fP[JP + 1], fP[JP + 1] = AP
    }

    function GP(PP, JP, RP) {
      JP *= 2;
      var AP = RP[PP *= 2],
        fP = RP[JP];
      return !(AP < fP) && (AP !== fP || RP[PP + 1] > RP[JP + 1])
    }

    function lP(PP, JP, RP, AP) {
      var fP = AP[PP *= 2];
      return fP < JP || fP === JP && AP[PP + 1] < RP
    }

    function wP(PP, IP, gP) {
      var jP = (IP - PP + 1) / 6 | 0,
        vP = PP + jP,
        yP = IP - jP,
        zP = PP + IP >> 1,
        pP = zP - jP,
        xP = zP + jP,
        LP = vP,
        HP = pP,
        ZP = zP,
        nP = xP,
        DP = yP,
        TP = PP + 1,
        hP = IP - 1,
        aP = 0;
      GP(LP, HP, gP) && (aP = LP, LP = HP, HP = aP), GP(nP, DP, gP) && (aP = nP, nP = DP, DP = aP), GP(LP, ZP, gP) && (aP = LP, LP = ZP, ZP = aP), GP(HP, ZP, gP) && (aP = HP, HP = ZP, ZP = aP), GP(LP, nP, gP) && (aP = LP, LP = nP, nP = aP), GP(ZP, nP, gP) && (aP = ZP, ZP = nP, nP = aP), GP(HP, DP, gP) && (aP = HP, HP = DP, DP = aP), GP(HP, ZP, gP) && (aP = HP, HP = ZP, ZP = aP), GP(nP, DP, gP) && (aP = nP, nP = DP, DP = aP);
      for (var YP = gP[2 * HP], iP = gP[2 * HP + 1], WP = gP[2 * nP], mP = gP[2 * nP + 1], OP = 2 * LP, rP = 2 * ZP, XP = 2 * DP, oP = 2 * vP, NP = 2 * zP, cP = 2 * yP, FP = 0; FP < 2; ++FP) {
        var kP = gP[OP + FP],
          qP = gP[rP + FP],
          eP = gP[XP + FP];
        gP[oP + FP] = kP, gP[NP + FP] = qP, gP[cP + FP] = eP
      }
      fP(pP, PP, gP), fP(xP, IP, gP);
      for (var dP = TP; dP <= hP; ++dP)
        if (lP(dP, YP, iP, gP)) dP !== TP && AP(dP, TP, gP), ++TP;
        else if (!lP(dP, WP, mP, gP))
        for (;;) {
          if (lP(hP, WP, mP, gP)) {
            lP(hP, YP, iP, gP) ? (sP(dP, TP, hP, gP), ++TP, --hP) : (AP(dP, hP, gP), --hP);
            break
          }
          if (--hP < dP) break
        }
      SP(PP, TP - 1, YP, iP, gP), SP(IP, hP + 1, WP, mP, gP), TP - 2 - PP <= JP ? RP(PP, TP - 2, gP) : wP(PP, TP - 2, gP), IP - (hP + 2) <= JP ? RP(hP + 2, IP, gP) : wP(hP + 2, IP, gP), hP - TP <= JP ? RP(TP, hP, gP) : wP(TP, hP, gP)
    }
  },
  42230: (PP, JP, RP) => {
    PP.exports = {
      init: function(PP) {
        var JP = fP.nextPow2(PP);
        lP.length < JP && (AP.free(lP), lP = AP.mallocInt32(JP));
        wP.length < JP && (AP.free(wP), wP = AP.mallocInt32(JP));
        IP.length < JP && (AP.free(IP), IP = AP.mallocInt32(JP));
        gP.length < JP && (AP.free(gP), gP = AP.mallocInt32(JP));
        jP.length < JP && (AP.free(jP), jP = AP.mallocInt32(JP));
        vP.length < JP && (AP.free(vP), vP = AP.mallocInt32(JP));
        var RP = 8 * JP;
        yP.length < RP && (AP.free(yP), yP = AP.mallocDouble(RP))
      },
      sweepBipartite: function(PP, JP, RP, AP, fP, GP, jP, vP, xP, LP) {
        for (var HP = 0, ZP = 2 * PP, nP = PP - 1, DP = ZP - 1, TP = RP; TP < AP; ++TP) {
          var hP = GP[TP],
            aP = ZP * TP;
          yP[HP++] = fP[aP + nP], yP[HP++] = -(hP + 1), yP[HP++] = fP[aP + DP], yP[HP++] = hP
        }
        for (TP = jP; TP < vP; ++TP) {
          hP = LP[TP] + SP;
          var YP = ZP * TP;
          yP[HP++] = xP[YP + nP], yP[HP++] = -hP, yP[HP++] = xP[YP + DP], yP[HP++] = hP
        }
        var iP = HP >>> 1;
        sP(yP, iP);
        var WP = 0,
          mP = 0;
        for (TP = 0; TP < iP; ++TP) {
          var OP = 0 | yP[2 * TP + 1];
          if (OP >= SP) zP(IP, gP, mP--, OP = OP - SP | 0);
          else if (OP >= 0) zP(lP, wP, WP--, OP);
          else if (OP <= -SP) {
            OP = -OP - SP | 0;
            for (var rP = 0; rP < WP; ++rP) {
              if (void 0 !== (XP = JP(lP[rP], OP))) return XP
            }
            pP(IP, gP, mP++, OP)
          } else {
            OP = -OP - 1 | 0;
            for (rP = 0; rP < mP; ++rP) {
              var XP;
              if (void 0 !== (XP = JP(OP, IP[rP]))) return XP
            }
            pP(lP, wP, WP++, OP)
          }
        }
      },
      sweepComplete: function(PP, JP, RP, AP, fP, SP, GP, xP, LP, HP) {
        for (var ZP = 0, nP = 2 * PP, DP = PP - 1, TP = nP - 1, hP = RP; hP < AP; ++hP) {
          var aP = SP[hP] + 1 << 1,
            YP = nP * hP;
          yP[ZP++] = fP[YP + DP], yP[ZP++] = -aP, yP[ZP++] = fP[YP + TP], yP[ZP++] = aP
        }
        for (hP = GP; hP < xP; ++hP) {
          aP = HP[hP] + 1 << 1;
          var iP = nP * hP;
          yP[ZP++] = LP[iP + DP], yP[ZP++] = 1 | -aP, yP[ZP++] = LP[iP + TP], yP[ZP++] = 1 | aP
        }
        var WP = ZP >>> 1;
        sP(yP, WP);
        var mP = 0,
          OP = 0,
          rP = 0;
        for (hP = 0; hP < WP; ++hP) {
          var XP = 0 | yP[2 * hP + 1],
            oP = 1 & XP;
          if (hP < WP - 1 && XP >> 1 === yP[2 * hP + 3] >> 1 && (oP = 2, hP += 1), XP < 0) {
            for (var NP = -(XP >> 1) - 1, cP = 0; cP < rP; ++cP) {
              if (void 0 !== (FP = JP(jP[cP], NP))) return FP
            }
            if (0 !== oP)
              for (cP = 0; cP < mP; ++cP) {
                if (void 0 !== (FP = JP(lP[cP], NP))) return FP
              }
            if (1 !== oP)
              for (cP = 0; cP < OP; ++cP) {
                var FP;
                if (void 0 !== (FP = JP(IP[cP], NP))) return FP
              }
            0 === oP ? pP(lP, wP, mP++, NP) : 1 === oP ? pP(IP, gP, OP++, NP) : 2 === oP && pP(jP, vP, rP++, NP)
          } else {
            NP = (XP >> 1) - 1;
            0 === oP ? zP(lP, wP, mP--, NP) : 1 === oP ? zP(IP, gP, OP--, NP) : 2 === oP && zP(jP, vP, rP--, NP)
          }
        }
      },
      scanBipartite: function(PP, JP, RP, AP, fP, GP, IP, gP, jP, vP, xP, LP) {
        var HP = 0,
          ZP = 2 * PP,
          nP = JP,
          DP = JP + PP,
          TP = 1,
          hP = 1;
        AP ? hP = SP : TP = SP;
        for (var aP = fP; aP < GP; ++aP) {
          var YP = aP + TP,
            iP = ZP * aP;
          yP[HP++] = IP[iP + nP], yP[HP++] = -YP, yP[HP++] = IP[iP + DP], yP[HP++] = YP
        }
        for (aP = jP; aP < vP; ++aP) {
          YP = aP + hP;
          var WP = ZP * aP;
          yP[HP++] = xP[WP + nP], yP[HP++] = -YP
        }
        var mP = HP >>> 1;
        sP(yP, mP);
        var OP = 0;
        for (aP = 0; aP < mP; ++aP) {
          var rP = 0 | yP[2 * aP + 1];
          if (rP < 0) {
            var XP = !1;
            if ((YP = -rP) >= SP ? (XP = !AP, YP -= SP) : (XP = !!AP, YP -= 1), XP) pP(lP, wP, OP++, YP);
            else {
              var oP = LP[YP],
                NP = ZP * YP,
                cP = xP[NP + JP + 1],
                FP = xP[NP + JP + 1 + PP];
              PP: for (var kP = 0; kP < OP; ++kP) {
                var qP = lP[kP],
                  eP = ZP * qP;
                if (!(FP < IP[eP + JP + 1] || IP[eP + JP + 1 + PP] < cP)) {
                  for (var dP = JP + 2; dP < PP; ++dP)
                    if (xP[NP + dP + PP] < IP[eP + dP] || IP[eP + dP + PP] < xP[NP + dP]) continue PP;
                  var KP, BP = gP[qP];
                  if (void 0 !== (KP = AP ? RP(oP, BP) : RP(BP, oP))) return KP
                }
              }
            }
          } else zP(lP, wP, OP--, rP - TP)
        }
      },
      scanComplete: function(PP, JP, RP, AP, fP, GP, wP, IP, gP, jP, vP) {
        for (var zP = 0, pP = 2 * PP, xP = JP, LP = JP + PP, HP = AP; HP < fP; ++HP) {
          var ZP = HP + SP,
            nP = pP * HP;
          yP[zP++] = GP[nP + xP], yP[zP++] = -ZP, yP[zP++] = GP[nP + LP], yP[zP++] = ZP
        }
        for (HP = IP; HP < gP; ++HP) {
          ZP = HP + 1;
          var DP = pP * HP;
          yP[zP++] = jP[DP + xP], yP[zP++] = -ZP
        }
        var TP = zP >>> 1;
        sP(yP, TP);
        var hP = 0;
        for (HP = 0; HP < TP; ++HP) {
          var aP = 0 | yP[2 * HP + 1];
          if (aP < 0) {
            if ((ZP = -aP) >= SP) lP[hP++] = ZP - SP;
            else {
              var YP = vP[ZP -= 1],
                iP = pP * ZP,
                WP = jP[iP + JP + 1],
                mP = jP[iP + JP + 1 + PP];
              PP: for (var OP = 0; OP < hP; ++OP) {
                var rP = lP[OP],
                  XP = wP[rP];
                if (XP === YP) break;
                var oP = pP * rP;
                if (!(mP < GP[oP + JP + 1] || GP[oP + JP + 1 + PP] < WP)) {
                  for (var NP = JP + 2; NP < PP; ++NP)
                    if (jP[iP + NP + PP] < GP[oP + NP] || GP[oP + NP + PP] < jP[iP + NP]) continue PP;
                  var cP = RP(XP, YP);
                  if (void 0 !== cP) return cP
                }
              }
            }
          } else {
            for (ZP = aP - SP, OP = hP - 1; OP >= 0; --OP)
              if (lP[OP] === ZP) {
                for (NP = OP + 1; NP < hP; ++NP) lP[NP - 1] = lP[NP];
                break
              }-- hP
          }
        }
      }
    };
    var AP = RP(42213),
      fP = RP(42216),
      sP = RP(42237),
      SP = 1 << 28,
      GP = 1024,
      lP = AP.mallocInt32(GP),
      wP = AP.mallocInt32(GP),
      IP = AP.mallocInt32(GP),
      gP = AP.mallocInt32(GP),
      jP = AP.mallocInt32(GP),
      vP = AP.mallocInt32(GP),
      yP = AP.mallocDouble(8192);

    function zP(PP, JP, RP, AP) {
      var fP = JP[AP],
        sP = PP[RP - 1];
      PP[fP] = sP, JP[sP] = fP
    }

    function pP(PP, JP, RP, AP) {
      PP[RP] = AP, JP[AP] = RP
    }
  },
  42224: PP => {
    function JP(PP, RP, AP) {
      var fP = 0 | PP[AP];
      if (fP <= 0) return [];
      var sP, SP = new Array(fP);
      if (AP === PP.length - 1)
        for (sP = 0; sP < fP; ++sP) SP[sP] = RP;
      else
        for (sP = 0; sP < fP; ++sP) SP[sP] = JP(PP, RP, AP + 1);
      return SP
    }
    PP.exports = function(PP, RP) {
      switch ("undefined" === typeof RP && (RP = 0), typeof PP) {
        case "number":
          if (PP > 0) return function(PP, JP) {
            var RP, AP;
            for (RP = new Array(PP), AP = 0; AP < PP; ++AP) RP[AP] = JP;
            return RP
          }(0 | PP, RP);
          break;
        case "object":
          if ("number" === typeof PP.length) return JP(PP, RP, 0)
      }
      return []
    }
  },
  42175: (PP, JP, RP) => {
    PP.exports = function() {
      var PP = this;
      this.components = {}, this.comps = this.components;
      var JP = this.components,
        RP = 1,
        fP = {},
        sP = [],
        SP = [],
        GP = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function lP(PP, RP) {
        var AP = JP[RP],
          sP = fP[RP],
          SP = sP.hash[PP];
        SP && (sP.remove(PP), AP.WK && (AP.multi ? (SP.forEach((JP => {
          JP && AP.WK(PP, JP)
        })), SP.length = 0) : AP.WK(PP, SP)), GP.removals.push(sP), wP())
      }

      function wP() {
        GP.timeout || (GP.timeout = !0, setTimeout(IP, 1))
      }

      function IP() {
        GP.timeout = !1, gP()
      }

      function gP() {
        GP.multiComps.length && function(PP) {
          for (var JP = 0; JP < PP.length; JP++) {
            var {
              entID: RP,
              data: AP
            } = PP[JP], fP = AP.hash[RP];
            if (fP) {
              for (var sP = 0; sP < fP.length; sP++) fP[sP] || (fP.splice(sP, 1), sP--);
              0 === fP.length && (AP.remove(RP), GP.removals.push(AP))
            }
          }
          PP.length = 0
        }(GP.multiComps), GP.removals.length && function(PP) {
          for (var JP = 0; JP < PP.length; JP++) {
            PP[JP].flush()
          }
          PP.length = 0
        }(GP.removals)
      }
      this.Oz = fP, this._systems = sP, this._renderSystems = SP, this.cPP = function(JP) {
        var AP = RP++;
        return Array.isArray(JP) && JP.forEach((JP => PP.oV(AP, JP))), AP
      }, this.deleteEntity = function(JP) {
        return Object.keys(fP).forEach((PP => {
          fP[PP].hash[JP] && lP(JP, PP)
        })), PP
      }, this.nsP = function(PP) {
        if (!PP) throw new Error("Missing component definition");
        var RP = PP.name;
        if (!RP) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof RP) throw new Error("Component name must be a string.");
        if ("" === RP) throw new Error("Component name must be a non-empty string.");
        if (fP[RP]) throw new Error(`Component ${RP} already exists.`);
        var GP = {};
        return GP.name = RP, GP.multi = !!PP.multi, GP.order = isNaN(PP.order) ? 99 : PP.order, GP.stateConstructor = PP.stateConstructor || null, GP.state = PP.state || {}, GP.RY = PP.RY || null, GP.WK = PP.WK || null, GP.system = PP.system || null, GP.ZY = PP.ZY || null, JP[RP] = GP, fP[RP] = new AP, fP[RP]._pendingMultiCleanup = !1, fP[RP]._multiCleanupIDs = GP.multi ? [] : null, GP.system && (sP.push(RP), sP.sort(((PP, RP) => JP[PP].order - JP[RP].order))), GP.ZY && (SP.push(RP), SP.sort(((PP, RP) => JP[PP].order - JP[RP].order))), RP
      }, this.overwriteComponent = function(PP, RP) {
        var AP = JP[PP];
        if (!AP) throw new Error(`Unknown component: ${PP}`);
        if (!RP) throw new Error("Missing component definition");
        if (AP.name !== RP.name) throw new Error("Overwriting component must use the same name property.");
        var GP = {};
        GP.name = PP, GP.multi = !!RP.multi, GP.order = isNaN(RP.order) ? 99 : RP.order, GP.state = RP.state || {}, GP.RY = RP.RY || null, GP.WK = RP.WK || null, GP.system = RP.system || null, GP.ZY = RP.ZY || null, JP[PP] = GP, fP[PP]._pendingMultiCleanup = !1, fP[PP]._multiCleanupIDs = GP.multi ? [] : null;
        var lP = sP.indexOf(PP);
        GP.system && lP < 0 && sP.push(PP), !GP.system && lP >= 0 && sP.splice(lP, 1), sP.sort(((PP, RP) => JP[PP].order - JP[RP].order));
        var wP = SP.indexOf(PP);
        GP.ZY && wP < 0 && SP.push(PP), !GP.ZY && wP >= 0 && SP.splice(wP, 1), SP.sort(((PP, RP) => JP[PP].order - JP[RP].order));
        var IP = GP.state;
        return this.YV(PP).forEach((PP => {
          for (var JP in IP) JP in PP || (PP[JP] = IP[JP]);
          GP.RY && GP.RY(PP.rV, PP)
        })), PP
      }, this.deleteComponent = function(RP) {
        var AP = fP[RP];
        if (!AP) throw new Error(`Unknown component: ${RP}`);
        AP.flush(), AP.list.forEach((PP => {
          PP && lP(PP.rV || PP[0].rV, RP)
        }));
        var GP = sP.indexOf(RP),
          wP = SP.indexOf(RP);
        return GP > -1 && sP.splice(GP, 1), wP > -1 && SP.splice(wP, 1), fP[RP].dispose(), delete fP[RP], delete JP[RP], PP
      }, this.oV = function(PP, RP, AP) {
        var sP, SP = JP[RP],
          GP = fP[RP];
        if (!GP) throw new Error(`Unknown component: ${RP}.`);
        if (GP.hash[PP] && !SP.multi) throw new Error(`Entity ${PP} already has component: ${RP}.`);
        if (SP.stateConstructor) {
          if (!(sP = new SP.stateConstructor).hasOwnProperty("rV")) throw new Error(`Component ${SP.name} stateConstructor type does not have property __id`);
          Object.assign(sP, SP.state, AP)
        } else sP = {
          rV: PP,
          ...SP.state,
          ...AP
        };
        if (sP.rV = PP, SP.multi) {
          var lP = GP.hash[PP];
          lP || (lP = [], GP.add(PP, lP)), lP.push(sP)
        } else GP.add(PP, sP);
        return SP.RY && SP.RY(PP, sP), this
      }, this.xfP = function(PP, JP) {
        var RP = fP[JP];
        if (!RP) throw new Error(`Unknown component: ${JP}.`);
        return !!RP.hash[PP]
      }, this.cV = function(JP, RP) {
        if (!fP[RP]) throw new Error(`Unknown component: ${RP}.`);
        return lP(JP, RP), PP
      }, this.getState = function(PP, JP) {
        var RP = fP[JP];
        if (!RP) throw new Error(`Unknown component: ${JP}.`);
        return RP.hash[PP]
      }, this.YV = function(PP) {
        var JP = fP[PP];
        if (!JP) throw new Error(`Unknown component: ${PP}.`);
        return gP(), JP.list
      }, this.PsP = function(PP) {
        if (!fP[PP]) throw new Error(`Unknown component: ${PP}.`);
        var JP = fP[PP].hash;
        return PP => JP[PP]
      }, this.GsP = function(PP) {
        if (!fP[PP]) throw new Error(`Unknown component: ${PP}.`);
        var JP = fP[PP].hash;
        return PP => !!JP[PP]
      }, this.cg = function(RP) {
        gP();
        for (var AP = 0; AP < sP.length; AP++) {
          var SP = sP[AP],
            GP = JP[SP],
            lP = fP[SP];
          GP.system(RP, lP.list), gP()
        }
        return PP
      }, this.render = function(RP) {
        gP();
        for (var AP = 0; AP < SP.length; AP++) {
          var sP = SP[AP],
            GP = JP[sP],
            lP = fP[sP];
          GP.ZY(RP, lP.list), gP()
        }
        return PP
      }, this.removeMultiComponent = function(RP, AP, sP) {
        var SP = JP[AP],
          lP = fP[AP];
        if (!lP) throw new Error(`Unknown component: ${AP}.`);
        if (!SP.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(PP, JP, RP, AP) {
          var fP = RP.hash[PP];
          if (fP) {
            var sP = fP[AP];
            sP && (fP[AP] = null, JP.WK && JP.WK(PP, sP), GP.multiComps.push({
              entID: PP,
              data: RP
            }), wP())
          }
        }(RP, SP, lP, sP), PP
      }
    };
    var AP = RP(42183)
  },
  42183: PP => {
    function JP(PP, JP) {
      var RP = PP._map[JP];
      if (delete PP.hash[JP], delete PP._map[JP], RP === PP.list.length - 1) PP.list.pop(), PP._idList.pop();
      else {
        var AP = PP.list.pop();
        PP.list[RP] = AP;
        var fP = PP._idList.pop();
        PP._idList[RP] = fP, PP._map[fP] = RP
      }
    }
    PP.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(PP, JP) {
        if ("number" === typeof this._map[PP]) {
          var RP = this._map[PP];
          this.hash[PP] = JP, this.list[RP] = JP, this._idList[RP] = PP
        } else this._map[PP] = this.list.length, this.hash[PP] = JP, this.list.push(JP), this._idList.push(PP)
      }
      remove(PP) {
        var JP = this._map[PP];
        this.hash[PP] = null, this.list[JP] = null, this._pendingRemovals.push(PP)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var PP = 0; PP < this._pendingRemovals.length; PP++) {
          var RP = this._pendingRemovals[PP];
          null === this.hash[RP] && JP(this, RP)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  41989: (PP, JP, RP) => {
    PP = RP.nmd(PP);
    var AP = "__lodash_hash_undefined__",
      fP = 9007199254740991,
      sP = "[object Arguments]",
      SP = "[object Boolean]",
      GP = "[object Date]",
      lP = "[object Function]",
      wP = "[object GeneratorFunction]",
      IP = "[object Map]",
      gP = "[object Number]",
      jP = "[object Object]",
      vP = "[object Promise]",
      yP = "[object RegExp]",
      zP = "[object Set]",
      pP = "[object String]",
      xP = "[object Symbol]",
      LP = "[object WeakMap]",
      HP = "[object ArrayBuffer]",
      ZP = "[object DataView]",
      nP = "[object Float32Array]",
      DP = "[object Float64Array]",
      TP = "[object Int8Array]",
      hP = "[object Int16Array]",
      aP = "[object Int32Array]",
      YP = "[object Uint8Array]",
      iP = "[object Uint8ClampedArray]",
      WP = "[object Uint16Array]",
      mP = "[object Uint32Array]",
      OP = /\w*$/,
      rP = /^\[object .+?Constructor\]$/,
      XP = /^(?:0|[1-9]\d*)$/,
      oP = {};
    oP[sP] = oP["[object Array]"] = oP[HP] = oP[ZP] = oP[SP] = oP[GP] = oP[nP] = oP[DP] = oP[TP] = oP[hP] = oP[aP] = oP[IP] = oP[gP] = oP[jP] = oP[yP] = oP[zP] = oP[pP] = oP[xP] = oP[YP] = oP[iP] = oP[WP] = oP[mP] = !0, oP["[object Error]"] = oP[lP] = oP[LP] = !1;
    var NP = "object" == typeof RP.g && RP.g && RP.g.Object === Object && RP.g,
      cP = "object" == typeof self && self && self.Object === Object && self,
      FP = NP || cP || Function("return this")(),
      kP = JP && !JP.nodeType && JP,
      qP = kP && PP && !PP.nodeType && PP,
      eP = qP && qP.exports === kP;

    function dP(PP, JP) {
      return PP.set(JP[0], JP[1]), PP
    }

    function KP(PP, JP) {
      return PP.add(JP), PP
    }

    function BP(PP, JP, RP, AP) {
      var fP = -1,
        sP = PP ? PP.length : 0;
      for (AP && sP && (RP = PP[++fP]); ++fP < sP;) RP = JP(RP, PP[fP], fP, PP);
      return RP
    }

    function QP(PP) {
      var JP = !1;
      if (null != PP && "function" != typeof PP.toString) try {
        JP = !!(PP + "")
      } catch (RP) {}
      return JP
    }

    function CP(PP) {
      var JP = -1,
        RP = Array(PP.size);
      return PP.forEach((function(PP, AP) {
        RP[++JP] = [AP, PP]
      })), RP
    }

    function MP(PP, JP) {
      return function(RP) {
        return PP(JP(RP))
      }
    }

    function UP(PP) {
      var JP = -1,
        RP = Array(PP.size);
      return PP.forEach((function(PP) {
        RP[++JP] = PP
      })), RP
    }
    var tP = Array.prototype,
      bP = Function.prototype,
      VP = Object.prototype,
      EP = FP["__core-js_shared__"],
      uP = function() {
        var PP = /[^.]+$/.exec(EP && EP.keys && EP.keys.IE_PROTO || "");
        return PP ? "Symbol(src)_1." + PP : ""
      }(),
      PJ = bP.toString,
      JJ = VP.hasOwnProperty,
      RJ = VP.toString,
      AJ = RegExp("^" + PJ.call(JJ).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      fJ = eP ? FP.Ig : void 0,
      sJ = FP.Symbol,
      SJ = FP.Uint8Array,
      GJ = MP(Object.getPrototypeOf, Object),
      lJ = Object.create,
      wJ = VP.propertyIsEnumerable,
      IJ = tP.splice,
      gJ = Object.getOwnPropertySymbols,
      jJ = fJ ? fJ.isBuffer : void 0,
      vJ = MP(Object.keys, Object),
      yJ = eJ(FP, "DataView"),
      zJ = eJ(FP, "Map"),
      pJ = eJ(FP, "Promise"),
      xJ = eJ(FP, "Set"),
      LJ = eJ(FP, "WeakMap"),
      HJ = eJ(Object, "create"),
      ZJ = CJ(yJ),
      nJ = CJ(zJ),
      DJ = CJ(pJ),
      TJ = CJ(xJ),
      hJ = CJ(LJ),
      aJ = sJ ? sJ.prototype : void 0,
      YJ = aJ ? aJ.valueOf : void 0;

    function iJ(PP) {
      var JP = -1,
        RP = PP ? PP.length : 0;
      for (this.clear(); ++JP < RP;) {
        var AP = PP[JP];
        this.set(AP[0], AP[1])
      }
    }

    function WJ(PP) {
      var JP = -1,
        RP = PP ? PP.length : 0;
      for (this.clear(); ++JP < RP;) {
        var AP = PP[JP];
        this.set(AP[0], AP[1])
      }
    }

    function mJ(PP) {
      var JP = -1,
        RP = PP ? PP.length : 0;
      for (this.clear(); ++JP < RP;) {
        var AP = PP[JP];
        this.set(AP[0], AP[1])
      }
    }

    function OJ(PP) {
      this.__data__ = new WJ(PP)
    }

    function rJ(PP, JP) {
      var RP = UJ(PP) || function(PP) {
          return function(PP) {
            return function(PP) {
              return !!PP && "object" == typeof PP
            }(PP) && tJ(PP)
          }(PP) && JJ.call(PP, "callee") && (!wJ.call(PP, "callee") || RJ.call(PP) == sP)
        }(PP) ? function(PP, JP) {
          for (var RP = -1, AP = Array(PP); ++RP < PP;) AP[RP] = JP(RP);
          return AP
        }(PP.length, String) : [],
        AP = RP.length,
        fP = !!AP;
      for (var SP in PP) !JP && !JJ.call(PP, SP) || fP && ("length" == SP || BJ(SP, AP)) || RP.push(SP);
      return RP
    }

    function XJ(PP, JP, RP) {
      var AP = PP[JP];
      JJ.call(PP, JP) && MJ(AP, RP) && (void 0 !== RP || JP in PP) || (PP[JP] = RP)
    }

    function oJ(PP, JP) {
      for (var RP = PP.length; RP--;)
        if (MJ(PP[RP][0], JP)) return RP;
      return -1
    }

    function NJ(PP, JP, RP, AP, fP, vP, LP) {
      var rP;
      if (AP && (rP = vP ? AP(PP, fP, vP, LP) : AP(PP)), void 0 !== rP) return rP;
      if (!EJ(PP)) return PP;
      var XP = UJ(PP);
      if (XP) {
        if (rP = function(PP) {
            var JP = PP.length,
              RP = PP.constructor(JP);
            JP && "string" == typeof PP[0] && JJ.call(PP, "index") && (RP.index = PP.index, RP.input = PP.input);
            return RP
          }(PP), !JP) return function(PP, JP) {
          var RP = -1,
            AP = PP.length;
          JP || (JP = Array(AP));
          for (; ++RP < AP;) JP[RP] = PP[RP];
          return JP
        }(PP, rP)
      } else {
        var NP = KJ(PP),
          cP = NP == lP || NP == wP;
        if (bJ(PP)) return function(PP, JP) {
          if (JP) return PP.slice();
          var RP = new PP.constructor(PP.length);
          return PP.copy(RP), RP
        }(PP, JP);
        if (NP == jP || NP == sP || cP && !vP) {
          if (QP(PP)) return vP ? PP : {};
          if (rP = function(PP) {
              return "function" != typeof PP.constructor || QJ(PP) ? {} : (JP = GJ(PP), EJ(JP) ? lJ(JP) : {});
              var JP
            }(cP ? {} : PP), !JP) return function(PP, JP) {
            return kJ(PP, dJ(PP), JP)
          }(PP, function(PP, JP) {
            return PP && kJ(JP, uJ(JP), PP)
          }(rP, PP))
        } else {
          if (!oP[NP]) return vP ? PP : {};
          rP = function(PP, JP, RP, AP) {
            var fP = PP.constructor;
            switch (JP) {
              case HP:
                return FJ(PP);
              case SP:
              case GP:
                return new fP(+PP);
              case ZP:
                return function(PP, JP) {
                  var RP = JP ? FJ(PP.buffer) : PP.buffer;
                  return new PP.constructor(RP, PP.byteOffset, PP.byteLength)
                }(PP, AP);
              case nP:
              case DP:
              case TP:
              case hP:
              case aP:
              case YP:
              case iP:
              case WP:
              case mP:
                return function(PP, JP) {
                  var RP = JP ? FJ(PP.buffer) : PP.buffer;
                  return new PP.constructor(RP, PP.byteOffset, PP.length)
                }(PP, AP);
              case IP:
                return function(PP, JP, RP) {
                  var AP = JP ? RP(CP(PP), !0) : CP(PP);
                  return BP(AP, dP, new PP.constructor)
                }(PP, AP, RP);
              case gP:
              case pP:
                return new fP(PP);
              case yP:
                return function(PP) {
                  var JP = new PP.constructor(PP.source, OP.exec(PP));
                  return JP.lastIndex = PP.lastIndex, JP
                }(PP);
              case zP:
                return function(PP, JP, RP) {
                  var AP = JP ? RP(UP(PP), !0) : UP(PP);
                  return BP(AP, KP, new PP.constructor)
                }(PP, AP, RP);
              case xP:
                return sP = PP, YJ ? Object(YJ.call(sP)) : {}
            }
            var sP
          }(PP, NP, NJ, JP)
        }
      }
      LP || (LP = new OJ);
      var FP = LP.get(PP);
      if (FP) return FP;
      if (LP.set(PP, rP), !XP) var kP = RP ? function(PP) {
        return function(PP, JP, RP) {
          var AP = JP(PP);
          return UJ(PP) ? AP : function(PP, JP) {
            for (var RP = -1, AP = JP.length, fP = PP.length; ++RP < AP;) PP[fP + RP] = JP[RP];
            return PP
          }(AP, RP(PP))
        }(PP, uJ, dJ)
      }(PP) : uJ(PP);
      return function(PP, JP) {
        for (var RP = -1, AP = PP ? PP.length : 0; ++RP < AP && !1 !== JP(PP[RP], RP, PP););
      }(kP || PP, (function(fP, sP) {
        kP && (fP = PP[sP = fP]), XJ(rP, sP, NJ(fP, JP, RP, AP, sP, PP, LP))
      })), rP
    }

    function cJ(PP) {
      return !(!EJ(PP) || (JP = PP, uP && uP in JP)) && (VJ(PP) || QP(PP) ? AJ : rP).test(CJ(PP));
      var JP
    }

    function FJ(PP) {
      var JP = new PP.constructor(PP.byteLength);
      return new SJ(JP).set(new SJ(PP)), JP
    }

    function kJ(PP, JP, RP, AP) {
      RP || (RP = {});
      for (var fP = -1, sP = JP.length; ++fP < sP;) {
        var SP = JP[fP],
          GP = AP ? AP(RP[SP], PP[SP], SP, RP, PP) : void 0;
        XJ(RP, SP, void 0 === GP ? PP[SP] : GP)
      }
      return RP
    }

    function qJ(PP, JP) {
      var RP = PP.__data__;
      return function(PP) {
        var JP = typeof PP;
        return "string" == JP || "number" == JP || "symbol" == JP || "boolean" == JP ? "__proto__" !== PP : null === PP
      }(JP) ? RP["string" == typeof JP ? "string" : "hash"] : RP.map
    }

    function eJ(PP, JP) {
      var RP = function(PP, JP) {
        return null == PP ? void 0 : PP[JP]
      }(PP, JP);
      return cJ(RP) ? RP : void 0
    }
    iJ.prototype.clear = function() {
      this.__data__ = HJ ? HJ(null) : {}
    }, iJ.prototype.delete = function(PP) {
      return this.has(PP) && delete this.__data__[PP]
    }, iJ.prototype.get = function(PP) {
      var JP = this.__data__;
      if (HJ) {
        var RP = JP[PP];
        return RP === AP ? void 0 : RP
      }
      return JJ.call(JP, PP) ? JP[PP] : void 0
    }, iJ.prototype.has = function(PP) {
      var JP = this.__data__;
      return HJ ? void 0 !== JP[PP] : JJ.call(JP, PP)
    }, iJ.prototype.set = function(PP, JP) {
      return this.__data__[PP] = HJ && void 0 === JP ? AP : JP, this
    }, WJ.prototype.clear = function() {
      this.__data__ = []
    }, WJ.prototype.delete = function(PP) {
      var JP = this.__data__,
        RP = oJ(JP, PP);
      return !(RP < 0) && (RP == JP.length - 1 ? JP.pop() : IJ.call(JP, RP, 1), !0)
    }, WJ.prototype.get = function(PP) {
      var JP = this.__data__,
        RP = oJ(JP, PP);
      return RP < 0 ? void 0 : JP[RP][1]
    }, WJ.prototype.has = function(PP) {
      return oJ(this.__data__, PP) > -1
    }, WJ.prototype.set = function(PP, JP) {
      var RP = this.__data__,
        AP = oJ(RP, PP);
      return AP < 0 ? RP.push([PP, JP]) : RP[AP][1] = JP, this
    }, mJ.prototype.clear = function() {
      this.__data__ = {
        hash: new iJ,
        map: new(zJ || WJ),
        string: new iJ
      }
    }, mJ.prototype.delete = function(PP) {
      return qJ(this, PP).delete(PP)
    }, mJ.prototype.get = function(PP) {
      return qJ(this, PP).get(PP)
    }, mJ.prototype.has = function(PP) {
      return qJ(this, PP).has(PP)
    }, mJ.prototype.set = function(PP, JP) {
      return qJ(this, PP).set(PP, JP), this
    }, OJ.prototype.clear = function() {
      this.__data__ = new WJ
    }, OJ.prototype.delete = function(PP) {
      return this.__data__.delete(PP)
    }, OJ.prototype.get = function(PP) {
      return this.__data__.get(PP)
    }, OJ.prototype.has = function(PP) {
      return this.__data__.has(PP)
    }, OJ.prototype.set = function(PP, JP) {
      var RP = this.__data__;
      if (RP instanceof WJ) {
        var AP = RP.__data__;
        if (!zJ || AP.length < 199) return AP.push([PP, JP]), this;
        RP = this.__data__ = new mJ(AP)
      }
      return RP.set(PP, JP), this
    };
    var dJ = gJ ? MP(gJ, Object) : function() {
        return []
      },
      KJ = function(PP) {
        return RJ.call(PP)
      };

    function BJ(PP, JP) {
      return !!(JP = null == JP ? fP : JP) && ("number" == typeof PP || XP.test(PP)) && PP > -1 && PP % 1 == 0 && PP < JP
    }

    function QJ(PP) {
      var JP = PP && PP.constructor;
      return PP === ("function" == typeof JP && JP.prototype || VP)
    }

    function CJ(PP) {
      if (null != PP) {
        try {
          return PJ.call(PP)
        } catch (JP) {}
        try {
          return PP + ""
        } catch (JP) {}
      }
      return ""
    }

    function MJ(PP, JP) {
      return PP === JP || PP !== PP && JP !== JP
    }(yJ && KJ(new yJ(new ArrayBuffer(1))) != ZP || zJ && KJ(new zJ) != IP || pJ && KJ(pJ.resolve()) != vP || xJ && KJ(new xJ) != zP || LJ && KJ(new LJ) != LP) && (KJ = function(PP) {
      var JP = RJ.call(PP),
        RP = JP == jP ? PP.constructor : void 0,
        AP = RP ? CJ(RP) : void 0;
      if (AP) switch (AP) {
        case ZJ:
          return ZP;
        case nJ:
          return IP;
        case DJ:
          return vP;
        case TJ:
          return zP;
        case hJ:
          return LP
      }
      return JP
    });
    var UJ = Array.isArray;

    function tJ(PP) {
      return null != PP && function(PP) {
        return "number" == typeof PP && PP > -1 && PP % 1 == 0 && PP <= fP
      }(PP.length) && !VJ(PP)
    }
    var bJ = jJ || function() {
      return !1
    };

    function VJ(PP) {
      var JP = EJ(PP) ? RJ.call(PP) : "";
      return JP == lP || JP == wP
    }

    function EJ(PP) {
      var JP = typeof PP;
      return !!PP && ("object" == JP || "function" == JP)
    }

    function uJ(PP) {
      return tJ(PP) ? rJ(PP) : function(PP) {
        if (!QJ(PP)) return vJ(PP);
        var JP = [];
        for (var RP in Object(PP)) JJ.call(PP, RP) && "constructor" != RP && JP.push(RP);
        return JP
      }(PP)
    }
    PP.exports = function(PP) {
      return NJ(PP, !0, !0)
    }
  },
  42380: PP => {
    function JP(PP, JP, RP) {
      for (var AP = PP.length, fP = -1 / 0, sP = 1 / 0, SP = 0; SP < AP; SP++) {
        var GP = (RP[0][SP] - PP[SP]) / JP[SP],
          lP = (RP[1][SP] - PP[SP]) / JP[SP];
        if (GP > lP) {
          var wP = GP;
          GP = lP, lP = wP
        }
        if (lP < fP || GP > sP) return 1 / 0;
        GP > fP && (fP = GP), lP < sP && (sP = lP)
      }
      return fP > sP ? 1 / 0 : fP
    }
    PP.exports = function(PP, RP, AP, fP) {
      var sP = JP(RP, AP, fP);
      if (sP === 1 / 0) PP = null;
      else {
        PP = PP || [];
        for (var SP = 0; SP < RP.length; SP++) PP[SP] = RP[SP] + AP[SP] * sP
      }
      return PP
    }, PP.exports.distance = JP
  },
  41657: (PP, JP, RP) => {
    var AP = RP(41661);

    function fP(PP) {
      for (var JP, RP, fP = 0, sP = PP.length, SP = 0; SP < PP.length;) {
        for (JP = PP[SP], RP = 0; SP < sP && PP[SP] === JP;) ++SP, ++RP;
        fP += AP.log2(RP) / 7 | 0, fP += AP.log2(JP >>> 0) / 7 | 0, fP += 2
      }
      return fP
    }
    JP.size = fP, JP.encode = function(PP, JP) {
      JP || (JP = new Uint8Array(fP(PP)));
      for (var RP, AP, sP = 0, SP = JP.length, GP = 0; GP < PP.length;) {
        for (RP = PP[GP], AP = 0; GP < PP.length && PP[GP] === RP;) ++GP, ++AP;
        for (; sP < SP && AP >= 128;) JP[sP++] = 128 + (127 & AP), AP >>>= 7;
        if (sP >= SP) throw new Error("RLE buffer overflow");
        for (JP[sP++] = AP, RP >>>= 0; sP < SP && RP >= 128;) JP[sP++] = 128 + (127 & RP), RP >>>= 7;
        if (sP >= SP) throw new Error("RLE buffer overflow");
        JP[sP++] = RP
      }
      return JP
    }, JP.decode = function(PP, JP) {
      for (var RP, AP, fP, sP, SP = JP.length, GP = PP.length, lP = 0, wP = 0; wP < GP;) {
        for (RP = 0, AP = 0; wP < GP && PP[wP] >= 128;) RP += (127 & PP[wP++]) << AP, AP += 7;
        if (RP += PP[wP++] << AP, wP >= GP) throw new Error("RLE buffer underrun");
        if (lP + RP > SP) throw new Error("Chunk buffer overflow");
        for (fP = 0, AP = 0; wP < GP && PP[wP] >= 128;) fP += (127 & PP[wP++]) << AP, AP += 7;
        if (wP >= GP) throw new Error("RLE buffer underrun");
        for (fP += PP[wP++] << AP, sP = 0; sP < RP; ++sP) JP[lP++] = fP
      }
      return JP
    }
  },
  41661: (PP, JP) => {
    function RP(PP) {
      var JP = 32;
      return (PP &= -PP) && JP--, 65535 & PP && (JP -= 16), 16711935 & PP && (JP -= 8), 252645135 & PP && (JP -= 4), 858993459 & PP && (JP -= 2), 1431655765 & PP && (JP -= 1), JP
    }
    JP.INT_BITS = 32, JP.INT_MAX = 2147483647, JP.INT_MIN = -1 << 31, JP.sign = function(PP) {
      return (PP > 0) - (PP < 0)
    }, JP.abs = function(PP) {
      var JP = PP >> 31;
      return (PP ^ JP) - JP
    }, JP.min = function(PP, JP) {
      return JP ^ (PP ^ JP) & -(PP < JP)
    }, JP.max = function(PP, JP) {
      return PP ^ (PP ^ JP) & -(PP < JP)
    }, JP.isPow2 = function(PP) {
      return !(PP & PP - 1) && !!PP
    }, JP.log2 = function(PP) {
      var JP, RP;
      return JP = (PP > 65535) << 4, JP |= RP = ((PP >>>= JP) > 255) << 3, JP |= RP = ((PP >>>= RP) > 15) << 2, (JP |= RP = ((PP >>>= RP) > 3) << 1) | (PP >>>= RP) >> 1
    }, JP.log10 = function(PP) {
      return PP >= 1e9 ? 9 : PP >= 1e8 ? 8 : PP >= 1e7 ? 7 : PP >= 1e6 ? 6 : PP >= 1e5 ? 5 : PP >= 1e4 ? 4 : PP >= 1e3 ? 3 : PP >= 100 ? 2 : PP >= 10 ? 1 : 0
    }, JP.popCount = function(PP) {
      return 16843009 * ((PP = (858993459 & (PP -= PP >>> 1 & 1431655765)) + (PP >>> 2 & 858993459)) + (PP >>> 4) & 252645135) >>> 24
    }, JP.countTrailingZeros = RP, JP.nextPow2 = function(PP) {
      return PP += 0 === PP, --PP, PP |= PP >>> 1, PP |= PP >>> 2, PP |= PP >>> 4, PP |= PP >>> 8, (PP |= PP >>> 16) + 1
    }, JP.prevPow2 = function(PP) {
      return PP |= PP >>> 1, PP |= PP >>> 2, PP |= PP >>> 4, PP |= PP >>> 8, (PP |= PP >>> 16) - (PP >>> 1)
    }, JP.parity = function(PP) {
      return PP ^= PP >>> 16, PP ^= PP >>> 8, PP ^= PP >>> 4, 27030 >>> (PP &= 15) & 1
    };
    var AP = new Array(256);
    ! function(PP) {
      for (var JP = 0; JP < 256; ++JP) {
        var RP = JP,
          AP = JP,
          fP = 7;
        for (RP >>>= 1; RP; RP >>>= 1) AP <<= 1, AP |= 1 & RP, --fP;
        PP[JP] = AP << fP & 255
      }
    }(AP), JP.reverse = function(PP) {
      return AP[255 & PP] << 24 | AP[PP >>> 8 & 255] << 16 | AP[PP >>> 16 & 255] << 8 | AP[PP >>> 24 & 255]
    }, JP.interleave2 = function(PP, JP) {
      return (PP = 1431655765 & ((PP = 858993459 & ((PP = 252645135 & ((PP = 16711935 & ((PP &= 65535) | PP << 8)) | PP << 4)) | PP << 2)) | PP << 1)) | (JP = 1431655765 & ((JP = 858993459 & ((JP = 252645135 & ((JP = 16711935 & ((JP &= 65535) | JP << 8)) | JP << 4)) | JP << 2)) | JP << 1)) << 1
    }, JP.deinterleave2 = function(PP, JP) {
      return (PP = 65535 & ((PP = 16711935 & ((PP = 252645135 & ((PP = 858993459 & ((PP = PP >>> JP & 1431655765) | PP >>> 1)) | PP >>> 2)) | PP >>> 4)) | PP >>> 16)) << 16 >> 16
    }, JP.interleave3 = function(PP, JP, RP) {
      return PP = 1227133513 & ((PP = 3272356035 & ((PP = 251719695 & ((PP = 4278190335 & ((PP &= 1023) | PP << 16)) | PP << 8)) | PP << 4)) | PP << 2), (PP |= (JP = 1227133513 & ((JP = 3272356035 & ((JP = 251719695 & ((JP = 4278190335 & ((JP &= 1023) | JP << 16)) | JP << 8)) | JP << 4)) | JP << 2)) << 1) | (RP = 1227133513 & ((RP = 3272356035 & ((RP = 251719695 & ((RP = 4278190335 & ((RP &= 1023) | RP << 16)) | RP << 8)) | RP << 4)) | RP << 2)) << 2
    }, JP.deinterleave3 = function(PP, JP) {
      return (PP = 1023 & ((PP = 4278190335 & ((PP = 251719695 & ((PP = 3272356035 & ((PP = PP >>> JP & 1227133513) | PP >>> 2)) | PP >>> 4)) | PP >>> 8)) | PP >>> 16)) << 22 >> 22
    }, JP.nextCombination = function(PP) {
      var JP = PP | PP - 1;
      return JP + 1 | (~JP & -~JP) - 1 >>> RP(PP) + 1
    }
  },
  41084: (PP, JP, RP) => {
    RP.d(JP, {
      Color3: () => AP.c,
      c: () => AP.g
    });
    var AP = RP(41088);
    (0, AP.h)()
  },
  41681: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    var AP = RP(41688);
    class fP {
      static GetPlanes(PP) {
        const JP = [];
        for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
        return fP.GetPlanesToRef(PP, JP), JP
      }
      static GetNearPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[2], JP.normal.y = RP[7] + RP[6], JP.normal.z = RP[11] + RP[10], JP.d = RP[15] + RP[14], JP.normalize()
      }
      static GetFarPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[2], JP.normal.y = RP[7] - RP[6], JP.normal.z = RP[11] - RP[10], JP.d = RP[15] - RP[14], JP.normalize()
      }
      static GetLeftPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[0], JP.normal.y = RP[7] + RP[4], JP.normal.z = RP[11] + RP[8], JP.d = RP[15] + RP[12], JP.normalize()
      }
      static GetRightPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[0], JP.normal.y = RP[7] - RP[4], JP.normal.z = RP[11] - RP[8], JP.d = RP[15] - RP[12], JP.normalize()
      }
      static GetTopPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[1], JP.normal.y = RP[7] - RP[5], JP.normal.z = RP[11] - RP[9], JP.d = RP[15] - RP[13], JP.normalize()
      }
      static GetBottomPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[1], JP.normal.y = RP[7] + RP[5], JP.normal.z = RP[11] + RP[9], JP.d = RP[15] + RP[13], JP.normalize()
      }
      static GetPlanesToRef(PP, JP) {
        fP.GetNearPlaneToRef(PP, JP[0]), fP.GetFarPlaneToRef(PP, JP[1]), fP.GetLeftPlaneToRef(PP, JP[2]), fP.GetRightPlaneToRef(PP, JP[3]), fP.GetTopPlaneToRef(PP, JP[4]), fP.GetBottomPlaneToRef(PP, JP[5])
      }
      static IsPointInFrustum(PP, JP) {
        for (let RP = 0; RP < 6; RP++)
          if (JP[RP].dotCoordinate(PP) < 0) return !1;
        return !0
      }
    }
  },
  41688: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(40968);
    class fP {
      constructor(PP, JP, RP, fP) {
        this.normal = new AP.s(PP, JP, RP), this.d = fP
      }
      sGP() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new fP(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let PP = this.normal.getHashCode();
        return PP = 397 * PP ^ this.d, PP
      }
      normalize() {
        const PP = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let JP = 0;
        return 0 !== PP && (JP = 1 / PP), this.normal.x *= JP, this.normal.y *= JP, this.normal.z *= JP, this.d *= JP, this
      }
      transform(PP) {
        const JP = fP._TmpMatrix;
        PP.invertToRef(JP);
        const RP = JP.m,
          AP = this.normal.x,
          sP = this.normal.y,
          SP = this.normal.z,
          GP = this.d,
          lP = AP * RP[0] + sP * RP[1] + SP * RP[2] + GP * RP[3],
          wP = AP * RP[4] + sP * RP[5] + SP * RP[6] + GP * RP[7],
          IP = AP * RP[8] + sP * RP[9] + SP * RP[10] + GP * RP[11],
          gP = AP * RP[12] + sP * RP[13] + SP * RP[14] + GP * RP[15];
        return new fP(lP, wP, IP, gP)
      }
      dotCoordinate(PP) {
        return this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z + this.d
      }
      copyFromPoints(PP, JP, RP) {
        const AP = JP.x - PP.x,
          fP = JP.y - PP.y,
          sP = JP.z - PP.z,
          SP = RP.x - PP.x,
          GP = RP.y - PP.y,
          lP = RP.z - PP.z,
          wP = fP * lP - sP * GP,
          IP = sP * SP - AP * lP,
          gP = AP * GP - fP * SP,
          jP = Math.sqrt(wP * wP + IP * IP + gP * gP);
        let vP;
        return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
      }
      isFrontFacingTo(PP, JP) {
        return AP.s.Dot(this.normal, PP) <= JP
      }
      signedDistanceTo(PP) {
        return AP.s.Dot(PP, this.normal) + this.d
      }
      static FromArray(PP) {
        return new fP(PP[0], PP[1], PP[2], PP[3])
      }
      static FromPoints(PP, JP, RP) {
        const AP = new fP(0, 0, 0, 0);
        return AP.copyFromPoints(PP, JP, RP), AP
      }
      static FromPositionAndNormal(PP, JP) {
        const RP = new fP(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(PP, JP, RP)
      }
      static FromPositionAndNormalToRef(PP, JP, RP) {
        return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
      }
      static SignedDistanceToPlaneFromPositionAndNormal(PP, JP, RP) {
        const fP = -(JP.x * PP.x + JP.y * PP.y + JP.z * PP.z);
        return AP.s.Dot(RP, JP) + fP
      }
    }
    fP._TmpMatrix = AP.d.Identity()
  },
  40965: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      Matrix: () => AP.d,
      Quaternion: () => AP.g,
      RegisterMathVector: () => AP.j,
      TmpVectors: () => AP.m,
      Vector2: () => AP.o,
      Cy: () => AP.s,
      Vector4: () => AP.v
    });
    var AP = RP(40968);
    (0, AP.j)()
  },
  42036: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    class AP {
      constructor(PP, JP, RP, AP) {
        this.x = PP, this.y = JP, this.width = RP, this.height = AP
      }
      toGlobal(PP, JP) {
        return new AP(this.x * PP, this.y * JP, this.width * PP, this.height * JP)
      }
      toGlobalToRef(PP, JP, RP) {
        return RP.x = this.x * PP, RP.y = this.y * JP, RP.width = this.width * PP, RP.height = this.height * JP, this
      }
      clone() {
        return new AP(this.x, this.y, this.width, this.height)
      }
    }
  },
  41835: (PP, JP, RP) => {
    function AP() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (PP => {
        const JP = 16 * Math.random() | 0;
        return ("x" === PP ? JP : 3 & JP | 8).toString(16)
      }))
    }
    RP.d(JP, {
      e: () => AP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);