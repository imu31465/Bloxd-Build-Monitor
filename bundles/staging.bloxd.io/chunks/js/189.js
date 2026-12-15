export const id = 189;
export const ids = [189];
export const modules = {
  9303: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      f: () => dO
    });
    var kO = EO(92);
    const LO = "AW-16469618203",
      zO = !(0, kO.isMobileApp)();

    function nO() {
      zO && window.gtag("config", LO)
    }

    function dO() {
      zO && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${LO}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  9299: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      BloxdFirebaseSdk: () => tO
    });
    var kO = EO(1118),
      LO = EO(5509),
      zO = EO(9303),
      nO = EO(104),
      dO = EO(92),
      BO = EO(2096),
      HO = EO(2614);
    const QO = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var hO = EO(2195),
      VO = EO(2126);
    class tO {
      constructor() {}
      static async setup() {
        try {
          return await tO.setupInternal()
        } catch (OO) {
          return console.error("Failed to setup Firebase SDK:", OO), null
        }
      }
      static async setupInternal() {
        const OO = await Promise.all([EO.e(325), EO.e(324)]).then((() => EO(42743))),
          yO = await Promise.all([EO.e(325), EO.e(326)]).then((() => EO(42766))),
          gO = await Promise.all([EO.e(325), EO.e(327)]).then((() => EO(42772))),
          wO = OO.initializeApp({
            ...QO,
            measurementId: LO.bloxdGa4MeasurementId
          });
        (0, LO.setUpGtag)(), window.gtag("config", LO.bloxdGa4MeasurementId), (0, LO.markBloxdGa4Configured)(), (0, zO.e)();
        const bO = yO.getAnalytics(wO),
          DO = {
            portal: nO.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        yO.setUserProperties(bO, DO);
        const UO = gO.initializeAuth(wO, {
          persistence: [gO.indexedDBLocalPersistence, gO.browserLocalPersistence, gO.browserSessionPersistence],
          popupRedirectResolver: (0, dO.isMobileApp)() ? void 0 : gO.browserPopupRedirectResolver
        });
        gO.useDeviceLanguage(UO);
        const RO = new gO.GoogleAuthProvider;
        RO.setCustomParameters({
          prompt: "select_account"
        });
        const KO = new gO.OAuthProvider(kO.k[kO.e.APPLE]),
          cO = new gO.OAuthProvider(kO.k[kO.e.MICROSOFT]);
        cO.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const FO = {
          [kO.e.GOOGLE]: RO,
          [kO.e.APPLE]: KO,
          [kO.e.MICROSOFT]: cO
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((OO => {
          const yO = gO.onIdTokenChanged(UO, (EO => {
            yO(), OO()
          }))
        }));
        const fO = async OO => {
          const yO = UO.currentUser;
          return null !== yO && (await yO.getIdTokenResult(!1)).signInProvider === kO.k[OO] ? yO : null
        }, GO = async OO => {
          var yO;
          const EO = await fO(OO);
          if (null === EO) return null;
          const LO = EO.providerData.find((yO => yO.providerId === kO.k[OO]));
          return null !== (yO = null === LO || void 0 === LO ? void 0 : LO.email) && void 0 !== yO ? yO : EO.email
        };
        class ZO extends tO {
          setUserProperties(OO) {
            yO.setUserProperties(bO, OO)
          }
          onIdTokenChanged(OO) {
            gO.onIdTokenChanged(UO, OO)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(OO) {
            var yO;
            const EO = await gO.signInWithPopup(UO, FO[OO]);
            return null !== (yO = null === EO || void 0 === EO ? void 0 : EO.user) && void 0 !== yO ? yO : null
          }
          async getCurrentUser(OO) {
            return await fO(OO)
          }
          async getCurrentUserEmail(OO) {
            return await GO(OO)
          }
          async signOut(OO) {
            null !== await this.getCurrentUser(OO) && await gO.signOut(UO)
          }
        }
        async function vO(OO, yO) {
          const EO = await BO.appBridge.request(`${OO}.${yO}`, {});
          if (null === EO) return null;
          const kO = "google" === OO ? gO.GoogleAuthProvider.credential(EO.idToken) : KO.credential({
            idToken: EO.idToken
          });
          return (await gO.signInWithCredential(UO, kO)).user
        }
        class JO extends tO {
          setUserProperties(OO) {
            yO.setUserProperties(bO, OO)
          }
          onIdTokenChanged(OO) {
            gO.onIdTokenChanged(UO, OO)
          }
          canSignIn(OO) {
            return null !== (0, HO.e)(OO)
          }
          async signInWithPopup(OO) {
            const yO = (0, HO.e)(OO);
            if (null === yO) return console.warn(`The app can't sign in with ${OO}; check canSignIn first`), null;
            try {
              return await vO(yO, "signIn")
            } catch (EO) {
              if (EO instanceof VO.d && "timeout" === EO.code) return null;
              throw (0, hO.reportClientError)("login_failed", EO, `app_${yO}`), EO
            }
          }
          async getCurrentUser(OO) {
            const yO = await fO(OO);
            if (null !== yO) return yO;
            const EO = (0, HO.e)(OO);
            if (null === EO) return null;
            try {
              return await vO(EO, "getCurrentUser")
            } catch (kO) {
              return console.error(`Failed to get the current ${OO} user from the app:`, kO), null
            }
          }
          async getCurrentUserEmail(OO) {
            return await GO(OO)
          }
          async signOut(OO) {
            const yO = (0, HO.e)(OO);
            null !== yO && BO.appBridge.request(`${yO}.signOut`, {}).catch((yO => {
              console.error(`Failed to sign out of ${OO} in the app:`, yO)
            })), null !== await fO(OO) && await gO.signOut(UO)
          }
        }
        return (0, dO.isMobileApp)() ? (await BO.appBridge.ready, new JO) : new ZO
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);