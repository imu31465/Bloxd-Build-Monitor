export const id = 126;
export const ids = [126];
export const modules = {
  6597: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1713),
      bs = qs(1796),
      gs = qs(5353),
      vs = qs(830),
      Fs = qs(4367),
      zs = qs(5374),
      Xs = qs(1552);

    function ds(ss) {
      let {
        game: Ms
      } = ss;
      const qs = (0, vs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Ps = (0, Fs.e)(Ms, qs),
        ds = (0, gs.g)(Ps),
        os = void 0 !== ds.blurhash;
      return (0, Xs.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ds.isLoading && !os && (0, Xs.jsx)(bs.c, {
          loaderType: "Secondary"
        }), !ds.failed && (null !== ds.src || os) && (0, Xs.jsx)("div", {
          className: as()("SchematicImage", zs.l, {
            SchematicImageFadeIn: ds.fadeIn && !os
          }),
          style: (0, zs.i)(ds),
          children: (0, Xs.jsx)(zs.e, {
            image: ds
          })
        }), ds.failed && (0, Xs.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Xs.jsx)(Ys.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8234: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => As
    });
    qs(6594);
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(436),
      gs = qs(1326),
      vs = qs(422),
      Fs = qs(1318),
      zs = qs(1467),
      Xs = qs(1831),
      ds = qs(5399),
      os = qs(1368),
      Bs = qs(6597),
      Os = qs(4109),
      is = qs(1785),
      Ds = qs(5906),
      ts = qs(6604),
      Gs = qs(1796),
      Zs = qs(1855),
      Us = qs(5900),
      Qs = qs(3977),
      Ws = qs(6613),
      Es = qs(8117),
      cs = qs(1880),
      Ss = qs(1552);
    const ps = [{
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
      Ks = "scope",
      ns = "category",
      Is = "customGames";
    const ks = 7,
      xs = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function Ls(ss) {
      let {
        position: Ms
      } = ss;
      const qs = Es.d[Ms];
      return (0, Ss.jsxs)("td", {
        className: Ys()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== qs,
          [`StudioLeaderboardTopPosition${Ms}`]: void 0 !== qs
        }),
        children: [void 0 !== qs && (0, Ss.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: qs,
          alt: ""
        }), Ms]
      })
    }

    function Ts(ss) {
      let {
        discoverability: Ms
      } = ss;
      const {
        playsPerDay: qs,
        avgPlaytimeMinutes: as,
        retention: Ys
      } = null === Ms ? xs : (0, ds.m)(Ms);
      return (0, Ss.jsxs)(Ps.Fragment, {
        children: [(0, Ss.jsx)("td", {
          children: null !== qs ? (0, ds.b)(qs) : "-"
        }), (0, Ss.jsx)("td", {
          children: null !== as ? (0, ds.f)(as) : "-"
        }), (0, Ss.jsx)("td", {
          children: null !== Ys ? (0, ds.j)(Ys) : "-"
        })]
      })
    }

    function ls(ss) {
      let {
        discoverability: Ms
      } = ss;
      return (0, Ss.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === Ms || void 0 === Ms ? void 0 : Ms.engagementScore) ? (0, vs.T)(Math.round(Ms.engagementScore)) : "-"
      })
    }

    function As() {
      var ss, Ms;
      const {
        t: qs
      } = (0, zs.H)(), as = (0, Zs.useNavigatePreserveSearch)(), {
        userContext: Ys,
        isUserContextUpdating: Es
      } = (0, os.b)(), xs = (0, Qs.l)(), [As, fs] = (0, Us.n)(), Rs = (ys = As.get(Ks), ps.some((ss => ss.scope === ys)) ? ys : Is);
      var ys;
      const Cs = function(ss) {
          return bs.eb.includes(ss) ? ss : null
        }(As.get(ns)),
        es = (0, Us.g)(As.get(Us.e)),
        [hs, Ns] = (0, Ps.useState)(null),
        [us, Vs] = (0, Ps.useState)(!1);

      function ws(ss) {
        fs((Ms => {
          (0, Us.h)(Ms, Ks, ss.scope === Is ? null : ss.scope), (0, Us.h)(Ms, ns, ss.category), (0, Us.l)(Ms, ss.page)
        }))
      }
      const rs = !Es && Ys.playerHasRank("developer"),
        ms = rs && "allGames" === Rs,
        sM = rs && "dormantGames" === Rs;
      (0, Ps.useEffect)((() => {
        if (Es) return;
        let ss = !1;
        return Ns(null), Vs(!1), Xs.e.getPublishedGamePreviews(Ys, {
          searchQuery: null,
          pageNumber: es,
          pageSize: Hs,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Cs ? [Cs] : [],
          upAndComing: !1,
          dormantGames: sM,
          sortByEngagementScore: !0,
          firstPartyGameNames: ms ? Fs.d : void 0,
          includeOwners: !0
        }).then((Ms => {
          ss || Ns(Ms)
        })).catch((Ms => {
          console.error("Failed to load the studio leaderboard", Ms), ss || Vs(!0)
        })), () => {
          ss = !0
        }
      }), [Es, ms, sM, Cs, es, Ys]);
      const MM = null !== (ss = null === hs || void 0 === hs ? void 0 : hs.results) && void 0 !== ss ? ss : null,
        qM = function(ss, Ms, qs) {
          const [as, Ys] = (0, Ps.useState)({}), bs = qs ? (null !== ss && void 0 !== ss ? ss : []).flatMap((ss => "firstPartyGame" === ss.type ? [(0, gs.g)(ss.gameNameWithVariation, !0)] : [])).join(",") : "", vs = (0, Ps.useMemo)((() => "" === bs ? [] : bs.split(",")), [bs]);
          return (0, Ps.useEffect)((() => {
            if (0 === vs.length) return void Ys({});
            let ss = !1;
            return Xs.e.getGamesByAnalyticsIds(Ms, vs).then((Ms => {
              ss || Ys(Ms)
            })).catch((ss => {
              console.error("Failed to load first party discoverability for the studio leaderboard", ss)
            })), () => {
              ss = !0
            }
          }), [vs, Ms]), as
        }(MM, Ys, rs),
        PM = null !== MM ? function(ss, Ms, qs, Ps, as) {
          return ss.map(((ss, Ys) => {
            var bs;
            const vs = Ps + Ys + 1;
            if ("customGame" === ss.type) {
              const Ms = ss.preview;
              return {
                key: Ms.schematicId,
                position: vs,
                thumbnail: (0, Ss.jsx)(Bs.e, {
                  game: Ms
                }),
                name: Ms.name,
                owner: ss.owner,
                category: Ms.gameCategory,
                ccu: Ms.ccu,
                favourites: Ms.favourites,
                discoverability: (0, ds.o)(Ms) ? Ms : null,
                url: (0, cs.v)((0, gs.e)(Ms.schematicId))
              }
            }
            const Fs = ss.gameNameWithVariation,
              zs = (0, gs.g)(Fs, !0);
            return {
              key: Fs,
              position: vs,
              thumbnail: (0, Ss.jsx)(Ws.b, {
                game: Fs
              }),
              name: (0, cs.r)(Fs, as),
              owner: null,
              category: (0, cs.l)(Fs),
              ccu: (0, Qs.c)(Fs, Ms),
              favourites: null,
              discoverability: null !== (bs = qs[zs]) && void 0 !== bs ? bs : null,
              url: (0, cs.v)(zs)
            }
          }))
        }(MM, xs, qM, (es - 1) * Hs, qs) : [],
        aM = !us && null === hs,
        YM = !aM && !us && 0 === PM.length,
        bM = null !== (Ms = null === hs || void 0 === hs ? void 0 : hs.totalPages) && void 0 !== Ms ? Ms : 1;
      return (0, Ss.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Ss.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Ss.jsx)("h1", {
            className: "StudioPageTitle",
            children: qs("studio:leaderboard")
          })
        }), (0, Ss.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!sM && (0, Ss.jsx)("div", {
            children: qs("studio:leaderboardBanner")
          }), sM && (0, Ss.jsx)("div", {
            children: qs("studio:leaderboardDormantBanner")
          }), (0, Ss.jsx)("div", {
            children: qs("studio:leaderboardMetricsBanner", {
              days: ks
            })
          })]
        }), rs && (0, Ss.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: ps.map((ss => (0, Ss.jsx)(is.P, {
            active: Rs === ss.scope,
            onClick: () => {
              ws({
                scope: ss.scope,
                category: Cs,
                page: 1
              })
            },
            children: qs(ss.title)
          }, ss.scope)))
        }), (0, Ss.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Ss.jsx)(is.P, {
            active: null === Cs,
            onClick: () => {
              ws({
                scope: Rs,
                category: null,
                page: 1
              })
            },
            children: qs("studio:leaderboardAllCategories")
          }), bs.eb.map((ss => (0, Ss.jsx)(is.P, {
            active: Cs === ss,
            onClick: () => {
              ws({
                scope: Rs,
                category: ss,
                page: 1
              })
            },
            children: (0, bs.qb)(ss)
          }, ss)))]
        }), aM && (0, Ss.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Ss.jsx)(Gs.c, {})
        }), us && (0, Ss.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: qs("studio:failedToLoadLeaderboard")
        }), YM && (0, Ss.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: qs("studio:leaderboardEmpty")
        }), !aM && !us && !YM && (0, Ss.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Ss.jsx)(ts.e, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: qs("general:game")
            }, {
              key: "owner",
              header: qs("general:owner")
            }, ...null === Cs ? [{
              key: "category",
              header: qs("general:category")
            }] : [], ...rs ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: qs("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: qs("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: qs("studio:leaderboardSessionsPerPlayer")
            }, ...sM ? [] : [{
              key: "ccu",
              header: qs("studio:metricCcu")
            }], {
              key: "favourites",
              header: qs("general:favourites")
            }],
            rows: PM,
            getRowKey: ss => ss.key,
            renderRow: ss => (0, Ss.jsxs)("tr", {
              onClick: () => {
                as(ss.url)
              },
              children: [(0, Ss.jsx)(Ls, {
                position: ss.position
              }), (0, Ss.jsx)("td", {
                children: (0, Ss.jsx)(Ws.d, {
                  thumbnail: ss.thumbnail,
                  name: ss.name
                })
              }), (0, Ss.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === ss.owner && "-", null !== ss.owner && (0, Ss.jsx)(Os.g, {
                  playerSocialPreview: ss.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === Cs && (0, Ss.jsx)("td", {
                children: (0, bs.qb)(ss.category)
              }), rs && (0, Ss.jsx)(ls, {
                discoverability: ss.discoverability
              }), (0, Ss.jsx)(Ts, {
                discoverability: ss.discoverability
              }), !sM && (0, Ss.jsx)("td", {
                children: null !== ss.ccu ? (0, vs.T)(ss.ccu) : "-"
              }), (0, Ss.jsx)("td", {
                children: null !== ss.favourites ? (0, vs.T)(ss.favourites) : "-"
              })]
            })
          })
        }), !us && (0, Ss.jsx)(Ds.e, {
          className: "AnimFadeIn",
          page: es,
          totalPages: bM,
          onSetPage: ss => {
            ws({
              scope: Rs,
              category: Cs,
              page: ss
            })
          }
        })]
      })
    }
  },
  6613: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      d: () => Ys
    });
    var Ps = qs(1880),
      as = qs(1552);

    function Ys(ss) {
      let {
        thumbnail: Ms,
        name: qs
      } = ss;
      return (0, as.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, as.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Ms
        }), (0, as.jsx)("span", {
          className: "StudioTableGameName",
          children: qs
        })]
      })
    }

    function bs(ss) {
      let {
        game: Ms
      } = ss;
      return (0, as.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Ps.p)(Ms),
        alt: ""
      })
    }
  },
  8117: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    const Ps = {
      1: qs(8124),
      2: qs(8126),
      3: qs(8129)
    }
  },
  6604: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(1552);

    function gs(ss) {
      let {
        columns: Ms,
        rows: qs,
        getRowKey: as,
        renderRow: gs,
        className: vs
      } = ss;
      return (0, bs.jsxs)("table", {
        className: Ys()("Table", vs),
        children: [(0, bs.jsx)("thead", {
          children: (0, bs.jsx)("tr", {
            children: Ms.map((ss => (0, bs.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, bs.jsx)("tbody", {
          children: qs.map(((ss, Ms) => (0, bs.jsx)(Ps.Fragment, {
            children: gs(ss, Ms)
          }, as(ss))))
        })]
      })
    }
  },
  6594: () => {},
  8124: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8126: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8129: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);