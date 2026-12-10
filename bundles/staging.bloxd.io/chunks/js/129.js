export const id = 129;
export const ids = [129];
export const modules = {
  7185: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ps
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1656),
      Es = Gs(1749),
      Ks = Gs(4630),
      bs = Gs(763),
      os = Gs(4592),
      Zs = Gs(5881),
      Us = Gs(1481);

    function Ps(ss) {
      let {
        game: ws
      } = ss;
      const Gs = (0, bs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        us = (0, os.f)(ws, Gs),
        Ps = (0, Ks.h)(us),
        xs = void 0 !== Ps.blurhash;
      return (0, Us.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ps.isLoading && !xs && (0, Us.jsx)(Es.d, {
          loaderType: "Secondary"
        }), !Ps.failed && (null !== Ps.src || xs) && (0, Us.jsx)("div", {
          className: ns()("SchematicImage", Zs.g, {
            SchematicImageFadeIn: Ps.fadeIn && !xs
          }),
          style: (0, Zs.e)(Ps),
          children: (0, Us.jsx)(Zs.d, {
            image: Ps
          })
        }), Ps.failed && (0, Us.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Us.jsx)(cs.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7169: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => Fs
    });
    Gs(7178);
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(405),
      Ks = Gs(1277),
      bs = Gs(394),
      os = Gs(1389),
      Zs = Gs(1311),
      Us = Gs(1798),
      Ps = Gs(7185),
      xs = Gs(1733),
      qs = Gs(7190),
      ks = Gs(1749),
      Qs = Gs(1817),
      Ms = Gs(2706),
      ls = Gs(1656),
      Cs = Gs(1275),
      ms = Gs(4115),
      gs = Gs(7194),
      rs = Gs(1840),
      Ds = Gs(1481);

    function ys() {
      const {
        t: ss
      } = (0, os.B)(), ws = (0, Qs.useNavigatePreserveSearch)(), Gs = (0, ms.o)(), ns = (0, us.useMemo)((() => [...Cs.e].sort(((ws, us) => {
        var ns, cs;
        const Es = (null !== (ns = (0, ms.d)(us, Gs)) && void 0 !== ns ? ns : 0) - (null !== (cs = (0, ms.d)(ws, Gs)) && void 0 !== cs ? cs : 0);
        return 0 !== Es ? Es : (0, rs.o)(ws, ss).localeCompare((0, rs.o)(us, ss))
      }))), [Gs, ss]);
      return (0, Ds.jsxs)(Ds.Fragment, {
        children: [(0, Ds.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Ds.jsx)("h1", {
            className: "StudioPageTitle",
            children: ss("studio:firstPartyGames")
          })
        }), (0, Ds.jsx)(qs.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ss("general:game")
          }, {
            key: "ccu",
            header: ss("studio:metricCcu")
          }],
          rows: ns,
          getRowKey: ss => ss,
          renderRow: us => {
            var ns;
            return (0, Ds.jsxs)("tr", {
              onClick: () => {
                ws((0, rs.r)((0, Ks.g)(us, !0)))
              },
              children: [(0, Ds.jsx)("td", {
                children: (0, Ds.jsx)(gs.e, {
                  thumbnail: (0, Ds.jsx)(gs.c, {
                    game: us
                  }),
                  name: (0, rs.o)(us, ss)
                })
              }), (0, Ds.jsx)("td", {
                children: (0, bs.I)(null !== (ns = (0, ms.d)(us, Gs)) && void 0 !== ns ? ns : 0)
              })]
            })
          }
        })]
      })
    }

    function Fs() {
      const {
        t: ss
      } = (0, os.B)(), ws = (0, Qs.useNavigatePreserveSearch)(), {
        userContext: Gs,
        isUserContextUpdating: ns
      } = (0, Zs.d)(), {
        isCreating: Cs,
        create: ms
      } = (0, Ms.i)(), [Fs, zs] = (0, us.useState)(null), [Os, Is] = (0, us.useState)(null), [es, Bs] = (0, us.useState)(!1);
      (0, us.useEffect)((() => {
        ns || (Bs(!1), Us.e.getPublishedGamePreviews(Gs, {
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
          zs({
            ...ss,
            results: (0, Es.fb)(ss.results)
          })
        })).catch((ss => {
          console.error("Failed to get owned published games", ss), Bs(!0)
        })), Us.e.getOwnedUnpublishedGames(Gs).then((ss => {
          Is(ss)
        })).catch((ss => {
          console.error("Failed to get owned unpublished games", ss), Bs(!0)
        })))
      }), [ns, Gs]);
      const Hs = null !== Fs && null !== Os ? [...Fs.results, ...Os] : [],
        Ts = !es && (null === Fs || null === Os),
        hs = !Ts && !es && 0 === Hs.length,
        Ss = !ns && Gs.playerHasRank("developer");
      return (0, Ds.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, Ds.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Ds.jsx)("h1", {
            className: "StudioPageTitle",
            children: ss("studio:myGames")
          }), (0, Ds.jsxs)(xs.q, {
            onClick: ms,
            loading: Cs,
            children: [(0, Ds.jsx)(ls.e, {
              name: "plus"
            }), " ", ss("homePage:createCustomGame")]
          })]
        }), Ts && (0, Ds.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Ds.jsx)(ks.d, {})
        }), es && (0, Ds.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ss("studio:failedToLoadGames")
        }), hs && (0, Ds.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ss("studio:noGamesYet")
        }), !Ts && !es && !hs && (0, Ds.jsx)(qs.d, {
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
          rows: Hs,
          getRowKey: ss => ss.schematicId,
          renderRow: Gs => {
            const us = function(ss) {
              return (0, rs.g)(ss.gamePublished, "takenDown" in ss && ss.takenDown)
            }(Gs);
            return (0, Ds.jsxs)("tr", {
              onClick: () => {
                var ss;
                ss = Gs.schematicId, ws((0, rs.r)((0, Ks.e)(ss)))
              },
              children: [(0, Ds.jsx)("td", {
                children: (0, Ds.jsx)(gs.e, {
                  thumbnail: (0, Ds.jsx)(Ps.c, {
                    game: Gs
                  }),
                  name: Gs.name
                })
              }), (0, Ds.jsx)("td", {
                children: (0, Ds.jsx)("span", {
                  className: cs()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === us,
                    StudioGameListStatusChipTakenDown: "takenDown" === us
                  }),
                  children: (0, rs.d)(ss, us)
                })
              }), (0, Ds.jsx)("td", {
                children: (0, bs.I)(Gs.ccu)
              }), (0, Ds.jsx)("td", {
                children: (0, bs.I)(Gs.favourites)
              })]
            })
          }
        }), Ss && (0, Ds.jsx)(ys, {})]
      })
    }
  },
  7194: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      e: () => cs
    });
    var us = Gs(1840),
      ns = Gs(1481);

    function cs(ss) {
      let {
        thumbnail: ws,
        name: Gs
      } = ss;
      return (0, ns.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, ns.jsx)("div", {
          className: "StudioTableThumbnail",
          children: ws
        }), (0, ns.jsx)("span", {
          className: "StudioTableGameName",
          children: Gs
        })]
      })
    }

    function Es(ss) {
      let {
        game: ws
      } = ss;
      return (0, ns.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, us.m)(ws),
        alt: ""
      })
    }
  },
  7190: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        columns: ws,
        rows: Gs,
        getRowKey: ns,
        renderRow: Ks,
        className: bs
      } = ss;
      return (0, Es.jsxs)("table", {
        className: cs()("Table", bs),
        children: [(0, Es.jsx)("thead", {
          children: (0, Es.jsx)("tr", {
            children: ws.map((ss => (0, Es.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Es.jsx)("tbody", {
          children: Gs.map(((ss, ws) => (0, Es.jsx)(us.Fragment, {
            children: Ks(ss, ws)
          }, ns(ss))))
        })]
      })
    }
  },
  7178: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);