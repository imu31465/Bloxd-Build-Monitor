export const id = 117;
export const ids = [117];
export const modules = {
  6043: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => as
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(1500),
      Ks = fs(1491),
      ls = fs(5045),
      Fs = fs(128),
      vs = fs(5101),
      Us = fs(5080),
      Hs = fs(1357);

    function as(ss) {
      let {
        game: Qs
      } = ss;
      const fs = (0, Fs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Ts = (0, vs.d)(Qs, fs),
        as = (0, ls.i)(Ts),
        Bs = void 0 !== as.blurhash;
      return (0, Hs.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [as.isLoading && !Bs && (0, Hs.jsx)(Ks.c, {
          loaderType: "Secondary"
        }), !as.failed && (null !== as.src || Bs) && (0, Hs.jsx)("div", {
          className: ws()("SchematicImage", Us.f, {
            SchematicImageFadeIn: as.fadeIn && !Bs
          }),
          style: (0, Us.d)(as),
          children: (0, Hs.jsx)(Us.b, {
            image: as
          })
        }), as.failed && (0, Hs.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Hs.jsx)(Ds.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6033: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => hs
    });
    fs(6036);
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(340),
      ls = fs(1146),
      Fs = fs(1303),
      vs = fs(1260),
      Us = fs(1183),
      Hs = fs(1653),
      as = fs(6043),
      Bs = fs(1602),
      Os = fs(6052),
      As = fs(1491),
      Ms = fs(1672),
      ys = fs(5681),
      es = fs(1500),
      ns = fs(1128),
      Ns = fs(3681),
      cs = fs(6054),
      Gs = fs(1702),
      Cs = fs(1357);

    function ks() {
      const {
        t: ss
      } = (0, vs.D)(), Qs = (0, Ms.useNavigatePreserveSearch)(), fs = (0, Ns.q)(), ws = (0, Ts.useMemo)((() => [...ns.d].sort(((Qs, Ts) => {
        var ws, Ds;
        const Ks = (null !== (ws = (0, Ns.d)(Ts, fs)) && void 0 !== ws ? ws : 0) - (null !== (Ds = (0, Ns.d)(Qs, fs)) && void 0 !== Ds ? Ds : 0);
        return 0 !== Ks ? Ks : (0, Gs.p)(Qs, ss).localeCompare((0, Gs.p)(Ts, ss))
      }))), [fs, ss]);
      return (0, Cs.jsxs)(Cs.Fragment, {
        children: [(0, Cs.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Cs.jsx)("h1", {
            className: "StudioPageTitle",
            children: ss("studio:firstPartyGames")
          })
        }), (0, Cs.jsx)(Os.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ss("general:game")
          }, {
            key: "ccu",
            header: ss("studio:metricCcu")
          }],
          rows: ws,
          getRowKey: ss => ss,
          renderRow: Ts => {
            var ws;
            return (0, Cs.jsxs)("tr", {
              onClick: () => {
                Qs((0, Gs.r)((0, ls.d)(Ts, !0)))
              },
              children: [(0, Cs.jsx)("td", {
                children: (0, Cs.jsx)(cs.f, {
                  thumbnail: (0, Cs.jsx)(cs.b, {
                    game: Ts
                  }),
                  name: (0, Gs.p)(Ts, ss)
                })
              }), (0, Cs.jsx)("td", {
                children: (0, Fs.R)(null !== (ws = (0, Ns.d)(Ts, fs)) && void 0 !== ws ? ws : 0)
              })]
            })
          }
        })]
      })
    }

    function hs() {
      const {
        t: ss
      } = (0, vs.D)(), Qs = (0, Ms.useNavigatePreserveSearch)(), {
        userContext: fs,
        isUserContextUpdating: ws
      } = (0, Us.e)(), {
        isCreating: ns,
        create: Ns
      } = (0, ys.f)(), [hs, Zs] = (0, Ts.useState)(null), [Ls, ds] = (0, Ts.useState)(null), [ts, rs] = (0, Ts.useState)(!1);
      (0, Ts.useEffect)((() => {
        ws || (rs(!1), Hs.c.getPublishedGamePreviews(fs, {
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
          Zs({
            ...ss,
            results: (0, Ks.tb)(ss.results)
          })
        })).catch((ss => {
          console.error("Failed to get owned published games", ss), rs(!0)
        })), Hs.c.getOwnedUnpublishedGames(fs).then((ss => {
          ds(ss)
        })).catch((ss => {
          console.error("Failed to get owned unpublished games", ss), rs(!0)
        })))
      }), [ws, fs]);
      const us = null !== hs && null !== Ls ? [...hs.results, ...Ls] : [],
        Is = !ts && (null === hs || null === Ls),
        ps = !Is && !ts && 0 === us.length,
        xs = !ws && fs.playerHasRank("developer");
      return (0, Cs.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, Cs.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Cs.jsx)("h1", {
            className: "StudioPageTitle",
            children: ss("studio:myGames")
          }), (0, Cs.jsxs)(Bs.o, {
            onClick: Ns,
            loading: ns,
            children: [(0, Cs.jsx)(es.e, {
              name: "plus"
            }), " ", ss("homePage:createCustomGame")]
          })]
        }), Is && (0, Cs.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Cs.jsx)(As.c, {})
        }), ts && (0, Cs.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ss("studio:failedToLoadGames")
        }), ps && (0, Cs.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ss("studio:noGamesYet")
        }), !Is && !ts && !ps && (0, Cs.jsx)(Os.c, {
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
          rows: us,
          getRowKey: ss => ss.schematicId,
          renderRow: fs => {
            const Ts = function(ss) {
              return (0, Gs.i)(ss.gamePublished, "takenDown" in ss && ss.takenDown)
            }(fs);
            return (0, Cs.jsxs)("tr", {
              onClick: () => {
                var ss;
                ss = fs.schematicId, Qs((0, Gs.r)((0, ls.b)(ss)))
              },
              children: [(0, Cs.jsx)("td", {
                children: (0, Cs.jsx)(cs.f, {
                  thumbnail: (0, Cs.jsx)(as.e, {
                    game: fs
                  }),
                  name: fs.name
                })
              }), (0, Cs.jsx)("td", {
                children: (0, Cs.jsx)("span", {
                  className: Ds()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === Ts,
                    StudioGameListStatusChipTakenDown: "takenDown" === Ts
                  }),
                  children: (0, Gs.e)(ss, Ts)
                })
              }), (0, Cs.jsx)("td", {
                children: (0, Fs.R)(fs.ccu)
              }), (0, Cs.jsx)("td", {
                children: (0, Fs.R)(fs.favourites)
              })]
            })
          }
        }), xs && (0, Cs.jsx)(ks, {})]
      })
    }
  },
  6054: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      f: () => Ds
    });
    var Ts = fs(1702),
      ws = fs(1357);

    function Ds(ss) {
      let {
        thumbnail: Qs,
        name: fs
      } = ss;
      return (0, ws.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, ws.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Qs
        }), (0, ws.jsx)("span", {
          className: "StudioTableGameName",
          children: fs
        })]
      })
    }

    function Ks(ss) {
      let {
        game: Qs
      } = ss;
      return (0, ws.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Ts.n)(Qs),
        alt: ""
      })
    }
  },
  6052: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(1357);

    function ls(ss) {
      let {
        columns: Qs,
        rows: fs,
        getRowKey: ws,
        renderRow: ls,
        className: Fs
      } = ss;
      return (0, Ks.jsxs)("table", {
        className: Ds()("Table", Fs),
        children: [(0, Ks.jsx)("thead", {
          children: (0, Ks.jsx)("tr", {
            children: Qs.map((ss => (0, Ks.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Ks.jsx)("tbody", {
          children: fs.map(((ss, Qs) => (0, Ks.jsx)(Ts.Fragment, {
            children: ls(ss, Qs)
          }, ws(ss))))
        })]
      })
    }
  },
  6036: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);