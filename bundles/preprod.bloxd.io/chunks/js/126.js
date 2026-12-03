export const id = 126;
export const ids = [126];
export const modules = {
  6546: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1747),
      eI = sI(1845),
      gI = sI(5471),
      MI = sI(157),
      OI = sI(4409),
      lI = sI(5499),
      AI = sI(1575);

    function cI(II) {
      let {
        game: RI
      } = II;
      const sI = (0, MI.is99NightsCrazyGamesBundle)() ? "large" : "small",
        WI = (0, OI.h)(RI, sI),
        cI = (0, gI.f)(WI),
        zI = void 0 !== cI.blurhash;
      return (0, AI.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [cI.isLoading && !zI && (0, AI.jsx)(eI.b, {
          loaderType: "Secondary"
        }), !cI.failed && (null !== cI.src || zI) && (0, AI.jsx)("div", {
          className: QI()("SchematicImage", lI.f, {
            SchematicImageFadeIn: cI.fadeIn && !zI
          }),
          style: (0, lI.e)(cI),
          children: (0, AI.jsx)(lI.d, {
            image: cI
          })
        }), cI.failed && (0, AI.jsx)("div", {
          className: "SchematicImageError",
          children: (0, AI.jsx)(TI.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8283: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => VI
    });
    sI(6537);
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(406),
      gI = sI(1339),
      MI = sI(1498),
      OI = sI(1323),
      lI = sI(1468),
      AI = sI(1895),
      cI = sI(5527),
      zI = sI(1388),
      JI = sI(6546),
      qI = sI(4161),
      XI = sI(1829),
      wI = sI(6056),
      EI = sI(6555),
      kI = sI(1845),
      bI = sI(1918),
      xI = sI(6051),
      SI = sI(4008),
      HI = sI(6564),
      pI = sI(8136),
      vI = sI(1954),
      KI = sI(1575);
    const rI = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      dI = 25,
      jI = "scope",
      nI = "category",
      ZI = "customGames";
    const LI = 7,
      CI = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function FI(II) {
      let {
        position: RI
      } = II;
      const sI = pI.c[RI];
      return (0, KI.jsxs)("td", {
        className: TI()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== sI,
          [`StudioLeaderboardTopPosition${RI}`]: void 0 !== sI
        }),
        children: [void 0 !== sI && (0, KI.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: sI,
          alt: ""
        }), RI]
      })
    }

    function iI(II) {
      let {
        discoverability: RI
      } = II;
      const {
        playsPerDay: sI,
        avgPlaytimeMinutes: QI,
        retention: TI
      } = null === RI ? CI : (0, cI.g)(RI);
      return (0, KI.jsxs)(WI.Fragment, {
        children: [(0, KI.jsx)("td", {
          children: null !== sI ? (0, cI.b)(sI) : "-"
        }), (0, KI.jsx)("td", {
          children: null !== QI ? (0, cI.c)(QI) : "-"
        }), (0, KI.jsx)("td", {
          children: null !== TI ? (0, cI.d)(TI) : "-"
        })]
      })
    }

    function mI(II) {
      let {
        discoverability: RI
      } = II;
      return (0, KI.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === RI || void 0 === RI ? void 0 : RI.engagementScore) ? (0, MI.Q)(Math.round(RI.engagementScore)) : "-"
      })
    }

    function VI() {
      var II, RI;
      const {
        t: sI
      } = (0, lI.H)(), QI = (0, bI.useNavigatePreserveSearch)(), {
        userContext: TI,
        isUserContextUpdating: pI
      } = (0, zI.b)(), CI = (0, SI.m)(), [VI, DI] = (0, xI.o)(), BI = (tI = VI.get(jI), rI.some((II => II.scope === tI)) ? tI : ZI);
      var tI;
      const fI = function(II) {
          return eI.ib.includes(II) ? II : null
        }(VI.get(nI)),
        YI = (0, xI.f)(VI.get(xI.d)),
        [UI, GI] = (0, WI.useState)(null),
        [uI, NI] = (0, WI.useState)(!1);

      function aI(II) {
        DI((RI => {
          (0, xI.h)(RI, jI, II.scope === ZI ? null : II.scope), (0, xI.h)(RI, nI, II.category), (0, xI.l)(RI, II.page)
        }))
      }
      const oI = !pI && TI.playerHasRank("developer"),
        PI = oI && "allGames" === BI,
        yI = oI && "dormantGames" === BI;
      (0, WI.useEffect)((() => {
        if (pI) return;
        let II = !1;
        return GI(null), NI(!1), AI.c.getPublishedGamePreviews(TI, {
          searchQuery: null,
          pageNumber: YI,
          pageSize: dI,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== fI ? [fI] : [],
          upAndComing: !1,
          dormantGames: yI,
          sortByEngagementScore: !0,
          firstPartyGameNames: PI ? OI.c : void 0,
          includeOwners: !0
        }).then((RI => {
          II || GI(RI)
        })).catch((RI => {
          console.error("Failed to load the studio leaderboard", RI), II || NI(!0)
        })), () => {
          II = !0
        }
      }), [pI, PI, yI, fI, YI, TI]);
      const hI = null !== (II = null === UI || void 0 === UI ? void 0 : UI.results) && void 0 !== II ? II : null,
        IR = function(II, RI, sI) {
          const [QI, TI] = (0, WI.useState)({}), eI = sI ? (null !== II && void 0 !== II ? II : []).flatMap((II => "firstPartyGame" === II.type ? [(0, gI.f)(II.gameNameWithVariation, !0)] : [])).join(",") : "", MI = (0, WI.useMemo)((() => "" === eI ? [] : eI.split(",")), [eI]);
          return (0, WI.useEffect)((() => {
            if (0 === MI.length) return void TI({});
            let II = !1;
            return AI.c.getGamesByAnalyticsIds(RI, MI).then((RI => {
              II || TI(RI)
            })).catch((II => {
              console.error("Failed to load first party discoverability for the studio leaderboard", II)
            })), () => {
              II = !0
            }
          }), [MI, RI]), QI
        }(hI, TI, oI),
        RR = null !== hI ? function(II, RI, sI, WI, QI) {
          return II.map(((II, TI) => {
            var eI;
            const MI = WI + TI + 1;
            if ("customGame" === II.type) {
              const RI = II.preview;
              return {
                key: RI.schematicId,
                position: MI,
                thumbnail: (0, KI.jsx)(JI.e, {
                  game: RI
                }),
                name: RI.name,
                owner: II.owner,
                category: RI.gameCategory,
                ccu: RI.ccu,
                favourites: RI.favourites,
                discoverability: (0, cI.j)(RI) ? RI : null,
                url: (0, vI.t)((0, gI.d)(RI.schematicId))
              }
            }
            const OI = II.gameNameWithVariation,
              lI = (0, gI.f)(OI, !0);
            return {
              key: OI,
              position: MI,
              thumbnail: (0, KI.jsx)(HI.c, {
                game: OI
              }),
              name: (0, vI.s)(OI, QI),
              owner: null,
              category: (0, vI.j)(OI),
              ccu: (0, SI.e)(OI, RI),
              favourites: null,
              discoverability: null !== (eI = sI[lI]) && void 0 !== eI ? eI : null,
              url: (0, vI.t)(lI)
            }
          }))
        }(hI, CI, IR, (YI - 1) * dI, sI) : [],
        sR = !uI && null === UI,
        WR = !sR && !uI && 0 === RR.length,
        QR = null !== (RI = null === UI || void 0 === UI ? void 0 : UI.totalPages) && void 0 !== RI ? RI : 1;
      return (0, KI.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, KI.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, KI.jsx)("h1", {
            className: "StudioPageTitle",
            children: sI("studio:leaderboard")
          })
        }), (0, KI.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!yI && (0, KI.jsx)("div", {
            children: sI("studio:leaderboardBanner")
          }), yI && (0, KI.jsx)("div", {
            children: sI("studio:leaderboardDormantBanner")
          }), (0, KI.jsx)("div", {
            children: sI("studio:leaderboardMetricsBanner", {
              days: LI
            })
          })]
        }), oI && (0, KI.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: rI.map((II => (0, KI.jsx)(XI.V, {
            active: BI === II.scope,
            onClick: () => {
              aI({
                scope: II.scope,
                category: fI,
                page: 1
              })
            },
            children: sI(II.title)
          }, II.scope)))
        }), (0, KI.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, KI.jsx)(XI.V, {
            active: null === fI,
            onClick: () => {
              aI({
                scope: BI,
                category: null,
                page: 1
              })
            },
            children: sI("studio:leaderboardAllCategories")
          }), eI.ib.map((II => (0, KI.jsx)(XI.V, {
            active: fI === II,
            onClick: () => {
              aI({
                scope: BI,
                category: II,
                page: 1
              })
            },
            children: (0, eI.tb)(II)
          }, II)))]
        }), sR && (0, KI.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, KI.jsx)(kI.b, {})
        }), uI && (0, KI.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: sI("studio:failedToLoadLeaderboard")
        }), WR && (0, KI.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: sI("studio:leaderboardEmpty")
        }), !sR && !uI && !WR && (0, KI.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, KI.jsx)(EI.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: sI("general:game")
            }, {
              key: "owner",
              header: sI("general:owner")
            }, ...null === fI ? [{
              key: "category",
              header: sI("general:category")
            }] : [], ...oI ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: sI("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: sI("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: sI("studio:leaderboardSessionsPerPlayer")
            }, ...yI ? [] : [{
              key: "ccu",
              header: sI("studio:metricCcu")
            }], {
              key: "favourites",
              header: sI("general:favourites")
            }],
            rows: RR,
            getRowKey: II => II.key,
            renderRow: II => (0, KI.jsxs)("tr", {
              onClick: () => {
                QI(II.url)
              },
              children: [(0, KI.jsx)(FI, {
                position: II.position
              }), (0, KI.jsx)("td", {
                children: (0, KI.jsx)(HI.d, {
                  thumbnail: II.thumbnail,
                  name: II.name
                })
              }), (0, KI.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === II.owner && "-", null !== II.owner && (0, KI.jsx)(qI.e, {
                  playerSocialPreview: II.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === fI && (0, KI.jsx)("td", {
                children: (0, eI.tb)(II.category)
              }), oI && (0, KI.jsx)(mI, {
                discoverability: II.discoverability
              }), (0, KI.jsx)(iI, {
                discoverability: II.discoverability
              }), !yI && (0, KI.jsx)("td", {
                children: null !== II.ccu ? (0, MI.Q)(II.ccu) : "-"
              }), (0, KI.jsx)("td", {
                children: null !== II.favourites ? (0, MI.Q)(II.favourites) : "-"
              })]
            })
          })
        }), !uI && (0, KI.jsx)(wI.d, {
          className: "AnimFadeIn",
          page: YI,
          totalPages: QR,
          onSetPage: II => {
            aI({
              scope: BI,
              category: fI,
              page: II
            })
          }
        })]
      })
    }
  },
  6564: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      d: () => TI
    });
    var WI = sI(1954),
      QI = sI(1575);

    function TI(II) {
      let {
        thumbnail: RI,
        name: sI
      } = II;
      return (0, QI.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, QI.jsx)("div", {
          className: "StudioTableThumbnail",
          children: RI
        }), (0, QI.jsx)("span", {
          className: "StudioTableGameName",
          children: sI
        })]
      })
    }

    function eI(II) {
      let {
        game: RI
      } = II;
      return (0, QI.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, WI.p)(RI),
        alt: ""
      })
    }
  },
  8136: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = {
      1: sI(8144),
      2: sI(8150),
      3: sI(8158)
    }
  },
  6555: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(1575);

    function gI(II) {
      let {
        columns: RI,
        rows: sI,
        getRowKey: QI,
        renderRow: gI,
        className: MI
      } = II;
      return (0, eI.jsxs)("table", {
        className: TI()("Table", MI),
        children: [(0, eI.jsx)("thead", {
          children: (0, eI.jsx)("tr", {
            children: RI.map((II => (0, eI.jsx)("th", {
              children: II.header
            }, II.key)))
          })
        }), (0, eI.jsx)("tbody", {
          children: sI.map(((II, RI) => (0, eI.jsx)(WI.Fragment, {
            children: gI(II, RI)
          }, QI(II))))
        })]
      })
    }
  },
  6537: () => {},
  8144: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8150: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8158: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);