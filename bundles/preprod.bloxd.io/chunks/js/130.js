export const id = 130;
export const ids = [130];
export const modules = {
  7235: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1679),
      bt = ht(1771),
      Ut = ht(4685),
      Gt = ht(781),
      et = ht(4649),
      kt = ht(5950),
      mt = ht(1504);

    function Tt(tt) {
      let {
        game: pt
      } = tt;
      const ht = (0, Gt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Lt = (0, et.h)(pt, ht),
        Tt = (0, Ut.d)(Lt),
        Ot = void 0 !== Tt.blurhash;
      return (0, mt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Tt.isLoading && !Ot && (0, mt.jsx)(bt.b, {
          loaderType: "Secondary"
        }), !Tt.failed && (null !== Tt.src || Ot) && (0, mt.jsx)("div", {
          className: Rt()("SchematicImage", kt.l, {
            SchematicImageFadeIn: Tt.fadeIn && !Ot
          }),
          style: (0, kt.h)(Tt),
          children: (0, mt.jsx)(kt.e, {
            image: Tt
          })
        }), Tt.failed && (0, mt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, mt.jsx)(At.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8903: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => nt
    });
    ht(7229);
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(424),
      Ut = ht(1300),
      Gt = ht(417),
      et = ht(1293),
      kt = ht(1418),
      mt = ht(1823),
      Tt = ht(5970),
      Ot = ht(1345),
      rt = ht(7235),
      ft = ht(4466),
      Kt = ht(1762),
      it = ht(6489),
      qt = ht(7243),
      ot = ht(1771),
      It = ht(1847),
      Qt = ht(6486),
      Yt = ht(4160),
      Bt = ht(7249),
      Dt = ht(8789),
      Mt = ht(1874),
      Ct = ht(1504);
    const jt = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      lt = 25,
      Xt = "scope",
      st = "category",
      dt = "customGames";
    const Wt = 7,
      ut = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function Pt(tt) {
      let {
        position: pt
      } = tt;
      const ht = Dt.c[pt];
      return (0, Ct.jsxs)("td", {
        className: At()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== ht,
          [`StudioLeaderboardTopPosition${pt}`]: void 0 !== ht
        }),
        children: [void 0 !== ht && (0, Ct.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: ht,
          alt: ""
        }), pt]
      })
    }

    function gt(tt) {
      let {
        discoverability: pt
      } = tt;
      const {
        playsPerDay: ht,
        avgPlaytimeMinutes: Rt,
        retention: At
      } = null === pt ? ut : (0, Tt.m)(pt);
      return (0, Ct.jsxs)(Lt.Fragment, {
        children: [(0, Ct.jsx)("td", {
          children: null !== ht ? (0, Tt.d)(ht) : "-"
        }), (0, Ct.jsx)("td", {
          children: null !== Rt ? (0, Tt.h)(Rt) : "-"
        }), (0, Ct.jsx)("td", {
          children: null !== At ? (0, Tt.k)(At) : "-"
        })]
      })
    }

    function Ft(tt) {
      let {
        discoverability: pt
      } = tt;
      return (0, Ct.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === pt || void 0 === pt ? void 0 : pt.engagementScore) ? (0, Gt.N)(Math.round(pt.engagementScore)) : "-"
      })
    }

    function nt() {
      var tt, pt;
      const {
        t: ht
      } = (0, kt.A)(), Rt = (0, It.useNavigatePreserveSearch)(), {
        userContext: At,
        isUserContextUpdating: Dt
      } = (0, Ot.d)(), ut = (0, Yt.p)(), [nt, vt] = (0, Qt.l)(), Zt = (yt = nt.get(Xt), jt.some((tt => tt.scope === yt)) ? yt : dt);
      var yt;
      const Nt = function(tt) {
          return bt.db.includes(tt) ? tt : null
        }(nt.get(st)),
        wt = (0, Qt.f)(nt.get(Qt.b)),
        [xt, Ht] = (0, Lt.useState)(null),
        [Vt, ct] = (0, Lt.useState)(!1);

      function zt(tt) {
        vt((pt => {
          (0, Qt.h)(pt, Xt, tt.scope === dt ? null : tt.scope), (0, Qt.h)(pt, st, tt.category), (0, Qt.k)(pt, tt.page)
        }))
      }
      const Et = !Dt && At.playerHasRank("developer"),
        St = Et && "allGames" === Zt,
        Jt = Et && "dormantGames" === Zt;
      (0, Lt.useEffect)((() => {
        if (Dt) return;
        let tt = !1;
        return Ht(null), ct(!1), mt.d.getPublishedGamePreviews(At, {
          searchQuery: null,
          pageNumber: wt,
          pageSize: lt,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Nt ? [Nt] : [],
          upAndComing: !1,
          dormantGames: Jt,
          sortByEngagementScore: !0,
          firstPartyGameNames: St ? et.d : void 0,
          includeOwners: !0
        }).then((pt => {
          tt || Ht(pt)
        })).catch((pt => {
          console.error("Failed to load the studio leaderboard", pt), tt || ct(!0)
        })), () => {
          tt = !0
        }
      }), [Dt, St, Jt, Nt, wt, At]);
      const tp = null !== (tt = null === xt || void 0 === xt ? void 0 : xt.results) && void 0 !== tt ? tt : null,
        pp = function(tt, pt, ht) {
          const [Rt, At] = (0, Lt.useState)({}), bt = ht ? (null !== tt && void 0 !== tt ? tt : []).flatMap((tt => "firstPartyGame" === tt.type ? [(0, Ut.e)(tt.gameNameWithVariation, !0)] : [])).join(",") : "", Gt = (0, Lt.useMemo)((() => "" === bt ? [] : bt.split(",")), [bt]);
          return (0, Lt.useEffect)((() => {
            if (0 === Gt.length) return void At({});
            let tt = !1;
            return mt.d.getGamesByAnalyticsIds(pt, Gt).then((pt => {
              tt || At(pt)
            })).catch((tt => {
              console.error("Failed to load first party discoverability for the studio leaderboard", tt)
            })), () => {
              tt = !0
            }
          }), [Gt, pt]), Rt
        }(tp, At, Et),
        hp = null !== tp ? function(tt, pt, ht, Lt, Rt) {
          return tt.map(((tt, At) => {
            var bt;
            const Gt = Lt + At + 1;
            if ("customGame" === tt.type) {
              const pt = tt.preview;
              return {
                key: pt.schematicId,
                position: Gt,
                thumbnail: (0, Ct.jsx)(rt.b, {
                  game: pt
                }),
                name: pt.name,
                owner: tt.owner,
                category: pt.gameCategory,
                ccu: pt.ccu,
                favourites: pt.favourites,
                discoverability: (0, Tt.p)(pt) ? pt : null,
                url: (0, Mt.u)((0, Ut.d)(pt.schematicId))
              }
            }
            const et = tt.gameNameWithVariation,
              kt = (0, Ut.e)(et, !0);
            return {
              key: et,
              position: Gt,
              thumbnail: (0, Ct.jsx)(Bt.e, {
                game: et
              }),
              name: (0, Mt.q)(et, Rt),
              owner: null,
              category: (0, Mt.i)(et),
              ccu: (0, Yt.c)(et, pt),
              favourites: null,
              discoverability: null !== (bt = ht[kt]) && void 0 !== bt ? bt : null,
              url: (0, Mt.u)(kt)
            }
          }))
        }(tp, ut, pp, (wt - 1) * lt, ht) : [],
        Lp = !Vt && null === xt,
        Rp = !Lp && !Vt && 0 === hp.length,
        Ap = null !== (pt = null === xt || void 0 === xt ? void 0 : xt.totalPages) && void 0 !== pt ? pt : 1;
      return (0, Ct.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Ct.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Ct.jsx)("h1", {
            className: "StudioPageTitle",
            children: ht("studio:leaderboard")
          })
        }), (0, Ct.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!Jt && (0, Ct.jsx)("div", {
            children: ht("studio:leaderboardBanner")
          }), Jt && (0, Ct.jsx)("div", {
            children: ht("studio:leaderboardDormantBanner")
          }), (0, Ct.jsx)("div", {
            children: ht("studio:leaderboardMetricsBanner", {
              days: Wt
            })
          })]
        }), Et && (0, Ct.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: jt.map((tt => (0, Ct.jsx)(Kt.S, {
            active: Zt === tt.scope,
            onClick: () => {
              zt({
                scope: tt.scope,
                category: Nt,
                page: 1
              })
            },
            children: ht(tt.title)
          }, tt.scope)))
        }), (0, Ct.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Ct.jsx)(Kt.S, {
            active: null === Nt,
            onClick: () => {
              zt({
                scope: Zt,
                category: null,
                page: 1
              })
            },
            children: ht("studio:leaderboardAllCategories")
          }), bt.db.map((tt => (0, Ct.jsx)(Kt.S, {
            active: Nt === tt,
            onClick: () => {
              zt({
                scope: Zt,
                category: tt,
                page: 1
              })
            },
            children: (0, bt.nb)(tt)
          }, tt)))]
        }), Lp && (0, Ct.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Ct.jsx)(ot.b, {})
        }), Vt && (0, Ct.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ht("studio:failedToLoadLeaderboard")
        }), Rp && (0, Ct.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ht("studio:leaderboardEmpty")
        }), !Lp && !Vt && !Rp && (0, Ct.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Ct.jsx)(qt.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: ht("general:game")
            }, {
              key: "owner",
              header: ht("general:owner")
            }, ...null === Nt ? [{
              key: "category",
              header: ht("general:category")
            }] : [], ...Et ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: ht("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: ht("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: ht("studio:leaderboardSessionsPerPlayer")
            }, ...Jt ? [] : [{
              key: "ccu",
              header: ht("studio:metricCcu")
            }], {
              key: "favourites",
              header: ht("general:favourites")
            }],
            rows: hp,
            getRowKey: tt => tt.key,
            renderRow: tt => (0, Ct.jsxs)("tr", {
              onClick: () => {
                Rt(tt.url)
              },
              children: [(0, Ct.jsx)(Pt, {
                position: tt.position
              }), (0, Ct.jsx)("td", {
                children: (0, Ct.jsx)(Bt.h, {
                  thumbnail: tt.thumbnail,
                  name: tt.name
                })
              }), (0, Ct.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === tt.owner && "-", null !== tt.owner && (0, Ct.jsx)(ft.d, {
                  playerSocialPreview: tt.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === Nt && (0, Ct.jsx)("td", {
                children: (0, bt.nb)(tt.category)
              }), Et && (0, Ct.jsx)(Ft, {
                discoverability: tt.discoverability
              }), (0, Ct.jsx)(gt, {
                discoverability: tt.discoverability
              }), !Jt && (0, Ct.jsx)("td", {
                children: null !== tt.ccu ? (0, Gt.N)(tt.ccu) : "-"
              }), (0, Ct.jsx)("td", {
                children: null !== tt.favourites ? (0, Gt.N)(tt.favourites) : "-"
              })]
            })
          })
        }), !Vt && (0, Ct.jsx)(it.b, {
          className: "AnimFadeIn",
          page: wt,
          totalPages: Ap,
          onSetPage: tt => {
            zt({
              scope: Zt,
              category: Nt,
              page: tt
            })
          }
        })]
      })
    }
  },
  7249: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      h: () => At
    });
    var Lt = ht(1874),
      Rt = ht(1504);

    function At(tt) {
      let {
        thumbnail: pt,
        name: ht
      } = tt;
      return (0, Rt.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Rt.jsx)("div", {
          className: "StudioTableThumbnail",
          children: pt
        }), (0, Rt.jsx)("span", {
          className: "StudioTableGameName",
          children: ht
        })]
      })
    }

    function bt(tt) {
      let {
        game: pt
      } = tt;
      return (0, Rt.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Lt.p)(pt),
        alt: ""
      })
    }
  },
  8789: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    const Lt = {
      1: ht(8791),
      2: ht(8798),
      3: ht(8805)
    }
  },
  7243: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1504);

    function Ut(tt) {
      let {
        columns: pt,
        rows: ht,
        getRowKey: Rt,
        renderRow: Ut,
        className: Gt
      } = tt;
      return (0, bt.jsxs)("table", {
        className: At()("Table", Gt),
        children: [(0, bt.jsx)("thead", {
          children: (0, bt.jsx)("tr", {
            children: pt.map((tt => (0, bt.jsx)("th", {
              children: tt.header
            }, tt.key)))
          })
        }), (0, bt.jsx)("tbody", {
          children: ht.map(((tt, pt) => (0, bt.jsx)(Lt.Fragment, {
            children: Ut(tt, pt)
          }, Rt(tt))))
        })]
      })
    }
  },
  7229: () => {},
  8791: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8798: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8805: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);