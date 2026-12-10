export const id = 133;
export const ids = [133];
export const modules = {
  7106: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1644),
      Zr = or(1743),
      dr = or(4717),
      Rr = or(773),
      gr = or(4683),
      Xr = or(5864),
      nr = or(1425);

    function Sr(rr) {
      let {
        game: Wr
      } = rr;
      const or = (0, Rr.is99NightsCrazyGamesBundle)() ? "large" : "small",
        mr = (0, gr.g)(Wr, or),
        Sr = (0, dr.f)(mr),
        Er = void 0 !== Sr.blurhash;
      return (0, nr.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Sr.isLoading && !Er && (0, nr.jsx)(Zr.d, {
          loaderType: "Secondary"
        }), !Sr.failed && (null !== Sr.src || Er) && (0, nr.jsx)("div", {
          className: xr()("SchematicImage", Xr.h, {
            SchematicImageFadeIn: Sr.fadeIn && !Er
          }),
          style: (0, Xr.d)(Sr),
          children: (0, nr.jsx)(Xr.b, {
            image: Sr
          })
        }), Sr.failed && (0, nr.jsx)("div", {
          className: "SchematicImageError",
          children: (0, nr.jsx)(Vr.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7090: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => ar
    });
    or(7099);
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(412),
      dr = or(1224),
      Rr = or(400),
      gr = or(1329),
      Xr = or(1267),
      nr = or(1793),
      Sr = or(7106),
      Er = or(1733),
      Br = or(7112),
      Nr = or(1743),
      Ur = or(1806),
      zr = or(2707),
      Dr = or(1644),
      pr = or(1222),
      Kr = or(4145),
      Lr = or(7117),
      lr = or(1839),
      Qr = or(1425);

    function Fr() {
      const {
        t: rr
      } = (0, gr.v)(), Wr = (0, Ur.useNavigatePreserveSearch)(), or = (0, Kr.o)(), xr = (0, mr.useMemo)((() => [...pr.d].sort(((Wr, mr) => {
        var xr, Vr;
        const Zr = (null !== (xr = (0, Kr.d)(mr, or)) && void 0 !== xr ? xr : 0) - (null !== (Vr = (0, Kr.d)(Wr, or)) && void 0 !== Vr ? Vr : 0);
        return 0 !== Zr ? Zr : (0, lr.m)(Wr, rr).localeCompare((0, lr.m)(mr, rr))
      }))), [or, rr]);
      return (0, Qr.jsxs)(Qr.Fragment, {
        children: [(0, Qr.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Qr.jsx)("h1", {
            className: "StudioPageTitle",
            children: rr("studio:firstPartyGames")
          })
        }), (0, Qr.jsx)(Br.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: rr("general:game")
          }, {
            key: "ccu",
            header: rr("studio:metricCcu")
          }],
          rows: xr,
          getRowKey: rr => rr,
          renderRow: mr => {
            var xr;
            return (0, Qr.jsxs)("tr", {
              onClick: () => {
                Wr((0, lr.p)((0, dr.f)(mr, !0)))
              },
              children: [(0, Qr.jsx)("td", {
                children: (0, Qr.jsx)(Lr.f, {
                  thumbnail: (0, Qr.jsx)(Lr.d, {
                    game: mr
                  }),
                  name: (0, lr.m)(mr, rr)
                })
              }), (0, Qr.jsx)("td", {
                children: (0, Rr.D)(null !== (xr = (0, Kr.d)(mr, or)) && void 0 !== xr ? xr : 0)
              })]
            })
          }
        })]
      })
    }

    function ar() {
      const {
        t: rr
      } = (0, gr.v)(), Wr = (0, Ur.useNavigatePreserveSearch)(), {
        userContext: or,
        isUserContextUpdating: xr
      } = (0, Xr.d)(), {
        isCreating: pr,
        create: Kr
      } = (0, zr.i)(), [ar, Cr] = (0, mr.useState)(null), [Ar, fr] = (0, mr.useState)(null), [wr, Or] = (0, mr.useState)(!1);
      (0, mr.useEffect)((() => {
        xr || (Or(!1), nr.e.getPublishedGamePreviews(or, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((rr => {
          Cr({
            ...rr,
            results: (0, Zr.W)(rr.results)
          })
        })).catch((rr => {
          console.error("Failed to get owned published games", rr), Or(!0)
        })), nr.e.getOwnedUnpublishedGames(or).then((rr => {
          fr(rr)
        })).catch((rr => {
          console.error("Failed to get owned unpublished games", rr), Or(!0)
        })))
      }), [xr, or]);
      const kr = null !== ar && null !== Ar ? [...ar.results, ...Ar] : [],
        hr = !wr && (null === ar || null === Ar),
        cr = !hr && !wr && 0 === kr.length,
        br = !xr && or.playerHasRank("developer");
      return (0, Qr.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, Qr.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Qr.jsx)("h1", {
            className: "StudioPageTitle",
            children: rr("studio:myGames")
          }), (0, Qr.jsxs)(Er.n, {
            onClick: Kr,
            loading: pr,
            children: [(0, Qr.jsx)(Dr.e, {
              name: "plus"
            }), " ", rr("homePage:createCustomGame")]
          })]
        }), hr && (0, Qr.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Qr.jsx)(Nr.d, {})
        }), wr && (0, Qr.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: rr("studio:failedToLoadGames")
        }), cr && (0, Qr.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: rr("studio:noGamesYet")
        }), !hr && !wr && !cr && (0, Qr.jsx)(Br.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: rr("general:game")
          }, {
            key: "status",
            header: rr("general:status")
          }, {
            key: "ccu",
            header: rr("studio:metricCcu")
          }, {
            key: "favourites",
            header: rr("general:favourites")
          }],
          rows: kr,
          getRowKey: rr => rr.schematicId,
          renderRow: or => {
            const mr = function(rr) {
              return (0, lr.d)(rr.gamePublished, "takenDown" in rr && rr.takenDown)
            }(or);
            return (0, Qr.jsxs)("tr", {
              onClick: () => {
                var rr;
                rr = or.schematicId, Wr((0, lr.p)((0, dr.d)(rr)))
              },
              children: [(0, Qr.jsx)("td", {
                children: (0, Qr.jsx)(Lr.f, {
                  thumbnail: (0, Qr.jsx)(Sr.e, {
                    game: or
                  }),
                  name: or.name
                })
              }), (0, Qr.jsx)("td", {
                children: (0, Qr.jsx)("span", {
                  className: Vr()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === mr,
                    StudioGameListStatusChipTakenDown: "takenDown" === mr
                  }),
                  children: (0, lr.c)(rr, mr)
                })
              }), (0, Qr.jsx)("td", {
                children: (0, Rr.D)(or.ccu)
              }), (0, Qr.jsx)("td", {
                children: (0, Rr.D)(or.favourites)
              })]
            })
          }
        }), br && (0, Qr.jsx)(Fr, {})]
      })
    }
  },
  7117: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      f: () => Vr
    });
    var mr = or(1839),
      xr = or(1425);

    function Vr(rr) {
      let {
        thumbnail: Wr,
        name: or
      } = rr;
      return (0, xr.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, xr.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Wr
        }), (0, xr.jsx)("span", {
          className: "StudioTableGameName",
          children: or
        })]
      })
    }

    function Zr(rr) {
      let {
        game: Wr
      } = rr;
      return (0, xr.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, mr.l)(Wr),
        alt: ""
      })
    }
  },
  7112: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(1425);

    function dr(rr) {
      let {
        columns: Wr,
        rows: or,
        getRowKey: xr,
        renderRow: dr,
        className: Rr
      } = rr;
      return (0, Zr.jsxs)("table", {
        className: Vr()("Table", Rr),
        children: [(0, Zr.jsx)("thead", {
          children: (0, Zr.jsx)("tr", {
            children: Wr.map((rr => (0, Zr.jsx)("th", {
              children: rr.header
            }, rr.key)))
          })
        }), (0, Zr.jsx)("tbody", {
          children: or.map(((rr, Wr) => (0, Zr.jsx)(mr.Fragment, {
            children: dr(rr, Wr)
          }, xr(rr))))
        })]
      })
    }
  },
  7099: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);