export const id = 265;
export const ids = [265];
export const modules = {
  38813: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => be
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1780),
      Ne = Pe(1242),
      Qe = Pe(928),
      Fe = Pe(1355),
      ge = Pe(1702),
      Ue = Pe(1769),
      Ke = Pe(5041),
      ke = Pe(1585),
      ie = Pe(4952),
      de = Pe(3783),
      me = Pe(1456);
    const Oe = 2;

    function Re(ee) {
      return "firstPartyGame" === ee.type ? {
        type: "game",
        gameNameWithVariation: ee.gameNameWithVariation
      } : {
        type: "preview",
        preview: ee.preview
      }
    }

    function ue(ee) {
      let {
        game: Me,
        disabled: Pe,
        showPlaceholder: Be
      } = ee;
      return null !== Me ? (0, me.jsx)(ie.h, {
        source: Re(Me),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: Pe,
        entrySource: "customGamePlace"
      }) : Be ? (0, me.jsx)(ie.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function Ze(ee) {
      var Me;
      let {
        category: Pe,
        title: Be,
        tintColour: fe,
        layout: Ee,
        gameCount: Ne,
        games: Qe,
        landscape: Fe = !1
      } = ee;
      const {
        followsLeader: ge
      } = (0, de.f)(), Ke = null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.slice(0, Ne)) && void 0 !== Me ? Me : [], ie = {
        "--custom-game-place-tint": fe
      }, Re = Ee.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", Ze = Ee.bigTiles ? 1 : Oe;
      return (0, me.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: ie,
        children: [(0, me.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, me.jsxs)(Ue.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(Pe)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, me.jsx)("span", {
              children: Be
            }), (0, me.jsx)(ke.c, {
              name: "arrow-up"
            })]
          })
        }), (0, me.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${Fe?Ee.columnCount:Ze}, ${Fe?Re:"minmax(0, 1fr)"})`,
            rowGap: Fe && Ee.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: Ne
          }, ((ee, Me) => {
            var Pe;
            return (0, me.jsx)(ue, {
              game: null !== (Pe = Ke[Me]) && void 0 !== Pe ? Pe : null,
              disabled: ge,
              showPlaceholder: !Qe
            }, Me)
          }))
        })]
      })
    }
    const Se = {
      parkourPlace: ee => (0, me.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, me.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, me.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, me.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [ee(0), ee(2)]
            }), ee(1)]
          }), ee(4)]
        }), (0, me.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ee(3), ee(5)]
        })]
      }),
      holidayPlace: ee => (0, me.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, me.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ee(0), ee(1)]
        })
      })
    };

    function re(ee) {
      let {
        place: Me,
        categories: Pe
      } = ee;
      return Se[Me]((ee => {
        const Me = Pe[ee];
        return (0, me.jsx)(Ze, {
          ...Me,
          landscape: !0
        }, Me.id)
      }))
    }
    const Ie = {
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
    var De = Pe(1266);

    function be() {
      var ee;
      const {
        t: Me
      } = (0, Fe.A)(), Pe = (0, Ee.A)(), Be = (0, De.i)(), ke = (0, Ke.e)({
        refresh: !0
      }), ie = Pe.customGamePlace;
      if (!(0, Ne.k)(ie)) return (0, me.jsx)(Ue.NavigatePreserveSearch, {
        to: "/"
      });
      const de = Qe.d[ie],
        Oe = Ne.c[ie],
        Re = null !== (ee = null === ke || void 0 === ke ? void 0 : ke[ie]) && void 0 !== ee ? ee : null,
        ue = Ie[ie],
        Se = Oe.map(((ee, Pe) => {
          var Be;
          return {
            id: ee.id,
            category: ee.category,
            title: Me(ee.displayTranslationKey),
            tintColour: ee.tintColour,
            layout: ue[Pe],
            gameCount: ee.maxGames,
            games: null !== (Be = null === Re || void 0 === Re ? void 0 : Re[ee.id]) && void 0 !== Be ? Be : null
          }
        }));
      return (0, me.jsxs)("div", {
        className: fe()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === ie
        }),
        children: [(0, me.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${ie}/${de.largePicture}.png)`
          }
        }), (0, me.jsx)("h1", {
          className: "VisuallyHidden",
          children: Me(de.title)
        }), (0, me.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, me.jsx)(ge.e, {
            onClick: () => (0, Ue.navigatePreserveSearch)("/"),
            children: Me("homePage:backToGames")
          })
        }), !Be && (0, me.jsx)(re, {
          place: ie,
          categories: Se
        }), Be && (0, me.jsx)("div", {
          className: fe()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: Se.map((ee => (0, me.jsx)(Ze, {
            ...ee
          }, ee.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);