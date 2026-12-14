export const id = 134;
export const ids = [134];
export const modules = {
  7537: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1875),
      Op = gp(1962),
      Dp = gp(5043),
      ap = gp(848),
      Bp = gp(4986),
      Ip = gp(6288),
      lp = gp(1620);

    function bp(pp) {
      let {
        game: op
      } = pp;
      const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Zp = (0, Bp.f)(op, gp),
        bp = (0, Dp.c)(Zp),
        jp = void 0 !== bp.blurhash;
      return (0, lp.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [bp.isLoading && !jp && (0, lp.jsx)(Op.d, {
          loaderType: "Secondary"
        }), !bp.failed && (null !== bp.src || jp) && (0, lp.jsx)("div", {
          className: Tp()("SchematicImage", Ip.j, {
            SchematicImageFadeIn: bp.fadeIn && !jp
          }),
          style: (0, Ip.f)(bp),
          children: (0, lp.jsx)(Ip.c, {
            image: bp
          })
        }), bp.failed && (0, lp.jsx)("div", {
          className: "SchematicImageError",
          children: (0, lp.jsx)(zp.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7523: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Ap
    });
    gp(7529);
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(432),
      Dp = gp(1362),
      ap = gp(421),
      Bp = gp(1521),
      Ip = gp(1437),
      lp = gp(2011),
      bp = gp(7537),
      jp = gp(1954),
      qp = gp(7539),
      Cp = gp(1962),
      ip = gp(2023),
      Up = gp(3030),
      rp = gp(1875),
      dp = gp(1355),
      Vp = gp(4429),
      vp = gp(7541),
      Sp = gp(2050),
      Rp = gp(1620);

    function Fp() {
      const {
        t: pp
      } = (0, Bp.D)(), op = (0, ip.useNavigatePreserveSearch)(), gp = (0, Vp.u)(), Tp = (0, Zp.useMemo)((() => [...dp.d].sort(((op, Zp) => {
        var Tp, zp;
        const Op = (null !== (Tp = (0, Vp.e)(Zp, gp)) && void 0 !== Tp ? Tp : 0) - (null !== (zp = (0, Vp.e)(op, gp)) && void 0 !== zp ? zp : 0);
        return 0 !== Op ? Op : (0, Sp.p)(op, pp).localeCompare((0, Sp.p)(Zp, pp))
      }))), [gp, pp]);
      return (0, Rp.jsxs)(Rp.Fragment, {
        children: [(0, Rp.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Rp.jsx)("h1", {
            className: "StudioPageTitle",
            children: pp("studio:firstPartyGames")
          })
        }), (0, Rp.jsx)(qp.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: pp("general:game")
          }, {
            key: "ccu",
            header: pp("studio:metricCcu")
          }],
          rows: Tp,
          getRowKey: pp => pp,
          renderRow: Zp => {
            var Tp;
            return (0, Rp.jsxs)("tr", {
              onClick: () => {
                op((0, Sp.q)((0, Dp.e)(Zp, !0)))
              },
              children: [(0, Rp.jsx)("td", {
                children: (0, Rp.jsx)(vp.h, {
                  thumbnail: (0, Rp.jsx)(vp.e, {
                    game: Zp
                  }),
                  name: (0, Sp.p)(Zp, pp)
                })
              }), (0, Rp.jsx)("td", {
                children: (0, ap.H)(null !== (Tp = (0, Vp.e)(Zp, gp)) && void 0 !== Tp ? Tp : 0)
              })]
            })
          }
        })]
      })
    }

    function Ap() {
      const {
        t: pp
      } = (0, Bp.D)(), op = (0, ip.useNavigatePreserveSearch)(), {
        userContext: gp,
        isUserContextUpdating: Tp
      } = (0, Ip.d)(), {
        isCreating: dp,
        create: Vp
      } = (0, Up.l)(), [Ap, yp] = (0, Zp.useState)(null), [sp, Jp] = (0, Zp.useState)(null), [Lp, kp] = (0, Zp.useState)(!1);
      (0, Zp.useEffect)((() => {
        Tp || (kp(!1), lp.d.getPublishedGamePreviews(gp, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((pp => {
          yp({
            ...pp,
            results: (0, Op.ab)(pp.results)
          })
        })).catch((pp => {
          console.error("Failed to get owned published games", pp), kp(!0)
        })), lp.d.getOwnedUnpublishedGames(gp).then((pp => {
          Jp(pp)
        })).catch((pp => {
          console.error("Failed to get owned unpublished games", pp), kp(!0)
        })))
      }), [Tp, gp]);
      const Mp = null !== Ap && null !== sp ? [...Ap.results, ...sp] : [],
        np = !Lp && (null === Ap || null === sp),
        Xp = !np && !Lp && 0 === Mp.length,
        mp = !Tp && gp.playerHasRank("developer");
      return (0, Rp.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, Rp.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Rp.jsx)("h1", {
            className: "StudioPageTitle",
            children: pp("studio:myGames")
          }), (0, Rp.jsxs)(jp.m, {
            onClick: Vp,
            loading: dp,
            children: [(0, Rp.jsx)(rp.e, {
              name: "plus"
            }), " ", pp("homePage:createCustomGame")]
          })]
        }), np && (0, Rp.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Rp.jsx)(Cp.d, {})
        }), Lp && (0, Rp.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: pp("studio:failedToLoadGames")
        }), Xp && (0, Rp.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: pp("studio:noGamesYet")
        }), !np && !Lp && !Xp && (0, Rp.jsx)(qp.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: pp("general:game")
          }, {
            key: "status",
            header: pp("general:status")
          }, {
            key: "ccu",
            header: pp("studio:metricCcu")
          }, {
            key: "favourites",
            header: pp("general:favourites")
          }],
          rows: Mp,
          getRowKey: pp => pp.schematicId,
          renderRow: gp => {
            const Zp = function(pp) {
              return (0, Sp.f)(pp.gamePublished, "takenDown" in pp && pp.takenDown)
            }(gp);
            return (0, Rp.jsxs)("tr", {
              onClick: () => {
                var pp;
                pp = gp.schematicId, op((0, Sp.q)((0, Dp.c)(pp)))
              },
              children: [(0, Rp.jsx)("td", {
                children: (0, Rp.jsx)(vp.h, {
                  thumbnail: (0, Rp.jsx)(bp.e, {
                    game: gp
                  }),
                  name: gp.name
                })
              }), (0, Rp.jsx)("td", {
                children: (0, Rp.jsx)("span", {
                  className: zp()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === Zp,
                    StudioGameListStatusChipTakenDown: "takenDown" === Zp
                  }),
                  children: (0, Sp.e)(pp, Zp)
                })
              }), (0, Rp.jsx)("td", {
                children: (0, ap.H)(gp.ccu)
              }), (0, Rp.jsx)("td", {
                children: (0, ap.H)(gp.favourites)
              })]
            })
          }
        }), mp && (0, Rp.jsx)(Fp, {})]
      })
    }
  },
  7541: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op,
      h: () => zp
    });
    var Zp = gp(2050),
      Tp = gp(1620);

    function zp(pp) {
      let {
        thumbnail: op,
        name: gp
      } = pp;
      return (0, Tp.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Tp.jsx)("div", {
          className: "StudioTableThumbnail",
          children: op
        }), (0, Tp.jsx)("span", {
          className: "StudioTableGameName",
          children: gp
        })]
      })
    }

    function Op(pp) {
      let {
        game: op
      } = pp;
      return (0, Tp.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Zp.o)(op),
        alt: ""
      })
    }
  },
  7539: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1620);

    function Dp(pp) {
      let {
        columns: op,
        rows: gp,
        getRowKey: Tp,
        renderRow: Dp,
        className: ap
      } = pp;
      return (0, Op.jsxs)("table", {
        className: zp()("Table", ap),
        children: [(0, Op.jsx)("thead", {
          children: (0, Op.jsx)("tr", {
            children: op.map((pp => (0, Op.jsx)("th", {
              children: pp.header
            }, pp.key)))
          })
        }), (0, Op.jsx)("tbody", {
          children: gp.map(((pp, op) => (0, Op.jsx)(Zp.Fragment, {
            children: Dp(pp, op)
          }, Tp(pp))))
        })]
      })
    }
  },
  7529: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);