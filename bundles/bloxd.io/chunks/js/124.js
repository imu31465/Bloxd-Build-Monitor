export const id = 124;
export const ids = [124];
export const modules = {
  6506: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => vU
    });
    var tU = FU(1872),
      aU = FU(55),
      gU = FU(1424),
      pU = FU(1342),
      nU = FU(1338),
      NU = FU(2624),
      dU = FU(1862),
      AU = FU(1811),
      oU = FU(1336),
      WU = FU(22),
      KU = FU(1796),
      xU = FU(1712),
      LU = FU(4191),
      eU = FU(1887),
      bU = FU(1548);
    const qU = [{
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
      CU = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function vU() {
      const {
        t: UU
      } = (0, gU.C)(), uU = (0, dU.useNavigatePreserveSearch)(), FU = (0, tU.u)(), {
        isUserContextUpdating: vU
      } = (0, pU.b)(), iU = (0, NU.e)("studio"), sU = (0, nU.g)(), GU = (PU = FU.pathname).startsWith(eU.t) ? null : PU.startsWith(CU.docs) ? "docs" : PU.startsWith(CU.leaderboard) ? "leaderboard" : "myGames";
      var PU;
      const hU = function(UU) {
        return UU.startsWith(eU.t) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: CU.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(FU.pathname);
      return (0, aU.useEffect)((() => {
        WU.d.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, bU.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [iU && (0, bU.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, bU.jsx)(LU.c, {})
        }), (0, bU.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, bU.jsxs)("div", {
            className: "StudioTop",
            children: [(0, bU.jsx)(oU.c, {
              show: !0,
              socialBarIsDocked: iU
            }), (0, bU.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, bU.jsx)(KU.c, {
                icon: hU.icon,
                onClick: () => {
                  uU(hU.to)
                },
                children: UU(hU.title)
              }), (0, bU.jsx)("div", {
                className: "StudioNavTabs",
                children: qU.map((FU => (0, bU.jsxs)(KU.bb, {
                  active: GU === FU.id,
                  href: CU[FU.id],
                  onClick: () => {
                    uU(CU[FU.id])
                  },
                  children: [(0, bU.jsx)(xU.c, {
                    name: FU.icon
                  }), !sU && UU(FU.title)]
                }, FU.id)))
              })]
            })]
          }), (0, bU.jsxs)("main", {
            className: "StudioBottom",
            children: [vU && (0, bU.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, bU.jsx)(AU.d, {})
            }), !vU && (0, bU.jsx)("div", {
              className: "StudioContent",
              children: (0, bU.jsx)(tU.g, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);