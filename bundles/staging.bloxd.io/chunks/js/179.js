export const id = 179;
export const ids = [179];
export const modules = {
  8943: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      BloxdDiscordSDK: () => Ur,
      DiscordLoginCancelledError: () => Nr,
      discordPopupTimeoutMs: () => Br
    });
    var mr = or(684),
      xr = or(405),
      Vr = or(1270),
      Zr = or(1282),
      dr = or.n(Zr),
      Rr = or(1343),
      gr = or(37),
      Xr = or(699),
      nr = or(2217),
      Sr = or(1604),
      Er = or(1345);
    const Br = 6e5;
    class Nr extends Error {
      constructor() {
        super(...arguments), this.name = Vr.discordLoginCancelledErrorName
      }
    }
    class Ur {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = xr.q[Er.c.clientEnvironment];
        const rr = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (Wr => {
          var or;
          if (Wr.origin !== rr || "oauth_authentication_discord" !== (null === (or = Wr.data) || void 0 === or ? void 0 : or.type)) return;
          if ("string" !== typeof Wr.data.code || !Wr.data.code) return void this.failPopup(new Nr("Discord authentication was cancelled on Discord"));
          const mr = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === mr || void 0 === mr || mr(Wr.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(rr) {
        var Wr;
        const or = this.popupWindowPromiseReject;
        null === (Wr = this.popupWindow) || void 0 === Wr || Wr.close(), this.resetPopupState(), null === or || void 0 === or || or(rr)
      }
      openDiscordOAuthWindow() {
        const rr = Er.c.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${rr}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((rr, Wr) => {
          Sr.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((or => {
            !0 === or ? rr() : Wr(new Nr("Discord login was cancelled"))
          })).catch(Wr)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const rr = new Promise(((rr, Wr) => {
          this.popupWindowPromiseResolve = rr, this.popupWindowPromiseReject = Wr
        }));
        return this.popupWindowPromise = rr, gr.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Br), this.openPopup(rr).catch((Wr => {
          this.popupWindowPromise === rr && this.failPopup(Wr instanceof Error ? Wr : new Error(String(Wr)))
        })), rr
      }
      async openPopup(rr) {
        let Wr = this.openDiscordOAuthWindow();
        if (!Wr) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== rr) return;
          Wr = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", Wr), !Wr) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = Wr;
        const or = window.setInterval((() => {
          Wr.closed && this.popupWindowPromise === rr && (window.clearInterval(or), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === rr && this.failPopup(new Nr("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = or
      }
      async exchangeAuthorizationCodeForAccessToken(rr, Wr) {
        const {
          accessToken: or,
          refreshToken: mr
        } = await dr()((async () => await (0, Vr.postJsonWithMetricsCookiesAndJsonResponse)(`${Rr.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: rr,
          bloxdClientEnvironment: Er.c.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, Wr.getMetricsCookies()).catch(nr.c)), {
          retries: 3
        });
        return gr.c.setItem(this.bloxdDiscordRefreshTokenKey, mr), or
      }
      hasCurrentUser() {
        const rr = gr.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Xr.E)(rr)
      }
      async getCurrentUser(rr) {
        const Wr = gr.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!Wr) return null;
        let or;
        try {
          const mr = await dr()((async () => {
            try {
              return await (0, Vr.postJsonWithMetricsCookiesAndJsonResponse)(`${Rr.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: Wr
              }, {
                retries: 0
              }, rr.getMetricsCookies())
            } catch (or) {
              if (zr(or)) throw new(dr().AbortError)(or);
              (0, nr.c)(or)
            }
          }), {
            retries: 3
          });
          or = mr.accessToken, gr.c.setItem(this.bloxdDiscordRefreshTokenKey, mr.refreshToken)
        } catch (mr) {
          if (zr(mr)) return gr.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, nr.b)(mr)) throw mr;
          return console.error("Failed to refresh Discord access token:", mr), null
        }
        return {
          accessToken: or
        }
      }
      signOut() {
        this.failPopup(new Nr("Signed out of Discord during login")), gr.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function zr(rr) {
      return rr instanceof mr.e && 435 === rr.httpCode && !(0, nr.b)(rr)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);