export const id = 208;
export const ids = [208];
export const modules = {
  10230: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      BloxdDiscordSDK: () => Dk,
      DiscordLoginCancelledError: () => Lk,
      discordPopupTimeoutMs: () => Gk
    });
    var rk = jk(761),
      Yk = jk(454),
      Qk = jk(1463),
      wk = jk(1479),
      Tk = jk.n(wk),
      ck = jk(1543),
      yk = jk(39),
      Uk = jk(776),
      Ak = jk(2519),
      Ck = jk(1828),
      Ek = jk(1545);
    const Gk = 6e5;
    class Lk extends Error {
      constructor() {
        super(...arguments), this.name = Qk.discordLoginCancelledErrorName
      }
    }
    class Dk {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = Yk.l[Ek.b.clientEnvironment];
        const kk = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (Rk => {
          var jk;
          if (Rk.origin !== kk || "oauth_authentication_discord" !== (null === (jk = Rk.data) || void 0 === jk ? void 0 : jk.type)) return;
          if ("string" !== typeof Rk.data.code || !Rk.data.code) return void this.failPopup(new Lk("Discord authentication was cancelled on Discord"));
          const rk = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === rk || void 0 === rk || rk(Rk.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(kk) {
        var Rk;
        const jk = this.popupWindowPromiseReject;
        null === (Rk = this.popupWindow) || void 0 === Rk || Rk.close(), this.resetPopupState(), null === jk || void 0 === jk || jk(kk)
      }
      openDiscordOAuthWindow() {
        const kk = Ek.b.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${kk}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((kk, Rk) => {
          Ck.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((jk => {
            !0 === jk ? kk() : Rk(new Lk("Discord login was cancelled"))
          })).catch(Rk)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const kk = new Promise(((kk, Rk) => {
          this.popupWindowPromiseResolve = kk, this.popupWindowPromiseReject = Rk
        }));
        return this.popupWindowPromise = kk, yk.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Gk), this.openPopup(kk).catch((Rk => {
          this.popupWindowPromise === kk && this.failPopup(Rk instanceof Error ? Rk : new Error(String(Rk)))
        })), kk
      }
      async openPopup(kk) {
        let Rk = this.openDiscordOAuthWindow();
        if (!Rk) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== kk) return;
          Rk = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", Rk), !Rk) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = Rk;
        const jk = window.setInterval((() => {
          Rk.closed && this.popupWindowPromise === kk && (window.clearInterval(jk), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === kk && this.failPopup(new Lk("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = jk
      }
      async exchangeAuthorizationCodeForAccessToken(kk, Rk) {
        const {
          accessToken: jk,
          refreshToken: rk
        } = await Tk()((async () => await (0, Qk.postJsonWithMetricsCookiesAndJsonResponse)(`${ck.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: kk,
          bloxdClientEnvironment: Ek.b.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, Rk.getMetricsCookies()).catch(Ak.f)), {
          retries: 3
        });
        return yk.c.setItem(this.bloxdDiscordRefreshTokenKey, rk), jk
      }
      hasCurrentUser() {
        const kk = yk.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Uk.B)(kk)
      }
      async getCurrentUser(kk) {
        const Rk = yk.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!Rk) return null;
        let jk;
        try {
          const rk = await Tk()((async () => {
            try {
              return await (0, Qk.postJsonWithMetricsCookiesAndJsonResponse)(`${ck.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: Rk
              }, {
                retries: 0
              }, kk.getMetricsCookies())
            } catch (jk) {
              if (bk(jk)) throw new(Tk().AbortError)(jk);
              (0, Ak.f)(jk)
            }
          }), {
            retries: 3
          });
          jk = rk.accessToken, yk.c.setItem(this.bloxdDiscordRefreshTokenKey, rk.refreshToken)
        } catch (rk) {
          if (bk(rk)) return yk.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, Ak.b)(rk)) throw rk;
          return console.error("Failed to refresh Discord access token:", rk), null
        }
        return {
          accessToken: jk
        }
      }
      signOut() {
        this.failPopup(new Lk("Signed out of Discord during login")), yk.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function bk(kk) {
      return kk instanceof rk.d && 435 === kk.httpCode && !(0, Ak.b)(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);