export const id = 353;
export const ids = [353];
export const modules = {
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
  },
  45788: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      LegacyAchievementsMenuBody: () => CD,
      LegacyAchievementsTabLabel: () => SD,
      LegacyAchievementsTabShown: () => ID,
      default: () => nD
    });
    FD(41656);
    var kD = FD(66),
      sD = FD(414),
      UD = FD(1324),
      xD = FD(1334),
      dD = FD(1447),
      uD = FD(1902),
      pD = FD(44559),
      zD = FD(44600),
      jD = FD(45791),
      tD = FD(44632),
      eD = FD(44692),
      yD = FD(44640),
      hD = FD(44701),
      rD = FD(41681),
      GD = FD(44719),
      BD = FD(1349);
    const LD = 9;

    function SD() {
      var DD, JD;
      const {
        t: FD,
        selectedLanguage: kD
      } = (0, dD.I)(), {
        claimable: sD
      } = (0, zD.c)(), uD = (0, zD.f)(), pD = (0, xD.y)((0, UD.h)()), jD = (0, rD.i)(uD || null === pD ? null : hD.i), tD = (0, hD.l)("loaded" === jD.status ? jD.response : null, null), eD = uD ? sD.length : null !== (DD = null === (JD = tD.snapshot) || void 0 === JD ? void 0 : JD.claimable.length) && void 0 !== DD ? DD : 0, yD = kD.code;
      return (0, BD.jsxs)(BD.Fragment, {
        children: [FD("achievements:tab"), eD > 0 && (0, BD.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": FD("achievements:toClaim", {
            count: eD.toLocaleString(yD)
          }),
          children: eD > LD ? `${LD.toLocaleString(yD)}+` : eD.toLocaleString(yD)
        })]
      })
    }
    const fD = {
      claim: async DD => {
        if (!pD.achievementClientState.claim(DD)) throw new Error("The claim request wasn't sent");
        (0, rD.h)()
      },
      claimAll: async () => {
        if (!pD.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, rD.h)()
      }
    };

    function nD() {
      const DD = (0, zD.c)(),
        JD = (0, zD.f)(),
        FD = (0, yD.h)(),
        [sD] = (0, kD.useState)(GD.e);
      (0, kD.useEffect)((() => {
        (0, uD.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, GD.d)()
      }), []);
      const UD = (0, rD.i)(JD ? null : hD.i),
        xD = (0, hD.l)("loaded" === UD.status ? UD.response : null, hD.e);
      return JD || null !== xD.snapshot ? (0, BD.jsx)(CD, {
        snapshot: JD ? DD : xD.snapshot,
        canChange: JD,
        saveShowcase: JD ? cD : xD.saveShowcase,
        claims: JD ? fD : xD.claims,
        friends: FD,
        openOnKey: sD
      }) : (0, BD.jsx)(qD, {
        failed: "loading" !== UD.status
      })
    }

    function qD(DD) {
      let {
        failed: JD
      } = DD;
      const {
        t: FD
      } = (0, dD.I)();
      return (0, BD.jsx)("div", {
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
      } = (0, zD.c)(), dD = (0, xD.y)((0, UD.h)()), uD = !0 === FD && dD === sD.u;
      return (0, kD.useEffect)((() => {
        uD && UD.d.openPage(sD.n.SETTINGS)
      }), [uD]), !0 === FD ? null : (0, BD.jsx)(BD.Fragment, {
        children: JD
      })
    }
    async function cD(DD) {
      if (!pD.achievementClientState.setShowcase(DD)) throw new Error("The showcase request wasn't sent")
    }

    function CD(DD) {
      let {
        snapshot: JD,
        canChange: FD,
        saveShowcase: kD = (FD ? cD : null),
        claims: sD = (FD ? fD : null),
        friends: UD,
        openOnKey: xD = null
      } = DD;
      const {
        t: uD
      } = (0, dD.I)(), pD = {
        claims: sD,
        saveShowcase: kD,
        rarities: (0, zD.b)(),
        friends: UD
      };
      return (0, BD.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, BD.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, BD.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, BD.jsx)(eD.e, {
              level: JD.level,
              wide: !0
            }), sD && (0, BD.jsx)(tD.d, {
              snapshot: JD,
              claims: sD,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !JD.hasRecord && (0, BD.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: uD("achievements:noRecordYet")
            }), !FD && 0 === JD.claimable.length && JD.unclaimed.length > 0 && (0, BD.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: uD("achievements:readOnly")
            })]
          }), (0, BD.jsx)(jD.d, {
            snapshot: JD,
            context: pD,
            openOnKey: xD
          })]
        })
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);