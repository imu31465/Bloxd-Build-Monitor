/*! For license information please see rsoc6a.261.911609ad.chunk.js.LICENSE.txt */
export const id = 261;
export const ids = [261, 268];
export const modules = {
  39812: XX => {
    XX.exports = function(XX) {
      return null != XX && null != XX.constructor && "function" === typeof XX.constructor.isBuffer && XX.constructor.isBuffer(XX)
    }
  },
  39803: (XX, RX, CX) => {
    var fX = CX(39806),
      aX = CX(39810),
      nX = CX(39812);
    CX.g.__TYPEDARRAY_POOL || (CX.g.__TYPEDARRAY_POOL = {
      UINT8: aX([32, 0]),
      UINT16: aX([32, 0]),
      UINT32: aX([32, 0]),
      INT8: aX([32, 0]),
      INT16: aX([32, 0]),
      INT32: aX([32, 0]),
      FLOAT: aX([32, 0]),
      DOUBLE: aX([32, 0]),
      DATA: aX([32, 0]),
      UINT8C: aX([32, 0]),
      BUFFER: aX([32, 0])
    });
    var AX = "undefined" !== typeof Uint8ClampedArray,
      oX = CX.g.__TYPEDARRAY_POOL;
    oX.UINT8C || (oX.UINT8C = aX([32, 0])), oX.BUFFER || (oX.BUFFER = aX([32, 0]));
    var iX = oX.DATA,
      LX = oX.BUFFER;

    function cX(XX) {
      if (XX) {
        var RX = XX.length || XX.byteLength,
          CX = fX.log2(RX);
        iX[CX].push(XX)
      }
    }

    function dX(XX) {
      XX = fX.nextPow2(XX);
      var RX = fX.log2(XX),
        CX = iX[RX];
      return CX.length > 0 ? CX.pop() : new ArrayBuffer(XX)
    }

    function hX(XX) {
      return new Uint8Array(dX(XX), 0, XX)
    }

    function PX(XX) {
      return new Uint16Array(dX(2 * XX), 0, XX)
    }

    function GX(XX) {
      return new Uint32Array(dX(4 * XX), 0, XX)
    }

    function NX(XX) {
      return new Int8Array(dX(XX), 0, XX)
    }

    function eX(XX) {
      return new Int16Array(dX(2 * XX), 0, XX)
    }

    function bX(XX) {
      return new Int32Array(dX(4 * XX), 0, XX)
    }

    function QX(XX) {
      return new Float32Array(dX(4 * XX), 0, XX)
    }

    function TX(XX) {
      return new Float64Array(dX(8 * XX), 0, XX)
    }

    function uX(XX) {
      return AX ? new Uint8ClampedArray(dX(XX), 0, XX) : hX(XX)
    }

    function jX(XX) {
      return new DataView(dX(XX), 0, XX)
    }
    RX.free = function(XX) {
      if (nX(XX)) LX[fX.log2(XX.length)].push(XX);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(XX) && (XX = XX.buffer), !XX) return;
        var RX = XX.length || XX.byteLength,
          CX = 0 | fX.log2(RX);
        iX[CX].push(XX)
      }
    }, RX.freeUint8 = RX.freeUint16 = RX.freeUint32 = RX.freeInt8 = RX.freeInt16 = RX.freeInt32 = RX.freeFloat32 = RX.freeFloat = RX.freeFloat64 = RX.freeDouble = RX.freeUint8Clamped = RX.freeDataView = function(XX) {
      cX(XX.buffer)
    }, RX.freeArrayBuffer = cX, RX.freeBuffer = function(XX) {
      LX[fX.log2(XX.length)].push(XX)
    }, RX.malloc = function(XX, RX) {
      if (void 0 === RX || "arraybuffer" === RX) return dX(XX);
      switch (RX) {
        case "uint8":
          return hX(XX);
        case "uint16":
          return PX(XX);
        case "uint32":
          return GX(XX);
        case "int8":
          return NX(XX);
        case "int16":
          return eX(XX);
        case "int32":
          return bX(XX);
        case "float":
        case "float32":
          return QX(XX);
        case "double":
        case "float64":
          return TX(XX);
        case "uint8_clamped":
          return uX(XX);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return jX(XX);
        default:
          return null
      }
      return null
    }, RX.mallocArrayBuffer = dX, RX.mallocUint8 = hX, RX.mallocUint16 = PX, RX.mallocUint32 = GX, RX.mallocInt8 = NX, RX.mallocInt16 = eX, RX.mallocInt32 = bX, RX.mallocFloat32 = RX.mallocFloat = QX, RX.mallocFloat64 = RX.mallocDouble = TX, RX.mallocUint8Clamped = uX, RX.mallocDataView = jX, RX.clearCache = function() {
      for (var XX = 0; XX < 32; ++XX) oX.UINT8[XX].length = 0, oX.UINT16[XX].length = 0, oX.UINT32[XX].length = 0, oX.INT8[XX].length = 0, oX.INT16[XX].length = 0, oX.INT32[XX].length = 0, oX.FLOAT[XX].length = 0, oX.DOUBLE[XX].length = 0, oX.UINT8C[XX].length = 0, iX[XX].length = 0, LX[XX].length = 0
    }
  },
  39806: (XX, RX) => {
    function CX(XX) {
      var RX = 32;
      return (XX &= -XX) && RX--, 65535 & XX && (RX -= 16), 16711935 & XX && (RX -= 8), 252645135 & XX && (RX -= 4), 858993459 & XX && (RX -= 2), 1431655765 & XX && (RX -= 1), RX
    }
    RX.INT_BITS = 32, RX.INT_MAX = 2147483647, RX.INT_MIN = -1 << 31, RX.sign = function(XX) {
      return (XX > 0) - (XX < 0)
    }, RX.abs = function(XX) {
      var RX = XX >> 31;
      return (XX ^ RX) - RX
    }, RX.min = function(XX, RX) {
      return RX ^ (XX ^ RX) & -(XX < RX)
    }, RX.max = function(XX, RX) {
      return XX ^ (XX ^ RX) & -(XX < RX)
    }, RX.isPow2 = function(XX) {
      return !(XX & XX - 1) && !!XX
    }, RX.log2 = function(XX) {
      var RX, CX;
      return RX = (XX > 65535) << 4, RX |= CX = ((XX >>>= RX) > 255) << 3, RX |= CX = ((XX >>>= CX) > 15) << 2, (RX |= CX = ((XX >>>= CX) > 3) << 1) | (XX >>>= CX) >> 1
    }, RX.log10 = function(XX) {
      return XX >= 1e9 ? 9 : XX >= 1e8 ? 8 : XX >= 1e7 ? 7 : XX >= 1e6 ? 6 : XX >= 1e5 ? 5 : XX >= 1e4 ? 4 : XX >= 1e3 ? 3 : XX >= 100 ? 2 : XX >= 10 ? 1 : 0
    }, RX.popCount = function(XX) {
      return 16843009 * ((XX = (858993459 & (XX -= XX >>> 1 & 1431655765)) + (XX >>> 2 & 858993459)) + (XX >>> 4) & 252645135) >>> 24
    }, RX.countTrailingZeros = CX, RX.nextPow2 = function(XX) {
      return XX += 0 === XX, --XX, XX |= XX >>> 1, XX |= XX >>> 2, XX |= XX >>> 4, XX |= XX >>> 8, (XX |= XX >>> 16) + 1
    }, RX.prevPow2 = function(XX) {
      return XX |= XX >>> 1, XX |= XX >>> 2, XX |= XX >>> 4, XX |= XX >>> 8, (XX |= XX >>> 16) - (XX >>> 1)
    }, RX.parity = function(XX) {
      return XX ^= XX >>> 16, XX ^= XX >>> 8, XX ^= XX >>> 4, 27030 >>> (XX &= 15) & 1
    };
    var fX = new Array(256);
    ! function(XX) {
      for (var RX = 0; RX < 256; ++RX) {
        var CX = RX,
          fX = RX,
          aX = 7;
        for (CX >>>= 1; CX; CX >>>= 1) fX <<= 1, fX |= 1 & CX, --aX;
        XX[RX] = fX << aX & 255
      }
    }(fX), RX.reverse = function(XX) {
      return fX[255 & XX] << 24 | fX[XX >>> 8 & 255] << 16 | fX[XX >>> 16 & 255] << 8 | fX[XX >>> 24 & 255]
    }, RX.interleave2 = function(XX, RX) {
      return (XX = 1431655765 & ((XX = 858993459 & ((XX = 252645135 & ((XX = 16711935 & ((XX &= 65535) | XX << 8)) | XX << 4)) | XX << 2)) | XX << 1)) | (RX = 1431655765 & ((RX = 858993459 & ((RX = 252645135 & ((RX = 16711935 & ((RX &= 65535) | RX << 8)) | RX << 4)) | RX << 2)) | RX << 1)) << 1
    }, RX.deinterleave2 = function(XX, RX) {
      return (XX = 65535 & ((XX = 16711935 & ((XX = 252645135 & ((XX = 858993459 & ((XX = XX >>> RX & 1431655765) | XX >>> 1)) | XX >>> 2)) | XX >>> 4)) | XX >>> 16)) << 16 >> 16
    }, RX.interleave3 = function(XX, RX, CX) {
      return XX = 1227133513 & ((XX = 3272356035 & ((XX = 251719695 & ((XX = 4278190335 & ((XX &= 1023) | XX << 16)) | XX << 8)) | XX << 4)) | XX << 2), (XX |= (RX = 1227133513 & ((RX = 3272356035 & ((RX = 251719695 & ((RX = 4278190335 & ((RX &= 1023) | RX << 16)) | RX << 8)) | RX << 4)) | RX << 2)) << 1) | (CX = 1227133513 & ((CX = 3272356035 & ((CX = 251719695 & ((CX = 4278190335 & ((CX &= 1023) | CX << 16)) | CX << 8)) | CX << 4)) | CX << 2)) << 2
    }, RX.deinterleave3 = function(XX, RX) {
      return (XX = 1023 & ((XX = 4278190335 & ((XX = 251719695 & ((XX = 3272356035 & ((XX = XX >>> RX & 1227133513) | XX >>> 2)) | XX >>> 4)) | XX >>> 8)) | XX >>> 16)) << 22 >> 22
    }, RX.nextCombination = function(XX) {
      var RX = XX | XX - 1;
      return RX + 1 | (~RX & -~RX) - 1 >>> CX(XX) + 1
    }
  },
  39799: (XX, RX, CX) => {
    XX.exports = function(XX, RX, CX) {
      switch (arguments.length) {
        case 1:
          return fX = [], LX(aX = XX, aX, cX, !0), fX;
        case 2:
          return "function" === typeof RX ? LX(XX, XX, RX, !0) : function(XX, RX) {
            return fX = [], LX(XX, RX, cX, !1), fX
          }(XX, RX);
        case 3:
          return LX(XX, RX, CX, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var aX
    };
    var fX, aX = CX(39803),
      nX = CX(39818),
      AX = CX(39830);

    function oX(XX, RX) {
      for (var CX = 0; CX < XX; ++CX)
        if (!(RX[CX] <= RX[CX + XX])) return !0;
      return !1
    }

    function iX(XX, RX, CX, fX) {
      for (var aX = 0, nX = 0, AX = 0, iX = XX.length; AX < iX; ++AX) {
        var LX = XX[AX];
        if (!oX(RX, LX)) {
          for (var cX = 0; cX < 2 * RX; ++cX) CX[aX++] = LX[cX];
          fX[nX++] = AX
        }
      }
      return nX
    }

    function LX(XX, RX, CX, fX) {
      var oX = XX.length,
        LX = RX.length;
      if (!(oX <= 0 || LX <= 0)) {
        var cX = XX[0].length >>> 1;
        if (!(cX <= 0)) {
          var dX, hX = aX.mallocDouble(2 * cX * oX),
            PX = aX.mallocInt32(oX);
          if ((oX = iX(XX, cX, hX, PX)) > 0) {
            if (1 === cX && fX) nX.init(oX), dX = nX.sweepComplete(cX, CX, 0, oX, hX, PX, 0, oX, hX, PX);
            else {
              var GX = aX.mallocDouble(2 * cX * LX),
                NX = aX.mallocInt32(LX);
              (LX = iX(RX, cX, GX, NX)) > 0 && (nX.init(oX + LX), dX = 1 === cX ? nX.sweepBipartite(cX, CX, 0, oX, hX, PX, 0, LX, GX, NX) : AX(cX, CX, fX, oX, hX, PX, LX, GX, NX), aX.free(GX), aX.free(NX))
            }
            aX.free(hX), aX.free(PX)
          }
          return dX
        }
      }
    }

    function cX(XX, RX) {
      fX.push([XX, RX])
    }
  },
  39833: (XX, RX) => {
    var CX = "d",
      fX = "ax",
      aX = "fp",
      nX = "es",
      AX = "rs",
      oX = "re",
      iX = "rb",
      LX = "bs",
      cX = "be",
      dX = "bb",
      hX = [CX, fX, "vv", AX, oX, iX, "ri", LX, cX, dX, "bi"];

    function PX(XX) {
      var RX = "bruteForce" + (XX ? "Full" : "Partial"),
        fX = [],
        AX = hX.slice();
      XX || AX.splice(3, 0, aX);
      var oX = ["function " + RX + "(" + AX.join() + "){"];

      function iX(RX, aX) {
        var AX = function(XX, RX, fX) {
          var aX = "bruteForce" + (XX ? "Red" : "Blue") + (RX ? "Flip" : "") + (fX ? "Full" : ""),
            AX = ["function ", aX, "(", hX.join(), "){", "var ", nX, "=2*", CX, ";"],
            oX = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            iX = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (fX ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return XX ? AX.push(oX, "Q", ":", iX) : AX.push(iX, "Q", ":", oX), fX ? AX.push("if(y1<x0||x1<y0)continue;") : RX ? AX.push("if(y0<=x0||x1<y0)continue;") : AX.push("if(y0<x0||x1<y0)continue;"), AX.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), RX ? AX.push("yi,xi") : AX.push("xi,yi"), AX.push(");if(rv!==void 0)return rv;}}}"), {
            name: aX,
            code: AX.join("")
          }
        }(RX, aX, XX);
        fX.push(AX.code), oX.push("return " + AX.name + "(" + hX.join() + ");")
      }
      oX.push("if(re-rs>be-bs){"), XX ? (iX(!0, !1), oX.push("}else{"), iX(!1, !1)) : (oX.push("if(fp){"), iX(!0, !0), oX.push("}else{"), iX(!0, !1), oX.push("}}else{if(fp){"), iX(!1, !0), oX.push("}else{"), iX(!1, !1), oX.push("}")), oX.push("}}return " + RX);
      var LX = fX.join("") + oX.join("");
      return new Function(LX)()
    }
    RX.partial = PX(!1), RX.full = PX(!0)
  },
  39830: (XX, RX, CX) => {
    XX.exports = function(XX, RX, CX, nX, cX, pX, BX, VX, MX) {
      ! function(XX, RX) {
        var CX = 8 * aX.log2(RX + 1) * (XX + 1) | 0,
          nX = aX.nextPow2(uX * CX);
        SX.length < nX && (fX.free(SX), SX = fX.mallocInt32(nX));
        var AX = aX.nextPow2(jX * CX);
        zX.length < AX && (fX.free(zX), zX = fX.mallocDouble(AX))
      }(XX, nX + BX);
      var UX, FX = 0,
        xX = 2 * XX;
      WX(FX++, 0, 0, nX, 0, BX, CX ? 16 : 0, -1 / 0, 1 / 0), CX || WX(FX++, 0, 0, BX, 0, nX, 1, -1 / 0, 1 / 0);
      for (; FX > 0;) {
        var yX = (FX -= 1) * uX,
          kX = SX[yX],
          mX = SX[yX + 1],
          vX = SX[yX + 2],
          KX = SX[yX + 3],
          qX = SX[yX + 4],
          lX = SX[yX + 5],
          YX = FX * jX,
          DX = zX[YX],
          IX = zX[YX + 1],
          wX = 1 & lX,
          HX = !!(16 & lX),
          sX = cX,
          OX = pX,
          gX = VX,
          EX = MX;
        if (wX && (sX = VX, OX = MX, gX = cX, EX = pX), !(2 & lX && mX >= (vX = eX(XX, kX, mX, vX, sX, OX, IX))) && !(4 & lX && (mX = bX(XX, kX, mX, vX, sX, OX, DX)) >= vX)) {
          var tX = vX - mX,
            rX = qX - KX;
          if (HX) {
            if (XX * tX * (tX + rX) < PX) {
              if (void 0 !== (UX = iX.scanComplete(XX, kX, RX, mX, vX, sX, OX, KX, qX, gX, EX))) return UX;
              continue
            }
          } else {
            if (XX * Math.min(tX, rX) < dX) {
              if (void 0 !== (UX = AX(XX, kX, RX, wX, mX, vX, sX, OX, KX, qX, gX, EX))) return UX;
              continue
            }
            if (XX * tX * rX < hX) {
              if (void 0 !== (UX = iX.scanBipartite(XX, kX, RX, wX, mX, vX, sX, OX, KX, qX, gX, EX))) return UX;
              continue
            }
          }
          var XR = GX(XX, kX, mX, vX, sX, OX, DX, IX);
          if (mX < XR)
            if (XX * (XR - mX) < dX) {
              if (void 0 !== (UX = oX(XX, kX + 1, RX, mX, XR, sX, OX, KX, qX, gX, EX))) return UX
            } else if (kX === XX - 2) {
            if (void 0 !== (UX = wX ? iX.sweepBipartite(XX, RX, KX, qX, gX, EX, mX, XR, sX, OX) : iX.sweepBipartite(XX, RX, mX, XR, sX, OX, KX, qX, gX, EX))) return UX
          } else WX(FX++, kX + 1, mX, XR, KX, qX, wX, -1 / 0, 1 / 0), WX(FX++, kX + 1, KX, qX, mX, XR, 1 ^ wX, -1 / 0, 1 / 0);
          if (XR < vX) {
            var RR = LX(XX, kX, KX, qX, gX, EX),
              CR = gX[xX * RR + kX],
              fR = NX(XX, kX, RR, qX, gX, EX, CR);
            if (fR < qX && WX(FX++, kX, XR, vX, fR, qX, (4 | wX) + (HX ? 16 : 0), CR, IX), KX < RR && WX(FX++, kX, XR, vX, KX, RR, (2 | wX) + (HX ? 16 : 0), DX, CR), RR + 1 === fR) {
              if (void 0 !== (UX = HX ? JX(XX, kX, RX, XR, vX, sX, OX, RR, gX, EX[RR]) : ZX(XX, kX, RX, wX, XR, vX, sX, OX, RR, gX, EX[RR]))) return UX
            } else if (RR < fR) {
              var aR;
              if (HX) {
                if (XR < (aR = QX(XX, kX, XR, vX, sX, OX, CR))) {
                  var nR = NX(XX, kX, XR, aR, sX, OX, CR);
                  if (kX === XX - 2) {
                    if (XR < nR && void 0 !== (UX = iX.sweepComplete(XX, RX, XR, nR, sX, OX, RR, fR, gX, EX))) return UX;
                    if (nR < aR && void 0 !== (UX = iX.sweepBipartite(XX, RX, nR, aR, sX, OX, RR, fR, gX, EX))) return UX
                  } else XR < nR && WX(FX++, kX + 1, XR, nR, RR, fR, 16, -1 / 0, 1 / 0), nR < aR && (WX(FX++, kX + 1, nR, aR, RR, fR, 0, -1 / 0, 1 / 0), WX(FX++, kX + 1, RR, fR, nR, aR, 1, -1 / 0, 1 / 0))
                }
              } else XR < (aR = wX ? TX(XX, kX, XR, vX, sX, OX, CR) : QX(XX, kX, XR, vX, sX, OX, CR)) && (kX === XX - 2 ? UX = wX ? iX.sweepBipartite(XX, RX, RR, fR, gX, EX, XR, aR, sX, OX) : iX.sweepBipartite(XX, RX, XR, aR, sX, OX, RR, fR, gX, EX) : (WX(FX++, kX + 1, XR, aR, RR, fR, wX, -1 / 0, 1 / 0), WX(FX++, kX + 1, RR, fR, XR, aR, 1 ^ wX, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var fX = CX(39803),
      aX = CX(39806),
      nX = CX(39833),
      AX = nX.partial,
      oX = nX.full,
      iX = CX(39818),
      LX = CX(39835),
      cX = CX(39843),
      dX = 128,
      hX = 1 << 22,
      PX = 1 << 22,
      GX = cX("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      NX = cX("lo===p0", ["p0"]),
      eX = cX("lo<p0", ["p0"]),
      bX = cX("hi<=p0", ["p0"]),
      QX = cX("lo<=p0&&p0<=hi", ["p0"]),
      TX = cX("lo<p0&&p0<=hi", ["p0"]),
      uX = 6,
      jX = 2,
      SX = fX.mallocInt32(1024),
      zX = fX.mallocDouble(1024);

    function WX(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
      var LX = uX * XX;
      SX[LX] = RX, SX[LX + 1] = CX, SX[LX + 2] = fX, SX[LX + 3] = aX, SX[LX + 4] = nX, SX[LX + 5] = AX;
      var cX = jX * XX;
      zX[cX] = oX, zX[cX + 1] = iX
    }

    function ZX(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX) {
      var dX = 2 * XX,
        hX = iX * dX,
        PX = LX[hX + RX];
      XX: for (var GX = aX, NX = aX * dX; GX < nX; ++GX, NX += dX) {
        var eX = AX[NX + RX],
          bX = AX[NX + RX + XX];
        if (!(PX < eX || bX < PX) && (!fX || PX !== eX)) {
          for (var QX, TX = oX[GX], uX = RX + 1; uX < XX; ++uX) {
            eX = AX[NX + uX], bX = AX[NX + uX + XX];
            var jX = LX[hX + uX],
              SX = LX[hX + uX + XX];
            if (bX < jX || SX < eX) continue XX
          }
          if (void 0 !== (QX = fX ? CX(cX, TX) : CX(TX, cX))) return QX
        }
      }
    }

    function JX(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX) {
      var cX = 2 * XX,
        dX = oX * cX,
        hX = iX[dX + RX];
      XX: for (var PX = fX, GX = fX * cX; PX < aX; ++PX, GX += cX) {
        var NX = AX[PX];
        if (NX !== LX) {
          var eX = nX[GX + RX],
            bX = nX[GX + RX + XX];
          if (!(hX < eX || bX < hX)) {
            for (var QX = RX + 1; QX < XX; ++QX) {
              eX = nX[GX + QX], bX = nX[GX + QX + XX];
              var TX = iX[dX + QX],
                uX = iX[dX + QX + XX];
              if (bX < TX || uX < eX) continue XX
            }
            var jX = CX(NX, LX);
            if (void 0 !== jX) return jX
          }
        }
      }
    }
  },
  39835: (XX, RX, CX) => {
    XX.exports = function(XX, RX, CX, AX, oX, iX) {
      if (AX <= CX + 1) return CX;
      var LX = CX,
        cX = AX,
        dX = AX + CX >>> 1,
        hX = 2 * XX,
        PX = dX,
        GX = oX[hX * dX + RX];
      for (; LX < cX;) {
        if (cX - LX < aX) {
          nX(XX, RX, LX, cX, oX, iX), GX = oX[hX * dX + RX];
          break
        }
        var NX = cX - LX,
          eX = Math.random() * NX + LX | 0,
          bX = oX[hX * eX + RX],
          QX = Math.random() * NX + LX | 0,
          TX = oX[hX * QX + RX],
          uX = Math.random() * NX + LX | 0,
          jX = oX[hX * uX + RX];
        bX <= TX ? jX >= TX ? (PX = QX, GX = TX) : bX >= jX ? (PX = eX, GX = bX) : (PX = uX, GX = jX) : TX >= jX ? (PX = QX, GX = TX) : jX >= bX ? (PX = eX, GX = bX) : (PX = uX, GX = jX);
        for (var SX = hX * (cX - 1), zX = hX * PX, WX = 0; WX < hX; ++WX, ++SX, ++zX) {
          var ZX = oX[SX];
          oX[SX] = oX[zX], oX[zX] = ZX
        }
        var JX = iX[cX - 1];
        iX[cX - 1] = iX[PX], iX[PX] = JX;
        for (SX = hX * (cX - 1), zX = hX * (PX = fX(XX, RX, LX, cX - 1, oX, iX, GX)), WX = 0; WX < hX; ++WX, ++SX, ++zX) {
          ZX = oX[SX];
          oX[SX] = oX[zX], oX[zX] = ZX
        }
        JX = iX[cX - 1];
        if (iX[cX - 1] = iX[PX], iX[PX] = JX, dX < PX) {
          for (cX = PX - 1; LX < cX && oX[hX * (cX - 1) + RX] === GX;) cX -= 1;
          cX += 1
        } else {
          if (!(PX < dX)) break;
          for (LX = PX + 1; LX < cX && oX[hX * LX + RX] === GX;) LX += 1
        }
      }
      return fX(XX, RX, CX, dX, oX, iX, oX[hX * dX + RX])
    };
    var fX = CX(39843)("lo<p0", ["p0"]),
      aX = 8;

    function nX(XX, RX, CX, fX, aX, nX) {
      for (var AX = 2 * XX, oX = AX * (CX + 1) + RX, iX = CX + 1; iX < fX; ++iX, oX += AX)
        for (var LX = aX[oX], cX = iX, dX = AX * (iX - 1); cX > CX && aX[dX + RX] > LX; --cX, dX -= AX) {
          for (var hX = dX, PX = dX + AX, GX = 0; GX < AX; ++GX, ++hX, ++PX) {
            var NX = aX[hX];
            aX[hX] = aX[PX], aX[PX] = NX
          }
          var eX = nX[cX];
          nX[cX] = nX[cX - 1], nX[cX - 1] = eX
        }
    }
  },
  39843: XX => {
    XX.exports = function(XX, CX) {
      var fX = "abcdef".split("").concat(CX),
        aX = [];
      XX.indexOf("lo") >= 0 && aX.push("lo=e[k+n]");
      XX.indexOf("hi") >= 0 && aX.push("hi=e[k+o]");
      return fX.push(RX.replace("_", aX.join()).replace("$", XX)), Function.apply(void 0, fX)
    };
    var RX = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  39826: XX => {
    XX.exports = function(XX, fX) {
      fX <= 4 * RX ? CX(0, fX - 1, XX) : LX(0, fX - 1, XX)
    };
    var RX = 32;

    function CX(XX, RX, CX) {
      for (var fX = 2 * (XX + 1), aX = XX + 1; aX <= RX; ++aX) {
        for (var nX = CX[fX++], AX = CX[fX++], oX = aX, iX = fX - 2; oX-- > XX;) {
          var LX = CX[iX - 2],
            cX = CX[iX - 1];
          if (LX < nX) break;
          if (LX === nX && cX < AX) break;
          CX[iX] = LX, CX[iX + 1] = cX, iX -= 2
        }
        CX[iX] = nX, CX[iX + 1] = AX
      }
    }

    function fX(XX, RX, CX) {
      RX *= 2;
      var fX = CX[XX *= 2],
        aX = CX[XX + 1];
      CX[XX] = CX[RX], CX[XX + 1] = CX[RX + 1], CX[RX] = fX, CX[RX + 1] = aX
    }

    function aX(XX, RX, CX) {
      RX *= 2, CX[XX *= 2] = CX[RX], CX[XX + 1] = CX[RX + 1]
    }

    function nX(XX, RX, CX, fX) {
      RX *= 2, CX *= 2;
      var aX = fX[XX *= 2],
        nX = fX[XX + 1];
      fX[XX] = fX[RX], fX[XX + 1] = fX[RX + 1], fX[RX] = fX[CX], fX[RX + 1] = fX[CX + 1], fX[CX] = aX, fX[CX + 1] = nX
    }

    function AX(XX, RX, CX, fX, aX) {
      RX *= 2, aX[XX *= 2] = aX[RX], aX[RX] = CX, aX[XX + 1] = aX[RX + 1], aX[RX + 1] = fX
    }

    function oX(XX, RX, CX) {
      RX *= 2;
      var fX = CX[XX *= 2],
        aX = CX[RX];
      return !(fX < aX) && (fX !== aX || CX[XX + 1] > CX[RX + 1])
    }

    function iX(XX, RX, CX, fX) {
      var aX = fX[XX *= 2];
      return aX < RX || aX === RX && fX[XX + 1] < CX
    }

    function LX(XX, cX, dX) {
      var hX = (cX - XX + 1) / 6 | 0,
        PX = XX + hX,
        GX = cX - hX,
        NX = XX + cX >> 1,
        eX = NX - hX,
        bX = NX + hX,
        QX = PX,
        TX = eX,
        uX = NX,
        jX = bX,
        SX = GX,
        zX = XX + 1,
        WX = cX - 1,
        ZX = 0;
      oX(QX, TX, dX) && (ZX = QX, QX = TX, TX = ZX), oX(jX, SX, dX) && (ZX = jX, jX = SX, SX = ZX), oX(QX, uX, dX) && (ZX = QX, QX = uX, uX = ZX), oX(TX, uX, dX) && (ZX = TX, TX = uX, uX = ZX), oX(QX, jX, dX) && (ZX = QX, QX = jX, jX = ZX), oX(uX, jX, dX) && (ZX = uX, uX = jX, jX = ZX), oX(TX, SX, dX) && (ZX = TX, TX = SX, SX = ZX), oX(TX, uX, dX) && (ZX = TX, TX = uX, uX = ZX), oX(jX, SX, dX) && (ZX = jX, jX = SX, SX = ZX);
      for (var JX = dX[2 * TX], pX = dX[2 * TX + 1], BX = dX[2 * jX], VX = dX[2 * jX + 1], MX = 2 * QX, UX = 2 * uX, FX = 2 * SX, xX = 2 * PX, yX = 2 * NX, kX = 2 * GX, mX = 0; mX < 2; ++mX) {
        var vX = dX[MX + mX],
          KX = dX[UX + mX],
          qX = dX[FX + mX];
        dX[xX + mX] = vX, dX[yX + mX] = KX, dX[kX + mX] = qX
      }
      aX(eX, XX, dX), aX(bX, cX, dX);
      for (var lX = zX; lX <= WX; ++lX)
        if (iX(lX, JX, pX, dX)) lX !== zX && fX(lX, zX, dX), ++zX;
        else if (!iX(lX, BX, VX, dX))
        for (;;) {
          if (iX(WX, BX, VX, dX)) {
            iX(WX, JX, pX, dX) ? (nX(lX, zX, WX, dX), ++zX, --WX) : (fX(lX, WX, dX), --WX);
            break
          }
          if (--WX < lX) break
        }
      AX(XX, zX - 1, JX, pX, dX), AX(cX, WX + 1, BX, VX, dX), zX - 2 - XX <= RX ? CX(XX, zX - 2, dX) : LX(XX, zX - 2, dX), cX - (WX + 2) <= RX ? CX(WX + 2, cX, dX) : LX(WX + 2, cX, dX), WX - zX <= RX ? CX(zX, WX, dX) : LX(zX, WX, dX)
    }
  },
  39818: (XX, RX, CX) => {
    XX.exports = {
      init: function(XX) {
        var RX = aX.nextPow2(XX);
        iX.length < RX && (fX.free(iX), iX = fX.mallocInt32(RX));
        LX.length < RX && (fX.free(LX), LX = fX.mallocInt32(RX));
        cX.length < RX && (fX.free(cX), cX = fX.mallocInt32(RX));
        dX.length < RX && (fX.free(dX), dX = fX.mallocInt32(RX));
        hX.length < RX && (fX.free(hX), hX = fX.mallocInt32(RX));
        PX.length < RX && (fX.free(PX), PX = fX.mallocInt32(RX));
        var CX = 8 * RX;
        GX.length < CX && (fX.free(GX), GX = fX.mallocDouble(CX))
      },
      sweepBipartite: function(XX, RX, CX, fX, aX, oX, hX, PX, bX, QX) {
        for (var TX = 0, uX = 2 * XX, jX = XX - 1, SX = uX - 1, zX = CX; zX < fX; ++zX) {
          var WX = oX[zX],
            ZX = uX * zX;
          GX[TX++] = aX[ZX + jX], GX[TX++] = -(WX + 1), GX[TX++] = aX[ZX + SX], GX[TX++] = WX
        }
        for (zX = hX; zX < PX; ++zX) {
          WX = QX[zX] + AX;
          var JX = uX * zX;
          GX[TX++] = bX[JX + jX], GX[TX++] = -WX, GX[TX++] = bX[JX + SX], GX[TX++] = WX
        }
        var pX = TX >>> 1;
        nX(GX, pX);
        var BX = 0,
          VX = 0;
        for (zX = 0; zX < pX; ++zX) {
          var MX = 0 | GX[2 * zX + 1];
          if (MX >= AX) NX(cX, dX, VX--, MX = MX - AX | 0);
          else if (MX >= 0) NX(iX, LX, BX--, MX);
          else if (MX <= -AX) {
            MX = -MX - AX | 0;
            for (var UX = 0; UX < BX; ++UX) {
              if (void 0 !== (FX = RX(iX[UX], MX))) return FX
            }
            eX(cX, dX, VX++, MX)
          } else {
            MX = -MX - 1 | 0;
            for (UX = 0; UX < VX; ++UX) {
              var FX;
              if (void 0 !== (FX = RX(MX, cX[UX]))) return FX
            }
            eX(iX, LX, BX++, MX)
          }
        }
      },
      sweepComplete: function(XX, RX, CX, fX, aX, AX, oX, bX, QX, TX) {
        for (var uX = 0, jX = 2 * XX, SX = XX - 1, zX = jX - 1, WX = CX; WX < fX; ++WX) {
          var ZX = AX[WX] + 1 << 1,
            JX = jX * WX;
          GX[uX++] = aX[JX + SX], GX[uX++] = -ZX, GX[uX++] = aX[JX + zX], GX[uX++] = ZX
        }
        for (WX = oX; WX < bX; ++WX) {
          ZX = TX[WX] + 1 << 1;
          var pX = jX * WX;
          GX[uX++] = QX[pX + SX], GX[uX++] = 1 | -ZX, GX[uX++] = QX[pX + zX], GX[uX++] = 1 | ZX
        }
        var BX = uX >>> 1;
        nX(GX, BX);
        var VX = 0,
          MX = 0,
          UX = 0;
        for (WX = 0; WX < BX; ++WX) {
          var FX = 0 | GX[2 * WX + 1],
            xX = 1 & FX;
          if (WX < BX - 1 && FX >> 1 === GX[2 * WX + 3] >> 1 && (xX = 2, WX += 1), FX < 0) {
            for (var yX = -(FX >> 1) - 1, kX = 0; kX < UX; ++kX) {
              if (void 0 !== (mX = RX(hX[kX], yX))) return mX
            }
            if (0 !== xX)
              for (kX = 0; kX < VX; ++kX) {
                if (void 0 !== (mX = RX(iX[kX], yX))) return mX
              }
            if (1 !== xX)
              for (kX = 0; kX < MX; ++kX) {
                var mX;
                if (void 0 !== (mX = RX(cX[kX], yX))) return mX
              }
            0 === xX ? eX(iX, LX, VX++, yX) : 1 === xX ? eX(cX, dX, MX++, yX) : 2 === xX && eX(hX, PX, UX++, yX)
          } else {
            yX = (FX >> 1) - 1;
            0 === xX ? NX(iX, LX, VX--, yX) : 1 === xX ? NX(cX, dX, MX--, yX) : 2 === xX && NX(hX, PX, UX--, yX)
          }
        }
      },
      scanBipartite: function(XX, RX, CX, fX, aX, oX, cX, dX, hX, PX, bX, QX) {
        var TX = 0,
          uX = 2 * XX,
          jX = RX,
          SX = RX + XX,
          zX = 1,
          WX = 1;
        fX ? WX = AX : zX = AX;
        for (var ZX = aX; ZX < oX; ++ZX) {
          var JX = ZX + zX,
            pX = uX * ZX;
          GX[TX++] = cX[pX + jX], GX[TX++] = -JX, GX[TX++] = cX[pX + SX], GX[TX++] = JX
        }
        for (ZX = hX; ZX < PX; ++ZX) {
          JX = ZX + WX;
          var BX = uX * ZX;
          GX[TX++] = bX[BX + jX], GX[TX++] = -JX
        }
        var VX = TX >>> 1;
        nX(GX, VX);
        var MX = 0;
        for (ZX = 0; ZX < VX; ++ZX) {
          var UX = 0 | GX[2 * ZX + 1];
          if (UX < 0) {
            var FX = !1;
            if ((JX = -UX) >= AX ? (FX = !fX, JX -= AX) : (FX = !!fX, JX -= 1), FX) eX(iX, LX, MX++, JX);
            else {
              var xX = QX[JX],
                yX = uX * JX,
                kX = bX[yX + RX + 1],
                mX = bX[yX + RX + 1 + XX];
              XX: for (var vX = 0; vX < MX; ++vX) {
                var KX = iX[vX],
                  qX = uX * KX;
                if (!(mX < cX[qX + RX + 1] || cX[qX + RX + 1 + XX] < kX)) {
                  for (var lX = RX + 2; lX < XX; ++lX)
                    if (bX[yX + lX + XX] < cX[qX + lX] || cX[qX + lX + XX] < bX[yX + lX]) continue XX;
                  var YX, DX = dX[KX];
                  if (void 0 !== (YX = fX ? CX(xX, DX) : CX(DX, xX))) return YX
                }
              }
            }
          } else NX(iX, LX, MX--, UX - zX)
        }
      },
      scanComplete: function(XX, RX, CX, fX, aX, oX, LX, cX, dX, hX, PX) {
        for (var NX = 0, eX = 2 * XX, bX = RX, QX = RX + XX, TX = fX; TX < aX; ++TX) {
          var uX = TX + AX,
            jX = eX * TX;
          GX[NX++] = oX[jX + bX], GX[NX++] = -uX, GX[NX++] = oX[jX + QX], GX[NX++] = uX
        }
        for (TX = cX; TX < dX; ++TX) {
          uX = TX + 1;
          var SX = eX * TX;
          GX[NX++] = hX[SX + bX], GX[NX++] = -uX
        }
        var zX = NX >>> 1;
        nX(GX, zX);
        var WX = 0;
        for (TX = 0; TX < zX; ++TX) {
          var ZX = 0 | GX[2 * TX + 1];
          if (ZX < 0) {
            if ((uX = -ZX) >= AX) iX[WX++] = uX - AX;
            else {
              var JX = PX[uX -= 1],
                pX = eX * uX,
                BX = hX[pX + RX + 1],
                VX = hX[pX + RX + 1 + XX];
              XX: for (var MX = 0; MX < WX; ++MX) {
                var UX = iX[MX],
                  FX = LX[UX];
                if (FX === JX) break;
                var xX = eX * UX;
                if (!(VX < oX[xX + RX + 1] || oX[xX + RX + 1 + XX] < BX)) {
                  for (var yX = RX + 2; yX < XX; ++yX)
                    if (hX[pX + yX + XX] < oX[xX + yX] || oX[xX + yX + XX] < hX[pX + yX]) continue XX;
                  var kX = CX(FX, JX);
                  if (void 0 !== kX) return kX
                }
              }
            }
          } else {
            for (uX = ZX - AX, MX = WX - 1; MX >= 0; --MX)
              if (iX[MX] === uX) {
                for (yX = MX + 1; yX < WX; ++yX) iX[yX - 1] = iX[yX];
                break
              }-- WX
          }
        }
      }
    };
    var fX = CX(39803),
      aX = CX(39806),
      nX = CX(39826),
      AX = 1 << 28,
      oX = 1024,
      iX = fX.mallocInt32(oX),
      LX = fX.mallocInt32(oX),
      cX = fX.mallocInt32(oX),
      dX = fX.mallocInt32(oX),
      hX = fX.mallocInt32(oX),
      PX = fX.mallocInt32(oX),
      GX = fX.mallocDouble(8192);

    function NX(XX, RX, CX, fX) {
      var aX = RX[fX],
        nX = XX[CX - 1];
      XX[aX] = nX, RX[nX] = aX
    }

    function eX(XX, RX, CX, fX) {
      XX[CX] = fX, RX[fX] = CX
    }
  },
  39810: XX => {
    function RX(XX, CX, fX) {
      var aX = 0 | XX[fX];
      if (aX <= 0) return [];
      var nX, AX = new Array(aX);
      if (fX === XX.length - 1)
        for (nX = 0; nX < aX; ++nX) AX[nX] = CX;
      else
        for (nX = 0; nX < aX; ++nX) AX[nX] = RX(XX, CX, fX + 1);
      return AX
    }
    XX.exports = function(XX, CX) {
      switch ("undefined" === typeof CX && (CX = 0), typeof XX) {
        case "number":
          if (XX > 0) return function(XX, RX) {
            var CX, fX;
            for (CX = new Array(XX), fX = 0; fX < XX; ++fX) CX[fX] = RX;
            return CX
          }(0 | XX, CX);
          break;
        case "object":
          if ("number" === typeof XX.length) return RX(XX, CX, 0)
      }
      return []
    }
  },
  39767: (XX, RX, CX) => {
    XX.exports = function() {
      var XX = this;
      this.components = {}, this.comps = this.components;
      var RX = this.components,
        CX = 1,
        aX = {},
        nX = [],
        AX = [],
        oX = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function iX(XX, CX) {
        var fX = RX[CX],
          nX = aX[CX],
          AX = nX.hash[XX];
        AX && (nX.remove(XX), fX.hU && (fX.multi ? (AX.forEach((RX => {
          RX && fX.hU(XX, RX)
        })), AX.length = 0) : fX.hU(XX, AX)), oX.removals.push(nX), LX())
      }

      function LX() {
        oX.timeout || (oX.timeout = !0, setTimeout(cX, 1))
      }

      function cX() {
        oX.timeout = !1, dX()
      }

      function dX() {
        oX.multiComps.length && function(XX) {
          for (var RX = 0; RX < XX.length; RX++) {
            var {
              entID: CX,
              data: fX
            } = XX[RX], aX = fX.hash[CX];
            if (aX) {
              for (var nX = 0; nX < aX.length; nX++) aX[nX] || (aX.splice(nX, 1), nX--);
              0 === aX.length && (fX.remove(CX), oX.removals.push(fX))
            }
          }
          XX.length = 0
        }(oX.multiComps), oX.removals.length && function(XX) {
          for (var RX = 0; RX < XX.length; RX++) {
            XX[RX].flush()
          }
          XX.length = 0
        }(oX.removals)
      }
      this.xN = aX, this._systems = nX, this._renderSystems = AX, this.pI = function(RX) {
        var fX = CX++;
        return Array.isArray(RX) && RX.forEach((RX => XX.Uy(fX, RX))), fX
      }, this.deleteEntity = function(RX) {
        return Object.keys(aX).forEach((XX => {
          aX[XX].hash[RX] && iX(RX, XX)
        })), XX
      }, this.fCX = function(XX) {
        if (!XX) throw new Error("Missing component definition");
        var CX = XX.name;
        if (!CX) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof CX) throw new Error("Component name must be a string.");
        if ("" === CX) throw new Error("Component name must be a non-empty string.");
        if (aX[CX]) throw new Error(`Component ${CX} already exists.`);
        var oX = {};
        return oX.name = CX, oX.multi = !!XX.multi, oX.order = isNaN(XX.order) ? 99 : XX.order, oX.stateConstructor = XX.stateConstructor || null, oX.state = XX.state || {}, oX.dJ = XX.dJ || null, oX.hU = XX.hU || null, oX.system = XX.system || null, oX.GJ = XX.GJ || null, RX[CX] = oX, aX[CX] = new fX, aX[CX]._pendingMultiCleanup = !1, aX[CX]._multiCleanupIDs = oX.multi ? [] : null, oX.system && (nX.push(CX), nX.sort(((XX, CX) => RX[XX].order - RX[CX].order))), oX.GJ && (AX.push(CX), AX.sort(((XX, CX) => RX[XX].order - RX[CX].order))), CX
      }, this.overwriteComponent = function(XX, CX) {
        var fX = RX[XX];
        if (!fX) throw new Error(`Unknown component: ${XX}`);
        if (!CX) throw new Error("Missing component definition");
        if (fX.name !== CX.name) throw new Error("Overwriting component must use the same name property.");
        var oX = {};
        oX.name = XX, oX.multi = !!CX.multi, oX.order = isNaN(CX.order) ? 99 : CX.order, oX.state = CX.state || {}, oX.dJ = CX.dJ || null, oX.hU = CX.hU || null, oX.system = CX.system || null, oX.GJ = CX.GJ || null, RX[XX] = oX, aX[XX]._pendingMultiCleanup = !1, aX[XX]._multiCleanupIDs = oX.multi ? [] : null;
        var iX = nX.indexOf(XX);
        oX.system && iX < 0 && nX.push(XX), !oX.system && iX >= 0 && nX.splice(iX, 1), nX.sort(((XX, CX) => RX[XX].order - RX[CX].order));
        var LX = AX.indexOf(XX);
        oX.GJ && LX < 0 && AX.push(XX), !oX.GJ && LX >= 0 && AX.splice(LX, 1), AX.sort(((XX, CX) => RX[XX].order - RX[CX].order));
        var cX = oX.state;
        return this.Sy(XX).forEach((XX => {
          for (var RX in cX) RX in XX || (XX[RX] = cX[RX]);
          oX.dJ && oX.dJ(XX.Wy, XX)
        })), XX
      }, this.deleteComponent = function(CX) {
        var fX = aX[CX];
        if (!fX) throw new Error(`Unknown component: ${CX}`);
        fX.flush(), fX.list.forEach((XX => {
          XX && iX(XX.Wy || XX[0].Wy, CX)
        }));
        var oX = nX.indexOf(CX),
          LX = AX.indexOf(CX);
        return oX > -1 && nX.splice(oX, 1), LX > -1 && AX.splice(LX, 1), aX[CX].dispose(), delete aX[CX], delete RX[CX], XX
      }, this.Uy = function(XX, CX, fX) {
        var nX, AX = RX[CX],
          oX = aX[CX];
        if (!oX) throw new Error(`Unknown component: ${CX}.`);
        if (oX.hash[XX] && !AX.multi) throw new Error(`Entity ${XX} already has component: ${CX}.`);
        if (AX.stateConstructor) {
          if (!(nX = new AX.stateConstructor).hasOwnProperty("Wy")) throw new Error(`Component ${AX.name} stateConstructor type does not have property __id`);
          Object.assign(nX, AX.state, fX)
        } else nX = {
          Wy: XX,
          ...AX.state,
          ...fX
        };
        if (nX.Wy = XX, AX.multi) {
          var iX = oX.hash[XX];
          iX || (iX = [], oX.add(XX, iX)), iX.push(nX)
        } else oX.add(XX, nX);
        return AX.dJ && AX.dJ(XX, nX), this
      }, this.RRX = function(XX, RX) {
        var CX = aX[RX];
        if (!CX) throw new Error(`Unknown component: ${RX}.`);
        return !!CX.hash[XX]
      }, this.Fy = function(RX, CX) {
        if (!aX[CX]) throw new Error(`Unknown component: ${CX}.`);
        return iX(RX, CX), XX
      }, this.getState = function(XX, RX) {
        var CX = aX[RX];
        if (!CX) throw new Error(`Unknown component: ${RX}.`);
        return CX.hash[XX]
      }, this.Sy = function(XX) {
        var RX = aX[XX];
        if (!RX) throw new Error(`Unknown component: ${XX}.`);
        return dX(), RX.list
      }, this.kRX = function(XX) {
        if (!aX[XX]) throw new Error(`Unknown component: ${XX}.`);
        var RX = aX[XX].hash;
        return XX => RX[XX]
      }, this.YRX = function(XX) {
        if (!aX[XX]) throw new Error(`Unknown component: ${XX}.`);
        var RX = aX[XX].hash;
        return XX => !!RX[XX]
      }, this.Id = function(CX) {
        dX();
        for (var fX = 0; fX < nX.length; fX++) {
          var AX = nX[fX],
            oX = RX[AX],
            iX = aX[AX];
          oX.system(CX, iX.list), dX()
        }
        return XX
      }, this.render = function(CX) {
        dX();
        for (var fX = 0; fX < AX.length; fX++) {
          var nX = AX[fX],
            oX = RX[nX],
            iX = aX[nX];
          oX.GJ(CX, iX.list), dX()
        }
        return XX
      }, this.removeMultiComponent = function(CX, fX, nX) {
        var AX = RX[fX],
          iX = aX[fX];
        if (!iX) throw new Error(`Unknown component: ${fX}.`);
        if (!AX.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(XX, RX, CX, fX) {
          var aX = CX.hash[XX];
          if (aX) {
            var nX = aX[fX];
            nX && (aX[fX] = null, RX.hU && RX.hU(XX, nX), oX.multiComps.push({
              entID: XX,
              data: CX
            }), LX())
          }
        }(CX, AX, iX, nX), XX
      }
    };
    var fX = CX(39770)
  },
  39770: XX => {
    function RX(XX, RX) {
      var CX = XX._map[RX];
      if (delete XX.hash[RX], delete XX._map[RX], CX === XX.list.length - 1) XX.list.pop(), XX._idList.pop();
      else {
        var fX = XX.list.pop();
        XX.list[CX] = fX;
        var aX = XX._idList.pop();
        XX._idList[CX] = aX, XX._map[aX] = CX
      }
    }
    XX.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(XX, RX) {
        if ("number" === typeof this._map[XX]) {
          var CX = this._map[XX];
          this.hash[XX] = RX, this.list[CX] = RX, this._idList[CX] = XX
        } else this._map[XX] = this.list.length, this.hash[XX] = RX, this.list.push(RX), this._idList.push(XX)
      }
      remove(XX) {
        var RX = this._map[XX];
        this.hash[XX] = null, this.list[RX] = null, this._pendingRemovals.push(XX)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var XX = 0; XX < this._pendingRemovals.length; XX++) {
          var CX = this._pendingRemovals[XX];
          null === this.hash[CX] && RX(this, CX)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  39581: (XX, RX, CX) => {
    XX = CX.nmd(XX);
    var fX = "__lodash_hash_undefined__",
      aX = 9007199254740991,
      nX = "[object Arguments]",
      AX = "[object Boolean]",
      oX = "[object Date]",
      iX = "[object Function]",
      LX = "[object GeneratorFunction]",
      cX = "[object Map]",
      dX = "[object Number]",
      hX = "[object Object]",
      PX = "[object Promise]",
      GX = "[object RegExp]",
      NX = "[object Set]",
      eX = "[object String]",
      bX = "[object Symbol]",
      QX = "[object WeakMap]",
      TX = "[object ArrayBuffer]",
      uX = "[object DataView]",
      jX = "[object Float32Array]",
      SX = "[object Float64Array]",
      zX = "[object Int8Array]",
      WX = "[object Int16Array]",
      ZX = "[object Int32Array]",
      JX = "[object Uint8Array]",
      pX = "[object Uint8ClampedArray]",
      BX = "[object Uint16Array]",
      VX = "[object Uint32Array]",
      MX = /\w*$/,
      UX = /^\[object .+?Constructor\]$/,
      FX = /^(?:0|[1-9]\d*)$/,
      xX = {};
    xX[nX] = xX["[object Array]"] = xX[TX] = xX[uX] = xX[AX] = xX[oX] = xX[jX] = xX[SX] = xX[zX] = xX[WX] = xX[ZX] = xX[cX] = xX[dX] = xX[hX] = xX[GX] = xX[NX] = xX[eX] = xX[bX] = xX[JX] = xX[pX] = xX[BX] = xX[VX] = !0, xX["[object Error]"] = xX[iX] = xX[QX] = !1;
    var yX = "object" == typeof CX.g && CX.g && CX.g.Object === Object && CX.g,
      kX = "object" == typeof self && self && self.Object === Object && self,
      mX = yX || kX || Function("return this")(),
      vX = RX && !RX.nodeType && RX,
      KX = vX && XX && !XX.nodeType && XX,
      qX = KX && KX.exports === vX;

    function lX(XX, RX) {
      return XX.set(RX[0], RX[1]), XX
    }

    function YX(XX, RX) {
      return XX.add(RX), XX
    }

    function DX(XX, RX, CX, fX) {
      var aX = -1,
        nX = XX ? XX.length : 0;
      for (fX && nX && (CX = XX[++aX]); ++aX < nX;) CX = RX(CX, XX[aX], aX, XX);
      return CX
    }

    function IX(XX) {
      var RX = !1;
      if (null != XX && "function" != typeof XX.toString) try {
        RX = !!(XX + "")
      } catch (CX) {}
      return RX
    }

    function wX(XX) {
      var RX = -1,
        CX = Array(XX.size);
      return XX.forEach((function(XX, fX) {
        CX[++RX] = [fX, XX]
      })), CX
    }

    function HX(XX, RX) {
      return function(CX) {
        return XX(RX(CX))
      }
    }

    function sX(XX) {
      var RX = -1,
        CX = Array(XX.size);
      return XX.forEach((function(XX) {
        CX[++RX] = XX
      })), CX
    }
    var OX = Array.prototype,
      gX = Function.prototype,
      EX = Object.prototype,
      tX = mX["__core-js_shared__"],
      rX = function() {
        var XX = /[^.]+$/.exec(tX && tX.keys && tX.keys.IE_PROTO || "");
        return XX ? "Symbol(src)_1." + XX : ""
      }(),
      XR = gX.toString,
      RR = EX.hasOwnProperty,
      CR = EX.toString,
      fR = RegExp("^" + XR.call(RR).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      aR = qX ? mX.bd : void 0,
      nR = mX.Symbol,
      AR = mX.Uint8Array,
      oR = HX(Object.getPrototypeOf, Object),
      iR = Object.create,
      LR = EX.propertyIsEnumerable,
      cR = OX.splice,
      dR = Object.getOwnPropertySymbols,
      hR = aR ? aR.isBuffer : void 0,
      PR = HX(Object.keys, Object),
      GR = qR(mX, "DataView"),
      NR = qR(mX, "Map"),
      eR = qR(mX, "Promise"),
      bR = qR(mX, "Set"),
      QR = qR(mX, "WeakMap"),
      TR = qR(Object, "create"),
      uR = wR(GR),
      jR = wR(NR),
      SR = wR(eR),
      zR = wR(bR),
      WR = wR(QR),
      ZR = nR ? nR.prototype : void 0,
      JR = ZR ? ZR.valueOf : void 0;

    function pR(XX) {
      var RX = -1,
        CX = XX ? XX.length : 0;
      for (this.clear(); ++RX < CX;) {
        var fX = XX[RX];
        this.set(fX[0], fX[1])
      }
    }

    function BR(XX) {
      var RX = -1,
        CX = XX ? XX.length : 0;
      for (this.clear(); ++RX < CX;) {
        var fX = XX[RX];
        this.set(fX[0], fX[1])
      }
    }

    function VR(XX) {
      var RX = -1,
        CX = XX ? XX.length : 0;
      for (this.clear(); ++RX < CX;) {
        var fX = XX[RX];
        this.set(fX[0], fX[1])
      }
    }

    function MR(XX) {
      this.__data__ = new BR(XX)
    }

    function UR(XX, RX) {
      var CX = sR(XX) || function(XX) {
          return function(XX) {
            return function(XX) {
              return !!XX && "object" == typeof XX
            }(XX) && OR(XX)
          }(XX) && RR.call(XX, "callee") && (!LR.call(XX, "callee") || CR.call(XX) == nX)
        }(XX) ? function(XX, RX) {
          for (var CX = -1, fX = Array(XX); ++CX < XX;) fX[CX] = RX(CX);
          return fX
        }(XX.length, String) : [],
        fX = CX.length,
        aX = !!fX;
      for (var AX in XX) !RX && !RR.call(XX, AX) || aX && ("length" == AX || DR(AX, fX)) || CX.push(AX);
      return CX
    }

    function FR(XX, RX, CX) {
      var fX = XX[RX];
      RR.call(XX, RX) && HR(fX, CX) && (void 0 !== CX || RX in XX) || (XX[RX] = CX)
    }

    function xR(XX, RX) {
      for (var CX = XX.length; CX--;)
        if (HR(XX[CX][0], RX)) return CX;
      return -1
    }

    function yR(XX, RX, CX, fX, aX, PX, QX) {
      var UX;
      if (fX && (UX = PX ? fX(XX, aX, PX, QX) : fX(XX)), void 0 !== UX) return UX;
      if (!tR(XX)) return XX;
      var FX = sR(XX);
      if (FX) {
        if (UX = function(XX) {
            var RX = XX.length,
              CX = XX.constructor(RX);
            RX && "string" == typeof XX[0] && RR.call(XX, "index") && (CX.index = XX.index, CX.input = XX.input);
            return CX
          }(XX), !RX) return function(XX, RX) {
          var CX = -1,
            fX = XX.length;
          RX || (RX = Array(fX));
          for (; ++CX < fX;) RX[CX] = XX[CX];
          return RX
        }(XX, UX)
      } else {
        var yX = YR(XX),
          kX = yX == iX || yX == LX;
        if (gR(XX)) return function(XX, RX) {
          if (RX) return XX.slice();
          var CX = new XX.constructor(XX.length);
          return XX.copy(CX), CX
        }(XX, RX);
        if (yX == hX || yX == nX || kX && !PX) {
          if (IX(XX)) return PX ? XX : {};
          if (UX = function(XX) {
              return "function" != typeof XX.constructor || IR(XX) ? {} : (RX = oR(XX), tR(RX) ? iR(RX) : {});
              var RX
            }(kX ? {} : XX), !RX) return function(XX, RX) {
            return vR(XX, lR(XX), RX)
          }(XX, function(XX, RX) {
            return XX && vR(RX, rR(RX), XX)
          }(UX, XX))
        } else {
          if (!xX[yX]) return PX ? XX : {};
          UX = function(XX, RX, CX, fX) {
            var aX = XX.constructor;
            switch (RX) {
              case TX:
                return mR(XX);
              case AX:
              case oX:
                return new aX(+XX);
              case uX:
                return function(XX, RX) {
                  var CX = RX ? mR(XX.buffer) : XX.buffer;
                  return new XX.constructor(CX, XX.byteOffset, XX.byteLength)
                }(XX, fX);
              case jX:
              case SX:
              case zX:
              case WX:
              case ZX:
              case JX:
              case pX:
              case BX:
              case VX:
                return function(XX, RX) {
                  var CX = RX ? mR(XX.buffer) : XX.buffer;
                  return new XX.constructor(CX, XX.byteOffset, XX.length)
                }(XX, fX);
              case cX:
                return function(XX, RX, CX) {
                  var fX = RX ? CX(wX(XX), !0) : wX(XX);
                  return DX(fX, lX, new XX.constructor)
                }(XX, fX, CX);
              case dX:
              case eX:
                return new aX(XX);
              case GX:
                return function(XX) {
                  var RX = new XX.constructor(XX.source, MX.exec(XX));
                  return RX.lastIndex = XX.lastIndex, RX
                }(XX);
              case NX:
                return function(XX, RX, CX) {
                  var fX = RX ? CX(sX(XX), !0) : sX(XX);
                  return DX(fX, YX, new XX.constructor)
                }(XX, fX, CX);
              case bX:
                return nX = XX, JR ? Object(JR.call(nX)) : {}
            }
            var nX
          }(XX, yX, yR, RX)
        }
      }
      QX || (QX = new MR);
      var mX = QX.get(XX);
      if (mX) return mX;
      if (QX.set(XX, UX), !FX) var vX = CX ? function(XX) {
        return function(XX, RX, CX) {
          var fX = RX(XX);
          return sR(XX) ? fX : function(XX, RX) {
            for (var CX = -1, fX = RX.length, aX = XX.length; ++CX < fX;) XX[aX + CX] = RX[CX];
            return XX
          }(fX, CX(XX))
        }(XX, rR, lR)
      }(XX) : rR(XX);
      return function(XX, RX) {
        for (var CX = -1, fX = XX ? XX.length : 0; ++CX < fX && !1 !== RX(XX[CX], CX, XX););
      }(vX || XX, (function(aX, nX) {
        vX && (aX = XX[nX = aX]), FR(UX, nX, yR(aX, RX, CX, fX, nX, XX, QX))
      })), UX
    }

    function kR(XX) {
      return !(!tR(XX) || (RX = XX, rX && rX in RX)) && (ER(XX) || IX(XX) ? fR : UX).test(wR(XX));
      var RX
    }

    function mR(XX) {
      var RX = new XX.constructor(XX.byteLength);
      return new AR(RX).set(new AR(XX)), RX
    }

    function vR(XX, RX, CX, fX) {
      CX || (CX = {});
      for (var aX = -1, nX = RX.length; ++aX < nX;) {
        var AX = RX[aX],
          oX = fX ? fX(CX[AX], XX[AX], AX, CX, XX) : void 0;
        FR(CX, AX, void 0 === oX ? XX[AX] : oX)
      }
      return CX
    }

    function KR(XX, RX) {
      var CX = XX.__data__;
      return function(XX) {
        var RX = typeof XX;
        return "string" == RX || "number" == RX || "symbol" == RX || "boolean" == RX ? "__proto__" !== XX : null === XX
      }(RX) ? CX["string" == typeof RX ? "string" : "hash"] : CX.map
    }

    function qR(XX, RX) {
      var CX = function(XX, RX) {
        return null == XX ? void 0 : XX[RX]
      }(XX, RX);
      return kR(CX) ? CX : void 0
    }
    pR.prototype.clear = function() {
      this.__data__ = TR ? TR(null) : {}
    }, pR.prototype.delete = function(XX) {
      return this.has(XX) && delete this.__data__[XX]
    }, pR.prototype.get = function(XX) {
      var RX = this.__data__;
      if (TR) {
        var CX = RX[XX];
        return CX === fX ? void 0 : CX
      }
      return RR.call(RX, XX) ? RX[XX] : void 0
    }, pR.prototype.has = function(XX) {
      var RX = this.__data__;
      return TR ? void 0 !== RX[XX] : RR.call(RX, XX)
    }, pR.prototype.set = function(XX, RX) {
      return this.__data__[XX] = TR && void 0 === RX ? fX : RX, this
    }, BR.prototype.clear = function() {
      this.__data__ = []
    }, BR.prototype.delete = function(XX) {
      var RX = this.__data__,
        CX = xR(RX, XX);
      return !(CX < 0) && (CX == RX.length - 1 ? RX.pop() : cR.call(RX, CX, 1), !0)
    }, BR.prototype.get = function(XX) {
      var RX = this.__data__,
        CX = xR(RX, XX);
      return CX < 0 ? void 0 : RX[CX][1]
    }, BR.prototype.has = function(XX) {
      return xR(this.__data__, XX) > -1
    }, BR.prototype.set = function(XX, RX) {
      var CX = this.__data__,
        fX = xR(CX, XX);
      return fX < 0 ? CX.push([XX, RX]) : CX[fX][1] = RX, this
    }, VR.prototype.clear = function() {
      this.__data__ = {
        hash: new pR,
        map: new(NR || BR),
        string: new pR
      }
    }, VR.prototype.delete = function(XX) {
      return KR(this, XX).delete(XX)
    }, VR.prototype.get = function(XX) {
      return KR(this, XX).get(XX)
    }, VR.prototype.has = function(XX) {
      return KR(this, XX).has(XX)
    }, VR.prototype.set = function(XX, RX) {
      return KR(this, XX).set(XX, RX), this
    }, MR.prototype.clear = function() {
      this.__data__ = new BR
    }, MR.prototype.delete = function(XX) {
      return this.__data__.delete(XX)
    }, MR.prototype.get = function(XX) {
      return this.__data__.get(XX)
    }, MR.prototype.has = function(XX) {
      return this.__data__.has(XX)
    }, MR.prototype.set = function(XX, RX) {
      var CX = this.__data__;
      if (CX instanceof BR) {
        var fX = CX.__data__;
        if (!NR || fX.length < 199) return fX.push([XX, RX]), this;
        CX = this.__data__ = new VR(fX)
      }
      return CX.set(XX, RX), this
    };
    var lR = dR ? HX(dR, Object) : function() {
        return []
      },
      YR = function(XX) {
        return CR.call(XX)
      };

    function DR(XX, RX) {
      return !!(RX = null == RX ? aX : RX) && ("number" == typeof XX || FX.test(XX)) && XX > -1 && XX % 1 == 0 && XX < RX
    }

    function IR(XX) {
      var RX = XX && XX.constructor;
      return XX === ("function" == typeof RX && RX.prototype || EX)
    }

    function wR(XX) {
      if (null != XX) {
        try {
          return XR.call(XX)
        } catch (RX) {}
        try {
          return XX + ""
        } catch (RX) {}
      }
      return ""
    }

    function HR(XX, RX) {
      return XX === RX || XX !== XX && RX !== RX
    }(GR && YR(new GR(new ArrayBuffer(1))) != uX || NR && YR(new NR) != cX || eR && YR(eR.resolve()) != PX || bR && YR(new bR) != NX || QR && YR(new QR) != QX) && (YR = function(XX) {
      var RX = CR.call(XX),
        CX = RX == hX ? XX.constructor : void 0,
        fX = CX ? wR(CX) : void 0;
      if (fX) switch (fX) {
        case uR:
          return uX;
        case jR:
          return cX;
        case SR:
          return PX;
        case zR:
          return NX;
        case WR:
          return QX
      }
      return RX
    });
    var sR = Array.isArray;

    function OR(XX) {
      return null != XX && function(XX) {
        return "number" == typeof XX && XX > -1 && XX % 1 == 0 && XX <= aX
      }(XX.length) && !ER(XX)
    }
    var gR = hR || function() {
      return !1
    };

    function ER(XX) {
      var RX = tR(XX) ? CR.call(XX) : "";
      return RX == iX || RX == LX
    }

    function tR(XX) {
      var RX = typeof XX;
      return !!XX && ("object" == RX || "function" == RX)
    }

    function rR(XX) {
      return OR(XX) ? UR(XX) : function(XX) {
        if (!IR(XX)) return PR(XX);
        var RX = [];
        for (var CX in Object(XX)) RR.call(XX, CX) && "constructor" != CX && RX.push(CX);
        return RX
      }(XX)
    }
    XX.exports = function(XX) {
      return yR(XX, !0, !0)
    }
  },
  39951: XX => {
    function RX(XX, RX, CX) {
      for (var fX = XX.length, aX = -1 / 0, nX = 1 / 0, AX = 0; AX < fX; AX++) {
        var oX = (CX[0][AX] - XX[AX]) / RX[AX],
          iX = (CX[1][AX] - XX[AX]) / RX[AX];
        if (oX > iX) {
          var LX = oX;
          oX = iX, iX = LX
        }
        if (iX < aX || oX > nX) return 1 / 0;
        oX > aX && (aX = oX), iX < nX && (nX = iX)
      }
      return aX > nX ? 1 / 0 : aX
    }
    XX.exports = function(XX, CX, fX, aX) {
      var nX = RX(CX, fX, aX);
      if (nX === 1 / 0) XX = null;
      else {
        XX = XX || [];
        for (var AX = 0; AX < CX.length; AX++) XX[AX] = CX[AX] + fX[AX] * nX
      }
      return XX
    }, XX.exports.distance = RX
  },
  39226: (XX, RX, CX) => {
    var fX = CX(39234);

    function aX(XX) {
      for (var RX, CX, aX = 0, nX = XX.length, AX = 0; AX < XX.length;) {
        for (RX = XX[AX], CX = 0; AX < nX && XX[AX] === RX;) ++AX, ++CX;
        aX += fX.log2(CX) / 7 | 0, aX += fX.log2(RX >>> 0) / 7 | 0, aX += 2
      }
      return aX
    }
    RX.size = aX, RX.encode = function(XX, RX) {
      RX || (RX = new Uint8Array(aX(XX)));
      for (var CX, fX, nX = 0, AX = RX.length, oX = 0; oX < XX.length;) {
        for (CX = XX[oX], fX = 0; oX < XX.length && XX[oX] === CX;) ++oX, ++fX;
        for (; nX < AX && fX >= 128;) RX[nX++] = 128 + (127 & fX), fX >>>= 7;
        if (nX >= AX) throw new Error("RLE buffer overflow");
        for (RX[nX++] = fX, CX >>>= 0; nX < AX && CX >= 128;) RX[nX++] = 128 + (127 & CX), CX >>>= 7;
        if (nX >= AX) throw new Error("RLE buffer overflow");
        RX[nX++] = CX
      }
      return RX
    }, RX.decode = function(XX, RX) {
      for (var CX, fX, aX, nX, AX = RX.length, oX = XX.length, iX = 0, LX = 0; LX < oX;) {
        for (CX = 0, fX = 0; LX < oX && XX[LX] >= 128;) CX += (127 & XX[LX++]) << fX, fX += 7;
        if (CX += XX[LX++] << fX, LX >= oX) throw new Error("RLE buffer underrun");
        if (iX + CX > AX) throw new Error("Chunk buffer overflow");
        for (aX = 0, fX = 0; LX < oX && XX[LX] >= 128;) aX += (127 & XX[LX++]) << fX, fX += 7;
        if (LX >= oX) throw new Error("RLE buffer underrun");
        for (aX += XX[LX++] << fX, nX = 0; nX < CX; ++nX) RX[iX++] = aX
      }
      return RX
    }
  },
  39234: (XX, RX) => {
    function CX(XX) {
      var RX = 32;
      return (XX &= -XX) && RX--, 65535 & XX && (RX -= 16), 16711935 & XX && (RX -= 8), 252645135 & XX && (RX -= 4), 858993459 & XX && (RX -= 2), 1431655765 & XX && (RX -= 1), RX
    }
    RX.INT_BITS = 32, RX.INT_MAX = 2147483647, RX.INT_MIN = -1 << 31, RX.sign = function(XX) {
      return (XX > 0) - (XX < 0)
    }, RX.abs = function(XX) {
      var RX = XX >> 31;
      return (XX ^ RX) - RX
    }, RX.min = function(XX, RX) {
      return RX ^ (XX ^ RX) & -(XX < RX)
    }, RX.max = function(XX, RX) {
      return XX ^ (XX ^ RX) & -(XX < RX)
    }, RX.isPow2 = function(XX) {
      return !(XX & XX - 1) && !!XX
    }, RX.log2 = function(XX) {
      var RX, CX;
      return RX = (XX > 65535) << 4, RX |= CX = ((XX >>>= RX) > 255) << 3, RX |= CX = ((XX >>>= CX) > 15) << 2, (RX |= CX = ((XX >>>= CX) > 3) << 1) | (XX >>>= CX) >> 1
    }, RX.log10 = function(XX) {
      return XX >= 1e9 ? 9 : XX >= 1e8 ? 8 : XX >= 1e7 ? 7 : XX >= 1e6 ? 6 : XX >= 1e5 ? 5 : XX >= 1e4 ? 4 : XX >= 1e3 ? 3 : XX >= 100 ? 2 : XX >= 10 ? 1 : 0
    }, RX.popCount = function(XX) {
      return 16843009 * ((XX = (858993459 & (XX -= XX >>> 1 & 1431655765)) + (XX >>> 2 & 858993459)) + (XX >>> 4) & 252645135) >>> 24
    }, RX.countTrailingZeros = CX, RX.nextPow2 = function(XX) {
      return XX += 0 === XX, --XX, XX |= XX >>> 1, XX |= XX >>> 2, XX |= XX >>> 4, XX |= XX >>> 8, (XX |= XX >>> 16) + 1
    }, RX.prevPow2 = function(XX) {
      return XX |= XX >>> 1, XX |= XX >>> 2, XX |= XX >>> 4, XX |= XX >>> 8, (XX |= XX >>> 16) - (XX >>> 1)
    }, RX.parity = function(XX) {
      return XX ^= XX >>> 16, XX ^= XX >>> 8, XX ^= XX >>> 4, 27030 >>> (XX &= 15) & 1
    };
    var fX = new Array(256);
    ! function(XX) {
      for (var RX = 0; RX < 256; ++RX) {
        var CX = RX,
          fX = RX,
          aX = 7;
        for (CX >>>= 1; CX; CX >>>= 1) fX <<= 1, fX |= 1 & CX, --aX;
        XX[RX] = fX << aX & 255
      }
    }(fX), RX.reverse = function(XX) {
      return fX[255 & XX] << 24 | fX[XX >>> 8 & 255] << 16 | fX[XX >>> 16 & 255] << 8 | fX[XX >>> 24 & 255]
    }, RX.interleave2 = function(XX, RX) {
      return (XX = 1431655765 & ((XX = 858993459 & ((XX = 252645135 & ((XX = 16711935 & ((XX &= 65535) | XX << 8)) | XX << 4)) | XX << 2)) | XX << 1)) | (RX = 1431655765 & ((RX = 858993459 & ((RX = 252645135 & ((RX = 16711935 & ((RX &= 65535) | RX << 8)) | RX << 4)) | RX << 2)) | RX << 1)) << 1
    }, RX.deinterleave2 = function(XX, RX) {
      return (XX = 65535 & ((XX = 16711935 & ((XX = 252645135 & ((XX = 858993459 & ((XX = XX >>> RX & 1431655765) | XX >>> 1)) | XX >>> 2)) | XX >>> 4)) | XX >>> 16)) << 16 >> 16
    }, RX.interleave3 = function(XX, RX, CX) {
      return XX = 1227133513 & ((XX = 3272356035 & ((XX = 251719695 & ((XX = 4278190335 & ((XX &= 1023) | XX << 16)) | XX << 8)) | XX << 4)) | XX << 2), (XX |= (RX = 1227133513 & ((RX = 3272356035 & ((RX = 251719695 & ((RX = 4278190335 & ((RX &= 1023) | RX << 16)) | RX << 8)) | RX << 4)) | RX << 2)) << 1) | (CX = 1227133513 & ((CX = 3272356035 & ((CX = 251719695 & ((CX = 4278190335 & ((CX &= 1023) | CX << 16)) | CX << 8)) | CX << 4)) | CX << 2)) << 2
    }, RX.deinterleave3 = function(XX, RX) {
      return (XX = 1023 & ((XX = 4278190335 & ((XX = 251719695 & ((XX = 3272356035 & ((XX = XX >>> RX & 1227133513) | XX >>> 2)) | XX >>> 4)) | XX >>> 8)) | XX >>> 16)) << 22 >> 22
    }, RX.nextCombination = function(XX) {
      var RX = XX | XX - 1;
      return RX + 1 | (~RX & -~RX) - 1 >>> CX(XX) + 1
    }
  },
  38657: (XX, RX, CX) => {
    CX.d(RX, {
      Color3: () => fX.b,
      d: () => fX.d
    });
    var fX = CX(38664);
    (0, fX.h)()
  },
  39261: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    var fX = CX(39263);
    class aX {
      static GetPlanes(XX) {
        const RX = [];
        for (let CX = 0; CX < 6; CX++) RX.push(new fX.b(0, 0, 0, 0));
        return aX.GetPlanesToRef(XX, RX), RX
      }
      static GetNearPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[2], RX.normal.y = CX[7] + CX[6], RX.normal.z = CX[11] + CX[10], RX.d = CX[15] + CX[14], RX.normalize()
      }
      static GetFarPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[2], RX.normal.y = CX[7] - CX[6], RX.normal.z = CX[11] - CX[10], RX.d = CX[15] - CX[14], RX.normalize()
      }
      static GetLeftPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[0], RX.normal.y = CX[7] + CX[4], RX.normal.z = CX[11] + CX[8], RX.d = CX[15] + CX[12], RX.normalize()
      }
      static GetRightPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[0], RX.normal.y = CX[7] - CX[4], RX.normal.z = CX[11] - CX[8], RX.d = CX[15] - CX[12], RX.normalize()
      }
      static GetTopPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[1], RX.normal.y = CX[7] - CX[5], RX.normal.z = CX[11] - CX[9], RX.d = CX[15] - CX[13], RX.normalize()
      }
      static GetBottomPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[1], RX.normal.y = CX[7] + CX[5], RX.normal.z = CX[11] + CX[9], RX.d = CX[15] + CX[13], RX.normalize()
      }
      static GetPlanesToRef(XX, RX) {
        aX.GetNearPlaneToRef(XX, RX[0]), aX.GetFarPlaneToRef(XX, RX[1]), aX.GetLeftPlaneToRef(XX, RX[2]), aX.GetRightPlaneToRef(XX, RX[3]), aX.GetTopPlaneToRef(XX, RX[4]), aX.GetBottomPlaneToRef(XX, RX[5])
      }
      static IsPointInFrustum(XX, RX) {
        for (let CX = 0; CX < 6; CX++)
          if (RX[CX].dotCoordinate(XX) < 0) return !1;
        return !0
      }
    }
  },
  39263: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    var fX = CX(38547);
    class aX {
      constructor(XX, RX, CX, aX) {
        this.normal = new fX.r(XX, RX, CX), this.d = aX
      }
      CaX() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aX(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let XX = this.normal.getHashCode();
        return XX = 397 * XX ^ this.d, XX
      }
      normalize() {
        const XX = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let RX = 0;
        return 0 !== XX && (RX = 1 / XX), this.normal.x *= RX, this.normal.y *= RX, this.normal.z *= RX, this.d *= RX, this
      }
      transform(XX) {
        const RX = aX._TmpMatrix;
        XX.invertToRef(RX);
        const CX = RX.m,
          fX = this.normal.x,
          nX = this.normal.y,
          AX = this.normal.z,
          oX = this.d,
          iX = fX * CX[0] + nX * CX[1] + AX * CX[2] + oX * CX[3],
          LX = fX * CX[4] + nX * CX[5] + AX * CX[6] + oX * CX[7],
          cX = fX * CX[8] + nX * CX[9] + AX * CX[10] + oX * CX[11],
          dX = fX * CX[12] + nX * CX[13] + AX * CX[14] + oX * CX[15];
        return new aX(iX, LX, cX, dX)
      }
      dotCoordinate(XX) {
        return this.normal.x * XX.x + this.normal.y * XX.y + this.normal.z * XX.z + this.d
      }
      copyFromPoints(XX, RX, CX) {
        const fX = RX.x - XX.x,
          aX = RX.y - XX.y,
          nX = RX.z - XX.z,
          AX = CX.x - XX.x,
          oX = CX.y - XX.y,
          iX = CX.z - XX.z,
          LX = aX * iX - nX * oX,
          cX = nX * AX - fX * iX,
          dX = fX * oX - aX * AX,
          hX = Math.sqrt(LX * LX + cX * cX + dX * dX);
        let PX;
        return PX = 0 !== hX ? 1 / hX : 0, this.normal.x = LX * PX, this.normal.y = cX * PX, this.normal.z = dX * PX, this.d = -(this.normal.x * XX.x + this.normal.y * XX.y + this.normal.z * XX.z), this
      }
      isFrontFacingTo(XX, RX) {
        return fX.r.Dot(this.normal, XX) <= RX
      }
      signedDistanceTo(XX) {
        return fX.r.Dot(XX, this.normal) + this.d
      }
      static FromArray(XX) {
        return new aX(XX[0], XX[1], XX[2], XX[3])
      }
      static FromPoints(XX, RX, CX) {
        const fX = new aX(0, 0, 0, 0);
        return fX.copyFromPoints(XX, RX, CX), fX
      }
      static FromPositionAndNormal(XX, RX) {
        const CX = new aX(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(XX, RX, CX)
      }
      static FromPositionAndNormalToRef(XX, RX, CX) {
        return CX.normal.YV(RX), CX.normal.normalize(), CX.d = -XX.dot(CX.normal), CX
      }
      static SignedDistanceToPlaneFromPositionAndNormal(XX, RX, CX) {
        const aX = -(RX.x * XX.x + RX.y * XX.y + RX.z * XX.z);
        return fX.r.Dot(CX, RX) + aX
      }
    }
    aX._TmpMatrix = fX.b.Identity()
  },
  38542: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      Matrix: () => fX.b,
      Quaternion: () => fX.f,
      RegisterMathVector: () => fX.j,
      TmpVectors: () => fX.m,
      Vector2: () => fX.n,
      tG: () => fX.r,
      Vector4: () => fX.t
    });
    var fX = CX(38547);
    (0, fX.j)()
  },
  39618: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    class fX {
      constructor(XX, RX, CX, fX) {
        this.x = XX, this.y = RX, this.width = CX, this.height = fX
      }
      toGlobal(XX, RX) {
        return new fX(this.x * XX, this.y * RX, this.width * XX, this.height * RX)
      }
      toGlobalToRef(XX, RX, CX) {
        return CX.x = this.x * XX, CX.y = this.y * RX, CX.width = this.width * XX, CX.height = this.height * RX, this
      }
      clone() {
        return new fX(this.x, this.y, this.width, this.height)
      }
    }
  },
  39424: (XX, RX, CX) => {
    function fX() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (XX => {
        const RX = 16 * Math.random() | 0;
        return ("x" === XX ? RX : 3 & RX | 8).toString(16)
      }))
    }
    CX.d(RX, {
      e: () => fX
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);