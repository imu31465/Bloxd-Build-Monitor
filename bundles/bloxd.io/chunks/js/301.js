/*! For license information please see hvkwon.301.aa2826ee.chunk.js.LICENSE.txt */
export const id = 301;
export const ids = [301, 307];
export const modules = {
  42489: NN => {
    NN.exports = function(NN) {
      return null != NN && null != NN.constructor && "function" === typeof NN.constructor.isBuffer && NN.constructor.isBuffer(NN)
    }
  },
  42476: (NN, nN, eN) => {
    var tN = eN(42481),
      ON = eN(42487),
      VN = eN(42489);
    eN.g.__TYPEDARRAY_POOL || (eN.g.__TYPEDARRAY_POOL = {
      UINT8: ON([32, 0]),
      UINT16: ON([32, 0]),
      UINT32: ON([32, 0]),
      INT8: ON([32, 0]),
      INT16: ON([32, 0]),
      INT32: ON([32, 0]),
      FLOAT: ON([32, 0]),
      DOUBLE: ON([32, 0]),
      DATA: ON([32, 0]),
      UINT8C: ON([32, 0]),
      BUFFER: ON([32, 0])
    });
    var uN = "undefined" !== typeof Uint8ClampedArray,
      KN = eN.g.__TYPEDARRAY_POOL;
    KN.UINT8C || (KN.UINT8C = ON([32, 0])), KN.BUFFER || (KN.BUFFER = ON([32, 0]));
    var HN = KN.DATA,
      FN = KN.BUFFER;

    function fN(NN) {
      if (NN) {
        var nN = NN.length || NN.byteLength,
          eN = tN.log2(nN);
        HN[eN].push(NN)
      }
    }

    function rN(NN) {
      NN = tN.nextPow2(NN);
      var nN = tN.log2(NN),
        eN = HN[nN];
      return eN.length > 0 ? eN.pop() : new ArrayBuffer(NN)
    }

    function dN(NN) {
      return new Uint8Array(rN(NN), 0, NN)
    }

    function LN(NN) {
      return new Uint16Array(rN(2 * NN), 0, NN)
    }

    function BN(NN) {
      return new Uint32Array(rN(4 * NN), 0, NN)
    }

    function jN(NN) {
      return new Int8Array(rN(NN), 0, NN)
    }

    function TN(NN) {
      return new Int16Array(rN(2 * NN), 0, NN)
    }

    function hN(NN) {
      return new Int32Array(rN(4 * NN), 0, NN)
    }

    function RN(NN) {
      return new Float32Array(rN(4 * NN), 0, NN)
    }

    function XN(NN) {
      return new Float64Array(rN(8 * NN), 0, NN)
    }

    function YN(NN) {
      return uN ? new Uint8ClampedArray(rN(NN), 0, NN) : dN(NN)
    }

    function gN(NN) {
      return new DataView(rN(NN), 0, NN)
    }
    nN.free = function(NN) {
      if (VN(NN)) FN[tN.log2(NN.length)].push(NN);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(NN) && (NN = NN.buffer), !NN) return;
        var nN = NN.length || NN.byteLength,
          eN = 0 | tN.log2(nN);
        HN[eN].push(NN)
      }
    }, nN.freeUint8 = nN.freeUint16 = nN.freeUint32 = nN.freeInt8 = nN.freeInt16 = nN.freeInt32 = nN.freeFloat32 = nN.freeFloat = nN.freeFloat64 = nN.freeDouble = nN.freeUint8Clamped = nN.freeDataView = function(NN) {
      fN(NN.buffer)
    }, nN.freeArrayBuffer = fN, nN.freeBuffer = function(NN) {
      FN[tN.log2(NN.length)].push(NN)
    }, nN.malloc = function(NN, nN) {
      if (void 0 === nN || "arraybuffer" === nN) return rN(NN);
      switch (nN) {
        case "uint8":
          return dN(NN);
        case "uint16":
          return LN(NN);
        case "uint32":
          return BN(NN);
        case "int8":
          return jN(NN);
        case "int16":
          return TN(NN);
        case "int32":
          return hN(NN);
        case "float":
        case "float32":
          return RN(NN);
        case "double":
        case "float64":
          return XN(NN);
        case "uint8_clamped":
          return YN(NN);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return gN(NN);
        default:
          return null
      }
      return null
    }, nN.mallocArrayBuffer = rN, nN.mallocUint8 = dN, nN.mallocUint16 = LN, nN.mallocUint32 = BN, nN.mallocInt8 = jN, nN.mallocInt16 = TN, nN.mallocInt32 = hN, nN.mallocFloat32 = nN.mallocFloat = RN, nN.mallocFloat64 = nN.mallocDouble = XN, nN.mallocUint8Clamped = YN, nN.mallocDataView = gN, nN.clearCache = function() {
      for (var NN = 0; NN < 32; ++NN) KN.UINT8[NN].length = 0, KN.UINT16[NN].length = 0, KN.UINT32[NN].length = 0, KN.INT8[NN].length = 0, KN.INT16[NN].length = 0, KN.INT32[NN].length = 0, KN.FLOAT[NN].length = 0, KN.DOUBLE[NN].length = 0, KN.UINT8C[NN].length = 0, HN[NN].length = 0, FN[NN].length = 0
    }
  },
  42481: (NN, nN) => {
    function eN(NN) {
      var nN = 32;
      return (NN &= -NN) && nN--, 65535 & NN && (nN -= 16), 16711935 & NN && (nN -= 8), 252645135 & NN && (nN -= 4), 858993459 & NN && (nN -= 2), 1431655765 & NN && (nN -= 1), nN
    }
    nN.INT_BITS = 32, nN.INT_MAX = 2147483647, nN.INT_MIN = -1 << 31, nN.sign = function(NN) {
      return (NN > 0) - (NN < 0)
    }, nN.abs = function(NN) {
      var nN = NN >> 31;
      return (NN ^ nN) - nN
    }, nN.min = function(NN, nN) {
      return nN ^ (NN ^ nN) & -(NN < nN)
    }, nN.max = function(NN, nN) {
      return NN ^ (NN ^ nN) & -(NN < nN)
    }, nN.isPow2 = function(NN) {
      return !(NN & NN - 1) && !!NN
    }, nN.log2 = function(NN) {
      var nN, eN;
      return nN = (NN > 65535) << 4, nN |= eN = ((NN >>>= nN) > 255) << 3, nN |= eN = ((NN >>>= eN) > 15) << 2, (nN |= eN = ((NN >>>= eN) > 3) << 1) | (NN >>>= eN) >> 1
    }, nN.log10 = function(NN) {
      return NN >= 1e9 ? 9 : NN >= 1e8 ? 8 : NN >= 1e7 ? 7 : NN >= 1e6 ? 6 : NN >= 1e5 ? 5 : NN >= 1e4 ? 4 : NN >= 1e3 ? 3 : NN >= 100 ? 2 : NN >= 10 ? 1 : 0
    }, nN.popCount = function(NN) {
      return 16843009 * ((NN = (858993459 & (NN -= NN >>> 1 & 1431655765)) + (NN >>> 2 & 858993459)) + (NN >>> 4) & 252645135) >>> 24
    }, nN.countTrailingZeros = eN, nN.nextPow2 = function(NN) {
      return NN += 0 === NN, --NN, NN |= NN >>> 1, NN |= NN >>> 2, NN |= NN >>> 4, NN |= NN >>> 8, (NN |= NN >>> 16) + 1
    }, nN.prevPow2 = function(NN) {
      return NN |= NN >>> 1, NN |= NN >>> 2, NN |= NN >>> 4, NN |= NN >>> 8, (NN |= NN >>> 16) - (NN >>> 1)
    }, nN.parity = function(NN) {
      return NN ^= NN >>> 16, NN ^= NN >>> 8, NN ^= NN >>> 4, 27030 >>> (NN &= 15) & 1
    };
    var tN = new Array(256);
    ! function(NN) {
      for (var nN = 0; nN < 256; ++nN) {
        var eN = nN,
          tN = nN,
          ON = 7;
        for (eN >>>= 1; eN; eN >>>= 1) tN <<= 1, tN |= 1 & eN, --ON;
        NN[nN] = tN << ON & 255
      }
    }(tN), nN.reverse = function(NN) {
      return tN[255 & NN] << 24 | tN[NN >>> 8 & 255] << 16 | tN[NN >>> 16 & 255] << 8 | tN[NN >>> 24 & 255]
    }, nN.interleave2 = function(NN, nN) {
      return (NN = 1431655765 & ((NN = 858993459 & ((NN = 252645135 & ((NN = 16711935 & ((NN &= 65535) | NN << 8)) | NN << 4)) | NN << 2)) | NN << 1)) | (nN = 1431655765 & ((nN = 858993459 & ((nN = 252645135 & ((nN = 16711935 & ((nN &= 65535) | nN << 8)) | nN << 4)) | nN << 2)) | nN << 1)) << 1
    }, nN.deinterleave2 = function(NN, nN) {
      return (NN = 65535 & ((NN = 16711935 & ((NN = 252645135 & ((NN = 858993459 & ((NN = NN >>> nN & 1431655765) | NN >>> 1)) | NN >>> 2)) | NN >>> 4)) | NN >>> 16)) << 16 >> 16
    }, nN.interleave3 = function(NN, nN, eN) {
      return NN = 1227133513 & ((NN = 3272356035 & ((NN = 251719695 & ((NN = 4278190335 & ((NN &= 1023) | NN << 16)) | NN << 8)) | NN << 4)) | NN << 2), (NN |= (nN = 1227133513 & ((nN = 3272356035 & ((nN = 251719695 & ((nN = 4278190335 & ((nN &= 1023) | nN << 16)) | nN << 8)) | nN << 4)) | nN << 2)) << 1) | (eN = 1227133513 & ((eN = 3272356035 & ((eN = 251719695 & ((eN = 4278190335 & ((eN &= 1023) | eN << 16)) | eN << 8)) | eN << 4)) | eN << 2)) << 2
    }, nN.deinterleave3 = function(NN, nN) {
      return (NN = 1023 & ((NN = 4278190335 & ((NN = 251719695 & ((NN = 3272356035 & ((NN = NN >>> nN & 1227133513) | NN >>> 2)) | NN >>> 4)) | NN >>> 8)) | NN >>> 16)) << 22 >> 22
    }, nN.nextCombination = function(NN) {
      var nN = NN | NN - 1;
      return nN + 1 | (~nN & -~nN) - 1 >>> eN(NN) + 1
    }
  },
  42472: (NN, nN, eN) => {
    NN.exports = function(NN, nN, eN) {
      switch (arguments.length) {
        case 1:
          return tN = [], FN(ON = NN, ON, fN, !0), tN;
        case 2:
          return "function" === typeof nN ? FN(NN, NN, nN, !0) : function(NN, nN) {
            return tN = [], FN(NN, nN, fN, !1), tN
          }(NN, nN);
        case 3:
          return FN(NN, nN, eN, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var ON
    };
    var tN, ON = eN(42476),
      VN = eN(42496),
      uN = eN(42504);

    function KN(NN, nN) {
      for (var eN = 0; eN < NN; ++eN)
        if (!(nN[eN] <= nN[eN + NN])) return !0;
      return !1
    }

    function HN(NN, nN, eN, tN) {
      for (var ON = 0, VN = 0, uN = 0, HN = NN.length; uN < HN; ++uN) {
        var FN = NN[uN];
        if (!KN(nN, FN)) {
          for (var fN = 0; fN < 2 * nN; ++fN) eN[ON++] = FN[fN];
          tN[VN++] = uN
        }
      }
      return VN
    }

    function FN(NN, nN, eN, tN) {
      var KN = NN.length,
        FN = nN.length;
      if (!(KN <= 0 || FN <= 0)) {
        var fN = NN[0].length >>> 1;
        if (!(fN <= 0)) {
          var rN, dN = ON.mallocDouble(2 * fN * KN),
            LN = ON.mallocInt32(KN);
          if ((KN = HN(NN, fN, dN, LN)) > 0) {
            if (1 === fN && tN) VN.init(KN), rN = VN.sweepComplete(fN, eN, 0, KN, dN, LN, 0, KN, dN, LN);
            else {
              var BN = ON.mallocDouble(2 * fN * FN),
                jN = ON.mallocInt32(FN);
              (FN = HN(nN, fN, BN, jN)) > 0 && (VN.init(KN + FN), rN = 1 === fN ? VN.sweepBipartite(fN, eN, 0, KN, dN, LN, 0, FN, BN, jN) : uN(fN, eN, tN, KN, dN, LN, FN, BN, jN), ON.free(BN), ON.free(jN))
            }
            ON.free(dN), ON.free(LN)
          }
          return rN
        }
      }
    }

    function fN(NN, nN) {
      tN.push([NN, nN])
    }
  },
  42507: (NN, nN) => {
    var eN = "d",
      tN = "ax",
      ON = "fp",
      VN = "es",
      uN = "rs",
      KN = "re",
      HN = "rb",
      FN = "bs",
      fN = "be",
      rN = "bb",
      dN = [eN, tN, "vv", uN, KN, HN, "ri", FN, fN, rN, "bi"];

    function LN(NN) {
      var nN = "bruteForce" + (NN ? "Full" : "Partial"),
        tN = [],
        uN = dN.slice();
      NN || uN.splice(3, 0, ON);
      var KN = ["function " + nN + "(" + uN.join() + "){"];

      function HN(nN, ON) {
        var uN = function(NN, nN, tN) {
          var ON = "bruteForce" + (NN ? "Red" : "Blue") + (nN ? "Flip" : "") + (tN ? "Full" : ""),
            uN = ["function ", ON, "(", dN.join(), "){", "var ", VN, "=2*", eN, ";"],
            KN = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            HN = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (tN ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return NN ? uN.push(KN, "Q", ":", HN) : uN.push(HN, "Q", ":", KN), tN ? uN.push("if(y1<x0||x1<y0)continue;") : nN ? uN.push("if(y0<=x0||x1<y0)continue;") : uN.push("if(y0<x0||x1<y0)continue;"), uN.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), nN ? uN.push("yi,xi") : uN.push("xi,yi"), uN.push(");if(rv!==void 0)return rv;}}}"), {
            name: ON,
            code: uN.join("")
          }
        }(nN, ON, NN);
        tN.push(uN.code), KN.push("return " + uN.name + "(" + dN.join() + ");")
      }
      KN.push("if(re-rs>be-bs){"), NN ? (HN(!0, !1), KN.push("}else{"), HN(!1, !1)) : (KN.push("if(fp){"), HN(!0, !0), KN.push("}else{"), HN(!0, !1), KN.push("}}else{if(fp){"), HN(!1, !0), KN.push("}else{"), HN(!1, !1), KN.push("}")), KN.push("}}return " + nN);
      var FN = tN.join("") + KN.join("");
      return new Function(FN)()
    }
    nN.partial = LN(!1), nN.full = LN(!0)
  },
  42504: (NN, nN, eN) => {
    NN.exports = function(NN, nN, eN, VN, fN, GN, sN, cN, oN) {
      ! function(NN, nN) {
        var eN = 8 * ON.log2(nN + 1) * (NN + 1) | 0,
          VN = ON.nextPow2(YN * eN);
        JN.length < VN && (tN.free(JN), JN = tN.mallocInt32(VN));
        var uN = ON.nextPow2(gN * eN);
        iN.length < uN && (tN.free(iN), iN = tN.mallocDouble(uN))
      }(NN, VN + sN);
      var yN, CN = 0,
        MN = 2 * NN;
      wN(CN++, 0, 0, VN, 0, sN, eN ? 16 : 0, -1 / 0, 1 / 0), eN || wN(CN++, 0, 0, sN, 0, VN, 1, -1 / 0, 1 / 0);
      for (; CN > 0;) {
        var DN = (CN -= 1) * YN,
          pN = JN[DN],
          vN = JN[DN + 1],
          IN = JN[DN + 2],
          SN = JN[DN + 3],
          kN = JN[DN + 4],
          UN = JN[DN + 5],
          QN = CN * gN,
          lN = iN[QN],
          xN = iN[QN + 1],
          aN = 1 & UN,
          PN = !!(16 & UN),
          EN = fN,
          mN = GN,
          WN = cN,
          zN = oN;
        if (aN && (EN = cN, mN = oN, WN = fN, zN = GN), !(2 & UN && vN >= (IN = TN(NN, pN, vN, IN, EN, mN, xN))) && !(4 & UN && (vN = hN(NN, pN, vN, IN, EN, mN, lN)) >= IN)) {
          var qN = IN - vN,
            AN = kN - SN;
          if (PN) {
            if (NN * qN * (qN + AN) < LN) {
              if (void 0 !== (yN = HN.scanComplete(NN, pN, nN, vN, IN, EN, mN, SN, kN, WN, zN))) return yN;
              continue
            }
          } else {
            if (NN * Math.min(qN, AN) < rN) {
              if (void 0 !== (yN = uN(NN, pN, nN, aN, vN, IN, EN, mN, SN, kN, WN, zN))) return yN;
              continue
            }
            if (NN * qN * AN < dN) {
              if (void 0 !== (yN = HN.scanBipartite(NN, pN, nN, aN, vN, IN, EN, mN, SN, kN, WN, zN))) return yN;
              continue
            }
          }
          var Nn = BN(NN, pN, vN, IN, EN, mN, lN, xN);
          if (vN < Nn)
            if (NN * (Nn - vN) < rN) {
              if (void 0 !== (yN = KN(NN, pN + 1, nN, vN, Nn, EN, mN, SN, kN, WN, zN))) return yN
            } else if (pN === NN - 2) {
            if (void 0 !== (yN = aN ? HN.sweepBipartite(NN, nN, SN, kN, WN, zN, vN, Nn, EN, mN) : HN.sweepBipartite(NN, nN, vN, Nn, EN, mN, SN, kN, WN, zN))) return yN
          } else wN(CN++, pN + 1, vN, Nn, SN, kN, aN, -1 / 0, 1 / 0), wN(CN++, pN + 1, SN, kN, vN, Nn, 1 ^ aN, -1 / 0, 1 / 0);
          if (Nn < IN) {
            var nn = FN(NN, pN, SN, kN, WN, zN),
              en = WN[MN * nn + pN],
              tn = jN(NN, pN, nn, kN, WN, zN, en);
            if (tn < kN && wN(CN++, pN, Nn, IN, tn, kN, (4 | aN) + (PN ? 16 : 0), en, xN), SN < nn && wN(CN++, pN, Nn, IN, SN, nn, (2 | aN) + (PN ? 16 : 0), lN, en), nn + 1 === tn) {
              if (void 0 !== (yN = PN ? bN(NN, pN, nN, Nn, IN, EN, mN, nn, WN, zN[nn]) : ZN(NN, pN, nN, aN, Nn, IN, EN, mN, nn, WN, zN[nn]))) return yN
            } else if (nn < tn) {
              var On;
              if (PN) {
                if (Nn < (On = RN(NN, pN, Nn, IN, EN, mN, en))) {
                  var Vn = jN(NN, pN, Nn, On, EN, mN, en);
                  if (pN === NN - 2) {
                    if (Nn < Vn && void 0 !== (yN = HN.sweepComplete(NN, nN, Nn, Vn, EN, mN, nn, tn, WN, zN))) return yN;
                    if (Vn < On && void 0 !== (yN = HN.sweepBipartite(NN, nN, Vn, On, EN, mN, nn, tn, WN, zN))) return yN
                  } else Nn < Vn && wN(CN++, pN + 1, Nn, Vn, nn, tn, 16, -1 / 0, 1 / 0), Vn < On && (wN(CN++, pN + 1, Vn, On, nn, tn, 0, -1 / 0, 1 / 0), wN(CN++, pN + 1, nn, tn, Vn, On, 1, -1 / 0, 1 / 0))
                }
              } else Nn < (On = aN ? XN(NN, pN, Nn, IN, EN, mN, en) : RN(NN, pN, Nn, IN, EN, mN, en)) && (pN === NN - 2 ? yN = aN ? HN.sweepBipartite(NN, nN, nn, tn, WN, zN, Nn, On, EN, mN) : HN.sweepBipartite(NN, nN, Nn, On, EN, mN, nn, tn, WN, zN) : (wN(CN++, pN + 1, Nn, On, nn, tn, aN, -1 / 0, 1 / 0), wN(CN++, pN + 1, nn, tn, Nn, On, 1 ^ aN, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var tN = eN(42476),
      ON = eN(42481),
      VN = eN(42507),
      uN = VN.partial,
      KN = VN.full,
      HN = eN(42496),
      FN = eN(42514),
      fN = eN(42518),
      rN = 128,
      dN = 1 << 22,
      LN = 1 << 22,
      BN = fN("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      jN = fN("lo===p0", ["p0"]),
      TN = fN("lo<p0", ["p0"]),
      hN = fN("hi<=p0", ["p0"]),
      RN = fN("lo<=p0&&p0<=hi", ["p0"]),
      XN = fN("lo<p0&&p0<=hi", ["p0"]),
      YN = 6,
      gN = 2,
      JN = tN.mallocInt32(1024),
      iN = tN.mallocDouble(1024);

    function wN(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
      var FN = YN * NN;
      JN[FN] = nN, JN[FN + 1] = eN, JN[FN + 2] = tN, JN[FN + 3] = ON, JN[FN + 4] = VN, JN[FN + 5] = uN;
      var fN = gN * NN;
      iN[fN] = KN, iN[fN + 1] = HN
    }

    function ZN(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN) {
      var rN = 2 * NN,
        dN = HN * rN,
        LN = FN[dN + nN];
      NN: for (var BN = ON, jN = ON * rN; BN < VN; ++BN, jN += rN) {
        var TN = uN[jN + nN],
          hN = uN[jN + nN + NN];
        if (!(LN < TN || hN < LN) && (!tN || LN !== TN)) {
          for (var RN, XN = KN[BN], YN = nN + 1; YN < NN; ++YN) {
            TN = uN[jN + YN], hN = uN[jN + YN + NN];
            var gN = FN[dN + YN],
              JN = FN[dN + YN + NN];
            if (hN < gN || JN < TN) continue NN
          }
          if (void 0 !== (RN = tN ? eN(fN, XN) : eN(XN, fN))) return RN
        }
      }
    }

    function bN(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN) {
      var fN = 2 * NN,
        rN = KN * fN,
        dN = HN[rN + nN];
      NN: for (var LN = tN, BN = tN * fN; LN < ON; ++LN, BN += fN) {
        var jN = uN[LN];
        if (jN !== FN) {
          var TN = VN[BN + nN],
            hN = VN[BN + nN + NN];
          if (!(dN < TN || hN < dN)) {
            for (var RN = nN + 1; RN < NN; ++RN) {
              TN = VN[BN + RN], hN = VN[BN + RN + NN];
              var XN = HN[rN + RN],
                YN = HN[rN + RN + NN];
              if (hN < XN || YN < TN) continue NN
            }
            var gN = eN(jN, FN);
            if (void 0 !== gN) return gN
          }
        }
      }
    }
  },
  42514: (NN, nN, eN) => {
    NN.exports = function(NN, nN, eN, uN, KN, HN) {
      if (uN <= eN + 1) return eN;
      var FN = eN,
        fN = uN,
        rN = uN + eN >>> 1,
        dN = 2 * NN,
        LN = rN,
        BN = KN[dN * rN + nN];
      for (; FN < fN;) {
        if (fN - FN < ON) {
          VN(NN, nN, FN, fN, KN, HN), BN = KN[dN * rN + nN];
          break
        }
        var jN = fN - FN,
          TN = Math.random() * jN + FN | 0,
          hN = KN[dN * TN + nN],
          RN = Math.random() * jN + FN | 0,
          XN = KN[dN * RN + nN],
          YN = Math.random() * jN + FN | 0,
          gN = KN[dN * YN + nN];
        hN <= XN ? gN >= XN ? (LN = RN, BN = XN) : hN >= gN ? (LN = TN, BN = hN) : (LN = YN, BN = gN) : XN >= gN ? (LN = RN, BN = XN) : gN >= hN ? (LN = TN, BN = hN) : (LN = YN, BN = gN);
        for (var JN = dN * (fN - 1), iN = dN * LN, wN = 0; wN < dN; ++wN, ++JN, ++iN) {
          var ZN = KN[JN];
          KN[JN] = KN[iN], KN[iN] = ZN
        }
        var bN = HN[fN - 1];
        HN[fN - 1] = HN[LN], HN[LN] = bN;
        for (JN = dN * (fN - 1), iN = dN * (LN = tN(NN, nN, FN, fN - 1, KN, HN, BN)), wN = 0; wN < dN; ++wN, ++JN, ++iN) {
          ZN = KN[JN];
          KN[JN] = KN[iN], KN[iN] = ZN
        }
        bN = HN[fN - 1];
        if (HN[fN - 1] = HN[LN], HN[LN] = bN, rN < LN) {
          for (fN = LN - 1; FN < fN && KN[dN * (fN - 1) + nN] === BN;) fN -= 1;
          fN += 1
        } else {
          if (!(LN < rN)) break;
          for (FN = LN + 1; FN < fN && KN[dN * FN + nN] === BN;) FN += 1
        }
      }
      return tN(NN, nN, eN, rN, KN, HN, KN[dN * rN + nN])
    };
    var tN = eN(42518)("lo<p0", ["p0"]),
      ON = 8;

    function VN(NN, nN, eN, tN, ON, VN) {
      for (var uN = 2 * NN, KN = uN * (eN + 1) + nN, HN = eN + 1; HN < tN; ++HN, KN += uN)
        for (var FN = ON[KN], fN = HN, rN = uN * (HN - 1); fN > eN && ON[rN + nN] > FN; --fN, rN -= uN) {
          for (var dN = rN, LN = rN + uN, BN = 0; BN < uN; ++BN, ++dN, ++LN) {
            var jN = ON[dN];
            ON[dN] = ON[LN], ON[LN] = jN
          }
          var TN = VN[fN];
          VN[fN] = VN[fN - 1], VN[fN - 1] = TN
        }
    }
  },
  42518: NN => {
    NN.exports = function(NN, eN) {
      var tN = "abcdef".split("").concat(eN),
        ON = [];
      NN.indexOf("lo") >= 0 && ON.push("lo=e[k+n]");
      NN.indexOf("hi") >= 0 && ON.push("hi=e[k+o]");
      return tN.push(nN.replace("_", ON.join()).replace("$", NN)), Function.apply(void 0, tN)
    };
    var nN = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  42498: NN => {
    NN.exports = function(NN, tN) {
      tN <= 4 * nN ? eN(0, tN - 1, NN) : FN(0, tN - 1, NN)
    };
    var nN = 32;

    function eN(NN, nN, eN) {
      for (var tN = 2 * (NN + 1), ON = NN + 1; ON <= nN; ++ON) {
        for (var VN = eN[tN++], uN = eN[tN++], KN = ON, HN = tN - 2; KN-- > NN;) {
          var FN = eN[HN - 2],
            fN = eN[HN - 1];
          if (FN < VN) break;
          if (FN === VN && fN < uN) break;
          eN[HN] = FN, eN[HN + 1] = fN, HN -= 2
        }
        eN[HN] = VN, eN[HN + 1] = uN
      }
    }

    function tN(NN, nN, eN) {
      nN *= 2;
      var tN = eN[NN *= 2],
        ON = eN[NN + 1];
      eN[NN] = eN[nN], eN[NN + 1] = eN[nN + 1], eN[nN] = tN, eN[nN + 1] = ON
    }

    function ON(NN, nN, eN) {
      nN *= 2, eN[NN *= 2] = eN[nN], eN[NN + 1] = eN[nN + 1]
    }

    function VN(NN, nN, eN, tN) {
      nN *= 2, eN *= 2;
      var ON = tN[NN *= 2],
        VN = tN[NN + 1];
      tN[NN] = tN[nN], tN[NN + 1] = tN[nN + 1], tN[nN] = tN[eN], tN[nN + 1] = tN[eN + 1], tN[eN] = ON, tN[eN + 1] = VN
    }

    function uN(NN, nN, eN, tN, ON) {
      nN *= 2, ON[NN *= 2] = ON[nN], ON[nN] = eN, ON[NN + 1] = ON[nN + 1], ON[nN + 1] = tN
    }

    function KN(NN, nN, eN) {
      nN *= 2;
      var tN = eN[NN *= 2],
        ON = eN[nN];
      return !(tN < ON) && (tN !== ON || eN[NN + 1] > eN[nN + 1])
    }

    function HN(NN, nN, eN, tN) {
      var ON = tN[NN *= 2];
      return ON < nN || ON === nN && tN[NN + 1] < eN
    }

    function FN(NN, fN, rN) {
      var dN = (fN - NN + 1) / 6 | 0,
        LN = NN + dN,
        BN = fN - dN,
        jN = NN + fN >> 1,
        TN = jN - dN,
        hN = jN + dN,
        RN = LN,
        XN = TN,
        YN = jN,
        gN = hN,
        JN = BN,
        iN = NN + 1,
        wN = fN - 1,
        ZN = 0;
      KN(RN, XN, rN) && (ZN = RN, RN = XN, XN = ZN), KN(gN, JN, rN) && (ZN = gN, gN = JN, JN = ZN), KN(RN, YN, rN) && (ZN = RN, RN = YN, YN = ZN), KN(XN, YN, rN) && (ZN = XN, XN = YN, YN = ZN), KN(RN, gN, rN) && (ZN = RN, RN = gN, gN = ZN), KN(YN, gN, rN) && (ZN = YN, YN = gN, gN = ZN), KN(XN, JN, rN) && (ZN = XN, XN = JN, JN = ZN), KN(XN, YN, rN) && (ZN = XN, XN = YN, YN = ZN), KN(gN, JN, rN) && (ZN = gN, gN = JN, JN = ZN);
      for (var bN = rN[2 * XN], GN = rN[2 * XN + 1], sN = rN[2 * gN], cN = rN[2 * gN + 1], oN = 2 * RN, yN = 2 * YN, CN = 2 * JN, MN = 2 * LN, DN = 2 * jN, pN = 2 * BN, vN = 0; vN < 2; ++vN) {
        var IN = rN[oN + vN],
          SN = rN[yN + vN],
          kN = rN[CN + vN];
        rN[MN + vN] = IN, rN[DN + vN] = SN, rN[pN + vN] = kN
      }
      ON(TN, NN, rN), ON(hN, fN, rN);
      for (var UN = iN; UN <= wN; ++UN)
        if (HN(UN, bN, GN, rN)) UN !== iN && tN(UN, iN, rN), ++iN;
        else if (!HN(UN, sN, cN, rN))
        for (;;) {
          if (HN(wN, sN, cN, rN)) {
            HN(wN, bN, GN, rN) ? (VN(UN, iN, wN, rN), ++iN, --wN) : (tN(UN, wN, rN), --wN);
            break
          }
          if (--wN < UN) break
        }
      uN(NN, iN - 1, bN, GN, rN), uN(fN, wN + 1, sN, cN, rN), iN - 2 - NN <= nN ? eN(NN, iN - 2, rN) : FN(NN, iN - 2, rN), fN - (wN + 2) <= nN ? eN(wN + 2, fN, rN) : FN(wN + 2, fN, rN), wN - iN <= nN ? eN(iN, wN, rN) : FN(iN, wN, rN)
    }
  },
  42496: (NN, nN, eN) => {
    NN.exports = {
      init: function(NN) {
        var nN = ON.nextPow2(NN);
        HN.length < nN && (tN.free(HN), HN = tN.mallocInt32(nN));
        FN.length < nN && (tN.free(FN), FN = tN.mallocInt32(nN));
        fN.length < nN && (tN.free(fN), fN = tN.mallocInt32(nN));
        rN.length < nN && (tN.free(rN), rN = tN.mallocInt32(nN));
        dN.length < nN && (tN.free(dN), dN = tN.mallocInt32(nN));
        LN.length < nN && (tN.free(LN), LN = tN.mallocInt32(nN));
        var eN = 8 * nN;
        BN.length < eN && (tN.free(BN), BN = tN.mallocDouble(eN))
      },
      sweepBipartite: function(NN, nN, eN, tN, ON, KN, dN, LN, hN, RN) {
        for (var XN = 0, YN = 2 * NN, gN = NN - 1, JN = YN - 1, iN = eN; iN < tN; ++iN) {
          var wN = KN[iN],
            ZN = YN * iN;
          BN[XN++] = ON[ZN + gN], BN[XN++] = -(wN + 1), BN[XN++] = ON[ZN + JN], BN[XN++] = wN
        }
        for (iN = dN; iN < LN; ++iN) {
          wN = RN[iN] + uN;
          var bN = YN * iN;
          BN[XN++] = hN[bN + gN], BN[XN++] = -wN, BN[XN++] = hN[bN + JN], BN[XN++] = wN
        }
        var GN = XN >>> 1;
        VN(BN, GN);
        var sN = 0,
          cN = 0;
        for (iN = 0; iN < GN; ++iN) {
          var oN = 0 | BN[2 * iN + 1];
          if (oN >= uN) jN(fN, rN, cN--, oN = oN - uN | 0);
          else if (oN >= 0) jN(HN, FN, sN--, oN);
          else if (oN <= -uN) {
            oN = -oN - uN | 0;
            for (var yN = 0; yN < sN; ++yN) {
              if (void 0 !== (CN = nN(HN[yN], oN))) return CN
            }
            TN(fN, rN, cN++, oN)
          } else {
            oN = -oN - 1 | 0;
            for (yN = 0; yN < cN; ++yN) {
              var CN;
              if (void 0 !== (CN = nN(oN, fN[yN]))) return CN
            }
            TN(HN, FN, sN++, oN)
          }
        }
      },
      sweepComplete: function(NN, nN, eN, tN, ON, uN, KN, hN, RN, XN) {
        for (var YN = 0, gN = 2 * NN, JN = NN - 1, iN = gN - 1, wN = eN; wN < tN; ++wN) {
          var ZN = uN[wN] + 1 << 1,
            bN = gN * wN;
          BN[YN++] = ON[bN + JN], BN[YN++] = -ZN, BN[YN++] = ON[bN + iN], BN[YN++] = ZN
        }
        for (wN = KN; wN < hN; ++wN) {
          ZN = XN[wN] + 1 << 1;
          var GN = gN * wN;
          BN[YN++] = RN[GN + JN], BN[YN++] = 1 | -ZN, BN[YN++] = RN[GN + iN], BN[YN++] = 1 | ZN
        }
        var sN = YN >>> 1;
        VN(BN, sN);
        var cN = 0,
          oN = 0,
          yN = 0;
        for (wN = 0; wN < sN; ++wN) {
          var CN = 0 | BN[2 * wN + 1],
            MN = 1 & CN;
          if (wN < sN - 1 && CN >> 1 === BN[2 * wN + 3] >> 1 && (MN = 2, wN += 1), CN < 0) {
            for (var DN = -(CN >> 1) - 1, pN = 0; pN < yN; ++pN) {
              if (void 0 !== (vN = nN(dN[pN], DN))) return vN
            }
            if (0 !== MN)
              for (pN = 0; pN < cN; ++pN) {
                if (void 0 !== (vN = nN(HN[pN], DN))) return vN
              }
            if (1 !== MN)
              for (pN = 0; pN < oN; ++pN) {
                var vN;
                if (void 0 !== (vN = nN(fN[pN], DN))) return vN
              }
            0 === MN ? TN(HN, FN, cN++, DN) : 1 === MN ? TN(fN, rN, oN++, DN) : 2 === MN && TN(dN, LN, yN++, DN)
          } else {
            DN = (CN >> 1) - 1;
            0 === MN ? jN(HN, FN, cN--, DN) : 1 === MN ? jN(fN, rN, oN--, DN) : 2 === MN && jN(dN, LN, yN--, DN)
          }
        }
      },
      scanBipartite: function(NN, nN, eN, tN, ON, KN, fN, rN, dN, LN, hN, RN) {
        var XN = 0,
          YN = 2 * NN,
          gN = nN,
          JN = nN + NN,
          iN = 1,
          wN = 1;
        tN ? wN = uN : iN = uN;
        for (var ZN = ON; ZN < KN; ++ZN) {
          var bN = ZN + iN,
            GN = YN * ZN;
          BN[XN++] = fN[GN + gN], BN[XN++] = -bN, BN[XN++] = fN[GN + JN], BN[XN++] = bN
        }
        for (ZN = dN; ZN < LN; ++ZN) {
          bN = ZN + wN;
          var sN = YN * ZN;
          BN[XN++] = hN[sN + gN], BN[XN++] = -bN
        }
        var cN = XN >>> 1;
        VN(BN, cN);
        var oN = 0;
        for (ZN = 0; ZN < cN; ++ZN) {
          var yN = 0 | BN[2 * ZN + 1];
          if (yN < 0) {
            var CN = !1;
            if ((bN = -yN) >= uN ? (CN = !tN, bN -= uN) : (CN = !!tN, bN -= 1), CN) TN(HN, FN, oN++, bN);
            else {
              var MN = RN[bN],
                DN = YN * bN,
                pN = hN[DN + nN + 1],
                vN = hN[DN + nN + 1 + NN];
              NN: for (var IN = 0; IN < oN; ++IN) {
                var SN = HN[IN],
                  kN = YN * SN;
                if (!(vN < fN[kN + nN + 1] || fN[kN + nN + 1 + NN] < pN)) {
                  for (var UN = nN + 2; UN < NN; ++UN)
                    if (hN[DN + UN + NN] < fN[kN + UN] || fN[kN + UN + NN] < hN[DN + UN]) continue NN;
                  var QN, lN = rN[SN];
                  if (void 0 !== (QN = tN ? eN(MN, lN) : eN(lN, MN))) return QN
                }
              }
            }
          } else jN(HN, FN, oN--, yN - iN)
        }
      },
      scanComplete: function(NN, nN, eN, tN, ON, KN, FN, fN, rN, dN, LN) {
        for (var jN = 0, TN = 2 * NN, hN = nN, RN = nN + NN, XN = tN; XN < ON; ++XN) {
          var YN = XN + uN,
            gN = TN * XN;
          BN[jN++] = KN[gN + hN], BN[jN++] = -YN, BN[jN++] = KN[gN + RN], BN[jN++] = YN
        }
        for (XN = fN; XN < rN; ++XN) {
          YN = XN + 1;
          var JN = TN * XN;
          BN[jN++] = dN[JN + hN], BN[jN++] = -YN
        }
        var iN = jN >>> 1;
        VN(BN, iN);
        var wN = 0;
        for (XN = 0; XN < iN; ++XN) {
          var ZN = 0 | BN[2 * XN + 1];
          if (ZN < 0) {
            if ((YN = -ZN) >= uN) HN[wN++] = YN - uN;
            else {
              var bN = LN[YN -= 1],
                GN = TN * YN,
                sN = dN[GN + nN + 1],
                cN = dN[GN + nN + 1 + NN];
              NN: for (var oN = 0; oN < wN; ++oN) {
                var yN = HN[oN],
                  CN = FN[yN];
                if (CN === bN) break;
                var MN = TN * yN;
                if (!(cN < KN[MN + nN + 1] || KN[MN + nN + 1 + NN] < sN)) {
                  for (var DN = nN + 2; DN < NN; ++DN)
                    if (dN[GN + DN + NN] < KN[MN + DN] || KN[MN + DN + NN] < dN[GN + DN]) continue NN;
                  var pN = eN(CN, bN);
                  if (void 0 !== pN) return pN
                }
              }
            }
          } else {
            for (YN = ZN - uN, oN = wN - 1; oN >= 0; --oN)
              if (HN[oN] === YN) {
                for (DN = oN + 1; DN < wN; ++DN) HN[DN - 1] = HN[DN];
                break
              }-- wN
          }
        }
      }
    };
    var tN = eN(42476),
      ON = eN(42481),
      VN = eN(42498),
      uN = 1 << 28,
      KN = 1024,
      HN = tN.mallocInt32(KN),
      FN = tN.mallocInt32(KN),
      fN = tN.mallocInt32(KN),
      rN = tN.mallocInt32(KN),
      dN = tN.mallocInt32(KN),
      LN = tN.mallocInt32(KN),
      BN = tN.mallocDouble(8192);

    function jN(NN, nN, eN, tN) {
      var ON = nN[tN],
        VN = NN[eN - 1];
      NN[ON] = VN, nN[VN] = ON
    }

    function TN(NN, nN, eN, tN) {
      NN[eN] = tN, nN[tN] = eN
    }
  },
  42487: NN => {
    function nN(NN, eN, tN) {
      var ON = 0 | NN[tN];
      if (ON <= 0) return [];
      var VN, uN = new Array(ON);
      if (tN === NN.length - 1)
        for (VN = 0; VN < ON; ++VN) uN[VN] = eN;
      else
        for (VN = 0; VN < ON; ++VN) uN[VN] = nN(NN, eN, tN + 1);
      return uN
    }
    NN.exports = function(NN, eN) {
      switch ("undefined" === typeof eN && (eN = 0), typeof NN) {
        case "number":
          if (NN > 0) return function(NN, nN) {
            var eN, tN;
            for (eN = new Array(NN), tN = 0; tN < NN; ++tN) eN[tN] = nN;
            return eN
          }(0 | NN, eN);
          break;
        case "object":
          if ("number" === typeof NN.length) return nN(NN, eN, 0)
      }
      return []
    }
  },
  42432: (NN, nN, eN) => {
    NN.exports = function() {
      var NN = this;
      this.components = {}, this.comps = this.components;
      var nN = this.components,
        eN = 1,
        ON = {},
        VN = [],
        uN = [],
        KN = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function HN(NN, eN) {
        var tN = nN[eN],
          VN = ON[eN],
          uN = VN.hash[NN];
        uN && (VN.remove(NN), tN.FQ && (tN.multi ? (uN.forEach((nN => {
          nN && tN.FQ(NN, nN)
        })), uN.length = 0) : tN.FQ(NN, uN)), KN.removals.push(VN), FN())
      }

      function FN() {
        KN.timeout || (KN.timeout = !0, setTimeout(fN, 1))
      }

      function fN() {
        KN.timeout = !1, rN()
      }

      function rN() {
        KN.multiComps.length && function(NN) {
          for (var nN = 0; nN < NN.length; nN++) {
            var {
              entID: eN,
              data: tN
            } = NN[nN], ON = tN.hash[eN];
            if (ON) {
              for (var VN = 0; VN < ON.length; VN++) ON[VN] || (ON.splice(VN, 1), VN--);
              0 === ON.length && (tN.remove(eN), KN.removals.push(tN))
            }
          }
          NN.length = 0
        }(KN.multiComps), KN.removals.length && function(NN) {
          for (var nN = 0; nN < NN.length; nN++) {
            NN[nN].flush()
          }
          NN.length = 0
        }(KN.removals)
      }
      this.vj = ON, this._systems = VN, this._renderSystems = uN, this.aNN = function(nN) {
        var tN = eN++;
        return Array.isArray(nN) && nN.forEach((nN => NN.K8(tN, nN))), tN
      }, this.deleteEntity = function(nN) {
        return Object.keys(ON).forEach((NN => {
          ON[NN].hash[nN] && HN(nN, NN)
        })), NN
      }, this.LVN = function(NN) {
        if (!NN) throw new Error("Missing component definition");
        var eN = NN.name;
        if (!eN) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof eN) throw new Error("Component name must be a string.");
        if ("" === eN) throw new Error("Component name must be a non-empty string.");
        if (ON[eN]) throw new Error(`Component ${eN} already exists.`);
        var KN = {};
        return KN.name = eN, KN.multi = !!NN.multi, KN.order = isNaN(NN.order) ? 99 : NN.order, KN.stateConstructor = NN.stateConstructor || null, KN.state = NN.state || {}, KN.sG = NN.sG || null, KN.FQ = NN.FQ || null, KN.system = NN.system || null, KN.vG = NN.vG || null, nN[eN] = KN, ON[eN] = new tN, ON[eN]._pendingMultiCleanup = !1, ON[eN]._multiCleanupIDs = KN.multi ? [] : null, KN.system && (VN.push(eN), VN.sort(((NN, eN) => nN[NN].order - nN[eN].order))), KN.vG && (uN.push(eN), uN.sort(((NN, eN) => nN[NN].order - nN[eN].order))), eN
      }, this.overwriteComponent = function(NN, eN) {
        var tN = nN[NN];
        if (!tN) throw new Error(`Unknown component: ${NN}`);
        if (!eN) throw new Error("Missing component definition");
        if (tN.name !== eN.name) throw new Error("Overwriting component must use the same name property.");
        var KN = {};
        KN.name = NN, KN.multi = !!eN.multi, KN.order = isNaN(eN.order) ? 99 : eN.order, KN.state = eN.state || {}, KN.sG = eN.sG || null, KN.FQ = eN.FQ || null, KN.system = eN.system || null, KN.vG = eN.vG || null, nN[NN] = KN, ON[NN]._pendingMultiCleanup = !1, ON[NN]._multiCleanupIDs = KN.multi ? [] : null;
        var HN = VN.indexOf(NN);
        KN.system && HN < 0 && VN.push(NN), !KN.system && HN >= 0 && VN.splice(HN, 1), VN.sort(((NN, eN) => nN[NN].order - nN[eN].order));
        var FN = uN.indexOf(NN);
        KN.vG && FN < 0 && uN.push(NN), !KN.vG && FN >= 0 && uN.splice(FN, 1), uN.sort(((NN, eN) => nN[NN].order - nN[eN].order));
        var fN = KN.state;
        return this.Aq(NN).forEach((NN => {
          for (var nN in fN) nN in NN || (NN[nN] = fN[nN]);
          KN.sG && KN.sG(NN.Z2, NN)
        })), NN
      }, this.deleteComponent = function(eN) {
        var tN = ON[eN];
        if (!tN) throw new Error(`Unknown component: ${eN}`);
        tN.flush(), tN.list.forEach((NN => {
          NN && HN(NN.Z2 || NN[0].Z2, eN)
        }));
        var KN = VN.indexOf(eN),
          FN = uN.indexOf(eN);
        return KN > -1 && VN.splice(KN, 1), FN > -1 && uN.splice(FN, 1), ON[eN].dispose(), delete ON[eN], delete nN[eN], NN
      }, this.K8 = function(NN, eN, tN) {
        var VN, uN = nN[eN],
          KN = ON[eN];
        if (!KN) throw new Error(`Unknown component: ${eN}.`);
        if (KN.hash[NN] && !uN.multi) throw new Error(`Entity ${NN} already has component: ${eN}.`);
        if (uN.stateConstructor) {
          if (!(VN = new uN.stateConstructor).hasOwnProperty("Z2")) throw new Error(`Component ${uN.name} stateConstructor type does not have property __id`);
          Object.assign(VN, uN.state, tN)
        } else VN = {
          Z2: NN,
          ...uN.state,
          ...tN
        };
        if (VN.Z2 = NN, uN.multi) {
          var HN = KN.hash[NN];
          HN || (HN = [], KN.add(NN, HN)), HN.push(VN)
        } else KN.add(NN, VN);
        return uN.sG && uN.sG(NN, VN), this
      }, this.uON = function(NN, nN) {
        var eN = ON[nN];
        if (!eN) throw new Error(`Unknown component: ${nN}.`);
        return !!eN.hash[NN]
      }, this.N_ = function(nN, eN) {
        if (!ON[eN]) throw new Error(`Unknown component: ${eN}.`);
        return HN(nN, eN), NN
      }, this.getState = function(NN, nN) {
        var eN = ON[nN];
        if (!eN) throw new Error(`Unknown component: ${nN}.`);
        return eN.hash[NN]
      }, this.Aq = function(NN) {
        var nN = ON[NN];
        if (!nN) throw new Error(`Unknown component: ${NN}.`);
        return rN(), nN.list
      }, this.xON = function(NN) {
        if (!ON[NN]) throw new Error(`Unknown component: ${NN}.`);
        var nN = ON[NN].hash;
        return NN => nN[NN]
      }, this.qON = function(NN) {
        if (!ON[NN]) throw new Error(`Unknown component: ${NN}.`);
        var nN = ON[NN].hash;
        return NN => !!nN[NN]
      }, this.kr = function(eN) {
        rN();
        for (var tN = 0; tN < VN.length; tN++) {
          var uN = VN[tN],
            KN = nN[uN],
            HN = ON[uN];
          KN.system(eN, HN.list), rN()
        }
        return NN
      }, this.render = function(eN) {
        rN();
        for (var tN = 0; tN < uN.length; tN++) {
          var VN = uN[tN],
            KN = nN[VN],
            HN = ON[VN];
          KN.vG(eN, HN.list), rN()
        }
        return NN
      }, this.removeMultiComponent = function(eN, tN, VN) {
        var uN = nN[tN],
          HN = ON[tN];
        if (!HN) throw new Error(`Unknown component: ${tN}.`);
        if (!uN.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(NN, nN, eN, tN) {
          var ON = eN.hash[NN];
          if (ON) {
            var VN = ON[tN];
            VN && (ON[tN] = null, nN.FQ && nN.FQ(NN, VN), KN.multiComps.push({
              entID: NN,
              data: eN
            }), FN())
          }
        }(eN, uN, HN, VN), NN
      }
    };
    var tN = eN(42441)
  },
  42441: NN => {
    function nN(NN, nN) {
      var eN = NN._map[nN];
      if (delete NN.hash[nN], delete NN._map[nN], eN === NN.list.length - 1) NN.list.pop(), NN._idList.pop();
      else {
        var tN = NN.list.pop();
        NN.list[eN] = tN;
        var ON = NN._idList.pop();
        NN._idList[eN] = ON, NN._map[ON] = eN
      }
    }
    NN.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(NN, nN) {
        if ("number" === typeof this._map[NN]) {
          var eN = this._map[NN];
          this.hash[NN] = nN, this.list[eN] = nN, this._idList[eN] = NN
        } else this._map[NN] = this.list.length, this.hash[NN] = nN, this.list.push(nN), this._idList.push(NN)
      }
      remove(NN) {
        var nN = this._map[NN];
        this.hash[NN] = null, this.list[nN] = null, this._pendingRemovals.push(NN)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var NN = 0; NN < this._pendingRemovals.length; NN++) {
          var eN = this._pendingRemovals[NN];
          null === this.hash[eN] && nN(this, eN)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  42254: (NN, nN, eN) => {
    NN = eN.nmd(NN);
    var tN = "__lodash_hash_undefined__",
      ON = 9007199254740991,
      VN = "[object Arguments]",
      uN = "[object Boolean]",
      KN = "[object Date]",
      HN = "[object Function]",
      FN = "[object GeneratorFunction]",
      fN = "[object Map]",
      rN = "[object Number]",
      dN = "[object Object]",
      LN = "[object Promise]",
      BN = "[object RegExp]",
      jN = "[object Set]",
      TN = "[object String]",
      hN = "[object Symbol]",
      RN = "[object WeakMap]",
      XN = "[object ArrayBuffer]",
      YN = "[object DataView]",
      gN = "[object Float32Array]",
      JN = "[object Float64Array]",
      iN = "[object Int8Array]",
      wN = "[object Int16Array]",
      ZN = "[object Int32Array]",
      bN = "[object Uint8Array]",
      GN = "[object Uint8ClampedArray]",
      sN = "[object Uint16Array]",
      cN = "[object Uint32Array]",
      oN = /\w*$/,
      yN = /^\[object .+?Constructor\]$/,
      CN = /^(?:0|[1-9]\d*)$/,
      MN = {};
    MN[VN] = MN["[object Array]"] = MN[XN] = MN[YN] = MN[uN] = MN[KN] = MN[gN] = MN[JN] = MN[iN] = MN[wN] = MN[ZN] = MN[fN] = MN[rN] = MN[dN] = MN[BN] = MN[jN] = MN[TN] = MN[hN] = MN[bN] = MN[GN] = MN[sN] = MN[cN] = !0, MN["[object Error]"] = MN[HN] = MN[RN] = !1;
    var DN = "object" == typeof eN.g && eN.g && eN.g.Object === Object && eN.g,
      pN = "object" == typeof self && self && self.Object === Object && self,
      vN = DN || pN || Function("return this")(),
      IN = nN && !nN.nodeType && nN,
      SN = IN && NN && !NN.nodeType && NN,
      kN = SN && SN.exports === IN;

    function UN(NN, nN) {
      return NN.set(nN[0], nN[1]), NN
    }

    function QN(NN, nN) {
      return NN.add(nN), NN
    }

    function lN(NN, nN, eN, tN) {
      var ON = -1,
        VN = NN ? NN.length : 0;
      for (tN && VN && (eN = NN[++ON]); ++ON < VN;) eN = nN(eN, NN[ON], ON, NN);
      return eN
    }

    function xN(NN) {
      var nN = !1;
      if (null != NN && "function" != typeof NN.toString) try {
        nN = !!(NN + "")
      } catch (eN) {}
      return nN
    }

    function aN(NN) {
      var nN = -1,
        eN = Array(NN.size);
      return NN.forEach((function(NN, tN) {
        eN[++nN] = [tN, NN]
      })), eN
    }

    function PN(NN, nN) {
      return function(eN) {
        return NN(nN(eN))
      }
    }

    function EN(NN) {
      var nN = -1,
        eN = Array(NN.size);
      return NN.forEach((function(NN) {
        eN[++nN] = NN
      })), eN
    }
    var mN = Array.prototype,
      WN = Function.prototype,
      zN = Object.prototype,
      qN = vN["__core-js_shared__"],
      AN = function() {
        var NN = /[^.]+$/.exec(qN && qN.keys && qN.keys.IE_PROTO || "");
        return NN ? "Symbol(src)_1." + NN : ""
      }(),
      Nn = WN.toString,
      nn = zN.hasOwnProperty,
      en = zN.toString,
      tn = RegExp("^" + Nn.call(nn).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      On = kN ? vN.Lr : void 0,
      Vn = vN.Symbol,
      un = vN.Uint8Array,
      Kn = PN(Object.getPrototypeOf, Object),
      Hn = Object.create,
      Fn = zN.propertyIsEnumerable,
      fn = mN.splice,
      rn = Object.getOwnPropertySymbols,
      dn = On ? On.isBuffer : void 0,
      Ln = PN(Object.keys, Object),
      Bn = Qn(vN, "DataView"),
      jn = Qn(vN, "Map"),
      Tn = Qn(vN, "Promise"),
      hn = Qn(vN, "Set"),
      Rn = Qn(vN, "WeakMap"),
      Xn = Qn(Object, "create"),
      Yn = mn(Bn),
      gn = mn(jn),
      Jn = mn(Tn),
      wn = mn(hn),
      Zn = mn(Rn),
      bn = Vn ? Vn.prototype : void 0,
      Gn = bn ? bn.valueOf : void 0;

    function sn(NN) {
      var nN = -1,
        eN = NN ? NN.length : 0;
      for (this.clear(); ++nN < eN;) {
        var tN = NN[nN];
        this.set(tN[0], tN[1])
      }
    }

    function cn(NN) {
      var nN = -1,
        eN = NN ? NN.length : 0;
      for (this.clear(); ++nN < eN;) {
        var tN = NN[nN];
        this.set(tN[0], tN[1])
      }
    }

    function yn(NN) {
      var nN = -1,
        eN = NN ? NN.length : 0;
      for (this.clear(); ++nN < eN;) {
        var tN = NN[nN];
        this.set(tN[0], tN[1])
      }
    }

    function Cn(NN) {
      this.__data__ = new cn(NN)
    }

    function Mn(NN, nN) {
      var eN = zn(NN) || function(NN) {
          return function(NN) {
            return function(NN) {
              return !!NN && "object" == typeof NN
            }(NN) && qn(NN)
          }(NN) && nn.call(NN, "callee") && (!Fn.call(NN, "callee") || en.call(NN) == VN)
        }(NN) ? function(NN, nN) {
          for (var eN = -1, tN = Array(NN); ++eN < NN;) tN[eN] = nN(eN);
          return tN
        }(NN.length, String) : [],
        tN = eN.length,
        ON = !!tN;
      for (var uN in NN) !nN && !nn.call(NN, uN) || ON && ("length" == uN || Pn(uN, tN)) || eN.push(uN);
      return eN
    }

    function Dn(NN, nN, eN) {
      var tN = NN[nN];
      nn.call(NN, nN) && Wn(tN, eN) && (void 0 !== eN || nN in NN) || (NN[nN] = eN)
    }

    function pn(NN, nN) {
      for (var eN = NN.length; eN--;)
        if (Wn(NN[eN][0], nN)) return eN;
      return -1
    }

    function vn(NN, nN, eN, tN, ON, LN, RN) {
      var yN;
      if (tN && (yN = LN ? tN(NN, ON, LN, RN) : tN(NN)), void 0 !== yN) return yN;
      if (!ne(NN)) return NN;
      var CN = zn(NN);
      if (CN) {
        if (yN = function(NN) {
            var nN = NN.length,
              eN = NN.constructor(nN);
            nN && "string" == typeof NN[0] && nn.call(NN, "index") && (eN.index = NN.index, eN.input = NN.input);
            return eN
          }(NN), !nN) return function(NN, nN) {
          var eN = -1,
            tN = NN.length;
          nN || (nN = Array(tN));
          for (; ++eN < tN;) nN[eN] = NN[eN];
          return nN
        }(NN, yN)
      } else {
        var DN = an(NN),
          pN = DN == HN || DN == FN;
        if (An(NN)) return function(NN, nN) {
          if (nN) return NN.slice();
          var eN = new NN.constructor(NN.length);
          return NN.copy(eN), eN
        }(NN, nN);
        if (DN == dN || DN == VN || pN && !LN) {
          if (xN(NN)) return LN ? NN : {};
          if (yN = function(NN) {
              return "function" != typeof NN.constructor || En(NN) ? {} : (nN = Kn(NN), ne(nN) ? Hn(nN) : {});
              var nN
            }(pN ? {} : NN), !nN) return function(NN, nN) {
            return kn(NN, xn(NN), nN)
          }(NN, function(NN, nN) {
            return NN && kn(nN, ee(nN), NN)
          }(yN, NN))
        } else {
          if (!MN[DN]) return LN ? NN : {};
          yN = function(NN, nN, eN, tN) {
            var ON = NN.constructor;
            switch (nN) {
              case XN:
                return Sn(NN);
              case uN:
              case KN:
                return new ON(+NN);
              case YN:
                return function(NN, nN) {
                  var eN = nN ? Sn(NN.buffer) : NN.buffer;
                  return new NN.constructor(eN, NN.byteOffset, NN.byteLength)
                }(NN, tN);
              case gN:
              case JN:
              case iN:
              case wN:
              case ZN:
              case bN:
              case GN:
              case sN:
              case cN:
                return function(NN, nN) {
                  var eN = nN ? Sn(NN.buffer) : NN.buffer;
                  return new NN.constructor(eN, NN.byteOffset, NN.length)
                }(NN, tN);
              case fN:
                return function(NN, nN, eN) {
                  var tN = nN ? eN(aN(NN), !0) : aN(NN);
                  return lN(tN, UN, new NN.constructor)
                }(NN, tN, eN);
              case rN:
              case TN:
                return new ON(NN);
              case BN:
                return function(NN) {
                  var nN = new NN.constructor(NN.source, oN.exec(NN));
                  return nN.lastIndex = NN.lastIndex, nN
                }(NN);
              case jN:
                return function(NN, nN, eN) {
                  var tN = nN ? eN(EN(NN), !0) : EN(NN);
                  return lN(tN, QN, new NN.constructor)
                }(NN, tN, eN);
              case hN:
                return VN = NN, Gn ? Object(Gn.call(VN)) : {}
            }
            var VN
          }(NN, DN, vn, nN)
        }
      }
      RN || (RN = new Cn);
      var vN = RN.get(NN);
      if (vN) return vN;
      if (RN.set(NN, yN), !CN) var IN = eN ? function(NN) {
        return function(NN, nN, eN) {
          var tN = nN(NN);
          return zn(NN) ? tN : function(NN, nN) {
            for (var eN = -1, tN = nN.length, ON = NN.length; ++eN < tN;) NN[ON + eN] = nN[eN];
            return NN
          }(tN, eN(NN))
        }(NN, ee, xn)
      }(NN) : ee(NN);
      return function(NN, nN) {
        for (var eN = -1, tN = NN ? NN.length : 0; ++eN < tN && !1 !== nN(NN[eN], eN, NN););
      }(IN || NN, (function(ON, VN) {
        IN && (ON = NN[VN = ON]), Dn(yN, VN, vn(ON, nN, eN, tN, VN, NN, RN))
      })), yN
    }

    function In(NN) {
      return !(!ne(NN) || (nN = NN, AN && AN in nN)) && (Ne(NN) || xN(NN) ? tn : yN).test(mn(NN));
      var nN
    }

    function Sn(NN) {
      var nN = new NN.constructor(NN.byteLength);
      return new un(nN).set(new un(NN)), nN
    }

    function kn(NN, nN, eN, tN) {
      eN || (eN = {});
      for (var ON = -1, VN = nN.length; ++ON < VN;) {
        var uN = nN[ON],
          KN = tN ? tN(eN[uN], NN[uN], uN, eN, NN) : void 0;
        Dn(eN, uN, void 0 === KN ? NN[uN] : KN)
      }
      return eN
    }

    function Un(NN, nN) {
      var eN = NN.__data__;
      return function(NN) {
        var nN = typeof NN;
        return "string" == nN || "number" == nN || "symbol" == nN || "boolean" == nN ? "__proto__" !== NN : null === NN
      }(nN) ? eN["string" == typeof nN ? "string" : "hash"] : eN.map
    }

    function Qn(NN, nN) {
      var eN = function(NN, nN) {
        return null == NN ? void 0 : NN[nN]
      }(NN, nN);
      return In(eN) ? eN : void 0
    }
    sn.prototype.clear = function() {
      this.__data__ = Xn ? Xn(null) : {}
    }, sn.prototype.delete = function(NN) {
      return this.has(NN) && delete this.__data__[NN]
    }, sn.prototype.get = function(NN) {
      var nN = this.__data__;
      if (Xn) {
        var eN = nN[NN];
        return eN === tN ? void 0 : eN
      }
      return nn.call(nN, NN) ? nN[NN] : void 0
    }, sn.prototype.has = function(NN) {
      var nN = this.__data__;
      return Xn ? void 0 !== nN[NN] : nn.call(nN, NN)
    }, sn.prototype.set = function(NN, nN) {
      return this.__data__[NN] = Xn && void 0 === nN ? tN : nN, this
    }, cn.prototype.clear = function() {
      this.__data__ = []
    }, cn.prototype.delete = function(NN) {
      var nN = this.__data__,
        eN = pn(nN, NN);
      return !(eN < 0) && (eN == nN.length - 1 ? nN.pop() : fn.call(nN, eN, 1), !0)
    }, cn.prototype.get = function(NN) {
      var nN = this.__data__,
        eN = pn(nN, NN);
      return eN < 0 ? void 0 : nN[eN][1]
    }, cn.prototype.has = function(NN) {
      return pn(this.__data__, NN) > -1
    }, cn.prototype.set = function(NN, nN) {
      var eN = this.__data__,
        tN = pn(eN, NN);
      return tN < 0 ? eN.push([NN, nN]) : eN[tN][1] = nN, this
    }, yn.prototype.clear = function() {
      this.__data__ = {
        hash: new sn,
        map: new(jn || cn),
        string: new sn
      }
    }, yn.prototype.delete = function(NN) {
      return Un(this, NN).delete(NN)
    }, yn.prototype.get = function(NN) {
      return Un(this, NN).get(NN)
    }, yn.prototype.has = function(NN) {
      return Un(this, NN).has(NN)
    }, yn.prototype.set = function(NN, nN) {
      return Un(this, NN).set(NN, nN), this
    }, Cn.prototype.clear = function() {
      this.__data__ = new cn
    }, Cn.prototype.delete = function(NN) {
      return this.__data__.delete(NN)
    }, Cn.prototype.get = function(NN) {
      return this.__data__.get(NN)
    }, Cn.prototype.has = function(NN) {
      return this.__data__.has(NN)
    }, Cn.prototype.set = function(NN, nN) {
      var eN = this.__data__;
      if (eN instanceof cn) {
        var tN = eN.__data__;
        if (!jn || tN.length < 199) return tN.push([NN, nN]), this;
        eN = this.__data__ = new yn(tN)
      }
      return eN.set(NN, nN), this
    };
    var xn = rn ? PN(rn, Object) : function() {
        return []
      },
      an = function(NN) {
        return en.call(NN)
      };

    function Pn(NN, nN) {
      return !!(nN = null == nN ? ON : nN) && ("number" == typeof NN || CN.test(NN)) && NN > -1 && NN % 1 == 0 && NN < nN
    }

    function En(NN) {
      var nN = NN && NN.constructor;
      return NN === ("function" == typeof nN && nN.prototype || zN)
    }

    function mn(NN) {
      if (null != NN) {
        try {
          return Nn.call(NN)
        } catch (nN) {}
        try {
          return NN + ""
        } catch (nN) {}
      }
      return ""
    }

    function Wn(NN, nN) {
      return NN === nN || NN !== NN && nN !== nN
    }(Bn && an(new Bn(new ArrayBuffer(1))) != YN || jn && an(new jn) != fN || Tn && an(Tn.resolve()) != LN || hn && an(new hn) != jN || Rn && an(new Rn) != RN) && (an = function(NN) {
      var nN = en.call(NN),
        eN = nN == dN ? NN.constructor : void 0,
        tN = eN ? mn(eN) : void 0;
      if (tN) switch (tN) {
        case Yn:
          return YN;
        case gn:
          return fN;
        case Jn:
          return LN;
        case wn:
          return jN;
        case Zn:
          return RN
      }
      return nN
    });
    var zn = Array.isArray;

    function qn(NN) {
      return null != NN && function(NN) {
        return "number" == typeof NN && NN > -1 && NN % 1 == 0 && NN <= ON
      }(NN.length) && !Ne(NN)
    }
    var An = dn || function() {
      return !1
    };

    function Ne(NN) {
      var nN = ne(NN) ? en.call(NN) : "";
      return nN == HN || nN == FN
    }

    function ne(NN) {
      var nN = typeof NN;
      return !!NN && ("object" == nN || "function" == nN)
    }

    function ee(NN) {
      return qn(NN) ? Mn(NN) : function(NN) {
        if (!En(NN)) return Ln(NN);
        var nN = [];
        for (var eN in Object(NN)) nn.call(NN, eN) && "constructor" != eN && nN.push(eN);
        return nN
      }(NN)
    }
    NN.exports = function(NN) {
      return vn(NN, !0, !0)
    }
  },
  42671: NN => {
    function nN(NN, nN, eN) {
      for (var tN = NN.length, ON = -1 / 0, VN = 1 / 0, uN = 0; uN < tN; uN++) {
        var KN = (eN[0][uN] - NN[uN]) / nN[uN],
          HN = (eN[1][uN] - NN[uN]) / nN[uN];
        if (KN > HN) {
          var FN = KN;
          KN = HN, HN = FN
        }
        if (HN < ON || KN > VN) return 1 / 0;
        KN > ON && (ON = KN), HN < VN && (VN = HN)
      }
      return ON > VN ? 1 / 0 : ON
    }
    NN.exports = function(NN, eN, tN, ON) {
      var VN = nN(eN, tN, ON);
      if (VN === 1 / 0) NN = null;
      else {
        NN = NN || [];
        for (var uN = 0; uN < eN.length; uN++) NN[uN] = eN[uN] + tN[uN] * VN
      }
      return NN
    }, NN.exports.fL = nN
  },
  41927: (NN, nN, eN) => {
    var tN = eN(41929);

    function ON(NN) {
      for (var nN, eN, ON = 0, VN = NN.length, uN = 0; uN < NN.length;) {
        for (nN = NN[uN], eN = 0; uN < VN && NN[uN] === nN;) ++uN, ++eN;
        ON += tN.log2(eN) / 7 | 0, ON += tN.log2(nN >>> 0) / 7 | 0, ON += 2
      }
      return ON
    }
    nN.size = ON, nN.encode = function(NN, nN) {
      nN || (nN = new Uint8Array(ON(NN)));
      for (var eN, tN, VN = 0, uN = nN.length, KN = 0; KN < NN.length;) {
        for (eN = NN[KN], tN = 0; KN < NN.length && NN[KN] === eN;) ++KN, ++tN;
        for (; VN < uN && tN >= 128;) nN[VN++] = 128 + (127 & tN), tN >>>= 7;
        if (VN >= uN) throw new Error("RLE buffer overflow");
        for (nN[VN++] = tN, eN >>>= 0; VN < uN && eN >= 128;) nN[VN++] = 128 + (127 & eN), eN >>>= 7;
        if (VN >= uN) throw new Error("RLE buffer overflow");
        nN[VN++] = eN
      }
      return nN
    }, nN.decode = function(NN, nN) {
      for (var eN, tN, ON, VN, uN = nN.length, KN = NN.length, HN = 0, FN = 0; FN < KN;) {
        for (eN = 0, tN = 0; FN < KN && NN[FN] >= 128;) eN += (127 & NN[FN++]) << tN, tN += 7;
        if (eN += NN[FN++] << tN, FN >= KN) throw new Error("RLE buffer underrun");
        if (HN + eN > uN) throw new Error("Chunk buffer overflow");
        for (ON = 0, tN = 0; FN < KN && NN[FN] >= 128;) ON += (127 & NN[FN++]) << tN, tN += 7;
        if (FN >= KN) throw new Error("RLE buffer underrun");
        for (ON += NN[FN++] << tN, VN = 0; VN < eN; ++VN) nN[HN++] = ON
      }
      return nN
    }
  },
  41929: (NN, nN) => {
    function eN(NN) {
      var nN = 32;
      return (NN &= -NN) && nN--, 65535 & NN && (nN -= 16), 16711935 & NN && (nN -= 8), 252645135 & NN && (nN -= 4), 858993459 & NN && (nN -= 2), 1431655765 & NN && (nN -= 1), nN
    }
    nN.INT_BITS = 32, nN.INT_MAX = 2147483647, nN.INT_MIN = -1 << 31, nN.sign = function(NN) {
      return (NN > 0) - (NN < 0)
    }, nN.abs = function(NN) {
      var nN = NN >> 31;
      return (NN ^ nN) - nN
    }, nN.min = function(NN, nN) {
      return nN ^ (NN ^ nN) & -(NN < nN)
    }, nN.max = function(NN, nN) {
      return NN ^ (NN ^ nN) & -(NN < nN)
    }, nN.isPow2 = function(NN) {
      return !(NN & NN - 1) && !!NN
    }, nN.log2 = function(NN) {
      var nN, eN;
      return nN = (NN > 65535) << 4, nN |= eN = ((NN >>>= nN) > 255) << 3, nN |= eN = ((NN >>>= eN) > 15) << 2, (nN |= eN = ((NN >>>= eN) > 3) << 1) | (NN >>>= eN) >> 1
    }, nN.log10 = function(NN) {
      return NN >= 1e9 ? 9 : NN >= 1e8 ? 8 : NN >= 1e7 ? 7 : NN >= 1e6 ? 6 : NN >= 1e5 ? 5 : NN >= 1e4 ? 4 : NN >= 1e3 ? 3 : NN >= 100 ? 2 : NN >= 10 ? 1 : 0
    }, nN.popCount = function(NN) {
      return 16843009 * ((NN = (858993459 & (NN -= NN >>> 1 & 1431655765)) + (NN >>> 2 & 858993459)) + (NN >>> 4) & 252645135) >>> 24
    }, nN.countTrailingZeros = eN, nN.nextPow2 = function(NN) {
      return NN += 0 === NN, --NN, NN |= NN >>> 1, NN |= NN >>> 2, NN |= NN >>> 4, NN |= NN >>> 8, (NN |= NN >>> 16) + 1
    }, nN.prevPow2 = function(NN) {
      return NN |= NN >>> 1, NN |= NN >>> 2, NN |= NN >>> 4, NN |= NN >>> 8, (NN |= NN >>> 16) - (NN >>> 1)
    }, nN.parity = function(NN) {
      return NN ^= NN >>> 16, NN ^= NN >>> 8, NN ^= NN >>> 4, 27030 >>> (NN &= 15) & 1
    };
    var tN = new Array(256);
    ! function(NN) {
      for (var nN = 0; nN < 256; ++nN) {
        var eN = nN,
          tN = nN,
          ON = 7;
        for (eN >>>= 1; eN; eN >>>= 1) tN <<= 1, tN |= 1 & eN, --ON;
        NN[nN] = tN << ON & 255
      }
    }(tN), nN.reverse = function(NN) {
      return tN[255 & NN] << 24 | tN[NN >>> 8 & 255] << 16 | tN[NN >>> 16 & 255] << 8 | tN[NN >>> 24 & 255]
    }, nN.interleave2 = function(NN, nN) {
      return (NN = 1431655765 & ((NN = 858993459 & ((NN = 252645135 & ((NN = 16711935 & ((NN &= 65535) | NN << 8)) | NN << 4)) | NN << 2)) | NN << 1)) | (nN = 1431655765 & ((nN = 858993459 & ((nN = 252645135 & ((nN = 16711935 & ((nN &= 65535) | nN << 8)) | nN << 4)) | nN << 2)) | nN << 1)) << 1
    }, nN.deinterleave2 = function(NN, nN) {
      return (NN = 65535 & ((NN = 16711935 & ((NN = 252645135 & ((NN = 858993459 & ((NN = NN >>> nN & 1431655765) | NN >>> 1)) | NN >>> 2)) | NN >>> 4)) | NN >>> 16)) << 16 >> 16
    }, nN.interleave3 = function(NN, nN, eN) {
      return NN = 1227133513 & ((NN = 3272356035 & ((NN = 251719695 & ((NN = 4278190335 & ((NN &= 1023) | NN << 16)) | NN << 8)) | NN << 4)) | NN << 2), (NN |= (nN = 1227133513 & ((nN = 3272356035 & ((nN = 251719695 & ((nN = 4278190335 & ((nN &= 1023) | nN << 16)) | nN << 8)) | nN << 4)) | nN << 2)) << 1) | (eN = 1227133513 & ((eN = 3272356035 & ((eN = 251719695 & ((eN = 4278190335 & ((eN &= 1023) | eN << 16)) | eN << 8)) | eN << 4)) | eN << 2)) << 2
    }, nN.deinterleave3 = function(NN, nN) {
      return (NN = 1023 & ((NN = 4278190335 & ((NN = 251719695 & ((NN = 3272356035 & ((NN = NN >>> nN & 1227133513) | NN >>> 2)) | NN >>> 4)) | NN >>> 8)) | NN >>> 16)) << 22 >> 22
    }, nN.nextCombination = function(NN) {
      var nN = NN | NN - 1;
      return nN + 1 | (~nN & -~nN) - 1 >>> eN(NN) + 1
    }
  },
  41361: (NN, nN, eN) => {
    eN.d(nN, {
      Color3: () => tN.d,
      c: () => tN.f
    });
    var tN = eN(41365);
    (0, tN.h)()
  },
  41956: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(41965);
    class ON {
      static GetPlanes(NN) {
        const nN = [];
        for (let eN = 0; eN < 6; eN++) nN.push(new tN.e(0, 0, 0, 0));
        return ON.GetPlanesToRef(NN, nN), nN
      }
      static GetNearPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[2], nN.normal.y = eN[7] + eN[6], nN.normal.z = eN[11] + eN[10], nN.d = eN[15] + eN[14], nN.normalize()
      }
      static GetFarPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[2], nN.normal.y = eN[7] - eN[6], nN.normal.z = eN[11] - eN[10], nN.d = eN[15] - eN[14], nN.normalize()
      }
      static GetLeftPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[0], nN.normal.y = eN[7] + eN[4], nN.normal.z = eN[11] + eN[8], nN.d = eN[15] + eN[12], nN.normalize()
      }
      static GetRightPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[0], nN.normal.y = eN[7] - eN[4], nN.normal.z = eN[11] - eN[8], nN.d = eN[15] - eN[12], nN.normalize()
      }
      static GetTopPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[1], nN.normal.y = eN[7] - eN[5], nN.normal.z = eN[11] - eN[9], nN.d = eN[15] - eN[13], nN.normalize()
      }
      static GetBottomPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[1], nN.normal.y = eN[7] + eN[5], nN.normal.z = eN[11] + eN[9], nN.d = eN[15] + eN[13], nN.normalize()
      }
      static GetPlanesToRef(NN, nN) {
        ON.GetNearPlaneToRef(NN, nN[0]), ON.GetFarPlaneToRef(NN, nN[1]), ON.GetLeftPlaneToRef(NN, nN[2]), ON.GetRightPlaneToRef(NN, nN[3]), ON.GetTopPlaneToRef(NN, nN[4]), ON.GetBottomPlaneToRef(NN, nN[5])
      }
      static IsPointInFrustum(NN, nN) {
        for (let eN = 0; eN < 6; eN++)
          if (nN[eN].dotCoordinate(NN) < 0) return !1;
        return !0
      }
    }
  },
  41965: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(41256);
    class ON {
      constructor(NN, nN, eN, ON) {
        this.normal = new tN.q(NN, nN, eN), this.d = ON
      }
      muN() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new ON(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let NN = this.normal.getHashCode();
        return NN = 397 * NN ^ this.d, NN
      }
      normalize() {
        const NN = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let nN = 0;
        return 0 !== NN && (nN = 1 / NN), this.normal.x *= nN, this.normal.y *= nN, this.normal.z *= nN, this.d *= nN, this
      }
      transform(NN) {
        const nN = ON._TmpMatrix;
        NN.invertToRef(nN);
        const eN = nN.m,
          tN = this.normal.x,
          VN = this.normal.y,
          uN = this.normal.z,
          KN = this.d,
          HN = tN * eN[0] + VN * eN[1] + uN * eN[2] + KN * eN[3],
          FN = tN * eN[4] + VN * eN[5] + uN * eN[6] + KN * eN[7],
          fN = tN * eN[8] + VN * eN[9] + uN * eN[10] + KN * eN[11],
          rN = tN * eN[12] + VN * eN[13] + uN * eN[14] + KN * eN[15];
        return new ON(HN, FN, fN, rN)
      }
      dotCoordinate(NN) {
        return this.normal.x * NN.x + this.normal.y * NN.y + this.normal.z * NN.z + this.d
      }
      copyFromPoints(NN, nN, eN) {
        const tN = nN.x - NN.x,
          ON = nN.y - NN.y,
          VN = nN.z - NN.z,
          uN = eN.x - NN.x,
          KN = eN.y - NN.y,
          HN = eN.z - NN.z,
          FN = ON * HN - VN * KN,
          fN = VN * uN - tN * HN,
          rN = tN * KN - ON * uN,
          dN = Math.sqrt(FN * FN + fN * fN + rN * rN);
        let LN;
        return LN = 0 !== dN ? 1 / dN : 0, this.normal.x = FN * LN, this.normal.y = fN * LN, this.normal.z = rN * LN, this.d = -(this.normal.x * NN.x + this.normal.y * NN.y + this.normal.z * NN.z), this
      }
      isFrontFacingTo(NN, nN) {
        return tN.q.Dot(this.normal, NN) <= nN
      }
      signedDistanceTo(NN) {
        return tN.q.Dot(NN, this.normal) + this.d
      }
      static FromArray(NN) {
        return new ON(NN[0], NN[1], NN[2], NN[3])
      }
      static FromPoints(NN, nN, eN) {
        const tN = new ON(0, 0, 0, 0);
        return tN.copyFromPoints(NN, nN, eN), tN
      }
      static FromPositionAndNormal(NN, nN) {
        const eN = new ON(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(NN, nN, eN)
      }
      static FromPositionAndNormalToRef(NN, nN, eN) {
        return eN.normal.bS(nN), eN.normal.normalize(), eN.d = -NN.dot(eN.normal), eN
      }
      static SignedDistanceToPlaneFromPositionAndNormal(NN, nN, eN) {
        const ON = -(nN.x * NN.x + nN.y * NN.y + nN.z * NN.z);
        return tN.q.Dot(eN, nN) + ON
      }
    }
    ON._TmpMatrix = tN.d.Identity()
  },
  41252: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      Matrix: () => tN.d,
      Quaternion: () => tN.f,
      RegisterMathVector: () => tN.i,
      TmpVectors: () => tN.m,
      Vector2: () => tN.p,
      AB: () => tN.q,
      Vector4: () => tN.s
    });
    var tN = eN(41256);
    (0, tN.i)()
  },
  42293: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      constructor(NN, nN, eN, tN) {
        this.x = NN, this.y = nN, this.width = eN, this.height = tN
      }
      toGlobal(NN, nN) {
        return new tN(this.x * NN, this.y * nN, this.width * NN, this.height * nN)
      }
      toGlobalToRef(NN, nN, eN) {
        return eN.x = this.x * NN, eN.y = this.y * nN, eN.width = this.width * NN, eN.height = this.height * nN, this
      }
      clone() {
        return new tN(this.x, this.y, this.width, this.height)
      }
    }
  },
  42121: (NN, nN, eN) => {
    function tN() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (NN => {
        const nN = 16 * Math.random() | 0;
        return ("x" === NN ? nN : 3 & nN | 8).toString(16)
      }))
    }
    eN.d(nN, {
      c: () => tN
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);