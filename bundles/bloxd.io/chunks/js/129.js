export const id = 129;
export const ids = [129];
export const modules = {
  7313: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1709),
      uN = eN(1811),
      KN = eN(4788),
      HN = eN(817),
      FN = eN(4752),
      fN = eN(6051),
      rN = eN(1521);

    function dN(NN) {
      let {
        game: nN
      } = NN;
      const eN = (0, HN.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tN = (0, FN.i)(nN, eN),
        dN = (0, KN.g)(tN),
        LN = void 0 !== dN.blurhash;
      return (0, rN.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [dN.isLoading && !LN && (0, rN.jsx)(uN.c, {
          loaderType: "Secondary"
        }), !dN.failed && (null !== dN.src || LN) && (0, rN.jsx)("div", {
          className: ON()("SchematicImage", fN.h, {
            SchematicImageFadeIn: dN.fadeIn && !LN
          }),
          style: (0, fN.f)(dN),
          children: (0, rN.jsx)(fN.b, {
            image: dN
          })
        }), dN.failed && (0, rN.jsx)("div", {
          className: "SchematicImageError",
          children: (0, rN.jsx)(VN.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7302: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => ZN
    });
    eN(7306);
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(435),
      KN = eN(1329),
      HN = eN(423),
      FN = eN(1441),
      fN = eN(1373),
      rN = eN(1862),
      dN = eN(7313),
      LN = eN(1797),
      BN = eN(7320),
      jN = eN(1811),
      TN = eN(1875),
      hN = eN(2835),
      RN = eN(1709),
      XN = eN(1320),
      YN = eN(4208),
      gN = eN(7326),
      JN = eN(1903),
      iN = eN(1521);

    function wN() {
      const {
        t: NN
      } = (0, FN.D)(), nN = (0, TN.useNavigatePreserveSearch)(), eN = (0, YN.o)(), ON = (0, tN.useMemo)((() => [...XN.c].sort(((nN, tN) => {
        var ON, VN;
        const uN = (null !== (ON = (0, YN.e)(tN, eN)) && void 0 !== ON ? ON : 0) - (null !== (VN = (0, YN.e)(nN, eN)) && void 0 !== VN ? VN : 0);
        return 0 !== uN ? uN : (0, JN.q)(nN, NN).localeCompare((0, JN.q)(tN, NN))
      }))), [eN, NN]);
      return (0, iN.jsxs)(iN.Fragment, {
        children: [(0, iN.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, iN.jsx)("h1", {
            className: "StudioPageTitle",
            children: NN("studio:firstPartyGames")
          })
        }), (0, iN.jsx)(BN.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: NN("general:game")
          }, {
            key: "ccu",
            header: NN("studio:metricCcu")
          }],
          rows: ON,
          getRowKey: NN => NN,
          renderRow: tN => {
            var ON;
            return (0, iN.jsxs)("tr", {
              onClick: () => {
                nN((0, JN.t)((0, KN.g)(tN, !0)))
              },
              children: [(0, iN.jsx)("td", {
                children: (0, iN.jsx)(gN.g, {
                  thumbnail: (0, iN.jsx)(gN.d, {
                    game: tN
                  }),
                  name: (0, JN.q)(tN, NN)
                })
              }), (0, iN.jsx)("td", {
                children: (0, HN.I)(null !== (ON = (0, YN.e)(tN, eN)) && void 0 !== ON ? ON : 0)
              })]
            })
          }
        })]
      })
    }

    function ZN() {
      const {
        t: NN
      } = (0, FN.D)(), nN = (0, TN.useNavigatePreserveSearch)(), {
        userContext: eN,
        isUserContextUpdating: ON
      } = (0, fN.b)(), {
        isCreating: XN,
        create: YN
      } = (0, hN.k)(), [ZN, bN] = (0, tN.useState)(null), [GN, sN] = (0, tN.useState)(null), [cN, oN] = (0, tN.useState)(!1);
      (0, tN.useEffect)((() => {
        ON || (oN(!1), rN.d.getPublishedGamePreviews(eN, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((NN => {
          bN({
            ...NN,
            results: (0, uN.eb)(NN.results)
          })
        })).catch((NN => {
          console.error("Failed to get owned published games", NN), oN(!0)
        })), rN.d.getOwnedUnpublishedGames(eN).then((NN => {
          sN(NN)
        })).catch((NN => {
          console.error("Failed to get owned unpublished games", NN), oN(!0)
        })))
      }), [ON, eN]);
      const yN = null !== ZN && null !== GN ? [...ZN.results, ...GN] : [],
        CN = !cN && (null === ZN || null === GN),
        MN = !CN && !cN && 0 === yN.length,
        DN = !ON && eN.playerHasRank("developer");
      return (0, iN.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, iN.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, iN.jsx)("h1", {
            className: "StudioPageTitle",
            children: NN("studio:myGames")
          }), (0, iN.jsxs)(LN.m, {
            onClick: YN,
            loading: XN,
            children: [(0, iN.jsx)(RN.d, {
              name: "plus"
            }), " ", NN("homePage:createCustomGame")]
          })]
        }), CN && (0, iN.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, iN.jsx)(jN.c, {})
        }), cN && (0, iN.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: NN("studio:failedToLoadGames")
        }), MN && (0, iN.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: NN("studio:noGamesYet")
        }), !CN && !cN && !MN && (0, iN.jsx)(BN.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: NN("general:game")
          }, {
            key: "status",
            header: NN("general:status")
          }, {
            key: "ccu",
            header: NN("studio:metricCcu")
          }, {
            key: "favourites",
            header: NN("general:favourites")
          }],
          rows: yN,
          getRowKey: NN => NN.schematicId,
          renderRow: eN => {
            const tN = function(NN) {
              return (0, JN.e)(NN.gamePublished, "takenDown" in NN && NN.takenDown)
            }(eN);
            return (0, iN.jsxs)("tr", {
              onClick: () => {
                var NN;
                NN = eN.schematicId, nN((0, JN.t)((0, KN.c)(NN)))
              },
              children: [(0, iN.jsx)("td", {
                children: (0, iN.jsx)(gN.g, {
                  thumbnail: (0, iN.jsx)(dN.e, {
                    game: eN
                  }),
                  name: eN.name
                })
              }), (0, iN.jsx)("td", {
                children: (0, iN.jsx)("span", {
                  className: VN()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === tN,
                    StudioGameListStatusChipTakenDown: "takenDown" === tN
                  }),
                  children: (0, JN.b)(NN, tN)
                })
              }), (0, iN.jsx)("td", {
                children: (0, HN.I)(eN.ccu)
              }), (0, iN.jsx)("td", {
                children: (0, HN.I)(eN.favourites)
              })]
            })
          }
        }), DN && (0, iN.jsx)(wN, {})]
      })
    }
  },
  7326: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN,
      g: () => VN
    });
    var tN = eN(1903),
      ON = eN(1521);

    function VN(NN) {
      let {
        thumbnail: nN,
        name: eN
      } = NN;
      return (0, ON.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, ON.jsx)("div", {
          className: "StudioTableThumbnail",
          children: nN
        }), (0, ON.jsx)("span", {
          className: "StudioTableGameName",
          children: eN
        })]
      })
    }

    function uN(NN) {
      let {
        game: nN
      } = NN;
      return (0, ON.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, tN.p)(nN),
        alt: ""
      })
    }
  },
  7320: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(1521);

    function KN(NN) {
      let {
        columns: nN,
        rows: eN,
        getRowKey: ON,
        renderRow: KN,
        className: HN
      } = NN;
      return (0, uN.jsxs)("table", {
        className: VN()("Table", HN),
        children: [(0, uN.jsx)("thead", {
          children: (0, uN.jsx)("tr", {
            children: nN.map((NN => (0, uN.jsx)("th", {
              children: NN.header
            }, NN.key)))
          })
        }), (0, uN.jsx)("tbody", {
          children: eN.map(((NN, nN) => (0, uN.jsx)(tN.Fragment, {
            children: KN(NN, nN)
          }, ON(NN))))
        })]
      })
    }
  },
  7306: () => {}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);