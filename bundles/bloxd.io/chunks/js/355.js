export const id = 355;
export const ids = [355];
export const modules = {
  44962: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      AchievementsMenuBody: () => CI,
      AchievementsTabLabel: () => hI,
      AchievementsTabShown: () => cI,
      default: () => KI
    });
    iI(42060);
    var pI = iI(66),
      rI = iI(453),
      mI = iI(1429),
      EI = iI(1566),
      gI = iI(2048),
      wI = iI(44965),
      MI = iI(45008),
      uI = iI(45012),
      xI = iI(45036),
      kI = iI(45104),
      eI = iI(45051),
      PI = iI(45111),
      DI = iI(42082),
      LI = iI(45132),
      XI = iI(38624),
      HI = iI(1453);
    const qI = 9;

    function hI(II) {
      var JI, iI;
      let {
        labelled: pI
      } = II;
      const {
        t: rI,
        selectedLanguage: mI
      } = (0, EI.D)(), {
        claimable: gI
      } = (0, MI.f)(), wI = (0, MI.j)(), uI = (0, DI.g)(wI ? null : PI.e), xI = (0, PI.i)("loaded" === uI.status ? uI.response : null, null), kI = wI ? gI.length : null !== (JI = null === (iI = xI.snapshot) || void 0 === iI ? void 0 : iI.claimable.length) && void 0 !== JI ? JI : 0, eI = mI.code;
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, HI.jsx)("span", {
          className: pI ? "PauseMenuIconName" : "VisuallyHidden",
          children: rI("achievements:tab")
        }), kI > 0 && (0, HI.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": rI("achievements:toClaim", {
            count: kI.toLocaleString(eI)
          }),
          children: kI > qI ? `${qI.toLocaleString(eI)}+` : kI.toLocaleString(eI)
        })]
      })
    }
    const ZI = {
      claim: async II => {
        if (!wI.achievementClientState.claim(II)) throw new Error("The claim request wasn't sent");
        (0, DI.f)()
      },
      claimAll: async () => {
        if (!wI.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, DI.f)()
      }
    };

    function KI() {
      const II = (0, MI.f)(),
        JI = !0 === II.hidden;
      (0, pI.useEffect)((() => {
        JI && mI.b.openPage(rI.r.SETTINGS)
      }), [JI]);
      const iI = (0, MI.j)(),
        EI = (0, eI.i)(),
        [wI] = (0, pI.useState)(LI.g);
      (0, pI.useEffect)((() => {
        (0, gI.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, LI.d)()
      }), []);
      const uI = (0, DI.g)(iI ? null : PI.e),
        xI = (0, PI.i)("loaded" === uI.status ? uI.response : null, PI.d);
      return iI || null !== xI.snapshot ? (0, HI.jsx)(CI, {
        snapshot: iI ? II : xI.snapshot,
        canChange: iI,
        saveShowcase: iI ? nI : xI.saveShowcase,
        claims: iI ? ZI : xI.claims,
        friends: EI,
        openOnKey: wI
      }) : (0, HI.jsx)(yI, {
        failed: "loading" !== uI.status
      })
    }

    function yI(II) {
      let {
        failed: JI
      } = II;
      const {
        t: iI
      } = (0, EI.D)();
      return (0, HI.jsx)(XI.e, {
        className: "AchievementsMenu",
        children: (0, HI.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, HI.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: JI && (0, HI.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: iI("achievements:loadFailed")
            })
          })
        })
      })
    }

    function cI(II) {
      let {
        children: JI
      } = II;
      const {
        hidden: iI
      } = (0, MI.f)();
      return !0 === iI ? null : (0, HI.jsx)(HI.Fragment, {
        children: JI
      })
    }
    async function nI(II) {
      if (!wI.achievementClientState.setShowcase(II)) throw new Error("The showcase request wasn't sent")
    }

    function CI(II) {
      let {
        snapshot: JI,
        canChange: iI,
        saveShowcase: pI = (iI ? nI : null),
        claims: rI = (iI ? ZI : null),
        friends: mI,
        openOnKey: gI = null,
        tabsInMenuBar: wI = !0
      } = II;
      const {
        t: eI
      } = (0, EI.D)(), PI = {
        claims: rI,
        saveShowcase: pI,
        rarities: (0, MI.b)(),
        friends: mI
      };
      return (0, HI.jsx)(XI.e, {
        className: "AchievementsMenu",
        children: (0, HI.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, HI.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, HI.jsx)(kI.d, {
              level: JI.level,
              wide: !0
            }), rI && (0, HI.jsx)(xI.c, {
              snapshot: JI,
              claims: rI,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !JI.hasRecord && (0, HI.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: eI("achievements:noRecordYet")
            }), !iI && 0 === JI.claimable.length && JI.unclaimed.length > 0 && (0, HI.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: eI("achievements:readOnly")
            })]
          }), (0, HI.jsx)(uI.c, {
            snapshot: JI,
            context: PI,
            openOnKey: gI,
            tabsInMenuBar: wI
          })]
        })
      })
    }
  },
  45132: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      g: () => EI,
      i: () => mI
    });
    const pI = 5e3;
    let rI = null;

    function mI(II) {
      rI = {
        key: II,
        atMs: performance.now()
      }
    }

    function EI() {
      return rI && performance.now() - rI.atMs < pI ? rI.key : null
    }

    function gI() {
      rI = null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);