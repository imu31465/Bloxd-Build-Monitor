export const id = 134;
export const ids = [134, 135];
export const modules = {
  6609: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      f: () => gU
    });
    var tU = FU(1437),
      aU = FU(1849);
    async function gU(UU, uU) {
      try {
        return await aU.e.getGame(UU, uU, !0)
      } catch (FU) {
        if ((0, aU.g)(FU)) throw FU;
        return console.error("Failed to get game, asking again", FU), await aU.e.getGame(UU, uU, !0)
      }
    }
    async function pU(UU) {
      const uU = await fetch(`${tU.clientSideServerUrls.s3Url}/${UU}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === uU.status || 403 === uU.status) return null;
      if (!uU.ok) throw new Error(`Failed to download the texture pack (${uU.status})`);
      return await uU.json()
    }
  },
  11002: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU,
      d: () => NU,
      e: () => dU,
      h: () => oU,
      j: () => KU
    });
    var tU = FU(177),
      aU = FU(1492),
      gU = FU(2201);
    const pU = 5e3;

    function nU(UU) {
      return UU.code !== tU.i.REQUEST_TO_MATCHMAKING || !0 === UU.debugResult.oU ? null : void 0 !== UU.debugResult.error ? (0, gU.b)(UU.debugResult.error) ? "unreachable" : null : UU.message === tU.j ? "noServer" : null
    }

    function NU(UU, uU) {
      return aU.e.errorWithCode(UU, tU.i.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== uU && Number.isFinite(uU) ? {
          retryAfterMs: uU
        } : {}
      })
    }

    function dU(UU) {
      return aU.e.errorWithCode(String(UU), tU.i.REQUEST_TO_MATCHMAKING, {
        error: UU,
        severity: "medium"
      })
    }
    const AU = new WeakSet;

    function oU(UU) {
      AU.add(UU)
    }
    class WU {
      constructor(UU, uU) {
        this.joinSignal = UU, this.onWaiting = uU, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, AU.has(UU) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const FU = function(UU, uU) {
            let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const tU = Math.min(Math.max(UU * 2 ** uU, 2e3), 15e3);
            return Math.round(tU * (.75 + .5 * FU()))
          }(UU, null === uU ? this.restartWaits : this.transientWaits),
          tU = performance.now();
        let aU;
        return null === uU ? (this.deadline ??= tU + 18e4, aU = this.deadline) : (this.transientDeadline ??= uU + 6e4, aU = this.transientDeadline), tU + FU > aU ? "over" : (null === uU ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(UU, uU) {
            if (uU.aborted) return Promise.resolve(!1);
            return new Promise((FU => {
              const tU = () => {
                  clearTimeout(aU), FU(!1)
                },
                aU = setTimeout((() => {
                  uU.removeEventListener("abort", tU), FU(!0)
                }), UU);
              uU.addEventListener("abort", tU, {
                once: !0
              })
            }))
          }(FU, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function KU(UU, uU, FU) {
      let tU = UU,
        gU = !1;
      for (;;) {
        var NU;
        if (!tU.result.isError()) return FU.placed(), tU;
        const UU = tU.result.asError(),
          {
            retryAfterMs: dU,
            ...AU
          } = UU.debugResult,
          oU = void 0 === dU ? nU(UU) : null;
        if (void 0 === dU && null === oU) return tU;
        const WU = await FU.waitToAskAgain(null !== dU && void 0 !== dU ? dU : pU, null === oU ? null : null !== (NU = tU.askedAt) && void 0 !== NU ? NU : tU.at);
        if ("left" === WU) return null;
        if ("over" === WU) {
          if (null !== oU && !gU) return tU;
          return {
            result: aU.e.errorWithCode(UU.message, UU.code, {
              ...AU,
              serverWaitEnded: !0
            }),
            at: tU.at,
            askedAt: tU.askedAt
          }
        }
        gU ||= null !== oU, tU = await uU("unreachable" === oU)
      }
    }
  },
  44686: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      gamePackSource: () => aU
    });
    var tU = FU(6609);

    function aU(UU) {
      return {
        packKey: async uU => (await (0, tU.f)(UU, uU)).customTexturePackKey,
        fetchPack: tU.c
      }
    }
  },
  57649: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      fetchGuestContext: () => xU,
      guestJoinTarget: () => iU,
      guestJoinWithPack: () => eU,
      guestPackForGame: () => LU,
      invalidateGuestTrafficCode: () => vU
    });
    var tU = FU(1492),
      aU = FU(1437),
      gU = FU(1849),
      pU = FU(101),
      nU = FU(39786),
      NU = FU(11002),
      dU = FU(1345),
      AU = FU(39312),
      oU = FU(44686),
      WU = FU(44522);

    function KU() {
      if (pU.featureFlags.useTurnstile) throw new AU.TurnstilePageError
    }

    function xU() {
      return (0, dU.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((UU => (console.warn("the guest context didn't load", UU), null)))
    }
    async function LU(UU, uU, FU, tU) {
      try {
        const aU = await FU;
        if (null === aU) return void console.warn(`the texture pack step for ${UU} has no guest context: the pack in play stays`);
        await uU.packForGame(UU, (0, oU.gamePackSource)(aU), tU)
      } catch (aU) {
        console.warn(`the texture pack step for ${UU} failed: the pack in play stays`, aU)
      }
    }
    async function eU(UU, uU, FU, tU) {
      KU();
      const aU = xU();
      return await FU(((uU, FU) => LU(UU, uU, aU, FU))), iU(UU, uU, tU(), await aU)
    }
    let bU = null,
      qU = null;
    async function CU() {
      if ((null === bU || bU.hasExpired()) && (qU ??= (0, dU.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((UU => {
          bU = UU
        })).finally((() => {
          qU = null
        })), await qU), null === bU) throw new Error("no guest context to post as");
      return bU.getMetricsCookies()
    }
    async function vU() {
      var UU;
      await (null === (UU = bU) || void 0 === UU ? void 0 : UU.invalidateTrafficCode())
    }
    async function iU(UU, uU, FU) {
      let pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      KU();
      const AU = null !== pU && void 0 !== pU ? pU : await (0, dU.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (bU = AU, AU.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const oU = await async function(UU, uU, FU) {
        const aU = async aU => {
          const pU = performance.now();
          let dU;
          try {
            const pU = await gU.e.matchmakePlayer(UU, uU, FU, (0, nU.b)(), aU);
            dU = "gameServerHost" in pU ? tU.e.value(pU) : (0, NU.d)(pU.failReason)
          } catch (oU) {
            dU = (0, NU.e)(oU)
          }
          return {
            result: dU,
            at: performance.now(),
            askedAt: pU
          }
        }, pU = new NU.b((new AbortController).signal, (() => {})), dU = await (0, NU.j)(await aU(!1), aU, pU);
        if (!dU.result.isError()) return dU.result.getValue();
        const AU = dU.result.asError(),
          {
            error: oU
          } = AU.debugResult;
        if (oU instanceof Error) throw oU;
        if (void 0 !== oU) throw new Error(AU.message);
        throw new Error(`matchmaking refused: ${AU.message}`)
      }(AU, uU, UU), xU = performance.now(), LU = aU.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(oU.gameServerHost);
      if (LU.isError()) throw new Error(`no socket URL for ${oU.gameServerHost}: ${LU.asError().message}`);
      const eU = {
        endpoint: LU.getValue(),
        gameNameWithVariation: oU.gameNameWithVariation,
        lobbyName: oU.lobbyName
      };
      return {
        target: {
          ...await (0, WU.f)(AU, eU, FU, !1),
          postCookies: CU
        },
        matchedAt: xU,
        freshMs: WU.b
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);