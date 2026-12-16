export const id = 143;
export const ids = [143];
export const modules = {
  7881: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Aw
    });
    var Fw = Uw(2030),
      Dw = Uw(76),
      uw = Uw(1527),
      jw = Uw(1455),
      pw = Uw(1448),
      ow = Uw(2881),
      Lw = Uw(2014),
      Kw = Uw(1951),
      tw = Uw(1443),
      ew = Uw(1392),
      Qw = Uw(1943),
      hw = Uw(6524),
      Ew = Uw(4564),
      Zw = Uw(1853),
      gw = Uw(5323),
      Ww = Uw(2047),
      nw = Uw(1428);
    const sw = [{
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
      aw = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function Aw() {
      var ww;
      const {
        t: Pw
      } = (0, uw.F)(), Uw = (0, Lw.useNavigatePreserveSearch)(), Aw = (0, Fw.t)(), {
        isUserContextUpdating: lw
      } = (0, jw.b)(), dw = (0, ow.j)("studio"), Hw = (0, pw.w)(), qw = (Mw = Aw.pathname).startsWith(Ww.r) ? null : Mw.startsWith(aw.docs) ? "docs" : Mw.startsWith(aw.leaderboard) ? "leaderboard" : "myGames";
      var Mw;
      const mw = null === (ww = (0, Ew.k)()) || void 0 === ww ? void 0 : ww.pageNav,
        fw = function(ww) {
          return ww.startsWith(Ww.r) ? {
            title: "studio:backToStudio",
            icon: "arrow-left",
            to: aw.myGames
          } : {
            title: "studio:leaveStudio",
            icon: "left-from-bracket",
            to: "/"
          }
        }(Aw.pathname),
        Bw = (0, Ew.b)();
      return (0, Dw.useEffect)((() => {
        ew.b.close({
          gameState: "studio"
        })
      }), []), (0, nw.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [dw && void 0 === mw && (0, nw.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, nw.jsx)(gw.d, {})
        }), (0, nw.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, nw.jsxs)("div", {
            className: "StudioTop",
            children: [void 0 === mw && (0, nw.jsx)(tw.b, {
              show: !0,
              socialBarIsDocked: dw
            }), (0, nw.jsxs)("nav", {
              className: "StudioNav",
              children: [Bw && (0, nw.jsx)(hw.e, {
                fallback: () => {
                  Uw(fw.to, {
                    replace: !0
                  })
                }
              }), !Bw && (0, nw.jsx)(hw.b, {
                icon: fw.icon,
                onClick: () => {
                  Uw(fw.to)
                },
                children: Pw(fw.title)
              }), (0, nw.jsx)("div", {
                className: "StudioNavTabs",
                children: sw.map((ww => (0, nw.jsxs)(Qw.W, {
                  active: qw === ww.id,
                  href: aw[ww.id],
                  onClick: () => {
                    Uw(aw[ww.id])
                  },
                  children: [(0, nw.jsx)(Zw.b, {
                    name: ww.icon
                  }), !Hw && Pw(ww.title)]
                }, ww.id)))
              })]
            })]
          }), (0, nw.jsxs)("main", {
            className: "StudioBottom",
            children: [lw && (0, nw.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, nw.jsx)(Kw.d, {})
            }), !lw && (0, nw.jsx)("div", {
              className: "StudioContent",
              children: (0, nw.jsx)(Fw.g, {})
            })]
          })]
        }), void 0 !== mw && (0, nw.jsx)(mw, {})]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);