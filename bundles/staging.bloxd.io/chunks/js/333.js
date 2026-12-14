export const id = 333;
export const ids = [333];
export const modules = {
  43525: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      AchievementsMenuBody: () => jY,
      AchievementsTabLabel: () => GY,
      AchievementsTabShown: () => PY,
      default: () => LY
    });
    bY(41250);
    var lY = bY(64),
      HY = bY(438),
      vY = bY(1393),
      qY = bY(1517),
      BY = bY(1932),
      VY = bY(43530),
      yY = bY(43572),
      pY = bY(43575),
      ZY = bY(43595),
      fY = bY(43671),
      CY = bY(43607),
      oY = bY(43680),
      FY = bY(41292),
      xY = bY(43685),
      KY = bY(38038),
      eY = bY(1418);
    const DY = 9;

    function GY(YY) {
      var QY, bY;
      let {
        labelled: lY
      } = YY;
      const {
        t: HY,
        selectedLanguage: vY
      } = (0, qY.B)(), {
        claimable: BY
      } = (0, yY.g)(), VY = (0, yY.j)(), pY = (0, FY.h)(VY ? null : oY.c), ZY = (0, oY.f)("loaded" === pY.status ? pY.response : null, null), fY = VY ? BY.length : null !== (QY = null === (bY = ZY.snapshot) || void 0 === bY ? void 0 : bY.claimable.length) && void 0 !== QY ? QY : 0, CY = vY.code;
      return (0, eY.jsxs)(eY.Fragment, {
        children: [(0, eY.jsx)("span", {
          className: lY ? "PauseMenuIconName" : "VisuallyHidden",
          children: HY("achievements:tab")
        }), fY > 0 && (0, eY.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": HY("achievements:toClaim", {
            count: fY.toLocaleString(CY)
          }),
          children: fY > DY ? `${DY.toLocaleString(CY)}+` : fY.toLocaleString(CY)
        })]
      })
    }
    const AY = {
      claim: async YY => {
        if (!VY.achievementClientState.claim(YY)) throw new Error("The claim request wasn't sent");
        (0, FY.g)()
      },
      claimAll: async () => {
        if (!VY.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, FY.g)()
      }
    };

    function LY() {
      const YY = (0, yY.g)(),
        QY = !0 === YY.hidden;
      (0, lY.useEffect)((() => {
        QY && vY.c.openPage(HY.n.SETTINGS)
      }), [QY]);
      const bY = (0, yY.j)(),
        qY = (0, CY.h)(),
        [VY] = (0, lY.useState)(xY.d);
      (0, lY.useEffect)((() => {
        (0, BY.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, xY.c)()
      }), []);
      const pY = (0, FY.h)(bY ? null : oY.c),
        ZY = (0, oY.f)("loaded" === pY.status ? pY.response : null, oY.b);
      return bY || null !== ZY.snapshot ? (0, eY.jsx)(jY, {
        snapshot: bY ? YY : ZY.snapshot,
        canChange: bY,
        saveShowcase: bY ? rY : ZY.saveShowcase,
        claims: bY ? AY : ZY.claims,
        friends: qY,
        openOnKey: VY
      }) : (0, eY.jsx)(mY, {
        failed: "loading" !== pY.status
      })
    }

    function mY(YY) {
      let {
        failed: QY
      } = YY;
      const {
        t: bY
      } = (0, qY.B)();
      return (0, eY.jsx)(KY.b, {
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
      } = (0, yY.g)();
      return !0 === bY ? null : (0, eY.jsx)(eY.Fragment, {
        children: QY
      })
    }
    async function rY(YY) {
      if (!VY.achievementClientState.setShowcase(YY)) throw new Error("The showcase request wasn't sent")
    }

    function jY(YY) {
      let {
        snapshot: QY,
        canChange: bY,
        saveShowcase: lY = (bY ? rY : null),
        claims: HY = (bY ? AY : null),
        friends: vY,
        openOnKey: BY = null,
        tabsInMenuBar: VY = !0
      } = YY;
      const {
        t: CY
      } = (0, qY.B)(), oY = {
        claims: HY,
        saveShowcase: lY,
        rarities: (0, yY.d)(),
        friends: vY
      };
      return (0, eY.jsx)(KY.b, {
        className: "AchievementsMenu",
        children: (0, eY.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, eY.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, eY.jsx)(fY.d, {
              level: QY.level,
              wide: !0
            }), HY && (0, eY.jsx)(ZY.d, {
              snapshot: QY,
              claims: HY,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !QY.hasRecord && (0, eY.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: CY("achievements:noRecordYet")
            }), !bY && 0 === QY.claimable.length && QY.unclaimed.length > 0 && (0, eY.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: CY("achievements:readOnly")
            })]
          }), (0, eY.jsx)(pY.d, {
            snapshot: QY,
            context: oY,
            openOnKey: BY,
            tabsInMenuBar: VY
          })]
        })
      })
    }
  },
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
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);