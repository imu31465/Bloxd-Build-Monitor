export const id = 275;
export const ids = [275];
export const modules = {
  39341: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => pI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1934),
      eI = sI(1359),
      gI = sI(1012),
      MI = sI(1468),
      OI = sI(1829),
      lI = sI(1918),
      AI = sI(5536),
      cI = sI(1747),
      zI = sI(5459),
      JI = sI(4104),
      qI = sI(1575);
    const XI = 2;

    function wI(II) {
      return "firstPartyGame" === II.type ? {
        type: "game",
        gameNameWithVariation: II.gameNameWithVariation
      } : {
        type: "preview",
        preview: II.preview
      }
    }

    function EI(II) {
      let {
        game: RI,
        disabled: sI,
        showPlaceholder: WI
      } = II;
      return null !== RI ? (0, qI.jsx)(zI.i, {
        source: wI(RI),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: sI,
        entrySource: "customGamePlace"
      }) : WI ? (0, qI.jsx)(zI.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function kI(II) {
      var RI;
      let {
        category: sI,
        title: WI,
        tintColour: QI,
        layout: TI,
        gameCount: eI,
        games: gI,
        landscape: MI = !1
      } = II;
      const {
        followsLeader: OI
      } = (0, JI.f)(), AI = null !== (RI = null === gI || void 0 === gI ? void 0 : gI.slice(0, eI)) && void 0 !== RI ? RI : [], zI = {
        "--custom-game-place-tint": QI
      }, wI = TI.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", kI = TI.bigTiles ? 1 : XI;
      return (0, qI.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: zI,
        children: [(0, qI.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, qI.jsxs)(lI.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(sI)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, qI.jsx)("span", {
              children: WI
            }), (0, qI.jsx)(cI.b, {
              name: "arrow-up"
            })]
          })
        }), (0, qI.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${MI?TI.columnCount:kI}, ${MI?wI:"minmax(0, 1fr)"})`,
            rowGap: MI && TI.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: eI
          }, ((II, RI) => {
            var sI;
            return (0, qI.jsx)(EI, {
              game: null !== (sI = AI[RI]) && void 0 !== sI ? sI : null,
              disabled: OI,
              showPlaceholder: !gI
            }, RI)
          }))
        })]
      })
    }
    const bI = {
      parkourPlace: II => (0, qI.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, qI.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, qI.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, qI.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [II(0), II(2)]
            }), II(1)]
          }), II(4)]
        }), (0, qI.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [II(3), II(5)]
        })]
      }),
      holidayPlace: II => (0, qI.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, qI.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [II(0), II(1)]
        })
      })
    };

    function xI(II) {
      let {
        place: RI,
        categories: sI
      } = II;
      return bI[RI]((II => {
        const RI = sI[II];
        return (0, qI.jsx)(kI, {
          ...RI,
          landscape: !0
        }, RI.id)
      }))
    }
    const SI = {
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
    var HI = sI(1379);

    function pI() {
      var II;
      const {
        t: RI
      } = (0, MI.H)(), sI = (0, TI.E)(), WI = (0, HI.g)(), cI = (0, AI.b)({
        refresh: !0
      }), zI = sI.customGamePlace;
      if (!(0, eI.n)(zI)) return (0, qI.jsx)(lI.NavigatePreserveSearch, {
        to: "/"
      });
      const JI = gI.b[zI],
        XI = eI.b[zI],
        wI = null !== (II = null === cI || void 0 === cI ? void 0 : cI[zI]) && void 0 !== II ? II : null,
        EI = SI[zI],
        bI = XI.map(((II, sI) => {
          var WI;
          return {
            id: II.id,
            category: II.category,
            title: RI(II.displayTranslationKey),
            tintColour: II.tintColour,
            layout: EI[sI],
            gameCount: II.maxGames,
            games: null !== (WI = null === wI || void 0 === wI ? void 0 : wI[II.id]) && void 0 !== WI ? WI : null
          }
        }));
      return (0, qI.jsxs)("div", {
        className: QI()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === zI
        }),
        children: [(0, qI.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${zI}/${JI.largePicture}.png)`
          }
        }), (0, qI.jsx)("h1", {
          className: "VisuallyHidden",
          children: RI(JI.title)
        }), (0, qI.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, qI.jsx)(OI.c, {
            onClick: () => (0, lI.navigatePreserveSearch)("/"),
            children: RI("homePage:backToGames")
          })
        }), !WI && (0, qI.jsx)(xI, {
          place: zI,
          categories: bI
        }), WI && (0, qI.jsx)("div", {
          className: QI()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: bI.map((II => (0, qI.jsx)(kI, {
            ...II
          }, II.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);