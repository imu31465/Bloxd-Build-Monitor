/*! For license information please see kqlyxh.339.0d255c2d.chunk.js.LICENSE.txt */
export const id = 339;
export const ids = [339];
export const modules = {
  46011: II => {
    II.exports = function(II) {
      return null != II && null != II.constructor && "function" === typeof II.constructor.isBuffer && II.constructor.isBuffer(II)
    }
  },
  45997: (II, JI, iI) => {
    var pI = iI(45999),
      rI = iI(46005),
      mI = iI(46011);
    iI.g.__TYPEDARRAY_POOL || (iI.g.__TYPEDARRAY_POOL = {
      UINT8: rI([32, 0]),
      UINT16: rI([32, 0]),
      UINT32: rI([32, 0]),
      INT8: rI([32, 0]),
      INT16: rI([32, 0]),
      INT32: rI([32, 0]),
      FLOAT: rI([32, 0]),
      DOUBLE: rI([32, 0]),
      DATA: rI([32, 0]),
      UINT8C: rI([32, 0]),
      BUFFER: rI([32, 0])
    });
    var EI = "undefined" !== typeof Uint8ClampedArray,
      gI = iI.g.__TYPEDARRAY_POOL;
    gI.UINT8C || (gI.UINT8C = rI([32, 0])), gI.BUFFER || (gI.BUFFER = rI([32, 0]));
    var wI = gI.DATA,
      MI = gI.BUFFER;

    function uI(II) {
      if (II) {
        var JI = II.length || II.byteLength,
          iI = pI.log2(JI);
        wI[iI].push(II)
      }
    }

    function xI(II) {
      II = pI.nextPow2(II);
      var JI = pI.log2(II),
        iI = wI[JI];
      return iI.length > 0 ? iI.pop() : new ArrayBuffer(II)
    }

    function kI(II) {
      return new Uint8Array(xI(II), 0, II)
    }

    function eI(II) {
      return new Uint16Array(xI(2 * II), 0, II)
    }

    function PI(II) {
      return new Uint32Array(xI(4 * II), 0, II)
    }

    function DI(II) {
      return new Int8Array(xI(II), 0, II)
    }

    function LI(II) {
      return new Int16Array(xI(2 * II), 0, II)
    }

    function XI(II) {
      return new Int32Array(xI(4 * II), 0, II)
    }

    function HI(II) {
      return new Float32Array(xI(4 * II), 0, II)
    }

    function qI(II) {
      return new Float64Array(xI(8 * II), 0, II)
    }

    function hI(II) {
      return EI ? new Uint8ClampedArray(xI(II), 0, II) : kI(II)
    }

    function ZI(II) {
      return new DataView(xI(II), 0, II)
    }
    JI.free = function(II) {
      if (mI(II)) MI[pI.log2(II.length)].push(II);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(II) && (II = II.buffer), !II) return;
        var JI = II.length || II.byteLength,
          iI = 0 | pI.log2(JI);
        wI[iI].push(II)
      }
    }, JI.freeUint8 = JI.freeUint16 = JI.freeUint32 = JI.freeInt8 = JI.freeInt16 = JI.freeInt32 = JI.freeFloat32 = JI.freeFloat = JI.freeFloat64 = JI.freeDouble = JI.freeUint8Clamped = JI.freeDataView = function(II) {
      uI(II.buffer)
    }, JI.freeArrayBuffer = uI, JI.freeBuffer = function(II) {
      MI[pI.log2(II.length)].push(II)
    }, JI.malloc = function(II, JI) {
      if (void 0 === JI || "arraybuffer" === JI) return xI(II);
      switch (JI) {
        case "uint8":
          return kI(II);
        case "uint16":
          return eI(II);
        case "uint32":
          return PI(II);
        case "int8":
          return DI(II);
        case "int16":
          return LI(II);
        case "int32":
          return XI(II);
        case "float":
        case "float32":
          return HI(II);
        case "double":
        case "float64":
          return qI(II);
        case "uint8_clamped":
          return hI(II);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return ZI(II);
        default:
          return null
      }
      return null
    }, JI.mallocArrayBuffer = xI, JI.mallocUint8 = kI, JI.mallocUint16 = eI, JI.mallocUint32 = PI, JI.mallocInt8 = DI, JI.mallocInt16 = LI, JI.mallocInt32 = XI, JI.mallocFloat32 = JI.mallocFloat = HI, JI.mallocFloat64 = JI.mallocDouble = qI, JI.mallocUint8Clamped = hI, JI.mallocDataView = ZI, JI.clearCache = function() {
      for (var II = 0; II < 32; ++II) gI.UINT8[II].length = 0, gI.UINT16[II].length = 0, gI.UINT32[II].length = 0, gI.INT8[II].length = 0, gI.INT16[II].length = 0, gI.INT32[II].length = 0, gI.FLOAT[II].length = 0, gI.DOUBLE[II].length = 0, gI.UINT8C[II].length = 0, wI[II].length = 0, MI[II].length = 0
    }
  },
  45999: (II, JI) => {
    function iI(II) {
      var JI = 32;
      return (II &= -II) && JI--, 65535 & II && (JI -= 16), 16711935 & II && (JI -= 8), 252645135 & II && (JI -= 4), 858993459 & II && (JI -= 2), 1431655765 & II && (JI -= 1), JI
    }
    JI.INT_BITS = 32, JI.INT_MAX = 2147483647, JI.INT_MIN = -1 << 31, JI.sign = function(II) {
      return (II > 0) - (II < 0)
    }, JI.abs = function(II) {
      var JI = II >> 31;
      return (II ^ JI) - JI
    }, JI.min = function(II, JI) {
      return JI ^ (II ^ JI) & -(II < JI)
    }, JI.max = function(II, JI) {
      return II ^ (II ^ JI) & -(II < JI)
    }, JI.isPow2 = function(II) {
      return !(II & II - 1) && !!II
    }, JI.log2 = function(II) {
      var JI, iI;
      return JI = (II > 65535) << 4, JI |= iI = ((II >>>= JI) > 255) << 3, JI |= iI = ((II >>>= iI) > 15) << 2, (JI |= iI = ((II >>>= iI) > 3) << 1) | (II >>>= iI) >> 1
    }, JI.log10 = function(II) {
      return II >= 1e9 ? 9 : II >= 1e8 ? 8 : II >= 1e7 ? 7 : II >= 1e6 ? 6 : II >= 1e5 ? 5 : II >= 1e4 ? 4 : II >= 1e3 ? 3 : II >= 100 ? 2 : II >= 10 ? 1 : 0
    }, JI.popCount = function(II) {
      return 16843009 * ((II = (858993459 & (II -= II >>> 1 & 1431655765)) + (II >>> 2 & 858993459)) + (II >>> 4) & 252645135) >>> 24
    }, JI.countTrailingZeros = iI, JI.nextPow2 = function(II) {
      return II += 0 === II, --II, II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) + 1
    }, JI.prevPow2 = function(II) {
      return II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) - (II >>> 1)
    }, JI.parity = function(II) {
      return II ^= II >>> 16, II ^= II >>> 8, II ^= II >>> 4, 27030 >>> (II &= 15) & 1
    };
    var pI = new Array(256);
    ! function(II) {
      for (var JI = 0; JI < 256; ++JI) {
        var iI = JI,
          pI = JI,
          rI = 7;
        for (iI >>>= 1; iI; iI >>>= 1) pI <<= 1, pI |= 1 & iI, --rI;
        II[JI] = pI << rI & 255
      }
    }(pI), JI.reverse = function(II) {
      return pI[255 & II] << 24 | pI[II >>> 8 & 255] << 16 | pI[II >>> 16 & 255] << 8 | pI[II >>> 24 & 255]
    }, JI.interleave2 = function(II, JI) {
      return (II = 1431655765 & ((II = 858993459 & ((II = 252645135 & ((II = 16711935 & ((II &= 65535) | II << 8)) | II << 4)) | II << 2)) | II << 1)) | (JI = 1431655765 & ((JI = 858993459 & ((JI = 252645135 & ((JI = 16711935 & ((JI &= 65535) | JI << 8)) | JI << 4)) | JI << 2)) | JI << 1)) << 1
    }, JI.deinterleave2 = function(II, JI) {
      return (II = 65535 & ((II = 16711935 & ((II = 252645135 & ((II = 858993459 & ((II = II >>> JI & 1431655765) | II >>> 1)) | II >>> 2)) | II >>> 4)) | II >>> 16)) << 16 >> 16
    }, JI.interleave3 = function(II, JI, iI) {
      return II = 1227133513 & ((II = 3272356035 & ((II = 251719695 & ((II = 4278190335 & ((II &= 1023) | II << 16)) | II << 8)) | II << 4)) | II << 2), (II |= (JI = 1227133513 & ((JI = 3272356035 & ((JI = 251719695 & ((JI = 4278190335 & ((JI &= 1023) | JI << 16)) | JI << 8)) | JI << 4)) | JI << 2)) << 1) | (iI = 1227133513 & ((iI = 3272356035 & ((iI = 251719695 & ((iI = 4278190335 & ((iI &= 1023) | iI << 16)) | iI << 8)) | iI << 4)) | iI << 2)) << 2
    }, JI.deinterleave3 = function(II, JI) {
      return (II = 1023 & ((II = 4278190335 & ((II = 251719695 & ((II = 3272356035 & ((II = II >>> JI & 1227133513) | II >>> 2)) | II >>> 4)) | II >>> 8)) | II >>> 16)) << 22 >> 22
    }, JI.nextCombination = function(II) {
      var JI = II | II - 1;
      return JI + 1 | (~JI & -~JI) - 1 >>> iI(II) + 1
    }
  },
  45991: (II, JI, iI) => {
    II.exports = function(II, JI, iI) {
      switch (arguments.length) {
        case 1:
          return pI = [], MI(rI = II, rI, uI, !0), pI;
        case 2:
          return "function" === typeof JI ? MI(II, II, JI, !0) : function(II, JI) {
            return pI = [], MI(II, JI, uI, !1), pI
          }(II, JI);
        case 3:
          return MI(II, JI, iI, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var rI
    };
    var pI, rI = iI(45997),
      mI = iI(46019),
      EI = iI(46026);

    function gI(II, JI) {
      for (var iI = 0; iI < II; ++iI)
        if (!(JI[iI] <= JI[iI + II])) return !0;
      return !1
    }

    function wI(II, JI, iI, pI) {
      for (var rI = 0, mI = 0, EI = 0, wI = II.length; EI < wI; ++EI) {
        var MI = II[EI];
        if (!gI(JI, MI)) {
          for (var uI = 0; uI < 2 * JI; ++uI) iI[rI++] = MI[uI];
          pI[mI++] = EI
        }
      }
      return mI
    }

    function MI(II, JI, iI, pI) {
      var gI = II.length,
        MI = JI.length;
      if (!(gI <= 0 || MI <= 0)) {
        var uI = II[0].length >>> 1;
        if (!(uI <= 0)) {
          var xI, kI = rI.mallocDouble(2 * uI * gI),
            eI = rI.mallocInt32(gI);
          if ((gI = wI(II, uI, kI, eI)) > 0) {
            if (1 === uI && pI) mI.init(gI), xI = mI.sweepComplete(uI, iI, 0, gI, kI, eI, 0, gI, kI, eI);
            else {
              var PI = rI.mallocDouble(2 * uI * MI),
                DI = rI.mallocInt32(MI);
              (MI = wI(JI, uI, PI, DI)) > 0 && (mI.init(gI + MI), xI = 1 === uI ? mI.sweepBipartite(uI, iI, 0, gI, kI, eI, 0, MI, PI, DI) : EI(uI, iI, pI, gI, kI, eI, MI, PI, DI), rI.free(PI), rI.free(DI))
            }
            rI.free(kI), rI.free(eI)
          }
          return xI
        }
      }
    }

    function uI(II, JI) {
      pI.push([II, JI])
    }
  },
  46033: (II, JI) => {
    var iI = "d",
      pI = "ax",
      rI = "fp",
      mI = "es",
      EI = "rs",
      gI = "re",
      wI = "rb",
      MI = "bs",
      uI = "be",
      xI = "bb",
      kI = [iI, pI, "vv", EI, gI, wI, "ri", MI, uI, xI, "bi"];

    function eI(II) {
      var JI = "bruteForce" + (II ? "Full" : "Partial"),
        pI = [],
        EI = kI.slice();
      II || EI.splice(3, 0, rI);
      var gI = ["function " + JI + "(" + EI.join() + "){"];

      function wI(JI, rI) {
        var EI = function(II, JI, pI) {
          var rI = "bruteForce" + (II ? "Red" : "Blue") + (JI ? "Flip" : "") + (pI ? "Full" : ""),
            EI = ["function ", rI, "(", kI.join(), "){", "var ", mI, "=2*", iI, ";"],
            gI = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            wI = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (pI ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return II ? EI.push(gI, "Q", ":", wI) : EI.push(wI, "Q", ":", gI), pI ? EI.push("if(y1<x0||x1<y0)continue;") : JI ? EI.push("if(y0<=x0||x1<y0)continue;") : EI.push("if(y0<x0||x1<y0)continue;"), EI.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), JI ? EI.push("yi,xi") : EI.push("xi,yi"), EI.push(");if(rv!==void 0)return rv;}}}"), {
            name: rI,
            code: EI.join("")
          }
        }(JI, rI, II);
        pI.push(EI.code), gI.push("return " + EI.name + "(" + kI.join() + ");")
      }
      gI.push("if(re-rs>be-bs){"), II ? (wI(!0, !1), gI.push("}else{"), wI(!1, !1)) : (gI.push("if(fp){"), wI(!0, !0), gI.push("}else{"), wI(!0, !1), gI.push("}}else{if(fp){"), wI(!1, !0), gI.push("}else{"), wI(!1, !1), gI.push("}")), gI.push("}}return " + JI);
      var MI = pI.join("") + gI.join("");
      return new Function(MI)()
    }
    JI.partial = eI(!1), JI.full = eI(!0)
  },
  46026: (II, JI, iI) => {
    II.exports = function(II, JI, iI, mI, uI, FI, NI, AI, VI) {
      ! function(II, JI) {
        var iI = 8 * rI.log2(JI + 1) * (II + 1) | 0,
          mI = rI.nextPow2(hI * iI);
        KI.length < mI && (pI.free(KI), KI = pI.mallocInt32(mI));
        var EI = rI.nextPow2(ZI * iI);
        yI.length < EI && (pI.free(yI), yI = pI.mallocDouble(EI))
      }(II, mI + NI);
      var bI, WI = 0,
        GI = 2 * II;
      cI(WI++, 0, 0, mI, 0, NI, iI ? 16 : 0, -1 / 0, 1 / 0), iI || cI(WI++, 0, 0, NI, 0, mI, 1, -1 / 0, 1 / 0);
      for (; WI > 0;) {
        var jI = (WI -= 1) * hI,
          oI = KI[jI],
          fI = KI[jI + 1],
          sI = KI[jI + 2],
          tI = KI[jI + 3],
          SI = KI[jI + 4],
          TI = KI[jI + 5],
          dI = WI * ZI,
          aI = yI[dI],
          OI = yI[dI + 1],
          YI = 1 & TI,
          RI = !!(16 & TI),
          QI = uI,
          UI = FI,
          lI = AI,
          vI = VI;
        if (YI && (QI = AI, UI = VI, lI = uI, vI = FI), !(2 & TI && fI >= (sI = LI(II, oI, fI, sI, QI, UI, OI))) && !(4 & TI && (fI = XI(II, oI, fI, sI, QI, UI, aI)) >= sI)) {
          var zI = sI - fI,
            BI = SI - tI;
          if (RI) {
            if (II * zI * (zI + BI) < eI) {
              if (void 0 !== (bI = wI.scanComplete(II, oI, JI, fI, sI, QI, UI, tI, SI, lI, vI))) return bI;
              continue
            }
          } else {
            if (II * Math.min(zI, BI) < xI) {
              if (void 0 !== (bI = EI(II, oI, JI, YI, fI, sI, QI, UI, tI, SI, lI, vI))) return bI;
              continue
            }
            if (II * zI * BI < kI) {
              if (void 0 !== (bI = wI.scanBipartite(II, oI, JI, YI, fI, sI, QI, UI, tI, SI, lI, vI))) return bI;
              continue
            }
          }
          var IJ = PI(II, oI, fI, sI, QI, UI, aI, OI);
          if (fI < IJ)
            if (II * (IJ - fI) < xI) {
              if (void 0 !== (bI = gI(II, oI + 1, JI, fI, IJ, QI, UI, tI, SI, lI, vI))) return bI
            } else if (oI === II - 2) {
            if (void 0 !== (bI = YI ? wI.sweepBipartite(II, JI, tI, SI, lI, vI, fI, IJ, QI, UI) : wI.sweepBipartite(II, JI, fI, IJ, QI, UI, tI, SI, lI, vI))) return bI
          } else cI(WI++, oI + 1, fI, IJ, tI, SI, YI, -1 / 0, 1 / 0), cI(WI++, oI + 1, tI, SI, fI, IJ, 1 ^ YI, -1 / 0, 1 / 0);
          if (IJ < sI) {
            var JJ = MI(II, oI, tI, SI, lI, vI),
              iJ = lI[GI * JJ + oI],
              pJ = DI(II, oI, JJ, SI, lI, vI, iJ);
            if (pJ < SI && cI(WI++, oI, IJ, sI, pJ, SI, (4 | YI) + (RI ? 16 : 0), iJ, OI), tI < JJ && cI(WI++, oI, IJ, sI, tI, JJ, (2 | YI) + (RI ? 16 : 0), aI, iJ), JJ + 1 === pJ) {
              if (void 0 !== (bI = RI ? CI(II, oI, JI, IJ, sI, QI, UI, JJ, lI, vI[JJ]) : nI(II, oI, JI, YI, IJ, sI, QI, UI, JJ, lI, vI[JJ]))) return bI
            } else if (JJ < pJ) {
              var rJ;
              if (RI) {
                if (IJ < (rJ = HI(II, oI, IJ, sI, QI, UI, iJ))) {
                  var mJ = DI(II, oI, IJ, rJ, QI, UI, iJ);
                  if (oI === II - 2) {
                    if (IJ < mJ && void 0 !== (bI = wI.sweepComplete(II, JI, IJ, mJ, QI, UI, JJ, pJ, lI, vI))) return bI;
                    if (mJ < rJ && void 0 !== (bI = wI.sweepBipartite(II, JI, mJ, rJ, QI, UI, JJ, pJ, lI, vI))) return bI
                  } else IJ < mJ && cI(WI++, oI + 1, IJ, mJ, JJ, pJ, 16, -1 / 0, 1 / 0), mJ < rJ && (cI(WI++, oI + 1, mJ, rJ, JJ, pJ, 0, -1 / 0, 1 / 0), cI(WI++, oI + 1, JJ, pJ, mJ, rJ, 1, -1 / 0, 1 / 0))
                }
              } else IJ < (rJ = YI ? qI(II, oI, IJ, sI, QI, UI, iJ) : HI(II, oI, IJ, sI, QI, UI, iJ)) && (oI === II - 2 ? bI = YI ? wI.sweepBipartite(II, JI, JJ, pJ, lI, vI, IJ, rJ, QI, UI) : wI.sweepBipartite(II, JI, IJ, rJ, QI, UI, JJ, pJ, lI, vI) : (cI(WI++, oI + 1, IJ, rJ, JJ, pJ, YI, -1 / 0, 1 / 0), cI(WI++, oI + 1, JJ, pJ, IJ, rJ, 1 ^ YI, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var pI = iI(45997),
      rI = iI(45999),
      mI = iI(46033),
      EI = mI.partial,
      gI = mI.full,
      wI = iI(46019),
      MI = iI(46041),
      uI = iI(46047),
      xI = 128,
      kI = 1 << 22,
      eI = 1 << 22,
      PI = uI("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      DI = uI("lo===p0", ["p0"]),
      LI = uI("lo<p0", ["p0"]),
      XI = uI("hi<=p0", ["p0"]),
      HI = uI("lo<=p0&&p0<=hi", ["p0"]),
      qI = uI("lo<p0&&p0<=hi", ["p0"]),
      hI = 6,
      ZI = 2,
      KI = pI.mallocInt32(1024),
      yI = pI.mallocDouble(1024);

    function cI(II, JI, iI, pI, rI, mI, EI, gI, wI) {
      var MI = hI * II;
      KI[MI] = JI, KI[MI + 1] = iI, KI[MI + 2] = pI, KI[MI + 3] = rI, KI[MI + 4] = mI, KI[MI + 5] = EI;
      var uI = ZI * II;
      yI[uI] = gI, yI[uI + 1] = wI
    }

    function nI(II, JI, iI, pI, rI, mI, EI, gI, wI, MI, uI) {
      var xI = 2 * II,
        kI = wI * xI,
        eI = MI[kI + JI];
      II: for (var PI = rI, DI = rI * xI; PI < mI; ++PI, DI += xI) {
        var LI = EI[DI + JI],
          XI = EI[DI + JI + II];
        if (!(eI < LI || XI < eI) && (!pI || eI !== LI)) {
          for (var HI, qI = gI[PI], hI = JI + 1; hI < II; ++hI) {
            LI = EI[DI + hI], XI = EI[DI + hI + II];
            var ZI = MI[kI + hI],
              KI = MI[kI + hI + II];
            if (XI < ZI || KI < LI) continue II
          }
          if (void 0 !== (HI = pI ? iI(uI, qI) : iI(qI, uI))) return HI
        }
      }
    }

    function CI(II, JI, iI, pI, rI, mI, EI, gI, wI, MI) {
      var uI = 2 * II,
        xI = gI * uI,
        kI = wI[xI + JI];
      II: for (var eI = pI, PI = pI * uI; eI < rI; ++eI, PI += uI) {
        var DI = EI[eI];
        if (DI !== MI) {
          var LI = mI[PI + JI],
            XI = mI[PI + JI + II];
          if (!(kI < LI || XI < kI)) {
            for (var HI = JI + 1; HI < II; ++HI) {
              LI = mI[PI + HI], XI = mI[PI + HI + II];
              var qI = wI[xI + HI],
                hI = wI[xI + HI + II];
              if (XI < qI || hI < LI) continue II
            }
            var ZI = iI(DI, MI);
            if (void 0 !== ZI) return ZI
          }
        }
      }
    }
  },
  46041: (II, JI, iI) => {
    II.exports = function(II, JI, iI, EI, gI, wI) {
      if (EI <= iI + 1) return iI;
      var MI = iI,
        uI = EI,
        xI = EI + iI >>> 1,
        kI = 2 * II,
        eI = xI,
        PI = gI[kI * xI + JI];
      for (; MI < uI;) {
        if (uI - MI < rI) {
          mI(II, JI, MI, uI, gI, wI), PI = gI[kI * xI + JI];
          break
        }
        var DI = uI - MI,
          LI = Math.random() * DI + MI | 0,
          XI = gI[kI * LI + JI],
          HI = Math.random() * DI + MI | 0,
          qI = gI[kI * HI + JI],
          hI = Math.random() * DI + MI | 0,
          ZI = gI[kI * hI + JI];
        XI <= qI ? ZI >= qI ? (eI = HI, PI = qI) : XI >= ZI ? (eI = LI, PI = XI) : (eI = hI, PI = ZI) : qI >= ZI ? (eI = HI, PI = qI) : ZI >= XI ? (eI = LI, PI = XI) : (eI = hI, PI = ZI);
        for (var KI = kI * (uI - 1), yI = kI * eI, cI = 0; cI < kI; ++cI, ++KI, ++yI) {
          var nI = gI[KI];
          gI[KI] = gI[yI], gI[yI] = nI
        }
        var CI = wI[uI - 1];
        wI[uI - 1] = wI[eI], wI[eI] = CI;
        for (KI = kI * (uI - 1), yI = kI * (eI = pI(II, JI, MI, uI - 1, gI, wI, PI)), cI = 0; cI < kI; ++cI, ++KI, ++yI) {
          nI = gI[KI];
          gI[KI] = gI[yI], gI[yI] = nI
        }
        CI = wI[uI - 1];
        if (wI[uI - 1] = wI[eI], wI[eI] = CI, xI < eI) {
          for (uI = eI - 1; MI < uI && gI[kI * (uI - 1) + JI] === PI;) uI -= 1;
          uI += 1
        } else {
          if (!(eI < xI)) break;
          for (MI = eI + 1; MI < uI && gI[kI * MI + JI] === PI;) MI += 1
        }
      }
      return pI(II, JI, iI, xI, gI, wI, gI[kI * xI + JI])
    };
    var pI = iI(46047)("lo<p0", ["p0"]),
      rI = 8;

    function mI(II, JI, iI, pI, rI, mI) {
      for (var EI = 2 * II, gI = EI * (iI + 1) + JI, wI = iI + 1; wI < pI; ++wI, gI += EI)
        for (var MI = rI[gI], uI = wI, xI = EI * (wI - 1); uI > iI && rI[xI + JI] > MI; --uI, xI -= EI) {
          for (var kI = xI, eI = xI + EI, PI = 0; PI < EI; ++PI, ++kI, ++eI) {
            var DI = rI[kI];
            rI[kI] = rI[eI], rI[eI] = DI
          }
          var LI = mI[uI];
          mI[uI] = mI[uI - 1], mI[uI - 1] = LI
        }
    }
  },
  46047: II => {
    II.exports = function(II, iI) {
      var pI = "abcdef".split("").concat(iI),
        rI = [];
      II.indexOf("lo") >= 0 && rI.push("lo=e[k+n]");
      II.indexOf("hi") >= 0 && rI.push("hi=e[k+o]");
      return pI.push(JI.replace("_", rI.join()).replace("$", II)), Function.apply(void 0, pI)
    };
    var JI = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  46023: II => {
    II.exports = function(II, pI) {
      pI <= 4 * JI ? iI(0, pI - 1, II) : MI(0, pI - 1, II)
    };
    var JI = 32;

    function iI(II, JI, iI) {
      for (var pI = 2 * (II + 1), rI = II + 1; rI <= JI; ++rI) {
        for (var mI = iI[pI++], EI = iI[pI++], gI = rI, wI = pI - 2; gI-- > II;) {
          var MI = iI[wI - 2],
            uI = iI[wI - 1];
          if (MI < mI) break;
          if (MI === mI && uI < EI) break;
          iI[wI] = MI, iI[wI + 1] = uI, wI -= 2
        }
        iI[wI] = mI, iI[wI + 1] = EI
      }
    }

    function pI(II, JI, iI) {
      JI *= 2;
      var pI = iI[II *= 2],
        rI = iI[II + 1];
      iI[II] = iI[JI], iI[II + 1] = iI[JI + 1], iI[JI] = pI, iI[JI + 1] = rI
    }

    function rI(II, JI, iI) {
      JI *= 2, iI[II *= 2] = iI[JI], iI[II + 1] = iI[JI + 1]
    }

    function mI(II, JI, iI, pI) {
      JI *= 2, iI *= 2;
      var rI = pI[II *= 2],
        mI = pI[II + 1];
      pI[II] = pI[JI], pI[II + 1] = pI[JI + 1], pI[JI] = pI[iI], pI[JI + 1] = pI[iI + 1], pI[iI] = rI, pI[iI + 1] = mI
    }

    function EI(II, JI, iI, pI, rI) {
      JI *= 2, rI[II *= 2] = rI[JI], rI[JI] = iI, rI[II + 1] = rI[JI + 1], rI[JI + 1] = pI
    }

    function gI(II, JI, iI) {
      JI *= 2;
      var pI = iI[II *= 2],
        rI = iI[JI];
      return !(pI < rI) && (pI !== rI || iI[II + 1] > iI[JI + 1])
    }

    function wI(II, JI, iI, pI) {
      var rI = pI[II *= 2];
      return rI < JI || rI === JI && pI[II + 1] < iI
    }

    function MI(II, uI, xI) {
      var kI = (uI - II + 1) / 6 | 0,
        eI = II + kI,
        PI = uI - kI,
        DI = II + uI >> 1,
        LI = DI - kI,
        XI = DI + kI,
        HI = eI,
        qI = LI,
        hI = DI,
        ZI = XI,
        KI = PI,
        yI = II + 1,
        cI = uI - 1,
        nI = 0;
      gI(HI, qI, xI) && (nI = HI, HI = qI, qI = nI), gI(ZI, KI, xI) && (nI = ZI, ZI = KI, KI = nI), gI(HI, hI, xI) && (nI = HI, HI = hI, hI = nI), gI(qI, hI, xI) && (nI = qI, qI = hI, hI = nI), gI(HI, ZI, xI) && (nI = HI, HI = ZI, ZI = nI), gI(hI, ZI, xI) && (nI = hI, hI = ZI, ZI = nI), gI(qI, KI, xI) && (nI = qI, qI = KI, KI = nI), gI(qI, hI, xI) && (nI = qI, qI = hI, hI = nI), gI(ZI, KI, xI) && (nI = ZI, ZI = KI, KI = nI);
      for (var CI = xI[2 * qI], FI = xI[2 * qI + 1], NI = xI[2 * ZI], AI = xI[2 * ZI + 1], VI = 2 * HI, bI = 2 * hI, WI = 2 * KI, GI = 2 * eI, jI = 2 * DI, oI = 2 * PI, fI = 0; fI < 2; ++fI) {
        var sI = xI[VI + fI],
          tI = xI[bI + fI],
          SI = xI[WI + fI];
        xI[GI + fI] = sI, xI[jI + fI] = tI, xI[oI + fI] = SI
      }
      rI(LI, II, xI), rI(XI, uI, xI);
      for (var TI = yI; TI <= cI; ++TI)
        if (wI(TI, CI, FI, xI)) TI !== yI && pI(TI, yI, xI), ++yI;
        else if (!wI(TI, NI, AI, xI))
        for (;;) {
          if (wI(cI, NI, AI, xI)) {
            wI(cI, CI, FI, xI) ? (mI(TI, yI, cI, xI), ++yI, --cI) : (pI(TI, cI, xI), --cI);
            break
          }
          if (--cI < TI) break
        }
      EI(II, yI - 1, CI, FI, xI), EI(uI, cI + 1, NI, AI, xI), yI - 2 - II <= JI ? iI(II, yI - 2, xI) : MI(II, yI - 2, xI), uI - (cI + 2) <= JI ? iI(cI + 2, uI, xI) : MI(cI + 2, uI, xI), cI - yI <= JI ? iI(yI, cI, xI) : MI(yI, cI, xI)
    }
  },
  46019: (II, JI, iI) => {
    II.exports = {
      init: function(II) {
        var JI = rI.nextPow2(II);
        wI.length < JI && (pI.free(wI), wI = pI.mallocInt32(JI));
        MI.length < JI && (pI.free(MI), MI = pI.mallocInt32(JI));
        uI.length < JI && (pI.free(uI), uI = pI.mallocInt32(JI));
        xI.length < JI && (pI.free(xI), xI = pI.mallocInt32(JI));
        kI.length < JI && (pI.free(kI), kI = pI.mallocInt32(JI));
        eI.length < JI && (pI.free(eI), eI = pI.mallocInt32(JI));
        var iI = 8 * JI;
        PI.length < iI && (pI.free(PI), PI = pI.mallocDouble(iI))
      },
      sweepBipartite: function(II, JI, iI, pI, rI, gI, kI, eI, XI, HI) {
        for (var qI = 0, hI = 2 * II, ZI = II - 1, KI = hI - 1, yI = iI; yI < pI; ++yI) {
          var cI = gI[yI],
            nI = hI * yI;
          PI[qI++] = rI[nI + ZI], PI[qI++] = -(cI + 1), PI[qI++] = rI[nI + KI], PI[qI++] = cI
        }
        for (yI = kI; yI < eI; ++yI) {
          cI = HI[yI] + EI;
          var CI = hI * yI;
          PI[qI++] = XI[CI + ZI], PI[qI++] = -cI, PI[qI++] = XI[CI + KI], PI[qI++] = cI
        }
        var FI = qI >>> 1;
        mI(PI, FI);
        var NI = 0,
          AI = 0;
        for (yI = 0; yI < FI; ++yI) {
          var VI = 0 | PI[2 * yI + 1];
          if (VI >= EI) DI(uI, xI, AI--, VI = VI - EI | 0);
          else if (VI >= 0) DI(wI, MI, NI--, VI);
          else if (VI <= -EI) {
            VI = -VI - EI | 0;
            for (var bI = 0; bI < NI; ++bI) {
              if (void 0 !== (WI = JI(wI[bI], VI))) return WI
            }
            LI(uI, xI, AI++, VI)
          } else {
            VI = -VI - 1 | 0;
            for (bI = 0; bI < AI; ++bI) {
              var WI;
              if (void 0 !== (WI = JI(VI, uI[bI]))) return WI
            }
            LI(wI, MI, NI++, VI)
          }
        }
      },
      sweepComplete: function(II, JI, iI, pI, rI, EI, gI, XI, HI, qI) {
        for (var hI = 0, ZI = 2 * II, KI = II - 1, yI = ZI - 1, cI = iI; cI < pI; ++cI) {
          var nI = EI[cI] + 1 << 1,
            CI = ZI * cI;
          PI[hI++] = rI[CI + KI], PI[hI++] = -nI, PI[hI++] = rI[CI + yI], PI[hI++] = nI
        }
        for (cI = gI; cI < XI; ++cI) {
          nI = qI[cI] + 1 << 1;
          var FI = ZI * cI;
          PI[hI++] = HI[FI + KI], PI[hI++] = 1 | -nI, PI[hI++] = HI[FI + yI], PI[hI++] = 1 | nI
        }
        var NI = hI >>> 1;
        mI(PI, NI);
        var AI = 0,
          VI = 0,
          bI = 0;
        for (cI = 0; cI < NI; ++cI) {
          var WI = 0 | PI[2 * cI + 1],
            GI = 1 & WI;
          if (cI < NI - 1 && WI >> 1 === PI[2 * cI + 3] >> 1 && (GI = 2, cI += 1), WI < 0) {
            for (var jI = -(WI >> 1) - 1, oI = 0; oI < bI; ++oI) {
              if (void 0 !== (fI = JI(kI[oI], jI))) return fI
            }
            if (0 !== GI)
              for (oI = 0; oI < AI; ++oI) {
                if (void 0 !== (fI = JI(wI[oI], jI))) return fI
              }
            if (1 !== GI)
              for (oI = 0; oI < VI; ++oI) {
                var fI;
                if (void 0 !== (fI = JI(uI[oI], jI))) return fI
              }
            0 === GI ? LI(wI, MI, AI++, jI) : 1 === GI ? LI(uI, xI, VI++, jI) : 2 === GI && LI(kI, eI, bI++, jI)
          } else {
            jI = (WI >> 1) - 1;
            0 === GI ? DI(wI, MI, AI--, jI) : 1 === GI ? DI(uI, xI, VI--, jI) : 2 === GI && DI(kI, eI, bI--, jI)
          }
        }
      },
      scanBipartite: function(II, JI, iI, pI, rI, gI, uI, xI, kI, eI, XI, HI) {
        var qI = 0,
          hI = 2 * II,
          ZI = JI,
          KI = JI + II,
          yI = 1,
          cI = 1;
        pI ? cI = EI : yI = EI;
        for (var nI = rI; nI < gI; ++nI) {
          var CI = nI + yI,
            FI = hI * nI;
          PI[qI++] = uI[FI + ZI], PI[qI++] = -CI, PI[qI++] = uI[FI + KI], PI[qI++] = CI
        }
        for (nI = kI; nI < eI; ++nI) {
          CI = nI + cI;
          var NI = hI * nI;
          PI[qI++] = XI[NI + ZI], PI[qI++] = -CI
        }
        var AI = qI >>> 1;
        mI(PI, AI);
        var VI = 0;
        for (nI = 0; nI < AI; ++nI) {
          var bI = 0 | PI[2 * nI + 1];
          if (bI < 0) {
            var WI = !1;
            if ((CI = -bI) >= EI ? (WI = !pI, CI -= EI) : (WI = !!pI, CI -= 1), WI) LI(wI, MI, VI++, CI);
            else {
              var GI = HI[CI],
                jI = hI * CI,
                oI = XI[jI + JI + 1],
                fI = XI[jI + JI + 1 + II];
              II: for (var sI = 0; sI < VI; ++sI) {
                var tI = wI[sI],
                  SI = hI * tI;
                if (!(fI < uI[SI + JI + 1] || uI[SI + JI + 1 + II] < oI)) {
                  for (var TI = JI + 2; TI < II; ++TI)
                    if (XI[jI + TI + II] < uI[SI + TI] || uI[SI + TI + II] < XI[jI + TI]) continue II;
                  var dI, aI = xI[tI];
                  if (void 0 !== (dI = pI ? iI(GI, aI) : iI(aI, GI))) return dI
                }
              }
            }
          } else DI(wI, MI, VI--, bI - yI)
        }
      },
      scanComplete: function(II, JI, iI, pI, rI, gI, MI, uI, xI, kI, eI) {
        for (var DI = 0, LI = 2 * II, XI = JI, HI = JI + II, qI = pI; qI < rI; ++qI) {
          var hI = qI + EI,
            ZI = LI * qI;
          PI[DI++] = gI[ZI + XI], PI[DI++] = -hI, PI[DI++] = gI[ZI + HI], PI[DI++] = hI
        }
        for (qI = uI; qI < xI; ++qI) {
          hI = qI + 1;
          var KI = LI * qI;
          PI[DI++] = kI[KI + XI], PI[DI++] = -hI
        }
        var yI = DI >>> 1;
        mI(PI, yI);
        var cI = 0;
        for (qI = 0; qI < yI; ++qI) {
          var nI = 0 | PI[2 * qI + 1];
          if (nI < 0) {
            if ((hI = -nI) >= EI) wI[cI++] = hI - EI;
            else {
              var CI = eI[hI -= 1],
                FI = LI * hI,
                NI = kI[FI + JI + 1],
                AI = kI[FI + JI + 1 + II];
              II: for (var VI = 0; VI < cI; ++VI) {
                var bI = wI[VI],
                  WI = MI[bI];
                if (WI === CI) break;
                var GI = LI * bI;
                if (!(AI < gI[GI + JI + 1] || gI[GI + JI + 1 + II] < NI)) {
                  for (var jI = JI + 2; jI < II; ++jI)
                    if (kI[FI + jI + II] < gI[GI + jI] || gI[GI + jI + II] < kI[FI + jI]) continue II;
                  var oI = iI(WI, CI);
                  if (void 0 !== oI) return oI
                }
              }
            }
          } else {
            for (hI = nI - EI, VI = cI - 1; VI >= 0; --VI)
              if (wI[VI] === hI) {
                for (jI = VI + 1; jI < cI; ++jI) wI[jI - 1] = wI[jI];
                break
              }-- cI
          }
        }
      }
    };
    var pI = iI(45997),
      rI = iI(45999),
      mI = iI(46023),
      EI = 1 << 28,
      gI = 1024,
      wI = pI.mallocInt32(gI),
      MI = pI.mallocInt32(gI),
      uI = pI.mallocInt32(gI),
      xI = pI.mallocInt32(gI),
      kI = pI.mallocInt32(gI),
      eI = pI.mallocInt32(gI),
      PI = pI.mallocDouble(8192);

    function DI(II, JI, iI, pI) {
      var rI = JI[pI],
        mI = II[iI - 1];
      II[rI] = mI, JI[mI] = rI
    }

    function LI(II, JI, iI, pI) {
      II[iI] = pI, JI[pI] = iI
    }
  },
  46005: II => {
    function JI(II, iI, pI) {
      var rI = 0 | II[pI];
      if (rI <= 0) return [];
      var mI, EI = new Array(rI);
      if (pI === II.length - 1)
        for (mI = 0; mI < rI; ++mI) EI[mI] = iI;
      else
        for (mI = 0; mI < rI; ++mI) EI[mI] = JI(II, iI, pI + 1);
      return EI
    }
    II.exports = function(II, iI) {
      switch ("undefined" === typeof iI && (iI = 0), typeof II) {
        case "number":
          if (II > 0) return function(II, JI) {
            var iI, pI;
            for (iI = new Array(II), pI = 0; pI < II; ++pI) iI[pI] = JI;
            return iI
          }(0 | II, iI);
          break;
        case "object":
          if ("number" === typeof II.length) return JI(II, iI, 0)
      }
      return []
    }
  },
  45962: (II, JI, iI) => {
    II.exports = function() {
      var II = this;
      this.components = {}, this.comps = this.components;
      var JI = this.components,
        iI = 1,
        rI = {},
        mI = [],
        EI = [],
        gI = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function wI(II, iI) {
        var pI = JI[iI],
          mI = rI[iI],
          EI = mI.hash[II];
        EI && (mI.remove(II), pI.QV && (pI.multi ? (EI.forEach((JI => {
          JI && pI.QV(II, JI)
        })), EI.length = 0) : pI.QV(II, EI)), gI.removals.push(mI), MI())
      }

      function MI() {
        gI.timeout || (gI.timeout = !0, setTimeout(uI, 1))
      }

      function uI() {
        gI.timeout = !1, xI()
      }

      function xI() {
        gI.multiComps.length && function(II) {
          for (var JI = 0; JI < II.length; JI++) {
            var {
              entID: iI,
              data: pI
            } = II[JI], rI = pI.hash[iI];
            if (rI) {
              for (var mI = 0; mI < rI.length; mI++) rI[mI] || (rI.splice(mI, 1), mI--);
              0 === rI.length && (pI.remove(iI), gI.removals.push(pI))
            }
          }
          II.length = 0
        }(gI.multiComps), gI.removals.length && function(II) {
          for (var JI = 0; JI < II.length; JI++) {
            II[JI].flush()
          }
          II.length = 0
        }(gI.removals)
      }
      this.LrI = rI, this._systems = mI, this._renderSystems = EI, this.HrI = function(JI) {
        var pI = iI++;
        return Array.isArray(JI) && JI.forEach((JI => II.q_(pI, JI))), pI
      }, this.deleteEntity = function(JI) {
        return Object.keys(rI).forEach((II => {
          rI[II].hash[JI] && wI(JI, II)
        })), II
      }, this.XrI = function(II) {
        if (!II) throw new Error("Missing component definition");
        var iI = II.name;
        if (!iI) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof iI) throw new Error("Component name must be a string.");
        if ("" === iI) throw new Error("Component name must be a non-empty string.");
        if (rI[iI]) throw new Error(`Component ${iI} already exists.`);
        var gI = {};
        return gI.name = iI, gI.multi = !!II.multi, gI.order = isNaN(II.order) ? 99 : II.order, gI.stateConstructor = II.stateConstructor || null, gI.state = II.state || {}, gI.mC = II.mC || null, gI.QV = II.QV || null, gI.system = II.system || null, gI.bC = II.bC || null, JI[iI] = gI, rI[iI] = new pI, rI[iI]._pendingMultiCleanup = !1, rI[iI]._multiCleanupIDs = gI.multi ? [] : null, gI.system && (mI.push(iI), mI.sort(((II, iI) => JI[II].order - JI[iI].order))), gI.bC && (EI.push(iI), EI.sort(((II, iI) => JI[II].order - JI[iI].order))), iI
      }, this.overwriteComponent = function(II, iI) {
        var pI = JI[II];
        if (!pI) throw new Error(`Unknown component: ${II}`);
        if (!iI) throw new Error("Missing component definition");
        if (pI.name !== iI.name) throw new Error("Overwriting component must use the same name property.");
        var gI = {};
        gI.name = II, gI.multi = !!iI.multi, gI.order = isNaN(iI.order) ? 99 : iI.order, gI.state = iI.state || {}, gI.mC = iI.mC || null, gI.QV = iI.QV || null, gI.system = iI.system || null, gI.bC = iI.bC || null, JI[II] = gI, rI[II]._pendingMultiCleanup = !1, rI[II]._multiCleanupIDs = gI.multi ? [] : null;
        var wI = mI.indexOf(II);
        gI.system && wI < 0 && mI.push(II), !gI.system && wI >= 0 && mI.splice(wI, 1), mI.sort(((II, iI) => JI[II].order - JI[iI].order));
        var MI = EI.indexOf(II);
        gI.bC && MI < 0 && EI.push(II), !gI.bC && MI >= 0 && EI.splice(MI, 1), EI.sort(((II, iI) => JI[II].order - JI[iI].order));
        var uI = gI.state;
        return this.hrI(II).forEach((II => {
          for (var JI in uI) JI in II || (II[JI] = uI[JI]);
          gI.mC && gI.mC(II.ZrI, II)
        })), II
      }, this.deleteComponent = function(iI) {
        var pI = rI[iI];
        if (!pI) throw new Error(`Unknown component: ${iI}`);
        pI.flush(), pI.list.forEach((II => {
          II && wI(II.ZrI || II[0].ZrI, iI)
        }));
        var gI = mI.indexOf(iI),
          MI = EI.indexOf(iI);
        return gI > -1 && mI.splice(gI, 1), MI > -1 && EI.splice(MI, 1), rI[iI].dispose(), delete rI[iI], delete JI[iI], II
      }, this.q_ = function(II, iI, pI) {
        var mI, EI = JI[iI],
          gI = rI[iI];
        if (!gI) throw new Error(`Unknown component: ${iI}.`);
        if (gI.hash[II] && !EI.multi) throw new Error(`Entity ${II} already has component: ${iI}.`);
        if (EI.stateConstructor) {
          if (!(mI = new EI.stateConstructor).hasOwnProperty("ZrI")) throw new Error(`Component ${EI.name} stateConstructor type does not have property __id`);
          Object.assign(mI, EI.state, pI)
        } else mI = {
          ZrI: II,
          ...EI.state,
          ...pI
        };
        if (mI.ZrI = II, EI.multi) {
          var wI = gI.hash[II];
          wI || (wI = [], gI.add(II, wI)), wI.push(mI)
        } else gI.add(II, mI);
        return EI.mC && EI.mC(II, mI), this
      }, this.KrI = function(II, JI) {
        var iI = rI[JI];
        if (!iI) throw new Error(`Unknown component: ${JI}.`);
        return !!iI.hash[II]
      }, this.qrI = function(JI, iI) {
        if (!rI[iI]) throw new Error(`Unknown component: ${iI}.`);
        return wI(JI, iI), II
      }, this.getState = function(II, JI) {
        var iI = rI[JI];
        if (!iI) throw new Error(`Unknown component: ${JI}.`);
        return iI.hash[II]
      }, this.hrI = function(II) {
        var JI = rI[II];
        if (!JI) throw new Error(`Unknown component: ${II}.`);
        return xI(), JI.list
      }, this.yrI = function(II) {
        if (!rI[II]) throw new Error(`Unknown component: ${II}.`);
        var JI = rI[II].hash;
        return II => JI[II]
      }, this.crI = function(II) {
        if (!rI[II]) throw new Error(`Unknown component: ${II}.`);
        var JI = rI[II].hash;
        return II => !!JI[II]
      }, this.Tx = function(iI) {
        xI();
        for (var pI = 0; pI < mI.length; pI++) {
          var EI = mI[pI],
            gI = JI[EI],
            wI = rI[EI];
          gI.system(iI, wI.list), xI()
        }
        return II
      }, this.render = function(iI) {
        xI();
        for (var pI = 0; pI < EI.length; pI++) {
          var mI = EI[pI],
            gI = JI[mI],
            wI = rI[mI];
          gI.bC(iI, wI.list), xI()
        }
        return II
      }, this.removeMultiComponent = function(iI, pI, mI) {
        var EI = JI[pI],
          wI = rI[pI];
        if (!wI) throw new Error(`Unknown component: ${pI}.`);
        if (!EI.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(II, JI, iI, pI) {
          var rI = iI.hash[II];
          if (rI) {
            var mI = rI[pI];
            mI && (rI[pI] = null, JI.QV && JI.QV(II, mI), gI.multiComps.push({
              entID: II,
              data: iI
            }), MI())
          }
        }(iI, EI, wI, mI), II
      }
    };
    var pI = iI(45965)
  },
  45965: II => {
    function JI(II, JI) {
      var iI = II._map[JI];
      if (delete II.hash[JI], delete II._map[JI], iI === II.list.length - 1) II.list.pop(), II._idList.pop();
      else {
        var pI = II.list.pop();
        II.list[iI] = pI;
        var rI = II._idList.pop();
        II._idList[iI] = rI, II._map[rI] = iI
      }
    }
    II.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(II, JI) {
        if ("number" === typeof this._map[II]) {
          var iI = this._map[II];
          this.hash[II] = JI, this.list[iI] = JI, this._idList[iI] = II
        } else this._map[II] = this.list.length, this.hash[II] = JI, this.list.push(JI), this._idList.push(II)
      }
      remove(II) {
        var JI = this._map[II];
        this.hash[II] = null, this.list[JI] = null, this._pendingRemovals.push(II)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var II = 0; II < this._pendingRemovals.length; II++) {
          var iI = this._pendingRemovals[II];
          null === this.hash[iI] && JI(this, iI)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  45919: II => {
    II.exports = function(II) {
      for (var JI = new Array(II), iI = 0; iI < II; ++iI) JI[iI] = iI;
      return JI
    }
  },
  45923: II => {
    function JI(II) {
      return !!II.constructor && "function" === typeof II.constructor.isBuffer && II.constructor.isBuffer(II)
    }
    II.exports = function(II) {
      return null != II && (JI(II) || function(II) {
        return "function" === typeof II.readFloatLE && "function" === typeof II.slice && JI(II.slice(0, 0))
      }(II) || !!II._isBuffer)
    }
  },
  46086: (II, JI, iI) => {
    II = iI.nmd(II);
    var pI = "__lodash_hash_undefined__",
      rI = 9007199254740991,
      mI = "[object Arguments]",
      EI = "[object Boolean]",
      gI = "[object Date]",
      wI = "[object Function]",
      MI = "[object GeneratorFunction]",
      uI = "[object Map]",
      xI = "[object Number]",
      kI = "[object Object]",
      eI = "[object Promise]",
      PI = "[object RegExp]",
      DI = "[object Set]",
      LI = "[object String]",
      XI = "[object Symbol]",
      HI = "[object WeakMap]",
      qI = "[object ArrayBuffer]",
      hI = "[object DataView]",
      ZI = "[object Float32Array]",
      KI = "[object Float64Array]",
      yI = "[object Int8Array]",
      cI = "[object Int16Array]",
      nI = "[object Int32Array]",
      CI = "[object Uint8Array]",
      FI = "[object Uint8ClampedArray]",
      NI = "[object Uint16Array]",
      AI = "[object Uint32Array]",
      VI = /\w*$/,
      bI = /^\[object .+?Constructor\]$/,
      WI = /^(?:0|[1-9]\d*)$/,
      GI = {};
    GI[mI] = GI["[object Array]"] = GI[qI] = GI[hI] = GI[EI] = GI[gI] = GI[ZI] = GI[KI] = GI[yI] = GI[cI] = GI[nI] = GI[uI] = GI[xI] = GI[kI] = GI[PI] = GI[DI] = GI[LI] = GI[XI] = GI[CI] = GI[FI] = GI[NI] = GI[AI] = !0, GI["[object Error]"] = GI[wI] = GI[HI] = !1;
    var jI = "object" == typeof iI.g && iI.g && iI.g.Object === Object && iI.g,
      oI = "object" == typeof self && self && self.Object === Object && self,
      fI = jI || oI || Function("return this")(),
      sI = JI && !JI.nodeType && JI,
      tI = sI && II && !II.nodeType && II,
      SI = tI && tI.exports === sI;

    function TI(II, JI) {
      return II.set(JI[0], JI[1]), II
    }

    function dI(II, JI) {
      return II.add(JI), II
    }

    function aI(II, JI, iI, pI) {
      var rI = -1,
        mI = II ? II.length : 0;
      for (pI && mI && (iI = II[++rI]); ++rI < mI;) iI = JI(iI, II[rI], rI, II);
      return iI
    }

    function OI(II) {
      var JI = !1;
      if (null != II && "function" != typeof II.toString) try {
        JI = !!(II + "")
      } catch (iI) {}
      return JI
    }

    function YI(II) {
      var JI = -1,
        iI = Array(II.size);
      return II.forEach((function(II, pI) {
        iI[++JI] = [pI, II]
      })), iI
    }

    function RI(II, JI) {
      return function(iI) {
        return II(JI(iI))
      }
    }

    function QI(II) {
      var JI = -1,
        iI = Array(II.size);
      return II.forEach((function(II) {
        iI[++JI] = II
      })), iI
    }
    var UI = Array.prototype,
      lI = Function.prototype,
      vI = Object.prototype,
      zI = fI["__core-js_shared__"],
      BI = function() {
        var II = /[^.]+$/.exec(zI && zI.keys && zI.keys.IE_PROTO || "");
        return II ? "Symbol(src)_1." + II : ""
      }(),
      IJ = lI.toString,
      JJ = vI.hasOwnProperty,
      iJ = vI.toString,
      pJ = RegExp("^" + IJ.call(JJ).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      rJ = SI ? fI.ux : void 0,
      mJ = fI.Symbol,
      EJ = fI.Uint8Array,
      gJ = RI(Object.getPrototypeOf, Object),
      wJ = Object.create,
      MJ = vI.propertyIsEnumerable,
      uJ = UI.splice,
      xJ = Object.getOwnPropertySymbols,
      kJ = rJ ? rJ.isBuffer : void 0,
      eJ = RI(Object.keys, Object),
      PJ = SJ(fI, "DataView"),
      DJ = SJ(fI, "Map"),
      LJ = SJ(fI, "Promise"),
      XJ = SJ(fI, "Set"),
      HJ = SJ(fI, "WeakMap"),
      qJ = SJ(Object, "create"),
      hJ = YJ(PJ),
      ZJ = YJ(DJ),
      KJ = YJ(LJ),
      yJ = YJ(XJ),
      cJ = YJ(HJ),
      nJ = mJ ? mJ.prototype : void 0,
      CJ = nJ ? nJ.valueOf : void 0;

    function FJ(II) {
      var JI = -1,
        iI = II ? II.length : 0;
      for (this.clear(); ++JI < iI;) {
        var pI = II[JI];
        this.set(pI[0], pI[1])
      }
    }

    function NJ(II) {
      var JI = -1,
        iI = II ? II.length : 0;
      for (this.clear(); ++JI < iI;) {
        var pI = II[JI];
        this.set(pI[0], pI[1])
      }
    }

    function AJ(II) {
      var JI = -1,
        iI = II ? II.length : 0;
      for (this.clear(); ++JI < iI;) {
        var pI = II[JI];
        this.set(pI[0], pI[1])
      }
    }

    function VJ(II) {
      this.__data__ = new NJ(II)
    }

    function bJ(II, JI) {
      var iI = QJ(II) || function(II) {
          return function(II) {
            return function(II) {
              return !!II && "object" == typeof II
            }(II) && UJ(II)
          }(II) && JJ.call(II, "callee") && (!MJ.call(II, "callee") || iJ.call(II) == mI)
        }(II) ? function(II, JI) {
          for (var iI = -1, pI = Array(II); ++iI < II;) pI[iI] = JI(iI);
          return pI
        }(II.length, String) : [],
        pI = iI.length,
        rI = !!pI;
      for (var EI in II) !JI && !JJ.call(II, EI) || rI && ("length" == EI || aJ(EI, pI)) || iI.push(EI);
      return iI
    }

    function WJ(II, JI, iI) {
      var pI = II[JI];
      JJ.call(II, JI) && RJ(pI, iI) && (void 0 !== iI || JI in II) || (II[JI] = iI)
    }

    function GJ(II, JI) {
      for (var iI = II.length; iI--;)
        if (RJ(II[iI][0], JI)) return iI;
      return -1
    }

    function jJ(II, JI, iI, pI, rI, eI, HI) {
      var bI;
      if (pI && (bI = eI ? pI(II, rI, eI, HI) : pI(II)), void 0 !== bI) return bI;
      if (!zJ(II)) return II;
      var WI = QJ(II);
      if (WI) {
        if (bI = function(II) {
            var JI = II.length,
              iI = II.constructor(JI);
            JI && "string" == typeof II[0] && JJ.call(II, "index") && (iI.index = II.index, iI.input = II.input);
            return iI
          }(II), !JI) return function(II, JI) {
          var iI = -1,
            pI = II.length;
          JI || (JI = Array(pI));
          for (; ++iI < pI;) JI[iI] = II[iI];
          return JI
        }(II, bI)
      } else {
        var jI = dJ(II),
          oI = jI == wI || jI == MI;
        if (lJ(II)) return function(II, JI) {
          if (JI) return II.slice();
          var iI = new II.constructor(II.length);
          return II.copy(iI), iI
        }(II, JI);
        if (jI == kI || jI == mI || oI && !eI) {
          if (OI(II)) return eI ? II : {};
          if (bI = function(II) {
              return "function" != typeof II.constructor || OJ(II) ? {} : (JI = gJ(II), zJ(JI) ? wJ(JI) : {});
              var JI
            }(oI ? {} : II), !JI) return function(II, JI) {
            return sJ(II, TJ(II), JI)
          }(II, function(II, JI) {
            return II && sJ(JI, BJ(JI), II)
          }(bI, II))
        } else {
          if (!GI[jI]) return eI ? II : {};
          bI = function(II, JI, iI, pI) {
            var rI = II.constructor;
            switch (JI) {
              case qI:
                return fJ(II);
              case EI:
              case gI:
                return new rI(+II);
              case hI:
                return function(II, JI) {
                  var iI = JI ? fJ(II.buffer) : II.buffer;
                  return new II.constructor(iI, II.byteOffset, II.byteLength)
                }(II, pI);
              case ZI:
              case KI:
              case yI:
              case cI:
              case nI:
              case CI:
              case FI:
              case NI:
              case AI:
                return function(II, JI) {
                  var iI = JI ? fJ(II.buffer) : II.buffer;
                  return new II.constructor(iI, II.byteOffset, II.length)
                }(II, pI);
              case uI:
                return function(II, JI, iI) {
                  var pI = JI ? iI(YI(II), !0) : YI(II);
                  return aI(pI, TI, new II.constructor)
                }(II, pI, iI);
              case xI:
              case LI:
                return new rI(II);
              case PI:
                return function(II) {
                  var JI = new II.constructor(II.source, VI.exec(II));
                  return JI.lastIndex = II.lastIndex, JI
                }(II);
              case DI:
                return function(II, JI, iI) {
                  var pI = JI ? iI(QI(II), !0) : QI(II);
                  return aI(pI, dI, new II.constructor)
                }(II, pI, iI);
              case XI:
                return mI = II, CJ ? Object(CJ.call(mI)) : {}
            }
            var mI
          }(II, jI, jJ, JI)
        }
      }
      HI || (HI = new VJ);
      var fI = HI.get(II);
      if (fI) return fI;
      if (HI.set(II, bI), !WI) var sI = iI ? function(II) {
        return function(II, JI, iI) {
          var pI = JI(II);
          return QJ(II) ? pI : function(II, JI) {
            for (var iI = -1, pI = JI.length, rI = II.length; ++iI < pI;) II[rI + iI] = JI[iI];
            return II
          }(pI, iI(II))
        }(II, BJ, TJ)
      }(II) : BJ(II);
      return function(II, JI) {
        for (var iI = -1, pI = II ? II.length : 0; ++iI < pI && !1 !== JI(II[iI], iI, II););
      }(sI || II, (function(rI, mI) {
        sI && (rI = II[mI = rI]), WJ(bI, mI, jJ(rI, JI, iI, pI, mI, II, HI))
      })), bI
    }

    function oJ(II) {
      return !(!zJ(II) || (JI = II, BI && BI in JI)) && (vJ(II) || OI(II) ? pJ : bI).test(YJ(II));
      var JI
    }

    function fJ(II) {
      var JI = new II.constructor(II.byteLength);
      return new EJ(JI).set(new EJ(II)), JI
    }

    function sJ(II, JI, iI, pI) {
      iI || (iI = {});
      for (var rI = -1, mI = JI.length; ++rI < mI;) {
        var EI = JI[rI],
          gI = pI ? pI(iI[EI], II[EI], EI, iI, II) : void 0;
        WJ(iI, EI, void 0 === gI ? II[EI] : gI)
      }
      return iI
    }

    function tJ(II, JI) {
      var iI = II.__data__;
      return function(II) {
        var JI = typeof II;
        return "string" == JI || "number" == JI || "symbol" == JI || "boolean" == JI ? "__proto__" !== II : null === II
      }(JI) ? iI["string" == typeof JI ? "string" : "hash"] : iI.map
    }

    function SJ(II, JI) {
      var iI = function(II, JI) {
        return null == II ? void 0 : II[JI]
      }(II, JI);
      return oJ(iI) ? iI : void 0
    }
    FJ.prototype.clear = function() {
      this.__data__ = qJ ? qJ(null) : {}
    }, FJ.prototype.delete = function(II) {
      return this.has(II) && delete this.__data__[II]
    }, FJ.prototype.get = function(II) {
      var JI = this.__data__;
      if (qJ) {
        var iI = JI[II];
        return iI === pI ? void 0 : iI
      }
      return JJ.call(JI, II) ? JI[II] : void 0
    }, FJ.prototype.has = function(II) {
      var JI = this.__data__;
      return qJ ? void 0 !== JI[II] : JJ.call(JI, II)
    }, FJ.prototype.set = function(II, JI) {
      return this.__data__[II] = qJ && void 0 === JI ? pI : JI, this
    }, NJ.prototype.clear = function() {
      this.__data__ = []
    }, NJ.prototype.delete = function(II) {
      var JI = this.__data__,
        iI = GJ(JI, II);
      return !(iI < 0) && (iI == JI.length - 1 ? JI.pop() : uJ.call(JI, iI, 1), !0)
    }, NJ.prototype.get = function(II) {
      var JI = this.__data__,
        iI = GJ(JI, II);
      return iI < 0 ? void 0 : JI[iI][1]
    }, NJ.prototype.has = function(II) {
      return GJ(this.__data__, II) > -1
    }, NJ.prototype.set = function(II, JI) {
      var iI = this.__data__,
        pI = GJ(iI, II);
      return pI < 0 ? iI.push([II, JI]) : iI[pI][1] = JI, this
    }, AJ.prototype.clear = function() {
      this.__data__ = {
        hash: new FJ,
        map: new(DJ || NJ),
        string: new FJ
      }
    }, AJ.prototype.delete = function(II) {
      return tJ(this, II).delete(II)
    }, AJ.prototype.get = function(II) {
      return tJ(this, II).get(II)
    }, AJ.prototype.has = function(II) {
      return tJ(this, II).has(II)
    }, AJ.prototype.set = function(II, JI) {
      return tJ(this, II).set(II, JI), this
    }, VJ.prototype.clear = function() {
      this.__data__ = new NJ
    }, VJ.prototype.delete = function(II) {
      return this.__data__.delete(II)
    }, VJ.prototype.get = function(II) {
      return this.__data__.get(II)
    }, VJ.prototype.has = function(II) {
      return this.__data__.has(II)
    }, VJ.prototype.set = function(II, JI) {
      var iI = this.__data__;
      if (iI instanceof NJ) {
        var pI = iI.__data__;
        if (!DJ || pI.length < 199) return pI.push([II, JI]), this;
        iI = this.__data__ = new AJ(pI)
      }
      return iI.set(II, JI), this
    };
    var TJ = xJ ? RI(xJ, Object) : function() {
        return []
      },
      dJ = function(II) {
        return iJ.call(II)
      };

    function aJ(II, JI) {
      return !!(JI = null == JI ? rI : JI) && ("number" == typeof II || WI.test(II)) && II > -1 && II % 1 == 0 && II < JI
    }

    function OJ(II) {
      var JI = II && II.constructor;
      return II === ("function" == typeof JI && JI.prototype || vI)
    }

    function YJ(II) {
      if (null != II) {
        try {
          return IJ.call(II)
        } catch (JI) {}
        try {
          return II + ""
        } catch (JI) {}
      }
      return ""
    }

    function RJ(II, JI) {
      return II === JI || II !== II && JI !== JI
    }(PJ && dJ(new PJ(new ArrayBuffer(1))) != hI || DJ && dJ(new DJ) != uI || LJ && dJ(LJ.resolve()) != eI || XJ && dJ(new XJ) != DI || HJ && dJ(new HJ) != HI) && (dJ = function(II) {
      var JI = iJ.call(II),
        iI = JI == kI ? II.constructor : void 0,
        pI = iI ? YJ(iI) : void 0;
      if (pI) switch (pI) {
        case hJ:
          return hI;
        case ZJ:
          return uI;
        case KJ:
          return eI;
        case yJ:
          return DI;
        case cJ:
          return HI
      }
      return JI
    });
    var QJ = Array.isArray;

    function UJ(II) {
      return null != II && function(II) {
        return "number" == typeof II && II > -1 && II % 1 == 0 && II <= rI
      }(II.length) && !vJ(II)
    }
    var lJ = kJ || function() {
      return !1
    };

    function vJ(II) {
      var JI = zJ(II) ? iJ.call(II) : "";
      return JI == wI || JI == MI
    }

    function zJ(II) {
      var JI = typeof II;
      return !!II && ("object" == JI || "function" == JI)
    }

    function BJ(II) {
      return UJ(II) ? bJ(II) : function(II) {
        if (!OJ(II)) return eJ(II);
        var JI = [];
        for (var iI in Object(II)) JJ.call(II, iI) && "constructor" != iI && JI.push(iI);
        return JI
      }(II)
    }
    II.exports = function(II) {
      return jJ(II, !0, !0)
    }
  },
  45914: (II, JI, iI) => {
    var pI = iI(45919),
      rI = iI(45923),
      mI = "undefined" !== typeof Float64Array;

    function EI(II, JI) {
      return II[0] - JI[0]
    }

    function gI() {
      var II, JI = this.stride,
        iI = new Array(JI.length);
      for (II = 0; II < iI.length; ++II) iI[II] = [Math.abs(JI[II]), II];
      iI.sort(EI);
      var pI = new Array(iI.length);
      for (II = 0; II < pI.length; ++II) pI[II] = iI[II][1];
      return pI
    }

    function wI(II, JI) {
      var iI = ["View", JI, "d", II].join("");
      JI < 0 && (iI = "View_Nil" + II);
      var rI = "generic" === II;
      if (-1 === JI) {
        var mI = "function " + iI + "(a){this.data=a;};var proto=" + iI + ".prototype;proto.dtype='" + II + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + iI + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + iI + "(a){return new " + iI + "(a);}";
        return new Function(mI)()
      }
      if (0 === JI) {
        mI = "function " + iI + "(a,d) {this.data = a;this.offset = d};var proto=" + iI + ".prototype;proto.dtype='" + II + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + iI + "_copy() {return new " + iI + "(this.data,this.offset)};proto.pick=function " + iI + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + iI + "_get(){return " + (rI ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + iI + "_set(v){return " + (rI ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + iI + "(a,b,c,d){return new " + iI + "(a,d)}";
        return new Function("TrivialArray", mI)(MI[II][0])
      }
      mI = ["'use strict'"];
      var EI = pI(JI),
        wI = EI.map((function(II) {
          return "i" + II
        })),
        uI = "this.offset+" + EI.map((function(II) {
          return "this.stride[" + II + "]*i" + II
        })).join("+"),
        xI = EI.map((function(II) {
          return "b" + II
        })).join(","),
        kI = EI.map((function(II) {
          return "c" + II
        })).join(",");
      mI.push("function " + iI + "(a," + xI + "," + kI + ",d){this.data=a", "this.shape=[" + xI + "]", "this.stride=[" + kI + "]", "this.offset=d|0}", "var proto=" + iI + ".prototype", "proto.dtype='" + II + "'", "proto.dimension=" + JI), mI.push("Object.defineProperty(proto,'size',{get:function " + iI + "_size(){return " + EI.map((function(II) {
        return "this.shape[" + II + "]"
      })).join("*"), "}})"), 1 === JI ? mI.push("proto.order=[0]") : (mI.push("Object.defineProperty(proto,'order',{get:"), JI < 4 ? (mI.push("function " + iI + "_order(){"), 2 === JI ? mI.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === JI && mI.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : mI.push("ORDER})")), mI.push("proto.set=function " + iI + "_set(" + wI.join(",") + ",v){"), rI ? mI.push("return this.data.set(" + uI + ",v)}") : mI.push("return this.data[" + uI + "]=v}"), mI.push("proto.get=function " + iI + "_get(" + wI.join(",") + "){"), rI ? mI.push("return this.data.get(" + uI + ")}") : mI.push("return this.data[" + uI + "]}"), mI.push("proto.index=function " + iI + "_index(", wI.join(), "){return " + uI + "}"), mI.push("proto.hi=function " + iI + "_hi(" + wI.join(",") + "){return new " + iI + "(this.data," + EI.map((function(II) {
        return ["(typeof i", II, "!=='number'||i", II, "<0)?this.shape[", II, "]:i", II, "|0"].join("")
      })).join(",") + "," + EI.map((function(II) {
        return "this.stride[" + II + "]"
      })).join(",") + ",this.offset)}");
      var eI = EI.map((function(II) {
          return "a" + II + "=this.shape[" + II + "]"
        })),
        PI = EI.map((function(II) {
          return "c" + II + "=this.stride[" + II + "]"
        }));
      mI.push("proto.lo=function " + iI + "_lo(" + wI.join(",") + "){var b=this.offset,d=0," + eI.join(",") + "," + PI.join(","));
      for (var DI = 0; DI < JI; ++DI) mI.push("if(typeof i" + DI + "==='number'&&i" + DI + ">=0){d=i" + DI + "|0;b+=c" + DI + "*d;a" + DI + "-=d}");
      mI.push("return new " + iI + "(this.data," + EI.map((function(II) {
        return "a" + II
      })).join(",") + "," + EI.map((function(II) {
        return "c" + II
      })).join(",") + ",b)}"), mI.push("proto.step=function " + iI + "_step(" + wI.join(",") + "){var " + EI.map((function(II) {
        return "a" + II + "=this.shape[" + II + "]"
      })).join(",") + "," + EI.map((function(II) {
        return "b" + II + "=this.stride[" + II + "]"
      })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
      for (DI = 0; DI < JI; ++DI) mI.push("if(typeof i" + DI + "==='number'){d=i" + DI + "|0;if(d<0){c+=b" + DI + "*(a" + DI + "-1);a" + DI + "=ceil(-a" + DI + "/d)}else{a" + DI + "=ceil(a" + DI + "/d)}b" + DI + "*=d}");
      mI.push("return new " + iI + "(this.data," + EI.map((function(II) {
        return "a" + II
      })).join(",") + "," + EI.map((function(II) {
        return "b" + II
      })).join(",") + ",c)}");
      var LI = new Array(JI),
        XI = new Array(JI);
      for (DI = 0; DI < JI; ++DI) LI[DI] = "a[i" + DI + "]", XI[DI] = "b[i" + DI + "]";
      mI.push("proto.transpose=function " + iI + "_transpose(" + wI + "){" + wI.map((function(II, JI) {
        return II + "=(" + II + "===undefined?" + JI + ":" + II + "|0)"
      })).join(";"), "var a=this.shape,b=this.stride;return new " + iI + "(this.data," + LI.join(",") + "," + XI.join(",") + ",this.offset)}"), mI.push("proto.pick=function " + iI + "_pick(" + wI + "){var a=[],b=[],c=this.offset");
      for (DI = 0; DI < JI; ++DI) mI.push("if(typeof i" + DI + "==='number'&&i" + DI + ">=0){c=(c+this.stride[" + DI + "]*i" + DI + ")|0}else{a.push(this.shape[" + DI + "]);b.push(this.stride[" + DI + "])}");
      return mI.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), mI.push("return function construct_" + iI + "(data,shape,stride,offset){return new " + iI + "(data," + EI.map((function(II) {
        return "shape[" + II + "]"
      })).join(",") + "," + EI.map((function(II) {
        return "stride[" + II + "]"
      })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", mI.join("\n"))(MI[II], gI)
    }
    var MI = {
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
    II.exports = function(II, JI, iI, pI) {
      if (void 0 === II) return (0, MI.array[0])([]);
      "number" === typeof II && (II = [II]), void 0 === JI && (JI = [II.length]);
      var EI = JI.length;
      if (void 0 === iI) {
        iI = new Array(EI);
        for (var gI = EI - 1, uI = 1; gI >= 0; --gI) iI[gI] = uI, uI *= JI[gI]
      }
      if (void 0 === pI) {
        pI = 0;
        for (gI = 0; gI < EI; ++gI) iI[gI] < 0 && (pI -= (JI[gI] - 1) * iI[gI])
      }
      for (var xI = function(II) {
          if (rI(II)) return "buffer";
          if (mI) switch (Object.prototype.toString.call(II)) {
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
          return Array.isArray(II) ? "array" : "generic"
        }(II), kI = MI[xI]; kI.length <= EI + 1;) kI.push(wI(xI, kI.length - 1));
      return (0, kI[EI + 1])(II, JI, iI, pI)
    }
  },
  46123: II => {
    function JI(II, JI, iI) {
      for (var pI = II.length, rI = -1 / 0, mI = 1 / 0, EI = 0; EI < pI; EI++) {
        var gI = (iI[0][EI] - II[EI]) / JI[EI],
          wI = (iI[1][EI] - II[EI]) / JI[EI];
        if (gI > wI) {
          var MI = gI;
          gI = wI, wI = MI
        }
        if (wI < rI || gI > mI) return 1 / 0;
        gI > rI && (rI = gI), wI < mI && (mI = wI)
      }
      return rI > mI ? 1 / 0 : rI
    }
    II.exports = function(II, iI, pI, rI) {
      var mI = JI(iI, pI, rI);
      if (mI === 1 / 0) II = null;
      else {
        II = II || [];
        for (var EI = 0; EI < iI.length; EI++) II[EI] = iI[EI] + pI[EI] * mI
      }
      return II
    }, II.exports.distance = JI
  },
  43403: (II, JI, iI) => {
    var pI = iI(43405);

    function rI(II) {
      for (var JI, iI, rI = 0, mI = II.length, EI = 0; EI < II.length;) {
        for (JI = II[EI], iI = 0; EI < mI && II[EI] === JI;) ++EI, ++iI;
        rI += pI.log2(iI) / 7 | 0, rI += pI.log2(JI >>> 0) / 7 | 0, rI += 2
      }
      return rI
    }
    JI.size = rI, JI.encode = function(II, JI) {
      JI || (JI = new Uint8Array(rI(II)));
      for (var iI, pI, mI = 0, EI = JI.length, gI = 0; gI < II.length;) {
        for (iI = II[gI], pI = 0; gI < II.length && II[gI] === iI;) ++gI, ++pI;
        for (; mI < EI && pI >= 128;) JI[mI++] = 128 + (127 & pI), pI >>>= 7;
        if (mI >= EI) throw new Error("RLE buffer overflow");
        for (JI[mI++] = pI, iI >>>= 0; mI < EI && iI >= 128;) JI[mI++] = 128 + (127 & iI), iI >>>= 7;
        if (mI >= EI) throw new Error("RLE buffer overflow");
        JI[mI++] = iI
      }
      return JI
    }, JI.decode = function(II, JI) {
      for (var iI, pI, rI, mI, EI = JI.length, gI = II.length, wI = 0, MI = 0; MI < gI;) {
        for (iI = 0, pI = 0; MI < gI && II[MI] >= 128;) iI += (127 & II[MI++]) << pI, pI += 7;
        if (iI += II[MI++] << pI, MI >= gI) throw new Error("RLE buffer underrun");
        if (wI + iI > EI) throw new Error("Chunk buffer overflow");
        for (rI = 0, pI = 0; MI < gI && II[MI] >= 128;) rI += (127 & II[MI++]) << pI, pI += 7;
        if (MI >= gI) throw new Error("RLE buffer underrun");
        for (rI += II[MI++] << pI, mI = 0; mI < iI; ++mI) JI[wI++] = rI
      }
      return JI
    }
  },
  43405: (II, JI) => {
    function iI(II) {
      var JI = 32;
      return (II &= -II) && JI--, 65535 & II && (JI -= 16), 16711935 & II && (JI -= 8), 252645135 & II && (JI -= 4), 858993459 & II && (JI -= 2), 1431655765 & II && (JI -= 1), JI
    }
    JI.INT_BITS = 32, JI.INT_MAX = 2147483647, JI.INT_MIN = -1 << 31, JI.sign = function(II) {
      return (II > 0) - (II < 0)
    }, JI.abs = function(II) {
      var JI = II >> 31;
      return (II ^ JI) - JI
    }, JI.min = function(II, JI) {
      return JI ^ (II ^ JI) & -(II < JI)
    }, JI.max = function(II, JI) {
      return II ^ (II ^ JI) & -(II < JI)
    }, JI.isPow2 = function(II) {
      return !(II & II - 1) && !!II
    }, JI.log2 = function(II) {
      var JI, iI;
      return JI = (II > 65535) << 4, JI |= iI = ((II >>>= JI) > 255) << 3, JI |= iI = ((II >>>= iI) > 15) << 2, (JI |= iI = ((II >>>= iI) > 3) << 1) | (II >>>= iI) >> 1
    }, JI.log10 = function(II) {
      return II >= 1e9 ? 9 : II >= 1e8 ? 8 : II >= 1e7 ? 7 : II >= 1e6 ? 6 : II >= 1e5 ? 5 : II >= 1e4 ? 4 : II >= 1e3 ? 3 : II >= 100 ? 2 : II >= 10 ? 1 : 0
    }, JI.popCount = function(II) {
      return 16843009 * ((II = (858993459 & (II -= II >>> 1 & 1431655765)) + (II >>> 2 & 858993459)) + (II >>> 4) & 252645135) >>> 24
    }, JI.countTrailingZeros = iI, JI.nextPow2 = function(II) {
      return II += 0 === II, --II, II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) + 1
    }, JI.prevPow2 = function(II) {
      return II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) - (II >>> 1)
    }, JI.parity = function(II) {
      return II ^= II >>> 16, II ^= II >>> 8, II ^= II >>> 4, 27030 >>> (II &= 15) & 1
    };
    var pI = new Array(256);
    ! function(II) {
      for (var JI = 0; JI < 256; ++JI) {
        var iI = JI,
          pI = JI,
          rI = 7;
        for (iI >>>= 1; iI; iI >>>= 1) pI <<= 1, pI |= 1 & iI, --rI;
        II[JI] = pI << rI & 255
      }
    }(pI), JI.reverse = function(II) {
      return pI[255 & II] << 24 | pI[II >>> 8 & 255] << 16 | pI[II >>> 16 & 255] << 8 | pI[II >>> 24 & 255]
    }, JI.interleave2 = function(II, JI) {
      return (II = 1431655765 & ((II = 858993459 & ((II = 252645135 & ((II = 16711935 & ((II &= 65535) | II << 8)) | II << 4)) | II << 2)) | II << 1)) | (JI = 1431655765 & ((JI = 858993459 & ((JI = 252645135 & ((JI = 16711935 & ((JI &= 65535) | JI << 8)) | JI << 4)) | JI << 2)) | JI << 1)) << 1
    }, JI.deinterleave2 = function(II, JI) {
      return (II = 65535 & ((II = 16711935 & ((II = 252645135 & ((II = 858993459 & ((II = II >>> JI & 1431655765) | II >>> 1)) | II >>> 2)) | II >>> 4)) | II >>> 16)) << 16 >> 16
    }, JI.interleave3 = function(II, JI, iI) {
      return II = 1227133513 & ((II = 3272356035 & ((II = 251719695 & ((II = 4278190335 & ((II &= 1023) | II << 16)) | II << 8)) | II << 4)) | II << 2), (II |= (JI = 1227133513 & ((JI = 3272356035 & ((JI = 251719695 & ((JI = 4278190335 & ((JI &= 1023) | JI << 16)) | JI << 8)) | JI << 4)) | JI << 2)) << 1) | (iI = 1227133513 & ((iI = 3272356035 & ((iI = 251719695 & ((iI = 4278190335 & ((iI &= 1023) | iI << 16)) | iI << 8)) | iI << 4)) | iI << 2)) << 2
    }, JI.deinterleave3 = function(II, JI) {
      return (II = 1023 & ((II = 4278190335 & ((II = 251719695 & ((II = 3272356035 & ((II = II >>> JI & 1227133513) | II >>> 2)) | II >>> 4)) | II >>> 8)) | II >>> 16)) << 22 >> 22
    }, JI.nextCombination = function(II) {
      var JI = II | II - 1;
      return JI + 1 | (~JI & -~JI) - 1 >>> iI(II) + 1
    }
  },
  45239: (II, JI, iI) => {
    iI.d(JI, {
      c: () => DI,
      f: () => kI,
      g: () => eI,
      k: () => wI,
      n: () => xI,
      o: () => uI,
      p: () => MI
    });
    var pI = iI(43596),
      rI = iI(43672),
      mI = iI(43620);
    class EI {
      constructor(II, JI, iI) {
        this.name = II, this.from = JI, this.to = iI
      }
      clone() {
        return new EI(this.name, this.from, this.to)
      }
    }
    var gI = iI(43660);
    const wI = Object.freeze(new pI.i(0, 0, 0, 0)),
      MI = Object.freeze(pI.v.Zero()),
      uI = Object.freeze(pI.t.Zero()),
      xI = Object.freeze(gI.e.Zero()),
      kI = Object.freeze(rI.b.Black()),
      eI = Object.freeze(new rI.e(0, 0, 0, 0)),
      PI = {
        key: 0,
        repeatCount: 0,
        qi: 2
      };
    class DI {
      static _PrepareAnimation(II, JI, iI, mI, EI, wI, MI, uI) {
        let xI;
        if (!isNaN(parseFloat(EI)) && isFinite(EI) ? xI = DI.ANIMATIONTYPE_FLOAT : EI instanceof pI.i ? xI = DI.ANIMATIONTYPE_QUATERNION : EI instanceof pI.v ? xI = DI.ANIMATIONTYPE_VECTOR3 : EI instanceof pI.t ? xI = DI.ANIMATIONTYPE_VECTOR2 : EI instanceof rI.b ? xI = DI.ANIMATIONTYPE_COLOR3 : EI instanceof rI.e ? xI = DI.ANIMATIONTYPE_COLOR4 : EI instanceof gI.e && (xI = DI.ANIMATIONTYPE_SIZE), void 0 == xI) return null;
        const kI = new DI(II, JI, iI, xI, MI),
          eI = [{
            frame: 0,
            value: EI
          }, {
            frame: mI,
            value: wI
          }];
        return kI.setKeys(eI), void 0 !== uI && kI.setEasingFunction(uI), kI
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const II of this._runtimeAnimations)
          if (!II.isStopped()) return !0;
        return !1
      }
      constructor(II, JI, iI, pI, rI, mI) {
        this.name = II, this.targetProperty = JI, this.framePerSecond = iI, this.dataType = pI, this.qi = rI, this.enableBlending = mI, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = JI.split("."), this.dataType = pI, this.qi = void 0 === rI ? DI.ANIMATIONLOOPMODE_CYCLE : rI, this.uniqueId = DI._UniqueIdGenerator++
      }
      toString(II) {
        let JI = "Name: " + this.name + ", property: " + this.targetProperty;
        if (JI += ", datatype: " + ["Float", "pC", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], JI += ", nKeys: " + (this._keys ? this._keys.length : "none"), JI += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), II) {
          JI += ", Ranges: {";
          let II = !0;
          for (const iI in this._ranges) II || (JI += ", "), II = !1, JI += iI;
          JI += "}"
        }
        return JI
      }
      addEvent(II) {
        this._events.push(II), this._events.sort(((II, JI) => II.frame - JI.frame))
      }
      removeEvents(II) {
        for (let JI = 0; JI < this._events.length; JI++) this._events[JI].frame === II && (this._events.splice(JI, 1), JI--)
      }
      getEvents() {
        return this._events
      }
      createRange(II, JI, iI) {
        this._ranges[II] || (this._ranges[II] = new EI(II, JI, iI))
      }
      deleteRange(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const iI = this._ranges[II];
        if (iI) {
          if (JI) {
            const II = iI.from,
              JI = iI.to;
            for (let iI = this._keys.length - 1; iI >= 0; iI--) this._keys[iI].frame >= II && this._keys[iI].frame <= JI && this._keys.splice(iI, 1)
          }
          this._ranges[II] = null
        }
      }
      getRange(II) {
        return this._ranges[II]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let II = 0;
        for (let JI = 0, iI = this._keys.length; JI < iI; JI++) II < this._keys[JI].frame && (II = this._keys[JI].frame);
        return II
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(II) {
        this._easingFunction = II
      }
      floatInterpolateFunction(II, JI, iI) {
        return (0, mI.l)(II, JI, iI)
      }
      floatInterpolateFunctionWithTangents(II, JI, iI, pI, rI) {
        return (0, mI.h)(II, JI, iI, pI, rI)
      }
      quaternionInterpolateFunction(II, JI, iI) {
        return pI.i.Slerp(II, JI, iI)
      }
      quaternionInterpolateFunctionWithTangents(II, JI, iI, rI, mI) {
        return pI.i.Hermite(II, JI, iI, rI, mI).normalize()
      }
      vector3InterpolateFunction(II, JI, iI) {
        return pI.v.Lerp(II, JI, iI)
      }
      vector3InterpolateFunctionWithTangents(II, JI, iI, rI, mI) {
        return pI.v.Hermite(II, JI, iI, rI, mI)
      }
      vector2InterpolateFunction(II, JI, iI) {
        return pI.t.Lerp(II, JI, iI)
      }
      vector2InterpolateFunctionWithTangents(II, JI, iI, rI, mI) {
        return pI.t.Hermite(II, JI, iI, rI, mI)
      }
      sizeInterpolateFunction(II, JI, iI) {
        return gI.e.Lerp(II, JI, iI)
      }
      color3InterpolateFunction(II, JI, iI) {
        return rI.b.Lerp(II, JI, iI)
      }
      color3InterpolateFunctionWithTangents(II, JI, iI, pI, mI) {
        return rI.b.Hermite(II, JI, iI, pI, mI)
      }
      color4InterpolateFunction(II, JI, iI) {
        return rI.e.Lerp(II, JI, iI)
      }
      color4InterpolateFunctionWithTangents(II, JI, iI, pI, mI) {
        return rI.e.Hermite(II, JI, iI, pI, mI)
      }
      _getKeyValue(II) {
        return "function" === typeof II ? II() : II
      }
      evaluate(II) {
        return PI.key = 0, this._interpolate(II, PI)
      }
      _interpolate(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (JI.qi === DI.ANIMATIONLOOPMODE_CONSTANT && JI.repeatCount > 0) return JI.highLimitValue.clone ? JI.highLimitValue.clone() : JI.highLimitValue;
        const pI = this._keys;
        let rI;
        if (this._coreAnimation) rI = this._coreAnimation._key;
        else {
          const mI = pI.length;
          for (rI = JI.key; rI >= 0 && II < pI[rI].frame;) --rI;
          for (; rI + 1 <= mI - 1 && II >= pI[rI + 1].frame;) ++rI;
          if (JI.key = rI, rI < 0) return iI ? void 0 : this._getKeyValue(pI[0].value);
          if (rI + 1 > mI - 1) return iI ? void 0 : this._getKeyValue(pI[mI - 1].value);
          this._key = rI
        }
        const mI = pI[rI],
          EI = pI[rI + 1];
        if (iI && (II === mI.frame || II === EI.frame)) return;
        const gI = this._getKeyValue(mI.value),
          PI = this._getKeyValue(EI.value);
        if (1 === mI.interpolation) return EI.frame > II ? gI : PI;
        const LI = void 0 !== mI.outTangent && void 0 !== EI.inTangent,
          XI = EI.frame - mI.frame;
        let HI = (II - mI.frame) / XI;
        const qI = mI.easingFunction || this.getEasingFunction();
        switch (qI && (HI = qI.ease(HI)), this.dataType) {
          case DI.ANIMATIONTYPE_FLOAT: {
            const II = LI ? this.floatInterpolateFunctionWithTangents(gI, mI.outTangent * XI, PI, EI.inTangent * XI, HI) : this.floatInterpolateFunction(gI, PI, HI);
            switch (JI.qi) {
              case DI.ANIMATIONLOOPMODE_CYCLE:
              case DI.ANIMATIONLOOPMODE_CONSTANT:
              case DI.ANIMATIONLOOPMODE_YOYO:
                return II;
              case DI.ANIMATIONLOOPMODE_RELATIVE:
              case DI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (JI.offsetValue ?? 0) * JI.repeatCount + II
            }
            break
          }
          case DI.ANIMATIONTYPE_QUATERNION: {
            const II = LI ? this.quaternionInterpolateFunctionWithTangents(gI, mI.outTangent.scale(XI), PI, EI.inTangent.scale(XI), HI) : this.quaternionInterpolateFunction(gI, PI, HI);
            switch (JI.qi) {
              case DI.ANIMATIONLOOPMODE_CYCLE:
              case DI.ANIMATIONLOOPMODE_CONSTANT:
              case DI.ANIMATIONLOOPMODE_YOYO:
                return II;
              case DI.ANIMATIONLOOPMODE_RELATIVE:
              case DI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return II.addInPlace((JI.offsetValue || wI).scale(JI.repeatCount))
            }
            return II
          }
          case DI.ANIMATIONTYPE_VECTOR3: {
            const II = LI ? this.vector3InterpolateFunctionWithTangents(gI, mI.outTangent.scale(XI), PI, EI.inTangent.scale(XI), HI) : this.vector3InterpolateFunction(gI, PI, HI);
            switch (JI.qi) {
              case DI.ANIMATIONLOOPMODE_CYCLE:
              case DI.ANIMATIONLOOPMODE_CONSTANT:
              case DI.ANIMATIONLOOPMODE_YOYO:
                return II;
              case DI.ANIMATIONLOOPMODE_RELATIVE:
              case DI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return II.add((JI.offsetValue || MI).scale(JI.repeatCount))
            }
            break
          }
          case DI.ANIMATIONTYPE_VECTOR2: {
            const II = LI ? this.vector2InterpolateFunctionWithTangents(gI, mI.outTangent.scale(XI), PI, EI.inTangent.scale(XI), HI) : this.vector2InterpolateFunction(gI, PI, HI);
            switch (JI.qi) {
              case DI.ANIMATIONLOOPMODE_CYCLE:
              case DI.ANIMATIONLOOPMODE_CONSTANT:
              case DI.ANIMATIONLOOPMODE_YOYO:
                return II;
              case DI.ANIMATIONLOOPMODE_RELATIVE:
              case DI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return II.add((JI.offsetValue || uI).scale(JI.repeatCount))
            }
            break
          }
          case DI.ANIMATIONTYPE_SIZE:
            switch (JI.qi) {
              case DI.ANIMATIONLOOPMODE_CYCLE:
              case DI.ANIMATIONLOOPMODE_CONSTANT:
              case DI.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(gI, PI, HI);
              case DI.ANIMATIONLOOPMODE_RELATIVE:
              case DI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(gI, PI, HI).add((JI.offsetValue || xI).scale(JI.repeatCount))
            }
            break;
          case DI.ANIMATIONTYPE_COLOR3: {
            const II = LI ? this.color3InterpolateFunctionWithTangents(gI, mI.outTangent.scale(XI), PI, EI.inTangent.scale(XI), HI) : this.color3InterpolateFunction(gI, PI, HI);
            switch (JI.qi) {
              case DI.ANIMATIONLOOPMODE_CYCLE:
              case DI.ANIMATIONLOOPMODE_CONSTANT:
              case DI.ANIMATIONLOOPMODE_YOYO:
                return II;
              case DI.ANIMATIONLOOPMODE_RELATIVE:
              case DI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return II.add((JI.offsetValue || kI).scale(JI.repeatCount))
            }
            break
          }
          case DI.ANIMATIONTYPE_COLOR4: {
            const II = LI ? this.color4InterpolateFunctionWithTangents(gI, mI.outTangent.scale(XI), PI, EI.inTangent.scale(XI), HI) : this.color4InterpolateFunction(gI, PI, HI);
            switch (JI.qi) {
              case DI.ANIMATIONLOOPMODE_CYCLE:
              case DI.ANIMATIONLOOPMODE_CONSTANT:
              case DI.ANIMATIONLOOPMODE_YOYO:
                return II;
              case DI.ANIMATIONLOOPMODE_RELATIVE:
              case DI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return II.add((JI.offsetValue || eI).scale(JI.repeatCount))
            }
            break
          }
          case DI.ANIMATIONTYPE_MATRIX:
            switch (JI.qi) {
              case DI.ANIMATIONLOOPMODE_CYCLE:
              case DI.ANIMATIONLOOPMODE_CONSTANT:
              case DI.ANIMATIONLOOPMODE_YOYO:
                return DI.AllowMatricesInterpolation ? this.matrixInterpolateFunction(gI, PI, HI, JI.workValue) : gI;
              case DI.ANIMATIONLOOPMODE_RELATIVE:
              case DI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return gI
            }
        }
        return 0
      }
      matrixInterpolateFunction(II, JI, iI, rI) {
        return DI.AllowMatrixDecomposeForInterpolation ? rI ? (pI.e.DecomposeLerpToRef(II, JI, iI, rI), rI) : pI.e.DecomposeLerp(II, JI, iI) : rI ? (pI.e.LerpToRef(II, JI, iI, rI), rI) : pI.e.Lerp(II, JI, iI)
      }
      clone() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JI = new DI(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.qi);
        if (JI.enableBlending = this.enableBlending, JI.blendingSpeed = this.blendingSpeed, this._keys && JI.setKeys(this._keys, !1, II), this._ranges) {
          JI._ranges = {};
          for (const II in this._ranges) {
            const iI = this._ranges[II];
            iI && (JI._ranges[II] = iI.clone())
          }
        }
        return JI
      }
      setKeys(II) {
        let JI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = II;
        else if (this._keys = II.slice(0), JI)
          for (let iI = 0; iI < this._keys.length; iI++) {
            const II = this._keys[iI];
            this._keys[iI] = {
              frame: II.frame,
              value: II.value.clone ? II.value.clone() : II.value,
              inTangent: II.inTangent && II.inTangent.clone ? II.inTangent.clone() : II.inTangent,
              outTangent: II.outTangent && II.outTangent.clone ? II.outTangent.clone() : II.outTangent,
              interpolation: II.interpolation,
              lockedTangent: II.lockedTangent,
              easingFunction: II.easingFunction
            }
          }
      }
      createKeyForFrame(II) {
        PI.key = 0;
        const JI = this._interpolate(II, PI, !0);
        if (!JI) return this._keys[PI.key].frame === II ? PI.key : PI.key + 1;
        const iI = {
          frame: II,
          value: JI.clone ? JI.clone() : JI
        };
        return this._keys.splice(PI.key + 1, 0, iI), PI.key + 1
      }
      serialize() {
        const II = {};
        II.name = this.name, II.property = this.targetProperty, II.framePerSecond = this.framePerSecond, II.dataType = this.dataType, II.loopBehavior = this.qi, II.enableBlending = this.enableBlending, II.blendingSpeed = this.blendingSpeed;
        const JI = this.dataType;
        II.keys = [];
        const iI = this.getKeys();
        for (let pI = 0; pI < iI.length; pI++) {
          const rI = iI[pI],
            mI = {};
          switch (mI.frame = rI.frame, JI) {
            case DI.ANIMATIONTYPE_FLOAT:
              mI.values = [rI.value], void 0 !== rI.inTangent && mI.values.push(rI.inTangent), void 0 !== rI.outTangent && (void 0 === rI.inTangent && mI.values.push(void 0), mI.values.push(rI.outTangent)), void 0 !== rI.interpolation && (void 0 === rI.inTangent && mI.values.push(void 0), void 0 === rI.outTangent && mI.values.push(void 0), mI.values.push(rI.interpolation));
              break;
            case DI.ANIMATIONTYPE_QUATERNION:
            case DI.ANIMATIONTYPE_MATRIX:
            case DI.ANIMATIONTYPE_VECTOR3:
            case DI.ANIMATIONTYPE_COLOR3:
            case DI.ANIMATIONTYPE_COLOR4:
              mI.values = rI.value.NiI(), void 0 != rI.inTangent && mI.values.push(rI.inTangent.NiI()), void 0 != rI.outTangent && (void 0 === rI.inTangent && mI.values.push(void 0), mI.values.push(rI.outTangent.NiI())), void 0 !== rI.interpolation && (void 0 === rI.inTangent && mI.values.push(void 0), void 0 === rI.outTangent && mI.values.push(void 0), mI.values.push(rI.interpolation))
          }
          II.keys.push(mI)
        }
        II.Lk = [];
        for (const pI in this._ranges) {
          const JI = this._ranges[pI];
          if (!JI) continue;
          const iI = {};
          iI.name = pI, iI.from = JI.from, iI.to = JI.to, II.Lk.push(iI)
        }
        return II
      }
      static _UniversalLerp(II, JI, iI) {
        const pI = II.constructor;
        return pI.Lerp ? pI.Lerp(II, JI, iI) : pI.Slerp ? pI.Slerp(II, JI, iI) : II.toFixed ? II * (1 - iI) + iI * JI : JI
      }
    }
    DI._UniqueIdGenerator = 0, DI.AllowMatricesInterpolation = !1, DI.AllowMatrixDecomposeForInterpolation = !0, DI.InheritOriginalValueFromActiveAnimations = !1, DI.SnippetUrl = "https://snippet.babylonjs.com", DI.ANIMATIONTYPE_FLOAT = 0, DI.ANIMATIONTYPE_VECTOR3 = 1, DI.ANIMATIONTYPE_QUATERNION = 2, DI.ANIMATIONTYPE_MATRIX = 3, DI.ANIMATIONTYPE_COLOR3 = 4, DI.ANIMATIONTYPE_COLOR4 = 7, DI.ANIMATIONTYPE_VECTOR2 = 5, DI.ANIMATIONTYPE_SIZE = 6, DI.ANIMATIONLOOPMODE_RELATIVE = 0, DI.ANIMATIONLOOPMODE_CYCLE = 1, DI.ANIMATIONLOOPMODE_CONSTANT = 2, DI.ANIMATIONLOOPMODE_YOYO = 4, DI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5
  },
  46204: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI.e,
      d: () => pI.l
    });
    var pI = iI(43780);
    (0, pI.g)()
  },
  45233: (II, JI, iI) => {
    iI.d(JI, {
      c: () => TI
    });
    var pI, rI = iI(43640),
      mI = iI(43642),
      EI = iI(43440),
      gI = iI(43596),
      wI = iI(43620),
      MI = iI(43879),
      uI = iI(44028),
      xI = iI(43813),
      kI = iI(43532),
      eI = iI(43605);
    class PI {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(II) {
        this._zoomStopsAnimation = II
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(II) {
        this._idleRotationSpeed = II
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(II) {
        this._idleRotationWaitTime = II
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(II) {
        this._idleRotationSpinupTime = II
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
      attach(II) {
        this._attachedCamera = II;
        const JI = this._attachedCamera.k_();
        this._onPrePointerObservableObserver = JI.onPrePointerObservable.add((II => {
          II.type !== xI.b.POINTERDOWN ? II.type === xI.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = II.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const II = kI.c.Now;
          let JI = 0;
          null != this._lastFrameTime && (JI = II - this._lastFrameTime), this._lastFrameTime = II, this._applyUserInteraction();
          const iI = II - this._lastInteractionTime - this._idleRotationWaitTime,
            pI = Math.max(Math.min(iI / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * pI, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (JI / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const II = this._attachedCamera.k_();
        this._onPrePointerObservableObserver && II.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(II) {
        this._lastInteractionTime = II ?? kI.c.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < eI.c
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let II = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (II = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? II : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = kI.c.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }! function(II) {
      II[II.CW = 0] = "CW", II[II.CCW = 1] = "CCW"
    }(pI || (pI = {}));
    class DI {
      constructor() {
        this._easingMode = DI.EASINGMODE_EASEIN
      }
      setEasingMode(II) {
        const JI = Math.min(Math.max(II, 0), 2);
        this._easingMode = JI
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(II) {
        throw new Error("You must implement this method")
      }
      ease(II) {
        switch (this._easingMode) {
          case DI.EASINGMODE_EASEIN:
            return this.easeInCore(II);
          case DI.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - II)
        }
        return II >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - II))) + .5 : .5 * this.easeInCore(2 * II)
      }
    }
    DI.EASINGMODE_EASEIN = 0, DI.EASINGMODE_EASEOUT = 1, DI.EASINGMODE_EASEINOUT = 2;
    var LI = iI(45239);
    class XI {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(II) {
        if (this._autoTransitionRange === II) return;
        this._autoTransitionRange = II;
        const JI = this._attachedCamera;
        JI && (II ? this._onMeshTargetChangedObserver = JI.onMeshTargetChangedObservable.add((II => {
          if (II && (II.computeWorldMatrix(!0), II.e_)) {
            const JI = II.e_().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * JI, this.upperRadiusTransitionRange = .05 * JI
          }
        })) : this._onMeshTargetChangedObserver && JI.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(II) {
        this._attachedCamera = II, this._onAfterCheckInputsObserver = II.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(II) {
        return !!this._attachedCamera && (this._attachedCamera.radius === II && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(II) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (XI.EasingFunction.setEasingMode(XI.EasingMode), this._radiusBounceTransition = LI.c.CreateAnimation("radius", LI.c.ANIMATIONTYPE_FLOAT, 60, XI.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const JI = LI.c.TransitionTo("radius", this._attachedCamera.radius + II, this._attachedCamera, this._attachedCamera.k_(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        JI && this._animatables.push(JI)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    XI.EasingFunction = new class extends DI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = II
      }
      easeInCore(II) {
        const JI = Math.max(0, this.amplitude);
        return Math.pow(II, 3) - II * JI * Math.sin(3.141592653589793 * II)
      }
    }(.3), XI.EasingMode = DI.EASINGMODE_EASEOUT;
    class HI {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new EI.c, this._mode = HI.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(II) {
        this._mode = II
      }
      get mode() {
        return this._mode
      }
      set radiusScale(II) {
        this._radiusScale = II
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(II) {
        this._positionScale = II
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(II) {
        this._defaultElevation = II
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(II) {
        this._elevationReturnTime = II
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(II) {
        this._elevationReturnWaitTime = II
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(II) {
        this._zoomStopsAnimation = II
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(II) {
        this._framingTime = II
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(II) {
        this._attachedCamera = II;
        const JI = this._attachedCamera.k_();
        HI.EasingFunction.setEasingMode(HI.EasingMode), this._onPrePointerObservableObserver = JI.onPrePointerObservable.add((II => {
          II.type !== xI.b.POINTERDOWN ? II.type === xI.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = II.onMeshTargetChangedObservable.add((II => {
          II && II.e_ && this.zoomOnMesh(II, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = II.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const II = this._attachedCamera.k_();
        this._onPrePointerObservableObserver && II.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        II.computeWorldMatrix(!0);
        const pI = II.e_().boundingBox;
        this.zoomOnBoundingInfo(pI.minimumWorld, pI.maximumWorld, JI, iI)
      }
      zoomOnMeshHierarchy(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        II.computeWorldMatrix(!0);
        const pI = II.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(pI.min, pI.max, JI, iI)
      }
      zoomOnMeshesHierarchy(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const pI = new gI.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          rI = new gI.v(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let mI = 0; mI < II.length; mI++) {
          const JI = II[mI].getHierarchyBoundingVectors(!0);
          gI.v.CheckExtends(JI.min, pI, rI), gI.v.CheckExtends(JI.max, pI, rI)
        }
        this.zoomOnBoundingInfo(pI, rI, JI, iI)
      }
      zoomOnBoundingInfo(II, JI) {
        let iI, pI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const mI = II.y,
          EI = mI + (JI.y - mI) * this._positionScale,
          wI = JI.subtract(II).scale(.5);
        if (!isFinite(EI)) return !1;
        if (pI) iI = new gI.v(0, EI, 0);
        else {
          const JI = II.add(wI);
          iI = new gI.v(JI.x, EI, JI.z)
        }
        this._vectorTransition || (this._vectorTransition = LI.c.CreateAnimation("target", LI.c.ANIMATIONTYPE_VECTOR3, 60, HI.EasingFunction)), this._betaIsAnimating = !0;
        let MI = LI.c.TransitionTo("target", iI, this._attachedCamera, this._attachedCamera.k_(), 60, this._vectorTransition, this._framingTime);
        MI && this._animatables.push(MI);
        let uI = 0;
        if (this._mode === HI.FitFrustumSidesMode) {
          const iI = this._calculateLowerRadiusFromModelBoundingSphere(II, JI);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = wI.length() + this._attachedCamera.minZ), uI = iI
        } else this._mode === HI.IgnoreBoundsSizeMode && (uI = this._calculateLowerRadiusFromModelBoundingSphere(II, JI), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const iI = JI.subtract(II).length();
          this._attachedCamera.panningSensibility = 5e3 / iI, this._attachedCamera.wheelPrecision = 100 / uI
        }
        return this._radiusTransition || (this._radiusTransition = LI.c.CreateAnimation("radius", LI.c.ANIMATIONTYPE_FLOAT, 60, HI.EasingFunction)), MI = LI.c.TransitionTo("radius", uI, this._attachedCamera, this._attachedCamera.k_(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), rI && rI(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), MI && this._animatables.push(MI), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(II, JI) {
        const iI = this._attachedCamera;
        if (!iI) return 0;
        let pI = iI._calculateLowerRadiusFromModelBoundingSphere(II, JI, this._radiusScale);
        return iI.lowerRadiusLimit && this._mode === HI.IgnoreBoundsSizeMode && (pI = pI < iI.lowerRadiusLimit ? iI.lowerRadiusLimit : pI), iI.upperRadiusLimit && (pI = pI > iI.upperRadiusLimit ? iI.upperRadiusLimit : pI), pI
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const II = kI.c.Now - this._lastInteractionTime,
          JI = .5 * Math.PI - this._defaultElevation,
          iI = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > iI && II >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = LI.c.CreateAnimation("beta", LI.c.ANIMATIONTYPE_FLOAT, 60, HI.EasingFunction));
          const II = LI.c.TransitionTo("beta", JI, this._attachedCamera, this._attachedCamera.k_(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          II && this._animatables.push(II)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = kI.c.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    HI.EasingFunction = new class extends DI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = II
      }
      easeInCore(II) {
        return this.exponent <= 0 ? II : (Math.exp(this.exponent * II) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, HI.EasingMode = DI.EASINGMODE_EASEINOUT, HI.IgnoreBoundsSizeMode = 0, HI.FitFrustumSidesMode = 1;
    var qI = iI(43870),
      hI = iI(43861),
      ZI = iI(43907),
      KI = iI(43740);
    let yI = (() => {
        var II;
        let JI, iI = [],
          pI = [];
        return II = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, rI.i)(this, iI, [0, 1, 2]), this._pointerInput = (0, rI.i)(this, pI)
          }
          attachControl(II) {
            II = KI.c.BackCompatCameraNoPreventDefault(arguments);
            const JI = this.camera.DH(),
              iI = JI.getInputElement();
            let pI = 0,
              rI = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = mI => {
              const EI = mI.event,
                gI = "touch" === EI.pointerType;
              if (mI.type !== xI.b.POINTERMOVE && -1 === this.buttons.indexOf(EI.button)) return;
              const wI = EI.target;
              if (this._altKey = EI.altKey, this._ctrlKey = EI.ctrlKey, this._metaKey = EI.metaKey, this._shiftKey = EI.shiftKey, this._buttonsPressed = EI.buttons, JI.isPointerLock) {
                const II = EI.movementX,
                  JI = EI.movementY;
                this.onTouch(null, II, JI), this._pointA = null, this._pointB = null
              } else {
                if (mI.type !== xI.b.POINTERDOWN && mI.type !== xI.b.POINTERDOUBLETAP && gI && this._pointA?.pointerId !== EI.pointerId && this._pointB?.pointerId !== EI.pointerId) return;
                if (mI.type !== xI.b.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !gI)
                  if (mI.type === xI.b.POINTERDOUBLETAP) this.onDoubleTap(EI.pointerType, EI);
                  else if (mI.type !== xI.b.POINTERUP || this._currentMousePointerIdDown !== EI.pointerId && !gI) {
                  if (mI.type === xI.b.POINTERMOVE)
                    if (II || EI.preventDefault(), this._pointA && null === this._pointB) {
                      const II = EI.clientX - this._pointA.x,
                        JI = EI.clientY - this._pointA.y;
                      this._pointA.x = EI.clientX, this._pointA.y = EI.clientY, this.onTouch(this._pointA, II, JI)
                    } else if (this._pointA && this._pointB) {
                    const II = this._pointA.pointerId === EI.pointerId ? this._pointA : this._pointB;
                    II.x = EI.clientX, II.y = EI.clientY;
                    const JI = this._pointA.x - this._pointB.x,
                      iI = this._pointA.y - this._pointB.y,
                      gI = JI * JI + iI * iI,
                      wI = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: EI.pointerId,
                        type: mI.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, pI, gI, rI, wI), rI = wI, pI = gI
                  }
                } else {
                  try {
                    wI?.releasePointerCapture(EI.pointerId)
                  } catch (MI) {}
                  gI || (this._pointB = null), JI._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == EI.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == EI.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== pI || rI) && (this.onMultiTouch(this._pointA, this._pointB, pI, 0, rI, null), pI = 0, rI = null), this._currentMousePointerIdDown = -1, this.onButtonUp(EI), II || EI.preventDefault()
                } else {
                  try {
                    wI?.setPointerCapture(EI.pointerId)
                  } catch (MI) {}
                  if (null === this._pointA) this._pointA = {
                    x: EI.clientX,
                    y: EI.clientY,
                    pointerId: EI.pointerId,
                    type: EI.pointerType,
                    button: EI.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: EI.clientX,
                      y: EI.clientY,
                      pointerId: EI.pointerId,
                      type: EI.pointerType,
                      button: EI.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || gI || (this._currentMousePointerIdDown = EI.pointerId), this.onButtonDown(EI), II || (EI.preventDefault(), iI && iI.focus())
                }
              }
            }, this._observer = this.camera.k_()._inputManager._addCameraPointerObserver(this._pointerInput, xI.b.POINTERDOWN | xI.b.POINTERUP | xI.b.POINTERMOVE | xI.b.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, pI = 0, rI = null, this.onLostFocus()
            }, this._contextMenuBind = II => this.onContextMenu(II), iI && iI.addEventListener("contextmenu", this._contextMenuBind, !1);
            const mI = this.camera.k_().DH().getHostWindow();
            mI && KI.c.RegisterTopRootEvents(mI, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const II = this.camera.k_().DH().getHostWindow();
              II && KI.c.UnregisterTopRootEvents(II, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.k_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const II = this.camera.k_().DH().getInputElement();
                II && II.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(II, JI) {}
          onTouch(II, JI, iI) {}
          onMultiTouch(II, JI, iI, pI, rI, mI) {}
          onContextMenu(II) {
            II.preventDefault()
          }
          onButtonDown(II) {}
          onButtonUp(II) {}
          onLostFocus() {}
        }, (() => {
          const EI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          JI = [(0, mI.L)()], (0, rI.g)(null, null, JI, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: II => "buttons" in II,
              get: II => II.buttons,
              set: (II, JI) => {
                II.buttons = JI
              }
            },
            metadata: EI
          }, iI, pI), EI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: EI
          })
        })(), II
      })(),
      cI = (() => {
        var II;
        let JI, iI, pI, EI = yI,
          gI = [],
          wI = [],
          MI = [],
          uI = [],
          xI = [],
          kI = [];
        return II = class extends EI {
          constructor() {
            super(...arguments), this.pinchZoom = (0, rI.i)(this, gI, !0), this.multiTouchPanning = ((0, rI.i)(this, wI), (0, rI.i)(this, MI, !0)), this.multiTouchPanAndZoom = ((0, rI.i)(this, uI), (0, rI.i)(this, xI, !0)), this._isPinching = ((0, rI.i)(this, kI), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(II, JI) {}
          _computeMultiTouchPanning(II, JI) {}
          onMultiTouch(II, JI, iI, pI, rI, mI) {
            0 === iI && null === rI || 0 === pI && null === mI || (this.multiTouchPanAndZoom ? (this._computePinchZoom(iI, pI), this._computeMultiTouchPanning(rI, mI)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(iI, pI), this._isPinching = !0) : this._computeMultiTouchPanning(rI, mI)) : this.multiTouchPanning ? this._computeMultiTouchPanning(rI, mI) : this.pinchZoom && this._computePinchZoom(iI, pI))
          }
          onButtonUp(II) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const eI = "function" === typeof Symbol && Symbol.metadata ? Object.create(EI[Symbol.metadata] ?? null) : void 0;
          JI = [(0, mI.L)()], iI = [(0, mI.L)()], pI = [(0, mI.L)()], (0, rI.g)(null, null, JI, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: II => "pinchZoom" in II,
              get: II => II.pinchZoom,
              set: (II, JI) => {
                II.pinchZoom = JI
              }
            },
            metadata: eI
          }, gI, wI), (0, rI.g)(null, null, iI, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: II => "multiTouchPanning" in II,
              get: II => II.multiTouchPanning,
              set: (II, JI) => {
                II.multiTouchPanning = JI
              }
            },
            metadata: eI
          }, MI, uI), (0, rI.g)(null, null, pI, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: II => "multiTouchPanAndZoom" in II,
              get: II => II.multiTouchPanAndZoom,
              set: (II, JI) => {
                II.multiTouchPanAndZoom = JI
              }
            },
            metadata: eI
          }, xI, kI), eI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: eI
          })
        })(), II
      })(),
      nI = (() => {
        var II;
        let JI, iI, pI, EI, gI, wI, MI, uI = cI,
          xI = [],
          kI = [],
          eI = [],
          PI = [],
          DI = [],
          LI = [],
          XI = [],
          HI = [],
          qI = [],
          hI = [],
          ZI = [],
          KI = [],
          yI = [],
          nI = [];
        return II = class extends uI {
          constructor() {
            super(...arguments), this.buttons = (0, rI.i)(this, xI, [0, 1, 2]), this.angularSensibilityX = ((0, rI.i)(this, kI), (0, rI.i)(this, eI, 1e3)), this.angularSensibilityY = ((0, rI.i)(this, PI), (0, rI.i)(this, DI, 1e3)), this.pinchPrecision = ((0, rI.i)(this, LI), (0, rI.i)(this, XI, 12)), this.pinchDeltaPercentage = ((0, rI.i)(this, HI), (0, rI.i)(this, qI, 0)), this.useNaturalPinchZoom = ((0, rI.i)(this, hI), (0, rI.i)(this, ZI, !1)), this.panningSensibility = ((0, rI.i)(this, KI), (0, rI.i)(this, yI, 1e3)), this.pinchInwards = ((0, rI.i)(this, nI), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(II, JI) {
            if (II && JI) {
              const iI = JI.x - II.x,
                pI = JI.y - II.y,
                rI = this.camera.movement.input.getEntry("pointer", "pan"),
                mI = rI?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== mI && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -iI * mI, this.camera.movement.panAccumulatedPixels.y += pI * mI)
            }
          }
          _computePinchZoom(JI, iI) {
            const pI = this.camera.radius || II.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = pI * Math.sqrt(JI) / Math.sqrt(iI);
            else if (this.pinchDeltaPercentage) {
              const II = .001 * (iI - JI) * pI * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += II
            } else {
              const II = (iI - JI) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += II
            }
          }
          onTouch(II, JI, iI) {
            const pI = this._activeEntry ?? (this.camera.DH().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (pI)
              if ("pan" === pI.interaction) {
                const II = pI.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== II && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -JI * II, this.camera.movement.panAccumulatedPixels.y += iI * II)
              } else if ("rotate" === pI.interaction) {
              const II = pI.fY ?? pI.sensitivity ?? 1 / this.angularSensibilityX,
                rI = pI.TY ?? pI.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -JI * II, this.camera.movement.rotationAccumulatedPixels.y += -iI * rI
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(II, JI, iI, pI, rI, mI) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(pI) - Math.sqrt(iI)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(II, JI, iI, pI, rI, mI)
          }
          onButtonDown(II) {
            this._pointerConditions.button = II.button, this._pointerModifiers.ctrl = II.ctrlKey, this._pointerModifiers.alt = II.altKey, this._pointerModifiers.shift = II.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(II)
          }
          onButtonUp(II) {
            this._activeEntry = null, super.onButtonUp(II)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const cI = "function" === typeof Symbol && Symbol.metadata ? Object.create(uI[Symbol.metadata] ?? null) : void 0;
          JI = [(0, mI.L)()], iI = [(0, mI.L)()], pI = [(0, mI.L)()], EI = [(0, mI.L)()], gI = [(0, mI.L)()], wI = [(0, mI.L)()], MI = [(0, mI.L)()], (0, rI.g)(null, null, JI, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: II => "buttons" in II,
              get: II => II.buttons,
              set: (II, JI) => {
                II.buttons = JI
              }
            },
            metadata: cI
          }, xI, kI), (0, rI.g)(null, null, iI, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: II => "angularSensibilityX" in II,
              get: II => II.angularSensibilityX,
              set: (II, JI) => {
                II.angularSensibilityX = JI
              }
            },
            metadata: cI
          }, eI, PI), (0, rI.g)(null, null, pI, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: II => "angularSensibilityY" in II,
              get: II => II.angularSensibilityY,
              set: (II, JI) => {
                II.angularSensibilityY = JI
              }
            },
            metadata: cI
          }, DI, LI), (0, rI.g)(null, null, EI, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: II => "pinchPrecision" in II,
              get: II => II.pinchPrecision,
              set: (II, JI) => {
                II.pinchPrecision = JI
              }
            },
            metadata: cI
          }, XI, HI), (0, rI.g)(null, null, gI, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: II => "pinchDeltaPercentage" in II,
              get: II => II.pinchDeltaPercentage,
              set: (II, JI) => {
                II.pinchDeltaPercentage = JI
              }
            },
            metadata: cI
          }, qI, hI), (0, rI.g)(null, null, wI, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: II => "useNaturalPinchZoom" in II,
              get: II => II.useNaturalPinchZoom,
              set: (II, JI) => {
                II.useNaturalPinchZoom = JI
              }
            },
            metadata: cI
          }, ZI, KI), (0, rI.g)(null, null, MI, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: II => "panningSensibility" in II,
              get: II => II.panningSensibility,
              set: (II, JI) => {
                II.panningSensibility = JI
              }
            },
            metadata: cI
          }, yI, nI), cI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cI
          })
        })(), II.MinimumRadiusForPinch = .001, II
      })();
    ZI.b.ArcRotateCameraPointersInput = nI;
    var CI = iI(43816);
    let FI = (() => {
      var II;
      let JI, iI, pI, EI, wI, MI, uI, xI, kI, eI, PI, DI = [],
        LI = [],
        XI = [],
        HI = [],
        qI = [],
        hI = [],
        ZI = [],
        yI = [],
        cI = [],
        nI = [],
        FI = [],
        NI = [],
        AI = [],
        VI = [],
        bI = [],
        WI = [],
        GI = [],
        jI = [],
        oI = [],
        fI = [],
        sI = [];
      return II = class {
        constructor() {
          this.camera = (0, rI.i)(this, DI), this.keysUp = (0, rI.i)(this, LI, [38]), this.keysDown = ((0, rI.i)(this, XI), (0, rI.i)(this, HI, [40])), this.keysLeft = ((0, rI.i)(this, qI), (0, rI.i)(this, hI, [37])), this.keysRight = ((0, rI.i)(this, ZI), (0, rI.i)(this, yI, [39])), this.keysReset = ((0, rI.i)(this, cI), (0, rI.i)(this, nI, [220])), this.keysZoomIn = ((0, rI.i)(this, FI), (0, rI.i)(this, NI, [187, 107])), this.keysZoomOut = ((0, rI.i)(this, AI), (0, rI.i)(this, VI, [189, 109])), this.panningSensibility = ((0, rI.i)(this, bI), (0, rI.i)(this, WI, 50)), this.zoomingSensibility = ((0, rI.i)(this, GI), (0, rI.i)(this, jI, 25)), this.angularSpeed = ((0, rI.i)(this, oI), (0, rI.i)(this, fI, .01)), this._useAltToZoom = ((0, rI.i)(this, sI), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new gI.t, this._panDirection = new gI.t
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(II) {
          this._useAltToZoom = II, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const II = this.camera.movement.input,
            JI = II.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && JI ? II.inputMap.splice(II.inputMap.indexOf(JI), 1) : this._useAltToZoom && !JI && II.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(II) {
          II = KI.c.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.k_(), this._engine = this._scene.DH(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((JI => {
            const iI = JI.event;
            if (!iI.metaKey)
              if (JI.type === CI.b.KEYDOWN) {
                if (this._ctrlPressed = iI.ctrlKey, this._altPressed = iI.altKey, -1 !== this.keysUp.indexOf(iI.keyCode) || -1 !== this.keysDown.indexOf(iI.keyCode) || -1 !== this.keysLeft.indexOf(iI.keyCode) || -1 !== this.keysRight.indexOf(iI.keyCode) || -1 !== this.keysReset.indexOf(iI.keyCode) || -1 !== this.keysZoomIn.indexOf(iI.keyCode) || -1 !== this.keysZoomOut.indexOf(iI.keyCode)) {
                  -1 === this._keys.indexOf(iI.keyCode) && this._keys.push(iI.keyCode), iI.preventDefault && (II || iI.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(iI.keyCode) || -1 !== this.keysDown.indexOf(iI.keyCode) || -1 !== this.keysLeft.indexOf(iI.keyCode) || -1 !== this.keysRight.indexOf(iI.keyCode) || -1 !== this.keysReset.indexOf(iI.keyCode) || -1 !== this.keysZoomIn.indexOf(iI.keyCode) || -1 !== this.keysZoomOut.indexOf(iI.keyCode)) {
              const JI = this._keys.indexOf(iI.keyCode);
              JI >= 0 && this._keys.splice(JI, 1), iI.preventDefault && (II || iI.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const II = this.camera,
              JI = II.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const iI = this._rotateDirection.set(0, 0),
              pI = this._panDirection.set(0, 0);
            let rI = 0,
              mI = 0;
            for (let EI = 0; EI < this._keys.length; EI++) {
              const gI = this._keys[EI];
              if (this._keyboardConditions.key = gI, -1 === this.keysReset.indexOf(gI)) {
                const II = JI.resolveInteraction("keyboard", this._keyboardConditions);
                if (II)
                  if ("pan" === II.interaction) mI = Math.max(mI, II.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(gI) ? pI.x -= 1 : -1 !== this.keysRight.indexOf(gI) ? pI.x += 1 : -1 !== this.keysUp.indexOf(gI) ? pI.y += 1 : -1 !== this.keysDown.indexOf(gI) && (pI.y -= 1);
                  else if ("zoom" === II.interaction) {
                  const iI = II.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(gI) || -1 !== this.keysZoomIn.indexOf(gI) ? JI.handlers.zoom(iI) : -1 === this.keysDown.indexOf(gI) && -1 === this.keysZoomOut.indexOf(gI) || JI.handlers.zoom(-iI)
                } else "rotate" === II.interaction && (rI = Math.max(rI, II.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(gI) ? iI.x -= 1 : -1 !== this.keysRight.indexOf(gI) ? iI.x += 1 : -1 !== this.keysUp.indexOf(gI) ? iI.y -= 1 : -1 !== this.keysDown.indexOf(gI) && (iI.y += 1))
              } - 1 !== this.keysReset.indexOf(gI) && II.useInputToRestoreState && II.restoreState()
            }
            0 === iI.x && 0 === iI.y || (iI.normalize().scaleInPlace(rI), JI.handlers.rotate(iI.x, iI.y)), 0 === pI.x && 0 === pI.y || (pI.normalize().scaleInPlace(mI), JI.handlers.pan(pI.x, pI.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const gI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JI = [(0, mI.L)()], iI = [(0, mI.L)()], pI = [(0, mI.L)()], EI = [(0, mI.L)()], wI = [(0, mI.L)()], MI = [(0, mI.L)()], uI = [(0, mI.L)()], xI = [(0, mI.L)()], kI = [(0, mI.L)()], eI = [(0, mI.L)()], PI = [(0, mI.L)()], (0, rI.g)(II, null, PI, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: II => "useAltToZoom" in II,
            get: II => II.useAltToZoom
          },
          metadata: gI
        }, null, DI), (0, rI.g)(null, null, JI, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: II => "keysUp" in II,
            get: II => II.keysUp,
            set: (II, JI) => {
              II.keysUp = JI
            }
          },
          metadata: gI
        }, LI, XI), (0, rI.g)(null, null, iI, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: II => "keysDown" in II,
            get: II => II.keysDown,
            set: (II, JI) => {
              II.keysDown = JI
            }
          },
          metadata: gI
        }, HI, qI), (0, rI.g)(null, null, pI, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: II => "keysLeft" in II,
            get: II => II.keysLeft,
            set: (II, JI) => {
              II.keysLeft = JI
            }
          },
          metadata: gI
        }, hI, ZI), (0, rI.g)(null, null, EI, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: II => "keysRight" in II,
            get: II => II.keysRight,
            set: (II, JI) => {
              II.keysRight = JI
            }
          },
          metadata: gI
        }, yI, cI), (0, rI.g)(null, null, wI, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: II => "keysReset" in II,
            get: II => II.keysReset,
            set: (II, JI) => {
              II.keysReset = JI
            }
          },
          metadata: gI
        }, nI, FI), (0, rI.g)(null, null, MI, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: II => "keysZoomIn" in II,
            get: II => II.keysZoomIn,
            set: (II, JI) => {
              II.keysZoomIn = JI
            }
          },
          metadata: gI
        }, NI, AI), (0, rI.g)(null, null, uI, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: II => "keysZoomOut" in II,
            get: II => II.keysZoomOut,
            set: (II, JI) => {
              II.keysZoomOut = JI
            }
          },
          metadata: gI
        }, VI, bI), (0, rI.g)(null, null, xI, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: II => "panningSensibility" in II,
            get: II => II.panningSensibility,
            set: (II, JI) => {
              II.panningSensibility = JI
            }
          },
          metadata: gI
        }, WI, GI), (0, rI.g)(null, null, kI, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: II => "zoomingSensibility" in II,
            get: II => II.zoomingSensibility,
            set: (II, JI) => {
              II.zoomingSensibility = JI
            }
          },
          metadata: gI
        }, jI, oI), (0, rI.g)(null, null, eI, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: II => "angularSpeed" in II,
            get: II => II.angularSpeed,
            set: (II, JI) => {
              II.angularSpeed = JI
            }
          },
          metadata: gI
        }, fI, sI), gI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gI
        })
      })(), II
    })();
    ZI.b.ArcRotateCameraKeyboardMoveInput = FI;
    var NI = iI(43845),
      AI = iI(43822);
    let VI = (() => {
      var II;
      let JI, iI, pI, EI = [],
        MI = [],
        uI = [],
        kI = [],
        PI = [],
        DI = [];
      return II = class {
        constructor() {
          this.wheelPrecision = (0, rI.i)(this, EI, 3), this.zoomToMouseLocation = ((0, rI.i)(this, MI), (0, rI.i)(this, uI, !1)), this.wheelDeltaPercentage = ((0, rI.i)(this, kI), (0, rI.i)(this, PI, 0)), this.customComputeDeltaFromMouseWheel = ((0, rI.i)(this, DI), null), this._viewOffset = new gI.v(0, 0, 0), this._globalOffset = new gI.v(0, 0, 0), this._inertialPanning = gI.v.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(II, JI) {
          let iI;
          const pI = .01 * II * this.wheelDeltaPercentage * JI;
          return iI = II > 0 ? pI / (1 + this.wheelDeltaPercentage) : pI * (1 + this.wheelDeltaPercentage), iI
        }
        attachControl(II) {
          II = KI.c.BackCompatCameraNoPreventDefault(arguments), this._wheel = JI => {
            if (JI.type !== xI.b.POINTERWHEEL) return;
            const iI = JI.event;
            let pI;
            const rI = iI.deltaMode === AI.e.DOM_DELTA_LINE ? 40 : 1,
              mI = -iI.deltaY * rI;
            if (this.customComputeDeltaFromMouseWheel) pI = this.customComputeDeltaFromMouseWheel(mI, this, iI);
            else if (this.wheelDeltaPercentage) {
              if (pI = this._computeDeltaFromMouseWheelLegacyEvent(mI, this.camera.radius), pI > 0) {
                const II = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let JI = this.camera.radius,
                  iI = II + pI;
                for (let pI = 0; pI < 20 && !(JI <= iI) && !(Math.abs(iI * this.camera.inertia) < .001); pI++) JI -= iI, iI *= this.camera.inertia;
                JI = (0, wI.e)(JI, 0, Number.MAX_VALUE), pI = this._computeDeltaFromMouseWheelLegacyEvent(mI, JI)
              }
            } else {
              const II = this.camera.movement.input.getEntry("wheel", "zoom");
              pI = mI * (II?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            pI && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(pI)) : this.camera.movement.zoomAccumulatedPixels += pI), iI.preventDefault && (II || iI.preventDefault())
          }, this._observer = this.camera.k_()._inputManager._addCameraPointerObserver(this._wheel, xI.b.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.PB(0)
        }
        detachControl() {
          this._observer && (this.camera.k_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const II = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(II.inertialAlphaOffset) + Math.abs(II.inertialBetaOffset) + Math.abs(II.inertialRadiusOffset)) {
            this._updateHitPlane(), II.target.addInPlace(this._inertialPanning), II.radius -= this._zoomToMouseRadiusOffset;
            const JI = II.movement.getFrameIndependentDecay(II.inertia);
            this._inertialPanning.scaleInPlace(JI), this._zoomToMouseRadiusOffset *= JI, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < eI.c && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const II = this.camera,
            JI = II.target.subtract(II.position);
          this._hitPlane = NI.e.FromPositionAndNormal(II.target, JI)
        }
        _getPosition() {
          const II = this.camera,
            JI = II.k_(),
            iI = JI.createPickingRay(JI.pointerX, JI.pointerY, gI.e.Identity(), II, !1);
          0 === II.targetScreenOffset.x && 0 === II.targetScreenOffset.y || (this._viewOffset.set(II.targetScreenOffset.x, II.targetScreenOffset.y, 0), II.getViewMatrix().invertToRef(II._cameraTransformMatrix), this._globalOffset = gI.v.TransformNormal(this._viewOffset, II._cameraTransformMatrix), iI.origin.addInPlace(this._globalOffset));
          let pI = 0;
          return this._hitPlane && (pI = iI.intersectsPlane(this._hitPlane) ?? 0), iI.origin.addInPlace(iI.direction.scaleInPlace(pI))
        }
        _zoomToMouse(II) {
          const JI = this.camera,
            iI = 1 - JI.inertia,
            pI = JI.movement.getFrameIndependentInputScale(JI.inertia);
          if (JI.lowerRadiusLimit) {
            const rI = JI.lowerRadiusLimit ?? 0;
            JI.radius - (this._zoomToMouseRadiusOffset + II * pI) / iI < rI && (II = ((JI.radius - rI) * iI - this._zoomToMouseRadiusOffset) / pI)
          }
          if (JI.upperRadiusLimit) {
            const rI = JI.upperRadiusLimit ?? 0;
            JI.radius - (this._zoomToMouseRadiusOffset + II * pI) / iI > rI && (II = ((JI.radius - rI) * iI - this._zoomToMouseRadiusOffset) / pI)
          }
          const rI = II / iI / JI.radius,
            mI = this._getPosition(),
            EI = gI.p.pC[6];
          mI.subtractToRef(JI.target, EI), EI.scaleInPlace(rI), EI.scaleInPlace(iI), EI.scaleInPlace(pI), this._inertialPanning.addInPlace(EI), this._zoomToMouseRadiusOffset += II * pI
        }
        _zeroIfClose(II) {
          Math.abs(II.x) < eI.c && (II.x = 0), Math.abs(II.y) < eI.c && (II.y = 0), Math.abs(II.z) < eI.c && (II.z = 0)
        }
      }, (() => {
        const gI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JI = [(0, mI.L)()], iI = [(0, mI.L)()], pI = [(0, mI.L)()], (0, rI.g)(null, null, JI, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelPrecision" in II,
            get: II => II.wheelPrecision,
            set: (II, JI) => {
              II.wheelPrecision = JI
            }
          },
          metadata: gI
        }, EI, MI), (0, rI.g)(null, null, iI, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: II => "zoomToMouseLocation" in II,
            get: II => II.zoomToMouseLocation,
            set: (II, JI) => {
              II.zoomToMouseLocation = JI
            }
          },
          metadata: gI
        }, uI, kI), (0, rI.g)(null, null, pI, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: II => "wheelDeltaPercentage" in II,
            get: II => II.wheelDeltaPercentage,
            set: (II, JI) => {
              II.wheelDeltaPercentage = JI
            }
          },
          metadata: gI
        }, PI, DI), gI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gI
        })
      })(), II
    })();
    ZI.b.ArcRotateCameraMouseWheelInput = VI;
    var bI, WI, GI = iI(43498);
    class jI extends ZI.e {
      constructor(II) {
        super(II)
      }
      addMouseWheel() {
        return this.add(new VI), this
      }
      addPointers() {
        return this.add(new nI), this
      }
      addKeyboard() {
        return this.add(new FI), this
      }
    }(bI = jI.prototype).addVRDeviceOrientation ?? (bI.addVRDeviceOrientation = (0, GI.g)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (WI = jI.prototype).addGamepad ?? (WI.addGamepad = (0, GI.g)("ArcRotateCameraInputsManager", "addGamepad"));
    var oI = iI(43627),
      fI = iI(43894),
      sI = iI(43898);
    class tI extends fI.c {
      constructor(II, JI, iI) {
        super(II, JI, iI), this.input = new sI.e({
          pan: (II, JI) => {
            this.panAccumulatedPixels.x += II, this.panAccumulatedPixels.y += JI
          },
          rotate: (II, JI) => {
            this.rotationAccumulatedPixels.x += II, this.rotationAccumulatedPixels.y += JI
          },
          zoom: II => {
            this.zoomAccumulatedPixels += II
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

    function SI(II, JI) {
      return isNaN(II) ? JI : II
    }
    let TI = (() => {
        var II;
        let JI, iI, pI, MI, xI, kI, DI, LI, ZI, yI, cI, nI, CI, FI, NI, AI, VI, bI, WI, GI, oI, fI, sI, TI, dI, aI, OI, YI, RI = hI.e,
          QI = [],
          UI = [],
          lI = [],
          vI = [],
          zI = [],
          BI = [],
          IJ = [],
          JJ = [],
          iJ = [],
          pJ = [],
          rJ = [],
          mJ = [],
          EJ = [],
          gJ = [],
          wJ = [],
          MJ = [],
          uJ = [],
          xJ = [],
          kJ = [],
          eJ = [],
          PJ = [],
          DJ = [],
          LJ = [],
          XJ = [],
          HJ = [],
          qJ = [],
          hJ = [],
          ZJ = [],
          KJ = [],
          yJ = [],
          cJ = [],
          nJ = [],
          CJ = [],
          FJ = [],
          NJ = [],
          AJ = [],
          VJ = [],
          bJ = [],
          WJ = [],
          GJ = [],
          jJ = [],
          oJ = [],
          fJ = [],
          sJ = [],
          tJ = [],
          SJ = [],
          TJ = [];
        return II = class extends RI {
          get target() {
            return this.Ox
          }
          set target(II) {
            this.setTarget(II)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(II) {
            II && this.setTarget(II)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(II) {
            this.setPosition(II)
          }
          set upVector(II) {
            this._upToYMatrix || (this._yToUpMatrix = new gI.e, this._upToYMatrix = new gI.e, this._upVector = gI.v.Zero()), II.normalize(), this._upVector.WU(II), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            gI.e.RotationAlignToRef(gI.v.UpReadOnly, this._upVector, this._yToUpMatrix), gI.e.RotationAlignToRef(this._upVector, gI.v.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const II = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(II) < this._rotationEpsilon ? 0 : II
          }
          set inertialAlphaOffset(II) {
            this._inertialAlphaOffset = II, 0 === II && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const II = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(II) < this._rotationEpsilon ? 0 : II
          }
          set inertialBetaOffset(II) {
            this._inertialBetaOffset = II, 0 === II && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const II = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(II) < this._rotationEpsilon ? 0 : II
          }
          set inertialRadiusOffset(II) {
            this._inertialRadiusOffset = II, 0 === II && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(II) {
            this._panningInertia = II, this.movement && (this.movement.panInertia = II)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(II) {
            this._inertia = II, this.movement && (this.movement.rotationInertia = II, this.movement.zoomInertia = II)
          }
          get angularSensibilityX() {
            const II = this.inputs.attached.pointers;
            return II ? II.angularSensibilityX : 0
          }
          set angularSensibilityX(II) {
            const JI = this.inputs.attached.pointers;
            JI && (JI.angularSensibilityX = II)
          }
          get angularSensibilityY() {
            const II = this.inputs.attached.pointers;
            return II ? II.angularSensibilityY : 0
          }
          set angularSensibilityY(II) {
            const JI = this.inputs.attached.pointers;
            JI && (JI.angularSensibilityY = II)
          }
          get pinchPrecision() {
            const II = this.inputs.attached.pointers;
            return II ? II.pinchPrecision : 0
          }
          set pinchPrecision(II) {
            const JI = this.inputs.attached.pointers;
            JI && (JI.pinchPrecision = II)
          }
          get pinchDeltaPercentage() {
            const II = this.inputs.attached.pointers;
            return II ? II.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(II) {
            const JI = this.inputs.attached.pointers;
            JI && (JI.pinchDeltaPercentage = II)
          }
          get useNaturalPinchZoom() {
            const II = this.inputs.attached.pointers;
            return !!II && II.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(II) {
            const JI = this.inputs.attached.pointers;
            JI && (JI.useNaturalPinchZoom = II)
          }
          get panningSensibility() {
            const II = this.inputs.attached.pointers;
            return II ? II.panningSensibility : 0
          }
          set panningSensibility(II) {
            const JI = this.inputs.attached.pointers;
            JI && (JI.panningSensibility = II)
          }
          get keysUp() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysUp : []
          }
          set keysUp(II) {
            const JI = this.inputs.attached.keyboard;
            JI && (JI.keysUp = II)
          }
          get keysDown() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysDown : []
          }
          set keysDown(II) {
            const JI = this.inputs.attached.keyboard;
            JI && (JI.keysDown = II)
          }
          get keysLeft() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysLeft : []
          }
          set keysLeft(II) {
            const JI = this.inputs.attached.keyboard;
            JI && (JI.keysLeft = II)
          }
          get keysRight() {
            const II = this.inputs.attached.keyboard;
            return II ? II.keysRight : []
          }
          set keysRight(II) {
            const JI = this.inputs.attached.keyboard;
            JI && (JI.keysRight = II)
          }
          get wheelPrecision() {
            const II = this.inputs.attached.mousewheel;
            return II ? II.wheelPrecision : 0
          }
          set wheelPrecision(II) {
            const JI = this.inputs.attached.mousewheel;
            JI && (JI.wheelPrecision = II)
          }
          get zoomToMouseLocation() {
            const II = this.inputs.attached.mousewheel;
            return !!II && II.zoomToMouseLocation
          }
          set zoomToMouseLocation(II) {
            const JI = this.inputs.attached.mousewheel;
            JI && (JI.zoomToMouseLocation = II)
          }
          get wheelDeltaPercentage() {
            const II = this.inputs.attached.mousewheel;
            return II ? II.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(II) {
            const JI = this.inputs.attached.mousewheel;
            JI && (JI.wheelDeltaPercentage = II)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(II) {
            this._useCtrlForPanningInternal = II;
            const JI = this.movement.input,
              iI = JI.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !II && iI ? JI.inputMap.splice(JI.inputMap.indexOf(iI), 1) : II && !iI && JI.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const pI = JI.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !II && pI ? JI.inputMap.splice(JI.inputMap.indexOf(pI), 1) : II && !pI && JI.addEntry({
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
          set _panningMouseButton(II) {
            this._panningMouseButtonInternal = II;
            const JI = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            JI && (JI.button = II)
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
          set useBouncingBehavior(II) {
            II !== this.useBouncingBehavior && (II ? (this._bouncingBehavior = new XI, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(II) {
            II !== this.useFramingBehavior && (II ? (this._framingBehavior = new HI, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(II) {
            II !== this.useAutoRotationBehavior && (II ? (this._autoRotationBehavior = new PI, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(II, JI, iI, pI, mI, wI) {
            var MI;
            let uI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(II, gI.v.Zero(), wI, uI), MI = this, this.alpha = ((0, rI.i)(this, QI), (0, rI.i)(this, UI, void 0)), this.beta = ((0, rI.i)(this, lI), (0, rI.i)(this, vI, void 0)), this.radius = ((0, rI.i)(this, zI), (0, rI.i)(this, BI, void 0)), this.overrideCloneAlphaBetaRadius = ((0, rI.i)(this, IJ), (0, rI.i)(this, JJ, void 0)), this.Ox = ((0, rI.i)(this, iJ), (0, rI.i)(this, pJ, void 0)), this._targetHost = ((0, rI.i)(this, rJ), (0, rI.i)(this, mJ, void 0)), this._upToYMatrix = (0, rI.i)(this, EJ), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, rI.i)(this, gJ, null), this.upperAlphaLimit = ((0, rI.i)(this, wJ), (0, rI.i)(this, MJ, null)), this.lowerBetaLimit = ((0, rI.i)(this, uJ), (0, rI.i)(this, xJ, .01)), this.upperBetaLimit = ((0, rI.i)(this, kJ), (0, rI.i)(this, eJ, Math.PI - .01)), this.lowerRadiusLimit = ((0, rI.i)(this, PJ), (0, rI.i)(this, DJ, null)), this.upperRadiusLimit = ((0, rI.i)(this, LJ), (0, rI.i)(this, XJ, null)), this.lowerTargetYLimit = ((0, rI.i)(this, HJ), (0, rI.i)(this, qJ, -1 / 0)), this.inertialPanningX = ((0, rI.i)(this, hJ), (0, rI.i)(this, ZJ, 0)), this.inertialPanningY = ((0, rI.i)(this, KJ), (0, rI.i)(this, yJ, 0)), this.pinchToPanMaxDistance = ((0, rI.i)(this, cJ), (0, rI.i)(this, nJ, 20)), this.panningDistanceLimit = ((0, rI.i)(this, CJ), (0, rI.i)(this, FJ, null)), this.panningOriginTarget = ((0, rI.i)(this, NJ), (0, rI.i)(this, AJ, gI.v.Zero())), this._panningInertia = ((0, rI.i)(this, VJ), .9), this._inertia = .9, this.zoomOnFactor = (0, rI.i)(this, bJ, 1), this.targetScreenOffset = ((0, rI.i)(this, WJ), (0, rI.i)(this, GJ, gI.t.Zero())), this.allowUpsideDown = ((0, rI.i)(this, jJ), (0, rI.i)(this, oJ, !0)), this.useInputToRestoreState = ((0, rI.i)(this, fJ), (0, rI.i)(this, sJ, !0)), this.restoreStateInterpolationFactor = ((0, rI.i)(this, tJ), (0, rI.i)(this, SJ, 0)), this._currentInterpolationFactor = ((0, rI.i)(this, TJ), 0), this._viewMatrix = new gI.e, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new gI.v(1, 1, 0), this._transformedDirection = new gI.v, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new EI.c, this.checkCollisions = !1, this.collisionRadius = new gI.v(.5, .5, .5), this._previousPosition = gI.v.Zero(), this._collisionVelocity = gI.v.Zero(), this._newPosition = gI.v.Zero(), this._computationVector = gI.v.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new gI.v(NaN, NaN, NaN), this._goalTargetScreenOffset = new gI.t(NaN, NaN), this._onCollisionPositionChange = function(II, JI) {
              let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              iI ? (MI.setPosition(JI), MI.VP && MI.VP(iI)) : MI._previousPosition.WU(MI._position);
              const pI = Math.cos(MI.alpha),
                rI = Math.sin(MI.alpha),
                mI = Math.cos(MI.beta);
              let EI = Math.sin(MI.beta);
              0 === EI && (EI = 1e-4);
              const gI = MI._getTargetPosition();
              MI._computationVector.WiI(MI.radius * pI * EI, MI.radius * mI, MI.radius * rI * EI), gI.addToRef(MI._computationVector, MI._newPosition), MI._position.WU(MI._newPosition);
              let wI = MI.upVector;
              MI.allowUpsideDown && MI.beta < 0 && (wI = wI.clone(), wI = wI.Ze()), MI._computeViewMatrix(MI._position, gI, wI), MI._viewMatrix.addAtIndex(12, MI.targetScreenOffset.x), MI._viewMatrix.addAtIndex(13, MI.targetScreenOffset.y), MI._collisionTriggered = !1
            }, this.Ox = gI.v.Zero(), mI && this.setTarget(mI), this.alpha = JI, this.beta = iI, this.radius = pI, this.getViewMatrix(), this.inputs = new jI(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new tI(this.k_(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Ox = new gI.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = gI.t.Zero()
          }
          _updateCache(II) {
            II || super._updateCache(), this._cache.Ox.WU(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.WU(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const II = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? II.addToRef(this._targetBoundingCenter, this.Ox) : this.Ox.WU(II)
            }
            const II = this._getLockedTargetPosition();
            return II || this.Ox
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > eI.c && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              mI = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != mI ? this._currentInterpolationFactor = mI : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = SI(II, this._goalAlpha), this._goalBeta = SI(JI, this._goalBeta), this._goalRadius = SI(iI, this._goalRadius), this._goalTarget.set(SI(pI.x, this._goalTarget.x), SI(pI.y, this._goalTarget.y), SI(pI.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(SI(rI.x, this._goalTargetScreenOffset.x), SI(rI.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, wI.e)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, wI.e)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, wI.e)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, wI.e)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Ox.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(II, JI) {
            let iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const rI = arguments;
            JI = KI.c.BackCompatCameraNoPreventDefault(rI), this._useCtrlForPanning = iI, this._panningMouseButton = pI, "boolean" === typeof rI[0] && (rI.length > 1 && (this._useCtrlForPanning = rI[1]), rI.length > 2 && (this._panningMouseButton = rI[2])), this.inputs.attachElement(JI), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(II, JI, iI) {
            const pI = this.invertRotation ? -1 : 1;
            let rI = II * this._calculateHandednessMultiplier();
            this.beta < 0 && (rI *= -1), this.alpha += rI * pI, this.beta += JI * pI, this.radius -= iI
          }
          _applyPanDelta(II, JI) {
            const iI = gI.p.pC[0].WiI(II, JI, JI);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), iI.multiplyInPlace(this.panningAxis), gI.v.TransformNormalToRef(iI, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const II = this.upVector,
                JI = gI.v.CrossToRef(this._transformedDirection, II, this._transformedDirection);
              gI.v.CrossToRef(II, JI, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Ox);
                gI.v.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Ox.WU(this._transformedDirection)
              } else {
                if (this.parent) {
                  const II = gI.p.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(II), II.transposeToRef(II), gI.v.TransformCoordinatesToRef(this._transformedDirection, II, this._transformedDirection)
                }
                this.Ox.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let II = !1;
            this.movement.computeCurrentFrameDeltas();
            const JI = this.movement.rotationDeltaCurrentFrame,
              iI = this.movement.zoomDeltaCurrentFrame,
              pI = this.movement.panDeltaCurrentFrame;
            if (0 === JI.x && 0 === JI.y && 0 === iI && 0 === pI.x && 0 === pI.y || (II = !0, 0 === JI.x && 0 === JI.y && 0 === iI || this._applyRotationAndZoomDelta(JI.x, JI.y, iI), 0 === pI.x && 0 === pI.y || this._applyPanDelta(pI.x, pI.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), II = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const JI = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < JI && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < JI && (this.inertialPanningY = 0), II = !0
            }
            if (II) this.stopInterpolation();
            else if (this._isInterpolating) {
              let II = !1;
              const JI = this._scene.DH().getDeltaTime() / 1e3,
                iI = 1 - Math.pow(2, -JI / this._currentInterpolationFactor),
                pI = SI(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const JI = gI.p.pC[0].set(SI(this._goalTarget.x, this.Ox.x), SI(this._goalTarget.y, this.Ox.y), SI(this._goalTarget.z, this.Ox.z));
                gI.v.LerpToRef(this.target, JI, iI, this.Ox), 10 * gI.v.Distance(this.target, JI) / pI < eI.c ? (this._goalTarget.set(NaN, NaN, NaN), this.target.WU(JI), this.setTarget(this.target, !1, !0, !0)) : II = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const JI = gI.i.RotationAlphaBetaGammaToRef(SI(this._goalAlpha, this.alpha), SI(this._goalBeta, this.beta), 0, gI.p.Quaternion[0]),
                  pI = gI.i.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, gI.p.Quaternion[1]),
                  rI = gI.i.SlerpToRef(pI, JI, iI, gI.p.Quaternion[2]);
                rI.normalize();
                const mI = rI.toAlphaBetaGammaToRef(gI.p.pC[0]);
                if (this.alpha = mI.x, this.beta = mI.y, rI.isApprox(JI, eI.c / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const II = JI.toAlphaBetaGammaToRef(gI.p.pC[0]);
                  this.alpha = II.x, this.beta = II.y
                } else II = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (pI - this.radius) * iI, Math.abs(pI / this.radius - 1) < eI.c ? (this._goalRadius = NaN, this.radius = pI) : II = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const JI = gI.p.Vector2[0].set(SI(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), SI(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                gI.t.LerpToRef(this.targetScreenOffset, JI, iI, this.targetScreenOffset), gI.t.Distance(this.targetScreenOffset, JI) < eI.c ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.WU(JI)) : II = !0
              }
              this._isInterpolating = II
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || gI.v.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const II = this.alpha;
            var JI, iI;
            this.alpha = function(II) {
              let JI = Math.PI / 2;
              return 0 === II.x && 0 === II.z || (JI = Math.acos(II.x / Math.sqrt(Math.pow(II.x, 2) + Math.pow(II.z, 2)))), II.z < 0 && (JI = 2 * Math.PI - JI), JI
            }(this._computationVector), this.beta = (JI = this._computationVector.y, iI = this.radius, Math.acos(JI / iI));
            const pI = Math.round((II - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * pI * Math.PI, this._checkLimits()
          }
          setPosition(II) {
            this._position.equals(II) || (this._position.WU(II), this.rebuildAnglesAndRadius())
          }
          setTarget(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (pI = this.overrideCloneAlphaBetaRadius ?? pI, II.computeWorldMatrix) JI && II.e_ ? this._targetBoundingCenter = II.e_().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, II.computeWorldMatrix(), this._targetHost = II, this.Ox = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const JI = II,
                pI = this._getTargetPosition();
              if (pI && !iI && pI.equals(JI)) return;
              this._targetHost = null, this.Ox = JI, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            pI || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const II = Math.cos(this.alpha),
              JI = Math.sin(this.alpha),
              iI = Math.cos(this.beta);
            let pI = Math.sin(this.beta);
            0 === pI && (pI = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const rI = this._getTargetPosition();
            if (this._computationVector.WiI(this.radius * II * pI, this.radius * iI, this.radius * JI * pI), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || gI.v.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), rI.addToRef(this._computationVector, this._newPosition), this.k_().collisionsEnabled && this.checkCollisions) {
              const II = this.k_().collisionCoordinator;
              this._collider || (this._collider = II.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, II.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.WU(this._newPosition);
              let II = this.upVector;
              this.allowUpsideDown && pI < 0 && (II = II.Ze()), this._computeViewMatrix(this._position, rI, II), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.WU(rI), this._viewMatrix
          }
          zoomOn(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            II = II || this.k_().meshes;
            const iI = uI.b.MinMax(II);
            let pI = this._calculateLowerRadiusFromModelBoundingSphere(iI.min, iI.max);
            if (pI = Math.max(Math.min(pI, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = pI * this.zoomOnFactor, this.mode === qI.c.ORTHOGRAPHIC_CAMERA) {
              const II = this.k_().DH().getAspectRatio(this),
                JI = pI * this.zoomOnFactor / 2;
              this.orthoLeft = -JI * II, this.orthoRight = JI * II, this.orthoBottom = -JI, this.orthoTop = JI
            }
            this.focusOn({
              min: iI.min,
              max: iI.max,
              distance: pI
            }, JI)
          }
          focusOn(II) {
            let JI, iI, pI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === II.min) {
              const pI = II || this.k_().meshes;
              JI = uI.b.MinMax(pI), iI = gI.v.Distance(JI.min, JI.max)
            } else {
              JI = II, iI = II.distance
            }
            this.Ox = uI.b.Center(JI), pI || (this.maxZ = 2 * iI)
          }
          createRigCamera(JI, iI) {
            let pI = 0;
            switch (this.cameraRigMode) {
              case qI.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case qI.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case qI.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case qI.c.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case qI.c.RIG_MODE_VR:
                pI = this._cameraRigParams.stereoHalfAngle * (0 === iI ? 1 : -1);
                break;
              case qI.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                pI = this._cameraRigParams.stereoHalfAngle * (0 === iI ? -1 : 1)
            }
            const rI = new II(JI, this.alpha + pI, this.beta, this.radius, this.Ox, this.k_());
            return rI._cameraRigParams = {}, rI.isRigCamera = !0, rI.rigParent = this, rI.upVector = this.upVector, rI.mode = this.mode, rI.orthoLeft = this.orthoLeft, rI.orthoRight = this.orthoRight, rI.orthoBottom = this.orthoBottom, rI.orthoTop = this.orthoTop, rI
          }
          _updateRigCameras() {
            const II = this._rigCameras[0],
              JI = this._rigCameras[1];
            switch (II.beta = JI.beta = this.beta, this.cameraRigMode) {
              case qI.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case qI.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case qI.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case qI.c.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case qI.c.RIG_MODE_VR:
                II.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, JI.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case qI.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                II.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, JI.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(II, JI) {
            let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const pI = gI.v.Distance(II, JI),
              rI = this.k_().DH().getAspectRatio(this),
              mI = Math.tan(this.fov / 2),
              EI = mI * rI,
              wI = .5 * pI * iI,
              MI = wI * Math.sqrt(1 + 1 / (EI * EI)),
              uI = wI * Math.sqrt(1 + 1 / (mI * mI));
            return Math.max(MI, uI)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const EI = "function" === typeof Symbol && Symbol.metadata ? Object.create(RI[Symbol.metadata] ?? null) : void 0;
          JI = [(0, mI.L)()], iI = [(0, mI.L)()], pI = [(0, mI.L)()], MI = [(0, mI.L)()], xI = [(0, mI.J)("target")], kI = [(0, mI.B)("targetHost")], DI = [(0, mI.L)()], LI = [(0, mI.L)()], ZI = [(0, mI.L)()], yI = [(0, mI.L)()], cI = [(0, mI.L)()], nI = [(0, mI.L)()], CI = [(0, mI.L)()], FI = [(0, mI.L)()], NI = [(0, mI.L)()], AI = [(0, mI.L)()], VI = [(0, mI.L)()], bI = [(0, mI.L)()], WI = [(0, mI.L)()], GI = [(0, mI.L)()], oI = [(0, mI.J)()], fI = [(0, mI.L)()], sI = [(0, mI.L)()], TI = [(0, mI.L)()], dI = [(0, mI.I)()], aI = [(0, mI.L)()], OI = [(0, mI.L)()], YI = [(0, mI.L)()], (0, rI.g)(II, null, DI, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: II => "inertialAlphaOffset" in II,
              get: II => II.inertialAlphaOffset
            },
            metadata: EI
          }, null, QI), (0, rI.g)(II, null, LI, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: II => "inertialBetaOffset" in II,
              get: II => II.inertialBetaOffset
            },
            metadata: EI
          }, null, QI), (0, rI.g)(II, null, ZI, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: II => "inertialRadiusOffset" in II,
              get: II => II.inertialRadiusOffset
            },
            metadata: EI
          }, null, QI), (0, rI.g)(II, null, fI, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: II => "panningInertia" in II,
              get: II => II.panningInertia
            },
            metadata: EI
          }, null, QI), (0, rI.g)(II, null, sI, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: II => "zoomToMouseLocation" in II,
              get: II => II.zoomToMouseLocation
            },
            metadata: EI
          }, null, QI), (0, rI.g)(null, null, JI, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: II => "alpha" in II,
              get: II => II.alpha,
              set: (II, JI) => {
                II.alpha = JI
              }
            },
            metadata: EI
          }, UI, lI), (0, rI.g)(null, null, iI, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: II => "beta" in II,
              get: II => II.beta,
              set: (II, JI) => {
                II.beta = JI
              }
            },
            metadata: EI
          }, vI, zI), (0, rI.g)(null, null, pI, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: II => "radius" in II,
              get: II => II.radius,
              set: (II, JI) => {
                II.radius = JI
              }
            },
            metadata: EI
          }, BI, IJ), (0, rI.g)(null, null, MI, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: II => "overrideCloneAlphaBetaRadius" in II,
              get: II => II.overrideCloneAlphaBetaRadius,
              set: (II, JI) => {
                II.overrideCloneAlphaBetaRadius = JI
              }
            },
            metadata: EI
          }, JJ, iJ), (0, rI.g)(null, null, xI, {
            kind: "field",
            name: "Ox",
            static: !1,
            private: !1,
            access: {
              has: II => "Ox" in II,
              get: II => II.Ox,
              set: (II, JI) => {
                II.Ox = JI
              }
            },
            metadata: EI
          }, pJ, rJ), (0, rI.g)(null, null, kI, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: II => "_targetHost" in II,
              get: II => II._targetHost,
              set: (II, JI) => {
                II._targetHost = JI
              }
            },
            metadata: EI
          }, mJ, EJ), (0, rI.g)(null, null, yI, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "lowerAlphaLimit" in II,
              get: II => II.lowerAlphaLimit,
              set: (II, JI) => {
                II.lowerAlphaLimit = JI
              }
            },
            metadata: EI
          }, gJ, wJ), (0, rI.g)(null, null, cI, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "upperAlphaLimit" in II,
              get: II => II.upperAlphaLimit,
              set: (II, JI) => {
                II.upperAlphaLimit = JI
              }
            },
            metadata: EI
          }, MJ, uJ), (0, rI.g)(null, null, nI, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "lowerBetaLimit" in II,
              get: II => II.lowerBetaLimit,
              set: (II, JI) => {
                II.lowerBetaLimit = JI
              }
            },
            metadata: EI
          }, xJ, kJ), (0, rI.g)(null, null, CI, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "upperBetaLimit" in II,
              get: II => II.upperBetaLimit,
              set: (II, JI) => {
                II.upperBetaLimit = JI
              }
            },
            metadata: EI
          }, eJ, PJ), (0, rI.g)(null, null, FI, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "lowerRadiusLimit" in II,
              get: II => II.lowerRadiusLimit,
              set: (II, JI) => {
                II.lowerRadiusLimit = JI
              }
            },
            metadata: EI
          }, DJ, LJ), (0, rI.g)(null, null, NI, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "upperRadiusLimit" in II,
              get: II => II.upperRadiusLimit,
              set: (II, JI) => {
                II.upperRadiusLimit = JI
              }
            },
            metadata: EI
          }, XJ, HJ), (0, rI.g)(null, null, AI, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "lowerTargetYLimit" in II,
              get: II => II.lowerTargetYLimit,
              set: (II, JI) => {
                II.lowerTargetYLimit = JI
              }
            },
            metadata: EI
          }, qJ, hJ), (0, rI.g)(null, null, VI, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: II => "inertialPanningX" in II,
              get: II => II.inertialPanningX,
              set: (II, JI) => {
                II.inertialPanningX = JI
              }
            },
            metadata: EI
          }, ZJ, KJ), (0, rI.g)(null, null, bI, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: II => "inertialPanningY" in II,
              get: II => II.inertialPanningY,
              set: (II, JI) => {
                II.inertialPanningY = JI
              }
            },
            metadata: EI
          }, yJ, cJ), (0, rI.g)(null, null, WI, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: II => "pinchToPanMaxDistance" in II,
              get: II => II.pinchToPanMaxDistance,
              set: (II, JI) => {
                II.pinchToPanMaxDistance = JI
              }
            },
            metadata: EI
          }, nJ, CJ), (0, rI.g)(null, null, GI, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: II => "panningDistanceLimit" in II,
              get: II => II.panningDistanceLimit,
              set: (II, JI) => {
                II.panningDistanceLimit = JI
              }
            },
            metadata: EI
          }, FJ, NJ), (0, rI.g)(null, null, oI, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: II => "panningOriginTarget" in II,
              get: II => II.panningOriginTarget,
              set: (II, JI) => {
                II.panningOriginTarget = JI
              }
            },
            metadata: EI
          }, AJ, VJ), (0, rI.g)(null, null, TI, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: II => "zoomOnFactor" in II,
              get: II => II.zoomOnFactor,
              set: (II, JI) => {
                II.zoomOnFactor = JI
              }
            },
            metadata: EI
          }, bJ, WJ), (0, rI.g)(null, null, dI, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: II => "targetScreenOffset" in II,
              get: II => II.targetScreenOffset,
              set: (II, JI) => {
                II.targetScreenOffset = JI
              }
            },
            metadata: EI
          }, GJ, jJ), (0, rI.g)(null, null, aI, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: II => "allowUpsideDown" in II,
              get: II => II.allowUpsideDown,
              set: (II, JI) => {
                II.allowUpsideDown = JI
              }
            },
            metadata: EI
          }, oJ, fJ), (0, rI.g)(null, null, OI, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: II => "useInputToRestoreState" in II,
              get: II => II.useInputToRestoreState,
              set: (II, JI) => {
                II.useInputToRestoreState = JI
              }
            },
            metadata: EI
          }, sJ, tJ), (0, rI.g)(null, null, YI, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: II => "restoreStateInterpolationFactor" in II,
              get: II => II.restoreStateInterpolationFactor,
              set: (II, JI) => {
                II.restoreStateInterpolationFactor = JI
              }
            },
            metadata: EI
          }, SJ, TJ), EI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: EI
          })
        })(), II
      })(),
      dI = !1;
    dI || (dI = !0, MI.c.AddNodeConstructor("ArcRotateCamera", ((II, JI) => () => new TI(II, 0, 0, 1, gI.v.Zero(), JI))), (0, oI.g)("BABYLON.ArcRotateCamera", TI))
  },
  46165: (II, JI, iI) => {
    iI.d(JI, {
      d: () => qI
    });
    var pI = iI(43640),
      rI = iI(43642),
      mI = iI(43515),
      EI = iI(43596),
      gI = iI(43635),
      wI = iI(46174),
      MI = iI(43627),
      uI = iI(43440),
      xI = iI(43662),
      kI = iI(43435),
      eI = iI(43461),
      PI = iI(43674),
      DI = iI(43657),
      LI = iI(43719);
    var XI = iI(43520);
    let HI = !1;
    let qI = (() => {
        var II;
        let JI, iI, MI, qI, hI, ZI, KI, yI, cI, nI = gI.c,
          CI = [],
          FI = [],
          NI = [],
          AI = [],
          VI = [],
          bI = [],
          WI = [],
          GI = [],
          jI = [],
          oI = [],
          fI = [],
          sI = [],
          tI = [],
          SI = [],
          TI = [];
        return II = class extends nI {
          set boundingBoxSize(II) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(II)) return;
            this._boundingBoxSize = II;
            const JI = this.k_();
            JI && JI.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(II) {
            this._rotationY = II, this.setReflectionTextureMatrix(EI.e.RotationY(this._rotationY))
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
          constructor(II, JI) {
            let iI, rI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              mI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              gI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              MI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              xI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              qI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              hI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              ZI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              KI = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              yI = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              cI = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              nI = arguments.length > 13 ? arguments[13] : void 0,
              dI = arguments.length > 14 ? arguments[14] : void 0;
            super(JI), this._delayedOnLoad = (0, pI.i)(this, CI), this.onLoadObservable = new uI.c, this.url = (0, pI.i)(this, FI, void 0), this.boundingBoxPosition = ((0, pI.i)(this, NI), (0, pI.i)(this, AI, EI.v.Zero())), this._boundingBoxSize = (0, pI.i)(this, VI), this._rotationY = 0, this._files = (0, pI.i)(this, bI, null), this._forcedExtension = ((0, pI.i)(this, WI), (0, pI.i)(this, GI, null)), this._extensions = ((0, pI.i)(this, jI), (0, pI.i)(this, oI, null)), this._textureMatrix = ((0, pI.i)(this, fI), (0, pI.i)(this, sI, void 0)), this._textureMatrixRefraction = ((0, pI.i)(this, tI), (0, pI.i)(this, SI, new EI.e)), this._format = (0, pI.i)(this, TI), this._buffer = null, HI || (HI = !0, XI.d.prototype._partialLoadFile = function(II, JI, iI, pI) {
              let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(II, (II => {
                iI[JI] = II, iI._internalCount++, 6 === iI._internalCount && pI(iI)
              }), void 0, void 0, !0, ((II, JI) => {
                rI && II && rI(II.status + " " + II.statusText, JI)
              }))
            }, XI.d.prototype._cascadeLoadFiles = function(II, JI, iI) {
              let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const rI = [];
              rI._internalCount = 0;
              for (let mI = 0; mI < 6; mI++) this._partialLoadFile(iI[mI], mI, rI, JI, pI)
            }, XI.d.prototype._cascadeLoadImgs = function(II, JI, iI, pI) {
              let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                mI = arguments.length > 5 ? arguments[5] : void 0;
              const EI = [];
              EI._internalCount = 0;
              for (let gI = 0; gI < 6; gI++) this._partialLoadImg(pI[gI], gI, EI, II, JI, iI, rI, mI)
            }, XI.d.prototype._partialLoadImg = function(II, JI, iI, pI, rI, mI) {
              let EI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                gI = arguments.length > 7 ? arguments[7] : void 0;
              const wI = (0, DI.b)();
              (0, PI.o)(II, (II => {
                iI[JI] = II, iI._internalCount++, pI && pI.removePendingData(wI), 6 === iI._internalCount && mI && mI(rI, iI)
              }), ((II, JI) => {
                pI && pI.removePendingData(wI), EI && EI(II, JI)
              }), pI ? pI.offlineProvider : null, gI), pI && pI.addPendingData(wI)
            }, XI.d.prototype.createCubeTextureBase = function(II, JI, iI, pI) {
              let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                EI = arguments.length > 6 ? arguments[6] : void 0,
                gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                wI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                MI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                uI = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                xI = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                PI = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                DI = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                XI = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                HI = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const qI = xI || new kI.d(this, 7);
              qI.isCube = !0, qI.url = II, qI.generateMipMaps = !pI, qI._lodGenerationScale = MI, qI._lodGenerationOffset = uI, qI._useSRGBBuffer = !!XI && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!pI), qI !== xI && (qI.label = II.substring(0, 60)), this._doNotHandleContextLost || (qI._extension = gI, qI._files = iI, qI._buffer = HI);
              const hI = II;
              this._transformTextureUrl && !xI && (II = this._transformTextureUrl(II));
              const ZI = gI ?? function(II) {
                  const JI = II.split("?")[0],
                    iI = JI.lastIndexOf(".");
                  return iI > -1 ? JI.substring(iI).toLowerCase() : ""
                }(II),
                KI = (0, LI.d)(ZI),
                yI = (II, JI) => {
                  qI.dispose(), mI ? mI(II, JI) : II && eI.e.Warn(II)
                },
                cI = (mI, xI) => {
                  II === hI ? mI && yI(mI.status + " " + mI.statusText, xI) : (eI.e.Warn(`Failed to load ${II}, falling back to the ${hI}`), this.createCubeTextureBase(hI, JI, iI, !!pI, rI, yI, EI, gI, wI, MI, uI, qI, PI, DI, XI, HI))
                };
              if (KI) KI.then((pI => {
                const mI = II => {
                  PI && PI(qI, II), pI.loadCubeData(II, qI, wI, rI, ((II, JI) => {
                    yI(II, JI)
                  }))
                };
                HI ? mI(HI) : iI && 6 === iI.length ? pI.supportCascades ? this._cascadeLoadFiles(JI, (II => mI(II.map((II => new Uint8Array(II))))), iI, yI) : yI("Textures type does not support cascades.") : this._loadFile(II, (II => mI(new Uint8Array(II))), void 0, JI ? JI.offlineProvider || null : void 0, !0, cI)
              }));
              else {
                if (!iI || 0 === iI.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(JI, qI, ((II, JI) => {
                  DI && DI(II, JI)
                }), iI, yI)
              }
              return this._internalTexturesCache.push(qI), qI
            }), this.name = II, this.url = II, this._noMipmap = mI, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = EI.e.Identity(), this.coordinatesMode = wI.h.CUBIC_MODE;
            let aI = null;
            null === rI || Array.isArray(rI) ? (this._noMipmap = mI, this._format = qI, this._createPolynomials = KI, iI = rI, this._loaderOptions = nI, this._useSRGBBuffer = dI, this._lodScale = yI, this._lodOffset = cI) : (iI = rI.extensions ?? null, this._noMipmap = rI.noMipmap ?? !1, gI = rI.files ?? null, aI = rI.buffer ?? null, this._format = rI.format ?? 5, hI = rI.prefiltered ?? !1, ZI = rI.forcedExtension ?? null, this._createPolynomials = rI.createPolynomials ?? !1, this._lodScale = rI.lodScale ?? .8, this._lodOffset = rI.lodOffset ?? 0, this._loaderOptions = rI.loaderOptions, this._useSRGBBuffer = rI.useSRGBBuffer, this._sphericalPolynomialTargetSize = rI.sphericalPolynomialTargetSize ?? 0, MI = rI.onLoad ?? null, xI = rI.onError ?? null), (II || gI) && this.updateURL(II, ZI, MI, hI, xI, iI, this.k_()?.useDelayedTextureLoading, gI, aI)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              EI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              wI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = II), this.url = II, JI && (this._forcedExtension = JI);
            const MI = II.lastIndexOf("."),
              uI = JI || (MI > -1 ? II.substring(MI).toLowerCase() : ""),
              xI = 0 === uI.indexOf(".dds"),
              kI = 0 === uI.indexOf(".env"),
              eI = 0 === uI.indexOf(".basis");
            if (kI ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = pI, pI && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), gI) this._files = gI;
            else if (eI || kI || xI || mI || (mI = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, mI) {
              for (let JI = 0; JI < mI.length; JI++) this._files.push(II + mI[JI]);
              this._extensions = mI
            }
            this._buffer = wI, EI ? (this.delayLoadState = 4, this._delayedOnLoad = iI, this._delayedOnError = rI) : this._loadTexture(iI, rI)
          }
          delayLoad(II) {
            4 === this.delayLoadState && (II && (this._forcedExtension = II), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(II) {
            if (II.updateFlag === this._textureMatrix.updateFlag) return;
            if (II.isIdentity() !== this._textureMatrix.isIdentity() && this.k_()?.markAllMaterialsAsDirty(1, (II => -1 !== II.getActiveTextures().indexOf(this))), this._textureMatrix = II, !this.k_()?.useRightHandedSystem) return;
            const JI = EI.p.pC[0],
              iI = EI.p.Quaternion[0],
              pI = EI.p.pC[1];
            this._textureMatrix.decompose(JI, iI, pI), iI.z *= -1, iI.w *= -1, EI.e.ComposeToRef(JI, iI, pI, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.k_()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const iI = this.k_(),
              pI = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const rI = () => {
                this.onLoadObservable.notifyObservers(this), pI && (pI.dispose(), this.k_()?.markAllMaterialsAsDirty(1)), II && II()
              },
              EI = (II, iI) => {
                this._loadingError = !0, this._errorObject = {
                  message: II,
                  exception: iI
                }, JI && JI(II, iI), wI.h.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? mI.b.SetImmediate((() => rI())) : this._texture.onLoadedObservable.add((() => rI())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, iI, this._lodScale, this._lodOffset, II, EI, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, iI, this._files, this._noMipmap, II, EI, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let JI = 0;
            const iI = this.irradianceTexture,
              pI = xI.c.Clone((() => {
                const iI = new II(this.url, this.k_() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return JI = iI.uniqueId, iI
              }), this);
            return pI.uniqueId = JI, iI && !this.irradianceTexture && (this.irradianceTexture = iI), pI
          }
        }, (() => {
          const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(nI[Symbol.metadata] ?? null) : void 0;
          JI = [(0, rI.L)()], iI = [(0, rI.J)()], MI = [(0, rI.J)()], qI = [(0, rI.L)("rotationY")], hI = [(0, rI.L)("files")], ZI = [(0, rI.L)("forcedExtension")], KI = [(0, rI.L)("extensions")], yI = [(0, rI.y)("textureMatrix")], cI = [(0, rI.y)("textureMatrixRefraction")], (0, pI.g)(II, null, MI, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: II => "boundingBoxSize" in II,
              get: II => II.boundingBoxSize
            },
            metadata: mI
          }, null, CI), (0, pI.g)(II, null, qI, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: II => "rotationY" in II,
              set: (II, JI) => {
                II.rotationY = JI
              }
            },
            metadata: mI
          }, null, CI), (0, pI.g)(null, null, JI, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: II => "url" in II,
              get: II => II.url,
              set: (II, JI) => {
                II.url = JI
              }
            },
            metadata: mI
          }, FI, NI), (0, pI.g)(null, null, iI, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: II => "boundingBoxPosition" in II,
              get: II => II.boundingBoxPosition,
              set: (II, JI) => {
                II.boundingBoxPosition = JI
              }
            },
            metadata: mI
          }, AI, VI), (0, pI.g)(null, null, hI, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: II => "_files" in II,
              get: II => II._files,
              set: (II, JI) => {
                II._files = JI
              }
            },
            metadata: mI
          }, bI, WI), (0, pI.g)(null, null, ZI, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: II => "_forcedExtension" in II,
              get: II => II._forcedExtension,
              set: (II, JI) => {
                II._forcedExtension = JI
              }
            },
            metadata: mI
          }, GI, jI), (0, pI.g)(null, null, KI, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: II => "_extensions" in II,
              get: II => II._extensions,
              set: (II, JI) => {
                II._extensions = JI
              }
            },
            metadata: mI
          }, oI, fI), (0, pI.g)(null, null, yI, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: II => "_textureMatrix" in II,
              get: II => II._textureMatrix,
              set: (II, JI) => {
                II._textureMatrix = JI
              }
            },
            metadata: mI
          }, sI, tI), (0, pI.g)(null, null, cI, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: II => "_textureMatrixRefraction" in II,
              get: II => II._textureMatrixRefraction,
              set: (II, JI) => {
                II._textureMatrixRefraction = JI
              }
            },
            metadata: mI
          }, SI, TI), mI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: mI
          })
        })(), II
      })(),
      hI = !1;

    function ZI(II, JI, iI) {
      let pI = "";
      for (const rI of II) pI += rI;
      return new qI(pI, JI, null, iI, II)
    }

    function KI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        pI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const rI = JI.useDelayedTextureLoading;
      JI.useDelayedTextureLoading = !1;
      const mI = new qI(II, JI, null, !1, null, null, null, void 0, !0, iI, pI);
      return JI.useDelayedTextureLoading = rI, mI
    }

    function yI(II, JI, iI) {
      const pI = xI.c.Parse((() => {
        let pI = !1;
        return II.prefiltered && (pI = II.prefiltered), new qI(iI + (II.url ?? II.name), JI, II.extensions, !1, II.files || null, null, null, void 0, pI, II.forcedExtension)
      }), II, JI);
      if (II.boundingBoxPosition && (pI.boundingBoxPosition = EI.v.FromArray(II.boundingBoxPosition)), II.boundingBoxSize && (pI.boundingBoxSize = EI.v.FromArray(II.boundingBoxSize)), II.animations)
        for (let rI = 0; rI < II.animations.length; rI++) {
          const JI = II.animations[rI],
            iI = (0, MI.e)("BABYLON.Animation");
          iI && pI.animations.push(iI.Parse(JI))
        }
      return pI
    }
    hI || (hI = !0, qI.CreateFromImages = ZI, qI.CreateFromPrefilteredData = KI, qI.Parse = yI, wI.h._CubeTextureParser = yI, (0, MI.g)("BABYLON.CubeTexture", qI))
  },
  46225: (II, JI, iI) => {
    iI.d(JI, {
      c: () => MI
    });
    var pI = iI(43461),
      rI = iI(46174),
      mI = iI(43554),
      EI = iI(43450),
      gI = iI(43435);
    let wI = !1;
    class MI extends rI.h {
      constructor(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          MI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          uI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          xI = arguments.length > 6 ? arguments[6] : void 0;
        const kI = !iI || iI._isScene;
        super(null, kI ? iI : iI?.ip, kI ? !pI : iI, xI, MI, void 0, void 0, void 0, void 0, uI), wI || (wI = !0, EI.ThinEngine.prototype.createDynamicTexture = function(II, JI, iI, pI) {
          const rI = new gI.d(this, 4);
          return rI.baseWidth = II, rI.baseHeight = JI, iI && (II = this.needPOTTextures ? (0, mI.i)(II, this._caps.maxTextureSize) : II, JI = this.needPOTTextures ? (0, mI.i)(JI, this._caps.maxTextureSize) : JI), rI.width = II, rI.height = JI, rI.isReady = !1, rI.generateMipMaps = iI, rI.samplingMode = pI, this.updateTextureSamplingMode(pI, rI), this._internalTexturesCache.push(rI), rI
        }, EI.ThinEngine.prototype.updateDynamicTexture = function(II, JI, iI) {
          let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            rI = arguments.length > 4 ? arguments[4] : void 0,
            mI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!II) return;
          const EI = this._gl,
            gI = EI.TEXTURE_2D,
            wI = this._bindTextureDirectly(gI, II, !0, mI);
          this._unpackFlipY(void 0 === iI ? II.invertY : iI), pI && EI.pixelStorei(EI.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const MI = this._getWebGLTextureType(II.type),
            uI = this._getInternalFormat(rI || II.format),
            xI = this._getRGBABufferInternalSizedFormat(II.type, uI);
          EI.texImage2D(gI, 0, xI, uI, MI, JI), II.generateMipMaps && EI.generateMipmap(gI), wI || this._bindTextureDirectly(gI, null), pI && EI.pixelStorei(EI.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), rI && (II.format = rI), II._dynamicTextureSource = JI, II._premulAlpha = pI, II.invertY = iI || !1, II.isReady = !0
        }), this.name = II, this.wrapU = rI.h.CLAMP_ADDRESSMODE, this.wrapV = rI.h.CLAMP_ADDRESSMODE, this._generateMipMaps = pI;
        const eI = this._getEngine();
        if (!eI) return;
        if (JI.getContext) this._canvas = JI, this._ownCanvas = !1, this._texture = eI.createDynamicTexture(this._canvas.width, this._canvas.height, pI, MI);
        else {
          this._canvas = eI.createCanvas(1, 1), this._ownCanvas = !0;
          const II = JI;
          II.width || 0 === II.width ? this._texture = eI.createDynamicTexture(II.width, II.height, pI, MI) : this._texture = eI.createDynamicTexture(JI, JI, pI, MI)
        }
        const PI = this.getSize();
        this._canvas.width !== PI.width && (this._canvas.width = PI.width), this._canvas.height !== PI.height && (this._canvas.height = PI.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(II) {
        this._canvas.width = II.width, this._canvas.height = II.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(II.width, II.height, this._generateMipMaps, this.samplingMode)
      }
      scale(II) {
        const JI = this.getSize();
        JI.width *= II, JI.height *= II, this._recreate(JI)
      }
      scaleTo(II, JI) {
        const iI = this.getSize();
        iI.width = II, iI.height = JI, this._recreate(iI)
      }
      getContext() {
        return this._context
      }
      clear(II) {
        const JI = this.getSize();
        II && (this._context.fillStyle = II), this._context.clearRect(0, 0, JI.width, JI.height)
      }
      update(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === II || II, JI, this._format || void 0, void 0, iI)
      }
      drawText(II, JI, iI, pI, rI, mI, EI) {
        let gI = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const wI = this.getSize();
        if (mI && (this._context.fillStyle = mI, this._context.fillRect(0, 0, wI.width, wI.height)), this._context.font = pI, null === JI || void 0 === JI) {
          const iI = this._context.measureText(II);
          JI = (wI.width - iI.width) / 2
        }
        if (null === iI || void 0 === iI) {
          const II = parseInt(pI.replace(/\D/g, ""));
          iI = wI.height / 2 + II / 3.65
        }
        this._context.fillStyle = rI || "", this._context.fillText(II, JI, iI), gI && this.update(EI)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const II = this.k_();
        if (!II) return this;
        const JI = this.getSize(),
          iI = new MI(this.name, JI, II, this._generateMipMaps);
        return iI.hasAlpha = this.hasAlpha, iI.level = this.level, iI.wrapU = this.wrapU, iI.wrapV = this.wrapV, iI
      }
      serialize() {
        const II = this.k_();
        II && !II.isReady() && pI.e.Warn("The scene must be ready before serializing the dynamic texture");
        const JI = super.serialize();
        return MI._IsCanvasElement(this._canvas) && (JI.base64String = this._canvas.toDataURL()), JI.invertY = this._invertY, JI.samplingMode = this.samplingMode, JI
      }
      static _IsCanvasElement(II) {
        return void 0 !== II.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  46199: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI
    });
    var pI = iI(46174);
    class rI extends pI.h {
      get depth() {
        return this._depth
      }
      constructor(II, JI, iI, rI, mI, EI) {
        let gI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          wI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          MI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : pI.h.TRILINEAR_SAMPLINGMODE,
          uI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          xI = arguments.length > 10 ? arguments[10] : void 0,
          kI = arguments.length > 11 ? arguments[11] : void 0;
        super(null, EI, !gI, wI), this.format = mI, this._texture = EI.DH().createRawTexture2DArray(II, JI, iI, rI, mI, gI, wI, MI, null, uI, xI ?? 0, kI), this._depth = rI, this.is2DArray = !0
      }
      update(II) {
        this.updateMipLevel(II, 0)
      }
      updateMipLevel(II, JI) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, II, this._texture.format, this._texture.invertY, null, this._texture.type, JI)
      }
      static CreateRGBATexture(II, JI, iI, pI, mI) {
        return new rI(II, JI, iI, pI, 5, mI, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  46182: (II, JI, iI) => {
    iI.d(JI, {
      e: () => pI.h
    });
    var pI = iI(46174);
    (0, pI.d)()
  },
  46191: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI.b
    });
    var pI = iI(43993);
    (0, pI.c)()
  },
  46145: (II, JI, iI) => {
    (0, iI(44077).f)()
  },
  46211: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI.b
    });
    var pI = iI(44028);
    (0, pI.c)()
  },
  45246: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI.g
    });
    var pI = iI(44066);
    (0, pI.d)()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);