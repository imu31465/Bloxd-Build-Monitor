export const id = 130;
export const ids = [130];
export const modules = {
  7313: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1709),
      uN = eN(1811),
      KN = eN(4788),
      HN = eN(817),
      FN = eN(4752),
      fN = eN(6051),
      rN = eN(1521);

    function dN(NN) {
      let {
        game: nN
      } = NN;
      const eN = (0, HN.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tN = (0, FN.i)(nN, eN),
        dN = (0, KN.g)(tN),
        LN = void 0 !== dN.blurhash;
      return (0, rN.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [dN.isLoading && !LN && (0, rN.jsx)(uN.c, {
          loaderType: "Secondary"
        }), !dN.failed && (null !== dN.src || LN) && (0, rN.jsx)("div", {
          className: ON()("SchematicImage", fN.h, {
            SchematicImageFadeIn: dN.fadeIn && !LN
          }),
          style: (0, fN.f)(dN),
          children: (0, rN.jsx)(fN.b, {
            image: dN
          })
        }), dN.failed && (0, rN.jsx)("div", {
          className: "SchematicImageError",
          children: (0, rN.jsx)(VN.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9005: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => IN
    });
    eN(7306);
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(435),
      KN = eN(1329),
      HN = eN(423),
      FN = eN(1320),
      fN = eN(1441),
      rN = eN(1862),
      dN = eN(6068),
      LN = eN(1373),
      BN = eN(7313),
      jN = eN(4551),
      TN = eN(1797),
      hN = eN(6544),
      RN = eN(7320),
      XN = eN(1811),
      YN = eN(1875),
      gN = eN(6535),
      JN = eN(4208),
      iN = eN(7326),
      wN = eN(8868),
      ZN = eN(1903),
      bN = eN(1521);
    const GN = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      sN = 25,
      cN = "scope",
      oN = "category",
      yN = "customGames";
    const CN = 7,
      MN = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function DN(NN) {
      let {
        position: nN
      } = NN;
      const eN = wN.b[nN];
      return (0, bN.jsxs)("td", {
        className: VN()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== eN,
          [`StudioLeaderboardTopPosition${nN}`]: void 0 !== eN
        }),
        children: [void 0 !== eN && (0, bN.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: eN,
          alt: ""
        }), nN]
      })
    }

    function pN(NN) {
      let {
        discoverability: nN
      } = NN;
      const {
        playsPerDay: eN,
        avgPlaytimeMinutes: ON,
        retention: VN
      } = null === nN ? MN : (0, dN.m)(nN);
      return (0, bN.jsxs)(tN.Fragment, {
        children: [(0, bN.jsx)("td", {
          children: null !== eN ? (0, dN.d)(eN) : "-"
        }), (0, bN.jsx)("td", {
          children: null !== ON ? (0, dN.f)(ON) : "-"
        }), (0, bN.jsx)("td", {
          children: null !== VN ? (0, dN.i)(VN) : "-"
        })]
      })
    }

    function vN(NN) {
      let {
        discoverability: nN
      } = NN;
      return (0, bN.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === nN || void 0 === nN ? void 0 : nN.engagementScore) ? (0, HN.I)(Math.round(nN.engagementScore)) : "-"
      })
    }

    function IN() {
      var NN, nN;
      const {
        t: eN
      } = (0, fN.D)(), ON = (0, YN.useNavigatePreserveSearch)(), {
        userContext: VN,
        isUserContextUpdating: wN
      } = (0, LN.b)(), MN = (0, JN.o)(), [IN, SN] = (0, gN.k)(), kN = (UN = IN.get(cN), GN.some((NN => NN.scope === UN)) ? UN : yN);
      var UN;
      const QN = function(NN) {
          return uN.Z.includes(NN) ? NN : null
        }(IN.get(oN)),
        lN = (0, gN.d)(IN.get(gN.b)),
        [xN, aN] = (0, tN.useState)(null),
        [PN, EN] = (0, tN.useState)(!1);

      function mN(NN) {
        SN((nN => {
          (0, gN.g)(nN, cN, NN.scope === yN ? null : NN.scope), (0, gN.g)(nN, oN, NN.category), (0, gN.h)(nN, NN.page)
        }))
      }
      const WN = !wN && VN.playerHasRank("developer"),
        zN = WN && "allGames" === kN,
        qN = WN && "dormantGames" === kN;
      (0, tN.useEffect)((() => {
        if (wN) return;
        let NN = !1;
        return aN(null), EN(!1), rN.d.getPublishedGamePreviews(VN, {
          searchQuery: null,
          pageNumber: lN,
          pageSize: sN,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== QN ? [QN] : [],
          upAndComing: !1,
          dormantGames: qN,
          sortByEngagementScore: !0,
          firstPartyGameNames: zN ? FN.c : void 0,
          includeOwners: !0
        }).then((nN => {
          NN || aN(nN)
        })).catch((nN => {
          console.error("Failed to load the studio leaderboard", nN), NN || EN(!0)
        })), () => {
          NN = !0
        }
      }), [wN, zN, qN, QN, lN, VN]);
      const AN = null !== (NN = null === xN || void 0 === xN ? void 0 : xN.results) && void 0 !== NN ? NN : null,
        Nn = function(NN, nN, eN) {
          const [ON, VN] = (0, tN.useState)({}), uN = eN ? (null !== NN && void 0 !== NN ? NN : []).flatMap((NN => "firstPartyGame" === NN.type ? [(0, KN.g)(NN.gameNameWithVariation, !0)] : [])).join(",") : "", HN = (0, tN.useMemo)((() => "" === uN ? [] : uN.split(",")), [uN]);
          return (0, tN.useEffect)((() => {
            if (0 === HN.length) return void VN({});
            let NN = !1;
            return rN.d.getGamesByAnalyticsIds(nN, HN).then((nN => {
              NN || VN(nN)
            })).catch((NN => {
              console.error("Failed to load first party discoverability for the studio leaderboard", NN)
            })), () => {
              NN = !0
            }
          }), [HN, nN]), ON
        }(AN, VN, WN),
        nn = null !== AN ? function(NN, nN, eN, tN, ON) {
          return NN.map(((NN, VN) => {
            var uN;
            const HN = tN + VN + 1;
            if ("customGame" === NN.type) {
              const nN = NN.preview;
              return {
                key: nN.schematicId,
                position: HN,
                thumbnail: (0, bN.jsx)(BN.e, {
                  game: nN
                }),
                name: nN.name,
                owner: NN.owner,
                category: nN.gameCategory,
                ccu: nN.ccu,
                favourites: nN.favourites,
                discoverability: (0, dN.o)(nN) ? nN : null,
                url: (0, ZN.t)((0, KN.c)(nN.schematicId))
              }
            }
            const FN = NN.gameNameWithVariation,
              fN = (0, KN.g)(FN, !0);
            return {
              key: FN,
              position: HN,
              thumbnail: (0, bN.jsx)(iN.d, {
                game: FN
              }),
              name: (0, ZN.q)(FN, ON),
              owner: null,
              category: (0, ZN.i)(FN),
              ccu: (0, JN.e)(FN, nN),
              favourites: null,
              discoverability: null !== (uN = eN[fN]) && void 0 !== uN ? uN : null,
              url: (0, ZN.t)(fN)
            }
          }))
        }(AN, MN, Nn, (lN - 1) * sN, eN) : [],
        en = !PN && null === xN,
        tn = !en && !PN && 0 === nn.length,
        On = null !== (nN = null === xN || void 0 === xN ? void 0 : xN.totalPages) && void 0 !== nN ? nN : 1;
      return (0, bN.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, bN.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, bN.jsx)("h1", {
            className: "StudioPageTitle",
            children: eN("studio:leaderboard")
          })
        }), (0, bN.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!qN && (0, bN.jsx)("div", {
            children: eN("studio:leaderboardBanner")
          }), qN && (0, bN.jsx)("div", {
            children: eN("studio:leaderboardDormantBanner")
          }), (0, bN.jsx)("div", {
            children: eN("studio:leaderboardMetricsBanner", {
              days: CN
            })
          })]
        }), WN && (0, bN.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: GN.map((NN => (0, bN.jsx)(TN.bb, {
            active: kN === NN.scope,
            onClick: () => {
              mN({
                scope: NN.scope,
                category: QN,
                page: 1
              })
            },
            children: eN(NN.title)
          }, NN.scope)))
        }), (0, bN.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, bN.jsx)(TN.bb, {
            active: null === QN,
            onClick: () => {
              mN({
                scope: kN,
                category: null,
                page: 1
              })
            },
            children: eN("studio:leaderboardAllCategories")
          }), uN.Z.map((NN => (0, bN.jsx)(TN.bb, {
            active: QN === NN,
            onClick: () => {
              mN({
                scope: kN,
                category: NN,
                page: 1
              })
            },
            children: (0, uN.jb)(NN)
          }, NN)))]
        }), en && (0, bN.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, bN.jsx)(XN.c, {})
        }), PN && (0, bN.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: eN("studio:failedToLoadLeaderboard")
        }), tn && (0, bN.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: eN("studio:leaderboardEmpty")
        }), !en && !PN && !tn && (0, bN.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, bN.jsx)(RN.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: eN("general:game")
            }, {
              key: "owner",
              header: eN("general:owner")
            }, ...null === QN ? [{
              key: "category",
              header: eN("general:category")
            }] : [], ...WN ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: eN("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: eN("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: eN("studio:leaderboardSessionsPerPlayer")
            }, ...qN ? [] : [{
              key: "ccu",
              header: eN("studio:metricCcu")
            }], {
              key: "favourites",
              header: eN("general:favourites")
            }],
            rows: nn,
            getRowKey: NN => NN.key,
            renderRow: NN => (0, bN.jsxs)("tr", {
              onClick: () => {
                ON(NN.url)
              },
              children: [(0, bN.jsx)(DN, {
                position: NN.position
              }), (0, bN.jsx)("td", {
                children: (0, bN.jsx)(iN.g, {
                  thumbnail: NN.thumbnail,
                  name: NN.name
                })
              }), (0, bN.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === NN.owner && "-", null !== NN.owner && (0, bN.jsx)(jN.c, {
                  playerSocialPreview: NN.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === QN && (0, bN.jsx)("td", {
                children: (0, uN.jb)(NN.category)
              }), WN && (0, bN.jsx)(vN, {
                discoverability: NN.discoverability
              }), (0, bN.jsx)(pN, {
                discoverability: NN.discoverability
              }), !qN && (0, bN.jsx)("td", {
                children: null !== NN.ccu ? (0, HN.I)(NN.ccu) : "-"
              }), (0, bN.jsx)("td", {
                children: null !== NN.favourites ? (0, HN.I)(NN.favourites) : "-"
              })]
            })
          })
        }), !PN && (0, bN.jsx)(hN.e, {
          className: "AnimFadeIn",
          page: lN,
          totalPages: On,
          onSetPage: NN => {
            mN({
              scope: kN,
              category: QN,
              page: NN
            })
          }
        })]
      })
    }
  },
  7326: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN,
      g: () => VN
    });
    var tN = eN(1903),
      ON = eN(1521);

    function VN(NN) {
      let {
        thumbnail: nN,
        name: eN
      } = NN;
      return (0, ON.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, ON.jsx)("div", {
          className: "StudioTableThumbnail",
          children: nN
        }), (0, ON.jsx)("span", {
          className: "StudioTableGameName",
          children: eN
        })]
      })
    }

    function uN(NN) {
      let {
        game: nN
      } = NN;
      return (0, ON.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, tN.p)(nN),
        alt: ""
      })
    }
  },
  8868: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    const tN = {
      1: eN(8872),
      2: eN(8878),
      3: eN(8887)
    }
  },
  7320: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(1521);

    function KN(NN) {
      let {
        columns: nN,
        rows: eN,
        getRowKey: ON,
        renderRow: KN,
        className: HN
      } = NN;
      return (0, uN.jsxs)("table", {
        className: VN()("Table", HN),
        children: [(0, uN.jsx)("thead", {
          children: (0, uN.jsx)("tr", {
            children: nN.map((NN => (0, uN.jsx)("th", {
              children: NN.header
            }, NN.key)))
          })
        }), (0, uN.jsx)("tbody", {
          children: eN.map(((NN, nN) => (0, uN.jsx)(tN.Fragment, {
            children: KN(NN, nN)
          }, ON(NN))))
        })]
      })
    }
  },
  7306: () => {},
  8872: NN => {
    NN.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8878: NN => {
    NN.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8887: NN => {
    NN.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);