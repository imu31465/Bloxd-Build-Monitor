export const id = 116;
export const ids = [116];
export const modules = {
  5697: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => pt
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(1434),
      Wt = bt(1427),
      Dt = bt(4763),
      Qt = bt(111),
      Ct = bt(4802),
      Jt = bt(4793),
      Vt = bt(1317);

    function pt(tt) {
      let {
        game: jt
      } = tt;
      const bt = (0, Qt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        dt = (0, Ct.c)(jt, bt),
        pt = (0, Dt.f)(dt),
        It = void 0 !== pt.blurhash;
      return (0, Vt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [pt.isLoading && !It && (0, Vt.jsx)(Wt.b, {
          loaderType: "Secondary"
        }), !pt.failed && (null !== pt.src || It) && (0, Vt.jsx)("div", {
          className: qt()("SchematicImage", Jt.f, {
            SchematicImageFadeIn: pt.fadeIn && !It
          }),
          style: (0, Jt.d)(pt),
          children: (0, Vt.jsx)(Jt.b, {
            image: pt
          })
        }), pt.failed && (0, Vt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Vt.jsx)(Kt.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  5684: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => vt
    });
    bt(5690);
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(331),
      Dt = bt(1093),
      Qt = bt(1246),
      Ct = bt(1204),
      Jt = bt(1136),
      Vt = bt(1590),
      pt = bt(5697),
      It = bt(1545),
      Tt = bt(5699),
      nt = bt(1427),
      ot = bt(1600),
      rt = bt(5371),
      it = bt(1434),
      Rt = bt(1072),
      zt = bt(3549),
      lt = bt(5703),
      Bt = bt(1632),
      Yt = bt(1317);

    function Nt() {
      const {
        t: tt
      } = (0, Ct.J)(), jt = (0, ot.useNavigatePreserveSearch)(), bt = (0, zt.s)(), qt = (0, dt.useMemo)((() => [...Rt.c].sort(((jt, dt) => {
        var qt, Kt;
        const Wt = (null !== (qt = (0, zt.e)(dt, bt)) && void 0 !== qt ? qt : 0) - (null !== (Kt = (0, zt.e)(jt, bt)) && void 0 !== Kt ? Kt : 0);
        return 0 !== Wt ? Wt : (0, Bt.t)(jt, tt).localeCompare((0, Bt.t)(dt, tt))
      }))), [bt, tt]);
      return (0, Yt.jsxs)(Yt.Fragment, {
        children: [(0, Yt.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Yt.jsx)("h1", {
            className: "StudioPageTitle",
            children: tt("studio:firstPartyGames")
          })
        }), (0, Yt.jsx)(Tt.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: tt("general:game")
          }, {
            key: "ccu",
            header: tt("studio:metricCcu")
          }],
          rows: qt,
          getRowKey: tt => tt,
          renderRow: dt => {
            var qt;
            return (0, Yt.jsxs)("tr", {
              onClick: () => {
                jt((0, Bt.u)((0, Dt.e)(dt, !0)))
              },
              children: [(0, Yt.jsx)("td", {
                children: (0, Yt.jsx)(lt.f, {
                  thumbnail: (0, Yt.jsx)(lt.e, {
                    game: dt
                  }),
                  name: (0, Bt.t)(dt, tt)
                })
              }), (0, Yt.jsx)("td", {
                children: (0, Qt.N)(null !== (qt = (0, zt.e)(dt, bt)) && void 0 !== qt ? qt : 0)
              })]
            })
          }
        })]
      })
    }

    function vt() {
      const {
        t: tt
      } = (0, Ct.J)(), jt = (0, ot.useNavigatePreserveSearch)(), {
        userContext: bt,
        isUserContextUpdating: qt
      } = (0, Jt.d)(), {
        isCreating: Rt,
        create: zt
      } = (0, rt.g)(), [vt, Ot] = (0, dt.useState)(null), [St, Mt] = (0, dt.useState)(null), [Ht, ct] = (0, dt.useState)(!1);
      (0, dt.useEffect)((() => {
        qt || (ct(!1), Vt.c.getPublishedGamePreviews(bt, {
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
          Ot({
            ...tt,
            results: (0, Wt.bb)(tt.results)
          })
        })).catch((tt => {
          console.error("Failed to get owned published games", tt), ct(!0)
        })), Vt.c.getOwnedUnpublishedGames(bt).then((tt => {
          Mt(tt)
        })).catch((tt => {
          console.error("Failed to get owned unpublished games", tt), ct(!0)
        })))
      }), [qt, bt]);
      const st = null !== vt && null !== St ? [...vt.results, ...St] : [],
        mt = !Ht && (null === vt || null === St),
        et = !mt && !Ht && 0 === st.length,
        Ut = !qt && bt.playerHasRank("developer");
      return (0, Yt.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, Yt.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Yt.jsx)("h1", {
            className: "StudioPageTitle",
            children: tt("studio:myGames")
          }), (0, Yt.jsxs)(It.q, {
            onClick: zt,
            loading: Rt,
            children: [(0, Yt.jsx)(it.d, {
              name: "plus"
            }), " ", tt("homePage:createCustomGame")]
          })]
        }), mt && (0, Yt.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Yt.jsx)(nt.b, {})
        }), Ht && (0, Yt.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: tt("studio:failedToLoadGames")
        }), et && (0, Yt.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: tt("studio:noGamesYet")
        }), !mt && !Ht && !et && (0, Yt.jsx)(Tt.d, {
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
          rows: st,
          getRowKey: tt => tt.schematicId,
          renderRow: bt => {
            const dt = function(tt) {
              return (0, Bt.f)(tt.gamePublished, "takenDown" in tt && tt.takenDown)
            }(bt);
            return (0, Yt.jsxs)("tr", {
              onClick: () => {
                var tt;
                tt = bt.schematicId, jt((0, Bt.u)((0, Dt.b)(tt)))
              },
              children: [(0, Yt.jsx)("td", {
                children: (0, Yt.jsx)(lt.f, {
                  thumbnail: (0, Yt.jsx)(pt.d, {
                    game: bt
                  }),
                  name: bt.name
                })
              }), (0, Yt.jsx)("td", {
                children: (0, Yt.jsx)("span", {
                  className: Kt()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === dt,
                    StudioGameListStatusChipTakenDown: "takenDown" === dt
                  }),
                  children: (0, Bt.e)(tt, dt)
                })
              }), (0, Yt.jsx)("td", {
                children: (0, Qt.N)(bt.ccu)
              }), (0, Yt.jsx)("td", {
                children: (0, Qt.N)(bt.favourites)
              })]
            })
          }
        }), Ut && (0, Yt.jsx)(Nt, {})]
      })
    }
  },
  5703: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      f: () => Kt
    });
    var dt = bt(1632),
      qt = bt(1317);

    function Kt(tt) {
      let {
        thumbnail: jt,
        name: bt
      } = tt;
      return (0, qt.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, qt.jsx)("div", {
          className: "StudioTableThumbnail",
          children: jt
        }), (0, qt.jsx)("span", {
          className: "StudioTableGameName",
          children: bt
        })]
      })
    }

    function Wt(tt) {
      let {
        game: jt
      } = tt;
      return (0, qt.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, dt.q)(jt),
        alt: ""
      })
    }
  },
  5699: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(1317);

    function Dt(tt) {
      let {
        columns: jt,
        rows: bt,
        getRowKey: qt,
        renderRow: Dt,
        className: Qt
      } = tt;
      return (0, Wt.jsxs)("table", {
        className: Kt()("Table", Qt),
        children: [(0, Wt.jsx)("thead", {
          children: (0, Wt.jsx)("tr", {
            children: jt.map((tt => (0, Wt.jsx)("th", {
              children: tt.header
            }, tt.key)))
          })
        }), (0, Wt.jsx)("tbody", {
          children: bt.map(((tt, jt) => (0, Wt.jsx)(dt.Fragment, {
            children: Dt(tt, jt)
          }, qt(tt))))
        })]
      })
    }
  },
  5690: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);