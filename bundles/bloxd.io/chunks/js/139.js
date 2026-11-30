export const id = 139;
export const ids = [139, 720];
export const modules = {
  38338: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => qQ
    });
    var Ts = fs(340),
      ws = fs(5045),
      Ds = fs(5101),
      Ks = fs(5082),
      ls = fs(5080),
      Fs = fs(1260),
      vs = fs(34),
      Us = fs(1921),
      Hs = fs(1531),
      as = fs(1602),
      Bs = fs(1165),
      Os = fs.n(Bs),
      As = fs(1839),
      Ms = fs(53),
      ys = fs(73),
      es = fs(3403),
      ns = fs(1481),
      Ns = fs(1777),
      cs = fs(1183),
      Gs = fs(4900),
      Cs = fs(5604),
      ks = fs(3763),
      hs = fs(2118),
      Zs = fs(5038),
      Ls = fs(1929),
      ds = fs(1653),
      ts = fs(3284),
      rs = fs(1491),
      us = fs(3814),
      Is = fs(4408),
      ps = fs(1357);
    const xs = 15e3,
      qs = 2500;

    function ms(ss) {
      var Qs;
      let {
        eventName: fs
      } = ss;
      const {
        t: Ts
      } = (0, Fs.D)(), ws = Ls.f[fs], [Ds, Ks] = (0, Ms.useState)((() => Date.now() >= ws.endsAt.getTime())), [ls, vs] = (0, Ms.useState)("overall"), Us = function(ss, Qs) {
        const {
          userContext: fs,
          isUserContextUpdating: Ts
        } = (0, cs.e)(), ws = `${ss}:${Qs}`, [Ds, Ks] = (0, Ms.useState)({
          requestKey: ws,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Ms.useEffect)((() => {
          if (Ts) return;
          let Ds, ls = !1;
          const Fs = async () => {
            if ("visible" === document.visibilityState) try {
              const Ts = await ds.c.getGameEventLeaderboard(fs, {
                event: ss,
                scope: Qs
              });
              ls || Ks({
                requestKey: ws,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Ts
                }
              })
            } catch {
              ls || Ks((ss => ss.requestKey === ws && "loaded" === ss.leaderboard.status ? ss : {
                requestKey: ws,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            ls || (Ds = setTimeout(Fs, xs))
          };
          return Fs(), () => {
            ls = !0, clearTimeout(Ds)
          }
        }), [ss, Qs, ws, fs, Ts]), Ds.requestKey === ws ? Ds.leaderboard : {
          status: "loading"
        }
      }(fs, ls), Hs = function(ss) {
        const Qs = (0, Ms.useRef)(null),
          fs = (0, Ms.useRef)(0),
          Ts = (0, Ms.useRef)(),
          [ws, Ds] = (0, Ms.useState)({});
        return (0, Ms.useEffect)((() => {
          const ws = null === ss || void 0 === ss ? void 0 : ss.entries;
          if (!ws) return;
          const Ks = new Map(ws.map((ss => [ss.player.name, ss.value]))),
            ls = Qs.current;
          if (Qs.current = Ks, null === ls) return;
          const Fs = {};
          for (const [ss, Qs] of Ks) {
            const Ts = ls.get(ss);
            void 0 !== Ts && Qs > Ts && (Fs[ss] = {
              amount: Qs - Ts,
              key: fs.current++
            })
          }
          0 !== Object.keys(Fs).length && (Ds(Fs), clearTimeout(Ts.current), Ts.current = setTimeout((() => {
            Ds({})
          }), qs))
        }), [ss]), (0, Ms.useEffect)((() => () => {
          clearTimeout(Ts.current)
        }), []), ws
      }("loaded" === Us.status ? Us.leaderboard : null), as = function(ss) {
        const [Qs, fs] = (0, Ms.useState)(null), Ts = "loaded" === ss.status ? ss.leaderboard.goalProgress : void 0;
        return (0, Ms.useEffect)((() => {
          Ts && fs(Ts)
        }), [Ts]), Qs
      }(Us), Bs = ts.c[`profileEffect_${ws.prizePack}`];
      if (Ds) return null;
      const As = "loaded" === Us.status ? Us.leaderboard : null,
        ys = null !== (Qs = null === As || void 0 === As ? void 0 : As.entries) && void 0 !== Qs ? Qs : null,
        es = null !== As && void 0 !== As && As.own && null !== ys && !ys.some((ss => ss.isOwn)) ? As.own : null;
      return (0, ps.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, ps.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, ps.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, ps.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, ps.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, ps.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Ts("gameEvents:live")]
              }), (0, ps.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Ts("gameEvents:endsIn"), (0, ps.jsx)(ks.d, {
                  toTime: ws.endsAt,
                  onReachEndOfCountdown: () => {
                    Ks(!0)
                  }
                })]
              })]
            }), (0, ps.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Ts(ws.titleKey)
            }), (0, ps.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, ps.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [Bs && (0, ps.jsx)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: (0, ps.jsx)(Bs, {})
                }), (0, ps.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, ps.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Ts("gameEvents:prize")
                  }), (0, ps.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Ts(ws.prizeNameKey)
                  })]
                })]
              }), (0, ps.jsx)(is, {
                event: ws,
                progress: as
              })]
            })]
          }), (0, ps.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, ps.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, ps.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Ts(ws.leaderboard.titleKey)
              }), (0, ps.jsx)(Is.c, {
                ariaLabel: Ts("gameEvents:leaderboardScope"),
                options: Ls.c.map((ss => ({
                  value: ss,
                  label: Ts(`gameEvents:${ss}Scope`)
                }))),
                value: ls,
                onChange: vs
              })]
            }), "loading" === Us.status && (0, ps.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, ps.jsx)(rs.c, {})
            }), ("unavailable" === Us.status || "loaded" === Us.status && null === ys) && (0, ps.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Ts("gameEvents:leaderboardUnavailable")
            }), null !== ys && 0 === ys.length && (0, ps.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Ts("friends" === ls ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== ys && ys.length > 0 && (0, ps.jsx)("ol", {
              className: "GameEventPanelRows",
              children: ys.map((ss => {
                const Qs = Hs[ss.player.name];
                return (0, ps.jsxs)("li", {
                  className: Os()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ss.isOwn,
                    GameEventPanelRowTop: ss.rank <= 3
                  }),
                  children: [(0, ps.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ss.rank]
                  }), (0, ps.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, ps.jsx)(us.e, {
                      playerSocialPreview: {
                        ...ss.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Qs && (0, ps.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Qs.amount.toLocaleString()]
                  }, Qs.key), (0, ps.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ss.value.toLocaleString()
                  })]
                }, ss.player.name)
              }))
            }), es && (0, ps.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, ps.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", es.rank.toLocaleString()]
              }), (0, ps.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Ts("gameEvents:yourPlace")
              }), (0, ps.jsx)("span", {
                className: "GameEventPanelScore",
                children: es.value.toLocaleString()
              })]
            })]
          })]
        })
      })
    }

    function is(ss) {
      let {
        event: Qs,
        progress: fs
      } = ss;
      const {
        t: Ts
      } = (0, Fs.D)(), ws = null !== fs && Qs.prizeGoals.some(((ss, Qs) => fs[Qs] >= ss.target));
      return (0, ps.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, ps.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Ts(ws ? "gameEvents:prizeEarned" : "gameEvents:goalsHeading")
        }), (0, ps.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Qs.prizeGoals.map(((ss, Qs) => {
            const ws = null === fs ? null : Math.min(fs[Qs], ss.target);
            return (0, ps.jsxs)(Ms.Fragment, {
              children: [Qs > 0 && (0, ps.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Ts("gameEvents:goalsOr")
              }), (0, ps.jsxs)("div", {
                className: Os()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: ws === ss.target
                }),
                children: [(0, ps.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Ts(ss.labelKey)
                }), (0, ps.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, ps.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== ws && void 0 !== ws ? ws : 0) / ss.target * 100 + "%"
                    }
                  }), null !== ws && (0, ps.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [ws.toLocaleString(), " / ", ss.target.toLocaleString()]
                  })]
                })]
              })]
            }, ss.board)
          }))
        })]
      })
    }
    var Vs = fs(1704),
      Es = fs(1766),
      zs = fs(1155),
      Ys = fs(827),
      gs = fs(5021);

    function bs(ss) {
      let {
        gameNameWithVariation: Qs
      } = ss;
      const fs = (0, Vs.H)(Qs),
        [Ts, ws] = (0, Ms.useState)(null);
      if ((0, Ms.useEffect)((() => {
          if (!fs) return;
          let ss = !0;
          return (0, Es.k)(fs).then((Qs => {
            ss && ws(Qs)
          })).catch((ss => {
            console.error(`Failed to load the page copy for ${fs.name}`, ss)
          })), () => {
            ss = !1
          }
        }), [fs]), !fs || !Ts || Ts.name !== fs.name) return null;
      const Ds = (0, Es.g)(Ts),
        Ks = new Set((0, zs.c)((0, Ys.m)()).map((ss => (0, Vs.w)(ss)))),
        ls = Ts.similarGames.filter((ss => Ks.has((0, Vs.w)(ss))));
      return (0, ps.jsx)("div", {
        className: "GamePageContent",
        children: (0, ps.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, ps.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, ps.jsx)("h2", {
              children: Ds.whatIs
            }), Ts.whatIs.map((ss => (0, ps.jsx)("p", {
              children: ss
            }, ss)))]
          }), (0, ps.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, ps.jsx)("h2", {
              children: Ds.howToPlay
            }), Ts.howToPlay.map((ss => (0, ps.jsx)("p", {
              children: ss
            }, ss)))]
          }), (0, ps.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, ps.jsx)("h2", {
              children: Ds.features
            }), (0, ps.jsx)("ul", {
              children: Ts.features.map((ss => (0, ps.jsx)("li", {
                children: ss
              }, ss)))
            })]
          }), (0, ps.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, ps.jsx)("h2", {
              children: Ds.tips
            }), (0, ps.jsx)("ul", {
              children: Ts.tips.map((ss => (0, ps.jsx)("li", {
                children: ss
              }, ss)))
            })]
          }), (0, ps.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, ps.jsx)("h2", {
              children: Ds.faq
            }), Ts.faq.map((ss => {
              let {
                question: Qs,
                answer: fs
              } = ss;
              return (0, ps.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, ps.jsx)("h3", {
                  children: Qs
                }), (0, ps.jsx)("p", {
                  children: fs
                })]
              }, Qs)
            }))]
          }), ls.length > 0 && (0, ps.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, ps.jsx)("h2", {
              children: Ds.similarGames
            }), (0, ps.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: ls.map((ss => (0, ps.jsx)("li", {
                children: (0, ps.jsx)(gs.d, {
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
    var Ws = fs(1500),
      Xs = fs(101),
      Rs = fs(1192),
      Ps = fs(35801),
      os = fs(1800),
      Ss = fs(1685),
      sQ = fs(1672),
      QQ = fs(1773),
      fQ = fs(1611),
      TQ = fs(1521),
      wQ = fs(38347),
      DQ = fs(1314),
      KQ = fs(1132),
      lQ = fs(351),
      FQ = fs(1146),
      vQ = fs(1702),
      UQ = fs(10373),
      HQ = fs(20),
      aQ = fs(3681),
      BQ = fs(869),
      OQ = fs(1303),
      AQ = fs(7653),
      MQ = fs(5023);

    function yQ(ss) {
      let {
        preview: Qs,
        isBroken: fs
      } = ss;
      const Ts = null === Qs ? null : (0, Ds.d)(Qs, "small"),
        Ks = (0, ws.i)(null !== Ts && void 0 !== Ts ? Ts : Ds.n);
      return null === Qs ? (0, ps.jsx)("div", {
        className: Os()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: fs
        }),
        children: (0, ps.jsx)(Ws.e, {
          name: fs ? "triangle-exclamation" : "star"
        })
      }) : (0, ps.jsx)("div", {
        className: Os()("FeaturedGamesPopupSlotThumbnail", ls.f),
        style: (0, ls.d)(Ks),
        role: "img",
        "aria-label": Qs.name,
        children: (0, ps.jsx)(ls.b, {
          image: Ks
        })
      })
    }

    function eQ(ss) {
      let {
        schematicId: Qs,
        gameName: fs
      } = ss;
      const {
        userContext: ws
      } = (0, cs.e)(), Ds = (0, MQ.b)(), [Ks, ls] = (0, Ms.useState)(null), [Fs, vs] = (0, Ms.useState)(null), [Us, Hs] = (0, Ms.useState)(!1), Bs = (0, Ms.useCallback)((() => {
        vs(null), ds.c.getFeaturedGames(ws).then((ss => {
          Ds.current && ls(ss.slots)
        })).catch((ss => {
          console.error("Failed to get featured games", ss), Ds.current && vs("Failed to load featured games")
        }))
      }), [ws, Ds]);
      (0, Ms.useEffect)((() => {
        Bs()
      }), [Bs]);
      const Os = (ss, Qs) => {
        Us || (Hs(!0), ds.c.setFeaturedGame(ws, ss, Qs).then((() => {
          Ds.current && Bs()
        })).catch((ss => {
          console.error("Failed to set featured game", ss), Ds.current && vs("Failed to update the featured slot")
        })).finally((() => {
          Ds.current && Hs(!1)
        })))
      };
      return (0, ps.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, ps.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !Ks && !Fs && (0, ps.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, ps.jsx)(rs.c, {})
        }), Fs && (0, ps.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: Fs
        }), Ks && (0, ps.jsxs)(ps.Fragment, {
          children: [(0, ps.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: Ks.map((ss => {
              const fs = ss.schematicId === Qs,
                ws = null === ss.schematicId,
                {
                  categoryGroup: Ds
                } = Ts.X[ss.slotId];
              return (0, ps.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, ps.jsx)(yQ, {
                  preview: ss.preview,
                  isBroken: !ws
                }), (0, ps.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, ps.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, Ts.Db)(Ds), " \xb7 position", " ", (0, Ts.$)(ss.slotId, Ts.cc) + 1, " of", " ", (0, Ts.ac)(Ds, Ts.cc)]
                  }), ws && (0, ps.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !ws && null !== ss.preview && (0, ps.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: ss.preview.name
                  }), !ws && null === ss.preview && (0, ps.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, ps.jsx)(Ws.e, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, ps.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [ws && (0, ps.jsxs)(as.v, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Os(ss.slotId, Qs)
                    },
                    disabled: Us,
                    children: [(0, ps.jsx)(Ws.e, {
                      name: "star"
                    }), " Feature here"]
                  }), !ws && !fs && (0, ps.jsxs)(as.P, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Os(ss.slotId, Qs)
                    },
                    disabled: Us,
                    children: [(0, ps.jsx)(Ws.e, {
                      name: "star"
                    }), " Replace"]
                  }), !ws && (0, ps.jsxs)(as.J, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Os(ss.slotId, null)
                    },
                    disabled: Us,
                    children: [(0, ps.jsx)(Ws.e, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, ss.slotId)
            }))
          }), (0, ps.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var nQ = fs(5781),
      NQ = fs(5641),
      cQ = fs(4924);
    const GQ = 8,
      jQ = 12;

    function CQ(ss) {
      let {
        customLobbies: Qs,
        favouriteLobbies: fs,
        toggleLikeLobby: Ts,
        showReport: ws
      } = ss;
      const [Ds, Ks] = (0, Ms.useState)(GQ);
      return (0, Ms.useEffect)((() => {
        if (Ds >= Qs.length) return;
        let ss = !0;
        return (0, cQ.g)().then((() => {
          ss && Ks(Ds + jQ)
        })), () => {
          ss = !1
        }
      }), [Ds, Qs.length]), (0, ps.jsx)(ps.Fragment, {
        children: Qs.slice(0, Ds).map((ss => (0, ps.jsx)(NQ.f, {
          customLobby: ss,
          favouriteLobbies: fs,
          toggleLikeLobby: Ts,
          showReport: ws
        }, ss.name)))
      })
    }
    var kQ = fs(5643),
      hQ = fs(5658),
      ZQ = fs(5614),
      LQ = fs(5122),
      dQ = fs(5746),
      tQ = fs(10342);
    var JQ = fs(208);
    const rQ = {
      skyblock: [fs(38379).b]
    };
    var uQ = fs(641);
    const IQ = {
      listedVariations: null,
      backgroundImage: Ds.n,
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

    function pQ(ss, Qs) {
      const fs = BQ.f[ss.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Ds.d)(ss, "large"),
        badges: [],
        category: ss.gameCategory,
        title: void 0 !== (null === fs || void 0 === fs ? void 0 : fs.title) ? Qs(fs.title) : ss.name,
        variationTitle: null,
        description: void 0 !== (null === fs || void 0 === fs ? void 0 : fs.description) ? Qs(fs.description) : ss.description,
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

    function xQ(ss) {
      var Qs, fs, Ts;
      return null !== (Qs = null !== (fs = (0, JQ.j)() ? function(ss) {
        for (const [Qs, fs] of Object.entries(rQ)) {
          const Ts = [Qs, ...fs.map((ss => (0, lQ.ic)(Qs, ss)))];
          if (Ts.includes(ss)) return Ts
        }
        return null
      }(ss) : null) && void 0 !== fs ? fs : null === (Ts = BQ.b[ss]) || void 0 === Ts ? void 0 : Ts.listedVariations) && void 0 !== Qs ? Qs : null
    }

    function qQ() {
      const {
        gameNameWithVariation: ss
      } = (0, Ss.B)();
      if ((0, Ms.useEffect)(LQ.o, []), ss && (0, DQ.u)(ss)) return (0, ps.jsx)(mQ, {
        urlId: ss
      }, ss);
      const Qs = ss && (0, KQ.i)(ss) ? ss : "firstParty";
      return (0, ps.jsx)(VQ, {}, Qs)
    }

    function mQ(ss) {
      let {
        urlId: Qs
      } = ss;
      const {
        t: fs
      } = (0, Fs.D)(), {
        userContext: Ts,
        isUserContextUpdating: ws
      } = (0, cs.e)(), Ds = (0, Ms.useMemo)((() => (0, os.h)(Qs)), [Qs]);
      (0, Ms.useMemo)((() => {
        if (null === Ds) return;
        const ss = Rs.userContextManager.peekCurrentUserContext();
        (null !== ss ? ds.c.getGame(ss, Ds.schematicId) : Rs.userContextManager.getCurrentUserContext().then((ss => ds.c.getGame(ss, Ds.schematicId)))).catch((ss => {
          null === (0, ds.i)(ss) && console.error(`Failed to get the custom game ${Ds.schematicId}`, ss), (0, os.f)(Qs)
        }))
      }), [Ds, Qs]);
      const [Ks, ls] = (0, Ms.useState)(null), vs = (0, Ps.d)();
      (0, Ms.useEffect)((() => {
        if (null !== Ds || ws) return;
        let ss = !0;
        return ds.c.getGameByUrlId(Ts, Qs).then((Ts => {
          ss && (Ts.takenDown ? iQ(fs, Ts) : ls({
            urlId: Qs,
            game: Ts
          }))
        })).catch((Ts => {
          const ws = null !== (0, ds.i)(Ts);
          ws || console.error(`Failed to find the custom game with urlId ${Qs}`, Ts), ss && (ws ? iQ(fs, null) : (0, sQ.navigateToHomePage)())
        })), () => {
          ss = !1
        }
      }), [Qs, Ds, ws, Ts, fs]);
      const Us = null !== Ds && void 0 !== Ds ? Ds : (null === Ks || void 0 === Ks ? void 0 : Ks.urlId) === Qs ? Ks.game : null;
      return null === Us ? (0, ps.jsx)(rs.c, {}) : vs ? (0, ps.jsx)(VQ, {
        gameNameWithVariation: (0, KQ.p)(Us.schematicId),
        knownCustomGame: Us
      }, Us.schematicId) : null
    }

    function iQ(ss, Qs) {
      (0, sQ.navigateToHomePage)(), (0, tQ.h)(ss, Qs)
    }

    function VQ(ss) {
      var Qs, fs, Ks, Bs, Ls, ts, rs, Is;
      let {
        gameNameWithVariation: xs,
        knownCustomGame: qs = null
      } = ss;
      const {
        t: is
      } = (0, Fs.D)();
      (0, aQ.k)();
      const Es = (0, aQ.q)(),
        {
          userContext: zs,
          isUserContextUpdating: Ys
        } = (0, cs.e)(),
        gs = (0, ZQ.e)(),
        Rs = (0, sQ.useNavigatePreserveSearch)(),
        Ps = (0, Ss.B)(),
        os = (0, Ms.useMemo)((() => xs ? {
          gameNameWithVariation: xs
        } : Ps), [xs, Ps]),
        fQ = (0, UQ.e)(os),
        DQ = (0, Ms.useMemo)((() => {
          const ss = function(ss) {
            var Qs, fs;
            const Ts = xQ(ss);
            if (!Ts || 0 === Ts.length || Ts.includes(ss)) return ss;
            const ws = vs.k.getItem((0, es.k)(ss));
            if (ws && Ts.includes(ws)) return ws;
            return null !== (Qs = null === (fs = BQ.b[ss]) || void 0 === fs ? void 0 : fs.defaultListedVariation) && void 0 !== Qs ? Qs : Ts[0]
          }(fQ.gameNameWithVariation);
          return ss === fQ.gameNameWithVariation ? fQ : {
            ...fQ,
            gameNameWithVariation: ss
          }
        }), [fQ]);
      (0, Ms.useEffect)((() => {
        const ss = fQ.gameNameWithVariation;
        DQ.gameNameWithVariation !== ss && ss !== (0, lQ.kc)(ss) && Rs((0, Vs.A)(DQ.gameNameWithVariation), {
          replace: !0
        })
      }), [DQ.gameNameWithVariation, fQ.gameNameWithVariation, Rs]);
      const [MQ, yQ] = (0, Ms.useState)(""), cQ = Ms.useRef(null), [GQ, jQ] = (0, Ms.useState)(), LQ = (0, KQ.i)(DQ.gameNameWithVariation), tQ = (0, Ms.useMemo)((() => LQ ? null : function(ss, Qs, fs) {
        var Ts, ws;
        const Ks = BQ.b[ss];
        return (0, uQ.O)(Ks) ? null : {
          listedVariations: xQ(ss),
          backgroundImage: (0, Ds.j)(ss, (0, Ds.b)(Ks)),
          badges: (0, Us.filterBadges)(Ks.badges),
          category: Ks.type,
          title: fs(Ks.title),
          variationTitle: Ks.variationTitle ? fs(Ks.variationTitle) : null,
          description: fs(Ks.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== Qs ? null !== (Ts = Qs[ss]) && void 0 !== Ts ? Ts : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: Ks.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: Ks.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (ws = Ks.canCreateCustomLobbies) || void 0 === ws || ws,
          countdownInformation: (0, es.i)(ss)
        }
      }(DQ.gameNameWithVariation, Es, is)), [LQ, DQ.gameNameWithVariation, Es, is]), [JQ, rQ] = (0, Ms.useState)(!1), [qQ, mQ] = (0, Ms.useState)(null), [VQ, zQ] = (0, Ms.useState)((() => qs ? pQ(qs, is) : IQ)), YQ = null !== tQ && void 0 !== tQ ? tQ : VQ, [gQ] = (0, Ms.useState)(YQ === IQ), bQ = (0, ws.i)(YQ.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: WQ,
        recentlyPlayedCustomLobbies: XQ
      } = (0, Ms.useMemo)((() => function(ss, Qs, fs, Ts) {
        var ws;
        const Ds = ss => {
            const fs = (0, KQ.m)(ss),
              Ts = Qs.find((Qs => "custom" === Qs.type ? Qs.schematicId === fs : Qs.gameNameWithVariation === ss));
            return Ts ? [...Ts.recentLobbies] : []
          },
          Ks = (0, Us.getRecentGameNameWithVariationLobbiesKey)(ss),
          ls = null !== (ws = vs.k.getItem(Ks)) && void 0 !== ws ? ws : [],
          Fs = [...Ds(ss), ...ls],
          Hs = [];
        for (const vs of Fs)(0, OQ.P)(vs) && !Hs.includes(vs) && Hs.push(vs);
        let as = Fs;
        if (fs) {
          const ss = Ds("classic_worlds"),
            Qs = Fs.filter((Qs => !ss.includes(Qs)));
          as = [...ss, ...Qs]
        }
        const Bs = [],
          Os = !1 === Ts ? [] : as;
        for (const vs of Os)(0, OQ.P)(vs) || Bs.includes(vs) || Bs.push(vs);
        return {
          recentlyPlayedPublicLobbies: Hs,
          recentlyPlayedCustomLobbies: Bs
        }
      }(DQ.gameNameWithVariation, gs, YQ.showWorldsInsteadOfCustomLobbies, YQ.canCreateCustomLobbies)), [DQ.gameNameWithVariation, gs, YQ.showWorldsInsteadOfCustomLobbies, YQ.canCreateCustomLobbies]), [RQ, PQ] = (0, Ms.useState)(!0), [oQ, SQ] = (0, Ms.useState)([]), [sf, Qf] = (0, Ms.useState)(null), [ff, Tf] = (0, Ms.useState)("explore"), wf = (0, Ms.useRef)(!1), Df = (0, Ms.useCallback)((ss => {
        (0, ys.unstable_batchedUpdates)((() => {
          jQ(ss), zQ((Qs => ({
            ...pQ(ss, is),
            isFavourite: Qs.isFavourite
          })))
        }))
      }), [is]);
      (0, Ms.useEffect)((() => {
        null === HQ.d.get("gameEntrySource") && (0, HQ.l)("gameInformationPageDirect")
      }), []);
      const Kf = (0, Ms.useRef)(null);
      (0, Ms.useEffect)((() => {
        const ss = ss => {
            Kf.current = ss.target instanceof Element ? ss.target.closest("a, button") : null
          },
          Qs = ss => {
            "Tab" === ss.key && (Kf.current = null)
          };
        return document.addEventListener("pointerdown", ss, !0), document.addEventListener("keydown", Qs, !0), () => {
          document.removeEventListener("pointerdown", ss, !0), document.removeEventListener("keydown", Qs, !0)
        }
      }), []), (0, Gs.e)("Enter", (ss => {
        const Qs = ss.target instanceof Element ? ss.target : null;
        if (ss.defaultPrevented || null !== Qs && void 0 !== Qs && Qs.closest("input, textarea, select")) return;
        const fs = null === Qs || void 0 === Qs ? void 0 : Qs.closest("a, button");
        fs && fs !== Kf.current || (ss.preventDefault(), yf())
      })), (0, Cs.e)(sQ.navigateToHomePage);
      const lf = WQ.length > 0 || XQ.length > 0,
        Ff = WQ[0],
        vf = !YQ.useRejoinLastLobbyButton || 0 === WQ.length,
        Uf = LQ && null === YQ.ownerSocialPreviewWithoutLocation,
        Hf = zs.getPlayerName() === (null === GQ || void 0 === GQ || null === (Qs = GQ.owner) || void 0 === Qs ? void 0 : Qs.name),
        af = null !== (fs = null === (Ks = YQ.badges.find((ss => "event" === ss.type))) || void 0 === Ks ? void 0 : Ks.event) && void 0 !== fs ? fs : null,
        Bf = vf ? as.o : as.h,
        Of = function(ss, Qs, fs, Ts) {
          const ws = void 0 === Qs || fs ? null : Ts("homePage:rejoinLobbyNumber", {
            number: Qs
          });
          return ss.length > 0 ? {
            target: ss,
            label: Ts("general:join"),
            reserveLabel: ws
          } : {
            target: Qs,
            label: null !== ws && void 0 !== ws ? ws : Ts("general:join"),
            reserveLabel: null
          }
        }(MQ, Ff, !vf, is),
        Af = (0, ps.jsx)(Hs.h, {
          tooltipInner: (0, ps.jsx)("div", {
            children: is("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, ps.jsx)(Bf, {
            className: "GameInformationButton",
            padDefaultFocus: vf,
            showPress: !0,
            onClick: () => {
              yf()
            },
            children: (0, ps.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [vf && (0, ps.jsxs)(ps.Fragment, {
                children: [(0, ps.jsx)(Ws.e, {
                  name: "play"
                }), " "]
              }), is("homePage:quickPlay")]
            })
          })
        });
      (0, Ms.useEffect)((() => {
        if (!LQ || Ys) return;
        let ss = !0;
        const Qs = (0, KQ.m)(DQ.gameNameWithVariation);
        return ds.c.getGame(zs, Qs).then((Qs => {
          ss && (Qs.takenDown ? mQ({
            ownGame: Qs
          }) : Df(Qs))
        })).catch((Qs => {
          const fs = null !== (0, ds.i)(Qs);
          fs || console.error("Failed to get Custom Game information", Qs), ss && (fs ? mQ({
            ownGame: null
          }) : (0, sQ.navigateToHomePage)())
        })), ds.c.getFavouriteGames(zs).then((fs => {
          ss && zQ((ss => ({
            ...ss,
            isFavourite: fs.includes(Qs)
          })))
        })).catch((Qs => {
          console.error("Failed to get favourite games", Qs), ss && rQ(!0)
        })), () => {
          ss = !1
        }
      }), [LQ, Ys, DQ.gameNameWithVariation, Df, zs]), (0, Ms.useEffect)((() => {
        null !== qQ && iQ(is, qQ.ownGame)
      }), [qQ, is]);
      const Mf = !LQ && null === tQ;

      function yf(ss) {
        (0, dQ.f)(), Rs((0, ns.e)(DQ.gameNameWithVariation, ss))
      }(0, Ms.useEffect)((() => {
        Mf && (0, sQ.navigateToHomePage)()
      }), [Mf]), (0, Ms.useEffect)((() => {
        if (!1 === YQ.canCreateCustomLobbies) return;
        let ss = !0;
        return null !== YQ.showWorldsInsteadOfCustomLobbies && !1 === Ys && (PQ(!0), ds.c.getFavouriteLobbies(zs).then((ss => {
          Qf(ss)
        })), ds.c.getOpenCustomLobbies(zs, {
          gameNameWithVariation: YQ.showWorldsInsteadOfCustomLobbies ? "classic" : DQ.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === ff,
          onlyFavouriteLobbies: "favourite" === ff
        }).then((Qs => {
          ss && (0, ys.unstable_batchedUpdates)((() => {
            SQ(Qs), PQ(!1)
          }))
        })).catch((Qs => {
          console.error("Failed to get open custom lobbies", Qs), ss && PQ(!1)
        }))), () => {
          ss = !1
        }
      }), [Ys, DQ, ff, YQ.showWorldsInsteadOfCustomLobbies, YQ.canCreateCustomLobbies, zs]);
      const ef = (0, Ms.useCallback)((async ss => {
          try {
            if (!sf) return;
            sf.includes(ss) ? (ds.c.unfavouriteLobby(zs, ss), Qf(sf.filter((Qs => Qs !== ss)))) : (ds.c.favouriteLobby(zs, ss).catch((ss => {
              console.error("Failed to favourite lobby", ss)
            })), Qf([...sf, ss]))
          } catch (Qs) {
            console.error("Failed to like lobby", Qs)
          }
        }), [zs, sf]),
        nf = (null === GQ || void 0 === GQ ? void 0 : GQ.schematicId) === (0, KQ.m)(fQ.gameNameWithVariation) ? GQ : null,
        Nf = nf && (0, Vs.I)(fQ.gameNameWithVariation, (ss => is(ss)), nf);
      (0, QQ.f)(nf && (0, Vs.A)(fQ.gameNameWithVariation, nf));
      const Gf = Xs.featureFlags.canUseCustomLobbies && !0 === YQ.canCreateCustomLobbies,
        jf = (0, ps.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, ps.jsx)(bs, {
            gameNameWithVariation: DQ.gameNameWithVariation
          })
        });
      return (0, ps.jsx)(ps.Fragment, {
        children: (0, ps.jsxs)("article", {
          className: Os()("GameInformation", {
            GameInformationFadeIn: gQ,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (Bs = YQ.countdownInformation) || void 0 === Bs ? void 0 : Bs.type)
          }),
          children: [Nf && (0, ps.jsx)(Ns.b, {
            meta: Nf
          }), (0, ps.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, ps.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, ps.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, ps.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, ps.jsx)("div", {
                  className: Os()("GameInformationTopBackgroundImage", ls.f),
                  style: (0, ls.d)(bQ),
                  children: (0, ps.jsx)(ls.b, {
                    image: bQ
                  })
                })]
              }), (0, ps.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, ps.jsx)(nQ.d, {}), (0, ps.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, ps.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, ps.jsxs)("div", {
                      className: Os()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Uf
                      }),
                      children: [YQ.badges.map((ss => (0, ps.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${ss.type}`,
                        children: (0, ps.jsx)(Zs.e, {
                          badge: ss
                        })
                      }, ss.type))), LQ && (0, ps.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, ps.jsx)(hs.e, {
                          text: (0, Ts.vb)({
                            type: "playerCrafted"
                          })
                        })
                      }), YQ.category && (0, ps.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, ps.jsx)(hs.e, {
                          text: [{
                            str: (0, Ts.xb)(YQ.category).toUpperCase()
                          }]
                        })
                      }), null !== YQ.ccu && (0, ps.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, ps.jsx)(Ws.e, {
                          name: "user"
                        }), (0, OQ.R)(YQ.ccu), " online"]
                      }), null !== YQ.ownerSocialPreviewWithoutLocation && (0, ps.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, ps.jsx)("span", {
                          children: "Made by"
                        }), (0, ps.jsx)(us.e, {
                          playerSocialPreview: {
                            ...YQ.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Uf && (0, ps.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, ps.jsx)("span", {
                          children: "Made by"
                        }), (0, ps.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== YQ.favourites && (null !== YQ.isFavourite || LQ && !JQ) && (0, ps.jsx)(as.A, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== wf.current && (wf.current = !0, null !== YQ.isFavourite)) {
                              const ss = (0, KQ.m)(DQ.gameNameWithVariation);
                              let Qs;
                              YQ.isFavourite ? (Qs = -1, ds.c.unfavouriteGame(zs, ss).catch((ss => {
                                console.error("Failed to get unfavourite game", ss)
                              })).finally((() => {
                                wf.current = !1
                              }))) : (Qs = 1, ds.c.favouriteGame(zs, ss).catch((ss => {
                                console.error("Failed to get favourite game", ss)
                              })).finally((() => {
                                wf.current = !1
                              }))), zQ((ss => ({
                                ...ss,
                                isFavourite: !ss.isFavourite
                              }))), zQ((ss => ({
                                ...ss,
                                favourites: ss.favourites + Qs
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (Ls = YQ.isFavourite) && void 0 !== Ls && Ls,
                        disabled: null === YQ.isFavourite,
                        className: Os()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === YQ.isFavourite
                        })
                      }, null === YQ.isFavourite ? "pending" : "known"), LQ && !Uf && Xs.featureFlags.useSocialFeatures && !Hf && (0, ps.jsx)(kQ.c, {
                        targetType: "customGame",
                        targetId: (0, KQ.m)(DQ.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (zs.playerHasRank("developer") || zs.playerHasRank("admin") && Hf) && (0, ps.jsxs)(as.o, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          Rs((0, vQ.r)((0, FQ.d)(DQ.gameNameWithVariation, !0)))
                        },
                        children: [(0, ps.jsx)(Ws.e, {
                          name: "star-christmas"
                        }), " ", is("studio:viewInStudio")]
                      }), LQ && zs.playerHasRank("developer") && (0, ps.jsxs)(as.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, AQ.c)({
                            schematicId: (0, KQ.m)(DQ.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, ps.jsx)(Ws.e, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), LQ && zs.playerHasRank("developer") && (0, ps.jsxs)(as.h, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          TQ.NotificationProvider.showCustomPopup({
                            body: () => (0, ps.jsx)(eQ, {
                              schematicId: (0, KQ.m)(DQ.gameNameWithVariation),
                              gameName: YQ.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, ps.jsx)(Ws.e, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (ts = YQ.countdownInformation) || void 0 === ts ? void 0 : ts.type) && (0, ps.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, ps.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, ps.jsx)(ks.d, {
                            toTime: YQ.countdownInformation.countdownToTime
                          })]
                        }), (0, ps.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: YQ.countdownInformation.previewText
                        })]
                      })]
                    }, Uf ? "pending" : "shown"), (0, ps.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, ps.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, ps.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [YQ.title, " ", YQ.variationTitle && (null === (rs = BQ.b[DQ.gameNameWithVariation]) || void 0 === rs ? void 0 : rs.variationThumbnailUseBigRatio) && (0, ps.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: YQ.variationTitle
                          })]
                        })
                      }), YQ.listedVariations && YQ.listedVariations.length > 1 && (0, ps.jsx)("div", {
                        className: Os()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (Is = BQ.b[DQ.gameNameWithVariation]) || void 0 === Is ? void 0 : Is.variationThumbnailUseBigRatio
                        }),
                        children: YQ.listedVariations.map((ss => {
                          var Qs, fs;
                          return (0, ps.jsxs)(EQ, {
                            variation: ss,
                            isSelected: DQ.gameNameWithVariation === ss,
                            children: [null !== Es && (0, ps.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, ps.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, ps.jsx)(Ws.e, {
                                  name: "user"
                                }), " ", (0, OQ.R)(null !== (Qs = Es[ss]) && void 0 !== Qs ? Qs : 0)]
                              })
                            }), (0, ps.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: is(null !== (fs = BQ.b[ss].variationTitle) && void 0 !== fs ? fs : BQ.b[ss].title)
                            }), (0, ps.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, Us.filterBadges)(BQ.b[ss].badges).map((ss => (0, ps.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + ss.type,
                                children: (0, ps.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, ps.jsx)(Zs.e, {
                                    badge: ss
                                  })
                                })
                              }, ss.type)))
                            })]
                          }, ss)
                        }))
                      })]
                    }), YQ.description && (0, ps.jsx)("p", {
                      className: "GameInformationDescription",
                      children: YQ.description
                    })]
                  }), (0, ps.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, ps.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!vf && (0, ps.jsx)(Hs.h, {
                        tooltipInner: (0, ps.jsx)("div", {
                          children: is("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, ps.jsx)(as.o, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            yf(Ff)
                          },
                          children: (0, ps.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, ps.jsx)(Ws.e, {
                              name: "play"
                            }), " ", is("homePage:rejoinLobbyNumber", {
                              number: Ff
                            })]
                          })
                        })
                      }), vf && Af]
                    }), (0, ps.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!vf && Af, (0, ps.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, ps.jsx)(Ws.e, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, ps.jsx)(As.e, {
                          className: "JoinLobbyInput",
                          placeholderText: is("homePage:lobbyName"),
                          maxLength: OQ.Q,
                          domRef: cQ,
                          onValueChange: ss => {
                            ss = (0, OQ.pb)(ss), yQ(ss)
                          },
                          onEnter: () => {
                            yf(Of.target)
                          }
                        }), (0, ps.jsx)(as.h, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            yf(Of.target)
                          },
                          children: (0, ps.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, ps.jsx)("span", {
                              children: Of.label
                            }), null !== Of.reserveLabel && (0, ps.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: Of.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, ps.jsxs)("section", {
                      className: Os()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !lf
                      }),
                      children: [(0, ps.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, ps.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, ps.jsx)(Ws.e, {
                            name: "clock-rotate-left"
                          }), lf && (0, ps.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: is("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, ps.jsx)(hQ.b, {
                        lobbyGroups: [WQ, XQ],
                        onLobbyClick: ss => {
                          yf(ss)
                        },
                        keyPrefix: DQ.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), null !== af && (0, ps.jsx)(ms, {
                eventName: af
              })]
            }), Gf && (0, ps.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, ps.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, ps.jsxs)("div", {
                  className: Os()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === YQ.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === YQ.showWorldsInsteadOfCustomLobbies && (0, ps.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, ps.jsx)(Ws.e, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, ps.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, ps.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), is("game:worlds")]
                    })]
                  }), !1 === YQ.showWorldsInsteadOfCustomLobbies && (0, ps.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, ps.jsx)(Ws.e, {
                      name: "joystick"
                    }), (0, ps.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, ps.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), is("homePage:customLobbies")]
                    })]
                  }), (0, ps.jsx)(as.P, {
                    onClick: () => {
                      Tf("explore")
                    },
                    active: "explore" === ff,
                    children: is("general:explore")
                  }), (0, ps.jsx)(as.P, {
                    onClick: () => {
                      Tf("favourite")
                    },
                    active: "favourite" === ff,
                    children: is("homePage:favouriteLobbies")
                  }), (0, ps.jsx)(as.P, {
                    onClick: () => {
                      Tf("owned")
                    },
                    active: "owned" === ff,
                    children: is("homePage:ownedLobbies")
                  })]
                }), (0, ps.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, ps.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, ps.jsx)(NQ.d, {
                      label: "Create",
                      onClick: () => {
                        TQ.NotificationProvider.showCustomPopup({
                          body: ss => (0, ps.jsx)(wQ.CreateCustomLobby, {
                            gameNameWithVariation: DQ.gameNameWithVariation,
                            close: ss
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === RQ && (0, ps.jsx)(NQ.i, {}), !1 === RQ && (0, ps.jsx)(CQ, {
                      customLobbies: oQ,
                      favouriteLobbies: sf,
                      toggleLikeLobby: ef,
                      showReport: Xs.featureFlags.useSocialFeatures && "owned" !== ff
                    })]
                  }), jf]
                })]
              })
            })]
          }), !Gf && jf]
        })
      })
    }

    function EQ(ss) {
      let {
        variation: Qs,
        isSelected: fs,
        children: Ts
      } = ss;
      const Fs = BQ.b[Qs],
        Us = (0, Ds.j)(Qs, (0, Ds.l)(Fs)),
        Hs = (0, ws.i)(Us),
        as = (0, Ks.e)([(0, Ds.h)(Qs, (0, Ds.b)(Fs))]);
      return (0, ps.jsxs)(sQ.LinkPreserveSearch, {
        to: (0, Vs.A)(Qs),
        replace: !0,
        className: Os()("GameInformationVariation", ls.f, {
          SelectedGameInformationVariation: fs
        }),
        onClick: ss => {
          if (!(0, fQ.e)(ss)) return;
          const fs = (0, es.k)(Qs);
          vs.k.setItem(fs, Qs)
        },
        onMouseEnter: as.start,
        onMouseLeave: as.cancel,
        onFocus: as.start,
        onBlur: as.cancel,
        style: (0, ls.d)(Hs),
        children: [(0, ps.jsx)(ls.b, {
          image: Hs
        }), Ts]
      })
    }
  },
  7653: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => es
    });
    var Ts = fs(53),
      ws = fs(1602),
      Ds = fs(1653),
      Ks = fs(5023),
      ls = fs(1183),
      Fs = fs(1491),
      vs = fs(1531),
      Us = fs(1500),
      Hs = fs(1165),
      as = fs.n(Hs),
      Bs = fs(7648),
      Os = fs(1357);

    function As(ss) {
      let {
        info: Qs,
        className: fs
      } = ss;
      const {
        statusText: Ts,
        rowText: ws
      } = (0, Bs.d)();
      return (0, Os.jsxs)("div", {
        className: as()("GameApprovalInfoDetails", fs),
        children: [(0, Os.jsxs)("div", {
          className: as()("GameApprovalInfoSummary", Qs.overallPassed ? "Passed" : "Failed"),
          children: [(0, Os.jsx)(Us.e, {
            name: Qs.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Os.jsx)("span", {
            children: Ts(Qs.status)
          })]
        }), Qs.rows.length > 0 && (0, Os.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: Qs.rows.map((ss => {
            const {
              label: Qs,
              value: fs
            } = ws(ss);
            return (0, Os.jsxs)("div", {
              className: as()("GameApprovalInfoRow", ss.passed ? "Passed" : "Failed"),
              children: [(0, Os.jsx)(Us.e, {
                name: ss.passed ? "check" : "xmark"
              }), (0, Os.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Os.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: Qs
                }), null !== fs && (0, Os.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: fs
                })]
              })]
            }, ss.kind)
          }))
        })]
      })
    }
    var Ms = fs(1260),
      ys = fs(1521);

    function es(ss) {
      ys.NotificationProvider.showCustomPopup({
        body: () => (0, Os.jsx)(ns, {
          ...ss
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function ns(ss) {
      let {
        schematicId: Qs,
        canOverride: fs,
        onApprovalChanged: Hs
      } = ss;
      const {
        t: as
      } = (0, Ms.D)(), {
        userContext: Bs
      } = (0, ls.e)(), ys = (0, Ks.b)(), [es, ns] = (0, Ts.useState)(null), [Ns, cs] = (0, Ts.useState)(null), [Gs, Cs] = (0, Ts.useState)(!1), ks = (0, Ts.useCallback)((() => {
        cs(null), Ds.c.getGameApprovalInfo(Bs, Qs).then((ss => {
          ys.current && ns(ss)
        })).catch((ss => {
          console.error("Failed to get game approval info", ss), ys.current && cs(as("studio:approvalLoadFailed"))
        }))
      }), [Bs, Qs, ys, as]);
      (0, Ts.useEffect)((() => {
        ks()
      }), [ks]);
      const hs = ss => {
        Gs || (Cs(!0), Ds.c.setGameApproval(Bs, Qs, ss).then((() => {
          null === Hs || void 0 === Hs || Hs(), ys.current && ks()
        })).catch((ss => {
          console.error("Failed to set game approval", ss)
        })).finally((() => {
          ys.current && Cs(!1)
        })))
      };
      return (0, Os.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Os.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: as("studio:approvalTitle")
        }), !es && !Ns && (0, Os.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Os.jsx)(Fs.c, {})
        }), Ns && (0, Os.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: Ns
        }), es && (0, Os.jsxs)(Os.Fragment, {
          children: [(0, Os.jsx)(As, {
            info: es
          }), fs && (0, Os.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== es.manualOverride && (0, Os.jsx)(vs.h, {
              tooltipInner: (0, Os.jsx)("div", {
                children: as("studio:approvalApproveTooltip")
              }),
              children: (0, Os.jsxs)(ws.o, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  hs(!0)
                },
                disabled: Gs,
                children: [(0, Os.jsx)(Us.e, {
                  name: "check"
                }), " ", as("studio:approvalApprove")]
              })
            }), !1 !== es.manualOverride && (0, Os.jsx)(vs.h, {
              tooltipInner: (0, Os.jsx)("div", {
                children: as("studio:approvalDenyTooltip")
              }),
              children: (0, Os.jsxs)(ws.J, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  hs(!1)
                },
                disabled: Gs,
                children: [(0, Os.jsx)(Us.e, {
                  name: "xmark"
                }), " ", as("studio:approvalDeny")]
              })
            }), null !== es.manualOverride && (0, Os.jsx)(vs.h, {
              tooltipInner: (0, Os.jsx)("div", {
                children: as("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Os.jsxs)(ws.h, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  hs(null)
                },
                disabled: Gs,
                children: [(0, Os.jsx)(Us.e, {
                  name: "arrows-rotate"
                }), " ", as("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  7648: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      d: () => Ks
    });
    var Ts = fs(351),
      ws = fs(1260);
    const Ds = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function Ks() {
      const {
        t: ss,
        selectedLanguage: Qs
      } = (0, ws.D)();
      return {
        statusText: Qs => ss(Ds[Qs]),
        rowText: fs => {
          const Ds = (ss, fs) => (0, Ts.hb)((0, ws.r)(Qs.code, ss), 0, fs),
            Ks = (Qs, fs) => null === fs ? Qs : ss("studio:approvalWithMinDays", {
              value: Qs,
              days: fs
            });
          switch (fs.kind) {
            case "ownerAccountAge": {
              const Qs = fs.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: ss("studio:approvalAccountAgeLabel"),
                value: Ks(ss(Qs, {
                  age: Ds(Qs, fs.accountAgeMs)
                }), fs.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: ss("studio:approvalSinceUnbannedLabel"), value: Ks(Ds("studio:approvalSinceUnbannedLabel", fs.sinceMs), fs.minDays)
              };
            case "reportHold": {
              const {
                detail: Qs
              } = fs;
              if (null === Qs) return {
                label: ss("studio:approvalUnderInvestigation"),
                value: null
              };
              const Ts = Qs.weightedReporters.toFixed(1),
                ws = Qs.threshold.toFixed(1),
                Ks = ss("studio:approvalReportHoldLabel", {
                  hours: Qs.windowHours
                });
              if (null === Qs.heldUntil) return {
                label: Ks,
                value: ss("studio:approvalReportHoldValue", {
                  weightedReporters: Ts,
                  threshold: ws
                })
              };
              const ls = "studio:approvalReportHoldValueHeld";
              return {
                label: Ks,
                value: ss(ls, {
                  weightedReporters: Ts,
                  threshold: ws,
                  time: Ds(ls, Qs.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function ls(ss) {
      return null === ss.manualOverride && ss.rows.some((ss => "reportHold" === ss.kind && !ss.passed))
    }
  },
  35801: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(53),
      ws = fs(4924);

    function Ds() {
      const [ss, Qs] = (0, Ts.useState)(!1);
      return (0, Ts.useLayoutEffect)((() => {
        let ss = !0;
        return (0, ws.g)().then((() => {
          ss && Qs(!0)
        })), () => {
          ss = !1
        }
      }), []), ss
    }
  },
  10342: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ms,
      h: () => ys
    });
    var Ts = fs(155),
      ws = fs(192),
      Ds = fs(1132),
      Ks = fs(1146),
      ls = fs(1303),
      Fs = fs(2147),
      vs = fs(3403),
      Us = fs(1653),
      Hs = fs(1521),
      as = fs(1192),
      Bs = fs(10348),
      Os = fs(1672),
      As = fs(1702);

    function Ms(ss, Qs) {
      const fs = !0 === Qs.debugResult.gameRefused,
        Ds = fs || Qs.code === Ts.h.REQUEST_TO_MATCHMAKING ? (0, Bs.j)(Qs.message) : null;
      if (null !== Ds) return cs(ss, ss((0, Bs.o)(Ds)), ss(Bs.n[Ds])), !0;
      if (fs) return async function(ss) {
        const {
          gameNameWithVariation: Qs,
          lobbyName: fs,
          shownLobbyName: Ts
        } = Fs.gameBridge.latest("connectedGame"), ws = "classic" === Qs && (0, ls.N)(fs) ? Ts : await (0, vs.e)(ss, Qs, fs);
        return "" !== ws ? ss("general:cantJoinGame", {
          game: ws
        }) : ss("general:cantJoinThisGame")
      }(ss).then((fs => {
        cs(ss, fs, Qs.message)
      })), !0;
      const {
        joinFailure: Ks
      } = Qs.debugResult, Us = "refused" === (null === Ks || void 0 === Ks ? void 0 : Ks.at) ? Ks.code : null;
      return Us === ws.e.schematicNotPublished.code ? (async function(ss, Qs) {
        const fs = es(),
          Ts = await Ns(fs);
        if (null === Ts || Ts.gamePublished) return void cs(ss, ss("general:cantJoinThisGame"), Qs);
        await ns(ss, "rocket-launch", ss("studio:gameNotPublishedTitle", {
          game: Ts.name
        }), ss("studio:publishInStudio"), fs)
      }(ss, Qs.message), !0) : (Us === ws.e.schematicBanned.code || Us === ws.e.customGameTakenDown.code) && (Ns(es()).then((Qs => {
        ys(ss, Qs)
      })), !0)
    }

    function ys(ss, Qs) {
      !0 !== (null === Qs || void 0 === Qs ? void 0 : Qs.takenDown) ? cs(ss, ss("general:cantJoinThisGame"), ws.e.customGameTakenDown.text) : ns(ss, "lock", ss("studio:gameTakenDownTitle", {
        game: Qs.name
      }), ss("studio:viewInStudio"), Qs.schematicId)
    }

    function es() {
      return (0, Ds.m)(Fs.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function ns(ss, Qs, fs, Ts, ws) {
      !0 === await Hs.NotificationProvider.showPromptPopup({
        icon: Qs,
        title: fs,
        confirmText: Ts,
        cancelText: ss("general:cancel")
      }).getResult() && (0, Os.navigatePreserveSearch)((0, As.r)((0, Ks.b)(ws), "manage"))
    }
    async function Ns(ss) {
      try {
        return await Us.c.getGame(await as.userContextManager.getCurrentUserContext(), ss, !0)
      } catch (Qs) {
        return (0, Us.g)(Qs) || console.error(`Failed to get game ${ss}`, Qs), null
      }
    }

    function cs(ss, Qs, fs) {
      Hs.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Qs,
        subtitle: fs,
        confirmText: ss("general:ok"),
        cancelText: ""
      })
    }
  },
  10373: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    var Ts = fs(1481),
      ws = fs(1303),
      Ds = fs(641);

    function Ks(ss) {
      return ss = function(ss, Qs) {
        var fs;
        const Ts = new URLSearchParams(Qs),
          ws = Ts.get("lobby"),
          Ds = Ts.get("vm"),
          Ks = null !== (fs = ws) && void 0 !== fs ? fs : ss.lobbyName,
          ls = null !== Ds && void 0 !== Ds ? Ds : ss.directJoinVmUrl;
        if (Ks === ss.lobbyName && ls === ss.directJoinVmUrl) return ss;
        return {
          ...ss,
          lobbyName: Ks,
          directJoinVmUrl: ls
        }
      }(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), ss = function(ss) {
        if ((0, Ds.O)(ss.directJoinVmUrl)) return ss;
        const Qs = (0, ws.$)(ss.directJoinVmUrl);
        null === Qs && (ss.directJoinVmUrl = void 0);
        return ss
      }(ss = function(ss) {
        if ((0, Ds.O)(ss.gameNameWithVariation)) return ss;
        return ss.gameNameWithVariation = (0, Ts.l)(ss.gameNameWithVariation), ss
      }(ss))
    }
  },
  10348: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      h: () => Ks,
      j: () => ls,
      n: () => vs,
      o: () => Fs
    });
    var Ts = fs(192),
      ws = fs(5674);

    function Ds(ss) {
      return Ks(ss) === Ts.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ks(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }

    function ls(ss) {
      var Qs;
      return null !== (Qs = Object.keys(ws.c).find((Qs => ws.c[Qs] === ss))) && void 0 !== Qs ? Qs : null
    }

    function Fs(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const vs = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  38379: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws,
      f: () => Ts
    });
    const Ts = "skyblockSkills",
      ws = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);