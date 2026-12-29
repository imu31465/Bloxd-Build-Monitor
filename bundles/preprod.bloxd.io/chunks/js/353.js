export const id = 353;
export const ids = [353];
export const modules = {
  45299: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      AchievementsMenuBody: () => Zk,
      AchievementsTabCount: () => Uk,
      AchievementsTabShown: () => nk,
      default: () => lk
    });
    Ck(42730);
    var Xk = Ck(62),
      Sk = Ck(447),
      Tk = Ck(1369),
      wk = Ck(1510),
      ik = Ck(2043),
      Gk = Ck(45155),
      Vk = Ck(45151),
      Yk = Ck(45267),
      dk = Ck(45280),
      uk = Ck(45242),
      Kk = Ck(45283),
      Qk = Ck(45253),
      Jk = Ck(42782),
      Pk = Ck(45302),
      xk = Ck(39883),
      ck = Ck(7963),
      Ak = Ck(1402);
    const yk = 9;

    function Uk() {
      var kk, ek;
      const {
        t: Ck,
        selectedLanguage: Xk
      } = (0, wk.D)(), {
        claimable: Sk
      } = (0, Vk.f)(), Tk = (0, Vk.i)(), ik = (0, Jk.usePlayerAchievements)(Tk ? null : Qk.f), Gk = (0, Qk.i)("loaded" === ik.status ? ik.response : null, null), Yk = Tk ? Sk.length : null !== (kk = null === (ek = Gk.snapshot) || void 0 === ek ? void 0 : ek.claimable.length) && void 0 !== kk ? kk : 0, dk = Xk.code;
      return 0 === Yk ? null : (0, Ak.jsx)("span", {
        className: "AchievementsTabCount",
        role: "img",
        "aria-label": Ck("achievements:toClaim", {
          count: Yk.toLocaleString(dk)
        }),
        children: Yk > yk ? `${yk.toLocaleString(dk)}+` : Yk.toLocaleString(dk)
      })
    }
    const Rk = {
      claim: async kk => {
        if (!Gk.achievementClientState.claim(kk)) throw new Error("The claim request wasn't sent");
        (0, Jk.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!Gk.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, Jk.invalidatePlayerAchievements)()
      }
    };

    function lk() {
      const kk = (0, Vk.f)(),
        ek = !0 === kk.hidden;
      (0, Xk.useEffect)((() => {
        ek && Tk.g.openPage(Sk.q.SETTINGS)
      }), [ek]);
      const Ck = (0, Vk.i)(),
        wk = (0, Kk.g)(),
        [Gk] = (0, Xk.useState)(Pk.f);
      (0, Xk.useEffect)((() => {
        (0, ik.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Pk.c)()
      }), []);
      const Yk = (0, Jk.usePlayerAchievements)(Ck ? null : Qk.f),
        dk = (0, Qk.i)("loaded" === Yk.status ? Yk.response : null, Qk.c);
      return Ck || null !== dk.snapshot ? (0, Ak.jsx)(Zk, {
        snapshot: Ck ? kk : dk.snapshot,
        canChange: Ck,
        saveShowcase: Ck ? fk : dk.saveShowcase,
        claims: Ck ? Rk : dk.claims,
        friends: wk,
        openOnKey: Gk
      }) : "loading" === Yk.status ? (0, Ak.jsx)(ck.c, {}) : (0, Ak.jsx)(pk, {})
    }

    function pk() {
      const {
        t: kk
      } = (0, wk.D)();
      return (0, Ak.jsx)(xk.b, {
        className: "AchievementsMenu",
        children: (0, Ak.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, Ak.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: (0, Ak.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: kk("achievements:loadFailed")
            })
          })
        })
      })
    }

    function nk(kk) {
      let {
        children: ek
      } = kk;
      const {
        hidden: Ck
      } = (0, Vk.f)();
      return !0 === Ck ? null : (0, Ak.jsx)(Ak.Fragment, {
        children: ek
      })
    }
    async function fk(kk) {
      if (!Gk.achievementClientState.setShowcase(kk)) throw new Error("The showcase request wasn't sent")
    }

    function Zk(kk) {
      let {
        snapshot: ek,
        canChange: Ck,
        saveShowcase: Xk = (Ck ? fk : null),
        claims: Sk = (Ck ? Rk : null),
        friends: Tk,
        openOnKey: ik = null,
        tabsInMenuBar: Gk = !0
      } = kk;
      const {
        t: Kk
      } = (0, wk.D)(), Qk = {
        claims: Sk,
        saveShowcase: Xk,
        rarities: (0, Vk.b)(),
        friends: Tk
      };
      return (0, Ak.jsx)(xk.b, {
        className: "AchievementsMenu",
        children: (0, Ak.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, Ak.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, Ak.jsx)(uk.e, {
              level: ek.level,
              wide: !0
            }), Sk && (0, Ak.jsx)(dk.b, {
              snapshot: ek,
              claims: Sk,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !ek.hasRecord && (0, Ak.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Kk("achievements:noRecordYet")
            }), !Ck && 0 === ek.claimable.length && ek.unclaimed.length > 0 && (0, Ak.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Kk("achievements:readOnly")
            })]
          }), (0, Ak.jsx)(Yk.e, {
            snapshot: ek,
            context: Qk,
            openOnKey: ik,
            tabsInMenuBar: Gk
          })]
        })
      })
    }
  },
  45302: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      f: () => wk,
      h: () => Tk
    });
    const Xk = 5e3;
    let Sk = null;

    function Tk(kk) {
      Sk = {
        key: kk,
        atMs: performance.now()
      }
    }

    function wk() {
      return Sk && performance.now() - Sk.atMs < Xk ? Sk.key : null
    }

    function ik() {
      Sk = null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);