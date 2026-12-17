export const id = 147;
export const ids = [147];
export const modules = {
  8109: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1899),
      pU = eU(1985),
      KU = eU(5281),
      TU = eU(858),
      wU = eU(5236),
      qU = eU(6697),
      uU = eU(1435);

    function AU(UU) {
      let {
        game: jU
      } = UU;
      const eU = (0, TU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        nU = (0, wU.e)(jU, eU),
        AU = (0, KU.i)(nU),
        lU = void 0 !== AU.blurhash;
      return (0, uU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [AU.isLoading && !lU && (0, uU.jsx)(pU.e, {
          loaderType: "Secondary"
        }), !AU.failed && (null !== AU.src || lU) && (0, uU.jsx)("div", {
          className: FU()("SchematicImage", qU.i, {
            SchematicImageFadeIn: AU.fadeIn && !lU
          }),
          style: (0, qU.f)(AU),
          children: (0, uU.jsx)(qU.c, {
            image: AU
          })
        }), AU.failed && (0, uU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, uU.jsx)(OU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8097: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => cU
    });
    eU(8101);
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(460),
      KU = eU(1383),
      TU = eU(448),
      wU = eU(1527),
      qU = eU(1468),
      uU = eU(2020),
      AU = eU(8109),
      lU = eU(1979),
      JU = eU(8114),
      WU = eU(1985),
      aU = eU(2037),
      zU = eU(3164),
      fU = eU(1899),
      tU = eU(1377),
      HU = eU(4557),
      DU = eU(8122),
      RU = eU(2069),
      LU = eU(1435);

    function SU() {
      const {
        t: UU
      } = (0, wU.P)(), jU = (0, aU.useNavigatePreserveSearch)(), eU = (0, HU.i)(), FU = (0, nU.useMemo)((() => [...tU.c].sort(((jU, nU) => {
        var FU, OU;
        const pU = (null !== (FU = (0, HU.b)(nU, eU)) && void 0 !== FU ? FU : 0) - (null !== (OU = (0, HU.b)(jU, eU)) && void 0 !== OU ? OU : 0);
        return 0 !== pU ? pU : (0, RU.o)(jU, UU).localeCompare((0, RU.o)(nU, UU))
      }))), [eU, UU]);
      return (0, LU.jsxs)(LU.Fragment, {
        children: [(0, LU.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, LU.jsx)("h1", {
            className: "StudioPageTitle",
            children: UU("studio:firstPartyGames")
          })
        }), (0, LU.jsx)(JU.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: UU("general:game")
          }, {
            key: "ccu",
            header: UU("studio:metricCcu")
          }],
          rows: FU,
          getRowKey: UU => UU,
          renderRow: nU => {
            var FU;
            return (0, LU.jsxs)("tr", {
              onClick: () => {
                jU((0, RU.q)((0, KU.h)(nU, !0)))
              },
              children: [(0, LU.jsx)("td", {
                children: (0, LU.jsx)(DU.f, {
                  thumbnail: (0, LU.jsx)(DU.d, {
                    game: nU
                  }),
                  name: (0, RU.o)(nU, UU)
                })
              }), (0, LU.jsx)("td", {
                children: (0, TU.H)(null !== (FU = (0, HU.b)(nU, eU)) && void 0 !== FU ? FU : 0)
              })]
            })
          }
        })]
      })
    }

    function cU() {
      const {
        t: UU
      } = (0, wU.P)(), jU = (0, aU.useNavigatePreserveSearch)(), {
        userContext: eU,
        isUserContextUpdating: FU
      } = (0, qU.b)(), {
        isCreating: tU,
        create: HU
      } = (0, zU.i)(), [cU, NU] = (0, nU.useState)(null), [XU, oU] = (0, nU.useState)(null), [EU, BU] = (0, nU.useState)(!1);
      (0, nU.useEffect)((() => {
        FU || (BU(!1), uU.e.getPublishedGamePreviews(eU, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((UU => {
          NU({
            ...UU,
            results: (0, pU.gb)(UU.results)
          })
        })).catch((UU => {
          console.error("Failed to get owned published games", UU), BU(!0)
        })), uU.e.getOwnedUnpublishedGames(eU).then((UU => {
          oU(UU)
        })).catch((UU => {
          console.error("Failed to get owned unpublished games", UU), BU(!0)
        })))
      }), [FU, eU]);
      const ZU = null !== cU && null !== XU ? [...cU.results, ...XU] : [],
        rU = !EU && (null === cU || null === XU),
        YU = !rU && !EU && 0 === ZU.length,
        IU = !FU && eU.playerHasRank("developer");
      return (0, LU.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, LU.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, LU.jsx)("h1", {
            className: "StudioPageTitle",
            children: UU("studio:myGames")
          }), (0, LU.jsxs)(lU.o, {
            onClick: HU,
            loading: tU,
            children: [(0, LU.jsx)(fU.c, {
              name: "plus"
            }), " ", UU("homePage:createCustomGame")]
          })]
        }), rU && (0, LU.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, LU.jsx)(WU.e, {})
        }), EU && (0, LU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: UU("studio:failedToLoadGames")
        }), YU && (0, LU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: UU("studio:noGamesYet")
        }), !rU && !EU && !YU && (0, LU.jsx)(JU.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: UU("general:game")
          }, {
            key: "status",
            header: UU("general:status")
          }, {
            key: "ccu",
            header: UU("studio:metricCcu")
          }, {
            key: "favourites",
            header: UU("general:favourites")
          }],
          rows: ZU,
          getRowKey: UU => UU.schematicId,
          renderRow: eU => {
            const nU = function(UU) {
              return (0, RU.g)(UU.gamePublished, "takenDown" in UU && UU.takenDown)
            }(eU);
            return (0, LU.jsxs)("tr", {
              onClick: () => {
                var UU;
                UU = eU.schematicId, jU((0, RU.q)((0, KU.d)(UU)))
              },
              children: [(0, LU.jsx)("td", {
                children: (0, LU.jsx)(DU.f, {
                  thumbnail: (0, LU.jsx)(AU.d, {
                    game: eU
                  }),
                  name: eU.name
                })
              }), (0, LU.jsx)("td", {
                children: (0, LU.jsx)("span", {
                  className: OU()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === nU,
                    StudioGameListStatusChipTakenDown: "takenDown" === nU
                  }),
                  children: (0, RU.d)(UU, nU)
                })
              }), (0, LU.jsx)("td", {
                children: (0, TU.H)(eU.ccu)
              }), (0, LU.jsx)("td", {
                children: (0, TU.H)(eU.favourites)
              })]
            })
          }
        }), IU && (0, LU.jsx)(SU, {})]
      })
    }
  },
  8122: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      f: () => OU
    });
    var nU = eU(2069),
      FU = eU(1435);

    function OU(UU) {
      let {
        thumbnail: jU,
        name: eU
      } = UU;
      return (0, FU.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, FU.jsx)("div", {
          className: "StudioTableThumbnail",
          children: jU
        }), (0, FU.jsx)("span", {
          className: "StudioTableGameName",
          children: eU
        })]
      })
    }

    function pU(UU) {
      let {
        game: jU
      } = UU;
      return (0, FU.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, nU.l)(jU),
        alt: ""
      })
    }
  },
  8114: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1435);

    function KU(UU) {
      let {
        columns: jU,
        rows: eU,
        getRowKey: FU,
        renderRow: KU,
        className: TU
      } = UU;
      return (0, pU.jsxs)("table", {
        className: OU()("Table", TU),
        children: [(0, pU.jsx)("thead", {
          children: (0, pU.jsx)("tr", {
            children: jU.map((UU => (0, pU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, pU.jsx)("tbody", {
          children: eU.map(((UU, jU) => (0, pU.jsx)(nU.Fragment, {
            children: KU(UU, jU)
          }, FU(UU))))
        })]
      })
    }
  },
  8101: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);