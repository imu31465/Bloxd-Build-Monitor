export const id = 115;
export const ids = [115];
export const modules = {
  5625: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => uX
    });
    var fX = CX(1676),
      aX = CX(58),
      nX = CX(1275),
      AX = CX(1213),
      oX = CX(1200),
      iX = CX(2306),
      LX = CX(1665),
      cX = CX(1479),
      dX = CX(1192),
      hX = CX(23),
      PX = CX(1590),
      GX = CX(1482),
      NX = CX(3683),
      eX = CX(1693),
      bX = CX(1373);
    const QX = [{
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
      TX = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function uX() {
      const {
        t: XX
      } = (0, nX.E)(), RX = (0, LX.useNavigatePreserveSearch)(), CX = (0, fX.r)(), {
        isUserContextUpdating: uX
      } = (0, AX.e)(), jX = (0, iX.e)(), SX = (0, oX.i)(), zX = (WX = CX.pathname).startsWith(eX.y) ? null : WX.startsWith(TX.docs) ? "docs" : WX.startsWith(TX.leaderboard) ? "leaderboard" : "myGames";
      var WX;
      const ZX = function(XX) {
        if (!XX.startsWith(eX.y)) return {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        };
        const RX = (0, LX.getPreviousLocation)();
        return {
          title: "general:back",
          icon: "arrow-left",
          to: null !== RX && RX.startsWith(TX.myGames) ? -1 : TX.myGames
        }
      }(CX.pathname);
      return (0, aX.useEffect)((() => {
        hX.d.set({
          gameState: "studio",
          openEverythingMenuName: null
        })
      }), []), (0, bX.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [jX && (0, bX.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, bX.jsx)(NX.e, {})
        }), (0, bX.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, bX.jsxs)("div", {
            className: "StudioTop",
            children: [(0, bX.jsx)(dX.e, {
              show: !0,
              socialBarIsDocked: jX
            }), (0, bX.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, bX.jsx)(PX.b, {
                icon: ZX.icon,
                onClick: () => {
                  RX(ZX.to)
                },
                children: XX(ZX.title)
              }), (0, bX.jsx)("div", {
                className: "StudioNavTabs",
                children: QX.map((CX => (0, bX.jsxs)(PX.R, {
                  active: zX === CX.id,
                  href: TX[CX.id],
                  onClick: () => {
                    RX(TX[CX.id])
                  },
                  children: [(0, bX.jsx)(GX.c, {
                    name: CX.icon
                  }), !SX && XX(CX.title)]
                }, CX.id)))
              })]
            })]
          }), (0, bX.jsxs)("main", {
            className: "StudioBottom",
            children: [uX && (0, bX.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, bX.jsx)(cX.c, {})
            }), !uX && (0, bX.jsx)("div", {
              className: "StudioContent",
              children: (0, bX.jsx)(fX.e, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);