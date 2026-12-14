export const id = 210;
export const ids = [209, 210];
export const modules = {
  11719: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT,
      g: () => YT
    });
    var dT = NT(869),
      yT = NT(2104);
    class rT {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(TT) || this.marks.set(TT, wT)
      }
      markAnswer(TT, wT) {
        this.mark("ahead" === TT ? "phase_ahead_answered" : "phase_own_answered", wT.at);
        const NT = "ahead" === TT ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === wT.askedAt || this.asks.has(NT) || this.asks.set(NT, {
          sentAtMs: wT.askedAt,
          readAtMs: wT.at
        })
      }
      arrivals() {
        return dT.O.flatMap((TT => {
          const wT = this.asks.get(TT),
            NT = void 0 === wT ? void 0 : (0, yT.f)(wT.sentAtMs, wT.readAtMs);
          return void 0 === NT ? [] : [
            [TT, NT]
          ]
        }))
      }
      marked() {
        return dT.O.flatMap((TT => {
          var wT;
          const NT = null !== (wT = this.marks.get(TT)) && void 0 !== wT ? wT : xT.marks.get(TT);
          return void 0 === NT ? [] : [
            [TT, NT]
          ]
        }))
      }
    }
    const xT = new rT;

    function YT(TT) {
      xT.mark(TT)
    }
  },
  11723: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT,
      e: () => rT,
      f: () => YT,
      j: () => xT,
      m: () => GT
    });
    let dT = null,
      yT = 0;

    function rT(TT, wT) {
      return `${wT}\n${null!==TT&&void 0!==TT?TT:""}`
    }

    function xT(TT) {
      null === TT && yT++, dT = TT
    }

    function YT() {
      return yT
    }

    function GT(TT) {
      const wT = dT;
      return dT = null, null !== wT && wT.key === TT ? wT.settled : null
    }

    function oT(TT, wT, NT, dT) {
      let yT = !1;
      const rT = () => {
        null !== wT && !yT && dT() && (yT = !0, wT())
      };
      null !== wT && setTimeout(rT, 0), TT.then((TT => {
        rT(), NT(TT)
      }))
    }
  },
  11716: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      importClientLoad: () => hT,
      loadWasmPlay: () => BT,
      loadWasmPlayAhead: () => FT,
      loadWasmPreviews: () => RT
    });
    var dT = NT(5698),
      yT = NT(3073),
      rT = NT(2840),
      xT = NT(6698),
      YT = NT(4863),
      GT = NT(6742),
      oT = NT(11719);
    let VT = null;

    function hT() {
      return Promise.all([NT.e(104), NT.e(119), NT.e(285), NT.e(157), NT.e(178), NT.e(292), NT.e(264), NT.e(177), NT.e(290), NT.e(81)]).then((() => NT(41930)))
    }

    function mT() {
      return Promise.all([NT.e(100), NT.e(104), NT.e(119), NT.e(285), NT.e(157), NT.e(178), NT.e(292), NT.e(264), NT.e(263), NT.e(177), NT.e(103), NT.e(288), NT.e(297), NT.e(290), NT.e(123), NT.e(324), NT.e(88)]).then((() => NT(41991)))
    }

    function WT() {
      Promise.all([NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(119), NT.e(322), NT.e(323), NT.e(118), NT.e(304), NT.e(293), NT.e(123), NT.e(61)]).then((() => NT(42170))).catch((() => {}))
    }

    function BT() {
      return xT.e.cancelDownloadForJoin(), (0, YT.b)(), (0, yT.e)(), (0, GT.i)(), (0, rT.h)(), WT(), hT().then((TT => {
        let {
          startJoinLoad: wT
        } = TT;
        wT()
      }), (() => {})), VT ??= mT().then((TT => ((0, oT.g)("phase_chunk"), TT.startWasmPlay(), (0, oT.g)("phase_start"), TT.followPageUiPack((TT => {
        dT.d.showGamePack(TT)
      })), TT)), (TT => {
        throw VT = null, TT
      })), VT
    }

    function FT() {
      return WT(), NT.e(150).then((() => NT(42238))).catch((() => {})), mT().then((() => {
        (0, oT.g)("phase_chunk")
      }))
    }

    function RT() {
      return mT().then((TT => {
        TT.startWasmPreviews(), TT.prefetchWasmPreviews()
      }))
    }
  },
  11721: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => oT,
      f: () => VT
    });
    var dT = NT(714),
      yT = NT(2279),
      rT = NT(5785),
      xT = NT(6210),
      YT = NT(2221);
    const GT = new WeakSet;

    function oT(TT) {
      return !0 !== TT.Vd && !(0, YT.b)(TT.error)
    }

    function VT(TT) {
      const wT = TT.asError(),
        {
          debugResult: NT
        } = wT;
      if (GT.has(NT) || !oT(NT)) return;
      GT.add(NT), console.log("Failed to join lobby:", wT.message);
      const YT = "timedOut" === NT.gameServerUnreachable;
      (0, yT.reportClientError)("matchmake_failed", wT.message, YT ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : dT.r[wT.code]);
      const {
        error: VT
      } = NT;
      if (VT instanceof rT.u && "default" !== VT.packSource) {
        const TT = (0, xT.e)("js", "game" === VT.packSource ? "game" : "page", (0, xT.h)(VT));
        (0, yT.reportClientError)("texture_pack", VT, TT)
      }
    }
  },
  11731: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => mT,
      h: () => GT,
      l: () => oT,
      m: () => hT,
      q: () => WT
    });
    var dT = NT(714),
      yT = NT(1466),
      rT = NT(2272);
    const xT = 5e3;

    function YT(TT) {
      return TT.code !== dT.r.REQUEST_TO_MATCHMAKING || !0 === TT.debugResult.Vd ? null : void 0 !== TT.debugResult.error ? (0, rT.i)(TT.debugResult.error) ? "unreachable" : null : TT.message === dT.u || TT.message === dT.n ? "noServer" : null
    }

    function GT(TT, wT) {
      return yT.c.errorWithCode(TT, dT.r.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== wT && Number.isFinite(wT) ? {
          retryAfterMs: wT
        } : {}
      })
    }

    function oT(TT) {
      return yT.c.errorWithCode(String(TT), dT.r.REQUEST_TO_MATCHMAKING, {
        error: TT,
        severity: "medium"
      })
    }
    const VT = new WeakSet;

    function hT(TT) {
      VT.add(TT)
    }
    class mT {
      constructor(TT, wT) {
        this.joinSignal = TT, this.onWaiting = wT, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, VT.has(TT) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const NT = function(TT, wT) {
            let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const dT = Math.min(Math.max(TT * 2 ** wT, 2e3), 15e3);
            return Math.round(dT * (.75 + .5 * NT()))
          }(TT, null === wT ? this.restartWaits : this.transientWaits),
          dT = performance.now();
        let yT;
        return null === wT ? (this.deadline ??= dT + 18e4, yT = this.deadline) : (this.transientDeadline ??= wT + 6e4, yT = this.transientDeadline), dT + NT > yT ? "over" : (null === wT ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(TT, wT) {
            if (wT.aborted) return Promise.resolve(!1);
            return new Promise((NT => {
              const dT = () => {
                  clearTimeout(yT), NT(!1)
                },
                yT = setTimeout((() => {
                  wT.removeEventListener("abort", dT), NT(!0)
                }), TT);
              wT.addEventListener("abort", dT, {
                once: !0
              })
            }))
          }(NT, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function WT(TT, wT, NT) {
      let dT = TT,
        rT = !1;
      for (;;) {
        var GT;
        if (!dT.result.isError()) return NT.placed(), dT;
        const TT = dT.result.asError(),
          {
            retryAfterMs: oT,
            ...VT
          } = TT.debugResult,
          hT = void 0 === oT ? YT(TT) : null;
        if (void 0 === oT && null === hT) return dT;
        const mT = await NT.waitToAskAgain(null !== oT && void 0 !== oT ? oT : xT, null === hT ? null : null !== (GT = dT.askedAt) && void 0 !== GT ? GT : dT.at);
        if ("left" === mT) return null;
        if ("over" === mT) {
          if (null !== hT && !rT) return dT;
          return {
            result: yT.c.errorWithCode(TT.message, TT.code, {
              ...VT,
              serverWaitEnded: !0
            }),
            at: dT.at,
            askedAt: dT.askedAt
          }
        }
        rT ||= null !== hT, dT = await wT("unreachable" === hT)
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);