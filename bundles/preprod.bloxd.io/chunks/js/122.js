export const id = 122;
export const ids = [122];
export const modules = {
  6171: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => gF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1550),
      WF = pF(1545),
      tF = pF(5129),
      KF = pF(121),
      zF = pF(5176),
      CF = pF(5159),
      qF = pF(1429);

    function gF(FF) {
      let {
        game: jF
      } = FF;
      const pF = (0, KF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        HF = (0, zF.f)(jF, pF),
        gF = (0, tF.e)(HF),
        iF = void 0 !== gF.blurhash;
      return (0, qF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [gF.isLoading && !iF && (0, qF.jsx)(WF.b, {
          loaderType: "Secondary"
        }), !gF.failed && (null !== gF.src || iF) && (0, qF.jsx)("div", {
          className: oF()("SchematicImage", CF.g, {
            SchematicImageFadeIn: gF.fadeIn && !iF
          }),
          style: (0, CF.e)(gF),
          children: (0, qF.jsx)(CF.d, {
            image: gF
          })
        }), gF.failed && (0, qF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, qF.jsx)(vF.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7838: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => dF
    });
    pF(6167);
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(344),
      tF = pF(1218),
      KF = pF(1348),
      zF = pF(1192),
      CF = pF(1314),
      qF = pF(1712),
      gF = pF(5187),
      iF = pF(1247),
      lF = pF(6171),
      sF = pF(3850),
      ZF = pF(1665),
      yF = pF(5723),
      JF = pF(6179),
      RF = pF(1545),
      DF = pF(1730),
      hF = pF(5716),
      bF = pF(3716),
      OF = pF(6186),
      YF = pF(7697),
      XF = pF(1759),
      QF = pF(1429);
    const mF = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      IF = 25,
      MF = "scope",
      TF = "category",
      LF = "customGames";
    const xF = 7,
      fF = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function aF(FF) {
      let {
        position: jF
      } = FF;
      const pF = YF.b[jF];
      return (0, QF.jsxs)("td", {
        className: vF()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== pF,
          [`StudioLeaderboardTopPosition${jF}`]: void 0 !== pF
        }),
        children: [void 0 !== pF && (0, QF.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: pF,
          alt: ""
        }), jF]
      })
    }

    function VF(FF) {
      let {
        discoverability: jF
      } = FF;
      const {
        playsPerDay: pF,
        avgPlaytimeMinutes: oF,
        retention: vF
      } = null === jF ? fF : (0, gF.i)(jF);
      return (0, QF.jsxs)(HF.Fragment, {
        children: [(0, QF.jsx)("td", {
          children: null !== pF ? (0, gF.b)(pF) : "-"
        }), (0, QF.jsx)("td", {
          children: null !== oF ? (0, gF.e)(oF) : "-"
        }), (0, QF.jsx)("td", {
          children: null !== vF ? (0, gF.h)(vF) : "-"
        })]
      })
    }

    function EF(FF) {
      let {
        discoverability: jF
      } = FF;
      return (0, QF.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === jF || void 0 === jF ? void 0 : jF.engagementScore) ? (0, KF.R)(Math.round(jF.engagementScore)) : "-"
      })
    }

    function dF() {
      var FF, jF;
      const {
        t: pF
      } = (0, CF.C)(), oF = (0, DF.useNavigatePreserveSearch)(), {
        userContext: vF,
        isUserContextUpdating: YF
      } = (0, iF.c)(), fF = (0, bF.m)(), [dF, nF] = (0, hF.l)(), BF = (AF = dF.get(MF), mF.some((FF => FF.scope === AF)) ? AF : LF);
      var AF;
      const UF = function(FF) {
          return WF.X.includes(FF) ? FF : null
        }(dF.get(TF)),
        eF = (0, hF.d)(dF.get(hF.c)),
        [GF, SF] = (0, HF.useState)(null),
        [wF, cF] = (0, HF.useState)(!1);

      function uF(FF) {
        nF((jF => {
          (0, hF.h)(jF, MF, FF.scope === LF ? null : FF.scope), (0, hF.h)(jF, TF, FF.category), (0, hF.k)(jF, FF.page)
        }))
      }
      const rF = !YF && vF.playerHasRank("developer"),
        kF = rF && "allGames" === BF,
        PF = rF && "dormantGames" === BF;
      (0, HF.useEffect)((() => {
        if (YF) return;
        let FF = !1;
        return SF(null), cF(!1), qF.e.getPublishedGamePreviews(vF, {
          searchQuery: null,
          pageNumber: eF,
          pageSize: IF,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== UF ? [UF] : [],
          upAndComing: !1,
          dormantGames: PF,
          sortByEngagementScore: !0,
          firstPartyGameNames: kF ? zF.e : void 0,
          includeOwners: !0
        }).then((jF => {
          FF || SF(jF)
        })).catch((jF => {
          console.error("Failed to load the studio leaderboard", jF), FF || cF(!0)
        })), () => {
          FF = !0
        }
      }), [YF, kF, PF, UF, eF, vF]);
      const NF = null !== (FF = null === GF || void 0 === GF ? void 0 : GF.results) && void 0 !== FF ? FF : null,
        Fj = function(FF, jF, pF) {
          const [oF, vF] = (0, HF.useState)({}), WF = pF ? (null !== FF && void 0 !== FF ? FF : []).flatMap((FF => "firstPartyGame" === FF.type ? [(0, tF.d)(FF.gameNameWithVariation, !0)] : [])).join(",") : "", KF = (0, HF.useMemo)((() => "" === WF ? [] : WF.split(",")), [WF]);
          return (0, HF.useEffect)((() => {
            if (0 === KF.length) return void vF({});
            let FF = !1;
            return qF.e.getGamesByAnalyticsIds(jF, KF).then((jF => {
              FF || vF(jF)
            })).catch((FF => {
              console.error("Failed to load first party discoverability for the studio leaderboard", FF)
            })), () => {
              FF = !0
            }
          }), [KF, jF]), oF
        }(NF, vF, rF),
        jj = null !== NF ? function(FF, jF, pF, HF, oF) {
          return FF.map(((FF, vF) => {
            var WF;
            const KF = HF + vF + 1;
            if ("customGame" === FF.type) {
              const jF = FF.preview;
              return {
                key: jF.schematicId,
                position: KF,
                thumbnail: (0, QF.jsx)(lF.c, {
                  game: jF
                }),
                name: jF.name,
                owner: FF.owner,
                category: jF.gameCategory,
                ccu: jF.ccu,
                favourites: jF.favourites,
                discoverability: (0, gF.j)(jF) ? jF : null,
                url: (0, XF.q)((0, tF.c)(jF.schematicId))
              }
            }
            const zF = FF.gameNameWithVariation,
              CF = (0, tF.d)(zF, !0);
            return {
              key: zF,
              position: KF,
              thumbnail: (0, QF.jsx)(OF.b, {
                game: zF
              }),
              name: (0, XF.o)(zF, oF),
              owner: null,
              category: (0, XF.h)(zF),
              ccu: (0, bF.c)(zF, jF),
              favourites: null,
              discoverability: null !== (WF = pF[CF]) && void 0 !== WF ? WF : null,
              url: (0, XF.q)(CF)
            }
          }))
        }(NF, fF, Fj, (eF - 1) * IF, pF) : [],
        pj = !wF && null === GF,
        Hj = !pj && !wF && 0 === jj.length,
        oj = null !== (jF = null === GF || void 0 === GF ? void 0 : GF.totalPages) && void 0 !== jF ? jF : 1;
      return (0, QF.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, QF.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, QF.jsx)("h1", {
            className: "StudioPageTitle",
            children: pF("studio:leaderboard")
          })
        }), (0, QF.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!PF && (0, QF.jsx)("div", {
            children: pF("studio:leaderboardBanner")
          }), PF && (0, QF.jsx)("div", {
            children: pF("studio:leaderboardDormantBanner")
          }), (0, QF.jsx)("div", {
            children: pF("studio:leaderboardMetricsBanner", {
              days: xF
            })
          })]
        }), rF && (0, QF.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: mF.map((FF => (0, QF.jsx)(ZF.O, {
            active: BF === FF.scope,
            onClick: () => {
              uF({
                scope: FF.scope,
                category: UF,
                page: 1
              })
            },
            children: pF(FF.title)
          }, FF.scope)))
        }), (0, QF.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, QF.jsx)(ZF.O, {
            active: null === UF,
            onClick: () => {
              uF({
                scope: BF,
                category: null,
                page: 1
              })
            },
            children: pF("studio:leaderboardAllCategories")
          }), WF.X.map((FF => (0, QF.jsx)(ZF.O, {
            active: UF === FF,
            onClick: () => {
              uF({
                scope: BF,
                category: FF,
                page: 1
              })
            },
            children: (0, WF.fb)(FF)
          }, FF)))]
        }), pj && (0, QF.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, QF.jsx)(RF.b, {})
        }), wF && (0, QF.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: pF("studio:failedToLoadLeaderboard")
        }), Hj && (0, QF.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: pF("studio:leaderboardEmpty")
        }), !pj && !wF && !Hj && (0, QF.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, QF.jsx)(JF.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: pF("general:game")
            }, {
              key: "owner",
              header: pF("general:owner")
            }, ...null === UF ? [{
              key: "category",
              header: pF("general:category")
            }] : [], ...rF ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: pF("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: pF("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: pF("studio:leaderboardSessionsPerPlayer")
            }, ...PF ? [] : [{
              key: "ccu",
              header: pF("studio:metricCcu")
            }], {
              key: "favourites",
              header: pF("general:favourites")
            }],
            rows: jj,
            getRowKey: FF => FF.key,
            renderRow: FF => (0, QF.jsxs)("tr", {
              onClick: () => {
                oF(FF.url)
              },
              children: [(0, QF.jsx)(aF, {
                position: FF.position
              }), (0, QF.jsx)("td", {
                children: (0, QF.jsx)(OF.f, {
                  thumbnail: FF.thumbnail,
                  name: FF.name
                })
              }), (0, QF.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === FF.owner && "-", null !== FF.owner && (0, QF.jsx)(sF.d, {
                  playerSocialPreview: FF.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === UF && (0, QF.jsx)("td", {
                children: (0, WF.fb)(FF.category)
              }), rF && (0, QF.jsx)(EF, {
                discoverability: FF.discoverability
              }), (0, QF.jsx)(VF, {
                discoverability: FF.discoverability
              }), !PF && (0, QF.jsx)("td", {
                children: null !== FF.ccu ? (0, KF.R)(FF.ccu) : "-"
              }), (0, QF.jsx)("td", {
                children: null !== FF.favourites ? (0, KF.R)(FF.favourites) : "-"
              })]
            })
          })
        }), !wF && (0, QF.jsx)(yF.c, {
          className: "AnimFadeIn",
          page: eF,
          totalPages: oj,
          onSetPage: FF => {
            uF({
              scope: BF,
              category: UF,
              page: FF
            })
          }
        })]
      })
    }
  },
  6186: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF,
      f: () => vF
    });
    var HF = pF(1759),
      oF = pF(1429);

    function vF(FF) {
      let {
        thumbnail: jF,
        name: pF
      } = FF;
      return (0, oF.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, oF.jsx)("div", {
          className: "StudioTableThumbnail",
          children: jF
        }), (0, oF.jsx)("span", {
          className: "StudioTableGameName",
          children: pF
        })]
      })
    }

    function WF(FF) {
      let {
        game: jF
      } = FF;
      return (0, oF.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, HF.k)(jF),
        alt: ""
      })
    }
  },
  7697: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    const HF = {
      1: pF(7704),
      2: pF(7713),
      3: pF(7722)
    }
  },
  6179: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(1429);

    function tF(FF) {
      let {
        columns: jF,
        rows: pF,
        getRowKey: oF,
        renderRow: tF,
        className: KF
      } = FF;
      return (0, WF.jsxs)("table", {
        className: vF()("Table", KF),
        children: [(0, WF.jsx)("thead", {
          children: (0, WF.jsx)("tr", {
            children: jF.map((FF => (0, WF.jsx)("th", {
              children: FF.header
            }, FF.key)))
          })
        }), (0, WF.jsx)("tbody", {
          children: pF.map(((FF, jF) => (0, WF.jsx)(HF.Fragment, {
            children: tF(FF, jF)
          }, oF(FF))))
        })]
      })
    }
  },
  6167: () => {},
  7704: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  7713: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  7722: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);