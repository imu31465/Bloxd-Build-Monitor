export const id = 218;
export const ids = [217, 218];
export const modules = {
  12303: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      g: () => dD
    });
    var kD = FD(861),
      sD = FD(2176);
    class UD {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(DD) || this.marks.set(DD, JD)
      }
      markAnswer(DD, JD) {
        this.mark("ahead" === DD ? "phase_ahead_answered" : "phase_own_answered", JD.at);
        const FD = "ahead" === DD ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === JD.askedAt || this.asks.has(FD) || this.asks.set(FD, {
          sentAtMs: JD.askedAt,
          readAtMs: JD.at
        })
      }
      arrivals() {
        return kD.S.flatMap((DD => {
          const JD = this.asks.get(DD),
            FD = void 0 === JD ? void 0 : (0, sD.c)(JD.sentAtMs, JD.readAtMs);
          return void 0 === FD ? [] : [
            [DD, FD]
          ]
        }))
      }
      marked() {
        return kD.S.flatMap((DD => {
          var JD;
          const FD = null !== (JD = this.marks.get(DD)) && void 0 !== JD ? JD : xD.marks.get(DD);
          return void 0 === FD ? [] : [
            [DD, FD]
          ]
        }))
      }
    }
    const xD = new UD;

    function dD(DD) {
      xD.mark(DD)
    }
  },
  12315: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => pD,
      e: () => UD,
      g: () => dD,
      k: () => xD,
      o: () => uD
    });
    let kD = null,
      sD = 0;

    function UD(DD, JD) {
      return `${JD}\n${null!==DD&&void 0!==DD?DD:""}`
    }

    function xD(DD) {
      null === DD && sD++, kD = DD
    }

    function dD() {
      return sD
    }

    function uD(DD) {
      const JD = kD;
      return kD = null, null !== JD && JD.key === DD ? JD.settled : null
    }

    function pD(DD, JD, FD, kD) {
      let sD = !1;
      const UD = () => {
        null !== JD && !sD && kD() && (sD = !0, JD())
      };
      null !== JD && setTimeout(UD, 0), DD.then((DD => {
        UD(), FD(DD)
      }))
    }
  },
  12295: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      importClientLoad: () => eD,
      loadWasmPlay: () => LD,
      loadWasmPlayAhead: () => SD,
      loadWasmPreviews: () => fD
    });
    var kD = FD(5913),
      sD = FD(2374),
      UD = FD(3034),
      xD = FD(6939),
      dD = FD(4987),
      uD = FD(6976),
      pD = FD(12303),
      zD = FD(5770),
      jD = FD(22);
    let tD = null;

    function eD() {
      return Promise.all([FD.e(107), FD.e(122), FD.e(305), FD.e(167), FD.e(185), FD.e(312), FD.e(285), FD.e(184), FD.e(310), FD.e(84)]).then((() => FD(43908)))
    }

    function yD() {
      return Promise.all([FD.e(103), FD.e(107), FD.e(122), FD.e(305), FD.e(284), FD.e(167), FD.e(185), FD.e(312), FD.e(285), FD.e(184), FD.e(106), FD.e(329), FD.e(308), FD.e(316), FD.e(310), FD.e(126), FD.e(345), FD.e(91)]).then((() => FD(43956)))
    }

    function hD() {
      Promise.all([FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(122), FD.e(343), FD.e(344), FD.e(121), FD.e(329), FD.e(313), FD.e(323), FD.e(126), FD.e(64)]).then((() => FD(44150))).catch((() => {}))
    }
    let rD = null,
      GD = !1;

    function BD() {
      FD.e(347).then((() => FD(44217))).then((DD => {
        DD.loadIconPack()
      }), (DD => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", DD)
      }))
    }

    function LD() {
      return xD.e.cancelDownloadForJoin(), (0, dD.d)(), (0, sD.d)(), (0, uD.c)(), (0, UD.l)(), rD = null, (0, zD.o)() && (0, UD.A)(BD), (0, zD.l)() && (GD || (GD = !0, jD.h.subscribe("gameJoined", (() => {
        rD = null
      })), jD.h.subscribe("gamePlayable", (() => {
        rD = performance.now()
      }))), FD.e(53).then((() => FD(44219))).then((DD => {
        let {
          startJsHeapCutReport: JD
        } = DD;
        JD(rD)
      })).catch((DD => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", DD)
      }))), hD(), eD().then((DD => {
        let {
          startJoinLoad: JD
        } = DD;
        JD()
      }), (() => {})), tD ??= yD().then((DD => ((0, pD.g)("phase_chunk"), DD.startWasmPlay(), (0, pD.g)("phase_start"), DD.followPageUiPack((DD => {
        kD.c.showGamePack(DD)
      })), DD)), (DD => {
        throw tD = null, DD
      })), tD
    }

    function SD() {
      return hD(), FD.e(159).then((() => FD(44226))).catch((() => {})), yD().then((() => {
        (0, pD.g)("phase_chunk")
      }))
    }

    function fD() {
      return yD().then((DD => {
        DD.startWasmPreviews(), DD.prefetchWasmPreviews()
      }))
    }
  },
  12306: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD,
      e: () => zD
    });
    var kD = FD(708),
      sD = FD(2522),
      UD = FD(5997),
      xD = FD(6474),
      dD = FD(2475);
    const uD = new WeakSet;

    function pD(DD) {
      return !0 !== DD.yD && !(0, dD.b)(DD.error)
    }

    function zD(DD) {
      const JD = DD.asError(),
        {
          debugResult: FD
        } = JD;
      if (uD.has(FD) || !pD(FD)) return;
      uD.add(FD), console.log("Failed to join lobby:", JD.message);
      const dD = "timedOut" === FD.gameServerUnreachable;
      (0, sD.reportClientError)("matchmake_failed", JD.message, dD ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : kD.g[JD.code]);
      const {
        error: zD
      } = FD;
      if (zD instanceof UD.n && "default" !== zD.packSource) {
        const DD = (0, xD.e)("js", "game" === zD.packSource ? "game" : "page", (0, xD.i)(zD));
        (0, sD.reportClientError)("texture_pack", zD, DD)
      }
    }
  },
  12317: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => tD,
      e: () => uD,
      g: () => pD,
      k: () => jD,
      m: () => eD
    });
    var kD = FD(708),
      sD = FD(1490),
      UD = FD(2514);
    const xD = 5e3;

    function dD(DD) {
      return DD.code !== kD.g.REQUEST_TO_MATCHMAKING || !0 === DD.debugResult.yD ? null : void 0 !== DD.debugResult.error ? (0, UD.f)(DD.debugResult.error) ? "unreachable" : null : DD.message === kD.i || DD.message === kD.f ? "noServer" : null
    }

    function uD(DD, JD) {
      return sD.d.errorWithCode(DD, kD.g.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== JD && Number.isFinite(JD) ? {
          retryAfterMs: JD
        } : {}
      })
    }

    function pD(DD) {
      return sD.d.errorWithCode(String(DD), kD.g.REQUEST_TO_MATCHMAKING, {
        error: DD,
        severity: "medium"
      })
    }
    const zD = new WeakSet;

    function jD(DD) {
      zD.add(DD)
    }
    class tD {
      constructor(DD, JD) {
        this.joinSignal = DD, this.onWaiting = JD, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, zD.has(DD) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const FD = function(DD, JD) {
            let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const kD = Math.min(Math.max(DD * 2 ** JD, 2e3), 15e3);
            return Math.round(kD * (.75 + .5 * FD()))
          }(DD, null === JD ? this.restartWaits : this.transientWaits),
          kD = performance.now();
        let sD;
        return null === JD ? (this.deadline ??= kD + 18e4, sD = this.deadline) : (this.transientDeadline ??= JD + 6e4, sD = this.transientDeadline), kD + FD > sD ? "over" : (null === JD ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(DD, JD) {
            if (JD.aborted) return Promise.resolve(!1);
            return new Promise((FD => {
              const kD = () => {
                  clearTimeout(sD), FD(!1)
                },
                sD = setTimeout((() => {
                  JD.removeEventListener("abort", kD), FD(!0)
                }), DD);
              JD.addEventListener("abort", kD, {
                once: !0
              })
            }))
          }(FD, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function eD(DD, JD, FD) {
      let kD = DD,
        UD = !1;
      for (;;) {
        var uD;
        if (!kD.result.isError()) return FD.placed(), kD;
        const DD = kD.result.asError(),
          {
            retryAfterMs: pD,
            ...zD
          } = DD.debugResult,
          jD = void 0 === pD ? dD(DD) : null;
        if (void 0 === pD && null === jD) return kD;
        const tD = await FD.waitToAskAgain(null !== pD && void 0 !== pD ? pD : xD, null === jD ? null : null !== (uD = kD.askedAt) && void 0 !== uD ? uD : kD.at);
        if ("left" === tD) return null;
        if ("over" === tD) {
          if (null !== jD && !UD) return kD;
          return {
            result: sD.d.errorWithCode(DD.message, DD.code, {
              ...zD,
              serverWaitEnded: !0
            }),
            at: kD.at,
            askedAt: kD.askedAt
          }
        }
        UD ||= null !== jD, kD = await JD("unreachable" === jD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);