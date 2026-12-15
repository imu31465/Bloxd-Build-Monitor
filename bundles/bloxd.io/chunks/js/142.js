export const id = 142;
export const ids = [142];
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
  9356: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => ND
    });
    FD(7651);
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(414),
      dD = FD(1299),
      uD = FD(409),
      pD = FD(1293),
      zD = FD(1447),
      jD = FD(1927),
      tD = FD(6332),
      eD = FD(1385),
      yD = FD(7660),
      hD = FD(4724),
      rD = FD(1862),
      GD = FD(6780),
      BD = FD(7663),
      LD = FD(1875),
      SD = FD(1942),
      fD = FD(6774),
      nD = FD(4349),
      qD = FD(7665),
      ID = FD(9175),
      cD = FD(1968),
      CD = FD(1349);
    const ZD = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      VD = 25,
      bD = "scope",
      TD = "category",
      iD = "customGames";
    const mD = 7,
      KD = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function ED(DD) {
      let {
        position: JD
      } = DD;
      const FD = ID.c[JD];
      return (0, CD.jsxs)("td", {
        className: UD()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== FD,
          [`StudioLeaderboardTopPosition${JD}`]: void 0 !== FD
        }),
        children: [void 0 !== FD && (0, CD.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: FD,
          alt: ""
        }), JD]
      })
    }

    function YD(DD) {
      let {
        discoverability: JD
      } = DD;
      const {
        playsPerDay: FD,
        avgPlaytimeMinutes: sD,
        retention: UD
      } = null === JD ? KD : (0, tD.l)(JD);
      return (0, CD.jsxs)(kD.Fragment, {
        children: [(0, CD.jsx)("td", {
          children: null !== FD ? (0, tD.e)(FD) : "-"
        }), (0, CD.jsx)("td", {
          children: null !== sD ? (0, tD.g)(sD) : "-"
        }), (0, CD.jsx)("td", {
          children: null !== UD ? (0, tD.i)(UD) : "-"
        })]
      })
    }

    function MD(DD) {
      let {
        discoverability: JD
      } = DD;
      return (0, CD.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === JD || void 0 === JD ? void 0 : JD.engagementScore) ? (0, uD.N)(Math.round(JD.engagementScore)) : "-"
      })
    }

    function ND() {
      var DD, JD;
      const {
        t: FD
      } = (0, zD.I)(), sD = (0, SD.useNavigatePreserveSearch)(), {
        userContext: UD,
        isUserContextUpdating: ID
      } = (0, eD.b)(), KD = (0, nD.q)(), [ND, aD] = (0, fD.n)(), RD = (HD = ND.get(bD), ZD.some((DD => DD.scope === HD)) ? HD : iD);
      var HD;
      const oD = function(DD) {
          return xD.V.includes(DD) ? DD : null
        }(ND.get(TD)),
        gD = (0, fD.g)(ND.get(fD.c)),
        [vD, PD] = (0, kD.useState)(null),
        [lD, OD] = (0, kD.useState)(!1);

      function QD(DD) {
        aD((JD => {
          (0, fD.j)(JD, bD, DD.scope === iD ? null : DD.scope), (0, fD.j)(JD, TD, DD.category), (0, fD.l)(JD, DD.page)
        }))
      }
      const XD = !ID && UD.playerHasRank("developer"),
        wD = XD && "allGames" === RD,
        WD = XD && "dormantGames" === RD;
      (0, kD.useEffect)((() => {
        if (ID) return;
        let DD = !1;
        return PD(null), OD(!1), jD.b.getPublishedGamePreviews(UD, {
          searchQuery: null,
          pageNumber: gD,
          pageSize: VD,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== oD ? [oD] : [],
          upAndComing: !1,
          dormantGames: WD,
          sortByEngagementScore: !0,
          firstPartyGameNames: wD ? pD.d : void 0,
          includeOwners: !0
        }).then((JD => {
          DD || PD(JD)
        })).catch((JD => {
          console.error("Failed to load the studio leaderboard", JD), DD || OD(!0)
        })), () => {
          DD = !0
        }
      }), [ID, wD, WD, oD, gD, UD]);
      const AD = null !== (DD = null === vD || void 0 === vD ? void 0 : vD.results) && void 0 !== DD ? DD : null,
        DJ = function(DD, JD, FD) {
          const [sD, UD] = (0, kD.useState)({}), xD = FD ? (null !== DD && void 0 !== DD ? DD : []).flatMap((DD => "firstPartyGame" === DD.type ? [(0, dD.e)(DD.gameNameWithVariation, !0)] : [])).join(",") : "", uD = (0, kD.useMemo)((() => "" === xD ? [] : xD.split(",")), [xD]);
          return (0, kD.useEffect)((() => {
            if (0 === uD.length) return void UD({});
            let DD = !1;
            return jD.b.getGamesByAnalyticsIds(JD, uD).then((JD => {
              DD || UD(JD)
            })).catch((DD => {
              console.error("Failed to load first party discoverability for the studio leaderboard", DD)
            })), () => {
              DD = !0
            }
          }), [uD, JD]), sD
        }(AD, UD, XD),
        JJ = null !== AD ? function(DD, JD, FD, kD, sD) {
          return DD.map(((DD, UD) => {
            var xD;
            const uD = kD + UD + 1;
            if ("customGame" === DD.type) {
              const JD = DD.preview;
              return {
                key: JD.schematicId,
                position: uD,
                thumbnail: (0, CD.jsx)(yD.b, {
                  game: JD
                }),
                name: JD.name,
                owner: DD.owner,
                category: JD.gameCategory,
                ccu: JD.ccu,
                favourites: JD.favourites,
                discoverability: (0, tD.n)(JD) ? JD : null,
                url: (0, cD.s)((0, dD.b)(JD.schematicId))
              }
            }
            const pD = DD.gameNameWithVariation,
              zD = (0, dD.e)(pD, !0);
            return {
              key: pD,
              position: uD,
              thumbnail: (0, CD.jsx)(qD.e, {
                game: pD
              }),
              name: (0, cD.o)(pD, sD),
              owner: null,
              category: (0, cD.h)(pD),
              ccu: (0, nD.e)(pD, JD),
              favourites: null,
              discoverability: null !== (xD = FD[zD]) && void 0 !== xD ? xD : null,
              url: (0, cD.s)(zD)
            }
          }))
        }(AD, KD, DJ, (gD - 1) * VD, FD) : [],
        FJ = !lD && null === vD,
        kJ = !FJ && !lD && 0 === JJ.length,
        sJ = null !== (JD = null === vD || void 0 === vD ? void 0 : vD.totalPages) && void 0 !== JD ? JD : 1;
      return (0, CD.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, CD.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, CD.jsx)("h1", {
            className: "StudioPageTitle",
            children: FD("studio:leaderboard")
          })
        }), (0, CD.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!WD && (0, CD.jsx)("div", {
            children: FD("studio:leaderboardBanner")
          }), WD && (0, CD.jsx)("div", {
            children: FD("studio:leaderboardDormantBanner")
          }), (0, CD.jsx)("div", {
            children: FD("studio:leaderboardMetricsBanner", {
              days: mD
            })
          })]
        }), XD && (0, CD.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: ZD.map((DD => (0, CD.jsx)(rD.X, {
            active: RD === DD.scope,
            onClick: () => {
              QD({
                scope: DD.scope,
                category: oD,
                page: 1
              })
            },
            children: FD(DD.title)
          }, DD.scope)))
        }), (0, CD.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, CD.jsx)(rD.X, {
            active: null === oD,
            onClick: () => {
              QD({
                scope: RD,
                category: null,
                page: 1
              })
            },
            children: FD("studio:leaderboardAllCategories")
          }), xD.V.map((DD => (0, CD.jsx)(rD.X, {
            active: oD === DD,
            onClick: () => {
              QD({
                scope: RD,
                category: DD,
                page: 1
              })
            },
            children: (0, xD.fb)(DD)
          }, DD)))]
        }), FJ && (0, CD.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, CD.jsx)(LD.c, {})
        }), lD && (0, CD.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: FD("studio:failedToLoadLeaderboard")
        }), kJ && (0, CD.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: FD("studio:leaderboardEmpty")
        }), !FJ && !lD && !kJ && (0, CD.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, CD.jsx)(BD.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: FD("general:game")
            }, {
              key: "owner",
              header: FD("general:owner")
            }, ...null === oD ? [{
              key: "category",
              header: FD("general:category")
            }] : [], ...XD ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: FD("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: FD("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: FD("studio:leaderboardSessionsPerPlayer")
            }, ...WD ? [] : [{
              key: "ccu",
              header: FD("studio:metricCcu")
            }], {
              key: "favourites",
              header: FD("general:favourites")
            }],
            rows: JJ,
            getRowKey: DD => DD.key,
            renderRow: DD => (0, CD.jsxs)("tr", {
              onClick: () => {
                sD(DD.url)
              },
              children: [(0, CD.jsx)(ED, {
                position: DD.position
              }), (0, CD.jsx)("td", {
                children: (0, CD.jsx)(qD.h, {
                  thumbnail: DD.thumbnail,
                  name: DD.name
                })
              }), (0, CD.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === DD.owner && "-", null !== DD.owner && (0, CD.jsx)(hD.d, {
                  playerSocialPreview: DD.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === oD && (0, CD.jsx)("td", {
                children: (0, xD.fb)(DD.category)
              }), XD && (0, CD.jsx)(MD, {
                discoverability: DD.discoverability
              }), (0, CD.jsx)(YD, {
                discoverability: DD.discoverability
              }), !WD && (0, CD.jsx)("td", {
                children: null !== DD.ccu ? (0, uD.N)(DD.ccu) : "-"
              }), (0, CD.jsx)("td", {
                children: null !== DD.favourites ? (0, uD.N)(DD.favourites) : "-"
              })]
            })
          })
        }), !lD && (0, CD.jsx)(GD.d, {
          className: "AnimFadeIn",
          page: gD,
          totalPages: sJ,
          onSetPage: DD => {
            QD({
              scope: RD,
              category: oD,
              page: DD
            })
          }
        })]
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
  9175: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD
    });
    const kD = {
      1: FD(9184),
      2: FD(9192),
      3: FD(9201)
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
  7651: () => {},
  9184: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9192: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9201: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);