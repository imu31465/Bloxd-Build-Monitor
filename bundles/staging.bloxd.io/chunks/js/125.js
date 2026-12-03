export const id = 125;
export const ids = [125];
export const modules = {
  6513: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1712),
      pU = FU(1811),
      nU = FU(5548),
      NU = FU(147),
      dU = FU(4473),
      AU = FU(5575),
      oU = FU(1548);

    function WU(UU) {
      let {
        game: uU
      } = UU;
      const FU = (0, NU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tU = (0, dU.f)(uU, FU),
        WU = (0, nU.g)(tU),
        KU = void 0 !== WU.blurhash;
      return (0, oU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [WU.isLoading && !KU && (0, oU.jsx)(pU.d, {
          loaderType: "Secondary"
        }), !WU.failed && (null !== WU.src || KU) && (0, oU.jsx)("div", {
          className: aU()("SchematicImage", AU.f, {
            SchematicImageFadeIn: WU.fadeIn && !KU
          }),
          style: (0, AU.d)(WU),
          children: (0, oU.jsx)(AU.c, {
            image: WU
          })
        }), WU.failed && (0, oU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, oU.jsx)(gU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6508: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => hU
    });
    FU(6510);
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(371),
      nU = FU(1314),
      NU = FU(1471),
      dU = FU(1424),
      AU = FU(1342),
      oU = FU(1849),
      WU = FU(6513),
      KU = FU(1796),
      xU = FU(6522),
      LU = FU(1811),
      eU = FU(1862),
      bU = FU(6141),
      qU = FU(1712),
      CU = FU(1295),
      vU = FU(4047),
      iU = FU(6531),
      sU = FU(1887),
      GU = FU(1548);

    function PU() {
      const {
        t: UU
      } = (0, dU.C)(), uU = (0, eU.useNavigatePreserveSearch)(), FU = (0, vU.p)(), aU = (0, tU.useMemo)((() => [...CU.c].sort(((uU, tU) => {
        var aU, gU;
        const pU = (null !== (aU = (0, vU.e)(tU, FU)) && void 0 !== aU ? aU : 0) - (null !== (gU = (0, vU.e)(uU, FU)) && void 0 !== gU ? gU : 0);
        return 0 !== pU ? pU : (0, sU.r)(uU, UU).localeCompare((0, sU.r)(tU, UU))
      }))), [FU, UU]);
      return (0, GU.jsxs)(GU.Fragment, {
        children: [(0, GU.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, GU.jsx)("h1", {
            className: "StudioPageTitle",
            children: UU("studio:firstPartyGames")
          })
        }), (0, GU.jsx)(xU.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: UU("general:game")
          }, {
            key: "ccu",
            header: UU("studio:metricCcu")
          }],
          rows: aU,
          getRowKey: UU => UU,
          renderRow: tU => {
            var aU;
            return (0, GU.jsxs)("tr", {
              onClick: () => {
                uU((0, sU.s)((0, nU.f)(tU, !0)))
              },
              children: [(0, GU.jsx)("td", {
                children: (0, GU.jsx)(iU.d, {
                  thumbnail: (0, GU.jsx)(iU.c, {
                    game: tU
                  }),
                  name: (0, sU.r)(tU, UU)
                })
              }), (0, GU.jsx)("td", {
                children: (0, NU.P)(null !== (aU = (0, vU.e)(tU, FU)) && void 0 !== aU ? aU : 0)
              })]
            })
          }
        })]
      })
    }

    function hU() {
      const {
        t: UU
      } = (0, dU.C)(), uU = (0, eU.useNavigatePreserveSearch)(), {
        userContext: FU,
        isUserContextUpdating: aU
      } = (0, AU.b)(), {
        isCreating: CU,
        create: vU
      } = (0, bU.f)(), [hU, EU] = (0, tU.useState)(null), [yU, cU] = (0, tU.useState)(null), [zU, JU] = (0, tU.useState)(!1);
      (0, tU.useEffect)((() => {
        aU || (JU(!1), oU.e.getPublishedGamePreviews(FU, {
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
          EU({
            ...UU,
            results: (0, pU.mb)(UU.results)
          })
        })).catch((UU => {
          console.error("Failed to get owned published games", UU), JU(!0)
        })), oU.e.getOwnedUnpublishedGames(FU).then((UU => {
          cU(UU)
        })).catch((UU => {
          console.error("Failed to get owned unpublished games", UU), JU(!0)
        })))
      }), [aU, FU]);
      const SU = null !== hU && null !== yU ? [...hU.results, ...yU] : [],
        ZU = !zU && (null === hU || null === yU),
        jU = !ZU && !zU && 0 === SU.length,
        QU = !aU && FU.playerHasRank("developer");
      return (0, GU.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, GU.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, GU.jsx)("h1", {
            className: "StudioPageTitle",
            children: UU("studio:myGames")
          }), (0, GU.jsxs)(KU.r, {
            onClick: vU,
            loading: CU,
            children: [(0, GU.jsx)(qU.c, {
              name: "plus"
            }), " ", UU("homePage:createCustomGame")]
          })]
        }), ZU && (0, GU.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, GU.jsx)(LU.d, {})
        }), zU && (0, GU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: UU("studio:failedToLoadGames")
        }), jU && (0, GU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: UU("studio:noGamesYet")
        }), !ZU && !zU && !jU && (0, GU.jsx)(xU.e, {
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
          rows: SU,
          getRowKey: UU => UU.schematicId,
          renderRow: FU => {
            const tU = function(UU) {
              return (0, sU.f)(UU.gamePublished, "takenDown" in UU && UU.takenDown)
            }(FU);
            return (0, GU.jsxs)("tr", {
              onClick: () => {
                var UU;
                UU = FU.schematicId, uU((0, sU.s)((0, nU.b)(UU)))
              },
              children: [(0, GU.jsx)("td", {
                children: (0, GU.jsx)(iU.d, {
                  thumbnail: (0, GU.jsx)(WU.b, {
                    game: FU
                  }),
                  name: FU.name
                })
              }), (0, GU.jsx)("td", {
                children: (0, GU.jsx)("span", {
                  className: gU()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === tU,
                    StudioGameListStatusChipTakenDown: "takenDown" === tU
                  }),
                  children: (0, sU.b)(UU, tU)
                })
              }), (0, GU.jsx)("td", {
                children: (0, NU.P)(FU.ccu)
              }), (0, GU.jsx)("td", {
                children: (0, NU.P)(FU.favourites)
              })]
            })
          }
        }), QU && (0, GU.jsx)(PU, {})]
      })
    }
  },
  6531: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      d: () => gU
    });
    var tU = FU(1887),
      aU = FU(1548);

    function gU(UU) {
      let {
        thumbnail: uU,
        name: FU
      } = UU;
      return (0, aU.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, aU.jsx)("div", {
          className: "StudioTableThumbnail",
          children: uU
        }), (0, aU.jsx)("span", {
          className: "StudioTableGameName",
          children: FU
        })]
      })
    }

    function pU(UU) {
      let {
        game: uU
      } = UU;
      return (0, aU.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, tU.p)(uU),
        alt: ""
      })
    }
  },
  6522: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(1548);

    function nU(UU) {
      let {
        columns: uU,
        rows: FU,
        getRowKey: aU,
        renderRow: nU,
        className: NU
      } = UU;
      return (0, pU.jsxs)("table", {
        className: gU()("Table", NU),
        children: [(0, pU.jsx)("thead", {
          children: (0, pU.jsx)("tr", {
            children: uU.map((UU => (0, pU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, pU.jsx)("tbody", {
          children: FU.map(((UU, uU) => (0, pU.jsx)(tU.Fragment, {
            children: nU(UU, uU)
          }, aU(UU))))
        })]
      })
    }
  },
  6510: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);