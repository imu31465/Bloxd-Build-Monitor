export const id = 335;
export const ids = [335];
export const modules = {
  44292: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      AchievementsMenuBody: () => xF,
      AchievementsTabLabel: () => fF,
      AchievementsTabShown: () => LF,
      default: () => eF
    });
    IF(39227);
    var KF = IF(83),
      sF = IF(440),
      AF = IF(26),
      uF = IF(1393),
      iF = IF(1745),
      bF = IF(44299),
      oF = IF(44323),
      rF = IF(44331),
      GF = IF(44345),
      kF = IF(44396),
      QF = IF(1756),
      YF = IF(1316);
    const zF = 6e4;
    let BF = null;

    function JF() {
      const {
        userContext: FF,
        isUserContextUpdating: cF
      } = (0, YF.e)(), [IF, sF] = (0, KF.useState)(null);
      return (0, KF.useEffect)((() => {
        if (cF) return;
        let IF = !0;
        return sF(null),
          function(FF, cF) {
            var IF;
            if ((null === (IF = BF) || void 0 === IF ? void 0 : IF.userContext) === FF && cF - BF.requestedAtMs < zF) return BF.response;
            const KF = QF.d.makeSocialApiRequest("/social/get-friends-achievements", FF, {}),
              sF = {
                userContext: FF,
                response: KF,
                requestedAtMs: cF
              };
            return BF = sF, KF.catch((() => {
              BF === sF && (BF = null)
            })), KF
          }(FF, Date.now()).then((FF => {
            IF && null !== FF.achHeld && sF(FF)
          })).catch((FF => {
            console.error("Failed to load friends' achievements", FF)
          })), () => {
            IF = !1
          }
      }), [cF, FF]), IF
    }
    var SF = IF(44400),
      VF = IF(39278),
      tF = IF(44412),
      RF = IF(1490);
    const pF = 9;

    function fF() {
      var FF, cF;
      const {
        t: IF,
        selectedLanguage: KF
      } = (0, uF.F)(), {
        claimable: sF
      } = (0, oF.g)(), iF = (0, oF.h)(), {
        openEverythingMenuName: bF
      } = (0, AF.n)(["openEverythingMenuName"]), rF = (0, VF.k)(iF || null === bF ? null : SF.i), GF = (0, SF.k)("loaded" === rF.status ? rF.response : null, null), kF = iF ? sF.length : null !== (FF = null === (cF = GF.snapshot) || void 0 === cF ? void 0 : cF.claimable.length) && void 0 !== FF ? FF : 0, QF = KF.code;
      return (0, RF.jsxs)(RF.Fragment, {
        children: [IF("achievements:tab"), kF > 0 && (0, RF.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": IF("achievements:toClaim", {
            count: kF.toLocaleString(QF)
          }),
          children: kF > pF ? `${pF.toLocaleString(QF)}+` : kF.toLocaleString(QF)
        })]
      })
    }
    const MF = {
      claim: async FF => {
        if (!bF.achievementClientState.claim(FF)) throw new Error("The claim request wasn't sent");
        (0, VF.g)()
      },
      claimAll: async () => {
        if (!bF.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, VF.g)()
      }
    };

    function eF() {
      const FF = (0, oF.g)(),
        cF = (0, oF.h)(),
        IF = JF(),
        [sF] = (0, KF.useState)(tF.e);
      (0, KF.useEffect)((() => {
        (0, iF.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, tF.d)()
      }), []);
      const AF = (0, VF.k)(cF ? null : SF.i),
        uF = (0, SF.k)("loaded" === AF.status ? AF.response : null, SF.e);
      return cF || null !== uF.snapshot ? (0, RF.jsx)(xF, {
        snapshot: cF ? FF : uF.snapshot,
        canChange: cF,
        saveShowcase: cF ? CF : uF.saveShowcase,
        claims: cF ? MF : uF.claims,
        friends: IF,
        openOnKey: sF
      }) : (0, RF.jsx)(DF, {
        failed: "loading" !== AF.status
      })
    }

    function DF(FF) {
      let {
        failed: cF
      } = FF;
      const {
        t: IF
      } = (0, uF.F)();
      return (0, RF.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, RF.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, RF.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: cF && (0, RF.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: IF("achievements:loadFailed")
            })
          })
        })
      })
    }

    function LF(FF) {
      let {
        children: cF
      } = FF;
      const {
        hidden: IF
      } = (0, oF.g)(), {
        openEverythingMenuName: uF
      } = (0, AF.n)(["openEverythingMenuName"]), iF = !0 === IF && uF === sF.B;
      return (0, KF.useEffect)((() => {
        iF && AF.c.set({
          openEverythingMenuName: sF.q.SETTINGS
        })
      }), [iF]), !0 === IF ? null : (0, RF.jsx)(RF.Fragment, {
        children: cF
      })
    }
    async function CF(FF) {
      if (!bF.achievementClientState.setShowcase(FF)) throw new Error("The showcase request wasn't sent")
    }

    function xF(FF) {
      let {
        snapshot: cF,
        canChange: IF,
        saveShowcase: KF = (IF ? CF : null),
        claims: sF = (IF ? MF : null),
        friends: AF,
        openOnKey: iF = null
      } = FF;
      const {
        t: bF
      } = (0, uF.F)(), QF = {
        claims: sF,
        saveShowcase: KF,
        rarities: (0, oF.e)(),
        friends: AF
      };
      return (0, RF.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, RF.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, RF.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, RF.jsx)(kF.d, {
              level: cF.level,
              wide: !0
            }), sF && (0, RF.jsx)(GF.c, {
              snapshot: cF,
              claims: sF,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !cF.hasRecord && (0, RF.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: bF("achievements:noRecordYet")
            }), !IF && 0 === cF.claimable.length && cF.unclaimed.length > 0 && (0, RF.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: bF("achievements:readOnly")
            })]
          }), (0, RF.jsx)(rF.d, {
            snapshot: cF,
            context: QF,
            openOnKey: iF
          })]
        })
      })
    }
  },
  44412: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      e: () => uF,
      i: () => AF
    });
    const KF = 5e3;
    let sF = null;

    function AF(FF) {
      sF = {
        key: FF,
        atMs: performance.now()
      }
    }

    function uF() {
      return sF && performance.now() - sF.atMs < KF ? sF.key : null
    }

    function iF() {
      sF = null
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);