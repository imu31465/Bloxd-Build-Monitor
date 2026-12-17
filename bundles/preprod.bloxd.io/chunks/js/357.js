export const id = 357;
export const ids = [357];
export const modules = {
  44623: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      AchievementsMenuBody: () => RO,
      AchievementsTabLabel: () => CO,
      AchievementsTabShown: () => sO,
      default: () => KO
    });
    MO(41639);
    var TO = MO(63),
      SO = MO(383),
      HO = MO(1357),
      IO = MO(1489),
      uO = MO(1960),
      kO = MO(44265),
      aO = MO(44258),
      QO = MO(44630),
      LO = MO(44636),
      gO = MO(44670),
      zO = MO(44643),
      EO = MO(44673),
      PO = MO(41666),
      xO = MO(44691),
      XO = MO(38727),
      pO = MO(1386);
    const wO = 9;

    function CO(OO) {
      var DO, MO;
      let {
        nameClassName: TO
      } = OO;
      const {
        t: SO,
        selectedLanguage: HO
      } = (0, IO.E)(), {
        claimable: uO
      } = (0, aO.f)(), kO = (0, aO.j)(), QO = (0, PO.j)(kO ? null : EO.i), LO = (0, EO.m)("loaded" === QO.status ? QO.response : null, null), gO = kO ? uO.length : null !== (DO = null === (MO = LO.snapshot) || void 0 === MO ? void 0 : MO.claimable.length) && void 0 !== DO ? DO : 0, zO = HO.code;
      return (0, pO.jsxs)(pO.Fragment, {
        children: [(0, pO.jsx)("span", {
          className: TO,
          children: SO("achievements:tab")
        }), gO > 0 && (0, pO.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": SO("achievements:toClaim", {
            count: gO.toLocaleString(zO)
          }),
          children: gO > wO ? `${wO.toLocaleString(zO)}+` : gO.toLocaleString(zO)
        })]
      })
    }
    const ZO = {
      claim: async OO => {
        if (!kO.achievementClientState.claim(OO)) throw new Error("The claim request wasn't sent");
        (0, PO.g)()
      },
      claimAll: async () => {
        if (!kO.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, PO.g)()
      }
    };

    function KO() {
      const OO = (0, aO.f)(),
        DO = !0 === OO.hidden;
      (0, TO.useEffect)((() => {
        DO && HO.i.openPage(SO.s.SETTINGS)
      }), [DO]);
      const MO = (0, aO.j)(),
        IO = (0, zO.e)(),
        [kO] = (0, TO.useState)(xO.g);
      (0, TO.useEffect)((() => {
        (0, uO.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, xO.d)()
      }), []);
      const QO = (0, PO.j)(MO ? null : EO.i),
        LO = (0, EO.m)("loaded" === QO.status ? QO.response : null, EO.e);
      return MO || null !== LO.snapshot ? (0, pO.jsx)(RO, {
        snapshot: MO ? OO : LO.snapshot,
        canChange: MO,
        saveShowcase: MO ? AO : LO.saveShowcase,
        claims: MO ? ZO : LO.claims,
        friends: IO,
        openOnKey: kO
      }) : (0, pO.jsx)(UO, {
        failed: "loading" !== QO.status
      })
    }

    function UO(OO) {
      let {
        failed: DO
      } = OO;
      const {
        t: MO
      } = (0, IO.E)();
      return (0, pO.jsx)(XO.b, {
        className: "AchievementsMenu",
        children: (0, pO.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, pO.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: DO && (0, pO.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: MO("achievements:loadFailed")
            })
          })
        })
      })
    }

    function sO(OO) {
      let {
        children: DO
      } = OO;
      const {
        hidden: MO
      } = (0, aO.f)();
      return !0 === MO ? null : (0, pO.jsx)(pO.Fragment, {
        children: DO
      })
    }
    async function AO(OO) {
      if (!kO.achievementClientState.setShowcase(OO)) throw new Error("The showcase request wasn't sent")
    }

    function RO(OO) {
      let {
        snapshot: DO,
        canChange: MO,
        saveShowcase: TO = (MO ? AO : null),
        claims: SO = (MO ? ZO : null),
        friends: HO,
        openOnKey: uO = null,
        tabsInMenuBar: kO = !0
      } = OO;
      const {
        t: zO
      } = (0, IO.E)(), EO = {
        claims: SO,
        saveShowcase: TO,
        rarities: (0, aO.d)(),
        friends: HO
      };
      return (0, pO.jsx)(XO.b, {
        className: "AchievementsMenu",
        children: (0, pO.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, pO.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, pO.jsx)(gO.d, {
              level: DO.level,
              wide: !0
            }), SO && (0, pO.jsx)(LO.b, {
              snapshot: DO,
              claims: SO,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !DO.hasRecord && (0, pO.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: zO("achievements:noRecordYet")
            }), !MO && 0 === DO.claimable.length && DO.unclaimed.length > 0 && (0, pO.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: zO("achievements:readOnly")
            })]
          }), (0, pO.jsx)(QO.d, {
            snapshot: DO,
            context: EO,
            openOnKey: uO,
            tabsInMenuBar: kO
          })]
        })
      })
    }
  },
  44691: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      g: () => IO,
      h: () => HO
    });
    const TO = 5e3;
    let SO = null;

    function HO(OO) {
      SO = {
        key: OO,
        atMs: performance.now()
      }
    }

    function IO() {
      return SO && performance.now() - SO.atMs < TO ? SO.key : null
    }

    function uO() {
      SO = null
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);