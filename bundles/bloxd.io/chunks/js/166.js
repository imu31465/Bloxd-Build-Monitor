export const id = 166;
export const ids = [166];
export const modules = {
  7682: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      BloxdFirebaseSdk: () => hX
    });
    var fX = CX(2051),
      aX = CX(4035),
      nX = CX(115),
      AX = CX(104),
      oX = CX(1864),
      iX = CX(2272);
    const LX = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var cX = CX(1961),
      dX = CX(1897);
    class hX {
      constructor() {}
      static async setup() {
        try {
          return await hX.setupInternal()
        } catch (XX) {
          return console.error("Failed to setup Firebase SDK:", XX), null
        }
      }
      static async setupInternal() {
        const XX = await Promise.all([CX.e(304), CX.e(303)]).then((() => CX(42478))),
          RX = await Promise.all([CX.e(304), CX.e(305)]).then((() => CX(42504))),
          PX = await Promise.all([CX.e(304), CX.e(306)]).then((() => CX(42509))),
          GX = XX.initializeApp({
            ...LX,
            measurementId: aX.bloxdGa4MeasurementId
          });
        (0, aX.setUpGtag)(), window.gtag("config", aX.bloxdGa4MeasurementId), (0, aX.markBloxdGa4Configured)(), window.gtag("config", "AW-16469618203");
        const NX = RX.getAnalytics(GX),
          eX = {
            portal: nX.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        RX.setUserProperties(NX, eX);
        const bX = PX.initializeAuth(GX, {
          persistence: [PX.indexedDBLocalPersistence, PX.browserLocalPersistence, PX.browserSessionPersistence],
          popupRedirectResolver: (0, AX.isMobileApp)() ? void 0 : PX.browserPopupRedirectResolver
        });
        PX.useDeviceLanguage(bX);
        const QX = new PX.GoogleAuthProvider;
        QX.setCustomParameters({
          prompt: "select_account"
        });
        const TX = new PX.OAuthProvider(fX.m[fX.e.APPLE]),
          uX = new PX.OAuthProvider(fX.m[fX.e.MICROSOFT]);
        uX.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const jX = {
          [fX.e.GOOGLE]: QX,
          [fX.e.APPLE]: TX,
          [fX.e.MICROSOFT]: uX
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((XX => {
          const RX = PX.onIdTokenChanged(bX, (CX => {
            RX(), XX()
          }))
        }));
        class SX extends hX {
          setUserProperties(XX) {
            RX.setUserProperties(NX, XX)
          }
          onIdTokenChanged(XX) {
            PX.onIdTokenChanged(bX, XX)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(XX) {
            var RX;
            const CX = await PX.signInWithPopup(bX, jX[XX]);
            return null !== (RX = null === CX || void 0 === CX ? void 0 : CX.user) && void 0 !== RX ? RX : null
          }
          async getCurrentUser(XX) {
            const RX = bX.currentUser;
            if (!RX) return null;
            const {
              signInProvider: CX
            } = await RX.getIdTokenResult(!1);
            return CX === fX.m[XX] ? RX : null
          }
          async signOut(XX) {
            null !== await this.getCurrentUser(XX) && await PX.signOut(bX)
          }
        }
        async function zX(XX, RX) {
          const CX = await oX.e.request(`${XX}.${RX}`, {});
          if (null === CX) return null;
          const fX = "google" === XX ? PX.GoogleAuthProvider.credential(CX.idToken) : TX.credential({
            idToken: CX.idToken
          });
          return (await PX.signInWithCredential(bX, fX)).user
        }
        class WX extends hX {
          setUserProperties(XX) {
            RX.setUserProperties(NX, XX)
          }
          onIdTokenChanged(XX) {
            PX.onIdTokenChanged(bX, XX)
          }
          canSignIn(XX) {
            return null !== (0, iX.b)(XX)
          }
          async signInWithPopup(XX) {
            const RX = (0, iX.b)(XX);
            if (null === RX) return console.warn(`The app can't sign in with ${XX}; check canSignIn first`), null;
            try {
              return await zX(RX, "signIn")
            } catch (CX) {
              if (CX instanceof dX.c && "timeout" === CX.code) return null;
              throw (0, cX.reportClientError)("login_failed", CX, `app_${RX}`), CX
            }
          }
          async getCurrentUser(XX) {
            const RX = bX.currentUser;
            if (RX) {
              const {
                signInProvider: CX
              } = await RX.getIdTokenResult(!1);
              if (CX === fX.m[XX]) return RX
            }
            const CX = (0, iX.b)(XX);
            if (null === CX) return null;
            try {
              return await zX(CX, "getCurrentUser")
            } catch (aX) {
              return console.error(`Failed to get the current ${XX} user from the app:`, aX), null
            }
          }
          async signOut(XX) {
            const RX = (0, iX.b)(XX);
            null !== RX && oX.e.request(`${RX}.signOut`, {}).catch((RX => {
              console.error(`Failed to sign out of ${XX} in the app:`, RX)
            }));
            const CX = bX.currentUser;
            if (CX) {
              const {
                signInProvider: RX
              } = await CX.getIdTokenResult(!1);
              RX === fX.m[XX] && await PX.signOut(bX)
            }
          }
        }
        return (0, AX.isMobileApp)() ? (await oX.e.ready, new WX) : new SX
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);