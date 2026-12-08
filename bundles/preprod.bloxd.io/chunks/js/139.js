export const id = 139;
export const ids = [139, 140];
export const modules = {
  7066: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      g: () => sP
    });
    var AP = RP(1453),
      fP = RP(1843);
    async function sP(PP, JP) {
      try {
        return await fP.e.getGame(PP, JP, !0)
      } catch (RP) {
        if ((0, fP.f)(RP)) throw RP;
        return console.error("Failed to get game, asking again", RP), await fP.e.getGame(PP, JP, !0)
      }
    }
    async function SP(PP) {
      const JP = await fetch(`${AP.clientSideServerUrls.s3Url}/${PP}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === JP.status || 403 === JP.status) return null;
      if (!JP.ok) throw new Error(`Failed to download the texture pack (${JP.status})`);
      return await JP.json()
    }
  },
  11347: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP,
      c: () => lP,
      g: () => wP,
      j: () => gP,
      n: () => vP
    });
    var AP = RP(756),
      fP = RP(1481),
      sP = RP(2211);
    const SP = 5e3;

    function GP(PP) {
      return PP.code !== AP.p.REQUEST_TO_MATCHMAKING || !0 === PP.debugResult.NR ? null : void 0 !== PP.debugResult.error ? (0, sP.f)(PP.debugResult.error) ? "unreachable" : null : PP.message === AP.t || PP.message === AP.n ? "noServer" : null
    }

    function lP(PP, JP) {
      return fP.e.errorWithCode(PP, AP.p.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== JP && Number.isFinite(JP) ? {
          retryAfterMs: JP
        } : {}
      })
    }

    function wP(PP) {
      return fP.e.errorWithCode(String(PP), AP.p.REQUEST_TO_MATCHMAKING, {
        error: PP,
        severity: "medium"
      })
    }
    const IP = new WeakSet;

    function gP(PP) {
      IP.add(PP)
    }
    class jP {
      constructor(PP, JP) {
        this.joinSignal = PP, this.onWaiting = JP, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, IP.has(PP) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const RP = function(PP, JP) {
            let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const AP = Math.min(Math.max(PP * 2 ** JP, 2e3), 15e3);
            return Math.round(AP * (.75 + .5 * RP()))
          }(PP, null === JP ? this.restartWaits : this.transientWaits),
          AP = performance.now();
        let fP;
        return null === JP ? (this.deadline ??= AP + 18e4, fP = this.deadline) : (this.transientDeadline ??= JP + 6e4, fP = this.transientDeadline), AP + RP > fP ? "over" : (null === JP ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(PP, JP) {
            if (JP.aborted) return Promise.resolve(!1);
            return new Promise((RP => {
              const AP = () => {
                  clearTimeout(fP), RP(!1)
                },
                fP = setTimeout((() => {
                  JP.removeEventListener("abort", AP), RP(!0)
                }), PP);
              JP.addEventListener("abort", AP, {
                once: !0
              })
            }))
          }(RP, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function vP(PP, JP, RP) {
      let AP = PP,
        sP = !1;
      for (;;) {
        var lP;
        if (!AP.result.isError()) return RP.placed(), AP;
        const PP = AP.result.asError(),
          {
            retryAfterMs: wP,
            ...IP
          } = PP.debugResult,
          gP = void 0 === wP ? GP(PP) : null;
        if (void 0 === wP && null === gP) return AP;
        const jP = await RP.waitToAskAgain(null !== wP && void 0 !== wP ? wP : SP, null === gP ? null : null !== (lP = AP.askedAt) && void 0 !== lP ? lP : AP.at);
        if ("left" === jP) return null;
        if ("over" === jP) {
          if (null !== gP && !sP) return AP;
          return {
            result: fP.e.errorWithCode(PP.message, PP.code, {
              ...IP,
              serverWaitEnded: !0
            }),
            at: AP.at,
            askedAt: AP.askedAt
          }
        }
        sP ||= null !== gP, AP = await JP("unreachable" === gP)
      }
    }
  },
  45425: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      gamePackSource: () => fP
    });
    var AP = RP(7066);

    function fP(PP) {
      return {
        packKey: async JP => (await (0, AP.g)(PP, JP)).customTexturePackKey,
        fetchPack: AP.c
      }
    }
  },
  58610: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      fetchGuestContext: () => yP,
      guestJoinTarget: () => nP,
      guestJoinWithPack: () => pP,
      guestPackForGame: () => zP,
      invalidateGuestTrafficCode: () => ZP
    });
    var AP = RP(1481),
      fP = RP(1453),
      sP = RP(1843),
      SP = RP(115),
      GP = RP(40169),
      lP = RP(11347),
      wP = RP(1364),
      IP = RP(39731),
      gP = RP(45425),
      jP = RP(45237);

    function vP() {
      if (SP.featureFlags.useTurnstile) throw new IP.TurnstilePageError
    }

    function yP() {
      return (0, wP.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((PP => (console.warn("the guest context didn't load", PP), null)))
    }
    async function zP(PP, JP, RP, AP) {
      try {
        const fP = await RP;
        if (null === fP) return void console.warn(`the texture pack step for ${PP} has no guest context: the pack in play stays`);
        await JP.packForGame(PP, (0, gP.gamePackSource)(fP), AP)
      } catch (fP) {
        console.warn(`the texture pack step for ${PP} failed: the pack in play stays`, fP)
      }
    }
    async function pP(PP, JP, RP, AP) {
      vP();
      const fP = yP();
      return await RP(((JP, RP) => zP(PP, JP, fP, RP))), nP(PP, JP, AP(), await fP)
    }
    let xP = null,
      LP = null;
    async function HP() {
      if ((null === xP || xP.hasExpired()) && (LP ??= (0, wP.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((PP => {
          xP = PP
        })).finally((() => {
          LP = null
        })), await LP), null === xP) throw new Error("no guest context to post as");
      return xP.getMetricsCookies()
    }
    async function ZP() {
      var PP;
      await (null === (PP = xP) || void 0 === PP ? void 0 : PP.invalidateTrafficCode())
    }
    async function nP(PP, JP, RP) {
      let SP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      vP();
      const IP = null !== SP && void 0 !== SP ? SP : await (0, wP.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (xP = IP, IP.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const gP = await async function(PP, JP, RP) {
        const fP = async fP => {
          const SP = performance.now();
          let wP;
          try {
            const SP = await sP.e.matchmakePlayer(PP, JP, RP, (0, GP.e)(), fP);
            wP = "gameServerHost" in SP ? AP.e.value(SP) : (0, lP.c)(SP.failReason)
          } catch (gP) {
            wP = (0, lP.g)(gP)
          }
          return {
            result: wP,
            at: performance.now(),
            askedAt: SP
          }
        }, SP = new lP.b((new AbortController).signal, (() => {})), wP = await (0, lP.n)(await fP(!1), fP, SP);
        if (!wP.result.isError()) return wP.result.getValue();
        const IP = wP.result.asError(),
          {
            error: gP
          } = IP.debugResult;
        if (gP instanceof Error) throw gP;
        if (void 0 !== gP) throw new Error(IP.message);
        throw new Error(`matchmaking refused: ${IP.message}`)
      }(IP, JP, PP), yP = performance.now(), zP = fP.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(gP.gameServerHost);
      if (zP.isError()) throw new Error(`no socket URL for ${gP.gameServerHost}: ${zP.asError().message}`);
      const pP = {
        endpoint: zP.getValue(),
        gameNameWithVariation: gP.gameNameWithVariation,
        lobbyName: gP.lobbyName
      };
      return {
        target: {
          ...await (0, jP.e)(IP, pP, RP, !1),
          postCookies: HP
        },
        matchedAt: yP,
        freshMs: jP.d
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);