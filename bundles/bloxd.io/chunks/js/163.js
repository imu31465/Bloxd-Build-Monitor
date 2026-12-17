export const id = 163;
export const ids = [163, 164];
export const modules = {
  8198: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      d: () => OU
    });
    var nU = eU(1538),
      FU = eU(2020);
    async function OU(UU, jU) {
      try {
        return await FU.e.getGame(UU, jU, !0)
      } catch (eU) {
        if ((0, FU.f)(eU)) throw eU;
        return console.error("Failed to get game, asking again", eU), await FU.e.getGame(UU, jU, !0)
      }
    }
    async function pU(UU) {
      const jU = await fetch(`${nU.clientSideServerUrls.s3Url}/${UU}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === jU.status || 403 === jU.status) return null;
      if (!jU.ok) throw new Error(`Failed to download the texture pack (${jU.status})`);
      return await jU.json()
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
  },
  44522: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      gamePackSource: () => FU
    });
    var nU = eU(8198);

    function FU(UU) {
      return {
        packKey: async jU => (await (0, nU.d)(UU, jU)).customTexturePackKey,
        fetchPack: nU.b
      }
    }
  },
  56711: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      fetchGuestContext: () => JU,
      guestJoinTarget: () => DU,
      guestJoinWithPack: () => aU,
      guestPackForGame: () => WU,
      invalidateGuestTrafficCode: () => HU
    });
    var nU = eU(1580),
      FU = eU(1538),
      OU = eU(2020),
      pU = eU(113),
      KU = eU(42191),
      TU = eU(13228),
      wU = eU(1475),
      qU = eU(41900),
      uU = eU(44522),
      AU = eU(44287);

    function lU() {
      if (pU.featureFlags.useTurnstile) throw new qU.TurnstilePageError
    }

    function JU() {
      return (0, wU.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((UU => (console.warn("the guest context didn't load", UU), null)))
    }
    async function WU(UU, jU, eU, nU) {
      try {
        const FU = await eU;
        if (null === FU) return void console.warn(`the texture pack step for ${UU} has no guest context: the pack in play stays`);
        await jU.packForGame(UU, (0, uU.gamePackSource)(FU), nU)
      } catch (FU) {
        console.warn(`the texture pack step for ${UU} failed: the pack in play stays`, FU)
      }
    }
    async function aU(UU, jU, eU, nU) {
      lU();
      const FU = JU();
      return await eU(((jU, eU) => WU(UU, jU, FU, eU))), DU(UU, jU, nU(), await FU)
    }
    let zU = null,
      fU = null;
    async function tU() {
      if ((null === zU || zU.hasExpired()) && (fU ??= (0, wU.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((UU => {
          zU = UU
        })).finally((() => {
          fU = null
        })), await fU), null === zU) throw new Error("no guest context to post as");
      return zU.getMetricsCookies()
    }
    async function HU() {
      var UU;
      await (null === (UU = zU) || void 0 === UU ? void 0 : UU.invalidateTrafficCode())
    }
    async function DU(UU, jU, eU) {
      let pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      lU();
      const qU = null !== pU && void 0 !== pU ? pU : await (0, wU.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (zU = qU, qU.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const uU = await async function(UU, jU, eU) {
        const FU = async FU => {
          const pU = performance.now();
          let wU;
          try {
            const pU = await OU.e.matchmakePlayer(UU, jU, eU, (0, KU.b)(), FU);
            wU = "gameServerHost" in pU ? nU.e.value(pU) : (0, TU.h)(pU.failReason)
          } catch (uU) {
            wU = (0, TU.j)(uU)
          }
          return {
            result: wU,
            at: performance.now(),
            askedAt: pU
          }
        }, pU = new TU.e((new AbortController).signal, (() => {})), wU = await (0, TU.p)(await FU(!1), FU, pU);
        if (!wU.result.isError()) return wU.result.getValue();
        const qU = wU.result.asError(),
          {
            error: uU
          } = qU.debugResult;
        if (uU instanceof Error) throw uU;
        if (void 0 !== uU) throw new Error(qU.message);
        throw new Error(`matchmaking refused: ${qU.message}`)
      }(qU, jU, UU), JU = performance.now(), WU = FU.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(uU.gameServerHost);
      if (WU.isError()) throw new Error(`no socket URL for ${uU.gameServerHost}: ${WU.asError().message}`);
      const aU = {
        endpoint: WU.getValue(),
        gameNameWithVariation: uU.gameNameWithVariation,
        lobbyName: uU.lobbyName
      };
      return {
        target: {
          ...await (0, AU.g)(qU, aU, eU, !1),
          postCookies: tU
        },
        matchedAt: JU,
        freshMs: AU.c
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);