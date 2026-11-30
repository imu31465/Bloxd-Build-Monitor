export const id = 116;
export const ids = [116];
export const modules = {
  6030: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => EC
    });
    var oC = lC(1767),
      aC = lC(81),
      PC = lC(1312),
      AC = lC(1228),
      KC = lC(1223),
      LC = lC(2390),
      vC = lC(1763),
      bC = lC(1572),
      cC = lC(1217),
      hC = lC(22),
      kC = lC(1700),
      QC = lC(1581),
      rC = lC(3873),
      yC = lC(1790),
      iC = lC(1431);
    const XC = [{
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
      RC = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function EC() {
      const {
        t: CC
      } = (0, PC.E)(), DC = (0, vC.useNavigatePreserveSearch)(), lC = (0, oC.r)(), {
        isUserContextUpdating: EC
      } = (0, AC.b)(), xC = (0, LC.b)("studio"), nC = (0, KC.g)(), wC = (uC = lC.pathname).startsWith(yC.t) ? null : uC.startsWith(RC.docs) ? "docs" : uC.startsWith(RC.leaderboard) ? "leaderboard" : "myGames";
      var uC;
      const jC = function(CC) {
        if (!CC.startsWith(yC.t)) return {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        };
        const DC = (0, vC.getPreviousLocation)();
        return {
          title: "general:back",
          icon: "arrow-left",
          to: null !== DC && DC.startsWith(RC.myGames) ? -1 : RC.myGames
        }
      }(lC.pathname);
      return (0, aC.useEffect)((() => {
        hC.e.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, iC.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [xC && (0, iC.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, iC.jsx)(rC.b, {})
        }), (0, iC.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, iC.jsxs)("div", {
            className: "StudioTop",
            children: [(0, iC.jsx)(cC.d, {
              show: !0,
              socialBarIsDocked: xC
            }), (0, iC.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, iC.jsx)(kC.c, {
                icon: jC.icon,
                onClick: () => {
                  DC(jC.to)
                },
                children: CC(jC.title)
              }), (0, iC.jsx)("div", {
                className: "StudioNavTabs",
                children: XC.map((lC => (0, iC.jsxs)(kC.P, {
                  active: wC === lC.id,
                  href: RC[lC.id],
                  onClick: () => {
                    DC(RC[lC.id])
                  },
                  children: [(0, iC.jsx)(QC.b, {
                    name: lC.icon
                  }), !nC && CC(lC.title)]
                }, lC.id)))
              })]
            })]
          }), (0, iC.jsxs)("main", {
            className: "StudioBottom",
            children: [EC && (0, iC.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, iC.jsx)(bC.e, {})
            }), !EC && (0, iC.jsx)("div", {
              className: "StudioContent",
              children: (0, iC.jsx)(oC.h, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);