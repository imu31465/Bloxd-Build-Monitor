export const id = 129;
export const ids = [129];
export const modules = {
  6921: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => wb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1729),
      Sb = Qb(1821),
      rb = Qb(4551),
      fb = Qb(810),
      mb = Qb(4515),
      Ab = Qb(5607),
      Fb = Qb(1569);

    function wb(bb) {
      let {
        game: Lb
      } = bb;
      const Qb = (0, fb.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Yb = (0, mb.g)(Lb, Qb),
        wb = (0, rb.c)(Yb),
        Xb = void 0 !== wb.blurhash;
      return (0, Fb.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [wb.isLoading && !Xb && (0, Fb.jsx)(Sb.c, {
          loaderType: "Secondary"
        }), !wb.failed && (null !== wb.src || Xb) && (0, Fb.jsx)("div", {
          className: Vb()("SchematicImage", Ab.e, {
            SchematicImageFadeIn: wb.fadeIn && !Xb
          }),
          style: (0, Ab.d)(wb),
          children: (0, Fb.jsx)(Ab.b, {
            image: wb
          })
        }), wb.failed && (0, Fb.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Fb.jsx)(Hb.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8521: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => hb
    });
    Qb(6917);
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(430),
      rb = Qb(1360),
      fb = Qb(424),
      mb = Qb(1353),
      Ab = Qb(1477),
      Fb = Qb(1868),
      wb = Qb(5640),
      Xb = Qb(1400),
      Gb = Qb(6921),
      Tb = Qb(4343),
      kb = Qb(1811),
      ib = Qb(6148),
      ab = Qb(6928),
      lb = Qb(1821),
      Nb = Qb(1889),
      sb = Qb(6142),
      xb = Qb(4014),
      zb = Qb(6934),
      Pb = Qb(8409),
      gb = Qb(1916),
      Jb = Qb(1569);
    const eb = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      Kb = 25,
      pb = "scope",
      Mb = "category",
      ob = "customGames";
    const jb = 7,
      Ib = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function Eb(bb) {
      let {
        position: Lb
      } = bb;
      const Qb = Pb.e[Lb];
      return (0, Jb.jsxs)("td", {
        className: Hb()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== Qb,
          [`StudioLeaderboardTopPosition${Lb}`]: void 0 !== Qb
        }),
        children: [void 0 !== Qb && (0, Jb.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: Qb,
          alt: ""
        }), Lb]
      })
    }

    function Ob(bb) {
      let {
        discoverability: Lb
      } = bb;
      const {
        playsPerDay: Qb,
        avgPlaytimeMinutes: Vb,
        retention: Hb
      } = null === Lb ? Ib : (0, wb.m)(Lb);
      return (0, Jb.jsxs)(Yb.Fragment, {
        children: [(0, Jb.jsx)("td", {
          children: null !== Qb ? (0, wb.e)(Qb) : "-"
        }), (0, Jb.jsx)("td", {
          children: null !== Vb ? (0, wb.h)(Vb) : "-"
        }), (0, Jb.jsx)("td", {
          children: null !== Hb ? (0, wb.l)(Hb) : "-"
        })]
      })
    }

    function Bb(bb) {
      let {
        discoverability: Lb
      } = bb;
      return (0, Jb.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === Lb || void 0 === Lb ? void 0 : Lb.engagementScore) ? (0, fb.N)(Math.round(Lb.engagementScore)) : "-"
      })
    }

    function hb() {
      var bb, Lb;
      const {
        t: Qb
      } = (0, Ab.F)(), Vb = (0, Nb.useNavigatePreserveSearch)(), {
        userContext: Hb,
        isUserContextUpdating: Pb
      } = (0, Xb.e)(), Ib = (0, xb.j)(), [hb, tb] = (0, sb.k)(), Cb = (qb = hb.get(pb), eb.some((bb => bb.scope === qb)) ? qb : ob);
      var qb;
      const ub = function(bb) {
          return Sb.W.includes(bb) ? bb : null
        }(hb.get(Mb)),
        cb = (0, sb.e)(hb.get(sb.d)),
        [yb, Wb] = (0, Yb.useState)(null),
        [Db, Ub] = (0, Yb.useState)(!1);

      function Zb(bb) {
        tb((Lb => {
          (0, sb.g)(Lb, pb, bb.scope === ob ? null : bb.scope), (0, sb.g)(Lb, Mb, bb.category), (0, sb.j)(Lb, bb.page)
        }))
      }
      const nb = !Pb && Hb.playerHasRank("developer"),
        vb = nb && "allGames" === Cb,
        Rb = nb && "dormantGames" === Cb;
      (0, Yb.useEffect)((() => {
        if (Pb) return;
        let bb = !1;
        return Wb(null), Ub(!1), Fb.c.getPublishedGamePreviews(Hb, {
          searchQuery: null,
          pageNumber: cb,
          pageSize: Kb,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== ub ? [ub] : [],
          upAndComing: !1,
          dormantGames: Rb,
          sortByEngagementScore: !0,
          firstPartyGameNames: vb ? mb.c : void 0,
          includeOwners: !0
        }).then((Lb => {
          bb || Wb(Lb)
        })).catch((Lb => {
          console.error("Failed to load the studio leaderboard", Lb), bb || Ub(!0)
        })), () => {
          bb = !0
        }
      }), [Pb, vb, Rb, ub, cb, Hb]);
      const db = null !== (bb = null === yb || void 0 === yb ? void 0 : yb.results) && void 0 !== bb ? bb : null,
        bL = function(bb, Lb, Qb) {
          const [Vb, Hb] = (0, Yb.useState)({}), Sb = Qb ? (null !== bb && void 0 !== bb ? bb : []).flatMap((bb => "firstPartyGame" === bb.type ? [(0, rb.e)(bb.gameNameWithVariation, !0)] : [])).join(",") : "", fb = (0, Yb.useMemo)((() => "" === Sb ? [] : Sb.split(",")), [Sb]);
          return (0, Yb.useEffect)((() => {
            if (0 === fb.length) return void Hb({});
            let bb = !1;
            return Fb.c.getGamesByAnalyticsIds(Lb, fb).then((Lb => {
              bb || Hb(Lb)
            })).catch((bb => {
              console.error("Failed to load first party discoverability for the studio leaderboard", bb)
            })), () => {
              bb = !0
            }
          }), [fb, Lb]), Vb
        }(db, Hb, nb),
        LL = null !== db ? function(bb, Lb, Qb, Yb, Vb) {
          return bb.map(((bb, Hb) => {
            var Sb;
            const fb = Yb + Hb + 1;
            if ("customGame" === bb.type) {
              const Lb = bb.preview;
              return {
                key: Lb.schematicId,
                position: fb,
                thumbnail: (0, Jb.jsx)(Gb.d, {
                  game: Lb
                }),
                name: Lb.name,
                owner: bb.owner,
                category: Lb.gameCategory,
                ccu: Lb.ccu,
                favourites: Lb.favourites,
                discoverability: (0, wb.p)(Lb) ? Lb : null,
                url: (0, gb.p)((0, rb.c)(Lb.schematicId))
              }
            }
            const mb = bb.gameNameWithVariation,
              Ab = (0, rb.e)(mb, !0);
            return {
              key: mb,
              position: fb,
              thumbnail: (0, Jb.jsx)(zb.d, {
                game: mb
              }),
              name: (0, gb.o)(mb, Vb),
              owner: null,
              category: (0, gb.g)(mb),
              ccu: (0, xb.c)(mb, Lb),
              favourites: null,
              discoverability: null !== (Sb = Qb[Ab]) && void 0 !== Sb ? Sb : null,
              url: (0, gb.p)(Ab)
            }
          }))
        }(db, Ib, bL, (cb - 1) * Kb, Qb) : [],
        QL = !Db && null === yb,
        YL = !QL && !Db && 0 === LL.length,
        VL = null !== (Lb = null === yb || void 0 === yb ? void 0 : yb.totalPages) && void 0 !== Lb ? Lb : 1;
      return (0, Jb.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Jb.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Jb.jsx)("h1", {
            className: "StudioPageTitle",
            children: Qb("studio:leaderboard")
          })
        }), (0, Jb.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!Rb && (0, Jb.jsx)("div", {
            children: Qb("studio:leaderboardBanner")
          }), Rb && (0, Jb.jsx)("div", {
            children: Qb("studio:leaderboardDormantBanner")
          }), (0, Jb.jsx)("div", {
            children: Qb("studio:leaderboardMetricsBanner", {
              days: jb
            })
          })]
        }), nb && (0, Jb.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: eb.map((bb => (0, Jb.jsx)(kb.ab, {
            active: Cb === bb.scope,
            onClick: () => {
              Zb({
                scope: bb.scope,
                category: ub,
                page: 1
              })
            },
            children: Qb(bb.title)
          }, bb.scope)))
        }), (0, Jb.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Jb.jsx)(kb.ab, {
            active: null === ub,
            onClick: () => {
              Zb({
                scope: Cb,
                category: null,
                page: 1
              })
            },
            children: Qb("studio:leaderboardAllCategories")
          }), Sb.W.map((bb => (0, Jb.jsx)(kb.ab, {
            active: ub === bb,
            onClick: () => {
              Zb({
                scope: Cb,
                category: bb,
                page: 1
              })
            },
            children: (0, Sb.kb)(bb)
          }, bb)))]
        }), QL && (0, Jb.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Jb.jsx)(lb.c, {})
        }), Db && (0, Jb.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Qb("studio:failedToLoadLeaderboard")
        }), YL && (0, Jb.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Qb("studio:leaderboardEmpty")
        }), !QL && !Db && !YL && (0, Jb.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Jb.jsx)(ab.e, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: Qb("general:game")
            }, {
              key: "owner",
              header: Qb("general:owner")
            }, ...null === ub ? [{
              key: "category",
              header: Qb("general:category")
            }] : [], ...nb ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: Qb("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: Qb("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: Qb("studio:leaderboardSessionsPerPlayer")
            }, ...Rb ? [] : [{
              key: "ccu",
              header: Qb("studio:metricCcu")
            }], {
              key: "favourites",
              header: Qb("general:favourites")
            }],
            rows: LL,
            getRowKey: bb => bb.key,
            renderRow: bb => (0, Jb.jsxs)("tr", {
              onClick: () => {
                Vb(bb.url)
              },
              children: [(0, Jb.jsx)(Eb, {
                position: bb.position
              }), (0, Jb.jsx)("td", {
                children: (0, Jb.jsx)(zb.f, {
                  thumbnail: bb.thumbnail,
                  name: bb.name
                })
              }), (0, Jb.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === bb.owner && "-", null !== bb.owner && (0, Jb.jsx)(Tb.f, {
                  playerSocialPreview: bb.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === ub && (0, Jb.jsx)("td", {
                children: (0, Sb.kb)(bb.category)
              }), nb && (0, Jb.jsx)(Bb, {
                discoverability: bb.discoverability
              }), (0, Jb.jsx)(Ob, {
                discoverability: bb.discoverability
              }), !Rb && (0, Jb.jsx)("td", {
                children: null !== bb.ccu ? (0, fb.N)(bb.ccu) : "-"
              }), (0, Jb.jsx)("td", {
                children: null !== bb.favourites ? (0, fb.N)(bb.favourites) : "-"
              })]
            })
          })
        }), !Db && (0, Jb.jsx)(ib.b, {
          className: "AnimFadeIn",
          page: cb,
          totalPages: VL,
          onSetPage: bb => {
            Zb({
              scope: Cb,
              category: ub,
              page: bb
            })
          }
        })]
      })
    }
  },
  6934: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      f: () => Hb
    });
    var Yb = Qb(1916),
      Vb = Qb(1569);

    function Hb(bb) {
      let {
        thumbnail: Lb,
        name: Qb
      } = bb;
      return (0, Vb.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Vb.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Lb
        }), (0, Vb.jsx)("span", {
          className: "StudioTableGameName",
          children: Qb
        })]
      })
    }

    function Sb(bb) {
      let {
        game: Lb
      } = bb;
      return (0, Vb.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Yb.n)(Lb),
        alt: ""
      })
    }
  },
  8409: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    const Yb = {
      1: Qb(8417),
      2: Qb(8421),
      3: Qb(8430)
    }
  },
  6928: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        columns: Lb,
        rows: Qb,
        getRowKey: Vb,
        renderRow: rb,
        className: fb
      } = bb;
      return (0, Sb.jsxs)("table", {
        className: Hb()("Table", fb),
        children: [(0, Sb.jsx)("thead", {
          children: (0, Sb.jsx)("tr", {
            children: Lb.map((bb => (0, Sb.jsx)("th", {
              children: bb.header
            }, bb.key)))
          })
        }), (0, Sb.jsx)("tbody", {
          children: Qb.map(((bb, Lb) => (0, Sb.jsx)(Yb.Fragment, {
            children: rb(bb, Lb)
          }, Vb(bb))))
        })]
      })
    }
  },
  6917: () => {},
  8417: bb => {
    bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8421: bb => {
    bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8430: bb => {
    bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);