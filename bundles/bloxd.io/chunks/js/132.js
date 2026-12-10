export const id = 132;
export const ids = [132];
export const modules = {
  7052: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => rf
    });
    var bf = If(1853),
      ef = If(77),
      Lf = If(1379),
      nf = If(1299),
      Ef = If(1297),
      af = If(2619),
      df = If(1845),
      sf = If(1776),
      Df = If(1295),
      zf = If(22),
      uf = If(1768),
      Xf = If(1686),
      of = If(4822),
      Cf = If(1873),
      wf = If(1474);
    const Uf = [{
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
      Jf = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function rf() {
      const {
        t: ff
      } = (0, Lf.B)(), tf = (0, df.useNavigatePreserveSearch)(), If = (0, bf.p)(), {
        isUserContextUpdating: rf
      } = (0, nf.c)(), Tf = (0, af.h)("studio"), Of = (0, Ef.p)(), kf = (Kf = If.pathname).startsWith(Cf.v) ? null : Kf.startsWith(Jf.docs) ? "docs" : Kf.startsWith(Jf.leaderboard) ? "leaderboard" : "myGames";
      var Kf;
      const lf = function(ff) {
        return ff.startsWith(Cf.v) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: Jf.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(If.pathname);
      return (0, ef.useEffect)((() => {
        zf.c.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, wf.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [Tf && (0, wf.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, wf.jsx)(of.b, {})
        }), (0, wf.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, wf.jsxs)("div", {
            className: "StudioTop",
            children: [(0, wf.jsx)(Df.b, {
              show: !0,
              socialBarIsDocked: Tf
            }), (0, wf.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, wf.jsx)(uf.e, {
                icon: lf.icon,
                onClick: () => {
                  tf(lf.to)
                },
                children: ff(lf.title)
              }), (0, wf.jsx)("div", {
                className: "StudioNavTabs",
                children: Uf.map((If => (0, wf.jsxs)(uf.db, {
                  active: kf === If.id,
                  href: Jf[If.id],
                  onClick: () => {
                    tf(Jf[If.id])
                  },
                  children: [(0, wf.jsx)(Xf.b, {
                    name: If.icon
                  }), !Of && ff(If.title)]
                }, If.id)))
              })]
            })]
          }), (0, wf.jsxs)("main", {
            className: "StudioBottom",
            children: [rf && (0, wf.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, wf.jsx)(sf.d, {})
            }), !rf && (0, wf.jsx)("div", {
              className: "StudioContent",
              children: (0, wf.jsx)(bf.d, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);