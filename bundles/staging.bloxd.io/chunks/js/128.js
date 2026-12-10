export const id = 128;
export const ids = [128];
export const modules = {
  7297: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => YN
    });
    var tN = eN(1886),
      ON = eN(77),
      VN = eN(1441),
      uN = eN(1373),
      KN = eN(1368),
      HN = eN(2654),
      FN = eN(1875),
      fN = eN(1811),
      rN = eN(1363),
      dN = eN(21),
      LN = eN(1797),
      BN = eN(1709),
      jN = eN(4908),
      TN = eN(1903),
      hN = eN(1521);
    const RN = [{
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
      XN = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function YN() {
      const {
        t: NN
      } = (0, VN.D)(), nN = (0, FN.useNavigatePreserveSearch)(), eN = (0, tN.w)(), {
        isUserContextUpdating: YN
      } = (0, uN.b)(), gN = (0, HN.h)("studio"), JN = (0, KN.n)(), iN = (wN = eN.pathname).startsWith(TN.u) ? null : wN.startsWith(XN.docs) ? "docs" : wN.startsWith(XN.leaderboard) ? "leaderboard" : "myGames";
      var wN;
      const ZN = function(NN) {
        return NN.startsWith(TN.u) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: XN.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(eN.pathname);
      return (0, ON.useEffect)((() => {
        dN.d.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, hN.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [gN && (0, hN.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, hN.jsx)(jN.b, {})
        }), (0, hN.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, hN.jsxs)("div", {
            className: "StudioTop",
            children: [(0, hN.jsx)(rN.b, {
              show: !0,
              socialBarIsDocked: gN
            }), (0, hN.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, hN.jsx)(LN.d, {
                icon: ZN.icon,
                onClick: () => {
                  nN(ZN.to)
                },
                children: NN(ZN.title)
              }), (0, hN.jsx)("div", {
                className: "StudioNavTabs",
                children: RN.map((eN => (0, hN.jsxs)(LN.bb, {
                  active: iN === eN.id,
                  href: XN[eN.id],
                  onClick: () => {
                    nN(XN[eN.id])
                  },
                  children: [(0, hN.jsx)(BN.d, {
                    name: eN.icon
                  }), !JN && NN(eN.title)]
                }, eN.id)))
              })]
            })]
          }), (0, hN.jsxs)("main", {
            className: "StudioBottom",
            children: [YN && (0, hN.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, hN.jsx)(fN.c, {})
            }), !YN && (0, hN.jsx)("div", {
              className: "StudioContent",
              children: (0, hN.jsx)(tN.i, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);