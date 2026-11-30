export const id = 161;
export const ids = [161];
export const modules = {
  7870: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      BloxdDiscordSDK: () => Ms,
      DiscordLoginCancelledError: () => As,
      discordPopupTimeoutMs: () => Os
    });
    var Ts = fs(155),
      ws = fs(1310),
      Ds = fs(1192),
      Ks = fs(1206),
      ls = fs.n(Ks),
      Fs = fs(1272),
      vs = fs(34),
      Us = fs(641),
      Hs = fs(2037),
      as = fs(1521),
      Bs = fs(1279);
    const Os = 6e5;
    class As extends Error {
      constructor() {
        super(...arguments), this.name = Ds.discordLoginCancelledErrorName
      }
    }
    class Ms {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = ws.j[Bs.e.clientEnvironment];
        const ss = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (Qs => {
          var fs;
          if (Qs.origin !== ss || "oauth_authentication_discord" !== (null === (fs = Qs.data) || void 0 === fs ? void 0 : fs.type)) return;
          if ("string" !== typeof Qs.data.code || !Qs.data.code) return void this.failPopup(new As("Discord authentication was cancelled on Discord"));
          const Ts = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === Ts || void 0 === Ts || Ts(Qs.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(ss) {
        var Qs;
        const fs = this.popupWindowPromiseReject;
        null === (Qs = this.popupWindow) || void 0 === Qs || Qs.close(), this.resetPopupState(), null === fs || void 0 === fs || fs(ss)
      }
      openDiscordOAuthWindow() {
        const ss = Bs.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ss}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((ss, Qs) => {
          as.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((fs => {
            !0 === fs ? ss() : Qs(new As("Discord login was cancelled"))
          })).catch(Qs)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const ss = new Promise(((ss, Qs) => {
          this.popupWindowPromiseResolve = ss, this.popupWindowPromiseReject = Qs
        }));
        return this.popupWindowPromise = ss, vs.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Os), this.openPopup(ss).catch((Qs => {
          this.popupWindowPromise === ss && this.failPopup(Qs instanceof Error ? Qs : new Error(String(Qs)))
        })), ss
      }
      async openPopup(ss) {
        let Qs = this.openDiscordOAuthWindow();
        if (!Qs) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== ss) return;
          Qs = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", Qs), !Qs) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = Qs;
        const fs = window.setInterval((() => {
          Qs.closed && this.popupWindowPromise === ss && (window.clearInterval(fs), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === ss && this.failPopup(new As("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = fs
      }
      async exchangeAuthorizationCodeForAccessToken(ss, Qs) {
        const {
          accessToken: fs,
          refreshToken: Ts
        } = await ls()((async () => await (0, Ds.postJsonWithMetricsCookiesAndJsonResponse)(`${Fs.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: ss,
          bloxdClientEnvironment: Bs.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, Qs.getMetricsCookies()).catch(Hs.f)), {
          retries: 3
        });
        return vs.c.setItem(this.bloxdDiscordRefreshTokenKey, Ts), fs
      }
      hasCurrentUser() {
        const ss = vs.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Us.O)(ss)
      }
      async getCurrentUser(ss) {
        const Qs = vs.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!Qs) return null;
        let fs;
        try {
          const Ts = await ls()((async () => {
            try {
              return await (0, Ds.postJsonWithMetricsCookiesAndJsonResponse)(`${Fs.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: Qs
              }, {
                retries: 0
              }, ss.getMetricsCookies())
            } catch (fs) {
              if (ys(fs)) throw new(ls().AbortError)(fs);
              (0, Hs.f)(fs)
            }
          }), {
            retries: 3
          });
          fs = Ts.accessToken, vs.c.setItem(this.bloxdDiscordRefreshTokenKey, Ts.refreshToken)
        } catch (Ts) {
          if (ys(Ts)) return vs.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, Hs.e)(Ts)) throw Ts;
          return console.error("Failed to refresh Discord access token:", Ts), null
        }
        return {
          accessToken: fs
        }
      }
      signOut() {
        this.failPopup(new As("Signed out of Discord during login")), vs.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function ys(ss) {
      return ss instanceof Ts.d && 435 === ss.httpCode
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);