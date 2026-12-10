export const id = 134;
export const ids = [134];
export const modules = {
  7069: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1686),
      nf = If(1776),
      Ef = If(4680),
      af = If(799),
      df = If(4649),
      sf = If(5861),
      Df = If(1474);

    function zf(ff) {
      let {
        game: tf
      } = ff;
      const If = (0, af.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bf = (0, df.f)(tf, If),
        zf = (0, Ef.f)(bf),
        uf = void 0 !== zf.blurhash;
      return (0, Df.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [zf.isLoading && !uf && (0, Df.jsx)(nf.d, {
          loaderType: "Secondary"
        }), !zf.failed && (null !== zf.src || uf) && (0, Df.jsx)("div", {
          className: ef()("SchematicImage", sf.g, {
            SchematicImageFadeIn: zf.fadeIn && !uf
          }),
          style: (0, sf.e)(zf),
          children: (0, Df.jsx)(sf.b, {
            image: zf
          })
        }), zf.failed && (0, Df.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Df.jsx)(Lf.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8644: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => hf
    });
    If(7067);
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(440),
      Ef = If(1273),
      af = If(429),
      df = If(1268),
      sf = If(1379),
      Df = If(1827),
      zf = If(5883),
      uf = If(1299),
      Xf = If(7069),
      of = If(4472),
      Cf = If(1768),
      wf = If(6316),
      Uf = If(7078),
      Jf = If(1776),
      rf = If(1845),
      Tf = If(6313),
      Of = If(4172),
      kf = If(7080),
      Kf = If(8533),
      lf = If(1873),
      Bf = If(1474);
    const Qf = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      Yf = 25,
      Af = "scope",
      Sf = "category",
      Vf = "customGames";
    const jf = 7,
      Rf = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function Pf(ff) {
      let {
        position: tf
      } = ff;
      const If = Kf.d[tf];
      return (0, Bf.jsxs)("td", {
        className: Lf()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== If,
          [`StudioLeaderboardTopPosition${tf}`]: void 0 !== If
        }),
        children: [void 0 !== If && (0, Bf.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: If,
          alt: ""
        }), tf]
      })
    }

    function yf(ff) {
      let {
        discoverability: tf
      } = ff;
      const {
        playsPerDay: If,
        avgPlaytimeMinutes: ef,
        retention: Lf
      } = null === tf ? Rf : (0, zf.i)(tf);
      return (0, Bf.jsxs)(bf.Fragment, {
        children: [(0, Bf.jsx)("td", {
          children: null !== If ? (0, zf.c)(If) : "-"
        }), (0, Bf.jsx)("td", {
          children: null !== ef ? (0, zf.d)(ef) : "-"
        }), (0, Bf.jsx)("td", {
          children: null !== Lf ? (0, zf.h)(Lf) : "-"
        })]
      })
    }

    function mf(ff) {
      let {
        discoverability: tf
      } = ff;
      return (0, Bf.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === tf || void 0 === tf ? void 0 : tf.engagementScore) ? (0, af.D)(Math.round(tf.engagementScore)) : "-"
      })
    }

    function hf() {
      var ff, tf;
      const {
        t: If
      } = (0, sf.B)(), ef = (0, rf.useNavigatePreserveSearch)(), {
        userContext: Lf,
        isUserContextUpdating: Kf
      } = (0, uf.c)(), Rf = (0, Of.j)(), [hf, vf] = (0, Tf.l)(), Nf = (Gf = hf.get(Af), Qf.some((ff => ff.scope === Gf)) ? Gf : Vf);
      var Gf;
      const Zf = function(ff) {
          return nf.db.includes(ff) ? ff : null
        }(hf.get(Sf)),
        xf = (0, Tf.e)(hf.get(Tf.b)),
        [Mf, Wf] = (0, bf.useState)(null),
        [qf, gf] = (0, bf.useState)(!1);

      function pf(ff) {
        vf((tf => {
          (0, Tf.i)(tf, Af, ff.scope === Vf ? null : ff.scope), (0, Tf.i)(tf, Sf, ff.category), (0, Tf.k)(tf, ff.page)
        }))
      }
      const Ff = !Kf && Lf.playerHasRank("developer"),
        Hf = Ff && "allGames" === Nf,
        ft = Ff && "dormantGames" === Nf;
      (0, bf.useEffect)((() => {
        if (Kf) return;
        let ff = !1;
        return Wf(null), gf(!1), Df.d.getPublishedGamePreviews(Lf, {
          searchQuery: null,
          pageNumber: xf,
          pageSize: Yf,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Zf ? [Zf] : [],
          upAndComing: !1,
          dormantGames: ft,
          sortByEngagementScore: !0,
          firstPartyGameNames: Hf ? df.c : void 0,
          includeOwners: !0
        }).then((tf => {
          ff || Wf(tf)
        })).catch((tf => {
          console.error("Failed to load the studio leaderboard", tf), ff || gf(!0)
        })), () => {
          ff = !0
        }
      }), [Kf, Hf, ft, Zf, xf, Lf]);
      const tt = null !== (ff = null === Mf || void 0 === Mf ? void 0 : Mf.results) && void 0 !== ff ? ff : null,
        It = function(ff, tf, If) {
          const [ef, Lf] = (0, bf.useState)({}), nf = If ? (null !== ff && void 0 !== ff ? ff : []).flatMap((ff => "firstPartyGame" === ff.type ? [(0, Ef.h)(ff.gameNameWithVariation, !0)] : [])).join(",") : "", af = (0, bf.useMemo)((() => "" === nf ? [] : nf.split(",")), [nf]);
          return (0, bf.useEffect)((() => {
            if (0 === af.length) return void Lf({});
            let ff = !1;
            return Df.d.getGamesByAnalyticsIds(tf, af).then((tf => {
              ff || Lf(tf)
            })).catch((ff => {
              console.error("Failed to load first party discoverability for the studio leaderboard", ff)
            })), () => {
              ff = !0
            }
          }), [af, tf]), ef
        }(tt, Lf, Ff),
        bt = null !== tt ? function(ff, tf, If, bf, ef) {
          return ff.map(((ff, Lf) => {
            var nf;
            const af = bf + Lf + 1;
            if ("customGame" === ff.type) {
              const tf = ff.preview;
              return {
                key: tf.schematicId,
                position: af,
                thumbnail: (0, Bf.jsx)(Xf.e, {
                  game: tf
                }),
                name: tf.name,
                owner: ff.owner,
                category: tf.gameCategory,
                ccu: tf.ccu,
                favourites: tf.favourites,
                discoverability: (0, zf.j)(tf) ? tf : null,
                url: (0, lf.t)((0, Ef.e)(tf.schematicId))
              }
            }
            const df = ff.gameNameWithVariation,
              sf = (0, Ef.h)(df, !0);
            return {
              key: df,
              position: af,
              thumbnail: (0, Bf.jsx)(kf.b, {
                game: df
              }),
              name: (0, lf.s)(df, ef),
              owner: null,
              category: (0, lf.g)(df),
              ccu: (0, Of.e)(df, tf),
              favourites: null,
              discoverability: null !== (nf = If[sf]) && void 0 !== nf ? nf : null,
              url: (0, lf.t)(sf)
            }
          }))
        }(tt, Rf, It, (xf - 1) * Yf, If) : [],
        et = !qf && null === Mf,
        Lt = !et && !qf && 0 === bt.length,
        nt = null !== (tf = null === Mf || void 0 === Mf ? void 0 : Mf.totalPages) && void 0 !== tf ? tf : 1;
      return (0, Bf.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Bf.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Bf.jsx)("h1", {
            className: "StudioPageTitle",
            children: If("studio:leaderboard")
          })
        }), (0, Bf.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!ft && (0, Bf.jsx)("div", {
            children: If("studio:leaderboardBanner")
          }), ft && (0, Bf.jsx)("div", {
            children: If("studio:leaderboardDormantBanner")
          }), (0, Bf.jsx)("div", {
            children: If("studio:leaderboardMetricsBanner", {
              days: jf
            })
          })]
        }), Ff && (0, Bf.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: Qf.map((ff => (0, Bf.jsx)(Cf.db, {
            active: Nf === ff.scope,
            onClick: () => {
              pf({
                scope: ff.scope,
                category: Zf,
                page: 1
              })
            },
            children: If(ff.title)
          }, ff.scope)))
        }), (0, Bf.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Bf.jsx)(Cf.db, {
            active: null === Zf,
            onClick: () => {
              pf({
                scope: Nf,
                category: null,
                page: 1
              })
            },
            children: If("studio:leaderboardAllCategories")
          }), nf.db.map((ff => (0, Bf.jsx)(Cf.db, {
            active: Zf === ff,
            onClick: () => {
              pf({
                scope: Nf,
                category: ff,
                page: 1
              })
            },
            children: (0, nf.pb)(ff)
          }, ff)))]
        }), et && (0, Bf.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Bf.jsx)(Jf.d, {})
        }), qf && (0, Bf.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: If("studio:failedToLoadLeaderboard")
        }), Lt && (0, Bf.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: If("studio:leaderboardEmpty")
        }), !et && !qf && !Lt && (0, Bf.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Bf.jsx)(Uf.d, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: If("general:game")
            }, {
              key: "owner",
              header: If("general:owner")
            }, ...null === Zf ? [{
              key: "category",
              header: If("general:category")
            }] : [], ...Ff ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: If("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: If("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: If("studio:leaderboardSessionsPerPlayer")
            }, ...ft ? [] : [{
              key: "ccu",
              header: If("studio:metricCcu")
            }], {
              key: "favourites",
              header: If("general:favourites")
            }],
            rows: bt,
            getRowKey: ff => ff.key,
            renderRow: ff => (0, Bf.jsxs)("tr", {
              onClick: () => {
                ef(ff.url)
              },
              children: [(0, Bf.jsx)(Pf, {
                position: ff.position
              }), (0, Bf.jsx)("td", {
                children: (0, Bf.jsx)(kf.d, {
                  thumbnail: ff.thumbnail,
                  name: ff.name
                })
              }), (0, Bf.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === ff.owner && "-", null !== ff.owner && (0, Bf.jsx)(of.e, {
                  playerSocialPreview: ff.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === Zf && (0, Bf.jsx)("td", {
                children: (0, nf.pb)(ff.category)
              }), Ff && (0, Bf.jsx)(mf, {
                discoverability: ff.discoverability
              }), (0, Bf.jsx)(yf, {
                discoverability: ff.discoverability
              }), !ft && (0, Bf.jsx)("td", {
                children: null !== ff.ccu ? (0, af.D)(ff.ccu) : "-"
              }), (0, Bf.jsx)("td", {
                children: null !== ff.favourites ? (0, af.D)(ff.favourites) : "-"
              })]
            })
          })
        }), !qf && (0, Bf.jsx)(wf.b, {
          className: "AnimFadeIn",
          page: xf,
          totalPages: nt,
          onSetPage: ff => {
            pf({
              scope: Nf,
              category: Zf,
              page: ff
            })
          }
        })]
      })
    }
  },
  7080: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      d: () => Lf
    });
    var bf = If(1873),
      ef = If(1474);

    function Lf(ff) {
      let {
        thumbnail: tf,
        name: If
      } = ff;
      return (0, ef.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, ef.jsx)("div", {
          className: "StudioTableThumbnail",
          children: tf
        }), (0, ef.jsx)("span", {
          className: "StudioTableGameName",
          children: If
        })]
      })
    }

    function nf(ff) {
      let {
        game: tf
      } = ff;
      return (0, ef.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, bf.o)(tf),
        alt: ""
      })
    }
  },
  8533: (ff, tf, If) => {
    If.d(tf, {
      d: () => bf
    });
    const bf = {
      1: If(8539),
      2: If(8541),
      3: If(8543)
    }
  },
  7078: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(1474);

    function Ef(ff) {
      let {
        columns: tf,
        rows: If,
        getRowKey: ef,
        renderRow: Ef,
        className: af
      } = ff;
      return (0, nf.jsxs)("table", {
        className: Lf()("Table", af),
        children: [(0, nf.jsx)("thead", {
          children: (0, nf.jsx)("tr", {
            children: tf.map((ff => (0, nf.jsx)("th", {
              children: ff.header
            }, ff.key)))
          })
        }), (0, nf.jsx)("tbody", {
          children: If.map(((ff, tf) => (0, nf.jsx)(bf.Fragment, {
            children: Ef(ff, tf)
          }, ef(ff))))
        })]
      })
    }
  },
  7067: () => {},
  8539: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8541: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8543: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);