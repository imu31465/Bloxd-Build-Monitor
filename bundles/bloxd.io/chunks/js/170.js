export const id = 170;
export const ids = [170];
export const modules = {
  8967: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      g: () => Ks
    });
    var us = Gs(100);
    const ns = "AW-16469618203",
      cs = !(0, us.isMobileApp)();

    function Es() {
      cs && window.gtag("config", ns)
    }

    function Ks() {
      cs && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${ns}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8959: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      BloxdFirebaseSdk: () => xs
    });
    var us = Gs(1375),
      ns = Gs(5306),
      cs = Gs(8967),
      Es = Gs(110),
      Ks = Gs(100),
      bs = Gs(2045),
      os = Gs(2493);
    const Zs = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var Us = Gs(2132),
      Ps = Gs(2066);
    class xs {
      constructor() {}
      static async setup() {
        try {
          return await xs.setupInternal()
        } catch (ss) {
          return console.error("Failed to setup Firebase SDK:", ss), null
        }
      }
      static async setupInternal() {
        const ss = await Promise.all([Gs.e(343), Gs.e(342)]).then((() => Gs(45004))),
          ws = await Promise.all([Gs.e(343), Gs.e(344)]).then((() => Gs(45034))),
          qs = await Promise.all([Gs.e(343), Gs.e(345)]).then((() => Gs(45042))),
          ks = ss.initializeApp({
            ...Zs,
            measurementId: ns.bloxdGa4MeasurementId
          });
        (0, ns.setUpGtag)(), window.gtag("config", ns.bloxdGa4MeasurementId), (0, ns.markBloxdGa4Configured)(), (0, cs.e)();
        const Qs = ws.getAnalytics(ks),
          Ms = {
            portal: Es.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        ws.setUserProperties(Qs, Ms);
        const ls = qs.initializeAuth(ks, {
          persistence: [qs.indexedDBLocalPersistence, qs.browserLocalPersistence, qs.browserSessionPersistence],
          popupRedirectResolver: (0, Ks.isMobileApp)() ? void 0 : qs.browserPopupRedirectResolver
        });
        qs.useDeviceLanguage(ls);
        const Cs = new qs.GoogleAuthProvider;
        Cs.setCustomParameters({
          prompt: "select_account"
        });
        const ms = new qs.OAuthProvider(us.k[us.b.APPLE]),
          gs = new qs.OAuthProvider(us.k[us.b.MICROSOFT]);
        gs.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const rs = {
          [us.b.GOOGLE]: Cs,
          [us.b.APPLE]: ms,
          [us.b.MICROSOFT]: gs
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((ss => {
          const ws = qs.onIdTokenChanged(ls, (Gs => {
            ws(), ss()
          }))
        }));
        class Ds extends xs {
          setUserProperties(ss) {
            ws.setUserProperties(Qs, ss)
          }
          onIdTokenChanged(ss) {
            qs.onIdTokenChanged(ls, ss)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(ss) {
            var ws;
            const Gs = await qs.signInWithPopup(ls, rs[ss]);
            return null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.user) && void 0 !== ws ? ws : null
          }
          async getCurrentUser(ss) {
            const ws = ls.currentUser;
            if (!ws) return null;
            const {
              signInProvider: Gs
            } = await ws.getIdTokenResult(!1);
            return Gs === us.k[ss] ? ws : null
          }
          async signOut(ss) {
            null !== await this.getCurrentUser(ss) && await qs.signOut(ls)
          }
        }
        async function ys(ss, ws) {
          const Gs = await bs.appBridge.request(`${ss}.${ws}`, {});
          if (null === Gs) return null;
          const us = "google" === ss ? qs.GoogleAuthProvider.credential(Gs.idToken) : ms.credential({
            idToken: Gs.idToken
          });
          return (await qs.signInWithCredential(ls, us)).user
        }
        class Fs extends xs {
          setUserProperties(ss) {
            ws.setUserProperties(Qs, ss)
          }
          onIdTokenChanged(ss) {
            qs.onIdTokenChanged(ls, ss)
          }
          canSignIn(ss) {
            return null !== (0, os.e)(ss)
          }
          async signInWithPopup(ss) {
            const ws = (0, os.e)(ss);
            if (null === ws) return console.warn(`The app can't sign in with ${ss}; check canSignIn first`), null;
            try {
              return await ys(ws, "signIn")
            } catch (Gs) {
              if (Gs instanceof Ps.e && "timeout" === Gs.code) return null;
              throw (0, Us.reportClientError)("login_failed", Gs, `app_${ws}`), Gs
            }
          }
          async getCurrentUser(ss) {
            const ws = ls.currentUser;
            if (ws) {
              const {
                signInProvider: Gs
              } = await ws.getIdTokenResult(!1);
              if (Gs === us.k[ss]) return ws
            }
            const Gs = (0, os.e)(ss);
            if (null === Gs) return null;
            try {
              return await ys(Gs, "getCurrentUser")
            } catch (ns) {
              return console.error(`Failed to get the current ${ss} user from the app:`, ns), null
            }
          }
          async signOut(ss) {
            const ws = (0, os.e)(ss);
            null !== ws && bs.appBridge.request(`${ws}.signOut`, {}).catch((ws => {
              console.error(`Failed to sign out of ${ss} in the app:`, ws)
            }));
            const Gs = ls.currentUser;
            if (Gs) {
              const {
                signInProvider: ws
              } = await Gs.getIdTokenResult(!1);
              ws === us.k[ss] && await qs.signOut(ls)
            }
          }
        }
        return (0, Ks.isMobileApp)() ? (await bs.appBridge.ready, new Fs) : new Ds
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);