export const id = 129;
export const ids = [129];
export const modules = {
  7235: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1679),
      bt = ht(1771),
      Ut = ht(4685),
      Gt = ht(781),
      et = ht(4649),
      kt = ht(5950),
      mt = ht(1504);

    function Tt(tt) {
      let {
        game: pt
      } = tt;
      const ht = (0, Gt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Lt = (0, et.h)(pt, ht),
        Tt = (0, Ut.d)(Lt),
        Ot = void 0 !== Tt.blurhash;
      return (0, mt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Tt.isLoading && !Ot && (0, mt.jsx)(bt.b, {
          loaderType: "Secondary"
        }), !Tt.failed && (null !== Tt.src || Ot) && (0, mt.jsx)("div", {
          className: Rt()("SchematicImage", kt.l, {
            SchematicImageFadeIn: Tt.fadeIn && !Ot
          }),
          style: (0, kt.h)(Tt),
          children: (0, mt.jsx)(kt.e, {
            image: Tt
          })
        }), Tt.failed && (0, mt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, mt.jsx)(At.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7220: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Mt
    });
    ht(7229);
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(424),
      Ut = ht(1300),
      Gt = ht(417),
      et = ht(1418),
      kt = ht(1345),
      mt = ht(1823),
      Tt = ht(7235),
      Ot = ht(1762),
      rt = ht(7243),
      ft = ht(1771),
      Kt = ht(1847),
      it = ht(2746),
      qt = ht(1679),
      ot = ht(1293),
      It = ht(4160),
      Qt = ht(7249),
      Yt = ht(1874),
      Bt = ht(1504);

    function Dt() {
      const {
        t: tt
      } = (0, et.A)(), pt = (0, Kt.useNavigatePreserveSearch)(), ht = (0, It.p)(), Rt = (0, Lt.useMemo)((() => [...ot.d].sort(((pt, Lt) => {
        var Rt, At;
        const bt = (null !== (Rt = (0, It.c)(Lt, ht)) && void 0 !== Rt ? Rt : 0) - (null !== (At = (0, It.c)(pt, ht)) && void 0 !== At ? At : 0);
        return 0 !== bt ? bt : (0, Yt.q)(pt, tt).localeCompare((0, Yt.q)(Lt, tt))
      }))), [ht, tt]);
      return (0, Bt.jsxs)(Bt.Fragment, {
        children: [(0, Bt.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Bt.jsx)("h1", {
            className: "StudioPageTitle",
            children: tt("studio:firstPartyGames")
          })
        }), (0, Bt.jsx)(rt.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: tt("general:game")
          }, {
            key: "ccu",
            header: tt("studio:metricCcu")
          }],
          rows: Rt,
          getRowKey: tt => tt,
          renderRow: Lt => {
            var Rt;
            return (0, Bt.jsxs)("tr", {
              onClick: () => {
                pt((0, Yt.u)((0, Ut.e)(Lt, !0)))
              },
              children: [(0, Bt.jsx)("td", {
                children: (0, Bt.jsx)(Qt.h, {
                  thumbnail: (0, Bt.jsx)(Qt.e, {
                    game: Lt
                  }),
                  name: (0, Yt.q)(Lt, tt)
                })
              }), (0, Bt.jsx)("td", {
                children: (0, Gt.N)(null !== (Rt = (0, It.c)(Lt, ht)) && void 0 !== Rt ? Rt : 0)
              })]
            })
          }
        })]
      })
    }

    function Mt() {
      const {
        t: tt
      } = (0, et.A)(), pt = (0, Kt.useNavigatePreserveSearch)(), {
        userContext: ht,
        isUserContextUpdating: Rt
      } = (0, kt.d)(), {
        isCreating: ot,
        create: It
      } = (0, it.h)(), [Mt, Ct] = (0, Lt.useState)(null), [jt, lt] = (0, Lt.useState)(null), [Xt, st] = (0, Lt.useState)(!1);
      (0, Lt.useEffect)((() => {
        Rt || (st(!1), mt.d.getPublishedGamePreviews(ht, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((tt => {
          Ct({
            ...tt,
            results: (0, bt.ib)(tt.results)
          })
        })).catch((tt => {
          console.error("Failed to get owned published games", tt), st(!0)
        })), mt.d.getOwnedUnpublishedGames(ht).then((tt => {
          lt(tt)
        })).catch((tt => {
          console.error("Failed to get owned unpublished games", tt), st(!0)
        })))
      }), [Rt, ht]);
      const dt = null !== Mt && null !== jt ? [...Mt.results, ...jt] : [],
        Wt = !Xt && (null === Mt || null === jt),
        ut = !Wt && !Xt && 0 === dt.length,
        Pt = !Rt && ht.playerHasRank("developer");
      return (0, Bt.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, Bt.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Bt.jsx)("h1", {
            className: "StudioPageTitle",
            children: tt("studio:myGames")
          }), (0, Bt.jsxs)(Ot.m, {
            onClick: It,
            loading: ot,
            children: [(0, Bt.jsx)(qt.e, {
              name: "plus"
            }), " ", tt("homePage:createCustomGame")]
          })]
        }), Wt && (0, Bt.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Bt.jsx)(ft.b, {})
        }), Xt && (0, Bt.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: tt("studio:failedToLoadGames")
        }), ut && (0, Bt.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: tt("studio:noGamesYet")
        }), !Wt && !Xt && !ut && (0, Bt.jsx)(rt.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: tt("general:game")
          }, {
            key: "status",
            header: tt("general:status")
          }, {
            key: "ccu",
            header: tt("studio:metricCcu")
          }, {
            key: "favourites",
            header: tt("general:favourites")
          }],
          rows: dt,
          getRowKey: tt => tt.schematicId,
          renderRow: ht => {
            const Lt = function(tt) {
              return (0, Yt.h)(tt.gamePublished, "takenDown" in tt && tt.takenDown)
            }(ht);
            return (0, Bt.jsxs)("tr", {
              onClick: () => {
                var tt;
                tt = ht.schematicId, pt((0, Yt.u)((0, Ut.d)(tt)))
              },
              children: [(0, Bt.jsx)("td", {
                children: (0, Bt.jsx)(Qt.h, {
                  thumbnail: (0, Bt.jsx)(Tt.b, {
                    game: ht
                  }),
                  name: ht.name
                })
              }), (0, Bt.jsx)("td", {
                children: (0, Bt.jsx)("span", {
                  className: At()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === Lt,
                    StudioGameListStatusChipTakenDown: "takenDown" === Lt
                  }),
                  children: (0, Yt.d)(tt, Lt)
                })
              }), (0, Bt.jsx)("td", {
                children: (0, Gt.N)(ht.ccu)
              }), (0, Bt.jsx)("td", {
                children: (0, Gt.N)(ht.favourites)
              })]
            })
          }
        }), Pt && (0, Bt.jsx)(Dt, {})]
      })
    }
  },
  7249: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      h: () => At
    });
    var Lt = ht(1874),
      Rt = ht(1504);

    function At(tt) {
      let {
        thumbnail: pt,
        name: ht
      } = tt;
      return (0, Rt.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Rt.jsx)("div", {
          className: "StudioTableThumbnail",
          children: pt
        }), (0, Rt.jsx)("span", {
          className: "StudioTableGameName",
          children: ht
        })]
      })
    }

    function bt(tt) {
      let {
        game: pt
      } = tt;
      return (0, Rt.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Lt.p)(pt),
        alt: ""
      })
    }
  },
  7243: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1504);

    function Ut(tt) {
      let {
        columns: pt,
        rows: ht,
        getRowKey: Rt,
        renderRow: Ut,
        className: Gt
      } = tt;
      return (0, bt.jsxs)("table", {
        className: At()("Table", Gt),
        children: [(0, bt.jsx)("thead", {
          children: (0, bt.jsx)("tr", {
            children: pt.map((tt => (0, bt.jsx)("th", {
              children: tt.header
            }, tt.key)))
          })
        }), (0, bt.jsx)("tbody", {
          children: ht.map(((tt, pt) => (0, bt.jsx)(Lt.Fragment, {
            children: Ut(tt, pt)
          }, Rt(tt))))
        })]
      })
    }
  },
  7229: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);