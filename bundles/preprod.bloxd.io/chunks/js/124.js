export const id = 124;
export const ids = [124];
export const modules = {
  6381: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => hU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(1721),
      VU = yU(1812),
      kU = yU(5414),
      MU = yU(142),
      ZU = yU(4347),
      nU = yU(5430),
      TU = yU(1548);

    function hU(UU) {
      let {
        game: oU
      } = UU;
      const yU = (0, MU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        qU = (0, ZU.e)(oU, yU),
        hU = (0, kU.f)(qU),
        PU = void 0 !== hU.blurhash;
      return (0, TU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hU.isLoading && !PU && (0, TU.jsx)(VU.b, {
          loaderType: "Secondary"
        }), !hU.failed && (null !== hU.src || PU) && (0, TU.jsx)("div", {
          className: RU()("SchematicImage", nU.i, {
            SchematicImageFadeIn: hU.fadeIn && !PU
          }),
          style: (0, nU.h)(hU),
          children: (0, TU.jsx)(nU.e, {
            image: hU
          })
        }), hU.failed && (0, TU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, TU.jsx)(DU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8020: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => tU
    });
    yU(6377);
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(390),
      kU = yU(1331),
      MU = yU(1477),
      ZU = yU(1311),
      nU = yU(1440),
      TU = yU(1860),
      hU = yU(5461),
      PU = yU(1369),
      pU = yU(6381),
      mU = yU(4087),
      CU = yU(1799),
      wU = yU(5937),
      KU = yU(6385),
      FU = yU(1812),
      eU = yU(1870),
      lU = yU(5931),
      sU = yU(3935),
      rU = yU(6392),
      aU = yU(7884),
      OU = yU(1889),
      JU = yU(1548);
    const GU = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      YU = 25,
      QU = "scope",
      AU = "category",
      HU = "customGames";
    const bU = 7,
      xU = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function NU(UU) {
      let {
        position: oU
      } = UU;
      const yU = aU.b[oU];
      return (0, JU.jsxs)("td", {
        className: DU()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== yU,
          [`StudioLeaderboardTopPosition${oU}`]: void 0 !== yU
        }),
        children: [void 0 !== yU && (0, JU.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: yU,
          alt: ""
        }), oU]
      })
    }

    function zU(UU) {
      let {
        discoverability: oU
      } = UU;
      const {
        playsPerDay: yU,
        avgPlaytimeMinutes: RU,
        retention: DU
      } = null === oU ? xU : (0, hU.i)(oU);
      return (0, JU.jsxs)(qU.Fragment, {
        children: [(0, JU.jsx)("td", {
          children: null !== yU ? (0, hU.b)(yU) : "-"
        }), (0, JU.jsx)("td", {
          children: null !== RU ? (0, hU.d)(RU) : "-"
        }), (0, JU.jsx)("td", {
          children: null !== DU ? (0, hU.g)(DU) : "-"
        })]
      })
    }

    function vU(UU) {
      let {
        discoverability: oU
      } = UU;
      return (0, JU.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === oU || void 0 === oU ? void 0 : oU.engagementScore) ? (0, MU.J)(Math.round(oU.engagementScore)) : "-"
      })
    }

    function tU() {
      var UU, oU;
      const {
        t: yU
      } = (0, nU.J)(), RU = (0, eU.useNavigatePreserveSearch)(), {
        userContext: DU,
        isUserContextUpdating: aU
      } = (0, PU.c)(), xU = (0, sU.q)(), [tU, gU] = (0, lU.g)(), LU = (IU = tU.get(QU), GU.some((UU => UU.scope === IU)) ? IU : HU);
      var IU;
      const BU = function(UU) {
          return VU.cb.includes(UU) ? UU : null
        }(tU.get(AU)),
        jU = (0, lU.d)(tU.get(lU.c)),
        [SU, dU] = (0, qU.useState)(null),
        [uU, XU] = (0, qU.useState)(!1);

      function EU(UU) {
        gU((oU => {
          (0, lU.e)(oU, QU, UU.scope === HU ? null : UU.scope), (0, lU.e)(oU, AU, UU.category), (0, lU.f)(oU, UU.page)
        }))
      }
      const WU = !aU && DU.playerHasRank("developer"),
        cU = WU && "allGames" === LU,
        iU = WU && "dormantGames" === LU;
      (0, qU.useEffect)((() => {
        if (aU) return;
        let UU = !1;
        return dU(null), XU(!1), TU.b.getPublishedGamePreviews(DU, {
          searchQuery: null,
          pageNumber: jU,
          pageSize: YU,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== BU ? [BU] : [],
          upAndComing: !1,
          dormantGames: iU,
          sortByEngagementScore: !0,
          firstPartyGameNames: cU ? ZU.d : void 0,
          includeOwners: !0
        }).then((oU => {
          UU || dU(oU)
        })).catch((oU => {
          console.error("Failed to load the studio leaderboard", oU), UU || XU(!0)
        })), () => {
          UU = !0
        }
      }), [aU, cU, iU, BU, jU, DU]);
      const fU = null !== (UU = null === SU || void 0 === SU ? void 0 : SU.results) && void 0 !== UU ? UU : null,
        Uo = function(UU, oU, yU) {
          const [RU, DU] = (0, qU.useState)({}), VU = yU ? (null !== UU && void 0 !== UU ? UU : []).flatMap((UU => "firstPartyGame" === UU.type ? [(0, kU.f)(UU.gameNameWithVariation, !0)] : [])).join(",") : "", MU = (0, qU.useMemo)((() => "" === VU ? [] : VU.split(",")), [VU]);
          return (0, qU.useEffect)((() => {
            if (0 === MU.length) return void DU({});
            let UU = !1;
            return TU.b.getGamesByAnalyticsIds(oU, MU).then((oU => {
              UU || DU(oU)
            })).catch((UU => {
              console.error("Failed to load first party discoverability for the studio leaderboard", UU)
            })), () => {
              UU = !0
            }
          }), [MU, oU]), RU
        }(fU, DU, WU),
        oo = null !== fU ? function(UU, oU, yU, qU, RU) {
          return UU.map(((UU, DU) => {
            var VU;
            const MU = qU + DU + 1;
            if ("customGame" === UU.type) {
              const oU = UU.preview;
              return {
                key: oU.schematicId,
                position: MU,
                thumbnail: (0, JU.jsx)(pU.d, {
                  game: oU
                }),
                name: oU.name,
                owner: UU.owner,
                category: oU.gameCategory,
                ccu: oU.ccu,
                favourites: oU.favourites,
                discoverability: (0, hU.m)(oU) ? oU : null,
                url: (0, OU.w)((0, kU.b)(oU.schematicId))
              }
            }
            const ZU = UU.gameNameWithVariation,
              nU = (0, kU.f)(ZU, !0);
            return {
              key: ZU,
              position: MU,
              thumbnail: (0, JU.jsx)(rU.b, {
                game: ZU
              }),
              name: (0, OU.s)(ZU, RU),
              owner: null,
              category: (0, OU.h)(ZU),
              ccu: (0, sU.e)(ZU, oU),
              favourites: null,
              discoverability: null !== (VU = yU[nU]) && void 0 !== VU ? VU : null,
              url: (0, OU.w)(nU)
            }
          }))
        }(fU, xU, Uo, (jU - 1) * YU, yU) : [],
        yo = !uU && null === SU,
        qo = !yo && !uU && 0 === oo.length,
        Ro = null !== (oU = null === SU || void 0 === SU ? void 0 : SU.totalPages) && void 0 !== oU ? oU : 1;
      return (0, JU.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, JU.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, JU.jsx)("h1", {
            className: "StudioPageTitle",
            children: yU("studio:leaderboard")
          })
        }), (0, JU.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!iU && (0, JU.jsx)("div", {
            children: yU("studio:leaderboardBanner")
          }), iU && (0, JU.jsx)("div", {
            children: yU("studio:leaderboardDormantBanner")
          }), (0, JU.jsx)("div", {
            children: yU("studio:leaderboardMetricsBanner", {
              days: bU
            })
          })]
        }), WU && (0, JU.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: GU.map((UU => (0, JU.jsx)(CU.S, {
            active: LU === UU.scope,
            onClick: () => {
              EU({
                scope: UU.scope,
                category: BU,
                page: 1
              })
            },
            children: yU(UU.title)
          }, UU.scope)))
        }), (0, JU.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, JU.jsx)(CU.S, {
            active: null === BU,
            onClick: () => {
              EU({
                scope: LU,
                category: null,
                page: 1
              })
            },
            children: yU("studio:leaderboardAllCategories")
          }), VU.cb.map((UU => (0, JU.jsx)(CU.S, {
            active: BU === UU,
            onClick: () => {
              EU({
                scope: LU,
                category: UU,
                page: 1
              })
            },
            children: (0, VU.pb)(UU)
          }, UU)))]
        }), yo && (0, JU.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, JU.jsx)(FU.b, {})
        }), uU && (0, JU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: yU("studio:failedToLoadLeaderboard")
        }), qo && (0, JU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: yU("studio:leaderboardEmpty")
        }), !yo && !uU && !qo && (0, JU.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, JU.jsx)(KU.e, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: yU("general:game")
            }, {
              key: "owner",
              header: yU("general:owner")
            }, ...null === BU ? [{
              key: "category",
              header: yU("general:category")
            }] : [], ...WU ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: yU("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: yU("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: yU("studio:leaderboardSessionsPerPlayer")
            }, ...iU ? [] : [{
              key: "ccu",
              header: yU("studio:metricCcu")
            }], {
              key: "favourites",
              header: yU("general:favourites")
            }],
            rows: oo,
            getRowKey: UU => UU.key,
            renderRow: UU => (0, JU.jsxs)("tr", {
              onClick: () => {
                RU(UU.url)
              },
              children: [(0, JU.jsx)(NU, {
                position: UU.position
              }), (0, JU.jsx)("td", {
                children: (0, JU.jsx)(rU.c, {
                  thumbnail: UU.thumbnail,
                  name: UU.name
                })
              }), (0, JU.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === UU.owner && "-", null !== UU.owner && (0, JU.jsx)(mU.d, {
                  playerSocialPreview: UU.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === BU && (0, JU.jsx)("td", {
                children: (0, VU.pb)(UU.category)
              }), WU && (0, JU.jsx)(vU, {
                discoverability: UU.discoverability
              }), (0, JU.jsx)(zU, {
                discoverability: UU.discoverability
              }), !iU && (0, JU.jsx)("td", {
                children: null !== UU.ccu ? (0, MU.J)(UU.ccu) : "-"
              }), (0, JU.jsx)("td", {
                children: null !== UU.favourites ? (0, MU.J)(UU.favourites) : "-"
              })]
            })
          })
        }), !uU && (0, JU.jsx)(wU.b, {
          className: "AnimFadeIn",
          page: jU,
          totalPages: Ro,
          onSetPage: UU => {
            EU({
              scope: LU,
              category: BU,
              page: UU
            })
          }
        })]
      })
    }
  },
  6392: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => VU,
      c: () => DU
    });
    var qU = yU(1889),
      RU = yU(1548);

    function DU(UU) {
      let {
        thumbnail: oU,
        name: yU
      } = UU;
      return (0, RU.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, RU.jsx)("div", {
          className: "StudioTableThumbnail",
          children: oU
        }), (0, RU.jsx)("span", {
          className: "StudioTableGameName",
          children: yU
        })]
      })
    }

    function VU(UU) {
      let {
        game: oU
      } = UU;
      return (0, RU.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, qU.o)(oU),
        alt: ""
      })
    }
  },
  7884: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => qU
    });
    const qU = {
      1: yU(7887),
      2: yU(7892),
      3: yU(7900)
    }
  },
  6385: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => kU
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(1548);

    function kU(UU) {
      let {
        columns: oU,
        rows: yU,
        getRowKey: RU,
        renderRow: kU,
        className: MU
      } = UU;
      return (0, VU.jsxs)("table", {
        className: DU()("Table", MU),
        children: [(0, VU.jsx)("thead", {
          children: (0, VU.jsx)("tr", {
            children: oU.map((UU => (0, VU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, VU.jsx)("tbody", {
          children: yU.map(((UU, oU) => (0, VU.jsx)(qU.Fragment, {
            children: kU(UU, oU)
          }, RU(UU))))
        })]
      })
    }
  },
  6377: () => {},
  7887: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  7892: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  7900: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);