export const id = 124;
export const ids = [124];
export const modules = {
  6683: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => us
    });
    var fs = xs(1861),
      Bs = xs(66),
      Gs = xs(1418),
      Ys = xs(1331),
      Xs = xs(1325),
      rs = xs(2583),
      Es = xs(1852),
      qs = xs(1787),
      Ns = xs(1318),
      Ks = xs(16),
      ws = xs(1774),
      Ls = xs(1676),
      Vs = xs(4121),
      Fs = xs(1877),
      is = xs(1518);
    const Os = [{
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
      ps = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function us() {
      const {
        t: ss
      } = (0, Gs.I)(), ds = (0, Es.useNavigatePreserveSearch)(), xs = (0, fs.v)(), {
        isUserContextUpdating: us
      } = (0, Ys.d)(), gs = (0, rs.c)("studio"), es = (0, Xs.i)(), Rs = (Ss = xs.pathname).startsWith(Fs.r) ? null : Ss.startsWith(ps.docs) ? "docs" : Ss.startsWith(ps.leaderboard) ? "leaderboard" : "myGames";
      var Ss;
      const bs = function(ss) {
        return ss.startsWith(Fs.r) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: ps.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(xs.pathname);
      return (0, Bs.useEffect)((() => {
        Ks.c.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, is.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [gs && (0, is.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, is.jsx)(Vs.b, {})
        }), (0, is.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, is.jsxs)("div", {
            className: "StudioTop",
            children: [(0, is.jsx)(Ns.d, {
              show: !0,
              socialBarIsDocked: gs
            }), (0, is.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, is.jsx)(ws.d, {
                icon: bs.icon,
                onClick: () => {
                  ds(bs.to)
                },
                children: ss(bs.title)
              }), (0, is.jsx)("div", {
                className: "StudioNavTabs",
                children: Os.map((xs => (0, is.jsxs)(ws.Z, {
                  active: Rs === xs.id,
                  href: ps[xs.id],
                  onClick: () => {
                    ds(ps[xs.id])
                  },
                  children: [(0, is.jsx)(Ls.e, {
                    name: xs.icon
                  }), !es && ss(xs.title)]
                }, xs.id)))
              })]
            })]
          }), (0, is.jsxs)("main", {
            className: "StudioBottom",
            children: [us && (0, is.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, is.jsx)(qs.d, {})
            }), !us && (0, is.jsx)("div", {
              className: "StudioContent",
              children: (0, is.jsx)(fs.h, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);