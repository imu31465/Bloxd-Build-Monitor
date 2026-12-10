export const id = 139;
export const ids = [139, 140];
export const modules = {
  7408: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN,
      e: () => VN
    });
    var tN = eN(1448),
      ON = eN(1862);
    async function VN(NN, nN) {
      try {
        return await ON.d.getGame(NN, nN, !0)
      } catch (eN) {
        if ((0, ON.h)(eN)) throw eN;
        return console.error("Failed to get game, asking again", eN), await ON.d.getGame(NN, nN, !0)
      }
    }
    async function uN(NN) {
      const nN = await fetch(`${tN.clientSideServerUrls.s3Url}/${NN}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === nN.status || 403 === nN.status) return null;
      if (!nN.ok) throw new Error(`Failed to download the texture pack (${nN.status})`);
      return await nN.json()
    }
  },
  11833: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => dN,
      d: () => HN,
      f: () => FN,
      i: () => rN,
      l: () => LN
    });
    var tN = eN(730),
      ON = eN(1478),
      VN = eN(2190);
    const uN = 5e3;

    function KN(NN) {
      return NN.code !== tN.n.REQUEST_TO_MATCHMAKING || !0 === NN.debugResult.HV ? null : void 0 !== NN.debugResult.error ? (0, VN.h)(NN.debugResult.error) ? "unreachable" : null : NN.message === tN.q || NN.message === tN.k ? "noServer" : null
    }

    function HN(NN, nN) {
      return ON.c.errorWithCode(NN, tN.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== nN && Number.isFinite(nN) ? {
          retryAfterMs: nN
        } : {}
      })
    }

    function FN(NN) {
      return ON.c.errorWithCode(String(NN), tN.n.REQUEST_TO_MATCHMAKING, {
        error: NN,
        severity: "medium"
      })
    }
    const fN = new WeakSet;

    function rN(NN) {
      fN.add(NN)
    }
    class dN {
      constructor(NN, nN) {
        this.joinSignal = NN, this.onWaiting = nN, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, fN.has(NN) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const eN = function(NN, nN) {
            let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const tN = Math.min(Math.max(NN * 2 ** nN, 2e3), 15e3);
            return Math.round(tN * (.75 + .5 * eN()))
          }(NN, null === nN ? this.restartWaits : this.transientWaits),
          tN = performance.now();
        let ON;
        return null === nN ? (this.deadline ??= tN + 18e4, ON = this.deadline) : (this.transientDeadline ??= nN + 6e4, ON = this.transientDeadline), tN + eN > ON ? "over" : (null === nN ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(NN, nN) {
            if (nN.aborted) return Promise.resolve(!1);
            return new Promise((eN => {
              const tN = () => {
                  clearTimeout(ON), eN(!1)
                },
                ON = setTimeout((() => {
                  nN.removeEventListener("abort", tN), eN(!0)
                }), NN);
              nN.addEventListener("abort", tN, {
                once: !0
              })
            }))
          }(eN, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function LN(NN, nN, eN) {
      let tN = NN,
        VN = !1;
      for (;;) {
        var HN;
        if (!tN.result.isError()) return eN.placed(), tN;
        const NN = tN.result.asError(),
          {
            retryAfterMs: FN,
            ...fN
          } = NN.debugResult,
          rN = void 0 === FN ? KN(NN) : null;
        if (void 0 === FN && null === rN) return tN;
        const dN = await eN.waitToAskAgain(null !== FN && void 0 !== FN ? FN : uN, null === rN ? null : null !== (HN = tN.askedAt) && void 0 !== HN ? HN : tN.at);
        if ("left" === dN) return null;
        if ("over" === dN) {
          if (null !== rN && !VN) return tN;
          return {
            result: ON.c.errorWithCode(NN.message, NN.code, {
              ...fN,
              serverWaitEnded: !0
            }),
            at: tN.at,
            askedAt: tN.askedAt
          }
        }
        VN ||= null !== rN, tN = await nN("unreachable" === rN)
      }
    }
  },
  45617: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      gamePackSource: () => ON
    });
    var tN = eN(7408);

    function ON(NN) {
      return {
        packKey: async nN => (await (0, tN.e)(NN, nN)).customTexturePackKey,
        fetchPack: tN.d
      }
    }
  },
  58810: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      fetchGuestContext: () => BN,
      guestJoinTarget: () => gN,
      guestJoinWithPack: () => TN,
      guestPackForGame: () => jN,
      invalidateGuestTrafficCode: () => YN
    });
    var tN = eN(1478),
      ON = eN(1448),
      VN = eN(1862),
      uN = eN(125),
      KN = eN(40531),
      HN = eN(11833),
      FN = eN(1375),
      fN = eN(40010),
      rN = eN(45617),
      dN = eN(45451);

    function LN() {
      if (uN.featureFlags.useTurnstile) throw new fN.TurnstilePageError
    }

    function BN() {
      return (0, FN.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((NN => (console.warn("the guest context didn't load", NN), null)))
    }
    async function jN(NN, nN, eN, tN) {
      try {
        const ON = await eN;
        if (null === ON) return void console.warn(`the texture pack step for ${NN} has no guest context: the pack in play stays`);
        await nN.packForGame(NN, (0, rN.gamePackSource)(ON), tN)
      } catch (ON) {
        console.warn(`the texture pack step for ${NN} failed: the pack in play stays`, ON)
      }
    }
    async function TN(NN, nN, eN, tN) {
      LN();
      const ON = BN();
      return await eN(((nN, eN) => jN(NN, nN, ON, eN))), gN(NN, nN, tN(), await ON)
    }
    let hN = null,
      RN = null;
    async function XN() {
      if ((null === hN || hN.hasExpired()) && (RN ??= (0, FN.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((NN => {
          hN = NN
        })).finally((() => {
          RN = null
        })), await RN), null === hN) throw new Error("no guest context to post as");
      return hN.getMetricsCookies()
    }
    async function YN() {
      var NN;
      await (null === (NN = hN) || void 0 === NN ? void 0 : NN.invalidateTrafficCode())
    }
    async function gN(NN, nN, eN) {
      let uN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      LN();
      const fN = null !== uN && void 0 !== uN ? uN : await (0, FN.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (hN = fN, fN.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const rN = await async function(NN, nN, eN) {
        const ON = async ON => {
          const uN = performance.now();
          let FN;
          try {
            const uN = await VN.d.matchmakePlayer(NN, nN, eN, (0, KN.e)(), ON);
            FN = "gameServerHost" in uN ? tN.c.value(uN) : (0, HN.d)(uN.failReason)
          } catch (rN) {
            FN = (0, HN.f)(rN)
          }
          return {
            result: FN,
            at: performance.now(),
            askedAt: uN
          }
        }, uN = new HN.c((new AbortController).signal, (() => {})), FN = await (0, HN.l)(await ON(!1), ON, uN);
        if (!FN.result.isError()) return FN.result.getValue();
        const fN = FN.result.asError(),
          {
            error: rN
          } = fN.debugResult;
        if (rN instanceof Error) throw rN;
        if (void 0 !== rN) throw new Error(fN.message);
        throw new Error(`matchmaking refused: ${fN.message}`)
      }(fN, nN, NN), BN = performance.now(), jN = ON.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(rN.gameServerHost);
      if (jN.isError()) throw new Error(`no socket URL for ${rN.gameServerHost}: ${jN.asError().message}`);
      const TN = {
        endpoint: jN.getValue(),
        gameNameWithVariation: rN.gameNameWithVariation,
        lobbyName: rN.lobbyName
      };
      return {
        target: {
          ...await (0, dN.d)(fN, TN, eN, !1),
          postCookies: XN
        },
        matchedAt: BN,
        freshMs: dN.c
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);