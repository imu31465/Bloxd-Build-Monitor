export const id = 116;
export const ids = [116];
export const modules = {
  6027: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => Ns
    });
    var Ts = fs(1685),
      ws = fs(53),
      Ds = fs(1260),
      Ks = fs(1183),
      ls = fs(1176),
      Fs = fs(2307),
      vs = fs(1672),
      Us = fs(1491),
      Hs = fs(1169),
      as = fs(20),
      Bs = fs(1602),
      Os = fs(1500),
      As = fs(3808),
      Ms = fs(1702),
      ys = fs(1357);
    const es = [{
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
      ns = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function Ns() {
      const {
        t: ss
      } = (0, Ds.D)(), Qs = (0, vs.useNavigatePreserveSearch)(), fs = (0, Ts.s)(), {
        isUserContextUpdating: Ns
      } = (0, Ks.e)(), cs = (0, Fs.c)("studio"), Gs = (0, ls.g)(), Cs = (ks = fs.pathname).startsWith(Ms.t) ? null : ks.startsWith(ns.docs) ? "docs" : ks.startsWith(ns.leaderboard) ? "leaderboard" : "myGames";
      var ks;
      const hs = function(ss) {
        if (!ss.startsWith(Ms.t)) return {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        };
        const Qs = (0, vs.getPreviousLocation)();
        return {
          title: "general:back",
          icon: "arrow-left",
          to: null !== Qs && Qs.startsWith(ns.myGames) ? -1 : ns.myGames
        }
      }(fs.pathname);
      return (0, ws.useEffect)((() => {
        as.d.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, ys.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [cs && (0, ys.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, ys.jsx)(As.c, {})
        }), (0, ys.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, ys.jsxs)("div", {
            className: "StudioTop",
            children: [(0, ys.jsx)(Hs.d, {
              show: !0,
              socialBarIsDocked: cs
            }), (0, ys.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, ys.jsx)(Bs.e, {
                icon: hs.icon,
                onClick: () => {
                  Qs(hs.to)
                },
                children: ss(hs.title)
              }), (0, ys.jsx)("div", {
                className: "StudioNavTabs",
                children: es.map((fs => (0, ys.jsxs)(Bs.P, {
                  active: Cs === fs.id,
                  href: ns[fs.id],
                  onClick: () => {
                    Qs(ns[fs.id])
                  },
                  children: [(0, ys.jsx)(Os.e, {
                    name: fs.icon
                  }), !Gs && ss(fs.title)]
                }, fs.id)))
              })]
            })]
          }), (0, ys.jsxs)("main", {
            className: "StudioBottom",
            children: [Ns && (0, ys.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, ys.jsx)(Us.c, {})
            }), !Ns && (0, ys.jsx)("div", {
              className: "StudioContent",
              children: (0, ys.jsx)(Ts.f, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);