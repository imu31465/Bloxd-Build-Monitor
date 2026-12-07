export const id = 129;
export const ids = [129];
export const modules = {
  6936: (xx, px, gx) => {
    gx.d(px, {
      e: () => ax
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1693),
      bx = gx(1780),
      Fx = gx(4595),
      fx = gx(825),
      zx = gx(4559),
      kx = gx(5610),
      sx = gx(1526);

    function ax(xx) {
      let {
        game: px
      } = xx;
      const gx = (0, fx.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Zx = (0, zx.e)(px, gx),
        ax = (0, Fx.g)(Zx),
        wx = void 0 !== ax.blurhash;
      return (0, sx.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ax.isLoading && !wx && (0, sx.jsx)(bx.e, {
          loaderType: "Secondary"
        }), !ax.failed && (null !== ax.src || wx) && (0, sx.jsx)("div", {
          className: Px()("SchematicImage", kx.j, {
            SchematicImageFadeIn: ax.fadeIn && !wx
          }),
          style: (0, kx.f)(ax),
          children: (0, sx.jsx)(kx.e, {
            image: ax
          })
        }), ax.failed && (0, sx.jsx)("div", {
          className: "SchematicImageError",
          children: (0, sx.jsx)(Ux.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8602: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Wx
    });
    gx(6929);
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(475),
      Fx = gx(1333),
      fx = gx(462),
      zx = gx(1327),
      kx = gx(1429),
      sx = gx(1834),
      ax = gx(5632),
      wx = gx(1369),
      Nx = gx(6936),
      lx = gx(4384),
      Ix = gx(1770),
      cx = gx(6152),
      vx = gx(6938),
      dx = gx(1780),
      Yx = gx(1844),
      qx = gx(6146),
      hx = gx(4053),
      nx = gx(6946),
      ox = gx(8486),
      Lx = gx(1867),
      Tx = gx(1526);
    const Cx = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      Hx = 25,
      Bx = "scope",
      ex = "category",
      Xx = "customGames";
    const yx = 7,
      Dx = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function Jx(xx) {
      let {
        position: px
      } = xx;
      const gx = ox.b[px];
      return (0, Tx.jsxs)("td", {
        className: Ux()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== gx,
          [`StudioLeaderboardTopPosition${px}`]: void 0 !== gx
        }),
        children: [void 0 !== gx && (0, Tx.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: gx,
          alt: ""
        }), px]
      })
    }

    function Qx(xx) {
      let {
        discoverability: px
      } = xx;
      const {
        playsPerDay: gx,
        avgPlaytimeMinutes: Px,
        retention: Ux
      } = null === px ? Dx : (0, ax.j)(px);
      return (0, Tx.jsxs)(Zx.Fragment, {
        children: [(0, Tx.jsx)("td", {
          children: null !== gx ? (0, ax.b)(gx) : "-"
        }), (0, Tx.jsx)("td", {
          children: null !== Px ? (0, ax.c)(Px) : "-"
        }), (0, Tx.jsx)("td", {
          children: null !== Ux ? (0, ax.f)(Ux) : "-"
        })]
      })
    }

    function Kx(xx) {
      let {
        discoverability: px
      } = xx;
      return (0, Tx.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === px || void 0 === px ? void 0 : px.engagementScore) ? (0, fx.S)(Math.round(px.engagementScore)) : "-"
      })
    }

    function Wx() {
      var xx, px;
      const {
        t: gx
      } = (0, kx.D)(), Px = (0, Yx.useNavigatePreserveSearch)(), {
        userContext: Ux,
        isUserContextUpdating: ox
      } = (0, wx.c)(), Dx = (0, hx.m)(), [Wx, tx] = (0, qx.l)(), Ox = (Vx = Wx.get(Bx), Cx.some((xx => xx.scope === Vx)) ? Vx : Xx);
      var Vx;
      const Mx = function(xx) {
          return bx.O.includes(xx) ? xx : null
        }(Wx.get(ex)),
        Gx = (0, qx.e)(Wx.get(qx.d)),
        [Sx, ux] = (0, Zx.useState)(null),
        [ix, rx] = (0, Zx.useState)(!1);

      function mx(xx) {
        tx((px => {
          (0, qx.f)(px, Bx, xx.scope === Xx ? null : xx.scope), (0, qx.f)(px, ex, xx.category), (0, qx.j)(px, xx.page)
        }))
      }
      const Ex = !ox && Ux.playerHasRank("developer"),
        jx = Ex && "allGames" === Ox,
        Rx = Ex && "dormantGames" === Ox;
      (0, Zx.useEffect)((() => {
        if (ox) return;
        let xx = !1;
        return ux(null), rx(!1), sx.e.getPublishedGamePreviews(Ux, {
          searchQuery: null,
          pageNumber: Gx,
          pageSize: Hx,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Mx ? [Mx] : [],
          upAndComing: !1,
          dormantGames: Rx,
          sortByEngagementScore: !0,
          firstPartyGameNames: jx ? zx.b : void 0,
          includeOwners: !0
        }).then((px => {
          xx || ux(px)
        })).catch((px => {
          console.error("Failed to load the studio leaderboard", px), xx || rx(!0)
        })), () => {
          xx = !0
        }
      }), [ox, jx, Rx, Mx, Gx, Ux]);
      const Ax = null !== (xx = null === Sx || void 0 === Sx ? void 0 : Sx.results) && void 0 !== xx ? xx : null,
        xp = function(xx, px, gx) {
          const [Px, Ux] = (0, Zx.useState)({}), bx = gx ? (null !== xx && void 0 !== xx ? xx : []).flatMap((xx => "firstPartyGame" === xx.type ? [(0, Fx.d)(xx.gameNameWithVariation, !0)] : [])).join(",") : "", fx = (0, Zx.useMemo)((() => "" === bx ? [] : bx.split(",")), [bx]);
          return (0, Zx.useEffect)((() => {
            if (0 === fx.length) return void Ux({});
            let xx = !1;
            return sx.e.getGamesByAnalyticsIds(px, fx).then((px => {
              xx || Ux(px)
            })).catch((xx => {
              console.error("Failed to load first party discoverability for the studio leaderboard", xx)
            })), () => {
              xx = !0
            }
          }), [fx, px]), Px
        }(Ax, Ux, Ex),
        pp = null !== Ax ? function(xx, px, gx, Zx, Px) {
          return xx.map(((xx, Ux) => {
            var bx;
            const fx = Zx + Ux + 1;
            if ("customGame" === xx.type) {
              const px = xx.preview;
              return {
                key: px.schematicId,
                position: fx,
                thumbnail: (0, Tx.jsx)(Nx.e, {
                  game: px
                }),
                name: px.name,
                owner: xx.owner,
                category: px.gameCategory,
                ccu: px.ccu,
                favourites: px.favourites,
                discoverability: (0, ax.n)(px) ? px : null,
                url: (0, Lx.p)((0, Fx.c)(px.schematicId))
              }
            }
            const zx = xx.gameNameWithVariation,
              kx = (0, Fx.d)(zx, !0);
            return {
              key: zx,
              position: fx,
              thumbnail: (0, Tx.jsx)(nx.e, {
                game: zx
              }),
              name: (0, Lx.m)(zx, Px),
              owner: null,
              category: (0, Lx.i)(zx),
              ccu: (0, hx.e)(zx, px),
              favourites: null,
              discoverability: null !== (bx = gx[kx]) && void 0 !== bx ? bx : null,
              url: (0, Lx.p)(kx)
            }
          }))
        }(Ax, Dx, xp, (Gx - 1) * Hx, gx) : [],
        gp = !ix && null === Sx,
        Zp = !gp && !ix && 0 === pp.length,
        Pp = null !== (px = null === Sx || void 0 === Sx ? void 0 : Sx.totalPages) && void 0 !== px ? px : 1;
      return (0, Tx.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Tx.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Tx.jsx)("h1", {
            className: "StudioPageTitle",
            children: gx("studio:leaderboard")
          })
        }), (0, Tx.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!Rx && (0, Tx.jsx)("div", {
            children: gx("studio:leaderboardBanner")
          }), Rx && (0, Tx.jsx)("div", {
            children: gx("studio:leaderboardDormantBanner")
          }), (0, Tx.jsx)("div", {
            children: gx("studio:leaderboardMetricsBanner", {
              days: yx
            })
          })]
        }), Ex && (0, Tx.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: Cx.map((xx => (0, Tx.jsx)(Ix.S, {
            active: Ox === xx.scope,
            onClick: () => {
              mx({
                scope: xx.scope,
                category: Mx,
                page: 1
              })
            },
            children: gx(xx.title)
          }, xx.scope)))
        }), (0, Tx.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Tx.jsx)(Ix.S, {
            active: null === Mx,
            onClick: () => {
              mx({
                scope: Ox,
                category: null,
                page: 1
              })
            },
            children: gx("studio:leaderboardAllCategories")
          }), bx.O.map((xx => (0, Tx.jsx)(Ix.S, {
            active: Mx === xx,
            onClick: () => {
              mx({
                scope: Ox,
                category: xx,
                page: 1
              })
            },
            children: (0, bx._)(xx)
          }, xx)))]
        }), gp && (0, Tx.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Tx.jsx)(dx.e, {})
        }), ix && (0, Tx.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: gx("studio:failedToLoadLeaderboard")
        }), Zp && (0, Tx.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: gx("studio:leaderboardEmpty")
        }), !gp && !ix && !Zp && (0, Tx.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Tx.jsx)(vx.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: gx("general:game")
            }, {
              key: "owner",
              header: gx("general:owner")
            }, ...null === Mx ? [{
              key: "category",
              header: gx("general:category")
            }] : [], ...Ex ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: gx("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: gx("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: gx("studio:leaderboardSessionsPerPlayer")
            }, ...Rx ? [] : [{
              key: "ccu",
              header: gx("studio:metricCcu")
            }], {
              key: "favourites",
              header: gx("general:favourites")
            }],
            rows: pp,
            getRowKey: xx => xx.key,
            renderRow: xx => (0, Tx.jsxs)("tr", {
              onClick: () => {
                Px(xx.url)
              },
              children: [(0, Tx.jsx)(Jx, {
                position: xx.position
              }), (0, Tx.jsx)("td", {
                children: (0, Tx.jsx)(nx.i, {
                  thumbnail: xx.thumbnail,
                  name: xx.name
                })
              }), (0, Tx.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === xx.owner && "-", null !== xx.owner && (0, Tx.jsx)(lx.d, {
                  playerSocialPreview: xx.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === Mx && (0, Tx.jsx)("td", {
                children: (0, bx._)(xx.category)
              }), Ex && (0, Tx.jsx)(Kx, {
                discoverability: xx.discoverability
              }), (0, Tx.jsx)(Qx, {
                discoverability: xx.discoverability
              }), !Rx && (0, Tx.jsx)("td", {
                children: null !== xx.ccu ? (0, fx.S)(xx.ccu) : "-"
              }), (0, Tx.jsx)("td", {
                children: null !== xx.favourites ? (0, fx.S)(xx.favourites) : "-"
              })]
            })
          })
        }), !ix && (0, Tx.jsx)(cx.e, {
          className: "AnimFadeIn",
          page: Gx,
          totalPages: Pp,
          onSetPage: xx => {
            mx({
              scope: Ox,
              category: Mx,
              page: xx
            })
          }
        })]
      })
    }
  },
  6946: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      i: () => Ux
    });
    var Zx = gx(1867),
      Px = gx(1526);

    function Ux(xx) {
      let {
        thumbnail: px,
        name: gx
      } = xx;
      return (0, Px.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Px.jsx)("div", {
          className: "StudioTableThumbnail",
          children: px
        }), (0, Px.jsx)("span", {
          className: "StudioTableGameName",
          children: gx
        })]
      })
    }

    function bx(xx) {
      let {
        game: px
      } = xx;
      return (0, Px.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Zx.k)(px),
        alt: ""
      })
    }
  },
  8486: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    const Zx = {
      1: gx(8488),
      2: gx(8492),
      3: gx(8501)
    }
  },
  6938: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(1526);

    function Fx(xx) {
      let {
        columns: px,
        rows: gx,
        getRowKey: Px,
        renderRow: Fx,
        className: fx
      } = xx;
      return (0, bx.jsxs)("table", {
        className: Ux()("Table", fx),
        children: [(0, bx.jsx)("thead", {
          children: (0, bx.jsx)("tr", {
            children: px.map((xx => (0, bx.jsx)("th", {
              children: xx.header
            }, xx.key)))
          })
        }), (0, bx.jsx)("tbody", {
          children: gx.map(((xx, px) => (0, bx.jsx)(Zx.Fragment, {
            children: Fx(xx, px)
          }, Px(xx))))
        })]
      })
    }
  },
  6929: () => {},
  8488: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8492: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8501: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);