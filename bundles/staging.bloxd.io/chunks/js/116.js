export const id = 116;
export const ids = [116];
export const modules = {
  5640: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => hX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(1482),
      AX = CX(1479),
      oX = CX(4750),
      iX = CX(148),
      LX = CX(4782),
      cX = CX(4775),
      dX = CX(1373);

    function hX(XX) {
      let {
        game: RX
      } = XX;
      const CX = (0, iX.is99NightsCrazyGamesBundle)() ? "large" : "small",
        fX = (0, LX.f)(RX, CX),
        hX = (0, oX.f)(fX),
        PX = void 0 !== hX.blurhash;
      return (0, dX.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hX.isLoading && !PX && (0, dX.jsx)(AX.c, {
          loaderType: "Secondary"
        }), !hX.failed && (null !== hX.src || PX) && (0, dX.jsx)("div", {
          className: aX()("SchematicImage", cX.j, {
            SchematicImageFadeIn: hX.fadeIn && !PX
          }),
          style: (0, cX.h)(hX),
          children: (0, dX.jsx)(cX.e, {
            image: hX
          })
        }), hX.failed && (0, dX.jsx)("div", {
          className: "SchematicImageError",
          children: (0, dX.jsx)(nX.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  5629: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => ZX
    });
    CX(5634);
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(381),
      oX = CX(1168),
      iX = CX(1314),
      LX = CX(1275),
      cX = CX(1213),
      dX = CX(1649),
      hX = CX(5640),
      PX = CX(1590),
      GX = CX(5647),
      NX = CX(1479),
      eX = CX(1665),
      bX = CX(5323),
      QX = CX(1482),
      TX = CX(1151),
      uX = CX(3598),
      jX = CX(5653),
      SX = CX(1693),
      zX = CX(1373);

    function WX() {
      const {
        t: XX
      } = (0, LX.E)(), RX = (0, eX.useNavigatePreserveSearch)(), CX = (0, uX.m)(), aX = (0, fX.useMemo)((() => [...TX.b].sort(((RX, fX) => {
        var aX, nX;
        const AX = (null !== (aX = (0, uX.e)(fX, CX)) && void 0 !== aX ? aX : 0) - (null !== (nX = (0, uX.e)(RX, CX)) && void 0 !== nX ? nX : 0);
        return 0 !== AX ? AX : (0, SX.q)(RX, XX).localeCompare((0, SX.q)(fX, XX))
      }))), [CX, XX]);
      return (0, zX.jsxs)(zX.Fragment, {
        children: [(0, zX.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, zX.jsx)("h1", {
            className: "StudioPageTitle",
            children: XX("studio:firstPartyGames")
          })
        }), (0, zX.jsx)(GX.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: XX("general:game")
          }, {
            key: "ccu",
            header: XX("studio:metricCcu")
          }],
          rows: aX,
          getRowKey: XX => XX,
          renderRow: fX => {
            var aX;
            return (0, zX.jsxs)("tr", {
              onClick: () => {
                RX((0, SX.u)((0, oX.c)(fX, !0)))
              },
              children: [(0, zX.jsx)("td", {
                children: (0, zX.jsx)(jX.e, {
                  thumbnail: (0, zX.jsx)(jX.c, {
                    game: fX
                  }),
                  name: (0, SX.q)(fX, XX)
                })
              }), (0, zX.jsx)("td", {
                children: (0, iX.H)(null !== (aX = (0, uX.e)(fX, CX)) && void 0 !== aX ? aX : 0)
              })]
            })
          }
        })]
      })
    }

    function ZX() {
      const {
        t: XX
      } = (0, LX.E)(), RX = (0, eX.useNavigatePreserveSearch)(), {
        userContext: CX,
        isUserContextUpdating: aX
      } = (0, cX.e)(), {
        isCreating: TX,
        create: uX
      } = (0, bX.e)(), [ZX, JX] = (0, fX.useState)(null), [pX, BX] = (0, fX.useState)(null), [VX, MX] = (0, fX.useState)(!1);
      (0, fX.useEffect)((() => {
        aX || (MX(!1), dX.b.getPublishedGamePreviews(CX, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((XX => {
          JX({
            ...XX,
            results: (0, AX.bb)(XX.results)
          })
        })).catch((XX => {
          console.error("Failed to get owned published games", XX), MX(!0)
        })), dX.b.getOwnedUnpublishedGames(CX).then((XX => {
          BX(XX)
        })).catch((XX => {
          console.error("Failed to get owned unpublished games", XX), MX(!0)
        })))
      }), [aX, CX]);
      const UX = null !== ZX && null !== pX ? [...ZX.results, ...pX] : [],
        FX = !VX && (null === ZX || null === pX),
        xX = !FX && !VX && 0 === UX.length,
        yX = !aX && CX.playerHasRank("developer");
      return (0, zX.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, zX.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, zX.jsx)("h1", {
            className: "StudioPageTitle",
            children: XX("studio:myGames")
          }), (0, zX.jsxs)(PX.n, {
            onClick: uX,
            loading: TX,
            children: [(0, zX.jsx)(QX.c, {
              name: "plus"
            }), " ", XX("homePage:createCustomGame")]
          })]
        }), FX && (0, zX.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, zX.jsx)(NX.c, {})
        }), VX && (0, zX.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: XX("studio:failedToLoadGames")
        }), xX && (0, zX.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: XX("studio:noGamesYet")
        }), !FX && !VX && !xX && (0, zX.jsx)(GX.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: XX("general:game")
          }, {
            key: "status",
            header: XX("general:status")
          }, {
            key: "ccu",
            header: XX("studio:metricCcu")
          }, {
            key: "favourites",
            header: XX("general:favourites")
          }],
          rows: UX,
          getRowKey: XX => XX.schematicId,
          renderRow: CX => {
            const fX = function(XX) {
              return (0, SX.h)(XX.gamePublished, "takenDown" in XX && XX.takenDown)
            }(CX);
            return (0, zX.jsxs)("tr", {
              onClick: () => {
                var XX;
                XX = CX.schematicId, RX((0, SX.u)((0, oX.b)(XX)))
              },
              children: [(0, zX.jsx)("td", {
                children: (0, zX.jsx)(jX.e, {
                  thumbnail: (0, zX.jsx)(hX.e, {
                    game: CX
                  }),
                  name: CX.name
                })
              }), (0, zX.jsx)("td", {
                children: (0, zX.jsx)("span", {
                  className: nX()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === fX,
                    StudioGameListStatusChipTakenDown: "takenDown" === fX
                  }),
                  children: (0, SX.d)(XX, fX)
                })
              }), (0, zX.jsx)("td", {
                children: (0, iX.H)(CX.ccu)
              }), (0, zX.jsx)("td", {
                children: (0, iX.H)(CX.favourites)
              })]
            })
          }
        }), yX && (0, zX.jsx)(WX, {})]
      })
    }
  },
  5653: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      e: () => nX
    });
    var fX = CX(1693),
      aX = CX(1373);

    function nX(XX) {
      let {
        thumbnail: RX,
        name: CX
      } = XX;
      return (0, aX.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, aX.jsx)("div", {
          className: "StudioTableThumbnail",
          children: RX
        }), (0, aX.jsx)("span", {
          className: "StudioTableGameName",
          children: CX
        })]
      })
    }

    function AX(XX) {
      let {
        game: RX
      } = XX;
      return (0, aX.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, fX.o)(RX),
        alt: ""
      })
    }
  },
  5647: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(1373);

    function oX(XX) {
      let {
        columns: RX,
        rows: CX,
        getRowKey: aX,
        renderRow: oX,
        className: iX
      } = XX;
      return (0, AX.jsxs)("table", {
        className: nX()("Table", iX),
        children: [(0, AX.jsx)("thead", {
          children: (0, AX.jsx)("tr", {
            children: RX.map((XX => (0, AX.jsx)("th", {
              children: XX.header
            }, XX.key)))
          })
        }), (0, AX.jsx)("tbody", {
          children: CX.map(((XX, RX) => (0, AX.jsx)(fX.Fragment, {
            children: oX(XX, RX)
          }, aX(XX))))
        })]
      })
    }
  },
  5634: () => {}
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);