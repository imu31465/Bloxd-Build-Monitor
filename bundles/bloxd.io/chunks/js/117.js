export const id = 117;
export const ids = [117];
export const modules = {
  5640: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => hX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(1482),
      AX = CX(1479),
      oX = CX(4750),
      iX = CX(148),
      LX = CX(4782),
      cX = CX(4775),
      dX = CX(1373);

    function hX(XX) {
      let {
        game: RX
      } = XX;
      const CX = (0, iX.is99NightsCrazyGamesBundle)() ? "large" : "small",
        fX = (0, LX.f)(RX, CX),
        hX = (0, oX.f)(fX),
        PX = void 0 !== hX.blurhash;
      return (0, dX.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hX.isLoading && !PX && (0, dX.jsx)(AX.c, {
          loaderType: "Secondary"
        }), !hX.failed && (null !== hX.src || PX) && (0, dX.jsx)("div", {
          className: aX()("SchematicImage", cX.j, {
            SchematicImageFadeIn: hX.fadeIn && !PX
          }),
          style: (0, cX.h)(hX),
          children: (0, dX.jsx)(cX.e, {
            image: hX
          })
        }), hX.failed && (0, dX.jsx)("div", {
          className: "SchematicImageError",
          children: (0, dX.jsx)(nX.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7471: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => vX
    });
    CX(5634);
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(381),
      oX = CX(1168),
      iX = CX(1314),
      LX = CX(1151),
      cX = CX(1275),
      dX = CX(1649),
      hX = CX(4793),
      PX = CX(1213),
      GX = CX(5640),
      NX = CX(3702),
      eX = CX(1590),
      bX = CX(5258),
      QX = CX(5647),
      TX = CX(1479),
      uX = CX(1665),
      jX = CX(5251),
      SX = CX(3598),
      zX = CX(5653),
      WX = CX(7344),
      ZX = CX(1693),
      JX = CX(1373);
    const pX = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      BX = 25,
      VX = "scope",
      MX = "category",
      UX = "customGames";
    const FX = 7,
      xX = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function yX(XX) {
      let {
        position: RX
      } = XX;
      const CX = WX.c[RX];
      return (0, JX.jsxs)("td", {
        className: nX()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== CX,
          [`StudioLeaderboardTopPosition${RX}`]: void 0 !== CX
        }),
        children: [void 0 !== CX && (0, JX.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: CX,
          alt: ""
        }), RX]
      })
    }

    function kX(XX) {
      let {
        discoverability: RX
      } = XX;
      const {
        playsPerDay: CX,
        avgPlaytimeMinutes: aX,
        retention: nX
      } = null === RX ? xX : (0, hX.o)(RX);
      return (0, JX.jsxs)(fX.Fragment, {
        children: [(0, JX.jsx)("td", {
          children: null !== CX ? (0, hX.e)(CX) : "-"
        }), (0, JX.jsx)("td", {
          children: null !== aX ? (0, hX.i)(aX) : "-"
        }), (0, JX.jsx)("td", {
          children: null !== nX ? (0, hX.k)(nX) : "-"
        })]
      })
    }

    function mX(XX) {
      let {
        discoverability: RX
      } = XX;
      return (0, JX.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === RX || void 0 === RX ? void 0 : RX.engagementScore) ? (0, iX.H)(Math.round(RX.engagementScore)) : "-"
      })
    }

    function vX() {
      var XX, RX;
      const {
        t: CX
      } = (0, cX.E)(), aX = (0, uX.useNavigatePreserveSearch)(), {
        userContext: nX,
        isUserContextUpdating: WX
      } = (0, PX.e)(), xX = (0, SX.m)(), [vX, KX] = (0, jX.l)(), qX = (lX = vX.get(VX), pX.some((XX => XX.scope === lX)) ? lX : UX);
      var lX;
      const YX = function(XX) {
          return AX.W.includes(XX) ? XX : null
        }(vX.get(MX)),
        DX = (0, jX.g)(vX.get(jX.d)),
        [IX, wX] = (0, fX.useState)(null),
        [HX, sX] = (0, fX.useState)(!1);

      function OX(XX) {
        KX((RX => {
          (0, jX.h)(RX, VX, XX.scope === UX ? null : XX.scope), (0, jX.h)(RX, MX, XX.category), (0, jX.j)(RX, XX.page)
        }))
      }
      const gX = !WX && nX.playerHasRank("developer"),
        EX = gX && "allGames" === qX,
        tX = gX && "dormantGames" === qX;
      (0, fX.useEffect)((() => {
        if (WX) return;
        let XX = !1;
        return wX(null), sX(!1), dX.b.getPublishedGamePreviews(nX, {
          searchQuery: null,
          pageNumber: DX,
          pageSize: BX,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== YX ? [YX] : [],
          upAndComing: !1,
          dormantGames: tX,
          sortByEngagementScore: !0,
          firstPartyGameNames: EX ? LX.b : void 0,
          includeOwners: !0
        }).then((RX => {
          XX || wX(RX)
        })).catch((RX => {
          console.error("Failed to load the studio leaderboard", RX), XX || sX(!0)
        })), () => {
          XX = !0
        }
      }), [WX, EX, tX, YX, DX, nX]);
      const rX = null !== (XX = null === IX || void 0 === IX ? void 0 : IX.results) && void 0 !== XX ? XX : null,
        XR = function(XX, RX, CX) {
          const [aX, nX] = (0, fX.useState)({}), AX = CX ? (null !== XX && void 0 !== XX ? XX : []).flatMap((XX => "firstPartyGame" === XX.type ? [(0, oX.c)(XX.gameNameWithVariation, !0)] : [])).join(",") : "", iX = (0, fX.useMemo)((() => "" === AX ? [] : AX.split(",")), [AX]);
          return (0, fX.useEffect)((() => {
            if (0 === iX.length) return void nX({});
            let XX = !1;
            return dX.b.getGamesByAnalyticsIds(RX, iX).then((RX => {
              XX || nX(RX)
            })).catch((XX => {
              console.error("Failed to load first party discoverability for the studio leaderboard", XX)
            })), () => {
              XX = !0
            }
          }), [iX, RX]), aX
        }(rX, nX, gX),
        RR = null !== rX ? function(XX, RX, CX, fX, aX) {
          return XX.map(((XX, nX) => {
            var AX;
            const iX = fX + nX + 1;
            if ("customGame" === XX.type) {
              const RX = XX.preview;
              return {
                key: RX.schematicId,
                position: iX,
                thumbnail: (0, JX.jsx)(GX.e, {
                  game: RX
                }),
                name: RX.name,
                owner: XX.owner,
                category: RX.gameCategory,
                ccu: RX.ccu,
                favourites: RX.favourites,
                discoverability: (0, hX.s)(RX) ? RX : null,
                url: (0, ZX.u)((0, oX.b)(RX.schematicId))
              }
            }
            const LX = XX.gameNameWithVariation,
              cX = (0, oX.c)(LX, !0);
            return {
              key: LX,
              position: iX,
              thumbnail: (0, JX.jsx)(zX.c, {
                game: LX
              }),
              name: (0, ZX.q)(LX, aX),
              owner: null,
              category: (0, ZX.j)(LX),
              ccu: (0, SX.e)(LX, RX),
              favourites: null,
              discoverability: null !== (AX = CX[cX]) && void 0 !== AX ? AX : null,
              url: (0, ZX.u)(cX)
            }
          }))
        }(rX, xX, XR, (DX - 1) * BX, CX) : [],
        CR = !HX && null === IX,
        fR = !CR && !HX && 0 === RR.length,
        aR = null !== (RX = null === IX || void 0 === IX ? void 0 : IX.totalPages) && void 0 !== RX ? RX : 1;
      return (0, JX.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, JX.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, JX.jsx)("h1", {
            className: "StudioPageTitle",
            children: CX("studio:leaderboard")
          })
        }), (0, JX.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!tX && (0, JX.jsx)("div", {
            children: CX("studio:leaderboardBanner")
          }), tX && (0, JX.jsx)("div", {
            children: CX("studio:leaderboardDormantBanner")
          }), (0, JX.jsx)("div", {
            children: CX("studio:leaderboardMetricsBanner", {
              days: FX
            })
          })]
        }), gX && (0, JX.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: pX.map((XX => (0, JX.jsx)(eX.R, {
            active: qX === XX.scope,
            onClick: () => {
              OX({
                scope: XX.scope,
                category: YX,
                page: 1
              })
            },
            children: CX(XX.title)
          }, XX.scope)))
        }), (0, JX.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, JX.jsx)(eX.R, {
            active: null === YX,
            onClick: () => {
              OX({
                scope: qX,
                category: null,
                page: 1
              })
            },
            children: CX("studio:leaderboardAllCategories")
          }), AX.W.map((XX => (0, JX.jsx)(eX.R, {
            active: YX === XX,
            onClick: () => {
              OX({
                scope: qX,
                category: XX,
                page: 1
              })
            },
            children: (0, AX.ib)(XX)
          }, XX)))]
        }), CR && (0, JX.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, JX.jsx)(TX.c, {})
        }), HX && (0, JX.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: CX("studio:failedToLoadLeaderboard")
        }), fR && (0, JX.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: CX("studio:leaderboardEmpty")
        }), !CR && !HX && !fR && (0, JX.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, JX.jsx)(QX.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: CX("general:game")
            }, {
              key: "owner",
              header: CX("general:owner")
            }, ...null === YX ? [{
              key: "category",
              header: CX("general:category")
            }] : [], ...gX ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: CX("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: CX("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: CX("studio:leaderboardSessionsPerPlayer")
            }, ...tX ? [] : [{
              key: "ccu",
              header: CX("studio:metricCcu")
            }], {
              key: "favourites",
              header: CX("general:favourites")
            }],
            rows: RR,
            getRowKey: XX => XX.key,
            renderRow: XX => (0, JX.jsxs)("tr", {
              onClick: () => {
                aX(XX.url)
              },
              children: [(0, JX.jsx)(yX, {
                position: XX.position
              }), (0, JX.jsx)("td", {
                children: (0, JX.jsx)(zX.e, {
                  thumbnail: XX.thumbnail,
                  name: XX.name
                })
              }), (0, JX.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === XX.owner && "-", null !== XX.owner && (0, JX.jsx)(NX.h, {
                  playerSocialPreview: XX.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === YX && (0, JX.jsx)("td", {
                children: (0, AX.ib)(XX.category)
              }), gX && (0, JX.jsx)(mX, {
                discoverability: XX.discoverability
              }), (0, JX.jsx)(kX, {
                discoverability: XX.discoverability
              }), !tX && (0, JX.jsx)("td", {
                children: null !== XX.ccu ? (0, iX.H)(XX.ccu) : "-"
              }), (0, JX.jsx)("td", {
                children: null !== XX.favourites ? (0, iX.H)(XX.favourites) : "-"
              })]
            })
          })
        }), !HX && (0, JX.jsx)(bX.e, {
          className: "AnimFadeIn",
          page: DX,
          totalPages: aR,
          onSetPage: XX => {
            OX({
              scope: qX,
              category: YX,
              page: XX
            })
          }
        })]
      })
    }
  },
  5653: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      e: () => nX
    });
    var fX = CX(1693),
      aX = CX(1373);

    function nX(XX) {
      let {
        thumbnail: RX,
        name: CX
      } = XX;
      return (0, aX.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, aX.jsx)("div", {
          className: "StudioTableThumbnail",
          children: RX
        }), (0, aX.jsx)("span", {
          className: "StudioTableGameName",
          children: CX
        })]
      })
    }

    function AX(XX) {
      let {
        game: RX
      } = XX;
      return (0, aX.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, fX.o)(RX),
        alt: ""
      })
    }
  },
  7344: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    const fX = {
      1: CX(7353),
      2: CX(7357),
      3: CX(7360)
    }
  },
  5647: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(1373);

    function oX(XX) {
      let {
        columns: RX,
        rows: CX,
        getRowKey: aX,
        renderRow: oX,
        className: iX
      } = XX;
      return (0, AX.jsxs)("table", {
        className: nX()("Table", iX),
        children: [(0, AX.jsx)("thead", {
          children: (0, AX.jsx)("tr", {
            children: RX.map((XX => (0, AX.jsx)("th", {
              children: XX.header
            }, XX.key)))
          })
        }), (0, AX.jsx)("tbody", {
          children: CX.map(((XX, RX) => (0, AX.jsx)(fX.Fragment, {
            children: oX(XX, RX)
          }, aX(XX))))
        })]
      })
    }
  },
  5634: () => {},
  7353: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  7357: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  7360: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);