export const id = 122;
export const ids = [122];
export const modules = {
  6345: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => bV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1596),
      IV = PV(1593),
      SV = PV(5337),
      gV = PV(146),
      jV = PV(4300),
      ZV = PV(5357),
      cV = PV(1452);

    function bV(VV) {
      let {
        game: XV
      } = VV;
      const PV = (0, gV.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tV = (0, jV.f)(XV, PV),
        bV = (0, SV.d)(tV),
        kV = void 0 !== bV.blurhash;
      return (0, cV.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [bV.isLoading && !kV && (0, cV.jsx)(IV.d, {
          loaderType: "Secondary"
        }), !bV.failed && (null !== bV.src || kV) && (0, cV.jsx)("div", {
          className: pV()("SchematicImage", ZV.j, {
            SchematicImageFadeIn: bV.fadeIn && !kV
          }),
          style: (0, ZV.f)(bV),
          children: (0, cV.jsx)(ZV.e, {
            image: bV
          })
        }), bV.failed && (0, cV.jsx)("div", {
          className: "SchematicImageError",
          children: (0, cV.jsx)(fV.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8012: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => BV
    });
    PV(6339);
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(396),
      SV = PV(1239),
      gV = PV(1379),
      jV = PV(1225),
      ZV = PV(1338),
      cV = PV(1786),
      bV = PV(5393),
      kV = PV(1270),
      LV = PV(6345),
      TV = PV(4042),
      wV = PV(1736),
      nV = PV(5886),
      eV = PV(6351),
      sV = PV(1593),
      YV = PV(1799),
      UV = PV(5878),
      CV = PV(3900),
      lV = PV(6354),
      EV = PV(7858),
      OV = PV(1826),
      FV = PV(1452);
    const KV = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      rV = 25,
      WV = "scope",
      dV = "category",
      aV = "customGames";
    const iV = 7,
      zV = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function uV(VV) {
      let {
        position: XV
      } = VV;
      const PV = EV.c[XV];
      return (0, FV.jsxs)("td", {
        className: fV()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== PV,
          [`StudioLeaderboardTopPosition${XV}`]: void 0 !== PV
        }),
        children: [void 0 !== PV && (0, FV.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: PV,
          alt: ""
        }), XV]
      })
    }

    function vV(VV) {
      let {
        discoverability: XV
      } = VV;
      const {
        playsPerDay: PV,
        avgPlaytimeMinutes: pV,
        retention: fV
      } = null === XV ? zV : (0, bV.m)(XV);
      return (0, FV.jsxs)(tV.Fragment, {
        children: [(0, FV.jsx)("td", {
          children: null !== PV ? (0, bV.b)(PV) : "-"
        }), (0, FV.jsx)("td", {
          children: null !== pV ? (0, bV.f)(pV) : "-"
        }), (0, FV.jsx)("td", {
          children: null !== fV ? (0, bV.i)(fV) : "-"
        })]
      })
    }

    function DV(VV) {
      let {
        discoverability: XV
      } = VV;
      return (0, FV.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === XV || void 0 === XV ? void 0 : XV.engagementScore) ? (0, gV.N)(Math.round(XV.engagementScore)) : "-"
      })
    }

    function BV() {
      var VV, XV;
      const {
        t: PV
      } = (0, ZV.F)(), pV = (0, YV.useNavigatePreserveSearch)(), {
        userContext: fV,
        isUserContextUpdating: EV
      } = (0, kV.d)(), zV = (0, CV.r)(), [BV, QV] = (0, UV.j)(), oV = (hV = BV.get(WV), KV.some((VV => VV.scope === hV)) ? hV : aV);
      var hV;
      const qV = function(VV) {
          return IV.Q.includes(VV) ? VV : null
        }(BV.get(dV)),
        GV = (0, UV.d)(BV.get(UV.b)),
        [JV, NV] = (0, tV.useState)(null),
        [RV, MV] = (0, tV.useState)(!1);

      function AV(VV) {
        QV((XV => {
          (0, UV.f)(XV, WV, VV.scope === aV ? null : VV.scope), (0, UV.f)(XV, dV, VV.category), (0, UV.g)(XV, VV.page)
        }))
      }
      const yV = !EV && fV.playerHasRank("developer"),
        xV = yV && "allGames" === oV,
        HV = yV && "dormantGames" === oV;
      (0, tV.useEffect)((() => {
        if (EV) return;
        let VV = !1;
        return NV(null), MV(!1), cV.e.getPublishedGamePreviews(fV, {
          searchQuery: null,
          pageNumber: GV,
          pageSize: rV,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== qV ? [qV] : [],
          upAndComing: !1,
          dormantGames: HV,
          sortByEngagementScore: !0,
          firstPartyGameNames: xV ? jV.e : void 0,
          includeOwners: !0
        }).then((XV => {
          VV || NV(XV)
        })).catch((XV => {
          console.error("Failed to load the studio leaderboard", XV), VV || MV(!0)
        })), () => {
          VV = !0
        }
      }), [EV, xV, HV, qV, GV, fV]);
      const mV = null !== (VV = null === JV || void 0 === JV ? void 0 : JV.results) && void 0 !== VV ? VV : null,
        VX = function(VV, XV, PV) {
          const [pV, fV] = (0, tV.useState)({}), IV = PV ? (null !== VV && void 0 !== VV ? VV : []).flatMap((VV => "firstPartyGame" === VV.type ? [(0, SV.d)(VV.gameNameWithVariation, !0)] : [])).join(",") : "", gV = (0, tV.useMemo)((() => "" === IV ? [] : IV.split(",")), [IV]);
          return (0, tV.useEffect)((() => {
            if (0 === gV.length) return void fV({});
            let VV = !1;
            return cV.e.getGamesByAnalyticsIds(XV, gV).then((XV => {
              VV || fV(XV)
            })).catch((VV => {
              console.error("Failed to load first party discoverability for the studio leaderboard", VV)
            })), () => {
              VV = !0
            }
          }), [gV, XV]), pV
        }(mV, fV, yV),
        XX = null !== mV ? function(VV, XV, PV, tV, pV) {
          return VV.map(((VV, fV) => {
            var IV;
            const gV = tV + fV + 1;
            if ("customGame" === VV.type) {
              const XV = VV.preview;
              return {
                key: XV.schematicId,
                position: gV,
                thumbnail: (0, FV.jsx)(LV.d, {
                  game: XV
                }),
                name: XV.name,
                owner: VV.owner,
                category: XV.gameCategory,
                ccu: XV.ccu,
                favourites: XV.favourites,
                discoverability: (0, bV.p)(XV) ? XV : null,
                url: (0, OV.v)((0, SV.b)(XV.schematicId))
              }
            }
            const jV = VV.gameNameWithVariation,
              ZV = (0, SV.d)(jV, !0);
            return {
              key: jV,
              position: gV,
              thumbnail: (0, FV.jsx)(lV.b, {
                game: jV
              }),
              name: (0, OV.s)(jV, pV),
              owner: null,
              category: (0, OV.k)(jV),
              ccu: (0, CV.e)(jV, XV),
              favourites: null,
              discoverability: null !== (IV = PV[ZV]) && void 0 !== IV ? IV : null,
              url: (0, OV.v)(ZV)
            }
          }))
        }(mV, zV, VX, (GV - 1) * rV, PV) : [],
        PX = !RV && null === JV,
        tX = !PX && !RV && 0 === XX.length,
        pX = null !== (XV = null === JV || void 0 === JV ? void 0 : JV.totalPages) && void 0 !== XV ? XV : 1;
      return (0, FV.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, FV.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, FV.jsx)("h1", {
            className: "StudioPageTitle",
            children: PV("studio:leaderboard")
          })
        }), (0, FV.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!HV && (0, FV.jsx)("div", {
            children: PV("studio:leaderboardBanner")
          }), HV && (0, FV.jsx)("div", {
            children: PV("studio:leaderboardDormantBanner")
          }), (0, FV.jsx)("div", {
            children: PV("studio:leaderboardMetricsBanner", {
              days: iV
            })
          })]
        }), yV && (0, FV.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: KV.map((VV => (0, FV.jsx)(wV.N, {
            active: oV === VV.scope,
            onClick: () => {
              AV({
                scope: VV.scope,
                category: qV,
                page: 1
              })
            },
            children: PV(VV.title)
          }, VV.scope)))
        }), (0, FV.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, FV.jsx)(wV.N, {
            active: null === qV,
            onClick: () => {
              AV({
                scope: oV,
                category: null,
                page: 1
              })
            },
            children: PV("studio:leaderboardAllCategories")
          }), IV.Q.map((VV => (0, FV.jsx)(wV.N, {
            active: qV === VV,
            onClick: () => {
              AV({
                scope: oV,
                category: VV,
                page: 1
              })
            },
            children: (0, IV.eb)(VV)
          }, VV)))]
        }), PX && (0, FV.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, FV.jsx)(sV.d, {})
        }), RV && (0, FV.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: PV("studio:failedToLoadLeaderboard")
        }), tX && (0, FV.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: PV("studio:leaderboardEmpty")
        }), !PX && !RV && !tX && (0, FV.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, FV.jsx)(eV.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: PV("general:game")
            }, {
              key: "owner",
              header: PV("general:owner")
            }, ...null === qV ? [{
              key: "category",
              header: PV("general:category")
            }] : [], ...yV ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: PV("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: PV("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: PV("studio:leaderboardSessionsPerPlayer")
            }, ...HV ? [] : [{
              key: "ccu",
              header: PV("studio:metricCcu")
            }], {
              key: "favourites",
              header: PV("general:favourites")
            }],
            rows: XX,
            getRowKey: VV => VV.key,
            renderRow: VV => (0, FV.jsxs)("tr", {
              onClick: () => {
                pV(VV.url)
              },
              children: [(0, FV.jsx)(uV, {
                position: VV.position
              }), (0, FV.jsx)("td", {
                children: (0, FV.jsx)(lV.f, {
                  thumbnail: VV.thumbnail,
                  name: VV.name
                })
              }), (0, FV.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === VV.owner && "-", null !== VV.owner && (0, FV.jsx)(TV.g, {
                  playerSocialPreview: VV.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === qV && (0, FV.jsx)("td", {
                children: (0, IV.eb)(VV.category)
              }), yV && (0, FV.jsx)(DV, {
                discoverability: VV.discoverability
              }), (0, FV.jsx)(vV, {
                discoverability: VV.discoverability
              }), !HV && (0, FV.jsx)("td", {
                children: null !== VV.ccu ? (0, gV.N)(VV.ccu) : "-"
              }), (0, FV.jsx)("td", {
                children: null !== VV.favourites ? (0, gV.N)(VV.favourites) : "-"
              })]
            })
          })
        }), !RV && (0, FV.jsx)(nV.d, {
          className: "AnimFadeIn",
          page: GV,
          totalPages: pX,
          onSetPage: VV => {
            AV({
              scope: oV,
              category: qV,
              page: VV
            })
          }
        })]
      })
    }
  },
  6354: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      f: () => fV
    });
    var tV = PV(1826),
      pV = PV(1452);

    function fV(VV) {
      let {
        thumbnail: XV,
        name: PV
      } = VV;
      return (0, pV.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, pV.jsx)("div", {
          className: "StudioTableThumbnail",
          children: XV
        }), (0, pV.jsx)("span", {
          className: "StudioTableGameName",
          children: PV
        })]
      })
    }

    function IV(VV) {
      let {
        game: XV
      } = VV;
      return (0, pV.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, tV.p)(XV),
        alt: ""
      })
    }
  },
  7858: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    const tV = {
      1: PV(7867),
      2: PV(7876),
      3: PV(7880)
    }
  },
  6351: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(1452);

    function SV(VV) {
      let {
        columns: XV,
        rows: PV,
        getRowKey: pV,
        renderRow: SV,
        className: gV
      } = VV;
      return (0, IV.jsxs)("table", {
        className: fV()("Table", gV),
        children: [(0, IV.jsx)("thead", {
          children: (0, IV.jsx)("tr", {
            children: XV.map((VV => (0, IV.jsx)("th", {
              children: VV.header
            }, VV.key)))
          })
        }), (0, IV.jsx)("tbody", {
          children: PV.map(((VV, XV) => (0, IV.jsx)(tV.Fragment, {
            children: SV(VV, XV)
          }, pV(VV))))
        })]
      })
    }
  },
  6339: () => {},
  7867: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  7876: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  7880: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);