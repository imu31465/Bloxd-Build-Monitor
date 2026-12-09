export const id = 170;
export const ids = [170];
export const modules = {
  8729: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      BloxdDiscordSDK: () => Ne,
      DiscordLoginCancelledError: () => fe,
      discordPopupTimeoutMs: () => we
    });
    var le = je(713),
      Me = je(436),
      ae = je(1336),
      Re = je(1351),
      ne = je.n(Re),
      Ye = je(1426),
      re = je(42),
      oe = je(735),
      Ke = je(2241),
      ie = je(1638),
      Ae = je(1432);
    const we = 6e5;
    class fe extends Error {
      constructor() {
        super(...arguments), this.name = ae.discordLoginCancelledErrorName
      }
    }
    class Ne {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = Me.k[Ae.c.clientEnvironment];
        const ee = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (Qe => {
          var je;
          if (Qe.origin !== ee || "oauth_authentication_discord" !== (null === (je = Qe.data) || void 0 === je ? void 0 : je.type)) return;
          if ("string" !== typeof Qe.data.code || !Qe.data.code) return void this.failPopup(new fe("Discord authentication was cancelled on Discord"));
          const le = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === le || void 0 === le || le(Qe.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(ee) {
        var Qe;
        const je = this.popupWindowPromiseReject;
        null === (Qe = this.popupWindow) || void 0 === Qe || Qe.close(), this.resetPopupState(), null === je || void 0 === je || je(ee)
      }
      openDiscordOAuthWindow() {
        const ee = Ae.c.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ee}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((ee, Qe) => {
          ie.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((je => {
            !0 === je ? ee() : Qe(new fe("Discord login was cancelled"))
          })).catch(Qe)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const ee = new Promise(((ee, Qe) => {
          this.popupWindowPromiseResolve = ee, this.popupWindowPromiseReject = Qe
        }));
        return this.popupWindowPromise = ee, re.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), we), this.openPopup(ee).catch((Qe => {
          this.popupWindowPromise === ee && this.failPopup(Qe instanceof Error ? Qe : new Error(String(Qe)))
        })), ee
      }
      async openPopup(ee) {
        let Qe = this.openDiscordOAuthWindow();
        if (!Qe) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== ee) return;
          Qe = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", Qe), !Qe) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = Qe;
        const je = window.setInterval((() => {
          Qe.closed && this.popupWindowPromise === ee && (window.clearInterval(je), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === ee && this.failPopup(new fe("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = je
      }
      async exchangeAuthorizationCodeForAccessToken(ee, Qe) {
        const {
          accessToken: je,
          refreshToken: le
        } = await ne()((async () => await (0, ae.postJsonWithMetricsCookiesAndJsonResponse)(`${Ye.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: ee,
          bloxdClientEnvironment: Ae.c.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, Qe.getMetricsCookies()).catch(Ke.f)), {
          retries: 3
        });
        return re.c.setItem(this.bloxdDiscordRefreshTokenKey, le), je
      }
      hasCurrentUser() {
        const ee = re.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, oe.F)(ee)
      }
      async getCurrentUser(ee) {
        const Qe = re.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!Qe) return null;
        let je;
        try {
          const le = await ne()((async () => {
            try {
              return await (0, ae.postJsonWithMetricsCookiesAndJsonResponse)(`${Ye.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: Qe
              }, {
                retries: 0
              }, ee.getMetricsCookies())
            } catch (je) {
              if (Pe(je)) throw new(ne().AbortError)(je);
              (0, Ke.f)(je)
            }
          }), {
            retries: 3
          });
          je = le.accessToken, re.c.setItem(this.bloxdDiscordRefreshTokenKey, le.refreshToken)
        } catch (le) {
          if (Pe(le)) return re.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, Ke.e)(le)) throw le;
          return console.error("Failed to refresh Discord access token:", le), null
        }
        return {
          accessToken: je
        }
      }
      signOut() {
        this.failPopup(new fe("Signed out of Discord during login")), re.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function Pe(ee) {
      return ee instanceof le.c && 435 === ee.httpCode && !(0, Ke.e)(ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);