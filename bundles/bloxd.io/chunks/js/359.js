export const id = 359;
export const ids = [359];
export const modules = {
  44668: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      AchievementsMenuBody: () => ak,
      AchievementsTabLabel: () => dk,
      AchievementsTabShown: () => nk,
      default: () => Sk
    });
    jk(41814);
    var rk = jk(76),
      Yk = jk(460),
      Qk = jk(1386),
      wk = jk(1528),
      Tk = jk(1995),
      ck = jk(44349),
      yk = jk(44342),
      Uk = jk(44676),
      Ak = jk(44692),
      Ck = jk(44711),
      Ek = jk(44698),
      Gk = jk(44720),
      Lk = jk(41837),
      Dk = jk(44735),
      bk = jk(38891),
      Bk = jk(1413);
    const Ik = 9;

    function dk(kk) {
      var Rk, jk;
      let {
        nameClassName: rk
      } = kk;
      const {
        t: Yk,
        selectedLanguage: Qk
      } = (0, wk.D)(), {
        claimable: Tk
      } = (0, yk.h)(), ck = (0, yk.l)(), Uk = (0, Lk.e)(ck ? null : Gk.e), Ak = (0, Gk.f)("loaded" === Uk.status ? Uk.response : null, null), Ck = ck ? Tk.length : null !== (Rk = null === (jk = Ak.snapshot) || void 0 === jk ? void 0 : jk.claimable.length) && void 0 !== Rk ? Rk : 0, Ek = Qk.code;
      return (0, Bk.jsxs)(Bk.Fragment, {
        children: [(0, Bk.jsx)("span", {
          className: rk,
          children: Yk("achievements:tab")
        }), Ck > 0 && (0, Bk.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": Yk("achievements:toClaim", {
            count: Ck.toLocaleString(Ek)
          }),
          children: Ck > Ik ? `${Ik.toLocaleString(Ek)}+` : Ck.toLocaleString(Ek)
        })]
      })
    }
    const lk = {
      claim: async kk => {
        if (!ck.achievementClientState.claim(kk)) throw new Error("The claim request wasn't sent");
        (0, Lk.c)()
      },
      claimAll: async () => {
        if (!ck.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, Lk.c)()
      }
    };

    function Sk() {
      const kk = (0, yk.h)(),
        Rk = !0 === kk.hidden;
      (0, rk.useEffect)((() => {
        Rk && Qk.g.openPage(Yk.r.SETTINGS)
      }), [Rk]);
      const jk = (0, yk.l)(),
        wk = (0, Ek.h)(),
        [ck] = (0, rk.useState)(Dk.h);
      (0, rk.useEffect)((() => {
        (0, Tk.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, Dk.d)()
      }), []);
      const Uk = (0, Lk.e)(jk ? null : Gk.e),
        Ak = (0, Gk.f)("loaded" === Uk.status ? Uk.response : null, Gk.c);
      return jk || null !== Ak.snapshot ? (0, Bk.jsx)(ak, {
        snapshot: jk ? kk : Ak.snapshot,
        canChange: jk,
        saveShowcase: jk ? Kk : Ak.saveShowcase,
        claims: jk ? lk : Ak.claims,
        friends: wk,
        openOnKey: ck
      }) : (0, Bk.jsx)(qk, {
        failed: "loading" !== Uk.status
      })
    }

    function qk(kk) {
      let {
        failed: Rk
      } = kk;
      const {
        t: jk
      } = (0, wk.D)();
      return (0, Bk.jsx)(bk.b, {
        className: "AchievementsMenu",
        children: (0, Bk.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, Bk.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: Rk && (0, Bk.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: jk("achievements:loadFailed")
            })
          })
        })
      })
    }

    function nk(kk) {
      let {
        children: Rk
      } = kk;
      const {
        hidden: jk
      } = (0, yk.h)();
      return !0 === jk ? null : (0, Bk.jsx)(Bk.Fragment, {
        children: Rk
      })
    }
    async function Kk(kk) {
      if (!ck.achievementClientState.setShowcase(kk)) throw new Error("The showcase request wasn't sent")
    }

    function ak(kk) {
      let {
        snapshot: Rk,
        canChange: jk,
        saveShowcase: rk = (jk ? Kk : null),
        claims: Yk = (jk ? lk : null),
        friends: Qk,
        openOnKey: Tk = null,
        tabsInMenuBar: ck = !0
      } = kk;
      const {
        t: Ek
      } = (0, wk.D)(), Gk = {
        claims: Yk,
        saveShowcase: rk,
        rarities: (0, yk.d)(),
        friends: Qk
      };
      return (0, Bk.jsx)(bk.b, {
        className: "AchievementsMenu",
        children: (0, Bk.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, Bk.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, Bk.jsx)(Ck.b, {
              level: Rk.level,
              wide: !0
            }), Yk && (0, Bk.jsx)(Ak.c, {
              snapshot: Rk,
              claims: Yk,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !Rk.hasRecord && (0, Bk.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Ek("achievements:noRecordYet")
            }), !jk && 0 === Rk.claimable.length && Rk.unclaimed.length > 0 && (0, Bk.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Ek("achievements:readOnly")
            })]
          }), (0, Bk.jsx)(Uk.b, {
            snapshot: Rk,
            context: Gk,
            openOnKey: Tk,
            tabsInMenuBar: ck
          })]
        })
      })
    }
  },
  44735: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      h: () => wk,
      l: () => Qk
    });
    const rk = 5e3;
    let Yk = null;

    function Qk(kk) {
      Yk = {
        key: kk,
        atMs: performance.now()
      }
    }

    function wk() {
      return Yk && performance.now() - Yk.atMs < rk ? Yk.key : null
    }

    function Tk() {
      Yk = null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);