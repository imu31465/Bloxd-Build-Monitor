export const id = 154;
export const ids = [154];
export const modules = {
  10492: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => dC
    });
    Ck(8701);
    var Xk = Ck(62),
      Sk = Ck(2092),
      Tk = Ck(1510),
      wk = Ck(1917),
      ik = Ck(2019),
      Gk = Ck(2007),
      Vk = Ck(1411),
      Yk = Ck(1414),
      dk = Ck(1168),
      uk = Ck(10500),
      Kk = Ck(10505),
      Qk = Ck(8040),
      Jk = Ck(10522),
      Pk = Ck(10454),
      xk = Ck(10462),
      ck = (Ck(10460), Ck(447)),
      Ak = Ck(1573),
      yk = Ck(745),
      Uk = Ck(2058),
      Rk = Ck(7741),
      lk = Ck(2079),
      pk = Ck(8708),
      nk = Ck(1579),
      fk = Ck(2391),
      Zk = Ck(6373),
      ak = Ck(3168),
      qk = Ck(1402);
    const bk = 8,
      rk = "q";
    async function Mk(kk, ek) {
      const Ck = await Uk.c.getPublishedGamePreviews(kk, {
        searchQuery: ek,
        pageNumber: 1,
        pageSize: bk,
        onlyFavouriteGames: !1,
        onlyOwnedGames: !1,
        onlyApprovedGames: !1,
        schematicIdsToExclude: [],
        gameCategories: [],
        upAndComing: !1
      });
      return (0, ck.tb)(Ck.results)
    }

    function jk(kk) {
      var ek, Ck;
      let {
        game: Xk,
        opening: Sk,
        dimmed: Gk,
        failed: Vk,
        onOpen: Yk
      } = kk;
      const {
        t: dk
      } = (0, Tk.D)();
      return (0, qk.jsxs)("li", {
        children: [(0, qk.jsxs)("button", {
          type: "button",
          className: "StudioMonetiseGame",
          "aria-disabled": Sk || Gk,
          "aria-busy": Sk,
          onClick: Yk,
          children: [(0, qk.jsx)("span", {
            className: "StudioMonetiseFoundThumbnail",
            children: (0, qk.jsx)(pk.e, {
              game: Xk
            })
          }), (0, qk.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, qk.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: Xk.name
            }), (0, qk.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [(0, qk.jsx)("span", {
                children: dk("studio:liveCcu", {
                  players: (0, yk.K)(null !== (ek = Xk.ccu) && void 0 !== ek ? ek : 0)
                })
              }), (0, qk.jsxs)("span", {
                title: dk("general:favourites"),
                children: [(0, qk.jsx)(wk.c, {
                  name: "heart"
                }), " ", (0, yk.K)(null !== (Ck = Xk.favourites) && void 0 !== Ck ? Ck : 0)]
              })]
            })]
          }), Sk ? (0, qk.jsx)(ik.b, {
            loaderType: "Secondary"
          }) : (0, qk.jsx)(wk.c, {
            name: "arrow-right"
          })]
        }), (0, qk.jsx)("div", {
          className: "StudioMonetiseFoundFailed",
          role: "status",
          children: Vk && dk("creatorMonetise:findOpenFailed")
        })]
      })
    }

    function Lk(kk) {
      let {
        games: ek
      } = kk;
      const {
        userContext: Ck
      } = (0, Yk.b)(), Sk = (0, lk.useNavigatePreserveSearch)(), [Tk, wk] = (0, Xk.useState)(null), [ik, Gk] = (0, Xk.useState)(null), Vk = (0, ak.b)();
      return (0, qk.jsx)(qk.Fragment, {
        children: ek.map((kk => (0, qk.jsx)(jk, {
          game: kk,
          opening: Tk === kk.schematicId,
          dimmed: null !== Tk && Tk !== kk.schematicId,
          failed: ik === kk.schematicId,
          onOpen: () => {
            (async kk => {
              if (null === Tk) {
                wk(kk), Gk(null);
                try {
                  const {
                    ownerDbId: ek
                  } = await (0, Jk.g)(Ck, kk);
                  Vk.current && Sk((0, xk.e)(ek, !0))
                } catch (ek) {
                  console.error("Failed to open a game's creator", ek), Vk.current && (wk(null), Gk(kk))
                }
              }
            })(kk.schematicId)
          }
        }, kk.schematicId)))
      })
    }
    const zk = (0, Xk.memo)((function(kk) {
      var ek;
      let {
        player: Ck,
        games: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Tk.D)(), ik = "fulfilled" === Ck.status ? Ck.value : null, Gk = "fulfilled" === Xk.status ? Xk.value : [], Vk = null === ik && 0 === Gk.length, Yk = "rejected" === Ck.status && "rejected" === Xk.status, dk = [Vk && !Yk ? (uk = "rejected" === Ck.status, Kk = "rejected" === Xk.status, uk ? "creatorMonetise:findNoGames" : Kk ? "creatorMonetise:findNoPlayer" : "creatorMonetise:findNothing") : null, "rejected" === Ck.status ? "creatorMonetise:findPlayersFailed" : null, "rejected" === Xk.status ? "creatorMonetise:findGamesFailed" : null];
      var uk, Kk;
      return (0, qk.jsxs)(qk.Fragment, {
        children: [!Vk && (0, qk.jsxs)("ul", {
          className: "StudioMonetiseGames",
          children: [null !== ik && (0, qk.jsx)("li", {
            children: (0, qk.jsxs)(lk.LinkPreserveSearch, {
              className: "StudioMonetiseGame",
              to: (0, xk.e)(ik.dbId, !0),
              children: [(0, qk.jsxs)("span", {
                className: "StudioMonetiseGameText",
                children: [(0, qk.jsx)("span", {
                  className: "StudioMonetiseGameTitle",
                  children: null !== (ek = ik.name) && void 0 !== ek ? ek : ik.dbId
                }), (0, qk.jsx)("span", {
                  className: "StudioMonetiseGameCounts",
                  children: Sk("creatorMonetise:findPlayer")
                })]
              }), (0, qk.jsx)(wk.c, {
                name: "arrow-right"
              })]
            })
          }), (0, qk.jsx)(Lk, {
            games: Gk
          })]
        }), dk.map((kk => null !== kk && (0, qk.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Sk(kk)
        }, kk)))]
      })
    }));

    function hk() {
      var kk, ek;
      const {
        t: Ck
      } = (0, Tk.D)(), {
        userContext: Sk
      } = (0, Yk.b)(), [ik, Vk] = (0, Rk.o)(), dk = null !== (kk = null === (ek = ik.get(rk)) || void 0 === ek ? void 0 : ek.trim()) && void 0 !== kk ? kk : "", [uk, Kk] = (0, Xk.useState)(dk), [Jk, Pk] = (0, Xk.useState)(!1), [xk, ck] = (0, Xk.useState)(null), yk = (0, Xk.useRef)(0), Uk = (0, Xk.useRef)(null), lk = (0, Xk.useRef)(null), pk = kk => {
        const ek = ++yk.current;
        Pk(!0), async function(kk, ek) {
          const [Ck, Xk] = await Promise.allSettled([ek.length > Ak.g ? null : (0, Qk.l)(kk, ek), Mk(kk, ek)]);
          for (const Sk of [Ck, Xk]) "rejected" === Sk.status && console.error("Failed to search for a creator", Sk.reason);
          return {
            player: Ck,
            games: Xk
          }
        }(Sk, kk).then((kk => {
          ek === yk.current && (ck({
            ...kk,
            search: ek
          }), Pk(!1))
        }))
      }, ak = () => {
        const kk = uk.trim();
        kk !== dk ? Vk((ek => {
          (0, Rk.g)(ek, rk, "" === kk ? null : kk)
        })) : "" === kk || Jk || pk(kk)
      };
      return (0, Xk.useEffect)((() => {
        Kk(dk), null !== Uk.current && (Uk.current.value = dk), "" === dk ? (yk.current++, ck(null), Pk(!1)) : pk(dk)
      }), [dk]), (0, Zk.d)(lk, Jk), (0, qk.jsxs)(nk.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
        children: [(0, qk.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, qk.jsx)(wk.c, {
            name: "magnifying-glass"
          }), Ck("creatorMonetise:findTitle")]
        }), (0, qk.jsxs)("div", {
          className: "StudioMonetiseCreatorFinderSearch",
          children: [(0, qk.jsx)(fk.c, {
            domRef: Uk,
            defaultValue: dk,
            placeholderText: Ck("creatorMonetise:findPlaceholder"),
            ariaLabel: Ck("creatorMonetise:findPlaceholder"),
            onValueChange: Kk,
            onEnter: ak,
            enterKeyHint: "search"
          }), (0, qk.jsx)(Gk.d, {
            disabled: "" === uk.trim() && "" === dk,
            loading: Jk,
            onClick: ak,
            children: Ck("general:search")
          })]
        }), null !== xk && (0, qk.jsx)("div", {
          ref: lk,
          className: "StudioMonetiseFound",
          children: (0, qk.jsx)(zk, {
            player: xk.player,
            games: xk.games
          }, `${xk.search}|${Jk}`)
        })]
      })
    }
    var Dk = Ck(10532),
      Ek = Ck(2102),
      sk = Ck(10534),
      Ik = Ck(10525),
      tk = Ck(10724);
    const Wk = Dk.p - 5;

    function Hk(kk) {
      let {
        canEdit: ek
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)(), Xk = (0, Pk.l)(), Sk = (0, qk.jsxs)(qk.Fragment, {
        children: [Ck("creatorMonetise:noGamesLink"), (0, qk.jsx)(wk.c, {
          name: "arrow-right"
        })]
      });
      return (0, qk.jsxs)(nk.e, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, qk.jsx)(wk.c, {
          name: "gamepad"
        }), (0, qk.jsx)("p", {
          children: Ck(ek ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), ek && Xk && (0, qk.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
          children: Sk
        }), ek && !Xk && (0, qk.jsx)(lk.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: Ek.x.myGames,
          children: Sk
        })]
      })
    }

    function vk(kk) {
      let {
        game: ek
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)(), Xk = (0, Pk.l)(), Sk = ek.products.filter((kk => "membership" === kk.kind)).length, ik = ek.products.filter(Dk.j).length, Gk = ek.products.filter(tk.u).length;
      return (0, qk.jsx)("li", {
        children: (0, qk.jsxs)(lk.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, xk.i)(ek.schematicId, Xk),
          children: [(0, qk.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, qk.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: ek.published ? ek.name : Ck("creatorMonetise:gameDraft", {
                name: ek.name
              })
            }), (0, qk.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [Ck("creatorMonetise:gameCounts", {
                products: ek.products.length - Sk,
                memberships: Sk
              }), Gk > 0 && (0, qk.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: Ck("creatorMonetise:gameRejected", {
                  count: Gk
                })
              }), ik > 0 && (0, qk.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: Ck("creatorMonetise:gameInReview", {
                  count: ik
                })
              })]
            })]
          }), (0, qk.jsx)(wk.c, {
            name: "arrow-right"
          })]
        })
      })
    }

    function mk(kk) {
      let {
        owner: ek,
        justAccepted: Ck,
        state: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Tk.D)(), Gk = null === ek, Vk = "loaded" === Xk.status ? Xk.data : null, Yk = null === Vk ? 0 : (0, Ik.e)(Vk);
      return (0, qk.jsxs)(qk.Fragment, {
        children: [Ck && (0, qk.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, qk.jsx)(wk.c, {
            name: "circle-check"
          }), Sk("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === ek || void 0 === ek ? void 0 : ek.tab) && (0, qk.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, qk.jsx)(wk.c, {
            name: "ban"
          }), Sk("creatorMonetise:offForCreator")]
        }), "loading" === Xk.status && (0, qk.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, qk.jsx)(ik.b, {})
        }), "error" === Xk.status && (0, qk.jsx)("div", {
          className: "StudioPageMessage",
          children: Sk("creatorMonetise:productsFailed")
        }), null !== Vk && 0 === Vk.length && (0, qk.jsx)(Hk, {
          canEdit: Gk
        }), null !== Vk && Vk.length > 0 && (0, qk.jsxs)(nk.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, qk.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, qk.jsx)(wk.c, {
              name: "gamepad"
            }), Sk(Gk ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), Gk && Yk >= Wk && (0, qk.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, qk.jsx)(wk.c, {
              name: "hourglass"
            }), Sk("creatorMonetise:reviewCap", {
              ...sk.d,
              count: Yk
            })]
          }), (0, qk.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: Vk.map((kk => (0, qk.jsx)(vk, {
              game: kk
            }, kk.schematicId)))
          })]
        })]
      })
    }
    var Ok = Ck(8626),
      gk = Ck(10286),
      Nk = Ck(10730);

    function Bk(kk, ek) {
      const Ck = new Set(kk);
      for (const Xk of ek) Ck.add(Xk.product.schematicId);
      return [...Ck]
    }

    function Fk(kk) {
      let {
        items: ek,
        games: Ck
      } = kk;
      return Ck.flatMap((kk => {
        const Ck = ek.filter((ek => ek.product.schematicId === kk));
        return 0 === Ck.length ? [] : [{
          schematicId: kk,
          items: Ck
        }]
      }))
    }

    function ke(kk) {
      var ek;
      let {
        schematicId: Ck,
        items: Xk
      } = kk;
      return null !== (ek = Xk[0].gameName) && void 0 !== ek ? ek : Ck
    }

    function ee(kk) {
      let {
        items: ek,
        gamesWithMore: Ck,
        cursor: Xk
      } = kk;
      return {
        games: Fk({
          items: ek,
          games: Bk([], ek)
        }).map((kk => ({
          ...kk,
          more: Ck.includes(kk.schematicId) ? {
            from: null
          } : null
        }))),
        cursor: Xk
      }
    }
    var Ce = Ck(10411),
      Xe = Ck(10737),
      Se = Ck(10766);

    function oe() {}
    const Te = (0, Xk.memo)((function(kk) {
      var ek, Ck;
      let {
        game: Xk,
        counts: Sk,
        players: ik,
        assets: Gk,
        review: Vk,
        footer: Yk
      } = kk;
      const {
        t: dk
      } = (0, Tk.D)(), {
        schematicId: uk,
        items: Kk
      } = Xk, [{
        product: Qk,
        ownerName: Jk
      }] = Kk, Pk = void 0 !== Vk, ck = (null !== (ek = null === Sk || void 0 === Sk ? void 0 : Sk.sold) && void 0 !== ek ? ek : 0) > 0 || Kk.some((kk => "product" === kk.product.kind && null !== kk.product.live));
      return (0, qk.jsxs)("li", {
        className: "StudioMonetiseProductGame",
        children: [(0, qk.jsxs)("div", {
          className: "StudioMonetiseProductGameHead",
          children: [(0, qk.jsxs)(lk.LinkPreserveSearch, {
            className: "StudioMonetiseLink StudioMonetiseArrowLink",
            to: (0, xk.i)(uk),
            children: [dk("creatorMonetise:queueOpen", {
              game: ke(Xk),
              creator: null !== Jk && void 0 !== Jk ? Jk : Qk.ownerDbId
            }), (0, qk.jsx)(wk.c, {
              name: "arrow-right"
            })]
          }), (0, qk.jsxs)("div", {
            className: "StudioMonetiseProductGameSide",
            children: [null !== ik && (0, qk.jsx)(Ce.d, {
              ccu: ik
            }), ck && (0, qk.jsx)(Se.b, {
              schematicId: uk,
              name: ke(Xk),
              count: null !== (Ck = null === Sk || void 0 === Sk ? void 0 : Sk.sold) && void 0 !== Ck ? Ck : null
            })]
          })]
        }), (0, qk.jsx)("ul", {
          className: "CreatorProductRows",
          children: Kk.map((kk => {
            var ek, Ck, Xk;
            const Tk = null === Sk || void 0 === Sk ? void 0 : Sk.bySku.find((ek => {
              let {
                sku: Ck
              } = ek;
              return Ck === kk.product.sku
            }));
            return (0, qk.jsx)(Xe.b, {
              product: kk.product,
              count: null === Sk ? null : null !== (ek = null === Tk || void 0 === Tk ? void 0 : Tk.count) && void 0 !== ek ? ek : 0,
              assets: Gk,
              isDeveloper: Pk,
              onProduct: null !== (Ck = null === Vk || void 0 === Vk ? void 0 : Vk.onProduct) && void 0 !== Ck ? Ck : oe,
              onDeleted: null !== (Xk = null === Vk || void 0 === Vk ? void 0 : Vk.onDeleted) && void 0 !== Xk ? Xk : oe,
              inReviewQueue: Pk
            }, kk.product.sku)
          }))
        }), Yk]
      })
    }));

    function we(kk) {
      let {
        icon: ek,
        title: Ck,
        failed: Xk,
        empty: Sk,
        more: Tk,
        status: Vk,
        hasGames: Yk,
        loadingMore: dk,
        onMore: uk,
        children: Kk
      } = kk;
      return (0, qk.jsxs)(nk.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseProductsByGame",
        children: [(0, qk.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, qk.jsx)(wk.c, {
            name: ek
          }), Ck]
        }), "loading" === Vk && (0, qk.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, qk.jsx)(ik.b, {})
        }), "error" === Vk && (0, qk.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Xk
        }), "loaded" === Vk && !Yk && null === uk && (0, qk.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Sk
        }), Yk && (0, qk.jsx)("ul", {
          className: "StudioMonetiseProductGames",
          children: Kk
        }), null !== uk && (0, qk.jsx)(Gk.d, {
          className: "StudioMonetiseProductsMore",
          loading: dk,
          onClick: uk,
          children: Tk
        })]
      })
    }
    var ie = Ck(1874);

    function Ge(kk) {
      const [ek, Ck] = (0, Xk.useState)(!1);
      return [ek, (0, Xk.useCallback)((ek => {
        Ck(!0), ek.catch((ek => {
          console.error(`Failed to load more: ${kk}`, ek), ie.NotificationProvider.showAlertPopup({
            title: kk
          })
        })).finally((() => {
          Ck(!1)
        }))
      }), [kk])]
    }
    const Ve = 1500;

    function Ye(kk) {
      const {
        userContext: ek,
        isUserContextUpdating: Ck
      } = (0, Yk.b)(), [Sk, Tk] = (0, Xk.useState)(0), [wk, ik] = (0, Xk.useState)(0);
      (0, Xk.useEffect)((() => {
        const kk = setTimeout((() => {
          ik(Sk)
        }), Ve);
        return () => {
          clearTimeout(kk)
        }
      }), [Sk]);
      const [Gk, Vk] = (0, gk.i)((async () => ee(await (0, Jk.w)(ek, null))), [ek, wk], kk && !Ck, "Failed to load creator products on sale", {
        keepOnReload: () => !0,
        keepOnFailedReload: !0
      }), dk = (0, Xk.useCallback)((async kk => {
        const Ck = await (0, Jk.w)(ek, kk);
        Vk((ek => function(kk, ek, Ck) {
          if (kk.cursor !== ek) return kk;
          const {
            games: Xk,
            cursor: Sk
          } = ee(Ck);
          return {
            games: [...kk.games, ...Xk],
            cursor: Sk
          }
        }(ek, kk, Ck)))
      }), [ek, Vk]), uk = (0, Xk.useCallback)((async (kk, Ck) => {
        const Xk = await (0, Jk.w)(ek, Ck, kk);
        Vk((ek => function(kk, ek, Ck, Xk) {
          const Sk = kk.games.flatMap((kk => {
            var Sk;
            if (kk.schematicId !== ek || (null === (Sk = kk.more) || void 0 === Sk ? void 0 : Sk.from) !== Ck) return [kk];
            const Tk = null === Ck ? Xk.items : [...kk.items, ...Xk.items];
            return 0 === Tk.length ? [] : [{
              schematicId: ek,
              items: Tk,
              more: null === Xk.cursor ? null : {
                from: Xk.cursor
              }
            }]
          }));
          return {
            ...kk,
            games: Sk
          }
        }(ek, kk, Ck, Xk)))
      }), [ek, Vk]), Kk = (0, Xk.useCallback)((() => {
        Tk((kk => kk + 1))
      }), []);
      return (0, Xk.useMemo)((() => ({
        state: Gk,
        loadMoreGames: dk,
        loadMoreOfGame: uk,
        onReviewed: Kk
      })), [Gk, dk, uk, Kk])
    }
    const de = (0, Xk.memo)((function(kk) {
        let {
          game: ek,
          counts: Ck,
          players: Xk,
          assets: Sk,
          loadMoreOfGame: wk
        } = kk;
        const {
          t: ik
        } = (0, Tk.D)(), [Vk, Yk] = Ge("creatorMonetise:onSaleFailed"), {
          schematicId: dk,
          more: uk
        } = ek;
        return (0, qk.jsx)(Te, {
          game: ek,
          counts: Ck,
          players: Xk,
          assets: Sk,
          footer: null !== uk && (0, qk.jsx)(Gk.d, {
            className: "StudioMonetiseProductsMore",
            loading: Vk,
            onClick: () => {
              Yk(wk(dk, uk.from))
            },
            children: ik("creatorMonetise:onSaleMoreOfGame", {
              game: ke(ek)
            })
          })
        })
      })),
      ue = (0, Xk.memo)((function(kk) {
        let {
          load: {
            state: ek,
            loadMoreGames: Ck,
            loadMoreOfGame: Xk
          }
        } = kk;
        const {
          t: Sk
        } = (0, Tk.D)(), wk = (0, Ok.e)(), [ik, Gk] = Ge("creatorMonetise:onSaleFailed"), Vk = "loaded" === ek.status ? ek.data.games : [], Yk = "loaded" === ek.status ? ek.data.cursor : null, dk = (0, Nk.i)(Vk);
        return (0, qk.jsx)(we, {
          icon: "store",
          title: Sk("creatorMonetise:onSaleTitle"),
          failed: Sk("creatorMonetise:onSaleFailed"),
          empty: Sk("creatorMonetise:onSaleEmpty"),
          more: Sk("creatorMonetise:onSaleMoreGames"),
          status: ek.status,
          hasGames: Vk.length > 0,
          loadingMore: ik,
          onMore: null === Yk ? null : () => {
            Gk(Ck(Yk))
          },
          children: Vk.map((kk => (0, qk.jsx)(de, {
            game: kk,
            ...dk(kk.schematicId),
            assets: wk,
            loadMoreOfGame: Xk
          }, kk.schematicId)))
        })
      }));
    var Ke = Ck(1363),
      Qe = Ck.n(Ke),
      Je = Ck(1369),
      Pe = Ck(3101),
      xe = Ck(4702),
      ce = Ck(3402);
    const Ae = [{
      id: "Products",
      icon: (0, qk.jsx)("img", {
        src: ce.b[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, qk.jsx)(xe.d, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function ye() {
      const {
        t: kk
      } = (0, Tk.D)(), {
        userContext: ek
      } = (0, Yk.b)(), Ck = (0, Pk.l)(), Xk = ek.isLoggedIn();
      return (0, qk.jsx)(Gk._, {
        className: "StudioMonetiseFix",
        disabled: Ck,
        onClick: Ck ? void 0 : () => {
          Xk ? Je.g.openAccountSettings() : (0, Pe.f)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: kk(Xk ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function Ue() {
      const {
        t: kk
      } = (0, Tk.D)(), ek = (0, Pk.l)();
      return (0, qk.jsx)(Gk._, {
        className: "StudioMonetiseFix",
        disabled: ek,
        href: Ek.x.myGames,
        onClick: () => {
          (0, lk.navigatePreserveSearch)(Ek.x.myGames)
        },
        children: kk("studio:myGames")
      })
    }

    function Re(kk) {
      let {
        status: ek,
        isOwn: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Tk.D)();
      return (0, qk.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: Qk.g.map((kk => {
          const Sk = ek.requirements[kk];
          return (0, qk.jsxs)(nk.e, {
            level: 2,
            surface: "card",
            as: "li",
            className: Qe()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: Sk
            }),
            children: [(0, qk.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, qk.jsx)(wk.c, {
                name: Sk ? "check" : "xmark"
              })
            }), (0, qk.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, qk.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: Xk(`creatorMonetise:${kk}`)
              }), !Sk && (0, qk.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: Xk(`creatorMonetise:${kk}How`)
              })]
            }), !Sk && Ck && "accountLogin" === kk && (0, qk.jsx)(ye, {}), !Sk && Ck && "creatorRank" === kk && (0, qk.jsx)(Ue, {})]
          }, kk)
        }))
      })
    }

    function le(kk) {
      let {
        status: ek,
        isOwn: Ck,
        onAccepted: Sk
      } = kk;
      const {
        t: ik
      } = (0, Tk.D)(), [Vk, Yk] = (0, Xk.useState)(!1), dk = null !== ek.agreement, Kk = (0, Pk.l)(), {
        unmetCount: Jk,
        canAccept: xk
      } = (0, Qk.u)(ek, Ck && !Kk), ck = function(kk) {
        return 0 === kk ? null : 1 === kk ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(Jk);
      return (0, qk.jsxs)(qk.Fragment, {
        children: [(0, qk.jsxs)(nk.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, qk.jsx)(Gk.N, {}), (0, qk.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, qk.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, qk.jsx)(wk.c, {
                name: "sparkle"
              })
            }), (0, qk.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: Ck ? ik("creatorMonetise:onboardingTitle") : (0, Qk.o)(ik, ek)
            })]
          }), (0, qk.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: Ae.map((kk => {
              let {
                id: ek,
                icon: Ck,
                titleKey: Xk,
                bodyKey: Sk
              } = kk;
              return (0, qk.jsxs)(nk.e, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, qk.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: Ck
                }), (0, qk.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: ik(Xk)
                }), (0, qk.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: ik(Sk)
                })]
              }, ek)
            }))
          }), Ck && dk && (0, qk.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: ik("creatorMonetise:reacceptLine")
          }), !dk && (Jk > 0 || !Ck) && (0, qk.jsx)(Re, {
            status: ek,
            isOwn: Ck
          }), Ck && (0, qk.jsx)("div", {
            className: "StudioMonetiseAcceptRow",
            children: (0, qk.jsxs)(Gk.i, {
              className: "StudioMonetiseAccept",
              disabled: !xk,
              onClick: Kk ? void 0 : () => {
                Yk(!0)
              },
              children: [(0, qk.jsx)(wk.c, {
                name: 0 === Jk ? Qk.r.icon : "lock"
              }), ik(null !== ck && void 0 !== ck ? ck : Qk.r.labelKey)]
            })
          })]
        }), Vk && (0, qk.jsx)(uk.c, {
          close: () => {
            Yk(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: Sk
          }
        })]
      })
    }
    var pe = Ck(1876),
      ne = Ck(8788);
    const fe = [{
      icon: "store",
      key: "creatorPayout:helpStores"
    }, {
      icon: "globe",
      key: "creatorPayout:helpServers"
    }, {
      icon: "rocket-launch",
      key: "creatorPayout:helpMarketing"
    }, {
      icon: "house",
      key: "creatorPayout:helpTeam"
    }];

    function Ze() {
      const {
        t: kk
      } = (0, Tk.D)(), [ek, Ck] = (0, Xk.useState)(!1), Sk = () => {
        Ck(!1)
      };
      return (0, qk.jsxs)(qk.Fragment, {
        children: [(0, qk.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": kk("creatorPayout:help"),
          onClick: () => {
            Ck(!0)
          },
          children: (0, qk.jsx)(wk.c, {
            name: "circle-question"
          })
        }), ek && (0, qk.jsx)(pe.j, {
          close: Sk,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: Sk
          },
          children: (0, qk.jsxs)(ne.c, {
            className: "CreatorPayoutHelpBody",
            children: [(0, qk.jsx)("p", {
              children: kk("creatorPayout:helpIntro")
            }), (0, qk.jsx)("ul", {
              children: fe.map((ek => {
                let {
                  icon: Ck,
                  key: Xk
                } = ek;
                return (0, qk.jsxs)("li", {
                  children: [(0, qk.jsx)(wk.c, {
                    name: Ck
                  }), kk(Xk)]
                }, Xk)
              }))
            }), (0, qk.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: kk("creatorPayout:helpYours")
            }), (0, qk.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: kk("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var ae = Ck(7897);
    const qe = 110.01100110011001,
      be = qe / .23,
      re = 5.99;
    const Me = [50, 100, 150, 250, 500, 750, 1e3],
      je = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function Le(kk) {
      const ek = Me.find((ek => ek > kk));
      if (void 0 !== ek) return ek;
      const {
        fromUsd: Ck,
        stepUsd: Xk
      } = je.reduce(((ek, Ck) => Ck.fromUsd <= kk ? Ck : ek));
      return Ck + (Math.floor((kk - Ck) / Xk) + 1) * Xk
    }

    function ze(kk) {
      return Math.round(kk * be)
    }

    function he(kk) {
      const ek = [];
      for (let Ck = Le(0);; Ck = Le(Ck)) {
        const Xk = ze(Ck),
          Sk = kk >= Xk;
        if (ek.push({
            payoutUsd: Ck,
            barSuperGems: Xk,
            reached: Sk
          }), !Sk) return ek
      }
    }
    var De = Ck(2713),
      Ee = Ck(10777);
    const se = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: he(0),
      transactions: []
    };

    function Ie(kk, ek) {
      let {
        visible: Ck,
        fading: Xk
      } = ek;
      const {
        milestones: Sk,
        rolledOver: Tk,
        barPosition: wk
      } = kk, ik = Sk.length - 1, Gk = Math.max(0, ik - (Ck - 1)), Vk = 0 === Gk ? 0 : Sk[Gk - 1].payoutUsd, Yk = 0 === Gk ? 0 : Sk[Gk - 1].barSuperGems, dk = Ck + Xk, uk = [];
      for (let lk = Gk, pk = Vk; uk.length < dk; lk++) {
        var Kk, Qk;
        const kk = lk < Sk.length ? Sk[lk] : null;
        pk = null !== (Kk = null === kk || void 0 === kk ? void 0 : kk.payoutUsd) && void 0 !== Kk ? Kk : Le(pk);
        const ek = lk < ik ? "reached" : lk === ik ? "next" : "ahead",
          Xk = Math.max(0, uk.length + 1 - Ck);
        uk.push({
          usd: pk,
          barSuperGems: null !== (Qk = null === kk || void 0 === kk ? void 0 : kk.barSuperGems) && void 0 !== Qk ? Qk : ze(pk),
          state: ek,
          distance: Xk
        })
      }
      const Jk = kk => {
          let ek = Yk;
          for (const [Ck, Xk] of uk.entries()) {
            if (kk < Xk.barSuperGems) return (0, De.b)((Ck + (kk - ek) / (Xk.barSuperGems - ek)) / dk, 0, 1);
            ek = Xk.barSuperGems
          }
          return 1
        },
        Pk = Jk(wk),
        xk = Math.min(Pk, Jk(Tk)),
        ck = Math.max(0, kk.superGems),
        Ak = (yk = kk.memberCoreDays, Math.round(yk * re * qe / 7));
      var yk;
      const Uk = ck + Ak === 0 ? 0 : Ak / (ck + Ak),
        Rk = Pk - xk;
      return {
        startUsd: Vk,
        milestones: uk,
        fadeFrom: Ck / dk,
        filled: Pk,
        fill: {
          rolledOver: xk,
          superGems: Rk * (1 - Uk),
          memberCores: Rk * Uk
        },
        unlockedUsd: 0 === ik ? 0 : Sk[ik - 1].payoutUsd,
        nextUsd: Sk[ik].payoutUsd
      }
    }

    function te(kk) {
      return kk < 1e4 ? kk.toLocaleString() : (0, Ee.e)(kk)
    }
    var We = Ck(10768),
      He = Ck(10749);

    function ve(kk) {
      let {
        line: ek
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)(), Xk = function(kk) {
        return null !== kk.priceSuperGems && kk.barSuperGems < kk.priceSuperGems ? kk.priceSuperGems : null
      }(ek);
      return (0, qk.jsxs)("span", {
        className: Qe()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== Xk && ek.barSuperGems <= 0
        }),
        children: [(0, qk.jsx)(xe.f, {}), null !== Xk && (0, qk.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: Xk.toLocaleString()
        }), ek.barSuperGems.toLocaleString(), null !== ek.reason && (0, qk.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: Ck(`creatorPayout:reason_${ek.reason}`)
        })]
      })
    }

    function me(kk, ek) {
      var Ck, Xk;
      switch (ek.kind) {
        case "adjustment":
          return null !== (Ck = ek.note) && void 0 !== Ck ? Ck : kk("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (Xk = ek.productName) && void 0 !== Xk ? Xk : ek.sku
      }
    }
    const Oe = (0, Xk.memo)((function(kk) {
        var ek, Ck;
        let {
          line: Xk,
          isOwn: Sk
        } = kk;
        const {
          t: wk,
          selectedLanguage: ik
        } = (0, Tk.D)(), Gk = (0, We.c)(ik.code, null !== (ek = null === (Ck = Xk.purchase) || void 0 === Ck ? void 0 : Ck.at) && void 0 !== ek ? ek : Xk.at);
        return (0, qk.jsxs)(nk.e, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, qk.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, qk.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: me(wk, Xk)
            }), (0, qk.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [(null !== Xk.gameName || null !== Xk.purchase) && (0, qk.jsxs)("span", {
                className: "CreatorPayoutLineWho",
                children: [null !== Xk.gameName && (0, qk.jsx)("span", {
                  className: "CreatorPayoutLineGame",
                  children: Xk.gameName
                }), null !== Xk.purchase && (0, qk.jsx)("span", {
                  className: "CreatorPayoutLineBuyer",
                  children: (0, He.b)(wk, Xk.purchase.buyerName, Xk.purchase.byCreator, Sk)
                })]
              }), (0, qk.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: Gk
              })]
            })]
          }), (0, qk.jsx)(ve, {
            line: Xk
          })]
        })
      })),
      ge = 5,
      Ne = 10;

    function Be(kk) {
      let {
        children: ek
      } = kk;
      return (0, qk.jsx)(qk.Fragment, {
        children: (0, ae.e)() && ek
      })
    }

    function Fe(kk, ek, Ck) {
      return (0, qk.jsx)(Oe, {
        line: kk,
        isOwn: Ck
      }, ek)
    }

    function kC(kk) {
      let {
        progress: ek,
        isOwn: Ck
      } = kk;
      const {
        t: Sk
      } = (0, Tk.D)(), [ik, Gk] = (0, Xk.useState)(!1), {
        transactions: Vk
      } = ek, Yk = Vk.slice(0, ik ? Ne : ge);
      return (0, qk.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, qk.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: Sk(null === ek.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === Vk.length && (0, qk.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: Sk("creatorPayout:salesNone")
        }), Vk.length > 0 && (0, qk.jsxs)(qk.Fragment, {
          children: [(0, qk.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [Yk.map(((kk, ek) => Fe(kk, ek, Ck))), ik && (0, qk.jsx)(Be, {
              children: Vk.slice(Ne).map(((kk, ek) => Fe(kk, Ne + ek, Ck)))
            })]
          }), !ik && Yk.length < Vk.length && (0, qk.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, qk.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                Gk(!0)
              },
              children: [Sk("creatorPayout:showMore", {
                count: Vk.length - Yk.length
              }), (0, qk.jsx)(wk.c, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const eC = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function CC(kk) {
      let {
        part: ek
      } = kk;
      return (0, qk.jsx)("span", {
        className: eC[ek]
      })
    }
    var XC = Ck(2027);
    const SC = 4,
      oC = {
        visible: 7,
        fading: 2
      },
      TC = {
        visible: 3,
        fading: 1
      };
    const wC = (0, Xk.memo)((function(kk) {
      let {
        usd: ek,
        barSuperGems: Ck,
        state: Sk,
        leftPercent: ik,
        distance: Gk
      } = kk;
      const {
        t: Vk
      } = (0, Tk.D)(), Yk = (0, Xk.useRef)(null), dk = "next" === Sk;
      return (0, XC.c)(Yk, dk), (0, qk.jsxs)("li", {
        ref: Yk,
        className: Qe()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${Sk}`, Gk > 0 && `CreatorPayoutTrackMilestone_far${Gk}`),
        style: {
          left: `${ik}%`
        },
        children: [dk && (0, qk.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, qk.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: Vk("creatorPayout:usd", {
            amount: te(ek)
          })
        }), (0, qk.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === Sk && (0, qk.jsx)(wk.c, {
            name: "check"
          })
        }), (0, qk.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, qk.jsx)(xe.f, {}), (0, Ee.e)(Ck)]
        })]
      })
    }));

    function iC(kk) {
      let {
        track: ek
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)(), {
        milestones: Xk,
        fill: Sk,
        filled: ik,
        startUsd: Gk,
        fadeFrom: Vk,
        nextUsd: Yk
      } = ek, dk = Xk.length, uk = {
        transform: `translateX(${0===ik?"-100%":`max(${100*(ik-1)}%, -100% + ${SC}px)`})`
      };
      return (0, qk.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, qk.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [ik > 0 && (0, qk.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*ik}%, ${SC}px)`
            }
          }), (0, qk.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": Ck("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * ik),
            "aria-valuetext": Ck("creatorPayout:progressNext", {
              amount: Yk.toLocaleString()
            }),
            children: (0, qk.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: uk,
              children: [Sk.rolledOver > 0 && (0, qk.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * Sk.rolledOver + "%"
                }
              }), Sk.memberCores > 0 && (0, qk.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * Sk.memberCores + "%"
                }
              }), Sk.superGems > 0 && (0, qk.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * Sk.superGems + "%"
                }
              })]
            })
          }), (0, qk.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: uk,
            children: (0, qk.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, qk.jsx)(wk.c, {
                name: "person-running"
              })
            })
          }), (0, qk.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, qk.jsx)("li", {
              className: Qe()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: Gk > 0
              }),
              children: (0, qk.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: Ck("creatorPayout:usd", {
                  amount: te(Gk)
                })
              })
            }), Xk.map(((kk, ek) => {
              let {
                usd: Ck,
                barSuperGems: Xk,
                state: Sk,
                distance: Tk
              } = kk;
              return (0, qk.jsx)(wC, {
                usd: Ck,
                barSuperGems: Xk,
                state: Sk,
                distance: Tk,
                leftPercent: (ek + 1) / dk * 100
              }, Ck)
            }))]
          }), (0, qk.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * Vk + "%"
            }
          })]
        })
      })
    }

    function GC(kk) {
      let {
        progress: ek,
        joined: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Tk.D)(), Sk = Ie(ek, (0, dk.m)(Vk.l) ? TC : oC), {
        fill: ik,
        unlockedUsd: Yk
      } = Sk;
      return (0, qk.jsxs)(qk.Fragment, {
        children: [(0, qk.jsx)(iC, {
          track: Sk
        }), Ck && (0, qk.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, qk.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [ik.rolledOver > 0 && (0, qk.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, qk.jsx)(CC, {
                part: "rolledOver"
              }), Xk("creatorPayout:legendRolledOver")]
            }), (0, qk.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, qk.jsx)(CC, {
                part: "gems"
              }), Xk(1 === ek.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: ek.superGems.toLocaleString()
              })]
            }), (0, qk.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, qk.jsx)(CC, {
                part: "cores"
              }), Xk(1 === ek.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: ek.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, qk.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, qk.jsxs)(Gk.i, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, qk.jsx)(wk.c, {
                name: "lock"
              }), Yk > 0 ? Xk("creatorPayout:withdrawAmount", {
                amount: Yk.toLocaleString()
              }) : Xk("creatorPayout:withdraw")]
            }), (0, qk.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, qk.jsx)(wk.c, {
                name: "calendar"
              }), Xk("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function VC(kk) {
      let {
        isOwn: ek,
        joined: Ck,
        state: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Tk.D)();
      let Gk = se;
      return Ck && (Gk = "loaded" === Xk.status ? Xk.data : null), (0, qk.jsxs)(nk.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, qk.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, qk.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, qk.jsx)(wk.c, {
              name: "coins"
            }), Sk(ek ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, qk.jsx)(Ze, {})]
        }), (0, qk.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: Sk(Ck ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), Ck && "loading" === Xk.status && (0, qk.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, qk.jsx)(ik.b, {})
        }), Ck && "error" === Xk.status && (0, qk.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: Sk("creatorPayout:failedToLoad")
        }), null !== Gk && (0, qk.jsxs)(qk.Fragment, {
          children: [(0, qk.jsx)(GC, {
            progress: Gk,
            joined: Ck
          }), Ck && (0, qk.jsx)(kC, {
            progress: Gk,
            isOwn: ek
          })]
        })]
      })
    }

    function YC(kk) {
      var ek;
      let {
        load: {
          state: Ck,
          loadingMore: Sk,
          loadMore: wk,
          onProduct: ik,
          onDeleted: Gk
        }
      } = kk;
      const {
        t: Vk
      } = (0, Tk.D)(), Yk = (0, Ok.e)(), dk = "loaded" === Ck.status ? Ck.data : null, uk = (0, Xk.useMemo)((() => null === dk ? [] : Fk(dk)), [dk]), Kk = (0, Nk.i)(uk), Qk = (0, Xk.useMemo)((() => ({
        onProduct: ik,
        onDeleted: Gk
      })), [ik, Gk]), Jk = null !== (ek = null === dk || void 0 === dk ? void 0 : dk.cursor) && void 0 !== ek ? ek : null;
      return (0, qk.jsx)(we, {
        icon: "shield-halved",
        title: Vk("creatorMonetise:queueTitle"),
        failed: Vk("creatorMonetise:queueFailed"),
        empty: Vk("creatorMonetise:queueEmpty"),
        more: Vk("creatorMonetise:queueMore"),
        status: Ck.status,
        hasGames: uk.length > 0,
        loadingMore: Sk,
        onMore: null === Jk ? null : () => {
          wk(Jk)
        },
        children: uk.map((kk => (0, qk.jsx)(Te, {
          game: kk,
          ...Kk(kk.schematicId),
          assets: Yk,
          review: Qk
        }, kk.schematicId)))
      })
    }

    function dC() {
      const {
        dbId: kk
      } = (0, Sk.F)(), ek = (0, Pk.i)() && void 0 !== kk;
      return (0, qk.jsx)(Pk.e.Provider, {
        value: ek,
        children: (0, qk.jsx)(uC, {
          dbId: kk
        }, `${ek}|${kk}`)
      })
    }

    function uC(kk) {
      let {
        dbId: ek
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)(), Sk = (0, Pk.l)(), {
        userContext: ck
      } = (0, Yk.b)(), Ak = (0, Qk.v)(ek, {
        refresh: !0
      }), [yk, Uk] = (0, Xk.useState)(!1), [Rk, lk] = (0, Xk.useState)(!1), pk = (0, Xk.useRef)(null), nk = () => {
        pk.current ??= Qk.e.prefetch(ck)
      };
      (0, Xk.useEffect)((() => () => {
        var kk;
        null === (kk = pk.current) || void 0 === kk || kk.call(pk)
      }), []);
      const fk = void 0 === ek,
        Zk = fk || Sk,
        ak = "loaded" === Ak.kind ? Ak.status.tab : null,
        bk = "loaded" === Ak.kind && "monetiseOnboarding" === ak && null !== Ak.status.agreement,
        rk = "monetiseManage" === ak || "monetiseRevoked" === ak || bk,
        Mk = "monetiseManage" === ak || "monetiseRevoked" === ak && !Zk,
        jk = (0, Jk.N)(ek, Mk),
        Lk = (0, Jk.R)(ek, rk),
        [zk, Ek] = (0, Xk.useState)(null);
      null === zk && "loading" !== Lk.status && Ek("loaded" === Lk.status && Lk.data.transactions.length > 0);
      const sk = (0, dk.m)(Vk.l),
        Ik = sk && !1 === zk,
        tk = sk && Mk && null === zk,
        Wk = ck.playerHasRank("developer"),
        Hk = fk && Wk,
        vk = Ye(Hk),
        {
          onProduct: Ok
        } = jk,
        {
          onReviewed: Nk
        } = vk,
        Fk = function(kk, ek) {
          const {
            userContext: Ck,
            isUserContextUpdating: Sk
          } = (0, Yk.b)(), [Tk, wk] = (0, gk.i)((async () => {
            const kk = await (0, Jk.u)(Ck, null);
            return {
              ...kk,
              games: Bk([], kk.items)
            }
          }), [Ck], kk && !Sk, "Failed to load the creator product review queue", {
            keepOnReload: () => !0
          }), [ik, Gk] = Ge("creatorMonetise:queueFailed");
          return {
            state: Tk,
            loadingMore: ik,
            loadMore: kk => {
              Gk((0, Jk.u)(Ck, kk).then((kk => {
                wk((ek => ({
                  items: [...ek.items, ...kk.items],
                  cursor: kk.cursor,
                  games: Bk(ek.games, kk.items)
                })))
              })))
            },
            onProduct: (0, Xk.useCallback)((kk => {
              wk((ek => {
                const Ck = ek.items.flatMap((ek => ek.product.schematicId !== kk.schematicId || ek.product.sku !== kk.sku ? [ek] : (0, Dk.j)(kk) ? [{
                  ...ek,
                  product: kk
                }] : []));
                return {
                  ...ek,
                  items: Ck
                }
              })), ek(kk)
            }), [wk, ek]),
            onDeleted: (0, Xk.useCallback)((kk => {
              wk((ek => {
                const Ck = ek.items.filter((ek => ek.product.schematicId !== kk.schematicId || ek.product.sku !== kk.sku));
                return {
                  ...ek,
                  items: Ck
                }
              }))
            }), [wk])
          }
        }(Hk, (0, Xk.useCallback)((kk => {
          Ok(kk), Nk()
        }), [Ok, Nk])),
        [ke, ee] = (0, Xk.useState)(!1);
      !ke && "loaded" === Fk.state.status && Fk.state.data.games.length > 0 && ee(!0);
      const Ce = (0, qk.jsxs)(qk.Fragment, {
        children: [Sk && void 0 !== ek && (0, qk.jsx)(Pk.c, {
          name: "loaded" === Ak.kind ? Ak.status.name : null,
          exitTo: (0, xk.e)(ek)
        }), !Zk && Wk && (0, qk.jsx)(Pk.h, {
          to: (0, xk.e)(ek, !0)
        })]
      });
      if ("loading" === Ak.kind || Hk && "loading" === Fk.state.status || tk) return (0, qk.jsxs)("div", {
        className: "StudioPage",
        children: [Ce, (0, qk.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, qk.jsx)(ik.b, {})
        })]
      });
      if ("error" === Ak.kind) return (0, qk.jsxs)("div", {
        className: "StudioPage",
        children: [Ce, (0, qk.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Ck("creatorMonetise:failedToLoad")
        })]
      });
      const {
        status: Xe
      } = Ak, Se = Zk && "monetiseManage" === Xe.tab ? Xe.agreement : null, oe = {
        onPointerEnter: nk,
        onPointerDown: nk,
        onClick: () => {
          nk(), pk.current = null, lk(!0)
        }
      }, Te = (0, qk.jsxs)(qk.Fragment, {
        children: [(0, qk.jsx)(wk.c, {
          name: "file-lines"
        }), Ck("creatorMonetise:agreementTitle")]
      }), we = (0, qk.jsx)(YC, {
        load: Fk
      }), ie = Mk && (0, qk.jsx)(mk, {
        owner: Zk ? null : Xe,
        justAccepted: fk && yk,
        state: jk.state
      });
      return (0, qk.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [Ce, Mk && (0, qk.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, qk.jsx)("h1", {
            className: "StudioPageTitle",
            children: Zk ? Ck("creatorMonetise:tab") : (0, Qk.o)(Ck, Xe)
          }), Se && !Sk && (0, qk.jsx)(Gk.g, {
            ...oe,
            children: Te
          }), Se && Sk && (0, qk.jsxs)("div", {
            className: "CreatorViewAgreement",
            children: [(0, qk.jsx)(Gk.g, {
              disabled: !0,
              children: Te
            }), (0, qk.jsx)("span", {
              className: "CreatorViewNote",
              children: Ck("creatorMonetise:viewAgreementOff")
            })]
          })]
        }), Hk && (0, qk.jsx)(hk, {}), Hk && ke && we, "monetiseOnboarding" === Xe.tab && (0, qk.jsx)(le, {
          status: Xe,
          isOwn: Zk,
          onAccepted: () => {
            Uk(!0)
          }
        }), "monetiseRevoked" === Xe.tab && Zk && (0, qk.jsx)(Kk.b, {
          status: Xe
        }), Ik && ie, (rk || "monetiseOnboarding" === Xe.tab && Zk) && (0, qk.jsx)(VC, {
          isOwn: Zk,
          joined: rk,
          state: Lk
        }), !Ik && ie, Hk && !ke && we, Hk && (0, qk.jsx)(ue, {
          load: vk
        }), Rk && Se && (0, qk.jsx)(uk.c, {
          close: () => {
            lk(!1)
          },
          mode: {
            kind: "read",
            accepted: Se
          }
        })]
      })
    }
  },
  8788: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(2409),
      ik = Ck(1402);

    function Gk(kk) {
      let {
        children: ek,
        className: Ck,
        padDefaultFocus: Sk = !1,
        onScrolledToEnd: Gk
      } = kk;
      const Vk = (0, Xk.useRef)(null),
        {
          after: Yk
        } = (0, wk.e)(Vk, "y");
      return (0, Xk.useEffect)((() => {
        Yk || null === Gk || void 0 === Gk || Gk()
      }), [Yk, Gk]), (0, ik.jsx)("div", {
        ref: Vk,
        className: Tk()("ScrollToEndText", Ck, {
          ScrollToEndTextMoreBelow: Yk
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": Sk || void 0,
        children: ek
      })
    }
  },
  10777: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      h: () => wk
    });
    const Xk = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function Sk(kk) {
      let ek, Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof kk) {
        if (!Number.isFinite(kk)) return "0";
        if (Math.abs(kk) < 100) {
          const ek = kk < 0 ? "-" : "",
            Ck = Math.abs(kk);
          return Ck >= 10 ? `${ek}${Ck.toFixed(1).replace(/\.0$/,"")}` : `${ek}${Ck.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ek = BigInt(Math.floor(kk))
      } else ek = kk;
      const Sk = ek < 0n ? -ek : ek,
        Tk = ek < 0n ? "-" : "",
        wk = Sk.toString();
      if (wk.length <= Ck) return `${Tk}${wk}`;
      const ik = 3 * Math.floor((wk.length - 1) / 3);
      if (ik < 3) return `${Tk}${wk}`;
      if (ik > 3 * Xk.length) {
        const kk = wk[0],
          ek = wk.slice(1, 3).replace(/0+$/, "");
        return `${Tk}${ek?`${kk}.${ek}`:kk}e${wk.length-1}`
      }
      const {
        threshold: Gk,
        suffix: Vk
      } = Xk[Xk.length - ik / 3], Yk = Sk / Gk, dk = Number(1000n * (Sk % Gk) / Gk), uk = Number(Yk) + dk / 1e3;
      let Kk;
      return Kk = uk >= 100 ? Math.floor(uk).toString() : uk >= 10 ? uk.toFixed(1).replace(/\.0$/, "") : uk.toFixed(2).replace(/\.?0+$/, ""), `${Tk}${Kk}${Vk}`
    }
    const Tk = Xk.map((kk => {
      let {
        threshold: ek,
        suffix: Ck
      } = kk;
      return {
        threshold: Number(ek),
        suffix: Ck
      }
    })).filter((kk => {
      let {
        threshold: ek
      } = kk;
      return Number.isFinite(ek)
    }));

    function wk(kk) {
      const ek = Math.abs(kk),
        Ck = kk < 0 ? "-" : "";
      for (const {
          threshold: Xk,
          suffix: Sk
        }
        of Tk)
        if (ek >= Xk) {
          const kk = ek / Xk;
          if (kk >= 1e3) return `${Ck}${ek.toExponential(2).replace("e+","e")}`;
          let Tk;
          return Tk = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${Ck}${Tk}${Sk}`
        } return `${Ck}${ek}`
    }
  },
  10304: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => Pk,
      C: () => Ak,
      D: () => Uk,
      H: () => ck,
      L: () => dk,
      M: () => Vk,
      O: () => Kk,
      b: () => Qk,
      d: () => ik,
      g: () => wk,
      h: () => Jk,
      l: () => uk,
      o: () => Yk,
      r: () => Tk,
      s: () => Sk,
      w: () => yk,
      x: () => Rk
    });
    var Xk = Ck(8686);
    const Sk = 2e3,
      Tk = 2e4;

    function wk(kk) {
      return kk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function ik(kk) {
      return kk.replace(/\$/g, "\\$")
    }
    const Gk = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function Vk(kk, ek) {
      Gk.lastIndex = ek;
      const Ck = Gk.exec(kk);
      return Ck.index + Ck[0].length
    }

    function Yk(kk) {
      return (0, Xk.q)(kk, /\s+/g, (0, Xk.l)(".!?")).flatMap((kk => kk.split("\n")))
    }

    function dk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ek;
      const Xk = [...kk.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((kk => kk.index)),
        Sk = Xk.filter((kk => kk < ek)),
        Tk = Xk.find((kk => kk >= Ck));
      return [0 === Sk.length ? 0 : Sk.at(-1) + 1, void 0 === Tk ? kk.length : Tk + 1]
    }

    function uk(kk, ek) {
      const Ck = kk.charCodeAt(ek - 1);
      return kk.slice(0, ek > 0 && ek < kk.length && Ck >= 55296 && Ck <= 56319 ? ek - 1 : ek)
    }

    function Kk(kk, ek) {
      return `${ek}${kk.replace(/\\/g,"\\\\").split(ek).join(`\\${ek}`)}${ek}`
    }

    function Qk(kk) {
      return kk.charAt(0).toUpperCase() + kk.slice(1)
    }

    function Jk(kk) {
      return Math.round(kk).toLocaleString("en-US")
    }

    function Pk(kk) {
      return kk.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((kk => "" !== kk))
    }
    const xk = 3;

    function ck(kk, ek) {
      return Pk(kk).filter((kk => kk.length >= xk && !/\d/.test(kk))).map((kk => `${kk} ${ek}`))
    }

    function Ak(kk) {
      return kk.split(/[\s:_]+/).filter((kk => "" !== kk)).map(wk).join("[`:_\\s]+")
    }

    function yk(kk) {
      return Pk(kk.split(".").pop())
    }

    function Uk(kk) {
      return kk.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function Rk(kk) {
      let ek = null;
      return () => {
        const Ck = ek ??= kk();
        return Ck.catch((() => {
          ek === Ck && (ek = null)
        })), Ck
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);