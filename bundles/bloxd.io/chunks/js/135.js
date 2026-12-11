export const id = 135;
export const ids = [135];
export const modules = {
  7273: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => hx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1700),
      Bx = Hx(1781),
      ox = Hx(4761),
      fx = Hx(799),
      cx = Hx(4718),
      Tx = Hx(6012),
      px = Hx(1482);

    function hx(xx) {
      let {
        game: Ex
      } = xx;
      const Hx = (0, fx.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Kx = (0, cx.g)(Ex, Hx),
        hx = (0, ox.g)(Kx),
        Px = void 0 !== hx.blurhash;
      return (0, px.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hx.isLoading && !Px && (0, px.jsx)(Bx.d, {
          loaderType: "Secondary"
        }), !hx.failed && (null !== hx.src || Px) && (0, px.jsx)("div", {
          className: rx()("SchematicImage", Tx.f, {
            SchematicImageFadeIn: hx.fadeIn && !Px
          }),
          style: (0, Tx.d)(hx),
          children: (0, px.jsx)(Tx.b, {
            image: hx
          })
        }), hx.failed && (0, px.jsx)("div", {
          className: "SchematicImageError",
          children: (0, px.jsx)(vx.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8907: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => yx
    });
    Hx(7267);
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(452),
      ox = Hx(1273),
      fx = Hx(444),
      cx = Hx(1268),
      Tx = Hx(1391),
      px = Hx(1834),
      hx = Hx(6033),
      Px = Hx(1326),
      Zx = Hx(7273),
      jx = Hx(4559),
      Yx = Hx(1772),
      Sx = Hx(6458),
      dx = Hx(7280),
      Gx = Hx(1781),
      ux = Hx(1845),
      ax = Hx(6455),
      Rx = Hx(4235),
      tx = Hx(7288),
      Ax = Hx(8785),
      bx = Hx(1870),
      Qx = Hx(1482);
    const nx = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      wx = 25,
      Dx = "scope",
      Fx = "category",
      Xx = "customGames";
    const qx = 7,
      gx = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function Vx(xx) {
      let {
        position: Ex
      } = xx;
      const Hx = Ax.b[Ex];
      return (0, Qx.jsxs)("td", {
        className: vx()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== Hx,
          [`StudioLeaderboardTopPosition${Ex}`]: void 0 !== Hx
        }),
        children: [void 0 !== Hx && (0, Qx.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: Hx,
          alt: ""
        }), Ex]
      })
    }

    function Ix(xx) {
      let {
        discoverability: Ex
      } = xx;
      const {
        playsPerDay: Hx,
        avgPlaytimeMinutes: rx,
        retention: vx
      } = null === Ex ? gx : (0, hx.l)(Ex);
      return (0, Qx.jsxs)(Kx.Fragment, {
        children: [(0, Qx.jsx)("td", {
          children: null !== Hx ? (0, hx.e)(Hx) : "-"
        }), (0, Qx.jsx)("td", {
          children: null !== rx ? (0, hx.f)(rx) : "-"
        }), (0, Qx.jsx)("td", {
          children: null !== vx ? (0, hx.h)(vx) : "-"
        })]
      })
    }

    function lx(xx) {
      let {
        discoverability: Ex
      } = xx;
      return (0, Qx.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === Ex || void 0 === Ex ? void 0 : Ex.engagementScore) ? (0, fx.L)(Math.round(Ex.engagementScore)) : "-"
      })
    }

    function yx() {
      var xx, Ex;
      const {
        t: Hx
      } = (0, Tx.J)(), rx = (0, ux.useNavigatePreserveSearch)(), {
        userContext: vx,
        isUserContextUpdating: Ax
      } = (0, Px.c)(), gx = (0, Rx.o)(), [yx, Ux] = (0, ax.s)(), kx = (Mx = yx.get(Dx), nx.some((xx => xx.scope === Mx)) ? Mx : Xx);
      var Mx;
      const Jx = function(xx) {
          return Bx.X.includes(xx) ? xx : null
        }(yx.get(Fx)),
        ex = (0, ax.i)(yx.get(ax.e)),
        [mx, Lx] = (0, Kx.useState)(null),
        [Ox, Wx] = (0, Kx.useState)(!1);

      function ix(xx) {
        Ux((Ex => {
          (0, ax.m)(Ex, Dx, xx.scope === Xx ? null : xx.scope), (0, ax.m)(Ex, Fx, xx.category), (0, ax.o)(Ex, xx.page)
        }))
      }
      const zx = !Ax && vx.playerHasRank("developer"),
        Nx = zx && "allGames" === kx,
        Cx = zx && "dormantGames" === kx;
      (0, Kx.useEffect)((() => {
        if (Ax) return;
        let xx = !1;
        return Lx(null), Wx(!1), px.d.getPublishedGamePreviews(vx, {
          searchQuery: null,
          pageNumber: ex,
          pageSize: wx,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Jx ? [Jx] : [],
          upAndComing: !1,
          dormantGames: Cx,
          sortByEngagementScore: !0,
          firstPartyGameNames: Nx ? cx.b : void 0,
          includeOwners: !0
        }).then((Ex => {
          xx || Lx(Ex)
        })).catch((Ex => {
          console.error("Failed to load the studio leaderboard", Ex), xx || Wx(!0)
        })), () => {
          xx = !0
        }
      }), [Ax, Nx, Cx, Jx, ex, vx]);
      const sx = null !== (xx = null === mx || void 0 === mx ? void 0 : mx.results) && void 0 !== xx ? xx : null,
        xE = function(xx, Ex, Hx) {
          const [rx, vx] = (0, Kx.useState)({}), Bx = Hx ? (null !== xx && void 0 !== xx ? xx : []).flatMap((xx => "firstPartyGame" === xx.type ? [(0, ox.h)(xx.gameNameWithVariation, !0)] : [])).join(",") : "", fx = (0, Kx.useMemo)((() => "" === Bx ? [] : Bx.split(",")), [Bx]);
          return (0, Kx.useEffect)((() => {
            if (0 === fx.length) return void vx({});
            let xx = !1;
            return px.d.getGamesByAnalyticsIds(Ex, fx).then((Ex => {
              xx || vx(Ex)
            })).catch((xx => {
              console.error("Failed to load first party discoverability for the studio leaderboard", xx)
            })), () => {
              xx = !0
            }
          }), [fx, Ex]), rx
        }(sx, vx, zx),
        EE = null !== sx ? function(xx, Ex, Hx, Kx, rx) {
          return xx.map(((xx, vx) => {
            var Bx;
            const fx = Kx + vx + 1;
            if ("customGame" === xx.type) {
              const Ex = xx.preview;
              return {
                key: Ex.schematicId,
                position: fx,
                thumbnail: (0, Qx.jsx)(Zx.c, {
                  game: Ex
                }),
                name: Ex.name,
                owner: xx.owner,
                category: Ex.gameCategory,
                ccu: Ex.ccu,
                favourites: Ex.favourites,
                discoverability: (0, hx.o)(Ex) ? Ex : null,
                url: (0, bx.p)((0, ox.e)(Ex.schematicId))
              }
            }
            const cx = xx.gameNameWithVariation,
              Tx = (0, ox.h)(cx, !0);
            return {
              key: cx,
              position: fx,
              thumbnail: (0, Qx.jsx)(tx.c, {
                game: cx
              }),
              name: (0, bx.l)(cx, rx),
              owner: null,
              category: (0, bx.h)(cx),
              ccu: (0, Rx.d)(cx, Ex),
              favourites: null,
              discoverability: null !== (Bx = Hx[Tx]) && void 0 !== Bx ? Bx : null,
              url: (0, bx.p)(Tx)
            }
          }))
        }(sx, gx, xE, (ex - 1) * wx, Hx) : [],
        HE = !Ox && null === mx,
        KE = !HE && !Ox && 0 === EE.length,
        rE = null !== (Ex = null === mx || void 0 === mx ? void 0 : mx.totalPages) && void 0 !== Ex ? Ex : 1;
      return (0, Qx.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Qx.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Qx.jsx)("h1", {
            className: "StudioPageTitle",
            children: Hx("studio:leaderboard")
          })
        }), (0, Qx.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!Cx && (0, Qx.jsx)("div", {
            children: Hx("studio:leaderboardBanner")
          }), Cx && (0, Qx.jsx)("div", {
            children: Hx("studio:leaderboardDormantBanner")
          }), (0, Qx.jsx)("div", {
            children: Hx("studio:leaderboardMetricsBanner", {
              days: qx
            })
          })]
        }), zx && (0, Qx.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: nx.map((xx => (0, Qx.jsx)(Yx.ab, {
            active: kx === xx.scope,
            onClick: () => {
              ix({
                scope: xx.scope,
                category: Jx,
                page: 1
              })
            },
            children: Hx(xx.title)
          }, xx.scope)))
        }), (0, Qx.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Qx.jsx)(Yx.ab, {
            active: null === Jx,
            onClick: () => {
              ix({
                scope: kx,
                category: null,
                page: 1
              })
            },
            children: Hx("studio:leaderboardAllCategories")
          }), Bx.X.map((xx => (0, Qx.jsx)(Yx.ab, {
            active: Jx === xx,
            onClick: () => {
              ix({
                scope: kx,
                category: xx,
                page: 1
              })
            },
            children: (0, Bx.gb)(xx)
          }, xx)))]
        }), HE && (0, Qx.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Qx.jsx)(Gx.d, {})
        }), Ox && (0, Qx.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Hx("studio:failedToLoadLeaderboard")
        }), KE && (0, Qx.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Hx("studio:leaderboardEmpty")
        }), !HE && !Ox && !KE && (0, Qx.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Qx.jsx)(dx.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: Hx("general:game")
            }, {
              key: "owner",
              header: Hx("general:owner")
            }, ...null === Jx ? [{
              key: "category",
              header: Hx("general:category")
            }] : [], ...zx ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: Hx("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: Hx("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: Hx("studio:leaderboardSessionsPerPlayer")
            }, ...Cx ? [] : [{
              key: "ccu",
              header: Hx("studio:metricCcu")
            }], {
              key: "favourites",
              header: Hx("general:favourites")
            }],
            rows: EE,
            getRowKey: xx => xx.key,
            renderRow: xx => (0, Qx.jsxs)("tr", {
              onClick: () => {
                rx(xx.url)
              },
              children: [(0, Qx.jsx)(Vx, {
                position: xx.position
              }), (0, Qx.jsx)("td", {
                children: (0, Qx.jsx)(tx.e, {
                  thumbnail: xx.thumbnail,
                  name: xx.name
                })
              }), (0, Qx.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === xx.owner && "-", null !== xx.owner && (0, Qx.jsx)(jx.d, {
                  playerSocialPreview: xx.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === Jx && (0, Qx.jsx)("td", {
                children: (0, Bx.gb)(xx.category)
              }), zx && (0, Qx.jsx)(lx, {
                discoverability: xx.discoverability
              }), (0, Qx.jsx)(Ix, {
                discoverability: xx.discoverability
              }), !Cx && (0, Qx.jsx)("td", {
                children: null !== xx.ccu ? (0, fx.L)(xx.ccu) : "-"
              }), (0, Qx.jsx)("td", {
                children: null !== xx.favourites ? (0, fx.L)(xx.favourites) : "-"
              })]
            })
          })
        }), !Ox && (0, Qx.jsx)(Sx.d, {
          className: "AnimFadeIn",
          page: ex,
          totalPages: rE,
          onSetPage: xx => {
            ix({
              scope: kx,
              category: Jx,
              page: xx
            })
          }
        })]
      })
    }
  },
  7288: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      e: () => vx
    });
    var Kx = Hx(1870),
      rx = Hx(1482);

    function vx(xx) {
      let {
        thumbnail: Ex,
        name: Hx
      } = xx;
      return (0, rx.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, rx.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Ex
        }), (0, rx.jsx)("span", {
          className: "StudioTableGameName",
          children: Hx
        })]
      })
    }

    function Bx(xx) {
      let {
        game: Ex
      } = xx;
      return (0, rx.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Kx.k)(Ex),
        alt: ""
      })
    }
  },
  8785: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx
    });
    const Kx = {
      1: Hx(8790),
      2: Hx(8796),
      3: Hx(8798)
    }
  },
  7280: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(1482);

    function ox(xx) {
      let {
        columns: Ex,
        rows: Hx,
        getRowKey: rx,
        renderRow: ox,
        className: fx
      } = xx;
      return (0, Bx.jsxs)("table", {
        className: vx()("Table", fx),
        children: [(0, Bx.jsx)("thead", {
          children: (0, Bx.jsx)("tr", {
            children: Ex.map((xx => (0, Bx.jsx)("th", {
              children: xx.header
            }, xx.key)))
          })
        }), (0, Bx.jsx)("tbody", {
          children: Hx.map(((xx, Ex) => (0, Bx.jsx)(Kx.Fragment, {
            children: ox(xx, Ex)
          }, rx(xx))))
        })]
      })
    }
  },
  7267: () => {},
  8790: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8796: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8798: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);