export const id = 275;
export const ids = [275];
export const modules = {
  39213: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => MF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1786),
      uF = IF(1292),
      iF = IF(144),
      bF = IF(1393),
      oF = IF(1714),
      rF = IF(1775),
      GF = IF(5370),
      kF = IF(1625),
      QF = IF(5296),
      YF = IF(4008),
      zF = IF(1490);
    const BF = 2;

    function JF(FF) {
      return "firstPartyGame" === FF.type ? {
        type: "game",
        gameNameWithVariation: FF.gameNameWithVariation
      } : {
        type: "preview",
        preview: FF.preview
      }
    }

    function SF(FF) {
      let {
        game: cF,
        disabled: IF,
        showPlaceholder: KF
      } = FF;
      return null !== cF ? (0, zF.jsx)(QF.f, {
        source: JF(cF),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: IF,
        entrySource: "customGamePlace"
      }) : KF ? (0, zF.jsx)(QF.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function VF(FF) {
      var cF;
      let {
        category: IF,
        title: KF,
        tintColour: sF,
        layout: AF,
        gameCount: uF,
        games: iF,
        landscape: bF = !1
      } = FF;
      const {
        followsLeader: oF
      } = (0, YF.g)(), GF = null !== (cF = null === iF || void 0 === iF ? void 0 : iF.slice(0, uF)) && void 0 !== cF ? cF : [], QF = {
        "--custom-game-place-tint": sF
      }, JF = AF.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", VF = AF.bigTiles ? 1 : BF;
      return (0, zF.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: QF,
        children: [(0, zF.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, zF.jsxs)(rF.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(IF)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, zF.jsx)("span", {
              children: KF
            }), (0, zF.jsx)(kF.b, {
              name: "arrow-up"
            })]
          })
        }), (0, zF.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${bF?AF.columnCount:VF}, ${bF?JF:"minmax(0, 1fr)"})`,
            rowGap: bF && AF.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: uF
          }, ((FF, cF) => {
            var IF;
            return (0, zF.jsx)(SF, {
              game: null !== (IF = GF[cF]) && void 0 !== IF ? IF : null,
              disabled: oF,
              showPlaceholder: !iF
            }, cF)
          }))
        })]
      })
    }
    const tF = {
      parkourPlace: FF => (0, zF.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, zF.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, zF.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, zF.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [FF(0), FF(2)]
            }), FF(1)]
          }), FF(4)]
        }), (0, zF.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [FF(3), FF(5)]
        })]
      }),
      holidayPlace: FF => (0, zF.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, zF.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [FF(0), FF(1)]
        })
      })
    };

    function RF(FF) {
      let {
        place: cF,
        categories: IF
      } = FF;
      return tF[cF]((FF => {
        const cF = IF[FF];
        return (0, zF.jsx)(VF, {
          ...cF,
          landscape: !0
        }, cF.id)
      }))
    }
    const pF = {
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
    var fF = IF(1307);

    function MF() {
      var FF;
      const {
        t: cF
      } = (0, bF.F)(), IF = (0, AF.E)(), KF = (0, fF.k)(), kF = (0, GF.c)({
        refresh: !0
      }), QF = IF.customGamePlace;
      if (!(0, uF.l)(QF)) return (0, zF.jsx)(rF.NavigatePreserveSearch, {
        to: "/"
      });
      const YF = iF.d[QF],
        BF = uF.d[QF],
        JF = null !== (FF = null === kF || void 0 === kF ? void 0 : kF[QF]) && void 0 !== FF ? FF : null,
        SF = pF[QF],
        tF = BF.map(((FF, IF) => {
          var KF;
          return {
            id: FF.id,
            category: FF.category,
            title: cF(FF.displayTranslationKey),
            tintColour: FF.tintColour,
            layout: SF[IF],
            gameCount: FF.maxGames,
            games: null !== (KF = null === JF || void 0 === JF ? void 0 : JF[FF.id]) && void 0 !== KF ? KF : null
          }
        }));
      return (0, zF.jsxs)("div", {
        className: sF()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === QF
        }),
        children: [(0, zF.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${QF}/${YF.largePicture}.png)`
          }
        }), (0, zF.jsx)("h1", {
          className: "VisuallyHidden",
          children: cF(YF.title)
        }), (0, zF.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, zF.jsx)(oF.d, {
            onClick: () => (0, rF.navigatePreserveSearch)("/"),
            children: cF("homePage:backToGames")
          })
        }), !KF && (0, zF.jsx)(RF, {
          place: QF,
          categories: tF
        }), KF && (0, zF.jsx)("div", {
          className: sF()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: tF.map((FF => (0, zF.jsx)(VF, {
            ...FF
          }, FF.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);