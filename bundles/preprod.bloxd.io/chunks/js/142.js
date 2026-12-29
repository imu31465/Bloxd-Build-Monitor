export const id = 142;
export const ids = [142];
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
  8694: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => nk
    });
    Ck(8701);
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(447),
      ik = Ck(1340),
      Gk = Ck(745),
      Vk = Ck(1510),
      Yk = Ck(1414),
      dk = Ck(2058),
      uk = Ck(8708),
      Kk = Ck(2007),
      Qk = Ck(8715),
      Jk = Ck(2019),
      Pk = Ck(2079),
      xk = Ck(3250),
      ck = Ck(1917),
      Ak = Ck(1334),
      yk = Ck(5001),
      Uk = Ck(8724),
      Rk = Ck(2102),
      lk = Ck(1402);

    function pk() {
      const {
        t: kk
      } = (0, Vk.D)(), ek = (0, Pk.useNavigatePreserveSearch)(), Ck = (0, yk.h)(), Sk = (0, Xk.useMemo)((() => [...Ak.e].sort(((ek, Xk) => {
        var Sk, Tk;
        const wk = (null !== (Sk = (0, yk.b)(Xk, Ck)) && void 0 !== Sk ? Sk : 0) - (null !== (Tk = (0, yk.b)(ek, Ck)) && void 0 !== Tk ? Tk : 0);
        return 0 !== wk ? wk : (0, Rk.o)(ek, kk).localeCompare((0, Rk.o)(Xk, kk))
      }))), [Ck, kk]);
      return (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, lk.jsx)("h1", {
            className: "StudioPageTitle",
            children: kk("studio:firstPartyGames")
          })
        }), (0, lk.jsx)(Qk.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: kk("general:game")
          }, {
            key: "ccu",
            header: kk("studio:metricCcu")
          }],
          rows: Sk,
          getRowKey: kk => kk,
          renderRow: Xk => {
            var Sk;
            return (0, lk.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                ek((0, Rk.s)((0, ik.c)(Xk, !0)))
              },
              children: [(0, lk.jsx)("td", {
                children: (0, lk.jsx)(Uk.e, {
                  thumbnail: (0, lk.jsx)(Uk.c, {
                    game: Xk
                  }),
                  name: (0, Rk.o)(Xk, kk)
                })
              }), (0, lk.jsx)("td", {
                children: (0, Gk.K)(null !== (Sk = (0, yk.b)(Xk, Ck)) && void 0 !== Sk ? Sk : 0)
              })]
            })
          }
        })]
      })
    }

    function nk() {
      const {
        t: kk
      } = (0, Vk.D)(), ek = (0, Pk.useNavigatePreserveSearch)(), {
        userContext: Ck,
        isUserContextUpdating: Sk
      } = (0, Yk.b)(), {
        isCreating: Ak,
        create: yk
      } = (0, xk.j)(), [nk, fk] = (0, Xk.useState)(null), [Zk, ak] = (0, Xk.useState)(null), [qk, bk] = (0, Xk.useState)(!1);
      (0, Xk.useEffect)((() => {
        Sk || (bk(!1), dk.c.getPublishedGamePreviews(Ck, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((kk => {
          fk({
            ...kk,
            results: (0, wk.tb)(kk.results)
          })
        })).catch((kk => {
          console.error("Failed to get owned published games", kk), bk(!0)
        })), dk.c.getOwnedUnpublishedGames(Ck).then((kk => {
          ak(kk)
        })).catch((kk => {
          console.error("Failed to get owned unpublished games", kk), bk(!0)
        })))
      }), [Sk, Ck]);
      const rk = null !== nk && null !== Zk ? [...nk.results, ...Zk] : [],
        Mk = !qk && (null === nk || null === Zk),
        jk = !Mk && !qk && 0 === rk.length,
        Lk = !Sk && Ck.playerHasRank("developer");
      return (0, lk.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, lk.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, lk.jsx)("h1", {
            className: "StudioPageTitle",
            children: kk("studio:myGames")
          }), (0, lk.jsxs)(Kk.i, {
            onClick: yk,
            loading: Ak,
            children: [(0, lk.jsx)(ck.c, {
              name: "plus"
            }), " ", kk("homePage:createCustomGame")]
          })]
        }), Mk && (0, lk.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, lk.jsx)(Jk.b, {})
        }), qk && (0, lk.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: kk("studio:failedToLoadGames")
        }), jk && (0, lk.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: kk("studio:noGamesYet")
        }), !Mk && !qk && !jk && (0, lk.jsx)(Qk.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: kk("general:game")
          }, {
            key: "status",
            header: kk("general:status")
          }, {
            key: "ccu",
            header: kk("studio:metricCcu")
          }, {
            key: "favourites",
            header: kk("general:favourites")
          }],
          rows: rk,
          getRowKey: kk => kk.schematicId,
          renderRow: Ck => {
            const Xk = function(kk) {
              return (0, Rk.f)(kk.gamePublished, "takenDown" in kk && kk.takenDown)
            }(Ck);
            return (0, lk.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                var kk;
                kk = Ck.schematicId, ek((0, Rk.s)((0, ik.b)(kk)))
              },
              children: [(0, lk.jsx)("td", {
                children: (0, lk.jsx)(Uk.e, {
                  thumbnail: (0, lk.jsx)(uk.e, {
                    game: Ck
                  }),
                  name: Ck.name
                })
              }), (0, lk.jsx)("td", {
                children: (0, lk.jsx)("span", {
                  className: Tk()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === Xk,
                    StudioGameListStatusChipTakenDown: "takenDown" === Xk
                  }),
                  children: (0, Rk.e)(kk, Xk)
                })
              }), (0, lk.jsx)("td", {
                children: (0, Gk.K)(Ck.ccu)
              }), (0, lk.jsx)("td", {
                children: (0, Gk.K)(Ck.favourites)
              })]
            })
          }
        }), Lk && (0, lk.jsx)(pk, {})]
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
  8701: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);