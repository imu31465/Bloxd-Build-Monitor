export const id = 130;
export const ids = [130];
export const modules = {
  6957: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1706),
      SP = RP(1797),
      GP = RP(4639),
      lP = RP(832),
      wP = RP(4610),
      IP = RP(5716),
      gP = RP(1536);

    function jP(PP) {
      let {
        game: JP
      } = PP;
      const RP = (0, lP.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AP = (0, wP.d)(JP, RP),
        jP = (0, GP.f)(AP),
        vP = void 0 !== jP.blurhash;
      return (0, gP.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [jP.isLoading && !vP && (0, gP.jsx)(SP.b, {
          loaderType: "Secondary"
        }), !jP.failed && (null !== jP.src || vP) && (0, gP.jsx)("div", {
          className: fP()("SchematicImage", IP.j, {
            SchematicImageFadeIn: jP.fadeIn && !vP
          }),
          style: (0, IP.f)(jP),
          children: (0, gP.jsx)(IP.e, {
            image: jP
          })
        }), jP.failed && (0, gP.jsx)("div", {
          className: "SchematicImageError",
          children: (0, gP.jsx)(sP.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8607: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => kP
    });
    RP(6949);
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(445),
      GP = RP(1316),
      lP = RP(433),
      wP = RP(1314),
      IP = RP(1442),
      gP = RP(1843),
      jP = RP(5734),
      vP = RP(1357),
      yP = RP(6957),
      zP = RP(4418),
      pP = RP(1784),
      xP = RP(6218),
      LP = RP(6963),
      HP = RP(1797),
      ZP = RP(1857),
      nP = RP(6212),
      DP = RP(4088),
      TP = RP(6968),
      hP = RP(8481),
      aP = RP(1890),
      YP = RP(1536);
    const iP = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      WP = 25,
      mP = "scope",
      OP = "category",
      rP = "customGames";
    const XP = 7,
      oP = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function NP(PP) {
      let {
        position: JP
      } = PP;
      const RP = hP.d[JP];
      return (0, YP.jsxs)("td", {
        className: sP()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== RP,
          [`StudioLeaderboardTopPosition${JP}`]: void 0 !== RP
        }),
        children: [void 0 !== RP && (0, YP.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: RP,
          alt: ""
        }), JP]
      })
    }

    function cP(PP) {
      let {
        discoverability: JP
      } = PP;
      const {
        playsPerDay: RP,
        avgPlaytimeMinutes: fP,
        retention: sP
      } = null === JP ? oP : (0, jP.h)(JP);
      return (0, YP.jsxs)(AP.Fragment, {
        children: [(0, YP.jsx)("td", {
          children: null !== RP ? (0, jP.d)(RP) : "-"
        }), (0, YP.jsx)("td", {
          children: null !== fP ? (0, jP.f)(fP) : "-"
        }), (0, YP.jsx)("td", {
          children: null !== sP ? (0, jP.g)(sP) : "-"
        })]
      })
    }

    function FP(PP) {
      let {
        discoverability: JP
      } = PP;
      return (0, YP.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === JP || void 0 === JP ? void 0 : JP.engagementScore) ? (0, lP.X)(Math.round(JP.engagementScore)) : "-"
      })
    }

    function kP() {
      var PP, JP;
      const {
        t: RP
      } = (0, IP.A)(), fP = (0, ZP.useNavigatePreserveSearch)(), {
        userContext: sP,
        isUserContextUpdating: hP
      } = (0, vP.e)(), oP = (0, DP.l)(), [kP, qP] = (0, nP.q)(), eP = (dP = kP.get(mP), iP.some((PP => PP.scope === dP)) ? dP : rP);
      var dP;
      const KP = function(PP) {
          return SP.cb.includes(PP) ? PP : null
        }(kP.get(OP)),
        BP = (0, nP.h)(kP.get(nP.e)),
        [QP, CP] = (0, AP.useState)(null),
        [MP, UP] = (0, AP.useState)(!1);

      function tP(PP) {
        qP((JP => {
          (0, nP.i)(JP, mP, PP.scope === rP ? null : PP.scope), (0, nP.i)(JP, OP, PP.category), (0, nP.m)(JP, PP.page)
        }))
      }
      const bP = !hP && sP.playerHasRank("developer"),
        VP = bP && "allGames" === eP,
        EP = bP && "dormantGames" === eP;
      (0, AP.useEffect)((() => {
        if (hP) return;
        let PP = !1;
        return CP(null), UP(!1), gP.e.getPublishedGamePreviews(sP, {
          searchQuery: null,
          pageNumber: BP,
          pageSize: WP,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== KP ? [KP] : [],
          upAndComing: !1,
          dormantGames: EP,
          sortByEngagementScore: !0,
          firstPartyGameNames: VP ? wP.d : void 0,
          includeOwners: !0
        }).then((JP => {
          PP || CP(JP)
        })).catch((JP => {
          console.error("Failed to load the studio leaderboard", JP), PP || UP(!0)
        })), () => {
          PP = !0
        }
      }), [hP, VP, EP, KP, BP, sP]);
      const uP = null !== (PP = null === QP || void 0 === QP ? void 0 : QP.results) && void 0 !== PP ? PP : null,
        PJ = function(PP, JP, RP) {
          const [fP, sP] = (0, AP.useState)({}), SP = RP ? (null !== PP && void 0 !== PP ? PP : []).flatMap((PP => "firstPartyGame" === PP.type ? [(0, GP.f)(PP.gameNameWithVariation, !0)] : [])).join(",") : "", lP = (0, AP.useMemo)((() => "" === SP ? [] : SP.split(",")), [SP]);
          return (0, AP.useEffect)((() => {
            if (0 === lP.length) return void sP({});
            let PP = !1;
            return gP.e.getGamesByAnalyticsIds(JP, lP).then((JP => {
              PP || sP(JP)
            })).catch((PP => {
              console.error("Failed to load first party discoverability for the studio leaderboard", PP)
            })), () => {
              PP = !0
            }
          }), [lP, JP]), fP
        }(uP, sP, bP),
        JJ = null !== uP ? function(PP, JP, RP, AP, fP) {
          return PP.map(((PP, sP) => {
            var SP;
            const lP = AP + sP + 1;
            if ("customGame" === PP.type) {
              const JP = PP.preview;
              return {
                key: JP.schematicId,
                position: lP,
                thumbnail: (0, YP.jsx)(yP.e, {
                  game: JP
                }),
                name: JP.name,
                owner: PP.owner,
                category: JP.gameCategory,
                ccu: JP.ccu,
                favourites: JP.favourites,
                discoverability: (0, jP.i)(JP) ? JP : null,
                url: (0, aP.v)((0, GP.c)(JP.schematicId))
              }
            }
            const wP = PP.gameNameWithVariation,
              IP = (0, GP.f)(wP, !0);
            return {
              key: wP,
              position: lP,
              thumbnail: (0, YP.jsx)(TP.b, {
                game: wP
              }),
              name: (0, aP.r)(wP, fP),
              owner: null,
              category: (0, aP.k)(wP),
              ccu: (0, DP.c)(wP, JP),
              favourites: null,
              discoverability: null !== (SP = RP[IP]) && void 0 !== SP ? SP : null,
              url: (0, aP.v)(IP)
            }
          }))
        }(uP, oP, PJ, (BP - 1) * WP, RP) : [],
        RJ = !MP && null === QP,
        AJ = !RJ && !MP && 0 === JJ.length,
        fJ = null !== (JP = null === QP || void 0 === QP ? void 0 : QP.totalPages) && void 0 !== JP ? JP : 1;
      return (0, YP.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, YP.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, YP.jsx)("h1", {
            className: "StudioPageTitle",
            children: RP("studio:leaderboard")
          })
        }), (0, YP.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!EP && (0, YP.jsx)("div", {
            children: RP("studio:leaderboardBanner")
          }), EP && (0, YP.jsx)("div", {
            children: RP("studio:leaderboardDormantBanner")
          }), (0, YP.jsx)("div", {
            children: RP("studio:leaderboardMetricsBanner", {
              days: XP
            })
          })]
        }), bP && (0, YP.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: iP.map((PP => (0, YP.jsx)(pP.O, {
            active: eP === PP.scope,
            onClick: () => {
              tP({
                scope: PP.scope,
                category: KP,
                page: 1
              })
            },
            children: RP(PP.title)
          }, PP.scope)))
        }), (0, YP.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, YP.jsx)(pP.O, {
            active: null === KP,
            onClick: () => {
              tP({
                scope: eP,
                category: null,
                page: 1
              })
            },
            children: RP("studio:leaderboardAllCategories")
          }), SP.cb.map((PP => (0, YP.jsx)(pP.O, {
            active: KP === PP,
            onClick: () => {
              tP({
                scope: eP,
                category: PP,
                page: 1
              })
            },
            children: (0, SP.qb)(PP)
          }, PP)))]
        }), RJ && (0, YP.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, YP.jsx)(HP.b, {})
        }), MP && (0, YP.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: RP("studio:failedToLoadLeaderboard")
        }), AJ && (0, YP.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: RP("studio:leaderboardEmpty")
        }), !RJ && !MP && !AJ && (0, YP.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, YP.jsx)(LP.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: RP("general:game")
            }, {
              key: "owner",
              header: RP("general:owner")
            }, ...null === KP ? [{
              key: "category",
              header: RP("general:category")
            }] : [], ...bP ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: RP("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: RP("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: RP("studio:leaderboardSessionsPerPlayer")
            }, ...EP ? [] : [{
              key: "ccu",
              header: RP("studio:metricCcu")
            }], {
              key: "favourites",
              header: RP("general:favourites")
            }],
            rows: JJ,
            getRowKey: PP => PP.key,
            renderRow: PP => (0, YP.jsxs)("tr", {
              onClick: () => {
                fP(PP.url)
              },
              children: [(0, YP.jsx)(NP, {
                position: PP.position
              }), (0, YP.jsx)("td", {
                children: (0, YP.jsx)(TP.f, {
                  thumbnail: PP.thumbnail,
                  name: PP.name
                })
              }), (0, YP.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === PP.owner && "-", null !== PP.owner && (0, YP.jsx)(zP.f, {
                  playerSocialPreview: PP.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === KP && (0, YP.jsx)("td", {
                children: (0, SP.qb)(PP.category)
              }), bP && (0, YP.jsx)(FP, {
                discoverability: PP.discoverability
              }), (0, YP.jsx)(cP, {
                discoverability: PP.discoverability
              }), !EP && (0, YP.jsx)("td", {
                children: null !== PP.ccu ? (0, lP.X)(PP.ccu) : "-"
              }), (0, YP.jsx)("td", {
                children: null !== PP.favourites ? (0, lP.X)(PP.favourites) : "-"
              })]
            })
          })
        }), !MP && (0, YP.jsx)(xP.e, {
          className: "AnimFadeIn",
          page: BP,
          totalPages: fJ,
          onSetPage: PP => {
            tP({
              scope: eP,
              category: KP,
              page: PP
            })
          }
        })]
      })
    }
  },
  6968: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      f: () => sP
    });
    var AP = RP(1890),
      fP = RP(1536);

    function sP(PP) {
      let {
        thumbnail: JP,
        name: RP
      } = PP;
      return (0, fP.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, fP.jsx)("div", {
          className: "StudioTableThumbnail",
          children: JP
        }), (0, fP.jsx)("span", {
          className: "StudioTableGameName",
          children: RP
        })]
      })
    }

    function SP(PP) {
      let {
        game: JP
      } = PP;
      return (0, fP.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, AP.p)(JP),
        alt: ""
      })
    }
  },
  8481: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    const AP = {
      1: RP(8485),
      2: RP(8492),
      3: RP(8501)
    }
  },
  6963: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(1536);

    function GP(PP) {
      let {
        columns: JP,
        rows: RP,
        getRowKey: fP,
        renderRow: GP,
        className: lP
      } = PP;
      return (0, SP.jsxs)("table", {
        className: sP()("Table", lP),
        children: [(0, SP.jsx)("thead", {
          children: (0, SP.jsx)("tr", {
            children: JP.map((PP => (0, SP.jsx)("th", {
              children: PP.header
            }, PP.key)))
          })
        }), (0, SP.jsx)("tbody", {
          children: RP.map(((PP, JP) => (0, SP.jsx)(AP.Fragment, {
            children: GP(PP, JP)
          }, fP(PP))))
        })]
      })
    }
  },
  6949: () => {},
  8485: PP => {
    PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8492: PP => {
    PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8501: PP => {
    PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);