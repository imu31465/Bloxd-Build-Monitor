export const id = 149;
export const ids = [149];
export const modules = {
  40059: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => vw
    });
    var us = Gs(405),
      ns = Gs(4630),
      cs = Gs(4592),
      Es = Gs(4650),
      Ks = Gs(5881),
      bs = Gs(1389),
      os = Gs(41),
      Zs = Gs(2090),
      Us = Gs(1629),
      Ps = Gs(1733),
      xs = Gs(1294),
      qs = Gs.n(xs),
      ks = Gs(2034),
      Qs = Gs(67),
      Ms = Gs(81),
      ls = Gs(2725),
      Cs = Gs(119),
      ms = Gs(1914),
      gs = Gs(1311),
      rs = Gs(5738),
      Ds = Gs(6376),
      ys = Gs(4216),
      Fs = Gs(2277),
      zs = Gs(5862),
      Os = Gs(2107),
      Is = Gs(1798),
      es = Gs(4495),
      Bs = Gs(3681),
      Hs = Gs(1749),
      Ts = Gs(4439),
      hs = Gs(4546),
      Ss = Gs(1481);
    const ts = 15e3,
      Rs = 2500;

    function Ws(ss) {
      var ws;
      let {
        eventName: Gs,
        children: us
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), cs = Os.f[Gs], [Es, Ks] = (0, Qs.useState)((() => Date.now() >= cs.endsAt.getTime())), [os, Zs] = (0, Qs.useState)("overall"), Us = function(ss, ws) {
        const {
          userContext: Gs,
          isUserContextUpdating: us
        } = (0, gs.d)(), ns = `${ss}:${ws}`, [cs, Es] = (0, Qs.useState)({
          requestKey: ns,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Qs.useEffect)((() => {
          if (us) return;
          let cs, Ks = !1;
          const bs = async () => {
            if ("visible" === document.visibilityState) try {
              const us = await Is.e.getGameEventLeaderboard(Gs, {
                event: ss,
                scope: ws
              });
              Ks || Es({
                requestKey: ns,
                leaderboard: {
                  status: "loaded",
                  leaderboard: us
                }
              })
            } catch {
              Ks || Es((ss => ss.requestKey === ns && "loaded" === ss.leaderboard.status ? ss : {
                requestKey: ns,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Ks || (cs = setTimeout(bs, ts))
          };
          return bs(), () => {
            Ks = !0, clearTimeout(cs)
          }
        }), [ss, ws, ns, Gs, us]), cs.requestKey === ns ? cs.leaderboard : {
          status: "loading"
        }
      }(Gs, os), Ps = function(ss) {
        const ws = (0, Qs.useRef)(null),
          Gs = (0, Qs.useRef)(0),
          us = (0, Qs.useRef)(),
          [ns, cs] = (0, Qs.useState)({});
        return (0, Qs.useEffect)((() => {
          const ns = null === ss || void 0 === ss ? void 0 : ss.entries;
          if (!ns) return;
          const Es = new Map(ns.map((ss => [ss.player.name, ss.value]))),
            Ks = ws.current;
          if (ws.current = Es, null === Ks) return;
          const bs = {};
          for (const [ss, ws] of Es) {
            const us = Ks.get(ss);
            void 0 !== us && ws > us && (bs[ss] = {
              amount: ws - us,
              key: Gs.current++
            })
          }
          0 !== Object.keys(bs).length && (cs(bs), clearTimeout(us.current), us.current = setTimeout((() => {
            cs({})
          }), Rs))
        }), [ss]), (0, Qs.useEffect)((() => () => {
          clearTimeout(us.current)
        }), []), ns
      }("loaded" === Us.status ? Us.leaderboard : null), xs = function(ss) {
        const [ws, Gs] = (0, Qs.useState)(null), us = "loaded" === ss.status ? ss.leaderboard.goalProgress : void 0;
        return (0, Qs.useEffect)((() => {
          us && Gs(us)
        }), [us]), ws
      }(Us), ks = Bs.g[`profileEffect_${cs.prizePack}`], Ms = ks ? null : (0, es.d)(cs.prizePack);
      if (Es) return null;
      const ls = "loaded" === Us.status ? Us.leaderboard : null,
        Cs = null !== (ws = null === ls || void 0 === ls ? void 0 : ls.entries) && void 0 !== ws ? ws : null,
        ms = null !== ls && void 0 !== ls && ls.own && null !== Cs && !Cs.some((ss => ss.isOwn)) ? ls.own : null;
      return (0, Ss.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, Ss.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, Ss.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Ss.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Ss.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Ss.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), ns("gameEvents:live")]
              }), (0, Ss.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [ns("gameEvents:endsIn"), (0, Ss.jsx)(ys.c, {
                  toTime: cs.endsAt,
                  onReachEndOfCountdown: () => {
                    Ks(!0)
                  }
                })]
              })]
            }), (0, Ss.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: ns(cs.titleKey)
            }), (0, Ss.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Ss.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(ks || Ms) && (0, Ss.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [ks && (0, Ss.jsx)(ks, {}), Ms && (0, Ss.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: Ms,
                    alt: ""
                  })]
                }), (0, Ss.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Ss.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: ns("gameEvents:prize")
                  }), (0, Ss.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: ns(cs.prizeNameKey)
                  })]
                })]
              }), (0, Ss.jsx)(Vs, {
                event: cs,
                progress: xs
              })]
            })]
          }), (0, Ss.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Ss.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Ss.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: ns(cs.leaderboard.titleKey)
              }), (0, Ss.jsx)(hs.e, {
                ariaLabel: ns("gameEvents:leaderboardScope"),
                options: Os.d.map((ss => ({
                  value: ss,
                  label: ns(`gameEvents:${ss}Scope`)
                }))),
                value: os,
                onChange: Zs
              })]
            }), "loading" === Us.status && (0, Ss.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Ss.jsx)(Hs.d, {})
            }), ("unavailable" === Us.status || "loaded" === Us.status && null === Cs) && (0, Ss.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: ns("gameEvents:leaderboardUnavailable")
            }), null !== Cs && 0 === Cs.length && (0, Ss.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: ns("friends" === os ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Cs && Cs.length > 0 && (0, Ss.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Cs.map((ss => {
                const ws = Ps[ss.player.name];
                return (0, Ss.jsxs)("li", {
                  className: qs()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ss.isOwn,
                    GameEventPanelRowTop: ss.rank <= 3
                  }),
                  children: [(0, Ss.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ss.rank]
                  }), (0, Ss.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Ss.jsx)(Ts.f, {
                      playerSocialPreview: {
                        ...ss.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== ws && (0, Ss.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", ws.amount.toLocaleString()]
                  }, ws.key), (0, Ss.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ss.value.toLocaleString()
                  })]
                }, ss.player.name)
              }))
            }), ms && (0, Ss.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Ss.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", ms.rank.toLocaleString()]
              }), (0, Ss.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: ns("gameEvents:yourPlace")
              }), (0, Ss.jsx)("span", {
                className: "GameEventPanelScore",
                children: ms.value.toLocaleString()
              })]
            })]
          }), us]
        })
      })
    }

    function Vs(ss) {
      let {
        event: ws,
        progress: Gs
      } = ss;
      const {
        t: us
      } = (0, bs.B)(), ns = null !== Gs && ws.prizeGoals.some(((ss, ws) => Gs[ws] >= ss.target));
      let cs = 1 === ws.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return ns && (cs = "gameEvents:prizeEarned"), (0, Ss.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Ss.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: us(cs)
        }), (0, Ss.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: ws.prizeGoals.map(((ss, ws) => {
            const ns = null === Gs ? null : Math.min(Gs[ws], ss.target);
            return (0, Ss.jsxs)(Qs.Fragment, {
              children: [ws > 0 && (0, Ss.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: us("gameEvents:goalsOr")
              }), (0, Ss.jsxs)("div", {
                className: qs()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: ns === ss.target
                }),
                children: [(0, Ss.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: us(ss.labelKey)
                }), (0, Ss.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Ss.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== ns && void 0 !== ns ? ns : 0) / ss.target * 100 + "%"
                    }
                  }), null !== ns && (0, Ss.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [ns.toLocaleString(), " / ", ss.target.toLocaleString()]
                  })]
                })]
              })]
            }, ss.board)
          }))
        })]
      })
    }
    var Ls = Gs(1842),
      ps = Gs(1895),
      vs = Gs(1286),
      Ys = Gs(1204),
      as = Gs(5850);

    function fs(ss) {
      let {
        gameNameWithVariation: ws
      } = ss;
      const Gs = (0, Ls.y)(ws),
        [us, ns] = (0, Qs.useState)(null);
      if ((0, Qs.useEffect)((() => {
          if (!Gs) return;
          let ss = !0;
          return (0, ps.e)(Gs).then((ws => {
            ss && ns(ws)
          })).catch((ss => {
            console.error(`Failed to load the page copy for ${Gs.name}`, ss)
          })), () => {
            ss = !1
          }
        }), [Gs]), !Gs || !us || us.name !== Gs.name) return null;
      const cs = (0, ps.d)(us),
        Es = new Set((0, vs.b)((0, Ys.n)()).map((ss => (0, Ls.u)(ss)))),
        Ks = us.similarGames.filter((ss => Es.has((0, Ls.u)(ss))));
      return (0, Ss.jsx)("div", {
        className: "GamePageContent",
        children: (0, Ss.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Ss.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Ss.jsx)("h2", {
              children: cs.whatIs
            }), us.whatIs.map((ss => (0, Ss.jsx)("p", {
              children: ss
            }, ss)))]
          }), (0, Ss.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Ss.jsx)("h2", {
              children: cs.howToPlay
            }), us.howToPlay.map((ss => (0, Ss.jsx)("p", {
              children: ss
            }, ss)))]
          }), (0, Ss.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Ss.jsx)("h2", {
              children: cs.features
            }), (0, Ss.jsx)("ul", {
              children: us.features.map((ss => (0, Ss.jsx)("li", {
                children: ss
              }, ss)))
            })]
          }), (0, Ss.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Ss.jsx)("h2", {
              children: cs.tips
            }), (0, Ss.jsx)("ul", {
              children: us.tips.map((ss => (0, Ss.jsx)("li", {
                children: ss
              }, ss)))
            })]
          }), (0, Ss.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Ss.jsx)("h2", {
              children: cs.faq
            }), us.faq.map((ss => {
              let {
                question: ws,
                answer: Gs
              } = ss;
              return (0, Ss.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Ss.jsx)("h3", {
                  children: ws
                }), (0, Ss.jsx)("p", {
                  children: Gs
                })]
              }, ws)
            }))]
          }), Ks.length > 0 && (0, Ss.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Ss.jsx)("h2", {
              children: cs.similarGames
            }), (0, Ss.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Ks.map((ss => (0, Ss.jsx)("li", {
                children: (0, Ss.jsx)(as.h, {
                  source: {
                    type: "game",
                    gameNameWithVariation: ss
                  },
                  entrySource: "other",
                  gameWidth: "100%",
                  useLongRatio: !0
                })
              }, ss)))
            })]
          })]
        })
      })
    }
    var Ns = Gs(1656),
      Xs = Gs(100),
      As = Gs(1315),
      ds = Gs(37412),
      is = Gs(1978),
      sw = Gs(1826),
      ww = Gs(1817),
      Gw = Gs(1910),
      uw = Gs(1760),
      nw = Gs(1618),
      Ew = Gs(2699),
      Jw = Gs(734),
      Kw = Gs(716),
      jw = Gs(418),
      bw = Gs(1277),
      ow = Gs(1840),
      Zw = Gs(4255),
      Uw = Gs(22),
      Pw = Gs(4115),
      xw = Gs(123),
      qw = Gs(4096),
      kw = Gs(394),
      Qw = Gs(8740),
      Mw = Gs(2643);

    function lw(ss) {
      let {
        preview: ws,
        isBroken: Gs
      } = ss;
      const us = null === ws ? null : (0, cs.f)(ws, "small"),
        Es = (0, ns.h)(null !== us && void 0 !== us ? us : cs.t);
      return null === ws ? (0, Ss.jsx)("div", {
        className: qs()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: Gs
        }),
        children: (0, Ss.jsx)(Ns.e, {
          name: Gs ? "triangle-exclamation" : "star"
        })
      }) : (0, Ss.jsx)("div", {
        className: qs()("FeaturedGamesPopupSlotThumbnail", Ks.g),
        style: (0, Ks.e)(Es),
        role: "img",
        "aria-label": ws.name,
        children: (0, Ss.jsx)(Ks.d, {
          image: Es
        })
      })
    }

    function Cw(ss) {
      let {
        schematicId: ws,
        gameName: Gs
      } = ss;
      const {
        userContext: ns
      } = (0, gs.d)(), cs = (0, Mw.e)(), [Es, Ks] = (0, Qs.useState)(null), [bs, os] = (0, Qs.useState)(null), [Zs, Us] = (0, Qs.useState)(!1), xs = (0, Qs.useCallback)((() => {
        os(null), Is.e.getFeaturedGames(ns).then((ss => {
          cs.current && Ks(ss.slots)
        })).catch((ss => {
          console.error("Failed to get featured games", ss), cs.current && os("Failed to load featured games")
        }))
      }), [ns, cs]);
      (0, Qs.useEffect)((() => {
        xs()
      }), [xs]);
      const qs = (ss, ws) => {
        Zs || (Us(!0), Is.e.setFeaturedGame(ns, ss, ws).then((() => {
          cs.current && xs()
        })).catch((ss => {
          console.error("Failed to set featured game", ss), cs.current && os("Failed to update the featured slot")
        })).finally((() => {
          cs.current && Us(!1)
        })))
      };
      return (0, Ss.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Ss.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !Es && !bs && (0, Ss.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Ss.jsx)(Hs.d, {})
        }), bs && (0, Ss.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: bs
        }), Es && (0, Ss.jsxs)(Ss.Fragment, {
          children: [(0, Ss.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Es.map((ss => {
              const Gs = ss.schematicId === ws,
                ns = null === ss.schematicId,
                {
                  categoryGroup: cs
                } = us.U[ss.slotId];
              return (0, Ss.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Ss.jsx)(lw, {
                  preview: ss.preview,
                  isBroken: !ns
                }), (0, Ss.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Ss.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, us.nb)(cs), " \xb7 position", " ", (0, us.W)(ss.slotId, us.Lb) + 1, " of", " ", (0, us.Jb)(cs, us.Lb)]
                  }), ns && (0, Ss.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !ns && null !== ss.preview && (0, Ss.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: ss.preview.name
                  }), !ns && null === ss.preview && (0, Ss.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Ss.jsx)(Ns.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Ss.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [ns && (0, Ss.jsxs)(Ps.s, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      qs(ss.slotId, ws)
                    },
                    disabled: Zs,
                    children: [(0, Ss.jsx)(Ns.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !ns && !Gs && (0, Ss.jsxs)(Ps.cb, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      qs(ss.slotId, ws)
                    },
                    disabled: Zs,
                    children: [(0, Ss.jsx)(Ns.e, {
                      name: "star"
                    }), " Replace"]
                  }), !ns && (0, Ss.jsxs)(Ps.X, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      qs(ss.slotId, null)
                    },
                    disabled: Zs,
                    children: [(0, Ss.jsx)(Ns.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, ss.slotId)
            }))
          }), (0, Ss.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var mw = Gs(6600),
      gw = Gs(6420),
      rw = Gs(5767);
    const Dw = 8,
      yw = 12;

    function Fw(ss) {
      let {
        customLobbies: ws,
        favouriteLobbies: Gs,
        toggleLikeLobby: us,
        showReport: ns
      } = ss;
      const [cs, Es] = (0, Qs.useState)(Dw);
      return (0, Qs.useEffect)((() => {
        if (cs >= ws.length) return;
        let ss = !0;
        return (0, rw.c)().then((() => {
          ss && Es(cs + yw)
        })), () => {
          ss = !1
        }
      }), [cs, ws.length]), (0, Ss.jsx)(Ss.Fragment, {
        children: ws.slice(0, cs).map((ss => (0, Ss.jsx)(gw.g, {
          customLobby: ss,
          favouriteLobbies: Gs,
          toggleLikeLobby: us,
          showReport: ns
        }, ss.name)))
      })
    }
    var zw = Gs(6425),
      Ow = Gs(6436),
      Iw = Gs(6398),
      ew = Gs(5918),
      Bw = Gs(6544),
      Hw = Gs(2718),
      Tw = Gs(1941);
    var hw = Gs(11520);
    var Sw = Gs(370);
    const tw = {
      skyblock: [Gs(40066).c]
    };
    var Rw = Gs(701);
    const Ww = {
      listedVariations: null,
      backgroundImage: cs.t,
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

    function Vw(ss, ws) {
      const Gs = xw.h[ss.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, cs.f)(ss, "large"),
        badges: [],
        category: ss.gameCategory,
        title: void 0 !== (null === Gs || void 0 === Gs ? void 0 : Gs.title) ? ws(Gs.title) : ss.name,
        variationTitle: null,
        description: void 0 !== (null === Gs || void 0 === Gs ? void 0 : Gs.description) ? ws(Gs.description) : ss.description,
        ownerSocialPreviewWithoutLocation: "owner" in ss ? ss.owner : null,
        ccu: ss.ccu,
        favourites: ss.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in ss ? ss.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Lw(ss) {
      var ws, Gs, us;
      return null !== (ws = null !== (Gs = (0, Sw.l)() ? function(ss) {
        for (const [ws, Gs] of Object.entries(tw)) {
          const us = [ws, ...Gs.map((ss => (0, jw._b)(ws, ss)))];
          if (us.includes(ss)) return us
        }
        return null
      }(ss) : null) && void 0 !== Gs ? Gs : null === (us = xw.d[ss]) || void 0 === us ? void 0 : us.listedVariations) && void 0 !== ws ? ws : null
    }
    const pw = (0, qw.d)() ? (0, Qs.lazy)((() => Promise.all([Gs.e(287), Gs.e(350), Gs.e(286), Gs.e(297), Gs.e(262)]).then((() => Gs(55010))))) : null;

    function vw() {
      const {
        gameNameWithVariation: ss
      } = (0, sw.y)();
      if ((0, Qs.useEffect)(ew.m, []), ss && (0, Jw.r)(ss)) return (0, Ss.jsx)(Yw, {
        urlId: ss
      }, ss);
      const ws = ss && (0, Kw.l)(ss) ? ss : "firstParty";
      return (0, Ss.jsx)(fw, {}, ws)
    }

    function Yw(ss) {
      let {
        urlId: ws
      } = ss;
      const {
        t: Gs
      } = (0, bs.B)(), {
        userContext: us,
        isUserContextUpdating: ns
      } = (0, gs.d)(), cs = (0, Qs.useMemo)((() => (0, is.j)(ws)), [ws]);
      (0, Qs.useMemo)((() => {
        if (null === cs) return;
        const ss = As.userContextManager.peekCurrentUserContext();
        (null !== ss ? Is.e.getGame(ss, cs.schematicId) : As.userContextManager.getCurrentUserContext().then((ss => Is.e.getGame(ss, cs.schematicId)))).catch((ss => {
          null === (0, Is.j)(ss) && console.error(`Failed to get the custom game ${cs.schematicId}`, ss), (0, is.f)(ws)
        }))
      }), [cs, ws]);
      const [Es, Ks] = (0, Qs.useState)(null), os = (0, ds.c)();
      (0, Qs.useEffect)((() => {
        if (null !== cs || ns) return;
        let ss = !0;
        return Is.e.getGameByUrlId(us, ws).then((us => {
          ss && (us.takenDown ? aw(Gs, us) : Ks({
            urlId: ws,
            game: us
          }))
        })).catch((us => {
          const ns = null !== (0, Is.j)(us);
          ns || console.error(`Failed to find the custom game with urlId ${ws}`, us), ss && (ns ? aw(Gs, null) : (0, ww.navigateToHomePage)())
        })), () => {
          ss = !1
        }
      }), [ws, cs, ns, us, Gs]);
      const Zs = null !== cs && void 0 !== cs ? cs : (null === Es || void 0 === Es ? void 0 : Es.urlId) === ws ? Es.game : null;
      return null === Zs ? (0, Ss.jsx)(Hs.d, {}) : os ? (0, Ss.jsx)(fw, {
        gameNameWithVariation: (0, Kw.v)(Zs.schematicId),
        knownCustomGame: Zs
      }, Zs.schematicId) : null
    }

    function aw(ss, ws) {
      (0, ww.navigateToHomePage)(), (0, hw.d)(ss, ws)
    }

    function fw(ss) {
      var ws, Gs, Es, xs, Os, es, Bs, Hs;
      let {
        gameNameWithVariation: hs,
        knownCustomGame: ts = null
      } = ss;
      const {
        t: Rs
      } = (0, bs.B)();
      (0, Pw.j)();
      const Vs = (0, Pw.o)(),
        {
          userContext: ps,
          isUserContextUpdating: vs
        } = (0, gs.d)(),
        Ys = (0, Iw.d)(),
        as = (0, ww.useNavigatePreserveSearch)(),
        As = (0, sw.y)(),
        ds = (0, Qs.useMemo)((() => hs ? {
          gameNameWithVariation: hs
        } : As), [hs, As]),
        is = (0, Zw.p)(ds),
        uw = (0, Qs.useMemo)((() => {
          const ss = function(ss) {
            var ws, Gs;
            const us = Lw(ss);
            if (!us || 0 === us.length || us.includes(ss)) return ss;
            const ns = os.f.getItem((0, ls.l)(ss));
            if (ns && us.includes(ns)) return ns;
            return null !== (ws = null === (Gs = xw.d[ss]) || void 0 === Gs ? void 0 : Gs.defaultListedVariation) && void 0 !== ws ? ws : us[0]
          }(is.gameNameWithVariation);
          return ss === is.gameNameWithVariation ? is : {
            ...is,
            gameNameWithVariation: ss
          }
        }), [is]);
      (0, Qs.useEffect)((() => {
        const ss = is.gameNameWithVariation;
        uw.gameNameWithVariation !== ss && ss !== (0, jw.ac)(ss) && as((0, Ls.v)(uw.gameNameWithVariation), {
          replace: !0
        })
      }), [uw.gameNameWithVariation, is.gameNameWithVariation, as]);
      const Jw = (0, Hw.n)({
        kind: "play",
        gameNameWithVariation: uw.gameNameWithVariation,
        lobbyName: null
      });
      var qw;
      qw = is.gameNameWithVariation, (0, Qs.useEffect)((() => (Tw.e.setViewingGame(qw), () => {
        Tw.e.setViewingGame(null)
      })), [qw]);
      const [Mw, lw] = (0, Qs.useState)(""), rw = Qs.useRef(null), [Dw, yw] = (0, Qs.useState)(), ew = (0, Kw.l)(uw.gameNameWithVariation), hw = (0, Qs.useMemo)((() => ew ? null : function(ss, ws, Gs) {
        var us, ns;
        const Es = xw.d[ss];
        return (0, Rw.H)(Es) ? null : {
          listedVariations: Lw(ss),
          backgroundImage: (0, cs.l)(ss, (0, cs.d)(Es)),
          badges: (0, Zs.filterBadges)(Es.badges),
          category: Es.type,
          title: Gs(Es.title),
          variationTitle: Es.variationTitle ? Gs(Es.variationTitle) : null,
          description: Gs(Es.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== ws ? null !== (us = ws[ss]) && void 0 !== us ? us : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Es.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Es.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (ns = Es.canCreateCustomLobbies) || void 0 === ns || ns,
          countdownInformation: (0, ls.h)(ss)
        }
      }(uw.gameNameWithVariation, Vs, Rs)), [ew, uw.gameNameWithVariation, Vs, Rs]), [Sw, tw] = (0, Qs.useState)(!1), [vw, Yw] = (0, Qs.useState)(null), [fw, Xw] = (0, Qs.useState)((() => ts ? Vw(ts, Rs) : Ww)), Aw = null !== hw && void 0 !== hw ? hw : fw, [dw] = (0, Qs.useState)(Aw === Ww), iw = (0, ns.h)(Aw.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: sG,
        recentlyPlayedCustomLobbies: wG
      } = (0, Qs.useMemo)((() => function(ss, ws, Gs, us) {
        var ns;
        const cs = ss => {
            const Gs = (0, Kw.o)(ss),
              us = ws.find((ws => "custom" === ws.type ? ws.schematicId === Gs : ws.gameNameWithVariation === ss));
            return us ? [...us.recentLobbies] : []
          },
          Es = (0, Zs.getRecentGameNameWithVariationLobbiesKey)(ss),
          Ks = null !== (ns = os.f.getItem(Es)) && void 0 !== ns ? ns : [],
          bs = [...cs(ss), ...Ks],
          Us = [];
        for (const os of bs)(0, kw.C)(os) && !Us.includes(os) && Us.push(os);
        let Ps = bs;
        if (Gs) {
          const ss = cs("classic_worlds"),
            ws = bs.filter((ws => !ss.includes(ws)));
          Ps = [...ss, ...ws]
        }
        const xs = [],
          qs = !1 === us ? [] : Ps;
        for (const os of qs)(0, kw.C)(os) || xs.includes(os) || xs.push(os);
        return {
          recentlyPlayedPublicLobbies: Us,
          recentlyPlayedCustomLobbies: xs
        }
      }(uw.gameNameWithVariation, Ys, Aw.showWorldsInsteadOfCustomLobbies, Aw.canCreateCustomLobbies)), [uw.gameNameWithVariation, Ys, Aw.showWorldsInsteadOfCustomLobbies, Aw.canCreateCustomLobbies]), [GG, uG] = (0, Qs.useState)(!0), [nG, cG] = (0, Qs.useState)([]), [EG, JG] = (0, Qs.useState)(null), [KG, jG] = (0, Qs.useState)("explore"), bG = (0, Qs.useRef)(!1), oG = (0, Qs.useCallback)((ss => {
        (0, Ms.unstable_batchedUpdates)((() => {
          yw(ss), Xw((ws => ({
            ...Vw(ss, Rs),
            isFavourite: ws.isFavourite
          })))
        }))
      }), [Rs]);
      (0, Qs.useEffect)((() => {
        null === Uw.e.get("gameEntrySource") && (0, Uw.p)("gameInformationPageDirect")
      }), []);
      const ZG = (0, Qs.useRef)(null);
      (0, Qs.useEffect)((() => {
        const ss = ss => {
            ZG.current = ss.target instanceof Element ? ss.target.closest("a, button") : null
          },
          ws = ss => {
            "Tab" === ss.key && (ZG.current = null)
          };
        return document.addEventListener("pointerdown", ss, !0), document.addEventListener("keydown", ws, !0), () => {
          document.removeEventListener("pointerdown", ss, !0), document.removeEventListener("keydown", ws, !0)
        }
      }), []), (0, rs.c)("Enter", (ss => {
        const ws = ss.target instanceof Element ? ss.target : null;
        if (ss.defaultPrevented || null !== ws && void 0 !== ws && ws.closest("input, textarea, select")) return;
        const Gs = null === ws || void 0 === ws ? void 0 : ws.closest("a, button");
        Gs && Gs !== ZG.current || (ss.preventDefault(), gG())
      })), (0, Ds.d)(ww.navigateToHomePage);
      const UG = sG.length > 0 || wG.length > 0,
        PG = sG[0],
        xG = Jw.asksLeader || !Aw.useRejoinLastLobbyButton || 0 === sG.length,
        qG = ew && null === Aw.ownerSocialPreviewWithoutLocation,
        kG = ps.getPlayerName() === (null === Dw || void 0 === Dw || null === (ws = Dw.owner) || void 0 === ws ? void 0 : ws.name),
        QG = null !== (Gs = null === (Es = Aw.badges.find((ss => "event" === ss.type))) || void 0 === Es ? void 0 : Es.event) && void 0 !== Gs ? Gs : null,
        MG = xG ? Ps.q : Ps.h,
        lG = function(ss, ws, Gs, us) {
          const ns = void 0 === ws || Gs ? null : us("homePage:rejoinLobbyNumber", {
            number: ws
          });
          return ss.length > 0 ? {
            target: ss,
            label: us("general:join"),
            reserveLabel: ns
          } : {
            target: ws,
            label: null !== ns && void 0 !== ns ? ns : us("general:join"),
            reserveLabel: null
          }
        }(Mw, PG, !xG, Rs),
        CG = (0, Ss.jsx)(Us.e, {
          tooltipInner: (0, Ss.jsx)("div", {
            children: Rs("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Ss.jsx)(MG, {
            className: "GameInformationButton",
            padDefaultFocus: xG,
            showPress: !0,
            disabled: Jw.requested,
            onClick: () => {
              gG()
            },
            children: (0, Ss.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [xG && !Jw.requested && (0, Ss.jsxs)(Ss.Fragment, {
                children: [(0, Ss.jsx)(Ns.e, {
                  name: "play"
                }), " "]
              }), (0, Hw.b)(Rs, Jw, "homePage:quickPlay")]
            })
          })
        });
      (0, Qs.useEffect)((() => {
        if (!ew || vs) return;
        let ss = !0;
        const ws = (0, Kw.o)(uw.gameNameWithVariation);
        return Is.e.getGame(ps, ws).then((ws => {
          ss && (ws.takenDown ? Yw({
            ownGame: ws
          }) : oG(ws))
        })).catch((ws => {
          const Gs = null !== (0, Is.j)(ws);
          Gs || console.error("Failed to get Custom Game information", ws), ss && (Gs ? Yw({
            ownGame: null
          }) : (0, ww.navigateToHomePage)())
        })), Is.e.getFavouriteGames(ps).then((Gs => {
          ss && Xw((ss => ({
            ...ss,
            isFavourite: Gs.includes(ws)
          })))
        })).catch((ws => {
          console.error("Failed to get favourite games", ws), ss && tw(!0)
        })), () => {
          ss = !1
        }
      }), [ew, vs, uw.gameNameWithVariation, oG, ps]), (0, Qs.useEffect)((() => {
        null !== vw && aw(Rs, vw.ownGame)
      }), [vw, Rs]);
      const mG = !ew && null === hw;

      function gG(ss) {
        (0, Hw.k)(uw.gameNameWithVariation, null !== ss && void 0 !== ss ? ss : null, "game_page", void 0 !== ss) || function(ss) {
          (0, Bw.c)(), as((0, Cs.b)(uw.gameNameWithVariation, ss))
        }(ss)
      }(0, Qs.useEffect)((() => {
        mG && (0, ww.navigateToHomePage)()
      }), [mG]), (0, Qs.useEffect)((() => {
        if (!1 === Aw.canCreateCustomLobbies) return;
        let ss = !0;
        return null !== Aw.showWorldsInsteadOfCustomLobbies && !1 === vs && (uG(!0), Is.e.getFavouriteLobbies(ps).then((ss => {
          JG(ss)
        })), Is.e.getOpenCustomLobbies(ps, {
          gameNameWithVariation: Aw.showWorldsInsteadOfCustomLobbies ? "classic" : uw.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === KG,
          onlyFavouriteLobbies: "favourite" === KG
        }).then((ws => {
          ss && (0, Ms.unstable_batchedUpdates)((() => {
            cG(ws), uG(!1)
          }))
        })).catch((ws => {
          console.error("Failed to get open custom lobbies", ws), ss && uG(!1)
        }))), () => {
          ss = !1
        }
      }), [vs, uw, KG, Aw.showWorldsInsteadOfCustomLobbies, Aw.canCreateCustomLobbies, ps]);
      const rG = (0, Qs.useCallback)((async ss => {
          try {
            if (!EG) return;
            EG.includes(ss) ? (Is.e.unfavouriteLobby(ps, ss), JG(EG.filter((ws => ws !== ss)))) : (Is.e.favouriteLobby(ps, ss).catch((ss => {
              console.error("Failed to favourite lobby", ss)
            })), JG([...EG, ss]))
          } catch (ws) {
            console.error("Failed to like lobby", ws)
          }
        }), [ps, EG]),
        DG = (null === Dw || void 0 === Dw ? void 0 : Dw.schematicId) === (0, Kw.o)(is.gameNameWithVariation) ? Dw : null,
        yG = DG && (0, Ls.C)(is.gameNameWithVariation, (ss => Rs(ss)), DG);
      (0, Gw.e)(DG && (0, Ls.v)(is.gameNameWithVariation, DG));
      const FG = Xs.featureFlags.canUseCustomLobbies && !0 === Aw.canCreateCustomLobbies;
      (0, Qs.useEffect)((() => {
        FG && (0, Ew.j)()
      }), [FG]);
      const zG = (0, Ss.jsx)("div", {
        className: "GameInformationPageContentAnchor",
        children: (0, Ss.jsx)(fs, {
          gameNameWithVariation: uw.gameNameWithVariation
        })
      });
      return (0, Ss.jsx)(Ss.Fragment, {
        children: (0, Ss.jsxs)("article", {
          className: qs()("GameInformation", {
            GameInformationFadeIn: dw,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (xs = Aw.countdownInformation) || void 0 === xs ? void 0 : xs.type)
          }),
          children: [yG && (0, Ss.jsx)(ms.d, {
            meta: yG
          }), (0, Ss.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Ss.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Ss.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Ss.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Ss.jsx)("div", {
                  className: qs()("GameInformationTopBackgroundImage", Ks.g),
                  style: (0, Ks.e)(iw),
                  children: (0, Ss.jsx)(Ks.d, {
                    image: iw
                  })
                })]
              }), (0, Ss.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Ss.jsx)(mw.c, {}), (0, Ss.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Ss.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Ss.jsxs)("div", {
                      className: qs()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: qG
                      }),
                      children: [Aw.badges.map((ss => (0, Ss.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${ss.type}`,
                        children: (0, Ss.jsx)(zs.d, {
                          badge: ss
                        })
                      }, ss.type))), ew && (0, Ss.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Ss.jsx)(Fs.b, {
                          text: (0, us.ib)({
                            type: "playerCrafted"
                          })
                        })
                      }), Aw.category && (0, Ss.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Ss.jsx)(Fs.b, {
                          text: [{
                            str: (0, us.jb)(Aw.category).toUpperCase()
                          }]
                        })
                      }), null !== Aw.ccu && (0, Ss.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Ss.jsx)(Ns.e, {
                          name: "user"
                        }), (0, kw.I)(Aw.ccu), " online"]
                      }), null !== Aw.ownerSocialPreviewWithoutLocation && (0, Ss.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Ss.jsx)("span", {
                          children: "Made by"
                        }), (0, Ss.jsx)(Ts.f, {
                          playerSocialPreview: {
                            ...Aw.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), qG && (0, Ss.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Ss.jsx)("span", {
                          children: "Made by"
                        }), (0, Ss.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== Aw.favourites && (null !== Aw.isFavourite || ew && !Sw) && (0, Ss.jsx)(Ps.z, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== bG.current && (bG.current = !0, null !== Aw.isFavourite)) {
                              const ss = (0, Kw.o)(uw.gameNameWithVariation);
                              let ws;
                              Aw.isFavourite ? (ws = -1, Is.e.unfavouriteGame(ps, ss).catch((ss => {
                                console.error("Failed to get unfavourite game", ss)
                              })).finally((() => {
                                bG.current = !1
                              }))) : (ws = 1, Is.e.favouriteGame(ps, ss).catch((ss => {
                                console.error("Failed to get favourite game", ss)
                              })).finally((() => {
                                bG.current = !1
                              }))), Xw((ss => ({
                                ...ss,
                                isFavourite: !ss.isFavourite
                              }))), Xw((ss => ({
                                ...ss,
                                favourites: ss.favourites + ws
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Os = Aw.isFavourite) && void 0 !== Os && Os,
                        disabled: null === Aw.isFavourite,
                        className: qs()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === Aw.isFavourite
                        })
                      }, null === Aw.isFavourite ? "pending" : "known"), ew && !qG && Xs.featureFlags.useSocialFeatures && !kG && (0, Ss.jsx)(zw.d, {
                        targetType: "customGame",
                        targetId: (0, Kw.o)(uw.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (ps.playerHasRank("developer") || ps.playerHasRank("admin") && kG) && (0, Ss.jsxs)(Ps.q, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          as((0, ow.r)((0, bw.g)(uw.gameNameWithVariation, !0)))
                        },
                        children: [(0, Ss.jsx)(Ns.e, {
                          name: "star-christmas"
                        }), " ", Rs("studio:viewInStudio")]
                      }), ew && ps.playerHasRank("developer") && (0, Ss.jsxs)(Ps.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, Qw.b)({
                            schematicId: (0, Kw.o)(uw.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Ss.jsx)(Ns.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), ew && ps.playerHasRank("developer") && (0, Ss.jsxs)(Ps.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          nw.NotificationProvider.showCustomPopup({
                            body: () => (0, Ss.jsx)(Cw, {
                              schematicId: (0, Kw.o)(uw.gameNameWithVariation),
                              gameName: Aw.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Ss.jsx)(Ns.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (es = Aw.countdownInformation) || void 0 === es ? void 0 : es.type) && (0, Ss.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Ss.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Ss.jsx)(ys.c, {
                            toTime: Aw.countdownInformation.countdownToTime
                          })]
                        }), (0, Ss.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: Aw.countdownInformation.previewText
                        })]
                      })]
                    }, qG ? "pending" : "shown"), (0, Ss.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Ss.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Ss.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [Aw.title, " ", Aw.variationTitle && (null === (Bs = xw.d[uw.gameNameWithVariation]) || void 0 === Bs ? void 0 : Bs.variationThumbnailUseBigRatio) && (0, Ss.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: Aw.variationTitle
                          })]
                        })
                      }), Aw.listedVariations && Aw.listedVariations.length > 1 && (0, Ss.jsx)("div", {
                        className: qs()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (Hs = xw.d[uw.gameNameWithVariation]) || void 0 === Hs ? void 0 : Hs.variationThumbnailUseBigRatio
                        }),
                        children: Aw.listedVariations.map((ss => {
                          var ws, Gs;
                          return (0, Ss.jsxs)(Nw, {
                            variation: ss,
                            isSelected: uw.gameNameWithVariation === ss,
                            children: [null !== Vs && (0, Ss.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Ss.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Ss.jsx)(Ns.e, {
                                  name: "user"
                                }), " ", (0, kw.I)(null !== (ws = Vs[ss]) && void 0 !== ws ? ws : 0)]
                              })
                            }), (0, Ss.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: Rs(null !== (Gs = xw.d[ss].variationTitle) && void 0 !== Gs ? Gs : xw.d[ss].title)
                            }), (0, Ss.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, Zs.filterBadges)(xw.d[ss].badges).map((ss => (0, Ss.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + ss.type,
                                children: (0, Ss.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Ss.jsx)(zs.d, {
                                    badge: ss
                                  })
                                })
                              }, ss.type)))
                            })]
                          }, ss)
                        }))
                      })]
                    }), Aw.description && (0, Ss.jsx)("p", {
                      className: "GameInformationDescription",
                      children: Aw.description
                    })]
                  }), (0, Ss.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Ss.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!xG && (0, Ss.jsx)(Us.e, {
                        tooltipInner: (0, Ss.jsx)("div", {
                          children: Rs("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Ss.jsx)(Ps.q, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            gG(PG)
                          },
                          children: (0, Ss.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Ss.jsx)(Ns.e, {
                              name: "play"
                            }), " ", Rs("homePage:rejoinLobbyNumber", {
                              number: PG
                            })]
                          })
                        })
                      }), xG && CG]
                    }), (0, Ss.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!xG && CG, (0, Ss.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Ss.jsx)(Ns.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Ss.jsx)(ks.c, {
                          className: "JoinLobbyInput",
                          placeholderText: Rs("homePage:lobbyName"),
                          maxLength: kw.H,
                          domRef: rw,
                          onValueChange: ss => {
                            ss = (0, kw.mb)(ss), lw(ss)
                          },
                          onEnter: () => {
                            gG(lG.target)
                          }
                        }), (0, Ss.jsx)(Ps.h, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            gG(lG.target)
                          },
                          children: (0, Ss.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Ss.jsx)("span", {
                              children: lG.label
                            }), null !== lG.reserveLabel && (0, Ss.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: lG.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Ss.jsxs)("section", {
                      className: qs()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !UG
                      }),
                      children: [(0, Ss.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Ss.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Ss.jsx)(Ns.e, {
                            name: "clock-rotate-left"
                          }), UG && (0, Ss.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: Rs("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Ss.jsx)(Ow.d, {
                        lobbyGroups: [sG, wG],
                        onLobbyClick: ss => {
                          gG(ss)
                        },
                        keyPrefix: uw.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== QG && (0, Ss.jsx)(Ws, {
                eventName: QG,
                children: pw && !ew && (0, Ss.jsx)(Qs.Suspense, {
                  fallback: null,
                  children: (0, Ss.jsx)(pw, {
                    gameNameWithVariation: uw.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), Aw.description && (0, Ss.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: Aw.description
              }), pw && null === QG && !ew && (0, Ss.jsx)(Qs.Suspense, {
                fallback: null,
                children: (0, Ss.jsx)(pw, {
                  gameNameWithVariation: uw.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), FG && (0, Ss.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Ss.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Ss.jsxs)("div", {
                  className: qs()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === Aw.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === Aw.showWorldsInsteadOfCustomLobbies && (0, Ss.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Ss.jsx)(Ns.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Ss.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Ss.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Rs("game:worlds")]
                    })]
                  }), !1 === Aw.showWorldsInsteadOfCustomLobbies && (0, Ss.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Ss.jsx)(Ns.e, {
                      name: "joystick"
                    }), (0, Ss.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Ss.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), Rs("homePage:customLobbies")]
                    })]
                  }), (0, Ss.jsx)(Ps.cb, {
                    onClick: () => {
                      jG("explore")
                    },
                    active: "explore" === KG,
                    children: Rs("general:explore")
                  }), (0, Ss.jsx)(Ps.cb, {
                    onClick: () => {
                      jG("favourite")
                    },
                    active: "favourite" === KG,
                    children: Rs("homePage:favouriteLobbies")
                  }), (0, Ss.jsx)(Ps.cb, {
                    onClick: () => {
                      jG("owned")
                    },
                    active: "owned" === KG,
                    children: Rs("homePage:ownedLobbies")
                  })]
                }), (0, Ss.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Ss.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Ss.jsx)(gw.d, {
                      label: "Create",
                      gameNameWithVariation: uw.gameNameWithVariation,
                      onClick: () => {
                        (0, Ew.f)(uw.gameNameWithVariation)
                      }
                    }), !0 === GG && (0, Ss.jsx)(gw.j, {}), !1 === GG && (0, Ss.jsx)(Fw, {
                      customLobbies: nG,
                      favouriteLobbies: EG,
                      toggleLikeLobby: rG,
                      showReport: Xs.featureFlags.useSocialFeatures && "owned" !== KG
                    })]
                  }), zG]
                })]
              })
            })]
          }), !FG && zG]
        })
      })
    }

    function Nw(ss) {
      let {
        variation: ws,
        isSelected: Gs,
        children: us
      } = ss;
      const bs = xw.d[ws],
        Zs = (0, cs.l)(ws, (0, cs.p)(bs)),
        Us = (0, ns.h)(Zs),
        Ps = (0, Es.f)([(0, cs.h)(ws, (0, cs.d)(bs))]);
      return (0, Ss.jsxs)(ww.LinkPreserveSearch, {
        to: (0, Ls.v)(ws),
        replace: !0,
        className: qs()("GameInformationVariation", Ks.g, {
          SelectedGameInformationVariation: Gs
        }),
        onClick: ss => {
          if (!(0, uw.d)(ss)) return;
          const Gs = (0, ls.l)(ws);
          os.f.setItem(Gs, ws)
        },
        onMouseEnter: Ps.start,
        onMouseLeave: Ps.cancel,
        onFocus: Ps.start,
        onBlur: Ps.cancel,
        style: (0, Ks.e)(Us),
        children: [(0, Ss.jsx)(Ks.d, {
          image: Us
        }), us]
      })
    }
  },
  8740: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ls
    });
    var us = Gs(67),
      ns = Gs(1733),
      cs = Gs(1798),
      Es = Gs(2643),
      Ks = Gs(1311),
      bs = Gs(1749),
      os = Gs(1629),
      Zs = Gs(1656),
      Us = Gs(1294),
      Ps = Gs.n(Us),
      xs = Gs(8732),
      qs = Gs(1481);

    function ks(ss) {
      let {
        info: ws,
        className: Gs
      } = ss;
      const {
        statusText: us,
        rowText: ns
      } = (0, xs.i)();
      return (0, qs.jsxs)("div", {
        className: Ps()("GameApprovalInfoDetails", Gs),
        children: [(0, qs.jsxs)("div", {
          className: Ps()("GameApprovalInfoSummary", ws.overallPassed ? "Passed" : "Failed"),
          children: [(0, qs.jsx)(Zs.e, {
            name: ws.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, qs.jsx)("span", {
            children: us(ws.status)
          })]
        }), ws.rows.length > 0 && (0, qs.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: ws.rows.map((ss => {
            const {
              label: ws,
              value: Gs
            } = ns(ss);
            return (0, qs.jsxs)("div", {
              className: Ps()("GameApprovalInfoRow", ss.passed ? "Passed" : "Failed"),
              children: [(0, qs.jsx)(Zs.e, {
                name: ss.passed ? "check" : "xmark"
              }), (0, qs.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, qs.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: ws
                }), null !== Gs && (0, qs.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: Gs
                })]
              })]
            }, ss.kind)
          }))
        })]
      })
    }
    var Qs = Gs(1389),
      Ms = Gs(1618);

    function ls(ss) {
      Ms.NotificationProvider.showCustomPopup({
        body: () => (0, qs.jsx)(Cs, {
          ...ss
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function Cs(ss) {
      let {
        schematicId: ws,
        canOverride: Gs,
        onApprovalChanged: Us
      } = ss;
      const {
        t: Ps
      } = (0, Qs.B)(), {
        userContext: xs
      } = (0, Ks.d)(), Ms = (0, Es.e)(), [ls, Cs] = (0, us.useState)(null), [ms, gs] = (0, us.useState)(null), [rs, Ds] = (0, us.useState)(!1), ys = (0, us.useCallback)((() => {
        gs(null), cs.e.getGameApprovalInfo(xs, ws).then((ss => {
          Ms.current && Cs(ss)
        })).catch((ss => {
          console.error("Failed to get game approval info", ss), Ms.current && gs(Ps("studio:approvalLoadFailed"))
        }))
      }), [xs, ws, Ms, Ps]);
      (0, us.useEffect)((() => {
        ys()
      }), [ys]);
      const Fs = ss => {
        rs || (Ds(!0), cs.e.setGameApproval(xs, ws, ss).then((() => {
          null === Us || void 0 === Us || Us(), Ms.current && ys()
        })).catch((ss => {
          console.error("Failed to set game approval", ss)
        })).finally((() => {
          Ms.current && Ds(!1)
        })))
      };
      return (0, qs.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, qs.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: Ps("studio:approvalTitle")
        }), !ls && !ms && (0, qs.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, qs.jsx)(bs.d, {})
        }), ms && (0, qs.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: ms
        }), ls && (0, qs.jsxs)(qs.Fragment, {
          children: [(0, qs.jsx)(ks, {
            info: ls
          }), Gs && (0, qs.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== ls.manualOverride && (0, qs.jsx)(os.e, {
              tooltipInner: (0, qs.jsx)("div", {
                children: Ps("studio:approvalApproveTooltip")
              }),
              children: (0, qs.jsxs)(ns.q, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Fs(!0)
                },
                disabled: rs,
                children: [(0, qs.jsx)(Zs.e, {
                  name: "check"
                }), " ", Ps("studio:approvalApprove")]
              })
            }), !1 !== ls.manualOverride && (0, qs.jsx)(os.e, {
              tooltipInner: (0, qs.jsx)("div", {
                children: Ps("studio:approvalDenyTooltip")
              }),
              children: (0, qs.jsxs)(ns.X, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Fs(!1)
                },
                disabled: rs,
                children: [(0, qs.jsx)(Zs.e, {
                  name: "xmark"
                }), " ", Ps("studio:approvalDeny")]
              })
            }), null !== ls.manualOverride && (0, qs.jsx)(os.e, {
              tooltipInner: (0, qs.jsx)("div", {
                children: Ps("studio:approvalClearOverrideTooltip")
              }),
              children: (0, qs.jsxs)(ns.h, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  Fs(null)
                },
                disabled: rs,
                children: [(0, qs.jsx)(Zs.e, {
                  name: "arrows-rotate"
                }), " ", Ps("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8732: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks,
      i: () => Es
    });
    var us = Gs(418),
      ns = Gs(1389);
    const cs = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Es() {
      const {
        t: ss,
        selectedLanguage: ws
      } = (0, ns.B)();
      return {
        statusText: ws => ss(cs[ws]),
        rowText: Gs => {
          const cs = (ss, Gs) => (0, us.jb)((0, ns.s)(ws.code, ss), 0, Gs),
            Es = (ws, Gs) => null === Gs ? ws : ss("studio:approvalWithMinDays", {
              value: ws,
              days: Gs
            });
          switch (Gs.kind) {
            case "ownerAccountAge": {
              const ws = Gs.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: ss("studio:approvalAccountAgeLabel"),
                value: Es(ss(ws, {
                  age: cs(ws, Gs.accountAgeMs)
                }), Gs.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: ss("studio:approvalSinceUnbannedLabel"), value: Es(cs("studio:approvalSinceUnbannedLabel", Gs.sinceMs), Gs.minDays)
              };
            case "reportHold": {
              const {
                detail: ws
              } = Gs;
              if (null === ws) return {
                label: ss("studio:approvalUnderInvestigation"),
                value: null
              };
              const us = ws.weightedReporters.toFixed(1),
                ns = ws.threshold.toFixed(1),
                Es = ss("studio:approvalReportHoldLabel", {
                  hours: ws.windowHours
                });
              if (null === ws.heldUntil) return {
                label: Es,
                value: ss("studio:approvalReportHoldValue", {
                  weightedReporters: us,
                  threshold: ns
                })
              };
              const Ks = "studio:approvalReportHoldValueHeld";
              return {
                label: Es,
                value: ss(Ks, {
                  weightedReporters: us,
                  threshold: ns,
                  time: cs(Ks, ws.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Ks(ss) {
      return null === ss.manualOverride && ss.rows.some((ss => "reportHold" === ss.kind && !ss.passed))
    }
  },
  37412: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs
    });
    var us = Gs(67),
      ns = Gs(5767);

    function cs() {
      const [ss, ws] = (0, us.useState)(!1);
      return (0, us.useLayoutEffect)((() => {
        let ss = !0;
        return (0, ns.c)().then((() => {
          ss && ws(!0)
        })), () => {
          ss = !1
        }
      }), []), ss
    }
  },
  11520: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Qs,
      d: () => Ms
    });
    var us = Gs(676),
      ns = Gs(838),
      cs = Gs(716),
      Es = Gs(1277),
      Ks = Gs(394),
      bs = Gs(2309),
      os = Gs(2725),
      Zs = Gs(1798),
      Us = Gs(1618),
      Ps = Gs(1315),
      xs = Gs(11514),
      qs = Gs(1817),
      ks = Gs(1840);

    function Qs(ss, ws) {
      const Gs = !0 === ws.debugResult.gameRefused,
        cs = Gs || ws.code === us.p.REQUEST_TO_MATCHMAKING ? (0, xs.m)(ws.message) : null;
      if (null !== cs) return gs(ss, ss((0, xs.u)(cs)), ss(xs.q[cs])), !0;
      if (Gs) return async function(ss) {
        const {
          gameNameWithVariation: ws,
          lobbyName: Gs,
          shownLobbyName: us
        } = bs.gameBridge.latest("connectedGame"), ns = "classic" === ws && (0, Ks.y)(Gs) ? us : await (0, os.g)(ss, ws, Gs);
        return "" !== ns ? ss("general:cantJoinGame", {
          game: ns
        }) : ss("general:cantJoinThisGame")
      }(ss).then((Gs => {
        gs(ss, Gs, ws.message)
      })), !0;
      const {
        joinFailure: Es
      } = ws.debugResult, Zs = "refused" === (null === Es || void 0 === Es ? void 0 : Es.at) ? Es.code : null;
      return Zs === ns.e.reviewLobbyEmpty.code ? (gs(ss, ss("general:cantJoinThisGame"), ns.e.reviewLobbyEmpty.text), !0) : Zs === ns.e.schematicNotPublished.code ? (async function(ss, ws) {
        const Gs = ls(),
          us = await ms(Gs);
        if (null === us || us.gamePublished || !await async function(ss) {
            const ws = await Ps.userContextManager.getCurrentUserContext();
            return !ws.playerHasRank("developer") || ws.getPlayerName() === ss.owner.name
          }(us)) return void gs(ss, ss("general:cantJoinThisGame"), ws);
        await Cs(ss, "rocket-launch", ss("studio:gameNotPublishedTitle", {
          game: us.name
        }), ss("studio:publishInStudio"), Gs)
      }(ss, ws.message), !0) : (Zs === ns.e.schematicBanned.code || Zs === ns.e.customGameTakenDown.code) && (ms(ls()).then((ws => {
        Ms(ss, ws)
      })), !0)
    }

    function Ms(ss, ws) {
      !0 !== (null === ws || void 0 === ws ? void 0 : ws.takenDown) ? gs(ss, ss("general:cantJoinThisGame"), ns.e.customGameTakenDown.text) : Cs(ss, "lock", ss("studio:gameTakenDownTitle", {
        game: ws.name
      }), ss("studio:viewInStudio"), ws.schematicId)
    }

    function ls() {
      return (0, cs.o)(bs.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Cs(ss, ws, Gs, us, ns) {
      !0 === await Us.NotificationProvider.showPromptPopup({
        icon: ws,
        title: Gs,
        confirmText: us,
        cancelText: ss("general:cancel")
      }).getResult() && (0, qs.navigatePreserveSearch)((0, ks.r)((0, Es.e)(ns), "manage"))
    }
    async function ms(ss) {
      try {
        return await Zs.e.getGame(await Ps.userContextManager.getCurrentUserContext(), ss, !0)
      } catch (ws) {
        return (0, Zs.h)(ws) || console.error(`Failed to get game ${ss}`, ws), null
      }
    }

    function gs(ss, ws, Gs) {
      Us.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: ws,
        subtitle: Gs,
        confirmText: ss("general:ok"),
        cancelText: ""
      })
    }
  },
  11514: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      g: () => bs,
      i: () => Es,
      k: () => Zs,
      m: () => Us,
      q: () => xs,
      u: () => Ps
    });
    var us = Gs(838),
      ns = Gs(6450);

    function cs(ss) {
      return Es(ss) === us.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Es(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const Ks = new Set([us.e.failedConnectionArgs.code, us.e.failedConnectionArgs2.code, us.e.failedConnectionArgs4.code, us.e.failedConnectionArgs5.code]);

    function bs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Ks.has(ss.code)
    }
    let os = 0;

    function Zs() {
      return os++, 1 === os ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Us(ss) {
      var ws;
      return null !== (ws = Object.keys(ns.b).find((ws => ns.b[ws] === ss))) && void 0 !== ws ? ws : null
    }

    function Ps(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const xs = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  40066: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      f: () => us
    });
    const us = "skyblockSkills",
      ns = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);