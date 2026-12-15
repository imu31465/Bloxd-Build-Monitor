export const id = 196;
export const ids = [196];
export const modules = {
  9622: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      g: () => dD
    });
    var kD = FD(105);
    const sD = "AW-16469618203",
      UD = !(0, kD.isMobileApp)();

    function xD() {
      UD && window.gtag("config", sD)
    }

    function dD() {
      UD && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${sD}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  9618: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      BloxdFirebaseSdk: () => eD
    });
    var kD = FD(1158),
      sD = FD(5698),
      UD = FD(9622),
      xD = FD(121),
      dD = FD(105),
      uD = FD(2235),
      pD = FD(2865);
    const zD = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var jD = FD(2522),
      tD = FD(2268);
    class eD {
      constructor() {}
      static async setup() {
        try {
          return await eD.setupInternal()
        } catch (DD) {
          return console.error("Failed to setup Firebase SDK:", DD), null
        }
      }
      static async setupInternal() {
        const DD = await Promise.all([FD.e(339), FD.e(338)]).then((() => FD(43775))),
          JD = await Promise.all([FD.e(339), FD.e(340)]).then((() => FD(43800))),
          yD = await Promise.all([FD.e(339), FD.e(341)]).then((() => FD(43802))),
          hD = DD.initializeApp({
            ...zD,
            measurementId: sD.bloxdGa4MeasurementId
          });
        (0, sD.setUpGtag)(), window.gtag("config", sD.bloxdGa4MeasurementId), (0, sD.markBloxdGa4Configured)(), (0, UD.e)();
        const rD = JD.getAnalytics(hD),
          GD = {
            portal: xD.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        JD.setUserProperties(rD, GD);
        const BD = yD.initializeAuth(hD, {
          persistence: [yD.indexedDBLocalPersistence, yD.browserLocalPersistence, yD.browserSessionPersistence],
          popupRedirectResolver: (0, dD.isMobileApp)() ? void 0 : yD.browserPopupRedirectResolver
        });
        yD.useDeviceLanguage(BD);
        const LD = new yD.GoogleAuthProvider;
        LD.setCustomParameters({
          prompt: "select_account"
        });
        const SD = new yD.OAuthProvider(kD.h[kD.b.APPLE]),
          fD = new yD.OAuthProvider(kD.h[kD.b.MICROSOFT]);
        fD.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const nD = {
          [kD.b.GOOGLE]: LD,
          [kD.b.APPLE]: SD,
          [kD.b.MICROSOFT]: fD
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((DD => {
          const JD = yD.onIdTokenChanged(BD, (FD => {
            JD(), DD()
          }))
        }));
        const qD = async DD => {
          const JD = BD.currentUser;
          return null !== JD && (await JD.getIdTokenResult(!1)).signInProvider === kD.h[DD] ? JD : null
        }, ID = async DD => {
          var JD;
          const FD = await qD(DD);
          if (null === FD) return null;
          const sD = FD.providerData.find((JD => JD.providerId === kD.h[DD]));
          return null !== (JD = null === sD || void 0 === sD ? void 0 : sD.email) && void 0 !== JD ? JD : FD.email
        };
        class cD extends eD {
          setUserProperties(DD) {
            JD.setUserProperties(rD, DD)
          }
          onIdTokenChanged(DD) {
            yD.onIdTokenChanged(BD, DD)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(DD) {
            var JD;
            const FD = await yD.signInWithPopup(BD, nD[DD]);
            return null !== (JD = null === FD || void 0 === FD ? void 0 : FD.user) && void 0 !== JD ? JD : null
          }
          async getCurrentUser(DD) {
            return await qD(DD)
          }
          async getCurrentUserEmail(DD) {
            return await ID(DD)
          }
          async signOut(DD) {
            null !== await this.getCurrentUser(DD) && await yD.signOut(BD)
          }
        }
        async function CD(DD, JD) {
          const FD = await uD.appBridge.request(`${DD}.${JD}`, {});
          if (null === FD) return null;
          const kD = "google" === DD ? yD.GoogleAuthProvider.credential(FD.idToken) : SD.credential({
            idToken: FD.idToken
          });
          return (await yD.signInWithCredential(BD, kD)).user
        }
        class ZD extends eD {
          setUserProperties(DD) {
            JD.setUserProperties(rD, DD)
          }
          onIdTokenChanged(DD) {
            yD.onIdTokenChanged(BD, DD)
          }
          canSignIn(DD) {
            return null !== (0, pD.d)(DD)
          }
          async signInWithPopup(DD) {
            const JD = (0, pD.d)(DD);
            if (null === JD) return console.warn(`The app can't sign in with ${DD}; check canSignIn first`), null;
            try {
              return await CD(JD, "signIn")
            } catch (FD) {
              if (FD instanceof tD.e && "timeout" === FD.code) return null;
              throw (0, jD.reportClientError)("login_failed", FD, `app_${JD}`), FD
            }
          }
          async getCurrentUser(DD) {
            const JD = await qD(DD);
            if (null !== JD) return JD;
            const FD = (0, pD.d)(DD);
            if (null === FD) return null;
            try {
              return await CD(FD, "getCurrentUser")
            } catch (kD) {
              return console.error(`Failed to get the current ${DD} user from the app:`, kD), null
            }
          }
          async getCurrentUserEmail(DD) {
            return await ID(DD)
          }
          async signOut(DD) {
            const JD = (0, pD.d)(DD);
            null !== JD && uD.appBridge.request(`${JD}.signOut`, {}).catch((JD => {
              console.error(`Failed to sign out of ${DD} in the app:`, JD)
            })), null !== await qD(DD) && await yD.signOut(BD)
          }
        }
        return (0, dD.isMobileApp)() ? (await uD.appBridge.ready, new ZD) : new cD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);