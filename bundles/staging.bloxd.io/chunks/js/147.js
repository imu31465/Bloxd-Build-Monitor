export const id = 147;
export const ids = [147];
export const modules = {
  7848: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1844),
      IO = MO(1951),
      uO = MO(5102),
      kO = MO(761),
      aO = MO(5038),
      QO = MO(6510),
      LO = MO(1386);

    function gO(OO) {
      let {
        game: DO
      } = OO;
      const MO = (0, kO.is99NightsCrazyGamesBundle)() ? "large" : "small",
        TO = (0, aO.f)(DO, MO),
        gO = (0, uO.h)(TO),
        zO = void 0 !== gO.blurhash;
      return (0, LO.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [gO.isLoading && !zO && (0, LO.jsx)(IO.c, {
          loaderType: "Secondary"
        }), !gO.failed && (null !== gO.src || zO) && (0, LO.jsx)("div", {
          className: SO()("SchematicImage", QO.i, {
            SchematicImageFadeIn: gO.fadeIn && !zO
          }),
          style: (0, QO.e)(gO),
          children: (0, LO.jsx)(QO.d, {
            image: gO
          })
        }), gO.failed && (0, LO.jsx)("div", {
          className: "SchematicImageError",
          children: (0, LO.jsx)(HO.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7844: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => AO
    });
    MO(7846);
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(383),
      uO = MO(1309),
      kO = MO(372),
      aO = MO(1489),
      QO = MO(1410),
      LO = MO(1989),
      gO = MO(7848),
      zO = MO(1940),
      EO = MO(7851),
      PO = MO(1951),
      xO = MO(2005),
      XO = MO(3045),
      pO = MO(1844),
      wO = MO(1301),
      CO = MO(4432),
      ZO = MO(7853),
      KO = MO(2028),
      UO = MO(1386);

    function sO() {
      const {
        t: OO
      } = (0, aO.E)(), DO = (0, xO.useNavigatePreserveSearch)(), MO = (0, CO.j)(), SO = (0, TO.useMemo)((() => [...wO.d].sort(((DO, TO) => {
        var SO, HO;
        const IO = (null !== (SO = (0, CO.c)(TO, MO)) && void 0 !== SO ? SO : 0) - (null !== (HO = (0, CO.c)(DO, MO)) && void 0 !== HO ? HO : 0);
        return 0 !== IO ? IO : (0, KO.q)(DO, OO).localeCompare((0, KO.q)(TO, OO))
      }))), [MO, OO]);
      return (0, UO.jsxs)(UO.Fragment, {
        children: [(0, UO.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, UO.jsx)("h1", {
            className: "StudioPageTitle",
            children: OO("studio:firstPartyGames")
          })
        }), (0, UO.jsx)(EO.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: OO("general:game")
          }, {
            key: "ccu",
            header: OO("studio:metricCcu")
          }],
          rows: SO,
          getRowKey: OO => OO,
          renderRow: TO => {
            var SO;
            return (0, UO.jsxs)("tr", {
              onClick: () => {
                DO((0, KO.r)((0, uO.i)(TO, !0)))
              },
              children: [(0, UO.jsx)("td", {
                children: (0, UO.jsx)(ZO.i, {
                  thumbnail: (0, UO.jsx)(ZO.e, {
                    game: TO
                  }),
                  name: (0, KO.q)(TO, OO)
                })
              }), (0, UO.jsx)("td", {
                children: (0, kO.M)(null !== (SO = (0, CO.c)(TO, MO)) && void 0 !== SO ? SO : 0)
              })]
            })
          }
        })]
      })
    }

    function AO() {
      const {
        t: OO
      } = (0, aO.E)(), DO = (0, xO.useNavigatePreserveSearch)(), {
        userContext: MO,
        isUserContextUpdating: SO
      } = (0, QO.d)(), {
        isCreating: wO,
        create: CO
      } = (0, XO.h)(), [AO, RO] = (0, TO.useState)(null), [jO, eO] = (0, TO.useState)(null), [yO, iO] = (0, TO.useState)(!1);
      (0, TO.useEffect)((() => {
        SO || (iO(!1), LO.d.getPublishedGamePreviews(MO, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((OO => {
          RO({
            ...OO,
            results: (0, IO.vb)(OO.results)
          })
        })).catch((OO => {
          console.error("Failed to get owned published games", OO), iO(!0)
        })), LO.d.getOwnedUnpublishedGames(MO).then((OO => {
          eO(OO)
        })).catch((OO => {
          console.error("Failed to get owned unpublished games", OO), iO(!0)
        })))
      }), [SO, MO]);
      const YO = null !== AO && null !== jO ? [...AO.results, ...jO] : [],
        WO = !yO && (null === AO || null === jO),
        fO = !WO && !yO && 0 === YO.length,
        NO = !SO && MO.playerHasRank("developer");
      return (0, UO.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, UO.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, UO.jsx)("h1", {
            className: "StudioPageTitle",
            children: OO("studio:myGames")
          }), (0, UO.jsxs)(zO.m, {
            onClick: CO,
            loading: wO,
            children: [(0, UO.jsx)(pO.b, {
              name: "plus"
            }), " ", OO("homePage:createCustomGame")]
          })]
        }), WO && (0, UO.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, UO.jsx)(PO.c, {})
        }), yO && (0, UO.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: OO("studio:failedToLoadGames")
        }), fO && (0, UO.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: OO("studio:noGamesYet")
        }), !WO && !yO && !fO && (0, UO.jsx)(EO.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: OO("general:game")
          }, {
            key: "status",
            header: OO("general:status")
          }, {
            key: "ccu",
            header: OO("studio:metricCcu")
          }, {
            key: "favourites",
            header: OO("general:favourites")
          }],
          rows: YO,
          getRowKey: OO => OO.schematicId,
          renderRow: MO => {
            const TO = function(OO) {
              return (0, KO.f)(OO.gamePublished, "takenDown" in OO && OO.takenDown)
            }(MO);
            return (0, UO.jsxs)("tr", {
              onClick: () => {
                var OO;
                OO = MO.schematicId, DO((0, KO.r)((0, uO.e)(OO)))
              },
              children: [(0, UO.jsx)("td", {
                children: (0, UO.jsx)(ZO.i, {
                  thumbnail: (0, UO.jsx)(gO.e, {
                    game: MO
                  }),
                  name: MO.name
                })
              }), (0, UO.jsx)("td", {
                children: (0, UO.jsx)("span", {
                  className: HO()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === TO,
                    StudioGameListStatusChipTakenDown: "takenDown" === TO
                  }),
                  children: (0, KO.e)(OO, TO)
                })
              }), (0, UO.jsx)("td", {
                children: (0, kO.M)(MO.ccu)
              }), (0, UO.jsx)("td", {
                children: (0, kO.M)(MO.favourites)
              })]
            })
          }
        }), NO && (0, UO.jsx)(sO, {})]
      })
    }
  },
  7853: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      i: () => HO
    });
    var TO = MO(2028),
      SO = MO(1386);

    function HO(OO) {
      let {
        thumbnail: DO,
        name: MO
      } = OO;
      return (0, SO.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, SO.jsx)("div", {
          className: "StudioTableThumbnail",
          children: DO
        }), (0, SO.jsx)("span", {
          className: "StudioTableGameName",
          children: MO
        })]
      })
    }

    function IO(OO) {
      let {
        game: DO
      } = OO;
      return (0, SO.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, TO.n)(DO),
        alt: ""
      })
    }
  },
  7851: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1386);

    function uO(OO) {
      let {
        columns: DO,
        rows: MO,
        getRowKey: SO,
        renderRow: uO,
        className: kO
      } = OO;
      return (0, IO.jsxs)("table", {
        className: HO()("Table", kO),
        children: [(0, IO.jsx)("thead", {
          children: (0, IO.jsx)("tr", {
            children: DO.map((OO => (0, IO.jsx)("th", {
              children: OO.header
            }, OO.key)))
          })
        }), (0, IO.jsx)("tbody", {
          children: MO.map(((OO, DO) => (0, IO.jsx)(TO.Fragment, {
            children: uO(OO, DO)
          }, SO(OO))))
        })]
      })
    }
  },
  7846: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);