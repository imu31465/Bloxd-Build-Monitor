/*! For license information please see li2brt.312.178ba2f0.chunk.js.LICENSE.txt */
export const id = 312;
export const ids = [312];
export const modules = {
  43123: TT => {
    TT.exports = function(TT) {
      return null != TT && null != TT.constructor && "function" === typeof TT.constructor.isBuffer && TT.constructor.isBuffer(TT)
    }
  },
  43100: (TT, wT, NT) => {
    var dT = NT(43108),
      yT = NT(43117),
      rT = NT(43123);
    NT.g.__TYPEDARRAY_POOL || (NT.g.__TYPEDARRAY_POOL = {
      UINT8: yT([32, 0]),
      UINT16: yT([32, 0]),
      UINT32: yT([32, 0]),
      INT8: yT([32, 0]),
      INT16: yT([32, 0]),
      INT32: yT([32, 0]),
      FLOAT: yT([32, 0]),
      DOUBLE: yT([32, 0]),
      DATA: yT([32, 0]),
      UINT8C: yT([32, 0]),
      BUFFER: yT([32, 0])
    });
    var xT = "undefined" !== typeof Uint8ClampedArray,
      YT = NT.g.__TYPEDARRAY_POOL;
    YT.UINT8C || (YT.UINT8C = yT([32, 0])), YT.BUFFER || (YT.BUFFER = yT([32, 0]));
    var GT = YT.DATA,
      oT = YT.BUFFER;

    function VT(TT) {
      if (TT) {
        var wT = TT.length || TT.byteLength,
          NT = dT.log2(wT);
        GT[NT].push(TT)
      }
    }

    function hT(TT) {
      TT = dT.nextPow2(TT);
      var wT = dT.log2(TT),
        NT = GT[wT];
      return NT.length > 0 ? NT.pop() : new ArrayBuffer(TT)
    }

    function mT(TT) {
      return new Uint8Array(hT(TT), 0, TT)
    }

    function WT(TT) {
      return new Uint16Array(hT(2 * TT), 0, TT)
    }

    function BT(TT) {
      return new Uint32Array(hT(4 * TT), 0, TT)
    }

    function FT(TT) {
      return new Int8Array(hT(TT), 0, TT)
    }

    function RT(TT) {
      return new Int16Array(hT(2 * TT), 0, TT)
    }

    function ST(TT) {
      return new Int32Array(hT(4 * TT), 0, TT)
    }

    function AT(TT) {
      return new Float32Array(hT(4 * TT), 0, TT)
    }

    function DT(TT) {
      return new Float64Array(hT(8 * TT), 0, TT)
    }

    function MT(TT) {
      return xT ? new Uint8ClampedArray(hT(TT), 0, TT) : mT(TT)
    }

    function uT(TT) {
      return new DataView(hT(TT), 0, TT)
    }
    wT.free = function(TT) {
      if (rT(TT)) oT[dT.log2(TT.length)].push(TT);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(TT) && (TT = TT.buffer), !TT) return;
        var wT = TT.length || TT.byteLength,
          NT = 0 | dT.log2(wT);
        GT[NT].push(TT)
      }
    }, wT.freeUint8 = wT.freeUint16 = wT.freeUint32 = wT.freeInt8 = wT.freeInt16 = wT.freeInt32 = wT.freeFloat32 = wT.freeFloat = wT.freeFloat64 = wT.freeDouble = wT.freeUint8Clamped = wT.freeDataView = function(TT) {
      VT(TT.buffer)
    }, wT.freeArrayBuffer = VT, wT.freeBuffer = function(TT) {
      oT[dT.log2(TT.length)].push(TT)
    }, wT.malloc = function(TT, wT) {
      if (void 0 === wT || "arraybuffer" === wT) return hT(TT);
      switch (wT) {
        case "uint8":
          return mT(TT);
        case "uint16":
          return WT(TT);
        case "uint32":
          return BT(TT);
        case "int8":
          return FT(TT);
        case "int16":
          return RT(TT);
        case "int32":
          return ST(TT);
        case "float":
        case "float32":
          return AT(TT);
        case "double":
        case "float64":
          return DT(TT);
        case "uint8_clamped":
          return MT(TT);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return uT(TT);
        default:
          return null
      }
      return null
    }, wT.mallocArrayBuffer = hT, wT.mallocUint8 = mT, wT.mallocUint16 = WT, wT.mallocUint32 = BT, wT.mallocInt8 = FT, wT.mallocInt16 = RT, wT.mallocInt32 = ST, wT.mallocFloat32 = wT.mallocFloat = AT, wT.mallocFloat64 = wT.mallocDouble = DT, wT.mallocUint8Clamped = MT, wT.mallocDataView = uT, wT.clearCache = function() {
      for (var TT = 0; TT < 32; ++TT) YT.UINT8[TT].length = 0, YT.UINT16[TT].length = 0, YT.UINT32[TT].length = 0, YT.INT8[TT].length = 0, YT.INT16[TT].length = 0, YT.INT32[TT].length = 0, YT.FLOAT[TT].length = 0, YT.DOUBLE[TT].length = 0, YT.UINT8C[TT].length = 0, GT[TT].length = 0, oT[TT].length = 0
    }
  },
  43108: (TT, wT) => {
    function NT(TT) {
      var wT = 32;
      return (TT &= -TT) && wT--, 65535 & TT && (wT -= 16), 16711935 & TT && (wT -= 8), 252645135 & TT && (wT -= 4), 858993459 & TT && (wT -= 2), 1431655765 & TT && (wT -= 1), wT
    }
    wT.INT_BITS = 32, wT.INT_MAX = 2147483647, wT.INT_MIN = -1 << 31, wT.sign = function(TT) {
      return (TT > 0) - (TT < 0)
    }, wT.abs = function(TT) {
      var wT = TT >> 31;
      return (TT ^ wT) - wT
    }, wT.min = function(TT, wT) {
      return wT ^ (TT ^ wT) & -(TT < wT)
    }, wT.max = function(TT, wT) {
      return TT ^ (TT ^ wT) & -(TT < wT)
    }, wT.isPow2 = function(TT) {
      return !(TT & TT - 1) && !!TT
    }, wT.log2 = function(TT) {
      var wT, NT;
      return wT = (TT > 65535) << 4, wT |= NT = ((TT >>>= wT) > 255) << 3, wT |= NT = ((TT >>>= NT) > 15) << 2, (wT |= NT = ((TT >>>= NT) > 3) << 1) | (TT >>>= NT) >> 1
    }, wT.log10 = function(TT) {
      return TT >= 1e9 ? 9 : TT >= 1e8 ? 8 : TT >= 1e7 ? 7 : TT >= 1e6 ? 6 : TT >= 1e5 ? 5 : TT >= 1e4 ? 4 : TT >= 1e3 ? 3 : TT >= 100 ? 2 : TT >= 10 ? 1 : 0
    }, wT.popCount = function(TT) {
      return 16843009 * ((TT = (858993459 & (TT -= TT >>> 1 & 1431655765)) + (TT >>> 2 & 858993459)) + (TT >>> 4) & 252645135) >>> 24
    }, wT.countTrailingZeros = NT, wT.nextPow2 = function(TT) {
      return TT += 0 === TT, --TT, TT |= TT >>> 1, TT |= TT >>> 2, TT |= TT >>> 4, TT |= TT >>> 8, (TT |= TT >>> 16) + 1
    }, wT.prevPow2 = function(TT) {
      return TT |= TT >>> 1, TT |= TT >>> 2, TT |= TT >>> 4, TT |= TT >>> 8, (TT |= TT >>> 16) - (TT >>> 1)
    }, wT.parity = function(TT) {
      return TT ^= TT >>> 16, TT ^= TT >>> 8, TT ^= TT >>> 4, 27030 >>> (TT &= 15) & 1
    };
    var dT = new Array(256);
    ! function(TT) {
      for (var wT = 0; wT < 256; ++wT) {
        var NT = wT,
          dT = wT,
          yT = 7;
        for (NT >>>= 1; NT; NT >>>= 1) dT <<= 1, dT |= 1 & NT, --yT;
        TT[wT] = dT << yT & 255
      }
    }(dT), wT.reverse = function(TT) {
      return dT[255 & TT] << 24 | dT[TT >>> 8 & 255] << 16 | dT[TT >>> 16 & 255] << 8 | dT[TT >>> 24 & 255]
    }, wT.interleave2 = function(TT, wT) {
      return (TT = 1431655765 & ((TT = 858993459 & ((TT = 252645135 & ((TT = 16711935 & ((TT &= 65535) | TT << 8)) | TT << 4)) | TT << 2)) | TT << 1)) | (wT = 1431655765 & ((wT = 858993459 & ((wT = 252645135 & ((wT = 16711935 & ((wT &= 65535) | wT << 8)) | wT << 4)) | wT << 2)) | wT << 1)) << 1
    }, wT.deinterleave2 = function(TT, wT) {
      return (TT = 65535 & ((TT = 16711935 & ((TT = 252645135 & ((TT = 858993459 & ((TT = TT >>> wT & 1431655765) | TT >>> 1)) | TT >>> 2)) | TT >>> 4)) | TT >>> 16)) << 16 >> 16
    }, wT.interleave3 = function(TT, wT, NT) {
      return TT = 1227133513 & ((TT = 3272356035 & ((TT = 251719695 & ((TT = 4278190335 & ((TT &= 1023) | TT << 16)) | TT << 8)) | TT << 4)) | TT << 2), (TT |= (wT = 1227133513 & ((wT = 3272356035 & ((wT = 251719695 & ((wT = 4278190335 & ((wT &= 1023) | wT << 16)) | wT << 8)) | wT << 4)) | wT << 2)) << 1) | (NT = 1227133513 & ((NT = 3272356035 & ((NT = 251719695 & ((NT = 4278190335 & ((NT &= 1023) | NT << 16)) | NT << 8)) | NT << 4)) | NT << 2)) << 2
    }, wT.deinterleave3 = function(TT, wT) {
      return (TT = 1023 & ((TT = 4278190335 & ((TT = 251719695 & ((TT = 3272356035 & ((TT = TT >>> wT & 1227133513) | TT >>> 2)) | TT >>> 4)) | TT >>> 8)) | TT >>> 16)) << 22 >> 22
    }, wT.nextCombination = function(TT) {
      var wT = TT | TT - 1;
      return wT + 1 | (~wT & -~wT) - 1 >>> NT(TT) + 1
    }
  },
  43094: (TT, wT, NT) => {
    TT.exports = function(TT, wT, NT) {
      switch (arguments.length) {
        case 1:
          return dT = [], oT(yT = TT, yT, VT, !0), dT;
        case 2:
          return "function" === typeof wT ? oT(TT, TT, wT, !0) : function(TT, wT) {
            return dT = [], oT(TT, wT, VT, !1), dT
          }(TT, wT);
        case 3:
          return oT(TT, wT, NT, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var yT
    };
    var dT, yT = NT(43100),
      rT = NT(43127),
      xT = NT(43140);

    function YT(TT, wT) {
      for (var NT = 0; NT < TT; ++NT)
        if (!(wT[NT] <= wT[NT + TT])) return !0;
      return !1
    }

    function GT(TT, wT, NT, dT) {
      for (var yT = 0, rT = 0, xT = 0, GT = TT.length; xT < GT; ++xT) {
        var oT = TT[xT];
        if (!YT(wT, oT)) {
          for (var VT = 0; VT < 2 * wT; ++VT) NT[yT++] = oT[VT];
          dT[rT++] = xT
        }
      }
      return rT
    }

    function oT(TT, wT, NT, dT) {
      var YT = TT.length,
        oT = wT.length;
      if (!(YT <= 0 || oT <= 0)) {
        var VT = TT[0].length >>> 1;
        if (!(VT <= 0)) {
          var hT, mT = yT.mallocDouble(2 * VT * YT),
            WT = yT.mallocInt32(YT);
          if ((YT = GT(TT, VT, mT, WT)) > 0) {
            if (1 === VT && dT) rT.init(YT), hT = rT.sweepComplete(VT, NT, 0, YT, mT, WT, 0, YT, mT, WT);
            else {
              var BT = yT.mallocDouble(2 * VT * oT),
                FT = yT.mallocInt32(oT);
              (oT = GT(wT, VT, BT, FT)) > 0 && (rT.init(YT + oT), hT = 1 === VT ? rT.sweepBipartite(VT, NT, 0, YT, mT, WT, 0, oT, BT, FT) : xT(VT, NT, dT, YT, mT, WT, oT, BT, FT), yT.free(BT), yT.free(FT))
            }
            yT.free(mT), yT.free(WT)
          }
          return hT
        }
      }
    }

    function VT(TT, wT) {
      dT.push([TT, wT])
    }
  },
  43149: (TT, wT) => {
    var NT = "d",
      dT = "ax",
      yT = "fp",
      rT = "es",
      xT = "rs",
      YT = "re",
      GT = "rb",
      oT = "bs",
      VT = "be",
      hT = "bb",
      mT = [NT, dT, "vv", xT, YT, GT, "ri", oT, VT, hT, "bi"];

    function WT(TT) {
      var wT = "bruteForce" + (TT ? "Full" : "Partial"),
        dT = [],
        xT = mT.slice();
      TT || xT.splice(3, 0, yT);
      var YT = ["function " + wT + "(" + xT.join() + "){"];

      function GT(wT, yT) {
        var xT = function(TT, wT, dT) {
          var yT = "bruteForce" + (TT ? "Red" : "Blue") + (wT ? "Flip" : "") + (dT ? "Full" : ""),
            xT = ["function ", yT, "(", mT.join(), "){", "var ", rT, "=2*", NT, ";"],
            YT = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            GT = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (dT ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return TT ? xT.push(YT, "Q", ":", GT) : xT.push(GT, "Q", ":", YT), dT ? xT.push("if(y1<x0||x1<y0)continue;") : wT ? xT.push("if(y0<=x0||x1<y0)continue;") : xT.push("if(y0<x0||x1<y0)continue;"), xT.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), wT ? xT.push("yi,xi") : xT.push("xi,yi"), xT.push(");if(rv!==void 0)return rv;}}}"), {
            name: yT,
            code: xT.join("")
          }
        }(wT, yT, TT);
        dT.push(xT.code), YT.push("return " + xT.name + "(" + mT.join() + ");")
      }
      YT.push("if(re-rs>be-bs){"), TT ? (GT(!0, !1), YT.push("}else{"), GT(!1, !1)) : (YT.push("if(fp){"), GT(!0, !0), YT.push("}else{"), GT(!0, !1), YT.push("}}else{if(fp){"), GT(!1, !0), YT.push("}else{"), GT(!1, !1), YT.push("}")), YT.push("}}return " + wT);
      var oT = dT.join("") + YT.join("");
      return new Function(oT)()
    }
    wT.partial = WT(!1), wT.full = WT(!0)
  },
  43140: (TT, wT, NT) => {
    TT.exports = function(TT, wT, NT, rT, VT, bT, gT, eT, LT) {
      ! function(TT, wT) {
        var NT = 8 * yT.log2(wT + 1) * (TT + 1) | 0,
          rT = yT.nextPow2(MT * NT);
        fT.length < rT && (dT.free(fT), fT = dT.mallocInt32(rT));
        var xT = yT.nextPow2(uT * NT);
        kT.length < xT && (dT.free(kT), kT = dT.mallocDouble(xT))
      }(TT, rT + gT);
      var ET, iT = 0,
        cT = 2 * TT;
      XT(iT++, 0, 0, rT, 0, gT, NT ? 16 : 0, -1 / 0, 1 / 0), NT || XT(iT++, 0, 0, gT, 0, rT, 1, -1 / 0, 1 / 0);
      for (; iT > 0;) {
        var KT = (iT -= 1) * MT,
          jT = fT[KT],
          PT = fT[KT + 1],
          qT = fT[KT + 2],
          zT = fT[KT + 3],
          sT = fT[KT + 4],
          aT = fT[KT + 5],
          pT = iT * uT,
          nT = kT[pT],
          vT = kT[pT + 1],
          JT = 1 & aT,
          OT = !!(16 & aT),
          CT = VT,
          ZT = bT,
          IT = eT,
          tT = LT;
        if (JT && (CT = eT, ZT = LT, IT = VT, tT = bT), !(2 & aT && PT >= (qT = RT(TT, jT, PT, qT, CT, ZT, vT))) && !(4 & aT && (PT = ST(TT, jT, PT, qT, CT, ZT, nT)) >= qT)) {
          var QT = qT - PT,
            HT = sT - zT;
          if (OT) {
            if (TT * QT * (QT + HT) < WT) {
              if (void 0 !== (ET = GT.scanComplete(TT, jT, wT, PT, qT, CT, ZT, zT, sT, IT, tT))) return ET;
              continue
            }
          } else {
            if (TT * Math.min(QT, HT) < hT) {
              if (void 0 !== (ET = xT(TT, jT, wT, JT, PT, qT, CT, ZT, zT, sT, IT, tT))) return ET;
              continue
            }
            if (TT * QT * HT < mT) {
              if (void 0 !== (ET = GT.scanBipartite(TT, jT, wT, JT, PT, qT, CT, ZT, zT, sT, IT, tT))) return ET;
              continue
            }
          }
          var Tw = BT(TT, jT, PT, qT, CT, ZT, nT, vT);
          if (PT < Tw)
            if (TT * (Tw - PT) < hT) {
              if (void 0 !== (ET = YT(TT, jT + 1, wT, PT, Tw, CT, ZT, zT, sT, IT, tT))) return ET
            } else if (jT === TT - 2) {
            if (void 0 !== (ET = JT ? GT.sweepBipartite(TT, wT, zT, sT, IT, tT, PT, Tw, CT, ZT) : GT.sweepBipartite(TT, wT, PT, Tw, CT, ZT, zT, sT, IT, tT))) return ET
          } else XT(iT++, jT + 1, PT, Tw, zT, sT, JT, -1 / 0, 1 / 0), XT(iT++, jT + 1, zT, sT, PT, Tw, 1 ^ JT, -1 / 0, 1 / 0);
          if (Tw < qT) {
            var ww = oT(TT, jT, zT, sT, IT, tT),
              Nw = IT[cT * ww + jT],
              dw = FT(TT, jT, ww, sT, IT, tT, Nw);
            if (dw < sT && XT(iT++, jT, Tw, qT, dw, sT, (4 | JT) + (OT ? 16 : 0), Nw, vT), zT < ww && XT(iT++, jT, Tw, qT, zT, ww, (2 | JT) + (OT ? 16 : 0), nT, Nw), ww + 1 === dw) {
              if (void 0 !== (ET = OT ? lT(TT, jT, wT, Tw, qT, CT, ZT, ww, IT, tT[ww]) : UT(TT, jT, wT, JT, Tw, qT, CT, ZT, ww, IT, tT[ww]))) return ET
            } else if (ww < dw) {
              var yw;
              if (OT) {
                if (Tw < (yw = AT(TT, jT, Tw, qT, CT, ZT, Nw))) {
                  var rw = FT(TT, jT, Tw, yw, CT, ZT, Nw);
                  if (jT === TT - 2) {
                    if (Tw < rw && void 0 !== (ET = GT.sweepComplete(TT, wT, Tw, rw, CT, ZT, ww, dw, IT, tT))) return ET;
                    if (rw < yw && void 0 !== (ET = GT.sweepBipartite(TT, wT, rw, yw, CT, ZT, ww, dw, IT, tT))) return ET
                  } else Tw < rw && XT(iT++, jT + 1, Tw, rw, ww, dw, 16, -1 / 0, 1 / 0), rw < yw && (XT(iT++, jT + 1, rw, yw, ww, dw, 0, -1 / 0, 1 / 0), XT(iT++, jT + 1, ww, dw, rw, yw, 1, -1 / 0, 1 / 0))
                }
              } else Tw < (yw = JT ? DT(TT, jT, Tw, qT, CT, ZT, Nw) : AT(TT, jT, Tw, qT, CT, ZT, Nw)) && (jT === TT - 2 ? ET = JT ? GT.sweepBipartite(TT, wT, ww, dw, IT, tT, Tw, yw, CT, ZT) : GT.sweepBipartite(TT, wT, Tw, yw, CT, ZT, ww, dw, IT, tT) : (XT(iT++, jT + 1, Tw, yw, ww, dw, JT, -1 / 0, 1 / 0), XT(iT++, jT + 1, ww, dw, Tw, yw, 1 ^ JT, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var dT = NT(43100),
      yT = NT(43108),
      rT = NT(43149),
      xT = rT.partial,
      YT = rT.full,
      GT = NT(43127),
      oT = NT(43156),
      VT = NT(43158),
      hT = 128,
      mT = 1 << 22,
      WT = 1 << 22,
      BT = VT("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      FT = VT("lo===p0", ["p0"]),
      RT = VT("lo<p0", ["p0"]),
      ST = VT("hi<=p0", ["p0"]),
      AT = VT("lo<=p0&&p0<=hi", ["p0"]),
      DT = VT("lo<p0&&p0<=hi", ["p0"]),
      MT = 6,
      uT = 2,
      fT = dT.mallocInt32(1024),
      kT = dT.mallocDouble(1024);

    function XT(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
      var oT = MT * TT;
      fT[oT] = wT, fT[oT + 1] = NT, fT[oT + 2] = dT, fT[oT + 3] = yT, fT[oT + 4] = rT, fT[oT + 5] = xT;
      var VT = uT * TT;
      kT[VT] = YT, kT[VT + 1] = GT
    }

    function UT(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT, VT) {
      var hT = 2 * TT,
        mT = GT * hT,
        WT = oT[mT + wT];
      TT: for (var BT = yT, FT = yT * hT; BT < rT; ++BT, FT += hT) {
        var RT = xT[FT + wT],
          ST = xT[FT + wT + TT];
        if (!(WT < RT || ST < WT) && (!dT || WT !== RT)) {
          for (var AT, DT = YT[BT], MT = wT + 1; MT < TT; ++MT) {
            RT = xT[FT + MT], ST = xT[FT + MT + TT];
            var uT = oT[mT + MT],
              fT = oT[mT + MT + TT];
            if (ST < uT || fT < RT) continue TT
          }
          if (void 0 !== (AT = dT ? NT(VT, DT) : NT(DT, VT))) return AT
        }
      }
    }

    function lT(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT) {
      var VT = 2 * TT,
        hT = YT * VT,
        mT = GT[hT + wT];
      TT: for (var WT = dT, BT = dT * VT; WT < yT; ++WT, BT += VT) {
        var FT = xT[WT];
        if (FT !== oT) {
          var RT = rT[BT + wT],
            ST = rT[BT + wT + TT];
          if (!(mT < RT || ST < mT)) {
            for (var AT = wT + 1; AT < TT; ++AT) {
              RT = rT[BT + AT], ST = rT[BT + AT + TT];
              var DT = GT[hT + AT],
                MT = GT[hT + AT + TT];
              if (ST < DT || MT < RT) continue TT
            }
            var uT = NT(FT, oT);
            if (void 0 !== uT) return uT
          }
        }
      }
    }
  },
  43156: (TT, wT, NT) => {
    TT.exports = function(TT, wT, NT, xT, YT, GT) {
      if (xT <= NT + 1) return NT;
      var oT = NT,
        VT = xT,
        hT = xT + NT >>> 1,
        mT = 2 * TT,
        WT = hT,
        BT = YT[mT * hT + wT];
      for (; oT < VT;) {
        if (VT - oT < yT) {
          rT(TT, wT, oT, VT, YT, GT), BT = YT[mT * hT + wT];
          break
        }
        var FT = VT - oT,
          RT = Math.random() * FT + oT | 0,
          ST = YT[mT * RT + wT],
          AT = Math.random() * FT + oT | 0,
          DT = YT[mT * AT + wT],
          MT = Math.random() * FT + oT | 0,
          uT = YT[mT * MT + wT];
        ST <= DT ? uT >= DT ? (WT = AT, BT = DT) : ST >= uT ? (WT = RT, BT = ST) : (WT = MT, BT = uT) : DT >= uT ? (WT = AT, BT = DT) : uT >= ST ? (WT = RT, BT = ST) : (WT = MT, BT = uT);
        for (var fT = mT * (VT - 1), kT = mT * WT, XT = 0; XT < mT; ++XT, ++fT, ++kT) {
          var UT = YT[fT];
          YT[fT] = YT[kT], YT[kT] = UT
        }
        var lT = GT[VT - 1];
        GT[VT - 1] = GT[WT], GT[WT] = lT;
        for (fT = mT * (VT - 1), kT = mT * (WT = dT(TT, wT, oT, VT - 1, YT, GT, BT)), XT = 0; XT < mT; ++XT, ++fT, ++kT) {
          UT = YT[fT];
          YT[fT] = YT[kT], YT[kT] = UT
        }
        lT = GT[VT - 1];
        if (GT[VT - 1] = GT[WT], GT[WT] = lT, hT < WT) {
          for (VT = WT - 1; oT < VT && YT[mT * (VT - 1) + wT] === BT;) VT -= 1;
          VT += 1
        } else {
          if (!(WT < hT)) break;
          for (oT = WT + 1; oT < VT && YT[mT * oT + wT] === BT;) oT += 1
        }
      }
      return dT(TT, wT, NT, hT, YT, GT, YT[mT * hT + wT])
    };
    var dT = NT(43158)("lo<p0", ["p0"]),
      yT = 8;

    function rT(TT, wT, NT, dT, yT, rT) {
      for (var xT = 2 * TT, YT = xT * (NT + 1) + wT, GT = NT + 1; GT < dT; ++GT, YT += xT)
        for (var oT = yT[YT], VT = GT, hT = xT * (GT - 1); VT > NT && yT[hT + wT] > oT; --VT, hT -= xT) {
          for (var mT = hT, WT = hT + xT, BT = 0; BT < xT; ++BT, ++mT, ++WT) {
            var FT = yT[mT];
            yT[mT] = yT[WT], yT[WT] = FT
          }
          var RT = rT[VT];
          rT[VT] = rT[VT - 1], rT[VT - 1] = RT
        }
    }
  },
  43158: TT => {
    TT.exports = function(TT, NT) {
      var dT = "abcdef".split("").concat(NT),
        yT = [];
      TT.indexOf("lo") >= 0 && yT.push("lo=e[k+n]");
      TT.indexOf("hi") >= 0 && yT.push("hi=e[k+o]");
      return dT.push(wT.replace("_", yT.join()).replace("$", TT)), Function.apply(void 0, dT)
    };
    var wT = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  43131: TT => {
    TT.exports = function(TT, dT) {
      dT <= 4 * wT ? NT(0, dT - 1, TT) : oT(0, dT - 1, TT)
    };
    var wT = 32;

    function NT(TT, wT, NT) {
      for (var dT = 2 * (TT + 1), yT = TT + 1; yT <= wT; ++yT) {
        for (var rT = NT[dT++], xT = NT[dT++], YT = yT, GT = dT - 2; YT-- > TT;) {
          var oT = NT[GT - 2],
            VT = NT[GT - 1];
          if (oT < rT) break;
          if (oT === rT && VT < xT) break;
          NT[GT] = oT, NT[GT + 1] = VT, GT -= 2
        }
        NT[GT] = rT, NT[GT + 1] = xT
      }
    }

    function dT(TT, wT, NT) {
      wT *= 2;
      var dT = NT[TT *= 2],
        yT = NT[TT + 1];
      NT[TT] = NT[wT], NT[TT + 1] = NT[wT + 1], NT[wT] = dT, NT[wT + 1] = yT
    }

    function yT(TT, wT, NT) {
      wT *= 2, NT[TT *= 2] = NT[wT], NT[TT + 1] = NT[wT + 1]
    }

    function rT(TT, wT, NT, dT) {
      wT *= 2, NT *= 2;
      var yT = dT[TT *= 2],
        rT = dT[TT + 1];
      dT[TT] = dT[wT], dT[TT + 1] = dT[wT + 1], dT[wT] = dT[NT], dT[wT + 1] = dT[NT + 1], dT[NT] = yT, dT[NT + 1] = rT
    }

    function xT(TT, wT, NT, dT, yT) {
      wT *= 2, yT[TT *= 2] = yT[wT], yT[wT] = NT, yT[TT + 1] = yT[wT + 1], yT[wT + 1] = dT
    }

    function YT(TT, wT, NT) {
      wT *= 2;
      var dT = NT[TT *= 2],
        yT = NT[wT];
      return !(dT < yT) && (dT !== yT || NT[TT + 1] > NT[wT + 1])
    }

    function GT(TT, wT, NT, dT) {
      var yT = dT[TT *= 2];
      return yT < wT || yT === wT && dT[TT + 1] < NT
    }

    function oT(TT, VT, hT) {
      var mT = (VT - TT + 1) / 6 | 0,
        WT = TT + mT,
        BT = VT - mT,
        FT = TT + VT >> 1,
        RT = FT - mT,
        ST = FT + mT,
        AT = WT,
        DT = RT,
        MT = FT,
        uT = ST,
        fT = BT,
        kT = TT + 1,
        XT = VT - 1,
        UT = 0;
      YT(AT, DT, hT) && (UT = AT, AT = DT, DT = UT), YT(uT, fT, hT) && (UT = uT, uT = fT, fT = UT), YT(AT, MT, hT) && (UT = AT, AT = MT, MT = UT), YT(DT, MT, hT) && (UT = DT, DT = MT, MT = UT), YT(AT, uT, hT) && (UT = AT, AT = uT, uT = UT), YT(MT, uT, hT) && (UT = MT, MT = uT, uT = UT), YT(DT, fT, hT) && (UT = DT, DT = fT, fT = UT), YT(DT, MT, hT) && (UT = DT, DT = MT, MT = UT), YT(uT, fT, hT) && (UT = uT, uT = fT, fT = UT);
      for (var lT = hT[2 * DT], bT = hT[2 * DT + 1], gT = hT[2 * uT], eT = hT[2 * uT + 1], LT = 2 * AT, ET = 2 * MT, iT = 2 * fT, cT = 2 * WT, KT = 2 * FT, jT = 2 * BT, PT = 0; PT < 2; ++PT) {
        var qT = hT[LT + PT],
          zT = hT[ET + PT],
          sT = hT[iT + PT];
        hT[cT + PT] = qT, hT[KT + PT] = zT, hT[jT + PT] = sT
      }
      yT(RT, TT, hT), yT(ST, VT, hT);
      for (var aT = kT; aT <= XT; ++aT)
        if (GT(aT, lT, bT, hT)) aT !== kT && dT(aT, kT, hT), ++kT;
        else if (!GT(aT, gT, eT, hT))
        for (;;) {
          if (GT(XT, gT, eT, hT)) {
            GT(XT, lT, bT, hT) ? (rT(aT, kT, XT, hT), ++kT, --XT) : (dT(aT, XT, hT), --XT);
            break
          }
          if (--XT < aT) break
        }
      xT(TT, kT - 1, lT, bT, hT), xT(VT, XT + 1, gT, eT, hT), kT - 2 - TT <= wT ? NT(TT, kT - 2, hT) : oT(TT, kT - 2, hT), VT - (XT + 2) <= wT ? NT(XT + 2, VT, hT) : oT(XT + 2, VT, hT), XT - kT <= wT ? NT(kT, XT, hT) : oT(kT, XT, hT)
    }
  },
  43127: (TT, wT, NT) => {
    TT.exports = {
      init: function(TT) {
        var wT = yT.nextPow2(TT);
        GT.length < wT && (dT.free(GT), GT = dT.mallocInt32(wT));
        oT.length < wT && (dT.free(oT), oT = dT.mallocInt32(wT));
        VT.length < wT && (dT.free(VT), VT = dT.mallocInt32(wT));
        hT.length < wT && (dT.free(hT), hT = dT.mallocInt32(wT));
        mT.length < wT && (dT.free(mT), mT = dT.mallocInt32(wT));
        WT.length < wT && (dT.free(WT), WT = dT.mallocInt32(wT));
        var NT = 8 * wT;
        BT.length < NT && (dT.free(BT), BT = dT.mallocDouble(NT))
      },
      sweepBipartite: function(TT, wT, NT, dT, yT, YT, mT, WT, ST, AT) {
        for (var DT = 0, MT = 2 * TT, uT = TT - 1, fT = MT - 1, kT = NT; kT < dT; ++kT) {
          var XT = YT[kT],
            UT = MT * kT;
          BT[DT++] = yT[UT + uT], BT[DT++] = -(XT + 1), BT[DT++] = yT[UT + fT], BT[DT++] = XT
        }
        for (kT = mT; kT < WT; ++kT) {
          XT = AT[kT] + xT;
          var lT = MT * kT;
          BT[DT++] = ST[lT + uT], BT[DT++] = -XT, BT[DT++] = ST[lT + fT], BT[DT++] = XT
        }
        var bT = DT >>> 1;
        rT(BT, bT);
        var gT = 0,
          eT = 0;
        for (kT = 0; kT < bT; ++kT) {
          var LT = 0 | BT[2 * kT + 1];
          if (LT >= xT) FT(VT, hT, eT--, LT = LT - xT | 0);
          else if (LT >= 0) FT(GT, oT, gT--, LT);
          else if (LT <= -xT) {
            LT = -LT - xT | 0;
            for (var ET = 0; ET < gT; ++ET) {
              if (void 0 !== (iT = wT(GT[ET], LT))) return iT
            }
            RT(VT, hT, eT++, LT)
          } else {
            LT = -LT - 1 | 0;
            for (ET = 0; ET < eT; ++ET) {
              var iT;
              if (void 0 !== (iT = wT(LT, VT[ET]))) return iT
            }
            RT(GT, oT, gT++, LT)
          }
        }
      },
      sweepComplete: function(TT, wT, NT, dT, yT, xT, YT, ST, AT, DT) {
        for (var MT = 0, uT = 2 * TT, fT = TT - 1, kT = uT - 1, XT = NT; XT < dT; ++XT) {
          var UT = xT[XT] + 1 << 1,
            lT = uT * XT;
          BT[MT++] = yT[lT + fT], BT[MT++] = -UT, BT[MT++] = yT[lT + kT], BT[MT++] = UT
        }
        for (XT = YT; XT < ST; ++XT) {
          UT = DT[XT] + 1 << 1;
          var bT = uT * XT;
          BT[MT++] = AT[bT + fT], BT[MT++] = 1 | -UT, BT[MT++] = AT[bT + kT], BT[MT++] = 1 | UT
        }
        var gT = MT >>> 1;
        rT(BT, gT);
        var eT = 0,
          LT = 0,
          ET = 0;
        for (XT = 0; XT < gT; ++XT) {
          var iT = 0 | BT[2 * XT + 1],
            cT = 1 & iT;
          if (XT < gT - 1 && iT >> 1 === BT[2 * XT + 3] >> 1 && (cT = 2, XT += 1), iT < 0) {
            for (var KT = -(iT >> 1) - 1, jT = 0; jT < ET; ++jT) {
              if (void 0 !== (PT = wT(mT[jT], KT))) return PT
            }
            if (0 !== cT)
              for (jT = 0; jT < eT; ++jT) {
                if (void 0 !== (PT = wT(GT[jT], KT))) return PT
              }
            if (1 !== cT)
              for (jT = 0; jT < LT; ++jT) {
                var PT;
                if (void 0 !== (PT = wT(VT[jT], KT))) return PT
              }
            0 === cT ? RT(GT, oT, eT++, KT) : 1 === cT ? RT(VT, hT, LT++, KT) : 2 === cT && RT(mT, WT, ET++, KT)
          } else {
            KT = (iT >> 1) - 1;
            0 === cT ? FT(GT, oT, eT--, KT) : 1 === cT ? FT(VT, hT, LT--, KT) : 2 === cT && FT(mT, WT, ET--, KT)
          }
        }
      },
      scanBipartite: function(TT, wT, NT, dT, yT, YT, VT, hT, mT, WT, ST, AT) {
        var DT = 0,
          MT = 2 * TT,
          uT = wT,
          fT = wT + TT,
          kT = 1,
          XT = 1;
        dT ? XT = xT : kT = xT;
        for (var UT = yT; UT < YT; ++UT) {
          var lT = UT + kT,
            bT = MT * UT;
          BT[DT++] = VT[bT + uT], BT[DT++] = -lT, BT[DT++] = VT[bT + fT], BT[DT++] = lT
        }
        for (UT = mT; UT < WT; ++UT) {
          lT = UT + XT;
          var gT = MT * UT;
          BT[DT++] = ST[gT + uT], BT[DT++] = -lT
        }
        var eT = DT >>> 1;
        rT(BT, eT);
        var LT = 0;
        for (UT = 0; UT < eT; ++UT) {
          var ET = 0 | BT[2 * UT + 1];
          if (ET < 0) {
            var iT = !1;
            if ((lT = -ET) >= xT ? (iT = !dT, lT -= xT) : (iT = !!dT, lT -= 1), iT) RT(GT, oT, LT++, lT);
            else {
              var cT = AT[lT],
                KT = MT * lT,
                jT = ST[KT + wT + 1],
                PT = ST[KT + wT + 1 + TT];
              TT: for (var qT = 0; qT < LT; ++qT) {
                var zT = GT[qT],
                  sT = MT * zT;
                if (!(PT < VT[sT + wT + 1] || VT[sT + wT + 1 + TT] < jT)) {
                  for (var aT = wT + 2; aT < TT; ++aT)
                    if (ST[KT + aT + TT] < VT[sT + aT] || VT[sT + aT + TT] < ST[KT + aT]) continue TT;
                  var pT, nT = hT[zT];
                  if (void 0 !== (pT = dT ? NT(cT, nT) : NT(nT, cT))) return pT
                }
              }
            }
          } else FT(GT, oT, LT--, ET - kT)
        }
      },
      scanComplete: function(TT, wT, NT, dT, yT, YT, oT, VT, hT, mT, WT) {
        for (var FT = 0, RT = 2 * TT, ST = wT, AT = wT + TT, DT = dT; DT < yT; ++DT) {
          var MT = DT + xT,
            uT = RT * DT;
          BT[FT++] = YT[uT + ST], BT[FT++] = -MT, BT[FT++] = YT[uT + AT], BT[FT++] = MT
        }
        for (DT = VT; DT < hT; ++DT) {
          MT = DT + 1;
          var fT = RT * DT;
          BT[FT++] = mT[fT + ST], BT[FT++] = -MT
        }
        var kT = FT >>> 1;
        rT(BT, kT);
        var XT = 0;
        for (DT = 0; DT < kT; ++DT) {
          var UT = 0 | BT[2 * DT + 1];
          if (UT < 0) {
            if ((MT = -UT) >= xT) GT[XT++] = MT - xT;
            else {
              var lT = WT[MT -= 1],
                bT = RT * MT,
                gT = mT[bT + wT + 1],
                eT = mT[bT + wT + 1 + TT];
              TT: for (var LT = 0; LT < XT; ++LT) {
                var ET = GT[LT],
                  iT = oT[ET];
                if (iT === lT) break;
                var cT = RT * ET;
                if (!(eT < YT[cT + wT + 1] || YT[cT + wT + 1 + TT] < gT)) {
                  for (var KT = wT + 2; KT < TT; ++KT)
                    if (mT[bT + KT + TT] < YT[cT + KT] || YT[cT + KT + TT] < mT[bT + KT]) continue TT;
                  var jT = NT(iT, lT);
                  if (void 0 !== jT) return jT
                }
              }
            }
          } else {
            for (MT = UT - xT, LT = XT - 1; LT >= 0; --LT)
              if (GT[LT] === MT) {
                for (KT = LT + 1; KT < XT; ++KT) GT[KT - 1] = GT[KT];
                break
              }-- XT
          }
        }
      }
    };
    var dT = NT(43100),
      yT = NT(43108),
      rT = NT(43131),
      xT = 1 << 28,
      YT = 1024,
      GT = dT.mallocInt32(YT),
      oT = dT.mallocInt32(YT),
      VT = dT.mallocInt32(YT),
      hT = dT.mallocInt32(YT),
      mT = dT.mallocInt32(YT),
      WT = dT.mallocInt32(YT),
      BT = dT.mallocDouble(8192);

    function FT(TT, wT, NT, dT) {
      var yT = wT[dT],
        rT = TT[NT - 1];
      TT[yT] = rT, wT[rT] = yT
    }

    function RT(TT, wT, NT, dT) {
      TT[NT] = dT, wT[dT] = NT
    }
  },
  43117: TT => {
    function wT(TT, NT, dT) {
      var yT = 0 | TT[dT];
      if (yT <= 0) return [];
      var rT, xT = new Array(yT);
      if (dT === TT.length - 1)
        for (rT = 0; rT < yT; ++rT) xT[rT] = NT;
      else
        for (rT = 0; rT < yT; ++rT) xT[rT] = wT(TT, NT, dT + 1);
      return xT
    }
    TT.exports = function(TT, NT) {
      switch ("undefined" === typeof NT && (NT = 0), typeof TT) {
        case "number":
          if (TT > 0) return function(TT, wT) {
            var NT, dT;
            for (NT = new Array(TT), dT = 0; dT < TT; ++dT) NT[dT] = wT;
            return NT
          }(0 | TT, NT);
          break;
        case "object":
          if ("number" === typeof TT.length) return wT(TT, NT, 0)
      }
      return []
    }
  },
  43070: (TT, wT, NT) => {
    TT.exports = function() {
      var TT = this;
      this.components = {}, this.comps = this.components;
      var wT = this.components,
        NT = 1,
        yT = {},
        rT = [],
        xT = [],
        YT = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function GT(TT, NT) {
        var dT = wT[NT],
          rT = yT[NT],
          xT = rT.hash[TT];
        xT && (rT.remove(TT), dT.iJ && (dT.multi ? (xT.forEach((wT => {
          wT && dT.iJ(TT, wT)
        })), xT.length = 0) : dT.iJ(TT, xT)), YT.removals.push(rT), oT())
      }

      function oT() {
        YT.timeout || (YT.timeout = !0, setTimeout(VT, 1))
      }

      function VT() {
        YT.timeout = !1, hT()
      }

      function hT() {
        YT.multiComps.length && function(TT) {
          for (var wT = 0; wT < TT.length; wT++) {
            var {
              entID: NT,
              data: dT
            } = TT[wT], yT = dT.hash[NT];
            if (yT) {
              for (var rT = 0; rT < yT.length; rT++) yT[rT] || (yT.splice(rT, 1), rT--);
              0 === yT.length && (dT.remove(NT), YT.removals.push(dT))
            }
          }
          TT.length = 0
        }(YT.multiComps), YT.removals.length && function(TT) {
          for (var wT = 0; wT < TT.length; wT++) {
            TT[wT].flush()
          }
          TT.length = 0
        }(YT.removals)
      }
      this.yrT = yT, this._systems = rT, this._renderSystems = xT, this.xrT = function(wT) {
        var dT = NT++;
        return Array.isArray(wT) && wT.forEach((wT => TT.YTT(dT, wT))), dT
      }, this.deleteEntity = function(wT) {
        return Object.keys(yT).forEach((TT => {
          yT[TT].hash[wT] && GT(wT, TT)
        })), TT
      }, this.rrT = function(TT) {
        if (!TT) throw new Error("Missing component definition");
        var NT = TT.name;
        if (!NT) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof NT) throw new Error("Component name must be a string.");
        if ("" === NT) throw new Error("Component name must be a non-empty string.");
        if (yT[NT]) throw new Error(`Component ${NT} already exists.`);
        var YT = {};
        return YT.name = NT, YT.multi = !!TT.multi, YT.order = isNaN(TT.order) ? 99 : TT.order, YT.stateConstructor = TT.stateConstructor || null, YT.state = TT.state || {}, YT.OE = TT.OE || null, YT.iJ = TT.iJ || null, YT.system = TT.system || null, YT.bK = TT.bK || null, wT[NT] = YT, yT[NT] = new dT, yT[NT]._pendingMultiCleanup = !1, yT[NT]._multiCleanupIDs = YT.multi ? [] : null, YT.system && (rT.push(NT), rT.sort(((TT, NT) => wT[TT].order - wT[NT].order))), YT.bK && (xT.push(NT), xT.sort(((TT, NT) => wT[TT].order - wT[NT].order))), NT
      }, this.overwriteComponent = function(TT, NT) {
        var dT = wT[TT];
        if (!dT) throw new Error(`Unknown component: ${TT}`);
        if (!NT) throw new Error("Missing component definition");
        if (dT.name !== NT.name) throw new Error("Overwriting component must use the same name property.");
        var YT = {};
        YT.name = TT, YT.multi = !!NT.multi, YT.order = isNaN(NT.order) ? 99 : NT.order, YT.state = NT.state || {}, YT.OE = NT.OE || null, YT.iJ = NT.iJ || null, YT.system = NT.system || null, YT.bK = NT.bK || null, wT[TT] = YT, yT[TT]._pendingMultiCleanup = !1, yT[TT]._multiCleanupIDs = YT.multi ? [] : null;
        var GT = rT.indexOf(TT);
        YT.system && GT < 0 && rT.push(TT), !YT.system && GT >= 0 && rT.splice(GT, 1), rT.sort(((TT, NT) => wT[TT].order - wT[NT].order));
        var oT = xT.indexOf(TT);
        YT.bK && oT < 0 && xT.push(TT), !YT.bK && oT >= 0 && xT.splice(oT, 1), xT.sort(((TT, NT) => wT[TT].order - wT[NT].order));
        var VT = YT.state;
        return this.GrT(TT).forEach((TT => {
          for (var wT in VT) wT in TT || (TT[wT] = VT[wT]);
          YT.OE && YT.OE(TT.orT, TT)
        })), TT
      }, this.deleteComponent = function(NT) {
        var dT = yT[NT];
        if (!dT) throw new Error(`Unknown component: ${NT}`);
        dT.flush(), dT.list.forEach((TT => {
          TT && GT(TT.orT || TT[0].orT, NT)
        }));
        var YT = rT.indexOf(NT),
          oT = xT.indexOf(NT);
        return YT > -1 && rT.splice(YT, 1), oT > -1 && xT.splice(oT, 1), yT[NT].dispose(), delete yT[NT], delete wT[NT], TT
      }, this.YTT = function(TT, NT, dT) {
        var rT, xT = wT[NT],
          YT = yT[NT];
        if (!YT) throw new Error(`Unknown component: ${NT}.`);
        if (YT.hash[TT] && !xT.multi) throw new Error(`Entity ${TT} already has component: ${NT}.`);
        if (xT.stateConstructor) {
          if (!(rT = new xT.stateConstructor).hasOwnProperty("orT")) throw new Error(`Component ${xT.name} stateConstructor type does not have property __id`);
          Object.assign(rT, xT.state, dT)
        } else rT = {
          orT: TT,
          ...xT.state,
          ...dT
        };
        if (rT.orT = TT, xT.multi) {
          var GT = YT.hash[TT];
          GT || (GT = [], YT.add(TT, GT)), GT.push(rT)
        } else YT.add(TT, rT);
        return xT.OE && xT.OE(TT, rT), this
      }, this.VrT = function(TT, wT) {
        var NT = yT[wT];
        if (!NT) throw new Error(`Unknown component: ${wT}.`);
        return !!NT.hash[TT]
      }, this.YrT = function(wT, NT) {
        if (!yT[NT]) throw new Error(`Unknown component: ${NT}.`);
        return GT(wT, NT), TT
      }, this.getState = function(TT, wT) {
        var NT = yT[wT];
        if (!NT) throw new Error(`Unknown component: ${wT}.`);
        return NT.hash[TT]
      }, this.GrT = function(TT) {
        var wT = yT[TT];
        if (!wT) throw new Error(`Unknown component: ${TT}.`);
        return hT(), wT.list
      }, this.hrT = function(TT) {
        if (!yT[TT]) throw new Error(`Unknown component: ${TT}.`);
        var wT = yT[TT].hash;
        return TT => wT[TT]
      }, this.mrT = function(TT) {
        if (!yT[TT]) throw new Error(`Unknown component: ${TT}.`);
        var wT = yT[TT].hash;
        return TT => !!wT[TT]
      }, this.wm = function(NT) {
        hT();
        for (var dT = 0; dT < rT.length; dT++) {
          var xT = rT[dT],
            YT = wT[xT],
            GT = yT[xT];
          YT.system(NT, GT.list), hT()
        }
        return TT
      }, this.render = function(NT) {
        hT();
        for (var dT = 0; dT < xT.length; dT++) {
          var rT = xT[dT],
            YT = wT[rT],
            GT = yT[rT];
          YT.bK(NT, GT.list), hT()
        }
        return TT
      }, this.removeMultiComponent = function(NT, dT, rT) {
        var xT = wT[dT],
          GT = yT[dT];
        if (!GT) throw new Error(`Unknown component: ${dT}.`);
        if (!xT.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(TT, wT, NT, dT) {
          var yT = NT.hash[TT];
          if (yT) {
            var rT = yT[dT];
            rT && (yT[dT] = null, wT.iJ && wT.iJ(TT, rT), YT.multiComps.push({
              entID: TT,
              data: NT
            }), oT())
          }
        }(NT, xT, GT, rT), TT
      }
    };
    var dT = NT(43073)
  },
  43073: TT => {
    function wT(TT, wT) {
      var NT = TT._map[wT];
      if (delete TT.hash[wT], delete TT._map[wT], NT === TT.list.length - 1) TT.list.pop(), TT._idList.pop();
      else {
        var dT = TT.list.pop();
        TT.list[NT] = dT;
        var yT = TT._idList.pop();
        TT._idList[NT] = yT, TT._map[yT] = NT
      }
    }
    TT.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(TT, wT) {
        if ("number" === typeof this._map[TT]) {
          var NT = this._map[TT];
          this.hash[TT] = wT, this.list[NT] = wT, this._idList[NT] = TT
        } else this._map[TT] = this.list.length, this.hash[TT] = wT, this.list.push(wT), this._idList.push(TT)
      }
      remove(TT) {
        var wT = this._map[TT];
        this.hash[TT] = null, this.list[wT] = null, this._pendingRemovals.push(TT)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var TT = 0; TT < this._pendingRemovals.length; TT++) {
          var NT = this._pendingRemovals[TT];
          null === this.hash[NT] && wT(this, NT)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  43026: TT => {
    TT.exports = function(TT) {
      for (var wT = new Array(TT), NT = 0; NT < TT; ++NT) wT[NT] = NT;
      return wT
    }
  },
  43030: TT => {
    function wT(TT) {
      return !!TT.constructor && "function" === typeof TT.constructor.isBuffer && TT.constructor.isBuffer(TT)
    }
    TT.exports = function(TT) {
      return null != TT && (wT(TT) || function(TT) {
        return "function" === typeof TT.readFloatLE && "function" === typeof TT.slice && wT(TT.slice(0, 0))
      }(TT) || !!TT._isBuffer)
    }
  },
  43204: (TT, wT, NT) => {
    TT = NT.nmd(TT);
    var dT = "__lodash_hash_undefined__",
      yT = 9007199254740991,
      rT = "[object Arguments]",
      xT = "[object Boolean]",
      YT = "[object Date]",
      GT = "[object Function]",
      oT = "[object GeneratorFunction]",
      VT = "[object Map]",
      hT = "[object Number]",
      mT = "[object Object]",
      WT = "[object Promise]",
      BT = "[object RegExp]",
      FT = "[object Set]",
      RT = "[object String]",
      ST = "[object Symbol]",
      AT = "[object WeakMap]",
      DT = "[object ArrayBuffer]",
      MT = "[object DataView]",
      uT = "[object Float32Array]",
      fT = "[object Float64Array]",
      kT = "[object Int8Array]",
      XT = "[object Int16Array]",
      UT = "[object Int32Array]",
      lT = "[object Uint8Array]",
      bT = "[object Uint8ClampedArray]",
      gT = "[object Uint16Array]",
      eT = "[object Uint32Array]",
      LT = /\w*$/,
      ET = /^\[object .+?Constructor\]$/,
      iT = /^(?:0|[1-9]\d*)$/,
      cT = {};
    cT[rT] = cT["[object Array]"] = cT[DT] = cT[MT] = cT[xT] = cT[YT] = cT[uT] = cT[fT] = cT[kT] = cT[XT] = cT[UT] = cT[VT] = cT[hT] = cT[mT] = cT[BT] = cT[FT] = cT[RT] = cT[ST] = cT[lT] = cT[bT] = cT[gT] = cT[eT] = !0, cT["[object Error]"] = cT[GT] = cT[AT] = !1;
    var KT = "object" == typeof NT.g && NT.g && NT.g.Object === Object && NT.g,
      jT = "object" == typeof self && self && self.Object === Object && self,
      PT = KT || jT || Function("return this")(),
      qT = wT && !wT.nodeType && wT,
      zT = qT && TT && !TT.nodeType && TT,
      sT = zT && zT.exports === qT;

    function aT(TT, wT) {
      return TT.set(wT[0], wT[1]), TT
    }

    function pT(TT, wT) {
      return TT.add(wT), TT
    }

    function nT(TT, wT, NT, dT) {
      var yT = -1,
        rT = TT ? TT.length : 0;
      for (dT && rT && (NT = TT[++yT]); ++yT < rT;) NT = wT(NT, TT[yT], yT, TT);
      return NT
    }

    function vT(TT) {
      var wT = !1;
      if (null != TT && "function" != typeof TT.toString) try {
        wT = !!(TT + "")
      } catch (NT) {}
      return wT
    }

    function JT(TT) {
      var wT = -1,
        NT = Array(TT.size);
      return TT.forEach((function(TT, dT) {
        NT[++wT] = [dT, TT]
      })), NT
    }

    function OT(TT, wT) {
      return function(NT) {
        return TT(wT(NT))
      }
    }

    function CT(TT) {
      var wT = -1,
        NT = Array(TT.size);
      return TT.forEach((function(TT) {
        NT[++wT] = TT
      })), NT
    }
    var ZT = Array.prototype,
      IT = Function.prototype,
      tT = Object.prototype,
      QT = PT["__core-js_shared__"],
      HT = function() {
        var TT = /[^.]+$/.exec(QT && QT.keys && QT.keys.IE_PROTO || "");
        return TT ? "Symbol(src)_1." + TT : ""
      }(),
      Tw = IT.toString,
      ww = tT.hasOwnProperty,
      Nw = tT.toString,
      dw = RegExp("^" + Tw.call(ww).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      yw = sT ? PT.Uh : void 0,
      rw = PT.Symbol,
      xw = PT.Uint8Array,
      Yw = OT(Object.getPrototypeOf, Object),
      Gw = Object.create,
      ow = tT.propertyIsEnumerable,
      Vw = ZT.splice,
      hw = Object.getOwnPropertySymbols,
      mw = yw ? yw.isBuffer : void 0,
      Ww = OT(Object.keys, Object),
      Bw = aw(PT, "DataView"),
      Fw = aw(PT, "Map"),
      Rw = aw(PT, "Promise"),
      Sw = aw(PT, "Set"),
      Aw = aw(PT, "WeakMap"),
      Dw = aw(Object, "create"),
      Mw = Ow(Bw),
      uw = Ow(Fw),
      fw = Ow(Rw),
      kw = Ow(Sw),
      Xw = Ow(Aw),
      Uw = rw ? rw.prototype : void 0,
      lw = Uw ? Uw.valueOf : void 0;

    function bw(TT) {
      var wT = -1,
        NT = TT ? TT.length : 0;
      for (this.clear(); ++wT < NT;) {
        var dT = TT[wT];
        this.set(dT[0], dT[1])
      }
    }

    function gw(TT) {
      var wT = -1,
        NT = TT ? TT.length : 0;
      for (this.clear(); ++wT < NT;) {
        var dT = TT[wT];
        this.set(dT[0], dT[1])
      }
    }

    function ew(TT) {
      var wT = -1,
        NT = TT ? TT.length : 0;
      for (this.clear(); ++wT < NT;) {
        var dT = TT[wT];
        this.set(dT[0], dT[1])
      }
    }

    function Lw(TT) {
      this.__data__ = new gw(TT)
    }

    function Ew(TT, wT) {
      var NT = Zw(TT) || function(TT) {
          return function(TT) {
            return function(TT) {
              return !!TT && "object" == typeof TT
            }(TT) && Iw(TT)
          }(TT) && ww.call(TT, "callee") && (!ow.call(TT, "callee") || Nw.call(TT) == rT)
        }(TT) ? function(TT, wT) {
          for (var NT = -1, dT = Array(TT); ++NT < TT;) dT[NT] = wT(NT);
          return dT
        }(TT.length, String) : [],
        dT = NT.length,
        yT = !!dT;
      for (var xT in TT) !wT && !ww.call(TT, xT) || yT && ("length" == xT || vw(xT, dT)) || NT.push(xT);
      return NT
    }

    function iw(TT, wT, NT) {
      var dT = TT[wT];
      ww.call(TT, wT) && Cw(dT, NT) && (void 0 !== NT || wT in TT) || (TT[wT] = NT)
    }

    function Kw(TT, wT) {
      for (var NT = TT.length; NT--;)
        if (Cw(TT[NT][0], wT)) return NT;
      return -1
    }

    function jw(TT, wT, NT, dT, yT, WT, AT) {
      var ET;
      if (dT && (ET = WT ? dT(TT, yT, WT, AT) : dT(TT)), void 0 !== ET) return ET;
      if (!Hw(TT)) return TT;
      var iT = Zw(TT);
      if (iT) {
        if (ET = function(TT) {
            var wT = TT.length,
              NT = TT.constructor(wT);
            wT && "string" == typeof TT[0] && ww.call(TT, "index") && (NT.index = TT.index, NT.input = TT.input);
            return NT
          }(TT), !wT) return function(TT, wT) {
          var NT = -1,
            dT = TT.length;
          wT || (wT = Array(dT));
          for (; ++NT < dT;) wT[NT] = TT[NT];
          return wT
        }(TT, ET)
      } else {
        var KT = nw(TT),
          jT = KT == GT || KT == oT;
        if (tw(TT)) return function(TT, wT) {
          if (wT) return TT.slice();
          var NT = new TT.constructor(TT.length);
          return TT.copy(NT), NT
        }(TT, wT);
        if (KT == mT || KT == rT || jT && !WT) {
          if (vT(TT)) return WT ? TT : {};
          if (ET = function(TT) {
              return "function" != typeof TT.constructor || Jw(TT) ? {} : (wT = Yw(TT), Hw(wT) ? Gw(wT) : {});
              var wT
            }(jT ? {} : TT), !wT) return function(TT, wT) {
            return zw(TT, pw(TT), wT)
          }(TT, function(TT, wT) {
            return TT && zw(wT, TN(wT), TT)
          }(ET, TT))
        } else {
          if (!cT[KT]) return WT ? TT : {};
          ET = function(TT, wT, NT, dT) {
            var yT = TT.constructor;
            switch (wT) {
              case DT:
                return qw(TT);
              case xT:
              case YT:
                return new yT(+TT);
              case MT:
                return function(TT, wT) {
                  var NT = wT ? qw(TT.buffer) : TT.buffer;
                  return new TT.constructor(NT, TT.byteOffset, TT.byteLength)
                }(TT, dT);
              case uT:
              case fT:
              case kT:
              case XT:
              case UT:
              case lT:
              case bT:
              case gT:
              case eT:
                return function(TT, wT) {
                  var NT = wT ? qw(TT.buffer) : TT.buffer;
                  return new TT.constructor(NT, TT.byteOffset, TT.length)
                }(TT, dT);
              case VT:
                return function(TT, wT, NT) {
                  var dT = wT ? NT(JT(TT), !0) : JT(TT);
                  return nT(dT, aT, new TT.constructor)
                }(TT, dT, NT);
              case hT:
              case RT:
                return new yT(TT);
              case BT:
                return function(TT) {
                  var wT = new TT.constructor(TT.source, LT.exec(TT));
                  return wT.lastIndex = TT.lastIndex, wT
                }(TT);
              case FT:
                return function(TT, wT, NT) {
                  var dT = wT ? NT(CT(TT), !0) : CT(TT);
                  return nT(dT, pT, new TT.constructor)
                }(TT, dT, NT);
              case ST:
                return rT = TT, lw ? Object(lw.call(rT)) : {}
            }
            var rT
          }(TT, KT, jw, wT)
        }
      }
      AT || (AT = new Lw);
      var PT = AT.get(TT);
      if (PT) return PT;
      if (AT.set(TT, ET), !iT) var qT = NT ? function(TT) {
        return function(TT, wT, NT) {
          var dT = wT(TT);
          return Zw(TT) ? dT : function(TT, wT) {
            for (var NT = -1, dT = wT.length, yT = TT.length; ++NT < dT;) TT[yT + NT] = wT[NT];
            return TT
          }(dT, NT(TT))
        }(TT, TN, pw)
      }(TT) : TN(TT);
      return function(TT, wT) {
        for (var NT = -1, dT = TT ? TT.length : 0; ++NT < dT && !1 !== wT(TT[NT], NT, TT););
      }(qT || TT, (function(yT, rT) {
        qT && (yT = TT[rT = yT]), iw(ET, rT, jw(yT, wT, NT, dT, rT, TT, AT))
      })), ET
    }

    function Pw(TT) {
      return !(!Hw(TT) || (wT = TT, HT && HT in wT)) && (Qw(TT) || vT(TT) ? dw : ET).test(Ow(TT));
      var wT
    }

    function qw(TT) {
      var wT = new TT.constructor(TT.byteLength);
      return new xw(wT).set(new xw(TT)), wT
    }

    function zw(TT, wT, NT, dT) {
      NT || (NT = {});
      for (var yT = -1, rT = wT.length; ++yT < rT;) {
        var xT = wT[yT],
          YT = dT ? dT(NT[xT], TT[xT], xT, NT, TT) : void 0;
        iw(NT, xT, void 0 === YT ? TT[xT] : YT)
      }
      return NT
    }

    function sw(TT, wT) {
      var NT = TT.__data__;
      return function(TT) {
        var wT = typeof TT;
        return "string" == wT || "number" == wT || "symbol" == wT || "boolean" == wT ? "__proto__" !== TT : null === TT
      }(wT) ? NT["string" == typeof wT ? "string" : "hash"] : NT.map
    }

    function aw(TT, wT) {
      var NT = function(TT, wT) {
        return null == TT ? void 0 : TT[wT]
      }(TT, wT);
      return Pw(NT) ? NT : void 0
    }
    bw.prototype.clear = function() {
      this.__data__ = Dw ? Dw(null) : {}
    }, bw.prototype.delete = function(TT) {
      return this.has(TT) && delete this.__data__[TT]
    }, bw.prototype.get = function(TT) {
      var wT = this.__data__;
      if (Dw) {
        var NT = wT[TT];
        return NT === dT ? void 0 : NT
      }
      return ww.call(wT, TT) ? wT[TT] : void 0
    }, bw.prototype.has = function(TT) {
      var wT = this.__data__;
      return Dw ? void 0 !== wT[TT] : ww.call(wT, TT)
    }, bw.prototype.set = function(TT, wT) {
      return this.__data__[TT] = Dw && void 0 === wT ? dT : wT, this
    }, gw.prototype.clear = function() {
      this.__data__ = []
    }, gw.prototype.delete = function(TT) {
      var wT = this.__data__,
        NT = Kw(wT, TT);
      return !(NT < 0) && (NT == wT.length - 1 ? wT.pop() : Vw.call(wT, NT, 1), !0)
    }, gw.prototype.get = function(TT) {
      var wT = this.__data__,
        NT = Kw(wT, TT);
      return NT < 0 ? void 0 : wT[NT][1]
    }, gw.prototype.has = function(TT) {
      return Kw(this.__data__, TT) > -1
    }, gw.prototype.set = function(TT, wT) {
      var NT = this.__data__,
        dT = Kw(NT, TT);
      return dT < 0 ? NT.push([TT, wT]) : NT[dT][1] = wT, this
    }, ew.prototype.clear = function() {
      this.__data__ = {
        hash: new bw,
        map: new(Fw || gw),
        string: new bw
      }
    }, ew.prototype.delete = function(TT) {
      return sw(this, TT).delete(TT)
    }, ew.prototype.get = function(TT) {
      return sw(this, TT).get(TT)
    }, ew.prototype.has = function(TT) {
      return sw(this, TT).has(TT)
    }, ew.prototype.set = function(TT, wT) {
      return sw(this, TT).set(TT, wT), this
    }, Lw.prototype.clear = function() {
      this.__data__ = new gw
    }, Lw.prototype.delete = function(TT) {
      return this.__data__.delete(TT)
    }, Lw.prototype.get = function(TT) {
      return this.__data__.get(TT)
    }, Lw.prototype.has = function(TT) {
      return this.__data__.has(TT)
    }, Lw.prototype.set = function(TT, wT) {
      var NT = this.__data__;
      if (NT instanceof gw) {
        var dT = NT.__data__;
        if (!Fw || dT.length < 199) return dT.push([TT, wT]), this;
        NT = this.__data__ = new ew(dT)
      }
      return NT.set(TT, wT), this
    };
    var pw = hw ? OT(hw, Object) : function() {
        return []
      },
      nw = function(TT) {
        return Nw.call(TT)
      };

    function vw(TT, wT) {
      return !!(wT = null == wT ? yT : wT) && ("number" == typeof TT || iT.test(TT)) && TT > -1 && TT % 1 == 0 && TT < wT
    }

    function Jw(TT) {
      var wT = TT && TT.constructor;
      return TT === ("function" == typeof wT && wT.prototype || tT)
    }

    function Ow(TT) {
      if (null != TT) {
        try {
          return Tw.call(TT)
        } catch (wT) {}
        try {
          return TT + ""
        } catch (wT) {}
      }
      return ""
    }

    function Cw(TT, wT) {
      return TT === wT || TT !== TT && wT !== wT
    }(Bw && nw(new Bw(new ArrayBuffer(1))) != MT || Fw && nw(new Fw) != VT || Rw && nw(Rw.resolve()) != WT || Sw && nw(new Sw) != FT || Aw && nw(new Aw) != AT) && (nw = function(TT) {
      var wT = Nw.call(TT),
        NT = wT == mT ? TT.constructor : void 0,
        dT = NT ? Ow(NT) : void 0;
      if (dT) switch (dT) {
        case Mw:
          return MT;
        case uw:
          return VT;
        case fw:
          return WT;
        case kw:
          return FT;
        case Xw:
          return AT
      }
      return wT
    });
    var Zw = Array.isArray;

    function Iw(TT) {
      return null != TT && function(TT) {
        return "number" == typeof TT && TT > -1 && TT % 1 == 0 && TT <= yT
      }(TT.length) && !Qw(TT)
    }
    var tw = mw || function() {
      return !1
    };

    function Qw(TT) {
      var wT = Hw(TT) ? Nw.call(TT) : "";
      return wT == GT || wT == oT
    }

    function Hw(TT) {
      var wT = typeof TT;
      return !!TT && ("object" == wT || "function" == wT)
    }

    function TN(TT) {
      return Iw(TT) ? Ew(TT) : function(TT) {
        if (!Jw(TT)) return Ww(TT);
        var wT = [];
        for (var NT in Object(TT)) ww.call(TT, NT) && "constructor" != NT && wT.push(NT);
        return wT
      }(TT)
    }
    TT.exports = function(TT) {
      return jw(TT, !0, !0)
    }
  },
  43018: (TT, wT, NT) => {
    var dT = NT(43026),
      yT = NT(43030),
      rT = "undefined" !== typeof Float64Array;

    function xT(TT, wT) {
      return TT[0] - wT[0]
    }

    function YT() {
      var TT, wT = this.stride,
        NT = new Array(wT.length);
      for (TT = 0; TT < NT.length; ++TT) NT[TT] = [Math.abs(wT[TT]), TT];
      NT.sort(xT);
      var dT = new Array(NT.length);
      for (TT = 0; TT < dT.length; ++TT) dT[TT] = NT[TT][1];
      return dT
    }

    function GT(TT, wT) {
      var NT = ["View", wT, "d", TT].join("");
      wT < 0 && (NT = "View_Nil" + TT);
      var yT = "generic" === TT;
      if (-1 === wT) {
        var rT = "function " + NT + "(a){this.data=a;};var proto=" + NT + ".prototype;proto.dtype='" + TT + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + NT + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + NT + "(a){return new " + NT + "(a);}";
        return new Function(rT)()
      }
      if (0 === wT) {
        rT = "function " + NT + "(a,d) {this.data = a;this.offset = d};var proto=" + NT + ".prototype;proto.dtype='" + TT + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + NT + "_copy() {return new " + NT + "(this.data,this.offset)};proto.pick=function " + NT + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + NT + "_get(){return " + (yT ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + NT + "_set(v){return " + (yT ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + NT + "(a,b,c,d){return new " + NT + "(a,d)}";
        return new Function("TrivialArray", rT)(oT[TT][0])
      }
      rT = ["'use strict'"];
      var xT = dT(wT),
        GT = xT.map((function(TT) {
          return "i" + TT
        })),
        VT = "this.offset+" + xT.map((function(TT) {
          return "this.stride[" + TT + "]*i" + TT
        })).join("+"),
        hT = xT.map((function(TT) {
          return "b" + TT
        })).join(","),
        mT = xT.map((function(TT) {
          return "c" + TT
        })).join(",");
      rT.push("function " + NT + "(a," + hT + "," + mT + ",d){this.data=a", "this.shape=[" + hT + "]", "this.stride=[" + mT + "]", "this.offset=d|0}", "var proto=" + NT + ".prototype", "proto.dtype='" + TT + "'", "proto.dimension=" + wT), rT.push("Object.defineProperty(proto,'size',{get:function " + NT + "_size(){return " + xT.map((function(TT) {
        return "this.shape[" + TT + "]"
      })).join("*"), "}})"), 1 === wT ? rT.push("proto.order=[0]") : (rT.push("Object.defineProperty(proto,'order',{get:"), wT < 4 ? (rT.push("function " + NT + "_order(){"), 2 === wT ? rT.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === wT && rT.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : rT.push("ORDER})")), rT.push("proto.set=function " + NT + "_set(" + GT.join(",") + ",v){"), yT ? rT.push("return this.data.set(" + VT + ",v)}") : rT.push("return this.data[" + VT + "]=v}"), rT.push("proto.get=function " + NT + "_get(" + GT.join(",") + "){"), yT ? rT.push("return this.data.get(" + VT + ")}") : rT.push("return this.data[" + VT + "]}"), rT.push("proto.index=function " + NT + "_index(", GT.join(), "){return " + VT + "}"), rT.push("proto.hi=function " + NT + "_hi(" + GT.join(",") + "){return new " + NT + "(this.data," + xT.map((function(TT) {
        return ["(typeof i", TT, "!=='number'||i", TT, "<0)?this.shape[", TT, "]:i", TT, "|0"].join("")
      })).join(",") + "," + xT.map((function(TT) {
        return "this.stride[" + TT + "]"
      })).join(",") + ",this.offset)}");
      var WT = xT.map((function(TT) {
          return "a" + TT + "=this.shape[" + TT + "]"
        })),
        BT = xT.map((function(TT) {
          return "c" + TT + "=this.stride[" + TT + "]"
        }));
      rT.push("proto.lo=function " + NT + "_lo(" + GT.join(",") + "){var b=this.offset,d=0," + WT.join(",") + "," + BT.join(","));
      for (var FT = 0; FT < wT; ++FT) rT.push("if(typeof i" + FT + "==='number'&&i" + FT + ">=0){d=i" + FT + "|0;b+=c" + FT + "*d;a" + FT + "-=d}");
      rT.push("return new " + NT + "(this.data," + xT.map((function(TT) {
        return "a" + TT
      })).join(",") + "," + xT.map((function(TT) {
        return "c" + TT
      })).join(",") + ",b)}"), rT.push("proto.step=function " + NT + "_step(" + GT.join(",") + "){var " + xT.map((function(TT) {
        return "a" + TT + "=this.shape[" + TT + "]"
      })).join(",") + "," + xT.map((function(TT) {
        return "b" + TT + "=this.stride[" + TT + "]"
      })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
      for (FT = 0; FT < wT; ++FT) rT.push("if(typeof i" + FT + "==='number'){d=i" + FT + "|0;if(d<0){c+=b" + FT + "*(a" + FT + "-1);a" + FT + "=ceil(-a" + FT + "/d)}else{a" + FT + "=ceil(a" + FT + "/d)}b" + FT + "*=d}");
      rT.push("return new " + NT + "(this.data," + xT.map((function(TT) {
        return "a" + TT
      })).join(",") + "," + xT.map((function(TT) {
        return "b" + TT
      })).join(",") + ",c)}");
      var RT = new Array(wT),
        ST = new Array(wT);
      for (FT = 0; FT < wT; ++FT) RT[FT] = "a[i" + FT + "]", ST[FT] = "b[i" + FT + "]";
      rT.push("proto.transpose=function " + NT + "_transpose(" + GT + "){" + GT.map((function(TT, wT) {
        return TT + "=(" + TT + "===undefined?" + wT + ":" + TT + "|0)"
      })).join(";"), "var a=this.shape,b=this.stride;return new " + NT + "(this.data," + RT.join(",") + "," + ST.join(",") + ",this.offset)}"), rT.push("proto.pick=function " + NT + "_pick(" + GT + "){var a=[],b=[],c=this.offset");
      for (FT = 0; FT < wT; ++FT) rT.push("if(typeof i" + FT + "==='number'&&i" + FT + ">=0){c=(c+this.stride[" + FT + "]*i" + FT + ")|0}else{a.push(this.shape[" + FT + "]);b.push(this.stride[" + FT + "])}");
      return rT.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), rT.push("return function construct_" + NT + "(data,shape,stride,offset){return new " + NT + "(data," + xT.map((function(TT) {
        return "shape[" + TT + "]"
      })).join(",") + "," + xT.map((function(TT) {
        return "stride[" + TT + "]"
      })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", rT.join("\n"))(oT[TT], YT)
    }
    var oT = {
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
    TT.exports = function(TT, wT, NT, dT) {
      if (void 0 === TT) return (0, oT.array[0])([]);
      "number" === typeof TT && (TT = [TT]), void 0 === wT && (wT = [TT.length]);
      var xT = wT.length;
      if (void 0 === NT) {
        NT = new Array(xT);
        for (var YT = xT - 1, VT = 1; YT >= 0; --YT) NT[YT] = VT, VT *= wT[YT]
      }
      if (void 0 === dT) {
        dT = 0;
        for (YT = 0; YT < xT; ++YT) NT[YT] < 0 && (dT -= (wT[YT] - 1) * NT[YT])
      }
      for (var hT = function(TT) {
          if (yT(TT)) return "buffer";
          if (rT) switch (Object.prototype.toString.call(TT)) {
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
          return Array.isArray(TT) ? "array" : "generic"
        }(TT), mT = oT[hT]; mT.length <= xT + 1;) mT.push(GT(hT, mT.length - 1));
      return (0, mT[xT + 1])(TT, wT, NT, dT)
    }
  },
  43233: TT => {
    function wT(TT, wT, NT) {
      for (var dT = TT.length, yT = -1 / 0, rT = 1 / 0, xT = 0; xT < dT; xT++) {
        var YT = (NT[0][xT] - TT[xT]) / wT[xT],
          GT = (NT[1][xT] - TT[xT]) / wT[xT];
        if (YT > GT) {
          var oT = YT;
          YT = GT, GT = oT
        }
        if (GT < yT || YT > rT) return 1 / 0;
        YT > yT && (yT = YT), GT < rT && (rT = GT)
      }
      return yT > rT ? 1 / 0 : yT
    }
    TT.exports = function(TT, NT, dT, yT) {
      var rT = wT(NT, dT, yT);
      if (rT === 1 / 0) TT = null;
      else {
        TT = TT || [];
        for (var xT = 0; xT < NT.length; xT++) TT[xT] = NT[xT] + dT[xT] * rT
      }
      return TT
    }, TT.exports.distance = wT
  },
  41107: (TT, wT, NT) => {
    var dT = NT(41114);

    function yT(TT) {
      for (var wT, NT, yT = 0, rT = TT.length, xT = 0; xT < TT.length;) {
        for (wT = TT[xT], NT = 0; xT < rT && TT[xT] === wT;) ++xT, ++NT;
        yT += dT.log2(NT) / 7 | 0, yT += dT.log2(wT >>> 0) / 7 | 0, yT += 2
      }
      return yT
    }
    wT.size = yT, wT.encode = function(TT, wT) {
      wT || (wT = new Uint8Array(yT(TT)));
      for (var NT, dT, rT = 0, xT = wT.length, YT = 0; YT < TT.length;) {
        for (NT = TT[YT], dT = 0; YT < TT.length && TT[YT] === NT;) ++YT, ++dT;
        for (; rT < xT && dT >= 128;) wT[rT++] = 128 + (127 & dT), dT >>>= 7;
        if (rT >= xT) throw new Error("RLE buffer overflow");
        for (wT[rT++] = dT, NT >>>= 0; rT < xT && NT >= 128;) wT[rT++] = 128 + (127 & NT), NT >>>= 7;
        if (rT >= xT) throw new Error("RLE buffer overflow");
        wT[rT++] = NT
      }
      return wT
    }, wT.decode = function(TT, wT) {
      for (var NT, dT, yT, rT, xT = wT.length, YT = TT.length, GT = 0, oT = 0; oT < YT;) {
        for (NT = 0, dT = 0; oT < YT && TT[oT] >= 128;) NT += (127 & TT[oT++]) << dT, dT += 7;
        if (NT += TT[oT++] << dT, oT >= YT) throw new Error("RLE buffer underrun");
        if (GT + NT > xT) throw new Error("Chunk buffer overflow");
        for (yT = 0, dT = 0; oT < YT && TT[oT] >= 128;) yT += (127 & TT[oT++]) << dT, dT += 7;
        if (oT >= YT) throw new Error("RLE buffer underrun");
        for (yT += TT[oT++] << dT, rT = 0; rT < NT; ++rT) wT[GT++] = yT
      }
      return wT
    }
  },
  41114: (TT, wT) => {
    function NT(TT) {
      var wT = 32;
      return (TT &= -TT) && wT--, 65535 & TT && (wT -= 16), 16711935 & TT && (wT -= 8), 252645135 & TT && (wT -= 4), 858993459 & TT && (wT -= 2), 1431655765 & TT && (wT -= 1), wT
    }
    wT.INT_BITS = 32, wT.INT_MAX = 2147483647, wT.INT_MIN = -1 << 31, wT.sign = function(TT) {
      return (TT > 0) - (TT < 0)
    }, wT.abs = function(TT) {
      var wT = TT >> 31;
      return (TT ^ wT) - wT
    }, wT.min = function(TT, wT) {
      return wT ^ (TT ^ wT) & -(TT < wT)
    }, wT.max = function(TT, wT) {
      return TT ^ (TT ^ wT) & -(TT < wT)
    }, wT.isPow2 = function(TT) {
      return !(TT & TT - 1) && !!TT
    }, wT.log2 = function(TT) {
      var wT, NT;
      return wT = (TT > 65535) << 4, wT |= NT = ((TT >>>= wT) > 255) << 3, wT |= NT = ((TT >>>= NT) > 15) << 2, (wT |= NT = ((TT >>>= NT) > 3) << 1) | (TT >>>= NT) >> 1
    }, wT.log10 = function(TT) {
      return TT >= 1e9 ? 9 : TT >= 1e8 ? 8 : TT >= 1e7 ? 7 : TT >= 1e6 ? 6 : TT >= 1e5 ? 5 : TT >= 1e4 ? 4 : TT >= 1e3 ? 3 : TT >= 100 ? 2 : TT >= 10 ? 1 : 0
    }, wT.popCount = function(TT) {
      return 16843009 * ((TT = (858993459 & (TT -= TT >>> 1 & 1431655765)) + (TT >>> 2 & 858993459)) + (TT >>> 4) & 252645135) >>> 24
    }, wT.countTrailingZeros = NT, wT.nextPow2 = function(TT) {
      return TT += 0 === TT, --TT, TT |= TT >>> 1, TT |= TT >>> 2, TT |= TT >>> 4, TT |= TT >>> 8, (TT |= TT >>> 16) + 1
    }, wT.prevPow2 = function(TT) {
      return TT |= TT >>> 1, TT |= TT >>> 2, TT |= TT >>> 4, TT |= TT >>> 8, (TT |= TT >>> 16) - (TT >>> 1)
    }, wT.parity = function(TT) {
      return TT ^= TT >>> 16, TT ^= TT >>> 8, TT ^= TT >>> 4, 27030 >>> (TT &= 15) & 1
    };
    var dT = new Array(256);
    ! function(TT) {
      for (var wT = 0; wT < 256; ++wT) {
        var NT = wT,
          dT = wT,
          yT = 7;
        for (NT >>>= 1; NT; NT >>>= 1) dT <<= 1, dT |= 1 & NT, --yT;
        TT[wT] = dT << yT & 255
      }
    }(dT), wT.reverse = function(TT) {
      return dT[255 & TT] << 24 | dT[TT >>> 8 & 255] << 16 | dT[TT >>> 16 & 255] << 8 | dT[TT >>> 24 & 255]
    }, wT.interleave2 = function(TT, wT) {
      return (TT = 1431655765 & ((TT = 858993459 & ((TT = 252645135 & ((TT = 16711935 & ((TT &= 65535) | TT << 8)) | TT << 4)) | TT << 2)) | TT << 1)) | (wT = 1431655765 & ((wT = 858993459 & ((wT = 252645135 & ((wT = 16711935 & ((wT &= 65535) | wT << 8)) | wT << 4)) | wT << 2)) | wT << 1)) << 1
    }, wT.deinterleave2 = function(TT, wT) {
      return (TT = 65535 & ((TT = 16711935 & ((TT = 252645135 & ((TT = 858993459 & ((TT = TT >>> wT & 1431655765) | TT >>> 1)) | TT >>> 2)) | TT >>> 4)) | TT >>> 16)) << 16 >> 16
    }, wT.interleave3 = function(TT, wT, NT) {
      return TT = 1227133513 & ((TT = 3272356035 & ((TT = 251719695 & ((TT = 4278190335 & ((TT &= 1023) | TT << 16)) | TT << 8)) | TT << 4)) | TT << 2), (TT |= (wT = 1227133513 & ((wT = 3272356035 & ((wT = 251719695 & ((wT = 4278190335 & ((wT &= 1023) | wT << 16)) | wT << 8)) | wT << 4)) | wT << 2)) << 1) | (NT = 1227133513 & ((NT = 3272356035 & ((NT = 251719695 & ((NT = 4278190335 & ((NT &= 1023) | NT << 16)) | NT << 8)) | NT << 4)) | NT << 2)) << 2
    }, wT.deinterleave3 = function(TT, wT) {
      return (TT = 1023 & ((TT = 4278190335 & ((TT = 251719695 & ((TT = 3272356035 & ((TT = TT >>> wT & 1227133513) | TT >>> 2)) | TT >>> 4)) | TT >>> 8)) | TT >>> 16)) << 22 >> 22
    }, wT.nextCombination = function(TT) {
      var wT = TT | TT - 1;
      return wT + 1 | (~wT & -~wT) - 1 >>> NT(TT) + 1
    }
  },
  42406: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => FT,
      f: () => mT,
      i: () => WT,
      m: () => GT,
      p: () => hT,
      s: () => VT,
      u: () => oT
    });
    var dT = NT(41278),
      yT = NT(41349),
      rT = NT(41297);
    class xT {
      constructor(TT, wT, NT) {
        this.name = TT, this.from = wT, this.to = NT
      }
      clone() {
        return new xT(this.name, this.from, this.to)
      }
    }
    var YT = NT(41337);
    const GT = Object.freeze(new dT.d(0, 0, 0, 0)),
      oT = Object.freeze(dT.p.Zero()),
      VT = Object.freeze(dT.l.Zero()),
      hT = Object.freeze(YT.c.Zero()),
      mT = Object.freeze(yT.d.Black()),
      WT = Object.freeze(new yT.f(0, 0, 0, 0)),
      BT = {
        key: 0,
        repeatCount: 0,
        Ky: 2
      };
    class FT {
      static _PrepareAnimation(TT, wT, NT, rT, xT, GT, oT, VT) {
        let hT;
        if (!isNaN(parseFloat(xT)) && isFinite(xT) ? hT = FT.ANIMATIONTYPE_FLOAT : xT instanceof dT.d ? hT = FT.ANIMATIONTYPE_QUATERNION : xT instanceof dT.p ? hT = FT.ANIMATIONTYPE_VECTOR3 : xT instanceof dT.l ? hT = FT.ANIMATIONTYPE_VECTOR2 : xT instanceof yT.d ? hT = FT.ANIMATIONTYPE_COLOR3 : xT instanceof yT.f ? hT = FT.ANIMATIONTYPE_COLOR4 : xT instanceof YT.c && (hT = FT.ANIMATIONTYPE_SIZE), void 0 == hT) return null;
        const mT = new FT(TT, wT, NT, hT, oT),
          WT = [{
            frame: 0,
            value: xT
          }, {
            frame: rT,
            value: GT
          }];
        return mT.setKeys(WT), void 0 !== VT && mT.setEasingFunction(VT), mT
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const TT of this._runtimeAnimations)
          if (!TT.isStopped()) return !0;
        return !1
      }
      constructor(TT, wT, NT, dT, yT, rT) {
        this.name = TT, this.targetProperty = wT, this.framePerSecond = NT, this.dataType = dT, this.Ky = yT, this.enableBlending = rT, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = wT.split("."), this.dataType = dT, this.Ky = void 0 === yT ? FT.ANIMATIONLOOPMODE_CYCLE : yT, this.uniqueId = FT._UniqueIdGenerator++
      }
      toString(TT) {
        let wT = "Name: " + this.name + ", property: " + this.targetProperty;
        if (wT += ", datatype: " + ["Float", "sE", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], wT += ", nKeys: " + (this._keys ? this._keys.length : "none"), wT += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), TT) {
          wT += ", Ranges: {";
          let TT = !0;
          for (const NT in this._ranges) TT || (wT += ", "), TT = !1, wT += NT;
          wT += "}"
        }
        return wT
      }
      addEvent(TT) {
        this._events.push(TT), this._events.sort(((TT, wT) => TT.frame - wT.frame))
      }
      removeEvents(TT) {
        for (let wT = 0; wT < this._events.length; wT++) this._events[wT].frame === TT && (this._events.splice(wT, 1), wT--)
      }
      getEvents() {
        return this._events
      }
      createRange(TT, wT, NT) {
        this._ranges[TT] || (this._ranges[TT] = new xT(TT, wT, NT))
      }
      deleteRange(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const NT = this._ranges[TT];
        if (NT) {
          if (wT) {
            const TT = NT.from,
              wT = NT.to;
            for (let NT = this._keys.length - 1; NT >= 0; NT--) this._keys[NT].frame >= TT && this._keys[NT].frame <= wT && this._keys.splice(NT, 1)
          }
          this._ranges[TT] = null
        }
      }
      getRange(TT) {
        return this._ranges[TT]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let TT = 0;
        for (let wT = 0, NT = this._keys.length; wT < NT; wT++) TT < this._keys[wT].frame && (TT = this._keys[wT].frame);
        return TT
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(TT) {
        this._easingFunction = TT
      }
      floatInterpolateFunction(TT, wT, NT) {
        return (0, rT.i)(TT, wT, NT)
      }
      floatInterpolateFunctionWithTangents(TT, wT, NT, dT, yT) {
        return (0, rT.e)(TT, wT, NT, dT, yT)
      }
      quaternionInterpolateFunction(TT, wT, NT) {
        return dT.d.Slerp(TT, wT, NT)
      }
      quaternionInterpolateFunctionWithTangents(TT, wT, NT, yT, rT) {
        return dT.d.Hermite(TT, wT, NT, yT, rT).normalize()
      }
      vector3InterpolateFunction(TT, wT, NT) {
        return dT.p.Lerp(TT, wT, NT)
      }
      vector3InterpolateFunctionWithTangents(TT, wT, NT, yT, rT) {
        return dT.p.Hermite(TT, wT, NT, yT, rT)
      }
      vector2InterpolateFunction(TT, wT, NT) {
        return dT.l.Lerp(TT, wT, NT)
      }
      vector2InterpolateFunctionWithTangents(TT, wT, NT, yT, rT) {
        return dT.l.Hermite(TT, wT, NT, yT, rT)
      }
      sizeInterpolateFunction(TT, wT, NT) {
        return YT.c.Lerp(TT, wT, NT)
      }
      color3InterpolateFunction(TT, wT, NT) {
        return yT.d.Lerp(TT, wT, NT)
      }
      color3InterpolateFunctionWithTangents(TT, wT, NT, dT, rT) {
        return yT.d.Hermite(TT, wT, NT, dT, rT)
      }
      color4InterpolateFunction(TT, wT, NT) {
        return yT.f.Lerp(TT, wT, NT)
      }
      color4InterpolateFunctionWithTangents(TT, wT, NT, dT, rT) {
        return yT.f.Hermite(TT, wT, NT, dT, rT)
      }
      _getKeyValue(TT) {
        return "function" === typeof TT ? TT() : TT
      }
      evaluate(TT) {
        return BT.key = 0, this._interpolate(TT, BT)
      }
      _interpolate(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (wT.Ky === FT.ANIMATIONLOOPMODE_CONSTANT && wT.repeatCount > 0) return wT.highLimitValue.clone ? wT.highLimitValue.clone() : wT.highLimitValue;
        const dT = this._keys;
        let yT;
        if (this._coreAnimation) yT = this._coreAnimation._key;
        else {
          const rT = dT.length;
          for (yT = wT.key; yT >= 0 && TT < dT[yT].frame;) --yT;
          for (; yT + 1 <= rT - 1 && TT >= dT[yT + 1].frame;) ++yT;
          if (wT.key = yT, yT < 0) return NT ? void 0 : this._getKeyValue(dT[0].value);
          if (yT + 1 > rT - 1) return NT ? void 0 : this._getKeyValue(dT[rT - 1].value);
          this._key = yT
        }
        const rT = dT[yT],
          xT = dT[yT + 1];
        if (NT && (TT === rT.frame || TT === xT.frame)) return;
        const YT = this._getKeyValue(rT.value),
          BT = this._getKeyValue(xT.value);
        if (1 === rT.interpolation) return xT.frame > TT ? YT : BT;
        const RT = void 0 !== rT.outTangent && void 0 !== xT.inTangent,
          ST = xT.frame - rT.frame;
        let AT = (TT - rT.frame) / ST;
        const DT = rT.easingFunction || this.getEasingFunction();
        switch (DT && (AT = DT.ease(AT)), this.dataType) {
          case FT.ANIMATIONTYPE_FLOAT: {
            const TT = RT ? this.floatInterpolateFunctionWithTangents(YT, rT.outTangent * ST, BT, xT.inTangent * ST, AT) : this.floatInterpolateFunction(YT, BT, AT);
            switch (wT.Ky) {
              case FT.ANIMATIONLOOPMODE_CYCLE:
              case FT.ANIMATIONLOOPMODE_CONSTANT:
              case FT.ANIMATIONLOOPMODE_YOYO:
                return TT;
              case FT.ANIMATIONLOOPMODE_RELATIVE:
              case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (wT.offsetValue ?? 0) * wT.repeatCount + TT
            }
            break
          }
          case FT.ANIMATIONTYPE_QUATERNION: {
            const TT = RT ? this.quaternionInterpolateFunctionWithTangents(YT, rT.outTangent.scale(ST), BT, xT.inTangent.scale(ST), AT) : this.quaternionInterpolateFunction(YT, BT, AT);
            switch (wT.Ky) {
              case FT.ANIMATIONLOOPMODE_CYCLE:
              case FT.ANIMATIONLOOPMODE_CONSTANT:
              case FT.ANIMATIONLOOPMODE_YOYO:
                return TT;
              case FT.ANIMATIONLOOPMODE_RELATIVE:
              case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return TT.addInPlace((wT.offsetValue || GT).scale(wT.repeatCount))
            }
            return TT
          }
          case FT.ANIMATIONTYPE_VECTOR3: {
            const TT = RT ? this.vector3InterpolateFunctionWithTangents(YT, rT.outTangent.scale(ST), BT, xT.inTangent.scale(ST), AT) : this.vector3InterpolateFunction(YT, BT, AT);
            switch (wT.Ky) {
              case FT.ANIMATIONLOOPMODE_CYCLE:
              case FT.ANIMATIONLOOPMODE_CONSTANT:
              case FT.ANIMATIONLOOPMODE_YOYO:
                return TT;
              case FT.ANIMATIONLOOPMODE_RELATIVE:
              case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return TT.add((wT.offsetValue || oT).scale(wT.repeatCount))
            }
            break
          }
          case FT.ANIMATIONTYPE_VECTOR2: {
            const TT = RT ? this.vector2InterpolateFunctionWithTangents(YT, rT.outTangent.scale(ST), BT, xT.inTangent.scale(ST), AT) : this.vector2InterpolateFunction(YT, BT, AT);
            switch (wT.Ky) {
              case FT.ANIMATIONLOOPMODE_CYCLE:
              case FT.ANIMATIONLOOPMODE_CONSTANT:
              case FT.ANIMATIONLOOPMODE_YOYO:
                return TT;
              case FT.ANIMATIONLOOPMODE_RELATIVE:
              case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return TT.add((wT.offsetValue || VT).scale(wT.repeatCount))
            }
            break
          }
          case FT.ANIMATIONTYPE_SIZE:
            switch (wT.Ky) {
              case FT.ANIMATIONLOOPMODE_CYCLE:
              case FT.ANIMATIONLOOPMODE_CONSTANT:
              case FT.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(YT, BT, AT);
              case FT.ANIMATIONLOOPMODE_RELATIVE:
              case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(YT, BT, AT).add((wT.offsetValue || hT).scale(wT.repeatCount))
            }
            break;
          case FT.ANIMATIONTYPE_COLOR3: {
            const TT = RT ? this.color3InterpolateFunctionWithTangents(YT, rT.outTangent.scale(ST), BT, xT.inTangent.scale(ST), AT) : this.color3InterpolateFunction(YT, BT, AT);
            switch (wT.Ky) {
              case FT.ANIMATIONLOOPMODE_CYCLE:
              case FT.ANIMATIONLOOPMODE_CONSTANT:
              case FT.ANIMATIONLOOPMODE_YOYO:
                return TT;
              case FT.ANIMATIONLOOPMODE_RELATIVE:
              case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return TT.add((wT.offsetValue || mT).scale(wT.repeatCount))
            }
            break
          }
          case FT.ANIMATIONTYPE_COLOR4: {
            const TT = RT ? this.color4InterpolateFunctionWithTangents(YT, rT.outTangent.scale(ST), BT, xT.inTangent.scale(ST), AT) : this.color4InterpolateFunction(YT, BT, AT);
            switch (wT.Ky) {
              case FT.ANIMATIONLOOPMODE_CYCLE:
              case FT.ANIMATIONLOOPMODE_CONSTANT:
              case FT.ANIMATIONLOOPMODE_YOYO:
                return TT;
              case FT.ANIMATIONLOOPMODE_RELATIVE:
              case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return TT.add((wT.offsetValue || WT).scale(wT.repeatCount))
            }
            break
          }
          case FT.ANIMATIONTYPE_MATRIX:
            switch (wT.Ky) {
              case FT.ANIMATIONLOOPMODE_CYCLE:
              case FT.ANIMATIONLOOPMODE_CONSTANT:
              case FT.ANIMATIONLOOPMODE_YOYO:
                return FT.AllowMatricesInterpolation ? this.matrixInterpolateFunction(YT, BT, AT, wT.workValue) : YT;
              case FT.ANIMATIONLOOPMODE_RELATIVE:
              case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return YT
            }
        }
        return 0
      }
      matrixInterpolateFunction(TT, wT, NT, yT) {
        return FT.AllowMatrixDecomposeForInterpolation ? yT ? (dT.c.DecomposeLerpToRef(TT, wT, NT, yT), yT) : dT.c.DecomposeLerp(TT, wT, NT) : yT ? (dT.c.LerpToRef(TT, wT, NT, yT), yT) : dT.c.Lerp(TT, wT, NT)
      }
      clone() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const wT = new FT(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.Ky);
        if (wT.enableBlending = this.enableBlending, wT.blendingSpeed = this.blendingSpeed, this._keys && wT.setKeys(this._keys, !1, TT), this._ranges) {
          wT._ranges = {};
          for (const TT in this._ranges) {
            const NT = this._ranges[TT];
            NT && (wT._ranges[TT] = NT.clone())
          }
        }
        return wT
      }
      setKeys(TT) {
        let wT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = TT;
        else if (this._keys = TT.slice(0), wT)
          for (let NT = 0; NT < this._keys.length; NT++) {
            const TT = this._keys[NT];
            this._keys[NT] = {
              frame: TT.frame,
              value: TT.value.clone ? TT.value.clone() : TT.value,
              inTangent: TT.inTangent && TT.inTangent.clone ? TT.inTangent.clone() : TT.inTangent,
              outTangent: TT.outTangent && TT.outTangent.clone ? TT.outTangent.clone() : TT.outTangent,
              interpolation: TT.interpolation,
              lockedTangent: TT.lockedTangent,
              easingFunction: TT.easingFunction
            }
          }
      }
      createKeyForFrame(TT) {
        BT.key = 0;
        const wT = this._interpolate(TT, BT, !0);
        if (!wT) return this._keys[BT.key].frame === TT ? BT.key : BT.key + 1;
        const NT = {
          frame: TT,
          value: wT.clone ? wT.clone() : wT
        };
        return this._keys.splice(BT.key + 1, 0, NT), BT.key + 1
      }
      serialize() {
        const TT = {};
        TT.name = this.name, TT.property = this.targetProperty, TT.framePerSecond = this.framePerSecond, TT.dataType = this.dataType, TT.loopBehavior = this.Ky, TT.enableBlending = this.enableBlending, TT.blendingSpeed = this.blendingSpeed;
        const wT = this.dataType;
        TT.keys = [];
        const NT = this.getKeys();
        for (let dT = 0; dT < NT.length; dT++) {
          const yT = NT[dT],
            rT = {};
          switch (rT.frame = yT.frame, wT) {
            case FT.ANIMATIONTYPE_FLOAT:
              rT.values = [yT.value], void 0 !== yT.inTangent && rT.values.push(yT.inTangent), void 0 !== yT.outTangent && (void 0 === yT.inTangent && rT.values.push(void 0), rT.values.push(yT.outTangent)), void 0 !== yT.interpolation && (void 0 === yT.inTangent && rT.values.push(void 0), void 0 === yT.outTangent && rT.values.push(void 0), rT.values.push(yT.interpolation));
              break;
            case FT.ANIMATIONTYPE_QUATERNION:
            case FT.ANIMATIONTYPE_MATRIX:
            case FT.ANIMATIONTYPE_VECTOR3:
            case FT.ANIMATIONTYPE_COLOR3:
            case FT.ANIMATIONTYPE_COLOR4:
              rT.values = yT.value.xdT(), void 0 != yT.inTangent && rT.values.push(yT.inTangent.xdT()), void 0 != yT.outTangent && (void 0 === yT.inTangent && rT.values.push(void 0), rT.values.push(yT.outTangent.xdT())), void 0 !== yT.interpolation && (void 0 === yT.inTangent && rT.values.push(void 0), void 0 === yT.outTangent && rT.values.push(void 0), rT.values.push(yT.interpolation))
          }
          TT.keys.push(rT)
        }
        TT.Am = [];
        for (const dT in this._ranges) {
          const wT = this._ranges[dT];
          if (!wT) continue;
          const NT = {};
          NT.name = dT, NT.from = wT.from, NT.to = wT.to, TT.Am.push(NT)
        }
        return TT
      }
      static _UniversalLerp(TT, wT, NT) {
        const dT = TT.constructor;
        return dT.Lerp ? dT.Lerp(TT, wT, NT) : dT.Slerp ? dT.Slerp(TT, wT, NT) : TT.toFixed ? TT * (1 - NT) + NT * wT : wT
      }
    }
    FT._UniqueIdGenerator = 0, FT.AllowMatricesInterpolation = !1, FT.AllowMatrixDecomposeForInterpolation = !0, FT.InheritOriginalValueFromActiveAnimations = !1, FT.SnippetUrl = "https://snippet.babylonjs.com", FT.ANIMATIONTYPE_FLOAT = 0, FT.ANIMATIONTYPE_VECTOR3 = 1, FT.ANIMATIONTYPE_QUATERNION = 2, FT.ANIMATIONTYPE_MATRIX = 3, FT.ANIMATIONTYPE_COLOR3 = 4, FT.ANIMATIONTYPE_COLOR4 = 7, FT.ANIMATIONTYPE_VECTOR2 = 5, FT.ANIMATIONTYPE_SIZE = 6, FT.ANIMATIONLOOPMODE_RELATIVE = 0, FT.ANIMATIONLOOPMODE_CYCLE = 1, FT.ANIMATIONLOOPMODE_CONSTANT = 2, FT.ANIMATIONLOOPMODE_YOYO = 4, FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5
  },
  43304: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT.d,
      e: () => dT.j
    });
    var dT = NT(41460);
    (0, dT.f)()
  },
  42400: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => aT
    });
    var dT, yT = NT(41319),
      rT = NT(41323),
      xT = NT(41143),
      YT = NT(41278),
      GT = NT(41297),
      oT = NT(41544),
      VT = NT(41708),
      hT = NT(41500),
      mT = NT(41210),
      WT = NT(41284);
    class BT {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(TT) {
        this._zoomStopsAnimation = TT
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(TT) {
        this._idleRotationSpeed = TT
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(TT) {
        this._idleRotationWaitTime = TT
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(TT) {
        this._idleRotationSpinupTime = TT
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
      attach(TT) {
        this._attachedCamera = TT;
        const wT = this._attachedCamera.dTT();
        this._onPrePointerObservableObserver = wT.onPrePointerObservable.add((TT => {
          TT.type !== hT.b.POINTERDOWN ? TT.type === hT.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = TT.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const TT = mT.c.Now;
          let wT = 0;
          null != this._lastFrameTime && (wT = TT - this._lastFrameTime), this._lastFrameTime = TT, this._applyUserInteraction();
          const NT = TT - this._lastInteractionTime - this._idleRotationWaitTime,
            dT = Math.max(Math.min(NT / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * dT, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (wT / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const TT = this._attachedCamera.dTT();
        this._onPrePointerObservableObserver && TT.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(TT) {
        this._lastInteractionTime = TT ?? mT.c.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < WT.b
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let TT = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (TT = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? TT : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = mT.c.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }! function(TT) {
      TT[TT.CW = 0] = "CW", TT[TT.CCW = 1] = "CCW"
    }(dT || (dT = {}));
    class FT {
      constructor() {
        this._easingMode = FT.EASINGMODE_EASEIN
      }
      setEasingMode(TT) {
        const wT = Math.min(Math.max(TT, 0), 2);
        this._easingMode = wT
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(TT) {
        throw new Error("You must implement this method")
      }
      ease(TT) {
        switch (this._easingMode) {
          case FT.EASINGMODE_EASEIN:
            return this.easeInCore(TT);
          case FT.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - TT)
        }
        return TT >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - TT))) + .5 : .5 * this.easeInCore(2 * TT)
      }
    }
    FT.EASINGMODE_EASEIN = 0, FT.EASINGMODE_EASEOUT = 1, FT.EASINGMODE_EASEINOUT = 2;
    var RT = NT(42406);
    class ST {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(TT) {
        if (this._autoTransitionRange === TT) return;
        this._autoTransitionRange = TT;
        const wT = this._attachedCamera;
        wT && (TT ? this._onMeshTargetChangedObserver = wT.onMeshTargetChangedObservable.add((TT => {
          if (TT && (TT.computeWorldMatrix(!0), TT.yTT)) {
            const wT = TT.yTT().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * wT, this.upperRadiusTransitionRange = .05 * wT
          }
        })) : this._onMeshTargetChangedObserver && wT.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(TT) {
        this._attachedCamera = TT, this._onAfterCheckInputsObserver = TT.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(TT) {
        return !!this._attachedCamera && (this._attachedCamera.radius === TT && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(TT) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (ST.EasingFunction.setEasingMode(ST.EasingMode), this._radiusBounceTransition = RT.e.CreateAnimation("radius", RT.e.ANIMATIONTYPE_FLOAT, 60, ST.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const wT = RT.e.TransitionTo("radius", this._attachedCamera.radius + TT, this._attachedCamera, this._attachedCamera.dTT(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        wT && this._animatables.push(wT)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    ST.EasingFunction = new class extends FT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = TT
      }
      easeInCore(TT) {
        const wT = Math.max(0, this.amplitude);
        return Math.pow(TT, 3) - TT * wT * Math.sin(3.141592653589793 * TT)
      }
    }(.3), ST.EasingMode = FT.EASINGMODE_EASEOUT;
    class AT {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new xT.e, this._mode = AT.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(TT) {
        this._mode = TT
      }
      get mode() {
        return this._mode
      }
      set radiusScale(TT) {
        this._radiusScale = TT
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(TT) {
        this._positionScale = TT
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(TT) {
        this._defaultElevation = TT
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(TT) {
        this._elevationReturnTime = TT
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(TT) {
        this._elevationReturnWaitTime = TT
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(TT) {
        this._zoomStopsAnimation = TT
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(TT) {
        this._framingTime = TT
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(TT) {
        this._attachedCamera = TT;
        const wT = this._attachedCamera.dTT();
        AT.EasingFunction.setEasingMode(AT.EasingMode), this._onPrePointerObservableObserver = wT.onPrePointerObservable.add((TT => {
          TT.type !== hT.b.POINTERDOWN ? TT.type === hT.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = TT.onMeshTargetChangedObservable.add((TT => {
          TT && TT.yTT && this.zoomOnMesh(TT, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = TT.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const TT = this._attachedCamera.dTT();
        this._onPrePointerObservableObserver && TT.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        TT.computeWorldMatrix(!0);
        const dT = TT.yTT().boundingBox;
        this.zoomOnBoundingInfo(dT.minimumWorld, dT.maximumWorld, wT, NT)
      }
      zoomOnMeshHierarchy(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        TT.computeWorldMatrix(!0);
        const dT = TT.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(dT.min, dT.max, wT, NT)
      }
      zoomOnMeshesHierarchy(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const dT = new YT.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          yT = new YT.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let rT = 0; rT < TT.length; rT++) {
          const wT = TT[rT].getHierarchyBoundingVectors(!0);
          YT.p.CheckExtends(wT.min, dT, yT), YT.p.CheckExtends(wT.max, dT, yT)
        }
        this.zoomOnBoundingInfo(dT, yT, wT, NT)
      }
      zoomOnBoundingInfo(TT, wT) {
        let NT, dT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const rT = TT.y,
          xT = rT + (wT.y - rT) * this._positionScale,
          GT = wT.subtract(TT).scale(.5);
        if (!isFinite(xT)) return !1;
        if (dT) NT = new YT.p(0, xT, 0);
        else {
          const wT = TT.add(GT);
          NT = new YT.p(wT.x, xT, wT.z)
        }
        this._vectorTransition || (this._vectorTransition = RT.e.CreateAnimation("target", RT.e.ANIMATIONTYPE_VECTOR3, 60, AT.EasingFunction)), this._betaIsAnimating = !0;
        let oT = RT.e.TransitionTo("target", NT, this._attachedCamera, this._attachedCamera.dTT(), 60, this._vectorTransition, this._framingTime);
        oT && this._animatables.push(oT);
        let VT = 0;
        if (this._mode === AT.FitFrustumSidesMode) {
          const NT = this._calculateLowerRadiusFromModelBoundingSphere(TT, wT);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = GT.length() + this._attachedCamera.minZ), VT = NT
        } else this._mode === AT.IgnoreBoundsSizeMode && (VT = this._calculateLowerRadiusFromModelBoundingSphere(TT, wT), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const NT = wT.subtract(TT).length();
          this._attachedCamera.panningSensibility = 5e3 / NT, this._attachedCamera.wheelPrecision = 100 / VT
        }
        return this._radiusTransition || (this._radiusTransition = RT.e.CreateAnimation("radius", RT.e.ANIMATIONTYPE_FLOAT, 60, AT.EasingFunction)), oT = RT.e.TransitionTo("radius", VT, this._attachedCamera, this._attachedCamera.dTT(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), yT && yT(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), oT && this._animatables.push(oT), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(TT, wT) {
        const NT = this._attachedCamera;
        if (!NT) return 0;
        let dT = NT._calculateLowerRadiusFromModelBoundingSphere(TT, wT, this._radiusScale);
        return NT.lowerRadiusLimit && this._mode === AT.IgnoreBoundsSizeMode && (dT = dT < NT.lowerRadiusLimit ? NT.lowerRadiusLimit : dT), NT.upperRadiusLimit && (dT = dT > NT.upperRadiusLimit ? NT.upperRadiusLimit : dT), dT
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const TT = mT.c.Now - this._lastInteractionTime,
          wT = .5 * Math.PI - this._defaultElevation,
          NT = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > NT && TT >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = RT.e.CreateAnimation("beta", RT.e.ANIMATIONTYPE_FLOAT, 60, AT.EasingFunction));
          const TT = RT.e.TransitionTo("beta", wT, this._attachedCamera, this._attachedCamera.dTT(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          TT && this._animatables.push(TT)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = mT.c.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    AT.EasingFunction = new class extends FT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = TT
      }
      easeInCore(TT) {
        return this.exponent <= 0 ? TT : (Math.exp(this.exponent * TT) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, AT.EasingMode = FT.EASINGMODE_EASEINOUT, AT.IgnoreBoundsSizeMode = 0, AT.FitFrustumSidesMode = 1;
    var DT = NT(41540),
      MT = NT(41537),
      uT = NT(41571),
      fT = NT(41408);
    let kT = (() => {
        var TT;
        let wT, NT = [],
          dT = [];
        return TT = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, yT.k)(this, NT, [0, 1, 2]), this._pointerInput = (0, yT.k)(this, dT)
          }
          attachControl(TT) {
            TT = fT.e.BackCompatCameraNoPreventDefault(arguments);
            const wT = this.camera.bS(),
              NT = wT.getInputElement();
            let dT = 0,
              yT = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = rT => {
              const xT = rT.event,
                YT = "touch" === xT.pointerType;
              if (rT.type !== hT.b.POINTERMOVE && -1 === this.buttons.indexOf(xT.button)) return;
              const GT = xT.target;
              if (this._altKey = xT.altKey, this._ctrlKey = xT.ctrlKey, this._metaKey = xT.metaKey, this._shiftKey = xT.shiftKey, this._buttonsPressed = xT.buttons, wT.isPointerLock) {
                const TT = xT.movementX,
                  wT = xT.movementY;
                this.onTouch(null, TT, wT), this._pointA = null, this._pointB = null
              } else {
                if (rT.type !== hT.b.POINTERDOWN && rT.type !== hT.b.POINTERDOUBLETAP && YT && this._pointA?.pointerId !== xT.pointerId && this._pointB?.pointerId !== xT.pointerId) return;
                if (rT.type !== hT.b.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !YT)
                  if (rT.type === hT.b.POINTERDOUBLETAP) this.onDoubleTap(xT.pointerType, xT);
                  else if (rT.type !== hT.b.POINTERUP || this._currentMousePointerIdDown !== xT.pointerId && !YT) {
                  if (rT.type === hT.b.POINTERMOVE)
                    if (TT || xT.preventDefault(), this._pointA && null === this._pointB) {
                      const TT = xT.clientX - this._pointA.x,
                        wT = xT.clientY - this._pointA.y;
                      this._pointA.x = xT.clientX, this._pointA.y = xT.clientY, this.onTouch(this._pointA, TT, wT)
                    } else if (this._pointA && this._pointB) {
                    const TT = this._pointA.pointerId === xT.pointerId ? this._pointA : this._pointB;
                    TT.x = xT.clientX, TT.y = xT.clientY;
                    const wT = this._pointA.x - this._pointB.x,
                      NT = this._pointA.y - this._pointB.y,
                      YT = wT * wT + NT * NT,
                      GT = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: xT.pointerId,
                        type: rT.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, dT, YT, yT, GT), yT = GT, dT = YT
                  }
                } else {
                  try {
                    GT?.releasePointerCapture(xT.pointerId)
                  } catch (oT) {}
                  YT || (this._pointB = null), wT._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == xT.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == xT.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== dT || yT) && (this.onMultiTouch(this._pointA, this._pointB, dT, 0, yT, null), dT = 0, yT = null), this._currentMousePointerIdDown = -1, this.onButtonUp(xT), TT || xT.preventDefault()
                } else {
                  try {
                    GT?.setPointerCapture(xT.pointerId)
                  } catch (oT) {}
                  if (null === this._pointA) this._pointA = {
                    x: xT.clientX,
                    y: xT.clientY,
                    pointerId: xT.pointerId,
                    type: xT.pointerType,
                    button: xT.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: xT.clientX,
                      y: xT.clientY,
                      pointerId: xT.pointerId,
                      type: xT.pointerType,
                      button: xT.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || YT || (this._currentMousePointerIdDown = xT.pointerId), this.onButtonDown(xT), TT || (xT.preventDefault(), NT && NT.focus())
                }
              }
            }, this._observer = this.camera.dTT()._inputManager._addCameraPointerObserver(this._pointerInput, hT.b.POINTERDOWN | hT.b.POINTERUP | hT.b.POINTERMOVE | hT.b.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, dT = 0, yT = null, this.onLostFocus()
            }, this._contextMenuBind = TT => this.onContextMenu(TT), NT && NT.addEventListener("contextmenu", this._contextMenuBind, !1);
            const rT = this.camera.dTT().bS().getHostWindow();
            rT && fT.e.RegisterTopRootEvents(rT, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const TT = this.camera.dTT().bS().getHostWindow();
              TT && fT.e.UnregisterTopRootEvents(TT, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.dTT()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const TT = this.camera.dTT().bS().getInputElement();
                TT && TT.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(TT, wT) {}
          onTouch(TT, wT, NT) {}
          onMultiTouch(TT, wT, NT, dT, yT, rT) {}
          onContextMenu(TT) {
            TT.preventDefault()
          }
          onButtonDown(TT) {}
          onButtonUp(TT) {}
          onLostFocus() {}
        }, (() => {
          const xT = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          wT = [(0, rT.J)()], (0, yT.h)(null, null, wT, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: TT => "buttons" in TT,
              get: TT => TT.buttons,
              set: (TT, wT) => {
                TT.buttons = wT
              }
            },
            metadata: xT
          }, NT, dT), xT && Object.defineProperty(TT, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: xT
          })
        })(), TT
      })(),
      XT = (() => {
        var TT;
        let wT, NT, dT, xT = kT,
          YT = [],
          GT = [],
          oT = [],
          VT = [],
          hT = [],
          mT = [];
        return TT = class extends xT {
          constructor() {
            super(...arguments), this.pinchZoom = (0, yT.k)(this, YT, !0), this.multiTouchPanning = ((0, yT.k)(this, GT), (0, yT.k)(this, oT, !0)), this.multiTouchPanAndZoom = ((0, yT.k)(this, VT), (0, yT.k)(this, hT, !0)), this._isPinching = ((0, yT.k)(this, mT), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(TT, wT) {}
          _computeMultiTouchPanning(TT, wT) {}
          onMultiTouch(TT, wT, NT, dT, yT, rT) {
            0 === NT && null === yT || 0 === dT && null === rT || (this.multiTouchPanAndZoom ? (this._computePinchZoom(NT, dT), this._computeMultiTouchPanning(yT, rT)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(NT, dT), this._isPinching = !0) : this._computeMultiTouchPanning(yT, rT)) : this.multiTouchPanning ? this._computeMultiTouchPanning(yT, rT) : this.pinchZoom && this._computePinchZoom(NT, dT))
          }
          onButtonUp(TT) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const WT = "function" === typeof Symbol && Symbol.metadata ? Object.create(xT[Symbol.metadata] ?? null) : void 0;
          wT = [(0, rT.J)()], NT = [(0, rT.J)()], dT = [(0, rT.J)()], (0, yT.h)(null, null, wT, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: TT => "pinchZoom" in TT,
              get: TT => TT.pinchZoom,
              set: (TT, wT) => {
                TT.pinchZoom = wT
              }
            },
            metadata: WT
          }, YT, GT), (0, yT.h)(null, null, NT, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: TT => "multiTouchPanning" in TT,
              get: TT => TT.multiTouchPanning,
              set: (TT, wT) => {
                TT.multiTouchPanning = wT
              }
            },
            metadata: WT
          }, oT, VT), (0, yT.h)(null, null, dT, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: TT => "multiTouchPanAndZoom" in TT,
              get: TT => TT.multiTouchPanAndZoom,
              set: (TT, wT) => {
                TT.multiTouchPanAndZoom = wT
              }
            },
            metadata: WT
          }, hT, mT), WT && Object.defineProperty(TT, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: WT
          })
        })(), TT
      })(),
      UT = (() => {
        var TT;
        let wT, NT, dT, xT, YT, GT, oT, VT = XT,
          hT = [],
          mT = [],
          WT = [],
          BT = [],
          FT = [],
          RT = [],
          ST = [],
          AT = [],
          DT = [],
          MT = [],
          uT = [],
          fT = [],
          kT = [],
          UT = [];
        return TT = class extends VT {
          constructor() {
            super(...arguments), this.buttons = (0, yT.k)(this, hT, [0, 1, 2]), this.angularSensibilityX = ((0, yT.k)(this, mT), (0, yT.k)(this, WT, 1e3)), this.angularSensibilityY = ((0, yT.k)(this, BT), (0, yT.k)(this, FT, 1e3)), this.pinchPrecision = ((0, yT.k)(this, RT), (0, yT.k)(this, ST, 12)), this.pinchDeltaPercentage = ((0, yT.k)(this, AT), (0, yT.k)(this, DT, 0)), this.useNaturalPinchZoom = ((0, yT.k)(this, MT), (0, yT.k)(this, uT, !1)), this.panningSensibility = ((0, yT.k)(this, fT), (0, yT.k)(this, kT, 1e3)), this.pinchInwards = ((0, yT.k)(this, UT), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(TT, wT) {
            if (TT && wT) {
              const NT = wT.x - TT.x,
                dT = wT.y - TT.y,
                yT = this.camera.movement.input.getEntry("pointer", "pan"),
                rT = yT?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== rT && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -NT * rT, this.camera.movement.panAccumulatedPixels.y += dT * rT)
            }
          }
          _computePinchZoom(wT, NT) {
            const dT = this.camera.radius || TT.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = dT * Math.sqrt(wT) / Math.sqrt(NT);
            else if (this.pinchDeltaPercentage) {
              const TT = .001 * (NT - wT) * dT * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += TT
            } else {
              const TT = (NT - wT) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += TT
            }
          }
          onTouch(TT, wT, NT) {
            const dT = this._activeEntry ?? (this.camera.bS().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (dT)
              if ("pan" === dT.interaction) {
                const TT = dT.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== TT && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -wT * TT, this.camera.movement.panAccumulatedPixels.y += NT * TT)
              } else if ("rotate" === dT.interaction) {
              const TT = dT.B5 ?? dT.sensitivity ?? 1 / this.angularSensibilityX,
                yT = dT.T_ ?? dT.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -wT * TT, this.camera.movement.rotationAccumulatedPixels.y += -NT * yT
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(TT, wT, NT, dT, yT, rT) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(dT) - Math.sqrt(NT)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(TT, wT, NT, dT, yT, rT)
          }
          onButtonDown(TT) {
            this._pointerConditions.button = TT.button, this._pointerModifiers.ctrl = TT.ctrlKey, this._pointerModifiers.alt = TT.altKey, this._pointerModifiers.shift = TT.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(TT)
          }
          onButtonUp(TT) {
            this._activeEntry = null, super.onButtonUp(TT)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const XT = "function" === typeof Symbol && Symbol.metadata ? Object.create(VT[Symbol.metadata] ?? null) : void 0;
          wT = [(0, rT.J)()], NT = [(0, rT.J)()], dT = [(0, rT.J)()], xT = [(0, rT.J)()], YT = [(0, rT.J)()], GT = [(0, rT.J)()], oT = [(0, rT.J)()], (0, yT.h)(null, null, wT, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: TT => "buttons" in TT,
              get: TT => TT.buttons,
              set: (TT, wT) => {
                TT.buttons = wT
              }
            },
            metadata: XT
          }, hT, mT), (0, yT.h)(null, null, NT, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: TT => "angularSensibilityX" in TT,
              get: TT => TT.angularSensibilityX,
              set: (TT, wT) => {
                TT.angularSensibilityX = wT
              }
            },
            metadata: XT
          }, WT, BT), (0, yT.h)(null, null, dT, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: TT => "angularSensibilityY" in TT,
              get: TT => TT.angularSensibilityY,
              set: (TT, wT) => {
                TT.angularSensibilityY = wT
              }
            },
            metadata: XT
          }, FT, RT), (0, yT.h)(null, null, xT, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: TT => "pinchPrecision" in TT,
              get: TT => TT.pinchPrecision,
              set: (TT, wT) => {
                TT.pinchPrecision = wT
              }
            },
            metadata: XT
          }, ST, AT), (0, yT.h)(null, null, YT, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: TT => "pinchDeltaPercentage" in TT,
              get: TT => TT.pinchDeltaPercentage,
              set: (TT, wT) => {
                TT.pinchDeltaPercentage = wT
              }
            },
            metadata: XT
          }, DT, MT), (0, yT.h)(null, null, GT, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: TT => "useNaturalPinchZoom" in TT,
              get: TT => TT.useNaturalPinchZoom,
              set: (TT, wT) => {
                TT.useNaturalPinchZoom = wT
              }
            },
            metadata: XT
          }, uT, fT), (0, yT.h)(null, null, oT, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: TT => "panningSensibility" in TT,
              get: TT => TT.panningSensibility,
              set: (TT, wT) => {
                TT.panningSensibility = wT
              }
            },
            metadata: XT
          }, kT, UT), XT && Object.defineProperty(TT, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: XT
          })
        })(), TT.MinimumRadiusForPinch = .001, TT
      })();
    uT.c.ArcRotateCameraPointersInput = UT;
    var lT = NT(41502);
    let bT = (() => {
      var TT;
      let wT, NT, dT, xT, GT, oT, VT, hT, mT, WT, BT, FT = [],
        RT = [],
        ST = [],
        AT = [],
        DT = [],
        MT = [],
        uT = [],
        kT = [],
        XT = [],
        UT = [],
        bT = [],
        gT = [],
        eT = [],
        LT = [],
        ET = [],
        iT = [],
        cT = [],
        KT = [],
        jT = [],
        PT = [],
        qT = [];
      return TT = class {
        constructor() {
          this.camera = (0, yT.k)(this, FT), this.keysUp = (0, yT.k)(this, RT, [38]), this.keysDown = ((0, yT.k)(this, ST), (0, yT.k)(this, AT, [40])), this.keysLeft = ((0, yT.k)(this, DT), (0, yT.k)(this, MT, [37])), this.keysRight = ((0, yT.k)(this, uT), (0, yT.k)(this, kT, [39])), this.keysReset = ((0, yT.k)(this, XT), (0, yT.k)(this, UT, [220])), this.keysZoomIn = ((0, yT.k)(this, bT), (0, yT.k)(this, gT, [187, 107])), this.keysZoomOut = ((0, yT.k)(this, eT), (0, yT.k)(this, LT, [189, 109])), this.panningSensibility = ((0, yT.k)(this, ET), (0, yT.k)(this, iT, 50)), this.zoomingSensibility = ((0, yT.k)(this, cT), (0, yT.k)(this, KT, 25)), this.angularSpeed = ((0, yT.k)(this, jT), (0, yT.k)(this, PT, .01)), this._useAltToZoom = ((0, yT.k)(this, qT), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new YT.l, this._panDirection = new YT.l
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(TT) {
          this._useAltToZoom = TT, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const TT = this.camera.movement.input,
            wT = TT.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && wT ? TT.inputMap.splice(TT.inputMap.indexOf(wT), 1) : this._useAltToZoom && !wT && TT.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(TT) {
          TT = fT.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.dTT(), this._engine = this._scene.bS(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((wT => {
            const NT = wT.event;
            if (!NT.metaKey)
              if (wT.type === lT.d.KEYDOWN) {
                if (this._ctrlPressed = NT.ctrlKey, this._altPressed = NT.altKey, -1 !== this.keysUp.indexOf(NT.keyCode) || -1 !== this.keysDown.indexOf(NT.keyCode) || -1 !== this.keysLeft.indexOf(NT.keyCode) || -1 !== this.keysRight.indexOf(NT.keyCode) || -1 !== this.keysReset.indexOf(NT.keyCode) || -1 !== this.keysZoomIn.indexOf(NT.keyCode) || -1 !== this.keysZoomOut.indexOf(NT.keyCode)) {
                  -1 === this._keys.indexOf(NT.keyCode) && this._keys.push(NT.keyCode), NT.preventDefault && (TT || NT.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(NT.keyCode) || -1 !== this.keysDown.indexOf(NT.keyCode) || -1 !== this.keysLeft.indexOf(NT.keyCode) || -1 !== this.keysRight.indexOf(NT.keyCode) || -1 !== this.keysReset.indexOf(NT.keyCode) || -1 !== this.keysZoomIn.indexOf(NT.keyCode) || -1 !== this.keysZoomOut.indexOf(NT.keyCode)) {
              const wT = this._keys.indexOf(NT.keyCode);
              wT >= 0 && this._keys.splice(wT, 1), NT.preventDefault && (TT || NT.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const TT = this.camera,
              wT = TT.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const NT = this._rotateDirection.set(0, 0),
              dT = this._panDirection.set(0, 0);
            let yT = 0,
              rT = 0;
            for (let xT = 0; xT < this._keys.length; xT++) {
              const YT = this._keys[xT];
              if (this._keyboardConditions.key = YT, -1 === this.keysReset.indexOf(YT)) {
                const TT = wT.resolveInteraction("keyboard", this._keyboardConditions);
                if (TT)
                  if ("pan" === TT.interaction) rT = Math.max(rT, TT.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(YT) ? dT.x -= 1 : -1 !== this.keysRight.indexOf(YT) ? dT.x += 1 : -1 !== this.keysUp.indexOf(YT) ? dT.y += 1 : -1 !== this.keysDown.indexOf(YT) && (dT.y -= 1);
                  else if ("zoom" === TT.interaction) {
                  const NT = TT.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(YT) || -1 !== this.keysZoomIn.indexOf(YT) ? wT.handlers.zoom(NT) : -1 === this.keysDown.indexOf(YT) && -1 === this.keysZoomOut.indexOf(YT) || wT.handlers.zoom(-NT)
                } else "rotate" === TT.interaction && (yT = Math.max(yT, TT.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(YT) ? NT.x -= 1 : -1 !== this.keysRight.indexOf(YT) ? NT.x += 1 : -1 !== this.keysUp.indexOf(YT) ? NT.y -= 1 : -1 !== this.keysDown.indexOf(YT) && (NT.y += 1))
              } - 1 !== this.keysReset.indexOf(YT) && TT.useInputToRestoreState && TT.restoreState()
            }
            0 === NT.x && 0 === NT.y || (NT.normalize().scaleInPlace(yT), wT.handlers.rotate(NT.x, NT.y)), 0 === dT.x && 0 === dT.y || (dT.normalize().scaleInPlace(rT), wT.handlers.pan(dT.x, dT.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const YT = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        wT = [(0, rT.J)()], NT = [(0, rT.J)()], dT = [(0, rT.J)()], xT = [(0, rT.J)()], GT = [(0, rT.J)()], oT = [(0, rT.J)()], VT = [(0, rT.J)()], hT = [(0, rT.J)()], mT = [(0, rT.J)()], WT = [(0, rT.J)()], BT = [(0, rT.J)()], (0, yT.h)(TT, null, BT, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: TT => "useAltToZoom" in TT,
            get: TT => TT.useAltToZoom
          },
          metadata: YT
        }, null, FT), (0, yT.h)(null, null, wT, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysUp" in TT,
            get: TT => TT.keysUp,
            set: (TT, wT) => {
              TT.keysUp = wT
            }
          },
          metadata: YT
        }, RT, ST), (0, yT.h)(null, null, NT, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysDown" in TT,
            get: TT => TT.keysDown,
            set: (TT, wT) => {
              TT.keysDown = wT
            }
          },
          metadata: YT
        }, AT, DT), (0, yT.h)(null, null, dT, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysLeft" in TT,
            get: TT => TT.keysLeft,
            set: (TT, wT) => {
              TT.keysLeft = wT
            }
          },
          metadata: YT
        }, MT, uT), (0, yT.h)(null, null, xT, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysRight" in TT,
            get: TT => TT.keysRight,
            set: (TT, wT) => {
              TT.keysRight = wT
            }
          },
          metadata: YT
        }, kT, XT), (0, yT.h)(null, null, GT, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysReset" in TT,
            get: TT => TT.keysReset,
            set: (TT, wT) => {
              TT.keysReset = wT
            }
          },
          metadata: YT
        }, UT, bT), (0, yT.h)(null, null, oT, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysZoomIn" in TT,
            get: TT => TT.keysZoomIn,
            set: (TT, wT) => {
              TT.keysZoomIn = wT
            }
          },
          metadata: YT
        }, gT, eT), (0, yT.h)(null, null, VT, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: TT => "keysZoomOut" in TT,
            get: TT => TT.keysZoomOut,
            set: (TT, wT) => {
              TT.keysZoomOut = wT
            }
          },
          metadata: YT
        }, LT, ET), (0, yT.h)(null, null, hT, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: TT => "panningSensibility" in TT,
            get: TT => TT.panningSensibility,
            set: (TT, wT) => {
              TT.panningSensibility = wT
            }
          },
          metadata: YT
        }, iT, cT), (0, yT.h)(null, null, mT, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: TT => "zoomingSensibility" in TT,
            get: TT => TT.zoomingSensibility,
            set: (TT, wT) => {
              TT.zoomingSensibility = wT
            }
          },
          metadata: YT
        }, KT, jT), (0, yT.h)(null, null, WT, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: TT => "angularSpeed" in TT,
            get: TT => TT.angularSpeed,
            set: (TT, wT) => {
              TT.angularSpeed = wT
            }
          },
          metadata: YT
        }, PT, qT), YT && Object.defineProperty(TT, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: YT
        })
      })(), TT
    })();
    uT.c.ArcRotateCameraKeyboardMoveInput = bT;
    var gT = NT(41523),
      eT = NT(41506);
    let LT = (() => {
      var TT;
      let wT, NT, dT, xT = [],
        oT = [],
        VT = [],
        mT = [],
        BT = [],
        FT = [];
      return TT = class {
        constructor() {
          this.wheelPrecision = (0, yT.k)(this, xT, 3), this.zoomToMouseLocation = ((0, yT.k)(this, oT), (0, yT.k)(this, VT, !1)), this.wheelDeltaPercentage = ((0, yT.k)(this, mT), (0, yT.k)(this, BT, 0)), this.customComputeDeltaFromMouseWheel = ((0, yT.k)(this, FT), null), this._viewOffset = new YT.p(0, 0, 0), this._globalOffset = new YT.p(0, 0, 0), this._inertialPanning = YT.p.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(TT, wT) {
          let NT;
          const dT = .01 * TT * this.wheelDeltaPercentage * wT;
          return NT = TT > 0 ? dT / (1 + this.wheelDeltaPercentage) : dT * (1 + this.wheelDeltaPercentage), NT
        }
        attachControl(TT) {
          TT = fT.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = wT => {
            if (wT.type !== hT.b.POINTERWHEEL) return;
            const NT = wT.event;
            let dT;
            const yT = NT.deltaMode === eT.d.DOM_DELTA_LINE ? 40 : 1,
              rT = -NT.deltaY * yT;
            if (this.customComputeDeltaFromMouseWheel) dT = this.customComputeDeltaFromMouseWheel(rT, this, NT);
            else if (this.wheelDeltaPercentage) {
              if (dT = this._computeDeltaFromMouseWheelLegacyEvent(rT, this.camera.radius), dT > 0) {
                const TT = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let wT = this.camera.radius,
                  NT = TT + dT;
                for (let dT = 0; dT < 20 && !(wT <= NT) && !(Math.abs(NT * this.camera.inertia) < .001); dT++) wT -= NT, NT *= this.camera.inertia;
                wT = (0, GT.d)(wT, 0, Number.MAX_VALUE), dT = this._computeDeltaFromMouseWheelLegacyEvent(rT, wT)
              }
            } else {
              const TT = this.camera.movement.input.getEntry("wheel", "zoom");
              dT = rT * (TT?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            dT && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(dT)) : this.camera.movement.zoomAccumulatedPixels += dT), NT.preventDefault && (TT || NT.preventDefault())
          }, this._observer = this.camera.dTT()._inputManager._addCameraPointerObserver(this._wheel, hT.b.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.I3(0)
        }
        detachControl() {
          this._observer && (this.camera.dTT()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const TT = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(TT.inertialAlphaOffset) + Math.abs(TT.inertialBetaOffset) + Math.abs(TT.inertialRadiusOffset)) {
            this._updateHitPlane(), TT.target.addInPlace(this._inertialPanning), TT.radius -= this._zoomToMouseRadiusOffset;
            const wT = TT.movement.getFrameIndependentDecay(TT.inertia);
            this._inertialPanning.scaleInPlace(wT), this._zoomToMouseRadiusOffset *= wT, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < WT.b && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const TT = this.camera,
            wT = TT.target.subtract(TT.position);
          this._hitPlane = gT.b.FromPositionAndNormal(TT.target, wT)
        }
        _getPosition() {
          const TT = this.camera,
            wT = TT.dTT(),
            NT = wT.createPickingRay(wT.pointerX, wT.pointerY, YT.c.Identity(), TT, !1);
          0 === TT.targetScreenOffset.x && 0 === TT.targetScreenOffset.y || (this._viewOffset.set(TT.targetScreenOffset.x, TT.targetScreenOffset.y, 0), TT.getViewMatrix().invertToRef(TT._cameraTransformMatrix), this._globalOffset = YT.p.TransformNormal(this._viewOffset, TT._cameraTransformMatrix), NT.origin.addInPlace(this._globalOffset));
          let dT = 0;
          return this._hitPlane && (dT = NT.intersectsPlane(this._hitPlane) ?? 0), NT.origin.addInPlace(NT.direction.scaleInPlace(dT))
        }
        _zoomToMouse(TT) {
          const wT = this.camera,
            NT = 1 - wT.inertia,
            dT = wT.movement.getFrameIndependentInputScale(wT.inertia);
          if (wT.lowerRadiusLimit) {
            const yT = wT.lowerRadiusLimit ?? 0;
            wT.radius - (this._zoomToMouseRadiusOffset + TT * dT) / NT < yT && (TT = ((wT.radius - yT) * NT - this._zoomToMouseRadiusOffset) / dT)
          }
          if (wT.upperRadiusLimit) {
            const yT = wT.upperRadiusLimit ?? 0;
            wT.radius - (this._zoomToMouseRadiusOffset + TT * dT) / NT > yT && (TT = ((wT.radius - yT) * NT - this._zoomToMouseRadiusOffset) / dT)
          }
          const yT = TT / NT / wT.radius,
            rT = this._getPosition(),
            xT = YT.j.sE[6];
          rT.subtractToRef(wT.target, xT), xT.scaleInPlace(yT), xT.scaleInPlace(NT), xT.scaleInPlace(dT), this._inertialPanning.addInPlace(xT), this._zoomToMouseRadiusOffset += TT * dT
        }
        _zeroIfClose(TT) {
          Math.abs(TT.x) < WT.b && (TT.x = 0), Math.abs(TT.y) < WT.b && (TT.y = 0), Math.abs(TT.z) < WT.b && (TT.z = 0)
        }
      }, (() => {
        const YT = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        wT = [(0, rT.J)()], NT = [(0, rT.J)()], dT = [(0, rT.J)()], (0, yT.h)(null, null, wT, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: TT => "wheelPrecision" in TT,
            get: TT => TT.wheelPrecision,
            set: (TT, wT) => {
              TT.wheelPrecision = wT
            }
          },
          metadata: YT
        }, xT, oT), (0, yT.h)(null, null, NT, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: TT => "zoomToMouseLocation" in TT,
            get: TT => TT.zoomToMouseLocation,
            set: (TT, wT) => {
              TT.zoomToMouseLocation = wT
            }
          },
          metadata: YT
        }, VT, mT), (0, yT.h)(null, null, dT, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: TT => "wheelDeltaPercentage" in TT,
            get: TT => TT.wheelDeltaPercentage,
            set: (TT, wT) => {
              TT.wheelDeltaPercentage = wT
            }
          },
          metadata: YT
        }, BT, FT), YT && Object.defineProperty(TT, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: YT
        })
      })(), TT
    })();
    uT.c.ArcRotateCameraMouseWheelInput = LT;
    var ET, iT, cT = NT(41188);
    class KT extends uT.g {
      constructor(TT) {
        super(TT)
      }
      addMouseWheel() {
        return this.add(new LT), this
      }
      addPointers() {
        return this.add(new UT), this
      }
      addKeyboard() {
        return this.add(new bT), this
      }
    }(ET = KT.prototype).addVRDeviceOrientation ?? (ET.addVRDeviceOrientation = (0, cT.k)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (iT = KT.prototype).addGamepad ?? (iT.addGamepad = (0, cT.k)("ArcRotateCameraInputsManager", "addGamepad"));
    var jT = NT(41311),
      PT = NT(41560),
      qT = NT(41562);
    class zT extends PT.d {
      constructor(TT, wT, NT) {
        super(TT, wT, NT), this.input = new qT.b({
          pan: (TT, wT) => {
            this.panAccumulatedPixels.x += TT, this.panAccumulatedPixels.y += wT
          },
          rotate: (TT, wT) => {
            this.rotationAccumulatedPixels.x += TT, this.rotationAccumulatedPixels.y += wT
          },
          zoom: TT => {
            this.zoomAccumulatedPixels += TT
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

    function sT(TT, wT) {
      return isNaN(TT) ? wT : TT
    }
    let aT = (() => {
        var TT;
        let wT, NT, dT, oT, hT, mT, FT, RT, uT, kT, XT, UT, lT, bT, gT, eT, LT, ET, iT, cT, jT, PT, qT, aT, pT, nT, vT, JT, OT = MT.d,
          CT = [],
          ZT = [],
          IT = [],
          tT = [],
          QT = [],
          HT = [],
          Tw = [],
          ww = [],
          Nw = [],
          dw = [],
          yw = [],
          rw = [],
          xw = [],
          Yw = [],
          Gw = [],
          ow = [],
          Vw = [],
          hw = [],
          mw = [],
          Ww = [],
          Bw = [],
          Fw = [],
          Rw = [],
          Sw = [],
          Aw = [],
          Dw = [],
          Mw = [],
          uw = [],
          fw = [],
          kw = [],
          Xw = [],
          Uw = [],
          lw = [],
          bw = [],
          gw = [],
          ew = [],
          Lw = [],
          Ew = [],
          iw = [],
          Kw = [],
          jw = [],
          Pw = [],
          qw = [],
          zw = [],
          sw = [],
          aw = [],
          pw = [];
        return TT = class extends OT {
          get target() {
            return this.Nm
          }
          set target(TT) {
            this.setTarget(TT)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(TT) {
            TT && this.setTarget(TT)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(TT) {
            this.setPosition(TT)
          }
          set upVector(TT) {
            this._upToYMatrix || (this._yToUpMatrix = new YT.c, this._upToYMatrix = new YT.c, this._upVector = YT.p.Zero()), TT.normalize(), this._upVector.I9(TT), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            YT.c.RotationAlignToRef(YT.p.UpReadOnly, this._upVector, this._yToUpMatrix), YT.c.RotationAlignToRef(this._upVector, YT.p.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const TT = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(TT) < this._rotationEpsilon ? 0 : TT
          }
          set inertialAlphaOffset(TT) {
            this._inertialAlphaOffset = TT, 0 === TT && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const TT = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(TT) < this._rotationEpsilon ? 0 : TT
          }
          set inertialBetaOffset(TT) {
            this._inertialBetaOffset = TT, 0 === TT && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const TT = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(TT) < this._rotationEpsilon ? 0 : TT
          }
          set inertialRadiusOffset(TT) {
            this._inertialRadiusOffset = TT, 0 === TT && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(TT) {
            this._panningInertia = TT, this.movement && (this.movement.panInertia = TT)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(TT) {
            this._inertia = TT, this.movement && (this.movement.rotationInertia = TT, this.movement.zoomInertia = TT)
          }
          get angularSensibilityX() {
            const TT = this.inputs.attached.pointers;
            return TT ? TT.angularSensibilityX : 0
          }
          set angularSensibilityX(TT) {
            const wT = this.inputs.attached.pointers;
            wT && (wT.angularSensibilityX = TT)
          }
          get angularSensibilityY() {
            const TT = this.inputs.attached.pointers;
            return TT ? TT.angularSensibilityY : 0
          }
          set angularSensibilityY(TT) {
            const wT = this.inputs.attached.pointers;
            wT && (wT.angularSensibilityY = TT)
          }
          get pinchPrecision() {
            const TT = this.inputs.attached.pointers;
            return TT ? TT.pinchPrecision : 0
          }
          set pinchPrecision(TT) {
            const wT = this.inputs.attached.pointers;
            wT && (wT.pinchPrecision = TT)
          }
          get pinchDeltaPercentage() {
            const TT = this.inputs.attached.pointers;
            return TT ? TT.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(TT) {
            const wT = this.inputs.attached.pointers;
            wT && (wT.pinchDeltaPercentage = TT)
          }
          get useNaturalPinchZoom() {
            const TT = this.inputs.attached.pointers;
            return !!TT && TT.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(TT) {
            const wT = this.inputs.attached.pointers;
            wT && (wT.useNaturalPinchZoom = TT)
          }
          get panningSensibility() {
            const TT = this.inputs.attached.pointers;
            return TT ? TT.panningSensibility : 0
          }
          set panningSensibility(TT) {
            const wT = this.inputs.attached.pointers;
            wT && (wT.panningSensibility = TT)
          }
          get keysUp() {
            const TT = this.inputs.attached.keyboard;
            return TT ? TT.keysUp : []
          }
          set keysUp(TT) {
            const wT = this.inputs.attached.keyboard;
            wT && (wT.keysUp = TT)
          }
          get keysDown() {
            const TT = this.inputs.attached.keyboard;
            return TT ? TT.keysDown : []
          }
          set keysDown(TT) {
            const wT = this.inputs.attached.keyboard;
            wT && (wT.keysDown = TT)
          }
          get keysLeft() {
            const TT = this.inputs.attached.keyboard;
            return TT ? TT.keysLeft : []
          }
          set keysLeft(TT) {
            const wT = this.inputs.attached.keyboard;
            wT && (wT.keysLeft = TT)
          }
          get keysRight() {
            const TT = this.inputs.attached.keyboard;
            return TT ? TT.keysRight : []
          }
          set keysRight(TT) {
            const wT = this.inputs.attached.keyboard;
            wT && (wT.keysRight = TT)
          }
          get wheelPrecision() {
            const TT = this.inputs.attached.mousewheel;
            return TT ? TT.wheelPrecision : 0
          }
          set wheelPrecision(TT) {
            const wT = this.inputs.attached.mousewheel;
            wT && (wT.wheelPrecision = TT)
          }
          get zoomToMouseLocation() {
            const TT = this.inputs.attached.mousewheel;
            return !!TT && TT.zoomToMouseLocation
          }
          set zoomToMouseLocation(TT) {
            const wT = this.inputs.attached.mousewheel;
            wT && (wT.zoomToMouseLocation = TT)
          }
          get wheelDeltaPercentage() {
            const TT = this.inputs.attached.mousewheel;
            return TT ? TT.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(TT) {
            const wT = this.inputs.attached.mousewheel;
            wT && (wT.wheelDeltaPercentage = TT)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(TT) {
            this._useCtrlForPanningInternal = TT;
            const wT = this.movement.input,
              NT = wT.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !TT && NT ? wT.inputMap.splice(wT.inputMap.indexOf(NT), 1) : TT && !NT && wT.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const dT = wT.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !TT && dT ? wT.inputMap.splice(wT.inputMap.indexOf(dT), 1) : TT && !dT && wT.addEntry({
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
          set _panningMouseButton(TT) {
            this._panningMouseButtonInternal = TT;
            const wT = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            wT && (wT.button = TT)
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
          set useBouncingBehavior(TT) {
            TT !== this.useBouncingBehavior && (TT ? (this._bouncingBehavior = new ST, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(TT) {
            TT !== this.useFramingBehavior && (TT ? (this._framingBehavior = new AT, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(TT) {
            TT !== this.useAutoRotationBehavior && (TT ? (this._autoRotationBehavior = new BT, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(TT, wT, NT, dT, rT, GT) {
            var oT;
            let VT = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(TT, YT.p.Zero(), GT, VT), oT = this, this.alpha = ((0, yT.k)(this, CT), (0, yT.k)(this, ZT, void 0)), this.beta = ((0, yT.k)(this, IT), (0, yT.k)(this, tT, void 0)), this.radius = ((0, yT.k)(this, QT), (0, yT.k)(this, HT, void 0)), this.overrideCloneAlphaBetaRadius = ((0, yT.k)(this, Tw), (0, yT.k)(this, ww, void 0)), this.Nm = ((0, yT.k)(this, Nw), (0, yT.k)(this, dw, void 0)), this._targetHost = ((0, yT.k)(this, yw), (0, yT.k)(this, rw, void 0)), this._upToYMatrix = (0, yT.k)(this, xw), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, yT.k)(this, Yw, null), this.upperAlphaLimit = ((0, yT.k)(this, Gw), (0, yT.k)(this, ow, null)), this.lowerBetaLimit = ((0, yT.k)(this, Vw), (0, yT.k)(this, hw, .01)), this.upperBetaLimit = ((0, yT.k)(this, mw), (0, yT.k)(this, Ww, Math.PI - .01)), this.lowerRadiusLimit = ((0, yT.k)(this, Bw), (0, yT.k)(this, Fw, null)), this.upperRadiusLimit = ((0, yT.k)(this, Rw), (0, yT.k)(this, Sw, null)), this.lowerTargetYLimit = ((0, yT.k)(this, Aw), (0, yT.k)(this, Dw, -1 / 0)), this.inertialPanningX = ((0, yT.k)(this, Mw), (0, yT.k)(this, uw, 0)), this.inertialPanningY = ((0, yT.k)(this, fw), (0, yT.k)(this, kw, 0)), this.pinchToPanMaxDistance = ((0, yT.k)(this, Xw), (0, yT.k)(this, Uw, 20)), this.panningDistanceLimit = ((0, yT.k)(this, lw), (0, yT.k)(this, bw, null)), this.panningOriginTarget = ((0, yT.k)(this, gw), (0, yT.k)(this, ew, YT.p.Zero())), this._panningInertia = ((0, yT.k)(this, Lw), .9), this._inertia = .9, this.zoomOnFactor = (0, yT.k)(this, Ew, 1), this.targetScreenOffset = ((0, yT.k)(this, iw), (0, yT.k)(this, Kw, YT.l.Zero())), this.allowUpsideDown = ((0, yT.k)(this, jw), (0, yT.k)(this, Pw, !0)), this.useInputToRestoreState = ((0, yT.k)(this, qw), (0, yT.k)(this, zw, !0)), this.restoreStateInterpolationFactor = ((0, yT.k)(this, sw), (0, yT.k)(this, aw, 0)), this._currentInterpolationFactor = ((0, yT.k)(this, pw), 0), this._viewMatrix = new YT.c, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new YT.p(1, 1, 0), this._transformedDirection = new YT.p, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new xT.e, this.checkCollisions = !1, this.collisionRadius = new YT.p(.5, .5, .5), this._previousPosition = YT.p.Zero(), this._collisionVelocity = YT.p.Zero(), this._newPosition = YT.p.Zero(), this._computationVector = YT.p.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new YT.p(NaN, NaN, NaN), this._goalTargetScreenOffset = new YT.l(NaN, NaN), this._onCollisionPositionChange = function(TT, wT) {
              let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              NT ? (oT.setPosition(wT), oT.eB && oT.eB(NT)) : oT._previousPosition.I9(oT._position);
              const dT = Math.cos(oT.alpha),
                yT = Math.sin(oT.alpha),
                rT = Math.cos(oT.beta);
              let xT = Math.sin(oT.beta);
              0 === xT && (xT = 1e-4);
              const YT = oT._getTargetPosition();
              oT._computationVector.VdT(oT.radius * dT * xT, oT.radius * rT, oT.radius * yT * xT), YT.addToRef(oT._computationVector, oT._newPosition), oT._position.I9(oT._newPosition);
              let GT = oT.upVector;
              oT.allowUpsideDown && oT.beta < 0 && (GT = GT.clone(), GT = GT.AW()), oT._computeViewMatrix(oT._position, YT, GT), oT._viewMatrix.addAtIndex(12, oT.targetScreenOffset.x), oT._viewMatrix.addAtIndex(13, oT.targetScreenOffset.y), oT._collisionTriggered = !1
            }, this.Nm = YT.p.Zero(), rT && this.setTarget(rT), this.alpha = wT, this.beta = NT, this.radius = dT, this.getViewMatrix(), this.inputs = new KT(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new zT(this.dTT(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Nm = new YT.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = YT.l.Zero()
          }
          _updateCache(TT) {
            TT || super._updateCache(), this._cache.Nm.I9(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.I9(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const TT = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? TT.addToRef(this._targetBoundingCenter, this.Nm) : this.Nm.I9(TT)
            }
            const TT = this._getLockedTargetPosition();
            return TT || this.Nm
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > WT.b && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              rT = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != rT ? this._currentInterpolationFactor = rT : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = sT(TT, this._goalAlpha), this._goalBeta = sT(wT, this._goalBeta), this._goalRadius = sT(NT, this._goalRadius), this._goalTarget.set(sT(dT.x, this._goalTarget.x), sT(dT.y, this._goalTarget.y), sT(dT.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(sT(yT.x, this._goalTargetScreenOffset.x), sT(yT.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, GT.d)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, GT.d)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, GT.d)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, GT.d)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Nm.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(TT, wT) {
            let NT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const yT = arguments;
            wT = fT.e.BackCompatCameraNoPreventDefault(yT), this._useCtrlForPanning = NT, this._panningMouseButton = dT, "boolean" === typeof yT[0] && (yT.length > 1 && (this._useCtrlForPanning = yT[1]), yT.length > 2 && (this._panningMouseButton = yT[2])), this.inputs.attachElement(wT), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(TT, wT, NT) {
            const dT = this.invertRotation ? -1 : 1;
            let yT = TT * this._calculateHandednessMultiplier();
            this.beta < 0 && (yT *= -1), this.alpha += yT * dT, this.beta += wT * dT, this.radius -= NT
          }
          _applyPanDelta(TT, wT) {
            const NT = YT.j.sE[0].VdT(TT, wT, wT);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), NT.multiplyInPlace(this.panningAxis), YT.p.TransformNormalToRef(NT, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const TT = this.upVector,
                wT = YT.p.CrossToRef(this._transformedDirection, TT, this._transformedDirection);
              YT.p.CrossToRef(TT, wT, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Nm);
                YT.p.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Nm.I9(this._transformedDirection)
              } else {
                if (this.parent) {
                  const TT = YT.j.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(TT), TT.transposeToRef(TT), YT.p.TransformCoordinatesToRef(this._transformedDirection, TT, this._transformedDirection)
                }
                this.Nm.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let TT = !1;
            this.movement.computeCurrentFrameDeltas();
            const wT = this.movement.rotationDeltaCurrentFrame,
              NT = this.movement.zoomDeltaCurrentFrame,
              dT = this.movement.panDeltaCurrentFrame;
            if (0 === wT.x && 0 === wT.y && 0 === NT && 0 === dT.x && 0 === dT.y || (TT = !0, 0 === wT.x && 0 === wT.y && 0 === NT || this._applyRotationAndZoomDelta(wT.x, wT.y, NT), 0 === dT.x && 0 === dT.y || this._applyPanDelta(dT.x, dT.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), TT = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const wT = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < wT && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < wT && (this.inertialPanningY = 0), TT = !0
            }
            if (TT) this.stopInterpolation();
            else if (this._isInterpolating) {
              let TT = !1;
              const wT = this._scene.bS().getDeltaTime() / 1e3,
                NT = 1 - Math.pow(2, -wT / this._currentInterpolationFactor),
                dT = sT(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const wT = YT.j.sE[0].set(sT(this._goalTarget.x, this.Nm.x), sT(this._goalTarget.y, this.Nm.y), sT(this._goalTarget.z, this.Nm.z));
                YT.p.LerpToRef(this.target, wT, NT, this.Nm), 10 * YT.p.Distance(this.target, wT) / dT < WT.b ? (this._goalTarget.set(NaN, NaN, NaN), this.target.I9(wT), this.setTarget(this.target, !1, !0, !0)) : TT = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const wT = YT.d.RotationAlphaBetaGammaToRef(sT(this._goalAlpha, this.alpha), sT(this._goalBeta, this.beta), 0, YT.j.Quaternion[0]),
                  dT = YT.d.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, YT.j.Quaternion[1]),
                  yT = YT.d.SlerpToRef(dT, wT, NT, YT.j.Quaternion[2]);
                yT.normalize();
                const rT = yT.toAlphaBetaGammaToRef(YT.j.sE[0]);
                if (this.alpha = rT.x, this.beta = rT.y, yT.isApprox(wT, WT.b / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const TT = wT.toAlphaBetaGammaToRef(YT.j.sE[0]);
                  this.alpha = TT.x, this.beta = TT.y
                } else TT = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (dT - this.radius) * NT, Math.abs(dT / this.radius - 1) < WT.b ? (this._goalRadius = NaN, this.radius = dT) : TT = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const wT = YT.j.Vector2[0].set(sT(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), sT(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                YT.l.LerpToRef(this.targetScreenOffset, wT, NT, this.targetScreenOffset), YT.l.Distance(this.targetScreenOffset, wT) < WT.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.I9(wT)) : TT = !0
              }
              this._isInterpolating = TT
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || YT.p.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const TT = this.alpha;
            var wT, NT;
            this.alpha = function(TT) {
              let wT = Math.PI / 2;
              return 0 === TT.x && 0 === TT.z || (wT = Math.acos(TT.x / Math.sqrt(Math.pow(TT.x, 2) + Math.pow(TT.z, 2)))), TT.z < 0 && (wT = 2 * Math.PI - wT), wT
            }(this._computationVector), this.beta = (wT = this._computationVector.y, NT = this.radius, Math.acos(wT / NT));
            const dT = Math.round((TT - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * dT * Math.PI, this._checkLimits()
          }
          setPosition(TT) {
            this._position.equals(TT) || (this._position.I9(TT), this.rebuildAnglesAndRadius())
          }
          setTarget(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (dT = this.overrideCloneAlphaBetaRadius ?? dT, TT.computeWorldMatrix) wT && TT.yTT ? this._targetBoundingCenter = TT.yTT().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, TT.computeWorldMatrix(), this._targetHost = TT, this.Nm = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const wT = TT,
                dT = this._getTargetPosition();
              if (dT && !NT && dT.equals(wT)) return;
              this._targetHost = null, this.Nm = wT, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            dT || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const TT = Math.cos(this.alpha),
              wT = Math.sin(this.alpha),
              NT = Math.cos(this.beta);
            let dT = Math.sin(this.beta);
            0 === dT && (dT = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const yT = this._getTargetPosition();
            if (this._computationVector.VdT(this.radius * TT * dT, this.radius * NT, this.radius * wT * dT), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || YT.p.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), yT.addToRef(this._computationVector, this._newPosition), this.dTT().collisionsEnabled && this.checkCollisions) {
              const TT = this.dTT().collisionCoordinator;
              this._collider || (this._collider = TT.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, TT.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.I9(this._newPosition);
              let TT = this.upVector;
              this.allowUpsideDown && dT < 0 && (TT = TT.AW()), this._computeViewMatrix(this._position, yT, TT), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.I9(yT), this._viewMatrix
          }
          zoomOn(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            TT = TT || this.dTT().meshes;
            const NT = VT.e.MinMax(TT);
            let dT = this._calculateLowerRadiusFromModelBoundingSphere(NT.min, NT.max);
            if (dT = Math.max(Math.min(dT, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = dT * this.zoomOnFactor, this.mode === DT.b.ORTHOGRAPHIC_CAMERA) {
              const TT = this.dTT().bS().getAspectRatio(this),
                wT = dT * this.zoomOnFactor / 2;
              this.orthoLeft = -wT * TT, this.orthoRight = wT * TT, this.orthoBottom = -wT, this.orthoTop = wT
            }
            this.focusOn({
              min: NT.min,
              max: NT.max,
              distance: dT
            }, wT)
          }
          focusOn(TT) {
            let wT, NT, dT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === TT.min) {
              const dT = TT || this.dTT().meshes;
              wT = VT.e.MinMax(dT), NT = YT.p.Distance(wT.min, wT.max)
            } else {
              wT = TT, NT = TT.distance
            }
            this.Nm = VT.e.Center(wT), dT || (this.maxZ = 2 * NT)
          }
          createRigCamera(wT, NT) {
            let dT = 0;
            switch (this.cameraRigMode) {
              case DT.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case DT.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case DT.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case DT.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case DT.b.RIG_MODE_VR:
                dT = this._cameraRigParams.stereoHalfAngle * (0 === NT ? 1 : -1);
                break;
              case DT.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                dT = this._cameraRigParams.stereoHalfAngle * (0 === NT ? -1 : 1)
            }
            const yT = new TT(wT, this.alpha + dT, this.beta, this.radius, this.Nm, this.dTT());
            return yT._cameraRigParams = {}, yT.isRigCamera = !0, yT.rigParent = this, yT.upVector = this.upVector, yT.mode = this.mode, yT.orthoLeft = this.orthoLeft, yT.orthoRight = this.orthoRight, yT.orthoBottom = this.orthoBottom, yT.orthoTop = this.orthoTop, yT
          }
          _updateRigCameras() {
            const TT = this._rigCameras[0],
              wT = this._rigCameras[1];
            switch (TT.beta = wT.beta = this.beta, this.cameraRigMode) {
              case DT.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case DT.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case DT.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case DT.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case DT.b.RIG_MODE_VR:
                TT.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, wT.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case DT.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                TT.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, wT.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(TT, wT) {
            let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const dT = YT.p.Distance(TT, wT),
              yT = this.dTT().bS().getAspectRatio(this),
              rT = Math.tan(this.fov / 2),
              xT = rT * yT,
              GT = .5 * dT * NT,
              oT = GT * Math.sqrt(1 + 1 / (xT * xT)),
              VT = GT * Math.sqrt(1 + 1 / (rT * rT));
            return Math.max(oT, VT)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const xT = "function" === typeof Symbol && Symbol.metadata ? Object.create(OT[Symbol.metadata] ?? null) : void 0;
          wT = [(0, rT.J)()], NT = [(0, rT.J)()], dT = [(0, rT.J)()], oT = [(0, rT.J)()], hT = [(0, rT.G)("target")], mT = [(0, rT.y)("targetHost")], FT = [(0, rT.J)()], RT = [(0, rT.J)()], uT = [(0, rT.J)()], kT = [(0, rT.J)()], XT = [(0, rT.J)()], UT = [(0, rT.J)()], lT = [(0, rT.J)()], bT = [(0, rT.J)()], gT = [(0, rT.J)()], eT = [(0, rT.J)()], LT = [(0, rT.J)()], ET = [(0, rT.J)()], iT = [(0, rT.J)()], cT = [(0, rT.J)()], jT = [(0, rT.G)()], PT = [(0, rT.J)()], qT = [(0, rT.J)()], aT = [(0, rT.J)()], pT = [(0, rT.E)()], nT = [(0, rT.J)()], vT = [(0, rT.J)()], JT = [(0, rT.J)()], (0, yT.h)(TT, null, FT, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: TT => "inertialAlphaOffset" in TT,
              get: TT => TT.inertialAlphaOffset
            },
            metadata: xT
          }, null, CT), (0, yT.h)(TT, null, RT, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: TT => "inertialBetaOffset" in TT,
              get: TT => TT.inertialBetaOffset
            },
            metadata: xT
          }, null, CT), (0, yT.h)(TT, null, uT, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: TT => "inertialRadiusOffset" in TT,
              get: TT => TT.inertialRadiusOffset
            },
            metadata: xT
          }, null, CT), (0, yT.h)(TT, null, PT, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: TT => "panningInertia" in TT,
              get: TT => TT.panningInertia
            },
            metadata: xT
          }, null, CT), (0, yT.h)(TT, null, qT, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: TT => "zoomToMouseLocation" in TT,
              get: TT => TT.zoomToMouseLocation
            },
            metadata: xT
          }, null, CT), (0, yT.h)(null, null, wT, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: TT => "alpha" in TT,
              get: TT => TT.alpha,
              set: (TT, wT) => {
                TT.alpha = wT
              }
            },
            metadata: xT
          }, ZT, IT), (0, yT.h)(null, null, NT, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: TT => "beta" in TT,
              get: TT => TT.beta,
              set: (TT, wT) => {
                TT.beta = wT
              }
            },
            metadata: xT
          }, tT, QT), (0, yT.h)(null, null, dT, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: TT => "radius" in TT,
              get: TT => TT.radius,
              set: (TT, wT) => {
                TT.radius = wT
              }
            },
            metadata: xT
          }, HT, Tw), (0, yT.h)(null, null, oT, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: TT => "overrideCloneAlphaBetaRadius" in TT,
              get: TT => TT.overrideCloneAlphaBetaRadius,
              set: (TT, wT) => {
                TT.overrideCloneAlphaBetaRadius = wT
              }
            },
            metadata: xT
          }, ww, Nw), (0, yT.h)(null, null, hT, {
            kind: "field",
            name: "Nm",
            static: !1,
            private: !1,
            access: {
              has: TT => "Nm" in TT,
              get: TT => TT.Nm,
              set: (TT, wT) => {
                TT.Nm = wT
              }
            },
            metadata: xT
          }, dw, yw), (0, yT.h)(null, null, mT, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: TT => "_targetHost" in TT,
              get: TT => TT._targetHost,
              set: (TT, wT) => {
                TT._targetHost = wT
              }
            },
            metadata: xT
          }, rw, xw), (0, yT.h)(null, null, kT, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: TT => "lowerAlphaLimit" in TT,
              get: TT => TT.lowerAlphaLimit,
              set: (TT, wT) => {
                TT.lowerAlphaLimit = wT
              }
            },
            metadata: xT
          }, Yw, Gw), (0, yT.h)(null, null, XT, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: TT => "upperAlphaLimit" in TT,
              get: TT => TT.upperAlphaLimit,
              set: (TT, wT) => {
                TT.upperAlphaLimit = wT
              }
            },
            metadata: xT
          }, ow, Vw), (0, yT.h)(null, null, UT, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: TT => "lowerBetaLimit" in TT,
              get: TT => TT.lowerBetaLimit,
              set: (TT, wT) => {
                TT.lowerBetaLimit = wT
              }
            },
            metadata: xT
          }, hw, mw), (0, yT.h)(null, null, lT, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: TT => "upperBetaLimit" in TT,
              get: TT => TT.upperBetaLimit,
              set: (TT, wT) => {
                TT.upperBetaLimit = wT
              }
            },
            metadata: xT
          }, Ww, Bw), (0, yT.h)(null, null, bT, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: TT => "lowerRadiusLimit" in TT,
              get: TT => TT.lowerRadiusLimit,
              set: (TT, wT) => {
                TT.lowerRadiusLimit = wT
              }
            },
            metadata: xT
          }, Fw, Rw), (0, yT.h)(null, null, gT, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: TT => "upperRadiusLimit" in TT,
              get: TT => TT.upperRadiusLimit,
              set: (TT, wT) => {
                TT.upperRadiusLimit = wT
              }
            },
            metadata: xT
          }, Sw, Aw), (0, yT.h)(null, null, eT, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: TT => "lowerTargetYLimit" in TT,
              get: TT => TT.lowerTargetYLimit,
              set: (TT, wT) => {
                TT.lowerTargetYLimit = wT
              }
            },
            metadata: xT
          }, Dw, Mw), (0, yT.h)(null, null, LT, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: TT => "inertialPanningX" in TT,
              get: TT => TT.inertialPanningX,
              set: (TT, wT) => {
                TT.inertialPanningX = wT
              }
            },
            metadata: xT
          }, uw, fw), (0, yT.h)(null, null, ET, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: TT => "inertialPanningY" in TT,
              get: TT => TT.inertialPanningY,
              set: (TT, wT) => {
                TT.inertialPanningY = wT
              }
            },
            metadata: xT
          }, kw, Xw), (0, yT.h)(null, null, iT, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: TT => "pinchToPanMaxDistance" in TT,
              get: TT => TT.pinchToPanMaxDistance,
              set: (TT, wT) => {
                TT.pinchToPanMaxDistance = wT
              }
            },
            metadata: xT
          }, Uw, lw), (0, yT.h)(null, null, cT, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: TT => "panningDistanceLimit" in TT,
              get: TT => TT.panningDistanceLimit,
              set: (TT, wT) => {
                TT.panningDistanceLimit = wT
              }
            },
            metadata: xT
          }, bw, gw), (0, yT.h)(null, null, jT, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: TT => "panningOriginTarget" in TT,
              get: TT => TT.panningOriginTarget,
              set: (TT, wT) => {
                TT.panningOriginTarget = wT
              }
            },
            metadata: xT
          }, ew, Lw), (0, yT.h)(null, null, aT, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: TT => "zoomOnFactor" in TT,
              get: TT => TT.zoomOnFactor,
              set: (TT, wT) => {
                TT.zoomOnFactor = wT
              }
            },
            metadata: xT
          }, Ew, iw), (0, yT.h)(null, null, pT, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: TT => "targetScreenOffset" in TT,
              get: TT => TT.targetScreenOffset,
              set: (TT, wT) => {
                TT.targetScreenOffset = wT
              }
            },
            metadata: xT
          }, Kw, jw), (0, yT.h)(null, null, nT, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: TT => "allowUpsideDown" in TT,
              get: TT => TT.allowUpsideDown,
              set: (TT, wT) => {
                TT.allowUpsideDown = wT
              }
            },
            metadata: xT
          }, Pw, qw), (0, yT.h)(null, null, vT, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: TT => "useInputToRestoreState" in TT,
              get: TT => TT.useInputToRestoreState,
              set: (TT, wT) => {
                TT.useInputToRestoreState = wT
              }
            },
            metadata: xT
          }, zw, sw), (0, yT.h)(null, null, JT, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: TT => "restoreStateInterpolationFactor" in TT,
              get: TT => TT.restoreStateInterpolationFactor,
              set: (TT, wT) => {
                TT.restoreStateInterpolationFactor = wT
              }
            },
            metadata: xT
          }, aw, pw), xT && Object.defineProperty(TT, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: xT
          })
        })(), TT
      })(),
      pT = !1;
    pT || (pT = !0, oT.e.AddNodeConstructor("ArcRotateCamera", ((TT, wT) => () => new aT(TT, 0, 0, 1, YT.p.Zero(), wT))), (0, jT.g)("BABYLON.ArcRotateCamera", aT))
  },
  43276: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => DT
    });
    var dT = NT(41319),
      yT = NT(41323),
      rT = NT(41197),
      xT = NT(41278),
      YT = NT(41316),
      GT = NT(43285),
      oT = NT(41311),
      VT = NT(41143),
      hT = NT(41341),
      mT = NT(41136),
      WT = NT(41165),
      BT = NT(41358),
      FT = NT(41328),
      RT = NT(41391);
    var ST = NT(41199);
    let AT = !1;
    let DT = (() => {
        var TT;
        let wT, NT, oT, DT, MT, uT, fT, kT, XT, UT = YT.d,
          lT = [],
          bT = [],
          gT = [],
          eT = [],
          LT = [],
          ET = [],
          iT = [],
          cT = [],
          KT = [],
          jT = [],
          PT = [],
          qT = [],
          zT = [],
          sT = [],
          aT = [];
        return TT = class extends UT {
          set boundingBoxSize(TT) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(TT)) return;
            this._boundingBoxSize = TT;
            const wT = this.dTT();
            wT && wT.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(TT) {
            this._rotationY = TT, this.setReflectionTextureMatrix(xT.c.RotationY(this._rotationY))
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
          constructor(TT, wT) {
            let NT, yT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              rT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              YT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              oT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              hT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              DT = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              MT = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              uT = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              fT = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              kT = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              XT = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              UT = arguments.length > 13 ? arguments[13] : void 0,
              pT = arguments.length > 14 ? arguments[14] : void 0;
            super(wT), this._delayedOnLoad = (0, dT.k)(this, lT), this.onLoadObservable = new VT.e, this.url = (0, dT.k)(this, bT, void 0), this.boundingBoxPosition = ((0, dT.k)(this, gT), (0, dT.k)(this, eT, xT.p.Zero())), this._boundingBoxSize = (0, dT.k)(this, LT), this._rotationY = 0, this._files = (0, dT.k)(this, ET, null), this._forcedExtension = ((0, dT.k)(this, iT), (0, dT.k)(this, cT, null)), this._extensions = ((0, dT.k)(this, KT), (0, dT.k)(this, jT, null)), this._textureMatrix = ((0, dT.k)(this, PT), (0, dT.k)(this, qT, void 0)), this._textureMatrixRefraction = ((0, dT.k)(this, zT), (0, dT.k)(this, sT, new xT.c)), this._format = (0, dT.k)(this, aT), this._buffer = null, AT || (AT = !0, ST.c.prototype._partialLoadFile = function(TT, wT, NT, dT) {
              let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(TT, (TT => {
                NT[wT] = TT, NT._internalCount++, 6 === NT._internalCount && dT(NT)
              }), void 0, void 0, !0, ((TT, wT) => {
                yT && TT && yT(TT.status + " " + TT.statusText, wT)
              }))
            }, ST.c.prototype._cascadeLoadFiles = function(TT, wT, NT) {
              let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const yT = [];
              yT._internalCount = 0;
              for (let rT = 0; rT < 6; rT++) this._partialLoadFile(NT[rT], rT, yT, wT, dT)
            }, ST.c.prototype._cascadeLoadImgs = function(TT, wT, NT, dT) {
              let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                rT = arguments.length > 5 ? arguments[5] : void 0;
              const xT = [];
              xT._internalCount = 0;
              for (let YT = 0; YT < 6; YT++) this._partialLoadImg(dT[YT], YT, xT, TT, wT, NT, yT, rT)
            }, ST.c.prototype._partialLoadImg = function(TT, wT, NT, dT, yT, rT) {
              let xT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                YT = arguments.length > 7 ? arguments[7] : void 0;
              const GT = (0, FT.c)();
              (0, BT.k)(TT, (TT => {
                NT[wT] = TT, NT._internalCount++, dT && dT.removePendingData(GT), 6 === NT._internalCount && rT && rT(yT, NT)
              }), ((TT, wT) => {
                dT && dT.removePendingData(GT), xT && xT(TT, wT)
              }), dT ? dT.offlineProvider : null, YT), dT && dT.addPendingData(GT)
            }, ST.c.prototype.createCubeTextureBase = function(TT, wT, NT, dT) {
              let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                xT = arguments.length > 6 ? arguments[6] : void 0,
                YT = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                GT = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                oT = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                VT = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                hT = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                BT = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                FT = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                ST = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                AT = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const DT = hT || new mT.b(this, 7);
              DT.isCube = !0, DT.url = TT, DT.generateMipMaps = !dT, DT._lodGenerationScale = oT, DT._lodGenerationOffset = VT, DT._useSRGBBuffer = !!ST && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!dT), DT !== hT && (DT.label = TT.substring(0, 60)), this._doNotHandleContextLost || (DT._extension = YT, DT._files = NT, DT._buffer = AT);
              const MT = TT;
              this._transformTextureUrl && !hT && (TT = this._transformTextureUrl(TT));
              const uT = YT ?? function(TT) {
                  const wT = TT.split("?")[0],
                    NT = wT.lastIndexOf(".");
                  return NT > -1 ? wT.substring(NT).toLowerCase() : ""
                }(TT),
                fT = (0, RT.e)(uT),
                kT = (TT, wT) => {
                  DT.dispose(), rT ? rT(TT, wT) : TT && WT.b.Warn(TT)
                },
                XT = (rT, hT) => {
                  TT === MT ? rT && kT(rT.status + " " + rT.statusText, hT) : (WT.b.Warn(`Failed to load ${TT}, falling back to the ${MT}`), this.createCubeTextureBase(MT, wT, NT, !!dT, yT, kT, xT, YT, GT, oT, VT, DT, BT, FT, ST, AT))
                };
              if (fT) fT.then((dT => {
                const rT = TT => {
                  BT && BT(DT, TT), dT.loadCubeData(TT, DT, GT, yT, ((TT, wT) => {
                    kT(TT, wT)
                  }))
                };
                AT ? rT(AT) : NT && 6 === NT.length ? dT.supportCascades ? this._cascadeLoadFiles(wT, (TT => rT(TT.map((TT => new Uint8Array(TT))))), NT, kT) : kT("Textures type does not support cascades.") : this._loadFile(TT, (TT => rT(new Uint8Array(TT))), void 0, wT ? wT.offlineProvider || null : void 0, !0, XT)
              }));
              else {
                if (!NT || 0 === NT.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(wT, DT, ((TT, wT) => {
                  FT && FT(TT, wT)
                }), NT, kT)
              }
              return this._internalTexturesCache.push(DT), DT
            }), this.name = TT, this.url = TT, this._noMipmap = rT, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = xT.c.Identity(), this.coordinatesMode = GT.f.CUBIC_MODE;
            let nT = null;
            null === yT || Array.isArray(yT) ? (this._noMipmap = rT, this._format = DT, this._createPolynomials = fT, NT = yT, this._loaderOptions = UT, this._useSRGBBuffer = pT, this._lodScale = kT, this._lodOffset = XT) : (NT = yT.extensions ?? null, this._noMipmap = yT.noMipmap ?? !1, YT = yT.files ?? null, nT = yT.buffer ?? null, this._format = yT.format ?? 5, MT = yT.prefiltered ?? !1, uT = yT.forcedExtension ?? null, this._createPolynomials = yT.createPolynomials ?? !1, this._lodScale = yT.lodScale ?? .8, this._lodOffset = yT.lodOffset ?? 0, this._loaderOptions = yT.loaderOptions, this._useSRGBBuffer = yT.useSRGBBuffer, this._sphericalPolynomialTargetSize = yT.sphericalPolynomialTargetSize ?? 0, oT = yT.onLoad ?? null, hT = yT.onError ?? null), (TT || YT) && this.updateURL(TT, uT, oT, MT, hT, NT, this.dTT()?.useDelayedTextureLoading, YT, nT)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              xT = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              YT = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              GT = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = TT), this.url = TT, wT && (this._forcedExtension = wT);
            const oT = TT.lastIndexOf("."),
              VT = wT || (oT > -1 ? TT.substring(oT).toLowerCase() : ""),
              hT = 0 === VT.indexOf(".dds"),
              mT = 0 === VT.indexOf(".env"),
              WT = 0 === VT.indexOf(".basis");
            if (mT ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = dT, dT && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), YT) this._files = YT;
            else if (WT || mT || hT || rT || (rT = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, rT) {
              for (let wT = 0; wT < rT.length; wT++) this._files.push(TT + rT[wT]);
              this._extensions = rT
            }
            this._buffer = GT, xT ? (this.delayLoadState = 4, this._delayedOnLoad = NT, this._delayedOnError = yT) : this._loadTexture(NT, yT)
          }
          delayLoad(TT) {
            4 === this.delayLoadState && (TT && (this._forcedExtension = TT), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(TT) {
            if (TT.updateFlag === this._textureMatrix.updateFlag) return;
            if (TT.isIdentity() !== this._textureMatrix.isIdentity() && this.dTT()?.markAllMaterialsAsDirty(1, (TT => -1 !== TT.getActiveTextures().indexOf(this))), this._textureMatrix = TT, !this.dTT()?.useRightHandedSystem) return;
            const wT = xT.j.sE[0],
              NT = xT.j.Quaternion[0],
              dT = xT.j.sE[1];
            this._textureMatrix.decompose(wT, NT, dT), NT.z *= -1, NT.w *= -1, xT.c.ComposeToRef(wT, NT, dT, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.dTT()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const NT = this.dTT(),
              dT = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const yT = () => {
                this.onLoadObservable.notifyObservers(this), dT && (dT.dispose(), this.dTT()?.markAllMaterialsAsDirty(1)), TT && TT()
              },
              xT = (TT, NT) => {
                this._loadingError = !0, this._errorObject = {
                  message: TT,
                  exception: NT
                }, wT && wT(TT, NT), GT.f.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? rT.d.SetImmediate((() => yT())) : this._texture.onLoadedObservable.add((() => yT())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, NT, this._lodScale, this._lodOffset, TT, xT, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, NT, this._files, this._noMipmap, TT, xT, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let wT = 0;
            const NT = this.irradianceTexture,
              dT = hT.b.Clone((() => {
                const NT = new TT(this.url, this.dTT() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return wT = NT.uniqueId, NT
              }), this);
            return dT.uniqueId = wT, NT && !this.irradianceTexture && (this.irradianceTexture = NT), dT
          }
        }, (() => {
          const rT = "function" === typeof Symbol && Symbol.metadata ? Object.create(UT[Symbol.metadata] ?? null) : void 0;
          wT = [(0, yT.J)()], NT = [(0, yT.G)()], oT = [(0, yT.G)()], DT = [(0, yT.J)("rotationY")], MT = [(0, yT.J)("files")], uT = [(0, yT.J)("forcedExtension")], fT = [(0, yT.J)("extensions")], kT = [(0, yT.u)("textureMatrix")], XT = [(0, yT.u)("textureMatrixRefraction")], (0, dT.h)(TT, null, oT, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: TT => "boundingBoxSize" in TT,
              get: TT => TT.boundingBoxSize
            },
            metadata: rT
          }, null, lT), (0, dT.h)(TT, null, DT, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: TT => "rotationY" in TT,
              set: (TT, wT) => {
                TT.rotationY = wT
              }
            },
            metadata: rT
          }, null, lT), (0, dT.h)(null, null, wT, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: TT => "url" in TT,
              get: TT => TT.url,
              set: (TT, wT) => {
                TT.url = wT
              }
            },
            metadata: rT
          }, bT, gT), (0, dT.h)(null, null, NT, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: TT => "boundingBoxPosition" in TT,
              get: TT => TT.boundingBoxPosition,
              set: (TT, wT) => {
                TT.boundingBoxPosition = wT
              }
            },
            metadata: rT
          }, eT, LT), (0, dT.h)(null, null, MT, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: TT => "_files" in TT,
              get: TT => TT._files,
              set: (TT, wT) => {
                TT._files = wT
              }
            },
            metadata: rT
          }, ET, iT), (0, dT.h)(null, null, uT, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: TT => "_forcedExtension" in TT,
              get: TT => TT._forcedExtension,
              set: (TT, wT) => {
                TT._forcedExtension = wT
              }
            },
            metadata: rT
          }, cT, KT), (0, dT.h)(null, null, fT, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: TT => "_extensions" in TT,
              get: TT => TT._extensions,
              set: (TT, wT) => {
                TT._extensions = wT
              }
            },
            metadata: rT
          }, jT, PT), (0, dT.h)(null, null, kT, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: TT => "_textureMatrix" in TT,
              get: TT => TT._textureMatrix,
              set: (TT, wT) => {
                TT._textureMatrix = wT
              }
            },
            metadata: rT
          }, qT, zT), (0, dT.h)(null, null, XT, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: TT => "_textureMatrixRefraction" in TT,
              get: TT => TT._textureMatrixRefraction,
              set: (TT, wT) => {
                TT._textureMatrixRefraction = wT
              }
            },
            metadata: rT
          }, sT, aT), rT && Object.defineProperty(TT, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: rT
          })
        })(), TT
      })(),
      MT = !1;

    function uT(TT, wT, NT) {
      let dT = "";
      for (const yT of TT) dT += yT;
      return new DT(dT, wT, null, NT, TT)
    }

    function fT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        dT = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const yT = wT.useDelayedTextureLoading;
      wT.useDelayedTextureLoading = !1;
      const rT = new DT(TT, wT, null, !1, null, null, null, void 0, !0, NT, dT);
      return wT.useDelayedTextureLoading = yT, rT
    }

    function kT(TT, wT, NT) {
      const dT = hT.b.Parse((() => {
        let dT = !1;
        return TT.prefiltered && (dT = TT.prefiltered), new DT(NT + (TT.url ?? TT.name), wT, TT.extensions, !1, TT.files || null, null, null, void 0, dT, TT.forcedExtension)
      }), TT, wT);
      if (TT.boundingBoxPosition && (dT.boundingBoxPosition = xT.p.FromArray(TT.boundingBoxPosition)), TT.boundingBoxSize && (dT.boundingBoxSize = xT.p.FromArray(TT.boundingBoxSize)), TT.animations)
        for (let yT = 0; yT < TT.animations.length; yT++) {
          const wT = TT.animations[yT],
            NT = (0, oT.e)("BABYLON.Animation");
          NT && dT.animations.push(NT.Parse(wT))
        }
      return dT
    }
    MT || (MT = !0, DT.CreateFromImages = uT, DT.CreateFromPrefilteredData = fT, DT.Parse = kT, GT.f._CubeTextureParser = kT, (0, oT.g)("BABYLON.CubeTexture", DT))
  },
  43320: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => oT
    });
    var dT = NT(41165),
      yT = NT(43285),
      rT = NT(41232),
      xT = NT(41153),
      YT = NT(41136);
    let GT = !1;
    class oT extends yT.f {
      constructor(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          oT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          VT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          hT = arguments.length > 6 ? arguments[6] : void 0;
        const mT = !NT || NT._isScene;
        super(null, mT ? NT : NT?.AN, mT ? !dT : NT, hT, oT, void 0, void 0, void 0, void 0, VT), GT || (GT = !0, xT.ThinEngine.prototype.createDynamicTexture = function(TT, wT, NT, dT) {
          const yT = new YT.b(this, 4);
          return yT.baseWidth = TT, yT.baseHeight = wT, NT && (TT = this.needPOTTextures ? (0, rT.h)(TT, this._caps.maxTextureSize) : TT, wT = this.needPOTTextures ? (0, rT.h)(wT, this._caps.maxTextureSize) : wT), yT.width = TT, yT.height = wT, yT.isReady = !1, yT.generateMipMaps = NT, yT.samplingMode = dT, this.updateTextureSamplingMode(dT, yT), this._internalTexturesCache.push(yT), yT
        }, xT.ThinEngine.prototype.updateDynamicTexture = function(TT, wT, NT) {
          let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            yT = arguments.length > 4 ? arguments[4] : void 0,
            rT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!TT) return;
          const xT = this._gl,
            YT = xT.TEXTURE_2D,
            GT = this._bindTextureDirectly(YT, TT, !0, rT);
          this._unpackFlipY(void 0 === NT ? TT.invertY : NT), dT && xT.pixelStorei(xT.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const oT = this._getWebGLTextureType(TT.type),
            VT = this._getInternalFormat(yT || TT.format),
            hT = this._getRGBABufferInternalSizedFormat(TT.type, VT);
          xT.texImage2D(YT, 0, hT, VT, oT, wT), TT.generateMipMaps && xT.generateMipmap(YT), GT || this._bindTextureDirectly(YT, null), dT && xT.pixelStorei(xT.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), yT && (TT.format = yT), TT._dynamicTextureSource = wT, TT._premulAlpha = dT, TT.invertY = NT || !1, TT.isReady = !0
        }), this.name = TT, this.wrapU = yT.f.CLAMP_ADDRESSMODE, this.wrapV = yT.f.CLAMP_ADDRESSMODE, this._generateMipMaps = dT;
        const WT = this._getEngine();
        if (!WT) return;
        if (wT.getContext) this._canvas = wT, this._ownCanvas = !1, this._texture = WT.createDynamicTexture(this._canvas.width, this._canvas.height, dT, oT);
        else {
          this._canvas = WT.createCanvas(1, 1), this._ownCanvas = !0;
          const TT = wT;
          TT.width || 0 === TT.width ? this._texture = WT.createDynamicTexture(TT.width, TT.height, dT, oT) : this._texture = WT.createDynamicTexture(wT, wT, dT, oT)
        }
        const BT = this.getSize();
        this._canvas.width !== BT.width && (this._canvas.width = BT.width), this._canvas.height !== BT.height && (this._canvas.height = BT.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(TT) {
        this._canvas.width = TT.width, this._canvas.height = TT.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(TT.width, TT.height, this._generateMipMaps, this.samplingMode)
      }
      scale(TT) {
        const wT = this.getSize();
        wT.width *= TT, wT.height *= TT, this._recreate(wT)
      }
      scaleTo(TT, wT) {
        const NT = this.getSize();
        NT.width = TT, NT.height = wT, this._recreate(NT)
      }
      getContext() {
        return this._context
      }
      clear(TT) {
        const wT = this.getSize();
        TT && (this._context.fillStyle = TT), this._context.clearRect(0, 0, wT.width, wT.height)
      }
      update(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === TT || TT, wT, this._format || void 0, void 0, NT)
      }
      drawText(TT, wT, NT, dT, yT, rT, xT) {
        let YT = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const GT = this.getSize();
        if (rT && (this._context.fillStyle = rT, this._context.fillRect(0, 0, GT.width, GT.height)), this._context.font = dT, null === wT || void 0 === wT) {
          const NT = this._context.measureText(TT);
          wT = (GT.width - NT.width) / 2
        }
        if (null === NT || void 0 === NT) {
          const TT = parseInt(dT.replace(/\D/g, ""));
          NT = GT.height / 2 + TT / 3.65
        }
        this._context.fillStyle = yT || "", this._context.fillText(TT, wT, NT), YT && this.update(xT)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const TT = this.dTT();
        if (!TT) return this;
        const wT = this.getSize(),
          NT = new oT(this.name, wT, TT, this._generateMipMaps);
        return NT.hasAlpha = this.hasAlpha, NT.level = this.level, NT.wrapU = this.wrapU, NT.wrapV = this.wrapV, NT
      }
      serialize() {
        const TT = this.dTT();
        TT && !TT.isReady() && dT.b.Warn("The scene must be ready before serializing the dynamic texture");
        const wT = super.serialize();
        return oT._IsCanvasElement(this._canvas) && (wT.base64String = this._canvas.toDataURL()), wT.invertY = this._invertY, wT.samplingMode = this.samplingMode, wT
      }
      static _IsCanvasElement(TT) {
        return void 0 !== TT.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  43300: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT
    });
    var dT = NT(43285);
    class yT extends dT.f {
      get depth() {
        return this._depth
      }
      constructor(TT, wT, NT, yT, rT, xT) {
        let YT = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          GT = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          oT = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : dT.f.TRILINEAR_SAMPLINGMODE,
          VT = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          hT = arguments.length > 10 ? arguments[10] : void 0,
          mT = arguments.length > 11 ? arguments[11] : void 0;
        super(null, xT, !YT, GT), this.format = rT, this._texture = xT.bS().createRawTexture2DArray(TT, wT, NT, yT, rT, YT, GT, oT, null, VT, hT ?? 0, mT), this._depth = yT, this.is2DArray = !0
      }
      update(TT) {
        this.updateMipLevel(TT, 0)
      }
      updateMipLevel(TT, wT) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, TT, this._texture.format, this._texture.invertY, null, this._texture.type, wT)
      }
      static CreateRGBATexture(TT, wT, NT, dT, rT) {
        return new yT(TT, wT, NT, dT, 5, rT, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  43287: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT.f
    });
    var dT = NT(43285);
    (0, dT.e)()
  },
  43294: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT.b
    });
    var dT = NT(41669);
    (0, dT.d)()
  },
  43267: (TT, wT, NT) => {
    (0, NT(41750).f)()
  },
  43307: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT.e
    });
    var dT = NT(41708);
    (0, dT.g)()
  },
  42414: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT.f
    });
    var dT = NT(41741);
    (0, dT.c)()
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);