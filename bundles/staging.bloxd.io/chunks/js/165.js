export const id = 165;
export const ids = [165];
export const modules = {
  7894: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      BloxdDiscordSDK: () => Oe,
      DiscordLoginCancelledError: () => me,
      discordPopupTimeoutMs: () => de
    });
    var Be = Pe(177),
      fe = Pe(1400),
      Ee = Pe(1276),
      Ne = Pe(1295),
      Qe = Pe.n(Ne),
      Fe = Pe(1363),
      ge = Pe(36),
      Ue = Pe(666),
      Ke = Pe(2167),
      ke = Pe(1605),
      ie = Pe(1372);
    const de = 6e5;
    class me extends Error {
      constructor() {
        super(...arguments), this.name = Ee.discordLoginCancelledErrorName
      }
    }
    class Oe {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = fe.o[ie.b.clientEnvironment];
        const ee = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (Me => {
          var Pe;
          if (Me.origin !== ee || "oauth_authentication_discord" !== (null === (Pe = Me.data) || void 0 === Pe ? void 0 : Pe.type)) return;
          if ("string" !== typeof Me.data.code || !Me.data.code) return void this.failPopup(new me("Discord authentication was cancelled on Discord"));
          const Be = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === Be || void 0 === Be || Be(Me.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(ee) {
        var Me;
        const Pe = this.popupWindowPromiseReject;
        null === (Me = this.popupWindow) || void 0 === Me || Me.close(), this.resetPopupState(), null === Pe || void 0 === Pe || Pe(ee)
      }
      openDiscordOAuthWindow() {
        const ee = ie.b.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ee}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((ee, Me) => {
          ke.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((Pe => {
            !0 === Pe ? ee() : Me(new me("Discord login was cancelled"))
          })).catch(Me)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const ee = new Promise(((ee, Me) => {
          this.popupWindowPromiseResolve = ee, this.popupWindowPromiseReject = Me
        }));
        return this.popupWindowPromise = ee, ge.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), de), this.openPopup(ee).catch((Me => {
          this.popupWindowPromise === ee && this.failPopup(Me instanceof Error ? Me : new Error(String(Me)))
        })), ee
      }
      async openPopup(ee) {
        let Me = this.openDiscordOAuthWindow();
        if (!Me) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== ee) return;
          Me = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", Me), !Me) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = Me;
        const Pe = window.setInterval((() => {
          Me.closed && this.popupWindowPromise === ee && (window.clearInterval(Pe), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === ee && this.failPopup(new me("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = Pe
      }
      async exchangeAuthorizationCodeForAccessToken(ee, Me) {
        const {
          accessToken: Pe,
          refreshToken: Be
        } = await Qe()((async () => await (0, Ee.postJsonWithMetricsCookiesAndJsonResponse)(`${Fe.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: ee,
          bloxdClientEnvironment: ie.b.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, Me.getMetricsCookies()).catch(Ke.h)), {
          retries: 3
        });
        return ge.c.setItem(this.bloxdDiscordRefreshTokenKey, Be), Pe
      }
      hasCurrentUser() {
        const ee = ge.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Ue.M)(ee)
      }
      async getCurrentUser(ee) {
        const Me = ge.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!Me) return null;
        let Pe;
        try {
          const Be = await Qe()((async () => {
            try {
              return await (0, Ee.postJsonWithMetricsCookiesAndJsonResponse)(`${Fe.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: Me
              }, {
                retries: 0
              }, ee.getMetricsCookies())
            } catch (Pe) {
              if (Re(Pe)) throw new(Qe().AbortError)(Pe);
              (0, Ke.h)(Pe)
            }
          }), {
            retries: 3
          });
          Pe = Be.accessToken, ge.c.setItem(this.bloxdDiscordRefreshTokenKey, Be.refreshToken)
        } catch (Be) {
          if (Re(Be)) return ge.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, Ke.f)(Be)) throw Be;
          return console.error("Failed to refresh Discord access token:", Be), null
        }
        return {
          accessToken: Pe
        }
      }
      signOut() {
        this.failPopup(new me("Signed out of Discord during login")), ge.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function Re(ee) {
      return ee instanceof Be.e && 435 === ee.httpCode
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);