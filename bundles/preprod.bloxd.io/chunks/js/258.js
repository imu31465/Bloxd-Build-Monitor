export const id = 258;
export const ids = [258];
export const modules = {
  38424: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => uC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(1767),
      AC = lC(1208),
      KC = lC(907),
      LC = lC(1312),
      vC = lC(1700),
      bC = lC(1763),
      cC = lC(5114),
      hC = lC(1581),
      kC = lC(5018),
      QC = lC(3828),
      rC = lC(1431);
    const yC = 2;

    function iC(CC) {
      return "firstPartyGame" === CC.type ? {
        type: "game",
        gameNameWithVariation: CC.gameNameWithVariation
      } : {
        type: "preview",
        preview: CC.preview
      }
    }

    function XC(CC) {
      let {
        game: DC,
        disabled: lC,
        showPlaceholder: oC
      } = CC;
      return null !== DC ? (0, rC.jsx)(kC.i, {
        source: iC(DC),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: lC,
        entrySource: "customGamePlace"
      }) : oC ? (0, rC.jsx)(kC.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function RC(CC) {
      var DC;
      let {
        category: lC,
        title: oC,
        tintColour: aC,
        layout: PC,
        gameCount: AC,
        games: KC,
        landscape: LC = !1
      } = CC;
      const {
        followsLeader: vC
      } = (0, QC.e)(), cC = null !== (DC = null === KC || void 0 === KC ? void 0 : KC.slice(0, AC)) && void 0 !== DC ? DC : [], kC = {
        "--custom-game-place-tint": aC
      }, iC = PC.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", RC = PC.bigTiles ? 1 : yC;
      return (0, rC.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: kC,
        children: [(0, rC.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, rC.jsxs)(bC.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(lC)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, rC.jsx)("span", {
              children: oC
            }), (0, rC.jsx)(hC.b, {
              name: "arrow-up"
            })]
          })
        }), (0, rC.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${LC?PC.columnCount:RC}, ${LC?iC:"minmax(0, 1fr)"})`
          },
          children: Array.from({
            length: AC
          }, ((CC, DC) => {
            var lC;
            return (0, rC.jsx)(XC, {
              game: null !== (lC = cC[DC]) && void 0 !== lC ? lC : null,
              disabled: vC,
              showPlaceholder: !KC
            }, DC)
          }))
        })]
      })
    }
    const EC = {
      parkourPlace: CC => (0, rC.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, rC.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, rC.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, rC.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [CC(0), CC(2)]
            }), CC(1)]
          }), CC(4)]
        }), (0, rC.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [CC(3), CC(5)]
        })]
      }),
      holidayPlace: CC => (0, rC.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, rC.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [CC(0), CC(1)]
        })
      })
    };

    function xC(CC) {
      let {
        place: DC,
        categories: lC
      } = CC;
      return EC[DC]((CC => {
        const DC = lC[CC];
        return (0, rC.jsx)(RC, {
          ...DC,
          landscape: !0
        }, DC.id)
      }))
    }
    const nC = {
      parkourPlace: [{
        columnCount: 2
      }, {
        columnCount: 6
      }, {
        columnCount: 4
      }, {
        columnCount: 3
      }, {
        columnCount: 1
      }, {
        columnCount: 4
      }],
      holidayPlace: [{
        columnCount: 1,
        bigTiles: !0
      }, {
        columnCount: 5
      }]
    };
    var wC = lC(1223);

    function uC() {
      var CC;
      const {
        t: DC
      } = (0, LC.E)(), lC = (0, PC.z)(), oC = (0, wC.g)(), hC = (0, cC.d)({
        refresh: !0
      }), kC = lC.customGamePlace;
      if (!(0, AC.o)(kC)) return (0, rC.jsx)(bC.NavigatePreserveSearch, {
        to: "/"
      });
      const QC = KC.d[kC],
        yC = AC.c[kC],
        iC = null !== (CC = null === hC || void 0 === hC ? void 0 : hC[kC]) && void 0 !== CC ? CC : null,
        XC = nC[kC],
        EC = yC.map(((CC, lC) => {
          var oC;
          return {
            id: CC.id,
            category: CC.category,
            title: DC(CC.displayTranslationKey),
            tintColour: CC.tintColour,
            layout: XC[lC],
            gameCount: CC.maxGames,
            games: null !== (oC = null === iC || void 0 === iC ? void 0 : iC[CC.id]) && void 0 !== oC ? oC : null
          }
        }));
      return (0, rC.jsxs)("div", {
        className: aC()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === kC
        }),
        children: [(0, rC.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${kC}/${QC.largePicture}.png)`
          }
        }), (0, rC.jsx)("h1", {
          className: "VisuallyHidden",
          children: DC(QC.title)
        }), (0, rC.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, rC.jsx)(vC.c, {
            onClick: () => (0, bC.navigatePreserveSearch)("/"),
            children: DC("homePage:backToGames")
          })
        }), !oC && (0, rC.jsx)(xC, {
          place: kC,
          categories: EC
        }), oC && (0, rC.jsx)("div", {
          className: aC()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: EC.map((CC => (0, rC.jsx)(RC, {
            ...CC
          }, CC.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);