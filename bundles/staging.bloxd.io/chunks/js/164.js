export const id = 164;
export const ids = [164];
export const modules = {
  8348: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      BloxdDiscordSDK: () => eU,
      DiscordLoginCancelledError: () => LU,
      discordPopupTimeoutMs: () => xU
    });
    var tU = FU(177),
      aU = FU(1474),
      gU = FU(1345),
      pU = FU(1363),
      nU = FU.n(pU),
      NU = FU(1437),
      dU = FU(34),
      AU = FU(721),
      oU = FU(2278),
      WU = FU(1667),
      KU = FU(1444);
    const xU = 6e5;
    class LU extends Error {
      constructor() {
        super(...arguments), this.name = gU.discordLoginCancelledErrorName
      }
    }
    class eU {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = aU.p[KU.c.clientEnvironment];
        const UU = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (uU => {
          var FU;
          if (uU.origin !== UU || "oauth_authentication_discord" !== (null === (FU = uU.data) || void 0 === FU ? void 0 : FU.type)) return;
          if ("string" !== typeof uU.data.code || !uU.data.code) return void this.failPopup(new LU("Discord authentication was cancelled on Discord"));
          const tU = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === tU || void 0 === tU || tU(uU.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(UU) {
        var uU;
        const FU = this.popupWindowPromiseReject;
        null === (uU = this.popupWindow) || void 0 === uU || uU.close(), this.resetPopupState(), null === FU || void 0 === FU || FU(UU)
      }
      openDiscordOAuthWindow() {
        const UU = KU.c.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${UU}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((UU, uU) => {
          WU.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((FU => {
            !0 === FU ? UU() : uU(new LU("Discord login was cancelled"))
          })).catch(uU)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const UU = new Promise(((UU, uU) => {
          this.popupWindowPromiseResolve = UU, this.popupWindowPromiseReject = uU
        }));
        return this.popupWindowPromise = UU, dU.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), xU), this.openPopup(UU).catch((uU => {
          this.popupWindowPromise === UU && this.failPopup(uU instanceof Error ? uU : new Error(String(uU)))
        })), UU
      }
      async openPopup(UU) {
        let uU = this.openDiscordOAuthWindow();
        if (!uU) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== UU) return;
          uU = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", uU), !uU) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = uU;
        const FU = window.setInterval((() => {
          uU.closed && this.popupWindowPromise === UU && (window.clearInterval(FU), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === UU && this.failPopup(new LU("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = FU
      }
      async exchangeAuthorizationCodeForAccessToken(UU, uU) {
        const {
          accessToken: FU,
          refreshToken: tU
        } = await nU()((async () => await (0, gU.postJsonWithMetricsCookiesAndJsonResponse)(`${NU.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: UU,
          bloxdClientEnvironment: KU.c.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, uU.getMetricsCookies()).catch(oU.j)), {
          retries: 3
        });
        return dU.c.setItem(this.bloxdDiscordRefreshTokenKey, tU), FU
      }
      hasCurrentUser() {
        const UU = dU.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, AU.Q)(UU)
      }
      async getCurrentUser(UU) {
        const uU = dU.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!uU) return null;
        let FU;
        try {
          const tU = await nU()((async () => {
            try {
              return await (0, gU.postJsonWithMetricsCookiesAndJsonResponse)(`${NU.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: uU
              }, {
                retries: 0
              }, UU.getMetricsCookies())
            } catch (FU) {
              if (bU(FU)) throw new(nU().AbortError)(FU);
              (0, oU.j)(FU)
            }
          }), {
            retries: 3
          });
          FU = tU.accessToken, dU.c.setItem(this.bloxdDiscordRefreshTokenKey, tU.refreshToken)
        } catch (tU) {
          if (bU(tU)) return dU.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, oU.f)(tU)) throw tU;
          return console.error("Failed to refresh Discord access token:", tU), null
        }
        return {
          accessToken: FU
        }
      }
      signOut() {
        this.failPopup(new LU("Signed out of Discord during login")), dU.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function bU(UU) {
      return UU instanceof tU.c && 435 === UU.httpCode
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);