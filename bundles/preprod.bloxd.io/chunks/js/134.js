export const id = 134;
export const ids = [134, 135];
export const modules = {
  6703: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      f: () => AF
    });
    var KF = IF(1400),
      sF = IF(1756);
    async function AF(FF, cF) {
      try {
        return await sF.d.getGame(FF, cF, !0)
      } catch (IF) {
        if ((0, sF.g)(IF)) throw IF;
        return console.error("Failed to get game, asking again", IF), await sF.d.getGame(FF, cF, !0)
      }
    }
    async function uF(FF) {
      const cF = await fetch(`${KF.clientSideServerUrls.s3Url}/${FF}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === cF.status || 403 === cF.status) return null;
      if (!cF.ok) throw new Error(`Failed to download the texture pack (${cF.status})`);
      return await cF.json()
    }
  },
  10986: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF,
      i: () => bF,
      m: () => oF,
      q: () => GF,
      u: () => QF
    });
    var KF = IF(727),
      sF = IF(1434),
      AF = IF(2063);
    const uF = 5e3;

    function iF(FF) {
      return FF.code !== KF.j.REQUEST_TO_MATCHMAKING || !0 === FF.debugResult.NF ? null : void 0 !== FF.debugResult.error ? (0, AF.b)(FF.debugResult.error) ? "unreachable" : null : FF.message === KF.k ? "noServer" : null
    }

    function bF(FF, cF) {
      return sF.b.errorWithCode(FF, KF.j.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== cF && Number.isFinite(cF) ? {
          retryAfterMs: cF
        } : {}
      })
    }

    function oF(FF) {
      return sF.b.errorWithCode(String(FF), KF.j.REQUEST_TO_MATCHMAKING, {
        error: FF,
        severity: "medium"
      })
    }
    const rF = new WeakSet;

    function GF(FF) {
      rF.add(FF)
    }
    class kF {
      constructor(FF, cF) {
        this.joinSignal = FF, this.onWaiting = cF, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, rF.has(FF) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const IF = function(FF, cF) {
            let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const KF = Math.min(Math.max(FF * 2 ** cF, 2e3), 15e3);
            return Math.round(KF * (.75 + .5 * IF()))
          }(FF, null === cF ? this.restartWaits : this.transientWaits),
          KF = performance.now();
        let sF;
        return null === cF ? (this.deadline ??= KF + 18e4, sF = this.deadline) : (this.transientDeadline ??= cF + 6e4, sF = this.transientDeadline), KF + IF > sF ? "over" : (null === cF ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(FF, cF) {
            if (cF.aborted) return Promise.resolve(!1);
            return new Promise((IF => {
              const KF = () => {
                  clearTimeout(sF), IF(!1)
                },
                sF = setTimeout((() => {
                  cF.removeEventListener("abort", KF), IF(!0)
                }), FF);
              cF.addEventListener("abort", KF, {
                once: !0
              })
            }))
          }(IF, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function QF(FF, cF, IF) {
      let KF = FF,
        AF = !1;
      for (;;) {
        var bF;
        if (!KF.result.isError()) return IF.placed(), KF;
        const FF = KF.result.asError(),
          {
            retryAfterMs: oF,
            ...rF
          } = FF.debugResult,
          GF = void 0 === oF ? iF(FF) : null;
        if (void 0 === oF && null === GF) return KF;
        const kF = await IF.waitToAskAgain(null !== oF && void 0 !== oF ? oF : uF, null === GF ? null : null !== (bF = KF.askedAt) && void 0 !== bF ? bF : KF.at);
        if ("left" === kF) return null;
        if ("over" === kF) {
          if (null !== GF && !AF) return KF;
          return {
            result: sF.b.errorWithCode(FF.message, FF.code, {
              ...rF,
              serverWaitEnded: !0
            }),
            at: KF.at,
            askedAt: KF.askedAt
          }
        }
        AF ||= null !== GF, KF = await cF("unreachable" === GF)
      }
    }
  },
  44289: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      gamePackSource: () => sF
    });
    var KF = IF(6703);

    function sF(FF) {
      return {
        packKey: async cF => (await (0, KF.f)(FF, cF)).customTexturePackKey,
        fetchPack: KF.d
      }
    }
  },
  57420: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      fetchGuestContext: () => YF,
      guestJoinTarget: () => RF,
      guestJoinWithPack: () => BF,
      guestPackForGame: () => zF,
      invalidateGuestTrafficCode: () => tF
    });
    var KF = IF(1434),
      sF = IF(1400),
      AF = IF(1756),
      uF = IF(120),
      iF = IF(39487),
      bF = IF(10986),
      oF = IF(1322),
      rF = IF(39033),
      GF = IF(44289),
      kF = IF(44146);

    function QF() {
      if (uF.featureFlags.useTurnstile) throw new rF.TurnstilePageError
    }

    function YF() {
      return (0, oF.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((FF => (console.warn("the guest context didn't load", FF), null)))
    }
    async function zF(FF, cF, IF, KF) {
      try {
        const sF = await IF;
        if (null === sF) return void console.warn(`the texture pack step for ${FF} has no guest context: the pack in play stays`);
        await cF.packForGame(FF, (0, GF.gamePackSource)(sF), KF)
      } catch (sF) {
        console.warn(`the texture pack step for ${FF} failed: the pack in play stays`, sF)
      }
    }
    async function BF(FF, cF, IF, KF) {
      QF();
      const sF = YF();
      return await IF(((cF, IF) => zF(FF, cF, sF, IF))), RF(FF, cF, KF(), await sF)
    }
    let JF = null,
      SF = null;
    async function VF() {
      if ((null === JF || JF.hasExpired()) && (SF ??= (0, oF.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((FF => {
          JF = FF
        })).finally((() => {
          SF = null
        })), await SF), null === JF) throw new Error("no guest context to post as");
      return JF.getMetricsCookies()
    }
    async function tF() {
      var FF;
      await (null === (FF = JF) || void 0 === FF ? void 0 : FF.invalidateTrafficCode())
    }
    async function RF(FF, cF, IF) {
      let uF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      QF();
      const rF = null !== uF && void 0 !== uF ? uF : await (0, oF.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (JF = rF, rF.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const GF = await async function(FF, cF, IF) {
        const sF = async sF => {
          const uF = performance.now();
          let oF;
          try {
            const uF = await AF.d.matchmakePlayer(FF, cF, IF, (0, iF.d)(), sF);
            oF = "gameServerHost" in uF ? KF.b.value(uF) : (0, bF.i)(uF.failReason)
          } catch (GF) {
            oF = (0, bF.m)(GF)
          }
          return {
            result: oF,
            at: performance.now(),
            askedAt: uF
          }
        }, uF = new bF.e((new AbortController).signal, (() => {})), oF = await (0, bF.u)(await sF(!1), sF, uF);
        if (!oF.result.isError()) return oF.result.getValue();
        const rF = oF.result.asError(),
          {
            error: GF
          } = rF.debugResult;
        if (GF instanceof Error) throw GF;
        if (void 0 !== GF) throw new Error(rF.message);
        throw new Error(`matchmaking refused: ${rF.message}`)
      }(rF, cF, FF), YF = performance.now(), zF = sF.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(GF.gameServerHost);
      if (zF.isError()) throw new Error(`no socket URL for ${GF.gameServerHost}: ${zF.asError().message}`);
      const BF = {
        endpoint: zF.getValue(),
        gameNameWithVariation: GF.gameNameWithVariation,
        lobbyName: GF.lobbyName
      };
      return {
        target: {
          ...await (0, kF.g)(rF, BF, IF, !1),
          postCookies: VF
        },
        matchedAt: YF,
        freshMs: kF.d
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);