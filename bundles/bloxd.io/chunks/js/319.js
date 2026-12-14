/*! For license information please see wzxp2c.319.3ffc0040.chunk.js.LICENSE.txt */
export const id = 319;
export const ids = [319];
export const modules = {
  44320: pp => {
    pp.exports = function(pp) {
      return null != pp && null != pp.constructor && "function" === typeof pp.constructor.isBuffer && pp.constructor.isBuffer(pp)
    }
  },
  44300: (pp, op, gp) => {
    var Zp = gp(44302),
      Tp = gp(44311),
      zp = gp(44320);
    gp.g.__TYPEDARRAY_POOL || (gp.g.__TYPEDARRAY_POOL = {
      UINT8: Tp([32, 0]),
      UINT16: Tp([32, 0]),
      UINT32: Tp([32, 0]),
      INT8: Tp([32, 0]),
      INT16: Tp([32, 0]),
      INT32: Tp([32, 0]),
      FLOAT: Tp([32, 0]),
      DOUBLE: Tp([32, 0]),
      DATA: Tp([32, 0]),
      UINT8C: Tp([32, 0]),
      BUFFER: Tp([32, 0])
    });
    var Op = "undefined" !== typeof Uint8ClampedArray,
      Dp = gp.g.__TYPEDARRAY_POOL;
    Dp.UINT8C || (Dp.UINT8C = Tp([32, 0])), Dp.BUFFER || (Dp.BUFFER = Tp([32, 0]));
    var ap = Dp.DATA,
      Bp = Dp.BUFFER;

    function Ip(pp) {
      if (pp) {
        var op = pp.length || pp.byteLength,
          gp = Zp.log2(op);
        ap[gp].push(pp)
      }
    }

    function lp(pp) {
      pp = Zp.nextPow2(pp);
      var op = Zp.log2(pp),
        gp = ap[op];
      return gp.length > 0 ? gp.pop() : new ArrayBuffer(pp)
    }

    function bp(pp) {
      return new Uint8Array(lp(pp), 0, pp)
    }

    function jp(pp) {
      return new Uint16Array(lp(2 * pp), 0, pp)
    }

    function qp(pp) {
      return new Uint32Array(lp(4 * pp), 0, pp)
    }

    function Cp(pp) {
      return new Int8Array(lp(pp), 0, pp)
    }

    function ip(pp) {
      return new Int16Array(lp(2 * pp), 0, pp)
    }

    function Up(pp) {
      return new Int32Array(lp(4 * pp), 0, pp)
    }

    function rp(pp) {
      return new Float32Array(lp(4 * pp), 0, pp)
    }

    function dp(pp) {
      return new Float64Array(lp(8 * pp), 0, pp)
    }

    function Vp(pp) {
      return Op ? new Uint8ClampedArray(lp(pp), 0, pp) : bp(pp)
    }

    function vp(pp) {
      return new DataView(lp(pp), 0, pp)
    }
    op.free = function(pp) {
      if (zp(pp)) Bp[Zp.log2(pp.length)].push(pp);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(pp) && (pp = pp.buffer), !pp) return;
        var op = pp.length || pp.byteLength,
          gp = 0 | Zp.log2(op);
        ap[gp].push(pp)
      }
    }, op.freeUint8 = op.freeUint16 = op.freeUint32 = op.freeInt8 = op.freeInt16 = op.freeInt32 = op.freeFloat32 = op.freeFloat = op.freeFloat64 = op.freeDouble = op.freeUint8Clamped = op.freeDataView = function(pp) {
      Ip(pp.buffer)
    }, op.freeArrayBuffer = Ip, op.freeBuffer = function(pp) {
      Bp[Zp.log2(pp.length)].push(pp)
    }, op.malloc = function(pp, op) {
      if (void 0 === op || "arraybuffer" === op) return lp(pp);
      switch (op) {
        case "uint8":
          return bp(pp);
        case "uint16":
          return jp(pp);
        case "uint32":
          return qp(pp);
        case "int8":
          return Cp(pp);
        case "int16":
          return ip(pp);
        case "int32":
          return Up(pp);
        case "float":
        case "float32":
          return rp(pp);
        case "double":
        case "float64":
          return dp(pp);
        case "uint8_clamped":
          return Vp(pp);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return vp(pp);
        default:
          return null
      }
      return null
    }, op.mallocArrayBuffer = lp, op.mallocUint8 = bp, op.mallocUint16 = jp, op.mallocUint32 = qp, op.mallocInt8 = Cp, op.mallocInt16 = ip, op.mallocInt32 = Up, op.mallocFloat32 = op.mallocFloat = rp, op.mallocFloat64 = op.mallocDouble = dp, op.mallocUint8Clamped = Vp, op.mallocDataView = vp, op.clearCache = function() {
      for (var pp = 0; pp < 32; ++pp) Dp.UINT8[pp].length = 0, Dp.UINT16[pp].length = 0, Dp.UINT32[pp].length = 0, Dp.INT8[pp].length = 0, Dp.INT16[pp].length = 0, Dp.INT32[pp].length = 0, Dp.FLOAT[pp].length = 0, Dp.DOUBLE[pp].length = 0, Dp.UINT8C[pp].length = 0, ap[pp].length = 0, Bp[pp].length = 0
    }
  },
  44302: (pp, op) => {
    function gp(pp) {
      var op = 32;
      return (pp &= -pp) && op--, 65535 & pp && (op -= 16), 16711935 & pp && (op -= 8), 252645135 & pp && (op -= 4), 858993459 & pp && (op -= 2), 1431655765 & pp && (op -= 1), op
    }
    op.INT_BITS = 32, op.INT_MAX = 2147483647, op.INT_MIN = -1 << 31, op.sign = function(pp) {
      return (pp > 0) - (pp < 0)
    }, op.abs = function(pp) {
      var op = pp >> 31;
      return (pp ^ op) - op
    }, op.min = function(pp, op) {
      return op ^ (pp ^ op) & -(pp < op)
    }, op.max = function(pp, op) {
      return pp ^ (pp ^ op) & -(pp < op)
    }, op.isPow2 = function(pp) {
      return !(pp & pp - 1) && !!pp
    }, op.log2 = function(pp) {
      var op, gp;
      return op = (pp > 65535) << 4, op |= gp = ((pp >>>= op) > 255) << 3, op |= gp = ((pp >>>= gp) > 15) << 2, (op |= gp = ((pp >>>= gp) > 3) << 1) | (pp >>>= gp) >> 1
    }, op.log10 = function(pp) {
      return pp >= 1e9 ? 9 : pp >= 1e8 ? 8 : pp >= 1e7 ? 7 : pp >= 1e6 ? 6 : pp >= 1e5 ? 5 : pp >= 1e4 ? 4 : pp >= 1e3 ? 3 : pp >= 100 ? 2 : pp >= 10 ? 1 : 0
    }, op.popCount = function(pp) {
      return 16843009 * ((pp = (858993459 & (pp -= pp >>> 1 & 1431655765)) + (pp >>> 2 & 858993459)) + (pp >>> 4) & 252645135) >>> 24
    }, op.countTrailingZeros = gp, op.nextPow2 = function(pp) {
      return pp += 0 === pp, --pp, pp |= pp >>> 1, pp |= pp >>> 2, pp |= pp >>> 4, pp |= pp >>> 8, (pp |= pp >>> 16) + 1
    }, op.prevPow2 = function(pp) {
      return pp |= pp >>> 1, pp |= pp >>> 2, pp |= pp >>> 4, pp |= pp >>> 8, (pp |= pp >>> 16) - (pp >>> 1)
    }, op.parity = function(pp) {
      return pp ^= pp >>> 16, pp ^= pp >>> 8, pp ^= pp >>> 4, 27030 >>> (pp &= 15) & 1
    };
    var Zp = new Array(256);
    ! function(pp) {
      for (var op = 0; op < 256; ++op) {
        var gp = op,
          Zp = op,
          Tp = 7;
        for (gp >>>= 1; gp; gp >>>= 1) Zp <<= 1, Zp |= 1 & gp, --Tp;
        pp[op] = Zp << Tp & 255
      }
    }(Zp), op.reverse = function(pp) {
      return Zp[255 & pp] << 24 | Zp[pp >>> 8 & 255] << 16 | Zp[pp >>> 16 & 255] << 8 | Zp[pp >>> 24 & 255]
    }, op.interleave2 = function(pp, op) {
      return (pp = 1431655765 & ((pp = 858993459 & ((pp = 252645135 & ((pp = 16711935 & ((pp &= 65535) | pp << 8)) | pp << 4)) | pp << 2)) | pp << 1)) | (op = 1431655765 & ((op = 858993459 & ((op = 252645135 & ((op = 16711935 & ((op &= 65535) | op << 8)) | op << 4)) | op << 2)) | op << 1)) << 1
    }, op.deinterleave2 = function(pp, op) {
      return (pp = 65535 & ((pp = 16711935 & ((pp = 252645135 & ((pp = 858993459 & ((pp = pp >>> op & 1431655765) | pp >>> 1)) | pp >>> 2)) | pp >>> 4)) | pp >>> 16)) << 16 >> 16
    }, op.interleave3 = function(pp, op, gp) {
      return pp = 1227133513 & ((pp = 3272356035 & ((pp = 251719695 & ((pp = 4278190335 & ((pp &= 1023) | pp << 16)) | pp << 8)) | pp << 4)) | pp << 2), (pp |= (op = 1227133513 & ((op = 3272356035 & ((op = 251719695 & ((op = 4278190335 & ((op &= 1023) | op << 16)) | op << 8)) | op << 4)) | op << 2)) << 1) | (gp = 1227133513 & ((gp = 3272356035 & ((gp = 251719695 & ((gp = 4278190335 & ((gp &= 1023) | gp << 16)) | gp << 8)) | gp << 4)) | gp << 2)) << 2
    }, op.deinterleave3 = function(pp, op) {
      return (pp = 1023 & ((pp = 4278190335 & ((pp = 251719695 & ((pp = 3272356035 & ((pp = pp >>> op & 1227133513) | pp >>> 2)) | pp >>> 4)) | pp >>> 8)) | pp >>> 16)) << 22 >> 22
    }, op.nextCombination = function(pp) {
      var op = pp | pp - 1;
      return op + 1 | (~op & -~op) - 1 >>> gp(pp) + 1
    }
  },
  44291: (pp, op, gp) => {
    pp.exports = function(pp, op, gp) {
      switch (arguments.length) {
        case 1:
          return Zp = [], Bp(Tp = pp, Tp, Ip, !0), Zp;
        case 2:
          return "function" === typeof op ? Bp(pp, pp, op, !0) : function(pp, op) {
            return Zp = [], Bp(pp, op, Ip, !1), Zp
          }(pp, op);
        case 3:
          return Bp(pp, op, gp, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var Tp
    };
    var Zp, Tp = gp(44300),
      zp = gp(44324),
      Op = gp(44336);

    function Dp(pp, op) {
      for (var gp = 0; gp < pp; ++gp)
        if (!(op[gp] <= op[gp + pp])) return !0;
      return !1
    }

    function ap(pp, op, gp, Zp) {
      for (var Tp = 0, zp = 0, Op = 0, ap = pp.length; Op < ap; ++Op) {
        var Bp = pp[Op];
        if (!Dp(op, Bp)) {
          for (var Ip = 0; Ip < 2 * op; ++Ip) gp[Tp++] = Bp[Ip];
          Zp[zp++] = Op
        }
      }
      return zp
    }

    function Bp(pp, op, gp, Zp) {
      var Dp = pp.length,
        Bp = op.length;
      if (!(Dp <= 0 || Bp <= 0)) {
        var Ip = pp[0].length >>> 1;
        if (!(Ip <= 0)) {
          var lp, bp = Tp.mallocDouble(2 * Ip * Dp),
            jp = Tp.mallocInt32(Dp);
          if ((Dp = ap(pp, Ip, bp, jp)) > 0) {
            if (1 === Ip && Zp) zp.init(Dp), lp = zp.sweepComplete(Ip, gp, 0, Dp, bp, jp, 0, Dp, bp, jp);
            else {
              var qp = Tp.mallocDouble(2 * Ip * Bp),
                Cp = Tp.mallocInt32(Bp);
              (Bp = ap(op, Ip, qp, Cp)) > 0 && (zp.init(Dp + Bp), lp = 1 === Ip ? zp.sweepBipartite(Ip, gp, 0, Dp, bp, jp, 0, Bp, qp, Cp) : Op(Ip, gp, Zp, Dp, bp, jp, Bp, qp, Cp), Tp.free(qp), Tp.free(Cp))
            }
            Tp.free(bp), Tp.free(jp)
          }
          return lp
        }
      }
    }

    function Ip(pp, op) {
      Zp.push([pp, op])
    }
  },
  44341: (pp, op) => {
    var gp = "d",
      Zp = "ax",
      Tp = "fp",
      zp = "es",
      Op = "rs",
      Dp = "re",
      ap = "rb",
      Bp = "bs",
      Ip = "be",
      lp = "bb",
      bp = [gp, Zp, "vv", Op, Dp, ap, "ri", Bp, Ip, lp, "bi"];

    function jp(pp) {
      var op = "bruteForce" + (pp ? "Full" : "Partial"),
        Zp = [],
        Op = bp.slice();
      pp || Op.splice(3, 0, Tp);
      var Dp = ["function " + op + "(" + Op.join() + "){"];

      function ap(op, Tp) {
        var Op = function(pp, op, Zp) {
          var Tp = "bruteForce" + (pp ? "Red" : "Blue") + (op ? "Flip" : "") + (Zp ? "Full" : ""),
            Op = ["function ", Tp, "(", bp.join(), "){", "var ", zp, "=2*", gp, ";"],
            Dp = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            ap = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Zp ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return pp ? Op.push(Dp, "Q", ":", ap) : Op.push(ap, "Q", ":", Dp), Zp ? Op.push("if(y1<x0||x1<y0)continue;") : op ? Op.push("if(y0<=x0||x1<y0)continue;") : Op.push("if(y0<x0||x1<y0)continue;"), Op.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), op ? Op.push("yi,xi") : Op.push("xi,yi"), Op.push(");if(rv!==void 0)return rv;}}}"), {
            name: Tp,
            code: Op.join("")
          }
        }(op, Tp, pp);
        Zp.push(Op.code), Dp.push("return " + Op.name + "(" + bp.join() + ");")
      }
      Dp.push("if(re-rs>be-bs){"), pp ? (ap(!0, !1), Dp.push("}else{"), ap(!1, !1)) : (Dp.push("if(fp){"), ap(!0, !0), Dp.push("}else{"), ap(!0, !1), Dp.push("}}else{if(fp){"), ap(!1, !0), Dp.push("}else{"), ap(!1, !1), Dp.push("}")), Dp.push("}}return " + op);
      var Bp = Zp.join("") + Dp.join("");
      return new Function(Bp)()
    }
    op.partial = jp(!1), op.full = jp(!0)
  },
  44336: (pp, op, gp) => {
    pp.exports = function(pp, op, gp, zp, Ip, sp, Jp, Lp, kp) {
      ! function(pp, op) {
        var gp = 8 * Tp.log2(op + 1) * (pp + 1) | 0,
          zp = Tp.nextPow2(Vp * gp);
        Sp.length < zp && (Zp.free(Sp), Sp = Zp.mallocInt32(zp));
        var Op = Tp.nextPow2(vp * gp);
        Rp.length < Op && (Zp.free(Rp), Rp = Zp.mallocDouble(Op))
      }(pp, zp + Jp);
      var Mp, np = 0,
        Xp = 2 * pp;
      Fp(np++, 0, 0, zp, 0, Jp, gp ? 16 : 0, -1 / 0, 1 / 0), gp || Fp(np++, 0, 0, Jp, 0, zp, 1, -1 / 0, 1 / 0);
      for (; np > 0;) {
        var mp = (np -= 1) * Vp,
          Wp = Sp[mp],
          cp = Sp[mp + 1],
          Gp = Sp[mp + 2],
          wp = Sp[mp + 3],
          Pp = Sp[mp + 4],
          Hp = Sp[mp + 5],
          Yp = np * vp,
          xp = Rp[Yp],
          Qp = Rp[Yp + 1],
          Ep = 1 & Hp,
          hp = !!(16 & Hp),
          tp = Ip,
          ep = sp,
          fp = Lp,
          Kp = kp;
        if (Ep && (tp = Lp, ep = kp, fp = Ip, Kp = sp), !(2 & Hp && cp >= (Gp = ip(pp, Wp, cp, Gp, tp, ep, Qp))) && !(4 & Hp && (cp = Up(pp, Wp, cp, Gp, tp, ep, xp)) >= Gp)) {
          var Np = Gp - cp,
            po = Pp - wp;
          if (hp) {
            if (pp * Np * (Np + po) < jp) {
              if (void 0 !== (Mp = ap.scanComplete(pp, Wp, op, cp, Gp, tp, ep, wp, Pp, fp, Kp))) return Mp;
              continue
            }
          } else {
            if (pp * Math.min(Np, po) < lp) {
              if (void 0 !== (Mp = Op(pp, Wp, op, Ep, cp, Gp, tp, ep, wp, Pp, fp, Kp))) return Mp;
              continue
            }
            if (pp * Np * po < bp) {
              if (void 0 !== (Mp = ap.scanBipartite(pp, Wp, op, Ep, cp, Gp, tp, ep, wp, Pp, fp, Kp))) return Mp;
              continue
            }
          }
          var oo = qp(pp, Wp, cp, Gp, tp, ep, xp, Qp);
          if (cp < oo)
            if (pp * (oo - cp) < lp) {
              if (void 0 !== (Mp = Dp(pp, Wp + 1, op, cp, oo, tp, ep, wp, Pp, fp, Kp))) return Mp
            } else if (Wp === pp - 2) {
            if (void 0 !== (Mp = Ep ? ap.sweepBipartite(pp, op, wp, Pp, fp, Kp, cp, oo, tp, ep) : ap.sweepBipartite(pp, op, cp, oo, tp, ep, wp, Pp, fp, Kp))) return Mp
          } else Fp(np++, Wp + 1, cp, oo, wp, Pp, Ep, -1 / 0, 1 / 0), Fp(np++, Wp + 1, wp, Pp, cp, oo, 1 ^ Ep, -1 / 0, 1 / 0);
          if (oo < Gp) {
            var go = Bp(pp, Wp, wp, Pp, fp, Kp),
              Zo = fp[Xp * go + Wp],
              To = Cp(pp, Wp, go, Pp, fp, Kp, Zo);
            if (To < Pp && Fp(np++, Wp, oo, Gp, To, Pp, (4 | Ep) + (hp ? 16 : 0), Zo, Qp), wp < go && Fp(np++, Wp, oo, Gp, wp, go, (2 | Ep) + (hp ? 16 : 0), xp, Zo), go + 1 === To) {
              if (void 0 !== (Mp = hp ? yp(pp, Wp, op, oo, Gp, tp, ep, go, fp, Kp[go]) : Ap(pp, Wp, op, Ep, oo, Gp, tp, ep, go, fp, Kp[go]))) return Mp
            } else if (go < To) {
              var zo;
              if (hp) {
                if (oo < (zo = rp(pp, Wp, oo, Gp, tp, ep, Zo))) {
                  var Oo = Cp(pp, Wp, oo, zo, tp, ep, Zo);
                  if (Wp === pp - 2) {
                    if (oo < Oo && void 0 !== (Mp = ap.sweepComplete(pp, op, oo, Oo, tp, ep, go, To, fp, Kp))) return Mp;
                    if (Oo < zo && void 0 !== (Mp = ap.sweepBipartite(pp, op, Oo, zo, tp, ep, go, To, fp, Kp))) return Mp
                  } else oo < Oo && Fp(np++, Wp + 1, oo, Oo, go, To, 16, -1 / 0, 1 / 0), Oo < zo && (Fp(np++, Wp + 1, Oo, zo, go, To, 0, -1 / 0, 1 / 0), Fp(np++, Wp + 1, go, To, Oo, zo, 1, -1 / 0, 1 / 0))
                }
              } else oo < (zo = Ep ? dp(pp, Wp, oo, Gp, tp, ep, Zo) : rp(pp, Wp, oo, Gp, tp, ep, Zo)) && (Wp === pp - 2 ? Mp = Ep ? ap.sweepBipartite(pp, op, go, To, fp, Kp, oo, zo, tp, ep) : ap.sweepBipartite(pp, op, oo, zo, tp, ep, go, To, fp, Kp) : (Fp(np++, Wp + 1, oo, zo, go, To, Ep, -1 / 0, 1 / 0), Fp(np++, Wp + 1, go, To, oo, zo, 1 ^ Ep, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var Zp = gp(44300),
      Tp = gp(44302),
      zp = gp(44341),
      Op = zp.partial,
      Dp = zp.full,
      ap = gp(44324),
      Bp = gp(44350),
      Ip = gp(44354),
      lp = 128,
      bp = 1 << 22,
      jp = 1 << 22,
      qp = Ip("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      Cp = Ip("lo===p0", ["p0"]),
      ip = Ip("lo<p0", ["p0"]),
      Up = Ip("hi<=p0", ["p0"]),
      rp = Ip("lo<=p0&&p0<=hi", ["p0"]),
      dp = Ip("lo<p0&&p0<=hi", ["p0"]),
      Vp = 6,
      vp = 2,
      Sp = Zp.mallocInt32(1024),
      Rp = Zp.mallocDouble(1024);

    function Fp(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
      var Bp = Vp * pp;
      Sp[Bp] = op, Sp[Bp + 1] = gp, Sp[Bp + 2] = Zp, Sp[Bp + 3] = Tp, Sp[Bp + 4] = zp, Sp[Bp + 5] = Op;
      var Ip = vp * pp;
      Rp[Ip] = Dp, Rp[Ip + 1] = ap
    }

    function Ap(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip) {
      var lp = 2 * pp,
        bp = ap * lp,
        jp = Bp[bp + op];
      pp: for (var qp = Tp, Cp = Tp * lp; qp < zp; ++qp, Cp += lp) {
        var ip = Op[Cp + op],
          Up = Op[Cp + op + pp];
        if (!(jp < ip || Up < jp) && (!Zp || jp !== ip)) {
          for (var rp, dp = Dp[qp], Vp = op + 1; Vp < pp; ++Vp) {
            ip = Op[Cp + Vp], Up = Op[Cp + Vp + pp];
            var vp = Bp[bp + Vp],
              Sp = Bp[bp + Vp + pp];
            if (Up < vp || Sp < ip) continue pp
          }
          if (void 0 !== (rp = Zp ? gp(Ip, dp) : gp(dp, Ip))) return rp
        }
      }
    }

    function yp(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp) {
      var Ip = 2 * pp,
        lp = Dp * Ip,
        bp = ap[lp + op];
      pp: for (var jp = Zp, qp = Zp * Ip; jp < Tp; ++jp, qp += Ip) {
        var Cp = Op[jp];
        if (Cp !== Bp) {
          var ip = zp[qp + op],
            Up = zp[qp + op + pp];
          if (!(bp < ip || Up < bp)) {
            for (var rp = op + 1; rp < pp; ++rp) {
              ip = zp[qp + rp], Up = zp[qp + rp + pp];
              var dp = ap[lp + rp],
                Vp = ap[lp + rp + pp];
              if (Up < dp || Vp < ip) continue pp
            }
            var vp = gp(Cp, Bp);
            if (void 0 !== vp) return vp
          }
        }
      }
    }
  },
  44350: (pp, op, gp) => {
    pp.exports = function(pp, op, gp, Op, Dp, ap) {
      if (Op <= gp + 1) return gp;
      var Bp = gp,
        Ip = Op,
        lp = Op + gp >>> 1,
        bp = 2 * pp,
        jp = lp,
        qp = Dp[bp * lp + op];
      for (; Bp < Ip;) {
        if (Ip - Bp < Tp) {
          zp(pp, op, Bp, Ip, Dp, ap), qp = Dp[bp * lp + op];
          break
        }
        var Cp = Ip - Bp,
          ip = Math.random() * Cp + Bp | 0,
          Up = Dp[bp * ip + op],
          rp = Math.random() * Cp + Bp | 0,
          dp = Dp[bp * rp + op],
          Vp = Math.random() * Cp + Bp | 0,
          vp = Dp[bp * Vp + op];
        Up <= dp ? vp >= dp ? (jp = rp, qp = dp) : Up >= vp ? (jp = ip, qp = Up) : (jp = Vp, qp = vp) : dp >= vp ? (jp = rp, qp = dp) : vp >= Up ? (jp = ip, qp = Up) : (jp = Vp, qp = vp);
        for (var Sp = bp * (Ip - 1), Rp = bp * jp, Fp = 0; Fp < bp; ++Fp, ++Sp, ++Rp) {
          var Ap = Dp[Sp];
          Dp[Sp] = Dp[Rp], Dp[Rp] = Ap
        }
        var yp = ap[Ip - 1];
        ap[Ip - 1] = ap[jp], ap[jp] = yp;
        for (Sp = bp * (Ip - 1), Rp = bp * (jp = Zp(pp, op, Bp, Ip - 1, Dp, ap, qp)), Fp = 0; Fp < bp; ++Fp, ++Sp, ++Rp) {
          Ap = Dp[Sp];
          Dp[Sp] = Dp[Rp], Dp[Rp] = Ap
        }
        yp = ap[Ip - 1];
        if (ap[Ip - 1] = ap[jp], ap[jp] = yp, lp < jp) {
          for (Ip = jp - 1; Bp < Ip && Dp[bp * (Ip - 1) + op] === qp;) Ip -= 1;
          Ip += 1
        } else {
          if (!(jp < lp)) break;
          for (Bp = jp + 1; Bp < Ip && Dp[bp * Bp + op] === qp;) Bp += 1
        }
      }
      return Zp(pp, op, gp, lp, Dp, ap, Dp[bp * lp + op])
    };
    var Zp = gp(44354)("lo<p0", ["p0"]),
      Tp = 8;

    function zp(pp, op, gp, Zp, Tp, zp) {
      for (var Op = 2 * pp, Dp = Op * (gp + 1) + op, ap = gp + 1; ap < Zp; ++ap, Dp += Op)
        for (var Bp = Tp[Dp], Ip = ap, lp = Op * (ap - 1); Ip > gp && Tp[lp + op] > Bp; --Ip, lp -= Op) {
          for (var bp = lp, jp = lp + Op, qp = 0; qp < Op; ++qp, ++bp, ++jp) {
            var Cp = Tp[bp];
            Tp[bp] = Tp[jp], Tp[jp] = Cp
          }
          var ip = zp[Ip];
          zp[Ip] = zp[Ip - 1], zp[Ip - 1] = ip
        }
    }
  },
  44354: pp => {
    pp.exports = function(pp, gp) {
      var Zp = "abcdef".split("").concat(gp),
        Tp = [];
      pp.indexOf("lo") >= 0 && Tp.push("lo=e[k+n]");
      pp.indexOf("hi") >= 0 && Tp.push("hi=e[k+o]");
      return Zp.push(op.replace("_", Tp.join()).replace("$", pp)), Function.apply(void 0, Zp)
    };
    var op = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  44332: pp => {
    pp.exports = function(pp, Zp) {
      Zp <= 4 * op ? gp(0, Zp - 1, pp) : Bp(0, Zp - 1, pp)
    };
    var op = 32;

    function gp(pp, op, gp) {
      for (var Zp = 2 * (pp + 1), Tp = pp + 1; Tp <= op; ++Tp) {
        for (var zp = gp[Zp++], Op = gp[Zp++], Dp = Tp, ap = Zp - 2; Dp-- > pp;) {
          var Bp = gp[ap - 2],
            Ip = gp[ap - 1];
          if (Bp < zp) break;
          if (Bp === zp && Ip < Op) break;
          gp[ap] = Bp, gp[ap + 1] = Ip, ap -= 2
        }
        gp[ap] = zp, gp[ap + 1] = Op
      }
    }

    function Zp(pp, op, gp) {
      op *= 2;
      var Zp = gp[pp *= 2],
        Tp = gp[pp + 1];
      gp[pp] = gp[op], gp[pp + 1] = gp[op + 1], gp[op] = Zp, gp[op + 1] = Tp
    }

    function Tp(pp, op, gp) {
      op *= 2, gp[pp *= 2] = gp[op], gp[pp + 1] = gp[op + 1]
    }

    function zp(pp, op, gp, Zp) {
      op *= 2, gp *= 2;
      var Tp = Zp[pp *= 2],
        zp = Zp[pp + 1];
      Zp[pp] = Zp[op], Zp[pp + 1] = Zp[op + 1], Zp[op] = Zp[gp], Zp[op + 1] = Zp[gp + 1], Zp[gp] = Tp, Zp[gp + 1] = zp
    }

    function Op(pp, op, gp, Zp, Tp) {
      op *= 2, Tp[pp *= 2] = Tp[op], Tp[op] = gp, Tp[pp + 1] = Tp[op + 1], Tp[op + 1] = Zp
    }

    function Dp(pp, op, gp) {
      op *= 2;
      var Zp = gp[pp *= 2],
        Tp = gp[op];
      return !(Zp < Tp) && (Zp !== Tp || gp[pp + 1] > gp[op + 1])
    }

    function ap(pp, op, gp, Zp) {
      var Tp = Zp[pp *= 2];
      return Tp < op || Tp === op && Zp[pp + 1] < gp
    }

    function Bp(pp, Ip, lp) {
      var bp = (Ip - pp + 1) / 6 | 0,
        jp = pp + bp,
        qp = Ip - bp,
        Cp = pp + Ip >> 1,
        ip = Cp - bp,
        Up = Cp + bp,
        rp = jp,
        dp = ip,
        Vp = Cp,
        vp = Up,
        Sp = qp,
        Rp = pp + 1,
        Fp = Ip - 1,
        Ap = 0;
      Dp(rp, dp, lp) && (Ap = rp, rp = dp, dp = Ap), Dp(vp, Sp, lp) && (Ap = vp, vp = Sp, Sp = Ap), Dp(rp, Vp, lp) && (Ap = rp, rp = Vp, Vp = Ap), Dp(dp, Vp, lp) && (Ap = dp, dp = Vp, Vp = Ap), Dp(rp, vp, lp) && (Ap = rp, rp = vp, vp = Ap), Dp(Vp, vp, lp) && (Ap = Vp, Vp = vp, vp = Ap), Dp(dp, Sp, lp) && (Ap = dp, dp = Sp, Sp = Ap), Dp(dp, Vp, lp) && (Ap = dp, dp = Vp, Vp = Ap), Dp(vp, Sp, lp) && (Ap = vp, vp = Sp, Sp = Ap);
      for (var yp = lp[2 * dp], sp = lp[2 * dp + 1], Jp = lp[2 * vp], Lp = lp[2 * vp + 1], kp = 2 * rp, Mp = 2 * Vp, np = 2 * Sp, Xp = 2 * jp, mp = 2 * Cp, Wp = 2 * qp, cp = 0; cp < 2; ++cp) {
        var Gp = lp[kp + cp],
          wp = lp[Mp + cp],
          Pp = lp[np + cp];
        lp[Xp + cp] = Gp, lp[mp + cp] = wp, lp[Wp + cp] = Pp
      }
      Tp(ip, pp, lp), Tp(Up, Ip, lp);
      for (var Hp = Rp; Hp <= Fp; ++Hp)
        if (ap(Hp, yp, sp, lp)) Hp !== Rp && Zp(Hp, Rp, lp), ++Rp;
        else if (!ap(Hp, Jp, Lp, lp))
        for (;;) {
          if (ap(Fp, Jp, Lp, lp)) {
            ap(Fp, yp, sp, lp) ? (zp(Hp, Rp, Fp, lp), ++Rp, --Fp) : (Zp(Hp, Fp, lp), --Fp);
            break
          }
          if (--Fp < Hp) break
        }
      Op(pp, Rp - 1, yp, sp, lp), Op(Ip, Fp + 1, Jp, Lp, lp), Rp - 2 - pp <= op ? gp(pp, Rp - 2, lp) : Bp(pp, Rp - 2, lp), Ip - (Fp + 2) <= op ? gp(Fp + 2, Ip, lp) : Bp(Fp + 2, Ip, lp), Fp - Rp <= op ? gp(Rp, Fp, lp) : Bp(Rp, Fp, lp)
    }
  },
  44324: (pp, op, gp) => {
    pp.exports = {
      init: function(pp) {
        var op = Tp.nextPow2(pp);
        ap.length < op && (Zp.free(ap), ap = Zp.mallocInt32(op));
        Bp.length < op && (Zp.free(Bp), Bp = Zp.mallocInt32(op));
        Ip.length < op && (Zp.free(Ip), Ip = Zp.mallocInt32(op));
        lp.length < op && (Zp.free(lp), lp = Zp.mallocInt32(op));
        bp.length < op && (Zp.free(bp), bp = Zp.mallocInt32(op));
        jp.length < op && (Zp.free(jp), jp = Zp.mallocInt32(op));
        var gp = 8 * op;
        qp.length < gp && (Zp.free(qp), qp = Zp.mallocDouble(gp))
      },
      sweepBipartite: function(pp, op, gp, Zp, Tp, Dp, bp, jp, Up, rp) {
        for (var dp = 0, Vp = 2 * pp, vp = pp - 1, Sp = Vp - 1, Rp = gp; Rp < Zp; ++Rp) {
          var Fp = Dp[Rp],
            Ap = Vp * Rp;
          qp[dp++] = Tp[Ap + vp], qp[dp++] = -(Fp + 1), qp[dp++] = Tp[Ap + Sp], qp[dp++] = Fp
        }
        for (Rp = bp; Rp < jp; ++Rp) {
          Fp = rp[Rp] + Op;
          var yp = Vp * Rp;
          qp[dp++] = Up[yp + vp], qp[dp++] = -Fp, qp[dp++] = Up[yp + Sp], qp[dp++] = Fp
        }
        var sp = dp >>> 1;
        zp(qp, sp);
        var Jp = 0,
          Lp = 0;
        for (Rp = 0; Rp < sp; ++Rp) {
          var kp = 0 | qp[2 * Rp + 1];
          if (kp >= Op) Cp(Ip, lp, Lp--, kp = kp - Op | 0);
          else if (kp >= 0) Cp(ap, Bp, Jp--, kp);
          else if (kp <= -Op) {
            kp = -kp - Op | 0;
            for (var Mp = 0; Mp < Jp; ++Mp) {
              if (void 0 !== (np = op(ap[Mp], kp))) return np
            }
            ip(Ip, lp, Lp++, kp)
          } else {
            kp = -kp - 1 | 0;
            for (Mp = 0; Mp < Lp; ++Mp) {
              var np;
              if (void 0 !== (np = op(kp, Ip[Mp]))) return np
            }
            ip(ap, Bp, Jp++, kp)
          }
        }
      },
      sweepComplete: function(pp, op, gp, Zp, Tp, Op, Dp, Up, rp, dp) {
        for (var Vp = 0, vp = 2 * pp, Sp = pp - 1, Rp = vp - 1, Fp = gp; Fp < Zp; ++Fp) {
          var Ap = Op[Fp] + 1 << 1,
            yp = vp * Fp;
          qp[Vp++] = Tp[yp + Sp], qp[Vp++] = -Ap, qp[Vp++] = Tp[yp + Rp], qp[Vp++] = Ap
        }
        for (Fp = Dp; Fp < Up; ++Fp) {
          Ap = dp[Fp] + 1 << 1;
          var sp = vp * Fp;
          qp[Vp++] = rp[sp + Sp], qp[Vp++] = 1 | -Ap, qp[Vp++] = rp[sp + Rp], qp[Vp++] = 1 | Ap
        }
        var Jp = Vp >>> 1;
        zp(qp, Jp);
        var Lp = 0,
          kp = 0,
          Mp = 0;
        for (Fp = 0; Fp < Jp; ++Fp) {
          var np = 0 | qp[2 * Fp + 1],
            Xp = 1 & np;
          if (Fp < Jp - 1 && np >> 1 === qp[2 * Fp + 3] >> 1 && (Xp = 2, Fp += 1), np < 0) {
            for (var mp = -(np >> 1) - 1, Wp = 0; Wp < Mp; ++Wp) {
              if (void 0 !== (cp = op(bp[Wp], mp))) return cp
            }
            if (0 !== Xp)
              for (Wp = 0; Wp < Lp; ++Wp) {
                if (void 0 !== (cp = op(ap[Wp], mp))) return cp
              }
            if (1 !== Xp)
              for (Wp = 0; Wp < kp; ++Wp) {
                var cp;
                if (void 0 !== (cp = op(Ip[Wp], mp))) return cp
              }
            0 === Xp ? ip(ap, Bp, Lp++, mp) : 1 === Xp ? ip(Ip, lp, kp++, mp) : 2 === Xp && ip(bp, jp, Mp++, mp)
          } else {
            mp = (np >> 1) - 1;
            0 === Xp ? Cp(ap, Bp, Lp--, mp) : 1 === Xp ? Cp(Ip, lp, kp--, mp) : 2 === Xp && Cp(bp, jp, Mp--, mp)
          }
        }
      },
      scanBipartite: function(pp, op, gp, Zp, Tp, Dp, Ip, lp, bp, jp, Up, rp) {
        var dp = 0,
          Vp = 2 * pp,
          vp = op,
          Sp = op + pp,
          Rp = 1,
          Fp = 1;
        Zp ? Fp = Op : Rp = Op;
        for (var Ap = Tp; Ap < Dp; ++Ap) {
          var yp = Ap + Rp,
            sp = Vp * Ap;
          qp[dp++] = Ip[sp + vp], qp[dp++] = -yp, qp[dp++] = Ip[sp + Sp], qp[dp++] = yp
        }
        for (Ap = bp; Ap < jp; ++Ap) {
          yp = Ap + Fp;
          var Jp = Vp * Ap;
          qp[dp++] = Up[Jp + vp], qp[dp++] = -yp
        }
        var Lp = dp >>> 1;
        zp(qp, Lp);
        var kp = 0;
        for (Ap = 0; Ap < Lp; ++Ap) {
          var Mp = 0 | qp[2 * Ap + 1];
          if (Mp < 0) {
            var np = !1;
            if ((yp = -Mp) >= Op ? (np = !Zp, yp -= Op) : (np = !!Zp, yp -= 1), np) ip(ap, Bp, kp++, yp);
            else {
              var Xp = rp[yp],
                mp = Vp * yp,
                Wp = Up[mp + op + 1],
                cp = Up[mp + op + 1 + pp];
              pp: for (var Gp = 0; Gp < kp; ++Gp) {
                var wp = ap[Gp],
                  Pp = Vp * wp;
                if (!(cp < Ip[Pp + op + 1] || Ip[Pp + op + 1 + pp] < Wp)) {
                  for (var Hp = op + 2; Hp < pp; ++Hp)
                    if (Up[mp + Hp + pp] < Ip[Pp + Hp] || Ip[Pp + Hp + pp] < Up[mp + Hp]) continue pp;
                  var Yp, xp = lp[wp];
                  if (void 0 !== (Yp = Zp ? gp(Xp, xp) : gp(xp, Xp))) return Yp
                }
              }
            }
          } else Cp(ap, Bp, kp--, Mp - Rp)
        }
      },
      scanComplete: function(pp, op, gp, Zp, Tp, Dp, Bp, Ip, lp, bp, jp) {
        for (var Cp = 0, ip = 2 * pp, Up = op, rp = op + pp, dp = Zp; dp < Tp; ++dp) {
          var Vp = dp + Op,
            vp = ip * dp;
          qp[Cp++] = Dp[vp + Up], qp[Cp++] = -Vp, qp[Cp++] = Dp[vp + rp], qp[Cp++] = Vp
        }
        for (dp = Ip; dp < lp; ++dp) {
          Vp = dp + 1;
          var Sp = ip * dp;
          qp[Cp++] = bp[Sp + Up], qp[Cp++] = -Vp
        }
        var Rp = Cp >>> 1;
        zp(qp, Rp);
        var Fp = 0;
        for (dp = 0; dp < Rp; ++dp) {
          var Ap = 0 | qp[2 * dp + 1];
          if (Ap < 0) {
            if ((Vp = -Ap) >= Op) ap[Fp++] = Vp - Op;
            else {
              var yp = jp[Vp -= 1],
                sp = ip * Vp,
                Jp = bp[sp + op + 1],
                Lp = bp[sp + op + 1 + pp];
              pp: for (var kp = 0; kp < Fp; ++kp) {
                var Mp = ap[kp],
                  np = Bp[Mp];
                if (np === yp) break;
                var Xp = ip * Mp;
                if (!(Lp < Dp[Xp + op + 1] || Dp[Xp + op + 1 + pp] < Jp)) {
                  for (var mp = op + 2; mp < pp; ++mp)
                    if (bp[sp + mp + pp] < Dp[Xp + mp] || Dp[Xp + mp + pp] < bp[sp + mp]) continue pp;
                  var Wp = gp(np, yp);
                  if (void 0 !== Wp) return Wp
                }
              }
            }
          } else {
            for (Vp = Ap - Op, kp = Fp - 1; kp >= 0; --kp)
              if (ap[kp] === Vp) {
                for (mp = kp + 1; mp < Fp; ++mp) ap[mp - 1] = ap[mp];
                break
              }-- Fp
          }
        }
      }
    };
    var Zp = gp(44300),
      Tp = gp(44302),
      zp = gp(44332),
      Op = 1 << 28,
      Dp = 1024,
      ap = Zp.mallocInt32(Dp),
      Bp = Zp.mallocInt32(Dp),
      Ip = Zp.mallocInt32(Dp),
      lp = Zp.mallocInt32(Dp),
      bp = Zp.mallocInt32(Dp),
      jp = Zp.mallocInt32(Dp),
      qp = Zp.mallocDouble(8192);

    function Cp(pp, op, gp, Zp) {
      var Tp = op[Zp],
        zp = pp[gp - 1];
      pp[Tp] = zp, op[zp] = Tp
    }

    function ip(pp, op, gp, Zp) {
      pp[gp] = Zp, op[Zp] = gp
    }
  },
  44311: pp => {
    function op(pp, gp, Zp) {
      var Tp = 0 | pp[Zp];
      if (Tp <= 0) return [];
      var zp, Op = new Array(Tp);
      if (Zp === pp.length - 1)
        for (zp = 0; zp < Tp; ++zp) Op[zp] = gp;
      else
        for (zp = 0; zp < Tp; ++zp) Op[zp] = op(pp, gp, Zp + 1);
      return Op
    }
    pp.exports = function(pp, gp) {
      switch ("undefined" === typeof gp && (gp = 0), typeof pp) {
        case "number":
          if (pp > 0) return function(pp, op) {
            var gp, Zp;
            for (gp = new Array(pp), Zp = 0; Zp < pp; ++Zp) gp[Zp] = op;
            return gp
          }(0 | pp, gp);
          break;
        case "object":
          if ("number" === typeof pp.length) return op(pp, gp, 0)
      }
      return []
    }
  },
  44257: (pp, op, gp) => {
    pp.exports = function() {
      var pp = this;
      this.components = {}, this.comps = this.components;
      var op = this.components,
        gp = 1,
        Tp = {},
        zp = [],
        Op = [],
        Dp = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function ap(pp, gp) {
        var Zp = op[gp],
          zp = Tp[gp],
          Op = zp.hash[pp];
        Op && (zp.remove(pp), Zp.BX && (Zp.multi ? (Op.forEach((op => {
          op && Zp.BX(pp, op)
        })), Op.length = 0) : Zp.BX(pp, Op)), Dp.removals.push(zp), Bp())
      }

      function Bp() {
        Dp.timeout || (Dp.timeout = !0, setTimeout(Ip, 1))
      }

      function Ip() {
        Dp.timeout = !1, lp()
      }

      function lp() {
        Dp.multiComps.length && function(pp) {
          for (var op = 0; op < pp.length; op++) {
            var {
              entID: gp,
              data: Zp
            } = pp[op], Tp = Zp.hash[gp];
            if (Tp) {
              for (var zp = 0; zp < Tp.length; zp++) Tp[zp] || (Tp.splice(zp, 1), zp--);
              0 === Tp.length && (Zp.remove(gp), Dp.removals.push(Zp))
            }
          }
          pp.length = 0
        }(Dp.multiComps), Dp.removals.length && function(pp) {
          for (var op = 0; op < pp.length; op++) {
            pp[op].flush()
          }
          pp.length = 0
        }(Dp.removals)
      }
      this.NZp = Tp, this._systems = zp, this._renderSystems = Op, this.oTp = function(op) {
        var Zp = gp++;
        return Array.isArray(op) && op.forEach((op => pp.YK(Zp, op))), Zp
      }, this.deleteEntity = function(op) {
        return Object.keys(Tp).forEach((pp => {
          Tp[pp].hash[op] && ap(op, pp)
        })), pp
      }, this.pTp = function(pp) {
        if (!pp) throw new Error("Missing component definition");
        var gp = pp.name;
        if (!gp) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof gp) throw new Error("Component name must be a string.");
        if ("" === gp) throw new Error("Component name must be a non-empty string.");
        if (Tp[gp]) throw new Error(`Component ${gp} already exists.`);
        var Dp = {};
        return Dp.name = gp, Dp.multi = !!pp.multi, Dp.order = isNaN(pp.order) ? 99 : pp.order, Dp.stateConstructor = pp.stateConstructor || null, Dp.state = pp.state || {}, Dp.Qy = pp.Qy || null, Dp.BX = pp.BX || null, Dp.system = pp.system || null, Dp.dJ = pp.dJ || null, op[gp] = Dp, Tp[gp] = new Zp, Tp[gp]._pendingMultiCleanup = !1, Tp[gp]._multiCleanupIDs = Dp.multi ? [] : null, Dp.system && (zp.push(gp), zp.sort(((pp, gp) => op[pp].order - op[gp].order))), Dp.dJ && (Op.push(gp), Op.sort(((pp, gp) => op[pp].order - op[gp].order))), gp
      }, this.overwriteComponent = function(pp, gp) {
        var Zp = op[pp];
        if (!Zp) throw new Error(`Unknown component: ${pp}`);
        if (!gp) throw new Error("Missing component definition");
        if (Zp.name !== gp.name) throw new Error("Overwriting component must use the same name property.");
        var Dp = {};
        Dp.name = pp, Dp.multi = !!gp.multi, Dp.order = isNaN(gp.order) ? 99 : gp.order, Dp.state = gp.state || {}, Dp.Qy = gp.Qy || null, Dp.BX = gp.BX || null, Dp.system = gp.system || null, Dp.dJ = gp.dJ || null, op[pp] = Dp, Tp[pp]._pendingMultiCleanup = !1, Tp[pp]._multiCleanupIDs = Dp.multi ? [] : null;
        var ap = zp.indexOf(pp);
        Dp.system && ap < 0 && zp.push(pp), !Dp.system && ap >= 0 && zp.splice(ap, 1), zp.sort(((pp, gp) => op[pp].order - op[gp].order));
        var Bp = Op.indexOf(pp);
        Dp.dJ && Bp < 0 && Op.push(pp), !Dp.dJ && Bp >= 0 && Op.splice(Bp, 1), Op.sort(((pp, gp) => op[pp].order - op[gp].order));
        var Ip = Dp.state;
        return this.ZTp(pp).forEach((pp => {
          for (var op in Ip) op in pp || (pp[op] = Ip[op]);
          Dp.Qy && Dp.Qy(pp.TTp, pp)
        })), pp
      }, this.deleteComponent = function(gp) {
        var Zp = Tp[gp];
        if (!Zp) throw new Error(`Unknown component: ${gp}`);
        Zp.flush(), Zp.list.forEach((pp => {
          pp && ap(pp.TTp || pp[0].TTp, gp)
        }));
        var Dp = zp.indexOf(gp),
          Bp = Op.indexOf(gp);
        return Dp > -1 && zp.splice(Dp, 1), Bp > -1 && Op.splice(Bp, 1), Tp[gp].dispose(), delete Tp[gp], delete op[gp], pp
      }, this.YK = function(pp, gp, Zp) {
        var zp, Op = op[gp],
          Dp = Tp[gp];
        if (!Dp) throw new Error(`Unknown component: ${gp}.`);
        if (Dp.hash[pp] && !Op.multi) throw new Error(`Entity ${pp} already has component: ${gp}.`);
        if (Op.stateConstructor) {
          if (!(zp = new Op.stateConstructor).hasOwnProperty("TTp")) throw new Error(`Component ${Op.name} stateConstructor type does not have property __id`);
          Object.assign(zp, Op.state, Zp)
        } else zp = {
          TTp: pp,
          ...Op.state,
          ...Zp
        };
        if (zp.TTp = pp, Op.multi) {
          var ap = Dp.hash[pp];
          ap || (ap = [], Dp.add(pp, ap)), ap.push(zp)
        } else Dp.add(pp, zp);
        return Op.Qy && Op.Qy(pp, zp), this
      }, this.zTp = function(pp, op) {
        var gp = Tp[op];
        if (!gp) throw new Error(`Unknown component: ${op}.`);
        return !!gp.hash[pp]
      }, this.gTp = function(op, gp) {
        if (!Tp[gp]) throw new Error(`Unknown component: ${gp}.`);
        return ap(op, gp), pp
      }, this.getState = function(pp, op) {
        var gp = Tp[op];
        if (!gp) throw new Error(`Unknown component: ${op}.`);
        return gp.hash[pp]
      }, this.ZTp = function(pp) {
        var op = Tp[pp];
        if (!op) throw new Error(`Unknown component: ${pp}.`);
        return lp(), op.list
      }, this.DTp = function(pp) {
        if (!Tp[pp]) throw new Error(`Unknown component: ${pp}.`);
        var op = Tp[pp].hash;
        return pp => op[pp]
      }, this.aTp = function(pp) {
        if (!Tp[pp]) throw new Error(`Unknown component: ${pp}.`);
        var op = Tp[pp].hash;
        return pp => !!op[pp]
      }, this.Ll = function(gp) {
        lp();
        for (var Zp = 0; Zp < zp.length; Zp++) {
          var Op = zp[Zp],
            Dp = op[Op],
            ap = Tp[Op];
          Dp.system(gp, ap.list), lp()
        }
        return pp
      }, this.render = function(gp) {
        lp();
        for (var Zp = 0; Zp < Op.length; Zp++) {
          var zp = Op[Zp],
            Dp = op[zp],
            ap = Tp[zp];
          Dp.dJ(gp, ap.list), lp()
        }
        return pp
      }, this.removeMultiComponent = function(gp, Zp, zp) {
        var Op = op[Zp],
          ap = Tp[Zp];
        if (!ap) throw new Error(`Unknown component: ${Zp}.`);
        if (!Op.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(pp, op, gp, Zp) {
          var Tp = gp.hash[pp];
          if (Tp) {
            var zp = Tp[Zp];
            zp && (Tp[Zp] = null, op.BX && op.BX(pp, zp), Dp.multiComps.push({
              entID: pp,
              data: gp
            }), Bp())
          }
        }(gp, Op, ap, zp), pp
      }
    };
    var Zp = gp(44259)
  },
  44259: pp => {
    function op(pp, op) {
      var gp = pp._map[op];
      if (delete pp.hash[op], delete pp._map[op], gp === pp.list.length - 1) pp.list.pop(), pp._idList.pop();
      else {
        var Zp = pp.list.pop();
        pp.list[gp] = Zp;
        var Tp = pp._idList.pop();
        pp._idList[gp] = Tp, pp._map[Tp] = gp
      }
    }
    pp.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(pp, op) {
        if ("number" === typeof this._map[pp]) {
          var gp = this._map[pp];
          this.hash[pp] = op, this.list[gp] = op, this._idList[gp] = pp
        } else this._map[pp] = this.list.length, this.hash[pp] = op, this.list.push(op), this._idList.push(pp)
      }
      remove(pp) {
        var op = this._map[pp];
        this.hash[pp] = null, this.list[op] = null, this._pendingRemovals.push(pp)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var pp = 0; pp < this._pendingRemovals.length; pp++) {
          var gp = this._pendingRemovals[pp];
          null === this.hash[gp] && op(this, gp)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  44199: pp => {
    pp.exports = function(pp) {
      for (var op = new Array(pp), gp = 0; gp < pp; ++gp) op[gp] = gp;
      return op
    }
  },
  44201: pp => {
    function op(pp) {
      return !!pp.constructor && "function" === typeof pp.constructor.isBuffer && pp.constructor.isBuffer(pp)
    }
    pp.exports = function(pp) {
      return null != pp && (op(pp) || function(pp) {
        return "function" === typeof pp.readFloatLE && "function" === typeof pp.slice && op(pp.slice(0, 0))
      }(pp) || !!pp._isBuffer)
    }
  },
  44411: (pp, op, gp) => {
    pp = gp.nmd(pp);
    var Zp = "__lodash_hash_undefined__",
      Tp = 9007199254740991,
      zp = "[object Arguments]",
      Op = "[object Boolean]",
      Dp = "[object Date]",
      ap = "[object Function]",
      Bp = "[object GeneratorFunction]",
      Ip = "[object Map]",
      lp = "[object Number]",
      bp = "[object Object]",
      jp = "[object Promise]",
      qp = "[object RegExp]",
      Cp = "[object Set]",
      ip = "[object String]",
      Up = "[object Symbol]",
      rp = "[object WeakMap]",
      dp = "[object ArrayBuffer]",
      Vp = "[object DataView]",
      vp = "[object Float32Array]",
      Sp = "[object Float64Array]",
      Rp = "[object Int8Array]",
      Fp = "[object Int16Array]",
      Ap = "[object Int32Array]",
      yp = "[object Uint8Array]",
      sp = "[object Uint8ClampedArray]",
      Jp = "[object Uint16Array]",
      Lp = "[object Uint32Array]",
      kp = /\w*$/,
      Mp = /^\[object .+?Constructor\]$/,
      np = /^(?:0|[1-9]\d*)$/,
      Xp = {};
    Xp[zp] = Xp["[object Array]"] = Xp[dp] = Xp[Vp] = Xp[Op] = Xp[Dp] = Xp[vp] = Xp[Sp] = Xp[Rp] = Xp[Fp] = Xp[Ap] = Xp[Ip] = Xp[lp] = Xp[bp] = Xp[qp] = Xp[Cp] = Xp[ip] = Xp[Up] = Xp[yp] = Xp[sp] = Xp[Jp] = Xp[Lp] = !0, Xp["[object Error]"] = Xp[ap] = Xp[rp] = !1;
    var mp = "object" == typeof gp.g && gp.g && gp.g.Object === Object && gp.g,
      Wp = "object" == typeof self && self && self.Object === Object && self,
      cp = mp || Wp || Function("return this")(),
      Gp = op && !op.nodeType && op,
      wp = Gp && pp && !pp.nodeType && pp,
      Pp = wp && wp.exports === Gp;

    function Hp(pp, op) {
      return pp.set(op[0], op[1]), pp
    }

    function Yp(pp, op) {
      return pp.add(op), pp
    }

    function xp(pp, op, gp, Zp) {
      var Tp = -1,
        zp = pp ? pp.length : 0;
      for (Zp && zp && (gp = pp[++Tp]); ++Tp < zp;) gp = op(gp, pp[Tp], Tp, pp);
      return gp
    }

    function Qp(pp) {
      var op = !1;
      if (null != pp && "function" != typeof pp.toString) try {
        op = !!(pp + "")
      } catch (gp) {}
      return op
    }

    function Ep(pp) {
      var op = -1,
        gp = Array(pp.size);
      return pp.forEach((function(pp, Zp) {
        gp[++op] = [Zp, pp]
      })), gp
    }

    function hp(pp, op) {
      return function(gp) {
        return pp(op(gp))
      }
    }

    function tp(pp) {
      var op = -1,
        gp = Array(pp.size);
      return pp.forEach((function(pp) {
        gp[++op] = pp
      })), gp
    }
    var ep = Array.prototype,
      fp = Function.prototype,
      Kp = Object.prototype,
      Np = cp["__core-js_shared__"],
      po = function() {
        var pp = /[^.]+$/.exec(Np && Np.keys && Np.keys.IE_PROTO || "");
        return pp ? "Symbol(src)_1." + pp : ""
      }(),
      oo = fp.toString,
      go = Kp.hasOwnProperty,
      Zo = Kp.toString,
      To = RegExp("^" + oo.call(go).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      zo = Pp ? cp.Tl : void 0,
      Oo = cp.Symbol,
      Do = cp.Uint8Array,
      ao = hp(Object.getPrototypeOf, Object),
      Bo = Object.create,
      Io = Kp.propertyIsEnumerable,
      bo = ep.splice,
      jo = Object.getOwnPropertySymbols,
      qo = zo ? zo.isBuffer : void 0,
      Co = hp(Object.keys, Object),
      io = Yo(cp, "DataView"),
      Uo = Yo(cp, "Map"),
      ro = Yo(cp, "Promise"),
      Vo = Yo(cp, "Set"),
      vo = Yo(cp, "WeakMap"),
      So = Yo(Object, "create"),
      Ro = to(io),
      Fo = to(Uo),
      Ao = to(ro),
      yo = to(Vo),
      so = to(vo),
      Jo = Oo ? Oo.prototype : void 0,
      Lo = Jo ? Jo.valueOf : void 0;

    function ko(pp) {
      var op = -1,
        gp = pp ? pp.length : 0;
      for (this.clear(); ++op < gp;) {
        var Zp = pp[op];
        this.set(Zp[0], Zp[1])
      }
    }

    function Mo(pp) {
      var op = -1,
        gp = pp ? pp.length : 0;
      for (this.clear(); ++op < gp;) {
        var Zp = pp[op];
        this.set(Zp[0], Zp[1])
      }
    }

    function no(pp) {
      var op = -1,
        gp = pp ? pp.length : 0;
      for (this.clear(); ++op < gp;) {
        var Zp = pp[op];
        this.set(Zp[0], Zp[1])
      }
    }

    function Xo(pp) {
      this.__data__ = new Mo(pp)
    }

    function mo(pp, op) {
      var gp = fo(pp) || function(pp) {
          return function(pp) {
            return function(pp) {
              return !!pp && "object" == typeof pp
            }(pp) && Ko(pp)
          }(pp) && go.call(pp, "callee") && (!Io.call(pp, "callee") || Zo.call(pp) == zp)
        }(pp) ? function(pp, op) {
          for (var gp = -1, Zp = Array(pp); ++gp < pp;) Zp[gp] = op(gp);
          return Zp
        }(pp.length, String) : [],
        Zp = gp.length,
        Tp = !!Zp;
      for (var Op in pp) !op && !go.call(pp, Op) || Tp && ("length" == Op || Eo(Op, Zp)) || gp.push(Op);
      return gp
    }

    function Wo(pp, op, gp) {
      var Zp = pp[op];
      go.call(pp, op) && eo(Zp, gp) && (void 0 !== gp || op in pp) || (pp[op] = gp)
    }

    function co(pp, op) {
      for (var gp = pp.length; gp--;)
        if (eo(pp[gp][0], op)) return gp;
      return -1
    }

    function Go(pp, op, gp, Zp, Tp, jp, rp) {
      var Mp;
      if (Zp && (Mp = jp ? Zp(pp, Tp, jp, rp) : Zp(pp)), void 0 !== Mp) return Mp;
      if (!og(pp)) return pp;
      var np = fo(pp);
      if (np) {
        if (Mp = function(pp) {
            var op = pp.length,
              gp = pp.constructor(op);
            op && "string" == typeof pp[0] && go.call(pp, "index") && (gp.index = pp.index, gp.input = pp.input);
            return gp
          }(pp), !op) return function(pp, op) {
          var gp = -1,
            Zp = pp.length;
          op || (op = Array(Zp));
          for (; ++gp < Zp;) op[gp] = pp[gp];
          return op
        }(pp, Mp)
      } else {
        var mp = Qo(pp),
          Wp = mp == ap || mp == Bp;
        if (No(pp)) return function(pp, op) {
          if (op) return pp.slice();
          var gp = new pp.constructor(pp.length);
          return pp.copy(gp), gp
        }(pp, op);
        if (mp == bp || mp == zp || Wp && !jp) {
          if (Qp(pp)) return jp ? pp : {};
          if (Mp = function(pp) {
              return "function" != typeof pp.constructor || ho(pp) ? {} : (op = ao(pp), og(op) ? Bo(op) : {});
              var op
            }(Wp ? {} : pp), !op) return function(pp, op) {
            return Ho(pp, xo(pp), op)
          }(pp, function(pp, op) {
            return pp && Ho(op, gg(op), pp)
          }(Mp, pp))
        } else {
          if (!Xp[mp]) return jp ? pp : {};
          Mp = function(pp, op, gp, Zp) {
            var Tp = pp.constructor;
            switch (op) {
              case dp:
                return Po(pp);
              case Op:
              case Dp:
                return new Tp(+pp);
              case Vp:
                return function(pp, op) {
                  var gp = op ? Po(pp.buffer) : pp.buffer;
                  return new pp.constructor(gp, pp.byteOffset, pp.byteLength)
                }(pp, Zp);
              case vp:
              case Sp:
              case Rp:
              case Fp:
              case Ap:
              case yp:
              case sp:
              case Jp:
              case Lp:
                return function(pp, op) {
                  var gp = op ? Po(pp.buffer) : pp.buffer;
                  return new pp.constructor(gp, pp.byteOffset, pp.length)
                }(pp, Zp);
              case Ip:
                return function(pp, op, gp) {
                  var Zp = op ? gp(Ep(pp), !0) : Ep(pp);
                  return xp(Zp, Hp, new pp.constructor)
                }(pp, Zp, gp);
              case lp:
              case ip:
                return new Tp(pp);
              case qp:
                return function(pp) {
                  var op = new pp.constructor(pp.source, kp.exec(pp));
                  return op.lastIndex = pp.lastIndex, op
                }(pp);
              case Cp:
                return function(pp, op, gp) {
                  var Zp = op ? gp(tp(pp), !0) : tp(pp);
                  return xp(Zp, Yp, new pp.constructor)
                }(pp, Zp, gp);
              case Up:
                return zp = pp, Lo ? Object(Lo.call(zp)) : {}
            }
            var zp
          }(pp, mp, Go, op)
        }
      }
      rp || (rp = new Xo);
      var cp = rp.get(pp);
      if (cp) return cp;
      if (rp.set(pp, Mp), !np) var Gp = gp ? function(pp) {
        return function(pp, op, gp) {
          var Zp = op(pp);
          return fo(pp) ? Zp : function(pp, op) {
            for (var gp = -1, Zp = op.length, Tp = pp.length; ++gp < Zp;) pp[Tp + gp] = op[gp];
            return pp
          }(Zp, gp(pp))
        }(pp, gg, xo)
      }(pp) : gg(pp);
      return function(pp, op) {
        for (var gp = -1, Zp = pp ? pp.length : 0; ++gp < Zp && !1 !== op(pp[gp], gp, pp););
      }(Gp || pp, (function(Tp, zp) {
        Gp && (Tp = pp[zp = Tp]), Wo(Mp, zp, Go(Tp, op, gp, Zp, zp, pp, rp))
      })), Mp
    }

    function wo(pp) {
      return !(!og(pp) || (op = pp, po && po in op)) && (pg(pp) || Qp(pp) ? To : Mp).test(to(pp));
      var op
    }

    function Po(pp) {
      var op = new pp.constructor(pp.byteLength);
      return new Do(op).set(new Do(pp)), op
    }

    function Ho(pp, op, gp, Zp) {
      gp || (gp = {});
      for (var Tp = -1, zp = op.length; ++Tp < zp;) {
        var Op = op[Tp],
          Dp = Zp ? Zp(gp[Op], pp[Op], Op, gp, pp) : void 0;
        Wo(gp, Op, void 0 === Dp ? pp[Op] : Dp)
      }
      return gp
    }

    function uo(pp, op) {
      var gp = pp.__data__;
      return function(pp) {
        var op = typeof pp;
        return "string" == op || "number" == op || "symbol" == op || "boolean" == op ? "__proto__" !== pp : null === pp
      }(op) ? gp["string" == typeof op ? "string" : "hash"] : gp.map
    }

    function Yo(pp, op) {
      var gp = function(pp, op) {
        return null == pp ? void 0 : pp[op]
      }(pp, op);
      return wo(gp) ? gp : void 0
    }
    ko.prototype.clear = function() {
      this.__data__ = So ? So(null) : {}
    }, ko.prototype.delete = function(pp) {
      return this.has(pp) && delete this.__data__[pp]
    }, ko.prototype.get = function(pp) {
      var op = this.__data__;
      if (So) {
        var gp = op[pp];
        return gp === Zp ? void 0 : gp
      }
      return go.call(op, pp) ? op[pp] : void 0
    }, ko.prototype.has = function(pp) {
      var op = this.__data__;
      return So ? void 0 !== op[pp] : go.call(op, pp)
    }, ko.prototype.set = function(pp, op) {
      return this.__data__[pp] = So && void 0 === op ? Zp : op, this
    }, Mo.prototype.clear = function() {
      this.__data__ = []
    }, Mo.prototype.delete = function(pp) {
      var op = this.__data__,
        gp = co(op, pp);
      return !(gp < 0) && (gp == op.length - 1 ? op.pop() : bo.call(op, gp, 1), !0)
    }, Mo.prototype.get = function(pp) {
      var op = this.__data__,
        gp = co(op, pp);
      return gp < 0 ? void 0 : op[gp][1]
    }, Mo.prototype.has = function(pp) {
      return co(this.__data__, pp) > -1
    }, Mo.prototype.set = function(pp, op) {
      var gp = this.__data__,
        Zp = co(gp, pp);
      return Zp < 0 ? gp.push([pp, op]) : gp[Zp][1] = op, this
    }, no.prototype.clear = function() {
      this.__data__ = {
        hash: new ko,
        map: new(Uo || Mo),
        string: new ko
      }
    }, no.prototype.delete = function(pp) {
      return uo(this, pp).delete(pp)
    }, no.prototype.get = function(pp) {
      return uo(this, pp).get(pp)
    }, no.prototype.has = function(pp) {
      return uo(this, pp).has(pp)
    }, no.prototype.set = function(pp, op) {
      return uo(this, pp).set(pp, op), this
    }, Xo.prototype.clear = function() {
      this.__data__ = new Mo
    }, Xo.prototype.delete = function(pp) {
      return this.__data__.delete(pp)
    }, Xo.prototype.get = function(pp) {
      return this.__data__.get(pp)
    }, Xo.prototype.has = function(pp) {
      return this.__data__.has(pp)
    }, Xo.prototype.set = function(pp, op) {
      var gp = this.__data__;
      if (gp instanceof Mo) {
        var Zp = gp.__data__;
        if (!Uo || Zp.length < 199) return Zp.push([pp, op]), this;
        gp = this.__data__ = new no(Zp)
      }
      return gp.set(pp, op), this
    };
    var xo = jo ? hp(jo, Object) : function() {
        return []
      },
      Qo = function(pp) {
        return Zo.call(pp)
      };

    function Eo(pp, op) {
      return !!(op = null == op ? Tp : op) && ("number" == typeof pp || np.test(pp)) && pp > -1 && pp % 1 == 0 && pp < op
    }

    function ho(pp) {
      var op = pp && pp.constructor;
      return pp === ("function" == typeof op && op.prototype || Kp)
    }

    function to(pp) {
      if (null != pp) {
        try {
          return oo.call(pp)
        } catch (op) {}
        try {
          return pp + ""
        } catch (op) {}
      }
      return ""
    }

    function eo(pp, op) {
      return pp === op || pp !== pp && op !== op
    }(io && Qo(new io(new ArrayBuffer(1))) != Vp || Uo && Qo(new Uo) != Ip || ro && Qo(ro.resolve()) != jp || Vo && Qo(new Vo) != Cp || vo && Qo(new vo) != rp) && (Qo = function(pp) {
      var op = Zo.call(pp),
        gp = op == bp ? pp.constructor : void 0,
        Zp = gp ? to(gp) : void 0;
      if (Zp) switch (Zp) {
        case Ro:
          return Vp;
        case Fo:
          return Ip;
        case Ao:
          return jp;
        case yo:
          return Cp;
        case so:
          return rp
      }
      return op
    });
    var fo = Array.isArray;

    function Ko(pp) {
      return null != pp && function(pp) {
        return "number" == typeof pp && pp > -1 && pp % 1 == 0 && pp <= Tp
      }(pp.length) && !pg(pp)
    }
    var No = qo || function() {
      return !1
    };

    function pg(pp) {
      var op = og(pp) ? Zo.call(pp) : "";
      return op == ap || op == Bp
    }

    function og(pp) {
      var op = typeof pp;
      return !!pp && ("object" == op || "function" == op)
    }

    function gg(pp) {
      return Ko(pp) ? mo(pp) : function(pp) {
        if (!ho(pp)) return Co(pp);
        var op = [];
        for (var gp in Object(pp)) go.call(pp, gp) && "constructor" != gp && op.push(gp);
        return op
      }(pp)
    }
    pp.exports = function(pp) {
      return Go(pp, !0, !0)
    }
  },
  44190: (pp, op, gp) => {
    var Zp = gp(44199),
      Tp = gp(44201),
      zp = "undefined" !== typeof Float64Array;

    function Op(pp, op) {
      return pp[0] - op[0]
    }

    function Dp() {
      var pp, op = this.stride,
        gp = new Array(op.length);
      for (pp = 0; pp < gp.length; ++pp) gp[pp] = [Math.abs(op[pp]), pp];
      gp.sort(Op);
      var Zp = new Array(gp.length);
      for (pp = 0; pp < Zp.length; ++pp) Zp[pp] = gp[pp][1];
      return Zp
    }

    function ap(pp, op) {
      var gp = ["View", op, "d", pp].join("");
      op < 0 && (gp = "View_Nil" + pp);
      var Tp = "generic" === pp;
      if (-1 === op) {
        var zp = "function " + gp + "(a){this.data=a;};var proto=" + gp + ".prototype;proto.dtype='" + pp + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + gp + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + gp + "(a){return new " + gp + "(a);}";
        return new Function(zp)()
      }
      if (0 === op) {
        zp = "function " + gp + "(a,d) {this.data = a;this.offset = d};var proto=" + gp + ".prototype;proto.dtype='" + pp + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + gp + "_copy() {return new " + gp + "(this.data,this.offset)};proto.pick=function " + gp + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + gp + "_get(){return " + (Tp ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + gp + "_set(v){return " + (Tp ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + gp + "(a,b,c,d){return new " + gp + "(a,d)}";
        return new Function("TrivialArray", zp)(Bp[pp][0])
      }
      zp = ["'use strict'"];
      var Op = Zp(op),
        ap = Op.map((function(pp) {
          return "i" + pp
        })),
        Ip = "this.offset+" + Op.map((function(pp) {
          return "this.stride[" + pp + "]*i" + pp
        })).join("+"),
        lp = Op.map((function(pp) {
          return "b" + pp
        })).join(","),
        bp = Op.map((function(pp) {
          return "c" + pp
        })).join(",");
      zp.push("function " + gp + "(a," + lp + "," + bp + ",d){this.data=a", "this.shape=[" + lp + "]", "this.stride=[" + bp + "]", "this.offset=d|0}", "var proto=" + gp + ".prototype", "proto.dtype='" + pp + "'", "proto.dimension=" + op), zp.push("Object.defineProperty(proto,'size',{get:function " + gp + "_size(){return " + Op.map((function(pp) {
        return "this.shape[" + pp + "]"
      })).join("*"), "}})"), 1 === op ? zp.push("proto.order=[0]") : (zp.push("Object.defineProperty(proto,'order',{get:"), op < 4 ? (zp.push("function " + gp + "_order(){"), 2 === op ? zp.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === op && zp.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : zp.push("ORDER})")), zp.push("proto.set=function " + gp + "_set(" + ap.join(",") + ",v){"), Tp ? zp.push("return this.data.set(" + Ip + ",v)}") : zp.push("return this.data[" + Ip + "]=v}"), zp.push("proto.get=function " + gp + "_get(" + ap.join(",") + "){"), Tp ? zp.push("return this.data.get(" + Ip + ")}") : zp.push("return this.data[" + Ip + "]}"), zp.push("proto.index=function " + gp + "_index(", ap.join(), "){return " + Ip + "}"), zp.push("proto.hi=function " + gp + "_hi(" + ap.join(",") + "){return new " + gp + "(this.data," + Op.map((function(pp) {
        return ["(typeof i", pp, "!=='number'||i", pp, "<0)?this.shape[", pp, "]:i", pp, "|0"].join("")
      })).join(",") + "," + Op.map((function(pp) {
        return "this.stride[" + pp + "]"
      })).join(",") + ",this.offset)}");
      var jp = Op.map((function(pp) {
          return "a" + pp + "=this.shape[" + pp + "]"
        })),
        qp = Op.map((function(pp) {
          return "c" + pp + "=this.stride[" + pp + "]"
        }));
      zp.push("proto.lo=function " + gp + "_lo(" + ap.join(",") + "){var b=this.offset,d=0," + jp.join(",") + "," + qp.join(","));
      for (var Cp = 0; Cp < op; ++Cp) zp.push("if(typeof i" + Cp + "==='number'&&i" + Cp + ">=0){d=i" + Cp + "|0;b+=c" + Cp + "*d;a" + Cp + "-=d}");
      zp.push("return new " + gp + "(this.data," + Op.map((function(pp) {
        return "a" + pp
      })).join(",") + "," + Op.map((function(pp) {
        return "c" + pp
      })).join(",") + ",b)}"), zp.push("proto.step=function " + gp + "_step(" + ap.join(",") + "){var " + Op.map((function(pp) {
        return "a" + pp + "=this.shape[" + pp + "]"
      })).join(",") + "," + Op.map((function(pp) {
        return "b" + pp + "=this.stride[" + pp + "]"
      })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
      for (Cp = 0; Cp < op; ++Cp) zp.push("if(typeof i" + Cp + "==='number'){d=i" + Cp + "|0;if(d<0){c+=b" + Cp + "*(a" + Cp + "-1);a" + Cp + "=ceil(-a" + Cp + "/d)}else{a" + Cp + "=ceil(a" + Cp + "/d)}b" + Cp + "*=d}");
      zp.push("return new " + gp + "(this.data," + Op.map((function(pp) {
        return "a" + pp
      })).join(",") + "," + Op.map((function(pp) {
        return "b" + pp
      })).join(",") + ",c)}");
      var ip = new Array(op),
        Up = new Array(op);
      for (Cp = 0; Cp < op; ++Cp) ip[Cp] = "a[i" + Cp + "]", Up[Cp] = "b[i" + Cp + "]";
      zp.push("proto.transpose=function " + gp + "_transpose(" + ap + "){" + ap.map((function(pp, op) {
        return pp + "=(" + pp + "===undefined?" + op + ":" + pp + "|0)"
      })).join(";"), "var a=this.shape,b=this.stride;return new " + gp + "(this.data," + ip.join(",") + "," + Up.join(",") + ",this.offset)}"), zp.push("proto.pick=function " + gp + "_pick(" + ap + "){var a=[],b=[],c=this.offset");
      for (Cp = 0; Cp < op; ++Cp) zp.push("if(typeof i" + Cp + "==='number'&&i" + Cp + ">=0){c=(c+this.stride[" + Cp + "]*i" + Cp + ")|0}else{a.push(this.shape[" + Cp + "]);b.push(this.stride[" + Cp + "])}");
      return zp.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), zp.push("return function construct_" + gp + "(data,shape,stride,offset){return new " + gp + "(data," + Op.map((function(pp) {
        return "shape[" + pp + "]"
      })).join(",") + "," + Op.map((function(pp) {
        return "stride[" + pp + "]"
      })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", zp.join("\n"))(Bp[pp], Dp)
    }
    var Bp = {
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
    pp.exports = function(pp, op, gp, Zp) {
      if (void 0 === pp) return (0, Bp.array[0])([]);
      "number" === typeof pp && (pp = [pp]), void 0 === op && (op = [pp.length]);
      var Op = op.length;
      if (void 0 === gp) {
        gp = new Array(Op);
        for (var Dp = Op - 1, Ip = 1; Dp >= 0; --Dp) gp[Dp] = Ip, Ip *= op[Dp]
      }
      if (void 0 === Zp) {
        Zp = 0;
        for (Dp = 0; Dp < Op; ++Dp) gp[Dp] < 0 && (Zp -= (op[Dp] - 1) * gp[Dp])
      }
      for (var lp = function(pp) {
          if (Tp(pp)) return "buffer";
          if (zp) switch (Object.prototype.toString.call(pp)) {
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
          return Array.isArray(pp) ? "array" : "generic"
        }(pp), bp = Bp[lp]; bp.length <= Op + 1;) bp.push(ap(lp, bp.length - 1));
      return (0, bp[Op + 1])(pp, op, gp, Zp)
    }
  },
  44446: pp => {
    function op(pp, op, gp) {
      for (var Zp = pp.length, Tp = -1 / 0, zp = 1 / 0, Op = 0; Op < Zp; Op++) {
        var Dp = (gp[0][Op] - pp[Op]) / op[Op],
          ap = (gp[1][Op] - pp[Op]) / op[Op];
        if (Dp > ap) {
          var Bp = Dp;
          Dp = ap, ap = Bp
        }
        if (ap < Tp || Dp > zp) return 1 / 0;
        Dp > Tp && (Tp = Dp), ap < zp && (zp = ap)
      }
      return Tp > zp ? 1 / 0 : Tp
    }
    pp.exports = function(pp, gp, Zp, Tp) {
      var zp = op(gp, Zp, Tp);
      if (zp === 1 / 0) pp = null;
      else {
        pp = pp || [];
        for (var Op = 0; Op < gp.length; Op++) pp[Op] = gp[Op] + Zp[Op] * zp
      }
      return pp
    }, pp.exports.distance = op
  },
  42114: (pp, op, gp) => {
    var Zp = gp(42116);

    function Tp(pp) {
      for (var op, gp, Tp = 0, zp = pp.length, Op = 0; Op < pp.length;) {
        for (op = pp[Op], gp = 0; Op < zp && pp[Op] === op;) ++Op, ++gp;
        Tp += Zp.log2(gp) / 7 | 0, Tp += Zp.log2(op >>> 0) / 7 | 0, Tp += 2
      }
      return Tp
    }
    op.size = Tp, op.encode = function(pp, op) {
      op || (op = new Uint8Array(Tp(pp)));
      for (var gp, Zp, zp = 0, Op = op.length, Dp = 0; Dp < pp.length;) {
        for (gp = pp[Dp], Zp = 0; Dp < pp.length && pp[Dp] === gp;) ++Dp, ++Zp;
        for (; zp < Op && Zp >= 128;) op[zp++] = 128 + (127 & Zp), Zp >>>= 7;
        if (zp >= Op) throw new Error("RLE buffer overflow");
        for (op[zp++] = Zp, gp >>>= 0; zp < Op && gp >= 128;) op[zp++] = 128 + (127 & gp), gp >>>= 7;
        if (zp >= Op) throw new Error("RLE buffer overflow");
        op[zp++] = gp
      }
      return op
    }, op.decode = function(pp, op) {
      for (var gp, Zp, Tp, zp, Op = op.length, Dp = pp.length, ap = 0, Bp = 0; Bp < Dp;) {
        for (gp = 0, Zp = 0; Bp < Dp && pp[Bp] >= 128;) gp += (127 & pp[Bp++]) << Zp, Zp += 7;
        if (gp += pp[Bp++] << Zp, Bp >= Dp) throw new Error("RLE buffer underrun");
        if (ap + gp > Op) throw new Error("Chunk buffer overflow");
        for (Tp = 0, Zp = 0; Bp < Dp && pp[Bp] >= 128;) Tp += (127 & pp[Bp++]) << Zp, Zp += 7;
        if (Bp >= Dp) throw new Error("RLE buffer underrun");
        for (Tp += pp[Bp++] << Zp, zp = 0; zp < gp; ++zp) op[ap++] = Tp
      }
      return op
    }
  },
  42116: (pp, op) => {
    function gp(pp) {
      var op = 32;
      return (pp &= -pp) && op--, 65535 & pp && (op -= 16), 16711935 & pp && (op -= 8), 252645135 & pp && (op -= 4), 858993459 & pp && (op -= 2), 1431655765 & pp && (op -= 1), op
    }
    op.INT_BITS = 32, op.INT_MAX = 2147483647, op.INT_MIN = -1 << 31, op.sign = function(pp) {
      return (pp > 0) - (pp < 0)
    }, op.abs = function(pp) {
      var op = pp >> 31;
      return (pp ^ op) - op
    }, op.min = function(pp, op) {
      return op ^ (pp ^ op) & -(pp < op)
    }, op.max = function(pp, op) {
      return pp ^ (pp ^ op) & -(pp < op)
    }, op.isPow2 = function(pp) {
      return !(pp & pp - 1) && !!pp
    }, op.log2 = function(pp) {
      var op, gp;
      return op = (pp > 65535) << 4, op |= gp = ((pp >>>= op) > 255) << 3, op |= gp = ((pp >>>= gp) > 15) << 2, (op |= gp = ((pp >>>= gp) > 3) << 1) | (pp >>>= gp) >> 1
    }, op.log10 = function(pp) {
      return pp >= 1e9 ? 9 : pp >= 1e8 ? 8 : pp >= 1e7 ? 7 : pp >= 1e6 ? 6 : pp >= 1e5 ? 5 : pp >= 1e4 ? 4 : pp >= 1e3 ? 3 : pp >= 100 ? 2 : pp >= 10 ? 1 : 0
    }, op.popCount = function(pp) {
      return 16843009 * ((pp = (858993459 & (pp -= pp >>> 1 & 1431655765)) + (pp >>> 2 & 858993459)) + (pp >>> 4) & 252645135) >>> 24
    }, op.countTrailingZeros = gp, op.nextPow2 = function(pp) {
      return pp += 0 === pp, --pp, pp |= pp >>> 1, pp |= pp >>> 2, pp |= pp >>> 4, pp |= pp >>> 8, (pp |= pp >>> 16) + 1
    }, op.prevPow2 = function(pp) {
      return pp |= pp >>> 1, pp |= pp >>> 2, pp |= pp >>> 4, pp |= pp >>> 8, (pp |= pp >>> 16) - (pp >>> 1)
    }, op.parity = function(pp) {
      return pp ^= pp >>> 16, pp ^= pp >>> 8, pp ^= pp >>> 4, 27030 >>> (pp &= 15) & 1
    };
    var Zp = new Array(256);
    ! function(pp) {
      for (var op = 0; op < 256; ++op) {
        var gp = op,
          Zp = op,
          Tp = 7;
        for (gp >>>= 1; gp; gp >>>= 1) Zp <<= 1, Zp |= 1 & gp, --Tp;
        pp[op] = Zp << Tp & 255
      }
    }(Zp), op.reverse = function(pp) {
      return Zp[255 & pp] << 24 | Zp[pp >>> 8 & 255] << 16 | Zp[pp >>> 16 & 255] << 8 | Zp[pp >>> 24 & 255]
    }, op.interleave2 = function(pp, op) {
      return (pp = 1431655765 & ((pp = 858993459 & ((pp = 252645135 & ((pp = 16711935 & ((pp &= 65535) | pp << 8)) | pp << 4)) | pp << 2)) | pp << 1)) | (op = 1431655765 & ((op = 858993459 & ((op = 252645135 & ((op = 16711935 & ((op &= 65535) | op << 8)) | op << 4)) | op << 2)) | op << 1)) << 1
    }, op.deinterleave2 = function(pp, op) {
      return (pp = 65535 & ((pp = 16711935 & ((pp = 252645135 & ((pp = 858993459 & ((pp = pp >>> op & 1431655765) | pp >>> 1)) | pp >>> 2)) | pp >>> 4)) | pp >>> 16)) << 16 >> 16
    }, op.interleave3 = function(pp, op, gp) {
      return pp = 1227133513 & ((pp = 3272356035 & ((pp = 251719695 & ((pp = 4278190335 & ((pp &= 1023) | pp << 16)) | pp << 8)) | pp << 4)) | pp << 2), (pp |= (op = 1227133513 & ((op = 3272356035 & ((op = 251719695 & ((op = 4278190335 & ((op &= 1023) | op << 16)) | op << 8)) | op << 4)) | op << 2)) << 1) | (gp = 1227133513 & ((gp = 3272356035 & ((gp = 251719695 & ((gp = 4278190335 & ((gp &= 1023) | gp << 16)) | gp << 8)) | gp << 4)) | gp << 2)) << 2
    }, op.deinterleave3 = function(pp, op) {
      return (pp = 1023 & ((pp = 4278190335 & ((pp = 251719695 & ((pp = 3272356035 & ((pp = pp >>> op & 1227133513) | pp >>> 2)) | pp >>> 4)) | pp >>> 8)) | pp >>> 16)) << 22 >> 22
    }, op.nextCombination = function(pp) {
      var op = pp | pp - 1;
      return op + 1 | (~op & -~op) - 1 >>> gp(pp) + 1
    }
  },
  43557: (pp, op, gp) => {
    gp.d(op, {
      c: () => Cp,
      g: () => bp,
      j: () => jp,
      n: () => ap,
      o: () => lp,
      s: () => Ip,
      v: () => Bp
    });
    var Zp = gp(42311),
      Tp = gp(42390),
      zp = gp(42337);
    class Op {
      constructor(pp, op, gp) {
        this.name = pp, this.from = op, this.to = gp
      }
      clone() {
        return new Op(this.name, this.from, this.to)
      }
    }
    var Dp = gp(42376);
    const ap = Object.freeze(new Zp.d(0, 0, 0, 0)),
      Bp = Object.freeze(Zp.r.Zero()),
      Ip = Object.freeze(Zp.n.Zero()),
      lp = Object.freeze(Dp.b.Zero()),
      bp = Object.freeze(Tp.b.Black()),
      jp = Object.freeze(new Tp.c(0, 0, 0, 0)),
      qp = {
        key: 0,
        repeatCount: 0,
        fz: 2
      };
    class Cp {
      static _PrepareAnimation(pp, op, gp, zp, Op, ap, Bp, Ip) {
        let lp;
        if (!isNaN(parseFloat(Op)) && isFinite(Op) ? lp = Cp.ANIMATIONTYPE_FLOAT : Op instanceof Zp.d ? lp = Cp.ANIMATIONTYPE_QUATERNION : Op instanceof Zp.r ? lp = Cp.ANIMATIONTYPE_VECTOR3 : Op instanceof Zp.n ? lp = Cp.ANIMATIONTYPE_VECTOR2 : Op instanceof Tp.b ? lp = Cp.ANIMATIONTYPE_COLOR3 : Op instanceof Tp.c ? lp = Cp.ANIMATIONTYPE_COLOR4 : Op instanceof Dp.b && (lp = Cp.ANIMATIONTYPE_SIZE), void 0 == lp) return null;
        const bp = new Cp(pp, op, gp, lp, Bp),
          jp = [{
            frame: 0,
            value: Op
          }, {
            frame: zp,
            value: ap
          }];
        return bp.setKeys(jp), void 0 !== Ip && bp.setEasingFunction(Ip), bp
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const pp of this._runtimeAnimations)
          if (!pp.isStopped()) return !0;
        return !1
      }
      constructor(pp, op, gp, Zp, Tp, zp) {
        this.name = pp, this.targetProperty = op, this.framePerSecond = gp, this.dataType = Zp, this.fz = Tp, this.enableBlending = zp, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = op.split("."), this.dataType = Zp, this.fz = void 0 === Tp ? Cp.ANIMATIONLOOPMODE_CYCLE : Tp, this.uniqueId = Cp._UniqueIdGenerator++
      }
      toString(pp) {
        let op = "Name: " + this.name + ", property: " + this.targetProperty;
        if (op += ", datatype: " + ["Float", "Gy", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], op += ", nKeys: " + (this._keys ? this._keys.length : "none"), op += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), pp) {
          op += ", Ranges: {";
          let pp = !0;
          for (const gp in this._ranges) pp || (op += ", "), pp = !1, op += gp;
          op += "}"
        }
        return op
      }
      addEvent(pp) {
        this._events.push(pp), this._events.sort(((pp, op) => pp.frame - op.frame))
      }
      removeEvents(pp) {
        for (let op = 0; op < this._events.length; op++) this._events[op].frame === pp && (this._events.splice(op, 1), op--)
      }
      getEvents() {
        return this._events
      }
      createRange(pp, op, gp) {
        this._ranges[pp] || (this._ranges[pp] = new Op(pp, op, gp))
      }
      deleteRange(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const gp = this._ranges[pp];
        if (gp) {
          if (op) {
            const pp = gp.from,
              op = gp.to;
            for (let gp = this._keys.length - 1; gp >= 0; gp--) this._keys[gp].frame >= pp && this._keys[gp].frame <= op && this._keys.splice(gp, 1)
          }
          this._ranges[pp] = null
        }
      }
      getRange(pp) {
        return this._ranges[pp]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let pp = 0;
        for (let op = 0, gp = this._keys.length; op < gp; op++) pp < this._keys[op].frame && (pp = this._keys[op].frame);
        return pp
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(pp) {
        this._easingFunction = pp
      }
      floatInterpolateFunction(pp, op, gp) {
        return (0, zp.k)(pp, op, gp)
      }
      floatInterpolateFunctionWithTangents(pp, op, gp, Zp, Tp) {
        return (0, zp.g)(pp, op, gp, Zp, Tp)
      }
      quaternionInterpolateFunction(pp, op, gp) {
        return Zp.d.Slerp(pp, op, gp)
      }
      quaternionInterpolateFunctionWithTangents(pp, op, gp, Tp, zp) {
        return Zp.d.Hermite(pp, op, gp, Tp, zp).normalize()
      }
      vector3InterpolateFunction(pp, op, gp) {
        return Zp.r.Lerp(pp, op, gp)
      }
      vector3InterpolateFunctionWithTangents(pp, op, gp, Tp, zp) {
        return Zp.r.Hermite(pp, op, gp, Tp, zp)
      }
      vector2InterpolateFunction(pp, op, gp) {
        return Zp.n.Lerp(pp, op, gp)
      }
      vector2InterpolateFunctionWithTangents(pp, op, gp, Tp, zp) {
        return Zp.n.Hermite(pp, op, gp, Tp, zp)
      }
      sizeInterpolateFunction(pp, op, gp) {
        return Dp.b.Lerp(pp, op, gp)
      }
      color3InterpolateFunction(pp, op, gp) {
        return Tp.b.Lerp(pp, op, gp)
      }
      color3InterpolateFunctionWithTangents(pp, op, gp, Zp, zp) {
        return Tp.b.Hermite(pp, op, gp, Zp, zp)
      }
      color4InterpolateFunction(pp, op, gp) {
        return Tp.c.Lerp(pp, op, gp)
      }
      color4InterpolateFunctionWithTangents(pp, op, gp, Zp, zp) {
        return Tp.c.Hermite(pp, op, gp, Zp, zp)
      }
      _getKeyValue(pp) {
        return "function" === typeof pp ? pp() : pp
      }
      evaluate(pp) {
        return qp.key = 0, this._interpolate(pp, qp)
      }
      _interpolate(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (op.fz === Cp.ANIMATIONLOOPMODE_CONSTANT && op.repeatCount > 0) return op.highLimitValue.clone ? op.highLimitValue.clone() : op.highLimitValue;
        const Zp = this._keys;
        let Tp;
        if (this._coreAnimation) Tp = this._coreAnimation._key;
        else {
          const zp = Zp.length;
          for (Tp = op.key; Tp >= 0 && pp < Zp[Tp].frame;) --Tp;
          for (; Tp + 1 <= zp - 1 && pp >= Zp[Tp + 1].frame;) ++Tp;
          if (op.key = Tp, Tp < 0) return gp ? void 0 : this._getKeyValue(Zp[0].value);
          if (Tp + 1 > zp - 1) return gp ? void 0 : this._getKeyValue(Zp[zp - 1].value);
          this._key = Tp
        }
        const zp = Zp[Tp],
          Op = Zp[Tp + 1];
        if (gp && (pp === zp.frame || pp === Op.frame)) return;
        const Dp = this._getKeyValue(zp.value),
          qp = this._getKeyValue(Op.value);
        if (1 === zp.interpolation) return Op.frame > pp ? Dp : qp;
        const ip = void 0 !== zp.outTangent && void 0 !== Op.inTangent,
          Up = Op.frame - zp.frame;
        let rp = (pp - zp.frame) / Up;
        const dp = zp.easingFunction || this.getEasingFunction();
        switch (dp && (rp = dp.ease(rp)), this.dataType) {
          case Cp.ANIMATIONTYPE_FLOAT: {
            const pp = ip ? this.floatInterpolateFunctionWithTangents(Dp, zp.outTangent * Up, qp, Op.inTangent * Up, rp) : this.floatInterpolateFunction(Dp, qp, rp);
            switch (op.fz) {
              case Cp.ANIMATIONLOOPMODE_CYCLE:
              case Cp.ANIMATIONLOOPMODE_CONSTANT:
              case Cp.ANIMATIONLOOPMODE_YOYO:
                return pp;
              case Cp.ANIMATIONLOOPMODE_RELATIVE:
              case Cp.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (op.offsetValue ?? 0) * op.repeatCount + pp
            }
            break
          }
          case Cp.ANIMATIONTYPE_QUATERNION: {
            const pp = ip ? this.quaternionInterpolateFunctionWithTangents(Dp, zp.outTangent.scale(Up), qp, Op.inTangent.scale(Up), rp) : this.quaternionInterpolateFunction(Dp, qp, rp);
            switch (op.fz) {
              case Cp.ANIMATIONLOOPMODE_CYCLE:
              case Cp.ANIMATIONLOOPMODE_CONSTANT:
              case Cp.ANIMATIONLOOPMODE_YOYO:
                return pp;
              case Cp.ANIMATIONLOOPMODE_RELATIVE:
              case Cp.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return pp.addInPlace((op.offsetValue || ap).scale(op.repeatCount))
            }
            return pp
          }
          case Cp.ANIMATIONTYPE_VECTOR3: {
            const pp = ip ? this.vector3InterpolateFunctionWithTangents(Dp, zp.outTangent.scale(Up), qp, Op.inTangent.scale(Up), rp) : this.vector3InterpolateFunction(Dp, qp, rp);
            switch (op.fz) {
              case Cp.ANIMATIONLOOPMODE_CYCLE:
              case Cp.ANIMATIONLOOPMODE_CONSTANT:
              case Cp.ANIMATIONLOOPMODE_YOYO:
                return pp;
              case Cp.ANIMATIONLOOPMODE_RELATIVE:
              case Cp.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return pp.add((op.offsetValue || Bp).scale(op.repeatCount))
            }
            break
          }
          case Cp.ANIMATIONTYPE_VECTOR2: {
            const pp = ip ? this.vector2InterpolateFunctionWithTangents(Dp, zp.outTangent.scale(Up), qp, Op.inTangent.scale(Up), rp) : this.vector2InterpolateFunction(Dp, qp, rp);
            switch (op.fz) {
              case Cp.ANIMATIONLOOPMODE_CYCLE:
              case Cp.ANIMATIONLOOPMODE_CONSTANT:
              case Cp.ANIMATIONLOOPMODE_YOYO:
                return pp;
              case Cp.ANIMATIONLOOPMODE_RELATIVE:
              case Cp.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return pp.add((op.offsetValue || Ip).scale(op.repeatCount))
            }
            break
          }
          case Cp.ANIMATIONTYPE_SIZE:
            switch (op.fz) {
              case Cp.ANIMATIONLOOPMODE_CYCLE:
              case Cp.ANIMATIONLOOPMODE_CONSTANT:
              case Cp.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(Dp, qp, rp);
              case Cp.ANIMATIONLOOPMODE_RELATIVE:
              case Cp.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(Dp, qp, rp).add((op.offsetValue || lp).scale(op.repeatCount))
            }
            break;
          case Cp.ANIMATIONTYPE_COLOR3: {
            const pp = ip ? this.color3InterpolateFunctionWithTangents(Dp, zp.outTangent.scale(Up), qp, Op.inTangent.scale(Up), rp) : this.color3InterpolateFunction(Dp, qp, rp);
            switch (op.fz) {
              case Cp.ANIMATIONLOOPMODE_CYCLE:
              case Cp.ANIMATIONLOOPMODE_CONSTANT:
              case Cp.ANIMATIONLOOPMODE_YOYO:
                return pp;
              case Cp.ANIMATIONLOOPMODE_RELATIVE:
              case Cp.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return pp.add((op.offsetValue || bp).scale(op.repeatCount))
            }
            break
          }
          case Cp.ANIMATIONTYPE_COLOR4: {
            const pp = ip ? this.color4InterpolateFunctionWithTangents(Dp, zp.outTangent.scale(Up), qp, Op.inTangent.scale(Up), rp) : this.color4InterpolateFunction(Dp, qp, rp);
            switch (op.fz) {
              case Cp.ANIMATIONLOOPMODE_CYCLE:
              case Cp.ANIMATIONLOOPMODE_CONSTANT:
              case Cp.ANIMATIONLOOPMODE_YOYO:
                return pp;
              case Cp.ANIMATIONLOOPMODE_RELATIVE:
              case Cp.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return pp.add((op.offsetValue || jp).scale(op.repeatCount))
            }
            break
          }
          case Cp.ANIMATIONTYPE_MATRIX:
            switch (op.fz) {
              case Cp.ANIMATIONLOOPMODE_CYCLE:
              case Cp.ANIMATIONLOOPMODE_CONSTANT:
              case Cp.ANIMATIONLOOPMODE_YOYO:
                return Cp.AllowMatricesInterpolation ? this.matrixInterpolateFunction(Dp, qp, rp, op.workValue) : Dp;
              case Cp.ANIMATIONLOOPMODE_RELATIVE:
              case Cp.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return Dp
            }
        }
        return 0
      }
      matrixInterpolateFunction(pp, op, gp, Tp) {
        return Cp.AllowMatrixDecomposeForInterpolation ? Tp ? (Zp.c.DecomposeLerpToRef(pp, op, gp, Tp), Tp) : Zp.c.DecomposeLerp(pp, op, gp) : Tp ? (Zp.c.LerpToRef(pp, op, gp, Tp), Tp) : Zp.c.Lerp(pp, op, gp)
      }
      clone() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const op = new Cp(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.fz);
        if (op.enableBlending = this.enableBlending, op.blendingSpeed = this.blendingSpeed, this._keys && op.setKeys(this._keys, !1, pp), this._ranges) {
          op._ranges = {};
          for (const pp in this._ranges) {
            const gp = this._ranges[pp];
            gp && (op._ranges[pp] = gp.clone())
          }
        }
        return op
      }
      setKeys(pp) {
        let op = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = pp;
        else if (this._keys = pp.slice(0), op)
          for (let gp = 0; gp < this._keys.length; gp++) {
            const pp = this._keys[gp];
            this._keys[gp] = {
              frame: pp.frame,
              value: pp.value.clone ? pp.value.clone() : pp.value,
              inTangent: pp.inTangent && pp.inTangent.clone ? pp.inTangent.clone() : pp.inTangent,
              outTangent: pp.outTangent && pp.outTangent.clone ? pp.outTangent.clone() : pp.outTangent,
              interpolation: pp.interpolation,
              lockedTangent: pp.lockedTangent,
              easingFunction: pp.easingFunction
            }
          }
      }
      createKeyForFrame(pp) {
        qp.key = 0;
        const op = this._interpolate(pp, qp, !0);
        if (!op) return this._keys[qp.key].frame === pp ? qp.key : qp.key + 1;
        const gp = {
          frame: pp,
          value: op.clone ? op.clone() : op
        };
        return this._keys.splice(qp.key + 1, 0, gp), qp.key + 1
      }
      serialize() {
        const pp = {};
        pp.name = this.name, pp.property = this.targetProperty, pp.framePerSecond = this.framePerSecond, pp.dataType = this.dataType, pp.loopBehavior = this.fz, pp.enableBlending = this.enableBlending, pp.blendingSpeed = this.blendingSpeed;
        const op = this.dataType;
        pp.keys = [];
        const gp = this.getKeys();
        for (let Zp = 0; Zp < gp.length; Zp++) {
          const Tp = gp[Zp],
            zp = {};
          switch (zp.frame = Tp.frame, op) {
            case Cp.ANIMATIONTYPE_FLOAT:
              zp.values = [Tp.value], void 0 !== Tp.inTangent && zp.values.push(Tp.inTangent), void 0 !== Tp.outTangent && (void 0 === Tp.inTangent && zp.values.push(void 0), zp.values.push(Tp.outTangent)), void 0 !== Tp.interpolation && (void 0 === Tp.inTangent && zp.values.push(void 0), void 0 === Tp.outTangent && zp.values.push(void 0), zp.values.push(Tp.interpolation));
              break;
            case Cp.ANIMATIONTYPE_QUATERNION:
            case Cp.ANIMATIONTYPE_MATRIX:
            case Cp.ANIMATIONTYPE_VECTOR3:
            case Cp.ANIMATIONTYPE_COLOR3:
            case Cp.ANIMATIONTYPE_COLOR4:
              zp.values = Tp.value.Dgp(), void 0 != Tp.inTangent && zp.values.push(Tp.inTangent.Dgp()), void 0 != Tp.outTangent && (void 0 === Tp.inTangent && zp.values.push(void 0), zp.values.push(Tp.outTangent.Dgp())), void 0 !== Tp.interpolation && (void 0 === Tp.inTangent && zp.values.push(void 0), void 0 === Tp.outTangent && zp.values.push(void 0), zp.values.push(Tp.interpolation))
          }
          pp.keys.push(zp)
        }
        pp.tl = [];
        for (const Zp in this._ranges) {
          const op = this._ranges[Zp];
          if (!op) continue;
          const gp = {};
          gp.name = Zp, gp.from = op.from, gp.to = op.to, pp.tl.push(gp)
        }
        return pp
      }
      static _UniversalLerp(pp, op, gp) {
        const Zp = pp.constructor;
        return Zp.Lerp ? Zp.Lerp(pp, op, gp) : Zp.Slerp ? Zp.Slerp(pp, op, gp) : pp.toFixed ? pp * (1 - gp) + gp * op : op
      }
    }
    Cp._UniqueIdGenerator = 0, Cp.AllowMatricesInterpolation = !1, Cp.AllowMatrixDecomposeForInterpolation = !0, Cp.InheritOriginalValueFromActiveAnimations = !1, Cp.SnippetUrl = "https://snippet.babylonjs.com", Cp.ANIMATIONTYPE_FLOAT = 0, Cp.ANIMATIONTYPE_VECTOR3 = 1, Cp.ANIMATIONTYPE_QUATERNION = 2, Cp.ANIMATIONTYPE_MATRIX = 3, Cp.ANIMATIONTYPE_COLOR3 = 4, Cp.ANIMATIONTYPE_COLOR4 = 7, Cp.ANIMATIONTYPE_VECTOR2 = 5, Cp.ANIMATIONTYPE_SIZE = 6, Cp.ANIMATIONLOOPMODE_RELATIVE = 0, Cp.ANIMATIONLOOPMODE_CYCLE = 1, Cp.ANIMATIONLOOPMODE_CONSTANT = 2, Cp.ANIMATIONLOOPMODE_YOYO = 4, Cp.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5
  },
  44516: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp.d,
      f: () => Zp.i
    });
    var Zp = gp(42482);
    (0, Zp.e)()
  },
  43555: (pp, op, gp) => {
    gp.d(op, {
      b: () => Hp
    });
    var Zp, Tp = gp(42356),
      zp = gp(42358),
      Op = gp(42143),
      Dp = gp(42311),
      ap = gp(42337),
      Bp = gp(42581),
      Ip = gp(42751),
      lp = gp(42518),
      bp = gp(42213),
      jp = gp(42319);
    class qp {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(pp) {
        this._zoomStopsAnimation = pp
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(pp) {
        this._idleRotationSpeed = pp
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(pp) {
        this._idleRotationWaitTime = pp
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(pp) {
        this._idleRotationSpinupTime = pp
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
      attach(pp) {
        this._attachedCamera = pp;
        const op = this._attachedCamera.rK();
        this._onPrePointerObservableObserver = op.onPrePointerObservable.add((pp => {
          pp.type !== lp.b.POINTERDOWN ? pp.type === lp.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = pp.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const pp = bp.c.Now;
          let op = 0;
          null != this._lastFrameTime && (op = pp - this._lastFrameTime), this._lastFrameTime = pp, this._applyUserInteraction();
          const gp = pp - this._lastInteractionTime - this._idleRotationWaitTime,
            Zp = Math.max(Math.min(gp / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * Zp, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (op / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const pp = this._attachedCamera.rK();
        this._onPrePointerObservableObserver && pp.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(pp) {
        this._lastInteractionTime = pp ?? bp.c.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < jp.d
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let pp = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (pp = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? pp : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = bp.c.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }! function(pp) {
      pp[pp.CW = 0] = "CW", pp[pp.CCW = 1] = "CCW"
    }(Zp || (Zp = {}));
    class Cp {
      constructor() {
        this._easingMode = Cp.EASINGMODE_EASEIN
      }
      setEasingMode(pp) {
        const op = Math.min(Math.max(pp, 0), 2);
        this._easingMode = op
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(pp) {
        throw new Error("You must implement this method")
      }
      ease(pp) {
        switch (this._easingMode) {
          case Cp.EASINGMODE_EASEIN:
            return this.easeInCore(pp);
          case Cp.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - pp)
        }
        return pp >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - pp))) + .5 : .5 * this.easeInCore(2 * pp)
      }
    }
    Cp.EASINGMODE_EASEIN = 0, Cp.EASINGMODE_EASEOUT = 1, Cp.EASINGMODE_EASEINOUT = 2;
    var ip = gp(43557);
    class Up {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(pp) {
        if (this._autoTransitionRange === pp) return;
        this._autoTransitionRange = pp;
        const op = this._attachedCamera;
        op && (pp ? this._onMeshTargetChangedObserver = op.onMeshTargetChangedObservable.add((pp => {
          if (pp && (pp.computeWorldMatrix(!0), pp.sK)) {
            const op = pp.sK().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * op, this.upperRadiusTransitionRange = .05 * op
          }
        })) : this._onMeshTargetChangedObserver && op.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(pp) {
        this._attachedCamera = pp, this._onAfterCheckInputsObserver = pp.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(pp) {
        return !!this._attachedCamera && (this._attachedCamera.radius === pp && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(pp) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (Up.EasingFunction.setEasingMode(Up.EasingMode), this._radiusBounceTransition = ip.c.CreateAnimation("radius", ip.c.ANIMATIONTYPE_FLOAT, 60, Up.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const op = ip.c.TransitionTo("radius", this._attachedCamera.radius + pp, this._attachedCamera, this._attachedCamera.rK(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        op && this._animatables.push(op)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    Up.EasingFunction = new class extends Cp {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = pp
      }
      easeInCore(pp) {
        const op = Math.max(0, this.amplitude);
        return Math.pow(pp, 3) - pp * op * Math.sin(3.141592653589793 * pp)
      }
    }(.3), Up.EasingMode = Cp.EASINGMODE_EASEOUT;
    class rp {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new Op.d, this._mode = rp.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(pp) {
        this._mode = pp
      }
      get mode() {
        return this._mode
      }
      set radiusScale(pp) {
        this._radiusScale = pp
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(pp) {
        this._positionScale = pp
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(pp) {
        this._defaultElevation = pp
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(pp) {
        this._elevationReturnTime = pp
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(pp) {
        this._elevationReturnWaitTime = pp
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(pp) {
        this._zoomStopsAnimation = pp
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(pp) {
        this._framingTime = pp
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(pp) {
        this._attachedCamera = pp;
        const op = this._attachedCamera.rK();
        rp.EasingFunction.setEasingMode(rp.EasingMode), this._onPrePointerObservableObserver = op.onPrePointerObservable.add((pp => {
          pp.type !== lp.b.POINTERDOWN ? pp.type === lp.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = pp.onMeshTargetChangedObservable.add((pp => {
          pp && pp.sK && this.zoomOnMesh(pp, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = pp.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const pp = this._attachedCamera.rK();
        this._onPrePointerObservableObserver && pp.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        pp.computeWorldMatrix(!0);
        const Zp = pp.sK().boundingBox;
        this.zoomOnBoundingInfo(Zp.minimumWorld, Zp.maximumWorld, op, gp)
      }
      zoomOnMeshHierarchy(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        pp.computeWorldMatrix(!0);
        const Zp = pp.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(Zp.min, Zp.max, op, gp)
      }
      zoomOnMeshesHierarchy(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Zp = new Dp.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          Tp = new Dp.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let zp = 0; zp < pp.length; zp++) {
          const op = pp[zp].getHierarchyBoundingVectors(!0);
          Dp.r.CheckExtends(op.min, Zp, Tp), Dp.r.CheckExtends(op.max, Zp, Tp)
        }
        this.zoomOnBoundingInfo(Zp, Tp, op, gp)
      }
      zoomOnBoundingInfo(pp, op) {
        let gp, Zp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const zp = pp.y,
          Op = zp + (op.y - zp) * this._positionScale,
          ap = op.subtract(pp).scale(.5);
        if (!isFinite(Op)) return !1;
        if (Zp) gp = new Dp.r(0, Op, 0);
        else {
          const op = pp.add(ap);
          gp = new Dp.r(op.x, Op, op.z)
        }
        this._vectorTransition || (this._vectorTransition = ip.c.CreateAnimation("target", ip.c.ANIMATIONTYPE_VECTOR3, 60, rp.EasingFunction)), this._betaIsAnimating = !0;
        let Bp = ip.c.TransitionTo("target", gp, this._attachedCamera, this._attachedCamera.rK(), 60, this._vectorTransition, this._framingTime);
        Bp && this._animatables.push(Bp);
        let Ip = 0;
        if (this._mode === rp.FitFrustumSidesMode) {
          const gp = this._calculateLowerRadiusFromModelBoundingSphere(pp, op);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = ap.length() + this._attachedCamera.minZ), Ip = gp
        } else this._mode === rp.IgnoreBoundsSizeMode && (Ip = this._calculateLowerRadiusFromModelBoundingSphere(pp, op), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const gp = op.subtract(pp).length();
          this._attachedCamera.panningSensibility = 5e3 / gp, this._attachedCamera.wheelPrecision = 100 / Ip
        }
        return this._radiusTransition || (this._radiusTransition = ip.c.CreateAnimation("radius", ip.c.ANIMATIONTYPE_FLOAT, 60, rp.EasingFunction)), Bp = ip.c.TransitionTo("radius", Ip, this._attachedCamera, this._attachedCamera.rK(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), Tp && Tp(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), Bp && this._animatables.push(Bp), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(pp, op) {
        const gp = this._attachedCamera;
        if (!gp) return 0;
        let Zp = gp._calculateLowerRadiusFromModelBoundingSphere(pp, op, this._radiusScale);
        return gp.lowerRadiusLimit && this._mode === rp.IgnoreBoundsSizeMode && (Zp = Zp < gp.lowerRadiusLimit ? gp.lowerRadiusLimit : Zp), gp.upperRadiusLimit && (Zp = Zp > gp.upperRadiusLimit ? gp.upperRadiusLimit : Zp), Zp
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const pp = bp.c.Now - this._lastInteractionTime,
          op = .5 * Math.PI - this._defaultElevation,
          gp = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > gp && pp >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = ip.c.CreateAnimation("beta", ip.c.ANIMATIONTYPE_FLOAT, 60, rp.EasingFunction));
          const pp = ip.c.TransitionTo("beta", op, this._attachedCamera, this._attachedCamera.rK(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          pp && this._animatables.push(pp)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = bp.c.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    rp.EasingFunction = new class extends Cp {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = pp
      }
      easeInCore(pp) {
        return this.exponent <= 0 ? pp : (Math.exp(this.exponent * pp) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, rp.EasingMode = Cp.EASINGMODE_EASEINOUT, rp.IgnoreBoundsSizeMode = 0, rp.FitFrustumSidesMode = 1;
    var dp = gp(42576),
      Vp = gp(42569),
      vp = gp(42617),
      Sp = gp(42436);
    let Rp = (() => {
        var pp;
        let op, gp = [],
          Zp = [];
        return pp = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, Tp.n)(this, gp, [0, 1, 2]), this._pointerInput = (0, Tp.n)(this, Zp)
          }
          attachControl(pp) {
            pp = Sp.f.BackCompatCameraNoPreventDefault(arguments);
            const op = this.camera.kU(),
              gp = op.getInputElement();
            let Zp = 0,
              Tp = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = zp => {
              const Op = zp.event,
                Dp = "touch" === Op.pointerType;
              if (zp.type !== lp.b.POINTERMOVE && -1 === this.buttons.indexOf(Op.button)) return;
              const ap = Op.target;
              if (this._altKey = Op.altKey, this._ctrlKey = Op.ctrlKey, this._metaKey = Op.metaKey, this._shiftKey = Op.shiftKey, this._buttonsPressed = Op.buttons, op.isPointerLock) {
                const pp = Op.movementX,
                  op = Op.movementY;
                this.onTouch(null, pp, op), this._pointA = null, this._pointB = null
              } else {
                if (zp.type !== lp.b.POINTERDOWN && zp.type !== lp.b.POINTERDOUBLETAP && Dp && this._pointA?.pointerId !== Op.pointerId && this._pointB?.pointerId !== Op.pointerId) return;
                if (zp.type !== lp.b.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !Dp)
                  if (zp.type === lp.b.POINTERDOUBLETAP) this.onDoubleTap(Op.pointerType, Op);
                  else if (zp.type !== lp.b.POINTERUP || this._currentMousePointerIdDown !== Op.pointerId && !Dp) {
                  if (zp.type === lp.b.POINTERMOVE)
                    if (pp || Op.preventDefault(), this._pointA && null === this._pointB) {
                      const pp = Op.clientX - this._pointA.x,
                        op = Op.clientY - this._pointA.y;
                      this._pointA.x = Op.clientX, this._pointA.y = Op.clientY, this.onTouch(this._pointA, pp, op)
                    } else if (this._pointA && this._pointB) {
                    const pp = this._pointA.pointerId === Op.pointerId ? this._pointA : this._pointB;
                    pp.x = Op.clientX, pp.y = Op.clientY;
                    const op = this._pointA.x - this._pointB.x,
                      gp = this._pointA.y - this._pointB.y,
                      Dp = op * op + gp * gp,
                      ap = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: Op.pointerId,
                        type: zp.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, Zp, Dp, Tp, ap), Tp = ap, Zp = Dp
                  }
                } else {
                  try {
                    ap?.releasePointerCapture(Op.pointerId)
                  } catch (Bp) {}
                  Dp || (this._pointB = null), op._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == Op.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == Op.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== Zp || Tp) && (this.onMultiTouch(this._pointA, this._pointB, Zp, 0, Tp, null), Zp = 0, Tp = null), this._currentMousePointerIdDown = -1, this.onButtonUp(Op), pp || Op.preventDefault()
                } else {
                  try {
                    ap?.setPointerCapture(Op.pointerId)
                  } catch (Bp) {}
                  if (null === this._pointA) this._pointA = {
                    x: Op.clientX,
                    y: Op.clientY,
                    pointerId: Op.pointerId,
                    type: Op.pointerType,
                    button: Op.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: Op.clientX,
                      y: Op.clientY,
                      pointerId: Op.pointerId,
                      type: Op.pointerType,
                      button: Op.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || Dp || (this._currentMousePointerIdDown = Op.pointerId), this.onButtonDown(Op), pp || (Op.preventDefault(), gp && gp.focus())
                }
              }
            }, this._observer = this.camera.rK()._inputManager._addCameraPointerObserver(this._pointerInput, lp.b.POINTERDOWN | lp.b.POINTERUP | lp.b.POINTERMOVE | lp.b.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, Zp = 0, Tp = null, this.onLostFocus()
            }, this._contextMenuBind = pp => this.onContextMenu(pp), gp && gp.addEventListener("contextmenu", this._contextMenuBind, !1);
            const zp = this.camera.rK().kU().getHostWindow();
            zp && Sp.f.RegisterTopRootEvents(zp, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const pp = this.camera.rK().kU().getHostWindow();
              pp && Sp.f.UnregisterTopRootEvents(pp, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.rK()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const pp = this.camera.rK().kU().getInputElement();
                pp && pp.removeEventListener("contextmenu", this._contextMenuBind)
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
          onDoubleTap(pp, op) {}
          onTouch(pp, op, gp) {}
          onMultiTouch(pp, op, gp, Zp, Tp, zp) {}
          onContextMenu(pp) {
            pp.preventDefault()
          }
          onButtonDown(pp) {}
          onButtonUp(pp) {}
          onLostFocus() {}
        }, (() => {
          const Op = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          op = [(0, zp.J)()], (0, Tp.j)(null, null, op, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: pp => "buttons" in pp,
              get: pp => pp.buttons,
              set: (pp, op) => {
                pp.buttons = op
              }
            },
            metadata: Op
          }, gp, Zp), Op && Object.defineProperty(pp, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Op
          })
        })(), pp
      })(),
      Fp = (() => {
        var pp;
        let op, gp, Zp, Op = Rp,
          Dp = [],
          ap = [],
          Bp = [],
          Ip = [],
          lp = [],
          bp = [];
        return pp = class extends Op {
          constructor() {
            super(...arguments), this.pinchZoom = (0, Tp.n)(this, Dp, !0), this.multiTouchPanning = ((0, Tp.n)(this, ap), (0, Tp.n)(this, Bp, !0)), this.multiTouchPanAndZoom = ((0, Tp.n)(this, Ip), (0, Tp.n)(this, lp, !0)), this._isPinching = ((0, Tp.n)(this, bp), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(pp, op) {}
          _computeMultiTouchPanning(pp, op) {}
          onMultiTouch(pp, op, gp, Zp, Tp, zp) {
            0 === gp && null === Tp || 0 === Zp && null === zp || (this.multiTouchPanAndZoom ? (this._computePinchZoom(gp, Zp), this._computeMultiTouchPanning(Tp, zp)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(gp, Zp), this._isPinching = !0) : this._computeMultiTouchPanning(Tp, zp)) : this.multiTouchPanning ? this._computeMultiTouchPanning(Tp, zp) : this.pinchZoom && this._computePinchZoom(gp, Zp))
          }
          onButtonUp(pp) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const jp = "function" === typeof Symbol && Symbol.metadata ? Object.create(Op[Symbol.metadata] ?? null) : void 0;
          op = [(0, zp.J)()], gp = [(0, zp.J)()], Zp = [(0, zp.J)()], (0, Tp.j)(null, null, op, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: pp => "pinchZoom" in pp,
              get: pp => pp.pinchZoom,
              set: (pp, op) => {
                pp.pinchZoom = op
              }
            },
            metadata: jp
          }, Dp, ap), (0, Tp.j)(null, null, gp, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: pp => "multiTouchPanning" in pp,
              get: pp => pp.multiTouchPanning,
              set: (pp, op) => {
                pp.multiTouchPanning = op
              }
            },
            metadata: jp
          }, Bp, Ip), (0, Tp.j)(null, null, Zp, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: pp => "multiTouchPanAndZoom" in pp,
              get: pp => pp.multiTouchPanAndZoom,
              set: (pp, op) => {
                pp.multiTouchPanAndZoom = op
              }
            },
            metadata: jp
          }, lp, bp), jp && Object.defineProperty(pp, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: jp
          })
        })(), pp
      })(),
      Ap = (() => {
        var pp;
        let op, gp, Zp, Op, Dp, ap, Bp, Ip = Fp,
          lp = [],
          bp = [],
          jp = [],
          qp = [],
          Cp = [],
          ip = [],
          Up = [],
          rp = [],
          dp = [],
          Vp = [],
          vp = [],
          Sp = [],
          Rp = [],
          Ap = [];
        return pp = class extends Ip {
          constructor() {
            super(...arguments), this.buttons = (0, Tp.n)(this, lp, [0, 1, 2]), this.angularSensibilityX = ((0, Tp.n)(this, bp), (0, Tp.n)(this, jp, 1e3)), this.angularSensibilityY = ((0, Tp.n)(this, qp), (0, Tp.n)(this, Cp, 1e3)), this.pinchPrecision = ((0, Tp.n)(this, ip), (0, Tp.n)(this, Up, 12)), this.pinchDeltaPercentage = ((0, Tp.n)(this, rp), (0, Tp.n)(this, dp, 0)), this.useNaturalPinchZoom = ((0, Tp.n)(this, Vp), (0, Tp.n)(this, vp, !1)), this.panningSensibility = ((0, Tp.n)(this, Sp), (0, Tp.n)(this, Rp, 1e3)), this.pinchInwards = ((0, Tp.n)(this, Ap), !0), this._activeEntry = null, this._pointerLockConditions = {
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
          _computeMultiTouchPanning(pp, op) {
            if (pp && op) {
              const gp = op.x - pp.x,
                Zp = op.y - pp.y,
                Tp = this.camera.movement.input.getEntry("pointer", "pan"),
                zp = Tp?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== zp && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -gp * zp, this.camera.movement.panAccumulatedPixels.y += Zp * zp)
            }
          }
          _computePinchZoom(op, gp) {
            const Zp = this.camera.radius || pp.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = Zp * Math.sqrt(op) / Math.sqrt(gp);
            else if (this.pinchDeltaPercentage) {
              const pp = .001 * (gp - op) * Zp * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += pp
            } else {
              const pp = (gp - op) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += pp
            }
          }
          onTouch(pp, op, gp) {
            const Zp = this._activeEntry ?? (this.camera.kU().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (Zp)
              if ("pan" === Zp.interaction) {
                const pp = Zp.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== pp && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -op * pp, this.camera.movement.panAccumulatedPixels.y += gp * pp)
              } else if ("rotate" === Zp.interaction) {
              const pp = Zp.pH ?? Zp.sensitivity ?? 1 / this.angularSensibilityX,
                Tp = Zp.DH ?? Zp.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -op * pp, this.camera.movement.rotationAccumulatedPixels.y += -gp * Tp
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(pp, op, gp, Zp, Tp, zp) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(Zp) - Math.sqrt(gp)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(pp, op, gp, Zp, Tp, zp)
          }
          onButtonDown(pp) {
            this._pointerConditions.button = pp.button, this._pointerModifiers.ctrl = pp.ctrlKey, this._pointerModifiers.alt = pp.altKey, this._pointerModifiers.shift = pp.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(pp)
          }
          onButtonUp(pp) {
            this._activeEntry = null, super.onButtonUp(pp)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const Fp = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ip[Symbol.metadata] ?? null) : void 0;
          op = [(0, zp.J)()], gp = [(0, zp.J)()], Zp = [(0, zp.J)()], Op = [(0, zp.J)()], Dp = [(0, zp.J)()], ap = [(0, zp.J)()], Bp = [(0, zp.J)()], (0, Tp.j)(null, null, op, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: pp => "buttons" in pp,
              get: pp => pp.buttons,
              set: (pp, op) => {
                pp.buttons = op
              }
            },
            metadata: Fp
          }, lp, bp), (0, Tp.j)(null, null, gp, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: pp => "angularSensibilityX" in pp,
              get: pp => pp.angularSensibilityX,
              set: (pp, op) => {
                pp.angularSensibilityX = op
              }
            },
            metadata: Fp
          }, jp, qp), (0, Tp.j)(null, null, Zp, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: pp => "angularSensibilityY" in pp,
              get: pp => pp.angularSensibilityY,
              set: (pp, op) => {
                pp.angularSensibilityY = op
              }
            },
            metadata: Fp
          }, Cp, ip), (0, Tp.j)(null, null, Op, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: pp => "pinchPrecision" in pp,
              get: pp => pp.pinchPrecision,
              set: (pp, op) => {
                pp.pinchPrecision = op
              }
            },
            metadata: Fp
          }, Up, rp), (0, Tp.j)(null, null, Dp, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: pp => "pinchDeltaPercentage" in pp,
              get: pp => pp.pinchDeltaPercentage,
              set: (pp, op) => {
                pp.pinchDeltaPercentage = op
              }
            },
            metadata: Fp
          }, dp, Vp), (0, Tp.j)(null, null, ap, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: pp => "useNaturalPinchZoom" in pp,
              get: pp => pp.useNaturalPinchZoom,
              set: (pp, op) => {
                pp.useNaturalPinchZoom = op
              }
            },
            metadata: Fp
          }, vp, Sp), (0, Tp.j)(null, null, Bp, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: pp => "panningSensibility" in pp,
              get: pp => pp.panningSensibility,
              set: (pp, op) => {
                pp.panningSensibility = op
              }
            },
            metadata: Fp
          }, Rp, Ap), Fp && Object.defineProperty(pp, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Fp
          })
        })(), pp.MinimumRadiusForPinch = .001, pp
      })();
    vp.b.ArcRotateCameraPointersInput = Ap;
    var yp = gp(42521);
    let sp = (() => {
      var pp;
      let op, gp, Zp, Op, ap, Bp, Ip, lp, bp, jp, qp, Cp = [],
        ip = [],
        Up = [],
        rp = [],
        dp = [],
        Vp = [],
        vp = [],
        Rp = [],
        Fp = [],
        Ap = [],
        sp = [],
        Jp = [],
        Lp = [],
        kp = [],
        Mp = [],
        np = [],
        Xp = [],
        mp = [],
        Wp = [],
        cp = [],
        Gp = [];
      return pp = class {
        constructor() {
          this.camera = (0, Tp.n)(this, Cp), this.keysUp = (0, Tp.n)(this, ip, [38]), this.keysDown = ((0, Tp.n)(this, Up), (0, Tp.n)(this, rp, [40])), this.keysLeft = ((0, Tp.n)(this, dp), (0, Tp.n)(this, Vp, [37])), this.keysRight = ((0, Tp.n)(this, vp), (0, Tp.n)(this, Rp, [39])), this.keysReset = ((0, Tp.n)(this, Fp), (0, Tp.n)(this, Ap, [220])), this.keysZoomIn = ((0, Tp.n)(this, sp), (0, Tp.n)(this, Jp, [187, 107])), this.keysZoomOut = ((0, Tp.n)(this, Lp), (0, Tp.n)(this, kp, [189, 109])), this.panningSensibility = ((0, Tp.n)(this, Mp), (0, Tp.n)(this, np, 50)), this.zoomingSensibility = ((0, Tp.n)(this, Xp), (0, Tp.n)(this, mp, 25)), this.angularSpeed = ((0, Tp.n)(this, Wp), (0, Tp.n)(this, cp, .01)), this._useAltToZoom = ((0, Tp.n)(this, Gp), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new Dp.n, this._panDirection = new Dp.n
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(pp) {
          this._useAltToZoom = pp, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const pp = this.camera.movement.input,
            op = pp.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && op ? pp.inputMap.splice(pp.inputMap.indexOf(op), 1) : this._useAltToZoom && !op && pp.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(pp) {
          pp = Sp.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.rK(), this._engine = this._scene.kU(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((op => {
            const gp = op.event;
            if (!gp.metaKey)
              if (op.type === yp.d.KEYDOWN) {
                if (this._ctrlPressed = gp.ctrlKey, this._altPressed = gp.altKey, -1 !== this.keysUp.indexOf(gp.keyCode) || -1 !== this.keysDown.indexOf(gp.keyCode) || -1 !== this.keysLeft.indexOf(gp.keyCode) || -1 !== this.keysRight.indexOf(gp.keyCode) || -1 !== this.keysReset.indexOf(gp.keyCode) || -1 !== this.keysZoomIn.indexOf(gp.keyCode) || -1 !== this.keysZoomOut.indexOf(gp.keyCode)) {
                  -1 === this._keys.indexOf(gp.keyCode) && this._keys.push(gp.keyCode), gp.preventDefault && (pp || gp.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(gp.keyCode) || -1 !== this.keysDown.indexOf(gp.keyCode) || -1 !== this.keysLeft.indexOf(gp.keyCode) || -1 !== this.keysRight.indexOf(gp.keyCode) || -1 !== this.keysReset.indexOf(gp.keyCode) || -1 !== this.keysZoomIn.indexOf(gp.keyCode) || -1 !== this.keysZoomOut.indexOf(gp.keyCode)) {
              const op = this._keys.indexOf(gp.keyCode);
              op >= 0 && this._keys.splice(op, 1), gp.preventDefault && (pp || gp.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const pp = this.camera,
              op = pp.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const gp = this._rotateDirection.set(0, 0),
              Zp = this._panDirection.set(0, 0);
            let Tp = 0,
              zp = 0;
            for (let Op = 0; Op < this._keys.length; Op++) {
              const Dp = this._keys[Op];
              if (this._keyboardConditions.key = Dp, -1 === this.keysReset.indexOf(Dp)) {
                const pp = op.resolveInteraction("keyboard", this._keyboardConditions);
                if (pp)
                  if ("pan" === pp.interaction) zp = Math.max(zp, pp.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(Dp) ? Zp.x -= 1 : -1 !== this.keysRight.indexOf(Dp) ? Zp.x += 1 : -1 !== this.keysUp.indexOf(Dp) ? Zp.y += 1 : -1 !== this.keysDown.indexOf(Dp) && (Zp.y -= 1);
                  else if ("zoom" === pp.interaction) {
                  const gp = pp.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(Dp) || -1 !== this.keysZoomIn.indexOf(Dp) ? op.handlers.zoom(gp) : -1 === this.keysDown.indexOf(Dp) && -1 === this.keysZoomOut.indexOf(Dp) || op.handlers.zoom(-gp)
                } else "rotate" === pp.interaction && (Tp = Math.max(Tp, pp.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(Dp) ? gp.x -= 1 : -1 !== this.keysRight.indexOf(Dp) ? gp.x += 1 : -1 !== this.keysUp.indexOf(Dp) ? gp.y -= 1 : -1 !== this.keysDown.indexOf(Dp) && (gp.y += 1))
              } - 1 !== this.keysReset.indexOf(Dp) && pp.useInputToRestoreState && pp.restoreState()
            }
            0 === gp.x && 0 === gp.y || (gp.normalize().scaleInPlace(Tp), op.handlers.rotate(gp.x, gp.y)), 0 === Zp.x && 0 === Zp.y || (Zp.normalize().scaleInPlace(zp), op.handlers.pan(Zp.x, Zp.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const Dp = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        op = [(0, zp.J)()], gp = [(0, zp.J)()], Zp = [(0, zp.J)()], Op = [(0, zp.J)()], ap = [(0, zp.J)()], Bp = [(0, zp.J)()], Ip = [(0, zp.J)()], lp = [(0, zp.J)()], bp = [(0, zp.J)()], jp = [(0, zp.J)()], qp = [(0, zp.J)()], (0, Tp.j)(pp, null, qp, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: pp => "useAltToZoom" in pp,
            get: pp => pp.useAltToZoom
          },
          metadata: Dp
        }, null, Cp), (0, Tp.j)(null, null, op, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysUp" in pp,
            get: pp => pp.keysUp,
            set: (pp, op) => {
              pp.keysUp = op
            }
          },
          metadata: Dp
        }, ip, Up), (0, Tp.j)(null, null, gp, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysDown" in pp,
            get: pp => pp.keysDown,
            set: (pp, op) => {
              pp.keysDown = op
            }
          },
          metadata: Dp
        }, rp, dp), (0, Tp.j)(null, null, Zp, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysLeft" in pp,
            get: pp => pp.keysLeft,
            set: (pp, op) => {
              pp.keysLeft = op
            }
          },
          metadata: Dp
        }, Vp, vp), (0, Tp.j)(null, null, Op, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysRight" in pp,
            get: pp => pp.keysRight,
            set: (pp, op) => {
              pp.keysRight = op
            }
          },
          metadata: Dp
        }, Rp, Fp), (0, Tp.j)(null, null, ap, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysReset" in pp,
            get: pp => pp.keysReset,
            set: (pp, op) => {
              pp.keysReset = op
            }
          },
          metadata: Dp
        }, Ap, sp), (0, Tp.j)(null, null, Bp, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysZoomIn" in pp,
            get: pp => pp.keysZoomIn,
            set: (pp, op) => {
              pp.keysZoomIn = op
            }
          },
          metadata: Dp
        }, Jp, Lp), (0, Tp.j)(null, null, Ip, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: pp => "keysZoomOut" in pp,
            get: pp => pp.keysZoomOut,
            set: (pp, op) => {
              pp.keysZoomOut = op
            }
          },
          metadata: Dp
        }, kp, Mp), (0, Tp.j)(null, null, lp, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: pp => "panningSensibility" in pp,
            get: pp => pp.panningSensibility,
            set: (pp, op) => {
              pp.panningSensibility = op
            }
          },
          metadata: Dp
        }, np, Xp), (0, Tp.j)(null, null, bp, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: pp => "zoomingSensibility" in pp,
            get: pp => pp.zoomingSensibility,
            set: (pp, op) => {
              pp.zoomingSensibility = op
            }
          },
          metadata: Dp
        }, mp, Wp), (0, Tp.j)(null, null, jp, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: pp => "angularSpeed" in pp,
            get: pp => pp.angularSpeed,
            set: (pp, op) => {
              pp.angularSpeed = op
            }
          },
          metadata: Dp
        }, cp, Gp), Dp && Object.defineProperty(pp, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Dp
        })
      })(), pp
    })();
    vp.b.ArcRotateCameraKeyboardMoveInput = sp;
    var Jp = gp(42544),
      Lp = gp(42525);
    let kp = (() => {
      var pp;
      let op, gp, Zp, Op = [],
        Bp = [],
        Ip = [],
        bp = [],
        qp = [],
        Cp = [];
      return pp = class {
        constructor() {
          this.wheelPrecision = (0, Tp.n)(this, Op, 3), this.zoomToMouseLocation = ((0, Tp.n)(this, Bp), (0, Tp.n)(this, Ip, !1)), this.wheelDeltaPercentage = ((0, Tp.n)(this, bp), (0, Tp.n)(this, qp, 0)), this.customComputeDeltaFromMouseWheel = ((0, Tp.n)(this, Cp), null), this._viewOffset = new Dp.r(0, 0, 0), this._globalOffset = new Dp.r(0, 0, 0), this._inertialPanning = Dp.r.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(pp, op) {
          let gp;
          const Zp = .01 * pp * this.wheelDeltaPercentage * op;
          return gp = pp > 0 ? Zp / (1 + this.wheelDeltaPercentage) : Zp * (1 + this.wheelDeltaPercentage), gp
        }
        attachControl(pp) {
          pp = Sp.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = op => {
            if (op.type !== lp.b.POINTERWHEEL) return;
            const gp = op.event;
            let Zp;
            const Tp = gp.deltaMode === Lp.c.DOM_DELTA_LINE ? 40 : 1,
              zp = -gp.deltaY * Tp;
            if (this.customComputeDeltaFromMouseWheel) Zp = this.customComputeDeltaFromMouseWheel(zp, this, gp);
            else if (this.wheelDeltaPercentage) {
              if (Zp = this._computeDeltaFromMouseWheelLegacyEvent(zp, this.camera.radius), Zp > 0) {
                const pp = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let op = this.camera.radius,
                  gp = pp + Zp;
                for (let Zp = 0; Zp < 20 && !(op <= gp) && !(Math.abs(gp * this.camera.inertia) < .001); Zp++) op -= gp, gp *= this.camera.inertia;
                op = (0, ap.d)(op, 0, Number.MAX_VALUE), Zp = this._computeDeltaFromMouseWheelLegacyEvent(zp, op)
              }
            } else {
              const pp = this.camera.movement.input.getEntry("wheel", "zoom");
              Zp = zp * (pp?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            Zp && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(Zp)) : this.camera.movement.zoomAccumulatedPixels += Zp), gp.preventDefault && (pp || gp.preventDefault())
          }, this._observer = this.camera.rK()._inputManager._addCameraPointerObserver(this._wheel, lp.b.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.FQ(0)
        }
        detachControl() {
          this._observer && (this.camera.rK()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const pp = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(pp.inertialAlphaOffset) + Math.abs(pp.inertialBetaOffset) + Math.abs(pp.inertialRadiusOffset)) {
            this._updateHitPlane(), pp.target.addInPlace(this._inertialPanning), pp.radius -= this._zoomToMouseRadiusOffset;
            const op = pp.movement.getFrameIndependentDecay(pp.inertia);
            this._inertialPanning.scaleInPlace(op), this._zoomToMouseRadiusOffset *= op, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < jp.d && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const pp = this.camera,
            op = pp.target.subtract(pp.position);
          this._hitPlane = Jp.b.FromPositionAndNormal(pp.target, op)
        }
        _getPosition() {
          const pp = this.camera,
            op = pp.rK(),
            gp = op.createPickingRay(op.pointerX, op.pointerY, Dp.c.Identity(), pp, !1);
          0 === pp.targetScreenOffset.x && 0 === pp.targetScreenOffset.y || (this._viewOffset.set(pp.targetScreenOffset.x, pp.targetScreenOffset.y, 0), pp.getViewMatrix().invertToRef(pp._cameraTransformMatrix), this._globalOffset = Dp.r.TransformNormal(this._viewOffset, pp._cameraTransformMatrix), gp.origin.addInPlace(this._globalOffset));
          let Zp = 0;
          return this._hitPlane && (Zp = gp.intersectsPlane(this._hitPlane) ?? 0), gp.origin.addInPlace(gp.direction.scaleInPlace(Zp))
        }
        _zoomToMouse(pp) {
          const op = this.camera,
            gp = 1 - op.inertia,
            Zp = op.movement.getFrameIndependentInputScale(op.inertia);
          if (op.lowerRadiusLimit) {
            const Tp = op.lowerRadiusLimit ?? 0;
            op.radius - (this._zoomToMouseRadiusOffset + pp * Zp) / gp < Tp && (pp = ((op.radius - Tp) * gp - this._zoomToMouseRadiusOffset) / Zp)
          }
          if (op.upperRadiusLimit) {
            const Tp = op.upperRadiusLimit ?? 0;
            op.radius - (this._zoomToMouseRadiusOffset + pp * Zp) / gp > Tp && (pp = ((op.radius - Tp) * gp - this._zoomToMouseRadiusOffset) / Zp)
          }
          const Tp = pp / gp / op.radius,
            zp = this._getPosition(),
            Op = Dp.l.Gy[6];
          zp.subtractToRef(op.target, Op), Op.scaleInPlace(Tp), Op.scaleInPlace(gp), Op.scaleInPlace(Zp), this._inertialPanning.addInPlace(Op), this._zoomToMouseRadiusOffset += pp * Zp
        }
        _zeroIfClose(pp) {
          Math.abs(pp.x) < jp.d && (pp.x = 0), Math.abs(pp.y) < jp.d && (pp.y = 0), Math.abs(pp.z) < jp.d && (pp.z = 0)
        }
      }, (() => {
        const Dp = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        op = [(0, zp.J)()], gp = [(0, zp.J)()], Zp = [(0, zp.J)()], (0, Tp.j)(null, null, op, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: pp => "wheelPrecision" in pp,
            get: pp => pp.wheelPrecision,
            set: (pp, op) => {
              pp.wheelPrecision = op
            }
          },
          metadata: Dp
        }, Op, Bp), (0, Tp.j)(null, null, gp, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: pp => "zoomToMouseLocation" in pp,
            get: pp => pp.zoomToMouseLocation,
            set: (pp, op) => {
              pp.zoomToMouseLocation = op
            }
          },
          metadata: Dp
        }, Ip, bp), (0, Tp.j)(null, null, Zp, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: pp => "wheelDeltaPercentage" in pp,
            get: pp => pp.wheelDeltaPercentage,
            set: (pp, op) => {
              pp.wheelDeltaPercentage = op
            }
          },
          metadata: Dp
        }, qp, Cp), Dp && Object.defineProperty(pp, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Dp
        })
      })(), pp
    })();
    vp.b.ArcRotateCameraMouseWheelInput = kp;
    var Mp, np, Xp = gp(42190);
    class mp extends vp.f {
      constructor(pp) {
        super(pp)
      }
      addMouseWheel() {
        return this.add(new kp), this
      }
      addPointers() {
        return this.add(new Ap), this
      }
      addKeyboard() {
        return this.add(new sp), this
      }
    }(Mp = mp.prototype).addVRDeviceOrientation ?? (Mp.addVRDeviceOrientation = (0, Xp.f)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (np = mp.prototype).addGamepad ?? (np.addGamepad = (0, Xp.f)("ArcRotateCameraInputsManager", "addGamepad"));
    var Wp = gp(42347),
      cp = gp(42600),
      Gp = gp(42609);
    class wp extends cp.c {
      constructor(pp, op, gp) {
        super(pp, op, gp), this.input = new Gp.d({
          pan: (pp, op) => {
            this.panAccumulatedPixels.x += pp, this.panAccumulatedPixels.y += op
          },
          rotate: (pp, op) => {
            this.rotationAccumulatedPixels.x += pp, this.rotationAccumulatedPixels.y += op
          },
          zoom: pp => {
            this.zoomAccumulatedPixels += pp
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

    function Pp(pp, op) {
      return isNaN(pp) ? op : pp
    }
    let Hp = (() => {
        var pp;
        let op, gp, Zp, Bp, lp, bp, Cp, ip, vp, Rp, Fp, Ap, yp, sp, Jp, Lp, kp, Mp, np, Xp, Wp, cp, Gp, Hp, Yp, xp, Qp, Ep, hp = Vp.c,
          tp = [],
          ep = [],
          fp = [],
          Kp = [],
          Np = [],
          po = [],
          oo = [],
          go = [],
          Zo = [],
          To = [],
          zo = [],
          Oo = [],
          Do = [],
          ao = [],
          Bo = [],
          Io = [],
          bo = [],
          jo = [],
          qo = [],
          Co = [],
          io = [],
          Uo = [],
          ro = [],
          Vo = [],
          vo = [],
          So = [],
          Ro = [],
          Fo = [],
          Ao = [],
          yo = [],
          so = [],
          Jo = [],
          Lo = [],
          ko = [],
          Mo = [],
          no = [],
          Xo = [],
          mo = [],
          Wo = [],
          co = [],
          Go = [],
          wo = [],
          Po = [],
          Ho = [],
          uo = [],
          Yo = [],
          xo = [];
        return pp = class extends hp {
          get target() {
            return this.kl
          }
          set target(pp) {
            this.setTarget(pp)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(pp) {
            pp && this.setTarget(pp)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(pp) {
            this.setPosition(pp)
          }
          set upVector(pp) {
            this._upToYMatrix || (this._yToUpMatrix = new Dp.c, this._upToYMatrix = new Dp.c, this._upVector = Dp.r.Zero()), pp.normalize(), this._upVector.Ix(pp), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            Dp.c.RotationAlignToRef(Dp.r.UpReadOnly, this._upVector, this._yToUpMatrix), Dp.c.RotationAlignToRef(this._upVector, Dp.r.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const pp = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(pp) < this._rotationEpsilon ? 0 : pp
          }
          set inertialAlphaOffset(pp) {
            this._inertialAlphaOffset = pp, 0 === pp && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const pp = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(pp) < this._rotationEpsilon ? 0 : pp
          }
          set inertialBetaOffset(pp) {
            this._inertialBetaOffset = pp, 0 === pp && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const pp = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(pp) < this._rotationEpsilon ? 0 : pp
          }
          set inertialRadiusOffset(pp) {
            this._inertialRadiusOffset = pp, 0 === pp && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(pp) {
            this._panningInertia = pp, this.movement && (this.movement.panInertia = pp)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(pp) {
            this._inertia = pp, this.movement && (this.movement.rotationInertia = pp, this.movement.zoomInertia = pp)
          }
          get angularSensibilityX() {
            const pp = this.inputs.attached.pointers;
            return pp ? pp.angularSensibilityX : 0
          }
          set angularSensibilityX(pp) {
            const op = this.inputs.attached.pointers;
            op && (op.angularSensibilityX = pp)
          }
          get angularSensibilityY() {
            const pp = this.inputs.attached.pointers;
            return pp ? pp.angularSensibilityY : 0
          }
          set angularSensibilityY(pp) {
            const op = this.inputs.attached.pointers;
            op && (op.angularSensibilityY = pp)
          }
          get pinchPrecision() {
            const pp = this.inputs.attached.pointers;
            return pp ? pp.pinchPrecision : 0
          }
          set pinchPrecision(pp) {
            const op = this.inputs.attached.pointers;
            op && (op.pinchPrecision = pp)
          }
          get pinchDeltaPercentage() {
            const pp = this.inputs.attached.pointers;
            return pp ? pp.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(pp) {
            const op = this.inputs.attached.pointers;
            op && (op.pinchDeltaPercentage = pp)
          }
          get useNaturalPinchZoom() {
            const pp = this.inputs.attached.pointers;
            return !!pp && pp.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(pp) {
            const op = this.inputs.attached.pointers;
            op && (op.useNaturalPinchZoom = pp)
          }
          get panningSensibility() {
            const pp = this.inputs.attached.pointers;
            return pp ? pp.panningSensibility : 0
          }
          set panningSensibility(pp) {
            const op = this.inputs.attached.pointers;
            op && (op.panningSensibility = pp)
          }
          get keysUp() {
            const pp = this.inputs.attached.keyboard;
            return pp ? pp.keysUp : []
          }
          set keysUp(pp) {
            const op = this.inputs.attached.keyboard;
            op && (op.keysUp = pp)
          }
          get keysDown() {
            const pp = this.inputs.attached.keyboard;
            return pp ? pp.keysDown : []
          }
          set keysDown(pp) {
            const op = this.inputs.attached.keyboard;
            op && (op.keysDown = pp)
          }
          get keysLeft() {
            const pp = this.inputs.attached.keyboard;
            return pp ? pp.keysLeft : []
          }
          set keysLeft(pp) {
            const op = this.inputs.attached.keyboard;
            op && (op.keysLeft = pp)
          }
          get keysRight() {
            const pp = this.inputs.attached.keyboard;
            return pp ? pp.keysRight : []
          }
          set keysRight(pp) {
            const op = this.inputs.attached.keyboard;
            op && (op.keysRight = pp)
          }
          get wheelPrecision() {
            const pp = this.inputs.attached.mousewheel;
            return pp ? pp.wheelPrecision : 0
          }
          set wheelPrecision(pp) {
            const op = this.inputs.attached.mousewheel;
            op && (op.wheelPrecision = pp)
          }
          get zoomToMouseLocation() {
            const pp = this.inputs.attached.mousewheel;
            return !!pp && pp.zoomToMouseLocation
          }
          set zoomToMouseLocation(pp) {
            const op = this.inputs.attached.mousewheel;
            op && (op.zoomToMouseLocation = pp)
          }
          get wheelDeltaPercentage() {
            const pp = this.inputs.attached.mousewheel;
            return pp ? pp.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(pp) {
            const op = this.inputs.attached.mousewheel;
            op && (op.wheelDeltaPercentage = pp)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(pp) {
            this._useCtrlForPanningInternal = pp;
            const op = this.movement.input,
              gp = op.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !pp && gp ? op.inputMap.splice(op.inputMap.indexOf(gp), 1) : pp && !gp && op.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const Zp = op.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !pp && Zp ? op.inputMap.splice(op.inputMap.indexOf(Zp), 1) : pp && !Zp && op.addEntry({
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
          set _panningMouseButton(pp) {
            this._panningMouseButtonInternal = pp;
            const op = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            op && (op.button = pp)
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
          set useBouncingBehavior(pp) {
            pp !== this.useBouncingBehavior && (pp ? (this._bouncingBehavior = new Up, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(pp) {
            pp !== this.useFramingBehavior && (pp ? (this._framingBehavior = new rp, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(pp) {
            pp !== this.useAutoRotationBehavior && (pp ? (this._autoRotationBehavior = new qp, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(pp, op, gp, Zp, zp, ap) {
            var Bp;
            let Ip = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(pp, Dp.r.Zero(), ap, Ip), Bp = this, this.alpha = ((0, Tp.n)(this, tp), (0, Tp.n)(this, ep, void 0)), this.beta = ((0, Tp.n)(this, fp), (0, Tp.n)(this, Kp, void 0)), this.radius = ((0, Tp.n)(this, Np), (0, Tp.n)(this, po, void 0)), this.overrideCloneAlphaBetaRadius = ((0, Tp.n)(this, oo), (0, Tp.n)(this, go, void 0)), this.kl = ((0, Tp.n)(this, Zo), (0, Tp.n)(this, To, void 0)), this._targetHost = ((0, Tp.n)(this, zo), (0, Tp.n)(this, Oo, void 0)), this._upToYMatrix = (0, Tp.n)(this, Do), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, Tp.n)(this, ao, null), this.upperAlphaLimit = ((0, Tp.n)(this, Bo), (0, Tp.n)(this, Io, null)), this.lowerBetaLimit = ((0, Tp.n)(this, bo), (0, Tp.n)(this, jo, .01)), this.upperBetaLimit = ((0, Tp.n)(this, qo), (0, Tp.n)(this, Co, Math.PI - .01)), this.lowerRadiusLimit = ((0, Tp.n)(this, io), (0, Tp.n)(this, Uo, null)), this.upperRadiusLimit = ((0, Tp.n)(this, ro), (0, Tp.n)(this, Vo, null)), this.lowerTargetYLimit = ((0, Tp.n)(this, vo), (0, Tp.n)(this, So, -1 / 0)), this.inertialPanningX = ((0, Tp.n)(this, Ro), (0, Tp.n)(this, Fo, 0)), this.inertialPanningY = ((0, Tp.n)(this, Ao), (0, Tp.n)(this, yo, 0)), this.pinchToPanMaxDistance = ((0, Tp.n)(this, so), (0, Tp.n)(this, Jo, 20)), this.panningDistanceLimit = ((0, Tp.n)(this, Lo), (0, Tp.n)(this, ko, null)), this.panningOriginTarget = ((0, Tp.n)(this, Mo), (0, Tp.n)(this, no, Dp.r.Zero())), this._panningInertia = ((0, Tp.n)(this, Xo), .9), this._inertia = .9, this.zoomOnFactor = (0, Tp.n)(this, mo, 1), this.targetScreenOffset = ((0, Tp.n)(this, Wo), (0, Tp.n)(this, co, Dp.n.Zero())), this.allowUpsideDown = ((0, Tp.n)(this, Go), (0, Tp.n)(this, wo, !0)), this.useInputToRestoreState = ((0, Tp.n)(this, Po), (0, Tp.n)(this, Ho, !0)), this.restoreStateInterpolationFactor = ((0, Tp.n)(this, uo), (0, Tp.n)(this, Yo, 0)), this._currentInterpolationFactor = ((0, Tp.n)(this, xo), 0), this._viewMatrix = new Dp.c, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new Dp.r(1, 1, 0), this._transformedDirection = new Dp.r, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new Op.d, this.checkCollisions = !1, this.collisionRadius = new Dp.r(.5, .5, .5), this._previousPosition = Dp.r.Zero(), this._collisionVelocity = Dp.r.Zero(), this._newPosition = Dp.r.Zero(), this._computationVector = Dp.r.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new Dp.r(NaN, NaN, NaN), this._goalTargetScreenOffset = new Dp.n(NaN, NaN), this._onCollisionPositionChange = function(pp, op) {
              let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              gp ? (Bp.setPosition(op), Bp.zq && Bp.zq(gp)) : Bp._previousPosition.Ix(Bp._position);
              const Zp = Math.cos(Bp.alpha),
                Tp = Math.sin(Bp.alpha),
                zp = Math.cos(Bp.beta);
              let Op = Math.sin(Bp.beta);
              0 === Op && (Op = 1e-4);
              const Dp = Bp._getTargetPosition();
              Bp._computationVector.lgp(Bp.radius * Zp * Op, Bp.radius * zp, Bp.radius * Tp * Op), Dp.addToRef(Bp._computationVector, Bp._newPosition), Bp._position.Ix(Bp._newPosition);
              let ap = Bp.upVector;
              Bp.allowUpsideDown && Bp.beta < 0 && (ap = ap.clone(), ap = ap.pj()), Bp._computeViewMatrix(Bp._position, Dp, ap), Bp._viewMatrix.addAtIndex(12, Bp.targetScreenOffset.x), Bp._viewMatrix.addAtIndex(13, Bp.targetScreenOffset.y), Bp._collisionTriggered = !1
            }, this.kl = Dp.r.Zero(), zp && this.setTarget(zp), this.alpha = op, this.beta = gp, this.radius = Zp, this.getViewMatrix(), this.inputs = new mp(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new wp(this.rK(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.kl = new Dp.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = Dp.n.Zero()
          }
          _updateCache(pp) {
            pp || super._updateCache(), this._cache.kl.Ix(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.Ix(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const pp = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? pp.addToRef(this._targetBoundingCenter, this.kl) : this.kl.Ix(pp)
            }
            const pp = this._getLockedTargetPosition();
            return pp || this.kl
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > jp.d && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              zp = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != zp ? this._currentInterpolationFactor = zp : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = Pp(pp, this._goalAlpha), this._goalBeta = Pp(op, this._goalBeta), this._goalRadius = Pp(gp, this._goalRadius), this._goalTarget.set(Pp(Zp.x, this._goalTarget.x), Pp(Zp.y, this._goalTarget.y), Pp(Zp.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(Pp(Tp.x, this._goalTargetScreenOffset.x), Pp(Tp.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, ap.d)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, ap.d)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, ap.d)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, ap.d)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.kl.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(pp, op) {
            let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const Tp = arguments;
            op = Sp.f.BackCompatCameraNoPreventDefault(Tp), this._useCtrlForPanning = gp, this._panningMouseButton = Zp, "boolean" === typeof Tp[0] && (Tp.length > 1 && (this._useCtrlForPanning = Tp[1]), Tp.length > 2 && (this._panningMouseButton = Tp[2])), this.inputs.attachElement(op), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(pp, op, gp) {
            const Zp = this.invertRotation ? -1 : 1;
            let Tp = pp * this._calculateHandednessMultiplier();
            this.beta < 0 && (Tp *= -1), this.alpha += Tp * Zp, this.beta += op * Zp, this.radius -= gp
          }
          _applyPanDelta(pp, op) {
            const gp = Dp.l.Gy[0].lgp(pp, op, op);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), gp.multiplyInPlace(this.panningAxis), Dp.r.TransformNormalToRef(gp, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const pp = this.upVector,
                op = Dp.r.CrossToRef(this._transformedDirection, pp, this._transformedDirection);
              Dp.r.CrossToRef(pp, op, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.kl);
                Dp.r.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.kl.Ix(this._transformedDirection)
              } else {
                if (this.parent) {
                  const pp = Dp.l.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(pp), pp.transposeToRef(pp), Dp.r.TransformCoordinatesToRef(this._transformedDirection, pp, this._transformedDirection)
                }
                this.kl.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let pp = !1;
            this.movement.computeCurrentFrameDeltas();
            const op = this.movement.rotationDeltaCurrentFrame,
              gp = this.movement.zoomDeltaCurrentFrame,
              Zp = this.movement.panDeltaCurrentFrame;
            if (0 === op.x && 0 === op.y && 0 === gp && 0 === Zp.x && 0 === Zp.y || (pp = !0, 0 === op.x && 0 === op.y && 0 === gp || this._applyRotationAndZoomDelta(op.x, op.y, gp), 0 === Zp.x && 0 === Zp.y || this._applyPanDelta(Zp.x, Zp.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), pp = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const op = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < op && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < op && (this.inertialPanningY = 0), pp = !0
            }
            if (pp) this.stopInterpolation();
            else if (this._isInterpolating) {
              let pp = !1;
              const op = this._scene.kU().getDeltaTime() / 1e3,
                gp = 1 - Math.pow(2, -op / this._currentInterpolationFactor),
                Zp = Pp(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const op = Dp.l.Gy[0].set(Pp(this._goalTarget.x, this.kl.x), Pp(this._goalTarget.y, this.kl.y), Pp(this._goalTarget.z, this.kl.z));
                Dp.r.LerpToRef(this.target, op, gp, this.kl), 10 * Dp.r.Distance(this.target, op) / Zp < jp.d ? (this._goalTarget.set(NaN, NaN, NaN), this.target.Ix(op), this.setTarget(this.target, !1, !0, !0)) : pp = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const op = Dp.d.RotationAlphaBetaGammaToRef(Pp(this._goalAlpha, this.alpha), Pp(this._goalBeta, this.beta), 0, Dp.l.Quaternion[0]),
                  Zp = Dp.d.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, Dp.l.Quaternion[1]),
                  Tp = Dp.d.SlerpToRef(Zp, op, gp, Dp.l.Quaternion[2]);
                Tp.normalize();
                const zp = Tp.toAlphaBetaGammaToRef(Dp.l.Gy[0]);
                if (this.alpha = zp.x, this.beta = zp.y, Tp.isApprox(op, jp.d / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const pp = op.toAlphaBetaGammaToRef(Dp.l.Gy[0]);
                  this.alpha = pp.x, this.beta = pp.y
                } else pp = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (Zp - this.radius) * gp, Math.abs(Zp / this.radius - 1) < jp.d ? (this._goalRadius = NaN, this.radius = Zp) : pp = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const op = Dp.l.Vector2[0].set(Pp(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), Pp(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                Dp.n.LerpToRef(this.targetScreenOffset, op, gp, this.targetScreenOffset), Dp.n.Distance(this.targetScreenOffset, op) < jp.d ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.Ix(op)) : pp = !0
              }
              this._isInterpolating = pp
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Dp.r.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const pp = this.alpha;
            var op, gp;
            this.alpha = function(pp) {
              let op = Math.PI / 2;
              return 0 === pp.x && 0 === pp.z || (op = Math.acos(pp.x / Math.sqrt(Math.pow(pp.x, 2) + Math.pow(pp.z, 2)))), pp.z < 0 && (op = 2 * Math.PI - op), op
            }(this._computationVector), this.beta = (op = this._computationVector.y, gp = this.radius, Math.acos(op / gp));
            const Zp = Math.round((pp - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * Zp * Math.PI, this._checkLimits()
          }
          setPosition(pp) {
            this._position.equals(pp) || (this._position.Ix(pp), this.rebuildAnglesAndRadius())
          }
          setTarget(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (Zp = this.overrideCloneAlphaBetaRadius ?? Zp, pp.computeWorldMatrix) op && pp.sK ? this._targetBoundingCenter = pp.sK().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, pp.computeWorldMatrix(), this._targetHost = pp, this.kl = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const op = pp,
                Zp = this._getTargetPosition();
              if (Zp && !gp && Zp.equals(op)) return;
              this._targetHost = null, this.kl = op, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            Zp || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const pp = Math.cos(this.alpha),
              op = Math.sin(this.alpha),
              gp = Math.cos(this.beta);
            let Zp = Math.sin(this.beta);
            0 === Zp && (Zp = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const Tp = this._getTargetPosition();
            if (this._computationVector.lgp(this.radius * pp * Zp, this.radius * gp, this.radius * op * Zp), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Dp.r.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), Tp.addToRef(this._computationVector, this._newPosition), this.rK().collisionsEnabled && this.checkCollisions) {
              const pp = this.rK().collisionCoordinator;
              this._collider || (this._collider = pp.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, pp.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.Ix(this._newPosition);
              let pp = this.upVector;
              this.allowUpsideDown && Zp < 0 && (pp = pp.pj()), this._computeViewMatrix(this._position, Tp, pp), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.Ix(Tp), this._viewMatrix
          }
          zoomOn(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            pp = pp || this.rK().meshes;
            const gp = Ip.c.MinMax(pp);
            let Zp = this._calculateLowerRadiusFromModelBoundingSphere(gp.min, gp.max);
            if (Zp = Math.max(Math.min(Zp, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = Zp * this.zoomOnFactor, this.mode === dp.c.ORTHOGRAPHIC_CAMERA) {
              const pp = this.rK().kU().getAspectRatio(this),
                op = Zp * this.zoomOnFactor / 2;
              this.orthoLeft = -op * pp, this.orthoRight = op * pp, this.orthoBottom = -op, this.orthoTop = op
            }
            this.focusOn({
              min: gp.min,
              max: gp.max,
              distance: Zp
            }, op)
          }
          focusOn(pp) {
            let op, gp, Zp = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === pp.min) {
              const Zp = pp || this.rK().meshes;
              op = Ip.c.MinMax(Zp), gp = Dp.r.Distance(op.min, op.max)
            } else {
              op = pp, gp = pp.distance
            }
            this.kl = Ip.c.Center(op), Zp || (this.maxZ = 2 * gp)
          }
          createRigCamera(op, gp) {
            let Zp = 0;
            switch (this.cameraRigMode) {
              case dp.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case dp.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case dp.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case dp.c.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case dp.c.RIG_MODE_VR:
                Zp = this._cameraRigParams.stereoHalfAngle * (0 === gp ? 1 : -1);
                break;
              case dp.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                Zp = this._cameraRigParams.stereoHalfAngle * (0 === gp ? -1 : 1)
            }
            const Tp = new pp(op, this.alpha + Zp, this.beta, this.radius, this.kl, this.rK());
            return Tp._cameraRigParams = {}, Tp.isRigCamera = !0, Tp.rigParent = this, Tp.upVector = this.upVector, Tp.mode = this.mode, Tp.orthoLeft = this.orthoLeft, Tp.orthoRight = this.orthoRight, Tp.orthoBottom = this.orthoBottom, Tp.orthoTop = this.orthoTop, Tp
          }
          _updateRigCameras() {
            const pp = this._rigCameras[0],
              op = this._rigCameras[1];
            switch (pp.beta = op.beta = this.beta, this.cameraRigMode) {
              case dp.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case dp.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case dp.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case dp.c.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case dp.c.RIG_MODE_VR:
                pp.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, op.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case dp.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                pp.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, op.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(pp, op) {
            let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const Zp = Dp.r.Distance(pp, op),
              Tp = this.rK().kU().getAspectRatio(this),
              zp = Math.tan(this.fov / 2),
              Op = zp * Tp,
              ap = .5 * Zp * gp,
              Bp = ap * Math.sqrt(1 + 1 / (Op * Op)),
              Ip = ap * Math.sqrt(1 + 1 / (zp * zp));
            return Math.max(Bp, Ip)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const Op = "function" === typeof Symbol && Symbol.metadata ? Object.create(hp[Symbol.metadata] ?? null) : void 0;
          op = [(0, zp.J)()], gp = [(0, zp.J)()], Zp = [(0, zp.J)()], Bp = [(0, zp.J)()], lp = [(0, zp.I)("target")], bp = [(0, zp.A)("targetHost")], Cp = [(0, zp.J)()], ip = [(0, zp.J)()], vp = [(0, zp.J)()], Rp = [(0, zp.J)()], Fp = [(0, zp.J)()], Ap = [(0, zp.J)()], yp = [(0, zp.J)()], sp = [(0, zp.J)()], Jp = [(0, zp.J)()], Lp = [(0, zp.J)()], kp = [(0, zp.J)()], Mp = [(0, zp.J)()], np = [(0, zp.J)()], Xp = [(0, zp.J)()], Wp = [(0, zp.I)()], cp = [(0, zp.J)()], Gp = [(0, zp.J)()], Hp = [(0, zp.J)()], Yp = [(0, zp.H)()], xp = [(0, zp.J)()], Qp = [(0, zp.J)()], Ep = [(0, zp.J)()], (0, Tp.j)(pp, null, Cp, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: pp => "inertialAlphaOffset" in pp,
              get: pp => pp.inertialAlphaOffset
            },
            metadata: Op
          }, null, tp), (0, Tp.j)(pp, null, ip, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: pp => "inertialBetaOffset" in pp,
              get: pp => pp.inertialBetaOffset
            },
            metadata: Op
          }, null, tp), (0, Tp.j)(pp, null, vp, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: pp => "inertialRadiusOffset" in pp,
              get: pp => pp.inertialRadiusOffset
            },
            metadata: Op
          }, null, tp), (0, Tp.j)(pp, null, cp, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: pp => "panningInertia" in pp,
              get: pp => pp.panningInertia
            },
            metadata: Op
          }, null, tp), (0, Tp.j)(pp, null, Gp, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: pp => "zoomToMouseLocation" in pp,
              get: pp => pp.zoomToMouseLocation
            },
            metadata: Op
          }, null, tp), (0, Tp.j)(null, null, op, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: pp => "alpha" in pp,
              get: pp => pp.alpha,
              set: (pp, op) => {
                pp.alpha = op
              }
            },
            metadata: Op
          }, ep, fp), (0, Tp.j)(null, null, gp, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: pp => "beta" in pp,
              get: pp => pp.beta,
              set: (pp, op) => {
                pp.beta = op
              }
            },
            metadata: Op
          }, Kp, Np), (0, Tp.j)(null, null, Zp, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: pp => "radius" in pp,
              get: pp => pp.radius,
              set: (pp, op) => {
                pp.radius = op
              }
            },
            metadata: Op
          }, po, oo), (0, Tp.j)(null, null, Bp, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: pp => "overrideCloneAlphaBetaRadius" in pp,
              get: pp => pp.overrideCloneAlphaBetaRadius,
              set: (pp, op) => {
                pp.overrideCloneAlphaBetaRadius = op
              }
            },
            metadata: Op
          }, go, Zo), (0, Tp.j)(null, null, lp, {
            kind: "field",
            name: "kl",
            static: !1,
            private: !1,
            access: {
              has: pp => "kl" in pp,
              get: pp => pp.kl,
              set: (pp, op) => {
                pp.kl = op
              }
            },
            metadata: Op
          }, To, zo), (0, Tp.j)(null, null, bp, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: pp => "_targetHost" in pp,
              get: pp => pp._targetHost,
              set: (pp, op) => {
                pp._targetHost = op
              }
            },
            metadata: Op
          }, Oo, Do), (0, Tp.j)(null, null, Rp, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: pp => "lowerAlphaLimit" in pp,
              get: pp => pp.lowerAlphaLimit,
              set: (pp, op) => {
                pp.lowerAlphaLimit = op
              }
            },
            metadata: Op
          }, ao, Bo), (0, Tp.j)(null, null, Fp, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: pp => "upperAlphaLimit" in pp,
              get: pp => pp.upperAlphaLimit,
              set: (pp, op) => {
                pp.upperAlphaLimit = op
              }
            },
            metadata: Op
          }, Io, bo), (0, Tp.j)(null, null, Ap, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: pp => "lowerBetaLimit" in pp,
              get: pp => pp.lowerBetaLimit,
              set: (pp, op) => {
                pp.lowerBetaLimit = op
              }
            },
            metadata: Op
          }, jo, qo), (0, Tp.j)(null, null, yp, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: pp => "upperBetaLimit" in pp,
              get: pp => pp.upperBetaLimit,
              set: (pp, op) => {
                pp.upperBetaLimit = op
              }
            },
            metadata: Op
          }, Co, io), (0, Tp.j)(null, null, sp, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: pp => "lowerRadiusLimit" in pp,
              get: pp => pp.lowerRadiusLimit,
              set: (pp, op) => {
                pp.lowerRadiusLimit = op
              }
            },
            metadata: Op
          }, Uo, ro), (0, Tp.j)(null, null, Jp, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: pp => "upperRadiusLimit" in pp,
              get: pp => pp.upperRadiusLimit,
              set: (pp, op) => {
                pp.upperRadiusLimit = op
              }
            },
            metadata: Op
          }, Vo, vo), (0, Tp.j)(null, null, Lp, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: pp => "lowerTargetYLimit" in pp,
              get: pp => pp.lowerTargetYLimit,
              set: (pp, op) => {
                pp.lowerTargetYLimit = op
              }
            },
            metadata: Op
          }, So, Ro), (0, Tp.j)(null, null, kp, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: pp => "inertialPanningX" in pp,
              get: pp => pp.inertialPanningX,
              set: (pp, op) => {
                pp.inertialPanningX = op
              }
            },
            metadata: Op
          }, Fo, Ao), (0, Tp.j)(null, null, Mp, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: pp => "inertialPanningY" in pp,
              get: pp => pp.inertialPanningY,
              set: (pp, op) => {
                pp.inertialPanningY = op
              }
            },
            metadata: Op
          }, yo, so), (0, Tp.j)(null, null, np, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: pp => "pinchToPanMaxDistance" in pp,
              get: pp => pp.pinchToPanMaxDistance,
              set: (pp, op) => {
                pp.pinchToPanMaxDistance = op
              }
            },
            metadata: Op
          }, Jo, Lo), (0, Tp.j)(null, null, Xp, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: pp => "panningDistanceLimit" in pp,
              get: pp => pp.panningDistanceLimit,
              set: (pp, op) => {
                pp.panningDistanceLimit = op
              }
            },
            metadata: Op
          }, ko, Mo), (0, Tp.j)(null, null, Wp, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: pp => "panningOriginTarget" in pp,
              get: pp => pp.panningOriginTarget,
              set: (pp, op) => {
                pp.panningOriginTarget = op
              }
            },
            metadata: Op
          }, no, Xo), (0, Tp.j)(null, null, Hp, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: pp => "zoomOnFactor" in pp,
              get: pp => pp.zoomOnFactor,
              set: (pp, op) => {
                pp.zoomOnFactor = op
              }
            },
            metadata: Op
          }, mo, Wo), (0, Tp.j)(null, null, Yp, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: pp => "targetScreenOffset" in pp,
              get: pp => pp.targetScreenOffset,
              set: (pp, op) => {
                pp.targetScreenOffset = op
              }
            },
            metadata: Op
          }, co, Go), (0, Tp.j)(null, null, xp, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: pp => "allowUpsideDown" in pp,
              get: pp => pp.allowUpsideDown,
              set: (pp, op) => {
                pp.allowUpsideDown = op
              }
            },
            metadata: Op
          }, wo, Po), (0, Tp.j)(null, null, Qp, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: pp => "useInputToRestoreState" in pp,
              get: pp => pp.useInputToRestoreState,
              set: (pp, op) => {
                pp.useInputToRestoreState = op
              }
            },
            metadata: Op
          }, Ho, uo), (0, Tp.j)(null, null, Ep, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: pp => "restoreStateInterpolationFactor" in pp,
              get: pp => pp.restoreStateInterpolationFactor,
              set: (pp, op) => {
                pp.restoreStateInterpolationFactor = op
              }
            },
            metadata: Op
          }, Yo, xo), Op && Object.defineProperty(pp, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Op
          })
        })(), pp
      })(),
      Yp = !1;
    Yp || (Yp = !0, Bp.e.AddNodeConstructor("ArcRotateCamera", ((pp, op) => () => new Hp(pp, 0, 0, 1, Dp.r.Zero(), op))), (0, Wp.g)("BABYLON.ArcRotateCamera", Hp))
  },
  44485: (pp, op, gp) => {
    gp.d(op, {
      c: () => dp
    });
    var Zp = gp(42356),
      Tp = gp(42358),
      zp = gp(42197),
      Op = gp(42311),
      Dp = gp(42350),
      ap = gp(44493),
      Bp = gp(42347),
      Ip = gp(42143),
      lp = gp(42378),
      bp = gp(42136),
      jp = gp(42162),
      qp = gp(42398),
      Cp = gp(42373),
      ip = gp(42421);
    var Up = gp(42199);
    let rp = !1;
    let dp = (() => {
        var pp;
        let op, gp, Bp, dp, Vp, vp, Sp, Rp, Fp, Ap = Dp.c,
          yp = [],
          sp = [],
          Jp = [],
          Lp = [],
          kp = [],
          Mp = [],
          np = [],
          Xp = [],
          mp = [],
          Wp = [],
          cp = [],
          Gp = [],
          wp = [],
          Pp = [],
          Hp = [];
        return pp = class extends Ap {
          set boundingBoxSize(pp) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(pp)) return;
            this._boundingBoxSize = pp;
            const op = this.rK();
            op && op.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(pp) {
            this._rotationY = pp, this.setReflectionTextureMatrix(Op.c.RotationY(this._rotationY))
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
          constructor(pp, op) {
            let gp, Tp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Dp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Bp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              lp = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              dp = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              Vp = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              vp = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Sp = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              Rp = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              Fp = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              Ap = arguments.length > 13 ? arguments[13] : void 0,
              Yp = arguments.length > 14 ? arguments[14] : void 0;
            super(op), this._delayedOnLoad = (0, Zp.n)(this, yp), this.onLoadObservable = new Ip.d, this.url = (0, Zp.n)(this, sp, void 0), this.boundingBoxPosition = ((0, Zp.n)(this, Jp), (0, Zp.n)(this, Lp, Op.r.Zero())), this._boundingBoxSize = (0, Zp.n)(this, kp), this._rotationY = 0, this._files = (0, Zp.n)(this, Mp, null), this._forcedExtension = ((0, Zp.n)(this, np), (0, Zp.n)(this, Xp, null)), this._extensions = ((0, Zp.n)(this, mp), (0, Zp.n)(this, Wp, null)), this._textureMatrix = ((0, Zp.n)(this, cp), (0, Zp.n)(this, Gp, void 0)), this._textureMatrixRefraction = ((0, Zp.n)(this, wp), (0, Zp.n)(this, Pp, new Op.c)), this._format = (0, Zp.n)(this, Hp), this._buffer = null, rp || (rp = !0, Up.d.prototype._partialLoadFile = function(pp, op, gp, Zp) {
              let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(pp, (pp => {
                gp[op] = pp, gp._internalCount++, 6 === gp._internalCount && Zp(gp)
              }), void 0, void 0, !0, ((pp, op) => {
                Tp && pp && Tp(pp.status + " " + pp.statusText, op)
              }))
            }, Up.d.prototype._cascadeLoadFiles = function(pp, op, gp) {
              let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const Tp = [];
              Tp._internalCount = 0;
              for (let zp = 0; zp < 6; zp++) this._partialLoadFile(gp[zp], zp, Tp, op, Zp)
            }, Up.d.prototype._cascadeLoadImgs = function(pp, op, gp, Zp) {
              let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                zp = arguments.length > 5 ? arguments[5] : void 0;
              const Op = [];
              Op._internalCount = 0;
              for (let Dp = 0; Dp < 6; Dp++) this._partialLoadImg(Zp[Dp], Dp, Op, pp, op, gp, Tp, zp)
            }, Up.d.prototype._partialLoadImg = function(pp, op, gp, Zp, Tp, zp) {
              let Op = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                Dp = arguments.length > 7 ? arguments[7] : void 0;
              const ap = (0, Cp.c)();
              (0, qp.l)(pp, (pp => {
                gp[op] = pp, gp._internalCount++, Zp && Zp.removePendingData(ap), 6 === gp._internalCount && zp && zp(Tp, gp)
              }), ((pp, op) => {
                Zp && Zp.removePendingData(ap), Op && Op(pp, op)
              }), Zp ? Zp.offlineProvider : null, Dp), Zp && Zp.addPendingData(ap)
            }, Up.d.prototype.createCubeTextureBase = function(pp, op, gp, Zp) {
              let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                Op = arguments.length > 6 ? arguments[6] : void 0,
                Dp = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                ap = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                Bp = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                Ip = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                lp = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                qp = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                Cp = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                Up = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                rp = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const dp = lp || new bp.d(this, 7);
              dp.isCube = !0, dp.url = pp, dp.generateMipMaps = !Zp, dp._lodGenerationScale = Bp, dp._lodGenerationOffset = Ip, dp._useSRGBBuffer = !!Up && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!Zp), dp !== lp && (dp.label = pp.substring(0, 60)), this._doNotHandleContextLost || (dp._extension = Dp, dp._files = gp, dp._buffer = rp);
              const Vp = pp;
              this._transformTextureUrl && !lp && (pp = this._transformTextureUrl(pp));
              const vp = Dp ?? function(pp) {
                  const op = pp.split("?")[0],
                    gp = op.lastIndexOf(".");
                  return gp > -1 ? op.substring(gp).toLowerCase() : ""
                }(pp),
                Sp = (0, ip.b)(vp),
                Rp = (pp, op) => {
                  dp.dispose(), zp ? zp(pp, op) : pp && jp.c.Warn(pp)
                },
                Fp = (zp, lp) => {
                  pp === Vp ? zp && Rp(zp.status + " " + zp.statusText, lp) : (jp.c.Warn(`Failed to load ${pp}, falling back to the ${Vp}`), this.createCubeTextureBase(Vp, op, gp, !!Zp, Tp, Rp, Op, Dp, ap, Bp, Ip, dp, qp, Cp, Up, rp))
                };
              if (Sp) Sp.then((Zp => {
                const zp = pp => {
                  qp && qp(dp, pp), Zp.loadCubeData(pp, dp, ap, Tp, ((pp, op) => {
                    Rp(pp, op)
                  }))
                };
                rp ? zp(rp) : gp && 6 === gp.length ? Zp.supportCascades ? this._cascadeLoadFiles(op, (pp => zp(pp.map((pp => new Uint8Array(pp))))), gp, Rp) : Rp("Textures type does not support cascades.") : this._loadFile(pp, (pp => zp(new Uint8Array(pp))), void 0, op ? op.offlineProvider || null : void 0, !0, Fp)
              }));
              else {
                if (!gp || 0 === gp.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(op, dp, ((pp, op) => {
                  Cp && Cp(pp, op)
                }), gp, Rp)
              }
              return this._internalTexturesCache.push(dp), dp
            }), this.name = pp, this.url = pp, this._noMipmap = zp, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Op.c.Identity(), this.coordinatesMode = ap.d.CUBIC_MODE;
            let xp = null;
            null === Tp || Array.isArray(Tp) ? (this._noMipmap = zp, this._format = dp, this._createPolynomials = Sp, gp = Tp, this._loaderOptions = Ap, this._useSRGBBuffer = Yp, this._lodScale = Rp, this._lodOffset = Fp) : (gp = Tp.extensions ?? null, this._noMipmap = Tp.noMipmap ?? !1, Dp = Tp.files ?? null, xp = Tp.buffer ?? null, this._format = Tp.format ?? 5, Vp = Tp.prefiltered ?? !1, vp = Tp.forcedExtension ?? null, this._createPolynomials = Tp.createPolynomials ?? !1, this._lodScale = Tp.lodScale ?? .8, this._lodOffset = Tp.lodOffset ?? 0, this._loaderOptions = Tp.loaderOptions, this._useSRGBBuffer = Tp.useSRGBBuffer, this._sphericalPolynomialTargetSize = Tp.sphericalPolynomialTargetSize ?? 0, Bp = Tp.onLoad ?? null, lp = Tp.onError ?? null), (pp || Dp) && this.updateURL(pp, vp, Bp, Vp, lp, gp, this.rK()?.useDelayedTextureLoading, Dp, xp)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Op = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              Dp = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              ap = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = pp), this.url = pp, op && (this._forcedExtension = op);
            const Bp = pp.lastIndexOf("."),
              Ip = op || (Bp > -1 ? pp.substring(Bp).toLowerCase() : ""),
              lp = 0 === Ip.indexOf(".dds"),
              bp = 0 === Ip.indexOf(".env"),
              jp = 0 === Ip.indexOf(".basis");
            if (bp ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = Zp, Zp && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), Dp) this._files = Dp;
            else if (jp || bp || lp || zp || (zp = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, zp) {
              for (let op = 0; op < zp.length; op++) this._files.push(pp + zp[op]);
              this._extensions = zp
            }
            this._buffer = ap, Op ? (this.delayLoadState = 4, this._delayedOnLoad = gp, this._delayedOnError = Tp) : this._loadTexture(gp, Tp)
          }
          delayLoad(pp) {
            4 === this.delayLoadState && (pp && (this._forcedExtension = pp), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(pp) {
            if (pp.updateFlag === this._textureMatrix.updateFlag) return;
            if (pp.isIdentity() !== this._textureMatrix.isIdentity() && this.rK()?.markAllMaterialsAsDirty(1, (pp => -1 !== pp.getActiveTextures().indexOf(this))), this._textureMatrix = pp, !this.rK()?.useRightHandedSystem) return;
            const op = Op.l.Gy[0],
              gp = Op.l.Quaternion[0],
              Zp = Op.l.Gy[1];
            this._textureMatrix.decompose(op, gp, Zp), gp.z *= -1, gp.w *= -1, Op.c.ComposeToRef(op, gp, Zp, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.rK()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const gp = this.rK(),
              Zp = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const Tp = () => {
                this.onLoadObservable.notifyObservers(this), Zp && (Zp.dispose(), this.rK()?.markAllMaterialsAsDirty(1)), pp && pp()
              },
              Op = (pp, gp) => {
                this._loadingError = !0, this._errorObject = {
                  message: pp,
                  exception: gp
                }, op && op(pp, gp), ap.d.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? zp.d.SetImmediate((() => Tp())) : this._texture.onLoadedObservable.add((() => Tp())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, gp, this._lodScale, this._lodOffset, pp, Op, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, gp, this._files, this._noMipmap, pp, Op, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let op = 0;
            const gp = this.irradianceTexture,
              Zp = lp.d.Clone((() => {
                const gp = new pp(this.url, this.rK() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return op = gp.uniqueId, gp
              }), this);
            return Zp.uniqueId = op, gp && !this.irradianceTexture && (this.irradianceTexture = gp), Zp
          }
        }, (() => {
          const zp = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ap[Symbol.metadata] ?? null) : void 0;
          op = [(0, Tp.J)()], gp = [(0, Tp.I)()], Bp = [(0, Tp.I)()], dp = [(0, Tp.J)("rotationY")], Vp = [(0, Tp.J)("files")], vp = [(0, Tp.J)("forcedExtension")], Sp = [(0, Tp.J)("extensions")], Rp = [(0, Tp.w)("textureMatrix")], Fp = [(0, Tp.w)("textureMatrixRefraction")], (0, Zp.j)(pp, null, Bp, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: pp => "boundingBoxSize" in pp,
              get: pp => pp.boundingBoxSize
            },
            metadata: zp
          }, null, yp), (0, Zp.j)(pp, null, dp, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: pp => "rotationY" in pp,
              set: (pp, op) => {
                pp.rotationY = op
              }
            },
            metadata: zp
          }, null, yp), (0, Zp.j)(null, null, op, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: pp => "url" in pp,
              get: pp => pp.url,
              set: (pp, op) => {
                pp.url = op
              }
            },
            metadata: zp
          }, sp, Jp), (0, Zp.j)(null, null, gp, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: pp => "boundingBoxPosition" in pp,
              get: pp => pp.boundingBoxPosition,
              set: (pp, op) => {
                pp.boundingBoxPosition = op
              }
            },
            metadata: zp
          }, Lp, kp), (0, Zp.j)(null, null, Vp, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: pp => "_files" in pp,
              get: pp => pp._files,
              set: (pp, op) => {
                pp._files = op
              }
            },
            metadata: zp
          }, Mp, np), (0, Zp.j)(null, null, vp, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: pp => "_forcedExtension" in pp,
              get: pp => pp._forcedExtension,
              set: (pp, op) => {
                pp._forcedExtension = op
              }
            },
            metadata: zp
          }, Xp, mp), (0, Zp.j)(null, null, Sp, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: pp => "_extensions" in pp,
              get: pp => pp._extensions,
              set: (pp, op) => {
                pp._extensions = op
              }
            },
            metadata: zp
          }, Wp, cp), (0, Zp.j)(null, null, Rp, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: pp => "_textureMatrix" in pp,
              get: pp => pp._textureMatrix,
              set: (pp, op) => {
                pp._textureMatrix = op
              }
            },
            metadata: zp
          }, Gp, wp), (0, Zp.j)(null, null, Fp, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: pp => "_textureMatrixRefraction" in pp,
              get: pp => pp._textureMatrixRefraction,
              set: (pp, op) => {
                pp._textureMatrixRefraction = op
              }
            },
            metadata: zp
          }, Pp, Hp), zp && Object.defineProperty(pp, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zp
          })
        })(), pp
      })(),
      Vp = !1;

    function vp(pp, op, gp) {
      let Zp = "";
      for (const Tp of pp) Zp += Tp;
      return new dp(Zp, op, null, gp, pp)
    }

    function Sp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Zp = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Tp = op.useDelayedTextureLoading;
      op.useDelayedTextureLoading = !1;
      const zp = new dp(pp, op, null, !1, null, null, null, void 0, !0, gp, Zp);
      return op.useDelayedTextureLoading = Tp, zp
    }

    function Rp(pp, op, gp) {
      const Zp = lp.d.Parse((() => {
        let Zp = !1;
        return pp.prefiltered && (Zp = pp.prefiltered), new dp(gp + (pp.url ?? pp.name), op, pp.extensions, !1, pp.files || null, null, null, void 0, Zp, pp.forcedExtension)
      }), pp, op);
      if (pp.boundingBoxPosition && (Zp.boundingBoxPosition = Op.r.FromArray(pp.boundingBoxPosition)), pp.boundingBoxSize && (Zp.boundingBoxSize = Op.r.FromArray(pp.boundingBoxSize)), pp.animations)
        for (let Tp = 0; Tp < pp.animations.length; Tp++) {
          const op = pp.animations[Tp],
            gp = (0, Bp.e)("BABYLON.Animation");
          gp && Zp.animations.push(gp.Parse(op))
        }
      return Zp
    }
    Vp || (Vp = !0, dp.CreateFromImages = vp, dp.CreateFromPrefilteredData = Sp, dp.Parse = Rp, ap.d._CubeTextureParser = Rp, (0, Bp.g)("BABYLON.CubeTexture", dp))
  },
  44536: (pp, op, gp) => {
    gp.d(op, {
      e: () => Bp
    });
    var Zp = gp(42162),
      Tp = gp(44493),
      zp = gp(42247),
      Op = gp(42148),
      Dp = gp(42136);
    let ap = !1;
    class Bp extends Tp.d {
      constructor(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Bp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Ip = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          lp = arguments.length > 6 ? arguments[6] : void 0;
        const bp = !gp || gp._isScene;
        super(null, bp ? gp : gp?.ip, bp ? !Zp : gp, lp, Bp, void 0, void 0, void 0, void 0, Ip), ap || (ap = !0, Op.ThinEngine.prototype.createDynamicTexture = function(pp, op, gp, Zp) {
          const Tp = new Dp.d(this, 4);
          return Tp.baseWidth = pp, Tp.baseHeight = op, gp && (pp = this.needPOTTextures ? (0, zp.d)(pp, this._caps.maxTextureSize) : pp, op = this.needPOTTextures ? (0, zp.d)(op, this._caps.maxTextureSize) : op), Tp.width = pp, Tp.height = op, Tp.isReady = !1, Tp.generateMipMaps = gp, Tp.samplingMode = Zp, this.updateTextureSamplingMode(Zp, Tp), this._internalTexturesCache.push(Tp), Tp
        }, Op.ThinEngine.prototype.updateDynamicTexture = function(pp, op, gp) {
          let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Tp = arguments.length > 4 ? arguments[4] : void 0,
            zp = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!pp) return;
          const Op = this._gl,
            Dp = Op.TEXTURE_2D,
            ap = this._bindTextureDirectly(Dp, pp, !0, zp);
          this._unpackFlipY(void 0 === gp ? pp.invertY : gp), Zp && Op.pixelStorei(Op.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const Bp = this._getWebGLTextureType(pp.type),
            Ip = this._getInternalFormat(Tp || pp.format),
            lp = this._getRGBABufferInternalSizedFormat(pp.type, Ip);
          Op.texImage2D(Dp, 0, lp, Ip, Bp, op), pp.generateMipMaps && Op.generateMipmap(Dp), ap || this._bindTextureDirectly(Dp, null), Zp && Op.pixelStorei(Op.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), Tp && (pp.format = Tp), pp._dynamicTextureSource = op, pp._premulAlpha = Zp, pp.invertY = gp || !1, pp.isReady = !0
        }), this.name = pp, this.wrapU = Tp.d.CLAMP_ADDRESSMODE, this.wrapV = Tp.d.CLAMP_ADDRESSMODE, this._generateMipMaps = Zp;
        const jp = this._getEngine();
        if (!jp) return;
        if (op.getContext) this._canvas = op, this._ownCanvas = !1, this._texture = jp.createDynamicTexture(this._canvas.width, this._canvas.height, Zp, Bp);
        else {
          this._canvas = jp.createCanvas(1, 1), this._ownCanvas = !0;
          const pp = op;
          pp.width || 0 === pp.width ? this._texture = jp.createDynamicTexture(pp.width, pp.height, Zp, Bp) : this._texture = jp.createDynamicTexture(op, op, Zp, Bp)
        }
        const qp = this.getSize();
        this._canvas.width !== qp.width && (this._canvas.width = qp.width), this._canvas.height !== qp.height && (this._canvas.height = qp.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(pp) {
        this._canvas.width = pp.width, this._canvas.height = pp.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(pp.width, pp.height, this._generateMipMaps, this.samplingMode)
      }
      scale(pp) {
        const op = this.getSize();
        op.width *= pp, op.height *= pp, this._recreate(op)
      }
      scaleTo(pp, op) {
        const gp = this.getSize();
        gp.width = pp, gp.height = op, this._recreate(gp)
      }
      getContext() {
        return this._context
      }
      clear(pp) {
        const op = this.getSize();
        pp && (this._context.fillStyle = pp), this._context.clearRect(0, 0, op.width, op.height)
      }
      update(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === pp || pp, op, this._format || void 0, void 0, gp)
      }
      drawText(pp, op, gp, Zp, Tp, zp, Op) {
        let Dp = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const ap = this.getSize();
        if (zp && (this._context.fillStyle = zp, this._context.fillRect(0, 0, ap.width, ap.height)), this._context.font = Zp, null === op || void 0 === op) {
          const gp = this._context.measureText(pp);
          op = (ap.width - gp.width) / 2
        }
        if (null === gp || void 0 === gp) {
          const pp = parseInt(Zp.replace(/\D/g, ""));
          gp = ap.height / 2 + pp / 3.65
        }
        this._context.fillStyle = Tp || "", this._context.fillText(pp, op, gp), Dp && this.update(Op)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const pp = this.rK();
        if (!pp) return this;
        const op = this.getSize(),
          gp = new Bp(this.name, op, pp, this._generateMipMaps);
        return gp.hasAlpha = this.hasAlpha, gp.level = this.level, gp.wrapU = this.wrapU, gp.wrapV = this.wrapV, gp
      }
      serialize() {
        const pp = this.rK();
        pp && !pp.isReady() && Zp.c.Warn("The scene must be ready before serializing the dynamic texture");
        const op = super.serialize();
        return Bp._IsCanvasElement(this._canvas) && (op.base64String = this._canvas.toDataURL()), op.invertY = this._invertY, op.samplingMode = this.samplingMode, op
      }
      static _IsCanvasElement(pp) {
        return void 0 !== pp.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  44510: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(44493);
    class Tp extends Zp.d {
      get depth() {
        return this._depth
      }
      constructor(pp, op, gp, Tp, zp, Op) {
        let Dp = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          ap = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          Bp = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Zp.d.TRILINEAR_SAMPLINGMODE,
          Ip = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          lp = arguments.length > 10 ? arguments[10] : void 0,
          bp = arguments.length > 11 ? arguments[11] : void 0;
        super(null, Op, !Dp, ap), this.format = zp, this._texture = Op.kU().createRawTexture2DArray(pp, op, gp, Tp, zp, Dp, ap, Bp, null, Ip, lp ?? 0, bp), this._depth = Tp, this.is2DArray = !0
      }
      update(pp) {
        this.updateMipLevel(pp, 0)
      }
      updateMipLevel(pp, op) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, pp, this._texture.format, this._texture.invertY, null, this._texture.type, op)
      }
      static CreateRGBATexture(pp, op, gp, Zp, zp) {
        return new Tp(pp, op, gp, Zp, 5, zp, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  44500: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp.d
    });
    var Zp = gp(44493);
    (0, Zp.b)()
  },
  44507: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp.e
    });
    var Zp = gp(42716);
    (0, Zp.i)()
  },
  44471: (pp, op, gp) => {
    (0, gp(42806).f)()
  },
  44525: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp.c
    });
    var Zp = gp(42751);
    (0, Zp.d)()
  },
  43565: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp.e
    });
    var Zp = gp(42796);
    (0, Zp.b)()
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);