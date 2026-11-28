export const id = 133;
export const ids = [132, 133];
export const modules = {
  5992: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(1215);
    async function sJ(JJ) {
      const ZJ = await fetch(`${eJ.clientSideServerUrls.s3Url}/${JJ}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ZJ.status || 403 === ZJ.status) return null;
      if (!ZJ.ok) throw new Error(`Failed to download the texture pack (${ZJ.status})`);
      return await ZJ.json()
    }
  },
  43023: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      gamePackSource: () => nJ
    });
    var eJ = cJ(5992),
      sJ = cJ(1591);

    function nJ(JJ) {
      return {
        packKey: async ZJ => (await sJ.b.getGame(JJ, ZJ, !0)).customTexturePackKey,
        fetchPack: eJ.e
      }
    }
  },
  55271: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      fetchGuestContext: () => SJ,
      guestJoinTarget: () => jJ,
      guestJoinWithPack: () => CJ,
      guestPackForGame: () => RJ,
      invalidateGuestTrafficCode: () => qJ
    });
    var eJ = cJ(1215),
      sJ = cJ(1591),
      nJ = cJ(80),
      WJ = cJ(38021),
      PJ = cJ(1140),
      xJ = cJ(42728),
      FJ = cJ(43023),
      iJ = cJ(42850);

    function hJ() {
      if (nJ.featureFlags.useTurnstile) throw new xJ.TurnstilePageError
    }

    function SJ() {
      return (0, PJ.fetchAnonymousUserContext)(!0).catch((JJ => (console.warn("the guest context didn't load", JJ), null)))
    }
    async function RJ(JJ, ZJ, cJ, eJ) {
      try {
        const sJ = await cJ;
        if (null === sJ) return void console.warn(`the texture pack step for ${JJ} has no guest context: the pack in play stays`);
        await ZJ.packForGame(JJ, (0, FJ.gamePackSource)(sJ), eJ)
      } catch (sJ) {
        console.warn(`the texture pack step for ${JJ} failed: the pack in play stays`, sJ)
      }
    }
    async function CJ(JJ, ZJ, cJ, eJ) {
      hJ();
      const sJ = SJ();
      return await cJ(((ZJ, cJ) => RJ(JJ, ZJ, sJ, cJ))), jJ(JJ, ZJ, eJ(), await sJ)
    }
    let tJ = null,
      gJ = null;
    async function pJ() {
      if ((null === tJ || tJ.hasExpired()) && (gJ ??= (0, PJ.fetchAnonymousUserContext)(!0).then((JJ => {
          tJ = JJ
        })).finally((() => {
          gJ = null
        })), await gJ), null === tJ) throw new Error("no guest context to post as");
      return tJ.getMetricsCookies()
    }
    async function qJ() {
      var JJ;
      await (null === (JJ = tJ) || void 0 === JJ ? void 0 : JJ.invalidateTrafficCode())
    }
    async function jJ(JJ, ZJ, cJ) {
      let nJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      hJ();
      const xJ = null !== nJ && void 0 !== nJ ? nJ : await (0, PJ.fetchAnonymousUserContext)(!0);
      if (tJ = xJ, xJ.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const FJ = await sJ.b.matchmakePlayer(xJ, ZJ, JJ, (0, WJ.b)()),
        SJ = performance.now();
      if (!("gameServerHost" in FJ)) throw new Error(`matchmaking refused: ${FJ.failReason}`);
      const RJ = eJ.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(FJ.gameServerHost);
      if (RJ.isError()) throw new Error(`no socket URL for ${FJ.gameServerHost}: ${RJ.asError().message}`);
      const CJ = {
        endpoint: RJ.getValue(),
        gameNameWithVariation: FJ.gameNameWithVariation,
        lobbyName: FJ.lobbyName
      };
      return {
        target: {
          ...await (0, iJ.g)(xJ, CJ, cJ, !1),
          postCookies: pJ
        },
        matchedAt: SJ,
        freshMs: iJ.c
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);