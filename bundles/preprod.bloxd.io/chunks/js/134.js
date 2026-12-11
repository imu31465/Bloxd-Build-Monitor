export const id = 134;
export const ids = [134];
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
  7260: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => bx
    });
    Hx(7267);
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(452),
      ox = Hx(1273),
      fx = Hx(444),
      cx = Hx(1391),
      Tx = Hx(1326),
      px = Hx(1834),
      hx = Hx(7273),
      Px = Hx(1772),
      Zx = Hx(7280),
      jx = Hx(1781),
      Yx = Hx(1845),
      Sx = Hx(2828),
      dx = Hx(1700),
      Gx = Hx(1268),
      ux = Hx(4235),
      ax = Hx(7288),
      Rx = Hx(1870),
      tx = Hx(1482);

    function Ax() {
      const {
        t: xx
      } = (0, cx.J)(), Ex = (0, Yx.useNavigatePreserveSearch)(), Hx = (0, ux.o)(), rx = (0, Kx.useMemo)((() => [...Gx.b].sort(((Ex, Kx) => {
        var rx, vx;
        const Bx = (null !== (rx = (0, ux.d)(Kx, Hx)) && void 0 !== rx ? rx : 0) - (null !== (vx = (0, ux.d)(Ex, Hx)) && void 0 !== vx ? vx : 0);
        return 0 !== Bx ? Bx : (0, Rx.l)(Ex, xx).localeCompare((0, Rx.l)(Kx, xx))
      }))), [Hx, xx]);
      return (0, tx.jsxs)(tx.Fragment, {
        children: [(0, tx.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, tx.jsx)("h1", {
            className: "StudioPageTitle",
            children: xx("studio:firstPartyGames")
          })
        }), (0, tx.jsx)(Zx.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: xx("general:game")
          }, {
            key: "ccu",
            header: xx("studio:metricCcu")
          }],
          rows: rx,
          getRowKey: xx => xx,
          renderRow: Kx => {
            var rx;
            return (0, tx.jsxs)("tr", {
              onClick: () => {
                Ex((0, Rx.p)((0, ox.h)(Kx, !0)))
              },
              children: [(0, tx.jsx)("td", {
                children: (0, tx.jsx)(ax.e, {
                  thumbnail: (0, tx.jsx)(ax.c, {
                    game: Kx
                  }),
                  name: (0, Rx.l)(Kx, xx)
                })
              }), (0, tx.jsx)("td", {
                children: (0, fx.L)(null !== (rx = (0, ux.d)(Kx, Hx)) && void 0 !== rx ? rx : 0)
              })]
            })
          }
        })]
      })
    }

    function bx() {
      const {
        t: xx
      } = (0, cx.J)(), Ex = (0, Yx.useNavigatePreserveSearch)(), {
        userContext: Hx,
        isUserContextUpdating: rx
      } = (0, Tx.c)(), {
        isCreating: Gx,
        create: ux
      } = (0, Sx.j)(), [bx, Qx] = (0, Kx.useState)(null), [nx, wx] = (0, Kx.useState)(null), [Dx, Fx] = (0, Kx.useState)(!1);
      (0, Kx.useEffect)((() => {
        rx || (Fx(!1), px.d.getPublishedGamePreviews(Hx, {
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
          Qx({
            ...xx,
            results: (0, Bx.bb)(xx.results)
          })
        })).catch((xx => {
          console.error("Failed to get owned published games", xx), Fx(!0)
        })), px.d.getOwnedUnpublishedGames(Hx).then((xx => {
          wx(xx)
        })).catch((xx => {
          console.error("Failed to get owned unpublished games", xx), Fx(!0)
        })))
      }), [rx, Hx]);
      const Xx = null !== bx && null !== nx ? [...bx.results, ...nx] : [],
        qx = !Dx && (null === bx || null === nx),
        gx = !qx && !Dx && 0 === Xx.length,
        Vx = !rx && Hx.playerHasRank("developer");
      return (0, tx.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, tx.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, tx.jsx)("h1", {
            className: "StudioPageTitle",
            children: xx("studio:myGames")
          }), (0, tx.jsxs)(Px.m, {
            onClick: ux,
            loading: Gx,
            children: [(0, tx.jsx)(dx.c, {
              name: "plus"
            }), " ", xx("homePage:createCustomGame")]
          })]
        }), qx && (0, tx.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, tx.jsx)(jx.d, {})
        }), Dx && (0, tx.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: xx("studio:failedToLoadGames")
        }), gx && (0, tx.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: xx("studio:noGamesYet")
        }), !qx && !Dx && !gx && (0, tx.jsx)(Zx.b, {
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
          renderRow: Hx => {
            const Kx = function(xx) {
              return (0, Rx.f)(xx.gamePublished, "takenDown" in xx && xx.takenDown)
            }(Hx);
            return (0, tx.jsxs)("tr", {
              onClick: () => {
                var xx;
                xx = Hx.schematicId, Ex((0, Rx.p)((0, ox.e)(xx)))
              },
              children: [(0, tx.jsx)("td", {
                children: (0, tx.jsx)(ax.e, {
                  thumbnail: (0, tx.jsx)(hx.c, {
                    game: Hx
                  }),
                  name: Hx.name
                })
              }), (0, tx.jsx)("td", {
                children: (0, tx.jsx)("span", {
                  className: vx()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === Kx,
                    StudioGameListStatusChipTakenDown: "takenDown" === Kx
                  }),
                  children: (0, Rx.d)(xx, Kx)
                })
              }), (0, tx.jsx)("td", {
                children: (0, fx.L)(Hx.ccu)
              }), (0, tx.jsx)("td", {
                children: (0, fx.L)(Hx.favourites)
              })]
            })
          }
        }), Vx && (0, tx.jsx)(Ax, {})]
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
  7267: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);