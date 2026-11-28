export const id = 115;
export const ids = [115];
export const modules = {
  5766: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => IJ
    });
    var eJ = cJ(1623),
      sJ = cJ(45),
      nJ = cJ(1201),
      WJ = cJ(1138),
      PJ = cJ(1125),
      xJ = cJ(2248),
      FJ = cJ(1610),
      iJ = cJ(1400),
      hJ = cJ(1122),
      SJ = cJ(16),
      RJ = cJ(1536),
      CJ = cJ(1409),
      tJ = cJ(3739),
      gJ = cJ(1637),
      pJ = cJ(1317);
    const qJ = [{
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
      jJ = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function IJ() {
      const {
        t: JJ
      } = (0, nJ.y)(), ZJ = (0, FJ.useNavigatePreserveSearch)(), cJ = (0, eJ.q)(), {
        isUserContextUpdating: IJ
      } = (0, WJ.b)(), wJ = (0, xJ.d)(), LJ = (0, PJ.i)(), AJ = (bJ = cJ.pathname).startsWith(gJ.r) ? null : bJ.startsWith(jJ.docs) ? "docs" : bJ.startsWith(jJ.leaderboard) ? "leaderboard" : "myGames";
      var bJ;
      const EJ = function(JJ) {
        if (!JJ.startsWith(gJ.r)) return {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        };
        const ZJ = (0, FJ.getPreviousLocation)();
        return {
          title: "general:back",
          icon: "arrow-left",
          to: null !== ZJ && ZJ.startsWith(jJ.myGames) ? -1 : jJ.myGames
        }
      }(cJ.pathname);
      return (0, sJ.useEffect)((() => {
        SJ.d.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, pJ.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [wJ && (0, pJ.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, pJ.jsx)(tJ.e, {})
        }), (0, pJ.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, pJ.jsxs)("div", {
            className: "StudioTop",
            children: [(0, pJ.jsx)(hJ.c, {
              show: !0,
              socialBarIsDocked: wJ
            }), (0, pJ.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, pJ.jsx)(RJ.c, {
                icon: EJ.icon,
                onClick: () => {
                  ZJ(EJ.to)
                },
                children: JJ(EJ.title)
              }), (0, pJ.jsx)("div", {
                className: "StudioNavTabs",
                children: qJ.map((cJ => (0, pJ.jsxs)(RJ.X, {
                  active: AJ === cJ.id,
                  href: jJ[cJ.id],
                  onClick: () => {
                    ZJ(jJ[cJ.id])
                  },
                  children: [(0, pJ.jsx)(CJ.e, {
                    name: cJ.icon
                  }), !LJ && JJ(cJ.title)]
                }, cJ.id)))
              })]
            })]
          }), (0, pJ.jsxs)("main", {
            className: "StudioBottom",
            children: [IJ && (0, pJ.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, pJ.jsx)(iJ.d, {})
            }), !IJ && (0, pJ.jsx)("div", {
              className: "StudioContent",
              children: (0, pJ.jsx)(eJ.e, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);