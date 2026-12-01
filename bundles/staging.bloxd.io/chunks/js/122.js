export const id = 122;
export const ids = [122];
export const modules = {
  6169: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1554),
      Cr = tr(1548),
      br = tr(5098),
      kr = tr(144),
      Sr = tr(5142),
      Rr = tr(5129),
      Nr = tr(1423);

    function yr(rr) {
      let {
        game: Lr
      } = rr;
      const tr = (0, kr.is99NightsCrazyGamesBundle)() ? "large" : "small",
        pr = (0, Sr.h)(Lr, tr),
        yr = (0, br.g)(pr),
        qr = void 0 !== yr.blurhash;
      return (0, Nr.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [yr.isLoading && !qr && (0, Nr.jsx)(Cr.e, {
          loaderType: "Secondary"
        }), !yr.failed && (null !== yr.src || qr) && (0, Nr.jsx)("div", {
          className: sr()("SchematicImage", Rr.i, {
            SchematicImageFadeIn: yr.fadeIn && !qr
          }),
          style: (0, Rr.e)(yr),
          children: (0, Nr.jsx)(Rr.d, {
            image: yr
          })
        }), yr.failed && (0, Nr.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Nr.jsx)(Kr.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7783: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => Pr
    });
    tr(6160);
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(375),
      br = tr(1201),
      kr = tr(1362),
      Sr = tr(1187),
      Rr = tr(1317),
      Nr = tr(1716),
      yr = tr(5149),
      qr = tr(1239),
      Br = tr(6169),
      ar = tr(3947),
      er = tr(1678),
      Zr = tr(5710),
      vr = tr(6175),
      wr = tr(1548),
      xr = tr(1735),
      jr = tr(5704),
      gr = tr(3803),
      cr = tr(6181),
      lr = tr(7676),
      fr = tr(1762),
      ur = tr(1423);
    const Hr = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      Er = 25,
      Yr = "scope",
      Fr = "category",
      ir = "customGames";
    const nr = 7,
      Dr = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function Tr(rr) {
      let {
        position: Lr
      } = rr;
      const tr = lr.d[Lr];
      return (0, ur.jsxs)("td", {
        className: Kr()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== tr,
          [`StudioLeaderboardTopPosition${Lr}`]: void 0 !== tr
        }),
        children: [void 0 !== tr && (0, ur.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: tr,
          alt: ""
        }), Lr]
      })
    }

    function Jr(rr) {
      let {
        discoverability: Lr
      } = rr;
      const {
        playsPerDay: tr,
        avgPlaytimeMinutes: sr,
        retention: Kr
      } = null === Lr ? Dr : (0, yr.i)(Lr);
      return (0, ur.jsxs)(pr.Fragment, {
        children: [(0, ur.jsx)("td", {
          children: null !== tr ? (0, yr.b)(tr) : "-"
        }), (0, ur.jsx)("td", {
          children: null !== sr ? (0, yr.d)(sr) : "-"
        }), (0, ur.jsx)("td", {
          children: null !== Kr ? (0, yr.e)(Kr) : "-"
        })]
      })
    }

    function Wr(rr) {
      let {
        discoverability: Lr
      } = rr;
      return (0, ur.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === Lr || void 0 === Lr ? void 0 : Lr.engagementScore) ? (0, kr.M)(Math.round(Lr.engagementScore)) : "-"
      })
    }

    function Pr() {
      var rr, Lr;
      const {
        t: tr
      } = (0, Rr.z)(), sr = (0, xr.useNavigatePreserveSearch)(), {
        userContext: Kr,
        isUserContextUpdating: lr
      } = (0, qr.b)(), Dr = (0, gr.n)(), [Pr, or] = (0, jr.n)(), Or = (Ar = Pr.get(Yr), Hr.some((rr => rr.scope === Ar)) ? Ar : ir);
      var Ar;
      const dr = function(rr) {
          return Cr.Y.includes(rr) ? rr : null
        }(Pr.get(Fr)),
        Ir = (0, jr.f)(Pr.get(jr.b)),
        [Xr, Mr] = (0, pr.useState)(null),
        [hr, mr] = (0, pr.useState)(!1);

      function Gr(rr) {
        or((Lr => {
          (0, jr.j)(Lr, Yr, rr.scope === ir ? null : rr.scope), (0, jr.j)(Lr, Fr, rr.category), (0, jr.m)(Lr, rr.page)
        }))
      }
      const Qr = !lr && Kr.playerHasRank("developer"),
        Vr = Qr && "allGames" === Or,
        zr = Qr && "dormantGames" === Or;
      (0, pr.useEffect)((() => {
        if (lr) return;
        let rr = !1;
        return Mr(null), mr(!1), Nr.c.getPublishedGamePreviews(Kr, {
          searchQuery: null,
          pageNumber: Ir,
          pageSize: Er,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== dr ? [dr] : [],
          upAndComing: !1,
          dormantGames: zr,
          sortByEngagementScore: !0,
          firstPartyGameNames: Vr ? Sr.b : void 0,
          includeOwners: !0
        }).then((Lr => {
          rr || Mr(Lr)
        })).catch((Lr => {
          console.error("Failed to load the studio leaderboard", Lr), rr || mr(!0)
        })), () => {
          rr = !0
        }
      }), [lr, Vr, zr, dr, Ir, Kr]);
      const Ur = null !== (rr = null === Xr || void 0 === Xr ? void 0 : Xr.results) && void 0 !== rr ? rr : null,
        rL = function(rr, Lr, tr) {
          const [sr, Kr] = (0, pr.useState)({}), Cr = tr ? (null !== rr && void 0 !== rr ? rr : []).flatMap((rr => "firstPartyGame" === rr.type ? [(0, br.d)(rr.gameNameWithVariation, !0)] : [])).join(",") : "", kr = (0, pr.useMemo)((() => "" === Cr ? [] : Cr.split(",")), [Cr]);
          return (0, pr.useEffect)((() => {
            if (0 === kr.length) return void Kr({});
            let rr = !1;
            return Nr.c.getGamesByAnalyticsIds(Lr, kr).then((Lr => {
              rr || Kr(Lr)
            })).catch((rr => {
              console.error("Failed to load first party discoverability for the studio leaderboard", rr)
            })), () => {
              rr = !0
            }
          }), [kr, Lr]), sr
        }(Ur, Kr, Qr),
        LL = null !== Ur ? function(rr, Lr, tr, pr, sr) {
          return rr.map(((rr, Kr) => {
            var Cr;
            const kr = pr + Kr + 1;
            if ("customGame" === rr.type) {
              const Lr = rr.preview;
              return {
                key: Lr.schematicId,
                position: kr,
                thumbnail: (0, ur.jsx)(Br.b, {
                  game: Lr
                }),
                name: Lr.name,
                owner: rr.owner,
                category: Lr.gameCategory,
                ccu: Lr.ccu,
                favourites: Lr.favourites,
                discoverability: (0, yr.m)(Lr) ? Lr : null,
                url: (0, fr.t)((0, br.b)(Lr.schematicId))
              }
            }
            const Sr = rr.gameNameWithVariation,
              Rr = (0, br.d)(Sr, !0);
            return {
              key: Sr,
              position: kr,
              thumbnail: (0, ur.jsx)(cr.b, {
                game: Sr
              }),
              name: (0, fr.s)(Sr, sr),
              owner: null,
              category: (0, fr.k)(Sr),
              ccu: (0, gr.c)(Sr, Lr),
              favourites: null,
              discoverability: null !== (Cr = tr[Rr]) && void 0 !== Cr ? Cr : null,
              url: (0, fr.t)(Rr)
            }
          }))
        }(Ur, Dr, rL, (Ir - 1) * Er, tr) : [],
        tL = !hr && null === Xr,
        pL = !tL && !hr && 0 === LL.length,
        sL = null !== (Lr = null === Xr || void 0 === Xr ? void 0 : Xr.totalPages) && void 0 !== Lr ? Lr : 1;
      return (0, ur.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, ur.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, ur.jsx)("h1", {
            className: "StudioPageTitle",
            children: tr("studio:leaderboard")
          })
        }), (0, ur.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!zr && (0, ur.jsx)("div", {
            children: tr("studio:leaderboardBanner")
          }), zr && (0, ur.jsx)("div", {
            children: tr("studio:leaderboardDormantBanner")
          }), (0, ur.jsx)("div", {
            children: tr("studio:leaderboardMetricsBanner", {
              days: nr
            })
          })]
        }), Qr && (0, ur.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: Hr.map((rr => (0, ur.jsx)(er.I, {
            active: Or === rr.scope,
            onClick: () => {
              Gr({
                scope: rr.scope,
                category: dr,
                page: 1
              })
            },
            children: tr(rr.title)
          }, rr.scope)))
        }), (0, ur.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, ur.jsx)(er.I, {
            active: null === dr,
            onClick: () => {
              Gr({
                scope: Or,
                category: null,
                page: 1
              })
            },
            children: tr("studio:leaderboardAllCategories")
          }), Cr.Y.map((rr => (0, ur.jsx)(er.I, {
            active: dr === rr,
            onClick: () => {
              Gr({
                scope: Or,
                category: rr,
                page: 1
              })
            },
            children: (0, Cr.hb)(rr)
          }, rr)))]
        }), tL && (0, ur.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, ur.jsx)(wr.e, {})
        }), hr && (0, ur.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: tr("studio:failedToLoadLeaderboard")
        }), pL && (0, ur.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: tr("studio:leaderboardEmpty")
        }), !tL && !hr && !pL && (0, ur.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, ur.jsx)(vr.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: tr("general:game")
            }, {
              key: "owner",
              header: tr("general:owner")
            }, ...null === dr ? [{
              key: "category",
              header: tr("general:category")
            }] : [], ...Qr ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: tr("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: tr("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: tr("studio:leaderboardSessionsPerPlayer")
            }, ...zr ? [] : [{
              key: "ccu",
              header: tr("studio:metricCcu")
            }], {
              key: "favourites",
              header: tr("general:favourites")
            }],
            rows: LL,
            getRowKey: rr => rr.key,
            renderRow: rr => (0, ur.jsxs)("tr", {
              onClick: () => {
                sr(rr.url)
              },
              children: [(0, ur.jsx)(Tr, {
                position: rr.position
              }), (0, ur.jsx)("td", {
                children: (0, ur.jsx)(cr.e, {
                  thumbnail: rr.thumbnail,
                  name: rr.name
                })
              }), (0, ur.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === rr.owner && "-", null !== rr.owner && (0, ur.jsx)(ar.i, {
                  playerSocialPreview: rr.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === dr && (0, ur.jsx)("td", {
                children: (0, Cr.hb)(rr.category)
              }), Qr && (0, ur.jsx)(Wr, {
                discoverability: rr.discoverability
              }), (0, ur.jsx)(Jr, {
                discoverability: rr.discoverability
              }), !zr && (0, ur.jsx)("td", {
                children: null !== rr.ccu ? (0, kr.M)(rr.ccu) : "-"
              }), (0, ur.jsx)("td", {
                children: null !== rr.favourites ? (0, kr.M)(rr.favourites) : "-"
              })]
            })
          })
        }), !hr && (0, ur.jsx)(Zr.d, {
          className: "AnimFadeIn",
          page: Ir,
          totalPages: sL,
          onSetPage: rr => {
            Gr({
              scope: Or,
              category: dr,
              page: rr
            })
          }
        })]
      })
    }
  },
  6181: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      e: () => Kr
    });
    var pr = tr(1762),
      sr = tr(1423);

    function Kr(rr) {
      let {
        thumbnail: Lr,
        name: tr
      } = rr;
      return (0, sr.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, sr.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Lr
        }), (0, sr.jsx)("span", {
          className: "StudioTableGameName",
          children: tr
        })]
      })
    }

    function Cr(rr) {
      let {
        game: Lr
      } = rr;
      return (0, sr.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, pr.o)(Lr),
        alt: ""
      })
    }
  },
  7676: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr
    });
    const pr = {
      1: tr(7683),
      2: tr(7691),
      3: tr(7696)
    }
  },
  6175: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(1423);

    function br(rr) {
      let {
        columns: Lr,
        rows: tr,
        getRowKey: sr,
        renderRow: br,
        className: kr
      } = rr;
      return (0, Cr.jsxs)("table", {
        className: Kr()("Table", kr),
        children: [(0, Cr.jsx)("thead", {
          children: (0, Cr.jsx)("tr", {
            children: Lr.map((rr => (0, Cr.jsx)("th", {
              children: rr.header
            }, rr.key)))
          })
        }), (0, Cr.jsx)("tbody", {
          children: tr.map(((rr, Lr) => (0, Cr.jsx)(pr.Fragment, {
            children: br(rr, Lr)
          }, sr(rr))))
        })]
      })
    }
  },
  6160: () => {},
  7683: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  7691: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  7696: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);