export const id = 120;
export const ids = [120];
export const modules = {
  6323: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => YV
    });
    var tV = PV(1807),
      pV = PV(70),
      fV = PV(1338),
      IV = PV(1270),
      SV = PV(1267),
      gV = PV(2506),
      jV = PV(1799),
      ZV = PV(1593),
      cV = PV(1259),
      bV = PV(24),
      kV = PV(1736),
      LV = PV(1596),
      TV = PV(4031),
      wV = PV(1826),
      nV = PV(1452);
    const eV = [{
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
      sV = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function YV() {
      const {
        t: VV
      } = (0, fV.F)(), XV = (0, jV.useNavigatePreserveSearch)(), PV = (0, tV.s)(), {
        isUserContextUpdating: YV
      } = (0, IV.d)(), UV = (0, gV.e)("studio"), CV = (0, SV.k)(), lV = (EV = PV.pathname).startsWith(wV.y) ? null : EV.startsWith(sV.docs) ? "docs" : EV.startsWith(sV.leaderboard) ? "leaderboard" : "myGames";
      var EV;
      const OV = function(VV) {
        if (!VV.startsWith(wV.y)) return {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        };
        const XV = (0, jV.getPreviousLocation)();
        return {
          title: "general:back",
          icon: "arrow-left",
          to: null !== XV && XV.startsWith(sV.myGames) ? -1 : sV.myGames
        }
      }(PV.pathname);
      return (0, pV.useEffect)((() => {
        bV.b.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, nV.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [UV && (0, nV.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, nV.jsx)(TV.d, {})
        }), (0, nV.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, nV.jsxs)("div", {
            className: "StudioTop",
            children: [(0, nV.jsx)(cV.e, {
              show: !0,
              socialBarIsDocked: UV
            }), (0, nV.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, nV.jsx)(kV.c, {
                icon: OV.icon,
                onClick: () => {
                  XV(OV.to)
                },
                children: VV(OV.title)
              }), (0, nV.jsx)("div", {
                className: "StudioNavTabs",
                children: eV.map((PV => (0, nV.jsxs)(kV.N, {
                  active: lV === PV.id,
                  href: sV[PV.id],
                  onClick: () => {
                    XV(sV[PV.id])
                  },
                  children: [(0, nV.jsx)(LV.e, {
                    name: PV.icon
                  }), !CV && VV(PV.title)]
                }, PV.id)))
              })]
            })]
          }), (0, nV.jsxs)("main", {
            className: "StudioBottom",
            children: [YV && (0, nV.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, nV.jsx)(ZV.d, {})
            }), !YV && (0, nV.jsx)("div", {
              className: "StudioContent",
              children: (0, nV.jsx)(tV.g, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);