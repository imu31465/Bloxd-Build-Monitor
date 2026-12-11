export const id = 133;
export const ids = [133];
export const modules = {
  7256: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => ux
    });
    var Kx = Hx(1857),
      rx = Hx(76),
      vx = Hx(1391),
      Bx = Hx(1326),
      ox = Hx(1319),
      fx = Hx(2642),
      cx = Hx(1845),
      Tx = Hx(1781),
      px = Hx(1317),
      hx = Hx(25),
      Px = Hx(1772),
      Zx = Hx(1700),
      jx = Hx(4914),
      Yx = Hx(1870),
      Sx = Hx(1482);
    const dx = [{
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
      Gx = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function ux() {
      const {
        t: xx
      } = (0, vx.J)(), Ex = (0, cx.useNavigatePreserveSearch)(), Hx = (0, Kx.r)(), {
        isUserContextUpdating: ux
      } = (0, Bx.c)(), ax = (0, fx.i)("studio"), Rx = (0, ox.k)(), tx = (Ax = Hx.pathname).startsWith(Yx.t) ? null : Ax.startsWith(Gx.docs) ? "docs" : Ax.startsWith(Gx.leaderboard) ? "leaderboard" : "myGames";
      var Ax;
      const bx = function(xx) {
        return xx.startsWith(Yx.t) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: Gx.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(Hx.pathname);
      return (0, rx.useEffect)((() => {
        hx.d.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, Sx.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [ax && (0, Sx.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, Sx.jsx)(jx.e, {})
        }), (0, Sx.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, Sx.jsxs)("div", {
            className: "StudioTop",
            children: [(0, Sx.jsx)(px.c, {
              show: !0,
              socialBarIsDocked: ax
            }), (0, Sx.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, Sx.jsx)(Px.c, {
                icon: bx.icon,
                onClick: () => {
                  Ex(bx.to)
                },
                children: xx(bx.title)
              }), (0, Sx.jsx)("div", {
                className: "StudioNavTabs",
                children: dx.map((Hx => (0, Sx.jsxs)(Px.ab, {
                  active: tx === Hx.id,
                  href: Gx[Hx.id],
                  onClick: () => {
                    Ex(Gx[Hx.id])
                  },
                  children: [(0, Sx.jsx)(Zx.c, {
                    name: Hx.icon
                  }), !Rx && xx(Hx.title)]
                }, Hx.id)))
              })]
            })]
          }), (0, Sx.jsxs)("main", {
            className: "StudioBottom",
            children: [ux && (0, Sx.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, Sx.jsx)(Tx.d, {})
            }), !ux && (0, Sx.jsx)("div", {
              className: "StudioContent",
              children: (0, Sx.jsx)(Kx.d, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);