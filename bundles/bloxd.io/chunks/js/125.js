export const id = 125;
export const ids = [125];
export const modules = {
  6597: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1713),
      bs = qs(1796),
      gs = qs(5353),
      vs = qs(830),
      Fs = qs(4367),
      zs = qs(5374),
      Xs = qs(1552);

    function ds(ss) {
      let {
        game: Ms
      } = ss;
      const qs = (0, vs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Ps = (0, Fs.e)(Ms, qs),
        ds = (0, gs.g)(Ps),
        os = void 0 !== ds.blurhash;
      return (0, Xs.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ds.isLoading && !os && (0, Xs.jsx)(bs.c, {
          loaderType: "Secondary"
        }), !ds.failed && (null !== ds.src || os) && (0, Xs.jsx)("div", {
          className: as()("SchematicImage", zs.l, {
            SchematicImageFadeIn: ds.fadeIn && !os
          }),
          style: (0, zs.i)(ds),
          children: (0, Xs.jsx)(zs.e, {
            image: ds
          })
        }), ds.failed && (0, Xs.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Xs.jsx)(Ys.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6586: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => cs
    });
    qs(6594);
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(436),
      gs = qs(1326),
      vs = qs(422),
      Fs = qs(1467),
      zs = qs(1368),
      Xs = qs(1831),
      ds = qs(6597),
      os = qs(1785),
      Bs = qs(6604),
      Os = qs(1796),
      is = qs(1855),
      Ds = qs(5955),
      ts = qs(1713),
      Gs = qs(1318),
      Zs = qs(3977),
      Us = qs(6613),
      Qs = qs(1880),
      Ws = qs(1552);

    function Es() {
      const {
        t: ss
      } = (0, Fs.H)(), Ms = (0, is.useNavigatePreserveSearch)(), qs = (0, Zs.l)(), as = (0, Ps.useMemo)((() => [...Gs.d].sort(((Ms, Ps) => {
        var as, Ys;
        const bs = (null !== (as = (0, Zs.c)(Ps, qs)) && void 0 !== as ? as : 0) - (null !== (Ys = (0, Zs.c)(Ms, qs)) && void 0 !== Ys ? Ys : 0);
        return 0 !== bs ? bs : (0, Qs.r)(Ms, ss).localeCompare((0, Qs.r)(Ps, ss))
      }))), [qs, ss]);
      return (0, Ws.jsxs)(Ws.Fragment, {
        children: [(0, Ws.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Ws.jsx)("h1", {
            className: "StudioPageTitle",
            children: ss("studio:firstPartyGames")
          })
        }), (0, Ws.jsx)(Bs.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ss("general:game")
          }, {
            key: "ccu",
            header: ss("studio:metricCcu")
          }],
          rows: as,
          getRowKey: ss => ss,
          renderRow: Ps => {
            var as;
            return (0, Ws.jsxs)("tr", {
              onClick: () => {
                Ms((0, Qs.v)((0, gs.g)(Ps, !0)))
              },
              children: [(0, Ws.jsx)("td", {
                children: (0, Ws.jsx)(Us.d, {
                  thumbnail: (0, Ws.jsx)(Us.b, {
                    game: Ps
                  }),
                  name: (0, Qs.r)(Ps, ss)
                })
              }), (0, Ws.jsx)("td", {
                children: (0, vs.T)(null !== (as = (0, Zs.c)(Ps, qs)) && void 0 !== as ? as : 0)
              })]
            })
          }
        })]
      })
    }

    function cs() {
      const {
        t: ss
      } = (0, Fs.H)(), Ms = (0, is.useNavigatePreserveSearch)(), {
        userContext: qs,
        isUserContextUpdating: as
      } = (0, zs.b)(), {
        isCreating: Gs,
        create: Zs
      } = (0, Ds.f)(), [cs, Ss] = (0, Ps.useState)(null), [ps, Hs] = (0, Ps.useState)(null), [Ks, ns] = (0, Ps.useState)(!1);
      (0, Ps.useEffect)((() => {
        as || (ns(!1), Xs.e.getPublishedGamePreviews(qs, {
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
          Ss({
            ...ss,
            results: (0, bs.mb)(ss.results)
          })
        })).catch((ss => {
          console.error("Failed to get owned published games", ss), ns(!0)
        })), Xs.e.getOwnedUnpublishedGames(qs).then((ss => {
          Hs(ss)
        })).catch((ss => {
          console.error("Failed to get owned unpublished games", ss), ns(!0)
        })))
      }), [as, qs]);
      const Is = null !== cs && null !== ps ? [...cs.results, ...ps] : [],
        ks = !Ks && (null === cs || null === ps),
        xs = !ks && !Ks && 0 === Is.length,
        Ls = !as && qs.playerHasRank("developer");
      return (0, Ws.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, Ws.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Ws.jsx)("h1", {
            className: "StudioPageTitle",
            children: ss("studio:myGames")
          }), (0, Ws.jsxs)(os.j, {
            onClick: Zs,
            loading: Gs,
            children: [(0, Ws.jsx)(ts.c, {
              name: "plus"
            }), " ", ss("homePage:createCustomGame")]
          })]
        }), ks && (0, Ws.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Ws.jsx)(Os.c, {})
        }), Ks && (0, Ws.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ss("studio:failedToLoadGames")
        }), xs && (0, Ws.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ss("studio:noGamesYet")
        }), !ks && !Ks && !xs && (0, Ws.jsx)(Bs.e, {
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
          rows: Is,
          getRowKey: ss => ss.schematicId,
          renderRow: qs => {
            const Ps = function(ss) {
              return (0, Qs.h)(ss.gamePublished, "takenDown" in ss && ss.takenDown)
            }(qs);
            return (0, Ws.jsxs)("tr", {
              onClick: () => {
                var ss;
                ss = qs.schematicId, Ms((0, Qs.v)((0, gs.e)(ss)))
              },
              children: [(0, Ws.jsx)("td", {
                children: (0, Ws.jsx)(Us.d, {
                  thumbnail: (0, Ws.jsx)(ds.e, {
                    game: qs
                  }),
                  name: qs.name
                })
              }), (0, Ws.jsx)("td", {
                children: (0, Ws.jsx)("span", {
                  className: Ys()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === Ps,
                    StudioGameListStatusChipTakenDown: "takenDown" === Ps
                  }),
                  children: (0, Qs.d)(ss, Ps)
                })
              }), (0, Ws.jsx)("td", {
                children: (0, vs.T)(qs.ccu)
              }), (0, Ws.jsx)("td", {
                children: (0, vs.T)(qs.favourites)
              })]
            })
          }
        }), Ls && (0, Ws.jsx)(Es, {})]
      })
    }
  },
  6613: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      d: () => Ys
    });
    var Ps = qs(1880),
      as = qs(1552);

    function Ys(ss) {
      let {
        thumbnail: Ms,
        name: qs
      } = ss;
      return (0, as.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, as.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Ms
        }), (0, as.jsx)("span", {
          className: "StudioTableGameName",
          children: qs
        })]
      })
    }

    function bs(ss) {
      let {
        game: Ms
      } = ss;
      return (0, as.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Ps.p)(Ms),
        alt: ""
      })
    }
  },
  6604: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(1552);

    function gs(ss) {
      let {
        columns: Ms,
        rows: qs,
        getRowKey: as,
        renderRow: gs,
        className: vs
      } = ss;
      return (0, bs.jsxs)("table", {
        className: Ys()("Table", vs),
        children: [(0, bs.jsx)("thead", {
          children: (0, bs.jsx)("tr", {
            children: Ms.map((ss => (0, bs.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, bs.jsx)("tbody", {
          children: qs.map(((ss, Ms) => (0, bs.jsx)(Ps.Fragment, {
            children: gs(ss, Ms)
          }, as(ss))))
        })]
      })
    }
  },
  6594: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);