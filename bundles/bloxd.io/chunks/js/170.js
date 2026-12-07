export const id = 170;
export const ids = [170];
export const modules = {
  8774: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      e: () => Fx
    });
    var Zx = gx(110);
    const Px = "AW-16469618203",
      Ux = !(0, Zx.isMobileApp)();

    function bx() {
      Ux && window.gtag("config", Px)
    }

    function Fx() {
      Ux && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Px}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8766: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      BloxdFirebaseSdk: () => wx
    });
    var Zx = gx(1423),
      Px = gx(5011),
      Ux = gx(8774),
      bx = gx(127),
      Fx = gx(110),
      fx = gx(2087),
      zx = gx(2594);
    const kx = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var sx = gx(2215),
      ax = gx(2119);
    class wx {
      constructor() {}
      static async setup() {
        try {
          return await wx.setupInternal()
        } catch (xx) {
          return console.error("Failed to setup Firebase SDK:", xx), null
        }
      }
      static async setupInternal() {
        const xx = await Promise.all([gx.e(337), gx.e(336)]).then((() => gx(44595))),
          px = await Promise.all([gx.e(337), gx.e(338)]).then((() => gx(44616))),
          Nx = await Promise.all([gx.e(337), gx.e(339)]).then((() => gx(44625))),
          lx = xx.initializeApp({
            ...kx,
            measurementId: Px.bloxdGa4MeasurementId
          });
        (0, Px.setUpGtag)(), window.gtag("config", Px.bloxdGa4MeasurementId), (0, Px.markBloxdGa4Configured)(), (0, Ux.d)();
        const Ix = px.getAnalytics(lx),
          cx = {
            portal: bx.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        px.setUserProperties(Ix, cx);
        const vx = Nx.initializeAuth(lx, {
          persistence: [Nx.indexedDBLocalPersistence, Nx.browserLocalPersistence, Nx.browserSessionPersistence],
          popupRedirectResolver: (0, Fx.isMobileApp)() ? void 0 : Nx.browserPopupRedirectResolver
        });
        Nx.useDeviceLanguage(vx);
        const dx = new Nx.GoogleAuthProvider;
        dx.setCustomParameters({
          prompt: "select_account"
        });
        const Yx = new Nx.OAuthProvider(Zx.i[Zx.d.APPLE]),
          qx = new Nx.OAuthProvider(Zx.i[Zx.d.MICROSOFT]);
        qx.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const hx = {
          [Zx.d.GOOGLE]: dx,
          [Zx.d.APPLE]: Yx,
          [Zx.d.MICROSOFT]: qx
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((xx => {
          const px = Nx.onIdTokenChanged(vx, (gx => {
            px(), xx()
          }))
        }));
        class nx extends wx {
          setUserProperties(xx) {
            px.setUserProperties(Ix, xx)
          }
          onIdTokenChanged(xx) {
            Nx.onIdTokenChanged(vx, xx)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(xx) {
            var px;
            const gx = await Nx.signInWithPopup(vx, hx[xx]);
            return null !== (px = null === gx || void 0 === gx ? void 0 : gx.user) && void 0 !== px ? px : null
          }
          async getCurrentUser(xx) {
            const px = vx.currentUser;
            if (!px) return null;
            const {
              signInProvider: gx
            } = await px.getIdTokenResult(!1);
            return gx === Zx.i[xx] ? px : null
          }
          async signOut(xx) {
            null !== await this.getCurrentUser(xx) && await Nx.signOut(vx)
          }
        }
        async function ox(xx, px) {
          const gx = await fx.appBridge.request(`${xx}.${px}`, {});
          if (null === gx) return null;
          const Zx = "google" === xx ? Nx.GoogleAuthProvider.credential(gx.idToken) : Yx.credential({
            idToken: gx.idToken
          });
          return (await Nx.signInWithCredential(vx, Zx)).user
        }
        class Lx extends wx {
          setUserProperties(xx) {
            px.setUserProperties(Ix, xx)
          }
          onIdTokenChanged(xx) {
            Nx.onIdTokenChanged(vx, xx)
          }
          canSignIn(xx) {
            return null !== (0, zx.d)(xx)
          }
          async signInWithPopup(xx) {
            const px = (0, zx.d)(xx);
            if (null === px) return console.warn(`The app can't sign in with ${xx}; check canSignIn first`), null;
            try {
              return await ox(px, "signIn")
            } catch (gx) {
              if (gx instanceof ax.d && "timeout" === gx.code) return null;
              throw (0, sx.reportClientError)("login_failed", gx, `app_${px}`), gx
            }
          }
          async getCurrentUser(xx) {
            const px = vx.currentUser;
            if (px) {
              const {
                signInProvider: gx
              } = await px.getIdTokenResult(!1);
              if (gx === Zx.i[xx]) return px
            }
            const gx = (0, zx.d)(xx);
            if (null === gx) return null;
            try {
              return await ox(gx, "getCurrentUser")
            } catch (Px) {
              return console.error(`Failed to get the current ${xx} user from the app:`, Px), null
            }
          }
          async signOut(xx) {
            const px = (0, zx.d)(xx);
            null !== px && fx.appBridge.request(`${px}.signOut`, {}).catch((px => {
              console.error(`Failed to sign out of ${xx} in the app:`, px)
            }));
            const gx = vx.currentUser;
            if (gx) {
              const {
                signInProvider: px
              } = await gx.getIdTokenResult(!1);
              px === Zx.i[xx] && await Nx.signOut(vx)
            }
          }
        }
        return (0, Fx.isMobileApp)() ? (await fx.appBridge.ready, new Lx) : new nx
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);