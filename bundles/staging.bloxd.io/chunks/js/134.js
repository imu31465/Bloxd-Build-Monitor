export const id = 134;
export const ids = [134];
export const modules = {
  7568: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1813),
      qY = bY(1914),
      BY = bY(4969),
      VY = bY(802),
      yY = bY(4918),
      pY = bY(6216),
      ZY = bY(1418);

    function fY(YY) {
      let {
        game: QY
      } = YY;
      const bY = (0, VY.is99NightsCrazyGamesBundle)() ? "large" : "small",
        lY = (0, yY.f)(QY, bY),
        fY = (0, BY.e)(lY),
        CY = void 0 !== fY.blurhash;
      return (0, ZY.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [fY.isLoading && !CY && (0, ZY.jsx)(qY.d, {
          loaderType: "Secondary"
        }), !fY.failed && (null !== fY.src || CY) && (0, ZY.jsx)("div", {
          className: HY()("SchematicImage", pY.j, {
            SchematicImageFadeIn: fY.fadeIn && !CY
          }),
          style: (0, pY.h)(fY),
          children: (0, ZY.jsx)(pY.d, {
            image: fY
          })
        }), fY.failed && (0, ZY.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ZY.jsx)(vY.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7564: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => rY
    });
    bY(7566);
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(438),
      BY = bY(1354),
      VY = bY(425),
      yY = bY(1517),
      pY = bY(1440),
      ZY = bY(1956),
      fY = bY(7568),
      CY = bY(1900),
      oY = bY(7577),
      FY = bY(1914),
      xY = bY(1968),
      KY = bY(2944),
      eY = bY(1813),
      DY = bY(1345),
      GY = bY(4363),
      AY = bY(7581),
      LY = bY(1991),
      mY = bY(1418);

    function PY() {
      const {
        t: YY
      } = (0, yY.B)(), QY = (0, xY.useNavigatePreserveSearch)(), bY = (0, GY.j)(), HY = (0, lY.useMemo)((() => [...DY.b].sort(((QY, lY) => {
        var HY, vY;
        const qY = (null !== (HY = (0, GY.b)(lY, bY)) && void 0 !== HY ? HY : 0) - (null !== (vY = (0, GY.b)(QY, bY)) && void 0 !== vY ? vY : 0);
        return 0 !== qY ? qY : (0, LY.q)(QY, YY).localeCompare((0, LY.q)(lY, YY))
      }))), [bY, YY]);
      return (0, mY.jsxs)(mY.Fragment, {
        children: [(0, mY.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, mY.jsx)("h1", {
            className: "StudioPageTitle",
            children: YY("studio:firstPartyGames")
          })
        }), (0, mY.jsx)(oY.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: YY("general:game")
          }, {
            key: "ccu",
            header: YY("studio:metricCcu")
          }],
          rows: HY,
          getRowKey: YY => YY,
          renderRow: lY => {
            var HY;
            return (0, mY.jsxs)("tr", {
              onClick: () => {
                QY((0, LY.u)((0, BY.i)(lY, !0)))
              },
              children: [(0, mY.jsx)("td", {
                children: (0, mY.jsx)(AY.e, {
                  thumbnail: (0, mY.jsx)(AY.c, {
                    game: lY
                  }),
                  name: (0, LY.q)(lY, YY)
                })
              }), (0, mY.jsx)("td", {
                children: (0, VY.J)(null !== (HY = (0, GY.b)(lY, bY)) && void 0 !== HY ? HY : 0)
              })]
            })
          }
        })]
      })
    }

    function rY() {
      const {
        t: YY
      } = (0, yY.B)(), QY = (0, xY.useNavigatePreserveSearch)(), {
        userContext: bY,
        isUserContextUpdating: HY
      } = (0, pY.c)(), {
        isCreating: DY,
        create: GY
      } = (0, KY.g)(), [rY, jY] = (0, lY.useState)(null), [cY, hY] = (0, lY.useState)(null), [wY, dY] = (0, lY.useState)(!1);
      (0, lY.useEffect)((() => {
        HY || (dY(!1), ZY.c.getPublishedGamePreviews(bY, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((YY => {
          jY({
            ...YY,
            results: (0, qY.hb)(YY.results)
          })
        })).catch((YY => {
          console.error("Failed to get owned published games", YY), dY(!0)
        })), ZY.c.getOwnedUnpublishedGames(bY).then((YY => {
          hY(YY)
        })).catch((YY => {
          console.error("Failed to get owned unpublished games", YY), dY(!0)
        })))
      }), [HY, bY]);
      const gY = null !== rY && null !== cY ? [...rY.results, ...cY] : [],
        zY = !wY && (null === rY || null === cY),
        iY = !zY && !wY && 0 === gY.length,
        uY = !HY && bY.playerHasRank("developer");
      return (0, mY.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, mY.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, mY.jsx)("h1", {
            className: "StudioPageTitle",
            children: YY("studio:myGames")
          }), (0, mY.jsxs)(CY.n, {
            onClick: GY,
            loading: DY,
            children: [(0, mY.jsx)(eY.e, {
              name: "plus"
            }), " ", YY("homePage:createCustomGame")]
          })]
        }), zY && (0, mY.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, mY.jsx)(FY.d, {})
        }), wY && (0, mY.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: YY("studio:failedToLoadGames")
        }), iY && (0, mY.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: YY("studio:noGamesYet")
        }), !zY && !wY && !iY && (0, mY.jsx)(oY.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: YY("general:game")
          }, {
            key: "status",
            header: YY("general:status")
          }, {
            key: "ccu",
            header: YY("studio:metricCcu")
          }, {
            key: "favourites",
            header: YY("general:favourites")
          }],
          rows: gY,
          getRowKey: YY => YY.schematicId,
          renderRow: bY => {
            const lY = function(YY) {
              return (0, LY.e)(YY.gamePublished, "takenDown" in YY && YY.takenDown)
            }(bY);
            return (0, mY.jsxs)("tr", {
              onClick: () => {
                var YY;
                YY = bY.schematicId, QY((0, LY.u)((0, BY.e)(YY)))
              },
              children: [(0, mY.jsx)("td", {
                children: (0, mY.jsx)(AY.e, {
                  thumbnail: (0, mY.jsx)(fY.c, {
                    game: bY
                  }),
                  name: bY.name
                })
              }), (0, mY.jsx)("td", {
                children: (0, mY.jsx)("span", {
                  className: vY()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === lY,
                    StudioGameListStatusChipTakenDown: "takenDown" === lY
                  }),
                  children: (0, LY.b)(YY, lY)
                })
              }), (0, mY.jsx)("td", {
                children: (0, VY.J)(bY.ccu)
              }), (0, mY.jsx)("td", {
                children: (0, VY.J)(bY.favourites)
              })]
            })
          }
        }), uY && (0, mY.jsx)(PY, {})]
      })
    }
  },
  7581: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY,
      e: () => vY
    });
    var lY = bY(1991),
      HY = bY(1418);

    function vY(YY) {
      let {
        thumbnail: QY,
        name: bY
      } = YY;
      return (0, HY.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, HY.jsx)("div", {
          className: "StudioTableThumbnail",
          children: QY
        }), (0, HY.jsx)("span", {
          className: "StudioTableGameName",
          children: bY
        })]
      })
    }

    function qY(YY) {
      let {
        game: QY
      } = YY;
      return (0, HY.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, lY.p)(QY),
        alt: ""
      })
    }
  },
  7577: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1418);

    function BY(YY) {
      let {
        columns: QY,
        rows: bY,
        getRowKey: HY,
        renderRow: BY,
        className: VY
      } = YY;
      return (0, qY.jsxs)("table", {
        className: vY()("Table", VY),
        children: [(0, qY.jsx)("thead", {
          children: (0, qY.jsx)("tr", {
            children: QY.map((YY => (0, qY.jsx)("th", {
              children: YY.header
            }, YY.key)))
          })
        }), (0, qY.jsx)("tbody", {
          children: bY.map(((YY, QY) => (0, qY.jsx)(lY.Fragment, {
            children: BY(YY, QY)
          }, HY(YY))))
        })]
      })
    }
  },
  7566: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);