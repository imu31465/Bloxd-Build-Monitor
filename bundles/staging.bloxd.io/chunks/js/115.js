export const id = 115;
export const ids = [115];
export const modules = {
  5676: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => zt
    });
    var dt = bt(1616),
      qt = bt(44),
      Kt = bt(1204),
      Wt = bt(1136),
      Dt = bt(1122),
      Qt = bt(2214),
      Ct = bt(1600),
      Jt = bt(1427),
      Vt = bt(1120),
      pt = bt(16),
      It = bt(1545),
      Tt = bt(1434),
      nt = bt(3657),
      ot = bt(1632),
      rt = bt(1317);
    const it = [{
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
      Rt = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function zt() {
      const {
        t: tt
      } = (0, Kt.J)(), jt = (0, Ct.useNavigatePreserveSearch)(), bt = (0, dt.r)(), {
        isUserContextUpdating: zt
      } = (0, Wt.d)(), lt = (0, Qt.c)(), Bt = (0, Dt.g)(), Yt = (Nt = bt.pathname).startsWith(ot.v) ? null : Nt.startsWith(Rt.docs) ? "docs" : Nt.startsWith(Rt.leaderboard) ? "leaderboard" : "myGames";
      var Nt;
      const vt = function(tt) {
        if (!tt.startsWith(ot.v)) return {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        };
        const jt = (0, Ct.getPreviousLocation)();
        return {
          title: "general:back",
          icon: "arrow-left",
          to: null !== jt && jt.startsWith(Rt.myGames) ? -1 : Rt.myGames
        }
      }(bt.pathname);
      return (0, qt.useEffect)((() => {
        pt.e.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, rt.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [lt && (0, rt.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, rt.jsx)(nt.c, {})
        }), (0, rt.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, rt.jsxs)("div", {
            className: "StudioTop",
            children: [(0, rt.jsx)(Vt.b, {
              show: !0,
              socialBarIsDocked: lt
            }), (0, rt.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, rt.jsx)(It.d, {
                icon: vt.icon,
                onClick: () => {
                  jt(vt.to)
                },
                children: tt(vt.title)
              }), (0, rt.jsx)("div", {
                className: "StudioNavTabs",
                children: it.map((bt => (0, rt.jsxs)(It.P, {
                  active: Yt === bt.id,
                  href: Rt[bt.id],
                  onClick: () => {
                    jt(Rt[bt.id])
                  },
                  children: [(0, rt.jsx)(Tt.d, {
                    name: bt.icon
                  }), !Bt && tt(bt.title)]
                }, bt.id)))
              })]
            })]
          }), (0, rt.jsxs)("main", {
            className: "StudioBottom",
            children: [zt && (0, rt.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, rt.jsx)(Jt.b, {})
            }), !zt && (0, rt.jsx)("div", {
              className: "StudioContent",
              children: (0, rt.jsx)(dt.c, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);