export const id = 164;
export const ids = [164];
export const modules = {
  8459: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      BloxdDiscordSDK: () => XI,
      DiscordLoginCancelledError: () => qI,
      discordPopupTimeoutMs: () => JI
    });
    var WI = sI(197),
      QI = sI(1504),
      TI = sI(1394),
      eI = sI(1412),
      gI = sI.n(eI),
      MI = sI(1475),
      OI = sI(43),
      lI = sI(744),
      AI = sI(2331),
      cI = sI(1703),
      zI = sI(1483);
    const JI = 6e5;
    class qI extends Error {
      constructor() {
        super(...arguments), this.name = TI.discordLoginCancelledErrorName
      }
    }
    class XI {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = QI.l[zI.e.clientEnvironment];
        const II = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (RI => {
          var sI;
          if (RI.origin !== II || "oauth_authentication_discord" !== (null === (sI = RI.data) || void 0 === sI ? void 0 : sI.type)) return;
          if ("string" !== typeof RI.data.code || !RI.data.code) return void this.failPopup(new qI("Discord authentication was cancelled on Discord"));
          const WI = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === WI || void 0 === WI || WI(RI.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(II) {
        var RI;
        const sI = this.popupWindowPromiseReject;
        null === (RI = this.popupWindow) || void 0 === RI || RI.close(), this.resetPopupState(), null === sI || void 0 === sI || sI(II)
      }
      openDiscordOAuthWindow() {
        const II = zI.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${II}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((II, RI) => {
          cI.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((sI => {
            !0 === sI ? II() : RI(new qI("Discord login was cancelled"))
          })).catch(RI)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const II = new Promise(((II, RI) => {
          this.popupWindowPromiseResolve = II, this.popupWindowPromiseReject = RI
        }));
        return this.popupWindowPromise = II, OI.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), JI), this.openPopup(II).catch((RI => {
          this.popupWindowPromise === II && this.failPopup(RI instanceof Error ? RI : new Error(String(RI)))
        })), II
      }
      async openPopup(II) {
        let RI = this.openDiscordOAuthWindow();
        if (!RI) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== II) return;
          RI = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", RI), !RI) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = RI;
        const sI = window.setInterval((() => {
          RI.closed && this.popupWindowPromise === II && (window.clearInterval(sI), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === II && this.failPopup(new qI("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = sI
      }
      async exchangeAuthorizationCodeForAccessToken(II, RI) {
        const {
          accessToken: sI,
          refreshToken: WI
        } = await gI()((async () => await (0, TI.postJsonWithMetricsCookiesAndJsonResponse)(`${MI.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: II,
          bloxdClientEnvironment: zI.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, RI.getMetricsCookies()).catch(AI.m)), {
          retries: 3
        });
        return OI.e.setItem(this.bloxdDiscordRefreshTokenKey, WI), sI
      }
      hasCurrentUser() {
        const II = OI.e.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, lI.L)(II)
      }
      async getCurrentUser(II) {
        const RI = OI.e.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!RI) return null;
        let sI;
        try {
          const WI = await gI()((async () => {
            try {
              return await (0, TI.postJsonWithMetricsCookiesAndJsonResponse)(`${MI.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: RI
              }, {
                retries: 0
              }, II.getMetricsCookies())
            } catch (sI) {
              if (wI(sI)) throw new(gI().AbortError)(sI);
              (0, AI.m)(sI)
            }
          }), {
            retries: 3
          });
          sI = WI.accessToken, OI.e.setItem(this.bloxdDiscordRefreshTokenKey, WI.refreshToken)
        } catch (WI) {
          if (wI(WI)) return OI.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, AI.i)(WI)) throw WI;
          return console.error("Failed to refresh Discord access token:", WI), null
        }
        return {
          accessToken: sI
        }
      }
      signOut() {
        this.failPopup(new qI("Signed out of Discord during login")), OI.e.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function wI(II) {
      return II instanceof WI.c && 435 === II.httpCode
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);