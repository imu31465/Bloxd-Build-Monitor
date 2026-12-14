export const id = 326;
export const ids = [326];
export const modules = {
  42240: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      AchievementsMenuBody: () => UT,
      AchievementsTabLabel: () => DT,
      AchievementsTabShown: () => kT,
      default: () => uT
    });
    NT(40036);
    var dT = NT(78),
      yT = NT(425),
      rT = NT(26),
      xT = NT(1414),
      YT = NT(1860),
      GT = NT(42247),
      oT = NT(42285),
      VT = NT(42288),
      hT = NT(42312),
      mT = NT(42358),
      WT = NT(42321),
      BT = NT(42364),
      FT = NT(40071),
      RT = NT(42371),
      ST = NT(1513);
    const AT = 9;

    function DT() {
      var TT, wT;
      const {
        t: NT,
        selectedLanguage: dT
      } = (0, xT.G)(), {
        claimable: yT
      } = (0, oT.f)(), YT = (0, oT.h)(), {
        openEverythingMenuName: GT
      } = (0, rT.i)(["openEverythingMenuName"]), VT = (0, FT.f)(YT || null === GT ? null : BT.f), hT = (0, BT.h)("loaded" === VT.status ? VT.response : null, null), mT = YT ? yT.length : null !== (TT = null === (wT = hT.snapshot) || void 0 === wT ? void 0 : wT.claimable.length) && void 0 !== TT ? TT : 0, WT = dT.code;
      return (0, ST.jsxs)(ST.Fragment, {
        children: [NT("achievements:tab"), mT > 0 && (0, ST.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": NT("achievements:toClaim", {
            count: mT.toLocaleString(WT)
          }),
          children: mT > AT ? `${AT.toLocaleString(WT)}+` : mT.toLocaleString(WT)
        })]
      })
    }
    const MT = {
      claim: async TT => {
        if (!GT.achievementClientState.claim(TT)) throw new Error("The claim request wasn't sent");
        (0, FT.e)()
      },
      claimAll: async () => {
        if (!GT.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, FT.e)()
      }
    };

    function uT() {
      const TT = (0, oT.f)(),
        wT = (0, oT.h)(),
        NT = (0, WT.g)(),
        [yT] = (0, dT.useState)(RT.g);
      (0, dT.useEffect)((() => {
        (0, YT.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, RT.d)()
      }), []);
      const rT = (0, FT.f)(wT ? null : BT.f),
        xT = (0, BT.h)("loaded" === rT.status ? rT.response : null, BT.b);
      return wT || null !== xT.snapshot ? (0, ST.jsx)(UT, {
        snapshot: wT ? TT : xT.snapshot,
        canChange: wT,
        saveShowcase: wT ? XT : xT.saveShowcase,
        claims: wT ? MT : xT.claims,
        friends: NT,
        openOnKey: yT
      }) : (0, ST.jsx)(fT, {
        failed: "loading" !== rT.status
      })
    }

    function fT(TT) {
      let {
        failed: wT
      } = TT;
      const {
        t: NT
      } = (0, xT.G)();
      return (0, ST.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, ST.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, ST.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: wT && (0, ST.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: NT("achievements:loadFailed")
            })
          })
        })
      })
    }

    function kT(TT) {
      let {
        children: wT
      } = TT;
      const {
        hidden: NT
      } = (0, oT.f)(), {
        openEverythingMenuName: xT
      } = (0, rT.i)(["openEverythingMenuName"]), YT = !0 === NT && xT === yT.q;
      return (0, dT.useEffect)((() => {
        YT && rT.b.set({
          openEverythingMenuName: yT.i.SETTINGS
        })
      }), [YT]), !0 === NT ? null : (0, ST.jsx)(ST.Fragment, {
        children: wT
      })
    }
    async function XT(TT) {
      if (!GT.achievementClientState.setShowcase(TT)) throw new Error("The showcase request wasn't sent")
    }

    function UT(TT) {
      let {
        snapshot: wT,
        canChange: NT,
        saveShowcase: dT = (NT ? XT : null),
        claims: yT = (NT ? MT : null),
        friends: rT,
        openOnKey: YT = null
      } = TT;
      const {
        t: GT
      } = (0, xT.G)(), WT = {
        claims: yT,
        saveShowcase: dT,
        rarities: (0, oT.b)(),
        friends: rT
      };
      return (0, ST.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, ST.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, ST.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, ST.jsx)(mT.e, {
              level: wT.level,
              wide: !0
            }), yT && (0, ST.jsx)(hT.e, {
              snapshot: wT,
              claims: yT,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !wT.hasRecord && (0, ST.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: GT("achievements:noRecordYet")
            }), !NT && 0 === wT.claimable.length && wT.unclaimed.length > 0 && (0, ST.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: GT("achievements:readOnly")
            })]
          }), (0, ST.jsx)(VT.d, {
            snapshot: wT,
            context: WT,
            openOnKey: YT
          })]
        })
      })
    }
  },
  42371: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      g: () => xT,
      i: () => rT
    });
    const dT = 5e3;
    let yT = null;

    function rT(TT) {
      yT = {
        key: TT,
        atMs: performance.now()
      }
    }

    function xT() {
      return yT && performance.now() - yT.atMs < dT ? yT.key : null
    }

    function YT() {
      yT = null
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);