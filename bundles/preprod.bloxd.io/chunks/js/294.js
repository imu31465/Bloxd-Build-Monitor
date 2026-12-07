/*! For license information please see c6caxy.294.f3384446.chunk.js.LICENSE.txt */
export const id = 294;
export const ids = [294, 301];
export const modules = {
  41869: bb => {
    bb.exports = function(bb) {
      return null != bb && null != bb.constructor && "function" === typeof bb.constructor.isBuffer && bb.constructor.isBuffer(bb)
    }
  },
  41848: (bb, Lb, Qb) => {
    var Yb = Qb(41856),
      Vb = Qb(41865),
      Hb = Qb(41869);
    Qb.g.__TYPEDARRAY_POOL || (Qb.g.__TYPEDARRAY_POOL = {
      UINT8: Vb([32, 0]),
      UINT16: Vb([32, 0]),
      UINT32: Vb([32, 0]),
      INT8: Vb([32, 0]),
      INT16: Vb([32, 0]),
      INT32: Vb([32, 0]),
      FLOAT: Vb([32, 0]),
      DOUBLE: Vb([32, 0]),
      DATA: Vb([32, 0]),
      UINT8C: Vb([32, 0]),
      BUFFER: Vb([32, 0])
    });
    var Sb = "undefined" !== typeof Uint8ClampedArray,
      rb = Qb.g.__TYPEDARRAY_POOL;
    rb.UINT8C || (rb.UINT8C = Vb([32, 0])), rb.BUFFER || (rb.BUFFER = Vb([32, 0]));
    var fb = rb.DATA,
      mb = rb.BUFFER;

    function Ab(bb) {
      if (bb) {
        var Lb = bb.length || bb.byteLength,
          Qb = Yb.log2(Lb);
        fb[Qb].push(bb)
      }
    }

    function Fb(bb) {
      bb = Yb.nextPow2(bb);
      var Lb = Yb.log2(bb),
        Qb = fb[Lb];
      return Qb.length > 0 ? Qb.pop() : new ArrayBuffer(bb)
    }

    function wb(bb) {
      return new Uint8Array(Fb(bb), 0, bb)
    }

    function Xb(bb) {
      return new Uint16Array(Fb(2 * bb), 0, bb)
    }

    function Gb(bb) {
      return new Uint32Array(Fb(4 * bb), 0, bb)
    }

    function Tb(bb) {
      return new Int8Array(Fb(bb), 0, bb)
    }

    function kb(bb) {
      return new Int16Array(Fb(2 * bb), 0, bb)
    }

    function ib(bb) {
      return new Int32Array(Fb(4 * bb), 0, bb)
    }

    function ab(bb) {
      return new Float32Array(Fb(4 * bb), 0, bb)
    }

    function lb(bb) {
      return new Float64Array(Fb(8 * bb), 0, bb)
    }

    function Nb(bb) {
      return Sb ? new Uint8ClampedArray(Fb(bb), 0, bb) : wb(bb)
    }

    function sb(bb) {
      return new DataView(Fb(bb), 0, bb)
    }
    Lb.free = function(bb) {
      if (Hb(bb)) mb[Yb.log2(bb.length)].push(bb);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(bb) && (bb = bb.buffer), !bb) return;
        var Lb = bb.length || bb.byteLength,
          Qb = 0 | Yb.log2(Lb);
        fb[Qb].push(bb)
      }
    }, Lb.freeUint8 = Lb.freeUint16 = Lb.freeUint32 = Lb.freeInt8 = Lb.freeInt16 = Lb.freeInt32 = Lb.freeFloat32 = Lb.freeFloat = Lb.freeFloat64 = Lb.freeDouble = Lb.freeUint8Clamped = Lb.freeDataView = function(bb) {
      Ab(bb.buffer)
    }, Lb.freeArrayBuffer = Ab, Lb.freeBuffer = function(bb) {
      mb[Yb.log2(bb.length)].push(bb)
    }, Lb.malloc = function(bb, Lb) {
      if (void 0 === Lb || "arraybuffer" === Lb) return Fb(bb);
      switch (Lb) {
        case "uint8":
          return wb(bb);
        case "uint16":
          return Xb(bb);
        case "uint32":
          return Gb(bb);
        case "int8":
          return Tb(bb);
        case "int16":
          return kb(bb);
        case "int32":
          return ib(bb);
        case "float":
        case "float32":
          return ab(bb);
        case "double":
        case "float64":
          return lb(bb);
        case "uint8_clamped":
          return Nb(bb);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return sb(bb);
        default:
          return null
      }
      return null
    }, Lb.mallocArrayBuffer = Fb, Lb.mallocUint8 = wb, Lb.mallocUint16 = Xb, Lb.mallocUint32 = Gb, Lb.mallocInt8 = Tb, Lb.mallocInt16 = kb, Lb.mallocInt32 = ib, Lb.mallocFloat32 = Lb.mallocFloat = ab, Lb.mallocFloat64 = Lb.mallocDouble = lb, Lb.mallocUint8Clamped = Nb, Lb.mallocDataView = sb, Lb.clearCache = function() {
      for (var bb = 0; bb < 32; ++bb) rb.UINT8[bb].length = 0, rb.UINT16[bb].length = 0, rb.UINT32[bb].length = 0, rb.INT8[bb].length = 0, rb.INT16[bb].length = 0, rb.INT32[bb].length = 0, rb.FLOAT[bb].length = 0, rb.DOUBLE[bb].length = 0, rb.UINT8C[bb].length = 0, fb[bb].length = 0, mb[bb].length = 0
    }
  },
  41856: (bb, Lb) => {
    function Qb(bb) {
      var Lb = 32;
      return (bb &= -bb) && Lb--, 65535 & bb && (Lb -= 16), 16711935 & bb && (Lb -= 8), 252645135 & bb && (Lb -= 4), 858993459 & bb && (Lb -= 2), 1431655765 & bb && (Lb -= 1), Lb
    }
    Lb.INT_BITS = 32, Lb.INT_MAX = 2147483647, Lb.INT_MIN = -1 << 31, Lb.sign = function(bb) {
      return (bb > 0) - (bb < 0)
    }, Lb.abs = function(bb) {
      var Lb = bb >> 31;
      return (bb ^ Lb) - Lb
    }, Lb.min = function(bb, Lb) {
      return Lb ^ (bb ^ Lb) & -(bb < Lb)
    }, Lb.max = function(bb, Lb) {
      return bb ^ (bb ^ Lb) & -(bb < Lb)
    }, Lb.isPow2 = function(bb) {
      return !(bb & bb - 1) && !!bb
    }, Lb.log2 = function(bb) {
      var Lb, Qb;
      return Lb = (bb > 65535) << 4, Lb |= Qb = ((bb >>>= Lb) > 255) << 3, Lb |= Qb = ((bb >>>= Qb) > 15) << 2, (Lb |= Qb = ((bb >>>= Qb) > 3) << 1) | (bb >>>= Qb) >> 1
    }, Lb.log10 = function(bb) {
      return bb >= 1e9 ? 9 : bb >= 1e8 ? 8 : bb >= 1e7 ? 7 : bb >= 1e6 ? 6 : bb >= 1e5 ? 5 : bb >= 1e4 ? 4 : bb >= 1e3 ? 3 : bb >= 100 ? 2 : bb >= 10 ? 1 : 0
    }, Lb.popCount = function(bb) {
      return 16843009 * ((bb = (858993459 & (bb -= bb >>> 1 & 1431655765)) + (bb >>> 2 & 858993459)) + (bb >>> 4) & 252645135) >>> 24
    }, Lb.countTrailingZeros = Qb, Lb.nextPow2 = function(bb) {
      return bb += 0 === bb, --bb, bb |= bb >>> 1, bb |= bb >>> 2, bb |= bb >>> 4, bb |= bb >>> 8, (bb |= bb >>> 16) + 1
    }, Lb.prevPow2 = function(bb) {
      return bb |= bb >>> 1, bb |= bb >>> 2, bb |= bb >>> 4, bb |= bb >>> 8, (bb |= bb >>> 16) - (bb >>> 1)
    }, Lb.parity = function(bb) {
      return bb ^= bb >>> 16, bb ^= bb >>> 8, bb ^= bb >>> 4, 27030 >>> (bb &= 15) & 1
    };
    var Yb = new Array(256);
    ! function(bb) {
      for (var Lb = 0; Lb < 256; ++Lb) {
        var Qb = Lb,
          Yb = Lb,
          Vb = 7;
        for (Qb >>>= 1; Qb; Qb >>>= 1) Yb <<= 1, Yb |= 1 & Qb, --Vb;
        bb[Lb] = Yb << Vb & 255
      }
    }(Yb), Lb.reverse = function(bb) {
      return Yb[255 & bb] << 24 | Yb[bb >>> 8 & 255] << 16 | Yb[bb >>> 16 & 255] << 8 | Yb[bb >>> 24 & 255]
    }, Lb.interleave2 = function(bb, Lb) {
      return (bb = 1431655765 & ((bb = 858993459 & ((bb = 252645135 & ((bb = 16711935 & ((bb &= 65535) | bb << 8)) | bb << 4)) | bb << 2)) | bb << 1)) | (Lb = 1431655765 & ((Lb = 858993459 & ((Lb = 252645135 & ((Lb = 16711935 & ((Lb &= 65535) | Lb << 8)) | Lb << 4)) | Lb << 2)) | Lb << 1)) << 1
    }, Lb.deinterleave2 = function(bb, Lb) {
      return (bb = 65535 & ((bb = 16711935 & ((bb = 252645135 & ((bb = 858993459 & ((bb = bb >>> Lb & 1431655765) | bb >>> 1)) | bb >>> 2)) | bb >>> 4)) | bb >>> 16)) << 16 >> 16
    }, Lb.interleave3 = function(bb, Lb, Qb) {
      return bb = 1227133513 & ((bb = 3272356035 & ((bb = 251719695 & ((bb = 4278190335 & ((bb &= 1023) | bb << 16)) | bb << 8)) | bb << 4)) | bb << 2), (bb |= (Lb = 1227133513 & ((Lb = 3272356035 & ((Lb = 251719695 & ((Lb = 4278190335 & ((Lb &= 1023) | Lb << 16)) | Lb << 8)) | Lb << 4)) | Lb << 2)) << 1) | (Qb = 1227133513 & ((Qb = 3272356035 & ((Qb = 251719695 & ((Qb = 4278190335 & ((Qb &= 1023) | Qb << 16)) | Qb << 8)) | Qb << 4)) | Qb << 2)) << 2
    }, Lb.deinterleave3 = function(bb, Lb) {
      return (bb = 1023 & ((bb = 4278190335 & ((bb = 251719695 & ((bb = 3272356035 & ((bb = bb >>> Lb & 1227133513) | bb >>> 2)) | bb >>> 4)) | bb >>> 8)) | bb >>> 16)) << 22 >> 22
    }, Lb.nextCombination = function(bb) {
      var Lb = bb | bb - 1;
      return Lb + 1 | (~Lb & -~Lb) - 1 >>> Qb(bb) + 1
    }
  },
  41845: (bb, Lb, Qb) => {
    bb.exports = function(bb, Lb, Qb) {
      switch (arguments.length) {
        case 1:
          return Yb = [], mb(Vb = bb, Vb, Ab, !0), Yb;
        case 2:
          return "function" === typeof Lb ? mb(bb, bb, Lb, !0) : function(bb, Lb) {
            return Yb = [], mb(bb, Lb, Ab, !1), Yb
          }(bb, Lb);
        case 3:
          return mb(bb, Lb, Qb, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var Vb
    };
    var Yb, Vb = Qb(41848),
      Hb = Qb(41871),
      Sb = Qb(41881);

    function rb(bb, Lb) {
      for (var Qb = 0; Qb < bb; ++Qb)
        if (!(Lb[Qb] <= Lb[Qb + bb])) return !0;
      return !1
    }

    function fb(bb, Lb, Qb, Yb) {
      for (var Vb = 0, Hb = 0, Sb = 0, fb = bb.length; Sb < fb; ++Sb) {
        var mb = bb[Sb];
        if (!rb(Lb, mb)) {
          for (var Ab = 0; Ab < 2 * Lb; ++Ab) Qb[Vb++] = mb[Ab];
          Yb[Hb++] = Sb
        }
      }
      return Hb
    }

    function mb(bb, Lb, Qb, Yb) {
      var rb = bb.length,
        mb = Lb.length;
      if (!(rb <= 0 || mb <= 0)) {
        var Ab = bb[0].length >>> 1;
        if (!(Ab <= 0)) {
          var Fb, wb = Vb.mallocDouble(2 * Ab * rb),
            Xb = Vb.mallocInt32(rb);
          if ((rb = fb(bb, Ab, wb, Xb)) > 0) {
            if (1 === Ab && Yb) Hb.init(rb), Fb = Hb.sweepComplete(Ab, Qb, 0, rb, wb, Xb, 0, rb, wb, Xb);
            else {
              var Gb = Vb.mallocDouble(2 * Ab * mb),
                Tb = Vb.mallocInt32(mb);
              (mb = fb(Lb, Ab, Gb, Tb)) > 0 && (Hb.init(rb + mb), Fb = 1 === Ab ? Hb.sweepBipartite(Ab, Qb, 0, rb, wb, Xb, 0, mb, Gb, Tb) : Sb(Ab, Qb, Yb, rb, wb, Xb, mb, Gb, Tb), Vb.free(Gb), Vb.free(Tb))
            }
            Vb.free(wb), Vb.free(Xb)
          }
          return Fb
        }
      }
    }

    function Ab(bb, Lb) {
      Yb.push([bb, Lb])
    }
  },
  41886: (bb, Lb) => {
    var Qb = "d",
      Yb = "ax",
      Vb = "fp",
      Hb = "es",
      Sb = "rs",
      rb = "re",
      fb = "rb",
      mb = "bs",
      Ab = "be",
      Fb = "bb",
      wb = [Qb, Yb, "vv", Sb, rb, fb, "ri", mb, Ab, Fb, "bi"];

    function Xb(bb) {
      var Lb = "bruteForce" + (bb ? "Full" : "Partial"),
        Yb = [],
        Sb = wb.slice();
      bb || Sb.splice(3, 0, Vb);
      var rb = ["function " + Lb + "(" + Sb.join() + "){"];

      function fb(Lb, Vb) {
        var Sb = function(bb, Lb, Yb) {
          var Vb = "bruteForce" + (bb ? "Red" : "Blue") + (Lb ? "Flip" : "") + (Yb ? "Full" : ""),
            Sb = ["function ", Vb, "(", wb.join(), "){", "var ", Hb, "=2*", Qb, ";"],
            rb = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            fb = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Yb ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return bb ? Sb.push(rb, "Q", ":", fb) : Sb.push(fb, "Q", ":", rb), Yb ? Sb.push("if(y1<x0||x1<y0)continue;") : Lb ? Sb.push("if(y0<=x0||x1<y0)continue;") : Sb.push("if(y0<x0||x1<y0)continue;"), Sb.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), Lb ? Sb.push("yi,xi") : Sb.push("xi,yi"), Sb.push(");if(rv!==void 0)return rv;}}}"), {
            name: Vb,
            code: Sb.join("")
          }
        }(Lb, Vb, bb);
        Yb.push(Sb.code), rb.push("return " + Sb.name + "(" + wb.join() + ");")
      }
      rb.push("if(re-rs>be-bs){"), bb ? (fb(!0, !1), rb.push("}else{"), fb(!1, !1)) : (rb.push("if(fp){"), fb(!0, !0), rb.push("}else{"), fb(!0, !1), rb.push("}}else{if(fp){"), fb(!1, !0), rb.push("}else{"), fb(!1, !1), rb.push("}")), rb.push("}}return " + Lb);
      var mb = Yb.join("") + rb.join("");
      return new Function(mb)()
    }
    Lb.partial = Xb(!1), Lb.full = Xb(!0)
  },
  41881: (bb, Lb, Qb) => {
    bb.exports = function(bb, Lb, Qb, Hb, Ab, eb, Kb, pb, Mb) {
      ! function(bb, Lb) {
        var Qb = 8 * Vb.log2(Lb + 1) * (bb + 1) | 0,
          Hb = Vb.nextPow2(Nb * Qb);
        xb.length < Hb && (Yb.free(xb), xb = Yb.mallocInt32(Hb));
        var Sb = Vb.nextPow2(sb * Qb);
        zb.length < Sb && (Yb.free(zb), zb = Yb.mallocDouble(Sb))
      }(bb, Hb + Kb);
      var ob, jb = 0,
        Ib = 2 * bb;
      Pb(jb++, 0, 0, Hb, 0, Kb, Qb ? 16 : 0, -1 / 0, 1 / 0), Qb || Pb(jb++, 0, 0, Kb, 0, Hb, 1, -1 / 0, 1 / 0);
      for (; jb > 0;) {
        var Eb = (jb -= 1) * Nb,
          Ob = xb[Eb],
          Bb = xb[Eb + 1],
          hb = xb[Eb + 2],
          tb = xb[Eb + 3],
          Cb = xb[Eb + 4],
          qb = xb[Eb + 5],
          ub = jb * sb,
          cb = zb[ub],
          yb = zb[ub + 1],
          Wb = 1 & qb,
          Db = !!(16 & qb),
          Ub = Ab,
          Zb = eb,
          nb = pb,
          vb = Mb;
        if (Wb && (Ub = pb, Zb = Mb, nb = Ab, vb = eb), !(2 & qb && Bb >= (hb = kb(bb, Ob, Bb, hb, Ub, Zb, yb))) && !(4 & qb && (Bb = ib(bb, Ob, Bb, hb, Ub, Zb, cb)) >= hb)) {
          var Rb = hb - Bb,
            db = Cb - tb;
          if (Db) {
            if (bb * Rb * (Rb + db) < Xb) {
              if (void 0 !== (ob = fb.scanComplete(bb, Ob, Lb, Bb, hb, Ub, Zb, tb, Cb, nb, vb))) return ob;
              continue
            }
          } else {
            if (bb * Math.min(Rb, db) < Fb) {
              if (void 0 !== (ob = Sb(bb, Ob, Lb, Wb, Bb, hb, Ub, Zb, tb, Cb, nb, vb))) return ob;
              continue
            }
            if (bb * Rb * db < wb) {
              if (void 0 !== (ob = fb.scanBipartite(bb, Ob, Lb, Wb, Bb, hb, Ub, Zb, tb, Cb, nb, vb))) return ob;
              continue
            }
          }
          var bL = Gb(bb, Ob, Bb, hb, Ub, Zb, cb, yb);
          if (Bb < bL)
            if (bb * (bL - Bb) < Fb) {
              if (void 0 !== (ob = rb(bb, Ob + 1, Lb, Bb, bL, Ub, Zb, tb, Cb, nb, vb))) return ob
            } else if (Ob === bb - 2) {
            if (void 0 !== (ob = Wb ? fb.sweepBipartite(bb, Lb, tb, Cb, nb, vb, Bb, bL, Ub, Zb) : fb.sweepBipartite(bb, Lb, Bb, bL, Ub, Zb, tb, Cb, nb, vb))) return ob
          } else Pb(jb++, Ob + 1, Bb, bL, tb, Cb, Wb, -1 / 0, 1 / 0), Pb(jb++, Ob + 1, tb, Cb, Bb, bL, 1 ^ Wb, -1 / 0, 1 / 0);
          if (bL < hb) {
            var LL = mb(bb, Ob, tb, Cb, nb, vb),
              QL = nb[Ib * LL + Ob],
              YL = Tb(bb, Ob, LL, Cb, nb, vb, QL);
            if (YL < Cb && Pb(jb++, Ob, bL, hb, YL, Cb, (4 | Wb) + (Db ? 16 : 0), QL, yb), tb < LL && Pb(jb++, Ob, bL, hb, tb, LL, (2 | Wb) + (Db ? 16 : 0), cb, QL), LL + 1 === YL) {
              if (void 0 !== (ob = Db ? Jb(bb, Ob, Lb, bL, hb, Ub, Zb, LL, nb, vb[LL]) : gb(bb, Ob, Lb, Wb, bL, hb, Ub, Zb, LL, nb, vb[LL]))) return ob
            } else if (LL < YL) {
              var VL;
              if (Db) {
                if (bL < (VL = ab(bb, Ob, bL, hb, Ub, Zb, QL))) {
                  var HL = Tb(bb, Ob, bL, VL, Ub, Zb, QL);
                  if (Ob === bb - 2) {
                    if (bL < HL && void 0 !== (ob = fb.sweepComplete(bb, Lb, bL, HL, Ub, Zb, LL, YL, nb, vb))) return ob;
                    if (HL < VL && void 0 !== (ob = fb.sweepBipartite(bb, Lb, HL, VL, Ub, Zb, LL, YL, nb, vb))) return ob
                  } else bL < HL && Pb(jb++, Ob + 1, bL, HL, LL, YL, 16, -1 / 0, 1 / 0), HL < VL && (Pb(jb++, Ob + 1, HL, VL, LL, YL, 0, -1 / 0, 1 / 0), Pb(jb++, Ob + 1, LL, YL, HL, VL, 1, -1 / 0, 1 / 0))
                }
              } else bL < (VL = Wb ? lb(bb, Ob, bL, hb, Ub, Zb, QL) : ab(bb, Ob, bL, hb, Ub, Zb, QL)) && (Ob === bb - 2 ? ob = Wb ? fb.sweepBipartite(bb, Lb, LL, YL, nb, vb, bL, VL, Ub, Zb) : fb.sweepBipartite(bb, Lb, bL, VL, Ub, Zb, LL, YL, nb, vb) : (Pb(jb++, Ob + 1, bL, VL, LL, YL, Wb, -1 / 0, 1 / 0), Pb(jb++, Ob + 1, LL, YL, bL, VL, 1 ^ Wb, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var Yb = Qb(41848),
      Vb = Qb(41856),
      Hb = Qb(41886),
      Sb = Hb.partial,
      rb = Hb.full,
      fb = Qb(41871),
      mb = Qb(41890),
      Ab = Qb(41899),
      Fb = 128,
      wb = 1 << 22,
      Xb = 1 << 22,
      Gb = Ab("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      Tb = Ab("lo===p0", ["p0"]),
      kb = Ab("lo<p0", ["p0"]),
      ib = Ab("hi<=p0", ["p0"]),
      ab = Ab("lo<=p0&&p0<=hi", ["p0"]),
      lb = Ab("lo<p0&&p0<=hi", ["p0"]),
      Nb = 6,
      sb = 2,
      xb = Yb.mallocInt32(1024),
      zb = Yb.mallocDouble(1024);

    function Pb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
      var mb = Nb * bb;
      xb[mb] = Lb, xb[mb + 1] = Qb, xb[mb + 2] = Yb, xb[mb + 3] = Vb, xb[mb + 4] = Hb, xb[mb + 5] = Sb;
      var Ab = sb * bb;
      zb[Ab] = rb, zb[Ab + 1] = fb
    }

    function gb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
      var Fb = 2 * bb,
        wb = fb * Fb,
        Xb = mb[wb + Lb];
      bb: for (var Gb = Vb, Tb = Vb * Fb; Gb < Hb; ++Gb, Tb += Fb) {
        var kb = Sb[Tb + Lb],
          ib = Sb[Tb + Lb + bb];
        if (!(Xb < kb || ib < Xb) && (!Yb || Xb !== kb)) {
          for (var ab, lb = rb[Gb], Nb = Lb + 1; Nb < bb; ++Nb) {
            kb = Sb[Tb + Nb], ib = Sb[Tb + Nb + bb];
            var sb = mb[wb + Nb],
              xb = mb[wb + Nb + bb];
            if (ib < sb || xb < kb) continue bb
          }
          if (void 0 !== (ab = Yb ? Qb(Ab, lb) : Qb(lb, Ab))) return ab
        }
      }
    }

    function Jb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
      var Ab = 2 * bb,
        Fb = rb * Ab,
        wb = fb[Fb + Lb];
      bb: for (var Xb = Yb, Gb = Yb * Ab; Xb < Vb; ++Xb, Gb += Ab) {
        var Tb = Sb[Xb];
        if (Tb !== mb) {
          var kb = Hb[Gb + Lb],
            ib = Hb[Gb + Lb + bb];
          if (!(wb < kb || ib < wb)) {
            for (var ab = Lb + 1; ab < bb; ++ab) {
              kb = Hb[Gb + ab], ib = Hb[Gb + ab + bb];
              var lb = fb[Fb + ab],
                Nb = fb[Fb + ab + bb];
              if (ib < lb || Nb < kb) continue bb
            }
            var sb = Qb(Tb, mb);
            if (void 0 !== sb) return sb
          }
        }
      }
    }
  },
  41890: (bb, Lb, Qb) => {
    bb.exports = function(bb, Lb, Qb, Sb, rb, fb) {
      if (Sb <= Qb + 1) return Qb;
      var mb = Qb,
        Ab = Sb,
        Fb = Sb + Qb >>> 1,
        wb = 2 * bb,
        Xb = Fb,
        Gb = rb[wb * Fb + Lb];
      for (; mb < Ab;) {
        if (Ab - mb < Vb) {
          Hb(bb, Lb, mb, Ab, rb, fb), Gb = rb[wb * Fb + Lb];
          break
        }
        var Tb = Ab - mb,
          kb = Math.random() * Tb + mb | 0,
          ib = rb[wb * kb + Lb],
          ab = Math.random() * Tb + mb | 0,
          lb = rb[wb * ab + Lb],
          Nb = Math.random() * Tb + mb | 0,
          sb = rb[wb * Nb + Lb];
        ib <= lb ? sb >= lb ? (Xb = ab, Gb = lb) : ib >= sb ? (Xb = kb, Gb = ib) : (Xb = Nb, Gb = sb) : lb >= sb ? (Xb = ab, Gb = lb) : sb >= ib ? (Xb = kb, Gb = ib) : (Xb = Nb, Gb = sb);
        for (var xb = wb * (Ab - 1), zb = wb * Xb, Pb = 0; Pb < wb; ++Pb, ++xb, ++zb) {
          var gb = rb[xb];
          rb[xb] = rb[zb], rb[zb] = gb
        }
        var Jb = fb[Ab - 1];
        fb[Ab - 1] = fb[Xb], fb[Xb] = Jb;
        for (xb = wb * (Ab - 1), zb = wb * (Xb = Yb(bb, Lb, mb, Ab - 1, rb, fb, Gb)), Pb = 0; Pb < wb; ++Pb, ++xb, ++zb) {
          gb = rb[xb];
          rb[xb] = rb[zb], rb[zb] = gb
        }
        Jb = fb[Ab - 1];
        if (fb[Ab - 1] = fb[Xb], fb[Xb] = Jb, Fb < Xb) {
          for (Ab = Xb - 1; mb < Ab && rb[wb * (Ab - 1) + Lb] === Gb;) Ab -= 1;
          Ab += 1
        } else {
          if (!(Xb < Fb)) break;
          for (mb = Xb + 1; mb < Ab && rb[wb * mb + Lb] === Gb;) mb += 1
        }
      }
      return Yb(bb, Lb, Qb, Fb, rb, fb, rb[wb * Fb + Lb])
    };
    var Yb = Qb(41899)("lo<p0", ["p0"]),
      Vb = 8;

    function Hb(bb, Lb, Qb, Yb, Vb, Hb) {
      for (var Sb = 2 * bb, rb = Sb * (Qb + 1) + Lb, fb = Qb + 1; fb < Yb; ++fb, rb += Sb)
        for (var mb = Vb[rb], Ab = fb, Fb = Sb * (fb - 1); Ab > Qb && Vb[Fb + Lb] > mb; --Ab, Fb -= Sb) {
          for (var wb = Fb, Xb = Fb + Sb, Gb = 0; Gb < Sb; ++Gb, ++wb, ++Xb) {
            var Tb = Vb[wb];
            Vb[wb] = Vb[Xb], Vb[Xb] = Tb
          }
          var kb = Hb[Ab];
          Hb[Ab] = Hb[Ab - 1], Hb[Ab - 1] = kb
        }
    }
  },
  41899: bb => {
    bb.exports = function(bb, Qb) {
      var Yb = "abcdef".split("").concat(Qb),
        Vb = [];
      bb.indexOf("lo") >= 0 && Vb.push("lo=e[k+n]");
      bb.indexOf("hi") >= 0 && Vb.push("hi=e[k+o]");
      return Yb.push(Lb.replace("_", Vb.join()).replace("$", bb)), Function.apply(void 0, Yb)
    };
    var Lb = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  41876: bb => {
    bb.exports = function(bb, Yb) {
      Yb <= 4 * Lb ? Qb(0, Yb - 1, bb) : mb(0, Yb - 1, bb)
    };
    var Lb = 32;

    function Qb(bb, Lb, Qb) {
      for (var Yb = 2 * (bb + 1), Vb = bb + 1; Vb <= Lb; ++Vb) {
        for (var Hb = Qb[Yb++], Sb = Qb[Yb++], rb = Vb, fb = Yb - 2; rb-- > bb;) {
          var mb = Qb[fb - 2],
            Ab = Qb[fb - 1];
          if (mb < Hb) break;
          if (mb === Hb && Ab < Sb) break;
          Qb[fb] = mb, Qb[fb + 1] = Ab, fb -= 2
        }
        Qb[fb] = Hb, Qb[fb + 1] = Sb
      }
    }

    function Yb(bb, Lb, Qb) {
      Lb *= 2;
      var Yb = Qb[bb *= 2],
        Vb = Qb[bb + 1];
      Qb[bb] = Qb[Lb], Qb[bb + 1] = Qb[Lb + 1], Qb[Lb] = Yb, Qb[Lb + 1] = Vb
    }

    function Vb(bb, Lb, Qb) {
      Lb *= 2, Qb[bb *= 2] = Qb[Lb], Qb[bb + 1] = Qb[Lb + 1]
    }

    function Hb(bb, Lb, Qb, Yb) {
      Lb *= 2, Qb *= 2;
      var Vb = Yb[bb *= 2],
        Hb = Yb[bb + 1];
      Yb[bb] = Yb[Lb], Yb[bb + 1] = Yb[Lb + 1], Yb[Lb] = Yb[Qb], Yb[Lb + 1] = Yb[Qb + 1], Yb[Qb] = Vb, Yb[Qb + 1] = Hb
    }

    function Sb(bb, Lb, Qb, Yb, Vb) {
      Lb *= 2, Vb[bb *= 2] = Vb[Lb], Vb[Lb] = Qb, Vb[bb + 1] = Vb[Lb + 1], Vb[Lb + 1] = Yb
    }

    function rb(bb, Lb, Qb) {
      Lb *= 2;
      var Yb = Qb[bb *= 2],
        Vb = Qb[Lb];
      return !(Yb < Vb) && (Yb !== Vb || Qb[bb + 1] > Qb[Lb + 1])
    }

    function fb(bb, Lb, Qb, Yb) {
      var Vb = Yb[bb *= 2];
      return Vb < Lb || Vb === Lb && Yb[bb + 1] < Qb
    }

    function mb(bb, Ab, Fb) {
      var wb = (Ab - bb + 1) / 6 | 0,
        Xb = bb + wb,
        Gb = Ab - wb,
        Tb = bb + Ab >> 1,
        kb = Tb - wb,
        ib = Tb + wb,
        ab = Xb,
        lb = kb,
        Nb = Tb,
        sb = ib,
        xb = Gb,
        zb = bb + 1,
        Pb = Ab - 1,
        gb = 0;
      rb(ab, lb, Fb) && (gb = ab, ab = lb, lb = gb), rb(sb, xb, Fb) && (gb = sb, sb = xb, xb = gb), rb(ab, Nb, Fb) && (gb = ab, ab = Nb, Nb = gb), rb(lb, Nb, Fb) && (gb = lb, lb = Nb, Nb = gb), rb(ab, sb, Fb) && (gb = ab, ab = sb, sb = gb), rb(Nb, sb, Fb) && (gb = Nb, Nb = sb, sb = gb), rb(lb, xb, Fb) && (gb = lb, lb = xb, xb = gb), rb(lb, Nb, Fb) && (gb = lb, lb = Nb, Nb = gb), rb(sb, xb, Fb) && (gb = sb, sb = xb, xb = gb);
      for (var Jb = Fb[2 * lb], eb = Fb[2 * lb + 1], Kb = Fb[2 * sb], pb = Fb[2 * sb + 1], Mb = 2 * ab, ob = 2 * Nb, jb = 2 * xb, Ib = 2 * Xb, Eb = 2 * Tb, Ob = 2 * Gb, Bb = 0; Bb < 2; ++Bb) {
        var hb = Fb[Mb + Bb],
          tb = Fb[ob + Bb],
          Cb = Fb[jb + Bb];
        Fb[Ib + Bb] = hb, Fb[Eb + Bb] = tb, Fb[Ob + Bb] = Cb
      }
      Vb(kb, bb, Fb), Vb(ib, Ab, Fb);
      for (var qb = zb; qb <= Pb; ++qb)
        if (fb(qb, Jb, eb, Fb)) qb !== zb && Yb(qb, zb, Fb), ++zb;
        else if (!fb(qb, Kb, pb, Fb))
        for (;;) {
          if (fb(Pb, Kb, pb, Fb)) {
            fb(Pb, Jb, eb, Fb) ? (Hb(qb, zb, Pb, Fb), ++zb, --Pb) : (Yb(qb, Pb, Fb), --Pb);
            break
          }
          if (--Pb < qb) break
        }
      Sb(bb, zb - 1, Jb, eb, Fb), Sb(Ab, Pb + 1, Kb, pb, Fb), zb - 2 - bb <= Lb ? Qb(bb, zb - 2, Fb) : mb(bb, zb - 2, Fb), Ab - (Pb + 2) <= Lb ? Qb(Pb + 2, Ab, Fb) : mb(Pb + 2, Ab, Fb), Pb - zb <= Lb ? Qb(zb, Pb, Fb) : mb(zb, Pb, Fb)
    }
  },
  41871: (bb, Lb, Qb) => {
    bb.exports = {
      init: function(bb) {
        var Lb = Vb.nextPow2(bb);
        fb.length < Lb && (Yb.free(fb), fb = Yb.mallocInt32(Lb));
        mb.length < Lb && (Yb.free(mb), mb = Yb.mallocInt32(Lb));
        Ab.length < Lb && (Yb.free(Ab), Ab = Yb.mallocInt32(Lb));
        Fb.length < Lb && (Yb.free(Fb), Fb = Yb.mallocInt32(Lb));
        wb.length < Lb && (Yb.free(wb), wb = Yb.mallocInt32(Lb));
        Xb.length < Lb && (Yb.free(Xb), Xb = Yb.mallocInt32(Lb));
        var Qb = 8 * Lb;
        Gb.length < Qb && (Yb.free(Gb), Gb = Yb.mallocDouble(Qb))
      },
      sweepBipartite: function(bb, Lb, Qb, Yb, Vb, rb, wb, Xb, ib, ab) {
        for (var lb = 0, Nb = 2 * bb, sb = bb - 1, xb = Nb - 1, zb = Qb; zb < Yb; ++zb) {
          var Pb = rb[zb],
            gb = Nb * zb;
          Gb[lb++] = Vb[gb + sb], Gb[lb++] = -(Pb + 1), Gb[lb++] = Vb[gb + xb], Gb[lb++] = Pb
        }
        for (zb = wb; zb < Xb; ++zb) {
          Pb = ab[zb] + Sb;
          var Jb = Nb * zb;
          Gb[lb++] = ib[Jb + sb], Gb[lb++] = -Pb, Gb[lb++] = ib[Jb + xb], Gb[lb++] = Pb
        }
        var eb = lb >>> 1;
        Hb(Gb, eb);
        var Kb = 0,
          pb = 0;
        for (zb = 0; zb < eb; ++zb) {
          var Mb = 0 | Gb[2 * zb + 1];
          if (Mb >= Sb) Tb(Ab, Fb, pb--, Mb = Mb - Sb | 0);
          else if (Mb >= 0) Tb(fb, mb, Kb--, Mb);
          else if (Mb <= -Sb) {
            Mb = -Mb - Sb | 0;
            for (var ob = 0; ob < Kb; ++ob) {
              if (void 0 !== (jb = Lb(fb[ob], Mb))) return jb
            }
            kb(Ab, Fb, pb++, Mb)
          } else {
            Mb = -Mb - 1 | 0;
            for (ob = 0; ob < pb; ++ob) {
              var jb;
              if (void 0 !== (jb = Lb(Mb, Ab[ob]))) return jb
            }
            kb(fb, mb, Kb++, Mb)
          }
        }
      },
      sweepComplete: function(bb, Lb, Qb, Yb, Vb, Sb, rb, ib, ab, lb) {
        for (var Nb = 0, sb = 2 * bb, xb = bb - 1, zb = sb - 1, Pb = Qb; Pb < Yb; ++Pb) {
          var gb = Sb[Pb] + 1 << 1,
            Jb = sb * Pb;
          Gb[Nb++] = Vb[Jb + xb], Gb[Nb++] = -gb, Gb[Nb++] = Vb[Jb + zb], Gb[Nb++] = gb
        }
        for (Pb = rb; Pb < ib; ++Pb) {
          gb = lb[Pb] + 1 << 1;
          var eb = sb * Pb;
          Gb[Nb++] = ab[eb + xb], Gb[Nb++] = 1 | -gb, Gb[Nb++] = ab[eb + zb], Gb[Nb++] = 1 | gb
        }
        var Kb = Nb >>> 1;
        Hb(Gb, Kb);
        var pb = 0,
          Mb = 0,
          ob = 0;
        for (Pb = 0; Pb < Kb; ++Pb) {
          var jb = 0 | Gb[2 * Pb + 1],
            Ib = 1 & jb;
          if (Pb < Kb - 1 && jb >> 1 === Gb[2 * Pb + 3] >> 1 && (Ib = 2, Pb += 1), jb < 0) {
            for (var Eb = -(jb >> 1) - 1, Ob = 0; Ob < ob; ++Ob) {
              if (void 0 !== (Bb = Lb(wb[Ob], Eb))) return Bb
            }
            if (0 !== Ib)
              for (Ob = 0; Ob < pb; ++Ob) {
                if (void 0 !== (Bb = Lb(fb[Ob], Eb))) return Bb
              }
            if (1 !== Ib)
              for (Ob = 0; Ob < Mb; ++Ob) {
                var Bb;
                if (void 0 !== (Bb = Lb(Ab[Ob], Eb))) return Bb
              }
            0 === Ib ? kb(fb, mb, pb++, Eb) : 1 === Ib ? kb(Ab, Fb, Mb++, Eb) : 2 === Ib && kb(wb, Xb, ob++, Eb)
          } else {
            Eb = (jb >> 1) - 1;
            0 === Ib ? Tb(fb, mb, pb--, Eb) : 1 === Ib ? Tb(Ab, Fb, Mb--, Eb) : 2 === Ib && Tb(wb, Xb, ob--, Eb)
          }
        }
      },
      scanBipartite: function(bb, Lb, Qb, Yb, Vb, rb, Ab, Fb, wb, Xb, ib, ab) {
        var lb = 0,
          Nb = 2 * bb,
          sb = Lb,
          xb = Lb + bb,
          zb = 1,
          Pb = 1;
        Yb ? Pb = Sb : zb = Sb;
        for (var gb = Vb; gb < rb; ++gb) {
          var Jb = gb + zb,
            eb = Nb * gb;
          Gb[lb++] = Ab[eb + sb], Gb[lb++] = -Jb, Gb[lb++] = Ab[eb + xb], Gb[lb++] = Jb
        }
        for (gb = wb; gb < Xb; ++gb) {
          Jb = gb + Pb;
          var Kb = Nb * gb;
          Gb[lb++] = ib[Kb + sb], Gb[lb++] = -Jb
        }
        var pb = lb >>> 1;
        Hb(Gb, pb);
        var Mb = 0;
        for (gb = 0; gb < pb; ++gb) {
          var ob = 0 | Gb[2 * gb + 1];
          if (ob < 0) {
            var jb = !1;
            if ((Jb = -ob) >= Sb ? (jb = !Yb, Jb -= Sb) : (jb = !!Yb, Jb -= 1), jb) kb(fb, mb, Mb++, Jb);
            else {
              var Ib = ab[Jb],
                Eb = Nb * Jb,
                Ob = ib[Eb + Lb + 1],
                Bb = ib[Eb + Lb + 1 + bb];
              bb: for (var hb = 0; hb < Mb; ++hb) {
                var tb = fb[hb],
                  Cb = Nb * tb;
                if (!(Bb < Ab[Cb + Lb + 1] || Ab[Cb + Lb + 1 + bb] < Ob)) {
                  for (var qb = Lb + 2; qb < bb; ++qb)
                    if (ib[Eb + qb + bb] < Ab[Cb + qb] || Ab[Cb + qb + bb] < ib[Eb + qb]) continue bb;
                  var ub, cb = Fb[tb];
                  if (void 0 !== (ub = Yb ? Qb(Ib, cb) : Qb(cb, Ib))) return ub
                }
              }
            }
          } else Tb(fb, mb, Mb--, ob - zb)
        }
      },
      scanComplete: function(bb, Lb, Qb, Yb, Vb, rb, mb, Ab, Fb, wb, Xb) {
        for (var Tb = 0, kb = 2 * bb, ib = Lb, ab = Lb + bb, lb = Yb; lb < Vb; ++lb) {
          var Nb = lb + Sb,
            sb = kb * lb;
          Gb[Tb++] = rb[sb + ib], Gb[Tb++] = -Nb, Gb[Tb++] = rb[sb + ab], Gb[Tb++] = Nb
        }
        for (lb = Ab; lb < Fb; ++lb) {
          Nb = lb + 1;
          var xb = kb * lb;
          Gb[Tb++] = wb[xb + ib], Gb[Tb++] = -Nb
        }
        var zb = Tb >>> 1;
        Hb(Gb, zb);
        var Pb = 0;
        for (lb = 0; lb < zb; ++lb) {
          var gb = 0 | Gb[2 * lb + 1];
          if (gb < 0) {
            if ((Nb = -gb) >= Sb) fb[Pb++] = Nb - Sb;
            else {
              var Jb = Xb[Nb -= 1],
                eb = kb * Nb,
                Kb = wb[eb + Lb + 1],
                pb = wb[eb + Lb + 1 + bb];
              bb: for (var Mb = 0; Mb < Pb; ++Mb) {
                var ob = fb[Mb],
                  jb = mb[ob];
                if (jb === Jb) break;
                var Ib = kb * ob;
                if (!(pb < rb[Ib + Lb + 1] || rb[Ib + Lb + 1 + bb] < Kb)) {
                  for (var Eb = Lb + 2; Eb < bb; ++Eb)
                    if (wb[eb + Eb + bb] < rb[Ib + Eb] || rb[Ib + Eb + bb] < wb[eb + Eb]) continue bb;
                  var Ob = Qb(jb, Jb);
                  if (void 0 !== Ob) return Ob
                }
              }
            }
          } else {
            for (Nb = gb - Sb, Mb = Pb - 1; Mb >= 0; --Mb)
              if (fb[Mb] === Nb) {
                for (Eb = Mb + 1; Eb < Pb; ++Eb) fb[Eb - 1] = fb[Eb];
                break
              }-- Pb
          }
        }
      }
    };
    var Yb = Qb(41848),
      Vb = Qb(41856),
      Hb = Qb(41876),
      Sb = 1 << 28,
      rb = 1024,
      fb = Yb.mallocInt32(rb),
      mb = Yb.mallocInt32(rb),
      Ab = Yb.mallocInt32(rb),
      Fb = Yb.mallocInt32(rb),
      wb = Yb.mallocInt32(rb),
      Xb = Yb.mallocInt32(rb),
      Gb = Yb.mallocDouble(8192);

    function Tb(bb, Lb, Qb, Yb) {
      var Vb = Lb[Yb],
        Hb = bb[Qb - 1];
      bb[Vb] = Hb, Lb[Hb] = Vb
    }

    function kb(bb, Lb, Qb, Yb) {
      bb[Qb] = Yb, Lb[Yb] = Qb
    }
  },
  41865: bb => {
    function Lb(bb, Qb, Yb) {
      var Vb = 0 | bb[Yb];
      if (Vb <= 0) return [];
      var Hb, Sb = new Array(Vb);
      if (Yb === bb.length - 1)
        for (Hb = 0; Hb < Vb; ++Hb) Sb[Hb] = Qb;
      else
        for (Hb = 0; Hb < Vb; ++Hb) Sb[Hb] = Lb(bb, Qb, Yb + 1);
      return Sb
    }
    bb.exports = function(bb, Qb) {
      switch ("undefined" === typeof Qb && (Qb = 0), typeof bb) {
        case "number":
          if (bb > 0) return function(bb, Lb) {
            var Qb, Yb;
            for (Qb = new Array(bb), Yb = 0; Yb < bb; ++Yb) Qb[Yb] = Lb;
            return Qb
          }(0 | bb, Qb);
          break;
        case "object":
          if ("number" === typeof bb.length) return Lb(bb, Qb, 0)
      }
      return []
    }
  },
  41823: (bb, Lb, Qb) => {
    bb.exports = function() {
      var bb = this;
      this.components = {}, this.comps = this.components;
      var Lb = this.components,
        Qb = 1,
        Vb = {},
        Hb = [],
        Sb = [],
        rb = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function fb(bb, Qb) {
        var Yb = Lb[Qb],
          Hb = Vb[Qb],
          Sb = Hb.hash[bb];
        Sb && (Hb.remove(bb), Yb.uZ && (Yb.multi ? (Sb.forEach((Lb => {
          Lb && Yb.uZ(bb, Lb)
        })), Sb.length = 0) : Yb.uZ(bb, Sb)), rb.removals.push(Hb), mb())
      }

      function mb() {
        rb.timeout || (rb.timeout = !0, setTimeout(Ab, 1))
      }

      function Ab() {
        rb.timeout = !1, Fb()
      }

      function Fb() {
        rb.multiComps.length && function(bb) {
          for (var Lb = 0; Lb < bb.length; Lb++) {
            var {
              entID: Qb,
              data: Yb
            } = bb[Lb], Vb = Yb.hash[Qb];
            if (Vb) {
              for (var Hb = 0; Hb < Vb.length; Hb++) Vb[Hb] || (Vb.splice(Hb, 1), Hb--);
              0 === Vb.length && (Yb.remove(Qb), rb.removals.push(Yb))
            }
          }
          bb.length = 0
        }(rb.multiComps), rb.removals.length && function(bb) {
          for (var Lb = 0; Lb < bb.length; Lb++) {
            bb[Lb].flush()
          }
          bb.length = 0
        }(rb.removals)
      }
      this.kT = Vb, this._systems = Hb, this._renderSystems = Sb, this.KLb = function(Lb) {
        var Yb = Qb++;
        return Array.isArray(Lb) && Lb.forEach((Lb => bb.R_(Yb, Lb))), Yb
      }, this.deleteEntity = function(Lb) {
        return Object.keys(Vb).forEach((bb => {
          Vb[bb].hash[Lb] && fb(Lb, bb)
        })), bb
      }, this.yHb = function(bb) {
        if (!bb) throw new Error("Missing component definition");
        var Qb = bb.name;
        if (!Qb) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof Qb) throw new Error("Component name must be a string.");
        if ("" === Qb) throw new Error("Component name must be a non-empty string.");
        if (Vb[Qb]) throw new Error(`Component ${Qb} already exists.`);
        var rb = {};
        return rb.name = Qb, rb.multi = !!bb.multi, rb.order = isNaN(bb.order) ? 99 : bb.order, rb.stateConstructor = bb.stateConstructor || null, rb.state = bb.state || {}, rb.pE = bb.pE || null, rb.uZ = bb.uZ || null, rb.system = bb.system || null, rb.qE = bb.qE || null, Lb[Qb] = rb, Vb[Qb] = new Yb, Vb[Qb]._pendingMultiCleanup = !1, Vb[Qb]._multiCleanupIDs = rb.multi ? [] : null, rb.system && (Hb.push(Qb), Hb.sort(((bb, Qb) => Lb[bb].order - Lb[Qb].order))), rb.qE && (Sb.push(Qb), Sb.sort(((bb, Qb) => Lb[bb].order - Lb[Qb].order))), Qb
      }, this.overwriteComponent = function(bb, Qb) {
        var Yb = Lb[bb];
        if (!Yb) throw new Error(`Unknown component: ${bb}`);
        if (!Qb) throw new Error("Missing component definition");
        if (Yb.name !== Qb.name) throw new Error("Overwriting component must use the same name property.");
        var rb = {};
        rb.name = bb, rb.multi = !!Qb.multi, rb.order = isNaN(Qb.order) ? 99 : Qb.order, rb.state = Qb.state || {}, rb.pE = Qb.pE || null, rb.uZ = Qb.uZ || null, rb.system = Qb.system || null, rb.qE = Qb.qE || null, Lb[bb] = rb, Vb[bb]._pendingMultiCleanup = !1, Vb[bb]._multiCleanupIDs = rb.multi ? [] : null;
        var fb = Hb.indexOf(bb);
        rb.system && fb < 0 && Hb.push(bb), !rb.system && fb >= 0 && Hb.splice(fb, 1), Hb.sort(((bb, Qb) => Lb[bb].order - Lb[Qb].order));
        var mb = Sb.indexOf(bb);
        rb.qE && mb < 0 && Sb.push(bb), !rb.qE && mb >= 0 && Sb.splice(mb, 1), Sb.sort(((bb, Qb) => Lb[bb].order - Lb[Qb].order));
        var Ab = rb.state;
        return this.U_(bb).forEach((bb => {
          for (var Lb in Ab) Lb in bb || (bb[Lb] = Ab[Lb]);
          rb.pE && rb.pE(bb.n_, bb)
        })), bb
      }, this.deleteComponent = function(Qb) {
        var Yb = Vb[Qb];
        if (!Yb) throw new Error(`Unknown component: ${Qb}`);
        Yb.flush(), Yb.list.forEach((bb => {
          bb && fb(bb.n_ || bb[0].n_, Qb)
        }));
        var rb = Hb.indexOf(Qb),
          mb = Sb.indexOf(Qb);
        return rb > -1 && Hb.splice(rb, 1), mb > -1 && Sb.splice(mb, 1), Vb[Qb].dispose(), delete Vb[Qb], delete Lb[Qb], bb
      }, this.R_ = function(bb, Qb, Yb) {
        var Hb, Sb = Lb[Qb],
          rb = Vb[Qb];
        if (!rb) throw new Error(`Unknown component: ${Qb}.`);
        if (rb.hash[bb] && !Sb.multi) throw new Error(`Entity ${bb} already has component: ${Qb}.`);
        if (Sb.stateConstructor) {
          if (!(Hb = new Sb.stateConstructor).hasOwnProperty("n_")) throw new Error(`Component ${Sb.name} stateConstructor type does not have property __id`);
          Object.assign(Hb, Sb.state, Yb)
        } else Hb = {
          n_: bb,
          ...Sb.state,
          ...Yb
        };
        if (Hb.n_ = bb, Sb.multi) {
          var fb = rb.hash[bb];
          fb || (fb = [], rb.add(bb, fb)), fb.push(Hb)
        } else rb.add(bb, Hb);
        return Sb.pE && Sb.pE(bb, Hb), this
      }, this.CVb = function(bb, Lb) {
        var Qb = Vb[Lb];
        if (!Qb) throw new Error(`Unknown component: ${Lb}.`);
        return !!Qb.hash[bb]
      }, this.Y5 = function(Lb, Qb) {
        if (!Vb[Qb]) throw new Error(`Unknown component: ${Qb}.`);
        return fb(Lb, Qb), bb
      }, this.getState = function(bb, Lb) {
        var Qb = Vb[Lb];
        if (!Qb) throw new Error(`Unknown component: ${Lb}.`);
        return Qb.hash[bb]
      }, this.U_ = function(bb) {
        var Lb = Vb[bb];
        if (!Lb) throw new Error(`Unknown component: ${bb}.`);
        return Fb(), Lb.list
      }, this.xHb = function(bb) {
        if (!Vb[bb]) throw new Error(`Unknown component: ${bb}.`);
        var Lb = Vb[bb].hash;
        return bb => Lb[bb]
      }, this.KHb = function(bb) {
        if (!Vb[bb]) throw new Error(`Unknown component: ${bb}.`);
        var Lb = Vb[bb].hash;
        return bb => !!Lb[bb]
      }, this.pF = function(Qb) {
        Fb();
        for (var Yb = 0; Yb < Hb.length; Yb++) {
          var Sb = Hb[Yb],
            rb = Lb[Sb],
            fb = Vb[Sb];
          rb.system(Qb, fb.list), Fb()
        }
        return bb
      }, this.render = function(Qb) {
        Fb();
        for (var Yb = 0; Yb < Sb.length; Yb++) {
          var Hb = Sb[Yb],
            rb = Lb[Hb],
            fb = Vb[Hb];
          rb.qE(Qb, fb.list), Fb()
        }
        return bb
      }, this.removeMultiComponent = function(Qb, Yb, Hb) {
        var Sb = Lb[Yb],
          fb = Vb[Yb];
        if (!fb) throw new Error(`Unknown component: ${Yb}.`);
        if (!Sb.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(bb, Lb, Qb, Yb) {
          var Vb = Qb.hash[bb];
          if (Vb) {
            var Hb = Vb[Yb];
            Hb && (Vb[Yb] = null, Lb.uZ && Lb.uZ(bb, Hb), rb.multiComps.push({
              entID: bb,
              data: Qb
            }), mb())
          }
        }(Qb, Sb, fb, Hb), bb
      }
    };
    var Yb = Qb(41826)
  },
  41826: bb => {
    function Lb(bb, Lb) {
      var Qb = bb._map[Lb];
      if (delete bb.hash[Lb], delete bb._map[Lb], Qb === bb.list.length - 1) bb.list.pop(), bb._idList.pop();
      else {
        var Yb = bb.list.pop();
        bb.list[Qb] = Yb;
        var Vb = bb._idList.pop();
        bb._idList[Qb] = Vb, bb._map[Vb] = Qb
      }
    }
    bb.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(bb, Lb) {
        if ("number" === typeof this._map[bb]) {
          var Qb = this._map[bb];
          this.hash[bb] = Lb, this.list[Qb] = Lb, this._idList[Qb] = bb
        } else this._map[bb] = this.list.length, this.hash[bb] = Lb, this.list.push(Lb), this._idList.push(bb)
      }
      remove(bb) {
        var Lb = this._map[bb];
        this.hash[bb] = null, this.list[Lb] = null, this._pendingRemovals.push(bb)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var bb = 0; bb < this._pendingRemovals.length; bb++) {
          var Qb = this._pendingRemovals[bb];
          null === this.hash[Qb] && Lb(this, Qb)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  41635: (bb, Lb, Qb) => {
    bb = Qb.nmd(bb);
    var Yb = "__lodash_hash_undefined__",
      Vb = 9007199254740991,
      Hb = "[object Arguments]",
      Sb = "[object Boolean]",
      rb = "[object Date]",
      fb = "[object Function]",
      mb = "[object GeneratorFunction]",
      Ab = "[object Map]",
      Fb = "[object Number]",
      wb = "[object Object]",
      Xb = "[object Promise]",
      Gb = "[object RegExp]",
      Tb = "[object Set]",
      kb = "[object String]",
      ib = "[object Symbol]",
      ab = "[object WeakMap]",
      lb = "[object ArrayBuffer]",
      Nb = "[object DataView]",
      sb = "[object Float32Array]",
      xb = "[object Float64Array]",
      zb = "[object Int8Array]",
      Pb = "[object Int16Array]",
      gb = "[object Int32Array]",
      Jb = "[object Uint8Array]",
      eb = "[object Uint8ClampedArray]",
      Kb = "[object Uint16Array]",
      pb = "[object Uint32Array]",
      Mb = /\w*$/,
      ob = /^\[object .+?Constructor\]$/,
      jb = /^(?:0|[1-9]\d*)$/,
      Ib = {};
    Ib[Hb] = Ib["[object Array]"] = Ib[lb] = Ib[Nb] = Ib[Sb] = Ib[rb] = Ib[sb] = Ib[xb] = Ib[zb] = Ib[Pb] = Ib[gb] = Ib[Ab] = Ib[Fb] = Ib[wb] = Ib[Gb] = Ib[Tb] = Ib[kb] = Ib[ib] = Ib[Jb] = Ib[eb] = Ib[Kb] = Ib[pb] = !0, Ib["[object Error]"] = Ib[fb] = Ib[ab] = !1;
    var Eb = "object" == typeof Qb.g && Qb.g && Qb.g.Object === Object && Qb.g,
      Ob = "object" == typeof self && self && self.Object === Object && self,
      Bb = Eb || Ob || Function("return this")(),
      hb = Lb && !Lb.nodeType && Lb,
      tb = hb && bb && !bb.nodeType && bb,
      Cb = tb && tb.exports === hb;

    function qb(bb, Lb) {
      return bb.set(Lb[0], Lb[1]), bb
    }

    function ub(bb, Lb) {
      return bb.add(Lb), bb
    }

    function cb(bb, Lb, Qb, Yb) {
      var Vb = -1,
        Hb = bb ? bb.length : 0;
      for (Yb && Hb && (Qb = bb[++Vb]); ++Vb < Hb;) Qb = Lb(Qb, bb[Vb], Vb, bb);
      return Qb
    }

    function yb(bb) {
      var Lb = !1;
      if (null != bb && "function" != typeof bb.toString) try {
        Lb = !!(bb + "")
      } catch (Qb) {}
      return Lb
    }

    function Wb(bb) {
      var Lb = -1,
        Qb = Array(bb.size);
      return bb.forEach((function(bb, Yb) {
        Qb[++Lb] = [Yb, bb]
      })), Qb
    }

    function Db(bb, Lb) {
      return function(Qb) {
        return bb(Lb(Qb))
      }
    }

    function Ub(bb) {
      var Lb = -1,
        Qb = Array(bb.size);
      return bb.forEach((function(bb) {
        Qb[++Lb] = bb
      })), Qb
    }
    var Zb = Array.prototype,
      nb = Function.prototype,
      vb = Object.prototype,
      Rb = Bb["__core-js_shared__"],
      db = function() {
        var bb = /[^.]+$/.exec(Rb && Rb.keys && Rb.keys.IE_PROTO || "");
        return bb ? "Symbol(src)_1." + bb : ""
      }(),
      bL = nb.toString,
      LL = vb.hasOwnProperty,
      QL = vb.toString,
      YL = RegExp("^" + bL.call(LL).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      VL = Cb ? Bb.VF : void 0,
      HL = Bb.Symbol,
      SL = Bb.Uint8Array,
      rL = Db(Object.getPrototypeOf, Object),
      fL = Object.create,
      mL = vb.propertyIsEnumerable,
      AL = Zb.splice,
      FL = Object.getOwnPropertySymbols,
      wL = VL ? VL.isBuffer : void 0,
      XL = Db(Object.keys, Object),
      GL = CL(Bb, "DataView"),
      TL = CL(Bb, "Map"),
      kL = CL(Bb, "Promise"),
      iL = CL(Bb, "Set"),
      aL = CL(Bb, "WeakMap"),
      lL = CL(Object, "create"),
      NL = WL(GL),
      sL = WL(TL),
      xL = WL(kL),
      zL = WL(iL),
      PL = WL(aL),
      gL = HL ? HL.prototype : void 0,
      JL = gL ? gL.valueOf : void 0;

    function eL(bb) {
      var Lb = -1,
        Qb = bb ? bb.length : 0;
      for (this.clear(); ++Lb < Qb;) {
        var Yb = bb[Lb];
        this.set(Yb[0], Yb[1])
      }
    }

    function KL(bb) {
      var Lb = -1,
        Qb = bb ? bb.length : 0;
      for (this.clear(); ++Lb < Qb;) {
        var Yb = bb[Lb];
        this.set(Yb[0], Yb[1])
      }
    }

    function pL(bb) {
      var Lb = -1,
        Qb = bb ? bb.length : 0;
      for (this.clear(); ++Lb < Qb;) {
        var Yb = bb[Lb];
        this.set(Yb[0], Yb[1])
      }
    }

    function ML(bb) {
      this.__data__ = new KL(bb)
    }

    function oL(bb, Lb) {
      var Qb = UL(bb) || function(bb) {
          return function(bb) {
            return function(bb) {
              return !!bb && "object" == typeof bb
            }(bb) && ZL(bb)
          }(bb) && LL.call(bb, "callee") && (!mL.call(bb, "callee") || QL.call(bb) == Hb)
        }(bb) ? function(bb, Lb) {
          for (var Qb = -1, Yb = Array(bb); ++Qb < bb;) Yb[Qb] = Lb(Qb);
          return Yb
        }(bb.length, String) : [],
        Yb = Qb.length,
        Vb = !!Yb;
      for (var Sb in bb) !Lb && !LL.call(bb, Sb) || Vb && ("length" == Sb || cL(Sb, Yb)) || Qb.push(Sb);
      return Qb
    }

    function jL(bb, Lb, Qb) {
      var Yb = bb[Lb];
      LL.call(bb, Lb) && DL(Yb, Qb) && (void 0 !== Qb || Lb in bb) || (bb[Lb] = Qb)
    }

    function IL(bb, Lb) {
      for (var Qb = bb.length; Qb--;)
        if (DL(bb[Qb][0], Lb)) return Qb;
      return -1
    }

    function EL(bb, Lb, Qb, Yb, Vb, Xb, ab) {
      var ob;
      if (Yb && (ob = Xb ? Yb(bb, Vb, Xb, ab) : Yb(bb)), void 0 !== ob) return ob;
      if (!RL(bb)) return bb;
      var jb = UL(bb);
      if (jb) {
        if (ob = function(bb) {
            var Lb = bb.length,
              Qb = bb.constructor(Lb);
            Lb && "string" == typeof bb[0] && LL.call(bb, "index") && (Qb.index = bb.index, Qb.input = bb.input);
            return Qb
          }(bb), !Lb) return function(bb, Lb) {
          var Qb = -1,
            Yb = bb.length;
          Lb || (Lb = Array(Yb));
          for (; ++Qb < Yb;) Lb[Qb] = bb[Qb];
          return Lb
        }(bb, ob)
      } else {
        var Eb = uL(bb),
          Ob = Eb == fb || Eb == mb;
        if (nL(bb)) return function(bb, Lb) {
          if (Lb) return bb.slice();
          var Qb = new bb.constructor(bb.length);
          return bb.copy(Qb), Qb
        }(bb, Lb);
        if (Eb == wb || Eb == Hb || Ob && !Xb) {
          if (yb(bb)) return Xb ? bb : {};
          if (ob = function(bb) {
              return "function" != typeof bb.constructor || yL(bb) ? {} : (Lb = rL(bb), RL(Lb) ? fL(Lb) : {});
              var Lb
            }(Ob ? {} : bb), !Lb) return function(bb, Lb) {
            return hL(bb, qL(bb), Lb)
          }(bb, function(bb, Lb) {
            return bb && hL(Lb, dL(Lb), bb)
          }(ob, bb))
        } else {
          if (!Ib[Eb]) return Xb ? bb : {};
          ob = function(bb, Lb, Qb, Yb) {
            var Vb = bb.constructor;
            switch (Lb) {
              case lb:
                return BL(bb);
              case Sb:
              case rb:
                return new Vb(+bb);
              case Nb:
                return function(bb, Lb) {
                  var Qb = Lb ? BL(bb.buffer) : bb.buffer;
                  return new bb.constructor(Qb, bb.byteOffset, bb.byteLength)
                }(bb, Yb);
              case sb:
              case xb:
              case zb:
              case Pb:
              case gb:
              case Jb:
              case eb:
              case Kb:
              case pb:
                return function(bb, Lb) {
                  var Qb = Lb ? BL(bb.buffer) : bb.buffer;
                  return new bb.constructor(Qb, bb.byteOffset, bb.length)
                }(bb, Yb);
              case Ab:
                return function(bb, Lb, Qb) {
                  var Yb = Lb ? Qb(Wb(bb), !0) : Wb(bb);
                  return cb(Yb, qb, new bb.constructor)
                }(bb, Yb, Qb);
              case Fb:
              case kb:
                return new Vb(bb);
              case Gb:
                return function(bb) {
                  var Lb = new bb.constructor(bb.source, Mb.exec(bb));
                  return Lb.lastIndex = bb.lastIndex, Lb
                }(bb);
              case Tb:
                return function(bb, Lb, Qb) {
                  var Yb = Lb ? Qb(Ub(bb), !0) : Ub(bb);
                  return cb(Yb, ub, new bb.constructor)
                }(bb, Yb, Qb);
              case ib:
                return Hb = bb, JL ? Object(JL.call(Hb)) : {}
            }
            var Hb
          }(bb, Eb, EL, Lb)
        }
      }
      ab || (ab = new ML);
      var Bb = ab.get(bb);
      if (Bb) return Bb;
      if (ab.set(bb, ob), !jb) var hb = Qb ? function(bb) {
        return function(bb, Lb, Qb) {
          var Yb = Lb(bb);
          return UL(bb) ? Yb : function(bb, Lb) {
            for (var Qb = -1, Yb = Lb.length, Vb = bb.length; ++Qb < Yb;) bb[Vb + Qb] = Lb[Qb];
            return bb
          }(Yb, Qb(bb))
        }(bb, dL, qL)
      }(bb) : dL(bb);
      return function(bb, Lb) {
        for (var Qb = -1, Yb = bb ? bb.length : 0; ++Qb < Yb && !1 !== Lb(bb[Qb], Qb, bb););
      }(hb || bb, (function(Vb, Hb) {
        hb && (Vb = bb[Hb = Vb]), jL(ob, Hb, EL(Vb, Lb, Qb, Yb, Hb, bb, ab))
      })), ob
    }

    function OL(bb) {
      return !(!RL(bb) || (Lb = bb, db && db in Lb)) && (vL(bb) || yb(bb) ? YL : ob).test(WL(bb));
      var Lb
    }

    function BL(bb) {
      var Lb = new bb.constructor(bb.byteLength);
      return new SL(Lb).set(new SL(bb)), Lb
    }

    function hL(bb, Lb, Qb, Yb) {
      Qb || (Qb = {});
      for (var Vb = -1, Hb = Lb.length; ++Vb < Hb;) {
        var Sb = Lb[Vb],
          rb = Yb ? Yb(Qb[Sb], bb[Sb], Sb, Qb, bb) : void 0;
        jL(Qb, Sb, void 0 === rb ? bb[Sb] : rb)
      }
      return Qb
    }

    function tL(bb, Lb) {
      var Qb = bb.__data__;
      return function(bb) {
        var Lb = typeof bb;
        return "string" == Lb || "number" == Lb || "symbol" == Lb || "boolean" == Lb ? "__proto__" !== bb : null === bb
      }(Lb) ? Qb["string" == typeof Lb ? "string" : "hash"] : Qb.map
    }

    function CL(bb, Lb) {
      var Qb = function(bb, Lb) {
        return null == bb ? void 0 : bb[Lb]
      }(bb, Lb);
      return OL(Qb) ? Qb : void 0
    }
    eL.prototype.clear = function() {
      this.__data__ = lL ? lL(null) : {}
    }, eL.prototype.delete = function(bb) {
      return this.has(bb) && delete this.__data__[bb]
    }, eL.prototype.get = function(bb) {
      var Lb = this.__data__;
      if (lL) {
        var Qb = Lb[bb];
        return Qb === Yb ? void 0 : Qb
      }
      return LL.call(Lb, bb) ? Lb[bb] : void 0
    }, eL.prototype.has = function(bb) {
      var Lb = this.__data__;
      return lL ? void 0 !== Lb[bb] : LL.call(Lb, bb)
    }, eL.prototype.set = function(bb, Lb) {
      return this.__data__[bb] = lL && void 0 === Lb ? Yb : Lb, this
    }, KL.prototype.clear = function() {
      this.__data__ = []
    }, KL.prototype.delete = function(bb) {
      var Lb = this.__data__,
        Qb = IL(Lb, bb);
      return !(Qb < 0) && (Qb == Lb.length - 1 ? Lb.pop() : AL.call(Lb, Qb, 1), !0)
    }, KL.prototype.get = function(bb) {
      var Lb = this.__data__,
        Qb = IL(Lb, bb);
      return Qb < 0 ? void 0 : Lb[Qb][1]
    }, KL.prototype.has = function(bb) {
      return IL(this.__data__, bb) > -1
    }, KL.prototype.set = function(bb, Lb) {
      var Qb = this.__data__,
        Yb = IL(Qb, bb);
      return Yb < 0 ? Qb.push([bb, Lb]) : Qb[Yb][1] = Lb, this
    }, pL.prototype.clear = function() {
      this.__data__ = {
        hash: new eL,
        map: new(TL || KL),
        string: new eL
      }
    }, pL.prototype.delete = function(bb) {
      return tL(this, bb).delete(bb)
    }, pL.prototype.get = function(bb) {
      return tL(this, bb).get(bb)
    }, pL.prototype.has = function(bb) {
      return tL(this, bb).has(bb)
    }, pL.prototype.set = function(bb, Lb) {
      return tL(this, bb).set(bb, Lb), this
    }, ML.prototype.clear = function() {
      this.__data__ = new KL
    }, ML.prototype.delete = function(bb) {
      return this.__data__.delete(bb)
    }, ML.prototype.get = function(bb) {
      return this.__data__.get(bb)
    }, ML.prototype.has = function(bb) {
      return this.__data__.has(bb)
    }, ML.prototype.set = function(bb, Lb) {
      var Qb = this.__data__;
      if (Qb instanceof KL) {
        var Yb = Qb.__data__;
        if (!TL || Yb.length < 199) return Yb.push([bb, Lb]), this;
        Qb = this.__data__ = new pL(Yb)
      }
      return Qb.set(bb, Lb), this
    };
    var qL = FL ? Db(FL, Object) : function() {
        return []
      },
      uL = function(bb) {
        return QL.call(bb)
      };

    function cL(bb, Lb) {
      return !!(Lb = null == Lb ? Vb : Lb) && ("number" == typeof bb || jb.test(bb)) && bb > -1 && bb % 1 == 0 && bb < Lb
    }

    function yL(bb) {
      var Lb = bb && bb.constructor;
      return bb === ("function" == typeof Lb && Lb.prototype || vb)
    }

    function WL(bb) {
      if (null != bb) {
        try {
          return bL.call(bb)
        } catch (Lb) {}
        try {
          return bb + ""
        } catch (Lb) {}
      }
      return ""
    }

    function DL(bb, Lb) {
      return bb === Lb || bb !== bb && Lb !== Lb
    }(GL && uL(new GL(new ArrayBuffer(1))) != Nb || TL && uL(new TL) != Ab || kL && uL(kL.resolve()) != Xb || iL && uL(new iL) != Tb || aL && uL(new aL) != ab) && (uL = function(bb) {
      var Lb = QL.call(bb),
        Qb = Lb == wb ? bb.constructor : void 0,
        Yb = Qb ? WL(Qb) : void 0;
      if (Yb) switch (Yb) {
        case NL:
          return Nb;
        case sL:
          return Ab;
        case xL:
          return Xb;
        case zL:
          return Tb;
        case PL:
          return ab
      }
      return Lb
    });
    var UL = Array.isArray;

    function ZL(bb) {
      return null != bb && function(bb) {
        return "number" == typeof bb && bb > -1 && bb % 1 == 0 && bb <= Vb
      }(bb.length) && !vL(bb)
    }
    var nL = wL || function() {
      return !1
    };

    function vL(bb) {
      var Lb = RL(bb) ? QL.call(bb) : "";
      return Lb == fb || Lb == mb
    }

    function RL(bb) {
      var Lb = typeof bb;
      return !!bb && ("object" == Lb || "function" == Lb)
    }

    function dL(bb) {
      return ZL(bb) ? oL(bb) : function(bb) {
        if (!yL(bb)) return XL(bb);
        var Lb = [];
        for (var Qb in Object(bb)) LL.call(bb, Qb) && "constructor" != Qb && Lb.push(Qb);
        return Lb
      }(bb)
    }
    bb.exports = function(bb) {
      return EL(bb, !0, !0)
    }
  },
  42034: bb => {
    function Lb(bb, Lb, Qb) {
      for (var Yb = bb.length, Vb = -1 / 0, Hb = 1 / 0, Sb = 0; Sb < Yb; Sb++) {
        var rb = (Qb[0][Sb] - bb[Sb]) / Lb[Sb],
          fb = (Qb[1][Sb] - bb[Sb]) / Lb[Sb];
        if (rb > fb) {
          var mb = rb;
          rb = fb, fb = mb
        }
        if (fb < Vb || rb > Hb) return 1 / 0;
        rb > Vb && (Vb = rb), fb < Hb && (Hb = fb)
      }
      return Vb > Hb ? 1 / 0 : Vb
    }
    bb.exports = function(bb, Qb, Yb, Vb) {
      var Hb = Lb(Qb, Yb, Vb);
      if (Hb === 1 / 0) bb = null;
      else {
        bb = bb || [];
        for (var Sb = 0; Sb < Qb.length; Sb++) bb[Sb] = Qb[Sb] + Yb[Sb] * Hb
      }
      return bb
    }, bb.exports.distance = Lb
  },
  41321: (bb, Lb, Qb) => {
    var Yb = Qb(41330);

    function Vb(bb) {
      for (var Lb, Qb, Vb = 0, Hb = bb.length, Sb = 0; Sb < bb.length;) {
        for (Lb = bb[Sb], Qb = 0; Sb < Hb && bb[Sb] === Lb;) ++Sb, ++Qb;
        Vb += Yb.log2(Qb) / 7 | 0, Vb += Yb.log2(Lb >>> 0) / 7 | 0, Vb += 2
      }
      return Vb
    }
    Lb.size = Vb, Lb.encode = function(bb, Lb) {
      Lb || (Lb = new Uint8Array(Vb(bb)));
      for (var Qb, Yb, Hb = 0, Sb = Lb.length, rb = 0; rb < bb.length;) {
        for (Qb = bb[rb], Yb = 0; rb < bb.length && bb[rb] === Qb;) ++rb, ++Yb;
        for (; Hb < Sb && Yb >= 128;) Lb[Hb++] = 128 + (127 & Yb), Yb >>>= 7;
        if (Hb >= Sb) throw new Error("RLE buffer overflow");
        for (Lb[Hb++] = Yb, Qb >>>= 0; Hb < Sb && Qb >= 128;) Lb[Hb++] = 128 + (127 & Qb), Qb >>>= 7;
        if (Hb >= Sb) throw new Error("RLE buffer overflow");
        Lb[Hb++] = Qb
      }
      return Lb
    }, Lb.decode = function(bb, Lb) {
      for (var Qb, Yb, Vb, Hb, Sb = Lb.length, rb = bb.length, fb = 0, mb = 0; mb < rb;) {
        for (Qb = 0, Yb = 0; mb < rb && bb[mb] >= 128;) Qb += (127 & bb[mb++]) << Yb, Yb += 7;
        if (Qb += bb[mb++] << Yb, mb >= rb) throw new Error("RLE buffer underrun");
        if (fb + Qb > Sb) throw new Error("Chunk buffer overflow");
        for (Vb = 0, Yb = 0; mb < rb && bb[mb] >= 128;) Vb += (127 & bb[mb++]) << Yb, Yb += 7;
        if (mb >= rb) throw new Error("RLE buffer underrun");
        for (Vb += bb[mb++] << Yb, Hb = 0; Hb < Qb; ++Hb) Lb[fb++] = Vb
      }
      return Lb
    }
  },
  41330: (bb, Lb) => {
    function Qb(bb) {
      var Lb = 32;
      return (bb &= -bb) && Lb--, 65535 & bb && (Lb -= 16), 16711935 & bb && (Lb -= 8), 252645135 & bb && (Lb -= 4), 858993459 & bb && (Lb -= 2), 1431655765 & bb && (Lb -= 1), Lb
    }
    Lb.INT_BITS = 32, Lb.INT_MAX = 2147483647, Lb.INT_MIN = -1 << 31, Lb.sign = function(bb) {
      return (bb > 0) - (bb < 0)
    }, Lb.abs = function(bb) {
      var Lb = bb >> 31;
      return (bb ^ Lb) - Lb
    }, Lb.min = function(bb, Lb) {
      return Lb ^ (bb ^ Lb) & -(bb < Lb)
    }, Lb.max = function(bb, Lb) {
      return bb ^ (bb ^ Lb) & -(bb < Lb)
    }, Lb.isPow2 = function(bb) {
      return !(bb & bb - 1) && !!bb
    }, Lb.log2 = function(bb) {
      var Lb, Qb;
      return Lb = (bb > 65535) << 4, Lb |= Qb = ((bb >>>= Lb) > 255) << 3, Lb |= Qb = ((bb >>>= Qb) > 15) << 2, (Lb |= Qb = ((bb >>>= Qb) > 3) << 1) | (bb >>>= Qb) >> 1
    }, Lb.log10 = function(bb) {
      return bb >= 1e9 ? 9 : bb >= 1e8 ? 8 : bb >= 1e7 ? 7 : bb >= 1e6 ? 6 : bb >= 1e5 ? 5 : bb >= 1e4 ? 4 : bb >= 1e3 ? 3 : bb >= 100 ? 2 : bb >= 10 ? 1 : 0
    }, Lb.popCount = function(bb) {
      return 16843009 * ((bb = (858993459 & (bb -= bb >>> 1 & 1431655765)) + (bb >>> 2 & 858993459)) + (bb >>> 4) & 252645135) >>> 24
    }, Lb.countTrailingZeros = Qb, Lb.nextPow2 = function(bb) {
      return bb += 0 === bb, --bb, bb |= bb >>> 1, bb |= bb >>> 2, bb |= bb >>> 4, bb |= bb >>> 8, (bb |= bb >>> 16) + 1
    }, Lb.prevPow2 = function(bb) {
      return bb |= bb >>> 1, bb |= bb >>> 2, bb |= bb >>> 4, bb |= bb >>> 8, (bb |= bb >>> 16) - (bb >>> 1)
    }, Lb.parity = function(bb) {
      return bb ^= bb >>> 16, bb ^= bb >>> 8, bb ^= bb >>> 4, 27030 >>> (bb &= 15) & 1
    };
    var Yb = new Array(256);
    ! function(bb) {
      for (var Lb = 0; Lb < 256; ++Lb) {
        var Qb = Lb,
          Yb = Lb,
          Vb = 7;
        for (Qb >>>= 1; Qb; Qb >>>= 1) Yb <<= 1, Yb |= 1 & Qb, --Vb;
        bb[Lb] = Yb << Vb & 255
      }
    }(Yb), Lb.reverse = function(bb) {
      return Yb[255 & bb] << 24 | Yb[bb >>> 8 & 255] << 16 | Yb[bb >>> 16 & 255] << 8 | Yb[bb >>> 24 & 255]
    }, Lb.interleave2 = function(bb, Lb) {
      return (bb = 1431655765 & ((bb = 858993459 & ((bb = 252645135 & ((bb = 16711935 & ((bb &= 65535) | bb << 8)) | bb << 4)) | bb << 2)) | bb << 1)) | (Lb = 1431655765 & ((Lb = 858993459 & ((Lb = 252645135 & ((Lb = 16711935 & ((Lb &= 65535) | Lb << 8)) | Lb << 4)) | Lb << 2)) | Lb << 1)) << 1
    }, Lb.deinterleave2 = function(bb, Lb) {
      return (bb = 65535 & ((bb = 16711935 & ((bb = 252645135 & ((bb = 858993459 & ((bb = bb >>> Lb & 1431655765) | bb >>> 1)) | bb >>> 2)) | bb >>> 4)) | bb >>> 16)) << 16 >> 16
    }, Lb.interleave3 = function(bb, Lb, Qb) {
      return bb = 1227133513 & ((bb = 3272356035 & ((bb = 251719695 & ((bb = 4278190335 & ((bb &= 1023) | bb << 16)) | bb << 8)) | bb << 4)) | bb << 2), (bb |= (Lb = 1227133513 & ((Lb = 3272356035 & ((Lb = 251719695 & ((Lb = 4278190335 & ((Lb &= 1023) | Lb << 16)) | Lb << 8)) | Lb << 4)) | Lb << 2)) << 1) | (Qb = 1227133513 & ((Qb = 3272356035 & ((Qb = 251719695 & ((Qb = 4278190335 & ((Qb &= 1023) | Qb << 16)) | Qb << 8)) | Qb << 4)) | Qb << 2)) << 2
    }, Lb.deinterleave3 = function(bb, Lb) {
      return (bb = 1023 & ((bb = 4278190335 & ((bb = 251719695 & ((bb = 3272356035 & ((bb = bb >>> Lb & 1227133513) | bb >>> 2)) | bb >>> 4)) | bb >>> 8)) | bb >>> 16)) << 22 >> 22
    }, Lb.nextCombination = function(bb) {
      var Lb = bb | bb - 1;
      return Lb + 1 | (~Lb & -~Lb) - 1 >>> Qb(bb) + 1
    }
  },
  40741: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      Color3: () => Yb.c,
      c: () => Yb.e
    });
    var Yb = Qb(40749);
    (0, Yb.h)()
  },
  41345: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(41349);
    class Vb {
      static GetPlanes(bb) {
        const Lb = [];
        for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
        return Vb.GetPlanesToRef(bb, Lb), Lb
      }
      static GetNearPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
      }
      static GetFarPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[2], Lb.normal.y = Qb[7] - Qb[6], Lb.normal.z = Qb[11] - Qb[10], Lb.d = Qb[15] - Qb[14], Lb.normalize()
      }
      static GetLeftPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[0], Lb.normal.y = Qb[7] + Qb[4], Lb.normal.z = Qb[11] + Qb[8], Lb.d = Qb[15] + Qb[12], Lb.normalize()
      }
      static GetRightPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[0], Lb.normal.y = Qb[7] - Qb[4], Lb.normal.z = Qb[11] - Qb[8], Lb.d = Qb[15] - Qb[12], Lb.normalize()
      }
      static GetTopPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[1], Lb.normal.y = Qb[7] - Qb[5], Lb.normal.z = Qb[11] - Qb[9], Lb.d = Qb[15] - Qb[13], Lb.normalize()
      }
      static GetBottomPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[1], Lb.normal.y = Qb[7] + Qb[5], Lb.normal.z = Qb[11] + Qb[9], Lb.d = Qb[15] + Qb[13], Lb.normalize()
      }
      static GetPlanesToRef(bb, Lb) {
        Vb.GetNearPlaneToRef(bb, Lb[0]), Vb.GetFarPlaneToRef(bb, Lb[1]), Vb.GetLeftPlaneToRef(bb, Lb[2]), Vb.GetRightPlaneToRef(bb, Lb[3]), Vb.GetTopPlaneToRef(bb, Lb[4]), Vb.GetBottomPlaneToRef(bb, Lb[5])
      }
      static IsPointInFrustum(bb, Lb) {
        for (let Qb = 0; Qb < 6; Qb++)
          if (Lb[Qb].dotCoordinate(bb) < 0) return !1;
        return !0
      }
    }
  },
  41349: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(40628);
    class Vb {
      constructor(bb, Lb, Qb, Vb) {
        this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
      }
      hrb() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let bb = this.normal.getHashCode();
        return bb = 397 * bb ^ this.d, bb
      }
      normalize() {
        const bb = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Lb = 0;
        return 0 !== bb && (Lb = 1 / bb), this.normal.x *= Lb, this.normal.y *= Lb, this.normal.z *= Lb, this.d *= Lb, this
      }
      transform(bb) {
        const Lb = Vb._TmpMatrix;
        bb.invertToRef(Lb);
        const Qb = Lb.m,
          Yb = this.normal.x,
          Hb = this.normal.y,
          Sb = this.normal.z,
          rb = this.d,
          fb = Yb * Qb[0] + Hb * Qb[1] + Sb * Qb[2] + rb * Qb[3],
          mb = Yb * Qb[4] + Hb * Qb[5] + Sb * Qb[6] + rb * Qb[7],
          Ab = Yb * Qb[8] + Hb * Qb[9] + Sb * Qb[10] + rb * Qb[11],
          Fb = Yb * Qb[12] + Hb * Qb[13] + Sb * Qb[14] + rb * Qb[15];
        return new Vb(fb, mb, Ab, Fb)
      }
      dotCoordinate(bb) {
        return this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z + this.d
      }
      copyFromPoints(bb, Lb, Qb) {
        const Yb = Lb.x - bb.x,
          Vb = Lb.y - bb.y,
          Hb = Lb.z - bb.z,
          Sb = Qb.x - bb.x,
          rb = Qb.y - bb.y,
          fb = Qb.z - bb.z,
          mb = Vb * fb - Hb * rb,
          Ab = Hb * Sb - Yb * fb,
          Fb = Yb * rb - Vb * Sb,
          wb = Math.sqrt(mb * mb + Ab * Ab + Fb * Fb);
        let Xb;
        return Xb = 0 !== wb ? 1 / wb : 0, this.normal.x = mb * Xb, this.normal.y = Ab * Xb, this.normal.z = Fb * Xb, this.d = -(this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z), this
      }
      isFrontFacingTo(bb, Lb) {
        return Yb.l.Dot(this.normal, bb) <= Lb
      }
      signedDistanceTo(bb) {
        return Yb.l.Dot(bb, this.normal) + this.d
      }
      static FromArray(bb) {
        return new Vb(bb[0], bb[1], bb[2], bb[3])
      }
      static FromPoints(bb, Lb, Qb) {
        const Yb = new Vb(0, 0, 0, 0);
        return Yb.copyFromPoints(bb, Lb, Qb), Yb
      }
      static FromPositionAndNormal(bb, Lb) {
        const Qb = new Vb(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(bb, Lb, Qb)
      }
      static FromPositionAndNormalToRef(bb, Lb, Qb) {
        return Qb.normal.qD(Lb), Qb.normal.normalize(), Qb.d = -bb.dot(Qb.normal), Qb
      }
      static SignedDistanceToPlaneFromPositionAndNormal(bb, Lb, Qb) {
        const Vb = -(Lb.x * bb.x + Lb.y * bb.y + Lb.z * bb.z);
        return Yb.l.Dot(Qb, Lb) + Vb
      }
    }
    Vb._TmpMatrix = Yb.c.Identity()
  },
  40620: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      Matrix: () => Yb.c,
      Quaternion: () => Yb.d,
      RegisterMathVector: () => Yb.g,
      TmpVectors: () => Yb.h,
      Vector2: () => Yb.i,
      jG: () => Yb.l,
      Vector4: () => Yb.m
    });
    var Yb = Qb(40628);
    (0, Yb.g)()
  },
  41678: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    class Yb {
      constructor(bb, Lb, Qb, Yb) {
        this.x = bb, this.y = Lb, this.width = Qb, this.height = Yb
      }
      toGlobal(bb, Lb) {
        return new Yb(this.x * bb, this.y * Lb, this.width * bb, this.height * Lb)
      }
      toGlobalToRef(bb, Lb, Qb) {
        return Qb.x = this.x * bb, Qb.y = this.y * Lb, Qb.width = this.width * bb, Qb.height = this.height * Lb, this
      }
      clone() {
        return new Yb(this.x, this.y, this.width, this.height)
      }
    }
  },
  41507: (bb, Lb, Qb) => {
    function Yb() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
        const Lb = 16 * Math.random() | 0;
        return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
      }))
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);