export const id = 179;
export const ids = [179];
export const modules = {
  8858: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      BloxdDiscordSDK: () => Cf,
      DiscordLoginCancelledError: () => of,
      discordPopupTimeoutMs: () => Xf
    });
    var bf = If(723),
      ef = If(433),
      Lf = If(1303),
      nf = If(1323),
      Ef = If.n(nf),
      af = If(1387),
      df = If(36),
      sf = If(730),
      Df = If(2307),
      zf = If(1641),
      uf = If(1395);
    const Xf = 6e5;
    class of extends Error {
      constructor() {
        super(...arguments), this.name = Lf.discordLoginCancelledErrorName
      }
    }
    class Cf {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = ef.k[uf.e.clientEnvironment];
        const ff = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (tf => {
          var If;
          if (tf.origin !== ff || "oauth_authentication_discord" !== (null === (If = tf.data) || void 0 === If ? void 0 : If.type)) return;
          if ("string" !== typeof tf.data.code || !tf.data.code) return void this.failPopup(new of("Discord authentication was cancelled on Discord"));
          const bf = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === bf || void 0 === bf || bf(tf.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(ff) {
        var tf;
        const If = this.popupWindowPromiseReject;
        null === (tf = this.popupWindow) || void 0 === tf || tf.close(), this.resetPopupState(), null === If || void 0 === If || If(ff)
      }
      openDiscordOAuthWindow() {
        const ff = uf.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ff}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((ff, tf) => {
          zf.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((If => {
            !0 === If ? ff() : tf(new of("Discord login was cancelled"))
          })).catch(tf)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const ff = new Promise(((ff, tf) => {
          this.popupWindowPromiseResolve = ff, this.popupWindowPromiseReject = tf
        }));
        return this.popupWindowPromise = ff, df.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Xf), this.openPopup(ff).catch((tf => {
          this.popupWindowPromise === ff && this.failPopup(tf instanceof Error ? tf : new Error(String(tf)))
        })), ff
      }
      async openPopup(ff) {
        let tf = this.openDiscordOAuthWindow();
        if (!tf) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== ff) return;
          tf = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", tf), !tf) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = tf;
        const If = window.setInterval((() => {
          tf.closed && this.popupWindowPromise === ff && (window.clearInterval(If), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === ff && this.failPopup(new of("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = If
      }
      async exchangeAuthorizationCodeForAccessToken(ff, tf) {
        const {
          accessToken: If,
          refreshToken: bf
        } = await Ef()((async () => await (0, Lf.postJsonWithMetricsCookiesAndJsonResponse)(`${af.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: ff,
          bloxdClientEnvironment: uf.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, tf.getMetricsCookies()).catch(Df.i)), {
          retries: 3
        });
        return df.e.setItem(this.bloxdDiscordRefreshTokenKey, bf), If
      }
      hasCurrentUser() {
        const ff = df.e.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, sf.D)(ff)
      }
      async getCurrentUser(ff) {
        const tf = df.e.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!tf) return null;
        let If;
        try {
          const bf = await Ef()((async () => {
            try {
              return await (0, Lf.postJsonWithMetricsCookiesAndJsonResponse)(`${af.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: tf
              }, {
                retries: 0
              }, ff.getMetricsCookies())
            } catch (If) {
              if (wf(If)) throw new(Ef().AbortError)(If);
              (0, Df.i)(If)
            }
          }), {
            retries: 3
          });
          If = bf.accessToken, df.e.setItem(this.bloxdDiscordRefreshTokenKey, bf.refreshToken)
        } catch (bf) {
          if (wf(bf)) return df.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, Df.e)(bf)) throw bf;
          return console.error("Failed to refresh Discord access token:", bf), null
        }
        return {
          accessToken: If
        }
      }
      signOut() {
        this.failPopup(new of("Signed out of Discord during login")), df.e.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function wf(ff) {
      return ff instanceof bf.d && 435 === ff.httpCode && !(0, Df.e)(ff)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);