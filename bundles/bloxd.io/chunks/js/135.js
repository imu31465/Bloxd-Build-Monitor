export const id = 135;
export const ids = [135];
export const modules = {
  7568: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1813),
      qY = bY(1914),
      BY = bY(4969),
      VY = bY(802),
      yY = bY(4918),
      pY = bY(6216),
      ZY = bY(1418);

    function fY(YY) {
      let {
        game: QY
      } = YY;
      const bY = (0, VY.is99NightsCrazyGamesBundle)() ? "large" : "small",
        lY = (0, yY.f)(QY, bY),
        fY = (0, BY.e)(lY),
        CY = void 0 !== fY.blurhash;
      return (0, ZY.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [fY.isLoading && !CY && (0, ZY.jsx)(qY.d, {
          loaderType: "Secondary"
        }), !fY.failed && (null !== fY.src || CY) && (0, ZY.jsx)("div", {
          className: HY()("SchematicImage", pY.j, {
            SchematicImageFadeIn: fY.fadeIn && !CY
          }),
          style: (0, pY.h)(fY),
          children: (0, ZY.jsx)(pY.d, {
            image: fY
          })
        }), fY.failed && (0, ZY.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ZY.jsx)(vY.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9309: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => tY
    });
    bY(7566);
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(438),
      BY = bY(1354),
      VY = bY(425),
      yY = bY(1345),
      pY = bY(1517),
      ZY = bY(1956),
      fY = bY(6240),
      CY = bY(1440),
      oY = bY(7568),
      FY = bY(4734),
      xY = bY(1900),
      KY = bY(6733),
      eY = bY(7577),
      DY = bY(1914),
      GY = bY(1968),
      AY = bY(6724),
      LY = bY(4363),
      mY = bY(7581),
      PY = bY(9171),
      rY = bY(1991),
      jY = bY(1418);
    const cY = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      hY = 25,
      wY = "scope",
      dY = "category",
      gY = "customGames";
    const zY = 7,
      iY = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function uY(YY) {
      let {
        position: QY
      } = YY;
      const bY = PY.d[QY];
      return (0, jY.jsxs)("td", {
        className: vY()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== bY,
          [`StudioLeaderboardTopPosition${QY}`]: void 0 !== bY
        }),
        children: [void 0 !== bY && (0, jY.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: bY,
          alt: ""
        }), QY]
      })
    }

    function OY(YY) {
      let {
        discoverability: QY
      } = YY;
      const {
        playsPerDay: bY,
        avgPlaytimeMinutes: HY,
        retention: vY
      } = null === QY ? iY : (0, fY.k)(QY);
      return (0, jY.jsxs)(lY.Fragment, {
        children: [(0, jY.jsx)("td", {
          children: null !== bY ? (0, fY.c)(bY) : "-"
        }), (0, jY.jsx)("td", {
          children: null !== HY ? (0, fY.e)(HY) : "-"
        }), (0, jY.jsx)("td", {
          children: null !== vY ? (0, fY.h)(vY) : "-"
        })]
      })
    }

    function WY(YY) {
      let {
        discoverability: QY
      } = YY;
      return (0, jY.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === QY || void 0 === QY ? void 0 : QY.engagementScore) ? (0, VY.J)(Math.round(QY.engagementScore)) : "-"
      })
    }

    function tY() {
      var YY, QY;
      const {
        t: bY
      } = (0, pY.B)(), HY = (0, GY.useNavigatePreserveSearch)(), {
        userContext: vY,
        isUserContextUpdating: PY
      } = (0, CY.c)(), iY = (0, LY.j)(), [tY, EY] = (0, AY.n)(), UY = (NY = tY.get(wY), cY.some((YY => YY.scope === NY)) ? NY : gY);
      var NY;
      const IY = function(YY) {
          return qY.bb.includes(YY) ? YY : null
        }(tY.get(dY)),
        sY = (0, AY.e)(tY.get(AY.d)),
        [nY, MY] = (0, lY.useState)(null),
        [aY, XY] = (0, lY.useState)(!1);

      function TY(YY) {
        EY((QY => {
          (0, AY.i)(QY, wY, YY.scope === gY ? null : YY.scope), (0, AY.i)(QY, dY, YY.category), (0, AY.l)(QY, YY.page)
        }))
      }
      const RY = !PY && vY.playerHasRank("developer"),
        SY = RY && "allGames" === UY,
        JY = RY && "dormantGames" === UY;
      (0, lY.useEffect)((() => {
        if (PY) return;
        let YY = !1;
        return MY(null), XY(!1), ZY.c.getPublishedGamePreviews(vY, {
          searchQuery: null,
          pageNumber: sY,
          pageSize: hY,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== IY ? [IY] : [],
          upAndComing: !1,
          dormantGames: JY,
          sortByEngagementScore: !0,
          firstPartyGameNames: SY ? yY.b : void 0,
          includeOwners: !0
        }).then((QY => {
          YY || MY(QY)
        })).catch((QY => {
          console.error("Failed to load the studio leaderboard", QY), YY || XY(!0)
        })), () => {
          YY = !0
        }
      }), [PY, SY, JY, IY, sY, vY]);
      const kY = null !== (YY = null === nY || void 0 === nY ? void 0 : nY.results) && void 0 !== YY ? YY : null,
        YQ = function(YY, QY, bY) {
          const [HY, vY] = (0, lY.useState)({}), qY = bY ? (null !== YY && void 0 !== YY ? YY : []).flatMap((YY => "firstPartyGame" === YY.type ? [(0, BY.i)(YY.gameNameWithVariation, !0)] : [])).join(",") : "", VY = (0, lY.useMemo)((() => "" === qY ? [] : qY.split(",")), [qY]);
          return (0, lY.useEffect)((() => {
            if (0 === VY.length) return void vY({});
            let YY = !1;
            return ZY.c.getGamesByAnalyticsIds(QY, VY).then((QY => {
              YY || vY(QY)
            })).catch((YY => {
              console.error("Failed to load first party discoverability for the studio leaderboard", YY)
            })), () => {
              YY = !0
            }
          }), [VY, QY]), HY
        }(kY, vY, RY),
        QQ = null !== kY ? function(YY, QY, bY, lY, HY) {
          return YY.map(((YY, vY) => {
            var qY;
            const VY = lY + vY + 1;
            if ("customGame" === YY.type) {
              const QY = YY.preview;
              return {
                key: QY.schematicId,
                position: VY,
                thumbnail: (0, jY.jsx)(oY.c, {
                  game: QY
                }),
                name: QY.name,
                owner: YY.owner,
                category: QY.gameCategory,
                ccu: QY.ccu,
                favourites: QY.favourites,
                discoverability: (0, fY.l)(QY) ? QY : null,
                url: (0, rY.u)((0, BY.e)(QY.schematicId))
              }
            }
            const yY = YY.gameNameWithVariation,
              pY = (0, BY.i)(yY, !0);
            return {
              key: yY,
              position: VY,
              thumbnail: (0, jY.jsx)(mY.c, {
                game: yY
              }),
              name: (0, rY.q)(yY, HY),
              owner: null,
              category: (0, rY.i)(yY),
              ccu: (0, LY.b)(yY, QY),
              favourites: null,
              discoverability: null !== (qY = bY[pY]) && void 0 !== qY ? qY : null,
              url: (0, rY.u)(pY)
            }
          }))
        }(kY, iY, YQ, (sY - 1) * hY, bY) : [],
        bQ = !aY && null === nY,
        lQ = !bQ && !aY && 0 === QQ.length,
        HQ = null !== (QY = null === nY || void 0 === nY ? void 0 : nY.totalPages) && void 0 !== QY ? QY : 1;
      return (0, jY.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, jY.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, jY.jsx)("h1", {
            className: "StudioPageTitle",
            children: bY("studio:leaderboard")
          })
        }), (0, jY.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!JY && (0, jY.jsx)("div", {
            children: bY("studio:leaderboardBanner")
          }), JY && (0, jY.jsx)("div", {
            children: bY("studio:leaderboardDormantBanner")
          }), (0, jY.jsx)("div", {
            children: bY("studio:leaderboardMetricsBanner", {
              days: zY
            })
          })]
        }), RY && (0, jY.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: cY.map((YY => (0, jY.jsx)(xY.Y, {
            active: UY === YY.scope,
            onClick: () => {
              TY({
                scope: YY.scope,
                category: IY,
                page: 1
              })
            },
            children: bY(YY.title)
          }, YY.scope)))
        }), (0, jY.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, jY.jsx)(xY.Y, {
            active: null === IY,
            onClick: () => {
              TY({
                scope: UY,
                category: null,
                page: 1
              })
            },
            children: bY("studio:leaderboardAllCategories")
          }), qY.bb.map((YY => (0, jY.jsx)(xY.Y, {
            active: IY === YY,
            onClick: () => {
              TY({
                scope: UY,
                category: YY,
                page: 1
              })
            },
            children: (0, qY.ob)(YY)
          }, YY)))]
        }), bQ && (0, jY.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, jY.jsx)(DY.d, {})
        }), aY && (0, jY.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: bY("studio:failedToLoadLeaderboard")
        }), lQ && (0, jY.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: bY("studio:leaderboardEmpty")
        }), !bQ && !aY && !lQ && (0, jY.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, jY.jsx)(eY.e, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: bY("general:game")
            }, {
              key: "owner",
              header: bY("general:owner")
            }, ...null === IY ? [{
              key: "category",
              header: bY("general:category")
            }] : [], ...RY ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: bY("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: bY("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: bY("studio:leaderboardSessionsPerPlayer")
            }, ...JY ? [] : [{
              key: "ccu",
              header: bY("studio:metricCcu")
            }], {
              key: "favourites",
              header: bY("general:favourites")
            }],
            rows: QQ,
            getRowKey: YY => YY.key,
            renderRow: YY => (0, jY.jsxs)("tr", {
              onClick: () => {
                HY(YY.url)
              },
              children: [(0, jY.jsx)(uY, {
                position: YY.position
              }), (0, jY.jsx)("td", {
                children: (0, jY.jsx)(mY.e, {
                  thumbnail: YY.thumbnail,
                  name: YY.name
                })
              }), (0, jY.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === YY.owner && "-", null !== YY.owner && (0, jY.jsx)(FY.f, {
                  playerSocialPreview: YY.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === IY && (0, jY.jsx)("td", {
                children: (0, qY.ob)(YY.category)
              }), RY && (0, jY.jsx)(WY, {
                discoverability: YY.discoverability
              }), (0, jY.jsx)(OY, {
                discoverability: YY.discoverability
              }), !JY && (0, jY.jsx)("td", {
                children: null !== YY.ccu ? (0, VY.J)(YY.ccu) : "-"
              }), (0, jY.jsx)("td", {
                children: null !== YY.favourites ? (0, VY.J)(YY.favourites) : "-"
              })]
            })
          })
        }), !aY && (0, jY.jsx)(KY.c, {
          className: "AnimFadeIn",
          page: sY,
          totalPages: HQ,
          onSetPage: YY => {
            TY({
              scope: UY,
              category: IY,
              page: YY
            })
          }
        })]
      })
    }
  },
  7581: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY,
      e: () => vY
    });
    var lY = bY(1991),
      HY = bY(1418);

    function vY(YY) {
      let {
        thumbnail: QY,
        name: bY
      } = YY;
      return (0, HY.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, HY.jsx)("div", {
          className: "StudioTableThumbnail",
          children: QY
        }), (0, HY.jsx)("span", {
          className: "StudioTableGameName",
          children: bY
        })]
      })
    }

    function qY(YY) {
      let {
        game: QY
      } = YY;
      return (0, HY.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, lY.p)(QY),
        alt: ""
      })
    }
  },
  9171: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    const lY = {
      1: bY(9177),
      2: bY(9183),
      3: bY(9192)
    }
  },
  7577: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1418);

    function BY(YY) {
      let {
        columns: QY,
        rows: bY,
        getRowKey: HY,
        renderRow: BY,
        className: VY
      } = YY;
      return (0, qY.jsxs)("table", {
        className: vY()("Table", VY),
        children: [(0, qY.jsx)("thead", {
          children: (0, qY.jsx)("tr", {
            children: QY.map((YY => (0, qY.jsx)("th", {
              children: YY.header
            }, YY.key)))
          })
        }), (0, qY.jsx)("tbody", {
          children: bY.map(((YY, QY) => (0, qY.jsx)(lY.Fragment, {
            children: BY(YY, QY)
          }, HY(YY))))
        })]
      })
    }
  },
  7566: () => {},
  9177: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9183: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9192: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);