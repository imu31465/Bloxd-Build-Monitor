export const id = 165;
export const ids = [165];
export const modules = {
  8417: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs,
      e: () => gs
    });
    var Ps = qs(90);
    const as = "AW-16469618203",
      Ys = !(0, Ps.isMobileApp)();

    function bs() {
      Ys && window.gtag("config", as)
    }

    function gs() {
      Ys && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${as}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8410: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      BloxdFirebaseSdk: () => os
    });
    var Ps = qs(1459),
      as = qs(4604),
      Ys = qs(8417),
      bs = qs(103),
      gs = qs(90),
      vs = qs(2059),
      Fs = qs(2537);
    const zs = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var Xs = qs(2168),
      ds = qs(2083);
    class os {
      constructor() {}
      static async setup() {
        try {
          return await os.setupInternal()
        } catch (ss) {
          return console.error("Failed to setup Firebase SDK:", ss), null
        }
      }
      static async setupInternal() {
        const ss = await Promise.all([qs.e(330), qs.e(329)]).then((() => qs(44040))),
          Ms = await Promise.all([qs.e(330), qs.e(331)]).then((() => qs(44064))),
          Bs = await Promise.all([qs.e(330), qs.e(332)]).then((() => qs(44070))),
          Os = ss.initializeApp({
            ...zs,
            measurementId: as.bloxdGa4MeasurementId
          });
        (0, as.setUpGtag)(), window.gtag("config", as.bloxdGa4MeasurementId), (0, as.markBloxdGa4Configured)(), (0, Ys.c)();
        const is = Ms.getAnalytics(Os),
          Ds = {
            portal: bs.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        Ms.setUserProperties(is, Ds);
        const ts = Bs.initializeAuth(Os, {
          persistence: [Bs.indexedDBLocalPersistence, Bs.browserLocalPersistence, Bs.browserSessionPersistence],
          popupRedirectResolver: (0, gs.isMobileApp)() ? void 0 : Bs.browserPopupRedirectResolver
        });
        Bs.useDeviceLanguage(ts);
        const Gs = new Bs.GoogleAuthProvider;
        Gs.setCustomParameters({
          prompt: "select_account"
        });
        const Zs = new Bs.OAuthProvider(Ps.k[Ps.b.APPLE]),
          Us = new Bs.OAuthProvider(Ps.k[Ps.b.MICROSOFT]);
        Us.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Qs = {
          [Ps.b.GOOGLE]: Gs,
          [Ps.b.APPLE]: Zs,
          [Ps.b.MICROSOFT]: Us
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((ss => {
          const Ms = Bs.onIdTokenChanged(ts, (qs => {
            Ms(), ss()
          }))
        }));
        class Ws extends os {
          setUserProperties(ss) {
            Ms.setUserProperties(is, ss)
          }
          onIdTokenChanged(ss) {
            Bs.onIdTokenChanged(ts, ss)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(ss) {
            var Ms;
            const qs = await Bs.signInWithPopup(ts, Qs[ss]);
            return null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.user) && void 0 !== Ms ? Ms : null
          }
          async getCurrentUser(ss) {
            const Ms = ts.currentUser;
            if (!Ms) return null;
            const {
              signInProvider: qs
            } = await Ms.getIdTokenResult(!1);
            return qs === Ps.k[ss] ? Ms : null
          }
          async signOut(ss) {
            null !== await this.getCurrentUser(ss) && await Bs.signOut(ts)
          }
        }
        async function Es(ss, Ms) {
          const qs = await vs.appBridge.request(`${ss}.${Ms}`, {});
          if (null === qs) return null;
          const Ps = "google" === ss ? Bs.GoogleAuthProvider.credential(qs.idToken) : Zs.credential({
            idToken: qs.idToken
          });
          return (await Bs.signInWithCredential(ts, Ps)).user
        }
        class cs extends os {
          setUserProperties(ss) {
            Ms.setUserProperties(is, ss)
          }
          onIdTokenChanged(ss) {
            Bs.onIdTokenChanged(ts, ss)
          }
          canSignIn(ss) {
            return null !== (0, Fs.b)(ss)
          }
          async signInWithPopup(ss) {
            const Ms = (0, Fs.b)(ss);
            if (null === Ms) return console.warn(`The app can't sign in with ${ss}; check canSignIn first`), null;
            try {
              return await Es(Ms, "signIn")
            } catch (qs) {
              if (qs instanceof ds.d && "timeout" === qs.code) return null;
              throw (0, Xs.reportClientError)("login_failed", qs, `app_${Ms}`), qs
            }
          }
          async getCurrentUser(ss) {
            const Ms = ts.currentUser;
            if (Ms) {
              const {
                signInProvider: qs
              } = await Ms.getIdTokenResult(!1);
              if (qs === Ps.k[ss]) return Ms
            }
            const qs = (0, Fs.b)(ss);
            if (null === qs) return null;
            try {
              return await Es(qs, "getCurrentUser")
            } catch (as) {
              return console.error(`Failed to get the current ${ss} user from the app:`, as), null
            }
          }
          async signOut(ss) {
            const Ms = (0, Fs.b)(ss);
            null !== Ms && vs.appBridge.request(`${Ms}.signOut`, {}).catch((Ms => {
              console.error(`Failed to sign out of ${ss} in the app:`, Ms)
            }));
            const qs = ts.currentUser;
            if (qs) {
              const {
                signInProvider: Ms
              } = await qs.getIdTokenResult(!1);
              Ms === Ps.k[ss] && await Bs.signOut(ts)
            }
          }
        }
        return (0, gs.isMobileApp)() ? (await vs.appBridge.ready, new cs) : new Ws
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);