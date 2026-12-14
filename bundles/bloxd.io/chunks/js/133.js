export const id = 133;
export const ids = [133];
export const modules = {
  7559: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => GY
    });
    var lY = bY(1976),
      HY = bY(64),
      vY = bY(1517),
      qY = bY(1440),
      BY = bY(1436),
      VY = bY(2758),
      yY = bY(1968),
      pY = bY(1914),
      ZY = bY(1431),
      fY = bY(1393),
      CY = bY(1900),
      oY = bY(1813),
      FY = bY(5090),
      xY = bY(1991),
      KY = bY(1418);
    const eY = [{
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
      DY = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function GY() {
      const {
        t: YY
      } = (0, vY.B)(), QY = (0, yY.useNavigatePreserveSearch)(), bY = (0, lY.r)(), {
        isUserContextUpdating: GY
      } = (0, qY.c)(), AY = (0, VY.g)("studio"), LY = (0, BY.t)(), mY = (PY = bY.pathname).startsWith(xY.v) ? null : PY.startsWith(DY.docs) ? "docs" : PY.startsWith(DY.leaderboard) ? "leaderboard" : "myGames";
      var PY;
      const rY = function(YY) {
        return YY.startsWith(xY.v) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: DY.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(bY.pathname);
      return (0, HY.useEffect)((() => {
        fY.c.close({
          gameState: "studio"
        })
      }), []), (0, KY.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [AY && (0, KY.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, KY.jsx)(FY.e, {})
        }), (0, KY.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, KY.jsxs)("div", {
            className: "StudioTop",
            children: [(0, KY.jsx)(ZY.c, {
              show: !0,
              socialBarIsDocked: AY
            }), (0, KY.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, KY.jsx)(CY.c, {
                icon: rY.icon,
                onClick: () => {
                  QY(rY.to)
                },
                children: YY(rY.title)
              }), (0, KY.jsx)("div", {
                className: "StudioNavTabs",
                children: eY.map((bY => (0, KY.jsxs)(CY.Y, {
                  active: mY === bY.id,
                  href: DY[bY.id],
                  onClick: () => {
                    QY(DY[bY.id])
                  },
                  children: [(0, KY.jsx)(oY.e, {
                    name: bY.icon
                  }), !LY && YY(bY.title)]
                }, bY.id)))
              })]
            })]
          }), (0, KY.jsxs)("main", {
            className: "StudioBottom",
            children: [GY && (0, KY.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, KY.jsx)(pY.d, {})
            }), !GY && (0, KY.jsx)("div", {
              className: "StudioContent",
              children: (0, KY.jsx)(lY.f, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);