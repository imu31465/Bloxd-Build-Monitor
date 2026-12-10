export const id = 130;
export const ids = [130];
export const modules = {
  7185: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ps
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1656),
      Es = Gs(1749),
      Ks = Gs(4630),
      bs = Gs(763),
      os = Gs(4592),
      Zs = Gs(5881),
      Us = Gs(1481);

    function Ps(ss) {
      let {
        game: ws
      } = ss;
      const Gs = (0, bs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        us = (0, os.f)(ws, Gs),
        Ps = (0, Ks.h)(us),
        xs = void 0 !== Ps.blurhash;
      return (0, Us.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ps.isLoading && !xs && (0, Us.jsx)(Es.d, {
          loaderType: "Secondary"
        }), !Ps.failed && (null !== Ps.src || xs) && (0, Us.jsx)("div", {
          className: ns()("SchematicImage", Zs.g, {
            SchematicImageFadeIn: Ps.fadeIn && !xs
          }),
          style: (0, Zs.e)(Ps),
          children: (0, Us.jsx)(Zs.d, {
            image: Ps
          })
        }), Ps.failed && (0, Us.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Us.jsx)(cs.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8771: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => Ws
    });
    Gs(7178);
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(405),
      Ks = Gs(1277),
      bs = Gs(394),
      os = Gs(1275),
      Zs = Gs(1389),
      Us = Gs(1798),
      Ps = Gs(5898),
      xs = Gs(1311),
      qs = Gs(7185),
      ks = Gs(4439),
      Qs = Gs(1733),
      Ms = Gs(6389),
      ls = Gs(7190),
      Cs = Gs(1749),
      ms = Gs(1817),
      gs = Gs(6382),
      rs = Gs(4115),
      Ds = Gs(7194),
      ys = Gs(8648),
      Fs = Gs(1840),
      zs = Gs(1481);
    const Os = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      Is = 25,
      es = "scope",
      Bs = "category",
      Hs = "customGames";
    const Ts = 7,
      hs = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function Ss(ss) {
      let {
        position: ws
      } = ss;
      const Gs = ys.b[ws];
      return (0, zs.jsxs)("td", {
        className: cs()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== Gs,
          [`StudioLeaderboardTopPosition${ws}`]: void 0 !== Gs
        }),
        children: [void 0 !== Gs && (0, zs.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: Gs,
          alt: ""
        }), ws]
      })
    }

    function ts(ss) {
      let {
        discoverability: ws
      } = ss;
      const {
        playsPerDay: Gs,
        avgPlaytimeMinutes: ns,
        retention: cs
      } = null === ws ? hs : (0, Ps.k)(ws);
      return (0, zs.jsxs)(us.Fragment, {
        children: [(0, zs.jsx)("td", {
          children: null !== Gs ? (0, Ps.d)(Gs) : "-"
        }), (0, zs.jsx)("td", {
          children: null !== ns ? (0, Ps.g)(ns) : "-"
        }), (0, zs.jsx)("td", {
          children: null !== cs ? (0, Ps.j)(cs) : "-"
        })]
      })
    }

    function Rs(ss) {
      let {
        discoverability: ws
      } = ss;
      return (0, zs.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === ws || void 0 === ws ? void 0 : ws.engagementScore) ? (0, bs.I)(Math.round(ws.engagementScore)) : "-"
      })
    }

    function Ws() {
      var ss, ws;
      const {
        t: Gs
      } = (0, Zs.B)(), ns = (0, ms.useNavigatePreserveSearch)(), {
        userContext: cs,
        isUserContextUpdating: ys
      } = (0, xs.d)(), hs = (0, rs.o)(), [Ws, Vs] = (0, gs.m)(), Ls = (ps = Ws.get(es), Os.some((ss => ss.scope === ps)) ? ps : Hs);
      var ps;
      const vs = function(ss) {
          return Es.$.includes(ss) ? ss : null
        }(Ws.get(Bs)),
        Ys = (0, gs.g)(Ws.get(gs.c)),
        [as, fs] = (0, us.useState)(null),
        [Ns, Xs] = (0, us.useState)(!1);

      function As(ss) {
        Vs((ws => {
          (0, gs.h)(ws, es, ss.scope === Hs ? null : ss.scope), (0, gs.h)(ws, Bs, ss.category), (0, gs.i)(ws, ss.page)
        }))
      }
      const ds = !ys && cs.playerHasRank("developer"),
        is = ds && "allGames" === Ls,
        sw = ds && "dormantGames" === Ls;
      (0, us.useEffect)((() => {
        if (ys) return;
        let ss = !1;
        return fs(null), Xs(!1), Us.e.getPublishedGamePreviews(cs, {
          searchQuery: null,
          pageNumber: Ys,
          pageSize: Is,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== vs ? [vs] : [],
          upAndComing: !1,
          dormantGames: sw,
          sortByEngagementScore: !0,
          firstPartyGameNames: is ? os.e : void 0,
          includeOwners: !0
        }).then((ws => {
          ss || fs(ws)
        })).catch((ws => {
          console.error("Failed to load the studio leaderboard", ws), ss || Xs(!0)
        })), () => {
          ss = !0
        }
      }), [ys, is, sw, vs, Ys, cs]);
      const ww = null !== (ss = null === as || void 0 === as ? void 0 : as.results) && void 0 !== ss ? ss : null,
        Gw = function(ss, ws, Gs) {
          const [ns, cs] = (0, us.useState)({}), Es = Gs ? (null !== ss && void 0 !== ss ? ss : []).flatMap((ss => "firstPartyGame" === ss.type ? [(0, Ks.g)(ss.gameNameWithVariation, !0)] : [])).join(",") : "", bs = (0, us.useMemo)((() => "" === Es ? [] : Es.split(",")), [Es]);
          return (0, us.useEffect)((() => {
            if (0 === bs.length) return void cs({});
            let ss = !1;
            return Us.e.getGamesByAnalyticsIds(ws, bs).then((ws => {
              ss || cs(ws)
            })).catch((ss => {
              console.error("Failed to load first party discoverability for the studio leaderboard", ss)
            })), () => {
              ss = !0
            }
          }), [bs, ws]), ns
        }(ww, cs, ds),
        uw = null !== ww ? function(ss, ws, Gs, us, ns) {
          return ss.map(((ss, cs) => {
            var Es;
            const bs = us + cs + 1;
            if ("customGame" === ss.type) {
              const ws = ss.preview;
              return {
                key: ws.schematicId,
                position: bs,
                thumbnail: (0, zs.jsx)(qs.c, {
                  game: ws
                }),
                name: ws.name,
                owner: ss.owner,
                category: ws.gameCategory,
                ccu: ws.ccu,
                favourites: ws.favourites,
                discoverability: (0, Ps.n)(ws) ? ws : null,
                url: (0, Fs.r)((0, Ks.e)(ws.schematicId))
              }
            }
            const os = ss.gameNameWithVariation,
              Zs = (0, Ks.g)(os, !0);
            return {
              key: os,
              position: bs,
              thumbnail: (0, zs.jsx)(Ds.c, {
                game: os
              }),
              name: (0, Fs.o)(os, ns),
              owner: null,
              category: (0, Fs.k)(os),
              ccu: (0, rs.d)(os, ws),
              favourites: null,
              discoverability: null !== (Es = Gs[Zs]) && void 0 !== Es ? Es : null,
              url: (0, Fs.r)(Zs)
            }
          }))
        }(ww, hs, Gw, (Ys - 1) * Is, Gs) : [],
        nw = !Ns && null === as,
        Ew = !nw && !Ns && 0 === uw.length,
        Jw = null !== (ws = null === as || void 0 === as ? void 0 : as.totalPages) && void 0 !== ws ? ws : 1;
      return (0, zs.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, zs.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, zs.jsx)("h1", {
            className: "StudioPageTitle",
            children: Gs("studio:leaderboard")
          })
        }), (0, zs.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!sw && (0, zs.jsx)("div", {
            children: Gs("studio:leaderboardBanner")
          }), sw && (0, zs.jsx)("div", {
            children: Gs("studio:leaderboardDormantBanner")
          }), (0, zs.jsx)("div", {
            children: Gs("studio:leaderboardMetricsBanner", {
              days: Ts
            })
          })]
        }), ds && (0, zs.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: Os.map((ss => (0, zs.jsx)(Qs.cb, {
            active: Ls === ss.scope,
            onClick: () => {
              As({
                scope: ss.scope,
                category: vs,
                page: 1
              })
            },
            children: Gs(ss.title)
          }, ss.scope)))
        }), (0, zs.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, zs.jsx)(Qs.cb, {
            active: null === vs,
            onClick: () => {
              As({
                scope: Ls,
                category: null,
                page: 1
              })
            },
            children: Gs("studio:leaderboardAllCategories")
          }), Es.$.map((ss => (0, zs.jsx)(Qs.cb, {
            active: vs === ss,
            onClick: () => {
              As({
                scope: Ls,
                category: ss,
                page: 1
              })
            },
            children: (0, Es.jb)(ss)
          }, ss)))]
        }), nw && (0, zs.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, zs.jsx)(Cs.d, {})
        }), Ns && (0, zs.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Gs("studio:failedToLoadLeaderboard")
        }), Ew && (0, zs.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Gs("studio:leaderboardEmpty")
        }), !nw && !Ns && !Ew && (0, zs.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, zs.jsx)(ls.d, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: Gs("general:game")
            }, {
              key: "owner",
              header: Gs("general:owner")
            }, ...null === vs ? [{
              key: "category",
              header: Gs("general:category")
            }] : [], ...ds ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: Gs("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: Gs("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: Gs("studio:leaderboardSessionsPerPlayer")
            }, ...sw ? [] : [{
              key: "ccu",
              header: Gs("studio:metricCcu")
            }], {
              key: "favourites",
              header: Gs("general:favourites")
            }],
            rows: uw,
            getRowKey: ss => ss.key,
            renderRow: ss => (0, zs.jsxs)("tr", {
              onClick: () => {
                ns(ss.url)
              },
              children: [(0, zs.jsx)(Ss, {
                position: ss.position
              }), (0, zs.jsx)("td", {
                children: (0, zs.jsx)(Ds.e, {
                  thumbnail: ss.thumbnail,
                  name: ss.name
                })
              }), (0, zs.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === ss.owner && "-", null !== ss.owner && (0, zs.jsx)(ks.f, {
                  playerSocialPreview: ss.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === vs && (0, zs.jsx)("td", {
                children: (0, Es.jb)(ss.category)
              }), ds && (0, zs.jsx)(Rs, {
                discoverability: ss.discoverability
              }), (0, zs.jsx)(ts, {
                discoverability: ss.discoverability
              }), !sw && (0, zs.jsx)("td", {
                children: null !== ss.ccu ? (0, bs.I)(ss.ccu) : "-"
              }), (0, zs.jsx)("td", {
                children: null !== ss.favourites ? (0, bs.I)(ss.favourites) : "-"
              })]
            })
          })
        }), !Ns && (0, zs.jsx)(Ms.b, {
          className: "AnimFadeIn",
          page: Ys,
          totalPages: Jw,
          onSetPage: ss => {
            As({
              scope: Ls,
              category: vs,
              page: ss
            })
          }
        })]
      })
    }
  },
  7194: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      e: () => cs
    });
    var us = Gs(1840),
      ns = Gs(1481);

    function cs(ss) {
      let {
        thumbnail: ws,
        name: Gs
      } = ss;
      return (0, ns.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, ns.jsx)("div", {
          className: "StudioTableThumbnail",
          children: ws
        }), (0, ns.jsx)("span", {
          className: "StudioTableGameName",
          children: Gs
        })]
      })
    }

    function Es(ss) {
      let {
        game: ws
      } = ss;
      return (0, ns.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, us.m)(ws),
        alt: ""
      })
    }
  },
  8648: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    const us = {
      1: Gs(8655),
      2: Gs(8659),
      3: Gs(8667)
    }
  },
  7190: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        columns: ws,
        rows: Gs,
        getRowKey: ns,
        renderRow: Ks,
        className: bs
      } = ss;
      return (0, Es.jsxs)("table", {
        className: cs()("Table", bs),
        children: [(0, Es.jsx)("thead", {
          children: (0, Es.jsx)("tr", {
            children: ws.map((ss => (0, Es.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Es.jsx)("tbody", {
          children: Gs.map(((ss, ws) => (0, Es.jsx)(us.Fragment, {
            children: Ks(ss, ws)
          }, ns(ss))))
        })]
      })
    }
  },
  7178: () => {},
  8655: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8659: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8667: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);