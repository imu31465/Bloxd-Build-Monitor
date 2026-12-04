export const id = 164;
export const ids = [164];
export const modules = {
  8469: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      BloxdDiscordSDK: () => Fs,
      DiscordLoginCancelledError: () => Vs,
      discordPopupTimeoutMs: () => Ls
    });
    var fs = xs(724),
      Bs = xs(443),
      Gs = xs(1339),
      Ys = xs(1357),
      Xs = xs.n(Ys),
      rs = xs(1429),
      Es = xs(31),
      qs = xs(744),
      Ns = xs(2234),
      Ks = xs(1636),
      ws = xs(1437);
    const Ls = 6e5;
    class Vs extends Error {
      constructor() {
        super(...arguments), this.name = Gs.discordLoginCancelledErrorName
      }
    }
    class Fs {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = Bs.o[ws.b.clientEnvironment];
        const ss = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (ds => {
          var xs;
          if (ds.origin !== ss || "oauth_authentication_discord" !== (null === (xs = ds.data) || void 0 === xs ? void 0 : xs.type)) return;
          if ("string" !== typeof ds.data.code || !ds.data.code) return void this.failPopup(new Vs("Discord authentication was cancelled on Discord"));
          const fs = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === fs || void 0 === fs || fs(ds.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(ss) {
        var ds;
        const xs = this.popupWindowPromiseReject;
        null === (ds = this.popupWindow) || void 0 === ds || ds.close(), this.resetPopupState(), null === xs || void 0 === xs || xs(ss)
      }
      openDiscordOAuthWindow() {
        const ss = ws.b.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ss}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((ss, ds) => {
          Ks.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((xs => {
            !0 === xs ? ss() : ds(new Vs("Discord login was cancelled"))
          })).catch(ds)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const ss = new Promise(((ss, ds) => {
          this.popupWindowPromiseResolve = ss, this.popupWindowPromiseReject = ds
        }));
        return this.popupWindowPromise = ss, Es.c.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), Ls), this.openPopup(ss).catch((ds => {
          this.popupWindowPromise === ss && this.failPopup(ds instanceof Error ? ds : new Error(String(ds)))
        })), ss
      }
      async openPopup(ss) {
        let ds = this.openDiscordOAuthWindow();
        if (!ds) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== ss) return;
          ds = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", ds), !ds) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = ds;
        const xs = window.setInterval((() => {
          ds.closed && this.popupWindowPromise === ss && (window.clearInterval(xs), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === ss && this.failPopup(new Vs("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = xs
      }
      async exchangeAuthorizationCodeForAccessToken(ss, ds) {
        const {
          accessToken: xs,
          refreshToken: fs
        } = await Xs()((async () => await (0, Gs.postJsonWithMetricsCookiesAndJsonResponse)(`${rs.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: ss,
          bloxdClientEnvironment: ws.b.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, ds.getMetricsCookies()).catch(Ns.d)), {
          retries: 3
        });
        return Es.c.setItem(this.bloxdDiscordRefreshTokenKey, fs), xs
      }
      hasCurrentUser() {
        const ss = Es.c.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, qs.P)(ss)
      }
      async getCurrentUser(ss) {
        const ds = Es.c.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!ds) return null;
        let xs;
        try {
          const fs = await Xs()((async () => {
            try {
              return await (0, Gs.postJsonWithMetricsCookiesAndJsonResponse)(`${rs.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: ds
              }, {
                retries: 0
              }, ss.getMetricsCookies())
            } catch (xs) {
              if (is(xs)) throw new(Xs().AbortError)(xs);
              (0, Ns.d)(xs)
            }
          }), {
            retries: 3
          });
          xs = fs.accessToken, Es.c.setItem(this.bloxdDiscordRefreshTokenKey, fs.refreshToken)
        } catch (fs) {
          if (is(fs)) return Es.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, Ns.c)(fs)) throw fs;
          return console.error("Failed to refresh Discord access token:", fs), null
        }
        return {
          accessToken: xs
        }
      }
      signOut() {
        this.failPopup(new Vs("Signed out of Discord during login")), Es.c.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function is(ss) {
      return ss instanceof fs.e && 435 === ss.httpCode && !(0, Ns.c)(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);