export const id = 118;
export const ids = [118];
export const modules = {
  6043: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => as
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(1500),
      Ks = fs(1491),
      ls = fs(5045),
      Fs = fs(128),
      vs = fs(5101),
      Us = fs(5080),
      Hs = fs(1357);

    function as(ss) {
      let {
        game: Qs
      } = ss;
      const fs = (0, Fs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Ts = (0, vs.d)(Qs, fs),
        as = (0, ls.i)(Ts),
        Bs = void 0 !== as.blurhash;
      return (0, Hs.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [as.isLoading && !Bs && (0, Hs.jsx)(Ks.c, {
          loaderType: "Secondary"
        }), !as.failed && (null !== as.src || Bs) && (0, Hs.jsx)("div", {
          className: ws()("SchematicImage", Us.f, {
            SchematicImageFadeIn: as.fadeIn && !Bs
          }),
          style: (0, Us.d)(as),
          children: (0, Hs.jsx)(Us.b, {
            image: as
          })
        }), as.failed && (0, Hs.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Hs.jsx)(Ds.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7674: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => is
    });
    fs(6036);
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(340),
      ls = fs(1146),
      Fs = fs(1303),
      vs = fs(1128),
      Us = fs(1260),
      Hs = fs(1653),
      as = fs(5106),
      Bs = fs(1183),
      Os = fs(6043),
      As = fs(3814),
      Ms = fs(1602),
      ys = fs(5612),
      es = fs(6052),
      ns = fs(1491),
      Ns = fs(1672),
      cs = fs(5610),
      Gs = fs(3681),
      Cs = fs(6054),
      ks = fs(7556),
      hs = fs(1702),
      Zs = fs(1357);
    const Ls = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      ds = 25,
      ts = "scope",
      rs = "category",
      us = "customGames";
    const Is = 7,
      ps = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function xs(ss) {
      let {
        position: Qs
      } = ss;
      const fs = ks.e[Qs];
      return (0, Zs.jsxs)("td", {
        className: Ds()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== fs,
          [`StudioLeaderboardTopPosition${Qs}`]: void 0 !== fs
        }),
        children: [void 0 !== fs && (0, Zs.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: fs,
          alt: ""
        }), Qs]
      })
    }

    function qs(ss) {
      let {
        discoverability: Qs
      } = ss;
      const {
        playsPerDay: fs,
        avgPlaytimeMinutes: ws,
        retention: Ds
      } = null === Qs ? ps : (0, as.m)(Qs);
      return (0, Zs.jsxs)(Ts.Fragment, {
        children: [(0, Zs.jsx)("td", {
          children: null !== fs ? (0, as.c)(fs) : "-"
        }), (0, Zs.jsx)("td", {
          children: null !== ws ? (0, as.e)(ws) : "-"
        }), (0, Zs.jsx)("td", {
          children: null !== Ds ? (0, as.i)(Ds) : "-"
        })]
      })
    }

    function ms(ss) {
      let {
        discoverability: Qs
      } = ss;
      return (0, Zs.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === Qs || void 0 === Qs ? void 0 : Qs.engagementScore) ? (0, Fs.R)(Math.round(Qs.engagementScore)) : "-"
      })
    }

    function is() {
      var ss, Qs;
      const {
        t: fs
      } = (0, Us.D)(), ws = (0, Ns.useNavigatePreserveSearch)(), {
        userContext: Ds,
        isUserContextUpdating: ks
      } = (0, Bs.e)(), ps = (0, Gs.q)(), [is, Vs] = (0, cs.l)(), Es = (zs = is.get(ts), Ls.some((ss => ss.scope === zs)) ? zs : us);
      var zs;
      const Ys = function(ss) {
          return Ks.kb.includes(ss) ? ss : null
        }(is.get(rs)),
        gs = (0, cs.e)(is.get(cs.c)),
        [bs, Ws] = (0, Ts.useState)(null),
        [Xs, Rs] = (0, Ts.useState)(!1);

      function Ps(ss) {
        Vs((Qs => {
          (0, cs.h)(Qs, ts, ss.scope === us ? null : ss.scope), (0, cs.h)(Qs, rs, ss.category), (0, cs.i)(Qs, ss.page)
        }))
      }
      const os = !ks && Ds.playerHasRank("developer"),
        Ss = os && "allGames" === Es,
        sQ = os && "dormantGames" === Es;
      (0, Ts.useEffect)((() => {
        if (ks) return;
        let ss = !1;
        return Ws(null), Rs(!1), Hs.c.getPublishedGamePreviews(Ds, {
          searchQuery: null,
          pageNumber: gs,
          pageSize: ds,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Ys ? [Ys] : [],
          upAndComing: !1,
          dormantGames: sQ,
          sortByEngagementScore: !0,
          firstPartyGameNames: Ss ? vs.d : void 0,
          includeOwners: !0
        }).then((Qs => {
          ss || Ws(Qs)
        })).catch((Qs => {
          console.error("Failed to load the studio leaderboard", Qs), ss || Rs(!0)
        })), () => {
          ss = !0
        }
      }), [ks, Ss, sQ, Ys, gs, Ds]);
      const QQ = null !== (ss = null === bs || void 0 === bs ? void 0 : bs.results) && void 0 !== ss ? ss : null,
        fQ = function(ss, Qs, fs) {
          const [ws, Ds] = (0, Ts.useState)({}), Ks = fs ? (null !== ss && void 0 !== ss ? ss : []).flatMap((ss => "firstPartyGame" === ss.type ? [(0, ls.d)(ss.gameNameWithVariation, !0)] : [])).join(",") : "", Fs = (0, Ts.useMemo)((() => "" === Ks ? [] : Ks.split(",")), [Ks]);
          return (0, Ts.useEffect)((() => {
            if (0 === Fs.length) return void Ds({});
            let ss = !1;
            return Hs.c.getGamesByAnalyticsIds(Qs, Fs).then((Qs => {
              ss || Ds(Qs)
            })).catch((ss => {
              console.error("Failed to load first party discoverability for the studio leaderboard", ss)
            })), () => {
              ss = !0
            }
          }), [Fs, Qs]), ws
        }(QQ, Ds, os),
        TQ = null !== QQ ? function(ss, Qs, fs, Ts, ws) {
          return ss.map(((ss, Ds) => {
            var Ks;
            const Fs = Ts + Ds + 1;
            if ("customGame" === ss.type) {
              const Qs = ss.preview;
              return {
                key: Qs.schematicId,
                position: Fs,
                thumbnail: (0, Zs.jsx)(Os.e, {
                  game: Qs
                }),
                name: Qs.name,
                owner: ss.owner,
                category: Qs.gameCategory,
                ccu: Qs.ccu,
                favourites: Qs.favourites,
                discoverability: (0, as.o)(Qs) ? Qs : null,
                url: (0, hs.r)((0, ls.b)(Qs.schematicId))
              }
            }
            const vs = ss.gameNameWithVariation,
              Us = (0, ls.d)(vs, !0);
            return {
              key: vs,
              position: Fs,
              thumbnail: (0, Zs.jsx)(Cs.b, {
                game: vs
              }),
              name: (0, hs.p)(vs, ws),
              owner: null,
              category: (0, hs.j)(vs),
              ccu: (0, Gs.d)(vs, Qs),
              favourites: null,
              discoverability: null !== (Ks = fs[Us]) && void 0 !== Ks ? Ks : null,
              url: (0, hs.r)(Us)
            }
          }))
        }(QQ, ps, fQ, (gs - 1) * ds, fs) : [],
        wQ = !Xs && null === bs,
        DQ = !wQ && !Xs && 0 === TQ.length,
        KQ = null !== (Qs = null === bs || void 0 === bs ? void 0 : bs.totalPages) && void 0 !== Qs ? Qs : 1;
      return (0, Zs.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Zs.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Zs.jsx)("h1", {
            className: "StudioPageTitle",
            children: fs("studio:leaderboard")
          })
        }), (0, Zs.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!sQ && (0, Zs.jsx)("div", {
            children: fs("studio:leaderboardBanner")
          }), sQ && (0, Zs.jsx)("div", {
            children: fs("studio:leaderboardDormantBanner")
          }), (0, Zs.jsx)("div", {
            children: fs("studio:leaderboardMetricsBanner", {
              days: Is
            })
          })]
        }), os && (0, Zs.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: Ls.map((ss => (0, Zs.jsx)(Ms.P, {
            active: Es === ss.scope,
            onClick: () => {
              Ps({
                scope: ss.scope,
                category: Ys,
                page: 1
              })
            },
            children: fs(ss.title)
          }, ss.scope)))
        }), (0, Zs.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Zs.jsx)(Ms.P, {
            active: null === Ys,
            onClick: () => {
              Ps({
                scope: Es,
                category: null,
                page: 1
              })
            },
            children: fs("studio:leaderboardAllCategories")
          }), Ks.kb.map((ss => (0, Zs.jsx)(Ms.P, {
            active: Ys === ss,
            onClick: () => {
              Ps({
                scope: Es,
                category: ss,
                page: 1
              })
            },
            children: (0, Ks.xb)(ss)
          }, ss)))]
        }), wQ && (0, Zs.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Zs.jsx)(ns.c, {})
        }), Xs && (0, Zs.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: fs("studio:failedToLoadLeaderboard")
        }), DQ && (0, Zs.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: fs("studio:leaderboardEmpty")
        }), !wQ && !Xs && !DQ && (0, Zs.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Zs.jsx)(es.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: fs("general:game")
            }, {
              key: "owner",
              header: fs("general:owner")
            }, ...null === Ys ? [{
              key: "category",
              header: fs("general:category")
            }] : [], ...os ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: fs("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: fs("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: fs("studio:leaderboardSessionsPerPlayer")
            }, ...sQ ? [] : [{
              key: "ccu",
              header: fs("studio:metricCcu")
            }], {
              key: "favourites",
              header: fs("general:favourites")
            }],
            rows: TQ,
            getRowKey: ss => ss.key,
            renderRow: ss => (0, Zs.jsxs)("tr", {
              onClick: () => {
                ws(ss.url)
              },
              children: [(0, Zs.jsx)(xs, {
                position: ss.position
              }), (0, Zs.jsx)("td", {
                children: (0, Zs.jsx)(Cs.f, {
                  thumbnail: ss.thumbnail,
                  name: ss.name
                })
              }), (0, Zs.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === ss.owner && "-", null !== ss.owner && (0, Zs.jsx)(As.e, {
                  playerSocialPreview: ss.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === Ys && (0, Zs.jsx)("td", {
                children: (0, Ks.xb)(ss.category)
              }), os && (0, Zs.jsx)(ms, {
                discoverability: ss.discoverability
              }), (0, Zs.jsx)(qs, {
                discoverability: ss.discoverability
              }), !sQ && (0, Zs.jsx)("td", {
                children: null !== ss.ccu ? (0, Fs.R)(ss.ccu) : "-"
              }), (0, Zs.jsx)("td", {
                children: null !== ss.favourites ? (0, Fs.R)(ss.favourites) : "-"
              })]
            })
          })
        }), !Xs && (0, Zs.jsx)(ys.b, {
          className: "AnimFadeIn",
          page: gs,
          totalPages: KQ,
          onSetPage: ss => {
            Ps({
              scope: Es,
              category: Ys,
              page: ss
            })
          }
        })]
      })
    }
  },
  6054: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      f: () => Ds
    });
    var Ts = fs(1702),
      ws = fs(1357);

    function Ds(ss) {
      let {
        thumbnail: Qs,
        name: fs
      } = ss;
      return (0, ws.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, ws.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Qs
        }), (0, ws.jsx)("span", {
          className: "StudioTableGameName",
          children: fs
        })]
      })
    }

    function Ks(ss) {
      let {
        game: Qs
      } = ss;
      return (0, ws.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Ts.n)(Qs),
        alt: ""
      })
    }
  },
  7556: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    const Ts = {
      1: fs(7565),
      2: fs(7573),
      3: fs(7579)
    }
  },
  6052: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(1357);

    function ls(ss) {
      let {
        columns: Qs,
        rows: fs,
        getRowKey: ws,
        renderRow: ls,
        className: Fs
      } = ss;
      return (0, Ks.jsxs)("table", {
        className: Ds()("Table", Fs),
        children: [(0, Ks.jsx)("thead", {
          children: (0, Ks.jsx)("tr", {
            children: Qs.map((ss => (0, Ks.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Ks.jsx)("tbody", {
          children: fs.map(((ss, Qs) => (0, Ks.jsx)(Ts.Fragment, {
            children: ls(ss, Qs)
          }, ws(ss))))
        })]
      })
    }
  },
  6036: () => {},
  7565: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  7573: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  7579: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);