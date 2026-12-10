export const id = 132;
export const ids = [132];
export const modules = {
  7083: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => Kr
    });
    var mr = or(1820),
      xr = or(68),
      Vr = or(1329),
      Zr = or(1267),
      dr = or(1259),
      Rr = or(2527),
      gr = or(1806),
      Xr = or(1743),
      nr = or(1255),
      Sr = or(20),
      Er = or(1733),
      Br = or(1644),
      Nr = or(4862),
      Ur = or(1839),
      zr = or(1425);
    const Dr = [{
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
      pr = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function Kr() {
      const {
        t: rr
      } = (0, Vr.v)(), Wr = (0, gr.useNavigatePreserveSearch)(), or = (0, mr.n)(), {
        isUserContextUpdating: Kr
      } = (0, Zr.d)(), Lr = (0, Rr.f)("studio"), lr = (0, dr.h)(), Qr = (Fr = or.pathname).startsWith(Ur.t) ? null : Fr.startsWith(pr.docs) ? "docs" : Fr.startsWith(pr.leaderboard) ? "leaderboard" : "myGames";
      var Fr;
      const ar = function(rr) {
        return rr.startsWith(Ur.t) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: pr.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(or.pathname);
      return (0, xr.useEffect)((() => {
        Sr.d.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, zr.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [Lr && (0, zr.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, zr.jsx)(Nr.e, {})
        }), (0, zr.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, zr.jsxs)("div", {
            className: "StudioTop",
            children: [(0, zr.jsx)(nr.b, {
              show: !0,
              socialBarIsDocked: Lr
            }), (0, zr.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, zr.jsx)(Er.b, {
                icon: ar.icon,
                onClick: () => {
                  Wr(ar.to)
                },
                children: rr(ar.title)
              }), (0, zr.jsx)("div", {
                className: "StudioNavTabs",
                children: Dr.map((or => (0, zr.jsxs)(Er.cb, {
                  active: Qr === or.id,
                  href: pr[or.id],
                  onClick: () => {
                    Wr(pr[or.id])
                  },
                  children: [(0, zr.jsx)(Br.e, {
                    name: or.icon
                  }), !lr && rr(or.title)]
                }, or.id)))
              })]
            })]
          }), (0, zr.jsxs)("main", {
            className: "StudioBottom",
            children: [Kr && (0, zr.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, zr.jsx)(Xr.d, {})
            }), !Kr && (0, zr.jsx)("div", {
              className: "StudioContent",
              children: (0, zr.jsx)(mr.c, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);