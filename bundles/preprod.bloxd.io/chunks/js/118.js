export const id = 118;
export const ids = [118];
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
  7739: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => tC
    });
    lC(6044);
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(368),
      KC = lC(1194),
      LC = lC(1355),
      vC = lC(1177),
      bC = lC(1312),
      cC = lC(1750),
      hC = lC(5108),
      kC = lC(1228),
      QC = lC(6051),
      rC = lC(3877),
      yC = lC(1700),
      iC = lC(5622),
      XC = lC(6056),
      RC = lC(1572),
      EC = lC(1763),
      xC = lC(5614),
      nC = lC(3720),
      wC = lC(6060),
      uC = lC(7612),
      jC = lC(1790),
      SC = lC(1431);
    const BC = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      sC = 25,
      ZC = "scope",
      UC = "category",
      TC = "customGames";
    const dC = 7,
      MC = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function IC(CC) {
      let {
        position: DC
      } = CC;
      const lC = uC.e[DC];
      return (0, SC.jsxs)("td", {
        className: PC()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== lC,
          [`StudioLeaderboardTopPosition${DC}`]: void 0 !== lC
        }),
        children: [void 0 !== lC && (0, SC.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: lC,
          alt: ""
        }), DC]
      })
    }

    function eC(CC) {
      let {
        discoverability: DC
      } = CC;
      const {
        playsPerDay: lC,
        avgPlaytimeMinutes: aC,
        retention: PC
      } = null === DC ? MC : (0, hC.m)(DC);
      return (0, SC.jsxs)(oC.Fragment, {
        children: [(0, SC.jsx)("td", {
          children: null !== lC ? (0, hC.e)(lC) : "-"
        }), (0, SC.jsx)("td", {
          children: null !== aC ? (0, hC.f)(aC) : "-"
        }), (0, SC.jsx)("td", {
          children: null !== PC ? (0, hC.i)(PC) : "-"
        })]
      })
    }

    function qC(CC) {
      let {
        discoverability: DC
      } = CC;
      return (0, SC.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === DC || void 0 === DC ? void 0 : DC.engagementScore) ? (0, LC.I)(Math.round(DC.engagementScore)) : "-"
      })
    }

    function tC() {
      var CC, DC;
      const {
        t: lC
      } = (0, bC.E)(), aC = (0, EC.useNavigatePreserveSearch)(), {
        userContext: PC,
        isUserContextUpdating: uC
      } = (0, kC.b)(), MC = (0, nC.p)(), [tC, FC] = (0, xC.m)(), JC = (OC = tC.get(ZC), BC.some((CC => CC.scope === OC)) ? OC : TC);
      var OC;
      const VC = function(CC) {
          return AC.W.includes(CC) ? CC : null
        }(tC.get(UC)),
        HC = (0, xC.e)(tC.get(xC.c)),
        [WC, mC] = (0, oC.useState)(null),
        [fC, GC] = (0, oC.useState)(!1);

      function gC(CC) {
        FC((DC => {
          (0, xC.h)(DC, ZC, CC.scope === TC ? null : CC.scope), (0, xC.h)(DC, UC, CC.category), (0, xC.l)(DC, CC.page)
        }))
      }
      const zC = !uC && PC.playerHasRank("developer"),
        YC = zC && "allGames" === JC,
        NC = zC && "dormantGames" === JC;
      (0, oC.useEffect)((() => {
        if (uC) return;
        let CC = !1;
        return mC(null), GC(!1), cC.e.getPublishedGamePreviews(PC, {
          searchQuery: null,
          pageNumber: HC,
          pageSize: sC,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== VC ? [VC] : [],
          upAndComing: !1,
          dormantGames: NC,
          sortByEngagementScore: !0,
          firstPartyGameNames: YC ? vC.b : void 0,
          includeOwners: !0
        }).then((DC => {
          CC || mC(DC)
        })).catch((DC => {
          console.error("Failed to load the studio leaderboard", DC), CC || GC(!0)
        })), () => {
          CC = !0
        }
      }), [uC, YC, NC, VC, HC, PC]);
      const pC = null !== (CC = null === WC || void 0 === WC ? void 0 : WC.results) && void 0 !== CC ? CC : null,
        CD = function(CC, DC, lC) {
          const [aC, PC] = (0, oC.useState)({}), AC = lC ? (null !== CC && void 0 !== CC ? CC : []).flatMap((CC => "firstPartyGame" === CC.type ? [(0, KC.f)(CC.gameNameWithVariation, !0)] : [])).join(",") : "", LC = (0, oC.useMemo)((() => "" === AC ? [] : AC.split(",")), [AC]);
          return (0, oC.useEffect)((() => {
            if (0 === LC.length) return void PC({});
            let CC = !1;
            return cC.e.getGamesByAnalyticsIds(DC, LC).then((DC => {
              CC || PC(DC)
            })).catch((CC => {
              console.error("Failed to load first party discoverability for the studio leaderboard", CC)
            })), () => {
              CC = !0
            }
          }), [LC, DC]), aC
        }(pC, PC, zC),
        DD = null !== pC ? function(CC, DC, lC, oC, aC) {
          return CC.map(((CC, PC) => {
            var AC;
            const LC = oC + PC + 1;
            if ("customGame" === CC.type) {
              const DC = CC.preview;
              return {
                key: DC.schematicId,
                position: LC,
                thumbnail: (0, SC.jsx)(QC.d, {
                  game: DC
                }),
                name: DC.name,
                owner: CC.owner,
                category: DC.gameCategory,
                ccu: DC.ccu,
                favourites: DC.favourites,
                discoverability: (0, hC.n)(DC) ? DC : null,
                url: (0, jC.r)((0, KC.d)(DC.schematicId))
              }
            }
            const vC = CC.gameNameWithVariation,
              bC = (0, KC.f)(vC, !0);
            return {
              key: vC,
              position: LC,
              thumbnail: (0, SC.jsx)(wC.b, {
                game: vC
              }),
              name: (0, jC.p)(vC, aC),
              owner: null,
              category: (0, jC.g)(vC),
              ccu: (0, nC.e)(vC, DC),
              favourites: null,
              discoverability: null !== (AC = lC[bC]) && void 0 !== AC ? AC : null,
              url: (0, jC.r)(bC)
            }
          }))
        }(pC, MC, CD, (HC - 1) * sC, lC) : [],
        lD = !fC && null === WC,
        oD = !lD && !fC && 0 === DD.length,
        aD = null !== (DC = null === WC || void 0 === WC ? void 0 : WC.totalPages) && void 0 !== DC ? DC : 1;
      return (0, SC.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, SC.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, SC.jsx)("h1", {
            className: "StudioPageTitle",
            children: lC("studio:leaderboard")
          })
        }), (0, SC.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!NC && (0, SC.jsx)("div", {
            children: lC("studio:leaderboardBanner")
          }), NC && (0, SC.jsx)("div", {
            children: lC("studio:leaderboardDormantBanner")
          }), (0, SC.jsx)("div", {
            children: lC("studio:leaderboardMetricsBanner", {
              days: dC
            })
          })]
        }), zC && (0, SC.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: BC.map((CC => (0, SC.jsx)(yC.P, {
            active: JC === CC.scope,
            onClick: () => {
              gC({
                scope: CC.scope,
                category: VC,
                page: 1
              })
            },
            children: lC(CC.title)
          }, CC.scope)))
        }), (0, SC.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, SC.jsx)(yC.P, {
            active: null === VC,
            onClick: () => {
              gC({
                scope: JC,
                category: null,
                page: 1
              })
            },
            children: lC("studio:leaderboardAllCategories")
          }), AC.W.map((CC => (0, SC.jsx)(yC.P, {
            active: VC === CC,
            onClick: () => {
              gC({
                scope: JC,
                category: CC,
                page: 1
              })
            },
            children: (0, AC.kb)(CC)
          }, CC)))]
        }), lD && (0, SC.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, SC.jsx)(RC.e, {})
        }), fC && (0, SC.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: lC("studio:failedToLoadLeaderboard")
        }), oD && (0, SC.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: lC("studio:leaderboardEmpty")
        }), !lD && !fC && !oD && (0, SC.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, SC.jsx)(XC.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: lC("general:game")
            }, {
              key: "owner",
              header: lC("general:owner")
            }, ...null === VC ? [{
              key: "category",
              header: lC("general:category")
            }] : [], ...zC ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: lC("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: lC("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: lC("studio:leaderboardSessionsPerPlayer")
            }, ...NC ? [] : [{
              key: "ccu",
              header: lC("studio:metricCcu")
            }], {
              key: "favourites",
              header: lC("general:favourites")
            }],
            rows: DD,
            getRowKey: CC => CC.key,
            renderRow: CC => (0, SC.jsxs)("tr", {
              onClick: () => {
                aC(CC.url)
              },
              children: [(0, SC.jsx)(IC, {
                position: CC.position
              }), (0, SC.jsx)("td", {
                children: (0, SC.jsx)(wC.f, {
                  thumbnail: CC.thumbnail,
                  name: CC.name
                })
              }), (0, SC.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === CC.owner && "-", null !== CC.owner && (0, SC.jsx)(rC.g, {
                  playerSocialPreview: CC.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === VC && (0, SC.jsx)("td", {
                children: (0, AC.kb)(CC.category)
              }), zC && (0, SC.jsx)(qC, {
                discoverability: CC.discoverability
              }), (0, SC.jsx)(eC, {
                discoverability: CC.discoverability
              }), !NC && (0, SC.jsx)("td", {
                children: null !== CC.ccu ? (0, LC.I)(CC.ccu) : "-"
              }), (0, SC.jsx)("td", {
                children: null !== CC.favourites ? (0, LC.I)(CC.favourites) : "-"
              })]
            })
          })
        }), !fC && (0, SC.jsx)(iC.b, {
          className: "AnimFadeIn",
          page: HC,
          totalPages: aD,
          onSetPage: CC => {
            gC({
              scope: JC,
              category: VC,
              page: CC
            })
          }
        })]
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
  7612: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC
    });
    const oC = {
      1: lC(7621),
      2: lC(7627),
      3: lC(7633)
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
  6044: () => {},
  7621: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  7627: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  7633: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);