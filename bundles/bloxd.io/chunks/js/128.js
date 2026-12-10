export const id = 128;
export const ids = [128];
export const modules = {
  7161: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => ms
    });
    var us = Gs(1826),
      ns = Gs(67),
      cs = Gs(1389),
      Es = Gs(1311),
      Ks = Gs(1307),
      bs = Gs(2527),
      os = Gs(1817),
      Zs = Gs(1749),
      Us = Gs(1302),
      Ps = Gs(22),
      xs = Gs(1733),
      qs = Gs(1656),
      ks = Gs(4768),
      Qs = Gs(1840),
      Ms = Gs(1481);
    const ls = [{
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
      Cs = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function ms() {
      const {
        t: ss
      } = (0, cs.B)(), ws = (0, os.useNavigatePreserveSearch)(), Gs = (0, us.p)(), {
        isUserContextUpdating: ms
      } = (0, Es.d)(), gs = (0, bs.i)("studio"), rs = (0, Ks.m)(), Ds = (ys = Gs.pathname).startsWith(Qs.s) ? null : ys.startsWith(Cs.docs) ? "docs" : ys.startsWith(Cs.leaderboard) ? "leaderboard" : "myGames";
      var ys;
      const Fs = function(ss) {
        return ss.startsWith(Qs.s) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: Cs.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(Gs.pathname);
      return (0, ns.useEffect)((() => {
        Ps.e.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, Ms.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [gs && (0, Ms.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, Ms.jsx)(ks.e, {})
        }), (0, Ms.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, Ms.jsxs)("div", {
            className: "StudioTop",
            children: [(0, Ms.jsx)(Us.d, {
              show: !0,
              socialBarIsDocked: gs
            }), (0, Ms.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, Ms.jsx)(xs.d, {
                icon: Fs.icon,
                onClick: () => {
                  ws(Fs.to)
                },
                children: ss(Fs.title)
              }), (0, Ms.jsx)("div", {
                className: "StudioNavTabs",
                children: ls.map((Gs => (0, Ms.jsxs)(xs.cb, {
                  active: Ds === Gs.id,
                  href: Cs[Gs.id],
                  onClick: () => {
                    ws(Cs[Gs.id])
                  },
                  children: [(0, Ms.jsx)(qs.e, {
                    name: Gs.icon
                  }), !rs && ss(Gs.title)]
                }, Gs.id)))
              })]
            })]
          }), (0, Ms.jsxs)("main", {
            className: "StudioBottom",
            children: [ms && (0, Ms.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, Ms.jsx)(Zs.d, {})
            }), !ms && (0, Ms.jsx)("div", {
              className: "StudioContent",
              children: (0, Ms.jsx)(us.c, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);