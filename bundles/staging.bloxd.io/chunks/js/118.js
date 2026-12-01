export const id = 118;
export const ids = [118];
export const modules = {
  6084: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ix
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(1641),
      cx = Ox(1636),
      Jx = Ox(5085),
      tx = Ox(142),
      Sx = Ox(5132),
      Dx = Ox(5116),
      ox = Ox(1484);

    function ix(xx) {
      let {
        game: Hx
      } = xx;
      const Ox = (0, tx.is99NightsCrazyGamesBundle)() ? "large" : "small",
        rx = (0, Sx.f)(Hx, Ox),
        ix = (0, Jx.e)(rx),
        Xx = void 0 !== ix.blurhash;
      return (0, ox.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ix.isLoading && !Xx && (0, ox.jsx)(cx.c, {
          loaderType: "Secondary"
        }), !ix.failed && (null !== ix.src || Xx) && (0, ox.jsx)("div", {
          className: Kx()("SchematicImage", Dx.h, {
            SchematicImageFadeIn: ix.fadeIn && !Xx
          }),
          style: (0, Dx.g)(ix),
          children: (0, ox.jsx)(Dx.c, {
            image: ix
          })
        }), ix.failed && (0, ox.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ox.jsx)(hx.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7836: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => px
    });
    Ox(6077);
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(390),
      Jx = Ox(1243),
      tx = Ox(1399),
      Sx = Ox(1230),
      Dx = Ox(1360),
      ox = Ox(1824),
      ix = Ox(5150),
      Xx = Ox(1289),
      Ix = Ox(6084),
      jx = Ox(3913),
      Nx = Ox(1778),
      Ax = Ox(5658),
      fx = Ox(6092),
      Tx = Ox(1636),
      ax = Ox(1844),
      Px = Ox(5656),
      zx = Ox(3766),
      Wx = Ox(6095),
      Yx = Ox(7712),
      Fx = Ox(1872),
      ux = Ox(1484);
    const dx = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      Gx = 25,
      bx = "scope",
      Mx = "category",
      Qx = "customGames";
    const mx = 7,
      sx = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function nx(xx) {
      let {
        position: Hx
      } = xx;
      const Ox = Yx.d[Hx];
      return (0, ux.jsxs)("td", {
        className: hx()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== Ox,
          [`StudioLeaderboardTopPosition${Hx}`]: void 0 !== Ox
        }),
        children: [void 0 !== Ox && (0, ux.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: Ox,
          alt: ""
        }), Hx]
      })
    }

    function lx(xx) {
      let {
        discoverability: Hx
      } = xx;
      const {
        playsPerDay: Ox,
        avgPlaytimeMinutes: Kx,
        retention: hx
      } = null === Hx ? sx : (0, ix.l)(Hx);
      return (0, ux.jsxs)(rx.Fragment, {
        children: [(0, ux.jsx)("td", {
          children: null !== Ox ? (0, ix.d)(Ox) : "-"
        }), (0, ux.jsx)("td", {
          children: null !== Kx ? (0, ix.h)(Kx) : "-"
        }), (0, ux.jsx)("td", {
          children: null !== hx ? (0, ix.i)(hx) : "-"
        })]
      })
    }

    function ex(xx) {
      let {
        discoverability: Hx
      } = xx;
      return (0, ux.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === Hx || void 0 === Hx ? void 0 : Hx.engagementScore) ? (0, tx.N)(Math.round(Hx.engagementScore)) : "-"
      })
    }

    function px() {
      var xx, Hx;
      const {
        t: Ox
      } = (0, Dx.D)(), Kx = (0, ax.useNavigatePreserveSearch)(), {
        userContext: hx,
        isUserContextUpdating: Yx
      } = (0, Xx.b)(), sx = (0, zx.m)(), [px, Ex] = (0, Px.m)(), Rx = (Ux = px.get(bx), dx.some((xx => xx.scope === Ux)) ? Ux : Qx);
      var Ux;
      const qx = function(xx) {
          return cx.T.includes(xx) ? xx : null
        }(px.get(Mx)),
        Lx = (0, Px.h)(px.get(Px.d)),
        [Vx, wx] = (0, rx.useState)(null),
        [Bx, Zx] = (0, rx.useState)(!1);

      function gx(xx) {
        Ex((Hx => {
          (0, Px.i)(Hx, bx, xx.scope === Qx ? null : xx.scope), (0, Px.i)(Hx, Mx, xx.category), (0, Px.k)(Hx, xx.page)
        }))
      }
      const Cx = !Yx && hx.playerHasRank("developer"),
        kx = Cx && "allGames" === Rx,
        yx = Cx && "dormantGames" === Rx;
      (0, rx.useEffect)((() => {
        if (Yx) return;
        let xx = !1;
        return wx(null), Zx(!1), ox.b.getPublishedGamePreviews(hx, {
          searchQuery: null,
          pageNumber: Lx,
          pageSize: Gx,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== qx ? [qx] : [],
          upAndComing: !1,
          dormantGames: yx,
          sortByEngagementScore: !0,
          firstPartyGameNames: kx ? Sx.b : void 0,
          includeOwners: !0
        }).then((Hx => {
          xx || wx(Hx)
        })).catch((Hx => {
          console.error("Failed to load the studio leaderboard", Hx), xx || Zx(!0)
        })), () => {
          xx = !0
        }
      }), [Yx, kx, yx, qx, Lx, hx]);
      const vx = null !== (xx = null === Vx || void 0 === Vx ? void 0 : Vx.results) && void 0 !== xx ? xx : null,
        xH = function(xx, Hx, Ox) {
          const [Kx, hx] = (0, rx.useState)({}), cx = Ox ? (null !== xx && void 0 !== xx ? xx : []).flatMap((xx => "firstPartyGame" === xx.type ? [(0, Jx.g)(xx.gameNameWithVariation, !0)] : [])).join(",") : "", tx = (0, rx.useMemo)((() => "" === cx ? [] : cx.split(",")), [cx]);
          return (0, rx.useEffect)((() => {
            if (0 === tx.length) return void hx({});
            let xx = !1;
            return ox.b.getGamesByAnalyticsIds(Hx, tx).then((Hx => {
              xx || hx(Hx)
            })).catch((xx => {
              console.error("Failed to load first party discoverability for the studio leaderboard", xx)
            })), () => {
              xx = !0
            }
          }), [tx, Hx]), Kx
        }(vx, hx, Cx),
        HH = null !== vx ? function(xx, Hx, Ox, rx, Kx) {
          return xx.map(((xx, hx) => {
            var cx;
            const tx = rx + hx + 1;
            if ("customGame" === xx.type) {
              const Hx = xx.preview;
              return {
                key: Hx.schematicId,
                position: tx,
                thumbnail: (0, ux.jsx)(Ix.d, {
                  game: Hx
                }),
                name: Hx.name,
                owner: xx.owner,
                category: Hx.gameCategory,
                ccu: Hx.ccu,
                favourites: Hx.favourites,
                discoverability: (0, ix.p)(Hx) ? Hx : null,
                url: (0, Fx.r)((0, Jx.d)(Hx.schematicId))
              }
            }
            const Sx = xx.gameNameWithVariation,
              Dx = (0, Jx.g)(Sx, !0);
            return {
              key: Sx,
              position: tx,
              thumbnail: (0, ux.jsx)(Wx.b, {
                game: Sx
              }),
              name: (0, Fx.p)(Sx, Kx),
              owner: null,
              category: (0, Fx.k)(Sx),
              ccu: (0, zx.e)(Sx, Hx),
              favourites: null,
              discoverability: null !== (cx = Ox[Dx]) && void 0 !== cx ? cx : null,
              url: (0, Fx.r)(Dx)
            }
          }))
        }(vx, sx, xH, (Lx - 1) * Gx, Ox) : [],
        OH = !Bx && null === Vx,
        rH = !OH && !Bx && 0 === HH.length,
        KH = null !== (Hx = null === Vx || void 0 === Vx ? void 0 : Vx.totalPages) && void 0 !== Hx ? Hx : 1;
      return (0, ux.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, ux.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, ux.jsx)("h1", {
            className: "StudioPageTitle",
            children: Ox("studio:leaderboard")
          })
        }), (0, ux.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!yx && (0, ux.jsx)("div", {
            children: Ox("studio:leaderboardBanner")
          }), yx && (0, ux.jsx)("div", {
            children: Ox("studio:leaderboardDormantBanner")
          }), (0, ux.jsx)("div", {
            children: Ox("studio:leaderboardMetricsBanner", {
              days: mx
            })
          })]
        }), Cx && (0, ux.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: dx.map((xx => (0, ux.jsx)(Nx.R, {
            active: Rx === xx.scope,
            onClick: () => {
              gx({
                scope: xx.scope,
                category: qx,
                page: 1
              })
            },
            children: Ox(xx.title)
          }, xx.scope)))
        }), (0, ux.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, ux.jsx)(Nx.R, {
            active: null === qx,
            onClick: () => {
              gx({
                scope: Rx,
                category: null,
                page: 1
              })
            },
            children: Ox("studio:leaderboardAllCategories")
          }), cx.T.map((xx => (0, ux.jsx)(Nx.R, {
            active: qx === xx,
            onClick: () => {
              gx({
                scope: Rx,
                category: xx,
                page: 1
              })
            },
            children: (0, cx.ab)(xx)
          }, xx)))]
        }), OH && (0, ux.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, ux.jsx)(Tx.c, {})
        }), Bx && (0, ux.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Ox("studio:failedToLoadLeaderboard")
        }), rH && (0, ux.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Ox("studio:leaderboardEmpty")
        }), !OH && !Bx && !rH && (0, ux.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, ux.jsx)(fx.d, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: Ox("general:game")
            }, {
              key: "owner",
              header: Ox("general:owner")
            }, ...null === qx ? [{
              key: "category",
              header: Ox("general:category")
            }] : [], ...Cx ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: Ox("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: Ox("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: Ox("studio:leaderboardSessionsPerPlayer")
            }, ...yx ? [] : [{
              key: "ccu",
              header: Ox("studio:metricCcu")
            }], {
              key: "favourites",
              header: Ox("general:favourites")
            }],
            rows: HH,
            getRowKey: xx => xx.key,
            renderRow: xx => (0, ux.jsxs)("tr", {
              onClick: () => {
                Kx(xx.url)
              },
              children: [(0, ux.jsx)(nx, {
                position: xx.position
              }), (0, ux.jsx)("td", {
                children: (0, ux.jsx)(Wx.c, {
                  thumbnail: xx.thumbnail,
                  name: xx.name
                })
              }), (0, ux.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === xx.owner && "-", null !== xx.owner && (0, ux.jsx)(jx.g, {
                  playerSocialPreview: xx.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === qx && (0, ux.jsx)("td", {
                children: (0, cx.ab)(xx.category)
              }), Cx && (0, ux.jsx)(ex, {
                discoverability: xx.discoverability
              }), (0, ux.jsx)(lx, {
                discoverability: xx.discoverability
              }), !yx && (0, ux.jsx)("td", {
                children: null !== xx.ccu ? (0, tx.N)(xx.ccu) : "-"
              }), (0, ux.jsx)("td", {
                children: null !== xx.favourites ? (0, tx.N)(xx.favourites) : "-"
              })]
            })
          })
        }), !Bx && (0, ux.jsx)(Ax.b, {
          className: "AnimFadeIn",
          page: Lx,
          totalPages: KH,
          onSetPage: xx => {
            gx({
              scope: Rx,
              category: qx,
              page: xx
            })
          }
        })]
      })
    }
  },
  6095: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      c: () => hx
    });
    var rx = Ox(1872),
      Kx = Ox(1484);

    function hx(xx) {
      let {
        thumbnail: Hx,
        name: Ox
      } = xx;
      return (0, Kx.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Kx.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Hx
        }), (0, Kx.jsx)("span", {
          className: "StudioTableGameName",
          children: Ox
        })]
      })
    }

    function cx(xx) {
      let {
        game: Hx
      } = xx;
      return (0, Kx.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, rx.n)(Hx),
        alt: ""
      })
    }
  },
  7712: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    const rx = {
      1: Ox(7716),
      2: Ox(7725),
      3: Ox(7729)
    }
  },
  6092: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(1484);

    function Jx(xx) {
      let {
        columns: Hx,
        rows: Ox,
        getRowKey: Kx,
        renderRow: Jx,
        className: tx
      } = xx;
      return (0, cx.jsxs)("table", {
        className: hx()("Table", tx),
        children: [(0, cx.jsx)("thead", {
          children: (0, cx.jsx)("tr", {
            children: Hx.map((xx => (0, cx.jsx)("th", {
              children: xx.header
            }, xx.key)))
          })
        }), (0, cx.jsx)("tbody", {
          children: Ox.map(((xx, Hx) => (0, cx.jsx)(rx.Fragment, {
            children: Jx(xx, Hx)
          }, Kx(xx))))
        })]
      })
    }
  },
  6077: () => {},
  7716: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  7725: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  7729: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);