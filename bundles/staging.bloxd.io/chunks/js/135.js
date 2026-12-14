export const id = 135;
export const ids = [135];
export const modules = {
  7537: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1875),
      Op = gp(1962),
      Dp = gp(5043),
      ap = gp(848),
      Bp = gp(4986),
      Ip = gp(6288),
      lp = gp(1620);

    function bp(pp) {
      let {
        game: op
      } = pp;
      const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Zp = (0, Bp.f)(op, gp),
        bp = (0, Dp.c)(Zp),
        jp = void 0 !== bp.blurhash;
      return (0, lp.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [bp.isLoading && !jp && (0, lp.jsx)(Op.d, {
          loaderType: "Secondary"
        }), !bp.failed && (null !== bp.src || jp) && (0, lp.jsx)("div", {
          className: Tp()("SchematicImage", Ip.j, {
            SchematicImageFadeIn: bp.fadeIn && !jp
          }),
          style: (0, Ip.f)(bp),
          children: (0, lp.jsx)(Ip.c, {
            image: bp
          })
        }), bp.failed && (0, lp.jsx)("div", {
          className: "SchematicImageError",
          children: (0, lp.jsx)(zp.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9152: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Gp
    });
    gp(7529);
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(432),
      Dp = gp(1362),
      ap = gp(421),
      Bp = gp(1355),
      Ip = gp(1521),
      lp = gp(2011),
      bp = gp(6313),
      jp = gp(1437),
      qp = gp(7537),
      Cp = gp(4782),
      ip = gp(1954),
      Up = gp(6697),
      rp = gp(7539),
      dp = gp(1962),
      Vp = gp(2023),
      vp = gp(6694),
      Sp = gp(4429),
      Rp = gp(7541),
      Fp = gp(9012),
      Ap = gp(2050),
      yp = gp(1620);
    const sp = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      Jp = 25,
      Lp = "scope",
      kp = "category",
      Mp = "customGames";
    const np = 7,
      Xp = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function mp(pp) {
      let {
        position: op
      } = pp;
      const gp = Fp.e[op];
      return (0, yp.jsxs)("td", {
        className: zp()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== gp,
          [`StudioLeaderboardTopPosition${op}`]: void 0 !== gp
        }),
        children: [void 0 !== gp && (0, yp.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: gp,
          alt: ""
        }), op]
      })
    }

    function Wp(pp) {
      let {
        discoverability: op
      } = pp;
      const {
        playsPerDay: gp,
        avgPlaytimeMinutes: Tp,
        retention: zp
      } = null === op ? Xp : (0, bp.g)(op);
      return (0, yp.jsxs)(Zp.Fragment, {
        children: [(0, yp.jsx)("td", {
          children: null !== gp ? (0, bp.b)(gp) : "-"
        }), (0, yp.jsx)("td", {
          children: null !== Tp ? (0, bp.c)(Tp) : "-"
        }), (0, yp.jsx)("td", {
          children: null !== zp ? (0, bp.f)(zp) : "-"
        })]
      })
    }

    function cp(pp) {
      let {
        discoverability: op
      } = pp;
      return (0, yp.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === op || void 0 === op ? void 0 : op.engagementScore) ? (0, ap.H)(Math.round(op.engagementScore)) : "-"
      })
    }

    function Gp() {
      var pp, op;
      const {
        t: gp
      } = (0, Ip.D)(), Tp = (0, Vp.useNavigatePreserveSearch)(), {
        userContext: zp,
        isUserContextUpdating: Fp
      } = (0, jp.d)(), Xp = (0, Sp.u)(), [Gp, wp] = (0, vp.i)(), Pp = (Hp = Gp.get(Lp), sp.some((pp => pp.scope === Hp)) ? Hp : Mp);
      var Hp;
      const Yp = function(pp) {
          return Op.V.includes(pp) ? pp : null
        }(Gp.get(kp)),
        xp = (0, vp.e)(Gp.get(vp.c)),
        [Qp, Ep] = (0, Zp.useState)(null),
        [hp, tp] = (0, Zp.useState)(!1);

      function ep(pp) {
        wp((op => {
          (0, vp.f)(op, Lp, pp.scope === Mp ? null : pp.scope), (0, vp.f)(op, kp, pp.category), (0, vp.h)(op, pp.page)
        }))
      }
      const fp = !Fp && zp.playerHasRank("developer"),
        Kp = fp && "allGames" === Pp,
        Np = fp && "dormantGames" === Pp;
      (0, Zp.useEffect)((() => {
        if (Fp) return;
        let pp = !1;
        return Ep(null), tp(!1), lp.d.getPublishedGamePreviews(zp, {
          searchQuery: null,
          pageNumber: xp,
          pageSize: Jp,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Yp ? [Yp] : [],
          upAndComing: !1,
          dormantGames: Np,
          sortByEngagementScore: !0,
          firstPartyGameNames: Kp ? Bp.d : void 0,
          includeOwners: !0
        }).then((op => {
          pp || Ep(op)
        })).catch((op => {
          console.error("Failed to load the studio leaderboard", op), pp || tp(!0)
        })), () => {
          pp = !0
        }
      }), [Fp, Kp, Np, Yp, xp, zp]);
      const po = null !== (pp = null === Qp || void 0 === Qp ? void 0 : Qp.results) && void 0 !== pp ? pp : null,
        oo = function(pp, op, gp) {
          const [Tp, zp] = (0, Zp.useState)({}), Op = gp ? (null !== pp && void 0 !== pp ? pp : []).flatMap((pp => "firstPartyGame" === pp.type ? [(0, Dp.e)(pp.gameNameWithVariation, !0)] : [])).join(",") : "", ap = (0, Zp.useMemo)((() => "" === Op ? [] : Op.split(",")), [Op]);
          return (0, Zp.useEffect)((() => {
            if (0 === ap.length) return void zp({});
            let pp = !1;
            return lp.d.getGamesByAnalyticsIds(op, ap).then((op => {
              pp || zp(op)
            })).catch((pp => {
              console.error("Failed to load first party discoverability for the studio leaderboard", pp)
            })), () => {
              pp = !0
            }
          }), [ap, op]), Tp
        }(po, zp, fp),
        go = null !== po ? function(pp, op, gp, Zp, Tp) {
          return pp.map(((pp, zp) => {
            var Op;
            const ap = Zp + zp + 1;
            if ("customGame" === pp.type) {
              const op = pp.preview;
              return {
                key: op.schematicId,
                position: ap,
                thumbnail: (0, yp.jsx)(qp.e, {
                  game: op
                }),
                name: op.name,
                owner: pp.owner,
                category: op.gameCategory,
                ccu: op.ccu,
                favourites: op.favourites,
                discoverability: (0, bp.k)(op) ? op : null,
                url: (0, Ap.q)((0, Dp.c)(op.schematicId))
              }
            }
            const Bp = pp.gameNameWithVariation,
              Ip = (0, Dp.e)(Bp, !0);
            return {
              key: Bp,
              position: ap,
              thumbnail: (0, yp.jsx)(Rp.e, {
                game: Bp
              }),
              name: (0, Ap.p)(Bp, Tp),
              owner: null,
              category: (0, Ap.g)(Bp),
              ccu: (0, Sp.e)(Bp, op),
              favourites: null,
              discoverability: null !== (Op = gp[Ip]) && void 0 !== Op ? Op : null,
              url: (0, Ap.q)(Ip)
            }
          }))
        }(po, Xp, oo, (xp - 1) * Jp, gp) : [],
        Zo = !hp && null === Qp,
        To = !Zo && !hp && 0 === go.length,
        zo = null !== (op = null === Qp || void 0 === Qp ? void 0 : Qp.totalPages) && void 0 !== op ? op : 1;
      return (0, yp.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, yp.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, yp.jsx)("h1", {
            className: "StudioPageTitle",
            children: gp("studio:leaderboard")
          })
        }), (0, yp.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!Np && (0, yp.jsx)("div", {
            children: gp("studio:leaderboardBanner")
          }), Np && (0, yp.jsx)("div", {
            children: gp("studio:leaderboardDormantBanner")
          }), (0, yp.jsx)("div", {
            children: gp("studio:leaderboardMetricsBanner", {
              days: np
            })
          })]
        }), fp && (0, yp.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: sp.map((pp => (0, yp.jsx)(ip.Y, {
            active: Pp === pp.scope,
            onClick: () => {
              ep({
                scope: pp.scope,
                category: Yp,
                page: 1
              })
            },
            children: gp(pp.title)
          }, pp.scope)))
        }), (0, yp.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, yp.jsx)(ip.Y, {
            active: null === Yp,
            onClick: () => {
              ep({
                scope: Pp,
                category: null,
                page: 1
              })
            },
            children: gp("studio:leaderboardAllCategories")
          }), Op.V.map((pp => (0, yp.jsx)(ip.Y, {
            active: Yp === pp,
            onClick: () => {
              ep({
                scope: Pp,
                category: pp,
                page: 1
              })
            },
            children: (0, Op.fb)(pp)
          }, pp)))]
        }), Zo && (0, yp.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, yp.jsx)(dp.d, {})
        }), hp && (0, yp.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: gp("studio:failedToLoadLeaderboard")
        }), To && (0, yp.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: gp("studio:leaderboardEmpty")
        }), !Zo && !hp && !To && (0, yp.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, yp.jsx)(rp.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: gp("general:game")
            }, {
              key: "owner",
              header: gp("general:owner")
            }, ...null === Yp ? [{
              key: "category",
              header: gp("general:category")
            }] : [], ...fp ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: gp("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: gp("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: gp("studio:leaderboardSessionsPerPlayer")
            }, ...Np ? [] : [{
              key: "ccu",
              header: gp("studio:metricCcu")
            }], {
              key: "favourites",
              header: gp("general:favourites")
            }],
            rows: go,
            getRowKey: pp => pp.key,
            renderRow: pp => (0, yp.jsxs)("tr", {
              onClick: () => {
                Tp(pp.url)
              },
              children: [(0, yp.jsx)(mp, {
                position: pp.position
              }), (0, yp.jsx)("td", {
                children: (0, yp.jsx)(Rp.h, {
                  thumbnail: pp.thumbnail,
                  name: pp.name
                })
              }), (0, yp.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === pp.owner && "-", null !== pp.owner && (0, yp.jsx)(Cp.g, {
                  playerSocialPreview: pp.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === Yp && (0, yp.jsx)("td", {
                children: (0, Op.fb)(pp.category)
              }), fp && (0, yp.jsx)(cp, {
                discoverability: pp.discoverability
              }), (0, yp.jsx)(Wp, {
                discoverability: pp.discoverability
              }), !Np && (0, yp.jsx)("td", {
                children: null !== pp.ccu ? (0, ap.H)(pp.ccu) : "-"
              }), (0, yp.jsx)("td", {
                children: null !== pp.favourites ? (0, ap.H)(pp.favourites) : "-"
              })]
            })
          })
        }), !hp && (0, yp.jsx)(Up.b, {
          className: "AnimFadeIn",
          page: xp,
          totalPages: zo,
          onSetPage: pp => {
            ep({
              scope: Pp,
              category: Yp,
              page: pp
            })
          }
        })]
      })
    }
  },
  7541: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op,
      h: () => zp
    });
    var Zp = gp(2050),
      Tp = gp(1620);

    function zp(pp) {
      let {
        thumbnail: op,
        name: gp
      } = pp;
      return (0, Tp.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Tp.jsx)("div", {
          className: "StudioTableThumbnail",
          children: op
        }), (0, Tp.jsx)("span", {
          className: "StudioTableGameName",
          children: gp
        })]
      })
    }

    function Op(pp) {
      let {
        game: op
      } = pp;
      return (0, Tp.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Zp.o)(op),
        alt: ""
      })
    }
  },
  9012: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp
    });
    const Zp = {
      1: gp(9020),
      2: gp(9028),
      3: gp(9031)
    }
  },
  7539: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1620);

    function Dp(pp) {
      let {
        columns: op,
        rows: gp,
        getRowKey: Tp,
        renderRow: Dp,
        className: ap
      } = pp;
      return (0, Op.jsxs)("table", {
        className: zp()("Table", ap),
        children: [(0, Op.jsx)("thead", {
          children: (0, Op.jsx)("tr", {
            children: op.map((pp => (0, Op.jsx)("th", {
              children: pp.header
            }, pp.key)))
          })
        }), (0, Op.jsx)("tbody", {
          children: gp.map(((pp, op) => (0, Op.jsx)(Zp.Fragment, {
            children: Dp(pp, op)
          }, Tp(pp))))
        })]
      })
    }
  },
  7529: () => {},
  9020: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9028: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9031: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);