export const id = 127;
export const ids = [127];
export const modules = {
  6919: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Yx
    });
    var Zx = gx(1855),
      Px = gx(74),
      Ux = gx(1429),
      bx = gx(1369),
      Fx = gx(1363),
      fx = gx(2627),
      zx = gx(1844),
      kx = gx(1780),
      sx = gx(1359),
      ax = gx(24),
      wx = gx(1770),
      Nx = gx(1693),
      lx = gx(4663),
      Ix = gx(1867),
      cx = gx(1526);
    const vx = [{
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
      dx = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function Yx() {
      const {
        t: xx
      } = (0, Ux.D)(), px = (0, zx.useNavigatePreserveSearch)(), gx = (0, Zx.t)(), {
        isUserContextUpdating: Yx
      } = (0, bx.c)(), qx = (0, fx.b)("studio"), hx = (0, Fx.m)(), nx = (ox = gx.pathname).startsWith(Ix.r) ? null : ox.startsWith(dx.docs) ? "docs" : ox.startsWith(dx.leaderboard) ? "leaderboard" : "myGames";
      var ox;
      const Lx = function(xx) {
        return xx.startsWith(Ix.r) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: dx.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(gx.pathname);
      return (0, Px.useEffect)((() => {
        ax.e.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, cx.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [qx && (0, cx.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, cx.jsx)(lx.b, {})
        }), (0, cx.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, cx.jsxs)("div", {
            className: "StudioTop",
            children: [(0, cx.jsx)(sx.c, {
              show: !0,
              socialBarIsDocked: qx
            }), (0, cx.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, cx.jsx)(wx.e, {
                icon: Lx.icon,
                onClick: () => {
                  px(Lx.to)
                },
                children: xx(Lx.title)
              }), (0, cx.jsx)("div", {
                className: "StudioNavTabs",
                children: vx.map((gx => (0, cx.jsxs)(wx.S, {
                  active: nx === gx.id,
                  href: dx[gx.id],
                  onClick: () => {
                    px(dx[gx.id])
                  },
                  children: [(0, cx.jsx)(Nx.b, {
                    name: gx.icon
                  }), !hx && xx(gx.title)]
                }, gx.id)))
              })]
            })]
          }), (0, cx.jsxs)("main", {
            className: "StudioBottom",
            children: [Yx && (0, cx.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, cx.jsx)(kx.e, {})
            }), !Yx && (0, cx.jsx)("div", {
              className: "StudioContent",
              children: (0, cx.jsx)(Zx.h, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);