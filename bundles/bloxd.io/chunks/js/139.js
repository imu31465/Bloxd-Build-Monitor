export const id = 139;
export const ids = [139, 720];
export const modules = {
  38682: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => lH
    });
    var rx = Ox(390),
      Kx = Ox(5085),
      hx = Ox(5132),
      cx = Ox(5118),
      Jx = Ox(5116),
      tx = Ox(1360),
      Sx = Ox(29),
      Dx = Ox(2082),
      ox = Ox(1672),
      ix = Ox(1778),
      Xx = Ox(1271),
      Ix = Ox.n(Xx),
      jx = Ox(2027),
      Nx = Ox(64),
      Ax = Ox(83),
      fx = Ox(3528),
      Tx = Ox(1622),
      ax = Ox(1948),
      Px = Ox(1289),
      zx = Ox(4949),
      Wx = Ox(5654),
      Yx = Ox(3848),
      Fx = Ox(2290),
      ux = Ox(5080),
      dx = Ox(2093),
      Gx = Ox(1824),
      bx = Ox(3410),
      Mx = Ox(1636),
      Qx = Ox(3913),
      mx = Ox(4492),
      sx = Ox(1484);
    const nx = 15e3,
      lx = 2500;

    function ex(xx) {
      var Hx;
      let {
        eventName: Ox
      } = xx;
      const {
        t: rx
      } = (0, tx.D)(), Kx = dx.f[Ox], [hx, cx] = (0, Nx.useState)((() => Date.now() >= Kx.endsAt.getTime())), [Jx, Sx] = (0, Nx.useState)("overall"), Dx = function(xx, Hx) {
        const {
          userContext: Ox,
          isUserContextUpdating: rx
        } = (0, Px.b)(), Kx = `${xx}:${Hx}`, [hx, cx] = (0, Nx.useState)({
          requestKey: Kx,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Nx.useEffect)((() => {
          if (rx) return;
          let hx, Jx = !1;
          const tx = async () => {
            if ("visible" === document.visibilityState) try {
              const rx = await Gx.b.getGameEventLeaderboard(Ox, {
                event: xx,
                scope: Hx
              });
              Jx || cx({
                requestKey: Kx,
                leaderboard: {
                  status: "loaded",
                  leaderboard: rx
                }
              })
            } catch {
              Jx || cx((xx => xx.requestKey === Kx && "loaded" === xx.leaderboard.status ? xx : {
                requestKey: Kx,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Jx || (hx = setTimeout(tx, nx))
          };
          return tx(), () => {
            Jx = !0, clearTimeout(hx)
          }
        }), [xx, Hx, Kx, Ox, rx]), hx.requestKey === Kx ? hx.leaderboard : {
          status: "loading"
        }
      }(Ox, Jx), ox = function(xx) {
        const Hx = (0, Nx.useRef)(null),
          Ox = (0, Nx.useRef)(0),
          rx = (0, Nx.useRef)(),
          [Kx, hx] = (0, Nx.useState)({});
        return (0, Nx.useEffect)((() => {
          const Kx = null === xx || void 0 === xx ? void 0 : xx.entries;
          if (!Kx) return;
          const cx = new Map(Kx.map((xx => [xx.player.name, xx.value]))),
            Jx = Hx.current;
          if (Hx.current = cx, null === Jx) return;
          const tx = {};
          for (const [xx, Hx] of cx) {
            const rx = Jx.get(xx);
            void 0 !== rx && Hx > rx && (tx[xx] = {
              amount: Hx - rx,
              key: Ox.current++
            })
          }
          0 !== Object.keys(tx).length && (hx(tx), clearTimeout(rx.current), rx.current = setTimeout((() => {
            hx({})
          }), lx))
        }), [xx]), (0, Nx.useEffect)((() => () => {
          clearTimeout(rx.current)
        }), []), Kx
      }("loaded" === Dx.status ? Dx.leaderboard : null), ix = function(xx) {
        const [Hx, Ox] = (0, Nx.useState)(null), rx = "loaded" === xx.status ? xx.leaderboard.goalProgress : void 0;
        return (0, Nx.useEffect)((() => {
          rx && Ox(rx)
        }), [rx]), Hx
      }(Dx), Xx = bx.h[`profileEffect_${Kx.prizePack}`];
      if (hx) return null;
      const jx = "loaded" === Dx.status ? Dx.leaderboard : null,
        Ax = null !== (Hx = null === jx || void 0 === jx ? void 0 : jx.entries) && void 0 !== Hx ? Hx : null,
        fx = null !== jx && void 0 !== jx && jx.own && null !== Ax && !Ax.some((xx => xx.isOwn)) ? jx.own : null;
      return (0, sx.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, sx.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, sx.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, sx.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, sx.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, sx.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), rx("gameEvents:live")]
              }), (0, sx.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [rx("gameEvents:endsIn"), (0, sx.jsx)(Yx.e, {
                  toTime: Kx.endsAt,
                  onReachEndOfCountdown: () => {
                    cx(!0)
                  }
                })]
              })]
            }), (0, sx.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: rx(Kx.titleKey)
            }), (0, sx.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, sx.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [Xx && (0, sx.jsx)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: (0, sx.jsx)(Xx, {})
                }), (0, sx.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, sx.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: rx("gameEvents:prize")
                  }), (0, sx.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: rx(Kx.prizeNameKey)
                  })]
                })]
              }), (0, sx.jsx)(px, {
                event: Kx,
                progress: ix
              })]
            })]
          }), (0, sx.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, sx.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, sx.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: rx(Kx.leaderboard.titleKey)
              }), (0, sx.jsx)(mx.b, {
                ariaLabel: rx("gameEvents:leaderboardScope"),
                options: dx.d.map((xx => ({
                  value: xx,
                  label: rx(`gameEvents:${xx}Scope`)
                }))),
                value: Jx,
                onChange: Sx
              })]
            }), "loading" === Dx.status && (0, sx.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, sx.jsx)(Mx.c, {})
            }), ("unavailable" === Dx.status || "loaded" === Dx.status && null === Ax) && (0, sx.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: rx("gameEvents:leaderboardUnavailable")
            }), null !== Ax && 0 === Ax.length && (0, sx.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: rx("friends" === Jx ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Ax && Ax.length > 0 && (0, sx.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Ax.map((xx => {
                const Hx = ox[xx.player.name];
                return (0, sx.jsxs)("li", {
                  className: Ix()("GameEventPanelRow", {
                    GameEventPanelRowOwn: xx.isOwn,
                    GameEventPanelRowTop: xx.rank <= 3
                  }),
                  children: [(0, sx.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", xx.rank]
                  }), (0, sx.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, sx.jsx)(Qx.g, {
                      playerSocialPreview: {
                        ...xx.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Hx && (0, sx.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Hx.amount.toLocaleString()]
                  }, Hx.key), (0, sx.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: xx.value.toLocaleString()
                  })]
                }, xx.player.name)
              }))
            }), fx && (0, sx.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, sx.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", fx.rank.toLocaleString()]
              }), (0, sx.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: rx("gameEvents:yourPlace")
              }), (0, sx.jsx)("span", {
                className: "GameEventPanelScore",
                children: fx.value.toLocaleString()
              })]
            })]
          })]
        })
      })
    }

    function px(xx) {
      let {
        event: Hx,
        progress: Ox
      } = xx;
      const {
        t: rx
      } = (0, tx.D)(), Kx = null !== Ox && Hx.prizeGoals.some(((xx, Hx) => Ox[Hx] >= xx.target));
      return (0, sx.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, sx.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: rx(Kx ? "gameEvents:prizeEarned" : "gameEvents:goalsHeading")
        }), (0, sx.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Hx.prizeGoals.map(((xx, Hx) => {
            const Kx = null === Ox ? null : Math.min(Ox[Hx], xx.target);
            return (0, sx.jsxs)(Nx.Fragment, {
              children: [Hx > 0 && (0, sx.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: rx("gameEvents:goalsOr")
              }), (0, sx.jsxs)("div", {
                className: Ix()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Kx === xx.target
                }),
                children: [(0, sx.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: rx(xx.labelKey)
                }), (0, sx.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, sx.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Kx && void 0 !== Kx ? Kx : 0) / xx.target * 100 + "%"
                    }
                  }), null !== Kx && (0, sx.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Kx.toLocaleString(), " / ", xx.target.toLocaleString()]
                  })]
                })]
              })]
            }, xx.board)
          }))
        })]
      })
    }
    var Ex = Ox(1881),
      Rx = Ox(1934),
      Ux = Ox(1258),
      qx = Ox(907),
      Lx = Ox(5064);

    function Vx(xx) {
      let {
        gameNameWithVariation: Hx
      } = xx;
      const Ox = (0, Ex.y)(Hx),
        [rx, Kx] = (0, Nx.useState)(null);
      if ((0, Nx.useEffect)((() => {
          if (!Ox) return;
          let xx = !0;
          return (0, Rx.k)(Ox).then((Hx => {
            xx && Kx(Hx)
          })).catch((xx => {
            console.error(`Failed to load the page copy for ${Ox.name}`, xx)
          })), () => {
            xx = !1
          }
        }), [Ox]), !Ox || !rx || rx.name !== Ox.name) return null;
      const hx = (0, Rx.g)(rx),
        cx = new Set((0, Ux.b)((0, qx.r)()).map((xx => (0, Ex.q)(xx)))),
        Jx = rx.similarGames.filter((xx => cx.has((0, Ex.q)(xx))));
      return (0, sx.jsx)("div", {
        className: "GamePageContent",
        children: (0, sx.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, sx.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, sx.jsx)("h2", {
              children: hx.whatIs
            }), rx.whatIs.map((xx => (0, sx.jsx)("p", {
              children: xx
            }, xx)))]
          }), (0, sx.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, sx.jsx)("h2", {
              children: hx.howToPlay
            }), rx.howToPlay.map((xx => (0, sx.jsx)("p", {
              children: xx
            }, xx)))]
          }), (0, sx.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, sx.jsx)("h2", {
              children: hx.features
            }), (0, sx.jsx)("ul", {
              children: rx.features.map((xx => (0, sx.jsx)("li", {
                children: xx
              }, xx)))
            })]
          }), (0, sx.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, sx.jsx)("h2", {
              children: hx.tips
            }), (0, sx.jsx)("ul", {
              children: rx.tips.map((xx => (0, sx.jsx)("li", {
                children: xx
              }, xx)))
            })]
          }), (0, sx.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, sx.jsx)("h2", {
              children: hx.faq
            }), rx.faq.map((xx => {
              let {
                question: Hx,
                answer: Ox
              } = xx;
              return (0, sx.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, sx.jsx)("h3", {
                  children: Hx
                }), (0, sx.jsx)("p", {
                  children: Ox
                })]
              }, Hx)
            }))]
          }), Jx.length > 0 && (0, sx.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, sx.jsx)("h2", {
              children: hx.similarGames
            }), (0, sx.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Jx.map((xx => (0, sx.jsx)("li", {
                children: (0, sx.jsx)(Lx.f, {
                  source: {
                    type: "game",
                    gameNameWithVariation: xx
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, xx)))
            })]
          })]
        })
      })
    }
    var wx = Ox(1641),
      Bx = Ox(99),
      Zx = Ox(1294),
      gx = Ox(36049),
      Cx = Ox(1990),
      kx = Ox(1857),
      yx = Ox(1844),
      vx = Ox(1945),
      xH = Ox(1789),
      HH = Ox(1662),
      OH = Ox(38691),
      rH = Ox(1416),
      KH = Ox(1235),
      hH = Ox(409),
      cH = Ox(1243),
      JH = Ox(1872),
      tH = Ox(10471),
      SH = Ox(17),
      DH = Ox(3766),
      oH = Ox(941),
      iH = Ox(1399),
      XH = Ox(7812),
      IH = Ox(5068);

    function jH(xx) {
      let {
        preview: Hx,
        isBroken: Ox
      } = xx;
      const rx = null === Hx ? null : (0, hx.f)(Hx, "small"),
        cx = (0, Kx.e)(null !== rx && void 0 !== rx ? rx : hx.s);
      return null === Hx ? (0, sx.jsx)("div", {
        className: Ix()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: Ox
        }),
        children: (0, sx.jsx)(wx.e, {
          name: Ox ? "triangle-exclamation" : "star"
        })
      }) : (0, sx.jsx)("div", {
        className: Ix()("FeaturedGamesPopupSlotThumbnail", Jx.h),
        style: (0, Jx.g)(cx),
        role: "img",
        "aria-label": Hx.name,
        children: (0, sx.jsx)(Jx.c, {
          image: cx
        })
      })
    }

    function NH(xx) {
      let {
        schematicId: Hx,
        gameName: Ox
      } = xx;
      const {
        userContext: Kx
      } = (0, Px.b)(), hx = (0, IH.d)(), [cx, Jx] = (0, Nx.useState)(null), [tx, Sx] = (0, Nx.useState)(null), [Dx, ox] = (0, Nx.useState)(!1), Xx = (0, Nx.useCallback)((() => {
        Sx(null), Gx.b.getFeaturedGames(Kx).then((xx => {
          hx.current && Jx(xx.slots)
        })).catch((xx => {
          console.error("Failed to get featured games", xx), hx.current && Sx("Failed to load featured games")
        }))
      }), [Kx, hx]);
      (0, Nx.useEffect)((() => {
        Xx()
      }), [Xx]);
      const Ix = (xx, Hx) => {
        Dx || (ox(!0), Gx.b.setFeaturedGame(Kx, xx, Hx).then((() => {
          hx.current && Xx()
        })).catch((xx => {
          console.error("Failed to set featured game", xx), hx.current && Sx("Failed to update the featured slot")
        })).finally((() => {
          hx.current && ox(!1)
        })))
      };
      return (0, sx.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, sx.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !cx && !tx && (0, sx.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, sx.jsx)(Mx.c, {})
        }), tx && (0, sx.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: tx
        }), cx && (0, sx.jsxs)(sx.Fragment, {
          children: [(0, sx.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: cx.map((xx => {
              const Ox = xx.schematicId === Hx,
                Kx = null === xx.schematicId,
                {
                  categoryGroup: hx
                } = rx.L[xx.slotId];
              return (0, sx.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, sx.jsx)(jH, {
                  preview: xx.preview,
                  isBroken: !Kx
                }), (0, sx.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, sx.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, rx.hb)(hx), " \xb7 position", " ", (0, rx.N)(xx.slotId, rx.Kb) + 1, " of", " ", (0, rx.Jb)(hx, rx.Kb)]
                  }), Kx && (0, sx.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !Kx && null !== xx.preview && (0, sx.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: xx.preview.name
                  }), !Kx && null === xx.preview && (0, sx.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, sx.jsx)(wx.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, sx.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [Kx && (0, sx.jsxs)(ix.r, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Ix(xx.slotId, Hx)
                    },
                    disabled: Dx,
                    children: [(0, sx.jsx)(wx.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !Kx && !Ox && (0, sx.jsxs)(ix.R, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Ix(xx.slotId, Hx)
                    },
                    disabled: Dx,
                    children: [(0, sx.jsx)(wx.e, {
                      name: "star"
                    }), " Replace"]
                  }), !Kx && (0, sx.jsxs)(ix.M, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Ix(xx.slotId, null)
                    },
                    disabled: Dx,
                    children: [(0, sx.jsx)(wx.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, xx.slotId)
            }))
          }), (0, sx.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var AH = Ox(5814),
      fH = Ox(5682),
      TH = Ox(4972);
    const aH = 8,
      PH = 12;

    function zH(xx) {
      let {
        customLobbies: Hx,
        favouriteLobbies: Ox,
        toggleLikeLobby: rx,
        showReport: Kx
      } = xx;
      const [hx, cx] = (0, Nx.useState)(aH);
      return (0, Nx.useEffect)((() => {
        if (hx >= Hx.length) return;
        let xx = !0;
        return (0, TH.e)().then((() => {
          xx && cx(hx + PH)
        })), () => {
          xx = !1
        }
      }), [hx, Hx.length]), (0, sx.jsx)(sx.Fragment, {
        children: Hx.slice(0, hx).map((xx => (0, sx.jsx)(fH.g, {
          customLobby: xx,
          favouriteLobbies: Ox,
          toggleLikeLobby: rx,
          showReport: Kx
        }, xx.name)))
      })
    }
    var WH = Ox(5691),
      YH = Ox(5702),
      FH = Ox(5661),
      uH = Ox(5166),
      dH = Ox(5768),
      GH = Ox(10435);
    var bH = Ox(232);
    const MH = {
      skyblock: [Ox(38714).d]
    };
    var QH = Ox(730);
    const mH = {
      listedVariations: null,
      backgroundImage: hx.s,
      badges: [],
      category: null,
      title: null,
      variationTitle: null,
      description: null,
      ownerSocialPreviewWithoutLocation: null,
      ccu: null,
      favourites: null,
      isFavourite: null,
      useRejoinLastLobbyButton: null,
      showWorldsInsteadOfCustomLobbies: null,
      canCreateCustomLobbies: null,
      countdownInformation: null
    };

    function sH(xx, Hx) {
      const Ox = oH.i[xx.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, hx.f)(xx, "large"),
        badges: [],
        category: xx.gameCategory,
        title: void 0 !== (null === Ox || void 0 === Ox ? void 0 : Ox.title) ? Hx(Ox.title) : xx.name,
        variationTitle: null,
        description: void 0 !== (null === Ox || void 0 === Ox ? void 0 : Ox.description) ? Hx(Ox.description) : xx.description,
        ownerSocialPreviewWithoutLocation: "owner" in xx ? xx.owner : null,
        ccu: xx.ccu,
        favourites: xx.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in xx ? xx.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function nH(xx) {
      var Hx, Ox, rx;
      return null !== (Hx = null !== (Ox = (0, bH.o)() ? function(xx) {
        for (const [Hx, Ox] of Object.entries(MH)) {
          const rx = [Hx, ...Ox.map((xx => (0, hH.Wb)(Hx, xx)))];
          if (rx.includes(xx)) return rx
        }
        return null
      }(xx) : null) && void 0 !== Ox ? Ox : null === (rx = oH.e[xx]) || void 0 === rx ? void 0 : rx.listedVariations) && void 0 !== Hx ? Hx : null
    }

    function lH() {
      const {
        gameNameWithVariation: xx
      } = (0, kx.C)();
      if ((0, Nx.useEffect)(uH.p, []), xx && (0, rH.s)(xx)) return (0, sx.jsx)(eH, {
        urlId: xx
      }, xx);
      const Hx = xx && (0, KH.l)(xx) ? xx : "firstParty";
      return (0, sx.jsx)(EH, {}, Hx)
    }

    function eH(xx) {
      let {
        urlId: Hx
      } = xx;
      const {
        t: Ox
      } = (0, tx.D)(), {
        userContext: rx,
        isUserContextUpdating: Kx
      } = (0, Px.b)(), hx = (0, Nx.useMemo)((() => (0, Cx.j)(Hx)), [Hx]);
      (0, Nx.useMemo)((() => {
        if (null === hx) return;
        const xx = Zx.userContextManager.peekCurrentUserContext();
        (null !== xx ? Gx.b.getGame(xx, hx.schematicId) : Zx.userContextManager.getCurrentUserContext().then((xx => Gx.b.getGame(xx, hx.schematicId)))).catch((xx => {
          null === (0, Gx.f)(xx) && console.error(`Failed to get the custom game ${hx.schematicId}`, xx), (0, Cx.f)(Hx)
        }))
      }), [hx, Hx]);
      const [cx, Jx] = (0, Nx.useState)(null), Sx = (0, gx.c)();
      (0, Nx.useEffect)((() => {
        if (null !== hx || Kx) return;
        let xx = !0;
        return Gx.b.getGameByUrlId(rx, Hx).then((rx => {
          xx && (rx.takenDown ? pH(Ox, rx) : Jx({
            urlId: Hx,
            game: rx
          }))
        })).catch((rx => {
          const Kx = null !== (0, Gx.f)(rx);
          Kx || console.error(`Failed to find the custom game with urlId ${Hx}`, rx), xx && (Kx ? pH(Ox, null) : (0, yx.navigateToHomePage)())
        })), () => {
          xx = !1
        }
      }), [Hx, hx, Kx, rx, Ox]);
      const Dx = null !== hx && void 0 !== hx ? hx : (null === cx || void 0 === cx ? void 0 : cx.urlId) === Hx ? cx.game : null;
      return null === Dx ? (0, sx.jsx)(Mx.c, {}) : Sx ? (0, sx.jsx)(EH, {
        gameNameWithVariation: (0, KH.y)(Dx.schematicId),
        knownCustomGame: Dx
      }, Dx.schematicId) : null
    }

    function pH(xx, Hx) {
      (0, yx.navigateToHomePage)(), (0, GH.f)(xx, Hx)
    }

    function EH(xx) {
      var Hx, Ox, cx, Xx, dx, bx, Mx, mx;
      let {
        gameNameWithVariation: nx,
        knownCustomGame: lx = null
      } = xx;
      const {
        t: px
      } = (0, tx.D)();
      (0, DH.h)();
      const Rx = (0, DH.m)(),
        {
          userContext: Ux,
          isUserContextUpdating: qx
        } = (0, Px.b)(),
        Lx = (0, FH.e)(),
        Zx = (0, yx.useNavigatePreserveSearch)(),
        gx = (0, kx.C)(),
        Cx = (0, Nx.useMemo)((() => nx ? {
          gameNameWithVariation: nx
        } : gx), [nx, gx]),
        xH = (0, tH.c)(Cx),
        rH = (0, Nx.useMemo)((() => {
          const xx = function(xx) {
            var Hx, Ox;
            const rx = nH(xx);
            if (!rx || 0 === rx.length || rx.includes(xx)) return xx;
            const Kx = Sx.g.getItem((0, fx.k)(xx));
            if (Kx && rx.includes(Kx)) return Kx;
            return null !== (Hx = null === (Ox = oH.e[xx]) || void 0 === Ox ? void 0 : Ox.defaultListedVariation) && void 0 !== Hx ? Hx : rx[0]
          }(xH.gameNameWithVariation);
          return xx === xH.gameNameWithVariation ? xH : {
            ...xH,
            gameNameWithVariation: xx
          }
        }), [xH]);
      (0, Nx.useEffect)((() => {
        const xx = xH.gameNameWithVariation;
        rH.gameNameWithVariation !== xx && xx !== (0, hH.Yb)(xx) && Zx((0, Ex.t)(rH.gameNameWithVariation), {
          replace: !0
        })
      }), [rH.gameNameWithVariation, xH.gameNameWithVariation, Zx]);
      const [IH, jH] = (0, Nx.useState)(""), TH = Nx.useRef(null), [aH, PH] = (0, Nx.useState)(), uH = (0, KH.l)(rH.gameNameWithVariation), GH = (0, Nx.useMemo)((() => uH ? null : function(xx, Hx, Ox) {
        var rx, Kx;
        const cx = oH.e[xx];
        return (0, QH.O)(cx) ? null : {
          listedVariations: nH(xx),
          backgroundImage: (0, hx.m)(xx, (0, hx.e)(cx)),
          badges: (0, Dx.filterBadges)(cx.badges),
          category: cx.type,
          title: Ox(cx.title),
          variationTitle: cx.variationTitle ? Ox(cx.variationTitle) : null,
          description: Ox(cx.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== Hx ? null !== (rx = Hx[xx]) && void 0 !== rx ? rx : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: cx.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: cx.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (Kx = cx.canCreateCustomLobbies) || void 0 === Kx || Kx,
          countdownInformation: (0, fx.i)(xx)
        }
      }(rH.gameNameWithVariation, Rx, px)), [uH, rH.gameNameWithVariation, Rx, px]), [bH, MH] = (0, Nx.useState)(!1), [lH, eH] = (0, Nx.useState)(null), [EH, UH] = (0, Nx.useState)((() => lx ? sH(lx, px) : mH)), qH = null !== GH && void 0 !== GH ? GH : EH, [LH] = (0, Nx.useState)(qH === mH), VH = (0, Kx.e)(qH.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: wH,
        recentlyPlayedCustomLobbies: BH
      } = (0, Nx.useMemo)((() => function(xx, Hx, Ox, rx) {
        var Kx;
        const hx = xx => {
            const Ox = (0, KH.t)(xx),
              rx = Hx.find((Hx => "custom" === Hx.type ? Hx.schematicId === Ox : Hx.gameNameWithVariation === xx));
            return rx ? [...rx.recentLobbies] : []
          },
          cx = (0, Dx.getRecentGameNameWithVariationLobbiesKey)(xx),
          Jx = null !== (Kx = Sx.g.getItem(cx)) && void 0 !== Kx ? Kx : [],
          tx = [...hx(xx), ...Jx],
          ox = [];
        for (const Sx of tx)(0, iH.I)(Sx) && !ox.includes(Sx) && ox.push(Sx);
        let ix = tx;
        if (Ox) {
          const xx = hx("classic_worlds"),
            Hx = tx.filter((Hx => !xx.includes(Hx)));
          ix = [...xx, ...Hx]
        }
        const Xx = [],
          Ix = !1 === rx ? [] : ix;
        for (const Sx of Ix)(0, iH.I)(Sx) || Xx.includes(Sx) || Xx.push(Sx);
        return {
          recentlyPlayedPublicLobbies: ox,
          recentlyPlayedCustomLobbies: Xx
        }
      }(rH.gameNameWithVariation, Lx, qH.showWorldsInsteadOfCustomLobbies, qH.canCreateCustomLobbies)), [rH.gameNameWithVariation, Lx, qH.showWorldsInsteadOfCustomLobbies, qH.canCreateCustomLobbies]), [ZH, gH] = (0, Nx.useState)(!0), [CH, kH] = (0, Nx.useState)([]), [yH, vH] = (0, Nx.useState)(null), [xO, HO] = (0, Nx.useState)("explore"), OO = (0, Nx.useRef)(!1), rO = (0, Nx.useCallback)((xx => {
        (0, Ax.unstable_batchedUpdates)((() => {
          PH(xx), UH((Hx => ({
            ...sH(xx, px),
            isFavourite: Hx.isFavourite
          })))
        }))
      }), [px]);
      (0, Nx.useEffect)((() => {
        null === SH.b.get("gameEntrySource") && (0, SH.j)("gameInformationPageDirect")
      }), []);
      const KO = (0, Nx.useRef)(null);
      (0, Nx.useEffect)((() => {
        const xx = xx => {
            KO.current = xx.target instanceof Element ? xx.target.closest("a, button") : null
          },
          Hx = xx => {
            "Tab" === xx.key && (KO.current = null)
          };
        return document.addEventListener("pointerdown", xx, !0), document.addEventListener("keydown", Hx, !0), () => {
          document.removeEventListener("pointerdown", xx, !0), document.removeEventListener("keydown", Hx, !0)
        }
      }), []), (0, zx.b)("Enter", (xx => {
        const Hx = xx.target instanceof Element ? xx.target : null;
        if (xx.defaultPrevented || null !== Hx && void 0 !== Hx && Hx.closest("input, textarea, select")) return;
        const Ox = null === Hx || void 0 === Hx ? void 0 : Hx.closest("a, button");
        Ox && Ox !== KO.current || (xx.preventDefault(), jO())
      })), (0, Wx.c)(yx.navigateToHomePage);
      const hO = wH.length > 0 || BH.length > 0,
        cO = wH[0],
        JO = !qH.useRejoinLastLobbyButton || 0 === wH.length,
        tO = uH && null === qH.ownerSocialPreviewWithoutLocation,
        SO = Ux.getPlayerName() === (null === aH || void 0 === aH || null === (Hx = aH.owner) || void 0 === Hx ? void 0 : Hx.name),
        DO = null !== (Ox = null === (cx = qH.badges.find((xx => "event" === xx.type))) || void 0 === cx ? void 0 : cx.event) && void 0 !== Ox ? Ox : null,
        oO = JO ? ix.l : ix.g,
        iO = function(xx, Hx, Ox, rx) {
          const Kx = void 0 === Hx || Ox ? null : rx("homePage:rejoinLobbyNumber", {
            number: Hx
          });
          return xx.length > 0 ? {
            target: xx,
            label: rx("general:join"),
            reserveLabel: Kx
          } : {
            target: Hx,
            label: null !== Kx && void 0 !== Kx ? Kx : rx("general:join"),
            reserveLabel: null
          }
        }(IH, cO, !JO, px),
        XO = (0, sx.jsx)(ox.e, {
          tooltipInner: (0, sx.jsx)("div", {
            children: px("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, sx.jsx)(oO, {
            className: "GameInformationButton",
            padDefaultFocus: JO,
            showPress: !0,
            onClick: () => {
              jO()
            },
            children: (0, sx.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [JO && (0, sx.jsxs)(sx.Fragment, {
                children: [(0, sx.jsx)(wx.e, {
                  name: "play"
                }), " "]
              }), px("homePage:quickPlay")]
            })
          })
        });
      (0, Nx.useEffect)((() => {
        if (!uH || qx) return;
        let xx = !0;
        const Hx = (0, KH.t)(rH.gameNameWithVariation);
        return Gx.b.getGame(Ux, Hx).then((Hx => {
          xx && (Hx.takenDown ? eH({
            ownGame: Hx
          }) : rO(Hx))
        })).catch((Hx => {
          const Ox = null !== (0, Gx.f)(Hx);
          Ox || console.error("Failed to get Custom Game information", Hx), xx && (Ox ? eH({
            ownGame: null
          }) : (0, yx.navigateToHomePage)())
        })), Gx.b.getFavouriteGames(Ux).then((Ox => {
          xx && UH((xx => ({
            ...xx,
            isFavourite: Ox.includes(Hx)
          })))
        })).catch((Hx => {
          console.error("Failed to get favourite games", Hx), xx && MH(!0)
        })), () => {
          xx = !1
        }
      }), [uH, qx, rH.gameNameWithVariation, rO, Ux]), (0, Nx.useEffect)((() => {
        null !== lH && pH(px, lH.ownGame)
      }), [lH, px]);
      const IO = !uH && null === GH;

      function jO(xx) {
        (0, dH.d)(), Zx((0, Tx.d)(rH.gameNameWithVariation, xx))
      }(0, Nx.useEffect)((() => {
        IO && (0, yx.navigateToHomePage)()
      }), [IO]), (0, Nx.useEffect)((() => {
        if (!1 === qH.canCreateCustomLobbies) return;
        let xx = !0;
        return null !== qH.showWorldsInsteadOfCustomLobbies && !1 === qx && (gH(!0), Gx.b.getFavouriteLobbies(Ux).then((xx => {
          vH(xx)
        })), Gx.b.getOpenCustomLobbies(Ux, {
          gameNameWithVariation: qH.showWorldsInsteadOfCustomLobbies ? "classic" : rH.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === xO,
          onlyFavouriteLobbies: "favourite" === xO
        }).then((Hx => {
          xx && (0, Ax.unstable_batchedUpdates)((() => {
            kH(Hx), gH(!1)
          }))
        })).catch((Hx => {
          console.error("Failed to get open custom lobbies", Hx), xx && gH(!1)
        }))), () => {
          xx = !1
        }
      }), [qx, rH, xO, qH.showWorldsInsteadOfCustomLobbies, qH.canCreateCustomLobbies, Ux]);
      const NO = (0, Nx.useCallback)((async xx => {
          try {
            if (!yH) return;
            yH.includes(xx) ? (Gx.b.unfavouriteLobby(Ux, xx), vH(yH.filter((Hx => Hx !== xx)))) : (Gx.b.favouriteLobby(Ux, xx).catch((xx => {
              console.error("Failed to favourite lobby", xx)
            })), vH([...yH, xx]))
          } catch (Hx) {
            console.error("Failed to like lobby", Hx)
          }
        }), [Ux, yH]),
        AO = (null === aH || void 0 === aH ? void 0 : aH.schematicId) === (0, KH.t)(xH.gameNameWithVariation) ? aH : null,
        fO = AO && (0, Ex.B)(xH.gameNameWithVariation, (xx => px(xx)), AO);
      (0, vx.e)(AO && (0, Ex.t)(xH.gameNameWithVariation, AO));
      const TO = Bx.featureFlags.canUseCustomLobbies && !0 === qH.canCreateCustomLobbies,
        aO = (0, sx.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, sx.jsx)(Vx, {
            gameNameWithVariation: rH.gameNameWithVariation
          })
        });
      return (0, sx.jsx)(sx.Fragment, {
        children: (0, sx.jsxs)("article", {
          className: Ix()("GameInformation", {
            GameInformationFadeIn: LH,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (Xx = qH.countdownInformation) || void 0 === Xx ? void 0 : Xx.type)
          }),
          children: [fO && (0, sx.jsx)(ax.b, {
            meta: fO
          }), (0, sx.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, sx.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, sx.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, sx.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, sx.jsx)("div", {
                  className: Ix()("GameInformationTopBackgroundImage", Jx.h),
                  style: (0, Jx.g)(VH),
                  children: (0, sx.jsx)(Jx.c, {
                    image: VH
                  })
                })]
              }), (0, sx.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, sx.jsx)(AH.d, {}), (0, sx.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, sx.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, sx.jsxs)("div", {
                      className: Ix()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: tO
                      }),
                      children: [qH.badges.map((xx => (0, sx.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${xx.type}`,
                        children: (0, sx.jsx)(ux.d, {
                          badge: xx
                        })
                      }, xx.type))), uH && (0, sx.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, sx.jsx)(Fx.e, {
                          text: (0, rx.Z)({
                            type: "playerCrafted"
                          })
                        })
                      }), qH.category && (0, sx.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, sx.jsx)(Fx.e, {
                          text: [{
                            str: (0, rx.ab)(qH.category).toUpperCase()
                          }]
                        })
                      }), null !== qH.ccu && (0, sx.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, sx.jsx)(wx.e, {
                          name: "user"
                        }), (0, iH.N)(qH.ccu), " online"]
                      }), null !== qH.ownerSocialPreviewWithoutLocation && (0, sx.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, sx.jsx)("span", {
                          children: "Made by"
                        }), (0, sx.jsx)(Qx.g, {
                          playerSocialPreview: {
                            ...qH.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), tO && (0, sx.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, sx.jsx)("span", {
                          children: "Made by"
                        }), (0, sx.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== qH.favourites && (null !== qH.isFavourite || uH && !bH) && (0, sx.jsx)(ix.v, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== OO.current && (OO.current = !0, null !== qH.isFavourite)) {
                              const xx = (0, KH.t)(rH.gameNameWithVariation);
                              let Hx;
                              qH.isFavourite ? (Hx = -1, Gx.b.unfavouriteGame(Ux, xx).catch((xx => {
                                console.error("Failed to get unfavourite game", xx)
                              })).finally((() => {
                                OO.current = !1
                              }))) : (Hx = 1, Gx.b.favouriteGame(Ux, xx).catch((xx => {
                                console.error("Failed to get favourite game", xx)
                              })).finally((() => {
                                OO.current = !1
                              }))), UH((xx => ({
                                ...xx,
                                isFavourite: !xx.isFavourite
                              }))), UH((xx => ({
                                ...xx,
                                favourites: xx.favourites + Hx
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (dx = qH.isFavourite) && void 0 !== dx && dx,
                        disabled: null === qH.isFavourite,
                        className: Ix()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === qH.isFavourite
                        })
                      }, null === qH.isFavourite ? "pending" : "known"), uH && !tO && Bx.featureFlags.useSocialFeatures && !SO && (0, sx.jsx)(WH.b, {
                        targetType: "customGame",
                        targetId: (0, KH.t)(rH.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (Ux.playerHasRank("developer") || Ux.playerHasRank("admin") && SO) && (0, sx.jsxs)(ix.l, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Zx((0, JH.r)((0, cH.g)(rH.gameNameWithVariation, !0)))
                        },
                        children: [(0, sx.jsx)(wx.e, {
                          name: "star-christmas"
                        }), " ", px("studio:viewInStudio")]
                      }), uH && Ux.playerHasRank("developer") && (0, sx.jsxs)(ix.g, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, XH.c)({
                            schematicId: (0, KH.t)(rH.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, sx.jsx)(wx.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), uH && Ux.playerHasRank("developer") && (0, sx.jsxs)(ix.g, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          HH.NotificationProvider.showCustomPopup({
                            body: () => (0, sx.jsx)(NH, {
                              schematicId: (0, KH.t)(rH.gameNameWithVariation),
                              gameName: qH.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, sx.jsx)(wx.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (bx = qH.countdownInformation) || void 0 === bx ? void 0 : bx.type) && (0, sx.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, sx.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, sx.jsx)(Yx.e, {
                            toTime: qH.countdownInformation.countdownToTime
                          })]
                        }), (0, sx.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: qH.countdownInformation.previewText
                        })]
                      })]
                    }, tO ? "pending" : "shown"), (0, sx.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, sx.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, sx.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [qH.title, " ", qH.variationTitle && (null === (Mx = oH.e[rH.gameNameWithVariation]) || void 0 === Mx ? void 0 : Mx.variationThumbnailUseBigRatio) && (0, sx.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: qH.variationTitle
                          })]
                        })
                      }), qH.listedVariations && qH.listedVariations.length > 1 && (0, sx.jsx)("div", {
                        className: Ix()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (mx = oH.e[rH.gameNameWithVariation]) || void 0 === mx ? void 0 : mx.variationThumbnailUseBigRatio
                        }),
                        children: qH.listedVariations.map((xx => {
                          var Hx, Ox;
                          return (0, sx.jsxs)(RH, {
                            variation: xx,
                            isSelected: rH.gameNameWithVariation === xx,
                            children: [null !== Rx && (0, sx.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, sx.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, sx.jsx)(wx.e, {
                                  name: "user"
                                }), " ", (0, iH.N)(null !== (Hx = Rx[xx]) && void 0 !== Hx ? Hx : 0)]
                              })
                            }), (0, sx.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: px(null !== (Ox = oH.e[xx].variationTitle) && void 0 !== Ox ? Ox : oH.e[xx].title)
                            }), (0, sx.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, Dx.filterBadges)(oH.e[xx].badges).map((xx => (0, sx.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + xx.type,
                                children: (0, sx.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, sx.jsx)(ux.d, {
                                    badge: xx
                                  })
                                })
                              }, xx.type)))
                            })]
                          }, xx)
                        }))
                      })]
                    }), qH.description && (0, sx.jsx)("p", {
                      className: "GameInformationDescription",
                      children: qH.description
                    })]
                  }), (0, sx.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, sx.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!JO && (0, sx.jsx)(ox.e, {
                        tooltipInner: (0, sx.jsx)("div", {
                          children: px("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, sx.jsx)(ix.l, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            jO(cO)
                          },
                          children: (0, sx.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, sx.jsx)(wx.e, {
                              name: "play"
                            }), " ", px("homePage:rejoinLobbyNumber", {
                              number: cO
                            })]
                          })
                        })
                      }), JO && XO]
                    }), (0, sx.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!JO && XO, (0, sx.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, sx.jsx)(wx.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, sx.jsx)(jx.b, {
                          className: "JoinLobbyInput",
                          placeholderText: px("homePage:lobbyName"),
                          maxLength: iH.L,
                          domRef: TH,
                          onValueChange: xx => {
                            xx = (0, iH.nb)(xx), jH(xx)
                          },
                          onEnter: () => {
                            jO(iO.target)
                          }
                        }), (0, sx.jsx)(ix.g, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            jO(iO.target)
                          },
                          children: (0, sx.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, sx.jsx)("span", {
                              children: iO.label
                            }), null !== iO.reserveLabel && (0, sx.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: iO.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, sx.jsxs)("section", {
                      className: Ix()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !hO
                      }),
                      children: [(0, sx.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, sx.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, sx.jsx)(wx.e, {
                            name: "clock-rotate-left"
                          }), hO && (0, sx.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: px("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, sx.jsx)(YH.d, {
                        lobbyGroups: [wH, BH],
                        onLobbyClick: xx => {
                          jO(xx)
                        },
                        keyPrefix: rH.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== DO && (0, sx.jsx)(ex, {
                eventName: DO
              })]
            }), TO && (0, sx.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, sx.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, sx.jsxs)("div", {
                  className: Ix()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === qH.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === qH.showWorldsInsteadOfCustomLobbies && (0, sx.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, sx.jsx)(wx.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, sx.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, sx.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), px("game:worlds")]
                    })]
                  }), !1 === qH.showWorldsInsteadOfCustomLobbies && (0, sx.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, sx.jsx)(wx.e, {
                      name: "joystick"
                    }), (0, sx.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, sx.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), px("homePage:customLobbies")]
                    })]
                  }), (0, sx.jsx)(ix.R, {
                    onClick: () => {
                      HO("explore")
                    },
                    active: "explore" === xO,
                    children: px("general:explore")
                  }), (0, sx.jsx)(ix.R, {
                    onClick: () => {
                      HO("favourite")
                    },
                    active: "favourite" === xO,
                    children: px("homePage:favouriteLobbies")
                  }), (0, sx.jsx)(ix.R, {
                    onClick: () => {
                      HO("owned")
                    },
                    active: "owned" === xO,
                    children: px("homePage:ownedLobbies")
                  })]
                }), (0, sx.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, sx.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, sx.jsx)(fH.d, {
                      label: "Create",
                      onClick: () => {
                        HH.NotificationProvider.showCustomPopup({
                          body: xx => (0, sx.jsx)(OH.CreateCustomLobby, {
                            gameNameWithVariation: rH.gameNameWithVariation,
                            close: xx
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === ZH && (0, sx.jsx)(fH.j, {}), !1 === ZH && (0, sx.jsx)(zH, {
                      customLobbies: CH,
                      favouriteLobbies: yH,
                      toggleLikeLobby: NO,
                      showReport: Bx.featureFlags.useSocialFeatures && "owned" !== xO
                    })]
                  }), aO]
                })]
              })
            })]
          }), !TO && aO]
        })
      })
    }

    function RH(xx) {
      let {
        variation: Hx,
        isSelected: Ox,
        children: rx
      } = xx;
      const tx = oH.e[Hx],
        Dx = (0, hx.m)(Hx, (0, hx.q)(tx)),
        ox = (0, Kx.e)(Dx),
        ix = (0, cx.e)([(0, hx.i)(Hx, (0, hx.e)(tx))]);
      return (0, sx.jsxs)(yx.LinkPreserveSearch, {
        to: (0, Ex.t)(Hx),
        replace: !0,
        className: Ix()("GameInformationVariation", Jx.h, {
          SelectedGameInformationVariation: Ox
        }),
        onClick: xx => {
          if (!(0, xH.b)(xx)) return;
          const Ox = (0, fx.k)(Hx);
          Sx.g.setItem(Ox, Hx)
        },
        onMouseEnter: ix.start,
        onMouseLeave: ix.cancel,
        onFocus: ix.start,
        onBlur: ix.cancel,
        style: (0, Jx.g)(ox),
        children: [(0, sx.jsx)(Jx.c, {
          image: ox
        }), rx]
      })
    }
  },
  7812: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => fx
    });
    var rx = Ox(64),
      Kx = Ox(1778),
      hx = Ox(1824),
      cx = Ox(5068),
      Jx = Ox(1289),
      tx = Ox(1636),
      Sx = Ox(1672),
      Dx = Ox(1641),
      ox = Ox(1271),
      ix = Ox.n(ox),
      Xx = Ox(7809),
      Ix = Ox(1484);

    function jx(xx) {
      let {
        info: Hx,
        className: Ox
      } = xx;
      const {
        statusText: rx,
        rowText: Kx
      } = (0, Xx.f)();
      return (0, Ix.jsxs)("div", {
        className: ix()("GameApprovalInfoDetails", Ox),
        children: [(0, Ix.jsxs)("div", {
          className: ix()("GameApprovalInfoSummary", Hx.overallPassed ? "Passed" : "Failed"),
          children: [(0, Ix.jsx)(Dx.e, {
            name: Hx.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Ix.jsx)("span", {
            children: rx(Hx.status)
          })]
        }), Hx.rows.length > 0 && (0, Ix.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: Hx.rows.map((xx => {
            const {
              label: Hx,
              value: Ox
            } = Kx(xx);
            return (0, Ix.jsxs)("div", {
              className: ix()("GameApprovalInfoRow", xx.passed ? "Passed" : "Failed"),
              children: [(0, Ix.jsx)(Dx.e, {
                name: xx.passed ? "check" : "xmark"
              }), (0, Ix.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Ix.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: Hx
                }), null !== Ox && (0, Ix.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: Ox
                })]
              })]
            }, xx.kind)
          }))
        })]
      })
    }
    var Nx = Ox(1360),
      Ax = Ox(1662);

    function fx(xx) {
      Ax.NotificationProvider.showCustomPopup({
        body: () => (0, Ix.jsx)(Tx, {
          ...xx
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function Tx(xx) {
      let {
        schematicId: Hx,
        canOverride: Ox,
        onApprovalChanged: ox
      } = xx;
      const {
        t: ix
      } = (0, Nx.D)(), {
        userContext: Xx
      } = (0, Jx.b)(), Ax = (0, cx.d)(), [fx, Tx] = (0, rx.useState)(null), [ax, Px] = (0, rx.useState)(null), [zx, Wx] = (0, rx.useState)(!1), Yx = (0, rx.useCallback)((() => {
        Px(null), hx.b.getGameApprovalInfo(Xx, Hx).then((xx => {
          Ax.current && Tx(xx)
        })).catch((xx => {
          console.error("Failed to get game approval info", xx), Ax.current && Px(ix("studio:approvalLoadFailed"))
        }))
      }), [Xx, Hx, Ax, ix]);
      (0, rx.useEffect)((() => {
        Yx()
      }), [Yx]);
      const Fx = xx => {
        zx || (Wx(!0), hx.b.setGameApproval(Xx, Hx, xx).then((() => {
          null === ox || void 0 === ox || ox(), Ax.current && Yx()
        })).catch((xx => {
          console.error("Failed to set game approval", xx)
        })).finally((() => {
          Ax.current && Wx(!1)
        })))
      };
      return (0, Ix.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Ix.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: ix("studio:approvalTitle")
        }), !fx && !ax && (0, Ix.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Ix.jsx)(tx.c, {})
        }), ax && (0, Ix.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: ax
        }), fx && (0, Ix.jsxs)(Ix.Fragment, {
          children: [(0, Ix.jsx)(jx, {
            info: fx
          }), Ox && (0, Ix.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== fx.manualOverride && (0, Ix.jsx)(Sx.e, {
              tooltipInner: (0, Ix.jsx)("div", {
                children: ix("studio:approvalApproveTooltip")
              }),
              children: (0, Ix.jsxs)(Kx.l, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Fx(!0)
                },
                disabled: zx,
                children: [(0, Ix.jsx)(Dx.e, {
                  name: "check"
                }), " ", ix("studio:approvalApprove")]
              })
            }), !1 !== fx.manualOverride && (0, Ix.jsx)(Sx.e, {
              tooltipInner: (0, Ix.jsx)("div", {
                children: ix("studio:approvalDenyTooltip")
              }),
              children: (0, Ix.jsxs)(Kx.M, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Fx(!1)
                },
                disabled: zx,
                children: [(0, Ix.jsx)(Dx.e, {
                  name: "xmark"
                }), " ", ix("studio:approvalDeny")]
              })
            }), null !== fx.manualOverride && (0, Ix.jsx)(Sx.e, {
              tooltipInner: (0, Ix.jsx)("div", {
                children: ix("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Ix.jsxs)(Kx.g, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Fx(null)
                },
                disabled: zx,
                children: [(0, Ix.jsx)(Dx.e, {
                  name: "arrows-rotate"
                }), " ", ix("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  7809: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx,
      f: () => cx
    });
    var rx = Ox(409),
      Kx = Ox(1360);
    const hx = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function cx() {
      const {
        t: xx,
        selectedLanguage: Hx
      } = (0, Kx.D)();
      return {
        statusText: Hx => xx(hx[Hx]),
        rowText: Ox => {
          const hx = (xx, Ox) => (0, rx.ab)((0, Kx.p)(Hx.code, xx), 0, Ox),
            cx = (Hx, Ox) => null === Ox ? Hx : xx("studio:approvalWithMinDays", {
              value: Hx,
              days: Ox
            });
          switch (Ox.kind) {
            case "ownerAccountAge": {
              const Hx = Ox.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: xx("studio:approvalAccountAgeLabel"),
                value: cx(xx(Hx, {
                  age: hx(Hx, Ox.accountAgeMs)
                }), Ox.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: xx("studio:approvalSinceUnbannedLabel"), value: cx(hx("studio:approvalSinceUnbannedLabel", Ox.sinceMs), Ox.minDays)
              };
            case "reportHold": {
              const {
                detail: Hx
              } = Ox;
              if (null === Hx) return {
                label: xx("studio:approvalUnderInvestigation"),
                value: null
              };
              const rx = Hx.weightedReporters.toFixed(1),
                Kx = Hx.threshold.toFixed(1),
                cx = xx("studio:approvalReportHoldLabel", {
                  hours: Hx.windowHours
                });
              if (null === Hx.heldUntil) return {
                label: cx,
                value: xx("studio:approvalReportHoldValue", {
                  weightedReporters: rx,
                  threshold: Kx
                })
              };
              const Jx = "studio:approvalReportHoldValueHeld";
              return {
                label: cx,
                value: xx(Jx, {
                  weightedReporters: rx,
                  threshold: Kx,
                  time: hx(Jx, Hx.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Jx(xx) {
      return null === xx.manualOverride && xx.rows.some((xx => "reportHold" === xx.kind && !xx.passed))
    }
  },
  36049: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx
    });
    var rx = Ox(64),
      Kx = Ox(4972);

    function hx() {
      const [xx, Hx] = (0, rx.useState)(!1);
      return (0, rx.useLayoutEffect)((() => {
        let xx = !0;
        return (0, Kx.e)().then((() => {
          xx && Hx(!0)
        })), () => {
          xx = !1
        }
      }), []), xx
    }
  },
  10435: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Nx,
      f: () => Ax
    });
    var rx = Ox(170),
      Kx = Ox(212),
      hx = Ox(1235),
      cx = Ox(1243),
      Jx = Ox(1399),
      tx = Ox(2318),
      Sx = Ox(3528),
      Dx = Ox(1824),
      ox = Ox(1662),
      ix = Ox(1294),
      Xx = Ox(10444),
      Ix = Ox(1844),
      jx = Ox(1872);

    function Nx(xx, Hx) {
      const Ox = !0 === Hx.debugResult.gameRefused,
        hx = Ox || Hx.code === rx.k.REQUEST_TO_MATCHMAKING ? (0, Xx.j)(Hx.message) : null;
      if (null !== hx) return Px(xx, xx((0, Xx.p)(hx)), xx(Xx.m[hx])), !0;
      if (Ox) return async function(xx) {
        const {
          gameNameWithVariation: Hx,
          lobbyName: Ox,
          shownLobbyName: rx
        } = tx.gameBridge.latest("connectedGame"), Kx = "classic" === Hx && (0, Jx.C)(Ox) ? rx : await (0, Sx.f)(xx, Hx, Ox);
        return "" !== Kx ? xx("general:cantJoinGame", {
          game: Kx
        }) : xx("general:cantJoinThisGame")
      }(xx).then((Ox => {
        Px(xx, Ox, Hx.message)
      })), !0;
      const {
        joinFailure: cx
      } = Hx.debugResult, Dx = "refused" === (null === cx || void 0 === cx ? void 0 : cx.at) ? cx.code : null;
      return Dx === Kx.e.schematicNotPublished.code ? (async function(xx, Hx) {
        const Ox = fx(),
          rx = await ax(Ox);
        if (null === rx || rx.gamePublished) return void Px(xx, xx("general:cantJoinThisGame"), Hx);
        await Tx(xx, "rocket-launch", xx("studio:gameNotPublishedTitle", {
          game: rx.name
        }), xx("studio:publishInStudio"), Ox)
      }(xx, Hx.message), !0) : (Dx === Kx.e.schematicBanned.code || Dx === Kx.e.customGameTakenDown.code) && (ax(fx()).then((Hx => {
        Ax(xx, Hx)
      })), !0)
    }

    function Ax(xx, Hx) {
      !0 !== (null === Hx || void 0 === Hx ? void 0 : Hx.takenDown) ? Px(xx, xx("general:cantJoinThisGame"), Kx.e.customGameTakenDown.text) : Tx(xx, "lock", xx("studio:gameTakenDownTitle", {
        game: Hx.name
      }), xx("studio:viewInStudio"), Hx.schematicId)
    }

    function fx() {
      return (0, hx.t)(tx.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Tx(xx, Hx, Ox, rx, Kx) {
      !0 === await ox.NotificationProvider.showPromptPopup({
        icon: Hx,
        title: Ox,
        confirmText: rx,
        cancelText: xx("general:cancel")
      }).getResult() && (0, Ix.navigatePreserveSearch)((0, jx.r)((0, cx.d)(Kx), "manage"))
    }
    async function ax(xx) {
      try {
        return await Dx.b.getGame(await ix.userContextManager.getCurrentUserContext(), xx, !0)
      } catch (Hx) {
        return (0, Dx.e)(Hx) || console.error(`Failed to get game ${xx}`, Hx), null
      }
    }

    function Px(xx, Hx, Ox) {
      ox.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Hx,
        subtitle: Ox,
        confirmText: xx("general:ok"),
        cancelText: ""
      })
    }
  },
  10471: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    var rx = Ox(1622),
      Kx = Ox(1399),
      hx = Ox(730);

    function cx(xx) {
      return xx = function(xx, Hx) {
        var Ox;
        const rx = new URLSearchParams(Hx),
          Kx = rx.get("lobby"),
          hx = rx.get("vm"),
          cx = null !== (Ox = Kx) && void 0 !== Ox ? Ox : xx.lobbyName,
          Jx = null !== hx && void 0 !== hx ? hx : xx.directJoinVmUrl;
        if (cx === xx.lobbyName && Jx === xx.directJoinVmUrl) return xx;
        return {
          ...xx,
          lobbyName: cx,
          directJoinVmUrl: Jx
        }
      }(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), xx = function(xx) {
        if ((0, hx.O)(xx.directJoinVmUrl)) return xx;
        const Hx = (0, Kx.X)(xx.directJoinVmUrl);
        null === Hx && (xx.directJoinVmUrl = void 0);
        return xx
      }(xx = function(xx) {
        if ((0, hx.O)(xx.gameNameWithVariation)) return xx;
        return xx.gameNameWithVariation = (0, rx.o)(xx.gameNameWithVariation), xx
      }(xx))
    }
  },
  10444: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      i: () => cx,
      j: () => Jx,
      m: () => Sx,
      p: () => tx
    });
    var rx = Ox(212),
      Kx = Ox(5712);

    function hx(xx) {
      return cx(xx) === rx.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function cx(xx) {
      return "object" === typeof xx && null !== xx ? xx.code : void 0
    }

    function Jx(xx) {
      var Hx;
      return null !== (Hx = Object.keys(Kx.d).find((Hx => Kx.d[Hx] === xx))) && void 0 !== Hx ? Hx : null
    }

    function tx(xx) {
      return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Sx = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38714: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      h: () => rx
    });
    const rx = "skyblockSkills",
      Kx = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);