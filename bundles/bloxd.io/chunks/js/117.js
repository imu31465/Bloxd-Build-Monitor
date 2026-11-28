export const id = 117;
export const ids = [117];
export const modules = {
  5697: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => pt
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(1434),
      Wt = bt(1427),
      Dt = bt(4763),
      Qt = bt(111),
      Ct = bt(4802),
      Jt = bt(4793),
      Vt = bt(1317);

    function pt(tt) {
      let {
        game: jt
      } = tt;
      const bt = (0, Qt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        dt = (0, Ct.c)(jt, bt),
        pt = (0, Dt.f)(dt),
        It = void 0 !== pt.blurhash;
      return (0, Vt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [pt.isLoading && !It && (0, Vt.jsx)(Wt.b, {
          loaderType: "Secondary"
        }), !pt.failed && (null !== pt.src || It) && (0, Vt.jsx)("div", {
          className: qt()("SchematicImage", Jt.f, {
            SchematicImageFadeIn: pt.fadeIn && !It
          }),
          style: (0, Jt.d)(pt),
          children: (0, Vt.jsx)(Jt.b, {
            image: pt
          })
        }), pt.failed && (0, Vt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Vt.jsx)(Kt.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7468: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => ht
    });
    bt(5690);
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(331),
      Dt = bt(1093),
      Qt = bt(1246),
      Ct = bt(1072),
      Jt = bt(1204),
      Vt = bt(1590),
      pt = bt(4816),
      It = bt(1136),
      Tt = bt(5697),
      nt = bt(3685),
      ot = bt(1545),
      rt = bt(5305),
      it = bt(5699),
      Rt = bt(1427),
      zt = bt(1600),
      lt = bt(5303),
      Bt = bt(3549),
      Yt = bt(5703),
      Nt = bt(7343),
      vt = bt(1632),
      Ot = bt(1317);
    const St = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      Mt = 25,
      Ht = "scope",
      ct = "category",
      st = "customGames";
    const mt = 7,
      et = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function Ut(tt) {
      let {
        position: jt
      } = tt;
      const bt = Nt.c[jt];
      return (0, Ot.jsxs)("td", {
        className: Kt()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== bt,
          [`StudioLeaderboardTopPosition${jt}`]: void 0 !== bt
        }),
        children: [void 0 !== bt && (0, Ot.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: bt,
          alt: ""
        }), jt]
      })
    }

    function Gt(tt) {
      let {
        discoverability: jt
      } = tt;
      const {
        playsPerDay: bt,
        avgPlaytimeMinutes: qt,
        retention: Kt
      } = null === jt ? et : (0, pt.l)(jt);
      return (0, Ot.jsxs)(dt.Fragment, {
        children: [(0, Ot.jsx)("td", {
          children: null !== bt ? (0, pt.c)(bt) : "-"
        }), (0, Ot.jsx)("td", {
          children: null !== qt ? (0, pt.f)(qt) : "-"
        }), (0, Ot.jsx)("td", {
          children: null !== Kt ? (0, pt.h)(Kt) : "-"
        })]
      })
    }

    function xt(tt) {
      let {
        discoverability: jt
      } = tt;
      return (0, Ot.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === jt || void 0 === jt ? void 0 : jt.engagementScore) ? (0, Qt.N)(Math.round(jt.engagementScore)) : "-"
      })
    }

    function ht() {
      var tt, jt;
      const {
        t: bt
      } = (0, Jt.J)(), qt = (0, zt.useNavigatePreserveSearch)(), {
        userContext: Kt,
        isUserContextUpdating: Nt
      } = (0, It.d)(), et = (0, Bt.s)(), [ht, Zt] = (0, lt.l)(), Pt = (ut = ht.get(Ht), St.some((tt => tt.scope === ut)) ? ut : st);
      var ut;
      const gt = function(tt) {
          return Wt.V.includes(tt) ? tt : null
        }(ht.get(ct)),
        Xt = (0, lt.c)(ht.get(lt.b)),
        [Et, Ft] = (0, dt.useState)(null),
        [yt, Lt] = (0, dt.useState)(!1);

      function kt(tt) {
        Zt((jt => {
          (0, lt.g)(jt, Ht, tt.scope === st ? null : tt.scope), (0, lt.g)(jt, ct, tt.category), (0, lt.i)(jt, tt.page)
        }))
      }
      const ft = !Nt && Kt.playerHasRank("developer"),
        wt = ft && "allGames" === Pt,
        At = ft && "dormantGames" === Pt;
      (0, dt.useEffect)((() => {
        if (Nt) return;
        let tt = !1;
        return Ft(null), Lt(!1), Vt.c.getPublishedGamePreviews(Kt, {
          searchQuery: null,
          pageNumber: Xt,
          pageSize: Mt,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== gt ? [gt] : [],
          upAndComing: !1,
          dormantGames: At,
          sortByEngagementScore: !0,
          firstPartyGameNames: wt ? Ct.c : void 0,
          includeOwners: !0
        }).then((jt => {
          tt || Ft(jt)
        })).catch((jt => {
          console.error("Failed to load the studio leaderboard", jt), tt || Lt(!0)
        })), () => {
          tt = !0
        }
      }), [Nt, wt, At, gt, Xt, Kt]);
      const tj = null !== (tt = null === Et || void 0 === Et ? void 0 : Et.results) && void 0 !== tt ? tt : null,
        jj = function(tt, jt, bt) {
          const [qt, Kt] = (0, dt.useState)({}), Wt = bt ? (null !== tt && void 0 !== tt ? tt : []).flatMap((tt => "firstPartyGame" === tt.type ? [(0, Dt.e)(tt.gameNameWithVariation, !0)] : [])).join(",") : "", Qt = (0, dt.useMemo)((() => "" === Wt ? [] : Wt.split(",")), [Wt]);
          return (0, dt.useEffect)((() => {
            if (0 === Qt.length) return void Kt({});
            let tt = !1;
            return Vt.c.getGamesByAnalyticsIds(jt, Qt).then((jt => {
              tt || Kt(jt)
            })).catch((tt => {
              console.error("Failed to load first party discoverability for the studio leaderboard", tt)
            })), () => {
              tt = !0
            }
          }), [Qt, jt]), qt
        }(tj, Kt, ft),
        bj = null !== tj ? function(tt, jt, bt, dt, qt) {
          return tt.map(((tt, Kt) => {
            var Wt;
            const Qt = dt + Kt + 1;
            if ("customGame" === tt.type) {
              const jt = tt.preview;
              return {
                key: jt.schematicId,
                position: Qt,
                thumbnail: (0, Ot.jsx)(Tt.d, {
                  game: jt
                }),
                name: jt.name,
                owner: tt.owner,
                category: jt.gameCategory,
                ccu: jt.ccu,
                favourites: jt.favourites,
                discoverability: (0, pt.n)(jt) ? jt : null,
                url: (0, vt.u)((0, Dt.b)(jt.schematicId))
              }
            }
            const Ct = tt.gameNameWithVariation,
              Jt = (0, Dt.e)(Ct, !0);
            return {
              key: Ct,
              position: Qt,
              thumbnail: (0, Ot.jsx)(Yt.e, {
                game: Ct
              }),
              name: (0, vt.t)(Ct, qt),
              owner: null,
              category: (0, vt.i)(Ct),
              ccu: (0, Bt.e)(Ct, jt),
              favourites: null,
              discoverability: null !== (Wt = bt[Jt]) && void 0 !== Wt ? Wt : null,
              url: (0, vt.u)(Jt)
            }
          }))
        }(tj, et, jj, (Xt - 1) * Mt, bt) : [],
        dj = !yt && null === Et,
        qj = !dj && !yt && 0 === bj.length,
        Kj = null !== (jt = null === Et || void 0 === Et ? void 0 : Et.totalPages) && void 0 !== jt ? jt : 1;
      return (0, Ot.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Ot.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Ot.jsx)("h1", {
            className: "StudioPageTitle",
            children: bt("studio:leaderboard")
          })
        }), (0, Ot.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!At && (0, Ot.jsx)("div", {
            children: bt("studio:leaderboardBanner")
          }), At && (0, Ot.jsx)("div", {
            children: bt("studio:leaderboardDormantBanner")
          }), (0, Ot.jsx)("div", {
            children: bt("studio:leaderboardMetricsBanner", {
              days: mt
            })
          })]
        }), ft && (0, Ot.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: St.map((tt => (0, Ot.jsx)(ot.P, {
            active: Pt === tt.scope,
            onClick: () => {
              kt({
                scope: tt.scope,
                category: gt,
                page: 1
              })
            },
            children: bt(tt.title)
          }, tt.scope)))
        }), (0, Ot.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Ot.jsx)(ot.P, {
            active: null === gt,
            onClick: () => {
              kt({
                scope: Pt,
                category: null,
                page: 1
              })
            },
            children: bt("studio:leaderboardAllCategories")
          }), Wt.V.map((tt => (0, Ot.jsx)(ot.P, {
            active: gt === tt,
            onClick: () => {
              kt({
                scope: Pt,
                category: tt,
                page: 1
              })
            },
            children: (0, Wt.hb)(tt)
          }, tt)))]
        }), dj && (0, Ot.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Ot.jsx)(Rt.b, {})
        }), yt && (0, Ot.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: bt("studio:failedToLoadLeaderboard")
        }), qj && (0, Ot.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: bt("studio:leaderboardEmpty")
        }), !dj && !yt && !qj && (0, Ot.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Ot.jsx)(it.d, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: bt("general:game")
            }, {
              key: "owner",
              header: bt("general:owner")
            }, ...null === gt ? [{
              key: "category",
              header: bt("general:category")
            }] : [], ...ft ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: bt("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: bt("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: bt("studio:leaderboardSessionsPerPlayer")
            }, ...At ? [] : [{
              key: "ccu",
              header: bt("studio:metricCcu")
            }], {
              key: "favourites",
              header: bt("general:favourites")
            }],
            rows: bj,
            getRowKey: tt => tt.key,
            renderRow: tt => (0, Ot.jsxs)("tr", {
              onClick: () => {
                qt(tt.url)
              },
              children: [(0, Ot.jsx)(Ut, {
                position: tt.position
              }), (0, Ot.jsx)("td", {
                children: (0, Ot.jsx)(Yt.f, {
                  thumbnail: tt.thumbnail,
                  name: tt.name
                })
              }), (0, Ot.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === tt.owner && "-", null !== tt.owner && (0, Ot.jsx)(nt.c, {
                  playerSocialPreview: tt.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === gt && (0, Ot.jsx)("td", {
                children: (0, Wt.hb)(tt.category)
              }), ft && (0, Ot.jsx)(xt, {
                discoverability: tt.discoverability
              }), (0, Ot.jsx)(Gt, {
                discoverability: tt.discoverability
              }), !At && (0, Ot.jsx)("td", {
                children: null !== tt.ccu ? (0, Qt.N)(tt.ccu) : "-"
              }), (0, Ot.jsx)("td", {
                children: null !== tt.favourites ? (0, Qt.N)(tt.favourites) : "-"
              })]
            })
          })
        }), !yt && (0, Ot.jsx)(rt.e, {
          className: "AnimFadeIn",
          page: Xt,
          totalPages: Kj,
          onSetPage: tt => {
            kt({
              scope: Pt,
              category: gt,
              page: tt
            })
          }
        })]
      })
    }
  },
  5703: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      f: () => Kt
    });
    var dt = bt(1632),
      qt = bt(1317);

    function Kt(tt) {
      let {
        thumbnail: jt,
        name: bt
      } = tt;
      return (0, qt.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, qt.jsx)("div", {
          className: "StudioTableThumbnail",
          children: jt
        }), (0, qt.jsx)("span", {
          className: "StudioTableGameName",
          children: bt
        })]
      })
    }

    function Wt(tt) {
      let {
        game: jt
      } = tt;
      return (0, qt.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, dt.q)(jt),
        alt: ""
      })
    }
  },
  7343: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt
    });
    const dt = {
      1: bt(7351),
      2: bt(7358),
      3: bt(7365)
    }
  },
  5699: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(1317);

    function Dt(tt) {
      let {
        columns: jt,
        rows: bt,
        getRowKey: qt,
        renderRow: Dt,
        className: Qt
      } = tt;
      return (0, Wt.jsxs)("table", {
        className: Kt()("Table", Qt),
        children: [(0, Wt.jsx)("thead", {
          children: (0, Wt.jsx)("tr", {
            children: jt.map((tt => (0, Wt.jsx)("th", {
              children: tt.header
            }, tt.key)))
          })
        }), (0, Wt.jsx)("tbody", {
          children: bt.map(((tt, jt) => (0, Wt.jsx)(dt.Fragment, {
            children: Dt(tt, jt)
          }, qt(tt))))
        })]
      })
    }
  },
  5690: () => {},
  7351: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  7358: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  7365: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);