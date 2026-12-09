export const id = 169;
export const ids = [169];
export const modules = {
  9055: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      BloxdDiscordSDK: () => Kt,
      DiscordLoginCancelledError: () => ft,
      discordPopupTimeoutMs: () => rt
    });
    var Lt = ht(707),
      Rt = ht(421),
      At = ht(1348),
      bt = ht(1366),
      Ut = ht.n(bt),
      Gt = ht(1429),
      et = ht(39),
      kt = ht(723),
      mt = ht(2276),
      Tt = ht(1631),
      Ot = ht(1432);
    const rt = 6e5;
    class ft extends Error {
      constructor() {
        super(...arguments), this.name = At.discordLoginCancelledErrorName
      }
    }
    class Kt {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = Rt.p[Ot.d.clientEnvironment];
        const tt = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (pt => {
          var ht;
          if (pt.origin !== tt || "oauth_authentication_discord" !== (null === (ht = pt.data) || void 0 === ht ? void 0 : ht.type)) return;
          if ("string" !== typeof pt.data.code || !pt.data.code) return void this.failPopup(new ft("Discord authentication was cancelled on Discord"));
          const Lt = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === Lt || void 0 === Lt || Lt(pt.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(tt) {
        var pt;
        const ht = this.popupWindowPromiseReject;
        null === (pt = this.popupWindow) || void 0 === pt || pt.close(), this.resetPopupState(), null === ht || void 0 === ht || ht(tt)
      }
      openDiscordOAuthWindow() {
        const tt = Ot.d.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${tt}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((tt, pt) => {
          Tt.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((ht => {
            !0 === ht ? tt() : pt(new ft("Discord login was cancelled"))
          })).catch(pt)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const tt = new Promise(((tt, pt) => {
          this.popupWindowPromiseResolve = tt, this.popupWindowPromiseReject = pt
        }));
        return this.popupWindowPromise = tt, et.d.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), rt), this.openPopup(tt).catch((pt => {
          this.popupWindowPromise === tt && this.failPopup(pt instanceof Error ? pt : new Error(String(pt)))
        })), tt
      }
      async openPopup(tt) {
        let pt = this.openDiscordOAuthWindow();
        if (!pt) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== tt) return;
          pt = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", pt), !pt) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = pt;
        const ht = window.setInterval((() => {
          pt.closed && this.popupWindowPromise === tt && (window.clearInterval(ht), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === tt && this.failPopup(new ft("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = ht
      }
      async exchangeAuthorizationCodeForAccessToken(tt, pt) {
        const {
          accessToken: ht,
          refreshToken: Lt
        } = await Ut()((async () => await (0, At.postJsonWithMetricsCookiesAndJsonResponse)(`${Gt.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: tt,
          bloxdClientEnvironment: Ot.d.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, pt.getMetricsCookies()).catch(mt.f)), {
          retries: 3
        });
        return et.d.setItem(this.bloxdDiscordRefreshTokenKey, Lt), ht
      }
      hasCurrentUser() {
        const tt = et.d.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, kt.I)(tt)
      }
      async getCurrentUser(tt) {
        const pt = et.d.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!pt) return null;
        let ht;
        try {
          const Lt = await Ut()((async () => {
            try {
              return await (0, At.postJsonWithMetricsCookiesAndJsonResponse)(`${Gt.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: pt
              }, {
                retries: 0
              }, tt.getMetricsCookies())
            } catch (ht) {
              if (it(ht)) throw new(Ut().AbortError)(ht);
              (0, mt.f)(ht)
            }
          }), {
            retries: 3
          });
          ht = Lt.accessToken, et.d.setItem(this.bloxdDiscordRefreshTokenKey, Lt.refreshToken)
        } catch (Lt) {
          if (it(Lt)) return et.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, mt.d)(Lt)) throw Lt;
          return console.error("Failed to refresh Discord access token:", Lt), null
        }
        return {
          accessToken: ht
        }
      }
      signOut() {
        this.failPopup(new ft("Signed out of Discord during login")), et.d.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function it(tt) {
      return tt instanceof Lt.b && 435 === tt.httpCode && !(0, mt.d)(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);