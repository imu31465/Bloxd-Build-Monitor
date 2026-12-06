export const id = 125;
export const ids = [125];
export const modules = {
  6763: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ds
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1679),
      Ps = ts(1778),
      Os = ts(5448),
      zs = ts(763),
      hs = ts(4445),
      ps = ts(5469),
      xs = ts(1516);

    function Ds(ss) {
      let {
        game: Cs
      } = ss;
      const ts = (0, zs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        ks = (0, hs.f)(Cs, ts),
        Ds = (0, Os.f)(ks),
        qs = void 0 !== Ds.blurhash;
      return (0, xs.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ds.isLoading && !qs && (0, xs.jsx)(Ps.b, {
          loaderType: "Secondary"
        }), !Ds.failed && (null !== Ds.src || qs) && (0, xs.jsx)("div", {
          className: os()("SchematicImage", ps.l, {
            SchematicImageFadeIn: Ds.fadeIn && !qs
          }),
          style: (0, ps.i)(Ds),
          children: (0, xs.jsx)(ps.e, {
            image: Ds
          })
        }), Ds.failed && (0, xs.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xs.jsx)(Es.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6751: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => ls
    });
    ts(6757);
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(392),
      Os = ts(1300),
      zs = ts(380),
      hs = ts(1428),
      ps = ts(1343),
      xs = ts(1824),
      Ds = ts(6763),
      qs = ts(1766),
      fs = ts(6768),
      Hs = ts(1778),
      Ts = ts(1839),
      Ms = ts(6079),
      ws = ts(1679),
      Xs = ts(1294),
      As = ts(4005),
      Ss = ts(6773),
      us = ts(1870),
      ns = ts(1516);

    function vs() {
      const {
        t: ss
      } = (0, hs.F)(), Cs = (0, Ts.useNavigatePreserveSearch)(), ts = (0, As.j)(), os = (0, ks.useMemo)((() => [...Xs.d].sort(((Cs, ks) => {
        var os, Es;
        const Ps = (null !== (os = (0, As.d)(ks, ts)) && void 0 !== os ? os : 0) - (null !== (Es = (0, As.d)(Cs, ts)) && void 0 !== Es ? Es : 0);
        return 0 !== Ps ? Ps : (0, us.o)(Cs, ss).localeCompare((0, us.o)(ks, ss))
      }))), [ts, ss]);
      return (0, ns.jsxs)(ns.Fragment, {
        children: [(0, ns.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, ns.jsx)("h1", {
            className: "StudioPageTitle",
            children: ss("studio:firstPartyGames")
          })
        }), (0, ns.jsx)(fs.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ss("general:game")
          }, {
            key: "ccu",
            header: ss("studio:metricCcu")
          }],
          rows: os,
          getRowKey: ss => ss,
          renderRow: ks => {
            var os;
            return (0, ns.jsxs)("tr", {
              onClick: () => {
                Cs((0, us.q)((0, Os.f)(ks, !0)))
              },
              children: [(0, ns.jsx)("td", {
                children: (0, ns.jsx)(Ss.e, {
                  thumbnail: (0, ns.jsx)(Ss.d, {
                    game: ks
                  }),
                  name: (0, us.o)(ks, ss)
                })
              }), (0, ns.jsx)("td", {
                children: (0, zs.J)(null !== (os = (0, As.d)(ks, ts)) && void 0 !== os ? os : 0)
              })]
            })
          }
        })]
      })
    }

    function ls() {
      const {
        t: ss
      } = (0, hs.F)(), Cs = (0, Ts.useNavigatePreserveSearch)(), {
        userContext: ts,
        isUserContextUpdating: os
      } = (0, ps.b)(), {
        isCreating: Xs,
        create: As
      } = (0, Ms.d)(), [ls, Vs] = (0, ks.useState)(null), [Gs, as] = (0, ks.useState)(null), [Fs, Bs] = (0, ks.useState)(!1);
      (0, ks.useEffect)((() => {
        os || (Bs(!1), xs.e.getPublishedGamePreviews(ts, {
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
          Vs({
            ...ss,
            results: (0, Ps.bb)(ss.results)
          })
        })).catch((ss => {
          console.error("Failed to get owned published games", ss), Bs(!0)
        })), xs.e.getOwnedUnpublishedGames(ts).then((ss => {
          as(ss)
        })).catch((ss => {
          console.error("Failed to get owned unpublished games", ss), Bs(!0)
        })))
      }), [os, ts]);
      const bs = null !== ls && null !== Gs ? [...ls.results, ...Gs] : [],
        cs = !Fs && (null === ls || null === Gs),
        Ks = !cs && !Fs && 0 === bs.length,
        Rs = !os && ts.playerHasRank("developer");
      return (0, ns.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, ns.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, ns.jsx)("h1", {
            className: "StudioPageTitle",
            children: ss("studio:myGames")
          }), (0, ns.jsxs)(qs.h, {
            onClick: As,
            loading: Xs,
            children: [(0, ns.jsx)(ws.c, {
              name: "plus"
            }), " ", ss("homePage:createCustomGame")]
          })]
        }), cs && (0, ns.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, ns.jsx)(Hs.b, {})
        }), Fs && (0, ns.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ss("studio:failedToLoadGames")
        }), Ks && (0, ns.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ss("studio:noGamesYet")
        }), !cs && !Fs && !Ks && (0, ns.jsx)(fs.d, {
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
          rows: bs,
          getRowKey: ss => ss.schematicId,
          renderRow: ts => {
            const ks = function(ss) {
              return (0, us.e)(ss.gamePublished, "takenDown" in ss && ss.takenDown)
            }(ts);
            return (0, ns.jsxs)("tr", {
              onClick: () => {
                var ss;
                ss = ts.schematicId, Cs((0, us.q)((0, Os.b)(ss)))
              },
              children: [(0, ns.jsx)("td", {
                children: (0, ns.jsx)(Ss.e, {
                  thumbnail: (0, ns.jsx)(Ds.c, {
                    game: ts
                  }),
                  name: ts.name
                })
              }), (0, ns.jsx)("td", {
                children: (0, ns.jsx)("span", {
                  className: Es()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === ks,
                    StudioGameListStatusChipTakenDown: "takenDown" === ks
                  }),
                  children: (0, us.d)(ss, ks)
                })
              }), (0, ns.jsx)("td", {
                children: (0, zs.J)(ts.ccu)
              }), (0, ns.jsx)("td", {
                children: (0, zs.J)(ts.favourites)
              })]
            })
          }
        }), Rs && (0, ns.jsx)(vs, {})]
      })
    }
  },
  6773: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      e: () => Es
    });
    var ks = ts(1870),
      os = ts(1516);

    function Es(ss) {
      let {
        thumbnail: Cs,
        name: ts
      } = ss;
      return (0, os.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, os.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Cs
        }), (0, os.jsx)("span", {
          className: "StudioTableGameName",
          children: ts
        })]
      })
    }

    function Ps(ss) {
      let {
        game: Cs
      } = ss;
      return (0, os.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, ks.m)(Cs),
        alt: ""
      })
    }
  },
  6768: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(1516);

    function Os(ss) {
      let {
        columns: Cs,
        rows: ts,
        getRowKey: os,
        renderRow: Os,
        className: zs
      } = ss;
      return (0, Ps.jsxs)("table", {
        className: Es()("Table", zs),
        children: [(0, Ps.jsx)("thead", {
          children: (0, Ps.jsx)("tr", {
            children: Cs.map((ss => (0, Ps.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Ps.jsx)("tbody", {
          children: ts.map(((ss, Cs) => (0, Ps.jsx)(ks.Fragment, {
            children: Os(ss, Cs)
          }, os(ss))))
        })]
      })
    }
  },
  6757: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);