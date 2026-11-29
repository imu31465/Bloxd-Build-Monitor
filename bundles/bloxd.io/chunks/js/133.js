export const id = 133;
export const ids = [132, 133];
export const modules = {
  5858: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    var fX = CX(1288);
    async function aX(XX) {
      const RX = await fetch(`${fX.clientSideServerUrls.s3Url}/${XX}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === RX.status || 403 === RX.status) return null;
      if (!RX.ok) throw new Error(`Failed to download the texture pack (${RX.status})`);
      return await RX.json()
    }
  },
  43052: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      gamePackSource: () => nX
    });
    var fX = CX(5858),
      aX = CX(1649);

    function nX(XX) {
      return {
        packKey: async RX => (await aX.b.getGame(XX, RX, !0)).customTexturePackKey,
        fetchPack: fX.e
      }
    }
  },
  55043: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      fetchGuestContext: () => hX,
      guestJoinTarget: () => TX,
      guestJoinWithPack: () => GX,
      guestPackForGame: () => PX,
      invalidateGuestTrafficCode: () => QX
    });
    var fX = CX(1288),
      aX = CX(1649),
      nX = CX(104),
      AX = CX(37981),
      oX = CX(1216),
      iX = CX(42742),
      LX = CX(43052),
      cX = CX(42877);

    function dX() {
      if (nX.featureFlags.useTurnstile) throw new iX.TurnstilePageError
    }

    function hX() {
      return (0, oX.fetchAnonymousUserContext)(!0).catch((XX => (console.warn("the guest context didn't load", XX), null)))
    }
    async function PX(XX, RX, CX, fX) {
      try {
        const aX = await CX;
        if (null === aX) return void console.warn(`the texture pack step for ${XX} has no guest context: the pack in play stays`);
        await RX.packForGame(XX, (0, LX.gamePackSource)(aX), fX)
      } catch (aX) {
        console.warn(`the texture pack step for ${XX} failed: the pack in play stays`, aX)
      }
    }
    async function GX(XX, RX, CX, fX) {
      dX();
      const aX = hX();
      return await CX(((RX, CX) => PX(XX, RX, aX, CX))), TX(XX, RX, fX(), await aX)
    }
    let NX = null,
      eX = null;
    async function bX() {
      if ((null === NX || NX.hasExpired()) && (eX ??= (0, oX.fetchAnonymousUserContext)(!0).then((XX => {
          NX = XX
        })).finally((() => {
          eX = null
        })), await eX), null === NX) throw new Error("no guest context to post as");
      return NX.getMetricsCookies()
    }
    async function QX() {
      var XX;
      await (null === (XX = NX) || void 0 === XX ? void 0 : XX.invalidateTrafficCode())
    }
    async function TX(XX, RX, CX) {
      let nX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      dX();
      const iX = null !== nX && void 0 !== nX ? nX : await (0, oX.fetchAnonymousUserContext)(!0);
      if (NX = iX, iX.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const LX = await aX.b.matchmakePlayer(iX, RX, XX, (0, AX.b)()),
        hX = performance.now();
      if (!("gameServerHost" in LX)) throw new Error(`matchmaking refused: ${LX.failReason}`);
      const PX = fX.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(LX.gameServerHost);
      if (PX.isError()) throw new Error(`no socket URL for ${LX.gameServerHost}: ${PX.asError().message}`);
      const GX = {
        endpoint: PX.getValue(),
        gameNameWithVariation: LX.gameNameWithVariation,
        lobbyName: LX.lobbyName
      };
      return {
        target: {
          ...await (0, cX.f)(iX, GX, CX, !1),
          postCookies: bX
        },
        matchedAt: hX,
        freshMs: cX.e
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);