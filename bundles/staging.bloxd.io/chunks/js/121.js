export const id = 121;
export const ids = [121];
export const modules = {
  6053: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ke
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1585),
      Ne = Pe(1576),
      Qe = Pe(4969),
      Fe = Pe(151),
      ge = Pe(5024),
      Ue = Pe(5001),
      Ke = Pe(1456);

    function ke(ee) {
      let {
        game: Me
      } = ee;
      const Pe = (0, Fe.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Be = (0, ge.g)(Me, Pe),
        ke = (0, Qe.f)(Be),
        ie = void 0 !== ke.blurhash;
      return (0, Ke.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ke.isLoading && !ie && (0, Ke.jsx)(Ne.d, {
          loaderType: "Secondary"
        }), !ke.failed && (null !== ke.src || ie) && (0, Ke.jsx)("div", {
          className: fe()("SchematicImage", Ue.h, {
            SchematicImageFadeIn: ke.fadeIn && !ie
          }),
          style: (0, Ue.f)(ke),
          children: (0, Ke.jsx)(Ue.d, {
            image: ke
          })
        }), ke.failed && (0, Ke.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ke.jsx)(Ee.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6038: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => ve
    });
    Pe(6046);
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(340),
      Qe = Pe(1223),
      Fe = Pe(1394),
      ge = Pe(1355),
      Ue = Pe(1272),
      Ke = Pe(1754),
      ke = Pe(6053),
      ie = Pe(1702),
      de = Pe(6061),
      me = Pe(1576),
      Oe = Pe(1769),
      Re = Pe(5616),
      ue = Pe(1585),
      Ze = Pe(1203),
      Se = Pe(3688),
      re = Pe(6068),
      Ie = Pe(1799),
      De = Pe(1456);

    function be() {
      const {
        t: ee
      } = (0, ge.A)(), Me = (0, Oe.useNavigatePreserveSearch)(), Pe = (0, Se.n)(), fe = (0, Be.useMemo)((() => [...Ze.d].sort(((Me, Be) => {
        var fe, Ee;
        const Ne = (null !== (fe = (0, Se.b)(Be, Pe)) && void 0 !== fe ? fe : 0) - (null !== (Ee = (0, Se.b)(Me, Pe)) && void 0 !== Ee ? Ee : 0);
        return 0 !== Ne ? Ne : (0, Ie.v)(Me, ee).localeCompare((0, Ie.v)(Be, ee))
      }))), [Pe, ee]);
      return (0, De.jsxs)(De.Fragment, {
        children: [(0, De.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, De.jsx)("h1", {
            className: "StudioPageTitle",
            children: ee("studio:firstPartyGames")
          })
        }), (0, De.jsx)(de.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ee("general:game")
          }, {
            key: "ccu",
            header: ee("studio:metricCcu")
          }],
          rows: fe,
          getRowKey: ee => ee,
          renderRow: Be => {
            var fe;
            return (0, De.jsxs)("tr", {
              onClick: () => {
                Me((0, Ie.x)((0, Qe.g)(Be, !0)))
              },
              children: [(0, De.jsx)("td", {
                children: (0, De.jsx)(re.g, {
                  thumbnail: (0, De.jsx)(re.e, {
                    game: Be
                  }),
                  name: (0, Ie.v)(Be, ee)
                })
              }), (0, De.jsx)("td", {
                children: (0, Fe.F)(null !== (fe = (0, Se.b)(Be, Pe)) && void 0 !== fe ? fe : 0)
              })]
            })
          }
        })]
      })
    }

    function ve() {
      const {
        t: ee
      } = (0, ge.A)(), Me = (0, Oe.useNavigatePreserveSearch)(), {
        userContext: Pe,
        isUserContextUpdating: fe
      } = (0, Ue.c)(), {
        isCreating: Ze,
        create: Se
      } = (0, Re.g)(), [ve, ne] = (0, Be.useState)(null), [Ae, ae] = (0, Be.useState)(null), [oe, we] = (0, Be.useState)(!1);
      (0, Be.useEffect)((() => {
        fe || (we(!1), Ke.e.getPublishedGamePreviews(Pe, {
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
          ne({
            ...ee,
            results: (0, Ne.nb)(ee.results)
          })
        })).catch((ee => {
          console.error("Failed to get owned published games", ee), we(!0)
        })), Ke.e.getOwnedUnpublishedGames(Pe).then((ee => {
          ae(ee)
        })).catch((ee => {
          console.error("Failed to get owned unpublished games", ee), we(!0)
        })))
      }), [fe, Pe]);
      const Je = null !== ve && null !== Ae ? [...ve.results, ...Ae] : [],
        Xe = !oe && (null === ve || null === Ae),
        le = !Xe && !oe && 0 === Je.length,
        Ge = !fe && Pe.playerHasRank("developer");
      return (0, De.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, De.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, De.jsx)("h1", {
            className: "StudioPageTitle",
            children: ee("studio:myGames")
          }), (0, De.jsxs)(ie.o, {
            onClick: Se,
            loading: Ze,
            children: [(0, De.jsx)(ue.c, {
              name: "plus"
            }), " ", ee("homePage:createCustomGame")]
          })]
        }), Xe && (0, De.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, De.jsx)(me.d, {})
        }), oe && (0, De.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ee("studio:failedToLoadGames")
        }), le && (0, De.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ee("studio:noGamesYet")
        }), !Xe && !oe && !le && (0, De.jsx)(de.c, {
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
          rows: Je,
          getRowKey: ee => ee.schematicId,
          renderRow: Pe => {
            const Be = function(ee) {
              return (0, Ie.g)(ee.gamePublished, "takenDown" in ee && ee.takenDown)
            }(Pe);
            return (0, De.jsxs)("tr", {
              onClick: () => {
                var ee;
                ee = Pe.schematicId, Me((0, Ie.x)((0, Qe.d)(ee)))
              },
              children: [(0, De.jsx)("td", {
                children: (0, De.jsx)(re.g, {
                  thumbnail: (0, De.jsx)(ke.b, {
                    game: Pe
                  }),
                  name: Pe.name
                })
              }), (0, De.jsx)("td", {
                children: (0, De.jsx)("span", {
                  className: Ee()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === Be,
                    StudioGameListStatusChipTakenDown: "takenDown" === Be
                  }),
                  children: (0, Ie.c)(ee, Be)
                })
              }), (0, De.jsx)("td", {
                children: (0, Fe.F)(Pe.ccu)
              }), (0, De.jsx)("td", {
                children: (0, Fe.F)(Pe.favourites)
              })]
            })
          }
        }), Ge && (0, De.jsx)(be, {})]
      })
    }
  },
  6068: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      g: () => Ee
    });
    var Be = Pe(1799),
      fe = Pe(1456);

    function Ee(ee) {
      let {
        thumbnail: Me,
        name: Pe
      } = ee;
      return (0, fe.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, fe.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Me
        }), (0, fe.jsx)("span", {
          className: "StudioTableGameName",
          children: Pe
        })]
      })
    }

    function Ne(ee) {
      let {
        game: Me
      } = ee;
      return (0, fe.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Be.r)(Me),
        alt: ""
      })
    }
  },
  6061: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        columns: Me,
        rows: Pe,
        getRowKey: fe,
        renderRow: Qe,
        className: Fe
      } = ee;
      return (0, Ne.jsxs)("table", {
        className: Ee()("Table", Fe),
        children: [(0, Ne.jsx)("thead", {
          children: (0, Ne.jsx)("tr", {
            children: Me.map((ee => (0, Ne.jsx)("th", {
              children: ee.header
            }, ee.key)))
          })
        }), (0, Ne.jsx)("tbody", {
          children: Pe.map(((ee, Me) => (0, Ne.jsx)(Be.Fragment, {
            children: Qe(ee, Me)
          }, fe(ee))))
        })]
      })
    }
  },
  6046: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);