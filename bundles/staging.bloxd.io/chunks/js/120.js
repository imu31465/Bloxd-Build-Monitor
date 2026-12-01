export const id = 120;
export const ids = [120];
export const modules = {
  6150: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => xr
    });
    var pr = tr(1746),
      sr = tr(72),
      Kr = tr(1317),
      Cr = tr(1239),
      br = tr(1231),
      kr = tr(2432),
      Sr = tr(1735),
      Rr = tr(1548),
      Nr = tr(1223),
      yr = tr(26),
      qr = tr(1678),
      Br = tr(1554),
      ar = tr(3935),
      er = tr(1762),
      Zr = tr(1423);
    const vr = [{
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
      wr = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function xr() {
      const {
        t: rr
      } = (0, Kr.z)(), Lr = (0, Sr.useNavigatePreserveSearch)(), tr = (0, pr.p)(), {
        isUserContextUpdating: xr
      } = (0, Cr.b)(), jr = (0, kr.d)("studio"), gr = (0, br.g)(), cr = (lr = tr.pathname).startsWith(er.u) ? null : lr.startsWith(wr.docs) ? "docs" : lr.startsWith(wr.leaderboard) ? "leaderboard" : "myGames";
      var lr;
      const fr = function(rr) {
        if (!rr.startsWith(er.u)) return {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        };
        const Lr = (0, Sr.getPreviousLocation)();
        return {
          title: "general:back",
          icon: "arrow-left",
          to: null !== Lr && Lr.startsWith(wr.myGames) ? -1 : wr.myGames
        }
      }(tr.pathname);
      return (0, sr.useEffect)((() => {
        yr.d.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, Zr.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [jr && (0, Zr.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, Zr.jsx)(ar.b, {})
        }), (0, Zr.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, Zr.jsxs)("div", {
            className: "StudioTop",
            children: [(0, Zr.jsx)(Nr.d, {
              show: !0,
              socialBarIsDocked: jr
            }), (0, Zr.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, Zr.jsx)(qr.b, {
                icon: fr.icon,
                onClick: () => {
                  Lr(fr.to)
                },
                children: rr(fr.title)
              }), (0, Zr.jsx)("div", {
                className: "StudioNavTabs",
                children: vr.map((tr => (0, Zr.jsxs)(qr.I, {
                  active: cr === tr.id,
                  href: wr[tr.id],
                  onClick: () => {
                    Lr(wr[tr.id])
                  },
                  children: [(0, Zr.jsx)(Br.d, {
                    name: tr.icon
                  }), !gr && rr(tr.title)]
                }, tr.id)))
              })]
            })]
          }), (0, Zr.jsxs)("main", {
            className: "StudioBottom",
            children: [xr && (0, Zr.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, Zr.jsx)(Rr.e, {})
            }), !xr && (0, Zr.jsx)("div", {
              className: "StudioContent",
              children: (0, Zr.jsx)(pr.e, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);