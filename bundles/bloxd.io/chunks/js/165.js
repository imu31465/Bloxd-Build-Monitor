export const id = 165;
export const ids = [165];
export const modules = {
  8643: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      d: () => Os
    });
    var ks = ts(91);
    const os = "AW-16469618203",
      Es = !(0, ks.isMobileApp)();

    function Ps() {
      Es && window.gtag("config", os)
    }

    function Os() {
      Es && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${os}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8636: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      BloxdFirebaseSdk: () => qs
    });
    var ks = ts(1419),
      os = ts(4686),
      Es = ts(8643),
      Ps = ts(100),
      Os = ts(91),
      zs = ts(2030),
      hs = ts(2528);
    const ps = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var xs = ts(2126),
      Ds = ts(2057);
    class qs {
      constructor() {}
      static async setup() {
        try {
          return await qs.setupInternal()
        } catch (ss) {
          return console.error("Failed to setup Firebase SDK:", ss), null
        }
      }
      static async setupInternal() {
        const ss = await Promise.all([ts.e(330), ts.e(329)]).then((() => ts(44065))),
          Cs = await Promise.all([ts.e(330), ts.e(331)]).then((() => ts(44088))),
          fs = await Promise.all([ts.e(330), ts.e(332)]).then((() => ts(44095))),
          Hs = ss.initializeApp({
            ...ps,
            measurementId: os.bloxdGa4MeasurementId
          });
        (0, os.setUpGtag)(), window.gtag("config", os.bloxdGa4MeasurementId), (0, os.markBloxdGa4Configured)(), (0, Es.c)();
        const Ts = Cs.getAnalytics(Hs),
          Ms = {
            portal: Ps.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        Cs.setUserProperties(Ts, Ms);
        const ws = fs.initializeAuth(Hs, {
          persistence: [fs.indexedDBLocalPersistence, fs.browserLocalPersistence, fs.browserSessionPersistence],
          popupRedirectResolver: (0, Os.isMobileApp)() ? void 0 : fs.browserPopupRedirectResolver
        });
        fs.useDeviceLanguage(ws);
        const Xs = new fs.GoogleAuthProvider;
        Xs.setCustomParameters({
          prompt: "select_account"
        });
        const As = new fs.OAuthProvider(ks.j[ks.d.APPLE]),
          Ss = new fs.OAuthProvider(ks.j[ks.d.MICROSOFT]);
        Ss.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const us = {
          [ks.d.GOOGLE]: Xs,
          [ks.d.APPLE]: As,
          [ks.d.MICROSOFT]: Ss
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((ss => {
          const Cs = fs.onIdTokenChanged(ws, (ts => {
            Cs(), ss()
          }))
        }));
        class ns extends qs {
          setUserProperties(ss) {
            Cs.setUserProperties(Ts, ss)
          }
          onIdTokenChanged(ss) {
            fs.onIdTokenChanged(ws, ss)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(ss) {
            var Cs;
            const ts = await fs.signInWithPopup(ws, us[ss]);
            return null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.user) && void 0 !== Cs ? Cs : null
          }
          async getCurrentUser(ss) {
            const Cs = ws.currentUser;
            if (!Cs) return null;
            const {
              signInProvider: ts
            } = await Cs.getIdTokenResult(!1);
            return ts === ks.j[ss] ? Cs : null
          }
          async signOut(ss) {
            null !== await this.getCurrentUser(ss) && await fs.signOut(ws)
          }
        }
        async function vs(ss, Cs) {
          const ts = await zs.appBridge.request(`${ss}.${Cs}`, {});
          if (null === ts) return null;
          const ks = "google" === ss ? fs.GoogleAuthProvider.credential(ts.idToken) : As.credential({
            idToken: ts.idToken
          });
          return (await fs.signInWithCredential(ws, ks)).user
        }
        class ls extends qs {
          setUserProperties(ss) {
            Cs.setUserProperties(Ts, ss)
          }
          onIdTokenChanged(ss) {
            fs.onIdTokenChanged(ws, ss)
          }
          canSignIn(ss) {
            return null !== (0, hs.b)(ss)
          }
          async signInWithPopup(ss) {
            const Cs = (0, hs.b)(ss);
            if (null === Cs) return console.warn(`The app can't sign in with ${ss}; check canSignIn first`), null;
            try {
              return await vs(Cs, "signIn")
            } catch (ts) {
              if (ts instanceof Ds.e && "timeout" === ts.code) return null;
              throw (0, xs.reportClientError)("login_failed", ts, `app_${Cs}`), ts
            }
          }
          async getCurrentUser(ss) {
            const Cs = ws.currentUser;
            if (Cs) {
              const {
                signInProvider: ts
              } = await Cs.getIdTokenResult(!1);
              if (ts === ks.j[ss]) return Cs
            }
            const ts = (0, hs.b)(ss);
            if (null === ts) return null;
            try {
              return await vs(ts, "getCurrentUser")
            } catch (os) {
              return console.error(`Failed to get the current ${ss} user from the app:`, os), null
            }
          }
          async signOut(ss) {
            const Cs = (0, hs.b)(ss);
            null !== Cs && zs.appBridge.request(`${Cs}.signOut`, {}).catch((Cs => {
              console.error(`Failed to sign out of ${ss} in the app:`, Cs)
            }));
            const ts = ws.currentUser;
            if (ts) {
              const {
                signInProvider: Cs
              } = await ts.getIdTokenResult(!1);
              Cs === ks.j[ss] && await fs.signOut(ws)
            }
          }
        }
        return (0, Os.isMobileApp)() ? (await zs.appBridge.ready, new ls) : new ns
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);