export const id = 126;
export const ids = [126];
export const modules = {
  6705: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ks
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1676),
      Ys = xs(1787),
      Xs = xs(5402),
      rs = xs(803),
      Es = xs(4400),
      qs = xs(5422),
      Ns = xs(1518);

    function Ks(ss) {
      let {
        game: ds
      } = ss;
      const xs = (0, rs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        fs = (0, Es.e)(ds, xs),
        Ks = (0, Xs.d)(fs),
        ws = void 0 !== Ks.blurhash;
      return (0, Ns.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ks.isLoading && !ws && (0, Ns.jsx)(Ys.d, {
          loaderType: "Secondary"
        }), !Ks.failed && (null !== Ks.src || ws) && (0, Ns.jsx)("div", {
          className: Bs()("SchematicImage", qs.m, {
            SchematicImageFadeIn: Ks.fadeIn && !ws
          }),
          style: (0, qs.i)(Ks),
          children: (0, Ns.jsx)(qs.e, {
            image: Ks
          })
        }), Ks.failed && (0, Ns.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ns.jsx)(Gs.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8286: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => as
    });
    xs(6697);
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(447),
      Xs = xs(1294),
      rs = xs(439),
      Es = xs(1290),
      qs = xs(1418),
      Ns = xs(1831),
      Ks = xs(5446),
      ws = xs(1331),
      Ls = xs(6705),
      Vs = xs(4128),
      Fs = xs(1774),
      is = xs(5972),
      Os = xs(6708),
      ps = xs(1787),
      us = xs(1852),
      gs = xs(5963),
      es = xs(3982),
      Rs = xs(6710),
      Ss = xs(8170),
      bs = xs(1877),
      Ws = xs(1518);
    const cs = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      Hs = 25,
      vs = "scope",
      Us = "category",
      Ts = "customGames";
    const ys = 7,
      Zs = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function Cs(ss) {
      let {
        position: ds
      } = ss;
      const xs = Ss.d[ds];
      return (0, Ws.jsxs)("td", {
        className: Gs()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== xs,
          [`StudioLeaderboardTopPosition${ds}`]: void 0 !== xs
        }),
        children: [void 0 !== xs && (0, Ws.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: xs,
          alt: ""
        }), ds]
      })
    }

    function As(ss) {
      let {
        discoverability: ds
      } = ss;
      const {
        playsPerDay: xs,
        avgPlaytimeMinutes: Bs,
        retention: Gs
      } = null === ds ? Zs : (0, Ks.n)(ds);
      return (0, Ws.jsxs)(fs.Fragment, {
        children: [(0, Ws.jsx)("td", {
          children: null !== xs ? (0, Ks.e)(xs) : "-"
        }), (0, Ws.jsx)("td", {
          children: null !== Bs ? (0, Ks.h)(Bs) : "-"
        }), (0, Ws.jsx)("td", {
          children: null !== Gs ? (0, Ks.j)(Gs) : "-"
        })]
      })
    }

    function zs(ss) {
      let {
        discoverability: ds
      } = ss;
      return (0, Ws.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === ds || void 0 === ds ? void 0 : ds.engagementScore) ? (0, rs.M)(Math.round(ds.engagementScore)) : "-"
      })
    }

    function as() {
      var ss, ds;
      const {
        t: xs
      } = (0, qs.I)(), Bs = (0, us.useNavigatePreserveSearch)(), {
        userContext: Gs,
        isUserContextUpdating: Ss
      } = (0, ws.d)(), Zs = (0, es.q)(), [as, ls] = (0, gs.m)(), os = (ms = as.get(vs), cs.some((ss => ss.scope === ms)) ? ms : Ts);
      var ms;
      const Is = function(ss) {
          return Ys.hb.includes(ss) ? ss : null
        }(as.get(Us)),
        Qs = (0, gs.d)(as.get(gs.c)),
        [ks, Ps] = (0, fs.useState)(null),
        [ns, Ms] = (0, fs.useState)(!1);

      function ts(ss) {
        ls((ds => {
          (0, gs.f)(ds, vs, ss.scope === Ts ? null : ss.scope), (0, gs.f)(ds, Us, ss.category), (0, gs.j)(ds, ss.page)
        }))
      }
      const hs = !Ss && Gs.playerHasRank("developer"),
        Ds = hs && "allGames" === os,
        sj = hs && "dormantGames" === os;
      (0, fs.useEffect)((() => {
        if (Ss) return;
        let ss = !1;
        return Ps(null), Ms(!1), Ns.b.getPublishedGamePreviews(Gs, {
          searchQuery: null,
          pageNumber: Qs,
          pageSize: Hs,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Is ? [Is] : [],
          upAndComing: !1,
          dormantGames: sj,
          sortByEngagementScore: !0,
          firstPartyGameNames: Ds ? Es.c : void 0,
          includeOwners: !0
        }).then((ds => {
          ss || Ps(ds)
        })).catch((ds => {
          console.error("Failed to load the studio leaderboard", ds), ss || Ms(!0)
        })), () => {
          ss = !0
        }
      }), [Ss, Ds, sj, Is, Qs, Gs]);
      const jj = null !== (ss = null === ks || void 0 === ks ? void 0 : ks.results) && void 0 !== ss ? ss : null,
        dj = function(ss, ds, xs) {
          const [Bs, Gs] = (0, fs.useState)({}), Ys = xs ? (null !== ss && void 0 !== ss ? ss : []).flatMap((ss => "firstPartyGame" === ss.type ? [(0, Xs.g)(ss.gameNameWithVariation, !0)] : [])).join(",") : "", rs = (0, fs.useMemo)((() => "" === Ys ? [] : Ys.split(",")), [Ys]);
          return (0, fs.useEffect)((() => {
            if (0 === rs.length) return void Gs({});
            let ss = !1;
            return Ns.b.getGamesByAnalyticsIds(ds, rs).then((ds => {
              ss || Gs(ds)
            })).catch((ss => {
              console.error("Failed to load first party discoverability for the studio leaderboard", ss)
            })), () => {
              ss = !0
            }
          }), [rs, ds]), Bs
        }(jj, Gs, hs),
        xj = null !== jj ? function(ss, ds, xs, fs, Bs) {
          return ss.map(((ss, Gs) => {
            var Ys;
            const rs = fs + Gs + 1;
            if ("customGame" === ss.type) {
              const ds = ss.preview;
              return {
                key: ds.schematicId,
                position: rs,
                thumbnail: (0, Ws.jsx)(Ls.b, {
                  game: ds
                }),
                name: ds.name,
                owner: ss.owner,
                category: ds.gameCategory,
                ccu: ds.ccu,
                favourites: ds.favourites,
                discoverability: (0, Ks.r)(ds) ? ds : null,
                url: (0, bs.p)((0, Xs.d)(ds.schematicId))
              }
            }
            const Es = ss.gameNameWithVariation,
              qs = (0, Xs.g)(Es, !0);
            return {
              key: Es,
              position: rs,
              thumbnail: (0, Ws.jsx)(Rs.e, {
                game: Es
              }),
              name: (0, bs.o)(Es, Bs),
              owner: null,
              category: (0, bs.h)(Es),
              ccu: (0, es.e)(Es, ds),
              favourites: null,
              discoverability: null !== (Ys = xs[qs]) && void 0 !== Ys ? Ys : null,
              url: (0, bs.p)(qs)
            }
          }))
        }(jj, Zs, dj, (Qs - 1) * Hs, xs) : [],
        fj = !ns && null === ks,
        Jj = !fj && !ns && 0 === xj.length,
        Bj = null !== (ds = null === ks || void 0 === ks ? void 0 : ks.totalPages) && void 0 !== ds ? ds : 1;
      return (0, Ws.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Ws.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Ws.jsx)("h1", {
            className: "StudioPageTitle",
            children: xs("studio:leaderboard")
          })
        }), (0, Ws.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!sj && (0, Ws.jsx)("div", {
            children: xs("studio:leaderboardBanner")
          }), sj && (0, Ws.jsx)("div", {
            children: xs("studio:leaderboardDormantBanner")
          }), (0, Ws.jsx)("div", {
            children: xs("studio:leaderboardMetricsBanner", {
              days: ys
            })
          })]
        }), hs && (0, Ws.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: cs.map((ss => (0, Ws.jsx)(Fs.Z, {
            active: os === ss.scope,
            onClick: () => {
              ts({
                scope: ss.scope,
                category: Is,
                page: 1
              })
            },
            children: xs(ss.title)
          }, ss.scope)))
        }), (0, Ws.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Ws.jsx)(Fs.Z, {
            active: null === Is,
            onClick: () => {
              ts({
                scope: os,
                category: null,
                page: 1
              })
            },
            children: xs("studio:leaderboardAllCategories")
          }), Ys.hb.map((ss => (0, Ws.jsx)(Fs.Z, {
            active: Is === ss,
            onClick: () => {
              ts({
                scope: os,
                category: ss,
                page: 1
              })
            },
            children: (0, Ys.wb)(ss)
          }, ss)))]
        }), fj && (0, Ws.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Ws.jsx)(ps.d, {})
        }), ns && (0, Ws.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: xs("studio:failedToLoadLeaderboard")
        }), Jj && (0, Ws.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: xs("studio:leaderboardEmpty")
        }), !fj && !ns && !Jj && (0, Ws.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Ws.jsx)(Os.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: xs("general:game")
            }, {
              key: "owner",
              header: xs("general:owner")
            }, ...null === Is ? [{
              key: "category",
              header: xs("general:category")
            }] : [], ...hs ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: xs("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: xs("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: xs("studio:leaderboardSessionsPerPlayer")
            }, ...sj ? [] : [{
              key: "ccu",
              header: xs("studio:metricCcu")
            }], {
              key: "favourites",
              header: xs("general:favourites")
            }],
            rows: xj,
            getRowKey: ss => ss.key,
            renderRow: ss => (0, Ws.jsxs)("tr", {
              onClick: () => {
                Bs(ss.url)
              },
              children: [(0, Ws.jsx)(Cs, {
                position: ss.position
              }), (0, Ws.jsx)("td", {
                children: (0, Ws.jsx)(Rs.f, {
                  thumbnail: ss.thumbnail,
                  name: ss.name
                })
              }), (0, Ws.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === ss.owner && "-", null !== ss.owner && (0, Ws.jsx)(Vs.f, {
                  playerSocialPreview: ss.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === Is && (0, Ws.jsx)("td", {
                children: (0, Ys.wb)(ss.category)
              }), hs && (0, Ws.jsx)(zs, {
                discoverability: ss.discoverability
              }), (0, Ws.jsx)(As, {
                discoverability: ss.discoverability
              }), !sj && (0, Ws.jsx)("td", {
                children: null !== ss.ccu ? (0, rs.M)(ss.ccu) : "-"
              }), (0, Ws.jsx)("td", {
                children: null !== ss.favourites ? (0, rs.M)(ss.favourites) : "-"
              })]
            })
          })
        }), !ns && (0, Ws.jsx)(is.d, {
          className: "AnimFadeIn",
          page: Qs,
          totalPages: Bj,
          onSetPage: ss => {
            ts({
              scope: os,
              category: Is,
              page: ss
            })
          }
        })]
      })
    }
  },
  6710: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      f: () => Gs
    });
    var fs = xs(1877),
      Bs = xs(1518);

    function Gs(ss) {
      let {
        thumbnail: ds,
        name: xs
      } = ss;
      return (0, Bs.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Bs.jsx)("div", {
          className: "StudioTableThumbnail",
          children: ds
        }), (0, Bs.jsx)("span", {
          className: "StudioTableGameName",
          children: xs
        })]
      })
    }

    function Ys(ss) {
      let {
        game: ds
      } = ss;
      return (0, Bs.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, fs.m)(ds),
        alt: ""
      })
    }
  },
  8170: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    const fs = {
      1: xs(8178),
      2: xs(8181),
      3: xs(8186)
    }
  },
  6708: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        columns: ds,
        rows: xs,
        getRowKey: Bs,
        renderRow: Xs,
        className: rs
      } = ss;
      return (0, Ys.jsxs)("table", {
        className: Gs()("Table", rs),
        children: [(0, Ys.jsx)("thead", {
          children: (0, Ys.jsx)("tr", {
            children: ds.map((ss => (0, Ys.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Ys.jsx)("tbody", {
          children: xs.map(((ss, ds) => (0, Ys.jsx)(fs.Fragment, {
            children: Xs(ss, ds)
          }, Bs(ss))))
        })]
      })
    }
  },
  6697: () => {},
  8178: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8181: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8186: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);