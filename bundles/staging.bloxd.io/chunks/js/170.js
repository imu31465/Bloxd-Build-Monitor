export const id = 170;
export const ids = [170];
export const modules = {
  8790: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      BloxdDiscordSDK: () => pP,
      DiscordLoginCancelledError: () => zP,
      discordPopupTimeoutMs: () => yP
    });
    var AP = RP(756),
      fP = RP(436),
      sP = RP(1364),
      SP = RP(1377),
      GP = RP.n(SP),
      lP = RP(1453),
      wP = RP(36),
      IP = RP(766),
      gP = RP(2292),
      jP = RP(1658),
      vP = RP(1462);
    const yP = 6e5;
    class zP extends Error {
      constructor() {
        super(...arguments), this.name = sP.discordLoginCancelledErrorName
      }
    }
    class pP {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = fP.l[vP.d.clientEnvironment];
        const PP = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (JP => {
          var RP;
          if (JP.origin !== PP || "oauth_authentication_discord" !== (null === (RP = JP.data) || void 0 === RP ? void 0 : RP.type)) return;
          if ("string" !== typeof JP.data.code || !JP.data.code) return void this.failPopup(new zP("Discord authentication was cancelled on Discord"));
          const AP = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === AP || void 0 === AP || AP(JP.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(PP) {
        var JP;
        const RP = this.popupWindowPromiseReject;
        null === (JP = this.popupWindow) || void 0 === JP || JP.close(), this.resetPopupState(), null === RP || void 0 === RP || RP(PP)
      }
      openDiscordOAuthWindow() {
        const PP = vP.d.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${PP}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((PP, JP) => {
          jP.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((RP => {
            !0 === RP ? PP() : JP(new zP("Discord login was cancelled"))
          })).catch(JP)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const PP = new Promise(((PP, JP) => {
          this.popupWindowPromiseResolve = PP, this.popupWindowPromiseReject = JP
        }));
        return this.popupWindowPromise = PP, wP.d.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), yP), this.openPopup(PP).catch((JP => {
          this.popupWindowPromise === PP && this.failPopup(JP instanceof Error ? JP : new Error(String(JP)))
        })), PP
      }
      async openPopup(PP) {
        let JP = this.openDiscordOAuthWindow();
        if (!JP) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== PP) return;
          JP = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", JP), !JP) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = JP;
        const RP = window.setInterval((() => {
          JP.closed && this.popupWindowPromise === PP && (window.clearInterval(RP), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === PP && this.failPopup(new zP("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = RP
      }
      async exchangeAuthorizationCodeForAccessToken(PP, JP) {
        const {
          accessToken: RP,
          refreshToken: AP
        } = await GP()((async () => await (0, sP.postJsonWithMetricsCookiesAndJsonResponse)(`${lP.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: PP,
          bloxdClientEnvironment: vP.d.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, JP.getMetricsCookies()).catch(gP.i)), {
          retries: 3
        });
        return wP.d.setItem(this.bloxdDiscordRefreshTokenKey, AP), RP
      }
      hasCurrentUser() {
        const PP = wP.d.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, IP.J)(PP)
      }
      async getCurrentUser(PP) {
        const JP = wP.d.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!JP) return null;
        let RP;
        try {
          const AP = await GP()((async () => {
            try {
              return await (0, sP.postJsonWithMetricsCookiesAndJsonResponse)(`${lP.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: JP
              }, {
                retries: 0
              }, PP.getMetricsCookies())
            } catch (RP) {
              if (xP(RP)) throw new(GP().AbortError)(RP);
              (0, gP.i)(RP)
            }
          }), {
            retries: 3
          });
          RP = AP.accessToken, wP.d.setItem(this.bloxdDiscordRefreshTokenKey, AP.refreshToken)
        } catch (AP) {
          if (xP(AP)) return wP.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, gP.e)(AP)) throw AP;
          return console.error("Failed to refresh Discord access token:", AP), null
        }
        return {
          accessToken: RP
        }
      }
      signOut() {
        this.failPopup(new zP("Signed out of Discord during login")), wP.d.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function xP(PP) {
      return PP instanceof AP.d && 435 === PP.httpCode && !(0, gP.e)(PP)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);