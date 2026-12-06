export const id = 164;
export const ids = [164];
export const modules = {
  8634: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      BloxdDiscordSDK: () => Ts,
      DiscordLoginCancelledError: () => Hs,
      discordPopupTimeoutMs: () => fs
    });
    var ks = ts(692),
      os = ts(389),
      Es = ts(1350),
      Ps = ts(1366),
      Os = ts.n(Ps),
      zs = ts(1438),
      hs = ts(21),
      ps = ts(707),
      xs = ts(2212),
      Ds = ts(1636),
      qs = ts(1440);
    const fs = 6e5;
    class Hs extends Error {
      constructor() {
        super(...arguments), this.name = Es.discordLoginCancelledErrorName
      }
    }
    class Ts {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = os.u[qs.d.clientEnvironment];
        const ss = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (Cs => {
          var ts;
          if (Cs.origin !== ss || "oauth_authentication_discord" !== (null === (ts = Cs.data) || void 0 === ts ? void 0 : ts.type)) return;
          if ("string" !== typeof Cs.data.code || !Cs.data.code) return void this.failPopup(new Hs("Discord authentication was cancelled on Discord"));
          const ks = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === ks || void 0 === ks || ks(Cs.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(ss) {
        var Cs;
        const ts = this.popupWindowPromiseReject;
        null === (Cs = this.popupWindow) || void 0 === Cs || Cs.close(), this.resetPopupState(), null === ts || void 0 === ts || ts(ss)
      }
      openDiscordOAuthWindow() {
        const ss = qs.d.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ss}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((ss, Cs) => {
          Ds.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((ts => {
            !0 === ts ? ss() : Cs(new Hs("Discord login was cancelled"))
          })).catch(Cs)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const ss = new Promise(((ss, Cs) => {
          this.popupWindowPromiseResolve = ss, this.popupWindowPromiseReject = Cs
        }));
        return this.popupWindowPromise = ss, hs.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), fs), this.openPopup(ss).catch((Cs => {
          this.popupWindowPromise === ss && this.failPopup(Cs instanceof Error ? Cs : new Error(String(Cs)))
        })), ss
      }
      async openPopup(ss) {
        let Cs = this.openDiscordOAuthWindow();
        if (!Cs) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== ss) return;
          Cs = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", Cs), !Cs) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = Cs;
        const ts = window.setInterval((() => {
          Cs.closed && this.popupWindowPromise === ss && (window.clearInterval(ts), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === ss && this.failPopup(new Hs("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = ts
      }
      async exchangeAuthorizationCodeForAccessToken(ss, Cs) {
        const {
          accessToken: ts,
          refreshToken: ks
        } = await Os()((async () => await (0, Es.postJsonWithMetricsCookiesAndJsonResponse)(`${zs.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: ss,
          bloxdClientEnvironment: qs.d.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, Cs.getMetricsCookies()).catch(xs.g)), {
          retries: 3
        });
        return hs.b.setItem(this.bloxdDiscordRefreshTokenKey, ks), ts
      }
      hasCurrentUser() {
        const ss = hs.b.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, ps.N)(ss)
      }
      async getCurrentUser(ss) {
        const Cs = hs.b.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!Cs) return null;
        let ts;
        try {
          const ks = await Os()((async () => {
            try {
              return await (0, Es.postJsonWithMetricsCookiesAndJsonResponse)(`${zs.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: Cs
              }, {
                retries: 0
              }, ss.getMetricsCookies())
            } catch (ts) {
              if (Ms(ts)) throw new(Os().AbortError)(ts);
              (0, xs.g)(ts)
            }
          }), {
            retries: 3
          });
          ts = ks.accessToken, hs.b.setItem(this.bloxdDiscordRefreshTokenKey, ks.refreshToken)
        } catch (ks) {
          if (Ms(ks)) return hs.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, xs.c)(ks)) throw ks;
          return console.error("Failed to refresh Discord access token:", ks), null
        }
        return {
          accessToken: ts
        }
      }
      signOut() {
        this.failPopup(new Hs("Signed out of Discord during login")), hs.b.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function Ms(ss) {
      return ss instanceof ks.b && 435 === ss.httpCode && !(0, xs.c)(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);