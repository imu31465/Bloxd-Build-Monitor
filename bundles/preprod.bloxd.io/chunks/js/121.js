export const id = 121;
export const ids = [121];
export const modules = {
  6171: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => gF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1550),
      WF = pF(1545),
      tF = pF(5129),
      KF = pF(121),
      zF = pF(5176),
      CF = pF(5159),
      qF = pF(1429);

    function gF(FF) {
      let {
        game: jF
      } = FF;
      const pF = (0, KF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        HF = (0, zF.f)(jF, pF),
        gF = (0, tF.e)(HF),
        iF = void 0 !== gF.blurhash;
      return (0, qF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [gF.isLoading && !iF && (0, qF.jsx)(WF.b, {
          loaderType: "Secondary"
        }), !gF.failed && (null !== gF.src || iF) && (0, qF.jsx)("div", {
          className: oF()("SchematicImage", CF.g, {
            SchematicImageFadeIn: gF.fadeIn && !iF
          }),
          style: (0, CF.e)(gF),
          children: (0, qF.jsx)(CF.d, {
            image: gF
          })
        }), gF.failed && (0, qF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, qF.jsx)(vF.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6158: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => XF
    });
    pF(6167);
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(344),
      tF = pF(1218),
      KF = pF(1348),
      zF = pF(1314),
      CF = pF(1247),
      qF = pF(1712),
      gF = pF(6171),
      iF = pF(1665),
      lF = pF(6179),
      sF = pF(1545),
      ZF = pF(1730),
      yF = pF(5790),
      JF = pF(1550),
      RF = pF(1192),
      DF = pF(3716),
      hF = pF(6186),
      bF = pF(1759),
      OF = pF(1429);

    function YF() {
      const {
        t: FF
      } = (0, zF.C)(), jF = (0, ZF.useNavigatePreserveSearch)(), pF = (0, DF.m)(), oF = (0, HF.useMemo)((() => [...RF.e].sort(((jF, HF) => {
        var oF, vF;
        const WF = (null !== (oF = (0, DF.c)(HF, pF)) && void 0 !== oF ? oF : 0) - (null !== (vF = (0, DF.c)(jF, pF)) && void 0 !== vF ? vF : 0);
        return 0 !== WF ? WF : (0, bF.o)(jF, FF).localeCompare((0, bF.o)(HF, FF))
      }))), [pF, FF]);
      return (0, OF.jsxs)(OF.Fragment, {
        children: [(0, OF.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, OF.jsx)("h1", {
            className: "StudioPageTitle",
            children: FF("studio:firstPartyGames")
          })
        }), (0, OF.jsx)(lF.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: FF("general:game")
          }, {
            key: "ccu",
            header: FF("studio:metricCcu")
          }],
          rows: oF,
          getRowKey: FF => FF,
          renderRow: HF => {
            var oF;
            return (0, OF.jsxs)("tr", {
              onClick: () => {
                jF((0, bF.q)((0, tF.d)(HF, !0)))
              },
              children: [(0, OF.jsx)("td", {
                children: (0, OF.jsx)(hF.f, {
                  thumbnail: (0, OF.jsx)(hF.b, {
                    game: HF
                  }),
                  name: (0, bF.o)(HF, FF)
                })
              }), (0, OF.jsx)("td", {
                children: (0, KF.R)(null !== (oF = (0, DF.c)(HF, pF)) && void 0 !== oF ? oF : 0)
              })]
            })
          }
        })]
      })
    }

    function XF() {
      const {
        t: FF
      } = (0, zF.C)(), jF = (0, ZF.useNavigatePreserveSearch)(), {
        userContext: pF,
        isUserContextUpdating: oF
      } = (0, CF.c)(), {
        isCreating: RF,
        create: DF
      } = (0, yF.d)(), [XF, QF] = (0, HF.useState)(null), [mF, IF] = (0, HF.useState)(null), [MF, TF] = (0, HF.useState)(!1);
      (0, HF.useEffect)((() => {
        oF || (TF(!1), qF.e.getPublishedGamePreviews(pF, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((FF => {
          QF({
            ...FF,
            results: (0, WF.bb)(FF.results)
          })
        })).catch((FF => {
          console.error("Failed to get owned published games", FF), TF(!0)
        })), qF.e.getOwnedUnpublishedGames(pF).then((FF => {
          IF(FF)
        })).catch((FF => {
          console.error("Failed to get owned unpublished games", FF), TF(!0)
        })))
      }), [oF, pF]);
      const LF = null !== XF && null !== mF ? [...XF.results, ...mF] : [],
        xF = !MF && (null === XF || null === mF),
        fF = !xF && !MF && 0 === LF.length,
        aF = !oF && pF.playerHasRank("developer");
      return (0, OF.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, OF.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, OF.jsx)("h1", {
            className: "StudioPageTitle",
            children: FF("studio:myGames")
          }), (0, OF.jsxs)(iF.l, {
            onClick: DF,
            loading: RF,
            children: [(0, OF.jsx)(JF.e, {
              name: "plus"
            }), " ", FF("homePage:createCustomGame")]
          })]
        }), xF && (0, OF.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, OF.jsx)(sF.b, {})
        }), MF && (0, OF.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: FF("studio:failedToLoadGames")
        }), fF && (0, OF.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: FF("studio:noGamesYet")
        }), !xF && !MF && !fF && (0, OF.jsx)(lF.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: FF("general:game")
          }, {
            key: "status",
            header: FF("general:status")
          }, {
            key: "ccu",
            header: FF("studio:metricCcu")
          }, {
            key: "favourites",
            header: FF("general:favourites")
          }],
          rows: LF,
          getRowKey: FF => FF.schematicId,
          renderRow: pF => {
            const HF = function(FF) {
              return (0, bF.d)(FF.gamePublished, "takenDown" in FF && FF.takenDown)
            }(pF);
            return (0, OF.jsxs)("tr", {
              onClick: () => {
                var FF;
                FF = pF.schematicId, jF((0, bF.q)((0, tF.c)(FF)))
              },
              children: [(0, OF.jsx)("td", {
                children: (0, OF.jsx)(hF.f, {
                  thumbnail: (0, OF.jsx)(gF.c, {
                    game: pF
                  }),
                  name: pF.name
                })
              }), (0, OF.jsx)("td", {
                children: (0, OF.jsx)("span", {
                  className: vF()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === HF,
                    StudioGameListStatusChipTakenDown: "takenDown" === HF
                  }),
                  children: (0, bF.c)(FF, HF)
                })
              }), (0, OF.jsx)("td", {
                children: (0, KF.R)(pF.ccu)
              }), (0, OF.jsx)("td", {
                children: (0, KF.R)(pF.favourites)
              })]
            })
          }
        }), aF && (0, OF.jsx)(YF, {})]
      })
    }
  },
  6186: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF,
      f: () => vF
    });
    var HF = pF(1759),
      oF = pF(1429);

    function vF(FF) {
      let {
        thumbnail: jF,
        name: pF
      } = FF;
      return (0, oF.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, oF.jsx)("div", {
          className: "StudioTableThumbnail",
          children: jF
        }), (0, oF.jsx)("span", {
          className: "StudioTableGameName",
          children: pF
        })]
      })
    }

    function WF(FF) {
      let {
        game: jF
      } = FF;
      return (0, oF.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, HF.k)(jF),
        alt: ""
      })
    }
  },
  6179: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(1429);

    function tF(FF) {
      let {
        columns: jF,
        rows: pF,
        getRowKey: oF,
        renderRow: tF,
        className: KF
      } = FF;
      return (0, WF.jsxs)("table", {
        className: vF()("Table", KF),
        children: [(0, WF.jsx)("thead", {
          children: (0, WF.jsx)("tr", {
            children: jF.map((FF => (0, WF.jsx)("th", {
              children: FF.header
            }, FF.key)))
          })
        }), (0, WF.jsx)("tbody", {
          children: pF.map(((FF, jF) => (0, WF.jsx)(HF.Fragment, {
            children: tF(FF, jF)
          }, oF(FF))))
        })]
      })
    }
  },
  6167: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);