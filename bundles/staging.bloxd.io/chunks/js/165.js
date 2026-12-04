export const id = 165;
export const ids = [165];
export const modules = {
  8480: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      h: () => Xs
    });
    var fs = xs(117);
    const Bs = "AW-16469618203",
      Gs = !(0, fs.isMobileApp)();

    function Ys() {
      Gs && window.gtag("config", Bs)
    }

    function Xs() {
      Gs && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Bs}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8477: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      BloxdFirebaseSdk: () => ws
    });
    var fs = xs(1412),
      Bs = xs(4644),
      Gs = xs(8480),
      Ys = xs(131),
      Xs = xs(117),
      rs = xs(2037),
      Es = xs(2540);
    const qs = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var Ns = xs(2156),
      Ks = xs(2076);
    class ws {
      constructor() {}
      static async setup() {
        try {
          return await ws.setupInternal()
        } catch (ss) {
          return console.error("Failed to setup Firebase SDK:", ss), null
        }
      }
      static async setupInternal() {
        const ss = await Promise.all([xs.e(331), xs.e(330)]).then((() => xs(44255))),
          ds = await Promise.all([xs.e(331), xs.e(332)]).then((() => xs(44290))),
          Ls = await Promise.all([xs.e(331), xs.e(333)]).then((() => xs(44294))),
          Vs = ss.initializeApp({
            ...qs,
            measurementId: Bs.bloxdGa4MeasurementId
          });
        (0, Bs.setUpGtag)(), window.gtag("config", Bs.bloxdGa4MeasurementId), (0, Bs.markBloxdGa4Configured)(), (0, Gs.e)();
        const Fs = ds.getAnalytics(Vs),
          is = {
            portal: Ys.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        ds.setUserProperties(Fs, is);
        const Os = Ls.initializeAuth(Vs, {
          persistence: [Ls.indexedDBLocalPersistence, Ls.browserLocalPersistence, Ls.browserSessionPersistence],
          popupRedirectResolver: (0, Xs.isMobileApp)() ? void 0 : Ls.browserPopupRedirectResolver
        });
        Ls.useDeviceLanguage(Os);
        const ps = new Ls.GoogleAuthProvider;
        ps.setCustomParameters({
          prompt: "select_account"
        });
        const us = new Ls.OAuthProvider(fs.o[fs.c.APPLE]),
          gs = new Ls.OAuthProvider(fs.o[fs.c.MICROSOFT]);
        gs.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const es = {
          [fs.c.GOOGLE]: ps,
          [fs.c.APPLE]: us,
          [fs.c.MICROSOFT]: gs
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((ss => {
          const ds = Ls.onIdTokenChanged(Os, (xs => {
            ds(), ss()
          }))
        }));
        class Rs extends ws {
          setUserProperties(ss) {
            ds.setUserProperties(Fs, ss)
          }
          onIdTokenChanged(ss) {
            Ls.onIdTokenChanged(Os, ss)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(ss) {
            var ds;
            const xs = await Ls.signInWithPopup(Os, es[ss]);
            return null !== (ds = null === xs || void 0 === xs ? void 0 : xs.user) && void 0 !== ds ? ds : null
          }
          async getCurrentUser(ss) {
            const ds = Os.currentUser;
            if (!ds) return null;
            const {
              signInProvider: xs
            } = await ds.getIdTokenResult(!1);
            return xs === fs.o[ss] ? ds : null
          }
          async signOut(ss) {
            null !== await this.getCurrentUser(ss) && await Ls.signOut(Os)
          }
        }
        async function Ss(ss, ds) {
          const xs = await rs.appBridge.request(`${ss}.${ds}`, {});
          if (null === xs) return null;
          const fs = "google" === ss ? Ls.GoogleAuthProvider.credential(xs.idToken) : us.credential({
            idToken: xs.idToken
          });
          return (await Ls.signInWithCredential(Os, fs)).user
        }
        class bs extends ws {
          setUserProperties(ss) {
            ds.setUserProperties(Fs, ss)
          }
          onIdTokenChanged(ss) {
            Ls.onIdTokenChanged(Os, ss)
          }
          canSignIn(ss) {
            return null !== (0, Es.e)(ss)
          }
          async signInWithPopup(ss) {
            const ds = (0, Es.e)(ss);
            if (null === ds) return console.warn(`The app can't sign in with ${ss}; check canSignIn first`), null;
            try {
              return await Ss(ds, "signIn")
            } catch (xs) {
              if (xs instanceof Ks.b && "timeout" === xs.code) return null;
              throw (0, Ns.reportClientError)("login_failed", xs, `app_${ds}`), xs
            }
          }
          async getCurrentUser(ss) {
            const ds = Os.currentUser;
            if (ds) {
              const {
                signInProvider: xs
              } = await ds.getIdTokenResult(!1);
              if (xs === fs.o[ss]) return ds
            }
            const xs = (0, Es.e)(ss);
            if (null === xs) return null;
            try {
              return await Ss(xs, "getCurrentUser")
            } catch (Bs) {
              return console.error(`Failed to get the current ${ss} user from the app:`, Bs), null
            }
          }
          async signOut(ss) {
            const ds = (0, Es.e)(ss);
            null !== ds && rs.appBridge.request(`${ds}.signOut`, {}).catch((ds => {
              console.error(`Failed to sign out of ${ss} in the app:`, ds)
            }));
            const xs = Os.currentUser;
            if (xs) {
              const {
                signInProvider: ds
              } = await xs.getIdTokenResult(!1);
              ds === fs.o[ss] && await Ls.signOut(Os)
            }
          }
        }
        return (0, Xs.isMobileApp)() ? (await rs.appBridge.ready, new bs) : new Rs
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);