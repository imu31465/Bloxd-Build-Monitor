export const id = 128;
export const ids = [127, 128];
export const modules = {
  6185: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    var rx = Ox(1373);
    async function Kx(xx) {
      const Hx = await fetch(`${rx.clientSideServerUrls.s3Url}/${xx}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Hx.status || 403 === Hx.status) return null;
      if (!Hx.ok) throw new Error(`Failed to download the texture pack (${Hx.status})`);
      return await Hx.json()
    }
  },
  43636: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      gamePackSource: () => hx
    });
    var rx = Ox(6185),
      Kx = Ox(1824);

    function hx(xx) {
      return {
        packKey: async Hx => (await Kx.b.getGame(xx, Hx, !0)).customTexturePackKey,
        fetchPack: rx.c
      }
    }
  },
  55984: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      fetchGuestContext: () => ix,
      guestJoinTarget: () => Tx,
      guestJoinWithPack: () => Ix,
      guestPackForGame: () => Xx,
      invalidateGuestTrafficCode: () => fx
    });
    var rx = Ox(1373),
      Kx = Ox(1824),
      hx = Ox(99),
      cx = Ox(38910),
      Jx = Ox(1294),
      tx = Ox(38528),
      Sx = Ox(43636),
      Dx = Ox(43458);

    function ox() {
      if (hx.featureFlags.useTurnstile) throw new tx.TurnstilePageError
    }

    function ix() {
      return (0, Jx.fetchAnonymousUserContext)(!0).catch((xx => (console.warn("the guest context didn't load", xx), null)))
    }
    async function Xx(xx, Hx, Ox, rx) {
      try {
        const Kx = await Ox;
        if (null === Kx) return void console.warn(`the texture pack step for ${xx} has no guest context: the pack in play stays`);
        await Hx.packForGame(xx, (0, Sx.gamePackSource)(Kx), rx)
      } catch (Kx) {
        console.warn(`the texture pack step for ${xx} failed: the pack in play stays`, Kx)
      }
    }
    async function Ix(xx, Hx, Ox, rx) {
      ox();
      const Kx = ix();
      return await Ox(((Hx, Ox) => Xx(xx, Hx, Kx, Ox))), Tx(xx, Hx, rx(), await Kx)
    }
    let jx = null,
      Nx = null;
    async function Ax() {
      if ((null === jx || jx.hasExpired()) && (Nx ??= (0, Jx.fetchAnonymousUserContext)(!0).then((xx => {
          jx = xx
        })).finally((() => {
          Nx = null
        })), await Nx), null === jx) throw new Error("no guest context to post as");
      return jx.getMetricsCookies()
    }
    async function fx() {
      var xx;
      await (null === (xx = jx) || void 0 === xx ? void 0 : xx.invalidateTrafficCode())
    }
    async function Tx(xx, Hx, Ox) {
      let hx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      ox();
      const tx = null !== hx && void 0 !== hx ? hx : await (0, Jx.fetchAnonymousUserContext)(!0);
      if (jx = tx, tx.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const Sx = await Kx.b.matchmakePlayer(tx, Hx, xx, (0, cx.e)()),
        ix = performance.now();
      if (!("gameServerHost" in Sx)) throw new Error(`matchmaking refused: ${Sx.failReason}`);
      const Xx = rx.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Sx.gameServerHost);
      if (Xx.isError()) throw new Error(`no socket URL for ${Sx.gameServerHost}: ${Xx.asError().message}`);
      const Ix = {
        endpoint: Xx.getValue(),
        gameNameWithVariation: Sx.gameNameWithVariation,
        lobbyName: Sx.lobbyName
      };
      return {
        target: {
          ...await (0, Dx.g)(tx, Ix, Ox, !1),
          postCookies: Ax
        },
        matchedAt: ix,
        freshMs: Dx.d
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);