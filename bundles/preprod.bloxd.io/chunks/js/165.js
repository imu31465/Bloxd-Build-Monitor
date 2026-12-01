export const id = 165;
export const ids = [165];
export const modules = {
  8030: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      BloxdDiscordSDK: () => ZF,
      DiscordLoginCancelledError: () => sF,
      discordPopupTimeoutMs: () => lF
    });
    var HF = pF(147),
      oF = pF(1354),
      vF = pF(1252),
      WF = pF(1267),
      tF = pF.n(WF),
      KF = pF(1324),
      zF = pF(29),
      CF = pF(654),
      qF = pF(2113),
      gF = pF(1571),
      iF = pF(1329);
    const lF = 6e5;
    class sF extends Error {
      constructor() {
        super(...arguments), this.name = vF.discordLoginCancelledErrorName
      }
    }
    class ZF {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = oF.p[iF.b.clientEnvironment];
        const FF = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (jF => {
          var pF;
          if (jF.origin !== FF || "oauth_authentication_discord" !== (null === (pF = jF.data) || void 0 === pF ? void 0 : pF.type)) return;
          if ("string" !== typeof jF.data.code || !jF.data.code) return void this.failPopup(new sF("Discord authentication was cancelled on Discord"));
          const HF = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === HF || void 0 === HF || HF(jF.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(FF) {
        var jF;
        const pF = this.popupWindowPromiseReject;
        null === (jF = this.popupWindow) || void 0 === jF || jF.close(), this.resetPopupState(), null === pF || void 0 === pF || pF(FF)
      }
      openDiscordOAuthWindow() {
        const FF = iF.b.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${FF}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((FF, jF) => {
          gF.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((pF => {
            !0 === pF ? FF() : jF(new sF("Discord login was cancelled"))
          })).catch(jF)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const FF = new Promise(((FF, jF) => {
          this.popupWindowPromiseResolve = FF, this.popupWindowPromiseReject = jF
        }));
        return this.popupWindowPromise = FF, zF.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), lF), this.openPopup(FF).catch((jF => {
          this.popupWindowPromise === FF && this.failPopup(jF instanceof Error ? jF : new Error(String(jF)))
        })), FF
      }
      async openPopup(FF) {
        let jF = this.openDiscordOAuthWindow();
        if (!jF) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== FF) return;
          jF = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", jF), !jF) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = jF;
        const pF = window.setInterval((() => {
          jF.closed && this.popupWindowPromise === FF && (window.clearInterval(pF), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === FF && this.failPopup(new sF("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = pF
      }
      async exchangeAuthorizationCodeForAccessToken(FF, jF) {
        const {
          accessToken: pF,
          refreshToken: HF
        } = await tF()((async () => await (0, vF.postJsonWithMetricsCookiesAndJsonResponse)(`${KF.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: FF,
          bloxdClientEnvironment: iF.b.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, jF.getMetricsCookies()).catch(qF.j)), {
          retries: 3
        });
        return zF.b.setItem(this.bloxdDiscordRefreshTokenKey, HF), pF
      }
      hasCurrentUser() {
        const FF = zF.b.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, CF.P)(FF)
      }
      async getCurrentUser(FF) {
        const jF = zF.b.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!jF) return null;
        let pF;
        try {
          const HF = await tF()((async () => {
            try {
              return await (0, vF.postJsonWithMetricsCookiesAndJsonResponse)(`${KF.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: jF
              }, {
                retries: 0
              }, FF.getMetricsCookies())
            } catch (pF) {
              if (yF(pF)) throw new(tF().AbortError)(pF);
              (0, qF.j)(pF)
            }
          }), {
            retries: 3
          });
          pF = HF.accessToken, zF.b.setItem(this.bloxdDiscordRefreshTokenKey, HF.refreshToken)
        } catch (HF) {
          if (yF(HF)) return zF.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, qF.g)(HF)) throw HF;
          return console.error("Failed to refresh Discord access token:", HF), null
        }
        return {
          accessToken: pF
        }
      }
      signOut() {
        this.failPopup(new sF("Signed out of Discord during login")), zF.b.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function yF(FF) {
      return FF instanceof HF.e && 435 === FF.httpCode
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);