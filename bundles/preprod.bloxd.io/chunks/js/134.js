export const id = 134;
export const ids = [134];
export const modules = {
  7349: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => mT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1763),
      xT = NT(1842),
      YT = NT(4863),
      GT = NT(792),
      oT = NT(4825),
      VT = NT(6070),
      hT = NT(1513);

    function mT(TT) {
      let {
        game: wT
      } = TT;
      const NT = (0, GT.is99NightsCrazyGamesBundle)() ? "large" : "small",
        dT = (0, oT.e)(wT, NT),
        mT = (0, YT.f)(dT),
        WT = void 0 !== mT.blurhash;
      return (0, hT.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [mT.isLoading && !WT && (0, hT.jsx)(xT.b, {
          loaderType: "Secondary"
        }), !mT.failed && (null !== mT.src || WT) && (0, hT.jsx)("div", {
          className: yT()("SchematicImage", VT.h, {
            SchematicImageFadeIn: mT.fadeIn && !WT
          }),
          style: (0, VT.e)(mT),
          children: (0, hT.jsx)(VT.c, {
            image: mT
          })
        }), mT.failed && (0, hT.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hT.jsx)(rT.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7333: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => UT
    });
    NT(7340);
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(425),
      YT = NT(1290),
      GT = NT(414),
      oT = NT(1414),
      VT = NT(1337),
      hT = NT(1876),
      mT = NT(7349),
      WT = NT(1828),
      BT = NT(7354),
      FT = NT(1842),
      RT = NT(1891),
      ST = NT(2913),
      AT = NT(1763),
      DT = NT(1286),
      MT = NT(4280),
      uT = NT(7362),
      fT = NT(1920),
      kT = NT(1513);

    function XT() {
      const {
        t: TT
      } = (0, oT.G)(), wT = (0, RT.useNavigatePreserveSearch)(), NT = (0, MT.j)(), yT = (0, dT.useMemo)((() => [...DT.b].sort(((wT, dT) => {
        var yT, rT;
        const xT = (null !== (yT = (0, MT.c)(dT, NT)) && void 0 !== yT ? yT : 0) - (null !== (rT = (0, MT.c)(wT, NT)) && void 0 !== rT ? rT : 0);
        return 0 !== xT ? xT : (0, fT.k)(wT, TT).localeCompare((0, fT.k)(dT, TT))
      }))), [NT, TT]);
      return (0, kT.jsxs)(kT.Fragment, {
        children: [(0, kT.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, kT.jsx)("h1", {
            className: "StudioPageTitle",
            children: TT("studio:firstPartyGames")
          })
        }), (0, kT.jsx)(BT.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: TT("general:game")
          }, {
            key: "ccu",
            header: TT("studio:metricCcu")
          }],
          rows: yT,
          getRowKey: TT => TT,
          renderRow: dT => {
            var yT;
            return (0, kT.jsxs)("tr", {
              onClick: () => {
                wT((0, fT.m)((0, YT.e)(dT, !0)))
              },
              children: [(0, kT.jsx)("td", {
                children: (0, kT.jsx)(uT.d, {
                  thumbnail: (0, kT.jsx)(uT.b, {
                    game: dT
                  }),
                  name: (0, fT.k)(dT, TT)
                })
              }), (0, kT.jsx)("td", {
                children: (0, GT.G)(null !== (yT = (0, MT.c)(dT, NT)) && void 0 !== yT ? yT : 0)
              })]
            })
          }
        })]
      })
    }

    function UT() {
      const {
        t: TT
      } = (0, oT.G)(), wT = (0, RT.useNavigatePreserveSearch)(), {
        userContext: NT,
        isUserContextUpdating: yT
      } = (0, VT.b)(), {
        isCreating: DT,
        create: MT
      } = (0, ST.g)(), [UT, lT] = (0, dT.useState)(null), [bT, gT] = (0, dT.useState)(null), [eT, LT] = (0, dT.useState)(!1);
      (0, dT.useEffect)((() => {
        yT || (LT(!1), hT.e.getPublishedGamePreviews(NT, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((TT => {
          lT({
            ...TT,
            results: (0, xT.U)(TT.results)
          })
        })).catch((TT => {
          console.error("Failed to get owned published games", TT), LT(!0)
        })), hT.e.getOwnedUnpublishedGames(NT).then((TT => {
          gT(TT)
        })).catch((TT => {
          console.error("Failed to get owned unpublished games", TT), LT(!0)
        })))
      }), [yT, NT]);
      const ET = null !== UT && null !== bT ? [...UT.results, ...bT] : [],
        iT = !eT && (null === UT || null === bT),
        cT = !iT && !eT && 0 === ET.length,
        KT = !yT && NT.playerHasRank("developer");
      return (0, kT.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, kT.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, kT.jsx)("h1", {
            className: "StudioPageTitle",
            children: TT("studio:myGames")
          }), (0, kT.jsxs)(WT.m, {
            onClick: MT,
            loading: DT,
            children: [(0, kT.jsx)(AT.d, {
              name: "plus"
            }), " ", TT("homePage:createCustomGame")]
          })]
        }), iT && (0, kT.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, kT.jsx)(FT.b, {})
        }), eT && (0, kT.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: TT("studio:failedToLoadGames")
        }), cT && (0, kT.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: TT("studio:noGamesYet")
        }), !iT && !eT && !cT && (0, kT.jsx)(BT.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: TT("general:game")
          }, {
            key: "status",
            header: TT("general:status")
          }, {
            key: "ccu",
            header: TT("studio:metricCcu")
          }, {
            key: "favourites",
            header: TT("general:favourites")
          }],
          rows: ET,
          getRowKey: TT => TT.schematicId,
          renderRow: NT => {
            const dT = function(TT) {
              return (0, fT.d)(TT.gamePublished, "takenDown" in TT && TT.takenDown)
            }(NT);
            return (0, kT.jsxs)("tr", {
              onClick: () => {
                var TT;
                TT = NT.schematicId, wT((0, fT.m)((0, YT.d)(TT)))
              },
              children: [(0, kT.jsx)("td", {
                children: (0, kT.jsx)(uT.d, {
                  thumbnail: (0, kT.jsx)(mT.e, {
                    game: NT
                  }),
                  name: NT.name
                })
              }), (0, kT.jsx)("td", {
                children: (0, kT.jsx)("span", {
                  className: rT()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === dT,
                    StudioGameListStatusChipTakenDown: "takenDown" === dT
                  }),
                  children: (0, fT.c)(TT, dT)
                })
              }), (0, kT.jsx)("td", {
                children: (0, GT.G)(NT.ccu)
              }), (0, kT.jsx)("td", {
                children: (0, GT.G)(NT.favourites)
              })]
            })
          }
        }), KT && (0, kT.jsx)(XT, {})]
      })
    }
  },
  7362: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      d: () => rT
    });
    var dT = NT(1920),
      yT = NT(1513);

    function rT(TT) {
      let {
        thumbnail: wT,
        name: NT
      } = TT;
      return (0, yT.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, yT.jsx)("div", {
          className: "StudioTableThumbnail",
          children: wT
        }), (0, yT.jsx)("span", {
          className: "StudioTableGameName",
          children: NT
        })]
      })
    }

    function xT(TT) {
      let {
        game: wT
      } = TT;
      return (0, yT.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, dT.j)(wT),
        alt: ""
      })
    }
  },
  7354: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1513);

    function YT(TT) {
      let {
        columns: wT,
        rows: NT,
        getRowKey: yT,
        renderRow: YT,
        className: GT
      } = TT;
      return (0, xT.jsxs)("table", {
        className: rT()("Table", GT),
        children: [(0, xT.jsx)("thead", {
          children: (0, xT.jsx)("tr", {
            children: wT.map((TT => (0, xT.jsx)("th", {
              children: TT.header
            }, TT.key)))
          })
        }), (0, xT.jsx)("tbody", {
          children: NT.map(((TT, wT) => (0, xT.jsx)(dT.Fragment, {
            children: YT(TT, wT)
          }, yT(TT))))
        })]
      })
    }
  },
  7340: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);