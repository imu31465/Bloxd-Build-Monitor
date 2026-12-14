export const id = 338;
export const ids = [338];
export const modules = {
  43685: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      d: () => qY,
      e: () => vY
    });
    const lY = 5e3;
    let HY = null;

    function vY(YY) {
      HY = {
        key: YY,
        atMs: performance.now()
      }
    }

    function qY() {
      return HY && performance.now() - HY.atMs < lY ? HY.key : null
    }

    function BY() {
      HY = null
    }
  },
  44822: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      LegacyAchievementsMenuBody: () => jY,
      LegacyAchievementsTabLabel: () => GY,
      LegacyAchievementsTabShown: () => PY,
      default: () => LY
    });
    bY(41250);
    var lY = bY(64),
      HY = bY(438),
      vY = bY(1393),
      qY = bY(1406),
      BY = bY(1517),
      VY = bY(1932),
      yY = bY(43530),
      pY = bY(43572),
      ZY = bY(44828),
      fY = bY(43595),
      CY = bY(43671),
      oY = bY(43607),
      FY = bY(43680),
      xY = bY(41292),
      KY = bY(43685),
      eY = bY(1418);
    const DY = 9;

    function GY() {
      var YY, QY;
      const {
        t: bY,
        selectedLanguage: lY
      } = (0, BY.B)(), {
        claimable: HY
      } = (0, pY.g)(), VY = (0, pY.j)(), yY = (0, qY.w)((0, vY.h)()), ZY = (0, xY.h)(VY || null === yY ? null : FY.c), fY = (0, FY.f)("loaded" === ZY.status ? ZY.response : null, null), CY = VY ? HY.length : null !== (YY = null === (QY = fY.snapshot) || void 0 === QY ? void 0 : QY.claimable.length) && void 0 !== YY ? YY : 0, oY = lY.code;
      return (0, eY.jsxs)(eY.Fragment, {
        children: [bY("achievements:tab"), CY > 0 && (0, eY.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": bY("achievements:toClaim", {
            count: CY.toLocaleString(oY)
          }),
          children: CY > DY ? `${DY.toLocaleString(oY)}+` : CY.toLocaleString(oY)
        })]
      })
    }
    const AY = {
      claim: async YY => {
        if (!yY.achievementClientState.claim(YY)) throw new Error("The claim request wasn't sent");
        (0, xY.g)()
      },
      claimAll: async () => {
        if (!yY.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, xY.g)()
      }
    };

    function LY() {
      const YY = (0, pY.g)(),
        QY = (0, pY.j)(),
        bY = (0, oY.h)(),
        [HY] = (0, lY.useState)(KY.d);
      (0, lY.useEffect)((() => {
        (0, VY.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, KY.c)()
      }), []);
      const vY = (0, xY.h)(QY ? null : FY.c),
        qY = (0, FY.f)("loaded" === vY.status ? vY.response : null, FY.b);
      return QY || null !== qY.snapshot ? (0, eY.jsx)(jY, {
        snapshot: QY ? YY : qY.snapshot,
        canChange: QY,
        saveShowcase: QY ? rY : qY.saveShowcase,
        claims: QY ? AY : qY.claims,
        friends: bY,
        openOnKey: HY
      }) : (0, eY.jsx)(mY, {
        failed: "loading" !== vY.status
      })
    }

    function mY(YY) {
      let {
        failed: QY
      } = YY;
      const {
        t: bY
      } = (0, BY.B)();
      return (0, eY.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, eY.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, eY.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: QY && (0, eY.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: bY("achievements:loadFailed")
            })
          })
        })
      })
    }

    function PY(YY) {
      let {
        children: QY
      } = YY;
      const {
        hidden: bY
      } = (0, pY.g)(), BY = (0, qY.w)((0, vY.h)()), VY = !0 === bY && BY === HY.w;
      return (0, lY.useEffect)((() => {
        VY && vY.c.openPage(HY.n.SETTINGS)
      }), [VY]), !0 === bY ? null : (0, eY.jsx)(eY.Fragment, {
        children: QY
      })
    }
    async function rY(YY) {
      if (!yY.achievementClientState.setShowcase(YY)) throw new Error("The showcase request wasn't sent")
    }

    function jY(YY) {
      let {
        snapshot: QY,
        canChange: bY,
        saveShowcase: lY = (bY ? rY : null),
        claims: HY = (bY ? AY : null),
        friends: vY,
        openOnKey: qY = null
      } = YY;
      const {
        t: VY
      } = (0, BY.B)(), yY = {
        claims: HY,
        saveShowcase: lY,
        rarities: (0, pY.d)(),
        friends: vY
      };
      return (0, eY.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, eY.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, eY.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, eY.jsx)(CY.d, {
              level: QY.level,
              wide: !0
            }), HY && (0, eY.jsx)(fY.d, {
              snapshot: QY,
              claims: HY,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !QY.hasRecord && (0, eY.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: VY("achievements:noRecordYet")
            }), !bY && 0 === QY.claimable.length && QY.unclaimed.length > 0 && (0, eY.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: VY("achievements:readOnly")
            })]
          }), (0, eY.jsx)(ZY.d, {
            snapshot: QY,
            context: yY,
            openOnKey: qY
          })]
        })
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);