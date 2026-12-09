export const id = 170;
export const ids = [170];
export const modules = {
  9068: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt,
      e: () => Ut
    });
    var Lt = ht(97);
    const Rt = "AW-16469618203",
      At = !(0, Lt.isMobileApp)();

    function bt() {
      At && window.gtag("config", Rt)
    }

    function Ut() {
      At && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Rt}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  9059: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      BloxdFirebaseSdk: () => Ot
    });
    var Lt = ht(1410),
      Rt = ht(5349),
      At = ht(9068),
      bt = ht(111),
      Ut = ht(97),
      Gt = ht(2102),
      et = ht(2538);
    const kt = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var mt = ht(2215),
      Tt = ht(2132);
    class Ot {
      constructor() {}
      static async setup() {
        try {
          return await Ot.setupInternal()
        } catch (tt) {
          return console.error("Failed to setup Firebase SDK:", tt), null
        }
      }
      static async setupInternal() {
        const tt = await Promise.all([ht.e(343), ht.e(342)]).then((() => ht(45352))),
          pt = await Promise.all([ht.e(343), ht.e(344)]).then((() => ht(45383))),
          rt = await Promise.all([ht.e(343), ht.e(345)]).then((() => ht(45386))),
          ft = tt.initializeApp({
            ...kt,
            measurementId: Rt.bloxdGa4MeasurementId
          });
        (0, Rt.setUpGtag)(), window.gtag("config", Rt.bloxdGa4MeasurementId), (0, Rt.markBloxdGa4Configured)(), (0, At.d)();
        const Kt = pt.getAnalytics(ft),
          it = {
            portal: bt.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        pt.setUserProperties(Kt, it);
        const qt = rt.initializeAuth(ft, {
          persistence: [rt.indexedDBLocalPersistence, rt.browserLocalPersistence, rt.browserSessionPersistence],
          popupRedirectResolver: (0, Ut.isMobileApp)() ? void 0 : rt.browserPopupRedirectResolver
        });
        rt.useDeviceLanguage(qt);
        const ot = new rt.GoogleAuthProvider;
        ot.setCustomParameters({
          prompt: "select_account"
        });
        const It = new rt.OAuthProvider(Lt.g[Lt.d.APPLE]),
          Qt = new rt.OAuthProvider(Lt.g[Lt.d.MICROSOFT]);
        Qt.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Yt = {
          [Lt.d.GOOGLE]: ot,
          [Lt.d.APPLE]: It,
          [Lt.d.MICROSOFT]: Qt
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((tt => {
          const pt = rt.onIdTokenChanged(qt, (ht => {
            pt(), tt()
          }))
        }));
        class Bt extends Ot {
          setUserProperties(tt) {
            pt.setUserProperties(Kt, tt)
          }
          onIdTokenChanged(tt) {
            rt.onIdTokenChanged(qt, tt)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(tt) {
            var pt;
            const ht = await rt.signInWithPopup(qt, Yt[tt]);
            return null !== (pt = null === ht || void 0 === ht ? void 0 : ht.user) && void 0 !== pt ? pt : null
          }
          async getCurrentUser(tt) {
            const pt = qt.currentUser;
            if (!pt) return null;
            const {
              signInProvider: ht
            } = await pt.getIdTokenResult(!1);
            return ht === Lt.g[tt] ? pt : null
          }
          async signOut(tt) {
            null !== await this.getCurrentUser(tt) && await rt.signOut(qt)
          }
        }
        async function Dt(tt, pt) {
          const ht = await Gt.appBridge.request(`${tt}.${pt}`, {});
          if (null === ht) return null;
          const Lt = "google" === tt ? rt.GoogleAuthProvider.credential(ht.idToken) : It.credential({
            idToken: ht.idToken
          });
          return (await rt.signInWithCredential(qt, Lt)).user
        }
        class Mt extends Ot {
          setUserProperties(tt) {
            pt.setUserProperties(Kt, tt)
          }
          onIdTokenChanged(tt) {
            rt.onIdTokenChanged(qt, tt)
          }
          canSignIn(tt) {
            return null !== (0, et.b)(tt)
          }
          async signInWithPopup(tt) {
            const pt = (0, et.b)(tt);
            if (null === pt) return console.warn(`The app can't sign in with ${tt}; check canSignIn first`), null;
            try {
              return await Dt(pt, "signIn")
            } catch (ht) {
              if (ht instanceof Tt.e && "timeout" === ht.code) return null;
              throw (0, mt.reportClientError)("login_failed", ht, `app_${pt}`), ht
            }
          }
          async getCurrentUser(tt) {
            const pt = qt.currentUser;
            if (pt) {
              const {
                signInProvider: ht
              } = await pt.getIdTokenResult(!1);
              if (ht === Lt.g[tt]) return pt
            }
            const ht = (0, et.b)(tt);
            if (null === ht) return null;
            try {
              return await Dt(ht, "getCurrentUser")
            } catch (Rt) {
              return console.error(`Failed to get the current ${tt} user from the app:`, Rt), null
            }
          }
          async signOut(tt) {
            const pt = (0, et.b)(tt);
            null !== pt && Gt.appBridge.request(`${pt}.signOut`, {}).catch((pt => {
              console.error(`Failed to sign out of ${tt} in the app:`, pt)
            }));
            const ht = qt.currentUser;
            if (ht) {
              const {
                signInProvider: pt
              } = await ht.getIdTokenResult(!1);
              pt === Lt.g[tt] && await rt.signOut(qt)
            }
          }
        }
        return (0, Ut.isMobileApp)() ? (await Gt.appBridge.ready, new Mt) : new Bt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);