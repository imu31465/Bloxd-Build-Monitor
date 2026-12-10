export const id = 169;
export const ids = [169];
export const modules = {
  8954: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      BloxdDiscordSDK: () => Qs,
      DiscordLoginCancelledError: () => ks,
      discordPopupTimeoutMs: () => qs
    });
    var us = Gs(676),
      ns = Gs(401),
      cs = Gs(1315),
      Es = Gs(1332),
      Ks = Gs.n(Es),
      bs = Gs(1396),
      os = Gs(41),
      Zs = Gs(701),
      Us = Gs(2199),
      Ps = Gs(1618),
      xs = Gs(1404);
    const qs = 6e5;
    class ks extends Error {
      constructor() {
        super(...arguments), this.name = cs.discordLoginCancelledErrorName
      }
    }
    class Qs {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = ns.l[xs.c.clientEnvironment];
        const ss = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (ws => {
          var Gs;
          if (ws.origin !== ss || "oauth_authentication_discord" !== (null === (Gs = ws.data) || void 0 === Gs ? void 0 : Gs.type)) return;
          if ("string" !== typeof ws.data.code || !ws.data.code) return void this.failPopup(new ks("Discord authentication was cancelled on Discord"));
          const us = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === us || void 0 === us || us(ws.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(ss) {
        var ws;
        const Gs = this.popupWindowPromiseReject;
        null === (ws = this.popupWindow) || void 0 === ws || ws.close(), this.resetPopupState(), null === Gs || void 0 === Gs || Gs(ss)
      }
      openDiscordOAuthWindow() {
        const ss = xs.c.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ss}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((ss, ws) => {
          Ps.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((Gs => {
            !0 === Gs ? ss() : ws(new ks("Discord login was cancelled"))
          })).catch(ws)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const ss = new Promise(((ss, ws) => {
          this.popupWindowPromiseResolve = ss, this.popupWindowPromiseReject = ws
        }));
        return this.popupWindowPromise = ss, os.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), qs), this.openPopup(ss).catch((ws => {
          this.popupWindowPromise === ss && this.failPopup(ws instanceof Error ? ws : new Error(String(ws)))
        })), ss
      }
      async openPopup(ss) {
        let ws = this.openDiscordOAuthWindow();
        if (!ws) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== ss) return;
          ws = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", ws), !ws) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = ws;
        const Gs = window.setInterval((() => {
          ws.closed && this.popupWindowPromise === ss && (window.clearInterval(Gs), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === ss && this.failPopup(new ks("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = Gs
      }
      async exchangeAuthorizationCodeForAccessToken(ss, ws) {
        const {
          accessToken: Gs,
          refreshToken: us
        } = await Ks()((async () => await (0, cs.postJsonWithMetricsCookiesAndJsonResponse)(`${bs.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: ss,
          bloxdClientEnvironment: xs.c.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, ws.getMetricsCookies()).catch(Us.f)), {
          retries: 3
        });
        return os.c.setItem(this.bloxdDiscordRefreshTokenKey, us), Gs
      }
      hasCurrentUser() {
        const ss = os.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Zs.H)(ss)
      }
      async getCurrentUser(ss) {
        const ws = os.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!ws) return null;
        let Gs;
        try {
          const us = await Ks()((async () => {
            try {
              return await (0, cs.postJsonWithMetricsCookiesAndJsonResponse)(`${bs.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: ws
              }, {
                retries: 0
              }, ss.getMetricsCookies())
            } catch (Gs) {
              if (Ms(Gs)) throw new(Ks().AbortError)(Gs);
              (0, Us.f)(Gs)
            }
          }), {
            retries: 3
          });
          Gs = us.accessToken, os.c.setItem(this.bloxdDiscordRefreshTokenKey, us.refreshToken)
        } catch (us) {
          if (Ms(us)) return os.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, Us.d)(us)) throw us;
          return console.error("Failed to refresh Discord access token:", us), null
        }
        return {
          accessToken: Gs
        }
      }
      signOut() {
        this.failPopup(new ks("Signed out of Discord during login")), os.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function Ms(ss) {
      return ss instanceof us.c && 435 === ss.httpCode && !(0, Us.d)(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);