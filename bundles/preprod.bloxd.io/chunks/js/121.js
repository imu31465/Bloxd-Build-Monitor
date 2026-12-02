export const id = 121;
export const ids = [121];
export const modules = {
  6345: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => bV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1596),
      IV = PV(1593),
      SV = PV(5337),
      gV = PV(146),
      jV = PV(4300),
      ZV = PV(5357),
      cV = PV(1452);

    function bV(VV) {
      let {
        game: XV
      } = VV;
      const PV = (0, gV.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tV = (0, jV.f)(XV, PV),
        bV = (0, SV.d)(tV),
        kV = void 0 !== bV.blurhash;
      return (0, cV.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [bV.isLoading && !kV && (0, cV.jsx)(IV.d, {
          loaderType: "Secondary"
        }), !bV.failed && (null !== bV.src || kV) && (0, cV.jsx)("div", {
          className: pV()("SchematicImage", ZV.j, {
            SchematicImageFadeIn: bV.fadeIn && !kV
          }),
          style: (0, ZV.f)(bV),
          children: (0, cV.jsx)(ZV.e, {
            image: bV
          })
        }), bV.failed && (0, cV.jsx)("div", {
          className: "SchematicImageError",
          children: (0, cV.jsx)(fV.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6331: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => OV
    });
    PV(6339);
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(396),
      SV = PV(1239),
      gV = PV(1379),
      jV = PV(1338),
      ZV = PV(1270),
      cV = PV(1786),
      bV = PV(6345),
      kV = PV(1736),
      LV = PV(6351),
      TV = PV(1593),
      wV = PV(1799),
      nV = PV(5951),
      eV = PV(1596),
      sV = PV(1225),
      YV = PV(3900),
      UV = PV(6354),
      CV = PV(1826),
      lV = PV(1452);

    function EV() {
      const {
        t: VV
      } = (0, jV.F)(), XV = (0, wV.useNavigatePreserveSearch)(), PV = (0, YV.r)(), pV = (0, tV.useMemo)((() => [...sV.e].sort(((XV, tV) => {
        var pV, fV;
        const IV = (null !== (pV = (0, YV.e)(tV, PV)) && void 0 !== pV ? pV : 0) - (null !== (fV = (0, YV.e)(XV, PV)) && void 0 !== fV ? fV : 0);
        return 0 !== IV ? IV : (0, CV.s)(XV, VV).localeCompare((0, CV.s)(tV, VV))
      }))), [PV, VV]);
      return (0, lV.jsxs)(lV.Fragment, {
        children: [(0, lV.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, lV.jsx)("h1", {
            className: "StudioPageTitle",
            children: VV("studio:firstPartyGames")
          })
        }), (0, lV.jsx)(LV.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: VV("general:game")
          }, {
            key: "ccu",
            header: VV("studio:metricCcu")
          }],
          rows: pV,
          getRowKey: VV => VV,
          renderRow: tV => {
            var pV;
            return (0, lV.jsxs)("tr", {
              onClick: () => {
                XV((0, CV.v)((0, SV.d)(tV, !0)))
              },
              children: [(0, lV.jsx)("td", {
                children: (0, lV.jsx)(UV.f, {
                  thumbnail: (0, lV.jsx)(UV.b, {
                    game: tV
                  }),
                  name: (0, CV.s)(tV, VV)
                })
              }), (0, lV.jsx)("td", {
                children: (0, gV.N)(null !== (pV = (0, YV.e)(tV, PV)) && void 0 !== pV ? pV : 0)
              })]
            })
          }
        })]
      })
    }

    function OV() {
      const {
        t: VV
      } = (0, jV.F)(), XV = (0, wV.useNavigatePreserveSearch)(), {
        userContext: PV,
        isUserContextUpdating: pV
      } = (0, ZV.d)(), {
        isCreating: sV,
        create: YV
      } = (0, nV.h)(), [OV, FV] = (0, tV.useState)(null), [KV, rV] = (0, tV.useState)(null), [WV, dV] = (0, tV.useState)(!1);
      (0, tV.useEffect)((() => {
        pV || (dV(!1), cV.e.getPublishedGamePreviews(PV, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((VV => {
          FV({
            ...VV,
            results: (0, IV.Z)(VV.results)
          })
        })).catch((VV => {
          console.error("Failed to get owned published games", VV), dV(!0)
        })), cV.e.getOwnedUnpublishedGames(PV).then((VV => {
          rV(VV)
        })).catch((VV => {
          console.error("Failed to get owned unpublished games", VV), dV(!0)
        })))
      }), [pV, PV]);
      const aV = null !== OV && null !== KV ? [...OV.results, ...KV] : [],
        iV = !WV && (null === OV || null === KV),
        zV = !iV && !WV && 0 === aV.length,
        uV = !pV && PV.playerHasRank("developer");
      return (0, lV.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, lV.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, lV.jsx)("h1", {
            className: "StudioPageTitle",
            children: VV("studio:myGames")
          }), (0, lV.jsxs)(kV.k, {
            onClick: YV,
            loading: sV,
            children: [(0, lV.jsx)(eV.e, {
              name: "plus"
            }), " ", VV("homePage:createCustomGame")]
          })]
        }), iV && (0, lV.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, lV.jsx)(TV.d, {})
        }), WV && (0, lV.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: VV("studio:failedToLoadGames")
        }), zV && (0, lV.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: VV("studio:noGamesYet")
        }), !iV && !WV && !zV && (0, lV.jsx)(LV.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: VV("general:game")
          }, {
            key: "status",
            header: VV("general:status")
          }, {
            key: "ccu",
            header: VV("studio:metricCcu")
          }, {
            key: "favourites",
            header: VV("general:favourites")
          }],
          rows: aV,
          getRowKey: VV => VV.schematicId,
          renderRow: PV => {
            const tV = function(VV) {
              return (0, CV.i)(VV.gamePublished, "takenDown" in VV && VV.takenDown)
            }(PV);
            return (0, lV.jsxs)("tr", {
              onClick: () => {
                var VV;
                VV = PV.schematicId, XV((0, CV.v)((0, SV.b)(VV)))
              },
              children: [(0, lV.jsx)("td", {
                children: (0, lV.jsx)(UV.f, {
                  thumbnail: (0, lV.jsx)(bV.d, {
                    game: PV
                  }),
                  name: PV.name
                })
              }), (0, lV.jsx)("td", {
                children: (0, lV.jsx)("span", {
                  className: fV()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === tV,
                    StudioGameListStatusChipTakenDown: "takenDown" === tV
                  }),
                  children: (0, CV.e)(VV, tV)
                })
              }), (0, lV.jsx)("td", {
                children: (0, gV.N)(PV.ccu)
              }), (0, lV.jsx)("td", {
                children: (0, gV.N)(PV.favourites)
              })]
            })
          }
        }), uV && (0, lV.jsx)(EV, {})]
      })
    }
  },
  6354: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      f: () => fV
    });
    var tV = PV(1826),
      pV = PV(1452);

    function fV(VV) {
      let {
        thumbnail: XV,
        name: PV
      } = VV;
      return (0, pV.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, pV.jsx)("div", {
          className: "StudioTableThumbnail",
          children: XV
        }), (0, pV.jsx)("span", {
          className: "StudioTableGameName",
          children: PV
        })]
      })
    }

    function IV(VV) {
      let {
        game: XV
      } = VV;
      return (0, pV.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, tV.p)(XV),
        alt: ""
      })
    }
  },
  6351: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(1452);

    function SV(VV) {
      let {
        columns: XV,
        rows: PV,
        getRowKey: pV,
        renderRow: SV,
        className: gV
      } = VV;
      return (0, IV.jsxs)("table", {
        className: fV()("Table", gV),
        children: [(0, IV.jsx)("thead", {
          children: (0, IV.jsx)("tr", {
            children: XV.map((VV => (0, IV.jsx)("th", {
              children: VV.header
            }, VV.key)))
          })
        }), (0, IV.jsx)("tbody", {
          children: PV.map(((VV, XV) => (0, IV.jsx)(tV.Fragment, {
            children: SV(VV, XV)
          }, pV(VV))))
        })]
      })
    }
  },
  6339: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);