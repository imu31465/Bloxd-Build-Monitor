export const id = 188;
export const ids = [188];
export const modules = {
  9290: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      BloxdDiscordSDK: () => bO,
      DiscordLoginCancelledError: () => wO,
      discordPopupTimeoutMs: () => gO
    });
    var kO = EO(685),
      LO = EO(395),
      zO = EO(1286),
      nO = EO(1308),
      dO = EO.n(nO),
      BO = EO(1363),
      HO = EO(32),
      QO = EO(692),
      hO = EO(2317),
      VO = EO(1631),
      tO = EO(1365);
    const gO = 6e5;
    class wO extends Error {
      constructor() {
        super(...arguments), this.name = zO.discordLoginCancelledErrorName
      }
    }
    class bO {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = LO.q[tO.e.clientEnvironment];
        const OO = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (yO => {
          var EO;
          if (yO.origin !== OO || "oauth_authentication_discord" !== (null === (EO = yO.data) || void 0 === EO ? void 0 : EO.type)) return;
          if ("string" !== typeof yO.data.code || !yO.data.code) return void this.failPopup(new wO("Discord authentication was cancelled on Discord"));
          const kO = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === kO || void 0 === kO || kO(yO.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(OO) {
        var yO;
        const EO = this.popupWindowPromiseReject;
        null === (yO = this.popupWindow) || void 0 === yO || yO.close(), this.resetPopupState(), null === EO || void 0 === EO || EO(OO)
      }
      openDiscordOAuthWindow() {
        const OO = tO.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${OO}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((OO, yO) => {
          VO.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((EO => {
            !0 === EO ? OO() : yO(new wO("Discord login was cancelled"))
          })).catch(yO)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const OO = new Promise(((OO, yO) => {
          this.popupWindowPromiseResolve = OO, this.popupWindowPromiseReject = yO
        }));
        return this.popupWindowPromise = OO, HO.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), gO), this.openPopup(OO).catch((yO => {
          this.popupWindowPromise === OO && this.failPopup(yO instanceof Error ? yO : new Error(String(yO)))
        })), OO
      }
      async openPopup(OO) {
        let yO = this.openDiscordOAuthWindow();
        if (!yO) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== OO) return;
          yO = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", yO), !yO) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = yO;
        const EO = window.setInterval((() => {
          yO.closed && this.popupWindowPromise === OO && (window.clearInterval(EO), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === OO && this.failPopup(new wO("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = EO
      }
      async exchangeAuthorizationCodeForAccessToken(OO, yO) {
        const {
          accessToken: EO,
          refreshToken: kO
        } = await dO()((async () => await (0, zO.postJsonWithMetricsCookiesAndJsonResponse)(`${BO.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: OO,
          bloxdClientEnvironment: tO.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, yO.getMetricsCookies()).catch(hO.h)), {
          retries: 3
        });
        return HO.c.setItem(this.bloxdDiscordRefreshTokenKey, kO), EO
      }
      hasCurrentUser() {
        const OO = HO.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, QO.C)(OO)
      }
      async getCurrentUser(OO) {
        const yO = HO.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!yO) return null;
        let EO;
        try {
          const kO = await dO()((async () => {
            try {
              return await (0, zO.postJsonWithMetricsCookiesAndJsonResponse)(`${BO.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: yO
              }, {
                retries: 0
              }, OO.getMetricsCookies())
            } catch (EO) {
              if (DO(EO)) throw new(dO().AbortError)(EO);
              (0, hO.h)(EO)
            }
          }), {
            retries: 3
          });
          EO = kO.accessToken, HO.c.setItem(this.bloxdDiscordRefreshTokenKey, kO.refreshToken)
        } catch (kO) {
          if (DO(kO)) return HO.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, hO.d)(kO)) throw kO;
          return console.error("Failed to refresh Discord access token:", kO), null
        }
        return {
          accessToken: EO
        }
      }
      signOut() {
        this.failPopup(new wO("Signed out of Discord during login")), HO.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function DO(OO) {
      return OO instanceof kO.b && 435 === OO.httpCode && !(0, hO.d)(OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);