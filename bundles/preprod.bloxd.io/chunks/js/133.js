export const id = 133;
export const ids = [133];
export const modules = {
  7517: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Vp
    });
    var Zp = gp(2030),
      Tp = gp(64),
      zp = gp(1521),
      Op = gp(1437),
      Dp = gp(1432),
      ap = gp(2838),
      Bp = gp(2023),
      Ip = gp(1962),
      lp = gp(1427),
      bp = gp(1401),
      jp = gp(1954),
      qp = gp(1875),
      Cp = gp(5190),
      ip = gp(2050),
      Up = gp(1620);
    const rp = [{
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
      dp = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function Vp() {
      const {
        t: pp
      } = (0, zp.D)(), op = (0, Bp.useNavigatePreserveSearch)(), gp = (0, Zp.r)(), {
        isUserContextUpdating: Vp
      } = (0, Op.d)(), vp = (0, ap.j)("studio"), Sp = (0, Dp.i)(), Rp = (Fp = gp.pathname).startsWith(ip.u) ? null : Fp.startsWith(dp.docs) ? "docs" : Fp.startsWith(dp.leaderboard) ? "leaderboard" : "myGames";
      var Fp;
      const Ap = function(pp) {
        return pp.startsWith(ip.u) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: dp.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(gp.pathname);
      return (0, Tp.useEffect)((() => {
        bp.b.close({
          gameState: "studio"
        })
      }), []), (0, Up.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [vp && (0, Up.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, Up.jsx)(Cp.b, {})
        }), (0, Up.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, Up.jsxs)("div", {
            className: "StudioTop",
            children: [(0, Up.jsx)(lp.e, {
              show: !0,
              socialBarIsDocked: vp
            }), (0, Up.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, Up.jsx)(jp.b, {
                icon: Ap.icon,
                onClick: () => {
                  op(Ap.to)
                },
                children: pp(Ap.title)
              }), (0, Up.jsx)("div", {
                className: "StudioNavTabs",
                children: rp.map((gp => (0, Up.jsxs)(jp.Y, {
                  active: Rp === gp.id,
                  href: dp[gp.id],
                  onClick: () => {
                    op(dp[gp.id])
                  },
                  children: [(0, Up.jsx)(qp.e, {
                    name: gp.icon
                  }), !Sp && pp(gp.title)]
                }, gp.id)))
              })]
            })]
          }), (0, Up.jsxs)("main", {
            className: "StudioBottom",
            children: [Vp && (0, Up.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, Up.jsx)(Ip.d, {})
            }), !Vp && (0, Up.jsx)("div", {
              className: "StudioContent",
              children: (0, Up.jsx)(Zp.e, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);