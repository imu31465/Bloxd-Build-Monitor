export const id = 282;
export const ids = [282];
export const modules = {
  39896: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => hP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1871),
      SP = RP(1334),
      GP = RP(143),
      lP = RP(1442),
      wP = RP(1784),
      IP = RP(1857),
      gP = RP(5743),
      jP = RP(1706),
      vP = RP(5686),
      yP = RP(4197),
      zP = RP(1536);
    const pP = 2;

    function xP(PP) {
      return "firstPartyGame" === PP.type ? {
        type: "game",
        gameNameWithVariation: PP.gameNameWithVariation
      } : {
        type: "preview",
        preview: PP.preview
      }
    }

    function LP(PP) {
      let {
        game: JP,
        disabled: RP,
        showPlaceholder: AP
      } = PP;
      return null !== JP ? (0, zP.jsx)(vP.e, {
        source: xP(JP),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: RP,
        entrySource: "customGamePlace"
      }) : AP ? (0, zP.jsx)(vP.d, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function HP(PP) {
      var JP;
      let {
        category: RP,
        title: AP,
        tintColour: fP,
        layout: sP,
        gameCount: SP,
        games: GP,
        landscape: lP = !1
      } = PP;
      const {
        followsLeader: wP
      } = (0, yP.d)(), gP = null !== (JP = null === GP || void 0 === GP ? void 0 : GP.slice(0, SP)) && void 0 !== JP ? JP : [], vP = {
        "--custom-game-place-tint": fP
      }, xP = sP.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", HP = sP.bigTiles ? 1 : pP;
      return (0, zP.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: vP,
        children: [(0, zP.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, zP.jsxs)(IP.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(RP)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, zP.jsx)("span", {
              children: AP
            }), (0, zP.jsx)(jP.b, {
              name: "arrow-up"
            })]
          })
        }), (0, zP.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${lP?sP.columnCount:HP}, ${lP?xP:"minmax(0, 1fr)"})`,
            rowGap: lP && sP.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: SP
          }, ((PP, JP) => {
            var RP;
            return (0, zP.jsx)(LP, {
              game: null !== (RP = gP[JP]) && void 0 !== RP ? RP : null,
              disabled: wP,
              showPlaceholder: !GP
            }, JP)
          }))
        })]
      })
    }
    const ZP = {
      parkourPlace: PP => (0, zP.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, zP.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, zP.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, zP.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [PP(0), PP(2)]
            }), PP(1)]
          }), PP(4)]
        }), (0, zP.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [PP(3), PP(5)]
        })]
      }),
      holidayPlace: PP => (0, zP.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, zP.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [PP(0), PP(1)]
        })
      })
    };

    function nP(PP) {
      let {
        place: JP,
        categories: RP
      } = PP;
      return ZP[JP]((PP => {
        const JP = RP[PP];
        return (0, zP.jsx)(HP, {
          ...JP,
          landscape: !0
        }, JP.id)
      }))
    }
    const DP = {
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
    var TP = RP(1348);

    function hP() {
      var PP;
      const {
        t: JP
      } = (0, lP.A)(), RP = (0, sP.A)(), AP = (0, TP.o)(), jP = (0, gP.e)({
        refresh: !0
      }), vP = RP.customGamePlace;
      if (!(0, SP.i)(vP)) return (0, zP.jsx)(IP.NavigatePreserveSearch, {
        to: "/"
      });
      const yP = GP.e[vP],
        pP = SP.b[vP],
        xP = null !== (PP = null === jP || void 0 === jP ? void 0 : jP[vP]) && void 0 !== PP ? PP : null,
        LP = DP[vP],
        ZP = pP.map(((PP, RP) => {
          var AP;
          return {
            id: PP.id,
            category: PP.category,
            title: JP(PP.displayTranslationKey),
            tintColour: PP.tintColour,
            layout: LP[RP],
            gameCount: PP.maxGames,
            games: null !== (AP = null === xP || void 0 === xP ? void 0 : xP[PP.id]) && void 0 !== AP ? AP : null
          }
        }));
      return (0, zP.jsxs)("div", {
        className: fP()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === vP
        }),
        children: [(0, zP.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${vP}/${yP.largePicture}.png)`
          }
        }), (0, zP.jsx)("h1", {
          className: "VisuallyHidden",
          children: JP(yP.title)
        }), (0, zP.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, zP.jsx)(wP.b, {
            onClick: () => (0, IP.navigatePreserveSearch)("/"),
            children: JP("homePage:backToGames")
          })
        }), !AP && (0, zP.jsx)(nP, {
          place: vP,
          categories: ZP
        }), AP && (0, zP.jsx)("div", {
          className: fP()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: ZP.map((PP => (0, zP.jsx)(HP, {
            ...PP
          }, PP.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);