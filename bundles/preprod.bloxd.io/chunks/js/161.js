export const id = 161;
export const ids = [161];
export const modules = {
  7940: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      BloxdDiscordSDK: () => yC,
      DiscordLoginCancelledError: () => rC,
      discordPopupTimeoutMs: () => QC
    });
    var oC = lC(191),
      aC = lC(1361),
      PC = lC(1237),
      AC = lC(1251),
      KC = lC.n(AC),
      LC = lC(1321),
      vC = lC(46),
      bC = lC(702),
      cC = lC(2105),
      hC = lC(1607),
      kC = lC(1323);
    const QC = 6e5;
    class rC extends Error {
      constructor() {
        super(...arguments), this.name = PC.discordLoginCancelledErrorName
      }
    }
    class yC {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = aC.r[kC.c.clientEnvironment];
        const CC = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (DC => {
          var lC;
          if (DC.origin !== CC || "oauth_authentication_discord" !== (null === (lC = DC.data) || void 0 === lC ? void 0 : lC.type)) return;
          if ("string" !== typeof DC.data.code || !DC.data.code) return void this.failPopup(new rC("Discord authentication was cancelled on Discord"));
          const oC = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === oC || void 0 === oC || oC(DC.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(CC) {
        var DC;
        const lC = this.popupWindowPromiseReject;
        null === (DC = this.popupWindow) || void 0 === DC || DC.close(), this.resetPopupState(), null === lC || void 0 === lC || lC(CC)
      }
      openDiscordOAuthWindow() {
        const CC = kC.c.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${CC}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((CC, DC) => {
          hC.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((lC => {
            !0 === lC ? CC() : DC(new rC("Discord login was cancelled"))
          })).catch(DC)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const CC = new Promise(((CC, DC) => {
          this.popupWindowPromiseResolve = CC, this.popupWindowPromiseReject = DC
        }));
        return this.popupWindowPromise = CC, vC.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), QC), this.openPopup(CC).catch((DC => {
          this.popupWindowPromise === CC && this.failPopup(DC instanceof Error ? DC : new Error(String(DC)))
        })), CC
      }
      async openPopup(CC) {
        let DC = this.openDiscordOAuthWindow();
        if (!DC) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== CC) return;
          DC = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", DC), !DC) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = DC;
        const lC = window.setInterval((() => {
          DC.closed && this.popupWindowPromise === CC && (window.clearInterval(lC), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === CC && this.failPopup(new rC("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = lC
      }
      async exchangeAuthorizationCodeForAccessToken(CC, DC) {
        const {
          accessToken: lC,
          refreshToken: oC
        } = await KC()((async () => await (0, PC.postJsonWithMetricsCookiesAndJsonResponse)(`${LC.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: CC,
          bloxdClientEnvironment: kC.c.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, DC.getMetricsCookies()).catch(cC.i)), {
          retries: 3
        });
        return vC.e.setItem(this.bloxdDiscordRefreshTokenKey, oC), lC
      }
      hasCurrentUser() {
        const CC = vC.e.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, bC.O)(CC)
      }
      async getCurrentUser(CC) {
        const DC = vC.e.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!DC) return null;
        let lC;
        try {
          const oC = await KC()((async () => {
            try {
              return await (0, PC.postJsonWithMetricsCookiesAndJsonResponse)(`${LC.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: DC
              }, {
                retries: 0
              }, CC.getMetricsCookies())
            } catch (lC) {
              if (iC(lC)) throw new(KC().AbortError)(lC);
              (0, cC.i)(lC)
            }
          }), {
            retries: 3
          });
          lC = oC.accessToken, vC.e.setItem(this.bloxdDiscordRefreshTokenKey, oC.refreshToken)
        } catch (oC) {
          if (iC(oC)) return vC.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, cC.e)(oC)) throw oC;
          return console.error("Failed to refresh Discord access token:", oC), null
        }
        return {
          accessToken: lC
        }
      }
      signOut() {
        this.failPopup(new rC("Signed out of Discord during login")), vC.e.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function iC(CC) {
      return CC instanceof oC.e && 435 === CC.httpCode
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);