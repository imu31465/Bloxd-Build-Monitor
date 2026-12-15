export const id = 212;
export const ids = [211, 212];
export const modules = {
  11954: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      f: () => dO
    });
    var kO = EO(803),
      LO = EO(2048);
    class zO {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(OO) || this.marks.set(OO, yO)
      }
      markAnswer(OO, yO) {
        this.mark("ahead" === OO ? "phase_ahead_answered" : "phase_own_answered", yO.at);
        const EO = "ahead" === OO ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === yO.askedAt || this.asks.has(EO) || this.asks.set(EO, {
          sentAtMs: yO.askedAt,
          readAtMs: yO.at
        })
      }
      arrivals() {
        return kO.U.flatMap((OO => {
          const yO = this.asks.get(OO),
            EO = void 0 === yO ? void 0 : (0, LO.g)(yO.sentAtMs, yO.readAtMs);
          return void 0 === EO ? [] : [
            [OO, EO]
          ]
        }))
      }
      marked() {
        return kO.U.flatMap((OO => {
          var yO;
          const EO = null !== (yO = this.marks.get(OO)) && void 0 !== yO ? yO : nO.marks.get(OO);
          return void 0 === EO ? [] : [
            [OO, EO]
          ]
        }))
      }
    }
    const nO = new zO;

    function dO(OO) {
      nO.mark(OO)
    }
  },
  11965: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => HO,
      d: () => zO,
      h: () => dO,
      k: () => nO,
      n: () => BO
    });
    let kO = null,
      LO = 0;

    function zO(OO, yO) {
      return `${yO}\n${null!==OO&&void 0!==OO?OO:""}`
    }

    function nO(OO) {
      null === OO && LO++, kO = OO
    }

    function dO() {
      return LO
    }

    function BO(OO) {
      const yO = kO;
      return kO = null, null !== yO && yO.key === OO ? yO.settled : null
    }

    function HO(OO, yO, EO, kO) {
      let LO = !1;
      const zO = () => {
        null !== yO && !LO && kO() && (LO = !0, yO())
      };
      null !== yO && setTimeout(zO, 0), OO.then((OO => {
        zO(), EO(OO)
      }))
    }
  },
  11948: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      importClientLoad: () => hO,
      loadWasmPlay: () => gO,
      loadWasmPlayAhead: () => wO,
      loadWasmPreviews: () => bO
    });
    var kO = EO(5689),
      LO = EO(3026),
      zO = EO(2780),
      nO = EO(6704),
      dO = EO(4856),
      BO = EO(6738),
      HO = EO(11954);
    let QO = null;

    function hO() {
      return Promise.all([EO.e(104), EO.e(119), EO.e(292), EO.e(158), EO.e(179), EO.e(299), EO.e(271), EO.e(178), EO.e(297), EO.e(81)]).then((() => EO(42892)))
    }

    function VO() {
      return Promise.all([EO.e(100), EO.e(104), EO.e(119), EO.e(292), EO.e(158), EO.e(179), EO.e(270), EO.e(299), EO.e(271), EO.e(178), EO.e(103), EO.e(295), EO.e(304), EO.e(297), EO.e(123), EO.e(331), EO.e(88)]).then((() => EO(42952)))
    }

    function tO() {
      Promise.all([EO.e(97), EO.e(98), EO.e(101), EO.e(100), EO.e(102), EO.e(99), EO.e(119), EO.e(329), EO.e(330), EO.e(118), EO.e(311), EO.e(300), EO.e(123), EO.e(61)]).then((() => EO(43167))).catch((() => {}))
    }

    function gO() {
      return nO.b.cancelDownloadForJoin(), (0, dO.c)(), (0, LO.i)(), (0, BO.g)(), (0, zO.i)(), tO(), hO().then((OO => {
        let {
          startJoinLoad: yO
        } = OO;
        yO()
      }), (() => {})), QO ??= VO().then((OO => ((0, HO.f)("phase_chunk"), OO.startWasmPlay(), (0, HO.f)("phase_start"), OO.followPageUiPack((OO => {
        kO.c.showGamePack(OO)
      })), OO)), (OO => {
        throw QO = null, OO
      })), QO
    }

    function wO() {
      return tO(), EO.e(151).then((() => EO(43223))).catch((() => {})), VO().then((() => {
        (0, HO.f)("phase_chunk")
      }))
    }

    function bO() {
      return VO().then((OO => {
        OO.startWasmPreviews(), OO.prefetchWasmPreviews()
      }))
    }
  },
  11960: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => HO,
      g: () => QO
    });
    var kO = EO(685),
      LO = EO(2195),
      zO = EO(5777),
      nO = EO(6206),
      dO = EO(2149);
    const BO = new WeakSet;

    function HO(OO) {
      return !0 !== OO.xy && !(0, dO.d)(OO.error)
    }

    function QO(OO) {
      const yO = OO.asError(),
        {
          debugResult: EO
        } = yO;
      if (BO.has(EO) || !HO(EO)) return;
      BO.add(EO), console.log("Failed to join lobby:", yO.message);
      const dO = "timedOut" === EO.gameServerUnreachable;
      (0, LO.reportClientError)("matchmake_failed", yO.message, dO ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : kO.n[yO.code]);
      const {
        error: QO
      } = EO;
      if (QO instanceof zO.h && "default" !== QO.packSource) {
        const OO = (0, nO.e)("js", "game" === QO.packSource ? "game" : "page", (0, nO.f)(QO));
        (0, LO.reportClientError)("texture_pack", QO, OO)
      }
    }
  },
  11973: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => VO,
      g: () => BO,
      h: () => HO,
      k: () => hO,
      m: () => tO
    });
    var kO = EO(685),
      LO = EO(1391),
      zO = EO(2192);
    const nO = 5e3;

    function dO(OO) {
      return OO.code !== kO.n.REQUEST_TO_MATCHMAKING || !0 === OO.debugResult.xy ? null : void 0 !== OO.debugResult.error ? (0, zO.d)(OO.debugResult.error) ? "unreachable" : null : OO.message === kO.o || OO.message === kO.j ? "noServer" : null
    }

    function BO(OO, yO) {
      return LO.e.errorWithCode(OO, kO.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== yO && Number.isFinite(yO) ? {
          retryAfterMs: yO
        } : {}
      })
    }

    function HO(OO) {
      return LO.e.errorWithCode(String(OO), kO.n.REQUEST_TO_MATCHMAKING, {
        error: OO,
        severity: "medium"
      })
    }
    const QO = new WeakSet;

    function hO(OO) {
      QO.add(OO)
    }
    class VO {
      constructor(OO, yO) {
        this.joinSignal = OO, this.onWaiting = yO, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, QO.has(OO) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const EO = function(OO, yO) {
            let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const kO = Math.min(Math.max(OO * 2 ** yO, 2e3), 15e3);
            return Math.round(kO * (.75 + .5 * EO()))
          }(OO, null === yO ? this.restartWaits : this.transientWaits),
          kO = performance.now();
        let LO;
        return null === yO ? (this.deadline ??= kO + 18e4, LO = this.deadline) : (this.transientDeadline ??= yO + 6e4, LO = this.transientDeadline), kO + EO > LO ? "over" : (null === yO ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(OO, yO) {
            if (yO.aborted) return Promise.resolve(!1);
            return new Promise((EO => {
              const kO = () => {
                  clearTimeout(LO), EO(!1)
                },
                LO = setTimeout((() => {
                  yO.removeEventListener("abort", kO), EO(!0)
                }), OO);
              yO.addEventListener("abort", kO, {
                once: !0
              })
            }))
          }(EO, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function tO(OO, yO, EO) {
      let kO = OO,
        zO = !1;
      for (;;) {
        var BO;
        if (!kO.result.isError()) return EO.placed(), kO;
        const OO = kO.result.asError(),
          {
            retryAfterMs: HO,
            ...QO
          } = OO.debugResult,
          hO = void 0 === HO ? dO(OO) : null;
        if (void 0 === HO && null === hO) return kO;
        const VO = await EO.waitToAskAgain(null !== HO && void 0 !== HO ? HO : nO, null === hO ? null : null !== (BO = kO.askedAt) && void 0 !== BO ? BO : kO.at);
        if ("left" === VO) return null;
        if ("over" === VO) {
          if (null !== hO && !zO) return kO;
          return {
            result: LO.e.errorWithCode(OO.message, OO.code, {
              ...QO,
              serverWaitEnded: !0
            }),
            at: kO.at,
            askedAt: kO.askedAt
          }
        }
        zO ||= null !== hO, kO = await yO("unreachable" === hO)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);