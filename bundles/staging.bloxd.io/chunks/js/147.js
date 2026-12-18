export const id = 147;
export const ids = [147];
export const modules = {
  7976: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Re
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1874),
      Ye = Ne(1982),
      te = Ne(5186),
      le = Ne(846),
      se = Ne(5119),
      Qe = Ne(6578),
      xe = Ne(1411);

    function Re(ee) {
      let {
        game: Pe
      } = ee;
      const Ne = (0, le.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Me = (0, se.g)(Pe, Ne),
        Re = (0, te.f)(Me),
        Le = void 0 !== Re.blurhash;
      return (0, xe.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Re.isLoading && !Le && (0, xe.jsx)(Ye.b, {
          loaderType: "Secondary"
        }), !Re.failed && (null !== Re.src || Le) && (0, xe.jsx)("div", {
          className: qe()("SchematicImage", Qe.e, {
            SchematicImageFadeIn: Re.fadeIn && !Le
          }),
          style: (0, Qe.c)(Re),
          children: (0, xe.jsx)(Qe.b, {
            image: Re
          })
        }), Re.failed && (0, xe.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xe.jsx)(ye.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7960: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => Ke
    });
    Ne(7968);
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(449),
      te = Ne(1341),
      le = Ne(437),
      se = Ne(1535),
      Qe = Ne(1458),
      xe = Ne(2006),
      Re = Ne(7976),
      Le = Ne(1974),
      me = Ne(7982),
      he = Ne(1982),
      ue = Ne(2028),
      He = Ne(3108),
      Xe = Ne(1874),
      de = Ne(1332),
      Ve = Ne(4488),
      Fe = Ne(7991),
      Se = Ne(2058),
      Ze = Ne(1411);

    function je() {
      const {
        t: ee
      } = (0, se.D)(), Pe = (0, ue.useNavigatePreserveSearch)(), Ne = (0, Ve.m)(), qe = (0, Me.useMemo)((() => [...de.d].sort(((Pe, Me) => {
        var qe, ye;
        const Ye = (null !== (qe = (0, Ve.c)(Me, Ne)) && void 0 !== qe ? qe : 0) - (null !== (ye = (0, Ve.c)(Pe, Ne)) && void 0 !== ye ? ye : 0);
        return 0 !== Ye ? Ye : (0, Se.q)(Pe, ee).localeCompare((0, Se.q)(Me, ee))
      }))), [Ne, ee]);
      return (0, Ze.jsxs)(Ze.Fragment, {
        children: [(0, Ze.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Ze.jsx)("h1", {
            className: "StudioPageTitle",
            children: ee("studio:firstPartyGames")
          })
        }), (0, Ze.jsx)(me.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ee("general:game")
          }, {
            key: "ccu",
            header: ee("studio:metricCcu")
          }],
          rows: qe,
          getRowKey: ee => ee,
          renderRow: Me => {
            var qe;
            return (0, Ze.jsxs)("tr", {
              onClick: () => {
                Pe((0, Se.s)((0, te.e)(Me, !0)))
              },
              children: [(0, Ze.jsx)("td", {
                children: (0, Ze.jsx)(Fe.f, {
                  thumbnail: (0, Ze.jsx)(Fe.d, {
                    game: Me
                  }),
                  name: (0, Se.q)(Me, ee)
                })
              }), (0, Ze.jsx)("td", {
                children: (0, le.I)(null !== (qe = (0, Ve.c)(Me, Ne)) && void 0 !== qe ? qe : 0)
              })]
            })
          }
        })]
      })
    }

    function Ke() {
      const {
        t: ee
      } = (0, se.D)(), Pe = (0, ue.useNavigatePreserveSearch)(), {
        userContext: Ne,
        isUserContextUpdating: qe
      } = (0, Qe.d)(), {
        isCreating: de,
        create: Ve
      } = (0, He.j)(), [Ke, ze] = (0, Me.useState)(null), [We, ke] = (0, Me.useState)(null), [De, Je] = (0, Me.useState)(!1);
      (0, Me.useEffect)((() => {
        qe || (Je(!1), xe.c.getPublishedGamePreviews(Ne, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((ee => {
          ze({
            ...ee,
            results: (0, Ye.bb)(ee.results)
          })
        })).catch((ee => {
          console.error("Failed to get owned published games", ee), Je(!0)
        })), xe.c.getOwnedUnpublishedGames(Ne).then((ee => {
          ke(ee)
        })).catch((ee => {
          console.error("Failed to get owned unpublished games", ee), Je(!0)
        })))
      }), [qe, Ne]);
      const ve = null !== Ke && null !== We ? [...Ke.results, ...We] : [],
        pe = !De && (null === Ke || null === We),
        Ae = !pe && !De && 0 === ve.length,
        ne = !qe && Ne.playerHasRank("developer");
      return (0, Ze.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, Ze.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Ze.jsx)("h1", {
            className: "StudioPageTitle",
            children: ee("studio:myGames")
          }), (0, Ze.jsxs)(Le.m, {
            onClick: Ve,
            loading: de,
            children: [(0, Ze.jsx)(Xe.b, {
              name: "plus"
            }), " ", ee("homePage:createCustomGame")]
          })]
        }), pe && (0, Ze.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Ze.jsx)(he.b, {})
        }), De && (0, Ze.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ee("studio:failedToLoadGames")
        }), Ae && (0, Ze.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ee("studio:noGamesYet")
        }), !pe && !De && !Ae && (0, Ze.jsx)(me.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ee("general:game")
          }, {
            key: "status",
            header: ee("general:status")
          }, {
            key: "ccu",
            header: ee("studio:metricCcu")
          }, {
            key: "favourites",
            header: ee("general:favourites")
          }],
          rows: ve,
          getRowKey: ee => ee.schematicId,
          renderRow: Ne => {
            const Me = function(ee) {
              return (0, Se.e)(ee.gamePublished, "takenDown" in ee && ee.takenDown)
            }(Ne);
            return (0, Ze.jsxs)("tr", {
              onClick: () => {
                var ee;
                ee = Ne.schematicId, Pe((0, Se.s)((0, te.b)(ee)))
              },
              children: [(0, Ze.jsx)("td", {
                children: (0, Ze.jsx)(Fe.f, {
                  thumbnail: (0, Ze.jsx)(Re.d, {
                    game: Ne
                  }),
                  name: Ne.name
                })
              }), (0, Ze.jsx)("td", {
                children: (0, Ze.jsx)("span", {
                  className: ye()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === Me,
                    StudioGameListStatusChipTakenDown: "takenDown" === Me
                  }),
                  children: (0, Se.b)(ee, Me)
                })
              }), (0, Ze.jsx)("td", {
                children: (0, le.I)(Ne.ccu)
              }), (0, Ze.jsx)("td", {
                children: (0, le.I)(Ne.favourites)
              })]
            })
          }
        }), ne && (0, Ze.jsx)(je, {})]
      })
    }
  },
  7991: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      f: () => ye
    });
    var Me = Ne(2058),
      qe = Ne(1411);

    function ye(ee) {
      let {
        thumbnail: Pe,
        name: Ne
      } = ee;
      return (0, qe.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, qe.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Pe
        }), (0, qe.jsx)("span", {
          className: "StudioTableGameName",
          children: Ne
        })]
      })
    }

    function Ye(ee) {
      let {
        game: Pe
      } = ee;
      return (0, qe.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Me.n)(Pe),
        alt: ""
      })
    }
  },
  7982: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1411);

    function te(ee) {
      let {
        columns: Pe,
        rows: Ne,
        getRowKey: qe,
        renderRow: te,
        className: le
      } = ee;
      return (0, Ye.jsxs)("table", {
        className: ye()("Table", le),
        children: [(0, Ye.jsx)("thead", {
          children: (0, Ye.jsx)("tr", {
            children: Pe.map((ee => (0, Ye.jsx)("th", {
              children: ee.header
            }, ee.key)))
          })
        }), (0, Ye.jsx)("tbody", {
          children: Ne.map(((ee, Pe) => (0, Ye.jsx)(Me.Fragment, {
            children: te(ee, Pe)
          }, qe(ee))))
        })]
      })
    }
  },
  7968: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);