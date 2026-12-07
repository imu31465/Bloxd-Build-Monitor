export const id = 128;
export const ids = [128];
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
  6922: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Lx
    });
    gx(6929);
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(475),
      Fx = gx(1333),
      fx = gx(462),
      zx = gx(1429),
      kx = gx(1369),
      sx = gx(1834),
      ax = gx(6936),
      wx = gx(1770),
      Nx = gx(6938),
      lx = gx(1780),
      Ix = gx(1844),
      cx = gx(6207),
      vx = gx(1693),
      dx = gx(1327),
      Yx = gx(4053),
      qx = gx(6946),
      hx = gx(1867),
      nx = gx(1526);

    function ox() {
      const {
        t: xx
      } = (0, zx.D)(), px = (0, Ix.useNavigatePreserveSearch)(), gx = (0, Yx.m)(), Px = (0, Zx.useMemo)((() => [...dx.b].sort(((px, Zx) => {
        var Px, Ux;
        const bx = (null !== (Px = (0, Yx.e)(Zx, gx)) && void 0 !== Px ? Px : 0) - (null !== (Ux = (0, Yx.e)(px, gx)) && void 0 !== Ux ? Ux : 0);
        return 0 !== bx ? bx : (0, hx.m)(px, xx).localeCompare((0, hx.m)(Zx, xx))
      }))), [gx, xx]);
      return (0, nx.jsxs)(nx.Fragment, {
        children: [(0, nx.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, nx.jsx)("h1", {
            className: "StudioPageTitle",
            children: xx("studio:firstPartyGames")
          })
        }), (0, nx.jsx)(Nx.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: xx("general:game")
          }, {
            key: "ccu",
            header: xx("studio:metricCcu")
          }],
          rows: Px,
          getRowKey: xx => xx,
          renderRow: Zx => {
            var Px;
            return (0, nx.jsxs)("tr", {
              onClick: () => {
                px((0, hx.p)((0, Fx.d)(Zx, !0)))
              },
              children: [(0, nx.jsx)("td", {
                children: (0, nx.jsx)(qx.i, {
                  thumbnail: (0, nx.jsx)(qx.e, {
                    game: Zx
                  }),
                  name: (0, hx.m)(Zx, xx)
                })
              }), (0, nx.jsx)("td", {
                children: (0, fx.S)(null !== (Px = (0, Yx.e)(Zx, gx)) && void 0 !== Px ? Px : 0)
              })]
            })
          }
        })]
      })
    }

    function Lx() {
      const {
        t: xx
      } = (0, zx.D)(), px = (0, Ix.useNavigatePreserveSearch)(), {
        userContext: gx,
        isUserContextUpdating: Px
      } = (0, kx.c)(), {
        isCreating: dx,
        create: Yx
      } = (0, cx.g)(), [Lx, Tx] = (0, Zx.useState)(null), [Cx, Hx] = (0, Zx.useState)(null), [Bx, ex] = (0, Zx.useState)(!1);
      (0, Zx.useEffect)((() => {
        Px || (ex(!1), sx.e.getPublishedGamePreviews(gx, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((xx => {
          Tx({
            ...xx,
            results: (0, bx.V)(xx.results)
          })
        })).catch((xx => {
          console.error("Failed to get owned published games", xx), ex(!0)
        })), sx.e.getOwnedUnpublishedGames(gx).then((xx => {
          Hx(xx)
        })).catch((xx => {
          console.error("Failed to get owned unpublished games", xx), ex(!0)
        })))
      }), [Px, gx]);
      const Xx = null !== Lx && null !== Cx ? [...Lx.results, ...Cx] : [],
        yx = !Bx && (null === Lx || null === Cx),
        Dx = !yx && !Bx && 0 === Xx.length,
        Jx = !Px && gx.playerHasRank("developer");
      return (0, nx.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, nx.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, nx.jsx)("h1", {
            className: "StudioPageTitle",
            children: xx("studio:myGames")
          }), (0, nx.jsxs)(wx.p, {
            onClick: Yx,
            loading: dx,
            children: [(0, nx.jsx)(vx.b, {
              name: "plus"
            }), " ", xx("homePage:createCustomGame")]
          })]
        }), yx && (0, nx.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, nx.jsx)(lx.e, {})
        }), Bx && (0, nx.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: xx("studio:failedToLoadGames")
        }), Dx && (0, nx.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: xx("studio:noGamesYet")
        }), !yx && !Bx && !Dx && (0, nx.jsx)(Nx.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: xx("general:game")
          }, {
            key: "status",
            header: xx("general:status")
          }, {
            key: "ccu",
            header: xx("studio:metricCcu")
          }, {
            key: "favourites",
            header: xx("general:favourites")
          }],
          rows: Xx,
          getRowKey: xx => xx.schematicId,
          renderRow: gx => {
            const Zx = function(xx) {
              return (0, hx.e)(xx.gamePublished, "takenDown" in xx && xx.takenDown)
            }(gx);
            return (0, nx.jsxs)("tr", {
              onClick: () => {
                var xx;
                xx = gx.schematicId, px((0, hx.p)((0, Fx.c)(xx)))
              },
              children: [(0, nx.jsx)("td", {
                children: (0, nx.jsx)(qx.i, {
                  thumbnail: (0, nx.jsx)(ax.e, {
                    game: gx
                  }),
                  name: gx.name
                })
              }), (0, nx.jsx)("td", {
                children: (0, nx.jsx)("span", {
                  className: Ux()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === Zx,
                    StudioGameListStatusChipTakenDown: "takenDown" === Zx
                  }),
                  children: (0, hx.c)(xx, Zx)
                })
              }), (0, nx.jsx)("td", {
                children: (0, fx.S)(gx.ccu)
              }), (0, nx.jsx)("td", {
                children: (0, fx.S)(gx.favourites)
              })]
            })
          }
        }), Jx && (0, nx.jsx)(ox, {})]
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
  6929: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);