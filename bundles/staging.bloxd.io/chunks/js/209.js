export const id = 209;
export const ids = [209];
export const modules = {
  10243: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      f: () => Tk
    });
    var rk = jk(117);
    const Yk = "AW-16469618203",
      Qk = !(0, rk.isMobileApp)();

    function wk() {
      Qk && window.gtag("config", Yk)
    }

    function Tk() {
      Qk && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Yk}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  10234: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      BloxdFirebaseSdk: () => Ek
    });
    var rk = jk(1220),
      Yk = jk(5890),
      Qk = jk(10243),
      wk = jk(132),
      Tk = jk(117),
      ck = jk(2324),
      yk = jk(2826);
    const Uk = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var Ak = jk(2421),
      Ck = jk(2352);
    class Ek {
      constructor() {}
      static async setup() {
        try {
          return await Ek.setupInternal()
        } catch (kk) {
          return console.error("Failed to setup Firebase SDK:", kk), null
        }
      }
      static async setupInternal() {
        const kk = await Promise.all([jk.e(347), jk.e(346)]).then((() => jk(43808))),
          Rk = await Promise.all([jk.e(347), jk.e(348)]).then((() => jk(43833))),
          Gk = await Promise.all([jk.e(347), jk.e(349)]).then((() => jk(43840))),
          Lk = kk.initializeApp({
            ...Uk,
            measurementId: Yk.bloxdGa4MeasurementId
          });
        (0, Yk.setUpGtag)(), window.gtag("config", Yk.bloxdGa4MeasurementId), (0, Yk.markBloxdGa4Configured)(), (0, Qk.c)();
        const Dk = Rk.getAnalytics(Lk),
          bk = {
            portal: wk.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        Rk.setUserProperties(Dk, bk);
        const Bk = Gk.initializeAuth(Lk, {
          persistence: [Gk.indexedDBLocalPersistence, Gk.browserLocalPersistence, Gk.browserSessionPersistence],
          popupRedirectResolver: (0, Tk.isMobileApp)() ? void 0 : Gk.browserPopupRedirectResolver
        });
        Gk.useDeviceLanguage(Bk);
        const Ik = new Gk.GoogleAuthProvider;
        Ik.setCustomParameters({
          prompt: "select_account"
        });
        const dk = new Gk.OAuthProvider(rk.k[rk.d.APPLE]),
          lk = new Gk.OAuthProvider(rk.k[rk.d.MICROSOFT]);
        lk.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Sk = {
          [rk.d.GOOGLE]: Ik,
          [rk.d.APPLE]: dk,
          [rk.d.MICROSOFT]: lk
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((kk => {
          const Rk = Gk.onIdTokenChanged(Bk, (jk => {
            Rk(), kk()
          }))
        }));
        const qk = async kk => {
          const Rk = Bk.currentUser;
          return null !== Rk && (await Rk.getIdTokenResult(!1)).signInProvider === rk.k[kk] ? Rk : null
        }, nk = async kk => {
          var Rk;
          const jk = await qk(kk);
          if (null === jk) return null;
          const Yk = jk.providerData.find((Rk => Rk.providerId === rk.k[kk]));
          return null !== (Rk = null === Yk || void 0 === Yk ? void 0 : Yk.email) && void 0 !== Rk ? Rk : jk.email
        };
        class Kk extends Ek {
          setUserProperties(kk) {
            Rk.setUserProperties(Dk, kk)
          }
          onIdTokenChanged(kk) {
            Gk.onIdTokenChanged(Bk, kk)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(kk) {
            var Rk;
            const jk = await Gk.signInWithPopup(Bk, Sk[kk]);
            return null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.user) && void 0 !== Rk ? Rk : null
          }
          async getCurrentUser(kk) {
            return await qk(kk)
          }
          async getCurrentUserEmail(kk) {
            return await nk(kk)
          }
          async signOut(kk) {
            null !== await this.getCurrentUser(kk) && await Gk.signOut(Bk)
          }
        }
        async function ak(kk, Rk) {
          const jk = await ck.appBridge.request(`${kk}.${Rk}`, {});
          if (null === jk) return null;
          const rk = "google" === kk ? Gk.GoogleAuthProvider.credential(jk.idToken) : dk.credential({
            idToken: jk.idToken
          });
          return (await Gk.signInWithCredential(Bk, rk)).user
        }
        class pk extends Ek {
          setUserProperties(kk) {
            Rk.setUserProperties(Dk, kk)
          }
          onIdTokenChanged(kk) {
            Gk.onIdTokenChanged(Bk, kk)
          }
          canSignIn(kk) {
            return null !== (0, yk.b)(kk)
          }
          async signInWithPopup(kk) {
            const Rk = (0, yk.b)(kk);
            if (null === Rk) return console.warn(`The app can't sign in with ${kk}; check canSignIn first`), null;
            try {
              return await ak(Rk, "signIn")
            } catch (jk) {
              if (jk instanceof Ck.e && "timeout" === jk.code) return null;
              throw (0, Ak.reportClientError)("login_failed", jk, `app_${Rk}`), jk
            }
          }
          async getCurrentUser(kk) {
            const Rk = await qk(kk);
            if (null !== Rk) return Rk;
            const jk = (0, yk.b)(kk);
            if (null === jk) return null;
            try {
              return await ak(jk, "getCurrentUser")
            } catch (rk) {
              return console.error(`Failed to get the current ${kk} user from the app:`, rk), null
            }
          }
          async getCurrentUserEmail(kk) {
            return await nk(kk)
          }
          async signOut(kk) {
            const Rk = (0, yk.b)(kk);
            null !== Rk && ck.appBridge.request(`${Rk}.signOut`, {}).catch((Rk => {
              console.error(`Failed to sign out of ${kk} in the app:`, Rk)
            })), null !== await qk(kk) && await Gk.signOut(Bk)
          }
        }
        return (0, Tk.isMobileApp)() ? (await ck.appBridge.ready, new pk) : new Kk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);