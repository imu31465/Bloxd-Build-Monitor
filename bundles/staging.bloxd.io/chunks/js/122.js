export const id = 122;
export const ids = [122];
export const modules = {
  6053: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ke
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1585),
      Ne = Pe(1576),
      Qe = Pe(4969),
      Fe = Pe(151),
      ge = Pe(5024),
      Ue = Pe(5001),
      Ke = Pe(1456);

    function ke(ee) {
      let {
        game: Me
      } = ee;
      const Pe = (0, Fe.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Be = (0, ge.g)(Me, Pe),
        ke = (0, Qe.f)(Be),
        ie = void 0 !== ke.blurhash;
      return (0, Ke.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ke.isLoading && !ie && (0, Ke.jsx)(Ne.d, {
          loaderType: "Secondary"
        }), !ke.failed && (null !== ke.src || ie) && (0, Ke.jsx)("div", {
          className: fe()("SchematicImage", Ue.h, {
            SchematicImageFadeIn: ke.fadeIn && !ie
          }),
          style: (0, Ue.f)(ke),
          children: (0, Ke.jsx)(Ue.d, {
            image: ke
          })
        }), ke.failed && (0, Ke.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ke.jsx)(Ee.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7700: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => Le
    });
    Pe(6046);
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(340),
      Qe = Pe(1223),
      Fe = Pe(1394),
      ge = Pe(1203),
      Ue = Pe(1355),
      Ke = Pe(1754),
      ke = Pe(5036),
      ie = Pe(1272),
      de = Pe(6053),
      me = Pe(3820),
      Oe = Pe(1702),
      Re = Pe(5547),
      ue = Pe(6061),
      Ze = Pe(1576),
      Se = Pe(1769),
      re = Pe(5541),
      Ie = Pe(3688),
      De = Pe(6068),
      be = Pe(7582),
      ve = Pe(1799),
      ne = Pe(1456);
    const Ae = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      ae = 25,
      oe = "scope",
      we = "category",
      Je = "customGames";
    const Xe = 7,
      le = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function Ge(ee) {
      let {
        position: Me
      } = ee;
      const Pe = be.b[Me];
      return (0, ne.jsxs)("td", {
        className: Ee()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== Pe,
          [`StudioLeaderboardTopPosition${Me}`]: void 0 !== Pe
        }),
        children: [void 0 !== Pe && (0, ne.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: Pe,
          alt: ""
        }), Me]
      })
    }

    function Ve(ee) {
      let {
        discoverability: Me
      } = ee;
      const {
        playsPerDay: Pe,
        avgPlaytimeMinutes: fe,
        retention: Ee
      } = null === Me ? le : (0, ke.m)(Me);
      return (0, ne.jsxs)(Be.Fragment, {
        children: [(0, ne.jsx)("td", {
          children: null !== Pe ? (0, ke.d)(Pe) : "-"
        }), (0, ne.jsx)("td", {
          children: null !== fe ? (0, ke.g)(fe) : "-"
        }), (0, ne.jsx)("td", {
          children: null !== Ee ? (0, ke.k)(Ee) : "-"
        })]
      })
    }

    function ye(ee) {
      let {
        discoverability: Me
      } = ee;
      return (0, ne.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === Me || void 0 === Me ? void 0 : Me.engagementScore) ? (0, Fe.F)(Math.round(Me.engagementScore)) : "-"
      })
    }

    function Le() {
      var ee, Me;
      const {
        t: Pe
      } = (0, Ue.A)(), fe = (0, Se.useNavigatePreserveSearch)(), {
        userContext: Ee,
        isUserContextUpdating: be
      } = (0, ie.c)(), le = (0, Ie.n)(), [Le, Ce] = (0, re.o)(), We = (Ye = Le.get(oe), Ae.some((ee => ee.scope === Ye)) ? Ye : Je);
      var Ye;
      const Te = function(ee) {
          return Ne.db.includes(ee) ? ee : null
        }(Le.get(we)),
        xe = (0, re.h)(Le.get(re.d)),
        [He, qe] = (0, Be.useState)(null),
        [ze, pe] = (0, Be.useState)(!1);

      function ce(ee) {
        Ce((Me => {
          (0, re.j)(Me, oe, ee.scope === Je ? null : ee.scope), (0, re.j)(Me, we, ee.category), (0, re.n)(Me, ee.page)
        }))
      }
      const je = !be && Ee.playerHasRank("developer"),
        se = je && "allGames" === We,
        he = je && "dormantGames" === We;
      (0, Be.useEffect)((() => {
        if (be) return;
        let ee = !1;
        return qe(null), pe(!1), Ke.e.getPublishedGamePreviews(Ee, {
          searchQuery: null,
          pageNumber: xe,
          pageSize: ae,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Te ? [Te] : [],
          upAndComing: !1,
          dormantGames: he,
          sortByEngagementScore: !0,
          firstPartyGameNames: se ? ge.d : void 0,
          includeOwners: !0
        }).then((Me => {
          ee || qe(Me)
        })).catch((Me => {
          console.error("Failed to load the studio leaderboard", Me), ee || pe(!0)
        })), () => {
          ee = !0
        }
      }), [be, se, he, Te, xe, Ee]);
      const te = null !== (ee = null === He || void 0 === He ? void 0 : He.results) && void 0 !== ee ? ee : null,
        eM = function(ee, Me, Pe) {
          const [fe, Ee] = (0, Be.useState)({}), Ne = Pe ? (null !== ee && void 0 !== ee ? ee : []).flatMap((ee => "firstPartyGame" === ee.type ? [(0, Qe.g)(ee.gameNameWithVariation, !0)] : [])).join(",") : "", Fe = (0, Be.useMemo)((() => "" === Ne ? [] : Ne.split(",")), [Ne]);
          return (0, Be.useEffect)((() => {
            if (0 === Fe.length) return void Ee({});
            let ee = !1;
            return Ke.e.getGamesByAnalyticsIds(Me, Fe).then((Me => {
              ee || Ee(Me)
            })).catch((ee => {
              console.error("Failed to load first party discoverability for the studio leaderboard", ee)
            })), () => {
              ee = !0
            }
          }), [Fe, Me]), fe
        }(te, Ee, je),
        MM = null !== te ? function(ee, Me, Pe, Be, fe) {
          return ee.map(((ee, Ee) => {
            var Ne;
            const Fe = Be + Ee + 1;
            if ("customGame" === ee.type) {
              const Me = ee.preview;
              return {
                key: Me.schematicId,
                position: Fe,
                thumbnail: (0, ne.jsx)(de.b, {
                  game: Me
                }),
                name: Me.name,
                owner: ee.owner,
                category: Me.gameCategory,
                ccu: Me.ccu,
                favourites: Me.favourites,
                discoverability: (0, ke.n)(Me) ? Me : null,
                url: (0, ve.x)((0, Qe.d)(Me.schematicId))
              }
            }
            const ge = ee.gameNameWithVariation,
              Ue = (0, Qe.g)(ge, !0);
            return {
              key: ge,
              position: Fe,
              thumbnail: (0, ne.jsx)(De.e, {
                game: ge
              }),
              name: (0, ve.v)(ge, fe),
              owner: null,
              category: (0, ve.j)(ge),
              ccu: (0, Ie.b)(ge, Me),
              favourites: null,
              discoverability: null !== (Ne = Pe[Ue]) && void 0 !== Ne ? Ne : null,
              url: (0, ve.x)(Ue)
            }
          }))
        }(te, le, eM, (xe - 1) * ae, Pe) : [],
        PM = !ze && null === He,
        BM = !PM && !ze && 0 === MM.length,
        fM = null !== (Me = null === He || void 0 === He ? void 0 : He.totalPages) && void 0 !== Me ? Me : 1;
      return (0, ne.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, ne.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, ne.jsx)("h1", {
            className: "StudioPageTitle",
            children: Pe("studio:leaderboard")
          })
        }), (0, ne.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!he && (0, ne.jsx)("div", {
            children: Pe("studio:leaderboardBanner")
          }), he && (0, ne.jsx)("div", {
            children: Pe("studio:leaderboardDormantBanner")
          }), (0, ne.jsx)("div", {
            children: Pe("studio:leaderboardMetricsBanner", {
              days: Xe
            })
          })]
        }), je && (0, ne.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: Ae.map((ee => (0, ne.jsx)(Oe.S, {
            active: We === ee.scope,
            onClick: () => {
              ce({
                scope: ee.scope,
                category: Te,
                page: 1
              })
            },
            children: Pe(ee.title)
          }, ee.scope)))
        }), (0, ne.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, ne.jsx)(Oe.S, {
            active: null === Te,
            onClick: () => {
              ce({
                scope: We,
                category: null,
                page: 1
              })
            },
            children: Pe("studio:leaderboardAllCategories")
          }), Ne.db.map((ee => (0, ne.jsx)(Oe.S, {
            active: Te === ee,
            onClick: () => {
              ce({
                scope: We,
                category: ee,
                page: 1
              })
            },
            children: (0, Ne.ub)(ee)
          }, ee)))]
        }), PM && (0, ne.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, ne.jsx)(Ze.d, {})
        }), ze && (0, ne.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Pe("studio:failedToLoadLeaderboard")
        }), BM && (0, ne.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Pe("studio:leaderboardEmpty")
        }), !PM && !ze && !BM && (0, ne.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, ne.jsx)(ue.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: Pe("general:game")
            }, {
              key: "owner",
              header: Pe("general:owner")
            }, ...null === Te ? [{
              key: "category",
              header: Pe("general:category")
            }] : [], ...je ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: Pe("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: Pe("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: Pe("studio:leaderboardSessionsPerPlayer")
            }, ...he ? [] : [{
              key: "ccu",
              header: Pe("studio:metricCcu")
            }], {
              key: "favourites",
              header: Pe("general:favourites")
            }],
            rows: MM,
            getRowKey: ee => ee.key,
            renderRow: ee => (0, ne.jsxs)("tr", {
              onClick: () => {
                fe(ee.url)
              },
              children: [(0, ne.jsx)(Ge, {
                position: ee.position
              }), (0, ne.jsx)("td", {
                children: (0, ne.jsx)(De.g, {
                  thumbnail: ee.thumbnail,
                  name: ee.name
                })
              }), (0, ne.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === ee.owner && "-", null !== ee.owner && (0, ne.jsx)(me.f, {
                  playerSocialPreview: ee.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === Te && (0, ne.jsx)("td", {
                children: (0, Ne.ub)(ee.category)
              }), je && (0, ne.jsx)(ye, {
                discoverability: ee.discoverability
              }), (0, ne.jsx)(Ve, {
                discoverability: ee.discoverability
              }), !he && (0, ne.jsx)("td", {
                children: null !== ee.ccu ? (0, Fe.F)(ee.ccu) : "-"
              }), (0, ne.jsx)("td", {
                children: null !== ee.favourites ? (0, Fe.F)(ee.favourites) : "-"
              })]
            })
          })
        }), !ze && (0, ne.jsx)(Re.e, {
          className: "AnimFadeIn",
          page: xe,
          totalPages: fM,
          onSetPage: ee => {
            ce({
              scope: We,
              category: Te,
              page: ee
            })
          }
        })]
      })
    }
  },
  6068: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      g: () => Ee
    });
    var Be = Pe(1799),
      fe = Pe(1456);

    function Ee(ee) {
      let {
        thumbnail: Me,
        name: Pe
      } = ee;
      return (0, fe.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, fe.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Me
        }), (0, fe.jsx)("span", {
          className: "StudioTableGameName",
          children: Pe
        })]
      })
    }

    function Ne(ee) {
      let {
        game: Me
      } = ee;
      return (0, fe.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Be.r)(Me),
        alt: ""
      })
    }
  },
  7582: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    const Be = {
      1: Pe(7585),
      2: Pe(7587),
      3: Pe(7591)
    }
  },
  6061: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        columns: Me,
        rows: Pe,
        getRowKey: fe,
        renderRow: Qe,
        className: Fe
      } = ee;
      return (0, Ne.jsxs)("table", {
        className: Ee()("Table", Fe),
        children: [(0, Ne.jsx)("thead", {
          children: (0, Ne.jsx)("tr", {
            children: Me.map((ee => (0, Ne.jsx)("th", {
              children: ee.header
            }, ee.key)))
          })
        }), (0, Ne.jsx)("tbody", {
          children: Pe.map(((ee, Me) => (0, Ne.jsx)(Be.Fragment, {
            children: Qe(ee, Me)
          }, fe(ee))))
        })]
      })
    }
  },
  6046: () => {},
  7585: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  7587: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  7591: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);