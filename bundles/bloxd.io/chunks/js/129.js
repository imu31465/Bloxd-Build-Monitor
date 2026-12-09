export const id = 129;
export const ids = [129];
export const modules = {
  6941: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ie
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1676),
      Re = je(1782),
      ne = je(4625),
      Ye = je(799),
      re = je(4581),
      oe = je(5683),
      Ke = je(1515);

    function ie(ee) {
      let {
        game: Qe
      } = ee;
      const je = (0, Ye.is99NightsCrazyGamesBundle)() ? "large" : "small",
        le = (0, re.g)(Qe, je),
        ie = (0, ne.c)(le),
        Ae = void 0 !== ie.blurhash;
      return (0, Ke.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ie.isLoading && !Ae && (0, Ke.jsx)(Re.d, {
          loaderType: "Secondary"
        }), !ie.failed && (null !== ie.src || Ae) && (0, Ke.jsx)("div", {
          className: Me()("SchematicImage", oe.h, {
            SchematicImageFadeIn: ie.fadeIn && !Ae
          }),
          style: (0, oe.e)(ie),
          children: (0, Ke.jsx)(oe.d, {
            image: ie
          })
        }), ie.failed && (0, Ke.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ke.jsx)(ae.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6931: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => Fe
    });
    je(6936);
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(439),
      ne = je(1288),
      Ye = je(430),
      re = je(1412),
      oe = je(1333),
      Ke = je(1837),
      ie = je(6941),
      Ae = je(1768),
      we = je(6950),
      fe = je(1782),
      Ne = je(1850),
      Pe = je(6268),
      me = je(1676),
      pe = je(1286),
      ce = je(4080),
      ve = je(6953),
      Se = je(1876),
      he = je(1515);

    function Ge() {
      const {
        t: ee
      } = (0, re.F)(), Qe = (0, Ne.useNavigatePreserveSearch)(), je = (0, ce.j)(), Me = (0, le.useMemo)((() => [...pe.b].sort(((Qe, le) => {
        var Me, ae;
        const Re = (null !== (Me = (0, ce.b)(le, je)) && void 0 !== Me ? Me : 0) - (null !== (ae = (0, ce.b)(Qe, je)) && void 0 !== ae ? ae : 0);
        return 0 !== Re ? Re : (0, Se.t)(Qe, ee).localeCompare((0, Se.t)(le, ee))
      }))), [je, ee]);
      return (0, he.jsxs)(he.Fragment, {
        children: [(0, he.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, he.jsx)("h1", {
            className: "StudioPageTitle",
            children: ee("studio:firstPartyGames")
          })
        }), (0, he.jsx)(we.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ee("general:game")
          }, {
            key: "ccu",
            header: ee("studio:metricCcu")
          }],
          rows: Me,
          getRowKey: ee => ee,
          renderRow: le => {
            var Me;
            return (0, he.jsxs)("tr", {
              onClick: () => {
                Qe((0, Se.w)((0, ne.d)(le, !0)))
              },
              children: [(0, he.jsx)("td", {
                children: (0, he.jsx)(ve.d, {
                  thumbnail: (0, he.jsx)(ve.b, {
                    game: le
                  }),
                  name: (0, Se.t)(le, ee)
                })
              }), (0, he.jsx)("td", {
                children: (0, Ye.T)(null !== (Me = (0, ce.b)(le, je)) && void 0 !== Me ? Me : 0)
              })]
            })
          }
        })]
      })
    }

    function Fe() {
      const {
        t: ee
      } = (0, re.F)(), Qe = (0, Ne.useNavigatePreserveSearch)(), {
        userContext: je,
        isUserContextUpdating: Me
      } = (0, oe.c)(), {
        isCreating: pe,
        create: ce
      } = (0, Pe.g)(), [Fe, ge] = (0, le.useState)(null), [te, Be] = (0, le.useState)(null), [ze, Le] = (0, le.useState)(!1);
      (0, le.useEffect)((() => {
        Me || (Le(!1), Ke.b.getPublishedGamePreviews(je, {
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
          ge({
            ...ee,
            results: (0, Re.kb)(ee.results)
          })
        })).catch((ee => {
          console.error("Failed to get owned published games", ee), Le(!0)
        })), Ke.b.getOwnedUnpublishedGames(je).then((ee => {
          Be(ee)
        })).catch((ee => {
          console.error("Failed to get owned unpublished games", ee), Le(!0)
        })))
      }), [Me, je]);
      const Te = null !== Fe && null !== te ? [...Fe.results, ...te] : [],
        Ue = !ze && (null === Fe || null === te),
        qe = !Ue && !ze && 0 === Te.length,
        Je = !Me && je.playerHasRank("developer");
      return (0, he.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, he.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, he.jsx)("h1", {
            className: "StudioPageTitle",
            children: ee("studio:myGames")
          }), (0, he.jsxs)(Ae.t, {
            onClick: ce,
            loading: pe,
            children: [(0, he.jsx)(me.e, {
              name: "plus"
            }), " ", ee("homePage:createCustomGame")]
          })]
        }), Ue && (0, he.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, he.jsx)(fe.d, {})
        }), ze && (0, he.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ee("studio:failedToLoadGames")
        }), qe && (0, he.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ee("studio:noGamesYet")
        }), !Ue && !ze && !qe && (0, he.jsx)(we.b, {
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
          rows: Te,
          getRowKey: ee => ee.schematicId,
          renderRow: je => {
            const le = function(ee) {
              return (0, Se.h)(ee.gamePublished, "takenDown" in ee && ee.takenDown)
            }(je);
            return (0, he.jsxs)("tr", {
              onClick: () => {
                var ee;
                ee = je.schematicId, Qe((0, Se.w)((0, ne.b)(ee)))
              },
              children: [(0, he.jsx)("td", {
                children: (0, he.jsx)(ve.d, {
                  thumbnail: (0, he.jsx)(ie.b, {
                    game: je
                  }),
                  name: je.name
                })
              }), (0, he.jsx)("td", {
                children: (0, he.jsx)("span", {
                  className: ae()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === le,
                    StudioGameListStatusChipTakenDown: "takenDown" === le
                  }),
                  children: (0, Se.e)(ee, le)
                })
              }), (0, he.jsx)("td", {
                children: (0, Ye.T)(je.ccu)
              }), (0, he.jsx)("td", {
                children: (0, Ye.T)(je.favourites)
              })]
            })
          }
        }), Je && (0, he.jsx)(Ge, {})]
      })
    }
  },
  6953: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      d: () => ae
    });
    var le = je(1876),
      Me = je(1515);

    function ae(ee) {
      let {
        thumbnail: Qe,
        name: je
      } = ee;
      return (0, Me.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Me.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Qe
        }), (0, Me.jsx)("span", {
          className: "StudioTableGameName",
          children: je
        })]
      })
    }

    function Re(ee) {
      let {
        game: Qe
      } = ee;
      return (0, Me.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, le.r)(Qe),
        alt: ""
      })
    }
  },
  6950: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(1515);

    function ne(ee) {
      let {
        columns: Qe,
        rows: je,
        getRowKey: Me,
        renderRow: ne,
        className: Ye
      } = ee;
      return (0, Re.jsxs)("table", {
        className: ae()("Table", Ye),
        children: [(0, Re.jsx)("thead", {
          children: (0, Re.jsx)("tr", {
            children: Qe.map((ee => (0, Re.jsx)("th", {
              children: ee.header
            }, ee.key)))
          })
        }), (0, Re.jsx)("tbody", {
          children: je.map(((ee, Qe) => (0, Re.jsx)(le.Fragment, {
            children: ne(ee, Qe)
          }, Me(ee))))
        })]
      })
    }
  },
  6936: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);