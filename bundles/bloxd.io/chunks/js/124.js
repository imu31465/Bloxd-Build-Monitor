export const id = 124;
export const ids = [124];
export const modules = {
  6584: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => Zs
    });
    var Ps = qs(1867),
      as = qs(60),
      Ys = qs(1467),
      bs = qs(1368),
      gs = qs(1359),
      vs = qs(2577),
      Fs = qs(1855),
      zs = qs(1796),
      Xs = qs(1350),
      ds = qs(25),
      os = qs(1785),
      Bs = qs(1713),
      Os = qs(4104),
      is = qs(1880),
      Ds = qs(1552);
    const ts = [{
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
      Gs = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function Zs() {
      const {
        t: ss
      } = (0, Ys.H)(), Ms = (0, Fs.useNavigatePreserveSearch)(), qs = (0, Ps.y)(), {
        isUserContextUpdating: Zs
      } = (0, bs.b)(), Us = (0, vs.d)("studio"), Qs = (0, gs.j)(), Ws = (Es = qs.pathname).startsWith(is.y) ? null : Es.startsWith(Gs.docs) ? "docs" : Es.startsWith(Gs.leaderboard) ? "leaderboard" : "myGames";
      var Es;
      const cs = function(ss) {
        return ss.startsWith(is.y) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: Gs.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(qs.pathname);
      return (0, as.useEffect)((() => {
        ds.d.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, Ds.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [Us && (0, Ds.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, Ds.jsx)(Os.d, {})
        }), (0, Ds.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, Ds.jsxs)("div", {
            className: "StudioTop",
            children: [(0, Ds.jsx)(Xs.d, {
              show: !0,
              socialBarIsDocked: Us
            }), (0, Ds.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, Ds.jsx)(os.b, {
                icon: cs.icon,
                onClick: () => {
                  Ms(cs.to)
                },
                children: ss(cs.title)
              }), (0, Ds.jsx)("div", {
                className: "StudioNavTabs",
                children: ts.map((qs => (0, Ds.jsxs)(os.P, {
                  active: Ws === qs.id,
                  href: Gs[qs.id],
                  onClick: () => {
                    Ms(Gs[qs.id])
                  },
                  children: [(0, Ds.jsx)(Bs.c, {
                    name: qs.icon
                  }), !Qs && ss(qs.title)]
                }, qs.id)))
              })]
            })]
          }), (0, Ds.jsxs)("main", {
            className: "StudioBottom",
            children: [Zs && (0, Ds.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, Ds.jsx)(zs.c, {})
            }), !Zs && (0, Ds.jsx)("div", {
              className: "StudioContent",
              children: (0, Ds.jsx)(Ps.h, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);