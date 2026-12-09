export const id = 130;
export const ids = [130];
export const modules = {
  6941: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ie
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1676),
      Re = je(1782),
      ne = je(4625),
      Ye = je(799),
      re = je(4581),
      oe = je(5683),
      Ke = je(1515);

    function ie(ee) {
      let {
        game: Qe
      } = ee;
      const je = (0, Ye.is99NightsCrazyGamesBundle)() ? "large" : "small",
        le = (0, re.g)(Qe, je),
        ie = (0, ne.c)(le),
        Ae = void 0 !== ie.blurhash;
      return (0, Ke.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ie.isLoading && !Ae && (0, Ke.jsx)(Re.d, {
          loaderType: "Secondary"
        }), !ie.failed && (null !== ie.src || Ae) && (0, Ke.jsx)("div", {
          className: Me()("SchematicImage", oe.h, {
            SchematicImageFadeIn: ie.fadeIn && !Ae
          }),
          style: (0, oe.e)(ie),
          children: (0, Ke.jsx)(oe.d, {
            image: ie
          })
        }), ie.failed && (0, Ke.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ke.jsx)(ae.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8545: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => ye
    });
    je(6936);
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(439),
      ne = je(1288),
      Ye = je(430),
      re = je(1286),
      oe = je(1412),
      Ke = je(1837),
      ie = je(5703),
      Ae = je(1333),
      we = je(6941),
      fe = je(4395),
      Ne = je(1768),
      Pe = je(6199),
      me = je(6950),
      pe = je(1782),
      ce = je(1850),
      ve = je(6190),
      Se = je(4080),
      he = je(6953),
      Ge = je(8424),
      Fe = je(1876),
      ge = je(1515);
    const te = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      Be = 25,
      ze = "scope",
      Le = "category",
      Te = "customGames";
    const Ue = 7,
      qe = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function Je(ee) {
      let {
        position: Qe
      } = ee;
      const je = Ge.e[Qe];
      return (0, ge.jsxs)("td", {
        className: ae()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== je,
          [`StudioLeaderboardTopPosition${Qe}`]: void 0 !== je
        }),
        children: [void 0 !== je && (0, ge.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: je,
          alt: ""
        }), Qe]
      })
    }

    function We(ee) {
      let {
        discoverability: Qe
      } = ee;
      const {
        playsPerDay: je,
        avgPlaytimeMinutes: Me,
        retention: ae
      } = null === Qe ? qe : (0, ie.i)(Qe);
      return (0, ge.jsxs)(le.Fragment, {
        children: [(0, ge.jsx)("td", {
          children: null !== je ? (0, ie.d)(je) : "-"
        }), (0, ge.jsx)("td", {
          children: null !== Me ? (0, ie.g)(Me) : "-"
        }), (0, ge.jsx)("td", {
          children: null !== ae ? (0, ie.h)(ae) : "-"
        })]
      })
    }

    function Ce(ee) {
      let {
        discoverability: Qe
      } = ee;
      return (0, ge.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === Qe || void 0 === Qe ? void 0 : Qe.engagementScore) ? (0, Ye.T)(Math.round(Qe.engagementScore)) : "-"
      })
    }

    function ye() {
      var ee, Qe;
      const {
        t: je
      } = (0, oe.F)(), Me = (0, ce.useNavigatePreserveSearch)(), {
        userContext: ae,
        isUserContextUpdating: Ge
      } = (0, Ae.c)(), qe = (0, Se.j)(), [ye, Ie] = (0, ve.k)(), He = (se = ye.get(ze), te.some((ee => ee.scope === se)) ? se : Te);
      var se;
      const be = function(ee) {
          return Re.cb.includes(ee) ? ee : null
        }(ye.get(Le)),
        de = (0, ve.e)(ye.get(ve.c)),
        [ke, Oe] = (0, le.useState)(null),
        [Xe, xe] = (0, le.useState)(!1);

      function Ee(ee) {
        Ie((Qe => {
          (0, ve.f)(Qe, ze, ee.scope === Te ? null : ee.scope), (0, ve.f)(Qe, Le, ee.category), (0, ve.i)(Qe, ee.page)
        }))
      }
      const Ve = !Ge && ae.playerHasRank("developer"),
        ue = Ve && "allGames" === He,
        Ze = Ve && "dormantGames" === He;
      (0, le.useEffect)((() => {
        if (Ge) return;
        let ee = !1;
        return Oe(null), xe(!1), Ke.b.getPublishedGamePreviews(ae, {
          searchQuery: null,
          pageNumber: de,
          pageSize: Be,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== be ? [be] : [],
          upAndComing: !1,
          dormantGames: Ze,
          sortByEngagementScore: !0,
          firstPartyGameNames: ue ? re.b : void 0,
          includeOwners: !0
        }).then((Qe => {
          ee || Oe(Qe)
        })).catch((Qe => {
          console.error("Failed to load the studio leaderboard", Qe), ee || xe(!0)
        })), () => {
          ee = !0
        }
      }), [Ge, ue, Ze, be, de, ae]);
      const De = null !== (ee = null === ke || void 0 === ke ? void 0 : ke.results) && void 0 !== ee ? ee : null,
        eQ = function(ee, Qe, je) {
          const [Me, ae] = (0, le.useState)({}), Re = je ? (null !== ee && void 0 !== ee ? ee : []).flatMap((ee => "firstPartyGame" === ee.type ? [(0, ne.d)(ee.gameNameWithVariation, !0)] : [])).join(",") : "", Ye = (0, le.useMemo)((() => "" === Re ? [] : Re.split(",")), [Re]);
          return (0, le.useEffect)((() => {
            if (0 === Ye.length) return void ae({});
            let ee = !1;
            return Ke.b.getGamesByAnalyticsIds(Qe, Ye).then((Qe => {
              ee || ae(Qe)
            })).catch((ee => {
              console.error("Failed to load first party discoverability for the studio leaderboard", ee)
            })), () => {
              ee = !0
            }
          }), [Ye, Qe]), Me
        }(De, ae, Ve),
        QQ = null !== De ? function(ee, Qe, je, le, Me) {
          return ee.map(((ee, ae) => {
            var Re;
            const Ye = le + ae + 1;
            if ("customGame" === ee.type) {
              const Qe = ee.preview;
              return {
                key: Qe.schematicId,
                position: Ye,
                thumbnail: (0, ge.jsx)(we.b, {
                  game: Qe
                }),
                name: Qe.name,
                owner: ee.owner,
                category: Qe.gameCategory,
                ccu: Qe.ccu,
                favourites: Qe.favourites,
                discoverability: (0, ie.j)(Qe) ? Qe : null,
                url: (0, Fe.w)((0, ne.b)(Qe.schematicId))
              }
            }
            const re = ee.gameNameWithVariation,
              oe = (0, ne.d)(re, !0);
            return {
              key: re,
              position: Ye,
              thumbnail: (0, ge.jsx)(he.b, {
                game: re
              }),
              name: (0, Fe.t)(re, Me),
              owner: null,
              category: (0, Fe.k)(re),
              ccu: (0, Se.b)(re, Qe),
              favourites: null,
              discoverability: null !== (Re = je[oe]) && void 0 !== Re ? Re : null,
              url: (0, Fe.w)(oe)
            }
          }))
        }(De, qe, eQ, (de - 1) * Be, je) : [],
        jQ = !Xe && null === ke,
        lQ = !jQ && !Xe && 0 === QQ.length,
        MQ = null !== (Qe = null === ke || void 0 === ke ? void 0 : ke.totalPages) && void 0 !== Qe ? Qe : 1;
      return (0, ge.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, ge.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, ge.jsx)("h1", {
            className: "StudioPageTitle",
            children: je("studio:leaderboard")
          })
        }), (0, ge.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!Ze && (0, ge.jsx)("div", {
            children: je("studio:leaderboardBanner")
          }), Ze && (0, ge.jsx)("div", {
            children: je("studio:leaderboardDormantBanner")
          }), (0, ge.jsx)("div", {
            children: je("studio:leaderboardMetricsBanner", {
              days: Ue
            })
          })]
        }), Ve && (0, ge.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: te.map((ee => (0, ge.jsx)(Ne.$, {
            active: He === ee.scope,
            onClick: () => {
              Ee({
                scope: ee.scope,
                category: be,
                page: 1
              })
            },
            children: je(ee.title)
          }, ee.scope)))
        }), (0, ge.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, ge.jsx)(Ne.$, {
            active: null === be,
            onClick: () => {
              Ee({
                scope: He,
                category: null,
                page: 1
              })
            },
            children: je("studio:leaderboardAllCategories")
          }), Re.cb.map((ee => (0, ge.jsx)(Ne.$, {
            active: be === ee,
            onClick: () => {
              Ee({
                scope: He,
                category: ee,
                page: 1
              })
            },
            children: (0, Re.qb)(ee)
          }, ee)))]
        }), jQ && (0, ge.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, ge.jsx)(pe.d, {})
        }), Xe && (0, ge.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: je("studio:failedToLoadLeaderboard")
        }), lQ && (0, ge.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: je("studio:leaderboardEmpty")
        }), !jQ && !Xe && !lQ && (0, ge.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, ge.jsx)(me.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: je("general:game")
            }, {
              key: "owner",
              header: je("general:owner")
            }, ...null === be ? [{
              key: "category",
              header: je("general:category")
            }] : [], ...Ve ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: je("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: je("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: je("studio:leaderboardSessionsPerPlayer")
            }, ...Ze ? [] : [{
              key: "ccu",
              header: je("studio:metricCcu")
            }], {
              key: "favourites",
              header: je("general:favourites")
            }],
            rows: QQ,
            getRowKey: ee => ee.key,
            renderRow: ee => (0, ge.jsxs)("tr", {
              onClick: () => {
                Me(ee.url)
              },
              children: [(0, ge.jsx)(Je, {
                position: ee.position
              }), (0, ge.jsx)("td", {
                children: (0, ge.jsx)(he.d, {
                  thumbnail: ee.thumbnail,
                  name: ee.name
                })
              }), (0, ge.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === ee.owner && "-", null !== ee.owner && (0, ge.jsx)(fe.d, {
                  playerSocialPreview: ee.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === be && (0, ge.jsx)("td", {
                children: (0, Re.qb)(ee.category)
              }), Ve && (0, ge.jsx)(Ce, {
                discoverability: ee.discoverability
              }), (0, ge.jsx)(We, {
                discoverability: ee.discoverability
              }), !Ze && (0, ge.jsx)("td", {
                children: null !== ee.ccu ? (0, Ye.T)(ee.ccu) : "-"
              }), (0, ge.jsx)("td", {
                children: null !== ee.favourites ? (0, Ye.T)(ee.favourites) : "-"
              })]
            })
          })
        }), !Xe && (0, ge.jsx)(Pe.e, {
          className: "AnimFadeIn",
          page: de,
          totalPages: MQ,
          onSetPage: ee => {
            Ee({
              scope: He,
              category: be,
              page: ee
            })
          }
        })]
      })
    }
  },
  6953: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      d: () => ae
    });
    var le = je(1876),
      Me = je(1515);

    function ae(ee) {
      let {
        thumbnail: Qe,
        name: je
      } = ee;
      return (0, Me.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Me.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Qe
        }), (0, Me.jsx)("span", {
          className: "StudioTableGameName",
          children: je
        })]
      })
    }

    function Re(ee) {
      let {
        game: Qe
      } = ee;
      return (0, Me.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, le.r)(Qe),
        alt: ""
      })
    }
  },
  8424: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le
    });
    const le = {
      1: je(8433),
      2: je(8437),
      3: je(8439)
    }
  },
  6950: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(1515);

    function ne(ee) {
      let {
        columns: Qe,
        rows: je,
        getRowKey: Me,
        renderRow: ne,
        className: Ye
      } = ee;
      return (0, Re.jsxs)("table", {
        className: ae()("Table", Ye),
        children: [(0, Re.jsx)("thead", {
          children: (0, Re.jsx)("tr", {
            children: Qe.map((ee => (0, Re.jsx)("th", {
              children: ee.header
            }, ee.key)))
          })
        }), (0, Re.jsx)("tbody", {
          children: je.map(((ee, Qe) => (0, Re.jsx)(le.Fragment, {
            children: ne(ee, Qe)
          }, Me(ee))))
        })]
      })
    }
  },
  6936: () => {},
  8433: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  8437: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  8439: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);