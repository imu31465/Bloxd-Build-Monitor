export const id = 141;
export const ids = [141];
export const modules = {
  7660: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1788),
      xD = FD(1875),
      dD = FD(4987),
      uD = FD(791),
      pD = FD(4928),
      zD = FD(6306),
      jD = FD(1349);

    function tD(DD) {
      let {
        game: JD
      } = DD;
      const FD = (0, uD.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kD = (0, pD.f)(JD, FD),
        tD = (0, dD.e)(kD),
        eD = void 0 !== tD.blurhash;
      return (0, jD.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
          loaderType: "Secondary"
        }), !tD.failed && (null !== tD.src || eD) && (0, jD.jsx)("div", {
          className: sD()("SchematicImage", zD.i, {
            SchematicImageFadeIn: tD.fadeIn && !eD
          }),
          style: (0, zD.h)(tD),
          children: (0, jD.jsx)(zD.e, {
            image: tD
          })
        }), tD.failed && (0, jD.jsx)("div", {
          className: "SchematicImageError",
          children: (0, jD.jsx)(UD.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7648: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => cD
    });
    FD(7651);
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(414),
      dD = FD(1299),
      uD = FD(409),
      pD = FD(1447),
      zD = FD(1385),
      jD = FD(1927),
      tD = FD(7660),
      eD = FD(1862),
      yD = FD(7663),
      hD = FD(1875),
      rD = FD(1942),
      GD = FD(3091),
      BD = FD(1788),
      LD = FD(1293),
      SD = FD(4349),
      fD = FD(7665),
      nD = FD(1968),
      qD = FD(1349);

    function ID() {
      const {
        t: DD
      } = (0, pD.I)(), JD = (0, rD.useNavigatePreserveSearch)(), FD = (0, SD.q)(), sD = (0, kD.useMemo)((() => [...LD.d].sort(((JD, kD) => {
        var sD, UD;
        const xD = (null !== (sD = (0, SD.e)(kD, FD)) && void 0 !== sD ? sD : 0) - (null !== (UD = (0, SD.e)(JD, FD)) && void 0 !== UD ? UD : 0);
        return 0 !== xD ? xD : (0, nD.o)(JD, DD).localeCompare((0, nD.o)(kD, DD))
      }))), [FD, DD]);
      return (0, qD.jsxs)(qD.Fragment, {
        children: [(0, qD.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, qD.jsx)("h1", {
            className: "StudioPageTitle",
            children: DD("studio:firstPartyGames")
          })
        }), (0, qD.jsx)(yD.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: DD("general:game")
          }, {
            key: "ccu",
            header: DD("studio:metricCcu")
          }],
          rows: sD,
          getRowKey: DD => DD,
          renderRow: kD => {
            var sD;
            return (0, qD.jsxs)("tr", {
              onClick: () => {
                JD((0, nD.s)((0, dD.e)(kD, !0)))
              },
              children: [(0, qD.jsx)("td", {
                children: (0, qD.jsx)(fD.h, {
                  thumbnail: (0, qD.jsx)(fD.e, {
                    game: kD
                  }),
                  name: (0, nD.o)(kD, DD)
                })
              }), (0, qD.jsx)("td", {
                children: (0, uD.N)(null !== (sD = (0, SD.e)(kD, FD)) && void 0 !== sD ? sD : 0)
              })]
            })
          }
        })]
      })
    }

    function cD() {
      const {
        t: DD
      } = (0, pD.I)(), JD = (0, rD.useNavigatePreserveSearch)(), {
        userContext: FD,
        isUserContextUpdating: sD
      } = (0, zD.b)(), {
        isCreating: LD,
        create: SD
      } = (0, GD.l)(), [cD, CD] = (0, kD.useState)(null), [ZD, VD] = (0, kD.useState)(null), [bD, TD] = (0, kD.useState)(!1);
      (0, kD.useEffect)((() => {
        sD || (TD(!1), jD.b.getPublishedGamePreviews(FD, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((DD => {
          CD({
            ...DD,
            results: (0, xD.ab)(DD.results)
          })
        })).catch((DD => {
          console.error("Failed to get owned published games", DD), TD(!0)
        })), jD.b.getOwnedUnpublishedGames(FD).then((DD => {
          VD(DD)
        })).catch((DD => {
          console.error("Failed to get owned unpublished games", DD), TD(!0)
        })))
      }), [sD, FD]);
      const iD = null !== cD && null !== ZD ? [...cD.results, ...ZD] : [],
        mD = !bD && (null === cD || null === ZD),
        KD = !mD && !bD && 0 === iD.length,
        ED = !sD && FD.playerHasRank("developer");
      return (0, qD.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, qD.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, qD.jsx)("h1", {
            className: "StudioPageTitle",
            children: DD("studio:myGames")
          }), (0, qD.jsxs)(eD.q, {
            onClick: SD,
            loading: LD,
            children: [(0, qD.jsx)(BD.e, {
              name: "plus"
            }), " ", DD("homePage:createCustomGame")]
          })]
        }), mD && (0, qD.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, qD.jsx)(hD.c, {})
        }), bD && (0, qD.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: DD("studio:failedToLoadGames")
        }), KD && (0, qD.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: DD("studio:noGamesYet")
        }), !mD && !bD && !KD && (0, qD.jsx)(yD.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: DD("general:game")
          }, {
            key: "status",
            header: DD("general:status")
          }, {
            key: "ccu",
            header: DD("studio:metricCcu")
          }, {
            key: "favourites",
            header: DD("general:favourites")
          }],
          rows: iD,
          getRowKey: DD => DD.schematicId,
          renderRow: FD => {
            const kD = function(DD) {
              return (0, nD.f)(DD.gamePublished, "takenDown" in DD && DD.takenDown)
            }(FD);
            return (0, qD.jsxs)("tr", {
              onClick: () => {
                var DD;
                DD = FD.schematicId, JD((0, nD.s)((0, dD.b)(DD)))
              },
              children: [(0, qD.jsx)("td", {
                children: (0, qD.jsx)(fD.h, {
                  thumbnail: (0, qD.jsx)(tD.b, {
                    game: FD
                  }),
                  name: FD.name
                })
              }), (0, qD.jsx)("td", {
                children: (0, qD.jsx)("span", {
                  className: UD()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === kD,
                    StudioGameListStatusChipTakenDown: "takenDown" === kD
                  }),
                  children: (0, nD.e)(DD, kD)
                })
              }), (0, qD.jsx)("td", {
                children: (0, uD.N)(FD.ccu)
              }), (0, qD.jsx)("td", {
                children: (0, uD.N)(FD.favourites)
              })]
            })
          }
        }), ED && (0, qD.jsx)(ID, {})]
      })
    }
  },
  7665: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      h: () => UD
    });
    var kD = FD(1968),
      sD = FD(1349);

    function UD(DD) {
      let {
        thumbnail: JD,
        name: FD
      } = DD;
      return (0, sD.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, sD.jsx)("div", {
          className: "StudioTableThumbnail",
          children: JD
        }), (0, sD.jsx)("span", {
          className: "StudioTableGameName",
          children: FD
        })]
      })
    }

    function xD(DD) {
      let {
        game: JD
      } = DD;
      return (0, sD.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, kD.n)(JD),
        alt: ""
      })
    }
  },
  7663: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1349);

    function dD(DD) {
      let {
        columns: JD,
        rows: FD,
        getRowKey: sD,
        renderRow: dD,
        className: uD
      } = DD;
      return (0, xD.jsxs)("table", {
        className: UD()("Table", uD),
        children: [(0, xD.jsx)("thead", {
          children: (0, xD.jsx)("tr", {
            children: JD.map((DD => (0, xD.jsx)("th", {
              children: DD.header
            }, DD.key)))
          })
        }), (0, xD.jsx)("tbody", {
          children: FD.map(((DD, JD) => (0, xD.jsx)(kD.Fragment, {
            children: dD(DD, JD)
          }, sD(DD))))
        })]
      })
    }
  },
  7651: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);