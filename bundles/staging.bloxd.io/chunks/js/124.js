export const id = 124;
export const ids = [124];
export const modules = {
  6748: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => As
    });
    var ks = ts(1853),
      os = ts(49),
      Es = ts(1428),
      Ps = ts(1343),
      Os = ts(1334),
      zs = ts(2568),
      hs = ts(1839),
      ps = ts(1778),
      xs = ts(1331),
      Ds = ts(12),
      qs = ts(1766),
      fs = ts(1679),
      Hs = ts(4155),
      Ts = ts(1870),
      Ms = ts(1516);
    const ws = [{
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
      Xs = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function As() {
      const {
        t: ss
      } = (0, Es.F)(), Cs = (0, hs.useNavigatePreserveSearch)(), ts = (0, ks.r)(), {
        isUserContextUpdating: As
      } = (0, Ps.b)(), Ss = (0, zs.e)("studio"), us = (0, Os.k)(), ns = (vs = ts.pathname).startsWith(Ts.t) ? null : vs.startsWith(Xs.docs) ? "docs" : vs.startsWith(Xs.leaderboard) ? "leaderboard" : "myGames";
      var vs;
      const ls = function(ss) {
        return ss.startsWith(Ts.t) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: Xs.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(ts.pathname);
      return (0, os.useEffect)((() => {
        Ds.c.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, Ms.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [Ss && (0, Ms.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, Ms.jsx)(Hs.d, {})
        }), (0, Ms.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, Ms.jsxs)("div", {
            className: "StudioTop",
            children: [(0, Ms.jsx)(xs.b, {
              show: !0,
              socialBarIsDocked: Ss
            }), (0, Ms.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, Ms.jsx)(qs.b, {
                icon: ls.icon,
                onClick: () => {
                  Cs(ls.to)
                },
                children: ss(ls.title)
              }), (0, Ms.jsx)("div", {
                className: "StudioNavTabs",
                children: ws.map((ts => (0, Ms.jsxs)(qs.P, {
                  active: ns === ts.id,
                  href: Xs[ts.id],
                  onClick: () => {
                    Cs(Xs[ts.id])
                  },
                  children: [(0, Ms.jsx)(fs.c, {
                    name: ts.icon
                  }), !us && ss(ts.title)]
                }, ts.id)))
              })]
            })]
          }), (0, Ms.jsxs)("main", {
            className: "StudioBottom",
            children: [As && (0, Ms.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, Ms.jsx)(ps.b, {})
            }), !As && (0, Ms.jsx)("div", {
              className: "StudioContent",
              children: (0, Ms.jsx)(ks.d, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);