export const id = 165;
export const ids = [165];
export const modules = {
  7970: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      BloxdDiscordSDK: () => er,
      DiscordLoginCancelledError: () => ar,
      discordPopupTimeoutMs: () => Br
    });
    var pr = tr(160),
      sr = tr(1371),
      Kr = tr(1244),
      Cr = tr(1262),
      br = tr.n(Cr),
      kr = tr(1330),
      Sr = tr(50),
      Rr = tr(674),
      Nr = tr(2125),
      yr = tr(1583),
      qr = tr(1338);
    const Br = 6e5;
    class ar extends Error {
      constructor() {
        super(...arguments), this.name = Kr.discordLoginCancelledErrorName
      }
    }
    class er {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = sr.j[qr.e.clientEnvironment];
        const rr = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (Lr => {
          var tr;
          if (Lr.origin !== rr || "oauth_authentication_discord" !== (null === (tr = Lr.data) || void 0 === tr ? void 0 : tr.type)) return;
          if ("string" !== typeof Lr.data.code || !Lr.data.code) return void this.failPopup(new ar("Discord authentication was cancelled on Discord"));
          const pr = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === pr || void 0 === pr || pr(Lr.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(rr) {
        var Lr;
        const tr = this.popupWindowPromiseReject;
        null === (Lr = this.popupWindow) || void 0 === Lr || Lr.close(), this.resetPopupState(), null === tr || void 0 === tr || tr(rr)
      }
      openDiscordOAuthWindow() {
        const rr = qr.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${rr}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((rr, Lr) => {
          yr.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((tr => {
            !0 === tr ? rr() : Lr(new ar("Discord login was cancelled"))
          })).catch(Lr)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const rr = new Promise(((rr, Lr) => {
          this.popupWindowPromiseResolve = rr, this.popupWindowPromiseReject = Lr
        }));
        return this.popupWindowPromise = rr, Sr.d.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Br), this.openPopup(rr).catch((Lr => {
          this.popupWindowPromise === rr && this.failPopup(Lr instanceof Error ? Lr : new Error(String(Lr)))
        })), rr
      }
      async openPopup(rr) {
        let Lr = this.openDiscordOAuthWindow();
        if (!Lr) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== rr) return;
          Lr = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", Lr), !Lr) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = Lr;
        const tr = window.setInterval((() => {
          Lr.closed && this.popupWindowPromise === rr && (window.clearInterval(tr), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === rr && this.failPopup(new ar("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = tr
      }
      async exchangeAuthorizationCodeForAccessToken(rr, Lr) {
        const {
          accessToken: tr,
          refreshToken: pr
        } = await br()((async () => await (0, Kr.postJsonWithMetricsCookiesAndJsonResponse)(`${kr.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: rr,
          bloxdClientEnvironment: qr.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, Lr.getMetricsCookies()).catch(Nr.g)), {
          retries: 3
        });
        return Sr.d.setItem(this.bloxdDiscordRefreshTokenKey, pr), tr
      }
      hasCurrentUser() {
        const rr = Sr.d.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Rr.R)(rr)
      }
      async getCurrentUser(rr) {
        const Lr = Sr.d.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!Lr) return null;
        let tr;
        try {
          const pr = await br()((async () => {
            try {
              return await (0, Kr.postJsonWithMetricsCookiesAndJsonResponse)(`${kr.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: Lr
              }, {
                retries: 0
              }, rr.getMetricsCookies())
            } catch (tr) {
              if (Zr(tr)) throw new(br().AbortError)(tr);
              (0, Nr.g)(tr)
            }
          }), {
            retries: 3
          });
          tr = pr.accessToken, Sr.d.setItem(this.bloxdDiscordRefreshTokenKey, pr.refreshToken)
        } catch (pr) {
          if (Zr(pr)) return Sr.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, Nr.f)(pr)) throw pr;
          return console.error("Failed to refresh Discord access token:", pr), null
        }
        return {
          accessToken: tr
        }
      }
      signOut() {
        this.failPopup(new ar("Signed out of Discord during login")), Sr.d.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function Zr(rr) {
      return rr instanceof pr.d && 435 === rr.httpCode
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);