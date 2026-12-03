export const id = 336;
export const ids = [336];
export const modules = {
  44497: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      AchievementsMenuBody: () => dI,
      AchievementsTabLabel: () => SI,
      AchievementsTabShown: () => KI,
      default: () => pI
    });
    sI(39347);
    var WI = sI(73),
      QI = sI(406),
      TI = sI(30),
      eI = sI(1468),
      gI = sI(1872),
      MI = sI(44506),
      OI = sI(44549),
      lI = sI(44556),
      AI = sI(44571),
      cI = sI(44628),
      zI = sI(1895),
      JI = sI(1388);
    const qI = 6e4;
    let XI = null;

    function wI() {
      const {
        userContext: II,
        isUserContextUpdating: RI
      } = (0, JI.b)(), [sI, QI] = (0, WI.useState)(null);
      return (0, WI.useEffect)((() => {
        if (RI) return;
        let sI = !0;
        return QI(null),
          function(II, RI) {
            var sI;
            if ((null === (sI = XI) || void 0 === sI ? void 0 : sI.userContext) === II && RI - XI.requestedAtMs < qI) return XI.response;
            const WI = zI.c.makeSocialApiRequest("/social/get-friends-achievements", II, {}),
              QI = {
                userContext: II,
                response: WI,
                requestedAtMs: RI
              };
            return XI = QI, WI.catch((() => {
              XI === QI && (XI = null)
            })), WI
          }(II, Date.now()).then((II => {
            sI && null !== II.achHeld && QI(II)
          })).catch((II => {
            console.error("Failed to load friends' achievements", II)
          })), () => {
            sI = !1
          }
      }), [RI, II]), sI
    }
    var EI = sI(44637),
      kI = sI(39398),
      bI = sI(44645),
      xI = sI(1575);

    function SI() {
      const {
        t: II
      } = (0, eI.H)(), {
        claimable: RI
      } = (0, OI.f)(), sI = (0, OI.i)();
      return (0, xI.jsxs)(xI.Fragment, {
        children: [II("achievements:tab"), sI && RI.length > 0 && (0, xI.jsx)("span", {
          className: "AchievementsTabDot"
        })]
      })
    }
    const HI = {
      claim: async II => {
        if (!MI.achievementClientState.claim(II)) throw new Error("The claim request wasn't sent")
      },
      claimAll: async () => {
        if (!MI.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent")
      }
    };

    function pI() {
      const II = (0, OI.f)(),
        RI = (0, OI.i)(),
        sI = wI(),
        [QI] = (0, WI.useState)(bI.e);
      (0, WI.useEffect)((() => {
        (0, gI.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, bI.d)()
      }), []);
      const TI = (0, kI.f)(RI ? null : {
          achAll: !0
        }),
        eI = (0, EI.f)("loaded" === TI.status ? TI.response : null, EI.d);
      return RI || null !== eI.snapshot ? (0, xI.jsx)(dI, {
        snapshot: RI ? II : eI.snapshot,
        canChange: RI,
        saveShowcase: RI ? rI : eI.saveShowcase,
        claims: RI ? HI : eI.claims,
        friends: sI,
        openOnKey: QI
      }) : (0, xI.jsx)(vI, {
        failed: "loading" !== TI.status
      })
    }

    function vI(II) {
      let {
        failed: RI
      } = II;
      const {
        t: sI
      } = (0, eI.H)();
      return (0, xI.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, xI.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, xI.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: RI && (0, xI.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: sI("achievements:loadFailed")
            })
          })
        })
      })
    }

    function KI(II) {
      let {
        children: RI
      } = II;
      const {
        hidden: sI
      } = (0, OI.f)(), {
        openEverythingMenuName: eI
      } = (0, TI.n)(["openEverythingMenuName"]), gI = !0 === sI && eI === QI.B;
      return (0, WI.useEffect)((() => {
        gI && TI.b.set({
          openEverythingMenuName: QI.p.SETTINGS
        })
      }), [gI]), !0 === sI ? null : (0, xI.jsx)(xI.Fragment, {
        children: RI
      })
    }
    async function rI(II) {
      if (!MI.achievementClientState.setShowcase(II)) throw new Error("The showcase request wasn't sent")
    }

    function dI(II) {
      let {
        snapshot: RI,
        canChange: sI,
        saveShowcase: WI = (sI ? rI : null),
        claims: QI = (sI ? HI : null),
        friends: TI,
        openOnKey: gI = null
      } = II;
      const {
        t: MI
      } = (0, eI.H)(), zI = {
        claims: QI,
        saveShowcase: WI,
        rarities: (0, OI.c)(),
        friends: TI
      };
      return (0, xI.jsx)("div", {
        className: "AchievementsMenu",
        children: (0, xI.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, xI.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, xI.jsx)(cI.b, {
              level: RI.level,
              wide: !0
            }), QI && (0, xI.jsx)(AI.e, {
              snapshot: RI,
              claims: QI,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !RI.hasRecord && (0, xI.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: MI("achievements:noRecordYet")
            }), !sI && 0 === RI.claimable.length && RI.unclaimed.length > 0 && (0, xI.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: MI("achievements:readOnly")
            })]
          }), (0, xI.jsx)(lI.c, {
            snapshot: RI,
            context: zI,
            openOnKey: gI
          })]
        })
      })
    }
  },
  44645: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      e: () => eI,
      h: () => TI
    });
    const WI = 5e3;
    let QI = null;

    function TI(II) {
      QI = {
        key: II,
        atMs: performance.now()
      }
    }

    function eI() {
      return QI && performance.now() - QI.atMs < WI ? QI.key : null
    }

    function gI() {
      QI = null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);