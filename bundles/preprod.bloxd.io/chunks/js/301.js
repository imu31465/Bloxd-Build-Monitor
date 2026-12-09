/*! For license information please see 8wx45.301.1e568296.chunk.js.LICENSE.txt */
export const id = 301;
export const ids = [301, 307];
export const modules = {
  42504: tt => {
    tt.exports = function(tt) {
      return null != tt && null != tt.constructor && "function" === typeof tt.constructor.isBuffer && tt.constructor.isBuffer(tt)
    }
  },
  42483: (tt, pt, ht) => {
    var Lt = ht(42492),
      Rt = ht(42500),
      At = ht(42504);
    ht.g.__TYPEDARRAY_POOL || (ht.g.__TYPEDARRAY_POOL = {
      UINT8: Rt([32, 0]),
      UINT16: Rt([32, 0]),
      UINT32: Rt([32, 0]),
      INT8: Rt([32, 0]),
      INT16: Rt([32, 0]),
      INT32: Rt([32, 0]),
      FLOAT: Rt([32, 0]),
      DOUBLE: Rt([32, 0]),
      DATA: Rt([32, 0]),
      UINT8C: Rt([32, 0]),
      BUFFER: Rt([32, 0])
    });
    var bt = "undefined" !== typeof Uint8ClampedArray,
      Ut = ht.g.__TYPEDARRAY_POOL;
    Ut.UINT8C || (Ut.UINT8C = Rt([32, 0])), Ut.BUFFER || (Ut.BUFFER = Rt([32, 0]));
    var Gt = Ut.DATA,
      et = Ut.BUFFER;

    function kt(tt) {
      if (tt) {
        var pt = tt.length || tt.byteLength,
          ht = Lt.log2(pt);
        Gt[ht].push(tt)
      }
    }

    function mt(tt) {
      tt = Lt.nextPow2(tt);
      var pt = Lt.log2(tt),
        ht = Gt[pt];
      return ht.length > 0 ? ht.pop() : new ArrayBuffer(tt)
    }

    function Tt(tt) {
      return new Uint8Array(mt(tt), 0, tt)
    }

    function Ot(tt) {
      return new Uint16Array(mt(2 * tt), 0, tt)
    }

    function rt(tt) {
      return new Uint32Array(mt(4 * tt), 0, tt)
    }

    function ft(tt) {
      return new Int8Array(mt(tt), 0, tt)
    }

    function Kt(tt) {
      return new Int16Array(mt(2 * tt), 0, tt)
    }

    function it(tt) {
      return new Int32Array(mt(4 * tt), 0, tt)
    }

    function qt(tt) {
      return new Float32Array(mt(4 * tt), 0, tt)
    }

    function ot(tt) {
      return new Float64Array(mt(8 * tt), 0, tt)
    }

    function It(tt) {
      return bt ? new Uint8ClampedArray(mt(tt), 0, tt) : Tt(tt)
    }

    function Qt(tt) {
      return new DataView(mt(tt), 0, tt)
    }
    pt.free = function(tt) {
      if (At(tt)) et[Lt.log2(tt.length)].push(tt);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(tt) && (tt = tt.buffer), !tt) return;
        var pt = tt.length || tt.byteLength,
          ht = 0 | Lt.log2(pt);
        Gt[ht].push(tt)
      }
    }, pt.freeUint8 = pt.freeUint16 = pt.freeUint32 = pt.freeInt8 = pt.freeInt16 = pt.freeInt32 = pt.freeFloat32 = pt.freeFloat = pt.freeFloat64 = pt.freeDouble = pt.freeUint8Clamped = pt.freeDataView = function(tt) {
      kt(tt.buffer)
    }, pt.freeArrayBuffer = kt, pt.freeBuffer = function(tt) {
      et[Lt.log2(tt.length)].push(tt)
    }, pt.malloc = function(tt, pt) {
      if (void 0 === pt || "arraybuffer" === pt) return mt(tt);
      switch (pt) {
        case "uint8":
          return Tt(tt);
        case "uint16":
          return Ot(tt);
        case "uint32":
          return rt(tt);
        case "int8":
          return ft(tt);
        case "int16":
          return Kt(tt);
        case "int32":
          return it(tt);
        case "float":
        case "float32":
          return qt(tt);
        case "double":
        case "float64":
          return ot(tt);
        case "uint8_clamped":
          return It(tt);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return Qt(tt);
        default:
          return null
      }
      return null
    }, pt.mallocArrayBuffer = mt, pt.mallocUint8 = Tt, pt.mallocUint16 = Ot, pt.mallocUint32 = rt, pt.mallocInt8 = ft, pt.mallocInt16 = Kt, pt.mallocInt32 = it, pt.mallocFloat32 = pt.mallocFloat = qt, pt.mallocFloat64 = pt.mallocDouble = ot, pt.mallocUint8Clamped = It, pt.mallocDataView = Qt, pt.clearCache = function() {
      for (var tt = 0; tt < 32; ++tt) Ut.UINT8[tt].length = 0, Ut.UINT16[tt].length = 0, Ut.UINT32[tt].length = 0, Ut.INT8[tt].length = 0, Ut.INT16[tt].length = 0, Ut.INT32[tt].length = 0, Ut.FLOAT[tt].length = 0, Ut.DOUBLE[tt].length = 0, Ut.UINT8C[tt].length = 0, Gt[tt].length = 0, et[tt].length = 0
    }
  },
  42492: (tt, pt) => {
    function ht(tt) {
      var pt = 32;
      return (tt &= -tt) && pt--, 65535 & tt && (pt -= 16), 16711935 & tt && (pt -= 8), 252645135 & tt && (pt -= 4), 858993459 & tt && (pt -= 2), 1431655765 & tt && (pt -= 1), pt
    }
    pt.INT_BITS = 32, pt.INT_MAX = 2147483647, pt.INT_MIN = -1 << 31, pt.sign = function(tt) {
      return (tt > 0) - (tt < 0)
    }, pt.abs = function(tt) {
      var pt = tt >> 31;
      return (tt ^ pt) - pt
    }, pt.min = function(tt, pt) {
      return pt ^ (tt ^ pt) & -(tt < pt)
    }, pt.max = function(tt, pt) {
      return tt ^ (tt ^ pt) & -(tt < pt)
    }, pt.isPow2 = function(tt) {
      return !(tt & tt - 1) && !!tt
    }, pt.log2 = function(tt) {
      var pt, ht;
      return pt = (tt > 65535) << 4, pt |= ht = ((tt >>>= pt) > 255) << 3, pt |= ht = ((tt >>>= ht) > 15) << 2, (pt |= ht = ((tt >>>= ht) > 3) << 1) | (tt >>>= ht) >> 1
    }, pt.log10 = function(tt) {
      return tt >= 1e9 ? 9 : tt >= 1e8 ? 8 : tt >= 1e7 ? 7 : tt >= 1e6 ? 6 : tt >= 1e5 ? 5 : tt >= 1e4 ? 4 : tt >= 1e3 ? 3 : tt >= 100 ? 2 : tt >= 10 ? 1 : 0
    }, pt.popCount = function(tt) {
      return 16843009 * ((tt = (858993459 & (tt -= tt >>> 1 & 1431655765)) + (tt >>> 2 & 858993459)) + (tt >>> 4) & 252645135) >>> 24
    }, pt.countTrailingZeros = ht, pt.nextPow2 = function(tt) {
      return tt += 0 === tt, --tt, tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) + 1
    }, pt.prevPow2 = function(tt) {
      return tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) - (tt >>> 1)
    }, pt.parity = function(tt) {
      return tt ^= tt >>> 16, tt ^= tt >>> 8, tt ^= tt >>> 4, 27030 >>> (tt &= 15) & 1
    };
    var Lt = new Array(256);
    ! function(tt) {
      for (var pt = 0; pt < 256; ++pt) {
        var ht = pt,
          Lt = pt,
          Rt = 7;
        for (ht >>>= 1; ht; ht >>>= 1) Lt <<= 1, Lt |= 1 & ht, --Rt;
        tt[pt] = Lt << Rt & 255
      }
    }(Lt), pt.reverse = function(tt) {
      return Lt[255 & tt] << 24 | Lt[tt >>> 8 & 255] << 16 | Lt[tt >>> 16 & 255] << 8 | Lt[tt >>> 24 & 255]
    }, pt.interleave2 = function(tt, pt) {
      return (tt = 1431655765 & ((tt = 858993459 & ((tt = 252645135 & ((tt = 16711935 & ((tt &= 65535) | tt << 8)) | tt << 4)) | tt << 2)) | tt << 1)) | (pt = 1431655765 & ((pt = 858993459 & ((pt = 252645135 & ((pt = 16711935 & ((pt &= 65535) | pt << 8)) | pt << 4)) | pt << 2)) | pt << 1)) << 1
    }, pt.deinterleave2 = function(tt, pt) {
      return (tt = 65535 & ((tt = 16711935 & ((tt = 252645135 & ((tt = 858993459 & ((tt = tt >>> pt & 1431655765) | tt >>> 1)) | tt >>> 2)) | tt >>> 4)) | tt >>> 16)) << 16 >> 16
    }, pt.interleave3 = function(tt, pt, ht) {
      return tt = 1227133513 & ((tt = 3272356035 & ((tt = 251719695 & ((tt = 4278190335 & ((tt &= 1023) | tt << 16)) | tt << 8)) | tt << 4)) | tt << 2), (tt |= (pt = 1227133513 & ((pt = 3272356035 & ((pt = 251719695 & ((pt = 4278190335 & ((pt &= 1023) | pt << 16)) | pt << 8)) | pt << 4)) | pt << 2)) << 1) | (ht = 1227133513 & ((ht = 3272356035 & ((ht = 251719695 & ((ht = 4278190335 & ((ht &= 1023) | ht << 16)) | ht << 8)) | ht << 4)) | ht << 2)) << 2
    }, pt.deinterleave3 = function(tt, pt) {
      return (tt = 1023 & ((tt = 4278190335 & ((tt = 251719695 & ((tt = 3272356035 & ((tt = tt >>> pt & 1227133513) | tt >>> 2)) | tt >>> 4)) | tt >>> 8)) | tt >>> 16)) << 22 >> 22
    }, pt.nextCombination = function(tt) {
      var pt = tt | tt - 1;
      return pt + 1 | (~pt & -~pt) - 1 >>> ht(tt) + 1
    }
  },
  42479: (tt, pt, ht) => {
    tt.exports = function(tt, pt, ht) {
      switch (arguments.length) {
        case 1:
          return Lt = [], et(Rt = tt, Rt, kt, !0), Lt;
        case 2:
          return "function" === typeof pt ? et(tt, tt, pt, !0) : function(tt, pt) {
            return Lt = [], et(tt, pt, kt, !1), Lt
          }(tt, pt);
        case 3:
          return et(tt, pt, ht, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var Rt
    };
    var Lt, Rt = ht(42483),
      At = ht(42507),
      bt = ht(42518);

    function Ut(tt, pt) {
      for (var ht = 0; ht < tt; ++ht)
        if (!(pt[ht] <= pt[ht + tt])) return !0;
      return !1
    }

    function Gt(tt, pt, ht, Lt) {
      for (var Rt = 0, At = 0, bt = 0, Gt = tt.length; bt < Gt; ++bt) {
        var et = tt[bt];
        if (!Ut(pt, et)) {
          for (var kt = 0; kt < 2 * pt; ++kt) ht[Rt++] = et[kt];
          Lt[At++] = bt
        }
      }
      return At
    }

    function et(tt, pt, ht, Lt) {
      var Ut = tt.length,
        et = pt.length;
      if (!(Ut <= 0 || et <= 0)) {
        var kt = tt[0].length >>> 1;
        if (!(kt <= 0)) {
          var mt, Tt = Rt.mallocDouble(2 * kt * Ut),
            Ot = Rt.mallocInt32(Ut);
          if ((Ut = Gt(tt, kt, Tt, Ot)) > 0) {
            if (1 === kt && Lt) At.init(Ut), mt = At.sweepComplete(kt, ht, 0, Ut, Tt, Ot, 0, Ut, Tt, Ot);
            else {
              var rt = Rt.mallocDouble(2 * kt * et),
                ft = Rt.mallocInt32(et);
              (et = Gt(pt, kt, rt, ft)) > 0 && (At.init(Ut + et), mt = 1 === kt ? At.sweepBipartite(kt, ht, 0, Ut, Tt, Ot, 0, et, rt, ft) : bt(kt, ht, Lt, Ut, Tt, Ot, et, rt, ft), Rt.free(rt), Rt.free(ft))
            }
            Rt.free(Tt), Rt.free(Ot)
          }
          return mt
        }
      }
    }

    function kt(tt, pt) {
      Lt.push([tt, pt])
    }
  },
  42525: (tt, pt) => {
    var ht = "d",
      Lt = "ax",
      Rt = "fp",
      At = "es",
      bt = "rs",
      Ut = "re",
      Gt = "rb",
      et = "bs",
      kt = "be",
      mt = "bb",
      Tt = [ht, Lt, "vv", bt, Ut, Gt, "ri", et, kt, mt, "bi"];

    function Ot(tt) {
      var pt = "bruteForce" + (tt ? "Full" : "Partial"),
        Lt = [],
        bt = Tt.slice();
      tt || bt.splice(3, 0, Rt);
      var Ut = ["function " + pt + "(" + bt.join() + "){"];

      function Gt(pt, Rt) {
        var bt = function(tt, pt, Lt) {
          var Rt = "bruteForce" + (tt ? "Red" : "Blue") + (pt ? "Flip" : "") + (Lt ? "Full" : ""),
            bt = ["function ", Rt, "(", Tt.join(), "){", "var ", At, "=2*", ht, ";"],
            Ut = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            Gt = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Lt ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return tt ? bt.push(Ut, "Q", ":", Gt) : bt.push(Gt, "Q", ":", Ut), Lt ? bt.push("if(y1<x0||x1<y0)continue;") : pt ? bt.push("if(y0<=x0||x1<y0)continue;") : bt.push("if(y0<x0||x1<y0)continue;"), bt.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), pt ? bt.push("yi,xi") : bt.push("xi,yi"), bt.push(");if(rv!==void 0)return rv;}}}"), {
            name: Rt,
            code: bt.join("")
          }
        }(pt, Rt, tt);
        Lt.push(bt.code), Ut.push("return " + bt.name + "(" + Tt.join() + ");")
      }
      Ut.push("if(re-rs>be-bs){"), tt ? (Gt(!0, !1), Ut.push("}else{"), Gt(!1, !1)) : (Ut.push("if(fp){"), Gt(!0, !0), Ut.push("}else{"), Gt(!0, !1), Ut.push("}}else{if(fp){"), Gt(!1, !0), Ut.push("}else{"), Gt(!1, !1), Ut.push("}")), Ut.push("}}return " + pt);
      var et = Lt.join("") + Ut.join("");
      return new Function(et)()
    }
    pt.partial = Ot(!1), pt.full = Ot(!0)
  },
  42518: (tt, pt, ht) => {
    tt.exports = function(tt, pt, ht, At, kt, jt, lt, Xt, st) {
      ! function(tt, pt) {
        var ht = 8 * Rt.log2(pt + 1) * (tt + 1) | 0,
          At = Rt.nextPow2(It * ht);
        Yt.length < At && (Lt.free(Yt), Yt = Lt.mallocInt32(At));
        var bt = Rt.nextPow2(Qt * ht);
        Bt.length < bt && (Lt.free(Bt), Bt = Lt.mallocDouble(bt))
      }(tt, At + lt);
      var dt, Wt = 0,
        ut = 2 * tt;
      Dt(Wt++, 0, 0, At, 0, lt, ht ? 16 : 0, -1 / 0, 1 / 0), ht || Dt(Wt++, 0, 0, lt, 0, At, 1, -1 / 0, 1 / 0);
      for (; Wt > 0;) {
        var Pt = (Wt -= 1) * It,
          gt = Yt[Pt],
          Ft = Yt[Pt + 1],
          nt = Yt[Pt + 2],
          vt = Yt[Pt + 3],
          Zt = Yt[Pt + 4],
          yt = Yt[Pt + 5],
          Nt = Wt * Qt,
          wt = Bt[Nt],
          xt = Bt[Nt + 1],
          Ht = 1 & yt,
          Vt = !!(16 & yt),
          ct = kt,
          zt = jt,
          Et = Xt,
          St = st;
        if (Ht && (ct = Xt, zt = st, Et = kt, St = jt), !(2 & yt && Ft >= (nt = Kt(tt, gt, Ft, nt, ct, zt, xt))) && !(4 & yt && (Ft = it(tt, gt, Ft, nt, ct, zt, wt)) >= nt)) {
          var Jt = nt - Ft,
            tp = Zt - vt;
          if (Vt) {
            if (tt * Jt * (Jt + tp) < Ot) {
              if (void 0 !== (dt = Gt.scanComplete(tt, gt, pt, Ft, nt, ct, zt, vt, Zt, Et, St))) return dt;
              continue
            }
          } else {
            if (tt * Math.min(Jt, tp) < mt) {
              if (void 0 !== (dt = bt(tt, gt, pt, Ht, Ft, nt, ct, zt, vt, Zt, Et, St))) return dt;
              continue
            }
            if (tt * Jt * tp < Tt) {
              if (void 0 !== (dt = Gt.scanBipartite(tt, gt, pt, Ht, Ft, nt, ct, zt, vt, Zt, Et, St))) return dt;
              continue
            }
          }
          var pp = rt(tt, gt, Ft, nt, ct, zt, wt, xt);
          if (Ft < pp)
            if (tt * (pp - Ft) < mt) {
              if (void 0 !== (dt = Ut(tt, gt + 1, pt, Ft, pp, ct, zt, vt, Zt, Et, St))) return dt
            } else if (gt === tt - 2) {
            if (void 0 !== (dt = Ht ? Gt.sweepBipartite(tt, pt, vt, Zt, Et, St, Ft, pp, ct, zt) : Gt.sweepBipartite(tt, pt, Ft, pp, ct, zt, vt, Zt, Et, St))) return dt
          } else Dt(Wt++, gt + 1, Ft, pp, vt, Zt, Ht, -1 / 0, 1 / 0), Dt(Wt++, gt + 1, vt, Zt, Ft, pp, 1 ^ Ht, -1 / 0, 1 / 0);
          if (pp < nt) {
            var hp = et(tt, gt, vt, Zt, Et, St),
              Lp = Et[ut * hp + gt],
              Rp = ft(tt, gt, hp, Zt, Et, St, Lp);
            if (Rp < Zt && Dt(Wt++, gt, pp, nt, Rp, Zt, (4 | Ht) + (Vt ? 16 : 0), Lp, xt), vt < hp && Dt(Wt++, gt, pp, nt, vt, hp, (2 | Ht) + (Vt ? 16 : 0), wt, Lp), hp + 1 === Rp) {
              if (void 0 !== (dt = Vt ? Ct(tt, gt, pt, pp, nt, ct, zt, hp, Et, St[hp]) : Mt(tt, gt, pt, Ht, pp, nt, ct, zt, hp, Et, St[hp]))) return dt
            } else if (hp < Rp) {
              var Ap;
              if (Vt) {
                if (pp < (Ap = qt(tt, gt, pp, nt, ct, zt, Lp))) {
                  var bp = ft(tt, gt, pp, Ap, ct, zt, Lp);
                  if (gt === tt - 2) {
                    if (pp < bp && void 0 !== (dt = Gt.sweepComplete(tt, pt, pp, bp, ct, zt, hp, Rp, Et, St))) return dt;
                    if (bp < Ap && void 0 !== (dt = Gt.sweepBipartite(tt, pt, bp, Ap, ct, zt, hp, Rp, Et, St))) return dt
                  } else pp < bp && Dt(Wt++, gt + 1, pp, bp, hp, Rp, 16, -1 / 0, 1 / 0), bp < Ap && (Dt(Wt++, gt + 1, bp, Ap, hp, Rp, 0, -1 / 0, 1 / 0), Dt(Wt++, gt + 1, hp, Rp, bp, Ap, 1, -1 / 0, 1 / 0))
                }
              } else pp < (Ap = Ht ? ot(tt, gt, pp, nt, ct, zt, Lp) : qt(tt, gt, pp, nt, ct, zt, Lp)) && (gt === tt - 2 ? dt = Ht ? Gt.sweepBipartite(tt, pt, hp, Rp, Et, St, pp, Ap, ct, zt) : Gt.sweepBipartite(tt, pt, pp, Ap, ct, zt, hp, Rp, Et, St) : (Dt(Wt++, gt + 1, pp, Ap, hp, Rp, Ht, -1 / 0, 1 / 0), Dt(Wt++, gt + 1, hp, Rp, pp, Ap, 1 ^ Ht, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var Lt = ht(42483),
      Rt = ht(42492),
      At = ht(42525),
      bt = At.partial,
      Ut = At.full,
      Gt = ht(42507),
      et = ht(42534),
      kt = ht(42540),
      mt = 128,
      Tt = 1 << 22,
      Ot = 1 << 22,
      rt = kt("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      ft = kt("lo===p0", ["p0"]),
      Kt = kt("lo<p0", ["p0"]),
      it = kt("hi<=p0", ["p0"]),
      qt = kt("lo<=p0&&p0<=hi", ["p0"]),
      ot = kt("lo<p0&&p0<=hi", ["p0"]),
      It = 6,
      Qt = 2,
      Yt = Lt.mallocInt32(1024),
      Bt = Lt.mallocDouble(1024);

    function Dt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
      var et = It * tt;
      Yt[et] = pt, Yt[et + 1] = ht, Yt[et + 2] = Lt, Yt[et + 3] = Rt, Yt[et + 4] = At, Yt[et + 5] = bt;
      var kt = Qt * tt;
      Bt[kt] = Ut, Bt[kt + 1] = Gt
    }

    function Mt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
      var mt = 2 * tt,
        Tt = Gt * mt,
        Ot = et[Tt + pt];
      tt: for (var rt = Rt, ft = Rt * mt; rt < At; ++rt, ft += mt) {
        var Kt = bt[ft + pt],
          it = bt[ft + pt + tt];
        if (!(Ot < Kt || it < Ot) && (!Lt || Ot !== Kt)) {
          for (var qt, ot = Ut[rt], It = pt + 1; It < tt; ++It) {
            Kt = bt[ft + It], it = bt[ft + It + tt];
            var Qt = et[Tt + It],
              Yt = et[Tt + It + tt];
            if (it < Qt || Yt < Kt) continue tt
          }
          if (void 0 !== (qt = Lt ? ht(kt, ot) : ht(ot, kt))) return qt
        }
      }
    }

    function Ct(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
      var kt = 2 * tt,
        mt = Ut * kt,
        Tt = Gt[mt + pt];
      tt: for (var Ot = Lt, rt = Lt * kt; Ot < Rt; ++Ot, rt += kt) {
        var ft = bt[Ot];
        if (ft !== et) {
          var Kt = At[rt + pt],
            it = At[rt + pt + tt];
          if (!(Tt < Kt || it < Tt)) {
            for (var qt = pt + 1; qt < tt; ++qt) {
              Kt = At[rt + qt], it = At[rt + qt + tt];
              var ot = Gt[mt + qt],
                It = Gt[mt + qt + tt];
              if (it < ot || It < Kt) continue tt
            }
            var Qt = ht(ft, et);
            if (void 0 !== Qt) return Qt
          }
        }
      }
    }
  },
  42534: (tt, pt, ht) => {
    tt.exports = function(tt, pt, ht, bt, Ut, Gt) {
      if (bt <= ht + 1) return ht;
      var et = ht,
        kt = bt,
        mt = bt + ht >>> 1,
        Tt = 2 * tt,
        Ot = mt,
        rt = Ut[Tt * mt + pt];
      for (; et < kt;) {
        if (kt - et < Rt) {
          At(tt, pt, et, kt, Ut, Gt), rt = Ut[Tt * mt + pt];
          break
        }
        var ft = kt - et,
          Kt = Math.random() * ft + et | 0,
          it = Ut[Tt * Kt + pt],
          qt = Math.random() * ft + et | 0,
          ot = Ut[Tt * qt + pt],
          It = Math.random() * ft + et | 0,
          Qt = Ut[Tt * It + pt];
        it <= ot ? Qt >= ot ? (Ot = qt, rt = ot) : it >= Qt ? (Ot = Kt, rt = it) : (Ot = It, rt = Qt) : ot >= Qt ? (Ot = qt, rt = ot) : Qt >= it ? (Ot = Kt, rt = it) : (Ot = It, rt = Qt);
        for (var Yt = Tt * (kt - 1), Bt = Tt * Ot, Dt = 0; Dt < Tt; ++Dt, ++Yt, ++Bt) {
          var Mt = Ut[Yt];
          Ut[Yt] = Ut[Bt], Ut[Bt] = Mt
        }
        var Ct = Gt[kt - 1];
        Gt[kt - 1] = Gt[Ot], Gt[Ot] = Ct;
        for (Yt = Tt * (kt - 1), Bt = Tt * (Ot = Lt(tt, pt, et, kt - 1, Ut, Gt, rt)), Dt = 0; Dt < Tt; ++Dt, ++Yt, ++Bt) {
          Mt = Ut[Yt];
          Ut[Yt] = Ut[Bt], Ut[Bt] = Mt
        }
        Ct = Gt[kt - 1];
        if (Gt[kt - 1] = Gt[Ot], Gt[Ot] = Ct, mt < Ot) {
          for (kt = Ot - 1; et < kt && Ut[Tt * (kt - 1) + pt] === rt;) kt -= 1;
          kt += 1
        } else {
          if (!(Ot < mt)) break;
          for (et = Ot + 1; et < kt && Ut[Tt * et + pt] === rt;) et += 1
        }
      }
      return Lt(tt, pt, ht, mt, Ut, Gt, Ut[Tt * mt + pt])
    };
    var Lt = ht(42540)("lo<p0", ["p0"]),
      Rt = 8;

    function At(tt, pt, ht, Lt, Rt, At) {
      for (var bt = 2 * tt, Ut = bt * (ht + 1) + pt, Gt = ht + 1; Gt < Lt; ++Gt, Ut += bt)
        for (var et = Rt[Ut], kt = Gt, mt = bt * (Gt - 1); kt > ht && Rt[mt + pt] > et; --kt, mt -= bt) {
          for (var Tt = mt, Ot = mt + bt, rt = 0; rt < bt; ++rt, ++Tt, ++Ot) {
            var ft = Rt[Tt];
            Rt[Tt] = Rt[Ot], Rt[Ot] = ft
          }
          var Kt = At[kt];
          At[kt] = At[kt - 1], At[kt - 1] = Kt
        }
    }
  },
  42540: tt => {
    tt.exports = function(tt, ht) {
      var Lt = "abcdef".split("").concat(ht),
        Rt = [];
      tt.indexOf("lo") >= 0 && Rt.push("lo=e[k+n]");
      tt.indexOf("hi") >= 0 && Rt.push("hi=e[k+o]");
      return Lt.push(pt.replace("_", Rt.join()).replace("$", tt)), Function.apply(void 0, Lt)
    };
    var pt = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  42511: tt => {
    tt.exports = function(tt, Lt) {
      Lt <= 4 * pt ? ht(0, Lt - 1, tt) : et(0, Lt - 1, tt)
    };
    var pt = 32;

    function ht(tt, pt, ht) {
      for (var Lt = 2 * (tt + 1), Rt = tt + 1; Rt <= pt; ++Rt) {
        for (var At = ht[Lt++], bt = ht[Lt++], Ut = Rt, Gt = Lt - 2; Ut-- > tt;) {
          var et = ht[Gt - 2],
            kt = ht[Gt - 1];
          if (et < At) break;
          if (et === At && kt < bt) break;
          ht[Gt] = et, ht[Gt + 1] = kt, Gt -= 2
        }
        ht[Gt] = At, ht[Gt + 1] = bt
      }
    }

    function Lt(tt, pt, ht) {
      pt *= 2;
      var Lt = ht[tt *= 2],
        Rt = ht[tt + 1];
      ht[tt] = ht[pt], ht[tt + 1] = ht[pt + 1], ht[pt] = Lt, ht[pt + 1] = Rt
    }

    function Rt(tt, pt, ht) {
      pt *= 2, ht[tt *= 2] = ht[pt], ht[tt + 1] = ht[pt + 1]
    }

    function At(tt, pt, ht, Lt) {
      pt *= 2, ht *= 2;
      var Rt = Lt[tt *= 2],
        At = Lt[tt + 1];
      Lt[tt] = Lt[pt], Lt[tt + 1] = Lt[pt + 1], Lt[pt] = Lt[ht], Lt[pt + 1] = Lt[ht + 1], Lt[ht] = Rt, Lt[ht + 1] = At
    }

    function bt(tt, pt, ht, Lt, Rt) {
      pt *= 2, Rt[tt *= 2] = Rt[pt], Rt[pt] = ht, Rt[tt + 1] = Rt[pt + 1], Rt[pt + 1] = Lt
    }

    function Ut(tt, pt, ht) {
      pt *= 2;
      var Lt = ht[tt *= 2],
        Rt = ht[pt];
      return !(Lt < Rt) && (Lt !== Rt || ht[tt + 1] > ht[pt + 1])
    }

    function Gt(tt, pt, ht, Lt) {
      var Rt = Lt[tt *= 2];
      return Rt < pt || Rt === pt && Lt[tt + 1] < ht
    }

    function et(tt, kt, mt) {
      var Tt = (kt - tt + 1) / 6 | 0,
        Ot = tt + Tt,
        rt = kt - Tt,
        ft = tt + kt >> 1,
        Kt = ft - Tt,
        it = ft + Tt,
        qt = Ot,
        ot = Kt,
        It = ft,
        Qt = it,
        Yt = rt,
        Bt = tt + 1,
        Dt = kt - 1,
        Mt = 0;
      Ut(qt, ot, mt) && (Mt = qt, qt = ot, ot = Mt), Ut(Qt, Yt, mt) && (Mt = Qt, Qt = Yt, Yt = Mt), Ut(qt, It, mt) && (Mt = qt, qt = It, It = Mt), Ut(ot, It, mt) && (Mt = ot, ot = It, It = Mt), Ut(qt, Qt, mt) && (Mt = qt, qt = Qt, Qt = Mt), Ut(It, Qt, mt) && (Mt = It, It = Qt, Qt = Mt), Ut(ot, Yt, mt) && (Mt = ot, ot = Yt, Yt = Mt), Ut(ot, It, mt) && (Mt = ot, ot = It, It = Mt), Ut(Qt, Yt, mt) && (Mt = Qt, Qt = Yt, Yt = Mt);
      for (var Ct = mt[2 * ot], jt = mt[2 * ot + 1], lt = mt[2 * Qt], Xt = mt[2 * Qt + 1], st = 2 * qt, dt = 2 * It, Wt = 2 * Yt, ut = 2 * Ot, Pt = 2 * ft, gt = 2 * rt, Ft = 0; Ft < 2; ++Ft) {
        var nt = mt[st + Ft],
          vt = mt[dt + Ft],
          Zt = mt[Wt + Ft];
        mt[ut + Ft] = nt, mt[Pt + Ft] = vt, mt[gt + Ft] = Zt
      }
      Rt(Kt, tt, mt), Rt(it, kt, mt);
      for (var yt = Bt; yt <= Dt; ++yt)
        if (Gt(yt, Ct, jt, mt)) yt !== Bt && Lt(yt, Bt, mt), ++Bt;
        else if (!Gt(yt, lt, Xt, mt))
        for (;;) {
          if (Gt(Dt, lt, Xt, mt)) {
            Gt(Dt, Ct, jt, mt) ? (At(yt, Bt, Dt, mt), ++Bt, --Dt) : (Lt(yt, Dt, mt), --Dt);
            break
          }
          if (--Dt < yt) break
        }
      bt(tt, Bt - 1, Ct, jt, mt), bt(kt, Dt + 1, lt, Xt, mt), Bt - 2 - tt <= pt ? ht(tt, Bt - 2, mt) : et(tt, Bt - 2, mt), kt - (Dt + 2) <= pt ? ht(Dt + 2, kt, mt) : et(Dt + 2, kt, mt), Dt - Bt <= pt ? ht(Bt, Dt, mt) : et(Bt, Dt, mt)
    }
  },
  42507: (tt, pt, ht) => {
    tt.exports = {
      init: function(tt) {
        var pt = Rt.nextPow2(tt);
        Gt.length < pt && (Lt.free(Gt), Gt = Lt.mallocInt32(pt));
        et.length < pt && (Lt.free(et), et = Lt.mallocInt32(pt));
        kt.length < pt && (Lt.free(kt), kt = Lt.mallocInt32(pt));
        mt.length < pt && (Lt.free(mt), mt = Lt.mallocInt32(pt));
        Tt.length < pt && (Lt.free(Tt), Tt = Lt.mallocInt32(pt));
        Ot.length < pt && (Lt.free(Ot), Ot = Lt.mallocInt32(pt));
        var ht = 8 * pt;
        rt.length < ht && (Lt.free(rt), rt = Lt.mallocDouble(ht))
      },
      sweepBipartite: function(tt, pt, ht, Lt, Rt, Ut, Tt, Ot, it, qt) {
        for (var ot = 0, It = 2 * tt, Qt = tt - 1, Yt = It - 1, Bt = ht; Bt < Lt; ++Bt) {
          var Dt = Ut[Bt],
            Mt = It * Bt;
          rt[ot++] = Rt[Mt + Qt], rt[ot++] = -(Dt + 1), rt[ot++] = Rt[Mt + Yt], rt[ot++] = Dt
        }
        for (Bt = Tt; Bt < Ot; ++Bt) {
          Dt = qt[Bt] + bt;
          var Ct = It * Bt;
          rt[ot++] = it[Ct + Qt], rt[ot++] = -Dt, rt[ot++] = it[Ct + Yt], rt[ot++] = Dt
        }
        var jt = ot >>> 1;
        At(rt, jt);
        var lt = 0,
          Xt = 0;
        for (Bt = 0; Bt < jt; ++Bt) {
          var st = 0 | rt[2 * Bt + 1];
          if (st >= bt) ft(kt, mt, Xt--, st = st - bt | 0);
          else if (st >= 0) ft(Gt, et, lt--, st);
          else if (st <= -bt) {
            st = -st - bt | 0;
            for (var dt = 0; dt < lt; ++dt) {
              if (void 0 !== (Wt = pt(Gt[dt], st))) return Wt
            }
            Kt(kt, mt, Xt++, st)
          } else {
            st = -st - 1 | 0;
            for (dt = 0; dt < Xt; ++dt) {
              var Wt;
              if (void 0 !== (Wt = pt(st, kt[dt]))) return Wt
            }
            Kt(Gt, et, lt++, st)
          }
        }
      },
      sweepComplete: function(tt, pt, ht, Lt, Rt, bt, Ut, it, qt, ot) {
        for (var It = 0, Qt = 2 * tt, Yt = tt - 1, Bt = Qt - 1, Dt = ht; Dt < Lt; ++Dt) {
          var Mt = bt[Dt] + 1 << 1,
            Ct = Qt * Dt;
          rt[It++] = Rt[Ct + Yt], rt[It++] = -Mt, rt[It++] = Rt[Ct + Bt], rt[It++] = Mt
        }
        for (Dt = Ut; Dt < it; ++Dt) {
          Mt = ot[Dt] + 1 << 1;
          var jt = Qt * Dt;
          rt[It++] = qt[jt + Yt], rt[It++] = 1 | -Mt, rt[It++] = qt[jt + Bt], rt[It++] = 1 | Mt
        }
        var lt = It >>> 1;
        At(rt, lt);
        var Xt = 0,
          st = 0,
          dt = 0;
        for (Dt = 0; Dt < lt; ++Dt) {
          var Wt = 0 | rt[2 * Dt + 1],
            ut = 1 & Wt;
          if (Dt < lt - 1 && Wt >> 1 === rt[2 * Dt + 3] >> 1 && (ut = 2, Dt += 1), Wt < 0) {
            for (var Pt = -(Wt >> 1) - 1, gt = 0; gt < dt; ++gt) {
              if (void 0 !== (Ft = pt(Tt[gt], Pt))) return Ft
            }
            if (0 !== ut)
              for (gt = 0; gt < Xt; ++gt) {
                if (void 0 !== (Ft = pt(Gt[gt], Pt))) return Ft
              }
            if (1 !== ut)
              for (gt = 0; gt < st; ++gt) {
                var Ft;
                if (void 0 !== (Ft = pt(kt[gt], Pt))) return Ft
              }
            0 === ut ? Kt(Gt, et, Xt++, Pt) : 1 === ut ? Kt(kt, mt, st++, Pt) : 2 === ut && Kt(Tt, Ot, dt++, Pt)
          } else {
            Pt = (Wt >> 1) - 1;
            0 === ut ? ft(Gt, et, Xt--, Pt) : 1 === ut ? ft(kt, mt, st--, Pt) : 2 === ut && ft(Tt, Ot, dt--, Pt)
          }
        }
      },
      scanBipartite: function(tt, pt, ht, Lt, Rt, Ut, kt, mt, Tt, Ot, it, qt) {
        var ot = 0,
          It = 2 * tt,
          Qt = pt,
          Yt = pt + tt,
          Bt = 1,
          Dt = 1;
        Lt ? Dt = bt : Bt = bt;
        for (var Mt = Rt; Mt < Ut; ++Mt) {
          var Ct = Mt + Bt,
            jt = It * Mt;
          rt[ot++] = kt[jt + Qt], rt[ot++] = -Ct, rt[ot++] = kt[jt + Yt], rt[ot++] = Ct
        }
        for (Mt = Tt; Mt < Ot; ++Mt) {
          Ct = Mt + Dt;
          var lt = It * Mt;
          rt[ot++] = it[lt + Qt], rt[ot++] = -Ct
        }
        var Xt = ot >>> 1;
        At(rt, Xt);
        var st = 0;
        for (Mt = 0; Mt < Xt; ++Mt) {
          var dt = 0 | rt[2 * Mt + 1];
          if (dt < 0) {
            var Wt = !1;
            if ((Ct = -dt) >= bt ? (Wt = !Lt, Ct -= bt) : (Wt = !!Lt, Ct -= 1), Wt) Kt(Gt, et, st++, Ct);
            else {
              var ut = qt[Ct],
                Pt = It * Ct,
                gt = it[Pt + pt + 1],
                Ft = it[Pt + pt + 1 + tt];
              tt: for (var nt = 0; nt < st; ++nt) {
                var vt = Gt[nt],
                  Zt = It * vt;
                if (!(Ft < kt[Zt + pt + 1] || kt[Zt + pt + 1 + tt] < gt)) {
                  for (var yt = pt + 2; yt < tt; ++yt)
                    if (it[Pt + yt + tt] < kt[Zt + yt] || kt[Zt + yt + tt] < it[Pt + yt]) continue tt;
                  var Nt, wt = mt[vt];
                  if (void 0 !== (Nt = Lt ? ht(ut, wt) : ht(wt, ut))) return Nt
                }
              }
            }
          } else ft(Gt, et, st--, dt - Bt)
        }
      },
      scanComplete: function(tt, pt, ht, Lt, Rt, Ut, et, kt, mt, Tt, Ot) {
        for (var ft = 0, Kt = 2 * tt, it = pt, qt = pt + tt, ot = Lt; ot < Rt; ++ot) {
          var It = ot + bt,
            Qt = Kt * ot;
          rt[ft++] = Ut[Qt + it], rt[ft++] = -It, rt[ft++] = Ut[Qt + qt], rt[ft++] = It
        }
        for (ot = kt; ot < mt; ++ot) {
          It = ot + 1;
          var Yt = Kt * ot;
          rt[ft++] = Tt[Yt + it], rt[ft++] = -It
        }
        var Bt = ft >>> 1;
        At(rt, Bt);
        var Dt = 0;
        for (ot = 0; ot < Bt; ++ot) {
          var Mt = 0 | rt[2 * ot + 1];
          if (Mt < 0) {
            if ((It = -Mt) >= bt) Gt[Dt++] = It - bt;
            else {
              var Ct = Ot[It -= 1],
                jt = Kt * It,
                lt = Tt[jt + pt + 1],
                Xt = Tt[jt + pt + 1 + tt];
              tt: for (var st = 0; st < Dt; ++st) {
                var dt = Gt[st],
                  Wt = et[dt];
                if (Wt === Ct) break;
                var ut = Kt * dt;
                if (!(Xt < Ut[ut + pt + 1] || Ut[ut + pt + 1 + tt] < lt)) {
                  for (var Pt = pt + 2; Pt < tt; ++Pt)
                    if (Tt[jt + Pt + tt] < Ut[ut + Pt] || Ut[ut + Pt + tt] < Tt[jt + Pt]) continue tt;
                  var gt = ht(Wt, Ct);
                  if (void 0 !== gt) return gt
                }
              }
            }
          } else {
            for (It = Mt - bt, st = Dt - 1; st >= 0; --st)
              if (Gt[st] === It) {
                for (Pt = st + 1; Pt < Dt; ++Pt) Gt[Pt - 1] = Gt[Pt];
                break
              }-- Dt
          }
        }
      }
    };
    var Lt = ht(42483),
      Rt = ht(42492),
      At = ht(42511),
      bt = 1 << 28,
      Ut = 1024,
      Gt = Lt.mallocInt32(Ut),
      et = Lt.mallocInt32(Ut),
      kt = Lt.mallocInt32(Ut),
      mt = Lt.mallocInt32(Ut),
      Tt = Lt.mallocInt32(Ut),
      Ot = Lt.mallocInt32(Ut),
      rt = Lt.mallocDouble(8192);

    function ft(tt, pt, ht, Lt) {
      var Rt = pt[Lt],
        At = tt[ht - 1];
      tt[Rt] = At, pt[At] = Rt
    }

    function Kt(tt, pt, ht, Lt) {
      tt[ht] = Lt, pt[Lt] = ht
    }
  },
  42500: tt => {
    function pt(tt, ht, Lt) {
      var Rt = 0 | tt[Lt];
      if (Rt <= 0) return [];
      var At, bt = new Array(Rt);
      if (Lt === tt.length - 1)
        for (At = 0; At < Rt; ++At) bt[At] = ht;
      else
        for (At = 0; At < Rt; ++At) bt[At] = pt(tt, ht, Lt + 1);
      return bt
    }
    tt.exports = function(tt, ht) {
      switch ("undefined" === typeof ht && (ht = 0), typeof tt) {
        case "number":
          if (tt > 0) return function(tt, pt) {
            var ht, Lt;
            for (ht = new Array(tt), Lt = 0; Lt < tt; ++Lt) ht[Lt] = pt;
            return ht
          }(0 | tt, ht);
          break;
        case "object":
          if ("number" === typeof tt.length) return pt(tt, ht, 0)
      }
      return []
    }
  },
  42450: (tt, pt, ht) => {
    tt.exports = function() {
      var tt = this;
      this.components = {}, this.comps = this.components;
      var pt = this.components,
        ht = 1,
        Rt = {},
        At = [],
        bt = [],
        Ut = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function Gt(tt, ht) {
        var Lt = pt[ht],
          At = Rt[ht],
          bt = At.hash[tt];
        bt && (At.remove(tt), Lt.tV && (Lt.multi ? (bt.forEach((pt => {
          pt && Lt.tV(tt, pt)
        })), bt.length = 0) : Lt.tV(tt, bt)), Ut.removals.push(At), et())
      }

      function et() {
        Ut.timeout || (Ut.timeout = !0, setTimeout(kt, 1))
      }

      function kt() {
        Ut.timeout = !1, mt()
      }

      function mt() {
        Ut.multiComps.length && function(tt) {
          for (var pt = 0; pt < tt.length; pt++) {
            var {
              entID: ht,
              data: Lt
            } = tt[pt], Rt = Lt.hash[ht];
            if (Rt) {
              for (var At = 0; At < Rt.length; At++) Rt[At] || (Rt.splice(At, 1), At--);
              0 === Rt.length && (Lt.remove(ht), Ut.removals.push(Lt))
            }
          }
          tt.length = 0
        }(Ut.multiComps), Ut.removals.length && function(tt) {
          for (var pt = 0; pt < tt.length; pt++) {
            tt[pt].flush()
          }
          tt.length = 0
        }(Ut.removals)
      }
      this.gf = Rt, this._systems = At, this._renderSystems = bt, this.ztt = function(pt) {
        var Lt = ht++;
        return Array.isArray(pt) && pt.forEach((pt => tt.Y5(Lt, pt))), Lt
      }, this.deleteEntity = function(pt) {
        return Object.keys(Rt).forEach((tt => {
          Rt[tt].hash[pt] && Gt(pt, tt)
        })), tt
      }, this.fAt = function(tt) {
        if (!tt) throw new Error("Missing component definition");
        var ht = tt.name;
        if (!ht) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof ht) throw new Error("Component name must be a string.");
        if ("" === ht) throw new Error("Component name must be a non-empty string.");
        if (Rt[ht]) throw new Error(`Component ${ht} already exists.`);
        var Ut = {};
        return Ut.name = ht, Ut.multi = !!tt.multi, Ut.order = isNaN(tt.order) ? 99 : tt.order, Ut.stateConstructor = tt.stateConstructor || null, Ut.state = tt.state || {}, Ut.rC = tt.rC || null, Ut.tV = tt.tV || null, Ut.system = tt.system || null, Ut.YC = tt.YC || null, pt[ht] = Ut, Rt[ht] = new Lt, Rt[ht]._pendingMultiCleanup = !1, Rt[ht]._multiCleanupIDs = Ut.multi ? [] : null, Ut.system && (At.push(ht), At.sort(((tt, ht) => pt[tt].order - pt[ht].order))), Ut.YC && (bt.push(ht), bt.sort(((tt, ht) => pt[tt].order - pt[ht].order))), ht
      }, this.overwriteComponent = function(tt, ht) {
        var Lt = pt[tt];
        if (!Lt) throw new Error(`Unknown component: ${tt}`);
        if (!ht) throw new Error("Missing component definition");
        if (Lt.name !== ht.name) throw new Error("Overwriting component must use the same name property.");
        var Ut = {};
        Ut.name = tt, Ut.multi = !!ht.multi, Ut.order = isNaN(ht.order) ? 99 : ht.order, Ut.state = ht.state || {}, Ut.rC = ht.rC || null, Ut.tV = ht.tV || null, Ut.system = ht.system || null, Ut.YC = ht.YC || null, pt[tt] = Ut, Rt[tt]._pendingMultiCleanup = !1, Rt[tt]._multiCleanupIDs = Ut.multi ? [] : null;
        var Gt = At.indexOf(tt);
        Ut.system && Gt < 0 && At.push(tt), !Ut.system && Gt >= 0 && At.splice(Gt, 1), At.sort(((tt, ht) => pt[tt].order - pt[ht].order));
        var et = bt.indexOf(tt);
        Ut.YC && et < 0 && bt.push(tt), !Ut.YC && et >= 0 && bt.splice(et, 1), bt.sort(((tt, ht) => pt[tt].order - pt[ht].order));
        var kt = Ut.state;
        return this.o5(tt).forEach((tt => {
          for (var pt in kt) pt in tt || (tt[pt] = kt[pt]);
          Ut.rC && Ut.rC(tt.I5, tt)
        })), tt
      }, this.deleteComponent = function(ht) {
        var Lt = Rt[ht];
        if (!Lt) throw new Error(`Unknown component: ${ht}`);
        Lt.flush(), Lt.list.forEach((tt => {
          tt && Gt(tt.I5 || tt[0].I5, ht)
        }));
        var Ut = At.indexOf(ht),
          et = bt.indexOf(ht);
        return Ut > -1 && At.splice(Ut, 1), et > -1 && bt.splice(et, 1), Rt[ht].dispose(), delete Rt[ht], delete pt[ht], tt
      }, this.Y5 = function(tt, ht, Lt) {
        var At, bt = pt[ht],
          Ut = Rt[ht];
        if (!Ut) throw new Error(`Unknown component: ${ht}.`);
        if (Ut.hash[tt] && !bt.multi) throw new Error(`Entity ${tt} already has component: ${ht}.`);
        if (bt.stateConstructor) {
          if (!(At = new bt.stateConstructor).hasOwnProperty("I5")) throw new Error(`Component ${bt.name} stateConstructor type does not have property __id`);
          Object.assign(At, bt.state, Lt)
        } else At = {
          I5: tt,
          ...bt.state,
          ...Lt
        };
        if (At.I5 = tt, bt.multi) {
          var Gt = Ut.hash[tt];
          Gt || (Gt = [], Ut.add(tt, Gt)), Gt.push(At)
        } else Ut.add(tt, At);
        return bt.rC && bt.rC(tt, At), this
      }, this.TRt = function(tt, pt) {
        var ht = Rt[pt];
        if (!ht) throw new Error(`Unknown component: ${pt}.`);
        return !!ht.hash[tt]
      }, this.B5 = function(pt, ht) {
        if (!Rt[ht]) throw new Error(`Unknown component: ${ht}.`);
        return Gt(pt, ht), tt
      }, this.getState = function(tt, pt) {
        var ht = Rt[pt];
        if (!ht) throw new Error(`Unknown component: ${pt}.`);
        return ht.hash[tt]
      }, this.o5 = function(tt) {
        var pt = Rt[tt];
        if (!pt) throw new Error(`Unknown component: ${tt}.`);
        return mt(), pt.list
      }, this.cRt = function(tt) {
        if (!Rt[tt]) throw new Error(`Unknown component: ${tt}.`);
        var pt = Rt[tt].hash;
        return tt => pt[tt]
      }, this.tAt = function(tt) {
        if (!Rt[tt]) throw new Error(`Unknown component: ${tt}.`);
        var pt = Rt[tt].hash;
        return tt => !!pt[tt]
      }, this.Pm = function(ht) {
        mt();
        for (var Lt = 0; Lt < At.length; Lt++) {
          var bt = At[Lt],
            Ut = pt[bt],
            Gt = Rt[bt];
          Ut.system(ht, Gt.list), mt()
        }
        return tt
      }, this.render = function(ht) {
        mt();
        for (var Lt = 0; Lt < bt.length; Lt++) {
          var At = bt[Lt],
            Ut = pt[At],
            Gt = Rt[At];
          Ut.YC(ht, Gt.list), mt()
        }
        return tt
      }, this.removeMultiComponent = function(ht, Lt, At) {
        var bt = pt[Lt],
          Gt = Rt[Lt];
        if (!Gt) throw new Error(`Unknown component: ${Lt}.`);
        if (!bt.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(tt, pt, ht, Lt) {
          var Rt = ht.hash[tt];
          if (Rt) {
            var At = Rt[Lt];
            At && (Rt[Lt] = null, pt.tV && pt.tV(tt, At), Ut.multiComps.push({
              entID: tt,
              data: ht
            }), et())
          }
        }(ht, bt, Gt, At), tt
      }
    };
    var Lt = ht(42452)
  },
  42452: tt => {
    function pt(tt, pt) {
      var ht = tt._map[pt];
      if (delete tt.hash[pt], delete tt._map[pt], ht === tt.list.length - 1) tt.list.pop(), tt._idList.pop();
      else {
        var Lt = tt.list.pop();
        tt.list[ht] = Lt;
        var Rt = tt._idList.pop();
        tt._idList[ht] = Rt, tt._map[Rt] = ht
      }
    }
    tt.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(tt, pt) {
        if ("number" === typeof this._map[tt]) {
          var ht = this._map[tt];
          this.hash[tt] = pt, this.list[ht] = pt, this._idList[ht] = tt
        } else this._map[tt] = this.list.length, this.hash[tt] = pt, this.list.push(pt), this._idList.push(tt)
      }
      remove(tt) {
        var pt = this._map[tt];
        this.hash[tt] = null, this.list[pt] = null, this._pendingRemovals.push(tt)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var tt = 0; tt < this._pendingRemovals.length; tt++) {
          var ht = this._pendingRemovals[tt];
          null === this.hash[ht] && pt(this, ht)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  42260: (tt, pt, ht) => {
    tt = ht.nmd(tt);
    var Lt = "__lodash_hash_undefined__",
      Rt = 9007199254740991,
      At = "[object Arguments]",
      bt = "[object Boolean]",
      Ut = "[object Date]",
      Gt = "[object Function]",
      et = "[object GeneratorFunction]",
      kt = "[object Map]",
      mt = "[object Number]",
      Tt = "[object Object]",
      Ot = "[object Promise]",
      rt = "[object RegExp]",
      ft = "[object Set]",
      Kt = "[object String]",
      it = "[object Symbol]",
      qt = "[object WeakMap]",
      ot = "[object ArrayBuffer]",
      It = "[object DataView]",
      Qt = "[object Float32Array]",
      Yt = "[object Float64Array]",
      Bt = "[object Int8Array]",
      Dt = "[object Int16Array]",
      Mt = "[object Int32Array]",
      Ct = "[object Uint8Array]",
      jt = "[object Uint8ClampedArray]",
      lt = "[object Uint16Array]",
      Xt = "[object Uint32Array]",
      st = /\w*$/,
      dt = /^\[object .+?Constructor\]$/,
      Wt = /^(?:0|[1-9]\d*)$/,
      ut = {};
    ut[At] = ut["[object Array]"] = ut[ot] = ut[It] = ut[bt] = ut[Ut] = ut[Qt] = ut[Yt] = ut[Bt] = ut[Dt] = ut[Mt] = ut[kt] = ut[mt] = ut[Tt] = ut[rt] = ut[ft] = ut[Kt] = ut[it] = ut[Ct] = ut[jt] = ut[lt] = ut[Xt] = !0, ut["[object Error]"] = ut[Gt] = ut[qt] = !1;
    var Pt = "object" == typeof ht.g && ht.g && ht.g.Object === Object && ht.g,
      gt = "object" == typeof self && self && self.Object === Object && self,
      Ft = Pt || gt || Function("return this")(),
      nt = pt && !pt.nodeType && pt,
      vt = nt && tt && !tt.nodeType && tt,
      Zt = vt && vt.exports === nt;

    function yt(tt, pt) {
      return tt.set(pt[0], pt[1]), tt
    }

    function Nt(tt, pt) {
      return tt.add(pt), tt
    }

    function wt(tt, pt, ht, Lt) {
      var Rt = -1,
        At = tt ? tt.length : 0;
      for (Lt && At && (ht = tt[++Rt]); ++Rt < At;) ht = pt(ht, tt[Rt], Rt, tt);
      return ht
    }

    function xt(tt) {
      var pt = !1;
      if (null != tt && "function" != typeof tt.toString) try {
        pt = !!(tt + "")
      } catch (ht) {}
      return pt
    }

    function Ht(tt) {
      var pt = -1,
        ht = Array(tt.size);
      return tt.forEach((function(tt, Lt) {
        ht[++pt] = [Lt, tt]
      })), ht
    }

    function Vt(tt, pt) {
      return function(ht) {
        return tt(pt(ht))
      }
    }

    function ct(tt) {
      var pt = -1,
        ht = Array(tt.size);
      return tt.forEach((function(tt) {
        ht[++pt] = tt
      })), ht
    }
    var zt = Array.prototype,
      Et = Function.prototype,
      St = Object.prototype,
      Jt = Ft["__core-js_shared__"],
      tp = function() {
        var tt = /[^.]+$/.exec(Jt && Jt.keys && Jt.keys.IE_PROTO || "");
        return tt ? "Symbol(src)_1." + tt : ""
      }(),
      pp = Et.toString,
      hp = St.hasOwnProperty,
      Lp = St.toString,
      Rp = RegExp("^" + pp.call(hp).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      Ap = Zt ? Ft.Um : void 0,
      bp = Ft.Symbol,
      Up = Ft.Uint8Array,
      Gp = Vt(Object.getPrototypeOf, Object),
      ep = Object.create,
      kp = St.propertyIsEnumerable,
      mp = zt.splice,
      Tp = Object.getOwnPropertySymbols,
      Op = Ap ? Ap.isBuffer : void 0,
      rp = Vt(Object.keys, Object),
      fp = Np(Ft, "DataView"),
      Kp = Np(Ft, "Map"),
      ip = Np(Ft, "Promise"),
      qp = Np(Ft, "Set"),
      op = Np(Ft, "WeakMap"),
      Ip = Np(Object, "create"),
      Qp = cp(fp),
      Yp = cp(Kp),
      Bp = cp(ip),
      Dp = cp(qp),
      Mp = cp(op),
      Cp = bp ? bp.prototype : void 0,
      jp = Cp ? Cp.valueOf : void 0;

    function lp(tt) {
      var pt = -1,
        ht = tt ? tt.length : 0;
      for (this.clear(); ++pt < ht;) {
        var Lt = tt[pt];
        this.set(Lt[0], Lt[1])
      }
    }

    function Xp(tt) {
      var pt = -1,
        ht = tt ? tt.length : 0;
      for (this.clear(); ++pt < ht;) {
        var Lt = tt[pt];
        this.set(Lt[0], Lt[1])
      }
    }

    function sp(tt) {
      var pt = -1,
        ht = tt ? tt.length : 0;
      for (this.clear(); ++pt < ht;) {
        var Lt = tt[pt];
        this.set(Lt[0], Lt[1])
      }
    }

    function dp(tt) {
      this.__data__ = new Xp(tt)
    }

    function Wp(tt, pt) {
      var ht = ap(tt) || function(tt) {
          return function(tt) {
            return function(tt) {
              return !!tt && "object" == typeof tt
            }(tt) && Ep(tt)
          }(tt) && hp.call(tt, "callee") && (!kp.call(tt, "callee") || Lp.call(tt) == At)
        }(tt) ? function(tt, pt) {
          for (var ht = -1, Lt = Array(tt); ++ht < tt;) Lt[ht] = pt(ht);
          return Lt
        }(tt.length, String) : [],
        Lt = ht.length,
        Rt = !!Lt;
      for (var bt in tt) !pt && !hp.call(tt, bt) || Rt && ("length" == bt || Hp(bt, Lt)) || ht.push(bt);
      return ht
    }

    function Pp(tt, pt, ht) {
      var Lt = tt[pt];
      hp.call(tt, pt) && zp(Lt, ht) && (void 0 !== ht || pt in tt) || (tt[pt] = ht)
    }

    function gp(tt, pt) {
      for (var ht = tt.length; ht--;)
        if (zp(tt[ht][0], pt)) return ht;
      return -1
    }

    function Fp(tt, pt, ht, Lt, Rt, Ot, qt) {
      var dt;
      if (Lt && (dt = Ot ? Lt(tt, Rt, Ot, qt) : Lt(tt)), void 0 !== dt) return dt;
      if (!th(tt)) return tt;
      var Wt = ap(tt);
      if (Wt) {
        if (dt = function(tt) {
            var pt = tt.length,
              ht = tt.constructor(pt);
            pt && "string" == typeof tt[0] && hp.call(tt, "index") && (ht.index = tt.index, ht.input = tt.input);
            return ht
          }(tt), !pt) return function(tt, pt) {
          var ht = -1,
            Lt = tt.length;
          pt || (pt = Array(Lt));
          for (; ++ht < Lt;) pt[ht] = tt[ht];
          return pt
        }(tt, dt)
      } else {
        var Pt = xp(tt),
          gt = Pt == Gt || Pt == et;
        if (Sp(tt)) return function(tt, pt) {
          if (pt) return tt.slice();
          var ht = new tt.constructor(tt.length);
          return tt.copy(ht), ht
        }(tt, pt);
        if (Pt == Tt || Pt == At || gt && !Ot) {
          if (xt(tt)) return Ot ? tt : {};
          if (dt = function(tt) {
              return "function" != typeof tt.constructor || Vp(tt) ? {} : (pt = Gp(tt), th(pt) ? ep(pt) : {});
              var pt
            }(gt ? {} : tt), !pt) return function(tt, pt) {
            return Zp(tt, wp(tt), pt)
          }(tt, function(tt, pt) {
            return tt && Zp(pt, ph(pt), tt)
          }(dt, tt))
        } else {
          if (!ut[Pt]) return Ot ? tt : {};
          dt = function(tt, pt, ht, Lt) {
            var Rt = tt.constructor;
            switch (pt) {
              case ot:
                return vp(tt);
              case bt:
              case Ut:
                return new Rt(+tt);
              case It:
                return function(tt, pt) {
                  var ht = pt ? vp(tt.buffer) : tt.buffer;
                  return new tt.constructor(ht, tt.byteOffset, tt.byteLength)
                }(tt, Lt);
              case Qt:
              case Yt:
              case Bt:
              case Dt:
              case Mt:
              case Ct:
              case jt:
              case lt:
              case Xt:
                return function(tt, pt) {
                  var ht = pt ? vp(tt.buffer) : tt.buffer;
                  return new tt.constructor(ht, tt.byteOffset, tt.length)
                }(tt, Lt);
              case kt:
                return function(tt, pt, ht) {
                  var Lt = pt ? ht(Ht(tt), !0) : Ht(tt);
                  return wt(Lt, yt, new tt.constructor)
                }(tt, Lt, ht);
              case mt:
              case Kt:
                return new Rt(tt);
              case rt:
                return function(tt) {
                  var pt = new tt.constructor(tt.source, st.exec(tt));
                  return pt.lastIndex = tt.lastIndex, pt
                }(tt);
              case ft:
                return function(tt, pt, ht) {
                  var Lt = pt ? ht(ct(tt), !0) : ct(tt);
                  return wt(Lt, Nt, new tt.constructor)
                }(tt, Lt, ht);
              case it:
                return At = tt, jp ? Object(jp.call(At)) : {}
            }
            var At
          }(tt, Pt, Fp, pt)
        }
      }
      qt || (qt = new dp);
      var Ft = qt.get(tt);
      if (Ft) return Ft;
      if (qt.set(tt, dt), !Wt) var nt = ht ? function(tt) {
        return function(tt, pt, ht) {
          var Lt = pt(tt);
          return ap(tt) ? Lt : function(tt, pt) {
            for (var ht = -1, Lt = pt.length, Rt = tt.length; ++ht < Lt;) tt[Rt + ht] = pt[ht];
            return tt
          }(Lt, ht(tt))
        }(tt, ph, wp)
      }(tt) : ph(tt);
      return function(tt, pt) {
        for (var ht = -1, Lt = tt ? tt.length : 0; ++ht < Lt && !1 !== pt(tt[ht], ht, tt););
      }(nt || tt, (function(Rt, At) {
        nt && (Rt = tt[At = Rt]), Pp(dt, At, Fp(Rt, pt, ht, Lt, At, tt, qt))
      })), dt
    }

    function np(tt) {
      return !(!th(tt) || (pt = tt, tp && tp in pt)) && (Jp(tt) || xt(tt) ? Rp : dt).test(cp(tt));
      var pt
    }

    function vp(tt) {
      var pt = new tt.constructor(tt.byteLength);
      return new Up(pt).set(new Up(tt)), pt
    }

    function Zp(tt, pt, ht, Lt) {
      ht || (ht = {});
      for (var Rt = -1, At = pt.length; ++Rt < At;) {
        var bt = pt[Rt],
          Ut = Lt ? Lt(ht[bt], tt[bt], bt, ht, tt) : void 0;
        Pp(ht, bt, void 0 === Ut ? tt[bt] : Ut)
      }
      return ht
    }

    function yp(tt, pt) {
      var ht = tt.__data__;
      return function(tt) {
        var pt = typeof tt;
        return "string" == pt || "number" == pt || "symbol" == pt || "boolean" == pt ? "__proto__" !== tt : null === tt
      }(pt) ? ht["string" == typeof pt ? "string" : "hash"] : ht.map
    }

    function Np(tt, pt) {
      var ht = function(tt, pt) {
        return null == tt ? void 0 : tt[pt]
      }(tt, pt);
      return np(ht) ? ht : void 0
    }
    lp.prototype.clear = function() {
      this.__data__ = Ip ? Ip(null) : {}
    }, lp.prototype.delete = function(tt) {
      return this.has(tt) && delete this.__data__[tt]
    }, lp.prototype.get = function(tt) {
      var pt = this.__data__;
      if (Ip) {
        var ht = pt[tt];
        return ht === Lt ? void 0 : ht
      }
      return hp.call(pt, tt) ? pt[tt] : void 0
    }, lp.prototype.has = function(tt) {
      var pt = this.__data__;
      return Ip ? void 0 !== pt[tt] : hp.call(pt, tt)
    }, lp.prototype.set = function(tt, pt) {
      return this.__data__[tt] = Ip && void 0 === pt ? Lt : pt, this
    }, Xp.prototype.clear = function() {
      this.__data__ = []
    }, Xp.prototype.delete = function(tt) {
      var pt = this.__data__,
        ht = gp(pt, tt);
      return !(ht < 0) && (ht == pt.length - 1 ? pt.pop() : mp.call(pt, ht, 1), !0)
    }, Xp.prototype.get = function(tt) {
      var pt = this.__data__,
        ht = gp(pt, tt);
      return ht < 0 ? void 0 : pt[ht][1]
    }, Xp.prototype.has = function(tt) {
      return gp(this.__data__, tt) > -1
    }, Xp.prototype.set = function(tt, pt) {
      var ht = this.__data__,
        Lt = gp(ht, tt);
      return Lt < 0 ? ht.push([tt, pt]) : ht[Lt][1] = pt, this
    }, sp.prototype.clear = function() {
      this.__data__ = {
        hash: new lp,
        map: new(Kp || Xp),
        string: new lp
      }
    }, sp.prototype.delete = function(tt) {
      return yp(this, tt).delete(tt)
    }, sp.prototype.get = function(tt) {
      return yp(this, tt).get(tt)
    }, sp.prototype.has = function(tt) {
      return yp(this, tt).has(tt)
    }, sp.prototype.set = function(tt, pt) {
      return yp(this, tt).set(tt, pt), this
    }, dp.prototype.clear = function() {
      this.__data__ = new Xp
    }, dp.prototype.delete = function(tt) {
      return this.__data__.delete(tt)
    }, dp.prototype.get = function(tt) {
      return this.__data__.get(tt)
    }, dp.prototype.has = function(tt) {
      return this.__data__.has(tt)
    }, dp.prototype.set = function(tt, pt) {
      var ht = this.__data__;
      if (ht instanceof Xp) {
        var Lt = ht.__data__;
        if (!Kp || Lt.length < 199) return Lt.push([tt, pt]), this;
        ht = this.__data__ = new sp(Lt)
      }
      return ht.set(tt, pt), this
    };
    var wp = Tp ? Vt(Tp, Object) : function() {
        return []
      },
      xp = function(tt) {
        return Lp.call(tt)
      };

    function Hp(tt, pt) {
      return !!(pt = null == pt ? Rt : pt) && ("number" == typeof tt || Wt.test(tt)) && tt > -1 && tt % 1 == 0 && tt < pt
    }

    function Vp(tt) {
      var pt = tt && tt.constructor;
      return tt === ("function" == typeof pt && pt.prototype || St)
    }

    function cp(tt) {
      if (null != tt) {
        try {
          return pp.call(tt)
        } catch (pt) {}
        try {
          return tt + ""
        } catch (pt) {}
      }
      return ""
    }

    function zp(tt, pt) {
      return tt === pt || tt !== tt && pt !== pt
    }(fp && xp(new fp(new ArrayBuffer(1))) != It || Kp && xp(new Kp) != kt || ip && xp(ip.resolve()) != Ot || qp && xp(new qp) != ft || op && xp(new op) != qt) && (xp = function(tt) {
      var pt = Lp.call(tt),
        ht = pt == Tt ? tt.constructor : void 0,
        Lt = ht ? cp(ht) : void 0;
      if (Lt) switch (Lt) {
        case Qp:
          return It;
        case Yp:
          return kt;
        case Bp:
          return Ot;
        case Dp:
          return ft;
        case Mp:
          return qt
      }
      return pt
    });
    var ap = Array.isArray;

    function Ep(tt) {
      return null != tt && function(tt) {
        return "number" == typeof tt && tt > -1 && tt % 1 == 0 && tt <= Rt
      }(tt.length) && !Jp(tt)
    }
    var Sp = Op || function() {
      return !1
    };

    function Jp(tt) {
      var pt = th(tt) ? Lp.call(tt) : "";
      return pt == Gt || pt == et
    }

    function th(tt) {
      var pt = typeof tt;
      return !!tt && ("object" == pt || "function" == pt)
    }

    function ph(tt) {
      return Ep(tt) ? Wp(tt) : function(tt) {
        if (!Vp(tt)) return rp(tt);
        var pt = [];
        for (var ht in Object(tt)) hp.call(tt, ht) && "constructor" != ht && pt.push(ht);
        return pt
      }(tt)
    }
    tt.exports = function(tt) {
      return Fp(tt, !0, !0)
    }
  },
  42656: tt => {
    function pt(tt, pt, ht) {
      for (var Lt = tt.length, Rt = -1 / 0, At = 1 / 0, bt = 0; bt < Lt; bt++) {
        var Ut = (ht[0][bt] - tt[bt]) / pt[bt],
          Gt = (ht[1][bt] - tt[bt]) / pt[bt];
        if (Ut > Gt) {
          var et = Ut;
          Ut = Gt, Gt = et
        }
        if (Gt < Rt || Ut > At) return 1 / 0;
        Ut > Rt && (Rt = Ut), Gt < At && (At = Gt)
      }
      return Rt > At ? 1 / 0 : Rt
    }
    tt.exports = function(tt, ht, Lt, Rt) {
      var At = pt(ht, Lt, Rt);
      if (At === 1 / 0) tt = null;
      else {
        tt = tt || [];
        for (var bt = 0; bt < ht.length; bt++) tt[bt] = ht[bt] + Lt[bt] * At
      }
      return tt
    }, tt.exports.LO = pt
  },
  41927: (tt, pt, ht) => {
    var Lt = ht(41933);

    function Rt(tt) {
      for (var pt, ht, Rt = 0, At = tt.length, bt = 0; bt < tt.length;) {
        for (pt = tt[bt], ht = 0; bt < At && tt[bt] === pt;) ++bt, ++ht;
        Rt += Lt.log2(ht) / 7 | 0, Rt += Lt.log2(pt >>> 0) / 7 | 0, Rt += 2
      }
      return Rt
    }
    pt.size = Rt, pt.encode = function(tt, pt) {
      pt || (pt = new Uint8Array(Rt(tt)));
      for (var ht, Lt, At = 0, bt = pt.length, Ut = 0; Ut < tt.length;) {
        for (ht = tt[Ut], Lt = 0; Ut < tt.length && tt[Ut] === ht;) ++Ut, ++Lt;
        for (; At < bt && Lt >= 128;) pt[At++] = 128 + (127 & Lt), Lt >>>= 7;
        if (At >= bt) throw new Error("RLE buffer overflow");
        for (pt[At++] = Lt, ht >>>= 0; At < bt && ht >= 128;) pt[At++] = 128 + (127 & ht), ht >>>= 7;
        if (At >= bt) throw new Error("RLE buffer overflow");
        pt[At++] = ht
      }
      return pt
    }, pt.decode = function(tt, pt) {
      for (var ht, Lt, Rt, At, bt = pt.length, Ut = tt.length, Gt = 0, et = 0; et < Ut;) {
        for (ht = 0, Lt = 0; et < Ut && tt[et] >= 128;) ht += (127 & tt[et++]) << Lt, Lt += 7;
        if (ht += tt[et++] << Lt, et >= Ut) throw new Error("RLE buffer underrun");
        if (Gt + ht > bt) throw new Error("Chunk buffer overflow");
        for (Rt = 0, Lt = 0; et < Ut && tt[et] >= 128;) Rt += (127 & tt[et++]) << Lt, Lt += 7;
        if (et >= Ut) throw new Error("RLE buffer underrun");
        for (Rt += tt[et++] << Lt, At = 0; At < ht; ++At) pt[Gt++] = Rt
      }
      return pt
    }
  },
  41933: (tt, pt) => {
    function ht(tt) {
      var pt = 32;
      return (tt &= -tt) && pt--, 65535 & tt && (pt -= 16), 16711935 & tt && (pt -= 8), 252645135 & tt && (pt -= 4), 858993459 & tt && (pt -= 2), 1431655765 & tt && (pt -= 1), pt
    }
    pt.INT_BITS = 32, pt.INT_MAX = 2147483647, pt.INT_MIN = -1 << 31, pt.sign = function(tt) {
      return (tt > 0) - (tt < 0)
    }, pt.abs = function(tt) {
      var pt = tt >> 31;
      return (tt ^ pt) - pt
    }, pt.min = function(tt, pt) {
      return pt ^ (tt ^ pt) & -(tt < pt)
    }, pt.max = function(tt, pt) {
      return tt ^ (tt ^ pt) & -(tt < pt)
    }, pt.isPow2 = function(tt) {
      return !(tt & tt - 1) && !!tt
    }, pt.log2 = function(tt) {
      var pt, ht;
      return pt = (tt > 65535) << 4, pt |= ht = ((tt >>>= pt) > 255) << 3, pt |= ht = ((tt >>>= ht) > 15) << 2, (pt |= ht = ((tt >>>= ht) > 3) << 1) | (tt >>>= ht) >> 1
    }, pt.log10 = function(tt) {
      return tt >= 1e9 ? 9 : tt >= 1e8 ? 8 : tt >= 1e7 ? 7 : tt >= 1e6 ? 6 : tt >= 1e5 ? 5 : tt >= 1e4 ? 4 : tt >= 1e3 ? 3 : tt >= 100 ? 2 : tt >= 10 ? 1 : 0
    }, pt.popCount = function(tt) {
      return 16843009 * ((tt = (858993459 & (tt -= tt >>> 1 & 1431655765)) + (tt >>> 2 & 858993459)) + (tt >>> 4) & 252645135) >>> 24
    }, pt.countTrailingZeros = ht, pt.nextPow2 = function(tt) {
      return tt += 0 === tt, --tt, tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) + 1
    }, pt.prevPow2 = function(tt) {
      return tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) - (tt >>> 1)
    }, pt.parity = function(tt) {
      return tt ^= tt >>> 16, tt ^= tt >>> 8, tt ^= tt >>> 4, 27030 >>> (tt &= 15) & 1
    };
    var Lt = new Array(256);
    ! function(tt) {
      for (var pt = 0; pt < 256; ++pt) {
        var ht = pt,
          Lt = pt,
          Rt = 7;
        for (ht >>>= 1; ht; ht >>>= 1) Lt <<= 1, Lt |= 1 & ht, --Rt;
        tt[pt] = Lt << Rt & 255
      }
    }(Lt), pt.reverse = function(tt) {
      return Lt[255 & tt] << 24 | Lt[tt >>> 8 & 255] << 16 | Lt[tt >>> 16 & 255] << 8 | Lt[tt >>> 24 & 255]
    }, pt.interleave2 = function(tt, pt) {
      return (tt = 1431655765 & ((tt = 858993459 & ((tt = 252645135 & ((tt = 16711935 & ((tt &= 65535) | tt << 8)) | tt << 4)) | tt << 2)) | tt << 1)) | (pt = 1431655765 & ((pt = 858993459 & ((pt = 252645135 & ((pt = 16711935 & ((pt &= 65535) | pt << 8)) | pt << 4)) | pt << 2)) | pt << 1)) << 1
    }, pt.deinterleave2 = function(tt, pt) {
      return (tt = 65535 & ((tt = 16711935 & ((tt = 252645135 & ((tt = 858993459 & ((tt = tt >>> pt & 1431655765) | tt >>> 1)) | tt >>> 2)) | tt >>> 4)) | tt >>> 16)) << 16 >> 16
    }, pt.interleave3 = function(tt, pt, ht) {
      return tt = 1227133513 & ((tt = 3272356035 & ((tt = 251719695 & ((tt = 4278190335 & ((tt &= 1023) | tt << 16)) | tt << 8)) | tt << 4)) | tt << 2), (tt |= (pt = 1227133513 & ((pt = 3272356035 & ((pt = 251719695 & ((pt = 4278190335 & ((pt &= 1023) | pt << 16)) | pt << 8)) | pt << 4)) | pt << 2)) << 1) | (ht = 1227133513 & ((ht = 3272356035 & ((ht = 251719695 & ((ht = 4278190335 & ((ht &= 1023) | ht << 16)) | ht << 8)) | ht << 4)) | ht << 2)) << 2
    }, pt.deinterleave3 = function(tt, pt) {
      return (tt = 1023 & ((tt = 4278190335 & ((tt = 251719695 & ((tt = 3272356035 & ((tt = tt >>> pt & 1227133513) | tt >>> 2)) | tt >>> 4)) | tt >>> 8)) | tt >>> 16)) << 22 >> 22
    }, pt.nextCombination = function(tt) {
      var pt = tt | tt - 1;
      return pt + 1 | (~pt & -~pt) - 1 >>> ht(tt) + 1
    }
  },
  41327: (tt, pt, ht) => {
    ht.d(pt, {
      Color3: () => Lt.c,
      d: () => Lt.e
    });
    var Lt = ht(41329);
    (0, Lt.g)()
  },
  41955: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    var Lt = ht(41957);
    class Rt {
      static GetPlanes(tt) {
        const pt = [];
        for (let ht = 0; ht < 6; ht++) pt.push(new Lt.d(0, 0, 0, 0));
        return Rt.GetPlanesToRef(tt, pt), pt
      }
      static GetNearPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] + ht[2], pt.normal.y = ht[7] + ht[6], pt.normal.z = ht[11] + ht[10], pt.d = ht[15] + ht[14], pt.normalize()
      }
      static GetFarPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] - ht[2], pt.normal.y = ht[7] - ht[6], pt.normal.z = ht[11] - ht[10], pt.d = ht[15] - ht[14], pt.normalize()
      }
      static GetLeftPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] + ht[0], pt.normal.y = ht[7] + ht[4], pt.normal.z = ht[11] + ht[8], pt.d = ht[15] + ht[12], pt.normalize()
      }
      static GetRightPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] - ht[0], pt.normal.y = ht[7] - ht[4], pt.normal.z = ht[11] - ht[8], pt.d = ht[15] - ht[12], pt.normalize()
      }
      static GetTopPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] - ht[1], pt.normal.y = ht[7] - ht[5], pt.normal.z = ht[11] - ht[9], pt.d = ht[15] - ht[13], pt.normalize()
      }
      static GetBottomPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] + ht[1], pt.normal.y = ht[7] + ht[5], pt.normal.z = ht[11] + ht[9], pt.d = ht[15] + ht[13], pt.normalize()
      }
      static GetPlanesToRef(tt, pt) {
        Rt.GetNearPlaneToRef(tt, pt[0]), Rt.GetFarPlaneToRef(tt, pt[1]), Rt.GetLeftPlaneToRef(tt, pt[2]), Rt.GetRightPlaneToRef(tt, pt[3]), Rt.GetTopPlaneToRef(tt, pt[4]), Rt.GetBottomPlaneToRef(tt, pt[5])
      }
      static IsPointInFrustum(tt, pt) {
        for (let ht = 0; ht < 6; ht++)
          if (pt[ht].dotCoordinate(tt) < 0) return !1;
        return !0
      }
    }
  },
  41957: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    var Lt = ht(41225);
    class Rt {
      constructor(tt, pt, ht, Rt) {
        this.normal = new Lt.s(tt, pt, ht), this.d = Rt
      }
      bUt() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Rt(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let tt = this.normal.getHashCode();
        return tt = 397 * tt ^ this.d, tt
      }
      normalize() {
        const tt = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let pt = 0;
        return 0 !== tt && (pt = 1 / tt), this.normal.x *= pt, this.normal.y *= pt, this.normal.z *= pt, this.d *= pt, this
      }
      transform(tt) {
        const pt = Rt._TmpMatrix;
        tt.invertToRef(pt);
        const ht = pt.m,
          Lt = this.normal.x,
          At = this.normal.y,
          bt = this.normal.z,
          Ut = this.d,
          Gt = Lt * ht[0] + At * ht[1] + bt * ht[2] + Ut * ht[3],
          et = Lt * ht[4] + At * ht[5] + bt * ht[6] + Ut * ht[7],
          kt = Lt * ht[8] + At * ht[9] + bt * ht[10] + Ut * ht[11],
          mt = Lt * ht[12] + At * ht[13] + bt * ht[14] + Ut * ht[15];
        return new Rt(Gt, et, kt, mt)
      }
      dotCoordinate(tt) {
        return this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z + this.d
      }
      copyFromPoints(tt, pt, ht) {
        const Lt = pt.x - tt.x,
          Rt = pt.y - tt.y,
          At = pt.z - tt.z,
          bt = ht.x - tt.x,
          Ut = ht.y - tt.y,
          Gt = ht.z - tt.z,
          et = Rt * Gt - At * Ut,
          kt = At * bt - Lt * Gt,
          mt = Lt * Ut - Rt * bt,
          Tt = Math.sqrt(et * et + kt * kt + mt * mt);
        let Ot;
        return Ot = 0 !== Tt ? 1 / Tt : 0, this.normal.x = et * Ot, this.normal.y = kt * Ot, this.normal.z = mt * Ot, this.d = -(this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z), this
      }
      isFrontFacingTo(tt, pt) {
        return Lt.s.Dot(this.normal, tt) <= pt
      }
      signedDistanceTo(tt) {
        return Lt.s.Dot(tt, this.normal) + this.d
      }
      static FromArray(tt) {
        return new Rt(tt[0], tt[1], tt[2], tt[3])
      }
      static FromPoints(tt, pt, ht) {
        const Lt = new Rt(0, 0, 0, 0);
        return Lt.copyFromPoints(tt, pt, ht), Lt
      }
      static FromPositionAndNormal(tt, pt) {
        const ht = new Rt(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(tt, pt, ht)
      }
      static FromPositionAndNormalToRef(tt, pt, ht) {
        return ht.normal.Jw(pt), ht.normal.normalize(), ht.d = -tt.dot(ht.normal), ht
      }
      static SignedDistanceToPlaneFromPositionAndNormal(tt, pt, ht) {
        const Rt = -(pt.x * tt.x + pt.y * tt.y + pt.z * tt.z);
        return Lt.s.Dot(ht, pt) + Rt
      }
    }
    Rt._TmpMatrix = Lt.c.Identity()
  },
  41223: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      Matrix: () => Lt.c,
      Quaternion: () => Lt.g,
      RegisterMathVector: () => Lt.k,
      TmpVectors: () => Lt.n,
      Vector2: () => Lt.p,
      ar: () => Lt.s,
      Vector4: () => Lt.w
    });
    var Lt = ht(41225);
    (0, Lt.k)()
  },
  42300: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    class Lt {
      constructor(tt, pt, ht, Lt) {
        this.x = tt, this.y = pt, this.width = ht, this.height = Lt
      }
      toGlobal(tt, pt) {
        return new Lt(this.x * tt, this.y * pt, this.width * tt, this.height * pt)
      }
      toGlobalToRef(tt, pt, ht) {
        return ht.x = this.x * tt, ht.y = this.y * pt, ht.width = this.width * tt, ht.height = this.height * pt, this
      }
      clone() {
        return new Lt(this.x, this.y, this.width, this.height)
      }
    }
  },
  42119: (tt, pt, ht) => {
    function Lt() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
        const pt = 16 * Math.random() | 0;
        return ("x" === tt ? pt : 3 & pt | 8).toString(16)
      }))
    }
    ht.d(pt, {
      e: () => Lt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);