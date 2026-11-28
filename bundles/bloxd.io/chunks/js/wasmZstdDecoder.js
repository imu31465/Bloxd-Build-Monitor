(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var tt = __webpack_require__.u,
        jt = __webpack_require__.e,
        bt = {},
        dt = {};
      __webpack_require__.u = function(jt) {
        return tt(jt) + (bt.hasOwnProperty(jt) ? "?" + bt[jt] : "")
      }, __webpack_require__.e = function(qt) {
        return jt(qt).catch((function(jt) {
          var Kt = dt.hasOwnProperty(qt) ? dt[qt] : 4;
          if (Kt < 1) {
            var Wt = tt(qt);
            if (jt.message = "Loading chunk " + qt + " failed after 4 retries.\n(" + Wt + ")", jt.request = Wt, bt[qt] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete dt[qt]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === jt.code) {
              var Dt = __webpack_require__.miniCssF(qt);
              jt.message = jt.message.replace("Loading chunk", "Loading CSS chunk").replace(Wt, Dt), jt.request = Dt
            }
            throw jt
          }
          return new Promise((function(tt) {
            var jt = 4 - Kt + 1;
            setTimeout((function() {
              var jt = "cache-bust=" + Date.now();
              bt[qt] = jt, dt[qt] = Kt - 1, tt(__webpack_require__.e(qt))
            }), function(tt) {
              return 500 * Math.pow(2, tt)
            }(jt))
          }))
        }))
      }
    }
  })();

  function tt(tt) {
    return tt instanceof Error ? tt.message : String(tt)
  }
  const jt = ArrayBuffer,
    bt = Uint8Array,
    dt = Uint16Array,
    qt = Int16Array,
    Kt = Int32Array,
    Wt = (tt, jt, dt) => {
      if (bt.prototype.slice) return bt.prototype.slice.call(tt, jt, dt);
      (null == jt || jt < 0) && (jt = 0), (null == dt || dt > tt.length) && (dt = tt.length);
      const qt = new bt(dt - jt);
      return qt.set(tt.subarray(jt, dt)), qt
    },
    Dt = (tt, jt, dt, qt) => {
      if (bt.prototype.fill) return bt.prototype.fill.call(tt, jt, dt, qt);
      for ((null == dt || dt < 0) && (dt = 0), (null == qt || qt > tt.length) && (qt = tt.length); dt < qt; ++dt) tt[dt] = jt;
      return tt
    },
    Qt = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    Ct = (tt, jt, bt) => {
      const dt = new Error(jt || Qt[tt]);
      if (dt.code = tt, Error.captureStackTrace && Error.captureStackTrace(dt, Ct), !bt) throw dt;
      return dt
    },
    Jt = (tt, jt, bt) => {
      let dt = 0,
        qt = 0;
      for (; dt < bt; ++dt) qt |= tt[jt++] << (dt << 3);
      return qt
    },
    Vt = (tt, jt) => {
      const dt = tt[0] | tt[1] << 8 | tt[2] << 16;
      if (3126568 == dt && 253 == tt[3]) {
        const dt = tt[4],
          qt = dt >> 5 & 1,
          Wt = dt >> 2 & 1,
          Dt = 3 & dt,
          Qt = dt >> 6;
        8 & dt && Ct(0);
        let Vt = 6 - qt;
        const pt = 3 == Dt ? 4 : Dt,
          It = Jt(tt, Vt, pt);
        Vt += pt;
        const Tt = Qt ? 1 << Qt : qt,
          nt = Jt(tt, Vt, Tt) + (1 == Qt && 256);
        let ot = nt;
        if (!qt) {
          const jt = 1 << 10 + (tt[5] >> 3);
          ot = jt + (jt >> 3) * (7 & tt[5])
        }
        ot > 2145386496 && Ct(1);
        const rt = new bt((1 == jt ? nt || ot : jt ? 0 : ot) + 12);
        return rt[0] = 1, rt[4] = 4, rt[8] = 8, {
          b: Vt + Tt,
          y: 0,
          l: 0,
          d: It,
          w: jt && 1 != jt ? jt : rt.subarray(12),
          e: ot,
          o: new Kt(rt.buffer, 0, 3),
          u: nt,
          c: Wt,
          m: Math.min(131072, ot)
        }
      }
      if (25481893 == (dt >> 4 | tt[3] << 20)) return 8 + (((qt = tt)[Wt = 4] | qt[Wt + 1] << 8 | qt[Wt + 2] << 16 | qt[Wt + 3] << 24) >>> 0);
      var qt, Wt;
      Ct(0)
    },
    pt = tt => {
      let jt = 0;
      for (; 1 << jt <= tt; ++jt);
      return jt - 1
    },
    It = (tt, Kt, Wt) => {
      let Dt = 4 + (Kt << 3);
      const Qt = 5 + (15 & tt[Kt]);
      Qt > Wt && Ct(3);
      const Jt = 1 << Qt;
      let Vt = Jt,
        It = -1,
        Tt = -1,
        nt = -1,
        ot = Jt;
      const rt = new jt(512 + (Jt << 2)),
        it = new qt(rt, 0, 256),
        Rt = new dt(rt, 0, 256),
        zt = new dt(rt, 512, Jt),
        lt = 512 + (Jt << 1),
        Bt = new bt(rt, lt, Jt),
        Yt = new bt(rt, lt + Jt);
      for (; It < 255 && Vt > 0;) {
        const jt = pt(Vt + 1),
          bt = Dt >> 3,
          dt = (1 << jt + 1) - 1;
        let qt = (tt[bt] | tt[bt + 1] << 8 | tt[bt + 2] << 16) >> (7 & Dt) & dt;
        const Kt = (1 << jt) - 1,
          Wt = dt - Vt - 1,
          Qt = qt & Kt;
        if (Qt < Wt ? (Dt += jt, qt = Qt) : (Dt += jt + 1, qt > Kt && (qt -= Wt)), it[++It] = --qt, -1 == qt ? (Vt += qt, Bt[--ot] = It) : Vt -= qt, !qt)
          do {
            const jt = Dt >> 3;
            Tt = (tt[jt] | tt[jt + 1] << 8) >> (7 & Dt) & 3, Dt += 2, It += Tt
          } while (3 == Tt)
      }(It > 255 || Vt) && Ct(0);
      let Nt = 0;
      const vt = (Jt >> 1) + (Jt >> 3) + 3,
        Ot = Jt - 1;
      for (let jt = 0; jt <= It; ++jt) {
        const tt = it[jt];
        if (tt < 1) Rt[jt] = -tt;
        else
          for (nt = 0; nt < tt; ++nt) {
            Bt[Nt] = jt;
            do {
              Nt = Nt + vt & Ot
            } while (Nt >= ot)
          }
      }
      for (Nt && Ct(0), nt = 0; nt < Jt; ++nt) {
        const tt = Rt[Bt[nt]]++,
          jt = Yt[nt] = Qt - pt(tt);
        zt[nt] = (tt << jt) - Jt
      }
      return [Dt + 7 >> 3, {
        b: Qt,
        s: Bt,
        n: Yt,
        t: zt
      }]
    },
    Tt = It(new bt([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    nt = It(new bt([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    ot = It(new bt([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    rt = (tt, jt) => {
      const bt = tt.length,
        dt = new Kt(bt);
      for (let qt = 0; qt < bt; ++qt) dt[qt] = jt, jt += 1 << tt[qt];
      return dt
    },
    it = new bt(new Kt([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    Rt = rt(it, 0),
    zt = new bt(new Kt([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    lt = rt(zt, 3),
    Bt = (tt, jt, bt) => {
      const dt = tt.length,
        qt = jt.length,
        Kt = tt[dt - 1],
        Wt = (1 << bt.b) - 1,
        Dt = -bt.b;
      Kt || Ct(0);
      let Qt = 0,
        Jt = bt.b,
        Vt = (dt << 3) - 8 + pt(Kt) - Jt,
        It = -1;
      for (; Vt > Dt && It < qt;) {
        const dt = Vt >> 3;
        Qt = (Qt << Jt | (tt[dt] | tt[dt + 1] << 8 | tt[dt + 2] << 16) >> (7 & Vt)) & Wt, jt[++It] = bt.s[Qt], Vt -= Jt = bt.n[Qt]
      }
      Vt == Dt && It + 1 == qt || Ct(0)
    },
    Yt = (tt, jt, bt) => {
      let dt = 6;
      const qt = jt.length + 3 >> 2,
        Kt = qt << 1,
        Wt = qt + Kt;
      Bt(tt.subarray(dt, dt += tt[0] | tt[1] << 8), jt.subarray(0, qt), bt), Bt(tt.subarray(dt, dt += tt[2] | tt[3] << 8), jt.subarray(qt, Kt), bt), Bt(tt.subarray(dt, dt += tt[4] | tt[5] << 8), jt.subarray(Kt, Wt), bt), Bt(tt.subarray(dt), jt.subarray(Wt), bt)
    },
    Nt = (tt, jt, qt) => {
      let Kt = jt.b;
      const Qt = tt[Kt],
        Jt = Qt >> 1 & 3;
      jt.l = 1 & Qt;
      const Vt = Qt >> 3 | tt[Kt + 1] << 5 | tt[Kt + 2] << 13,
        rt = (Kt += 3) + Vt;
      if (1 == Jt) {
        if (Kt >= tt.length) return;
        return jt.b = Kt + 1, qt ? (Dt(qt, tt[Kt], jt.y, jt.y += Vt), qt) : Dt(new bt(Vt), tt[Kt])
      }
      if (!(rt > tt.length)) {
        if (0 == Jt) return jt.b = rt, qt ? (qt.set(tt.subarray(Kt, rt), jt.y), jt.y += Vt, qt) : Wt(tt, Kt, rt);
        if (2 == Jt) {
          const Qt = tt[Kt],
            Jt = 3 & Qt,
            Vt = Qt >> 2 & 3;
          let Nt = Qt >> 4,
            vt = 0,
            Ot = 0;
          Jt < 2 ? 1 & Vt ? Nt |= tt[++Kt] << 4 | (2 & Vt && tt[++Kt] << 12) : Nt = Qt >> 3 : (Ot = Vt, Vt < 2 ? (Nt |= (63 & tt[++Kt]) << 4, vt = tt[Kt] >> 6 | tt[++Kt] << 2) : 2 == Vt ? (Nt |= tt[++Kt] << 4 | (3 & tt[++Kt]) << 12, vt = tt[Kt] >> 2 | tt[++Kt] << 6) : (Nt |= tt[++Kt] << 4 | (63 & tt[++Kt]) << 12, vt = tt[Kt] >> 6 | tt[++Kt] << 2 | tt[++Kt] << 10)), ++Kt;
          let St = qt ? qt.subarray(jt.y, jt.y + jt.m) : new bt(jt.m),
            Mt = St.length - Nt;
          if (Mt < 0 && Ct(0), 0 == Jt) St.set(tt.subarray(Kt, Kt += Nt), Mt);
          else if (1 == Jt) Dt(St, tt[Kt++], Mt);
          else {
            let qt = jt.h;
            if (2 == Jt) {
              const Wt = ((tt, jt) => {
                let qt = 0,
                  Kt = -1;
                const Wt = new bt(292),
                  Qt = tt[jt],
                  Jt = Wt.subarray(0, 256),
                  Vt = Wt.subarray(256, 268),
                  Tt = new dt(Wt.buffer, 268);
                if (Qt < 128) {
                  const [bt, dt] = It(tt, jt + 1, 6), qt = bt << 3, Wt = tt[jt += Qt];
                  Wt || Ct(0);
                  let Dt = 0,
                    Vt = 0,
                    Tt = dt.b,
                    nt = Tt,
                    ot = (++jt << 3) - 8 + pt(Wt);
                  for (; Kt > 254 && Ct(0), ot -= Tt, !(ot < qt);) {
                    let jt = ot >> 3;
                    if (Dt += (tt[jt] | tt[jt + 1] << 8) >> (7 & ot) & (1 << Tt) - 1, Jt[++Kt] = dt.s[Dt], ot -= nt, ot < qt) break;
                    jt = ot >> 3, Vt += (tt[jt] | tt[jt + 1] << 8) >> (7 & ot) & (1 << nt) - 1, Jt[++Kt] = dt.s[Vt], Tt = dt.n[Dt], Dt = dt.t[Dt], nt = dt.n[Vt], Vt = dt.t[Vt]
                  }++Kt > 255 && Ct(0)
                } else {
                  for (Kt = Qt - 127; qt < Kt; qt += 2) {
                    const bt = tt[++jt];
                    Jt[qt] = bt >> 4, Jt[qt + 1] = 15 & bt
                  }++jt
                }
                let nt = 0;
                for (qt = 0; qt < Kt; ++qt) {
                  const tt = Jt[qt];
                  tt > 11 && Ct(0), nt += tt && 1 << tt - 1
                }
                const ot = pt(nt) + 1,
                  rt = 1 << ot,
                  it = rt - nt;
                for (it & it - 1 && Ct(0), Jt[Kt++] = pt(it) + 1, qt = 0; qt < Kt; ++qt) {
                  const tt = Jt[qt];
                  ++Vt[Jt[qt] = tt && ot + 1 - tt]
                }
                const Rt = new bt(rt << 1),
                  zt = Rt.subarray(0, rt),
                  lt = Rt.subarray(rt);
                for (Tt[ot] = 0, qt = ot; qt > 0; --qt) {
                  const tt = Tt[qt];
                  Dt(lt, qt, tt, Tt[qt - 1] = tt + Vt[qt] * (1 << ot - qt))
                }
                for (Tt[0] != rt && Ct(0), qt = 0; qt < Kt; ++qt) {
                  const tt = Jt[qt];
                  if (tt) {
                    const jt = Tt[tt];
                    Dt(zt, qt, jt, Tt[tt] = jt + (1 << ot - tt))
                  }
                }
                return [jt, {
                  n: lt,
                  b: ot,
                  s: zt
                }]
              })(tt, Kt);
              vt += Kt - (Kt = Wt[0]), jt.h = qt = Wt[1]
            } else qt || Ct(0);
            (Ot ? Yt : Bt)(tt.subarray(Kt, Kt += vt), St.subarray(Mt), qt)
          }
          let Ht = tt[Kt++];
          if (Ht) {
            255 == Ht ? Ht = 32512 + (tt[Kt++] | tt[Kt++] << 8) : Ht > 127 && (Ht = Ht - 128 << 8 | tt[Kt++]);
            const Dt = tt[Kt++];
            3 & Dt && Ct(0);
            const Qt = [nt, ot, Tt];
            for (let qt = 2; qt > -1; --qt) {
              const Wt = Dt >> 2 + (qt << 1) & 3;
              if (1 == Wt) {
                const jt = new bt([0, 0, tt[Kt++]]);
                Qt[qt] = {
                  s: jt.subarray(2, 3),
                  n: jt.subarray(0, 1),
                  t: new dt(jt.buffer, 0, 1),
                  b: 0
                }
              } else 2 == Wt ? [Kt, Qt[qt]] = It(tt, Kt, 9 - (1 & qt)) : 3 == Wt && (jt.t || Ct(0), Qt[qt] = jt.t[qt])
            }
            const [Jt, Vt, Bt] = jt.t = Qt, Yt = tt[rt - 1];
            Yt || Ct(0);
            let Nt = (rt << 3) - 8 + pt(Yt) - Bt.b,
              vt = Nt >> 3,
              Ot = 0,
              ct = (tt[vt] | tt[vt + 1] << 8) >> (7 & Nt) & (1 << Bt.b) - 1;
            vt = (Nt -= Vt.b) >> 3;
            let st = (tt[vt] | tt[vt + 1] << 8) >> (7 & Nt) & (1 << Vt.b) - 1;
            vt = (Nt -= Jt.b) >> 3;
            let mt = (tt[vt] | tt[vt + 1] << 8) >> (7 & Nt) & (1 << Jt.b) - 1;
            for (++Ht; --Ht;) {
              const bt = Bt.s[ct],
                dt = Bt.n[ct],
                qt = Jt.s[mt],
                Kt = Jt.n[mt],
                Wt = Vt.s[st],
                Dt = Vt.n[st];
              vt = (Nt -= Wt) >> 3;
              const Qt = 1 << Wt;
              let pt = Qt + ((tt[vt] | tt[vt + 1] << 8 | tt[vt + 2] << 16 | tt[vt + 3] << 24) >>> (7 & Nt) & Qt - 1);
              vt = (Nt -= zt[qt]) >> 3;
              let It = lt[qt] + ((tt[vt] | tt[vt + 1] << 8 | tt[vt + 2] << 16) >> (7 & Nt) & (1 << zt[qt]) - 1);
              vt = (Nt -= it[bt]) >> 3;
              const Tt = Rt[bt] + ((tt[vt] | tt[vt + 1] << 8 | tt[vt + 2] << 16) >> (7 & Nt) & (1 << it[bt]) - 1);
              if ((Nt < 0 || Mt + Tt > St.length || Ot + Tt + It > St.length) && Ct(0), vt = (Nt -= dt) >> 3, ct = Bt.t[ct] + ((tt[vt] | tt[vt + 1] << 8) >> (7 & Nt) & (1 << dt) - 1), vt = (Nt -= Kt) >> 3, mt = Jt.t[mt] + ((tt[vt] | tt[vt + 1] << 8) >> (7 & Nt) & (1 << Kt) - 1), vt = (Nt -= Dt) >> 3, st = Vt.t[st] + ((tt[vt] | tt[vt + 1] << 8) >> (7 & Nt) & (1 << Dt) - 1), pt > 3) jt.o[2] = jt.o[1], jt.o[1] = jt.o[0], jt.o[0] = pt -= 3;
              else {
                const tt = pt - (0 != Tt);
                tt ? (pt = 3 == tt ? jt.o[0] - 1 : jt.o[tt], tt > 1 && (jt.o[2] = jt.o[1]), jt.o[1] = jt.o[0], jt.o[0] = pt) : pt = jt.o[0]
              }
              for (let tt = 0; tt < Tt; ++tt) St[Ot + tt] = St[Mt + tt];
              Ot += Tt, Mt += Tt;
              let nt = Ot - pt;
              if (nt < 0) {
                let tt = -nt;
                const bt = jt.e + nt;
                bt < 0 && Ct(4), tt > It && (tt = It);
                for (let dt = 0; dt < tt; ++dt) St[Ot + dt] = jt.w[bt + dt];
                Ot += tt, It -= tt, nt = 0
              }
              for (let tt = 0; tt < It; ++tt) St[Ot + tt] = St[nt + tt];
              Ot += It
            }
            if (Ot != Mt)
              for (; Mt < St.length;) St[Ot++] = St[Mt++];
            else Ot = St.length;
            qt ? jt.y += Ot : St = Wt(St, 0, Ot)
          } else if (qt) {
            if (jt.y += Nt, Mt)
              for (let tt = 0; tt < Nt; ++tt) St[tt] = St[Mt + tt]
          } else Mt && (St = Wt(St, Mt));
          return jt.b = rt, St
        }
        Ct(2)
      }
    };
  class vt {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    ED = 0;
    needed = 18;
    size;
    constructor(tt) {
      this.size = tt
    }
    push(tt) {
      if (this.done) return;
      if (this.parts.push(tt), this.ED += tt.length, this.ED < this.needed) return;
      const jt = ((tt, jt) => {
        if (1 == tt.length) return tt[0];
        const dt = new bt(jt);
        for (let bt = 0, qt = 0; bt < tt.length; ++bt) {
          const jt = tt[bt];
          dt.set(jt, qt), qt += jt.length
        }
        return dt
      })(this.parts, this.ED);
      let dt = this.st;
      if (!dt) {
        const tt = Vt(jt, new bt(0));
        "number" != typeof tt && tt.u === this.size || Ct(0, `not a zstd frame of ${this.size} bytes`), dt = this.st = Vt(jt, 1), dt.e = 0, this.output = dt.w
      }
      for (;;) {
        const tt = jt.length - dt.b;
        if (tt < 3) {
          this.needed = 3;
          break
        }
        const bt = jt[dt.b],
          qt = bt >> 1 & 3;
        3 == qt && Ct(2);
        const Kt = bt >> 3 | jt[dt.b + 1] << 5 | jt[dt.b + 2] << 13;
        Kt > dt.m && Ct(0), 0 == qt && dt.y + Kt > dt.u && Ct(0);
        const Wt = 1 == qt ? 4 : 3 + Kt;
        if (tt < Wt) {
          this.needed = Wt;
          break
        }
        if (Nt(jt, dt, dt.w) || Ct(5), dt.e = dt.y, (dt.y > dt.u || dt.l && dt.y != dt.u) && Ct(0), dt.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = dt.y;
      const qt = jt.subarray(dt.b);
      this.parts = qt.length ? [qt] : [], this.ED = qt.length, dt.b = 0
    }
  }
  class Ot {
    post;
    href = "";
    WJ = null;
    given = 0;
    stopped = !1;
    constructor(tt) {
      this.post = tt
    }
    take(jt) {
      if (!this.stopped) try {
        this.answer(jt)
      } catch (bt) {
        this.stop(bt instanceof RangeError ? `out of memory decoding ${this.href}: ${tt(bt)}` : `${this.href} did not decode: ${tt(bt)}`)
      }
    }
    answer(tt) {
      if (null === this.WJ) {
        const [jt, bt] = tt;
        return this.href = jt, void(this.WJ = new vt(bt))
      }
      if (null === tt) return void this.stop(`${this.href} ended before its module did`);
      const jt = this.WJ;
      jt.push(tt);
      const {
        output: bt,
        decoded: dt
      } = jt;
      if (null !== bt && dt > this.given) {
        const tt = bt.slice(this.given, dt).buffer;
        this.given = dt, this.post(tt, [tt])
      }
      jt.done && this.stop(!0)
    }
    stop(tt) {
      this.stopped = !0, this.post(tt)
    }
  }
  const St = globalThis.WorkerGlobalScope;
  if (void 0 !== St && globalThis instanceof St) {
    const tt = globalThis,
      jt = new Ot((function(jt) {
        let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        tt.postMessage(jt, bt)
      }));
    tt.addEventListener("message", (tt => {
      let {
        data: bt
      } = tt;
      jt.take(bt)
    }))
  }
})();