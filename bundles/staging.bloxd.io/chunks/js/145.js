export const id = 145;
export const ids = [145];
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
  9707: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => sI
    });
    iI(7961);
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(453),
      gI = iI(1395),
      wI = iI(441),
      MI = iI(1390),
      uI = iI(1566),
      xI = iI(2066),
      kI = iI(6609),
      eI = iI(1481),
      PI = iI(7969),
      DI = iI(5030),
      LI = iI(2008),
      XI = iI(7125),
      HI = iI(7976),
      qI = iI(2021),
      hI = iI(2083),
      ZI = iI(7121),
      KI = iI(4601),
      yI = iI(7982),
      cI = iI(9544),
      nI = iI(2107),
      CI = iI(1453);
    const FI = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      NI = 25,
      AI = "scope",
      VI = "category",
      bI = "customGames";
    const WI = 7,
      GI = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function jI(II) {
      let {
        position: JI
      } = II;
      const iI = cI.e[JI];
      return (0, CI.jsxs)("td", {
        className: mI()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== iI,
          [`StudioLeaderboardTopPosition${JI}`]: void 0 !== iI
        }),
        children: [void 0 !== iI && (0, CI.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: iI,
          alt: ""
        }), JI]
      })
    }

    function oI(II) {
      let {
        discoverability: JI
      } = II;
      const {
        playsPerDay: iI,
        avgPlaytimeMinutes: rI,
        retention: mI
      } = null === JI ? GI : (0, kI.i)(JI);
      return (0, CI.jsxs)(pI.Fragment, {
        children: [(0, CI.jsx)("td", {
          children: null !== iI ? (0, kI.e)(iI) : "-"
        }), (0, CI.jsx)("td", {
          children: null !== rI ? (0, kI.f)(rI) : "-"
        }), (0, CI.jsx)("td", {
          children: null !== mI ? (0, kI.h)(mI) : "-"
        })]
      })
    }

    function fI(II) {
      let {
        discoverability: JI
      } = II;
      return (0, CI.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === JI || void 0 === JI ? void 0 : JI.engagementScore) ? (0, wI.A)(Math.round(JI.engagementScore)) : "-"
      })
    }

    function sI() {
      var II, JI;
      const {
        t: iI
      } = (0, uI.D)(), rI = (0, hI.useNavigatePreserveSearch)(), {
        userContext: mI,
        isUserContextUpdating: cI
      } = (0, eI.b)(), GI = (0, KI.m)(), [sI, tI] = (0, ZI.m)(), SI = (TI = sI.get(AI), FI.some((II => II.scope === TI)) ? TI : bI);
      var TI;
      const dI = function(II) {
          return EI.ab.includes(II) ? II : null
        }(sI.get(VI)),
        aI = (0, ZI.f)(sI.get(ZI.d)),
        [OI, YI] = (0, pI.useState)(null),
        [RI, QI] = (0, pI.useState)(!1);

      function UI(II) {
        tI((JI => {
          (0, ZI.i)(JI, AI, II.scope === bI ? null : II.scope), (0, ZI.i)(JI, VI, II.category), (0, ZI.j)(JI, II.page)
        }))
      }
      const lI = !cI && mI.playerHasRank("developer"),
        vI = lI && "allGames" === SI,
        zI = lI && "dormantGames" === SI;
      (0, pI.useEffect)((() => {
        if (cI) return;
        let II = !1;
        return YI(null), QI(!1), xI.e.getPublishedGamePreviews(mI, {
          searchQuery: null,
          pageNumber: aI,
          pageSize: NI,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== dI ? [dI] : [],
          upAndComing: !1,
          dormantGames: zI,
          sortByEngagementScore: !0,
          firstPartyGameNames: vI ? MI.e : void 0,
          includeOwners: !0
        }).then((JI => {
          II || YI(JI)
        })).catch((JI => {
          console.error("Failed to load the studio leaderboard", JI), II || QI(!0)
        })), () => {
          II = !0
        }
      }), [cI, vI, zI, dI, aI, mI]);
      const BI = null !== (II = null === OI || void 0 === OI ? void 0 : OI.results) && void 0 !== II ? II : null,
        IJ = function(II, JI, iI) {
          const [rI, mI] = (0, pI.useState)({}), EI = iI ? (null !== II && void 0 !== II ? II : []).flatMap((II => "firstPartyGame" === II.type ? [(0, gI.g)(II.gameNameWithVariation, !0)] : [])).join(",") : "", wI = (0, pI.useMemo)((() => "" === EI ? [] : EI.split(",")), [EI]);
          return (0, pI.useEffect)((() => {
            if (0 === wI.length) return void mI({});
            let II = !1;
            return xI.e.getGamesByAnalyticsIds(JI, wI).then((JI => {
              II || mI(JI)
            })).catch((II => {
              console.error("Failed to load first party discoverability for the studio leaderboard", II)
            })), () => {
              II = !0
            }
          }), [wI, JI]), rI
        }(BI, mI, lI),
        JJ = null !== BI ? function(II, JI, iI, pI, rI) {
          return II.map(((II, mI) => {
            var EI;
            const wI = pI + mI + 1;
            if ("customGame" === II.type) {
              const JI = II.preview;
              return {
                key: JI.schematicId,
                position: wI,
                thumbnail: (0, CI.jsx)(PI.d, {
                  game: JI
                }),
                name: JI.name,
                owner: II.owner,
                category: JI.gameCategory,
                ccu: JI.ccu,
                favourites: JI.favourites,
                discoverability: (0, kI.k)(JI) ? JI : null,
                url: (0, nI.t)((0, gI.d)(JI.schematicId))
              }
            }
            const MI = II.gameNameWithVariation,
              uI = (0, gI.g)(MI, !0);
            return {
              key: MI,
              position: wI,
              thumbnail: (0, CI.jsx)(yI.c, {
                game: MI
              }),
              name: (0, nI.q)(MI, rI),
              owner: null,
              category: (0, nI.l)(MI),
              ccu: (0, KI.d)(MI, JI),
              favourites: null,
              discoverability: null !== (EI = iI[uI]) && void 0 !== EI ? EI : null,
              url: (0, nI.t)(uI)
            }
          }))
        }(BI, GI, IJ, (aI - 1) * NI, iI) : [],
        iJ = !RI && null === OI,
        pJ = !iJ && !RI && 0 === JJ.length,
        rJ = null !== (JI = null === OI || void 0 === OI ? void 0 : OI.totalPages) && void 0 !== JI ? JI : 1;
      return (0, CI.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, CI.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, CI.jsx)("h1", {
            className: "StudioPageTitle",
            children: iI("studio:leaderboard")
          })
        }), (0, CI.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!zI && (0, CI.jsx)("div", {
            children: iI("studio:leaderboardBanner")
          }), zI && (0, CI.jsx)("div", {
            children: iI("studio:leaderboardDormantBanner")
          }), (0, CI.jsx)("div", {
            children: iI("studio:leaderboardMetricsBanner", {
              days: WI
            })
          })]
        }), lI && (0, CI.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: FI.map((II => (0, CI.jsx)(LI.V, {
            active: SI === II.scope,
            onClick: () => {
              UI({
                scope: II.scope,
                category: dI,
                page: 1
              })
            },
            children: iI(II.title)
          }, II.scope)))
        }), (0, CI.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, CI.jsx)(LI.V, {
            active: null === dI,
            onClick: () => {
              UI({
                scope: SI,
                category: null,
                page: 1
              })
            },
            children: iI("studio:leaderboardAllCategories")
          }), EI.ab.map((II => (0, CI.jsx)(LI.V, {
            active: dI === II,
            onClick: () => {
              UI({
                scope: SI,
                category: II,
                page: 1
              })
            },
            children: (0, EI.rb)(II)
          }, II)))]
        }), iJ && (0, CI.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, CI.jsx)(qI.d, {})
        }), RI && (0, CI.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: iI("studio:failedToLoadLeaderboard")
        }), pJ && (0, CI.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: iI("studio:leaderboardEmpty")
        }), !iJ && !RI && !pJ && (0, CI.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, CI.jsx)(HI.d, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: iI("general:game")
            }, {
              key: "owner",
              header: iI("general:owner")
            }, ...null === dI ? [{
              key: "category",
              header: iI("general:category")
            }] : [], ...lI ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: iI("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: iI("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: iI("studio:leaderboardSessionsPerPlayer")
            }, ...zI ? [] : [{
              key: "ccu",
              header: iI("studio:metricCcu")
            }], {
              key: "favourites",
              header: iI("general:favourites")
            }],
            rows: JJ,
            getRowKey: II => II.key,
            renderRow: II => (0, CI.jsxs)("tr", {
              onClick: () => {
                rI(II.url)
              },
              children: [(0, CI.jsx)(jI, {
                position: II.position
              }), (0, CI.jsx)("td", {
                children: (0, CI.jsx)(yI.e, {
                  thumbnail: II.thumbnail,
                  name: II.name
                })
              }), (0, CI.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === II.owner && "-", null !== II.owner && (0, CI.jsx)(DI.e, {
                  playerSocialPreview: II.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === dI && (0, CI.jsx)("td", {
                children: (0, EI.rb)(II.category)
              }), lI && (0, CI.jsx)(fI, {
                discoverability: II.discoverability
              }), (0, CI.jsx)(oI, {
                discoverability: II.discoverability
              }), !zI && (0, CI.jsx)("td", {
                children: null !== II.ccu ? (0, wI.A)(II.ccu) : "-"
              }), (0, CI.jsx)("td", {
                children: null !== II.favourites ? (0, wI.A)(II.favourites) : "-"
              })]
            })
          })
        }), !RI && (0, CI.jsx)(XI.d, {
          className: "AnimFadeIn",
          page: aI,
          totalPages: rJ,
          onSetPage: II => {
            UI({
              scope: SI,
              category: dI,
              page: II
            })
          }
        })]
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
  9544: (II, JI, iI) => {
    iI.d(JI, {
      e: () => pI
    });
    const pI = {
      1: iI(9546),
      2: iI(9555),
      3: iI(9561)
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
  7961: () => {},
  9546: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9555: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9561: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);