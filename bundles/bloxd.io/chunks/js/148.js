export const id = 148;
export const ids = [148];
export const modules = {
  7920: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ck
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1867),
      wk = jk(1982),
      Tk = jk(5161),
      ck = jk(835),
      yk = jk(5114),
      Uk = jk(6556),
      Ak = jk(1413);

    function Ck(kk) {
      let {
        game: Rk
      } = kk;
      const jk = (0, ck.is99NightsCrazyGamesBundle)() ? "large" : "small",
        rk = (0, yk.g)(Rk, jk),
        Ck = (0, Tk.f)(rk),
        Ek = void 0 !== Ck.blurhash;
      return (0, Ak.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ck.isLoading && !Ek && (0, Ak.jsx)(wk.c, {
          loaderType: "Secondary"
        }), !Ck.failed && (null !== Ck.src || Ek) && (0, Ak.jsx)("div", {
          className: Yk()("SchematicImage", Uk.g, {
            SchematicImageFadeIn: Ck.fadeIn && !Ek
          }),
          style: (0, Uk.f)(Ck),
          children: (0, Ak.jsx)(Uk.b, {
            image: Ck
          })
        }), Ck.failed && (0, Ak.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ak.jsx)(Qk.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9617: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => vk
    });
    jk(7911);
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(460),
      Tk = jk(1356),
      ck = jk(446),
      yk = jk(1348),
      Uk = jk(1528),
      Ak = jk(2015),
      Ck = jk(6570),
      Ek = jk(1454),
      Gk = jk(7920),
      Lk = jk(4940),
      Dk = jk(1970),
      bk = jk(7035),
      Bk = jk(7922),
      Ik = jk(1982),
      dk = jk(2034),
      lk = jk(7029),
      Sk = jk(4508),
      qk = jk(7931),
      nk = jk(9417),
      Kk = jk(2061),
      ak = jk(1413);
    const pk = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      zk = 25,
      Fk = "scope",
      Hk = "category",
      Zk = "customGames";
    const tk = 7,
      Xk = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function xk(kk) {
      let {
        position: Rk
      } = kk;
      const jk = nk.e[Rk];
      return (0, ak.jsxs)("td", {
        className: Qk()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== jk,
          [`StudioLeaderboardTopPosition${Rk}`]: void 0 !== jk
        }),
        children: [void 0 !== jk && (0, ak.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: jk,
          alt: ""
        }), Rk]
      })
    }

    function Jk(kk) {
      let {
        discoverability: Rk
      } = kk;
      const {
        playsPerDay: jk,
        avgPlaytimeMinutes: Yk,
        retention: Qk
      } = null === Rk ? Xk : (0, Ck.l)(Rk);
      return (0, ak.jsxs)(rk.Fragment, {
        children: [(0, ak.jsx)("td", {
          children: null !== jk ? (0, Ck.b)(jk) : "-"
        }), (0, ak.jsx)("td", {
          children: null !== Yk ? (0, Ck.e)(Yk) : "-"
        }), (0, ak.jsx)("td", {
          children: null !== Qk ? (0, Ck.h)(Qk) : "-"
        })]
      })
    }

    function Nk(kk) {
      let {
        discoverability: Rk
      } = kk;
      return (0, ak.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === Rk || void 0 === Rk ? void 0 : Rk.engagementScore) ? (0, ck.N)(Math.round(Rk.engagementScore)) : "-"
      })
    }

    function vk() {
      var kk, Rk;
      const {
        t: jk
      } = (0, Uk.D)(), Yk = (0, dk.useNavigatePreserveSearch)(), {
        userContext: Qk,
        isUserContextUpdating: nk
      } = (0, Ek.d)(), Xk = (0, Sk.l)(), [vk, fk] = (0, lk.n)(), ik = (Vk = vk.get(Fk), pk.some((kk => kk.scope === Vk)) ? Vk : Zk);
      var Vk;
      const sk = function(kk) {
          return wk.eb.includes(kk) ? kk : null
        }(vk.get(Hk)),
        uk = (0, lk.f)(vk.get(lk.c)),
        [Pk, mk] = (0, rk.useState)(null),
        [hk, gk] = (0, rk.useState)(!1);

      function ek(kk) {
        fk((Rk => {
          (0, lk.j)(Rk, Fk, kk.scope === Zk ? null : kk.scope), (0, lk.j)(Rk, Hk, kk.category), (0, lk.l)(Rk, kk.page)
        }))
      }
      const Wk = !nk && Qk.playerHasRank("developer"),
        Ok = Wk && "allGames" === ik,
        Mk = Wk && "dormantGames" === ik;
      (0, rk.useEffect)((() => {
        if (nk) return;
        let kk = !1;
        return mk(null), gk(!1), Ak.d.getPublishedGamePreviews(Qk, {
          searchQuery: null,
          pageNumber: uk,
          pageSize: zk,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== sk ? [sk] : [],
          upAndComing: !1,
          dormantGames: Mk,
          sortByEngagementScore: !0,
          firstPartyGameNames: Ok ? yk.e : void 0,
          includeOwners: !0
        }).then((Rk => {
          kk || mk(Rk)
        })).catch((Rk => {
          console.error("Failed to load the studio leaderboard", Rk), kk || gk(!0)
        })), () => {
          kk = !0
        }
      }), [nk, Ok, Mk, sk, uk, Qk]);
      const kR = null !== (kk = null === Pk || void 0 === Pk ? void 0 : Pk.results) && void 0 !== kk ? kk : null,
        RR = function(kk, Rk, jk) {
          const [Yk, Qk] = (0, rk.useState)({}), wk = jk ? (null !== kk && void 0 !== kk ? kk : []).flatMap((kk => "firstPartyGame" === kk.type ? [(0, Tk.g)(kk.gameNameWithVariation, !0)] : [])).join(",") : "", ck = (0, rk.useMemo)((() => "" === wk ? [] : wk.split(",")), [wk]);
          return (0, rk.useEffect)((() => {
            if (0 === ck.length) return void Qk({});
            let kk = !1;
            return Ak.d.getGamesByAnalyticsIds(Rk, ck).then((Rk => {
              kk || Qk(Rk)
            })).catch((kk => {
              console.error("Failed to load first party discoverability for the studio leaderboard", kk)
            })), () => {
              kk = !0
            }
          }), [ck, Rk]), Yk
        }(kR, Qk, Wk),
        jR = null !== kR ? function(kk, Rk, jk, rk, Yk) {
          return kk.map(((kk, Qk) => {
            var wk;
            const ck = rk + Qk + 1;
            if ("customGame" === kk.type) {
              const Rk = kk.preview;
              return {
                key: Rk.schematicId,
                position: ck,
                thumbnail: (0, ak.jsx)(Gk.b, {
                  game: Rk
                }),
                name: Rk.name,
                owner: kk.owner,
                category: Rk.gameCategory,
                ccu: Rk.ccu,
                favourites: Rk.favourites,
                discoverability: (0, Ck.m)(Rk) ? Rk : null,
                url: (0, Kk.n)((0, Tk.c)(Rk.schematicId))
              }
            }
            const yk = kk.gameNameWithVariation,
              Uk = (0, Tk.g)(yk, !0);
            return {
              key: yk,
              position: ck,
              thumbnail: (0, ak.jsx)(qk.e, {
                game: yk
              }),
              name: (0, Kk.l)(yk, Yk),
              owner: null,
              category: (0, Kk.h)(yk),
              ccu: (0, Sk.c)(yk, Rk),
              favourites: null,
              discoverability: null !== (wk = jk[Uk]) && void 0 !== wk ? wk : null,
              url: (0, Kk.n)(Uk)
            }
          }))
        }(kR, Xk, RR, (uk - 1) * zk, jk) : [],
        rR = !hk && null === Pk,
        YR = !rR && !hk && 0 === jR.length,
        QR = null !== (Rk = null === Pk || void 0 === Pk ? void 0 : Pk.totalPages) && void 0 !== Rk ? Rk : 1;
      return (0, ak.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, ak.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, ak.jsx)("h1", {
            className: "StudioPageTitle",
            children: jk("studio:leaderboard")
          })
        }), (0, ak.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!Mk && (0, ak.jsx)("div", {
            children: jk("studio:leaderboardBanner")
          }), Mk && (0, ak.jsx)("div", {
            children: jk("studio:leaderboardDormantBanner")
          }), (0, ak.jsx)("div", {
            children: jk("studio:leaderboardMetricsBanner", {
              days: tk
            })
          })]
        }), Wk && (0, ak.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: pk.map((kk => (0, ak.jsx)(Dk._, {
            active: ik === kk.scope,
            onClick: () => {
              ek({
                scope: kk.scope,
                category: sk,
                page: 1
              })
            },
            children: jk(kk.title)
          }, kk.scope)))
        }), (0, ak.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, ak.jsx)(Dk._, {
            active: null === sk,
            onClick: () => {
              ek({
                scope: ik,
                category: null,
                page: 1
              })
            },
            children: jk("studio:leaderboardAllCategories")
          }), wk.eb.map((kk => (0, ak.jsx)(Dk._, {
            active: sk === kk,
            onClick: () => {
              ek({
                scope: ik,
                category: kk,
                page: 1
              })
            },
            children: (0, wk.sb)(kk)
          }, kk)))]
        }), rR && (0, ak.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, ak.jsx)(Ik.c, {})
        }), hk && (0, ak.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: jk("studio:failedToLoadLeaderboard")
        }), YR && (0, ak.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: jk("studio:leaderboardEmpty")
        }), !rR && !hk && !YR && (0, ak.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, ak.jsx)(Bk.e, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: jk("general:game")
            }, {
              key: "owner",
              header: jk("general:owner")
            }, ...null === sk ? [{
              key: "category",
              header: jk("general:category")
            }] : [], ...Wk ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: jk("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: jk("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: jk("studio:leaderboardSessionsPerPlayer")
            }, ...Mk ? [] : [{
              key: "ccu",
              header: jk("studio:metricCcu")
            }], {
              key: "favourites",
              header: jk("general:favourites")
            }],
            rows: jR,
            getRowKey: kk => kk.key,
            renderRow: kk => (0, ak.jsxs)("tr", {
              onClick: () => {
                Yk(kk.url)
              },
              children: [(0, ak.jsx)(xk, {
                position: kk.position
              }), (0, ak.jsx)("td", {
                children: (0, ak.jsx)(qk.i, {
                  thumbnail: kk.thumbnail,
                  name: kk.name
                })
              }), (0, ak.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === kk.owner && "-", null !== kk.owner && (0, ak.jsx)(Lk.e, {
                  playerSocialPreview: kk.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === sk && (0, ak.jsx)("td", {
                children: (0, wk.sb)(kk.category)
              }), Wk && (0, ak.jsx)(Nk, {
                discoverability: kk.discoverability
              }), (0, ak.jsx)(Jk, {
                discoverability: kk.discoverability
              }), !Mk && (0, ak.jsx)("td", {
                children: null !== kk.ccu ? (0, ck.N)(kk.ccu) : "-"
              }), (0, ak.jsx)("td", {
                children: null !== kk.favourites ? (0, ck.N)(kk.favourites) : "-"
              })]
            })
          })
        }), !hk && (0, ak.jsx)(bk.e, {
          className: "AnimFadeIn",
          page: uk,
          totalPages: QR,
          onSetPage: kk => {
            ek({
              scope: ik,
              category: sk,
              page: kk
            })
          }
        })]
      })
    }
  },
  7931: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      i: () => Qk
    });
    var rk = jk(2061),
      Yk = jk(1413);

    function Qk(kk) {
      let {
        thumbnail: Rk,
        name: jk
      } = kk;
      return (0, Yk.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Yk.jsx)("div", {
          className: "StudioTableThumbnail",
          children: Rk
        }), (0, Yk.jsx)("span", {
          className: "StudioTableGameName",
          children: jk
        })]
      })
    }

    function wk(kk) {
      let {
        game: Rk
      } = kk;
      return (0, Yk.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, rk.k)(Rk),
        alt: ""
      })
    }
  },
  9417: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = {
      1: jk(9426),
      2: jk(9435),
      3: jk(9442)
    }
  },
  7922: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1413);

    function Tk(kk) {
      let {
        columns: Rk,
        rows: jk,
        getRowKey: Yk,
        renderRow: Tk,
        className: ck
      } = kk;
      return (0, wk.jsxs)("table", {
        className: Qk()("Table", ck),
        children: [(0, wk.jsx)("thead", {
          children: (0, wk.jsx)("tr", {
            children: Rk.map((kk => (0, wk.jsx)("th", {
              children: kk.header
            }, kk.key)))
          })
        }), (0, wk.jsx)("tbody", {
          children: jk.map(((kk, Rk) => (0, wk.jsx)(rk.Fragment, {
            children: Tk(kk, Rk)
          }, Yk(kk))))
        })]
      })
    }
  },
  7911: () => {},
  9426: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9435: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9442: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);