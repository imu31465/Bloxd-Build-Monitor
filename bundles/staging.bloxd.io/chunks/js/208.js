export const id = 208;
export const ids = [208];
export const modules = {
  10183: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      BloxdDiscordSDK: () => xO,
      DiscordLoginCancelledError: () => PO,
      discordPopupTimeoutMs: () => EO
    });
    var TO = MO(662),
      SO = MO(374),
      HO = MO(1415),
      IO = MO(1434),
      uO = MO.n(IO),
      kO = MO(1501),
      aO = MO(27),
      QO = MO(675),
      LO = MO(2489),
      gO = MO(1804),
      zO = MO(1510);
    const EO = 6e5;
    class PO extends Error {
      constructor() {
        super(...arguments), this.name = HO.discordLoginCancelledErrorName
      }
    }
    class xO {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = SO.m[zO.e.clientEnvironment];
        const OO = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (DO => {
          var MO;
          if (DO.origin !== OO || "oauth_authentication_discord" !== (null === (MO = DO.data) || void 0 === MO ? void 0 : MO.type)) return;
          if ("string" !== typeof DO.data.code || !DO.data.code) return void this.failPopup(new PO("Discord authentication was cancelled on Discord"));
          const TO = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === TO || void 0 === TO || TO(DO.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(OO) {
        var DO;
        const MO = this.popupWindowPromiseReject;
        null === (DO = this.popupWindow) || void 0 === DO || DO.close(), this.resetPopupState(), null === MO || void 0 === MO || MO(OO)
      }
      openDiscordOAuthWindow() {
        const OO = zO.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${OO}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((OO, DO) => {
          gO.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((MO => {
            !0 === MO ? OO() : DO(new PO("Discord login was cancelled"))
          })).catch(DO)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const OO = new Promise(((OO, DO) => {
          this.popupWindowPromiseResolve = OO, this.popupWindowPromiseReject = DO
        }));
        return this.popupWindowPromise = OO, aO.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), EO), this.openPopup(OO).catch((DO => {
          this.popupWindowPromise === OO && this.failPopup(DO instanceof Error ? DO : new Error(String(DO)))
        })), OO
      }
      async openPopup(OO) {
        let DO = this.openDiscordOAuthWindow();
        if (!DO) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== OO) return;
          DO = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", DO), !DO) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = DO;
        const MO = window.setInterval((() => {
          DO.closed && this.popupWindowPromise === OO && (window.clearInterval(MO), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === OO && this.failPopup(new PO("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = MO
      }
      async exchangeAuthorizationCodeForAccessToken(OO, DO) {
        const {
          accessToken: MO,
          refreshToken: TO
        } = await uO()((async () => await (0, HO.postJsonWithMetricsCookiesAndJsonResponse)(`${kO.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: OO,
          bloxdClientEnvironment: zO.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, DO.getMetricsCookies()).catch(LO.d)), {
          retries: 3
        });
        return aO.e.setItem(this.bloxdDiscordRefreshTokenKey, TO), MO
      }
      hasCurrentUser() {
        const OO = aO.e.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, QO.B)(OO)
      }
      async getCurrentUser(OO) {
        const DO = aO.e.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!DO) return null;
        let MO;
        try {
          const TO = await uO()((async () => {
            try {
              return await (0, HO.postJsonWithMetricsCookiesAndJsonResponse)(`${kO.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: DO
              }, {
                retries: 0
              }, OO.getMetricsCookies())
            } catch (MO) {
              if (XO(MO)) throw new(uO().AbortError)(MO);
              (0, LO.d)(MO)
            }
          }), {
            retries: 3
          });
          MO = TO.accessToken, aO.e.setItem(this.bloxdDiscordRefreshTokenKey, TO.refreshToken)
        } catch (TO) {
          if (XO(TO)) return aO.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, LO.b)(TO)) throw TO;
          return console.error("Failed to refresh Discord access token:", TO), null
        }
        return {
          accessToken: MO
        }
      }
      signOut() {
        this.failPopup(new PO("Signed out of Discord during login")), aO.e.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function XO(OO) {
      return OO instanceof TO.b && 435 === OO.httpCode && !(0, LO.b)(OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);