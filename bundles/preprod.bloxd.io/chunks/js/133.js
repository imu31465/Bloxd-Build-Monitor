export const id = 133;
export const ids = [133];
export const modules = {
  7326: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => MT
    });
    var dT = NT(1901),
      yT = NT(78),
      rT = NT(1414),
      xT = NT(1337),
      YT = NT(1332),
      GT = NT(2718),
      oT = NT(1891),
      VT = NT(1842),
      hT = NT(1327),
      mT = NT(26),
      WT = NT(1828),
      BT = NT(1763),
      FT = NT(4999),
      RT = NT(1920),
      ST = NT(1513);
    const AT = [{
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
      DT = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function MT() {
      const {
        t: TT
      } = (0, rT.G)(), wT = (0, oT.useNavigatePreserveSearch)(), NT = (0, dT.z)(), {
        isUserContextUpdating: MT
      } = (0, xT.b)(), uT = (0, GT.g)("studio"), fT = (0, YT.l)(), kT = (XT = NT.pathname).startsWith(RT.n) ? null : XT.startsWith(DT.docs) ? "docs" : XT.startsWith(DT.leaderboard) ? "leaderboard" : "myGames";
      var XT;
      const UT = function(TT) {
        return TT.startsWith(RT.n) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: DT.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(NT.pathname);
      return (0, yT.useEffect)((() => {
        mT.b.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, ST.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [uT && (0, ST.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, ST.jsx)(FT.d, {})
        }), (0, ST.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, ST.jsxs)("div", {
            className: "StudioTop",
            children: [(0, ST.jsx)(hT.c, {
              show: !0,
              socialBarIsDocked: uT
            }), (0, ST.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, ST.jsx)(WT.e, {
                icon: UT.icon,
                onClick: () => {
                  wT(UT.to)
                },
                children: TT(UT.title)
              }), (0, ST.jsx)("div", {
                className: "StudioNavTabs",
                children: AT.map((NT => (0, ST.jsxs)(WT.W, {
                  active: kT === NT.id,
                  href: DT[NT.id],
                  onClick: () => {
                    wT(DT[NT.id])
                  },
                  children: [(0, ST.jsx)(BT.d, {
                    name: NT.icon
                  }), !fT && TT(NT.title)]
                }, NT.id)))
              })]
            })]
          }), (0, ST.jsxs)("main", {
            className: "StudioBottom",
            children: [MT && (0, ST.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, ST.jsx)(VT.b, {})
            }), !MT && (0, ST.jsx)("div", {
              className: "StudioContent",
              children: (0, ST.jsx)(dT.i, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);