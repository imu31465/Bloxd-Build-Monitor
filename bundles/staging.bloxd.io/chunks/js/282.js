export const id = 282;
export const ids = [282];
export const modules = {
  39865: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => Ge
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1863),
      Re = je(1310),
      ne = je(145),
      Ye = je(1412),
      re = je(1768),
      oe = je(1850),
      Ke = je(5707),
      ie = je(1676),
      Ae = je(5648),
      we = je(4184),
      fe = je(1515);
    const Ne = 2;

    function Pe(ee) {
      return "firstPartyGame" === ee.type ? {
        type: "game",
        gameNameWithVariation: ee.gameNameWithVariation
      } : {
        type: "preview",
        preview: ee.preview
      }
    }

    function me(ee) {
      let {
        game: Qe,
        disabled: je,
        showPlaceholder: le
      } = ee;
      return null !== Qe ? (0, fe.jsx)(Ae.d, {
        source: Pe(Qe),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: je,
        entrySource: "customGamePlace"
      }) : le ? (0, fe.jsx)(Ae.b, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function pe(ee) {
      var Qe;
      let {
        category: je,
        title: le,
        tintColour: Me,
        layout: ae,
        gameCount: Re,
        games: ne,
        landscape: Ye = !1
      } = ee;
      const {
        followsLeader: re
      } = (0, we.f)(), Ke = null !== (Qe = null === ne || void 0 === ne ? void 0 : ne.slice(0, Re)) && void 0 !== Qe ? Qe : [], Ae = {
        "--custom-game-place-tint": Me
      }, Pe = ae.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", pe = ae.bigTiles ? 1 : Ne;
      return (0, fe.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Ae,
        children: [(0, fe.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, fe.jsxs)(oe.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(je)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, fe.jsx)("span", {
              children: le
            }), (0, fe.jsx)(ie.e, {
              name: "arrow-up"
            })]
          })
        }), (0, fe.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${Ye?ae.columnCount:pe}, ${Ye?Pe:"minmax(0, 1fr)"})`,
            rowGap: Ye && ae.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: Re
          }, ((ee, Qe) => {
            var je;
            return (0, fe.jsx)(me, {
              game: null !== (je = Ke[Qe]) && void 0 !== je ? je : null,
              disabled: re,
              showPlaceholder: !ne
            }, Qe)
          }))
        })]
      })
    }
    const ce = {
      parkourPlace: ee => (0, fe.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, fe.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, fe.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, fe.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [ee(0), ee(2)]
            }), ee(1)]
          }), ee(4)]
        }), (0, fe.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ee(3), ee(5)]
        })]
      }),
      holidayPlace: ee => (0, fe.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, fe.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ee(0), ee(1)]
        })
      })
    };

    function ve(ee) {
      let {
        place: Qe,
        categories: je
      } = ee;
      return ce[Qe]((ee => {
        const Qe = je[ee];
        return (0, fe.jsx)(pe, {
          ...Qe,
          landscape: !0
        }, Qe.id)
      }))
    }
    const Se = {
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
    var he = je(1329);

    function Ge() {
      var ee;
      const {
        t: Qe
      } = (0, Ye.F)(), je = (0, ae.z)(), le = (0, he.l)(), ie = (0, Ke.d)({
        refresh: !0
      }), Ae = je.customGamePlace;
      if (!(0, Re.m)(Ae)) return (0, fe.jsx)(oe.NavigatePreserveSearch, {
        to: "/"
      });
      const we = ne.d[Ae],
        Ne = Re.e[Ae],
        Pe = null !== (ee = null === ie || void 0 === ie ? void 0 : ie[Ae]) && void 0 !== ee ? ee : null,
        me = Se[Ae],
        ce = Ne.map(((ee, je) => {
          var le;
          return {
            id: ee.id,
            category: ee.category,
            title: Qe(ee.displayTranslationKey),
            tintColour: ee.tintColour,
            layout: me[je],
            gameCount: ee.maxGames,
            games: null !== (le = null === Pe || void 0 === Pe ? void 0 : Pe[ee.id]) && void 0 !== le ? le : null
          }
        }));
      return (0, fe.jsxs)("div", {
        className: Me()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === Ae
        }),
        children: [(0, fe.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${Ae}/${we.largePicture}.png)`
          }
        }), (0, fe.jsx)("h1", {
          className: "VisuallyHidden",
          children: Qe(we.title)
        }), (0, fe.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, fe.jsx)(re.e, {
            onClick: () => (0, oe.navigatePreserveSearch)("/"),
            children: Qe("homePage:backToGames")
          })
        }), !le && (0, fe.jsx)(ve, {
          place: Ae,
          categories: ce
        }), le && (0, fe.jsx)("div", {
          className: Me()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: ce.map((ee => (0, fe.jsx)(pe, {
            ...ee
          }, ee.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);