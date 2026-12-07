export const id = 127;
export const ids = [127];
export const modules = {
  6902: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Nb
    });
    var Yb = Qb(1905),
      Vb = Qb(73),
      Hb = Qb(1477),
      Sb = Qb(1400),
      rb = Qb(1395),
      fb = Qb(2612),
      mb = Qb(1889),
      Ab = Qb(1821),
      Fb = Qb(1390),
      wb = Qb(23),
      Xb = Qb(1811),
      Gb = Qb(1729),
      Tb = Qb(4631),
      kb = Qb(1916),
      ib = Qb(1569);
    const ab = [{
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
      lb = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function Nb() {
      const {
        t: bb
      } = (0, Hb.F)(), Lb = (0, mb.useNavigatePreserveSearch)(), Qb = (0, Yb.v)(), {
        isUserContextUpdating: Nb
      } = (0, Sb.e)(), sb = (0, fb.d)("studio"), xb = (0, rb.k)(), zb = (Pb = Qb.pathname).startsWith(kb.t) ? null : Pb.startsWith(lb.docs) ? "docs" : Pb.startsWith(lb.leaderboard) ? "leaderboard" : "myGames";
      var Pb;
      const gb = function(bb) {
        return bb.startsWith(kb.t) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: lb.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(Qb.pathname);
      return (0, Vb.useEffect)((() => {
        wb.c.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, ib.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [sb && (0, ib.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, ib.jsx)(Tb.d, {})
        }), (0, ib.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, ib.jsxs)("div", {
            className: "StudioTop",
            children: [(0, ib.jsx)(Fb.d, {
              show: !0,
              socialBarIsDocked: sb
            }), (0, ib.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, ib.jsx)(Xb.c, {
                icon: gb.icon,
                onClick: () => {
                  Lb(gb.to)
                },
                children: bb(gb.title)
              }), (0, ib.jsx)("div", {
                className: "StudioNavTabs",
                children: ab.map((Qb => (0, ib.jsxs)(Xb.ab, {
                  active: zb === Qb.id,
                  href: lb[Qb.id],
                  onClick: () => {
                    Lb(lb[Qb.id])
                  },
                  children: [(0, ib.jsx)(Gb.b, {
                    name: Qb.icon
                  }), !xb && bb(Qb.title)]
                }, Qb.id)))
              })]
            })]
          }), (0, ib.jsxs)("main", {
            className: "StudioBottom",
            children: [Nb && (0, ib.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, ib.jsx)(Ab.c, {})
            }), !Nb && (0, ib.jsx)("div", {
              className: "StudioContent",
              children: (0, ib.jsx)(Yb.g, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);