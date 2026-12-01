export const id = 120;
export const ids = [120];
export const modules = {
  6154: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => DF
    });
    var HF = pF(1742),
      oF = pF(51),
      vF = pF(1314),
      WF = pF(1247),
      tF = pF(1239),
      KF = pF(2353),
      zF = pF(1730),
      CF = pF(1545),
      qF = pF(1237),
      gF = pF(20),
      iF = pF(1665),
      lF = pF(1550),
      sF = pF(3844),
      ZF = pF(1759),
      yF = pF(1429);
    const JF = [{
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
      RF = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function DF() {
      const {
        t: FF
      } = (0, vF.C)(), jF = (0, zF.useNavigatePreserveSearch)(), pF = (0, HF.q)(), {
        isUserContextUpdating: DF
      } = (0, WF.c)(), hF = (0, KF.d)("studio"), bF = (0, tF.g)(), OF = (YF = pF.pathname).startsWith(ZF.r) ? null : YF.startsWith(RF.docs) ? "docs" : YF.startsWith(RF.leaderboard) ? "leaderboard" : "myGames";
      var YF;
      const XF = function(FF) {
        if (!FF.startsWith(ZF.r)) return {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        };
        const jF = (0, zF.getPreviousLocation)();
        return {
          title: "general:back",
          icon: "arrow-left",
          to: null !== jF && jF.startsWith(RF.myGames) ? -1 : RF.myGames
        }
      }(pF.pathname);
      return (0, oF.useEffect)((() => {
        gF.e.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, yF.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [hF && (0, yF.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, yF.jsx)(sF.b, {})
        }), (0, yF.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, yF.jsxs)("div", {
            className: "StudioTop",
            children: [(0, yF.jsx)(qF.b, {
              show: !0,
              socialBarIsDocked: hF
            }), (0, yF.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, yF.jsx)(iF.c, {
                icon: XF.icon,
                onClick: () => {
                  jF(XF.to)
                },
                children: FF(XF.title)
              }), (0, yF.jsx)("div", {
                className: "StudioNavTabs",
                children: JF.map((pF => (0, yF.jsxs)(iF.O, {
                  active: OF === pF.id,
                  href: RF[pF.id],
                  onClick: () => {
                    jF(RF[pF.id])
                  },
                  children: [(0, yF.jsx)(lF.e, {
                    name: pF.icon
                  }), !bF && FF(pF.title)]
                }, pF.id)))
              })]
            })]
          }), (0, yF.jsxs)("main", {
            className: "StudioBottom",
            children: [DF && (0, yF.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, yF.jsx)(CF.b, {})
            }), !DF && (0, yF.jsx)("div", {
              className: "StudioContent",
              children: (0, yF.jsx)(HF.g, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);