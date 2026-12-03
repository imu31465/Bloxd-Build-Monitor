/*! For license information please see 0vgmun.288.ef0d0885.chunk.js.LICENSE.txt */
export const id = 288;
export const ids = [288, 295];
export const modules = {
  41465: II => {
    II.exports = function(II) {
      return null != II && null != II.constructor && "function" === typeof II.constructor.isBuffer && II.constructor.isBuffer(II)
    }
  },
  41451: (II, RI, sI) => {
    var WI = sI(41453),
      QI = sI(41457),
      TI = sI(41465);
    sI.g.__TYPEDARRAY_POOL || (sI.g.__TYPEDARRAY_POOL = {
      UINT8: QI([32, 0]),
      UINT16: QI([32, 0]),
      UINT32: QI([32, 0]),
      INT8: QI([32, 0]),
      INT16: QI([32, 0]),
      INT32: QI([32, 0]),
      FLOAT: QI([32, 0]),
      DOUBLE: QI([32, 0]),
      DATA: QI([32, 0]),
      UINT8C: QI([32, 0]),
      BUFFER: QI([32, 0])
    });
    var eI = "undefined" !== typeof Uint8ClampedArray,
      gI = sI.g.__TYPEDARRAY_POOL;
    gI.UINT8C || (gI.UINT8C = QI([32, 0])), gI.BUFFER || (gI.BUFFER = QI([32, 0]));
    var MI = gI.DATA,
      OI = gI.BUFFER;

    function lI(II) {
      if (II) {
        var RI = II.length || II.byteLength,
          sI = WI.log2(RI);
        MI[sI].push(II)
      }
    }

    function AI(II) {
      II = WI.nextPow2(II);
      var RI = WI.log2(II),
        sI = MI[RI];
      return sI.length > 0 ? sI.pop() : new ArrayBuffer(II)
    }

    function cI(II) {
      return new Uint8Array(AI(II), 0, II)
    }

    function zI(II) {
      return new Uint16Array(AI(2 * II), 0, II)
    }

    function JI(II) {
      return new Uint32Array(AI(4 * II), 0, II)
    }

    function qI(II) {
      return new Int8Array(AI(II), 0, II)
    }

    function XI(II) {
      return new Int16Array(AI(2 * II), 0, II)
    }

    function wI(II) {
      return new Int32Array(AI(4 * II), 0, II)
    }

    function EI(II) {
      return new Float32Array(AI(4 * II), 0, II)
    }

    function kI(II) {
      return new Float64Array(AI(8 * II), 0, II)
    }

    function bI(II) {
      return eI ? new Uint8ClampedArray(AI(II), 0, II) : cI(II)
    }

    function xI(II) {
      return new DataView(AI(II), 0, II)
    }
    RI.free = function(II) {
      if (TI(II)) OI[WI.log2(II.length)].push(II);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(II) && (II = II.buffer), !II) return;
        var RI = II.length || II.byteLength,
          sI = 0 | WI.log2(RI);
        MI[sI].push(II)
      }
    }, RI.freeUint8 = RI.freeUint16 = RI.freeUint32 = RI.freeInt8 = RI.freeInt16 = RI.freeInt32 = RI.freeFloat32 = RI.freeFloat = RI.freeFloat64 = RI.freeDouble = RI.freeUint8Clamped = RI.freeDataView = function(II) {
      lI(II.buffer)
    }, RI.freeArrayBuffer = lI, RI.freeBuffer = function(II) {
      OI[WI.log2(II.length)].push(II)
    }, RI.malloc = function(II, RI) {
      if (void 0 === RI || "arraybuffer" === RI) return AI(II);
      switch (RI) {
        case "uint8":
          return cI(II);
        case "uint16":
          return zI(II);
        case "uint32":
          return JI(II);
        case "int8":
          return qI(II);
        case "int16":
          return XI(II);
        case "int32":
          return wI(II);
        case "float":
        case "float32":
          return EI(II);
        case "double":
        case "float64":
          return kI(II);
        case "uint8_clamped":
          return bI(II);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return xI(II);
        default:
          return null
      }
      return null
    }, RI.mallocArrayBuffer = AI, RI.mallocUint8 = cI, RI.mallocUint16 = zI, RI.mallocUint32 = JI, RI.mallocInt8 = qI, RI.mallocInt16 = XI, RI.mallocInt32 = wI, RI.mallocFloat32 = RI.mallocFloat = EI, RI.mallocFloat64 = RI.mallocDouble = kI, RI.mallocUint8Clamped = bI, RI.mallocDataView = xI, RI.clearCache = function() {
      for (var II = 0; II < 32; ++II) gI.UINT8[II].length = 0, gI.UINT16[II].length = 0, gI.UINT32[II].length = 0, gI.INT8[II].length = 0, gI.INT16[II].length = 0, gI.INT32[II].length = 0, gI.FLOAT[II].length = 0, gI.DOUBLE[II].length = 0, gI.UINT8C[II].length = 0, MI[II].length = 0, OI[II].length = 0
    }
  },
  41453: (II, RI) => {
    function sI(II) {
      var RI = 32;
      return (II &= -II) && RI--, 65535 & II && (RI -= 16), 16711935 & II && (RI -= 8), 252645135 & II && (RI -= 4), 858993459 & II && (RI -= 2), 1431655765 & II && (RI -= 1), RI
    }
    RI.INT_BITS = 32, RI.INT_MAX = 2147483647, RI.INT_MIN = -1 << 31, RI.sign = function(II) {
      return (II > 0) - (II < 0)
    }, RI.abs = function(II) {
      var RI = II >> 31;
      return (II ^ RI) - RI
    }, RI.min = function(II, RI) {
      return RI ^ (II ^ RI) & -(II < RI)
    }, RI.max = function(II, RI) {
      return II ^ (II ^ RI) & -(II < RI)
    }, RI.isPow2 = function(II) {
      return !(II & II - 1) && !!II
    }, RI.log2 = function(II) {
      var RI, sI;
      return RI = (II > 65535) << 4, RI |= sI = ((II >>>= RI) > 255) << 3, RI |= sI = ((II >>>= sI) > 15) << 2, (RI |= sI = ((II >>>= sI) > 3) << 1) | (II >>>= sI) >> 1
    }, RI.log10 = function(II) {
      return II >= 1e9 ? 9 : II >= 1e8 ? 8 : II >= 1e7 ? 7 : II >= 1e6 ? 6 : II >= 1e5 ? 5 : II >= 1e4 ? 4 : II >= 1e3 ? 3 : II >= 100 ? 2 : II >= 10 ? 1 : 0
    }, RI.popCount = function(II) {
      return 16843009 * ((II = (858993459 & (II -= II >>> 1 & 1431655765)) + (II >>> 2 & 858993459)) + (II >>> 4) & 252645135) >>> 24
    }, RI.countTrailingZeros = sI, RI.nextPow2 = function(II) {
      return II += 0 === II, --II, II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) + 1
    }, RI.prevPow2 = function(II) {
      return II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) - (II >>> 1)
    }, RI.parity = function(II) {
      return II ^= II >>> 16, II ^= II >>> 8, II ^= II >>> 4, 27030 >>> (II &= 15) & 1
    };
    var WI = new Array(256);
    ! function(II) {
      for (var RI = 0; RI < 256; ++RI) {
        var sI = RI,
          WI = RI,
          QI = 7;
        for (sI >>>= 1; sI; sI >>>= 1) WI <<= 1, WI |= 1 & sI, --QI;
        II[RI] = WI << QI & 255
      }
    }(WI), RI.reverse = function(II) {
      return WI[255 & II] << 24 | WI[II >>> 8 & 255] << 16 | WI[II >>> 16 & 255] << 8 | WI[II >>> 24 & 255]
    }, RI.interleave2 = function(II, RI) {
      return (II = 1431655765 & ((II = 858993459 & ((II = 252645135 & ((II = 16711935 & ((II &= 65535) | II << 8)) | II << 4)) | II << 2)) | II << 1)) | (RI = 1431655765 & ((RI = 858993459 & ((RI = 252645135 & ((RI = 16711935 & ((RI &= 65535) | RI << 8)) | RI << 4)) | RI << 2)) | RI << 1)) << 1
    }, RI.deinterleave2 = function(II, RI) {
      return (II = 65535 & ((II = 16711935 & ((II = 252645135 & ((II = 858993459 & ((II = II >>> RI & 1431655765) | II >>> 1)) | II >>> 2)) | II >>> 4)) | II >>> 16)) << 16 >> 16
    }, RI.interleave3 = function(II, RI, sI) {
      return II = 1227133513 & ((II = 3272356035 & ((II = 251719695 & ((II = 4278190335 & ((II &= 1023) | II << 16)) | II << 8)) | II << 4)) | II << 2), (II |= (RI = 1227133513 & ((RI = 3272356035 & ((RI = 251719695 & ((RI = 4278190335 & ((RI &= 1023) | RI << 16)) | RI << 8)) | RI << 4)) | RI << 2)) << 1) | (sI = 1227133513 & ((sI = 3272356035 & ((sI = 251719695 & ((sI = 4278190335 & ((sI &= 1023) | sI << 16)) | sI << 8)) | sI << 4)) | sI << 2)) << 2
    }, RI.deinterleave3 = function(II, RI) {
      return (II = 1023 & ((II = 4278190335 & ((II = 251719695 & ((II = 3272356035 & ((II = II >>> RI & 1227133513) | II >>> 2)) | II >>> 4)) | II >>> 8)) | II >>> 16)) << 22 >> 22
    }, RI.nextCombination = function(II) {
      var RI = II | II - 1;
      return RI + 1 | (~RI & -~RI) - 1 >>> sI(II) + 1
    }
  },
  41442: (II, RI, sI) => {
    II.exports = function(II, RI, sI) {
      switch (arguments.length) {
        case 1:
          return WI = [], OI(QI = II, QI, lI, !0), WI;
        case 2:
          return "function" === typeof RI ? OI(II, II, RI, !0) : function(II, RI) {
            return WI = [], OI(II, RI, lI, !1), WI
          }(II, RI);
        case 3:
          return OI(II, RI, sI, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var QI
    };
    var WI, QI = sI(41451),
      TI = sI(41467),
      eI = sI(41481);

    function gI(II, RI) {
      for (var sI = 0; sI < II; ++sI)
        if (!(RI[sI] <= RI[sI + II])) return !0;
      return !1
    }

    function MI(II, RI, sI, WI) {
      for (var QI = 0, TI = 0, eI = 0, MI = II.length; eI < MI; ++eI) {
        var OI = II[eI];
        if (!gI(RI, OI)) {
          for (var lI = 0; lI < 2 * RI; ++lI) sI[QI++] = OI[lI];
          WI[TI++] = eI
        }
      }
      return TI
    }

    function OI(II, RI, sI, WI) {
      var gI = II.length,
        OI = RI.length;
      if (!(gI <= 0 || OI <= 0)) {
        var lI = II[0].length >>> 1;
        if (!(lI <= 0)) {
          var AI, cI = QI.mallocDouble(2 * lI * gI),
            zI = QI.mallocInt32(gI);
          if ((gI = MI(II, lI, cI, zI)) > 0) {
            if (1 === lI && WI) TI.init(gI), AI = TI.sweepComplete(lI, sI, 0, gI, cI, zI, 0, gI, cI, zI);
            else {
              var JI = QI.mallocDouble(2 * lI * OI),
                qI = QI.mallocInt32(OI);
              (OI = MI(RI, lI, JI, qI)) > 0 && (TI.init(gI + OI), AI = 1 === lI ? TI.sweepBipartite(lI, sI, 0, gI, cI, zI, 0, OI, JI, qI) : eI(lI, sI, WI, gI, cI, zI, OI, JI, qI), QI.free(JI), QI.free(qI))
            }
            QI.free(cI), QI.free(zI)
          }
          return AI
        }
      }
    }

    function lI(II, RI) {
      WI.push([II, RI])
    }
  },
  41487: (II, RI) => {
    var sI = "d",
      WI = "ax",
      QI = "fp",
      TI = "es",
      eI = "rs",
      gI = "re",
      MI = "rb",
      OI = "bs",
      lI = "be",
      AI = "bb",
      cI = [sI, WI, "vv", eI, gI, MI, "ri", OI, lI, AI, "bi"];

    function zI(II) {
      var RI = "bruteForce" + (II ? "Full" : "Partial"),
        WI = [],
        eI = cI.slice();
      II || eI.splice(3, 0, QI);
      var gI = ["function " + RI + "(" + eI.join() + "){"];

      function MI(RI, QI) {
        var eI = function(II, RI, WI) {
          var QI = "bruteForce" + (II ? "Red" : "Blue") + (RI ? "Flip" : "") + (WI ? "Full" : ""),
            eI = ["function ", QI, "(", cI.join(), "){", "var ", TI, "=2*", sI, ";"],
            gI = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            MI = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (WI ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return II ? eI.push(gI, "Q", ":", MI) : eI.push(MI, "Q", ":", gI), WI ? eI.push("if(y1<x0||x1<y0)continue;") : RI ? eI.push("if(y0<=x0||x1<y0)continue;") : eI.push("if(y0<x0||x1<y0)continue;"), eI.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), RI ? eI.push("yi,xi") : eI.push("xi,yi"), eI.push(");if(rv!==void 0)return rv;}}}"), {
            name: QI,
            code: eI.join("")
          }
        }(RI, QI, II);
        WI.push(eI.code), gI.push("return " + eI.name + "(" + cI.join() + ");")
      }
      gI.push("if(re-rs>be-bs){"), II ? (MI(!0, !1), gI.push("}else{"), MI(!1, !1)) : (gI.push("if(fp){"), MI(!0, !0), gI.push("}else{"), MI(!0, !1), gI.push("}}else{if(fp){"), MI(!1, !0), gI.push("}else{"), MI(!1, !1), gI.push("}")), gI.push("}}return " + RI);
      var OI = WI.join("") + gI.join("");
      return new Function(OI)()
    }
    RI.partial = zI(!1), RI.full = zI(!0)
  },
  41481: (II, RI, sI) => {
    II.exports = function(II, RI, sI, TI, lI, rI, dI, jI, nI) {
      ! function(II, RI) {
        var sI = 8 * QI.log2(RI + 1) * (II + 1) | 0,
          TI = QI.nextPow2(bI * sI);
        SI.length < TI && (WI.free(SI), SI = WI.mallocInt32(TI));
        var eI = QI.nextPow2(xI * sI);
        HI.length < eI && (WI.free(HI), HI = WI.mallocDouble(eI))
      }(II, TI + dI);
      var ZI, LI = 0,
        CI = 2 * II;
      pI(LI++, 0, 0, TI, 0, dI, sI ? 16 : 0, -1 / 0, 1 / 0), sI || pI(LI++, 0, 0, dI, 0, TI, 1, -1 / 0, 1 / 0);
      for (; LI > 0;) {
        var FI = (LI -= 1) * bI,
          iI = SI[FI],
          mI = SI[FI + 1],
          VI = SI[FI + 2],
          DI = SI[FI + 3],
          BI = SI[FI + 4],
          tI = SI[FI + 5],
          fI = LI * xI,
          YI = HI[fI],
          UI = HI[fI + 1],
          GI = 1 & tI,
          uI = !!(16 & tI),
          NI = lI,
          aI = rI,
          oI = jI,
          PI = nI;
        if (GI && (NI = jI, aI = nI, oI = lI, PI = rI), !(2 & tI && mI >= (VI = XI(II, iI, mI, VI, NI, aI, UI))) && !(4 & tI && (mI = wI(II, iI, mI, VI, NI, aI, YI)) >= VI)) {
          var yI = VI - mI,
            hI = BI - DI;
          if (uI) {
            if (II * yI * (yI + hI) < zI) {
              if (void 0 !== (ZI = MI.scanComplete(II, iI, RI, mI, VI, NI, aI, DI, BI, oI, PI))) return ZI;
              continue
            }
          } else {
            if (II * Math.min(yI, hI) < AI) {
              if (void 0 !== (ZI = eI(II, iI, RI, GI, mI, VI, NI, aI, DI, BI, oI, PI))) return ZI;
              continue
            }
            if (II * yI * hI < cI) {
              if (void 0 !== (ZI = MI.scanBipartite(II, iI, RI, GI, mI, VI, NI, aI, DI, BI, oI, PI))) return ZI;
              continue
            }
          }
          var IR = JI(II, iI, mI, VI, NI, aI, YI, UI);
          if (mI < IR)
            if (II * (IR - mI) < AI) {
              if (void 0 !== (ZI = gI(II, iI + 1, RI, mI, IR, NI, aI, DI, BI, oI, PI))) return ZI
            } else if (iI === II - 2) {
            if (void 0 !== (ZI = GI ? MI.sweepBipartite(II, RI, DI, BI, oI, PI, mI, IR, NI, aI) : MI.sweepBipartite(II, RI, mI, IR, NI, aI, DI, BI, oI, PI))) return ZI
          } else pI(LI++, iI + 1, mI, IR, DI, BI, GI, -1 / 0, 1 / 0), pI(LI++, iI + 1, DI, BI, mI, IR, 1 ^ GI, -1 / 0, 1 / 0);
          if (IR < VI) {
            var RR = OI(II, iI, DI, BI, oI, PI),
              sR = oI[CI * RR + iI],
              WR = qI(II, iI, RR, BI, oI, PI, sR);
            if (WR < BI && pI(LI++, iI, IR, VI, WR, BI, (4 | GI) + (uI ? 16 : 0), sR, UI), DI < RR && pI(LI++, iI, IR, VI, DI, RR, (2 | GI) + (uI ? 16 : 0), YI, sR), RR + 1 === WR) {
              if (void 0 !== (ZI = uI ? KI(II, iI, RI, IR, VI, NI, aI, RR, oI, PI[RR]) : vI(II, iI, RI, GI, IR, VI, NI, aI, RR, oI, PI[RR]))) return ZI
            } else if (RR < WR) {
              var QR;
              if (uI) {
                if (IR < (QR = EI(II, iI, IR, VI, NI, aI, sR))) {
                  var TR = qI(II, iI, IR, QR, NI, aI, sR);
                  if (iI === II - 2) {
                    if (IR < TR && void 0 !== (ZI = MI.sweepComplete(II, RI, IR, TR, NI, aI, RR, WR, oI, PI))) return ZI;
                    if (TR < QR && void 0 !== (ZI = MI.sweepBipartite(II, RI, TR, QR, NI, aI, RR, WR, oI, PI))) return ZI
                  } else IR < TR && pI(LI++, iI + 1, IR, TR, RR, WR, 16, -1 / 0, 1 / 0), TR < QR && (pI(LI++, iI + 1, TR, QR, RR, WR, 0, -1 / 0, 1 / 0), pI(LI++, iI + 1, RR, WR, TR, QR, 1, -1 / 0, 1 / 0))
                }
              } else IR < (QR = GI ? kI(II, iI, IR, VI, NI, aI, sR) : EI(II, iI, IR, VI, NI, aI, sR)) && (iI === II - 2 ? ZI = GI ? MI.sweepBipartite(II, RI, RR, WR, oI, PI, IR, QR, NI, aI) : MI.sweepBipartite(II, RI, IR, QR, NI, aI, RR, WR, oI, PI) : (pI(LI++, iI + 1, IR, QR, RR, WR, GI, -1 / 0, 1 / 0), pI(LI++, iI + 1, RR, WR, IR, QR, 1 ^ GI, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var WI = sI(41451),
      QI = sI(41453),
      TI = sI(41487),
      eI = TI.partial,
      gI = TI.full,
      MI = sI(41467),
      OI = sI(41490),
      lI = sI(41494),
      AI = 128,
      cI = 1 << 22,
      zI = 1 << 22,
      JI = lI("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      qI = lI("lo===p0", ["p0"]),
      XI = lI("lo<p0", ["p0"]),
      wI = lI("hi<=p0", ["p0"]),
      EI = lI("lo<=p0&&p0<=hi", ["p0"]),
      kI = lI("lo<p0&&p0<=hi", ["p0"]),
      bI = 6,
      xI = 2,
      SI = WI.mallocInt32(1024),
      HI = WI.mallocDouble(1024);

    function pI(II, RI, sI, WI, QI, TI, eI, gI, MI) {
      var OI = bI * II;
      SI[OI] = RI, SI[OI + 1] = sI, SI[OI + 2] = WI, SI[OI + 3] = QI, SI[OI + 4] = TI, SI[OI + 5] = eI;
      var lI = xI * II;
      HI[lI] = gI, HI[lI + 1] = MI
    }

    function vI(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI) {
      var AI = 2 * II,
        cI = MI * AI,
        zI = OI[cI + RI];
      II: for (var JI = QI, qI = QI * AI; JI < TI; ++JI, qI += AI) {
        var XI = eI[qI + RI],
          wI = eI[qI + RI + II];
        if (!(zI < XI || wI < zI) && (!WI || zI !== XI)) {
          for (var EI, kI = gI[JI], bI = RI + 1; bI < II; ++bI) {
            XI = eI[qI + bI], wI = eI[qI + bI + II];
            var xI = OI[cI + bI],
              SI = OI[cI + bI + II];
            if (wI < xI || SI < XI) continue II
          }
          if (void 0 !== (EI = WI ? sI(lI, kI) : sI(kI, lI))) return EI
        }
      }
    }

    function KI(II, RI, sI, WI, QI, TI, eI, gI, MI, OI) {
      var lI = 2 * II,
        AI = gI * lI,
        cI = MI[AI + RI];
      II: for (var zI = WI, JI = WI * lI; zI < QI; ++zI, JI += lI) {
        var qI = eI[zI];
        if (qI !== OI) {
          var XI = TI[JI + RI],
            wI = TI[JI + RI + II];
          if (!(cI < XI || wI < cI)) {
            for (var EI = RI + 1; EI < II; ++EI) {
              XI = TI[JI + EI], wI = TI[JI + EI + II];
              var kI = MI[AI + EI],
                bI = MI[AI + EI + II];
              if (wI < kI || bI < XI) continue II
            }
            var xI = sI(qI, OI);
            if (void 0 !== xI) return xI
          }
        }
      }
    }
  },
  41490: (II, RI, sI) => {
    II.exports = function(II, RI, sI, eI, gI, MI) {
      if (eI <= sI + 1) return sI;
      var OI = sI,
        lI = eI,
        AI = eI + sI >>> 1,
        cI = 2 * II,
        zI = AI,
        JI = gI[cI * AI + RI];
      for (; OI < lI;) {
        if (lI - OI < QI) {
          TI(II, RI, OI, lI, gI, MI), JI = gI[cI * AI + RI];
          break
        }
        var qI = lI - OI,
          XI = Math.random() * qI + OI | 0,
          wI = gI[cI * XI + RI],
          EI = Math.random() * qI + OI | 0,
          kI = gI[cI * EI + RI],
          bI = Math.random() * qI + OI | 0,
          xI = gI[cI * bI + RI];
        wI <= kI ? xI >= kI ? (zI = EI, JI = kI) : wI >= xI ? (zI = XI, JI = wI) : (zI = bI, JI = xI) : kI >= xI ? (zI = EI, JI = kI) : xI >= wI ? (zI = XI, JI = wI) : (zI = bI, JI = xI);
        for (var SI = cI * (lI - 1), HI = cI * zI, pI = 0; pI < cI; ++pI, ++SI, ++HI) {
          var vI = gI[SI];
          gI[SI] = gI[HI], gI[HI] = vI
        }
        var KI = MI[lI - 1];
        MI[lI - 1] = MI[zI], MI[zI] = KI;
        for (SI = cI * (lI - 1), HI = cI * (zI = WI(II, RI, OI, lI - 1, gI, MI, JI)), pI = 0; pI < cI; ++pI, ++SI, ++HI) {
          vI = gI[SI];
          gI[SI] = gI[HI], gI[HI] = vI
        }
        KI = MI[lI - 1];
        if (MI[lI - 1] = MI[zI], MI[zI] = KI, AI < zI) {
          for (lI = zI - 1; OI < lI && gI[cI * (lI - 1) + RI] === JI;) lI -= 1;
          lI += 1
        } else {
          if (!(zI < AI)) break;
          for (OI = zI + 1; OI < lI && gI[cI * OI + RI] === JI;) OI += 1
        }
      }
      return WI(II, RI, sI, AI, gI, MI, gI[cI * AI + RI])
    };
    var WI = sI(41494)("lo<p0", ["p0"]),
      QI = 8;

    function TI(II, RI, sI, WI, QI, TI) {
      for (var eI = 2 * II, gI = eI * (sI + 1) + RI, MI = sI + 1; MI < WI; ++MI, gI += eI)
        for (var OI = QI[gI], lI = MI, AI = eI * (MI - 1); lI > sI && QI[AI + RI] > OI; --lI, AI -= eI) {
          for (var cI = AI, zI = AI + eI, JI = 0; JI < eI; ++JI, ++cI, ++zI) {
            var qI = QI[cI];
            QI[cI] = QI[zI], QI[zI] = qI
          }
          var XI = TI[lI];
          TI[lI] = TI[lI - 1], TI[lI - 1] = XI
        }
    }
  },
  41494: II => {
    II.exports = function(II, sI) {
      var WI = "abcdef".split("").concat(sI),
        QI = [];
      II.indexOf("lo") >= 0 && QI.push("lo=e[k+n]");
      II.indexOf("hi") >= 0 && QI.push("hi=e[k+o]");
      return WI.push(RI.replace("_", QI.join()).replace("$", II)), Function.apply(void 0, WI)
    };
    var RI = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  41475: II => {
    II.exports = function(II, WI) {
      WI <= 4 * RI ? sI(0, WI - 1, II) : OI(0, WI - 1, II)
    };
    var RI = 32;

    function sI(II, RI, sI) {
      for (var WI = 2 * (II + 1), QI = II + 1; QI <= RI; ++QI) {
        for (var TI = sI[WI++], eI = sI[WI++], gI = QI, MI = WI - 2; gI-- > II;) {
          var OI = sI[MI - 2],
            lI = sI[MI - 1];
          if (OI < TI) break;
          if (OI === TI && lI < eI) break;
          sI[MI] = OI, sI[MI + 1] = lI, MI -= 2
        }
        sI[MI] = TI, sI[MI + 1] = eI
      }
    }

    function WI(II, RI, sI) {
      RI *= 2;
      var WI = sI[II *= 2],
        QI = sI[II + 1];
      sI[II] = sI[RI], sI[II + 1] = sI[RI + 1], sI[RI] = WI, sI[RI + 1] = QI
    }

    function QI(II, RI, sI) {
      RI *= 2, sI[II *= 2] = sI[RI], sI[II + 1] = sI[RI + 1]
    }

    function TI(II, RI, sI, WI) {
      RI *= 2, sI *= 2;
      var QI = WI[II *= 2],
        TI = WI[II + 1];
      WI[II] = WI[RI], WI[II + 1] = WI[RI + 1], WI[RI] = WI[sI], WI[RI + 1] = WI[sI + 1], WI[sI] = QI, WI[sI + 1] = TI
    }

    function eI(II, RI, sI, WI, QI) {
      RI *= 2, QI[II *= 2] = QI[RI], QI[RI] = sI, QI[II + 1] = QI[RI + 1], QI[RI + 1] = WI
    }

    function gI(II, RI, sI) {
      RI *= 2;
      var WI = sI[II *= 2],
        QI = sI[RI];
      return !(WI < QI) && (WI !== QI || sI[II + 1] > sI[RI + 1])
    }

    function MI(II, RI, sI, WI) {
      var QI = WI[II *= 2];
      return QI < RI || QI === RI && WI[II + 1] < sI
    }

    function OI(II, lI, AI) {
      var cI = (lI - II + 1) / 6 | 0,
        zI = II + cI,
        JI = lI - cI,
        qI = II + lI >> 1,
        XI = qI - cI,
        wI = qI + cI,
        EI = zI,
        kI = XI,
        bI = qI,
        xI = wI,
        SI = JI,
        HI = II + 1,
        pI = lI - 1,
        vI = 0;
      gI(EI, kI, AI) && (vI = EI, EI = kI, kI = vI), gI(xI, SI, AI) && (vI = xI, xI = SI, SI = vI), gI(EI, bI, AI) && (vI = EI, EI = bI, bI = vI), gI(kI, bI, AI) && (vI = kI, kI = bI, bI = vI), gI(EI, xI, AI) && (vI = EI, EI = xI, xI = vI), gI(bI, xI, AI) && (vI = bI, bI = xI, xI = vI), gI(kI, SI, AI) && (vI = kI, kI = SI, SI = vI), gI(kI, bI, AI) && (vI = kI, kI = bI, bI = vI), gI(xI, SI, AI) && (vI = xI, xI = SI, SI = vI);
      for (var KI = AI[2 * kI], rI = AI[2 * kI + 1], dI = AI[2 * xI], jI = AI[2 * xI + 1], nI = 2 * EI, ZI = 2 * bI, LI = 2 * SI, CI = 2 * zI, FI = 2 * qI, iI = 2 * JI, mI = 0; mI < 2; ++mI) {
        var VI = AI[nI + mI],
          DI = AI[ZI + mI],
          BI = AI[LI + mI];
        AI[CI + mI] = VI, AI[FI + mI] = DI, AI[iI + mI] = BI
      }
      QI(XI, II, AI), QI(wI, lI, AI);
      for (var tI = HI; tI <= pI; ++tI)
        if (MI(tI, KI, rI, AI)) tI !== HI && WI(tI, HI, AI), ++HI;
        else if (!MI(tI, dI, jI, AI))
        for (;;) {
          if (MI(pI, dI, jI, AI)) {
            MI(pI, KI, rI, AI) ? (TI(tI, HI, pI, AI), ++HI, --pI) : (WI(tI, pI, AI), --pI);
            break
          }
          if (--pI < tI) break
        }
      eI(II, HI - 1, KI, rI, AI), eI(lI, pI + 1, dI, jI, AI), HI - 2 - II <= RI ? sI(II, HI - 2, AI) : OI(II, HI - 2, AI), lI - (pI + 2) <= RI ? sI(pI + 2, lI, AI) : OI(pI + 2, lI, AI), pI - HI <= RI ? sI(HI, pI, AI) : OI(HI, pI, AI)
    }
  },
  41467: (II, RI, sI) => {
    II.exports = {
      init: function(II) {
        var RI = QI.nextPow2(II);
        MI.length < RI && (WI.free(MI), MI = WI.mallocInt32(RI));
        OI.length < RI && (WI.free(OI), OI = WI.mallocInt32(RI));
        lI.length < RI && (WI.free(lI), lI = WI.mallocInt32(RI));
        AI.length < RI && (WI.free(AI), AI = WI.mallocInt32(RI));
        cI.length < RI && (WI.free(cI), cI = WI.mallocInt32(RI));
        zI.length < RI && (WI.free(zI), zI = WI.mallocInt32(RI));
        var sI = 8 * RI;
        JI.length < sI && (WI.free(JI), JI = WI.mallocDouble(sI))
      },
      sweepBipartite: function(II, RI, sI, WI, QI, gI, cI, zI, wI, EI) {
        for (var kI = 0, bI = 2 * II, xI = II - 1, SI = bI - 1, HI = sI; HI < WI; ++HI) {
          var pI = gI[HI],
            vI = bI * HI;
          JI[kI++] = QI[vI + xI], JI[kI++] = -(pI + 1), JI[kI++] = QI[vI + SI], JI[kI++] = pI
        }
        for (HI = cI; HI < zI; ++HI) {
          pI = EI[HI] + eI;
          var KI = bI * HI;
          JI[kI++] = wI[KI + xI], JI[kI++] = -pI, JI[kI++] = wI[KI + SI], JI[kI++] = pI
        }
        var rI = kI >>> 1;
        TI(JI, rI);
        var dI = 0,
          jI = 0;
        for (HI = 0; HI < rI; ++HI) {
          var nI = 0 | JI[2 * HI + 1];
          if (nI >= eI) qI(lI, AI, jI--, nI = nI - eI | 0);
          else if (nI >= 0) qI(MI, OI, dI--, nI);
          else if (nI <= -eI) {
            nI = -nI - eI | 0;
            for (var ZI = 0; ZI < dI; ++ZI) {
              if (void 0 !== (LI = RI(MI[ZI], nI))) return LI
            }
            XI(lI, AI, jI++, nI)
          } else {
            nI = -nI - 1 | 0;
            for (ZI = 0; ZI < jI; ++ZI) {
              var LI;
              if (void 0 !== (LI = RI(nI, lI[ZI]))) return LI
            }
            XI(MI, OI, dI++, nI)
          }
        }
      },
      sweepComplete: function(II, RI, sI, WI, QI, eI, gI, wI, EI, kI) {
        for (var bI = 0, xI = 2 * II, SI = II - 1, HI = xI - 1, pI = sI; pI < WI; ++pI) {
          var vI = eI[pI] + 1 << 1,
            KI = xI * pI;
          JI[bI++] = QI[KI + SI], JI[bI++] = -vI, JI[bI++] = QI[KI + HI], JI[bI++] = vI
        }
        for (pI = gI; pI < wI; ++pI) {
          vI = kI[pI] + 1 << 1;
          var rI = xI * pI;
          JI[bI++] = EI[rI + SI], JI[bI++] = 1 | -vI, JI[bI++] = EI[rI + HI], JI[bI++] = 1 | vI
        }
        var dI = bI >>> 1;
        TI(JI, dI);
        var jI = 0,
          nI = 0,
          ZI = 0;
        for (pI = 0; pI < dI; ++pI) {
          var LI = 0 | JI[2 * pI + 1],
            CI = 1 & LI;
          if (pI < dI - 1 && LI >> 1 === JI[2 * pI + 3] >> 1 && (CI = 2, pI += 1), LI < 0) {
            for (var FI = -(LI >> 1) - 1, iI = 0; iI < ZI; ++iI) {
              if (void 0 !== (mI = RI(cI[iI], FI))) return mI
            }
            if (0 !== CI)
              for (iI = 0; iI < jI; ++iI) {
                if (void 0 !== (mI = RI(MI[iI], FI))) return mI
              }
            if (1 !== CI)
              for (iI = 0; iI < nI; ++iI) {
                var mI;
                if (void 0 !== (mI = RI(lI[iI], FI))) return mI
              }
            0 === CI ? XI(MI, OI, jI++, FI) : 1 === CI ? XI(lI, AI, nI++, FI) : 2 === CI && XI(cI, zI, ZI++, FI)
          } else {
            FI = (LI >> 1) - 1;
            0 === CI ? qI(MI, OI, jI--, FI) : 1 === CI ? qI(lI, AI, nI--, FI) : 2 === CI && qI(cI, zI, ZI--, FI)
          }
        }
      },
      scanBipartite: function(II, RI, sI, WI, QI, gI, lI, AI, cI, zI, wI, EI) {
        var kI = 0,
          bI = 2 * II,
          xI = RI,
          SI = RI + II,
          HI = 1,
          pI = 1;
        WI ? pI = eI : HI = eI;
        for (var vI = QI; vI < gI; ++vI) {
          var KI = vI + HI,
            rI = bI * vI;
          JI[kI++] = lI[rI + xI], JI[kI++] = -KI, JI[kI++] = lI[rI + SI], JI[kI++] = KI
        }
        for (vI = cI; vI < zI; ++vI) {
          KI = vI + pI;
          var dI = bI * vI;
          JI[kI++] = wI[dI + xI], JI[kI++] = -KI
        }
        var jI = kI >>> 1;
        TI(JI, jI);
        var nI = 0;
        for (vI = 0; vI < jI; ++vI) {
          var ZI = 0 | JI[2 * vI + 1];
          if (ZI < 0) {
            var LI = !1;
            if ((KI = -ZI) >= eI ? (LI = !WI, KI -= eI) : (LI = !!WI, KI -= 1), LI) XI(MI, OI, nI++, KI);
            else {
              var CI = EI[KI],
                FI = bI * KI,
                iI = wI[FI + RI + 1],
                mI = wI[FI + RI + 1 + II];
              II: for (var VI = 0; VI < nI; ++VI) {
                var DI = MI[VI],
                  BI = bI * DI;
                if (!(mI < lI[BI + RI + 1] || lI[BI + RI + 1 + II] < iI)) {
                  for (var tI = RI + 2; tI < II; ++tI)
                    if (wI[FI + tI + II] < lI[BI + tI] || lI[BI + tI + II] < wI[FI + tI]) continue II;
                  var fI, YI = AI[DI];
                  if (void 0 !== (fI = WI ? sI(CI, YI) : sI(YI, CI))) return fI
                }
              }
            }
          } else qI(MI, OI, nI--, ZI - HI)
        }
      },
      scanComplete: function(II, RI, sI, WI, QI, gI, OI, lI, AI, cI, zI) {
        for (var qI = 0, XI = 2 * II, wI = RI, EI = RI + II, kI = WI; kI < QI; ++kI) {
          var bI = kI + eI,
            xI = XI * kI;
          JI[qI++] = gI[xI + wI], JI[qI++] = -bI, JI[qI++] = gI[xI + EI], JI[qI++] = bI
        }
        for (kI = lI; kI < AI; ++kI) {
          bI = kI + 1;
          var SI = XI * kI;
          JI[qI++] = cI[SI + wI], JI[qI++] = -bI
        }
        var HI = qI >>> 1;
        TI(JI, HI);
        var pI = 0;
        for (kI = 0; kI < HI; ++kI) {
          var vI = 0 | JI[2 * kI + 1];
          if (vI < 0) {
            if ((bI = -vI) >= eI) MI[pI++] = bI - eI;
            else {
              var KI = zI[bI -= 1],
                rI = XI * bI,
                dI = cI[rI + RI + 1],
                jI = cI[rI + RI + 1 + II];
              II: for (var nI = 0; nI < pI; ++nI) {
                var ZI = MI[nI],
                  LI = OI[ZI];
                if (LI === KI) break;
                var CI = XI * ZI;
                if (!(jI < gI[CI + RI + 1] || gI[CI + RI + 1 + II] < dI)) {
                  for (var FI = RI + 2; FI < II; ++FI)
                    if (cI[rI + FI + II] < gI[CI + FI] || gI[CI + FI + II] < cI[rI + FI]) continue II;
                  var iI = sI(LI, KI);
                  if (void 0 !== iI) return iI
                }
              }
            }
          } else {
            for (bI = vI - eI, nI = pI - 1; nI >= 0; --nI)
              if (MI[nI] === bI) {
                for (FI = nI + 1; FI < pI; ++FI) MI[FI - 1] = MI[FI];
                break
              }-- pI
          }
        }
      }
    };
    var WI = sI(41451),
      QI = sI(41453),
      TI = sI(41475),
      eI = 1 << 28,
      gI = 1024,
      MI = WI.mallocInt32(gI),
      OI = WI.mallocInt32(gI),
      lI = WI.mallocInt32(gI),
      AI = WI.mallocInt32(gI),
      cI = WI.mallocInt32(gI),
      zI = WI.mallocInt32(gI),
      JI = WI.mallocDouble(8192);

    function qI(II, RI, sI, WI) {
      var QI = RI[WI],
        TI = II[sI - 1];
      II[QI] = TI, RI[TI] = QI
    }

    function XI(II, RI, sI, WI) {
      II[sI] = WI, RI[WI] = sI
    }
  },
  41457: II => {
    function RI(II, sI, WI) {
      var QI = 0 | II[WI];
      if (QI <= 0) return [];
      var TI, eI = new Array(QI);
      if (WI === II.length - 1)
        for (TI = 0; TI < QI; ++TI) eI[TI] = sI;
      else
        for (TI = 0; TI < QI; ++TI) eI[TI] = RI(II, sI, WI + 1);
      return eI
    }
    II.exports = function(II, sI) {
      switch ("undefined" === typeof sI && (sI = 0), typeof II) {
        case "number":
          if (II > 0) return function(II, RI) {
            var sI, WI;
            for (sI = new Array(II), WI = 0; WI < II; ++WI) sI[WI] = RI;
            return sI
          }(0 | II, sI);
          break;
        case "object":
          if ("number" === typeof II.length) return RI(II, sI, 0)
      }
      return []
    }
  },
  41420: (II, RI, sI) => {
    II.exports = function() {
      var II = this;
      this.components = {}, this.comps = this.components;
      var RI = this.components,
        sI = 1,
        QI = {},
        TI = [],
        eI = [],
        gI = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function MI(II, sI) {
        var WI = RI[sI],
          TI = QI[sI],
          eI = TI.hash[II];
        eI && (TI.remove(II), WI.lB && (WI.multi ? (eI.forEach((RI => {
          RI && WI.lB(II, RI)
        })), eI.length = 0) : WI.lB(II, eI)), gI.removals.push(TI), OI())
      }

      function OI() {
        gI.timeout || (gI.timeout = !0, setTimeout(lI, 1))
      }

      function lI() {
        gI.timeout = !1, AI()
      }

      function AI() {
        gI.multiComps.length && function(II) {
          for (var RI = 0; RI < II.length; RI++) {
            var {
              entID: sI,
              data: WI
            } = II[RI], QI = WI.hash[sI];
            if (QI) {
              for (var TI = 0; TI < QI.length; TI++) QI[TI] || (QI.splice(TI, 1), TI--);
              0 === QI.length && (WI.remove(sI), gI.removals.push(WI))
            }
          }
          II.length = 0
        }(gI.multiComps), gI.removals.length && function(II) {
          for (var RI = 0; RI < II.length; RI++) {
            II[RI].flush()
          }
          II.length = 0
        }(gI.removals)
      }
      this.Sq = QI, this._systems = TI, this._renderSystems = eI, this.kII = function(RI) {
        var WI = sI++;
        return Array.isArray(RI) && RI.forEach((RI => II.vG(WI, RI))), WI
      }, this.deleteEntity = function(RI) {
        return Object.keys(QI).forEach((II => {
          QI[II].hash[RI] && MI(RI, II)
        })), II
      }, this.FQI = function(II) {
        if (!II) throw new Error("Missing component definition");
        var sI = II.name;
        if (!sI) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof sI) throw new Error("Component name must be a string.");
        if ("" === sI) throw new Error("Component name must be a non-empty string.");
        if (QI[sI]) throw new Error(`Component ${sI} already exists.`);
        var gI = {};
        return gI.name = sI, gI.multi = !!II.multi, gI.order = isNaN(II.order) ? 99 : II.order, gI.stateConstructor = II.stateConstructor || null, gI.state = II.state || {}, gI.WK = II.WK || null, gI.lB = II.lB || null, gI.system = II.system || null, gI.bK = II.bK || null, RI[sI] = gI, QI[sI] = new WI, QI[sI]._pendingMultiCleanup = !1, QI[sI]._multiCleanupIDs = gI.multi ? [] : null, gI.system && (TI.push(sI), TI.sort(((II, sI) => RI[II].order - RI[sI].order))), gI.bK && (eI.push(sI), eI.sort(((II, sI) => RI[II].order - RI[sI].order))), sI
      }, this.overwriteComponent = function(II, sI) {
        var WI = RI[II];
        if (!WI) throw new Error(`Unknown component: ${II}`);
        if (!sI) throw new Error("Missing component definition");
        if (WI.name !== sI.name) throw new Error("Overwriting component must use the same name property.");
        var gI = {};
        gI.name = II, gI.multi = !!sI.multi, gI.order = isNaN(sI.order) ? 99 : sI.order, gI.state = sI.state || {}, gI.WK = sI.WK || null, gI.lB = sI.lB || null, gI.system = sI.system || null, gI.bK = sI.bK || null, RI[II] = gI, QI[II]._pendingMultiCleanup = !1, QI[II]._multiCleanupIDs = gI.multi ? [] : null;
        var MI = TI.indexOf(II);
        gI.system && MI < 0 && TI.push(II), !gI.system && MI >= 0 && TI.splice(MI, 1), TI.sort(((II, sI) => RI[II].order - RI[sI].order));
        var OI = eI.indexOf(II);
        gI.bK && OI < 0 && eI.push(II), !gI.bK && OI >= 0 && eI.splice(OI, 1), eI.sort(((II, sI) => RI[II].order - RI[sI].order));
        var lI = gI.state;
        return this.xG(II).forEach((II => {
          for (var RI in lI) RI in II || (II[RI] = lI[RI]);
          gI.WK && gI.WK(II.pG, II)
        })), II
      }, this.deleteComponent = function(sI) {
        var WI = QI[sI];
        if (!WI) throw new Error(`Unknown component: ${sI}`);
        WI.flush(), WI.list.forEach((II => {
          II && MI(II.pG || II[0].pG, sI)
        }));
        var gI = TI.indexOf(sI),
          OI = eI.indexOf(sI);
        return gI > -1 && TI.splice(gI, 1), OI > -1 && eI.splice(OI, 1), QI[sI].dispose(), delete QI[sI], delete RI[sI], II
      }, this.vG = function(II, sI, WI) {
        var TI, eI = RI[sI],
          gI = QI[sI];
        if (!gI) throw new Error(`Unknown component: ${sI}.`);
        if (gI.hash[II] && !eI.multi) throw new Error(`Entity ${II} already has component: ${sI}.`);
        if (eI.stateConstructor) {
          if (!(TI = new eI.stateConstructor).hasOwnProperty("pG")) throw new Error(`Component ${eI.name} stateConstructor type does not have property __id`);
          Object.assign(TI, eI.state, WI)
        } else TI = {
          pG: II,
          ...eI.state,
          ...WI
        };
        if (TI.pG = II, eI.multi) {
          var MI = gI.hash[II];
          MI || (MI = [], gI.add(II, MI)), MI.push(TI)
        } else gI.add(II, TI);
        return eI.WK && eI.WK(II, TI), this
      }, this.LWI = function(II, RI) {
        var sI = QI[RI];
        if (!sI) throw new Error(`Unknown component: ${RI}.`);
        return !!sI.hash[II]
      }, this.rG = function(RI, sI) {
        if (!QI[sI]) throw new Error(`Unknown component: ${sI}.`);
        return MI(RI, sI), II
      }, this.getState = function(II, RI) {
        var sI = QI[RI];
        if (!sI) throw new Error(`Unknown component: ${RI}.`);
        return sI.hash[II]
      }, this.xG = function(II) {
        var RI = QI[II];
        if (!RI) throw new Error(`Unknown component: ${II}.`);
        return AI(), RI.list
      }, this.zQI = function(II) {
        if (!QI[II]) throw new Error(`Unknown component: ${II}.`);
        var RI = QI[II].hash;
        return II => RI[II]
      }, this.kQI = function(II) {
        if (!QI[II]) throw new Error(`Unknown component: ${II}.`);
        var RI = QI[II].hash;
        return II => !!RI[II]
      }, this.nA = function(sI) {
        AI();
        for (var WI = 0; WI < TI.length; WI++) {
          var eI = TI[WI],
            gI = RI[eI],
            MI = QI[eI];
          gI.system(sI, MI.list), AI()
        }
        return II
      }, this.render = function(sI) {
        AI();
        for (var WI = 0; WI < eI.length; WI++) {
          var TI = eI[WI],
            gI = RI[TI],
            MI = QI[TI];
          gI.bK(sI, MI.list), AI()
        }
        return II
      }, this.removeMultiComponent = function(sI, WI, TI) {
        var eI = RI[WI],
          MI = QI[WI];
        if (!MI) throw new Error(`Unknown component: ${WI}.`);
        if (!eI.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(II, RI, sI, WI) {
          var QI = sI.hash[II];
          if (QI) {
            var TI = QI[WI];
            TI && (QI[WI] = null, RI.lB && RI.lB(II, TI), gI.multiComps.push({
              entID: II,
              data: sI
            }), OI())
          }
        }(sI, eI, MI, TI), II
      }
    };
    var WI = sI(41422)
  },
  41422: II => {
    function RI(II, RI) {
      var sI = II._map[RI];
      if (delete II.hash[RI], delete II._map[RI], sI === II.list.length - 1) II.list.pop(), II._idList.pop();
      else {
        var WI = II.list.pop();
        II.list[sI] = WI;
        var QI = II._idList.pop();
        II._idList[sI] = QI, II._map[QI] = sI
      }
    }
    II.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(II, RI) {
        if ("number" === typeof this._map[II]) {
          var sI = this._map[II];
          this.hash[II] = RI, this.list[sI] = RI, this._idList[sI] = II
        } else this._map[II] = this.list.length, this.hash[II] = RI, this.list.push(RI), this._idList.push(II)
      }
      remove(II) {
        var RI = this._map[II];
        this.hash[II] = null, this.list[RI] = null, this._pendingRemovals.push(II)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var II = 0; II < this._pendingRemovals.length; II++) {
          var sI = this._pendingRemovals[II];
          null === this.hash[sI] && RI(this, sI)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  41224: (II, RI, sI) => {
    II = sI.nmd(II);
    var WI = "__lodash_hash_undefined__",
      QI = 9007199254740991,
      TI = "[object Arguments]",
      eI = "[object Boolean]",
      gI = "[object Date]",
      MI = "[object Function]",
      OI = "[object GeneratorFunction]",
      lI = "[object Map]",
      AI = "[object Number]",
      cI = "[object Object]",
      zI = "[object Promise]",
      JI = "[object RegExp]",
      qI = "[object Set]",
      XI = "[object String]",
      wI = "[object Symbol]",
      EI = "[object WeakMap]",
      kI = "[object ArrayBuffer]",
      bI = "[object DataView]",
      xI = "[object Float32Array]",
      SI = "[object Float64Array]",
      HI = "[object Int8Array]",
      pI = "[object Int16Array]",
      vI = "[object Int32Array]",
      KI = "[object Uint8Array]",
      rI = "[object Uint8ClampedArray]",
      dI = "[object Uint16Array]",
      jI = "[object Uint32Array]",
      nI = /\w*$/,
      ZI = /^\[object .+?Constructor\]$/,
      LI = /^(?:0|[1-9]\d*)$/,
      CI = {};
    CI[TI] = CI["[object Array]"] = CI[kI] = CI[bI] = CI[eI] = CI[gI] = CI[xI] = CI[SI] = CI[HI] = CI[pI] = CI[vI] = CI[lI] = CI[AI] = CI[cI] = CI[JI] = CI[qI] = CI[XI] = CI[wI] = CI[KI] = CI[rI] = CI[dI] = CI[jI] = !0, CI["[object Error]"] = CI[MI] = CI[EI] = !1;
    var FI = "object" == typeof sI.g && sI.g && sI.g.Object === Object && sI.g,
      iI = "object" == typeof self && self && self.Object === Object && self,
      mI = FI || iI || Function("return this")(),
      VI = RI && !RI.nodeType && RI,
      DI = VI && II && !II.nodeType && II,
      BI = DI && DI.exports === VI;

    function tI(II, RI) {
      return II.set(RI[0], RI[1]), II
    }

    function fI(II, RI) {
      return II.add(RI), II
    }

    function YI(II, RI, sI, WI) {
      var QI = -1,
        TI = II ? II.length : 0;
      for (WI && TI && (sI = II[++QI]); ++QI < TI;) sI = RI(sI, II[QI], QI, II);
      return sI
    }

    function UI(II) {
      var RI = !1;
      if (null != II && "function" != typeof II.toString) try {
        RI = !!(II + "")
      } catch (sI) {}
      return RI
    }

    function GI(II) {
      var RI = -1,
        sI = Array(II.size);
      return II.forEach((function(II, WI) {
        sI[++RI] = [WI, II]
      })), sI
    }

    function uI(II, RI) {
      return function(sI) {
        return II(RI(sI))
      }
    }

    function NI(II) {
      var RI = -1,
        sI = Array(II.size);
      return II.forEach((function(II) {
        sI[++RI] = II
      })), sI
    }
    var aI = Array.prototype,
      oI = Function.prototype,
      PI = Object.prototype,
      yI = mI["__core-js_shared__"],
      hI = function() {
        var II = /[^.]+$/.exec(yI && yI.keys && yI.keys.IE_PROTO || "");
        return II ? "Symbol(src)_1." + II : ""
      }(),
      IR = oI.toString,
      RR = PI.hasOwnProperty,
      sR = PI.toString,
      WR = RegExp("^" + IR.call(RR).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      QR = BI ? mI.TA : void 0,
      TR = mI.Symbol,
      eR = mI.Uint8Array,
      gR = uI(Object.getPrototypeOf, Object),
      MR = Object.create,
      OR = PI.propertyIsEnumerable,
      lR = aI.splice,
      AR = Object.getOwnPropertySymbols,
      cR = QR ? QR.isBuffer : void 0,
      zR = uI(Object.keys, Object),
      JR = BR(mI, "DataView"),
      qR = BR(mI, "Map"),
      XR = BR(mI, "Promise"),
      wR = BR(mI, "Set"),
      ER = BR(mI, "WeakMap"),
      kR = BR(Object, "create"),
      bR = GR(JR),
      xR = GR(qR),
      SR = GR(XR),
      HR = GR(wR),
      pR = GR(ER),
      vR = TR ? TR.prototype : void 0,
      KR = vR ? vR.valueOf : void 0;

    function rR(II) {
      var RI = -1,
        sI = II ? II.length : 0;
      for (this.clear(); ++RI < sI;) {
        var WI = II[RI];
        this.set(WI[0], WI[1])
      }
    }

    function dR(II) {
      var RI = -1,
        sI = II ? II.length : 0;
      for (this.clear(); ++RI < sI;) {
        var WI = II[RI];
        this.set(WI[0], WI[1])
      }
    }

    function jR(II) {
      var RI = -1,
        sI = II ? II.length : 0;
      for (this.clear(); ++RI < sI;) {
        var WI = II[RI];
        this.set(WI[0], WI[1])
      }
    }

    function nR(II) {
      this.__data__ = new dR(II)
    }

    function ZR(II, RI) {
      var sI = NR(II) || function(II) {
          return function(II) {
            return function(II) {
              return !!II && "object" == typeof II
            }(II) && aR(II)
          }(II) && RR.call(II, "callee") && (!OR.call(II, "callee") || sR.call(II) == TI)
        }(II) ? function(II, RI) {
          for (var sI = -1, WI = Array(II); ++sI < II;) WI[sI] = RI(sI);
          return WI
        }(II.length, String) : [],
        WI = sI.length,
        QI = !!WI;
      for (var eI in II) !RI && !RR.call(II, eI) || QI && ("length" == eI || YR(eI, WI)) || sI.push(eI);
      return sI
    }

    function LR(II, RI, sI) {
      var WI = II[RI];
      RR.call(II, RI) && uR(WI, sI) && (void 0 !== sI || RI in II) || (II[RI] = sI)
    }

    function CR(II, RI) {
      for (var sI = II.length; sI--;)
        if (uR(II[sI][0], RI)) return sI;
      return -1
    }

    function FR(II, RI, sI, WI, QI, zI, EI) {
      var ZI;
      if (WI && (ZI = zI ? WI(II, QI, zI, EI) : WI(II)), void 0 !== ZI) return ZI;
      if (!yR(II)) return II;
      var LI = NR(II);
      if (LI) {
        if (ZI = function(II) {
            var RI = II.length,
              sI = II.constructor(RI);
            RI && "string" == typeof II[0] && RR.call(II, "index") && (sI.index = II.index, sI.input = II.input);
            return sI
          }(II), !RI) return function(II, RI) {
          var sI = -1,
            WI = II.length;
          RI || (RI = Array(WI));
          for (; ++sI < WI;) RI[sI] = II[sI];
          return RI
        }(II, ZI)
      } else {
        var FI = fR(II),
          iI = FI == MI || FI == OI;
        if (oR(II)) return function(II, RI) {
          if (RI) return II.slice();
          var sI = new II.constructor(II.length);
          return II.copy(sI), sI
        }(II, RI);
        if (FI == cI || FI == TI || iI && !zI) {
          if (UI(II)) return zI ? II : {};
          if (ZI = function(II) {
              return "function" != typeof II.constructor || UR(II) ? {} : (RI = gR(II), yR(RI) ? MR(RI) : {});
              var RI
            }(iI ? {} : II), !RI) return function(II, RI) {
            return VR(II, tR(II), RI)
          }(II, function(II, RI) {
            return II && VR(RI, hR(RI), II)
          }(ZI, II))
        } else {
          if (!CI[FI]) return zI ? II : {};
          ZI = function(II, RI, sI, WI) {
            var QI = II.constructor;
            switch (RI) {
              case kI:
                return mR(II);
              case eI:
              case gI:
                return new QI(+II);
              case bI:
                return function(II, RI) {
                  var sI = RI ? mR(II.buffer) : II.buffer;
                  return new II.constructor(sI, II.byteOffset, II.byteLength)
                }(II, WI);
              case xI:
              case SI:
              case HI:
              case pI:
              case vI:
              case KI:
              case rI:
              case dI:
              case jI:
                return function(II, RI) {
                  var sI = RI ? mR(II.buffer) : II.buffer;
                  return new II.constructor(sI, II.byteOffset, II.length)
                }(II, WI);
              case lI:
                return function(II, RI, sI) {
                  var WI = RI ? sI(GI(II), !0) : GI(II);
                  return YI(WI, tI, new II.constructor)
                }(II, WI, sI);
              case AI:
              case XI:
                return new QI(II);
              case JI:
                return function(II) {
                  var RI = new II.constructor(II.source, nI.exec(II));
                  return RI.lastIndex = II.lastIndex, RI
                }(II);
              case qI:
                return function(II, RI, sI) {
                  var WI = RI ? sI(NI(II), !0) : NI(II);
                  return YI(WI, fI, new II.constructor)
                }(II, WI, sI);
              case wI:
                return TI = II, KR ? Object(KR.call(TI)) : {}
            }
            var TI
          }(II, FI, FR, RI)
        }
      }
      EI || (EI = new nR);
      var mI = EI.get(II);
      if (mI) return mI;
      if (EI.set(II, ZI), !LI) var VI = sI ? function(II) {
        return function(II, RI, sI) {
          var WI = RI(II);
          return NR(II) ? WI : function(II, RI) {
            for (var sI = -1, WI = RI.length, QI = II.length; ++sI < WI;) II[QI + sI] = RI[sI];
            return II
          }(WI, sI(II))
        }(II, hR, tR)
      }(II) : hR(II);
      return function(II, RI) {
        for (var sI = -1, WI = II ? II.length : 0; ++sI < WI && !1 !== RI(II[sI], sI, II););
      }(VI || II, (function(QI, TI) {
        VI && (QI = II[TI = QI]), LR(ZI, TI, FR(QI, RI, sI, WI, TI, II, EI))
      })), ZI
    }

    function iR(II) {
      return !(!yR(II) || (RI = II, hI && hI in RI)) && (PR(II) || UI(II) ? WR : ZI).test(GR(II));
      var RI
    }

    function mR(II) {
      var RI = new II.constructor(II.byteLength);
      return new eR(RI).set(new eR(II)), RI
    }

    function VR(II, RI, sI, WI) {
      sI || (sI = {});
      for (var QI = -1, TI = RI.length; ++QI < TI;) {
        var eI = RI[QI],
          gI = WI ? WI(sI[eI], II[eI], eI, sI, II) : void 0;
        LR(sI, eI, void 0 === gI ? II[eI] : gI)
      }
      return sI
    }

    function DR(II, RI) {
      var sI = II.__data__;
      return function(II) {
        var RI = typeof II;
        return "string" == RI || "number" == RI || "symbol" == RI || "boolean" == RI ? "__proto__" !== II : null === II
      }(RI) ? sI["string" == typeof RI ? "string" : "hash"] : sI.map
    }

    function BR(II, RI) {
      var sI = function(II, RI) {
        return null == II ? void 0 : II[RI]
      }(II, RI);
      return iR(sI) ? sI : void 0
    }
    rR.prototype.clear = function() {
      this.__data__ = kR ? kR(null) : {}
    }, rR.prototype.delete = function(II) {
      return this.has(II) && delete this.__data__[II]
    }, rR.prototype.get = function(II) {
      var RI = this.__data__;
      if (kR) {
        var sI = RI[II];
        return sI === WI ? void 0 : sI
      }
      return RR.call(RI, II) ? RI[II] : void 0
    }, rR.prototype.has = function(II) {
      var RI = this.__data__;
      return kR ? void 0 !== RI[II] : RR.call(RI, II)
    }, rR.prototype.set = function(II, RI) {
      return this.__data__[II] = kR && void 0 === RI ? WI : RI, this
    }, dR.prototype.clear = function() {
      this.__data__ = []
    }, dR.prototype.delete = function(II) {
      var RI = this.__data__,
        sI = CR(RI, II);
      return !(sI < 0) && (sI == RI.length - 1 ? RI.pop() : lR.call(RI, sI, 1), !0)
    }, dR.prototype.get = function(II) {
      var RI = this.__data__,
        sI = CR(RI, II);
      return sI < 0 ? void 0 : RI[sI][1]
    }, dR.prototype.has = function(II) {
      return CR(this.__data__, II) > -1
    }, dR.prototype.set = function(II, RI) {
      var sI = this.__data__,
        WI = CR(sI, II);
      return WI < 0 ? sI.push([II, RI]) : sI[WI][1] = RI, this
    }, jR.prototype.clear = function() {
      this.__data__ = {
        hash: new rR,
        map: new(qR || dR),
        string: new rR
      }
    }, jR.prototype.delete = function(II) {
      return DR(this, II).delete(II)
    }, jR.prototype.get = function(II) {
      return DR(this, II).get(II)
    }, jR.prototype.has = function(II) {
      return DR(this, II).has(II)
    }, jR.prototype.set = function(II, RI) {
      return DR(this, II).set(II, RI), this
    }, nR.prototype.clear = function() {
      this.__data__ = new dR
    }, nR.prototype.delete = function(II) {
      return this.__data__.delete(II)
    }, nR.prototype.get = function(II) {
      return this.__data__.get(II)
    }, nR.prototype.has = function(II) {
      return this.__data__.has(II)
    }, nR.prototype.set = function(II, RI) {
      var sI = this.__data__;
      if (sI instanceof dR) {
        var WI = sI.__data__;
        if (!qR || WI.length < 199) return WI.push([II, RI]), this;
        sI = this.__data__ = new jR(WI)
      }
      return sI.set(II, RI), this
    };
    var tR = AR ? uI(AR, Object) : function() {
        return []
      },
      fR = function(II) {
        return sR.call(II)
      };

    function YR(II, RI) {
      return !!(RI = null == RI ? QI : RI) && ("number" == typeof II || LI.test(II)) && II > -1 && II % 1 == 0 && II < RI
    }

    function UR(II) {
      var RI = II && II.constructor;
      return II === ("function" == typeof RI && RI.prototype || PI)
    }

    function GR(II) {
      if (null != II) {
        try {
          return IR.call(II)
        } catch (RI) {}
        try {
          return II + ""
        } catch (RI) {}
      }
      return ""
    }

    function uR(II, RI) {
      return II === RI || II !== II && RI !== RI
    }(JR && fR(new JR(new ArrayBuffer(1))) != bI || qR && fR(new qR) != lI || XR && fR(XR.resolve()) != zI || wR && fR(new wR) != qI || ER && fR(new ER) != EI) && (fR = function(II) {
      var RI = sR.call(II),
        sI = RI == cI ? II.constructor : void 0,
        WI = sI ? GR(sI) : void 0;
      if (WI) switch (WI) {
        case bR:
          return bI;
        case xR:
          return lI;
        case SR:
          return zI;
        case HR:
          return qI;
        case pR:
          return EI
      }
      return RI
    });
    var NR = Array.isArray;

    function aR(II) {
      return null != II && function(II) {
        return "number" == typeof II && II > -1 && II % 1 == 0 && II <= QI
      }(II.length) && !PR(II)
    }
    var oR = cR || function() {
      return !1
    };

    function PR(II) {
      var RI = yR(II) ? sR.call(II) : "";
      return RI == MI || RI == OI
    }

    function yR(II) {
      var RI = typeof II;
      return !!II && ("object" == RI || "function" == RI)
    }

    function hR(II) {
      return aR(II) ? ZR(II) : function(II) {
        if (!UR(II)) return zR(II);
        var RI = [];
        for (var sI in Object(II)) RR.call(II, sI) && "constructor" != sI && RI.push(sI);
        return RI
      }(II)
    }
    II.exports = function(II) {
      return FR(II, !0, !0)
    }
  },
  41634: II => {
    function RI(II, RI, sI) {
      for (var WI = II.length, QI = -1 / 0, TI = 1 / 0, eI = 0; eI < WI; eI++) {
        var gI = (sI[0][eI] - II[eI]) / RI[eI],
          MI = (sI[1][eI] - II[eI]) / RI[eI];
        if (gI > MI) {
          var OI = gI;
          gI = MI, MI = OI
        }
        if (MI < QI || gI > TI) return 1 / 0;
        gI > QI && (QI = gI), MI < TI && (TI = MI)
      }
      return QI > TI ? 1 / 0 : QI
    }
    II.exports = function(II, sI, WI, QI) {
      var TI = RI(sI, WI, QI);
      if (TI === 1 / 0) II = null;
      else {
        II = II || [];
        for (var eI = 0; eI < sI.length; eI++) II[eI] = sI[eI] + WI[eI] * TI
      }
      return II
    }, II.exports.distance = RI
  },
  40904: (II, RI, sI) => {
    var WI = sI(40907);

    function QI(II) {
      for (var RI, sI, QI = 0, TI = II.length, eI = 0; eI < II.length;) {
        for (RI = II[eI], sI = 0; eI < TI && II[eI] === RI;) ++eI, ++sI;
        QI += WI.log2(sI) / 7 | 0, QI += WI.log2(RI >>> 0) / 7 | 0, QI += 2
      }
      return QI
    }
    RI.size = QI, RI.encode = function(II, RI) {
      RI || (RI = new Uint8Array(QI(II)));
      for (var sI, WI, TI = 0, eI = RI.length, gI = 0; gI < II.length;) {
        for (sI = II[gI], WI = 0; gI < II.length && II[gI] === sI;) ++gI, ++WI;
        for (; TI < eI && WI >= 128;) RI[TI++] = 128 + (127 & WI), WI >>>= 7;
        if (TI >= eI) throw new Error("RLE buffer overflow");
        for (RI[TI++] = WI, sI >>>= 0; TI < eI && sI >= 128;) RI[TI++] = 128 + (127 & sI), sI >>>= 7;
        if (TI >= eI) throw new Error("RLE buffer overflow");
        RI[TI++] = sI
      }
      return RI
    }, RI.decode = function(II, RI) {
      for (var sI, WI, QI, TI, eI = RI.length, gI = II.length, MI = 0, OI = 0; OI < gI;) {
        for (sI = 0, WI = 0; OI < gI && II[OI] >= 128;) sI += (127 & II[OI++]) << WI, WI += 7;
        if (sI += II[OI++] << WI, OI >= gI) throw new Error("RLE buffer underrun");
        if (MI + sI > eI) throw new Error("Chunk buffer overflow");
        for (QI = 0, WI = 0; OI < gI && II[OI] >= 128;) QI += (127 & II[OI++]) << WI, WI += 7;
        if (OI >= gI) throw new Error("RLE buffer underrun");
        for (QI += II[OI++] << WI, TI = 0; TI < sI; ++TI) RI[MI++] = QI
      }
      return RI
    }
  },
  40907: (II, RI) => {
    function sI(II) {
      var RI = 32;
      return (II &= -II) && RI--, 65535 & II && (RI -= 16), 16711935 & II && (RI -= 8), 252645135 & II && (RI -= 4), 858993459 & II && (RI -= 2), 1431655765 & II && (RI -= 1), RI
    }
    RI.INT_BITS = 32, RI.INT_MAX = 2147483647, RI.INT_MIN = -1 << 31, RI.sign = function(II) {
      return (II > 0) - (II < 0)
    }, RI.abs = function(II) {
      var RI = II >> 31;
      return (II ^ RI) - RI
    }, RI.min = function(II, RI) {
      return RI ^ (II ^ RI) & -(II < RI)
    }, RI.max = function(II, RI) {
      return II ^ (II ^ RI) & -(II < RI)
    }, RI.isPow2 = function(II) {
      return !(II & II - 1) && !!II
    }, RI.log2 = function(II) {
      var RI, sI;
      return RI = (II > 65535) << 4, RI |= sI = ((II >>>= RI) > 255) << 3, RI |= sI = ((II >>>= sI) > 15) << 2, (RI |= sI = ((II >>>= sI) > 3) << 1) | (II >>>= sI) >> 1
    }, RI.log10 = function(II) {
      return II >= 1e9 ? 9 : II >= 1e8 ? 8 : II >= 1e7 ? 7 : II >= 1e6 ? 6 : II >= 1e5 ? 5 : II >= 1e4 ? 4 : II >= 1e3 ? 3 : II >= 100 ? 2 : II >= 10 ? 1 : 0
    }, RI.popCount = function(II) {
      return 16843009 * ((II = (858993459 & (II -= II >>> 1 & 1431655765)) + (II >>> 2 & 858993459)) + (II >>> 4) & 252645135) >>> 24
    }, RI.countTrailingZeros = sI, RI.nextPow2 = function(II) {
      return II += 0 === II, --II, II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) + 1
    }, RI.prevPow2 = function(II) {
      return II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) - (II >>> 1)
    }, RI.parity = function(II) {
      return II ^= II >>> 16, II ^= II >>> 8, II ^= II >>> 4, 27030 >>> (II &= 15) & 1
    };
    var WI = new Array(256);
    ! function(II) {
      for (var RI = 0; RI < 256; ++RI) {
        var sI = RI,
          WI = RI,
          QI = 7;
        for (sI >>>= 1; sI; sI >>>= 1) WI <<= 1, WI |= 1 & sI, --QI;
        II[RI] = WI << QI & 255
      }
    }(WI), RI.reverse = function(II) {
      return WI[255 & II] << 24 | WI[II >>> 8 & 255] << 16 | WI[II >>> 16 & 255] << 8 | WI[II >>> 24 & 255]
    }, RI.interleave2 = function(II, RI) {
      return (II = 1431655765 & ((II = 858993459 & ((II = 252645135 & ((II = 16711935 & ((II &= 65535) | II << 8)) | II << 4)) | II << 2)) | II << 1)) | (RI = 1431655765 & ((RI = 858993459 & ((RI = 252645135 & ((RI = 16711935 & ((RI &= 65535) | RI << 8)) | RI << 4)) | RI << 2)) | RI << 1)) << 1
    }, RI.deinterleave2 = function(II, RI) {
      return (II = 65535 & ((II = 16711935 & ((II = 252645135 & ((II = 858993459 & ((II = II >>> RI & 1431655765) | II >>> 1)) | II >>> 2)) | II >>> 4)) | II >>> 16)) << 16 >> 16
    }, RI.interleave3 = function(II, RI, sI) {
      return II = 1227133513 & ((II = 3272356035 & ((II = 251719695 & ((II = 4278190335 & ((II &= 1023) | II << 16)) | II << 8)) | II << 4)) | II << 2), (II |= (RI = 1227133513 & ((RI = 3272356035 & ((RI = 251719695 & ((RI = 4278190335 & ((RI &= 1023) | RI << 16)) | RI << 8)) | RI << 4)) | RI << 2)) << 1) | (sI = 1227133513 & ((sI = 3272356035 & ((sI = 251719695 & ((sI = 4278190335 & ((sI &= 1023) | sI << 16)) | sI << 8)) | sI << 4)) | sI << 2)) << 2
    }, RI.deinterleave3 = function(II, RI) {
      return (II = 1023 & ((II = 4278190335 & ((II = 251719695 & ((II = 3272356035 & ((II = II >>> RI & 1227133513) | II >>> 2)) | II >>> 4)) | II >>> 8)) | II >>> 16)) << 22 >> 22
    }, RI.nextCombination = function(II) {
      var RI = II | II - 1;
      return RI + 1 | (~RI & -~RI) - 1 >>> sI(II) + 1
    }
  },
  40346: (II, RI, sI) => {
    sI.d(RI, {
      Color3: () => WI.e,
      e: () => WI.f
    });
    var WI = sI(40354);
    (0, WI.i)()
  },
  40930: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    var WI = sI(40938);
    class QI {
      static GetPlanes(II) {
        const RI = [];
        for (let sI = 0; sI < 6; sI++) RI.push(new WI.c(0, 0, 0, 0));
        return QI.GetPlanesToRef(II, RI), RI
      }
      static GetNearPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[2], RI.normal.y = sI[7] + sI[6], RI.normal.z = sI[11] + sI[10], RI.d = sI[15] + sI[14], RI.normalize()
      }
      static GetFarPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[2], RI.normal.y = sI[7] - sI[6], RI.normal.z = sI[11] - sI[10], RI.d = sI[15] - sI[14], RI.normalize()
      }
      static GetLeftPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[0], RI.normal.y = sI[7] + sI[4], RI.normal.z = sI[11] + sI[8], RI.d = sI[15] + sI[12], RI.normalize()
      }
      static GetRightPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[0], RI.normal.y = sI[7] - sI[4], RI.normal.z = sI[11] - sI[8], RI.d = sI[15] - sI[12], RI.normalize()
      }
      static GetTopPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[1], RI.normal.y = sI[7] - sI[5], RI.normal.z = sI[11] - sI[9], RI.d = sI[15] - sI[13], RI.normalize()
      }
      static GetBottomPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[1], RI.normal.y = sI[7] + sI[5], RI.normal.z = sI[11] + sI[9], RI.d = sI[15] + sI[13], RI.normalize()
      }
      static GetPlanesToRef(II, RI) {
        QI.GetNearPlaneToRef(II, RI[0]), QI.GetFarPlaneToRef(II, RI[1]), QI.GetLeftPlaneToRef(II, RI[2]), QI.GetRightPlaneToRef(II, RI[3]), QI.GetTopPlaneToRef(II, RI[4]), QI.GetBottomPlaneToRef(II, RI[5])
      }
      static IsPointInFrustum(II, RI) {
        for (let sI = 0; sI < 6; sI++)
          if (RI[sI].dotCoordinate(II) < 0) return !1;
        return !0
      }
    }
  },
  40938: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    var WI = sI(40244);
    class QI {
      constructor(II, RI, sI, QI) {
        this.normal = new WI.n(II, RI, sI), this.d = QI
      }
      AeI() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new QI(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let II = this.normal.getHashCode();
        return II = 397 * II ^ this.d, II
      }
      normalize() {
        const II = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let RI = 0;
        return 0 !== II && (RI = 1 / II), this.normal.x *= RI, this.normal.y *= RI, this.normal.z *= RI, this.d *= RI, this
      }
      transform(II) {
        const RI = QI._TmpMatrix;
        II.invertToRef(RI);
        const sI = RI.m,
          WI = this.normal.x,
          TI = this.normal.y,
          eI = this.normal.z,
          gI = this.d,
          MI = WI * sI[0] + TI * sI[1] + eI * sI[2] + gI * sI[3],
          OI = WI * sI[4] + TI * sI[5] + eI * sI[6] + gI * sI[7],
          lI = WI * sI[8] + TI * sI[9] + eI * sI[10] + gI * sI[11],
          AI = WI * sI[12] + TI * sI[13] + eI * sI[14] + gI * sI[15];
        return new QI(MI, OI, lI, AI)
      }
      dotCoordinate(II) {
        return this.normal.x * II.x + this.normal.y * II.y + this.normal.z * II.z + this.d
      }
      copyFromPoints(II, RI, sI) {
        const WI = RI.x - II.x,
          QI = RI.y - II.y,
          TI = RI.z - II.z,
          eI = sI.x - II.x,
          gI = sI.y - II.y,
          MI = sI.z - II.z,
          OI = QI * MI - TI * gI,
          lI = TI * eI - WI * MI,
          AI = WI * gI - QI * eI,
          cI = Math.sqrt(OI * OI + lI * lI + AI * AI);
        let zI;
        return zI = 0 !== cI ? 1 / cI : 0, this.normal.x = OI * zI, this.normal.y = lI * zI, this.normal.z = AI * zI, this.d = -(this.normal.x * II.x + this.normal.y * II.y + this.normal.z * II.z), this
      }
      isFrontFacingTo(II, RI) {
        return WI.n.Dot(this.normal, II) <= RI
      }
      signedDistanceTo(II) {
        return WI.n.Dot(II, this.normal) + this.d
      }
      static FromArray(II) {
        return new QI(II[0], II[1], II[2], II[3])
      }
      static FromPoints(II, RI, sI) {
        const WI = new QI(0, 0, 0, 0);
        return WI.copyFromPoints(II, RI, sI), WI
      }
      static FromPositionAndNormal(II, RI) {
        const sI = new QI(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(II, RI, sI)
      }
      static FromPositionAndNormalToRef(II, RI, sI) {
        return sI.normal.VV(RI), sI.normal.normalize(), sI.d = -II.dot(sI.normal), sI
      }
      static SignedDistanceToPlaneFromPositionAndNormal(II, RI, sI) {
        const QI = -(RI.x * II.x + RI.y * II.y + RI.z * II.z);
        return WI.n.Dot(sI, RI) + QI
      }
    }
    QI._TmpMatrix = WI.c.Identity()
  },
  40238: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      Matrix: () => WI.c,
      Quaternion: () => WI.d,
      RegisterMathVector: () => WI.g,
      TmpVectors: () => WI.i,
      Vector2: () => WI.j,
      VJ: () => WI.n,
      Vector4: () => WI.r
    });
    var WI = sI(40244);
    (0, WI.g)()
  },
  41269: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI
    });
    class WI {
      constructor(II, RI, sI, WI) {
        this.x = II, this.y = RI, this.width = sI, this.height = WI
      }
      toGlobal(II, RI) {
        return new WI(this.x * II, this.y * RI, this.width * II, this.height * RI)
      }
      toGlobalToRef(II, RI, sI) {
        return sI.x = this.x * II, sI.y = this.y * RI, sI.width = this.width * II, sI.height = this.height * RI, this
      }
      clone() {
        return new WI(this.x, this.y, this.width, this.height)
      }
    }
  },
  41089: (II, RI, sI) => {
    function WI() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (II => {
        const RI = 16 * Math.random() | 0;
        return ("x" === II ? RI : 3 & RI | 8).toString(16)
      }))
    }
    sI.d(RI, {
      e: () => WI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);