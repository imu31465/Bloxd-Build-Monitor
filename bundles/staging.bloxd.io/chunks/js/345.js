export const id = 345;
export const ids = [345];
export const modules = {
  45430: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      AchievementsMenuBody: () => aP,
      AchievementsTabLabel: () => HP,
      AchievementsTabShown: () => TP,
      default: () => nP
    });
    RP(39906);
    var AP = RP(71),
      fP = RP(445),
      sP = RP(16),
      SP = RP(1442),
      GP = RP(1826),
      lP = RP(45433),
      wP = RP(45476),
      IP = RP(45480),
      gP = RP(45495),
      jP = RP(45547),
      vP = RP(45510),
      yP = RP(45553),
      zP = RP(39941),
      pP = RP(45563),
      xP = RP(1536);
    const LP = 9;

    function HP() {
      var PP, JP;
      const {
        t: RP,
        selectedLanguage: AP
      } = (0, SP.A)(), {
        claimable: fP
      } = (0, wP.d)(), GP = (0, wP.g)(), {
        openEverythingMenuName: lP
      } = (0, sP.q)(["openEverythingMenuName"]), IP = (0, zP.f)(GP || null === lP ? null : yP.e), gP = (0, yP.h)("loaded" === IP.status ? IP.response : null, null), jP = GP ? fP.length : null !== (PP = null === (JP = gP.snapshot) || void 0 === JP ? void 0 : JP.claimable.length) && void 0 !== PP ? PP : 0, vP = AP.code;
      return (0, xP.jsxs)(xP.Fragment, {
        children: [RP("achievements:tab"), jP > 0 && (0, xP.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": RP("achievements:toClaim", {
            count: jP.toLocaleString(vP)
          }),
          children: jP > LP ? `${LP.toLocaleString(vP)}+` : jP.toLocaleString(vP)
        })]
      })
    }
    const ZP = {
      claim: async PP => {
        if (!lP.achievementClientState.claim(PP)) throw new Error("The claim request wasn't sent");
        (0, zP.d)()
      },
      claimAll: async () => {
        if (!lP.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, zP.d)()
      }
    };

    function nP() {
      const PP = (0, wP.d)(),
        JP = (0, wP.g)(),
        RP = (0, vP.h)(),
        [fP] = (0, AP.useState)(pP.e);
      (0, AP.useEffect)((() => {
        (0, GP.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, pP.d)()
      }), []);
      const sP = (0, zP.f)(JP ? null : yP.e),
        SP = (0, yP.h)("loaded" === sP.status ? sP.response : null, yP.d);
      return JP || null !== SP.snapshot ? (0, xP.jsx)(aP, {
        snapshot: JP ? PP : SP.snapshot,
        canChange: JP,
        saveShowcase: JP ? hP : SP.saveShowcase,
        claims: JP ? ZP : SP.claims,
        friends: RP,
        openOnKey: fP
      }) : (0, xP.jsx)(DP, {
        failed: "loading" !== sP.status
      })
    }

    function DP(PP) {
      let {
        failed: JP
      } = PP;
      const {
        t: RP
      } = (0, SP.A)();
      return (0, xP.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, xP.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, xP.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: JP && (0, xP.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: RP("achievements:loadFailed")
            })
          })
        })
      })
    }

    function TP(PP) {
      let {
        children: JP
      } = PP;
      const {
        hidden: RP
      } = (0, wP.d)(), {
        openEverythingMenuName: SP
      } = (0, sP.q)(["openEverythingMenuName"]), GP = !0 === RP && SP === fP.B;
      return (0, AP.useEffect)((() => {
        GP && sP.e.set({
          openEverythingMenuName: fP.r.SETTINGS
        })
      }), [GP]), !0 === RP ? null : (0, xP.jsx)(xP.Fragment, {
        children: JP
      })
    }
    async function hP(PP) {
      if (!lP.achievementClientState.setShowcase(PP)) throw new Error("The showcase request wasn't sent")
    }

    function aP(PP) {
      let {
        snapshot: JP,
        canChange: RP,
        saveShowcase: AP = (RP ? hP : null),
        claims: fP = (RP ? ZP : null),
        friends: sP,
        openOnKey: GP = null
      } = PP;
      const {
        t: lP
      } = (0, SP.A)(), vP = {
        claims: fP,
        saveShowcase: AP,
        rarities: (0, wP.c)(),
        friends: sP
      };
      return (0, xP.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, xP.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, xP.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, xP.jsx)(jP.d, {
              level: JP.level,
              wide: !0
            }), fP && (0, xP.jsx)(gP.e, {
              snapshot: JP,
              claims: fP,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !JP.hasRecord && (0, xP.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: lP("achievements:noRecordYet")
            }), !RP && 0 === JP.claimable.length && JP.unclaimed.length > 0 && (0, xP.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: lP("achievements:readOnly")
            })]
          }), (0, xP.jsx)(IP.b, {
            snapshot: JP,
            context: vP,
            openOnKey: GP
          })]
        })
      })
    }
  },
  45563: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      e: () => SP,
      f: () => sP
    });
    const AP = 5e3;
    let fP = null;

    function sP(PP) {
      fP = {
        key: PP,
        atMs: performance.now()
      }
    }

    function SP() {
      return fP && performance.now() - fP.atMs < AP ? fP.key : null
    }

    function GP() {
      fP = null
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);