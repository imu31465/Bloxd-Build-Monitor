export const id = 200;
export const ids = [200];
export const modules = {
  9992: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      BloxdDiscordSDK: () => LI,
      DiscordLoginCancelledError: () => DI,
      discordPopupTimeoutMs: () => PI
    });
    var pI = iI(765),
      rI = iI(448),
      mI = iI(1488),
      EI = iI(1508),
      gI = iI.n(EI),
      wI = iI(1574),
      MI = iI(32),
      uI = iI(784),
      xI = iI(2557),
      kI = iI(1857),
      eI = iI(1576);
    const PI = 6e5;
    class DI extends Error {
      constructor() {
        super(...arguments), this.name = mI.discordLoginCancelledErrorName
      }
    }
    class LI {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = rI.k[eI.b.clientEnvironment];
        const II = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (JI => {
          var iI;
          if (JI.origin !== II || "oauth_authentication_discord" !== (null === (iI = JI.data) || void 0 === iI ? void 0 : iI.type)) return;
          if ("string" !== typeof JI.data.code || !JI.data.code) return void this.failPopup(new DI("Discord authentication was cancelled on Discord"));
          const pI = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === pI || void 0 === pI || pI(JI.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(II) {
        var JI;
        const iI = this.popupWindowPromiseReject;
        null === (JI = this.popupWindow) || void 0 === JI || JI.close(), this.resetPopupState(), null === iI || void 0 === iI || iI(II)
      }
      openDiscordOAuthWindow() {
        const II = eI.b.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${II}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((II, JI) => {
          kI.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((iI => {
            !0 === iI ? II() : JI(new DI("Discord login was cancelled"))
          })).catch(JI)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const II = new Promise(((II, JI) => {
          this.popupWindowPromiseResolve = II, this.popupWindowPromiseReject = JI
        }));
        return this.popupWindowPromise = II, MI.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), PI), this.openPopup(II).catch((JI => {
          this.popupWindowPromise === II && this.failPopup(JI instanceof Error ? JI : new Error(String(JI)))
        })), II
      }
      async openPopup(II) {
        let JI = this.openDiscordOAuthWindow();
        if (!JI) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== II) return;
          JI = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", JI), !JI) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = JI;
        const iI = window.setInterval((() => {
          JI.closed && this.popupWindowPromise === II && (window.clearInterval(iI), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === II && this.failPopup(new DI("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = iI
      }
      async exchangeAuthorizationCodeForAccessToken(II, JI) {
        const {
          accessToken: iI,
          refreshToken: pI
        } = await gI()((async () => await (0, mI.postJsonWithMetricsCookiesAndJsonResponse)(`${wI.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: II,
          bloxdClientEnvironment: eI.b.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, JI.getMetricsCookies()).catch(xI.c)), {
          retries: 3
        });
        return MI.b.setItem(this.bloxdDiscordRefreshTokenKey, pI), iI
      }
      hasCurrentUser() {
        const II = MI.b.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, uI.G)(II)
      }
      async getCurrentUser(II) {
        const JI = MI.b.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!JI) return null;
        let iI;
        try {
          const pI = await gI()((async () => {
            try {
              return await (0, mI.postJsonWithMetricsCookiesAndJsonResponse)(`${wI.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: JI
              }, {
                retries: 0
              }, II.getMetricsCookies())
            } catch (iI) {
              if (XI(iI)) throw new(gI().AbortError)(iI);
              (0, xI.c)(iI)
            }
          }), {
            retries: 3
          });
          iI = pI.accessToken, MI.b.setItem(this.bloxdDiscordRefreshTokenKey, pI.refreshToken)
        } catch (pI) {
          if (XI(pI)) return MI.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, xI.b)(pI)) throw pI;
          return console.error("Failed to refresh Discord access token:", pI), null
        }
        return {
          accessToken: iI
        }
      }
      signOut() {
        this.failPopup(new DI("Signed out of Discord during login")), MI.b.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function XI(II) {
      return II instanceof pI.b && 435 === II.httpCode && !(0, xI.b)(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);