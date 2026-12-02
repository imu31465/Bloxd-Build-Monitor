export const id = 162;
export const ids = [162];
export const modules = {
  8163: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      BloxdDiscordSDK: () => wV,
      DiscordLoginCancelledError: () => TV,
      discordPopupTimeoutMs: () => LV
    });
    var tV = PV(185),
      pV = PV(1382),
      fV = PV(1272),
      IV = PV(1289),
      SV = PV.n(IV),
      gV = PV(1351),
      jV = PV(42),
      ZV = PV(674),
      cV = PV(2189),
      bV = PV(1634),
      kV = PV(1353);
    const LV = 6e5;
    class TV extends Error {
      constructor() {
        super(...arguments), this.name = fV.discordLoginCancelledErrorName
      }
    }
    class wV {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = pV.q[kV.d.clientEnvironment];
        const VV = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (XV => {
          var PV;
          if (XV.origin !== VV || "oauth_authentication_discord" !== (null === (PV = XV.data) || void 0 === PV ? void 0 : PV.type)) return;
          if ("string" !== typeof XV.data.code || !XV.data.code) return void this.failPopup(new TV("Discord authentication was cancelled on Discord"));
          const tV = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === tV || void 0 === tV || tV(XV.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(VV) {
        var XV;
        const PV = this.popupWindowPromiseReject;
        null === (XV = this.popupWindow) || void 0 === XV || XV.close(), this.resetPopupState(), null === PV || void 0 === PV || PV(VV)
      }
      openDiscordOAuthWindow() {
        const VV = kV.d.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${VV}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((VV, XV) => {
          bV.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((PV => {
            !0 === PV ? VV() : XV(new TV("Discord login was cancelled"))
          })).catch(XV)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const VV = new Promise(((VV, XV) => {
          this.popupWindowPromiseResolve = VV, this.popupWindowPromiseReject = XV
        }));
        return this.popupWindowPromise = VV, jV.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), LV), this.openPopup(VV).catch((XV => {
          this.popupWindowPromise === VV && this.failPopup(XV instanceof Error ? XV : new Error(String(XV)))
        })), VV
      }
      async openPopup(VV) {
        let XV = this.openDiscordOAuthWindow();
        if (!XV) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== VV) return;
          XV = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", XV), !XV) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = XV;
        const PV = window.setInterval((() => {
          XV.closed && this.popupWindowPromise === VV && (window.clearInterval(PV), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === VV && this.failPopup(new TV("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = PV
      }
      async exchangeAuthorizationCodeForAccessToken(VV, XV) {
        const {
          accessToken: PV,
          refreshToken: tV
        } = await SV()((async () => await (0, fV.postJsonWithMetricsCookiesAndJsonResponse)(`${gV.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: VV,
          bloxdClientEnvironment: kV.d.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, XV.getMetricsCookies()).catch(cV.i)), {
          retries: 3
        });
        return jV.e.setItem(this.bloxdDiscordRefreshTokenKey, tV), PV
      }
      hasCurrentUser() {
        const VV = jV.e.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, ZV.K)(VV)
      }
      async getCurrentUser(VV) {
        const XV = jV.e.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!XV) return null;
        let PV;
        try {
          const tV = await SV()((async () => {
            try {
              return await (0, fV.postJsonWithMetricsCookiesAndJsonResponse)(`${gV.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: XV
              }, {
                retries: 0
              }, VV.getMetricsCookies())
            } catch (PV) {
              if (nV(PV)) throw new(SV().AbortError)(PV);
              (0, cV.i)(PV)
            }
          }), {
            retries: 3
          });
          PV = tV.accessToken, jV.e.setItem(this.bloxdDiscordRefreshTokenKey, tV.refreshToken)
        } catch (tV) {
          if (nV(tV)) return jV.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, cV.f)(tV)) throw tV;
          return console.error("Failed to refresh Discord access token:", tV), null
        }
        return {
          accessToken: PV
        }
      }
      signOut() {
        this.failPopup(new TV("Signed out of Discord during login")), jV.e.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function nV(VV) {
      return VV instanceof tV.e && 435 === VV.httpCode
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);