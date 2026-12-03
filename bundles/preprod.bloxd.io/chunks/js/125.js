export const id = 125;
export const ids = [125];
export const modules = {
  6546: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1747),
      eI = sI(1845),
      gI = sI(5471),
      MI = sI(157),
      OI = sI(4409),
      lI = sI(5499),
      AI = sI(1575);

    function cI(II) {
      let {
        game: RI
      } = II;
      const sI = (0, MI.is99NightsCrazyGamesBundle)() ? "large" : "small",
        WI = (0, OI.h)(RI, sI),
        cI = (0, gI.f)(WI),
        zI = void 0 !== cI.blurhash;
      return (0, AI.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [cI.isLoading && !zI && (0, AI.jsx)(eI.b, {
          loaderType: "Secondary"
        }), !cI.failed && (null !== cI.src || zI) && (0, AI.jsx)("div", {
          className: QI()("SchematicImage", lI.f, {
            SchematicImageFadeIn: cI.fadeIn && !zI
          }),
          style: (0, lI.e)(cI),
          children: (0, AI.jsx)(lI.d, {
            image: cI
          })
        }), cI.failed && (0, AI.jsx)("div", {
          className: "SchematicImageError",
          children: (0, AI.jsx)(TI.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6528: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => vI
    });
    sI(6537);
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(406),
      gI = sI(1339),
      MI = sI(1498),
      OI = sI(1468),
      lI = sI(1388),
      AI = sI(1895),
      cI = sI(6546),
      zI = sI(1829),
      JI = sI(6555),
      qI = sI(1845),
      XI = sI(1918),
      wI = sI(6135),
      EI = sI(1747),
      kI = sI(1323),
      bI = sI(4008),
      xI = sI(6564),
      SI = sI(1954),
      HI = sI(1575);

    function pI() {
      const {
        t: II
      } = (0, OI.H)(), RI = (0, XI.useNavigatePreserveSearch)(), sI = (0, bI.m)(), QI = (0, WI.useMemo)((() => [...kI.c].sort(((RI, WI) => {
        var QI, TI;
        const eI = (null !== (QI = (0, bI.e)(WI, sI)) && void 0 !== QI ? QI : 0) - (null !== (TI = (0, bI.e)(RI, sI)) && void 0 !== TI ? TI : 0);
        return 0 !== eI ? eI : (0, SI.s)(RI, II).localeCompare((0, SI.s)(WI, II))
      }))), [sI, II]);
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, HI.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, HI.jsx)("h1", {
            className: "StudioPageTitle",
            children: II("studio:firstPartyGames")
          })
        }), (0, HI.jsx)(JI.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: II("general:game")
          }, {
            key: "ccu",
            header: II("studio:metricCcu")
          }],
          rows: QI,
          getRowKey: II => II,
          renderRow: WI => {
            var QI;
            return (0, HI.jsxs)("tr", {
              onClick: () => {
                RI((0, SI.t)((0, gI.f)(WI, !0)))
              },
              children: [(0, HI.jsx)("td", {
                children: (0, HI.jsx)(xI.d, {
                  thumbnail: (0, HI.jsx)(xI.c, {
                    game: WI
                  }),
                  name: (0, SI.s)(WI, II)
                })
              }), (0, HI.jsx)("td", {
                children: (0, MI.Q)(null !== (QI = (0, bI.e)(WI, sI)) && void 0 !== QI ? QI : 0)
              })]
            })
          }
        })]
      })
    }

    function vI() {
      const {
        t: II
      } = (0, OI.H)(), RI = (0, XI.useNavigatePreserveSearch)(), {
        userContext: sI,
        isUserContextUpdating: QI
      } = (0, lI.b)(), {
        isCreating: kI,
        create: bI
      } = (0, wI.g)(), [vI, KI] = (0, WI.useState)(null), [rI, dI] = (0, WI.useState)(null), [jI, nI] = (0, WI.useState)(!1);
      (0, WI.useEffect)((() => {
        QI || (nI(!1), AI.c.getPublishedGamePreviews(sI, {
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
          KI({
            ...II,
            results: (0, eI.qb)(II.results)
          })
        })).catch((II => {
          console.error("Failed to get owned published games", II), nI(!0)
        })), AI.c.getOwnedUnpublishedGames(sI).then((II => {
          dI(II)
        })).catch((II => {
          console.error("Failed to get owned unpublished games", II), nI(!0)
        })))
      }), [QI, sI]);
      const ZI = null !== vI && null !== rI ? [...vI.results, ...rI] : [],
        LI = !jI && (null === vI || null === rI),
        CI = !LI && !jI && 0 === ZI.length,
        FI = !QI && sI.playerHasRank("developer");
      return (0, HI.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, HI.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, HI.jsx)("h1", {
            className: "StudioPageTitle",
            children: II("studio:myGames")
          }), (0, HI.jsxs)(zI.s, {
            onClick: bI,
            loading: kI,
            children: [(0, HI.jsx)(EI.b, {
              name: "plus"
            }), " ", II("homePage:createCustomGame")]
          })]
        }), LI && (0, HI.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, HI.jsx)(qI.b, {})
        }), jI && (0, HI.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: II("studio:failedToLoadGames")
        }), CI && (0, HI.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: II("studio:noGamesYet")
        }), !LI && !jI && !CI && (0, HI.jsx)(JI.b, {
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
          rows: ZI,
          getRowKey: II => II.schematicId,
          renderRow: sI => {
            const WI = function(II) {
              return (0, SI.f)(II.gamePublished, "takenDown" in II && II.takenDown)
            }(sI);
            return (0, HI.jsxs)("tr", {
              onClick: () => {
                var II;
                II = sI.schematicId, RI((0, SI.t)((0, gI.d)(II)))
              },
              children: [(0, HI.jsx)("td", {
                children: (0, HI.jsx)(xI.d, {
                  thumbnail: (0, HI.jsx)(cI.e, {
                    game: sI
                  }),
                  name: sI.name
                })
              }), (0, HI.jsx)("td", {
                children: (0, HI.jsx)("span", {
                  className: TI()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === WI,
                    StudioGameListStatusChipTakenDown: "takenDown" === WI
                  }),
                  children: (0, SI.c)(II, WI)
                })
              }), (0, HI.jsx)("td", {
                children: (0, MI.Q)(sI.ccu)
              }), (0, HI.jsx)("td", {
                children: (0, MI.Q)(sI.favourites)
              })]
            })
          }
        }), FI && (0, HI.jsx)(pI, {})]
      })
    }
  },
  6564: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      d: () => TI
    });
    var WI = sI(1954),
      QI = sI(1575);

    function TI(II) {
      let {
        thumbnail: RI,
        name: sI
      } = II;
      return (0, QI.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, QI.jsx)("div", {
          className: "StudioTableThumbnail",
          children: RI
        }), (0, QI.jsx)("span", {
          className: "StudioTableGameName",
          children: sI
        })]
      })
    }

    function eI(II) {
      let {
        game: RI
      } = II;
      return (0, QI.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, WI.p)(RI),
        alt: ""
      })
    }
  },
  6555: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(1575);

    function gI(II) {
      let {
        columns: RI,
        rows: sI,
        getRowKey: QI,
        renderRow: gI,
        className: MI
      } = II;
      return (0, eI.jsxs)("table", {
        className: TI()("Table", MI),
        children: [(0, eI.jsx)("thead", {
          children: (0, eI.jsx)("tr", {
            children: RI.map((II => (0, eI.jsx)("th", {
              children: II.header
            }, II.key)))
          })
        }), (0, eI.jsx)("tbody", {
          children: sI.map(((II, RI) => (0, eI.jsx)(WI.Fragment, {
            children: gI(II, RI)
          }, QI(II))))
        })]
      })
    }
  },
  6537: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);