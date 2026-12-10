export const id = 285;
export const ids = [285];
export const modules = {
  40197: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => iN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1886),
      uN = eN(1348),
      KN = eN(143),
      HN = eN(1441),
      FN = eN(1797),
      fN = eN(1875),
      rN = eN(6073),
      dN = eN(1709),
      LN = eN(6017),
      BN = eN(1521);
    const jN = 2;

    function TN(NN) {
      return "firstPartyGame" === NN.type ? {
        type: "game",
        gameNameWithVariation: NN.gameNameWithVariation
      } : {
        type: "preview",
        preview: NN.preview
      }
    }

    function hN(NN) {
      let {
        game: nN,
        showPlaceholder: eN
      } = NN;
      return null !== nN ? (0, BN.jsx)(LN.f, {
        source: TN(nN),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : eN ? (0, BN.jsx)(LN.b, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function RN(NN) {
      var nN;
      let {
        category: eN,
        title: tN,
        tintColour: ON,
        layout: VN,
        gameCount: uN,
        games: KN,
        landscape: HN = !1
      } = NN;
      const FN = null !== (nN = null === KN || void 0 === KN ? void 0 : KN.slice(0, uN)) && void 0 !== nN ? nN : [],
        rN = {
          "--custom-game-place-tint": ON
        },
        LN = VN.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        TN = VN.bigTiles ? 1 : jN;
      return (0, BN.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: rN,
        children: [(0, BN.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, BN.jsxs)(fN.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(eN)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, BN.jsx)("span", {
              children: tN
            }), (0, BN.jsx)(dN.d, {
              name: "arrow-up"
            })]
          })
        }), (0, BN.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${HN?VN.columnCount:TN}, ${HN?LN:"minmax(0, 1fr)"})`,
            rowGap: HN && VN.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: uN
          }, ((NN, nN) => {
            var eN;
            return (0, BN.jsx)(hN, {
              game: null !== (eN = FN[nN]) && void 0 !== eN ? eN : null,
              showPlaceholder: !KN
            }, nN)
          }))
        })]
      })
    }
    const XN = {
      parkourPlace: NN => (0, BN.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, BN.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, BN.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, BN.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [NN(0), NN(2)]
            }), NN(1)]
          }), NN(4)]
        }), (0, BN.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [NN(3), NN(5)]
        })]
      }),
      holidayPlace: NN => (0, BN.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, BN.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [NN(0), NN(1)]
        })
      })
    };

    function YN(NN) {
      let {
        place: nN,
        categories: eN
      } = NN;
      return XN[nN]((NN => {
        const nN = eN[NN];
        return (0, BN.jsx)(RN, {
          ...nN,
          landscape: !0
        }, nN.id)
      }))
    }
    const gN = {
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
    var JN = eN(1368);

    function iN() {
      var NN;
      const {
        t: nN
      } = (0, HN.D)(), eN = (0, VN.I)(), tN = (0, JN.n)(), dN = (0, rN.b)({
        refresh: !0
      }), LN = eN.customGamePlace;
      if (!(0, uN.o)(LN)) return (0, BN.jsx)(fN.NavigatePreserveSearch, {
        to: "/"
      });
      const jN = KN.b[LN],
        TN = uN.d[LN],
        hN = null !== (NN = null === dN || void 0 === dN ? void 0 : dN[LN]) && void 0 !== NN ? NN : null,
        XN = gN[LN],
        iN = TN.map(((NN, eN) => {
          var tN;
          return {
            id: NN.id,
            category: NN.category,
            title: nN(NN.displayTranslationKey),
            tintColour: NN.tintColour,
            layout: XN[eN],
            gameCount: NN.maxGames,
            games: null !== (tN = null === hN || void 0 === hN ? void 0 : hN[NN.id]) && void 0 !== tN ? tN : null
          }
        }));
      return (0, BN.jsxs)("div", {
        className: ON()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === LN
        }),
        children: [(0, BN.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${LN}/${jN.largePicture}.png)`
          }
        }), (0, BN.jsx)("h1", {
          className: "VisuallyHidden",
          children: nN(jN.title)
        }), (0, BN.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, BN.jsx)(FN.d, {
            onClick: () => (0, fN.navigatePreserveSearch)("/"),
            children: nN("homePage:backToGames")
          })
        }), !tN && (0, BN.jsx)(YN, {
          place: LN,
          categories: iN
        }), tN && (0, BN.jsx)("div", {
          className: ON()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: iN.map((NN => (0, BN.jsx)(RN, {
            ...NN
          }, NN.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);