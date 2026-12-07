export const id = 169;
export const ids = [169];
export const modules = {
  8724: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      BloxdDiscordSDK: () => kb,
      DiscordLoginCancelledError: () => Tb,
      discordPopupTimeoutMs: () => Gb
    });
    var Yb = Qb(725),
      Vb = Qb(427),
      Hb = Qb(1403),
      Sb = Qb(1420),
      rb = Qb.n(Sb),
      fb = Qb(1484),
      mb = Qb(40),
      Ab = Qb(745),
      Fb = Qb(2304),
      wb = Qb(1694),
      Xb = Qb(1489);
    const Gb = 6e5;
    class Tb extends Error {
      constructor() {
        super(...arguments), this.name = Hb.discordLoginCancelledErrorName
      }
    }
    class kb {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = Vb.p[Xb.b.clientEnvironment];
        const bb = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (Lb => {
          var Qb;
          if (Lb.origin !== bb || "oauth_authentication_discord" !== (null === (Qb = Lb.data) || void 0 === Qb ? void 0 : Qb.type)) return;
          if ("string" !== typeof Lb.data.code || !Lb.data.code) return void this.failPopup(new Tb("Discord authentication was cancelled on Discord"));
          const Yb = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === Yb || void 0 === Yb || Yb(Lb.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(bb) {
        var Lb;
        const Qb = this.popupWindowPromiseReject;
        null === (Lb = this.popupWindow) || void 0 === Lb || Lb.close(), this.resetPopupState(), null === Qb || void 0 === Qb || Qb(bb)
      }
      openDiscordOAuthWindow() {
        const bb = Xb.b.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${bb}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((bb, Lb) => {
          wb.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((Qb => {
            !0 === Qb ? bb() : Lb(new Tb("Discord login was cancelled"))
          })).catch(Lb)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const bb = new Promise(((bb, Lb) => {
          this.popupWindowPromiseResolve = bb, this.popupWindowPromiseReject = Lb
        }));
        return this.popupWindowPromise = bb, mb.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Gb), this.openPopup(bb).catch((Lb => {
          this.popupWindowPromise === bb && this.failPopup(Lb instanceof Error ? Lb : new Error(String(Lb)))
        })), bb
      }
      async openPopup(bb) {
        let Lb = this.openDiscordOAuthWindow();
        if (!Lb) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== bb) return;
          Lb = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", Lb), !Lb) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = Lb;
        const Qb = window.setInterval((() => {
          Lb.closed && this.popupWindowPromise === bb && (window.clearInterval(Qb), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === bb && this.failPopup(new Tb("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = Qb
      }
      async exchangeAuthorizationCodeForAccessToken(bb, Lb) {
        const {
          accessToken: Qb,
          refreshToken: Yb
        } = await rb()((async () => await (0, Hb.postJsonWithMetricsCookiesAndJsonResponse)(`${fb.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: bb,
          bloxdClientEnvironment: Xb.b.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, Lb.getMetricsCookies()).catch(Fb.f)), {
          retries: 3
        });
        return mb.c.setItem(this.bloxdDiscordRefreshTokenKey, Yb), Qb
      }
      hasCurrentUser() {
        const bb = mb.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Ab.I)(bb)
      }
      async getCurrentUser(bb) {
        const Lb = mb.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!Lb) return null;
        let Qb;
        try {
          const Yb = await rb()((async () => {
            try {
              return await (0, Hb.postJsonWithMetricsCookiesAndJsonResponse)(`${fb.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: Lb
              }, {
                retries: 0
              }, bb.getMetricsCookies())
            } catch (Qb) {
              if (ib(Qb)) throw new(rb().AbortError)(Qb);
              (0, Fb.f)(Qb)
            }
          }), {
            retries: 3
          });
          Qb = Yb.accessToken, mb.c.setItem(this.bloxdDiscordRefreshTokenKey, Yb.refreshToken)
        } catch (Yb) {
          if (ib(Yb)) return mb.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, Fb.d)(Yb)) throw Yb;
          return console.error("Failed to refresh Discord access token:", Yb), null
        }
        return {
          accessToken: Qb
        }
      }
      signOut() {
        this.failPopup(new Tb("Signed out of Discord during login")), mb.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function ib(bb) {
      return bb instanceof Yb.c && 435 === bb.httpCode && !(0, Fb.d)(bb)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);