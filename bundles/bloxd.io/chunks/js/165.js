export const id = 165;
export const ids = [165];
export const modules = {
  7656: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      BloxdDiscordSDK: () => nt,
      DiscordLoginCancelledError: () => Tt,
      discordPopupTimeoutMs: () => It
    });
    var dt = bt(142),
      qt = bt(1254),
      Kt = bt(1145),
      Wt = bt(1160),
      Dt = bt.n(Wt),
      Qt = bt(1215),
      Ct = bt(27),
      Jt = bt(645),
      Vt = bt(1461),
      pt = bt(1218);
    const It = 6e5;
    class Tt extends Error {
      constructor() {
        super(...arguments), this.name = Kt.discordLoginCancelledErrorName
      }
    }
    class nt {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = qt.i[pt.d.clientEnvironment];
        const tt = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (jt => {
          var bt;
          if (jt.origin !== tt || "oauth_authentication_discord" !== (null === (bt = jt.data) || void 0 === bt ? void 0 : bt.type)) return;
          if ("string" !== typeof jt.data.code || !jt.data.code) return void this.failPopup(new Tt("Discord authentication was cancelled on Discord"));
          const dt = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === dt || void 0 === dt || dt(jt.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(tt) {
        var jt;
        const bt = this.popupWindowPromiseReject;
        null === (jt = this.popupWindow) || void 0 === jt || jt.close(), this.resetPopupState(), null === bt || void 0 === bt || bt(tt)
      }
      openDiscordOAuthWindow() {
        const tt = pt.d.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${tt}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((tt, jt) => {
          Vt.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((bt => {
            !0 === bt ? tt() : jt(new Tt("Discord login was cancelled"))
          })).catch(jt)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const tt = new Promise(((tt, jt) => {
          this.popupWindowPromiseResolve = tt, this.popupWindowPromiseReject = jt
        }));
        return this.popupWindowPromise = tt, Ct.d.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), It), this.openPopup(tt).catch((jt => {
          this.popupWindowPromise === tt && this.failPopup(jt instanceof Error ? jt : new Error(String(jt)))
        })), tt
      }
      async openPopup(tt) {
        let jt = this.openDiscordOAuthWindow();
        if (!jt) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== tt) return;
          jt = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", jt), !jt) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = jt;
        const bt = window.setInterval((() => {
          jt.closed && this.popupWindowPromise === tt && (window.clearInterval(bt), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === tt && this.failPopup(new Tt("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = bt
      }
      async exchangeAuthorizationCodeForAccessToken(tt, jt) {
        const {
          accessToken: bt,
          refreshToken: dt
        } = await Dt()((async () => await (0, Kt.postJsonWithMetricsCookiesAndJsonResponse)(`${Qt.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: tt,
          bloxdClientEnvironment: pt.d.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, jt.getMetricsCookies())), {
          retries: 3
        });
        return Ct.d.setItem(this.bloxdDiscordRefreshTokenKey, dt), bt
      }
      hasCurrentUser() {
        const tt = Ct.d.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Jt.C)(tt)
      }
      async getCurrentUser(tt) {
        const jt = Ct.d.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!jt) return null;
        let bt;
        try {
          const dt = await Dt()((async () => {
            try {
              return await (0, Kt.postJsonWithMetricsCookiesAndJsonResponse)(`${Qt.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: jt
              }, {
                retries: 0
              }, tt.getMetricsCookies())
            } catch (bt) {
              if (ot(bt)) throw new(Dt().AbortError)(bt);
              throw bt
            }
          }), {
            retries: 3
          });
          bt = dt.accessToken, Ct.d.setItem(this.bloxdDiscordRefreshTokenKey, dt.refreshToken)
        } catch (dt) {
          return ot(dt) ? (Ct.d.removeItem(this.bloxdDiscordRefreshTokenKey), null) : (console.error("Failed to refresh Discord access token:", dt), null)
        }
        return {
          accessToken: bt
        }
      }
      signOut() {
        this.failPopup(new Tt("Signed out of Discord during login")), Ct.d.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function ot(tt) {
      return tt instanceof dt.e && 435 === tt.httpCode
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);