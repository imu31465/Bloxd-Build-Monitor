export const id = 230;
export const ids = [229, 230];
export const modules = {
  13213: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      f: () => KU
    });
    var nU = eU(926),
      FU = eU(2311);
    class OU {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(UU) || this.marks.set(UU, jU)
      }
      markAnswer(UU, jU) {
        this.mark("ahead" === UU ? "phase_ahead_answered" : "phase_own_answered", jU.at);
        const eU = "ahead" === UU ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === jU.askedAt || this.asks.has(eU) || this.asks.set(eU, {
          sentAtMs: jU.askedAt,
          readAtMs: jU.at
        })
      }
      arrivals() {
        return nU.N.flatMap((UU => {
          const jU = this.asks.get(UU),
            eU = void 0 === jU ? void 0 : (0, FU.f)(jU.sentAtMs, jU.readAtMs);
          return void 0 === eU ? [] : [
            [UU, eU]
          ]
        }))
      }
      marked() {
        return nU.N.flatMap((UU => {
          var jU;
          const eU = null !== (jU = this.marks.get(UU)) && void 0 !== jU ? jU : pU.marks.get(UU);
          return void 0 === eU ? [] : [
            [UU, eU]
          ]
        }))
      }
    }
    const pU = new OU;

    function KU(UU) {
      pU.mark(UU)
    }
  },
  13225: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU,
      g: () => OU,
      i: () => KU,
      j: () => pU,
      k: () => TU
    });
    let nU = null,
      FU = 0;

    function OU(UU, jU) {
      return `${jU}\n${null!==UU&&void 0!==UU?UU:""}`
    }

    function pU(UU) {
      null === UU && FU++, nU = UU
    }

    function KU() {
      return FU
    }

    function TU(UU) {
      const jU = nU;
      return nU = null, null !== jU && jU.key === UU ? jU.settled : null
    }

    function wU(UU, jU, eU, nU) {
      let FU = !1;
      const OU = () => {
        null !== jU && !FU && nU() && (FU = !0, jU())
      };
      null !== jU && setTimeout(OU, 0), UU.then((UU => {
        OU(), eU(UU)
      }))
    }
  },
  13211: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      importClientLoad: () => lU,
      loadWasmPlay: () => tU,
      loadWasmPlayAhead: () => HU,
      loadWasmPreviews: () => DU
    });
    var nU = eU(6252),
      FU = eU(3332),
      OU = eU(3094),
      pU = eU(7363),
      KU = eU(5281),
      TU = eU(7406),
      wU = eU(13213),
      qU = eU(6075),
      uU = eU(22);
    let AU = null;

    function lU() {
      return Promise.all([eU.e(110), eU.e(125), eU.e(315), eU.e(200), eU.e(172), eU.e(295), eU.e(322), eU.e(199), eU.e(321), eU.e(86)]).then((() => eU(44210)))
    }

    function JU() {
      return Promise.all([eU.e(106), eU.e(110), eU.e(125), eU.e(315), eU.e(200), eU.e(172), eU.e(295), eU.e(322), eU.e(294), eU.e(199), eU.e(109), eU.e(337), eU.e(318), eU.e(352), eU.e(325), eU.e(321), eU.e(129), eU.e(353), eU.e(93)]).then((() => eU(44262)))
    }

    function WU() {
      Promise.all([eU.e(104), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(125), eU.e(350), eU.e(351), eU.e(115), eU.e(337), eU.e(323), eU.e(314), eU.e(129), eU.e(66)]).then((() => eU(44461))).catch((() => {}))
    }
    let aU = null,
      zU = !1;

    function fU() {
      eU.e(355).then((() => eU(44514))).then((UU => {
        UU.loadIconPack()
      }), (UU => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", UU)
      }))
    }

    function tU() {
      return pU.b.cancelDownloadForJoin(), (0, KU.e)(), (0, FU.g)(), (0, TU.e)(), (0, OU.h)(), aU = null, (0, qU.k)() && (0, OU.t)(fU), (0, qU.i)() && (zU || (zU = !0, uU.m.subscribe("gameJoined", (() => {
        aU = null
      })), uU.m.subscribe("gamePlayable", (() => {
        aU = performance.now()
      }))), eU.e(55).then((() => eU(44520))).then((UU => {
        let {
          startJsHeapCutReport: jU
        } = UU;
        jU(aU)
      })).catch((UU => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", UU)
      }))), WU(), lU().then((UU => {
        let {
          startJoinLoad: jU
        } = UU;
        jU()
      }), (() => {})), AU ??= JU().then((UU => ((0, wU.f)("phase_chunk"), UU.startWasmPlay(), (0, wU.f)("phase_start"), UU.followPageUiPack((UU => {
        nU.e.showGamePack(UU)
      })), UU)), (UU => {
        throw AU = null, UU
      })), AU
    }

    function HU() {
      return WU(), eU.e(164).then((() => eU(44522))).catch((() => {})), JU().then((() => {
        (0, wU.f)("phase_chunk")
      }))
    }

    function DU() {
      return JU().then((UU => {
        UU.startWasmPreviews(), UU.prefetchWasmPreviews()
      }))
    }
  },
  13221: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU,
      d: () => qU
    });
    var nU = eU(769),
      FU = eU(2471),
      OU = eU(6368),
      pU = eU(6856),
      KU = eU(2418);
    const TU = new WeakSet;

    function wU(UU) {
      return !0 !== UU.ZU && !(0, KU.c)(UU.error)
    }

    function qU(UU) {
      const jU = UU.asError(),
        {
          debugResult: eU
        } = jU;
      if (TU.has(eU) || !wU(eU)) return;
      TU.add(eU), console.log("Failed to join lobby:", jU.message);
      const KU = "timedOut" === eU.gameServerUnreachable;
      (0, FU.reportClientError)("matchmake_failed", jU.message, KU ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : nU.n[jU.code]);
      const {
        error: qU
      } = eU;
      if (qU instanceof OU.p && "default" !== qU.packSource) {
        const UU = (0, pU.f)("js", "game" === qU.packSource ? "game" : "page", (0, pU.i)(qU));
        (0, FU.reportClientError)("texture_pack", qU, UU)
      }
    }
  },
  13228: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => AU,
      h: () => TU,
      j: () => wU,
      m: () => uU,
      p: () => lU
    });
    var nU = eU(769),
      FU = eU(1580),
      OU = eU(2466);
    const pU = 5e3;

    function KU(UU) {
      return UU.code !== nU.n.REQUEST_TO_MATCHMAKING || !0 === UU.debugResult.ZU ? null : void 0 !== UU.debugResult.error ? (0, OU.c)(UU.debugResult.error) ? "unreachable" : null : UU.message === nU.q || UU.message === nU.k ? "noServer" : null
    }

    function TU(UU, jU) {
      return FU.e.errorWithCode(UU, nU.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== jU && Number.isFinite(jU) ? {
          retryAfterMs: jU
        } : {}
      })
    }

    function wU(UU) {
      return FU.e.errorWithCode(String(UU), nU.n.REQUEST_TO_MATCHMAKING, {
        error: UU,
        severity: "medium"
      })
    }
    const qU = new WeakSet;

    function uU(UU) {
      qU.add(UU)
    }
    class AU {
      constructor(UU, jU) {
        this.joinSignal = UU, this.onWaiting = jU, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, qU.has(UU) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const eU = function(UU, jU) {
            let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const nU = Math.min(Math.max(UU * 2 ** jU, 2e3), 15e3);
            return Math.round(nU * (.75 + .5 * eU()))
          }(UU, null === jU ? this.restartWaits : this.transientWaits),
          nU = performance.now();
        let FU;
        return null === jU ? (this.deadline ??= nU + 18e4, FU = this.deadline) : (this.transientDeadline ??= jU + 6e4, FU = this.transientDeadline), nU + eU > FU ? "over" : (null === jU ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(UU, jU) {
            if (jU.aborted) return Promise.resolve(!1);
            return new Promise((eU => {
              const nU = () => {
                  clearTimeout(FU), eU(!1)
                },
                FU = setTimeout((() => {
                  jU.removeEventListener("abort", nU), eU(!0)
                }), UU);
              jU.addEventListener("abort", nU, {
                once: !0
              })
            }))
          }(eU, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function lU(UU, jU, eU) {
      let nU = UU,
        OU = !1;
      for (;;) {
        var TU;
        if (!nU.result.isError()) return eU.placed(), nU;
        const UU = nU.result.asError(),
          {
            retryAfterMs: wU,
            ...qU
          } = UU.debugResult,
          uU = void 0 === wU ? KU(UU) : null;
        if (void 0 === wU && null === uU) return nU;
        const AU = await eU.waitToAskAgain(null !== wU && void 0 !== wU ? wU : pU, null === uU ? null : null !== (TU = nU.askedAt) && void 0 !== TU ? TU : nU.at);
        if ("left" === AU) return null;
        if ("over" === AU) {
          if (null !== uU && !OU) return nU;
          return {
            result: FU.e.errorWithCode(UU.message, UU.code, {
              ...qU,
              serverWaitEnded: !0
            }),
            at: nU.at,
            askedAt: nU.askedAt
          }
        }
        OU ||= null !== uU, nU = await jU("unreachable" === uU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);