export const id = 129;
export const ids = [129];
export const modules = {
  6957: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1706),
      SP = RP(1797),
      GP = RP(4639),
      lP = RP(832),
      wP = RP(4610),
      IP = RP(5716),
      gP = RP(1536);

    function jP(PP) {
      let {
        game: JP
      } = PP;
      const RP = (0, lP.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AP = (0, wP.d)(JP, RP),
        jP = (0, GP.f)(AP),
        vP = void 0 !== jP.blurhash;
      return (0, gP.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [jP.isLoading && !vP && (0, gP.jsx)(SP.b, {
          loaderType: "Secondary"
        }), !jP.failed && (null !== jP.src || vP) && (0, gP.jsx)("div", {
          className: fP()("SchematicImage", IP.j, {
            SchematicImageFadeIn: jP.fadeIn && !vP
          }),
          style: (0, IP.f)(jP),
          children: (0, gP.jsx)(IP.e, {
            image: jP
          })
        }), jP.failed && (0, gP.jsx)("div", {
          className: "SchematicImageError",
          children: (0, gP.jsx)(sP.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6946: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => aP
    });
    RP(6949);
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(445),
      GP = RP(1316),
      lP = RP(433),
      wP = RP(1442),
      IP = RP(1357),
      gP = RP(1843),
      jP = RP(6957),
      vP = RP(1784),
      yP = RP(6963),
      zP = RP(1797),
      pP = RP(1857),
      xP = RP(6276),
      LP = RP(1706),
      HP = RP(1314),
      ZP = RP(4088),
      nP = RP(6968),
      DP = RP(1890),
      TP = RP(1536);

    function hP() {
      const {
        t: PP
      } = (0, wP.A)(), JP = (0, pP.useNavigatePreserveSearch)(), RP = (0, ZP.l)(), fP = (0, AP.useMemo)((() => [...HP.d].sort(((JP, AP) => {
        var fP, sP;
        const SP = (null !== (fP = (0, ZP.c)(AP, RP)) && void 0 !== fP ? fP : 0) - (null !== (sP = (0, ZP.c)(JP, RP)) && void 0 !== sP ? sP : 0);
        return 0 !== SP ? SP : (0, DP.r)(JP, PP).localeCompare((0, DP.r)(AP, PP))
      }))), [RP, PP]);
      return (0, TP.jsxs)(TP.Fragment, {
        children: [(0, TP.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, TP.jsx)("h1", {
            className: "StudioPageTitle",
            children: PP("studio:firstPartyGames")
          })
        }), (0, TP.jsx)(yP.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: PP("general:game")
          }, {
            key: "ccu",
            header: PP("studio:metricCcu")
          }],
          rows: fP,
          getRowKey: PP => PP,
          renderRow: AP => {
            var fP;
            return (0, TP.jsxs)("tr", {
              onClick: () => {
                JP((0, DP.v)((0, GP.f)(AP, !0)))
              },
              children: [(0, TP.jsx)("td", {
                children: (0, TP.jsx)(nP.f, {
                  thumbnail: (0, TP.jsx)(nP.b, {
                    game: AP
                  }),
                  name: (0, DP.r)(AP, PP)
                })
              }), (0, TP.jsx)("td", {
                children: (0, lP.X)(null !== (fP = (0, ZP.c)(AP, RP)) && void 0 !== fP ? fP : 0)
              })]
            })
          }
        })]
      })
    }

    function aP() {
      const {
        t: PP
      } = (0, wP.A)(), JP = (0, pP.useNavigatePreserveSearch)(), {
        userContext: RP,
        isUserContextUpdating: fP
      } = (0, IP.e)(), {
        isCreating: HP,
        create: ZP
      } = (0, xP.f)(), [aP, YP] = (0, AP.useState)(null), [iP, WP] = (0, AP.useState)(null), [mP, OP] = (0, AP.useState)(!1);
      (0, AP.useEffect)((() => {
        fP || (OP(!1), gP.e.getPublishedGamePreviews(RP, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((PP => {
          YP({
            ...PP,
            results: (0, SP.kb)(PP.results)
          })
        })).catch((PP => {
          console.error("Failed to get owned published games", PP), OP(!0)
        })), gP.e.getOwnedUnpublishedGames(RP).then((PP => {
          WP(PP)
        })).catch((PP => {
          console.error("Failed to get owned unpublished games", PP), OP(!0)
        })))
      }), [fP, RP]);
      const rP = null !== aP && null !== iP ? [...aP.results, ...iP] : [],
        XP = !mP && (null === aP || null === iP),
        oP = !XP && !mP && 0 === rP.length,
        NP = !fP && RP.playerHasRank("developer");
      return (0, TP.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, TP.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, TP.jsx)("h1", {
            className: "StudioPageTitle",
            children: PP("studio:myGames")
          }), (0, TP.jsxs)(vP.j, {
            onClick: ZP,
            loading: HP,
            children: [(0, TP.jsx)(LP.b, {
              name: "plus"
            }), " ", PP("homePage:createCustomGame")]
          })]
        }), XP && (0, TP.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, TP.jsx)(zP.b, {})
        }), mP && (0, TP.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: PP("studio:failedToLoadGames")
        }), oP && (0, TP.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: PP("studio:noGamesYet")
        }), !XP && !mP && !oP && (0, TP.jsx)(yP.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: PP("general:game")
          }, {
            key: "status",
            header: PP("general:status")
          }, {
            key: "ccu",
            header: PP("studio:metricCcu")
          }, {
            key: "favourites",
            header: PP("general:favourites")
          }],
          rows: rP,
          getRowKey: PP => PP.schematicId,
          renderRow: RP => {
            const AP = function(PP) {
              return (0, DP.g)(PP.gamePublished, "takenDown" in PP && PP.takenDown)
            }(RP);
            return (0, TP.jsxs)("tr", {
              onClick: () => {
                var PP;
                PP = RP.schematicId, JP((0, DP.v)((0, GP.c)(PP)))
              },
              children: [(0, TP.jsx)("td", {
                children: (0, TP.jsx)(nP.f, {
                  thumbnail: (0, TP.jsx)(jP.e, {
                    game: RP
                  }),
                  name: RP.name
                })
              }), (0, TP.jsx)("td", {
                children: (0, TP.jsx)("span", {
                  className: sP()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === AP,
                    StudioGameListStatusChipTakenDown: "takenDown" === AP
                  }),
                  children: (0, DP.c)(PP, AP)
                })
              }), (0, TP.jsx)("td", {
                children: (0, lP.X)(RP.ccu)
              }), (0, TP.jsx)("td", {
                children: (0, lP.X)(RP.favourites)
              })]
            })
          }
        }), NP && (0, TP.jsx)(hP, {})]
      })
    }
  },
  6968: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      f: () => sP
    });
    var AP = RP(1890),
      fP = RP(1536);

    function sP(PP) {
      let {
        thumbnail: JP,
        name: RP
      } = PP;
      return (0, fP.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, fP.jsx)("div", {
          className: "StudioTableThumbnail",
          children: JP
        }), (0, fP.jsx)("span", {
          className: "StudioTableGameName",
          children: RP
        })]
      })
    }

    function SP(PP) {
      let {
        game: JP
      } = PP;
      return (0, fP.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, AP.p)(JP),
        alt: ""
      })
    }
  },
  6963: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(1536);

    function GP(PP) {
      let {
        columns: JP,
        rows: RP,
        getRowKey: fP,
        renderRow: GP,
        className: lP
      } = PP;
      return (0, SP.jsxs)("table", {
        className: sP()("Table", lP),
        children: [(0, SP.jsx)("thead", {
          children: (0, SP.jsx)("tr", {
            children: JP.map((PP => (0, SP.jsx)("th", {
              children: PP.header
            }, PP.key)))
          })
        }), (0, SP.jsx)("tbody", {
          children: RP.map(((PP, JP) => (0, SP.jsx)(AP.Fragment, {
            children: GP(PP, JP)
          }, fP(PP))))
        })]
      })
    }
  },
  6949: () => {}
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);