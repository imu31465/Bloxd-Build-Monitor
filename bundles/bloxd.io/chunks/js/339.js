/*! For license information please see awn0ps.339.a7832ae9.chunk.js.LICENSE.txt */
export const id = 339;
export const ids = [339];
export const modules = {
  45429: ww => {
    ww.exports = function(ww) {
      return null != ww && null != ww.constructor && "function" === typeof ww.constructor.isBuffer && ww.constructor.isBuffer(ww)
    }
  },
  45415: (ww, Pw, Uw) => {
    var Fw = Uw(45418),
      Dw = Uw(45426),
      uw = Uw(45429);
    Uw.g.__TYPEDARRAY_POOL || (Uw.g.__TYPEDARRAY_POOL = {
      UINT8: Dw([32, 0]),
      UINT16: Dw([32, 0]),
      UINT32: Dw([32, 0]),
      INT8: Dw([32, 0]),
      INT16: Dw([32, 0]),
      INT32: Dw([32, 0]),
      FLOAT: Dw([32, 0]),
      DOUBLE: Dw([32, 0]),
      DATA: Dw([32, 0]),
      UINT8C: Dw([32, 0]),
      BUFFER: Dw([32, 0])
    });
    var jw = "undefined" !== typeof Uint8ClampedArray,
      pw = Uw.g.__TYPEDARRAY_POOL;
    pw.UINT8C || (pw.UINT8C = Dw([32, 0])), pw.BUFFER || (pw.BUFFER = Dw([32, 0]));
    var ow = pw.DATA,
      Lw = pw.BUFFER;

    function Kw(ww) {
      if (ww) {
        var Pw = ww.length || ww.byteLength,
          Uw = Fw.log2(Pw);
        ow[Uw].push(ww)
      }
    }

    function tw(ww) {
      ww = Fw.nextPow2(ww);
      var Pw = Fw.log2(ww),
        Uw = ow[Pw];
      return Uw.length > 0 ? Uw.pop() : new ArrayBuffer(ww)
    }

    function ew(ww) {
      return new Uint8Array(tw(ww), 0, ww)
    }

    function Qw(ww) {
      return new Uint16Array(tw(2 * ww), 0, ww)
    }

    function hw(ww) {
      return new Uint32Array(tw(4 * ww), 0, ww)
    }

    function Ew(ww) {
      return new Int8Array(tw(ww), 0, ww)
    }

    function Zw(ww) {
      return new Int16Array(tw(2 * ww), 0, ww)
    }

    function gw(ww) {
      return new Int32Array(tw(4 * ww), 0, ww)
    }

    function Ww(ww) {
      return new Float32Array(tw(4 * ww), 0, ww)
    }

    function nw(ww) {
      return new Float64Array(tw(8 * ww), 0, ww)
    }

    function sw(ww) {
      return jw ? new Uint8ClampedArray(tw(ww), 0, ww) : ew(ww)
    }

    function aw(ww) {
      return new DataView(tw(ww), 0, ww)
    }
    Pw.free = function(ww) {
      if (uw(ww)) Lw[Fw.log2(ww.length)].push(ww);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(ww) && (ww = ww.buffer), !ww) return;
        var Pw = ww.length || ww.byteLength,
          Uw = 0 | Fw.log2(Pw);
        ow[Uw].push(ww)
      }
    }, Pw.freeUint8 = Pw.freeUint16 = Pw.freeUint32 = Pw.freeInt8 = Pw.freeInt16 = Pw.freeInt32 = Pw.freeFloat32 = Pw.freeFloat = Pw.freeFloat64 = Pw.freeDouble = Pw.freeUint8Clamped = Pw.freeDataView = function(ww) {
      Kw(ww.buffer)
    }, Pw.freeArrayBuffer = Kw, Pw.freeBuffer = function(ww) {
      Lw[Fw.log2(ww.length)].push(ww)
    }, Pw.malloc = function(ww, Pw) {
      if (void 0 === Pw || "arraybuffer" === Pw) return tw(ww);
      switch (Pw) {
        case "uint8":
          return ew(ww);
        case "uint16":
          return Qw(ww);
        case "uint32":
          return hw(ww);
        case "int8":
          return Ew(ww);
        case "int16":
          return Zw(ww);
        case "int32":
          return gw(ww);
        case "float":
        case "float32":
          return Ww(ww);
        case "double":
        case "float64":
          return nw(ww);
        case "uint8_clamped":
          return sw(ww);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return aw(ww);
        default:
          return null
      }
      return null
    }, Pw.mallocArrayBuffer = tw, Pw.mallocUint8 = ew, Pw.mallocUint16 = Qw, Pw.mallocUint32 = hw, Pw.mallocInt8 = Ew, Pw.mallocInt16 = Zw, Pw.mallocInt32 = gw, Pw.mallocFloat32 = Pw.mallocFloat = Ww, Pw.mallocFloat64 = Pw.mallocDouble = nw, Pw.mallocUint8Clamped = sw, Pw.mallocDataView = aw, Pw.clearCache = function() {
      for (var ww = 0; ww < 32; ++ww) pw.UINT8[ww].length = 0, pw.UINT16[ww].length = 0, pw.UINT32[ww].length = 0, pw.INT8[ww].length = 0, pw.INT16[ww].length = 0, pw.INT32[ww].length = 0, pw.FLOAT[ww].length = 0, pw.DOUBLE[ww].length = 0, pw.UINT8C[ww].length = 0, ow[ww].length = 0, Lw[ww].length = 0
    }
  },
  45418: (ww, Pw) => {
    function Uw(ww) {
      var Pw = 32;
      return (ww &= -ww) && Pw--, 65535 & ww && (Pw -= 16), 16711935 & ww && (Pw -= 8), 252645135 & ww && (Pw -= 4), 858993459 & ww && (Pw -= 2), 1431655765 & ww && (Pw -= 1), Pw
    }
    Pw.INT_BITS = 32, Pw.INT_MAX = 2147483647, Pw.INT_MIN = -1 << 31, Pw.sign = function(ww) {
      return (ww > 0) - (ww < 0)
    }, Pw.abs = function(ww) {
      var Pw = ww >> 31;
      return (ww ^ Pw) - Pw
    }, Pw.min = function(ww, Pw) {
      return Pw ^ (ww ^ Pw) & -(ww < Pw)
    }, Pw.max = function(ww, Pw) {
      return ww ^ (ww ^ Pw) & -(ww < Pw)
    }, Pw.isPow2 = function(ww) {
      return !(ww & ww - 1) && !!ww
    }, Pw.log2 = function(ww) {
      var Pw, Uw;
      return Pw = (ww > 65535) << 4, Pw |= Uw = ((ww >>>= Pw) > 255) << 3, Pw |= Uw = ((ww >>>= Uw) > 15) << 2, (Pw |= Uw = ((ww >>>= Uw) > 3) << 1) | (ww >>>= Uw) >> 1
    }, Pw.log10 = function(ww) {
      return ww >= 1e9 ? 9 : ww >= 1e8 ? 8 : ww >= 1e7 ? 7 : ww >= 1e6 ? 6 : ww >= 1e5 ? 5 : ww >= 1e4 ? 4 : ww >= 1e3 ? 3 : ww >= 100 ? 2 : ww >= 10 ? 1 : 0
    }, Pw.popCount = function(ww) {
      return 16843009 * ((ww = (858993459 & (ww -= ww >>> 1 & 1431655765)) + (ww >>> 2 & 858993459)) + (ww >>> 4) & 252645135) >>> 24
    }, Pw.countTrailingZeros = Uw, Pw.nextPow2 = function(ww) {
      return ww += 0 === ww, --ww, ww |= ww >>> 1, ww |= ww >>> 2, ww |= ww >>> 4, ww |= ww >>> 8, (ww |= ww >>> 16) + 1
    }, Pw.prevPow2 = function(ww) {
      return ww |= ww >>> 1, ww |= ww >>> 2, ww |= ww >>> 4, ww |= ww >>> 8, (ww |= ww >>> 16) - (ww >>> 1)
    }, Pw.parity = function(ww) {
      return ww ^= ww >>> 16, ww ^= ww >>> 8, ww ^= ww >>> 4, 27030 >>> (ww &= 15) & 1
    };
    var Fw = new Array(256);
    ! function(ww) {
      for (var Pw = 0; Pw < 256; ++Pw) {
        var Uw = Pw,
          Fw = Pw,
          Dw = 7;
        for (Uw >>>= 1; Uw; Uw >>>= 1) Fw <<= 1, Fw |= 1 & Uw, --Dw;
        ww[Pw] = Fw << Dw & 255
      }
    }(Fw), Pw.reverse = function(ww) {
      return Fw[255 & ww] << 24 | Fw[ww >>> 8 & 255] << 16 | Fw[ww >>> 16 & 255] << 8 | Fw[ww >>> 24 & 255]
    }, Pw.interleave2 = function(ww, Pw) {
      return (ww = 1431655765 & ((ww = 858993459 & ((ww = 252645135 & ((ww = 16711935 & ((ww &= 65535) | ww << 8)) | ww << 4)) | ww << 2)) | ww << 1)) | (Pw = 1431655765 & ((Pw = 858993459 & ((Pw = 252645135 & ((Pw = 16711935 & ((Pw &= 65535) | Pw << 8)) | Pw << 4)) | Pw << 2)) | Pw << 1)) << 1
    }, Pw.deinterleave2 = function(ww, Pw) {
      return (ww = 65535 & ((ww = 16711935 & ((ww = 252645135 & ((ww = 858993459 & ((ww = ww >>> Pw & 1431655765) | ww >>> 1)) | ww >>> 2)) | ww >>> 4)) | ww >>> 16)) << 16 >> 16
    }, Pw.interleave3 = function(ww, Pw, Uw) {
      return ww = 1227133513 & ((ww = 3272356035 & ((ww = 251719695 & ((ww = 4278190335 & ((ww &= 1023) | ww << 16)) | ww << 8)) | ww << 4)) | ww << 2), (ww |= (Pw = 1227133513 & ((Pw = 3272356035 & ((Pw = 251719695 & ((Pw = 4278190335 & ((Pw &= 1023) | Pw << 16)) | Pw << 8)) | Pw << 4)) | Pw << 2)) << 1) | (Uw = 1227133513 & ((Uw = 3272356035 & ((Uw = 251719695 & ((Uw = 4278190335 & ((Uw &= 1023) | Uw << 16)) | Uw << 8)) | Uw << 4)) | Uw << 2)) << 2
    }, Pw.deinterleave3 = function(ww, Pw) {
      return (ww = 1023 & ((ww = 4278190335 & ((ww = 251719695 & ((ww = 3272356035 & ((ww = ww >>> Pw & 1227133513) | ww >>> 2)) | ww >>> 4)) | ww >>> 8)) | ww >>> 16)) << 22 >> 22
    }, Pw.nextCombination = function(ww) {
      var Pw = ww | ww - 1;
      return Pw + 1 | (~Pw & -~Pw) - 1 >>> Uw(ww) + 1
    }
  },
  45406: (ww, Pw, Uw) => {
    ww.exports = function(ww, Pw, Uw) {
      switch (arguments.length) {
        case 1:
          return Fw = [], Lw(Dw = ww, Dw, Kw, !0), Fw;
        case 2:
          return "function" === typeof Pw ? Lw(ww, ww, Pw, !0) : function(ww, Pw) {
            return Fw = [], Lw(ww, Pw, Kw, !1), Fw
          }(ww, Pw);
        case 3:
          return Lw(ww, Pw, Uw, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var Dw
    };
    var Fw, Dw = Uw(45415),
      uw = Uw(45433),
      jw = Uw(45443);

    function pw(ww, Pw) {
      for (var Uw = 0; Uw < ww; ++Uw)
        if (!(Pw[Uw] <= Pw[Uw + ww])) return !0;
      return !1
    }

    function ow(ww, Pw, Uw, Fw) {
      for (var Dw = 0, uw = 0, jw = 0, ow = ww.length; jw < ow; ++jw) {
        var Lw = ww[jw];
        if (!pw(Pw, Lw)) {
          for (var Kw = 0; Kw < 2 * Pw; ++Kw) Uw[Dw++] = Lw[Kw];
          Fw[uw++] = jw
        }
      }
      return uw
    }

    function Lw(ww, Pw, Uw, Fw) {
      var pw = ww.length,
        Lw = Pw.length;
      if (!(pw <= 0 || Lw <= 0)) {
        var Kw = ww[0].length >>> 1;
        if (!(Kw <= 0)) {
          var tw, ew = Dw.mallocDouble(2 * Kw * pw),
            Qw = Dw.mallocInt32(pw);
          if ((pw = ow(ww, Kw, ew, Qw)) > 0) {
            if (1 === Kw && Fw) uw.init(pw), tw = uw.sweepComplete(Kw, Uw, 0, pw, ew, Qw, 0, pw, ew, Qw);
            else {
              var hw = Dw.mallocDouble(2 * Kw * Lw),
                Ew = Dw.mallocInt32(Lw);
              (Lw = ow(Pw, Kw, hw, Ew)) > 0 && (uw.init(pw + Lw), tw = 1 === Kw ? uw.sweepBipartite(Kw, Uw, 0, pw, ew, Qw, 0, Lw, hw, Ew) : jw(Kw, Uw, Fw, pw, ew, Qw, Lw, hw, Ew), Dw.free(hw), Dw.free(Ew))
            }
            Dw.free(ew), Dw.free(Qw)
          }
          return tw
        }
      }
    }

    function Kw(ww, Pw) {
      Fw.push([ww, Pw])
    }
  },
  45446: (ww, Pw) => {
    var Uw = "d",
      Fw = "ax",
      Dw = "fp",
      uw = "es",
      jw = "rs",
      pw = "re",
      ow = "rb",
      Lw = "bs",
      Kw = "be",
      tw = "bb",
      ew = [Uw, Fw, "vv", jw, pw, ow, "ri", Lw, Kw, tw, "bi"];

    function Qw(ww) {
      var Pw = "bruteForce" + (ww ? "Full" : "Partial"),
        Fw = [],
        jw = ew.slice();
      ww || jw.splice(3, 0, Dw);
      var pw = ["function " + Pw + "(" + jw.join() + "){"];

      function ow(Pw, Dw) {
        var jw = function(ww, Pw, Fw) {
          var Dw = "bruteForce" + (ww ? "Red" : "Blue") + (Pw ? "Flip" : "") + (Fw ? "Full" : ""),
            jw = ["function ", Dw, "(", ew.join(), "){", "var ", uw, "=2*", Uw, ";"],
            pw = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            ow = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Fw ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return ww ? jw.push(pw, "Q", ":", ow) : jw.push(ow, "Q", ":", pw), Fw ? jw.push("if(y1<x0||x1<y0)continue;") : Pw ? jw.push("if(y0<=x0||x1<y0)continue;") : jw.push("if(y0<x0||x1<y0)continue;"), jw.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), Pw ? jw.push("yi,xi") : jw.push("xi,yi"), jw.push(");if(rv!==void 0)return rv;}}}"), {
            name: Dw,
            code: jw.join("")
          }
        }(Pw, Dw, ww);
        Fw.push(jw.code), pw.push("return " + jw.name + "(" + ew.join() + ");")
      }
      pw.push("if(re-rs>be-bs){"), ww ? (ow(!0, !1), pw.push("}else{"), ow(!1, !1)) : (pw.push("if(fp){"), ow(!0, !0), pw.push("}else{"), ow(!0, !1), pw.push("}}else{if(fp){"), ow(!1, !0), pw.push("}else{"), ow(!1, !1), pw.push("}")), pw.push("}}return " + Pw);
      var Lw = Fw.join("") + pw.join("");
      return new Function(Lw)()
    }
    Pw.partial = Qw(!1), Pw.full = Qw(!0)
  },
  45443: (ww, Pw, Uw) => {
    ww.exports = function(ww, Pw, Uw, uw, Kw, Mw, mw, fw, Bw) {
      ! function(ww, Pw) {
        var Uw = 8 * Dw.log2(Pw + 1) * (ww + 1) | 0,
          uw = Dw.nextPow2(sw * Uw);
        Aw.length < uw && (Fw.free(Aw), Aw = Fw.mallocInt32(uw));
        var jw = Dw.nextPow2(aw * Uw);
        lw.length < jw && (Fw.free(lw), lw = Fw.mallocDouble(jw))
      }(ww, uw + mw);
      var zw, Yw = 0,
        Sw = 2 * ww;
      dw(Yw++, 0, 0, uw, 0, mw, Uw ? 16 : 0, -1 / 0, 1 / 0), Uw || dw(Yw++, 0, 0, mw, 0, uw, 1, -1 / 0, 1 / 0);
      for (; Yw > 0;) {
        var iw = (Yw -= 1) * sw,
          kw = Aw[iw],
          xw = Aw[iw + 1],
          Gw = Aw[iw + 2],
          vw = Aw[iw + 3],
          Cw = Aw[iw + 4],
          yw = Aw[iw + 5],
          Rw = Yw * aw,
          Ow = lw[Rw],
          Tw = lw[Rw + 1],
          Jw = 1 & yw,
          Vw = !!(16 & yw),
          rw = Kw,
          Iw = Mw,
          Xw = fw,
          Nw = Bw;
        if (Jw && (rw = fw, Iw = Bw, Xw = Kw, Nw = Mw), !(2 & yw && xw >= (Gw = Zw(ww, kw, xw, Gw, rw, Iw, Tw))) && !(4 & yw && (xw = gw(ww, kw, xw, Gw, rw, Iw, Ow)) >= Gw)) {
          var bw = Gw - xw,
            wP = Cw - vw;
          if (Vw) {
            if (ww * bw * (bw + wP) < Qw) {
              if (void 0 !== (zw = ow.scanComplete(ww, kw, Pw, xw, Gw, rw, Iw, vw, Cw, Xw, Nw))) return zw;
              continue
            }
          } else {
            if (ww * Math.min(bw, wP) < tw) {
              if (void 0 !== (zw = jw(ww, kw, Pw, Jw, xw, Gw, rw, Iw, vw, Cw, Xw, Nw))) return zw;
              continue
            }
            if (ww * bw * wP < ew) {
              if (void 0 !== (zw = ow.scanBipartite(ww, kw, Pw, Jw, xw, Gw, rw, Iw, vw, Cw, Xw, Nw))) return zw;
              continue
            }
          }
          var PP = hw(ww, kw, xw, Gw, rw, Iw, Ow, Tw);
          if (xw < PP)
            if (ww * (PP - xw) < tw) {
              if (void 0 !== (zw = pw(ww, kw + 1, Pw, xw, PP, rw, Iw, vw, Cw, Xw, Nw))) return zw
            } else if (kw === ww - 2) {
            if (void 0 !== (zw = Jw ? ow.sweepBipartite(ww, Pw, vw, Cw, Xw, Nw, xw, PP, rw, Iw) : ow.sweepBipartite(ww, Pw, xw, PP, rw, Iw, vw, Cw, Xw, Nw))) return zw
          } else dw(Yw++, kw + 1, xw, PP, vw, Cw, Jw, -1 / 0, 1 / 0), dw(Yw++, kw + 1, vw, Cw, xw, PP, 1 ^ Jw, -1 / 0, 1 / 0);
          if (PP < Gw) {
            var UP = Lw(ww, kw, vw, Cw, Xw, Nw),
              FP = Xw[Sw * UP + kw],
              DP = Ew(ww, kw, UP, Cw, Xw, Nw, FP);
            if (DP < Cw && dw(Yw++, kw, PP, Gw, DP, Cw, (4 | Jw) + (Vw ? 16 : 0), FP, Tw), vw < UP && dw(Yw++, kw, PP, Gw, vw, UP, (2 | Jw) + (Vw ? 16 : 0), Ow, FP), UP + 1 === DP) {
              if (void 0 !== (zw = Vw ? qw(ww, kw, Pw, PP, Gw, rw, Iw, UP, Xw, Nw[UP]) : Hw(ww, kw, Pw, Jw, PP, Gw, rw, Iw, UP, Xw, Nw[UP]))) return zw
            } else if (UP < DP) {
              var uP;
              if (Vw) {
                if (PP < (uP = Ww(ww, kw, PP, Gw, rw, Iw, FP))) {
                  var jP = Ew(ww, kw, PP, uP, rw, Iw, FP);
                  if (kw === ww - 2) {
                    if (PP < jP && void 0 !== (zw = ow.sweepComplete(ww, Pw, PP, jP, rw, Iw, UP, DP, Xw, Nw))) return zw;
                    if (jP < uP && void 0 !== (zw = ow.sweepBipartite(ww, Pw, jP, uP, rw, Iw, UP, DP, Xw, Nw))) return zw
                  } else PP < jP && dw(Yw++, kw + 1, PP, jP, UP, DP, 16, -1 / 0, 1 / 0), jP < uP && (dw(Yw++, kw + 1, jP, uP, UP, DP, 0, -1 / 0, 1 / 0), dw(Yw++, kw + 1, UP, DP, jP, uP, 1, -1 / 0, 1 / 0))
                }
              } else PP < (uP = Jw ? nw(ww, kw, PP, Gw, rw, Iw, FP) : Ww(ww, kw, PP, Gw, rw, Iw, FP)) && (kw === ww - 2 ? zw = Jw ? ow.sweepBipartite(ww, Pw, UP, DP, Xw, Nw, PP, uP, rw, Iw) : ow.sweepBipartite(ww, Pw, PP, uP, rw, Iw, UP, DP, Xw, Nw) : (dw(Yw++, kw + 1, PP, uP, UP, DP, Jw, -1 / 0, 1 / 0), dw(Yw++, kw + 1, UP, DP, PP, uP, 1 ^ Jw, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var Fw = Uw(45415),
      Dw = Uw(45418),
      uw = Uw(45446),
      jw = uw.partial,
      pw = uw.full,
      ow = Uw(45433),
      Lw = Uw(45451),
      Kw = Uw(45460),
      tw = 128,
      ew = 1 << 22,
      Qw = 1 << 22,
      hw = Kw("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      Ew = Kw("lo===p0", ["p0"]),
      Zw = Kw("lo<p0", ["p0"]),
      gw = Kw("hi<=p0", ["p0"]),
      Ww = Kw("lo<=p0&&p0<=hi", ["p0"]),
      nw = Kw("lo<p0&&p0<=hi", ["p0"]),
      sw = 6,
      aw = 2,
      Aw = Fw.mallocInt32(1024),
      lw = Fw.mallocDouble(1024);

    function dw(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
      var Lw = sw * ww;
      Aw[Lw] = Pw, Aw[Lw + 1] = Uw, Aw[Lw + 2] = Fw, Aw[Lw + 3] = Dw, Aw[Lw + 4] = uw, Aw[Lw + 5] = jw;
      var Kw = aw * ww;
      lw[Kw] = pw, lw[Kw + 1] = ow
    }

    function Hw(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw) {
      var tw = 2 * ww,
        ew = ow * tw,
        Qw = Lw[ew + Pw];
      ww: for (var hw = Dw, Ew = Dw * tw; hw < uw; ++hw, Ew += tw) {
        var Zw = jw[Ew + Pw],
          gw = jw[Ew + Pw + ww];
        if (!(Qw < Zw || gw < Qw) && (!Fw || Qw !== Zw)) {
          for (var Ww, nw = pw[hw], sw = Pw + 1; sw < ww; ++sw) {
            Zw = jw[Ew + sw], gw = jw[Ew + sw + ww];
            var aw = Lw[ew + sw],
              Aw = Lw[ew + sw + ww];
            if (gw < aw || Aw < Zw) continue ww
          }
          if (void 0 !== (Ww = Fw ? Uw(Kw, nw) : Uw(nw, Kw))) return Ww
        }
      }
    }

    function qw(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw) {
      var Kw = 2 * ww,
        tw = pw * Kw,
        ew = ow[tw + Pw];
      ww: for (var Qw = Fw, hw = Fw * Kw; Qw < Dw; ++Qw, hw += Kw) {
        var Ew = jw[Qw];
        if (Ew !== Lw) {
          var Zw = uw[hw + Pw],
            gw = uw[hw + Pw + ww];
          if (!(ew < Zw || gw < ew)) {
            for (var Ww = Pw + 1; Ww < ww; ++Ww) {
              Zw = uw[hw + Ww], gw = uw[hw + Ww + ww];
              var nw = ow[tw + Ww],
                sw = ow[tw + Ww + ww];
              if (gw < nw || sw < Zw) continue ww
            }
            var aw = Uw(Ew, Lw);
            if (void 0 !== aw) return aw
          }
        }
      }
    }
  },
  45451: (ww, Pw, Uw) => {
    ww.exports = function(ww, Pw, Uw, jw, pw, ow) {
      if (jw <= Uw + 1) return Uw;
      var Lw = Uw,
        Kw = jw,
        tw = jw + Uw >>> 1,
        ew = 2 * ww,
        Qw = tw,
        hw = pw[ew * tw + Pw];
      for (; Lw < Kw;) {
        if (Kw - Lw < Dw) {
          uw(ww, Pw, Lw, Kw, pw, ow), hw = pw[ew * tw + Pw];
          break
        }
        var Ew = Kw - Lw,
          Zw = Math.random() * Ew + Lw | 0,
          gw = pw[ew * Zw + Pw],
          Ww = Math.random() * Ew + Lw | 0,
          nw = pw[ew * Ww + Pw],
          sw = Math.random() * Ew + Lw | 0,
          aw = pw[ew * sw + Pw];
        gw <= nw ? aw >= nw ? (Qw = Ww, hw = nw) : gw >= aw ? (Qw = Zw, hw = gw) : (Qw = sw, hw = aw) : nw >= aw ? (Qw = Ww, hw = nw) : aw >= gw ? (Qw = Zw, hw = gw) : (Qw = sw, hw = aw);
        for (var Aw = ew * (Kw - 1), lw = ew * Qw, dw = 0; dw < ew; ++dw, ++Aw, ++lw) {
          var Hw = pw[Aw];
          pw[Aw] = pw[lw], pw[lw] = Hw
        }
        var qw = ow[Kw - 1];
        ow[Kw - 1] = ow[Qw], ow[Qw] = qw;
        for (Aw = ew * (Kw - 1), lw = ew * (Qw = Fw(ww, Pw, Lw, Kw - 1, pw, ow, hw)), dw = 0; dw < ew; ++dw, ++Aw, ++lw) {
          Hw = pw[Aw];
          pw[Aw] = pw[lw], pw[lw] = Hw
        }
        qw = ow[Kw - 1];
        if (ow[Kw - 1] = ow[Qw], ow[Qw] = qw, tw < Qw) {
          for (Kw = Qw - 1; Lw < Kw && pw[ew * (Kw - 1) + Pw] === hw;) Kw -= 1;
          Kw += 1
        } else {
          if (!(Qw < tw)) break;
          for (Lw = Qw + 1; Lw < Kw && pw[ew * Lw + Pw] === hw;) Lw += 1
        }
      }
      return Fw(ww, Pw, Uw, tw, pw, ow, pw[ew * tw + Pw])
    };
    var Fw = Uw(45460)("lo<p0", ["p0"]),
      Dw = 8;

    function uw(ww, Pw, Uw, Fw, Dw, uw) {
      for (var jw = 2 * ww, pw = jw * (Uw + 1) + Pw, ow = Uw + 1; ow < Fw; ++ow, pw += jw)
        for (var Lw = Dw[pw], Kw = ow, tw = jw * (ow - 1); Kw > Uw && Dw[tw + Pw] > Lw; --Kw, tw -= jw) {
          for (var ew = tw, Qw = tw + jw, hw = 0; hw < jw; ++hw, ++ew, ++Qw) {
            var Ew = Dw[ew];
            Dw[ew] = Dw[Qw], Dw[Qw] = Ew
          }
          var Zw = uw[Kw];
          uw[Kw] = uw[Kw - 1], uw[Kw - 1] = Zw
        }
    }
  },
  45460: ww => {
    ww.exports = function(ww, Uw) {
      var Fw = "abcdef".split("").concat(Uw),
        Dw = [];
      ww.indexOf("lo") >= 0 && Dw.push("lo=e[k+n]");
      ww.indexOf("hi") >= 0 && Dw.push("hi=e[k+o]");
      return Fw.push(Pw.replace("_", Dw.join()).replace("$", ww)), Function.apply(void 0, Fw)
    };
    var Pw = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  45439: ww => {
    ww.exports = function(ww, Fw) {
      Fw <= 4 * Pw ? Uw(0, Fw - 1, ww) : Lw(0, Fw - 1, ww)
    };
    var Pw = 32;

    function Uw(ww, Pw, Uw) {
      for (var Fw = 2 * (ww + 1), Dw = ww + 1; Dw <= Pw; ++Dw) {
        for (var uw = Uw[Fw++], jw = Uw[Fw++], pw = Dw, ow = Fw - 2; pw-- > ww;) {
          var Lw = Uw[ow - 2],
            Kw = Uw[ow - 1];
          if (Lw < uw) break;
          if (Lw === uw && Kw < jw) break;
          Uw[ow] = Lw, Uw[ow + 1] = Kw, ow -= 2
        }
        Uw[ow] = uw, Uw[ow + 1] = jw
      }
    }

    function Fw(ww, Pw, Uw) {
      Pw *= 2;
      var Fw = Uw[ww *= 2],
        Dw = Uw[ww + 1];
      Uw[ww] = Uw[Pw], Uw[ww + 1] = Uw[Pw + 1], Uw[Pw] = Fw, Uw[Pw + 1] = Dw
    }

    function Dw(ww, Pw, Uw) {
      Pw *= 2, Uw[ww *= 2] = Uw[Pw], Uw[ww + 1] = Uw[Pw + 1]
    }

    function uw(ww, Pw, Uw, Fw) {
      Pw *= 2, Uw *= 2;
      var Dw = Fw[ww *= 2],
        uw = Fw[ww + 1];
      Fw[ww] = Fw[Pw], Fw[ww + 1] = Fw[Pw + 1], Fw[Pw] = Fw[Uw], Fw[Pw + 1] = Fw[Uw + 1], Fw[Uw] = Dw, Fw[Uw + 1] = uw
    }

    function jw(ww, Pw, Uw, Fw, Dw) {
      Pw *= 2, Dw[ww *= 2] = Dw[Pw], Dw[Pw] = Uw, Dw[ww + 1] = Dw[Pw + 1], Dw[Pw + 1] = Fw
    }

    function pw(ww, Pw, Uw) {
      Pw *= 2;
      var Fw = Uw[ww *= 2],
        Dw = Uw[Pw];
      return !(Fw < Dw) && (Fw !== Dw || Uw[ww + 1] > Uw[Pw + 1])
    }

    function ow(ww, Pw, Uw, Fw) {
      var Dw = Fw[ww *= 2];
      return Dw < Pw || Dw === Pw && Fw[ww + 1] < Uw
    }

    function Lw(ww, Kw, tw) {
      var ew = (Kw - ww + 1) / 6 | 0,
        Qw = ww + ew,
        hw = Kw - ew,
        Ew = ww + Kw >> 1,
        Zw = Ew - ew,
        gw = Ew + ew,
        Ww = Qw,
        nw = Zw,
        sw = Ew,
        aw = gw,
        Aw = hw,
        lw = ww + 1,
        dw = Kw - 1,
        Hw = 0;
      pw(Ww, nw, tw) && (Hw = Ww, Ww = nw, nw = Hw), pw(aw, Aw, tw) && (Hw = aw, aw = Aw, Aw = Hw), pw(Ww, sw, tw) && (Hw = Ww, Ww = sw, sw = Hw), pw(nw, sw, tw) && (Hw = nw, nw = sw, sw = Hw), pw(Ww, aw, tw) && (Hw = Ww, Ww = aw, aw = Hw), pw(sw, aw, tw) && (Hw = sw, sw = aw, aw = Hw), pw(nw, Aw, tw) && (Hw = nw, nw = Aw, Aw = Hw), pw(nw, sw, tw) && (Hw = nw, nw = sw, sw = Hw), pw(aw, Aw, tw) && (Hw = aw, aw = Aw, Aw = Hw);
      for (var qw = tw[2 * nw], Mw = tw[2 * nw + 1], mw = tw[2 * aw], fw = tw[2 * aw + 1], Bw = 2 * Ww, zw = 2 * sw, Yw = 2 * Aw, Sw = 2 * Qw, iw = 2 * Ew, kw = 2 * hw, xw = 0; xw < 2; ++xw) {
        var Gw = tw[Bw + xw],
          vw = tw[zw + xw],
          Cw = tw[Yw + xw];
        tw[Sw + xw] = Gw, tw[iw + xw] = vw, tw[kw + xw] = Cw
      }
      Dw(Zw, ww, tw), Dw(gw, Kw, tw);
      for (var yw = lw; yw <= dw; ++yw)
        if (ow(yw, qw, Mw, tw)) yw !== lw && Fw(yw, lw, tw), ++lw;
        else if (!ow(yw, mw, fw, tw))
        for (;;) {
          if (ow(dw, mw, fw, tw)) {
            ow(dw, qw, Mw, tw) ? (uw(yw, lw, dw, tw), ++lw, --dw) : (Fw(yw, dw, tw), --dw);
            break
          }
          if (--dw < yw) break
        }
      jw(ww, lw - 1, qw, Mw, tw), jw(Kw, dw + 1, mw, fw, tw), lw - 2 - ww <= Pw ? Uw(ww, lw - 2, tw) : Lw(ww, lw - 2, tw), Kw - (dw + 2) <= Pw ? Uw(dw + 2, Kw, tw) : Lw(dw + 2, Kw, tw), dw - lw <= Pw ? Uw(lw, dw, tw) : Lw(lw, dw, tw)
    }
  },
  45433: (ww, Pw, Uw) => {
    ww.exports = {
      init: function(ww) {
        var Pw = Dw.nextPow2(ww);
        ow.length < Pw && (Fw.free(ow), ow = Fw.mallocInt32(Pw));
        Lw.length < Pw && (Fw.free(Lw), Lw = Fw.mallocInt32(Pw));
        Kw.length < Pw && (Fw.free(Kw), Kw = Fw.mallocInt32(Pw));
        tw.length < Pw && (Fw.free(tw), tw = Fw.mallocInt32(Pw));
        ew.length < Pw && (Fw.free(ew), ew = Fw.mallocInt32(Pw));
        Qw.length < Pw && (Fw.free(Qw), Qw = Fw.mallocInt32(Pw));
        var Uw = 8 * Pw;
        hw.length < Uw && (Fw.free(hw), hw = Fw.mallocDouble(Uw))
      },
      sweepBipartite: function(ww, Pw, Uw, Fw, Dw, pw, ew, Qw, gw, Ww) {
        for (var nw = 0, sw = 2 * ww, aw = ww - 1, Aw = sw - 1, lw = Uw; lw < Fw; ++lw) {
          var dw = pw[lw],
            Hw = sw * lw;
          hw[nw++] = Dw[Hw + aw], hw[nw++] = -(dw + 1), hw[nw++] = Dw[Hw + Aw], hw[nw++] = dw
        }
        for (lw = ew; lw < Qw; ++lw) {
          dw = Ww[lw] + jw;
          var qw = sw * lw;
          hw[nw++] = gw[qw + aw], hw[nw++] = -dw, hw[nw++] = gw[qw + Aw], hw[nw++] = dw
        }
        var Mw = nw >>> 1;
        uw(hw, Mw);
        var mw = 0,
          fw = 0;
        for (lw = 0; lw < Mw; ++lw) {
          var Bw = 0 | hw[2 * lw + 1];
          if (Bw >= jw) Ew(Kw, tw, fw--, Bw = Bw - jw | 0);
          else if (Bw >= 0) Ew(ow, Lw, mw--, Bw);
          else if (Bw <= -jw) {
            Bw = -Bw - jw | 0;
            for (var zw = 0; zw < mw; ++zw) {
              if (void 0 !== (Yw = Pw(ow[zw], Bw))) return Yw
            }
            Zw(Kw, tw, fw++, Bw)
          } else {
            Bw = -Bw - 1 | 0;
            for (zw = 0; zw < fw; ++zw) {
              var Yw;
              if (void 0 !== (Yw = Pw(Bw, Kw[zw]))) return Yw
            }
            Zw(ow, Lw, mw++, Bw)
          }
        }
      },
      sweepComplete: function(ww, Pw, Uw, Fw, Dw, jw, pw, gw, Ww, nw) {
        for (var sw = 0, aw = 2 * ww, Aw = ww - 1, lw = aw - 1, dw = Uw; dw < Fw; ++dw) {
          var Hw = jw[dw] + 1 << 1,
            qw = aw * dw;
          hw[sw++] = Dw[qw + Aw], hw[sw++] = -Hw, hw[sw++] = Dw[qw + lw], hw[sw++] = Hw
        }
        for (dw = pw; dw < gw; ++dw) {
          Hw = nw[dw] + 1 << 1;
          var Mw = aw * dw;
          hw[sw++] = Ww[Mw + Aw], hw[sw++] = 1 | -Hw, hw[sw++] = Ww[Mw + lw], hw[sw++] = 1 | Hw
        }
        var mw = sw >>> 1;
        uw(hw, mw);
        var fw = 0,
          Bw = 0,
          zw = 0;
        for (dw = 0; dw < mw; ++dw) {
          var Yw = 0 | hw[2 * dw + 1],
            Sw = 1 & Yw;
          if (dw < mw - 1 && Yw >> 1 === hw[2 * dw + 3] >> 1 && (Sw = 2, dw += 1), Yw < 0) {
            for (var iw = -(Yw >> 1) - 1, kw = 0; kw < zw; ++kw) {
              if (void 0 !== (xw = Pw(ew[kw], iw))) return xw
            }
            if (0 !== Sw)
              for (kw = 0; kw < fw; ++kw) {
                if (void 0 !== (xw = Pw(ow[kw], iw))) return xw
              }
            if (1 !== Sw)
              for (kw = 0; kw < Bw; ++kw) {
                var xw;
                if (void 0 !== (xw = Pw(Kw[kw], iw))) return xw
              }
            0 === Sw ? Zw(ow, Lw, fw++, iw) : 1 === Sw ? Zw(Kw, tw, Bw++, iw) : 2 === Sw && Zw(ew, Qw, zw++, iw)
          } else {
            iw = (Yw >> 1) - 1;
            0 === Sw ? Ew(ow, Lw, fw--, iw) : 1 === Sw ? Ew(Kw, tw, Bw--, iw) : 2 === Sw && Ew(ew, Qw, zw--, iw)
          }
        }
      },
      scanBipartite: function(ww, Pw, Uw, Fw, Dw, pw, Kw, tw, ew, Qw, gw, Ww) {
        var nw = 0,
          sw = 2 * ww,
          aw = Pw,
          Aw = Pw + ww,
          lw = 1,
          dw = 1;
        Fw ? dw = jw : lw = jw;
        for (var Hw = Dw; Hw < pw; ++Hw) {
          var qw = Hw + lw,
            Mw = sw * Hw;
          hw[nw++] = Kw[Mw + aw], hw[nw++] = -qw, hw[nw++] = Kw[Mw + Aw], hw[nw++] = qw
        }
        for (Hw = ew; Hw < Qw; ++Hw) {
          qw = Hw + dw;
          var mw = sw * Hw;
          hw[nw++] = gw[mw + aw], hw[nw++] = -qw
        }
        var fw = nw >>> 1;
        uw(hw, fw);
        var Bw = 0;
        for (Hw = 0; Hw < fw; ++Hw) {
          var zw = 0 | hw[2 * Hw + 1];
          if (zw < 0) {
            var Yw = !1;
            if ((qw = -zw) >= jw ? (Yw = !Fw, qw -= jw) : (Yw = !!Fw, qw -= 1), Yw) Zw(ow, Lw, Bw++, qw);
            else {
              var Sw = Ww[qw],
                iw = sw * qw,
                kw = gw[iw + Pw + 1],
                xw = gw[iw + Pw + 1 + ww];
              ww: for (var Gw = 0; Gw < Bw; ++Gw) {
                var vw = ow[Gw],
                  Cw = sw * vw;
                if (!(xw < Kw[Cw + Pw + 1] || Kw[Cw + Pw + 1 + ww] < kw)) {
                  for (var yw = Pw + 2; yw < ww; ++yw)
                    if (gw[iw + yw + ww] < Kw[Cw + yw] || Kw[Cw + yw + ww] < gw[iw + yw]) continue ww;
                  var Rw, Ow = tw[vw];
                  if (void 0 !== (Rw = Fw ? Uw(Sw, Ow) : Uw(Ow, Sw))) return Rw
                }
              }
            }
          } else Ew(ow, Lw, Bw--, zw - lw)
        }
      },
      scanComplete: function(ww, Pw, Uw, Fw, Dw, pw, Lw, Kw, tw, ew, Qw) {
        for (var Ew = 0, Zw = 2 * ww, gw = Pw, Ww = Pw + ww, nw = Fw; nw < Dw; ++nw) {
          var sw = nw + jw,
            aw = Zw * nw;
          hw[Ew++] = pw[aw + gw], hw[Ew++] = -sw, hw[Ew++] = pw[aw + Ww], hw[Ew++] = sw
        }
        for (nw = Kw; nw < tw; ++nw) {
          sw = nw + 1;
          var Aw = Zw * nw;
          hw[Ew++] = ew[Aw + gw], hw[Ew++] = -sw
        }
        var lw = Ew >>> 1;
        uw(hw, lw);
        var dw = 0;
        for (nw = 0; nw < lw; ++nw) {
          var Hw = 0 | hw[2 * nw + 1];
          if (Hw < 0) {
            if ((sw = -Hw) >= jw) ow[dw++] = sw - jw;
            else {
              var qw = Qw[sw -= 1],
                Mw = Zw * sw,
                mw = ew[Mw + Pw + 1],
                fw = ew[Mw + Pw + 1 + ww];
              ww: for (var Bw = 0; Bw < dw; ++Bw) {
                var zw = ow[Bw],
                  Yw = Lw[zw];
                if (Yw === qw) break;
                var Sw = Zw * zw;
                if (!(fw < pw[Sw + Pw + 1] || pw[Sw + Pw + 1 + ww] < mw)) {
                  for (var iw = Pw + 2; iw < ww; ++iw)
                    if (ew[Mw + iw + ww] < pw[Sw + iw] || pw[Sw + iw + ww] < ew[Mw + iw]) continue ww;
                  var kw = Uw(Yw, qw);
                  if (void 0 !== kw) return kw
                }
              }
            }
          } else {
            for (sw = Hw - jw, Bw = dw - 1; Bw >= 0; --Bw)
              if (ow[Bw] === sw) {
                for (iw = Bw + 1; iw < dw; ++iw) ow[iw - 1] = ow[iw];
                break
              }-- dw
          }
        }
      }
    };
    var Fw = Uw(45415),
      Dw = Uw(45418),
      uw = Uw(45439),
      jw = 1 << 28,
      pw = 1024,
      ow = Fw.mallocInt32(pw),
      Lw = Fw.mallocInt32(pw),
      Kw = Fw.mallocInt32(pw),
      tw = Fw.mallocInt32(pw),
      ew = Fw.mallocInt32(pw),
      Qw = Fw.mallocInt32(pw),
      hw = Fw.mallocDouble(8192);

    function Ew(ww, Pw, Uw, Fw) {
      var Dw = Pw[Fw],
        uw = ww[Uw - 1];
      ww[Dw] = uw, Pw[uw] = Dw
    }

    function Zw(ww, Pw, Uw, Fw) {
      ww[Uw] = Fw, Pw[Fw] = Uw
    }
  },
  45426: ww => {
    function Pw(ww, Uw, Fw) {
      var Dw = 0 | ww[Fw];
      if (Dw <= 0) return [];
      var uw, jw = new Array(Dw);
      if (Fw === ww.length - 1)
        for (uw = 0; uw < Dw; ++uw) jw[uw] = Uw;
      else
        for (uw = 0; uw < Dw; ++uw) jw[uw] = Pw(ww, Uw, Fw + 1);
      return jw
    }
    ww.exports = function(ww, Uw) {
      switch ("undefined" === typeof Uw && (Uw = 0), typeof ww) {
        case "number":
          if (ww > 0) return function(ww, Pw) {
            var Uw, Fw;
            for (Uw = new Array(ww), Fw = 0; Fw < ww; ++Fw) Uw[Fw] = Pw;
            return Uw
          }(0 | ww, Uw);
          break;
        case "object":
          if ("number" === typeof ww.length) return Pw(ww, Uw, 0)
      }
      return []
    }
  },
  45376: (ww, Pw, Uw) => {
    ww.exports = function() {
      var ww = this;
      this.components = {}, this.comps = this.components;
      var Pw = this.components,
        Uw = 1,
        Dw = {},
        uw = [],
        jw = [],
        pw = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function ow(ww, Uw) {
        var Fw = Pw[Uw],
          uw = Dw[Uw],
          jw = uw.hash[ww];
        jw && (uw.remove(ww), Fw.mG && (Fw.multi ? (jw.forEach((Pw => {
          Pw && Fw.mG(ww, Pw)
        })), jw.length = 0) : Fw.mG(ww, jw)), pw.removals.push(uw), Lw())
      }

      function Lw() {
        pw.timeout || (pw.timeout = !0, setTimeout(Kw, 1))
      }

      function Kw() {
        pw.timeout = !1, tw()
      }

      function tw() {
        pw.multiComps.length && function(ww) {
          for (var Pw = 0; Pw < ww.length; Pw++) {
            var {
              entID: Uw,
              data: Fw
            } = ww[Pw], Dw = Fw.hash[Uw];
            if (Dw) {
              for (var uw = 0; uw < Dw.length; uw++) Dw[uw] || (Dw.splice(uw, 1), uw--);
              0 === Dw.length && (Fw.remove(Uw), pw.removals.push(Fw))
            }
          }
          ww.length = 0
        }(pw.multiComps), pw.removals.length && function(ww) {
          for (var Pw = 0; Pw < ww.length; Pw++) {
            ww[Pw].flush()
          }
          ww.length = 0
        }(pw.removals)
      }
      this.LDw = Dw, this._systems = uw, this._renderSystems = jw, this.tDw = function(Pw) {
        var Fw = Uw++;
        return Array.isArray(Pw) && Pw.forEach((Pw => ww.O4(Fw, Pw))), Fw
      }, this.deleteEntity = function(Pw) {
        return Object.keys(Dw).forEach((ww => {
          Dw[ww].hash[Pw] && ow(Pw, ww)
        })), ww
      }, this.KDw = function(ww) {
        if (!ww) throw new Error("Missing component definition");
        var Uw = ww.name;
        if (!Uw) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof Uw) throw new Error("Component name must be a string.");
        if ("" === Uw) throw new Error("Component name must be a non-empty string.");
        if (Dw[Uw]) throw new Error(`Component ${Uw} already exists.`);
        var pw = {};
        return pw.name = Uw, pw.multi = !!ww.multi, pw.order = isNaN(ww.order) ? 99 : ww.order, pw.stateConstructor = ww.stateConstructor || null, pw.state = ww.state || {}, pw.EY = ww.EY || null, pw.mG = ww.mG || null, pw.system = ww.system || null, pw.RY = ww.RY || null, Pw[Uw] = pw, Dw[Uw] = new Fw, Dw[Uw]._pendingMultiCleanup = !1, Dw[Uw]._multiCleanupIDs = pw.multi ? [] : null, pw.system && (uw.push(Uw), uw.sort(((ww, Uw) => Pw[ww].order - Pw[Uw].order))), pw.RY && (jw.push(Uw), jw.sort(((ww, Uw) => Pw[ww].order - Pw[Uw].order))), Uw
      }, this.overwriteComponent = function(ww, Uw) {
        var Fw = Pw[ww];
        if (!Fw) throw new Error(`Unknown component: ${ww}`);
        if (!Uw) throw new Error("Missing component definition");
        if (Fw.name !== Uw.name) throw new Error("Overwriting component must use the same name property.");
        var pw = {};
        pw.name = ww, pw.multi = !!Uw.multi, pw.order = isNaN(Uw.order) ? 99 : Uw.order, pw.state = Uw.state || {}, pw.EY = Uw.EY || null, pw.mG = Uw.mG || null, pw.system = Uw.system || null, pw.RY = Uw.RY || null, Pw[ww] = pw, Dw[ww]._pendingMultiCleanup = !1, Dw[ww]._multiCleanupIDs = pw.multi ? [] : null;
        var ow = uw.indexOf(ww);
        pw.system && ow < 0 && uw.push(ww), !pw.system && ow >= 0 && uw.splice(ow, 1), uw.sort(((ww, Uw) => Pw[ww].order - Pw[Uw].order));
        var Lw = jw.indexOf(ww);
        pw.RY && Lw < 0 && jw.push(ww), !pw.RY && Lw >= 0 && jw.splice(Lw, 1), jw.sort(((ww, Uw) => Pw[ww].order - Pw[Uw].order));
        var Kw = pw.state;
        return this.QDw(ww).forEach((ww => {
          for (var Pw in Kw) Pw in ww || (ww[Pw] = Kw[Pw]);
          pw.EY && pw.EY(ww.hDw, ww)
        })), ww
      }, this.deleteComponent = function(Uw) {
        var Fw = Dw[Uw];
        if (!Fw) throw new Error(`Unknown component: ${Uw}`);
        Fw.flush(), Fw.list.forEach((ww => {
          ww && ow(ww.hDw || ww[0].hDw, Uw)
        }));
        var pw = uw.indexOf(Uw),
          Lw = jw.indexOf(Uw);
        return pw > -1 && uw.splice(pw, 1), Lw > -1 && jw.splice(Lw, 1), Dw[Uw].dispose(), delete Dw[Uw], delete Pw[Uw], ww
      }, this.O4 = function(ww, Uw, Fw) {
        var uw, jw = Pw[Uw],
          pw = Dw[Uw];
        if (!pw) throw new Error(`Unknown component: ${Uw}.`);
        if (pw.hash[ww] && !jw.multi) throw new Error(`Entity ${ww} already has component: ${Uw}.`);
        if (jw.stateConstructor) {
          if (!(uw = new jw.stateConstructor).hasOwnProperty("hDw")) throw new Error(`Component ${jw.name} stateConstructor type does not have property __id`);
          Object.assign(uw, jw.state, Fw)
        } else uw = {
          hDw: ww,
          ...jw.state,
          ...Fw
        };
        if (uw.hDw = ww, jw.multi) {
          var ow = pw.hash[ww];
          ow || (ow = [], pw.add(ww, ow)), ow.push(uw)
        } else pw.add(ww, uw);
        return jw.EY && jw.EY(ww, uw), this
      }, this.EDw = function(ww, Pw) {
        var Uw = Dw[Pw];
        if (!Uw) throw new Error(`Unknown component: ${Pw}.`);
        return !!Uw.hash[ww]
      }, this.eDw = function(Pw, Uw) {
        if (!Dw[Uw]) throw new Error(`Unknown component: ${Uw}.`);
        return ow(Pw, Uw), ww
      }, this.getState = function(ww, Pw) {
        var Uw = Dw[Pw];
        if (!Uw) throw new Error(`Unknown component: ${Pw}.`);
        return Uw.hash[ww]
      }, this.QDw = function(ww) {
        var Pw = Dw[ww];
        if (!Pw) throw new Error(`Unknown component: ${ww}.`);
        return tw(), Pw.list
      }, this.ZDw = function(ww) {
        if (!Dw[ww]) throw new Error(`Unknown component: ${ww}.`);
        var Pw = Dw[ww].hash;
        return ww => Pw[ww]
      }, this.gDw = function(ww) {
        if (!Dw[ww]) throw new Error(`Unknown component: ${ww}.`);
        var Pw = Dw[ww].hash;
        return ww => !!Pw[ww]
      }, this.yt = function(Uw) {
        tw();
        for (var Fw = 0; Fw < uw.length; Fw++) {
          var jw = uw[Fw],
            pw = Pw[jw],
            ow = Dw[jw];
          pw.system(Uw, ow.list), tw()
        }
        return ww
      }, this.render = function(Uw) {
        tw();
        for (var Fw = 0; Fw < jw.length; Fw++) {
          var uw = jw[Fw],
            pw = Pw[uw],
            ow = Dw[uw];
          pw.RY(Uw, ow.list), tw()
        }
        return ww
      }, this.removeMultiComponent = function(Uw, Fw, uw) {
        var jw = Pw[Fw],
          ow = Dw[Fw];
        if (!ow) throw new Error(`Unknown component: ${Fw}.`);
        if (!jw.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(ww, Pw, Uw, Fw) {
          var Dw = Uw.hash[ww];
          if (Dw) {
            var uw = Dw[Fw];
            uw && (Dw[Fw] = null, Pw.mG && Pw.mG(ww, uw), pw.multiComps.push({
              entID: ww,
              data: Uw
            }), Lw())
          }
        }(Uw, jw, ow, uw), ww
      }
    };
    var Fw = Uw(45380)
  },
  45380: ww => {
    function Pw(ww, Pw) {
      var Uw = ww._map[Pw];
      if (delete ww.hash[Pw], delete ww._map[Pw], Uw === ww.list.length - 1) ww.list.pop(), ww._idList.pop();
      else {
        var Fw = ww.list.pop();
        ww.list[Uw] = Fw;
        var Dw = ww._idList.pop();
        ww._idList[Uw] = Dw, ww._map[Dw] = Uw
      }
    }
    ww.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(ww, Pw) {
        if ("number" === typeof this._map[ww]) {
          var Uw = this._map[ww];
          this.hash[ww] = Pw, this.list[Uw] = Pw, this._idList[Uw] = ww
        } else this._map[ww] = this.list.length, this.hash[ww] = Pw, this.list.push(Pw), this._idList.push(ww)
      }
      remove(ww) {
        var Pw = this._map[ww];
        this.hash[ww] = null, this.list[Pw] = null, this._pendingRemovals.push(ww)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var ww = 0; ww < this._pendingRemovals.length; ww++) {
          var Uw = this._pendingRemovals[ww];
          null === this.hash[Uw] && Pw(this, Uw)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  45332: ww => {
    ww.exports = function(ww) {
      for (var Pw = new Array(ww), Uw = 0; Uw < ww; ++Uw) Pw[Uw] = Uw;
      return Pw
    }
  },
  45336: ww => {
    function Pw(ww) {
      return !!ww.constructor && "function" === typeof ww.constructor.isBuffer && ww.constructor.isBuffer(ww)
    }
    ww.exports = function(ww) {
      return null != ww && (Pw(ww) || function(ww) {
        return "function" === typeof ww.readFloatLE && "function" === typeof ww.slice && Pw(ww.slice(0, 0))
      }(ww) || !!ww._isBuffer)
    }
  },
  45512: (ww, Pw, Uw) => {
    ww = Uw.nmd(ww);
    var Fw = "__lodash_hash_undefined__",
      Dw = 9007199254740991,
      uw = "[object Arguments]",
      jw = "[object Boolean]",
      pw = "[object Date]",
      ow = "[object Function]",
      Lw = "[object GeneratorFunction]",
      Kw = "[object Map]",
      tw = "[object Number]",
      ew = "[object Object]",
      Qw = "[object Promise]",
      hw = "[object RegExp]",
      Ew = "[object Set]",
      Zw = "[object String]",
      gw = "[object Symbol]",
      Ww = "[object WeakMap]",
      nw = "[object ArrayBuffer]",
      sw = "[object DataView]",
      aw = "[object Float32Array]",
      Aw = "[object Float64Array]",
      lw = "[object Int8Array]",
      dw = "[object Int16Array]",
      Hw = "[object Int32Array]",
      qw = "[object Uint8Array]",
      Mw = "[object Uint8ClampedArray]",
      mw = "[object Uint16Array]",
      fw = "[object Uint32Array]",
      Bw = /\w*$/,
      zw = /^\[object .+?Constructor\]$/,
      Yw = /^(?:0|[1-9]\d*)$/,
      Sw = {};
    Sw[uw] = Sw["[object Array]"] = Sw[nw] = Sw[sw] = Sw[jw] = Sw[pw] = Sw[aw] = Sw[Aw] = Sw[lw] = Sw[dw] = Sw[Hw] = Sw[Kw] = Sw[tw] = Sw[ew] = Sw[hw] = Sw[Ew] = Sw[Zw] = Sw[gw] = Sw[qw] = Sw[Mw] = Sw[mw] = Sw[fw] = !0, Sw["[object Error]"] = Sw[ow] = Sw[Ww] = !1;
    var iw = "object" == typeof Uw.g && Uw.g && Uw.g.Object === Object && Uw.g,
      kw = "object" == typeof self && self && self.Object === Object && self,
      xw = iw || kw || Function("return this")(),
      Gw = Pw && !Pw.nodeType && Pw,
      vw = Gw && ww && !ww.nodeType && ww,
      Cw = vw && vw.exports === Gw;

    function yw(ww, Pw) {
      return ww.set(Pw[0], Pw[1]), ww
    }

    function Rw(ww, Pw) {
      return ww.add(Pw), ww
    }

    function Ow(ww, Pw, Uw, Fw) {
      var Dw = -1,
        uw = ww ? ww.length : 0;
      for (Fw && uw && (Uw = ww[++Dw]); ++Dw < uw;) Uw = Pw(Uw, ww[Dw], Dw, ww);
      return Uw
    }

    function Tw(ww) {
      var Pw = !1;
      if (null != ww && "function" != typeof ww.toString) try {
        Pw = !!(ww + "")
      } catch (Uw) {}
      return Pw
    }

    function Jw(ww) {
      var Pw = -1,
        Uw = Array(ww.size);
      return ww.forEach((function(ww, Fw) {
        Uw[++Pw] = [Fw, ww]
      })), Uw
    }

    function Vw(ww, Pw) {
      return function(Uw) {
        return ww(Pw(Uw))
      }
    }

    function rw(ww) {
      var Pw = -1,
        Uw = Array(ww.size);
      return ww.forEach((function(ww) {
        Uw[++Pw] = ww
      })), Uw
    }
    var Iw = Array.prototype,
      Xw = Function.prototype,
      Nw = Object.prototype,
      bw = xw["__core-js_shared__"],
      wP = function() {
        var ww = /[^.]+$/.exec(bw && bw.keys && bw.keys.IE_PROTO || "");
        return ww ? "Symbol(src)_1." + ww : ""
      }(),
      PP = Xw.toString,
      UP = Nw.hasOwnProperty,
      FP = Nw.toString,
      DP = RegExp("^" + PP.call(UP).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      uP = Cw ? xw.tt : void 0,
      jP = xw.Symbol,
      pP = xw.Uint8Array,
      oP = Vw(Object.getPrototypeOf, Object),
      LP = Object.create,
      KP = Nw.propertyIsEnumerable,
      tP = Iw.splice,
      eP = Object.getOwnPropertySymbols,
      QP = uP ? uP.isBuffer : void 0,
      hP = Vw(Object.keys, Object),
      EP = yP(xw, "DataView"),
      ZP = yP(xw, "Map"),
      gP = yP(xw, "Promise"),
      WP = yP(xw, "Set"),
      nP = yP(xw, "WeakMap"),
      sP = yP(Object, "create"),
      aP = JP(EP),
      AP = JP(ZP),
      lP = JP(gP),
      dP = JP(WP),
      HP = JP(nP),
      qP = jP ? jP.prototype : void 0,
      MP = qP ? qP.valueOf : void 0;

    function mP(ww) {
      var Pw = -1,
        Uw = ww ? ww.length : 0;
      for (this.clear(); ++Pw < Uw;) {
        var Fw = ww[Pw];
        this.set(Fw[0], Fw[1])
      }
    }

    function fP(ww) {
      var Pw = -1,
        Uw = ww ? ww.length : 0;
      for (this.clear(); ++Pw < Uw;) {
        var Fw = ww[Pw];
        this.set(Fw[0], Fw[1])
      }
    }

    function BP(ww) {
      var Pw = -1,
        Uw = ww ? ww.length : 0;
      for (this.clear(); ++Pw < Uw;) {
        var Fw = ww[Pw];
        this.set(Fw[0], Fw[1])
      }
    }

    function zP(ww) {
      this.__data__ = new fP(ww)
    }

    function YP(ww, Pw) {
      var Uw = rP(ww) || function(ww) {
          return function(ww) {
            return function(ww) {
              return !!ww && "object" == typeof ww
            }(ww) && IP(ww)
          }(ww) && UP.call(ww, "callee") && (!KP.call(ww, "callee") || FP.call(ww) == uw)
        }(ww) ? function(ww, Pw) {
          for (var Uw = -1, Fw = Array(ww); ++Uw < ww;) Fw[Uw] = Pw(Uw);
          return Fw
        }(ww.length, String) : [],
        Fw = Uw.length,
        Dw = !!Fw;
      for (var jw in ww) !Pw && !UP.call(ww, jw) || Dw && ("length" == jw || cP(jw, Fw)) || Uw.push(jw);
      return Uw
    }

    function SP(ww, Pw, Uw) {
      var Fw = ww[Pw];
      UP.call(ww, Pw) && VP(Fw, Uw) && (void 0 !== Uw || Pw in ww) || (ww[Pw] = Uw)
    }

    function iP(ww, Pw) {
      for (var Uw = ww.length; Uw--;)
        if (VP(ww[Uw][0], Pw)) return Uw;
      return -1
    }

    function kP(ww, Pw, Uw, Fw, Dw, Qw, Ww) {
      var zw;
      if (Fw && (zw = Qw ? Fw(ww, Dw, Qw, Ww) : Fw(ww)), void 0 !== zw) return zw;
      if (!bP(ww)) return ww;
      var Yw = rP(ww);
      if (Yw) {
        if (zw = function(ww) {
            var Pw = ww.length,
              Uw = ww.constructor(Pw);
            Pw && "string" == typeof ww[0] && UP.call(ww, "index") && (Uw.index = ww.index, Uw.input = ww.input);
            return Uw
          }(ww), !Pw) return function(ww, Pw) {
          var Uw = -1,
            Fw = ww.length;
          Pw || (Pw = Array(Fw));
          for (; ++Uw < Fw;) Pw[Uw] = ww[Uw];
          return Pw
        }(ww, zw)
      } else {
        var iw = OP(ww),
          kw = iw == ow || iw == Lw;
        if (XP(ww)) return function(ww, Pw) {
          if (Pw) return ww.slice();
          var Uw = new ww.constructor(ww.length);
          return ww.copy(Uw), Uw
        }(ww, Pw);
        if (iw == ew || iw == uw || kw && !Qw) {
          if (Tw(ww)) return Qw ? ww : {};
          if (zw = function(ww) {
              return "function" != typeof ww.constructor || TP(ww) ? {} : (Pw = oP(ww), bP(Pw) ? LP(Pw) : {});
              var Pw
            }(kw ? {} : ww), !Pw) return function(ww, Pw) {
            return vP(ww, RP(ww), Pw)
          }(ww, function(ww, Pw) {
            return ww && vP(Pw, wU(Pw), ww)
          }(zw, ww))
        } else {
          if (!Sw[iw]) return Qw ? ww : {};
          zw = function(ww, Pw, Uw, Fw) {
            var Dw = ww.constructor;
            switch (Pw) {
              case nw:
                return GP(ww);
              case jw:
              case pw:
                return new Dw(+ww);
              case sw:
                return function(ww, Pw) {
                  var Uw = Pw ? GP(ww.buffer) : ww.buffer;
                  return new ww.constructor(Uw, ww.byteOffset, ww.byteLength)
                }(ww, Fw);
              case aw:
              case Aw:
              case lw:
              case dw:
              case Hw:
              case qw:
              case Mw:
              case mw:
              case fw:
                return function(ww, Pw) {
                  var Uw = Pw ? GP(ww.buffer) : ww.buffer;
                  return new ww.constructor(Uw, ww.byteOffset, ww.length)
                }(ww, Fw);
              case Kw:
                return function(ww, Pw, Uw) {
                  var Fw = Pw ? Uw(Jw(ww), !0) : Jw(ww);
                  return Ow(Fw, yw, new ww.constructor)
                }(ww, Fw, Uw);
              case tw:
              case Zw:
                return new Dw(ww);
              case hw:
                return function(ww) {
                  var Pw = new ww.constructor(ww.source, Bw.exec(ww));
                  return Pw.lastIndex = ww.lastIndex, Pw
                }(ww);
              case Ew:
                return function(ww, Pw, Uw) {
                  var Fw = Pw ? Uw(rw(ww), !0) : rw(ww);
                  return Ow(Fw, Rw, new ww.constructor)
                }(ww, Fw, Uw);
              case gw:
                return uw = ww, MP ? Object(MP.call(uw)) : {}
            }
            var uw
          }(ww, iw, kP, Pw)
        }
      }
      Ww || (Ww = new zP);
      var xw = Ww.get(ww);
      if (xw) return xw;
      if (Ww.set(ww, zw), !Yw) var Gw = Uw ? function(ww) {
        return function(ww, Pw, Uw) {
          var Fw = Pw(ww);
          return rP(ww) ? Fw : function(ww, Pw) {
            for (var Uw = -1, Fw = Pw.length, Dw = ww.length; ++Uw < Fw;) ww[Dw + Uw] = Pw[Uw];
            return ww
          }(Fw, Uw(ww))
        }(ww, wU, RP)
      }(ww) : wU(ww);
      return function(ww, Pw) {
        for (var Uw = -1, Fw = ww ? ww.length : 0; ++Uw < Fw && !1 !== Pw(ww[Uw], Uw, ww););
      }(Gw || ww, (function(Dw, uw) {
        Gw && (Dw = ww[uw = Dw]), SP(zw, uw, kP(Dw, Pw, Uw, Fw, uw, ww, Ww))
      })), zw
    }

    function xP(ww) {
      return !(!bP(ww) || (Pw = ww, wP && wP in Pw)) && (NP(ww) || Tw(ww) ? DP : zw).test(JP(ww));
      var Pw
    }

    function GP(ww) {
      var Pw = new ww.constructor(ww.byteLength);
      return new pP(Pw).set(new pP(ww)), Pw
    }

    function vP(ww, Pw, Uw, Fw) {
      Uw || (Uw = {});
      for (var Dw = -1, uw = Pw.length; ++Dw < uw;) {
        var jw = Pw[Dw],
          pw = Fw ? Fw(Uw[jw], ww[jw], jw, Uw, ww) : void 0;
        SP(Uw, jw, void 0 === pw ? ww[jw] : pw)
      }
      return Uw
    }

    function CP(ww, Pw) {
      var Uw = ww.__data__;
      return function(ww) {
        var Pw = typeof ww;
        return "string" == Pw || "number" == Pw || "symbol" == Pw || "boolean" == Pw ? "__proto__" !== ww : null === ww
      }(Pw) ? Uw["string" == typeof Pw ? "string" : "hash"] : Uw.map
    }

    function yP(ww, Pw) {
      var Uw = function(ww, Pw) {
        return null == ww ? void 0 : ww[Pw]
      }(ww, Pw);
      return xP(Uw) ? Uw : void 0
    }
    mP.prototype.clear = function() {
      this.__data__ = sP ? sP(null) : {}
    }, mP.prototype.delete = function(ww) {
      return this.has(ww) && delete this.__data__[ww]
    }, mP.prototype.get = function(ww) {
      var Pw = this.__data__;
      if (sP) {
        var Uw = Pw[ww];
        return Uw === Fw ? void 0 : Uw
      }
      return UP.call(Pw, ww) ? Pw[ww] : void 0
    }, mP.prototype.has = function(ww) {
      var Pw = this.__data__;
      return sP ? void 0 !== Pw[ww] : UP.call(Pw, ww)
    }, mP.prototype.set = function(ww, Pw) {
      return this.__data__[ww] = sP && void 0 === Pw ? Fw : Pw, this
    }, fP.prototype.clear = function() {
      this.__data__ = []
    }, fP.prototype.delete = function(ww) {
      var Pw = this.__data__,
        Uw = iP(Pw, ww);
      return !(Uw < 0) && (Uw == Pw.length - 1 ? Pw.pop() : tP.call(Pw, Uw, 1), !0)
    }, fP.prototype.get = function(ww) {
      var Pw = this.__data__,
        Uw = iP(Pw, ww);
      return Uw < 0 ? void 0 : Pw[Uw][1]
    }, fP.prototype.has = function(ww) {
      return iP(this.__data__, ww) > -1
    }, fP.prototype.set = function(ww, Pw) {
      var Uw = this.__data__,
        Fw = iP(Uw, ww);
      return Fw < 0 ? Uw.push([ww, Pw]) : Uw[Fw][1] = Pw, this
    }, BP.prototype.clear = function() {
      this.__data__ = {
        hash: new mP,
        map: new(ZP || fP),
        string: new mP
      }
    }, BP.prototype.delete = function(ww) {
      return CP(this, ww).delete(ww)
    }, BP.prototype.get = function(ww) {
      return CP(this, ww).get(ww)
    }, BP.prototype.has = function(ww) {
      return CP(this, ww).has(ww)
    }, BP.prototype.set = function(ww, Pw) {
      return CP(this, ww).set(ww, Pw), this
    }, zP.prototype.clear = function() {
      this.__data__ = new fP
    }, zP.prototype.delete = function(ww) {
      return this.__data__.delete(ww)
    }, zP.prototype.get = function(ww) {
      return this.__data__.get(ww)
    }, zP.prototype.has = function(ww) {
      return this.__data__.has(ww)
    }, zP.prototype.set = function(ww, Pw) {
      var Uw = this.__data__;
      if (Uw instanceof fP) {
        var Fw = Uw.__data__;
        if (!ZP || Fw.length < 199) return Fw.push([ww, Pw]), this;
        Uw = this.__data__ = new BP(Fw)
      }
      return Uw.set(ww, Pw), this
    };
    var RP = eP ? Vw(eP, Object) : function() {
        return []
      },
      OP = function(ww) {
        return FP.call(ww)
      };

    function cP(ww, Pw) {
      return !!(Pw = null == Pw ? Dw : Pw) && ("number" == typeof ww || Yw.test(ww)) && ww > -1 && ww % 1 == 0 && ww < Pw
    }

    function TP(ww) {
      var Pw = ww && ww.constructor;
      return ww === ("function" == typeof Pw && Pw.prototype || Nw)
    }

    function JP(ww) {
      if (null != ww) {
        try {
          return PP.call(ww)
        } catch (Pw) {}
        try {
          return ww + ""
        } catch (Pw) {}
      }
      return ""
    }

    function VP(ww, Pw) {
      return ww === Pw || ww !== ww && Pw !== Pw
    }(EP && OP(new EP(new ArrayBuffer(1))) != sw || ZP && OP(new ZP) != Kw || gP && OP(gP.resolve()) != Qw || WP && OP(new WP) != Ew || nP && OP(new nP) != Ww) && (OP = function(ww) {
      var Pw = FP.call(ww),
        Uw = Pw == ew ? ww.constructor : void 0,
        Fw = Uw ? JP(Uw) : void 0;
      if (Fw) switch (Fw) {
        case aP:
          return sw;
        case AP:
          return Kw;
        case lP:
          return Qw;
        case dP:
          return Ew;
        case HP:
          return Ww
      }
      return Pw
    });
    var rP = Array.isArray;

    function IP(ww) {
      return null != ww && function(ww) {
        return "number" == typeof ww && ww > -1 && ww % 1 == 0 && ww <= Dw
      }(ww.length) && !NP(ww)
    }
    var XP = QP || function() {
      return !1
    };

    function NP(ww) {
      var Pw = bP(ww) ? FP.call(ww) : "";
      return Pw == ow || Pw == Lw
    }

    function bP(ww) {
      var Pw = typeof ww;
      return !!ww && ("object" == Pw || "function" == Pw)
    }

    function wU(ww) {
      return IP(ww) ? YP(ww) : function(ww) {
        if (!TP(ww)) return hP(ww);
        var Pw = [];
        for (var Uw in Object(ww)) UP.call(ww, Uw) && "constructor" != Uw && Pw.push(Uw);
        return Pw
      }(ww)
    }
    ww.exports = function(ww) {
      return kP(ww, !0, !0)
    }
  },
  45330: (ww, Pw, Uw) => {
    var Fw = Uw(45332),
      Dw = Uw(45336),
      uw = "undefined" !== typeof Float64Array;

    function jw(ww, Pw) {
      return ww[0] - Pw[0]
    }

    function pw() {
      var ww, Pw = this.stride,
        Uw = new Array(Pw.length);
      for (ww = 0; ww < Uw.length; ++ww) Uw[ww] = [Math.abs(Pw[ww]), ww];
      Uw.sort(jw);
      var Fw = new Array(Uw.length);
      for (ww = 0; ww < Fw.length; ++ww) Fw[ww] = Uw[ww][1];
      return Fw
    }

    function ow(ww, Pw) {
      var Uw = ["View", Pw, "d", ww].join("");
      Pw < 0 && (Uw = "View_Nil" + ww);
      var Dw = "generic" === ww;
      if (-1 === Pw) {
        var uw = "function " + Uw + "(a){this.data=a;};var proto=" + Uw + ".prototype;proto.dtype='" + ww + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + Uw + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + Uw + "(a){return new " + Uw + "(a);}";
        return new Function(uw)()
      }
      if (0 === Pw) {
        uw = "function " + Uw + "(a,d) {this.data = a;this.offset = d};var proto=" + Uw + ".prototype;proto.dtype='" + ww + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + Uw + "_copy() {return new " + Uw + "(this.data,this.offset)};proto.pick=function " + Uw + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + Uw + "_get(){return " + (Dw ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + Uw + "_set(v){return " + (Dw ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + Uw + "(a,b,c,d){return new " + Uw + "(a,d)}";
        return new Function("TrivialArray", uw)(Lw[ww][0])
      }
      uw = ["'use strict'"];
      var jw = Fw(Pw),
        ow = jw.map((function(ww) {
          return "i" + ww
        })),
        Kw = "this.offset+" + jw.map((function(ww) {
          return "this.stride[" + ww + "]*i" + ww
        })).join("+"),
        tw = jw.map((function(ww) {
          return "b" + ww
        })).join(","),
        ew = jw.map((function(ww) {
          return "c" + ww
        })).join(",");
      uw.push("function " + Uw + "(a," + tw + "," + ew + ",d){this.data=a", "this.shape=[" + tw + "]", "this.stride=[" + ew + "]", "this.offset=d|0}", "var proto=" + Uw + ".prototype", "proto.dtype='" + ww + "'", "proto.dimension=" + Pw), uw.push("Object.defineProperty(proto,'size',{get:function " + Uw + "_size(){return " + jw.map((function(ww) {
        return "this.shape[" + ww + "]"
      })).join("*"), "}})"), 1 === Pw ? uw.push("proto.order=[0]") : (uw.push("Object.defineProperty(proto,'order',{get:"), Pw < 4 ? (uw.push("function " + Uw + "_order(){"), 2 === Pw ? uw.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === Pw && uw.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : uw.push("ORDER})")), uw.push("proto.set=function " + Uw + "_set(" + ow.join(",") + ",v){"), Dw ? uw.push("return this.data.set(" + Kw + ",v)}") : uw.push("return this.data[" + Kw + "]=v}"), uw.push("proto.get=function " + Uw + "_get(" + ow.join(",") + "){"), Dw ? uw.push("return this.data.get(" + Kw + ")}") : uw.push("return this.data[" + Kw + "]}"), uw.push("proto.index=function " + Uw + "_index(", ow.join(), "){return " + Kw + "}"), uw.push("proto.hi=function " + Uw + "_hi(" + ow.join(",") + "){return new " + Uw + "(this.data," + jw.map((function(ww) {
        return ["(typeof i", ww, "!=='number'||i", ww, "<0)?this.shape[", ww, "]:i", ww, "|0"].join("")
      })).join(",") + "," + jw.map((function(ww) {
        return "this.stride[" + ww + "]"
      })).join(",") + ",this.offset)}");
      var Qw = jw.map((function(ww) {
          return "a" + ww + "=this.shape[" + ww + "]"
        })),
        hw = jw.map((function(ww) {
          return "c" + ww + "=this.stride[" + ww + "]"
        }));
      uw.push("proto.lo=function " + Uw + "_lo(" + ow.join(",") + "){var b=this.offset,d=0," + Qw.join(",") + "," + hw.join(","));
      for (var Ew = 0; Ew < Pw; ++Ew) uw.push("if(typeof i" + Ew + "==='number'&&i" + Ew + ">=0){d=i" + Ew + "|0;b+=c" + Ew + "*d;a" + Ew + "-=d}");
      uw.push("return new " + Uw + "(this.data," + jw.map((function(ww) {
        return "a" + ww
      })).join(",") + "," + jw.map((function(ww) {
        return "c" + ww
      })).join(",") + ",b)}"), uw.push("proto.step=function " + Uw + "_step(" + ow.join(",") + "){var " + jw.map((function(ww) {
        return "a" + ww + "=this.shape[" + ww + "]"
      })).join(",") + "," + jw.map((function(ww) {
        return "b" + ww + "=this.stride[" + ww + "]"
      })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
      for (Ew = 0; Ew < Pw; ++Ew) uw.push("if(typeof i" + Ew + "==='number'){d=i" + Ew + "|0;if(d<0){c+=b" + Ew + "*(a" + Ew + "-1);a" + Ew + "=ceil(-a" + Ew + "/d)}else{a" + Ew + "=ceil(a" + Ew + "/d)}b" + Ew + "*=d}");
      uw.push("return new " + Uw + "(this.data," + jw.map((function(ww) {
        return "a" + ww
      })).join(",") + "," + jw.map((function(ww) {
        return "b" + ww
      })).join(",") + ",c)}");
      var Zw = new Array(Pw),
        gw = new Array(Pw);
      for (Ew = 0; Ew < Pw; ++Ew) Zw[Ew] = "a[i" + Ew + "]", gw[Ew] = "b[i" + Ew + "]";
      uw.push("proto.transpose=function " + Uw + "_transpose(" + ow + "){" + ow.map((function(ww, Pw) {
        return ww + "=(" + ww + "===undefined?" + Pw + ":" + ww + "|0)"
      })).join(";"), "var a=this.shape,b=this.stride;return new " + Uw + "(this.data," + Zw.join(",") + "," + gw.join(",") + ",this.offset)}"), uw.push("proto.pick=function " + Uw + "_pick(" + ow + "){var a=[],b=[],c=this.offset");
      for (Ew = 0; Ew < Pw; ++Ew) uw.push("if(typeof i" + Ew + "==='number'&&i" + Ew + ">=0){c=(c+this.stride[" + Ew + "]*i" + Ew + ")|0}else{a.push(this.shape[" + Ew + "]);b.push(this.stride[" + Ew + "])}");
      return uw.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), uw.push("return function construct_" + Uw + "(data,shape,stride,offset){return new " + Uw + "(data," + jw.map((function(ww) {
        return "shape[" + ww + "]"
      })).join(",") + "," + jw.map((function(ww) {
        return "stride[" + ww + "]"
      })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", uw.join("\n"))(Lw[ww], pw)
    }
    var Lw = {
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
    ww.exports = function(ww, Pw, Uw, Fw) {
      if (void 0 === ww) return (0, Lw.array[0])([]);
      "number" === typeof ww && (ww = [ww]), void 0 === Pw && (Pw = [ww.length]);
      var jw = Pw.length;
      if (void 0 === Uw) {
        Uw = new Array(jw);
        for (var pw = jw - 1, Kw = 1; pw >= 0; --pw) Uw[pw] = Kw, Kw *= Pw[pw]
      }
      if (void 0 === Fw) {
        Fw = 0;
        for (pw = 0; pw < jw; ++pw) Uw[pw] < 0 && (Fw -= (Pw[pw] - 1) * Uw[pw])
      }
      for (var tw = function(ww) {
          if (Dw(ww)) return "buffer";
          if (uw) switch (Object.prototype.toString.call(ww)) {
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
          return Array.isArray(ww) ? "array" : "generic"
        }(ww), ew = Lw[tw]; ew.length <= jw + 1;) ew.push(ow(tw, ew.length - 1));
      return (0, ew[jw + 1])(ww, Pw, Uw, Fw)
    }
  },
  45543: ww => {
    function Pw(ww, Pw, Uw) {
      for (var Fw = ww.length, Dw = -1 / 0, uw = 1 / 0, jw = 0; jw < Fw; jw++) {
        var pw = (Uw[0][jw] - ww[jw]) / Pw[jw],
          ow = (Uw[1][jw] - ww[jw]) / Pw[jw];
        if (pw > ow) {
          var Lw = pw;
          pw = ow, ow = Lw
        }
        if (ow < Dw || pw > uw) return 1 / 0;
        pw > Dw && (Dw = pw), ow < uw && (uw = ow)
      }
      return Dw > uw ? 1 / 0 : Dw
    }
    ww.exports = function(ww, Uw, Fw, Dw) {
      var uw = Pw(Uw, Fw, Dw);
      if (uw === 1 / 0) ww = null;
      else {
        ww = ww || [];
        for (var jw = 0; jw < Uw.length; jw++) ww[jw] = Uw[jw] + Fw[jw] * uw
      }
      return ww
    }, ww.exports.distance = Pw
  },
  42870: (ww, Pw, Uw) => {
    var Fw = Uw(42874);

    function Dw(ww) {
      for (var Pw, Uw, Dw = 0, uw = ww.length, jw = 0; jw < ww.length;) {
        for (Pw = ww[jw], Uw = 0; jw < uw && ww[jw] === Pw;) ++jw, ++Uw;
        Dw += Fw.log2(Uw) / 7 | 0, Dw += Fw.log2(Pw >>> 0) / 7 | 0, Dw += 2
      }
      return Dw
    }
    Pw.size = Dw, Pw.encode = function(ww, Pw) {
      Pw || (Pw = new Uint8Array(Dw(ww)));
      for (var Uw, Fw, uw = 0, jw = Pw.length, pw = 0; pw < ww.length;) {
        for (Uw = ww[pw], Fw = 0; pw < ww.length && ww[pw] === Uw;) ++pw, ++Fw;
        for (; uw < jw && Fw >= 128;) Pw[uw++] = 128 + (127 & Fw), Fw >>>= 7;
        if (uw >= jw) throw new Error("RLE buffer overflow");
        for (Pw[uw++] = Fw, Uw >>>= 0; uw < jw && Uw >= 128;) Pw[uw++] = 128 + (127 & Uw), Uw >>>= 7;
        if (uw >= jw) throw new Error("RLE buffer overflow");
        Pw[uw++] = Uw
      }
      return Pw
    }, Pw.decode = function(ww, Pw) {
      for (var Uw, Fw, Dw, uw, jw = Pw.length, pw = ww.length, ow = 0, Lw = 0; Lw < pw;) {
        for (Uw = 0, Fw = 0; Lw < pw && ww[Lw] >= 128;) Uw += (127 & ww[Lw++]) << Fw, Fw += 7;
        if (Uw += ww[Lw++] << Fw, Lw >= pw) throw new Error("RLE buffer underrun");
        if (ow + Uw > jw) throw new Error("Chunk buffer overflow");
        for (Dw = 0, Fw = 0; Lw < pw && ww[Lw] >= 128;) Dw += (127 & ww[Lw++]) << Fw, Fw += 7;
        if (Lw >= pw) throw new Error("RLE buffer underrun");
        for (Dw += ww[Lw++] << Fw, uw = 0; uw < Uw; ++uw) Pw[ow++] = Dw
      }
      return Pw
    }
  },
  42874: (ww, Pw) => {
    function Uw(ww) {
      var Pw = 32;
      return (ww &= -ww) && Pw--, 65535 & ww && (Pw -= 16), 16711935 & ww && (Pw -= 8), 252645135 & ww && (Pw -= 4), 858993459 & ww && (Pw -= 2), 1431655765 & ww && (Pw -= 1), Pw
    }
    Pw.INT_BITS = 32, Pw.INT_MAX = 2147483647, Pw.INT_MIN = -1 << 31, Pw.sign = function(ww) {
      return (ww > 0) - (ww < 0)
    }, Pw.abs = function(ww) {
      var Pw = ww >> 31;
      return (ww ^ Pw) - Pw
    }, Pw.min = function(ww, Pw) {
      return Pw ^ (ww ^ Pw) & -(ww < Pw)
    }, Pw.max = function(ww, Pw) {
      return ww ^ (ww ^ Pw) & -(ww < Pw)
    }, Pw.isPow2 = function(ww) {
      return !(ww & ww - 1) && !!ww
    }, Pw.log2 = function(ww) {
      var Pw, Uw;
      return Pw = (ww > 65535) << 4, Pw |= Uw = ((ww >>>= Pw) > 255) << 3, Pw |= Uw = ((ww >>>= Uw) > 15) << 2, (Pw |= Uw = ((ww >>>= Uw) > 3) << 1) | (ww >>>= Uw) >> 1
    }, Pw.log10 = function(ww) {
      return ww >= 1e9 ? 9 : ww >= 1e8 ? 8 : ww >= 1e7 ? 7 : ww >= 1e6 ? 6 : ww >= 1e5 ? 5 : ww >= 1e4 ? 4 : ww >= 1e3 ? 3 : ww >= 100 ? 2 : ww >= 10 ? 1 : 0
    }, Pw.popCount = function(ww) {
      return 16843009 * ((ww = (858993459 & (ww -= ww >>> 1 & 1431655765)) + (ww >>> 2 & 858993459)) + (ww >>> 4) & 252645135) >>> 24
    }, Pw.countTrailingZeros = Uw, Pw.nextPow2 = function(ww) {
      return ww += 0 === ww, --ww, ww |= ww >>> 1, ww |= ww >>> 2, ww |= ww >>> 4, ww |= ww >>> 8, (ww |= ww >>> 16) + 1
    }, Pw.prevPow2 = function(ww) {
      return ww |= ww >>> 1, ww |= ww >>> 2, ww |= ww >>> 4, ww |= ww >>> 8, (ww |= ww >>> 16) - (ww >>> 1)
    }, Pw.parity = function(ww) {
      return ww ^= ww >>> 16, ww ^= ww >>> 8, ww ^= ww >>> 4, 27030 >>> (ww &= 15) & 1
    };
    var Fw = new Array(256);
    ! function(ww) {
      for (var Pw = 0; Pw < 256; ++Pw) {
        var Uw = Pw,
          Fw = Pw,
          Dw = 7;
        for (Uw >>>= 1; Uw; Uw >>>= 1) Fw <<= 1, Fw |= 1 & Uw, --Dw;
        ww[Pw] = Fw << Dw & 255
      }
    }(Fw), Pw.reverse = function(ww) {
      return Fw[255 & ww] << 24 | Fw[ww >>> 8 & 255] << 16 | Fw[ww >>> 16 & 255] << 8 | Fw[ww >>> 24 & 255]
    }, Pw.interleave2 = function(ww, Pw) {
      return (ww = 1431655765 & ((ww = 858993459 & ((ww = 252645135 & ((ww = 16711935 & ((ww &= 65535) | ww << 8)) | ww << 4)) | ww << 2)) | ww << 1)) | (Pw = 1431655765 & ((Pw = 858993459 & ((Pw = 252645135 & ((Pw = 16711935 & ((Pw &= 65535) | Pw << 8)) | Pw << 4)) | Pw << 2)) | Pw << 1)) << 1
    }, Pw.deinterleave2 = function(ww, Pw) {
      return (ww = 65535 & ((ww = 16711935 & ((ww = 252645135 & ((ww = 858993459 & ((ww = ww >>> Pw & 1431655765) | ww >>> 1)) | ww >>> 2)) | ww >>> 4)) | ww >>> 16)) << 16 >> 16
    }, Pw.interleave3 = function(ww, Pw, Uw) {
      return ww = 1227133513 & ((ww = 3272356035 & ((ww = 251719695 & ((ww = 4278190335 & ((ww &= 1023) | ww << 16)) | ww << 8)) | ww << 4)) | ww << 2), (ww |= (Pw = 1227133513 & ((Pw = 3272356035 & ((Pw = 251719695 & ((Pw = 4278190335 & ((Pw &= 1023) | Pw << 16)) | Pw << 8)) | Pw << 4)) | Pw << 2)) << 1) | (Uw = 1227133513 & ((Uw = 3272356035 & ((Uw = 251719695 & ((Uw = 4278190335 & ((Uw &= 1023) | Uw << 16)) | Uw << 8)) | Uw << 4)) | Uw << 2)) << 2
    }, Pw.deinterleave3 = function(ww, Pw) {
      return (ww = 1023 & ((ww = 4278190335 & ((ww = 251719695 & ((ww = 3272356035 & ((ww = ww >>> Pw & 1227133513) | ww >>> 2)) | ww >>> 4)) | ww >>> 8)) | ww >>> 16)) << 22 >> 22
    }, Pw.nextCombination = function(ww) {
      var Pw = ww | ww - 1;
      return Pw + 1 | (~Pw & -~Pw) - 1 >>> Uw(ww) + 1
    }
  },
  44689: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Ew,
      i: () => ew,
      m: () => Qw,
      o: () => ow,
      p: () => tw,
      q: () => Kw,
      u: () => Lw
    });
    var Fw = Uw(43082),
      Dw = Uw(43146),
      uw = Uw(43094);
    class jw {
      constructor(ww, Pw, Uw) {
        this.name = ww, this.from = Pw, this.to = Uw
      }
      clone() {
        return new jw(this.name, this.from, this.to)
      }
    }
    var pw = Uw(43137);
    const ow = Object.freeze(new Fw.f(0, 0, 0, 0)),
      Lw = Object.freeze(Fw.o.Zero()),
      Kw = Object.freeze(Fw.n.Zero()),
      tw = Object.freeze(pw.b.Zero()),
      ew = Object.freeze(Dw.e.Black()),
      Qw = Object.freeze(new Dw.h(0, 0, 0, 0)),
      hw = {
        key: 0,
        repeatCount: 0,
        aU: 2
      };
    class Ew {
      static _PrepareAnimation(ww, Pw, Uw, uw, jw, ow, Lw, Kw) {
        let tw;
        if (!isNaN(parseFloat(jw)) && isFinite(jw) ? tw = Ew.ANIMATIONTYPE_FLOAT : jw instanceof Fw.f ? tw = Ew.ANIMATIONTYPE_QUATERNION : jw instanceof Fw.o ? tw = Ew.ANIMATIONTYPE_VECTOR3 : jw instanceof Fw.n ? tw = Ew.ANIMATIONTYPE_VECTOR2 : jw instanceof Dw.e ? tw = Ew.ANIMATIONTYPE_COLOR3 : jw instanceof Dw.h ? tw = Ew.ANIMATIONTYPE_COLOR4 : jw instanceof pw.b && (tw = Ew.ANIMATIONTYPE_SIZE), void 0 == tw) return null;
        const ew = new Ew(ww, Pw, Uw, tw, Lw),
          Qw = [{
            frame: 0,
            value: jw
          }, {
            frame: uw,
            value: ow
          }];
        return ew.setKeys(Qw), void 0 !== Kw && ew.setEasingFunction(Kw), ew
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const ww of this._runtimeAnimations)
          if (!ww.isStopped()) return !0;
        return !1
      }
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        this.name = ww, this.targetProperty = Pw, this.framePerSecond = Uw, this.dataType = Fw, this.aU = Dw, this.enableBlending = uw, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = Pw.split("."), this.dataType = Fw, this.aU = void 0 === Dw ? Ew.ANIMATIONLOOPMODE_CYCLE : Dw, this.uniqueId = Ew._UniqueIdGenerator++
      }
      toString(ww) {
        let Pw = "Name: " + this.name + ", property: " + this.targetProperty;
        if (Pw += ", datatype: " + ["Float", "FY", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], Pw += ", nKeys: " + (this._keys ? this._keys.length : "none"), Pw += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), ww) {
          Pw += ", Ranges: {";
          let ww = !0;
          for (const Uw in this._ranges) ww || (Pw += ", "), ww = !1, Pw += Uw;
          Pw += "}"
        }
        return Pw
      }
      addEvent(ww) {
        this._events.push(ww), this._events.sort(((ww, Pw) => ww.frame - Pw.frame))
      }
      removeEvents(ww) {
        for (let Pw = 0; Pw < this._events.length; Pw++) this._events[Pw].frame === ww && (this._events.splice(Pw, 1), Pw--)
      }
      getEvents() {
        return this._events
      }
      createRange(ww, Pw, Uw) {
        this._ranges[ww] || (this._ranges[ww] = new jw(ww, Pw, Uw))
      }
      deleteRange(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Uw = this._ranges[ww];
        if (Uw) {
          if (Pw) {
            const ww = Uw.from,
              Pw = Uw.to;
            for (let Uw = this._keys.length - 1; Uw >= 0; Uw--) this._keys[Uw].frame >= ww && this._keys[Uw].frame <= Pw && this._keys.splice(Uw, 1)
          }
          this._ranges[ww] = null
        }
      }
      getRange(ww) {
        return this._ranges[ww]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let ww = 0;
        for (let Pw = 0, Uw = this._keys.length; Pw < Uw; Pw++) ww < this._keys[Pw].frame && (ww = this._keys[Pw].frame);
        return ww
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(ww) {
        this._easingFunction = ww
      }
      floatInterpolateFunction(ww, Pw, Uw) {
        return (0, uw.p)(ww, Pw, Uw)
      }
      floatInterpolateFunctionWithTangents(ww, Pw, Uw, Fw, Dw) {
        return (0, uw.i)(ww, Pw, Uw, Fw, Dw)
      }
      quaternionInterpolateFunction(ww, Pw, Uw) {
        return Fw.f.Slerp(ww, Pw, Uw)
      }
      quaternionInterpolateFunctionWithTangents(ww, Pw, Uw, Dw, uw) {
        return Fw.f.Hermite(ww, Pw, Uw, Dw, uw).normalize()
      }
      vector3InterpolateFunction(ww, Pw, Uw) {
        return Fw.o.Lerp(ww, Pw, Uw)
      }
      vector3InterpolateFunctionWithTangents(ww, Pw, Uw, Dw, uw) {
        return Fw.o.Hermite(ww, Pw, Uw, Dw, uw)
      }
      vector2InterpolateFunction(ww, Pw, Uw) {
        return Fw.n.Lerp(ww, Pw, Uw)
      }
      vector2InterpolateFunctionWithTangents(ww, Pw, Uw, Dw, uw) {
        return Fw.n.Hermite(ww, Pw, Uw, Dw, uw)
      }
      sizeInterpolateFunction(ww, Pw, Uw) {
        return pw.b.Lerp(ww, Pw, Uw)
      }
      color3InterpolateFunction(ww, Pw, Uw) {
        return Dw.e.Lerp(ww, Pw, Uw)
      }
      color3InterpolateFunctionWithTangents(ww, Pw, Uw, Fw, uw) {
        return Dw.e.Hermite(ww, Pw, Uw, Fw, uw)
      }
      color4InterpolateFunction(ww, Pw, Uw) {
        return Dw.h.Lerp(ww, Pw, Uw)
      }
      color4InterpolateFunctionWithTangents(ww, Pw, Uw, Fw, uw) {
        return Dw.h.Hermite(ww, Pw, Uw, Fw, uw)
      }
      _getKeyValue(ww) {
        return "function" === typeof ww ? ww() : ww
      }
      evaluate(ww) {
        return hw.key = 0, this._interpolate(ww, hw)
      }
      _interpolate(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (Pw.aU === Ew.ANIMATIONLOOPMODE_CONSTANT && Pw.repeatCount > 0) return Pw.highLimitValue.clone ? Pw.highLimitValue.clone() : Pw.highLimitValue;
        const Fw = this._keys;
        let Dw;
        if (this._coreAnimation) Dw = this._coreAnimation._key;
        else {
          const uw = Fw.length;
          for (Dw = Pw.key; Dw >= 0 && ww < Fw[Dw].frame;) --Dw;
          for (; Dw + 1 <= uw - 1 && ww >= Fw[Dw + 1].frame;) ++Dw;
          if (Pw.key = Dw, Dw < 0) return Uw ? void 0 : this._getKeyValue(Fw[0].value);
          if (Dw + 1 > uw - 1) return Uw ? void 0 : this._getKeyValue(Fw[uw - 1].value);
          this._key = Dw
        }
        const uw = Fw[Dw],
          jw = Fw[Dw + 1];
        if (Uw && (ww === uw.frame || ww === jw.frame)) return;
        const pw = this._getKeyValue(uw.value),
          hw = this._getKeyValue(jw.value);
        if (1 === uw.interpolation) return jw.frame > ww ? pw : hw;
        const Zw = void 0 !== uw.outTangent && void 0 !== jw.inTangent,
          gw = jw.frame - uw.frame;
        let Ww = (ww - uw.frame) / gw;
        const nw = uw.easingFunction || this.getEasingFunction();
        switch (nw && (Ww = nw.ease(Ww)), this.dataType) {
          case Ew.ANIMATIONTYPE_FLOAT: {
            const ww = Zw ? this.floatInterpolateFunctionWithTangents(pw, uw.outTangent * gw, hw, jw.inTangent * gw, Ww) : this.floatInterpolateFunction(pw, hw, Ww);
            switch (Pw.aU) {
              case Ew.ANIMATIONLOOPMODE_CYCLE:
              case Ew.ANIMATIONLOOPMODE_CONSTANT:
              case Ew.ANIMATIONLOOPMODE_YOYO:
                return ww;
              case Ew.ANIMATIONLOOPMODE_RELATIVE:
              case Ew.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (Pw.offsetValue ?? 0) * Pw.repeatCount + ww
            }
            break
          }
          case Ew.ANIMATIONTYPE_QUATERNION: {
            const ww = Zw ? this.quaternionInterpolateFunctionWithTangents(pw, uw.outTangent.scale(gw), hw, jw.inTangent.scale(gw), Ww) : this.quaternionInterpolateFunction(pw, hw, Ww);
            switch (Pw.aU) {
              case Ew.ANIMATIONLOOPMODE_CYCLE:
              case Ew.ANIMATIONLOOPMODE_CONSTANT:
              case Ew.ANIMATIONLOOPMODE_YOYO:
                return ww;
              case Ew.ANIMATIONLOOPMODE_RELATIVE:
              case Ew.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ww.addInPlace((Pw.offsetValue || ow).scale(Pw.repeatCount))
            }
            return ww
          }
          case Ew.ANIMATIONTYPE_VECTOR3: {
            const ww = Zw ? this.vector3InterpolateFunctionWithTangents(pw, uw.outTangent.scale(gw), hw, jw.inTangent.scale(gw), Ww) : this.vector3InterpolateFunction(pw, hw, Ww);
            switch (Pw.aU) {
              case Ew.ANIMATIONLOOPMODE_CYCLE:
              case Ew.ANIMATIONLOOPMODE_CONSTANT:
              case Ew.ANIMATIONLOOPMODE_YOYO:
                return ww;
              case Ew.ANIMATIONLOOPMODE_RELATIVE:
              case Ew.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ww.add((Pw.offsetValue || Lw).scale(Pw.repeatCount))
            }
            break
          }
          case Ew.ANIMATIONTYPE_VECTOR2: {
            const ww = Zw ? this.vector2InterpolateFunctionWithTangents(pw, uw.outTangent.scale(gw), hw, jw.inTangent.scale(gw), Ww) : this.vector2InterpolateFunction(pw, hw, Ww);
            switch (Pw.aU) {
              case Ew.ANIMATIONLOOPMODE_CYCLE:
              case Ew.ANIMATIONLOOPMODE_CONSTANT:
              case Ew.ANIMATIONLOOPMODE_YOYO:
                return ww;
              case Ew.ANIMATIONLOOPMODE_RELATIVE:
              case Ew.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ww.add((Pw.offsetValue || Kw).scale(Pw.repeatCount))
            }
            break
          }
          case Ew.ANIMATIONTYPE_SIZE:
            switch (Pw.aU) {
              case Ew.ANIMATIONLOOPMODE_CYCLE:
              case Ew.ANIMATIONLOOPMODE_CONSTANT:
              case Ew.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(pw, hw, Ww);
              case Ew.ANIMATIONLOOPMODE_RELATIVE:
              case Ew.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(pw, hw, Ww).add((Pw.offsetValue || tw).scale(Pw.repeatCount))
            }
            break;
          case Ew.ANIMATIONTYPE_COLOR3: {
            const ww = Zw ? this.color3InterpolateFunctionWithTangents(pw, uw.outTangent.scale(gw), hw, jw.inTangent.scale(gw), Ww) : this.color3InterpolateFunction(pw, hw, Ww);
            switch (Pw.aU) {
              case Ew.ANIMATIONLOOPMODE_CYCLE:
              case Ew.ANIMATIONLOOPMODE_CONSTANT:
              case Ew.ANIMATIONLOOPMODE_YOYO:
                return ww;
              case Ew.ANIMATIONLOOPMODE_RELATIVE:
              case Ew.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ww.add((Pw.offsetValue || ew).scale(Pw.repeatCount))
            }
            break
          }
          case Ew.ANIMATIONTYPE_COLOR4: {
            const ww = Zw ? this.color4InterpolateFunctionWithTangents(pw, uw.outTangent.scale(gw), hw, jw.inTangent.scale(gw), Ww) : this.color4InterpolateFunction(pw, hw, Ww);
            switch (Pw.aU) {
              case Ew.ANIMATIONLOOPMODE_CYCLE:
              case Ew.ANIMATIONLOOPMODE_CONSTANT:
              case Ew.ANIMATIONLOOPMODE_YOYO:
                return ww;
              case Ew.ANIMATIONLOOPMODE_RELATIVE:
              case Ew.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ww.add((Pw.offsetValue || Qw).scale(Pw.repeatCount))
            }
            break
          }
          case Ew.ANIMATIONTYPE_MATRIX:
            switch (Pw.aU) {
              case Ew.ANIMATIONLOOPMODE_CYCLE:
              case Ew.ANIMATIONLOOPMODE_CONSTANT:
              case Ew.ANIMATIONLOOPMODE_YOYO:
                return Ew.AllowMatricesInterpolation ? this.matrixInterpolateFunction(pw, hw, Ww, Pw.workValue) : pw;
              case Ew.ANIMATIONLOOPMODE_RELATIVE:
              case Ew.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return pw
            }
        }
        return 0
      }
      matrixInterpolateFunction(ww, Pw, Uw, Dw) {
        return Ew.AllowMatrixDecomposeForInterpolation ? Dw ? (Fw.d.DecomposeLerpToRef(ww, Pw, Uw, Dw), Dw) : Fw.d.DecomposeLerp(ww, Pw, Uw) : Dw ? (Fw.d.LerpToRef(ww, Pw, Uw, Dw), Dw) : Fw.d.Lerp(ww, Pw, Uw)
      }
      clone() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pw = new Ew(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.aU);
        if (Pw.enableBlending = this.enableBlending, Pw.blendingSpeed = this.blendingSpeed, this._keys && Pw.setKeys(this._keys, !1, ww), this._ranges) {
          Pw._ranges = {};
          for (const ww in this._ranges) {
            const Uw = this._ranges[ww];
            Uw && (Pw._ranges[ww] = Uw.clone())
          }
        }
        return Pw
      }
      setKeys(ww) {
        let Pw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = ww;
        else if (this._keys = ww.slice(0), Pw)
          for (let Uw = 0; Uw < this._keys.length; Uw++) {
            const ww = this._keys[Uw];
            this._keys[Uw] = {
              frame: ww.frame,
              value: ww.value.clone ? ww.value.clone() : ww.value,
              inTangent: ww.inTangent && ww.inTangent.clone ? ww.inTangent.clone() : ww.inTangent,
              outTangent: ww.outTangent && ww.outTangent.clone ? ww.outTangent.clone() : ww.outTangent,
              interpolation: ww.interpolation,
              lockedTangent: ww.lockedTangent,
              easingFunction: ww.easingFunction
            }
          }
      }
      createKeyForFrame(ww) {
        hw.key = 0;
        const Pw = this._interpolate(ww, hw, !0);
        if (!Pw) return this._keys[hw.key].frame === ww ? hw.key : hw.key + 1;
        const Uw = {
          frame: ww,
          value: Pw.clone ? Pw.clone() : Pw
        };
        return this._keys.splice(hw.key + 1, 0, Uw), hw.key + 1
      }
      serialize() {
        const ww = {};
        ww.name = this.name, ww.property = this.targetProperty, ww.framePerSecond = this.framePerSecond, ww.dataType = this.dataType, ww.loopBehavior = this.aU, ww.enableBlending = this.enableBlending, ww.blendingSpeed = this.blendingSpeed;
        const Pw = this.dataType;
        ww.keys = [];
        const Uw = this.getKeys();
        for (let Fw = 0; Fw < Uw.length; Fw++) {
          const Dw = Uw[Fw],
            uw = {};
          switch (uw.frame = Dw.frame, Pw) {
            case Ew.ANIMATIONTYPE_FLOAT:
              uw.values = [Dw.value], void 0 !== Dw.inTangent && uw.values.push(Dw.inTangent), void 0 !== Dw.outTangent && (void 0 === Dw.inTangent && uw.values.push(void 0), uw.values.push(Dw.outTangent)), void 0 !== Dw.interpolation && (void 0 === Dw.inTangent && uw.values.push(void 0), void 0 === Dw.outTangent && uw.values.push(void 0), uw.values.push(Dw.interpolation));
              break;
            case Ew.ANIMATIONTYPE_QUATERNION:
            case Ew.ANIMATIONTYPE_MATRIX:
            case Ew.ANIMATIONTYPE_VECTOR3:
            case Ew.ANIMATIONTYPE_COLOR3:
            case Ew.ANIMATIONTYPE_COLOR4:
              uw.values = Dw.value.sUw(), void 0 != Dw.inTangent && uw.values.push(Dw.inTangent.sUw()), void 0 != Dw.outTangent && (void 0 === Dw.inTangent && uw.values.push(void 0), uw.values.push(Dw.outTangent.sUw())), void 0 !== Dw.interpolation && (void 0 === Dw.inTangent && uw.values.push(void 0), void 0 === Dw.outTangent && uw.values.push(void 0), uw.values.push(Dw.interpolation))
          }
          ww.keys.push(uw)
        }
        ww.Le = [];
        for (const Fw in this._ranges) {
          const Pw = this._ranges[Fw];
          if (!Pw) continue;
          const Uw = {};
          Uw.name = Fw, Uw.from = Pw.from, Uw.to = Pw.to, ww.Le.push(Uw)
        }
        return ww
      }
      static _UniversalLerp(ww, Pw, Uw) {
        const Fw = ww.constructor;
        return Fw.Lerp ? Fw.Lerp(ww, Pw, Uw) : Fw.Slerp ? Fw.Slerp(ww, Pw, Uw) : ww.toFixed ? ww * (1 - Uw) + Uw * Pw : Pw
      }
    }
    Ew._UniqueIdGenerator = 0, Ew.AllowMatricesInterpolation = !1, Ew.AllowMatrixDecomposeForInterpolation = !0, Ew.InheritOriginalValueFromActiveAnimations = !1, Ew.SnippetUrl = "https://snippet.babylonjs.com", Ew.ANIMATIONTYPE_FLOAT = 0, Ew.ANIMATIONTYPE_VECTOR3 = 1, Ew.ANIMATIONTYPE_QUATERNION = 2, Ew.ANIMATIONTYPE_MATRIX = 3, Ew.ANIMATIONTYPE_COLOR3 = 4, Ew.ANIMATIONTYPE_COLOR4 = 7, Ew.ANIMATIONTYPE_VECTOR2 = 5, Ew.ANIMATIONTYPE_SIZE = 6, Ew.ANIMATIONLOOPMODE_RELATIVE = 0, Ew.ANIMATIONLOOPMODE_CYCLE = 1, Ew.ANIMATIONLOOPMODE_CONSTANT = 2, Ew.ANIMATIONLOOPMODE_YOYO = 4, Ew.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5
  },
  45638: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw.d,
      c: () => Fw.l
    });
    var Fw = Uw(43259);
    (0, Fw.f)()
  },
  44686: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => yw
    });
    var Fw, Dw = Uw(43112),
      uw = Uw(43117),
      jw = Uw(42913),
      pw = Uw(43082),
      ow = Uw(43094),
      Lw = Uw(43349),
      Kw = Uw(43517),
      tw = Uw(43288),
      ew = Uw(42997),
      Qw = Uw(43085);
    class hw {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(ww) {
        this._zoomStopsAnimation = ww
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(ww) {
        this._idleRotationSpeed = ww
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(ww) {
        this._idleRotationWaitTime = ww
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(ww) {
        this._idleRotationSpinupTime = ww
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
      attach(ww) {
        this._attachedCamera = ww;
        const Pw = this._attachedCamera.K4();
        this._onPrePointerObservableObserver = Pw.onPrePointerObservable.add((ww => {
          ww.type !== tw.d.POINTERDOWN ? ww.type === tw.d.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = ww.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const ww = ew.c.Now;
          let Pw = 0;
          null != this._lastFrameTime && (Pw = ww - this._lastFrameTime), this._lastFrameTime = ww, this._applyUserInteraction();
          const Uw = ww - this._lastInteractionTime - this._idleRotationWaitTime,
            Fw = Math.max(Math.min(Uw / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * Fw, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Pw / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ww = this._attachedCamera.K4();
        this._onPrePointerObservableObserver && ww.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(ww) {
        this._lastInteractionTime = ww ?? ew.c.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < Qw.b
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let ww = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (ww = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? ww : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = ew.c.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }! function(ww) {
      ww[ww.CW = 0] = "CW", ww[ww.CCW = 1] = "CCW"
    }(Fw || (Fw = {}));
    class Ew {
      constructor() {
        this._easingMode = Ew.EASINGMODE_EASEIN
      }
      setEasingMode(ww) {
        const Pw = Math.min(Math.max(ww, 0), 2);
        this._easingMode = Pw
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(ww) {
        throw new Error("You must implement this method")
      }
      ease(ww) {
        switch (this._easingMode) {
          case Ew.EASINGMODE_EASEIN:
            return this.easeInCore(ww);
          case Ew.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - ww)
        }
        return ww >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - ww))) + .5 : .5 * this.easeInCore(2 * ww)
      }
    }
    Ew.EASINGMODE_EASEIN = 0, Ew.EASINGMODE_EASEOUT = 1, Ew.EASINGMODE_EASEINOUT = 2;
    var Zw = Uw(44689);
    class gw {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(ww) {
        if (this._autoTransitionRange === ww) return;
        this._autoTransitionRange = ww;
        const Pw = this._attachedCamera;
        Pw && (ww ? this._onMeshTargetChangedObserver = Pw.onMeshTargetChangedObservable.add((ww => {
          if (ww && (ww.computeWorldMatrix(!0), ww.W4)) {
            const Pw = ww.W4().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * Pw, this.upperRadiusTransitionRange = .05 * Pw
          }
        })) : this._onMeshTargetChangedObserver && Pw.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(ww) {
        this._attachedCamera = ww, this._onAfterCheckInputsObserver = ww.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(ww) {
        return !!this._attachedCamera && (this._attachedCamera.radius === ww && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(ww) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (gw.EasingFunction.setEasingMode(gw.EasingMode), this._radiusBounceTransition = Zw.e.CreateAnimation("radius", Zw.e.ANIMATIONTYPE_FLOAT, 60, gw.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const Pw = Zw.e.TransitionTo("radius", this._attachedCamera.radius + ww, this._attachedCamera, this._attachedCamera.K4(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        Pw && this._animatables.push(Pw)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    gw.EasingFunction = new class extends Ew {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = ww
      }
      easeInCore(ww) {
        const Pw = Math.max(0, this.amplitude);
        return Math.pow(ww, 3) - ww * Pw * Math.sin(3.141592653589793 * ww)
      }
    }(.3), gw.EasingMode = Ew.EASINGMODE_EASEOUT;
    class Ww {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new jw.c, this._mode = Ww.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(ww) {
        this._mode = ww
      }
      get mode() {
        return this._mode
      }
      set radiusScale(ww) {
        this._radiusScale = ww
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(ww) {
        this._positionScale = ww
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(ww) {
        this._defaultElevation = ww
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(ww) {
        this._elevationReturnTime = ww
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(ww) {
        this._elevationReturnWaitTime = ww
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(ww) {
        this._zoomStopsAnimation = ww
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(ww) {
        this._framingTime = ww
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(ww) {
        this._attachedCamera = ww;
        const Pw = this._attachedCamera.K4();
        Ww.EasingFunction.setEasingMode(Ww.EasingMode), this._onPrePointerObservableObserver = Pw.onPrePointerObservable.add((ww => {
          ww.type !== tw.d.POINTERDOWN ? ww.type === tw.d.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = ww.onMeshTargetChangedObservable.add((ww => {
          ww && ww.W4 && this.zoomOnMesh(ww, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = ww.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ww = this._attachedCamera.K4();
        this._onPrePointerObservableObserver && ww.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ww.computeWorldMatrix(!0);
        const Fw = ww.W4().boundingBox;
        this.zoomOnBoundingInfo(Fw.minimumWorld, Fw.maximumWorld, Pw, Uw)
      }
      zoomOnMeshHierarchy(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ww.computeWorldMatrix(!0);
        const Fw = ww.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(Fw.min, Fw.max, Pw, Uw)
      }
      zoomOnMeshesHierarchy(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Fw = new pw.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          Dw = new pw.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let uw = 0; uw < ww.length; uw++) {
          const Pw = ww[uw].getHierarchyBoundingVectors(!0);
          pw.o.CheckExtends(Pw.min, Fw, Dw), pw.o.CheckExtends(Pw.max, Fw, Dw)
        }
        this.zoomOnBoundingInfo(Fw, Dw, Pw, Uw)
      }
      zoomOnBoundingInfo(ww, Pw) {
        let Uw, Fw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const uw = ww.y,
          jw = uw + (Pw.y - uw) * this._positionScale,
          ow = Pw.subtract(ww).scale(.5);
        if (!isFinite(jw)) return !1;
        if (Fw) Uw = new pw.o(0, jw, 0);
        else {
          const Pw = ww.add(ow);
          Uw = new pw.o(Pw.x, jw, Pw.z)
        }
        this._vectorTransition || (this._vectorTransition = Zw.e.CreateAnimation("target", Zw.e.ANIMATIONTYPE_VECTOR3, 60, Ww.EasingFunction)), this._betaIsAnimating = !0;
        let Lw = Zw.e.TransitionTo("target", Uw, this._attachedCamera, this._attachedCamera.K4(), 60, this._vectorTransition, this._framingTime);
        Lw && this._animatables.push(Lw);
        let Kw = 0;
        if (this._mode === Ww.FitFrustumSidesMode) {
          const Uw = this._calculateLowerRadiusFromModelBoundingSphere(ww, Pw);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = ow.length() + this._attachedCamera.minZ), Kw = Uw
        } else this._mode === Ww.IgnoreBoundsSizeMode && (Kw = this._calculateLowerRadiusFromModelBoundingSphere(ww, Pw), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const Uw = Pw.subtract(ww).length();
          this._attachedCamera.panningSensibility = 5e3 / Uw, this._attachedCamera.wheelPrecision = 100 / Kw
        }
        return this._radiusTransition || (this._radiusTransition = Zw.e.CreateAnimation("radius", Zw.e.ANIMATIONTYPE_FLOAT, 60, Ww.EasingFunction)), Lw = Zw.e.TransitionTo("radius", Kw, this._attachedCamera, this._attachedCamera.K4(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), Dw && Dw(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), Lw && this._animatables.push(Lw), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(ww, Pw) {
        const Uw = this._attachedCamera;
        if (!Uw) return 0;
        let Fw = Uw._calculateLowerRadiusFromModelBoundingSphere(ww, Pw, this._radiusScale);
        return Uw.lowerRadiusLimit && this._mode === Ww.IgnoreBoundsSizeMode && (Fw = Fw < Uw.lowerRadiusLimit ? Uw.lowerRadiusLimit : Fw), Uw.upperRadiusLimit && (Fw = Fw > Uw.upperRadiusLimit ? Uw.upperRadiusLimit : Fw), Fw
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const ww = ew.c.Now - this._lastInteractionTime,
          Pw = .5 * Math.PI - this._defaultElevation,
          Uw = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > Uw && ww >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = Zw.e.CreateAnimation("beta", Zw.e.ANIMATIONTYPE_FLOAT, 60, Ww.EasingFunction));
          const ww = Zw.e.TransitionTo("beta", Pw, this._attachedCamera, this._attachedCamera.K4(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          ww && this._animatables.push(ww)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = ew.c.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    Ww.EasingFunction = new class extends Ew {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = ww
      }
      easeInCore(ww) {
        return this.exponent <= 0 ? ww : (Math.exp(this.exponent * ww) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, Ww.EasingMode = Ew.EASINGMODE_EASEINOUT, Ww.IgnoreBoundsSizeMode = 0, Ww.FitFrustumSidesMode = 1;
    var nw = Uw(43340),
      sw = Uw(43331),
      aw = Uw(43379),
      Aw = Uw(43206);
    let lw = (() => {
        var ww;
        let Pw, Uw = [],
          Fw = [];
        return ww = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, Dw.h)(this, Uw, [0, 1, 2]), this._pointerInput = (0, Dw.h)(this, Fw)
          }
          attachControl(ww) {
            ww = Aw.f.BackCompatCameraNoPreventDefault(arguments);
            const Pw = this.camera.jW(),
              Uw = Pw.getInputElement();
            let Fw = 0,
              Dw = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = uw => {
              const jw = uw.event,
                pw = "touch" === jw.pointerType;
              if (uw.type !== tw.d.POINTERMOVE && -1 === this.buttons.indexOf(jw.button)) return;
              const ow = jw.target;
              if (this._altKey = jw.altKey, this._ctrlKey = jw.ctrlKey, this._metaKey = jw.metaKey, this._shiftKey = jw.shiftKey, this._buttonsPressed = jw.buttons, Pw.isPointerLock) {
                const ww = jw.movementX,
                  Pw = jw.movementY;
                this.onTouch(null, ww, Pw), this._pointA = null, this._pointB = null
              } else {
                if (uw.type !== tw.d.POINTERDOWN && uw.type !== tw.d.POINTERDOUBLETAP && pw && this._pointA?.pointerId !== jw.pointerId && this._pointB?.pointerId !== jw.pointerId) return;
                if (uw.type !== tw.d.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !pw)
                  if (uw.type === tw.d.POINTERDOUBLETAP) this.onDoubleTap(jw.pointerType, jw);
                  else if (uw.type !== tw.d.POINTERUP || this._currentMousePointerIdDown !== jw.pointerId && !pw) {
                  if (uw.type === tw.d.POINTERMOVE)
                    if (ww || jw.preventDefault(), this._pointA && null === this._pointB) {
                      const ww = jw.clientX - this._pointA.x,
                        Pw = jw.clientY - this._pointA.y;
                      this._pointA.x = jw.clientX, this._pointA.y = jw.clientY, this.onTouch(this._pointA, ww, Pw)
                    } else if (this._pointA && this._pointB) {
                    const ww = this._pointA.pointerId === jw.pointerId ? this._pointA : this._pointB;
                    ww.x = jw.clientX, ww.y = jw.clientY;
                    const Pw = this._pointA.x - this._pointB.x,
                      Uw = this._pointA.y - this._pointB.y,
                      pw = Pw * Pw + Uw * Uw,
                      ow = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: jw.pointerId,
                        type: uw.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, Fw, pw, Dw, ow), Dw = ow, Fw = pw
                  }
                } else {
                  try {
                    ow?.releasePointerCapture(jw.pointerId)
                  } catch (Lw) {}
                  pw || (this._pointB = null), Pw._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == jw.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == jw.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== Fw || Dw) && (this.onMultiTouch(this._pointA, this._pointB, Fw, 0, Dw, null), Fw = 0, Dw = null), this._currentMousePointerIdDown = -1, this.onButtonUp(jw), ww || jw.preventDefault()
                } else {
                  try {
                    ow?.setPointerCapture(jw.pointerId)
                  } catch (Lw) {}
                  if (null === this._pointA) this._pointA = {
                    x: jw.clientX,
                    y: jw.clientY,
                    pointerId: jw.pointerId,
                    type: jw.pointerType,
                    button: jw.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: jw.clientX,
                      y: jw.clientY,
                      pointerId: jw.pointerId,
                      type: jw.pointerType,
                      button: jw.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || pw || (this._currentMousePointerIdDown = jw.pointerId), this.onButtonDown(jw), ww || (jw.preventDefault(), Uw && Uw.focus())
                }
              }
            }, this._observer = this.camera.K4()._inputManager._addCameraPointerObserver(this._pointerInput, tw.d.POINTERDOWN | tw.d.POINTERUP | tw.d.POINTERMOVE | tw.d.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, Fw = 0, Dw = null, this.onLostFocus()
            }, this._contextMenuBind = ww => this.onContextMenu(ww), Uw && Uw.addEventListener("contextmenu", this._contextMenuBind, !1);
            const uw = this.camera.K4().jW().getHostWindow();
            uw && Aw.f.RegisterTopRootEvents(uw, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const ww = this.camera.K4().jW().getHostWindow();
              ww && Aw.f.UnregisterTopRootEvents(ww, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.K4()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const ww = this.camera.K4().jW().getInputElement();
                ww && ww.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(ww, Pw) {}
          onTouch(ww, Pw, Uw) {}
          onMultiTouch(ww, Pw, Uw, Fw, Dw, uw) {}
          onContextMenu(ww) {
            ww.preventDefault()
          }
          onButtonDown(ww) {}
          onButtonUp(ww) {}
          onLostFocus() {}
        }, (() => {
          const jw = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pw = [(0, uw.D)()], (0, Dw.g)(null, null, Pw, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ww => "buttons" in ww,
              get: ww => ww.buttons,
              set: (ww, Pw) => {
                ww.buttons = Pw
              }
            },
            metadata: jw
          }, Uw, Fw), jw && Object.defineProperty(ww, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: jw
          })
        })(), ww
      })(),
      dw = (() => {
        var ww;
        let Pw, Uw, Fw, jw = lw,
          pw = [],
          ow = [],
          Lw = [],
          Kw = [],
          tw = [],
          ew = [];
        return ww = class extends jw {
          constructor() {
            super(...arguments), this.pinchZoom = (0, Dw.h)(this, pw, !0), this.multiTouchPanning = ((0, Dw.h)(this, ow), (0, Dw.h)(this, Lw, !0)), this.multiTouchPanAndZoom = ((0, Dw.h)(this, Kw), (0, Dw.h)(this, tw, !0)), this._isPinching = ((0, Dw.h)(this, ew), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(ww, Pw) {}
          _computeMultiTouchPanning(ww, Pw) {}
          onMultiTouch(ww, Pw, Uw, Fw, Dw, uw) {
            0 === Uw && null === Dw || 0 === Fw && null === uw || (this.multiTouchPanAndZoom ? (this._computePinchZoom(Uw, Fw), this._computeMultiTouchPanning(Dw, uw)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(Uw, Fw), this._isPinching = !0) : this._computeMultiTouchPanning(Dw, uw)) : this.multiTouchPanning ? this._computeMultiTouchPanning(Dw, uw) : this.pinchZoom && this._computePinchZoom(Uw, Fw))
          }
          onButtonUp(ww) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const Qw = "function" === typeof Symbol && Symbol.metadata ? Object.create(jw[Symbol.metadata] ?? null) : void 0;
          Pw = [(0, uw.D)()], Uw = [(0, uw.D)()], Fw = [(0, uw.D)()], (0, Dw.g)(null, null, Pw, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ww => "pinchZoom" in ww,
              get: ww => ww.pinchZoom,
              set: (ww, Pw) => {
                ww.pinchZoom = Pw
              }
            },
            metadata: Qw
          }, pw, ow), (0, Dw.g)(null, null, Uw, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: ww => "multiTouchPanning" in ww,
              get: ww => ww.multiTouchPanning,
              set: (ww, Pw) => {
                ww.multiTouchPanning = Pw
              }
            },
            metadata: Qw
          }, Lw, Kw), (0, Dw.g)(null, null, Fw, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: ww => "multiTouchPanAndZoom" in ww,
              get: ww => ww.multiTouchPanAndZoom,
              set: (ww, Pw) => {
                ww.multiTouchPanAndZoom = Pw
              }
            },
            metadata: Qw
          }, tw, ew), Qw && Object.defineProperty(ww, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Qw
          })
        })(), ww
      })(),
      Hw = (() => {
        var ww;
        let Pw, Uw, Fw, jw, pw, ow, Lw, Kw = dw,
          tw = [],
          ew = [],
          Qw = [],
          hw = [],
          Ew = [],
          Zw = [],
          gw = [],
          Ww = [],
          nw = [],
          sw = [],
          aw = [],
          Aw = [],
          lw = [],
          Hw = [];
        return ww = class extends Kw {
          constructor() {
            super(...arguments), this.buttons = (0, Dw.h)(this, tw, [0, 1, 2]), this.angularSensibilityX = ((0, Dw.h)(this, ew), (0, Dw.h)(this, Qw, 1e3)), this.angularSensibilityY = ((0, Dw.h)(this, hw), (0, Dw.h)(this, Ew, 1e3)), this.pinchPrecision = ((0, Dw.h)(this, Zw), (0, Dw.h)(this, gw, 12)), this.pinchDeltaPercentage = ((0, Dw.h)(this, Ww), (0, Dw.h)(this, nw, 0)), this.useNaturalPinchZoom = ((0, Dw.h)(this, sw), (0, Dw.h)(this, aw, !1)), this.panningSensibility = ((0, Dw.h)(this, Aw), (0, Dw.h)(this, lw, 1e3)), this.pinchInwards = ((0, Dw.h)(this, Hw), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(ww, Pw) {
            if (ww && Pw) {
              const Uw = Pw.x - ww.x,
                Fw = Pw.y - ww.y,
                Dw = this.camera.movement.input.getEntry("pointer", "pan"),
                uw = Dw?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== uw && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Uw * uw, this.camera.movement.panAccumulatedPixels.y += Fw * uw)
            }
          }
          _computePinchZoom(Pw, Uw) {
            const Fw = this.camera.radius || ww.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = Fw * Math.sqrt(Pw) / Math.sqrt(Uw);
            else if (this.pinchDeltaPercentage) {
              const ww = .001 * (Uw - Pw) * Fw * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ww
            } else {
              const ww = (Uw - Pw) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ww
            }
          }
          onTouch(ww, Pw, Uw) {
            const Fw = this._activeEntry ?? (this.camera.jW().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (Fw)
              if ("pan" === Fw.interaction) {
                const ww = Fw.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== ww && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Pw * ww, this.camera.movement.panAccumulatedPixels.y += Uw * ww)
              } else if ("rotate" === Fw.interaction) {
              const ww = Fw.pT ?? Fw.sensitivity ?? 1 / this.angularSensibilityX,
                Dw = Fw.eT ?? Fw.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -Pw * ww, this.camera.movement.rotationAccumulatedPixels.y += -Uw * Dw
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(ww, Pw, Uw, Fw, Dw, uw) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(Fw) - Math.sqrt(Uw)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(ww, Pw, Uw, Fw, Dw, uw)
          }
          onButtonDown(ww) {
            this._pointerConditions.button = ww.button, this._pointerModifiers.ctrl = ww.ctrlKey, this._pointerModifiers.alt = ww.altKey, this._pointerModifiers.shift = ww.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(ww)
          }
          onButtonUp(ww) {
            this._activeEntry = null, super.onButtonUp(ww)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const dw = "function" === typeof Symbol && Symbol.metadata ? Object.create(Kw[Symbol.metadata] ?? null) : void 0;
          Pw = [(0, uw.D)()], Uw = [(0, uw.D)()], Fw = [(0, uw.D)()], jw = [(0, uw.D)()], pw = [(0, uw.D)()], ow = [(0, uw.D)()], Lw = [(0, uw.D)()], (0, Dw.g)(null, null, Pw, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ww => "buttons" in ww,
              get: ww => ww.buttons,
              set: (ww, Pw) => {
                ww.buttons = Pw
              }
            },
            metadata: dw
          }, tw, ew), (0, Dw.g)(null, null, Uw, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: ww => "angularSensibilityX" in ww,
              get: ww => ww.angularSensibilityX,
              set: (ww, Pw) => {
                ww.angularSensibilityX = Pw
              }
            },
            metadata: dw
          }, Qw, hw), (0, Dw.g)(null, null, Fw, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: ww => "angularSensibilityY" in ww,
              get: ww => ww.angularSensibilityY,
              set: (ww, Pw) => {
                ww.angularSensibilityY = Pw
              }
            },
            metadata: dw
          }, Ew, Zw), (0, Dw.g)(null, null, jw, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: ww => "pinchPrecision" in ww,
              get: ww => ww.pinchPrecision,
              set: (ww, Pw) => {
                ww.pinchPrecision = Pw
              }
            },
            metadata: dw
          }, gw, Ww), (0, Dw.g)(null, null, pw, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: ww => "pinchDeltaPercentage" in ww,
              get: ww => ww.pinchDeltaPercentage,
              set: (ww, Pw) => {
                ww.pinchDeltaPercentage = Pw
              }
            },
            metadata: dw
          }, nw, sw), (0, Dw.g)(null, null, ow, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ww => "useNaturalPinchZoom" in ww,
              get: ww => ww.useNaturalPinchZoom,
              set: (ww, Pw) => {
                ww.useNaturalPinchZoom = Pw
              }
            },
            metadata: dw
          }, aw, Aw), (0, Dw.g)(null, null, Lw, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: ww => "panningSensibility" in ww,
              get: ww => ww.panningSensibility,
              set: (ww, Pw) => {
                ww.panningSensibility = Pw
              }
            },
            metadata: dw
          }, lw, Hw), dw && Object.defineProperty(ww, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: dw
          })
        })(), ww.MinimumRadiusForPinch = .001, ww
      })();
    aw.c.ArcRotateCameraPointersInput = Hw;
    var qw = Uw(43293);
    let Mw = (() => {
      var ww;
      let Pw, Uw, Fw, jw, ow, Lw, Kw, tw, ew, Qw, hw, Ew = [],
        Zw = [],
        gw = [],
        Ww = [],
        nw = [],
        sw = [],
        aw = [],
        lw = [],
        dw = [],
        Hw = [],
        Mw = [],
        mw = [],
        fw = [],
        Bw = [],
        zw = [],
        Yw = [],
        Sw = [],
        iw = [],
        kw = [],
        xw = [],
        Gw = [];
      return ww = class {
        constructor() {
          this.camera = (0, Dw.h)(this, Ew), this.keysUp = (0, Dw.h)(this, Zw, [38]), this.keysDown = ((0, Dw.h)(this, gw), (0, Dw.h)(this, Ww, [40])), this.keysLeft = ((0, Dw.h)(this, nw), (0, Dw.h)(this, sw, [37])), this.keysRight = ((0, Dw.h)(this, aw), (0, Dw.h)(this, lw, [39])), this.keysReset = ((0, Dw.h)(this, dw), (0, Dw.h)(this, Hw, [220])), this.keysZoomIn = ((0, Dw.h)(this, Mw), (0, Dw.h)(this, mw, [187, 107])), this.keysZoomOut = ((0, Dw.h)(this, fw), (0, Dw.h)(this, Bw, [189, 109])), this.panningSensibility = ((0, Dw.h)(this, zw), (0, Dw.h)(this, Yw, 50)), this.zoomingSensibility = ((0, Dw.h)(this, Sw), (0, Dw.h)(this, iw, 25)), this.angularSpeed = ((0, Dw.h)(this, kw), (0, Dw.h)(this, xw, .01)), this._useAltToZoom = ((0, Dw.h)(this, Gw), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new pw.n, this._panDirection = new pw.n
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(ww) {
          this._useAltToZoom = ww, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const ww = this.camera.movement.input,
            Pw = ww.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && Pw ? ww.inputMap.splice(ww.inputMap.indexOf(Pw), 1) : this._useAltToZoom && !Pw && ww.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(ww) {
          ww = Aw.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.K4(), this._engine = this._scene.jW(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Pw => {
            const Uw = Pw.event;
            if (!Uw.metaKey)
              if (Pw.type === qw.e.KEYDOWN) {
                if (this._ctrlPressed = Uw.ctrlKey, this._altPressed = Uw.altKey, -1 !== this.keysUp.indexOf(Uw.keyCode) || -1 !== this.keysDown.indexOf(Uw.keyCode) || -1 !== this.keysLeft.indexOf(Uw.keyCode) || -1 !== this.keysRight.indexOf(Uw.keyCode) || -1 !== this.keysReset.indexOf(Uw.keyCode) || -1 !== this.keysZoomIn.indexOf(Uw.keyCode) || -1 !== this.keysZoomOut.indexOf(Uw.keyCode)) {
                  -1 === this._keys.indexOf(Uw.keyCode) && this._keys.push(Uw.keyCode), Uw.preventDefault && (ww || Uw.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(Uw.keyCode) || -1 !== this.keysDown.indexOf(Uw.keyCode) || -1 !== this.keysLeft.indexOf(Uw.keyCode) || -1 !== this.keysRight.indexOf(Uw.keyCode) || -1 !== this.keysReset.indexOf(Uw.keyCode) || -1 !== this.keysZoomIn.indexOf(Uw.keyCode) || -1 !== this.keysZoomOut.indexOf(Uw.keyCode)) {
              const Pw = this._keys.indexOf(Uw.keyCode);
              Pw >= 0 && this._keys.splice(Pw, 1), Uw.preventDefault && (ww || Uw.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ww = this.camera,
              Pw = ww.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const Uw = this._rotateDirection.set(0, 0),
              Fw = this._panDirection.set(0, 0);
            let Dw = 0,
              uw = 0;
            for (let jw = 0; jw < this._keys.length; jw++) {
              const pw = this._keys[jw];
              if (this._keyboardConditions.key = pw, -1 === this.keysReset.indexOf(pw)) {
                const ww = Pw.resolveInteraction("keyboard", this._keyboardConditions);
                if (ww)
                  if ("pan" === ww.interaction) uw = Math.max(uw, ww.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(pw) ? Fw.x -= 1 : -1 !== this.keysRight.indexOf(pw) ? Fw.x += 1 : -1 !== this.keysUp.indexOf(pw) ? Fw.y += 1 : -1 !== this.keysDown.indexOf(pw) && (Fw.y -= 1);
                  else if ("zoom" === ww.interaction) {
                  const Uw = ww.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(pw) || -1 !== this.keysZoomIn.indexOf(pw) ? Pw.handlers.zoom(Uw) : -1 === this.keysDown.indexOf(pw) && -1 === this.keysZoomOut.indexOf(pw) || Pw.handlers.zoom(-Uw)
                } else "rotate" === ww.interaction && (Dw = Math.max(Dw, ww.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(pw) ? Uw.x -= 1 : -1 !== this.keysRight.indexOf(pw) ? Uw.x += 1 : -1 !== this.keysUp.indexOf(pw) ? Uw.y -= 1 : -1 !== this.keysDown.indexOf(pw) && (Uw.y += 1))
              } - 1 !== this.keysReset.indexOf(pw) && ww.useInputToRestoreState && ww.restoreState()
            }
            0 === Uw.x && 0 === Uw.y || (Uw.normalize().scaleInPlace(Dw), Pw.handlers.rotate(Uw.x, Uw.y)), 0 === Fw.x && 0 === Fw.y || (Fw.normalize().scaleInPlace(uw), Pw.handlers.pan(Fw.x, Fw.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const pw = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Pw = [(0, uw.D)()], Uw = [(0, uw.D)()], Fw = [(0, uw.D)()], jw = [(0, uw.D)()], ow = [(0, uw.D)()], Lw = [(0, uw.D)()], Kw = [(0, uw.D)()], tw = [(0, uw.D)()], ew = [(0, uw.D)()], Qw = [(0, uw.D)()], hw = [(0, uw.D)()], (0, Dw.g)(ww, null, hw, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: ww => "useAltToZoom" in ww,
            get: ww => ww.useAltToZoom
          },
          metadata: pw
        }, null, Ew), (0, Dw.g)(null, null, Pw, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysUp" in ww,
            get: ww => ww.keysUp,
            set: (ww, Pw) => {
              ww.keysUp = Pw
            }
          },
          metadata: pw
        }, Zw, gw), (0, Dw.g)(null, null, Uw, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysDown" in ww,
            get: ww => ww.keysDown,
            set: (ww, Pw) => {
              ww.keysDown = Pw
            }
          },
          metadata: pw
        }, Ww, nw), (0, Dw.g)(null, null, Fw, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysLeft" in ww,
            get: ww => ww.keysLeft,
            set: (ww, Pw) => {
              ww.keysLeft = Pw
            }
          },
          metadata: pw
        }, sw, aw), (0, Dw.g)(null, null, jw, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysRight" in ww,
            get: ww => ww.keysRight,
            set: (ww, Pw) => {
              ww.keysRight = Pw
            }
          },
          metadata: pw
        }, lw, dw), (0, Dw.g)(null, null, ow, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysReset" in ww,
            get: ww => ww.keysReset,
            set: (ww, Pw) => {
              ww.keysReset = Pw
            }
          },
          metadata: pw
        }, Hw, Mw), (0, Dw.g)(null, null, Lw, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysZoomIn" in ww,
            get: ww => ww.keysZoomIn,
            set: (ww, Pw) => {
              ww.keysZoomIn = Pw
            }
          },
          metadata: pw
        }, mw, fw), (0, Dw.g)(null, null, Kw, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: ww => "keysZoomOut" in ww,
            get: ww => ww.keysZoomOut,
            set: (ww, Pw) => {
              ww.keysZoomOut = Pw
            }
          },
          metadata: pw
        }, Bw, zw), (0, Dw.g)(null, null, tw, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: ww => "panningSensibility" in ww,
            get: ww => ww.panningSensibility,
            set: (ww, Pw) => {
              ww.panningSensibility = Pw
            }
          },
          metadata: pw
        }, Yw, Sw), (0, Dw.g)(null, null, ew, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: ww => "zoomingSensibility" in ww,
            get: ww => ww.zoomingSensibility,
            set: (ww, Pw) => {
              ww.zoomingSensibility = Pw
            }
          },
          metadata: pw
        }, iw, kw), (0, Dw.g)(null, null, Qw, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: ww => "angularSpeed" in ww,
            get: ww => ww.angularSpeed,
            set: (ww, Pw) => {
              ww.angularSpeed = Pw
            }
          },
          metadata: pw
        }, xw, Gw), pw && Object.defineProperty(ww, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pw
        })
      })(), ww
    })();
    aw.c.ArcRotateCameraKeyboardMoveInput = Mw;
    var mw = Uw(43311),
      fw = Uw(43297);
    let Bw = (() => {
      var ww;
      let Pw, Uw, Fw, jw = [],
        Lw = [],
        Kw = [],
        ew = [],
        hw = [],
        Ew = [];
      return ww = class {
        constructor() {
          this.wheelPrecision = (0, Dw.h)(this, jw, 3), this.zoomToMouseLocation = ((0, Dw.h)(this, Lw), (0, Dw.h)(this, Kw, !1)), this.wheelDeltaPercentage = ((0, Dw.h)(this, ew), (0, Dw.h)(this, hw, 0)), this.customComputeDeltaFromMouseWheel = ((0, Dw.h)(this, Ew), null), this._viewOffset = new pw.o(0, 0, 0), this._globalOffset = new pw.o(0, 0, 0), this._inertialPanning = pw.o.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(ww, Pw) {
          let Uw;
          const Fw = .01 * ww * this.wheelDeltaPercentage * Pw;
          return Uw = ww > 0 ? Fw / (1 + this.wheelDeltaPercentage) : Fw * (1 + this.wheelDeltaPercentage), Uw
        }
        attachControl(ww) {
          ww = Aw.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = Pw => {
            if (Pw.type !== tw.d.POINTERWHEEL) return;
            const Uw = Pw.event;
            let Fw;
            const Dw = Uw.deltaMode === fw.b.DOM_DELTA_LINE ? 40 : 1,
              uw = -Uw.deltaY * Dw;
            if (this.customComputeDeltaFromMouseWheel) Fw = this.customComputeDeltaFromMouseWheel(uw, this, Uw);
            else if (this.wheelDeltaPercentage) {
              if (Fw = this._computeDeltaFromMouseWheelLegacyEvent(uw, this.camera.radius), Fw > 0) {
                const ww = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let Pw = this.camera.radius,
                  Uw = ww + Fw;
                for (let Fw = 0; Fw < 20 && !(Pw <= Uw) && !(Math.abs(Uw * this.camera.inertia) < .001); Fw++) Pw -= Uw, Uw *= this.camera.inertia;
                Pw = (0, ow.e)(Pw, 0, Number.MAX_VALUE), Fw = this._computeDeltaFromMouseWheelLegacyEvent(uw, Pw)
              }
            } else {
              const ww = this.camera.movement.input.getEntry("wheel", "zoom");
              Fw = uw * (ww?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            Fw && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(Fw)) : this.camera.movement.zoomAccumulatedPixels += Fw), Uw.preventDefault && (ww || Uw.preventDefault())
          }, this._observer = this.camera.K4()._inputManager._addCameraPointerObserver(this._wheel, tw.d.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.BX(0)
        }
        detachControl() {
          this._observer && (this.camera.K4()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const ww = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(ww.inertialAlphaOffset) + Math.abs(ww.inertialBetaOffset) + Math.abs(ww.inertialRadiusOffset)) {
            this._updateHitPlane(), ww.target.addInPlace(this._inertialPanning), ww.radius -= this._zoomToMouseRadiusOffset;
            const Pw = ww.movement.getFrameIndependentDecay(ww.inertia);
            this._inertialPanning.scaleInPlace(Pw), this._zoomToMouseRadiusOffset *= Pw, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < Qw.b && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const ww = this.camera,
            Pw = ww.target.subtract(ww.position);
          this._hitPlane = mw.b.FromPositionAndNormal(ww.target, Pw)
        }
        _getPosition() {
          const ww = this.camera,
            Pw = ww.K4(),
            Uw = Pw.createPickingRay(Pw.pointerX, Pw.pointerY, pw.d.Identity(), ww, !1);
          0 === ww.targetScreenOffset.x && 0 === ww.targetScreenOffset.y || (this._viewOffset.set(ww.targetScreenOffset.x, ww.targetScreenOffset.y, 0), ww.getViewMatrix().invertToRef(ww._cameraTransformMatrix), this._globalOffset = pw.o.TransformNormal(this._viewOffset, ww._cameraTransformMatrix), Uw.origin.addInPlace(this._globalOffset));
          let Fw = 0;
          return this._hitPlane && (Fw = Uw.intersectsPlane(this._hitPlane) ?? 0), Uw.origin.addInPlace(Uw.direction.scaleInPlace(Fw))
        }
        _zoomToMouse(ww) {
          const Pw = this.camera,
            Uw = 1 - Pw.inertia,
            Fw = Pw.movement.getFrameIndependentInputScale(Pw.inertia);
          if (Pw.lowerRadiusLimit) {
            const Dw = Pw.lowerRadiusLimit ?? 0;
            Pw.radius - (this._zoomToMouseRadiusOffset + ww * Fw) / Uw < Dw && (ww = ((Pw.radius - Dw) * Uw - this._zoomToMouseRadiusOffset) / Fw)
          }
          if (Pw.upperRadiusLimit) {
            const Dw = Pw.upperRadiusLimit ?? 0;
            Pw.radius - (this._zoomToMouseRadiusOffset + ww * Fw) / Uw > Dw && (ww = ((Pw.radius - Dw) * Uw - this._zoomToMouseRadiusOffset) / Fw)
          }
          const Dw = ww / Uw / Pw.radius,
            uw = this._getPosition(),
            jw = pw.m.FY[6];
          uw.subtractToRef(Pw.target, jw), jw.scaleInPlace(Dw), jw.scaleInPlace(Uw), jw.scaleInPlace(Fw), this._inertialPanning.addInPlace(jw), this._zoomToMouseRadiusOffset += ww * Fw
        }
        _zeroIfClose(ww) {
          Math.abs(ww.x) < Qw.b && (ww.x = 0), Math.abs(ww.y) < Qw.b && (ww.y = 0), Math.abs(ww.z) < Qw.b && (ww.z = 0)
        }
      }, (() => {
        const pw = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Pw = [(0, uw.D)()], Uw = [(0, uw.D)()], Fw = [(0, uw.D)()], (0, Dw.g)(null, null, Pw, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: ww => "wheelPrecision" in ww,
            get: ww => ww.wheelPrecision,
            set: (ww, Pw) => {
              ww.wheelPrecision = Pw
            }
          },
          metadata: pw
        }, jw, Lw), (0, Dw.g)(null, null, Uw, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: ww => "zoomToMouseLocation" in ww,
            get: ww => ww.zoomToMouseLocation,
            set: (ww, Pw) => {
              ww.zoomToMouseLocation = Pw
            }
          },
          metadata: pw
        }, Kw, ew), (0, Dw.g)(null, null, Fw, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: ww => "wheelDeltaPercentage" in ww,
            get: ww => ww.wheelDeltaPercentage,
            set: (ww, Pw) => {
              ww.wheelDeltaPercentage = Pw
            }
          },
          metadata: pw
        }, hw, Ew), pw && Object.defineProperty(ww, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pw
        })
      })(), ww
    })();
    aw.c.ArcRotateCameraMouseWheelInput = Bw;
    var zw, Yw, Sw = Uw(42965);
    class iw extends aw.g {
      constructor(ww) {
        super(ww)
      }
      addMouseWheel() {
        return this.add(new Bw), this
      }
      addPointers() {
        return this.add(new Hw), this
      }
      addKeyboard() {
        return this.add(new Mw), this
      }
    }(zw = iw.prototype).addVRDeviceOrientation ?? (zw.addVRDeviceOrientation = (0, Sw.g)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (Yw = iw.prototype).addGamepad ?? (Yw.addGamepad = (0, Sw.g)("ArcRotateCameraInputsManager", "addGamepad"));
    var kw = Uw(43099),
      xw = Uw(43371),
      Gw = Uw(43377);
    class vw extends xw.c {
      constructor(ww, Pw, Uw) {
        super(ww, Pw, Uw), this.input = new Gw.d({
          pan: (ww, Pw) => {
            this.panAccumulatedPixels.x += ww, this.panAccumulatedPixels.y += Pw
          },
          rotate: (ww, Pw) => {
            this.rotationAccumulatedPixels.x += ww, this.rotationAccumulatedPixels.y += Pw
          },
          zoom: ww => {
            this.zoomAccumulatedPixels += ww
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

    function Cw(ww, Pw) {
      return isNaN(ww) ? Pw : ww
    }
    let yw = (() => {
        var ww;
        let Pw, Uw, Fw, Lw, tw, ew, Ew, Zw, aw, lw, dw, Hw, qw, Mw, mw, fw, Bw, zw, Yw, Sw, kw, xw, Gw, yw, Rw, Ow, Tw, Jw, Vw = sw.b,
          rw = [],
          Iw = [],
          Xw = [],
          Nw = [],
          bw = [],
          wP = [],
          PP = [],
          UP = [],
          FP = [],
          DP = [],
          uP = [],
          jP = [],
          pP = [],
          oP = [],
          LP = [],
          KP = [],
          tP = [],
          eP = [],
          QP = [],
          hP = [],
          EP = [],
          ZP = [],
          gP = [],
          WP = [],
          nP = [],
          sP = [],
          aP = [],
          AP = [],
          lP = [],
          dP = [],
          HP = [],
          qP = [],
          MP = [],
          mP = [],
          fP = [],
          BP = [],
          zP = [],
          YP = [],
          SP = [],
          iP = [],
          kP = [],
          xP = [],
          GP = [],
          vP = [],
          CP = [],
          yP = [],
          RP = [];
        return ww = class extends Vw {
          get target() {
            return this.Rt
          }
          set target(ww) {
            this.setTarget(ww)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(ww) {
            ww && this.setTarget(ww)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(ww) {
            this.setPosition(ww)
          }
          set upVector(ww) {
            this._upToYMatrix || (this._yToUpMatrix = new pw.d, this._upToYMatrix = new pw.d, this._upVector = pw.o.Zero()), ww.normalize(), this._upVector.cV(ww), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            pw.d.RotationAlignToRef(pw.o.UpReadOnly, this._upVector, this._yToUpMatrix), pw.d.RotationAlignToRef(this._upVector, pw.o.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const ww = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(ww) < this._rotationEpsilon ? 0 : ww
          }
          set inertialAlphaOffset(ww) {
            this._inertialAlphaOffset = ww, 0 === ww && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const ww = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(ww) < this._rotationEpsilon ? 0 : ww
          }
          set inertialBetaOffset(ww) {
            this._inertialBetaOffset = ww, 0 === ww && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const ww = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(ww) < this._rotationEpsilon ? 0 : ww
          }
          set inertialRadiusOffset(ww) {
            this._inertialRadiusOffset = ww, 0 === ww && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(ww) {
            this._panningInertia = ww, this.movement && (this.movement.panInertia = ww)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(ww) {
            this._inertia = ww, this.movement && (this.movement.rotationInertia = ww, this.movement.zoomInertia = ww)
          }
          get angularSensibilityX() {
            const ww = this.inputs.attached.pointers;
            return ww ? ww.angularSensibilityX : 0
          }
          set angularSensibilityX(ww) {
            const Pw = this.inputs.attached.pointers;
            Pw && (Pw.angularSensibilityX = ww)
          }
          get angularSensibilityY() {
            const ww = this.inputs.attached.pointers;
            return ww ? ww.angularSensibilityY : 0
          }
          set angularSensibilityY(ww) {
            const Pw = this.inputs.attached.pointers;
            Pw && (Pw.angularSensibilityY = ww)
          }
          get pinchPrecision() {
            const ww = this.inputs.attached.pointers;
            return ww ? ww.pinchPrecision : 0
          }
          set pinchPrecision(ww) {
            const Pw = this.inputs.attached.pointers;
            Pw && (Pw.pinchPrecision = ww)
          }
          get pinchDeltaPercentage() {
            const ww = this.inputs.attached.pointers;
            return ww ? ww.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(ww) {
            const Pw = this.inputs.attached.pointers;
            Pw && (Pw.pinchDeltaPercentage = ww)
          }
          get useNaturalPinchZoom() {
            const ww = this.inputs.attached.pointers;
            return !!ww && ww.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(ww) {
            const Pw = this.inputs.attached.pointers;
            Pw && (Pw.useNaturalPinchZoom = ww)
          }
          get panningSensibility() {
            const ww = this.inputs.attached.pointers;
            return ww ? ww.panningSensibility : 0
          }
          set panningSensibility(ww) {
            const Pw = this.inputs.attached.pointers;
            Pw && (Pw.panningSensibility = ww)
          }
          get keysUp() {
            const ww = this.inputs.attached.keyboard;
            return ww ? ww.keysUp : []
          }
          set keysUp(ww) {
            const Pw = this.inputs.attached.keyboard;
            Pw && (Pw.keysUp = ww)
          }
          get keysDown() {
            const ww = this.inputs.attached.keyboard;
            return ww ? ww.keysDown : []
          }
          set keysDown(ww) {
            const Pw = this.inputs.attached.keyboard;
            Pw && (Pw.keysDown = ww)
          }
          get keysLeft() {
            const ww = this.inputs.attached.keyboard;
            return ww ? ww.keysLeft : []
          }
          set keysLeft(ww) {
            const Pw = this.inputs.attached.keyboard;
            Pw && (Pw.keysLeft = ww)
          }
          get keysRight() {
            const ww = this.inputs.attached.keyboard;
            return ww ? ww.keysRight : []
          }
          set keysRight(ww) {
            const Pw = this.inputs.attached.keyboard;
            Pw && (Pw.keysRight = ww)
          }
          get wheelPrecision() {
            const ww = this.inputs.attached.mousewheel;
            return ww ? ww.wheelPrecision : 0
          }
          set wheelPrecision(ww) {
            const Pw = this.inputs.attached.mousewheel;
            Pw && (Pw.wheelPrecision = ww)
          }
          get zoomToMouseLocation() {
            const ww = this.inputs.attached.mousewheel;
            return !!ww && ww.zoomToMouseLocation
          }
          set zoomToMouseLocation(ww) {
            const Pw = this.inputs.attached.mousewheel;
            Pw && (Pw.zoomToMouseLocation = ww)
          }
          get wheelDeltaPercentage() {
            const ww = this.inputs.attached.mousewheel;
            return ww ? ww.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(ww) {
            const Pw = this.inputs.attached.mousewheel;
            Pw && (Pw.wheelDeltaPercentage = ww)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(ww) {
            this._useCtrlForPanningInternal = ww;
            const Pw = this.movement.input,
              Uw = Pw.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !ww && Uw ? Pw.inputMap.splice(Pw.inputMap.indexOf(Uw), 1) : ww && !Uw && Pw.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const Fw = Pw.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !ww && Fw ? Pw.inputMap.splice(Pw.inputMap.indexOf(Fw), 1) : ww && !Fw && Pw.addEntry({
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
          set _panningMouseButton(ww) {
            this._panningMouseButtonInternal = ww;
            const Pw = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            Pw && (Pw.button = ww)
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
          set useBouncingBehavior(ww) {
            ww !== this.useBouncingBehavior && (ww ? (this._bouncingBehavior = new gw, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(ww) {
            ww !== this.useFramingBehavior && (ww ? (this._framingBehavior = new Ww, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(ww) {
            ww !== this.useAutoRotationBehavior && (ww ? (this._autoRotationBehavior = new hw, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(ww, Pw, Uw, Fw, uw, ow) {
            var Lw;
            let Kw = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(ww, pw.o.Zero(), ow, Kw), Lw = this, this.alpha = ((0, Dw.h)(this, rw), (0, Dw.h)(this, Iw, void 0)), this.beta = ((0, Dw.h)(this, Xw), (0, Dw.h)(this, Nw, void 0)), this.radius = ((0, Dw.h)(this, bw), (0, Dw.h)(this, wP, void 0)), this.overrideCloneAlphaBetaRadius = ((0, Dw.h)(this, PP), (0, Dw.h)(this, UP, void 0)), this.Rt = ((0, Dw.h)(this, FP), (0, Dw.h)(this, DP, void 0)), this._targetHost = ((0, Dw.h)(this, uP), (0, Dw.h)(this, jP, void 0)), this._upToYMatrix = (0, Dw.h)(this, pP), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, Dw.h)(this, oP, null), this.upperAlphaLimit = ((0, Dw.h)(this, LP), (0, Dw.h)(this, KP, null)), this.lowerBetaLimit = ((0, Dw.h)(this, tP), (0, Dw.h)(this, eP, .01)), this.upperBetaLimit = ((0, Dw.h)(this, QP), (0, Dw.h)(this, hP, Math.PI - .01)), this.lowerRadiusLimit = ((0, Dw.h)(this, EP), (0, Dw.h)(this, ZP, null)), this.upperRadiusLimit = ((0, Dw.h)(this, gP), (0, Dw.h)(this, WP, null)), this.lowerTargetYLimit = ((0, Dw.h)(this, nP), (0, Dw.h)(this, sP, -1 / 0)), this.inertialPanningX = ((0, Dw.h)(this, aP), (0, Dw.h)(this, AP, 0)), this.inertialPanningY = ((0, Dw.h)(this, lP), (0, Dw.h)(this, dP, 0)), this.pinchToPanMaxDistance = ((0, Dw.h)(this, HP), (0, Dw.h)(this, qP, 20)), this.panningDistanceLimit = ((0, Dw.h)(this, MP), (0, Dw.h)(this, mP, null)), this.panningOriginTarget = ((0, Dw.h)(this, fP), (0, Dw.h)(this, BP, pw.o.Zero())), this._panningInertia = ((0, Dw.h)(this, zP), .9), this._inertia = .9, this.zoomOnFactor = (0, Dw.h)(this, YP, 1), this.targetScreenOffset = ((0, Dw.h)(this, SP), (0, Dw.h)(this, iP, pw.n.Zero())), this.allowUpsideDown = ((0, Dw.h)(this, kP), (0, Dw.h)(this, xP, !0)), this.useInputToRestoreState = ((0, Dw.h)(this, GP), (0, Dw.h)(this, vP, !0)), this.restoreStateInterpolationFactor = ((0, Dw.h)(this, CP), (0, Dw.h)(this, yP, 0)), this._currentInterpolationFactor = ((0, Dw.h)(this, RP), 0), this._viewMatrix = new pw.d, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new pw.o(1, 1, 0), this._transformedDirection = new pw.o, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new jw.c, this.checkCollisions = !1, this.collisionRadius = new pw.o(.5, .5, .5), this._previousPosition = pw.o.Zero(), this._collisionVelocity = pw.o.Zero(), this._newPosition = pw.o.Zero(), this._computationVector = pw.o.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new pw.o(NaN, NaN, NaN), this._goalTargetScreenOffset = new pw.n(NaN, NaN), this._onCollisionPositionChange = function(ww, Pw) {
              let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Uw ? (Lw.setPosition(Pw), Lw.Ah && Lw.Ah(Uw)) : Lw._previousPosition.cV(Lw._position);
              const Fw = Math.cos(Lw.alpha),
                Dw = Math.sin(Lw.alpha),
                uw = Math.cos(Lw.beta);
              let jw = Math.sin(Lw.beta);
              0 === jw && (jw = 1e-4);
              const pw = Lw._getTargetPosition();
              Lw._computationVector.dUw(Lw.radius * Fw * jw, Lw.radius * uw, Lw.radius * Dw * jw), pw.addToRef(Lw._computationVector, Lw._newPosition), Lw._position.cV(Lw._newPosition);
              let ow = Lw.upVector;
              Lw.allowUpsideDown && Lw.beta < 0 && (ow = ow.clone(), ow = ow.EQ()), Lw._computeViewMatrix(Lw._position, pw, ow), Lw._viewMatrix.addAtIndex(12, Lw.targetScreenOffset.x), Lw._viewMatrix.addAtIndex(13, Lw.targetScreenOffset.y), Lw._collisionTriggered = !1
            }, this.Rt = pw.o.Zero(), uw && this.setTarget(uw), this.alpha = Pw, this.beta = Uw, this.radius = Fw, this.getViewMatrix(), this.inputs = new iw(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new vw(this.K4(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Rt = new pw.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = pw.n.Zero()
          }
          _updateCache(ww) {
            ww || super._updateCache(), this._cache.Rt.cV(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.cV(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const ww = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? ww.addToRef(this._targetBoundingCenter, this.Rt) : this.Rt.cV(ww)
            }
            const ww = this._getLockedTargetPosition();
            return ww || this.Rt
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > Qw.b && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              uw = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != uw ? this._currentInterpolationFactor = uw : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = Cw(ww, this._goalAlpha), this._goalBeta = Cw(Pw, this._goalBeta), this._goalRadius = Cw(Uw, this._goalRadius), this._goalTarget.set(Cw(Fw.x, this._goalTarget.x), Cw(Fw.y, this._goalTarget.y), Cw(Fw.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(Cw(Dw.x, this._goalTargetScreenOffset.x), Cw(Dw.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, ow.e)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, ow.e)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, ow.e)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, ow.e)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Rt.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(ww, Pw) {
            let Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const Dw = arguments;
            Pw = Aw.f.BackCompatCameraNoPreventDefault(Dw), this._useCtrlForPanning = Uw, this._panningMouseButton = Fw, "boolean" === typeof Dw[0] && (Dw.length > 1 && (this._useCtrlForPanning = Dw[1]), Dw.length > 2 && (this._panningMouseButton = Dw[2])), this.inputs.attachElement(Pw), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(ww, Pw, Uw) {
            const Fw = this.invertRotation ? -1 : 1;
            let Dw = ww * this._calculateHandednessMultiplier();
            this.beta < 0 && (Dw *= -1), this.alpha += Dw * Fw, this.beta += Pw * Fw, this.radius -= Uw
          }
          _applyPanDelta(ww, Pw) {
            const Uw = pw.m.FY[0].dUw(ww, Pw, Pw);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), Uw.multiplyInPlace(this.panningAxis), pw.o.TransformNormalToRef(Uw, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const ww = this.upVector,
                Pw = pw.o.CrossToRef(this._transformedDirection, ww, this._transformedDirection);
              pw.o.CrossToRef(ww, Pw, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Rt);
                pw.o.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Rt.cV(this._transformedDirection)
              } else {
                if (this.parent) {
                  const ww = pw.m.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(ww), ww.transposeToRef(ww), pw.o.TransformCoordinatesToRef(this._transformedDirection, ww, this._transformedDirection)
                }
                this.Rt.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let ww = !1;
            this.movement.computeCurrentFrameDeltas();
            const Pw = this.movement.rotationDeltaCurrentFrame,
              Uw = this.movement.zoomDeltaCurrentFrame,
              Fw = this.movement.panDeltaCurrentFrame;
            if (0 === Pw.x && 0 === Pw.y && 0 === Uw && 0 === Fw.x && 0 === Fw.y || (ww = !0, 0 === Pw.x && 0 === Pw.y && 0 === Uw || this._applyRotationAndZoomDelta(Pw.x, Pw.y, Uw), 0 === Fw.x && 0 === Fw.y || this._applyPanDelta(Fw.x, Fw.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), ww = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const Pw = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < Pw && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Pw && (this.inertialPanningY = 0), ww = !0
            }
            if (ww) this.stopInterpolation();
            else if (this._isInterpolating) {
              let ww = !1;
              const Pw = this._scene.jW().getDeltaTime() / 1e3,
                Uw = 1 - Math.pow(2, -Pw / this._currentInterpolationFactor),
                Fw = Cw(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const Pw = pw.m.FY[0].set(Cw(this._goalTarget.x, this.Rt.x), Cw(this._goalTarget.y, this.Rt.y), Cw(this._goalTarget.z, this.Rt.z));
                pw.o.LerpToRef(this.target, Pw, Uw, this.Rt), 10 * pw.o.Distance(this.target, Pw) / Fw < Qw.b ? (this._goalTarget.set(NaN, NaN, NaN), this.target.cV(Pw), this.setTarget(this.target, !1, !0, !0)) : ww = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const Pw = pw.f.RotationAlphaBetaGammaToRef(Cw(this._goalAlpha, this.alpha), Cw(this._goalBeta, this.beta), 0, pw.m.Quaternion[0]),
                  Fw = pw.f.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, pw.m.Quaternion[1]),
                  Dw = pw.f.SlerpToRef(Fw, Pw, Uw, pw.m.Quaternion[2]);
                Dw.normalize();
                const uw = Dw.toAlphaBetaGammaToRef(pw.m.FY[0]);
                if (this.alpha = uw.x, this.beta = uw.y, Dw.isApprox(Pw, Qw.b / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const ww = Pw.toAlphaBetaGammaToRef(pw.m.FY[0]);
                  this.alpha = ww.x, this.beta = ww.y
                } else ww = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (Fw - this.radius) * Uw, Math.abs(Fw / this.radius - 1) < Qw.b ? (this._goalRadius = NaN, this.radius = Fw) : ww = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const Pw = pw.m.Vector2[0].set(Cw(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), Cw(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                pw.n.LerpToRef(this.targetScreenOffset, Pw, Uw, this.targetScreenOffset), pw.n.Distance(this.targetScreenOffset, Pw) < Qw.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.cV(Pw)) : ww = !0
              }
              this._isInterpolating = ww
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || pw.o.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const ww = this.alpha;
            var Pw, Uw;
            this.alpha = function(ww) {
              let Pw = Math.PI / 2;
              return 0 === ww.x && 0 === ww.z || (Pw = Math.acos(ww.x / Math.sqrt(Math.pow(ww.x, 2) + Math.pow(ww.z, 2)))), ww.z < 0 && (Pw = 2 * Math.PI - Pw), Pw
            }(this._computationVector), this.beta = (Pw = this._computationVector.y, Uw = this.radius, Math.acos(Pw / Uw));
            const Fw = Math.round((ww - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * Fw * Math.PI, this._checkLimits()
          }
          setPosition(ww) {
            this._position.equals(ww) || (this._position.cV(ww), this.rebuildAnglesAndRadius())
          }
          setTarget(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (Fw = this.overrideCloneAlphaBetaRadius ?? Fw, ww.computeWorldMatrix) Pw && ww.W4 ? this._targetBoundingCenter = ww.W4().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, ww.computeWorldMatrix(), this._targetHost = ww, this.Rt = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const Pw = ww,
                Fw = this._getTargetPosition();
              if (Fw && !Uw && Fw.equals(Pw)) return;
              this._targetHost = null, this.Rt = Pw, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            Fw || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const ww = Math.cos(this.alpha),
              Pw = Math.sin(this.alpha),
              Uw = Math.cos(this.beta);
            let Fw = Math.sin(this.beta);
            0 === Fw && (Fw = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const Dw = this._getTargetPosition();
            if (this._computationVector.dUw(this.radius * ww * Fw, this.radius * Uw, this.radius * Pw * Fw), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || pw.o.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), Dw.addToRef(this._computationVector, this._newPosition), this.K4().collisionsEnabled && this.checkCollisions) {
              const ww = this.K4().collisionCoordinator;
              this._collider || (this._collider = ww.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, ww.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.cV(this._newPosition);
              let ww = this.upVector;
              this.allowUpsideDown && Fw < 0 && (ww = ww.EQ()), this._computeViewMatrix(this._position, Dw, ww), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.cV(Dw), this._viewMatrix
          }
          zoomOn(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            ww = ww || this.K4().meshes;
            const Uw = Kw.c.MinMax(ww);
            let Fw = this._calculateLowerRadiusFromModelBoundingSphere(Uw.min, Uw.max);
            if (Fw = Math.max(Math.min(Fw, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = Fw * this.zoomOnFactor, this.mode === nw.c.ORTHOGRAPHIC_CAMERA) {
              const ww = this.K4().jW().getAspectRatio(this),
                Pw = Fw * this.zoomOnFactor / 2;
              this.orthoLeft = -Pw * ww, this.orthoRight = Pw * ww, this.orthoBottom = -Pw, this.orthoTop = Pw
            }
            this.focusOn({
              min: Uw.min,
              max: Uw.max,
              distance: Fw
            }, Pw)
          }
          focusOn(ww) {
            let Pw, Uw, Fw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === ww.min) {
              const Fw = ww || this.K4().meshes;
              Pw = Kw.c.MinMax(Fw), Uw = pw.o.Distance(Pw.min, Pw.max)
            } else {
              Pw = ww, Uw = ww.distance
            }
            this.Rt = Kw.c.Center(Pw), Fw || (this.maxZ = 2 * Uw)
          }
          createRigCamera(Pw, Uw) {
            let Fw = 0;
            switch (this.cameraRigMode) {
              case nw.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case nw.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case nw.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case nw.c.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case nw.c.RIG_MODE_VR:
                Fw = this._cameraRigParams.stereoHalfAngle * (0 === Uw ? 1 : -1);
                break;
              case nw.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                Fw = this._cameraRigParams.stereoHalfAngle * (0 === Uw ? -1 : 1)
            }
            const Dw = new ww(Pw, this.alpha + Fw, this.beta, this.radius, this.Rt, this.K4());
            return Dw._cameraRigParams = {}, Dw.isRigCamera = !0, Dw.rigParent = this, Dw.upVector = this.upVector, Dw.mode = this.mode, Dw.orthoLeft = this.orthoLeft, Dw.orthoRight = this.orthoRight, Dw.orthoBottom = this.orthoBottom, Dw.orthoTop = this.orthoTop, Dw
          }
          _updateRigCameras() {
            const ww = this._rigCameras[0],
              Pw = this._rigCameras[1];
            switch (ww.beta = Pw.beta = this.beta, this.cameraRigMode) {
              case nw.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case nw.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case nw.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case nw.c.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case nw.c.RIG_MODE_VR:
                ww.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Pw.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case nw.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                ww.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Pw.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(ww, Pw) {
            let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const Fw = pw.o.Distance(ww, Pw),
              Dw = this.K4().jW().getAspectRatio(this),
              uw = Math.tan(this.fov / 2),
              jw = uw * Dw,
              ow = .5 * Fw * Uw,
              Lw = ow * Math.sqrt(1 + 1 / (jw * jw)),
              Kw = ow * Math.sqrt(1 + 1 / (uw * uw));
            return Math.max(Lw, Kw)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const jw = "function" === typeof Symbol && Symbol.metadata ? Object.create(Vw[Symbol.metadata] ?? null) : void 0;
          Pw = [(0, uw.D)()], Uw = [(0, uw.D)()], Fw = [(0, uw.D)()], Lw = [(0, uw.D)()], tw = [(0, uw.A)("target")], ew = [(0, uw.r)("targetHost")], Ew = [(0, uw.D)()], Zw = [(0, uw.D)()], aw = [(0, uw.D)()], lw = [(0, uw.D)()], dw = [(0, uw.D)()], Hw = [(0, uw.D)()], qw = [(0, uw.D)()], Mw = [(0, uw.D)()], mw = [(0, uw.D)()], fw = [(0, uw.D)()], Bw = [(0, uw.D)()], zw = [(0, uw.D)()], Yw = [(0, uw.D)()], Sw = [(0, uw.D)()], kw = [(0, uw.A)()], xw = [(0, uw.D)()], Gw = [(0, uw.D)()], yw = [(0, uw.D)()], Rw = [(0, uw.z)()], Ow = [(0, uw.D)()], Tw = [(0, uw.D)()], Jw = [(0, uw.D)()], (0, Dw.g)(ww, null, Ew, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: ww => "inertialAlphaOffset" in ww,
              get: ww => ww.inertialAlphaOffset
            },
            metadata: jw
          }, null, rw), (0, Dw.g)(ww, null, Zw, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: ww => "inertialBetaOffset" in ww,
              get: ww => ww.inertialBetaOffset
            },
            metadata: jw
          }, null, rw), (0, Dw.g)(ww, null, aw, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: ww => "inertialRadiusOffset" in ww,
              get: ww => ww.inertialRadiusOffset
            },
            metadata: jw
          }, null, rw), (0, Dw.g)(ww, null, xw, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: ww => "panningInertia" in ww,
              get: ww => ww.panningInertia
            },
            metadata: jw
          }, null, rw), (0, Dw.g)(ww, null, Gw, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: ww => "zoomToMouseLocation" in ww,
              get: ww => ww.zoomToMouseLocation
            },
            metadata: jw
          }, null, rw), (0, Dw.g)(null, null, Pw, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: ww => "alpha" in ww,
              get: ww => ww.alpha,
              set: (ww, Pw) => {
                ww.alpha = Pw
              }
            },
            metadata: jw
          }, Iw, Xw), (0, Dw.g)(null, null, Uw, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: ww => "beta" in ww,
              get: ww => ww.beta,
              set: (ww, Pw) => {
                ww.beta = Pw
              }
            },
            metadata: jw
          }, Nw, bw), (0, Dw.g)(null, null, Fw, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: ww => "radius" in ww,
              get: ww => ww.radius,
              set: (ww, Pw) => {
                ww.radius = Pw
              }
            },
            metadata: jw
          }, wP, PP), (0, Dw.g)(null, null, Lw, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: ww => "overrideCloneAlphaBetaRadius" in ww,
              get: ww => ww.overrideCloneAlphaBetaRadius,
              set: (ww, Pw) => {
                ww.overrideCloneAlphaBetaRadius = Pw
              }
            },
            metadata: jw
          }, UP, FP), (0, Dw.g)(null, null, tw, {
            kind: "field",
            name: "Rt",
            static: !1,
            private: !1,
            access: {
              has: ww => "Rt" in ww,
              get: ww => ww.Rt,
              set: (ww, Pw) => {
                ww.Rt = Pw
              }
            },
            metadata: jw
          }, DP, uP), (0, Dw.g)(null, null, ew, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: ww => "_targetHost" in ww,
              get: ww => ww._targetHost,
              set: (ww, Pw) => {
                ww._targetHost = Pw
              }
            },
            metadata: jw
          }, jP, pP), (0, Dw.g)(null, null, lw, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ww => "lowerAlphaLimit" in ww,
              get: ww => ww.lowerAlphaLimit,
              set: (ww, Pw) => {
                ww.lowerAlphaLimit = Pw
              }
            },
            metadata: jw
          }, oP, LP), (0, Dw.g)(null, null, dw, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ww => "upperAlphaLimit" in ww,
              get: ww => ww.upperAlphaLimit,
              set: (ww, Pw) => {
                ww.upperAlphaLimit = Pw
              }
            },
            metadata: jw
          }, KP, tP), (0, Dw.g)(null, null, Hw, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ww => "lowerBetaLimit" in ww,
              get: ww => ww.lowerBetaLimit,
              set: (ww, Pw) => {
                ww.lowerBetaLimit = Pw
              }
            },
            metadata: jw
          }, eP, QP), (0, Dw.g)(null, null, qw, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ww => "upperBetaLimit" in ww,
              get: ww => ww.upperBetaLimit,
              set: (ww, Pw) => {
                ww.upperBetaLimit = Pw
              }
            },
            metadata: jw
          }, hP, EP), (0, Dw.g)(null, null, Mw, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ww => "lowerRadiusLimit" in ww,
              get: ww => ww.lowerRadiusLimit,
              set: (ww, Pw) => {
                ww.lowerRadiusLimit = Pw
              }
            },
            metadata: jw
          }, ZP, gP), (0, Dw.g)(null, null, mw, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ww => "upperRadiusLimit" in ww,
              get: ww => ww.upperRadiusLimit,
              set: (ww, Pw) => {
                ww.upperRadiusLimit = Pw
              }
            },
            metadata: jw
          }, WP, nP), (0, Dw.g)(null, null, fw, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: ww => "lowerTargetYLimit" in ww,
              get: ww => ww.lowerTargetYLimit,
              set: (ww, Pw) => {
                ww.lowerTargetYLimit = Pw
              }
            },
            metadata: jw
          }, sP, aP), (0, Dw.g)(null, null, Bw, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: ww => "inertialPanningX" in ww,
              get: ww => ww.inertialPanningX,
              set: (ww, Pw) => {
                ww.inertialPanningX = Pw
              }
            },
            metadata: jw
          }, AP, lP), (0, Dw.g)(null, null, zw, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: ww => "inertialPanningY" in ww,
              get: ww => ww.inertialPanningY,
              set: (ww, Pw) => {
                ww.inertialPanningY = Pw
              }
            },
            metadata: jw
          }, dP, HP), (0, Dw.g)(null, null, Yw, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: ww => "pinchToPanMaxDistance" in ww,
              get: ww => ww.pinchToPanMaxDistance,
              set: (ww, Pw) => {
                ww.pinchToPanMaxDistance = Pw
              }
            },
            metadata: jw
          }, qP, MP), (0, Dw.g)(null, null, Sw, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: ww => "panningDistanceLimit" in ww,
              get: ww => ww.panningDistanceLimit,
              set: (ww, Pw) => {
                ww.panningDistanceLimit = Pw
              }
            },
            metadata: jw
          }, mP, fP), (0, Dw.g)(null, null, kw, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: ww => "panningOriginTarget" in ww,
              get: ww => ww.panningOriginTarget,
              set: (ww, Pw) => {
                ww.panningOriginTarget = Pw
              }
            },
            metadata: jw
          }, BP, zP), (0, Dw.g)(null, null, yw, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: ww => "zoomOnFactor" in ww,
              get: ww => ww.zoomOnFactor,
              set: (ww, Pw) => {
                ww.zoomOnFactor = Pw
              }
            },
            metadata: jw
          }, YP, SP), (0, Dw.g)(null, null, Rw, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: ww => "targetScreenOffset" in ww,
              get: ww => ww.targetScreenOffset,
              set: (ww, Pw) => {
                ww.targetScreenOffset = Pw
              }
            },
            metadata: jw
          }, iP, kP), (0, Dw.g)(null, null, Ow, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: ww => "allowUpsideDown" in ww,
              get: ww => ww.allowUpsideDown,
              set: (ww, Pw) => {
                ww.allowUpsideDown = Pw
              }
            },
            metadata: jw
          }, xP, GP), (0, Dw.g)(null, null, Tw, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: ww => "useInputToRestoreState" in ww,
              get: ww => ww.useInputToRestoreState,
              set: (ww, Pw) => {
                ww.useInputToRestoreState = Pw
              }
            },
            metadata: jw
          }, vP, CP), (0, Dw.g)(null, null, Jw, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: ww => "restoreStateInterpolationFactor" in ww,
              get: ww => ww.restoreStateInterpolationFactor,
              set: (ww, Pw) => {
                ww.restoreStateInterpolationFactor = Pw
              }
            },
            metadata: jw
          }, yP, RP), jw && Object.defineProperty(ww, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: jw
          })
        })(), ww
      })(),
      Rw = !1;
    Rw || (Rw = !0, Lw.d.AddNodeConstructor("ArcRotateCamera", ((ww, Pw) => () => new yw(ww, 0, 0, 1, pw.o.Zero(), Pw))), (0, kw.e)("BABYLON.ArcRotateCamera", yw))
  },
  45601: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => nw
    });
    var Fw = Uw(43112),
      Dw = Uw(43117),
      uw = Uw(42973),
      jw = Uw(43082),
      pw = Uw(43104),
      ow = Uw(45610),
      Lw = Uw(43099),
      Kw = Uw(42913),
      tw = Uw(43140),
      ew = Uw(42905),
      Qw = Uw(42929),
      hw = Uw(43155),
      Ew = Uw(43131),
      Zw = Uw(43184);
    var gw = Uw(42981);
    let Ww = !1;
    let nw = (() => {
        var ww;
        let Pw, Uw, Lw, nw, sw, aw, Aw, lw, dw, Hw = pw.d,
          qw = [],
          Mw = [],
          mw = [],
          fw = [],
          Bw = [],
          zw = [],
          Yw = [],
          Sw = [],
          iw = [],
          kw = [],
          xw = [],
          Gw = [],
          vw = [],
          Cw = [],
          yw = [];
        return ww = class extends Hw {
          set boundingBoxSize(ww) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(ww)) return;
            this._boundingBoxSize = ww;
            const Pw = this.K4();
            Pw && Pw.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(ww) {
            this._rotationY = ww, this.setReflectionTextureMatrix(jw.d.RotationY(this._rotationY))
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
          constructor(ww, Pw) {
            let Uw, Dw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              uw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              pw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Lw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              tw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              nw = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              sw = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              aw = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Aw = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              lw = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              dw = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              Hw = arguments.length > 13 ? arguments[13] : void 0,
              Rw = arguments.length > 14 ? arguments[14] : void 0;
            super(Pw), this._delayedOnLoad = (0, Fw.h)(this, qw), this.onLoadObservable = new Kw.c, this.url = (0, Fw.h)(this, Mw, void 0), this.boundingBoxPosition = ((0, Fw.h)(this, mw), (0, Fw.h)(this, fw, jw.o.Zero())), this._boundingBoxSize = (0, Fw.h)(this, Bw), this._rotationY = 0, this._files = (0, Fw.h)(this, zw, null), this._forcedExtension = ((0, Fw.h)(this, Yw), (0, Fw.h)(this, Sw, null)), this._extensions = ((0, Fw.h)(this, iw), (0, Fw.h)(this, kw, null)), this._textureMatrix = ((0, Fw.h)(this, xw), (0, Fw.h)(this, Gw, void 0)), this._textureMatrixRefraction = ((0, Fw.h)(this, vw), (0, Fw.h)(this, Cw, new jw.d)), this._format = (0, Fw.h)(this, yw), this._buffer = null, Ww || (Ww = !0, gw.c.prototype._partialLoadFile = function(ww, Pw, Uw, Fw) {
              let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(ww, (ww => {
                Uw[Pw] = ww, Uw._internalCount++, 6 === Uw._internalCount && Fw(Uw)
              }), void 0, void 0, !0, ((ww, Pw) => {
                Dw && ww && Dw(ww.status + " " + ww.statusText, Pw)
              }))
            }, gw.c.prototype._cascadeLoadFiles = function(ww, Pw, Uw) {
              let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const Dw = [];
              Dw._internalCount = 0;
              for (let uw = 0; uw < 6; uw++) this._partialLoadFile(Uw[uw], uw, Dw, Pw, Fw)
            }, gw.c.prototype._cascadeLoadImgs = function(ww, Pw, Uw, Fw) {
              let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                uw = arguments.length > 5 ? arguments[5] : void 0;
              const jw = [];
              jw._internalCount = 0;
              for (let pw = 0; pw < 6; pw++) this._partialLoadImg(Fw[pw], pw, jw, ww, Pw, Uw, Dw, uw)
            }, gw.c.prototype._partialLoadImg = function(ww, Pw, Uw, Fw, Dw, uw) {
              let jw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                pw = arguments.length > 7 ? arguments[7] : void 0;
              const ow = (0, Ew.d)();
              (0, hw.l)(ww, (ww => {
                Uw[Pw] = ww, Uw._internalCount++, Fw && Fw.removePendingData(ow), 6 === Uw._internalCount && uw && uw(Dw, Uw)
              }), ((ww, Pw) => {
                Fw && Fw.removePendingData(ow), jw && jw(ww, Pw)
              }), Fw ? Fw.offlineProvider : null, pw), Fw && Fw.addPendingData(ow)
            }, gw.c.prototype.createCubeTextureBase = function(ww, Pw, Uw, Fw) {
              let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                jw = arguments.length > 6 ? arguments[6] : void 0,
                pw = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                ow = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                Lw = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                Kw = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                tw = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                hw = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                Ew = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                gw = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                Ww = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const nw = tw || new ew.e(this, 7);
              nw.isCube = !0, nw.url = ww, nw.generateMipMaps = !Fw, nw._lodGenerationScale = Lw, nw._lodGenerationOffset = Kw, nw._useSRGBBuffer = !!gw && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!Fw), nw !== tw && (nw.label = ww.substring(0, 60)), this._doNotHandleContextLost || (nw._extension = pw, nw._files = Uw, nw._buffer = Ww);
              const sw = ww;
              this._transformTextureUrl && !tw && (ww = this._transformTextureUrl(ww));
              const aw = pw ?? function(ww) {
                  const Pw = ww.split("?")[0],
                    Uw = Pw.lastIndexOf(".");
                  return Uw > -1 ? Pw.substring(Uw).toLowerCase() : ""
                }(ww),
                Aw = (0, Zw.d)(aw),
                lw = (ww, Pw) => {
                  nw.dispose(), uw ? uw(ww, Pw) : ww && Qw.b.Warn(ww)
                },
                dw = (uw, tw) => {
                  ww === sw ? uw && lw(uw.status + " " + uw.statusText, tw) : (Qw.b.Warn(`Failed to load ${ww}, falling back to the ${sw}`), this.createCubeTextureBase(sw, Pw, Uw, !!Fw, Dw, lw, jw, pw, ow, Lw, Kw, nw, hw, Ew, gw, Ww))
                };
              if (Aw) Aw.then((Fw => {
                const uw = ww => {
                  hw && hw(nw, ww), Fw.loadCubeData(ww, nw, ow, Dw, ((ww, Pw) => {
                    lw(ww, Pw)
                  }))
                };
                Ww ? uw(Ww) : Uw && 6 === Uw.length ? Fw.supportCascades ? this._cascadeLoadFiles(Pw, (ww => uw(ww.map((ww => new Uint8Array(ww))))), Uw, lw) : lw("Textures type does not support cascades.") : this._loadFile(ww, (ww => uw(new Uint8Array(ww))), void 0, Pw ? Pw.offlineProvider || null : void 0, !0, dw)
              }));
              else {
                if (!Uw || 0 === Uw.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(Pw, nw, ((ww, Pw) => {
                  Ew && Ew(ww, Pw)
                }), Uw, lw)
              }
              return this._internalTexturesCache.push(nw), nw
            }), this.name = ww, this.url = ww, this._noMipmap = uw, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = jw.d.Identity(), this.coordinatesMode = ow.f.CUBIC_MODE;
            let Ow = null;
            null === Dw || Array.isArray(Dw) ? (this._noMipmap = uw, this._format = nw, this._createPolynomials = Aw, Uw = Dw, this._loaderOptions = Hw, this._useSRGBBuffer = Rw, this._lodScale = lw, this._lodOffset = dw) : (Uw = Dw.extensions ?? null, this._noMipmap = Dw.noMipmap ?? !1, pw = Dw.files ?? null, Ow = Dw.buffer ?? null, this._format = Dw.format ?? 5, sw = Dw.prefiltered ?? !1, aw = Dw.forcedExtension ?? null, this._createPolynomials = Dw.createPolynomials ?? !1, this._lodScale = Dw.lodScale ?? .8, this._lodOffset = Dw.lodOffset ?? 0, this._loaderOptions = Dw.loaderOptions, this._useSRGBBuffer = Dw.useSRGBBuffer, this._sphericalPolynomialTargetSize = Dw.sphericalPolynomialTargetSize ?? 0, Lw = Dw.onLoad ?? null, tw = Dw.onError ?? null), (ww || pw) && this.updateURL(ww, aw, Lw, sw, tw, Uw, this.K4()?.useDelayedTextureLoading, pw, Ow)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              jw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              pw = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              ow = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = ww), this.url = ww, Pw && (this._forcedExtension = Pw);
            const Lw = ww.lastIndexOf("."),
              Kw = Pw || (Lw > -1 ? ww.substring(Lw).toLowerCase() : ""),
              tw = 0 === Kw.indexOf(".dds"),
              ew = 0 === Kw.indexOf(".env"),
              Qw = 0 === Kw.indexOf(".basis");
            if (ew ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = Fw, Fw && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), pw) this._files = pw;
            else if (Qw || ew || tw || uw || (uw = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, uw) {
              for (let Pw = 0; Pw < uw.length; Pw++) this._files.push(ww + uw[Pw]);
              this._extensions = uw
            }
            this._buffer = ow, jw ? (this.delayLoadState = 4, this._delayedOnLoad = Uw, this._delayedOnError = Dw) : this._loadTexture(Uw, Dw)
          }
          delayLoad(ww) {
            4 === this.delayLoadState && (ww && (this._forcedExtension = ww), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(ww) {
            if (ww.updateFlag === this._textureMatrix.updateFlag) return;
            if (ww.isIdentity() !== this._textureMatrix.isIdentity() && this.K4()?.markAllMaterialsAsDirty(1, (ww => -1 !== ww.getActiveTextures().indexOf(this))), this._textureMatrix = ww, !this.K4()?.useRightHandedSystem) return;
            const Pw = jw.m.FY[0],
              Uw = jw.m.Quaternion[0],
              Fw = jw.m.FY[1];
            this._textureMatrix.decompose(Pw, Uw, Fw), Uw.z *= -1, Uw.w *= -1, jw.d.ComposeToRef(Pw, Uw, Fw, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.K4()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const Uw = this.K4(),
              Fw = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const Dw = () => {
                this.onLoadObservable.notifyObservers(this), Fw && (Fw.dispose(), this.K4()?.markAllMaterialsAsDirty(1)), ww && ww()
              },
              jw = (ww, Uw) => {
                this._loadingError = !0, this._errorObject = {
                  message: ww,
                  exception: Uw
                }, Pw && Pw(ww, Uw), ow.f.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? uw.c.SetImmediate((() => Dw())) : this._texture.onLoadedObservable.add((() => Dw())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, Uw, this._lodScale, this._lodOffset, ww, jw, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, Uw, this._files, this._noMipmap, ww, jw, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let Pw = 0;
            const Uw = this.irradianceTexture,
              Fw = tw.c.Clone((() => {
                const Uw = new ww(this.url, this.K4() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return Pw = Uw.uniqueId, Uw
              }), this);
            return Fw.uniqueId = Pw, Uw && !this.irradianceTexture && (this.irradianceTexture = Uw), Fw
          }
        }, (() => {
          const uw = "function" === typeof Symbol && Symbol.metadata ? Object.create(Hw[Symbol.metadata] ?? null) : void 0;
          Pw = [(0, Dw.D)()], Uw = [(0, Dw.A)()], Lw = [(0, Dw.A)()], nw = [(0, Dw.D)("rotationY")], sw = [(0, Dw.D)("files")], aw = [(0, Dw.D)("forcedExtension")], Aw = [(0, Dw.D)("extensions")], lw = [(0, Dw.q)("textureMatrix")], dw = [(0, Dw.q)("textureMatrixRefraction")], (0, Fw.g)(ww, null, Lw, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: ww => "boundingBoxSize" in ww,
              get: ww => ww.boundingBoxSize
            },
            metadata: uw
          }, null, qw), (0, Fw.g)(ww, null, nw, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: ww => "rotationY" in ww,
              set: (ww, Pw) => {
                ww.rotationY = Pw
              }
            },
            metadata: uw
          }, null, qw), (0, Fw.g)(null, null, Pw, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ww => "url" in ww,
              get: ww => ww.url,
              set: (ww, Pw) => {
                ww.url = Pw
              }
            },
            metadata: uw
          }, Mw, mw), (0, Fw.g)(null, null, Uw, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: ww => "boundingBoxPosition" in ww,
              get: ww => ww.boundingBoxPosition,
              set: (ww, Pw) => {
                ww.boundingBoxPosition = Pw
              }
            },
            metadata: uw
          }, fw, Bw), (0, Fw.g)(null, null, sw, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: ww => "_files" in ww,
              get: ww => ww._files,
              set: (ww, Pw) => {
                ww._files = Pw
              }
            },
            metadata: uw
          }, zw, Yw), (0, Fw.g)(null, null, aw, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: ww => "_forcedExtension" in ww,
              get: ww => ww._forcedExtension,
              set: (ww, Pw) => {
                ww._forcedExtension = Pw
              }
            },
            metadata: uw
          }, Sw, iw), (0, Fw.g)(null, null, Aw, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: ww => "_extensions" in ww,
              get: ww => ww._extensions,
              set: (ww, Pw) => {
                ww._extensions = Pw
              }
            },
            metadata: uw
          }, kw, xw), (0, Fw.g)(null, null, lw, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: ww => "_textureMatrix" in ww,
              get: ww => ww._textureMatrix,
              set: (ww, Pw) => {
                ww._textureMatrix = Pw
              }
            },
            metadata: uw
          }, Gw, vw), (0, Fw.g)(null, null, dw, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: ww => "_textureMatrixRefraction" in ww,
              get: ww => ww._textureMatrixRefraction,
              set: (ww, Pw) => {
                ww._textureMatrixRefraction = Pw
              }
            },
            metadata: uw
          }, Cw, yw), uw && Object.defineProperty(ww, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: uw
          })
        })(), ww
      })(),
      sw = !1;

    function aw(ww, Pw, Uw) {
      let Fw = "";
      for (const Dw of ww) Fw += Dw;
      return new nw(Fw, Pw, null, Uw, ww)
    }

    function Aw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Fw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Dw = Pw.useDelayedTextureLoading;
      Pw.useDelayedTextureLoading = !1;
      const uw = new nw(ww, Pw, null, !1, null, null, null, void 0, !0, Uw, Fw);
      return Pw.useDelayedTextureLoading = Dw, uw
    }

    function lw(ww, Pw, Uw) {
      const Fw = tw.c.Parse((() => {
        let Fw = !1;
        return ww.prefiltered && (Fw = ww.prefiltered), new nw(Uw + (ww.url ?? ww.name), Pw, ww.extensions, !1, ww.files || null, null, null, void 0, Fw, ww.forcedExtension)
      }), ww, Pw);
      if (ww.boundingBoxPosition && (Fw.boundingBoxPosition = jw.o.FromArray(ww.boundingBoxPosition)), ww.boundingBoxSize && (Fw.boundingBoxSize = jw.o.FromArray(ww.boundingBoxSize)), ww.animations)
        for (let Dw = 0; Dw < ww.animations.length; Dw++) {
          const Pw = ww.animations[Dw],
            Uw = (0, Lw.b)("BABYLON.Animation");
          Uw && Fw.animations.push(Uw.Parse(Pw))
        }
      return Fw
    }
    sw || (sw = !0, nw.CreateFromImages = aw, nw.CreateFromPrefilteredData = Aw, nw.Parse = lw, ow.f._CubeTextureParser = lw, (0, Lw.e)("BABYLON.CubeTexture", nw))
  },
  45652: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Lw
    });
    var Fw = Uw(42929),
      Dw = Uw(45610),
      uw = Uw(43028),
      jw = Uw(42920),
      pw = Uw(42905);
    let ow = !1;
    class Lw extends Dw.f {
      constructor(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Lw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Kw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          tw = arguments.length > 6 ? arguments[6] : void 0;
        const ew = !Uw || Uw._isScene;
        super(null, ew ? Uw : Uw?.OF, ew ? !Fw : Uw, tw, Lw, void 0, void 0, void 0, void 0, Kw), ow || (ow = !0, jw.ThinEngine.prototype.createDynamicTexture = function(ww, Pw, Uw, Fw) {
          const Dw = new pw.e(this, 4);
          return Dw.baseWidth = ww, Dw.baseHeight = Pw, Uw && (ww = this.needPOTTextures ? (0, uw.e)(ww, this._caps.maxTextureSize) : ww, Pw = this.needPOTTextures ? (0, uw.e)(Pw, this._caps.maxTextureSize) : Pw), Dw.width = ww, Dw.height = Pw, Dw.isReady = !1, Dw.generateMipMaps = Uw, Dw.samplingMode = Fw, this.updateTextureSamplingMode(Fw, Dw), this._internalTexturesCache.push(Dw), Dw
        }, jw.ThinEngine.prototype.updateDynamicTexture = function(ww, Pw, Uw) {
          let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Dw = arguments.length > 4 ? arguments[4] : void 0,
            uw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!ww) return;
          const jw = this._gl,
            pw = jw.TEXTURE_2D,
            ow = this._bindTextureDirectly(pw, ww, !0, uw);
          this._unpackFlipY(void 0 === Uw ? ww.invertY : Uw), Fw && jw.pixelStorei(jw.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const Lw = this._getWebGLTextureType(ww.type),
            Kw = this._getInternalFormat(Dw || ww.format),
            tw = this._getRGBABufferInternalSizedFormat(ww.type, Kw);
          jw.texImage2D(pw, 0, tw, Kw, Lw, Pw), ww.generateMipMaps && jw.generateMipmap(pw), ow || this._bindTextureDirectly(pw, null), Fw && jw.pixelStorei(jw.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), Dw && (ww.format = Dw), ww._dynamicTextureSource = Pw, ww._premulAlpha = Fw, ww.invertY = Uw || !1, ww.isReady = !0
        }), this.name = ww, this.wrapU = Dw.f.CLAMP_ADDRESSMODE, this.wrapV = Dw.f.CLAMP_ADDRESSMODE, this._generateMipMaps = Fw;
        const Qw = this._getEngine();
        if (!Qw) return;
        if (Pw.getContext) this._canvas = Pw, this._ownCanvas = !1, this._texture = Qw.createDynamicTexture(this._canvas.width, this._canvas.height, Fw, Lw);
        else {
          this._canvas = Qw.createCanvas(1, 1), this._ownCanvas = !0;
          const ww = Pw;
          ww.width || 0 === ww.width ? this._texture = Qw.createDynamicTexture(ww.width, ww.height, Fw, Lw) : this._texture = Qw.createDynamicTexture(Pw, Pw, Fw, Lw)
        }
        const hw = this.getSize();
        this._canvas.width !== hw.width && (this._canvas.width = hw.width), this._canvas.height !== hw.height && (this._canvas.height = hw.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(ww) {
        this._canvas.width = ww.width, this._canvas.height = ww.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(ww.width, ww.height, this._generateMipMaps, this.samplingMode)
      }
      scale(ww) {
        const Pw = this.getSize();
        Pw.width *= ww, Pw.height *= ww, this._recreate(Pw)
      }
      scaleTo(ww, Pw) {
        const Uw = this.getSize();
        Uw.width = ww, Uw.height = Pw, this._recreate(Uw)
      }
      getContext() {
        return this._context
      }
      clear(ww) {
        const Pw = this.getSize();
        ww && (this._context.fillStyle = ww), this._context.clearRect(0, 0, Pw.width, Pw.height)
      }
      update(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === ww || ww, Pw, this._format || void 0, void 0, Uw)
      }
      drawText(ww, Pw, Uw, Fw, Dw, uw, jw) {
        let pw = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const ow = this.getSize();
        if (uw && (this._context.fillStyle = uw, this._context.fillRect(0, 0, ow.width, ow.height)), this._context.font = Fw, null === Pw || void 0 === Pw) {
          const Uw = this._context.measureText(ww);
          Pw = (ow.width - Uw.width) / 2
        }
        if (null === Uw || void 0 === Uw) {
          const ww = parseInt(Fw.replace(/\D/g, ""));
          Uw = ow.height / 2 + ww / 3.65
        }
        this._context.fillStyle = Dw || "", this._context.fillText(ww, Pw, Uw), pw && this.update(jw)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const ww = this.K4();
        if (!ww) return this;
        const Pw = this.getSize(),
          Uw = new Lw(this.name, Pw, ww, this._generateMipMaps);
        return Uw.hasAlpha = this.hasAlpha, Uw.level = this.level, Uw.wrapU = this.wrapU, Uw.wrapV = this.wrapV, Uw
      }
      serialize() {
        const ww = this.K4();
        ww && !ww.isReady() && Fw.b.Warn("The scene must be ready before serializing the dynamic texture");
        const Pw = super.serialize();
        return Lw._IsCanvasElement(this._canvas) && (Pw.base64String = this._canvas.toDataURL()), Pw.invertY = this._invertY, Pw.samplingMode = this.samplingMode, Pw
      }
      static _IsCanvasElement(ww) {
        return void 0 !== ww.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  45631: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(45610);
    class Dw extends Fw.f {
      get depth() {
        return this._depth
      }
      constructor(ww, Pw, Uw, Dw, uw, jw) {
        let pw = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          ow = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          Lw = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Fw.f.TRILINEAR_SAMPLINGMODE,
          Kw = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          tw = arguments.length > 10 ? arguments[10] : void 0,
          ew = arguments.length > 11 ? arguments[11] : void 0;
        super(null, jw, !pw, ow), this.format = uw, this._texture = jw.jW().createRawTexture2DArray(ww, Pw, Uw, Dw, uw, pw, ow, Lw, null, Kw, tw ?? 0, ew), this._depth = Dw, this.is2DArray = !0
      }
      update(ww) {
        this.updateMipLevel(ww, 0)
      }
      updateMipLevel(ww, Pw) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, ww, this._texture.format, this._texture.invertY, null, this._texture.type, Pw)
      }
      static CreateRGBATexture(ww, Pw, Uw, Fw, uw) {
        return new Dw(ww, Pw, Uw, Fw, 5, uw, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  45619: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw.f
    });
    var Fw = Uw(45610);
    (0, Fw.e)()
  },
  45626: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw.d
    });
    var Fw = Uw(43475);
    (0, Fw.e)()
  },
  45584: (ww, Pw, Uw) => {
    (0, Uw(43575).e)()
  },
  45646: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw.c
    });
    var Fw = Uw(43517);
    (0, Fw.e)()
  },
  44694: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw.h
    });
    var Fw = Uw(43563);
    (0, Fw.e)()
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);