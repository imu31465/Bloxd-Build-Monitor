(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var tt = __webpack_require__.u,
        pt = __webpack_require__.e,
        ht = {},
        Lt = {};
      __webpack_require__.u = function(pt) {
        return tt(pt) + (ht.hasOwnProperty(pt) ? "?" + ht[pt] : "")
      }, __webpack_require__.e = function(Rt) {
        return pt(Rt).catch((function(pt) {
          var At = Lt.hasOwnProperty(Rt) ? Lt[Rt] : 4;
          if (At < 1) {
            var bt = tt(Rt);
            if (pt.message = "Loading chunk " + Rt + " failed after 4 retries.\n(" + bt + ")", pt.request = bt, ht[Rt] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Lt[Rt]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === pt.code) {
              var Ut = __webpack_require__.miniCssF(Rt);
              pt.message = pt.message.replace("Loading chunk", "Loading CSS chunk").replace(bt, Ut), pt.request = Ut, "function" === typeof reportError ? reportError(pt) : console.error(pt);
              var Gt = [];
              return __webpack_require__.f.j(Rt, Gt), Promise.all(Gt)
            }
            throw pt
          }
          return new Promise((function(tt) {
            var pt = 4 - At + 1;
            setTimeout((function() {
              var pt = "cache-bust=" + Date.now();
              ht[Rt] = pt, Lt[Rt] = At - 1, tt(__webpack_require__.e(Rt))
            }), function(tt) {
              return 500 * Math.pow(2, tt)
            }(pt))
          }))
        }))
      }
    }
  })();

  function tt(tt) {
    return tt instanceof Error ? tt.message : String(tt)
  }
  const pt = ArrayBuffer,
    ht = Uint8Array,
    Lt = Uint16Array,
    Rt = Int16Array,
    At = Int32Array,
    bt = (tt, pt, Lt) => {
      if (ht.prototype.slice) return ht.prototype.slice.call(tt, pt, Lt);
      (null == pt || pt < 0) && (pt = 0), (null == Lt || Lt > tt.length) && (Lt = tt.length);
      const Rt = new ht(Lt - pt);
      return Rt.set(tt.subarray(pt, Lt)), Rt
    },
    Ut = (tt, pt, Lt, Rt) => {
      if (ht.prototype.fill) return ht.prototype.fill.call(tt, pt, Lt, Rt);
      for ((null == Lt || Lt < 0) && (Lt = 0), (null == Rt || Rt > tt.length) && (Rt = tt.length); Lt < Rt; ++Lt) tt[Lt] = pt;
      return tt
    },
    Gt = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    et = (tt, pt, ht) => {
      const Lt = new Error(pt || Gt[tt]);
      if (Lt.code = tt, Error.captureStackTrace && Error.captureStackTrace(Lt, et), !ht) throw Lt;
      return Lt
    },
    kt = (tt, pt, ht) => {
      let Lt = 0,
        Rt = 0;
      for (; Lt < ht; ++Lt) Rt |= tt[pt++] << (Lt << 3);
      return Rt
    },
    mt = (tt, pt) => {
      const Lt = tt[0] | tt[1] << 8 | tt[2] << 16;
      if (3126568 == Lt && 253 == tt[3]) {
        const Lt = tt[4],
          Rt = Lt >> 5 & 1,
          bt = Lt >> 2 & 1,
          Ut = 3 & Lt,
          Gt = Lt >> 6;
        8 & Lt && et(0);
        let mt = 6 - Rt;
        const Tt = 3 == Ut ? 4 : Ut,
          Ot = kt(tt, mt, Tt);
        mt += Tt;
        const rt = Gt ? 1 << Gt : Rt,
          ft = kt(tt, mt, rt) + (1 == Gt && 256);
        let Kt = ft;
        if (!Rt) {
          const pt = 1 << 10 + (tt[5] >> 3);
          Kt = pt + (pt >> 3) * (7 & tt[5])
        }
        Kt > 2145386496 && et(1);
        const it = new ht((1 == pt ? ft || Kt : pt ? 0 : Kt) + 12);
        return it[0] = 1, it[4] = 4, it[8] = 8, {
          b: mt + rt,
          y: 0,
          l: 0,
          d: Ot,
          w: pt && 1 != pt ? pt : it.subarray(12),
          e: Kt,
          o: new At(it.buffer, 0, 3),
          u: ft,
          c: bt,
          m: Math.min(131072, Kt)
        }
      }
      if (25481893 == (Lt >> 4 | tt[3] << 20)) return 8 + (((Rt = tt)[bt = 4] | Rt[bt + 1] << 8 | Rt[bt + 2] << 16 | Rt[bt + 3] << 24) >>> 0);
      var Rt, bt;
      et(0)
    },
    Tt = tt => {
      let pt = 0;
      for (; 1 << pt <= tt; ++pt);
      return pt - 1
    },
    Ot = (tt, At, bt) => {
      let Ut = 4 + (At << 3);
      const Gt = 5 + (15 & tt[At]);
      Gt > bt && et(3);
      const kt = 1 << Gt;
      let mt = kt,
        Ot = -1,
        rt = -1,
        ft = -1,
        Kt = kt;
      const it = new pt(512 + (kt << 2)),
        qt = new Rt(it, 0, 256),
        ot = new Lt(it, 0, 256),
        It = new Lt(it, 512, kt),
        Qt = 512 + (kt << 1),
        Yt = new ht(it, Qt, kt),
        Bt = new ht(it, Qt + kt);
      for (; Ot < 255 && mt > 0;) {
        const pt = Tt(mt + 1),
          ht = Ut >> 3,
          Lt = (1 << pt + 1) - 1;
        let Rt = (tt[ht] | tt[ht + 1] << 8 | tt[ht + 2] << 16) >> (7 & Ut) & Lt;
        const At = (1 << pt) - 1,
          bt = Lt - mt - 1,
          Gt = Rt & At;
        if (Gt < bt ? (Ut += pt, Rt = Gt) : (Ut += pt + 1, Rt > At && (Rt -= bt)), qt[++Ot] = --Rt, -1 == Rt ? (mt += Rt, Yt[--Kt] = Ot) : mt -= Rt, !Rt)
          do {
            const pt = Ut >> 3;
            rt = (tt[pt] | tt[pt + 1] << 8) >> (7 & Ut) & 3, Ut += 2, Ot += rt
          } while (3 == rt)
      }(Ot > 255 || mt) && et(0);
      let Dt = 0;
      const Mt = (kt >> 1) + (kt >> 3) + 3,
        Ct = kt - 1;
      for (let pt = 0; pt <= Ot; ++pt) {
        const tt = qt[pt];
        if (tt < 1) ot[pt] = -tt;
        else
          for (ft = 0; ft < tt; ++ft) {
            Yt[Dt] = pt;
            do {
              Dt = Dt + Mt & Ct
            } while (Dt >= Kt)
          }
      }
      for (Dt && et(0), ft = 0; ft < kt; ++ft) {
        const tt = ot[Yt[ft]]++,
          pt = Bt[ft] = Gt - Tt(tt);
        It[ft] = (tt << pt) - kt
      }
      return [Ut + 7 >> 3, {
        b: Gt,
        s: Yt,
        n: Bt,
        t: It
      }]
    },
    rt = Ot(new ht([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    ft = Ot(new ht([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Kt = Ot(new ht([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    it = (tt, pt) => {
      const ht = tt.length,
        Lt = new At(ht);
      for (let Rt = 0; Rt < ht; ++Rt) Lt[Rt] = pt, pt += 1 << tt[Rt];
      return Lt
    },
    qt = new ht(new At([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    ot = it(qt, 0),
    It = new ht(new At([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    Qt = it(It, 3),
    Yt = (tt, pt, ht) => {
      const Lt = tt.length,
        Rt = pt.length,
        At = tt[Lt - 1],
        bt = (1 << ht.b) - 1,
        Ut = -ht.b;
      At || et(0);
      let Gt = 0,
        kt = ht.b,
        mt = (Lt << 3) - 8 + Tt(At) - kt,
        Ot = -1;
      for (; mt > Ut && Ot < Rt;) {
        const Lt = mt >> 3;
        Gt = (Gt << kt | (tt[Lt] | tt[Lt + 1] << 8 | tt[Lt + 2] << 16) >> (7 & mt)) & bt, pt[++Ot] = ht.s[Gt], mt -= kt = ht.n[Gt]
      }
      mt == Ut && Ot + 1 == Rt || et(0)
    },
    Bt = (tt, pt, ht) => {
      let Lt = 6;
      const Rt = pt.length + 3 >> 2,
        At = Rt << 1,
        bt = Rt + At;
      Yt(tt.subarray(Lt, Lt += tt[0] | tt[1] << 8), pt.subarray(0, Rt), ht), Yt(tt.subarray(Lt, Lt += tt[2] | tt[3] << 8), pt.subarray(Rt, At), ht), Yt(tt.subarray(Lt, Lt += tt[4] | tt[5] << 8), pt.subarray(At, bt), ht), Yt(tt.subarray(Lt), pt.subarray(bt), ht)
    },
    Dt = (tt, pt, Rt) => {
      let At = pt.b;
      const Gt = tt[At],
        kt = Gt >> 1 & 3;
      pt.l = 1 & Gt;
      const mt = Gt >> 3 | tt[At + 1] << 5 | tt[At + 2] << 13,
        it = (At += 3) + mt;
      if (1 == kt) {
        if (At >= tt.length) return;
        return pt.b = At + 1, Rt ? (Ut(Rt, tt[At], pt.y, pt.y += mt), Rt) : Ut(new ht(mt), tt[At])
      }
      if (!(it > tt.length)) {
        if (0 == kt) return pt.b = it, Rt ? (Rt.set(tt.subarray(At, it), pt.y), pt.y += mt, Rt) : bt(tt, At, it);
        if (2 == kt) {
          const Gt = tt[At],
            kt = 3 & Gt,
            mt = Gt >> 2 & 3;
          let Dt = Gt >> 4,
            Mt = 0,
            Ct = 0;
          kt < 2 ? 1 & mt ? Dt |= tt[++At] << 4 | (2 & mt && tt[++At] << 12) : Dt = Gt >> 3 : (Ct = mt, mt < 2 ? (Dt |= (63 & tt[++At]) << 4, Mt = tt[At] >> 6 | tt[++At] << 2) : 2 == mt ? (Dt |= tt[++At] << 4 | (3 & tt[++At]) << 12, Mt = tt[At] >> 2 | tt[++At] << 6) : (Dt |= tt[++At] << 4 | (63 & tt[++At]) << 12, Mt = tt[At] >> 6 | tt[++At] << 2 | tt[++At] << 10)), ++At;
          let jt = Rt ? Rt.subarray(pt.y, pt.y + pt.m) : new ht(pt.m),
            lt = jt.length - Dt;
          if (lt < 0 && et(0), 0 == kt) jt.set(tt.subarray(At, At += Dt), lt);
          else if (1 == kt) Ut(jt, tt[At++], lt);
          else {
            let Rt = pt.h;
            if (2 == kt) {
              const bt = ((tt, pt) => {
                let Rt = 0,
                  At = -1;
                const bt = new ht(292),
                  Gt = tt[pt],
                  kt = bt.subarray(0, 256),
                  mt = bt.subarray(256, 268),
                  rt = new Lt(bt.buffer, 268);
                if (Gt < 128) {
                  const [ht, Lt] = Ot(tt, pt + 1, 6), Rt = ht << 3, bt = tt[pt += Gt];
                  bt || et(0);
                  let Ut = 0,
                    mt = 0,
                    rt = Lt.b,
                    ft = rt,
                    Kt = (++pt << 3) - 8 + Tt(bt);
                  for (; At > 254 && et(0), Kt -= rt, !(Kt < Rt);) {
                    let pt = Kt >> 3;
                    if (Ut += (tt[pt] | tt[pt + 1] << 8) >> (7 & Kt) & (1 << rt) - 1, kt[++At] = Lt.s[Ut], Kt -= ft, Kt < Rt) break;
                    pt = Kt >> 3, mt += (tt[pt] | tt[pt + 1] << 8) >> (7 & Kt) & (1 << ft) - 1, kt[++At] = Lt.s[mt], rt = Lt.n[Ut], Ut = Lt.t[Ut], ft = Lt.n[mt], mt = Lt.t[mt]
                  }++At > 255 && et(0)
                } else {
                  for (At = Gt - 127; Rt < At; Rt += 2) {
                    const ht = tt[++pt];
                    kt[Rt] = ht >> 4, kt[Rt + 1] = 15 & ht
                  }++pt
                }
                let ft = 0;
                for (Rt = 0; Rt < At; ++Rt) {
                  const tt = kt[Rt];
                  tt > 11 && et(0), ft += tt && 1 << tt - 1
                }
                const Kt = Tt(ft) + 1,
                  it = 1 << Kt,
                  qt = it - ft;
                for (qt & qt - 1 && et(0), kt[At++] = Tt(qt) + 1, Rt = 0; Rt < At; ++Rt) {
                  const tt = kt[Rt];
                  ++mt[kt[Rt] = tt && Kt + 1 - tt]
                }
                const ot = new ht(it << 1),
                  It = ot.subarray(0, it),
                  Qt = ot.subarray(it);
                for (rt[Kt] = 0, Rt = Kt; Rt > 0; --Rt) {
                  const tt = rt[Rt];
                  Ut(Qt, Rt, tt, rt[Rt - 1] = tt + mt[Rt] * (1 << Kt - Rt))
                }
                for (rt[0] != it && et(0), Rt = 0; Rt < At; ++Rt) {
                  const tt = kt[Rt];
                  if (tt) {
                    const pt = rt[tt];
                    Ut(It, Rt, pt, rt[tt] = pt + (1 << Kt - tt))
                  }
                }
                return [pt, {
                  n: Qt,
                  b: Kt,
                  s: It
                }]
              })(tt, At);
              Mt += At - (At = bt[0]), pt.h = Rt = bt[1]
            } else Rt || et(0);
            (Ct ? Bt : Yt)(tt.subarray(At, At += Mt), jt.subarray(lt), Rt)
          }
          let Xt = tt[At++];
          if (Xt) {
            255 == Xt ? Xt = 32512 + (tt[At++] | tt[At++] << 8) : Xt > 127 && (Xt = Xt - 128 << 8 | tt[At++]);
            const Ut = tt[At++];
            3 & Ut && et(0);
            const Gt = [ft, Kt, rt];
            for (let Rt = 2; Rt > -1; --Rt) {
              const bt = Ut >> 2 + (Rt << 1) & 3;
              if (1 == bt) {
                const pt = new ht([0, 0, tt[At++]]);
                Gt[Rt] = {
                  s: pt.subarray(2, 3),
                  n: pt.subarray(0, 1),
                  t: new Lt(pt.buffer, 0, 1),
                  b: 0
                }
              } else 2 == bt ? [At, Gt[Rt]] = Ot(tt, At, 9 - (1 & Rt)) : 3 == bt && (pt.t || et(0), Gt[Rt] = pt.t[Rt])
            }
            const [kt, mt, Yt] = pt.t = Gt, Bt = tt[it - 1];
            Bt || et(0);
            let Dt = (it << 3) - 8 + Tt(Bt) - Yt.b,
              Mt = Dt >> 3,
              Ct = 0,
              st = (tt[Mt] | tt[Mt + 1] << 8) >> (7 & Dt) & (1 << Yt.b) - 1;
            Mt = (Dt -= mt.b) >> 3;
            let dt = (tt[Mt] | tt[Mt + 1] << 8) >> (7 & Dt) & (1 << mt.b) - 1;
            Mt = (Dt -= kt.b) >> 3;
            let Wt = (tt[Mt] | tt[Mt + 1] << 8) >> (7 & Dt) & (1 << kt.b) - 1;
            for (++Xt; --Xt;) {
              const ht = Yt.s[st],
                Lt = Yt.n[st],
                Rt = kt.s[Wt],
                At = kt.n[Wt],
                bt = mt.s[dt],
                Ut = mt.n[dt];
              Mt = (Dt -= bt) >> 3;
              const Gt = 1 << bt;
              let Tt = Gt + ((tt[Mt] | tt[Mt + 1] << 8 | tt[Mt + 2] << 16 | tt[Mt + 3] << 24) >>> (7 & Dt) & Gt - 1);
              Mt = (Dt -= It[Rt]) >> 3;
              let Ot = Qt[Rt] + ((tt[Mt] | tt[Mt + 1] << 8 | tt[Mt + 2] << 16) >> (7 & Dt) & (1 << It[Rt]) - 1);
              Mt = (Dt -= qt[ht]) >> 3;
              const rt = ot[ht] + ((tt[Mt] | tt[Mt + 1] << 8 | tt[Mt + 2] << 16) >> (7 & Dt) & (1 << qt[ht]) - 1);
              if ((Dt < 0 || lt + rt > jt.length || Ct + rt + Ot > jt.length) && et(0), Mt = (Dt -= Lt) >> 3, st = Yt.t[st] + ((tt[Mt] | tt[Mt + 1] << 8) >> (7 & Dt) & (1 << Lt) - 1), Mt = (Dt -= At) >> 3, Wt = kt.t[Wt] + ((tt[Mt] | tt[Mt + 1] << 8) >> (7 & Dt) & (1 << At) - 1), Mt = (Dt -= Ut) >> 3, dt = mt.t[dt] + ((tt[Mt] | tt[Mt + 1] << 8) >> (7 & Dt) & (1 << Ut) - 1), Tt > 3) pt.o[2] = pt.o[1], pt.o[1] = pt.o[0], pt.o[0] = Tt -= 3;
              else {
                const tt = Tt - (0 != rt);
                tt ? (Tt = 3 == tt ? pt.o[0] - 1 : pt.o[tt], tt > 1 && (pt.o[2] = pt.o[1]), pt.o[1] = pt.o[0], pt.o[0] = Tt) : Tt = pt.o[0]
              }
              for (let tt = 0; tt < rt; ++tt) jt[Ct + tt] = jt[lt + tt];
              Ct += rt, lt += rt;
              let ft = Ct - Tt;
              if (ft < 0) {
                let tt = -ft;
                const ht = pt.e + ft;
                ht < 0 && et(4), tt > Ot && (tt = Ot);
                for (let Lt = 0; Lt < tt; ++Lt) jt[Ct + Lt] = pt.w[ht + Lt];
                Ct += tt, Ot -= tt, ft = 0
              }
              for (let tt = 0; tt < Ot; ++tt) jt[Ct + tt] = jt[ft + tt];
              Ct += Ot
            }
            if (Ct != lt)
              for (; lt < jt.length;) jt[Ct++] = jt[lt++];
            else Ct = jt.length;
            Rt ? pt.y += Ct : jt = bt(jt, 0, Ct)
          } else if (Rt) {
            if (pt.y += Dt, lt)
              for (let tt = 0; tt < Dt; ++tt) jt[tt] = jt[lt + tt]
          } else lt && (jt = bt(jt, lt));
          return pt.b = it, jt
        }
        et(2)
      }
    };
  class Mt {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(tt) {
      this.size = tt
    }
    push(tt) {
      if (this.done) return;
      if (this.parts.push(tt), this.held += tt.length, this.held < this.needed) return;
      const pt = ((tt, pt) => {
        if (1 == tt.length) return tt[0];
        const Lt = new ht(pt);
        for (let ht = 0, Rt = 0; ht < tt.length; ++ht) {
          const pt = tt[ht];
          Lt.set(pt, Rt), Rt += pt.length
        }
        return Lt
      })(this.parts, this.held);
      let Lt = this.st;
      if (!Lt) {
        const tt = mt(pt, new ht(0));
        "number" != typeof tt && tt.u === this.size || et(0, `not a zstd frame of ${this.size} bytes`), Lt = this.st = mt(pt, 1), Lt.e = 0, this.output = Lt.w
      }
      for (;;) {
        const tt = pt.length - Lt.b;
        if (tt < 3) {
          this.needed = 3;
          break
        }
        const ht = pt[Lt.b],
          Rt = ht >> 1 & 3;
        3 == Rt && et(2);
        const At = ht >> 3 | pt[Lt.b + 1] << 5 | pt[Lt.b + 2] << 13;
        At > Lt.m && et(0), 0 == Rt && Lt.y + At > Lt.u && et(0);
        const bt = 1 == Rt ? 4 : 3 + At;
        if (tt < bt) {
          this.needed = bt;
          break
        }
        if (Dt(pt, Lt, Lt.w) || et(5), Lt.e = Lt.y, (Lt.y > Lt.u || Lt.l && Lt.y != Lt.u) && et(0), Lt.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = Lt.y;
      const Rt = pt.subarray(Lt.b);
      this.parts = Rt.length ? [Rt] : [], this.held = Rt.length, Lt.b = 0
    }
  }
  class Ct {
    post;
    href = "";
    im = null;
    given = 0;
    stopped = !1;
    constructor(tt) {
      this.post = tt
    }
    take(pt) {
      if (!this.stopped) try {
        this.answer(pt)
      } catch (ht) {
        this.stop(ht instanceof RangeError ? `out of memory decoding ${this.href}: ${tt(ht)}` : `${this.href} did not decode: ${tt(ht)}`)
      }
    }
    answer(tt) {
      if (null === this.im) {
        const [pt, ht] = tt;
        return this.href = pt, void(this.im = new Mt(ht))
      }
      if (null === tt) return void this.stop(`${this.href} ended before its module did`);
      const pt = this.im;
      pt.push(tt);
      const {
        output: ht,
        decoded: Lt
      } = pt;
      if (null !== ht && Lt > this.given) {
        const tt = ht.slice(this.given, Lt).buffer;
        this.given = Lt, this.post(tt, [tt])
      }
      pt.done && this.stop(!0)
    }
    stop(tt) {
      this.stopped = !0, this.post(tt)
    }
  }
  const jt = globalThis.WorkerGlobalScope;
  if (void 0 !== jt && globalThis instanceof jt) {
    const tt = globalThis,
      pt = new Ct((function(pt) {
        let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        tt.postMessage(pt, ht)
      }));
    tt.addEventListener("message", (tt => {
      let {
        data: ht
      } = tt;
      pt.take(ht)
    }))
  }
})();