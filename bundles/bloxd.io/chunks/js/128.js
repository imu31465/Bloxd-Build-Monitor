export const id = 128;
export const ids = [127, 128];
export const modules = {
  6143: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    var oC = lC(1321);
    async function aC(CC) {
      const DC = await fetch(`${oC.clientSideServerUrls.s3Url}/${CC}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === DC.status || 403 === DC.status) return null;
      if (!DC.ok) throw new Error(`Failed to download the texture pack (${DC.status})`);
      return await DC.json()
    }
  },
  43390: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      gamePackSource: () => PC
    });
    var oC = lC(6143),
      aC = lC(1750);

    function PC(CC) {
      return {
        packKey: async DC => (await aC.e.getGame(CC, DC, !0)).customTexturePackKey,
        fetchPack: oC.b
      }
    }
  },
  55440: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      fetchGuestContext: () => hC,
      guestJoinTarget: () => RC,
      guestJoinWithPack: () => QC,
      guestPackForGame: () => kC,
      invalidateGuestTrafficCode: () => XC
    });
    var oC = lC(1321),
      aC = lC(1750),
      PC = lC(125),
      AC = lC(38617),
      KC = lC(1237),
      LC = lC(38257),
      vC = lC(43390),
      bC = lC(43220);

    function cC() {
      if (PC.featureFlags.useTurnstile) throw new LC.TurnstilePageError
    }

    function hC() {
      return (0, KC.fetchAnonymousUserContext)(!0).catch((CC => (console.warn("the guest context didn't load", CC), null)))
    }
    async function kC(CC, DC, lC, oC) {
      try {
        const aC = await lC;
        if (null === aC) return void console.warn(`the texture pack step for ${CC} has no guest context: the pack in play stays`);
        await DC.packForGame(CC, (0, vC.gamePackSource)(aC), oC)
      } catch (aC) {
        console.warn(`the texture pack step for ${CC} failed: the pack in play stays`, aC)
      }
    }
    async function QC(CC, DC, lC, oC) {
      cC();
      const aC = hC();
      return await lC(((DC, lC) => kC(CC, DC, aC, lC))), RC(CC, DC, oC(), await aC)
    }
    let rC = null,
      yC = null;
    async function iC() {
      if ((null === rC || rC.hasExpired()) && (yC ??= (0, KC.fetchAnonymousUserContext)(!0).then((CC => {
          rC = CC
        })).finally((() => {
          yC = null
        })), await yC), null === rC) throw new Error("no guest context to post as");
      return rC.getMetricsCookies()
    }
    async function XC() {
      var CC;
      await (null === (CC = rC) || void 0 === CC ? void 0 : CC.invalidateTrafficCode())
    }
    async function RC(CC, DC, lC) {
      let PC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      cC();
      const LC = null !== PC && void 0 !== PC ? PC : await (0, KC.fetchAnonymousUserContext)(!0);
      if (rC = LC, LC.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const vC = await aC.e.matchmakePlayer(LC, DC, CC, (0, AC.d)()),
        hC = performance.now();
      if (!("gameServerHost" in vC)) throw new Error(`matchmaking refused: ${vC.failReason}`);
      const kC = oC.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(vC.gameServerHost);
      if (kC.isError()) throw new Error(`no socket URL for ${vC.gameServerHost}: ${kC.asError().message}`);
      const QC = {
        endpoint: kC.getValue(),
        gameNameWithVariation: vC.gameNameWithVariation,
        lobbyName: vC.lobbyName
      };
      return {
        target: {
          ...await (0, bC.f)(LC, QC, lC, !1),
          postCookies: iC
        },
        matchedAt: hC,
        freshMs: bC.e
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);