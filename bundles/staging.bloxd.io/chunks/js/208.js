export const id = 208;
export const ids = [208];
export const modules = {
  10512: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      BloxdDiscordSDK: () => aU,
      DiscordLoginCancelledError: () => WU,
      discordPopupTimeoutMs: () => JU
    });
    var nU = eU(769),
      FU = eU(457),
      OU = eU(1475),
      pU = eU(1483),
      KU = eU.n(pU),
      TU = eU(1538),
      wU = eU(32),
      qU = eU(783),
      uU = eU(2578),
      AU = eU(1853),
      lU = eU(1545);
    const JU = 6e5;
    class WU extends Error {
      constructor() {
        super(...arguments), this.name = OU.discordLoginCancelledErrorName
      }
    }
    class aU {
      constructor() {
        this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirectUrl = FU.m[lU.e.clientEnvironment];
        const UU = new URL(this.discordRedirectUrl).origin;
        window.addEventListener("message", (jU => {
          var eU;
          if (jU.origin !== UU || "oauth_authentication_discord" !== (null === (eU = jU.data) || void 0 === eU ? void 0 : eU.type)) return;
          if ("string" !== typeof jU.data.code || !jU.data.code) return void this.failPopup(new WU("Discord authentication was cancelled on Discord"));
          const nU = this.popupWindowPromiseResolve;
          this.resetPopupState(), null === nU || void 0 === nU || nU(jU.data.code)
        }))
      }
      resetPopupState() {
        null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindowPromise = null, this.popupWindow = null
      }
      failPopup(UU) {
        var jU;
        const eU = this.popupWindowPromiseReject;
        null === (jU = this.popupWindow) || void 0 === jU || jU.close(), this.resetPopupState(), null === eU || void 0 === eU || eU(UU)
      }
      openDiscordOAuthWindow() {
        const UU = lU.e.discordClientID;
        return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${UU}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${window.screen.width/2-240}`)
      }
      async showDiscordAuthPrompt() {
        return new Promise(((UU, jU) => {
          AU.NotificationProvider.showPromptPopup({
            title: "Discord Login Required",
            confirmText: "Continue",
            confirmTooltip: "Open Discord login window",
            cancelText: "Cancel",
            cancelTooltip: "Cancel Discord login"
          }).getResult().then((eU => {
            !0 === eU ? UU() : jU(new WU("Discord login was cancelled"))
          })).catch(jU)
        }))
      }
      signInWithPopup() {
        if (null !== this.popupWindowPromise) return this.popupWindowPromise;
        const UU = new Promise(((UU, jU) => {
          this.popupWindowPromiseResolve = UU, this.popupWindowPromiseReject = jU
        }));
        return this.popupWindowPromise = UU, wU.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
          this.failPopup(new Error("Discord authentication timed out"))
        }), JU), this.openPopup(UU).catch((jU => {
          this.popupWindowPromise === UU && this.failPopup(jU instanceof Error ? jU : new Error(String(jU)))
        })), UU
      }
      async openPopup(UU) {
        let jU = this.openDiscordOAuthWindow();
        if (!jU) {
          if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== UU) return;
          jU = this.openDiscordOAuthWindow()
        }
        if (console.log("Discord OAuth window opened:", jU), !jU) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
        this.popupWindow = jU;
        const eU = window.setInterval((() => {
          jU.closed && this.popupWindowPromise === UU && (window.clearInterval(eU), this.popupWindowCheckInterval = null, window.setTimeout((() => {
            this.popupWindowPromise === UU && this.failPopup(new WU("Discord authentication was cancelled - popup window was closed"))
          }), 1e3))
        }), 200);
        this.popupWindowCheckInterval = eU
      }
      async exchangeAuthorizationCodeForAccessToken(UU, jU) {
        const {
          accessToken: eU,
          refreshToken: nU
        } = await KU()((async () => await (0, OU.postJsonWithMetricsCookiesAndJsonResponse)(`${TU.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
          authorizationCode: UU,
          bloxdClientEnvironment: lU.e.clientEnvironment,
          instanceId: null
        }, {
          retries: 0
        }, jU.getMetricsCookies()).catch(uU.f)), {
          retries: 3
        });
        return wU.b.setItem(this.bloxdDiscordRefreshTokenKey, nU), eU
      }
      hasCurrentUser() {
        const UU = wU.b.getItem(this.bloxdDiscordRefreshTokenKey);
        return !(0, qU.I)(UU)
      }
      async getCurrentUser(UU) {
        const jU = wU.b.getItem(this.bloxdDiscordRefreshTokenKey);
        if (!jU) return null;
        let eU;
        try {
          const nU = await KU()((async () => {
            try {
              return await (0, OU.postJsonWithMetricsCookiesAndJsonResponse)(`${TU.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
                refreshToken: jU
              }, {
                retries: 0
              }, UU.getMetricsCookies())
            } catch (eU) {
              if (zU(eU)) throw new(KU().AbortError)(eU);
              (0, uU.f)(eU)
            }
          }), {
            retries: 3
          });
          eU = nU.accessToken, wU.b.setItem(this.bloxdDiscordRefreshTokenKey, nU.refreshToken)
        } catch (nU) {
          if (zU(nU)) return wU.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
          if ((0, uU.c)(nU)) throw nU;
          return console.error("Failed to refresh Discord access token:", nU), null
        }
        return {
          accessToken: eU
        }
      }
      signOut() {
        this.failPopup(new WU("Signed out of Discord during login")), wU.b.removeItem(this.bloxdDiscordRefreshTokenKey)
      }
    }

    function zU(UU) {
      return UU instanceof nU.e && 435 === UU.httpCode && !(0, uU.c)(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);