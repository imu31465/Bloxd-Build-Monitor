export const id = 124;
export const ids = [124];
export const modules = {
  6587: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => tF
    });
    var KF = IF(1786),
      sF = IF(83),
      AF = IF(1393),
      uF = IF(1316),
      iF = IF(1307),
      bF = IF(2516),
      oF = IF(1775),
      rF = IF(1722),
      GF = IF(1300),
      kF = IF(26),
      QF = IF(1714),
      YF = IF(1625),
      zF = IF(4056),
      BF = IF(1800),
      JF = IF(1490);
    const SF = [{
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
      VF = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function tF() {
      const {
        t: FF
      } = (0, AF.F)(), cF = (0, oF.useNavigatePreserveSearch)(), IF = (0, KF.w)(), {
        isUserContextUpdating: tF
      } = (0, uF.e)(), RF = (0, bF.d)("studio"), pF = (0, iF.k)(), fF = (MF = IF.pathname).startsWith(BF.u) ? null : MF.startsWith(VF.docs) ? "docs" : MF.startsWith(VF.leaderboard) ? "leaderboard" : "myGames";
      var MF;
      const eF = function(FF) {
        return FF.startsWith(BF.u) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: VF.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(IF.pathname);
      return (0, sF.useEffect)((() => {
        kF.c.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, JF.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [RF && (0, JF.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, JF.jsx)(zF.d, {})
        }), (0, JF.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, JF.jsxs)("div", {
            className: "StudioTop",
            children: [(0, JF.jsx)(GF.c, {
              show: !0,
              socialBarIsDocked: RF
            }), (0, JF.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, JF.jsx)(QF.d, {
                icon: eF.icon,
                onClick: () => {
                  cF(eF.to)
                },
                children: FF(eF.title)
              }), (0, JF.jsx)("div", {
                className: "StudioNavTabs",
                children: SF.map((IF => (0, JF.jsxs)(QF.T, {
                  active: fF === IF.id,
                  href: VF[IF.id],
                  onClick: () => {
                    cF(VF[IF.id])
                  },
                  children: [(0, JF.jsx)(YF.b, {
                    name: IF.icon
                  }), !pF && FF(IF.title)]
                }, IF.id)))
              })]
            })]
          }), (0, JF.jsxs)("main", {
            className: "StudioBottom",
            children: [tF && (0, JF.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, JF.jsx)(rF.b, {})
            }), !tF && (0, JF.jsx)("div", {
              className: "StudioContent",
              children: (0, JF.jsx)(KF.h, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);