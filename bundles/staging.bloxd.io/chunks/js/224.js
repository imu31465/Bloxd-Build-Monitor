export const id = 224;
export const ids = [223, 224];
export const modules = {
  12459: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      g: () => pw
    });
    var Fw = Uw(943),
      Dw = Uw(2253);
    class uw {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ww) || this.marks.set(ww, Pw)
      }
      markAnswer(ww, Pw) {
        this.mark("ahead" === ww ? "phase_ahead_answered" : "phase_own_answered", Pw.at);
        const Uw = "ahead" === ww ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Pw.askedAt || this.asks.has(Uw) || this.asks.set(Uw, {
          sentAtMs: Pw.askedAt,
          readAtMs: Pw.at
        })
      }
      arrivals() {
        return Fw.O.flatMap((ww => {
          const Pw = this.asks.get(ww),
            Uw = void 0 === Pw ? void 0 : (0, Dw.g)(Pw.sentAtMs, Pw.readAtMs);
          return void 0 === Uw ? [] : [
            [ww, Uw]
          ]
        }))
      }
      marked() {
        return Fw.O.flatMap((ww => {
          var Pw;
          const Uw = null !== (Pw = this.marks.get(ww)) && void 0 !== Pw ? Pw : jw.marks.get(ww);
          return void 0 === Uw ? [] : [
            [ww, Uw]
          ]
        }))
      }
    }
    const jw = new uw;

    function pw(ww) {
      jw.mark(ww)
    }
  },
  12471: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw,
      f: () => uw,
      h: () => pw,
      i: () => jw,
      k: () => ow
    });
    let Fw = null,
      Dw = 0;

    function uw(ww, Pw) {
      return `${Pw}\n${null!==ww&&void 0!==ww?ww:""}`
    }

    function jw(ww) {
      null === ww && Dw++, Fw = ww
    }

    function pw() {
      return Dw
    }

    function ow(ww) {
      const Pw = Fw;
      return Fw = null, null !== Pw && Pw.key === ww ? Pw.settled : null
    }

    function Lw(ww, Pw, Uw, Fw) {
      let Dw = !1;
      const uw = () => {
        null !== Pw && !Dw && Fw() && (Dw = !0, Pw())
      };
      null !== Pw && setTimeout(uw, 0), ww.then((ww => {
        uw(), Uw(ww)
      }))
    }
  },
  12452: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      importClientLoad: () => Qw,
      loadWasmPlay: () => nw,
      loadWasmPlayAhead: () => sw,
      loadWasmPreviews: () => aw
    });
    var Fw = Uw(6061),
      Dw = Uw(3264),
      uw = Uw(3022),
      jw = Uw(7200),
      pw = Uw(5190),
      ow = Uw(7241),
      Lw = Uw(12459),
      Kw = Uw(5926),
      tw = Uw(25);
    let ew = null;

    function Qw() {
      return Promise.all([Uw.e(110), Uw.e(125), Uw.e(310), Uw.e(170), Uw.e(190), Uw.e(318), Uw.e(291), Uw.e(189), Uw.e(316), Uw.e(86)]).then((() => Uw(43740)))
    }

    function hw() {
      return Promise.all([Uw.e(106), Uw.e(110), Uw.e(125), Uw.e(310), Uw.e(290), Uw.e(170), Uw.e(190), Uw.e(318), Uw.e(291), Uw.e(189), Uw.e(109), Uw.e(335), Uw.e(313), Uw.e(322), Uw.e(316), Uw.e(129), Uw.e(351), Uw.e(93)]).then((() => Uw(43802)))
    }

    function Ew() {
      Promise.all([Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(125), Uw.e(349), Uw.e(350), Uw.e(114), Uw.e(335), Uw.e(319), Uw.e(329), Uw.e(129), Uw.e(66)]).then((() => Uw(44025))).catch((() => {}))
    }
    let Zw = null,
      gw = !1;

    function Ww() {
      Uw.e(353).then((() => Uw(44086))).then((ww => {
        ww.loadIconPack()
      }), (ww => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", ww)
      }))
    }

    function nw() {
      return jw.c.cancelDownloadForJoin(), (0, pw.d)(), (0, Dw.g)(), (0, ow.h)(), (0, uw.n)(), Zw = null, (0, Kw.f)() && (0, uw.v)(Ww), (0, Kw.e)() && (gw || (gw = !0, tw.l.subscribe("gameJoined", (() => {
        Zw = null
      })), tw.l.subscribe("gamePlayable", (() => {
        Zw = performance.now()
      }))), Uw.e(55).then((() => Uw(44092))).then((ww => {
        let {
          startJsHeapCutReport: Pw
        } = ww;
        Pw(Zw)
      })).catch((ww => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", ww)
      }))), Ew(), Qw().then((ww => {
        let {
          startJoinLoad: Pw
        } = ww;
        Pw()
      }), (() => {})), ew ??= hw().then((ww => ((0, Lw.g)("phase_chunk"), ww.startWasmPlay(), (0, Lw.g)("phase_start"), ww.followPageUiPack((ww => {
        Fw.c.showGamePack(ww)
      })), ww)), (ww => {
        throw ew = null, ww
      })), ew
    }

    function sw() {
      return Ew(), Uw.e(162).then((() => Uw(44098))).catch((() => {})), hw().then((() => {
        (0, Lw.g)("phase_chunk")
      }))
    }

    function aw() {
      return hw().then((ww => {
        ww.startWasmPreviews(), ww.prefetchWasmPreviews()
      }))
    }
  },
  12464: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Lw,
      e: () => Kw
    });
    var Fw = Uw(776),
      Dw = Uw(2414),
      uw = Uw(6153),
      jw = Uw(6666),
      pw = Uw(2355);
    const ow = new WeakSet;

    function Lw(ww) {
      return !0 !== ww.bP && !(0, pw.d)(ww.error)
    }

    function Kw(ww) {
      const Pw = ww.asError(),
        {
          debugResult: Uw
        } = Pw;
      if (ow.has(Uw) || !Lw(Uw)) return;
      ow.add(Uw), console.log("Failed to join lobby:", Pw.message);
      const pw = "timedOut" === Uw.gameServerUnreachable;
      (0, Dw.reportClientError)("matchmake_failed", Pw.message, pw ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Fw.n[Pw.code]);
      const {
        error: Kw
      } = Uw;
      if (Kw instanceof uw.m && "default" !== Kw.packSource) {
        const ww = (0, jw.c)("js", "game" === Kw.packSource ? "game" : "page", (0, jw.d)(Kw));
        (0, Dw.reportClientError)("texture_pack", Kw, ww)
      }
    }
  },
  12477: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ew,
      g: () => ow,
      i: () => Lw,
      m: () => tw,
      o: () => Qw
    });
    var Fw = Uw(776),
      Dw = Uw(1573),
      uw = Uw(2410);
    const jw = 5e3;

    function pw(ww) {
      return ww.code !== Fw.n.REQUEST_TO_MATCHMAKING || !0 === ww.debugResult.bP ? null : void 0 !== ww.debugResult.error ? (0, uw.d)(ww.debugResult.error) ? "unreachable" : null : ww.message === Fw.q || ww.message === Fw.k ? "noServer" : null
    }

    function ow(ww, Pw) {
      return Dw.e.errorWithCode(ww, Fw.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Pw && Number.isFinite(Pw) ? {
          retryAfterMs: Pw
        } : {}
      })
    }

    function Lw(ww) {
      return Dw.e.errorWithCode(String(ww), Fw.n.REQUEST_TO_MATCHMAKING, {
        error: ww,
        severity: "medium"
      })
    }
    const Kw = new WeakSet;

    function tw(ww) {
      Kw.add(ww)
    }
    class ew {
      constructor(ww, Pw) {
        this.joinSignal = ww, this.onWaiting = Pw, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Kw.has(ww) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Uw = function(ww, Pw) {
            let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Fw = Math.min(Math.max(ww * 2 ** Pw, 2e3), 15e3);
            return Math.round(Fw * (.75 + .5 * Uw()))
          }(ww, null === Pw ? this.restartWaits : this.transientWaits),
          Fw = performance.now();
        let Dw;
        return null === Pw ? (this.deadline ??= Fw + 18e4, Dw = this.deadline) : (this.transientDeadline ??= Pw + 6e4, Dw = this.transientDeadline), Fw + Uw > Dw ? "over" : (null === Pw ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ww, Pw) {
            if (Pw.aborted) return Promise.resolve(!1);
            return new Promise((Uw => {
              const Fw = () => {
                  clearTimeout(Dw), Uw(!1)
                },
                Dw = setTimeout((() => {
                  Pw.removeEventListener("abort", Fw), Uw(!0)
                }), ww);
              Pw.addEventListener("abort", Fw, {
                once: !0
              })
            }))
          }(Uw, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Qw(ww, Pw, Uw) {
      let Fw = ww,
        uw = !1;
      for (;;) {
        var ow;
        if (!Fw.result.isError()) return Uw.placed(), Fw;
        const ww = Fw.result.asError(),
          {
            retryAfterMs: Lw,
            ...Kw
          } = ww.debugResult,
          tw = void 0 === Lw ? pw(ww) : null;
        if (void 0 === Lw && null === tw) return Fw;
        const ew = await Uw.waitToAskAgain(null !== Lw && void 0 !== Lw ? Lw : jw, null === tw ? null : null !== (ow = Fw.askedAt) && void 0 !== ow ? ow : Fw.at);
        if ("left" === ew) return null;
        if ("over" === ew) {
          if (null !== tw && !uw) return Fw;
          return {
            result: Dw.e.errorWithCode(ww.message, ww.code, {
              ...Kw,
              serverWaitEnded: !0
            }),
            at: Fw.at,
            askedAt: Fw.askedAt
          }
        }
        uw ||= null !== tw, Fw = await Pw("unreachable" === tw)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);