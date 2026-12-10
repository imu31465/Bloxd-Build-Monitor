export const id = 133;
export const ids = [133];
export const modules = {
  7069: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1686),
      nf = If(1776),
      Ef = If(4680),
      af = If(799),
      df = If(4649),
      sf = If(5861),
      Df = If(1474);

    function zf(ff) {
      let {
        game: tf
      } = ff;
      const If = (0, af.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bf = (0, df.f)(tf, If),
        zf = (0, Ef.f)(bf),
        uf = void 0 !== zf.blurhash;
      return (0, Df.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [zf.isLoading && !uf && (0, Df.jsx)(nf.d, {
          loaderType: "Secondary"
        }), !zf.failed && (null !== zf.src || uf) && (0, Df.jsx)("div", {
          className: ef()("SchematicImage", sf.g, {
            SchematicImageFadeIn: zf.fadeIn && !uf
          }),
          style: (0, sf.e)(zf),
          children: (0, Df.jsx)(sf.b, {
            image: zf
          })
        }), zf.failed && (0, Df.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Df.jsx)(Lf.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7058: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => lf
    });
    If(7067);
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(440),
      Ef = If(1273),
      af = If(429),
      df = If(1379),
      sf = If(1299),
      Df = If(1827),
      zf = If(7069),
      uf = If(1768),
      Xf = If(7078),
      of = If(1776),
      Cf = If(1845),
      wf = If(2796),
      Uf = If(1686),
      Jf = If(1268),
      rf = If(4172),
      Tf = If(7080),
      Of = If(1873),
      kf = If(1474);

    function Kf() {
      const {
        t: ff
      } = (0, df.B)(), tf = (0, Cf.useNavigatePreserveSearch)(), If = (0, rf.j)(), ef = (0, bf.useMemo)((() => [...Jf.c].sort(((tf, bf) => {
        var ef, Lf;
        const nf = (null !== (ef = (0, rf.e)(bf, If)) && void 0 !== ef ? ef : 0) - (null !== (Lf = (0, rf.e)(tf, If)) && void 0 !== Lf ? Lf : 0);
        return 0 !== nf ? nf : (0, Of.s)(tf, ff).localeCompare((0, Of.s)(bf, ff))
      }))), [If, ff]);
      return (0, kf.jsxs)(kf.Fragment, {
        children: [(0, kf.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, kf.jsx)("h1", {
            className: "StudioPageTitle",
            children: ff("studio:firstPartyGames")
          })
        }), (0, kf.jsx)(Xf.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ff("general:game")
          }, {
            key: "ccu",
            header: ff("studio:metricCcu")
          }],
          rows: ef,
          getRowKey: ff => ff,
          renderRow: bf => {
            var ef;
            return (0, kf.jsxs)("tr", {
              onClick: () => {
                tf((0, Of.t)((0, Ef.h)(bf, !0)))
              },
              children: [(0, kf.jsx)("td", {
                children: (0, kf.jsx)(Tf.d, {
                  thumbnail: (0, kf.jsx)(Tf.b, {
                    game: bf
                  }),
                  name: (0, Of.s)(bf, ff)
                })
              }), (0, kf.jsx)("td", {
                children: (0, af.D)(null !== (ef = (0, rf.e)(bf, If)) && void 0 !== ef ? ef : 0)
              })]
            })
          }
        })]
      })
    }

    function lf() {
      const {
        t: ff
      } = (0, df.B)(), tf = (0, Cf.useNavigatePreserveSearch)(), {
        userContext: If,
        isUserContextUpdating: ef
      } = (0, sf.c)(), {
        isCreating: Jf,
        create: rf
      } = (0, wf.h)(), [lf, Bf] = (0, bf.useState)(null), [Qf, Yf] = (0, bf.useState)(null), [Af, Sf] = (0, bf.useState)(!1);
      (0, bf.useEffect)((() => {
        ef || (Sf(!1), Df.d.getPublishedGamePreviews(If, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((ff => {
          Bf({
            ...ff,
            results: (0, nf.lb)(ff.results)
          })
        })).catch((ff => {
          console.error("Failed to get owned published games", ff), Sf(!0)
        })), Df.d.getOwnedUnpublishedGames(If).then((ff => {
          Yf(ff)
        })).catch((ff => {
          console.error("Failed to get owned unpublished games", ff), Sf(!0)
        })))
      }), [ef, If]);
      const Vf = null !== lf && null !== Qf ? [...lf.results, ...Qf] : [],
        jf = !Af && (null === lf || null === Qf),
        Rf = !jf && !Af && 0 === Vf.length,
        Pf = !ef && If.playerHasRank("developer");
      return (0, kf.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, kf.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, kf.jsx)("h1", {
            className: "StudioPageTitle",
            children: ff("studio:myGames")
          }), (0, kf.jsxs)(uf.q, {
            onClick: rf,
            loading: Jf,
            children: [(0, kf.jsx)(Uf.b, {
              name: "plus"
            }), " ", ff("homePage:createCustomGame")]
          })]
        }), jf && (0, kf.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, kf.jsx)(of.d, {})
        }), Af && (0, kf.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ff("studio:failedToLoadGames")
        }), Rf && (0, kf.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ff("studio:noGamesYet")
        }), !jf && !Af && !Rf && (0, kf.jsx)(Xf.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ff("general:game")
          }, {
            key: "status",
            header: ff("general:status")
          }, {
            key: "ccu",
            header: ff("studio:metricCcu")
          }, {
            key: "favourites",
            header: ff("general:favourites")
          }],
          rows: Vf,
          getRowKey: ff => ff.schematicId,
          renderRow: If => {
            const bf = function(ff) {
              return (0, Of.d)(ff.gamePublished, "takenDown" in ff && ff.takenDown)
            }(If);
            return (0, kf.jsxs)("tr", {
              onClick: () => {
                var ff;
                ff = If.schematicId, tf((0, Of.t)((0, Ef.e)(ff)))
              },
              children: [(0, kf.jsx)("td", {
                children: (0, kf.jsx)(Tf.d, {
                  thumbnail: (0, kf.jsx)(zf.e, {
                    game: If
                  }),
                  name: If.name
                })
              }), (0, kf.jsx)("td", {
                children: (0, kf.jsx)("span", {
                  className: Lf()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === bf,
                    StudioGameListStatusChipTakenDown: "takenDown" === bf
                  }),
                  children: (0, Of.c)(ff, bf)
                })
              }), (0, kf.jsx)("td", {
                children: (0, af.D)(If.ccu)
              }), (0, kf.jsx)("td", {
                children: (0, af.D)(If.favourites)
              })]
            })
          }
        }), Pf && (0, kf.jsx)(Kf, {})]
      })
    }
  },
  7080: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      d: () => Lf
    });
    var bf = If(1873),
      ef = If(1474);

    function Lf(ff) {
      let {
        thumbnail: tf,
        name: If
      } = ff;
      return (0, ef.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, ef.jsx)("div", {
          className: "StudioTableThumbnail",
          children: tf
        }), (0, ef.jsx)("span", {
          className: "StudioTableGameName",
          children: If
        })]
      })
    }

    function nf(ff) {
      let {
        game: tf
      } = ff;
      return (0, ef.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, bf.o)(tf),
        alt: ""
      })
    }
  },
  7078: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(1474);

    function Ef(ff) {
      let {
        columns: tf,
        rows: If,
        getRowKey: ef,
        renderRow: Ef,
        className: af
      } = ff;
      return (0, nf.jsxs)("table", {
        className: Lf()("Table", af),
        children: [(0, nf.jsx)("thead", {
          children: (0, nf.jsx)("tr", {
            children: tf.map((ff => (0, nf.jsx)("th", {
              children: ff.header
            }, ff.key)))
          })
        }), (0, nf.jsx)("tbody", {
          children: If.map(((ff, tf) => (0, nf.jsx)(bf.Fragment, {
            children: Ef(ff, tf)
          }, ef(ff))))
        })]
      })
    }
  },
  7067: () => {}
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);