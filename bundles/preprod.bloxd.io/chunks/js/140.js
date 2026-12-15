export const id = 140;
export const ids = [140];
export const modules = {
  7641: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => nD
    });
    var kD = FD(1952),
      sD = FD(66),
      UD = FD(1447),
      xD = FD(1385),
      dD = FD(1377),
      uD = FD(2906),
      pD = FD(1942),
      zD = FD(1875),
      jD = FD(1368),
      tD = FD(1324),
      eD = FD(1862),
      yD = FD(6352),
      hD = FD(2458),
      rD = FD(1788),
      GD = FD(5155),
      BD = FD(1968),
      LD = FD(1349);
    const SD = [{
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
      fD = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function nD() {
      var DD;
      const {
        t: JD
      } = (0, UD.I)(), FD = (0, pD.useNavigatePreserveSearch)(), nD = (0, kD.p)(), {
        isUserContextUpdating: qD
      } = (0, xD.b)(), ID = (0, uD.g)("studio"), cD = (0, dD.m)(), CD = (ZD = nD.pathname).startsWith(BD.u) ? null : ZD.startsWith(fD.docs) ? "docs" : ZD.startsWith(fD.leaderboard) ? "leaderboard" : "myGames";
      var ZD;
      const VD = null === (DD = (0, hD.g)()) || void 0 === DD ? void 0 : DD.pageNav,
        bD = function(DD) {
          return DD.startsWith(BD.u) ? {
            title: "studio:backToStudio",
            icon: "arrow-left",
            to: fD.myGames
          } : {
            title: "studio:leaveStudio",
            icon: "left-from-bracket",
            to: "/"
          }
        }(nD.pathname);
      return (0, sD.useEffect)((() => {
        tD.d.close({
          gameState: "studio"
        })
      }), []), (0, LD.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [ID && void 0 === VD && (0, LD.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, LD.jsx)(GD.c, {})
        }), (0, LD.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, LD.jsxs)("div", {
            className: "StudioTop",
            children: [void 0 === VD && (0, LD.jsx)(jD.b, {
              show: !0,
              socialBarIsDocked: ID
            }), (0, LD.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, LD.jsx)(yD.d, {
                icon: bD.icon,
                onClick: () => {
                  FD(bD.to)
                },
                children: JD(bD.title)
              }), (0, LD.jsx)("div", {
                className: "StudioNavTabs",
                children: SD.map((DD => (0, LD.jsxs)(eD.X, {
                  active: CD === DD.id,
                  href: fD[DD.id],
                  onClick: () => {
                    FD(fD[DD.id])
                  },
                  children: [(0, LD.jsx)(rD.e, {
                    name: DD.icon
                  }), !cD && JD(DD.title)]
                }, DD.id)))
              })]
            })]
          }), (0, LD.jsxs)("main", {
            className: "StudioBottom",
            children: [qD && (0, LD.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, LD.jsx)(zD.c, {})
            }), !qD && (0, LD.jsx)("div", {
              className: "StudioContent",
              children: (0, LD.jsx)(kD.g, {})
            })]
          })]
        }), void 0 !== VD && (0, LD.jsx)(VD, {})]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);