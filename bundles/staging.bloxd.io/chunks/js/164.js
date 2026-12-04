export const id = 164;
export const ids = [164];
export const modules = {
  8493: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      BloxdDiscordSDK: () => BF,
      DiscordLoginCancelledError: () => zF,
      discordPopupTimeoutMs: () => YF
    });
    var KF = IF(727),
      sF = IF(435),
      AF = IF(1322),
      uF = IF(1339),
      iF = IF.n(uF),
      bF = IF(1400),
      oF = IF(49),
      rF = IF(741),
      GF = IF(2156),
      kF = IF(1590),
      QF = IF(1407);
    const YF = 6e5;
    class zF extends Error {
      constructor() {
        super(...arguments), this.name = AF.discordLoginCancelledErrorName
      }
    }
    class BF {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = sF.l[QF.c.clientEnvironment];
        const FF = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (cF => {
          var IF;
          if (cF.origin !== FF || "oauth_authentication_discord" !== (null === (IF = cF.data) || void 0 === IF ? void 0 : IF.type)) return;
          if ("string" !== typeof cF.data.code || !cF.data.code) return void this.failPopup(new zF("Discord authentication was cancelled on Discord"));
          const KF = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === KF || void 0 === KF || KF(cF.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(FF) {
        var cF;
        const IF = this.popupWindowPromiseReject;
        null === (cF = this.popupWindow) || void 0 === cF || cF.close(), this.resetPopupState(), null === IF || void 0 === IF || IF(FF)
      }
      openDiscordOAuthWindow() {
        const FF = QF.c.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${FF}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((FF, cF) => {
          kF.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((IF => {
            !0 === IF ? FF() : cF(new zF("Discord login was cancelled"))
          })).catch(cF)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const FF = new Promise(((FF, cF) => {
          this.popupWindowPromiseResolve = FF, this.popupWindowPromiseReject = cF
        }));
        return this.popupWindowPromise = FF, oF.d.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), YF), this.openPopup(FF).catch((cF => {
          this.popupWindowPromise === FF && this.failPopup(cF instanceof Error ? cF : new Error(String(cF)))
        })), FF
      }
      async openPopup(FF) {
        let cF = this.openDiscordOAuthWindow();
        if (!cF) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== FF) return;
          cF = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", cF), !cF) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = cF;
        const IF = window.setInterval((() => {
          cF.closed && this.popupWindowPromise === FF && (window.clearInterval(IF), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === FF && this.failPopup(new zF("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = IF
      }
      async exchangeAuthorizationCodeForAccessToken(FF, cF) {
        const {
          accessToken: IF,
          refreshToken: KF
        } = await iF()((async () => await (0, AF.postJsonWithMetricsCookiesAndJsonResponse)(`${bF.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: FF,
          bloxdClientEnvironment: QF.c.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, cF.getMetricsCookies()).catch(GF.d)), {
          retries: 3
        });
        return oF.d.setItem(this.bloxdDiscordRefreshTokenKey, KF), IF
      }
      hasCurrentUser() {
        const FF = oF.d.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, rF.y)(FF)
      }
      async getCurrentUser(FF) {
        const cF = oF.d.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!cF) return null;
        let IF;
        try {
          const KF = await iF()((async () => {
            try {
              return await (0, AF.postJsonWithMetricsCookiesAndJsonResponse)(`${bF.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: cF
              }, {
                retries: 0
              }, FF.getMetricsCookies())
            } catch (IF) {
              if (JF(IF)) throw new(iF().AbortError)(IF);
              (0, GF.d)(IF)
            }
          }), {
            retries: 3
          });
          IF = KF.accessToken, oF.d.setItem(this.bloxdDiscordRefreshTokenKey, KF.refreshToken)
        } catch (KF) {
          if (JF(KF)) return oF.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, GF.b)(KF)) throw KF;
          return console.error("Failed to refresh Discord access token:", KF), null
        }
        return {
          accessToken: IF
        }
      }
      signOut() {
        this.failPopup(new zF("Signed out of Discord during login")), oF.d.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function JF(FF) {
      return FF instanceof KF.d && 435 === FF.httpCode && !(0, GF.b)(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);