export const id = 128;
export const ids = [128];
export const modules = {
  7214: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => It
    });
    var Lt = ht(1857),
      Rt = ht(64),
      At = ht(1418),
      bt = ht(1345),
      Ut = ht(1339),
      Gt = ht(2575),
      et = ht(1847),
      kt = ht(1771),
      mt = ht(1334),
      Tt = ht(22),
      Ot = ht(1762),
      rt = ht(1679),
      ft = ht(4830),
      Kt = ht(1874),
      it = ht(1504);
    const qt = [{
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
      ot = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function It() {
      const {
        t: tt
      } = (0, At.A)(), pt = (0, et.useNavigatePreserveSearch)(), ht = (0, Lt.p)(), {
        isUserContextUpdating: It
      } = (0, bt.d)(), Qt = (0, Gt.h)("studio"), Yt = (0, Ut.t)(), Bt = (Dt = ht.pathname).startsWith(Kt.w) ? null : Dt.startsWith(ot.docs) ? "docs" : Dt.startsWith(ot.leaderboard) ? "leaderboard" : "myGames";
      var Dt;
      const Mt = function(tt) {
        return tt.startsWith(Kt.w) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: ot.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(ht.pathname);
      return (0, Rt.useEffect)((() => {
        Tt.b.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, it.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [Qt && (0, it.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, it.jsx)(ft.d, {})
        }), (0, it.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, it.jsxs)("div", {
            className: "StudioTop",
            children: [(0, it.jsx)(mt.e, {
              show: !0,
              socialBarIsDocked: Qt
            }), (0, it.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, it.jsx)(Ot.c, {
                icon: Mt.icon,
                onClick: () => {
                  pt(Mt.to)
                },
                children: tt(Mt.title)
              }), (0, it.jsx)("div", {
                className: "StudioNavTabs",
                children: qt.map((ht => (0, it.jsxs)(Ot.S, {
                  active: Bt === ht.id,
                  href: ot[ht.id],
                  onClick: () => {
                    pt(ot[ht.id])
                  },
                  children: [(0, it.jsx)(rt.e, {
                    name: ht.icon
                  }), !Yt && tt(ht.title)]
                }, ht.id)))
              })]
            })]
          }), (0, it.jsxs)("main", {
            className: "StudioBottom",
            children: [It && (0, it.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, it.jsx)(kt.b, {})
            }), !It && (0, it.jsx)("div", {
              className: "StudioContent",
              children: (0, it.jsx)(Lt.d, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);