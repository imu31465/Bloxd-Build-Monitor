export const id = 124;
export const ids = [124];
export const modules = {
  6525: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => bI
    });
    var WI = sI(1934),
      QI = sI(73),
      TI = sI(1468),
      eI = sI(1388),
      gI = sI(1379),
      MI = sI(2648),
      OI = sI(1918),
      lI = sI(1845),
      AI = sI(1374),
      cI = sI(30),
      zI = sI(1829),
      JI = sI(1747),
      qI = sI(4148),
      XI = sI(1954),
      wI = sI(1575);
    const EI = [{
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
      kI = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function bI() {
      const {
        t: II
      } = (0, TI.H)(), RI = (0, OI.useNavigatePreserveSearch)(), sI = (0, WI.w)(), {
        isUserContextUpdating: bI
      } = (0, eI.b)(), xI = (0, MI.e)("studio"), SI = (0, gI.g)(), HI = (pI = sI.pathname).startsWith(XI.u) ? null : pI.startsWith(kI.docs) ? "docs" : pI.startsWith(kI.leaderboard) ? "leaderboard" : "myGames";
      var pI;
      const vI = function(II) {
        return II.startsWith(XI.u) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: kI.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(sI.pathname);
      return (0, QI.useEffect)((() => {
        cI.b.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, wI.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [xI && (0, wI.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, wI.jsx)(qI.c, {})
        }), (0, wI.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, wI.jsxs)("div", {
            className: "StudioTop",
            children: [(0, wI.jsx)(AI.b, {
              show: !0,
              socialBarIsDocked: xI
            }), (0, wI.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, wI.jsx)(zI.c, {
                icon: vI.icon,
                onClick: () => {
                  RI(vI.to)
                },
                children: II(vI.title)
              }), (0, wI.jsx)("div", {
                className: "StudioNavTabs",
                children: EI.map((sI => (0, wI.jsxs)(zI.V, {
                  active: HI === sI.id,
                  href: kI[sI.id],
                  onClick: () => {
                    RI(kI[sI.id])
                  },
                  children: [(0, wI.jsx)(JI.b, {
                    name: sI.icon
                  }), !SI && II(sI.title)]
                }, sI.id)))
              })]
            })]
          }), (0, wI.jsxs)("main", {
            className: "StudioBottom",
            children: [bI && (0, wI.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, wI.jsx)(lI.b, {})
            }), !bI && (0, wI.jsx)("div", {
              className: "StudioContent",
              children: (0, wI.jsx)(WI.i, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);