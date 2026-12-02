export const id = 123;
export const ids = [123];
export const modules = {
  6381: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => hU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(1721),
      VU = yU(1812),
      kU = yU(5414),
      MU = yU(142),
      ZU = yU(4347),
      nU = yU(5430),
      TU = yU(1548);

    function hU(UU) {
      let {
        game: oU
      } = UU;
      const yU = (0, MU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        qU = (0, ZU.e)(oU, yU),
        hU = (0, kU.f)(qU),
        PU = void 0 !== hU.blurhash;
      return (0, TU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hU.isLoading && !PU && (0, TU.jsx)(VU.b, {
          loaderType: "Secondary"
        }), !hU.failed && (null !== hU.src || PU) && (0, TU.jsx)("div", {
          className: RU()("SchematicImage", nU.i, {
            SchematicImageFadeIn: hU.fadeIn && !PU
          }),
          style: (0, nU.h)(hU),
          children: (0, TU.jsx)(nU.e, {
            image: hU
          })
        }), hU.failed && (0, TU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, TU.jsx)(DU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6371: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => OU
    });
    yU(6377);
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(390),
      kU = yU(1331),
      MU = yU(1477),
      ZU = yU(1440),
      nU = yU(1369),
      TU = yU(1860),
      hU = yU(6381),
      PU = yU(1799),
      pU = yU(6385),
      mU = yU(1812),
      CU = yU(1870),
      wU = yU(6004),
      KU = yU(1721),
      FU = yU(1311),
      eU = yU(3935),
      lU = yU(6392),
      sU = yU(1889),
      rU = yU(1548);

    function aU() {
      const {
        t: UU
      } = (0, ZU.J)(), oU = (0, CU.useNavigatePreserveSearch)(), yU = (0, eU.q)(), RU = (0, qU.useMemo)((() => [...FU.d].sort(((oU, qU) => {
        var RU, DU;
        const VU = (null !== (RU = (0, eU.e)(qU, yU)) && void 0 !== RU ? RU : 0) - (null !== (DU = (0, eU.e)(oU, yU)) && void 0 !== DU ? DU : 0);
        return 0 !== VU ? VU : (0, sU.s)(oU, UU).localeCompare((0, sU.s)(qU, UU))
      }))), [yU, UU]);
      return (0, rU.jsxs)(rU.Fragment, {
        children: [(0, rU.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, rU.jsx)("h1", {
            className: "StudioPageTitle",
            children: UU("studio:firstPartyGames")
          })
        }), (0, rU.jsx)(pU.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: UU("general:game")
          }, {
            key: "ccu",
            header: UU("studio:metricCcu")
          }],
          rows: RU,
          getRowKey: UU => UU,
          renderRow: qU => {
            var RU;
            return (0, rU.jsxs)("tr", {
              onClick: () => {
                oU((0, sU.w)((0, kU.f)(qU, !0)))
              },
              children: [(0, rU.jsx)("td", {
                children: (0, rU.jsx)(lU.c, {
                  thumbnail: (0, rU.jsx)(lU.b, {
                    game: qU
                  }),
                  name: (0, sU.s)(qU, UU)
                })
              }), (0, rU.jsx)("td", {
                children: (0, MU.J)(null !== (RU = (0, eU.e)(qU, yU)) && void 0 !== RU ? RU : 0)
              })]
            })
          }
        })]
      })
    }

    function OU() {
      const {
        t: UU
      } = (0, ZU.J)(), oU = (0, CU.useNavigatePreserveSearch)(), {
        userContext: yU,
        isUserContextUpdating: RU
      } = (0, nU.c)(), {
        isCreating: FU,
        create: eU
      } = (0, wU.g)(), [OU, JU] = (0, qU.useState)(null), [GU, YU] = (0, qU.useState)(null), [QU, AU] = (0, qU.useState)(!1);
      (0, qU.useEffect)((() => {
        RU || (AU(!1), TU.b.getPublishedGamePreviews(yU, {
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
          JU({
            ...UU,
            results: (0, VU.ib)(UU.results)
          })
        })).catch((UU => {
          console.error("Failed to get owned published games", UU), AU(!0)
        })), TU.b.getOwnedUnpublishedGames(yU).then((UU => {
          YU(UU)
        })).catch((UU => {
          console.error("Failed to get owned unpublished games", UU), AU(!0)
        })))
      }), [RU, yU]);
      const HU = null !== OU && null !== GU ? [...OU.results, ...GU] : [],
        bU = !QU && (null === OU || null === GU),
        xU = !bU && !QU && 0 === HU.length,
        NU = !RU && yU.playerHasRank("developer");
      return (0, rU.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, rU.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, rU.jsx)("h1", {
            className: "StudioPageTitle",
            children: UU("studio:myGames")
          }), (0, rU.jsxs)(PU.l, {
            onClick: eU,
            loading: FU,
            children: [(0, rU.jsx)(KU.c, {
              name: "plus"
            }), " ", UU("homePage:createCustomGame")]
          })]
        }), bU && (0, rU.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, rU.jsx)(mU.b, {})
        }), QU && (0, rU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: UU("studio:failedToLoadGames")
        }), xU && (0, rU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: UU("studio:noGamesYet")
        }), !bU && !QU && !xU && (0, rU.jsx)(pU.e, {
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
          rows: HU,
          getRowKey: UU => UU.schematicId,
          renderRow: yU => {
            const qU = function(UU) {
              return (0, sU.d)(UU.gamePublished, "takenDown" in UU && UU.takenDown)
            }(yU);
            return (0, rU.jsxs)("tr", {
              onClick: () => {
                var UU;
                UU = yU.schematicId, oU((0, sU.w)((0, kU.b)(UU)))
              },
              children: [(0, rU.jsx)("td", {
                children: (0, rU.jsx)(lU.c, {
                  thumbnail: (0, rU.jsx)(hU.d, {
                    game: yU
                  }),
                  name: yU.name
                })
              }), (0, rU.jsx)("td", {
                children: (0, rU.jsx)("span", {
                  className: DU()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === qU,
                    StudioGameListStatusChipTakenDown: "takenDown" === qU
                  }),
                  children: (0, sU.c)(UU, qU)
                })
              }), (0, rU.jsx)("td", {
                children: (0, MU.J)(yU.ccu)
              }), (0, rU.jsx)("td", {
                children: (0, MU.J)(yU.favourites)
              })]
            })
          }
        }), NU && (0, rU.jsx)(aU, {})]
      })
    }
  },
  6392: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => VU,
      c: () => DU
    });
    var qU = yU(1889),
      RU = yU(1548);

    function DU(UU) {
      let {
        thumbnail: oU,
        name: yU
      } = UU;
      return (0, RU.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, RU.jsx)("div", {
          className: "StudioTableThumbnail",
          children: oU
        }), (0, RU.jsx)("span", {
          className: "StudioTableGameName",
          children: yU
        })]
      })
    }

    function VU(UU) {
      let {
        game: oU
      } = UU;
      return (0, RU.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, qU.o)(oU),
        alt: ""
      })
    }
  },
  6385: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => kU
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(1548);

    function kU(UU) {
      let {
        columns: oU,
        rows: yU,
        getRowKey: RU,
        renderRow: kU,
        className: MU
      } = UU;
      return (0, VU.jsxs)("table", {
        className: DU()("Table", MU),
        children: [(0, VU.jsx)("thead", {
          children: (0, VU.jsx)("tr", {
            children: oU.map((UU => (0, VU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, VU.jsx)("tbody", {
          children: yU.map(((UU, oU) => (0, VU.jsx)(qU.Fragment, {
            children: kU(UU, oU)
          }, RU(UU))))
        })]
      })
    }
  },
  6377: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);