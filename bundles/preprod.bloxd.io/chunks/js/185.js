export const id = 185;
export const ids = [185];
export const modules = {
  9147: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      BloxdDiscordSDK: () => RT,
      DiscordLoginCancelledError: () => FT,
      discordPopupTimeoutMs: () => BT
    });
    var dT = NT(714),
      yT = NT(421),
      rT = NT(1345),
      xT = NT(1363),
      YT = NT.n(xT),
      GT = NT(1424),
      oT = NT(46),
      VT = NT(727),
      hT = NT(2390),
      mT = NT(1720),
      WT = NT(1432);
    const BT = 6e5;
    class FT extends Error {
      constructor() {
        super(...arguments), this.name = rT.discordLoginCancelledErrorName
      }
    }
    class RT {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = yT.n[WT.e.clientEnvironment];
        const TT = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (wT => {
          var NT;
          if (wT.origin !== TT || "oauth_authentication_discord" !== (null === (NT = wT.data) || void 0 === NT ? void 0 : NT.type)) return;
          if ("string" !== typeof wT.data.code || !wT.data.code) return void this.failPopup(new FT("Discord authentication was cancelled on Discord"));
          const dT = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === dT || void 0 === dT || dT(wT.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(TT) {
        var wT;
        const NT = this.popupWindowPromiseReject;
        null === (wT = this.popupWindow) || void 0 === wT || wT.close(), this.resetPopupState(), null === NT || void 0 === NT || NT(TT)
      }
      openDiscordOAuthWindow() {
        const TT = WT.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${TT}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((TT, wT) => {
          mT.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((NT => {
            !0 === NT ? TT() : wT(new FT("Discord login was cancelled"))
          })).catch(wT)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const TT = new Promise(((TT, wT) => {
          this.popupWindowPromiseResolve = TT, this.popupWindowPromiseReject = wT
        }));
        return this.popupWindowPromise = TT, oT.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), BT), this.openPopup(TT).catch((wT => {
          this.popupWindowPromise === TT && this.failPopup(wT instanceof Error ? wT : new Error(String(wT)))
        })), TT
      }
      async openPopup(TT) {
        let wT = this.openDiscordOAuthWindow();
        if (!wT) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== TT) return;
          wT = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", wT), !wT) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = wT;
        const NT = window.setInterval((() => {
          wT.closed && this.popupWindowPromise === TT && (window.clearInterval(NT), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === TT && this.failPopup(new FT("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = NT
      }
      async exchangeAuthorizationCodeForAccessToken(TT, wT) {
        const {
          accessToken: NT,
          refreshToken: dT
        } = await YT()((async () => await (0, rT.postJsonWithMetricsCookiesAndJsonResponse)(`${GT.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: TT,
          bloxdClientEnvironment: WT.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, wT.getMetricsCookies()).catch(hT.e)), {
          retries: 3
        });
        return oT.b.setItem(this.bloxdDiscordRefreshTokenKey, dT), NT
      }
      hasCurrentUser() {
        const TT = oT.b.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, VT.s)(TT)
      }
      async getCurrentUser(TT) {
        const wT = oT.b.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!wT) return null;
        let NT;
        try {
          const dT = await YT()((async () => {
            try {
              return await (0, rT.postJsonWithMetricsCookiesAndJsonResponse)(`${GT.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: wT
              }, {
                retries: 0
              }, TT.getMetricsCookies())
            } catch (NT) {
              if (ST(NT)) throw new(YT().AbortError)(NT);
              (0, hT.e)(NT)
            }
          }), {
            retries: 3
          });
          NT = dT.accessToken, oT.b.setItem(this.bloxdDiscordRefreshTokenKey, dT.refreshToken)
        } catch (dT) {
          if (ST(dT)) return oT.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, hT.c)(dT)) throw dT;
          return console.error("Failed to refresh Discord access token:", dT), null
        }
        return {
          accessToken: NT
        }
      }
      signOut() {
        this.failPopup(new FT("Signed out of Discord during login")), oT.b.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function ST(TT) {
      return TT instanceof dT.e && 435 === TT.httpCode && !(0, hT.c)(TT)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);