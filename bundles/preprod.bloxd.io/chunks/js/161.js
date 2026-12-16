export const id = 161;
export const ids = [161, 162];
export const modules = {
  8059: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      g: () => mI
    });
    var pI = iI(1574),
      rI = iI(2066);
    async function mI(II, JI) {
      try {
        return await rI.e.getGame(II, JI, !0)
      } catch (iI) {
        if ((0, rI.i)(iI)) throw iI;
        return console.error("Failed to get game, asking again", iI), await rI.e.getGame(II, JI, !0)
      }
    }
    async function EI(II) {
      const JI = await fetch(`${pI.clientSideServerUrls.s3Url}/${II}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === JI.status || 403 === JI.status) return null;
      if (!JI.ok) throw new Error(`Failed to download the texture pack (${JI.status})`);
      return await JI.json()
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
  },
  44609: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      gamePackSource: () => rI
    });
    var pI = iI(8059);

    function rI(II) {
      return {
        packKey: async JI => (await (0, pI.g)(II, JI)).customTexturePackKey,
        fetchPack: pI.d
      }
    }
  },
  57142: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      fetchGuestContext: () => PI,
      guestJoinTarget: () => ZI,
      guestJoinWithPack: () => LI,
      guestPackForGame: () => DI,
      invalidateGuestTrafficCode: () => hI
    });
    var pI = iI(1604),
      rI = iI(1574),
      mI = iI(2066),
      EI = iI(114),
      gI = iI(42192),
      wI = iI(12673),
      MI = iI(1488),
      uI = iI(41864),
      xI = iI(44609),
      kI = iI(44356);

    function eI() {
      if (EI.featureFlags.useTurnstile) throw new uI.TurnstilePageError
    }

    function PI() {
      return (0, MI.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((II => (console.warn("the guest context didn't load", II), null)))
    }
    async function DI(II, JI, iI, pI) {
      try {
        const rI = await iI;
        if (null === rI) return void console.warn(`the texture pack step for ${II} has no guest context: the pack in play stays`);
        await JI.packForGame(II, (0, xI.gamePackSource)(rI), pI)
      } catch (rI) {
        console.warn(`the texture pack step for ${II} failed: the pack in play stays`, rI)
      }
    }
    async function LI(II, JI, iI, pI) {
      eI();
      const rI = PI();
      return await iI(((JI, iI) => DI(II, JI, rI, iI))), ZI(II, JI, pI(), await rI)
    }
    let XI = null,
      HI = null;
    async function qI() {
      if ((null === XI || XI.hasExpired()) && (HI ??= (0, MI.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((II => {
          XI = II
        })).finally((() => {
          HI = null
        })), await HI), null === XI) throw new Error("no guest context to post as");
      return XI.getMetricsCookies()
    }
    async function hI() {
      var II;
      await (null === (II = XI) || void 0 === II ? void 0 : II.invalidateTrafficCode())
    }
    async function ZI(II, JI, iI) {
      let EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      eI();
      const uI = null !== EI && void 0 !== EI ? EI : await (0, MI.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (XI = uI, uI.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const xI = await async function(II, JI, iI) {
        const rI = async rI => {
          const EI = performance.now();
          let MI;
          try {
            const EI = await mI.e.matchmakePlayer(II, JI, iI, (0, gI.b)(), rI);
            MI = "gameServerHost" in EI ? pI.c.value(EI) : (0, wI.f)(EI.failReason)
          } catch (xI) {
            MI = (0, wI.i)(xI)
          }
          return {
            result: MI,
            at: performance.now(),
            askedAt: EI
          }
        }, EI = new wI.b((new AbortController).signal, (() => {})), MI = await (0, wI.m)(await rI(!1), rI, EI);
        if (!MI.result.isError()) return MI.result.getValue();
        const uI = MI.result.asError(),
          {
            error: xI
          } = uI.debugResult;
        if (xI instanceof Error) throw xI;
        if (void 0 !== xI) throw new Error(uI.message);
        throw new Error(`matchmaking refused: ${uI.message}`)
      }(uI, JI, II), PI = performance.now(), DI = rI.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(xI.gameServerHost);
      if (DI.isError()) throw new Error(`no socket URL for ${xI.gameServerHost}: ${DI.asError().message}`);
      const LI = {
        endpoint: DI.getValue(),
        gameNameWithVariation: xI.gameNameWithVariation,
        lobbyName: xI.lobbyName
      };
      return {
        target: {
          ...await (0, kI.f)(uI, LI, iI, !1),
          postCookies: qI
        },
        matchedAt: PI,
        freshMs: kI.e
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);