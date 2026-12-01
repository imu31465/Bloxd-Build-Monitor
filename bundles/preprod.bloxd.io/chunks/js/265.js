export const id = 265;
export const ids = [265];
export const modules = {
  38684: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => YF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1742),
      WF = pF(1230),
      tF = pF(930),
      KF = pF(1314),
      zF = pF(1665),
      CF = pF(1730),
      qF = pF(5189),
      gF = pF(1550),
      iF = pF(5115),
      lF = pF(3802),
      sF = pF(1429);
    const ZF = 2;

    function yF(FF) {
      return "firstPartyGame" === FF.type ? {
        type: "game",
        gameNameWithVariation: FF.gameNameWithVariation
      } : {
        type: "preview",
        preview: FF.preview
      }
    }

    function JF(FF) {
      let {
        game: jF,
        disabled: pF,
        showPlaceholder: HF
      } = FF;
      return null !== jF ? (0, sF.jsx)(iF.f, {
        source: yF(jF),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: pF,
        entrySource: "customGamePlace"
      }) : HF ? (0, sF.jsx)(iF.c, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function RF(FF) {
      var jF;
      let {
        category: pF,
        title: HF,
        tintColour: oF,
        layout: vF,
        gameCount: WF,
        games: tF,
        landscape: KF = !1
      } = FF;
      const {
        followsLeader: zF
      } = (0, lF.f)(), qF = null !== (jF = null === tF || void 0 === tF ? void 0 : tF.slice(0, WF)) && void 0 !== jF ? jF : [], iF = {
        "--custom-game-place-tint": oF
      }, yF = vF.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", RF = vF.bigTiles ? 1 : ZF;
      return (0, sF.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: iF,
        children: [(0, sF.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, sF.jsxs)(CF.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(pF)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, sF.jsx)("span", {
              children: HF
            }), (0, sF.jsx)(gF.e, {
              name: "arrow-up"
            })]
          })
        }), (0, sF.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${KF?vF.columnCount:RF}, ${KF?yF:"minmax(0, 1fr)"})`,
            rowGap: KF && vF.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: WF
          }, ((FF, jF) => {
            var pF;
            return (0, sF.jsx)(JF, {
              game: null !== (pF = qF[jF]) && void 0 !== pF ? pF : null,
              disabled: zF,
              showPlaceholder: !tF
            }, jF)
          }))
        })]
      })
    }
    const DF = {
      parkourPlace: FF => (0, sF.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, sF.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, sF.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, sF.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [FF(0), FF(2)]
            }), FF(1)]
          }), FF(4)]
        }), (0, sF.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [FF(3), FF(5)]
        })]
      }),
      holidayPlace: FF => (0, sF.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, sF.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [FF(0), FF(1)]
        })
      })
    };

    function hF(FF) {
      let {
        place: jF,
        categories: pF
      } = FF;
      return DF[jF]((FF => {
        const jF = pF[FF];
        return (0, sF.jsx)(RF, {
          ...jF,
          landscape: !0
        }, jF.id)
      }))
    }
    const bF = {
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
    var OF = pF(1239);

    function YF() {
      var FF;
      const {
        t: jF
      } = (0, KF.C)(), pF = (0, vF.v)(), HF = (0, OF.g)(), gF = (0, qF.e)({
        refresh: !0
      }), iF = pF.customGamePlace;
      if (!(0, WF.j)(iF)) return (0, sF.jsx)(CF.NavigatePreserveSearch, {
        to: "/"
      });
      const lF = tF.c[iF],
        ZF = WF.c[iF],
        yF = null !== (FF = null === gF || void 0 === gF ? void 0 : gF[iF]) && void 0 !== FF ? FF : null,
        JF = bF[iF],
        DF = ZF.map(((FF, pF) => {
          var HF;
          return {
            id: FF.id,
            category: FF.category,
            title: jF(FF.displayTranslationKey),
            tintColour: FF.tintColour,
            layout: JF[pF],
            gameCount: FF.maxGames,
            games: null !== (HF = null === yF || void 0 === yF ? void 0 : yF[FF.id]) && void 0 !== HF ? HF : null
          }
        }));
      return (0, sF.jsxs)("div", {
        className: oF()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === iF
        }),
        children: [(0, sF.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${iF}/${lF.largePicture}.png)`
          }
        }), (0, sF.jsx)("h1", {
          className: "VisuallyHidden",
          children: jF(lF.title)
        }), (0, sF.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, sF.jsx)(zF.c, {
            onClick: () => (0, CF.navigatePreserveSearch)("/"),
            children: jF("homePage:backToGames")
          })
        }), !HF && (0, sF.jsx)(hF, {
          place: iF,
          categories: DF
        }), HF && (0, sF.jsx)("div", {
          className: oF()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: DF.map((FF => (0, sF.jsx)(RF, {
            ...FF
          }, FF.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);