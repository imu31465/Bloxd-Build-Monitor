export const id = 208;
export const ids = [208];
export const modules = {
  10358: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      BloxdDiscordSDK: () => ue,
      DiscordLoginCancelledError: () => he,
      discordPopupTimeoutMs: () => me
    });
    var Me = Ne(742),
      qe = Ne(445),
      ye = Ne(1464),
      Ye = Ne(1484),
      te = Ne.n(Ye),
      le = Ne(1541),
      se = Ne(37),
      Qe = Ne(755),
      xe = Ne(2538),
      Re = Ne(1834),
      Le = Ne(1550);
    const me = 6e5;
    class he extends Error {
      constructor() {
        super(...arguments), this.name = ye.discordLoginCancelledErrorName
      }
    }
    class ue {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = qe.o[Le.d.clientEnvironment];
        const ee = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (Pe => {
          var Ne;
          if (Pe.origin !== ee || "oauth_authentication_discord" !== (null === (Ne = Pe.data) || void 0 === Ne ? void 0 : Ne.type)) return;
          if ("string" !== typeof Pe.data.code || !Pe.data.code) return void this.failPopup(new he("Discord authentication was cancelled on Discord"));
          const Me = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === Me || void 0 === Me || Me(Pe.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(ee) {
        var Pe;
        const Ne = this.popupWindowPromiseReject;
        null === (Pe = this.popupWindow) || void 0 === Pe || Pe.close(), this.resetPopupState(), null === Ne || void 0 === Ne || Ne(ee)
      }
      openDiscordOAuthWindow() {
        const ee = Le.d.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ee}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((ee, Pe) => {
          Re.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((Ne => {
            !0 === Ne ? ee() : Pe(new he("Discord login was cancelled"))
          })).catch(Pe)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const ee = new Promise(((ee, Pe) => {
          this.popupWindowPromiseResolve = ee, this.popupWindowPromiseReject = Pe
        }));
        return this.popupWindowPromise = ee, se.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), me), this.openPopup(ee).catch((Pe => {
          this.popupWindowPromise === ee && this.failPopup(Pe instanceof Error ? Pe : new Error(String(Pe)))
        })), ee
      }
      async openPopup(ee) {
        let Pe = this.openDiscordOAuthWindow();
        if (!Pe) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== ee) return;
          Pe = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", Pe), !Pe) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = Pe;
        const Ne = window.setInterval((() => {
          Pe.closed && this.popupWindowPromise === ee && (window.clearInterval(Ne), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === ee && this.failPopup(new he("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = Ne
      }
      async exchangeAuthorizationCodeForAccessToken(ee, Pe) {
        const {
          accessToken: Ne,
          refreshToken: Me
        } = await te()((async () => await (0, ye.postJsonWithMetricsCookiesAndJsonResponse)(`${le.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: ee,
          bloxdClientEnvironment: Le.d.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, Pe.getMetricsCookies()).catch(xe.f)), {
          retries: 3
        });
        return se.e.setItem(this.bloxdDiscordRefreshTokenKey, Me), Ne
      }
      hasCurrentUser() {
        const ee = se.e.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Qe.B)(ee)
      }
      async getCurrentUser(ee) {
        const Pe = se.e.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!Pe) return null;
        let Ne;
        try {
          const Me = await te()((async () => {
            try {
              return await (0, ye.postJsonWithMetricsCookiesAndJsonResponse)(`${le.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: Pe
              }, {
                retries: 0
              }, ee.getMetricsCookies())
            } catch (Ne) {
              if (He(Ne)) throw new(te().AbortError)(Ne);
              (0, xe.f)(Ne)
            }
          }), {
            retries: 3
          });
          Ne = Me.accessToken, se.e.setItem(this.bloxdDiscordRefreshTokenKey, Me.refreshToken)
        } catch (Me) {
          if (He(Me)) return se.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, xe.b)(Me)) throw Me;
          return console.error("Failed to refresh Discord access token:", Me), null
        }
        return {
          accessToken: Ne
        }
      }
      signOut() {
        this.failPopup(new he("Signed out of Discord during login")), se.e.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function He(ee) {
      return ee instanceof Me.b && 435 === ee.httpCode && !(0, xe.b)(ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);