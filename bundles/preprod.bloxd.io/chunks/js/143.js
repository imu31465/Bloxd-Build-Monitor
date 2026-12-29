export const id = 143;
export const ids = [143];
export const modules = {
  8708: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1917),
      wk = Ck(2019),
      ik = Ck(5812),
      Gk = Ck(814),
      Vk = Ck(5784),
      Yk = Ck(7178),
      dk = Ck(1402);

    function uk(kk) {
      let {
        game: ek,
        defer: Ck = !1
      } = kk;
      const Xk = (0, Gk.is99NightsCrazyGamesBundle)() ? "large" : "small",
        uk = (0, Vk.g)(ek, Xk),
        Kk = (0, ik.e)(uk, {
          defer: Ck
        }),
        Qk = void 0 !== Kk.blurhash;
      return (0, dk.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Kk.isLoading && !Qk && (0, dk.jsx)(wk.b, {
          loaderType: "Secondary"
        }), !Kk.failed && (null !== Kk.src || Qk) && (0, dk.jsx)("div", {
          className: Sk()("SchematicImage", Yk.j, {
            SchematicImageFadeIn: Kk.fadeIn && !Qk
          }),
          style: (0, Yk.h)(Kk),
          children: (0, dk.jsx)(Yk.d, {
            image: Kk
          })
        }), Kk.failed && (0, dk.jsx)("div", {
          className: "SchematicImageError",
          children: (0, dk.jsx)(Tk.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10479: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => sk
    });
    Ck(8701);
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(447),
      ik = Ck(10471),
      Gk = Ck(1340),
      Vk = Ck(745),
      Yk = Ck(1334),
      dk = Ck(1510),
      uk = Ck(2058),
      Kk = Ck(7196),
      Qk = Ck(1414),
      Jk = Ck(8708),
      Pk = Ck(5535),
      xk = Ck(5539),
      ck = Ck(2007),
      Ak = Ck(7747),
      yk = Ck(8715),
      Uk = Ck(2019),
      Rk = Ck(2079),
      lk = Ck(7741),
      pk = Ck(5001),
      nk = Ck(10487),
      fk = Ck(8724),
      Zk = Ck(10261),
      ak = Ck(2102),
      qk = Ck(1402);
    const bk = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      rk = 25,
      Mk = "scope",
      jk = "category",
      Lk = "customGames";
    const zk = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function hk(kk) {
      let {
        position: ek
      } = kk;
      const Ck = Zk.d[ek];
      return (0, qk.jsxs)("td", {
        className: Tk()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== Ck,
          [`StudioLeaderboardTopPosition${ek}`]: void 0 !== Ck
        }),
        children: [void 0 !== Ck && (0, qk.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: Ck,
          alt: ""
        }), ek]
      })
    }

    function Dk(kk) {
      let {
        discoverability: ek
      } = kk;
      const {
        playsPerDay: Ck,
        avgPlaytimeMinutes: Sk,
        retention: Tk
      } = null === ek ? zk : (0, Kk.n)(ek);
      return (0, qk.jsxs)(Xk.Fragment, {
        children: [(0, qk.jsx)("td", {
          children: null !== Ck ? (0, Kk.e)(Ck) : "-"
        }), (0, qk.jsx)("td", {
          children: null !== Sk ? (0, Kk.i)(Sk) : "-"
        }), (0, qk.jsx)("td", {
          children: null !== Tk ? (0, Kk.k)(Tk) : "-"
        })]
      })
    }

    function Ek(kk) {
      let {
        discoverability: ek
      } = kk;
      return (0, qk.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === ek || void 0 === ek ? void 0 : ek.engagementScore) ? (0, Vk.K)(Math.round(ek.engagementScore)) : "-"
      })
    }

    function sk() {
      var kk, ek;
      const {
        t: Ck
      } = (0, dk.D)(), Sk = (0, Rk.useNavigatePreserveSearch)(), {
        userContext: Tk,
        isUserContextUpdating: Zk
      } = (0, Qk.b)(), zk = (0, pk.h)(), [sk, Ik] = (0, lk.o)(), tk = (Wk = sk.get(Mk), bk.some((kk => kk.scope === Wk)) ? Wk : Lk);
      var Wk;
      const Hk = function(kk) {
          return wk.gb.includes(kk) ? kk : null
        }(sk.get(jk)),
        vk = (0, lk.e)(sk.get(lk.c)),
        [mk, Ok] = (0, Xk.useState)(null),
        [gk, Nk] = (0, Xk.useState)(!1);

      function Bk(kk) {
        Ik((ek => {
          (0, lk.g)(ek, Mk, kk.scope === Lk ? null : kk.scope), (0, lk.g)(ek, jk, kk.category), (0, lk.k)(ek, kk.page)
        }))
      }
      const Fk = !Zk && Tk.playerHasRank("developer"),
        ke = Fk && "allGames" === tk,
        ee = Fk && "dormantGames" === tk;
      (0, Xk.useEffect)((() => {
        if (Zk) return;
        let kk = !1;
        return Ok(null), Nk(!1), uk.c.getPublishedGamePreviews(Tk, {
          searchQuery: null,
          pageNumber: vk,
          pageSize: rk,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Hk ? [Hk] : [],
          upAndComing: !1,
          dormantGames: ee,
          sortByEngagementScore: !0,
          firstPartyGameNames: ke ? Yk.e : void 0,
          includeOwners: !0
        }).then((ek => {
          kk || Ok(ek)
        })).catch((ek => {
          console.error("Failed to load the studio leaderboard", ek), kk || Nk(!0)
        })), () => {
          kk = !0
        }
      }), [Zk, ke, ee, Hk, vk, Tk]);
      const Ce = null !== (kk = null === mk || void 0 === mk ? void 0 : mk.results) && void 0 !== kk ? kk : null,
        Xe = function(kk, ek, Ck) {
          const [Sk, Tk] = (0, Xk.useState)({}), wk = Ck ? (null !== kk && void 0 !== kk ? kk : []).flatMap((kk => "firstPartyGame" === kk.type ? [(0, Gk.c)(kk.gameNameWithVariation, !0)] : [])).join(",") : "", ik = (0, Xk.useMemo)((() => "" === wk ? [] : wk.split(",")), [wk]);
          return (0, Xk.useEffect)((() => {
            if (0 === ik.length) return void Tk({});
            let kk = !1;
            return uk.c.getGamesByAnalyticsIds(ek, ik).then((ek => {
              kk || Tk(ek)
            })).catch((kk => {
              console.error("Failed to load first party discoverability for the studio leaderboard", kk)
            })), () => {
              kk = !0
            }
          }), [ik, ek]), Sk
        }(Ce, Tk, Fk),
        Se = null !== Ce ? function(kk, ek, Ck, Xk, Sk) {
          return kk.map(((kk, Tk) => {
            var wk;
            const Vk = Xk + Tk + 1;
            if ("customGame" === kk.type) {
              const ek = kk.preview,
                Ck = (0, Kk.s)(ek) ? ek : null;
              return {
                key: ek.schematicId,
                position: Vk,
                thumbnail: (0, qk.jsx)(Jk.e, {
                  game: ek
                }),
                name: ek.name,
                owner: kk.owner,
                category: ek.gameCategory,
                ccu: ek.ccu,
                favourites: ek.favourites,
                discoverability: Ck,
                earnings: null !== Ck ? (0, ik.g)(Ck) : null,
                url: (0, ak.s)((0, Gk.b)(ek.schematicId))
              }
            }
            const Yk = kk.gameNameWithVariation,
              dk = (0, Gk.c)(Yk, !0);
            return {
              key: Yk,
              position: Vk,
              thumbnail: (0, qk.jsx)(fk.c, {
                game: Yk
              }),
              name: (0, ak.o)(Yk, Sk),
              owner: null,
              category: (0, ak.h)(Yk),
              ccu: (0, pk.b)(Yk, ek),
              favourites: null,
              discoverability: null !== (wk = Ck[dk]) && void 0 !== wk ? wk : null,
              earnings: null,
              url: (0, ak.s)(dk)
            }
          }))
        }(Ce, zk, Xe, (vk - 1) * rk, Ck) : [],
        oe = !gk && null === mk,
        Te = !oe && !gk && 0 === Se.length,
        we = null !== (ek = null === mk || void 0 === mk ? void 0 : mk.totalPages) && void 0 !== ek ? ek : 1;
      return (0, qk.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, qk.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, qk.jsx)("h1", {
            className: "StudioPageTitle",
            children: Ck("studio:leaderboard")
          })
        }), (0, qk.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!ee && (0, qk.jsx)("div", {
            children: Ck("studio:leaderboardBanner")
          }), ee && (0, qk.jsx)("div", {
            children: Ck("studio:leaderboardDormantBanner")
          }), (0, qk.jsx)("div", {
            children: Ck("studio:leaderboardMetricsBanner", {
              days: wk.ob
            })
          })]
        }), Fk && (0, qk.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: bk.map((kk => (0, qk.jsx)(ck._, {
            active: tk === kk.scope,
            onClick: () => {
              Bk({
                scope: kk.scope,
                category: Hk,
                page: 1
              })
            },
            children: Ck(kk.title)
          }, kk.scope)))
        }), (0, qk.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, qk.jsx)(ck._, {
            active: null === Hk,
            onClick: () => {
              Bk({
                scope: tk,
                category: null,
                page: 1
              })
            },
            children: Ck("studio:leaderboardAllCategories")
          }), wk.gb.map((kk => (0, qk.jsx)(ck._, {
            active: Hk === kk,
            onClick: () => {
              Bk({
                scope: tk,
                category: kk,
                page: 1
              })
            },
            children: (0, wk.zb)(kk)
          }, kk)))]
        }), oe && (0, qk.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, qk.jsx)(Uk.b, {})
        }), gk && (0, qk.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Ck("studio:failedToLoadLeaderboard")
        }), Te && (0, qk.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Ck("studio:leaderboardEmpty")
        }), !oe && !gk && !Te && (0, qk.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, qk.jsx)(yk.d, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: Ck("general:game")
            }, {
              key: "owner",
              header: Ck("general:owner")
            }, ...null === Hk ? [{
              key: "category",
              header: Ck("general:category")
            }] : [], ...Fk ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: Ck("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: Ck("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: Ck("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: Ck("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: Ck("general:favourites")
            }],
            rows: Se,
            getRowKey: kk => kk.key,
            renderRow: kk => (0, qk.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: ek => {
                null === ek.target.closest(`[${xk.g}]`) && Sk(kk.url)
              },
              children: [(0, qk.jsx)(hk, {
                position: kk.position
              }), (0, qk.jsx)("td", {
                children: (0, qk.jsx)(fk.e, {
                  thumbnail: kk.thumbnail,
                  name: kk.name,
                  ccu: ee ? null : kk.ccu
                })
              }), (0, qk.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === kk.owner && "-", null !== kk.owner && (0, qk.jsx)(Pk.g, {
                  playerSocialPreview: kk.owner,
                  showLocation: !1
                })]
              }), null === Hk && (0, qk.jsx)("td", {
                children: (0, wk.zb)(kk.category)
              }), Fk && (0, qk.jsx)(Ek, {
                discoverability: kk.discoverability
              }), (0, qk.jsx)(Dk, {
                discoverability: kk.discoverability
              }), (0, qk.jsx)(nk.d, {
                earnings: kk.earnings
              }), (0, qk.jsx)("td", {
                children: null !== kk.favourites ? (0, Vk.K)(kk.favourites) : "-"
              })]
            })
          })
        }), !gk && (0, qk.jsx)(Ak.b, {
          className: "AnimFadeIn",
          page: vk,
          totalPages: we,
          onSetPage: kk => {
            Bk({
              scope: tk,
              category: Hk,
              page: kk
            })
          }
        })]
      })
    }
  },
  8724: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk,
      e: () => Vk
    });
    var Xk = Ck(745),
      Sk = Ck(1510),
      Tk = Ck(1884),
      wk = Ck(2102),
      ik = Ck(1402);

    function Gk(kk) {
      let {
        ccu: ek
      } = kk;
      const {
        t: Ck
      } = (0, Sk.D)(), wk = Ck("studio:liveCcu", {
        players: (0, Xk.K)(ek)
      });
      return (0, ik.jsx)(Tk.g, {
        tooltipInner: wk,
        hoverOnly: !0,
        children: (0, ik.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": wk,
          children: (0, Xk.K)(ek)
        })
      })
    }

    function Vk(kk) {
      let {
        thumbnail: ek,
        name: Ck,
        ccu: Xk = null
      } = kk;
      return (0, ik.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, ik.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [ek, null !== Xk && (0, ik.jsx)(Gk, {
            ccu: Xk
          })]
        }), (0, ik.jsx)("span", {
          className: "StudioTableGameName",
          children: Ck
        })]
      })
    }

    function Yk(kk) {
      let {
        game: ek
      } = kk;
      return (0, ik.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, wk.m)(ek),
        alt: ""
      })
    }
  },
  10487: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => dk,
      g: () => Yk,
      j: () => Vk
    });
    var Xk = Ck(10471),
      Sk = Ck(745),
      Tk = Ck(1510),
      wk = Ck(4702),
      ik = Ck(1884),
      Gk = Ck(1402);

    function Vk(kk) {
      const ek = (0, Xk.d)(kk);
      return 0 === ek ? (0, Sk.K)(Math.round(kk)) : kk.toLocaleString(void 0, {
        minimumFractionDigits: ek,
        maximumFractionDigits: ek
      })
    }
    const Yk = [{
      id: "superGems",
      icon: (0, Gk.jsx)(wk.f, {})
    }, {
      id: "memberCores",
      icon: (0, Gk.jsx)(wk.d, {})
    }];

    function dk(kk) {
      let {
        earnings: ek
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)();
      return null === ek ? (0, Gk.jsx)("td", {
        children: "-"
      }) : (0, Gk.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Gk.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: Vk(ek.total)
        }), (0, Gk.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: Yk.map((kk => {
            let {
              id: Xk,
              icon: Sk
            } = kk;
            const Tk = Ck(`creatorMonetise:earningsPerPlayer_${Xk}`),
              wk = Vk(ek[Xk]);
            return (0, Gk.jsx)(ik.g, {
              tooltipInner: Tk,
              hoverOnly: !0,
              children: (0, Gk.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${Tk}: ${wk}`,
                children: [Sk, wk]
              })
            }, Xk)
          }))
        })]
      })
    }
  },
  10261: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk
    });
    const Xk = {
      1: Ck(10267),
      2: Ck(10272),
      3: Ck(10281)
    }
  },
  8715: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1402);

    function ik(kk) {
      let {
        columns: ek,
        rows: Ck,
        getRowKey: Sk,
        renderRow: ik,
        className: Gk,
        style: Vk
      } = kk;
      return (0, wk.jsxs)("table", {
        className: Tk()("Table", Gk),
        style: Vk,
        children: [(0, wk.jsx)("thead", {
          children: (0, wk.jsx)("tr", {
            children: ek.map((kk => (0, wk.jsx)("th", {
              children: kk.header
            }, kk.key)))
          })
        }), (0, wk.jsx)("tbody", {
          children: Ck.map(((kk, ek) => (0, wk.jsx)(Xk.Fragment, {
            children: ik(kk, ek)
          }, Sk(kk))))
        })]
      })
    }
  },
  10471: (kk, ek, Ck) => {
    function Xk(kk) {
      return Math.round(10 * kk) >= 1e3 ? 0 : Math.round(100 * kk) < 100 ? 2 : 1
    }

    function Sk(kk) {
      const {
        earningsPerPlayer_total: ek,
        earningsPerPlayer_superGems: Ck,
        earningsPerPlayer_memberCores: Xk
      } = kk;
      return void 0 === ek || void 0 === Ck || void 0 === Xk ? null : {
        total: ek,
        superGems: Ck,
        memberCores: Xk
      }
    }
    Ck.d(ek, {
      d: () => Xk,
      g: () => Sk
    })
  },
  8701: () => {},
  10267: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10272: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10281: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);