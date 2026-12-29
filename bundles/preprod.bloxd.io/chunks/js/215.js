export const id = 215;
export const ids = [215];
export const modules = {
  11292: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      BloxdDiscordSDK: () => Pk,
      DiscordLoginCancelledError: () => Jk,
      discordPopupTimeoutMs: () => Qk
    });
    var Xk = Ck(417),
      Sk = Ck(747),
      Tk = Ck(1420),
      wk = Ck(1439),
      ik = Ck.n(wk),
      Gk = Ck(1522),
      Vk = Ck(34),
      Yk = Ck(435),
      dk = Ck(2634),
      uk = Ck(1874),
      Kk = Ck(1527);
    const Qk = 6e5;
    class Jk extends Error {
      constructor() {
        super(...arguments), this.name = Tk.discordLoginCancelledErrorName
      }
    }
    class Pk {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = Sk.n[Kk.b.clientEnvironment];
        const kk = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (ek => {
          var Ck;
          if (ek.origin !== kk || "oauth_authentication_discord" !== (null === (Ck = ek.data) || void 0 === Ck ? void 0 : Ck.type)) return;
          if ("string" !== typeof ek.data.code || !ek.data.code) return void this.failPopup(new Jk("Discord authentication was cancelled on Discord"));
          const Xk = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === Xk || void 0 === Xk || Xk(ek.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(kk) {
        var ek;
        const Ck = this.popupWindowPromiseReject;
        null === (ek = this.popupWindow) || void 0 === ek || ek.close(), this.resetPopupState(), null === Ck || void 0 === Ck || Ck(kk)
      }
      openDiscordOAuthWindow() {
        const kk = Kk.b.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${kk}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((kk, ek) => {
          uk.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((Ck => {
            !0 === Ck ? kk() : ek(new Jk("Discord login was cancelled"))
          })).catch(ek)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const kk = new Promise(((kk, ek) => {
          this.popupWindowPromiseResolve = kk, this.popupWindowPromiseReject = ek
        }));
        return this.popupWindowPromise = kk, Vk.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Qk), this.openPopup(kk).catch((ek => {
          this.popupWindowPromise === kk && this.failPopup(ek instanceof Error ? ek : new Error(String(ek)))
        })), kk
      }
      async openPopup(kk) {
        let ek = this.openDiscordOAuthWindow();
        if (!ek) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== kk) return;
          ek = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", ek), !ek) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = ek;
        const Ck = window.setInterval((() => {
          ek.closed && this.popupWindowPromise === kk && (window.clearInterval(Ck), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === kk && this.failPopup(new Jk("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = Ck
      }
      async exchangeAuthorizationCodeForAccessToken(kk, ek) {
        const {
          accessToken: Ck,
          refreshToken: Xk
        } = await ik()((async () => await (0, Tk.postJsonWithMetricsCookiesAndJsonResponse)(`${Gk.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: kk,
          bloxdClientEnvironment: Kk.b.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, ek.getMetricsCookies()).catch(dk.h)), {
          retries: 3
        });
        return Vk.c.setItem(this.bloxdDiscordRefreshTokenKey, Xk), Ck
      }
      hasCurrentUser() {
        const kk = Vk.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Yk.L)(kk)
      }
      async getCurrentUser(kk) {
        const ek = Vk.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!ek) return null;
        let Ck;
        try {
          const Xk = await ik()((async () => {
            try {
              return await (0, Tk.postJsonWithMetricsCookiesAndJsonResponse)(`${Gk.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: ek
              }, {
                retries: 0
              }, kk.getMetricsCookies())
            } catch (Ck) {
              if (xk(Ck)) throw new(ik().AbortError)(Ck);
              (0, dk.h)(Ck)
            }
          }), {
            retries: 3
          });
          Ck = Xk.accessToken, Vk.c.setItem(this.bloxdDiscordRefreshTokenKey, Xk.refreshToken)
        } catch (Xk) {
          if (xk(Xk)) return Vk.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, dk.d)(Xk)) throw Xk;
          return console.error("Failed to refresh Discord access token:", Xk), null
        }
        return {
          accessToken: Ck
        }
      }
      signOut() {
        this.failPopup(new Jk("Signed out of Discord during login")), Vk.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function xk(kk) {
      return kk instanceof Xk.b && 435 === kk.httpCode && !(0, dk.d)(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);