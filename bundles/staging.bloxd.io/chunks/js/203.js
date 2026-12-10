export const id = 203;
export const ids = [202, 203];
export const modules = {
  11549: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      f: () => dr
    });
    var mr = or(852),
      xr = or(1981);
    class Vr {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(rr) || this.marks.set(rr, Wr)
      }
      markAnswer(rr, Wr) {
        this.mark("ahead" === rr ? "phase_ahead_answered" : "phase_own_answered", Wr.at);
        const or = "ahead" === rr ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Wr.askedAt || this.asks.has(or) || this.asks.set(or, {
          sentAtMs: Wr.askedAt,
          readAtMs: Wr.at
        })
      }
      arrivals() {
        return mr.J.flatMap((rr => {
          const Wr = this.asks.get(rr),
            or = void 0 === Wr ? void 0 : (0, xr.c)(Wr.sentAtMs, Wr.readAtMs);
          return void 0 === or ? [] : [
            [rr, or]
          ]
        }))
      }
      marked() {
        return mr.J.flatMap((rr => {
          var Wr;
          const or = null !== (Wr = this.marks.get(rr)) && void 0 !== Wr ? Wr : Zr.marks.get(rr);
          return void 0 === or ? [] : [
            [rr, or]
          ]
        }))
      }
    }
    const Zr = new Vr;

    function dr(rr) {
      Zr.mark(rr)
    }
  },
  11561: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => gr,
      h: () => Vr,
      k: () => dr,
      n: () => Zr,
      q: () => Rr
    });
    let mr = null,
      xr = 0;

    function Vr(rr, Wr) {
      return `${Wr}\n${null!==rr&&void 0!==rr?rr:""}`
    }

    function Zr(rr) {
      null === rr && xr++, mr = rr
    }

    function dr() {
      return xr
    }

    function Rr(rr) {
      const Wr = mr;
      return mr = null, null !== Wr && Wr.key === rr ? Wr.settled : null
    }

    function gr(rr, Wr, or, mr) {
      let xr = !1;
      const Vr = () => {
        null !== Wr && !xr && mr() && (xr = !0, Wr())
      };
      null !== Wr && setTimeout(Vr, 0), rr.then((rr => {
        Vr(), or(rr)
      }))
    }
  },
  11543: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      importClientLoad: () => nr,
      loadWasmPlay: () => Br,
      loadWasmPlayAhead: () => Nr,
      loadWasmPreviews: () => Ur
    });
    var mr = or(5505),
      xr = or(2902),
      Vr = or(2654),
      Zr = or(6430),
      dr = or(4717),
      Rr = or(6469),
      gr = or(11549);
    let Xr = null;

    function nr() {
      return Promise.all([or.e(104), or.e(119), or.e(272), or.e(155), or.e(174), or.e(173), or.e(81)]).then((() => or(42006)))
    }

    function Sr() {
      return Promise.all([or.e(100), or.e(104), or.e(119), or.e(272), or.e(155), or.e(174), or.e(251), or.e(173), or.e(103), or.e(275), or.e(282), or.e(123), or.e(310), or.e(88)]).then((() => or(42053)))
    }

    function Er() {
      Promise.all([or.e(97), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(119), or.e(308), or.e(309), or.e(118), or.e(290), or.e(278), or.e(123), or.e(61)]).then((() => or(42239))).catch((() => {}))
    }

    function Br() {
      return Zr.c.cancelDownloadForJoin(), (0, dr.d)(), (0, xr.d)(), (0, Rr.e)(), (0, Vr.f)(), Er(), nr().then((rr => {
        let {
          startJoinLoad: Wr
        } = rr;
        Wr()
      }), (() => {})), Xr ??= Sr().then((rr => ((0, gr.f)("phase_chunk"), rr.startWasmPlay(), (0, gr.f)("phase_start"), rr.followPageUiPack((rr => {
        mr.c.showGamePack(rr)
      })), rr)), (rr => {
        throw Xr = null, rr
      })), Xr
    }

    function Nr() {
      return Er(), or.e(149).then((() => or(42300))).catch((() => {})), Sr().then((() => {
        (0, gr.f)("phase_chunk")
      }))
    }

    function Ur() {
      return Sr().then((rr => {
        rr.startWasmPreviews(), rr.prefetchWasmPreviews()
      }))
    }
  },
  11555: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => gr,
      f: () => Xr
    });
    var mr = or(684),
      xr = or(2136),
      Vr = or(5593),
      Zr = or(6013),
      dr = or(2078);
    const Rr = new WeakSet;

    function gr(rr) {
      return !0 !== rr.uW && !(0, dr.e)(rr.error)
    }

    function Xr(rr) {
      const Wr = rr.asError(),
        {
          debugResult: or
        } = Wr;
      if (Rr.has(or) || !gr(or)) return;
      Rr.add(or), console.log("Failed to join lobby:", Wr.message);
      const dr = "timedOut" === or.gameServerUnreachable;
      (0, xr.reportClientError)("matchmake_failed", Wr.message, dr ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : mr.m[Wr.code]);
      const {
        error: Xr
      } = or;
      if (Xr instanceof Vr.o && "default" !== Xr.packSource) {
        const rr = (0, Zr.g)("js", "game" === Xr.packSource ? "game" : "page", (0, Zr.j)(Xr));
        (0, xr.reportClientError)("texture_pack", Xr, rr)
      }
    }
  },
  11565: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Sr,
      d: () => Rr,
      e: () => gr,
      h: () => nr,
      j: () => Er
    });
    var mr = or(684),
      xr = or(1374),
      Vr = or(2132);
    const Zr = 5e3;

    function dr(rr) {
      return rr.code !== mr.m.REQUEST_TO_MATCHMAKING || !0 === rr.debugResult.uW ? null : void 0 !== rr.debugResult.error ? (0, Vr.d)(rr.debugResult.error) ? "unreachable" : null : rr.message === mr.n || rr.message === mr.l ? "noServer" : null
    }

    function Rr(rr, Wr) {
      return xr.b.errorWithCode(rr, mr.m.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Wr && Number.isFinite(Wr) ? {
          retryAfterMs: Wr
        } : {}
      })
    }

    function gr(rr) {
      return xr.b.errorWithCode(String(rr), mr.m.REQUEST_TO_MATCHMAKING, {
        error: rr,
        severity: "medium"
      })
    }
    const Xr = new WeakSet;

    function nr(rr) {
      Xr.add(rr)
    }
    class Sr {
      constructor(rr, Wr) {
        this.joinSignal = rr, this.onWaiting = Wr, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Xr.has(rr) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const or = function(rr, Wr) {
            let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const mr = Math.min(Math.max(rr * 2 ** Wr, 2e3), 15e3);
            return Math.round(mr * (.75 + .5 * or()))
          }(rr, null === Wr ? this.restartWaits : this.transientWaits),
          mr = performance.now();
        let xr;
        return null === Wr ? (this.deadline ??= mr + 18e4, xr = this.deadline) : (this.transientDeadline ??= Wr + 6e4, xr = this.transientDeadline), mr + or > xr ? "over" : (null === Wr ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(rr, Wr) {
            if (Wr.aborted) return Promise.resolve(!1);
            return new Promise((or => {
              const mr = () => {
                  clearTimeout(xr), or(!1)
                },
                xr = setTimeout((() => {
                  Wr.removeEventListener("abort", mr), or(!0)
                }), rr);
              Wr.addEventListener("abort", mr, {
                once: !0
              })
            }))
          }(or, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Er(rr, Wr, or) {
      let mr = rr,
        Vr = !1;
      for (;;) {
        var Rr;
        if (!mr.result.isError()) return or.placed(), mr;
        const rr = mr.result.asError(),
          {
            retryAfterMs: gr,
            ...Xr
          } = rr.debugResult,
          nr = void 0 === gr ? dr(rr) : null;
        if (void 0 === gr && null === nr) return mr;
        const Sr = await or.waitToAskAgain(null !== gr && void 0 !== gr ? gr : Zr, null === nr ? null : null !== (Rr = mr.askedAt) && void 0 !== Rr ? Rr : mr.at);
        if ("left" === Sr) return null;
        if ("over" === Sr) {
          if (null !== nr && !Vr) return mr;
          return {
            result: xr.b.errorWithCode(rr.message, rr.code, {
              ...Xr,
              serverWaitEnded: !0
            }),
            at: mr.at,
            askedAt: mr.askedAt
          }
        }
        Vr ||= null !== nr, mr = await Wr("unreachable" === nr)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);