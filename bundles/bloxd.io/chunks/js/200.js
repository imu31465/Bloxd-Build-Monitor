export const id = 200;
export const ids = [200];
export const modules = {
  9755: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      BloxdDiscordSDK: () => Zw,
      DiscordLoginCancelledError: () => Ew,
      discordPopupTimeoutMs: () => hw
    });
    var Fw = Uw(776),
      Dw = Uw(457),
      uw = Uw(1462),
      jw = Uw(1484),
      pw = Uw.n(jw),
      ow = Uw(1538),
      Lw = Uw(36),
      Kw = Uw(797),
      tw = Uw(2519),
      ew = Uw(1813),
      Qw = Uw(1541);
    const hw = 6e5;
    class Ew extends Error {
      constructor() {
        super(...arguments), this.name = uw.discordLoginCancelledErrorName
      }
    }
    class Zw {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = Dw.n[Qw.b.clientEnvironment];
        const ww = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (Pw => {
          var Uw;
          if (Pw.origin !== ww || "oauth_authentication_discord" !== (null === (Uw = Pw.data) || void 0 === Uw ? void 0 : Uw.type)) return;
          if ("string" !== typeof Pw.data.code || !Pw.data.code) return void this.failPopup(new Ew("Discord authentication was cancelled on Discord"));
          const Fw = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === Fw || void 0 === Fw || Fw(Pw.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(ww) {
        var Pw;
        const Uw = this.popupWindowPromiseReject;
        null === (Pw = this.popupWindow) || void 0 === Pw || Pw.close(), this.resetPopupState(), null === Uw || void 0 === Uw || Uw(ww)
      }
      openDiscordOAuthWindow() {
        const ww = Qw.b.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ww}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((ww, Pw) => {
          ew.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((Uw => {
            !0 === Uw ? ww() : Pw(new Ew("Discord login was cancelled"))
          })).catch(Pw)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const ww = new Promise(((ww, Pw) => {
          this.popupWindowPromiseResolve = ww, this.popupWindowPromiseReject = Pw
        }));
        return this.popupWindowPromise = ww, Lw.d.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), hw), this.openPopup(ww).catch((Pw => {
          this.popupWindowPromise === ww && this.failPopup(Pw instanceof Error ? Pw : new Error(String(Pw)))
        })), ww
      }
      async openPopup(ww) {
        let Pw = this.openDiscordOAuthWindow();
        if (!Pw) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== ww) return;
          Pw = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", Pw), !Pw) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = Pw;
        const Uw = window.setInterval((() => {
          Pw.closed && this.popupWindowPromise === ww && (window.clearInterval(Uw), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === ww && this.failPopup(new Ew("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = Uw
      }
      async exchangeAuthorizationCodeForAccessToken(ww, Pw) {
        const {
          accessToken: Uw,
          refreshToken: Fw
        } = await pw()((async () => await (0, uw.postJsonWithMetricsCookiesAndJsonResponse)(`${ow.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: ww,
          bloxdClientEnvironment: Qw.b.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, Pw.getMetricsCookies()).catch(tw.g)), {
          retries: 3
        });
        return Lw.d.setItem(this.bloxdDiscordRefreshTokenKey, Fw), Uw
      }
      hasCurrentUser() {
        const ww = Lw.d.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Kw.C)(ww)
      }
      async getCurrentUser(ww) {
        const Pw = Lw.d.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!Pw) return null;
        let Uw;
        try {
          const Fw = await pw()((async () => {
            try {
              return await (0, uw.postJsonWithMetricsCookiesAndJsonResponse)(`${ow.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: Pw
              }, {
                retries: 0
              }, ww.getMetricsCookies())
            } catch (Uw) {
              if (gw(Uw)) throw new(pw().AbortError)(Uw);
              (0, tw.g)(Uw)
            }
          }), {
            retries: 3
          });
          Uw = Fw.accessToken, Lw.d.setItem(this.bloxdDiscordRefreshTokenKey, Fw.refreshToken)
        } catch (Fw) {
          if (gw(Fw)) return Lw.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, tw.c)(Fw)) throw Fw;
          return console.error("Failed to refresh Discord access token:", Fw), null
        }
        return {
          accessToken: Uw
        }
      }
      signOut() {
        this.failPopup(new Ew("Signed out of Discord during login")), Lw.d.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function gw(ww) {
      return ww instanceof Fw.d && 435 === ww.httpCode && !(0, tw.c)(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);