export const id = 230;
export const ids = [229, 230];
export const modules = {
  12909: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => uO
    });
    var TO = MO(854),
      SO = MO(2207);
    class HO {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(OO) || this.marks.set(OO, DO)
      }
      markAnswer(OO, DO) {
        this.mark("ahead" === OO ? "phase_ahead_answered" : "phase_own_answered", DO.at);
        const MO = "ahead" === OO ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === DO.askedAt || this.asks.has(MO) || this.asks.set(MO, {
          sentAtMs: DO.askedAt,
          readAtMs: DO.at
        })
      }
      arrivals() {
        return TO.eb.flatMap((OO => {
          const DO = this.asks.get(OO),
            MO = void 0 === DO ? void 0 : (0, SO.d)(DO.sentAtMs, DO.readAtMs);
          return void 0 === MO ? [] : [
            [OO, MO]
          ]
        }))
      }
      marked() {
        return TO.eb.flatMap((OO => {
          var DO;
          const MO = null !== (DO = this.marks.get(OO)) && void 0 !== DO ? DO : IO.marks.get(OO);
          return void 0 === MO ? [] : [
            [OO, MO]
          ]
        }))
      }
    }
    const IO = new HO;

    function uO(OO) {
      IO.mark(OO)
    }
  },
  12921: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO,
      c: () => HO,
      e: () => uO,
      g: () => IO,
      i: () => kO
    });
    let TO = null,
      SO = 0;

    function HO(OO, DO) {
      return `${DO}\n${null!==OO&&void 0!==OO?OO:""}`
    }

    function IO(OO) {
      null === OO && SO++, TO = OO
    }

    function uO() {
      return SO
    }

    function kO(OO) {
      const DO = TO;
      return TO = null, null !== DO && DO.key === OO ? DO.settled : null
    }

    function aO(OO, DO, MO, TO) {
      let SO = !1;
      const HO = () => {
        null !== DO && !SO && TO() && (SO = !0, DO())
      };
      null !== DO && setTimeout(HO, 0), OO.then((OO => {
        HO(), MO(OO)
      }))
    }
  },
  12902: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      importClientLoad: () => zO,
      loadWasmPlay: () => wO,
      loadWasmPlayAhead: () => CO,
      loadWasmPreviews: () => ZO
    });
    var TO = MO(6065),
      SO = MO(3223),
      HO = MO(2978),
      IO = MO(7201),
      uO = MO(5102),
      kO = MO(7233),
      aO = MO(12909),
      QO = MO(5879),
      LO = MO(18);
    let gO = null;

    function zO() {
      return Promise.all([MO.e(110), MO.e(125), MO.e(315), MO.e(200), MO.e(172), MO.e(295), MO.e(322), MO.e(199), MO.e(321), MO.e(86)]).then((() => MO(43859)))
    }

    function EO() {
      return Promise.all([MO.e(106), MO.e(110), MO.e(125), MO.e(315), MO.e(200), MO.e(172), MO.e(295), MO.e(322), MO.e(294), MO.e(199), MO.e(109), MO.e(337), MO.e(318), MO.e(352), MO.e(325), MO.e(321), MO.e(129), MO.e(353), MO.e(93)]).then((() => MO(43914)))
    }

    function PO() {
      Promise.all([MO.e(104), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(125), MO.e(350), MO.e(351), MO.e(115), MO.e(337), MO.e(323), MO.e(314), MO.e(129), MO.e(66)]).then((() => MO(44130))).catch((() => {}))
    }
    let xO = null,
      XO = !1;

    function pO() {
      MO.e(355).then((() => MO(44206))).then((OO => {
        OO.loadIconPack()
      }), (OO => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", OO)
      }))
    }

    function wO() {
      return IO.d.cancelDownloadForJoin(), (0, uO.e)(), (0, SO.f)(), (0, kO.d)(), (0, HO.l)(), xO = null, (0, QO.h)() && (0, HO.v)(pO), (0, QO.e)() && (XO || (XO = !0, LO.k.subscribe("gameJoined", (() => {
        xO = null
      })), LO.k.subscribe("gamePlayable", (() => {
        xO = performance.now()
      }))), MO.e(55).then((() => MO(44212))).then((OO => {
        let {
          startJsHeapCutReport: DO
        } = OO;
        DO(xO)
      })).catch((OO => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", OO)
      }))), PO(), zO().then((OO => {
        let {
          startJoinLoad: DO
        } = OO;
        DO()
      }), (() => {})), gO ??= EO().then((OO => ((0, aO.f)("phase_chunk"), OO.startWasmPlay(), (0, aO.f)("phase_start"), OO.followPageUiPack((OO => {
        TO.b.showGamePack(OO)
      })), OO)), (OO => {
        throw gO = null, OO
      })), gO
    }

    function CO() {
      return PO(), MO.e(164).then((() => MO(44219))).catch((() => {})), EO().then((() => {
        (0, aO.f)("phase_chunk")
      }))
    }

    function ZO() {
      return EO().then((OO => {
        OO.startWasmPreviews(), OO.prefetchWasmPreviews()
      }))
    }
  },
  12913: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO,
      e: () => QO
    });
    var TO = MO(662),
      SO = MO(2386),
      HO = MO(6162),
      IO = MO(6686),
      uO = MO(2332);
    const kO = new WeakSet;

    function aO(OO) {
      return !0 !== OO.WO && !(0, uO.d)(OO.error)
    }

    function QO(OO) {
      const DO = OO.asError(),
        {
          debugResult: MO
        } = DO;
      if (kO.has(MO) || !aO(MO)) return;
      kO.add(MO), console.log("Failed to join lobby:", DO.message);
      const uO = "timedOut" === MO.gameServerUnreachable;
      (0, SO.reportClientError)("matchmake_failed", DO.message, uO ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : TO.l[DO.code]);
      const {
        error: QO
      } = MO;
      if (QO instanceof HO.n && "default" !== QO.packSource) {
        const OO = (0, IO.g)("js", "game" === QO.packSource ? "game" : "page", (0, IO.i)(QO));
        (0, SO.reportClientError)("texture_pack", QO, OO)
      }
    }
  },
  12927: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO,
      h: () => kO,
      j: () => aO,
      m: () => LO,
      p: () => zO
    });
    var TO = MO(662),
      SO = MO(1538),
      HO = MO(2379);
    const IO = 5e3;

    function uO(OO) {
      return OO.code !== TO.l.REQUEST_TO_MATCHMAKING || !0 === OO.debugResult.WO ? null : void 0 !== OO.debugResult.error ? (0, HO.f)(OO.debugResult.error) ? "unreachable" : null : OO.message === TO.o || OO.message === TO.k ? "noServer" : null
    }

    function kO(OO, DO) {
      return SO.d.errorWithCode(OO, TO.l.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== DO && Number.isFinite(DO) ? {
          retryAfterMs: DO
        } : {}
      })
    }

    function aO(OO) {
      return SO.d.errorWithCode(String(OO), TO.l.REQUEST_TO_MATCHMAKING, {
        error: OO,
        severity: "medium"
      })
    }
    const QO = new WeakSet;

    function LO(OO) {
      QO.add(OO)
    }
    class gO {
      constructor(OO, DO) {
        this.joinSignal = OO, this.onWaiting = DO, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, QO.has(OO) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const MO = function(OO, DO) {
            let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const TO = Math.min(Math.max(OO * 2 ** DO, 2e3), 15e3);
            return Math.round(TO * (.75 + .5 * MO()))
          }(OO, null === DO ? this.restartWaits : this.transientWaits),
          TO = performance.now();
        let SO;
        return null === DO ? (this.deadline ??= TO + 18e4, SO = this.deadline) : (this.transientDeadline ??= DO + 6e4, SO = this.transientDeadline), TO + MO > SO ? "over" : (null === DO ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(OO, DO) {
            if (DO.aborted) return Promise.resolve(!1);
            return new Promise((MO => {
              const TO = () => {
                  clearTimeout(SO), MO(!1)
                },
                SO = setTimeout((() => {
                  DO.removeEventListener("abort", TO), MO(!0)
                }), OO);
              DO.addEventListener("abort", TO, {
                once: !0
              })
            }))
          }(MO, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function zO(OO, DO, MO) {
      let TO = OO,
        HO = !1;
      for (;;) {
        var kO;
        if (!TO.result.isError()) return MO.placed(), TO;
        const OO = TO.result.asError(),
          {
            retryAfterMs: aO,
            ...QO
          } = OO.debugResult,
          LO = void 0 === aO ? uO(OO) : null;
        if (void 0 === aO && null === LO) return TO;
        const gO = await MO.waitToAskAgain(null !== aO && void 0 !== aO ? aO : IO, null === LO ? null : null !== (kO = TO.askedAt) && void 0 !== kO ? kO : TO.at);
        if ("left" === gO) return null;
        if ("over" === gO) {
          if (null !== LO && !HO) return TO;
          return {
            result: SO.d.errorWithCode(OO.message, OO.code, {
              ...QO,
              serverWaitEnded: !0
            }),
            at: TO.at,
            askedAt: TO.askedAt
          }
        }
        HO ||= null !== LO, TO = await DO("unreachable" === LO)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);