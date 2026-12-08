export const id = 128;
export const ids = [128];
export const modules = {
  6939: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => ZP
    });
    var AP = RP(1871),
      fP = RP(71),
      sP = RP(1442),
      SP = RP(1357),
      GP = RP(1348),
      lP = RP(2632),
      wP = RP(1857),
      IP = RP(1797),
      gP = RP(1345),
      jP = RP(16),
      vP = RP(1784),
      yP = RP(1706),
      zP = RP(4733),
      pP = RP(1890),
      xP = RP(1536);
    const LP = [{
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
      HP = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function ZP() {
      const {
        t: PP
      } = (0, sP.A)(), JP = (0, wP.useNavigatePreserveSearch)(), RP = (0, AP.s)(), {
        isUserContextUpdating: ZP
      } = (0, SP.e)(), nP = (0, lP.e)("studio"), DP = (0, GP.o)(), TP = (hP = RP.pathname).startsWith(pP.w) ? null : hP.startsWith(HP.docs) ? "docs" : hP.startsWith(HP.leaderboard) ? "leaderboard" : "myGames";
      var hP;
      const aP = function(PP) {
        return PP.startsWith(pP.w) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: HP.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(RP.pathname);
      return (0, fP.useEffect)((() => {
        jP.e.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, xP.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [nP && (0, xP.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, xP.jsx)(zP.e, {})
        }), (0, xP.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, xP.jsxs)("div", {
            className: "StudioTop",
            children: [(0, xP.jsx)(gP.b, {
              show: !0,
              socialBarIsDocked: nP
            }), (0, xP.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, xP.jsx)(vP.b, {
                icon: aP.icon,
                onClick: () => {
                  JP(aP.to)
                },
                children: PP(aP.title)
              }), (0, xP.jsx)("div", {
                className: "StudioNavTabs",
                children: LP.map((RP => (0, xP.jsxs)(vP.O, {
                  active: TP === RP.id,
                  href: HP[RP.id],
                  onClick: () => {
                    JP(HP[RP.id])
                  },
                  children: [(0, xP.jsx)(yP.b, {
                    name: RP.icon
                  }), !DP && PP(RP.title)]
                }, RP.id)))
              })]
            })]
          }), (0, xP.jsxs)("main", {
            className: "StudioBottom",
            children: [ZP && (0, xP.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, xP.jsx)(IP.b, {})
            }), !ZP && (0, xP.jsx)("div", {
              className: "StudioContent",
              children: (0, xP.jsx)(AP.h, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);