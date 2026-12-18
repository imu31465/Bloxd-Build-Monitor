export const id = 148;
export const ids = [148];
export const modules = {
  7976: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Re
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1874),
      Ye = Ne(1982),
      te = Ne(5186),
      le = Ne(846),
      se = Ne(5119),
      Qe = Ne(6578),
      xe = Ne(1411);

    function Re(ee) {
      let {
        game: Pe
      } = ee;
      const Ne = (0, le.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Me = (0, se.g)(Pe, Ne),
        Re = (0, te.f)(Me),
        Le = void 0 !== Re.blurhash;
      return (0, xe.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Re.isLoading && !Le && (0, xe.jsx)(Ye.b, {
          loaderType: "Secondary"
        }), !Re.failed && (null !== Re.src || Le) && (0, xe.jsx)("div", {
          className: qe()("SchematicImage", Qe.e, {
            SchematicImageFadeIn: Re.fadeIn && !Le
          }),
          style: (0, Qe.c)(Re),
          children: (0, xe.jsx)(Qe.b, {
            image: Re
          })
        }), Re.failed && (0, xe.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xe.jsx)(ye.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9660: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => Ee
    });
    Ne(7968);
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(449),
      te = Ne(1341),
      le = Ne(437),
      se = Ne(1332),
      Qe = Ne(1535),
      xe = Ne(2006),
      Re = Ne(6594),
      Le = Ne(1458),
      me = Ne(7976),
      he = Ne(4928),
      ue = Ne(1974),
      He = Ne(7072),
      Xe = Ne(7982),
      de = Ne(1982),
      Ve = Ne(2028),
      Fe = Ne(7068),
      Se = Ne(4488),
      Ze = Ne(7991),
      je = Ne(9505),
      Ke = Ne(2058),
      ze = Ne(1411);
    const We = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      ke = 25,
      De = "scope",
      Je = "category",
      ve = "customGames";
    const pe = 7,
      Ae = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function ne(ee) {
      let {
        position: Pe
      } = ee;
      const Ne = je.c[Pe];
      return (0, ze.jsxs)("td", {
        className: ye()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== Ne,
          [`StudioLeaderboardTopPosition${Pe}`]: void 0 !== Ne
        }),
        children: [void 0 !== Ne && (0, ze.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: Ne,
          alt: ""
        }), Pe]
      })
    }

    function Ue(ee) {
      let {
        discoverability: Pe
      } = ee;
      const {
        playsPerDay: Ne,
        avgPlaytimeMinutes: qe,
        retention: ye
      } = null === Pe ? Ae : (0, Re.l)(Pe);
      return (0, ze.jsxs)(Me.Fragment, {
        children: [(0, ze.jsx)("td", {
          children: null !== Ne ? (0, Re.c)(Ne) : "-"
        }), (0, ze.jsx)("td", {
          children: null !== qe ? (0, Re.e)(qe) : "-"
        }), (0, ze.jsx)("td", {
          children: null !== ye ? (0, Re.i)(ye) : "-"
        })]
      })
    }

    function we(ee) {
      let {
        discoverability: Pe
      } = ee;
      return (0, ze.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === Pe || void 0 === Pe ? void 0 : Pe.engagementScore) ? (0, le.I)(Math.round(Pe.engagementScore)) : "-"
      })
    }

    function Ee() {
      var ee, Pe;
      const {
        t: Ne
      } = (0, Qe.D)(), qe = (0, Ve.useNavigatePreserveSearch)(), {
        userContext: ye,
        isUserContextUpdating: je
      } = (0, Le.d)(), Ae = (0, Se.m)(), [Ee, Te] = (0, Fe.m)(), oe = (ge = Ee.get(De), We.some((ee => ee.scope === ge)) ? ge : ve);
      var ge;
      const Ge = function(ee) {
          return Ye.T.includes(ee) ? ee : null
        }(Ee.get(Je)),
        re = (0, Fe.f)(Ee.get(Fe.e)),
        [Be, Ce] = (0, Me.useState)(null),
        [fe, Ie] = (0, Me.useState)(!1);

      function ie(ee) {
        Te((Pe => {
          (0, Fe.h)(Pe, De, ee.scope === ve ? null : ee.scope), (0, Fe.h)(Pe, Je, ee.category), (0, Fe.i)(Pe, ee.page)
        }))
      }
      const Oe = !je && ye.playerHasRank("developer"),
        ce = Oe && "allGames" === oe,
        ae = Oe && "dormantGames" === oe;
      (0, Me.useEffect)((() => {
        if (je) return;
        let ee = !1;
        return Ce(null), Ie(!1), xe.c.getPublishedGamePreviews(ye, {
          searchQuery: null,
          pageNumber: re,
          pageSize: ke,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Ge ? [Ge] : [],
          upAndComing: !1,
          dormantGames: ae,
          sortByEngagementScore: !0,
          firstPartyGameNames: ce ? se.d : void 0,
          includeOwners: !0
        }).then((Pe => {
          ee || Ce(Pe)
        })).catch((Pe => {
          console.error("Failed to load the studio leaderboard", Pe), ee || Ie(!0)
        })), () => {
          ee = !0
        }
      }), [je, ce, ae, Ge, re, ye]);
      const be = null !== (ee = null === Be || void 0 === Be ? void 0 : Be.results) && void 0 !== ee ? ee : null,
        eP = function(ee, Pe, Ne) {
          const [qe, ye] = (0, Me.useState)({}), Ye = Ne ? (null !== ee && void 0 !== ee ? ee : []).flatMap((ee => "firstPartyGame" === ee.type ? [(0, te.e)(ee.gameNameWithVariation, !0)] : [])).join(",") : "", le = (0, Me.useMemo)((() => "" === Ye ? [] : Ye.split(",")), [Ye]);
          return (0, Me.useEffect)((() => {
            if (0 === le.length) return void ye({});
            let ee = !1;
            return xe.c.getGamesByAnalyticsIds(Pe, le).then((Pe => {
              ee || ye(Pe)
            })).catch((ee => {
              console.error("Failed to load first party discoverability for the studio leaderboard", ee)
            })), () => {
              ee = !0
            }
          }), [le, Pe]), qe
        }(be, ye, Oe),
        PP = null !== be ? function(ee, Pe, Ne, Me, qe) {
          return ee.map(((ee, ye) => {
            var Ye;
            const le = Me + ye + 1;
            if ("customGame" === ee.type) {
              const Pe = ee.preview;
              return {
                key: Pe.schematicId,
                position: le,
                thumbnail: (0, ze.jsx)(me.d, {
                  game: Pe
                }),
                name: Pe.name,
                owner: ee.owner,
                category: Pe.gameCategory,
                ccu: Pe.ccu,
                favourites: Pe.favourites,
                discoverability: (0, Re.n)(Pe) ? Pe : null,
                url: (0, Ke.s)((0, te.b)(Pe.schematicId))
              }
            }
            const se = ee.gameNameWithVariation,
              Qe = (0, te.e)(se, !0);
            return {
              key: se,
              position: le,
              thumbnail: (0, ze.jsx)(Ze.d, {
                game: se
              }),
              name: (0, Ke.q)(se, qe),
              owner: null,
              category: (0, Ke.i)(se),
              ccu: (0, Se.c)(se, Pe),
              favourites: null,
              discoverability: null !== (Ye = Ne[Qe]) && void 0 !== Ye ? Ye : null,
              url: (0, Ke.s)(Qe)
            }
          }))
        }(be, Ae, eP, (re - 1) * ke, Ne) : [],
        NP = !fe && null === Be,
        MP = !NP && !fe && 0 === PP.length,
        qP = null !== (Pe = null === Be || void 0 === Be ? void 0 : Be.totalPages) && void 0 !== Pe ? Pe : 1;
      return (0, ze.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, ze.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, ze.jsx)("h1", {
            className: "StudioPageTitle",
            children: Ne("studio:leaderboard")
          })
        }), (0, ze.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!ae && (0, ze.jsx)("div", {
            children: Ne("studio:leaderboardBanner")
          }), ae && (0, ze.jsx)("div", {
            children: Ne("studio:leaderboardDormantBanner")
          }), (0, ze.jsx)("div", {
            children: Ne("studio:leaderboardMetricsBanner", {
              days: pe
            })
          })]
        }), Oe && (0, ze.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: We.map((ee => (0, ze.jsx)(ue.Z, {
            active: oe === ee.scope,
            onClick: () => {
              ie({
                scope: ee.scope,
                category: Ge,
                page: 1
              })
            },
            children: Ne(ee.title)
          }, ee.scope)))
        }), (0, ze.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, ze.jsx)(ue.Z, {
            active: null === Ge,
            onClick: () => {
              ie({
                scope: oe,
                category: null,
                page: 1
              })
            },
            children: Ne("studio:leaderboardAllCategories")
          }), Ye.T.map((ee => (0, ze.jsx)(ue.Z, {
            active: Ge === ee,
            onClick: () => {
              ie({
                scope: oe,
                category: ee,
                page: 1
              })
            },
            children: (0, Ye.gb)(ee)
          }, ee)))]
        }), NP && (0, ze.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, ze.jsx)(de.b, {})
        }), fe && (0, ze.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Ne("studio:failedToLoadLeaderboard")
        }), MP && (0, ze.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Ne("studio:leaderboardEmpty")
        }), !NP && !fe && !MP && (0, ze.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, ze.jsx)(Xe.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: Ne("general:game")
            }, {
              key: "owner",
              header: Ne("general:owner")
            }, ...null === Ge ? [{
              key: "category",
              header: Ne("general:category")
            }] : [], ...Oe ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: Ne("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: Ne("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: Ne("studio:leaderboardSessionsPerPlayer")
            }, ...ae ? [] : [{
              key: "ccu",
              header: Ne("studio:metricCcu")
            }], {
              key: "favourites",
              header: Ne("general:favourites")
            }],
            rows: PP,
            getRowKey: ee => ee.key,
            renderRow: ee => (0, ze.jsxs)("tr", {
              onClick: () => {
                qe(ee.url)
              },
              children: [(0, ze.jsx)(ne, {
                position: ee.position
              }), (0, ze.jsx)("td", {
                children: (0, ze.jsx)(Ze.f, {
                  thumbnail: ee.thumbnail,
                  name: ee.name
                })
              }), (0, ze.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === ee.owner && "-", null !== ee.owner && (0, ze.jsx)(he.f, {
                  playerSocialPreview: ee.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === Ge && (0, ze.jsx)("td", {
                children: (0, Ye.gb)(ee.category)
              }), Oe && (0, ze.jsx)(we, {
                discoverability: ee.discoverability
              }), (0, ze.jsx)(Ue, {
                discoverability: ee.discoverability
              }), !ae && (0, ze.jsx)("td", {
                children: null !== ee.ccu ? (0, le.I)(ee.ccu) : "-"
              }), (0, ze.jsx)("td", {
                children: null !== ee.favourites ? (0, le.I)(ee.favourites) : "-"
              })]
            })
          })
        }), !fe && (0, ze.jsx)(He.c, {
          className: "AnimFadeIn",
          page: re,
          totalPages: qP,
          onSetPage: ee => {
            ie({
              scope: oe,
              category: Ge,
              page: ee
            })
          }
        })]
      })
    }
  },
  7991: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      f: () => ye
    });
    var Me = Ne(2058),
      qe = Ne(1411);

    function ye(ee) {
      let {
        thumbnail: Pe,
        name: Ne
      } = ee;
      return (0, qe.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, qe.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Pe
        }), (0, qe.jsx)("span", {
          className: "StudioTableGameName",
          children: Ne
        })]
      })
    }

    function Ye(ee) {
      let {
        game: Pe
      } = ee;
      return (0, qe.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Me.n)(Pe),
        alt: ""
      })
    }
  },
  9505: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me
    });
    const Me = {
      1: Ne(9507),
      2: Ne(9509),
      3: Ne(9517)
    }
  },
  7982: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1411);

    function te(ee) {
      let {
        columns: Pe,
        rows: Ne,
        getRowKey: qe,
        renderRow: te,
        className: le
      } = ee;
      return (0, Ye.jsxs)("table", {
        className: ye()("Table", le),
        children: [(0, Ye.jsx)("thead", {
          children: (0, Ye.jsx)("tr", {
            children: Pe.map((ee => (0, Ye.jsx)("th", {
              children: ee.header
            }, ee.key)))
          })
        }), (0, Ye.jsx)("tbody", {
          children: Ne.map(((ee, Pe) => (0, Ye.jsx)(Me.Fragment, {
            children: te(ee, Pe)
          }, qe(ee))))
        })]
      })
    }
  },
  7968: () => {},
  9507: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9509: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9517: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);