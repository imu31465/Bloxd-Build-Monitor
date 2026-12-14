export const id = 188;
export const ids = [188];
export const modules = {
  9549: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      BloxdDiscordSDK: () => xY,
      DiscordLoginCancelledError: () => FY,
      discordPopupTimeoutMs: () => oY
    });
    var lY = bY(720),
      HY = bY(432),
      vY = bY(1447),
      qY = bY(1463),
      BY = bY.n(qY),
      VY = bY(1521),
      yY = bY(29),
      pY = bY(739),
      ZY = bY(2436),
      fY = bY(1776),
      CY = bY(1529);
    const oY = 6e5;
    class FY extends Error {
      constructor() {
        super(...arguments), this.name = vY.discordLoginCancelledErrorName
      }
    }
    class xY {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = HY.o[CY.c.clientEnvironment];
        const YY = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (QY => {
          var bY;
          if (QY.origin !== YY || "oauth_authentication_discord" !== (null === (bY = QY.data) || void 0 === bY ? void 0 : bY.type)) return;
          if ("string" !== typeof QY.data.code || !QY.data.code) return void this.failPopup(new FY("Discord authentication was cancelled on Discord"));
          const lY = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === lY || void 0 === lY || lY(QY.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(YY) {
        var QY;
        const bY = this.popupWindowPromiseReject;
        null === (QY = this.popupWindow) || void 0 === QY || QY.close(), this.resetPopupState(), null === bY || void 0 === bY || bY(YY)
      }
      openDiscordOAuthWindow() {
        const YY = CY.c.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${YY}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((YY, QY) => {
          fY.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((bY => {
            !0 === bY ? YY() : QY(new FY("Discord login was cancelled"))
          })).catch(QY)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const YY = new Promise(((YY, QY) => {
          this.popupWindowPromiseResolve = YY, this.popupWindowPromiseReject = QY
        }));
        return this.popupWindowPromise = YY, yY.d.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), oY), this.openPopup(YY).catch((QY => {
          this.popupWindowPromise === YY && this.failPopup(QY instanceof Error ? QY : new Error(String(QY)))
        })), YY
      }
      async openPopup(YY) {
        let QY = this.openDiscordOAuthWindow();
        if (!QY) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== YY) return;
          QY = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", QY), !QY) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = QY;
        const bY = window.setInterval((() => {
          QY.closed && this.popupWindowPromise === YY && (window.clearInterval(bY), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === YY && this.failPopup(new FY("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = bY
      }
      async exchangeAuthorizationCodeForAccessToken(YY, QY) {
        const {
          accessToken: bY,
          refreshToken: lY
        } = await BY()((async () => await (0, vY.postJsonWithMetricsCookiesAndJsonResponse)(`${VY.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: YY,
          bloxdClientEnvironment: CY.c.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, QY.getMetricsCookies()).catch(ZY.e)), {
          retries: 3
        });
        return yY.d.setItem(this.bloxdDiscordRefreshTokenKey, lY), bY
      }
      hasCurrentUser() {
        const YY = yY.d.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, pY.E)(YY)
      }
      async getCurrentUser(YY) {
        const QY = yY.d.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!QY) return null;
        let bY;
        try {
          const lY = await BY()((async () => {
            try {
              return await (0, vY.postJsonWithMetricsCookiesAndJsonResponse)(`${VY.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: QY
              }, {
                retries: 0
              }, YY.getMetricsCookies())
            } catch (bY) {
              if (KY(bY)) throw new(BY().AbortError)(bY);
              (0, ZY.e)(bY)
            }
          }), {
            retries: 3
          });
          bY = lY.accessToken, yY.d.setItem(this.bloxdDiscordRefreshTokenKey, lY.refreshToken)
        } catch (lY) {
          if (KY(lY)) return yY.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, ZY.c)(lY)) throw lY;
          return console.error("Failed to refresh Discord access token:", lY), null
        }
        return {
          accessToken: bY
        }
      }
      signOut() {
        this.failPopup(new FY("Signed out of Discord during login")), yY.d.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function KY(YY) {
      return YY instanceof lY.d && 435 === YY.httpCode && !(0, ZY.c)(YY)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);