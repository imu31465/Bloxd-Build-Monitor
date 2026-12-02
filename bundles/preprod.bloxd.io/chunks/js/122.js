export const id = 122;
export const ids = [122];
export const modules = {
  6365: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => eU
    });
    var qU = yU(1877),
      RU = yU(68),
      DU = yU(1440),
      VU = yU(1369),
      kU = yU(1361),
      MU = yU(2570),
      ZU = yU(1870),
      nU = yU(1812),
      TU = yU(1356),
      hU = yU(21),
      PU = yU(1799),
      pU = yU(1721),
      mU = yU(4082),
      CU = yU(1889),
      wU = yU(1548);
    const KU = [{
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
      FU = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function eU() {
      const {
        t: UU
      } = (0, DU.J)(), oU = (0, ZU.useNavigatePreserveSearch)(), yU = (0, qU.s)(), {
        isUserContextUpdating: eU
      } = (0, VU.c)(), lU = (0, MU.b)("studio"), sU = (0, kU.e)(), rU = (aU = yU.pathname).startsWith(CU.A) ? null : aU.startsWith(FU.docs) ? "docs" : aU.startsWith(FU.leaderboard) ? "leaderboard" : "myGames";
      var aU;
      const OU = function(UU) {
        return UU.startsWith(CU.A) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: FU.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(yU.pathname);
      return (0, RU.useEffect)((() => {
        hU.e.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, wU.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [lU && (0, wU.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, wU.jsx)(mU.d, {})
        }), (0, wU.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, wU.jsxs)("div", {
            className: "StudioTop",
            children: [(0, wU.jsx)(TU.d, {
              show: !0,
              socialBarIsDocked: lU
            }), (0, wU.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, wU.jsx)(PU.c, {
                icon: OU.icon,
                onClick: () => {
                  oU(OU.to)
                },
                children: UU(OU.title)
              }), (0, wU.jsx)("div", {
                className: "StudioNavTabs",
                children: KU.map((yU => (0, wU.jsxs)(PU.S, {
                  active: rU === yU.id,
                  href: FU[yU.id],
                  onClick: () => {
                    oU(FU[yU.id])
                  },
                  children: [(0, wU.jsx)(pU.c, {
                    name: yU.icon
                  }), !sU && UU(yU.title)]
                }, yU.id)))
              })]
            })]
          }), (0, wU.jsxs)("main", {
            className: "StudioBottom",
            children: [eU && (0, wU.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, wU.jsx)(nU.b, {})
            }), !eU && (0, wU.jsx)("div", {
              className: "StudioContent",
              children: (0, wU.jsx)(qU.e, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);