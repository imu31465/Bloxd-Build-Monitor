export const id = 166;
export const ids = [166];
export const modules = {
  7658: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      BloxdFirebaseSdk: () => pt
    });
    var dt = bt(1977),
      qt = bt(4024),
      Kt = bt(87),
      Wt = bt(75),
      Dt = bt(1819),
      Qt = bt(2185);
    const Ct = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var Jt = bt(1908),
      Vt = bt(1849);
    class pt {
      constructor() {}
      static async setup() {
        try {
          return await pt.setupInternal()
        } catch (tt) {
          return console.error("Failed to setup Firebase SDK:", tt), null
        }
      }
      static async setupInternal() {
        const tt = await Promise.all([bt.e(304), bt.e(303)]).then((() => bt(42339))),
          jt = await Promise.all([bt.e(304), bt.e(305)]).then((() => bt(42371))),
          It = await Promise.all([bt.e(304), bt.e(306)]).then((() => bt(42378))),
          Tt = tt.initializeApp({
            ...Ct,
            measurementId: qt.bloxdGa4MeasurementId
          });
        (0, qt.setUpGtag)(), window.gtag("config", qt.bloxdGa4MeasurementId), (0, qt.markBloxdGa4Configured)(), window.gtag("config", "AW-16469618203");
        const nt = jt.getAnalytics(Tt),
          ot = {
            portal: Kt.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        jt.setUserProperties(nt, ot);
        const rt = It.initializeAuth(Tt, {
          persistence: [It.indexedDBLocalPersistence, It.browserLocalPersistence, It.browserSessionPersistence],
          popupRedirectResolver: (0, Wt.isMobileApp)() ? void 0 : It.browserPopupRedirectResolver
        });
        It.useDeviceLanguage(rt);
        const it = new It.GoogleAuthProvider;
        it.setCustomParameters({
          prompt: "select_account"
        });
        const Rt = new It.OAuthProvider(dt.k[dt.e.APPLE]),
          zt = new It.OAuthProvider(dt.k[dt.e.MICROSOFT]);
        zt.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const lt = {
          [dt.e.GOOGLE]: it,
          [dt.e.APPLE]: Rt,
          [dt.e.MICROSOFT]: zt
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((tt => {
          const jt = It.onIdTokenChanged(rt, (bt => {
            jt(), tt()
          }))
        }));
        class Bt extends pt {
          setUserProperties(tt) {
            jt.setUserProperties(nt, tt)
          }
          onIdTokenChanged(tt) {
            It.onIdTokenChanged(rt, tt)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(tt) {
            var jt;
            const bt = await It.signInWithPopup(rt, lt[tt]);
            return null !== (jt = null === bt || void 0 === bt ? void 0 : bt.user) && void 0 !== jt ? jt : null
          }
          async getCurrentUser(tt) {
            const jt = rt.currentUser;
            if (!jt) return null;
            const {
              signInProvider: bt
            } = await jt.getIdTokenResult(!1);
            return bt === dt.k[tt] ? jt : null
          }
          async signOut(tt) {
            null !== await this.getCurrentUser(tt) && await It.signOut(rt)
          }
        }
        async function Yt(tt, jt) {
          const bt = await Dt.c.request(`${tt}.${jt}`, {});
          if (null === bt) return null;
          const dt = "google" === tt ? It.GoogleAuthProvider.credential(bt.idToken) : Rt.credential({
            idToken: bt.idToken
          });
          return (await It.signInWithCredential(rt, dt)).user
        }
        class Nt extends pt {
          setUserProperties(tt) {
            jt.setUserProperties(nt, tt)
          }
          onIdTokenChanged(tt) {
            It.onIdTokenChanged(rt, tt)
          }
          canSignIn(tt) {
            return null !== (0, Qt.b)(tt)
          }
          async signInWithPopup(tt) {
            const jt = (0, Qt.b)(tt);
            if (null === jt) return console.warn(`The app can't sign in with ${tt}; check canSignIn first`), null;
            try {
              return await Yt(jt, "signIn")
            } catch (bt) {
              if (bt instanceof Vt.c && "timeout" === bt.code) return null;
              throw (0, Jt.reportClientError)("login_failed", bt, `app_${jt}`), bt
            }
          }
          async getCurrentUser(tt) {
            const jt = rt.currentUser;
            if (jt) {
              const {
                signInProvider: bt
              } = await jt.getIdTokenResult(!1);
              if (bt === dt.k[tt]) return jt
            }
            const bt = (0, Qt.b)(tt);
            if (null === bt) return null;
            try {
              return await Yt(bt, "getCurrentUser")
            } catch (qt) {
              return console.error(`Failed to get the current ${tt} user from the app:`, qt), null
            }
          }
          async signOut(tt) {
            const jt = (0, Qt.b)(tt);
            null !== jt && Dt.c.request(`${jt}.signOut`, {}).catch((jt => {
              console.error(`Failed to sign out of ${tt} in the app:`, jt)
            }));
            const bt = rt.currentUser;
            if (bt) {
              const {
                signInProvider: jt
              } = await bt.getIdTokenResult(!1);
              jt === dt.k[tt] && await It.signOut(rt)
            }
          }
        }
        return (0, Wt.isMobileApp)() ? (await Dt.c.ready, new Nt) : new Bt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);