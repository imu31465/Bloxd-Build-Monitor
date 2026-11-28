/*! For license information please see 2ftl9.261.4f107fa5.chunk.js.LICENSE.txt */
export const id = 261;
export const ids = [261, 268];
export const modules = {
  39771: tt => {
    tt.exports = function(tt) {
      return null != tt && null != tt.constructor && "function" === typeof tt.constructor.isBuffer && tt.constructor.isBuffer(tt)
    }
  },
  39760: (tt, jt, bt) => {
    var dt = bt(39762),
      qt = bt(39765),
      Kt = bt(39771);
    bt.g.__TYPEDARRAY_POOL || (bt.g.__TYPEDARRAY_POOL = {
      UINT8: qt([32, 0]),
      UINT16: qt([32, 0]),
      UINT32: qt([32, 0]),
      INT8: qt([32, 0]),
      INT16: qt([32, 0]),
      INT32: qt([32, 0]),
      FLOAT: qt([32, 0]),
      DOUBLE: qt([32, 0]),
      DATA: qt([32, 0]),
      UINT8C: qt([32, 0]),
      BUFFER: qt([32, 0])
    });
    var Wt = "undefined" !== typeof Uint8ClampedArray,
      Dt = bt.g.__TYPEDARRAY_POOL;
    Dt.UINT8C || (Dt.UINT8C = qt([32, 0])), Dt.BUFFER || (Dt.BUFFER = qt([32, 0]));
    var Qt = Dt.DATA,
      Ct = Dt.BUFFER;

    function Jt(tt) {
      if (tt) {
        var jt = tt.length || tt.byteLength,
          bt = dt.log2(jt);
        Qt[bt].push(tt)
      }
    }

    function Vt(tt) {
      tt = dt.nextPow2(tt);
      var jt = dt.log2(tt),
        bt = Qt[jt];
      return bt.length > 0 ? bt.pop() : new ArrayBuffer(tt)
    }

    function pt(tt) {
      return new Uint8Array(Vt(tt), 0, tt)
    }

    function It(tt) {
      return new Uint16Array(Vt(2 * tt), 0, tt)
    }

    function Tt(tt) {
      return new Uint32Array(Vt(4 * tt), 0, tt)
    }

    function nt(tt) {
      return new Int8Array(Vt(tt), 0, tt)
    }

    function ot(tt) {
      return new Int16Array(Vt(2 * tt), 0, tt)
    }

    function rt(tt) {
      return new Int32Array(Vt(4 * tt), 0, tt)
    }

    function it(tt) {
      return new Float32Array(Vt(4 * tt), 0, tt)
    }

    function Rt(tt) {
      return new Float64Array(Vt(8 * tt), 0, tt)
    }

    function zt(tt) {
      return Wt ? new Uint8ClampedArray(Vt(tt), 0, tt) : pt(tt)
    }

    function lt(tt) {
      return new DataView(Vt(tt), 0, tt)
    }
    jt.free = function(tt) {
      if (Kt(tt)) Ct[dt.log2(tt.length)].push(tt);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(tt) && (tt = tt.buffer), !tt) return;
        var jt = tt.length || tt.byteLength,
          bt = 0 | dt.log2(jt);
        Qt[bt].push(tt)
      }
    }, jt.freeUint8 = jt.freeUint16 = jt.freeUint32 = jt.freeInt8 = jt.freeInt16 = jt.freeInt32 = jt.freeFloat32 = jt.freeFloat = jt.freeFloat64 = jt.freeDouble = jt.freeUint8Clamped = jt.freeDataView = function(tt) {
      Jt(tt.buffer)
    }, jt.freeArrayBuffer = Jt, jt.freeBuffer = function(tt) {
      Ct[dt.log2(tt.length)].push(tt)
    }, jt.malloc = function(tt, jt) {
      if (void 0 === jt || "arraybuffer" === jt) return Vt(tt);
      switch (jt) {
        case "uint8":
          return pt(tt);
        case "uint16":
          return It(tt);
        case "uint32":
          return Tt(tt);
        case "int8":
          return nt(tt);
        case "int16":
          return ot(tt);
        case "int32":
          return rt(tt);
        case "float":
        case "float32":
          return it(tt);
        case "double":
        case "float64":
          return Rt(tt);
        case "uint8_clamped":
          return zt(tt);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return lt(tt);
        default:
          return null
      }
      return null
    }, jt.mallocArrayBuffer = Vt, jt.mallocUint8 = pt, jt.mallocUint16 = It, jt.mallocUint32 = Tt, jt.mallocInt8 = nt, jt.mallocInt16 = ot, jt.mallocInt32 = rt, jt.mallocFloat32 = jt.mallocFloat = it, jt.mallocFloat64 = jt.mallocDouble = Rt, jt.mallocUint8Clamped = zt, jt.mallocDataView = lt, jt.clearCache = function() {
      for (var tt = 0; tt < 32; ++tt) Dt.UINT8[tt].length = 0, Dt.UINT16[tt].length = 0, Dt.UINT32[tt].length = 0, Dt.INT8[tt].length = 0, Dt.INT16[tt].length = 0, Dt.INT32[tt].length = 0, Dt.FLOAT[tt].length = 0, Dt.DOUBLE[tt].length = 0, Dt.UINT8C[tt].length = 0, Qt[tt].length = 0, Ct[tt].length = 0
    }
  },
  39762: (tt, jt) => {
    function bt(tt) {
      var jt = 32;
      return (tt &= -tt) && jt--, 65535 & tt && (jt -= 16), 16711935 & tt && (jt -= 8), 252645135 & tt && (jt -= 4), 858993459 & tt && (jt -= 2), 1431655765 & tt && (jt -= 1), jt
    }
    jt.INT_BITS = 32, jt.INT_MAX = 2147483647, jt.INT_MIN = -1 << 31, jt.sign = function(tt) {
      return (tt > 0) - (tt < 0)
    }, jt.abs = function(tt) {
      var jt = tt >> 31;
      return (tt ^ jt) - jt
    }, jt.min = function(tt, jt) {
      return jt ^ (tt ^ jt) & -(tt < jt)
    }, jt.max = function(tt, jt) {
      return tt ^ (tt ^ jt) & -(tt < jt)
    }, jt.isPow2 = function(tt) {
      return !(tt & tt - 1) && !!tt
    }, jt.log2 = function(tt) {
      var jt, bt;
      return jt = (tt > 65535) << 4, jt |= bt = ((tt >>>= jt) > 255) << 3, jt |= bt = ((tt >>>= bt) > 15) << 2, (jt |= bt = ((tt >>>= bt) > 3) << 1) | (tt >>>= bt) >> 1
    }, jt.log10 = function(tt) {
      return tt >= 1e9 ? 9 : tt >= 1e8 ? 8 : tt >= 1e7 ? 7 : tt >= 1e6 ? 6 : tt >= 1e5 ? 5 : tt >= 1e4 ? 4 : tt >= 1e3 ? 3 : tt >= 100 ? 2 : tt >= 10 ? 1 : 0
    }, jt.popCount = function(tt) {
      return 16843009 * ((tt = (858993459 & (tt -= tt >>> 1 & 1431655765)) + (tt >>> 2 & 858993459)) + (tt >>> 4) & 252645135) >>> 24
    }, jt.countTrailingZeros = bt, jt.nextPow2 = function(tt) {
      return tt += 0 === tt, --tt, tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) + 1
    }, jt.prevPow2 = function(tt) {
      return tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) - (tt >>> 1)
    }, jt.parity = function(tt) {
      return tt ^= tt >>> 16, tt ^= tt >>> 8, tt ^= tt >>> 4, 27030 >>> (tt &= 15) & 1
    };
    var dt = new Array(256);
    ! function(tt) {
      for (var jt = 0; jt < 256; ++jt) {
        var bt = jt,
          dt = jt,
          qt = 7;
        for (bt >>>= 1; bt; bt >>>= 1) dt <<= 1, dt |= 1 & bt, --qt;
        tt[jt] = dt << qt & 255
      }
    }(dt), jt.reverse = function(tt) {
      return dt[255 & tt] << 24 | dt[tt >>> 8 & 255] << 16 | dt[tt >>> 16 & 255] << 8 | dt[tt >>> 24 & 255]
    }, jt.interleave2 = function(tt, jt) {
      return (tt = 1431655765 & ((tt = 858993459 & ((tt = 252645135 & ((tt = 16711935 & ((tt &= 65535) | tt << 8)) | tt << 4)) | tt << 2)) | tt << 1)) | (jt = 1431655765 & ((jt = 858993459 & ((jt = 252645135 & ((jt = 16711935 & ((jt &= 65535) | jt << 8)) | jt << 4)) | jt << 2)) | jt << 1)) << 1
    }, jt.deinterleave2 = function(tt, jt) {
      return (tt = 65535 & ((tt = 16711935 & ((tt = 252645135 & ((tt = 858993459 & ((tt = tt >>> jt & 1431655765) | tt >>> 1)) | tt >>> 2)) | tt >>> 4)) | tt >>> 16)) << 16 >> 16
    }, jt.interleave3 = function(tt, jt, bt) {
      return tt = 1227133513 & ((tt = 3272356035 & ((tt = 251719695 & ((tt = 4278190335 & ((tt &= 1023) | tt << 16)) | tt << 8)) | tt << 4)) | tt << 2), (tt |= (jt = 1227133513 & ((jt = 3272356035 & ((jt = 251719695 & ((jt = 4278190335 & ((jt &= 1023) | jt << 16)) | jt << 8)) | jt << 4)) | jt << 2)) << 1) | (bt = 1227133513 & ((bt = 3272356035 & ((bt = 251719695 & ((bt = 4278190335 & ((bt &= 1023) | bt << 16)) | bt << 8)) | bt << 4)) | bt << 2)) << 2
    }, jt.deinterleave3 = function(tt, jt) {
      return (tt = 1023 & ((tt = 4278190335 & ((tt = 251719695 & ((tt = 3272356035 & ((tt = tt >>> jt & 1227133513) | tt >>> 2)) | tt >>> 4)) | tt >>> 8)) | tt >>> 16)) << 22 >> 22
    }, jt.nextCombination = function(tt) {
      var jt = tt | tt - 1;
      return jt + 1 | (~jt & -~jt) - 1 >>> bt(tt) + 1
    }
  },
  39756: (tt, jt, bt) => {
    tt.exports = function(tt, jt, bt) {
      switch (arguments.length) {
        case 1:
          return dt = [], Ct(qt = tt, qt, Jt, !0), dt;
        case 2:
          return "function" === typeof jt ? Ct(tt, tt, jt, !0) : function(tt, jt) {
            return dt = [], Ct(tt, jt, Jt, !1), dt
          }(tt, jt);
        case 3:
          return Ct(tt, jt, bt, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var qt
    };
    var dt, qt = bt(39760),
      Kt = bt(39774),
      Wt = bt(39779);

    function Dt(tt, jt) {
      for (var bt = 0; bt < tt; ++bt)
        if (!(jt[bt] <= jt[bt + tt])) return !0;
      return !1
    }

    function Qt(tt, jt, bt, dt) {
      for (var qt = 0, Kt = 0, Wt = 0, Qt = tt.length; Wt < Qt; ++Wt) {
        var Ct = tt[Wt];
        if (!Dt(jt, Ct)) {
          for (var Jt = 0; Jt < 2 * jt; ++Jt) bt[qt++] = Ct[Jt];
          dt[Kt++] = Wt
        }
      }
      return Kt
    }

    function Ct(tt, jt, bt, dt) {
      var Dt = tt.length,
        Ct = jt.length;
      if (!(Dt <= 0 || Ct <= 0)) {
        var Jt = tt[0].length >>> 1;
        if (!(Jt <= 0)) {
          var Vt, pt = qt.mallocDouble(2 * Jt * Dt),
            It = qt.mallocInt32(Dt);
          if ((Dt = Qt(tt, Jt, pt, It)) > 0) {
            if (1 === Jt && dt) Kt.init(Dt), Vt = Kt.sweepComplete(Jt, bt, 0, Dt, pt, It, 0, Dt, pt, It);
            else {
              var Tt = qt.mallocDouble(2 * Jt * Ct),
                nt = qt.mallocInt32(Ct);
              (Ct = Qt(jt, Jt, Tt, nt)) > 0 && (Kt.init(Dt + Ct), Vt = 1 === Jt ? Kt.sweepBipartite(Jt, bt, 0, Dt, pt, It, 0, Ct, Tt, nt) : Wt(Jt, bt, dt, Dt, pt, It, Ct, Tt, nt), qt.free(Tt), qt.free(nt))
            }
            qt.free(pt), qt.free(It)
          }
          return Vt
        }
      }
    }

    function Jt(tt, jt) {
      dt.push([tt, jt])
    }
  },
  39787: (tt, jt) => {
    var bt = "d",
      dt = "ax",
      qt = "fp",
      Kt = "es",
      Wt = "rs",
      Dt = "re",
      Qt = "rb",
      Ct = "bs",
      Jt = "be",
      Vt = "bb",
      pt = [bt, dt, "vv", Wt, Dt, Qt, "ri", Ct, Jt, Vt, "bi"];

    function It(tt) {
      var jt = "bruteForce" + (tt ? "Full" : "Partial"),
        dt = [],
        Wt = pt.slice();
      tt || Wt.splice(3, 0, qt);
      var Dt = ["function " + jt + "(" + Wt.join() + "){"];

      function Qt(jt, qt) {
        var Wt = function(tt, jt, dt) {
          var qt = "bruteForce" + (tt ? "Red" : "Blue") + (jt ? "Flip" : "") + (dt ? "Full" : ""),
            Wt = ["function ", qt, "(", pt.join(), "){", "var ", Kt, "=2*", bt, ";"],
            Dt = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            Qt = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (dt ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return tt ? Wt.push(Dt, "Q", ":", Qt) : Wt.push(Qt, "Q", ":", Dt), dt ? Wt.push("if(y1<x0||x1<y0)continue;") : jt ? Wt.push("if(y0<=x0||x1<y0)continue;") : Wt.push("if(y0<x0||x1<y0)continue;"), Wt.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), jt ? Wt.push("yi,xi") : Wt.push("xi,yi"), Wt.push(");if(rv!==void 0)return rv;}}}"), {
            name: qt,
            code: Wt.join("")
          }
        }(jt, qt, tt);
        dt.push(Wt.code), Dt.push("return " + Wt.name + "(" + pt.join() + ");")
      }
      Dt.push("if(re-rs>be-bs){"), tt ? (Qt(!0, !1), Dt.push("}else{"), Qt(!1, !1)) : (Dt.push("if(fp){"), Qt(!0, !0), Dt.push("}else{"), Qt(!0, !1), Dt.push("}}else{if(fp){"), Qt(!1, !0), Dt.push("}else{"), Qt(!1, !1), Dt.push("}")), Dt.push("}}return " + jt);
      var Ct = dt.join("") + Dt.join("");
      return new Function(Ct)()
    }
    jt.partial = It(!1), jt.full = It(!0)
  },
  39779: (tt, jt, bt) => {
    tt.exports = function(tt, jt, bt, Kt, Jt, St, Mt, Ht, ct) {
      ! function(tt, jt) {
        var bt = 8 * qt.log2(jt + 1) * (tt + 1) | 0,
          Kt = qt.nextPow2(zt * bt);
        Bt.length < Kt && (dt.free(Bt), Bt = dt.mallocInt32(Kt));
        var Wt = qt.nextPow2(lt * bt);
        Yt.length < Wt && (dt.free(Yt), Yt = dt.mallocDouble(Wt))
      }(tt, Kt + Mt);
      var st, mt = 0,
        et = 2 * tt;
      Nt(mt++, 0, 0, Kt, 0, Mt, bt ? 16 : 0, -1 / 0, 1 / 0), bt || Nt(mt++, 0, 0, Mt, 0, Kt, 1, -1 / 0, 1 / 0);
      for (; mt > 0;) {
        var Ut = (mt -= 1) * zt,
          Gt = Bt[Ut],
          xt = Bt[Ut + 1],
          ht = Bt[Ut + 2],
          Zt = Bt[Ut + 3],
          Pt = Bt[Ut + 4],
          ut = Bt[Ut + 5],
          gt = mt * lt,
          Xt = Yt[gt],
          Et = Yt[gt + 1],
          Ft = 1 & ut,
          yt = !!(16 & ut),
          Lt = Jt,
          kt = St,
          ft = Ht,
          wt = ct;
        if (Ft && (Lt = Ht, kt = ct, ft = Jt, wt = St), !(2 & ut && xt >= (ht = ot(tt, Gt, xt, ht, Lt, kt, Et))) && !(4 & ut && (xt = rt(tt, Gt, xt, ht, Lt, kt, Xt)) >= ht)) {
          var At = ht - xt,
            tj = Pt - Zt;
          if (yt) {
            if (tt * At * (At + tj) < It) {
              if (void 0 !== (st = Qt.scanComplete(tt, Gt, jt, xt, ht, Lt, kt, Zt, Pt, ft, wt))) return st;
              continue
            }
          } else {
            if (tt * Math.min(At, tj) < Vt) {
              if (void 0 !== (st = Wt(tt, Gt, jt, Ft, xt, ht, Lt, kt, Zt, Pt, ft, wt))) return st;
              continue
            }
            if (tt * At * tj < pt) {
              if (void 0 !== (st = Qt.scanBipartite(tt, Gt, jt, Ft, xt, ht, Lt, kt, Zt, Pt, ft, wt))) return st;
              continue
            }
          }
          var jj = Tt(tt, Gt, xt, ht, Lt, kt, Xt, Et);
          if (xt < jj)
            if (tt * (jj - xt) < Vt) {
              if (void 0 !== (st = Dt(tt, Gt + 1, jt, xt, jj, Lt, kt, Zt, Pt, ft, wt))) return st
            } else if (Gt === tt - 2) {
            if (void 0 !== (st = Ft ? Qt.sweepBipartite(tt, jt, Zt, Pt, ft, wt, xt, jj, Lt, kt) : Qt.sweepBipartite(tt, jt, xt, jj, Lt, kt, Zt, Pt, ft, wt))) return st
          } else Nt(mt++, Gt + 1, xt, jj, Zt, Pt, Ft, -1 / 0, 1 / 0), Nt(mt++, Gt + 1, Zt, Pt, xt, jj, 1 ^ Ft, -1 / 0, 1 / 0);
          if (jj < ht) {
            var bj = Ct(tt, Gt, Zt, Pt, ft, wt),
              dj = ft[et * bj + Gt],
              qj = nt(tt, Gt, bj, Pt, ft, wt, dj);
            if (qj < Pt && Nt(mt++, Gt, jj, ht, qj, Pt, (4 | Ft) + (yt ? 16 : 0), dj, Et), Zt < bj && Nt(mt++, Gt, jj, ht, Zt, bj, (2 | Ft) + (yt ? 16 : 0), Xt, dj), bj + 1 === qj) {
              if (void 0 !== (st = yt ? Ot(tt, Gt, jt, jj, ht, Lt, kt, bj, ft, wt[bj]) : vt(tt, Gt, jt, Ft, jj, ht, Lt, kt, bj, ft, wt[bj]))) return st
            } else if (bj < qj) {
              var Kj;
              if (yt) {
                if (jj < (Kj = it(tt, Gt, jj, ht, Lt, kt, dj))) {
                  var Wj = nt(tt, Gt, jj, Kj, Lt, kt, dj);
                  if (Gt === tt - 2) {
                    if (jj < Wj && void 0 !== (st = Qt.sweepComplete(tt, jt, jj, Wj, Lt, kt, bj, qj, ft, wt))) return st;
                    if (Wj < Kj && void 0 !== (st = Qt.sweepBipartite(tt, jt, Wj, Kj, Lt, kt, bj, qj, ft, wt))) return st
                  } else jj < Wj && Nt(mt++, Gt + 1, jj, Wj, bj, qj, 16, -1 / 0, 1 / 0), Wj < Kj && (Nt(mt++, Gt + 1, Wj, Kj, bj, qj, 0, -1 / 0, 1 / 0), Nt(mt++, Gt + 1, bj, qj, Wj, Kj, 1, -1 / 0, 1 / 0))
                }
              } else jj < (Kj = Ft ? Rt(tt, Gt, jj, ht, Lt, kt, dj) : it(tt, Gt, jj, ht, Lt, kt, dj)) && (Gt === tt - 2 ? st = Ft ? Qt.sweepBipartite(tt, jt, bj, qj, ft, wt, jj, Kj, Lt, kt) : Qt.sweepBipartite(tt, jt, jj, Kj, Lt, kt, bj, qj, ft, wt) : (Nt(mt++, Gt + 1, jj, Kj, bj, qj, Ft, -1 / 0, 1 / 0), Nt(mt++, Gt + 1, bj, qj, jj, Kj, 1 ^ Ft, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var dt = bt(39760),
      qt = bt(39762),
      Kt = bt(39787),
      Wt = Kt.partial,
      Dt = Kt.full,
      Qt = bt(39774),
      Ct = bt(39789),
      Jt = bt(39792),
      Vt = 128,
      pt = 1 << 22,
      It = 1 << 22,
      Tt = Jt("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      nt = Jt("lo===p0", ["p0"]),
      ot = Jt("lo<p0", ["p0"]),
      rt = Jt("hi<=p0", ["p0"]),
      it = Jt("lo<=p0&&p0<=hi", ["p0"]),
      Rt = Jt("lo<p0&&p0<=hi", ["p0"]),
      zt = 6,
      lt = 2,
      Bt = dt.mallocInt32(1024),
      Yt = dt.mallocDouble(1024);

    function Nt(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
      var Ct = zt * tt;
      Bt[Ct] = jt, Bt[Ct + 1] = bt, Bt[Ct + 2] = dt, Bt[Ct + 3] = qt, Bt[Ct + 4] = Kt, Bt[Ct + 5] = Wt;
      var Jt = lt * tt;
      Yt[Jt] = Dt, Yt[Jt + 1] = Qt
    }

    function vt(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt) {
      var Vt = 2 * tt,
        pt = Qt * Vt,
        It = Ct[pt + jt];
      tt: for (var Tt = qt, nt = qt * Vt; Tt < Kt; ++Tt, nt += Vt) {
        var ot = Wt[nt + jt],
          rt = Wt[nt + jt + tt];
        if (!(It < ot || rt < It) && (!dt || It !== ot)) {
          for (var it, Rt = Dt[Tt], zt = jt + 1; zt < tt; ++zt) {
            ot = Wt[nt + zt], rt = Wt[nt + zt + tt];
            var lt = Ct[pt + zt],
              Bt = Ct[pt + zt + tt];
            if (rt < lt || Bt < ot) continue tt
          }
          if (void 0 !== (it = dt ? bt(Jt, Rt) : bt(Rt, Jt))) return it
        }
      }
    }

    function Ot(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct) {
      var Jt = 2 * tt,
        Vt = Dt * Jt,
        pt = Qt[Vt + jt];
      tt: for (var It = dt, Tt = dt * Jt; It < qt; ++It, Tt += Jt) {
        var nt = Wt[It];
        if (nt !== Ct) {
          var ot = Kt[Tt + jt],
            rt = Kt[Tt + jt + tt];
          if (!(pt < ot || rt < pt)) {
            for (var it = jt + 1; it < tt; ++it) {
              ot = Kt[Tt + it], rt = Kt[Tt + it + tt];
              var Rt = Qt[Vt + it],
                zt = Qt[Vt + it + tt];
              if (rt < Rt || zt < ot) continue tt
            }
            var lt = bt(nt, Ct);
            if (void 0 !== lt) return lt
          }
        }
      }
    }
  },
  39789: (tt, jt, bt) => {
    tt.exports = function(tt, jt, bt, Wt, Dt, Qt) {
      if (Wt <= bt + 1) return bt;
      var Ct = bt,
        Jt = Wt,
        Vt = Wt + bt >>> 1,
        pt = 2 * tt,
        It = Vt,
        Tt = Dt[pt * Vt + jt];
      for (; Ct < Jt;) {
        if (Jt - Ct < qt) {
          Kt(tt, jt, Ct, Jt, Dt, Qt), Tt = Dt[pt * Vt + jt];
          break
        }
        var nt = Jt - Ct,
          ot = Math.random() * nt + Ct | 0,
          rt = Dt[pt * ot + jt],
          it = Math.random() * nt + Ct | 0,
          Rt = Dt[pt * it + jt],
          zt = Math.random() * nt + Ct | 0,
          lt = Dt[pt * zt + jt];
        rt <= Rt ? lt >= Rt ? (It = it, Tt = Rt) : rt >= lt ? (It = ot, Tt = rt) : (It = zt, Tt = lt) : Rt >= lt ? (It = it, Tt = Rt) : lt >= rt ? (It = ot, Tt = rt) : (It = zt, Tt = lt);
        for (var Bt = pt * (Jt - 1), Yt = pt * It, Nt = 0; Nt < pt; ++Nt, ++Bt, ++Yt) {
          var vt = Dt[Bt];
          Dt[Bt] = Dt[Yt], Dt[Yt] = vt
        }
        var Ot = Qt[Jt - 1];
        Qt[Jt - 1] = Qt[It], Qt[It] = Ot;
        for (Bt = pt * (Jt - 1), Yt = pt * (It = dt(tt, jt, Ct, Jt - 1, Dt, Qt, Tt)), Nt = 0; Nt < pt; ++Nt, ++Bt, ++Yt) {
          vt = Dt[Bt];
          Dt[Bt] = Dt[Yt], Dt[Yt] = vt
        }
        Ot = Qt[Jt - 1];
        if (Qt[Jt - 1] = Qt[It], Qt[It] = Ot, Vt < It) {
          for (Jt = It - 1; Ct < Jt && Dt[pt * (Jt - 1) + jt] === Tt;) Jt -= 1;
          Jt += 1
        } else {
          if (!(It < Vt)) break;
          for (Ct = It + 1; Ct < Jt && Dt[pt * Ct + jt] === Tt;) Ct += 1
        }
      }
      return dt(tt, jt, bt, Vt, Dt, Qt, Dt[pt * Vt + jt])
    };
    var dt = bt(39792)("lo<p0", ["p0"]),
      qt = 8;

    function Kt(tt, jt, bt, dt, qt, Kt) {
      for (var Wt = 2 * tt, Dt = Wt * (bt + 1) + jt, Qt = bt + 1; Qt < dt; ++Qt, Dt += Wt)
        for (var Ct = qt[Dt], Jt = Qt, Vt = Wt * (Qt - 1); Jt > bt && qt[Vt + jt] > Ct; --Jt, Vt -= Wt) {
          for (var pt = Vt, It = Vt + Wt, Tt = 0; Tt < Wt; ++Tt, ++pt, ++It) {
            var nt = qt[pt];
            qt[pt] = qt[It], qt[It] = nt
          }
          var ot = Kt[Jt];
          Kt[Jt] = Kt[Jt - 1], Kt[Jt - 1] = ot
        }
    }
  },
  39792: tt => {
    tt.exports = function(tt, bt) {
      var dt = "abcdef".split("").concat(bt),
        qt = [];
      tt.indexOf("lo") >= 0 && qt.push("lo=e[k+n]");
      tt.indexOf("hi") >= 0 && qt.push("hi=e[k+o]");
      return dt.push(jt.replace("_", qt.join()).replace("$", tt)), Function.apply(void 0, dt)
    };
    var jt = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  39776: tt => {
    tt.exports = function(tt, dt) {
      dt <= 4 * jt ? bt(0, dt - 1, tt) : Ct(0, dt - 1, tt)
    };
    var jt = 32;

    function bt(tt, jt, bt) {
      for (var dt = 2 * (tt + 1), qt = tt + 1; qt <= jt; ++qt) {
        for (var Kt = bt[dt++], Wt = bt[dt++], Dt = qt, Qt = dt - 2; Dt-- > tt;) {
          var Ct = bt[Qt - 2],
            Jt = bt[Qt - 1];
          if (Ct < Kt) break;
          if (Ct === Kt && Jt < Wt) break;
          bt[Qt] = Ct, bt[Qt + 1] = Jt, Qt -= 2
        }
        bt[Qt] = Kt, bt[Qt + 1] = Wt
      }
    }

    function dt(tt, jt, bt) {
      jt *= 2;
      var dt = bt[tt *= 2],
        qt = bt[tt + 1];
      bt[tt] = bt[jt], bt[tt + 1] = bt[jt + 1], bt[jt] = dt, bt[jt + 1] = qt
    }

    function qt(tt, jt, bt) {
      jt *= 2, bt[tt *= 2] = bt[jt], bt[tt + 1] = bt[jt + 1]
    }

    function Kt(tt, jt, bt, dt) {
      jt *= 2, bt *= 2;
      var qt = dt[tt *= 2],
        Kt = dt[tt + 1];
      dt[tt] = dt[jt], dt[tt + 1] = dt[jt + 1], dt[jt] = dt[bt], dt[jt + 1] = dt[bt + 1], dt[bt] = qt, dt[bt + 1] = Kt
    }

    function Wt(tt, jt, bt, dt, qt) {
      jt *= 2, qt[tt *= 2] = qt[jt], qt[jt] = bt, qt[tt + 1] = qt[jt + 1], qt[jt + 1] = dt
    }

    function Dt(tt, jt, bt) {
      jt *= 2;
      var dt = bt[tt *= 2],
        qt = bt[jt];
      return !(dt < qt) && (dt !== qt || bt[tt + 1] > bt[jt + 1])
    }

    function Qt(tt, jt, bt, dt) {
      var qt = dt[tt *= 2];
      return qt < jt || qt === jt && dt[tt + 1] < bt
    }

    function Ct(tt, Jt, Vt) {
      var pt = (Jt - tt + 1) / 6 | 0,
        It = tt + pt,
        Tt = Jt - pt,
        nt = tt + Jt >> 1,
        ot = nt - pt,
        rt = nt + pt,
        it = It,
        Rt = ot,
        zt = nt,
        lt = rt,
        Bt = Tt,
        Yt = tt + 1,
        Nt = Jt - 1,
        vt = 0;
      Dt(it, Rt, Vt) && (vt = it, it = Rt, Rt = vt), Dt(lt, Bt, Vt) && (vt = lt, lt = Bt, Bt = vt), Dt(it, zt, Vt) && (vt = it, it = zt, zt = vt), Dt(Rt, zt, Vt) && (vt = Rt, Rt = zt, zt = vt), Dt(it, lt, Vt) && (vt = it, it = lt, lt = vt), Dt(zt, lt, Vt) && (vt = zt, zt = lt, lt = vt), Dt(Rt, Bt, Vt) && (vt = Rt, Rt = Bt, Bt = vt), Dt(Rt, zt, Vt) && (vt = Rt, Rt = zt, zt = vt), Dt(lt, Bt, Vt) && (vt = lt, lt = Bt, Bt = vt);
      for (var Ot = Vt[2 * Rt], St = Vt[2 * Rt + 1], Mt = Vt[2 * lt], Ht = Vt[2 * lt + 1], ct = 2 * it, st = 2 * zt, mt = 2 * Bt, et = 2 * It, Ut = 2 * nt, Gt = 2 * Tt, xt = 0; xt < 2; ++xt) {
        var ht = Vt[ct + xt],
          Zt = Vt[st + xt],
          Pt = Vt[mt + xt];
        Vt[et + xt] = ht, Vt[Ut + xt] = Zt, Vt[Gt + xt] = Pt
      }
      qt(ot, tt, Vt), qt(rt, Jt, Vt);
      for (var ut = Yt; ut <= Nt; ++ut)
        if (Qt(ut, Ot, St, Vt)) ut !== Yt && dt(ut, Yt, Vt), ++Yt;
        else if (!Qt(ut, Mt, Ht, Vt))
        for (;;) {
          if (Qt(Nt, Mt, Ht, Vt)) {
            Qt(Nt, Ot, St, Vt) ? (Kt(ut, Yt, Nt, Vt), ++Yt, --Nt) : (dt(ut, Nt, Vt), --Nt);
            break
          }
          if (--Nt < ut) break
        }
      Wt(tt, Yt - 1, Ot, St, Vt), Wt(Jt, Nt + 1, Mt, Ht, Vt), Yt - 2 - tt <= jt ? bt(tt, Yt - 2, Vt) : Ct(tt, Yt - 2, Vt), Jt - (Nt + 2) <= jt ? bt(Nt + 2, Jt, Vt) : Ct(Nt + 2, Jt, Vt), Nt - Yt <= jt ? bt(Yt, Nt, Vt) : Ct(Yt, Nt, Vt)
    }
  },
  39774: (tt, jt, bt) => {
    tt.exports = {
      init: function(tt) {
        var jt = qt.nextPow2(tt);
        Qt.length < jt && (dt.free(Qt), Qt = dt.mallocInt32(jt));
        Ct.length < jt && (dt.free(Ct), Ct = dt.mallocInt32(jt));
        Jt.length < jt && (dt.free(Jt), Jt = dt.mallocInt32(jt));
        Vt.length < jt && (dt.free(Vt), Vt = dt.mallocInt32(jt));
        pt.length < jt && (dt.free(pt), pt = dt.mallocInt32(jt));
        It.length < jt && (dt.free(It), It = dt.mallocInt32(jt));
        var bt = 8 * jt;
        Tt.length < bt && (dt.free(Tt), Tt = dt.mallocDouble(bt))
      },
      sweepBipartite: function(tt, jt, bt, dt, qt, Dt, pt, It, rt, it) {
        for (var Rt = 0, zt = 2 * tt, lt = tt - 1, Bt = zt - 1, Yt = bt; Yt < dt; ++Yt) {
          var Nt = Dt[Yt],
            vt = zt * Yt;
          Tt[Rt++] = qt[vt + lt], Tt[Rt++] = -(Nt + 1), Tt[Rt++] = qt[vt + Bt], Tt[Rt++] = Nt
        }
        for (Yt = pt; Yt < It; ++Yt) {
          Nt = it[Yt] + Wt;
          var Ot = zt * Yt;
          Tt[Rt++] = rt[Ot + lt], Tt[Rt++] = -Nt, Tt[Rt++] = rt[Ot + Bt], Tt[Rt++] = Nt
        }
        var St = Rt >>> 1;
        Kt(Tt, St);
        var Mt = 0,
          Ht = 0;
        for (Yt = 0; Yt < St; ++Yt) {
          var ct = 0 | Tt[2 * Yt + 1];
          if (ct >= Wt) nt(Jt, Vt, Ht--, ct = ct - Wt | 0);
          else if (ct >= 0) nt(Qt, Ct, Mt--, ct);
          else if (ct <= -Wt) {
            ct = -ct - Wt | 0;
            for (var st = 0; st < Mt; ++st) {
              if (void 0 !== (mt = jt(Qt[st], ct))) return mt
            }
            ot(Jt, Vt, Ht++, ct)
          } else {
            ct = -ct - 1 | 0;
            for (st = 0; st < Ht; ++st) {
              var mt;
              if (void 0 !== (mt = jt(ct, Jt[st]))) return mt
            }
            ot(Qt, Ct, Mt++, ct)
          }
        }
      },
      sweepComplete: function(tt, jt, bt, dt, qt, Wt, Dt, rt, it, Rt) {
        for (var zt = 0, lt = 2 * tt, Bt = tt - 1, Yt = lt - 1, Nt = bt; Nt < dt; ++Nt) {
          var vt = Wt[Nt] + 1 << 1,
            Ot = lt * Nt;
          Tt[zt++] = qt[Ot + Bt], Tt[zt++] = -vt, Tt[zt++] = qt[Ot + Yt], Tt[zt++] = vt
        }
        for (Nt = Dt; Nt < rt; ++Nt) {
          vt = Rt[Nt] + 1 << 1;
          var St = lt * Nt;
          Tt[zt++] = it[St + Bt], Tt[zt++] = 1 | -vt, Tt[zt++] = it[St + Yt], Tt[zt++] = 1 | vt
        }
        var Mt = zt >>> 1;
        Kt(Tt, Mt);
        var Ht = 0,
          ct = 0,
          st = 0;
        for (Nt = 0; Nt < Mt; ++Nt) {
          var mt = 0 | Tt[2 * Nt + 1],
            et = 1 & mt;
          if (Nt < Mt - 1 && mt >> 1 === Tt[2 * Nt + 3] >> 1 && (et = 2, Nt += 1), mt < 0) {
            for (var Ut = -(mt >> 1) - 1, Gt = 0; Gt < st; ++Gt) {
              if (void 0 !== (xt = jt(pt[Gt], Ut))) return xt
            }
            if (0 !== et)
              for (Gt = 0; Gt < Ht; ++Gt) {
                if (void 0 !== (xt = jt(Qt[Gt], Ut))) return xt
              }
            if (1 !== et)
              for (Gt = 0; Gt < ct; ++Gt) {
                var xt;
                if (void 0 !== (xt = jt(Jt[Gt], Ut))) return xt
              }
            0 === et ? ot(Qt, Ct, Ht++, Ut) : 1 === et ? ot(Jt, Vt, ct++, Ut) : 2 === et && ot(pt, It, st++, Ut)
          } else {
            Ut = (mt >> 1) - 1;
            0 === et ? nt(Qt, Ct, Ht--, Ut) : 1 === et ? nt(Jt, Vt, ct--, Ut) : 2 === et && nt(pt, It, st--, Ut)
          }
        }
      },
      scanBipartite: function(tt, jt, bt, dt, qt, Dt, Jt, Vt, pt, It, rt, it) {
        var Rt = 0,
          zt = 2 * tt,
          lt = jt,
          Bt = jt + tt,
          Yt = 1,
          Nt = 1;
        dt ? Nt = Wt : Yt = Wt;
        for (var vt = qt; vt < Dt; ++vt) {
          var Ot = vt + Yt,
            St = zt * vt;
          Tt[Rt++] = Jt[St + lt], Tt[Rt++] = -Ot, Tt[Rt++] = Jt[St + Bt], Tt[Rt++] = Ot
        }
        for (vt = pt; vt < It; ++vt) {
          Ot = vt + Nt;
          var Mt = zt * vt;
          Tt[Rt++] = rt[Mt + lt], Tt[Rt++] = -Ot
        }
        var Ht = Rt >>> 1;
        Kt(Tt, Ht);
        var ct = 0;
        for (vt = 0; vt < Ht; ++vt) {
          var st = 0 | Tt[2 * vt + 1];
          if (st < 0) {
            var mt = !1;
            if ((Ot = -st) >= Wt ? (mt = !dt, Ot -= Wt) : (mt = !!dt, Ot -= 1), mt) ot(Qt, Ct, ct++, Ot);
            else {
              var et = it[Ot],
                Ut = zt * Ot,
                Gt = rt[Ut + jt + 1],
                xt = rt[Ut + jt + 1 + tt];
              tt: for (var ht = 0; ht < ct; ++ht) {
                var Zt = Qt[ht],
                  Pt = zt * Zt;
                if (!(xt < Jt[Pt + jt + 1] || Jt[Pt + jt + 1 + tt] < Gt)) {
                  for (var ut = jt + 2; ut < tt; ++ut)
                    if (rt[Ut + ut + tt] < Jt[Pt + ut] || Jt[Pt + ut + tt] < rt[Ut + ut]) continue tt;
                  var gt, Xt = Vt[Zt];
                  if (void 0 !== (gt = dt ? bt(et, Xt) : bt(Xt, et))) return gt
                }
              }
            }
          } else nt(Qt, Ct, ct--, st - Yt)
        }
      },
      scanComplete: function(tt, jt, bt, dt, qt, Dt, Ct, Jt, Vt, pt, It) {
        for (var nt = 0, ot = 2 * tt, rt = jt, it = jt + tt, Rt = dt; Rt < qt; ++Rt) {
          var zt = Rt + Wt,
            lt = ot * Rt;
          Tt[nt++] = Dt[lt + rt], Tt[nt++] = -zt, Tt[nt++] = Dt[lt + it], Tt[nt++] = zt
        }
        for (Rt = Jt; Rt < Vt; ++Rt) {
          zt = Rt + 1;
          var Bt = ot * Rt;
          Tt[nt++] = pt[Bt + rt], Tt[nt++] = -zt
        }
        var Yt = nt >>> 1;
        Kt(Tt, Yt);
        var Nt = 0;
        for (Rt = 0; Rt < Yt; ++Rt) {
          var vt = 0 | Tt[2 * Rt + 1];
          if (vt < 0) {
            if ((zt = -vt) >= Wt) Qt[Nt++] = zt - Wt;
            else {
              var Ot = It[zt -= 1],
                St = ot * zt,
                Mt = pt[St + jt + 1],
                Ht = pt[St + jt + 1 + tt];
              tt: for (var ct = 0; ct < Nt; ++ct) {
                var st = Qt[ct],
                  mt = Ct[st];
                if (mt === Ot) break;
                var et = ot * st;
                if (!(Ht < Dt[et + jt + 1] || Dt[et + jt + 1 + tt] < Mt)) {
                  for (var Ut = jt + 2; Ut < tt; ++Ut)
                    if (pt[St + Ut + tt] < Dt[et + Ut] || Dt[et + Ut + tt] < pt[St + Ut]) continue tt;
                  var Gt = bt(mt, Ot);
                  if (void 0 !== Gt) return Gt
                }
              }
            }
          } else {
            for (zt = vt - Wt, ct = Nt - 1; ct >= 0; --ct)
              if (Qt[ct] === zt) {
                for (Ut = ct + 1; Ut < Nt; ++Ut) Qt[Ut - 1] = Qt[Ut];
                break
              }-- Nt
          }
        }
      }
    };
    var dt = bt(39760),
      qt = bt(39762),
      Kt = bt(39776),
      Wt = 1 << 28,
      Dt = 1024,
      Qt = dt.mallocInt32(Dt),
      Ct = dt.mallocInt32(Dt),
      Jt = dt.mallocInt32(Dt),
      Vt = dt.mallocInt32(Dt),
      pt = dt.mallocInt32(Dt),
      It = dt.mallocInt32(Dt),
      Tt = dt.mallocDouble(8192);

    function nt(tt, jt, bt, dt) {
      var qt = jt[dt],
        Kt = tt[bt - 1];
      tt[qt] = Kt, jt[Kt] = qt
    }

    function ot(tt, jt, bt, dt) {
      tt[bt] = dt, jt[dt] = bt
    }
  },
  39765: tt => {
    function jt(tt, bt, dt) {
      var qt = 0 | tt[dt];
      if (qt <= 0) return [];
      var Kt, Wt = new Array(qt);
      if (dt === tt.length - 1)
        for (Kt = 0; Kt < qt; ++Kt) Wt[Kt] = bt;
      else
        for (Kt = 0; Kt < qt; ++Kt) Wt[Kt] = jt(tt, bt, dt + 1);
      return Wt
    }
    tt.exports = function(tt, bt) {
      switch ("undefined" === typeof bt && (bt = 0), typeof tt) {
        case "number":
          if (tt > 0) return function(tt, jt) {
            var bt, dt;
            for (bt = new Array(tt), dt = 0; dt < tt; ++dt) bt[dt] = jt;
            return bt
          }(0 | tt, bt);
          break;
        case "object":
          if ("number" === typeof tt.length) return jt(tt, bt, 0)
      }
      return []
    }
  },
  39735: (tt, jt, bt) => {
    tt.exports = function() {
      var tt = this;
      this.components = {}, this.comps = this.components;
      var jt = this.components,
        bt = 1,
        qt = {},
        Kt = [],
        Wt = [],
        Dt = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function Qt(tt, bt) {
        var dt = jt[bt],
          Kt = qt[bt],
          Wt = Kt.hash[tt];
        Wt && (Kt.remove(tt), dt.PU && (dt.multi ? (Wt.forEach((jt => {
          jt && dt.PU(tt, jt)
        })), Wt.length = 0) : dt.PU(tt, Wt)), Dt.removals.push(Kt), Ct())
      }

      function Ct() {
        Dt.timeout || (Dt.timeout = !0, setTimeout(Jt, 1))
      }

      function Jt() {
        Dt.timeout = !1, Vt()
      }

      function Vt() {
        Dt.multiComps.length && function(tt) {
          for (var jt = 0; jt < tt.length; jt++) {
            var {
              entID: bt,
              data: dt
            } = tt[jt], qt = dt.hash[bt];
            if (qt) {
              for (var Kt = 0; Kt < qt.length; Kt++) qt[Kt] || (qt.splice(Kt, 1), Kt--);
              0 === qt.length && (dt.remove(bt), Dt.removals.push(dt))
            }
          }
          tt.length = 0
        }(Dt.multiComps), Dt.removals.length && function(tt) {
          for (var jt = 0; jt < tt.length; jt++) {
            tt[jt].flush()
          }
          tt.length = 0
        }(Dt.removals)
      }
      this.nT = qt, this._systems = Kt, this._renderSystems = Wt, this.K8 = function(jt) {
        var dt = bt++;
        return Array.isArray(jt) && jt.forEach((jt => tt.wZ(dt, jt))), dt
      }, this.deleteEntity = function(jt) {
        return Object.keys(qt).forEach((tt => {
          qt[tt].hash[jt] && Qt(jt, tt)
        })), tt
      }, this.ldt = function(tt) {
        if (!tt) throw new Error("Missing component definition");
        var bt = tt.name;
        if (!bt) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof bt) throw new Error("Component name must be a string.");
        if ("" === bt) throw new Error("Component name must be a non-empty string.");
        if (qt[bt]) throw new Error(`Component ${bt} already exists.`);
        var Dt = {};
        return Dt.name = bt, Dt.multi = !!tt.multi, Dt.order = isNaN(tt.order) ? 99 : tt.order, Dt.stateConstructor = tt.stateConstructor || null, Dt.state = tt.state || {}, Dt.zN = tt.zN || null, Dt.PU = tt.PU || null, Dt.system = tt.system || null, Dt.vN = tt.vN || null, jt[bt] = Dt, qt[bt] = new dt, qt[bt]._pendingMultiCleanup = !1, qt[bt]._multiCleanupIDs = Dt.multi ? [] : null, Dt.system && (Kt.push(bt), Kt.sort(((tt, bt) => jt[tt].order - jt[bt].order))), Dt.vN && (Wt.push(bt), Wt.sort(((tt, bt) => jt[tt].order - jt[bt].order))), bt
      }, this.overwriteComponent = function(tt, bt) {
        var dt = jt[tt];
        if (!dt) throw new Error(`Unknown component: ${tt}`);
        if (!bt) throw new Error("Missing component definition");
        if (dt.name !== bt.name) throw new Error("Overwriting component must use the same name property.");
        var Dt = {};
        Dt.name = tt, Dt.multi = !!bt.multi, Dt.order = isNaN(bt.order) ? 99 : bt.order, Dt.state = bt.state || {}, Dt.zN = bt.zN || null, Dt.PU = bt.PU || null, Dt.system = bt.system || null, Dt.vN = bt.vN || null, jt[tt] = Dt, qt[tt]._pendingMultiCleanup = !1, qt[tt]._multiCleanupIDs = Dt.multi ? [] : null;
        var Qt = Kt.indexOf(tt);
        Dt.system && Qt < 0 && Kt.push(tt), !Dt.system && Qt >= 0 && Kt.splice(Qt, 1), Kt.sort(((tt, bt) => jt[tt].order - jt[bt].order));
        var Ct = Wt.indexOf(tt);
        Dt.vN && Ct < 0 && Wt.push(tt), !Dt.vN && Ct >= 0 && Wt.splice(Ct, 1), Wt.sort(((tt, bt) => jt[tt].order - jt[bt].order));
        var Jt = Dt.state;
        return this.xZ(tt).forEach((tt => {
          for (var jt in Jt) jt in tt || (tt[jt] = Jt[jt]);
          Dt.zN && Dt.zN(tt.uZ, tt)
        })), tt
      }, this.deleteComponent = function(bt) {
        var dt = qt[bt];
        if (!dt) throw new Error(`Unknown component: ${bt}`);
        dt.flush(), dt.list.forEach((tt => {
          tt && Qt(tt.uZ || tt[0].uZ, bt)
        }));
        var Dt = Kt.indexOf(bt),
          Ct = Wt.indexOf(bt);
        return Dt > -1 && Kt.splice(Dt, 1), Ct > -1 && Wt.splice(Ct, 1), qt[bt].dispose(), delete qt[bt], delete jt[bt], tt
      }, this.wZ = function(tt, bt, dt) {
        var Kt, Wt = jt[bt],
          Dt = qt[bt];
        if (!Dt) throw new Error(`Unknown component: ${bt}.`);
        if (Dt.hash[tt] && !Wt.multi) throw new Error(`Entity ${tt} already has component: ${bt}.`);
        if (Wt.stateConstructor) {
          if (!(Kt = new Wt.stateConstructor).hasOwnProperty("uZ")) throw new Error(`Component ${Wt.name} stateConstructor type does not have property __id`);
          Object.assign(Kt, Wt.state, dt)
        } else Kt = {
          uZ: tt,
          ...Wt.state,
          ...dt
        };
        if (Kt.uZ = tt, Wt.multi) {
          var Qt = Dt.hash[tt];
          Qt || (Qt = [], Dt.add(tt, Qt)), Qt.push(Kt)
        } else Dt.add(tt, Kt);
        return Wt.zN && Wt.zN(tt, Kt), this
      }, this.Vbt = function(tt, jt) {
        var bt = qt[jt];
        if (!bt) throw new Error(`Unknown component: ${jt}.`);
        return !!bt.hash[tt]
      }, this.RP = function(jt, bt) {
        if (!qt[bt]) throw new Error(`Unknown component: ${bt}.`);
        return Qt(jt, bt), tt
      }, this.getState = function(tt, jt) {
        var bt = qt[jt];
        if (!bt) throw new Error(`Unknown component: ${jt}.`);
        return bt.hash[tt]
      }, this.xZ = function(tt) {
        var jt = qt[tt];
        if (!jt) throw new Error(`Unknown component: ${tt}.`);
        return Vt(), jt.list
      }, this.Abt = function(tt) {
        if (!qt[tt]) throw new Error(`Unknown component: ${tt}.`);
        var jt = qt[tt].hash;
        return tt => jt[tt]
      }, this.Wdt = function(tt) {
        if (!qt[tt]) throw new Error(`Unknown component: ${tt}.`);
        var jt = qt[tt].hash;
        return tt => !!jt[tt]
      }, this.BJ = function(bt) {
        Vt();
        for (var dt = 0; dt < Kt.length; dt++) {
          var Wt = Kt[dt],
            Dt = jt[Wt],
            Qt = qt[Wt];
          Dt.system(bt, Qt.list), Vt()
        }
        return tt
      }, this.render = function(bt) {
        Vt();
        for (var dt = 0; dt < Wt.length; dt++) {
          var Kt = Wt[dt],
            Dt = jt[Kt],
            Qt = qt[Kt];
          Dt.vN(bt, Qt.list), Vt()
        }
        return tt
      }, this.removeMultiComponent = function(bt, dt, Kt) {
        var Wt = jt[dt],
          Qt = qt[dt];
        if (!Qt) throw new Error(`Unknown component: ${dt}.`);
        if (!Wt.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(tt, jt, bt, dt) {
          var qt = bt.hash[tt];
          if (qt) {
            var Kt = qt[dt];
            Kt && (qt[dt] = null, jt.PU && jt.PU(tt, Kt), Dt.multiComps.push({
              entID: tt,
              data: bt
            }), Ct())
          }
        }(bt, Wt, Qt, Kt), tt
      }
    };
    var dt = bt(39740)
  },
  39740: tt => {
    function jt(tt, jt) {
      var bt = tt._map[jt];
      if (delete tt.hash[jt], delete tt._map[jt], bt === tt.list.length - 1) tt.list.pop(), tt._idList.pop();
      else {
        var dt = tt.list.pop();
        tt.list[bt] = dt;
        var qt = tt._idList.pop();
        tt._idList[bt] = qt, tt._map[qt] = bt
      }
    }
    tt.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(tt, jt) {
        if ("number" === typeof this._map[tt]) {
          var bt = this._map[tt];
          this.hash[tt] = jt, this.list[bt] = jt, this._idList[bt] = tt
        } else this._map[tt] = this.list.length, this.hash[tt] = jt, this.list.push(jt), this._idList.push(tt)
      }
      remove(tt) {
        var jt = this._map[tt];
        this.hash[tt] = null, this.list[jt] = null, this._pendingRemovals.push(tt)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var tt = 0; tt < this._pendingRemovals.length; tt++) {
          var bt = this._pendingRemovals[tt];
          null === this.hash[bt] && jt(this, bt)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  39568: (tt, jt, bt) => {
    tt = bt.nmd(tt);
    var dt = "__lodash_hash_undefined__",
      qt = 9007199254740991,
      Kt = "[object Arguments]",
      Wt = "[object Boolean]",
      Dt = "[object Date]",
      Qt = "[object Function]",
      Ct = "[object GeneratorFunction]",
      Jt = "[object Map]",
      Vt = "[object Number]",
      pt = "[object Object]",
      It = "[object Promise]",
      Tt = "[object RegExp]",
      nt = "[object Set]",
      ot = "[object String]",
      rt = "[object Symbol]",
      it = "[object WeakMap]",
      Rt = "[object ArrayBuffer]",
      zt = "[object DataView]",
      lt = "[object Float32Array]",
      Bt = "[object Float64Array]",
      Yt = "[object Int8Array]",
      Nt = "[object Int16Array]",
      vt = "[object Int32Array]",
      Ot = "[object Uint8Array]",
      St = "[object Uint8ClampedArray]",
      Mt = "[object Uint16Array]",
      Ht = "[object Uint32Array]",
      ct = /\w*$/,
      st = /^\[object .+?Constructor\]$/,
      mt = /^(?:0|[1-9]\d*)$/,
      et = {};
    et[Kt] = et["[object Array]"] = et[Rt] = et[zt] = et[Wt] = et[Dt] = et[lt] = et[Bt] = et[Yt] = et[Nt] = et[vt] = et[Jt] = et[Vt] = et[pt] = et[Tt] = et[nt] = et[ot] = et[rt] = et[Ot] = et[St] = et[Mt] = et[Ht] = !0, et["[object Error]"] = et[Qt] = et[it] = !1;
    var Ut = "object" == typeof bt.g && bt.g && bt.g.Object === Object && bt.g,
      Gt = "object" == typeof self && self && self.Object === Object && self,
      xt = Ut || Gt || Function("return this")(),
      ht = jt && !jt.nodeType && jt,
      Zt = ht && tt && !tt.nodeType && tt,
      Pt = Zt && Zt.exports === ht;

    function ut(tt, jt) {
      return tt.set(jt[0], jt[1]), tt
    }

    function gt(tt, jt) {
      return tt.add(jt), tt
    }

    function Xt(tt, jt, bt, dt) {
      var qt = -1,
        Kt = tt ? tt.length : 0;
      for (dt && Kt && (bt = tt[++qt]); ++qt < Kt;) bt = jt(bt, tt[qt], qt, tt);
      return bt
    }

    function Et(tt) {
      var jt = !1;
      if (null != tt && "function" != typeof tt.toString) try {
        jt = !!(tt + "")
      } catch (bt) {}
      return jt
    }

    function Ft(tt) {
      var jt = -1,
        bt = Array(tt.size);
      return tt.forEach((function(tt, dt) {
        bt[++jt] = [dt, tt]
      })), bt
    }

    function yt(tt, jt) {
      return function(bt) {
        return tt(jt(bt))
      }
    }

    function Lt(tt) {
      var jt = -1,
        bt = Array(tt.size);
      return tt.forEach((function(tt) {
        bt[++jt] = tt
      })), bt
    }
    var kt = Array.prototype,
      ft = Function.prototype,
      wt = Object.prototype,
      At = xt["__core-js_shared__"],
      tj = function() {
        var tt = /[^.]+$/.exec(At && At.keys && At.keys.IE_PROTO || "");
        return tt ? "Symbol(src)_1." + tt : ""
      }(),
      jj = ft.toString,
      bj = wt.hasOwnProperty,
      dj = wt.toString,
      qj = RegExp("^" + jj.call(bj).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      Kj = Pt ? xt.fC : void 0,
      Wj = xt.Symbol,
      Dj = xt.Uint8Array,
      aj = yt(Object.getPrototypeOf, Object),
      Qj = Object.create,
      Cj = wt.propertyIsEnumerable,
      Jj = kt.splice,
      Vj = Object.getOwnPropertySymbols,
      pj = Kj ? Kj.isBuffer : void 0,
      Ij = yt(Object.keys, Object),
      Tj = Pj(xt, "DataView"),
      nj = Pj(xt, "Map"),
      oj = Pj(xt, "Promise"),
      rj = Pj(xt, "Set"),
      ij = Pj(xt, "WeakMap"),
      Rj = Pj(Object, "create"),
      zj = Fj(Tj),
      lj = Fj(nj),
      Bj = Fj(oj),
      Yj = Fj(rj),
      Nj = Fj(ij),
      vj = Wj ? Wj.prototype : void 0,
      Oj = vj ? vj.valueOf : void 0;

    function Sj(tt) {
      var jt = -1,
        bt = tt ? tt.length : 0;
      for (this.clear(); ++jt < bt;) {
        var dt = tt[jt];
        this.set(dt[0], dt[1])
      }
    }

    function Mj(tt) {
      var jt = -1,
        bt = tt ? tt.length : 0;
      for (this.clear(); ++jt < bt;) {
        var dt = tt[jt];
        this.set(dt[0], dt[1])
      }
    }

    function Hj(tt) {
      var jt = -1,
        bt = tt ? tt.length : 0;
      for (this.clear(); ++jt < bt;) {
        var dt = tt[jt];
        this.set(dt[0], dt[1])
      }
    }

    function cj(tt) {
      this.__data__ = new Mj(tt)
    }

    function sj(tt, jt) {
      var bt = Lj(tt) || function(tt) {
          return function(tt) {
            return function(tt) {
              return !!tt && "object" == typeof tt
            }(tt) && kj(tt)
          }(tt) && bj.call(tt, "callee") && (!Cj.call(tt, "callee") || dj.call(tt) == Kt)
        }(tt) ? function(tt, jt) {
          for (var bt = -1, dt = Array(tt); ++bt < tt;) dt[bt] = jt(bt);
          return dt
        }(tt.length, String) : [],
        dt = bt.length,
        qt = !!dt;
      for (var Wt in tt) !jt && !bj.call(tt, Wt) || qt && ("length" == Wt || Xj(Wt, dt)) || bt.push(Wt);
      return bt
    }

    function mj(tt, jt, bt) {
      var dt = tt[jt];
      bj.call(tt, jt) && yj(dt, bt) && (void 0 !== bt || jt in tt) || (tt[jt] = bt)
    }

    function ej(tt, jt) {
      for (var bt = tt.length; bt--;)
        if (yj(tt[bt][0], jt)) return bt;
      return -1
    }

    function Uj(tt, jt, bt, dt, qt, It, it) {
      var st;
      if (dt && (st = It ? dt(tt, qt, It, it) : dt(tt)), void 0 !== st) return st;
      if (!Aj(tt)) return tt;
      var mt = Lj(tt);
      if (mt) {
        if (st = function(tt) {
            var jt = tt.length,
              bt = tt.constructor(jt);
            jt && "string" == typeof tt[0] && bj.call(tt, "index") && (bt.index = tt.index, bt.input = tt.input);
            return bt
          }(tt), !jt) return function(tt, jt) {
          var bt = -1,
            dt = tt.length;
          jt || (jt = Array(dt));
          for (; ++bt < dt;) jt[bt] = tt[bt];
          return jt
        }(tt, st)
      } else {
        var Ut = gj(tt),
          Gt = Ut == Qt || Ut == Ct;
        if (fj(tt)) return function(tt, jt) {
          if (jt) return tt.slice();
          var bt = new tt.constructor(tt.length);
          return tt.copy(bt), bt
        }(tt, jt);
        if (Ut == pt || Ut == Kt || Gt && !It) {
          if (Et(tt)) return It ? tt : {};
          if (st = function(tt) {
              return "function" != typeof tt.constructor || Ej(tt) ? {} : (jt = aj(tt), Aj(jt) ? Qj(jt) : {});
              var jt
            }(Gt ? {} : tt), !jt) return function(tt, jt) {
            return hj(tt, uj(tt), jt)
          }(tt, function(tt, jt) {
            return tt && hj(jt, tb(jt), tt)
          }(st, tt))
        } else {
          if (!et[Ut]) return It ? tt : {};
          st = function(tt, jt, bt, dt) {
            var qt = tt.constructor;
            switch (jt) {
              case Rt:
                return xj(tt);
              case Wt:
              case Dt:
                return new qt(+tt);
              case zt:
                return function(tt, jt) {
                  var bt = jt ? xj(tt.buffer) : tt.buffer;
                  return new tt.constructor(bt, tt.byteOffset, tt.byteLength)
                }(tt, dt);
              case lt:
              case Bt:
              case Yt:
              case Nt:
              case vt:
              case Ot:
              case St:
              case Mt:
              case Ht:
                return function(tt, jt) {
                  var bt = jt ? xj(tt.buffer) : tt.buffer;
                  return new tt.constructor(bt, tt.byteOffset, tt.length)
                }(tt, dt);
              case Jt:
                return function(tt, jt, bt) {
                  var dt = jt ? bt(Ft(tt), !0) : Ft(tt);
                  return Xt(dt, ut, new tt.constructor)
                }(tt, dt, bt);
              case Vt:
              case ot:
                return new qt(tt);
              case Tt:
                return function(tt) {
                  var jt = new tt.constructor(tt.source, ct.exec(tt));
                  return jt.lastIndex = tt.lastIndex, jt
                }(tt);
              case nt:
                return function(tt, jt, bt) {
                  var dt = jt ? bt(Lt(tt), !0) : Lt(tt);
                  return Xt(dt, gt, new tt.constructor)
                }(tt, dt, bt);
              case rt:
                return Kt = tt, Oj ? Object(Oj.call(Kt)) : {}
            }
            var Kt
          }(tt, Ut, Uj, jt)
        }
      }
      it || (it = new cj);
      var xt = it.get(tt);
      if (xt) return xt;
      if (it.set(tt, st), !mt) var ht = bt ? function(tt) {
        return function(tt, jt, bt) {
          var dt = jt(tt);
          return Lj(tt) ? dt : function(tt, jt) {
            for (var bt = -1, dt = jt.length, qt = tt.length; ++bt < dt;) tt[qt + bt] = jt[bt];
            return tt
          }(dt, bt(tt))
        }(tt, tb, uj)
      }(tt) : tb(tt);
      return function(tt, jt) {
        for (var bt = -1, dt = tt ? tt.length : 0; ++bt < dt && !1 !== jt(tt[bt], bt, tt););
      }(ht || tt, (function(qt, Kt) {
        ht && (qt = tt[Kt = qt]), mj(st, Kt, Uj(qt, jt, bt, dt, Kt, tt, it))
      })), st
    }

    function Gj(tt) {
      return !(!Aj(tt) || (jt = tt, tj && tj in jt)) && (wj(tt) || Et(tt) ? qj : st).test(Fj(tt));
      var jt
    }

    function xj(tt) {
      var jt = new tt.constructor(tt.byteLength);
      return new Dj(jt).set(new Dj(tt)), jt
    }

    function hj(tt, jt, bt, dt) {
      bt || (bt = {});
      for (var qt = -1, Kt = jt.length; ++qt < Kt;) {
        var Wt = jt[qt],
          Dt = dt ? dt(bt[Wt], tt[Wt], Wt, bt, tt) : void 0;
        mj(bt, Wt, void 0 === Dt ? tt[Wt] : Dt)
      }
      return bt
    }

    function Zj(tt, jt) {
      var bt = tt.__data__;
      return function(tt) {
        var jt = typeof tt;
        return "string" == jt || "number" == jt || "symbol" == jt || "boolean" == jt ? "__proto__" !== tt : null === tt
      }(jt) ? bt["string" == typeof jt ? "string" : "hash"] : bt.map
    }

    function Pj(tt, jt) {
      var bt = function(tt, jt) {
        return null == tt ? void 0 : tt[jt]
      }(tt, jt);
      return Gj(bt) ? bt : void 0
    }
    Sj.prototype.clear = function() {
      this.__data__ = Rj ? Rj(null) : {}
    }, Sj.prototype.delete = function(tt) {
      return this.has(tt) && delete this.__data__[tt]
    }, Sj.prototype.get = function(tt) {
      var jt = this.__data__;
      if (Rj) {
        var bt = jt[tt];
        return bt === dt ? void 0 : bt
      }
      return bj.call(jt, tt) ? jt[tt] : void 0
    }, Sj.prototype.has = function(tt) {
      var jt = this.__data__;
      return Rj ? void 0 !== jt[tt] : bj.call(jt, tt)
    }, Sj.prototype.set = function(tt, jt) {
      return this.__data__[tt] = Rj && void 0 === jt ? dt : jt, this
    }, Mj.prototype.clear = function() {
      this.__data__ = []
    }, Mj.prototype.delete = function(tt) {
      var jt = this.__data__,
        bt = ej(jt, tt);
      return !(bt < 0) && (bt == jt.length - 1 ? jt.pop() : Jj.call(jt, bt, 1), !0)
    }, Mj.prototype.get = function(tt) {
      var jt = this.__data__,
        bt = ej(jt, tt);
      return bt < 0 ? void 0 : jt[bt][1]
    }, Mj.prototype.has = function(tt) {
      return ej(this.__data__, tt) > -1
    }, Mj.prototype.set = function(tt, jt) {
      var bt = this.__data__,
        dt = ej(bt, tt);
      return dt < 0 ? bt.push([tt, jt]) : bt[dt][1] = jt, this
    }, Hj.prototype.clear = function() {
      this.__data__ = {
        hash: new Sj,
        map: new(nj || Mj),
        string: new Sj
      }
    }, Hj.prototype.delete = function(tt) {
      return Zj(this, tt).delete(tt)
    }, Hj.prototype.get = function(tt) {
      return Zj(this, tt).get(tt)
    }, Hj.prototype.has = function(tt) {
      return Zj(this, tt).has(tt)
    }, Hj.prototype.set = function(tt, jt) {
      return Zj(this, tt).set(tt, jt), this
    }, cj.prototype.clear = function() {
      this.__data__ = new Mj
    }, cj.prototype.delete = function(tt) {
      return this.__data__.delete(tt)
    }, cj.prototype.get = function(tt) {
      return this.__data__.get(tt)
    }, cj.prototype.has = function(tt) {
      return this.__data__.has(tt)
    }, cj.prototype.set = function(tt, jt) {
      var bt = this.__data__;
      if (bt instanceof Mj) {
        var dt = bt.__data__;
        if (!nj || dt.length < 199) return dt.push([tt, jt]), this;
        bt = this.__data__ = new Hj(dt)
      }
      return bt.set(tt, jt), this
    };
    var uj = Vj ? yt(Vj, Object) : function() {
        return []
      },
      gj = function(tt) {
        return dj.call(tt)
      };

    function Xj(tt, jt) {
      return !!(jt = null == jt ? qt : jt) && ("number" == typeof tt || mt.test(tt)) && tt > -1 && tt % 1 == 0 && tt < jt
    }

    function Ej(tt) {
      var jt = tt && tt.constructor;
      return tt === ("function" == typeof jt && jt.prototype || wt)
    }

    function Fj(tt) {
      if (null != tt) {
        try {
          return jj.call(tt)
        } catch (jt) {}
        try {
          return tt + ""
        } catch (jt) {}
      }
      return ""
    }

    function yj(tt, jt) {
      return tt === jt || tt !== tt && jt !== jt
    }(Tj && gj(new Tj(new ArrayBuffer(1))) != zt || nj && gj(new nj) != Jt || oj && gj(oj.resolve()) != It || rj && gj(new rj) != nt || ij && gj(new ij) != it) && (gj = function(tt) {
      var jt = dj.call(tt),
        bt = jt == pt ? tt.constructor : void 0,
        dt = bt ? Fj(bt) : void 0;
      if (dt) switch (dt) {
        case zj:
          return zt;
        case lj:
          return Jt;
        case Bj:
          return It;
        case Yj:
          return nt;
        case Nj:
          return it
      }
      return jt
    });
    var Lj = Array.isArray;

    function kj(tt) {
      return null != tt && function(tt) {
        return "number" == typeof tt && tt > -1 && tt % 1 == 0 && tt <= qt
      }(tt.length) && !wj(tt)
    }
    var fj = pj || function() {
      return !1
    };

    function wj(tt) {
      var jt = Aj(tt) ? dj.call(tt) : "";
      return jt == Qt || jt == Ct
    }

    function Aj(tt) {
      var jt = typeof tt;
      return !!tt && ("object" == jt || "function" == jt)
    }

    function tb(tt) {
      return kj(tt) ? sj(tt) : function(tt) {
        if (!Ej(tt)) return Ij(tt);
        var jt = [];
        for (var bt in Object(tt)) bj.call(tt, bt) && "constructor" != bt && jt.push(bt);
        return jt
      }(tt)
    }
    tt.exports = function(tt) {
      return Uj(tt, !0, !0)
    }
  },
  39912: tt => {
    function jt(tt, jt, bt) {
      for (var dt = tt.length, qt = -1 / 0, Kt = 1 / 0, Wt = 0; Wt < dt; Wt++) {
        var Dt = (bt[0][Wt] - tt[Wt]) / jt[Wt],
          Qt = (bt[1][Wt] - tt[Wt]) / jt[Wt];
        if (Dt > Qt) {
          var Ct = Dt;
          Dt = Qt, Qt = Ct
        }
        if (Qt < qt || Dt > Kt) return 1 / 0;
        Dt > qt && (qt = Dt), Qt < Kt && (Kt = Qt)
      }
      return qt > Kt ? 1 / 0 : qt
    }
    tt.exports = function(tt, bt, dt, qt) {
      var Kt = jt(bt, dt, qt);
      if (Kt === 1 / 0) tt = null;
      else {
        tt = tt || [];
        for (var Wt = 0; Wt < bt.length; Wt++) tt[Wt] = bt[Wt] + dt[Wt] * Kt
      }
      return tt
    }, tt.exports.distance = jt
  },
  39206: (tt, jt, bt) => {
    var dt = bt(39212);

    function qt(tt) {
      for (var jt, bt, qt = 0, Kt = tt.length, Wt = 0; Wt < tt.length;) {
        for (jt = tt[Wt], bt = 0; Wt < Kt && tt[Wt] === jt;) ++Wt, ++bt;
        qt += dt.log2(bt) / 7 | 0, qt += dt.log2(jt >>> 0) / 7 | 0, qt += 2
      }
      return qt
    }
    jt.size = qt, jt.encode = function(tt, jt) {
      jt || (jt = new Uint8Array(qt(tt)));
      for (var bt, dt, Kt = 0, Wt = jt.length, Dt = 0; Dt < tt.length;) {
        for (bt = tt[Dt], dt = 0; Dt < tt.length && tt[Dt] === bt;) ++Dt, ++dt;
        for (; Kt < Wt && dt >= 128;) jt[Kt++] = 128 + (127 & dt), dt >>>= 7;
        if (Kt >= Wt) throw new Error("RLE buffer overflow");
        for (jt[Kt++] = dt, bt >>>= 0; Kt < Wt && bt >= 128;) jt[Kt++] = 128 + (127 & bt), bt >>>= 7;
        if (Kt >= Wt) throw new Error("RLE buffer overflow");
        jt[Kt++] = bt
      }
      return jt
    }, jt.decode = function(tt, jt) {
      for (var bt, dt, qt, Kt, Wt = jt.length, Dt = tt.length, Qt = 0, Ct = 0; Ct < Dt;) {
        for (bt = 0, dt = 0; Ct < Dt && tt[Ct] >= 128;) bt += (127 & tt[Ct++]) << dt, dt += 7;
        if (bt += tt[Ct++] << dt, Ct >= Dt) throw new Error("RLE buffer underrun");
        if (Qt + bt > Wt) throw new Error("Chunk buffer overflow");
        for (qt = 0, dt = 0; Ct < Dt && tt[Ct] >= 128;) qt += (127 & tt[Ct++]) << dt, dt += 7;
        if (Ct >= Dt) throw new Error("RLE buffer underrun");
        for (qt += tt[Ct++] << dt, Kt = 0; Kt < bt; ++Kt) jt[Qt++] = qt
      }
      return jt
    }
  },
  39212: (tt, jt) => {
    function bt(tt) {
      var jt = 32;
      return (tt &= -tt) && jt--, 65535 & tt && (jt -= 16), 16711935 & tt && (jt -= 8), 252645135 & tt && (jt -= 4), 858993459 & tt && (jt -= 2), 1431655765 & tt && (jt -= 1), jt
    }
    jt.INT_BITS = 32, jt.INT_MAX = 2147483647, jt.INT_MIN = -1 << 31, jt.sign = function(tt) {
      return (tt > 0) - (tt < 0)
    }, jt.abs = function(tt) {
      var jt = tt >> 31;
      return (tt ^ jt) - jt
    }, jt.min = function(tt, jt) {
      return jt ^ (tt ^ jt) & -(tt < jt)
    }, jt.max = function(tt, jt) {
      return tt ^ (tt ^ jt) & -(tt < jt)
    }, jt.isPow2 = function(tt) {
      return !(tt & tt - 1) && !!tt
    }, jt.log2 = function(tt) {
      var jt, bt;
      return jt = (tt > 65535) << 4, jt |= bt = ((tt >>>= jt) > 255) << 3, jt |= bt = ((tt >>>= bt) > 15) << 2, (jt |= bt = ((tt >>>= bt) > 3) << 1) | (tt >>>= bt) >> 1
    }, jt.log10 = function(tt) {
      return tt >= 1e9 ? 9 : tt >= 1e8 ? 8 : tt >= 1e7 ? 7 : tt >= 1e6 ? 6 : tt >= 1e5 ? 5 : tt >= 1e4 ? 4 : tt >= 1e3 ? 3 : tt >= 100 ? 2 : tt >= 10 ? 1 : 0
    }, jt.popCount = function(tt) {
      return 16843009 * ((tt = (858993459 & (tt -= tt >>> 1 & 1431655765)) + (tt >>> 2 & 858993459)) + (tt >>> 4) & 252645135) >>> 24
    }, jt.countTrailingZeros = bt, jt.nextPow2 = function(tt) {
      return tt += 0 === tt, --tt, tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) + 1
    }, jt.prevPow2 = function(tt) {
      return tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) - (tt >>> 1)
    }, jt.parity = function(tt) {
      return tt ^= tt >>> 16, tt ^= tt >>> 8, tt ^= tt >>> 4, 27030 >>> (tt &= 15) & 1
    };
    var dt = new Array(256);
    ! function(tt) {
      for (var jt = 0; jt < 256; ++jt) {
        var bt = jt,
          dt = jt,
          qt = 7;
        for (bt >>>= 1; bt; bt >>>= 1) dt <<= 1, dt |= 1 & bt, --qt;
        tt[jt] = dt << qt & 255
      }
    }(dt), jt.reverse = function(tt) {
      return dt[255 & tt] << 24 | dt[tt >>> 8 & 255] << 16 | dt[tt >>> 16 & 255] << 8 | dt[tt >>> 24 & 255]
    }, jt.interleave2 = function(tt, jt) {
      return (tt = 1431655765 & ((tt = 858993459 & ((tt = 252645135 & ((tt = 16711935 & ((tt &= 65535) | tt << 8)) | tt << 4)) | tt << 2)) | tt << 1)) | (jt = 1431655765 & ((jt = 858993459 & ((jt = 252645135 & ((jt = 16711935 & ((jt &= 65535) | jt << 8)) | jt << 4)) | jt << 2)) | jt << 1)) << 1
    }, jt.deinterleave2 = function(tt, jt) {
      return (tt = 65535 & ((tt = 16711935 & ((tt = 252645135 & ((tt = 858993459 & ((tt = tt >>> jt & 1431655765) | tt >>> 1)) | tt >>> 2)) | tt >>> 4)) | tt >>> 16)) << 16 >> 16
    }, jt.interleave3 = function(tt, jt, bt) {
      return tt = 1227133513 & ((tt = 3272356035 & ((tt = 251719695 & ((tt = 4278190335 & ((tt &= 1023) | tt << 16)) | tt << 8)) | tt << 4)) | tt << 2), (tt |= (jt = 1227133513 & ((jt = 3272356035 & ((jt = 251719695 & ((jt = 4278190335 & ((jt &= 1023) | jt << 16)) | jt << 8)) | jt << 4)) | jt << 2)) << 1) | (bt = 1227133513 & ((bt = 3272356035 & ((bt = 251719695 & ((bt = 4278190335 & ((bt &= 1023) | bt << 16)) | bt << 8)) | bt << 4)) | bt << 2)) << 2
    }, jt.deinterleave3 = function(tt, jt) {
      return (tt = 1023 & ((tt = 4278190335 & ((tt = 251719695 & ((tt = 3272356035 & ((tt = tt >>> jt & 1227133513) | tt >>> 2)) | tt >>> 4)) | tt >>> 8)) | tt >>> 16)) << 22 >> 22
    }, jt.nextCombination = function(tt) {
      var jt = tt | tt - 1;
      return jt + 1 | (~jt & -~jt) - 1 >>> bt(tt) + 1
    }
  },
  38660: (tt, jt, bt) => {
    bt.d(jt, {
      Color3: () => dt.b,
      d: () => dt.d
    });
    var dt = bt(38663);
    (0, dt.e)()
  },
  39236: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(39243);
    class qt {
      static GetPlanes(tt) {
        const jt = [];
        for (let bt = 0; bt < 6; bt++) jt.push(new dt.c(0, 0, 0, 0));
        return qt.GetPlanesToRef(tt, jt), jt
      }
      static GetNearPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] + bt[2], jt.normal.y = bt[7] + bt[6], jt.normal.z = bt[11] + bt[10], jt.d = bt[15] + bt[14], jt.normalize()
      }
      static GetFarPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] - bt[2], jt.normal.y = bt[7] - bt[6], jt.normal.z = bt[11] - bt[10], jt.d = bt[15] - bt[14], jt.normalize()
      }
      static GetLeftPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] + bt[0], jt.normal.y = bt[7] + bt[4], jt.normal.z = bt[11] + bt[8], jt.d = bt[15] + bt[12], jt.normalize()
      }
      static GetRightPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] - bt[0], jt.normal.y = bt[7] - bt[4], jt.normal.z = bt[11] - bt[8], jt.d = bt[15] - bt[12], jt.normalize()
      }
      static GetTopPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] - bt[1], jt.normal.y = bt[7] - bt[5], jt.normal.z = bt[11] - bt[9], jt.d = bt[15] - bt[13], jt.normalize()
      }
      static GetBottomPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] + bt[1], jt.normal.y = bt[7] + bt[5], jt.normal.z = bt[11] + bt[9], jt.d = bt[15] + bt[13], jt.normalize()
      }
      static GetPlanesToRef(tt, jt) {
        qt.GetNearPlaneToRef(tt, jt[0]), qt.GetFarPlaneToRef(tt, jt[1]), qt.GetLeftPlaneToRef(tt, jt[2]), qt.GetRightPlaneToRef(tt, jt[3]), qt.GetTopPlaneToRef(tt, jt[4]), qt.GetBottomPlaneToRef(tt, jt[5])
      }
      static IsPointInFrustum(tt, jt) {
        for (let bt = 0; bt < 6; bt++)
          if (jt[bt].dotCoordinate(tt) < 0) return !1;
        return !0
      }
    }
  },
  39243: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt
    });
    var dt = bt(38548);
    class qt {
      constructor(tt, jt, bt, qt) {
        this.normal = new dt.o(tt, jt, bt), this.d = qt
      }
      RKt() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new qt(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let jt = 0;
        return 0 !== tt && (jt = 1 / tt), this.normal.x *= jt, this.normal.y *= jt, this.normal.z *= jt, this.d *= jt, this
      }
      transform(tt) {
        const jt = qt._TmpMatrix;
        tt.invertToRef(jt);
        const bt = jt.m,
          dt = this.normal.x,
          Kt = this.normal.y,
          Wt = this.normal.z,
          Dt = this.d,
          Qt = dt * bt[0] + Kt * bt[1] + Wt * bt[2] + Dt * bt[3],
          Ct = dt * bt[4] + Kt * bt[5] + Wt * bt[6] + Dt * bt[7],
          Jt = dt * bt[8] + Kt * bt[9] + Wt * bt[10] + Dt * bt[11],
          Vt = dt * bt[12] + Kt * bt[13] + Wt * bt[14] + Dt * bt[15];
        return new qt(Qt, Ct, Jt, Vt)
      }
      dotCoordinate(tt) {
        return this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z + this.d
      }
      copyFromPoints(tt, jt, bt) {
        const dt = jt.x - tt.x,
          qt = jt.y - tt.y,
          Kt = jt.z - tt.z,
          Wt = bt.x - tt.x,
          Dt = bt.y - tt.y,
          Qt = bt.z - tt.z,
          Ct = qt * Qt - Kt * Dt,
          Jt = Kt * Wt - dt * Qt,
          Vt = dt * Dt - qt * Wt,
          pt = Math.sqrt(Ct * Ct + Jt * Jt + Vt * Vt);
        let It;
        return It = 0 !== pt ? 1 / pt : 0, this.normal.x = Ct * It, this.normal.y = Jt * It, this.normal.z = Vt * It, this.d = -(this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z), this
      }
      isFrontFacingTo(tt, jt) {
        return dt.o.Dot(this.normal, tt) <= jt
      }
      signedDistanceTo(tt) {
        return dt.o.Dot(tt, this.normal) + this.d
      }
      static FromArray(tt) {
        return new qt(tt[0], tt[1], tt[2], tt[3])
      }
      static FromPoints(tt, jt, bt) {
        const dt = new qt(0, 0, 0, 0);
        return dt.copyFromPoints(tt, jt, bt), dt
      }
      static FromPositionAndNormal(tt, jt) {
        const bt = new qt(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(tt, jt, bt)
      }
      static FromPositionAndNormalToRef(tt, jt, bt) {
        return bt.normal.Tm(jt), bt.normal.normalize(), bt.d = -tt.dot(bt.normal), bt
      }
      static SignedDistanceToPlaneFromPositionAndNormal(tt, jt, bt) {
        const qt = -(jt.x * tt.x + jt.y * tt.y + jt.z * tt.z);
        return dt.o.Dot(bt, jt) + qt
      }
    }
    qt._TmpMatrix = dt.c.Identity()
  },
  38543: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      Matrix: () => dt.c,
      Quaternion: () => dt.e,
      RegisterMathVector: () => dt.g,
      TmpVectors: () => dt.j,
      Vector2: () => dt.n,
      sI: () => dt.o,
      Vector4: () => dt.s
    });
    var dt = bt(38548);
    (0, dt.g)()
  },
  39612: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    class dt {
      constructor(tt, jt, bt, dt) {
        this.x = tt, this.y = jt, this.width = bt, this.height = dt
      }
      toGlobal(tt, jt) {
        return new dt(this.x * tt, this.y * jt, this.width * tt, this.height * jt)
      }
      toGlobalToRef(tt, jt, bt) {
        return bt.x = this.x * tt, bt.y = this.y * jt, bt.width = this.width * tt, bt.height = this.height * jt, this
      }
      clone() {
        return new dt(this.x, this.y, this.width, this.height)
      }
    }
  },
  39409: (tt, jt, bt) => {
    function dt() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
        const jt = 16 * Math.random() | 0;
        return ("x" === tt ? jt : 3 & jt | 8).toString(16)
      }))
    }
    bt.d(jt, {
      d: () => dt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);