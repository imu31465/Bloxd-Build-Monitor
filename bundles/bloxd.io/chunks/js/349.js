export const id = 349;
export const ids = [349];
export const modules = {
  45626: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      AchievementsMenuBody: () => ZN,
      AchievementsTabLabel: () => XN,
      AchievementsTabShown: () => iN,
      default: () => gN
    });
    eN(40208);
    var tN = eN(77),
      ON = eN(435),
      VN = eN(21),
      uN = eN(1441),
      KN = eN(1842),
      HN = eN(45633),
      FN = eN(45674),
      fN = eN(45677),
      rN = eN(45691),
      dN = eN(45745),
      LN = eN(45706),
      BN = eN(45750),
      jN = eN(40255),
      TN = eN(45755),
      hN = eN(1521);
    const RN = 9;

    function XN() {
      var NN, nN;
      const {
        t: eN,
        selectedLanguage: tN
      } = (0, uN.D)(), {
        claimable: ON
      } = (0, FN.e)(), KN = (0, FN.h)(), {
        openEverythingMenuName: HN
      } = (0, VN.s)(["openEverythingMenuName"]), fN = (0, jN.l)(KN || null === HN ? null : BN.c), rN = (0, BN.e)("loaded" === fN.status ? fN.response : null, null), dN = KN ? ON.length : null !== (NN = null === (nN = rN.snapshot) || void 0 === nN ? void 0 : nN.claimable.length) && void 0 !== NN ? NN : 0, LN = tN.code;
      return (0, hN.jsxs)(hN.Fragment, {
        children: [eN("achievements:tab"), dN > 0 && (0, hN.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": eN("achievements:toClaim", {
            count: dN.toLocaleString(LN)
          }),
          children: dN > RN ? `${RN.toLocaleString(LN)}+` : dN.toLocaleString(LN)
        })]
      })
    }
    const YN = {
      claim: async NN => {
        if (!HN.achievementClientState.claim(NN)) throw new Error("The claim request wasn't sent");
        (0, jN.i)()
      },
      claimAll: async () => {
        if (!HN.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, jN.i)()
      }
    };

    function gN() {
      const NN = (0, FN.e)(),
        nN = (0, FN.h)(),
        eN = (0, LN.h)(),
        [ON] = (0, tN.useState)(TN.f);
      (0, tN.useEffect)((() => {
        (0, KN.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, TN.d)()
      }), []);
      const VN = (0, jN.l)(nN ? null : BN.c),
        uN = (0, BN.e)("loaded" === VN.status ? VN.response : null, BN.b);
      return nN || null !== uN.snapshot ? (0, hN.jsx)(ZN, {
        snapshot: nN ? NN : uN.snapshot,
        canChange: nN,
        saveShowcase: nN ? wN : uN.saveShowcase,
        claims: nN ? YN : uN.claims,
        friends: eN,
        openOnKey: ON
      }) : (0, hN.jsx)(JN, {
        failed: "loading" !== VN.status
      })
    }

    function JN(NN) {
      let {
        failed: nN
      } = NN;
      const {
        t: eN
      } = (0, uN.D)();
      return (0, hN.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, hN.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, hN.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: nN && (0, hN.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: eN("achievements:loadFailed")
            })
          })
        })
      })
    }

    function iN(NN) {
      let {
        children: nN
      } = NN;
      const {
        hidden: eN
      } = (0, FN.e)(), {
        openEverythingMenuName: uN
      } = (0, VN.s)(["openEverythingMenuName"]), KN = !0 === eN && uN === ON.w;
      return (0, tN.useEffect)((() => {
        KN && VN.d.set({
          openEverythingMenuName: ON.o.SETTINGS
        })
      }), [KN]), !0 === eN ? null : (0, hN.jsx)(hN.Fragment, {
        children: nN
      })
    }
    async function wN(NN) {
      if (!HN.achievementClientState.setShowcase(NN)) throw new Error("The showcase request wasn't sent")
    }

    function ZN(NN) {
      let {
        snapshot: nN,
        canChange: eN,
        saveShowcase: tN = (eN ? wN : null),
        claims: ON = (eN ? YN : null),
        friends: VN,
        openOnKey: KN = null
      } = NN;
      const {
        t: HN
      } = (0, uN.D)(), LN = {
        claims: ON,
        saveShowcase: tN,
        rarities: (0, FN.d)(),
        friends: VN
      };
      return (0, hN.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, hN.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, hN.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, hN.jsx)(dN.d, {
              level: nN.level,
              wide: !0
            }), ON && (0, hN.jsx)(rN.e, {
              snapshot: nN,
              claims: ON,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !nN.hasRecord && (0, hN.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: HN("achievements:noRecordYet")
            }), !eN && 0 === nN.claimable.length && nN.unclaimed.length > 0 && (0, hN.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: HN("achievements:readOnly")
            })]
          }), (0, hN.jsx)(fN.d, {
            snapshot: nN,
            context: LN,
            openOnKey: KN
          })]
        })
      })
    }
  },
  45755: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN,
      f: () => uN,
      h: () => VN
    });
    const tN = 5e3;
    let ON = null;

    function VN(NN) {
      ON = {
        key: NN,
        atMs: performance.now()
      }
    }

    function uN() {
      return ON && performance.now() - ON.atMs < tN ? ON.key : null
    }

    function KN() {
      ON = null
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);