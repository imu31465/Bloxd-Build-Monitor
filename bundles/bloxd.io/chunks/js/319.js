/*! For license information please see v5qzeo.319.f687caf4.chunk.js.LICENSE.txt */
export const id = 319;
export const ids = [319];
export const modules = {
  44575: YY => {
    YY.exports = function(YY) {
      return null != YY && null != YY.constructor && "function" === typeof YY.constructor.isBuffer && YY.constructor.isBuffer(YY)
    }
  },
  44560: (YY, QY, bY) => {
    var lY = bY(44566),
      HY = bY(44572),
      vY = bY(44575);
    bY.g.__TYPEDARRAY_POOL || (bY.g.__TYPEDARRAY_POOL = {
      UINT8: HY([32, 0]),
      UINT16: HY([32, 0]),
      UINT32: HY([32, 0]),
      INT8: HY([32, 0]),
      INT16: HY([32, 0]),
      INT32: HY([32, 0]),
      FLOAT: HY([32, 0]),
      DOUBLE: HY([32, 0]),
      DATA: HY([32, 0]),
      UINT8C: HY([32, 0]),
      BUFFER: HY([32, 0])
    });
    var qY = "undefined" !== typeof Uint8ClampedArray,
      BY = bY.g.__TYPEDARRAY_POOL;
    BY.UINT8C || (BY.UINT8C = HY([32, 0])), BY.BUFFER || (BY.BUFFER = HY([32, 0]));
    var VY = BY.DATA,
      yY = BY.BUFFER;

    function pY(YY) {
      if (YY) {
        var QY = YY.length || YY.byteLength,
          bY = lY.log2(QY);
        VY[bY].push(YY)
      }
    }

    function ZY(YY) {
      YY = lY.nextPow2(YY);
      var QY = lY.log2(YY),
        bY = VY[QY];
      return bY.length > 0 ? bY.pop() : new ArrayBuffer(YY)
    }

    function fY(YY) {
      return new Uint8Array(ZY(YY), 0, YY)
    }

    function CY(YY) {
      return new Uint16Array(ZY(2 * YY), 0, YY)
    }

    function oY(YY) {
      return new Uint32Array(ZY(4 * YY), 0, YY)
    }

    function FY(YY) {
      return new Int8Array(ZY(YY), 0, YY)
    }

    function xY(YY) {
      return new Int16Array(ZY(2 * YY), 0, YY)
    }

    function KY(YY) {
      return new Int32Array(ZY(4 * YY), 0, YY)
    }

    function eY(YY) {
      return new Float32Array(ZY(4 * YY), 0, YY)
    }

    function DY(YY) {
      return new Float64Array(ZY(8 * YY), 0, YY)
    }

    function GY(YY) {
      return qY ? new Uint8ClampedArray(ZY(YY), 0, YY) : fY(YY)
    }

    function AY(YY) {
      return new DataView(ZY(YY), 0, YY)
    }
    QY.free = function(YY) {
      if (vY(YY)) yY[lY.log2(YY.length)].push(YY);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(YY) && (YY = YY.buffer), !YY) return;
        var QY = YY.length || YY.byteLength,
          bY = 0 | lY.log2(QY);
        VY[bY].push(YY)
      }
    }, QY.freeUint8 = QY.freeUint16 = QY.freeUint32 = QY.freeInt8 = QY.freeInt16 = QY.freeInt32 = QY.freeFloat32 = QY.freeFloat = QY.freeFloat64 = QY.freeDouble = QY.freeUint8Clamped = QY.freeDataView = function(YY) {
      pY(YY.buffer)
    }, QY.freeArrayBuffer = pY, QY.freeBuffer = function(YY) {
      yY[lY.log2(YY.length)].push(YY)
    }, QY.malloc = function(YY, QY) {
      if (void 0 === QY || "arraybuffer" === QY) return ZY(YY);
      switch (QY) {
        case "uint8":
          return fY(YY);
        case "uint16":
          return CY(YY);
        case "uint32":
          return oY(YY);
        case "int8":
          return FY(YY);
        case "int16":
          return xY(YY);
        case "int32":
          return KY(YY);
        case "float":
        case "float32":
          return eY(YY);
        case "double":
        case "float64":
          return DY(YY);
        case "uint8_clamped":
          return GY(YY);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return AY(YY);
        default:
          return null
      }
      return null
    }, QY.mallocArrayBuffer = ZY, QY.mallocUint8 = fY, QY.mallocUint16 = CY, QY.mallocUint32 = oY, QY.mallocInt8 = FY, QY.mallocInt16 = xY, QY.mallocInt32 = KY, QY.mallocFloat32 = QY.mallocFloat = eY, QY.mallocFloat64 = QY.mallocDouble = DY, QY.mallocUint8Clamped = GY, QY.mallocDataView = AY, QY.clearCache = function() {
      for (var YY = 0; YY < 32; ++YY) BY.UINT8[YY].length = 0, BY.UINT16[YY].length = 0, BY.UINT32[YY].length = 0, BY.INT8[YY].length = 0, BY.INT16[YY].length = 0, BY.INT32[YY].length = 0, BY.FLOAT[YY].length = 0, BY.DOUBLE[YY].length = 0, BY.UINT8C[YY].length = 0, VY[YY].length = 0, yY[YY].length = 0
    }
  },
  44566: (YY, QY) => {
    function bY(YY) {
      var QY = 32;
      return (YY &= -YY) && QY--, 65535 & YY && (QY -= 16), 16711935 & YY && (QY -= 8), 252645135 & YY && (QY -= 4), 858993459 & YY && (QY -= 2), 1431655765 & YY && (QY -= 1), QY
    }
    QY.INT_BITS = 32, QY.INT_MAX = 2147483647, QY.INT_MIN = -1 << 31, QY.sign = function(YY) {
      return (YY > 0) - (YY < 0)
    }, QY.abs = function(YY) {
      var QY = YY >> 31;
      return (YY ^ QY) - QY
    }, QY.min = function(YY, QY) {
      return QY ^ (YY ^ QY) & -(YY < QY)
    }, QY.max = function(YY, QY) {
      return YY ^ (YY ^ QY) & -(YY < QY)
    }, QY.isPow2 = function(YY) {
      return !(YY & YY - 1) && !!YY
    }, QY.log2 = function(YY) {
      var QY, bY;
      return QY = (YY > 65535) << 4, QY |= bY = ((YY >>>= QY) > 255) << 3, QY |= bY = ((YY >>>= bY) > 15) << 2, (QY |= bY = ((YY >>>= bY) > 3) << 1) | (YY >>>= bY) >> 1
    }, QY.log10 = function(YY) {
      return YY >= 1e9 ? 9 : YY >= 1e8 ? 8 : YY >= 1e7 ? 7 : YY >= 1e6 ? 6 : YY >= 1e5 ? 5 : YY >= 1e4 ? 4 : YY >= 1e3 ? 3 : YY >= 100 ? 2 : YY >= 10 ? 1 : 0
    }, QY.popCount = function(YY) {
      return 16843009 * ((YY = (858993459 & (YY -= YY >>> 1 & 1431655765)) + (YY >>> 2 & 858993459)) + (YY >>> 4) & 252645135) >>> 24
    }, QY.countTrailingZeros = bY, QY.nextPow2 = function(YY) {
      return YY += 0 === YY, --YY, YY |= YY >>> 1, YY |= YY >>> 2, YY |= YY >>> 4, YY |= YY >>> 8, (YY |= YY >>> 16) + 1
    }, QY.prevPow2 = function(YY) {
      return YY |= YY >>> 1, YY |= YY >>> 2, YY |= YY >>> 4, YY |= YY >>> 8, (YY |= YY >>> 16) - (YY >>> 1)
    }, QY.parity = function(YY) {
      return YY ^= YY >>> 16, YY ^= YY >>> 8, YY ^= YY >>> 4, 27030 >>> (YY &= 15) & 1
    };
    var lY = new Array(256);
    ! function(YY) {
      for (var QY = 0; QY < 256; ++QY) {
        var bY = QY,
          lY = QY,
          HY = 7;
        for (bY >>>= 1; bY; bY >>>= 1) lY <<= 1, lY |= 1 & bY, --HY;
        YY[QY] = lY << HY & 255
      }
    }(lY), QY.reverse = function(YY) {
      return lY[255 & YY] << 24 | lY[YY >>> 8 & 255] << 16 | lY[YY >>> 16 & 255] << 8 | lY[YY >>> 24 & 255]
    }, QY.interleave2 = function(YY, QY) {
      return (YY = 1431655765 & ((YY = 858993459 & ((YY = 252645135 & ((YY = 16711935 & ((YY &= 65535) | YY << 8)) | YY << 4)) | YY << 2)) | YY << 1)) | (QY = 1431655765 & ((QY = 858993459 & ((QY = 252645135 & ((QY = 16711935 & ((QY &= 65535) | QY << 8)) | QY << 4)) | QY << 2)) | QY << 1)) << 1
    }, QY.deinterleave2 = function(YY, QY) {
      return (YY = 65535 & ((YY = 16711935 & ((YY = 252645135 & ((YY = 858993459 & ((YY = YY >>> QY & 1431655765) | YY >>> 1)) | YY >>> 2)) | YY >>> 4)) | YY >>> 16)) << 16 >> 16
    }, QY.interleave3 = function(YY, QY, bY) {
      return YY = 1227133513 & ((YY = 3272356035 & ((YY = 251719695 & ((YY = 4278190335 & ((YY &= 1023) | YY << 16)) | YY << 8)) | YY << 4)) | YY << 2), (YY |= (QY = 1227133513 & ((QY = 3272356035 & ((QY = 251719695 & ((QY = 4278190335 & ((QY &= 1023) | QY << 16)) | QY << 8)) | QY << 4)) | QY << 2)) << 1) | (bY = 1227133513 & ((bY = 3272356035 & ((bY = 251719695 & ((bY = 4278190335 & ((bY &= 1023) | bY << 16)) | bY << 8)) | bY << 4)) | bY << 2)) << 2
    }, QY.deinterleave3 = function(YY, QY) {
      return (YY = 1023 & ((YY = 4278190335 & ((YY = 251719695 & ((YY = 3272356035 & ((YY = YY >>> QY & 1227133513) | YY >>> 2)) | YY >>> 4)) | YY >>> 8)) | YY >>> 16)) << 22 >> 22
    }, QY.nextCombination = function(YY) {
      var QY = YY | YY - 1;
      return QY + 1 | (~QY & -~QY) - 1 >>> bY(YY) + 1
    }
  },
  44553: (YY, QY, bY) => {
    YY.exports = function(YY, QY, bY) {
      switch (arguments.length) {
        case 1:
          return lY = [], yY(HY = YY, HY, pY, !0), lY;
        case 2:
          return "function" === typeof QY ? yY(YY, YY, QY, !0) : function(YY, QY) {
            return lY = [], yY(YY, QY, pY, !1), lY
          }(YY, QY);
        case 3:
          return yY(YY, QY, bY, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var HY
    };
    var lY, HY = bY(44560),
      vY = bY(44579),
      qY = bY(44589);

    function BY(YY, QY) {
      for (var bY = 0; bY < YY; ++bY)
        if (!(QY[bY] <= QY[bY + YY])) return !0;
      return !1
    }

    function VY(YY, QY, bY, lY) {
      for (var HY = 0, vY = 0, qY = 0, VY = YY.length; qY < VY; ++qY) {
        var yY = YY[qY];
        if (!BY(QY, yY)) {
          for (var pY = 0; pY < 2 * QY; ++pY) bY[HY++] = yY[pY];
          lY[vY++] = qY
        }
      }
      return vY
    }

    function yY(YY, QY, bY, lY) {
      var BY = YY.length,
        yY = QY.length;
      if (!(BY <= 0 || yY <= 0)) {
        var pY = YY[0].length >>> 1;
        if (!(pY <= 0)) {
          var ZY, fY = HY.mallocDouble(2 * pY * BY),
            CY = HY.mallocInt32(BY);
          if ((BY = VY(YY, pY, fY, CY)) > 0) {
            if (1 === pY && lY) vY.init(BY), ZY = vY.sweepComplete(pY, bY, 0, BY, fY, CY, 0, BY, fY, CY);
            else {
              var oY = HY.mallocDouble(2 * pY * yY),
                FY = HY.mallocInt32(yY);
              (yY = VY(QY, pY, oY, FY)) > 0 && (vY.init(BY + yY), ZY = 1 === pY ? vY.sweepBipartite(pY, bY, 0, BY, fY, CY, 0, yY, oY, FY) : qY(pY, bY, lY, BY, fY, CY, yY, oY, FY), HY.free(oY), HY.free(FY))
            }
            HY.free(fY), HY.free(CY)
          }
          return ZY
        }
      }
    }

    function pY(YY, QY) {
      lY.push([YY, QY])
    }
  },
  44592: (YY, QY) => {
    var bY = "d",
      lY = "ax",
      HY = "fp",
      vY = "es",
      qY = "rs",
      BY = "re",
      VY = "rb",
      yY = "bs",
      pY = "be",
      ZY = "bb",
      fY = [bY, lY, "vv", qY, BY, VY, "ri", yY, pY, ZY, "bi"];

    function CY(YY) {
      var QY = "bruteForce" + (YY ? "Full" : "Partial"),
        lY = [],
        qY = fY.slice();
      YY || qY.splice(3, 0, HY);
      var BY = ["function " + QY + "(" + qY.join() + "){"];

      function VY(QY, HY) {
        var qY = function(YY, QY, lY) {
          var HY = "bruteForce" + (YY ? "Red" : "Blue") + (QY ? "Flip" : "") + (lY ? "Full" : ""),
            qY = ["function ", HY, "(", fY.join(), "){", "var ", vY, "=2*", bY, ";"],
            BY = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            VY = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (lY ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return YY ? qY.push(BY, "Q", ":", VY) : qY.push(VY, "Q", ":", BY), lY ? qY.push("if(y1<x0||x1<y0)continue;") : QY ? qY.push("if(y0<=x0||x1<y0)continue;") : qY.push("if(y0<x0||x1<y0)continue;"), qY.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), QY ? qY.push("yi,xi") : qY.push("xi,yi"), qY.push(");if(rv!==void 0)return rv;}}}"), {
            name: HY,
            code: qY.join("")
          }
        }(QY, HY, YY);
        lY.push(qY.code), BY.push("return " + qY.name + "(" + fY.join() + ");")
      }
      BY.push("if(re-rs>be-bs){"), YY ? (VY(!0, !1), BY.push("}else{"), VY(!1, !1)) : (BY.push("if(fp){"), VY(!0, !0), BY.push("}else{"), VY(!0, !1), BY.push("}}else{if(fp){"), VY(!1, !0), BY.push("}else{"), VY(!1, !1), BY.push("}")), BY.push("}}return " + QY);
      var yY = lY.join("") + BY.join("");
      return new Function(yY)()
    }
    QY.partial = CY(!1), QY.full = CY(!0)
  },
  44589: (YY, QY, bY) => {
    YY.exports = function(YY, QY, bY, vY, pY, cY, hY, wY, dY) {
      ! function(YY, QY) {
        var bY = 8 * HY.log2(QY + 1) * (YY + 1) | 0,
          vY = HY.nextPow2(GY * bY);
        LY.length < vY && (lY.free(LY), LY = lY.mallocInt32(vY));
        var qY = HY.nextPow2(AY * bY);
        mY.length < qY && (lY.free(mY), mY = lY.mallocDouble(qY))
      }(YY, vY + hY);
      var gY, zY = 0,
        iY = 2 * YY;
      PY(zY++, 0, 0, vY, 0, hY, bY ? 16 : 0, -1 / 0, 1 / 0), bY || PY(zY++, 0, 0, hY, 0, vY, 1, -1 / 0, 1 / 0);
      for (; zY > 0;) {
        var uY = (zY -= 1) * GY,
          OY = LY[uY],
          WY = LY[uY + 1],
          tY = LY[uY + 2],
          EY = LY[uY + 3],
          UY = LY[uY + 4],
          NY = LY[uY + 5],
          IY = zY * AY,
          sY = mY[IY],
          nY = mY[IY + 1],
          MY = 1 & NY,
          aY = !!(16 & NY),
          XY = pY,
          TY = cY,
          RY = wY,
          SY = dY;
        if (MY && (XY = wY, TY = dY, RY = pY, SY = cY), !(2 & NY && WY >= (tY = xY(YY, OY, WY, tY, XY, TY, nY))) && !(4 & NY && (WY = KY(YY, OY, WY, tY, XY, TY, sY)) >= tY)) {
          var JY = tY - WY,
            kY = UY - EY;
          if (aY) {
            if (YY * JY * (JY + kY) < CY) {
              if (void 0 !== (gY = VY.scanComplete(YY, OY, QY, WY, tY, XY, TY, EY, UY, RY, SY))) return gY;
              continue
            }
          } else {
            if (YY * Math.min(JY, kY) < ZY) {
              if (void 0 !== (gY = qY(YY, OY, QY, MY, WY, tY, XY, TY, EY, UY, RY, SY))) return gY;
              continue
            }
            if (YY * JY * kY < fY) {
              if (void 0 !== (gY = VY.scanBipartite(YY, OY, QY, MY, WY, tY, XY, TY, EY, UY, RY, SY))) return gY;
              continue
            }
          }
          var YQ = oY(YY, OY, WY, tY, XY, TY, sY, nY);
          if (WY < YQ)
            if (YY * (YQ - WY) < ZY) {
              if (void 0 !== (gY = BY(YY, OY + 1, QY, WY, YQ, XY, TY, EY, UY, RY, SY))) return gY
            } else if (OY === YY - 2) {
            if (void 0 !== (gY = MY ? VY.sweepBipartite(YY, QY, EY, UY, RY, SY, WY, YQ, XY, TY) : VY.sweepBipartite(YY, QY, WY, YQ, XY, TY, EY, UY, RY, SY))) return gY
          } else PY(zY++, OY + 1, WY, YQ, EY, UY, MY, -1 / 0, 1 / 0), PY(zY++, OY + 1, EY, UY, WY, YQ, 1 ^ MY, -1 / 0, 1 / 0);
          if (YQ < tY) {
            var QQ = yY(YY, OY, EY, UY, RY, SY),
              bQ = RY[iY * QQ + OY],
              lQ = FY(YY, OY, QQ, UY, RY, SY, bQ);
            if (lQ < UY && PY(zY++, OY, YQ, tY, lQ, UY, (4 | MY) + (aY ? 16 : 0), bQ, nY), EY < QQ && PY(zY++, OY, YQ, tY, EY, QQ, (2 | MY) + (aY ? 16 : 0), sY, bQ), QQ + 1 === lQ) {
              if (void 0 !== (gY = aY ? jY(YY, OY, QY, YQ, tY, XY, TY, QQ, RY, SY[QQ]) : rY(YY, OY, QY, MY, YQ, tY, XY, TY, QQ, RY, SY[QQ]))) return gY
            } else if (QQ < lQ) {
              var HQ;
              if (aY) {
                if (YQ < (HQ = eY(YY, OY, YQ, tY, XY, TY, bQ))) {
                  var vQ = FY(YY, OY, YQ, HQ, XY, TY, bQ);
                  if (OY === YY - 2) {
                    if (YQ < vQ && void 0 !== (gY = VY.sweepComplete(YY, QY, YQ, vQ, XY, TY, QQ, lQ, RY, SY))) return gY;
                    if (vQ < HQ && void 0 !== (gY = VY.sweepBipartite(YY, QY, vQ, HQ, XY, TY, QQ, lQ, RY, SY))) return gY
                  } else YQ < vQ && PY(zY++, OY + 1, YQ, vQ, QQ, lQ, 16, -1 / 0, 1 / 0), vQ < HQ && (PY(zY++, OY + 1, vQ, HQ, QQ, lQ, 0, -1 / 0, 1 / 0), PY(zY++, OY + 1, QQ, lQ, vQ, HQ, 1, -1 / 0, 1 / 0))
                }
              } else YQ < (HQ = MY ? DY(YY, OY, YQ, tY, XY, TY, bQ) : eY(YY, OY, YQ, tY, XY, TY, bQ)) && (OY === YY - 2 ? gY = MY ? VY.sweepBipartite(YY, QY, QQ, lQ, RY, SY, YQ, HQ, XY, TY) : VY.sweepBipartite(YY, QY, YQ, HQ, XY, TY, QQ, lQ, RY, SY) : (PY(zY++, OY + 1, YQ, HQ, QQ, lQ, MY, -1 / 0, 1 / 0), PY(zY++, OY + 1, QQ, lQ, YQ, HQ, 1 ^ MY, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var lY = bY(44560),
      HY = bY(44566),
      vY = bY(44592),
      qY = vY.partial,
      BY = vY.full,
      VY = bY(44579),
      yY = bY(44599),
      pY = bY(44603),
      ZY = 128,
      fY = 1 << 22,
      CY = 1 << 22,
      oY = pY("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      FY = pY("lo===p0", ["p0"]),
      xY = pY("lo<p0", ["p0"]),
      KY = pY("hi<=p0", ["p0"]),
      eY = pY("lo<=p0&&p0<=hi", ["p0"]),
      DY = pY("lo<p0&&p0<=hi", ["p0"]),
      GY = 6,
      AY = 2,
      LY = lY.mallocInt32(1024),
      mY = lY.mallocDouble(1024);

    function PY(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
      var yY = GY * YY;
      LY[yY] = QY, LY[yY + 1] = bY, LY[yY + 2] = lY, LY[yY + 3] = HY, LY[yY + 4] = vY, LY[yY + 5] = qY;
      var pY = AY * YY;
      mY[pY] = BY, mY[pY + 1] = VY
    }

    function rY(YY, QY, bY, lY, HY, vY, qY, BY, VY, yY, pY) {
      var ZY = 2 * YY,
        fY = VY * ZY,
        CY = yY[fY + QY];
      YY: for (var oY = HY, FY = HY * ZY; oY < vY; ++oY, FY += ZY) {
        var xY = qY[FY + QY],
          KY = qY[FY + QY + YY];
        if (!(CY < xY || KY < CY) && (!lY || CY !== xY)) {
          for (var eY, DY = BY[oY], GY = QY + 1; GY < YY; ++GY) {
            xY = qY[FY + GY], KY = qY[FY + GY + YY];
            var AY = yY[fY + GY],
              LY = yY[fY + GY + YY];
            if (KY < AY || LY < xY) continue YY
          }
          if (void 0 !== (eY = lY ? bY(pY, DY) : bY(DY, pY))) return eY
        }
      }
    }

    function jY(YY, QY, bY, lY, HY, vY, qY, BY, VY, yY) {
      var pY = 2 * YY,
        ZY = BY * pY,
        fY = VY[ZY + QY];
      YY: for (var CY = lY, oY = lY * pY; CY < HY; ++CY, oY += pY) {
        var FY = qY[CY];
        if (FY !== yY) {
          var xY = vY[oY + QY],
            KY = vY[oY + QY + YY];
          if (!(fY < xY || KY < fY)) {
            for (var eY = QY + 1; eY < YY; ++eY) {
              xY = vY[oY + eY], KY = vY[oY + eY + YY];
              var DY = VY[ZY + eY],
                GY = VY[ZY + eY + YY];
              if (KY < DY || GY < xY) continue YY
            }
            var AY = bY(FY, yY);
            if (void 0 !== AY) return AY
          }
        }
      }
    }
  },
  44599: (YY, QY, bY) => {
    YY.exports = function(YY, QY, bY, qY, BY, VY) {
      if (qY <= bY + 1) return bY;
      var yY = bY,
        pY = qY,
        ZY = qY + bY >>> 1,
        fY = 2 * YY,
        CY = ZY,
        oY = BY[fY * ZY + QY];
      for (; yY < pY;) {
        if (pY - yY < HY) {
          vY(YY, QY, yY, pY, BY, VY), oY = BY[fY * ZY + QY];
          break
        }
        var FY = pY - yY,
          xY = Math.random() * FY + yY | 0,
          KY = BY[fY * xY + QY],
          eY = Math.random() * FY + yY | 0,
          DY = BY[fY * eY + QY],
          GY = Math.random() * FY + yY | 0,
          AY = BY[fY * GY + QY];
        KY <= DY ? AY >= DY ? (CY = eY, oY = DY) : KY >= AY ? (CY = xY, oY = KY) : (CY = GY, oY = AY) : DY >= AY ? (CY = eY, oY = DY) : AY >= KY ? (CY = xY, oY = KY) : (CY = GY, oY = AY);
        for (var LY = fY * (pY - 1), mY = fY * CY, PY = 0; PY < fY; ++PY, ++LY, ++mY) {
          var rY = BY[LY];
          BY[LY] = BY[mY], BY[mY] = rY
        }
        var jY = VY[pY - 1];
        VY[pY - 1] = VY[CY], VY[CY] = jY;
        for (LY = fY * (pY - 1), mY = fY * (CY = lY(YY, QY, yY, pY - 1, BY, VY, oY)), PY = 0; PY < fY; ++PY, ++LY, ++mY) {
          rY = BY[LY];
          BY[LY] = BY[mY], BY[mY] = rY
        }
        jY = VY[pY - 1];
        if (VY[pY - 1] = VY[CY], VY[CY] = jY, ZY < CY) {
          for (pY = CY - 1; yY < pY && BY[fY * (pY - 1) + QY] === oY;) pY -= 1;
          pY += 1
        } else {
          if (!(CY < ZY)) break;
          for (yY = CY + 1; yY < pY && BY[fY * yY + QY] === oY;) yY += 1
        }
      }
      return lY(YY, QY, bY, ZY, BY, VY, BY[fY * ZY + QY])
    };
    var lY = bY(44603)("lo<p0", ["p0"]),
      HY = 8;

    function vY(YY, QY, bY, lY, HY, vY) {
      for (var qY = 2 * YY, BY = qY * (bY + 1) + QY, VY = bY + 1; VY < lY; ++VY, BY += qY)
        for (var yY = HY[BY], pY = VY, ZY = qY * (VY - 1); pY > bY && HY[ZY + QY] > yY; --pY, ZY -= qY) {
          for (var fY = ZY, CY = ZY + qY, oY = 0; oY < qY; ++oY, ++fY, ++CY) {
            var FY = HY[fY];
            HY[fY] = HY[CY], HY[CY] = FY
          }
          var xY = vY[pY];
          vY[pY] = vY[pY - 1], vY[pY - 1] = xY
        }
    }
  },
  44603: YY => {
    YY.exports = function(YY, bY) {
      var lY = "abcdef".split("").concat(bY),
        HY = [];
      YY.indexOf("lo") >= 0 && HY.push("lo=e[k+n]");
      YY.indexOf("hi") >= 0 && HY.push("hi=e[k+o]");
      return lY.push(QY.replace("_", HY.join()).replace("$", YY)), Function.apply(void 0, lY)
    };
    var QY = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  44586: YY => {
    YY.exports = function(YY, lY) {
      lY <= 4 * QY ? bY(0, lY - 1, YY) : yY(0, lY - 1, YY)
    };
    var QY = 32;

    function bY(YY, QY, bY) {
      for (var lY = 2 * (YY + 1), HY = YY + 1; HY <= QY; ++HY) {
        for (var vY = bY[lY++], qY = bY[lY++], BY = HY, VY = lY - 2; BY-- > YY;) {
          var yY = bY[VY - 2],
            pY = bY[VY - 1];
          if (yY < vY) break;
          if (yY === vY && pY < qY) break;
          bY[VY] = yY, bY[VY + 1] = pY, VY -= 2
        }
        bY[VY] = vY, bY[VY + 1] = qY
      }
    }

    function lY(YY, QY, bY) {
      QY *= 2;
      var lY = bY[YY *= 2],
        HY = bY[YY + 1];
      bY[YY] = bY[QY], bY[YY + 1] = bY[QY + 1], bY[QY] = lY, bY[QY + 1] = HY
    }

    function HY(YY, QY, bY) {
      QY *= 2, bY[YY *= 2] = bY[QY], bY[YY + 1] = bY[QY + 1]
    }

    function vY(YY, QY, bY, lY) {
      QY *= 2, bY *= 2;
      var HY = lY[YY *= 2],
        vY = lY[YY + 1];
      lY[YY] = lY[QY], lY[YY + 1] = lY[QY + 1], lY[QY] = lY[bY], lY[QY + 1] = lY[bY + 1], lY[bY] = HY, lY[bY + 1] = vY
    }

    function qY(YY, QY, bY, lY, HY) {
      QY *= 2, HY[YY *= 2] = HY[QY], HY[QY] = bY, HY[YY + 1] = HY[QY + 1], HY[QY + 1] = lY
    }

    function BY(YY, QY, bY) {
      QY *= 2;
      var lY = bY[YY *= 2],
        HY = bY[QY];
      return !(lY < HY) && (lY !== HY || bY[YY + 1] > bY[QY + 1])
    }

    function VY(YY, QY, bY, lY) {
      var HY = lY[YY *= 2];
      return HY < QY || HY === QY && lY[YY + 1] < bY
    }

    function yY(YY, pY, ZY) {
      var fY = (pY - YY + 1) / 6 | 0,
        CY = YY + fY,
        oY = pY - fY,
        FY = YY + pY >> 1,
        xY = FY - fY,
        KY = FY + fY,
        eY = CY,
        DY = xY,
        GY = FY,
        AY = KY,
        LY = oY,
        mY = YY + 1,
        PY = pY - 1,
        rY = 0;
      BY(eY, DY, ZY) && (rY = eY, eY = DY, DY = rY), BY(AY, LY, ZY) && (rY = AY, AY = LY, LY = rY), BY(eY, GY, ZY) && (rY = eY, eY = GY, GY = rY), BY(DY, GY, ZY) && (rY = DY, DY = GY, GY = rY), BY(eY, AY, ZY) && (rY = eY, eY = AY, AY = rY), BY(GY, AY, ZY) && (rY = GY, GY = AY, AY = rY), BY(DY, LY, ZY) && (rY = DY, DY = LY, LY = rY), BY(DY, GY, ZY) && (rY = DY, DY = GY, GY = rY), BY(AY, LY, ZY) && (rY = AY, AY = LY, LY = rY);
      for (var jY = ZY[2 * DY], cY = ZY[2 * DY + 1], hY = ZY[2 * AY], wY = ZY[2 * AY + 1], dY = 2 * eY, gY = 2 * GY, zY = 2 * LY, iY = 2 * CY, uY = 2 * FY, OY = 2 * oY, WY = 0; WY < 2; ++WY) {
        var tY = ZY[dY + WY],
          EY = ZY[gY + WY],
          UY = ZY[zY + WY];
        ZY[iY + WY] = tY, ZY[uY + WY] = EY, ZY[OY + WY] = UY
      }
      HY(xY, YY, ZY), HY(KY, pY, ZY);
      for (var NY = mY; NY <= PY; ++NY)
        if (VY(NY, jY, cY, ZY)) NY !== mY && lY(NY, mY, ZY), ++mY;
        else if (!VY(NY, hY, wY, ZY))
        for (;;) {
          if (VY(PY, hY, wY, ZY)) {
            VY(PY, jY, cY, ZY) ? (vY(NY, mY, PY, ZY), ++mY, --PY) : (lY(NY, PY, ZY), --PY);
            break
          }
          if (--PY < NY) break
        }
      qY(YY, mY - 1, jY, cY, ZY), qY(pY, PY + 1, hY, wY, ZY), mY - 2 - YY <= QY ? bY(YY, mY - 2, ZY) : yY(YY, mY - 2, ZY), pY - (PY + 2) <= QY ? bY(PY + 2, pY, ZY) : yY(PY + 2, pY, ZY), PY - mY <= QY ? bY(mY, PY, ZY) : yY(mY, PY, ZY)
    }
  },
  44579: (YY, QY, bY) => {
    YY.exports = {
      init: function(YY) {
        var QY = HY.nextPow2(YY);
        VY.length < QY && (lY.free(VY), VY = lY.mallocInt32(QY));
        yY.length < QY && (lY.free(yY), yY = lY.mallocInt32(QY));
        pY.length < QY && (lY.free(pY), pY = lY.mallocInt32(QY));
        ZY.length < QY && (lY.free(ZY), ZY = lY.mallocInt32(QY));
        fY.length < QY && (lY.free(fY), fY = lY.mallocInt32(QY));
        CY.length < QY && (lY.free(CY), CY = lY.mallocInt32(QY));
        var bY = 8 * QY;
        oY.length < bY && (lY.free(oY), oY = lY.mallocDouble(bY))
      },
      sweepBipartite: function(YY, QY, bY, lY, HY, BY, fY, CY, KY, eY) {
        for (var DY = 0, GY = 2 * YY, AY = YY - 1, LY = GY - 1, mY = bY; mY < lY; ++mY) {
          var PY = BY[mY],
            rY = GY * mY;
          oY[DY++] = HY[rY + AY], oY[DY++] = -(PY + 1), oY[DY++] = HY[rY + LY], oY[DY++] = PY
        }
        for (mY = fY; mY < CY; ++mY) {
          PY = eY[mY] + qY;
          var jY = GY * mY;
          oY[DY++] = KY[jY + AY], oY[DY++] = -PY, oY[DY++] = KY[jY + LY], oY[DY++] = PY
        }
        var cY = DY >>> 1;
        vY(oY, cY);
        var hY = 0,
          wY = 0;
        for (mY = 0; mY < cY; ++mY) {
          var dY = 0 | oY[2 * mY + 1];
          if (dY >= qY) FY(pY, ZY, wY--, dY = dY - qY | 0);
          else if (dY >= 0) FY(VY, yY, hY--, dY);
          else if (dY <= -qY) {
            dY = -dY - qY | 0;
            for (var gY = 0; gY < hY; ++gY) {
              if (void 0 !== (zY = QY(VY[gY], dY))) return zY
            }
            xY(pY, ZY, wY++, dY)
          } else {
            dY = -dY - 1 | 0;
            for (gY = 0; gY < wY; ++gY) {
              var zY;
              if (void 0 !== (zY = QY(dY, pY[gY]))) return zY
            }
            xY(VY, yY, hY++, dY)
          }
        }
      },
      sweepComplete: function(YY, QY, bY, lY, HY, qY, BY, KY, eY, DY) {
        for (var GY = 0, AY = 2 * YY, LY = YY - 1, mY = AY - 1, PY = bY; PY < lY; ++PY) {
          var rY = qY[PY] + 1 << 1,
            jY = AY * PY;
          oY[GY++] = HY[jY + LY], oY[GY++] = -rY, oY[GY++] = HY[jY + mY], oY[GY++] = rY
        }
        for (PY = BY; PY < KY; ++PY) {
          rY = DY[PY] + 1 << 1;
          var cY = AY * PY;
          oY[GY++] = eY[cY + LY], oY[GY++] = 1 | -rY, oY[GY++] = eY[cY + mY], oY[GY++] = 1 | rY
        }
        var hY = GY >>> 1;
        vY(oY, hY);
        var wY = 0,
          dY = 0,
          gY = 0;
        for (PY = 0; PY < hY; ++PY) {
          var zY = 0 | oY[2 * PY + 1],
            iY = 1 & zY;
          if (PY < hY - 1 && zY >> 1 === oY[2 * PY + 3] >> 1 && (iY = 2, PY += 1), zY < 0) {
            for (var uY = -(zY >> 1) - 1, OY = 0; OY < gY; ++OY) {
              if (void 0 !== (WY = QY(fY[OY], uY))) return WY
            }
            if (0 !== iY)
              for (OY = 0; OY < wY; ++OY) {
                if (void 0 !== (WY = QY(VY[OY], uY))) return WY
              }
            if (1 !== iY)
              for (OY = 0; OY < dY; ++OY) {
                var WY;
                if (void 0 !== (WY = QY(pY[OY], uY))) return WY
              }
            0 === iY ? xY(VY, yY, wY++, uY) : 1 === iY ? xY(pY, ZY, dY++, uY) : 2 === iY && xY(fY, CY, gY++, uY)
          } else {
            uY = (zY >> 1) - 1;
            0 === iY ? FY(VY, yY, wY--, uY) : 1 === iY ? FY(pY, ZY, dY--, uY) : 2 === iY && FY(fY, CY, gY--, uY)
          }
        }
      },
      scanBipartite: function(YY, QY, bY, lY, HY, BY, pY, ZY, fY, CY, KY, eY) {
        var DY = 0,
          GY = 2 * YY,
          AY = QY,
          LY = QY + YY,
          mY = 1,
          PY = 1;
        lY ? PY = qY : mY = qY;
        for (var rY = HY; rY < BY; ++rY) {
          var jY = rY + mY,
            cY = GY * rY;
          oY[DY++] = pY[cY + AY], oY[DY++] = -jY, oY[DY++] = pY[cY + LY], oY[DY++] = jY
        }
        for (rY = fY; rY < CY; ++rY) {
          jY = rY + PY;
          var hY = GY * rY;
          oY[DY++] = KY[hY + AY], oY[DY++] = -jY
        }
        var wY = DY >>> 1;
        vY(oY, wY);
        var dY = 0;
        for (rY = 0; rY < wY; ++rY) {
          var gY = 0 | oY[2 * rY + 1];
          if (gY < 0) {
            var zY = !1;
            if ((jY = -gY) >= qY ? (zY = !lY, jY -= qY) : (zY = !!lY, jY -= 1), zY) xY(VY, yY, dY++, jY);
            else {
              var iY = eY[jY],
                uY = GY * jY,
                OY = KY[uY + QY + 1],
                WY = KY[uY + QY + 1 + YY];
              YY: for (var tY = 0; tY < dY; ++tY) {
                var EY = VY[tY],
                  UY = GY * EY;
                if (!(WY < pY[UY + QY + 1] || pY[UY + QY + 1 + YY] < OY)) {
                  for (var NY = QY + 2; NY < YY; ++NY)
                    if (KY[uY + NY + YY] < pY[UY + NY] || pY[UY + NY + YY] < KY[uY + NY]) continue YY;
                  var IY, sY = ZY[EY];
                  if (void 0 !== (IY = lY ? bY(iY, sY) : bY(sY, iY))) return IY
                }
              }
            }
          } else FY(VY, yY, dY--, gY - mY)
        }
      },
      scanComplete: function(YY, QY, bY, lY, HY, BY, yY, pY, ZY, fY, CY) {
        for (var FY = 0, xY = 2 * YY, KY = QY, eY = QY + YY, DY = lY; DY < HY; ++DY) {
          var GY = DY + qY,
            AY = xY * DY;
          oY[FY++] = BY[AY + KY], oY[FY++] = -GY, oY[FY++] = BY[AY + eY], oY[FY++] = GY
        }
        for (DY = pY; DY < ZY; ++DY) {
          GY = DY + 1;
          var LY = xY * DY;
          oY[FY++] = fY[LY + KY], oY[FY++] = -GY
        }
        var mY = FY >>> 1;
        vY(oY, mY);
        var PY = 0;
        for (DY = 0; DY < mY; ++DY) {
          var rY = 0 | oY[2 * DY + 1];
          if (rY < 0) {
            if ((GY = -rY) >= qY) VY[PY++] = GY - qY;
            else {
              var jY = CY[GY -= 1],
                cY = xY * GY,
                hY = fY[cY + QY + 1],
                wY = fY[cY + QY + 1 + YY];
              YY: for (var dY = 0; dY < PY; ++dY) {
                var gY = VY[dY],
                  zY = yY[gY];
                if (zY === jY) break;
                var iY = xY * gY;
                if (!(wY < BY[iY + QY + 1] || BY[iY + QY + 1 + YY] < hY)) {
                  for (var uY = QY + 2; uY < YY; ++uY)
                    if (fY[cY + uY + YY] < BY[iY + uY] || BY[iY + uY + YY] < fY[cY + uY]) continue YY;
                  var OY = bY(zY, jY);
                  if (void 0 !== OY) return OY
                }
              }
            }
          } else {
            for (GY = rY - qY, dY = PY - 1; dY >= 0; --dY)
              if (VY[dY] === GY) {
                for (uY = dY + 1; uY < PY; ++uY) VY[uY - 1] = VY[uY];
                break
              }-- PY
          }
        }
      }
    };
    var lY = bY(44560),
      HY = bY(44566),
      vY = bY(44586),
      qY = 1 << 28,
      BY = 1024,
      VY = lY.mallocInt32(BY),
      yY = lY.mallocInt32(BY),
      pY = lY.mallocInt32(BY),
      ZY = lY.mallocInt32(BY),
      fY = lY.mallocInt32(BY),
      CY = lY.mallocInt32(BY),
      oY = lY.mallocDouble(8192);

    function FY(YY, QY, bY, lY) {
      var HY = QY[lY],
        vY = YY[bY - 1];
      YY[HY] = vY, QY[vY] = HY
    }

    function xY(YY, QY, bY, lY) {
      YY[bY] = lY, QY[lY] = bY
    }
  },
  44572: YY => {
    function QY(YY, bY, lY) {
      var HY = 0 | YY[lY];
      if (HY <= 0) return [];
      var vY, qY = new Array(HY);
      if (lY === YY.length - 1)
        for (vY = 0; vY < HY; ++vY) qY[vY] = bY;
      else
        for (vY = 0; vY < HY; ++vY) qY[vY] = QY(YY, bY, lY + 1);
      return qY
    }
    YY.exports = function(YY, bY) {
      switch ("undefined" === typeof bY && (bY = 0), typeof YY) {
        case "number":
          if (YY > 0) return function(YY, QY) {
            var bY, lY;
            for (bY = new Array(YY), lY = 0; lY < YY; ++lY) bY[lY] = QY;
            return bY
          }(0 | YY, bY);
          break;
        case "object":
          if ("number" === typeof YY.length) return QY(YY, bY, 0)
      }
      return []
    }
  },
  44524: (YY, QY, bY) => {
    YY.exports = function() {
      var YY = this;
      this.components = {}, this.comps = this.components;
      var QY = this.components,
        bY = 1,
        HY = {},
        vY = [],
        qY = [],
        BY = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function VY(YY, bY) {
        var lY = QY[bY],
          vY = HY[bY],
          qY = vY.hash[YY];
        qY && (vY.remove(YY), lY.fN && (lY.multi ? (qY.forEach((QY => {
          QY && lY.fN(YY, QY)
        })), qY.length = 0) : lY.fN(YY, qY)), BY.removals.push(vY), yY())
      }

      function yY() {
        BY.timeout || (BY.timeout = !0, setTimeout(pY, 1))
      }

      function pY() {
        BY.timeout = !1, ZY()
      }

      function ZY() {
        BY.multiComps.length && function(YY) {
          for (var QY = 0; QY < YY.length; QY++) {
            var {
              entID: bY,
              data: lY
            } = YY[QY], HY = lY.hash[bY];
            if (HY) {
              for (var vY = 0; vY < HY.length; vY++) HY[vY] || (HY.splice(vY, 1), vY--);
              0 === HY.length && (lY.remove(bY), BY.removals.push(lY))
            }
          }
          YY.length = 0
        }(BY.multiComps), BY.removals.length && function(YY) {
          for (var QY = 0; QY < YY.length; QY++) {
            YY[QY].flush()
          }
          YY.length = 0
        }(BY.removals)
      }
      this.zHY = HY, this._systems = vY, this._renderSystems = qY, this.uHY = function(QY) {
        var lY = bY++;
        return Array.isArray(QY) && QY.forEach((QY => YY.r_(lY, QY))), lY
      }, this.deleteEntity = function(QY) {
        return Object.keys(HY).forEach((YY => {
          HY[YY].hash[QY] && VY(QY, YY)
        })), YY
      }, this.iHY = function(YY) {
        if (!YY) throw new Error("Missing component definition");
        var bY = YY.name;
        if (!bY) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof bY) throw new Error("Component name must be a string.");
        if ("" === bY) throw new Error("Component name must be a non-empty string.");
        if (HY[bY]) throw new Error(`Component ${bY} already exists.`);
        var BY = {};
        return BY.name = bY, BY.multi = !!YY.multi, BY.order = isNaN(YY.order) ? 99 : YY.order, BY.stateConstructor = YY.stateConstructor || null, BY.state = YY.state || {}, BY.RP = YY.RP || null, BY.fN = YY.fN || null, BY.system = YY.system || null, BY.Cz = YY.Cz || null, QY[bY] = BY, HY[bY] = new lY, HY[bY]._pendingMultiCleanup = !1, HY[bY]._multiCleanupIDs = BY.multi ? [] : null, BY.system && (vY.push(bY), vY.sort(((YY, bY) => QY[YY].order - QY[bY].order))), BY.Cz && (qY.push(bY), qY.sort(((YY, bY) => QY[YY].order - QY[bY].order))), bY
      }, this.overwriteComponent = function(YY, bY) {
        var lY = QY[YY];
        if (!lY) throw new Error(`Unknown component: ${YY}`);
        if (!bY) throw new Error("Missing component definition");
        if (lY.name !== bY.name) throw new Error("Overwriting component must use the same name property.");
        var BY = {};
        BY.name = YY, BY.multi = !!bY.multi, BY.order = isNaN(bY.order) ? 99 : bY.order, BY.state = bY.state || {}, BY.RP = bY.RP || null, BY.fN = bY.fN || null, BY.system = bY.system || null, BY.Cz = bY.Cz || null, QY[YY] = BY, HY[YY]._pendingMultiCleanup = !1, HY[YY]._multiCleanupIDs = BY.multi ? [] : null;
        var VY = vY.indexOf(YY);
        BY.system && VY < 0 && vY.push(YY), !BY.system && VY >= 0 && vY.splice(VY, 1), vY.sort(((YY, bY) => QY[YY].order - QY[bY].order));
        var yY = qY.indexOf(YY);
        BY.Cz && yY < 0 && qY.push(YY), !BY.Cz && yY >= 0 && qY.splice(yY, 1), qY.sort(((YY, bY) => QY[YY].order - QY[bY].order));
        var pY = BY.state;
        return this.WHY(YY).forEach((YY => {
          for (var QY in pY) QY in YY || (YY[QY] = pY[QY]);
          BY.RP && BY.RP(YY.tHY, YY)
        })), YY
      }, this.deleteComponent = function(bY) {
        var lY = HY[bY];
        if (!lY) throw new Error(`Unknown component: ${bY}`);
        lY.flush(), lY.list.forEach((YY => {
          YY && VY(YY.tHY || YY[0].tHY, bY)
        }));
        var BY = vY.indexOf(bY),
          yY = qY.indexOf(bY);
        return BY > -1 && vY.splice(BY, 1), yY > -1 && qY.splice(yY, 1), HY[bY].dispose(), delete HY[bY], delete QY[bY], YY
      }, this.r_ = function(YY, bY, lY) {
        var vY, qY = QY[bY],
          BY = HY[bY];
        if (!BY) throw new Error(`Unknown component: ${bY}.`);
        if (BY.hash[YY] && !qY.multi) throw new Error(`Entity ${YY} already has component: ${bY}.`);
        if (qY.stateConstructor) {
          if (!(vY = new qY.stateConstructor).hasOwnProperty("tHY")) throw new Error(`Component ${qY.name} stateConstructor type does not have property __id`);
          Object.assign(vY, qY.state, lY)
        } else vY = {
          tHY: YY,
          ...qY.state,
          ...lY
        };
        if (vY.tHY = YY, qY.multi) {
          var VY = BY.hash[YY];
          VY || (VY = [], BY.add(YY, VY)), VY.push(vY)
        } else BY.add(YY, vY);
        return qY.RP && qY.RP(YY, vY), this
      }, this.EHY = function(YY, QY) {
        var bY = HY[QY];
        if (!bY) throw new Error(`Unknown component: ${QY}.`);
        return !!bY.hash[YY]
      }, this.OHY = function(QY, bY) {
        if (!HY[bY]) throw new Error(`Unknown component: ${bY}.`);
        return VY(QY, bY), YY
      }, this.getState = function(YY, QY) {
        var bY = HY[QY];
        if (!bY) throw new Error(`Unknown component: ${QY}.`);
        return bY.hash[YY]
      }, this.WHY = function(YY) {
        var QY = HY[YY];
        if (!QY) throw new Error(`Unknown component: ${YY}.`);
        return ZY(), QY.list
      }, this.UHY = function(YY) {
        if (!HY[YY]) throw new Error(`Unknown component: ${YY}.`);
        var QY = HY[YY].hash;
        return YY => QY[YY]
      }, this.NHY = function(YY) {
        if (!HY[YY]) throw new Error(`Unknown component: ${YY}.`);
        var QY = HY[YY].hash;
        return YY => !!QY[YY]
      }, this.AZ = function(bY) {
        ZY();
        for (var lY = 0; lY < vY.length; lY++) {
          var qY = vY[lY],
            BY = QY[qY],
            VY = HY[qY];
          BY.system(bY, VY.list), ZY()
        }
        return YY
      }, this.render = function(bY) {
        ZY();
        for (var lY = 0; lY < qY.length; lY++) {
          var vY = qY[lY],
            BY = QY[vY],
            VY = HY[vY];
          BY.Cz(bY, VY.list), ZY()
        }
        return YY
      }, this.removeMultiComponent = function(bY, lY, vY) {
        var qY = QY[lY],
          VY = HY[lY];
        if (!VY) throw new Error(`Unknown component: ${lY}.`);
        if (!qY.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(YY, QY, bY, lY) {
          var HY = bY.hash[YY];
          if (HY) {
            var vY = HY[lY];
            vY && (HY[lY] = null, QY.fN && QY.fN(YY, vY), BY.multiComps.push({
              entID: YY,
              data: bY
            }), yY())
          }
        }(bY, qY, VY, vY), YY
      }
    };
    var lY = bY(44531)
  },
  44531: YY => {
    function QY(YY, QY) {
      var bY = YY._map[QY];
      if (delete YY.hash[QY], delete YY._map[QY], bY === YY.list.length - 1) YY.list.pop(), YY._idList.pop();
      else {
        var lY = YY.list.pop();
        YY.list[bY] = lY;
        var HY = YY._idList.pop();
        YY._idList[bY] = HY, YY._map[HY] = bY
      }
    }
    YY.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(YY, QY) {
        if ("number" === typeof this._map[YY]) {
          var bY = this._map[YY];
          this.hash[YY] = QY, this.list[bY] = QY, this._idList[bY] = YY
        } else this._map[YY] = this.list.length, this.hash[YY] = QY, this.list.push(QY), this._idList.push(YY)
      }
      remove(YY) {
        var QY = this._map[YY];
        this.hash[YY] = null, this.list[QY] = null, this._pendingRemovals.push(YY)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var YY = 0; YY < this._pendingRemovals.length; YY++) {
          var bY = this._pendingRemovals[YY];
          null === this.hash[bY] && QY(this, bY)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  44469: YY => {
    YY.exports = function(YY) {
      for (var QY = new Array(YY), bY = 0; bY < YY; ++bY) QY[bY] = bY;
      return QY
    }
  },
  44476: YY => {
    function QY(YY) {
      return !!YY.constructor && "function" === typeof YY.constructor.isBuffer && YY.constructor.isBuffer(YY)
    }
    YY.exports = function(YY) {
      return null != YY && (QY(YY) || function(YY) {
        return "function" === typeof YY.readFloatLE && "function" === typeof YY.slice && QY(YY.slice(0, 0))
      }(YY) || !!YY._isBuffer)
    }
  },
  44657: (YY, QY, bY) => {
    YY = bY.nmd(YY);
    var lY = "__lodash_hash_undefined__",
      HY = 9007199254740991,
      vY = "[object Arguments]",
      qY = "[object Boolean]",
      BY = "[object Date]",
      VY = "[object Function]",
      yY = "[object GeneratorFunction]",
      pY = "[object Map]",
      ZY = "[object Number]",
      fY = "[object Object]",
      CY = "[object Promise]",
      oY = "[object RegExp]",
      FY = "[object Set]",
      xY = "[object String]",
      KY = "[object Symbol]",
      eY = "[object WeakMap]",
      DY = "[object ArrayBuffer]",
      GY = "[object DataView]",
      AY = "[object Float32Array]",
      LY = "[object Float64Array]",
      mY = "[object Int8Array]",
      PY = "[object Int16Array]",
      rY = "[object Int32Array]",
      jY = "[object Uint8Array]",
      cY = "[object Uint8ClampedArray]",
      hY = "[object Uint16Array]",
      wY = "[object Uint32Array]",
      dY = /\w*$/,
      gY = /^\[object .+?Constructor\]$/,
      zY = /^(?:0|[1-9]\d*)$/,
      iY = {};
    iY[vY] = iY["[object Array]"] = iY[DY] = iY[GY] = iY[qY] = iY[BY] = iY[AY] = iY[LY] = iY[mY] = iY[PY] = iY[rY] = iY[pY] = iY[ZY] = iY[fY] = iY[oY] = iY[FY] = iY[xY] = iY[KY] = iY[jY] = iY[cY] = iY[hY] = iY[wY] = !0, iY["[object Error]"] = iY[VY] = iY[eY] = !1;
    var uY = "object" == typeof bY.g && bY.g && bY.g.Object === Object && bY.g,
      OY = "object" == typeof self && self && self.Object === Object && self,
      WY = uY || OY || Function("return this")(),
      tY = QY && !QY.nodeType && QY,
      EY = tY && YY && !YY.nodeType && YY,
      UY = EY && EY.exports === tY;

    function NY(YY, QY) {
      return YY.set(QY[0], QY[1]), YY
    }

    function IY(YY, QY) {
      return YY.add(QY), YY
    }

    function sY(YY, QY, bY, lY) {
      var HY = -1,
        vY = YY ? YY.length : 0;
      for (lY && vY && (bY = YY[++HY]); ++HY < vY;) bY = QY(bY, YY[HY], HY, YY);
      return bY
    }

    function nY(YY) {
      var QY = !1;
      if (null != YY && "function" != typeof YY.toString) try {
        QY = !!(YY + "")
      } catch (bY) {}
      return QY
    }

    function MY(YY) {
      var QY = -1,
        bY = Array(YY.size);
      return YY.forEach((function(YY, lY) {
        bY[++QY] = [lY, YY]
      })), bY
    }

    function aY(YY, QY) {
      return function(bY) {
        return YY(QY(bY))
      }
    }

    function XY(YY) {
      var QY = -1,
        bY = Array(YY.size);
      return YY.forEach((function(YY) {
        bY[++QY] = YY
      })), bY
    }
    var TY = Array.prototype,
      RY = Function.prototype,
      SY = Object.prototype,
      JY = WY["__core-js_shared__"],
      kY = function() {
        var YY = /[^.]+$/.exec(JY && JY.keys && JY.keys.IE_PROTO || "");
        return YY ? "Symbol(src)_1." + YY : ""
      }(),
      YQ = RY.toString,
      QQ = SY.hasOwnProperty,
      bQ = SY.toString,
      lQ = RegExp("^" + YQ.call(QQ).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      HQ = UY ? WY.Sp : void 0,
      vQ = WY.Symbol,
      qQ = WY.Uint8Array,
      BQ = aY(Object.getPrototypeOf, Object),
      VQ = Object.create,
      yQ = SY.propertyIsEnumerable,
      pQ = TY.splice,
      ZQ = Object.getOwnPropertySymbols,
      fQ = HQ ? HQ.isBuffer : void 0,
      CQ = aY(Object.keys, Object),
      oQ = UQ(WY, "DataView"),
      FQ = UQ(WY, "Map"),
      xQ = UQ(WY, "Promise"),
      KQ = UQ(WY, "Set"),
      eQ = UQ(WY, "WeakMap"),
      DQ = UQ(Object, "create"),
      GQ = MQ(oQ),
      AQ = MQ(FQ),
      LQ = MQ(xQ),
      mQ = MQ(KQ),
      PQ = MQ(eQ),
      rQ = vQ ? vQ.prototype : void 0,
      jQ = rQ ? rQ.valueOf : void 0;

    function cQ(YY) {
      var QY = -1,
        bY = YY ? YY.length : 0;
      for (this.clear(); ++QY < bY;) {
        var lY = YY[QY];
        this.set(lY[0], lY[1])
      }
    }

    function hQ(YY) {
      var QY = -1,
        bY = YY ? YY.length : 0;
      for (this.clear(); ++QY < bY;) {
        var lY = YY[QY];
        this.set(lY[0], lY[1])
      }
    }

    function wQ(YY) {
      var QY = -1,
        bY = YY ? YY.length : 0;
      for (this.clear(); ++QY < bY;) {
        var lY = YY[QY];
        this.set(lY[0], lY[1])
      }
    }

    function dQ(YY) {
      this.__data__ = new hQ(YY)
    }

    function gQ(YY, QY) {
      var bY = XQ(YY) || function(YY) {
          return function(YY) {
            return function(YY) {
              return !!YY && "object" == typeof YY
            }(YY) && TQ(YY)
          }(YY) && QQ.call(YY, "callee") && (!yQ.call(YY, "callee") || bQ.call(YY) == vY)
        }(YY) ? function(YY, QY) {
          for (var bY = -1, lY = Array(YY); ++bY < YY;) lY[bY] = QY(bY);
          return lY
        }(YY.length, String) : [],
        lY = bY.length,
        HY = !!lY;
      for (var qY in YY) !QY && !QQ.call(YY, qY) || HY && ("length" == qY || sQ(qY, lY)) || bY.push(qY);
      return bY
    }

    function zQ(YY, QY, bY) {
      var lY = YY[QY];
      QQ.call(YY, QY) && aQ(lY, bY) && (void 0 !== bY || QY in YY) || (YY[QY] = bY)
    }

    function iQ(YY, QY) {
      for (var bY = YY.length; bY--;)
        if (aQ(YY[bY][0], QY)) return bY;
      return -1
    }

    function uQ(YY, QY, bY, lY, HY, CY, eY) {
      var gY;
      if (lY && (gY = CY ? lY(YY, HY, CY, eY) : lY(YY)), void 0 !== gY) return gY;
      if (!JQ(YY)) return YY;
      var zY = XQ(YY);
      if (zY) {
        if (gY = function(YY) {
            var QY = YY.length,
              bY = YY.constructor(QY);
            QY && "string" == typeof YY[0] && QQ.call(YY, "index") && (bY.index = YY.index, bY.input = YY.input);
            return bY
          }(YY), !QY) return function(YY, QY) {
          var bY = -1,
            lY = YY.length;
          QY || (QY = Array(lY));
          for (; ++bY < lY;) QY[bY] = YY[bY];
          return QY
        }(YY, gY)
      } else {
        var uY = IQ(YY),
          OY = uY == VY || uY == yY;
        if (RQ(YY)) return function(YY, QY) {
          if (QY) return YY.slice();
          var bY = new YY.constructor(YY.length);
          return YY.copy(bY), bY
        }(YY, QY);
        if (uY == fY || uY == vY || OY && !CY) {
          if (nY(YY)) return CY ? YY : {};
          if (gY = function(YY) {
              return "function" != typeof YY.constructor || nQ(YY) ? {} : (QY = BQ(YY), JQ(QY) ? VQ(QY) : {});
              var QY
            }(OY ? {} : YY), !QY) return function(YY, QY) {
            return tQ(YY, NQ(YY), QY)
          }(YY, function(YY, QY) {
            return YY && tQ(QY, kQ(QY), YY)
          }(gY, YY))
        } else {
          if (!iY[uY]) return CY ? YY : {};
          gY = function(YY, QY, bY, lY) {
            var HY = YY.constructor;
            switch (QY) {
              case DY:
                return WQ(YY);
              case qY:
              case BY:
                return new HY(+YY);
              case GY:
                return function(YY, QY) {
                  var bY = QY ? WQ(YY.buffer) : YY.buffer;
                  return new YY.constructor(bY, YY.byteOffset, YY.byteLength)
                }(YY, lY);
              case AY:
              case LY:
              case mY:
              case PY:
              case rY:
              case jY:
              case cY:
              case hY:
              case wY:
                return function(YY, QY) {
                  var bY = QY ? WQ(YY.buffer) : YY.buffer;
                  return new YY.constructor(bY, YY.byteOffset, YY.length)
                }(YY, lY);
              case pY:
                return function(YY, QY, bY) {
                  var lY = QY ? bY(MY(YY), !0) : MY(YY);
                  return sY(lY, NY, new YY.constructor)
                }(YY, lY, bY);
              case ZY:
              case xY:
                return new HY(YY);
              case oY:
                return function(YY) {
                  var QY = new YY.constructor(YY.source, dY.exec(YY));
                  return QY.lastIndex = YY.lastIndex, QY
                }(YY);
              case FY:
                return function(YY, QY, bY) {
                  var lY = QY ? bY(XY(YY), !0) : XY(YY);
                  return sY(lY, IY, new YY.constructor)
                }(YY, lY, bY);
              case KY:
                return vY = YY, jQ ? Object(jQ.call(vY)) : {}
            }
            var vY
          }(YY, uY, uQ, QY)
        }
      }
      eY || (eY = new dQ);
      var WY = eY.get(YY);
      if (WY) return WY;
      if (eY.set(YY, gY), !zY) var tY = bY ? function(YY) {
        return function(YY, QY, bY) {
          var lY = QY(YY);
          return XQ(YY) ? lY : function(YY, QY) {
            for (var bY = -1, lY = QY.length, HY = YY.length; ++bY < lY;) YY[HY + bY] = QY[bY];
            return YY
          }(lY, bY(YY))
        }(YY, kQ, NQ)
      }(YY) : kQ(YY);
      return function(YY, QY) {
        for (var bY = -1, lY = YY ? YY.length : 0; ++bY < lY && !1 !== QY(YY[bY], bY, YY););
      }(tY || YY, (function(HY, vY) {
        tY && (HY = YY[vY = HY]), zQ(gY, vY, uQ(HY, QY, bY, lY, vY, YY, eY))
      })), gY
    }

    function OQ(YY) {
      return !(!JQ(YY) || (QY = YY, kY && kY in QY)) && (SQ(YY) || nY(YY) ? lQ : gY).test(MQ(YY));
      var QY
    }

    function WQ(YY) {
      var QY = new YY.constructor(YY.byteLength);
      return new qQ(QY).set(new qQ(YY)), QY
    }

    function tQ(YY, QY, bY, lY) {
      bY || (bY = {});
      for (var HY = -1, vY = QY.length; ++HY < vY;) {
        var qY = QY[HY],
          BY = lY ? lY(bY[qY], YY[qY], qY, bY, YY) : void 0;
        zQ(bY, qY, void 0 === BY ? YY[qY] : BY)
      }
      return bY
    }

    function EQ(YY, QY) {
      var bY = YY.__data__;
      return function(YY) {
        var QY = typeof YY;
        return "string" == QY || "number" == QY || "symbol" == QY || "boolean" == QY ? "__proto__" !== YY : null === YY
      }(QY) ? bY["string" == typeof QY ? "string" : "hash"] : bY.map
    }

    function UQ(YY, QY) {
      var bY = function(YY, QY) {
        return null == YY ? void 0 : YY[QY]
      }(YY, QY);
      return OQ(bY) ? bY : void 0
    }
    cQ.prototype.clear = function() {
      this.__data__ = DQ ? DQ(null) : {}
    }, cQ.prototype.delete = function(YY) {
      return this.has(YY) && delete this.__data__[YY]
    }, cQ.prototype.get = function(YY) {
      var QY = this.__data__;
      if (DQ) {
        var bY = QY[YY];
        return bY === lY ? void 0 : bY
      }
      return QQ.call(QY, YY) ? QY[YY] : void 0
    }, cQ.prototype.has = function(YY) {
      var QY = this.__data__;
      return DQ ? void 0 !== QY[YY] : QQ.call(QY, YY)
    }, cQ.prototype.set = function(YY, QY) {
      return this.__data__[YY] = DQ && void 0 === QY ? lY : QY, this
    }, hQ.prototype.clear = function() {
      this.__data__ = []
    }, hQ.prototype.delete = function(YY) {
      var QY = this.__data__,
        bY = iQ(QY, YY);
      return !(bY < 0) && (bY == QY.length - 1 ? QY.pop() : pQ.call(QY, bY, 1), !0)
    }, hQ.prototype.get = function(YY) {
      var QY = this.__data__,
        bY = iQ(QY, YY);
      return bY < 0 ? void 0 : QY[bY][1]
    }, hQ.prototype.has = function(YY) {
      return iQ(this.__data__, YY) > -1
    }, hQ.prototype.set = function(YY, QY) {
      var bY = this.__data__,
        lY = iQ(bY, YY);
      return lY < 0 ? bY.push([YY, QY]) : bY[lY][1] = QY, this
    }, wQ.prototype.clear = function() {
      this.__data__ = {
        hash: new cQ,
        map: new(FQ || hQ),
        string: new cQ
      }
    }, wQ.prototype.delete = function(YY) {
      return EQ(this, YY).delete(YY)
    }, wQ.prototype.get = function(YY) {
      return EQ(this, YY).get(YY)
    }, wQ.prototype.has = function(YY) {
      return EQ(this, YY).has(YY)
    }, wQ.prototype.set = function(YY, QY) {
      return EQ(this, YY).set(YY, QY), this
    }, dQ.prototype.clear = function() {
      this.__data__ = new hQ
    }, dQ.prototype.delete = function(YY) {
      return this.__data__.delete(YY)
    }, dQ.prototype.get = function(YY) {
      return this.__data__.get(YY)
    }, dQ.prototype.has = function(YY) {
      return this.__data__.has(YY)
    }, dQ.prototype.set = function(YY, QY) {
      var bY = this.__data__;
      if (bY instanceof hQ) {
        var lY = bY.__data__;
        if (!FQ || lY.length < 199) return lY.push([YY, QY]), this;
        bY = this.__data__ = new wQ(lY)
      }
      return bY.set(YY, QY), this
    };
    var NQ = ZQ ? aY(ZQ, Object) : function() {
        return []
      },
      IQ = function(YY) {
        return bQ.call(YY)
      };

    function sQ(YY, QY) {
      return !!(QY = null == QY ? HY : QY) && ("number" == typeof YY || zY.test(YY)) && YY > -1 && YY % 1 == 0 && YY < QY
    }

    function nQ(YY) {
      var QY = YY && YY.constructor;
      return YY === ("function" == typeof QY && QY.prototype || SY)
    }

    function MQ(YY) {
      if (null != YY) {
        try {
          return YQ.call(YY)
        } catch (QY) {}
        try {
          return YY + ""
        } catch (QY) {}
      }
      return ""
    }

    function aQ(YY, QY) {
      return YY === QY || YY !== YY && QY !== QY
    }(oQ && IQ(new oQ(new ArrayBuffer(1))) != GY || FQ && IQ(new FQ) != pY || xQ && IQ(xQ.resolve()) != CY || KQ && IQ(new KQ) != FY || eQ && IQ(new eQ) != eY) && (IQ = function(YY) {
      var QY = bQ.call(YY),
        bY = QY == fY ? YY.constructor : void 0,
        lY = bY ? MQ(bY) : void 0;
      if (lY) switch (lY) {
        case GQ:
          return GY;
        case AQ:
          return pY;
        case LQ:
          return CY;
        case mQ:
          return FY;
        case PQ:
          return eY
      }
      return QY
    });
    var XQ = Array.isArray;

    function TQ(YY) {
      return null != YY && function(YY) {
        return "number" == typeof YY && YY > -1 && YY % 1 == 0 && YY <= HY
      }(YY.length) && !SQ(YY)
    }
    var RQ = fQ || function() {
      return !1
    };

    function SQ(YY) {
      var QY = JQ(YY) ? bQ.call(YY) : "";
      return QY == VY || QY == yY
    }

    function JQ(YY) {
      var QY = typeof YY;
      return !!YY && ("object" == QY || "function" == QY)
    }

    function kQ(YY) {
      return TQ(YY) ? gQ(YY) : function(YY) {
        if (!nQ(YY)) return CQ(YY);
        var QY = [];
        for (var bY in Object(YY)) QQ.call(YY, bY) && "constructor" != bY && QY.push(bY);
        return QY
      }(YY)
    }
    YY.exports = function(YY) {
      return uQ(YY, !0, !0)
    }
  },
  44460: (YY, QY, bY) => {
    var lY = bY(44469),
      HY = bY(44476),
      vY = "undefined" !== typeof Float64Array;

    function qY(YY, QY) {
      return YY[0] - QY[0]
    }

    function BY() {
      var YY, QY = this.stride,
        bY = new Array(QY.length);
      for (YY = 0; YY < bY.length; ++YY) bY[YY] = [Math.abs(QY[YY]), YY];
      bY.sort(qY);
      var lY = new Array(bY.length);
      for (YY = 0; YY < lY.length; ++YY) lY[YY] = bY[YY][1];
      return lY
    }

    function VY(YY, QY) {
      var bY = ["View", QY, "d", YY].join("");
      QY < 0 && (bY = "View_Nil" + YY);
      var HY = "generic" === YY;
      if (-1 === QY) {
        var vY = "function " + bY + "(a){this.data=a;};var proto=" + bY + ".prototype;proto.dtype='" + YY + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + bY + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + bY + "(a){return new " + bY + "(a);}";
        return new Function(vY)()
      }
      if (0 === QY) {
        vY = "function " + bY + "(a,d) {this.data = a;this.offset = d};var proto=" + bY + ".prototype;proto.dtype='" + YY + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + bY + "_copy() {return new " + bY + "(this.data,this.offset)};proto.pick=function " + bY + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + bY + "_get(){return " + (HY ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + bY + "_set(v){return " + (HY ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + bY + "(a,b,c,d){return new " + bY + "(a,d)}";
        return new Function("TrivialArray", vY)(yY[YY][0])
      }
      vY = ["'use strict'"];
      var qY = lY(QY),
        VY = qY.map((function(YY) {
          return "i" + YY
        })),
        pY = "this.offset+" + qY.map((function(YY) {
          return "this.stride[" + YY + "]*i" + YY
        })).join("+"),
        ZY = qY.map((function(YY) {
          return "b" + YY
        })).join(","),
        fY = qY.map((function(YY) {
          return "c" + YY
        })).join(",");
      vY.push("function " + bY + "(a," + ZY + "," + fY + ",d){this.data=a", "this.shape=[" + ZY + "]", "this.stride=[" + fY + "]", "this.offset=d|0}", "var proto=" + bY + ".prototype", "proto.dtype='" + YY + "'", "proto.dimension=" + QY), vY.push("Object.defineProperty(proto,'size',{get:function " + bY + "_size(){return " + qY.map((function(YY) {
        return "this.shape[" + YY + "]"
      })).join("*"), "}})"), 1 === QY ? vY.push("proto.order=[0]") : (vY.push("Object.defineProperty(proto,'order',{get:"), QY < 4 ? (vY.push("function " + bY + "_order(){"), 2 === QY ? vY.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === QY && vY.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : vY.push("ORDER})")), vY.push("proto.set=function " + bY + "_set(" + VY.join(",") + ",v){"), HY ? vY.push("return this.data.set(" + pY + ",v)}") : vY.push("return this.data[" + pY + "]=v}"), vY.push("proto.get=function " + bY + "_get(" + VY.join(",") + "){"), HY ? vY.push("return this.data.get(" + pY + ")}") : vY.push("return this.data[" + pY + "]}"), vY.push("proto.index=function " + bY + "_index(", VY.join(), "){return " + pY + "}"), vY.push("proto.hi=function " + bY + "_hi(" + VY.join(",") + "){return new " + bY + "(this.data," + qY.map((function(YY) {
        return ["(typeof i", YY, "!=='number'||i", YY, "<0)?this.shape[", YY, "]:i", YY, "|0"].join("")
      })).join(",") + "," + qY.map((function(YY) {
        return "this.stride[" + YY + "]"
      })).join(",") + ",this.offset)}");
      var CY = qY.map((function(YY) {
          return "a" + YY + "=this.shape[" + YY + "]"
        })),
        oY = qY.map((function(YY) {
          return "c" + YY + "=this.stride[" + YY + "]"
        }));
      vY.push("proto.lo=function " + bY + "_lo(" + VY.join(",") + "){var b=this.offset,d=0," + CY.join(",") + "," + oY.join(","));
      for (var FY = 0; FY < QY; ++FY) vY.push("if(typeof i" + FY + "==='number'&&i" + FY + ">=0){d=i" + FY + "|0;b+=c" + FY + "*d;a" + FY + "-=d}");
      vY.push("return new " + bY + "(this.data," + qY.map((function(YY) {
        return "a" + YY
      })).join(",") + "," + qY.map((function(YY) {
        return "c" + YY
      })).join(",") + ",b)}"), vY.push("proto.step=function " + bY + "_step(" + VY.join(",") + "){var " + qY.map((function(YY) {
        return "a" + YY + "=this.shape[" + YY + "]"
      })).join(",") + "," + qY.map((function(YY) {
        return "b" + YY + "=this.stride[" + YY + "]"
      })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
      for (FY = 0; FY < QY; ++FY) vY.push("if(typeof i" + FY + "==='number'){d=i" + FY + "|0;if(d<0){c+=b" + FY + "*(a" + FY + "-1);a" + FY + "=ceil(-a" + FY + "/d)}else{a" + FY + "=ceil(a" + FY + "/d)}b" + FY + "*=d}");
      vY.push("return new " + bY + "(this.data," + qY.map((function(YY) {
        return "a" + YY
      })).join(",") + "," + qY.map((function(YY) {
        return "b" + YY
      })).join(",") + ",c)}");
      var xY = new Array(QY),
        KY = new Array(QY);
      for (FY = 0; FY < QY; ++FY) xY[FY] = "a[i" + FY + "]", KY[FY] = "b[i" + FY + "]";
      vY.push("proto.transpose=function " + bY + "_transpose(" + VY + "){" + VY.map((function(YY, QY) {
        return YY + "=(" + YY + "===undefined?" + QY + ":" + YY + "|0)"
      })).join(";"), "var a=this.shape,b=this.stride;return new " + bY + "(this.data," + xY.join(",") + "," + KY.join(",") + ",this.offset)}"), vY.push("proto.pick=function " + bY + "_pick(" + VY + "){var a=[],b=[],c=this.offset");
      for (FY = 0; FY < QY; ++FY) vY.push("if(typeof i" + FY + "==='number'&&i" + FY + ">=0){c=(c+this.stride[" + FY + "]*i" + FY + ")|0}else{a.push(this.shape[" + FY + "]);b.push(this.stride[" + FY + "])}");
      return vY.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), vY.push("return function construct_" + bY + "(data,shape,stride,offset){return new " + bY + "(data," + qY.map((function(YY) {
        return "shape[" + YY + "]"
      })).join(",") + "," + qY.map((function(YY) {
        return "stride[" + YY + "]"
      })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", vY.join("\n"))(yY[YY], BY)
    }
    var yY = {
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
    YY.exports = function(YY, QY, bY, lY) {
      if (void 0 === YY) return (0, yY.array[0])([]);
      "number" === typeof YY && (YY = [YY]), void 0 === QY && (QY = [YY.length]);
      var qY = QY.length;
      if (void 0 === bY) {
        bY = new Array(qY);
        for (var BY = qY - 1, pY = 1; BY >= 0; --BY) bY[BY] = pY, pY *= QY[BY]
      }
      if (void 0 === lY) {
        lY = 0;
        for (BY = 0; BY < qY; ++BY) bY[BY] < 0 && (lY -= (QY[BY] - 1) * bY[BY])
      }
      for (var ZY = function(YY) {
          if (HY(YY)) return "buffer";
          if (vY) switch (Object.prototype.toString.call(YY)) {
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
          return Array.isArray(YY) ? "array" : "generic"
        }(YY), fY = yY[ZY]; fY.length <= qY + 1;) fY.push(VY(ZY, fY.length - 1));
      return (0, fY[qY + 1])(YY, QY, bY, lY)
    }
  },
  44690: YY => {
    function QY(YY, QY, bY) {
      for (var lY = YY.length, HY = -1 / 0, vY = 1 / 0, qY = 0; qY < lY; qY++) {
        var BY = (bY[0][qY] - YY[qY]) / QY[qY],
          VY = (bY[1][qY] - YY[qY]) / QY[qY];
        if (BY > VY) {
          var yY = BY;
          BY = VY, VY = yY
        }
        if (VY < HY || BY > vY) return 1 / 0;
        BY > HY && (HY = BY), VY < vY && (vY = VY)
      }
      return HY > vY ? 1 / 0 : HY
    }
    YY.exports = function(YY, bY, lY, HY) {
      var vY = QY(bY, lY, HY);
      if (vY === 1 / 0) YY = null;
      else {
        YY = YY || [];
        for (var qY = 0; qY < bY.length; qY++) YY[qY] = bY[qY] + lY[qY] * vY
      }
      return YY
    }, YY.exports.distance = QY
  },
  42381: (YY, QY, bY) => {
    var lY = bY(42389);

    function HY(YY) {
      for (var QY, bY, HY = 0, vY = YY.length, qY = 0; qY < YY.length;) {
        for (QY = YY[qY], bY = 0; qY < vY && YY[qY] === QY;) ++qY, ++bY;
        HY += lY.log2(bY) / 7 | 0, HY += lY.log2(QY >>> 0) / 7 | 0, HY += 2
      }
      return HY
    }
    QY.size = HY, QY.encode = function(YY, QY) {
      QY || (QY = new Uint8Array(HY(YY)));
      for (var bY, lY, vY = 0, qY = QY.length, BY = 0; BY < YY.length;) {
        for (bY = YY[BY], lY = 0; BY < YY.length && YY[BY] === bY;) ++BY, ++lY;
        for (; vY < qY && lY >= 128;) QY[vY++] = 128 + (127 & lY), lY >>>= 7;
        if (vY >= qY) throw new Error("RLE buffer overflow");
        for (QY[vY++] = lY, bY >>>= 0; vY < qY && bY >= 128;) QY[vY++] = 128 + (127 & bY), bY >>>= 7;
        if (vY >= qY) throw new Error("RLE buffer overflow");
        QY[vY++] = bY
      }
      return QY
    }, QY.decode = function(YY, QY) {
      for (var bY, lY, HY, vY, qY = QY.length, BY = YY.length, VY = 0, yY = 0; yY < BY;) {
        for (bY = 0, lY = 0; yY < BY && YY[yY] >= 128;) bY += (127 & YY[yY++]) << lY, lY += 7;
        if (bY += YY[yY++] << lY, yY >= BY) throw new Error("RLE buffer underrun");
        if (VY + bY > qY) throw new Error("Chunk buffer overflow");
        for (HY = 0, lY = 0; yY < BY && YY[yY] >= 128;) HY += (127 & YY[yY++]) << lY, lY += 7;
        if (yY >= BY) throw new Error("RLE buffer underrun");
        for (HY += YY[yY++] << lY, vY = 0; vY < bY; ++vY) QY[VY++] = HY
      }
      return QY
    }
  },
  42389: (YY, QY) => {
    function bY(YY) {
      var QY = 32;
      return (YY &= -YY) && QY--, 65535 & YY && (QY -= 16), 16711935 & YY && (QY -= 8), 252645135 & YY && (QY -= 4), 858993459 & YY && (QY -= 2), 1431655765 & YY && (QY -= 1), QY
    }
    QY.INT_BITS = 32, QY.INT_MAX = 2147483647, QY.INT_MIN = -1 << 31, QY.sign = function(YY) {
      return (YY > 0) - (YY < 0)
    }, QY.abs = function(YY) {
      var QY = YY >> 31;
      return (YY ^ QY) - QY
    }, QY.min = function(YY, QY) {
      return QY ^ (YY ^ QY) & -(YY < QY)
    }, QY.max = function(YY, QY) {
      return YY ^ (YY ^ QY) & -(YY < QY)
    }, QY.isPow2 = function(YY) {
      return !(YY & YY - 1) && !!YY
    }, QY.log2 = function(YY) {
      var QY, bY;
      return QY = (YY > 65535) << 4, QY |= bY = ((YY >>>= QY) > 255) << 3, QY |= bY = ((YY >>>= bY) > 15) << 2, (QY |= bY = ((YY >>>= bY) > 3) << 1) | (YY >>>= bY) >> 1
    }, QY.log10 = function(YY) {
      return YY >= 1e9 ? 9 : YY >= 1e8 ? 8 : YY >= 1e7 ? 7 : YY >= 1e6 ? 6 : YY >= 1e5 ? 5 : YY >= 1e4 ? 4 : YY >= 1e3 ? 3 : YY >= 100 ? 2 : YY >= 10 ? 1 : 0
    }, QY.popCount = function(YY) {
      return 16843009 * ((YY = (858993459 & (YY -= YY >>> 1 & 1431655765)) + (YY >>> 2 & 858993459)) + (YY >>> 4) & 252645135) >>> 24
    }, QY.countTrailingZeros = bY, QY.nextPow2 = function(YY) {
      return YY += 0 === YY, --YY, YY |= YY >>> 1, YY |= YY >>> 2, YY |= YY >>> 4, YY |= YY >>> 8, (YY |= YY >>> 16) + 1
    }, QY.prevPow2 = function(YY) {
      return YY |= YY >>> 1, YY |= YY >>> 2, YY |= YY >>> 4, YY |= YY >>> 8, (YY |= YY >>> 16) - (YY >>> 1)
    }, QY.parity = function(YY) {
      return YY ^= YY >>> 16, YY ^= YY >>> 8, YY ^= YY >>> 4, 27030 >>> (YY &= 15) & 1
    };
    var lY = new Array(256);
    ! function(YY) {
      for (var QY = 0; QY < 256; ++QY) {
        var bY = QY,
          lY = QY,
          HY = 7;
        for (bY >>>= 1; bY; bY >>>= 1) lY <<= 1, lY |= 1 & bY, --HY;
        YY[QY] = lY << HY & 255
      }
    }(lY), QY.reverse = function(YY) {
      return lY[255 & YY] << 24 | lY[YY >>> 8 & 255] << 16 | lY[YY >>> 16 & 255] << 8 | lY[YY >>> 24 & 255]
    }, QY.interleave2 = function(YY, QY) {
      return (YY = 1431655765 & ((YY = 858993459 & ((YY = 252645135 & ((YY = 16711935 & ((YY &= 65535) | YY << 8)) | YY << 4)) | YY << 2)) | YY << 1)) | (QY = 1431655765 & ((QY = 858993459 & ((QY = 252645135 & ((QY = 16711935 & ((QY &= 65535) | QY << 8)) | QY << 4)) | QY << 2)) | QY << 1)) << 1
    }, QY.deinterleave2 = function(YY, QY) {
      return (YY = 65535 & ((YY = 16711935 & ((YY = 252645135 & ((YY = 858993459 & ((YY = YY >>> QY & 1431655765) | YY >>> 1)) | YY >>> 2)) | YY >>> 4)) | YY >>> 16)) << 16 >> 16
    }, QY.interleave3 = function(YY, QY, bY) {
      return YY = 1227133513 & ((YY = 3272356035 & ((YY = 251719695 & ((YY = 4278190335 & ((YY &= 1023) | YY << 16)) | YY << 8)) | YY << 4)) | YY << 2), (YY |= (QY = 1227133513 & ((QY = 3272356035 & ((QY = 251719695 & ((QY = 4278190335 & ((QY &= 1023) | QY << 16)) | QY << 8)) | QY << 4)) | QY << 2)) << 1) | (bY = 1227133513 & ((bY = 3272356035 & ((bY = 251719695 & ((bY = 4278190335 & ((bY &= 1023) | bY << 16)) | bY << 8)) | bY << 4)) | bY << 2)) << 2
    }, QY.deinterleave3 = function(YY, QY) {
      return (YY = 1023 & ((YY = 4278190335 & ((YY = 251719695 & ((YY = 3272356035 & ((YY = YY >>> QY & 1227133513) | YY >>> 2)) | YY >>> 4)) | YY >>> 8)) | YY >>> 16)) << 22 >> 22
    }, QY.nextCombination = function(YY) {
      var QY = YY | YY - 1;
      return QY + 1 | (~QY & -~QY) - 1 >>> bY(YY) + 1
    }
  },
  43816: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => FY,
      g: () => fY,
      h: () => CY,
      j: () => VY,
      m: () => ZY,
      p: () => pY,
      q: () => yY
    });
    var lY = bY(42582),
      HY = bY(42659),
      vY = bY(42597);
    class qY {
      constructor(YY, QY, bY) {
        this.name = YY, this.from = QY, this.to = bY
      }
      clone() {
        return new qY(this.name, this.from, this.to)
      }
    }
    var BY = bY(42633);
    const VY = Object.freeze(new lY.f(0, 0, 0, 0)),
      yY = Object.freeze(lY.l.Zero()),
      pY = Object.freeze(lY.i.Zero()),
      ZY = Object.freeze(BY.b.Zero()),
      fY = Object.freeze(HY.d.Black()),
      CY = Object.freeze(new HY.f(0, 0, 0, 0)),
      oY = {
        key: 0,
        repeatCount: 0,
        tv: 2
      };
    class FY {
      static _PrepareAnimation(YY, QY, bY, vY, qY, VY, yY, pY) {
        let ZY;
        if (!isNaN(parseFloat(qY)) && isFinite(qY) ? ZY = FY.ANIMATIONTYPE_FLOAT : qY instanceof lY.f ? ZY = FY.ANIMATIONTYPE_QUATERNION : qY instanceof lY.l ? ZY = FY.ANIMATIONTYPE_VECTOR3 : qY instanceof lY.i ? ZY = FY.ANIMATIONTYPE_VECTOR2 : qY instanceof HY.d ? ZY = FY.ANIMATIONTYPE_COLOR3 : qY instanceof HY.f ? ZY = FY.ANIMATIONTYPE_COLOR4 : qY instanceof BY.b && (ZY = FY.ANIMATIONTYPE_SIZE), void 0 == ZY) return null;
        const fY = new FY(YY, QY, bY, ZY, yY),
          CY = [{
            frame: 0,
            value: qY
          }, {
            frame: vY,
            value: VY
          }];
        return fY.setKeys(CY), void 0 !== pY && fY.setEasingFunction(pY), fY
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const YY of this._runtimeAnimations)
          if (!YY.isStopped()) return !0;
        return !1
      }
      constructor(YY, QY, bY, lY, HY, vY) {
        this.name = YY, this.targetProperty = QY, this.framePerSecond = bY, this.dataType = lY, this.tv = HY, this.enableBlending = vY, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = QY.split("."), this.dataType = lY, this.tv = void 0 === HY ? FY.ANIMATIONLOOPMODE_CYCLE : HY, this.uniqueId = FY._UniqueIdGenerator++
      }
      toString(YY) {
        let QY = "Name: " + this.name + ", property: " + this.targetProperty;
        if (QY += ", datatype: " + ["Float", "Rm", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], QY += ", nKeys: " + (this._keys ? this._keys.length : "none"), QY += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), YY) {
          QY += ", Ranges: {";
          let YY = !0;
          for (const bY in this._ranges) YY || (QY += ", "), YY = !1, QY += bY;
          QY += "}"
        }
        return QY
      }
      addEvent(YY) {
        this._events.push(YY), this._events.sort(((YY, QY) => YY.frame - QY.frame))
      }
      removeEvents(YY) {
        for (let QY = 0; QY < this._events.length; QY++) this._events[QY].frame === YY && (this._events.splice(QY, 1), QY--)
      }
      getEvents() {
        return this._events
      }
      createRange(YY, QY, bY) {
        this._ranges[YY] || (this._ranges[YY] = new qY(YY, QY, bY))
      }
      deleteRange(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const bY = this._ranges[YY];
        if (bY) {
          if (QY) {
            const YY = bY.from,
              QY = bY.to;
            for (let bY = this._keys.length - 1; bY >= 0; bY--) this._keys[bY].frame >= YY && this._keys[bY].frame <= QY && this._keys.splice(bY, 1)
          }
          this._ranges[YY] = null
        }
      }
      getRange(YY) {
        return this._ranges[YY]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let YY = 0;
        for (let QY = 0, bY = this._keys.length; QY < bY; QY++) YY < this._keys[QY].frame && (YY = this._keys[QY].frame);
        return YY
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(YY) {
        this._easingFunction = YY
      }
      floatInterpolateFunction(YY, QY, bY) {
        return (0, vY.n)(YY, QY, bY)
      }
      floatInterpolateFunctionWithTangents(YY, QY, bY, lY, HY) {
        return (0, vY.g)(YY, QY, bY, lY, HY)
      }
      quaternionInterpolateFunction(YY, QY, bY) {
        return lY.f.Slerp(YY, QY, bY)
      }
      quaternionInterpolateFunctionWithTangents(YY, QY, bY, HY, vY) {
        return lY.f.Hermite(YY, QY, bY, HY, vY).normalize()
      }
      vector3InterpolateFunction(YY, QY, bY) {
        return lY.l.Lerp(YY, QY, bY)
      }
      vector3InterpolateFunctionWithTangents(YY, QY, bY, HY, vY) {
        return lY.l.Hermite(YY, QY, bY, HY, vY)
      }
      vector2InterpolateFunction(YY, QY, bY) {
        return lY.i.Lerp(YY, QY, bY)
      }
      vector2InterpolateFunctionWithTangents(YY, QY, bY, HY, vY) {
        return lY.i.Hermite(YY, QY, bY, HY, vY)
      }
      sizeInterpolateFunction(YY, QY, bY) {
        return BY.b.Lerp(YY, QY, bY)
      }
      color3InterpolateFunction(YY, QY, bY) {
        return HY.d.Lerp(YY, QY, bY)
      }
      color3InterpolateFunctionWithTangents(YY, QY, bY, lY, vY) {
        return HY.d.Hermite(YY, QY, bY, lY, vY)
      }
      color4InterpolateFunction(YY, QY, bY) {
        return HY.f.Lerp(YY, QY, bY)
      }
      color4InterpolateFunctionWithTangents(YY, QY, bY, lY, vY) {
        return HY.f.Hermite(YY, QY, bY, lY, vY)
      }
      _getKeyValue(YY) {
        return "function" === typeof YY ? YY() : YY
      }
      evaluate(YY) {
        return oY.key = 0, this._interpolate(YY, oY)
      }
      _interpolate(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (QY.tv === FY.ANIMATIONLOOPMODE_CONSTANT && QY.repeatCount > 0) return QY.highLimitValue.clone ? QY.highLimitValue.clone() : QY.highLimitValue;
        const lY = this._keys;
        let HY;
        if (this._coreAnimation) HY = this._coreAnimation._key;
        else {
          const vY = lY.length;
          for (HY = QY.key; HY >= 0 && YY < lY[HY].frame;) --HY;
          for (; HY + 1 <= vY - 1 && YY >= lY[HY + 1].frame;) ++HY;
          if (QY.key = HY, HY < 0) return bY ? void 0 : this._getKeyValue(lY[0].value);
          if (HY + 1 > vY - 1) return bY ? void 0 : this._getKeyValue(lY[vY - 1].value);
          this._key = HY
        }
        const vY = lY[HY],
          qY = lY[HY + 1];
        if (bY && (YY === vY.frame || YY === qY.frame)) return;
        const BY = this._getKeyValue(vY.value),
          oY = this._getKeyValue(qY.value);
        if (1 === vY.interpolation) return qY.frame > YY ? BY : oY;
        const xY = void 0 !== vY.outTangent && void 0 !== qY.inTangent,
          KY = qY.frame - vY.frame;
        let eY = (YY - vY.frame) / KY;
        const DY = vY.easingFunction || this.getEasingFunction();
        switch (DY && (eY = DY.ease(eY)), this.dataType) {
          case FY.ANIMATIONTYPE_FLOAT: {
            const YY = xY ? this.floatInterpolateFunctionWithTangents(BY, vY.outTangent * KY, oY, qY.inTangent * KY, eY) : this.floatInterpolateFunction(BY, oY, eY);
            switch (QY.tv) {
              case FY.ANIMATIONLOOPMODE_CYCLE:
              case FY.ANIMATIONLOOPMODE_CONSTANT:
              case FY.ANIMATIONLOOPMODE_YOYO:
                return YY;
              case FY.ANIMATIONLOOPMODE_RELATIVE:
              case FY.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (QY.offsetValue ?? 0) * QY.repeatCount + YY
            }
            break
          }
          case FY.ANIMATIONTYPE_QUATERNION: {
            const YY = xY ? this.quaternionInterpolateFunctionWithTangents(BY, vY.outTangent.scale(KY), oY, qY.inTangent.scale(KY), eY) : this.quaternionInterpolateFunction(BY, oY, eY);
            switch (QY.tv) {
              case FY.ANIMATIONLOOPMODE_CYCLE:
              case FY.ANIMATIONLOOPMODE_CONSTANT:
              case FY.ANIMATIONLOOPMODE_YOYO:
                return YY;
              case FY.ANIMATIONLOOPMODE_RELATIVE:
              case FY.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return YY.addInPlace((QY.offsetValue || VY).scale(QY.repeatCount))
            }
            return YY
          }
          case FY.ANIMATIONTYPE_VECTOR3: {
            const YY = xY ? this.vector3InterpolateFunctionWithTangents(BY, vY.outTangent.scale(KY), oY, qY.inTangent.scale(KY), eY) : this.vector3InterpolateFunction(BY, oY, eY);
            switch (QY.tv) {
              case FY.ANIMATIONLOOPMODE_CYCLE:
              case FY.ANIMATIONLOOPMODE_CONSTANT:
              case FY.ANIMATIONLOOPMODE_YOYO:
                return YY;
              case FY.ANIMATIONLOOPMODE_RELATIVE:
              case FY.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return YY.add((QY.offsetValue || yY).scale(QY.repeatCount))
            }
            break
          }
          case FY.ANIMATIONTYPE_VECTOR2: {
            const YY = xY ? this.vector2InterpolateFunctionWithTangents(BY, vY.outTangent.scale(KY), oY, qY.inTangent.scale(KY), eY) : this.vector2InterpolateFunction(BY, oY, eY);
            switch (QY.tv) {
              case FY.ANIMATIONLOOPMODE_CYCLE:
              case FY.ANIMATIONLOOPMODE_CONSTANT:
              case FY.ANIMATIONLOOPMODE_YOYO:
                return YY;
              case FY.ANIMATIONLOOPMODE_RELATIVE:
              case FY.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return YY.add((QY.offsetValue || pY).scale(QY.repeatCount))
            }
            break
          }
          case FY.ANIMATIONTYPE_SIZE:
            switch (QY.tv) {
              case FY.ANIMATIONLOOPMODE_CYCLE:
              case FY.ANIMATIONLOOPMODE_CONSTANT:
              case FY.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(BY, oY, eY);
              case FY.ANIMATIONLOOPMODE_RELATIVE:
              case FY.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(BY, oY, eY).add((QY.offsetValue || ZY).scale(QY.repeatCount))
            }
            break;
          case FY.ANIMATIONTYPE_COLOR3: {
            const YY = xY ? this.color3InterpolateFunctionWithTangents(BY, vY.outTangent.scale(KY), oY, qY.inTangent.scale(KY), eY) : this.color3InterpolateFunction(BY, oY, eY);
            switch (QY.tv) {
              case FY.ANIMATIONLOOPMODE_CYCLE:
              case FY.ANIMATIONLOOPMODE_CONSTANT:
              case FY.ANIMATIONLOOPMODE_YOYO:
                return YY;
              case FY.ANIMATIONLOOPMODE_RELATIVE:
              case FY.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return YY.add((QY.offsetValue || fY).scale(QY.repeatCount))
            }
            break
          }
          case FY.ANIMATIONTYPE_COLOR4: {
            const YY = xY ? this.color4InterpolateFunctionWithTangents(BY, vY.outTangent.scale(KY), oY, qY.inTangent.scale(KY), eY) : this.color4InterpolateFunction(BY, oY, eY);
            switch (QY.tv) {
              case FY.ANIMATIONLOOPMODE_CYCLE:
              case FY.ANIMATIONLOOPMODE_CONSTANT:
              case FY.ANIMATIONLOOPMODE_YOYO:
                return YY;
              case FY.ANIMATIONLOOPMODE_RELATIVE:
              case FY.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return YY.add((QY.offsetValue || CY).scale(QY.repeatCount))
            }
            break
          }
          case FY.ANIMATIONTYPE_MATRIX:
            switch (QY.tv) {
              case FY.ANIMATIONLOOPMODE_CYCLE:
              case FY.ANIMATIONLOOPMODE_CONSTANT:
              case FY.ANIMATIONLOOPMODE_YOYO:
                return FY.AllowMatricesInterpolation ? this.matrixInterpolateFunction(BY, oY, eY, QY.workValue) : BY;
              case FY.ANIMATIONLOOPMODE_RELATIVE:
              case FY.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return BY
            }
        }
        return 0
      }
      matrixInterpolateFunction(YY, QY, bY, HY) {
        return FY.AllowMatrixDecomposeForInterpolation ? HY ? (lY.d.DecomposeLerpToRef(YY, QY, bY, HY), HY) : lY.d.DecomposeLerp(YY, QY, bY) : HY ? (lY.d.LerpToRef(YY, QY, bY, HY), HY) : lY.d.Lerp(YY, QY, bY)
      }
      clone() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const QY = new FY(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.tv);
        if (QY.enableBlending = this.enableBlending, QY.blendingSpeed = this.blendingSpeed, this._keys && QY.setKeys(this._keys, !1, YY), this._ranges) {
          QY._ranges = {};
          for (const YY in this._ranges) {
            const bY = this._ranges[YY];
            bY && (QY._ranges[YY] = bY.clone())
          }
        }
        return QY
      }
      setKeys(YY) {
        let QY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = YY;
        else if (this._keys = YY.slice(0), QY)
          for (let bY = 0; bY < this._keys.length; bY++) {
            const YY = this._keys[bY];
            this._keys[bY] = {
              frame: YY.frame,
              value: YY.value.clone ? YY.value.clone() : YY.value,
              inTangent: YY.inTangent && YY.inTangent.clone ? YY.inTangent.clone() : YY.inTangent,
              outTangent: YY.outTangent && YY.outTangent.clone ? YY.outTangent.clone() : YY.outTangent,
              interpolation: YY.interpolation,
              lockedTangent: YY.lockedTangent,
              easingFunction: YY.easingFunction
            }
          }
      }
      createKeyForFrame(YY) {
        oY.key = 0;
        const QY = this._interpolate(YY, oY, !0);
        if (!QY) return this._keys[oY.key].frame === YY ? oY.key : oY.key + 1;
        const bY = {
          frame: YY,
          value: QY.clone ? QY.clone() : QY
        };
        return this._keys.splice(oY.key + 1, 0, bY), oY.key + 1
      }
      serialize() {
        const YY = {};
        YY.name = this.name, YY.property = this.targetProperty, YY.framePerSecond = this.framePerSecond, YY.dataType = this.dataType, YY.loopBehavior = this.tv, YY.enableBlending = this.enableBlending, YY.blendingSpeed = this.blendingSpeed;
        const QY = this.dataType;
        YY.keys = [];
        const bY = this.getKeys();
        for (let lY = 0; lY < bY.length; lY++) {
          const HY = bY[lY],
            vY = {};
          switch (vY.frame = HY.frame, QY) {
            case FY.ANIMATIONTYPE_FLOAT:
              vY.values = [HY.value], void 0 !== HY.inTangent && vY.values.push(HY.inTangent), void 0 !== HY.outTangent && (void 0 === HY.inTangent && vY.values.push(void 0), vY.values.push(HY.outTangent)), void 0 !== HY.interpolation && (void 0 === HY.inTangent && vY.values.push(void 0), void 0 === HY.outTangent && vY.values.push(void 0), vY.values.push(HY.interpolation));
              break;
            case FY.ANIMATIONTYPE_QUATERNION:
            case FY.ANIMATIONTYPE_MATRIX:
            case FY.ANIMATIONTYPE_VECTOR3:
            case FY.ANIMATIONTYPE_COLOR3:
            case FY.ANIMATIONTYPE_COLOR4:
              vY.values = HY.value.nbY(), void 0 != HY.inTangent && vY.values.push(HY.inTangent.nbY()), void 0 != HY.outTangent && (void 0 === HY.inTangent && vY.values.push(void 0), vY.values.push(HY.outTangent.nbY())), void 0 !== HY.interpolation && (void 0 === HY.inTangent && vY.values.push(void 0), void 0 === HY.outTangent && vY.values.push(void 0), vY.values.push(HY.interpolation))
          }
          YY.keys.push(vY)
        }
        YY.TZ = [];
        for (const lY in this._ranges) {
          const QY = this._ranges[lY];
          if (!QY) continue;
          const bY = {};
          bY.name = lY, bY.from = QY.from, bY.to = QY.to, YY.TZ.push(bY)
        }
        return YY
      }
      static _UniversalLerp(YY, QY, bY) {
        const lY = YY.constructor;
        return lY.Lerp ? lY.Lerp(YY, QY, bY) : lY.Slerp ? lY.Slerp(YY, QY, bY) : YY.toFixed ? YY * (1 - bY) + bY * QY : QY
      }
    }
    FY._UniqueIdGenerator = 0, FY.AllowMatricesInterpolation = !1, FY.AllowMatrixDecomposeForInterpolation = !0, FY.InheritOriginalValueFromActiveAnimations = !1, FY.SnippetUrl = "https://snippet.babylonjs.com", FY.ANIMATIONTYPE_FLOAT = 0, FY.ANIMATIONTYPE_VECTOR3 = 1, FY.ANIMATIONTYPE_QUATERNION = 2, FY.ANIMATIONTYPE_MATRIX = 3, FY.ANIMATIONTYPE_COLOR3 = 4, FY.ANIMATIONTYPE_COLOR4 = 7, FY.ANIMATIONTYPE_VECTOR2 = 5, FY.ANIMATIONTYPE_SIZE = 6, FY.ANIMATIONLOOPMODE_RELATIVE = 0, FY.ANIMATIONLOOPMODE_CYCLE = 1, FY.ANIMATIONLOOPMODE_CONSTANT = 2, FY.ANIMATIONLOOPMODE_YOYO = 4, FY.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5
  },
  44764: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY.c,
      g: () => lY.l
    });
    var lY = bY(42751);
    (0, lY.g)()
  },
  43811: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => NY
    });
    var lY, HY = bY(42610),
      vY = bY(42618),
      qY = bY(42421),
      BY = bY(42582),
      VY = bY(42597),
      yY = bY(42849),
      pY = bY(43003),
      ZY = bY(42792),
      fY = bY(42502),
      CY = bY(42584);
    class oY {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(YY) {
        this._zoomStopsAnimation = YY
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(YY) {
        this._idleRotationSpeed = YY
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(YY) {
        this._idleRotationWaitTime = YY
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(YY) {
        this._idleRotationSpinupTime = YY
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
      attach(YY) {
        this._attachedCamera = YY;
        const QY = this._attachedCamera.F_();
        this._onPrePointerObservableObserver = QY.onPrePointerObservable.add((YY => {
          YY.type !== ZY.c.POINTERDOWN ? YY.type === ZY.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = YY.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const YY = fY.e.Now;
          let QY = 0;
          null != this._lastFrameTime && (QY = YY - this._lastFrameTime), this._lastFrameTime = YY, this._applyUserInteraction();
          const bY = YY - this._lastInteractionTime - this._idleRotationWaitTime,
            lY = Math.max(Math.min(bY / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * lY, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (QY / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const YY = this._attachedCamera.F_();
        this._onPrePointerObservableObserver && YY.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(YY) {
        this._lastInteractionTime = YY ?? fY.e.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < CY.e
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let YY = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (YY = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? YY : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = fY.e.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }! function(YY) {
      YY[YY.CW = 0] = "CW", YY[YY.CCW = 1] = "CCW"
    }(lY || (lY = {}));
    class FY {
      constructor() {
        this._easingMode = FY.EASINGMODE_EASEIN
      }
      setEasingMode(YY) {
        const QY = Math.min(Math.max(YY, 0), 2);
        this._easingMode = QY
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(YY) {
        throw new Error("You must implement this method")
      }
      ease(YY) {
        switch (this._easingMode) {
          case FY.EASINGMODE_EASEIN:
            return this.easeInCore(YY);
          case FY.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - YY)
        }
        return YY >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - YY))) + .5 : .5 * this.easeInCore(2 * YY)
      }
    }
    FY.EASINGMODE_EASEIN = 0, FY.EASINGMODE_EASEOUT = 1, FY.EASINGMODE_EASEINOUT = 2;
    var xY = bY(43816);
    class KY {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(YY) {
        if (this._autoTransitionRange === YY) return;
        this._autoTransitionRange = YY;
        const QY = this._attachedCamera;
        QY && (YY ? this._onMeshTargetChangedObserver = QY.onMeshTargetChangedObservable.add((YY => {
          if (YY && (YY.computeWorldMatrix(!0), YY.x_)) {
            const QY = YY.x_().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * QY, this.upperRadiusTransitionRange = .05 * QY
          }
        })) : this._onMeshTargetChangedObserver && QY.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(YY) {
        this._attachedCamera = YY, this._onAfterCheckInputsObserver = YY.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(YY) {
        return !!this._attachedCamera && (this._attachedCamera.radius === YY && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(YY) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (KY.EasingFunction.setEasingMode(KY.EasingMode), this._radiusBounceTransition = xY.c.CreateAnimation("radius", xY.c.ANIMATIONTYPE_FLOAT, 60, KY.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const QY = xY.c.TransitionTo("radius", this._attachedCamera.radius + YY, this._attachedCamera, this._attachedCamera.F_(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        QY && this._animatables.push(QY)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    KY.EasingFunction = new class extends FY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = YY
      }
      easeInCore(YY) {
        const QY = Math.max(0, this.amplitude);
        return Math.pow(YY, 3) - YY * QY * Math.sin(3.141592653589793 * YY)
      }
    }(.3), KY.EasingMode = FY.EASINGMODE_EASEOUT;
    class eY {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new qY.d, this._mode = eY.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(YY) {
        this._mode = YY
      }
      get mode() {
        return this._mode
      }
      set radiusScale(YY) {
        this._radiusScale = YY
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(YY) {
        this._positionScale = YY
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(YY) {
        this._defaultElevation = YY
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(YY) {
        this._elevationReturnTime = YY
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(YY) {
        this._elevationReturnWaitTime = YY
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(YY) {
        this._zoomStopsAnimation = YY
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(YY) {
        this._framingTime = YY
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(YY) {
        this._attachedCamera = YY;
        const QY = this._attachedCamera.F_();
        eY.EasingFunction.setEasingMode(eY.EasingMode), this._onPrePointerObservableObserver = QY.onPrePointerObservable.add((YY => {
          YY.type !== ZY.c.POINTERDOWN ? YY.type === ZY.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = YY.onMeshTargetChangedObservable.add((YY => {
          YY && YY.x_ && this.zoomOnMesh(YY, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = YY.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const YY = this._attachedCamera.F_();
        this._onPrePointerObservableObserver && YY.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        YY.computeWorldMatrix(!0);
        const lY = YY.x_().boundingBox;
        this.zoomOnBoundingInfo(lY.minimumWorld, lY.maximumWorld, QY, bY)
      }
      zoomOnMeshHierarchy(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        YY.computeWorldMatrix(!0);
        const lY = YY.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(lY.min, lY.max, QY, bY)
      }
      zoomOnMeshesHierarchy(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const lY = new BY.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          HY = new BY.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let vY = 0; vY < YY.length; vY++) {
          const QY = YY[vY].getHierarchyBoundingVectors(!0);
          BY.l.CheckExtends(QY.min, lY, HY), BY.l.CheckExtends(QY.max, lY, HY)
        }
        this.zoomOnBoundingInfo(lY, HY, QY, bY)
      }
      zoomOnBoundingInfo(YY, QY) {
        let bY, lY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const vY = YY.y,
          qY = vY + (QY.y - vY) * this._positionScale,
          VY = QY.subtract(YY).scale(.5);
        if (!isFinite(qY)) return !1;
        if (lY) bY = new BY.l(0, qY, 0);
        else {
          const QY = YY.add(VY);
          bY = new BY.l(QY.x, qY, QY.z)
        }
        this._vectorTransition || (this._vectorTransition = xY.c.CreateAnimation("target", xY.c.ANIMATIONTYPE_VECTOR3, 60, eY.EasingFunction)), this._betaIsAnimating = !0;
        let yY = xY.c.TransitionTo("target", bY, this._attachedCamera, this._attachedCamera.F_(), 60, this._vectorTransition, this._framingTime);
        yY && this._animatables.push(yY);
        let pY = 0;
        if (this._mode === eY.FitFrustumSidesMode) {
          const bY = this._calculateLowerRadiusFromModelBoundingSphere(YY, QY);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = VY.length() + this._attachedCamera.minZ), pY = bY
        } else this._mode === eY.IgnoreBoundsSizeMode && (pY = this._calculateLowerRadiusFromModelBoundingSphere(YY, QY), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const bY = QY.subtract(YY).length();
          this._attachedCamera.panningSensibility = 5e3 / bY, this._attachedCamera.wheelPrecision = 100 / pY
        }
        return this._radiusTransition || (this._radiusTransition = xY.c.CreateAnimation("radius", xY.c.ANIMATIONTYPE_FLOAT, 60, eY.EasingFunction)), yY = xY.c.TransitionTo("radius", pY, this._attachedCamera, this._attachedCamera.F_(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), HY && HY(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), yY && this._animatables.push(yY), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(YY, QY) {
        const bY = this._attachedCamera;
        if (!bY) return 0;
        let lY = bY._calculateLowerRadiusFromModelBoundingSphere(YY, QY, this._radiusScale);
        return bY.lowerRadiusLimit && this._mode === eY.IgnoreBoundsSizeMode && (lY = lY < bY.lowerRadiusLimit ? bY.lowerRadiusLimit : lY), bY.upperRadiusLimit && (lY = lY > bY.upperRadiusLimit ? bY.upperRadiusLimit : lY), lY
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const YY = fY.e.Now - this._lastInteractionTime,
          QY = .5 * Math.PI - this._defaultElevation,
          bY = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > bY && YY >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = xY.c.CreateAnimation("beta", xY.c.ANIMATIONTYPE_FLOAT, 60, eY.EasingFunction));
          const YY = xY.c.TransitionTo("beta", QY, this._attachedCamera, this._attachedCamera.F_(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          YY && this._animatables.push(YY)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = fY.e.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    eY.EasingFunction = new class extends FY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = YY
      }
      easeInCore(YY) {
        return this.exponent <= 0 ? YY : (Math.exp(this.exponent * YY) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, eY.EasingMode = FY.EASINGMODE_EASEINOUT, eY.IgnoreBoundsSizeMode = 0, eY.FitFrustumSidesMode = 1;
    var DY = bY(42843),
      GY = bY(42839),
      AY = bY(42871),
      LY = bY(42706);
    let mY = (() => {
        var YY;
        let QY, bY = [],
          lY = [];
        return YY = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, HY.l)(this, bY, [0, 1, 2]), this._pointerInput = (0, HY.l)(this, lY)
          }
          attachControl(YY) {
            YY = LY.f.BackCompatCameraNoPreventDefault(arguments);
            const QY = this.camera.GK(),
              bY = QY.getInputElement();
            let lY = 0,
              HY = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = vY => {
              const qY = vY.event,
                BY = "touch" === qY.pointerType;
              if (vY.type !== ZY.c.POINTERMOVE && -1 === this.buttons.indexOf(qY.button)) return;
              const VY = qY.target;
              if (this._altKey = qY.altKey, this._ctrlKey = qY.ctrlKey, this._metaKey = qY.metaKey, this._shiftKey = qY.shiftKey, this._buttonsPressed = qY.buttons, QY.isPointerLock) {
                const YY = qY.movementX,
                  QY = qY.movementY;
                this.onTouch(null, YY, QY), this._pointA = null, this._pointB = null
              } else {
                if (vY.type !== ZY.c.POINTERDOWN && vY.type !== ZY.c.POINTERDOUBLETAP && BY && this._pointA?.pointerId !== qY.pointerId && this._pointB?.pointerId !== qY.pointerId) return;
                if (vY.type !== ZY.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !BY)
                  if (vY.type === ZY.c.POINTERDOUBLETAP) this.onDoubleTap(qY.pointerType, qY);
                  else if (vY.type !== ZY.c.POINTERUP || this._currentMousePointerIdDown !== qY.pointerId && !BY) {
                  if (vY.type === ZY.c.POINTERMOVE)
                    if (YY || qY.preventDefault(), this._pointA && null === this._pointB) {
                      const YY = qY.clientX - this._pointA.x,
                        QY = qY.clientY - this._pointA.y;
                      this._pointA.x = qY.clientX, this._pointA.y = qY.clientY, this.onTouch(this._pointA, YY, QY)
                    } else if (this._pointA && this._pointB) {
                    const YY = this._pointA.pointerId === qY.pointerId ? this._pointA : this._pointB;
                    YY.x = qY.clientX, YY.y = qY.clientY;
                    const QY = this._pointA.x - this._pointB.x,
                      bY = this._pointA.y - this._pointB.y,
                      BY = QY * QY + bY * bY,
                      VY = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: qY.pointerId,
                        type: vY.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, lY, BY, HY, VY), HY = VY, lY = BY
                  }
                } else {
                  try {
                    VY?.releasePointerCapture(qY.pointerId)
                  } catch (yY) {}
                  BY || (this._pointB = null), QY._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == qY.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == qY.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== lY || HY) && (this.onMultiTouch(this._pointA, this._pointB, lY, 0, HY, null), lY = 0, HY = null), this._currentMousePointerIdDown = -1, this.onButtonUp(qY), YY || qY.preventDefault()
                } else {
                  try {
                    VY?.setPointerCapture(qY.pointerId)
                  } catch (yY) {}
                  if (null === this._pointA) this._pointA = {
                    x: qY.clientX,
                    y: qY.clientY,
                    pointerId: qY.pointerId,
                    type: qY.pointerType,
                    button: qY.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: qY.clientX,
                      y: qY.clientY,
                      pointerId: qY.pointerId,
                      type: qY.pointerType,
                      button: qY.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || BY || (this._currentMousePointerIdDown = qY.pointerId), this.onButtonDown(qY), YY || (qY.preventDefault(), bY && bY.focus())
                }
              }
            }, this._observer = this.camera.F_()._inputManager._addCameraPointerObserver(this._pointerInput, ZY.c.POINTERDOWN | ZY.c.POINTERUP | ZY.c.POINTERMOVE | ZY.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, lY = 0, HY = null, this.onLostFocus()
            }, this._contextMenuBind = YY => this.onContextMenu(YY), bY && bY.addEventListener("contextmenu", this._contextMenuBind, !1);
            const vY = this.camera.F_().GK().getHostWindow();
            vY && LY.f.RegisterTopRootEvents(vY, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const YY = this.camera.F_().GK().getHostWindow();
              YY && LY.f.UnregisterTopRootEvents(YY, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.F_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const YY = this.camera.F_().GK().getInputElement();
                YY && YY.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(YY, QY) {}
          onTouch(YY, QY, bY) {}
          onMultiTouch(YY, QY, bY, lY, HY, vY) {}
          onContextMenu(YY) {
            YY.preventDefault()
          }
          onButtonDown(YY) {}
          onButtonUp(YY) {}
          onLostFocus() {}
        }, (() => {
          const qY = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          QY = [(0, vY.F)()], (0, HY.k)(null, null, QY, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: YY => "buttons" in YY,
              get: YY => YY.buttons,
              set: (YY, QY) => {
                YY.buttons = QY
              }
            },
            metadata: qY
          }, bY, lY), qY && Object.defineProperty(YY, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qY
          })
        })(), YY
      })(),
      PY = (() => {
        var YY;
        let QY, bY, lY, qY = mY,
          BY = [],
          VY = [],
          yY = [],
          pY = [],
          ZY = [],
          fY = [];
        return YY = class extends qY {
          constructor() {
            super(...arguments), this.pinchZoom = (0, HY.l)(this, BY, !0), this.multiTouchPanning = ((0, HY.l)(this, VY), (0, HY.l)(this, yY, !0)), this.multiTouchPanAndZoom = ((0, HY.l)(this, pY), (0, HY.l)(this, ZY, !0)), this._isPinching = ((0, HY.l)(this, fY), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(YY, QY) {}
          _computeMultiTouchPanning(YY, QY) {}
          onMultiTouch(YY, QY, bY, lY, HY, vY) {
            0 === bY && null === HY || 0 === lY && null === vY || (this.multiTouchPanAndZoom ? (this._computePinchZoom(bY, lY), this._computeMultiTouchPanning(HY, vY)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(bY, lY), this._isPinching = !0) : this._computeMultiTouchPanning(HY, vY)) : this.multiTouchPanning ? this._computeMultiTouchPanning(HY, vY) : this.pinchZoom && this._computePinchZoom(bY, lY))
          }
          onButtonUp(YY) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const CY = "function" === typeof Symbol && Symbol.metadata ? Object.create(qY[Symbol.metadata] ?? null) : void 0;
          QY = [(0, vY.F)()], bY = [(0, vY.F)()], lY = [(0, vY.F)()], (0, HY.k)(null, null, QY, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: YY => "pinchZoom" in YY,
              get: YY => YY.pinchZoom,
              set: (YY, QY) => {
                YY.pinchZoom = QY
              }
            },
            metadata: CY
          }, BY, VY), (0, HY.k)(null, null, bY, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: YY => "multiTouchPanning" in YY,
              get: YY => YY.multiTouchPanning,
              set: (YY, QY) => {
                YY.multiTouchPanning = QY
              }
            },
            metadata: CY
          }, yY, pY), (0, HY.k)(null, null, lY, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: YY => "multiTouchPanAndZoom" in YY,
              get: YY => YY.multiTouchPanAndZoom,
              set: (YY, QY) => {
                YY.multiTouchPanAndZoom = QY
              }
            },
            metadata: CY
          }, ZY, fY), CY && Object.defineProperty(YY, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: CY
          })
        })(), YY
      })(),
      rY = (() => {
        var YY;
        let QY, bY, lY, qY, BY, VY, yY, pY = PY,
          ZY = [],
          fY = [],
          CY = [],
          oY = [],
          FY = [],
          xY = [],
          KY = [],
          eY = [],
          DY = [],
          GY = [],
          AY = [],
          LY = [],
          mY = [],
          rY = [];
        return YY = class extends pY {
          constructor() {
            super(...arguments), this.buttons = (0, HY.l)(this, ZY, [0, 1, 2]), this.angularSensibilityX = ((0, HY.l)(this, fY), (0, HY.l)(this, CY, 1e3)), this.angularSensibilityY = ((0, HY.l)(this, oY), (0, HY.l)(this, FY, 1e3)), this.pinchPrecision = ((0, HY.l)(this, xY), (0, HY.l)(this, KY, 12)), this.pinchDeltaPercentage = ((0, HY.l)(this, eY), (0, HY.l)(this, DY, 0)), this.useNaturalPinchZoom = ((0, HY.l)(this, GY), (0, HY.l)(this, AY, !1)), this.panningSensibility = ((0, HY.l)(this, LY), (0, HY.l)(this, mY, 1e3)), this.pinchInwards = ((0, HY.l)(this, rY), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(YY, QY) {
            if (YY && QY) {
              const bY = QY.x - YY.x,
                lY = QY.y - YY.y,
                HY = this.camera.movement.input.getEntry("pointer", "pan"),
                vY = HY?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== vY && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -bY * vY, this.camera.movement.panAccumulatedPixels.y += lY * vY)
            }
          }
          _computePinchZoom(QY, bY) {
            const lY = this.camera.radius || YY.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = lY * Math.sqrt(QY) / Math.sqrt(bY);
            else if (this.pinchDeltaPercentage) {
              const YY = .001 * (bY - QY) * lY * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += YY
            } else {
              const YY = (bY - QY) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += YY
            }
          }
          onTouch(YY, QY, bY) {
            const lY = this._activeEntry ?? (this.camera.GK().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (lY)
              if ("pan" === lY.interaction) {
                const YY = lY.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== YY && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -QY * YY, this.camera.movement.panAccumulatedPixels.y += bY * YY)
              } else if ("rotate" === lY.interaction) {
              const YY = lY.xJ ?? lY.sensitivity ?? 1 / this.angularSensibilityX,
                HY = lY.LJ ?? lY.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -QY * YY, this.camera.movement.rotationAccumulatedPixels.y += -bY * HY
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(YY, QY, bY, lY, HY, vY) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(lY) - Math.sqrt(bY)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(YY, QY, bY, lY, HY, vY)
          }
          onButtonDown(YY) {
            this._pointerConditions.button = YY.button, this._pointerModifiers.ctrl = YY.ctrlKey, this._pointerModifiers.alt = YY.altKey, this._pointerModifiers.shift = YY.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(YY)
          }
          onButtonUp(YY) {
            this._activeEntry = null, super.onButtonUp(YY)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const PY = "function" === typeof Symbol && Symbol.metadata ? Object.create(pY[Symbol.metadata] ?? null) : void 0;
          QY = [(0, vY.F)()], bY = [(0, vY.F)()], lY = [(0, vY.F)()], qY = [(0, vY.F)()], BY = [(0, vY.F)()], VY = [(0, vY.F)()], yY = [(0, vY.F)()], (0, HY.k)(null, null, QY, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: YY => "buttons" in YY,
              get: YY => YY.buttons,
              set: (YY, QY) => {
                YY.buttons = QY
              }
            },
            metadata: PY
          }, ZY, fY), (0, HY.k)(null, null, bY, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: YY => "angularSensibilityX" in YY,
              get: YY => YY.angularSensibilityX,
              set: (YY, QY) => {
                YY.angularSensibilityX = QY
              }
            },
            metadata: PY
          }, CY, oY), (0, HY.k)(null, null, lY, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: YY => "angularSensibilityY" in YY,
              get: YY => YY.angularSensibilityY,
              set: (YY, QY) => {
                YY.angularSensibilityY = QY
              }
            },
            metadata: PY
          }, FY, xY), (0, HY.k)(null, null, qY, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: YY => "pinchPrecision" in YY,
              get: YY => YY.pinchPrecision,
              set: (YY, QY) => {
                YY.pinchPrecision = QY
              }
            },
            metadata: PY
          }, KY, eY), (0, HY.k)(null, null, BY, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: YY => "pinchDeltaPercentage" in YY,
              get: YY => YY.pinchDeltaPercentage,
              set: (YY, QY) => {
                YY.pinchDeltaPercentage = QY
              }
            },
            metadata: PY
          }, DY, GY), (0, HY.k)(null, null, VY, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: YY => "useNaturalPinchZoom" in YY,
              get: YY => YY.useNaturalPinchZoom,
              set: (YY, QY) => {
                YY.useNaturalPinchZoom = QY
              }
            },
            metadata: PY
          }, AY, LY), (0, HY.k)(null, null, yY, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: YY => "panningSensibility" in YY,
              get: YY => YY.panningSensibility,
              set: (YY, QY) => {
                YY.panningSensibility = QY
              }
            },
            metadata: PY
          }, mY, rY), PY && Object.defineProperty(YY, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PY
          })
        })(), YY.MinimumRadiusForPinch = .001, YY
      })();
    AY.b.ArcRotateCameraPointersInput = rY;
    var jY = bY(42801);
    let cY = (() => {
      var YY;
      let QY, bY, lY, qY, VY, yY, pY, ZY, fY, CY, oY, FY = [],
        xY = [],
        KY = [],
        eY = [],
        DY = [],
        GY = [],
        AY = [],
        mY = [],
        PY = [],
        rY = [],
        cY = [],
        hY = [],
        wY = [],
        dY = [],
        gY = [],
        zY = [],
        iY = [],
        uY = [],
        OY = [],
        WY = [],
        tY = [];
      return YY = class {
        constructor() {
          this.camera = (0, HY.l)(this, FY), this.keysUp = (0, HY.l)(this, xY, [38]), this.keysDown = ((0, HY.l)(this, KY), (0, HY.l)(this, eY, [40])), this.keysLeft = ((0, HY.l)(this, DY), (0, HY.l)(this, GY, [37])), this.keysRight = ((0, HY.l)(this, AY), (0, HY.l)(this, mY, [39])), this.keysReset = ((0, HY.l)(this, PY), (0, HY.l)(this, rY, [220])), this.keysZoomIn = ((0, HY.l)(this, cY), (0, HY.l)(this, hY, [187, 107])), this.keysZoomOut = ((0, HY.l)(this, wY), (0, HY.l)(this, dY, [189, 109])), this.panningSensibility = ((0, HY.l)(this, gY), (0, HY.l)(this, zY, 50)), this.zoomingSensibility = ((0, HY.l)(this, iY), (0, HY.l)(this, uY, 25)), this.angularSpeed = ((0, HY.l)(this, OY), (0, HY.l)(this, WY, .01)), this._useAltToZoom = ((0, HY.l)(this, tY), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new BY.i, this._panDirection = new BY.i
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(YY) {
          this._useAltToZoom = YY, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const YY = this.camera.movement.input,
            QY = YY.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && QY ? YY.inputMap.splice(YY.inputMap.indexOf(QY), 1) : this._useAltToZoom && !QY && YY.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(YY) {
          YY = LY.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.F_(), this._engine = this._scene.GK(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((QY => {
            const bY = QY.event;
            if (!bY.metaKey)
              if (QY.type === jY.b.KEYDOWN) {
                if (this._ctrlPressed = bY.ctrlKey, this._altPressed = bY.altKey, -1 !== this.keysUp.indexOf(bY.keyCode) || -1 !== this.keysDown.indexOf(bY.keyCode) || -1 !== this.keysLeft.indexOf(bY.keyCode) || -1 !== this.keysRight.indexOf(bY.keyCode) || -1 !== this.keysReset.indexOf(bY.keyCode) || -1 !== this.keysZoomIn.indexOf(bY.keyCode) || -1 !== this.keysZoomOut.indexOf(bY.keyCode)) {
                  -1 === this._keys.indexOf(bY.keyCode) && this._keys.push(bY.keyCode), bY.preventDefault && (YY || bY.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(bY.keyCode) || -1 !== this.keysDown.indexOf(bY.keyCode) || -1 !== this.keysLeft.indexOf(bY.keyCode) || -1 !== this.keysRight.indexOf(bY.keyCode) || -1 !== this.keysReset.indexOf(bY.keyCode) || -1 !== this.keysZoomIn.indexOf(bY.keyCode) || -1 !== this.keysZoomOut.indexOf(bY.keyCode)) {
              const QY = this._keys.indexOf(bY.keyCode);
              QY >= 0 && this._keys.splice(QY, 1), bY.preventDefault && (YY || bY.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const YY = this.camera,
              QY = YY.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const bY = this._rotateDirection.set(0, 0),
              lY = this._panDirection.set(0, 0);
            let HY = 0,
              vY = 0;
            for (let qY = 0; qY < this._keys.length; qY++) {
              const BY = this._keys[qY];
              if (this._keyboardConditions.key = BY, -1 === this.keysReset.indexOf(BY)) {
                const YY = QY.resolveInteraction("keyboard", this._keyboardConditions);
                if (YY)
                  if ("pan" === YY.interaction) vY = Math.max(vY, YY.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(BY) ? lY.x -= 1 : -1 !== this.keysRight.indexOf(BY) ? lY.x += 1 : -1 !== this.keysUp.indexOf(BY) ? lY.y += 1 : -1 !== this.keysDown.indexOf(BY) && (lY.y -= 1);
                  else if ("zoom" === YY.interaction) {
                  const bY = YY.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(BY) || -1 !== this.keysZoomIn.indexOf(BY) ? QY.handlers.zoom(bY) : -1 === this.keysDown.indexOf(BY) && -1 === this.keysZoomOut.indexOf(BY) || QY.handlers.zoom(-bY)
                } else "rotate" === YY.interaction && (HY = Math.max(HY, YY.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(BY) ? bY.x -= 1 : -1 !== this.keysRight.indexOf(BY) ? bY.x += 1 : -1 !== this.keysUp.indexOf(BY) ? bY.y -= 1 : -1 !== this.keysDown.indexOf(BY) && (bY.y += 1))
              } - 1 !== this.keysReset.indexOf(BY) && YY.useInputToRestoreState && YY.restoreState()
            }
            0 === bY.x && 0 === bY.y || (bY.normalize().scaleInPlace(HY), QY.handlers.rotate(bY.x, bY.y)), 0 === lY.x && 0 === lY.y || (lY.normalize().scaleInPlace(vY), QY.handlers.pan(lY.x, lY.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const BY = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        QY = [(0, vY.F)()], bY = [(0, vY.F)()], lY = [(0, vY.F)()], qY = [(0, vY.F)()], VY = [(0, vY.F)()], yY = [(0, vY.F)()], pY = [(0, vY.F)()], ZY = [(0, vY.F)()], fY = [(0, vY.F)()], CY = [(0, vY.F)()], oY = [(0, vY.F)()], (0, HY.k)(YY, null, oY, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: YY => "useAltToZoom" in YY,
            get: YY => YY.useAltToZoom
          },
          metadata: BY
        }, null, FY), (0, HY.k)(null, null, QY, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysUp" in YY,
            get: YY => YY.keysUp,
            set: (YY, QY) => {
              YY.keysUp = QY
            }
          },
          metadata: BY
        }, xY, KY), (0, HY.k)(null, null, bY, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysDown" in YY,
            get: YY => YY.keysDown,
            set: (YY, QY) => {
              YY.keysDown = QY
            }
          },
          metadata: BY
        }, eY, DY), (0, HY.k)(null, null, lY, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysLeft" in YY,
            get: YY => YY.keysLeft,
            set: (YY, QY) => {
              YY.keysLeft = QY
            }
          },
          metadata: BY
        }, GY, AY), (0, HY.k)(null, null, qY, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysRight" in YY,
            get: YY => YY.keysRight,
            set: (YY, QY) => {
              YY.keysRight = QY
            }
          },
          metadata: BY
        }, mY, PY), (0, HY.k)(null, null, VY, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysReset" in YY,
            get: YY => YY.keysReset,
            set: (YY, QY) => {
              YY.keysReset = QY
            }
          },
          metadata: BY
        }, rY, cY), (0, HY.k)(null, null, yY, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysZoomIn" in YY,
            get: YY => YY.keysZoomIn,
            set: (YY, QY) => {
              YY.keysZoomIn = QY
            }
          },
          metadata: BY
        }, hY, wY), (0, HY.k)(null, null, pY, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: YY => "keysZoomOut" in YY,
            get: YY => YY.keysZoomOut,
            set: (YY, QY) => {
              YY.keysZoomOut = QY
            }
          },
          metadata: BY
        }, dY, gY), (0, HY.k)(null, null, ZY, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: YY => "panningSensibility" in YY,
            get: YY => YY.panningSensibility,
            set: (YY, QY) => {
              YY.panningSensibility = QY
            }
          },
          metadata: BY
        }, zY, iY), (0, HY.k)(null, null, fY, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: YY => "zoomingSensibility" in YY,
            get: YY => YY.zoomingSensibility,
            set: (YY, QY) => {
              YY.zoomingSensibility = QY
            }
          },
          metadata: BY
        }, uY, OY), (0, HY.k)(null, null, CY, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: YY => "angularSpeed" in YY,
            get: YY => YY.angularSpeed,
            set: (YY, QY) => {
              YY.angularSpeed = QY
            }
          },
          metadata: BY
        }, WY, tY), BY && Object.defineProperty(YY, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: BY
        })
      })(), YY
    })();
    AY.b.ArcRotateCameraKeyboardMoveInput = cY;
    var hY = bY(42820),
      wY = bY(42806);
    let dY = (() => {
      var YY;
      let QY, bY, lY, qY = [],
        yY = [],
        pY = [],
        fY = [],
        oY = [],
        FY = [];
      return YY = class {
        constructor() {
          this.wheelPrecision = (0, HY.l)(this, qY, 3), this.zoomToMouseLocation = ((0, HY.l)(this, yY), (0, HY.l)(this, pY, !1)), this.wheelDeltaPercentage = ((0, HY.l)(this, fY), (0, HY.l)(this, oY, 0)), this.customComputeDeltaFromMouseWheel = ((0, HY.l)(this, FY), null), this._viewOffset = new BY.l(0, 0, 0), this._globalOffset = new BY.l(0, 0, 0), this._inertialPanning = BY.l.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(YY, QY) {
          let bY;
          const lY = .01 * YY * this.wheelDeltaPercentage * QY;
          return bY = YY > 0 ? lY / (1 + this.wheelDeltaPercentage) : lY * (1 + this.wheelDeltaPercentage), bY
        }
        attachControl(YY) {
          YY = LY.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = QY => {
            if (QY.type !== ZY.c.POINTERWHEEL) return;
            const bY = QY.event;
            let lY;
            const HY = bY.deltaMode === wY.e.DOM_DELTA_LINE ? 40 : 1,
              vY = -bY.deltaY * HY;
            if (this.customComputeDeltaFromMouseWheel) lY = this.customComputeDeltaFromMouseWheel(vY, this, bY);
            else if (this.wheelDeltaPercentage) {
              if (lY = this._computeDeltaFromMouseWheelLegacyEvent(vY, this.camera.radius), lY > 0) {
                const YY = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let QY = this.camera.radius,
                  bY = YY + lY;
                for (let lY = 0; lY < 20 && !(QY <= bY) && !(Math.abs(bY * this.camera.inertia) < .001); lY++) QY -= bY, bY *= this.camera.inertia;
                QY = (0, VY.e)(QY, 0, Number.MAX_VALUE), lY = this._computeDeltaFromMouseWheelLegacyEvent(vY, QY)
              }
            } else {
              const YY = this.camera.movement.input.getEntry("wheel", "zoom");
              lY = vY * (YY?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            lY && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(lY)) : this.camera.movement.zoomAccumulatedPixels += lY), bY.preventDefault && (YY || bY.preventDefault())
          }, this._observer = this.camera.F_()._inputManager._addCameraPointerObserver(this._wheel, ZY.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.W8(0)
        }
        detachControl() {
          this._observer && (this.camera.F_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const YY = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(YY.inertialAlphaOffset) + Math.abs(YY.inertialBetaOffset) + Math.abs(YY.inertialRadiusOffset)) {
            this._updateHitPlane(), YY.target.addInPlace(this._inertialPanning), YY.radius -= this._zoomToMouseRadiusOffset;
            const QY = YY.movement.getFrameIndependentDecay(YY.inertia);
            this._inertialPanning.scaleInPlace(QY), this._zoomToMouseRadiusOffset *= QY, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < CY.e && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const YY = this.camera,
            QY = YY.target.subtract(YY.position);
          this._hitPlane = hY.b.FromPositionAndNormal(YY.target, QY)
        }
        _getPosition() {
          const YY = this.camera,
            QY = YY.F_(),
            bY = QY.createPickingRay(QY.pointerX, QY.pointerY, BY.d.Identity(), YY, !1);
          0 === YY.targetScreenOffset.x && 0 === YY.targetScreenOffset.y || (this._viewOffset.set(YY.targetScreenOffset.x, YY.targetScreenOffset.y, 0), YY.getViewMatrix().invertToRef(YY._cameraTransformMatrix), this._globalOffset = BY.l.TransformNormal(this._viewOffset, YY._cameraTransformMatrix), bY.origin.addInPlace(this._globalOffset));
          let lY = 0;
          return this._hitPlane && (lY = bY.intersectsPlane(this._hitPlane) ?? 0), bY.origin.addInPlace(bY.direction.scaleInPlace(lY))
        }
        _zoomToMouse(YY) {
          const QY = this.camera,
            bY = 1 - QY.inertia,
            lY = QY.movement.getFrameIndependentInputScale(QY.inertia);
          if (QY.lowerRadiusLimit) {
            const HY = QY.lowerRadiusLimit ?? 0;
            QY.radius - (this._zoomToMouseRadiusOffset + YY * lY) / bY < HY && (YY = ((QY.radius - HY) * bY - this._zoomToMouseRadiusOffset) / lY)
          }
          if (QY.upperRadiusLimit) {
            const HY = QY.upperRadiusLimit ?? 0;
            QY.radius - (this._zoomToMouseRadiusOffset + YY * lY) / bY > HY && (YY = ((QY.radius - HY) * bY - this._zoomToMouseRadiusOffset) / lY)
          }
          const HY = YY / bY / QY.radius,
            vY = this._getPosition(),
            qY = BY.h.Rm[6];
          vY.subtractToRef(QY.target, qY), qY.scaleInPlace(HY), qY.scaleInPlace(bY), qY.scaleInPlace(lY), this._inertialPanning.addInPlace(qY), this._zoomToMouseRadiusOffset += YY * lY
        }
        _zeroIfClose(YY) {
          Math.abs(YY.x) < CY.e && (YY.x = 0), Math.abs(YY.y) < CY.e && (YY.y = 0), Math.abs(YY.z) < CY.e && (YY.z = 0)
        }
      }, (() => {
        const BY = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        QY = [(0, vY.F)()], bY = [(0, vY.F)()], lY = [(0, vY.F)()], (0, HY.k)(null, null, QY, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: YY => "wheelPrecision" in YY,
            get: YY => YY.wheelPrecision,
            set: (YY, QY) => {
              YY.wheelPrecision = QY
            }
          },
          metadata: BY
        }, qY, yY), (0, HY.k)(null, null, bY, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: YY => "zoomToMouseLocation" in YY,
            get: YY => YY.zoomToMouseLocation,
            set: (YY, QY) => {
              YY.zoomToMouseLocation = QY
            }
          },
          metadata: BY
        }, pY, fY), (0, HY.k)(null, null, lY, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: YY => "wheelDeltaPercentage" in YY,
            get: YY => YY.wheelDeltaPercentage,
            set: (YY, QY) => {
              YY.wheelDeltaPercentage = QY
            }
          },
          metadata: BY
        }, oY, FY), BY && Object.defineProperty(YY, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: BY
        })
      })(), YY
    })();
    AY.b.ArcRotateCameraMouseWheelInput = dY;
    var gY, zY, iY = bY(42479);
    class uY extends AY.d {
      constructor(YY) {
        super(YY)
      }
      addMouseWheel() {
        return this.add(new dY), this
      }
      addPointers() {
        return this.add(new rY), this
      }
      addKeyboard() {
        return this.add(new cY), this
      }
    }(gY = uY.prototype).addVRDeviceOrientation ?? (gY.addVRDeviceOrientation = (0, iY.e)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (zY = uY.prototype).addGamepad ?? (zY.addGamepad = (0, iY.e)("ArcRotateCameraInputsManager", "addGamepad"));
    var OY = bY(42601),
      WY = bY(42860),
      tY = bY(42865);
    class EY extends WY.d {
      constructor(YY, QY, bY) {
        super(YY, QY, bY), this.input = new tY.d({
          pan: (YY, QY) => {
            this.panAccumulatedPixels.x += YY, this.panAccumulatedPixels.y += QY
          },
          rotate: (YY, QY) => {
            this.rotationAccumulatedPixels.x += YY, this.rotationAccumulatedPixels.y += QY
          },
          zoom: YY => {
            this.zoomAccumulatedPixels += YY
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

    function UY(YY, QY) {
      return isNaN(YY) ? QY : YY
    }
    let NY = (() => {
        var YY;
        let QY, bY, lY, yY, ZY, fY, FY, xY, AY, mY, PY, rY, jY, cY, hY, wY, dY, gY, zY, iY, OY, WY, tY, NY, IY, sY, nY, MY, aY = GY.c,
          XY = [],
          TY = [],
          RY = [],
          SY = [],
          JY = [],
          kY = [],
          YQ = [],
          QQ = [],
          bQ = [],
          lQ = [],
          HQ = [],
          vQ = [],
          qQ = [],
          BQ = [],
          VQ = [],
          yQ = [],
          pQ = [],
          ZQ = [],
          fQ = [],
          CQ = [],
          oQ = [],
          FQ = [],
          xQ = [],
          KQ = [],
          eQ = [],
          DQ = [],
          GQ = [],
          AQ = [],
          LQ = [],
          mQ = [],
          PQ = [],
          rQ = [],
          jQ = [],
          cQ = [],
          hQ = [],
          wQ = [],
          dQ = [],
          gQ = [],
          zQ = [],
          iQ = [],
          uQ = [],
          OQ = [],
          WQ = [],
          tQ = [],
          EQ = [],
          UQ = [],
          NQ = [];
        return YY = class extends aY {
          get target() {
            return this.LZ
          }
          set target(YY) {
            this.setTarget(YY)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(YY) {
            YY && this.setTarget(YY)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(YY) {
            this.setPosition(YY)
          }
          set upVector(YY) {
            this._upToYMatrix || (this._yToUpMatrix = new BY.d, this._upToYMatrix = new BY.d, this._upVector = BY.l.Zero()), YY.normalize(), this._upVector.K3(YY), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            BY.d.RotationAlignToRef(BY.l.UpReadOnly, this._upVector, this._yToUpMatrix), BY.d.RotationAlignToRef(this._upVector, BY.l.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const YY = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(YY) < this._rotationEpsilon ? 0 : YY
          }
          set inertialAlphaOffset(YY) {
            this._inertialAlphaOffset = YY, 0 === YY && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const YY = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(YY) < this._rotationEpsilon ? 0 : YY
          }
          set inertialBetaOffset(YY) {
            this._inertialBetaOffset = YY, 0 === YY && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const YY = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(YY) < this._rotationEpsilon ? 0 : YY
          }
          set inertialRadiusOffset(YY) {
            this._inertialRadiusOffset = YY, 0 === YY && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(YY) {
            this._panningInertia = YY, this.movement && (this.movement.panInertia = YY)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(YY) {
            this._inertia = YY, this.movement && (this.movement.rotationInertia = YY, this.movement.zoomInertia = YY)
          }
          get angularSensibilityX() {
            const YY = this.inputs.attached.pointers;
            return YY ? YY.angularSensibilityX : 0
          }
          set angularSensibilityX(YY) {
            const QY = this.inputs.attached.pointers;
            QY && (QY.angularSensibilityX = YY)
          }
          get angularSensibilityY() {
            const YY = this.inputs.attached.pointers;
            return YY ? YY.angularSensibilityY : 0
          }
          set angularSensibilityY(YY) {
            const QY = this.inputs.attached.pointers;
            QY && (QY.angularSensibilityY = YY)
          }
          get pinchPrecision() {
            const YY = this.inputs.attached.pointers;
            return YY ? YY.pinchPrecision : 0
          }
          set pinchPrecision(YY) {
            const QY = this.inputs.attached.pointers;
            QY && (QY.pinchPrecision = YY)
          }
          get pinchDeltaPercentage() {
            const YY = this.inputs.attached.pointers;
            return YY ? YY.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(YY) {
            const QY = this.inputs.attached.pointers;
            QY && (QY.pinchDeltaPercentage = YY)
          }
          get useNaturalPinchZoom() {
            const YY = this.inputs.attached.pointers;
            return !!YY && YY.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(YY) {
            const QY = this.inputs.attached.pointers;
            QY && (QY.useNaturalPinchZoom = YY)
          }
          get panningSensibility() {
            const YY = this.inputs.attached.pointers;
            return YY ? YY.panningSensibility : 0
          }
          set panningSensibility(YY) {
            const QY = this.inputs.attached.pointers;
            QY && (QY.panningSensibility = YY)
          }
          get keysUp() {
            const YY = this.inputs.attached.keyboard;
            return YY ? YY.keysUp : []
          }
          set keysUp(YY) {
            const QY = this.inputs.attached.keyboard;
            QY && (QY.keysUp = YY)
          }
          get keysDown() {
            const YY = this.inputs.attached.keyboard;
            return YY ? YY.keysDown : []
          }
          set keysDown(YY) {
            const QY = this.inputs.attached.keyboard;
            QY && (QY.keysDown = YY)
          }
          get keysLeft() {
            const YY = this.inputs.attached.keyboard;
            return YY ? YY.keysLeft : []
          }
          set keysLeft(YY) {
            const QY = this.inputs.attached.keyboard;
            QY && (QY.keysLeft = YY)
          }
          get keysRight() {
            const YY = this.inputs.attached.keyboard;
            return YY ? YY.keysRight : []
          }
          set keysRight(YY) {
            const QY = this.inputs.attached.keyboard;
            QY && (QY.keysRight = YY)
          }
          get wheelPrecision() {
            const YY = this.inputs.attached.mousewheel;
            return YY ? YY.wheelPrecision : 0
          }
          set wheelPrecision(YY) {
            const QY = this.inputs.attached.mousewheel;
            QY && (QY.wheelPrecision = YY)
          }
          get zoomToMouseLocation() {
            const YY = this.inputs.attached.mousewheel;
            return !!YY && YY.zoomToMouseLocation
          }
          set zoomToMouseLocation(YY) {
            const QY = this.inputs.attached.mousewheel;
            QY && (QY.zoomToMouseLocation = YY)
          }
          get wheelDeltaPercentage() {
            const YY = this.inputs.attached.mousewheel;
            return YY ? YY.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(YY) {
            const QY = this.inputs.attached.mousewheel;
            QY && (QY.wheelDeltaPercentage = YY)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(YY) {
            this._useCtrlForPanningInternal = YY;
            const QY = this.movement.input,
              bY = QY.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !YY && bY ? QY.inputMap.splice(QY.inputMap.indexOf(bY), 1) : YY && !bY && QY.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const lY = QY.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !YY && lY ? QY.inputMap.splice(QY.inputMap.indexOf(lY), 1) : YY && !lY && QY.addEntry({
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
          set _panningMouseButton(YY) {
            this._panningMouseButtonInternal = YY;
            const QY = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            QY && (QY.button = YY)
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
          set useBouncingBehavior(YY) {
            YY !== this.useBouncingBehavior && (YY ? (this._bouncingBehavior = new KY, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(YY) {
            YY !== this.useFramingBehavior && (YY ? (this._framingBehavior = new eY, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(YY) {
            YY !== this.useAutoRotationBehavior && (YY ? (this._autoRotationBehavior = new oY, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(YY, QY, bY, lY, vY, VY) {
            var yY;
            let pY = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(YY, BY.l.Zero(), VY, pY), yY = this, this.alpha = ((0, HY.l)(this, XY), (0, HY.l)(this, TY, void 0)), this.beta = ((0, HY.l)(this, RY), (0, HY.l)(this, SY, void 0)), this.radius = ((0, HY.l)(this, JY), (0, HY.l)(this, kY, void 0)), this.overrideCloneAlphaBetaRadius = ((0, HY.l)(this, YQ), (0, HY.l)(this, QQ, void 0)), this.LZ = ((0, HY.l)(this, bQ), (0, HY.l)(this, lQ, void 0)), this._targetHost = ((0, HY.l)(this, HQ), (0, HY.l)(this, vQ, void 0)), this._upToYMatrix = (0, HY.l)(this, qQ), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, HY.l)(this, BQ, null), this.upperAlphaLimit = ((0, HY.l)(this, VQ), (0, HY.l)(this, yQ, null)), this.lowerBetaLimit = ((0, HY.l)(this, pQ), (0, HY.l)(this, ZQ, .01)), this.upperBetaLimit = ((0, HY.l)(this, fQ), (0, HY.l)(this, CQ, Math.PI - .01)), this.lowerRadiusLimit = ((0, HY.l)(this, oQ), (0, HY.l)(this, FQ, null)), this.upperRadiusLimit = ((0, HY.l)(this, xQ), (0, HY.l)(this, KQ, null)), this.lowerTargetYLimit = ((0, HY.l)(this, eQ), (0, HY.l)(this, DQ, -1 / 0)), this.inertialPanningX = ((0, HY.l)(this, GQ), (0, HY.l)(this, AQ, 0)), this.inertialPanningY = ((0, HY.l)(this, LQ), (0, HY.l)(this, mQ, 0)), this.pinchToPanMaxDistance = ((0, HY.l)(this, PQ), (0, HY.l)(this, rQ, 20)), this.panningDistanceLimit = ((0, HY.l)(this, jQ), (0, HY.l)(this, cQ, null)), this.panningOriginTarget = ((0, HY.l)(this, hQ), (0, HY.l)(this, wQ, BY.l.Zero())), this._panningInertia = ((0, HY.l)(this, dQ), .9), this._inertia = .9, this.zoomOnFactor = (0, HY.l)(this, gQ, 1), this.targetScreenOffset = ((0, HY.l)(this, zQ), (0, HY.l)(this, iQ, BY.i.Zero())), this.allowUpsideDown = ((0, HY.l)(this, uQ), (0, HY.l)(this, OQ, !0)), this.useInputToRestoreState = ((0, HY.l)(this, WQ), (0, HY.l)(this, tQ, !0)), this.restoreStateInterpolationFactor = ((0, HY.l)(this, EQ), (0, HY.l)(this, UQ, 0)), this._currentInterpolationFactor = ((0, HY.l)(this, NQ), 0), this._viewMatrix = new BY.d, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new BY.l(1, 1, 0), this._transformedDirection = new BY.l, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new qY.d, this.checkCollisions = !1, this.collisionRadius = new BY.l(.5, .5, .5), this._previousPosition = BY.l.Zero(), this._collisionVelocity = BY.l.Zero(), this._newPosition = BY.l.Zero(), this._computationVector = BY.l.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new BY.l(NaN, NaN, NaN), this._goalTargetScreenOffset = new BY.i(NaN, NaN), this._onCollisionPositionChange = function(YY, QY) {
              let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              bY ? (yY.setPosition(QY), yY.Vo && yY.Vo(bY)) : yY._previousPosition.K3(yY._position);
              const lY = Math.cos(yY.alpha),
                HY = Math.sin(yY.alpha),
                vY = Math.cos(yY.beta);
              let qY = Math.sin(yY.beta);
              0 === qY && (qY = 1e-4);
              const BY = yY._getTargetPosition();
              yY._computationVector.TbY(yY.radius * lY * qY, yY.radius * vY, yY.radius * HY * qY), BY.addToRef(yY._computationVector, yY._newPosition), yY._position.K3(yY._newPosition);
              let VY = yY.upVector;
              yY.allowUpsideDown && yY.beta < 0 && (VY = VY.clone(), VY = VY.bC()), yY._computeViewMatrix(yY._position, BY, VY), yY._viewMatrix.addAtIndex(12, yY.targetScreenOffset.x), yY._viewMatrix.addAtIndex(13, yY.targetScreenOffset.y), yY._collisionTriggered = !1
            }, this.LZ = BY.l.Zero(), vY && this.setTarget(vY), this.alpha = QY, this.beta = bY, this.radius = lY, this.getViewMatrix(), this.inputs = new uY(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new EY(this.F_(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.LZ = new BY.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = BY.i.Zero()
          }
          _updateCache(YY) {
            YY || super._updateCache(), this._cache.LZ.K3(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.K3(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const YY = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? YY.addToRef(this._targetBoundingCenter, this.LZ) : this.LZ.K3(YY)
            }
            const YY = this._getLockedTargetPosition();
            return YY || this.LZ
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > CY.e && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              vY = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != vY ? this._currentInterpolationFactor = vY : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = UY(YY, this._goalAlpha), this._goalBeta = UY(QY, this._goalBeta), this._goalRadius = UY(bY, this._goalRadius), this._goalTarget.set(UY(lY.x, this._goalTarget.x), UY(lY.y, this._goalTarget.y), UY(lY.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(UY(HY.x, this._goalTargetScreenOffset.x), UY(HY.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, VY.e)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, VY.e)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, VY.e)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, VY.e)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.LZ.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(YY, QY) {
            let bY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const HY = arguments;
            QY = LY.f.BackCompatCameraNoPreventDefault(HY), this._useCtrlForPanning = bY, this._panningMouseButton = lY, "boolean" === typeof HY[0] && (HY.length > 1 && (this._useCtrlForPanning = HY[1]), HY.length > 2 && (this._panningMouseButton = HY[2])), this.inputs.attachElement(QY), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(YY, QY, bY) {
            const lY = this.invertRotation ? -1 : 1;
            let HY = YY * this._calculateHandednessMultiplier();
            this.beta < 0 && (HY *= -1), this.alpha += HY * lY, this.beta += QY * lY, this.radius -= bY
          }
          _applyPanDelta(YY, QY) {
            const bY = BY.h.Rm[0].TbY(YY, QY, QY);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), bY.multiplyInPlace(this.panningAxis), BY.l.TransformNormalToRef(bY, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const YY = this.upVector,
                QY = BY.l.CrossToRef(this._transformedDirection, YY, this._transformedDirection);
              BY.l.CrossToRef(YY, QY, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.LZ);
                BY.l.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.LZ.K3(this._transformedDirection)
              } else {
                if (this.parent) {
                  const YY = BY.h.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(YY), YY.transposeToRef(YY), BY.l.TransformCoordinatesToRef(this._transformedDirection, YY, this._transformedDirection)
                }
                this.LZ.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let YY = !1;
            this.movement.computeCurrentFrameDeltas();
            const QY = this.movement.rotationDeltaCurrentFrame,
              bY = this.movement.zoomDeltaCurrentFrame,
              lY = this.movement.panDeltaCurrentFrame;
            if (0 === QY.x && 0 === QY.y && 0 === bY && 0 === lY.x && 0 === lY.y || (YY = !0, 0 === QY.x && 0 === QY.y && 0 === bY || this._applyRotationAndZoomDelta(QY.x, QY.y, bY), 0 === lY.x && 0 === lY.y || this._applyPanDelta(lY.x, lY.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), YY = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const QY = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < QY && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < QY && (this.inertialPanningY = 0), YY = !0
            }
            if (YY) this.stopInterpolation();
            else if (this._isInterpolating) {
              let YY = !1;
              const QY = this._scene.GK().getDeltaTime() / 1e3,
                bY = 1 - Math.pow(2, -QY / this._currentInterpolationFactor),
                lY = UY(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const QY = BY.h.Rm[0].set(UY(this._goalTarget.x, this.LZ.x), UY(this._goalTarget.y, this.LZ.y), UY(this._goalTarget.z, this.LZ.z));
                BY.l.LerpToRef(this.target, QY, bY, this.LZ), 10 * BY.l.Distance(this.target, QY) / lY < CY.e ? (this._goalTarget.set(NaN, NaN, NaN), this.target.K3(QY), this.setTarget(this.target, !1, !0, !0)) : YY = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const QY = BY.f.RotationAlphaBetaGammaToRef(UY(this._goalAlpha, this.alpha), UY(this._goalBeta, this.beta), 0, BY.h.Quaternion[0]),
                  lY = BY.f.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, BY.h.Quaternion[1]),
                  HY = BY.f.SlerpToRef(lY, QY, bY, BY.h.Quaternion[2]);
                HY.normalize();
                const vY = HY.toAlphaBetaGammaToRef(BY.h.Rm[0]);
                if (this.alpha = vY.x, this.beta = vY.y, HY.isApprox(QY, CY.e / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const YY = QY.toAlphaBetaGammaToRef(BY.h.Rm[0]);
                  this.alpha = YY.x, this.beta = YY.y
                } else YY = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (lY - this.radius) * bY, Math.abs(lY / this.radius - 1) < CY.e ? (this._goalRadius = NaN, this.radius = lY) : YY = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const QY = BY.h.Vector2[0].set(UY(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), UY(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                BY.i.LerpToRef(this.targetScreenOffset, QY, bY, this.targetScreenOffset), BY.i.Distance(this.targetScreenOffset, QY) < CY.e ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.K3(QY)) : YY = !0
              }
              this._isInterpolating = YY
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || BY.l.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const YY = this.alpha;
            var QY, bY;
            this.alpha = function(YY) {
              let QY = Math.PI / 2;
              return 0 === YY.x && 0 === YY.z || (QY = Math.acos(YY.x / Math.sqrt(Math.pow(YY.x, 2) + Math.pow(YY.z, 2)))), YY.z < 0 && (QY = 2 * Math.PI - QY), QY
            }(this._computationVector), this.beta = (QY = this._computationVector.y, bY = this.radius, Math.acos(QY / bY));
            const lY = Math.round((YY - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * lY * Math.PI, this._checkLimits()
          }
          setPosition(YY) {
            this._position.equals(YY) || (this._position.K3(YY), this.rebuildAnglesAndRadius())
          }
          setTarget(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (lY = this.overrideCloneAlphaBetaRadius ?? lY, YY.computeWorldMatrix) QY && YY.x_ ? this._targetBoundingCenter = YY.x_().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, YY.computeWorldMatrix(), this._targetHost = YY, this.LZ = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const QY = YY,
                lY = this._getTargetPosition();
              if (lY && !bY && lY.equals(QY)) return;
              this._targetHost = null, this.LZ = QY, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            lY || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const YY = Math.cos(this.alpha),
              QY = Math.sin(this.alpha),
              bY = Math.cos(this.beta);
            let lY = Math.sin(this.beta);
            0 === lY && (lY = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const HY = this._getTargetPosition();
            if (this._computationVector.TbY(this.radius * YY * lY, this.radius * bY, this.radius * QY * lY), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || BY.l.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), HY.addToRef(this._computationVector, this._newPosition), this.F_().collisionsEnabled && this.checkCollisions) {
              const YY = this.F_().collisionCoordinator;
              this._collider || (this._collider = YY.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, YY.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.K3(this._newPosition);
              let YY = this.upVector;
              this.allowUpsideDown && lY < 0 && (YY = YY.bC()), this._computeViewMatrix(this._position, HY, YY), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.K3(HY), this._viewMatrix
          }
          zoomOn(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            YY = YY || this.F_().meshes;
            const bY = pY.d.MinMax(YY);
            let lY = this._calculateLowerRadiusFromModelBoundingSphere(bY.min, bY.max);
            if (lY = Math.max(Math.min(lY, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = lY * this.zoomOnFactor, this.mode === DY.e.ORTHOGRAPHIC_CAMERA) {
              const YY = this.F_().GK().getAspectRatio(this),
                QY = lY * this.zoomOnFactor / 2;
              this.orthoLeft = -QY * YY, this.orthoRight = QY * YY, this.orthoBottom = -QY, this.orthoTop = QY
            }
            this.focusOn({
              min: bY.min,
              max: bY.max,
              distance: lY
            }, QY)
          }
          focusOn(YY) {
            let QY, bY, lY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === YY.min) {
              const lY = YY || this.F_().meshes;
              QY = pY.d.MinMax(lY), bY = BY.l.Distance(QY.min, QY.max)
            } else {
              QY = YY, bY = YY.distance
            }
            this.LZ = pY.d.Center(QY), lY || (this.maxZ = 2 * bY)
          }
          createRigCamera(QY, bY) {
            let lY = 0;
            switch (this.cameraRigMode) {
              case DY.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case DY.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case DY.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case DY.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case DY.e.RIG_MODE_VR:
                lY = this._cameraRigParams.stereoHalfAngle * (0 === bY ? 1 : -1);
                break;
              case DY.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                lY = this._cameraRigParams.stereoHalfAngle * (0 === bY ? -1 : 1)
            }
            const HY = new YY(QY, this.alpha + lY, this.beta, this.radius, this.LZ, this.F_());
            return HY._cameraRigParams = {}, HY.isRigCamera = !0, HY.rigParent = this, HY.upVector = this.upVector, HY.mode = this.mode, HY.orthoLeft = this.orthoLeft, HY.orthoRight = this.orthoRight, HY.orthoBottom = this.orthoBottom, HY.orthoTop = this.orthoTop, HY
          }
          _updateRigCameras() {
            const YY = this._rigCameras[0],
              QY = this._rigCameras[1];
            switch (YY.beta = QY.beta = this.beta, this.cameraRigMode) {
              case DY.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case DY.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case DY.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case DY.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case DY.e.RIG_MODE_VR:
                YY.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, QY.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case DY.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                YY.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, QY.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(YY, QY) {
            let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const lY = BY.l.Distance(YY, QY),
              HY = this.F_().GK().getAspectRatio(this),
              vY = Math.tan(this.fov / 2),
              qY = vY * HY,
              VY = .5 * lY * bY,
              yY = VY * Math.sqrt(1 + 1 / (qY * qY)),
              pY = VY * Math.sqrt(1 + 1 / (vY * vY));
            return Math.max(yY, pY)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const qY = "function" === typeof Symbol && Symbol.metadata ? Object.create(aY[Symbol.metadata] ?? null) : void 0;
          QY = [(0, vY.F)()], bY = [(0, vY.F)()], lY = [(0, vY.F)()], yY = [(0, vY.F)()], ZY = [(0, vY.C)("target")], fY = [(0, vY.u)("targetHost")], FY = [(0, vY.F)()], xY = [(0, vY.F)()], AY = [(0, vY.F)()], mY = [(0, vY.F)()], PY = [(0, vY.F)()], rY = [(0, vY.F)()], jY = [(0, vY.F)()], cY = [(0, vY.F)()], hY = [(0, vY.F)()], wY = [(0, vY.F)()], dY = [(0, vY.F)()], gY = [(0, vY.F)()], zY = [(0, vY.F)()], iY = [(0, vY.F)()], OY = [(0, vY.C)()], WY = [(0, vY.F)()], tY = [(0, vY.F)()], NY = [(0, vY.F)()], IY = [(0, vY.B)()], sY = [(0, vY.F)()], nY = [(0, vY.F)()], MY = [(0, vY.F)()], (0, HY.k)(YY, null, FY, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: YY => "inertialAlphaOffset" in YY,
              get: YY => YY.inertialAlphaOffset
            },
            metadata: qY
          }, null, XY), (0, HY.k)(YY, null, xY, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: YY => "inertialBetaOffset" in YY,
              get: YY => YY.inertialBetaOffset
            },
            metadata: qY
          }, null, XY), (0, HY.k)(YY, null, AY, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: YY => "inertialRadiusOffset" in YY,
              get: YY => YY.inertialRadiusOffset
            },
            metadata: qY
          }, null, XY), (0, HY.k)(YY, null, WY, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: YY => "panningInertia" in YY,
              get: YY => YY.panningInertia
            },
            metadata: qY
          }, null, XY), (0, HY.k)(YY, null, tY, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: YY => "zoomToMouseLocation" in YY,
              get: YY => YY.zoomToMouseLocation
            },
            metadata: qY
          }, null, XY), (0, HY.k)(null, null, QY, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: YY => "alpha" in YY,
              get: YY => YY.alpha,
              set: (YY, QY) => {
                YY.alpha = QY
              }
            },
            metadata: qY
          }, TY, RY), (0, HY.k)(null, null, bY, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: YY => "beta" in YY,
              get: YY => YY.beta,
              set: (YY, QY) => {
                YY.beta = QY
              }
            },
            metadata: qY
          }, SY, JY), (0, HY.k)(null, null, lY, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: YY => "radius" in YY,
              get: YY => YY.radius,
              set: (YY, QY) => {
                YY.radius = QY
              }
            },
            metadata: qY
          }, kY, YQ), (0, HY.k)(null, null, yY, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: YY => "overrideCloneAlphaBetaRadius" in YY,
              get: YY => YY.overrideCloneAlphaBetaRadius,
              set: (YY, QY) => {
                YY.overrideCloneAlphaBetaRadius = QY
              }
            },
            metadata: qY
          }, QQ, bQ), (0, HY.k)(null, null, ZY, {
            kind: "field",
            name: "LZ",
            static: !1,
            private: !1,
            access: {
              has: YY => "LZ" in YY,
              get: YY => YY.LZ,
              set: (YY, QY) => {
                YY.LZ = QY
              }
            },
            metadata: qY
          }, lQ, HQ), (0, HY.k)(null, null, fY, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: YY => "_targetHost" in YY,
              get: YY => YY._targetHost,
              set: (YY, QY) => {
                YY._targetHost = QY
              }
            },
            metadata: qY
          }, vQ, qQ), (0, HY.k)(null, null, mY, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: YY => "lowerAlphaLimit" in YY,
              get: YY => YY.lowerAlphaLimit,
              set: (YY, QY) => {
                YY.lowerAlphaLimit = QY
              }
            },
            metadata: qY
          }, BQ, VQ), (0, HY.k)(null, null, PY, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: YY => "upperAlphaLimit" in YY,
              get: YY => YY.upperAlphaLimit,
              set: (YY, QY) => {
                YY.upperAlphaLimit = QY
              }
            },
            metadata: qY
          }, yQ, pQ), (0, HY.k)(null, null, rY, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: YY => "lowerBetaLimit" in YY,
              get: YY => YY.lowerBetaLimit,
              set: (YY, QY) => {
                YY.lowerBetaLimit = QY
              }
            },
            metadata: qY
          }, ZQ, fQ), (0, HY.k)(null, null, jY, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: YY => "upperBetaLimit" in YY,
              get: YY => YY.upperBetaLimit,
              set: (YY, QY) => {
                YY.upperBetaLimit = QY
              }
            },
            metadata: qY
          }, CQ, oQ), (0, HY.k)(null, null, cY, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: YY => "lowerRadiusLimit" in YY,
              get: YY => YY.lowerRadiusLimit,
              set: (YY, QY) => {
                YY.lowerRadiusLimit = QY
              }
            },
            metadata: qY
          }, FQ, xQ), (0, HY.k)(null, null, hY, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: YY => "upperRadiusLimit" in YY,
              get: YY => YY.upperRadiusLimit,
              set: (YY, QY) => {
                YY.upperRadiusLimit = QY
              }
            },
            metadata: qY
          }, KQ, eQ), (0, HY.k)(null, null, wY, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: YY => "lowerTargetYLimit" in YY,
              get: YY => YY.lowerTargetYLimit,
              set: (YY, QY) => {
                YY.lowerTargetYLimit = QY
              }
            },
            metadata: qY
          }, DQ, GQ), (0, HY.k)(null, null, dY, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: YY => "inertialPanningX" in YY,
              get: YY => YY.inertialPanningX,
              set: (YY, QY) => {
                YY.inertialPanningX = QY
              }
            },
            metadata: qY
          }, AQ, LQ), (0, HY.k)(null, null, gY, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: YY => "inertialPanningY" in YY,
              get: YY => YY.inertialPanningY,
              set: (YY, QY) => {
                YY.inertialPanningY = QY
              }
            },
            metadata: qY
          }, mQ, PQ), (0, HY.k)(null, null, zY, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: YY => "pinchToPanMaxDistance" in YY,
              get: YY => YY.pinchToPanMaxDistance,
              set: (YY, QY) => {
                YY.pinchToPanMaxDistance = QY
              }
            },
            metadata: qY
          }, rQ, jQ), (0, HY.k)(null, null, iY, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: YY => "panningDistanceLimit" in YY,
              get: YY => YY.panningDistanceLimit,
              set: (YY, QY) => {
                YY.panningDistanceLimit = QY
              }
            },
            metadata: qY
          }, cQ, hQ), (0, HY.k)(null, null, OY, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: YY => "panningOriginTarget" in YY,
              get: YY => YY.panningOriginTarget,
              set: (YY, QY) => {
                YY.panningOriginTarget = QY
              }
            },
            metadata: qY
          }, wQ, dQ), (0, HY.k)(null, null, NY, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: YY => "zoomOnFactor" in YY,
              get: YY => YY.zoomOnFactor,
              set: (YY, QY) => {
                YY.zoomOnFactor = QY
              }
            },
            metadata: qY
          }, gQ, zQ), (0, HY.k)(null, null, IY, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: YY => "targetScreenOffset" in YY,
              get: YY => YY.targetScreenOffset,
              set: (YY, QY) => {
                YY.targetScreenOffset = QY
              }
            },
            metadata: qY
          }, iQ, uQ), (0, HY.k)(null, null, sY, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: YY => "allowUpsideDown" in YY,
              get: YY => YY.allowUpsideDown,
              set: (YY, QY) => {
                YY.allowUpsideDown = QY
              }
            },
            metadata: qY
          }, OQ, WQ), (0, HY.k)(null, null, nY, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: YY => "useInputToRestoreState" in YY,
              get: YY => YY.useInputToRestoreState,
              set: (YY, QY) => {
                YY.useInputToRestoreState = QY
              }
            },
            metadata: qY
          }, tQ, EQ), (0, HY.k)(null, null, MY, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: YY => "restoreStateInterpolationFactor" in YY,
              get: YY => YY.restoreStateInterpolationFactor,
              set: (YY, QY) => {
                YY.restoreStateInterpolationFactor = QY
              }
            },
            metadata: qY
          }, UQ, NQ), qY && Object.defineProperty(YY, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qY
          })
        })(), YY
      })(),
      IY = !1;
    IY || (IY = !0, yY.e.AddNodeConstructor("ArcRotateCamera", ((YY, QY) => () => new NY(YY, 0, 0, 1, BY.l.Zero(), QY))), (0, OY.h)("BABYLON.ArcRotateCamera", NY))
  },
  44737: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => DY
    });
    var lY = bY(42610),
      HY = bY(42618),
      vY = bY(42490),
      qY = bY(42582),
      BY = bY(42603),
      VY = bY(44742),
      yY = bY(42601),
      pY = bY(42421),
      ZY = bY(42642),
      fY = bY(42414),
      CY = bY(42441),
      oY = bY(42665),
      FY = bY(42628),
      xY = bY(42686);
    var KY = bY(42493);
    let eY = !1;
    let DY = (() => {
        var YY;
        let QY, bY, yY, DY, GY, AY, LY, mY, PY, rY = BY.d,
          jY = [],
          cY = [],
          hY = [],
          wY = [],
          dY = [],
          gY = [],
          zY = [],
          iY = [],
          uY = [],
          OY = [],
          WY = [],
          tY = [],
          EY = [],
          UY = [],
          NY = [];
        return YY = class extends rY {
          set boundingBoxSize(YY) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(YY)) return;
            this._boundingBoxSize = YY;
            const QY = this.F_();
            QY && QY.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(YY) {
            this._rotationY = YY, this.setReflectionTextureMatrix(qY.d.RotationY(this._rotationY))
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
          constructor(YY, QY) {
            let bY, HY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              vY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              BY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              yY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              ZY = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              DY = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              GY = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              AY = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              LY = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              mY = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              PY = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              rY = arguments.length > 13 ? arguments[13] : void 0,
              IY = arguments.length > 14 ? arguments[14] : void 0;
            super(QY), this._delayedOnLoad = (0, lY.l)(this, jY), this.onLoadObservable = new pY.d, this.url = (0, lY.l)(this, cY, void 0), this.boundingBoxPosition = ((0, lY.l)(this, hY), (0, lY.l)(this, wY, qY.l.Zero())), this._boundingBoxSize = (0, lY.l)(this, dY), this._rotationY = 0, this._files = (0, lY.l)(this, gY, null), this._forcedExtension = ((0, lY.l)(this, zY), (0, lY.l)(this, iY, null)), this._extensions = ((0, lY.l)(this, uY), (0, lY.l)(this, OY, null)), this._textureMatrix = ((0, lY.l)(this, WY), (0, lY.l)(this, tY, void 0)), this._textureMatrixRefraction = ((0, lY.l)(this, EY), (0, lY.l)(this, UY, new qY.d)), this._format = (0, lY.l)(this, NY), this._buffer = null, eY || (eY = !0, KY.e.prototype._partialLoadFile = function(YY, QY, bY, lY) {
              let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(YY, (YY => {
                bY[QY] = YY, bY._internalCount++, 6 === bY._internalCount && lY(bY)
              }), void 0, void 0, !0, ((YY, QY) => {
                HY && YY && HY(YY.status + " " + YY.statusText, QY)
              }))
            }, KY.e.prototype._cascadeLoadFiles = function(YY, QY, bY) {
              let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const HY = [];
              HY._internalCount = 0;
              for (let vY = 0; vY < 6; vY++) this._partialLoadFile(bY[vY], vY, HY, QY, lY)
            }, KY.e.prototype._cascadeLoadImgs = function(YY, QY, bY, lY) {
              let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                vY = arguments.length > 5 ? arguments[5] : void 0;
              const qY = [];
              qY._internalCount = 0;
              for (let BY = 0; BY < 6; BY++) this._partialLoadImg(lY[BY], BY, qY, YY, QY, bY, HY, vY)
            }, KY.e.prototype._partialLoadImg = function(YY, QY, bY, lY, HY, vY) {
              let qY = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                BY = arguments.length > 7 ? arguments[7] : void 0;
              const VY = (0, FY.c)();
              (0, oY.i)(YY, (YY => {
                bY[QY] = YY, bY._internalCount++, lY && lY.removePendingData(VY), 6 === bY._internalCount && vY && vY(HY, bY)
              }), ((YY, QY) => {
                lY && lY.removePendingData(VY), qY && qY(YY, QY)
              }), lY ? lY.offlineProvider : null, BY), lY && lY.addPendingData(VY)
            }, KY.e.prototype.createCubeTextureBase = function(YY, QY, bY, lY) {
              let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                qY = arguments.length > 6 ? arguments[6] : void 0,
                BY = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                VY = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                yY = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                pY = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                ZY = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                oY = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                FY = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                KY = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                eY = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const DY = ZY || new fY.b(this, 7);
              DY.isCube = !0, DY.url = YY, DY.generateMipMaps = !lY, DY._lodGenerationScale = yY, DY._lodGenerationOffset = pY, DY._useSRGBBuffer = !!KY && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!lY), DY !== ZY && (DY.label = YY.substring(0, 60)), this._doNotHandleContextLost || (DY._extension = BY, DY._files = bY, DY._buffer = eY);
              const GY = YY;
              this._transformTextureUrl && !ZY && (YY = this._transformTextureUrl(YY));
              const AY = BY ?? function(YY) {
                  const QY = YY.split("?")[0],
                    bY = QY.lastIndexOf(".");
                  return bY > -1 ? QY.substring(bY).toLowerCase() : ""
                }(YY),
                LY = (0, xY.d)(AY),
                mY = (YY, QY) => {
                  DY.dispose(), vY ? vY(YY, QY) : YY && CY.e.Warn(YY)
                },
                PY = (vY, ZY) => {
                  YY === GY ? vY && mY(vY.status + " " + vY.statusText, ZY) : (CY.e.Warn(`Failed to load ${YY}, falling back to the ${GY}`), this.createCubeTextureBase(GY, QY, bY, !!lY, HY, mY, qY, BY, VY, yY, pY, DY, oY, FY, KY, eY))
                };
              if (LY) LY.then((lY => {
                const vY = YY => {
                  oY && oY(DY, YY), lY.loadCubeData(YY, DY, VY, HY, ((YY, QY) => {
                    mY(YY, QY)
                  }))
                };
                eY ? vY(eY) : bY && 6 === bY.length ? lY.supportCascades ? this._cascadeLoadFiles(QY, (YY => vY(YY.map((YY => new Uint8Array(YY))))), bY, mY) : mY("Textures type does not support cascades.") : this._loadFile(YY, (YY => vY(new Uint8Array(YY))), void 0, QY ? QY.offlineProvider || null : void 0, !0, PY)
              }));
              else {
                if (!bY || 0 === bY.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(QY, DY, ((YY, QY) => {
                  FY && FY(YY, QY)
                }), bY, mY)
              }
              return this._internalTexturesCache.push(DY), DY
            }), this.name = YY, this.url = YY, this._noMipmap = vY, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = qY.d.Identity(), this.coordinatesMode = VY.f.CUBIC_MODE;
            let sY = null;
            null === HY || Array.isArray(HY) ? (this._noMipmap = vY, this._format = DY, this._createPolynomials = LY, bY = HY, this._loaderOptions = rY, this._useSRGBBuffer = IY, this._lodScale = mY, this._lodOffset = PY) : (bY = HY.extensions ?? null, this._noMipmap = HY.noMipmap ?? !1, BY = HY.files ?? null, sY = HY.buffer ?? null, this._format = HY.format ?? 5, GY = HY.prefiltered ?? !1, AY = HY.forcedExtension ?? null, this._createPolynomials = HY.createPolynomials ?? !1, this._lodScale = HY.lodScale ?? .8, this._lodOffset = HY.lodOffset ?? 0, this._loaderOptions = HY.loaderOptions, this._useSRGBBuffer = HY.useSRGBBuffer, this._sphericalPolynomialTargetSize = HY.sphericalPolynomialTargetSize ?? 0, yY = HY.onLoad ?? null, ZY = HY.onError ?? null), (YY || BY) && this.updateURL(YY, AY, yY, GY, ZY, bY, this.F_()?.useDelayedTextureLoading, BY, sY)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              qY = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              BY = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              VY = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = YY), this.url = YY, QY && (this._forcedExtension = QY);
            const yY = YY.lastIndexOf("."),
              pY = QY || (yY > -1 ? YY.substring(yY).toLowerCase() : ""),
              ZY = 0 === pY.indexOf(".dds"),
              fY = 0 === pY.indexOf(".env"),
              CY = 0 === pY.indexOf(".basis");
            if (fY ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = lY, lY && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), BY) this._files = BY;
            else if (CY || fY || ZY || vY || (vY = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, vY) {
              for (let QY = 0; QY < vY.length; QY++) this._files.push(YY + vY[QY]);
              this._extensions = vY
            }
            this._buffer = VY, qY ? (this.delayLoadState = 4, this._delayedOnLoad = bY, this._delayedOnError = HY) : this._loadTexture(bY, HY)
          }
          delayLoad(YY) {
            4 === this.delayLoadState && (YY && (this._forcedExtension = YY), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(YY) {
            if (YY.updateFlag === this._textureMatrix.updateFlag) return;
            if (YY.isIdentity() !== this._textureMatrix.isIdentity() && this.F_()?.markAllMaterialsAsDirty(1, (YY => -1 !== YY.getActiveTextures().indexOf(this))), this._textureMatrix = YY, !this.F_()?.useRightHandedSystem) return;
            const QY = qY.h.Rm[0],
              bY = qY.h.Quaternion[0],
              lY = qY.h.Rm[1];
            this._textureMatrix.decompose(QY, bY, lY), bY.z *= -1, bY.w *= -1, qY.d.ComposeToRef(QY, bY, lY, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.F_()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const bY = this.F_(),
              lY = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const HY = () => {
                this.onLoadObservable.notifyObservers(this), lY && (lY.dispose(), this.F_()?.markAllMaterialsAsDirty(1)), YY && YY()
              },
              qY = (YY, bY) => {
                this._loadingError = !0, this._errorObject = {
                  message: YY,
                  exception: bY
                }, QY && QY(YY, bY), VY.f.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? vY.c.SetImmediate((() => HY())) : this._texture.onLoadedObservable.add((() => HY())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, bY, this._lodScale, this._lodOffset, YY, qY, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, bY, this._files, this._noMipmap, YY, qY, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let QY = 0;
            const bY = this.irradianceTexture,
              lY = ZY.e.Clone((() => {
                const bY = new YY(this.url, this.F_() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return QY = bY.uniqueId, bY
              }), this);
            return lY.uniqueId = QY, bY && !this.irradianceTexture && (this.irradianceTexture = bY), lY
          }
        }, (() => {
          const vY = "function" === typeof Symbol && Symbol.metadata ? Object.create(rY[Symbol.metadata] ?? null) : void 0;
          QY = [(0, HY.F)()], bY = [(0, HY.C)()], yY = [(0, HY.C)()], DY = [(0, HY.F)("rotationY")], GY = [(0, HY.F)("files")], AY = [(0, HY.F)("forcedExtension")], LY = [(0, HY.F)("extensions")], mY = [(0, HY.t)("textureMatrix")], PY = [(0, HY.t)("textureMatrixRefraction")], (0, lY.k)(YY, null, yY, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: YY => "boundingBoxSize" in YY,
              get: YY => YY.boundingBoxSize
            },
            metadata: vY
          }, null, jY), (0, lY.k)(YY, null, DY, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: YY => "rotationY" in YY,
              set: (YY, QY) => {
                YY.rotationY = QY
              }
            },
            metadata: vY
          }, null, jY), (0, lY.k)(null, null, QY, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: YY => "url" in YY,
              get: YY => YY.url,
              set: (YY, QY) => {
                YY.url = QY
              }
            },
            metadata: vY
          }, cY, hY), (0, lY.k)(null, null, bY, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: YY => "boundingBoxPosition" in YY,
              get: YY => YY.boundingBoxPosition,
              set: (YY, QY) => {
                YY.boundingBoxPosition = QY
              }
            },
            metadata: vY
          }, wY, dY), (0, lY.k)(null, null, GY, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: YY => "_files" in YY,
              get: YY => YY._files,
              set: (YY, QY) => {
                YY._files = QY
              }
            },
            metadata: vY
          }, gY, zY), (0, lY.k)(null, null, AY, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: YY => "_forcedExtension" in YY,
              get: YY => YY._forcedExtension,
              set: (YY, QY) => {
                YY._forcedExtension = QY
              }
            },
            metadata: vY
          }, iY, uY), (0, lY.k)(null, null, LY, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: YY => "_extensions" in YY,
              get: YY => YY._extensions,
              set: (YY, QY) => {
                YY._extensions = QY
              }
            },
            metadata: vY
          }, OY, WY), (0, lY.k)(null, null, mY, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: YY => "_textureMatrix" in YY,
              get: YY => YY._textureMatrix,
              set: (YY, QY) => {
                YY._textureMatrix = QY
              }
            },
            metadata: vY
          }, tY, EY), (0, lY.k)(null, null, PY, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: YY => "_textureMatrixRefraction" in YY,
              get: YY => YY._textureMatrixRefraction,
              set: (YY, QY) => {
                YY._textureMatrixRefraction = QY
              }
            },
            metadata: vY
          }, UY, NY), vY && Object.defineProperty(YY, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vY
          })
        })(), YY
      })(),
      GY = !1;

    function AY(YY, QY, bY) {
      let lY = "";
      for (const HY of YY) lY += HY;
      return new DY(lY, QY, null, bY, YY)
    }

    function LY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        lY = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const HY = QY.useDelayedTextureLoading;
      QY.useDelayedTextureLoading = !1;
      const vY = new DY(YY, QY, null, !1, null, null, null, void 0, !0, bY, lY);
      return QY.useDelayedTextureLoading = HY, vY
    }

    function mY(YY, QY, bY) {
      const lY = ZY.e.Parse((() => {
        let lY = !1;
        return YY.prefiltered && (lY = YY.prefiltered), new DY(bY + (YY.url ?? YY.name), QY, YY.extensions, !1, YY.files || null, null, null, void 0, lY, YY.forcedExtension)
      }), YY, QY);
      if (YY.boundingBoxPosition && (lY.boundingBoxPosition = qY.l.FromArray(YY.boundingBoxPosition)), YY.boundingBoxSize && (lY.boundingBoxSize = qY.l.FromArray(YY.boundingBoxSize)), YY.animations)
        for (let HY = 0; HY < YY.animations.length; HY++) {
          const QY = YY.animations[HY],
            bY = (0, yY.d)("BABYLON.Animation");
          bY && lY.animations.push(bY.Parse(QY))
        }
      return lY
    }
    GY || (GY = !0, DY.CreateFromImages = AY, DY.CreateFromPrefilteredData = LY, DY.Parse = mY, VY.f._CubeTextureParser = mY, (0, yY.h)("BABYLON.CubeTexture", DY))
  },
  44778: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => yY
    });
    var lY = bY(42441),
      HY = bY(44742),
      vY = bY(42524),
      qY = bY(42430),
      BY = bY(42414);
    let VY = !1;
    class yY extends HY.f {
      constructor(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          yY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          pY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          ZY = arguments.length > 6 ? arguments[6] : void 0;
        const fY = !bY || bY._isScene;
        super(null, fY ? bY : bY?.KB, fY ? !lY : bY, ZY, yY, void 0, void 0, void 0, void 0, pY), VY || (VY = !0, qY.ThinEngine.prototype.createDynamicTexture = function(YY, QY, bY, lY) {
          const HY = new BY.b(this, 4);
          return HY.baseWidth = YY, HY.baseHeight = QY, bY && (YY = this.needPOTTextures ? (0, vY.f)(YY, this._caps.maxTextureSize) : YY, QY = this.needPOTTextures ? (0, vY.f)(QY, this._caps.maxTextureSize) : QY), HY.width = YY, HY.height = QY, HY.isReady = !1, HY.generateMipMaps = bY, HY.samplingMode = lY, this.updateTextureSamplingMode(lY, HY), this._internalTexturesCache.push(HY), HY
        }, qY.ThinEngine.prototype.updateDynamicTexture = function(YY, QY, bY) {
          let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            HY = arguments.length > 4 ? arguments[4] : void 0,
            vY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!YY) return;
          const qY = this._gl,
            BY = qY.TEXTURE_2D,
            VY = this._bindTextureDirectly(BY, YY, !0, vY);
          this._unpackFlipY(void 0 === bY ? YY.invertY : bY), lY && qY.pixelStorei(qY.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const yY = this._getWebGLTextureType(YY.type),
            pY = this._getInternalFormat(HY || YY.format),
            ZY = this._getRGBABufferInternalSizedFormat(YY.type, pY);
          qY.texImage2D(BY, 0, ZY, pY, yY, QY), YY.generateMipMaps && qY.generateMipmap(BY), VY || this._bindTextureDirectly(BY, null), lY && qY.pixelStorei(qY.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), HY && (YY.format = HY), YY._dynamicTextureSource = QY, YY._premulAlpha = lY, YY.invertY = bY || !1, YY.isReady = !0
        }), this.name = YY, this.wrapU = HY.f.CLAMP_ADDRESSMODE, this.wrapV = HY.f.CLAMP_ADDRESSMODE, this._generateMipMaps = lY;
        const CY = this._getEngine();
        if (!CY) return;
        if (QY.getContext) this._canvas = QY, this._ownCanvas = !1, this._texture = CY.createDynamicTexture(this._canvas.width, this._canvas.height, lY, yY);
        else {
          this._canvas = CY.createCanvas(1, 1), this._ownCanvas = !0;
          const YY = QY;
          YY.width || 0 === YY.width ? this._texture = CY.createDynamicTexture(YY.width, YY.height, lY, yY) : this._texture = CY.createDynamicTexture(QY, QY, lY, yY)
        }
        const oY = this.getSize();
        this._canvas.width !== oY.width && (this._canvas.width = oY.width), this._canvas.height !== oY.height && (this._canvas.height = oY.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(YY) {
        this._canvas.width = YY.width, this._canvas.height = YY.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(YY.width, YY.height, this._generateMipMaps, this.samplingMode)
      }
      scale(YY) {
        const QY = this.getSize();
        QY.width *= YY, QY.height *= YY, this._recreate(QY)
      }
      scaleTo(YY, QY) {
        const bY = this.getSize();
        bY.width = YY, bY.height = QY, this._recreate(bY)
      }
      getContext() {
        return this._context
      }
      clear(YY) {
        const QY = this.getSize();
        YY && (this._context.fillStyle = YY), this._context.clearRect(0, 0, QY.width, QY.height)
      }
      update(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === YY || YY, QY, this._format || void 0, void 0, bY)
      }
      drawText(YY, QY, bY, lY, HY, vY, qY) {
        let BY = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const VY = this.getSize();
        if (vY && (this._context.fillStyle = vY, this._context.fillRect(0, 0, VY.width, VY.height)), this._context.font = lY, null === QY || void 0 === QY) {
          const bY = this._context.measureText(YY);
          QY = (VY.width - bY.width) / 2
        }
        if (null === bY || void 0 === bY) {
          const YY = parseInt(lY.replace(/\D/g, ""));
          bY = VY.height / 2 + YY / 3.65
        }
        this._context.fillStyle = HY || "", this._context.fillText(YY, QY, bY), BY && this.update(qY)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const YY = this.F_();
        if (!YY) return this;
        const QY = this.getSize(),
          bY = new yY(this.name, QY, YY, this._generateMipMaps);
        return bY.hasAlpha = this.hasAlpha, bY.level = this.level, bY.wrapU = this.wrapU, bY.wrapV = this.wrapV, bY
      }
      serialize() {
        const YY = this.F_();
        YY && !YY.isReady() && lY.e.Warn("The scene must be ready before serializing the dynamic texture");
        const QY = super.serialize();
        return yY._IsCanvasElement(this._canvas) && (QY.base64String = this._canvas.toDataURL()), QY.invertY = this._invertY, QY.samplingMode = this.samplingMode, QY
      }
      static _IsCanvasElement(YY) {
        return void 0 !== YY.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  44756: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY
    });
    var lY = bY(44742);
    class HY extends lY.f {
      get depth() {
        return this._depth
      }
      constructor(YY, QY, bY, HY, vY, qY) {
        let BY = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          VY = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          yY = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : lY.f.TRILINEAR_SAMPLINGMODE,
          pY = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          ZY = arguments.length > 10 ? arguments[10] : void 0,
          fY = arguments.length > 11 ? arguments[11] : void 0;
        super(null, qY, !BY, VY), this.format = vY, this._texture = qY.GK().createRawTexture2DArray(YY, QY, bY, HY, vY, BY, VY, yY, null, pY, ZY ?? 0, fY), this._depth = HY, this.is2DArray = !0
      }
      update(YY) {
        this.updateMipLevel(YY, 0)
      }
      updateMipLevel(YY, QY) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, YY, this._texture.format, this._texture.invertY, null, this._texture.type, QY)
      }
      static CreateRGBATexture(YY, QY, bY, lY, vY) {
        return new HY(YY, QY, bY, lY, 5, vY, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  44745: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY.f
    });
    var lY = bY(44742);
    (0, lY.b)()
  },
  44747: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY.c
    });
    var lY = bY(42967);
    (0, lY.g)()
  },
  44719: (YY, QY, bY) => {
    (0, bY(43050).f)()
  },
  44768: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY.d
    });
    var lY = bY(43003);
    (0, lY.e)()
  },
  43822: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY.f
    });
    var lY = bY(43042);
    (0, lY.c)()
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);