export const id = 147;
export const ids = [147];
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
  7908: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Kk
    });
    jk(7911);
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(460),
      Tk = jk(1356),
      ck = jk(446),
      yk = jk(1528),
      Uk = jk(1454),
      Ak = jk(2015),
      Ck = jk(7920),
      Ek = jk(1970),
      Gk = jk(7922),
      Lk = jk(1982),
      Dk = jk(2034),
      bk = jk(3087),
      Bk = jk(1867),
      Ik = jk(1348),
      dk = jk(4508),
      lk = jk(7931),
      Sk = jk(2061),
      qk = jk(1413);

    function nk() {
      const {
        t: kk
      } = (0, yk.D)(), Rk = (0, Dk.useNavigatePreserveSearch)(), jk = (0, dk.l)(), Yk = (0, rk.useMemo)((() => [...Ik.e].sort(((Rk, rk) => {
        var Yk, Qk;
        const wk = (null !== (Yk = (0, dk.c)(rk, jk)) && void 0 !== Yk ? Yk : 0) - (null !== (Qk = (0, dk.c)(Rk, jk)) && void 0 !== Qk ? Qk : 0);
        return 0 !== wk ? wk : (0, Sk.l)(Rk, kk).localeCompare((0, Sk.l)(rk, kk))
      }))), [jk, kk]);
      return (0, qk.jsxs)(qk.Fragment, {
        children: [(0, qk.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, qk.jsx)("h1", {
            className: "StudioPageTitle",
            children: kk("studio:firstPartyGames")
          })
        }), (0, qk.jsx)(Gk.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: kk("general:game")
          }, {
            key: "ccu",
            header: kk("studio:metricCcu")
          }],
          rows: Yk,
          getRowKey: kk => kk,
          renderRow: rk => {
            var Yk;
            return (0, qk.jsxs)("tr", {
              onClick: () => {
                Rk((0, Sk.n)((0, Tk.g)(rk, !0)))
              },
              children: [(0, qk.jsx)("td", {
                children: (0, qk.jsx)(lk.i, {
                  thumbnail: (0, qk.jsx)(lk.e, {
                    game: rk
                  }),
                  name: (0, Sk.l)(rk, kk)
                })
              }), (0, qk.jsx)("td", {
                children: (0, ck.N)(null !== (Yk = (0, dk.c)(rk, jk)) && void 0 !== Yk ? Yk : 0)
              })]
            })
          }
        })]
      })
    }

    function Kk() {
      const {
        t: kk
      } = (0, yk.D)(), Rk = (0, Dk.useNavigatePreserveSearch)(), {
        userContext: jk,
        isUserContextUpdating: Yk
      } = (0, Uk.d)(), {
        isCreating: Ik,
        create: dk
      } = (0, bk.j)(), [Kk, ak] = (0, rk.useState)(null), [pk, zk] = (0, rk.useState)(null), [Fk, Hk] = (0, rk.useState)(!1);
      (0, rk.useEffect)((() => {
        Yk || (Hk(!1), Ak.d.getPublishedGamePreviews(jk, {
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
          ak({
            ...kk,
            results: (0, wk.nb)(kk.results)
          })
        })).catch((kk => {
          console.error("Failed to get owned published games", kk), Hk(!0)
        })), Ak.d.getOwnedUnpublishedGames(jk).then((kk => {
          zk(kk)
        })).catch((kk => {
          console.error("Failed to get owned unpublished games", kk), Hk(!0)
        })))
      }), [Yk, jk]);
      const Zk = null !== Kk && null !== pk ? [...Kk.results, ...pk] : [],
        tk = !Fk && (null === Kk || null === pk),
        Xk = !tk && !Fk && 0 === Zk.length,
        xk = !Yk && jk.playerHasRank("developer");
      return (0, qk.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, qk.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, qk.jsx)("h1", {
            className: "StudioPageTitle",
            children: kk("studio:myGames")
          }), (0, qk.jsxs)(Ek.j, {
            onClick: dk,
            loading: Ik,
            children: [(0, qk.jsx)(Bk.e, {
              name: "plus"
            }), " ", kk("homePage:createCustomGame")]
          })]
        }), tk && (0, qk.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, qk.jsx)(Lk.c, {})
        }), Fk && (0, qk.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: kk("studio:failedToLoadGames")
        }), Xk && (0, qk.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: kk("studio:noGamesYet")
        }), !tk && !Fk && !Xk && (0, qk.jsx)(Gk.e, {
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
          rows: Zk,
          getRowKey: kk => kk.schematicId,
          renderRow: jk => {
            const rk = function(kk) {
              return (0, Sk.e)(kk.gamePublished, "takenDown" in kk && kk.takenDown)
            }(jk);
            return (0, qk.jsxs)("tr", {
              onClick: () => {
                var kk;
                kk = jk.schematicId, Rk((0, Sk.n)((0, Tk.c)(kk)))
              },
              children: [(0, qk.jsx)("td", {
                children: (0, qk.jsx)(lk.i, {
                  thumbnail: (0, qk.jsx)(Ck.b, {
                    game: jk
                  }),
                  name: jk.name
                })
              }), (0, qk.jsx)("td", {
                children: (0, qk.jsx)("span", {
                  className: Qk()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === rk,
                    StudioGameListStatusChipTakenDown: "takenDown" === rk
                  }),
                  children: (0, Sk.d)(kk, rk)
                })
              }), (0, qk.jsx)("td", {
                children: (0, ck.N)(jk.ccu)
              }), (0, qk.jsx)("td", {
                children: (0, ck.N)(jk.favourites)
              })]
            })
          }
        }), xk && (0, qk.jsx)(nk, {})]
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
  7911: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);