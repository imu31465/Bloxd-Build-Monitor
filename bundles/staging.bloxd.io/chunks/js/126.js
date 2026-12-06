export const id = 126;
export const ids = [126];
export const modules = {
  6763: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ds
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1679),
      Ps = ts(1778),
      Os = ts(5448),
      zs = ts(763),
      hs = ts(4445),
      ps = ts(5469),
      xs = ts(1516);

    function Ds(ss) {
      let {
        game: Cs
      } = ss;
      const ts = (0, zs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        ks = (0, hs.f)(Cs, ts),
        Ds = (0, Os.f)(ks),
        qs = void 0 !== Ds.blurhash;
      return (0, xs.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ds.isLoading && !qs && (0, xs.jsx)(Ps.b, {
          loaderType: "Secondary"
        }), !Ds.failed && (null !== Ds.src || qs) && (0, xs.jsx)("div", {
          className: os()("SchematicImage", ps.l, {
            SchematicImageFadeIn: Ds.fadeIn && !qs
          }),
          style: (0, ps.i)(Ds),
          children: (0, xs.jsx)(ps.e, {
            image: Ds
          })
        }), Ds.failed && (0, xs.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xs.jsx)(Es.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8443: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => Us
    });
    ts(6757);
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(392),
      Os = ts(1300),
      zs = ts(380),
      hs = ts(1294),
      ps = ts(1428),
      xs = ts(1824),
      Ds = ts(5493),
      qs = ts(1343),
      fs = ts(6763),
      Hs = ts(4168),
      Ts = ts(1766),
      Ms = ts(6006),
      ws = ts(6768),
      Xs = ts(1778),
      As = ts(1839),
      Ss = ts(6004),
      us = ts(4005),
      ns = ts(6773),
      vs = ts(8321),
      ls = ts(1870),
      Vs = ts(1516);
    const Gs = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      as = 25,
      Fs = "scope",
      Bs = "category",
      bs = "customGames";
    const cs = 7,
      Ks = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function Rs(ss) {
      let {
        position: Cs
      } = ss;
      const ts = vs.b[Cs];
      return (0, Vs.jsxs)("td", {
        className: Es()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== ts,
          [`StudioLeaderboardTopPosition${Cs}`]: void 0 !== ts
        }),
        children: [void 0 !== ts && (0, Vs.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: ts,
          alt: ""
        }), Cs]
      })
    }

    function Ls(ss) {
      let {
        discoverability: Cs
      } = ss;
      const {
        playsPerDay: ts,
        avgPlaytimeMinutes: os,
        retention: Es
      } = null === Cs ? Ks : (0, Ds.m)(Cs);
      return (0, Vs.jsxs)(ks.Fragment, {
        children: [(0, Vs.jsx)("td", {
          children: null !== ts ? (0, Ds.b)(ts) : "-"
        }), (0, Vs.jsx)("td", {
          children: null !== os ? (0, Ds.f)(os) : "-"
        }), (0, Vs.jsx)("td", {
          children: null !== Es ? (0, Ds.j)(Es) : "-"
        })]
      })
    }

    function gs(ss) {
      let {
        discoverability: Cs
      } = ss;
      return (0, Vs.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === Cs || void 0 === Cs ? void 0 : Cs.engagementScore) ? (0, zs.J)(Math.round(Cs.engagementScore)) : "-"
      })
    }

    function Us() {
      var ss, Cs;
      const {
        t: ts
      } = (0, ps.F)(), os = (0, As.useNavigatePreserveSearch)(), {
        userContext: Es,
        isUserContextUpdating: vs
      } = (0, qs.b)(), Ks = (0, us.j)(), [Us, ys] = (0, Ss.m)(), Ws = (is = Us.get(Fs), Gs.some((ss => ss.scope === is)) ? is : bs);
      var is;
      const rs = function(ss) {
          return Ps.T.includes(ss) ? ss : null
        }(Us.get(Bs)),
        Zs = (0, Ss.e)(Us.get(Ss.d)),
        [Qs, Is] = (0, ks.useState)(null),
        [Ys, ds] = (0, ks.useState)(!1);

      function es(ss) {
        ys((Cs => {
          (0, Ss.g)(Cs, Fs, ss.scope === bs ? null : ss.scope), (0, Ss.g)(Cs, Bs, ss.category), (0, Ss.j)(Cs, ss.page)
        }))
      }
      const Ns = !vs && Es.playerHasRank("developer"),
        ms = Ns && "allGames" === Ws,
        sC = Ns && "dormantGames" === Ws;
      (0, ks.useEffect)((() => {
        if (vs) return;
        let ss = !1;
        return Is(null), ds(!1), xs.e.getPublishedGamePreviews(Es, {
          searchQuery: null,
          pageNumber: Zs,
          pageSize: as,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== rs ? [rs] : [],
          upAndComing: !1,
          dormantGames: sC,
          sortByEngagementScore: !0,
          firstPartyGameNames: ms ? hs.d : void 0,
          includeOwners: !0
        }).then((Cs => {
          ss || Is(Cs)
        })).catch((Cs => {
          console.error("Failed to load the studio leaderboard", Cs), ss || ds(!0)
        })), () => {
          ss = !0
        }
      }), [vs, ms, sC, rs, Zs, Es]);
      const CC = null !== (ss = null === Qs || void 0 === Qs ? void 0 : Qs.results) && void 0 !== ss ? ss : null,
        tC = function(ss, Cs, ts) {
          const [os, Es] = (0, ks.useState)({}), Ps = ts ? (null !== ss && void 0 !== ss ? ss : []).flatMap((ss => "firstPartyGame" === ss.type ? [(0, Os.f)(ss.gameNameWithVariation, !0)] : [])).join(",") : "", zs = (0, ks.useMemo)((() => "" === Ps ? [] : Ps.split(",")), [Ps]);
          return (0, ks.useEffect)((() => {
            if (0 === zs.length) return void Es({});
            let ss = !1;
            return xs.e.getGamesByAnalyticsIds(Cs, zs).then((Cs => {
              ss || Es(Cs)
            })).catch((ss => {
              console.error("Failed to load first party discoverability for the studio leaderboard", ss)
            })), () => {
              ss = !0
            }
          }), [zs, Cs]), os
        }(CC, Es, Ns),
        kC = null !== CC ? function(ss, Cs, ts, ks, os) {
          return ss.map(((ss, Es) => {
            var Ps;
            const zs = ks + Es + 1;
            if ("customGame" === ss.type) {
              const Cs = ss.preview;
              return {
                key: Cs.schematicId,
                position: zs,
                thumbnail: (0, Vs.jsx)(fs.c, {
                  game: Cs
                }),
                name: Cs.name,
                owner: ss.owner,
                category: Cs.gameCategory,
                ccu: Cs.ccu,
                favourites: Cs.favourites,
                discoverability: (0, Ds.o)(Cs) ? Cs : null,
                url: (0, ls.q)((0, Os.b)(Cs.schematicId))
              }
            }
            const hs = ss.gameNameWithVariation,
              ps = (0, Os.f)(hs, !0);
            return {
              key: hs,
              position: zs,
              thumbnail: (0, Vs.jsx)(ns.d, {
                game: hs
              }),
              name: (0, ls.o)(hs, os),
              owner: null,
              category: (0, ls.f)(hs),
              ccu: (0, us.d)(hs, Cs),
              favourites: null,
              discoverability: null !== (Ps = ts[ps]) && void 0 !== Ps ? Ps : null,
              url: (0, ls.q)(ps)
            }
          }))
        }(CC, Ks, tC, (Zs - 1) * as, ts) : [],
        oC = !Ys && null === Qs,
        EC = !oC && !Ys && 0 === kC.length,
        PC = null !== (Cs = null === Qs || void 0 === Qs ? void 0 : Qs.totalPages) && void 0 !== Cs ? Cs : 1;
      return (0, Vs.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Vs.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Vs.jsx)("h1", {
            className: "StudioPageTitle",
            children: ts("studio:leaderboard")
          })
        }), (0, Vs.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!sC && (0, Vs.jsx)("div", {
            children: ts("studio:leaderboardBanner")
          }), sC && (0, Vs.jsx)("div", {
            children: ts("studio:leaderboardDormantBanner")
          }), (0, Vs.jsx)("div", {
            children: ts("studio:leaderboardMetricsBanner", {
              days: cs
            })
          })]
        }), Ns && (0, Vs.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: Gs.map((ss => (0, Vs.jsx)(Ts.P, {
            active: Ws === ss.scope,
            onClick: () => {
              es({
                scope: ss.scope,
                category: rs,
                page: 1
              })
            },
            children: ts(ss.title)
          }, ss.scope)))
        }), (0, Vs.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Vs.jsx)(Ts.P, {
            active: null === rs,
            onClick: () => {
              es({
                scope: Ws,
                category: null,
                page: 1
              })
            },
            children: ts("studio:leaderboardAllCategories")
          }), Ps.T.map((ss => (0, Vs.jsx)(Ts.P, {
            active: rs === ss,
            onClick: () => {
              es({
                scope: Ws,
                category: ss,
                page: 1
              })
            },
            children: (0, Ps.jb)(ss)
          }, ss)))]
        }), oC && (0, Vs.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Vs.jsx)(Xs.b, {})
        }), Ys && (0, Vs.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ts("studio:failedToLoadLeaderboard")
        }), EC && (0, Vs.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ts("studio:leaderboardEmpty")
        }), !oC && !Ys && !EC && (0, Vs.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Vs.jsx)(ws.d, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: ts("general:game")
            }, {
              key: "owner",
              header: ts("general:owner")
            }, ...null === rs ? [{
              key: "category",
              header: ts("general:category")
            }] : [], ...Ns ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: ts("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: ts("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: ts("studio:leaderboardSessionsPerPlayer")
            }, ...sC ? [] : [{
              key: "ccu",
              header: ts("studio:metricCcu")
            }], {
              key: "favourites",
              header: ts("general:favourites")
            }],
            rows: kC,
            getRowKey: ss => ss.key,
            renderRow: ss => (0, Vs.jsxs)("tr", {
              onClick: () => {
                os(ss.url)
              },
              children: [(0, Vs.jsx)(Rs, {
                position: ss.position
              }), (0, Vs.jsx)("td", {
                children: (0, Vs.jsx)(ns.e, {
                  thumbnail: ss.thumbnail,
                  name: ss.name
                })
              }), (0, Vs.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === ss.owner && "-", null !== ss.owner && (0, Vs.jsx)(Hs.e, {
                  playerSocialPreview: ss.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === rs && (0, Vs.jsx)("td", {
                children: (0, Ps.jb)(ss.category)
              }), Ns && (0, Vs.jsx)(gs, {
                discoverability: ss.discoverability
              }), (0, Vs.jsx)(Ls, {
                discoverability: ss.discoverability
              }), !sC && (0, Vs.jsx)("td", {
                children: null !== ss.ccu ? (0, zs.J)(ss.ccu) : "-"
              }), (0, Vs.jsx)("td", {
                children: null !== ss.favourites ? (0, zs.J)(ss.favourites) : "-"
              })]
            })
          })
        }), !Ys && (0, Vs.jsx)(Ms.d, {
          className: "AnimFadeIn",
          page: Zs,
          totalPages: PC,
          onSetPage: ss => {
            es({
              scope: Ws,
              category: rs,
              page: ss
            })
          }
        })]
      })
    }
  },
  6773: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      e: () => Es
    });
    var ks = ts(1870),
      os = ts(1516);

    function Es(ss) {
      let {
        thumbnail: Cs,
        name: ts
      } = ss;
      return (0, os.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, os.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Cs
        }), (0, os.jsx)("span", {
          className: "StudioTableGameName",
          children: ts
        })]
      })
    }

    function Ps(ss) {
      let {
        game: Cs
      } = ss;
      return (0, os.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, ks.m)(Cs),
        alt: ""
      })
    }
  },
  8321: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks
    });
    const ks = {
      1: ts(8329),
      2: ts(8338),
      3: ts(8340)
    }
  },
  6768: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(1516);

    function Os(ss) {
      let {
        columns: Cs,
        rows: ts,
        getRowKey: os,
        renderRow: Os,
        className: zs
      } = ss;
      return (0, Ps.jsxs)("table", {
        className: Es()("Table", zs),
        children: [(0, Ps.jsx)("thead", {
          children: (0, Ps.jsx)("tr", {
            children: Cs.map((ss => (0, Ps.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Ps.jsx)("tbody", {
          children: ts.map(((ss, Cs) => (0, Ps.jsx)(ks.Fragment, {
            children: Os(ss, Cs)
          }, os(ss))))
        })]
      })
    }
  },
  6757: () => {},
  8329: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8338: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8340: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);