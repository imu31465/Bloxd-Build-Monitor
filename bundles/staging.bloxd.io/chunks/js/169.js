export const id = 169;
export const ids = [169];
export const modules = {
  8758: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      BloxdDiscordSDK: () => Ix,
      DiscordLoginCancelledError: () => lx,
      discordPopupTimeoutMs: () => Nx
    });
    var Zx = gx(739),
      Px = gx(468),
      Ux = gx(1376),
      bx = gx(1391),
      Fx = gx.n(bx),
      fx = gx(1444),
      zx = gx(47),
      kx = gx(757),
      sx = gx(2292),
      ax = gx(1648),
      wx = gx(1449);
    const Nx = 6e5;
    class lx extends Error {
      constructor() {
        super(...arguments), this.name = Ux.discordLoginCancelledErrorName
      }
    }
    class Ix {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = Px.l[wx.d.clientEnvironment];
        const xx = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (px => {
          var gx;
          if (px.origin !== xx || "oauth_authentication_discord" !== (null === (gx = px.data) || void 0 === gx ? void 0 : gx.type)) return;
          if ("string" !== typeof px.data.code || !px.data.code) return void this.failPopup(new lx("Discord authentication was cancelled on Discord"));
          const Zx = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === Zx || void 0 === Zx || Zx(px.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(xx) {
        var px;
        const gx = this.popupWindowPromiseReject;
        null === (px = this.popupWindow) || void 0 === px || px.close(), this.resetPopupState(), null === gx || void 0 === gx || gx(xx)
      }
      openDiscordOAuthWindow() {
        const xx = wx.d.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${xx}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((xx, px) => {
          ax.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((gx => {
            !0 === gx ? xx() : px(new lx("Discord login was cancelled"))
          })).catch(px)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const xx = new Promise(((xx, px) => {
          this.popupWindowPromiseResolve = xx, this.popupWindowPromiseReject = px
        }));
        return this.popupWindowPromise = xx, zx.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Nx), this.openPopup(xx).catch((px => {
          this.popupWindowPromise === xx && this.failPopup(px instanceof Error ? px : new Error(String(px)))
        })), xx
      }
      async openPopup(xx) {
        let px = this.openDiscordOAuthWindow();
        if (!px) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== xx) return;
          px = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", px), !px) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = px;
        const gx = window.setInterval((() => {
          px.closed && this.popupWindowPromise === xx && (window.clearInterval(gx), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === xx && this.failPopup(new lx("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = gx
      }
      async exchangeAuthorizationCodeForAccessToken(xx, px) {
        const {
          accessToken: gx,
          refreshToken: Zx
        } = await Fx()((async () => await (0, Ux.postJsonWithMetricsCookiesAndJsonResponse)(`${fx.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: xx,
          bloxdClientEnvironment: wx.d.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, px.getMetricsCookies()).catch(sx.e)), {
          retries: 3
        });
        return zx.b.setItem(this.bloxdDiscordRefreshTokenKey, Zx), gx
      }
      hasCurrentUser() {
        const xx = zx.b.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, kx.P)(xx)
      }
      async getCurrentUser(xx) {
        const px = zx.b.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!px) return null;
        let gx;
        try {
          const Zx = await Fx()((async () => {
            try {
              return await (0, Ux.postJsonWithMetricsCookiesAndJsonResponse)(`${fx.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: px
              }, {
                retries: 0
              }, xx.getMetricsCookies())
            } catch (gx) {
              if (cx(gx)) throw new(Fx().AbortError)(gx);
              (0, sx.e)(gx)
            }
          }), {
            retries: 3
          });
          gx = Zx.accessToken, zx.b.setItem(this.bloxdDiscordRefreshTokenKey, Zx.refreshToken)
        } catch (Zx) {
          if (cx(Zx)) return zx.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, sx.b)(Zx)) throw Zx;
          return console.error("Failed to refresh Discord access token:", Zx), null
        }
        return {
          accessToken: gx
        }
      }
      signOut() {
        this.failPopup(new lx("Signed out of Discord during login")), zx.b.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function cx(xx) {
      return xx instanceof Zx.b && 435 === xx.httpCode && !(0, sx.b)(xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);