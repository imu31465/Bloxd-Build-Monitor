export const id = 128;
export const ids = [128];
export const modules = {
  6921: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => wb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1729),
      Sb = Qb(1821),
      rb = Qb(4551),
      fb = Qb(810),
      mb = Qb(4515),
      Ab = Qb(5607),
      Fb = Qb(1569);

    function wb(bb) {
      let {
        game: Lb
      } = bb;
      const Qb = (0, fb.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Yb = (0, mb.g)(Lb, Qb),
        wb = (0, rb.c)(Yb),
        Xb = void 0 !== wb.blurhash;
      return (0, Fb.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [wb.isLoading && !Xb && (0, Fb.jsx)(Sb.c, {
          loaderType: "Secondary"
        }), !wb.failed && (null !== wb.src || Xb) && (0, Fb.jsx)("div", {
          className: Vb()("SchematicImage", Ab.e, {
            SchematicImageFadeIn: wb.fadeIn && !Xb
          }),
          style: (0, Ab.d)(wb),
          children: (0, Fb.jsx)(Ab.b, {
            image: wb
          })
        }), wb.failed && (0, Fb.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Fb.jsx)(Hb.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6909: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => gb
    });
    Qb(6917);
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(430),
      rb = Qb(1360),
      fb = Qb(424),
      mb = Qb(1477),
      Ab = Qb(1400),
      Fb = Qb(1868),
      wb = Qb(6921),
      Xb = Qb(1811),
      Gb = Qb(6928),
      Tb = Qb(1821),
      kb = Qb(1889),
      ib = Qb(6212),
      ab = Qb(1729),
      lb = Qb(1353),
      Nb = Qb(4014),
      sb = Qb(6934),
      xb = Qb(1916),
      zb = Qb(1569);

    function Pb() {
      const {
        t: bb
      } = (0, mb.F)(), Lb = (0, kb.useNavigatePreserveSearch)(), Qb = (0, Nb.j)(), Vb = (0, Yb.useMemo)((() => [...lb.c].sort(((Lb, Yb) => {
        var Vb, Hb;
        const Sb = (null !== (Vb = (0, Nb.c)(Yb, Qb)) && void 0 !== Vb ? Vb : 0) - (null !== (Hb = (0, Nb.c)(Lb, Qb)) && void 0 !== Hb ? Hb : 0);
        return 0 !== Sb ? Sb : (0, xb.o)(Lb, bb).localeCompare((0, xb.o)(Yb, bb))
      }))), [Qb, bb]);
      return (0, zb.jsxs)(zb.Fragment, {
        children: [(0, zb.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, zb.jsx)("h1", {
            className: "StudioPageTitle",
            children: bb("studio:firstPartyGames")
          })
        }), (0, zb.jsx)(Gb.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: bb("general:game")
          }, {
            key: "ccu",
            header: bb("studio:metricCcu")
          }],
          rows: Vb,
          getRowKey: bb => bb,
          renderRow: Yb => {
            var Vb;
            return (0, zb.jsxs)("tr", {
              onClick: () => {
                Lb((0, xb.p)((0, rb.e)(Yb, !0)))
              },
              children: [(0, zb.jsx)("td", {
                children: (0, zb.jsx)(sb.f, {
                  thumbnail: (0, zb.jsx)(sb.d, {
                    game: Yb
                  }),
                  name: (0, xb.o)(Yb, bb)
                })
              }), (0, zb.jsx)("td", {
                children: (0, fb.N)(null !== (Vb = (0, Nb.c)(Yb, Qb)) && void 0 !== Vb ? Vb : 0)
              })]
            })
          }
        })]
      })
    }

    function gb() {
      const {
        t: bb
      } = (0, mb.F)(), Lb = (0, kb.useNavigatePreserveSearch)(), {
        userContext: Qb,
        isUserContextUpdating: Vb
      } = (0, Ab.e)(), {
        isCreating: lb,
        create: Nb
      } = (0, ib.d)(), [gb, Jb] = (0, Yb.useState)(null), [eb, Kb] = (0, Yb.useState)(null), [pb, Mb] = (0, Yb.useState)(!1);
      (0, Yb.useEffect)((() => {
        Vb || (Mb(!1), Fb.c.getPublishedGamePreviews(Qb, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((bb => {
          Jb({
            ...bb,
            results: (0, Sb.eb)(bb.results)
          })
        })).catch((bb => {
          console.error("Failed to get owned published games", bb), Mb(!0)
        })), Fb.c.getOwnedUnpublishedGames(Qb).then((bb => {
          Kb(bb)
        })).catch((bb => {
          console.error("Failed to get owned unpublished games", bb), Mb(!0)
        })))
      }), [Vb, Qb]);
      const ob = null !== gb && null !== eb ? [...gb.results, ...eb] : [],
        jb = !pb && (null === gb || null === eb),
        Ib = !jb && !pb && 0 === ob.length,
        Eb = !Vb && Qb.playerHasRank("developer");
      return (0, zb.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, zb.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, zb.jsx)("h1", {
            className: "StudioPageTitle",
            children: bb("studio:myGames")
          }), (0, zb.jsxs)(Xb.m, {
            onClick: Nb,
            loading: lb,
            children: [(0, zb.jsx)(ab.b, {
              name: "plus"
            }), " ", bb("homePage:createCustomGame")]
          })]
        }), jb && (0, zb.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, zb.jsx)(Tb.c, {})
        }), pb && (0, zb.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: bb("studio:failedToLoadGames")
        }), Ib && (0, zb.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: bb("studio:noGamesYet")
        }), !jb && !pb && !Ib && (0, zb.jsx)(Gb.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: bb("general:game")
          }, {
            key: "status",
            header: bb("general:status")
          }, {
            key: "ccu",
            header: bb("studio:metricCcu")
          }, {
            key: "favourites",
            header: bb("general:favourites")
          }],
          rows: ob,
          getRowKey: bb => bb.schematicId,
          renderRow: Qb => {
            const Yb = function(bb) {
              return (0, xb.e)(bb.gamePublished, "takenDown" in bb && bb.takenDown)
            }(Qb);
            return (0, zb.jsxs)("tr", {
              onClick: () => {
                var bb;
                bb = Qb.schematicId, Lb((0, xb.p)((0, rb.c)(bb)))
              },
              children: [(0, zb.jsx)("td", {
                children: (0, zb.jsx)(sb.f, {
                  thumbnail: (0, zb.jsx)(wb.d, {
                    game: Qb
                  }),
                  name: Qb.name
                })
              }), (0, zb.jsx)("td", {
                children: (0, zb.jsx)("span", {
                  className: Hb()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === Yb,
                    StudioGameListStatusChipTakenDown: "takenDown" === Yb
                  }),
                  children: (0, xb.d)(bb, Yb)
                })
              }), (0, zb.jsx)("td", {
                children: (0, fb.N)(Qb.ccu)
              }), (0, zb.jsx)("td", {
                children: (0, fb.N)(Qb.favourites)
              })]
            })
          }
        }), Eb && (0, zb.jsx)(Pb, {})]
      })
    }
  },
  6934: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      f: () => Hb
    });
    var Yb = Qb(1916),
      Vb = Qb(1569);

    function Hb(bb) {
      let {
        thumbnail: Lb,
        name: Qb
      } = bb;
      return (0, Vb.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Vb.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Lb
        }), (0, Vb.jsx)("span", {
          className: "StudioTableGameName",
          children: Qb
        })]
      })
    }

    function Sb(bb) {
      let {
        game: Lb
      } = bb;
      return (0, Vb.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Yb.n)(Lb),
        alt: ""
      })
    }
  },
  6928: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        columns: Lb,
        rows: Qb,
        getRowKey: Vb,
        renderRow: rb,
        className: fb
      } = bb;
      return (0, Sb.jsxs)("table", {
        className: Hb()("Table", fb),
        children: [(0, Sb.jsx)("thead", {
          children: (0, Sb.jsx)("tr", {
            children: Lb.map((bb => (0, Sb.jsx)("th", {
              children: bb.header
            }, bb.key)))
          })
        }), (0, Sb.jsx)("tbody", {
          children: Qb.map(((bb, Lb) => (0, Sb.jsx)(Yb.Fragment, {
            children: rb(bb, Lb)
          }, Vb(bb))))
        })]
      })
    }
  },
  6917: () => {}
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);