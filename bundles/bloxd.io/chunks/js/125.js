export const id = 125;
export const ids = [125];
export const modules = {
  6604: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1625),
      uF = IF(1722),
      iF = IF(5310),
      bF = IF(810),
      oF = IF(4338),
      rF = IF(5337),
      GF = IF(1490);

    function kF(FF) {
      let {
        game: cF
      } = FF;
      const IF = (0, bF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        KF = (0, oF.i)(cF, IF),
        kF = (0, iF.f)(KF),
        QF = void 0 !== kF.blurhash;
      return (0, GF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [kF.isLoading && !QF && (0, GF.jsx)(uF.b, {
          loaderType: "Secondary"
        }), !kF.failed && (null !== kF.src || QF) && (0, GF.jsx)("div", {
          className: sF()("SchematicImage", rF.j, {
            SchematicImageFadeIn: kF.fadeIn && !QF
          }),
          style: (0, rF.f)(kF),
          children: (0, GF.jsx)(rF.b, {
            image: kF
          })
        }), kF.failed && (0, GF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, GF.jsx)(AF.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6596: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => eF
    });
    IF(6600);
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(440),
      iF = IF(1277),
      bF = IF(432),
      oF = IF(1393),
      rF = IF(1316),
      GF = IF(1756),
      kF = IF(6604),
      QF = IF(1714),
      YF = IF(6609),
      zF = IF(1722),
      BF = IF(1775),
      JF = IF(5956),
      SF = IF(1625),
      VF = IF(1274),
      tF = IF(3909),
      RF = IF(6615),
      pF = IF(1800),
      fF = IF(1490);

    function MF() {
      const {
        t: FF
      } = (0, oF.F)(), cF = (0, BF.useNavigatePreserveSearch)(), IF = (0, tF.k)(), sF = (0, KF.useMemo)((() => [...VF.e].sort(((cF, KF) => {
        var sF, AF;
        const uF = (null !== (sF = (0, tF.b)(KF, IF)) && void 0 !== sF ? sF : 0) - (null !== (AF = (0, tF.b)(cF, IF)) && void 0 !== AF ? AF : 0);
        return 0 !== uF ? uF : (0, pF.p)(cF, FF).localeCompare((0, pF.p)(KF, FF))
      }))), [IF, FF]);
      return (0, fF.jsxs)(fF.Fragment, {
        children: [(0, fF.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, fF.jsx)("h1", {
            className: "StudioPageTitle",
            children: FF("studio:firstPartyGames")
          })
        }), (0, fF.jsx)(YF.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: FF("general:game")
          }, {
            key: "ccu",
            header: FF("studio:metricCcu")
          }],
          rows: sF,
          getRowKey: FF => FF,
          renderRow: KF => {
            var sF;
            return (0, fF.jsxs)("tr", {
              onClick: () => {
                cF((0, pF.t)((0, iF.i)(KF, !0)))
              },
              children: [(0, fF.jsx)("td", {
                children: (0, fF.jsx)(RF.f, {
                  thumbnail: (0, fF.jsx)(RF.e, {
                    game: KF
                  }),
                  name: (0, pF.p)(KF, FF)
                })
              }), (0, fF.jsx)("td", {
                children: (0, bF.N)(null !== (sF = (0, tF.b)(KF, IF)) && void 0 !== sF ? sF : 0)
              })]
            })
          }
        })]
      })
    }

    function eF() {
      const {
        t: FF
      } = (0, oF.F)(), cF = (0, BF.useNavigatePreserveSearch)(), {
        userContext: IF,
        isUserContextUpdating: sF
      } = (0, rF.e)(), {
        isCreating: VF,
        create: tF
      } = (0, JF.f)(), [eF, DF] = (0, KF.useState)(null), [LF, CF] = (0, KF.useState)(null), [xF, aF] = (0, KF.useState)(!1);
      (0, KF.useEffect)((() => {
        sF || (aF(!1), GF.d.getPublishedGamePreviews(IF, {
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
          DF({
            ...FF,
            results: (0, uF.ib)(FF.results)
          })
        })).catch((FF => {
          console.error("Failed to get owned published games", FF), aF(!0)
        })), GF.d.getOwnedUnpublishedGames(IF).then((FF => {
          CF(FF)
        })).catch((FF => {
          console.error("Failed to get owned unpublished games", FF), aF(!0)
        })))
      }), [sF, IF]);
      const qF = null !== eF && null !== LF ? [...eF.results, ...LF] : [],
        PF = !xF && (null === eF || null === LF),
        TF = !PF && !xF && 0 === qF.length,
        dF = !sF && IF.playerHasRank("developer");
      return (0, fF.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, fF.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, fF.jsx)("h1", {
            className: "StudioPageTitle",
            children: FF("studio:myGames")
          }), (0, fF.jsxs)(QF.m, {
            onClick: tF,
            loading: VF,
            children: [(0, fF.jsx)(SF.b, {
              name: "plus"
            }), " ", FF("homePage:createCustomGame")]
          })]
        }), PF && (0, fF.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, fF.jsx)(zF.b, {})
        }), xF && (0, fF.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: FF("studio:failedToLoadGames")
        }), TF && (0, fF.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: FF("studio:noGamesYet")
        }), !PF && !xF && !TF && (0, fF.jsx)(YF.c, {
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
          rows: qF,
          getRowKey: FF => FF.schematicId,
          renderRow: IF => {
            const KF = function(FF) {
              return (0, pF.e)(FF.gamePublished, "takenDown" in FF && FF.takenDown)
            }(IF);
            return (0, fF.jsxs)("tr", {
              onClick: () => {
                var FF;
                FF = IF.schematicId, cF((0, pF.t)((0, iF.e)(FF)))
              },
              children: [(0, fF.jsx)("td", {
                children: (0, fF.jsx)(RF.f, {
                  thumbnail: (0, fF.jsx)(kF.e, {
                    game: IF
                  }),
                  name: IF.name
                })
              }), (0, fF.jsx)("td", {
                children: (0, fF.jsx)("span", {
                  className: AF()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === KF,
                    StudioGameListStatusChipTakenDown: "takenDown" === KF
                  }),
                  children: (0, pF.d)(FF, KF)
                })
              }), (0, fF.jsx)("td", {
                children: (0, bF.N)(IF.ccu)
              }), (0, fF.jsx)("td", {
                children: (0, bF.N)(IF.favourites)
              })]
            })
          }
        }), dF && (0, fF.jsx)(MF, {})]
      })
    }
  },
  6615: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      f: () => AF
    });
    var KF = IF(1800),
      sF = IF(1490);

    function AF(FF) {
      let {
        thumbnail: cF,
        name: IF
      } = FF;
      return (0, sF.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, sF.jsx)("div", {
          className: "StudioTableThumbnail",
          children: cF
        }), (0, sF.jsx)("span", {
          className: "StudioTableGameName",
          children: IF
        })]
      })
    }

    function uF(FF) {
      let {
        game: cF
      } = FF;
      return (0, sF.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, KF.l)(cF),
        alt: ""
      })
    }
  },
  6609: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => iF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(1490);

    function iF(FF) {
      let {
        columns: cF,
        rows: IF,
        getRowKey: sF,
        renderRow: iF,
        className: bF
      } = FF;
      return (0, uF.jsxs)("table", {
        className: AF()("Table", bF),
        children: [(0, uF.jsx)("thead", {
          children: (0, uF.jsx)("tr", {
            children: cF.map((FF => (0, uF.jsx)("th", {
              children: FF.header
            }, FF.key)))
          })
        }), (0, uF.jsx)("tbody", {
          children: IF.map(((FF, cF) => (0, uF.jsx)(KF.Fragment, {
            children: iF(FF, cF)
          }, sF(FF))))
        })]
      })
    }
  },
  6600: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);