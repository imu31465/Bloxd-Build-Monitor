export const id = 126;
export const ids = [126];
export const modules = {
  6513: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1712),
      pU = FU(1811),
      nU = FU(5548),
      NU = FU(147),
      dU = FU(4473),
      AU = FU(5575),
      oU = FU(1548);

    function WU(UU) {
      let {
        game: uU
      } = UU;
      const FU = (0, NU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tU = (0, dU.f)(uU, FU),
        WU = (0, nU.g)(tU),
        KU = void 0 !== WU.blurhash;
      return (0, oU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [WU.isLoading && !KU && (0, oU.jsx)(pU.d, {
          loaderType: "Secondary"
        }), !WU.failed && (null !== WU.src || KU) && (0, oU.jsx)("div", {
          className: aU()("SchematicImage", AU.f, {
            SchematicImageFadeIn: WU.fadeIn && !KU
          }),
          style: (0, AU.d)(WU),
          children: (0, oU.jsx)(AU.c, {
            image: WU
          })
        }), WU.failed && (0, oU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, oU.jsx)(gU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8198: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => kU
    });
    FU(6510);
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(371),
      nU = FU(1314),
      NU = FU(1471),
      dU = FU(1295),
      AU = FU(1424),
      oU = FU(1849),
      WU = FU(5598),
      KU = FU(1342),
      xU = FU(6513),
      LU = FU(4206),
      eU = FU(1796),
      bU = FU(6080),
      qU = FU(6522),
      CU = FU(1811),
      vU = FU(1862),
      iU = FU(6072),
      sU = FU(4047),
      GU = FU(6531),
      PU = FU(8084),
      hU = FU(1887),
      EU = FU(1548);
    const yU = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      cU = 25,
      zU = "scope",
      JU = "category",
      SU = "customGames";
    const ZU = 7,
      jU = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function QU(UU) {
      let {
        position: uU
      } = UU;
      const FU = PU.e[uU];
      return (0, EU.jsxs)("td", {
        className: gU()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== FU,
          [`StudioLeaderboardTopPosition${uU}`]: void 0 !== FU
        }),
        children: [void 0 !== FU && (0, EU.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: FU,
          alt: ""
        }), uU]
      })
    }

    function rU(UU) {
      let {
        discoverability: uU
      } = UU;
      const {
        playsPerDay: FU,
        avgPlaytimeMinutes: aU,
        retention: gU
      } = null === uU ? jU : (0, WU.l)(uU);
      return (0, EU.jsxs)(tU.Fragment, {
        children: [(0, EU.jsx)("td", {
          children: null !== FU ? (0, WU.e)(FU) : "-"
        }), (0, EU.jsx)("td", {
          children: null !== aU ? (0, WU.f)(aU) : "-"
        }), (0, EU.jsx)("td", {
          children: null !== gU ? (0, WU.i)(gU) : "-"
        })]
      })
    }

    function IU(UU) {
      let {
        discoverability: uU
      } = UU;
      return (0, EU.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === uU || void 0 === uU ? void 0 : uU.engagementScore) ? (0, NU.P)(Math.round(uU.engagementScore)) : "-"
      })
    }

    function kU() {
      var UU, uU;
      const {
        t: FU
      } = (0, AU.C)(), aU = (0, vU.useNavigatePreserveSearch)(), {
        userContext: gU,
        isUserContextUpdating: PU
      } = (0, KU.b)(), jU = (0, sU.p)(), [kU, BU] = (0, iU.p)(), MU = (XU = kU.get(zU), yU.some((UU => UU.scope === XU)) ? XU : SU);
      var XU;
      const RU = function(UU) {
          return pU.hb.includes(UU) ? UU : null
        }(kU.get(JU)),
        fU = (0, iU.f)(kU.get(iU.b)),
        [lU, OU] = (0, tU.useState)(null),
        [TU, HU] = (0, tU.useState)(!1);

      function mU(UU) {
        BU((uU => {
          (0, iU.i)(uU, zU, UU.scope === SU ? null : UU.scope), (0, iU.i)(uU, JU, UU.category), (0, iU.m)(uU, UU.page)
        }))
      }
      const wU = !PU && gU.playerHasRank("developer"),
        YU = wU && "allGames" === MU,
        VU = wU && "dormantGames" === MU;
      (0, tU.useEffect)((() => {
        if (PU) return;
        let UU = !1;
        return OU(null), HU(!1), oU.e.getPublishedGamePreviews(gU, {
          searchQuery: null,
          pageNumber: fU,
          pageSize: cU,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== RU ? [RU] : [],
          upAndComing: !1,
          dormantGames: VU,
          sortByEngagementScore: !0,
          firstPartyGameNames: YU ? dU.c : void 0,
          includeOwners: !0
        }).then((uU => {
          UU || OU(uU)
        })).catch((uU => {
          console.error("Failed to load the studio leaderboard", uU), UU || HU(!0)
        })), () => {
          UU = !0
        }
      }), [PU, YU, VU, RU, fU, gU]);
      const DU = null !== (UU = null === lU || void 0 === lU ? void 0 : lU.results) && void 0 !== UU ? UU : null,
        Uu = function(UU, uU, FU) {
          const [aU, gU] = (0, tU.useState)({}), pU = FU ? (null !== UU && void 0 !== UU ? UU : []).flatMap((UU => "firstPartyGame" === UU.type ? [(0, nU.f)(UU.gameNameWithVariation, !0)] : [])).join(",") : "", NU = (0, tU.useMemo)((() => "" === pU ? [] : pU.split(",")), [pU]);
          return (0, tU.useEffect)((() => {
            if (0 === NU.length) return void gU({});
            let UU = !1;
            return oU.e.getGamesByAnalyticsIds(uU, NU).then((uU => {
              UU || gU(uU)
            })).catch((UU => {
              console.error("Failed to load first party discoverability for the studio leaderboard", UU)
            })), () => {
              UU = !0
            }
          }), [NU, uU]), aU
        }(DU, gU, wU),
        uu = null !== DU ? function(UU, uU, FU, tU, aU) {
          return UU.map(((UU, gU) => {
            var pU;
            const NU = tU + gU + 1;
            if ("customGame" === UU.type) {
              const uU = UU.preview;
              return {
                key: uU.schematicId,
                position: NU,
                thumbnail: (0, EU.jsx)(xU.b, {
                  game: uU
                }),
                name: uU.name,
                owner: UU.owner,
                category: uU.gameCategory,
                ccu: uU.ccu,
                favourites: uU.favourites,
                discoverability: (0, WU.p)(uU) ? uU : null,
                url: (0, hU.s)((0, nU.b)(uU.schematicId))
              }
            }
            const dU = UU.gameNameWithVariation,
              AU = (0, nU.f)(dU, !0);
            return {
              key: dU,
              position: NU,
              thumbnail: (0, EU.jsx)(GU.c, {
                game: dU
              }),
              name: (0, hU.r)(dU, aU),
              owner: null,
              category: (0, hU.i)(dU),
              ccu: (0, sU.e)(dU, uU),
              favourites: null,
              discoverability: null !== (pU = FU[AU]) && void 0 !== pU ? pU : null,
              url: (0, hU.s)(AU)
            }
          }))
        }(DU, jU, Uu, (fU - 1) * cU, FU) : [],
        Fu = !TU && null === lU,
        tu = !Fu && !TU && 0 === uu.length,
        au = null !== (uU = null === lU || void 0 === lU ? void 0 : lU.totalPages) && void 0 !== uU ? uU : 1;
      return (0, EU.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, EU.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, EU.jsx)("h1", {
            className: "StudioPageTitle",
            children: FU("studio:leaderboard")
          })
        }), (0, EU.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!VU && (0, EU.jsx)("div", {
            children: FU("studio:leaderboardBanner")
          }), VU && (0, EU.jsx)("div", {
            children: FU("studio:leaderboardDormantBanner")
          }), (0, EU.jsx)("div", {
            children: FU("studio:leaderboardMetricsBanner", {
              days: ZU
            })
          })]
        }), wU && (0, EU.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: yU.map((UU => (0, EU.jsx)(eU.bb, {
            active: MU === UU.scope,
            onClick: () => {
              mU({
                scope: UU.scope,
                category: RU,
                page: 1
              })
            },
            children: FU(UU.title)
          }, UU.scope)))
        }), (0, EU.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, EU.jsx)(eU.bb, {
            active: null === RU,
            onClick: () => {
              mU({
                scope: MU,
                category: null,
                page: 1
              })
            },
            children: FU("studio:leaderboardAllCategories")
          }), pU.hb.map((UU => (0, EU.jsx)(eU.bb, {
            active: RU === UU,
            onClick: () => {
              mU({
                scope: MU,
                category: UU,
                page: 1
              })
            },
            children: (0, pU.ub)(UU)
          }, UU)))]
        }), Fu && (0, EU.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, EU.jsx)(CU.d, {})
        }), TU && (0, EU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: FU("studio:failedToLoadLeaderboard")
        }), tu && (0, EU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: FU("studio:leaderboardEmpty")
        }), !Fu && !TU && !tu && (0, EU.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, EU.jsx)(qU.e, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: FU("general:game")
            }, {
              key: "owner",
              header: FU("general:owner")
            }, ...null === RU ? [{
              key: "category",
              header: FU("general:category")
            }] : [], ...wU ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: FU("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: FU("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: FU("studio:leaderboardSessionsPerPlayer")
            }, ...VU ? [] : [{
              key: "ccu",
              header: FU("studio:metricCcu")
            }], {
              key: "favourites",
              header: FU("general:favourites")
            }],
            rows: uu,
            getRowKey: UU => UU.key,
            renderRow: UU => (0, EU.jsxs)("tr", {
              onClick: () => {
                aU(UU.url)
              },
              children: [(0, EU.jsx)(QU, {
                position: UU.position
              }), (0, EU.jsx)("td", {
                children: (0, EU.jsx)(GU.d, {
                  thumbnail: UU.thumbnail,
                  name: UU.name
                })
              }), (0, EU.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === UU.owner && "-", null !== UU.owner && (0, EU.jsx)(LU.d, {
                  playerSocialPreview: UU.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === RU && (0, EU.jsx)("td", {
                children: (0, pU.ub)(UU.category)
              }), wU && (0, EU.jsx)(IU, {
                discoverability: UU.discoverability
              }), (0, EU.jsx)(rU, {
                discoverability: UU.discoverability
              }), !VU && (0, EU.jsx)("td", {
                children: null !== UU.ccu ? (0, NU.P)(UU.ccu) : "-"
              }), (0, EU.jsx)("td", {
                children: null !== UU.favourites ? (0, NU.P)(UU.favourites) : "-"
              })]
            })
          })
        }), !TU && (0, EU.jsx)(bU.e, {
          className: "AnimFadeIn",
          page: fU,
          totalPages: au,
          onSetPage: UU => {
            mU({
              scope: MU,
              category: RU,
              page: UU
            })
          }
        })]
      })
    }
  },
  6531: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      d: () => gU
    });
    var tU = FU(1887),
      aU = FU(1548);

    function gU(UU) {
      let {
        thumbnail: uU,
        name: FU
      } = UU;
      return (0, aU.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, aU.jsx)("div", {
          className: "StudioTableThumbnail",
          children: uU
        }), (0, aU.jsx)("span", {
          className: "StudioTableGameName",
          children: FU
        })]
      })
    }

    function pU(UU) {
      let {
        game: uU
      } = UU;
      return (0, aU.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, tU.p)(uU),
        alt: ""
      })
    }
  },
  8084: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    const tU = {
      1: FU(8091),
      2: FU(8098),
      3: FU(8106)
    }
  },
  6522: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(1548);

    function nU(UU) {
      let {
        columns: uU,
        rows: FU,
        getRowKey: aU,
        renderRow: nU,
        className: NU
      } = UU;
      return (0, pU.jsxs)("table", {
        className: gU()("Table", NU),
        children: [(0, pU.jsx)("thead", {
          children: (0, pU.jsx)("tr", {
            children: uU.map((UU => (0, pU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, pU.jsx)("tbody", {
          children: FU.map(((UU, uU) => (0, pU.jsx)(tU.Fragment, {
            children: nU(UU, uU)
          }, aU(UU))))
        })]
      })
    }
  },
  6510: () => {},
  8091: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8098: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8106: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);