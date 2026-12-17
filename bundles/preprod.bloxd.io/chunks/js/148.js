export const id = 148;
export const ids = [148];
export const modules = {
  7848: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1844),
      IO = MO(1951),
      uO = MO(5102),
      kO = MO(761),
      aO = MO(5038),
      QO = MO(6510),
      LO = MO(1386);

    function gO(OO) {
      let {
        game: DO
      } = OO;
      const MO = (0, kO.is99NightsCrazyGamesBundle)() ? "large" : "small",
        TO = (0, aO.f)(DO, MO),
        gO = (0, uO.h)(TO),
        zO = void 0 !== gO.blurhash;
      return (0, LO.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [gO.isLoading && !zO && (0, LO.jsx)(IO.c, {
          loaderType: "Secondary"
        }), !gO.failed && (null !== gO.src || zO) && (0, LO.jsx)("div", {
          className: SO()("SchematicImage", QO.i, {
            SchematicImageFadeIn: gO.fadeIn && !zO
          }),
          style: (0, QO.e)(gO),
          children: (0, LO.jsx)(QO.d, {
            image: gO
          })
        }), gO.failed && (0, LO.jsx)("div", {
          className: "SchematicImageError",
          children: (0, LO.jsx)(HO.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9514: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => qO
    });
    MO(7846);
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(383),
      uO = MO(1309),
      kO = MO(372),
      aO = MO(1301),
      QO = MO(1489),
      LO = MO(1989),
      gO = MO(6529),
      zO = MO(1410),
      EO = MO(7848),
      PO = MO(4848),
      xO = MO(1940),
      XO = MO(7018),
      pO = MO(7851),
      wO = MO(1951),
      CO = MO(2005),
      ZO = MO(7012),
      KO = MO(4432),
      UO = MO(7853),
      sO = MO(9380),
      AO = MO(2028),
      RO = MO(1386);
    const jO = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      eO = 25,
      yO = "scope",
      iO = "category",
      YO = "customGames";
    const WO = 7,
      fO = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function NO(OO) {
      let {
        position: DO
      } = OO;
      const MO = sO.b[DO];
      return (0, RO.jsxs)("td", {
        className: HO()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== MO,
          [`StudioLeaderboardTopPosition${DO}`]: void 0 !== MO
        }),
        children: [void 0 !== MO && (0, RO.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: MO,
          alt: ""
        }), DO]
      })
    }

    function lO(OO) {
      let {
        discoverability: DO
      } = OO;
      const {
        playsPerDay: MO,
        avgPlaytimeMinutes: SO,
        retention: HO
      } = null === DO ? fO : (0, gO.j)(DO);
      return (0, RO.jsxs)(TO.Fragment, {
        children: [(0, RO.jsx)("td", {
          children: null !== MO ? (0, gO.d)(MO) : "-"
        }), (0, RO.jsx)("td", {
          children: null !== SO ? (0, gO.f)(SO) : "-"
        }), (0, RO.jsx)("td", {
          children: null !== HO ? (0, gO.h)(HO) : "-"
        })]
      })
    }

    function dO(OO) {
      let {
        discoverability: DO
      } = OO;
      return (0, RO.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === DO || void 0 === DO ? void 0 : DO.engagementScore) ? (0, kO.M)(Math.round(DO.engagementScore)) : "-"
      })
    }

    function qO() {
      var OO, DO;
      const {
        t: MO
      } = (0, QO.E)(), SO = (0, CO.useNavigatePreserveSearch)(), {
        userContext: HO,
        isUserContextUpdating: sO
      } = (0, zO.d)(), fO = (0, KO.j)(), [qO, hO] = (0, ZO.j)(), rO = (cO = qO.get(yO), jO.some((OO => OO.scope === cO)) ? cO : YO);
      var cO;
      const JO = function(OO) {
          return IO.jb.includes(OO) ? OO : null
        }(qO.get(iO)),
        BO = (0, ZO.d)(qO.get(ZO.b)),
        [mO, FO] = (0, TO.useState)(null),
        [tO, oO] = (0, TO.useState)(!1);

      function vO(OO) {
        hO((DO => {
          (0, ZO.g)(DO, yO, OO.scope === YO ? null : OO.scope), (0, ZO.g)(DO, iO, OO.category), (0, ZO.i)(DO, OO.page)
        }))
      }
      const VO = !sO && HO.playerHasRank("developer"),
        bO = VO && "allGames" === rO,
        GO = VO && "dormantGames" === rO;
      (0, TO.useEffect)((() => {
        if (sO) return;
        let OO = !1;
        return FO(null), oO(!1), LO.d.getPublishedGamePreviews(HO, {
          searchQuery: null,
          pageNumber: BO,
          pageSize: eO,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== JO ? [JO] : [],
          upAndComing: !1,
          dormantGames: GO,
          sortByEngagementScore: !0,
          firstPartyGameNames: bO ? aO.d : void 0,
          includeOwners: !0
        }).then((DO => {
          OO || FO(DO)
        })).catch((DO => {
          console.error("Failed to load the studio leaderboard", DO), OO || oO(!0)
        })), () => {
          OO = !0
        }
      }), [sO, bO, GO, JO, BO, HO]);
      const nO = null !== (OO = null === mO || void 0 === mO ? void 0 : mO.results) && void 0 !== OO ? OO : null,
        OD = function(OO, DO, MO) {
          const [SO, HO] = (0, TO.useState)({}), IO = MO ? (null !== OO && void 0 !== OO ? OO : []).flatMap((OO => "firstPartyGame" === OO.type ? [(0, uO.i)(OO.gameNameWithVariation, !0)] : [])).join(",") : "", kO = (0, TO.useMemo)((() => "" === IO ? [] : IO.split(",")), [IO]);
          return (0, TO.useEffect)((() => {
            if (0 === kO.length) return void HO({});
            let OO = !1;
            return LO.d.getGamesByAnalyticsIds(DO, kO).then((DO => {
              OO || HO(DO)
            })).catch((OO => {
              console.error("Failed to load first party discoverability for the studio leaderboard", OO)
            })), () => {
              OO = !0
            }
          }), [kO, DO]), SO
        }(nO, HO, VO),
        DD = null !== nO ? function(OO, DO, MO, TO, SO) {
          return OO.map(((OO, HO) => {
            var IO;
            const kO = TO + HO + 1;
            if ("customGame" === OO.type) {
              const DO = OO.preview;
              return {
                key: DO.schematicId,
                position: kO,
                thumbnail: (0, RO.jsx)(EO.e, {
                  game: DO
                }),
                name: DO.name,
                owner: OO.owner,
                category: DO.gameCategory,
                ccu: DO.ccu,
                favourites: DO.favourites,
                discoverability: (0, gO.m)(DO) ? DO : null,
                url: (0, AO.r)((0, uO.e)(DO.schematicId))
              }
            }
            const aO = OO.gameNameWithVariation,
              QO = (0, uO.i)(aO, !0);
            return {
              key: aO,
              position: kO,
              thumbnail: (0, RO.jsx)(UO.e, {
                game: aO
              }),
              name: (0, AO.q)(aO, SO),
              owner: null,
              category: (0, AO.g)(aO),
              ccu: (0, KO.c)(aO, DO),
              favourites: null,
              discoverability: null !== (IO = MO[QO]) && void 0 !== IO ? IO : null,
              url: (0, AO.r)(QO)
            }
          }))
        }(nO, fO, OD, (BO - 1) * eO, MO) : [],
        MD = !tO && null === mO,
        TD = !MD && !tO && 0 === DD.length,
        SD = null !== (DO = null === mO || void 0 === mO ? void 0 : mO.totalPages) && void 0 !== DO ? DO : 1;
      return (0, RO.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, RO.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, RO.jsx)("h1", {
            className: "StudioPageTitle",
            children: MO("studio:leaderboard")
          })
        }), (0, RO.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!GO && (0, RO.jsx)("div", {
            children: MO("studio:leaderboardBanner")
          }), GO && (0, RO.jsx)("div", {
            children: MO("studio:leaderboardDormantBanner")
          }), (0, RO.jsx)("div", {
            children: MO("studio:leaderboardMetricsBanner", {
              days: WO
            })
          })]
        }), VO && (0, RO.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: jO.map((OO => (0, RO.jsx)(xO.X, {
            active: rO === OO.scope,
            onClick: () => {
              vO({
                scope: OO.scope,
                category: JO,
                page: 1
              })
            },
            children: MO(OO.title)
          }, OO.scope)))
        }), (0, RO.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, RO.jsx)(xO.X, {
            active: null === JO,
            onClick: () => {
              vO({
                scope: rO,
                category: null,
                page: 1
              })
            },
            children: MO("studio:leaderboardAllCategories")
          }), IO.jb.map((OO => (0, RO.jsx)(xO.X, {
            active: JO === OO,
            onClick: () => {
              vO({
                scope: rO,
                category: OO,
                page: 1
              })
            },
            children: (0, IO.zb)(OO)
          }, OO)))]
        }), MD && (0, RO.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, RO.jsx)(wO.c, {})
        }), tO && (0, RO.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: MO("studio:failedToLoadLeaderboard")
        }), TD && (0, RO.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: MO("studio:leaderboardEmpty")
        }), !MD && !tO && !TD && (0, RO.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, RO.jsx)(pO.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: MO("general:game")
            }, {
              key: "owner",
              header: MO("general:owner")
            }, ...null === JO ? [{
              key: "category",
              header: MO("general:category")
            }] : [], ...VO ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: MO("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: MO("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: MO("studio:leaderboardSessionsPerPlayer")
            }, ...GO ? [] : [{
              key: "ccu",
              header: MO("studio:metricCcu")
            }], {
              key: "favourites",
              header: MO("general:favourites")
            }],
            rows: DD,
            getRowKey: OO => OO.key,
            renderRow: OO => (0, RO.jsxs)("tr", {
              onClick: () => {
                SO(OO.url)
              },
              children: [(0, RO.jsx)(NO, {
                position: OO.position
              }), (0, RO.jsx)("td", {
                children: (0, RO.jsx)(UO.i, {
                  thumbnail: OO.thumbnail,
                  name: OO.name
                })
              }), (0, RO.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === OO.owner && "-", null !== OO.owner && (0, RO.jsx)(PO.h, {
                  playerSocialPreview: OO.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === JO && (0, RO.jsx)("td", {
                children: (0, IO.zb)(OO.category)
              }), VO && (0, RO.jsx)(dO, {
                discoverability: OO.discoverability
              }), (0, RO.jsx)(lO, {
                discoverability: OO.discoverability
              }), !GO && (0, RO.jsx)("td", {
                children: null !== OO.ccu ? (0, kO.M)(OO.ccu) : "-"
              }), (0, RO.jsx)("td", {
                children: null !== OO.favourites ? (0, kO.M)(OO.favourites) : "-"
              })]
            })
          })
        }), !tO && (0, RO.jsx)(XO.b, {
          className: "AnimFadeIn",
          page: BO,
          totalPages: SD,
          onSetPage: OO => {
            vO({
              scope: rO,
              category: JO,
              page: OO
            })
          }
        })]
      })
    }
  },
  7853: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      i: () => HO
    });
    var TO = MO(2028),
      SO = MO(1386);

    function HO(OO) {
      let {
        thumbnail: DO,
        name: MO
      } = OO;
      return (0, SO.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, SO.jsx)("div", {
          className: "StudioTableThumbnail",
          children: DO
        }), (0, SO.jsx)("span", {
          className: "StudioTableGameName",
          children: MO
        })]
      })
    }

    function IO(OO) {
      let {
        game: DO
      } = OO;
      return (0, SO.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, TO.n)(DO),
        alt: ""
      })
    }
  },
  9380: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO
    });
    const TO = {
      1: MO(9385),
      2: MO(9387),
      3: MO(9395)
    }
  },
  7851: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1386);

    function uO(OO) {
      let {
        columns: DO,
        rows: MO,
        getRowKey: SO,
        renderRow: uO,
        className: kO
      } = OO;
      return (0, IO.jsxs)("table", {
        className: HO()("Table", kO),
        children: [(0, IO.jsx)("thead", {
          children: (0, IO.jsx)("tr", {
            children: DO.map((OO => (0, IO.jsx)("th", {
              children: OO.header
            }, OO.key)))
          })
        }), (0, IO.jsx)("tbody", {
          children: MO.map(((OO, DO) => (0, IO.jsx)(TO.Fragment, {
            children: uO(OO, DO)
          }, SO(OO))))
        })]
      })
    }
  },
  7846: () => {},
  9385: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9387: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9395: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);