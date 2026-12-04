export const id = 126;
export const ids = [126];
export const modules = {
  6604: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1625),
      uF = IF(1722),
      iF = IF(5310),
      bF = IF(810),
      oF = IF(4338),
      rF = IF(5337),
      GF = IF(1490);

    function kF(FF) {
      let {
        game: cF
      } = FF;
      const IF = (0, bF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        KF = (0, oF.i)(cF, IF),
        kF = (0, iF.f)(KF),
        QF = void 0 !== kF.blurhash;
      return (0, GF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [kF.isLoading && !QF && (0, GF.jsx)(uF.b, {
          loaderType: "Secondary"
        }), !kF.failed && (null !== kF.src || QF) && (0, GF.jsx)("div", {
          className: sF()("SchematicImage", rF.j, {
            SchematicImageFadeIn: kF.fadeIn && !QF
          }),
          style: (0, rF.f)(kF),
          children: (0, GF.jsx)(rF.b, {
            image: kF
          })
        }), kF.failed && (0, GF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, GF.jsx)(AF.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8342: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => lF
    });
    IF(6600);
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(440),
      iF = IF(1277),
      bF = IF(432),
      oF = IF(1274),
      rF = IF(1393),
      GF = IF(1756),
      kF = IF(5365),
      QF = IF(1316),
      YF = IF(6604),
      zF = IF(4070),
      BF = IF(1714),
      JF = IF(5892),
      SF = IF(6609),
      VF = IF(1722),
      tF = IF(1775),
      RF = IF(5886),
      pF = IF(3909),
      fF = IF(6615),
      MF = IF(8218),
      eF = IF(1800),
      DF = IF(1490);
    const LF = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      CF = 25,
      xF = "scope",
      aF = "category",
      qF = "customGames";
    const PF = 7,
      TF = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function dF(FF) {
      let {
        position: cF
      } = FF;
      const IF = MF.c[cF];
      return (0, DF.jsxs)("td", {
        className: AF()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== IF,
          [`StudioLeaderboardTopPosition${cF}`]: void 0 !== IF
        }),
        children: [void 0 !== IF && (0, DF.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: IF,
          alt: ""
        }), cF]
      })
    }

    function XF(FF) {
      let {
        discoverability: cF
      } = FF;
      const {
        playsPerDay: IF,
        avgPlaytimeMinutes: sF,
        retention: AF
      } = null === cF ? TF : (0, kF.l)(cF);
      return (0, DF.jsxs)(KF.Fragment, {
        children: [(0, DF.jsx)("td", {
          children: null !== IF ? (0, kF.e)(IF) : "-"
        }), (0, DF.jsx)("td", {
          children: null !== sF ? (0, kF.g)(sF) : "-"
        }), (0, DF.jsx)("td", {
          children: null !== AF ? (0, kF.i)(AF) : "-"
        })]
      })
    }

    function yF(FF) {
      let {
        discoverability: cF
      } = FF;
      return (0, DF.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === cF || void 0 === cF ? void 0 : cF.engagementScore) ? (0, bF.N)(Math.round(cF.engagementScore)) : "-"
      })
    }

    function lF() {
      var FF, cF;
      const {
        t: IF
      } = (0, rF.F)(), sF = (0, tF.useNavigatePreserveSearch)(), {
        userContext: AF,
        isUserContextUpdating: MF
      } = (0, QF.e)(), TF = (0, pF.k)(), [lF, HF] = (0, RF.o)(), OF = (UF = lF.get(xF), LF.some((FF => FF.scope === UF)) ? UF : qF);
      var UF;
      const hF = function(FF) {
          return uF.cb.includes(FF) ? FF : null
        }(lF.get(aF)),
        mF = (0, RF.f)(lF.get(RF.e)),
        [nF, ZF] = (0, KF.useState)(null),
        [jF, NF] = (0, KF.useState)(!1);

      function wF(FF) {
        HF((cF => {
          (0, RF.j)(cF, xF, FF.scope === qF ? null : FF.scope), (0, RF.j)(cF, aF, FF.category), (0, RF.l)(cF, FF.page)
        }))
      }
      const EF = !MF && AF.playerHasRank("developer"),
        gF = EF && "allGames" === OF,
        WF = EF && "dormantGames" === OF;
      (0, KF.useEffect)((() => {
        if (MF) return;
        let FF = !1;
        return ZF(null), NF(!1), GF.d.getPublishedGamePreviews(AF, {
          searchQuery: null,
          pageNumber: mF,
          pageSize: CF,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== hF ? [hF] : [],
          upAndComing: !1,
          dormantGames: WF,
          sortByEngagementScore: !0,
          firstPartyGameNames: gF ? oF.e : void 0,
          includeOwners: !0
        }).then((cF => {
          FF || ZF(cF)
        })).catch((cF => {
          console.error("Failed to load the studio leaderboard", cF), FF || NF(!0)
        })), () => {
          FF = !0
        }
      }), [MF, gF, WF, hF, mF, AF]);
      const vF = null !== (FF = null === nF || void 0 === nF ? void 0 : nF.results) && void 0 !== FF ? FF : null,
        Fc = function(FF, cF, IF) {
          const [sF, AF] = (0, KF.useState)({}), uF = IF ? (null !== FF && void 0 !== FF ? FF : []).flatMap((FF => "firstPartyGame" === FF.type ? [(0, iF.i)(FF.gameNameWithVariation, !0)] : [])).join(",") : "", bF = (0, KF.useMemo)((() => "" === uF ? [] : uF.split(",")), [uF]);
          return (0, KF.useEffect)((() => {
            if (0 === bF.length) return void AF({});
            let FF = !1;
            return GF.d.getGamesByAnalyticsIds(cF, bF).then((cF => {
              FF || AF(cF)
            })).catch((FF => {
              console.error("Failed to load first party discoverability for the studio leaderboard", FF)
            })), () => {
              FF = !0
            }
          }), [bF, cF]), sF
        }(vF, AF, EF),
        cc = null !== vF ? function(FF, cF, IF, KF, sF) {
          return FF.map(((FF, AF) => {
            var uF;
            const bF = KF + AF + 1;
            if ("customGame" === FF.type) {
              const cF = FF.preview;
              return {
                key: cF.schematicId,
                position: bF,
                thumbnail: (0, DF.jsx)(YF.e, {
                  game: cF
                }),
                name: cF.name,
                owner: FF.owner,
                category: cF.gameCategory,
                ccu: cF.ccu,
                favourites: cF.favourites,
                discoverability: (0, kF.n)(cF) ? cF : null,
                url: (0, eF.t)((0, iF.e)(cF.schematicId))
              }
            }
            const oF = FF.gameNameWithVariation,
              rF = (0, iF.i)(oF, !0);
            return {
              key: oF,
              position: bF,
              thumbnail: (0, DF.jsx)(fF.e, {
                game: oF
              }),
              name: (0, eF.p)(oF, sF),
              owner: null,
              category: (0, eF.g)(oF),
              ccu: (0, pF.b)(oF, cF),
              favourites: null,
              discoverability: null !== (uF = IF[rF]) && void 0 !== uF ? uF : null,
              url: (0, eF.t)(rF)
            }
          }))
        }(vF, TF, Fc, (mF - 1) * CF, IF) : [],
        Ic = !jF && null === nF,
        Kc = !Ic && !jF && 0 === cc.length,
        sc = null !== (cF = null === nF || void 0 === nF ? void 0 : nF.totalPages) && void 0 !== cF ? cF : 1;
      return (0, DF.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, DF.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, DF.jsx)("h1", {
            className: "StudioPageTitle",
            children: IF("studio:leaderboard")
          })
        }), (0, DF.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!WF && (0, DF.jsx)("div", {
            children: IF("studio:leaderboardBanner")
          }), WF && (0, DF.jsx)("div", {
            children: IF("studio:leaderboardDormantBanner")
          }), (0, DF.jsx)("div", {
            children: IF("studio:leaderboardMetricsBanner", {
              days: PF
            })
          })]
        }), EF && (0, DF.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: LF.map((FF => (0, DF.jsx)(BF.T, {
            active: OF === FF.scope,
            onClick: () => {
              wF({
                scope: FF.scope,
                category: hF,
                page: 1
              })
            },
            children: IF(FF.title)
          }, FF.scope)))
        }), (0, DF.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, DF.jsx)(BF.T, {
            active: null === hF,
            onClick: () => {
              wF({
                scope: OF,
                category: null,
                page: 1
              })
            },
            children: IF("studio:leaderboardAllCategories")
          }), uF.cb.map((FF => (0, DF.jsx)(BF.T, {
            active: hF === FF,
            onClick: () => {
              wF({
                scope: OF,
                category: FF,
                page: 1
              })
            },
            children: (0, uF.mb)(FF)
          }, FF)))]
        }), Ic && (0, DF.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, DF.jsx)(VF.b, {})
        }), jF && (0, DF.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: IF("studio:failedToLoadLeaderboard")
        }), Kc && (0, DF.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: IF("studio:leaderboardEmpty")
        }), !Ic && !jF && !Kc && (0, DF.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, DF.jsx)(SF.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: IF("general:game")
            }, {
              key: "owner",
              header: IF("general:owner")
            }, ...null === hF ? [{
              key: "category",
              header: IF("general:category")
            }] : [], ...EF ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: IF("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: IF("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: IF("studio:leaderboardSessionsPerPlayer")
            }, ...WF ? [] : [{
              key: "ccu",
              header: IF("studio:metricCcu")
            }], {
              key: "favourites",
              header: IF("general:favourites")
            }],
            rows: cc,
            getRowKey: FF => FF.key,
            renderRow: FF => (0, DF.jsxs)("tr", {
              onClick: () => {
                sF(FF.url)
              },
              children: [(0, DF.jsx)(dF, {
                position: FF.position
              }), (0, DF.jsx)("td", {
                children: (0, DF.jsx)(fF.f, {
                  thumbnail: FF.thumbnail,
                  name: FF.name
                })
              }), (0, DF.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === FF.owner && "-", null !== FF.owner && (0, DF.jsx)(zF.f, {
                  playerSocialPreview: FF.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === hF && (0, DF.jsx)("td", {
                children: (0, uF.mb)(FF.category)
              }), EF && (0, DF.jsx)(yF, {
                discoverability: FF.discoverability
              }), (0, DF.jsx)(XF, {
                discoverability: FF.discoverability
              }), !WF && (0, DF.jsx)("td", {
                children: null !== FF.ccu ? (0, bF.N)(FF.ccu) : "-"
              }), (0, DF.jsx)("td", {
                children: null !== FF.favourites ? (0, bF.N)(FF.favourites) : "-"
              })]
            })
          })
        }), !jF && (0, DF.jsx)(JF.e, {
          className: "AnimFadeIn",
          page: mF,
          totalPages: sc,
          onSetPage: FF => {
            wF({
              scope: OF,
              category: hF,
              page: FF
            })
          }
        })]
      })
    }
  },
  6615: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      f: () => AF
    });
    var KF = IF(1800),
      sF = IF(1490);

    function AF(FF) {
      let {
        thumbnail: cF,
        name: IF
      } = FF;
      return (0, sF.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, sF.jsx)("div", {
          className: "StudioTableThumbnail",
          children: cF
        }), (0, sF.jsx)("span", {
          className: "StudioTableGameName",
          children: IF
        })]
      })
    }

    function uF(FF) {
      let {
        game: cF
      } = FF;
      return (0, sF.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, KF.l)(cF),
        alt: ""
      })
    }
  },
  8218: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    const KF = {
      1: IF(8226),
      2: IF(8231),
      3: IF(8239)
    }
  },
  6609: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => iF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(1490);

    function iF(FF) {
      let {
        columns: cF,
        rows: IF,
        getRowKey: sF,
        renderRow: iF,
        className: bF
      } = FF;
      return (0, uF.jsxs)("table", {
        className: AF()("Table", bF),
        children: [(0, uF.jsx)("thead", {
          children: (0, uF.jsx)("tr", {
            children: cF.map((FF => (0, uF.jsx)("th", {
              children: FF.header
            }, FF.key)))
          })
        }), (0, uF.jsx)("tbody", {
          children: IF.map(((FF, cF) => (0, uF.jsx)(KF.Fragment, {
            children: iF(FF, cF)
          }, sF(FF))))
        })]
      })
    }
  },
  6600: () => {},
  8226: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8231: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8239: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);