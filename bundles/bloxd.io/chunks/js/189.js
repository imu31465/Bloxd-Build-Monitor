export const id = 189;
export const ids = [189];
export const modules = {
  9559: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      f: () => BY
    });
    var lY = bY(105);
    const HY = "AW-16469618203",
      vY = !(0, lY.isMobileApp)();

    function qY() {
      vY && window.gtag("config", HY)
    }

    function BY() {
      vY && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${HY}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  9555: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      BloxdFirebaseSdk: () => CY
    });
    var lY = bY(1233),
      HY = bY(5628),
      vY = bY(9559),
      qY = bY(118),
      BY = bY(105),
      VY = bY(2235),
      yY = bY(2713);
    const pY = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var ZY = bY(2345),
      fY = bY(2274);
    class CY {
      constructor() {}
      static async setup() {
        try {
          return await CY.setupInternal()
        } catch (YY) {
          return console.error("Failed to setup Firebase SDK:", YY), null
        }
      }
      static async setupInternal() {
        const YY = await Promise.all([bY.e(325), bY.e(324)]).then((() => bY(43090))),
          QY = await Promise.all([bY.e(325), bY.e(326)]).then((() => bY(43122))),
          oY = await Promise.all([bY.e(325), bY.e(327)]).then((() => bY(43129))),
          FY = YY.initializeApp({
            ...pY,
            measurementId: HY.bloxdGa4MeasurementId
          });
        (0, HY.setUpGtag)(), window.gtag("config", HY.bloxdGa4MeasurementId), (0, HY.markBloxdGa4Configured)(), (0, vY.d)();
        const xY = QY.getAnalytics(FY),
          KY = {
            portal: qY.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        QY.setUserProperties(xY, KY);
        const eY = oY.initializeAuth(FY, {
          persistence: [oY.indexedDBLocalPersistence, oY.browserLocalPersistence, oY.browserSessionPersistence],
          popupRedirectResolver: (0, BY.isMobileApp)() ? void 0 : oY.browserPopupRedirectResolver
        });
        oY.useDeviceLanguage(eY);
        const DY = new oY.GoogleAuthProvider;
        DY.setCustomParameters({
          prompt: "select_account"
        });
        const GY = new oY.OAuthProvider(lY.i[lY.b.APPLE]),
          AY = new oY.OAuthProvider(lY.i[lY.b.MICROSOFT]);
        AY.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const LY = {
          [lY.b.GOOGLE]: DY,
          [lY.b.APPLE]: GY,
          [lY.b.MICROSOFT]: AY
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((YY => {
          const QY = oY.onIdTokenChanged(eY, (bY => {
            QY(), YY()
          }))
        }));
        const mY = async YY => {
          const QY = eY.currentUser;
          return null !== QY && (await QY.getIdTokenResult(!1)).signInProvider === lY.i[YY] ? QY : null
        }, PY = async YY => {
          var QY;
          const bY = await mY(YY);
          if (null === bY) return null;
          const HY = bY.providerData.find((QY => QY.providerId === lY.i[YY]));
          return null !== (QY = null === HY || void 0 === HY ? void 0 : HY.email) && void 0 !== QY ? QY : bY.email
        };
        class rY extends CY {
          setUserProperties(YY) {
            QY.setUserProperties(xY, YY)
          }
          onIdTokenChanged(YY) {
            oY.onIdTokenChanged(eY, YY)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(YY) {
            var QY;
            const bY = await oY.signInWithPopup(eY, LY[YY]);
            return null !== (QY = null === bY || void 0 === bY ? void 0 : bY.user) && void 0 !== QY ? QY : null
          }
          async getCurrentUser(YY) {
            return await mY(YY)
          }
          async getCurrentUserEmail(YY) {
            return await PY(YY)
          }
          async signOut(YY) {
            null !== await this.getCurrentUser(YY) && await oY.signOut(eY)
          }
        }
        async function jY(YY, QY) {
          const bY = await VY.appBridge.request(`${YY}.${QY}`, {});
          if (null === bY) return null;
          const lY = "google" === YY ? oY.GoogleAuthProvider.credential(bY.idToken) : GY.credential({
            idToken: bY.idToken
          });
          return (await oY.signInWithCredential(eY, lY)).user
        }
        class cY extends CY {
          setUserProperties(YY) {
            QY.setUserProperties(xY, YY)
          }
          onIdTokenChanged(YY) {
            oY.onIdTokenChanged(eY, YY)
          }
          canSignIn(YY) {
            return null !== (0, yY.c)(YY)
          }
          async signInWithPopup(YY) {
            const QY = (0, yY.c)(YY);
            if (null === QY) return console.warn(`The app can't sign in with ${YY}; check canSignIn first`), null;
            try {
              return await jY(QY, "signIn")
            } catch (bY) {
              if (bY instanceof fY.e && "timeout" === bY.code) return null;
              throw (0, ZY.reportClientError)("login_failed", bY, `app_${QY}`), bY
            }
          }
          async getCurrentUser(YY) {
            const QY = await mY(YY);
            if (null !== QY) return QY;
            const bY = (0, yY.c)(YY);
            if (null === bY) return null;
            try {
              return await jY(bY, "getCurrentUser")
            } catch (lY) {
              return console.error(`Failed to get the current ${YY} user from the app:`, lY), null
            }
          }
          async getCurrentUserEmail(YY) {
            return await PY(YY)
          }
          async signOut(YY) {
            const QY = (0, yY.c)(YY);
            null !== QY && VY.appBridge.request(`${QY}.signOut`, {}).catch((QY => {
              console.error(`Failed to sign out of ${YY} in the app:`, QY)
            })), null !== await mY(YY) && await oY.signOut(eY)
          }
        }
        return (0, BY.isMobileApp)() ? (await VY.appBridge.ready, new cY) : new rY
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);