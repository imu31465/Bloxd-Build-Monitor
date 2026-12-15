export const id = 134;
export const ids = [134];
export const modules = {
  7374: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => VO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1674),
      nO = EO(1772),
      dO = EO(4856),
      BO = EO(741),
      HO = EO(4804),
      QO = EO(6079),
      hO = EO(1265);

    function VO(OO) {
      let {
        game: yO
      } = OO;
      const EO = (0, BO.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kO = (0, HO.g)(yO, EO),
        VO = (0, dO.f)(kO),
        tO = void 0 !== VO.blurhash;
      return (0, hO.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [VO.isLoading && !tO && (0, hO.jsx)(nO.d, {
          loaderType: "Secondary"
        }), !VO.failed && (null !== VO.src || tO) && (0, hO.jsx)("div", {
          className: LO()("SchematicImage", QO.h, {
            SchematicImageFadeIn: VO.fadeIn && !tO
          }),
          style: (0, QO.e)(VO),
          children: (0, hO.jsx)(QO.b, {
            image: VO
          })
        }), VO.failed && (0, hO.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hO.jsx)(zO.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7360: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => ZO
    });
    EO(7369);
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(399),
      dO = EO(1213),
      BO = EO(393),
      HO = EO(1358),
      QO = EO(1284),
      hO = EO(1812),
      VO = EO(7374),
      tO = EO(1768),
      gO = EO(7380),
      wO = EO(1772),
      bO = EO(1829),
      DO = EO(2845),
      UO = EO(1674),
      RO = EO(1210),
      KO = EO(4248),
      cO = EO(7385),
      FO = EO(1850),
      fO = EO(1265);

    function GO() {
      const {
        t: OO
      } = (0, HO.B)(), yO = (0, bO.useNavigatePreserveSearch)(), EO = (0, KO.o)(), LO = (0, kO.useMemo)((() => [...RO.c].sort(((yO, kO) => {
        var LO, zO;
        const nO = (null !== (LO = (0, KO.c)(kO, EO)) && void 0 !== LO ? LO : 0) - (null !== (zO = (0, KO.c)(yO, EO)) && void 0 !== zO ? zO : 0);
        return 0 !== nO ? nO : (0, FO.n)(yO, OO).localeCompare((0, FO.n)(kO, OO))
      }))), [EO, OO]);
      return (0, fO.jsxs)(fO.Fragment, {
        children: [(0, fO.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, fO.jsx)("h1", {
            className: "StudioPageTitle",
            children: OO("studio:firstPartyGames")
          })
        }), (0, fO.jsx)(gO.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: OO("general:game")
          }, {
            key: "ccu",
            header: OO("studio:metricCcu")
          }],
          rows: LO,
          getRowKey: OO => OO,
          renderRow: kO => {
            var LO;
            return (0, fO.jsxs)("tr", {
              onClick: () => {
                yO((0, FO.r)((0, dO.f)(kO, !0)))
              },
              children: [(0, fO.jsx)("td", {
                children: (0, fO.jsx)(cO.i, {
                  thumbnail: (0, fO.jsx)(cO.e, {
                    game: kO
                  }),
                  name: (0, FO.n)(kO, OO)
                })
              }), (0, fO.jsx)("td", {
                children: (0, BO.K)(null !== (LO = (0, KO.c)(kO, EO)) && void 0 !== LO ? LO : 0)
              })]
            })
          }
        })]
      })
    }

    function ZO() {
      const {
        t: OO
      } = (0, HO.B)(), yO = (0, bO.useNavigatePreserveSearch)(), {
        userContext: EO,
        isUserContextUpdating: LO
      } = (0, QO.d)(), {
        isCreating: RO,
        create: KO
      } = (0, DO.h)(), [ZO, vO] = (0, kO.useState)(null), [JO, pO] = (0, kO.useState)(null), [mO, jO] = (0, kO.useState)(!1);
      (0, kO.useEffect)((() => {
        LO || (jO(!1), hO.d.getPublishedGamePreviews(EO, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((OO => {
          vO({
            ...OO,
            results: (0, nO._)(OO.results)
          })
        })).catch((OO => {
          console.error("Failed to get owned published games", OO), jO(!0)
        })), hO.d.getOwnedUnpublishedGames(EO).then((OO => {
          pO(OO)
        })).catch((OO => {
          console.error("Failed to get owned unpublished games", OO), jO(!0)
        })))
      }), [LO, EO]);
      const sO = null !== ZO && null !== JO ? [...ZO.results, ...JO] : [],
        oO = !mO && (null === ZO || null === JO),
        iO = !oO && !mO && 0 === sO.length,
        lO = !LO && EO.playerHasRank("developer");
      return (0, fO.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, fO.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, fO.jsx)("h1", {
            className: "StudioPageTitle",
            children: OO("studio:myGames")
          }), (0, fO.jsxs)(tO.j, {
            onClick: KO,
            loading: RO,
            children: [(0, fO.jsx)(UO.c, {
              name: "plus"
            }), " ", OO("homePage:createCustomGame")]
          })]
        }), oO && (0, fO.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, fO.jsx)(wO.d, {})
        }), mO && (0, fO.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: OO("studio:failedToLoadGames")
        }), iO && (0, fO.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: OO("studio:noGamesYet")
        }), !oO && !mO && !iO && (0, fO.jsx)(gO.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: OO("general:game")
          }, {
            key: "status",
            header: OO("general:status")
          }, {
            key: "ccu",
            header: OO("studio:metricCcu")
          }, {
            key: "favourites",
            header: OO("general:favourites")
          }],
          rows: sO,
          getRowKey: OO => OO.schematicId,
          renderRow: EO => {
            const kO = function(OO) {
              return (0, FO.c)(OO.gamePublished, "takenDown" in OO && OO.takenDown)
            }(EO);
            return (0, fO.jsxs)("tr", {
              onClick: () => {
                var OO;
                OO = EO.schematicId, yO((0, FO.r)((0, dO.d)(OO)))
              },
              children: [(0, fO.jsx)("td", {
                children: (0, fO.jsx)(cO.i, {
                  thumbnail: (0, fO.jsx)(VO.b, {
                    game: EO
                  }),
                  name: EO.name
                })
              }), (0, fO.jsx)("td", {
                children: (0, fO.jsx)("span", {
                  className: zO()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === kO,
                    StudioGameListStatusChipTakenDown: "takenDown" === kO
                  }),
                  children: (0, FO.b)(OO, kO)
                })
              }), (0, fO.jsx)("td", {
                children: (0, BO.K)(EO.ccu)
              }), (0, fO.jsx)("td", {
                children: (0, BO.K)(EO.favourites)
              })]
            })
          }
        }), lO && (0, fO.jsx)(GO, {})]
      })
    }
  },
  7385: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      i: () => zO
    });
    var kO = EO(1850),
      LO = EO(1265);

    function zO(OO) {
      let {
        thumbnail: yO,
        name: EO
      } = OO;
      return (0, LO.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, LO.jsx)("div", {
          className: "StudioTableThumbnail",
          children: yO
        }), (0, LO.jsx)("span", {
          className: "StudioTableGameName",
          children: EO
        })]
      })
    }

    function nO(OO) {
      let {
        game: yO
      } = OO;
      return (0, LO.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, kO.k)(yO),
        alt: ""
      })
    }
  },
  7380: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1265);

    function dO(OO) {
      let {
        columns: yO,
        rows: EO,
        getRowKey: LO,
        renderRow: dO,
        className: BO
      } = OO;
      return (0, nO.jsxs)("table", {
        className: zO()("Table", BO),
        children: [(0, nO.jsx)("thead", {
          children: (0, nO.jsx)("tr", {
            children: yO.map((OO => (0, nO.jsx)("th", {
              children: OO.header
            }, OO.key)))
          })
        }), (0, nO.jsx)("tbody", {
          children: EO.map(((OO, yO) => (0, nO.jsx)(kO.Fragment, {
            children: dO(OO, yO)
          }, LO(OO))))
        })]
      })
    }
  },
  7369: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);