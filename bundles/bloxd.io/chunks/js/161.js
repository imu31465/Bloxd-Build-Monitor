export const id = 161;
export const ids = [161];
export const modules = {
  8022: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      BloxdDiscordSDK: () => Nx,
      DiscordLoginCancelledError: () => jx,
      discordPopupTimeoutMs: () => Ix
    });
    var rx = Ox(170),
      Kx = Ox(1408),
      hx = Ox(1294),
      cx = Ox(1314),
      Jx = Ox.n(cx),
      tx = Ox(1373),
      Sx = Ox(29),
      Dx = Ox(730),
      ox = Ox(2201),
      ix = Ox(1662),
      Xx = Ox(1376);
    const Ix = 6e5;
    class jx extends Error {
      constructor() {
        super(...arguments), this.name = hx.discordLoginCancelledErrorName
      }
    }
    class Nx {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = Kx.o[Xx.e.clientEnvironment];
        const xx = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (Hx => {
          var Ox;
          if (Hx.origin !== xx || "oauth_authentication_discord" !== (null === (Ox = Hx.data) || void 0 === Ox ? void 0 : Ox.type)) return;
          if ("string" !== typeof Hx.data.code || !Hx.data.code) return void this.failPopup(new jx("Discord authentication was cancelled on Discord"));
          const rx = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === rx || void 0 === rx || rx(Hx.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(xx) {
        var Hx;
        const Ox = this.popupWindowPromiseReject;
        null === (Hx = this.popupWindow) || void 0 === Hx || Hx.close(), this.resetPopupState(), null === Ox || void 0 === Ox || Ox(xx)
      }
      openDiscordOAuthWindow() {
        const xx = Xx.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${xx}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((xx, Hx) => {
          ix.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((Ox => {
            !0 === Ox ? xx() : Hx(new jx("Discord login was cancelled"))
          })).catch(Hx)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const xx = new Promise(((xx, Hx) => {
          this.popupWindowPromiseResolve = xx, this.popupWindowPromiseReject = Hx
        }));
        return this.popupWindowPromise = xx, Sx.d.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Ix), this.openPopup(xx).catch((Hx => {
          this.popupWindowPromise === xx && this.failPopup(Hx instanceof Error ? Hx : new Error(String(Hx)))
        })), xx
      }
      async openPopup(xx) {
        let Hx = this.openDiscordOAuthWindow();
        if (!Hx) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== xx) return;
          Hx = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", Hx), !Hx) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = Hx;
        const Ox = window.setInterval((() => {
          Hx.closed && this.popupWindowPromise === xx && (window.clearInterval(Ox), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === xx && this.failPopup(new jx("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = Ox
      }
      async exchangeAuthorizationCodeForAccessToken(xx, Hx) {
        const {
          accessToken: Ox,
          refreshToken: rx
        } = await Jx()((async () => await (0, hx.postJsonWithMetricsCookiesAndJsonResponse)(`${tx.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: xx,
          bloxdClientEnvironment: Xx.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, Hx.getMetricsCookies()).catch(ox.j)), {
          retries: 3
        });
        return Sx.d.setItem(this.bloxdDiscordRefreshTokenKey, rx), Ox
      }
      hasCurrentUser() {
        const xx = Sx.d.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Dx.O)(xx)
      }
      async getCurrentUser(xx) {
        const Hx = Sx.d.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!Hx) return null;
        let Ox;
        try {
          const rx = await Jx()((async () => {
            try {
              return await (0, hx.postJsonWithMetricsCookiesAndJsonResponse)(`${tx.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: Hx
              }, {
                retries: 0
              }, xx.getMetricsCookies())
            } catch (Ox) {
              if (Ax(Ox)) throw new(Jx().AbortError)(Ox);
              (0, ox.j)(Ox)
            }
          }), {
            retries: 3
          });
          Ox = rx.accessToken, Sx.d.setItem(this.bloxdDiscordRefreshTokenKey, rx.refreshToken)
        } catch (rx) {
          if (Ax(rx)) return Sx.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, ox.h)(rx)) throw rx;
          return console.error("Failed to refresh Discord access token:", rx), null
        }
        return {
          accessToken: Ox
        }
      }
      signOut() {
        this.failPopup(new jx("Signed out of Discord during login")), Sx.d.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function Ax(xx) {
      return xx instanceof rx.c && 435 === xx.httpCode
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);