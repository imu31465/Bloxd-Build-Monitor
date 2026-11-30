export const id = 117;
export const ids = [117];
export const modules = {
  6051: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => hC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(1581),
      AC = lC(1572),
      KC = lC(5039),
      LC = lC(157),
      vC = lC(5103),
      bC = lC(5075),
      cC = lC(1431);

    function hC(CC) {
      let {
        game: DC
      } = CC;
      const lC = (0, LC.is99NightsCrazyGamesBundle)() ? "large" : "small",
        oC = (0, vC.h)(DC, lC),
        hC = (0, KC.h)(oC),
        kC = void 0 !== hC.blurhash;
      return (0, cC.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hC.isLoading && !kC && (0, cC.jsx)(AC.e, {
          loaderType: "Secondary"
        }), !hC.failed && (null !== hC.src || kC) && (0, cC.jsx)("div", {
          className: aC()("SchematicImage", bC.j, {
            SchematicImageFadeIn: hC.fadeIn && !kC
          }),
          style: (0, bC.i)(hC),
          children: (0, cC.jsx)(bC.e, {
            image: hC
          })
        }), hC.failed && (0, cC.jsx)("div", {
          className: "SchematicImageError",
          children: (0, cC.jsx)(PC.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6035: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => jC
    });
    lC(6044);
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(368),
      KC = lC(1194),
      LC = lC(1355),
      vC = lC(1312),
      bC = lC(1228),
      cC = lC(1750),
      hC = lC(6051),
      kC = lC(1700),
      QC = lC(6056),
      rC = lC(1572),
      yC = lC(1763),
      iC = lC(5677),
      XC = lC(1581),
      RC = lC(1177),
      EC = lC(3720),
      xC = lC(6060),
      nC = lC(1790),
      wC = lC(1431);

    function uC() {
      const {
        t: CC
      } = (0, vC.E)(), DC = (0, yC.useNavigatePreserveSearch)(), lC = (0, EC.p)(), aC = (0, oC.useMemo)((() => [...RC.b].sort(((DC, oC) => {
        var aC, PC;
        const AC = (null !== (aC = (0, EC.e)(oC, lC)) && void 0 !== aC ? aC : 0) - (null !== (PC = (0, EC.e)(DC, lC)) && void 0 !== PC ? PC : 0);
        return 0 !== AC ? AC : (0, nC.p)(DC, CC).localeCompare((0, nC.p)(oC, CC))
      }))), [lC, CC]);
      return (0, wC.jsxs)(wC.Fragment, {
        children: [(0, wC.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, wC.jsx)("h1", {
            className: "StudioPageTitle",
            children: CC("studio:firstPartyGames")
          })
        }), (0, wC.jsx)(QC.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: CC("general:game")
          }, {
            key: "ccu",
            header: CC("studio:metricCcu")
          }],
          rows: aC,
          getRowKey: CC => CC,
          renderRow: oC => {
            var aC;
            return (0, wC.jsxs)("tr", {
              onClick: () => {
                DC((0, nC.r)((0, KC.f)(oC, !0)))
              },
              children: [(0, wC.jsx)("td", {
                children: (0, wC.jsx)(xC.f, {
                  thumbnail: (0, wC.jsx)(xC.b, {
                    game: oC
                  }),
                  name: (0, nC.p)(oC, CC)
                })
              }), (0, wC.jsx)("td", {
                children: (0, LC.I)(null !== (aC = (0, EC.e)(oC, lC)) && void 0 !== aC ? aC : 0)
              })]
            })
          }
        })]
      })
    }

    function jC() {
      const {
        t: CC
      } = (0, vC.E)(), DC = (0, yC.useNavigatePreserveSearch)(), {
        userContext: lC,
        isUserContextUpdating: aC
      } = (0, bC.b)(), {
        isCreating: RC,
        create: EC
      } = (0, iC.h)(), [jC, SC] = (0, oC.useState)(null), [BC, sC] = (0, oC.useState)(null), [ZC, UC] = (0, oC.useState)(!1);
      (0, oC.useEffect)((() => {
        aC || (UC(!1), cC.e.getPublishedGamePreviews(lC, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((CC => {
          SC({
            ...CC,
            results: (0, AC.cb)(CC.results)
          })
        })).catch((CC => {
          console.error("Failed to get owned published games", CC), UC(!0)
        })), cC.e.getOwnedUnpublishedGames(lC).then((CC => {
          sC(CC)
        })).catch((CC => {
          console.error("Failed to get owned unpublished games", CC), UC(!0)
        })))
      }), [aC, lC]);
      const TC = null !== jC && null !== BC ? [...jC.results, ...BC] : [],
        dC = !ZC && (null === jC || null === BC),
        MC = !dC && !ZC && 0 === TC.length,
        IC = !aC && lC.playerHasRank("developer");
      return (0, wC.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, wC.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, wC.jsx)("h1", {
            className: "StudioPageTitle",
            children: CC("studio:myGames")
          }), (0, wC.jsxs)(kC.k, {
            onClick: EC,
            loading: RC,
            children: [(0, wC.jsx)(XC.b, {
              name: "plus"
            }), " ", CC("homePage:createCustomGame")]
          })]
        }), dC && (0, wC.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, wC.jsx)(rC.e, {})
        }), ZC && (0, wC.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: CC("studio:failedToLoadGames")
        }), MC && (0, wC.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: CC("studio:noGamesYet")
        }), !dC && !ZC && !MC && (0, wC.jsx)(QC.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: CC("general:game")
          }, {
            key: "status",
            header: CC("general:status")
          }, {
            key: "ccu",
            header: CC("studio:metricCcu")
          }, {
            key: "favourites",
            header: CC("general:favourites")
          }],
          rows: TC,
          getRowKey: CC => CC.schematicId,
          renderRow: lC => {
            const oC = function(CC) {
              return (0, nC.f)(CC.gamePublished, "takenDown" in CC && CC.takenDown)
            }(lC);
            return (0, wC.jsxs)("tr", {
              onClick: () => {
                var CC;
                CC = lC.schematicId, DC((0, nC.r)((0, KC.d)(CC)))
              },
              children: [(0, wC.jsx)("td", {
                children: (0, wC.jsx)(xC.f, {
                  thumbnail: (0, wC.jsx)(hC.d, {
                    game: lC
                  }),
                  name: lC.name
                })
              }), (0, wC.jsx)("td", {
                children: (0, wC.jsx)("span", {
                  className: PC()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === oC,
                    StudioGameListStatusChipTakenDown: "takenDown" === oC
                  }),
                  children: (0, nC.e)(CC, oC)
                })
              }), (0, wC.jsx)("td", {
                children: (0, LC.I)(lC.ccu)
              }), (0, wC.jsx)("td", {
                children: (0, LC.I)(lC.favourites)
              })]
            })
          }
        }), IC && (0, wC.jsx)(uC, {})]
      })
    }
  },
  6060: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC,
      f: () => PC
    });
    var oC = lC(1790),
      aC = lC(1431);

    function PC(CC) {
      let {
        thumbnail: DC,
        name: lC
      } = CC;
      return (0, aC.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, aC.jsx)("div", {
          className: "StudioTableThumbnail",
          children: DC
        }), (0, aC.jsx)("span", {
          className: "StudioTableGameName",
          children: lC
        })]
      })
    }

    function AC(CC) {
      let {
        game: DC
      } = CC;
      return (0, aC.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, oC.m)(DC),
        alt: ""
      })
    }
  },
  6056: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(1431);

    function KC(CC) {
      let {
        columns: DC,
        rows: lC,
        getRowKey: aC,
        renderRow: KC,
        className: LC
      } = CC;
      return (0, AC.jsxs)("table", {
        className: PC()("Table", LC),
        children: [(0, AC.jsx)("thead", {
          children: (0, AC.jsx)("tr", {
            children: DC.map((CC => (0, AC.jsx)("th", {
              children: CC.header
            }, CC.key)))
          })
        }), (0, AC.jsx)("tbody", {
          children: lC.map(((CC, DC) => (0, AC.jsx)(oC.Fragment, {
            children: KC(CC, DC)
          }, aC(CC))))
        })]
      })
    }
  },
  6044: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);