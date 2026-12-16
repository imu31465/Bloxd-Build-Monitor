export const id = 224;
export const ids = [223, 224];
export const modules = {
  12656: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      h: () => gI
    });
    var pI = iI(946),
      rI = iI(2315);
    class mI {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(II) || this.marks.set(II, JI)
      }
      markAnswer(II, JI) {
        this.mark("ahead" === II ? "phase_ahead_answered" : "phase_own_answered", JI.at);
        const iI = "ahead" === II ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === JI.askedAt || this.asks.has(iI) || this.asks.set(iI, {
          sentAtMs: JI.askedAt,
          readAtMs: JI.at
        })
      }
      arrivals() {
        return pI.Y.flatMap((II => {
          const JI = this.asks.get(II),
            iI = void 0 === JI ? void 0 : (0, rI.e)(JI.sentAtMs, JI.readAtMs);
          return void 0 === iI ? [] : [
            [II, iI]
          ]
        }))
      }
      marked() {
        return pI.Y.flatMap((II => {
          var JI;
          const iI = null !== (JI = this.marks.get(II)) && void 0 !== JI ? JI : EI.marks.get(II);
          return void 0 === iI ? [] : [
            [II, iI]
          ]
        }))
      }
    }
    const EI = new mI;

    function gI(II) {
      EI.mark(II)
    }
  },
  12666: (II, JI, iI) => {
    iI.d(JI, {
      e: () => MI,
      f: () => mI,
      g: () => gI,
      h: () => EI,
      j: () => wI
    });
    let pI = null,
      rI = 0;

    function mI(II, JI) {
      return `${JI}\n${null!==II&&void 0!==II?II:""}`
    }

    function EI(II) {
      null === II && rI++, pI = II
    }

    function gI() {
      return rI
    }

    function wI(II) {
      const JI = pI;
      return pI = null, null !== JI && JI.key === II ? JI.settled : null
    }

    function MI(II, JI, iI, pI) {
      let rI = !1;
      const mI = () => {
        null !== JI && !rI && pI() && (rI = !0, JI())
      };
      null !== JI && setTimeout(mI, 0), II.then((II => {
        mI(), iI(II)
      }))
    }
  },
  12653: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      importClientLoad: () => eI,
      loadWasmPlay: () => qI,
      loadWasmPlayAhead: () => hI,
      loadWasmPreviews: () => ZI
    });
    var pI = iI(6171),
      rI = iI(3302),
      mI = iI(3053),
      EI = iI(7273),
      gI = iI(5288),
      wI = iI(7319),
      MI = iI(12656),
      uI = iI(6030),
      xI = iI(19);
    let kI = null;

    function eI() {
      return Promise.all([iI.e(110), iI.e(125), iI.e(310), iI.e(170), iI.e(190), iI.e(318), iI.e(291), iI.e(189), iI.e(316), iI.e(86)]).then((() => iI(44265)))
    }

    function PI() {
      return Promise.all([iI.e(106), iI.e(110), iI.e(125), iI.e(310), iI.e(290), iI.e(170), iI.e(190), iI.e(318), iI.e(291), iI.e(189), iI.e(109), iI.e(335), iI.e(313), iI.e(322), iI.e(316), iI.e(129), iI.e(351), iI.e(93)]).then((() => iI(44337)))
    }

    function DI() {
      Promise.all([iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(125), iI.e(349), iI.e(350), iI.e(114), iI.e(335), iI.e(319), iI.e(329), iI.e(129), iI.e(66)]).then((() => iI(44521))).catch((() => {}))
    }
    let LI = null,
      XI = !1;

    function HI() {
      iI.e(353).then((() => iI(44597))).then((II => {
        II.loadIconPack()
      }), (II => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", II)
      }))
    }

    function qI() {
      return EI.b.cancelDownloadForJoin(), (0, gI.b)(), (0, rI.h)(), (0, wI.e)(), (0, mI.j)(), LI = null, (0, uI.k)() && (0, mI.y)(HI), (0, uI.h)() && (XI || (XI = !0, xI.p.subscribe("gameJoined", (() => {
        LI = null
      })), xI.p.subscribe("gamePlayable", (() => {
        LI = performance.now()
      }))), iI.e(55).then((() => iI(44601))).then((II => {
        let {
          startJsHeapCutReport: JI
        } = II;
        JI(LI)
      })).catch((II => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", II)
      }))), DI(), eI().then((II => {
        let {
          startJoinLoad: JI
        } = II;
        JI()
      }), (() => {})), kI ??= PI().then((II => ((0, MI.h)("phase_chunk"), II.startWasmPlay(), (0, MI.h)("phase_start"), II.followPageUiPack((II => {
        pI.c.showGamePack(II)
      })), II)), (II => {
        throw kI = null, II
      })), kI
    }

    function hI() {
      return DI(), iI.e(162).then((() => iI(44609))).catch((() => {})), PI().then((() => {
        (0, MI.h)("phase_chunk")
      }))
    }

    function ZI() {
      return PI().then((II => {
        II.startWasmPreviews(), II.prefetchWasmPreviews()
      }))
    }
  },
  12658: (II, JI, iI) => {
    iI.d(JI, {
      b: () => MI,
      f: () => uI
    });
    var pI = iI(765),
      rI = iI(2462),
      mI = iI(6287),
      EI = iI(6760),
      gI = iI(2412);
    const wI = new WeakSet;

    function MI(II) {
      return !0 !== II.lJ && !(0, gI.c)(II.error)
    }

    function uI(II) {
      const JI = II.asError(),
        {
          debugResult: iI
        } = JI;
      if (wI.has(iI) || !MI(iI)) return;
      wI.add(iI), console.log("Failed to join lobby:", JI.message);
      const gI = "timedOut" === iI.gameServerUnreachable;
      (0, rI.reportClientError)("matchmake_failed", JI.message, gI ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : pI.n[JI.code]);
      const {
        error: uI
      } = iI;
      if (uI instanceof mI.m && "default" !== uI.packSource) {
        const II = (0, EI.e)("js", "game" === uI.packSource ? "game" : "page", (0, EI.g)(uI));
        (0, rI.reportClientError)("texture_pack", uI, II)
      }
    }
  },
  12673: (II, JI, iI) => {
    iI.d(JI, {
      b: () => kI,
      f: () => wI,
      i: () => MI,
      k: () => xI,
      m: () => eI
    });
    var pI = iI(765),
      rI = iI(1604),
      mI = iI(2460);
    const EI = 5e3;

    function gI(II) {
      return II.code !== pI.n.REQUEST_TO_MATCHMAKING || !0 === II.debugResult.lJ ? null : void 0 !== II.debugResult.error ? (0, mI.f)(II.debugResult.error) ? "unreachable" : null : II.message === pI.p || II.message === pI.j ? "noServer" : null
    }

    function wI(II, JI) {
      return rI.c.errorWithCode(II, pI.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== JI && Number.isFinite(JI) ? {
          retryAfterMs: JI
        } : {}
      })
    }

    function MI(II) {
      return rI.c.errorWithCode(String(II), pI.n.REQUEST_TO_MATCHMAKING, {
        error: II,
        severity: "medium"
      })
    }
    const uI = new WeakSet;

    function xI(II) {
      uI.add(II)
    }
    class kI {
      constructor(II, JI) {
        this.joinSignal = II, this.onWaiting = JI, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, uI.has(II) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const iI = function(II, JI) {
            let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const pI = Math.min(Math.max(II * 2 ** JI, 2e3), 15e3);
            return Math.round(pI * (.75 + .5 * iI()))
          }(II, null === JI ? this.restartWaits : this.transientWaits),
          pI = performance.now();
        let rI;
        return null === JI ? (this.deadline ??= pI + 18e4, rI = this.deadline) : (this.transientDeadline ??= JI + 6e4, rI = this.transientDeadline), pI + iI > rI ? "over" : (null === JI ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(II, JI) {
            if (JI.aborted) return Promise.resolve(!1);
            return new Promise((iI => {
              const pI = () => {
                  clearTimeout(rI), iI(!1)
                },
                rI = setTimeout((() => {
                  JI.removeEventListener("abort", pI), iI(!0)
                }), II);
              JI.addEventListener("abort", pI, {
                once: !0
              })
            }))
          }(iI, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function eI(II, JI, iI) {
      let pI = II,
        mI = !1;
      for (;;) {
        var wI;
        if (!pI.result.isError()) return iI.placed(), pI;
        const II = pI.result.asError(),
          {
            retryAfterMs: MI,
            ...uI
          } = II.debugResult,
          xI = void 0 === MI ? gI(II) : null;
        if (void 0 === MI && null === xI) return pI;
        const kI = await iI.waitToAskAgain(null !== MI && void 0 !== MI ? MI : EI, null === xI ? null : null !== (wI = pI.askedAt) && void 0 !== wI ? wI : pI.at);
        if ("left" === kI) return null;
        if ("over" === kI) {
          if (null !== xI && !mI) return pI;
          return {
            result: rI.c.errorWithCode(II.message, II.code, {
              ...uI,
              serverWaitEnded: !0
            }),
            at: pI.at,
            askedAt: pI.askedAt
          }
        }
        mI ||= null !== xI, pI = await JI("unreachable" === xI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);