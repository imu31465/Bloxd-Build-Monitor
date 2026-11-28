export const id = 117;
export const ids = [117];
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
  7594: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => uJ
    });
    cJ(5782);
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(365),
      PJ = cJ(1091),
      xJ = cJ(1247),
      FJ = cJ(1078),
      iJ = cJ(1201),
      hJ = cJ(1591),
      SJ = cJ(4882),
      RJ = cJ(1138),
      CJ = cJ(5787),
      tJ = cJ(3768),
      gJ = cJ(1536),
      pJ = cJ(5381),
      qJ = cJ(5791),
      jJ = cJ(1400),
      IJ = cJ(1610),
      wJ = cJ(5375),
      LJ = cJ(3637),
      AJ = cJ(5796),
      bJ = cJ(7486),
      EJ = cJ(1637),
      HJ = cJ(1317);
    const aJ = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      vJ = 25,
      zJ = "scope",
      QJ = "category",
      VJ = "customGames";
    const GJ = 7,
      kJ = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function dJ(JJ) {
      let {
        position: ZJ
      } = JJ;
      const cJ = bJ.e[ZJ];
      return (0, HJ.jsxs)("td", {
        className: nJ()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== cJ,
          [`StudioLeaderboardTopPosition${ZJ}`]: void 0 !== cJ
        }),
        children: [void 0 !== cJ && (0, HJ.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: cJ,
          alt: ""
        }), ZJ]
      })
    }

    function MJ(JJ) {
      let {
        discoverability: ZJ
      } = JJ;
      const {
        playsPerDay: cJ,
        avgPlaytimeMinutes: sJ,
        retention: nJ
      } = null === ZJ ? kJ : (0, SJ.l)(ZJ);
      return (0, HJ.jsxs)(eJ.Fragment, {
        children: [(0, HJ.jsx)("td", {
          children: null !== cJ ? (0, SJ.d)(cJ) : "-"
        }), (0, HJ.jsx)("td", {
          children: null !== sJ ? (0, SJ.f)(sJ) : "-"
        }), (0, HJ.jsx)("td", {
          children: null !== nJ ? (0, SJ.j)(nJ) : "-"
        })]
      })
    }

    function YJ(JJ) {
      let {
        discoverability: ZJ
      } = JJ;
      return (0, HJ.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === ZJ || void 0 === ZJ ? void 0 : ZJ.engagementScore) ? (0, xJ.N)(Math.round(ZJ.engagementScore)) : "-"
      })
    }

    function uJ() {
      var JJ, ZJ;
      const {
        t: cJ
      } = (0, iJ.y)(), sJ = (0, IJ.useNavigatePreserveSearch)(), {
        userContext: nJ,
        isUserContextUpdating: bJ
      } = (0, RJ.b)(), kJ = (0, LJ.p)(), [uJ, OJ] = (0, wJ.k)(), KJ = (lJ = uJ.get(zJ), aJ.some((JJ => JJ.scope === lJ)) ? lJ : VJ);
      var lJ;
      const NJ = function(JJ) {
          return WJ.U.includes(JJ) ? JJ : null
        }(uJ.get(QJ)),
        yJ = (0, wJ.f)(uJ.get(wJ.d)),
        [DJ, BJ] = (0, eJ.useState)(null),
        [rJ, mJ] = (0, eJ.useState)(!1);

      function fJ(JJ) {
        OJ((ZJ => {
          (0, wJ.g)(ZJ, zJ, JJ.scope === VJ ? null : JJ.scope), (0, wJ.g)(ZJ, QJ, JJ.category), (0, wJ.h)(ZJ, JJ.page)
        }))
      }
      const XJ = !bJ && nJ.playerHasRank("developer"),
        UJ = XJ && "allGames" === KJ,
        TJ = XJ && "dormantGames" === KJ;
      (0, eJ.useEffect)((() => {
        if (bJ) return;
        let JJ = !1;
        return BJ(null), mJ(!1), hJ.b.getPublishedGamePreviews(nJ, {
          searchQuery: null,
          pageNumber: yJ,
          pageSize: vJ,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== NJ ? [NJ] : [],
          upAndComing: !1,
          dormantGames: TJ,
          sortByEngagementScore: !0,
          firstPartyGameNames: UJ ? FJ.d : void 0,
          includeOwners: !0
        }).then((ZJ => {
          JJ || BJ(ZJ)
        })).catch((ZJ => {
          console.error("Failed to load the studio leaderboard", ZJ), JJ || mJ(!0)
        })), () => {
          JJ = !0
        }
      }), [bJ, UJ, TJ, NJ, yJ, nJ]);
      const oJ = null !== (JJ = null === DJ || void 0 === DJ ? void 0 : DJ.results) && void 0 !== JJ ? JJ : null,
        JZ = function(JJ, ZJ, cJ) {
          const [sJ, nJ] = (0, eJ.useState)({}), WJ = cJ ? (null !== JJ && void 0 !== JJ ? JJ : []).flatMap((JJ => "firstPartyGame" === JJ.type ? [(0, PJ.g)(JJ.gameNameWithVariation, !0)] : [])).join(",") : "", xJ = (0, eJ.useMemo)((() => "" === WJ ? [] : WJ.split(",")), [WJ]);
          return (0, eJ.useEffect)((() => {
            if (0 === xJ.length) return void nJ({});
            let JJ = !1;
            return hJ.b.getGamesByAnalyticsIds(ZJ, xJ).then((ZJ => {
              JJ || nJ(ZJ)
            })).catch((JJ => {
              console.error("Failed to load first party discoverability for the studio leaderboard", JJ)
            })), () => {
              JJ = !0
            }
          }), [xJ, ZJ]), sJ
        }(oJ, nJ, XJ),
        ZZ = null !== oJ ? function(JJ, ZJ, cJ, eJ, sJ) {
          return JJ.map(((JJ, nJ) => {
            var WJ;
            const xJ = eJ + nJ + 1;
            if ("customGame" === JJ.type) {
              const ZJ = JJ.preview;
              return {
                key: ZJ.schematicId,
                position: xJ,
                thumbnail: (0, HJ.jsx)(CJ.d, {
                  game: ZJ
                }),
                name: ZJ.name,
                owner: JJ.owner,
                category: ZJ.gameCategory,
                ccu: ZJ.ccu,
                favourites: ZJ.favourites,
                discoverability: (0, SJ.n)(ZJ) ? ZJ : null,
                url: (0, EJ.q)((0, PJ.d)(ZJ.schematicId))
              }
            }
            const FJ = JJ.gameNameWithVariation,
              iJ = (0, PJ.g)(FJ, !0);
            return {
              key: FJ,
              position: xJ,
              thumbnail: (0, HJ.jsx)(AJ.c, {
                game: FJ
              }),
              name: (0, EJ.n)(FJ, sJ),
              owner: null,
              category: (0, EJ.f)(FJ),
              ccu: (0, LJ.d)(FJ, ZJ),
              favourites: null,
              discoverability: null !== (WJ = cJ[iJ]) && void 0 !== WJ ? WJ : null,
              url: (0, EJ.q)(iJ)
            }
          }))
        }(oJ, kJ, JZ, (yJ - 1) * vJ, cJ) : [],
        cZ = !rJ && null === DJ,
        eZ = !cZ && !rJ && 0 === ZZ.length,
        sZ = null !== (ZJ = null === DJ || void 0 === DJ ? void 0 : DJ.totalPages) && void 0 !== ZJ ? ZJ : 1;
      return (0, HJ.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, HJ.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, HJ.jsx)("h1", {
            className: "StudioPageTitle",
            children: cJ("studio:leaderboard")
          })
        }), (0, HJ.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!TJ && (0, HJ.jsx)("div", {
            children: cJ("studio:leaderboardBanner")
          }), TJ && (0, HJ.jsx)("div", {
            children: cJ("studio:leaderboardDormantBanner")
          }), (0, HJ.jsx)("div", {
            children: cJ("studio:leaderboardMetricsBanner", {
              days: GJ
            })
          })]
        }), XJ && (0, HJ.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: aJ.map((JJ => (0, HJ.jsx)(gJ.X, {
            active: KJ === JJ.scope,
            onClick: () => {
              fJ({
                scope: JJ.scope,
                category: NJ,
                page: 1
              })
            },
            children: cJ(JJ.title)
          }, JJ.scope)))
        }), (0, HJ.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, HJ.jsx)(gJ.X, {
            active: null === NJ,
            onClick: () => {
              fJ({
                scope: KJ,
                category: null,
                page: 1
              })
            },
            children: cJ("studio:leaderboardAllCategories")
          }), WJ.U.map((JJ => (0, HJ.jsx)(gJ.X, {
            active: NJ === JJ,
            onClick: () => {
              fJ({
                scope: KJ,
                category: JJ,
                page: 1
              })
            },
            children: (0, WJ.gb)(JJ)
          }, JJ)))]
        }), cZ && (0, HJ.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, HJ.jsx)(jJ.d, {})
        }), rJ && (0, HJ.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: cJ("studio:failedToLoadLeaderboard")
        }), eZ && (0, HJ.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: cJ("studio:leaderboardEmpty")
        }), !cZ && !rJ && !eZ && (0, HJ.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, HJ.jsx)(qJ.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: cJ("general:game")
            }, {
              key: "owner",
              header: cJ("general:owner")
            }, ...null === NJ ? [{
              key: "category",
              header: cJ("general:category")
            }] : [], ...XJ ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: cJ("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: cJ("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: cJ("studio:leaderboardSessionsPerPlayer")
            }, ...TJ ? [] : [{
              key: "ccu",
              header: cJ("studio:metricCcu")
            }], {
              key: "favourites",
              header: cJ("general:favourites")
            }],
            rows: ZZ,
            getRowKey: JJ => JJ.key,
            renderRow: JJ => (0, HJ.jsxs)("tr", {
              onClick: () => {
                sJ(JJ.url)
              },
              children: [(0, HJ.jsx)(dJ, {
                position: JJ.position
              }), (0, HJ.jsx)("td", {
                children: (0, HJ.jsx)(AJ.d, {
                  thumbnail: JJ.thumbnail,
                  name: JJ.name
                })
              }), (0, HJ.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === JJ.owner && "-", null !== JJ.owner && (0, HJ.jsx)(tJ.f, {
                  playerSocialPreview: JJ.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === NJ && (0, HJ.jsx)("td", {
                children: (0, WJ.gb)(JJ.category)
              }), XJ && (0, HJ.jsx)(YJ, {
                discoverability: JJ.discoverability
              }), (0, HJ.jsx)(MJ, {
                discoverability: JJ.discoverability
              }), !TJ && (0, HJ.jsx)("td", {
                children: null !== JJ.ccu ? (0, xJ.N)(JJ.ccu) : "-"
              }), (0, HJ.jsx)("td", {
                children: null !== JJ.favourites ? (0, xJ.N)(JJ.favourites) : "-"
              })]
            })
          })
        }), !rJ && (0, HJ.jsx)(pJ.d, {
          className: "AnimFadeIn",
          page: yJ,
          totalPages: sZ,
          onSetPage: JJ => {
            fJ({
              scope: KJ,
              category: NJ,
              page: JJ
            })
          }
        })]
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
  7486: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    const eJ = {
      1: cJ(7492),
      2: cJ(7495),
      3: cJ(7502)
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
  5782: () => {},
  7492: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  7495: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  7502: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);