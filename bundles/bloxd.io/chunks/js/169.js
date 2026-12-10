export const id = 169;
export const ids = [169];
export const modules = {
  9172: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      BloxdDiscordSDK: () => TN,
      DiscordLoginCancelledError: () => jN,
      discordPopupTimeoutMs: () => BN
    });
    var tN = eN(730),
      ON = eN(429),
      VN = eN(1375),
      uN = eN(1385),
      KN = eN.n(uN),
      HN = eN(1448),
      FN = eN(40),
      fN = eN(742),
      rN = eN(2302),
      dN = eN(1666),
      LN = eN(1456);
    const BN = 6e5;
    class jN extends Error {
      constructor() {
        super(...arguments), this.name = VN.discordLoginCancelledErrorName
      }
    }
    class TN {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = ON.r[LN.d.clientEnvironment];
        const NN = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (nN => {
          var eN;
          if (nN.origin !== NN || "oauth_authentication_discord" !== (null === (eN = nN.data) || void 0 === eN ? void 0 : eN.type)) return;
          if ("string" !== typeof nN.data.code || !nN.data.code) return void this.failPopup(new jN("Discord authentication was cancelled on Discord"));
          const tN = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === tN || void 0 === tN || tN(nN.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(NN) {
        var nN;
        const eN = this.popupWindowPromiseReject;
        null === (nN = this.popupWindow) || void 0 === nN || nN.close(), this.resetPopupState(), null === eN || void 0 === eN || eN(NN)
      }
      openDiscordOAuthWindow() {
        const NN = LN.d.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${NN}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((NN, nN) => {
          dN.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((eN => {
            !0 === eN ? NN() : nN(new jN("Discord login was cancelled"))
          })).catch(nN)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const NN = new Promise(((NN, nN) => {
          this.popupWindowPromiseResolve = NN, this.popupWindowPromiseReject = nN
        }));
        return this.popupWindowPromise = NN, FN.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), BN), this.openPopup(NN).catch((nN => {
          this.popupWindowPromise === NN && this.failPopup(nN instanceof Error ? nN : new Error(String(nN)))
        })), NN
      }
      async openPopup(NN) {
        let nN = this.openDiscordOAuthWindow();
        if (!nN) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== NN) return;
          nN = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", nN), !nN) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = nN;
        const eN = window.setInterval((() => {
          nN.closed && this.popupWindowPromise === NN && (window.clearInterval(eN), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === NN && this.failPopup(new jN("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = eN
      }
      async exchangeAuthorizationCodeForAccessToken(NN, nN) {
        const {
          accessToken: eN,
          refreshToken: tN
        } = await KN()((async () => await (0, VN.postJsonWithMetricsCookiesAndJsonResponse)(`${HN.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: NN,
          bloxdClientEnvironment: LN.d.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, nN.getMetricsCookies()).catch(rN.g)), {
          retries: 3
        });
        return FN.c.setItem(this.bloxdDiscordRefreshTokenKey, tN), eN
      }
      hasCurrentUser() {
        const NN = FN.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, fN.G)(NN)
      }
      async getCurrentUser(NN) {
        const nN = FN.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!nN) return null;
        let eN;
        try {
          const tN = await KN()((async () => {
            try {
              return await (0, VN.postJsonWithMetricsCookiesAndJsonResponse)(`${HN.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: nN
              }, {
                retries: 0
              }, NN.getMetricsCookies())
            } catch (eN) {
              if (hN(eN)) throw new(KN().AbortError)(eN);
              (0, rN.g)(eN)
            }
          }), {
            retries: 3
          });
          eN = tN.accessToken, FN.c.setItem(this.bloxdDiscordRefreshTokenKey, tN.refreshToken)
        } catch (tN) {
          if (hN(tN)) return FN.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, rN.e)(tN)) throw tN;
          return console.error("Failed to refresh Discord access token:", tN), null
        }
        return {
          accessToken: eN
        }
      }
      signOut() {
        this.failPopup(new jN("Signed out of Discord during login")), FN.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function hN(NN) {
      return NN instanceof tN.e && 435 === NN.httpCode && !(0, rN.e)(NN)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);