/*! For license information please see u5xdw.298.cf3e1c83.chunk.js.LICENSE.txt */
export const id = 298;
export const ids = [298];
export const modules = {
  43200: rr => {
    rr.exports = function(rr) {
      return null != rr && null != rr.constructor && "function" === typeof rr.constructor.isBuffer && rr.constructor.isBuffer(rr)
    }
  },
  43181: (rr, Wr, or) => {
    var mr = or(43189),
      xr = or(43191),
      Vr = or(43200);
    or.g.__TYPEDARRAY_POOL || (or.g.__TYPEDARRAY_POOL = {
      UINT8: xr([32, 0]),
      UINT16: xr([32, 0]),
      UINT32: xr([32, 0]),
      INT8: xr([32, 0]),
      INT16: xr([32, 0]),
      INT32: xr([32, 0]),
      FLOAT: xr([32, 0]),
      DOUBLE: xr([32, 0]),
      DATA: xr([32, 0]),
      UINT8C: xr([32, 0]),
      BUFFER: xr([32, 0])
    });
    var Zr = "undefined" !== typeof Uint8ClampedArray,
      dr = or.g.__TYPEDARRAY_POOL;
    dr.UINT8C || (dr.UINT8C = xr([32, 0])), dr.BUFFER || (dr.BUFFER = xr([32, 0]));
    var Rr = dr.DATA,
      gr = dr.BUFFER;

    function Xr(rr) {
      if (rr) {
        var Wr = rr.length || rr.byteLength,
          or = mr.log2(Wr);
        Rr[or].push(rr)
      }
    }

    function nr(rr) {
      rr = mr.nextPow2(rr);
      var Wr = mr.log2(rr),
        or = Rr[Wr];
      return or.length > 0 ? or.pop() : new ArrayBuffer(rr)
    }

    function Sr(rr) {
      return new Uint8Array(nr(rr), 0, rr)
    }

    function Er(rr) {
      return new Uint16Array(nr(2 * rr), 0, rr)
    }

    function Br(rr) {
      return new Uint32Array(nr(4 * rr), 0, rr)
    }

    function Nr(rr) {
      return new Int8Array(nr(rr), 0, rr)
    }

    function Ur(rr) {
      return new Int16Array(nr(2 * rr), 0, rr)
    }

    function zr(rr) {
      return new Int32Array(nr(4 * rr), 0, rr)
    }

    function Dr(rr) {
      return new Float32Array(nr(4 * rr), 0, rr)
    }

    function pr(rr) {
      return new Float64Array(nr(8 * rr), 0, rr)
    }

    function Kr(rr) {
      return Zr ? new Uint8ClampedArray(nr(rr), 0, rr) : Sr(rr)
    }

    function Lr(rr) {
      return new DataView(nr(rr), 0, rr)
    }
    Wr.free = function(rr) {
      if (Vr(rr)) gr[mr.log2(rr.length)].push(rr);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(rr) && (rr = rr.buffer), !rr) return;
        var Wr = rr.length || rr.byteLength,
          or = 0 | mr.log2(Wr);
        Rr[or].push(rr)
      }
    }, Wr.freeUint8 = Wr.freeUint16 = Wr.freeUint32 = Wr.freeInt8 = Wr.freeInt16 = Wr.freeInt32 = Wr.freeFloat32 = Wr.freeFloat = Wr.freeFloat64 = Wr.freeDouble = Wr.freeUint8Clamped = Wr.freeDataView = function(rr) {
      Xr(rr.buffer)
    }, Wr.freeArrayBuffer = Xr, Wr.freeBuffer = function(rr) {
      gr[mr.log2(rr.length)].push(rr)
    }, Wr.malloc = function(rr, Wr) {
      if (void 0 === Wr || "arraybuffer" === Wr) return nr(rr);
      switch (Wr) {
        case "uint8":
          return Sr(rr);
        case "uint16":
          return Er(rr);
        case "uint32":
          return Br(rr);
        case "int8":
          return Nr(rr);
        case "int16":
          return Ur(rr);
        case "int32":
          return zr(rr);
        case "float":
        case "float32":
          return Dr(rr);
        case "double":
        case "float64":
          return pr(rr);
        case "uint8_clamped":
          return Kr(rr);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return Lr(rr);
        default:
          return null
      }
      return null
    }, Wr.mallocArrayBuffer = nr, Wr.mallocUint8 = Sr, Wr.mallocUint16 = Er, Wr.mallocUint32 = Br, Wr.mallocInt8 = Nr, Wr.mallocInt16 = Ur, Wr.mallocInt32 = zr, Wr.mallocFloat32 = Wr.mallocFloat = Dr, Wr.mallocFloat64 = Wr.mallocDouble = pr, Wr.mallocUint8Clamped = Kr, Wr.mallocDataView = Lr, Wr.clearCache = function() {
      for (var rr = 0; rr < 32; ++rr) dr.UINT8[rr].length = 0, dr.UINT16[rr].length = 0, dr.UINT32[rr].length = 0, dr.INT8[rr].length = 0, dr.INT16[rr].length = 0, dr.INT32[rr].length = 0, dr.FLOAT[rr].length = 0, dr.DOUBLE[rr].length = 0, dr.UINT8C[rr].length = 0, Rr[rr].length = 0, gr[rr].length = 0
    }
  },
  43189: (rr, Wr) => {
    function or(rr) {
      var Wr = 32;
      return (rr &= -rr) && Wr--, 65535 & rr && (Wr -= 16), 16711935 & rr && (Wr -= 8), 252645135 & rr && (Wr -= 4), 858993459 & rr && (Wr -= 2), 1431655765 & rr && (Wr -= 1), Wr
    }
    Wr.INT_BITS = 32, Wr.INT_MAX = 2147483647, Wr.INT_MIN = -1 << 31, Wr.sign = function(rr) {
      return (rr > 0) - (rr < 0)
    }, Wr.abs = function(rr) {
      var Wr = rr >> 31;
      return (rr ^ Wr) - Wr
    }, Wr.min = function(rr, Wr) {
      return Wr ^ (rr ^ Wr) & -(rr < Wr)
    }, Wr.max = function(rr, Wr) {
      return rr ^ (rr ^ Wr) & -(rr < Wr)
    }, Wr.isPow2 = function(rr) {
      return !(rr & rr - 1) && !!rr
    }, Wr.log2 = function(rr) {
      var Wr, or;
      return Wr = (rr > 65535) << 4, Wr |= or = ((rr >>>= Wr) > 255) << 3, Wr |= or = ((rr >>>= or) > 15) << 2, (Wr |= or = ((rr >>>= or) > 3) << 1) | (rr >>>= or) >> 1
    }, Wr.log10 = function(rr) {
      return rr >= 1e9 ? 9 : rr >= 1e8 ? 8 : rr >= 1e7 ? 7 : rr >= 1e6 ? 6 : rr >= 1e5 ? 5 : rr >= 1e4 ? 4 : rr >= 1e3 ? 3 : rr >= 100 ? 2 : rr >= 10 ? 1 : 0
    }, Wr.popCount = function(rr) {
      return 16843009 * ((rr = (858993459 & (rr -= rr >>> 1 & 1431655765)) + (rr >>> 2 & 858993459)) + (rr >>> 4) & 252645135) >>> 24
    }, Wr.countTrailingZeros = or, Wr.nextPow2 = function(rr) {
      return rr += 0 === rr, --rr, rr |= rr >>> 1, rr |= rr >>> 2, rr |= rr >>> 4, rr |= rr >>> 8, (rr |= rr >>> 16) + 1
    }, Wr.prevPow2 = function(rr) {
      return rr |= rr >>> 1, rr |= rr >>> 2, rr |= rr >>> 4, rr |= rr >>> 8, (rr |= rr >>> 16) - (rr >>> 1)
    }, Wr.parity = function(rr) {
      return rr ^= rr >>> 16, rr ^= rr >>> 8, rr ^= rr >>> 4, 27030 >>> (rr &= 15) & 1
    };
    var mr = new Array(256);
    ! function(rr) {
      for (var Wr = 0; Wr < 256; ++Wr) {
        var or = Wr,
          mr = Wr,
          xr = 7;
        for (or >>>= 1; or; or >>>= 1) mr <<= 1, mr |= 1 & or, --xr;
        rr[Wr] = mr << xr & 255
      }
    }(mr), Wr.reverse = function(rr) {
      return mr[255 & rr] << 24 | mr[rr >>> 8 & 255] << 16 | mr[rr >>> 16 & 255] << 8 | mr[rr >>> 24 & 255]
    }, Wr.interleave2 = function(rr, Wr) {
      return (rr = 1431655765 & ((rr = 858993459 & ((rr = 252645135 & ((rr = 16711935 & ((rr &= 65535) | rr << 8)) | rr << 4)) | rr << 2)) | rr << 1)) | (Wr = 1431655765 & ((Wr = 858993459 & ((Wr = 252645135 & ((Wr = 16711935 & ((Wr &= 65535) | Wr << 8)) | Wr << 4)) | Wr << 2)) | Wr << 1)) << 1
    }, Wr.deinterleave2 = function(rr, Wr) {
      return (rr = 65535 & ((rr = 16711935 & ((rr = 252645135 & ((rr = 858993459 & ((rr = rr >>> Wr & 1431655765) | rr >>> 1)) | rr >>> 2)) | rr >>> 4)) | rr >>> 16)) << 16 >> 16
    }, Wr.interleave3 = function(rr, Wr, or) {
      return rr = 1227133513 & ((rr = 3272356035 & ((rr = 251719695 & ((rr = 4278190335 & ((rr &= 1023) | rr << 16)) | rr << 8)) | rr << 4)) | rr << 2), (rr |= (Wr = 1227133513 & ((Wr = 3272356035 & ((Wr = 251719695 & ((Wr = 4278190335 & ((Wr &= 1023) | Wr << 16)) | Wr << 8)) | Wr << 4)) | Wr << 2)) << 1) | (or = 1227133513 & ((or = 3272356035 & ((or = 251719695 & ((or = 4278190335 & ((or &= 1023) | or << 16)) | or << 8)) | or << 4)) | or << 2)) << 2
    }, Wr.deinterleave3 = function(rr, Wr) {
      return (rr = 1023 & ((rr = 4278190335 & ((rr = 251719695 & ((rr = 3272356035 & ((rr = rr >>> Wr & 1227133513) | rr >>> 2)) | rr >>> 4)) | rr >>> 8)) | rr >>> 16)) << 22 >> 22
    }, Wr.nextCombination = function(rr) {
      var Wr = rr | rr - 1;
      return Wr + 1 | (~Wr & -~Wr) - 1 >>> or(rr) + 1
    }
  },
  43174: (rr, Wr, or) => {
    rr.exports = function(rr, Wr, or) {
      switch (arguments.length) {
        case 1:
          return mr = [], gr(xr = rr, xr, Xr, !0), mr;
        case 2:
          return "function" === typeof Wr ? gr(rr, rr, Wr, !0) : function(rr, Wr) {
            return mr = [], gr(rr, Wr, Xr, !1), mr
          }(rr, Wr);
        case 3:
          return gr(rr, Wr, or, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var xr
    };
    var mr, xr = or(43181),
      Vr = or(43206),
      Zr = or(43211);

    function dr(rr, Wr) {
      for (var or = 0; or < rr; ++or)
        if (!(Wr[or] <= Wr[or + rr])) return !0;
      return !1
    }

    function Rr(rr, Wr, or, mr) {
      for (var xr = 0, Vr = 0, Zr = 0, Rr = rr.length; Zr < Rr; ++Zr) {
        var gr = rr[Zr];
        if (!dr(Wr, gr)) {
          for (var Xr = 0; Xr < 2 * Wr; ++Xr) or[xr++] = gr[Xr];
          mr[Vr++] = Zr
        }
      }
      return Vr
    }

    function gr(rr, Wr, or, mr) {
      var dr = rr.length,
        gr = Wr.length;
      if (!(dr <= 0 || gr <= 0)) {
        var Xr = rr[0].length >>> 1;
        if (!(Xr <= 0)) {
          var nr, Sr = xr.mallocDouble(2 * Xr * dr),
            Er = xr.mallocInt32(dr);
          if ((dr = Rr(rr, Xr, Sr, Er)) > 0) {
            if (1 === Xr && mr) Vr.init(dr), nr = Vr.sweepComplete(Xr, or, 0, dr, Sr, Er, 0, dr, Sr, Er);
            else {
              var Br = xr.mallocDouble(2 * Xr * gr),
                Nr = xr.mallocInt32(gr);
              (gr = Rr(Wr, Xr, Br, Nr)) > 0 && (Vr.init(dr + gr), nr = 1 === Xr ? Vr.sweepBipartite(Xr, or, 0, dr, Sr, Er, 0, gr, Br, Nr) : Zr(Xr, or, mr, dr, Sr, Er, gr, Br, Nr), xr.free(Br), xr.free(Nr))
            }
            xr.free(Sr), xr.free(Er)
          }
          return nr
        }
      }
    }

    function Xr(rr, Wr) {
      mr.push([rr, Wr])
    }
  },
  43215: (rr, Wr) => {
    var or = "d",
      mr = "ax",
      xr = "fp",
      Vr = "es",
      Zr = "rs",
      dr = "re",
      Rr = "rb",
      gr = "bs",
      Xr = "be",
      nr = "bb",
      Sr = [or, mr, "vv", Zr, dr, Rr, "ri", gr, Xr, nr, "bi"];

    function Er(rr) {
      var Wr = "bruteForce" + (rr ? "Full" : "Partial"),
        mr = [],
        Zr = Sr.slice();
      rr || Zr.splice(3, 0, xr);
      var dr = ["function " + Wr + "(" + Zr.join() + "){"];

      function Rr(Wr, xr) {
        var Zr = function(rr, Wr, mr) {
          var xr = "bruteForce" + (rr ? "Red" : "Blue") + (Wr ? "Flip" : "") + (mr ? "Full" : ""),
            Zr = ["function ", xr, "(", Sr.join(), "){", "var ", Vr, "=2*", or, ";"],
            dr = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            Rr = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (mr ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return rr ? Zr.push(dr, "Q", ":", Rr) : Zr.push(Rr, "Q", ":", dr), mr ? Zr.push("if(y1<x0||x1<y0)continue;") : Wr ? Zr.push("if(y0<=x0||x1<y0)continue;") : Zr.push("if(y0<x0||x1<y0)continue;"), Zr.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), Wr ? Zr.push("yi,xi") : Zr.push("xi,yi"), Zr.push(");if(rv!==void 0)return rv;}}}"), {
            name: xr,
            code: Zr.join("")
          }
        }(Wr, xr, rr);
        mr.push(Zr.code), dr.push("return " + Zr.name + "(" + Sr.join() + ");")
      }
      dr.push("if(re-rs>be-bs){"), rr ? (Rr(!0, !1), dr.push("}else{"), Rr(!1, !1)) : (dr.push("if(fp){"), Rr(!0, !0), dr.push("}else{"), Rr(!0, !1), dr.push("}}else{if(fp){"), Rr(!1, !0), dr.push("}else{"), Rr(!1, !1), dr.push("}")), dr.push("}}return " + Wr);
      var gr = mr.join("") + dr.join("");
      return new Function(gr)()
    }
    Wr.partial = Er(!1), Wr.full = Er(!0)
  },
  43211: (rr, Wr, or) => {
    rr.exports = function(rr, Wr, or, Vr, Xr, Ar, fr, wr, Or) {
      ! function(rr, Wr) {
        var or = 8 * xr.log2(Wr + 1) * (rr + 1) | 0,
          Vr = xr.nextPow2(Kr * or);
        lr.length < Vr && (mr.free(lr), lr = mr.mallocInt32(Vr));
        var Zr = xr.nextPow2(Lr * or);
        Qr.length < Zr && (mr.free(Qr), Qr = mr.mallocDouble(Zr))
      }(rr, Vr + fr);
      var kr, hr = 0,
        cr = 2 * rr;
      Fr(hr++, 0, 0, Vr, 0, fr, or ? 16 : 0, -1 / 0, 1 / 0), or || Fr(hr++, 0, 0, fr, 0, Vr, 1, -1 / 0, 1 / 0);
      for (; hr > 0;) {
        var br = (hr -= 1) * Kr,
          Gr = lr[br],
          tr = lr[br + 1],
          er = lr[br + 2],
          Ir = lr[br + 3],
          vr = lr[br + 4],
          Mr = lr[br + 5],
          Jr = hr * Lr,
          qr = Qr[Jr],
          Hr = Qr[Jr + 1],
          ur = 1 & Mr,
          Tr = !!(16 & Mr),
          Yr = Xr,
          sr = Ar,
          yr = wr,
          ir = Or;
        if (ur && (Yr = wr, sr = Or, yr = Xr, ir = Ar), !(2 & Mr && tr >= (er = Ur(rr, Gr, tr, er, Yr, sr, Hr))) && !(4 & Mr && (tr = zr(rr, Gr, tr, er, Yr, sr, qr)) >= er)) {
          var Pr = er - tr,
            jr = vr - Ir;
          if (Tr) {
            if (rr * Pr * (Pr + jr) < Er) {
              if (void 0 !== (kr = Rr.scanComplete(rr, Gr, Wr, tr, er, Yr, sr, Ir, vr, yr, ir))) return kr;
              continue
            }
          } else {
            if (rr * Math.min(Pr, jr) < nr) {
              if (void 0 !== (kr = Zr(rr, Gr, Wr, ur, tr, er, Yr, sr, Ir, vr, yr, ir))) return kr;
              continue
            }
            if (rr * Pr * jr < Sr) {
              if (void 0 !== (kr = Rr.scanBipartite(rr, Gr, Wr, ur, tr, er, Yr, sr, Ir, vr, yr, ir))) return kr;
              continue
            }
          }
          var rW = Br(rr, Gr, tr, er, Yr, sr, qr, Hr);
          if (tr < rW)
            if (rr * (rW - tr) < nr) {
              if (void 0 !== (kr = dr(rr, Gr + 1, Wr, tr, rW, Yr, sr, Ir, vr, yr, ir))) return kr
            } else if (Gr === rr - 2) {
            if (void 0 !== (kr = ur ? Rr.sweepBipartite(rr, Wr, Ir, vr, yr, ir, tr, rW, Yr, sr) : Rr.sweepBipartite(rr, Wr, tr, rW, Yr, sr, Ir, vr, yr, ir))) return kr
          } else Fr(hr++, Gr + 1, tr, rW, Ir, vr, ur, -1 / 0, 1 / 0), Fr(hr++, Gr + 1, Ir, vr, tr, rW, 1 ^ ur, -1 / 0, 1 / 0);
          if (rW < er) {
            var WW = gr(rr, Gr, Ir, vr, yr, ir),
              oW = yr[cr * WW + Gr],
              mW = Nr(rr, Gr, WW, vr, yr, ir, oW);
            if (mW < vr && Fr(hr++, Gr, rW, er, mW, vr, (4 | ur) + (Tr ? 16 : 0), oW, Hr), Ir < WW && Fr(hr++, Gr, rW, er, Ir, WW, (2 | ur) + (Tr ? 16 : 0), qr, oW), WW + 1 === mW) {
              if (void 0 !== (kr = Tr ? Cr(rr, Gr, Wr, rW, er, Yr, sr, WW, yr, ir[WW]) : ar(rr, Gr, Wr, ur, rW, er, Yr, sr, WW, yr, ir[WW]))) return kr
            } else if (WW < mW) {
              var xW;
              if (Tr) {
                if (rW < (xW = Dr(rr, Gr, rW, er, Yr, sr, oW))) {
                  var VW = Nr(rr, Gr, rW, xW, Yr, sr, oW);
                  if (Gr === rr - 2) {
                    if (rW < VW && void 0 !== (kr = Rr.sweepComplete(rr, Wr, rW, VW, Yr, sr, WW, mW, yr, ir))) return kr;
                    if (VW < xW && void 0 !== (kr = Rr.sweepBipartite(rr, Wr, VW, xW, Yr, sr, WW, mW, yr, ir))) return kr
                  } else rW < VW && Fr(hr++, Gr + 1, rW, VW, WW, mW, 16, -1 / 0, 1 / 0), VW < xW && (Fr(hr++, Gr + 1, VW, xW, WW, mW, 0, -1 / 0, 1 / 0), Fr(hr++, Gr + 1, WW, mW, VW, xW, 1, -1 / 0, 1 / 0))
                }
              } else rW < (xW = ur ? pr(rr, Gr, rW, er, Yr, sr, oW) : Dr(rr, Gr, rW, er, Yr, sr, oW)) && (Gr === rr - 2 ? kr = ur ? Rr.sweepBipartite(rr, Wr, WW, mW, yr, ir, rW, xW, Yr, sr) : Rr.sweepBipartite(rr, Wr, rW, xW, Yr, sr, WW, mW, yr, ir) : (Fr(hr++, Gr + 1, rW, xW, WW, mW, ur, -1 / 0, 1 / 0), Fr(hr++, Gr + 1, WW, mW, rW, xW, 1 ^ ur, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var mr = or(43181),
      xr = or(43189),
      Vr = or(43215),
      Zr = Vr.partial,
      dr = Vr.full,
      Rr = or(43206),
      gr = or(43220),
      Xr = or(43225),
      nr = 128,
      Sr = 1 << 22,
      Er = 1 << 22,
      Br = Xr("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      Nr = Xr("lo===p0", ["p0"]),
      Ur = Xr("lo<p0", ["p0"]),
      zr = Xr("hi<=p0", ["p0"]),
      Dr = Xr("lo<=p0&&p0<=hi", ["p0"]),
      pr = Xr("lo<p0&&p0<=hi", ["p0"]),
      Kr = 6,
      Lr = 2,
      lr = mr.mallocInt32(1024),
      Qr = mr.mallocDouble(1024);

    function Fr(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
      var gr = Kr * rr;
      lr[gr] = Wr, lr[gr + 1] = or, lr[gr + 2] = mr, lr[gr + 3] = xr, lr[gr + 4] = Vr, lr[gr + 5] = Zr;
      var Xr = Lr * rr;
      Qr[Xr] = dr, Qr[Xr + 1] = Rr
    }

    function ar(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr) {
      var nr = 2 * rr,
        Sr = Rr * nr,
        Er = gr[Sr + Wr];
      rr: for (var Br = xr, Nr = xr * nr; Br < Vr; ++Br, Nr += nr) {
        var Ur = Zr[Nr + Wr],
          zr = Zr[Nr + Wr + rr];
        if (!(Er < Ur || zr < Er) && (!mr || Er !== Ur)) {
          for (var Dr, pr = dr[Br], Kr = Wr + 1; Kr < rr; ++Kr) {
            Ur = Zr[Nr + Kr], zr = Zr[Nr + Kr + rr];
            var Lr = gr[Sr + Kr],
              lr = gr[Sr + Kr + rr];
            if (zr < Lr || lr < Ur) continue rr
          }
          if (void 0 !== (Dr = mr ? or(Xr, pr) : or(pr, Xr))) return Dr
        }
      }
    }

    function Cr(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr) {
      var Xr = 2 * rr,
        nr = dr * Xr,
        Sr = Rr[nr + Wr];
      rr: for (var Er = mr, Br = mr * Xr; Er < xr; ++Er, Br += Xr) {
        var Nr = Zr[Er];
        if (Nr !== gr) {
          var Ur = Vr[Br + Wr],
            zr = Vr[Br + Wr + rr];
          if (!(Sr < Ur || zr < Sr)) {
            for (var Dr = Wr + 1; Dr < rr; ++Dr) {
              Ur = Vr[Br + Dr], zr = Vr[Br + Dr + rr];
              var pr = Rr[nr + Dr],
                Kr = Rr[nr + Dr + rr];
              if (zr < pr || Kr < Ur) continue rr
            }
            var Lr = or(Nr, gr);
            if (void 0 !== Lr) return Lr
          }
        }
      }
    }
  },
  43220: (rr, Wr, or) => {
    rr.exports = function(rr, Wr, or, Zr, dr, Rr) {
      if (Zr <= or + 1) return or;
      var gr = or,
        Xr = Zr,
        nr = Zr + or >>> 1,
        Sr = 2 * rr,
        Er = nr,
        Br = dr[Sr * nr + Wr];
      for (; gr < Xr;) {
        if (Xr - gr < xr) {
          Vr(rr, Wr, gr, Xr, dr, Rr), Br = dr[Sr * nr + Wr];
          break
        }
        var Nr = Xr - gr,
          Ur = Math.random() * Nr + gr | 0,
          zr = dr[Sr * Ur + Wr],
          Dr = Math.random() * Nr + gr | 0,
          pr = dr[Sr * Dr + Wr],
          Kr = Math.random() * Nr + gr | 0,
          Lr = dr[Sr * Kr + Wr];
        zr <= pr ? Lr >= pr ? (Er = Dr, Br = pr) : zr >= Lr ? (Er = Ur, Br = zr) : (Er = Kr, Br = Lr) : pr >= Lr ? (Er = Dr, Br = pr) : Lr >= zr ? (Er = Ur, Br = zr) : (Er = Kr, Br = Lr);
        for (var lr = Sr * (Xr - 1), Qr = Sr * Er, Fr = 0; Fr < Sr; ++Fr, ++lr, ++Qr) {
          var ar = dr[lr];
          dr[lr] = dr[Qr], dr[Qr] = ar
        }
        var Cr = Rr[Xr - 1];
        Rr[Xr - 1] = Rr[Er], Rr[Er] = Cr;
        for (lr = Sr * (Xr - 1), Qr = Sr * (Er = mr(rr, Wr, gr, Xr - 1, dr, Rr, Br)), Fr = 0; Fr < Sr; ++Fr, ++lr, ++Qr) {
          ar = dr[lr];
          dr[lr] = dr[Qr], dr[Qr] = ar
        }
        Cr = Rr[Xr - 1];
        if (Rr[Xr - 1] = Rr[Er], Rr[Er] = Cr, nr < Er) {
          for (Xr = Er - 1; gr < Xr && dr[Sr * (Xr - 1) + Wr] === Br;) Xr -= 1;
          Xr += 1
        } else {
          if (!(Er < nr)) break;
          for (gr = Er + 1; gr < Xr && dr[Sr * gr + Wr] === Br;) gr += 1
        }
      }
      return mr(rr, Wr, or, nr, dr, Rr, dr[Sr * nr + Wr])
    };
    var mr = or(43225)("lo<p0", ["p0"]),
      xr = 8;

    function Vr(rr, Wr, or, mr, xr, Vr) {
      for (var Zr = 2 * rr, dr = Zr * (or + 1) + Wr, Rr = or + 1; Rr < mr; ++Rr, dr += Zr)
        for (var gr = xr[dr], Xr = Rr, nr = Zr * (Rr - 1); Xr > or && xr[nr + Wr] > gr; --Xr, nr -= Zr) {
          for (var Sr = nr, Er = nr + Zr, Br = 0; Br < Zr; ++Br, ++Sr, ++Er) {
            var Nr = xr[Sr];
            xr[Sr] = xr[Er], xr[Er] = Nr
          }
          var Ur = Vr[Xr];
          Vr[Xr] = Vr[Xr - 1], Vr[Xr - 1] = Ur
        }
    }
  },
  43225: rr => {
    rr.exports = function(rr, or) {
      var mr = "abcdef".split("").concat(or),
        xr = [];
      rr.indexOf("lo") >= 0 && xr.push("lo=e[k+n]");
      rr.indexOf("hi") >= 0 && xr.push("hi=e[k+o]");
      return mr.push(Wr.replace("_", xr.join()).replace("$", rr)), Function.apply(void 0, mr)
    };
    var Wr = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  43208: rr => {
    rr.exports = function(rr, mr) {
      mr <= 4 * Wr ? or(0, mr - 1, rr) : gr(0, mr - 1, rr)
    };
    var Wr = 32;

    function or(rr, Wr, or) {
      for (var mr = 2 * (rr + 1), xr = rr + 1; xr <= Wr; ++xr) {
        for (var Vr = or[mr++], Zr = or[mr++], dr = xr, Rr = mr - 2; dr-- > rr;) {
          var gr = or[Rr - 2],
            Xr = or[Rr - 1];
          if (gr < Vr) break;
          if (gr === Vr && Xr < Zr) break;
          or[Rr] = gr, or[Rr + 1] = Xr, Rr -= 2
        }
        or[Rr] = Vr, or[Rr + 1] = Zr
      }
    }

    function mr(rr, Wr, or) {
      Wr *= 2;
      var mr = or[rr *= 2],
        xr = or[rr + 1];
      or[rr] = or[Wr], or[rr + 1] = or[Wr + 1], or[Wr] = mr, or[Wr + 1] = xr
    }

    function xr(rr, Wr, or) {
      Wr *= 2, or[rr *= 2] = or[Wr], or[rr + 1] = or[Wr + 1]
    }

    function Vr(rr, Wr, or, mr) {
      Wr *= 2, or *= 2;
      var xr = mr[rr *= 2],
        Vr = mr[rr + 1];
      mr[rr] = mr[Wr], mr[rr + 1] = mr[Wr + 1], mr[Wr] = mr[or], mr[Wr + 1] = mr[or + 1], mr[or] = xr, mr[or + 1] = Vr
    }

    function Zr(rr, Wr, or, mr, xr) {
      Wr *= 2, xr[rr *= 2] = xr[Wr], xr[Wr] = or, xr[rr + 1] = xr[Wr + 1], xr[Wr + 1] = mr
    }

    function dr(rr, Wr, or) {
      Wr *= 2;
      var mr = or[rr *= 2],
        xr = or[Wr];
      return !(mr < xr) && (mr !== xr || or[rr + 1] > or[Wr + 1])
    }

    function Rr(rr, Wr, or, mr) {
      var xr = mr[rr *= 2];
      return xr < Wr || xr === Wr && mr[rr + 1] < or
    }

    function gr(rr, Xr, nr) {
      var Sr = (Xr - rr + 1) / 6 | 0,
        Er = rr + Sr,
        Br = Xr - Sr,
        Nr = rr + Xr >> 1,
        Ur = Nr - Sr,
        zr = Nr + Sr,
        Dr = Er,
        pr = Ur,
        Kr = Nr,
        Lr = zr,
        lr = Br,
        Qr = rr + 1,
        Fr = Xr - 1,
        ar = 0;
      dr(Dr, pr, nr) && (ar = Dr, Dr = pr, pr = ar), dr(Lr, lr, nr) && (ar = Lr, Lr = lr, lr = ar), dr(Dr, Kr, nr) && (ar = Dr, Dr = Kr, Kr = ar), dr(pr, Kr, nr) && (ar = pr, pr = Kr, Kr = ar), dr(Dr, Lr, nr) && (ar = Dr, Dr = Lr, Lr = ar), dr(Kr, Lr, nr) && (ar = Kr, Kr = Lr, Lr = ar), dr(pr, lr, nr) && (ar = pr, pr = lr, lr = ar), dr(pr, Kr, nr) && (ar = pr, pr = Kr, Kr = ar), dr(Lr, lr, nr) && (ar = Lr, Lr = lr, lr = ar);
      for (var Cr = nr[2 * pr], Ar = nr[2 * pr + 1], fr = nr[2 * Lr], wr = nr[2 * Lr + 1], Or = 2 * Dr, kr = 2 * Kr, hr = 2 * lr, cr = 2 * Er, br = 2 * Nr, Gr = 2 * Br, tr = 0; tr < 2; ++tr) {
        var er = nr[Or + tr],
          Ir = nr[kr + tr],
          vr = nr[hr + tr];
        nr[cr + tr] = er, nr[br + tr] = Ir, nr[Gr + tr] = vr
      }
      xr(Ur, rr, nr), xr(zr, Xr, nr);
      for (var Mr = Qr; Mr <= Fr; ++Mr)
        if (Rr(Mr, Cr, Ar, nr)) Mr !== Qr && mr(Mr, Qr, nr), ++Qr;
        else if (!Rr(Mr, fr, wr, nr))
        for (;;) {
          if (Rr(Fr, fr, wr, nr)) {
            Rr(Fr, Cr, Ar, nr) ? (Vr(Mr, Qr, Fr, nr), ++Qr, --Fr) : (mr(Mr, Fr, nr), --Fr);
            break
          }
          if (--Fr < Mr) break
        }
      Zr(rr, Qr - 1, Cr, Ar, nr), Zr(Xr, Fr + 1, fr, wr, nr), Qr - 2 - rr <= Wr ? or(rr, Qr - 2, nr) : gr(rr, Qr - 2, nr), Xr - (Fr + 2) <= Wr ? or(Fr + 2, Xr, nr) : gr(Fr + 2, Xr, nr), Fr - Qr <= Wr ? or(Qr, Fr, nr) : gr(Qr, Fr, nr)
    }
  },
  43206: (rr, Wr, or) => {
    rr.exports = {
      init: function(rr) {
        var Wr = xr.nextPow2(rr);
        Rr.length < Wr && (mr.free(Rr), Rr = mr.mallocInt32(Wr));
        gr.length < Wr && (mr.free(gr), gr = mr.mallocInt32(Wr));
        Xr.length < Wr && (mr.free(Xr), Xr = mr.mallocInt32(Wr));
        nr.length < Wr && (mr.free(nr), nr = mr.mallocInt32(Wr));
        Sr.length < Wr && (mr.free(Sr), Sr = mr.mallocInt32(Wr));
        Er.length < Wr && (mr.free(Er), Er = mr.mallocInt32(Wr));
        var or = 8 * Wr;
        Br.length < or && (mr.free(Br), Br = mr.mallocDouble(or))
      },
      sweepBipartite: function(rr, Wr, or, mr, xr, dr, Sr, Er, zr, Dr) {
        for (var pr = 0, Kr = 2 * rr, Lr = rr - 1, lr = Kr - 1, Qr = or; Qr < mr; ++Qr) {
          var Fr = dr[Qr],
            ar = Kr * Qr;
          Br[pr++] = xr[ar + Lr], Br[pr++] = -(Fr + 1), Br[pr++] = xr[ar + lr], Br[pr++] = Fr
        }
        for (Qr = Sr; Qr < Er; ++Qr) {
          Fr = Dr[Qr] + Zr;
          var Cr = Kr * Qr;
          Br[pr++] = zr[Cr + Lr], Br[pr++] = -Fr, Br[pr++] = zr[Cr + lr], Br[pr++] = Fr
        }
        var Ar = pr >>> 1;
        Vr(Br, Ar);
        var fr = 0,
          wr = 0;
        for (Qr = 0; Qr < Ar; ++Qr) {
          var Or = 0 | Br[2 * Qr + 1];
          if (Or >= Zr) Nr(Xr, nr, wr--, Or = Or - Zr | 0);
          else if (Or >= 0) Nr(Rr, gr, fr--, Or);
          else if (Or <= -Zr) {
            Or = -Or - Zr | 0;
            for (var kr = 0; kr < fr; ++kr) {
              if (void 0 !== (hr = Wr(Rr[kr], Or))) return hr
            }
            Ur(Xr, nr, wr++, Or)
          } else {
            Or = -Or - 1 | 0;
            for (kr = 0; kr < wr; ++kr) {
              var hr;
              if (void 0 !== (hr = Wr(Or, Xr[kr]))) return hr
            }
            Ur(Rr, gr, fr++, Or)
          }
        }
      },
      sweepComplete: function(rr, Wr, or, mr, xr, Zr, dr, zr, Dr, pr) {
        for (var Kr = 0, Lr = 2 * rr, lr = rr - 1, Qr = Lr - 1, Fr = or; Fr < mr; ++Fr) {
          var ar = Zr[Fr] + 1 << 1,
            Cr = Lr * Fr;
          Br[Kr++] = xr[Cr + lr], Br[Kr++] = -ar, Br[Kr++] = xr[Cr + Qr], Br[Kr++] = ar
        }
        for (Fr = dr; Fr < zr; ++Fr) {
          ar = pr[Fr] + 1 << 1;
          var Ar = Lr * Fr;
          Br[Kr++] = Dr[Ar + lr], Br[Kr++] = 1 | -ar, Br[Kr++] = Dr[Ar + Qr], Br[Kr++] = 1 | ar
        }
        var fr = Kr >>> 1;
        Vr(Br, fr);
        var wr = 0,
          Or = 0,
          kr = 0;
        for (Fr = 0; Fr < fr; ++Fr) {
          var hr = 0 | Br[2 * Fr + 1],
            cr = 1 & hr;
          if (Fr < fr - 1 && hr >> 1 === Br[2 * Fr + 3] >> 1 && (cr = 2, Fr += 1), hr < 0) {
            for (var br = -(hr >> 1) - 1, Gr = 0; Gr < kr; ++Gr) {
              if (void 0 !== (tr = Wr(Sr[Gr], br))) return tr
            }
            if (0 !== cr)
              for (Gr = 0; Gr < wr; ++Gr) {
                if (void 0 !== (tr = Wr(Rr[Gr], br))) return tr
              }
            if (1 !== cr)
              for (Gr = 0; Gr < Or; ++Gr) {
                var tr;
                if (void 0 !== (tr = Wr(Xr[Gr], br))) return tr
              }
            0 === cr ? Ur(Rr, gr, wr++, br) : 1 === cr ? Ur(Xr, nr, Or++, br) : 2 === cr && Ur(Sr, Er, kr++, br)
          } else {
            br = (hr >> 1) - 1;
            0 === cr ? Nr(Rr, gr, wr--, br) : 1 === cr ? Nr(Xr, nr, Or--, br) : 2 === cr && Nr(Sr, Er, kr--, br)
          }
        }
      },
      scanBipartite: function(rr, Wr, or, mr, xr, dr, Xr, nr, Sr, Er, zr, Dr) {
        var pr = 0,
          Kr = 2 * rr,
          Lr = Wr,
          lr = Wr + rr,
          Qr = 1,
          Fr = 1;
        mr ? Fr = Zr : Qr = Zr;
        for (var ar = xr; ar < dr; ++ar) {
          var Cr = ar + Qr,
            Ar = Kr * ar;
          Br[pr++] = Xr[Ar + Lr], Br[pr++] = -Cr, Br[pr++] = Xr[Ar + lr], Br[pr++] = Cr
        }
        for (ar = Sr; ar < Er; ++ar) {
          Cr = ar + Fr;
          var fr = Kr * ar;
          Br[pr++] = zr[fr + Lr], Br[pr++] = -Cr
        }
        var wr = pr >>> 1;
        Vr(Br, wr);
        var Or = 0;
        for (ar = 0; ar < wr; ++ar) {
          var kr = 0 | Br[2 * ar + 1];
          if (kr < 0) {
            var hr = !1;
            if ((Cr = -kr) >= Zr ? (hr = !mr, Cr -= Zr) : (hr = !!mr, Cr -= 1), hr) Ur(Rr, gr, Or++, Cr);
            else {
              var cr = Dr[Cr],
                br = Kr * Cr,
                Gr = zr[br + Wr + 1],
                tr = zr[br + Wr + 1 + rr];
              rr: for (var er = 0; er < Or; ++er) {
                var Ir = Rr[er],
                  vr = Kr * Ir;
                if (!(tr < Xr[vr + Wr + 1] || Xr[vr + Wr + 1 + rr] < Gr)) {
                  for (var Mr = Wr + 2; Mr < rr; ++Mr)
                    if (zr[br + Mr + rr] < Xr[vr + Mr] || Xr[vr + Mr + rr] < zr[br + Mr]) continue rr;
                  var Jr, qr = nr[Ir];
                  if (void 0 !== (Jr = mr ? or(cr, qr) : or(qr, cr))) return Jr
                }
              }
            }
          } else Nr(Rr, gr, Or--, kr - Qr)
        }
      },
      scanComplete: function(rr, Wr, or, mr, xr, dr, gr, Xr, nr, Sr, Er) {
        for (var Nr = 0, Ur = 2 * rr, zr = Wr, Dr = Wr + rr, pr = mr; pr < xr; ++pr) {
          var Kr = pr + Zr,
            Lr = Ur * pr;
          Br[Nr++] = dr[Lr + zr], Br[Nr++] = -Kr, Br[Nr++] = dr[Lr + Dr], Br[Nr++] = Kr
        }
        for (pr = Xr; pr < nr; ++pr) {
          Kr = pr + 1;
          var lr = Ur * pr;
          Br[Nr++] = Sr[lr + zr], Br[Nr++] = -Kr
        }
        var Qr = Nr >>> 1;
        Vr(Br, Qr);
        var Fr = 0;
        for (pr = 0; pr < Qr; ++pr) {
          var ar = 0 | Br[2 * pr + 1];
          if (ar < 0) {
            if ((Kr = -ar) >= Zr) Rr[Fr++] = Kr - Zr;
            else {
              var Cr = Er[Kr -= 1],
                Ar = Ur * Kr,
                fr = Sr[Ar + Wr + 1],
                wr = Sr[Ar + Wr + 1 + rr];
              rr: for (var Or = 0; Or < Fr; ++Or) {
                var kr = Rr[Or],
                  hr = gr[kr];
                if (hr === Cr) break;
                var cr = Ur * kr;
                if (!(wr < dr[cr + Wr + 1] || dr[cr + Wr + 1 + rr] < fr)) {
                  for (var br = Wr + 2; br < rr; ++br)
                    if (Sr[Ar + br + rr] < dr[cr + br] || dr[cr + br + rr] < Sr[Ar + br]) continue rr;
                  var Gr = or(hr, Cr);
                  if (void 0 !== Gr) return Gr
                }
              }
            }
          } else {
            for (Kr = ar - Zr, Or = Fr - 1; Or >= 0; --Or)
              if (Rr[Or] === Kr) {
                for (br = Or + 1; br < Fr; ++br) Rr[br - 1] = Rr[br];
                break
              }-- Fr
          }
        }
      }
    };
    var mr = or(43181),
      xr = or(43189),
      Vr = or(43208),
      Zr = 1 << 28,
      dr = 1024,
      Rr = mr.mallocInt32(dr),
      gr = mr.mallocInt32(dr),
      Xr = mr.mallocInt32(dr),
      nr = mr.mallocInt32(dr),
      Sr = mr.mallocInt32(dr),
      Er = mr.mallocInt32(dr),
      Br = mr.mallocDouble(8192);

    function Nr(rr, Wr, or, mr) {
      var xr = Wr[mr],
        Vr = rr[or - 1];
      rr[xr] = Vr, Wr[Vr] = xr
    }

    function Ur(rr, Wr, or, mr) {
      rr[or] = mr, Wr[mr] = or
    }
  },
  43191: rr => {
    function Wr(rr, or, mr) {
      var xr = 0 | rr[mr];
      if (xr <= 0) return [];
      var Vr, Zr = new Array(xr);
      if (mr === rr.length - 1)
        for (Vr = 0; Vr < xr; ++Vr) Zr[Vr] = or;
      else
        for (Vr = 0; Vr < xr; ++Vr) Zr[Vr] = Wr(rr, or, mr + 1);
      return Zr
    }
    rr.exports = function(rr, or) {
      switch ("undefined" === typeof or && (or = 0), typeof rr) {
        case "number":
          if (rr > 0) return function(rr, Wr) {
            var or, mr;
            for (or = new Array(rr), mr = 0; mr < rr; ++mr) or[mr] = Wr;
            return or
          }(0 | rr, or);
          break;
        case "object":
          if ("number" === typeof rr.length) return Wr(rr, or, 0)
      }
      return []
    }
  },
  43147: (rr, Wr, or) => {
    rr.exports = function() {
      var rr = this;
      this.components = {}, this.comps = this.components;
      var Wr = this.components,
        or = 1,
        xr = {},
        Vr = [],
        Zr = [],
        dr = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function Rr(rr, or) {
        var mr = Wr[or],
          Vr = xr[or],
          Zr = Vr.hash[rr];
        Zr && (Vr.remove(rr), mr.XM && (mr.multi ? (Zr.forEach((Wr => {
          Wr && mr.XM(rr, Wr)
        })), Zr.length = 0) : mr.XM(rr, Zr)), dr.removals.push(Vr), gr())
      }

      function gr() {
        dr.timeout || (dr.timeout = !0, setTimeout(Xr, 1))
      }

      function Xr() {
        dr.timeout = !1, nr()
      }

      function nr() {
        dr.multiComps.length && function(rr) {
          for (var Wr = 0; Wr < rr.length; Wr++) {
            var {
              entID: or,
              data: mr
            } = rr[Wr], xr = mr.hash[or];
            if (xr) {
              for (var Vr = 0; Vr < xr.length; Vr++) xr[Vr] || (xr.splice(Vr, 1), Vr--);
              0 === xr.length && (mr.remove(or), dr.removals.push(mr))
            }
          }
          rr.length = 0
        }(dr.multiComps), dr.removals.length && function(rr) {
          for (var Wr = 0; Wr < rr.length; Wr++) {
            rr[Wr].flush()
          }
          rr.length = 0
        }(dr.removals)
      }
      this.Mxr = xr, this._systems = Vr, this._renderSystems = Zr, this.qxr = function(Wr) {
        var mr = or++;
        return Array.isArray(Wr) && Wr.forEach((Wr => rr.A_(mr, Wr))), mr
      }, this.deleteEntity = function(Wr) {
        return Object.keys(xr).forEach((rr => {
          xr[rr].hash[Wr] && Rr(Wr, rr)
        })), rr
      }, this.Jxr = function(rr) {
        if (!rr) throw new Error("Missing component definition");
        var or = rr.name;
        if (!or) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof or) throw new Error("Component name must be a string.");
        if ("" === or) throw new Error("Component name must be a non-empty string.");
        if (xr[or]) throw new Error(`Component ${or} already exists.`);
        var dr = {};
        return dr.name = or, dr.multi = !!rr.multi, dr.order = isNaN(rr.order) ? 99 : rr.order, dr.stateConstructor = rr.stateConstructor || null, dr.state = rr.state || {}, dr.mw = rr.mw || null, dr.XM = rr.XM || null, dr.system = rr.system || null, dr.Zk = rr.Zk || null, Wr[or] = dr, xr[or] = new mr, xr[or]._pendingMultiCleanup = !1, xr[or]._multiCleanupIDs = dr.multi ? [] : null, dr.system && (Vr.push(or), Vr.sort(((rr, or) => Wr[rr].order - Wr[or].order))), dr.Zk && (Zr.push(or), Zr.sort(((rr, or) => Wr[rr].order - Wr[or].order))), or
      }, this.overwriteComponent = function(rr, or) {
        var mr = Wr[rr];
        if (!mr) throw new Error(`Unknown component: ${rr}`);
        if (!or) throw new Error("Missing component definition");
        if (mr.name !== or.name) throw new Error("Overwriting component must use the same name property.");
        var dr = {};
        dr.name = rr, dr.multi = !!or.multi, dr.order = isNaN(or.order) ? 99 : or.order, dr.state = or.state || {}, dr.mw = or.mw || null, dr.XM = or.XM || null, dr.system = or.system || null, dr.Zk = or.Zk || null, Wr[rr] = dr, xr[rr]._pendingMultiCleanup = !1, xr[rr]._multiCleanupIDs = dr.multi ? [] : null;
        var Rr = Vr.indexOf(rr);
        dr.system && Rr < 0 && Vr.push(rr), !dr.system && Rr >= 0 && Vr.splice(Rr, 1), Vr.sort(((rr, or) => Wr[rr].order - Wr[or].order));
        var gr = Zr.indexOf(rr);
        dr.Zk && gr < 0 && Zr.push(rr), !dr.Zk && gr >= 0 && Zr.splice(gr, 1), Zr.sort(((rr, or) => Wr[rr].order - Wr[or].order));
        var Xr = dr.state;
        return this.uxr(rr).forEach((rr => {
          for (var Wr in Xr) Wr in rr || (rr[Wr] = Xr[Wr]);
          dr.mw && dr.mw(rr.Txr, rr)
        })), rr
      }, this.deleteComponent = function(or) {
        var mr = xr[or];
        if (!mr) throw new Error(`Unknown component: ${or}`);
        mr.flush(), mr.list.forEach((rr => {
          rr && Rr(rr.Txr || rr[0].Txr, or)
        }));
        var dr = Vr.indexOf(or),
          gr = Zr.indexOf(or);
        return dr > -1 && Vr.splice(dr, 1), gr > -1 && Zr.splice(gr, 1), xr[or].dispose(), delete xr[or], delete Wr[or], rr
      }, this.A_ = function(rr, or, mr) {
        var Vr, Zr = Wr[or],
          dr = xr[or];
        if (!dr) throw new Error(`Unknown component: ${or}.`);
        if (dr.hash[rr] && !Zr.multi) throw new Error(`Entity ${rr} already has component: ${or}.`);
        if (Zr.stateConstructor) {
          if (!(Vr = new Zr.stateConstructor).hasOwnProperty("Txr")) throw new Error(`Component ${Zr.name} stateConstructor type does not have property __id`);
          Object.assign(Vr, Zr.state, mr)
        } else Vr = {
          Txr: rr,
          ...Zr.state,
          ...mr
        };
        if (Vr.Txr = rr, Zr.multi) {
          var Rr = dr.hash[rr];
          Rr || (Rr = [], dr.add(rr, Rr)), Rr.push(Vr)
        } else dr.add(rr, Vr);
        return Zr.mw && Zr.mw(rr, Vr), this
      }, this.Yxr = function(rr, Wr) {
        var or = xr[Wr];
        if (!or) throw new Error(`Unknown component: ${Wr}.`);
        return !!or.hash[rr]
      }, this.Hxr = function(Wr, or) {
        if (!xr[or]) throw new Error(`Unknown component: ${or}.`);
        return Rr(Wr, or), rr
      }, this.getState = function(rr, Wr) {
        var or = xr[Wr];
        if (!or) throw new Error(`Unknown component: ${Wr}.`);
        return or.hash[rr]
      }, this.uxr = function(rr) {
        var Wr = xr[rr];
        if (!Wr) throw new Error(`Unknown component: ${rr}.`);
        return nr(), Wr.list
      }, this.sxr = function(rr) {
        if (!xr[rr]) throw new Error(`Unknown component: ${rr}.`);
        var Wr = xr[rr].hash;
        return rr => Wr[rr]
      }, this.yxr = function(rr) {
        if (!xr[rr]) throw new Error(`Unknown component: ${rr}.`);
        var Wr = xr[rr].hash;
        return rr => !!Wr[rr]
      }, this.yn = function(or) {
        nr();
        for (var mr = 0; mr < Vr.length; mr++) {
          var Zr = Vr[mr],
            dr = Wr[Zr],
            Rr = xr[Zr];
          dr.system(or, Rr.list), nr()
        }
        return rr
      }, this.render = function(or) {
        nr();
        for (var mr = 0; mr < Zr.length; mr++) {
          var Vr = Zr[mr],
            dr = Wr[Vr],
            Rr = xr[Vr];
          dr.Zk(or, Rr.list), nr()
        }
        return rr
      }, this.removeMultiComponent = function(or, mr, Vr) {
        var Zr = Wr[mr],
          Rr = xr[mr];
        if (!Rr) throw new Error(`Unknown component: ${mr}.`);
        if (!Zr.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(rr, Wr, or, mr) {
          var xr = or.hash[rr];
          if (xr) {
            var Vr = xr[mr];
            Vr && (xr[mr] = null, Wr.XM && Wr.XM(rr, Vr), dr.multiComps.push({
              entID: rr,
              data: or
            }), gr())
          }
        }(or, Zr, Rr, Vr), rr
      }
    };
    var mr = or(43156)
  },
  43156: rr => {
    function Wr(rr, Wr) {
      var or = rr._map[Wr];
      if (delete rr.hash[Wr], delete rr._map[Wr], or === rr.list.length - 1) rr.list.pop(), rr._idList.pop();
      else {
        var mr = rr.list.pop();
        rr.list[or] = mr;
        var xr = rr._idList.pop();
        rr._idList[or] = xr, rr._map[xr] = or
      }
    }
    rr.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(rr, Wr) {
        if ("number" === typeof this._map[rr]) {
          var or = this._map[rr];
          this.hash[rr] = Wr, this.list[or] = Wr, this._idList[or] = rr
        } else this._map[rr] = this.list.length, this.hash[rr] = Wr, this.list.push(Wr), this._idList.push(rr)
      }
      remove(rr) {
        var Wr = this._map[rr];
        this.hash[rr] = null, this.list[Wr] = null, this._pendingRemovals.push(rr)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var rr = 0; rr < this._pendingRemovals.length; rr++) {
          var or = this._pendingRemovals[rr];
          null === this.hash[or] && Wr(this, or)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  43095: rr => {
    rr.exports = function(rr) {
      for (var Wr = new Array(rr), or = 0; or < rr; ++or) Wr[or] = or;
      return Wr
    }
  },
  43101: rr => {
    function Wr(rr) {
      return !!rr.constructor && "function" === typeof rr.constructor.isBuffer && rr.constructor.isBuffer(rr)
    }
    rr.exports = function(rr) {
      return null != rr && (Wr(rr) || function(rr) {
        return "function" === typeof rr.readFloatLE && "function" === typeof rr.slice && Wr(rr.slice(0, 0))
      }(rr) || !!rr._isBuffer)
    }
  },
  43286: (rr, Wr, or) => {
    rr = or.nmd(rr);
    var mr = "__lodash_hash_undefined__",
      xr = 9007199254740991,
      Vr = "[object Arguments]",
      Zr = "[object Boolean]",
      dr = "[object Date]",
      Rr = "[object Function]",
      gr = "[object GeneratorFunction]",
      Xr = "[object Map]",
      nr = "[object Number]",
      Sr = "[object Object]",
      Er = "[object Promise]",
      Br = "[object RegExp]",
      Nr = "[object Set]",
      Ur = "[object String]",
      zr = "[object Symbol]",
      Dr = "[object WeakMap]",
      pr = "[object ArrayBuffer]",
      Kr = "[object DataView]",
      Lr = "[object Float32Array]",
      lr = "[object Float64Array]",
      Qr = "[object Int8Array]",
      Fr = "[object Int16Array]",
      ar = "[object Int32Array]",
      Cr = "[object Uint8Array]",
      Ar = "[object Uint8ClampedArray]",
      fr = "[object Uint16Array]",
      wr = "[object Uint32Array]",
      Or = /\w*$/,
      kr = /^\[object .+?Constructor\]$/,
      hr = /^(?:0|[1-9]\d*)$/,
      cr = {};
    cr[Vr] = cr["[object Array]"] = cr[pr] = cr[Kr] = cr[Zr] = cr[dr] = cr[Lr] = cr[lr] = cr[Qr] = cr[Fr] = cr[ar] = cr[Xr] = cr[nr] = cr[Sr] = cr[Br] = cr[Nr] = cr[Ur] = cr[zr] = cr[Cr] = cr[Ar] = cr[fr] = cr[wr] = !0, cr["[object Error]"] = cr[Rr] = cr[Dr] = !1;
    var br = "object" == typeof or.g && or.g && or.g.Object === Object && or.g,
      Gr = "object" == typeof self && self && self.Object === Object && self,
      tr = br || Gr || Function("return this")(),
      er = Wr && !Wr.nodeType && Wr,
      Ir = er && rr && !rr.nodeType && rr,
      vr = Ir && Ir.exports === er;

    function Mr(rr, Wr) {
      return rr.set(Wr[0], Wr[1]), rr
    }

    function Jr(rr, Wr) {
      return rr.add(Wr), rr
    }

    function qr(rr, Wr, or, mr) {
      var xr = -1,
        Vr = rr ? rr.length : 0;
      for (mr && Vr && (or = rr[++xr]); ++xr < Vr;) or = Wr(or, rr[xr], xr, rr);
      return or
    }

    function Hr(rr) {
      var Wr = !1;
      if (null != rr && "function" != typeof rr.toString) try {
        Wr = !!(rr + "")
      } catch (or) {}
      return Wr
    }

    function ur(rr) {
      var Wr = -1,
        or = Array(rr.size);
      return rr.forEach((function(rr, mr) {
        or[++Wr] = [mr, rr]
      })), or
    }

    function Tr(rr, Wr) {
      return function(or) {
        return rr(Wr(or))
      }
    }

    function Yr(rr) {
      var Wr = -1,
        or = Array(rr.size);
      return rr.forEach((function(rr) {
        or[++Wr] = rr
      })), or
    }
    var sr = Array.prototype,
      yr = Function.prototype,
      ir = Object.prototype,
      Pr = tr["__core-js_shared__"],
      jr = function() {
        var rr = /[^.]+$/.exec(Pr && Pr.keys && Pr.keys.IE_PROTO || "");
        return rr ? "Symbol(src)_1." + rr : ""
      }(),
      rW = yr.toString,
      WW = ir.hasOwnProperty,
      oW = ir.toString,
      mW = RegExp("^" + rW.call(WW).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      xW = vr ? tr.zn : void 0,
      VW = tr.Symbol,
      ZW = tr.Uint8Array,
      dW = Tr(Object.getPrototypeOf, Object),
      RW = Object.create,
      gW = ir.propertyIsEnumerable,
      XW = sr.splice,
      nW = Object.getOwnPropertySymbols,
      SW = xW ? xW.isBuffer : void 0,
      EW = Tr(Object.keys, Object),
      BW = vW(tr, "DataView"),
      NW = vW(tr, "Map"),
      UW = vW(tr, "Promise"),
      zW = vW(tr, "Set"),
      DW = vW(tr, "WeakMap"),
      pW = vW(Object, "create"),
      KW = uW(BW),
      LW = uW(NW),
      lW = uW(UW),
      QW = uW(zW),
      FW = uW(DW),
      aW = VW ? VW.prototype : void 0,
      CW = aW ? aW.valueOf : void 0;

    function AW(rr) {
      var Wr = -1,
        or = rr ? rr.length : 0;
      for (this.clear(); ++Wr < or;) {
        var mr = rr[Wr];
        this.set(mr[0], mr[1])
      }
    }

    function fW(rr) {
      var Wr = -1,
        or = rr ? rr.length : 0;
      for (this.clear(); ++Wr < or;) {
        var mr = rr[Wr];
        this.set(mr[0], mr[1])
      }
    }

    function wW(rr) {
      var Wr = -1,
        or = rr ? rr.length : 0;
      for (this.clear(); ++Wr < or;) {
        var mr = rr[Wr];
        this.set(mr[0], mr[1])
      }
    }

    function OW(rr) {
      this.__data__ = new fW(rr)
    }

    function kW(rr, Wr) {
      var or = YW(rr) || function(rr) {
          return function(rr) {
            return function(rr) {
              return !!rr && "object" == typeof rr
            }(rr) && sW(rr)
          }(rr) && WW.call(rr, "callee") && (!gW.call(rr, "callee") || oW.call(rr) == Vr)
        }(rr) ? function(rr, Wr) {
          for (var or = -1, mr = Array(rr); ++or < rr;) mr[or] = Wr(or);
          return mr
        }(rr.length, String) : [],
        mr = or.length,
        xr = !!mr;
      for (var Zr in rr) !Wr && !WW.call(rr, Zr) || xr && ("length" == Zr || qW(Zr, mr)) || or.push(Zr);
      return or
    }

    function hW(rr, Wr, or) {
      var mr = rr[Wr];
      WW.call(rr, Wr) && TW(mr, or) && (void 0 !== or || Wr in rr) || (rr[Wr] = or)
    }

    function cW(rr, Wr) {
      for (var or = rr.length; or--;)
        if (TW(rr[or][0], Wr)) return or;
      return -1
    }

    function bW(rr, Wr, or, mr, xr, Er, Dr) {
      var kr;
      if (mr && (kr = Er ? mr(rr, xr, Er, Dr) : mr(rr)), void 0 !== kr) return kr;
      if (!PW(rr)) return rr;
      var hr = YW(rr);
      if (hr) {
        if (kr = function(rr) {
            var Wr = rr.length,
              or = rr.constructor(Wr);
            Wr && "string" == typeof rr[0] && WW.call(rr, "index") && (or.index = rr.index, or.input = rr.input);
            return or
          }(rr), !Wr) return function(rr, Wr) {
          var or = -1,
            mr = rr.length;
          Wr || (Wr = Array(mr));
          for (; ++or < mr;) Wr[or] = rr[or];
          return Wr
        }(rr, kr)
      } else {
        var br = JW(rr),
          Gr = br == Rr || br == gr;
        if (yW(rr)) return function(rr, Wr) {
          if (Wr) return rr.slice();
          var or = new rr.constructor(rr.length);
          return rr.copy(or), or
        }(rr, Wr);
        if (br == Sr || br == Vr || Gr && !Er) {
          if (Hr(rr)) return Er ? rr : {};
          if (kr = function(rr) {
              return "function" != typeof rr.constructor || HW(rr) ? {} : (Wr = dW(rr), PW(Wr) ? RW(Wr) : {});
              var Wr
            }(Gr ? {} : rr), !Wr) return function(rr, Wr) {
            return eW(rr, MW(rr), Wr)
          }(rr, function(rr, Wr) {
            return rr && eW(Wr, jW(Wr), rr)
          }(kr, rr))
        } else {
          if (!cr[br]) return Er ? rr : {};
          kr = function(rr, Wr, or, mr) {
            var xr = rr.constructor;
            switch (Wr) {
              case pr:
                return tW(rr);
              case Zr:
              case dr:
                return new xr(+rr);
              case Kr:
                return function(rr, Wr) {
                  var or = Wr ? tW(rr.buffer) : rr.buffer;
                  return new rr.constructor(or, rr.byteOffset, rr.byteLength)
                }(rr, mr);
              case Lr:
              case lr:
              case Qr:
              case Fr:
              case ar:
              case Cr:
              case Ar:
              case fr:
              case wr:
                return function(rr, Wr) {
                  var or = Wr ? tW(rr.buffer) : rr.buffer;
                  return new rr.constructor(or, rr.byteOffset, rr.length)
                }(rr, mr);
              case Xr:
                return function(rr, Wr, or) {
                  var mr = Wr ? or(ur(rr), !0) : ur(rr);
                  return qr(mr, Mr, new rr.constructor)
                }(rr, mr, or);
              case nr:
              case Ur:
                return new xr(rr);
              case Br:
                return function(rr) {
                  var Wr = new rr.constructor(rr.source, Or.exec(rr));
                  return Wr.lastIndex = rr.lastIndex, Wr
                }(rr);
              case Nr:
                return function(rr, Wr, or) {
                  var mr = Wr ? or(Yr(rr), !0) : Yr(rr);
                  return qr(mr, Jr, new rr.constructor)
                }(rr, mr, or);
              case zr:
                return Vr = rr, CW ? Object(CW.call(Vr)) : {}
            }
            var Vr
          }(rr, br, bW, Wr)
        }
      }
      Dr || (Dr = new OW);
      var tr = Dr.get(rr);
      if (tr) return tr;
      if (Dr.set(rr, kr), !hr) var er = or ? function(rr) {
        return function(rr, Wr, or) {
          var mr = Wr(rr);
          return YW(rr) ? mr : function(rr, Wr) {
            for (var or = -1, mr = Wr.length, xr = rr.length; ++or < mr;) rr[xr + or] = Wr[or];
            return rr
          }(mr, or(rr))
        }(rr, jW, MW)
      }(rr) : jW(rr);
      return function(rr, Wr) {
        for (var or = -1, mr = rr ? rr.length : 0; ++or < mr && !1 !== Wr(rr[or], or, rr););
      }(er || rr, (function(xr, Vr) {
        er && (xr = rr[Vr = xr]), hW(kr, Vr, bW(xr, Wr, or, mr, Vr, rr, Dr))
      })), kr
    }

    function GW(rr) {
      return !(!PW(rr) || (Wr = rr, jr && jr in Wr)) && (iW(rr) || Hr(rr) ? mW : kr).test(uW(rr));
      var Wr
    }

    function tW(rr) {
      var Wr = new rr.constructor(rr.byteLength);
      return new ZW(Wr).set(new ZW(rr)), Wr
    }

    function eW(rr, Wr, or, mr) {
      or || (or = {});
      for (var xr = -1, Vr = Wr.length; ++xr < Vr;) {
        var Zr = Wr[xr],
          dr = mr ? mr(or[Zr], rr[Zr], Zr, or, rr) : void 0;
        hW(or, Zr, void 0 === dr ? rr[Zr] : dr)
      }
      return or
    }

    function IW(rr, Wr) {
      var or = rr.__data__;
      return function(rr) {
        var Wr = typeof rr;
        return "string" == Wr || "number" == Wr || "symbol" == Wr || "boolean" == Wr ? "__proto__" !== rr : null === rr
      }(Wr) ? or["string" == typeof Wr ? "string" : "hash"] : or.map
    }

    function vW(rr, Wr) {
      var or = function(rr, Wr) {
        return null == rr ? void 0 : rr[Wr]
      }(rr, Wr);
      return GW(or) ? or : void 0
    }
    AW.prototype.clear = function() {
      this.__data__ = pW ? pW(null) : {}
    }, AW.prototype.delete = function(rr) {
      return this.has(rr) && delete this.__data__[rr]
    }, AW.prototype.get = function(rr) {
      var Wr = this.__data__;
      if (pW) {
        var or = Wr[rr];
        return or === mr ? void 0 : or
      }
      return WW.call(Wr, rr) ? Wr[rr] : void 0
    }, AW.prototype.has = function(rr) {
      var Wr = this.__data__;
      return pW ? void 0 !== Wr[rr] : WW.call(Wr, rr)
    }, AW.prototype.set = function(rr, Wr) {
      return this.__data__[rr] = pW && void 0 === Wr ? mr : Wr, this
    }, fW.prototype.clear = function() {
      this.__data__ = []
    }, fW.prototype.delete = function(rr) {
      var Wr = this.__data__,
        or = cW(Wr, rr);
      return !(or < 0) && (or == Wr.length - 1 ? Wr.pop() : XW.call(Wr, or, 1), !0)
    }, fW.prototype.get = function(rr) {
      var Wr = this.__data__,
        or = cW(Wr, rr);
      return or < 0 ? void 0 : Wr[or][1]
    }, fW.prototype.has = function(rr) {
      return cW(this.__data__, rr) > -1
    }, fW.prototype.set = function(rr, Wr) {
      var or = this.__data__,
        mr = cW(or, rr);
      return mr < 0 ? or.push([rr, Wr]) : or[mr][1] = Wr, this
    }, wW.prototype.clear = function() {
      this.__data__ = {
        hash: new AW,
        map: new(NW || fW),
        string: new AW
      }
    }, wW.prototype.delete = function(rr) {
      return IW(this, rr).delete(rr)
    }, wW.prototype.get = function(rr) {
      return IW(this, rr).get(rr)
    }, wW.prototype.has = function(rr) {
      return IW(this, rr).has(rr)
    }, wW.prototype.set = function(rr, Wr) {
      return IW(this, rr).set(rr, Wr), this
    }, OW.prototype.clear = function() {
      this.__data__ = new fW
    }, OW.prototype.delete = function(rr) {
      return this.__data__.delete(rr)
    }, OW.prototype.get = function(rr) {
      return this.__data__.get(rr)
    }, OW.prototype.has = function(rr) {
      return this.__data__.has(rr)
    }, OW.prototype.set = function(rr, Wr) {
      var or = this.__data__;
      if (or instanceof fW) {
        var mr = or.__data__;
        if (!NW || mr.length < 199) return mr.push([rr, Wr]), this;
        or = this.__data__ = new wW(mr)
      }
      return or.set(rr, Wr), this
    };
    var MW = nW ? Tr(nW, Object) : function() {
        return []
      },
      JW = function(rr) {
        return oW.call(rr)
      };

    function qW(rr, Wr) {
      return !!(Wr = null == Wr ? xr : Wr) && ("number" == typeof rr || hr.test(rr)) && rr > -1 && rr % 1 == 0 && rr < Wr
    }

    function HW(rr) {
      var Wr = rr && rr.constructor;
      return rr === ("function" == typeof Wr && Wr.prototype || ir)
    }

    function uW(rr) {
      if (null != rr) {
        try {
          return rW.call(rr)
        } catch (Wr) {}
        try {
          return rr + ""
        } catch (Wr) {}
      }
      return ""
    }

    function TW(rr, Wr) {
      return rr === Wr || rr !== rr && Wr !== Wr
    }(BW && JW(new BW(new ArrayBuffer(1))) != Kr || NW && JW(new NW) != Xr || UW && JW(UW.resolve()) != Er || zW && JW(new zW) != Nr || DW && JW(new DW) != Dr) && (JW = function(rr) {
      var Wr = oW.call(rr),
        or = Wr == Sr ? rr.constructor : void 0,
        mr = or ? uW(or) : void 0;
      if (mr) switch (mr) {
        case KW:
          return Kr;
        case LW:
          return Xr;
        case lW:
          return Er;
        case QW:
          return Nr;
        case FW:
          return Dr
      }
      return Wr
    });
    var YW = Array.isArray;

    function sW(rr) {
      return null != rr && function(rr) {
        return "number" == typeof rr && rr > -1 && rr % 1 == 0 && rr <= xr
      }(rr.length) && !iW(rr)
    }
    var yW = SW || function() {
      return !1
    };

    function iW(rr) {
      var Wr = PW(rr) ? oW.call(rr) : "";
      return Wr == Rr || Wr == gr
    }

    function PW(rr) {
      var Wr = typeof rr;
      return !!rr && ("object" == Wr || "function" == Wr)
    }

    function jW(rr) {
      return sW(rr) ? kW(rr) : function(rr) {
        if (!HW(rr)) return EW(rr);
        var Wr = [];
        for (var or in Object(rr)) WW.call(rr, or) && "constructor" != or && Wr.push(or);
        return Wr
      }(rr)
    }
    rr.exports = function(rr) {
      return bW(rr, !0, !0)
    }
  },
  43090: (rr, Wr, or) => {
    var mr = or(43095),
      xr = or(43101),
      Vr = "undefined" !== typeof Float64Array;

    function Zr(rr, Wr) {
      return rr[0] - Wr[0]
    }

    function dr() {
      var rr, Wr = this.stride,
        or = new Array(Wr.length);
      for (rr = 0; rr < or.length; ++rr) or[rr] = [Math.abs(Wr[rr]), rr];
      or.sort(Zr);
      var mr = new Array(or.length);
      for (rr = 0; rr < mr.length; ++rr) mr[rr] = or[rr][1];
      return mr
    }

    function Rr(rr, Wr) {
      var or = ["View", Wr, "d", rr].join("");
      Wr < 0 && (or = "View_Nil" + rr);
      var xr = "generic" === rr;
      if (-1 === Wr) {
        var Vr = "function " + or + "(a){this.data=a;};var proto=" + or + ".prototype;proto.dtype='" + rr + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + or + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + or + "(a){return new " + or + "(a);}";
        return new Function(Vr)()
      }
      if (0 === Wr) {
        Vr = "function " + or + "(a,d) {this.data = a;this.offset = d};var proto=" + or + ".prototype;proto.dtype='" + rr + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + or + "_copy() {return new " + or + "(this.data,this.offset)};proto.pick=function " + or + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + or + "_get(){return " + (xr ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + or + "_set(v){return " + (xr ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + or + "(a,b,c,d){return new " + or + "(a,d)}";
        return new Function("TrivialArray", Vr)(gr[rr][0])
      }
      Vr = ["'use strict'"];
      var Zr = mr(Wr),
        Rr = Zr.map((function(rr) {
          return "i" + rr
        })),
        Xr = "this.offset+" + Zr.map((function(rr) {
          return "this.stride[" + rr + "]*i" + rr
        })).join("+"),
        nr = Zr.map((function(rr) {
          return "b" + rr
        })).join(","),
        Sr = Zr.map((function(rr) {
          return "c" + rr
        })).join(",");
      Vr.push("function " + or + "(a," + nr + "," + Sr + ",d){this.data=a", "this.shape=[" + nr + "]", "this.stride=[" + Sr + "]", "this.offset=d|0}", "var proto=" + or + ".prototype", "proto.dtype='" + rr + "'", "proto.dimension=" + Wr), Vr.push("Object.defineProperty(proto,'size',{get:function " + or + "_size(){return " + Zr.map((function(rr) {
        return "this.shape[" + rr + "]"
      })).join("*"), "}})"), 1 === Wr ? Vr.push("proto.order=[0]") : (Vr.push("Object.defineProperty(proto,'order',{get:"), Wr < 4 ? (Vr.push("function " + or + "_order(){"), 2 === Wr ? Vr.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === Wr && Vr.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : Vr.push("ORDER})")), Vr.push("proto.set=function " + or + "_set(" + Rr.join(",") + ",v){"), xr ? Vr.push("return this.data.set(" + Xr + ",v)}") : Vr.push("return this.data[" + Xr + "]=v}"), Vr.push("proto.get=function " + or + "_get(" + Rr.join(",") + "){"), xr ? Vr.push("return this.data.get(" + Xr + ")}") : Vr.push("return this.data[" + Xr + "]}"), Vr.push("proto.index=function " + or + "_index(", Rr.join(), "){return " + Xr + "}"), Vr.push("proto.hi=function " + or + "_hi(" + Rr.join(",") + "){return new " + or + "(this.data," + Zr.map((function(rr) {
        return ["(typeof i", rr, "!=='number'||i", rr, "<0)?this.shape[", rr, "]:i", rr, "|0"].join("")
      })).join(",") + "," + Zr.map((function(rr) {
        return "this.stride[" + rr + "]"
      })).join(",") + ",this.offset)}");
      var Er = Zr.map((function(rr) {
          return "a" + rr + "=this.shape[" + rr + "]"
        })),
        Br = Zr.map((function(rr) {
          return "c" + rr + "=this.stride[" + rr + "]"
        }));
      Vr.push("proto.lo=function " + or + "_lo(" + Rr.join(",") + "){var b=this.offset,d=0," + Er.join(",") + "," + Br.join(","));
      for (var Nr = 0; Nr < Wr; ++Nr) Vr.push("if(typeof i" + Nr + "==='number'&&i" + Nr + ">=0){d=i" + Nr + "|0;b+=c" + Nr + "*d;a" + Nr + "-=d}");
      Vr.push("return new " + or + "(this.data," + Zr.map((function(rr) {
        return "a" + rr
      })).join(",") + "," + Zr.map((function(rr) {
        return "c" + rr
      })).join(",") + ",b)}"), Vr.push("proto.step=function " + or + "_step(" + Rr.join(",") + "){var " + Zr.map((function(rr) {
        return "a" + rr + "=this.shape[" + rr + "]"
      })).join(",") + "," + Zr.map((function(rr) {
        return "b" + rr + "=this.stride[" + rr + "]"
      })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
      for (Nr = 0; Nr < Wr; ++Nr) Vr.push("if(typeof i" + Nr + "==='number'){d=i" + Nr + "|0;if(d<0){c+=b" + Nr + "*(a" + Nr + "-1);a" + Nr + "=ceil(-a" + Nr + "/d)}else{a" + Nr + "=ceil(a" + Nr + "/d)}b" + Nr + "*=d}");
      Vr.push("return new " + or + "(this.data," + Zr.map((function(rr) {
        return "a" + rr
      })).join(",") + "," + Zr.map((function(rr) {
        return "b" + rr
      })).join(",") + ",c)}");
      var Ur = new Array(Wr),
        zr = new Array(Wr);
      for (Nr = 0; Nr < Wr; ++Nr) Ur[Nr] = "a[i" + Nr + "]", zr[Nr] = "b[i" + Nr + "]";
      Vr.push("proto.transpose=function " + or + "_transpose(" + Rr + "){" + Rr.map((function(rr, Wr) {
        return rr + "=(" + rr + "===undefined?" + Wr + ":" + rr + "|0)"
      })).join(";"), "var a=this.shape,b=this.stride;return new " + or + "(this.data," + Ur.join(",") + "," + zr.join(",") + ",this.offset)}"), Vr.push("proto.pick=function " + or + "_pick(" + Rr + "){var a=[],b=[],c=this.offset");
      for (Nr = 0; Nr < Wr; ++Nr) Vr.push("if(typeof i" + Nr + "==='number'&&i" + Nr + ">=0){c=(c+this.stride[" + Nr + "]*i" + Nr + ")|0}else{a.push(this.shape[" + Nr + "]);b.push(this.stride[" + Nr + "])}");
      return Vr.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), Vr.push("return function construct_" + or + "(data,shape,stride,offset){return new " + or + "(data," + Zr.map((function(rr) {
        return "shape[" + rr + "]"
      })).join(",") + "," + Zr.map((function(rr) {
        return "stride[" + rr + "]"
      })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", Vr.join("\n"))(gr[rr], dr)
    }
    var gr = {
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
    rr.exports = function(rr, Wr, or, mr) {
      if (void 0 === rr) return (0, gr.array[0])([]);
      "number" === typeof rr && (rr = [rr]), void 0 === Wr && (Wr = [rr.length]);
      var Zr = Wr.length;
      if (void 0 === or) {
        or = new Array(Zr);
        for (var dr = Zr - 1, Xr = 1; dr >= 0; --dr) or[dr] = Xr, Xr *= Wr[dr]
      }
      if (void 0 === mr) {
        mr = 0;
        for (dr = 0; dr < Zr; ++dr) or[dr] < 0 && (mr -= (Wr[dr] - 1) * or[dr])
      }
      for (var nr = function(rr) {
          if (xr(rr)) return "buffer";
          if (Vr) switch (Object.prototype.toString.call(rr)) {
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
          return Array.isArray(rr) ? "array" : "generic"
        }(rr), Sr = gr[nr]; Sr.length <= Zr + 1;) Sr.push(Rr(nr, Sr.length - 1));
      return (0, Sr[Zr + 1])(rr, Wr, or, mr)
    }
  },
  43324: rr => {
    function Wr(rr, Wr, or) {
      for (var mr = rr.length, xr = -1 / 0, Vr = 1 / 0, Zr = 0; Zr < mr; Zr++) {
        var dr = (or[0][Zr] - rr[Zr]) / Wr[Zr],
          Rr = (or[1][Zr] - rr[Zr]) / Wr[Zr];
        if (dr > Rr) {
          var gr = dr;
          dr = Rr, Rr = gr
        }
        if (Rr < xr || dr > Vr) return 1 / 0;
        dr > xr && (xr = dr), Rr < Vr && (Vr = Rr)
      }
      return xr > Vr ? 1 / 0 : xr
    }
    rr.exports = function(rr, or, mr, xr) {
      var Vr = Wr(or, mr, xr);
      if (Vr === 1 / 0) rr = null;
      else {
        rr = rr || [];
        for (var Zr = 0; Zr < or.length; Zr++) rr[Zr] = or[Zr] + mr[Zr] * Vr
      }
      return rr
    }, rr.exports.QS = Wr
  },
  41164: (rr, Wr, or) => {
    var mr = or(41173);

    function xr(rr) {
      for (var Wr, or, xr = 0, Vr = rr.length, Zr = 0; Zr < rr.length;) {
        for (Wr = rr[Zr], or = 0; Zr < Vr && rr[Zr] === Wr;) ++Zr, ++or;
        xr += mr.log2(or) / 7 | 0, xr += mr.log2(Wr >>> 0) / 7 | 0, xr += 2
      }
      return xr
    }
    Wr.size = xr, Wr.encode = function(rr, Wr) {
      Wr || (Wr = new Uint8Array(xr(rr)));
      for (var or, mr, Vr = 0, Zr = Wr.length, dr = 0; dr < rr.length;) {
        for (or = rr[dr], mr = 0; dr < rr.length && rr[dr] === or;) ++dr, ++mr;
        for (; Vr < Zr && mr >= 128;) Wr[Vr++] = 128 + (127 & mr), mr >>>= 7;
        if (Vr >= Zr) throw new Error("RLE buffer overflow");
        for (Wr[Vr++] = mr, or >>>= 0; Vr < Zr && or >= 128;) Wr[Vr++] = 128 + (127 & or), or >>>= 7;
        if (Vr >= Zr) throw new Error("RLE buffer overflow");
        Wr[Vr++] = or
      }
      return Wr
    }, Wr.decode = function(rr, Wr) {
      for (var or, mr, xr, Vr, Zr = Wr.length, dr = rr.length, Rr = 0, gr = 0; gr < dr;) {
        for (or = 0, mr = 0; gr < dr && rr[gr] >= 128;) or += (127 & rr[gr++]) << mr, mr += 7;
        if (or += rr[gr++] << mr, gr >= dr) throw new Error("RLE buffer underrun");
        if (Rr + or > Zr) throw new Error("Chunk buffer overflow");
        for (xr = 0, mr = 0; gr < dr && rr[gr] >= 128;) xr += (127 & rr[gr++]) << mr, mr += 7;
        if (gr >= dr) throw new Error("RLE buffer underrun");
        for (xr += rr[gr++] << mr, Vr = 0; Vr < or; ++Vr) Wr[Rr++] = xr
      }
      return Wr
    }
  },
  41173: (rr, Wr) => {
    function or(rr) {
      var Wr = 32;
      return (rr &= -rr) && Wr--, 65535 & rr && (Wr -= 16), 16711935 & rr && (Wr -= 8), 252645135 & rr && (Wr -= 4), 858993459 & rr && (Wr -= 2), 1431655765 & rr && (Wr -= 1), Wr
    }
    Wr.INT_BITS = 32, Wr.INT_MAX = 2147483647, Wr.INT_MIN = -1 << 31, Wr.sign = function(rr) {
      return (rr > 0) - (rr < 0)
    }, Wr.abs = function(rr) {
      var Wr = rr >> 31;
      return (rr ^ Wr) - Wr
    }, Wr.min = function(rr, Wr) {
      return Wr ^ (rr ^ Wr) & -(rr < Wr)
    }, Wr.max = function(rr, Wr) {
      return rr ^ (rr ^ Wr) & -(rr < Wr)
    }, Wr.isPow2 = function(rr) {
      return !(rr & rr - 1) && !!rr
    }, Wr.log2 = function(rr) {
      var Wr, or;
      return Wr = (rr > 65535) << 4, Wr |= or = ((rr >>>= Wr) > 255) << 3, Wr |= or = ((rr >>>= or) > 15) << 2, (Wr |= or = ((rr >>>= or) > 3) << 1) | (rr >>>= or) >> 1
    }, Wr.log10 = function(rr) {
      return rr >= 1e9 ? 9 : rr >= 1e8 ? 8 : rr >= 1e7 ? 7 : rr >= 1e6 ? 6 : rr >= 1e5 ? 5 : rr >= 1e4 ? 4 : rr >= 1e3 ? 3 : rr >= 100 ? 2 : rr >= 10 ? 1 : 0
    }, Wr.popCount = function(rr) {
      return 16843009 * ((rr = (858993459 & (rr -= rr >>> 1 & 1431655765)) + (rr >>> 2 & 858993459)) + (rr >>> 4) & 252645135) >>> 24
    }, Wr.countTrailingZeros = or, Wr.nextPow2 = function(rr) {
      return rr += 0 === rr, --rr, rr |= rr >>> 1, rr |= rr >>> 2, rr |= rr >>> 4, rr |= rr >>> 8, (rr |= rr >>> 16) + 1
    }, Wr.prevPow2 = function(rr) {
      return rr |= rr >>> 1, rr |= rr >>> 2, rr |= rr >>> 4, rr |= rr >>> 8, (rr |= rr >>> 16) - (rr >>> 1)
    }, Wr.parity = function(rr) {
      return rr ^= rr >>> 16, rr ^= rr >>> 8, rr ^= rr >>> 4, 27030 >>> (rr &= 15) & 1
    };
    var mr = new Array(256);
    ! function(rr) {
      for (var Wr = 0; Wr < 256; ++Wr) {
        var or = Wr,
          mr = Wr,
          xr = 7;
        for (or >>>= 1; or; or >>>= 1) mr <<= 1, mr |= 1 & or, --xr;
        rr[Wr] = mr << xr & 255
      }
    }(mr), Wr.reverse = function(rr) {
      return mr[255 & rr] << 24 | mr[rr >>> 8 & 255] << 16 | mr[rr >>> 16 & 255] << 8 | mr[rr >>> 24 & 255]
    }, Wr.interleave2 = function(rr, Wr) {
      return (rr = 1431655765 & ((rr = 858993459 & ((rr = 252645135 & ((rr = 16711935 & ((rr &= 65535) | rr << 8)) | rr << 4)) | rr << 2)) | rr << 1)) | (Wr = 1431655765 & ((Wr = 858993459 & ((Wr = 252645135 & ((Wr = 16711935 & ((Wr &= 65535) | Wr << 8)) | Wr << 4)) | Wr << 2)) | Wr << 1)) << 1
    }, Wr.deinterleave2 = function(rr, Wr) {
      return (rr = 65535 & ((rr = 16711935 & ((rr = 252645135 & ((rr = 858993459 & ((rr = rr >>> Wr & 1431655765) | rr >>> 1)) | rr >>> 2)) | rr >>> 4)) | rr >>> 16)) << 16 >> 16
    }, Wr.interleave3 = function(rr, Wr, or) {
      return rr = 1227133513 & ((rr = 3272356035 & ((rr = 251719695 & ((rr = 4278190335 & ((rr &= 1023) | rr << 16)) | rr << 8)) | rr << 4)) | rr << 2), (rr |= (Wr = 1227133513 & ((Wr = 3272356035 & ((Wr = 251719695 & ((Wr = 4278190335 & ((Wr &= 1023) | Wr << 16)) | Wr << 8)) | Wr << 4)) | Wr << 2)) << 1) | (or = 1227133513 & ((or = 3272356035 & ((or = 251719695 & ((or = 4278190335 & ((or &= 1023) | or << 16)) | or << 8)) | or << 4)) | or << 2)) << 2
    }, Wr.deinterleave3 = function(rr, Wr) {
      return (rr = 1023 & ((rr = 4278190335 & ((rr = 251719695 & ((rr = 3272356035 & ((rr = rr >>> Wr & 1227133513) | rr >>> 2)) | rr >>> 4)) | rr >>> 8)) | rr >>> 16)) << 22 >> 22
    }, Wr.nextCombination = function(rr) {
      var Wr = rr | rr - 1;
      return Wr + 1 | (~Wr & -~Wr) - 1 >>> or(rr) + 1
    }
  },
  42482: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Nr,
      f: () => Sr,
      i: () => Er,
      m: () => Rr,
      n: () => nr,
      p: () => Xr,
      q: () => gr
    });
    var mr = or(41374),
      xr = or(41457),
      Vr = or(41396);
    class Zr {
      constructor(rr, Wr, or) {
        this.name = rr, this.from = Wr, this.to = or
      }
      clone() {
        return new Zr(this.name, this.from, this.to)
      }
    }
    var dr = or(41437);
    const Rr = Object.freeze(new mr.e(0, 0, 0, 0)),
      gr = Object.freeze(mr.j.Zero()),
      Xr = Object.freeze(mr.i.Zero()),
      nr = Object.freeze(dr.b.Zero()),
      Sr = Object.freeze(xr.d.Black()),
      Er = Object.freeze(new xr.e(0, 0, 0, 0)),
      Br = {
        key: 0,
        repeatCount: 0,
        gZ: 2
      };
    class Nr {
      static _PrepareAnimation(rr, Wr, or, Vr, Zr, Rr, gr, Xr) {
        let nr;
        if (!isNaN(parseFloat(Zr)) && isFinite(Zr) ? nr = Nr.ANIMATIONTYPE_FLOAT : Zr instanceof mr.e ? nr = Nr.ANIMATIONTYPE_QUATERNION : Zr instanceof mr.j ? nr = Nr.ANIMATIONTYPE_VECTOR3 : Zr instanceof mr.i ? nr = Nr.ANIMATIONTYPE_VECTOR2 : Zr instanceof xr.d ? nr = Nr.ANIMATIONTYPE_COLOR3 : Zr instanceof xr.e ? nr = Nr.ANIMATIONTYPE_COLOR4 : Zr instanceof dr.b && (nr = Nr.ANIMATIONTYPE_SIZE), void 0 == nr) return null;
        const Sr = new Nr(rr, Wr, or, nr, gr),
          Er = [{
            frame: 0,
            value: Zr
          }, {
            frame: Vr,
            value: Rr
          }];
        return Sr.setKeys(Er), void 0 !== Xr && Sr.setEasingFunction(Xr), Sr
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const rr of this._runtimeAnimations)
          if (!rr.isStopped()) return !0;
        return !1
      }
      constructor(rr, Wr, or, mr, xr, Vr) {
        this.name = rr, this.targetProperty = Wr, this.framePerSecond = or, this.dataType = mr, this.gZ = xr, this.enableBlending = Vr, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = Wr.split("."), this.dataType = mr, this.gZ = void 0 === xr ? Nr.ANIMATIONLOOPMODE_CYCLE : xr, this.uniqueId = Nr._UniqueIdGenerator++
      }
      toString(rr) {
        let Wr = "Name: " + this.name + ", property: " + this.targetProperty;
        if (Wr += ", datatype: " + ["Float", "uC", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], Wr += ", nKeys: " + (this._keys ? this._keys.length : "none"), Wr += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), rr) {
          Wr += ", Ranges: {";
          let rr = !0;
          for (const or in this._ranges) rr || (Wr += ", "), rr = !1, Wr += or;
          Wr += "}"
        }
        return Wr
      }
      addEvent(rr) {
        this._events.push(rr), this._events.sort(((rr, Wr) => rr.frame - Wr.frame))
      }
      removeEvents(rr) {
        for (let Wr = 0; Wr < this._events.length; Wr++) this._events[Wr].frame === rr && (this._events.splice(Wr, 1), Wr--)
      }
      getEvents() {
        return this._events
      }
      createRange(rr, Wr, or) {
        this._ranges[rr] || (this._ranges[rr] = new Zr(rr, Wr, or))
      }
      deleteRange(rr) {
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const or = this._ranges[rr];
        if (or) {
          if (Wr) {
            const rr = or.from,
              Wr = or.to;
            for (let or = this._keys.length - 1; or >= 0; or--) this._keys[or].frame >= rr && this._keys[or].frame <= Wr && this._keys.splice(or, 1)
          }
          this._ranges[rr] = null
        }
      }
      getRange(rr) {
        return this._ranges[rr]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let rr = 0;
        for (let Wr = 0, or = this._keys.length; Wr < or; Wr++) rr < this._keys[Wr].frame && (rr = this._keys[Wr].frame);
        return rr
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(rr) {
        this._easingFunction = rr
      }
      floatInterpolateFunction(rr, Wr, or) {
        return (0, Vr.k)(rr, Wr, or)
      }
      floatInterpolateFunctionWithTangents(rr, Wr, or, mr, xr) {
        return (0, Vr.e)(rr, Wr, or, mr, xr)
      }
      quaternionInterpolateFunction(rr, Wr, or) {
        return mr.e.Slerp(rr, Wr, or)
      }
      quaternionInterpolateFunctionWithTangents(rr, Wr, or, xr, Vr) {
        return mr.e.Hermite(rr, Wr, or, xr, Vr).normalize()
      }
      vector3InterpolateFunction(rr, Wr, or) {
        return mr.j.Lerp(rr, Wr, or)
      }
      vector3InterpolateFunctionWithTangents(rr, Wr, or, xr, Vr) {
        return mr.j.Hermite(rr, Wr, or, xr, Vr)
      }
      vector2InterpolateFunction(rr, Wr, or) {
        return mr.i.Lerp(rr, Wr, or)
      }
      vector2InterpolateFunctionWithTangents(rr, Wr, or, xr, Vr) {
        return mr.i.Hermite(rr, Wr, or, xr, Vr)
      }
      sizeInterpolateFunction(rr, Wr, or) {
        return dr.b.Lerp(rr, Wr, or)
      }
      color3InterpolateFunction(rr, Wr, or) {
        return xr.d.Lerp(rr, Wr, or)
      }
      color3InterpolateFunctionWithTangents(rr, Wr, or, mr, Vr) {
        return xr.d.Hermite(rr, Wr, or, mr, Vr)
      }
      color4InterpolateFunction(rr, Wr, or) {
        return xr.e.Lerp(rr, Wr, or)
      }
      color4InterpolateFunctionWithTangents(rr, Wr, or, mr, Vr) {
        return xr.e.Hermite(rr, Wr, or, mr, Vr)
      }
      _getKeyValue(rr) {
        return "function" === typeof rr ? rr() : rr
      }
      evaluate(rr) {
        return Br.key = 0, this._interpolate(rr, Br)
      }
      _interpolate(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (Wr.gZ === Nr.ANIMATIONLOOPMODE_CONSTANT && Wr.repeatCount > 0) return Wr.highLimitValue.clone ? Wr.highLimitValue.clone() : Wr.highLimitValue;
        const mr = this._keys;
        let xr;
        if (this._coreAnimation) xr = this._coreAnimation._key;
        else {
          const Vr = mr.length;
          for (xr = Wr.key; xr >= 0 && rr < mr[xr].frame;) --xr;
          for (; xr + 1 <= Vr - 1 && rr >= mr[xr + 1].frame;) ++xr;
          if (Wr.key = xr, xr < 0) return or ? void 0 : this._getKeyValue(mr[0].value);
          if (xr + 1 > Vr - 1) return or ? void 0 : this._getKeyValue(mr[Vr - 1].value);
          this._key = xr
        }
        const Vr = mr[xr],
          Zr = mr[xr + 1];
        if (or && (rr === Vr.frame || rr === Zr.frame)) return;
        const dr = this._getKeyValue(Vr.value),
          Br = this._getKeyValue(Zr.value);
        if (1 === Vr.interpolation) return Zr.frame > rr ? dr : Br;
        const Ur = void 0 !== Vr.outTangent && void 0 !== Zr.inTangent,
          zr = Zr.frame - Vr.frame;
        let Dr = (rr - Vr.frame) / zr;
        const pr = Vr.easingFunction || this.getEasingFunction();
        switch (pr && (Dr = pr.ease(Dr)), this.dataType) {
          case Nr.ANIMATIONTYPE_FLOAT: {
            const rr = Ur ? this.floatInterpolateFunctionWithTangents(dr, Vr.outTangent * zr, Br, Zr.inTangent * zr, Dr) : this.floatInterpolateFunction(dr, Br, Dr);
            switch (Wr.gZ) {
              case Nr.ANIMATIONLOOPMODE_CYCLE:
              case Nr.ANIMATIONLOOPMODE_CONSTANT:
              case Nr.ANIMATIONLOOPMODE_YOYO:
                return rr;
              case Nr.ANIMATIONLOOPMODE_RELATIVE:
              case Nr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (Wr.offsetValue ?? 0) * Wr.repeatCount + rr
            }
            break
          }
          case Nr.ANIMATIONTYPE_QUATERNION: {
            const rr = Ur ? this.quaternionInterpolateFunctionWithTangents(dr, Vr.outTangent.scale(zr), Br, Zr.inTangent.scale(zr), Dr) : this.quaternionInterpolateFunction(dr, Br, Dr);
            switch (Wr.gZ) {
              case Nr.ANIMATIONLOOPMODE_CYCLE:
              case Nr.ANIMATIONLOOPMODE_CONSTANT:
              case Nr.ANIMATIONLOOPMODE_YOYO:
                return rr;
              case Nr.ANIMATIONLOOPMODE_RELATIVE:
              case Nr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return rr.addInPlace((Wr.offsetValue || Rr).scale(Wr.repeatCount))
            }
            return rr
          }
          case Nr.ANIMATIONTYPE_VECTOR3: {
            const rr = Ur ? this.vector3InterpolateFunctionWithTangents(dr, Vr.outTangent.scale(zr), Br, Zr.inTangent.scale(zr), Dr) : this.vector3InterpolateFunction(dr, Br, Dr);
            switch (Wr.gZ) {
              case Nr.ANIMATIONLOOPMODE_CYCLE:
              case Nr.ANIMATIONLOOPMODE_CONSTANT:
              case Nr.ANIMATIONLOOPMODE_YOYO:
                return rr;
              case Nr.ANIMATIONLOOPMODE_RELATIVE:
              case Nr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return rr.add((Wr.offsetValue || gr).scale(Wr.repeatCount))
            }
            break
          }
          case Nr.ANIMATIONTYPE_VECTOR2: {
            const rr = Ur ? this.vector2InterpolateFunctionWithTangents(dr, Vr.outTangent.scale(zr), Br, Zr.inTangent.scale(zr), Dr) : this.vector2InterpolateFunction(dr, Br, Dr);
            switch (Wr.gZ) {
              case Nr.ANIMATIONLOOPMODE_CYCLE:
              case Nr.ANIMATIONLOOPMODE_CONSTANT:
              case Nr.ANIMATIONLOOPMODE_YOYO:
                return rr;
              case Nr.ANIMATIONLOOPMODE_RELATIVE:
              case Nr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return rr.add((Wr.offsetValue || Xr).scale(Wr.repeatCount))
            }
            break
          }
          case Nr.ANIMATIONTYPE_SIZE:
            switch (Wr.gZ) {
              case Nr.ANIMATIONLOOPMODE_CYCLE:
              case Nr.ANIMATIONLOOPMODE_CONSTANT:
              case Nr.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(dr, Br, Dr);
              case Nr.ANIMATIONLOOPMODE_RELATIVE:
              case Nr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(dr, Br, Dr).add((Wr.offsetValue || nr).scale(Wr.repeatCount))
            }
            break;
          case Nr.ANIMATIONTYPE_COLOR3: {
            const rr = Ur ? this.color3InterpolateFunctionWithTangents(dr, Vr.outTangent.scale(zr), Br, Zr.inTangent.scale(zr), Dr) : this.color3InterpolateFunction(dr, Br, Dr);
            switch (Wr.gZ) {
              case Nr.ANIMATIONLOOPMODE_CYCLE:
              case Nr.ANIMATIONLOOPMODE_CONSTANT:
              case Nr.ANIMATIONLOOPMODE_YOYO:
                return rr;
              case Nr.ANIMATIONLOOPMODE_RELATIVE:
              case Nr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return rr.add((Wr.offsetValue || Sr).scale(Wr.repeatCount))
            }
            break
          }
          case Nr.ANIMATIONTYPE_COLOR4: {
            const rr = Ur ? this.color4InterpolateFunctionWithTangents(dr, Vr.outTangent.scale(zr), Br, Zr.inTangent.scale(zr), Dr) : this.color4InterpolateFunction(dr, Br, Dr);
            switch (Wr.gZ) {
              case Nr.ANIMATIONLOOPMODE_CYCLE:
              case Nr.ANIMATIONLOOPMODE_CONSTANT:
              case Nr.ANIMATIONLOOPMODE_YOYO:
                return rr;
              case Nr.ANIMATIONLOOPMODE_RELATIVE:
              case Nr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return rr.add((Wr.offsetValue || Er).scale(Wr.repeatCount))
            }
            break
          }
          case Nr.ANIMATIONTYPE_MATRIX:
            switch (Wr.gZ) {
              case Nr.ANIMATIONLOOPMODE_CYCLE:
              case Nr.ANIMATIONLOOPMODE_CONSTANT:
              case Nr.ANIMATIONLOOPMODE_YOYO:
                return Nr.AllowMatricesInterpolation ? this.matrixInterpolateFunction(dr, Br, Dr, Wr.workValue) : dr;
              case Nr.ANIMATIONLOOPMODE_RELATIVE:
              case Nr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return dr
            }
        }
        return 0
      }
      matrixInterpolateFunction(rr, Wr, or, xr) {
        return Nr.AllowMatrixDecomposeForInterpolation ? xr ? (mr.b.DecomposeLerpToRef(rr, Wr, or, xr), xr) : mr.b.DecomposeLerp(rr, Wr, or) : xr ? (mr.b.LerpToRef(rr, Wr, or, xr), xr) : mr.b.Lerp(rr, Wr, or)
      }
      clone() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Wr = new Nr(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.gZ);
        if (Wr.enableBlending = this.enableBlending, Wr.blendingSpeed = this.blendingSpeed, this._keys && Wr.setKeys(this._keys, !1, rr), this._ranges) {
          Wr._ranges = {};
          for (const rr in this._ranges) {
            const or = this._ranges[rr];
            or && (Wr._ranges[rr] = or.clone())
          }
        }
        return Wr
      }
      setKeys(rr) {
        let Wr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = rr;
        else if (this._keys = rr.slice(0), Wr)
          for (let or = 0; or < this._keys.length; or++) {
            const rr = this._keys[or];
            this._keys[or] = {
              frame: rr.frame,
              value: rr.value.clone ? rr.value.clone() : rr.value,
              inTangent: rr.inTangent && rr.inTangent.clone ? rr.inTangent.clone() : rr.inTangent,
              outTangent: rr.outTangent && rr.outTangent.clone ? rr.outTangent.clone() : rr.outTangent,
              interpolation: rr.interpolation,
              lockedTangent: rr.lockedTangent,
              easingFunction: rr.easingFunction
            }
          }
      }
      createKeyForFrame(rr) {
        Br.key = 0;
        const Wr = this._interpolate(rr, Br, !0);
        if (!Wr) return this._keys[Br.key].frame === rr ? Br.key : Br.key + 1;
        const or = {
          frame: rr,
          value: Wr.clone ? Wr.clone() : Wr
        };
        return this._keys.splice(Br.key + 1, 0, or), Br.key + 1
      }
      serialize() {
        const rr = {};
        rr.name = this.name, rr.property = this.targetProperty, rr.framePerSecond = this.framePerSecond, rr.dataType = this.dataType, rr.loopBehavior = this.gZ, rr.enableBlending = this.enableBlending, rr.blendingSpeed = this.blendingSpeed;
        const Wr = this.dataType;
        rr.keys = [];
        const or = this.getKeys();
        for (let mr = 0; mr < or.length; mr++) {
          const xr = or[mr],
            Vr = {};
          switch (Vr.frame = xr.frame, Wr) {
            case Nr.ANIMATIONTYPE_FLOAT:
              Vr.values = [xr.value], void 0 !== xr.inTangent && Vr.values.push(xr.inTangent), void 0 !== xr.outTangent && (void 0 === xr.inTangent && Vr.values.push(void 0), Vr.values.push(xr.outTangent)), void 0 !== xr.interpolation && (void 0 === xr.inTangent && Vr.values.push(void 0), void 0 === xr.outTangent && Vr.values.push(void 0), Vr.values.push(xr.interpolation));
              break;
            case Nr.ANIMATIONTYPE_QUATERNION:
            case Nr.ANIMATIONTYPE_MATRIX:
            case Nr.ANIMATIONTYPE_VECTOR3:
            case Nr.ANIMATIONTYPE_COLOR3:
            case Nr.ANIMATIONTYPE_COLOR4:
              Vr.values = xr.value.uor(), void 0 != xr.inTangent && Vr.values.push(xr.inTangent.uor()), void 0 != xr.outTangent && (void 0 === xr.inTangent && Vr.values.push(void 0), Vr.values.push(xr.outTangent.uor())), void 0 !== xr.interpolation && (void 0 === xr.inTangent && Vr.values.push(void 0), void 0 === xr.outTangent && Vr.values.push(void 0), Vr.values.push(xr.interpolation))
          }
          rr.keys.push(Vr)
        }
        rr.zS = [];
        for (const mr in this._ranges) {
          const Wr = this._ranges[mr];
          if (!Wr) continue;
          const or = {};
          or.name = mr, or.from = Wr.from, or.to = Wr.to, rr.zS.push(or)
        }
        return rr
      }
      static _UniversalLerp(rr, Wr, or) {
        const mr = rr.constructor;
        return mr.Lerp ? mr.Lerp(rr, Wr, or) : mr.Slerp ? mr.Slerp(rr, Wr, or) : rr.toFixed ? rr * (1 - or) + or * Wr : Wr
      }
    }
    Nr._UniqueIdGenerator = 0, Nr.AllowMatricesInterpolation = !1, Nr.AllowMatrixDecomposeForInterpolation = !0, Nr.InheritOriginalValueFromActiveAnimations = !1, Nr.SnippetUrl = "https://snippet.babylonjs.com", Nr.ANIMATIONTYPE_FLOAT = 0, Nr.ANIMATIONTYPE_VECTOR3 = 1, Nr.ANIMATIONTYPE_QUATERNION = 2, Nr.ANIMATIONTYPE_MATRIX = 3, Nr.ANIMATIONTYPE_COLOR3 = 4, Nr.ANIMATIONTYPE_COLOR4 = 7, Nr.ANIMATIONTYPE_VECTOR2 = 5, Nr.ANIMATIONTYPE_SIZE = 6, Nr.ANIMATIONLOOPMODE_RELATIVE = 0, Nr.ANIMATIONLOOPMODE_CYCLE = 1, Nr.ANIMATIONLOOPMODE_CONSTANT = 2, Nr.ANIMATIONLOOPMODE_YOYO = 4, Nr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5
  },
  43404: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr.d,
      f: () => mr.p
    });
    var mr = or(41544);
    (0, mr.h)()
  },
  42477: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Mr
    });
    var mr, xr = or(41414),
      Vr = or(41421),
      Zr = or(41203),
      dr = or(41374),
      Rr = or(41396),
      gr = or(41633),
      Xr = or(41794),
      nr = or(41580),
      Sr = or(41291),
      Er = or(41379);
    class Br {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(rr) {
        this._zoomStopsAnimation = rr
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(rr) {
        this._idleRotationSpeed = rr
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(rr) {
        this._idleRotationWaitTime = rr
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(rr) {
        this._idleRotationSpinupTime = rr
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
      attach(rr) {
        this._attachedCamera = rr;
        const Wr = this._attachedCamera.U_();
        this._onPrePointerObservableObserver = Wr.onPrePointerObservable.add((rr => {
          rr.type !== nr.c.POINTERDOWN ? rr.type === nr.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = rr.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const rr = Sr.e.Now;
          let Wr = 0;
          null != this._lastFrameTime && (Wr = rr - this._lastFrameTime), this._lastFrameTime = rr, this._applyUserInteraction();
          const or = rr - this._lastInteractionTime - this._idleRotationWaitTime,
            mr = Math.max(Math.min(or / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * mr, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Wr / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const rr = this._attachedCamera.U_();
        this._onPrePointerObservableObserver && rr.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(rr) {
        this._lastInteractionTime = rr ?? Sr.e.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < Er.c
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let rr = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (rr = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? rr : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = Sr.e.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }! function(rr) {
      rr[rr.CW = 0] = "CW", rr[rr.CCW = 1] = "CCW"
    }(mr || (mr = {}));
    class Nr {
      constructor() {
        this._easingMode = Nr.EASINGMODE_EASEIN
      }
      setEasingMode(rr) {
        const Wr = Math.min(Math.max(rr, 0), 2);
        this._easingMode = Wr
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(rr) {
        throw new Error("You must implement this method")
      }
      ease(rr) {
        switch (this._easingMode) {
          case Nr.EASINGMODE_EASEIN:
            return this.easeInCore(rr);
          case Nr.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - rr)
        }
        return rr >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - rr))) + .5 : .5 * this.easeInCore(2 * rr)
      }
    }
    Nr.EASINGMODE_EASEIN = 0, Nr.EASINGMODE_EASEOUT = 1, Nr.EASINGMODE_EASEINOUT = 2;
    var Ur = or(42482);
    class zr {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(rr) {
        if (this._autoTransitionRange === rr) return;
        this._autoTransitionRange = rr;
        const Wr = this._attachedCamera;
        Wr && (rr ? this._onMeshTargetChangedObserver = Wr.onMeshTargetChangedObservable.add((rr => {
          if (rr && (rr.computeWorldMatrix(!0), rr.p_)) {
            const Wr = rr.p_().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * Wr, this.upperRadiusTransitionRange = .05 * Wr
          }
        })) : this._onMeshTargetChangedObserver && Wr.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(rr) {
        this._attachedCamera = rr, this._onAfterCheckInputsObserver = rr.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(rr) {
        return !!this._attachedCamera && (this._attachedCamera.radius === rr && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(rr) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (zr.EasingFunction.setEasingMode(zr.EasingMode), this._radiusBounceTransition = Ur.d.CreateAnimation("radius", Ur.d.ANIMATIONTYPE_FLOAT, 60, zr.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const Wr = Ur.d.TransitionTo("radius", this._attachedCamera.radius + rr, this._attachedCamera, this._attachedCamera.U_(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        Wr && this._animatables.push(Wr)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    zr.EasingFunction = new class extends Nr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = rr
      }
      easeInCore(rr) {
        const Wr = Math.max(0, this.amplitude);
        return Math.pow(rr, 3) - rr * Wr * Math.sin(3.141592653589793 * rr)
      }
    }(.3), zr.EasingMode = Nr.EASINGMODE_EASEOUT;
    class Dr {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new Zr.e, this._mode = Dr.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(rr) {
        this._mode = rr
      }
      get mode() {
        return this._mode
      }
      set radiusScale(rr) {
        this._radiusScale = rr
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(rr) {
        this._positionScale = rr
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(rr) {
        this._defaultElevation = rr
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(rr) {
        this._elevationReturnTime = rr
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(rr) {
        this._elevationReturnWaitTime = rr
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(rr) {
        this._zoomStopsAnimation = rr
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(rr) {
        this._framingTime = rr
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(rr) {
        this._attachedCamera = rr;
        const Wr = this._attachedCamera.U_();
        Dr.EasingFunction.setEasingMode(Dr.EasingMode), this._onPrePointerObservableObserver = Wr.onPrePointerObservable.add((rr => {
          rr.type !== nr.c.POINTERDOWN ? rr.type === nr.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = rr.onMeshTargetChangedObservable.add((rr => {
          rr && rr.p_ && this.zoomOnMesh(rr, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = rr.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const rr = this._attachedCamera.U_();
        this._onPrePointerObservableObserver && rr.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        rr.computeWorldMatrix(!0);
        const mr = rr.p_().boundingBox;
        this.zoomOnBoundingInfo(mr.minimumWorld, mr.maximumWorld, Wr, or)
      }
      zoomOnMeshHierarchy(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        rr.computeWorldMatrix(!0);
        const mr = rr.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(mr.min, mr.max, Wr, or)
      }
      zoomOnMeshesHierarchy(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const mr = new dr.j(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          xr = new dr.j(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let Vr = 0; Vr < rr.length; Vr++) {
          const Wr = rr[Vr].getHierarchyBoundingVectors(!0);
          dr.j.CheckExtends(Wr.min, mr, xr), dr.j.CheckExtends(Wr.max, mr, xr)
        }
        this.zoomOnBoundingInfo(mr, xr, Wr, or)
      }
      zoomOnBoundingInfo(rr, Wr) {
        let or, mr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const Vr = rr.y,
          Zr = Vr + (Wr.y - Vr) * this._positionScale,
          Rr = Wr.subtract(rr).scale(.5);
        if (!isFinite(Zr)) return !1;
        if (mr) or = new dr.j(0, Zr, 0);
        else {
          const Wr = rr.add(Rr);
          or = new dr.j(Wr.x, Zr, Wr.z)
        }
        this._vectorTransition || (this._vectorTransition = Ur.d.CreateAnimation("target", Ur.d.ANIMATIONTYPE_VECTOR3, 60, Dr.EasingFunction)), this._betaIsAnimating = !0;
        let gr = Ur.d.TransitionTo("target", or, this._attachedCamera, this._attachedCamera.U_(), 60, this._vectorTransition, this._framingTime);
        gr && this._animatables.push(gr);
        let Xr = 0;
        if (this._mode === Dr.FitFrustumSidesMode) {
          const or = this._calculateLowerRadiusFromModelBoundingSphere(rr, Wr);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = Rr.length() + this._attachedCamera.minZ), Xr = or
        } else this._mode === Dr.IgnoreBoundsSizeMode && (Xr = this._calculateLowerRadiusFromModelBoundingSphere(rr, Wr), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const or = Wr.subtract(rr).length();
          this._attachedCamera.panningSensibility = 5e3 / or, this._attachedCamera.wheelPrecision = 100 / Xr
        }
        return this._radiusTransition || (this._radiusTransition = Ur.d.CreateAnimation("radius", Ur.d.ANIMATIONTYPE_FLOAT, 60, Dr.EasingFunction)), gr = Ur.d.TransitionTo("radius", Xr, this._attachedCamera, this._attachedCamera.U_(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), xr && xr(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), gr && this._animatables.push(gr), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(rr, Wr) {
        const or = this._attachedCamera;
        if (!or) return 0;
        let mr = or._calculateLowerRadiusFromModelBoundingSphere(rr, Wr, this._radiusScale);
        return or.lowerRadiusLimit && this._mode === Dr.IgnoreBoundsSizeMode && (mr = mr < or.lowerRadiusLimit ? or.lowerRadiusLimit : mr), or.upperRadiusLimit && (mr = mr > or.upperRadiusLimit ? or.upperRadiusLimit : mr), mr
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const rr = Sr.e.Now - this._lastInteractionTime,
          Wr = .5 * Math.PI - this._defaultElevation,
          or = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > or && rr >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = Ur.d.CreateAnimation("beta", Ur.d.ANIMATIONTYPE_FLOAT, 60, Dr.EasingFunction));
          const rr = Ur.d.TransitionTo("beta", Wr, this._attachedCamera, this._attachedCamera.U_(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          rr && this._animatables.push(rr)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = Sr.e.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    Dr.EasingFunction = new class extends Nr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = rr
      }
      easeInCore(rr) {
        return this.exponent <= 0 ? rr : (Math.exp(this.exponent * rr) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, Dr.EasingMode = Nr.EASINGMODE_EASEINOUT, Dr.IgnoreBoundsSizeMode = 0, Dr.FitFrustumSidesMode = 1;
    var pr = or(41630),
      Kr = or(41621),
      Lr = or(41657),
      lr = or(41513);
    let Qr = (() => {
        var rr;
        let Wr, or = [],
          mr = [];
        return rr = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, xr.k)(this, or, [0, 1, 2]), this._pointerInput = (0, xr.k)(this, mr)
          }
          attachControl(rr) {
            rr = lr.g.BackCompatCameraNoPreventDefault(arguments);
            const Wr = this.camera.pD(),
              or = Wr.getInputElement();
            let mr = 0,
              xr = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = Vr => {
              const Zr = Vr.event,
                dr = "touch" === Zr.pointerType;
              if (Vr.type !== nr.c.POINTERMOVE && -1 === this.buttons.indexOf(Zr.button)) return;
              const Rr = Zr.target;
              if (this._altKey = Zr.altKey, this._ctrlKey = Zr.ctrlKey, this._metaKey = Zr.metaKey, this._shiftKey = Zr.shiftKey, this._buttonsPressed = Zr.buttons, Wr.isPointerLock) {
                const rr = Zr.movementX,
                  Wr = Zr.movementY;
                this.onTouch(null, rr, Wr), this._pointA = null, this._pointB = null
              } else {
                if (Vr.type !== nr.c.POINTERDOWN && Vr.type !== nr.c.POINTERDOUBLETAP && dr && this._pointA?.pointerId !== Zr.pointerId && this._pointB?.pointerId !== Zr.pointerId) return;
                if (Vr.type !== nr.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !dr)
                  if (Vr.type === nr.c.POINTERDOUBLETAP) this.onDoubleTap(Zr.pointerType, Zr);
                  else if (Vr.type !== nr.c.POINTERUP || this._currentMousePointerIdDown !== Zr.pointerId && !dr) {
                  if (Vr.type === nr.c.POINTERMOVE)
                    if (rr || Zr.preventDefault(), this._pointA && null === this._pointB) {
                      const rr = Zr.clientX - this._pointA.x,
                        Wr = Zr.clientY - this._pointA.y;
                      this._pointA.x = Zr.clientX, this._pointA.y = Zr.clientY, this.onTouch(this._pointA, rr, Wr)
                    } else if (this._pointA && this._pointB) {
                    const rr = this._pointA.pointerId === Zr.pointerId ? this._pointA : this._pointB;
                    rr.x = Zr.clientX, rr.y = Zr.clientY;
                    const Wr = this._pointA.x - this._pointB.x,
                      or = this._pointA.y - this._pointB.y,
                      dr = Wr * Wr + or * or,
                      Rr = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: Zr.pointerId,
                        type: Vr.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, mr, dr, xr, Rr), xr = Rr, mr = dr
                  }
                } else {
                  try {
                    Rr?.releasePointerCapture(Zr.pointerId)
                  } catch (gr) {}
                  dr || (this._pointB = null), Wr._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == Zr.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == Zr.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== mr || xr) && (this.onMultiTouch(this._pointA, this._pointB, mr, 0, xr, null), mr = 0, xr = null), this._currentMousePointerIdDown = -1, this.onButtonUp(Zr), rr || Zr.preventDefault()
                } else {
                  try {
                    Rr?.setPointerCapture(Zr.pointerId)
                  } catch (gr) {}
                  if (null === this._pointA) this._pointA = {
                    x: Zr.clientX,
                    y: Zr.clientY,
                    pointerId: Zr.pointerId,
                    type: Zr.pointerType,
                    button: Zr.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: Zr.clientX,
                      y: Zr.clientY,
                      pointerId: Zr.pointerId,
                      type: Zr.pointerType,
                      button: Zr.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || dr || (this._currentMousePointerIdDown = Zr.pointerId), this.onButtonDown(Zr), rr || (Zr.preventDefault(), or && or.focus())
                }
              }
            }, this._observer = this.camera.U_()._inputManager._addCameraPointerObserver(this._pointerInput, nr.c.POINTERDOWN | nr.c.POINTERUP | nr.c.POINTERMOVE | nr.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, mr = 0, xr = null, this.onLostFocus()
            }, this._contextMenuBind = rr => this.onContextMenu(rr), or && or.addEventListener("contextmenu", this._contextMenuBind, !1);
            const Vr = this.camera.U_().pD().getHostWindow();
            Vr && lr.g.RegisterTopRootEvents(Vr, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const rr = this.camera.U_().pD().getHostWindow();
              rr && lr.g.UnregisterTopRootEvents(rr, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.U_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const rr = this.camera.U_().pD().getInputElement();
                rr && rr.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(rr, Wr) {}
          onTouch(rr, Wr, or) {}
          onMultiTouch(rr, Wr, or, mr, xr, Vr) {}
          onContextMenu(rr) {
            rr.preventDefault()
          }
          onButtonDown(rr) {}
          onButtonUp(rr) {}
          onLostFocus() {}
        }, (() => {
          const Zr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Wr = [(0, Vr.G)()], (0, xr.g)(null, null, Wr, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: rr => "buttons" in rr,
              get: rr => rr.buttons,
              set: (rr, Wr) => {
                rr.buttons = Wr
              }
            },
            metadata: Zr
          }, or, mr), Zr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Zr
          })
        })(), rr
      })(),
      Fr = (() => {
        var rr;
        let Wr, or, mr, Zr = Qr,
          dr = [],
          Rr = [],
          gr = [],
          Xr = [],
          nr = [],
          Sr = [];
        return rr = class extends Zr {
          constructor() {
            super(...arguments), this.pinchZoom = (0, xr.k)(this, dr, !0), this.multiTouchPanning = ((0, xr.k)(this, Rr), (0, xr.k)(this, gr, !0)), this.multiTouchPanAndZoom = ((0, xr.k)(this, Xr), (0, xr.k)(this, nr, !0)), this._isPinching = ((0, xr.k)(this, Sr), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(rr, Wr) {}
          _computeMultiTouchPanning(rr, Wr) {}
          onMultiTouch(rr, Wr, or, mr, xr, Vr) {
            0 === or && null === xr || 0 === mr && null === Vr || (this.multiTouchPanAndZoom ? (this._computePinchZoom(or, mr), this._computeMultiTouchPanning(xr, Vr)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(or, mr), this._isPinching = !0) : this._computeMultiTouchPanning(xr, Vr)) : this.multiTouchPanning ? this._computeMultiTouchPanning(xr, Vr) : this.pinchZoom && this._computePinchZoom(or, mr))
          }
          onButtonUp(rr) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const Er = "function" === typeof Symbol && Symbol.metadata ? Object.create(Zr[Symbol.metadata] ?? null) : void 0;
          Wr = [(0, Vr.G)()], or = [(0, Vr.G)()], mr = [(0, Vr.G)()], (0, xr.g)(null, null, Wr, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: rr => "pinchZoom" in rr,
              get: rr => rr.pinchZoom,
              set: (rr, Wr) => {
                rr.pinchZoom = Wr
              }
            },
            metadata: Er
          }, dr, Rr), (0, xr.g)(null, null, or, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: rr => "multiTouchPanning" in rr,
              get: rr => rr.multiTouchPanning,
              set: (rr, Wr) => {
                rr.multiTouchPanning = Wr
              }
            },
            metadata: Er
          }, gr, Xr), (0, xr.g)(null, null, mr, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: rr => "multiTouchPanAndZoom" in rr,
              get: rr => rr.multiTouchPanAndZoom,
              set: (rr, Wr) => {
                rr.multiTouchPanAndZoom = Wr
              }
            },
            metadata: Er
          }, nr, Sr), Er && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Er
          })
        })(), rr
      })(),
      ar = (() => {
        var rr;
        let Wr, or, mr, Zr, dr, Rr, gr, Xr = Fr,
          nr = [],
          Sr = [],
          Er = [],
          Br = [],
          Nr = [],
          Ur = [],
          zr = [],
          Dr = [],
          pr = [],
          Kr = [],
          Lr = [],
          lr = [],
          Qr = [],
          ar = [];
        return rr = class extends Xr {
          constructor() {
            super(...arguments), this.buttons = (0, xr.k)(this, nr, [0, 1, 2]), this.angularSensibilityX = ((0, xr.k)(this, Sr), (0, xr.k)(this, Er, 1e3)), this.angularSensibilityY = ((0, xr.k)(this, Br), (0, xr.k)(this, Nr, 1e3)), this.pinchPrecision = ((0, xr.k)(this, Ur), (0, xr.k)(this, zr, 12)), this.pinchDeltaPercentage = ((0, xr.k)(this, Dr), (0, xr.k)(this, pr, 0)), this.useNaturalPinchZoom = ((0, xr.k)(this, Kr), (0, xr.k)(this, Lr, !1)), this.panningSensibility = ((0, xr.k)(this, lr), (0, xr.k)(this, Qr, 1e3)), this.pinchInwards = ((0, xr.k)(this, ar), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(rr, Wr) {
            if (rr && Wr) {
              const or = Wr.x - rr.x,
                mr = Wr.y - rr.y,
                xr = this.camera.movement.input.getEntry("pointer", "pan"),
                Vr = xr?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== Vr && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -or * Vr, this.camera.movement.panAccumulatedPixels.y += mr * Vr)
            }
          }
          _computePinchZoom(Wr, or) {
            const mr = this.camera.radius || rr.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = mr * Math.sqrt(Wr) / Math.sqrt(or);
            else if (this.pinchDeltaPercentage) {
              const rr = .001 * (or - Wr) * mr * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += rr
            } else {
              const rr = (or - Wr) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += rr
            }
          }
          onTouch(rr, Wr, or) {
            const mr = this._activeEntry ?? (this.camera.pD().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (mr)
              if ("pan" === mr.interaction) {
                const rr = mr.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== rr && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Wr * rr, this.camera.movement.panAccumulatedPixels.y += or * rr)
              } else if ("rotate" === mr.interaction) {
              const rr = mr.RY ?? mr.sensitivity ?? 1 / this.angularSensibilityX,
                xr = mr.EY ?? mr.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -Wr * rr, this.camera.movement.rotationAccumulatedPixels.y += -or * xr
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(rr, Wr, or, mr, xr, Vr) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(mr) - Math.sqrt(or)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(rr, Wr, or, mr, xr, Vr)
          }
          onButtonDown(rr) {
            this._pointerConditions.button = rr.button, this._pointerModifiers.ctrl = rr.ctrlKey, this._pointerModifiers.alt = rr.altKey, this._pointerModifiers.shift = rr.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(rr)
          }
          onButtonUp(rr) {
            this._activeEntry = null, super.onButtonUp(rr)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const Fr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xr[Symbol.metadata] ?? null) : void 0;
          Wr = [(0, Vr.G)()], or = [(0, Vr.G)()], mr = [(0, Vr.G)()], Zr = [(0, Vr.G)()], dr = [(0, Vr.G)()], Rr = [(0, Vr.G)()], gr = [(0, Vr.G)()], (0, xr.g)(null, null, Wr, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: rr => "buttons" in rr,
              get: rr => rr.buttons,
              set: (rr, Wr) => {
                rr.buttons = Wr
              }
            },
            metadata: Fr
          }, nr, Sr), (0, xr.g)(null, null, or, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: rr => "angularSensibilityX" in rr,
              get: rr => rr.angularSensibilityX,
              set: (rr, Wr) => {
                rr.angularSensibilityX = Wr
              }
            },
            metadata: Fr
          }, Er, Br), (0, xr.g)(null, null, mr, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: rr => "angularSensibilityY" in rr,
              get: rr => rr.angularSensibilityY,
              set: (rr, Wr) => {
                rr.angularSensibilityY = Wr
              }
            },
            metadata: Fr
          }, Nr, Ur), (0, xr.g)(null, null, Zr, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: rr => "pinchPrecision" in rr,
              get: rr => rr.pinchPrecision,
              set: (rr, Wr) => {
                rr.pinchPrecision = Wr
              }
            },
            metadata: Fr
          }, zr, Dr), (0, xr.g)(null, null, dr, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: rr => "pinchDeltaPercentage" in rr,
              get: rr => rr.pinchDeltaPercentage,
              set: (rr, Wr) => {
                rr.pinchDeltaPercentage = Wr
              }
            },
            metadata: Fr
          }, pr, Kr), (0, xr.g)(null, null, Rr, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: rr => "useNaturalPinchZoom" in rr,
              get: rr => rr.useNaturalPinchZoom,
              set: (rr, Wr) => {
                rr.useNaturalPinchZoom = Wr
              }
            },
            metadata: Fr
          }, Lr, lr), (0, xr.g)(null, null, gr, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: rr => "panningSensibility" in rr,
              get: rr => rr.panningSensibility,
              set: (rr, Wr) => {
                rr.panningSensibility = Wr
              }
            },
            metadata: Fr
          }, Qr, ar), Fr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Fr
          })
        })(), rr.MinimumRadiusForPinch = .001, rr
      })();
    Lr.d.ArcRotateCameraPointersInput = ar;
    var Cr = or(41583);
    let Ar = (() => {
      var rr;
      let Wr, or, mr, Zr, Rr, gr, Xr, nr, Sr, Er, Br, Nr = [],
        Ur = [],
        zr = [],
        Dr = [],
        pr = [],
        Kr = [],
        Lr = [],
        Qr = [],
        Fr = [],
        ar = [],
        Ar = [],
        fr = [],
        wr = [],
        Or = [],
        kr = [],
        hr = [],
        cr = [],
        br = [],
        Gr = [],
        tr = [],
        er = [];
      return rr = class {
        constructor() {
          this.camera = (0, xr.k)(this, Nr), this.keysUp = (0, xr.k)(this, Ur, [38]), this.keysDown = ((0, xr.k)(this, zr), (0, xr.k)(this, Dr, [40])), this.keysLeft = ((0, xr.k)(this, pr), (0, xr.k)(this, Kr, [37])), this.keysRight = ((0, xr.k)(this, Lr), (0, xr.k)(this, Qr, [39])), this.keysReset = ((0, xr.k)(this, Fr), (0, xr.k)(this, ar, [220])), this.keysZoomIn = ((0, xr.k)(this, Ar), (0, xr.k)(this, fr, [187, 107])), this.keysZoomOut = ((0, xr.k)(this, wr), (0, xr.k)(this, Or, [189, 109])), this.panningSensibility = ((0, xr.k)(this, kr), (0, xr.k)(this, hr, 50)), this.zoomingSensibility = ((0, xr.k)(this, cr), (0, xr.k)(this, br, 25)), this.angularSpeed = ((0, xr.k)(this, Gr), (0, xr.k)(this, tr, .01)), this._useAltToZoom = ((0, xr.k)(this, er), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new dr.i, this._panDirection = new dr.i
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(rr) {
          this._useAltToZoom = rr, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const rr = this.camera.movement.input,
            Wr = rr.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && Wr ? rr.inputMap.splice(rr.inputMap.indexOf(Wr), 1) : this._useAltToZoom && !Wr && rr.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(rr) {
          rr = lr.g.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.U_(), this._engine = this._scene.pD(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Wr => {
            const or = Wr.event;
            if (!or.metaKey)
              if (Wr.type === Cr.c.KEYDOWN) {
                if (this._ctrlPressed = or.ctrlKey, this._altPressed = or.altKey, -1 !== this.keysUp.indexOf(or.keyCode) || -1 !== this.keysDown.indexOf(or.keyCode) || -1 !== this.keysLeft.indexOf(or.keyCode) || -1 !== this.keysRight.indexOf(or.keyCode) || -1 !== this.keysReset.indexOf(or.keyCode) || -1 !== this.keysZoomIn.indexOf(or.keyCode) || -1 !== this.keysZoomOut.indexOf(or.keyCode)) {
                  -1 === this._keys.indexOf(or.keyCode) && this._keys.push(or.keyCode), or.preventDefault && (rr || or.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(or.keyCode) || -1 !== this.keysDown.indexOf(or.keyCode) || -1 !== this.keysLeft.indexOf(or.keyCode) || -1 !== this.keysRight.indexOf(or.keyCode) || -1 !== this.keysReset.indexOf(or.keyCode) || -1 !== this.keysZoomIn.indexOf(or.keyCode) || -1 !== this.keysZoomOut.indexOf(or.keyCode)) {
              const Wr = this._keys.indexOf(or.keyCode);
              Wr >= 0 && this._keys.splice(Wr, 1), or.preventDefault && (rr || or.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const rr = this.camera,
              Wr = rr.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const or = this._rotateDirection.set(0, 0),
              mr = this._panDirection.set(0, 0);
            let xr = 0,
              Vr = 0;
            for (let Zr = 0; Zr < this._keys.length; Zr++) {
              const dr = this._keys[Zr];
              if (this._keyboardConditions.key = dr, -1 === this.keysReset.indexOf(dr)) {
                const rr = Wr.resolveInteraction("keyboard", this._keyboardConditions);
                if (rr)
                  if ("pan" === rr.interaction) Vr = Math.max(Vr, rr.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(dr) ? mr.x -= 1 : -1 !== this.keysRight.indexOf(dr) ? mr.x += 1 : -1 !== this.keysUp.indexOf(dr) ? mr.y += 1 : -1 !== this.keysDown.indexOf(dr) && (mr.y -= 1);
                  else if ("zoom" === rr.interaction) {
                  const or = rr.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(dr) || -1 !== this.keysZoomIn.indexOf(dr) ? Wr.handlers.zoom(or) : -1 === this.keysDown.indexOf(dr) && -1 === this.keysZoomOut.indexOf(dr) || Wr.handlers.zoom(-or)
                } else "rotate" === rr.interaction && (xr = Math.max(xr, rr.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(dr) ? or.x -= 1 : -1 !== this.keysRight.indexOf(dr) ? or.x += 1 : -1 !== this.keysUp.indexOf(dr) ? or.y -= 1 : -1 !== this.keysDown.indexOf(dr) && (or.y += 1))
              } - 1 !== this.keysReset.indexOf(dr) && rr.useInputToRestoreState && rr.restoreState()
            }
            0 === or.x && 0 === or.y || (or.normalize().scaleInPlace(xr), Wr.handlers.rotate(or.x, or.y)), 0 === mr.x && 0 === mr.y || (mr.normalize().scaleInPlace(Vr), Wr.handlers.pan(mr.x, mr.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const dr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Wr = [(0, Vr.G)()], or = [(0, Vr.G)()], mr = [(0, Vr.G)()], Zr = [(0, Vr.G)()], Rr = [(0, Vr.G)()], gr = [(0, Vr.G)()], Xr = [(0, Vr.G)()], nr = [(0, Vr.G)()], Sr = [(0, Vr.G)()], Er = [(0, Vr.G)()], Br = [(0, Vr.G)()], (0, xr.g)(rr, null, Br, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: rr => "useAltToZoom" in rr,
            get: rr => rr.useAltToZoom
          },
          metadata: dr
        }, null, Nr), (0, xr.g)(null, null, Wr, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysUp" in rr,
            get: rr => rr.keysUp,
            set: (rr, Wr) => {
              rr.keysUp = Wr
            }
          },
          metadata: dr
        }, Ur, zr), (0, xr.g)(null, null, or, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysDown" in rr,
            get: rr => rr.keysDown,
            set: (rr, Wr) => {
              rr.keysDown = Wr
            }
          },
          metadata: dr
        }, Dr, pr), (0, xr.g)(null, null, mr, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysLeft" in rr,
            get: rr => rr.keysLeft,
            set: (rr, Wr) => {
              rr.keysLeft = Wr
            }
          },
          metadata: dr
        }, Kr, Lr), (0, xr.g)(null, null, Zr, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysRight" in rr,
            get: rr => rr.keysRight,
            set: (rr, Wr) => {
              rr.keysRight = Wr
            }
          },
          metadata: dr
        }, Qr, Fr), (0, xr.g)(null, null, Rr, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysReset" in rr,
            get: rr => rr.keysReset,
            set: (rr, Wr) => {
              rr.keysReset = Wr
            }
          },
          metadata: dr
        }, ar, Ar), (0, xr.g)(null, null, gr, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysZoomIn" in rr,
            get: rr => rr.keysZoomIn,
            set: (rr, Wr) => {
              rr.keysZoomIn = Wr
            }
          },
          metadata: dr
        }, fr, wr), (0, xr.g)(null, null, Xr, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: rr => "keysZoomOut" in rr,
            get: rr => rr.keysZoomOut,
            set: (rr, Wr) => {
              rr.keysZoomOut = Wr
            }
          },
          metadata: dr
        }, Or, kr), (0, xr.g)(null, null, nr, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: rr => "panningSensibility" in rr,
            get: rr => rr.panningSensibility,
            set: (rr, Wr) => {
              rr.panningSensibility = Wr
            }
          },
          metadata: dr
        }, hr, cr), (0, xr.g)(null, null, Sr, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: rr => "zoomingSensibility" in rr,
            get: rr => rr.zoomingSensibility,
            set: (rr, Wr) => {
              rr.zoomingSensibility = Wr
            }
          },
          metadata: dr
        }, br, Gr), (0, xr.g)(null, null, Er, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: rr => "angularSpeed" in rr,
            get: rr => rr.angularSpeed,
            set: (rr, Wr) => {
              rr.angularSpeed = Wr
            }
          },
          metadata: dr
        }, tr, er), dr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: dr
        })
      })(), rr
    })();
    Lr.d.ArcRotateCameraKeyboardMoveInput = Ar;
    var fr = or(41603),
      wr = or(41586);
    let Or = (() => {
      var rr;
      let Wr, or, mr, Zr = [],
        gr = [],
        Xr = [],
        Sr = [],
        Br = [],
        Nr = [];
      return rr = class {
        constructor() {
          this.wheelPrecision = (0, xr.k)(this, Zr, 3), this.zoomToMouseLocation = ((0, xr.k)(this, gr), (0, xr.k)(this, Xr, !1)), this.wheelDeltaPercentage = ((0, xr.k)(this, Sr), (0, xr.k)(this, Br, 0)), this.customComputeDeltaFromMouseWheel = ((0, xr.k)(this, Nr), null), this._viewOffset = new dr.j(0, 0, 0), this._globalOffset = new dr.j(0, 0, 0), this._inertialPanning = dr.j.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(rr, Wr) {
          let or;
          const mr = .01 * rr * this.wheelDeltaPercentage * Wr;
          return or = rr > 0 ? mr / (1 + this.wheelDeltaPercentage) : mr * (1 + this.wheelDeltaPercentage), or
        }
        attachControl(rr) {
          rr = lr.g.BackCompatCameraNoPreventDefault(arguments), this._wheel = Wr => {
            if (Wr.type !== nr.c.POINTERWHEEL) return;
            const or = Wr.event;
            let mr;
            const xr = or.deltaMode === wr.e.DOM_DELTA_LINE ? 40 : 1,
              Vr = -or.deltaY * xr;
            if (this.customComputeDeltaFromMouseWheel) mr = this.customComputeDeltaFromMouseWheel(Vr, this, or);
            else if (this.wheelDeltaPercentage) {
              if (mr = this._computeDeltaFromMouseWheelLegacyEvent(Vr, this.camera.radius), mr > 0) {
                const rr = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let Wr = this.camera.radius,
                  or = rr + mr;
                for (let mr = 0; mr < 20 && !(Wr <= or) && !(Math.abs(or * this.camera.inertia) < .001); mr++) Wr -= or, or *= this.camera.inertia;
                Wr = (0, Rr.d)(Wr, 0, Number.MAX_VALUE), mr = this._computeDeltaFromMouseWheelLegacyEvent(Vr, Wr)
              }
            } else {
              const rr = this.camera.movement.input.getEntry("wheel", "zoom");
              mr = Vr * (rr?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            mr && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(mr)) : this.camera.movement.zoomAccumulatedPixels += mr), or.preventDefault && (rr || or.preventDefault())
          }, this._observer = this.camera.U_()._inputManager._addCameraPointerObserver(this._wheel, nr.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.H0(0)
        }
        detachControl() {
          this._observer && (this.camera.U_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const rr = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(rr.inertialAlphaOffset) + Math.abs(rr.inertialBetaOffset) + Math.abs(rr.inertialRadiusOffset)) {
            this._updateHitPlane(), rr.target.addInPlace(this._inertialPanning), rr.radius -= this._zoomToMouseRadiusOffset;
            const Wr = rr.movement.getFrameIndependentDecay(rr.inertia);
            this._inertialPanning.scaleInPlace(Wr), this._zoomToMouseRadiusOffset *= Wr, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < Er.c && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const rr = this.camera,
            Wr = rr.target.subtract(rr.position);
          this._hitPlane = fr.b.FromPositionAndNormal(rr.target, Wr)
        }
        _getPosition() {
          const rr = this.camera,
            Wr = rr.U_(),
            or = Wr.createPickingRay(Wr.pointerX, Wr.pointerY, dr.b.Identity(), rr, !1);
          0 === rr.targetScreenOffset.x && 0 === rr.targetScreenOffset.y || (this._viewOffset.set(rr.targetScreenOffset.x, rr.targetScreenOffset.y, 0), rr.getViewMatrix().invertToRef(rr._cameraTransformMatrix), this._globalOffset = dr.j.TransformNormal(this._viewOffset, rr._cameraTransformMatrix), or.origin.addInPlace(this._globalOffset));
          let mr = 0;
          return this._hitPlane && (mr = or.intersectsPlane(this._hitPlane) ?? 0), or.origin.addInPlace(or.direction.scaleInPlace(mr))
        }
        _zoomToMouse(rr) {
          const Wr = this.camera,
            or = 1 - Wr.inertia,
            mr = Wr.movement.getFrameIndependentInputScale(Wr.inertia);
          if (Wr.lowerRadiusLimit) {
            const xr = Wr.lowerRadiusLimit ?? 0;
            Wr.radius - (this._zoomToMouseRadiusOffset + rr * mr) / or < xr && (rr = ((Wr.radius - xr) * or - this._zoomToMouseRadiusOffset) / mr)
          }
          if (Wr.upperRadiusLimit) {
            const xr = Wr.upperRadiusLimit ?? 0;
            Wr.radius - (this._zoomToMouseRadiusOffset + rr * mr) / or > xr && (rr = ((Wr.radius - xr) * or - this._zoomToMouseRadiusOffset) / mr)
          }
          const xr = rr / or / Wr.radius,
            Vr = this._getPosition(),
            Zr = dr.h.uC[6];
          Vr.subtractToRef(Wr.target, Zr), Zr.scaleInPlace(xr), Zr.scaleInPlace(or), Zr.scaleInPlace(mr), this._inertialPanning.addInPlace(Zr), this._zoomToMouseRadiusOffset += rr * mr
        }
        _zeroIfClose(rr) {
          Math.abs(rr.x) < Er.c && (rr.x = 0), Math.abs(rr.y) < Er.c && (rr.y = 0), Math.abs(rr.z) < Er.c && (rr.z = 0)
        }
      }, (() => {
        const dr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Wr = [(0, Vr.G)()], or = [(0, Vr.G)()], mr = [(0, Vr.G)()], (0, xr.g)(null, null, Wr, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelPrecision" in rr,
            get: rr => rr.wheelPrecision,
            set: (rr, Wr) => {
              rr.wheelPrecision = Wr
            }
          },
          metadata: dr
        }, Zr, gr), (0, xr.g)(null, null, or, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: rr => "zoomToMouseLocation" in rr,
            get: rr => rr.zoomToMouseLocation,
            set: (rr, Wr) => {
              rr.zoomToMouseLocation = Wr
            }
          },
          metadata: dr
        }, Xr, Sr), (0, xr.g)(null, null, mr, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: rr => "wheelDeltaPercentage" in rr,
            get: rr => rr.wheelDeltaPercentage,
            set: (rr, Wr) => {
              rr.wheelDeltaPercentage = Wr
            }
          },
          metadata: dr
        }, Br, Nr), dr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: dr
        })
      })(), rr
    })();
    Lr.d.ArcRotateCameraMouseWheelInput = Or;
    var kr, hr, cr = or(41263);
    class br extends Lr.h {
      constructor(rr) {
        super(rr)
      }
      addMouseWheel() {
        return this.add(new Or), this
      }
      addPointers() {
        return this.add(new ar), this
      }
      addKeyboard() {
        return this.add(new Ar), this
      }
    }(kr = br.prototype).addVRDeviceOrientation ?? (kr.addVRDeviceOrientation = (0, cr.f)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (hr = br.prototype).addGamepad ?? (hr.addGamepad = (0, cr.f)("ArcRotateCameraInputsManager", "addGamepad"));
    var Gr = or(41402),
      tr = or(41645),
      er = or(41651);
    class Ir extends tr.e {
      constructor(rr, Wr, or) {
        super(rr, Wr, or), this.input = new er.d({
          pan: (rr, Wr) => {
            this.panAccumulatedPixels.x += rr, this.panAccumulatedPixels.y += Wr
          },
          rotate: (rr, Wr) => {
            this.rotationAccumulatedPixels.x += rr, this.rotationAccumulatedPixels.y += Wr
          },
          zoom: rr => {
            this.zoomAccumulatedPixels += rr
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

    function vr(rr, Wr) {
      return isNaN(rr) ? Wr : rr
    }
    let Mr = (() => {
        var rr;
        let Wr, or, mr, gr, nr, Sr, Nr, Ur, Lr, Qr, Fr, ar, Cr, Ar, fr, wr, Or, kr, hr, cr, Gr, tr, er, Mr, Jr, qr, Hr, ur, Tr = Kr.e,
          Yr = [],
          sr = [],
          yr = [],
          ir = [],
          Pr = [],
          jr = [],
          rW = [],
          WW = [],
          oW = [],
          mW = [],
          xW = [],
          VW = [],
          ZW = [],
          dW = [],
          RW = [],
          gW = [],
          XW = [],
          nW = [],
          SW = [],
          EW = [],
          BW = [],
          NW = [],
          UW = [],
          zW = [],
          DW = [],
          pW = [],
          KW = [],
          LW = [],
          lW = [],
          QW = [],
          FW = [],
          aW = [],
          CW = [],
          AW = [],
          fW = [],
          wW = [],
          OW = [],
          kW = [],
          hW = [],
          cW = [],
          bW = [],
          GW = [],
          tW = [],
          eW = [],
          IW = [],
          vW = [],
          MW = [];
        return rr = class extends Tr {
          get target() {
            return this.Pn
          }
          set target(rr) {
            this.setTarget(rr)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(rr) {
            rr && this.setTarget(rr)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(rr) {
            this.setPosition(rr)
          }
          set upVector(rr) {
            this._upToYMatrix || (this._yToUpMatrix = new dr.b, this._upToYMatrix = new dr.b, this._upVector = dr.j.Zero()), rr.normalize(), this._upVector.f4(rr), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            dr.b.RotationAlignToRef(dr.j.UpReadOnly, this._upVector, this._yToUpMatrix), dr.b.RotationAlignToRef(this._upVector, dr.j.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const rr = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(rr) < this._rotationEpsilon ? 0 : rr
          }
          set inertialAlphaOffset(rr) {
            this._inertialAlphaOffset = rr, 0 === rr && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const rr = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(rr) < this._rotationEpsilon ? 0 : rr
          }
          set inertialBetaOffset(rr) {
            this._inertialBetaOffset = rr, 0 === rr && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const rr = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(rr) < this._rotationEpsilon ? 0 : rr
          }
          set inertialRadiusOffset(rr) {
            this._inertialRadiusOffset = rr, 0 === rr && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(rr) {
            this._panningInertia = rr, this.movement && (this.movement.panInertia = rr)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(rr) {
            this._inertia = rr, this.movement && (this.movement.rotationInertia = rr, this.movement.zoomInertia = rr)
          }
          get angularSensibilityX() {
            const rr = this.inputs.attached.pointers;
            return rr ? rr.angularSensibilityX : 0
          }
          set angularSensibilityX(rr) {
            const Wr = this.inputs.attached.pointers;
            Wr && (Wr.angularSensibilityX = rr)
          }
          get angularSensibilityY() {
            const rr = this.inputs.attached.pointers;
            return rr ? rr.angularSensibilityY : 0
          }
          set angularSensibilityY(rr) {
            const Wr = this.inputs.attached.pointers;
            Wr && (Wr.angularSensibilityY = rr)
          }
          get pinchPrecision() {
            const rr = this.inputs.attached.pointers;
            return rr ? rr.pinchPrecision : 0
          }
          set pinchPrecision(rr) {
            const Wr = this.inputs.attached.pointers;
            Wr && (Wr.pinchPrecision = rr)
          }
          get pinchDeltaPercentage() {
            const rr = this.inputs.attached.pointers;
            return rr ? rr.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(rr) {
            const Wr = this.inputs.attached.pointers;
            Wr && (Wr.pinchDeltaPercentage = rr)
          }
          get useNaturalPinchZoom() {
            const rr = this.inputs.attached.pointers;
            return !!rr && rr.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(rr) {
            const Wr = this.inputs.attached.pointers;
            Wr && (Wr.useNaturalPinchZoom = rr)
          }
          get panningSensibility() {
            const rr = this.inputs.attached.pointers;
            return rr ? rr.panningSensibility : 0
          }
          set panningSensibility(rr) {
            const Wr = this.inputs.attached.pointers;
            Wr && (Wr.panningSensibility = rr)
          }
          get keysUp() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysUp : []
          }
          set keysUp(rr) {
            const Wr = this.inputs.attached.keyboard;
            Wr && (Wr.keysUp = rr)
          }
          get keysDown() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysDown : []
          }
          set keysDown(rr) {
            const Wr = this.inputs.attached.keyboard;
            Wr && (Wr.keysDown = rr)
          }
          get keysLeft() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysLeft : []
          }
          set keysLeft(rr) {
            const Wr = this.inputs.attached.keyboard;
            Wr && (Wr.keysLeft = rr)
          }
          get keysRight() {
            const rr = this.inputs.attached.keyboard;
            return rr ? rr.keysRight : []
          }
          set keysRight(rr) {
            const Wr = this.inputs.attached.keyboard;
            Wr && (Wr.keysRight = rr)
          }
          get wheelPrecision() {
            const rr = this.inputs.attached.mousewheel;
            return rr ? rr.wheelPrecision : 0
          }
          set wheelPrecision(rr) {
            const Wr = this.inputs.attached.mousewheel;
            Wr && (Wr.wheelPrecision = rr)
          }
          get zoomToMouseLocation() {
            const rr = this.inputs.attached.mousewheel;
            return !!rr && rr.zoomToMouseLocation
          }
          set zoomToMouseLocation(rr) {
            const Wr = this.inputs.attached.mousewheel;
            Wr && (Wr.zoomToMouseLocation = rr)
          }
          get wheelDeltaPercentage() {
            const rr = this.inputs.attached.mousewheel;
            return rr ? rr.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(rr) {
            const Wr = this.inputs.attached.mousewheel;
            Wr && (Wr.wheelDeltaPercentage = rr)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(rr) {
            this._useCtrlForPanningInternal = rr;
            const Wr = this.movement.input,
              or = Wr.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !rr && or ? Wr.inputMap.splice(Wr.inputMap.indexOf(or), 1) : rr && !or && Wr.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const mr = Wr.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !rr && mr ? Wr.inputMap.splice(Wr.inputMap.indexOf(mr), 1) : rr && !mr && Wr.addEntry({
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
          set _panningMouseButton(rr) {
            this._panningMouseButtonInternal = rr;
            const Wr = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            Wr && (Wr.button = rr)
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
          set useBouncingBehavior(rr) {
            rr !== this.useBouncingBehavior && (rr ? (this._bouncingBehavior = new zr, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(rr) {
            rr !== this.useFramingBehavior && (rr ? (this._framingBehavior = new Dr, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(rr) {
            rr !== this.useAutoRotationBehavior && (rr ? (this._autoRotationBehavior = new Br, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(rr, Wr, or, mr, Vr, Rr) {
            var gr;
            let Xr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(rr, dr.j.Zero(), Rr, Xr), gr = this, this.alpha = ((0, xr.k)(this, Yr), (0, xr.k)(this, sr, void 0)), this.beta = ((0, xr.k)(this, yr), (0, xr.k)(this, ir, void 0)), this.radius = ((0, xr.k)(this, Pr), (0, xr.k)(this, jr, void 0)), this.overrideCloneAlphaBetaRadius = ((0, xr.k)(this, rW), (0, xr.k)(this, WW, void 0)), this.Pn = ((0, xr.k)(this, oW), (0, xr.k)(this, mW, void 0)), this._targetHost = ((0, xr.k)(this, xW), (0, xr.k)(this, VW, void 0)), this._upToYMatrix = (0, xr.k)(this, ZW), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, xr.k)(this, dW, null), this.upperAlphaLimit = ((0, xr.k)(this, RW), (0, xr.k)(this, gW, null)), this.lowerBetaLimit = ((0, xr.k)(this, XW), (0, xr.k)(this, nW, .01)), this.upperBetaLimit = ((0, xr.k)(this, SW), (0, xr.k)(this, EW, Math.PI - .01)), this.lowerRadiusLimit = ((0, xr.k)(this, BW), (0, xr.k)(this, NW, null)), this.upperRadiusLimit = ((0, xr.k)(this, UW), (0, xr.k)(this, zW, null)), this.lowerTargetYLimit = ((0, xr.k)(this, DW), (0, xr.k)(this, pW, -1 / 0)), this.inertialPanningX = ((0, xr.k)(this, KW), (0, xr.k)(this, LW, 0)), this.inertialPanningY = ((0, xr.k)(this, lW), (0, xr.k)(this, QW, 0)), this.pinchToPanMaxDistance = ((0, xr.k)(this, FW), (0, xr.k)(this, aW, 20)), this.panningDistanceLimit = ((0, xr.k)(this, CW), (0, xr.k)(this, AW, null)), this.panningOriginTarget = ((0, xr.k)(this, fW), (0, xr.k)(this, wW, dr.j.Zero())), this._panningInertia = ((0, xr.k)(this, OW), .9), this._inertia = .9, this.zoomOnFactor = (0, xr.k)(this, kW, 1), this.targetScreenOffset = ((0, xr.k)(this, hW), (0, xr.k)(this, cW, dr.i.Zero())), this.allowUpsideDown = ((0, xr.k)(this, bW), (0, xr.k)(this, GW, !0)), this.useInputToRestoreState = ((0, xr.k)(this, tW), (0, xr.k)(this, eW, !0)), this.restoreStateInterpolationFactor = ((0, xr.k)(this, IW), (0, xr.k)(this, vW, 0)), this._currentInterpolationFactor = ((0, xr.k)(this, MW), 0), this._viewMatrix = new dr.b, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new dr.j(1, 1, 0), this._transformedDirection = new dr.j, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new Zr.e, this.checkCollisions = !1, this.collisionRadius = new dr.j(.5, .5, .5), this._previousPosition = dr.j.Zero(), this._collisionVelocity = dr.j.Zero(), this._newPosition = dr.j.Zero(), this._computationVector = dr.j.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new dr.j(NaN, NaN, NaN), this._goalTargetScreenOffset = new dr.i(NaN, NaN), this._onCollisionPositionChange = function(rr, Wr) {
              let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              or ? (gr.setPosition(Wr), gr.OB && gr.OB(or)) : gr._previousPosition.f4(gr._position);
              const mr = Math.cos(gr.alpha),
                xr = Math.sin(gr.alpha),
                Vr = Math.cos(gr.beta);
              let Zr = Math.sin(gr.beta);
              0 === Zr && (Zr = 1e-4);
              const dr = gr._getTargetPosition();
              gr._computationVector.ior(gr.radius * mr * Zr, gr.radius * Vr, gr.radius * xr * Zr), dr.addToRef(gr._computationVector, gr._newPosition), gr._position.f4(gr._newPosition);
              let Rr = gr.upVector;
              gr.allowUpsideDown && gr.beta < 0 && (Rr = Rr.clone(), Rr = Rr.VE()), gr._computeViewMatrix(gr._position, dr, Rr), gr._viewMatrix.addAtIndex(12, gr.targetScreenOffset.x), gr._viewMatrix.addAtIndex(13, gr.targetScreenOffset.y), gr._collisionTriggered = !1
            }, this.Pn = dr.j.Zero(), Vr && this.setTarget(Vr), this.alpha = Wr, this.beta = or, this.radius = mr, this.getViewMatrix(), this.inputs = new br(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new Ir(this.U_(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.Pn = new dr.j(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = dr.i.Zero()
          }
          _updateCache(rr) {
            rr || super._updateCache(), this._cache.Pn.f4(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.f4(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const rr = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? rr.addToRef(this._targetBoundingCenter, this.Pn) : this.Pn.f4(rr)
            }
            const rr = this._getLockedTargetPosition();
            return rr || this.Pn
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > Er.c && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              Vr = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != Vr ? this._currentInterpolationFactor = Vr : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = vr(rr, this._goalAlpha), this._goalBeta = vr(Wr, this._goalBeta), this._goalRadius = vr(or, this._goalRadius), this._goalTarget.set(vr(mr.x, this._goalTarget.x), vr(mr.y, this._goalTarget.y), vr(mr.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(vr(xr.x, this._goalTargetScreenOffset.x), vr(xr.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, Rr.d)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, Rr.d)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, Rr.d)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, Rr.d)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.Pn.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(rr, Wr) {
            let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const xr = arguments;
            Wr = lr.g.BackCompatCameraNoPreventDefault(xr), this._useCtrlForPanning = or, this._panningMouseButton = mr, "boolean" === typeof xr[0] && (xr.length > 1 && (this._useCtrlForPanning = xr[1]), xr.length > 2 && (this._panningMouseButton = xr[2])), this.inputs.attachElement(Wr), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(rr, Wr, or) {
            const mr = this.invertRotation ? -1 : 1;
            let xr = rr * this._calculateHandednessMultiplier();
            this.beta < 0 && (xr *= -1), this.alpha += xr * mr, this.beta += Wr * mr, this.radius -= or
          }
          _applyPanDelta(rr, Wr) {
            const or = dr.h.uC[0].ior(rr, Wr, Wr);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), or.multiplyInPlace(this.panningAxis), dr.j.TransformNormalToRef(or, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const rr = this.upVector,
                Wr = dr.j.CrossToRef(this._transformedDirection, rr, this._transformedDirection);
              dr.j.CrossToRef(rr, Wr, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.Pn);
                dr.j.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.Pn.f4(this._transformedDirection)
              } else {
                if (this.parent) {
                  const rr = dr.h.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(rr), rr.transposeToRef(rr), dr.j.TransformCoordinatesToRef(this._transformedDirection, rr, this._transformedDirection)
                }
                this.Pn.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let rr = !1;
            this.movement.computeCurrentFrameDeltas();
            const Wr = this.movement.rotationDeltaCurrentFrame,
              or = this.movement.zoomDeltaCurrentFrame,
              mr = this.movement.panDeltaCurrentFrame;
            if (0 === Wr.x && 0 === Wr.y && 0 === or && 0 === mr.x && 0 === mr.y || (rr = !0, 0 === Wr.x && 0 === Wr.y && 0 === or || this._applyRotationAndZoomDelta(Wr.x, Wr.y, or), 0 === mr.x && 0 === mr.y || this._applyPanDelta(mr.x, mr.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), rr = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const Wr = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < Wr && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Wr && (this.inertialPanningY = 0), rr = !0
            }
            if (rr) this.stopInterpolation();
            else if (this._isInterpolating) {
              let rr = !1;
              const Wr = this._scene.pD().getDeltaTime() / 1e3,
                or = 1 - Math.pow(2, -Wr / this._currentInterpolationFactor),
                mr = vr(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const Wr = dr.h.uC[0].set(vr(this._goalTarget.x, this.Pn.x), vr(this._goalTarget.y, this.Pn.y), vr(this._goalTarget.z, this.Pn.z));
                dr.j.LerpToRef(this.target, Wr, or, this.Pn), 10 * dr.j.Distance(this.target, Wr) / mr < Er.c ? (this._goalTarget.set(NaN, NaN, NaN), this.target.f4(Wr), this.setTarget(this.target, !1, !0, !0)) : rr = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const Wr = dr.e.RotationAlphaBetaGammaToRef(vr(this._goalAlpha, this.alpha), vr(this._goalBeta, this.beta), 0, dr.h.Quaternion[0]),
                  mr = dr.e.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, dr.h.Quaternion[1]),
                  xr = dr.e.SlerpToRef(mr, Wr, or, dr.h.Quaternion[2]);
                xr.normalize();
                const Vr = xr.toAlphaBetaGammaToRef(dr.h.uC[0]);
                if (this.alpha = Vr.x, this.beta = Vr.y, xr.isApprox(Wr, Er.c / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const rr = Wr.toAlphaBetaGammaToRef(dr.h.uC[0]);
                  this.alpha = rr.x, this.beta = rr.y
                } else rr = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (mr - this.radius) * or, Math.abs(mr / this.radius - 1) < Er.c ? (this._goalRadius = NaN, this.radius = mr) : rr = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const Wr = dr.h.Vector2[0].set(vr(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), vr(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                dr.i.LerpToRef(this.targetScreenOffset, Wr, or, this.targetScreenOffset), dr.i.Distance(this.targetScreenOffset, Wr) < Er.c ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.f4(Wr)) : rr = !0
              }
              this._isInterpolating = rr
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || dr.j.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const rr = this.alpha;
            var Wr, or;
            this.alpha = function(rr) {
              let Wr = Math.PI / 2;
              return 0 === rr.x && 0 === rr.z || (Wr = Math.acos(rr.x / Math.sqrt(Math.pow(rr.x, 2) + Math.pow(rr.z, 2)))), rr.z < 0 && (Wr = 2 * Math.PI - Wr), Wr
            }(this._computationVector), this.beta = (Wr = this._computationVector.y, or = this.radius, Math.acos(Wr / or));
            const mr = Math.round((rr - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * mr * Math.PI, this._checkLimits()
          }
          setPosition(rr) {
            this._position.equals(rr) || (this._position.f4(rr), this.rebuildAnglesAndRadius())
          }
          setTarget(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (mr = this.overrideCloneAlphaBetaRadius ?? mr, rr.computeWorldMatrix) Wr && rr.p_ ? this._targetBoundingCenter = rr.p_().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, rr.computeWorldMatrix(), this._targetHost = rr, this.Pn = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const Wr = rr,
                mr = this._getTargetPosition();
              if (mr && !or && mr.equals(Wr)) return;
              this._targetHost = null, this.Pn = Wr, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            mr || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const rr = Math.cos(this.alpha),
              Wr = Math.sin(this.alpha),
              or = Math.cos(this.beta);
            let mr = Math.sin(this.beta);
            0 === mr && (mr = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const xr = this._getTargetPosition();
            if (this._computationVector.ior(this.radius * rr * mr, this.radius * or, this.radius * Wr * mr), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || dr.j.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), xr.addToRef(this._computationVector, this._newPosition), this.U_().collisionsEnabled && this.checkCollisions) {
              const rr = this.U_().collisionCoordinator;
              this._collider || (this._collider = rr.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, rr.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.f4(this._newPosition);
              let rr = this.upVector;
              this.allowUpsideDown && mr < 0 && (rr = rr.VE()), this._computeViewMatrix(this._position, xr, rr), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.f4(xr), this._viewMatrix
          }
          zoomOn(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            rr = rr || this.U_().meshes;
            const or = Xr.e.MinMax(rr);
            let mr = this._calculateLowerRadiusFromModelBoundingSphere(or.min, or.max);
            if (mr = Math.max(Math.min(mr, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = mr * this.zoomOnFactor, this.mode === pr.c.ORTHOGRAPHIC_CAMERA) {
              const rr = this.U_().pD().getAspectRatio(this),
                Wr = mr * this.zoomOnFactor / 2;
              this.orthoLeft = -Wr * rr, this.orthoRight = Wr * rr, this.orthoBottom = -Wr, this.orthoTop = Wr
            }
            this.focusOn({
              min: or.min,
              max: or.max,
              QS: mr
            }, Wr)
          }
          focusOn(rr) {
            let Wr, or, mr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === rr.min) {
              const mr = rr || this.U_().meshes;
              Wr = Xr.e.MinMax(mr), or = dr.j.Distance(Wr.min, Wr.max)
            } else {
              Wr = rr, or = rr.QS
            }
            this.Pn = Xr.e.Center(Wr), mr || (this.maxZ = 2 * or)
          }
          createRigCamera(Wr, or) {
            let mr = 0;
            switch (this.cameraRigMode) {
              case pr.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case pr.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case pr.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case pr.c.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case pr.c.RIG_MODE_VR:
                mr = this._cameraRigParams.stereoHalfAngle * (0 === or ? 1 : -1);
                break;
              case pr.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                mr = this._cameraRigParams.stereoHalfAngle * (0 === or ? -1 : 1)
            }
            const xr = new rr(Wr, this.alpha + mr, this.beta, this.radius, this.Pn, this.U_());
            return xr._cameraRigParams = {}, xr.isRigCamera = !0, xr.rigParent = this, xr.upVector = this.upVector, xr.mode = this.mode, xr.orthoLeft = this.orthoLeft, xr.orthoRight = this.orthoRight, xr.orthoBottom = this.orthoBottom, xr.orthoTop = this.orthoTop, xr
          }
          _updateRigCameras() {
            const rr = this._rigCameras[0],
              Wr = this._rigCameras[1];
            switch (rr.beta = Wr.beta = this.beta, this.cameraRigMode) {
              case pr.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case pr.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case pr.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case pr.c.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case pr.c.RIG_MODE_VR:
                rr.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Wr.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case pr.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                rr.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Wr.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(rr, Wr) {
            let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const mr = dr.j.Distance(rr, Wr),
              xr = this.U_().pD().getAspectRatio(this),
              Vr = Math.tan(this.fov / 2),
              Zr = Vr * xr,
              Rr = .5 * mr * or,
              gr = Rr * Math.sqrt(1 + 1 / (Zr * Zr)),
              Xr = Rr * Math.sqrt(1 + 1 / (Vr * Vr));
            return Math.max(gr, Xr)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const Zr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Tr[Symbol.metadata] ?? null) : void 0;
          Wr = [(0, Vr.G)()], or = [(0, Vr.G)()], mr = [(0, Vr.G)()], gr = [(0, Vr.G)()], nr = [(0, Vr.D)("target")], Sr = [(0, Vr.v)("targetHost")], Nr = [(0, Vr.G)()], Ur = [(0, Vr.G)()], Lr = [(0, Vr.G)()], Qr = [(0, Vr.G)()], Fr = [(0, Vr.G)()], ar = [(0, Vr.G)()], Cr = [(0, Vr.G)()], Ar = [(0, Vr.G)()], fr = [(0, Vr.G)()], wr = [(0, Vr.G)()], Or = [(0, Vr.G)()], kr = [(0, Vr.G)()], hr = [(0, Vr.G)()], cr = [(0, Vr.G)()], Gr = [(0, Vr.D)()], tr = [(0, Vr.G)()], er = [(0, Vr.G)()], Mr = [(0, Vr.G)()], Jr = [(0, Vr.C)()], qr = [(0, Vr.G)()], Hr = [(0, Vr.G)()], ur = [(0, Vr.G)()], (0, xr.g)(rr, null, Nr, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: rr => "inertialAlphaOffset" in rr,
              get: rr => rr.inertialAlphaOffset
            },
            metadata: Zr
          }, null, Yr), (0, xr.g)(rr, null, Ur, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: rr => "inertialBetaOffset" in rr,
              get: rr => rr.inertialBetaOffset
            },
            metadata: Zr
          }, null, Yr), (0, xr.g)(rr, null, Lr, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: rr => "inertialRadiusOffset" in rr,
              get: rr => rr.inertialRadiusOffset
            },
            metadata: Zr
          }, null, Yr), (0, xr.g)(rr, null, tr, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: rr => "panningInertia" in rr,
              get: rr => rr.panningInertia
            },
            metadata: Zr
          }, null, Yr), (0, xr.g)(rr, null, er, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: rr => "zoomToMouseLocation" in rr,
              get: rr => rr.zoomToMouseLocation
            },
            metadata: Zr
          }, null, Yr), (0, xr.g)(null, null, Wr, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: rr => "alpha" in rr,
              get: rr => rr.alpha,
              set: (rr, Wr) => {
                rr.alpha = Wr
              }
            },
            metadata: Zr
          }, sr, yr), (0, xr.g)(null, null, or, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: rr => "beta" in rr,
              get: rr => rr.beta,
              set: (rr, Wr) => {
                rr.beta = Wr
              }
            },
            metadata: Zr
          }, ir, Pr), (0, xr.g)(null, null, mr, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: rr => "radius" in rr,
              get: rr => rr.radius,
              set: (rr, Wr) => {
                rr.radius = Wr
              }
            },
            metadata: Zr
          }, jr, rW), (0, xr.g)(null, null, gr, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: rr => "overrideCloneAlphaBetaRadius" in rr,
              get: rr => rr.overrideCloneAlphaBetaRadius,
              set: (rr, Wr) => {
                rr.overrideCloneAlphaBetaRadius = Wr
              }
            },
            metadata: Zr
          }, WW, oW), (0, xr.g)(null, null, nr, {
            kind: "field",
            name: "Pn",
            static: !1,
            private: !1,
            access: {
              has: rr => "Pn" in rr,
              get: rr => rr.Pn,
              set: (rr, Wr) => {
                rr.Pn = Wr
              }
            },
            metadata: Zr
          }, mW, xW), (0, xr.g)(null, null, Sr, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: rr => "_targetHost" in rr,
              get: rr => rr._targetHost,
              set: (rr, Wr) => {
                rr._targetHost = Wr
              }
            },
            metadata: Zr
          }, VW, ZW), (0, xr.g)(null, null, Qr, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "lowerAlphaLimit" in rr,
              get: rr => rr.lowerAlphaLimit,
              set: (rr, Wr) => {
                rr.lowerAlphaLimit = Wr
              }
            },
            metadata: Zr
          }, dW, RW), (0, xr.g)(null, null, Fr, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "upperAlphaLimit" in rr,
              get: rr => rr.upperAlphaLimit,
              set: (rr, Wr) => {
                rr.upperAlphaLimit = Wr
              }
            },
            metadata: Zr
          }, gW, XW), (0, xr.g)(null, null, ar, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "lowerBetaLimit" in rr,
              get: rr => rr.lowerBetaLimit,
              set: (rr, Wr) => {
                rr.lowerBetaLimit = Wr
              }
            },
            metadata: Zr
          }, nW, SW), (0, xr.g)(null, null, Cr, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "upperBetaLimit" in rr,
              get: rr => rr.upperBetaLimit,
              set: (rr, Wr) => {
                rr.upperBetaLimit = Wr
              }
            },
            metadata: Zr
          }, EW, BW), (0, xr.g)(null, null, Ar, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "lowerRadiusLimit" in rr,
              get: rr => rr.lowerRadiusLimit,
              set: (rr, Wr) => {
                rr.lowerRadiusLimit = Wr
              }
            },
            metadata: Zr
          }, NW, UW), (0, xr.g)(null, null, fr, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "upperRadiusLimit" in rr,
              get: rr => rr.upperRadiusLimit,
              set: (rr, Wr) => {
                rr.upperRadiusLimit = Wr
              }
            },
            metadata: Zr
          }, zW, DW), (0, xr.g)(null, null, wr, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "lowerTargetYLimit" in rr,
              get: rr => rr.lowerTargetYLimit,
              set: (rr, Wr) => {
                rr.lowerTargetYLimit = Wr
              }
            },
            metadata: Zr
          }, pW, KW), (0, xr.g)(null, null, Or, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: rr => "inertialPanningX" in rr,
              get: rr => rr.inertialPanningX,
              set: (rr, Wr) => {
                rr.inertialPanningX = Wr
              }
            },
            metadata: Zr
          }, LW, lW), (0, xr.g)(null, null, kr, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: rr => "inertialPanningY" in rr,
              get: rr => rr.inertialPanningY,
              set: (rr, Wr) => {
                rr.inertialPanningY = Wr
              }
            },
            metadata: Zr
          }, QW, FW), (0, xr.g)(null, null, hr, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: rr => "pinchToPanMaxDistance" in rr,
              get: rr => rr.pinchToPanMaxDistance,
              set: (rr, Wr) => {
                rr.pinchToPanMaxDistance = Wr
              }
            },
            metadata: Zr
          }, aW, CW), (0, xr.g)(null, null, cr, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: rr => "panningDistanceLimit" in rr,
              get: rr => rr.panningDistanceLimit,
              set: (rr, Wr) => {
                rr.panningDistanceLimit = Wr
              }
            },
            metadata: Zr
          }, AW, fW), (0, xr.g)(null, null, Gr, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: rr => "panningOriginTarget" in rr,
              get: rr => rr.panningOriginTarget,
              set: (rr, Wr) => {
                rr.panningOriginTarget = Wr
              }
            },
            metadata: Zr
          }, wW, OW), (0, xr.g)(null, null, Mr, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: rr => "zoomOnFactor" in rr,
              get: rr => rr.zoomOnFactor,
              set: (rr, Wr) => {
                rr.zoomOnFactor = Wr
              }
            },
            metadata: Zr
          }, kW, hW), (0, xr.g)(null, null, Jr, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: rr => "targetScreenOffset" in rr,
              get: rr => rr.targetScreenOffset,
              set: (rr, Wr) => {
                rr.targetScreenOffset = Wr
              }
            },
            metadata: Zr
          }, cW, bW), (0, xr.g)(null, null, qr, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: rr => "allowUpsideDown" in rr,
              get: rr => rr.allowUpsideDown,
              set: (rr, Wr) => {
                rr.allowUpsideDown = Wr
              }
            },
            metadata: Zr
          }, GW, tW), (0, xr.g)(null, null, Hr, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: rr => "useInputToRestoreState" in rr,
              get: rr => rr.useInputToRestoreState,
              set: (rr, Wr) => {
                rr.useInputToRestoreState = Wr
              }
            },
            metadata: Zr
          }, eW, IW), (0, xr.g)(null, null, ur, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: rr => "restoreStateInterpolationFactor" in rr,
              get: rr => rr.restoreStateInterpolationFactor,
              set: (rr, Wr) => {
                rr.restoreStateInterpolationFactor = Wr
              }
            },
            metadata: Zr
          }, vW, MW), Zr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Zr
          })
        })(), rr
      })(),
      Jr = !1;
    Jr || (Jr = !0, gr.e.AddNodeConstructor("ArcRotateCamera", ((rr, Wr) => () => new Mr(rr, 0, 0, 1, dr.j.Zero(), Wr))), (0, Gr.f)("BABYLON.ArcRotateCamera", Mr))
  },
  43378: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => pr
    });
    var mr = or(41414),
      xr = or(41421),
      Vr = or(41274),
      Zr = or(41374),
      dr = or(41405),
      Rr = or(43383),
      gr = or(41402),
      Xr = or(41203),
      nr = or(41440),
      Sr = or(41200),
      Er = or(41230),
      Br = or(41459),
      Nr = or(41428),
      Ur = or(41497);
    var zr = or(41277);
    let Dr = !1;
    let pr = (() => {
        var rr;
        let Wr, or, gr, pr, Kr, Lr, lr, Qr, Fr, ar = dr.b,
          Cr = [],
          Ar = [],
          fr = [],
          wr = [],
          Or = [],
          kr = [],
          hr = [],
          cr = [],
          br = [],
          Gr = [],
          tr = [],
          er = [],
          Ir = [],
          vr = [],
          Mr = [];
        return rr = class extends ar {
          set boundingBoxSize(rr) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(rr)) return;
            this._boundingBoxSize = rr;
            const Wr = this.U_();
            Wr && Wr.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(rr) {
            this._rotationY = rr, this.setReflectionTextureMatrix(Zr.b.RotationY(this._rotationY))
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
          constructor(rr, Wr) {
            let or, xr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Vr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              dr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              gr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              nr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              pr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              Kr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Lr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              lr = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              Qr = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              Fr = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              ar = arguments.length > 13 ? arguments[13] : void 0,
              Jr = arguments.length > 14 ? arguments[14] : void 0;
            super(Wr), this._delayedOnLoad = (0, mr.k)(this, Cr), this.onLoadObservable = new Xr.e, this.url = (0, mr.k)(this, Ar, void 0), this.boundingBoxPosition = ((0, mr.k)(this, fr), (0, mr.k)(this, wr, Zr.j.Zero())), this._boundingBoxSize = (0, mr.k)(this, Or), this._rotationY = 0, this._files = (0, mr.k)(this, kr, null), this._forcedExtension = ((0, mr.k)(this, hr), (0, mr.k)(this, cr, null)), this._extensions = ((0, mr.k)(this, br), (0, mr.k)(this, Gr, null)), this._textureMatrix = ((0, mr.k)(this, tr), (0, mr.k)(this, er, void 0)), this._textureMatrixRefraction = ((0, mr.k)(this, Ir), (0, mr.k)(this, vr, new Zr.b)), this._format = (0, mr.k)(this, Mr), this._buffer = null, Dr || (Dr = !0, zr.b.prototype._partialLoadFile = function(rr, Wr, or, mr) {
              let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(rr, (rr => {
                or[Wr] = rr, or._internalCount++, 6 === or._internalCount && mr(or)
              }), void 0, void 0, !0, ((rr, Wr) => {
                xr && rr && xr(rr.status + " " + rr.statusText, Wr)
              }))
            }, zr.b.prototype._cascadeLoadFiles = function(rr, Wr, or) {
              let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const xr = [];
              xr._internalCount = 0;
              for (let Vr = 0; Vr < 6; Vr++) this._partialLoadFile(or[Vr], Vr, xr, Wr, mr)
            }, zr.b.prototype._cascadeLoadImgs = function(rr, Wr, or, mr) {
              let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Vr = arguments.length > 5 ? arguments[5] : void 0;
              const Zr = [];
              Zr._internalCount = 0;
              for (let dr = 0; dr < 6; dr++) this._partialLoadImg(mr[dr], dr, Zr, rr, Wr, or, xr, Vr)
            }, zr.b.prototype._partialLoadImg = function(rr, Wr, or, mr, xr, Vr) {
              let Zr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                dr = arguments.length > 7 ? arguments[7] : void 0;
              const Rr = (0, Nr.b)();
              (0, Br.k)(rr, (rr => {
                or[Wr] = rr, or._internalCount++, mr && mr.removePendingData(Rr), 6 === or._internalCount && Vr && Vr(xr, or)
              }), ((rr, Wr) => {
                mr && mr.removePendingData(Rr), Zr && Zr(rr, Wr)
              }), mr ? mr.offlineProvider : null, dr), mr && mr.addPendingData(Rr)
            }, zr.b.prototype.createCubeTextureBase = function(rr, Wr, or, mr) {
              let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                Zr = arguments.length > 6 ? arguments[6] : void 0,
                dr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                Rr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                gr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                Xr = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                nr = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                Br = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                Nr = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                zr = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                Dr = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const pr = nr || new Sr.e(this, 7);
              pr.isCube = !0, pr.url = rr, pr.generateMipMaps = !mr, pr._lodGenerationScale = gr, pr._lodGenerationOffset = Xr, pr._useSRGBBuffer = !!zr && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!mr), pr !== nr && (pr.label = rr.substring(0, 60)), this._doNotHandleContextLost || (pr._extension = dr, pr._files = or, pr._buffer = Dr);
              const Kr = rr;
              this._transformTextureUrl && !nr && (rr = this._transformTextureUrl(rr));
              const Lr = dr ?? function(rr) {
                  const Wr = rr.split("?")[0],
                    or = Wr.lastIndexOf(".");
                  return or > -1 ? Wr.substring(or).toLowerCase() : ""
                }(rr),
                lr = (0, Ur.e)(Lr),
                Qr = (rr, Wr) => {
                  pr.dispose(), Vr ? Vr(rr, Wr) : rr && Er.c.Warn(rr)
                },
                Fr = (Vr, nr) => {
                  rr === Kr ? Vr && Qr(Vr.status + " " + Vr.statusText, nr) : (Er.c.Warn(`Failed to load ${rr}, falling back to the ${Kr}`), this.createCubeTextureBase(Kr, Wr, or, !!mr, xr, Qr, Zr, dr, Rr, gr, Xr, pr, Br, Nr, zr, Dr))
                };
              if (lr) lr.then((mr => {
                const Vr = rr => {
                  Br && Br(pr, rr), mr.loadCubeData(rr, pr, Rr, xr, ((rr, Wr) => {
                    Qr(rr, Wr)
                  }))
                };
                Dr ? Vr(Dr) : or && 6 === or.length ? mr.supportCascades ? this._cascadeLoadFiles(Wr, (rr => Vr(rr.map((rr => new Uint8Array(rr))))), or, Qr) : Qr("Textures type does not support cascades.") : this._loadFile(rr, (rr => Vr(new Uint8Array(rr))), void 0, Wr ? Wr.offlineProvider || null : void 0, !0, Fr)
              }));
              else {
                if (!or || 0 === or.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(Wr, pr, ((rr, Wr) => {
                  Nr && Nr(rr, Wr)
                }), or, Qr)
              }
              return this._internalTexturesCache.push(pr), pr
            }), this.name = rr, this.url = rr, this._noMipmap = Vr, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Zr.b.Identity(), this.coordinatesMode = Rr.h.CUBIC_MODE;
            let qr = null;
            null === xr || Array.isArray(xr) ? (this._noMipmap = Vr, this._format = pr, this._createPolynomials = lr, or = xr, this._loaderOptions = ar, this._useSRGBBuffer = Jr, this._lodScale = Qr, this._lodOffset = Fr) : (or = xr.extensions ?? null, this._noMipmap = xr.noMipmap ?? !1, dr = xr.files ?? null, qr = xr.buffer ?? null, this._format = xr.format ?? 5, Kr = xr.prefiltered ?? !1, Lr = xr.forcedExtension ?? null, this._createPolynomials = xr.createPolynomials ?? !1, this._lodScale = xr.lodScale ?? .8, this._lodOffset = xr.lodOffset ?? 0, this._loaderOptions = xr.loaderOptions, this._useSRGBBuffer = xr.useSRGBBuffer, this._sphericalPolynomialTargetSize = xr.sphericalPolynomialTargetSize ?? 0, gr = xr.onLoad ?? null, nr = xr.onError ?? null), (rr || dr) && this.updateURL(rr, Lr, gr, Kr, nr, or, this.U_()?.useDelayedTextureLoading, dr, qr)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Zr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              dr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Rr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = rr), this.url = rr, Wr && (this._forcedExtension = Wr);
            const gr = rr.lastIndexOf("."),
              Xr = Wr || (gr > -1 ? rr.substring(gr).toLowerCase() : ""),
              nr = 0 === Xr.indexOf(".dds"),
              Sr = 0 === Xr.indexOf(".env"),
              Er = 0 === Xr.indexOf(".basis");
            if (Sr ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = mr, mr && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), dr) this._files = dr;
            else if (Er || Sr || nr || Vr || (Vr = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, Vr) {
              for (let Wr = 0; Wr < Vr.length; Wr++) this._files.push(rr + Vr[Wr]);
              this._extensions = Vr
            }
            this._buffer = Rr, Zr ? (this.delayLoadState = 4, this._delayedOnLoad = or, this._delayedOnError = xr) : this._loadTexture(or, xr)
          }
          delayLoad(rr) {
            4 === this.delayLoadState && (rr && (this._forcedExtension = rr), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(rr) {
            if (rr.updateFlag === this._textureMatrix.updateFlag) return;
            if (rr.isIdentity() !== this._textureMatrix.isIdentity() && this.U_()?.markAllMaterialsAsDirty(1, (rr => -1 !== rr.getActiveTextures().indexOf(this))), this._textureMatrix = rr, !this.U_()?.useRightHandedSystem) return;
            const Wr = Zr.h.uC[0],
              or = Zr.h.Quaternion[0],
              mr = Zr.h.uC[1];
            this._textureMatrix.decompose(Wr, or, mr), or.z *= -1, or.w *= -1, Zr.b.ComposeToRef(Wr, or, mr, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.U_()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const or = this.U_(),
              mr = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const xr = () => {
                this.onLoadObservable.notifyObservers(this), mr && (mr.dispose(), this.U_()?.markAllMaterialsAsDirty(1)), rr && rr()
              },
              Zr = (rr, or) => {
                this._loadingError = !0, this._errorObject = {
                  message: rr,
                  exception: or
                }, Wr && Wr(rr, or), Rr.h.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? Vr.c.SetImmediate((() => xr())) : this._texture.onLoadedObservable.add((() => xr())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, or, this._lodScale, this._lodOffset, rr, Zr, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, or, this._files, this._noMipmap, rr, Zr, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let Wr = 0;
            const or = this.irradianceTexture,
              mr = nr.c.Clone((() => {
                const or = new rr(this.url, this.U_() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return Wr = or.uniqueId, or
              }), this);
            return mr.uniqueId = Wr, or && !this.irradianceTexture && (this.irradianceTexture = or), mr
          }
        }, (() => {
          const Vr = "function" === typeof Symbol && Symbol.metadata ? Object.create(ar[Symbol.metadata] ?? null) : void 0;
          Wr = [(0, xr.G)()], or = [(0, xr.D)()], gr = [(0, xr.D)()], pr = [(0, xr.G)("rotationY")], Kr = [(0, xr.G)("files")], Lr = [(0, xr.G)("forcedExtension")], lr = [(0, xr.G)("extensions")], Qr = [(0, xr.r)("textureMatrix")], Fr = [(0, xr.r)("textureMatrixRefraction")], (0, mr.g)(rr, null, gr, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: rr => "boundingBoxSize" in rr,
              get: rr => rr.boundingBoxSize
            },
            metadata: Vr
          }, null, Cr), (0, mr.g)(rr, null, pr, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: rr => "rotationY" in rr,
              set: (rr, Wr) => {
                rr.rotationY = Wr
              }
            },
            metadata: Vr
          }, null, Cr), (0, mr.g)(null, null, Wr, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: rr => "url" in rr,
              get: rr => rr.url,
              set: (rr, Wr) => {
                rr.url = Wr
              }
            },
            metadata: Vr
          }, Ar, fr), (0, mr.g)(null, null, or, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: rr => "boundingBoxPosition" in rr,
              get: rr => rr.boundingBoxPosition,
              set: (rr, Wr) => {
                rr.boundingBoxPosition = Wr
              }
            },
            metadata: Vr
          }, wr, Or), (0, mr.g)(null, null, Kr, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: rr => "_files" in rr,
              get: rr => rr._files,
              set: (rr, Wr) => {
                rr._files = Wr
              }
            },
            metadata: Vr
          }, kr, hr), (0, mr.g)(null, null, Lr, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: rr => "_forcedExtension" in rr,
              get: rr => rr._forcedExtension,
              set: (rr, Wr) => {
                rr._forcedExtension = Wr
              }
            },
            metadata: Vr
          }, cr, br), (0, mr.g)(null, null, lr, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: rr => "_extensions" in rr,
              get: rr => rr._extensions,
              set: (rr, Wr) => {
                rr._extensions = Wr
              }
            },
            metadata: Vr
          }, Gr, tr), (0, mr.g)(null, null, Qr, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: rr => "_textureMatrix" in rr,
              get: rr => rr._textureMatrix,
              set: (rr, Wr) => {
                rr._textureMatrix = Wr
              }
            },
            metadata: Vr
          }, er, Ir), (0, mr.g)(null, null, Fr, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: rr => "_textureMatrixRefraction" in rr,
              get: rr => rr._textureMatrixRefraction,
              set: (rr, Wr) => {
                rr._textureMatrixRefraction = Wr
              }
            },
            metadata: Vr
          }, vr, Mr), Vr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vr
          })
        })(), rr
      })(),
      Kr = !1;

    function Lr(rr, Wr, or) {
      let mr = "";
      for (const xr of rr) mr += xr;
      return new pr(mr, Wr, null, or, rr)
    }

    function lr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        mr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const xr = Wr.useDelayedTextureLoading;
      Wr.useDelayedTextureLoading = !1;
      const Vr = new pr(rr, Wr, null, !1, null, null, null, void 0, !0, or, mr);
      return Wr.useDelayedTextureLoading = xr, Vr
    }

    function Qr(rr, Wr, or) {
      const mr = nr.c.Parse((() => {
        let mr = !1;
        return rr.prefiltered && (mr = rr.prefiltered), new pr(or + (rr.url ?? rr.name), Wr, rr.extensions, !1, rr.files || null, null, null, void 0, mr, rr.forcedExtension)
      }), rr, Wr);
      if (rr.boundingBoxPosition && (mr.boundingBoxPosition = Zr.j.FromArray(rr.boundingBoxPosition)), rr.boundingBoxSize && (mr.boundingBoxSize = Zr.j.FromArray(rr.boundingBoxSize)), rr.animations)
        for (let xr = 0; xr < rr.animations.length; xr++) {
          const Wr = rr.animations[xr],
            or = (0, gr.d)("BABYLON.Animation");
          or && mr.animations.push(or.Parse(Wr))
        }
      return mr
    }
    Kr || (Kr = !0, pr.CreateFromImages = Lr, pr.CreateFromPrefilteredData = lr, pr.Parse = Qr, Rr.h._CubeTextureParser = Qr, (0, gr.f)("BABYLON.CubeTexture", pr))
  },
  43422: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => gr
    });
    var mr = or(41230),
      xr = or(43383),
      Vr = or(41317),
      Zr = or(41214),
      dr = or(41200);
    let Rr = !1;
    class gr extends xr.h {
      constructor(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          gr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Xr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          nr = arguments.length > 6 ? arguments[6] : void 0;
        const Sr = !or || or._isScene;
        super(null, Sr ? or : or?.xx, Sr ? !mr : or, nr, gr, void 0, void 0, void 0, void 0, Xr), Rr || (Rr = !0, Zr.ThinEngine.prototype.createDynamicTexture = function(rr, Wr, or, mr) {
          const xr = new dr.e(this, 4);
          return xr.baseWidth = rr, xr.baseHeight = Wr, or && (rr = this.needPOTTextures ? (0, Vr.d)(rr, this._caps.maxTextureSize) : rr, Wr = this.needPOTTextures ? (0, Vr.d)(Wr, this._caps.maxTextureSize) : Wr), xr.width = rr, xr.height = Wr, xr.isReady = !1, xr.generateMipMaps = or, xr.samplingMode = mr, this.updateTextureSamplingMode(mr, xr), this._internalTexturesCache.push(xr), xr
        }, Zr.ThinEngine.prototype.updateDynamicTexture = function(rr, Wr, or) {
          let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            xr = arguments.length > 4 ? arguments[4] : void 0,
            Vr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!rr) return;
          const Zr = this._gl,
            dr = Zr.TEXTURE_2D,
            Rr = this._bindTextureDirectly(dr, rr, !0, Vr);
          this._unpackFlipY(void 0 === or ? rr.invertY : or), mr && Zr.pixelStorei(Zr.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const gr = this._getWebGLTextureType(rr.type),
            Xr = this._getInternalFormat(xr || rr.format),
            nr = this._getRGBABufferInternalSizedFormat(rr.type, Xr);
          Zr.texImage2D(dr, 0, nr, Xr, gr, Wr), rr.generateMipMaps && Zr.generateMipmap(dr), Rr || this._bindTextureDirectly(dr, null), mr && Zr.pixelStorei(Zr.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), xr && (rr.format = xr), rr._dynamicTextureSource = Wr, rr._premulAlpha = mr, rr.invertY = or || !1, rr.isReady = !0
        }), this.name = rr, this.wrapU = xr.h.CLAMP_ADDRESSMODE, this.wrapV = xr.h.CLAMP_ADDRESSMODE, this._generateMipMaps = mr;
        const Er = this._getEngine();
        if (!Er) return;
        if (Wr.getContext) this._canvas = Wr, this._ownCanvas = !1, this._texture = Er.createDynamicTexture(this._canvas.width, this._canvas.height, mr, gr);
        else {
          this._canvas = Er.createCanvas(1, 1), this._ownCanvas = !0;
          const rr = Wr;
          rr.width || 0 === rr.width ? this._texture = Er.createDynamicTexture(rr.width, rr.height, mr, gr) : this._texture = Er.createDynamicTexture(Wr, Wr, mr, gr)
        }
        const Br = this.getSize();
        this._canvas.width !== Br.width && (this._canvas.width = Br.width), this._canvas.height !== Br.height && (this._canvas.height = Br.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(rr) {
        this._canvas.width = rr.width, this._canvas.height = rr.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(rr.width, rr.height, this._generateMipMaps, this.samplingMode)
      }
      scale(rr) {
        const Wr = this.getSize();
        Wr.width *= rr, Wr.height *= rr, this._recreate(Wr)
      }
      scaleTo(rr, Wr) {
        const or = this.getSize();
        or.width = rr, or.height = Wr, this._recreate(or)
      }
      getContext() {
        return this._context
      }
      clear(rr) {
        const Wr = this.getSize();
        rr && (this._context.fillStyle = rr), this._context.clearRect(0, 0, Wr.width, Wr.height)
      }
      update(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === rr || rr, Wr, this._format || void 0, void 0, or)
      }
      drawText(rr, Wr, or, mr, xr, Vr, Zr) {
        let dr = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const Rr = this.getSize();
        if (Vr && (this._context.fillStyle = Vr, this._context.fillRect(0, 0, Rr.width, Rr.height)), this._context.font = mr, null === Wr || void 0 === Wr) {
          const or = this._context.measureText(rr);
          Wr = (Rr.width - or.width) / 2
        }
        if (null === or || void 0 === or) {
          const rr = parseInt(mr.replace(/\D/g, ""));
          or = Rr.height / 2 + rr / 3.65
        }
        this._context.fillStyle = xr || "", this._context.fillText(rr, Wr, or), dr && this.update(Zr)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const rr = this.U_();
        if (!rr) return this;
        const Wr = this.getSize(),
          or = new gr(this.name, Wr, rr, this._generateMipMaps);
        return or.hasAlpha = this.hasAlpha, or.level = this.level, or.wrapU = this.wrapU, or.wrapV = this.wrapV, or
      }
      serialize() {
        const rr = this.U_();
        rr && !rr.isReady() && mr.c.Warn("The scene must be ready before serializing the dynamic texture");
        const Wr = super.serialize();
        return gr._IsCanvasElement(this._canvas) && (Wr.base64String = this._canvas.toDataURL()), Wr.invertY = this._invertY, Wr.samplingMode = this.samplingMode, Wr
      }
      static _IsCanvasElement(rr) {
        return void 0 !== rr.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  43401: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr
    });
    var mr = or(43383);
    class xr extends mr.h {
      get depth() {
        return this._depth
      }
      constructor(rr, Wr, or, xr, Vr, Zr) {
        let dr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Rr = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          gr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : mr.h.TRILINEAR_SAMPLINGMODE,
          Xr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          nr = arguments.length > 10 ? arguments[10] : void 0,
          Sr = arguments.length > 11 ? arguments[11] : void 0;
        super(null, Zr, !dr, Rr), this.format = Vr, this._texture = Zr.pD().createRawTexture2DArray(rr, Wr, or, xr, Vr, dr, Rr, gr, null, Xr, nr ?? 0, Sr), this._depth = xr, this.is2DArray = !0
      }
      update(rr) {
        this.updateMipLevel(rr, 0)
      }
      updateMipLevel(rr, Wr) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, rr, this._texture.format, this._texture.invertY, null, this._texture.type, Wr)
      }
      static CreateRGBATexture(rr, Wr, or, mr, Vr) {
        return new xr(rr, Wr, or, mr, 5, Vr, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  43386: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr.h
    });
    var mr = or(43383);
    (0, mr.e)()
  },
  43395: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr.b
    });
    var mr = or(41761);
    (0, mr.e)()
  },
  43359: (rr, Wr, or) => {
    (0, or(41842).c)()
  },
  43411: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr.e
    });
    var mr = or(41794);
    (0, mr.f)()
  },
  42484: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr.e
    });
    var mr = or(41828);
    (0, mr.d)()
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);