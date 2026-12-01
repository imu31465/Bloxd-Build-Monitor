export const id = 120;
export const ids = [120];
export const modules = {
  6034: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => Se
    });
    var Be = Pe(1780),
      fe = Pe(59),
      Ee = Pe(1355),
      Ne = Pe(1272),
      Qe = Pe(1266),
      Fe = Pe(2448),
      ge = Pe(1769),
      Ue = Pe(1576),
      Ke = Pe(1260),
      ke = Pe(24),
      ie = Pe(1702),
      de = Pe(1585),
      me = Pe(3814),
      Oe = Pe(1799),
      Re = Pe(1456);
    const ue = [{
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
      Ze = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function Se() {
      const {
        t: ee
      } = (0, Ee.A)(), Me = (0, ge.useNavigatePreserveSearch)(), Pe = (0, Be.r)(), {
        isUserContextUpdating: Se
      } = (0, Ne.c)(), re = (0, Fe.e)("studio"), Ie = (0, Qe.i)(), De = (be = Pe.pathname).startsWith(Oe.z) ? null : be.startsWith(Ze.docs) ? "docs" : be.startsWith(Ze.leaderboard) ? "leaderboard" : "myGames";
      var be;
      const ve = function(ee) {
        if (!ee.startsWith(Oe.z)) return {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        };
        const Me = (0, ge.getPreviousLocation)();
        return {
          title: "general:back",
          icon: "arrow-left",
          to: null !== Me && Me.startsWith(Ze.myGames) ? -1 : Ze.myGames
        }
      }(Pe.pathname);
      return (0, fe.useEffect)((() => {
        ke.d.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, Re.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [re && (0, Re.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, Re.jsx)(me.e, {})
        }), (0, Re.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, Re.jsxs)("div", {
            className: "StudioTop",
            children: [(0, Re.jsx)(Ke.d, {
              show: !0,
              socialBarIsDocked: re
            }), (0, Re.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, Re.jsx)(ie.e, {
                icon: ve.icon,
                onClick: () => {
                  Me(ve.to)
                },
                children: ee(ve.title)
              }), (0, Re.jsx)("div", {
                className: "StudioNavTabs",
                children: ue.map((Pe => (0, Re.jsxs)(ie.S, {
                  active: De === Pe.id,
                  href: Ze[Pe.id],
                  onClick: () => {
                    Me(Ze[Pe.id])
                  },
                  children: [(0, Re.jsx)(de.c, {
                    name: Pe.icon
                  }), !Ie && ee(Pe.title)]
                }, Pe.id)))
              })]
            })]
          }), (0, Re.jsxs)("main", {
            className: "StudioBottom",
            children: [Se && (0, Re.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, Re.jsx)(Ue.d, {})
            }), !Se && (0, Re.jsx)("div", {
              className: "StudioContent",
              children: (0, Re.jsx)(Be.d, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);