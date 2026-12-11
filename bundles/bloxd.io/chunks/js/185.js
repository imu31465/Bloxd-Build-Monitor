export const id = 185;
export const ids = [185];
export const modules = {
  9154: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      BloxdDiscordSDK: () => Yx,
      DiscordLoginCancelledError: () => jx,
      discordPopupTimeoutMs: () => Zx
    });
    var Kx = Hx(727),
      rx = Hx(450),
      vx = Hx(1331),
      Bx = Hx(1342),
      ox = Hx.n(Bx),
      fx = Hx(1404),
      cx = Hx(42),
      Tx = Hx(735),
      px = Hx(2321),
      hx = Hx(1662),
      Px = Hx(1407);
    const Zx = 6e5;
    class jx extends Error {
      constructor() {
        super(...arguments), this.name = vx.discordLoginCancelledErrorName
      }
    }
    class Yx {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = rx.q[Px.b.clientEnvironment];
        const xx = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (Ex => {
          var Hx;
          if (Ex.origin !== xx || "oauth_authentication_discord" !== (null === (Hx = Ex.data) || void 0 === Hx ? void 0 : Hx.type)) return;
          if ("string" !== typeof Ex.data.code || !Ex.data.code) return void this.failPopup(new jx("Discord authentication was cancelled on Discord"));
          const Kx = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === Kx || void 0 === Kx || Kx(Ex.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(xx) {
        var Ex;
        const Hx = this.popupWindowPromiseReject;
        null === (Ex = this.popupWindow) || void 0 === Ex || Ex.close(), this.resetPopupState(), null === Hx || void 0 === Hx || Hx(xx)
      }
      openDiscordOAuthWindow() {
        const xx = Px.b.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${xx}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((xx, Ex) => {
          hx.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((Hx => {
            !0 === Hx ? xx() : Ex(new jx("Discord login was cancelled"))
          })).catch(Ex)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const xx = new Promise(((xx, Ex) => {
          this.popupWindowPromiseResolve = xx, this.popupWindowPromiseReject = Ex
        }));
        return this.popupWindowPromise = xx, cx.d.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Zx), this.openPopup(xx).catch((Ex => {
          this.popupWindowPromise === xx && this.failPopup(Ex instanceof Error ? Ex : new Error(String(Ex)))
        })), xx
      }
      async openPopup(xx) {
        let Ex = this.openDiscordOAuthWindow();
        if (!Ex) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== xx) return;
          Ex = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", Ex), !Ex) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = Ex;
        const Hx = window.setInterval((() => {
          Ex.closed && this.popupWindowPromise === xx && (window.clearInterval(Hx), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === xx && this.failPopup(new jx("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = Hx
      }
      async exchangeAuthorizationCodeForAccessToken(xx, Ex) {
        const {
          accessToken: Hx,
          refreshToken: Kx
        } = await ox()((async () => await (0, vx.postJsonWithMetricsCookiesAndJsonResponse)(`${fx.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: xx,
          bloxdClientEnvironment: Px.b.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, Ex.getMetricsCookies()).catch(px.g)), {
          retries: 3
        });
        return cx.d.setItem(this.bloxdDiscordRefreshTokenKey, Kx), Hx
      }
      hasCurrentUser() {
        const xx = cx.d.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Tx.F)(xx)
      }
      async getCurrentUser(xx) {
        const Ex = cx.d.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!Ex) return null;
        let Hx;
        try {
          const Kx = await ox()((async () => {
            try {
              return await (0, vx.postJsonWithMetricsCookiesAndJsonResponse)(`${fx.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: Ex
              }, {
                retries: 0
              }, xx.getMetricsCookies())
            } catch (Hx) {
              if (Sx(Hx)) throw new(ox().AbortError)(Hx);
              (0, px.g)(Hx)
            }
          }), {
            retries: 3
          });
          Hx = Kx.accessToken, cx.d.setItem(this.bloxdDiscordRefreshTokenKey, Kx.refreshToken)
        } catch (Kx) {
          if (Sx(Kx)) return cx.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, px.c)(Kx)) throw Kx;
          return console.error("Failed to refresh Discord access token:", Kx), null
        }
        return {
          accessToken: Hx
        }
      }
      signOut() {
        this.failPopup(new jx("Signed out of Discord during login")), cx.d.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function Sx(xx) {
      return xx instanceof Kx.c && 435 === xx.httpCode && !(0, px.c)(xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);