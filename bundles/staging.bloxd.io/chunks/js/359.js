export const id = 359;
export const ids = [359];
export const modules = {
  44515: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      AchievementsMenuBody: () => ze,
      AchievementsTabLabel: () => Ve,
      AchievementsTabShown: () => je,
      default: () => Se
    });
    Ne(41603);
    var Me = Ne(64),
      qe = Ne(449),
      ye = Ne(1381),
      Ye = Ne(1535),
      te = Ne(1993),
      le = Ne(44136),
      se = Ne(44133),
      Qe = Ne(44519),
      xe = Ne(44527),
      Re = Ne(44554),
      Le = Ne(44531),
      me = Ne(44556),
      he = Ne(41622),
      ue = Ne(44570),
      He = Ne(38675),
      Xe = Ne(1411);
    const de = 9;

    function Ve(ee) {
      var Pe, Ne;
      let {
        nameClassName: Me
      } = ee;
      const {
        t: qe,
        selectedLanguage: ye
      } = (0, Ye.D)(), {
        claimable: te
      } = (0, se.c)(), le = (0, se.g)(), Qe = (0, he.h)(le ? null : me.f), xe = (0, me.h)("loaded" === Qe.status ? Qe.response : null, null), Re = le ? te.length : null !== (Pe = null === (Ne = xe.snapshot) || void 0 === Ne ? void 0 : Ne.claimable.length) && void 0 !== Pe ? Pe : 0, Le = ye.code;
      return (0, Xe.jsxs)(Xe.Fragment, {
        children: [(0, Xe.jsx)("span", {
          className: Me,
          children: qe("achievements:tab")
        }), Re > 0 && (0, Xe.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": qe("achievements:toClaim", {
            count: Re.toLocaleString(Le)
          }),
          children: Re > de ? `${de.toLocaleString(Le)}+` : Re.toLocaleString(Le)
        })]
      })
    }
    const Fe = {
      claim: async ee => {
        if (!le.achievementClientState.claim(ee)) throw new Error("The claim request wasn't sent");
        (0, he.g)()
      },
      claimAll: async () => {
        if (!le.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, he.g)()
      }
    };

    function Se() {
      const ee = (0, se.c)(),
        Pe = !0 === ee.hidden;
      (0, Me.useEffect)((() => {
        Pe && ye.h.openPage(qe.k.SETTINGS)
      }), [Pe]);
      const Ne = (0, se.g)(),
        Ye = (0, Le.g)(),
        [le] = (0, Me.useState)(ue.f);
      (0, Me.useEffect)((() => {
        (0, te.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, ue.b)()
      }), []);
      const Qe = (0, he.h)(Ne ? null : me.f),
        xe = (0, me.h)("loaded" === Qe.status ? Qe.response : null, me.e);
      return Ne || null !== xe.snapshot ? (0, Xe.jsx)(ze, {
        snapshot: Ne ? ee : xe.snapshot,
        canChange: Ne,
        saveShowcase: Ne ? Ke : xe.saveShowcase,
        claims: Ne ? Fe : xe.claims,
        friends: Ye,
        openOnKey: le
      }) : (0, Xe.jsx)(Ze, {
        failed: "loading" !== Qe.status
      })
    }

    function Ze(ee) {
      let {
        failed: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ye.D)();
      return (0, Xe.jsx)(He.b, {
        className: "AchievementsMenu",
        children: (0, Xe.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, Xe.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: Pe && (0, Xe.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Ne("achievements:loadFailed")
            })
          })
        })
      })
    }

    function je(ee) {
      let {
        children: Pe
      } = ee;
      const {
        hidden: Ne
      } = (0, se.c)();
      return !0 === Ne ? null : (0, Xe.jsx)(Xe.Fragment, {
        children: Pe
      })
    }
    async function Ke(ee) {
      if (!le.achievementClientState.setShowcase(ee)) throw new Error("The showcase request wasn't sent")
    }

    function ze(ee) {
      let {
        snapshot: Pe,
        canChange: Ne,
        saveShowcase: Me = (Ne ? Ke : null),
        claims: qe = (Ne ? Fe : null),
        friends: ye,
        openOnKey: te = null,
        tabsInMenuBar: le = !0
      } = ee;
      const {
        t: Le
      } = (0, Ye.D)(), me = {
        claims: qe,
        saveShowcase: Me,
        rarities: (0, se.b)(),
        friends: ye
      };
      return (0, Xe.jsx)(He.b, {
        className: "AchievementsMenu",
        children: (0, Xe.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, Xe.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, Xe.jsx)(Re.c, {
              level: Pe.level,
              wide: !0
            }), qe && (0, Xe.jsx)(xe.d, {
              snapshot: Pe,
              claims: qe,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !Pe.hasRecord && (0, Xe.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Le("achievements:noRecordYet")
            }), !Ne && 0 === Pe.claimable.length && Pe.unclaimed.length > 0 && (0, Xe.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: Le("achievements:readOnly")
            })]
          }), (0, Xe.jsx)(Qe.b, {
            snapshot: Pe,
            context: me,
            openOnKey: te,
            tabsInMenuBar: le
          })]
        })
      })
    }
  },
  44570: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      f: () => Ye,
      j: () => ye
    });
    const Me = 5e3;
    let qe = null;

    function ye(ee) {
      qe = {
        key: ee,
        atMs: performance.now()
      }
    }

    function Ye() {
      return qe && performance.now() - qe.atMs < Me ? qe.key : null
    }

    function te() {
      qe = null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);