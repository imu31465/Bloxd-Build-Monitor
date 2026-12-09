export const id = 128;
export const ids = [128];
export const modules = {
  6925: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => ce
    });
    var le = je(1863),
      Me = je(69),
      ae = je(1412),
      Re = je(1333),
      ne = je(1329),
      Ye = je(2589),
      re = je(1850),
      oe = je(1782),
      Ke = je(1322),
      ie = je(20),
      Ae = je(1768),
      we = je(1676),
      fe = je(4739),
      Ne = je(1876),
      Pe = je(1515);
    const me = [{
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
      pe = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function ce() {
      const {
        t: ee
      } = (0, ae.F)(), Qe = (0, re.useNavigatePreserveSearch)(), je = (0, le.r)(), {
        isUserContextUpdating: ce
      } = (0, Re.c)(), ve = (0, Ye.c)("studio"), Se = (0, ne.l)(), he = (Ge = je.pathname).startsWith(Ne.z) ? null : Ge.startsWith(pe.docs) ? "docs" : Ge.startsWith(pe.leaderboard) ? "leaderboard" : "myGames";
      var Ge;
      const Fe = function(ee) {
        return ee.startsWith(Ne.z) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: pe.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(je.pathname);
      return (0, Me.useEffect)((() => {
        ie.d.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, Pe.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [ve && (0, Pe.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, Pe.jsx)(fe.d, {})
        }), (0, Pe.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, Pe.jsxs)("div", {
            className: "StudioTop",
            children: [(0, Pe.jsx)(Ke.c, {
              show: !0,
              socialBarIsDocked: ve
            }), (0, Pe.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, Pe.jsx)(Ae.e, {
                icon: Fe.icon,
                onClick: () => {
                  Qe(Fe.to)
                },
                children: ee(Fe.title)
              }), (0, Pe.jsx)("div", {
                className: "StudioNavTabs",
                children: me.map((je => (0, Pe.jsxs)(Ae.$, {
                  active: he === je.id,
                  href: pe[je.id],
                  onClick: () => {
                    Qe(pe[je.id])
                  },
                  children: [(0, Pe.jsx)(we.e, {
                    name: je.icon
                  }), !Se && ee(je.title)]
                }, je.id)))
              })]
            })]
          }), (0, Pe.jsxs)("main", {
            className: "StudioBottom",
            children: [ce && (0, Pe.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, Pe.jsx)(oe.d, {})
            }), !ce && (0, Pe.jsx)("div", {
              className: "StudioContent",
              children: (0, Pe.jsx)(le.g, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);