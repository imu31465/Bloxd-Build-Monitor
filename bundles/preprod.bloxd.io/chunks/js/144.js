export const id = 144;
export const ids = [144];
export const modules = {
  7969: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1908),
      EI = iI(2021),
      gI = iI(5288),
      wI = iI(870),
      MI = iI(5222),
      uI = iI(6590),
      xI = iI(1453);

    function kI(II) {
      let {
        game: JI
      } = II;
      const iI = (0, wI.is99NightsCrazyGamesBundle)() ? "large" : "small",
        pI = (0, MI.e)(JI, iI),
        kI = (0, gI.c)(pI),
        eI = void 0 !== kI.blurhash;
      return (0, xI.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
          loaderType: "Secondary"
        }), !kI.failed && (null !== kI.src || eI) && (0, xI.jsx)("div", {
          className: rI()("SchematicImage", uI.g, {
            SchematicImageFadeIn: kI.fadeIn && !eI
          }),
          style: (0, uI.e)(kI),
          children: (0, xI.jsx)(uI.d, {
            image: kI
          })
        }), kI.failed && (0, xI.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xI.jsx)(mI.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7956: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => nI
    });
    iI(7961);
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(453),
      gI = iI(1395),
      wI = iI(441),
      MI = iI(1566),
      uI = iI(1481),
      xI = iI(2066),
      kI = iI(7969),
      eI = iI(2008),
      PI = iI(7976),
      DI = iI(2021),
      LI = iI(2083),
      XI = iI(3128),
      HI = iI(1908),
      qI = iI(1390),
      hI = iI(4601),
      ZI = iI(7982),
      KI = iI(2107),
      yI = iI(1453);

    function cI() {
      const {
        t: II
      } = (0, MI.D)(), JI = (0, LI.useNavigatePreserveSearch)(), iI = (0, hI.m)(), rI = (0, pI.useMemo)((() => [...qI.e].sort(((JI, pI) => {
        var rI, mI;
        const EI = (null !== (rI = (0, hI.d)(pI, iI)) && void 0 !== rI ? rI : 0) - (null !== (mI = (0, hI.d)(JI, iI)) && void 0 !== mI ? mI : 0);
        return 0 !== EI ? EI : (0, KI.q)(JI, II).localeCompare((0, KI.q)(pI, II))
      }))), [iI, II]);
      return (0, yI.jsxs)(yI.Fragment, {
        children: [(0, yI.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, yI.jsx)("h1", {
            className: "StudioPageTitle",
            children: II("studio:firstPartyGames")
          })
        }), (0, yI.jsx)(PI.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: II("general:game")
          }, {
            key: "ccu",
            header: II("studio:metricCcu")
          }],
          rows: rI,
          getRowKey: II => II,
          renderRow: pI => {
            var rI;
            return (0, yI.jsxs)("tr", {
              onClick: () => {
                JI((0, KI.t)((0, gI.g)(pI, !0)))
              },
              children: [(0, yI.jsx)("td", {
                children: (0, yI.jsx)(ZI.e, {
                  thumbnail: (0, yI.jsx)(ZI.c, {
                    game: pI
                  }),
                  name: (0, KI.q)(pI, II)
                })
              }), (0, yI.jsx)("td", {
                children: (0, wI.A)(null !== (rI = (0, hI.d)(pI, iI)) && void 0 !== rI ? rI : 0)
              })]
            })
          }
        })]
      })
    }

    function nI() {
      const {
        t: II
      } = (0, MI.D)(), JI = (0, LI.useNavigatePreserveSearch)(), {
        userContext: iI,
        isUserContextUpdating: rI
      } = (0, uI.b)(), {
        isCreating: qI,
        create: hI
      } = (0, XI.h)(), [nI, CI] = (0, pI.useState)(null), [FI, NI] = (0, pI.useState)(null), [AI, VI] = (0, pI.useState)(!1);
      (0, pI.useEffect)((() => {
        rI || (VI(!1), xI.e.getPublishedGamePreviews(iI, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((II => {
          CI({
            ...II,
            results: (0, EI.jb)(II.results)
          })
        })).catch((II => {
          console.error("Failed to get owned published games", II), VI(!0)
        })), xI.e.getOwnedUnpublishedGames(iI).then((II => {
          NI(II)
        })).catch((II => {
          console.error("Failed to get owned unpublished games", II), VI(!0)
        })))
      }), [rI, iI]);
      const bI = null !== nI && null !== FI ? [...nI.results, ...FI] : [],
        WI = !AI && (null === nI || null === FI),
        GI = !WI && !AI && 0 === bI.length,
        jI = !rI && iI.playerHasRank("developer");
      return (0, yI.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, yI.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, yI.jsx)("h1", {
            className: "StudioPageTitle",
            children: II("studio:myGames")
          }), (0, yI.jsxs)(eI.p, {
            onClick: hI,
            loading: qI,
            children: [(0, yI.jsx)(HI.d, {
              name: "plus"
            }), " ", II("homePage:createCustomGame")]
          })]
        }), WI && (0, yI.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, yI.jsx)(DI.d, {})
        }), AI && (0, yI.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: II("studio:failedToLoadGames")
        }), GI && (0, yI.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: II("studio:noGamesYet")
        }), !WI && !AI && !GI && (0, yI.jsx)(PI.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: II("general:game")
          }, {
            key: "status",
            header: II("general:status")
          }, {
            key: "ccu",
            header: II("studio:metricCcu")
          }, {
            key: "favourites",
            header: II("general:favourites")
          }],
          rows: bI,
          getRowKey: II => II.schematicId,
          renderRow: iI => {
            const pI = function(II) {
              return (0, KI.h)(II.gamePublished, "takenDown" in II && II.takenDown)
            }(iI);
            return (0, yI.jsxs)("tr", {
              onClick: () => {
                var II;
                II = iI.schematicId, JI((0, KI.t)((0, gI.d)(II)))
              },
              children: [(0, yI.jsx)("td", {
                children: (0, yI.jsx)(ZI.e, {
                  thumbnail: (0, yI.jsx)(kI.d, {
                    game: iI
                  }),
                  name: iI.name
                })
              }), (0, yI.jsx)("td", {
                children: (0, yI.jsx)("span", {
                  className: mI()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === pI,
                    StudioGameListStatusChipTakenDown: "takenDown" === pI
                  }),
                  children: (0, KI.e)(II, pI)
                })
              }), (0, yI.jsx)("td", {
                children: (0, wI.A)(iI.ccu)
              }), (0, yI.jsx)("td", {
                children: (0, wI.A)(iI.favourites)
              })]
            })
          }
        }), jI && (0, yI.jsx)(cI, {})]
      })
    }
  },
  7982: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      e: () => mI
    });
    var pI = iI(2107),
      rI = iI(1453);

    function mI(II) {
      let {
        thumbnail: JI,
        name: iI
      } = II;
      return (0, rI.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, rI.jsx)("div", {
          className: "StudioTableThumbnail",
          children: JI
        }), (0, rI.jsx)("span", {
          className: "StudioTableGameName",
          children: iI
        })]
      })
    }

    function EI(II) {
      let {
        game: JI
      } = II;
      return (0, rI.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, pI.p)(JI),
        alt: ""
      })
    }
  },
  7976: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1453);

    function gI(II) {
      let {
        columns: JI,
        rows: iI,
        getRowKey: rI,
        renderRow: gI,
        className: wI
      } = II;
      return (0, EI.jsxs)("table", {
        className: mI()("Table", wI),
        children: [(0, EI.jsx)("thead", {
          children: (0, EI.jsx)("tr", {
            children: JI.map((II => (0, EI.jsx)("th", {
              children: II.header
            }, II.key)))
          })
        }), (0, EI.jsx)("tbody", {
          children: iI.map(((II, JI) => (0, EI.jsx)(pI.Fragment, {
            children: gI(II, JI)
          }, rI(II))))
        })]
      })
    }
  },
  7961: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);