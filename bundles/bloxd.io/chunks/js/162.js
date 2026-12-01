export const id = 162;
export const ids = [162];
export const modules = {
  8025: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      BloxdFirebaseSdk: () => ix
    });
    var rx = Ox(1356),
      Kx = Ox(4259),
      hx = Ox(107),
      cx = Ox(99),
      Jx = Ox(2033),
      tx = Ox(2448);
    const Sx = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var Dx = Ox(2119),
      ox = Ox(2056);
    class ix {
      constructor() {}
      static async setup() {
        try {
          return await ix.setupInternal()
        } catch (xx) {
          return console.error("Failed to setup Firebase SDK:", xx), null
        }
      }
      static async setupInternal() {
        const xx = await Promise.all([Ox.e(310), Ox.e(309)]).then((() => Ox(43257))),
          Hx = await Promise.all([Ox.e(310), Ox.e(311)]).then((() => Ox(43276))),
          Xx = await Promise.all([Ox.e(310), Ox.e(312)]).then((() => Ox(43278))),
          Ix = xx.initializeApp({
            ...Sx,
            measurementId: Kx.bloxdGa4MeasurementId
          });
        (0, Kx.setUpGtag)(), window.gtag("config", Kx.bloxdGa4MeasurementId), (0, Kx.markBloxdGa4Configured)(), window.gtag("config", "AW-16469618203");
        const jx = Hx.getAnalytics(Ix),
          Nx = {
            portal: hx.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        Hx.setUserProperties(jx, Nx);
        const Ax = Xx.initializeAuth(Ix, {
          persistence: [Xx.indexedDBLocalPersistence, Xx.browserLocalPersistence, Xx.browserSessionPersistence],
          popupRedirectResolver: (0, cx.isMobileApp)() ? void 0 : Xx.browserPopupRedirectResolver
        });
        Xx.useDeviceLanguage(Ax);
        const fx = new Xx.GoogleAuthProvider;
        fx.setCustomParameters({
          prompt: "select_account"
        });
        const Tx = new Xx.OAuthProvider(rx.g[rx.b.APPLE]),
          ax = new Xx.OAuthProvider(rx.g[rx.b.MICROSOFT]);
        ax.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Px = {
          [rx.b.GOOGLE]: fx,
          [rx.b.APPLE]: Tx,
          [rx.b.MICROSOFT]: ax
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((xx => {
          const Hx = Xx.onIdTokenChanged(Ax, (Ox => {
            Hx(), xx()
          }))
        }));
        class zx extends ix {
          setUserProperties(xx) {
            Hx.setUserProperties(jx, xx)
          }
          onIdTokenChanged(xx) {
            Xx.onIdTokenChanged(Ax, xx)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(xx) {
            var Hx;
            const Ox = await Xx.signInWithPopup(Ax, Px[xx]);
            return null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.user) && void 0 !== Hx ? Hx : null
          }
          async getCurrentUser(xx) {
            const Hx = Ax.currentUser;
            if (!Hx) return null;
            const {
              signInProvider: Ox
            } = await Hx.getIdTokenResult(!1);
            return Ox === rx.g[xx] ? Hx : null
          }
          async signOut(xx) {
            null !== await this.getCurrentUser(xx) && await Xx.signOut(Ax)
          }
        }
        async function Wx(xx, Hx) {
          const Ox = await Jx.c.request(`${xx}.${Hx}`, {});
          if (null === Ox) return null;
          const rx = "google" === xx ? Xx.GoogleAuthProvider.credential(Ox.idToken) : Tx.credential({
            idToken: Ox.idToken
          });
          return (await Xx.signInWithCredential(Ax, rx)).user
        }
        class Yx extends ix {
          setUserProperties(xx) {
            Hx.setUserProperties(jx, xx)
          }
          onIdTokenChanged(xx) {
            Xx.onIdTokenChanged(Ax, xx)
          }
          canSignIn(xx) {
            return null !== (0, tx.b)(xx)
          }
          async signInWithPopup(xx) {
            const Hx = (0, tx.b)(xx);
            if (null === Hx) return console.warn(`The app can't sign in with ${xx}; check canSignIn first`), null;
            try {
              return await Wx(Hx, "signIn")
            } catch (Ox) {
              if (Ox instanceof ox.b && "timeout" === Ox.code) return null;
              throw (0, Dx.reportClientError)("login_failed", Ox, `app_${Hx}`), Ox
            }
          }
          async getCurrentUser(xx) {
            const Hx = Ax.currentUser;
            if (Hx) {
              const {
                signInProvider: Ox
              } = await Hx.getIdTokenResult(!1);
              if (Ox === rx.g[xx]) return Hx
            }
            const Ox = (0, tx.b)(xx);
            if (null === Ox) return null;
            try {
              return await Wx(Ox, "getCurrentUser")
            } catch (Kx) {
              return console.error(`Failed to get the current ${xx} user from the app:`, Kx), null
            }
          }
          async signOut(xx) {
            const Hx = (0, tx.b)(xx);
            null !== Hx && Jx.c.request(`${Hx}.signOut`, {}).catch((Hx => {
              console.error(`Failed to sign out of ${xx} in the app:`, Hx)
            }));
            const Ox = Ax.currentUser;
            if (Ox) {
              const {
                signInProvider: Hx
              } = await Ox.getIdTokenResult(!1);
              Hx === rx.g[xx] && await Xx.signOut(Ax)
            }
          }
        }
        return (0, cx.isMobileApp)() ? (await Jx.c.ready, new Yx) : new zx
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);