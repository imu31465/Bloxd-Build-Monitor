export const id = 357;
export const ids = [357];
export const modules = {
  44955: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      AchievementsMenuBody: () => NU,
      AchievementsTabLabel: () => HU,
      AchievementsTabShown: () => SU,
      default: () => RU
    });
    eU(42035);
    var nU = eU(70),
      FU = eU(460),
      OU = eU(1414),
      pU = eU(1527),
      KU = eU(2004),
      TU = eU(44560),
      wU = eU(44558),
      qU = eU(44963),
      uU = eU(44973),
      AU = eU(45008),
      lU = eU(44982),
      JU = eU(45015),
      WU = eU(42059),
      aU = eU(45039),
      zU = eU(39160),
      fU = eU(1435);
    const tU = 9;

    function HU(UU) {
      var jU, eU;
      let {
        nameClassName: nU
      } = UU;
      const {
        t: FU,
        selectedLanguage: OU
      } = (0, pU.P)(), {
        claimable: KU
      } = (0, wU.h)(), TU = (0, wU.l)(), qU = (0, WU.g)(TU ? null : JU.h), uU = (0, JU.k)("loaded" === qU.status ? qU.response : null, null), AU = TU ? KU.length : null !== (jU = null === (eU = uU.snapshot) || void 0 === eU ? void 0 : eU.claimable.length) && void 0 !== jU ? jU : 0, lU = OU.code;
      return (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)("span", {
          className: nU,
          children: FU("achievements:tab")
        }), AU > 0 && (0, fU.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": FU("achievements:toClaim", {
            count: AU.toLocaleString(lU)
          }),
          children: AU > tU ? `${tU.toLocaleString(lU)}+` : AU.toLocaleString(lU)
        })]
      })
    }
    const DU = {
      claim: async UU => {
        if (!TU.achievementClientState.claim(UU)) throw new Error("The claim request wasn't sent");
        (0, WU.e)()
      },
      claimAll: async () => {
        if (!TU.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, WU.e)()
      }
    };

    function RU() {
      const UU = (0, wU.h)(),
        jU = !0 === UU.hidden;
      (0, nU.useEffect)((() => {
        jU && OU.d.openPage(FU.q.SETTINGS)
      }), [jU]);
      const eU = (0, wU.l)(),
        pU = (0, lU.h)(),
        [TU] = (0, nU.useState)(aU.c);
      (0, nU.useEffect)((() => {
        (0, KU.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, aU.b)()
      }), []);
      const qU = (0, WU.g)(eU ? null : JU.h),
        uU = (0, JU.k)("loaded" === qU.status ? qU.response : null, JU.d);
      return eU || null !== uU.snapshot ? (0, fU.jsx)(NU, {
        snapshot: eU ? UU : uU.snapshot,
        canChange: eU,
        saveShowcase: eU ? cU : uU.saveShowcase,
        claims: eU ? DU : uU.claims,
        friends: pU,
        openOnKey: TU
      }) : (0, fU.jsx)(LU, {
        failed: "loading" !== qU.status
      })
    }

    function LU(UU) {
      let {
        failed: jU
      } = UU;
      const {
        t: eU
      } = (0, pU.P)();
      return (0, fU.jsx)(zU.c, {
        className: "AchievementsMenu",
        children: (0, fU.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, fU.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: jU && (0, fU.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: eU("achievements:loadFailed")
            })
          })
        })
      })
    }

    function SU(UU) {
      let {
        children: jU
      } = UU;
      const {
        hidden: eU
      } = (0, wU.h)();
      return !0 === eU ? null : (0, fU.jsx)(fU.Fragment, {
        children: jU
      })
    }
    async function cU(UU) {
      if (!TU.achievementClientState.setShowcase(UU)) throw new Error("The showcase request wasn't sent")
    }

    function NU(UU) {
      let {
        snapshot: jU,
        canChange: eU,
        saveShowcase: nU = (eU ? cU : null),
        claims: FU = (eU ? DU : null),
        friends: OU,
        openOnKey: KU = null,
        tabsInMenuBar: TU = !0
      } = UU;
      const {
        t: lU
      } = (0, pU.P)(), JU = {
        claims: FU,
        saveShowcase: nU,
        rarities: (0, wU.d)(),
        friends: OU
      };
      return (0, fU.jsx)(zU.c, {
        className: "AchievementsMenu",
        children: (0, fU.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, fU.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, fU.jsx)(AU.b, {
              level: jU.level,
              wide: !0
            }), FU && (0, fU.jsx)(uU.e, {
              snapshot: jU,
              claims: FU,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !jU.hasRecord && (0, fU.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: lU("achievements:noRecordYet")
            }), !eU && 0 === jU.claimable.length && jU.unclaimed.length > 0 && (0, fU.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: lU("achievements:readOnly")
            })]
          }), (0, fU.jsx)(qU.d, {
            snapshot: jU,
            context: JU,
            openOnKey: KU,
            tabsInMenuBar: TU
          })]
        })
      })
    }
  },
  45039: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      c: () => pU,
      d: () => OU
    });
    const nU = 5e3;
    let FU = null;

    function OU(UU) {
      FU = {
        key: UU,
        atMs: performance.now()
      }
    }

    function pU() {
      return FU && performance.now() - FU.atMs < nU ? FU.key : null
    }

    function KU() {
      FU = null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);