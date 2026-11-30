export const id = 128;
export const ids = [127, 128];
export const modules = {
  6116: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(1272);
    async function ws(ss) {
      const Qs = await fetch(`${Ts.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Qs.status || 403 === Qs.status) return null;
      if (!Qs.ok) throw new Error(`Failed to download the texture pack (${Qs.status})`);
      return await Qs.json()
    }
  },
  43269: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      gamePackSource: () => Ds
    });
    var Ts = fs(6116),
      ws = fs(1653);

    function Ds(ss) {
      return {
        packKey: async Qs => (await ws.c.getGame(ss, Qs, !0)).customTexturePackKey,
        fetchPack: Ts.c
      }
    }
  },
  55412: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      fetchGuestContext: () => as,
      guestJoinTarget: () => ns,
      guestJoinWithPack: () => Os,
      guestPackForGame: () => Bs,
      invalidateGuestTrafficCode: () => es
    });
    var Ts = fs(1272),
      ws = fs(1653),
      Ds = fs(101),
      Ks = fs(38562),
      ls = fs(1192),
      Fs = fs(38202),
      vs = fs(43269),
      Us = fs(43106);

    function Hs() {
      if (Ds.featureFlags.useTurnstile) throw new Fs.TurnstilePageError
    }

    function as() {
      return (0, ls.fetchAnonymousUserContext)(!0).catch((ss => (console.warn("the guest context didn't load", ss), null)))
    }
    async function Bs(ss, Qs, fs, Ts) {
      try {
        const ws = await fs;
        if (null === ws) return void console.warn(`the texture pack step for ${ss} has no guest context: the pack in play stays`);
        await Qs.packForGame(ss, (0, vs.gamePackSource)(ws), Ts)
      } catch (ws) {
        console.warn(`the texture pack step for ${ss} failed: the pack in play stays`, ws)
      }
    }
    async function Os(ss, Qs, fs, Ts) {
      Hs();
      const ws = as();
      return await fs(((Qs, fs) => Bs(ss, Qs, ws, fs))), ns(ss, Qs, Ts(), await ws)
    }
    let As = null,
      Ms = null;
    async function ys() {
      if ((null === As || As.hasExpired()) && (Ms ??= (0, ls.fetchAnonymousUserContext)(!0).then((ss => {
          As = ss
        })).finally((() => {
          Ms = null
        })), await Ms), null === As) throw new Error("no guest context to post as");
      return As.getMetricsCookies()
    }
    async function es() {
      var ss;
      await (null === (ss = As) || void 0 === ss ? void 0 : ss.invalidateTrafficCode())
    }
    async function ns(ss, Qs, fs) {
      let Ds = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Hs();
      const Fs = null !== Ds && void 0 !== Ds ? Ds : await (0, ls.fetchAnonymousUserContext)(!0);
      if (As = Fs, Fs.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const vs = await ws.c.matchmakePlayer(Fs, Qs, ss, (0, Ks.d)()),
        as = performance.now();
      if (!("gameServerHost" in vs)) throw new Error(`matchmaking refused: ${vs.failReason}`);
      const Bs = Ts.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(vs.gameServerHost);
      if (Bs.isError()) throw new Error(`no socket URL for ${vs.gameServerHost}: ${Bs.asError().message}`);
      const Os = {
        endpoint: Bs.getValue(),
        gameNameWithVariation: vs.gameNameWithVariation,
        lobbyName: vs.lobbyName
      };
      return {
        target: {
          ...await (0, Us.d)(Fs, Os, fs, !1),
          postCookies: ys
        },
        matchedAt: as,
        freshMs: Us.b
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);