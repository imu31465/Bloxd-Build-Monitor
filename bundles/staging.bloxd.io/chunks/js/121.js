export const id = 121;
export const ids = [121];
export const modules = {
  6169: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1554),
      Cr = tr(1548),
      br = tr(5098),
      kr = tr(144),
      Sr = tr(5142),
      Rr = tr(5129),
      Nr = tr(1423);

    function yr(rr) {
      let {
        game: Lr
      } = rr;
      const tr = (0, kr.is99NightsCrazyGamesBundle)() ? "large" : "small",
        pr = (0, Sr.h)(Lr, tr),
        yr = (0, br.g)(pr),
        qr = void 0 !== yr.blurhash;
      return (0, Nr.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [yr.isLoading && !qr && (0, Nr.jsx)(Cr.e, {
          loaderType: "Secondary"
        }), !yr.failed && (null !== yr.src || qr) && (0, Nr.jsx)("div", {
          className: sr()("SchematicImage", Rr.i, {
            SchematicImageFadeIn: yr.fadeIn && !qr
          }),
          style: (0, Rr.e)(yr),
          children: (0, Nr.jsx)(Rr.d, {
            image: yr
          })
        }), yr.failed && (0, Nr.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Nr.jsx)(Kr.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6158: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => fr
    });
    tr(6160);
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(375),
      br = tr(1201),
      kr = tr(1362),
      Sr = tr(1317),
      Rr = tr(1239),
      Nr = tr(1716),
      yr = tr(6169),
      qr = tr(1678),
      Br = tr(6175),
      ar = tr(1548),
      er = tr(1735),
      Zr = tr(5785),
      vr = tr(1554),
      wr = tr(1187),
      xr = tr(3803),
      jr = tr(6181),
      gr = tr(1762),
      cr = tr(1423);

    function lr() {
      const {
        t: rr
      } = (0, Sr.z)(), Lr = (0, er.useNavigatePreserveSearch)(), tr = (0, xr.n)(), sr = (0, pr.useMemo)((() => [...wr.b].sort(((Lr, pr) => {
        var sr, Kr;
        const Cr = (null !== (sr = (0, xr.c)(pr, tr)) && void 0 !== sr ? sr : 0) - (null !== (Kr = (0, xr.c)(Lr, tr)) && void 0 !== Kr ? Kr : 0);
        return 0 !== Cr ? Cr : (0, gr.s)(Lr, rr).localeCompare((0, gr.s)(pr, rr))
      }))), [tr, rr]);
      return (0, cr.jsxs)(cr.Fragment, {
        children: [(0, cr.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, cr.jsx)("h1", {
            className: "StudioPageTitle",
            children: rr("studio:firstPartyGames")
          })
        }), (0, cr.jsx)(Br.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: rr("general:game")
          }, {
            key: "ccu",
            header: rr("studio:metricCcu")
          }],
          rows: sr,
          getRowKey: rr => rr,
          renderRow: pr => {
            var sr;
            return (0, cr.jsxs)("tr", {
              onClick: () => {
                Lr((0, gr.t)((0, br.d)(pr, !0)))
              },
              children: [(0, cr.jsx)("td", {
                children: (0, cr.jsx)(jr.e, {
                  thumbnail: (0, cr.jsx)(jr.b, {
                    game: pr
                  }),
                  name: (0, gr.s)(pr, rr)
                })
              }), (0, cr.jsx)("td", {
                children: (0, kr.M)(null !== (sr = (0, xr.c)(pr, tr)) && void 0 !== sr ? sr : 0)
              })]
            })
          }
        })]
      })
    }

    function fr() {
      const {
        t: rr
      } = (0, Sr.z)(), Lr = (0, er.useNavigatePreserveSearch)(), {
        userContext: tr,
        isUserContextUpdating: sr
      } = (0, Rr.b)(), {
        isCreating: wr,
        create: xr
      } = (0, Zr.h)(), [fr, ur] = (0, pr.useState)(null), [Hr, Er] = (0, pr.useState)(null), [Yr, Fr] = (0, pr.useState)(!1);
      (0, pr.useEffect)((() => {
        sr || (Fr(!1), Nr.c.getPublishedGamePreviews(tr, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((rr => {
          ur({
            ...rr,
            results: (0, Cr.eb)(rr.results)
          })
        })).catch((rr => {
          console.error("Failed to get owned published games", rr), Fr(!0)
        })), Nr.c.getOwnedUnpublishedGames(tr).then((rr => {
          Er(rr)
        })).catch((rr => {
          console.error("Failed to get owned unpublished games", rr), Fr(!0)
        })))
      }), [sr, tr]);
      const ir = null !== fr && null !== Hr ? [...fr.results, ...Hr] : [],
        nr = !Yr && (null === fr || null === Hr),
        Dr = !nr && !Yr && 0 === ir.length,
        Tr = !sr && tr.playerHasRank("developer");
      return (0, cr.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, cr.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, cr.jsx)("h1", {
            className: "StudioPageTitle",
            children: rr("studio:myGames")
          }), (0, cr.jsxs)(qr.j, {
            onClick: xr,
            loading: wr,
            children: [(0, cr.jsx)(vr.d, {
              name: "plus"
            }), " ", rr("homePage:createCustomGame")]
          })]
        }), nr && (0, cr.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, cr.jsx)(ar.e, {})
        }), Yr && (0, cr.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: rr("studio:failedToLoadGames")
        }), Dr && (0, cr.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: rr("studio:noGamesYet")
        }), !nr && !Yr && !Dr && (0, cr.jsx)(Br.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: rr("general:game")
          }, {
            key: "status",
            header: rr("general:status")
          }, {
            key: "ccu",
            header: rr("studio:metricCcu")
          }, {
            key: "favourites",
            header: rr("general:favourites")
          }],
          rows: ir,
          getRowKey: rr => rr.schematicId,
          renderRow: tr => {
            const pr = function(rr) {
              return (0, gr.h)(rr.gamePublished, "takenDown" in rr && rr.takenDown)
            }(tr);
            return (0, cr.jsxs)("tr", {
              onClick: () => {
                var rr;
                rr = tr.schematicId, Lr((0, gr.t)((0, br.b)(rr)))
              },
              children: [(0, cr.jsx)("td", {
                children: (0, cr.jsx)(jr.e, {
                  thumbnail: (0, cr.jsx)(yr.b, {
                    game: tr
                  }),
                  name: tr.name
                })
              }), (0, cr.jsx)("td", {
                children: (0, cr.jsx)("span", {
                  className: Kr()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === pr,
                    StudioGameListStatusChipTakenDown: "takenDown" === pr
                  }),
                  children: (0, gr.d)(rr, pr)
                })
              }), (0, cr.jsx)("td", {
                children: (0, kr.M)(tr.ccu)
              }), (0, cr.jsx)("td", {
                children: (0, kr.M)(tr.favourites)
              })]
            })
          }
        }), Tr && (0, cr.jsx)(lr, {})]
      })
    }
  },
  6181: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      e: () => Kr
    });
    var pr = tr(1762),
      sr = tr(1423);

    function Kr(rr) {
      let {
        thumbnail: Lr,
        name: tr
      } = rr;
      return (0, sr.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, sr.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Lr
        }), (0, sr.jsx)("span", {
          className: "StudioTableGameName",
          children: tr
        })]
      })
    }

    function Cr(rr) {
      let {
        game: Lr
      } = rr;
      return (0, sr.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, pr.o)(Lr),
        alt: ""
      })
    }
  },
  6175: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(1423);

    function br(rr) {
      let {
        columns: Lr,
        rows: tr,
        getRowKey: sr,
        renderRow: br,
        className: kr
      } = rr;
      return (0, Cr.jsxs)("table", {
        className: Kr()("Table", kr),
        children: [(0, Cr.jsx)("thead", {
          children: (0, Cr.jsx)("tr", {
            children: Lr.map((rr => (0, Cr.jsx)("th", {
              children: rr.header
            }, rr.key)))
          })
        }), (0, Cr.jsx)("tbody", {
          children: tr.map(((rr, Lr) => (0, Cr.jsx)(pr.Fragment, {
            children: br(rr, Lr)
          }, sr(rr))))
        })]
      })
    }
  },
  6160: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);