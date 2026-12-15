export const id = 349;
export const ids = [349];
export const modules = {
  44551: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      AchievementsMenuBody: () => CD,
      AchievementsTabLabel: () => SD,
      AchievementsTabShown: () => ID,
      default: () => nD
    });
    FD(41656);
    var kD = FD(66),
      sD = FD(414),
      UD = FD(1324),
      xD = FD(1447),
      dD = FD(1902),
      uD = FD(44559),
      pD = FD(44600),
      zD = FD(44607),
      jD = FD(44632),
      tD = FD(44692),
      eD = FD(44640),
      yD = FD(44701),
      hD = FD(41681),
      rD = FD(44719),
      GD = FD(38275),
      BD = FD(1349);
    const LD = 9;

    function SD(DD) {
      var JD, FD;
      let {
        labelled: kD
      } = DD;
      const {
        t: sD,
        selectedLanguage: UD
      } = (0, xD.I)(), {
        claimable: dD
      } = (0, pD.c)(), uD = (0, pD.f)(), zD = (0, hD.i)(uD ? null : yD.i), jD = (0, yD.l)("loaded" === zD.status ? zD.response : null, null), tD = uD ? dD.length : null !== (JD = null === (FD = jD.snapshot) || void 0 === FD ? void 0 : FD.claimable.length) && void 0 !== JD ? JD : 0, eD = UD.code;
      return (0, BD.jsxs)(BD.Fragment, {
        children: [(0, BD.jsx)("span", {
          className: kD ? "PauseMenuIconName" : "VisuallyHidden",
          children: sD("achievements:tab")
        }), tD > 0 && (0, BD.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": sD("achievements:toClaim", {
            count: tD.toLocaleString(eD)
          }),
          children: tD > LD ? `${LD.toLocaleString(eD)}+` : tD.toLocaleString(eD)
        })]
      })
    }
    const fD = {
      claim: async DD => {
        if (!uD.achievementClientState.claim(DD)) throw new Error("The claim request wasn't sent");
        (0, hD.h)()
      },
      claimAll: async () => {
        if (!uD.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, hD.h)()
      }
    };

    function nD() {
      const DD = (0, pD.c)(),
        JD = !0 === DD.hidden;
      (0, kD.useEffect)((() => {
        JD && UD.d.openPage(sD.n.SETTINGS)
      }), [JD]);
      const FD = (0, pD.f)(),
        xD = (0, eD.h)(),
        [uD] = (0, kD.useState)(rD.e);
      (0, kD.useEffect)((() => {
        (0, dD.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, rD.d)()
      }), []);
      const zD = (0, hD.i)(FD ? null : yD.i),
        jD = (0, yD.l)("loaded" === zD.status ? zD.response : null, yD.e);
      return FD || null !== jD.snapshot ? (0, BD.jsx)(CD, {
        snapshot: FD ? DD : jD.snapshot,
        canChange: FD,
        saveShowcase: FD ? cD : jD.saveShowcase,
        claims: FD ? fD : jD.claims,
        friends: xD,
        openOnKey: uD
      }) : (0, BD.jsx)(qD, {
        failed: "loading" !== zD.status
      })
    }

    function qD(DD) {
      let {
        failed: JD
      } = DD;
      const {
        t: FD
      } = (0, xD.I)();
      return (0, BD.jsx)(GD.e, {
        className: "AchievementsMenu",
        children: (0, BD.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, BD.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: JD && (0, BD.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: FD("achievements:loadFailed")
            })
          })
        })
      })
    }

    function ID(DD) {
      let {
        children: JD
      } = DD;
      const {
        hidden: FD
      } = (0, pD.c)();
      return !0 === FD ? null : (0, BD.jsx)(BD.Fragment, {
        children: JD
      })
    }
    async function cD(DD) {
      if (!uD.achievementClientState.setShowcase(DD)) throw new Error("The showcase request wasn't sent")
    }

    function CD(DD) {
      let {
        snapshot: JD,
        canChange: FD,
        saveShowcase: kD = (FD ? cD : null),
        claims: sD = (FD ? fD : null),
        friends: UD,
        openOnKey: dD = null,
        tabsInMenuBar: uD = !0
      } = DD;
      const {
        t: eD
      } = (0, xD.I)(), yD = {
        claims: sD,
        saveShowcase: kD,
        rarities: (0, pD.b)(),
        friends: UD
      };
      return (0, BD.jsx)(GD.e, {
        className: "AchievementsMenu",
        children: (0, BD.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, BD.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, BD.jsx)(tD.e, {
              level: JD.level,
              wide: !0
            }), sD && (0, BD.jsx)(jD.d, {
              snapshot: JD,
              claims: sD,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !JD.hasRecord && (0, BD.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: eD("achievements:noRecordYet")
            }), !FD && 0 === JD.claimable.length && JD.unclaimed.length > 0 && (0, BD.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: eD("achievements:readOnly")
            })]
          }), (0, BD.jsx)(zD.c, {
            snapshot: JD,
            context: yD,
            openOnKey: dD,
            tabsInMenuBar: uD
          })]
        })
      })
    }
  },
  44719: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      e: () => xD,
      g: () => UD
    });
    const kD = 5e3;
    let sD = null;

    function UD(DD) {
      sD = {
        key: DD,
        atMs: performance.now()
      }
    }

    function xD() {
      return sD && performance.now() - sD.atMs < kD ? sD.key : null
    }

    function dD() {
      sD = null
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);