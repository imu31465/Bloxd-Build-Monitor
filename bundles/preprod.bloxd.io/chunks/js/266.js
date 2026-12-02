export const id = 266;
export const ids = [266];
export const modules = {
  39166: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => EV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1807),
      IV = PV(1248),
      SV = PV(961),
      gV = PV(1338),
      jV = PV(1736),
      ZV = PV(1799),
      cV = PV(5399),
      bV = PV(1596),
      kV = PV(5320),
      LV = PV(3981),
      TV = PV(1452);
    const wV = 2;

    function nV(VV) {
      return "firstPartyGame" === VV.type ? {
        type: "game",
        gameNameWithVariation: VV.gameNameWithVariation
      } : {
        type: "preview",
        preview: VV.preview
      }
    }

    function eV(VV) {
      let {
        game: XV,
        disabled: PV,
        showPlaceholder: tV
      } = VV;
      return null !== XV ? (0, TV.jsx)(kV.e, {
        source: nV(XV),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: PV,
        entrySource: "customGamePlace"
      }) : tV ? (0, TV.jsx)(kV.c, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function sV(VV) {
      var XV;
      let {
        category: PV,
        title: tV,
        tintColour: pV,
        layout: fV,
        gameCount: IV,
        games: SV,
        landscape: gV = !1
      } = VV;
      const {
        followsLeader: jV
      } = (0, LV.f)(), cV = null !== (XV = null === SV || void 0 === SV ? void 0 : SV.slice(0, IV)) && void 0 !== XV ? XV : [], kV = {
        "--custom-game-place-tint": pV
      }, nV = fV.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", sV = fV.bigTiles ? 1 : wV;
      return (0, TV.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: kV,
        children: [(0, TV.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, TV.jsxs)(ZV.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(PV)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, TV.jsx)("span", {
              children: tV
            }), (0, TV.jsx)(bV.e, {
              name: "arrow-up"
            })]
          })
        }), (0, TV.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${gV?fV.columnCount:sV}, ${gV?nV:"minmax(0, 1fr)"})`,
            rowGap: gV && fV.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: IV
          }, ((VV, XV) => {
            var PV;
            return (0, TV.jsx)(eV, {
              game: null !== (PV = cV[XV]) && void 0 !== PV ? PV : null,
              disabled: jV,
              showPlaceholder: !SV
            }, XV)
          }))
        })]
      })
    }
    const YV = {
      parkourPlace: VV => (0, TV.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, TV.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, TV.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, TV.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [VV(0), VV(2)]
            }), VV(1)]
          }), VV(4)]
        }), (0, TV.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [VV(3), VV(5)]
        })]
      }),
      holidayPlace: VV => (0, TV.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, TV.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [VV(0), VV(1)]
        })
      })
    };

    function UV(VV) {
      let {
        place: XV,
        categories: PV
      } = VV;
      return YV[XV]((VV => {
        const XV = PV[VV];
        return (0, TV.jsx)(sV, {
          ...XV,
          landscape: !0
        }, XV.id)
      }))
    }
    const CV = {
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
    var lV = PV(1267);

    function EV() {
      var VV;
      const {
        t: XV
      } = (0, gV.F)(), PV = (0, fV.x)(), tV = (0, lV.k)(), bV = (0, cV.c)({
        refresh: !0
      }), kV = PV.customGamePlace;
      if (!(0, IV.o)(kV)) return (0, TV.jsx)(ZV.NavigatePreserveSearch, {
        to: "/"
      });
      const LV = SV.d[kV],
        wV = IV.b[kV],
        nV = null !== (VV = null === bV || void 0 === bV ? void 0 : bV[kV]) && void 0 !== VV ? VV : null,
        eV = CV[kV],
        YV = wV.map(((VV, PV) => {
          var tV;
          return {
            id: VV.id,
            category: VV.category,
            title: XV(VV.displayTranslationKey),
            tintColour: VV.tintColour,
            layout: eV[PV],
            gameCount: VV.maxGames,
            games: null !== (tV = null === nV || void 0 === nV ? void 0 : nV[VV.id]) && void 0 !== tV ? tV : null
          }
        }));
      return (0, TV.jsxs)("div", {
        className: pV()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === kV
        }),
        children: [(0, TV.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${kV}/${LV.largePicture}.png)`
          }
        }), (0, TV.jsx)("h1", {
          className: "VisuallyHidden",
          children: XV(LV.title)
        }), (0, TV.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, TV.jsx)(jV.c, {
            onClick: () => (0, ZV.navigatePreserveSearch)("/"),
            children: XV("homePage:backToGames")
          })
        }), !tV && (0, TV.jsx)(UV, {
          place: kV,
          categories: YV
        }), tV && (0, TV.jsx)("div", {
          className: pV()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: YV.map((VV => (0, TV.jsx)(sV, {
            ...VV
          }, VV.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);