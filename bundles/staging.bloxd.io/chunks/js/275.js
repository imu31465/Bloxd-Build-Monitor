/*! For license information please see 31brog.275.4661de51.chunk.js.LICENSE.txt */
export const id = 275;
export const ids = [275, 282];
export const modules = {
  40538: rr => {
    rr.exports = function(rr) {
      return null != rr && null != rr.constructor && "function" === typeof rr.constructor.isBuffer && rr.constructor.isBuffer(rr)
    }
  },
  40515: (rr, Lr, tr) => {
    var pr = tr(40522),
      sr = tr(40529),
      Kr = tr(40538);
    tr.g.__TYPEDARRAY_POOL || (tr.g.__TYPEDARRAY_POOL = {
      UINT8: sr([32, 0]),
      UINT16: sr([32, 0]),
      UINT32: sr([32, 0]),
      INT8: sr([32, 0]),
      INT16: sr([32, 0]),
      INT32: sr([32, 0]),
      FLOAT: sr([32, 0]),
      DOUBLE: sr([32, 0]),
      DATA: sr([32, 0]),
      UINT8C: sr([32, 0]),
      BUFFER: sr([32, 0])
    });
    var Cr = "undefined" !== typeof Uint8ClampedArray,
      br = tr.g.__TYPEDARRAY_POOL;
    br.UINT8C || (br.UINT8C = sr([32, 0])), br.BUFFER || (br.BUFFER = sr([32, 0]));
    var kr = br.DATA,
      Sr = br.BUFFER;

    function Rr(rr) {
      if (rr) {
        var Lr = rr.length || rr.byteLength,
          tr = pr.log2(Lr);
        kr[tr].push(rr)
      }
    }

    function Nr(rr) {
      rr = pr.nextPow2(rr);
      var Lr = pr.log2(rr),
        tr = kr[Lr];
      return tr.length > 0 ? tr.pop() : new ArrayBuffer(rr)
    }

    function yr(rr) {
      return new Uint8Array(Nr(rr), 0, rr)
    }

    function qr(rr) {
      return new Uint16Array(Nr(2 * rr), 0, rr)
    }

    function Br(rr) {
      return new Uint32Array(Nr(4 * rr), 0, rr)
    }

    function ar(rr) {
      return new Int8Array(Nr(rr), 0, rr)
    }

    function er(rr) {
      return new Int16Array(Nr(2 * rr), 0, rr)
    }

    function Zr(rr) {
      return new Int32Array(Nr(4 * rr), 0, rr)
    }

    function vr(rr) {
      return new Float32Array(Nr(4 * rr), 0, rr)
    }

    function wr(rr) {
      return new Float64Array(Nr(8 * rr), 0, rr)
    }

    function xr(rr) {
      return Cr ? new Uint8ClampedArray(Nr(rr), 0, rr) : yr(rr)
    }

    function jr(rr) {
      return new DataView(Nr(rr), 0, rr)
    }
    Lr.free = function(rr) {
      if (Kr(rr)) Sr[pr.log2(rr.length)].push(rr);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(rr) && (rr = rr.buffer), !rr) return;
        var Lr = rr.length || rr.byteLength,
          tr = 0 | pr.log2(Lr);
        kr[tr].push(rr)
      }
    }, Lr.freeUint8 = Lr.freeUint16 = Lr.freeUint32 = Lr.freeInt8 = Lr.freeInt16 = Lr.freeInt32 = Lr.freeFloat32 = Lr.freeFloat = Lr.freeFloat64 = Lr.freeDouble = Lr.freeUint8Clamped = Lr.freeDataView = function(rr) {
      Rr(rr.buffer)
    }, Lr.freeArrayBuffer = Rr, Lr.freeBuffer = function(rr) {
      Sr[pr.log2(rr.length)].push(rr)
    }, Lr.malloc = function(rr, Lr) {
      if (void 0 === Lr || "arraybuffer" === Lr) return Nr(rr);
      switch (Lr) {
        case "uint8":
          return yr(rr);
        case "uint16":
          return qr(rr);
        case "uint32":
          return Br(rr);
        case "int8":
          return ar(rr);
        case "int16":
          return er(rr);
        case "int32":
          return Zr(rr);
        case "float":
        case "float32":
          return vr(rr);
        case "double":
        case "float64":
          return wr(rr);
        case "uint8_clamped":
          return xr(rr);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return jr(rr);
        default:
          return null
      }
      return null
    }, Lr.mallocArrayBuffer = Nr, Lr.mallocUint8 = yr, Lr.mallocUint16 = qr, Lr.mallocUint32 = Br, Lr.mallocInt8 = ar, Lr.mallocInt16 = er, Lr.mallocInt32 = Zr, Lr.mallocFloat32 = Lr.mallocFloat = vr, Lr.mallocFloat64 = Lr.mallocDouble = wr, Lr.mallocUint8Clamped = xr, Lr.mallocDataView = jr, Lr.clearCache = function() {
      for (var rr = 0; rr < 32; ++rr) br.UINT8[rr].length = 0, br.UINT16[rr].length = 0, br.UINT32[rr].length = 0, br.INT8[rr].length = 0, br.INT16[rr].length = 0, br.INT32[rr].length = 0, br.FLOAT[rr].length = 0, br.DOUBLE[rr].length = 0, br.UINT8C[rr].length = 0, kr[rr].length = 0, Sr[rr].length = 0
    }
  },
  40522: (rr, Lr) => {
    function tr(rr) {
      var Lr = 32;
      return (rr &= -rr) && Lr--, 65535 & rr && (Lr -= 16), 16711935 & rr && (Lr -= 8), 252645135 & rr && (Lr -= 4), 858993459 & rr && (Lr -= 2), 1431655765 & rr && (Lr -= 1), Lr
    }
    Lr.INT_BITS = 32, Lr.INT_MAX = 2147483647, Lr.INT_MIN = -1 << 31, Lr.sign = function(rr) {
      return (rr > 0) - (rr < 0)
    }, Lr.abs = function(rr) {
      var Lr = rr >> 31;
      return (rr ^ Lr) - Lr
    }, Lr.min = function(rr, Lr) {
      return Lr ^ (rr ^ Lr) & -(rr < Lr)
    }, Lr.max = function(rr, Lr) {
      return rr ^ (rr ^ Lr) & -(rr < Lr)
    }, Lr.isPow2 = function(rr) {
      return !(rr & rr - 1) && !!rr
    }, Lr.log2 = function(rr) {
      var Lr, tr;
      return Lr = (rr > 65535) << 4, Lr |= tr = ((rr >>>= Lr) > 255) << 3, Lr |= tr = ((rr >>>= tr) > 15) << 2, (Lr |= tr = ((rr >>>= tr) > 3) << 1) | (rr >>>= tr) >> 1
    }, Lr.log10 = function(rr) {
      return rr >= 1e9 ? 9 : rr >= 1e8 ? 8 : rr >= 1e7 ? 7 : rr >= 1e6 ? 6 : rr >= 1e5 ? 5 : rr >= 1e4 ? 4 : rr >= 1e3 ? 3 : rr >= 100 ? 2 : rr >= 10 ? 1 : 0
    }, Lr.popCount = function(rr) {
      return 16843009 * ((rr = (858993459 & (rr -= rr >>> 1 & 1431655765)) + (rr >>> 2 & 858993459)) + (rr >>> 4) & 252645135) >>> 24
    }, Lr.countTrailingZeros = tr, Lr.nextPow2 = function(rr) {
      return rr += 0 === rr, --rr, rr |= rr >>> 1, rr |= rr >>> 2, rr |= rr >>> 4, rr |= rr >>> 8, (rr |= rr >>> 16) + 1
    }, Lr.prevPow2 = function(rr) {
      return rr |= rr >>> 1, rr |= rr >>> 2, rr |= rr >>> 4, rr |= rr >>> 8, (rr |= rr >>> 16) - (rr >>> 1)
    }, Lr.parity = function(rr) {
      return rr ^= rr >>> 16, rr ^= rr >>> 8, rr ^= rr >>> 4, 27030 >>> (rr &= 15) & 1
    };
    var pr = new Array(256);
    ! function(rr) {
      for (var Lr = 0; Lr < 256; ++Lr) {
        var tr = Lr,
          pr = Lr,
          sr = 7;
        for (tr >>>= 1; tr; tr >>>= 1) pr <<= 1, pr |= 1 & tr, --sr;
        rr[Lr] = pr << sr & 255
      }
    }(pr), Lr.reverse = function(rr) {
      return pr[255 & rr] << 24 | pr[rr >>> 8 & 255] << 16 | pr[rr >>> 16 & 255] << 8 | pr[rr >>> 24 & 255]
    }, Lr.interleave2 = function(rr, Lr) {
      return (rr = 1431655765 & ((rr = 858993459 & ((rr = 252645135 & ((rr = 16711935 & ((rr &= 65535) | rr << 8)) | rr << 4)) | rr << 2)) | rr << 1)) | (Lr = 1431655765 & ((Lr = 858993459 & ((Lr = 252645135 & ((Lr = 16711935 & ((Lr &= 65535) | Lr << 8)) | Lr << 4)) | Lr << 2)) | Lr << 1)) << 1
    }, Lr.deinterleave2 = function(rr, Lr) {
      return (rr = 65535 & ((rr = 16711935 & ((rr = 252645135 & ((rr = 858993459 & ((rr = rr >>> Lr & 1431655765) | rr >>> 1)) | rr >>> 2)) | rr >>> 4)) | rr >>> 16)) << 16 >> 16
    }, Lr.interleave3 = function(rr, Lr, tr) {
      return rr = 1227133513 & ((rr = 3272356035 & ((rr = 251719695 & ((rr = 4278190335 & ((rr &= 1023) | rr << 16)) | rr << 8)) | rr << 4)) | rr << 2), (rr |= (Lr = 1227133513 & ((Lr = 3272356035 & ((Lr = 251719695 & ((Lr = 4278190335 & ((Lr &= 1023) | Lr << 16)) | Lr << 8)) | Lr << 4)) | Lr << 2)) << 1) | (tr = 1227133513 & ((tr = 3272356035 & ((tr = 251719695 & ((tr = 4278190335 & ((tr &= 1023) | tr << 16)) | tr << 8)) | tr << 4)) | tr << 2)) << 2
    }, Lr.deinterleave3 = function(rr, Lr) {
      return (rr = 1023 & ((rr = 4278190335 & ((rr = 251719695 & ((rr = 3272356035 & ((rr = rr >>> Lr & 1227133513) | rr >>> 2)) | rr >>> 4)) | rr >>> 8)) | rr >>> 16)) << 22 >> 22
    }, Lr.nextCombination = function(rr) {
      var Lr = rr | rr - 1;
      return Lr + 1 | (~Lr & -~Lr) - 1 >>> tr(rr) + 1
    }
  },
  40511: (rr, Lr, tr) => {
    rr.exports = function(rr, Lr, tr) {
      switch (arguments.length) {
        case 1:
          return pr = [], Sr(sr = rr, sr, Rr, !0), pr;
        case 2:
          return "function" === typeof Lr ? Sr(rr, rr, Lr, !0) : function(rr, Lr) {
            return pr = [], Sr(rr, Lr, Rr, !1), pr
          }(rr, Lr);
        case 3:
          return Sr(rr, Lr, tr, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var sr
    };
    var pr, sr = tr(40515),
      Kr = tr(40547),
      Cr = tr(40562);

    function br(rr, Lr) {
      for (var tr = 0; tr < rr; ++tr)
        if (!(Lr[tr] <= Lr[tr + rr])) return !0;
      return !1
    }

    function kr(rr, Lr, tr, pr) {
      for (var sr = 0, Kr = 0, Cr = 0, kr = rr.length; Cr < kr; ++Cr) {
        var Sr = rr[Cr];
        if (!br(Lr, Sr)) {
          for (var Rr = 0; Rr < 2 * Lr; ++Rr) tr[sr++] = Sr[Rr];
          pr[Kr++] = Cr
        }
      }
      return Kr
    }

    function Sr(rr, Lr, tr, pr) {
      var br = rr.length,
        Sr = Lr.length;
      if (!(br <= 0 || Sr <= 0)) {
        var Rr = rr[0].length >>> 1;
        if (!(Rr <= 0)) {
          var Nr, yr = sr.mallocDouble(2 * Rr * br),
            qr = sr.mallocInt32(br);
          if ((br = kr(rr, Rr, yr, qr)) > 0) {
            if (1 === Rr && pr) Kr.init(br), Nr = Kr.sweepComplete(Rr, tr, 0, br, yr, qr, 0, br, yr, qr);
            else {
              var Br = sr.mallocDouble(2 * Rr * Sr),
                ar = sr.mallocInt32(Sr);
              (Sr = kr(Lr, Rr, Br, ar)) > 0 && (Kr.init(br + Sr), Nr = 1 === Rr ? Kr.sweepBipartite(Rr, tr, 0, br, yr, qr, 0, Sr, Br, ar) : Cr(Rr, tr, pr, br, yr, qr, Sr, Br, ar), sr.free(Br), sr.free(ar))
            }
            sr.free(yr), sr.free(qr)
          }
          return Nr
        }
      }
    }

    function Rr(rr, Lr) {
      pr.push([rr, Lr])
    }
  },
  40570: (rr, Lr) => {
    var tr = "d",
      pr = "ax",
      sr = "fp",
      Kr = "es",
      Cr = "rs",
      br = "re",
      kr = "rb",
      Sr = "bs",
      Rr = "be",
      Nr = "bb",
      yr = [tr, pr, "vv", Cr, br, kr, "ri", Sr, Rr, Nr, "bi"];

    function qr(rr) {
      var Lr = "bruteForce" + (rr ? "Full" : "Partial"),
        pr = [],
        Cr = yr.slice();
      rr || Cr.splice(3, 0, sr);
      var br = ["function " + Lr + "(" + Cr.join() + "){"];

      function kr(Lr, sr) {
        var Cr = function(rr, Lr, pr) {
          var sr = "bruteForce" + (rr ? "Red" : "Blue") + (Lr ? "Flip" : "") + (pr ? "Full" : ""),
            Cr = ["function ", sr, "(", yr.join(), "){", "var ", Kr, "=2*", tr, ";"],
            br = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            kr = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (pr ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return rr ? Cr.push(br, "Q", ":", kr) : Cr.push(kr, "Q", ":", br), pr ? Cr.push("if(y1<x0||x1<y0)continue;") : Lr ? Cr.push("if(y0<=x0||x1<y0)continue;") : Cr.push("if(y0<x0||x1<y0)continue;"), Cr.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), Lr ? Cr.push("yi,xi") : Cr.push("xi,yi"), Cr.push(");if(rv!==void 0)return rv;}}}"), {
            name: sr,
            code: Cr.join("")
          }
        }(Lr, sr, rr);
        pr.push(Cr.code), br.push("return " + Cr.name + "(" + yr.join() + ");")
      }
      br.push("if(re-rs>be-bs){"), rr ? (kr(!0, !1), br.push("}else{"), kr(!1, !1)) : (br.push("if(fp){"), kr(!0, !0), br.push("}else{"), kr(!0, !1), br.push("}}else{if(fp){"), kr(!1, !0), br.push("}else{"), kr(!1, !1), br.push("}")), br.push("}}return " + Lr);
      var Sr = pr.join("") + br.join("");
      return new Function(Sr)()
    }
    Lr.partial = qr(!1), Lr.full = qr(!0)
  },
  40562: (rr, Lr, tr) => {
    rr.exports = function(rr, Lr, tr, Kr, Rr, Hr, Er, Yr, Fr) {
      ! function(rr, Lr) {
        var tr = 8 * sr.log2(Lr + 1) * (rr + 1) | 0,
          Kr = sr.nextPow2(xr * tr);
        gr.length < Kr && (pr.free(gr), gr = pr.mallocInt32(Kr));
        var Cr = sr.nextPow2(jr * tr);
        cr.length < Cr && (pr.free(cr), cr = pr.mallocDouble(Cr))
      }(rr, Kr + Er);
      var ir, nr = 0,
        Dr = 2 * rr;
      lr(nr++, 0, 0, Kr, 0, Er, tr ? 16 : 0, -1 / 0, 1 / 0), tr || lr(nr++, 0, 0, Er, 0, Kr, 1, -1 / 0, 1 / 0);
      for (; nr > 0;) {
        var Tr = (nr -= 1) * xr,
          Jr = gr[Tr],
          Wr = gr[Tr + 1],
          Pr = gr[Tr + 2],
          or = gr[Tr + 3],
          Or = gr[Tr + 4],
          Ar = gr[Tr + 5],
          dr = nr * jr,
          Ir = cr[dr],
          Xr = cr[dr + 1],
          Mr = 1 & Ar,
          hr = !!(16 & Ar),
          mr = Rr,
          Gr = Hr,
          Qr = Yr,
          Vr = Fr;
        if (Mr && (mr = Yr, Gr = Fr, Qr = Rr, Vr = Hr), !(2 & Ar && Wr >= (Pr = er(rr, Jr, Wr, Pr, mr, Gr, Xr))) && !(4 & Ar && (Wr = Zr(rr, Jr, Wr, Pr, mr, Gr, Ir)) >= Pr)) {
          var zr = Pr - Wr,
            Ur = Or - or;
          if (hr) {
            if (rr * zr * (zr + Ur) < qr) {
              if (void 0 !== (ir = kr.scanComplete(rr, Jr, Lr, Wr, Pr, mr, Gr, or, Or, Qr, Vr))) return ir;
              continue
            }
          } else {
            if (rr * Math.min(zr, Ur) < Nr) {
              if (void 0 !== (ir = Cr(rr, Jr, Lr, Mr, Wr, Pr, mr, Gr, or, Or, Qr, Vr))) return ir;
              continue
            }
            if (rr * zr * Ur < yr) {
              if (void 0 !== (ir = kr.scanBipartite(rr, Jr, Lr, Mr, Wr, Pr, mr, Gr, or, Or, Qr, Vr))) return ir;
              continue
            }
          }
          var rL = Br(rr, Jr, Wr, Pr, mr, Gr, Ir, Xr);
          if (Wr < rL)
            if (rr * (rL - Wr) < Nr) {
              if (void 0 !== (ir = br(rr, Jr + 1, Lr, Wr, rL, mr, Gr, or, Or, Qr, Vr))) return ir
            } else if (Jr === rr - 2) {
            if (void 0 !== (ir = Mr ? kr.sweepBipartite(rr, Lr, or, Or, Qr, Vr, Wr, rL, mr, Gr) : kr.sweepBipartite(rr, Lr, Wr, rL, mr, Gr, or, Or, Qr, Vr))) return ir
          } else lr(nr++, Jr + 1, Wr, rL, or, Or, Mr, -1 / 0, 1 / 0), lr(nr++, Jr + 1, or, Or, Wr, rL, 1 ^ Mr, -1 / 0, 1 / 0);
          if (rL < Pr) {
            var LL = Sr(rr, Jr, or, Or, Qr, Vr),
              tL = Qr[Dr * LL + Jr],
              pL = ar(rr, Jr, LL, Or, Qr, Vr, tL);
            if (pL < Or && lr(nr++, Jr, rL, Pr, pL, Or, (4 | Mr) + (hr ? 16 : 0), tL, Xr), or < LL && lr(nr++, Jr, rL, Pr, or, LL, (2 | Mr) + (hr ? 16 : 0), Ir, tL), LL + 1 === pL) {
              if (void 0 !== (ir = hr ? ur(rr, Jr, Lr, rL, Pr, mr, Gr, LL, Qr, Vr[LL]) : fr(rr, Jr, Lr, Mr, rL, Pr, mr, Gr, LL, Qr, Vr[LL]))) return ir
            } else if (LL < pL) {
              var sL;
              if (hr) {
                if (rL < (sL = vr(rr, Jr, rL, Pr, mr, Gr, tL))) {
                  var KL = ar(rr, Jr, rL, sL, mr, Gr, tL);
                  if (Jr === rr - 2) {
                    if (rL < KL && void 0 !== (ir = kr.sweepComplete(rr, Lr, rL, KL, mr, Gr, LL, pL, Qr, Vr))) return ir;
                    if (KL < sL && void 0 !== (ir = kr.sweepBipartite(rr, Lr, KL, sL, mr, Gr, LL, pL, Qr, Vr))) return ir
                  } else rL < KL && lr(nr++, Jr + 1, rL, KL, LL, pL, 16, -1 / 0, 1 / 0), KL < sL && (lr(nr++, Jr + 1, KL, sL, LL, pL, 0, -1 / 0, 1 / 0), lr(nr++, Jr + 1, LL, pL, KL, sL, 1, -1 / 0, 1 / 0))
                }
              } else rL < (sL = Mr ? wr(rr, Jr, rL, Pr, mr, Gr, tL) : vr(rr, Jr, rL, Pr, mr, Gr, tL)) && (Jr === rr - 2 ? ir = Mr ? kr.sweepBipartite(rr, Lr, LL, pL, Qr, Vr, rL, sL, mr, Gr) : kr.sweepBipartite(rr, Lr, rL, sL, mr, Gr, LL, pL, Qr, Vr) : (lr(nr++, Jr + 1, rL, sL, LL, pL, Mr, -1 / 0, 1 / 0), lr(nr++, Jr + 1, LL, pL, rL, sL, 1 ^ Mr, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var pr = tr(40515),
      sr = tr(40522),
      Kr = tr(40570),
      Cr = Kr.partial,
      br = Kr.full,
      kr = tr(40547),
      Sr = tr(40576),
      Rr = tr(40579),
      Nr = 128,
      yr = 1 << 22,
      qr = 1 << 22,
      Br = Rr("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      ar = Rr("lo===p0", ["p0"]),
      er = Rr("lo<p0", ["p0"]),
      Zr = Rr("hi<=p0", ["p0"]),
      vr = Rr("lo<=p0&&p0<=hi", ["p0"]),
      wr = Rr("lo<p0&&p0<=hi", ["p0"]),
      xr = 6,
      jr = 2,
      gr = pr.mallocInt32(1024),
      cr = pr.mallocDouble(1024);

    function lr(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
      var Sr = xr * rr;
      gr[Sr] = Lr, gr[Sr + 1] = tr, gr[Sr + 2] = pr, gr[Sr + 3] = sr, gr[Sr + 4] = Kr, gr[Sr + 5] = Cr;
      var Rr = jr * rr;
      cr[Rr] = br, cr[Rr + 1] = kr
    }

    function fr(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
      var Nr = 2 * rr,
        yr = kr * Nr,
        qr = Sr[yr + Lr];
      rr: for (var Br = sr, ar = sr * Nr; Br < Kr; ++Br, ar += Nr) {
        var er = Cr[ar + Lr],
          Zr = Cr[ar + Lr + rr];
        if (!(qr < er || Zr < qr) && (!pr || qr !== er)) {
          for (var vr, wr = br[Br], xr = Lr + 1; xr < rr; ++xr) {
            er = Cr[ar + xr], Zr = Cr[ar + xr + rr];
            var jr = Sr[yr + xr],
              gr = Sr[yr + xr + rr];
            if (Zr < jr || gr < er) continue rr
          }
          if (void 0 !== (vr = pr ? tr(Rr, wr) : tr(wr, Rr))) return vr
        }
      }
    }

    function ur(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
      var Rr = 2 * rr,
        Nr = br * Rr,
        yr = kr[Nr + Lr];
      rr: for (var qr = pr, Br = pr * Rr; qr < sr; ++qr, Br += Rr) {
        var ar = Cr[qr];
        if (ar !== Sr) {
          var er = Kr[Br + Lr],
            Zr = Kr[Br + Lr + rr];
          if (!(yr < er || Zr < yr)) {
            for (var vr = Lr + 1; vr < rr; ++vr) {
              er = Kr[Br + vr], Zr = Kr[Br + vr + rr];
              var wr = kr[Nr + vr],
                xr = kr[Nr + vr + rr];
              if (Zr < wr || xr < er) continue rr
            }
            var jr = tr(ar, Sr);
            if (void 0 !== jr) return jr
          }
        }
      }
    }
  },
  40576: (rr, Lr, tr) => {
    rr.exports = function(rr, Lr, tr, Cr, br, kr) {
      if (Cr <= tr + 1) return tr;
      var Sr = tr,
        Rr = Cr,
        Nr = Cr + tr >>> 1,
        yr = 2 * rr,
        qr = Nr,
        Br = br[yr * Nr + Lr];
      for (; Sr < Rr;) {
        if (Rr - Sr < sr) {
          Kr(rr, Lr, Sr, Rr, br, kr), Br = br[yr * Nr + Lr];
          break
        }
        var ar = Rr - Sr,
          er = Math.random() * ar + Sr | 0,
          Zr = br[yr * er + Lr],
          vr = Math.random() * ar + Sr | 0,
          wr = br[yr * vr + Lr],
          xr = Math.random() * ar + Sr | 0,
          jr = br[yr * xr + Lr];
        Zr <= wr ? jr >= wr ? (qr = vr, Br = wr) : Zr >= jr ? (qr = er, Br = Zr) : (qr = xr, Br = jr) : wr >= jr ? (qr = vr, Br = wr) : jr >= Zr ? (qr = er, Br = Zr) : (qr = xr, Br = jr);
        for (var gr = yr * (Rr - 1), cr = yr * qr, lr = 0; lr < yr; ++lr, ++gr, ++cr) {
          var fr = br[gr];
          br[gr] = br[cr], br[cr] = fr
        }
        var ur = kr[Rr - 1];
        kr[Rr - 1] = kr[qr], kr[qr] = ur;
        for (gr = yr * (Rr - 1), cr = yr * (qr = pr(rr, Lr, Sr, Rr - 1, br, kr, Br)), lr = 0; lr < yr; ++lr, ++gr, ++cr) {
          fr = br[gr];
          br[gr] = br[cr], br[cr] = fr
        }
        ur = kr[Rr - 1];
        if (kr[Rr - 1] = kr[qr], kr[qr] = ur, Nr < qr) {
          for (Rr = qr - 1; Sr < Rr && br[yr * (Rr - 1) + Lr] === Br;) Rr -= 1;
          Rr += 1
        } else {
          if (!(qr < Nr)) break;
          for (Sr = qr + 1; Sr < Rr && br[yr * Sr + Lr] === Br;) Sr += 1
        }
      }
      return pr(rr, Lr, tr, Nr, br, kr, br[yr * Nr + Lr])
    };
    var pr = tr(40579)("lo<p0", ["p0"]),
      sr = 8;

    function Kr(rr, Lr, tr, pr, sr, Kr) {
      for (var Cr = 2 * rr, br = Cr * (tr + 1) + Lr, kr = tr + 1; kr < pr; ++kr, br += Cr)
        for (var Sr = sr[br], Rr = kr, Nr = Cr * (kr - 1); Rr > tr && sr[Nr + Lr] > Sr; --Rr, Nr -= Cr) {
          for (var yr = Nr, qr = Nr + Cr, Br = 0; Br < Cr; ++Br, ++yr, ++qr) {
            var ar = sr[yr];
            sr[yr] = sr[qr], sr[qr] = ar
          }
          var er = Kr[Rr];
          Kr[Rr] = Kr[Rr - 1], Kr[Rr - 1] = er
        }
    }
  },
  40579: rr => {
    rr.exports = function(rr, tr) {
      var pr = "abcdef".split("").concat(tr),
        sr = [];
      rr.indexOf("lo") >= 0 && sr.push("lo=e[k+n]");
      rr.indexOf("hi") >= 0 && sr.push("hi=e[k+o]");
      return pr.push(Lr.replace("_", sr.join()).replace("$", rr)), Function.apply(void 0, pr)
    };
    var Lr = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  40555: rr => {
    rr.exports = function(rr, pr) {
      pr <= 4 * Lr ? tr(0, pr - 1, rr) : Sr(0, pr - 1, rr)
    };
    var Lr = 32;

    function tr(rr, Lr, tr) {
      for (var pr = 2 * (rr + 1), sr = rr + 1; sr <= Lr; ++sr) {
        for (var Kr = tr[pr++], Cr = tr[pr++], br = sr, kr = pr - 2; br-- > rr;) {
          var Sr = tr[kr - 2],
            Rr = tr[kr - 1];
          if (Sr < Kr) break;
          if (Sr === Kr && Rr < Cr) break;
          tr[kr] = Sr, tr[kr + 1] = Rr, kr -= 2
        }
        tr[kr] = Kr, tr[kr + 1] = Cr
      }
    }

    function pr(rr, Lr, tr) {
      Lr *= 2;
      var pr = tr[rr *= 2],
        sr = tr[rr + 1];
      tr[rr] = tr[Lr], tr[rr + 1] = tr[Lr + 1], tr[Lr] = pr, tr[Lr + 1] = sr
    }

    function sr(rr, Lr, tr) {
      Lr *= 2, tr[rr *= 2] = tr[Lr], tr[rr + 1] = tr[Lr + 1]
    }

    function Kr(rr, Lr, tr, pr) {
      Lr *= 2, tr *= 2;
      var sr = pr[rr *= 2],
        Kr = pr[rr + 1];
      pr[rr] = pr[Lr], pr[rr + 1] = pr[Lr + 1], pr[Lr] = pr[tr], pr[Lr + 1] = pr[tr + 1], pr[tr] = sr, pr[tr + 1] = Kr
    }

    function Cr(rr, Lr, tr, pr, sr) {
      Lr *= 2, sr[rr *= 2] = sr[Lr], sr[Lr] = tr, sr[rr + 1] = sr[Lr + 1], sr[Lr + 1] = pr
    }

    function br(rr, Lr, tr) {
      Lr *= 2;
      var pr = tr[rr *= 2],
        sr = tr[Lr];
      return !(pr < sr) && (pr !== sr || tr[rr + 1] > tr[Lr + 1])
    }

    function kr(rr, Lr, tr, pr) {
      var sr = pr[rr *= 2];
      return sr < Lr || sr === Lr && pr[rr + 1] < tr
    }

    function Sr(rr, Rr, Nr) {
      var yr = (Rr - rr + 1) / 6 | 0,
        qr = rr + yr,
        Br = Rr - yr,
        ar = rr + Rr >> 1,
        er = ar - yr,
        Zr = ar + yr,
        vr = qr,
        wr = er,
        xr = ar,
        jr = Zr,
        gr = Br,
        cr = rr + 1,
        lr = Rr - 1,
        fr = 0;
      br(vr, wr, Nr) && (fr = vr, vr = wr, wr = fr), br(jr, gr, Nr) && (fr = jr, jr = gr, gr = fr), br(vr, xr, Nr) && (fr = vr, vr = xr, xr = fr), br(wr, xr, Nr) && (fr = wr, wr = xr, xr = fr), br(vr, jr, Nr) && (fr = vr, vr = jr, jr = fr), br(xr, jr, Nr) && (fr = xr, xr = jr, jr = fr), br(wr, gr, Nr) && (fr = wr, wr = gr, gr = fr), br(wr, xr, Nr) && (fr = wr, wr = xr, xr = fr), br(jr, gr, Nr) && (fr = jr, jr = gr, gr = fr);
      for (var ur = Nr[2 * wr], Hr = Nr[2 * wr + 1], Er = Nr[2 * jr], Yr = Nr[2 * jr + 1], Fr = 2 * vr, ir = 2 * xr, nr = 2 * gr, Dr = 2 * qr, Tr = 2 * ar, Jr = 2 * Br, Wr = 0; Wr < 2; ++Wr) {
        var Pr = Nr[Fr + Wr],
          or = Nr[ir + Wr],
          Or = Nr[nr + Wr];
        Nr[Dr + Wr] = Pr, Nr[Tr + Wr] = or, Nr[Jr + Wr] = Or
      }
      sr(er, rr, Nr), sr(Zr, Rr, Nr);
      for (var Ar = cr; Ar <= lr; ++Ar)
        if (kr(Ar, ur, Hr, Nr)) Ar !== cr && pr(Ar, cr, Nr), ++cr;
        else if (!kr(Ar, Er, Yr, Nr))
        for (;;) {
          if (kr(lr, Er, Yr, Nr)) {
            kr(lr, ur, Hr, Nr) ? (Kr(Ar, cr, lr, Nr), ++cr, --lr) : (pr(Ar, lr, Nr), --lr);
            break
          }
          if (--lr < Ar) break
        }
      Cr(rr, cr - 1, ur, Hr, Nr), Cr(Rr, lr + 1, Er, Yr, Nr), cr - 2 - rr <= Lr ? tr(rr, cr - 2, Nr) : Sr(rr, cr - 2, Nr), Rr - (lr + 2) <= Lr ? tr(lr + 2, Rr, Nr) : Sr(lr + 2, Rr, Nr), lr - cr <= Lr ? tr(cr, lr, Nr) : Sr(cr, lr, Nr)
    }
  },
  40547: (rr, Lr, tr) => {
    rr.exports = {
      init: function(rr) {
        var Lr = sr.nextPow2(rr);
        kr.length < Lr && (pr.free(kr), kr = pr.mallocInt32(Lr));
        Sr.length < Lr && (pr.free(Sr), Sr = pr.mallocInt32(Lr));
        Rr.length < Lr && (pr.free(Rr), Rr = pr.mallocInt32(Lr));
        Nr.length < Lr && (pr.free(Nr), Nr = pr.mallocInt32(Lr));
        yr.length < Lr && (pr.free(yr), yr = pr.mallocInt32(Lr));
        qr.length < Lr && (pr.free(qr), qr = pr.mallocInt32(Lr));
        var tr = 8 * Lr;
        Br.length < tr && (pr.free(Br), Br = pr.mallocDouble(tr))
      },
      sweepBipartite: function(rr, Lr, tr, pr, sr, br, yr, qr, Zr, vr) {
        for (var wr = 0, xr = 2 * rr, jr = rr - 1, gr = xr - 1, cr = tr; cr < pr; ++cr) {
          var lr = br[cr],
            fr = xr * cr;
          Br[wr++] = sr[fr + jr], Br[wr++] = -(lr + 1), Br[wr++] = sr[fr + gr], Br[wr++] = lr
        }
        for (cr = yr; cr < qr; ++cr) {
          lr = vr[cr] + Cr;
          var ur = xr * cr;
          Br[wr++] = Zr[ur + jr], Br[wr++] = -lr, Br[wr++] = Zr[ur + gr], Br[wr++] = lr
        }
        var Hr = wr >>> 1;
        Kr(Br, Hr);
        var Er = 0,
          Yr = 0;
        for (cr = 0; cr < Hr; ++cr) {
          var Fr = 0 | Br[2 * cr + 1];
          if (Fr >= Cr) ar(Rr, Nr, Yr--, Fr = Fr - Cr | 0);
          else if (Fr >= 0) ar(kr, Sr, Er--, Fr);
          else if (Fr <= -Cr) {
            Fr = -Fr - Cr | 0;
            for (var ir = 0; ir < Er; ++ir) {
              if (void 0 !== (nr = Lr(kr[ir], Fr))) return nr
            }
            er(Rr, Nr, Yr++, Fr)
          } else {
            Fr = -Fr - 1 | 0;
            for (ir = 0; ir < Yr; ++ir) {
              var nr;
              if (void 0 !== (nr = Lr(Fr, Rr[ir]))) return nr
            }
            er(kr, Sr, Er++, Fr)
          }
        }
      },
      sweepComplete: function(rr, Lr, tr, pr, sr, Cr, br, Zr, vr, wr) {
        for (var xr = 0, jr = 2 * rr, gr = rr - 1, cr = jr - 1, lr = tr; lr < pr; ++lr) {
          var fr = Cr[lr] + 1 << 1,
            ur = jr * lr;
          Br[xr++] = sr[ur + gr], Br[xr++] = -fr, Br[xr++] = sr[ur + cr], Br[xr++] = fr
        }
        for (lr = br; lr < Zr; ++lr) {
          fr = wr[lr] + 1 << 1;
          var Hr = jr * lr;
          Br[xr++] = vr[Hr + gr], Br[xr++] = 1 | -fr, Br[xr++] = vr[Hr + cr], Br[xr++] = 1 | fr
        }
        var Er = xr >>> 1;
        Kr(Br, Er);
        var Yr = 0,
          Fr = 0,
          ir = 0;
        for (lr = 0; lr < Er; ++lr) {
          var nr = 0 | Br[2 * lr + 1],
            Dr = 1 & nr;
          if (lr < Er - 1 && nr >> 1 === Br[2 * lr + 3] >> 1 && (Dr = 2, lr += 1), nr < 0) {
            for (var Tr = -(nr >> 1) - 1, Jr = 0; Jr < ir; ++Jr) {
              if (void 0 !== (Wr = Lr(yr[Jr], Tr))) return Wr
            }
            if (0 !== Dr)
              for (Jr = 0; Jr < Yr; ++Jr) {
                if (void 0 !== (Wr = Lr(kr[Jr], Tr))) return Wr
              }
            if (1 !== Dr)
              for (Jr = 0; Jr < Fr; ++Jr) {
                var Wr;
                if (void 0 !== (Wr = Lr(Rr[Jr], Tr))) return Wr
              }
            0 === Dr ? er(kr, Sr, Yr++, Tr) : 1 === Dr ? er(Rr, Nr, Fr++, Tr) : 2 === Dr && er(yr, qr, ir++, Tr)
          } else {
            Tr = (nr >> 1) - 1;
            0 === Dr ? ar(kr, Sr, Yr--, Tr) : 1 === Dr ? ar(Rr, Nr, Fr--, Tr) : 2 === Dr && ar(yr, qr, ir--, Tr)
          }
        }
      },
      scanBipartite: function(rr, Lr, tr, pr, sr, br, Rr, Nr, yr, qr, Zr, vr) {
        var wr = 0,
          xr = 2 * rr,
          jr = Lr,
          gr = Lr + rr,
          cr = 1,
          lr = 1;
        pr ? lr = Cr : cr = Cr;
        for (var fr = sr; fr < br; ++fr) {
          var ur = fr + cr,
            Hr = xr * fr;
          Br[wr++] = Rr[Hr + jr], Br[wr++] = -ur, Br[wr++] = Rr[Hr + gr], Br[wr++] = ur
        }
        for (fr = yr; fr < qr; ++fr) {
          ur = fr + lr;
          var Er = xr * fr;
          Br[wr++] = Zr[Er + jr], Br[wr++] = -ur
        }
        var Yr = wr >>> 1;
        Kr(Br, Yr);
        var Fr = 0;
        for (fr = 0; fr < Yr; ++fr) {
          var ir = 0 | Br[2 * fr + 1];
          if (ir < 0) {
            var nr = !1;
            if ((ur = -ir) >= Cr ? (nr = !pr, ur -= Cr) : (nr = !!pr, ur -= 1), nr) er(kr, Sr, Fr++, ur);
            else {
              var Dr = vr[ur],
                Tr = xr * ur,
                Jr = Zr[Tr + Lr + 1],
                Wr = Zr[Tr + Lr + 1 + rr];
              rr: for (var Pr = 0; Pr < Fr; ++Pr) {
                var or = kr[Pr],
                  Or = xr * or;
                if (!(Wr < Rr[Or + Lr + 1] || Rr[Or + Lr + 1 + rr] < Jr)) {
                  for (var Ar = Lr + 2; Ar < rr; ++Ar)
                    if (Zr[Tr + Ar + rr] < Rr[Or + Ar] || Rr[Or + Ar + rr] < Zr[Tr + Ar]) continue rr;
                  var dr, Ir = Nr[or];
                  if (void 0 !== (dr = pr ? tr(Dr, Ir) : tr(Ir, Dr))) return dr
                }
              }
            }
          } else ar(kr, Sr, Fr--, ir - cr)
        }
      },
      scanComplete: function(rr, Lr, tr, pr, sr, br, Sr, Rr, Nr, yr, qr) {
        for (var ar = 0, er = 2 * rr, Zr = Lr, vr = Lr + rr, wr = pr; wr < sr; ++wr) {
          var xr = wr + Cr,
            jr = er * wr;
          Br[ar++] = br[jr + Zr], Br[ar++] = -xr, Br[ar++] = br[jr + vr], Br[ar++] = xr
        }
        for (wr = Rr; wr < Nr; ++wr) {
          xr = wr + 1;
          var gr = er * wr;
          Br[ar++] = yr[gr + Zr], Br[ar++] = -xr
        }
        var cr = ar >>> 1;
        Kr(Br, cr);
        var lr = 0;
        for (wr = 0; wr < cr; ++wr) {
          var fr = 0 | Br[2 * wr + 1];
          if (fr < 0) {
            if ((xr = -fr) >= Cr) kr[lr++] = xr - Cr;
            else {
              var ur = qr[xr -= 1],
                Hr = er * xr,
                Er = yr[Hr + Lr + 1],
                Yr = yr[Hr + Lr + 1 + rr];
              rr: for (var Fr = 0; Fr < lr; ++Fr) {
                var ir = kr[Fr],
                  nr = Sr[ir];
                if (nr === ur) break;
                var Dr = er * ir;
                if (!(Yr < br[Dr + Lr + 1] || br[Dr + Lr + 1 + rr] < Er)) {
                  for (var Tr = Lr + 2; Tr < rr; ++Tr)
                    if (yr[Hr + Tr + rr] < br[Dr + Tr] || br[Dr + Tr + rr] < yr[Hr + Tr]) continue rr;
                  var Jr = tr(nr, ur);
                  if (void 0 !== Jr) return Jr
                }
              }
            }
          } else {
            for (xr = fr - Cr, Fr = lr - 1; Fr >= 0; --Fr)
              if (kr[Fr] === xr) {
                for (Tr = Fr + 1; Tr < lr; ++Tr) kr[Tr - 1] = kr[Tr];
                break
              }-- lr
          }
        }
      }
    };
    var pr = tr(40515),
      sr = tr(40522),
      Kr = tr(40555),
      Cr = 1 << 28,
      br = 1024,
      kr = pr.mallocInt32(br),
      Sr = pr.mallocInt32(br),
      Rr = pr.mallocInt32(br),
      Nr = pr.mallocInt32(br),
      yr = pr.mallocInt32(br),
      qr = pr.mallocInt32(br),
      Br = pr.mallocDouble(8192);

    function ar(rr, Lr, tr, pr) {
      var sr = Lr[pr],
        Kr = rr[tr - 1];
      rr[sr] = Kr, Lr[Kr] = sr
    }

    function er(rr, Lr, tr, pr) {
      rr[tr] = pr, Lr[pr] = tr
    }
  },
  40529: rr => {
    function Lr(rr, tr, pr) {
      var sr = 0 | rr[pr];
      if (sr <= 0) return [];
      var Kr, Cr = new Array(sr);
      if (pr === rr.length - 1)
        for (Kr = 0; Kr < sr; ++Kr) Cr[Kr] = tr;
      else
        for (Kr = 0; Kr < sr; ++Kr) Cr[Kr] = Lr(rr, tr, pr + 1);
      return Cr
    }
    rr.exports = function(rr, tr) {
      switch ("undefined" === typeof tr && (tr = 0), typeof rr) {
        case "number":
          if (rr > 0) return function(rr, Lr) {
            var tr, pr;
            for (tr = new Array(rr), pr = 0; pr < rr; ++pr) tr[pr] = Lr;
            return tr
          }(0 | rr, tr);
          break;
        case "object":
          if ("number" === typeof rr.length) return Lr(rr, tr, 0)
      }
      return []
    }
  },
  40477: (rr, Lr, tr) => {
    rr.exports = function() {
      var rr = this;
      this.components = {}, this.comps = this.components;
      var Lr = this.components,
        tr = 1,
        sr = {},
        Kr = [],
        Cr = [],
        br = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function kr(rr, tr) {
        var pr = Lr[tr],
          Kr = sr[tr],
          Cr = Kr.hash[rr];
        Cr && (Kr.remove(rr), pr.FW && (pr.multi ? (Cr.forEach((Lr => {
          Lr && pr.FW(rr, Lr)
        })), Cr.length = 0) : pr.FW(rr, Cr)), br.removals.push(Kr), Sr())
      }

      function Sr() {
        br.timeout || (br.timeout = !0, setTimeout(Rr, 1))
      }

      function Rr() {
        br.timeout = !1, Nr()
      }

      function Nr() {
        br.multiComps.length && function(rr) {
          for (var Lr = 0; Lr < rr.length; Lr++) {
            var {
              entID: tr,
              data: pr
            } = rr[Lr], sr = pr.hash[tr];
            if (sr) {
              for (var Kr = 0; Kr < sr.length; Kr++) sr[Kr] || (sr.splice(Kr, 1), Kr--);
              0 === sr.length && (pr.remove(tr), br.removals.push(pr))
            }
          }
          rr.length = 0
        }(br.multiComps), br.removals.length && function(rr) {
          for (var Lr = 0; Lr < rr.length; Lr++) {
            rr[Lr].flush()
          }
          rr.length = 0
        }(br.removals)
      }
      this.oa = sr, this._systems = Kr, this._renderSystems = Cr, this.O4 = function(Lr) {
        var pr = tr++;
        return Array.isArray(Lr) && Lr.forEach((Lr => rr.Qm(pr, Lr))), pr
      }, this.deleteEntity = function(Lr) {
        return Object.keys(sr).forEach((rr => {
          sr[rr].hash[Lr] && kr(Lr, rr)
        })), rr
      }, this.xsr = function(rr) {
        if (!rr) throw new Error("Missing component definition");
        var tr = rr.name;
        if (!tr) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof tr) throw new Error("Component name must be a string.");
        if ("" === tr) throw new Error("Component name must be a non-empty string.");
        if (sr[tr]) throw new Error(`Component ${tr} already exists.`);
        var br = {};
        return br.name = tr, br.multi = !!rr.multi, br.order = isNaN(rr.order) ? 99 : rr.order, br.stateConstructor = rr.stateConstructor || null, br.state = rr.state || {}, br.ZY = rr.ZY || null, br.FW = rr.FW || null, br.system = rr.system || null, br.lY = rr.lY || null, Lr[tr] = br, sr[tr] = new pr, sr[tr]._pendingMultiCleanup = !1, sr[tr]._multiCleanupIDs = br.multi ? [] : null, br.system && (Kr.push(tr), Kr.sort(((rr, tr) => Lr[rr].order - Lr[tr].order))), br.lY && (Cr.push(tr), Cr.sort(((rr, tr) => Lr[rr].order - Lr[tr].order))), tr
      }, this.overwriteComponent = function(rr, tr) {
        var pr = Lr[rr];
        if (!pr) throw new Error(`Unknown component: ${rr}`);
        if (!tr) throw new Error("Missing component definition");
        if (pr.name !== tr.name) throw new Error("Overwriting component must use the same name property.");
        var br = {};
        br.name = rr, br.multi = !!tr.multi, br.order = isNaN(tr.order) ? 99 : tr.order, br.state = tr.state || {}, br.ZY = tr.ZY || null, br.FW = tr.FW || null, br.system = tr.system || null, br.lY = tr.lY || null, Lr[rr] = br, sr[rr]._pendingMultiCleanup = !1, sr[rr]._multiCleanupIDs = br.multi ? [] : null;
        var kr = Kr.indexOf(rr);
        br.system && kr < 0 && Kr.push(rr), !br.system && kr >= 0 && Kr.splice(kr, 1), Kr.sort(((rr, tr) => Lr[rr].order - Lr[tr].order));
        var Sr = Cr.indexOf(rr);
        br.lY && Sr < 0 && Cr.push(rr), !br.lY && Sr >= 0 && Cr.splice(Sr, 1), Cr.sort(((rr, tr) => Lr[rr].order - Lr[tr].order));
        var Rr = br.state;
        return this.Wm(rr).forEach((rr => {
          for (var Lr in Rr) Lr in rr || (rr[Lr] = Rr[Lr]);
          br.ZY && br.ZY(rr.Am, rr)
        })), rr
      }, this.deleteComponent = function(tr) {
        var pr = sr[tr];
        if (!pr) throw new Error(`Unknown component: ${tr}`);
        pr.flush(), pr.list.forEach((rr => {
          rr && kr(rr.Am || rr[0].Am, tr)
        }));
        var br = Kr.indexOf(tr),
          Sr = Cr.indexOf(tr);
        return br > -1 && Kr.splice(br, 1), Sr > -1 && Cr.splice(Sr, 1), sr[tr].dispose(), delete sr[tr], delete Lr[tr], rr
      }, this.Qm = function(rr, tr, pr) {
        var Kr, Cr = Lr[tr],
          br = sr[tr];
        if (!br) throw new Error(`Unknown component: ${tr}.`);
        if (br.hash[rr] && !Cr.multi) throw new Error(`Entity ${rr} already has component: ${tr}.`);
        if (Cr.stateConstructor) {
          if (!(Kr = new Cr.stateConstructor).hasOwnProperty("Am")) throw new Error(`Component ${Cr.name} stateConstructor type does not have property __id`);
          Object.assign(Kr, Cr.state, pr)
        } else Kr = {
          Am: rr,
          ...Cr.state,
          ...pr
        };
        if (Kr.Am = rr, Cr.multi) {
          var kr = br.hash[rr];
          kr || (kr = [], br.add(rr, kr)), kr.push(Kr)
        } else br.add(rr, Kr);
        return Cr.ZY && Cr.ZY(rr, Kr), this
      }, this.qpr = function(rr, Lr) {
        var tr = sr[Lr];
        if (!tr) throw new Error(`Unknown component: ${Lr}.`);
        return !!tr.hash[rr]
      }, this.rG = function(Lr, tr) {
        if (!sr[tr]) throw new Error(`Unknown component: ${tr}.`);
        return kr(Lr, tr), rr
      }, this.getState = function(rr, Lr) {
        var tr = sr[Lr];
        if (!tr) throw new Error(`Unknown component: ${Lr}.`);
        return tr.hash[rr]
      }, this.Wm = function(rr) {
        var Lr = sr[rr];
        if (!Lr) throw new Error(`Unknown component: ${rr}.`);
        return Nr(), Lr.list
      }, this.rsr = function(rr) {
        if (!sr[rr]) throw new Error(`Unknown component: ${rr}.`);
        var Lr = sr[rr].hash;
        return rr => Lr[rr]
      }, this.Csr = function(rr) {
        if (!sr[rr]) throw new Error(`Unknown component: ${rr}.`);
        var Lr = sr[rr].hash;
        return rr => !!Lr[rr]
      }, this.ON = function(tr) {
        Nr();
        for (var pr = 0; pr < Kr.length; pr++) {
          var Cr = Kr[pr],
            br = Lr[Cr],
            kr = sr[Cr];
          br.system(tr, kr.list), Nr()
        }
        return rr
      }, this.render = function(tr) {
        Nr();
        for (var pr = 0; pr < Cr.length; pr++) {
          var Kr = Cr[pr],
            br = Lr[Kr],
            kr = sr[Kr];
          br.lY(tr, kr.list), Nr()
        }
        return rr
      }, this.removeMultiComponent = function(tr, pr, Kr) {
        var Cr = Lr[pr],
          kr = sr[pr];
        if (!kr) throw new Error(`Unknown component: ${pr}.`);
        if (!Cr.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(rr, Lr, tr, pr) {
          var sr = tr.hash[rr];
          if (sr) {
            var Kr = sr[pr];
            Kr && (sr[pr] = null, Lr.FW && Lr.FW(rr, Kr), br.multiComps.push({
              entID: rr,
              data: tr
            }), Sr())
          }
        }(tr, Cr, kr, Kr), rr
      }
    };
    var pr = tr(40486)
  },
  40486: rr => {
    function Lr(rr, Lr) {
      var tr = rr._map[Lr];
      if (delete rr.hash[Lr], delete rr._map[Lr], tr === rr.list.length - 1) rr.list.pop(), rr._idList.pop();
      else {
        var pr = rr.list.pop();
        rr.list[tr] = pr;
        var sr = rr._idList.pop();
        rr._idList[tr] = sr, rr._map[sr] = tr
      }
    }
    rr.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(rr, Lr) {
        if ("number" === typeof this._map[rr]) {
          var tr = this._map[rr];
          this.hash[rr] = Lr, this.list[tr] = Lr, this._idList[tr] = rr
        } else this._map[rr] = this.list.length, this.hash[rr] = Lr, this.list.push(Lr), this._idList.push(rr)
      }
      remove(rr) {
        var Lr = this._map[rr];
        this.hash[rr] = null, this.list[Lr] = null, this._pendingRemovals.push(rr)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var rr = 0; rr < this._pendingRemovals.length; rr++) {
          var tr = this._pendingRemovals[rr];
          null === this.hash[tr] && Lr(this, tr)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  40279: (rr, Lr, tr) => {
    rr = tr.nmd(rr);
    var pr = "__lodash_hash_undefined__",
      sr = 9007199254740991,
      Kr = "[object Arguments]",
      Cr = "[object Boolean]",
      br = "[object Date]",
      kr = "[object Function]",
      Sr = "[object GeneratorFunction]",
      Rr = "[object Map]",
      Nr = "[object Number]",
      yr = "[object Object]",
      qr = "[object Promise]",
      Br = "[object RegExp]",
      ar = "[object Set]",
      er = "[object String]",
      Zr = "[object Symbol]",
      vr = "[object WeakMap]",
      wr = "[object ArrayBuffer]",
      xr = "[object DataView]",
      jr = "[object Float32Array]",
      gr = "[object Float64Array]",
      cr = "[object Int8Array]",
      lr = "[object Int16Array]",
      fr = "[object Int32Array]",
      ur = "[object Uint8Array]",
      Hr = "[object Uint8ClampedArray]",
      Er = "[object Uint16Array]",
      Yr = "[object Uint32Array]",
      Fr = /\w*$/,
      ir = /^\[object .+?Constructor\]$/,
      nr = /^(?:0|[1-9]\d*)$/,
      Dr = {};
    Dr[Kr] = Dr["[object Array]"] = Dr[wr] = Dr[xr] = Dr[Cr] = Dr[br] = Dr[jr] = Dr[gr] = Dr[cr] = Dr[lr] = Dr[fr] = Dr[Rr] = Dr[Nr] = Dr[yr] = Dr[Br] = Dr[ar] = Dr[er] = Dr[Zr] = Dr[ur] = Dr[Hr] = Dr[Er] = Dr[Yr] = !0, Dr["[object Error]"] = Dr[kr] = Dr[vr] = !1;
    var Tr = "object" == typeof tr.g && tr.g && tr.g.Object === Object && tr.g,
      Jr = "object" == typeof self && self && self.Object === Object && self,
      Wr = Tr || Jr || Function("return this")(),
      Pr = Lr && !Lr.nodeType && Lr,
      or = Pr && rr && !rr.nodeType && rr,
      Or = or && or.exports === Pr;

    function Ar(rr, Lr) {
      return rr.set(Lr[0], Lr[1]), rr
    }

    function dr(rr, Lr) {
      return rr.add(Lr), rr
    }

    function Ir(rr, Lr, tr, pr) {
      var sr = -1,
        Kr = rr ? rr.length : 0;
      for (pr && Kr && (tr = rr[++sr]); ++sr < Kr;) tr = Lr(tr, rr[sr], sr, rr);
      return tr
    }

    function Xr(rr) {
      var Lr = !1;
      if (null != rr && "function" != typeof rr.toString) try {
        Lr = !!(rr + "")
      } catch (tr) {}
      return Lr
    }

    function Mr(rr) {
      var Lr = -1,
        tr = Array(rr.size);
      return rr.forEach((function(rr, pr) {
        tr[++Lr] = [pr, rr]
      })), tr
    }

    function hr(rr, Lr) {
      return function(tr) {
        return rr(Lr(tr))
      }
    }

    function mr(rr) {
      var Lr = -1,
        tr = Array(rr.size);
      return rr.forEach((function(rr) {
        tr[++Lr] = rr
      })), tr
    }
    var Gr = Array.prototype,
      Qr = Function.prototype,
      Vr = Object.prototype,
      zr = Wr["__core-js_shared__"],
      Ur = function() {
        var rr = /[^.]+$/.exec(zr && zr.keys && zr.keys.IE_PROTO || "");
        return rr ? "Symbol(src)_1." + rr : ""
      }(),
      rL = Qr.toString,
      LL = Vr.hasOwnProperty,
      tL = Vr.toString,
      pL = RegExp("^" + rL.call(LL).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      sL = Or ? Wr.BN : void 0,
      KL = Wr.Symbol,
      CL = Wr.Uint8Array,
      bL = hr(Object.getPrototypeOf, Object),
      kL = Object.create,
      SL = Vr.propertyIsEnumerable,
      RL = Gr.splice,
      NL = Object.getOwnPropertySymbols,
      yL = sL ? sL.isBuffer : void 0,
      qL = hr(Object.keys, Object),
      BL = OL(Wr, "DataView"),
      aL = OL(Wr, "Map"),
      eL = OL(Wr, "Promise"),
      ZL = OL(Wr, "Set"),
      vL = OL(Wr, "WeakMap"),
      wL = OL(Object, "create"),
      xL = ML(BL),
      jL = ML(aL),
      gL = ML(eL),
      cL = ML(ZL),
      lL = ML(vL),
      fL = KL ? KL.prototype : void 0,
      uL = fL ? fL.valueOf : void 0;

    function HL(rr) {
      var Lr = -1,
        tr = rr ? rr.length : 0;
      for (this.clear(); ++Lr < tr;) {
        var pr = rr[Lr];
        this.set(pr[0], pr[1])
      }
    }

    function EL(rr) {
      var Lr = -1,
        tr = rr ? rr.length : 0;
      for (this.clear(); ++Lr < tr;) {
        var pr = rr[Lr];
        this.set(pr[0], pr[1])
      }
    }

    function YL(rr) {
      var Lr = -1,
        tr = rr ? rr.length : 0;
      for (this.clear(); ++Lr < tr;) {
        var pr = rr[Lr];
        this.set(pr[0], pr[1])
      }
    }

    function FL(rr) {
      this.__data__ = new EL(rr)
    }

    function iL(rr, Lr) {
      var tr = mL(rr) || function(rr) {
          return function(rr) {
            return function(rr) {
              return !!rr && "object" == typeof rr
            }(rr) && GL(rr)
          }(rr) && LL.call(rr, "callee") && (!SL.call(rr, "callee") || tL.call(rr) == Kr)
        }(rr) ? function(rr, Lr) {
          for (var tr = -1, pr = Array(rr); ++tr < rr;) pr[tr] = Lr(tr);
          return pr
        }(rr.length, String) : [],
        pr = tr.length,
        sr = !!pr;
      for (var Cr in rr) !Lr && !LL.call(rr, Cr) || sr && ("length" == Cr || IL(Cr, pr)) || tr.push(Cr);
      return tr
    }

    function nL(rr, Lr, tr) {
      var pr = rr[Lr];
      LL.call(rr, Lr) && hL(pr, tr) && (void 0 !== tr || Lr in rr) || (rr[Lr] = tr)
    }

    function DL(rr, Lr) {
      for (var tr = rr.length; tr--;)
        if (hL(rr[tr][0], Lr)) return tr;
      return -1
    }

    function TL(rr, Lr, tr, pr, sr, qr, vr) {
      var ir;
      if (pr && (ir = qr ? pr(rr, sr, qr, vr) : pr(rr)), void 0 !== ir) return ir;
      if (!zL(rr)) return rr;
      var nr = mL(rr);
      if (nr) {
        if (ir = function(rr) {
            var Lr = rr.length,
              tr = rr.constructor(Lr);
            Lr && "string" == typeof rr[0] && LL.call(rr, "index") && (tr.index = rr.index, tr.input = rr.input);
            return tr
          }(rr), !Lr) return function(rr, Lr) {
          var tr = -1,
            pr = rr.length;
          Lr || (Lr = Array(pr));
          for (; ++tr < pr;) Lr[tr] = rr[tr];
          return Lr
        }(rr, ir)
      } else {
        var Tr = dL(rr),
          Jr = Tr == kr || Tr == Sr;
        if (QL(rr)) return function(rr, Lr) {
          if (Lr) return rr.slice();
          var tr = new rr.constructor(rr.length);
          return rr.copy(tr), tr
        }(rr, Lr);
        if (Tr == yr || Tr == Kr || Jr && !qr) {
          if (Xr(rr)) return qr ? rr : {};
          if (ir = function(rr) {
              return "function" != typeof rr.constructor || XL(rr) ? {} : (Lr = bL(rr), zL(Lr) ? kL(Lr) : {});
              var Lr
            }(Jr ? {} : rr), !Lr) return function(rr, Lr) {
            return PL(rr, AL(rr), Lr)
          }(rr, function(rr, Lr) {
            return rr && PL(Lr, UL(Lr), rr)
          }(ir, rr))
        } else {
          if (!Dr[Tr]) return qr ? rr : {};
          ir = function(rr, Lr, tr, pr) {
            var sr = rr.constructor;
            switch (Lr) {
              case wr:
                return WL(rr);
              case Cr:
              case br:
                return new sr(+rr);
              case xr:
                return function(rr, Lr) {
                  var tr = Lr ? WL(rr.buffer) : rr.buffer;
                  return new rr.constructor(tr, rr.byteOffset, rr.byteLength)
                }(rr, pr);
              case jr:
              case gr:
              case cr:
              case lr:
              case fr:
              case ur:
              case Hr:
              case Er:
              case Yr:
                return function(rr, Lr) {
                  var tr = Lr ? WL(rr.buffer) : rr.buffer;
                  return new rr.constructor(tr, rr.byteOffset, rr.length)
                }(rr, pr);
              case Rr:
                return function(rr, Lr, tr) {
                  var pr = Lr ? tr(Mr(rr), !0) : Mr(rr);
                  return Ir(pr, Ar, new rr.constructor)
                }(rr, pr, tr);
              case Nr:
              case er:
                return new sr(rr);
              case Br:
                return function(rr) {
                  var Lr = new rr.constructor(rr.source, Fr.exec(rr));
                  return Lr.lastIndex = rr.lastIndex, Lr
                }(rr);
              case ar:
                return function(rr, Lr, tr) {
                  var pr = Lr ? tr(mr(rr), !0) : mr(rr);
                  return Ir(pr, dr, new rr.constructor)
                }(rr, pr, tr);
              case Zr:
                return Kr = rr, uL ? Object(uL.call(Kr)) : {}
            }
            var Kr
          }(rr, Tr, TL, Lr)
        }
      }
      vr || (vr = new FL);
      var Wr = vr.get(rr);
      if (Wr) return Wr;
      if (vr.set(rr, ir), !nr) var Pr = tr ? function(rr) {
        return function(rr, Lr, tr) {
          var pr = Lr(rr);
          return mL(rr) ? pr : function(rr, Lr) {
            for (var tr = -1, pr = Lr.length, sr = rr.length; ++tr < pr;) rr[sr + tr] = Lr[tr];
            return rr
          }(pr, tr(rr))
        }(rr, UL, AL)
      }(rr) : UL(rr);
      return function(rr, Lr) {
        for (var tr = -1, pr = rr ? rr.length : 0; ++tr < pr && !1 !== Lr(rr[tr], tr, rr););
      }(Pr || rr, (function(sr, Kr) {
        Pr && (sr = rr[Kr = sr]), nL(ir, Kr, TL(sr, Lr, tr, pr, Kr, rr, vr))
      })), ir
    }

    function JL(rr) {
      return !(!zL(rr) || (Lr = rr, Ur && Ur in Lr)) && (VL(rr) || Xr(rr) ? pL : ir).test(ML(rr));
      var Lr
    }

    function WL(rr) {
      var Lr = new rr.constructor(rr.byteLength);
      return new CL(Lr).set(new CL(rr)), Lr
    }

    function PL(rr, Lr, tr, pr) {
      tr || (tr = {});
      for (var sr = -1, Kr = Lr.length; ++sr < Kr;) {
        var Cr = Lr[sr],
          br = pr ? pr(tr[Cr], rr[Cr], Cr, tr, rr) : void 0;
        nL(tr, Cr, void 0 === br ? rr[Cr] : br)
      }
      return tr
    }

    function oL(rr, Lr) {
      var tr = rr.__data__;
      return function(rr) {
        var Lr = typeof rr;
        return "string" == Lr || "number" == Lr || "symbol" == Lr || "boolean" == Lr ? "__proto__" !== rr : null === rr
      }(Lr) ? tr["string" == typeof Lr ? "string" : "hash"] : tr.map
    }

    function OL(rr, Lr) {
      var tr = function(rr, Lr) {
        return null == rr ? void 0 : rr[Lr]
      }(rr, Lr);
      return JL(tr) ? tr : void 0
    }
    HL.prototype.clear = function() {
      this.__data__ = wL ? wL(null) : {}
    }, HL.prototype.delete = function(rr) {
      return this.has(rr) && delete this.__data__[rr]
    }, HL.prototype.get = function(rr) {
      var Lr = this.__data__;
      if (wL) {
        var tr = Lr[rr];
        return tr === pr ? void 0 : tr
      }
      return LL.call(Lr, rr) ? Lr[rr] : void 0
    }, HL.prototype.has = function(rr) {
      var Lr = this.__data__;
      return wL ? void 0 !== Lr[rr] : LL.call(Lr, rr)
    }, HL.prototype.set = function(rr, Lr) {
      return this.__data__[rr] = wL && void 0 === Lr ? pr : Lr, this
    }, EL.prototype.clear = function() {
      this.__data__ = []
    }, EL.prototype.delete = function(rr) {
      var Lr = this.__data__,
        tr = DL(Lr, rr);
      return !(tr < 0) && (tr == Lr.length - 1 ? Lr.pop() : RL.call(Lr, tr, 1), !0)
    }, EL.prototype.get = function(rr) {
      var Lr = this.__data__,
        tr = DL(Lr, rr);
      return tr < 0 ? void 0 : Lr[tr][1]
    }, EL.prototype.has = function(rr) {
      return DL(this.__data__, rr) > -1
    }, EL.prototype.set = function(rr, Lr) {
      var tr = this.__data__,
        pr = DL(tr, rr);
      return pr < 0 ? tr.push([rr, Lr]) : tr[pr][1] = Lr, this
    }, YL.prototype.clear = function() {
      this.__data__ = {
        hash: new HL,
        map: new(aL || EL),
        string: new HL
      }
    }, YL.prototype.delete = function(rr) {
      return oL(this, rr).delete(rr)
    }, YL.prototype.get = function(rr) {
      return oL(this, rr).get(rr)
    }, YL.prototype.has = function(rr) {
      return oL(this, rr).has(rr)
    }, YL.prototype.set = function(rr, Lr) {
      return oL(this, rr).set(rr, Lr), this
    }, FL.prototype.clear = function() {
      this.__data__ = new EL
    }, FL.prototype.delete = function(rr) {
      return this.__data__.delete(rr)
    }, FL.prototype.get = function(rr) {
      return this.__data__.get(rr)
    }, FL.prototype.has = function(rr) {
      return this.__data__.has(rr)
    }, FL.prototype.set = function(rr, Lr) {
      var tr = this.__data__;
      if (tr instanceof EL) {
        var pr = tr.__data__;
        if (!aL || pr.length < 199) return pr.push([rr, Lr]), this;
        tr = this.__data__ = new YL(pr)
      }
      return tr.set(rr, Lr), this
    };
    var AL = NL ? hr(NL, Object) : function() {
        return []
      },
      dL = function(rr) {
        return tL.call(rr)
      };

    function IL(rr, Lr) {
      return !!(Lr = null == Lr ? sr : Lr) && ("number" == typeof rr || nr.test(rr)) && rr > -1 && rr % 1 == 0 && rr < Lr
    }

    function XL(rr) {
      var Lr = rr && rr.constructor;
      return rr === ("function" == typeof Lr && Lr.prototype || Vr)
    }

    function ML(rr) {
      if (null != rr) {
        try {
          return rL.call(rr)
        } catch (Lr) {}
        try {
          return rr + ""
        } catch (Lr) {}
      }
      return ""
    }

    function hL(rr, Lr) {
      return rr === Lr || rr !== rr && Lr !== Lr
    }(BL && dL(new BL(new ArrayBuffer(1))) != xr || aL && dL(new aL) != Rr || eL && dL(eL.resolve()) != qr || ZL && dL(new ZL) != ar || vL && dL(new vL) != vr) && (dL = function(rr) {
      var Lr = tL.call(rr),
        tr = Lr == yr ? rr.constructor : void 0,
        pr = tr ? ML(tr) : void 0;
      if (pr) switch (pr) {
        case xL:
          return xr;
        case jL:
          return Rr;
        case gL:
          return qr;
        case cL:
          return ar;
        case lL:
          return vr
      }
      return Lr
    });
    var mL = Array.isArray;

    function GL(rr) {
      return null != rr && function(rr) {
        return "number" == typeof rr && rr > -1 && rr % 1 == 0 && rr <= sr
      }(rr.length) && !VL(rr)
    }
    var QL = yL || function() {
      return !1
    };

    function VL(rr) {
      var Lr = zL(rr) ? tL.call(rr) : "";
      return Lr == kr || Lr == Sr
    }

    function zL(rr) {
      var Lr = typeof rr;
      return !!rr && ("object" == Lr || "function" == Lr)
    }

    function UL(rr) {
      return GL(rr) ? iL(rr) : function(rr) {
        if (!XL(rr)) return qL(rr);
        var Lr = [];
        for (var tr in Object(rr)) LL.call(rr, tr) && "constructor" != tr && Lr.push(tr);
        return Lr
      }(rr)
    }
    rr.exports = function(rr) {
      return TL(rr, !0, !0)
    }
  },
  40703: rr => {
    function Lr(rr, Lr, tr) {
      for (var pr = rr.length, sr = -1 / 0, Kr = 1 / 0, Cr = 0; Cr < pr; Cr++) {
        var br = (tr[0][Cr] - rr[Cr]) / Lr[Cr],
          kr = (tr[1][Cr] - rr[Cr]) / Lr[Cr];
        if (br > kr) {
          var Sr = br;
          br = kr, kr = Sr
        }
        if (kr < sr || br > Kr) return 1 / 0;
        br > sr && (sr = br), kr < Kr && (Kr = kr)
      }
      return sr > Kr ? 1 / 0 : sr
    }
    rr.exports = function(rr, tr, pr, sr) {
      var Kr = Lr(tr, pr, sr);
      if (Kr === 1 / 0) rr = null;
      else {
        rr = rr || [];
        for (var Cr = 0; Cr < tr.length; Cr++) rr[Cr] = tr[Cr] + pr[Cr] * Kr
      }
      return rr
    }, rr.exports.distance = Lr
  },
  39954: (rr, Lr, tr) => {
    var pr = tr(39959);

    function sr(rr) {
      for (var Lr, tr, sr = 0, Kr = rr.length, Cr = 0; Cr < rr.length;) {
        for (Lr = rr[Cr], tr = 0; Cr < Kr && rr[Cr] === Lr;) ++Cr, ++tr;
        sr += pr.log2(tr) / 7 | 0, sr += pr.log2(Lr >>> 0) / 7 | 0, sr += 2
      }
      return sr
    }
    Lr.size = sr, Lr.encode = function(rr, Lr) {
      Lr || (Lr = new Uint8Array(sr(rr)));
      for (var tr, pr, Kr = 0, Cr = Lr.length, br = 0; br < rr.length;) {
        for (tr = rr[br], pr = 0; br < rr.length && rr[br] === tr;) ++br, ++pr;
        for (; Kr < Cr && pr >= 128;) Lr[Kr++] = 128 + (127 & pr), pr >>>= 7;
        if (Kr >= Cr) throw new Error("RLE buffer overflow");
        for (Lr[Kr++] = pr, tr >>>= 0; Kr < Cr && tr >= 128;) Lr[Kr++] = 128 + (127 & tr), tr >>>= 7;
        if (Kr >= Cr) throw new Error("RLE buffer overflow");
        Lr[Kr++] = tr
      }
      return Lr
    }, Lr.decode = function(rr, Lr) {
      for (var tr, pr, sr, Kr, Cr = Lr.length, br = rr.length, kr = 0, Sr = 0; Sr < br;) {
        for (tr = 0, pr = 0; Sr < br && rr[Sr] >= 128;) tr += (127 & rr[Sr++]) << pr, pr += 7;
        if (tr += rr[Sr++] << pr, Sr >= br) throw new Error("RLE buffer underrun");
        if (kr + tr > Cr) throw new Error("Chunk buffer overflow");
        for (sr = 0, pr = 0; Sr < br && rr[Sr] >= 128;) sr += (127 & rr[Sr++]) << pr, pr += 7;
        if (Sr >= br) throw new Error("RLE buffer underrun");
        for (sr += rr[Sr++] << pr, Kr = 0; Kr < tr; ++Kr) Lr[kr++] = sr
      }
      return Lr
    }
  },
  39959: (rr, Lr) => {
    function tr(rr) {
      var Lr = 32;
      return (rr &= -rr) && Lr--, 65535 & rr && (Lr -= 16), 16711935 & rr && (Lr -= 8), 252645135 & rr && (Lr -= 4), 858993459 & rr && (Lr -= 2), 1431655765 & rr && (Lr -= 1), Lr
    }
    Lr.INT_BITS = 32, Lr.INT_MAX = 2147483647, Lr.INT_MIN = -1 << 31, Lr.sign = function(rr) {
      return (rr > 0) - (rr < 0)
    }, Lr.abs = function(rr) {
      var Lr = rr >> 31;
      return (rr ^ Lr) - Lr
    }, Lr.min = function(rr, Lr) {
      return Lr ^ (rr ^ Lr) & -(rr < Lr)
    }, Lr.max = function(rr, Lr) {
      return rr ^ (rr ^ Lr) & -(rr < Lr)
    }, Lr.isPow2 = function(rr) {
      return !(rr & rr - 1) && !!rr
    }, Lr.log2 = function(rr) {
      var Lr, tr;
      return Lr = (rr > 65535) << 4, Lr |= tr = ((rr >>>= Lr) > 255) << 3, Lr |= tr = ((rr >>>= tr) > 15) << 2, (Lr |= tr = ((rr >>>= tr) > 3) << 1) | (rr >>>= tr) >> 1
    }, Lr.log10 = function(rr) {
      return rr >= 1e9 ? 9 : rr >= 1e8 ? 8 : rr >= 1e7 ? 7 : rr >= 1e6 ? 6 : rr >= 1e5 ? 5 : rr >= 1e4 ? 4 : rr >= 1e3 ? 3 : rr >= 100 ? 2 : rr >= 10 ? 1 : 0
    }, Lr.popCount = function(rr) {
      return 16843009 * ((rr = (858993459 & (rr -= rr >>> 1 & 1431655765)) + (rr >>> 2 & 858993459)) + (rr >>> 4) & 252645135) >>> 24
    }, Lr.countTrailingZeros = tr, Lr.nextPow2 = function(rr) {
      return rr += 0 === rr, --rr, rr |= rr >>> 1, rr |= rr >>> 2, rr |= rr >>> 4, rr |= rr >>> 8, (rr |= rr >>> 16) + 1
    }, Lr.prevPow2 = function(rr) {
      return rr |= rr >>> 1, rr |= rr >>> 2, rr |= rr >>> 4, rr |= rr >>> 8, (rr |= rr >>> 16) - (rr >>> 1)
    }, Lr.parity = function(rr) {
      return rr ^= rr >>> 16, rr ^= rr >>> 8, rr ^= rr >>> 4, 27030 >>> (rr &= 15) & 1
    };
    var pr = new Array(256);
    ! function(rr) {
      for (var Lr = 0; Lr < 256; ++Lr) {
        var tr = Lr,
          pr = Lr,
          sr = 7;
        for (tr >>>= 1; tr; tr >>>= 1) pr <<= 1, pr |= 1 & tr, --sr;
        rr[Lr] = pr << sr & 255
      }
    }(pr), Lr.reverse = function(rr) {
      return pr[255 & rr] << 24 | pr[rr >>> 8 & 255] << 16 | pr[rr >>> 16 & 255] << 8 | pr[rr >>> 24 & 255]
    }, Lr.interleave2 = function(rr, Lr) {
      return (rr = 1431655765 & ((rr = 858993459 & ((rr = 252645135 & ((rr = 16711935 & ((rr &= 65535) | rr << 8)) | rr << 4)) | rr << 2)) | rr << 1)) | (Lr = 1431655765 & ((Lr = 858993459 & ((Lr = 252645135 & ((Lr = 16711935 & ((Lr &= 65535) | Lr << 8)) | Lr << 4)) | Lr << 2)) | Lr << 1)) << 1
    }, Lr.deinterleave2 = function(rr, Lr) {
      return (rr = 65535 & ((rr = 16711935 & ((rr = 252645135 & ((rr = 858993459 & ((rr = rr >>> Lr & 1431655765) | rr >>> 1)) | rr >>> 2)) | rr >>> 4)) | rr >>> 16)) << 16 >> 16
    }, Lr.interleave3 = function(rr, Lr, tr) {
      return rr = 1227133513 & ((rr = 3272356035 & ((rr = 251719695 & ((rr = 4278190335 & ((rr &= 1023) | rr << 16)) | rr << 8)) | rr << 4)) | rr << 2), (rr |= (Lr = 1227133513 & ((Lr = 3272356035 & ((Lr = 251719695 & ((Lr = 4278190335 & ((Lr &= 1023) | Lr << 16)) | Lr << 8)) | Lr << 4)) | Lr << 2)) << 1) | (tr = 1227133513 & ((tr = 3272356035 & ((tr = 251719695 & ((tr = 4278190335 & ((tr &= 1023) | tr << 16)) | tr << 8)) | tr << 4)) | tr << 2)) << 2
    }, Lr.deinterleave3 = function(rr, Lr) {
      return (rr = 1023 & ((rr = 4278190335 & ((rr = 251719695 & ((rr = 3272356035 & ((rr = rr >>> Lr & 1227133513) | rr >>> 2)) | rr >>> 4)) | rr >>> 8)) | rr >>> 16)) << 22 >> 22
    }, Lr.nextCombination = function(rr) {
      var Lr = rr | rr - 1;
      return Lr + 1 | (~Lr & -~Lr) - 1 >>> tr(rr) + 1
    }
  },
  39402: (rr, Lr, tr) => {
    tr.d(Lr, {
      Color3: () => pr.d,
      d: () => pr.f
    });
    var pr = tr(39406);
    (0, pr.j)()
  },
  39991: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(39997);
    class sr {
      static GetPlanes(rr) {
        const Lr = [];
        for (let tr = 0; tr < 6; tr++) Lr.push(new pr.e(0, 0, 0, 0));
        return sr.GetPlanesToRef(rr, Lr), Lr
      }
      static GetNearPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[2], Lr.normal.y = tr[7] + tr[6], Lr.normal.z = tr[11] + tr[10], Lr.d = tr[15] + tr[14], Lr.normalize()
      }
      static GetFarPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[2], Lr.normal.y = tr[7] - tr[6], Lr.normal.z = tr[11] - tr[10], Lr.d = tr[15] - tr[14], Lr.normalize()
      }
      static GetLeftPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[0], Lr.normal.y = tr[7] + tr[4], Lr.normal.z = tr[11] + tr[8], Lr.d = tr[15] + tr[12], Lr.normalize()
      }
      static GetRightPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[0], Lr.normal.y = tr[7] - tr[4], Lr.normal.z = tr[11] - tr[8], Lr.d = tr[15] - tr[12], Lr.normalize()
      }
      static GetTopPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[1], Lr.normal.y = tr[7] - tr[5], Lr.normal.z = tr[11] - tr[9], Lr.d = tr[15] - tr[13], Lr.normalize()
      }
      static GetBottomPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[1], Lr.normal.y = tr[7] + tr[5], Lr.normal.z = tr[11] + tr[9], Lr.d = tr[15] + tr[13], Lr.normalize()
      }
      static GetPlanesToRef(rr, Lr) {
        sr.GetNearPlaneToRef(rr, Lr[0]), sr.GetFarPlaneToRef(rr, Lr[1]), sr.GetLeftPlaneToRef(rr, Lr[2]), sr.GetRightPlaneToRef(rr, Lr[3]), sr.GetTopPlaneToRef(rr, Lr[4]), sr.GetBottomPlaneToRef(rr, Lr[5])
      }
      static IsPointInFrustum(rr, Lr) {
        for (let tr = 0; tr < 6; tr++)
          if (Lr[tr].dotCoordinate(rr) < 0) return !1;
        return !0
      }
    }
  },
  39997: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    var pr = tr(39282);
    class sr {
      constructor(rr, Lr, tr, sr) {
        this.normal = new pr.r(rr, Lr, tr), this.d = sr
      }
      VKr() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sr(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let rr = this.normal.getHashCode();
        return rr = 397 * rr ^ this.d, rr
      }
      normalize() {
        const rr = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Lr = 0;
        return 0 !== rr && (Lr = 1 / rr), this.normal.x *= Lr, this.normal.y *= Lr, this.normal.z *= Lr, this.d *= Lr, this
      }
      transform(rr) {
        const Lr = sr._TmpMatrix;
        rr.invertToRef(Lr);
        const tr = Lr.m,
          pr = this.normal.x,
          Kr = this.normal.y,
          Cr = this.normal.z,
          br = this.d,
          kr = pr * tr[0] + Kr * tr[1] + Cr * tr[2] + br * tr[3],
          Sr = pr * tr[4] + Kr * tr[5] + Cr * tr[6] + br * tr[7],
          Rr = pr * tr[8] + Kr * tr[9] + Cr * tr[10] + br * tr[11],
          Nr = pr * tr[12] + Kr * tr[13] + Cr * tr[14] + br * tr[15];
        return new sr(kr, Sr, Rr, Nr)
      }
      dotCoordinate(rr) {
        return this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z + this.d
      }
      copyFromPoints(rr, Lr, tr) {
        const pr = Lr.x - rr.x,
          sr = Lr.y - rr.y,
          Kr = Lr.z - rr.z,
          Cr = tr.x - rr.x,
          br = tr.y - rr.y,
          kr = tr.z - rr.z,
          Sr = sr * kr - Kr * br,
          Rr = Kr * Cr - pr * kr,
          Nr = pr * br - sr * Cr,
          yr = Math.sqrt(Sr * Sr + Rr * Rr + Nr * Nr);
        let qr;
        return qr = 0 !== yr ? 1 / yr : 0, this.normal.x = Sr * qr, this.normal.y = Rr * qr, this.normal.z = Nr * qr, this.d = -(this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z), this
      }
      isFrontFacingTo(rr, Lr) {
        return pr.r.Dot(this.normal, rr) <= Lr
      }
      signedDistanceTo(rr) {
        return pr.r.Dot(rr, this.normal) + this.d
      }
      static FromArray(rr) {
        return new sr(rr[0], rr[1], rr[2], rr[3])
      }
      static FromPoints(rr, Lr, tr) {
        const pr = new sr(0, 0, 0, 0);
        return pr.copyFromPoints(rr, Lr, tr), pr
      }
      static FromPositionAndNormal(rr, Lr) {
        const tr = new sr(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(rr, Lr, tr)
      }
      static FromPositionAndNormalToRef(rr, Lr, tr) {
        return tr.normal.gJ(Lr), tr.normal.normalize(), tr.d = -rr.dot(tr.normal), tr
      }
      static SignedDistanceToPlaneFromPositionAndNormal(rr, Lr, tr) {
        const sr = -(Lr.x * rr.x + Lr.y * rr.y + Lr.z * rr.z);
        return pr.r.Dot(tr, Lr) + sr
      }
    }
    sr._TmpMatrix = pr.c.Identity()
  },
  39277: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      Matrix: () => pr.c,
      Quaternion: () => pr.e,
      RegisterMathVector: () => pr.h,
      TmpVectors: () => pr.k,
      Vector2: () => pr.n,
      ra: () => pr.r,
      Vector4: () => pr.u
    });
    var pr = tr(39282);
    (0, pr.h)()
  },
  40320: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      constructor(rr, Lr, tr, pr) {
        this.x = rr, this.y = Lr, this.width = tr, this.height = pr
      }
      toGlobal(rr, Lr) {
        return new pr(this.x * rr, this.y * Lr, this.width * rr, this.height * Lr)
      }
      toGlobalToRef(rr, Lr, tr) {
        return tr.x = this.x * rr, tr.y = this.y * Lr, tr.width = this.width * rr, tr.height = this.height * Lr, this
      }
      clone() {
        return new pr(this.x, this.y, this.width, this.height)
      }
    }
  },
  40150: (rr, Lr, tr) => {
    function pr() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (rr => {
        const Lr = 16 * Math.random() | 0;
        return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
      }))
    }
    tr.d(Lr, {
      d: () => pr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);