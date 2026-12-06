export const id = 143;
export const ids = [143, 748];
export const modules = {
  39238: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => iC
    });
    var ks = ts(392),
      os = ts(5448),
      Es = ts(4445),
      Ps = ts(5473),
      Os = ts(5469),
      zs = ts(1428),
      hs = ts(21),
      ps = ts(2083),
      xs = ts(1649),
      Ds = ts(1766),
      qs = ts(1325),
      fs = ts.n(qs),
      Hs = ts(2025),
      Ts = ts(49),
      Ms = ts(66),
      ws = ts(3730),
      Xs = ts(103),
      As = ts(1960),
      Ss = ts(1343),
      us = ts(5336),
      ns = ts(5995),
      vs = ts(4093),
      ls = ts(2295),
      Vs = ts(5441),
      Gs = ts(2090),
      as = ts(1824),
      Fs = ts(4434),
      Bs = ts(3574),
      bs = ts(1778),
      cs = ts(4168),
      Ks = ts(4910),
      Rs = ts(1516);
    const Ls = 15e3,
      gs = 2500;

    function Us(ss) {
      var Cs;
      let {
        eventName: ts,
        children: ks
      } = ss;
      const {
        t: os
      } = (0, zs.F)(), Es = Gs.f[ts], [Ps, Os] = (0, Ts.useState)((() => Date.now() >= Es.endsAt.getTime())), [hs, ps] = (0, Ts.useState)("overall"), xs = function(ss, Cs) {
        const {
          userContext: ts,
          isUserContextUpdating: ks
        } = (0, Ss.b)(), os = `${ss}:${Cs}`, [Es, Ps] = (0, Ts.useState)({
          requestKey: os,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Ts.useEffect)((() => {
          if (ks) return;
          let Es, Os = !1;
          const zs = async () => {
            if ("visible" === document.visibilityState) try {
              const ks = await as.e.getGameEventLeaderboard(ts, {
                event: ss,
                scope: Cs
              });
              Os || Ps({
                requestKey: os,
                leaderboard: {
                  status: "loaded",
                  leaderboard: ks
                }
              })
            } catch {
              Os || Ps((ss => ss.requestKey === os && "loaded" === ss.leaderboard.status ? ss : {
                requestKey: os,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Os || (Es = setTimeout(zs, Ls))
          };
          return zs(), () => {
            Os = !0, clearTimeout(Es)
          }
        }), [ss, Cs, os, ts, ks]), Es.requestKey === os ? Es.leaderboard : {
          status: "loading"
        }
      }(ts, hs), Ds = function(ss) {
        const Cs = (0, Ts.useRef)(null),
          ts = (0, Ts.useRef)(0),
          ks = (0, Ts.useRef)(),
          [os, Es] = (0, Ts.useState)({});
        return (0, Ts.useEffect)((() => {
          const os = null === ss || void 0 === ss ? void 0 : ss.entries;
          if (!os) return;
          const Ps = new Map(os.map((ss => [ss.player.name, ss.value]))),
            Os = Cs.current;
          if (Cs.current = Ps, null === Os) return;
          const zs = {};
          for (const [ss, Cs] of Ps) {
            const ks = Os.get(ss);
            void 0 !== ks && Cs > ks && (zs[ss] = {
              amount: Cs - ks,
              key: ts.current++
            })
          }
          0 !== Object.keys(zs).length && (Es(zs), clearTimeout(ks.current), ks.current = setTimeout((() => {
            Es({})
          }), gs))
        }), [ss]), (0, Ts.useEffect)((() => () => {
          clearTimeout(ks.current)
        }), []), os
      }("loaded" === xs.status ? xs.leaderboard : null), qs = function(ss) {
        const [Cs, ts] = (0, Ts.useState)(null), ks = "loaded" === ss.status ? ss.leaderboard.goalProgress : void 0;
        return (0, Ts.useEffect)((() => {
          ks && ts(ks)
        }), [ks]), Cs
      }(xs), Hs = Bs.g[`profileEffect_${Es.prizePack}`], Ms = Hs ? null : (0, Fs.e)(Es.prizePack);
      if (Ps) return null;
      const ws = "loaded" === xs.status ? xs.leaderboard : null,
        Xs = null !== (Cs = null === ws || void 0 === ws ? void 0 : ws.entries) && void 0 !== Cs ? Cs : null,
        As = null !== ws && void 0 !== ws && ws.own && null !== Xs && !Xs.some((ss => ss.isOwn)) ? ws.own : null;
      return (0, Rs.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, Rs.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, Rs.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Rs.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Rs.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Rs.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), os("gameEvents:live")]
              }), (0, Rs.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [os("gameEvents:endsIn"), (0, Rs.jsx)(vs.d, {
                  toTime: Es.endsAt,
                  onReachEndOfCountdown: () => {
                    Os(!0)
                  }
                })]
              })]
            }), (0, Rs.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: os(Es.titleKey)
            }), (0, Rs.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Rs.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Hs || Ms) && (0, Rs.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Hs && (0, Rs.jsx)(Hs, {}), Ms && (0, Rs.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: Ms,
                    alt: ""
                  })]
                }), (0, Rs.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Rs.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: os("gameEvents:prize")
                  }), (0, Rs.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: os(Es.prizeNameKey)
                  })]
                })]
              }), (0, Rs.jsx)(ys, {
                event: Es,
                progress: qs
              })]
            })]
          }), (0, Rs.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Rs.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Rs.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: os(Es.leaderboard.titleKey)
              }), (0, Rs.jsx)(Ks.c, {
                ariaLabel: os("gameEvents:leaderboardScope"),
                options: Gs.e.map((ss => ({
                  value: ss,
                  label: os(`gameEvents:${ss}Scope`)
                }))),
                value: hs,
                onChange: ps
              })]
            }), "loading" === xs.status && (0, Rs.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Rs.jsx)(bs.b, {})
            }), ("unavailable" === xs.status || "loaded" === xs.status && null === Xs) && (0, Rs.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: os("gameEvents:leaderboardUnavailable")
            }), null !== Xs && 0 === Xs.length && (0, Rs.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: os("friends" === hs ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Xs && Xs.length > 0 && (0, Rs.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Xs.map((ss => {
                const Cs = Ds[ss.player.name];
                return (0, Rs.jsxs)("li", {
                  className: fs()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ss.isOwn,
                    GameEventPanelRowTop: ss.rank <= 3
                  }),
                  children: [(0, Rs.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ss.rank]
                  }), (0, Rs.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Rs.jsx)(cs.e, {
                      playerSocialPreview: {
                        ...ss.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Cs && (0, Rs.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Cs.amount.toLocaleString()]
                  }, Cs.key), (0, Rs.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ss.value.toLocaleString()
                  })]
                }, ss.player.name)
              }))
            }), As && (0, Rs.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Rs.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", As.rank.toLocaleString()]
              }), (0, Rs.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: os("gameEvents:yourPlace")
              }), (0, Rs.jsx)("span", {
                className: "GameEventPanelScore",
                children: As.value.toLocaleString()
              })]
            })]
          }), ks]
        })
      })
    }

    function ys(ss) {
      let {
        event: Cs,
        progress: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)(), os = null !== ts && Cs.prizeGoals.some(((ss, Cs) => ts[Cs] >= ss.target));
      let Es = 1 === Cs.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return os && (Es = "gameEvents:prizeEarned"), (0, Rs.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Rs.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: ks(Es)
        }), (0, Rs.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Cs.prizeGoals.map(((ss, Cs) => {
            const os = null === ts ? null : Math.min(ts[Cs], ss.target);
            return (0, Rs.jsxs)(Ts.Fragment, {
              children: [Cs > 0 && (0, Rs.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: ks("gameEvents:goalsOr")
              }), (0, Rs.jsxs)("div", {
                className: fs()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: os === ss.target
                }),
                children: [(0, Rs.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: ks(ss.labelKey)
                }), (0, Rs.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Rs.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== os && void 0 !== os ? os : 0) / ss.target * 100 + "%"
                    }
                  }), null !== os && (0, Rs.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [os.toLocaleString(), " / ", ss.target.toLocaleString()]
                  })]
                })]
              })]
            }, ss.board)
          }))
        })]
      })
    }
    var Ws = ts(1879),
      is = ts(1942),
      rs = ts(1317),
      Zs = ts(1212),
      Qs = ts(5434);

    function Is(ss) {
      let {
        gameNameWithVariation: Cs
      } = ss;
      const ts = (0, Ws.B)(Cs),
        [ks, os] = (0, Ts.useState)(null);
      if ((0, Ts.useEffect)((() => {
          if (!ts) return;
          let ss = !0;
          return (0, is.i)(ts).then((Cs => {
            ss && os(Cs)
          })).catch((ss => {
            console.error(`Failed to load the page copy for ${ts.name}`, ss)
          })), () => {
            ss = !1
          }
        }), [ts]), !ts || !ks || ks.name !== ts.name) return null;
      const Es = (0, is.h)(ks),
        Ps = new Set((0, rs.c)((0, Zs.n)()).map((ss => (0, Ws.t)(ss)))),
        Os = ks.similarGames.filter((ss => Ps.has((0, Ws.t)(ss))));
      return (0, Rs.jsx)("div", {
        className: "GamePageContent",
        children: (0, Rs.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Rs.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Rs.jsx)("h2", {
              children: Es.whatIs
            }), ks.whatIs.map((ss => (0, Rs.jsx)("p", {
              children: ss
            }, ss)))]
          }), (0, Rs.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Rs.jsx)("h2", {
              children: Es.howToPlay
            }), ks.howToPlay.map((ss => (0, Rs.jsx)("p", {
              children: ss
            }, ss)))]
          }), (0, Rs.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Rs.jsx)("h2", {
              children: Es.features
            }), (0, Rs.jsx)("ul", {
              children: ks.features.map((ss => (0, Rs.jsx)("li", {
                children: ss
              }, ss)))
            })]
          }), (0, Rs.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Rs.jsx)("h2", {
              children: Es.tips
            }), (0, Rs.jsx)("ul", {
              children: ks.tips.map((ss => (0, Rs.jsx)("li", {
                children: ss
              }, ss)))
            })]
          }), (0, Rs.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Rs.jsx)("h2", {
              children: Es.faq
            }), ks.faq.map((ss => {
              let {
                question: Cs,
                answer: ts
              } = ss;
              return (0, Rs.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Rs.jsx)("h3", {
                  children: Cs
                }), (0, Rs.jsx)("p", {
                  children: ts
                })]
              }, Cs)
            }))]
          }), Os.length > 0 && (0, Rs.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Rs.jsx)("h2", {
              children: Es.similarGames
            }), (0, Rs.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: Os.map((ss => (0, Rs.jsx)("li", {
                children: (0, Rs.jsx)(Qs.h, {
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
    var Ys = ts(1679),
      ds = ts(91),
      es = ts(1350),
      Ns = ts(36619),
      ms = ts(1987),
      sC = ts(1853),
      CC = ts(1839),
      tC = ts(1951),
      kC = ts(1789),
      oC = ts(1636),
      EC = ts(39243),
      PC = ts(724),
      OC = ts(717),
      zC = ts(404),
      hC = ts(1300),
      pC = ts(1870),
      xC = ts(4145),
      DC = ts(12),
      qC = ts(4005),
      fC = ts(108),
      HC = ts(3995),
      TC = ts(380),
      MC = ts(8418),
      wC = ts(2693);

    function XC(ss) {
      let {
        preview: Cs,
        isBroken: ts
      } = ss;
      const ks = null === Cs ? null : (0, Es.f)(Cs, "small"),
        Ps = (0, os.f)(null !== ks && void 0 !== ks ? ks : Es.q);
      return null === Cs ? (0, Rs.jsx)("div", {
        className: fs()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: ts
        }),
        children: (0, Rs.jsx)(Ys.c, {
          name: ts ? "triangle-exclamation" : "star"
        })
      }) : (0, Rs.jsx)("div", {
        className: fs()("FeaturedGamesPopupSlotThumbnail", Os.l),
        style: (0, Os.i)(Ps),
        role: "img",
        "aria-label": Cs.name,
        children: (0, Rs.jsx)(Os.e, {
          image: Ps
        })
      })
    }

    function AC(ss) {
      let {
        schematicId: Cs,
        gameName: ts
      } = ss;
      const {
        userContext: os
      } = (0, Ss.b)(), Es = (0, wC.e)(), [Ps, Os] = (0, Ts.useState)(null), [zs, hs] = (0, Ts.useState)(null), [ps, xs] = (0, Ts.useState)(!1), qs = (0, Ts.useCallback)((() => {
        hs(null), as.e.getFeaturedGames(os).then((ss => {
          Es.current && Os(ss.slots)
        })).catch((ss => {
          console.error("Failed to get featured games", ss), Es.current && hs("Failed to load featured games")
        }))
      }), [os, Es]);
      (0, Ts.useEffect)((() => {
        qs()
      }), [qs]);
      const fs = (ss, Cs) => {
        ps || (xs(!0), as.e.setFeaturedGame(os, ss, Cs).then((() => {
          Es.current && qs()
        })).catch((ss => {
          console.error("Failed to set featured game", ss), Es.current && hs("Failed to update the featured slot")
        })).finally((() => {
          Es.current && xs(!1)
        })))
      };
      return (0, Rs.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Rs.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !Ps && !zs && (0, Rs.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Rs.jsx)(bs.b, {})
        }), zs && (0, Rs.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: zs
        }), Ps && (0, Rs.jsxs)(Rs.Fragment, {
          children: [(0, Rs.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Ps.map((ss => {
              const ts = ss.schematicId === Cs,
                os = null === ss.schematicId,
                {
                  categoryGroup: Es
                } = ks.K[ss.slotId];
              return (0, Rs.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Rs.jsx)(XC, {
                  preview: ss.preview,
                  isBroken: !os
                }), (0, Rs.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Rs.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, ks.nb)(Es), " \xb7 position", " ", (0, ks.N)(ss.slotId, ks.Vb) + 1, " of", " ", (0, ks.Rb)(Es, ks.Vb)]
                  }), os && (0, Rs.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !os && null !== ss.preview && (0, Rs.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: ss.preview.name
                  }), !os && null === ss.preview && (0, Rs.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Rs.jsx)(Ys.c, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Rs.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [os && (0, Rs.jsxs)(Ds.o, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      fs(ss.slotId, Cs)
                    },
                    disabled: ps,
                    children: [(0, Rs.jsx)(Ys.c, {
                      name: "star"
                    }), " Feature here"]
                  }), !os && !ts && (0, Rs.jsxs)(Ds.P, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      fs(ss.slotId, Cs)
                    },
                    disabled: ps,
                    children: [(0, Rs.jsx)(Ys.c, {
                      name: "star"
                    }), " Replace"]
                  }), !os && (0, Rs.jsxs)(Ds.H, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      fs(ss.slotId, null)
                    },
                    disabled: ps,
                    children: [(0, Rs.jsx)(Ys.c, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, ss.slotId)
            }))
          }), (0, Rs.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var SC = ts(6213),
      uC = ts(6036),
      nC = ts(5368);
    const vC = 8,
      lC = 12;

    function VC(ss) {
      let {
        customLobbies: Cs,
        favouriteLobbies: ts,
        toggleLikeLobby: ks,
        showReport: os
      } = ss;
      const [Es, Ps] = (0, Ts.useState)(vC);
      return (0, Ts.useEffect)((() => {
        if (Es >= Cs.length) return;
        let ss = !0;
        return (0, nC.e)().then((() => {
          ss && Ps(Es + lC)
        })), () => {
          ss = !1
        }
      }), [Es, Cs.length]), (0, Rs.jsx)(Rs.Fragment, {
        children: Cs.slice(0, Es).map((ss => (0, Rs.jsx)(uC.h, {
          customLobby: ss,
          favouriteLobbies: ts,
          toggleLikeLobby: ks,
          showReport: os
        }, ss.name)))
      })
    }
    var GC = ts(6042),
      aC = ts(6058),
      FC = ts(6010),
      BC = ts(5503),
      bC = ts(6157),
      cC = ts(11161);
    var KC = ts(357);
    const RC = {
      skyblock: [ts(39272).d]
    };
    var LC = ts(707);
    const gC = {
      listedVariations: null,
      backgroundImage: Es.q,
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

    function UC(ss, Cs) {
      const ts = fC.h[ss.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Es.f)(ss, "large"),
        badges: [],
        category: ss.gameCategory,
        title: void 0 !== (null === ts || void 0 === ts ? void 0 : ts.title) ? Cs(ts.title) : ss.name,
        variationTitle: null,
        description: void 0 !== (null === ts || void 0 === ts ? void 0 : ts.description) ? Cs(ts.description) : ss.description,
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

    function yC(ss) {
      var Cs, ts, ks;
      return null !== (Cs = null !== (ts = (0, KC.l)() ? function(ss) {
        for (const [Cs, ts] of Object.entries(RC)) {
          const ks = [Cs, ...ts.map((ss => (0, zC.lc)(Cs, ss)))];
          if (ks.includes(ss)) return ks
        }
        return null
      }(ss) : null) && void 0 !== ts ? ts : null === (ks = fC.d[ss]) || void 0 === ks ? void 0 : ks.listedVariations) && void 0 !== Cs ? Cs : null
    }
    const WC = (0, HC.c)() ? (0, Ts.lazy)((() => Promise.all([ts.e(277), ts.e(336), ts.e(276), ts.e(278), ts.e(253)]).then((() => ts(53957))))) : null;

    function iC() {
      const {
        gameNameWithVariation: ss
      } = (0, sC.z)();
      if ((0, Ts.useEffect)(BC.i, []), ss && (0, PC.x)(ss)) return (0, Rs.jsx)(rC, {
        urlId: ss
      }, ss);
      const Cs = ss && (0, OC.j)(ss) ? ss : "firstParty";
      return (0, Rs.jsx)(QC, {}, Cs)
    }

    function rC(ss) {
      let {
        urlId: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)(), {
        userContext: ks,
        isUserContextUpdating: os
      } = (0, Ss.b)(), Es = (0, Ts.useMemo)((() => (0, ms.h)(Cs)), [Cs]);
      (0, Ts.useMemo)((() => {
        if (null === Es) return;
        const ss = es.userContextManager.peekCurrentUserContext();
        (null !== ss ? as.e.getGame(ss, Es.schematicId) : es.userContextManager.getCurrentUserContext().then((ss => as.e.getGame(ss, Es.schematicId)))).catch((ss => {
          null === (0, as.k)(ss) && console.error(`Failed to get the custom game ${Es.schematicId}`, ss), (0, ms.e)(Cs)
        }))
      }), [Es, Cs]);
      const [Ps, Os] = (0, Ts.useState)(null), hs = (0, Ns.d)();
      (0, Ts.useEffect)((() => {
        if (null !== Es || os) return;
        let ss = !0;
        return as.e.getGameByUrlId(ks, Cs).then((ks => {
          ss && (ks.takenDown ? ZC(ts, ks) : Os({
            urlId: Cs,
            game: ks
          }))
        })).catch((ks => {
          const os = null !== (0, as.k)(ks);
          os || console.error(`Failed to find the custom game with urlId ${Cs}`, ks), ss && (os ? ZC(ts, null) : (0, CC.navigateToHomePage)())
        })), () => {
          ss = !1
        }
      }), [Cs, Es, os, ks, ts]);
      const ps = null !== Es && void 0 !== Es ? Es : (null === Ps || void 0 === Ps ? void 0 : Ps.urlId) === Cs ? Ps.game : null;
      return null === ps ? (0, Rs.jsx)(bs.b, {}) : hs ? (0, Rs.jsx)(QC, {
        gameNameWithVariation: (0, OC.w)(ps.schematicId),
        knownCustomGame: ps
      }, ps.schematicId) : null
    }

    function ZC(ss, Cs) {
      (0, CC.navigateToHomePage)(), (0, cC.g)(ss, Cs)
    }

    function QC(ss) {
      var Cs, ts, Ps, qs, Gs, Fs, Bs, bs;
      let {
        gameNameWithVariation: Ks,
        knownCustomGame: Ls = null
      } = ss;
      const {
        t: gs
      } = (0, zs.F)();
      (0, qC.h)();
      const ys = (0, qC.j)(),
        {
          userContext: is,
          isUserContextUpdating: rs
        } = (0, Ss.b)(),
        Zs = (0, FC.f)(),
        Qs = (0, CC.useNavigatePreserveSearch)(),
        es = (0, sC.z)(),
        Ns = (0, Ts.useMemo)((() => Ks ? {
          gameNameWithVariation: Ks
        } : es), [Ks, es]),
        ms = (0, xC.l)(Ns),
        kC = (0, Ts.useMemo)((() => {
          const ss = function(ss) {
            var Cs, ts;
            const ks = yC(ss);
            if (!ks || 0 === ks.length || ks.includes(ss)) return ss;
            const os = hs.i.getItem((0, ws.m)(ss));
            if (os && ks.includes(os)) return os;
            return null !== (Cs = null === (ts = fC.d[ss]) || void 0 === ts ? void 0 : ts.defaultListedVariation) && void 0 !== Cs ? Cs : ks[0]
          }(ms.gameNameWithVariation);
          return ss === ms.gameNameWithVariation ? ms : {
            ...ms,
            gameNameWithVariation: ss
          }
        }), [ms]);
      (0, Ts.useEffect)((() => {
        const ss = ms.gameNameWithVariation;
        kC.gameNameWithVariation !== ss && ss !== (0, zC.mc)(ss) && Qs((0, Ws.x)(kC.gameNameWithVariation), {
          replace: !0
        })
      }), [kC.gameNameWithVariation, ms.gameNameWithVariation, Qs]);
      const [PC, HC] = (0, Ts.useState)(""), wC = Ts.useRef(null), [XC, nC] = (0, Ts.useState)(), vC = (0, OC.j)(kC.gameNameWithVariation), lC = (0, Ts.useMemo)((() => vC ? null : function(ss, Cs, ts) {
        var ks, os;
        const Ps = fC.d[ss];
        return (0, LC.N)(Ps) ? null : {
          listedVariations: yC(ss),
          backgroundImage: (0, Es.k)(ss, (0, Es.e)(Ps)),
          badges: (0, ps.filterBadges)(Ps.badges),
          category: Ps.type,
          title: ts(Ps.title),
          variationTitle: Ps.variationTitle ? ts(Ps.variationTitle) : null,
          description: ts(Ps.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== Cs ? null !== (ks = Cs[ss]) && void 0 !== ks ? ks : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Ps.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Ps.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (os = Ps.canCreateCustomLobbies) || void 0 === os || os,
          countdownInformation: (0, ws.k)(ss)
        }
      }(kC.gameNameWithVariation, ys, gs)), [vC, kC.gameNameWithVariation, ys, gs]), [BC, cC] = (0, Ts.useState)(!1), [KC, RC] = (0, Ts.useState)(null), [iC, rC] = (0, Ts.useState)((() => Ls ? UC(Ls, gs) : gC)), QC = null !== lC && void 0 !== lC ? lC : iC, [IC] = (0, Ts.useState)(QC === gC), YC = (0, os.f)(QC.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: dC,
        recentlyPlayedCustomLobbies: eC
      } = (0, Ts.useMemo)((() => function(ss, Cs, ts, ks) {
        var os;
        const Es = ss => {
            const ts = (0, OC.p)(ss),
              ks = Cs.find((Cs => "custom" === Cs.type ? Cs.schematicId === ts : Cs.gameNameWithVariation === ss));
            return ks ? [...ks.recentLobbies] : []
          },
          Ps = (0, ps.getRecentGameNameWithVariationLobbiesKey)(ss),
          Os = null !== (os = hs.i.getItem(Ps)) && void 0 !== os ? os : [],
          zs = [...Es(ss), ...Os],
          xs = [];
        for (const hs of zs)(0, TC.z)(hs) && !xs.includes(hs) && xs.push(hs);
        let Ds = zs;
        if (ts) {
          const ss = Es("classic_worlds"),
            Cs = zs.filter((Cs => !ss.includes(Cs)));
          Ds = [...ss, ...Cs]
        }
        const qs = [],
          fs = !1 === ks ? [] : Ds;
        for (const hs of fs)(0, TC.z)(hs) || qs.includes(hs) || qs.push(hs);
        return {
          recentlyPlayedPublicLobbies: xs,
          recentlyPlayedCustomLobbies: qs
        }
      }(kC.gameNameWithVariation, Zs, QC.showWorldsInsteadOfCustomLobbies, QC.canCreateCustomLobbies)), [kC.gameNameWithVariation, Zs, QC.showWorldsInsteadOfCustomLobbies, QC.canCreateCustomLobbies]), [NC, mC] = (0, Ts.useState)(!0), [jC, st] = (0, Ts.useState)([]), [Ct, tt] = (0, Ts.useState)(null), [kt, ot] = (0, Ts.useState)("explore"), Et = (0, Ts.useRef)(!1), Pt = (0, Ts.useCallback)((ss => {
        (0, Ms.unstable_batchedUpdates)((() => {
          nC(ss), rC((Cs => ({
            ...UC(ss, gs),
            isFavourite: Cs.isFavourite
          })))
        }))
      }), [gs]);
      (0, Ts.useEffect)((() => {
        null === DC.c.get("gameEntrySource") && (0, DC.g)("gameInformationPageDirect")
      }), []);
      const Ot = (0, Ts.useRef)(null);
      (0, Ts.useEffect)((() => {
        const ss = ss => {
            Ot.current = ss.target instanceof Element ? ss.target.closest("a, button") : null
          },
          Cs = ss => {
            "Tab" === ss.key && (Ot.current = null)
          };
        return document.addEventListener("pointerdown", ss, !0), document.addEventListener("keydown", Cs, !0), () => {
          document.removeEventListener("pointerdown", ss, !0), document.removeEventListener("keydown", Cs, !0)
        }
      }), []), (0, us.c)("Enter", (ss => {
        const Cs = ss.target instanceof Element ? ss.target : null;
        if (ss.defaultPrevented || null !== Cs && void 0 !== Cs && Cs.closest("input, textarea, select")) return;
        const ts = null === Cs || void 0 === Cs ? void 0 : Cs.closest("a, button");
        ts && ts !== Ot.current || (ss.preventDefault(), wt())
      })), (0, ns.d)(CC.navigateToHomePage);
      const zt = dC.length > 0 || eC.length > 0,
        ht = dC[0],
        pt = !QC.useRejoinLastLobbyButton || 0 === dC.length,
        xt = vC && null === QC.ownerSocialPreviewWithoutLocation,
        Dt = is.getPlayerName() === (null === XC || void 0 === XC || null === (Cs = XC.owner) || void 0 === Cs ? void 0 : Cs.name),
        qt = null !== (ts = null === (Ps = QC.badges.find((ss => "event" === ss.type))) || void 0 === Ps ? void 0 : Ps.event) && void 0 !== ts ? ts : null,
        ft = pt ? Ds.h : Ds.c,
        Ht = function(ss, Cs, ts, ks) {
          const os = void 0 === Cs || ts ? null : ks("homePage:rejoinLobbyNumber", {
            number: Cs
          });
          return ss.length > 0 ? {
            target: ss,
            label: ks("general:join"),
            reserveLabel: os
          } : {
            target: Cs,
            label: null !== os && void 0 !== os ? os : ks("general:join"),
            reserveLabel: null
          }
        }(PC, ht, !pt, gs),
        Tt = (0, Rs.jsx)(xs.g, {
          tooltipInner: (0, Rs.jsx)("div", {
            children: gs("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Rs.jsx)(ft, {
            className: "GameInformationButton",
            padDefaultFocus: pt,
            showPress: !0,
            onClick: () => {
              wt()
            },
            children: (0, Rs.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [pt && (0, Rs.jsxs)(Rs.Fragment, {
                children: [(0, Rs.jsx)(Ys.c, {
                  name: "play"
                }), " "]
              }), gs("homePage:quickPlay")]
            })
          })
        });
      (0, Ts.useEffect)((() => {
        if (!vC || rs) return;
        let ss = !0;
        const Cs = (0, OC.p)(kC.gameNameWithVariation);
        return as.e.getGame(is, Cs).then((Cs => {
          ss && (Cs.takenDown ? RC({
            ownGame: Cs
          }) : Pt(Cs))
        })).catch((Cs => {
          const ts = null !== (0, as.k)(Cs);
          ts || console.error("Failed to get Custom Game information", Cs), ss && (ts ? RC({
            ownGame: null
          }) : (0, CC.navigateToHomePage)())
        })), as.e.getFavouriteGames(is).then((ts => {
          ss && rC((ss => ({
            ...ss,
            isFavourite: ts.includes(Cs)
          })))
        })).catch((Cs => {
          console.error("Failed to get favourite games", Cs), ss && cC(!0)
        })), () => {
          ss = !1
        }
      }), [vC, rs, kC.gameNameWithVariation, Pt, is]), (0, Ts.useEffect)((() => {
        null !== KC && ZC(gs, KC.ownGame)
      }), [KC, gs]);
      const Mt = !vC && null === lC;

      function wt(ss) {
        (0, bC.c)(), Qs((0, Xs.b)(kC.gameNameWithVariation, ss))
      }(0, Ts.useEffect)((() => {
        Mt && (0, CC.navigateToHomePage)()
      }), [Mt]), (0, Ts.useEffect)((() => {
        if (!1 === QC.canCreateCustomLobbies) return;
        let ss = !0;
        return null !== QC.showWorldsInsteadOfCustomLobbies && !1 === rs && (mC(!0), as.e.getFavouriteLobbies(is).then((ss => {
          tt(ss)
        })), as.e.getOpenCustomLobbies(is, {
          gameNameWithVariation: QC.showWorldsInsteadOfCustomLobbies ? "classic" : kC.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === kt,
          onlyFavouriteLobbies: "favourite" === kt
        }).then((Cs => {
          ss && (0, Ms.unstable_batchedUpdates)((() => {
            st(Cs), mC(!1)
          }))
        })).catch((Cs => {
          console.error("Failed to get open custom lobbies", Cs), ss && mC(!1)
        }))), () => {
          ss = !1
        }
      }), [rs, kC, kt, QC.showWorldsInsteadOfCustomLobbies, QC.canCreateCustomLobbies, is]);
      const Xt = (0, Ts.useCallback)((async ss => {
          try {
            if (!Ct) return;
            Ct.includes(ss) ? (as.e.unfavouriteLobby(is, ss), tt(Ct.filter((Cs => Cs !== ss)))) : (as.e.favouriteLobby(is, ss).catch((ss => {
              console.error("Failed to favourite lobby", ss)
            })), tt([...Ct, ss]))
          } catch (Cs) {
            console.error("Failed to like lobby", Cs)
          }
        }), [is, Ct]),
        At = (null === XC || void 0 === XC ? void 0 : XC.schematicId) === (0, OC.p)(ms.gameNameWithVariation) ? XC : null,
        St = At && (0, Ws.C)(ms.gameNameWithVariation, (ss => gs(ss)), At);
      (0, tC.i)(At && (0, Ws.x)(ms.gameNameWithVariation, At));
      const ut = ds.featureFlags.canUseCustomLobbies && !0 === QC.canCreateCustomLobbies,
        nt = (0, Rs.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, Rs.jsx)(Is, {
            gameNameWithVariation: kC.gameNameWithVariation
          })
        });
      return (0, Rs.jsx)(Rs.Fragment, {
        children: (0, Rs.jsxs)("article", {
          className: fs()("GameInformation", {
            GameInformationFadeIn: IC,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (qs = QC.countdownInformation) || void 0 === qs ? void 0 : qs.type)
          }),
          children: [St && (0, Rs.jsx)(As.c, {
            meta: St
          }), (0, Rs.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Rs.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Rs.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Rs.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Rs.jsx)("div", {
                  className: fs()("GameInformationTopBackgroundImage", Os.l),
                  style: (0, Os.i)(YC),
                  children: (0, Rs.jsx)(Os.e, {
                    image: YC
                  })
                })]
              }), (0, Rs.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Rs.jsx)(SC.d, {}), (0, Rs.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Rs.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Rs.jsxs)("div", {
                      className: fs()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: xt
                      }),
                      children: [QC.badges.map((ss => (0, Rs.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${ss.type}`,
                        children: (0, Rs.jsx)(Vs.d, {
                          badge: ss
                        })
                      }, ss.type))), vC && (0, Rs.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Rs.jsx)(ls.c, {
                          text: (0, ks.fb)({
                            type: "playerCrafted"
                          })
                        })
                      }), QC.category && (0, Rs.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Rs.jsx)(ls.c, {
                          text: [{
                            str: (0, ks.jb)(QC.category).toUpperCase()
                          }]
                        })
                      }), null !== QC.ccu && (0, Rs.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Rs.jsx)(Ys.c, {
                          name: "user"
                        }), (0, TC.J)(QC.ccu), " online"]
                      }), null !== QC.ownerSocialPreviewWithoutLocation && (0, Rs.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Rs.jsx)("span", {
                          children: "Made by"
                        }), (0, Rs.jsx)(cs.e, {
                          playerSocialPreview: {
                            ...QC.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), xt && (0, Rs.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Rs.jsx)("span", {
                          children: "Made by"
                        }), (0, Rs.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== QC.favourites && (null !== QC.isFavourite || vC && !BC) && (0, Rs.jsx)(Ds.w, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== Et.current && (Et.current = !0, null !== QC.isFavourite)) {
                              const ss = (0, OC.p)(kC.gameNameWithVariation);
                              let Cs;
                              QC.isFavourite ? (Cs = -1, as.e.unfavouriteGame(is, ss).catch((ss => {
                                console.error("Failed to get unfavourite game", ss)
                              })).finally((() => {
                                Et.current = !1
                              }))) : (Cs = 1, as.e.favouriteGame(is, ss).catch((ss => {
                                console.error("Failed to get favourite game", ss)
                              })).finally((() => {
                                Et.current = !1
                              }))), rC((ss => ({
                                ...ss,
                                isFavourite: !ss.isFavourite
                              }))), rC((ss => ({
                                ...ss,
                                favourites: ss.favourites + Cs
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Gs = QC.isFavourite) && void 0 !== Gs && Gs,
                        disabled: null === QC.isFavourite,
                        className: fs()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === QC.isFavourite
                        })
                      }, null === QC.isFavourite ? "pending" : "known"), vC && !xt && ds.featureFlags.useSocialFeatures && !Dt && (0, Rs.jsx)(GC.c, {
                        targetType: "customGame",
                        targetId: (0, OC.p)(kC.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (is.playerHasRank("developer") || is.playerHasRank("admin") && Dt) && (0, Rs.jsxs)(Ds.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Qs((0, pC.q)((0, hC.f)(kC.gameNameWithVariation, !0)))
                        },
                        children: [(0, Rs.jsx)(Ys.c, {
                          name: "star-christmas"
                        }), " ", gs("studio:viewInStudio")]
                      }), vC && is.playerHasRank("developer") && (0, Rs.jsxs)(Ds.c, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, MC.c)({
                            schematicId: (0, OC.p)(kC.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Rs.jsx)(Ys.c, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), vC && is.playerHasRank("developer") && (0, Rs.jsxs)(Ds.c, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          oC.NotificationProvider.showCustomPopup({
                            body: () => (0, Rs.jsx)(AC, {
                              schematicId: (0, OC.p)(kC.gameNameWithVariation),
                              gameName: QC.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Rs.jsx)(Ys.c, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (Fs = QC.countdownInformation) || void 0 === Fs ? void 0 : Fs.type) && (0, Rs.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Rs.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Rs.jsx)(vs.d, {
                            toTime: QC.countdownInformation.countdownToTime
                          })]
                        }), (0, Rs.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: QC.countdownInformation.previewText
                        })]
                      })]
                    }, xt ? "pending" : "shown"), (0, Rs.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Rs.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Rs.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [QC.title, " ", QC.variationTitle && (null === (Bs = fC.d[kC.gameNameWithVariation]) || void 0 === Bs ? void 0 : Bs.variationThumbnailUseBigRatio) && (0, Rs.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: QC.variationTitle
                          })]
                        })
                      }), QC.listedVariations && QC.listedVariations.length > 1 && (0, Rs.jsx)("div", {
                        className: fs()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (bs = fC.d[kC.gameNameWithVariation]) || void 0 === bs ? void 0 : bs.variationThumbnailUseBigRatio
                        }),
                        children: QC.listedVariations.map((ss => {
                          var Cs, ts;
                          return (0, Rs.jsxs)(JC, {
                            variation: ss,
                            isSelected: kC.gameNameWithVariation === ss,
                            children: [null !== ys && (0, Rs.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Rs.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Rs.jsx)(Ys.c, {
                                  name: "user"
                                }), " ", (0, TC.J)(null !== (Cs = ys[ss]) && void 0 !== Cs ? Cs : 0)]
                              })
                            }), (0, Rs.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: gs(null !== (ts = fC.d[ss].variationTitle) && void 0 !== ts ? ts : fC.d[ss].title)
                            }), (0, Rs.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, ps.filterBadges)(fC.d[ss].badges).map((ss => (0, Rs.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + ss.type,
                                children: (0, Rs.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Rs.jsx)(Vs.d, {
                                    badge: ss
                                  })
                                })
                              }, ss.type)))
                            })]
                          }, ss)
                        }))
                      })]
                    }), QC.description && (0, Rs.jsx)("p", {
                      className: "GameInformationDescription",
                      children: QC.description
                    })]
                  }), (0, Rs.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Rs.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!pt && (0, Rs.jsx)(xs.g, {
                        tooltipInner: (0, Rs.jsx)("div", {
                          children: gs("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Rs.jsx)(Ds.h, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            wt(ht)
                          },
                          children: (0, Rs.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Rs.jsx)(Ys.c, {
                              name: "play"
                            }), " ", gs("homePage:rejoinLobbyNumber", {
                              number: ht
                            })]
                          })
                        })
                      }), pt && Tt]
                    }), (0, Rs.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!pt && Tt, (0, Rs.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Rs.jsx)(Ys.c, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Rs.jsx)(Hs.c, {
                          className: "JoinLobbyInput",
                          placeholderText: gs("homePage:lobbyName"),
                          maxLength: TC.F,
                          domRef: wC,
                          onValueChange: ss => {
                            ss = (0, TC.jb)(ss), HC(ss)
                          },
                          onEnter: () => {
                            wt(Ht.target)
                          }
                        }), (0, Rs.jsx)(Ds.c, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            wt(Ht.target)
                          },
                          children: (0, Rs.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Rs.jsx)("span", {
                              children: Ht.label
                            }), null !== Ht.reserveLabel && (0, Rs.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: Ht.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Rs.jsxs)("section", {
                      className: fs()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !zt
                      }),
                      children: [(0, Rs.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Rs.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Rs.jsx)(Ys.c, {
                            name: "clock-rotate-left"
                          }), zt && (0, Rs.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: gs("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Rs.jsx)(aC.c, {
                        lobbyGroups: [dC, eC],
                        onLobbyClick: ss => {
                          wt(ss)
                        },
                        keyPrefix: kC.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), QC.description && (0, Rs.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: QC.description
              }), null !== qt && (0, Rs.jsx)(Us, {
                eventName: qt,
                children: WC && !vC && (0, Rs.jsx)(Ts.Suspense, {
                  fallback: null,
                  children: (0, Rs.jsx)(WC, {
                    gameNameWithVariation: kC.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), WC && null === qt && !vC && (0, Rs.jsx)(Ts.Suspense, {
                fallback: null,
                children: (0, Rs.jsx)(WC, {
                  gameNameWithVariation: kC.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), ut && (0, Rs.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Rs.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Rs.jsxs)("div", {
                  className: fs()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === QC.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === QC.showWorldsInsteadOfCustomLobbies && (0, Rs.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Rs.jsx)(Ys.c, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Rs.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Rs.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), gs("game:worlds")]
                    })]
                  }), !1 === QC.showWorldsInsteadOfCustomLobbies && (0, Rs.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Rs.jsx)(Ys.c, {
                      name: "joystick"
                    }), (0, Rs.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Rs.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), gs("homePage:customLobbies")]
                    })]
                  }), (0, Rs.jsx)(Ds.P, {
                    onClick: () => {
                      ot("explore")
                    },
                    active: "explore" === kt,
                    children: gs("general:explore")
                  }), (0, Rs.jsx)(Ds.P, {
                    onClick: () => {
                      ot("favourite")
                    },
                    active: "favourite" === kt,
                    children: gs("homePage:favouriteLobbies")
                  }), (0, Rs.jsx)(Ds.P, {
                    onClick: () => {
                      ot("owned")
                    },
                    active: "owned" === kt,
                    children: gs("homePage:ownedLobbies")
                  })]
                }), (0, Rs.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Rs.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Rs.jsx)(uC.e, {
                      label: "Create",
                      onClick: () => {
                        oC.NotificationProvider.showCustomPopup({
                          body: ss => (0, Rs.jsx)(EC.CreateCustomLobby, {
                            gameNameWithVariation: kC.gameNameWithVariation,
                            close: ss
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === NC && (0, Rs.jsx)(uC.l, {}), !1 === NC && (0, Rs.jsx)(VC, {
                      customLobbies: jC,
                      favouriteLobbies: Ct,
                      toggleLikeLobby: Xt,
                      showReport: ds.featureFlags.useSocialFeatures && "owned" !== kt
                    })]
                  }), nt]
                })]
              })
            })]
          }), !ut && nt]
        })
      })
    }

    function JC(ss) {
      let {
        variation: Cs,
        isSelected: ts,
        children: ks
      } = ss;
      const zs = fC.d[Cs],
        ps = (0, Es.k)(Cs, (0, Es.o)(zs)),
        xs = (0, os.f)(ps),
        Ds = (0, Ps.f)([(0, Es.i)(Cs, (0, Es.e)(zs))]);
      return (0, Rs.jsxs)(CC.LinkPreserveSearch, {
        to: (0, Ws.x)(Cs),
        replace: !0,
        className: fs()("GameInformationVariation", Os.l, {
          SelectedGameInformationVariation: ts
        }),
        onClick: ss => {
          if (!(0, kC.b)(ss)) return;
          const ts = (0, ws.m)(Cs);
          hs.i.setItem(ts, Cs)
        },
        onMouseEnter: Ds.start,
        onMouseLeave: Ds.cancel,
        onFocus: Ds.start,
        onBlur: Ds.cancel,
        style: (0, Os.i)(xs),
        children: [(0, Rs.jsx)(Os.e, {
          image: xs
        }), ks]
      })
    }
  },
  8418: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ws
    });
    var ks = ts(49),
      os = ts(1766),
      Es = ts(1824),
      Ps = ts(2693),
      Os = ts(1343),
      zs = ts(1778),
      hs = ts(1649),
      ps = ts(1679),
      xs = ts(1325),
      Ds = ts.n(xs),
      qs = ts(8410),
      fs = ts(1516);

    function Hs(ss) {
      let {
        info: Cs,
        className: ts
      } = ss;
      const {
        statusText: ks,
        rowText: os
      } = (0, qs.d)();
      return (0, fs.jsxs)("div", {
        className: Ds()("GameApprovalInfoDetails", ts),
        children: [(0, fs.jsxs)("div", {
          className: Ds()("GameApprovalInfoSummary", Cs.overallPassed ? "Passed" : "Failed"),
          children: [(0, fs.jsx)(ps.c, {
            name: Cs.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, fs.jsx)("span", {
            children: ks(Cs.status)
          })]
        }), Cs.rows.length > 0 && (0, fs.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: Cs.rows.map((ss => {
            const {
              label: Cs,
              value: ts
            } = os(ss);
            return (0, fs.jsxs)("div", {
              className: Ds()("GameApprovalInfoRow", ss.passed ? "Passed" : "Failed"),
              children: [(0, fs.jsx)(ps.c, {
                name: ss.passed ? "check" : "xmark"
              }), (0, fs.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, fs.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: Cs
                }), null !== ts && (0, fs.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: ts
                })]
              })]
            }, ss.kind)
          }))
        })]
      })
    }
    var Ts = ts(1428),
      Ms = ts(1636);

    function ws(ss) {
      Ms.NotificationProvider.showCustomPopup({
        body: () => (0, fs.jsx)(Xs, {
          ...ss
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function Xs(ss) {
      let {
        schematicId: Cs,
        canOverride: ts,
        onApprovalChanged: xs
      } = ss;
      const {
        t: Ds
      } = (0, Ts.F)(), {
        userContext: qs
      } = (0, Os.b)(), Ms = (0, Ps.e)(), [ws, Xs] = (0, ks.useState)(null), [As, Ss] = (0, ks.useState)(null), [us, ns] = (0, ks.useState)(!1), vs = (0, ks.useCallback)((() => {
        Ss(null), Es.e.getGameApprovalInfo(qs, Cs).then((ss => {
          Ms.current && Xs(ss)
        })).catch((ss => {
          console.error("Failed to get game approval info", ss), Ms.current && Ss(Ds("studio:approvalLoadFailed"))
        }))
      }), [qs, Cs, Ms, Ds]);
      (0, ks.useEffect)((() => {
        vs()
      }), [vs]);
      const ls = ss => {
        us || (ns(!0), Es.e.setGameApproval(qs, Cs, ss).then((() => {
          null === xs || void 0 === xs || xs(), Ms.current && vs()
        })).catch((ss => {
          console.error("Failed to set game approval", ss)
        })).finally((() => {
          Ms.current && ns(!1)
        })))
      };
      return (0, fs.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, fs.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: Ds("studio:approvalTitle")
        }), !ws && !As && (0, fs.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, fs.jsx)(zs.b, {})
        }), As && (0, fs.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: As
        }), ws && (0, fs.jsxs)(fs.Fragment, {
          children: [(0, fs.jsx)(Hs, {
            info: ws
          }), ts && (0, fs.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== ws.manualOverride && (0, fs.jsx)(hs.g, {
              tooltipInner: (0, fs.jsx)("div", {
                children: Ds("studio:approvalApproveTooltip")
              }),
              children: (0, fs.jsxs)(os.h, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ls(!0)
                },
                disabled: us,
                children: [(0, fs.jsx)(ps.c, {
                  name: "check"
                }), " ", Ds("studio:approvalApprove")]
              })
            }), !1 !== ws.manualOverride && (0, fs.jsx)(hs.g, {
              tooltipInner: (0, fs.jsx)("div", {
                children: Ds("studio:approvalDenyTooltip")
              }),
              children: (0, fs.jsxs)(os.H, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ls(!1)
                },
                disabled: us,
                children: [(0, fs.jsx)(ps.c, {
                  name: "xmark"
                }), " ", Ds("studio:approvalDeny")]
              })
            }), null !== ws.manualOverride && (0, fs.jsx)(hs.g, {
              tooltipInner: (0, fs.jsx)("div", {
                children: Ds("studio:approvalClearOverrideTooltip")
              }),
              children: (0, fs.jsxs)(os.c, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  ls(null)
                },
                disabled: us,
                children: [(0, fs.jsx)(ps.c, {
                  name: "arrows-rotate"
                }), " ", Ds("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8410: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      d: () => Ps
    });
    var ks = ts(404),
      os = ts(1428);
    const Es = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Ps() {
      const {
        t: ss,
        selectedLanguage: Cs
      } = (0, os.F)();
      return {
        statusText: Cs => ss(Es[Cs]),
        rowText: ts => {
          const Es = (ss, ts) => (0, ks.nb)((0, os.q)(Cs.code, ss), 0, ts),
            Ps = (Cs, ts) => null === ts ? Cs : ss("studio:approvalWithMinDays", {
              value: Cs,
              days: ts
            });
          switch (ts.kind) {
            case "ownerAccountAge": {
              const Cs = ts.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: ss("studio:approvalAccountAgeLabel"),
                value: Ps(ss(Cs, {
                  age: Es(Cs, ts.accountAgeMs)
                }), ts.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: ss("studio:approvalSinceUnbannedLabel"), value: Ps(Es("studio:approvalSinceUnbannedLabel", ts.sinceMs), ts.minDays)
              };
            case "reportHold": {
              const {
                detail: Cs
              } = ts;
              if (null === Cs) return {
                label: ss("studio:approvalUnderInvestigation"),
                value: null
              };
              const ks = Cs.weightedReporters.toFixed(1),
                os = Cs.threshold.toFixed(1),
                Ps = ss("studio:approvalReportHoldLabel", {
                  hours: Cs.windowHours
                });
              if (null === Cs.heldUntil) return {
                label: Ps,
                value: ss("studio:approvalReportHoldValue", {
                  weightedReporters: ks,
                  threshold: os
                })
              };
              const Os = "studio:approvalReportHoldValueHeld";
              return {
                label: Ps,
                value: ss(Os, {
                  weightedReporters: ks,
                  threshold: os,
                  time: Es(Os, Cs.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function Os(ss) {
      return null === ss.manualOverride && ss.rows.some((ss => "reportHold" === ss.kind && !ss.passed))
    }
  },
  36619: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es
    });
    var ks = ts(49),
      os = ts(5368);

    function Es() {
      const [ss, Cs] = (0, ks.useState)(!1);
      return (0, ks.useLayoutEffect)((() => {
        let ss = !0;
        return (0, os.e)().then((() => {
          ss && Cs(!0)
        })), () => {
          ss = !1
        }
      }), []), ss
    }
  },
  11161: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ts,
      g: () => Ms
    });
    var ks = ts(692),
      os = ts(831),
      Es = ts(717),
      Ps = ts(1300),
      Os = ts(380),
      zs = ts(2347),
      hs = ts(3730),
      ps = ts(1824),
      xs = ts(1636),
      Ds = ts(1350),
      qs = ts(11156),
      fs = ts(1839),
      Hs = ts(1870);

    function Ts(ss, Cs) {
      const ts = !0 === Cs.debugResult.gameRefused,
        Es = ts || Cs.code === ks.j.REQUEST_TO_MATCHMAKING ? (0, qs.o)(Cs.message) : null;
      if (null !== Es) return Ss(ss, ss((0, qs.v)(Es)), ss(qs.s[Es])), !0;
      if (ts) return async function(ss) {
        const {
          gameNameWithVariation: Cs,
          lobbyName: ts,
          shownLobbyName: ks
        } = zs.gameBridge.latest("connectedGame"), os = "classic" === Cs && (0, Os.x)(ts) ? ks : await (0, hs.h)(ss, Cs, ts);
        return "" !== os ? ss("general:cantJoinGame", {
          game: os
        }) : ss("general:cantJoinThisGame")
      }(ss).then((ts => {
        Ss(ss, ts, Cs.message)
      })), !0;
      const {
        joinFailure: Ps
      } = Cs.debugResult, ps = "refused" === (null === Ps || void 0 === Ps ? void 0 : Ps.at) ? Ps.code : null;
      return ps === os.b.reviewLobbyEmpty.code ? (Ss(ss, ss("general:cantJoinThisGame"), os.b.reviewLobbyEmpty.text), !0) : ps === os.b.schematicNotPublished.code ? (async function(ss, Cs) {
        const ts = ws(),
          ks = await As(ts);
        if (null === ks || ks.gamePublished || !await async function(ss) {
            const Cs = await Ds.userContextManager.getCurrentUserContext();
            return !Cs.playerHasRank("developer") || Cs.getPlayerName() === ss.owner.name
          }(ks)) return void Ss(ss, ss("general:cantJoinThisGame"), Cs);
        await Xs(ss, "rocket-launch", ss("studio:gameNotPublishedTitle", {
          game: ks.name
        }), ss("studio:publishInStudio"), ts)
      }(ss, Cs.message), !0) : (ps === os.b.schematicBanned.code || ps === os.b.customGameTakenDown.code) && (As(ws()).then((Cs => {
        Ms(ss, Cs)
      })), !0)
    }

    function Ms(ss, Cs) {
      !0 !== (null === Cs || void 0 === Cs ? void 0 : Cs.takenDown) ? Ss(ss, ss("general:cantJoinThisGame"), os.b.customGameTakenDown.text) : Xs(ss, "lock", ss("studio:gameTakenDownTitle", {
        game: Cs.name
      }), ss("studio:viewInStudio"), Cs.schematicId)
    }

    function ws() {
      return (0, Es.p)(zs.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Xs(ss, Cs, ts, ks, os) {
      !0 === await xs.NotificationProvider.showPromptPopup({
        icon: Cs,
        title: ts,
        confirmText: ks,
        cancelText: ss("general:cancel")
      }).getResult() && (0, fs.navigatePreserveSearch)((0, Hs.q)((0, Ps.b)(os), "manage"))
    }
    async function As(ss) {
      try {
        return await ps.e.getGame(await Ds.userContextManager.getCurrentUserContext(), ss, !0)
      } catch (Cs) {
        return (0, ps.g)(Cs) || console.error(`Failed to get game ${ss}`, Cs), null
      }
    }

    function Ss(ss, Cs, ts) {
      xs.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Cs,
        subtitle: ts,
        confirmText: ss("general:ok"),
        cancelText: ""
      })
    }
  },
  11156: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      f: () => zs,
      i: () => Ps,
      m: () => ps,
      o: () => xs,
      s: () => qs,
      v: () => Ds
    });
    var ks = ts(831),
      os = ts(6071);

    function Es(ss) {
      return Ps(ss) === ks.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ps(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const Os = new Set([ks.b.failedConnectionArgs.code, ks.b.failedConnectionArgs2.code, ks.b.failedConnectionArgs4.code, ks.b.failedConnectionArgs5.code]);

    function zs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Os.has(ss.code)
    }
    let hs = 0;

    function ps() {
      return hs++, 1 === hs ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function xs(ss) {
      var Cs;
      return null !== (Cs = Object.keys(os.e).find((Cs => os.e[Cs] === ss))) && void 0 !== Cs ? Cs : null
    }

    function Ds(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const qs = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39272: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      g: () => ks
    });
    const ks = "skyblockSkills",
      os = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);