export const id = 133;
export const ids = [132, 133];
export const modules = {
  5917: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    var dt = bt(1215);
    async function qt(tt) {
      const jt = await fetch(`${dt.clientSideServerUrls.s3Url}/${tt}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === jt.status || 403 === jt.status) return null;
      if (!jt.ok) throw new Error(`Failed to download the texture pack (${jt.status})`);
      return await jt.json()
    }
  },
  42875: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      gamePackSource: () => Kt
    });
    var dt = bt(5917),
      qt = bt(1590);

    function Kt(tt) {
      return {
        packKey: async jt => (await qt.c.getGame(tt, jt, !0)).customTexturePackKey,
        fetchPack: dt.e
      }
    }
  },
  55035: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      fetchGuestContext: () => pt,
      guestJoinTarget: () => Rt,
      guestJoinWithPack: () => Tt,
      guestPackForGame: () => It,
      invalidateGuestTrafficCode: () => it
    });
    var dt = bt(1215),
      qt = bt(1590),
      Kt = bt(75),
      Wt = bt(37951),
      Dt = bt(1145),
      Qt = bt(42601),
      Ct = bt(42875),
      Jt = bt(42707);

    function Vt() {
      if (Kt.featureFlags.useTurnstile) throw new Qt.TurnstilePageError
    }

    function pt() {
      return (0, Dt.fetchAnonymousUserContext)(!0).catch((tt => (console.warn("the guest context didn't load", tt), null)))
    }
    async function It(tt, jt, bt, dt) {
      try {
        const qt = await bt;
        if (null === qt) return void console.warn(`the texture pack step for ${tt} has no guest context: the pack in play stays`);
        await jt.packForGame(tt, (0, Ct.gamePackSource)(qt), dt)
      } catch (qt) {
        console.warn(`the texture pack step for ${tt} failed: the pack in play stays`, qt)
      }
    }
    async function Tt(tt, jt, bt, dt) {
      Vt();
      const qt = pt();
      return await bt(((jt, bt) => It(tt, jt, qt, bt))), Rt(tt, jt, dt(), await qt)
    }
    let nt = null,
      ot = null;
    async function rt() {
      if ((null === nt || nt.hasExpired()) && (ot ??= (0, Dt.fetchAnonymousUserContext)(!0).then((tt => {
          nt = tt
        })).finally((() => {
          ot = null
        })), await ot), null === nt) throw new Error("no guest context to post as");
      return nt.getMetricsCookies()
    }
    async function it() {
      var tt;
      await (null === (tt = nt) || void 0 === tt ? void 0 : tt.invalidateTrafficCode())
    }
    async function Rt(tt, jt, bt) {
      let Kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Vt();
      const Qt = null !== Kt && void 0 !== Kt ? Kt : await (0, Dt.fetchAnonymousUserContext)(!0);
      if (nt = Qt, Qt.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const Ct = await qt.c.matchmakePlayer(Qt, jt, tt, (0, Wt.e)()),
        pt = performance.now();
      if (!("gameServerHost" in Ct)) throw new Error(`matchmaking refused: ${Ct.failReason}`);
      const It = dt.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Ct.gameServerHost);
      if (It.isError()) throw new Error(`no socket URL for ${Ct.gameServerHost}: ${It.asError().message}`);
      const Tt = {
        endpoint: It.getValue(),
        gameNameWithVariation: Ct.gameNameWithVariation,
        lobbyName: Ct.lobbyName
      };
      return {
        target: {
          ...await (0, Jt.f)(Qt, Tt, bt, !1),
          postCookies: rt
        },
        matchedAt: pt,
        freshMs: Jt.b
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);