export const id = 134;
export const ids = [134];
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
  8746: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => er
    });
    or(7099);
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(412),
      dr = or(1224),
      Rr = or(400),
      gr = or(1222),
      Xr = or(1329),
      nr = or(1793),
      Sr = or(5890),
      Er = or(1267),
      Br = or(7106),
      Nr = or(4494),
      Ur = or(1733),
      zr = or(6309),
      Dr = or(7112),
      pr = or(1743),
      Kr = or(1806),
      Lr = or(6303),
      lr = or(4145),
      Qr = or(7117),
      Fr = or(8621),
      ar = or(1839),
      Cr = or(1425);
    const Ar = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      fr = 25,
      wr = "scope",
      Or = "category",
      kr = "customGames";
    const hr = 7,
      cr = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function br(rr) {
      let {
        position: Wr
      } = rr;
      const or = Fr.e[Wr];
      return (0, Cr.jsxs)("td", {
        className: Vr()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== or,
          [`StudioLeaderboardTopPosition${Wr}`]: void 0 !== or
        }),
        children: [void 0 !== or && (0, Cr.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: or,
          alt: ""
        }), Wr]
      })
    }

    function Gr(rr) {
      let {
        discoverability: Wr
      } = rr;
      const {
        playsPerDay: or,
        avgPlaytimeMinutes: xr,
        retention: Vr
      } = null === Wr ? cr : (0, Sr.l)(Wr);
      return (0, Cr.jsxs)(mr.Fragment, {
        children: [(0, Cr.jsx)("td", {
          children: null !== or ? (0, Sr.d)(or) : "-"
        }), (0, Cr.jsx)("td", {
          children: null !== xr ? (0, Sr.g)(xr) : "-"
        }), (0, Cr.jsx)("td", {
          children: null !== Vr ? (0, Sr.i)(Vr) : "-"
        })]
      })
    }

    function tr(rr) {
      let {
        discoverability: Wr
      } = rr;
      return (0, Cr.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === Wr || void 0 === Wr ? void 0 : Wr.engagementScore) ? (0, Rr.D)(Math.round(Wr.engagementScore)) : "-"
      })
    }

    function er() {
      var rr, Wr;
      const {
        t: or
      } = (0, Xr.v)(), xr = (0, Kr.useNavigatePreserveSearch)(), {
        userContext: Vr,
        isUserContextUpdating: Fr
      } = (0, Er.d)(), cr = (0, lr.o)(), [er, Ir] = (0, Lr.r)(), vr = (Mr = er.get(wr), Ar.some((rr => rr.scope === Mr)) ? Mr : kr);
      var Mr;
      const Jr = function(rr) {
          return Zr.O.includes(rr) ? rr : null
        }(er.get(Or)),
        qr = (0, Lr.g)(er.get(Lr.e)),
        [Hr, ur] = (0, mr.useState)(null),
        [Tr, Yr] = (0, mr.useState)(!1);

      function sr(rr) {
        Ir((Wr => {
          (0, Lr.k)(Wr, wr, rr.scope === kr ? null : rr.scope), (0, Lr.k)(Wr, Or, rr.category), (0, Lr.o)(Wr, rr.page)
        }))
      }
      const yr = !Fr && Vr.playerHasRank("developer"),
        ir = yr && "allGames" === vr,
        Pr = yr && "dormantGames" === vr;
      (0, mr.useEffect)((() => {
        if (Fr) return;
        let rr = !1;
        return ur(null), Yr(!1), nr.e.getPublishedGamePreviews(Vr, {
          searchQuery: null,
          pageNumber: qr,
          pageSize: fr,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Jr ? [Jr] : [],
          upAndComing: !1,
          dormantGames: Pr,
          sortByEngagementScore: !0,
          firstPartyGameNames: ir ? gr.d : void 0,
          includeOwners: !0
        }).then((Wr => {
          rr || ur(Wr)
        })).catch((Wr => {
          console.error("Failed to load the studio leaderboard", Wr), rr || Yr(!0)
        })), () => {
          rr = !0
        }
      }), [Fr, ir, Pr, Jr, qr, Vr]);
      const jr = null !== (rr = null === Hr || void 0 === Hr ? void 0 : Hr.results) && void 0 !== rr ? rr : null,
        rW = function(rr, Wr, or) {
          const [xr, Vr] = (0, mr.useState)({}), Zr = or ? (null !== rr && void 0 !== rr ? rr : []).flatMap((rr => "firstPartyGame" === rr.type ? [(0, dr.f)(rr.gameNameWithVariation, !0)] : [])).join(",") : "", Rr = (0, mr.useMemo)((() => "" === Zr ? [] : Zr.split(",")), [Zr]);
          return (0, mr.useEffect)((() => {
            if (0 === Rr.length) return void Vr({});
            let rr = !1;
            return nr.e.getGamesByAnalyticsIds(Wr, Rr).then((Wr => {
              rr || Vr(Wr)
            })).catch((rr => {
              console.error("Failed to load first party discoverability for the studio leaderboard", rr)
            })), () => {
              rr = !0
            }
          }), [Rr, Wr]), xr
        }(jr, Vr, yr),
        WW = null !== jr ? function(rr, Wr, or, mr, xr) {
          return rr.map(((rr, Vr) => {
            var Zr;
            const Rr = mr + Vr + 1;
            if ("customGame" === rr.type) {
              const Wr = rr.preview;
              return {
                key: Wr.schematicId,
                position: Rr,
                thumbnail: (0, Cr.jsx)(Br.e, {
                  game: Wr
                }),
                name: Wr.name,
                owner: rr.owner,
                category: Wr.gameCategory,
                ccu: Wr.ccu,
                favourites: Wr.favourites,
                discoverability: (0, Sr.p)(Wr) ? Wr : null,
                url: (0, ar.p)((0, dr.d)(Wr.schematicId))
              }
            }
            const gr = rr.gameNameWithVariation,
              Xr = (0, dr.f)(gr, !0);
            return {
              key: gr,
              position: Rr,
              thumbnail: (0, Cr.jsx)(Qr.d, {
                game: gr
              }),
              name: (0, ar.m)(gr, xr),
              owner: null,
              category: (0, ar.h)(gr),
              ccu: (0, lr.d)(gr, Wr),
              favourites: null,
              discoverability: null !== (Zr = or[Xr]) && void 0 !== Zr ? Zr : null,
              url: (0, ar.p)(Xr)
            }
          }))
        }(jr, cr, rW, (qr - 1) * fr, or) : [],
        oW = !Tr && null === Hr,
        mW = !oW && !Tr && 0 === WW.length,
        xW = null !== (Wr = null === Hr || void 0 === Hr ? void 0 : Hr.totalPages) && void 0 !== Wr ? Wr : 1;
      return (0, Cr.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Cr.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Cr.jsx)("h1", {
            className: "StudioPageTitle",
            children: or("studio:leaderboard")
          })
        }), (0, Cr.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!Pr && (0, Cr.jsx)("div", {
            children: or("studio:leaderboardBanner")
          }), Pr && (0, Cr.jsx)("div", {
            children: or("studio:leaderboardDormantBanner")
          }), (0, Cr.jsx)("div", {
            children: or("studio:leaderboardMetricsBanner", {
              days: hr
            })
          })]
        }), yr && (0, Cr.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: Ar.map((rr => (0, Cr.jsx)(Ur.cb, {
            active: vr === rr.scope,
            onClick: () => {
              sr({
                scope: rr.scope,
                category: Jr,
                page: 1
              })
            },
            children: or(rr.title)
          }, rr.scope)))
        }), (0, Cr.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Cr.jsx)(Ur.cb, {
            active: null === Jr,
            onClick: () => {
              sr({
                scope: vr,
                category: null,
                page: 1
              })
            },
            children: or("studio:leaderboardAllCategories")
          }), Zr.O.map((rr => (0, Cr.jsx)(Ur.cb, {
            active: Jr === rr,
            onClick: () => {
              sr({
                scope: vr,
                category: rr,
                page: 1
              })
            },
            children: (0, Zr.Z)(rr)
          }, rr)))]
        }), oW && (0, Cr.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Cr.jsx)(pr.d, {})
        }), Tr && (0, Cr.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: or("studio:failedToLoadLeaderboard")
        }), mW && (0, Cr.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: or("studio:leaderboardEmpty")
        }), !oW && !Tr && !mW && (0, Cr.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Cr.jsx)(Dr.e, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: or("general:game")
            }, {
              key: "owner",
              header: or("general:owner")
            }, ...null === Jr ? [{
              key: "category",
              header: or("general:category")
            }] : [], ...yr ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: or("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: or("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: or("studio:leaderboardSessionsPerPlayer")
            }, ...Pr ? [] : [{
              key: "ccu",
              header: or("studio:metricCcu")
            }], {
              key: "favourites",
              header: or("general:favourites")
            }],
            rows: WW,
            getRowKey: rr => rr.key,
            renderRow: rr => (0, Cr.jsxs)("tr", {
              onClick: () => {
                xr(rr.url)
              },
              children: [(0, Cr.jsx)(br, {
                position: rr.position
              }), (0, Cr.jsx)("td", {
                children: (0, Cr.jsx)(Qr.f, {
                  thumbnail: rr.thumbnail,
                  name: rr.name
                })
              }), (0, Cr.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === rr.owner && "-", null !== rr.owner && (0, Cr.jsx)(Nr.e, {
                  playerSocialPreview: rr.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === Jr && (0, Cr.jsx)("td", {
                children: (0, Zr.Z)(rr.category)
              }), yr && (0, Cr.jsx)(tr, {
                discoverability: rr.discoverability
              }), (0, Cr.jsx)(Gr, {
                discoverability: rr.discoverability
              }), !Pr && (0, Cr.jsx)("td", {
                children: null !== rr.ccu ? (0, Rr.D)(rr.ccu) : "-"
              }), (0, Cr.jsx)("td", {
                children: null !== rr.favourites ? (0, Rr.D)(rr.favourites) : "-"
              })]
            })
          })
        }), !Tr && (0, Cr.jsx)(zr.e, {
          className: "AnimFadeIn",
          page: qr,
          totalPages: xW,
          onSetPage: rr => {
            sr({
              scope: vr,
              category: Jr,
              page: rr
            })
          }
        })]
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
  8621: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    const mr = {
      1: or(8630),
      2: or(8636),
      3: or(8638)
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
  7099: () => {},
  8630: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8636: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8638: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);