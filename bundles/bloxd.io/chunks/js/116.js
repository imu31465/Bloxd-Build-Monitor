export const id = 116;
export const ids = [116];
export const modules = {
  6067: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => ax
    });
    var rx = Ox(1857),
      Kx = Ox(64),
      hx = Ox(1360),
      cx = Ox(1289),
      Jx = Ox(1281),
      tx = Ox(2479),
      Sx = Ox(1844),
      Dx = Ox(1636),
      ox = Ox(1273),
      ix = Ox(17),
      Xx = Ox(1778),
      Ix = Ox(1641),
      jx = Ox(3897),
      Nx = Ox(1872),
      Ax = Ox(1484);
    const fx = [{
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
      Tx = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function ax() {
      const {
        t: xx
      } = (0, hx.D)(), Hx = (0, Sx.useNavigatePreserveSearch)(), Ox = (0, rx.x)(), {
        isUserContextUpdating: ax
      } = (0, cx.b)(), Px = (0, tx.c)("studio"), zx = (0, Jx.i)(), Wx = (Yx = Ox.pathname).startsWith(Nx.s) ? null : Yx.startsWith(Tx.docs) ? "docs" : Yx.startsWith(Tx.leaderboard) ? "leaderboard" : "myGames";
      var Yx;
      const Fx = function(xx) {
        if (!xx.startsWith(Nx.s)) return {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        };
        const Hx = (0, Sx.getPreviousLocation)();
        return {
          title: "general:back",
          icon: "arrow-left",
          to: null !== Hx && Hx.startsWith(Tx.myGames) ? -1 : Tx.myGames
        }
      }(Ox.pathname);
      return (0, Kx.useEffect)((() => {
        ix.b.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, Ax.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [Px && (0, Ax.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, Ax.jsx)(jx.b, {})
        }), (0, Ax.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, Ax.jsxs)("div", {
            className: "StudioTop",
            children: [(0, Ax.jsx)(ox.d, {
              show: !0,
              socialBarIsDocked: Px
            }), (0, Ax.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, Ax.jsx)(Xx.e, {
                icon: Fx.icon,
                onClick: () => {
                  Hx(Fx.to)
                },
                children: xx(Fx.title)
              }), (0, Ax.jsx)("div", {
                className: "StudioNavTabs",
                children: fx.map((Ox => (0, Ax.jsxs)(Xx.R, {
                  active: Wx === Ox.id,
                  href: Tx[Ox.id],
                  onClick: () => {
                    Hx(Tx[Ox.id])
                  },
                  children: [(0, Ax.jsx)(Ix.e, {
                    name: Ox.icon
                  }), !zx && xx(Ox.title)]
                }, Ox.id)))
              })]
            })]
          }), (0, Ax.jsxs)("main", {
            className: "StudioBottom",
            children: [ax && (0, Ax.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, Ax.jsx)(Dx.c, {})
            }), !ax && (0, Ax.jsx)("div", {
              className: "StudioContent",
              children: (0, Ax.jsx)(rx.f, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);