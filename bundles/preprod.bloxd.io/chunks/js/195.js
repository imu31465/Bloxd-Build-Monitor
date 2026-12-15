export const id = 195;
export const ids = [195];
export const modules = {
  9614: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      BloxdDiscordSDK: () => rD,
      DiscordLoginCancelledError: () => hD,
      discordPopupTimeoutMs: () => yD
    });
    var kD = FD(708),
      sD = FD(412),
      UD = FD(1393),
      xD = FD(1411),
      dD = FD.n(xD),
      uD = FD(1455),
      pD = FD(27),
      zD = FD(723),
      jD = FD(2612),
      tD = FD(1748),
      eD = FD(1459);
    const yD = 6e5;
    class hD extends Error {
      constructor() {
        super(...arguments), this.name = UD.discordLoginCancelledErrorName
      }
    }
    class rD {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = sD.n[eD.e.clientEnvironment];
        const DD = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (JD => {
          var FD;
          if (JD.origin !== DD || "oauth_authentication_discord" !== (null === (FD = JD.data) || void 0 === FD ? void 0 : FD.type)) return;
          if ("string" !== typeof JD.data.code || !JD.data.code) return void this.failPopup(new hD("Discord authentication was cancelled on Discord"));
          const kD = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === kD || void 0 === kD || kD(JD.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(DD) {
        var JD;
        const FD = this.popupWindowPromiseReject;
        null === (JD = this.popupWindow) || void 0 === JD || JD.close(), this.resetPopupState(), null === FD || void 0 === FD || FD(DD)
      }
      openDiscordOAuthWindow() {
        const DD = eD.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${DD}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((DD, JD) => {
          tD.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((FD => {
            !0 === FD ? DD() : JD(new hD("Discord login was cancelled"))
          })).catch(JD)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const DD = new Promise(((DD, JD) => {
          this.popupWindowPromiseResolve = DD, this.popupWindowPromiseReject = JD
        }));
        return this.popupWindowPromise = DD, pD.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), yD), this.openPopup(DD).catch((JD => {
          this.popupWindowPromise === DD && this.failPopup(JD instanceof Error ? JD : new Error(String(JD)))
        })), DD
      }
      async openPopup(DD) {
        let JD = this.openDiscordOAuthWindow();
        if (!JD) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== DD) return;
          JD = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", JD), !JD) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = JD;
        const FD = window.setInterval((() => {
          JD.closed && this.popupWindowPromise === DD && (window.clearInterval(FD), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === DD && this.failPopup(new hD("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = FD
      }
      async exchangeAuthorizationCodeForAccessToken(DD, JD) {
        const {
          accessToken: FD,
          refreshToken: kD
        } = await dD()((async () => await (0, UD.postJsonWithMetricsCookiesAndJsonResponse)(`${uD.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: DD,
          bloxdClientEnvironment: eD.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, JD.getMetricsCookies()).catch(jD.g)), {
          retries: 3
        });
        return pD.b.setItem(this.bloxdDiscordRefreshTokenKey, kD), FD
      }
      hasCurrentUser() {
        const DD = pD.b.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, zD.B)(DD)
      }
      async getCurrentUser(DD) {
        const JD = pD.b.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!JD) return null;
        let FD;
        try {
          const kD = await dD()((async () => {
            try {
              return await (0, UD.postJsonWithMetricsCookiesAndJsonResponse)(`${uD.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: JD
              }, {
                retries: 0
              }, DD.getMetricsCookies())
            } catch (FD) {
              if (GD(FD)) throw new(dD().AbortError)(FD);
              (0, jD.g)(FD)
            }
          }), {
            retries: 3
          });
          FD = kD.accessToken, pD.b.setItem(this.bloxdDiscordRefreshTokenKey, kD.refreshToken)
        } catch (kD) {
          if (GD(kD)) return pD.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, jD.c)(kD)) throw kD;
          return console.error("Failed to refresh Discord access token:", kD), null
        }
        return {
          accessToken: FD
        }
      }
      signOut() {
        this.failPopup(new hD("Signed out of Discord during login")), pD.b.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function GD(DD) {
      return DD instanceof kD.c && 435 === DD.httpCode && !(0, jD.c)(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);