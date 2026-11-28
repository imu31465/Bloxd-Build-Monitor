export const id = 116;
export const ids = [116];
export const modules = {
  5787: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => SJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(1409),
      WJ = cJ(1400),
      PJ = cJ(4847),
      xJ = cJ(119),
      FJ = cJ(4875),
      iJ = cJ(4869),
      hJ = cJ(1317);

    function SJ(JJ) {
      let {
        game: ZJ
      } = JJ;
      const cJ = (0, xJ.is99NightsCrazyGamesBundle)() ? "large" : "small",
        eJ = (0, FJ.c)(ZJ, cJ),
        SJ = (0, PJ.d)(eJ),
        RJ = void 0 !== SJ.blurhash;
      return (0, hJ.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [SJ.isLoading && !RJ && (0, hJ.jsx)(WJ.d, {
          loaderType: "Secondary"
        }), !SJ.failed && (null !== SJ.src || RJ) && (0, hJ.jsx)("div", {
          className: sJ()("SchematicImage", iJ.d, {
            SchematicImageFadeIn: SJ.fadeIn && !RJ
          }),
          style: (0, iJ.c)(SJ),
          children: (0, hJ.jsx)(iJ.b, {
            image: SJ
          })
        }), SJ.failed && (0, hJ.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hJ.jsx)(nJ.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  5774: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => EJ
    });
    cJ(5782);
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(365),
      PJ = cJ(1091),
      xJ = cJ(1247),
      FJ = cJ(1201),
      iJ = cJ(1138),
      hJ = cJ(1591),
      SJ = cJ(5787),
      RJ = cJ(1536),
      CJ = cJ(5791),
      tJ = cJ(1400),
      gJ = cJ(1610),
      pJ = cJ(5445),
      qJ = cJ(1409),
      jJ = cJ(1078),
      IJ = cJ(3637),
      wJ = cJ(5796),
      LJ = cJ(1637),
      AJ = cJ(1317);

    function bJ() {
      const {
        t: JJ
      } = (0, FJ.y)(), ZJ = (0, gJ.useNavigatePreserveSearch)(), cJ = (0, IJ.p)(), sJ = (0, eJ.useMemo)((() => [...jJ.d].sort(((ZJ, eJ) => {
        var sJ, nJ;
        const WJ = (null !== (sJ = (0, IJ.d)(eJ, cJ)) && void 0 !== sJ ? sJ : 0) - (null !== (nJ = (0, IJ.d)(ZJ, cJ)) && void 0 !== nJ ? nJ : 0);
        return 0 !== WJ ? WJ : (0, LJ.n)(ZJ, JJ).localeCompare((0, LJ.n)(eJ, JJ))
      }))), [cJ, JJ]);
      return (0, AJ.jsxs)(AJ.Fragment, {
        children: [(0, AJ.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, AJ.jsx)("h1", {
            className: "StudioPageTitle",
            children: JJ("studio:firstPartyGames")
          })
        }), (0, AJ.jsx)(CJ.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: JJ("general:game")
          }, {
            key: "ccu",
            header: JJ("studio:metricCcu")
          }],
          rows: sJ,
          getRowKey: JJ => JJ,
          renderRow: eJ => {
            var sJ;
            return (0, AJ.jsxs)("tr", {
              onClick: () => {
                ZJ((0, LJ.q)((0, PJ.g)(eJ, !0)))
              },
              children: [(0, AJ.jsx)("td", {
                children: (0, AJ.jsx)(wJ.d, {
                  thumbnail: (0, AJ.jsx)(wJ.c, {
                    game: eJ
                  }),
                  name: (0, LJ.n)(eJ, JJ)
                })
              }), (0, AJ.jsx)("td", {
                children: (0, xJ.N)(null !== (sJ = (0, IJ.d)(eJ, cJ)) && void 0 !== sJ ? sJ : 0)
              })]
            })
          }
        })]
      })
    }

    function EJ() {
      const {
        t: JJ
      } = (0, FJ.y)(), ZJ = (0, gJ.useNavigatePreserveSearch)(), {
        userContext: cJ,
        isUserContextUpdating: sJ
      } = (0, iJ.b)(), {
        isCreating: jJ,
        create: IJ
      } = (0, pJ.c)(), [EJ, HJ] = (0, eJ.useState)(null), [aJ, vJ] = (0, eJ.useState)(null), [zJ, QJ] = (0, eJ.useState)(!1);
      (0, eJ.useEffect)((() => {
        sJ || (QJ(!1), hJ.b.getPublishedGamePreviews(cJ, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((JJ => {
          HJ({
            ...JJ,
            results: (0, WJ.bb)(JJ.results)
          })
        })).catch((JJ => {
          console.error("Failed to get owned published games", JJ), QJ(!0)
        })), hJ.b.getOwnedUnpublishedGames(cJ).then((JJ => {
          vJ(JJ)
        })).catch((JJ => {
          console.error("Failed to get owned unpublished games", JJ), QJ(!0)
        })))
      }), [sJ, cJ]);
      const VJ = null !== EJ && null !== aJ ? [...EJ.results, ...aJ] : [],
        GJ = !zJ && (null === EJ || null === aJ),
        kJ = !GJ && !zJ && 0 === VJ.length,
        dJ = !sJ && cJ.playerHasRank("developer");
      return (0, AJ.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, AJ.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, AJ.jsx)("h1", {
            className: "StudioPageTitle",
            children: JJ("studio:myGames")
          }), (0, AJ.jsxs)(RJ.o, {
            onClick: IJ,
            loading: jJ,
            children: [(0, AJ.jsx)(qJ.e, {
              name: "plus"
            }), " ", JJ("homePage:createCustomGame")]
          })]
        }), GJ && (0, AJ.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, AJ.jsx)(tJ.d, {})
        }), zJ && (0, AJ.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: JJ("studio:failedToLoadGames")
        }), kJ && (0, AJ.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: JJ("studio:noGamesYet")
        }), !GJ && !zJ && !kJ && (0, AJ.jsx)(CJ.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: JJ("general:game")
          }, {
            key: "status",
            header: JJ("general:status")
          }, {
            key: "ccu",
            header: JJ("studio:metricCcu")
          }, {
            key: "favourites",
            header: JJ("general:favourites")
          }],
          rows: VJ,
          getRowKey: JJ => JJ.schematicId,
          renderRow: cJ => {
            const eJ = function(JJ) {
              return (0, LJ.d)(JJ.gamePublished, "takenDown" in JJ && JJ.takenDown)
            }(cJ);
            return (0, AJ.jsxs)("tr", {
              onClick: () => {
                var JJ;
                JJ = cJ.schematicId, ZJ((0, LJ.q)((0, PJ.d)(JJ)))
              },
              children: [(0, AJ.jsx)("td", {
                children: (0, AJ.jsx)(wJ.d, {
                  thumbnail: (0, AJ.jsx)(SJ.d, {
                    game: cJ
                  }),
                  name: cJ.name
                })
              }), (0, AJ.jsx)("td", {
                children: (0, AJ.jsx)("span", {
                  className: nJ()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === eJ,
                    StudioGameListStatusChipTakenDown: "takenDown" === eJ
                  }),
                  children: (0, LJ.b)(JJ, eJ)
                })
              }), (0, AJ.jsx)("td", {
                children: (0, xJ.N)(cJ.ccu)
              }), (0, AJ.jsx)("td", {
                children: (0, xJ.N)(cJ.favourites)
              })]
            })
          }
        }), dJ && (0, AJ.jsx)(bJ, {})]
      })
    }
  },
  5796: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      d: () => nJ
    });
    var eJ = cJ(1637),
      sJ = cJ(1317);

    function nJ(JJ) {
      let {
        thumbnail: ZJ,
        name: cJ
      } = JJ;
      return (0, sJ.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, sJ.jsx)("div", {
          className: "StudioTableThumbnail",
          children: ZJ
        }), (0, sJ.jsx)("span", {
          className: "StudioTableGameName",
          children: cJ
        })]
      })
    }

    function WJ(JJ) {
      let {
        game: ZJ
      } = JJ;
      return (0, sJ.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, eJ.k)(ZJ),
        alt: ""
      })
    }
  },
  5791: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(1317);

    function PJ(JJ) {
      let {
        columns: ZJ,
        rows: cJ,
        getRowKey: sJ,
        renderRow: PJ,
        className: xJ
      } = JJ;
      return (0, WJ.jsxs)("table", {
        className: nJ()("Table", xJ),
        children: [(0, WJ.jsx)("thead", {
          children: (0, WJ.jsx)("tr", {
            children: ZJ.map((JJ => (0, WJ.jsx)("th", {
              children: JJ.header
            }, JJ.key)))
          })
        }), (0, WJ.jsx)("tbody", {
          children: cJ.map(((JJ, ZJ) => (0, WJ.jsx)(eJ.Fragment, {
            children: PJ(JJ, ZJ)
          }, sJ(JJ))))
        })]
      })
    }
  },
  5782: () => {}
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);