export const id = 359;
export const ids = [359];
export const modules = {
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
  },
  46256: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      LegacyAchievementsMenuBody: () => CI,
      LegacyAchievementsTabLabel: () => hI,
      LegacyAchievementsTabShown: () => cI,
      default: () => KI
    });
    iI(42060);
    var pI = iI(66),
      rI = iI(453),
      mI = iI(1429),
      EI = iI(1441),
      gI = iI(1566),
      wI = iI(2048),
      MI = iI(44965),
      uI = iI(45008),
      xI = iI(46264),
      kI = iI(45036),
      eI = iI(45104),
      PI = iI(45051),
      DI = iI(45111),
      LI = iI(42082),
      XI = iI(45132),
      HI = iI(1453);
    const qI = 9;

    function hI() {
      var II, JI;
      const {
        t: iI,
        selectedLanguage: pI
      } = (0, gI.D)(), {
        claimable: rI
      } = (0, uI.f)(), wI = (0, uI.j)(), MI = (0, EI.r)((0, mI.f)()), xI = (0, LI.g)(wI || null === MI ? null : DI.e), kI = (0, DI.i)("loaded" === xI.status ? xI.response : null, null), eI = wI ? rI.length : null !== (II = null === (JI = kI.snapshot) || void 0 === JI ? void 0 : JI.claimable.length) && void 0 !== II ? II : 0, PI = pI.code;
      return (0, HI.jsxs)(HI.Fragment, {
        children: [iI("achievements:tab"), eI > 0 && (0, HI.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": iI("achievements:toClaim", {
            count: eI.toLocaleString(PI)
          }),
          children: eI > qI ? `${qI.toLocaleString(PI)}+` : eI.toLocaleString(PI)
        })]
      })
    }
    const ZI = {
      claim: async II => {
        if (!MI.achievementClientState.claim(II)) throw new Error("The claim request wasn't sent");
        (0, LI.f)()
      },
      claimAll: async () => {
        if (!MI.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, LI.f)()
      }
    };

    function KI() {
      const II = (0, uI.f)(),
        JI = (0, uI.j)(),
        iI = (0, PI.i)(),
        [rI] = (0, pI.useState)(XI.g);
      (0, pI.useEffect)((() => {
        (0, wI.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, XI.d)()
      }), []);
      const mI = (0, LI.g)(JI ? null : DI.e),
        EI = (0, DI.i)("loaded" === mI.status ? mI.response : null, DI.d);
      return JI || null !== EI.snapshot ? (0, HI.jsx)(CI, {
        snapshot: JI ? II : EI.snapshot,
        canChange: JI,
        saveShowcase: JI ? nI : EI.saveShowcase,
        claims: JI ? ZI : EI.claims,
        friends: iI,
        openOnKey: rI
      }) : (0, HI.jsx)(yI, {
        failed: "loading" !== mI.status
      })
    }

    function yI(II) {
      let {
        failed: JI
      } = II;
      const {
        t: iI
      } = (0, gI.D)();
      return (0, HI.jsx)("div", {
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
      } = (0, uI.f)(), gI = (0, EI.r)((0, mI.f)()), wI = !0 === iI && gI === rI.A;
      return (0, pI.useEffect)((() => {
        wI && mI.b.openPage(rI.r.SETTINGS)
      }), [wI]), !0 === iI ? null : (0, HI.jsx)(HI.Fragment, {
        children: JI
      })
    }
    async function nI(II) {
      if (!MI.achievementClientState.setShowcase(II)) throw new Error("The showcase request wasn't sent")
    }

    function CI(II) {
      let {
        snapshot: JI,
        canChange: iI,
        saveShowcase: pI = (iI ? nI : null),
        claims: rI = (iI ? ZI : null),
        friends: mI,
        openOnKey: EI = null
      } = II;
      const {
        t: wI
      } = (0, gI.D)(), MI = {
        claims: rI,
        saveShowcase: pI,
        rarities: (0, uI.b)(),
        friends: mI
      };
      return (0, HI.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, HI.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, HI.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, HI.jsx)(eI.d, {
              level: JI.level,
              wide: !0
            }), rI && (0, HI.jsx)(kI.c, {
              snapshot: JI,
              claims: rI,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !JI.hasRecord && (0, HI.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: wI("achievements:noRecordYet")
            }), !iI && 0 === JI.claimable.length && JI.unclaimed.length > 0 && (0, HI.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: wI("achievements:readOnly")
            })]
          }), (0, HI.jsx)(xI.b, {
            snapshot: JI,
            context: MI,
            openOnKey: EI
          })]
        })
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);