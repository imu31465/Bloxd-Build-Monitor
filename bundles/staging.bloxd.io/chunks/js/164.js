export const id = 164;
export const ids = [164];
export const modules = {
  8401: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      BloxdDiscordSDK: () => is,
      DiscordLoginCancelledError: () => Os,
      discordPopupTimeoutMs: () => Bs
    });
    var Ps = qs(753),
      as = qs(429),
      Ys = qs(1377),
      bs = qs(1397),
      gs = qs.n(bs),
      vs = qs(1480),
      Fs = qs(36),
      zs = qs(766),
      Xs = qs(2260),
      ds = qs(1666),
      os = qs(1484);
    const Bs = 6e5;
    class Os extends Error {
      constructor() {
        super(...arguments), this.name = Ys.discordLoginCancelledErrorName
      }
    }
    class is {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = as.q[os.b.clientEnvironment];
        const ss = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (Ms => {
          var qs;
          if (Ms.origin !== ss || "oauth_authentication_discord" !== (null === (qs = Ms.data) || void 0 === qs ? void 0 : qs.type)) return;
          if ("string" !== typeof Ms.data.code || !Ms.data.code) return void this.failPopup(new Os("Discord authentication was cancelled on Discord"));
          const Ps = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === Ps || void 0 === Ps || Ps(Ms.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(ss) {
        var Ms;
        const qs = this.popupWindowPromiseReject;
        null === (Ms = this.popupWindow) || void 0 === Ms || Ms.close(), this.resetPopupState(), null === qs || void 0 === qs || qs(ss)
      }
      openDiscordOAuthWindow() {
        const ss = os.b.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ss}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((ss, Ms) => {
          ds.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((qs => {
            !0 === qs ? ss() : Ms(new Os("Discord login was cancelled"))
          })).catch(Ms)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const ss = new Promise(((ss, Ms) => {
          this.popupWindowPromiseResolve = ss, this.popupWindowPromiseReject = Ms
        }));
        return this.popupWindowPromise = ss, Fs.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Bs), this.openPopup(ss).catch((Ms => {
          this.popupWindowPromise === ss && this.failPopup(Ms instanceof Error ? Ms : new Error(String(Ms)))
        })), ss
      }
      async openPopup(ss) {
        let Ms = this.openDiscordOAuthWindow();
        if (!Ms) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== ss) return;
          Ms = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", Ms), !Ms) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = Ms;
        const qs = window.setInterval((() => {
          Ms.closed && this.popupWindowPromise === ss && (window.clearInterval(qs), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === ss && this.failPopup(new Os("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = qs
      }
      async exchangeAuthorizationCodeForAccessToken(ss, Ms) {
        const {
          accessToken: qs,
          refreshToken: Ps
        } = await gs()((async () => await (0, Ys.postJsonWithMetricsCookiesAndJsonResponse)(`${vs.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: ss,
          bloxdClientEnvironment: os.b.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, Ms.getMetricsCookies()).catch(Xs.f)), {
          retries: 3
        });
        return Fs.e.setItem(this.bloxdDiscordRefreshTokenKey, Ps), qs
      }
      hasCurrentUser() {
        const ss = Fs.e.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, zs.F)(ss)
      }
      async getCurrentUser(ss) {
        const Ms = Fs.e.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!Ms) return null;
        let qs;
        try {
          const Ps = await gs()((async () => {
            try {
              return await (0, Ys.postJsonWithMetricsCookiesAndJsonResponse)(`${vs.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: Ms
              }, {
                retries: 0
              }, ss.getMetricsCookies())
            } catch (qs) {
              if (Ds(qs)) throw new(gs().AbortError)(qs);
              (0, Xs.f)(qs)
            }
          }), {
            retries: 3
          });
          qs = Ps.accessToken, Fs.e.setItem(this.bloxdDiscordRefreshTokenKey, Ps.refreshToken)
        } catch (Ps) {
          if (Ds(Ps)) return Fs.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, Xs.b)(Ps)) throw Ps;
          return console.error("Failed to refresh Discord access token:", Ps), null
        }
        return {
          accessToken: qs
        }
      }
      signOut() {
        this.failPopup(new Os("Signed out of Discord during login")), Fs.e.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function Ds(ss) {
      return ss instanceof Ps.b && 435 === ss.httpCode && !(0, Xs.b)(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);