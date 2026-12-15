export const id = 133;
export const ids = [133];
export const modules = {
  7352: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => KO
    });
    var kO = EO(1836),
      LO = EO(58),
      zO = EO(1358),
      nO = EO(1284),
      dO = EO(1280),
      BO = EO(2653),
      HO = EO(1829),
      QO = EO(1772),
      hO = EO(1275),
      VO = EO(1235),
      tO = EO(1768),
      gO = EO(1674),
      wO = EO(4980),
      bO = EO(1850),
      DO = EO(1265);
    const UO = [{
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
      RO = {
        myGames: "/studio",
        leaderboard: "/studio/leaderboard",
        docs: "/studio/docs"
      };

    function KO() {
      const {
        t: OO
      } = (0, zO.B)(), yO = (0, HO.useNavigatePreserveSearch)(), EO = (0, kO.s)(), {
        isUserContextUpdating: KO
      } = (0, nO.d)(), cO = (0, BO.f)("studio"), FO = (0, dO.m)(), fO = (GO = EO.pathname).startsWith(bO.u) ? null : GO.startsWith(RO.docs) ? "docs" : GO.startsWith(RO.leaderboard) ? "leaderboard" : "myGames";
      var GO;
      const ZO = function(OO) {
        return OO.startsWith(bO.u) ? {
          title: "studio:backToStudio",
          icon: "arrow-left",
          to: RO.myGames
        } : {
          title: "studio:leaveStudio",
          icon: "left-from-bracket",
          to: "/"
        }
      }(EO.pathname);
      return (0, LO.useEffect)((() => {
        VO.c.close({
          gameState: "studio"
        })
      }), []), (0, DO.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [cO && (0, DO.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, DO.jsx)(wO.c, {})
        }), (0, DO.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, DO.jsxs)("div", {
            className: "StudioTop",
            children: [(0, DO.jsx)(hO.d, {
              show: !0,
              socialBarIsDocked: cO
            }), (0, DO.jsxs)("nav", {
              className: "StudioNav",
              children: [(0, DO.jsx)(tO.c, {
                icon: ZO.icon,
                onClick: () => {
                  yO(ZO.to)
                },
                children: OO(ZO.title)
              }), (0, DO.jsx)("div", {
                className: "StudioNavTabs",
                children: UO.map((EO => (0, DO.jsxs)(tO.X, {
                  active: fO === EO.id,
                  href: RO[EO.id],
                  onClick: () => {
                    yO(RO[EO.id])
                  },
                  children: [(0, DO.jsx)(gO.c, {
                    name: EO.icon
                  }), !FO && OO(EO.title)]
                }, EO.id)))
              })]
            })]
          }), (0, DO.jsxs)("main", {
            className: "StudioBottom",
            children: [KO && (0, DO.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, DO.jsx)(QO.d, {})
            }), !KO && (0, DO.jsx)("div", {
              className: "StudioContent",
              children: (0, DO.jsx)(kO.g, {})
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);