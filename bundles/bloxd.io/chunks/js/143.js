export const id = 143;
export const ids = [143];
export const modules = {
  7947: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => KI
    });
    var pI = iI(2089),
      rI = iI(66),
      mI = iI(1566),
      EI = iI(1481),
      gI = iI(1477),
      wI = iI(2909),
      MI = iI(2083),
      uI = iI(2021),
      xI = iI(1469),
      kI = iI(1429),
      eI = iI(2008),
      PI = iI(6638),
      DI = iI(4646),
      LI = iI(1908),
      XI = iI(5432),
      HI = iI(2107),
      qI = iI(1453);
    const hI = [{
        id: "myGames",
        icon: "joystick",
        title: "studio:myGames"
      }, {
        id: "leaderboard",
        icon: "trophy",
        title: "studio:leaderboard"
      }, {
        id: "docs",
        icon: "file-lines",
        title: "general:docs"
      }],
      ZI = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function KI() {
      var II;
      const {
        t: JI
      } = (0, mI.D)(), iI = (0, MI.useNavigatePreserveSearch)(), KI = (0, pI.r)(), {
        isUserContextUpdating: yI
      } = (0, EI.b)(), cI = (0, wI.i)("studio"), nI = (0, gI.w)(), CI = (FI = KI.pathname).startsWith(HI.w) ? null : FI.startsWith(ZI.docs) ? "docs" : FI.startsWith(ZI.leaderboard) ? "leaderboard" : "myGames";
      var FI;
      const NI = null === (II = (0, DI.r)()) || void 0 === II ? void 0 : II.pageNav,
        AI = function(II) {
          return II.startsWith(HI.w) ? {
            title: "studio:backToStudio",
            icon: "arrow-left",
            to: ZI.myGames
          } : {
            title: "studio:leaveStudio",
            icon: "left-from-bracket",
            to: "/"
          }
        }(KI.pathname),
        VI = (0, DI.d)();
      return (0, rI.useEffect)((() => {
        kI.b.close({
          gameState: "studio"
        })
      }), []), (0, qI.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [cI && void 0 === NI && (0, qI.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, qI.jsx)(XI.d, {})
        }), (0, qI.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, qI.jsxs)("div", {
            className: "StudioTop",
            children: [void 0 === NI && (0, qI.jsx)(xI.e, {
              show: !0,
              socialBarIsDocked: cI
            }), (0, qI.jsxs)("nav", {
              className: "StudioNav",
              children: [VI && (0, qI.jsx)(PI.e, {
                fallback: () => {
                  iI(AI.to, {
                    replace: !0
                  })
                }
              }), !VI && (0, qI.jsx)(PI.d, {
                icon: AI.icon,
                onClick: () => {
                  iI(AI.to)
                },
                children: JI(AI.title)
              }), (0, qI.jsx)("div", {
                className: "StudioNavTabs",
                children: hI.map((II => (0, qI.jsxs)(eI.V, {
                  active: CI === II.id,
                  href: ZI[II.id],
                  onClick: () => {
                    iI(ZI[II.id])
                  },
                  children: [(0, qI.jsx)(LI.d, {
                    name: II.icon
                  }), !nI && JI(II.title)]
                }, II.id)))
              })]
            })]
          }), (0, qI.jsxs)("main", {
            className: "StudioBottom",
            children: [yI && (0, qI.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, qI.jsx)(uI.d, {})
            }), !yI && (0, qI.jsx)("div", {
              className: "StudioContent",
              children: (0, qI.jsx)(pI.e, {})
            })]
          })]
        }), void 0 !== NI && (0, qI.jsx)(NI, {})]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);