export const id = 165;
export const ids = [165];
export const modules = {
  7674: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      BloxdDiscordSDK: () => NX,
      DiscordLoginCancelledError: () => GX,
      discordPopupTimeoutMs: () => PX
    });
    var fX = CX(177),
      aX = CX(1317),
      nX = CX(1216),
      AX = CX(1233),
      oX = CX.n(AX),
      iX = CX(1288),
      LX = CX(34),
      cX = CX(685),
      dX = CX(1503),
      hX = CX(1293);
    const PX = 6e5;
    class GX extends Error {
      constructor() {
        super(...arguments), this.name = nX.discordLoginCancelledErrorName
      }
    }
    class NX {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = aX.m[hX.e.clientEnvironment];
        const XX = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (RX => {
          var CX;
          if (RX.origin !== XX || "oauth_authentication_discord" !== (null === (CX = RX.data) || void 0 === CX ? void 0 : CX.type)) return;
          if ("string" !== typeof RX.data.code || !RX.data.code) return void this.failPopup(new GX("Discord authentication was cancelled on Discord"));
          const fX = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === fX || void 0 === fX || fX(RX.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(XX) {
        var RX;
        const CX = this.popupWindowPromiseReject;
        null === (RX = this.popupWindow) || void 0 === RX || RX.close(), this.resetPopupState(), null === CX || void 0 === CX || CX(XX)
      }
      openDiscordOAuthWindow() {
        const XX = hX.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${XX}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((XX, RX) => {
          dX.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((CX => {
            !0 === CX ? XX() : RX(new GX("Discord login was cancelled"))
          })).catch(RX)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const XX = new Promise(((XX, RX) => {
          this.popupWindowPromiseResolve = XX, this.popupWindowPromiseReject = RX
        }));
        return this.popupWindowPromise = XX, LX.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), PX), this.openPopup(XX).catch((RX => {
          this.popupWindowPromise === XX && this.failPopup(RX instanceof Error ? RX : new Error(String(RX)))
        })), XX
      }
      async openPopup(XX) {
        let RX = this.openDiscordOAuthWindow();
        if (!RX) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== XX) return;
          RX = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", RX), !RX) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = RX;
        const CX = window.setInterval((() => {
          RX.closed && this.popupWindowPromise === XX && (window.clearInterval(CX), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === XX && this.failPopup(new GX("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = CX
      }
      async exchangeAuthorizationCodeForAccessToken(XX, RX) {
        const {
          accessToken: CX,
          refreshToken: fX
        } = await oX()((async () => await (0, nX.postJsonWithMetricsCookiesAndJsonResponse)(`${iX.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: XX,
          bloxdClientEnvironment: hX.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, RX.getMetricsCookies())), {
          retries: 3
        });
        return LX.c.setItem(this.bloxdDiscordRefreshTokenKey, fX), CX
      }
      hasCurrentUser() {
        const XX = LX.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, cX.E)(XX)
      }
      async getCurrentUser(XX) {
        const RX = LX.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!RX) return null;
        let CX;
        try {
          const fX = await oX()((async () => {
            try {
              return await (0, nX.postJsonWithMetricsCookiesAndJsonResponse)(`${iX.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: RX
              }, {
                retries: 0
              }, XX.getMetricsCookies())
            } catch (CX) {
              if (eX(CX)) throw new(oX().AbortError)(CX);
              throw CX
            }
          }), {
            retries: 3
          });
          CX = fX.accessToken, LX.c.setItem(this.bloxdDiscordRefreshTokenKey, fX.refreshToken)
        } catch (fX) {
          return eX(fX) ? (LX.c.removeItem(this.bloxdDiscordRefreshTokenKey), null) : (console.error("Failed to refresh Discord access token:", fX), null)
        }
        return {
          accessToken: CX
        }
      }
      signOut() {
        this.failPopup(new GX("Signed out of Discord during login")), LX.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function eX(XX) {
      return XX instanceof fX.e && 435 === XX.httpCode
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);