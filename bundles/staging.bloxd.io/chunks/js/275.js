export const id = 275;
export const ids = [275];
export const modules = {
  39499: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => PU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1872),
      pU = FU(1327),
      nU = FU(990),
      NU = FU(1424),
      dU = FU(1796),
      AU = FU(1862),
      oU = FU(5601),
      WU = FU(1712),
      KU = FU(5537),
      xU = FU(4143),
      LU = FU(1548);
    const eU = 2;

    function bU(UU) {
      return "firstPartyGame" === UU.type ? {
        type: "game",
        gameNameWithVariation: UU.gameNameWithVariation
      } : {
        type: "preview",
        preview: UU.preview
      }
    }

    function qU(UU) {
      let {
        game: uU,
        disabled: FU,
        showPlaceholder: tU
      } = UU;
      return null !== uU ? (0, LU.jsx)(KU.f, {
        source: bU(uU),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: FU,
        entrySource: "customGamePlace"
      }) : tU ? (0, LU.jsx)(KU.d, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function CU(UU) {
      var uU;
      let {
        category: FU,
        title: tU,
        tintColour: aU,
        layout: gU,
        gameCount: pU,
        games: nU,
        landscape: NU = !1
      } = UU;
      const {
        followsLeader: dU
      } = (0, xU.e)(), oU = null !== (uU = null === nU || void 0 === nU ? void 0 : nU.slice(0, pU)) && void 0 !== uU ? uU : [], KU = {
        "--custom-game-place-tint": aU
      }, bU = gU.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", CU = gU.bigTiles ? 1 : eU;
      return (0, LU.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: KU,
        children: [(0, LU.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, LU.jsxs)(AU.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(FU)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, LU.jsx)("span", {
              children: tU
            }), (0, LU.jsx)(WU.c, {
              name: "arrow-up"
            })]
          })
        }), (0, LU.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${NU?gU.columnCount:CU}, ${NU?bU:"minmax(0, 1fr)"})`,
            rowGap: NU && gU.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: pU
          }, ((UU, uU) => {
            var FU;
            return (0, LU.jsx)(qU, {
              game: null !== (FU = oU[uU]) && void 0 !== FU ? FU : null,
              disabled: dU,
              showPlaceholder: !nU
            }, uU)
          }))
        })]
      })
    }
    const vU = {
      parkourPlace: UU => (0, LU.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, LU.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, LU.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, LU.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [UU(0), UU(2)]
            }), UU(1)]
          }), UU(4)]
        }), (0, LU.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [UU(3), UU(5)]
        })]
      }),
      holidayPlace: UU => (0, LU.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, LU.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [UU(0), UU(1)]
        })
      })
    };

    function iU(UU) {
      let {
        place: uU,
        categories: FU
      } = UU;
      return vU[uU]((UU => {
        const uU = FU[UU];
        return (0, LU.jsx)(CU, {
          ...uU,
          landscape: !0
        }, uU.id)
      }))
    }
    const sU = {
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
    var GU = FU(1338);

    function PU() {
      var UU;
      const {
        t: uU
      } = (0, NU.C)(), FU = (0, gU.D)(), tU = (0, GU.g)(), WU = (0, oU.c)({
        refresh: !0
      }), KU = FU.customGamePlace;
      if (!(0, pU.m)(KU)) return (0, LU.jsx)(AU.NavigatePreserveSearch, {
        to: "/"
      });
      const xU = nU.c[KU],
        eU = pU.b[KU],
        bU = null !== (UU = null === WU || void 0 === WU ? void 0 : WU[KU]) && void 0 !== UU ? UU : null,
        qU = sU[KU],
        vU = eU.map(((UU, FU) => {
          var tU;
          return {
            id: UU.id,
            category: UU.category,
            title: uU(UU.displayTranslationKey),
            tintColour: UU.tintColour,
            layout: qU[FU],
            gameCount: UU.maxGames,
            games: null !== (tU = null === bU || void 0 === bU ? void 0 : bU[UU.id]) && void 0 !== tU ? tU : null
          }
        }));
      return (0, LU.jsxs)("div", {
        className: aU()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === KU
        }),
        children: [(0, LU.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${KU}/${xU.largePicture}.png)`
          }
        }), (0, LU.jsx)("h1", {
          className: "VisuallyHidden",
          children: uU(xU.title)
        }), (0, LU.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, LU.jsx)(dU.c, {
            onClick: () => (0, AU.navigatePreserveSearch)("/"),
            children: uU("homePage:backToGames")
          })
        }), !tU && (0, LU.jsx)(iU, {
          place: KU,
          categories: vU
        }), tU && (0, LU.jsx)("div", {
          className: aU()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: vU.map((UU => (0, LU.jsx)(CU, {
            ...UU
          }, UU.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);