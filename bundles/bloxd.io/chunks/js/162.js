export const id = 162;
export const ids = [162];
export const modules = {
  7879: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      BloxdFirebaseSdk: () => as
    });
    var Ts = fs(1246),
      ws = fs(4183),
      Ds = fs(106),
      Ks = fs(101),
      ls = fs(1854),
      Fs = fs(2275);
    const vs = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var Us = fs(1949),
      Hs = fs(1887);
    class as {
      constructor() {}
      static async setup() {
        try {
          return await as.setupInternal()
        } catch (ss) {
          return console.error("Failed to setup Firebase SDK:", ss), null
        }
      }
      static async setupInternal() {
        const ss = await Promise.all([fs.e(310), fs.e(309)]).then((() => fs(42893))),
          Qs = await Promise.all([fs.e(310), fs.e(311)]).then((() => fs(42922))),
          Bs = await Promise.all([fs.e(310), fs.e(312)]).then((() => fs(42931))),
          Os = ss.initializeApp({
            ...vs,
            measurementId: ws.bloxdGa4MeasurementId
          });
        (0, ws.setUpGtag)(), window.gtag("config", ws.bloxdGa4MeasurementId), (0, ws.markBloxdGa4Configured)(), window.gtag("config", "AW-16469618203");
        const As = Qs.getAnalytics(Os),
          Ms = {
            portal: Ds.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        Qs.setUserProperties(As, Ms);
        const ys = Bs.initializeAuth(Os, {
          persistence: [Bs.indexedDBLocalPersistence, Bs.browserLocalPersistence, Bs.browserSessionPersistence],
          popupRedirectResolver: (0, Ks.isMobileApp)() ? void 0 : Bs.browserPopupRedirectResolver
        });
        Bs.useDeviceLanguage(ys);
        const es = new Bs.GoogleAuthProvider;
        es.setCustomParameters({
          prompt: "select_account"
        });
        const ns = new Bs.OAuthProvider(Ts.i[Ts.e.APPLE]),
          Ns = new Bs.OAuthProvider(Ts.i[Ts.e.MICROSOFT]);
        Ns.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const cs = {
          [Ts.e.GOOGLE]: es,
          [Ts.e.APPLE]: ns,
          [Ts.e.MICROSOFT]: Ns
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((ss => {
          const Qs = Bs.onIdTokenChanged(ys, (fs => {
            Qs(), ss()
          }))
        }));
        class Gs extends as {
          setUserProperties(ss) {
            Qs.setUserProperties(As, ss)
          }
          onIdTokenChanged(ss) {
            Bs.onIdTokenChanged(ys, ss)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(ss) {
            var Qs;
            const fs = await Bs.signInWithPopup(ys, cs[ss]);
            return null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.user) && void 0 !== Qs ? Qs : null
          }
          async getCurrentUser(ss) {
            const Qs = ys.currentUser;
            if (!Qs) return null;
            const {
              signInProvider: fs
            } = await Qs.getIdTokenResult(!1);
            return fs === Ts.i[ss] ? Qs : null
          }
          async signOut(ss) {
            null !== await this.getCurrentUser(ss) && await Bs.signOut(ys)
          }
        }
        async function Cs(ss, Qs) {
          const fs = await ls.e.request(`${ss}.${Qs}`, {});
          if (null === fs) return null;
          const Ts = "google" === ss ? Bs.GoogleAuthProvider.credential(fs.idToken) : ns.credential({
            idToken: fs.idToken
          });
          return (await Bs.signInWithCredential(ys, Ts)).user
        }
        class ks extends as {
          setUserProperties(ss) {
            Qs.setUserProperties(As, ss)
          }
          onIdTokenChanged(ss) {
            Bs.onIdTokenChanged(ys, ss)
          }
          canSignIn(ss) {
            return null !== (0, Fs.b)(ss)
          }
          async signInWithPopup(ss) {
            const Qs = (0, Fs.b)(ss);
            if (null === Qs) return console.warn(`The app can't sign in with ${ss}; check canSignIn first`), null;
            try {
              return await Cs(Qs, "signIn")
            } catch (fs) {
              if (fs instanceof Hs.e && "timeout" === fs.code) return null;
              throw (0, Us.reportClientError)("login_failed", fs, `app_${Qs}`), fs
            }
          }
          async getCurrentUser(ss) {
            const Qs = ys.currentUser;
            if (Qs) {
              const {
                signInProvider: fs
              } = await Qs.getIdTokenResult(!1);
              if (fs === Ts.i[ss]) return Qs
            }
            const fs = (0, Fs.b)(ss);
            if (null === fs) return null;
            try {
              return await Cs(fs, "getCurrentUser")
            } catch (ws) {
              return console.error(`Failed to get the current ${ss} user from the app:`, ws), null
            }
          }
          async signOut(ss) {
            const Qs = (0, Fs.b)(ss);
            null !== Qs && ls.e.request(`${Qs}.signOut`, {}).catch((Qs => {
              console.error(`Failed to sign out of ${ss} in the app:`, Qs)
            }));
            const fs = ys.currentUser;
            if (fs) {
              const {
                signInProvider: Qs
              } = await fs.getIdTokenResult(!1);
              Qs === Ts.i[ss] && await Bs.signOut(ys)
            }
          }
        }
        return (0, Ks.isMobileApp)() ? (await ls.e.ready, new ks) : new Gs
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);