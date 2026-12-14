export const id = 135;
export const ids = [135];
export const modules = {
  7349: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => mT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1763),
      xT = NT(1842),
      YT = NT(4863),
      GT = NT(792),
      oT = NT(4825),
      VT = NT(6070),
      hT = NT(1513);

    function mT(TT) {
      let {
        game: wT
      } = TT;
      const NT = (0, GT.is99NightsCrazyGamesBundle)() ? "large" : "small",
        dT = (0, oT.e)(wT, NT),
        mT = (0, YT.f)(dT),
        WT = void 0 !== mT.blurhash;
      return (0, hT.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [mT.isLoading && !WT && (0, hT.jsx)(xT.b, {
          loaderType: "Secondary"
        }), !mT.failed && (null !== mT.src || WT) && (0, hT.jsx)("div", {
          className: yT()("SchematicImage", VT.h, {
            SchematicImageFadeIn: mT.fadeIn && !WT
          }),
          style: (0, VT.e)(mT),
          children: (0, hT.jsx)(VT.c, {
            image: mT
          })
        }), mT.failed && (0, hT.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hT.jsx)(rT.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8899: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => qT
    });
    NT(7340);
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(425),
      YT = NT(1290),
      GT = NT(414),
      oT = NT(1286),
      VT = NT(1414),
      hT = NT(1876),
      mT = NT(6086),
      WT = NT(1337),
      BT = NT(7349),
      FT = NT(4643),
      RT = NT(1828),
      ST = NT(6531),
      AT = NT(7354),
      DT = NT(1842),
      MT = NT(1891),
      uT = NT(6527),
      fT = NT(4280),
      kT = NT(7362),
      XT = NT(8769),
      UT = NT(1920),
      lT = NT(1513);
    const bT = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      gT = 25,
      eT = "scope",
      LT = "category",
      ET = "customGames";
    const iT = 7,
      cT = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function KT(TT) {
      let {
        position: wT
      } = TT;
      const NT = XT.b[wT];
      return (0, lT.jsxs)("td", {
        className: rT()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== NT,
          [`StudioLeaderboardTopPosition${wT}`]: void 0 !== NT
        }),
        children: [void 0 !== NT && (0, lT.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: NT,
          alt: ""
        }), wT]
      })
    }

    function jT(TT) {
      let {
        discoverability: wT
      } = TT;
      const {
        playsPerDay: NT,
        avgPlaytimeMinutes: yT,
        retention: rT
      } = null === wT ? cT : (0, mT.k)(wT);
      return (0, lT.jsxs)(dT.Fragment, {
        children: [(0, lT.jsx)("td", {
          children: null !== NT ? (0, mT.d)(NT) : "-"
        }), (0, lT.jsx)("td", {
          children: null !== yT ? (0, mT.f)(yT) : "-"
        }), (0, lT.jsx)("td", {
          children: null !== rT ? (0, mT.h)(rT) : "-"
        })]
      })
    }

    function PT(TT) {
      let {
        discoverability: wT
      } = TT;
      return (0, lT.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === wT || void 0 === wT ? void 0 : wT.engagementScore) ? (0, GT.G)(Math.round(wT.engagementScore)) : "-"
      })
    }

    function qT() {
      var TT, wT;
      const {
        t: NT
      } = (0, VT.G)(), yT = (0, MT.useNavigatePreserveSearch)(), {
        userContext: rT,
        isUserContextUpdating: XT
      } = (0, WT.b)(), cT = (0, fT.j)(), [qT, zT] = (0, uT.n)(), sT = (aT = qT.get(eT), bT.some((TT => TT.scope === aT)) ? aT : ET);
      var aT;
      const pT = function(TT) {
          return xT.O.includes(TT) ? TT : null
        }(qT.get(LT)),
        nT = (0, uT.g)(qT.get(uT.d)),
        [vT, JT] = (0, dT.useState)(null),
        [OT, CT] = (0, dT.useState)(!1);

      function ZT(TT) {
        zT((wT => {
          (0, uT.i)(wT, eT, TT.scope === ET ? null : TT.scope), (0, uT.i)(wT, LT, TT.category), (0, uT.k)(wT, TT.page)
        }))
      }
      const IT = !XT && rT.playerHasRank("developer"),
        tT = IT && "allGames" === sT,
        QT = IT && "dormantGames" === sT;
      (0, dT.useEffect)((() => {
        if (XT) return;
        let TT = !1;
        return JT(null), CT(!1), hT.e.getPublishedGamePreviews(rT, {
          searchQuery: null,
          pageNumber: nT,
          pageSize: gT,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== pT ? [pT] : [],
          upAndComing: !1,
          dormantGames: QT,
          sortByEngagementScore: !0,
          firstPartyGameNames: tT ? oT.b : void 0,
          includeOwners: !0
        }).then((wT => {
          TT || JT(wT)
        })).catch((wT => {
          console.error("Failed to load the studio leaderboard", wT), TT || CT(!0)
        })), () => {
          TT = !0
        }
      }), [XT, tT, QT, pT, nT, rT]);
      const HT = null !== (TT = null === vT || void 0 === vT ? void 0 : vT.results) && void 0 !== TT ? TT : null,
        Tw = function(TT, wT, NT) {
          const [yT, rT] = (0, dT.useState)({}), xT = NT ? (null !== TT && void 0 !== TT ? TT : []).flatMap((TT => "firstPartyGame" === TT.type ? [(0, YT.e)(TT.gameNameWithVariation, !0)] : [])).join(",") : "", GT = (0, dT.useMemo)((() => "" === xT ? [] : xT.split(",")), [xT]);
          return (0, dT.useEffect)((() => {
            if (0 === GT.length) return void rT({});
            let TT = !1;
            return hT.e.getGamesByAnalyticsIds(wT, GT).then((wT => {
              TT || rT(wT)
            })).catch((TT => {
              console.error("Failed to load first party discoverability for the studio leaderboard", TT)
            })), () => {
              TT = !0
            }
          }), [GT, wT]), yT
        }(HT, rT, IT),
        ww = null !== HT ? function(TT, wT, NT, dT, yT) {
          return TT.map(((TT, rT) => {
            var xT;
            const GT = dT + rT + 1;
            if ("customGame" === TT.type) {
              const wT = TT.preview;
              return {
                key: wT.schematicId,
                position: GT,
                thumbnail: (0, lT.jsx)(BT.e, {
                  game: wT
                }),
                name: wT.name,
                owner: TT.owner,
                category: wT.gameCategory,
                ccu: wT.ccu,
                favourites: wT.favourites,
                discoverability: (0, mT.o)(wT) ? wT : null,
                url: (0, UT.m)((0, YT.d)(wT.schematicId))
              }
            }
            const oT = TT.gameNameWithVariation,
              VT = (0, YT.e)(oT, !0);
            return {
              key: oT,
              position: GT,
              thumbnail: (0, lT.jsx)(kT.b, {
                game: oT
              }),
              name: (0, UT.k)(oT, yT),
              owner: null,
              category: (0, UT.e)(oT),
              ccu: (0, fT.c)(oT, wT),
              favourites: null,
              discoverability: null !== (xT = NT[VT]) && void 0 !== xT ? xT : null,
              url: (0, UT.m)(VT)
            }
          }))
        }(HT, cT, Tw, (nT - 1) * gT, NT) : [],
        Nw = !OT && null === vT,
        dw = !Nw && !OT && 0 === ww.length,
        yw = null !== (wT = null === vT || void 0 === vT ? void 0 : vT.totalPages) && void 0 !== wT ? wT : 1;
      return (0, lT.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, lT.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, lT.jsx)("h1", {
            className: "StudioPageTitle",
            children: NT("studio:leaderboard")
          })
        }), (0, lT.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!QT && (0, lT.jsx)("div", {
            children: NT("studio:leaderboardBanner")
          }), QT && (0, lT.jsx)("div", {
            children: NT("studio:leaderboardDormantBanner")
          }), (0, lT.jsx)("div", {
            children: NT("studio:leaderboardMetricsBanner", {
              days: iT
            })
          })]
        }), IT && (0, lT.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: bT.map((TT => (0, lT.jsx)(RT.W, {
            active: sT === TT.scope,
            onClick: () => {
              ZT({
                scope: TT.scope,
                category: pT,
                page: 1
              })
            },
            children: NT(TT.title)
          }, TT.scope)))
        }), (0, lT.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, lT.jsx)(RT.W, {
            active: null === pT,
            onClick: () => {
              ZT({
                scope: sT,
                category: null,
                page: 1
              })
            },
            children: NT("studio:leaderboardAllCategories")
          }), xT.O.map((TT => (0, lT.jsx)(RT.W, {
            active: pT === TT,
            onClick: () => {
              ZT({
                scope: sT,
                category: TT,
                page: 1
              })
            },
            children: (0, xT._)(TT)
          }, TT)))]
        }), Nw && (0, lT.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, lT.jsx)(DT.b, {})
        }), OT && (0, lT.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: NT("studio:failedToLoadLeaderboard")
        }), dw && (0, lT.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: NT("studio:leaderboardEmpty")
        }), !Nw && !OT && !dw && (0, lT.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, lT.jsx)(AT.d, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: NT("general:game")
            }, {
              key: "owner",
              header: NT("general:owner")
            }, ...null === pT ? [{
              key: "category",
              header: NT("general:category")
            }] : [], ...IT ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: NT("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: NT("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: NT("studio:leaderboardSessionsPerPlayer")
            }, ...QT ? [] : [{
              key: "ccu",
              header: NT("studio:metricCcu")
            }], {
              key: "favourites",
              header: NT("general:favourites")
            }],
            rows: ww,
            getRowKey: TT => TT.key,
            renderRow: TT => (0, lT.jsxs)("tr", {
              onClick: () => {
                yT(TT.url)
              },
              children: [(0, lT.jsx)(KT, {
                position: TT.position
              }), (0, lT.jsx)("td", {
                children: (0, lT.jsx)(kT.d, {
                  thumbnail: TT.thumbnail,
                  name: TT.name
                })
              }), (0, lT.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === TT.owner && "-", null !== TT.owner && (0, lT.jsx)(FT.i, {
                  playerSocialPreview: TT.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === pT && (0, lT.jsx)("td", {
                children: (0, xT._)(TT.category)
              }), IT && (0, lT.jsx)(PT, {
                discoverability: TT.discoverability
              }), (0, lT.jsx)(jT, {
                discoverability: TT.discoverability
              }), !QT && (0, lT.jsx)("td", {
                children: null !== TT.ccu ? (0, GT.G)(TT.ccu) : "-"
              }), (0, lT.jsx)("td", {
                children: null !== TT.favourites ? (0, GT.G)(TT.favourites) : "-"
              })]
            })
          })
        }), !OT && (0, lT.jsx)(ST.c, {
          className: "AnimFadeIn",
          page: nT,
          totalPages: yw,
          onSetPage: TT => {
            ZT({
              scope: sT,
              category: pT,
              page: TT
            })
          }
        })]
      })
    }
  },
  7362: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      d: () => rT
    });
    var dT = NT(1920),
      yT = NT(1513);

    function rT(TT) {
      let {
        thumbnail: wT,
        name: NT
      } = TT;
      return (0, yT.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, yT.jsx)("div", {
          className: "StudioTableThumbnail",
          children: wT
        }), (0, yT.jsx)("span", {
          className: "StudioTableGameName",
          children: NT
        })]
      })
    }

    function xT(TT) {
      let {
        game: wT
      } = TT;
      return (0, yT.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, dT.j)(wT),
        alt: ""
      })
    }
  },
  8769: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT
    });
    const dT = {
      1: NT(8771),
      2: NT(8774),
      3: NT(8778)
    }
  },
  7354: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1513);

    function YT(TT) {
      let {
        columns: wT,
        rows: NT,
        getRowKey: yT,
        renderRow: YT,
        className: GT
      } = TT;
      return (0, xT.jsxs)("table", {
        className: rT()("Table", GT),
        children: [(0, xT.jsx)("thead", {
          children: (0, xT.jsx)("tr", {
            children: wT.map((TT => (0, xT.jsx)("th", {
              children: TT.header
            }, TT.key)))
          })
        }), (0, xT.jsx)("tbody", {
          children: NT.map(((TT, wT) => (0, xT.jsx)(dT.Fragment, {
            children: YT(TT, wT)
          }, yT(TT))))
        })]
      })
    }
  },
  7340: () => {},
  8771: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8774: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8778: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);