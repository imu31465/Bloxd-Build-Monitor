export const id = 188;
export const ids = [188];
export const modules = {
  9399: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      BloxdDiscordSDK: () => ip,
      DiscordLoginCancelledError: () => Cp,
      discordPopupTimeoutMs: () => qp
    });
    var Zp = gp(762),
      Tp = gp(430),
      zp = gp(1446),
      Op = gp(1467),
      Dp = gp.n(Op),
      ap = gp(1531),
      Bp = gp(33),
      Ip = gp(776),
      lp = gp(2487),
      bp = gp(1840),
      jp = gp(1536);
    const qp = 6e5;
    class Cp extends Error {
      constructor() {
        super(...arguments), this.name = zp.discordLoginCancelledErrorName
      }
    }
    class ip {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = Tp.r[jp.e.clientEnvironment];
        const pp = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (op => {
          var gp;
          if (op.origin !== pp || "oauth_authentication_discord" !== (null === (gp = op.data) || void 0 === gp ? void 0 : gp.type)) return;
          if ("string" !== typeof op.data.code || !op.data.code) return void this.failPopup(new Cp("Discord authentication was cancelled on Discord"));
          const Zp = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === Zp || void 0 === Zp || Zp(op.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(pp) {
        var op;
        const gp = this.popupWindowPromiseReject;
        null === (op = this.popupWindow) || void 0 === op || op.close(), this.resetPopupState(), null === gp || void 0 === gp || gp(pp)
      }
      openDiscordOAuthWindow() {
        const pp = jp.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${pp}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((pp, op) => {
          bp.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((gp => {
            !0 === gp ? pp() : op(new Cp("Discord login was cancelled"))
          })).catch(op)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const pp = new Promise(((pp, op) => {
          this.popupWindowPromiseResolve = pp, this.popupWindowPromiseReject = op
        }));
        return this.popupWindowPromise = pp, Bp.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), qp), this.openPopup(pp).catch((op => {
          this.popupWindowPromise === pp && this.failPopup(op instanceof Error ? op : new Error(String(op)))
        })), pp
      }
      async openPopup(pp) {
        let op = this.openDiscordOAuthWindow();
        if (!op) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== pp) return;
          op = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", op), !op) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = op;
        const gp = window.setInterval((() => {
          op.closed && this.popupWindowPromise === pp && (window.clearInterval(gp), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === pp && this.failPopup(new Cp("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = gp
      }
      async exchangeAuthorizationCodeForAccessToken(pp, op) {
        const {
          accessToken: gp,
          refreshToken: Zp
        } = await Dp()((async () => await (0, zp.postJsonWithMetricsCookiesAndJsonResponse)(`${ap.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: pp,
          bloxdClientEnvironment: jp.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, op.getMetricsCookies()).catch(lp.e)), {
          retries: 3
        });
        return Bp.e.setItem(this.bloxdDiscordRefreshTokenKey, Zp), gp
      }
      hasCurrentUser() {
        const pp = Bp.e.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, Ip.G)(pp)
      }
      async getCurrentUser(pp) {
        const op = Bp.e.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!op) return null;
        let gp;
        try {
          const Zp = await Dp()((async () => {
            try {
              return await (0, zp.postJsonWithMetricsCookiesAndJsonResponse)(`${ap.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: op
              }, {
                retries: 0
              }, pp.getMetricsCookies())
            } catch (gp) {
              if (Up(gp)) throw new(Dp().AbortError)(gp);
              (0, lp.e)(gp)
            }
          }), {
            retries: 3
          });
          gp = Zp.accessToken, Bp.e.setItem(this.bloxdDiscordRefreshTokenKey, Zp.refreshToken)
        } catch (Zp) {
          if (Up(Zp)) return Bp.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, lp.c)(Zp)) throw Zp;
          return console.error("Failed to refresh Discord access token:", Zp), null
        }
        return {
          accessToken: gp
        }
      }
      signOut() {
        this.failPopup(new Cp("Signed out of Discord during login")), Bp.e.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function Up(pp) {
      return pp instanceof Zp.b && 435 === pp.httpCode && !(0, lp.c)(pp)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);