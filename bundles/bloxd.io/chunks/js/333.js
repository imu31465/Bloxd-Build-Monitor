export const id = 333;
export const ids = [333];
export const modules = {
  43232: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      AchievementsMenuBody: () => vO,
      AchievementsTabLabel: () => KO,
      AchievementsTabShown: () => GO,
      default: () => FO
    });
    EO(40928);
    var kO = EO(58),
      LO = EO(399),
      zO = EO(1235),
      nO = EO(1358),
      dO = EO(1787),
      BO = EO(43237),
      HO = EO(43279),
      QO = EO(43282),
      hO = EO(43298),
      VO = EO(43362),
      tO = EO(43312),
      gO = EO(43368),
      wO = EO(40967),
      bO = EO(43380),
      DO = EO(37715),
      UO = EO(1265);
    const RO = 9;

    function KO(OO) {
      var yO, EO;
      let {
        labelled: kO
      } = OO;
      const {
        t: LO,
        selectedLanguage: zO
      } = (0, nO.B)(), {
        claimable: dO
      } = (0, HO.f)(), BO = (0, HO.i)(), QO = (0, wO.f)(BO ? null : gO.d), hO = (0, gO.g)("loaded" === QO.status ? QO.response : null, null), VO = BO ? dO.length : null !== (yO = null === (EO = hO.snapshot) || void 0 === EO ? void 0 : EO.claimable.length) && void 0 !== yO ? yO : 0, tO = zO.code;
      return (0, UO.jsxs)(UO.Fragment, {
        children: [(0, UO.jsx)("span", {
          className: kO ? "PauseMenuIconName" : "VisuallyHidden",
          children: LO("achievements:tab")
        }), VO > 0 && (0, UO.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": LO("achievements:toClaim", {
            count: VO.toLocaleString(tO)
          }),
          children: VO > RO ? `${RO.toLocaleString(tO)}+` : VO.toLocaleString(tO)
        })]
      })
    }
    const cO = {
      claim: async OO => {
        if (!BO.achievementClientState.claim(OO)) throw new Error("The claim request wasn't sent");
        (0, wO.d)()
      },
      claimAll: async () => {
        if (!BO.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, wO.d)()
      }
    };

    function FO() {
      const OO = (0, HO.f)(),
        yO = !0 === OO.hidden;
      (0, kO.useEffect)((() => {
        yO && zO.c.openPage(LO.m.SETTINGS)
      }), [yO]);
      const EO = (0, HO.i)(),
        nO = (0, tO.f)(),
        [BO] = (0, kO.useState)(bO.f);
      (0, kO.useEffect)((() => {
        (0, dO.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, bO.d)()
      }), []);
      const QO = (0, wO.f)(EO ? null : gO.d),
        hO = (0, gO.g)("loaded" === QO.status ? QO.response : null, gO.b);
      return EO || null !== hO.snapshot ? (0, UO.jsx)(vO, {
        snapshot: EO ? OO : hO.snapshot,
        canChange: EO,
        saveShowcase: EO ? ZO : hO.saveShowcase,
        claims: EO ? cO : hO.claims,
        friends: nO,
        openOnKey: BO
      }) : (0, UO.jsx)(fO, {
        failed: "loading" !== QO.status
      })
    }

    function fO(OO) {
      let {
        failed: yO
      } = OO;
      const {
        t: EO
      } = (0, nO.B)();
      return (0, UO.jsx)(DO.c, {
        className: "AchievementsMenu",
        children: (0, UO.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, UO.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: yO && (0, UO.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: EO("achievements:loadFailed")
            })
          })
        })
      })
    }

    function GO(OO) {
      let {
        children: yO
      } = OO;
      const {
        hidden: EO
      } = (0, HO.f)();
      return !0 === EO ? null : (0, UO.jsx)(UO.Fragment, {
        children: yO
      })
    }
    async function ZO(OO) {
      if (!BO.achievementClientState.setShowcase(OO)) throw new Error("The showcase request wasn't sent")
    }

    function vO(OO) {
      let {
        snapshot: yO,
        canChange: EO,
        saveShowcase: kO = (EO ? ZO : null),
        claims: LO = (EO ? cO : null),
        friends: zO,
        openOnKey: dO = null,
        tabsInMenuBar: BO = !0
      } = OO;
      const {
        t: tO
      } = (0, nO.B)(), gO = {
        claims: LO,
        saveShowcase: kO,
        rarities: (0, HO.b)(),
        friends: zO
      };
      return (0, UO.jsx)(DO.c, {
        className: "AchievementsMenu",
        children: (0, UO.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, UO.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, UO.jsx)(VO.d, {
              level: yO.level,
              wide: !0
            }), LO && (0, UO.jsx)(hO.d, {
              snapshot: yO,
              claims: LO,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !yO.hasRecord && (0, UO.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: tO("achievements:noRecordYet")
            }), !EO && 0 === yO.claimable.length && yO.unclaimed.length > 0 && (0, UO.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: tO("achievements:readOnly")
            })]
          }), (0, UO.jsx)(QO.b, {
            snapshot: yO,
            context: gO,
            openOnKey: dO,
            tabsInMenuBar: BO
          })]
        })
      })
    }
  },
  43380: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      f: () => nO,
      i: () => zO
    });
    const kO = 5e3;
    let LO = null;

    function zO(OO) {
      LO = {
        key: OO,
        atMs: performance.now()
      }
    }

    function nO() {
      return LO && performance.now() - LO.atMs < kO ? LO.key : null
    }

    function dO() {
      LO = null
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);