export const id = 144;
export const ids = [144];
export const modules = {
  7903: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1853),
      jw = Uw(1951),
      pw = Uw(5190),
      ow = Uw(868),
      Lw = Uw(5130),
      Kw = Uw(6469),
      tw = Uw(1428);

    function ew(ww) {
      let {
        game: Pw
      } = ww;
      const Uw = (0, ow.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Fw = (0, Lw.h)(Pw, Uw),
        ew = (0, pw.h)(Fw),
        Qw = void 0 !== ew.blurhash;
      return (0, tw.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ew.isLoading && !Qw && (0, tw.jsx)(jw.d, {
          loaderType: "Secondary"
        }), !ew.failed && (null !== ew.src || Qw) && (0, tw.jsx)("div", {
          className: Dw()("SchematicImage", Kw.g, {
            SchematicImageFadeIn: ew.fadeIn && !Qw
          }),
          style: (0, Kw.f)(ew),
          children: (0, tw.jsx)(Kw.e, {
            image: ew
          })
        }), ew.failed && (0, tw.jsx)("div", {
          className: "SchematicImageError",
          children: (0, tw.jsx)(uw.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7890: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Hw
    });
    Uw(7895);
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(459),
      pw = Uw(1366),
      ow = Uw(448),
      Lw = Uw(1527),
      Kw = Uw(1455),
      tw = Uw(1998),
      ew = Uw(7903),
      Qw = Uw(1943),
      hw = Uw(7910),
      Ew = Uw(1951),
      Zw = Uw(2014),
      gw = Uw(3090),
      Ww = Uw(1853),
      nw = Uw(1359),
      sw = Uw(4524),
      aw = Uw(7915),
      Aw = Uw(2047),
      lw = Uw(1428);

    function dw() {
      const {
        t: ww
      } = (0, Lw.F)(), Pw = (0, Zw.useNavigatePreserveSearch)(), Uw = (0, sw.k)(), Dw = (0, Fw.useMemo)((() => [...nw.d].sort(((Pw, Fw) => {
        var Dw, uw;
        const jw = (null !== (Dw = (0, sw.c)(Fw, Uw)) && void 0 !== Dw ? Dw : 0) - (null !== (uw = (0, sw.c)(Pw, Uw)) && void 0 !== uw ? uw : 0);
        return 0 !== jw ? jw : (0, Aw.m)(Pw, ww).localeCompare((0, Aw.m)(Fw, ww))
      }))), [Uw, ww]);
      return (0, lw.jsxs)(lw.Fragment, {
        children: [(0, lw.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, lw.jsx)("h1", {
            className: "StudioPageTitle",
            children: ww("studio:firstPartyGames")
          })
        }), (0, lw.jsx)(hw.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ww("general:game")
          }, {
            key: "ccu",
            header: ww("studio:metricCcu")
          }],
          rows: Dw,
          getRowKey: ww => ww,
          renderRow: Fw => {
            var Dw;
            return (0, lw.jsxs)("tr", {
              onClick: () => {
                Pw((0, Aw.p)((0, pw.f)(Fw, !0)))
              },
              children: [(0, lw.jsx)("td", {
                children: (0, lw.jsx)(aw.d, {
                  thumbnail: (0, lw.jsx)(aw.b, {
                    game: Fw
                  }),
                  name: (0, Aw.m)(Fw, ww)
                })
              }), (0, lw.jsx)("td", {
                children: (0, ow.O)(null !== (Dw = (0, sw.c)(Fw, Uw)) && void 0 !== Dw ? Dw : 0)
              })]
            })
          }
        })]
      })
    }

    function Hw() {
      const {
        t: ww
      } = (0, Lw.F)(), Pw = (0, Zw.useNavigatePreserveSearch)(), {
        userContext: Uw,
        isUserContextUpdating: Dw
      } = (0, Kw.b)(), {
        isCreating: nw,
        create: sw
      } = (0, gw.h)(), [Hw, qw] = (0, Fw.useState)(null), [Mw, mw] = (0, Fw.useState)(null), [fw, Bw] = (0, Fw.useState)(!1);
      (0, Fw.useEffect)((() => {
        Dw || (Bw(!1), tw.e.getPublishedGamePreviews(Uw, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((ww => {
          qw({
            ...ww,
            results: (0, jw.kb)(ww.results)
          })
        })).catch((ww => {
          console.error("Failed to get owned published games", ww), Bw(!0)
        })), tw.e.getOwnedUnpublishedGames(Uw).then((ww => {
          mw(ww)
        })).catch((ww => {
          console.error("Failed to get owned unpublished games", ww), Bw(!0)
        })))
      }), [Dw, Uw]);
      const zw = null !== Hw && null !== Mw ? [...Hw.results, ...Mw] : [],
        Yw = !fw && (null === Hw || null === Mw),
        Sw = !Yw && !fw && 0 === zw.length,
        iw = !Dw && Uw.playerHasRank("developer");
      return (0, lw.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, lw.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, lw.jsx)("h1", {
            className: "StudioPageTitle",
            children: ww("studio:myGames")
          }), (0, lw.jsxs)(Qw.n, {
            onClick: sw,
            loading: nw,
            children: [(0, lw.jsx)(Ww.b, {
              name: "plus"
            }), " ", ww("homePage:createCustomGame")]
          })]
        }), Yw && (0, lw.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, lw.jsx)(Ew.d, {})
        }), fw && (0, lw.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ww("studio:failedToLoadGames")
        }), Sw && (0, lw.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ww("studio:noGamesYet")
        }), !Yw && !fw && !Sw && (0, lw.jsx)(hw.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ww("general:game")
          }, {
            key: "status",
            header: ww("general:status")
          }, {
            key: "ccu",
            header: ww("studio:metricCcu")
          }, {
            key: "favourites",
            header: ww("general:favourites")
          }],
          rows: zw,
          getRowKey: ww => ww.schematicId,
          renderRow: Uw => {
            const Fw = function(ww) {
              return (0, Aw.f)(ww.gamePublished, "takenDown" in ww && ww.takenDown)
            }(Uw);
            return (0, lw.jsxs)("tr", {
              onClick: () => {
                var ww;
                ww = Uw.schematicId, Pw((0, Aw.p)((0, pw.d)(ww)))
              },
              children: [(0, lw.jsx)("td", {
                children: (0, lw.jsx)(aw.d, {
                  thumbnail: (0, lw.jsx)(ew.e, {
                    game: Uw
                  }),
                  name: Uw.name
                })
              }), (0, lw.jsx)("td", {
                children: (0, lw.jsx)("span", {
                  className: uw()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === Fw,
                    StudioGameListStatusChipTakenDown: "takenDown" === Fw
                  }),
                  children: (0, Aw.e)(ww, Fw)
                })
              }), (0, lw.jsx)("td", {
                children: (0, ow.O)(Uw.ccu)
              }), (0, lw.jsx)("td", {
                children: (0, ow.O)(Uw.favourites)
              })]
            })
          }
        }), iw && (0, lw.jsx)(dw, {})]
      })
    }
  },
  7915: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      d: () => uw
    });
    var Fw = Uw(2047),
      Dw = Uw(1428);

    function uw(ww) {
      let {
        thumbnail: Pw,
        name: Uw
      } = ww;
      return (0, Dw.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Dw.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Pw
        }), (0, Dw.jsx)("span", {
          className: "StudioTableGameName",
          children: Uw
        })]
      })
    }

    function jw(ww) {
      let {
        game: Pw
      } = ww;
      return (0, Dw.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Fw.j)(Pw),
        alt: ""
      })
    }
  },
  7910: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1428);

    function pw(ww) {
      let {
        columns: Pw,
        rows: Uw,
        getRowKey: Dw,
        renderRow: pw,
        className: ow
      } = ww;
      return (0, jw.jsxs)("table", {
        className: uw()("Table", ow),
        children: [(0, jw.jsx)("thead", {
          children: (0, jw.jsx)("tr", {
            children: Pw.map((ww => (0, jw.jsx)("th", {
              children: ww.header
            }, ww.key)))
          })
        }), (0, jw.jsx)("tbody", {
          children: Uw.map(((ww, Pw) => (0, jw.jsx)(Fw.Fragment, {
            children: pw(ww, Pw)
          }, Dw(ww))))
        })]
      })
    }
  },
  7895: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);