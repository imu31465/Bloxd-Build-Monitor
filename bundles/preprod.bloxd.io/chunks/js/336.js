export const id = 336;
export const ids = [336];
export const modules = {
  44691: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      AchievementsMenuBody: () => cU,
      AchievementsTabLabel: () => sU,
      AchievementsTabShown: () => EU,
      default: () => PU
    });
    FU(39516);
    var tU = FU(55),
      aU = FU(371),
      gU = FU(22),
      pU = FU(1424),
      nU = FU(1833),
      NU = FU(44698),
      dU = FU(44732),
      AU = FU(44735),
      oU = FU(44753),
      WU = FU(44793),
      KU = FU(1849),
      xU = FU(1342);
    const LU = 6e4;
    let eU = null;

    function bU() {
      const {
        userContext: UU,
        isUserContextUpdating: uU
      } = (0, xU.b)(), [FU, aU] = (0, tU.useState)(null);
      return (0, tU.useEffect)((() => {
        if (uU) return;
        let FU = !0;
        return aU(null),
          function(UU, uU) {
            var FU;
            if ((null === (FU = eU) || void 0 === FU ? void 0 : FU.userContext) === UU && uU - eU.requestedAtMs < LU) return eU.response;
            const tU = KU.e.makeSocialApiRequest("/social/get-friends-achievements", UU, {}),
              aU = {
                userContext: UU,
                response: tU,
                requestedAtMs: uU
              };
            return eU = aU, tU.catch((() => {
              eU === aU && (eU = null)
            })), tU
          }(UU, Date.now()).then((UU => {
            FU && null !== UU.achHeld && aU(UU)
          })).catch((UU => {
            console.error("Failed to load friends' achievements", UU)
          })), () => {
            FU = !1
          }
      }), [uU, UU]), FU
    }
    var qU = FU(44801),
      CU = FU(39595),
      vU = FU(44817),
      iU = FU(1548);

    function sU() {
      const {
        t: UU
      } = (0, pU.C)(), {
        claimable: uU
      } = (0, dU.e)(), FU = (0, dU.g)();
      return (0, iU.jsxs)(iU.Fragment, {
        children: [UU("achievements:tab"), FU && uU.length > 0 && (0, iU.jsx)("span", {
          className: "AchievementsTabDot"
        })]
      })
    }
    const GU = {
      claim: async UU => {
        if (!NU.achievementClientState.claim(UU)) throw new Error("The claim request wasn't sent")
      },
      claimAll: async () => {
        if (!NU.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent")
      }
    };

    function PU() {
      const UU = (0, dU.e)(),
        uU = (0, dU.g)(),
        FU = bU(),
        [aU] = (0, tU.useState)(vU.f);
      (0, tU.useEffect)((() => {
        (0, nU.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, vU.d)()
      }), []);
      const gU = (0, CU.h)(uU ? null : {
          achAll: !0
        }),
        pU = (0, qU.e)("loaded" === gU.status ? gU.response : null, qU.b);
      return uU || null !== pU.snapshot ? (0, iU.jsx)(cU, {
        snapshot: uU ? UU : pU.snapshot,
        canChange: uU,
        saveShowcase: uU ? yU : pU.saveShowcase,
        claims: uU ? GU : pU.claims,
        friends: FU,
        openOnKey: aU
      }) : (0, iU.jsx)(hU, {
        failed: "loading" !== gU.status
      })
    }

    function hU(UU) {
      let {
        failed: uU
      } = UU;
      const {
        t: FU
      } = (0, pU.C)();
      return (0, iU.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, iU.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, iU.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: uU && (0, iU.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: FU("achievements:loadFailed")
            })
          })
        })
      })
    }

    function EU(UU) {
      let {
        children: uU
      } = UU;
      const {
        hidden: FU
      } = (0, dU.e)(), {
        openEverythingMenuName: pU
      } = (0, gU.m)(["openEverythingMenuName"]), nU = !0 === FU && pU === aU.A;
      return (0, tU.useEffect)((() => {
        nU && gU.d.set({
          openEverythingMenuName: aU.q.SETTINGS
        })
      }), [nU]), !0 === FU ? null : (0, iU.jsx)(iU.Fragment, {
        children: uU
      })
    }
    async function yU(UU) {
      if (!NU.achievementClientState.setShowcase(UU)) throw new Error("The showcase request wasn't sent")
    }

    function cU(UU) {
      let {
        snapshot: uU,
        canChange: FU,
        saveShowcase: tU = (FU ? yU : null),
        claims: aU = (FU ? GU : null),
        friends: gU,
        openOnKey: nU = null
      } = UU;
      const {
        t: NU
      } = (0, pU.C)(), KU = {
        claims: aU,
        saveShowcase: tU,
        rarities: (0, dU.d)(),
        friends: gU
      };
      return (0, iU.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, iU.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, iU.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, iU.jsx)(WU.e, {
              level: uU.level,
              wide: !0
            }), aU && (0, iU.jsx)(oU.b, {
              snapshot: uU,
              claims: aU,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !uU.hasRecord && (0, iU.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: NU("achievements:noRecordYet")
            }), !FU && 0 === uU.claimable.length && uU.unclaimed.length > 0 && (0, iU.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: NU("achievements:readOnly")
            })]
          }), (0, iU.jsx)(AU.b, {
            snapshot: uU,
            context: KU,
            openOnKey: nU
          })]
        })
      })
    }
  },
  44817: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      f: () => pU,
      g: () => gU
    });
    const tU = 5e3;
    let aU = null;

    function gU(UU) {
      aU = {
        key: UU,
        atMs: performance.now()
      }
    }

    function pU() {
      return aU && performance.now() - aU.atMs < tU ? aU.key : null
    }

    function nU() {
      aU = null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);