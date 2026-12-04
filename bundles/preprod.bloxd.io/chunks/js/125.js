export const id = 125;
export const ids = [125];
export const modules = {
  6705: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ks
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1676),
      Ys = xs(1787),
      Xs = xs(5402),
      rs = xs(803),
      Es = xs(4400),
      qs = xs(5422),
      Ns = xs(1518);

    function Ks(ss) {
      let {
        game: ds
      } = ss;
      const xs = (0, rs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        fs = (0, Es.e)(ds, xs),
        Ks = (0, Xs.d)(fs),
        ws = void 0 !== Ks.blurhash;
      return (0, Ns.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ks.isLoading && !ws && (0, Ns.jsx)(Ys.d, {
          loaderType: "Secondary"
        }), !Ks.failed && (null !== Ks.src || ws) && (0, Ns.jsx)("div", {
          className: Bs()("SchematicImage", qs.m, {
            SchematicImageFadeIn: Ks.fadeIn && !ws
          }),
          style: (0, qs.i)(Ks),
          children: (0, Ns.jsx)(qs.e, {
            image: Ks
          })
        }), Ks.failed && (0, Ns.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ns.jsx)(Gs.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6692: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => bs
    });
    xs(6697);
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(447),
      Xs = xs(1294),
      rs = xs(439),
      Es = xs(1418),
      qs = xs(1331),
      Ns = xs(1831),
      Ks = xs(6705),
      ws = xs(1774),
      Ls = xs(6708),
      Vs = xs(1787),
      Fs = xs(1852),
      is = xs(6039),
      Os = xs(1676),
      ps = xs(1290),
      us = xs(3982),
      gs = xs(6710),
      es = xs(1877),
      Rs = xs(1518);

    function Ss() {
      const {
        t: ss
      } = (0, Es.I)(), ds = (0, Fs.useNavigatePreserveSearch)(), xs = (0, us.q)(), Bs = (0, fs.useMemo)((() => [...ps.c].sort(((ds, fs) => {
        var Bs, Gs;
        const Ys = (null !== (Bs = (0, us.e)(fs, xs)) && void 0 !== Bs ? Bs : 0) - (null !== (Gs = (0, us.e)(ds, xs)) && void 0 !== Gs ? Gs : 0);
        return 0 !== Ys ? Ys : (0, es.o)(ds, ss).localeCompare((0, es.o)(fs, ss))
      }))), [xs, ss]);
      return (0, Rs.jsxs)(Rs.Fragment, {
        children: [(0, Rs.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Rs.jsx)("h1", {
            className: "StudioPageTitle",
            children: ss("studio:firstPartyGames")
          })
        }), (0, Rs.jsx)(Ls.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ss("general:game")
          }, {
            key: "ccu",
            header: ss("studio:metricCcu")
          }],
          rows: Bs,
          getRowKey: ss => ss,
          renderRow: fs => {
            var Bs;
            return (0, Rs.jsxs)("tr", {
              onClick: () => {
                ds((0, es.p)((0, Xs.g)(fs, !0)))
              },
              children: [(0, Rs.jsx)("td", {
                children: (0, Rs.jsx)(gs.f, {
                  thumbnail: (0, Rs.jsx)(gs.e, {
                    game: fs
                  }),
                  name: (0, es.o)(fs, ss)
                })
              }), (0, Rs.jsx)("td", {
                children: (0, rs.M)(null !== (Bs = (0, us.e)(fs, xs)) && void 0 !== Bs ? Bs : 0)
              })]
            })
          }
        })]
      })
    }

    function bs() {
      const {
        t: ss
      } = (0, Es.I)(), ds = (0, Fs.useNavigatePreserveSearch)(), {
        userContext: xs,
        isUserContextUpdating: Bs
      } = (0, qs.d)(), {
        isCreating: ps,
        create: us
      } = (0, is.c)(), [bs, Ws] = (0, fs.useState)(null), [cs, Hs] = (0, fs.useState)(null), [vs, Us] = (0, fs.useState)(!1);
      (0, fs.useEffect)((() => {
        Bs || (Us(!1), Ns.b.getPublishedGamePreviews(xs, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((ss => {
          Ws({
            ...ss,
            results: (0, Ys.rb)(ss.results)
          })
        })).catch((ss => {
          console.error("Failed to get owned published games", ss), Us(!0)
        })), Ns.b.getOwnedUnpublishedGames(xs).then((ss => {
          Hs(ss)
        })).catch((ss => {
          console.error("Failed to get owned unpublished games", ss), Us(!0)
        })))
      }), [Bs, xs]);
      const Ts = null !== bs && null !== cs ? [...bs.results, ...cs] : [],
        ys = !vs && (null === bs || null === cs),
        Zs = !ys && !vs && 0 === Ts.length,
        Cs = !Bs && xs.playerHasRank("developer");
      return (0, Rs.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, Rs.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Rs.jsx)("h1", {
            className: "StudioPageTitle",
            children: ss("studio:myGames")
          }), (0, Rs.jsxs)(ws.l, {
            onClick: us,
            loading: ps,
            children: [(0, Rs.jsx)(Os.e, {
              name: "plus"
            }), " ", ss("homePage:createCustomGame")]
          })]
        }), ys && (0, Rs.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Rs.jsx)(Vs.d, {})
        }), vs && (0, Rs.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ss("studio:failedToLoadGames")
        }), Zs && (0, Rs.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ss("studio:noGamesYet")
        }), !ys && !vs && !Zs && (0, Rs.jsx)(Ls.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ss("general:game")
          }, {
            key: "status",
            header: ss("general:status")
          }, {
            key: "ccu",
            header: ss("studio:metricCcu")
          }, {
            key: "favourites",
            header: ss("general:favourites")
          }],
          rows: Ts,
          getRowKey: ss => ss.schematicId,
          renderRow: xs => {
            const fs = function(ss) {
              return (0, es.f)(ss.gamePublished, "takenDown" in ss && ss.takenDown)
            }(xs);
            return (0, Rs.jsxs)("tr", {
              onClick: () => {
                var ss;
                ss = xs.schematicId, ds((0, es.p)((0, Xs.d)(ss)))
              },
              children: [(0, Rs.jsx)("td", {
                children: (0, Rs.jsx)(gs.f, {
                  thumbnail: (0, Rs.jsx)(Ks.b, {
                    game: xs
                  }),
                  name: xs.name
                })
              }), (0, Rs.jsx)("td", {
                children: (0, Rs.jsx)("span", {
                  className: Gs()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === fs,
                    StudioGameListStatusChipTakenDown: "takenDown" === fs
                  }),
                  children: (0, es.e)(ss, fs)
                })
              }), (0, Rs.jsx)("td", {
                children: (0, rs.M)(xs.ccu)
              }), (0, Rs.jsx)("td", {
                children: (0, rs.M)(xs.favourites)
              })]
            })
          }
        }), Cs && (0, Rs.jsx)(Ss, {})]
      })
    }
  },
  6710: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      f: () => Gs
    });
    var fs = xs(1877),
      Bs = xs(1518);

    function Gs(ss) {
      let {
        thumbnail: ds,
        name: xs
      } = ss;
      return (0, Bs.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Bs.jsx)("div", {
          className: "StudioTableThumbnail",
          children: ds
        }), (0, Bs.jsx)("span", {
          className: "StudioTableGameName",
          children: xs
        })]
      })
    }

    function Ys(ss) {
      let {
        game: ds
      } = ss;
      return (0, Bs.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, fs.m)(ds),
        alt: ""
      })
    }
  },
  6708: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        columns: ds,
        rows: xs,
        getRowKey: Bs,
        renderRow: Xs,
        className: rs
      } = ss;
      return (0, Ys.jsxs)("table", {
        className: Gs()("Table", rs),
        children: [(0, Ys.jsx)("thead", {
          children: (0, Ys.jsx)("tr", {
            children: ds.map((ss => (0, Ys.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Ys.jsx)("tbody", {
          children: xs.map(((ss, ds) => (0, Ys.jsx)(fs.Fragment, {
            children: Xs(ss, ds)
          }, Bs(ss))))
        })]
      })
    }
  },
  6697: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);