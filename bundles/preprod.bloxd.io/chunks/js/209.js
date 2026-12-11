export const id = 209;
export const ids = [208, 209];
export const modules = {
  11719: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      f: () => ox
    });
    var Kx = Hx(864),
      rx = Hx(2071);
    class vx {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(xx) || this.marks.set(xx, Ex)
      }
      markAnswer(xx, Ex) {
        this.mark("ahead" === xx ? "phase_ahead_answered" : "phase_own_answered", Ex.at);
        const Hx = "ahead" === xx ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Ex.askedAt || this.asks.has(Hx) || this.asks.set(Hx, {
          sentAtMs: Ex.askedAt,
          readAtMs: Ex.at
        })
      }
      arrivals() {
        return Kx.K.flatMap((xx => {
          const Ex = this.asks.get(xx),
            Hx = void 0 === Ex ? void 0 : (0, rx.f)(Ex.sentAtMs, Ex.readAtMs);
          return void 0 === Hx ? [] : [
            [xx, Hx]
          ]
        }))
      }
      marked() {
        return Kx.K.flatMap((xx => {
          var Ex;
          const Hx = null !== (Ex = this.marks.get(xx)) && void 0 !== Ex ? Ex : Bx.marks.get(xx);
          return void 0 === Hx ? [] : [
            [xx, Hx]
          ]
        }))
      }
    }
    const Bx = new vx;

    function ox(xx) {
      Bx.mark(xx)
    }
  },
  11728: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => cx,
      h: () => vx,
      j: () => ox,
      n: () => Bx,
      r: () => fx
    });
    let Kx = null,
      rx = 0;

    function vx(xx, Ex) {
      return `${Ex}\n${null!==xx&&void 0!==xx?xx:""}`
    }

    function Bx(xx) {
      null === xx && rx++, Kx = xx
    }

    function ox() {
      return rx
    }

    function fx(xx) {
      const Ex = Kx;
      return Kx = null, null !== Ex && Ex.key === xx ? Ex.settled : null
    }

    function cx(xx, Ex, Hx, Kx) {
      let rx = !1;
      const vx = () => {
        null !== Ex && !rx && Kx() && (rx = !0, Ex())
      };
      null !== Ex && setTimeout(vx, 0), xx.then((xx => {
        vx(), Hx(xx)
      }))
    }
  },
  11714: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      importClientLoad: () => px,
      loadWasmPlay: () => Zx,
      loadWasmPlayAhead: () => jx,
      loadWasmPreviews: () => Yx
    });
    var Kx = Hx(5607),
      rx = Hx(3005),
      vx = Hx(2786),
      Bx = Hx(6606),
      ox = Hx(4761),
      fx = Hx(6646),
      cx = Hx(11719);
    let Tx = null;

    function px() {
      return Promise.all([Hx.e(104), Hx.e(119), Hx.e(279), Hx.e(157), Hx.e(178), Hx.e(177), Hx.e(81)]).then((() => Hx(42151)))
    }

    function hx() {
      return Promise.all([Hx.e(100), Hx.e(104), Hx.e(119), Hx.e(279), Hx.e(157), Hx.e(178), Hx.e(258), Hx.e(177), Hx.e(103), Hx.e(282), Hx.e(289), Hx.e(123), Hx.e(315), Hx.e(88)]).then((() => Hx(42209)))
    }

    function Px() {
      Promise.all([Hx.e(97), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(119), Hx.e(313), Hx.e(314), Hx.e(118), Hx.e(296), Hx.e(285), Hx.e(123), Hx.e(61)]).then((() => Hx(42405))).catch((() => {}))
    }

    function Zx() {
      return Bx.d.cancelDownloadForJoin(), (0, ox.d)(), (0, rx.g)(), (0, fx.e)(), (0, vx.i)(), Px(), px().then((xx => {
        let {
          startJoinLoad: Ex
        } = xx;
        Ex()
      }), (() => {})), Tx ??= hx().then((xx => ((0, cx.f)("phase_chunk"), xx.startWasmPlay(), (0, cx.f)("phase_start"), xx.followPageUiPack((xx => {
        Kx.d.showGamePack(xx)
      })), xx)), (xx => {
        throw Tx = null, xx
      })), Tx
    }

    function jx() {
      return Px(), Hx.e(150).then((() => Hx(42455))).catch((() => {})), hx().then((() => {
        (0, cx.f)("phase_chunk")
      }))
    }

    function Yx() {
      return hx().then((xx => {
        xx.startWasmPreviews(), xx.prefetchWasmPreviews()
      }))
    }
  },
  11724: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => cx,
      i: () => Tx
    });
    var Kx = Hx(727),
      rx = Hx(2225),
      vx = Hx(5686),
      Bx = Hx(6159),
      ox = Hx(2177);
    const fx = new WeakSet;

    function cx(xx) {
      return !0 !== xx.SK && !(0, ox.c)(xx.error)
    }

    function Tx(xx) {
      const Ex = xx.asError(),
        {
          debugResult: Hx
        } = Ex;
      if (fx.has(Hx) || !cx(Hx)) return;
      fx.add(Hx), console.log("Failed to join lobby:", Ex.message);
      const ox = "timedOut" === Hx.gameServerUnreachable;
      (0, rx.reportClientError)("matchmake_failed", Ex.message, ox ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Kx.q[Ex.code]);
      const {
        error: Tx
      } = Hx;
      if (Tx instanceof vx.o && "default" !== Tx.packSource) {
        const xx = (0, Bx.f)("js", "game" === Tx.packSource ? "game" : "page", (0, Bx.g)(Tx));
        (0, rx.reportClientError)("texture_pack", Tx, xx)
      }
    }
  },
  11733: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => hx,
      f: () => fx,
      g: () => cx,
      j: () => px,
      m: () => Px
    });
    var Kx = Hx(727),
      rx = Hx(1432),
      vx = Hx(2218);
    const Bx = 5e3;

    function ox(xx) {
      return xx.code !== Kx.q.REQUEST_TO_MATCHMAKING || !0 === xx.debugResult.SK ? null : void 0 !== xx.debugResult.error ? (0, vx.c)(xx.debugResult.error) ? "unreachable" : null : xx.message === Kx.t || xx.message === Kx.m ? "noServer" : null
    }

    function fx(xx, Ex) {
      return rx.b.errorWithCode(xx, Kx.q.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Ex && Number.isFinite(Ex) ? {
          retryAfterMs: Ex
        } : {}
      })
    }

    function cx(xx) {
      return rx.b.errorWithCode(String(xx), Kx.q.REQUEST_TO_MATCHMAKING, {
        error: xx,
        severity: "medium"
      })
    }
    const Tx = new WeakSet;

    function px(xx) {
      Tx.add(xx)
    }
    class hx {
      constructor(xx, Ex) {
        this.joinSignal = xx, this.onWaiting = Ex, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Tx.has(xx) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Hx = function(xx, Ex) {
            let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Kx = Math.min(Math.max(xx * 2 ** Ex, 2e3), 15e3);
            return Math.round(Kx * (.75 + .5 * Hx()))
          }(xx, null === Ex ? this.restartWaits : this.transientWaits),
          Kx = performance.now();
        let rx;
        return null === Ex ? (this.deadline ??= Kx + 18e4, rx = this.deadline) : (this.transientDeadline ??= Ex + 6e4, rx = this.transientDeadline), Kx + Hx > rx ? "over" : (null === Ex ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(xx, Ex) {
            if (Ex.aborted) return Promise.resolve(!1);
            return new Promise((Hx => {
              const Kx = () => {
                  clearTimeout(rx), Hx(!1)
                },
                rx = setTimeout((() => {
                  Ex.removeEventListener("abort", Kx), Hx(!0)
                }), xx);
              Ex.addEventListener("abort", Kx, {
                once: !0
              })
            }))
          }(Hx, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Px(xx, Ex, Hx) {
      let Kx = xx,
        vx = !1;
      for (;;) {
        var fx;
        if (!Kx.result.isError()) return Hx.placed(), Kx;
        const xx = Kx.result.asError(),
          {
            retryAfterMs: cx,
            ...Tx
          } = xx.debugResult,
          px = void 0 === cx ? ox(xx) : null;
        if (void 0 === cx && null === px) return Kx;
        const hx = await Hx.waitToAskAgain(null !== cx && void 0 !== cx ? cx : Bx, null === px ? null : null !== (fx = Kx.askedAt) && void 0 !== fx ? fx : Kx.at);
        if ("left" === hx) return null;
        if ("over" === hx) {
          if (null !== px && !vx) return Kx;
          return {
            result: rx.b.errorWithCode(xx.message, xx.code, {
              ...Tx,
              serverWaitEnded: !0
            }),
            at: Kx.at,
            askedAt: Kx.askedAt
          }
        }
        vx ||= null !== px, Kx = await Ex("unreachable" === px)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);