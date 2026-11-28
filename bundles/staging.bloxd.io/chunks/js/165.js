export const id = 165;
export const ids = [165];
export const modules = {
  7772: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      BloxdDiscordSDK: () => tJ,
      DiscordLoginCancelledError: () => CJ,
      discordPopupTimeoutMs: () => RJ
    });
    var eJ = cJ(150),
      sJ = cJ(1250),
      nJ = cJ(1140),
      WJ = cJ(1158),
      PJ = cJ.n(WJ),
      xJ = cJ(1215),
      FJ = cJ(31),
      iJ = cJ(640),
      hJ = cJ(1427),
      SJ = cJ(1220);
    const RJ = 6e5;
    class CJ extends Error {
      constructor() {
        super(...arguments), this.name = nJ.discordLoginCancelledErrorName
      }
    }
    class tJ {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = sJ.r[SJ.e.clientEnvironment];
        const JJ = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (ZJ => {
          var cJ;
          if (ZJ.origin !== JJ || "oauth_authentication_discord" !== (null === (cJ = ZJ.data) || void 0 === cJ ? void 0 : cJ.type)) return;
          if ("string" !== typeof ZJ.data.code || !ZJ.data.code) return void this.failPopup(new CJ("Discord authentication was cancelled on Discord"));
          const eJ = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === eJ || void 0 === eJ || eJ(ZJ.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(JJ) {
        var ZJ;
        const cJ = this.popupWindowPromiseReject;
        null === (ZJ = this.popupWindow) || void 0 === ZJ || ZJ.close(), this.resetPopupState(), null === cJ || void 0 === cJ || cJ(JJ)
      }
      openDiscordOAuthWindow() {
        const JJ = SJ.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${JJ}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((JJ, ZJ) => {
          hJ.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((cJ => {
            !0 === cJ ? JJ() : ZJ(new CJ("Discord login was cancelled"))
          })).catch(ZJ)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const JJ = new Promise(((JJ, ZJ) => {
          this.popupWindowPromiseResolve = JJ, this.popupWindowPromiseReject = ZJ
        }));
        return this.popupWindowPromise = JJ, FJ.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), RJ), this.openPopup(JJ).catch((ZJ => {
          this.popupWindowPromise === JJ && this.failPopup(ZJ instanceof Error ? ZJ : new Error(String(ZJ)))
        })), JJ
      }
      async openPopup(JJ) {
        let ZJ = this.openDiscordOAuthWindow();
        if (!ZJ) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== JJ) return;
          ZJ = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", ZJ), !ZJ) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = ZJ;
        const cJ = window.setInterval((() => {
          ZJ.closed && this.popupWindowPromise === JJ && (window.clearInterval(cJ), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === JJ && this.failPopup(new CJ("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = cJ
      }
      async exchangeAuthorizationCodeForAccessToken(JJ, ZJ) {
        const {
          accessToken: cJ,
          refreshToken: eJ
        } = await PJ()((async () => await (0, nJ.postJsonWithMetricsCookiesAndJsonResponse)(`${xJ.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: JJ,
          bloxdClientEnvironment: SJ.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, ZJ.getMetricsCookies())), {
          retries: 3
        });
        return FJ.e.setItem(this.bloxdDiscordRefreshTokenKey, eJ), cJ
      }
      hasCurrentUser() {
        const JJ = FJ.e.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, iJ.G)(JJ)
      }
      async getCurrentUser(JJ) {
        const ZJ = FJ.e.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!ZJ) return null;
        let cJ;
        try {
          const eJ = await PJ()((async () => {
            try {
              return await (0, nJ.postJsonWithMetricsCookiesAndJsonResponse)(`${xJ.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: ZJ
              }, {
                retries: 0
              }, JJ.getMetricsCookies())
            } catch (cJ) {
              if (gJ(cJ)) throw new(PJ().AbortError)(cJ);
              throw cJ
            }
          }), {
            retries: 3
          });
          cJ = eJ.accessToken, FJ.e.setItem(this.bloxdDiscordRefreshTokenKey, eJ.refreshToken)
        } catch (eJ) {
          return gJ(eJ) ? (FJ.e.removeItem(this.bloxdDiscordRefreshTokenKey), null) : (console.error("Failed to refresh Discord access token:", eJ), null)
        }
        return {
          accessToken: cJ
        }
      }
      signOut() {
        this.failPopup(new CJ("Signed out of Discord during login")), FJ.e.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function gJ(JJ) {
      return JJ instanceof eJ.b && 435 === JJ.httpCode
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);