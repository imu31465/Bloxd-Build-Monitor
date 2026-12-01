export const id = 117;
export const ids = [117];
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
  6070: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => Fx
    });
    Ox(6077);
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(390),
      Jx = Ox(1243),
      tx = Ox(1399),
      Sx = Ox(1360),
      Dx = Ox(1289),
      ox = Ox(1824),
      ix = Ox(6084),
      Xx = Ox(1778),
      Ix = Ox(6092),
      jx = Ox(1636),
      Nx = Ox(1844),
      Ax = Ox(5715),
      fx = Ox(1641),
      Tx = Ox(1230),
      ax = Ox(3766),
      Px = Ox(6095),
      zx = Ox(1872),
      Wx = Ox(1484);

    function Yx() {
      const {
        t: xx
      } = (0, Sx.D)(), Hx = (0, Nx.useNavigatePreserveSearch)(), Ox = (0, ax.m)(), Kx = (0, rx.useMemo)((() => [...Tx.b].sort(((Hx, rx) => {
        var Kx, hx;
        const cx = (null !== (Kx = (0, ax.e)(rx, Ox)) && void 0 !== Kx ? Kx : 0) - (null !== (hx = (0, ax.e)(Hx, Ox)) && void 0 !== hx ? hx : 0);
        return 0 !== cx ? cx : (0, zx.p)(Hx, xx).localeCompare((0, zx.p)(rx, xx))
      }))), [Ox, xx]);
      return (0, Wx.jsxs)(Wx.Fragment, {
        children: [(0, Wx.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Wx.jsx)("h1", {
            className: "StudioPageTitle",
            children: xx("studio:firstPartyGames")
          })
        }), (0, Wx.jsx)(Ix.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: xx("general:game")
          }, {
            key: "ccu",
            header: xx("studio:metricCcu")
          }],
          rows: Kx,
          getRowKey: xx => xx,
          renderRow: rx => {
            var Kx;
            return (0, Wx.jsxs)("tr", {
              onClick: () => {
                Hx((0, zx.r)((0, Jx.g)(rx, !0)))
              },
              children: [(0, Wx.jsx)("td", {
                children: (0, Wx.jsx)(Px.c, {
                  thumbnail: (0, Wx.jsx)(Px.b, {
                    game: rx
                  }),
                  name: (0, zx.p)(rx, xx)
                })
              }), (0, Wx.jsx)("td", {
                children: (0, tx.N)(null !== (Kx = (0, ax.e)(rx, Ox)) && void 0 !== Kx ? Kx : 0)
              })]
            })
          }
        })]
      })
    }

    function Fx() {
      const {
        t: xx
      } = (0, Sx.D)(), Hx = (0, Nx.useNavigatePreserveSearch)(), {
        userContext: Ox,
        isUserContextUpdating: Kx
      } = (0, Dx.b)(), {
        isCreating: Tx,
        create: ax
      } = (0, Ax.c)(), [Fx, ux] = (0, rx.useState)(null), [dx, Gx] = (0, rx.useState)(null), [bx, Mx] = (0, rx.useState)(!1);
      (0, rx.useEffect)((() => {
        Kx || (Mx(!1), ox.b.getPublishedGamePreviews(Ox, {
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
          ux({
            ...xx,
            results: (0, cx.Y)(xx.results)
          })
        })).catch((xx => {
          console.error("Failed to get owned published games", xx), Mx(!0)
        })), ox.b.getOwnedUnpublishedGames(Ox).then((xx => {
          Gx(xx)
        })).catch((xx => {
          console.error("Failed to get owned unpublished games", xx), Mx(!0)
        })))
      }), [Kx, Ox]);
      const Qx = null !== Fx && null !== dx ? [...Fx.results, ...dx] : [],
        mx = !bx && (null === Fx || null === dx),
        sx = !mx && !bx && 0 === Qx.length,
        nx = !Kx && Ox.playerHasRank("developer");
      return (0, Wx.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, Wx.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Wx.jsx)("h1", {
            className: "StudioPageTitle",
            children: xx("studio:myGames")
          }), (0, Wx.jsxs)(Xx.l, {
            onClick: ax,
            loading: Tx,
            children: [(0, Wx.jsx)(fx.e, {
              name: "plus"
            }), " ", xx("homePage:createCustomGame")]
          })]
        }), mx && (0, Wx.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Wx.jsx)(jx.c, {})
        }), bx && (0, Wx.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: xx("studio:failedToLoadGames")
        }), sx && (0, Wx.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: xx("studio:noGamesYet")
        }), !mx && !bx && !sx && (0, Wx.jsx)(Ix.d, {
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
          rows: Qx,
          getRowKey: xx => xx.schematicId,
          renderRow: Ox => {
            const rx = function(xx) {
              return (0, zx.h)(xx.gamePublished, "takenDown" in xx && xx.takenDown)
            }(Ox);
            return (0, Wx.jsxs)("tr", {
              onClick: () => {
                var xx;
                xx = Ox.schematicId, Hx((0, zx.r)((0, Jx.d)(xx)))
              },
              children: [(0, Wx.jsx)("td", {
                children: (0, Wx.jsx)(Px.c, {
                  thumbnail: (0, Wx.jsx)(ix.d, {
                    game: Ox
                  }),
                  name: Ox.name
                })
              }), (0, Wx.jsx)("td", {
                children: (0, Wx.jsx)("span", {
                  className: hx()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === rx,
                    StudioGameListStatusChipTakenDown: "takenDown" === rx
                  }),
                  children: (0, zx.d)(xx, rx)
                })
              }), (0, Wx.jsx)("td", {
                children: (0, tx.N)(Ox.ccu)
              }), (0, Wx.jsx)("td", {
                children: (0, tx.N)(Ox.favourites)
              })]
            })
          }
        }), nx && (0, Wx.jsx)(Yx, {})]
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
  6077: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);