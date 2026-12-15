export const id = 135;
export const ids = [135];
export const modules = {
  7374: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => VO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1674),
      nO = EO(1772),
      dO = EO(4856),
      BO = EO(741),
      HO = EO(4804),
      QO = EO(6079),
      hO = EO(1265);

    function VO(OO) {
      let {
        game: yO
      } = OO;
      const EO = (0, BO.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kO = (0, HO.g)(yO, EO),
        VO = (0, dO.f)(kO),
        tO = void 0 !== VO.blurhash;
      return (0, hO.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [VO.isLoading && !tO && (0, hO.jsx)(nO.d, {
          loaderType: "Secondary"
        }), !VO.failed && (null !== VO.src || tO) && (0, hO.jsx)("div", {
          className: LO()("SchematicImage", QO.h, {
            SchematicImageFadeIn: VO.fadeIn && !tO
          }),
          style: (0, QO.e)(VO),
          children: (0, hO.jsx)(QO.b, {
            image: VO
          })
        }), VO.failed && (0, hO.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hO.jsx)(zO.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9029: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => qO
    });
    EO(7369);
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(399),
      dO = EO(1213),
      BO = EO(393),
      HO = EO(1210),
      QO = EO(1358),
      hO = EO(1812),
      VO = EO(6103),
      tO = EO(1284),
      gO = EO(7374),
      wO = EO(4626),
      bO = EO(1768),
      DO = EO(6544),
      UO = EO(7380),
      RO = EO(1772),
      KO = EO(1829),
      cO = EO(6539),
      FO = EO(4248),
      fO = EO(7385),
      GO = EO(8903),
      ZO = EO(1850),
      vO = EO(1265);
    const JO = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      pO = 25,
      mO = "scope",
      jO = "category",
      sO = "customGames";
    const oO = 7,
      iO = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function lO(OO) {
      let {
        position: yO
      } = OO;
      const EO = GO.b[yO];
      return (0, vO.jsxs)("td", {
        className: zO()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== EO,
          [`StudioLeaderboardTopPosition${yO}`]: void 0 !== EO
        }),
        children: [void 0 !== EO && (0, vO.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: EO,
          alt: ""
        }), yO]
      })
    }

    function TO(OO) {
      let {
        discoverability: yO
      } = OO;
      const {
        playsPerDay: EO,
        avgPlaytimeMinutes: LO,
        retention: zO
      } = null === yO ? iO : (0, VO.i)(yO);
      return (0, vO.jsxs)(kO.Fragment, {
        children: [(0, vO.jsx)("td", {
          children: null !== EO ? (0, VO.d)(EO) : "-"
        }), (0, vO.jsx)("td", {
          children: null !== LO ? (0, VO.e)(LO) : "-"
        }), (0, vO.jsx)("td", {
          children: null !== zO ? (0, VO.h)(zO) : "-"
        })]
      })
    }

    function uO(OO) {
      let {
        discoverability: yO
      } = OO;
      return (0, vO.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === yO || void 0 === yO ? void 0 : yO.engagementScore) ? (0, BO.K)(Math.round(yO.engagementScore)) : "-"
      })
    }

    function qO() {
      var OO, yO;
      const {
        t: EO
      } = (0, QO.B)(), LO = (0, KO.useNavigatePreserveSearch)(), {
        userContext: zO,
        isUserContextUpdating: GO
      } = (0, tO.d)(), iO = (0, FO.o)(), [qO, xO] = (0, cO.n)(), NO = (IO = qO.get(mO), JO.some((OO => OO.scope === IO)) ? IO : sO);
      var IO;
      const YO = function(OO) {
          return nO.U.includes(OO) ? OO : null
        }(qO.get(jO)),
        XO = (0, cO.g)(qO.get(cO.e)),
        [aO, CO] = (0, kO.useState)(null),
        [PO, rO] = (0, kO.useState)(!1);

      function WO(OO) {
        xO((yO => {
          (0, cO.h)(yO, mO, OO.scope === sO ? null : OO.scope), (0, cO.h)(yO, jO, OO.category), (0, cO.k)(yO, OO.page)
        }))
      }
      const AO = !GO && zO.playerHasRank("developer"),
        eO = AO && "allGames" === NO,
        SO = AO && "dormantGames" === NO;
      (0, kO.useEffect)((() => {
        if (GO) return;
        let OO = !1;
        return CO(null), rO(!1), hO.d.getPublishedGamePreviews(zO, {
          searchQuery: null,
          pageNumber: XO,
          pageSize: pO,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== YO ? [YO] : [],
          upAndComing: !1,
          dormantGames: SO,
          sortByEngagementScore: !0,
          firstPartyGameNames: eO ? HO.c : void 0,
          includeOwners: !0
        }).then((yO => {
          OO || CO(yO)
        })).catch((yO => {
          console.error("Failed to load the studio leaderboard", yO), OO || rO(!0)
        })), () => {
          OO = !0
        }
      }), [GO, eO, SO, YO, XO, zO]);
      const MO = null !== (OO = null === aO || void 0 === aO ? void 0 : aO.results) && void 0 !== OO ? OO : null,
        Oy = function(OO, yO, EO) {
          const [LO, zO] = (0, kO.useState)({}), nO = EO ? (null !== OO && void 0 !== OO ? OO : []).flatMap((OO => "firstPartyGame" === OO.type ? [(0, dO.f)(OO.gameNameWithVariation, !0)] : [])).join(",") : "", BO = (0, kO.useMemo)((() => "" === nO ? [] : nO.split(",")), [nO]);
          return (0, kO.useEffect)((() => {
            if (0 === BO.length) return void zO({});
            let OO = !1;
            return hO.d.getGamesByAnalyticsIds(yO, BO).then((yO => {
              OO || zO(yO)
            })).catch((OO => {
              console.error("Failed to load first party discoverability for the studio leaderboard", OO)
            })), () => {
              OO = !0
            }
          }), [BO, yO]), LO
        }(MO, zO, AO),
        yy = null !== MO ? function(OO, yO, EO, kO, LO) {
          return OO.map(((OO, zO) => {
            var nO;
            const BO = kO + zO + 1;
            if ("customGame" === OO.type) {
              const yO = OO.preview;
              return {
                key: yO.schematicId,
                position: BO,
                thumbnail: (0, vO.jsx)(gO.b, {
                  game: yO
                }),
                name: yO.name,
                owner: OO.owner,
                category: yO.gameCategory,
                ccu: yO.ccu,
                favourites: yO.favourites,
                discoverability: (0, VO.j)(yO) ? yO : null,
                url: (0, ZO.r)((0, dO.d)(yO.schematicId))
              }
            }
            const HO = OO.gameNameWithVariation,
              QO = (0, dO.f)(HO, !0);
            return {
              key: HO,
              position: BO,
              thumbnail: (0, vO.jsx)(fO.e, {
                game: HO
              }),
              name: (0, ZO.n)(HO, LO),
              owner: null,
              category: (0, ZO.e)(HO),
              ccu: (0, FO.c)(HO, yO),
              favourites: null,
              discoverability: null !== (nO = EO[QO]) && void 0 !== nO ? nO : null,
              url: (0, ZO.r)(QO)
            }
          }))
        }(MO, iO, Oy, (XO - 1) * pO, EO) : [],
        Ey = !PO && null === aO,
        ky = !Ey && !PO && 0 === yy.length,
        Ly = null !== (yO = null === aO || void 0 === aO ? void 0 : aO.totalPages) && void 0 !== yO ? yO : 1;
      return (0, vO.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, vO.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, vO.jsx)("h1", {
            className: "StudioPageTitle",
            children: EO("studio:leaderboard")
          })
        }), (0, vO.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!SO && (0, vO.jsx)("div", {
            children: EO("studio:leaderboardBanner")
          }), SO && (0, vO.jsx)("div", {
            children: EO("studio:leaderboardDormantBanner")
          }), (0, vO.jsx)("div", {
            children: EO("studio:leaderboardMetricsBanner", {
              days: oO
            })
          })]
        }), AO && (0, vO.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: JO.map((OO => (0, vO.jsx)(bO.X, {
            active: NO === OO.scope,
            onClick: () => {
              WO({
                scope: OO.scope,
                category: YO,
                page: 1
              })
            },
            children: EO(OO.title)
          }, OO.scope)))
        }), (0, vO.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, vO.jsx)(bO.X, {
            active: null === YO,
            onClick: () => {
              WO({
                scope: NO,
                category: null,
                page: 1
              })
            },
            children: EO("studio:leaderboardAllCategories")
          }), nO.U.map((OO => (0, vO.jsx)(bO.X, {
            active: YO === OO,
            onClick: () => {
              WO({
                scope: NO,
                category: OO,
                page: 1
              })
            },
            children: (0, nO.cb)(OO)
          }, OO)))]
        }), Ey && (0, vO.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, vO.jsx)(RO.d, {})
        }), PO && (0, vO.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: EO("studio:failedToLoadLeaderboard")
        }), ky && (0, vO.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: EO("studio:leaderboardEmpty")
        }), !Ey && !PO && !ky && (0, vO.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, vO.jsx)(UO.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: EO("general:game")
            }, {
              key: "owner",
              header: EO("general:owner")
            }, ...null === YO ? [{
              key: "category",
              header: EO("general:category")
            }] : [], ...AO ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: EO("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: EO("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: EO("studio:leaderboardSessionsPerPlayer")
            }, ...SO ? [] : [{
              key: "ccu",
              header: EO("studio:metricCcu")
            }], {
              key: "favourites",
              header: EO("general:favourites")
            }],
            rows: yy,
            getRowKey: OO => OO.key,
            renderRow: OO => (0, vO.jsxs)("tr", {
              onClick: () => {
                LO(OO.url)
              },
              children: [(0, vO.jsx)(lO, {
                position: OO.position
              }), (0, vO.jsx)("td", {
                children: (0, vO.jsx)(fO.i, {
                  thumbnail: OO.thumbnail,
                  name: OO.name
                })
              }), (0, vO.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === OO.owner && "-", null !== OO.owner && (0, vO.jsx)(wO.d, {
                  playerSocialPreview: OO.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === YO && (0, vO.jsx)("td", {
                children: (0, nO.cb)(OO.category)
              }), AO && (0, vO.jsx)(uO, {
                discoverability: OO.discoverability
              }), (0, vO.jsx)(TO, {
                discoverability: OO.discoverability
              }), !SO && (0, vO.jsx)("td", {
                children: null !== OO.ccu ? (0, BO.K)(OO.ccu) : "-"
              }), (0, vO.jsx)("td", {
                children: null !== OO.favourites ? (0, BO.K)(OO.favourites) : "-"
              })]
            })
          })
        }), !PO && (0, vO.jsx)(DO.e, {
          className: "AnimFadeIn",
          page: XO,
          totalPages: Ly,
          onSetPage: OO => {
            WO({
              scope: NO,
              category: YO,
              page: OO
            })
          }
        })]
      })
    }
  },
  7385: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      i: () => zO
    });
    var kO = EO(1850),
      LO = EO(1265);

    function zO(OO) {
      let {
        thumbnail: yO,
        name: EO
      } = OO;
      return (0, LO.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, LO.jsx)("div", {
          className: "StudioTableThumbnail",
          children: yO
        }), (0, LO.jsx)("span", {
          className: "StudioTableGameName",
          children: EO
        })]
      })
    }

    function nO(OO) {
      let {
        game: yO
      } = OO;
      return (0, LO.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, kO.k)(yO),
        alt: ""
      })
    }
  },
  8903: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO
    });
    const kO = {
      1: EO(8906),
      2: EO(8912),
      3: EO(8918)
    }
  },
  7380: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1265);

    function dO(OO) {
      let {
        columns: yO,
        rows: EO,
        getRowKey: LO,
        renderRow: dO,
        className: BO
      } = OO;
      return (0, nO.jsxs)("table", {
        className: zO()("Table", BO),
        children: [(0, nO.jsx)("thead", {
          children: (0, nO.jsx)("tr", {
            children: yO.map((OO => (0, nO.jsx)("th", {
              children: OO.header
            }, OO.key)))
          })
        }), (0, nO.jsx)("tbody", {
          children: EO.map(((OO, yO) => (0, nO.jsx)(kO.Fragment, {
            children: dO(OO, yO)
          }, LO(OO))))
        })]
      })
    }
  },
  7369: () => {},
  8906: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8912: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8918: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);