export const id = 216;
export const ids = [216];
export const modules = {
  11306: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      f: () => Gk
    });
    var Xk = Ck(1825),
      Sk = Ck(116);
    const Tk = "AW-16469618203",
      wk = !(0, Sk.isMobileApp)() && !Xk.b;

    function ik() {
      wk && window.gtag("config", Tk)
    }

    function Gk() {
      wk && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Tk}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  11301: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      BloxdFirebaseSdk: () => Kk
    });
    var Xk = Ck(1205),
      Sk = Ck(6394),
      Tk = Ck(11306),
      wk = Ck(129),
      ik = Ck(116),
      Gk = Ck(2421),
      Vk = Ck(2998);
    const Yk = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var dk = Ck(2534),
      uk = Ck(2445);
    class Kk {
      constructor() {}
      static async setup() {
        try {
          return await Kk.setupInternal()
        } catch (kk) {
          return console.error("Failed to setup Firebase SDK:", kk), null
        }
      }
      static async setupInternal() {
        const kk = await Promise.all([Ck.e(343), Ck.e(342)]).then((() => Ck(44578))),
          ek = await Promise.all([Ck.e(343), Ck.e(344)]).then((() => Ck(44603))),
          Qk = await Promise.all([Ck.e(343), Ck.e(345)]).then((() => Ck(44612))),
          Jk = kk.initializeApp({
            ...Yk,
            measurementId: Sk.bloxdGa4MeasurementId
          });
        (0, Sk.setUpGtag)(), window.gtag("config", Sk.bloxdGa4MeasurementId), (0, Sk.markBloxdGa4Configured)(), (0, Tk.b)();
        const Pk = ek.getAnalytics(Jk),
          xk = {
            portal: wk.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        ek.setUserProperties(Pk, xk);
        const ck = Qk.initializeAuth(Jk, {
          persistence: [Qk.indexedDBLocalPersistence, Qk.browserLocalPersistence, Qk.browserSessionPersistence],
          popupRedirectResolver: (0, ik.isMobileApp)() ? void 0 : Qk.browserPopupRedirectResolver
        });
        Qk.useDeviceLanguage(ck);
        const Ak = new Qk.GoogleAuthProvider;
        Ak.setCustomParameters({
          prompt: "select_account"
        });
        const yk = new Qk.OAuthProvider(Xk.h[Xk.e.APPLE]),
          Uk = new Qk.OAuthProvider(Xk.h[Xk.e.MICROSOFT]);
        Uk.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Rk = {
          [Xk.e.GOOGLE]: Ak,
          [Xk.e.APPLE]: yk,
          [Xk.e.MICROSOFT]: Uk
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((kk => {
          const ek = Qk.onIdTokenChanged(ck, (Ck => {
            ek(), kk()
          }))
        }));
        const lk = async kk => {
          const ek = ck.currentUser;
          return null !== ek && (await ek.getIdTokenResult(!1)).signInProvider === Xk.h[kk] ? ek : null
        }, pk = async kk => {
          var ek;
          const Ck = await lk(kk);
          if (null === Ck) return null;
          const Sk = Ck.providerData.find((ek => ek.providerId === Xk.h[kk]));
          return null !== (ek = null === Sk || void 0 === Sk ? void 0 : Sk.email) && void 0 !== ek ? ek : Ck.email
        }, nk = () => {
          const kk = ck.currentUser;
          return async () => {
            var ek;
            (null === (ek = ck.currentUser) || void 0 === ek ? void 0 : ek.uid) !== (null === kk || void 0 === kk ? void 0 : kk.uid) && (await Qk.signOut(ck), null !== kk && await Qk.updateCurrentUser(ck, kk))
          }
        };
        class fk extends Kk {
          setUserProperties(kk) {
            ek.setUserProperties(Pk, kk)
          }
          onIdTokenChanged(kk) {
            Qk.onIdTokenChanged(ck, kk)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(kk) {
            var ek;
            const Ck = await Qk.signInWithPopup(ck, Rk[kk]);
            return null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.user) && void 0 !== ek ? ek : null
          }
          async getCurrentUser(kk) {
            return await lk(kk)
          }
          rememberCurrentUser() {
            return nk()
          }
          async getCurrentUserEmail(kk) {
            return await pk(kk)
          }
          async signOut(kk) {
            null !== await this.getCurrentUser(kk) && await Qk.signOut(ck)
          }
        }
        async function Zk(kk, ek) {
          const Ck = await Gk.appBridge.request(`${kk}.${ek}`, {});
          if (null === Ck) return null;
          const Xk = "google" === kk ? Qk.GoogleAuthProvider.credential(Ck.idToken) : yk.credential({
            idToken: Ck.idToken
          });
          return (await Qk.signInWithCredential(ck, Xk)).user
        }
        class ak extends Kk {
          setUserProperties(kk) {
            ek.setUserProperties(Pk, kk)
          }
          onIdTokenChanged(kk) {
            Qk.onIdTokenChanged(ck, kk)
          }
          canSignIn(kk) {
            return null !== (0, Vk.b)(kk)
          }
          async signInWithPopup(kk) {
            const ek = (0, Vk.b)(kk);
            if (null === ek) return console.warn(`The app can't sign in with ${kk}; check canSignIn first`), null;
            try {
              return await Zk(ek, "signIn")
            } catch (Ck) {
              if (Ck instanceof uk.e && "timeout" === Ck.code) return null;
              throw (0, dk.reportClientError)("login_failed", Ck, `app_${ek}`), Ck
            }
          }
          async getCurrentUser(kk) {
            const ek = await lk(kk);
            if (null !== ek) return ek;
            const Ck = (0, Vk.b)(kk);
            if (null === Ck) return null;
            try {
              return await Zk(Ck, "getCurrentUser")
            } catch (Xk) {
              return console.error(`Failed to get the current ${kk} user from the app:`, Xk), null
            }
          }
          rememberCurrentUser() {
            return nk()
          }
          async getCurrentUserEmail(kk) {
            return await pk(kk)
          }
          async signOut(kk) {
            const ek = (0, Vk.b)(kk);
            null !== ek && Gk.appBridge.request(`${ek}.signOut`, {}).catch((ek => {
              console.error(`Failed to sign out of ${kk} in the app:`, ek)
            })), null !== await lk(kk) && await Qk.signOut(ck)
          }
        }
        return (0, ik.isMobileApp)() ? (await Gk.appBridge.ready, new ak) : new fk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);