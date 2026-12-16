export const id = 145;
export const ids = [145];
export const modules = {
  7903: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1853),
      jw = Uw(1951),
      pw = Uw(5190),
      ow = Uw(868),
      Lw = Uw(5130),
      Kw = Uw(6469),
      tw = Uw(1428);

    function ew(ww) {
      let {
        game: Pw
      } = ww;
      const Uw = (0, ow.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Fw = (0, Lw.h)(Pw, Uw),
        ew = (0, pw.h)(Fw),
        Qw = void 0 !== ew.blurhash;
      return (0, tw.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ew.isLoading && !Qw && (0, tw.jsx)(jw.d, {
          loaderType: "Secondary"
        }), !ew.failed && (null !== ew.src || Qw) && (0, tw.jsx)("div", {
          className: Dw()("SchematicImage", Kw.g, {
            SchematicImageFadeIn: ew.fadeIn && !Qw
          }),
          style: (0, Kw.f)(ew),
          children: (0, tw.jsx)(Kw.e, {
            image: ew
          })
        }), ew.failed && (0, tw.jsx)("div", {
          className: "SchematicImageError",
          children: (0, tw.jsx)(uw.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9478: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Gw
    });
    Uw(7895);
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(459),
      pw = Uw(1366),
      ow = Uw(448),
      Lw = Uw(1359),
      Kw = Uw(1527),
      tw = Uw(1998),
      ew = Uw(6486),
      Qw = Uw(1455),
      hw = Uw(7903),
      Ew = Uw(4950),
      Zw = Uw(1943),
      gw = Uw(7027),
      Ww = Uw(7910),
      nw = Uw(1951),
      sw = Uw(2014),
      aw = Uw(7023),
      Aw = Uw(4524),
      lw = Uw(7915),
      dw = Uw(9315),
      Hw = Uw(2047),
      qw = Uw(1428);
    const Mw = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      mw = 25,
      fw = "scope",
      Bw = "category",
      zw = "customGames";
    const Yw = 7,
      Sw = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function iw(ww) {
      let {
        position: Pw
      } = ww;
      const Uw = dw.b[Pw];
      return (0, qw.jsxs)("td", {
        className: uw()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== Uw,
          [`StudioLeaderboardTopPosition${Pw}`]: void 0 !== Uw
        }),
        children: [void 0 !== Uw && (0, qw.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: Uw,
          alt: ""
        }), Pw]
      })
    }

    function kw(ww) {
      let {
        discoverability: Pw
      } = ww;
      const {
        playsPerDay: Uw,
        avgPlaytimeMinutes: Dw,
        retention: uw
      } = null === Pw ? Sw : (0, ew.i)(Pw);
      return (0, qw.jsxs)(Fw.Fragment, {
        children: [(0, qw.jsx)("td", {
          children: null !== Uw ? (0, ew.b)(Uw) : "-"
        }), (0, qw.jsx)("td", {
          children: null !== Dw ? (0, ew.f)(Dw) : "-"
        }), (0, qw.jsx)("td", {
          children: null !== uw ? (0, ew.h)(uw) : "-"
        })]
      })
    }

    function xw(ww) {
      let {
        discoverability: Pw
      } = ww;
      return (0, qw.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === Pw || void 0 === Pw ? void 0 : Pw.engagementScore) ? (0, ow.O)(Math.round(Pw.engagementScore)) : "-"
      })
    }

    function Gw() {
      var ww, Pw;
      const {
        t: Uw
      } = (0, Kw.F)(), Dw = (0, sw.useNavigatePreserveSearch)(), {
        userContext: uw,
        isUserContextUpdating: dw
      } = (0, Qw.b)(), Sw = (0, Aw.k)(), [Gw, vw] = (0, aw.o)(), Cw = (yw = Gw.get(fw), Mw.some((ww => ww.scope === yw)) ? yw : zw);
      var yw;
      const Rw = function(ww) {
          return jw.bb.includes(ww) ? ww : null
        }(Gw.get(Bw)),
        Ow = (0, aw.f)(Gw.get(aw.e)),
        [Tw, Jw] = (0, Fw.useState)(null),
        [Vw, rw] = (0, Fw.useState)(!1);

      function Iw(ww) {
        vw((Pw => {
          (0, aw.h)(Pw, fw, ww.scope === zw ? null : ww.scope), (0, aw.h)(Pw, Bw, ww.category), (0, aw.k)(Pw, ww.page)
        }))
      }
      const Xw = !dw && uw.playerHasRank("developer"),
        Nw = Xw && "allGames" === Cw,
        bw = Xw && "dormantGames" === Cw;
      (0, Fw.useEffect)((() => {
        if (dw) return;
        let ww = !1;
        return Jw(null), rw(!1), tw.e.getPublishedGamePreviews(uw, {
          searchQuery: null,
          pageNumber: Ow,
          pageSize: mw,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Rw ? [Rw] : [],
          upAndComing: !1,
          dormantGames: bw,
          sortByEngagementScore: !0,
          firstPartyGameNames: Nw ? Lw.d : void 0,
          includeOwners: !0
        }).then((Pw => {
          ww || Jw(Pw)
        })).catch((Pw => {
          console.error("Failed to load the studio leaderboard", Pw), ww || rw(!0)
        })), () => {
          ww = !0
        }
      }), [dw, Nw, bw, Rw, Ow, uw]);
      const wP = null !== (ww = null === Tw || void 0 === Tw ? void 0 : Tw.results) && void 0 !== ww ? ww : null,
        PP = function(ww, Pw, Uw) {
          const [Dw, uw] = (0, Fw.useState)({}), jw = Uw ? (null !== ww && void 0 !== ww ? ww : []).flatMap((ww => "firstPartyGame" === ww.type ? [(0, pw.f)(ww.gameNameWithVariation, !0)] : [])).join(",") : "", ow = (0, Fw.useMemo)((() => "" === jw ? [] : jw.split(",")), [jw]);
          return (0, Fw.useEffect)((() => {
            if (0 === ow.length) return void uw({});
            let ww = !1;
            return tw.e.getGamesByAnalyticsIds(Pw, ow).then((Pw => {
              ww || uw(Pw)
            })).catch((ww => {
              console.error("Failed to load first party discoverability for the studio leaderboard", ww)
            })), () => {
              ww = !0
            }
          }), [ow, Pw]), Dw
        }(wP, uw, Xw),
        UP = null !== wP ? function(ww, Pw, Uw, Fw, Dw) {
          return ww.map(((ww, uw) => {
            var jw;
            const ow = Fw + uw + 1;
            if ("customGame" === ww.type) {
              const Pw = ww.preview;
              return {
                key: Pw.schematicId,
                position: ow,
                thumbnail: (0, qw.jsx)(hw.e, {
                  game: Pw
                }),
                name: Pw.name,
                owner: ww.owner,
                category: Pw.gameCategory,
                ccu: Pw.ccu,
                favourites: Pw.favourites,
                discoverability: (0, ew.l)(Pw) ? Pw : null,
                url: (0, Hw.p)((0, pw.d)(Pw.schematicId))
              }
            }
            const Lw = ww.gameNameWithVariation,
              Kw = (0, pw.f)(Lw, !0);
            return {
              key: Lw,
              position: ow,
              thumbnail: (0, qw.jsx)(lw.b, {
                game: Lw
              }),
              name: (0, Hw.m)(Lw, Dw),
              owner: null,
              category: (0, Hw.h)(Lw),
              ccu: (0, Aw.c)(Lw, Pw),
              favourites: null,
              discoverability: null !== (jw = Uw[Kw]) && void 0 !== jw ? jw : null,
              url: (0, Hw.p)(Kw)
            }
          }))
        }(wP, Sw, PP, (Ow - 1) * mw, Uw) : [],
        FP = !Vw && null === Tw,
        DP = !FP && !Vw && 0 === UP.length,
        uP = null !== (Pw = null === Tw || void 0 === Tw ? void 0 : Tw.totalPages) && void 0 !== Pw ? Pw : 1;
      return (0, qw.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, qw.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, qw.jsx)("h1", {
            className: "StudioPageTitle",
            children: Uw("studio:leaderboard")
          })
        }), (0, qw.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!bw && (0, qw.jsx)("div", {
            children: Uw("studio:leaderboardBanner")
          }), bw && (0, qw.jsx)("div", {
            children: Uw("studio:leaderboardDormantBanner")
          }), (0, qw.jsx)("div", {
            children: Uw("studio:leaderboardMetricsBanner", {
              days: Yw
            })
          })]
        }), Xw && (0, qw.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: Mw.map((ww => (0, qw.jsx)(Zw.W, {
            active: Cw === ww.scope,
            onClick: () => {
              Iw({
                scope: ww.scope,
                category: Rw,
                page: 1
              })
            },
            children: Uw(ww.title)
          }, ww.scope)))
        }), (0, qw.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, qw.jsx)(Zw.W, {
            active: null === Rw,
            onClick: () => {
              Iw({
                scope: Cw,
                category: null,
                page: 1
              })
            },
            children: Uw("studio:leaderboardAllCategories")
          }), jw.bb.map((ww => (0, qw.jsx)(Zw.W, {
            active: Rw === ww,
            onClick: () => {
              Iw({
                scope: Cw,
                category: ww,
                page: 1
              })
            },
            children: (0, jw.pb)(ww)
          }, ww)))]
        }), FP && (0, qw.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, qw.jsx)(nw.d, {})
        }), Vw && (0, qw.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Uw("studio:failedToLoadLeaderboard")
        }), DP && (0, qw.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Uw("studio:leaderboardEmpty")
        }), !FP && !Vw && !DP && (0, qw.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, qw.jsx)(Ww.e, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: Uw("general:game")
            }, {
              key: "owner",
              header: Uw("general:owner")
            }, ...null === Rw ? [{
              key: "category",
              header: Uw("general:category")
            }] : [], ...Xw ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: Uw("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: Uw("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: Uw("studio:leaderboardSessionsPerPlayer")
            }, ...bw ? [] : [{
              key: "ccu",
              header: Uw("studio:metricCcu")
            }], {
              key: "favourites",
              header: Uw("general:favourites")
            }],
            rows: UP,
            getRowKey: ww => ww.key,
            renderRow: ww => (0, qw.jsxs)("tr", {
              onClick: () => {
                Dw(ww.url)
              },
              children: [(0, qw.jsx)(iw, {
                position: ww.position
              }), (0, qw.jsx)("td", {
                children: (0, qw.jsx)(lw.d, {
                  thumbnail: ww.thumbnail,
                  name: ww.name
                })
              }), (0, qw.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === ww.owner && "-", null !== ww.owner && (0, qw.jsx)(Ew.c, {
                  playerSocialPreview: ww.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === Rw && (0, qw.jsx)("td", {
                children: (0, jw.pb)(ww.category)
              }), Xw && (0, qw.jsx)(xw, {
                discoverability: ww.discoverability
              }), (0, qw.jsx)(kw, {
                discoverability: ww.discoverability
              }), !bw && (0, qw.jsx)("td", {
                children: null !== ww.ccu ? (0, ow.O)(ww.ccu) : "-"
              }), (0, qw.jsx)("td", {
                children: null !== ww.favourites ? (0, ow.O)(ww.favourites) : "-"
              })]
            })
          })
        }), !Vw && (0, qw.jsx)(gw.b, {
          className: "AnimFadeIn",
          page: Ow,
          totalPages: uP,
          onSetPage: ww => {
            Iw({
              scope: Cw,
              category: Rw,
              page: ww
            })
          }
        })]
      })
    }
  },
  7915: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      d: () => uw
    });
    var Fw = Uw(2047),
      Dw = Uw(1428);

    function uw(ww) {
      let {
        thumbnail: Pw,
        name: Uw
      } = ww;
      return (0, Dw.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Dw.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Pw
        }), (0, Dw.jsx)("span", {
          className: "StudioTableGameName",
          children: Uw
        })]
      })
    }

    function jw(ww) {
      let {
        game: Pw
      } = ww;
      return (0, Dw.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Fw.j)(Pw),
        alt: ""
      })
    }
  },
  9315: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = {
      1: Uw(9320),
      2: Uw(9327),
      3: Uw(9333)
    }
  },
  7910: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1428);

    function pw(ww) {
      let {
        columns: Pw,
        rows: Uw,
        getRowKey: Dw,
        renderRow: pw,
        className: ow
      } = ww;
      return (0, jw.jsxs)("table", {
        className: uw()("Table", ow),
        children: [(0, jw.jsx)("thead", {
          children: (0, jw.jsx)("tr", {
            children: Pw.map((ww => (0, jw.jsx)("th", {
              children: ww.header
            }, ww.key)))
          })
        }), (0, jw.jsx)("tbody", {
          children: Uw.map(((ww, Pw) => (0, jw.jsx)(Fw.Fragment, {
            children: pw(ww, Pw)
          }, Dw(ww))))
        })]
      })
    }
  },
  7895: () => {},
  9320: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9327: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9333: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);