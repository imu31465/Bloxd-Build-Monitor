export const id = 338;
export const ids = [338];
export const modules = {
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
  },
  44483: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      LegacyAchievementsMenuBody: () => vO,
      LegacyAchievementsTabLabel: () => KO,
      LegacyAchievementsTabShown: () => GO,
      default: () => FO
    });
    EO(40928);
    var kO = EO(58),
      LO = EO(399),
      zO = EO(1235),
      nO = EO(1245),
      dO = EO(1358),
      BO = EO(1787),
      HO = EO(43237),
      QO = EO(43279),
      hO = EO(44487),
      VO = EO(43298),
      tO = EO(43362),
      gO = EO(43312),
      wO = EO(43368),
      bO = EO(40967),
      DO = EO(43380),
      UO = EO(1265);
    const RO = 9;

    function KO() {
      var OO, yO;
      const {
        t: EO,
        selectedLanguage: kO
      } = (0, dO.B)(), {
        claimable: LO
      } = (0, QO.f)(), BO = (0, QO.i)(), HO = (0, nO.u)((0, zO.h)()), hO = (0, bO.f)(BO || null === HO ? null : wO.d), VO = (0, wO.g)("loaded" === hO.status ? hO.response : null, null), tO = BO ? LO.length : null !== (OO = null === (yO = VO.snapshot) || void 0 === yO ? void 0 : yO.claimable.length) && void 0 !== OO ? OO : 0, gO = kO.code;
      return (0, UO.jsxs)(UO.Fragment, {
        children: [EO("achievements:tab"), tO > 0 && (0, UO.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": EO("achievements:toClaim", {
            count: tO.toLocaleString(gO)
          }),
          children: tO > RO ? `${RO.toLocaleString(gO)}+` : tO.toLocaleString(gO)
        })]
      })
    }
    const cO = {
      claim: async OO => {
        if (!HO.achievementClientState.claim(OO)) throw new Error("The claim request wasn't sent");
        (0, bO.d)()
      },
      claimAll: async () => {
        if (!HO.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, bO.d)()
      }
    };

    function FO() {
      const OO = (0, QO.f)(),
        yO = (0, QO.i)(),
        EO = (0, gO.f)(),
        [LO] = (0, kO.useState)(DO.f);
      (0, kO.useEffect)((() => {
        (0, BO.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, DO.d)()
      }), []);
      const zO = (0, bO.f)(yO ? null : wO.d),
        nO = (0, wO.g)("loaded" === zO.status ? zO.response : null, wO.b);
      return yO || null !== nO.snapshot ? (0, UO.jsx)(vO, {
        snapshot: yO ? OO : nO.snapshot,
        canChange: yO,
        saveShowcase: yO ? ZO : nO.saveShowcase,
        claims: yO ? cO : nO.claims,
        friends: EO,
        openOnKey: LO
      }) : (0, UO.jsx)(fO, {
        failed: "loading" !== zO.status
      })
    }

    function fO(OO) {
      let {
        failed: yO
      } = OO;
      const {
        t: EO
      } = (0, dO.B)();
      return (0, UO.jsx)("div", {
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
      } = (0, QO.f)(), dO = (0, nO.u)((0, zO.h)()), BO = !0 === EO && dO === LO.u;
      return (0, kO.useEffect)((() => {
        BO && zO.c.openPage(LO.m.SETTINGS)
      }), [BO]), !0 === EO ? null : (0, UO.jsx)(UO.Fragment, {
        children: yO
      })
    }
    async function ZO(OO) {
      if (!HO.achievementClientState.setShowcase(OO)) throw new Error("The showcase request wasn't sent")
    }

    function vO(OO) {
      let {
        snapshot: yO,
        canChange: EO,
        saveShowcase: kO = (EO ? ZO : null),
        claims: LO = (EO ? cO : null),
        friends: zO,
        openOnKey: nO = null
      } = OO;
      const {
        t: BO
      } = (0, dO.B)(), HO = {
        claims: LO,
        saveShowcase: kO,
        rarities: (0, QO.b)(),
        friends: zO
      };
      return (0, UO.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, UO.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, UO.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, UO.jsx)(tO.d, {
              level: yO.level,
              wide: !0
            }), LO && (0, UO.jsx)(VO.d, {
              snapshot: yO,
              claims: LO,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !yO.hasRecord && (0, UO.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: BO("achievements:noRecordYet")
            }), !EO && 0 === yO.claimable.length && yO.unclaimed.length > 0 && (0, UO.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: BO("achievements:readOnly")
            })]
          }), (0, UO.jsx)(hO.d, {
            snapshot: yO,
            context: HO,
            openOnKey: nO
          })]
        })
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);