export const id = 209;
export const ids = [209];
export const modules = {
  10365: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      e: () => te
    });
    var Me = Ne(99);
    const qe = "AW-16469618203",
      ye = !(0, Me.isMobileApp)();

    function Ye() {
      ye && window.gtag("config", qe)
    }

    function te() {
      ye && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${qe}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  10363: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      BloxdFirebaseSdk: () => Le
    });
    var Me = Ne(1199),
      qe = Ne(5928),
      ye = Ne(10365),
      Ye = Ne(114),
      te = Ne(99),
      le = Ne(2351),
      se = Ne(2870);
    const Qe = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var xe = Ne(2429),
      Re = Ne(2375);
    class Le {
      constructor() {}
      static async setup() {
        try {
          return await Le.setupInternal()
        } catch (ee) {
          return console.error("Failed to setup Firebase SDK:", ee), null
        }
      }
      static async setupInternal() {
        const ee = await Promise.all([Ne.e(347), Ne.e(346)]).then((() => Ne(43615))),
          Pe = await Promise.all([Ne.e(347), Ne.e(348)]).then((() => Ne(43646))),
          me = await Promise.all([Ne.e(347), Ne.e(349)]).then((() => Ne(43649))),
          he = ee.initializeApp({
            ...Qe,
            measurementId: qe.bloxdGa4MeasurementId
          });
        (0, qe.setUpGtag)(), window.gtag("config", qe.bloxdGa4MeasurementId), (0, qe.markBloxdGa4Configured)(), (0, ye.b)();
        const ue = Pe.getAnalytics(he),
          He = {
            portal: Ye.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        Pe.setUserProperties(ue, He);
        const Xe = me.initializeAuth(he, {
          persistence: [me.indexedDBLocalPersistence, me.browserLocalPersistence, me.browserSessionPersistence],
          popupRedirectResolver: (0, te.isMobileApp)() ? void 0 : me.browserPopupRedirectResolver
        });
        me.useDeviceLanguage(Xe);
        const de = new me.GoogleAuthProvider;
        de.setCustomParameters({
          prompt: "select_account"
        });
        const Ve = new me.OAuthProvider(Me.l[Me.d.APPLE]),
          Fe = new me.OAuthProvider(Me.l[Me.d.MICROSOFT]);
        Fe.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Se = {
          [Me.d.GOOGLE]: de,
          [Me.d.APPLE]: Ve,
          [Me.d.MICROSOFT]: Fe
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((ee => {
          const Pe = me.onIdTokenChanged(Xe, (Ne => {
            Pe(), ee()
          }))
        }));
        const Ze = async ee => {
          const Pe = Xe.currentUser;
          return null !== Pe && (await Pe.getIdTokenResult(!1)).signInProvider === Me.l[ee] ? Pe : null
        }, je = async ee => {
          var Pe;
          const Ne = await Ze(ee);
          if (null === Ne) return null;
          const qe = Ne.providerData.find((Pe => Pe.providerId === Me.l[ee]));
          return null !== (Pe = null === qe || void 0 === qe ? void 0 : qe.email) && void 0 !== Pe ? Pe : Ne.email
        };
        class Ke extends Le {
          setUserProperties(ee) {
            Pe.setUserProperties(ue, ee)
          }
          onIdTokenChanged(ee) {
            me.onIdTokenChanged(Xe, ee)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(ee) {
            var Pe;
            const Ne = await me.signInWithPopup(Xe, Se[ee]);
            return null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.user) && void 0 !== Pe ? Pe : null
          }
          async getCurrentUser(ee) {
            return await Ze(ee)
          }
          async getCurrentUserEmail(ee) {
            return await je(ee)
          }
          async signOut(ee) {
            null !== await this.getCurrentUser(ee) && await me.signOut(Xe)
          }
        }
        async function ze(ee, Pe) {
          const Ne = await le.appBridge.request(`${ee}.${Pe}`, {});
          if (null === Ne) return null;
          const Me = "google" === ee ? me.GoogleAuthProvider.credential(Ne.idToken) : Ve.credential({
            idToken: Ne.idToken
          });
          return (await me.signInWithCredential(Xe, Me)).user
        }
        class We extends Le {
          setUserProperties(ee) {
            Pe.setUserProperties(ue, ee)
          }
          onIdTokenChanged(ee) {
            me.onIdTokenChanged(Xe, ee)
          }
          canSignIn(ee) {
            return null !== (0, se.e)(ee)
          }
          async signInWithPopup(ee) {
            const Pe = (0, se.e)(ee);
            if (null === Pe) return console.warn(`The app can't sign in with ${ee}; check canSignIn first`), null;
            try {
              return await ze(Pe, "signIn")
            } catch (Ne) {
              if (Ne instanceof Re.b && "timeout" === Ne.code) return null;
              throw (0, xe.reportClientError)("login_failed", Ne, `app_${Pe}`), Ne
            }
          }
          async getCurrentUser(ee) {
            const Pe = await Ze(ee);
            if (null !== Pe) return Pe;
            const Ne = (0, se.e)(ee);
            if (null === Ne) return null;
            try {
              return await ze(Ne, "getCurrentUser")
            } catch (Me) {
              return console.error(`Failed to get the current ${ee} user from the app:`, Me), null
            }
          }
          async getCurrentUserEmail(ee) {
            return await je(ee)
          }
          async signOut(ee) {
            const Pe = (0, se.e)(ee);
            null !== Pe && le.appBridge.request(`${Pe}.signOut`, {}).catch((Pe => {
              console.error(`Failed to sign out of ${ee} in the app:`, Pe)
            })), null !== await Ze(ee) && await me.signOut(Xe)
          }
        }
        return (0, te.isMobileApp)() ? (await le.appBridge.ready, new We) : new Ke
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);