export const id = 148;
export const ids = [148];
export const modules = {
  8109: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1899),
      pU = eU(1985),
      KU = eU(5281),
      TU = eU(858),
      wU = eU(5236),
      qU = eU(6697),
      uU = eU(1435);

    function AU(UU) {
      let {
        game: jU
      } = UU;
      const eU = (0, TU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        nU = (0, wU.e)(jU, eU),
        AU = (0, KU.i)(nU),
        lU = void 0 !== AU.blurhash;
      return (0, uU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [AU.isLoading && !lU && (0, uU.jsx)(pU.e, {
          loaderType: "Secondary"
        }), !AU.failed && (null !== AU.src || lU) && (0, uU.jsx)("div", {
          className: FU()("SchematicImage", qU.i, {
            SchematicImageFadeIn: AU.fadeIn && !lU
          }),
          style: (0, qU.f)(AU),
          children: (0, uU.jsx)(qU.c, {
            image: AU
          })
        }), AU.failed && (0, uU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, uU.jsx)(OU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9876: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => VU
    });
    eU(8101);
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(460),
      KU = eU(1383),
      TU = eU(448),
      wU = eU(1377),
      qU = eU(1527),
      uU = eU(2020),
      AU = eU(6715),
      lU = eU(1468),
      JU = eU(8109),
      WU = eU(5005),
      aU = eU(1979),
      zU = eU(7181),
      fU = eU(8114),
      tU = eU(1985),
      HU = eU(2037),
      DU = eU(7179),
      RU = eU(4557),
      LU = eU(8122),
      SU = eU(9713),
      cU = eU(2069),
      NU = eU(1435);
    const XU = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      oU = 25,
      EU = "scope",
      BU = "category",
      ZU = "customGames";
    const rU = 7,
      YU = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function IU(UU) {
      let {
        position: jU
      } = UU;
      const eU = SU.e[jU];
      return (0, NU.jsxs)("td", {
        className: OU()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== eU,
          [`StudioLeaderboardTopPosition${jU}`]: void 0 !== eU
        }),
        children: [void 0 !== eU && (0, NU.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: eU,
          alt: ""
        }), jU]
      })
    }

    function GU(UU) {
      let {
        discoverability: jU
      } = UU;
      const {
        playsPerDay: eU,
        avgPlaytimeMinutes: FU,
        retention: OU
      } = null === jU ? YU : (0, AU.h)(jU);
      return (0, NU.jsxs)(nU.Fragment, {
        children: [(0, NU.jsx)("td", {
          children: null !== eU ? (0, AU.b)(eU) : "-"
        }), (0, NU.jsx)("td", {
          children: null !== FU ? (0, AU.f)(FU) : "-"
        }), (0, NU.jsx)("td", {
          children: null !== OU ? (0, AU.g)(OU) : "-"
        })]
      })
    }

    function hU(UU) {
      let {
        discoverability: jU
      } = UU;
      return (0, NU.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === jU || void 0 === jU ? void 0 : jU.engagementScore) ? (0, TU.H)(Math.round(jU.engagementScore)) : "-"
      })
    }

    function VU() {
      var UU, jU;
      const {
        t: eU
      } = (0, qU.P)(), FU = (0, HU.useNavigatePreserveSearch)(), {
        userContext: OU,
        isUserContextUpdating: SU
      } = (0, lU.b)(), YU = (0, RU.i)(), [VU, yU] = (0, DU.r)(), iU = (gU = VU.get(EU), XU.some((UU => UU.scope === gU)) ? gU : ZU);
      var gU;
      const QU = function(UU) {
          return pU.db.includes(UU) ? UU : null
        }(VU.get(BU)),
        CU = (0, DU.f)(VU.get(DU.c)),
        [mU, kU] = (0, nU.useState)(null),
        [sU, bU] = (0, nU.useState)(!1);

      function MU(UU) {
        yU((jU => {
          (0, DU.j)(jU, EU, UU.scope === ZU ? null : UU.scope), (0, DU.j)(jU, BU, UU.category), (0, DU.n)(jU, UU.page)
        }))
      }
      const xU = !SU && OU.playerHasRank("developer"),
        vU = xU && "allGames" === iU,
        PU = xU && "dormantGames" === iU;
      (0, nU.useEffect)((() => {
        if (SU) return;
        let UU = !1;
        return kU(null), bU(!1), uU.e.getPublishedGamePreviews(OU, {
          searchQuery: null,
          pageNumber: CU,
          pageSize: oU,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== QU ? [QU] : [],
          upAndComing: !1,
          dormantGames: PU,
          sortByEngagementScore: !0,
          firstPartyGameNames: vU ? wU.c : void 0,
          includeOwners: !0
        }).then((jU => {
          UU || kU(jU)
        })).catch((jU => {
          console.error("Failed to load the studio leaderboard", jU), UU || bU(!0)
        })), () => {
          UU = !0
        }
      }), [SU, vU, PU, QU, CU, OU]);
      const dU = null !== (UU = null === mU || void 0 === mU ? void 0 : mU.results) && void 0 !== UU ? UU : null,
        Uj = function(UU, jU, eU) {
          const [FU, OU] = (0, nU.useState)({}), pU = eU ? (null !== UU && void 0 !== UU ? UU : []).flatMap((UU => "firstPartyGame" === UU.type ? [(0, KU.h)(UU.gameNameWithVariation, !0)] : [])).join(",") : "", TU = (0, nU.useMemo)((() => "" === pU ? [] : pU.split(",")), [pU]);
          return (0, nU.useEffect)((() => {
            if (0 === TU.length) return void OU({});
            let UU = !1;
            return uU.e.getGamesByAnalyticsIds(jU, TU).then((jU => {
              UU || OU(jU)
            })).catch((UU => {
              console.error("Failed to load first party discoverability for the studio leaderboard", UU)
            })), () => {
              UU = !0
            }
          }), [TU, jU]), FU
        }(dU, OU, xU),
        jj = null !== dU ? function(UU, jU, eU, nU, FU) {
          return UU.map(((UU, OU) => {
            var pU;
            const TU = nU + OU + 1;
            if ("customGame" === UU.type) {
              const jU = UU.preview;
              return {
                key: jU.schematicId,
                position: TU,
                thumbnail: (0, NU.jsx)(JU.d, {
                  game: jU
                }),
                name: jU.name,
                owner: UU.owner,
                category: jU.gameCategory,
                ccu: jU.ccu,
                favourites: jU.favourites,
                discoverability: (0, AU.k)(jU) ? jU : null,
                url: (0, cU.q)((0, KU.d)(jU.schematicId))
              }
            }
            const wU = UU.gameNameWithVariation,
              qU = (0, KU.h)(wU, !0);
            return {
              key: wU,
              position: TU,
              thumbnail: (0, NU.jsx)(LU.d, {
                game: wU
              }),
              name: (0, cU.o)(wU, FU),
              owner: null,
              category: (0, cU.h)(wU),
              ccu: (0, RU.b)(wU, jU),
              favourites: null,
              discoverability: null !== (pU = eU[qU]) && void 0 !== pU ? pU : null,
              url: (0, cU.q)(qU)
            }
          }))
        }(dU, YU, Uj, (CU - 1) * oU, eU) : [],
        ej = !sU && null === mU,
        nj = !ej && !sU && 0 === jj.length,
        Fj = null !== (jU = null === mU || void 0 === mU ? void 0 : mU.totalPages) && void 0 !== jU ? jU : 1;
      return (0, NU.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, NU.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, NU.jsx)("h1", {
            className: "StudioPageTitle",
            children: eU("studio:leaderboard")
          })
        }), (0, NU.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!PU && (0, NU.jsx)("div", {
            children: eU("studio:leaderboardBanner")
          }), PU && (0, NU.jsx)("div", {
            children: eU("studio:leaderboardDormantBanner")
          }), (0, NU.jsx)("div", {
            children: eU("studio:leaderboardMetricsBanner", {
              days: rU
            })
          })]
        }), xU && (0, NU.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: XU.map((UU => (0, NU.jsx)(aU.Z, {
            active: iU === UU.scope,
            onClick: () => {
              MU({
                scope: UU.scope,
                category: QU,
                page: 1
              })
            },
            children: eU(UU.title)
          }, UU.scope)))
        }), (0, NU.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, NU.jsx)(aU.Z, {
            active: null === QU,
            onClick: () => {
              MU({
                scope: iU,
                category: null,
                page: 1
              })
            },
            children: eU("studio:leaderboardAllCategories")
          }), pU.db.map((UU => (0, NU.jsx)(aU.Z, {
            active: QU === UU,
            onClick: () => {
              MU({
                scope: iU,
                category: UU,
                page: 1
              })
            },
            children: (0, pU.nb)(UU)
          }, UU)))]
        }), ej && (0, NU.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, NU.jsx)(tU.e, {})
        }), sU && (0, NU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: eU("studio:failedToLoadLeaderboard")
        }), nj && (0, NU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: eU("studio:leaderboardEmpty")
        }), !ej && !sU && !nj && (0, NU.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, NU.jsx)(fU.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: eU("general:game")
            }, {
              key: "owner",
              header: eU("general:owner")
            }, ...null === QU ? [{
              key: "category",
              header: eU("general:category")
            }] : [], ...xU ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: eU("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: eU("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: eU("studio:leaderboardSessionsPerPlayer")
            }, ...PU ? [] : [{
              key: "ccu",
              header: eU("studio:metricCcu")
            }], {
              key: "favourites",
              header: eU("general:favourites")
            }],
            rows: jj,
            getRowKey: UU => UU.key,
            renderRow: UU => (0, NU.jsxs)("tr", {
              onClick: () => {
                FU(UU.url)
              },
              children: [(0, NU.jsx)(IU, {
                position: UU.position
              }), (0, NU.jsx)("td", {
                children: (0, NU.jsx)(LU.f, {
                  thumbnail: UU.thumbnail,
                  name: UU.name
                })
              }), (0, NU.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === UU.owner && "-", null !== UU.owner && (0, NU.jsx)(WU.f, {
                  playerSocialPreview: UU.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === QU && (0, NU.jsx)("td", {
                children: (0, pU.nb)(UU.category)
              }), xU && (0, NU.jsx)(hU, {
                discoverability: UU.discoverability
              }), (0, NU.jsx)(GU, {
                discoverability: UU.discoverability
              }), !PU && (0, NU.jsx)("td", {
                children: null !== UU.ccu ? (0, TU.H)(UU.ccu) : "-"
              }), (0, NU.jsx)("td", {
                children: null !== UU.favourites ? (0, TU.H)(UU.favourites) : "-"
              })]
            })
          })
        }), !sU && (0, NU.jsx)(zU.b, {
          className: "AnimFadeIn",
          page: CU,
          totalPages: Fj,
          onSetPage: UU => {
            MU({
              scope: iU,
              category: QU,
              page: UU
            })
          }
        })]
      })
    }
  },
  8122: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      f: () => OU
    });
    var nU = eU(2069),
      FU = eU(1435);

    function OU(UU) {
      let {
        thumbnail: jU,
        name: eU
      } = UU;
      return (0, FU.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, FU.jsx)("div", {
          className: "StudioTableThumbnail",
          children: jU
        }), (0, FU.jsx)("span", {
          className: "StudioTableGameName",
          children: eU
        })]
      })
    }

    function pU(UU) {
      let {
        game: jU
      } = UU;
      return (0, FU.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, nU.l)(jU),
        alt: ""
      })
    }
  },
  9713: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    const nU = {
      1: eU(9716),
      2: eU(9721),
      3: eU(9726)
    }
  },
  8114: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1435);

    function KU(UU) {
      let {
        columns: jU,
        rows: eU,
        getRowKey: FU,
        renderRow: KU,
        className: TU
      } = UU;
      return (0, pU.jsxs)("table", {
        className: OU()("Table", TU),
        children: [(0, pU.jsx)("thead", {
          children: (0, pU.jsx)("tr", {
            children: jU.map((UU => (0, pU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, pU.jsx)("tbody", {
          children: eU.map(((UU, jU) => (0, pU.jsx)(nU.Fragment, {
            children: KU(UU, jU)
          }, FU(UU))))
        })]
      })
    }
  },
  8101: () => {},
  9716: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9721: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9726: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);