export const id = 158;
export const ids = [158, 159];
export const modules = {
  7748: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      d: () => UD
    });
    var kD = FD(1455),
      sD = FD(1927);
    async function UD(DD, JD) {
      try {
        return await sD.b.getGame(DD, JD, !0)
      } catch (FD) {
        if ((0, sD.e)(FD)) throw FD;
        return console.error("Failed to get game, asking again", FD), await sD.b.getGame(DD, JD, !0)
      }
    }
    async function xD(DD) {
      const JD = await fetch(`${kD.clientSideServerUrls.s3Url}/${DD}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === JD.status || 403 === JD.status) return null;
      if (!JD.ok) throw new Error(`Failed to download the texture pack (${JD.status})`);
      return await JD.json()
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
  },
  44226: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      gamePackSource: () => sD
    });
    var kD = FD(7748);

    function sD(DD) {
      return {
        packKey: async JD => (await (0, kD.d)(DD, JD)).customTexturePackKey,
        fetchPack: kD.b
      }
    }
  },
  56451: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      fetchGuestContext: () => yD,
      guestJoinTarget: () => fD,
      guestJoinWithPack: () => rD,
      guestPackForGame: () => hD,
      invalidateGuestTrafficCode: () => SD
    });
    var kD = FD(1490),
      sD = FD(1455),
      UD = FD(1927),
      xD = FD(105),
      dD = FD(41842),
      uD = FD(12317),
      pD = FD(1393),
      zD = FD(41482),
      jD = FD(44226),
      tD = FD(43975);

    function eD() {
      if (xD.featureFlags.useTurnstile) throw new zD.TurnstilePageError
    }

    function yD() {
      return (0, pD.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((DD => (console.warn("the guest context didn't load", DD), null)))
    }
    async function hD(DD, JD, FD, kD) {
      try {
        const sD = await FD;
        if (null === sD) return void console.warn(`the texture pack step for ${DD} has no guest context: the pack in play stays`);
        await JD.packForGame(DD, (0, jD.gamePackSource)(sD), kD)
      } catch (sD) {
        console.warn(`the texture pack step for ${DD} failed: the pack in play stays`, sD)
      }
    }
    async function rD(DD, JD, FD, kD) {
      eD();
      const sD = yD();
      return await FD(((JD, FD) => hD(DD, JD, sD, FD))), fD(DD, JD, kD(), await sD)
    }
    let GD = null,
      BD = null;
    async function LD() {
      if ((null === GD || GD.hasExpired()) && (BD ??= (0, pD.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((DD => {
          GD = DD
        })).finally((() => {
          BD = null
        })), await BD), null === GD) throw new Error("no guest context to post as");
      return GD.getMetricsCookies()
    }
    async function SD() {
      var DD;
      await (null === (DD = GD) || void 0 === DD ? void 0 : DD.invalidateTrafficCode())
    }
    async function fD(DD, JD, FD) {
      let xD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      eD();
      const zD = null !== xD && void 0 !== xD ? xD : await (0, pD.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (GD = zD, zD.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const jD = await async function(DD, JD, FD) {
        const sD = async sD => {
          const xD = performance.now();
          let pD;
          try {
            const xD = await UD.b.matchmakePlayer(DD, JD, FD, (0, dD.c)(), sD);
            pD = "gameServerHost" in xD ? kD.d.value(xD) : (0, uD.e)(xD.failReason)
          } catch (jD) {
            pD = (0, uD.g)(jD)
          }
          return {
            result: pD,
            at: performance.now(),
            askedAt: xD
          }
        }, xD = new uD.c((new AbortController).signal, (() => {})), pD = await (0, uD.m)(await sD(!1), sD, xD);
        if (!pD.result.isError()) return pD.result.getValue();
        const zD = pD.result.asError(),
          {
            error: jD
          } = zD.debugResult;
        if (jD instanceof Error) throw jD;
        if (void 0 !== jD) throw new Error(zD.message);
        throw new Error(`matchmaking refused: ${zD.message}`)
      }(zD, JD, DD), yD = performance.now(), hD = sD.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(jD.gameServerHost);
      if (hD.isError()) throw new Error(`no socket URL for ${jD.gameServerHost}: ${hD.asError().message}`);
      const rD = {
        endpoint: hD.getValue(),
        gameNameWithVariation: jD.gameNameWithVariation,
        lobbyName: jD.lobbyName
      };
      return {
        target: {
          ...await (0, tD.g)(zD, rD, FD, !1),
          postCookies: LD
        },
        matchedAt: yD,
        freshMs: tD.d
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);