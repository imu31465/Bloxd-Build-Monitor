export const id = 143;
export const ids = [143, 748];
export const modules = {
  39072: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => RM
    });
    var Ps = qs(436),
      as = qs(5353),
      Ys = qs(4367),
      bs = qs(5376),
      gs = qs(5374),
      vs = qs(1467),
      Fs = qs(36),
      zs = qs(2114),
      Xs = qs(1679),
      ds = qs(1785),
      os = qs(1345),
      Bs = qs.n(os),
      Os = qs(2052),
      is = qs(60),
      Ds = qs(74),
      ts = qs(3721),
      Gs = qs(105),
      Zs = qs(1965),
      Us = qs(1368),
      Qs = qs(5234),
      Ws = qs(5894),
      Es = qs(4056),
      cs = qs(2334),
      Ss = qs(5351),
      ps = qs(2121),
      Hs = qs(1831),
      Ks = qs(4354),
      ns = qs(3552),
      Is = qs(1796),
      ks = qs(4109),
      xs = qs(4808),
      Ls = qs(1552);
    const Ts = 15e3,
      ls = 2500;

    function As(ss) {
      var Ms;
      let {
        eventName: qs,
        children: Ps
      } = ss;
      const {
        t: as
      } = (0, vs.H)(), Ys = ps.h[qs], [bs, gs] = (0, is.useState)((() => Date.now() >= Ys.endsAt.getTime())), [Fs, zs] = (0, is.useState)("overall"), Xs = function(ss, Ms) {
        const {
          userContext: qs,
          isUserContextUpdating: Ps
        } = (0, Us.b)(), as = `${ss}:${Ms}`, [Ys, bs] = (0, is.useState)({
          requestKey: as,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, is.useEffect)((() => {
          if (Ps) return;
          let Ys, gs = !1;
          const vs = async () => {
            if ("visible" === document.visibilityState) try {
              const Ps = await Hs.e.getGameEventLeaderboard(qs, {
                event: ss,
                scope: Ms
              });
              gs || bs({
                requestKey: as,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Ps
                }
              })
            } catch {
              gs || bs((ss => ss.requestKey === as && "loaded" === ss.leaderboard.status ? ss : {
                requestKey: as,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            gs || (Ys = setTimeout(vs, Ts))
          };
          return vs(), () => {
            gs = !0, clearTimeout(Ys)
          }
        }), [ss, Ms, as, qs, Ps]), Ys.requestKey === as ? Ys.leaderboard : {
          status: "loading"
        }
      }(qs, Fs), ds = function(ss) {
        const Ms = (0, is.useRef)(null),
          qs = (0, is.useRef)(0),
          Ps = (0, is.useRef)(),
          [as, Ys] = (0, is.useState)({});
        return (0, is.useEffect)((() => {
          const as = null === ss || void 0 === ss ? void 0 : ss.entries;
          if (!as) return;
          const bs = new Map(as.map((ss => [ss.player.name, ss.value]))),
            gs = Ms.current;
          if (Ms.current = bs, null === gs) return;
          const vs = {};
          for (const [ss, Ms] of bs) {
            const Ps = gs.get(ss);
            void 0 !== Ps && Ms > Ps && (vs[ss] = {
              amount: Ms - Ps,
              key: qs.current++
            })
          }
          0 !== Object.keys(vs).length && (Ys(vs), clearTimeout(Ps.current), Ps.current = setTimeout((() => {
            Ys({})
          }), ls))
        }), [ss]), (0, is.useEffect)((() => () => {
          clearTimeout(Ps.current)
        }), []), as
      }("loaded" === Xs.status ? Xs.leaderboard : null), os = function(ss) {
        const [Ms, qs] = (0, is.useState)(null), Ps = "loaded" === ss.status ? ss.leaderboard.goalProgress : void 0;
        return (0, is.useEffect)((() => {
          Ps && qs(Ps)
        }), [Ps]), Ms
      }(Xs), Os = ns.e[`profileEffect_${Ys.prizePack}`], Ds = Os ? null : (0, Ks.d)(Ys.prizePack);
      if (bs) return null;
      const ts = "loaded" === Xs.status ? Xs.leaderboard : null,
        Gs = null !== (Ms = null === ts || void 0 === ts ? void 0 : ts.entries) && void 0 !== Ms ? Ms : null,
        Zs = null !== ts && void 0 !== ts && ts.own && null !== Gs && !Gs.some((ss => ss.isOwn)) ? ts.own : null;
      return (0, Ls.jsx)("section", {
        className: "GameEventPanel AnimFadeIn",
        children: (0, Ls.jsxs)("div", {
          className: "GameEventPanelCard",
          children: [(0, Ls.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Ls.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Ls.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Ls.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), as("gameEvents:live")]
              }), (0, Ls.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [as("gameEvents:endsIn"), (0, Ls.jsx)(Es.e, {
                  toTime: Ys.endsAt,
                  onReachEndOfCountdown: () => {
                    gs(!0)
                  }
                })]
              })]
            }), (0, Ls.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: as(Ys.titleKey)
            }), (0, Ls.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Ls.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Os || Ds) && (0, Ls.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Os && (0, Ls.jsx)(Os, {}), Ds && (0, Ls.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: Ds,
                    alt: ""
                  })]
                }), (0, Ls.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Ls.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: as("gameEvents:prize")
                  }), (0, Ls.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: as(Ys.prizeNameKey)
                  })]
                })]
              }), (0, Ls.jsx)(fs, {
                event: Ys,
                progress: os
              })]
            })]
          }), (0, Ls.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Ls.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Ls.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: as(Ys.leaderboard.titleKey)
              }), (0, Ls.jsx)(xs.c, {
                ariaLabel: as("gameEvents:leaderboardScope"),
                options: ps.d.map((ss => ({
                  value: ss,
                  label: as(`gameEvents:${ss}Scope`)
                }))),
                value: Fs,
                onChange: zs
              })]
            }), "loading" === Xs.status && (0, Ls.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Ls.jsx)(Is.c, {})
            }), ("unavailable" === Xs.status || "loaded" === Xs.status && null === Gs) && (0, Ls.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: as("gameEvents:leaderboardUnavailable")
            }), null !== Gs && 0 === Gs.length && (0, Ls.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: as("friends" === Fs ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Gs && Gs.length > 0 && (0, Ls.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Gs.map((ss => {
                const Ms = ds[ss.player.name];
                return (0, Ls.jsxs)("li", {
                  className: Bs()("GameEventPanelRow", {
                    GameEventPanelRowOwn: ss.isOwn,
                    GameEventPanelRowTop: ss.rank <= 3
                  }),
                  children: [(0, Ls.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", ss.rank]
                  }), (0, Ls.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Ls.jsx)(ks.g, {
                      playerSocialPreview: {
                        ...ss.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== Ms && (0, Ls.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", Ms.amount.toLocaleString()]
                  }, Ms.key), (0, Ls.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: ss.value.toLocaleString()
                  })]
                }, ss.player.name)
              }))
            }), Zs && (0, Ls.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Ls.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Zs.rank.toLocaleString()]
              }), (0, Ls.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: as("gameEvents:yourPlace")
              }), (0, Ls.jsx)("span", {
                className: "GameEventPanelScore",
                children: Zs.value.toLocaleString()
              })]
            })]
          }), Ps]
        })
      })
    }

    function fs(ss) {
      let {
        event: Ms,
        progress: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)(), as = null !== qs && Ms.prizeGoals.some(((ss, Ms) => qs[Ms] >= ss.target));
      let Ys = 1 === Ms.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return as && (Ys = "gameEvents:prizeEarned"), (0, Ls.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Ls.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Ps(Ys)
        }), (0, Ls.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: Ms.prizeGoals.map(((ss, Ms) => {
            const as = null === qs ? null : Math.min(qs[Ms], ss.target);
            return (0, Ls.jsxs)(is.Fragment, {
              children: [Ms > 0 && (0, Ls.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Ps("gameEvents:goalsOr")
              }), (0, Ls.jsxs)("div", {
                className: Bs()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: as === ss.target
                }),
                children: [(0, Ls.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Ps(ss.labelKey)
                }), (0, Ls.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Ls.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== as && void 0 !== as ? as : 0) / ss.target * 100 + "%"
                    }
                  }), null !== as && (0, Ls.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [as.toLocaleString(), " / ", ss.target.toLocaleString()]
                  })]
                })]
              })]
            }, ss.board)
          }))
        })]
      })
    }
    var Rs = qs(1888),
      ys = qs(1951),
      Cs = qs(1337),
      es = qs(1239),
      hs = qs(5344);

    function Ns(ss) {
      let {
        gameNameWithVariation: Ms
      } = ss;
      const qs = (0, Rs.y)(Ms),
        [Ps, as] = (0, is.useState)(null);
      if ((0, is.useEffect)((() => {
          if (!qs) return;
          let ss = !0;
          return (0, ys.e)(qs).then((Ms => {
            ss && as(Ms)
          })).catch((ss => {
            console.error(`Failed to load the page copy for ${qs.name}`, ss)
          })), () => {
            ss = !1
          }
        }), [qs]), !qs || !Ps || Ps.name !== qs.name) return null;
      const Ys = (0, ys.d)(Ps),
        bs = new Set((0, Cs.e)((0, es.n)()).map((ss => (0, Rs.r)(ss)))),
        gs = Ps.similarGames.filter((ss => bs.has((0, Rs.r)(ss))));
      return (0, Ls.jsx)("div", {
        className: "GamePageContent",
        children: (0, Ls.jsxs)("div", {
          className: "GamePageContentColumns",
          children: [(0, Ls.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Ls.jsx)("h2", {
              children: Ys.whatIs
            }), Ps.whatIs.map((ss => (0, Ls.jsx)("p", {
              children: ss
            }, ss)))]
          }), (0, Ls.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Ls.jsx)("h2", {
              children: Ys.howToPlay
            }), Ps.howToPlay.map((ss => (0, Ls.jsx)("p", {
              children: ss
            }, ss)))]
          }), (0, Ls.jsxs)("section", {
            className: "GamePageContentSection",
            children: [(0, Ls.jsx)("h2", {
              children: Ys.features
            }), (0, Ls.jsx)("ul", {
              children: Ps.features.map((ss => (0, Ls.jsx)("li", {
                children: ss
              }, ss)))
            })]
          }), (0, Ls.jsxs)("aside", {
            className: "GamePageContentSection",
            children: [(0, Ls.jsx)("h2", {
              children: Ys.tips
            }), (0, Ls.jsx)("ul", {
              children: Ps.tips.map((ss => (0, Ls.jsx)("li", {
                children: ss
              }, ss)))
            })]
          }), (0, Ls.jsxs)("section", {
            className: "GamePageContentSection GamePageContentFaq",
            children: [(0, Ls.jsx)("h2", {
              children: Ys.faq
            }), Ps.faq.map((ss => {
              let {
                question: Ms,
                answer: qs
              } = ss;
              return (0, Ls.jsxs)("div", {
                className: "GamePageContentFaqItem",
                children: [(0, Ls.jsx)("h3", {
                  children: Ms
                }), (0, Ls.jsx)("p", {
                  children: qs
                })]
              }, Ms)
            }))]
          }), gs.length > 0 && (0, Ls.jsxs)("nav", {
            className: "GamePageContentSection GamePageContentSimilarGamesSection",
            children: [(0, Ls.jsx)("h2", {
              children: Ys.similarGames
            }), (0, Ls.jsx)("ul", {
              className: "GamePageContentSimilarGames",
              children: gs.map((ss => (0, Ls.jsx)("li", {
                children: (0, Ls.jsx)(hs.f, {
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
    var us = qs(1713),
      Vs = qs(90),
      ws = qs(1377),
      rs = qs(36514),
      ms = qs(2e3),
      sM = qs(1867),
      MM = qs(1855),
      qM = qs(1957),
      PM = qs(1803),
      aM = qs(1666),
      YM = qs(39078),
      bM = qs(787),
      gM = qs(782),
      vM = qs(450),
      FM = qs(1326),
      zM = qs(1880),
      XM = qs(4095),
      dM = qs(25),
      oM = qs(3977),
      BM = qs(107),
      OM = qs(3968),
      JM = qs(422),
      iM = qs(8201),
      DM = qs(2673);

    function tM(ss) {
      let {
        preview: Ms,
        isBroken: qs
      } = ss;
      const Ps = null === Ms ? null : (0, Ys.e)(Ms, "small"),
        bs = (0, as.g)(null !== Ps && void 0 !== Ps ? Ps : Ys.q);
      return null === Ms ? (0, Ls.jsx)("div", {
        className: Bs()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
          FeaturedGamesPopupSlotThumbnailBroken: qs
        }),
        children: (0, Ls.jsx)(us.c, {
          name: qs ? "triangle-exclamation" : "star"
        })
      }) : (0, Ls.jsx)("div", {
        className: Bs()("FeaturedGamesPopupSlotThumbnail", gs.l),
        style: (0, gs.i)(bs),
        role: "img",
        "aria-label": Ms.name,
        children: (0, Ls.jsx)(gs.e, {
          image: bs
        })
      })
    }

    function GM(ss) {
      let {
        schematicId: Ms,
        gameName: qs
      } = ss;
      const {
        userContext: as
      } = (0, Us.b)(), Ys = (0, DM.c)(), [bs, gs] = (0, is.useState)(null), [vs, Fs] = (0, is.useState)(null), [zs, Xs] = (0, is.useState)(!1), os = (0, is.useCallback)((() => {
        Fs(null), Hs.e.getFeaturedGames(as).then((ss => {
          Ys.current && gs(ss.slots)
        })).catch((ss => {
          console.error("Failed to get featured games", ss), Ys.current && Fs("Failed to load featured games")
        }))
      }), [as, Ys]);
      (0, is.useEffect)((() => {
        os()
      }), [os]);
      const Bs = (ss, Ms) => {
        zs || (Xs(!0), Hs.e.setFeaturedGame(as, ss, Ms).then((() => {
          Ys.current && os()
        })).catch((ss => {
          console.error("Failed to set featured game", ss), Ys.current && Fs("Failed to update the featured slot")
        })).finally((() => {
          Ys.current && Xs(!1)
        })))
      };
      return (0, Ls.jsxs)("div", {
        className: "FeaturedGamesPopupBody",
        children: [(0, Ls.jsx)("h1", {
          className: "FeaturedGamesPopupTitle",
          children: "Featured Games"
        }), !bs && !vs && (0, Ls.jsx)("div", {
          className: "FeaturedGamesPopupLoader",
          children: (0, Ls.jsx)(Is.c, {})
        }), vs && (0, Ls.jsx)("div", {
          className: "FeaturedGamesPopupError",
          children: vs
        }), bs && (0, Ls.jsxs)(Ls.Fragment, {
          children: [(0, Ls.jsx)("div", {
            className: "FeaturedGamesPopupSlots",
            children: bs.map((ss => {
              const qs = ss.schematicId === Ms,
                as = null === ss.schematicId,
                {
                  categoryGroup: Ys
                } = Ps.W[ss.slotId];
              return (0, Ls.jsxs)("div", {
                className: "FeaturedGamesPopupSlot",
                children: [(0, Ls.jsx)(tM, {
                  preview: ss.preview,
                  isBroken: !as
                }), (0, Ls.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotText",
                  children: [(0, Ls.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotLabel",
                    children: [(0, Ps.sb)(Ys), " \xb7 position", " ", (0, Ps.Y)(ss.slotId, Ps.Vb) + 1, " of", " ", (0, Ps.Tb)(Ys, Ps.Vb)]
                  }), as && (0, Ls.jsx)("div", {
                    className: "FeaturedGamesPopupSlotEmpty",
                    children: "Empty"
                  }), !as && null !== ss.preview && (0, Ls.jsx)("div", {
                    className: "FeaturedGamesPopupSlotGame",
                    children: ss.preview.name
                  }), !as && null === ss.preview && (0, Ls.jsxs)("div", {
                    className: "FeaturedGamesPopupSlotMissing",
                    children: [(0, Ls.jsx)(us.c, {
                      name: "triangle-exclamation"
                    }), " Pinned game is no longer published"]
                  })]
                }), (0, Ls.jsxs)("div", {
                  className: "FeaturedGamesPopupSlotActions",
                  children: [as && (0, Ls.jsxs)(ds.p, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Bs(ss.slotId, Ms)
                    },
                    disabled: zs,
                    children: [(0, Ls.jsx)(us.c, {
                      name: "star"
                    }), " Feature here"]
                  }), !as && !qs && (0, Ls.jsxs)(ds.P, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Bs(ss.slotId, Ms)
                    },
                    disabled: zs,
                    children: [(0, Ls.jsx)(us.c, {
                      name: "star"
                    }), " Replace"]
                  }), !as && (0, Ls.jsxs)(ds.J, {
                    className: "FeaturedGamesPopupSlotButton",
                    onClick: () => {
                      Bs(ss.slotId, null)
                    },
                    disabled: zs,
                    children: [(0, Ls.jsx)(us.c, {
                      name: "xmark"
                    }), " Clear"]
                  })]
                })]
              }, ss.slotId)
            }))
          }), (0, Ls.jsx)("p", {
            className: "FeaturedGamesPopupHint",
            children: "A game leaves its slot once it ranks higher on its own."
          })]
        })]
      })
    }
    var ZM = qs(6091),
      UM = qs(5924),
      QM = qs(5257);
    const WM = 8,
      EM = 12;

    function cM(ss) {
      let {
        customLobbies: Ms,
        favouriteLobbies: qs,
        toggleLikeLobby: Ps,
        showReport: as
      } = ss;
      const [Ys, bs] = (0, is.useState)(WM);
      return (0, is.useEffect)((() => {
        if (Ys >= Ms.length) return;
        let ss = !0;
        return (0, QM.f)().then((() => {
          ss && bs(Ys + EM)
        })), () => {
          ss = !1
        }
      }), [Ys, Ms.length]), (0, Ls.jsx)(Ls.Fragment, {
        children: Ms.slice(0, Ys).map((ss => (0, Ls.jsx)(UM.f, {
          customLobby: ss,
          favouriteLobbies: qs,
          toggleLikeLobby: Ps,
          showReport: as
        }, ss.name)))
      })
    }
    var SM = qs(5929),
      pM = qs(5943),
      HM = qs(5910),
      KM = qs(5421),
      nM = qs(6038),
      IM = qs(10919);
    var kM = qs(395);
    const xM = {
      skyblock: [qs(39106).e]
    };
    var LM = qs(766);
    const TM = {
      listedVariations: null,
      backgroundImage: Ys.q,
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

    function lM(ss, Ms) {
      const qs = BM.e[ss.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Ys.e)(ss, "large"),
        badges: [],
        category: ss.gameCategory,
        title: void 0 !== (null === qs || void 0 === qs ? void 0 : qs.title) ? Ms(qs.title) : ss.name,
        variationTitle: null,
        description: void 0 !== (null === qs || void 0 === qs ? void 0 : qs.description) ? Ms(qs.description) : ss.description,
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

    function AM(ss) {
      var Ms, qs, Ps;
      return null !== (Ms = null !== (qs = (0, kM.o)() ? function(ss) {
        for (const [Ms, qs] of Object.entries(xM)) {
          const Ps = [Ms, ...qs.map((ss => (0, vM.kc)(Ms, ss)))];
          if (Ps.includes(ss)) return Ps
        }
        return null
      }(ss) : null) && void 0 !== qs ? qs : null === (Ps = BM.c[ss]) || void 0 === Ps ? void 0 : Ps.listedVariations) && void 0 !== Ms ? Ms : null
    }
    const fM = (0, OM.b)() ? (0, is.lazy)((() => Promise.all([qs.e(277), qs.e(336), qs.e(276), qs.e(278), qs.e(253)]).then((() => qs(53993))))) : null;

    function RM() {
      const {
        gameNameWithVariation: ss
      } = (0, sM.G)();
      if ((0, is.useEffect)(KM.q, []), ss && (0, bM.w)(ss)) return (0, Ls.jsx)(yM, {
        urlId: ss
      }, ss);
      const Ms = ss && (0, gM.o)(ss) ? ss : "firstParty";
      return (0, Ls.jsx)(eM, {}, Ms)
    }

    function yM(ss) {
      let {
        urlId: Ms
      } = ss;
      const {
        t: qs
      } = (0, vs.H)(), {
        userContext: Ps,
        isUserContextUpdating: as
      } = (0, Us.b)(), Ys = (0, is.useMemo)((() => (0, ms.g)(Ms)), [Ms]);
      (0, is.useMemo)((() => {
        if (null === Ys) return;
        const ss = ws.userContextManager.peekCurrentUserContext();
        (null !== ss ? Hs.e.getGame(ss, Ys.schematicId) : ws.userContextManager.getCurrentUserContext().then((ss => Hs.e.getGame(ss, Ys.schematicId)))).catch((ss => {
          null === (0, Hs.j)(ss) && console.error(`Failed to get the custom game ${Ys.schematicId}`, ss), (0, ms.f)(Ms)
        }))
      }), [Ys, Ms]);
      const [bs, gs] = (0, is.useState)(null), Fs = (0, rs.b)();
      (0, is.useEffect)((() => {
        if (null !== Ys || as) return;
        let ss = !0;
        return Hs.e.getGameByUrlId(Ps, Ms).then((Ps => {
          ss && (Ps.takenDown ? CM(qs, Ps) : gs({
            urlId: Ms,
            game: Ps
          }))
        })).catch((Ps => {
          const as = null !== (0, Hs.j)(Ps);
          as || console.error(`Failed to find the custom game with urlId ${Ms}`, Ps), ss && (as ? CM(qs, null) : (0, MM.navigateToHomePage)())
        })), () => {
          ss = !1
        }
      }), [Ms, Ys, as, Ps, qs]);
      const zs = null !== Ys && void 0 !== Ys ? Ys : (null === bs || void 0 === bs ? void 0 : bs.urlId) === Ms ? bs.game : null;
      return null === zs ? (0, Ls.jsx)(Is.c, {}) : Fs ? (0, Ls.jsx)(eM, {
        gameNameWithVariation: (0, gM.z)(zs.schematicId),
        knownCustomGame: zs
      }, zs.schematicId) : null
    }

    function CM(ss, Ms) {
      (0, MM.navigateToHomePage)(), (0, IM.g)(ss, Ms)
    }

    function eM(ss) {
      var Ms, qs, bs, os, ps, Ks, ns, Is;
      let {
        gameNameWithVariation: xs,
        knownCustomGame: Ts = null
      } = ss;
      const {
        t: ls
      } = (0, vs.H)();
      (0, oM.g)();
      const fs = (0, oM.l)(),
        {
          userContext: ys,
          isUserContextUpdating: Cs
        } = (0, Us.b)(),
        es = (0, HM.c)(),
        hs = (0, MM.useNavigatePreserveSearch)(),
        ws = (0, sM.G)(),
        rs = (0, is.useMemo)((() => xs ? {
          gameNameWithVariation: xs
        } : ws), [xs, ws]),
        ms = (0, XM.l)(rs),
        PM = (0, is.useMemo)((() => {
          const ss = function(ss) {
            var Ms, qs;
            const Ps = AM(ss);
            if (!Ps || 0 === Ps.length || Ps.includes(ss)) return ss;
            const as = Fs.h.getItem((0, ts.l)(ss));
            if (as && Ps.includes(as)) return as;
            return null !== (Ms = null === (qs = BM.c[ss]) || void 0 === qs ? void 0 : qs.defaultListedVariation) && void 0 !== Ms ? Ms : Ps[0]
          }(ms.gameNameWithVariation);
          return ss === ms.gameNameWithVariation ? ms : {
            ...ms,
            gameNameWithVariation: ss
          }
        }), [ms]);
      (0, is.useEffect)((() => {
        const ss = ms.gameNameWithVariation;
        PM.gameNameWithVariation !== ss && ss !== (0, vM.mc)(ss) && hs((0, Rs.u)(PM.gameNameWithVariation), {
          replace: !0
        })
      }), [PM.gameNameWithVariation, ms.gameNameWithVariation, hs]);
      const [bM, OM] = (0, is.useState)(""), DM = is.useRef(null), [tM, QM] = (0, is.useState)(), WM = (0, gM.o)(PM.gameNameWithVariation), EM = (0, is.useMemo)((() => WM ? null : function(ss, Ms, qs) {
        var Ps, as;
        const bs = BM.c[ss];
        return (0, LM.F)(bs) ? null : {
          listedVariations: AM(ss),
          backgroundImage: (0, Ys.l)(ss, (0, Ys.c)(bs)),
          badges: (0, zs.filterBadges)(bs.badges),
          category: bs.type,
          title: qs(bs.title),
          variationTitle: bs.variationTitle ? qs(bs.variationTitle) : null,
          description: qs(bs.description),
          ownerSocialPreviewWithoutLocation: null,
          ccu: null !== Ms ? null !== (Ps = Ms[ss]) && void 0 !== Ps ? Ps : 0 : null,
          favourites: null,
          isFavourite: null,
          useRejoinLastLobbyButton: bs.useRejoinLastLobbyButton,
          showWorldsInsteadOfCustomLobbies: bs.showWorldsInsteadOfCustomLobbies,
          canCreateCustomLobbies: null === (as = bs.canCreateCustomLobbies) || void 0 === as || as,
          countdownInformation: (0, ts.i)(ss)
        }
      }(PM.gameNameWithVariation, fs, ls)), [WM, PM.gameNameWithVariation, fs, ls]), [KM, IM] = (0, is.useState)(!1), [kM, xM] = (0, is.useState)(null), [RM, yM] = (0, is.useState)((() => Ts ? lM(Ts, ls) : TM)), eM = null !== EM && void 0 !== EM ? EM : RM, [NM] = (0, is.useState)(eM === TM), uM = (0, as.g)(eM.backgroundImage, {
        keepPrevious: !0,
        decode: !0
      }), {
        recentlyPlayedPublicLobbies: VM,
        recentlyPlayedCustomLobbies: wM
      } = (0, is.useMemo)((() => function(ss, Ms, qs, Ps) {
        var as;
        const Ys = ss => {
            const qs = (0, gM.u)(ss),
              Ps = Ms.find((Ms => "custom" === Ms.type ? Ms.schematicId === qs : Ms.gameNameWithVariation === ss));
            return Ps ? [...Ps.recentLobbies] : []
          },
          bs = (0, zs.getRecentGameNameWithVariationLobbiesKey)(ss),
          gs = null !== (as = Fs.h.getItem(bs)) && void 0 !== as ? as : [],
          vs = [...Ys(ss), ...gs],
          Xs = [];
        for (const Fs of vs)(0, JM.I)(Fs) && !Xs.includes(Fs) && Xs.push(Fs);
        let ds = vs;
        if (qs) {
          const ss = Ys("classic_worlds"),
            Ms = vs.filter((Ms => !ss.includes(Ms)));
          ds = [...ss, ...Ms]
        }
        const os = [],
          Bs = !1 === Ps ? [] : ds;
        for (const Fs of Bs)(0, JM.I)(Fs) || os.includes(Fs) || os.push(Fs);
        return {
          recentlyPlayedPublicLobbies: Xs,
          recentlyPlayedCustomLobbies: os
        }
      }(PM.gameNameWithVariation, es, eM.showWorldsInsteadOfCustomLobbies, eM.canCreateCustomLobbies)), [PM.gameNameWithVariation, es, eM.showWorldsInsteadOfCustomLobbies, eM.canCreateCustomLobbies]), [rM, jM] = (0, is.useState)(!0), [mM, sq] = (0, is.useState)([]), [Mq, qq] = (0, is.useState)(null), [Pq, aq] = (0, is.useState)("explore"), Yq = (0, is.useRef)(!1), bq = (0, is.useCallback)((ss => {
        (0, Ds.unstable_batchedUpdates)((() => {
          QM(ss), yM((Ms => ({
            ...lM(ss, ls),
            isFavourite: Ms.isFavourite
          })))
        }))
      }), [ls]);
      (0, is.useEffect)((() => {
        null === dM.d.get("gameEntrySource") && (0, dM.l)("gameInformationPageDirect")
      }), []);
      const gq = (0, is.useRef)(null);
      (0, is.useEffect)((() => {
        const ss = ss => {
            gq.current = ss.target instanceof Element ? ss.target.closest("a, button") : null
          },
          Ms = ss => {
            "Tab" === ss.key && (gq.current = null)
          };
        return document.addEventListener("pointerdown", ss, !0), document.addEventListener("keydown", Ms, !0), () => {
          document.removeEventListener("pointerdown", ss, !0), document.removeEventListener("keydown", Ms, !0)
        }
      }), []), (0, Qs.e)("Enter", (ss => {
        const Ms = ss.target instanceof Element ? ss.target : null;
        if (ss.defaultPrevented || null !== Ms && void 0 !== Ms && Ms.closest("input, textarea, select")) return;
        const qs = null === Ms || void 0 === Ms ? void 0 : Ms.closest("a, button");
        qs && qs !== gq.current || (ss.preventDefault(), Dq())
      })), (0, Ws.b)(MM.navigateToHomePage);
      const vq = VM.length > 0 || wM.length > 0,
        Fq = VM[0],
        zq = !eM.useRejoinLastLobbyButton || 0 === VM.length,
        Xq = WM && null === eM.ownerSocialPreviewWithoutLocation,
        dq = ys.getPlayerName() === (null === tM || void 0 === tM || null === (Ms = tM.owner) || void 0 === Ms ? void 0 : Ms.name),
        oq = null !== (qs = null === (bs = eM.badges.find((ss => "event" === ss.type))) || void 0 === bs ? void 0 : bs.event) && void 0 !== qs ? qs : null,
        Bq = zq ? ds.j : ds.c,
        Oq = function(ss, Ms, qs, Ps) {
          const as = void 0 === Ms || qs ? null : Ps("homePage:rejoinLobbyNumber", {
            number: Ms
          });
          return ss.length > 0 ? {
            target: ss,
            label: Ps("general:join"),
            reserveLabel: as
          } : {
            target: Ms,
            label: null !== as && void 0 !== as ? as : Ps("general:join"),
            reserveLabel: null
          }
        }(bM, Fq, !zq, ls),
        Jq = (0, Ls.jsx)(Xs.f, {
          tooltipInner: (0, Ls.jsx)("div", {
            children: ls("homePage:quickPlayInfo")
          }),
          hoverOnly: !0,
          children: (0, Ls.jsx)(Bq, {
            className: "GameInformationButton",
            padDefaultFocus: zq,
            showPress: !0,
            onClick: () => {
              Dq()
            },
            children: (0, Ls.jsxs)("div", {
              className: "GameInformationButtonInner",
              children: [zq && (0, Ls.jsxs)(Ls.Fragment, {
                children: [(0, Ls.jsx)(us.c, {
                  name: "play"
                }), " "]
              }), ls("homePage:quickPlay")]
            })
          })
        });
      (0, is.useEffect)((() => {
        if (!WM || Cs) return;
        let ss = !0;
        const Ms = (0, gM.u)(PM.gameNameWithVariation);
        return Hs.e.getGame(ys, Ms).then((Ms => {
          ss && (Ms.takenDown ? xM({
            ownGame: Ms
          }) : bq(Ms))
        })).catch((Ms => {
          const qs = null !== (0, Hs.j)(Ms);
          qs || console.error("Failed to get Custom Game information", Ms), ss && (qs ? xM({
            ownGame: null
          }) : (0, MM.navigateToHomePage)())
        })), Hs.e.getFavouriteGames(ys).then((qs => {
          ss && yM((ss => ({
            ...ss,
            isFavourite: qs.includes(Ms)
          })))
        })).catch((Ms => {
          console.error("Failed to get favourite games", Ms), ss && IM(!0)
        })), () => {
          ss = !1
        }
      }), [WM, Cs, PM.gameNameWithVariation, bq, ys]), (0, is.useEffect)((() => {
        null !== kM && CM(ls, kM.ownGame)
      }), [kM, ls]);
      const iq = !WM && null === EM;

      function Dq(ss) {
        (0, nM.g)(), hs((0, Gs.e)(PM.gameNameWithVariation, ss))
      }(0, is.useEffect)((() => {
        iq && (0, MM.navigateToHomePage)()
      }), [iq]), (0, is.useEffect)((() => {
        if (!1 === eM.canCreateCustomLobbies) return;
        let ss = !0;
        return null !== eM.showWorldsInsteadOfCustomLobbies && !1 === Cs && (jM(!0), Hs.e.getFavouriteLobbies(ys).then((ss => {
          qq(ss)
        })), Hs.e.getOpenCustomLobbies(ys, {
          gameNameWithVariation: eM.showWorldsInsteadOfCustomLobbies ? "classic" : PM.gameNameWithVariation,
          onlyOwnedLobbies: "owned" === Pq,
          onlyFavouriteLobbies: "favourite" === Pq
        }).then((Ms => {
          ss && (0, Ds.unstable_batchedUpdates)((() => {
            sq(Ms), jM(!1)
          }))
        })).catch((Ms => {
          console.error("Failed to get open custom lobbies", Ms), ss && jM(!1)
        }))), () => {
          ss = !1
        }
      }), [Cs, PM, Pq, eM.showWorldsInsteadOfCustomLobbies, eM.canCreateCustomLobbies, ys]);
      const tq = (0, is.useCallback)((async ss => {
          try {
            if (!Mq) return;
            Mq.includes(ss) ? (Hs.e.unfavouriteLobby(ys, ss), qq(Mq.filter((Ms => Ms !== ss)))) : (Hs.e.favouriteLobby(ys, ss).catch((ss => {
              console.error("Failed to favourite lobby", ss)
            })), qq([...Mq, ss]))
          } catch (Ms) {
            console.error("Failed to like lobby", Ms)
          }
        }), [ys, Mq]),
        Gq = (null === tM || void 0 === tM ? void 0 : tM.schematicId) === (0, gM.u)(ms.gameNameWithVariation) ? tM : null,
        Zq = Gq && (0, Rs.C)(ms.gameNameWithVariation, (ss => ls(ss)), Gq);
      (0, qM.e)(Gq && (0, Rs.u)(ms.gameNameWithVariation, Gq));
      const Uq = Vs.featureFlags.canUseCustomLobbies && !0 === eM.canCreateCustomLobbies,
        Qq = (0, Ls.jsx)("div", {
          className: "GameInformationPageContentAnchor",
          children: (0, Ls.jsx)(Ns, {
            gameNameWithVariation: PM.gameNameWithVariation
          })
        });
      return (0, Ls.jsx)(Ls.Fragment, {
        children: (0, Ls.jsxs)("article", {
          className: Bs()("GameInformation", {
            GameInformationFadeIn: NM,
            GameInformationReleaseCountdown: "releaseCountdown" === (null === (os = eM.countdownInformation) || void 0 === os ? void 0 : os.type)
          }),
          children: [Zq && (0, Ls.jsx)(Zs.b, {
            meta: Zq
          }), (0, Ls.jsxs)("div", {
            className: "GameInformationInner",
            children: [(0, Ls.jsxs)("div", {
              className: "GameInformationTop",
              children: [(0, Ls.jsxs)("div", {
                className: "GameInformationTopBackgroundContainer",
                children: [(0, Ls.jsx)("div", {
                  className: "GameInformationTopBackgroundColor"
                }), (0, Ls.jsx)("div", {
                  className: Bs()("GameInformationTopBackgroundImage", gs.l),
                  style: (0, gs.i)(uM),
                  children: (0, Ls.jsx)(gs.e, {
                    image: uM
                  })
                })]
              }), (0, Ls.jsxs)("div", {
                className: "GameInformationTopLeft",
                children: [(0, Ls.jsx)(ZM.d, {}), (0, Ls.jsxs)("div", {
                  className: "GameInformationTopLeftBody",
                  children: [(0, Ls.jsxs)("div", {
                    className: "GameInformationHeader",
                    children: [(0, Ls.jsxs)("div", {
                      className: Bs()("GameInformationHeaderTagList", {
                        GameInformationHeaderTagListPending: Xq
                      }),
                      children: [eM.badges.map((ss => (0, Ls.jsx)("div", {
                        className: `GameInformationHeaderTag AnimFadeInScaleUp ${ss.type}`,
                        children: (0, Ls.jsx)(Ss.e, {
                          badge: ss
                        })
                      }, ss.type))), WM && (0, Ls.jsx)("div", {
                        className: "GameInformationHeaderTag playerCrafted AnimFadeInScaleUp",
                        children: (0, Ls.jsx)(cs.c, {
                          text: (0, Ps.pb)({
                            type: "playerCrafted"
                          })
                        })
                      }), eM.category && (0, Ls.jsx)("div", {
                        className: "GameInformationHeaderTag CustomGameCategory AnimFadeInScaleUp",
                        children: (0, Ls.jsx)(cs.c, {
                          text: [{
                            str: (0, Ps.qb)(eM.category).toUpperCase()
                          }]
                        })
                      }), null !== eM.ccu && (0, Ls.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipCcu AnimFadeIn",
                        children: [(0, Ls.jsx)(us.c, {
                          name: "user"
                        }), (0, JM.T)(eM.ccu), " online"]
                      }), null !== eM.ownerSocialPreviewWithoutLocation && (0, Ls.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner AnimFadeIn",
                        children: [(0, Ls.jsx)("span", {
                          children: "Made by"
                        }), (0, Ls.jsx)(ks.g, {
                          playerSocialPreview: {
                            ...eM.ownerSocialPreviewWithoutLocation,
                            location: {
                              status: "offline"
                            }
                          },
                          showLocation: !1,
                          linkToProfile: !0
                        })]
                      }), Xq && (0, Ls.jsxs)("div", {
                        className: "CustomGameChip CustomGameChipOwner",
                        children: [(0, Ls.jsx)("span", {
                          children: "Made by"
                        }), (0, Ls.jsx)("div", {
                          className: "CustomGameChipOwnerPlaceholder"
                        })]
                      }), null !== eM.favourites && (null !== eM.isFavourite || WM && !KM) && (0, Ls.jsx)(ds.w, {
                        onClick: () => {
                          ! function() {
                            if (!0 !== Yq.current && (Yq.current = !0, null !== eM.isFavourite)) {
                              const ss = (0, gM.u)(PM.gameNameWithVariation);
                              let Ms;
                              eM.isFavourite ? (Ms = -1, Hs.e.unfavouriteGame(ys, ss).catch((ss => {
                                console.error("Failed to get unfavourite game", ss)
                              })).finally((() => {
                                Yq.current = !1
                              }))) : (Ms = 1, Hs.e.favouriteGame(ys, ss).catch((ss => {
                                console.error("Failed to get favourite game", ss)
                              })).finally((() => {
                                Yq.current = !1
                              }))), yM((ss => ({
                                ...ss,
                                isFavourite: !ss.isFavourite
                              }))), yM((ss => ({
                                ...ss,
                                favourites: ss.favourites + Ms
                              })))
                            }
                          }()
                        },
                        isLiked: null !== (ps = eM.isFavourite) && void 0 !== ps && ps,
                        disabled: null === eM.isFavourite,
                        className: Bs()("CustomGameChip AnimFadeIn", {
                          CustomGameChipPending: null === eM.isFavourite
                        })
                      }, null === eM.isFavourite ? "pending" : "known"), WM && !Xq && Vs.featureFlags.useSocialFeatures && !dq && (0, Ls.jsx)(SM.e, {
                        targetType: "customGame",
                        targetId: (0, gM.u)(PM.gameNameWithVariation),
                        className: "CustomGameChip AnimFadeIn"
                      }), (ys.playerHasRank("developer") || ys.playerHasRank("admin") && dq) && (0, Ls.jsxs)(ds.j, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          hs((0, zM.v)((0, FM.g)(PM.gameNameWithVariation, !0)))
                        },
                        children: [(0, Ls.jsx)(us.c, {
                          name: "star-christmas"
                        }), " ", ls("studio:viewInStudio")]
                      }), WM && ys.playerHasRank("developer") && (0, Ls.jsxs)(ds.c, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          (0, iM.b)({
                            schematicId: (0, gM.u)(PM.gameNameWithVariation),
                            canOverride: !0
                          })
                        },
                        children: [(0, Ls.jsx)(us.c, {
                          name: "circle-info"
                        }), " Approval Info"]
                      }), WM && ys.playerHasRank("developer") && (0, Ls.jsxs)(ds.c, {
                        className: "CustomGameChip AnimFadeIn",
                        onClick: () => {
                          aM.NotificationProvider.showCustomPopup({
                            body: () => (0, Ls.jsx)(GM, {
                              schematicId: (0, gM.u)(PM.gameNameWithVariation),
                              gameName: eM.title
                            }),
                            middleScreenPopupClassName: "FeaturedGamesPopup",
                            onClose: () => {},
                            unlockPointerKey: "featuredGamesPopup"
                          })
                        },
                        children: [(0, Ls.jsx)(us.c, {
                          name: "star"
                        }), " Featured Games"]
                      }), "updateCountdown" === (null === (Ks = eM.countdownInformation) || void 0 === Ks ? void 0 : Ks.type) && (0, Ls.jsxs)("div", {
                        className: "CustomGameChip GameChipUpdateCountdown AnimFadeIn",
                        children: [(0, Ls.jsxs)("div", {
                          className: "GameChipUpdateCountdownTop",
                          children: ["Update in ", (0, Ls.jsx)(Es.e, {
                            toTime: eM.countdownInformation.countdownToTime
                          })]
                        }), (0, Ls.jsx)("div", {
                          className: "GameChipUpdateCountdownBottom",
                          children: eM.countdownInformation.previewText
                        })]
                      })]
                    }, Xq ? "pending" : "shown"), (0, Ls.jsxs)("header", {
                      className: "GameInformationTitle",
                      children: [(0, Ls.jsx)("div", {
                        className: "GameInformationTitleAndChips",
                        children: (0, Ls.jsxs)("h1", {
                          className: "GameInformationTitleText FullyFancyText",
                          children: [eM.title, " ", eM.variationTitle && (null === (ns = BM.c[PM.gameNameWithVariation]) || void 0 === ns ? void 0 : ns.variationThumbnailUseBigRatio) && (0, Ls.jsx)("span", {
                            className: "GameInformationTitleVariation",
                            children: eM.variationTitle
                          })]
                        })
                      }), eM.listedVariations && eM.listedVariations.length > 1 && (0, Ls.jsx)("div", {
                        className: Bs()("GameInformationVariationList", {
                          GameInformationVariationListBig: null === (Is = BM.c[PM.gameNameWithVariation]) || void 0 === Is ? void 0 : Is.variationThumbnailUseBigRatio
                        }),
                        children: eM.listedVariations.map((ss => {
                          var Ms, qs;
                          return (0, Ls.jsxs)(hM, {
                            variation: ss,
                            isSelected: PM.gameNameWithVariation === ss,
                            children: [null !== fs && (0, Ls.jsx)("div", {
                              className: "GameInformationVariationCCU AnimFadeIn",
                              children: (0, Ls.jsxs)("div", {
                                className: "GameInformationVariationCCUInner",
                                children: [(0, Ls.jsx)(us.c, {
                                  name: "user"
                                }), " ", (0, JM.T)(null !== (Ms = fs[ss]) && void 0 !== Ms ? Ms : 0)]
                              })
                            }), (0, Ls.jsx)("div", {
                              className: "GameInformationVariationTitle SmallTextBold",
                              children: ls(null !== (qs = BM.c[ss].variationTitle) && void 0 !== qs ? qs : BM.c[ss].title)
                            }), (0, Ls.jsx)("div", {
                              className: "ThumbnailBadgesContainer",
                              children: (0, zs.filterBadges)(BM.c[ss].badges).map((ss => (0, Ls.jsx)("div", {
                                className: "ThumbnailBadgeContainer " + ss.type,
                                children: (0, Ls.jsx)("div", {
                                  className: "ThumbnailBadgeMain",
                                  children: (0, Ls.jsx)(Ss.e, {
                                    badge: ss
                                  })
                                })
                              }, ss.type)))
                            })]
                          }, ss)
                        }))
                      })]
                    }), eM.description && (0, Ls.jsx)("p", {
                      className: "GameInformationDescription",
                      children: eM.description
                    })]
                  }), (0, Ls.jsxs)("div", {
                    className: "GameInformationButtonRows",
                    children: [(0, Ls.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowPrimary",
                      children: [!zq && (0, Ls.jsx)(Xs.f, {
                        tooltipInner: (0, Ls.jsx)("div", {
                          children: ls("homePage:rejoinLobbyNumberInfo")
                        }),
                        hoverOnly: !0,
                        children: (0, Ls.jsx)(ds.j, {
                          className: "GameInformationButton",
                          padDefaultFocus: !0,
                          showPress: !0,
                          onClick: () => {
                            Dq(Fq)
                          },
                          children: (0, Ls.jsxs)("div", {
                            className: "GameInformationButtonInner",
                            children: [(0, Ls.jsx)(us.c, {
                              name: "play"
                            }), " ", ls("homePage:rejoinLobbyNumber", {
                              number: Fq
                            })]
                          })
                        })
                      }), zq && Jq]
                    }), (0, Ls.jsxs)("div", {
                      className: "GameInformationButtonRow GameInformationButtonRowSecondary",
                      children: [!zq && Jq, (0, Ls.jsxs)("div", {
                        className: "JoinLobbyContainer",
                        children: [(0, Ls.jsx)(us.c, {
                          name: "magnifying-glass",
                          className: "JoinLobbyInputIcon"
                        }), (0, Ls.jsx)(Os.e, {
                          className: "JoinLobbyInput",
                          placeholderText: ls("homePage:lobbyName"),
                          maxLength: JM.P,
                          domRef: DM,
                          onValueChange: ss => {
                            ss = (0, JM.zb)(ss), OM(ss)
                          },
                          onEnter: () => {
                            Dq(Oq.target)
                          }
                        }), (0, Ls.jsx)(ds.c, {
                          className: "JoinLobbyButton",
                          showPress: !0,
                          onClick: () => {
                            Dq(Oq.target)
                          },
                          children: (0, Ls.jsxs)("span", {
                            className: "JoinLobbyButtonLabels",
                            children: [(0, Ls.jsx)("span", {
                              children: Oq.label
                            }), null !== Oq.reserveLabel && (0, Ls.jsx)("span", {
                              className: "JoinLobbyButtonLabelReserve",
                              "aria-hidden": "true",
                              children: Oq.reserveLabel
                            })]
                          })
                        })]
                      })]
                    }), (0, Ls.jsxs)("section", {
                      className: Bs()("LobbyCollection RecentLobbyCollection", {
                        LobbyCollectionHidden: !vq
                      }),
                      children: [(0, Ls.jsx)("div", {
                        className: "LobbyCollectionHeader RecentLobbyCollectionHeader",
                        children: (0, Ls.jsxs)("div", {
                          className: "LobbyCollectionTitle",
                          children: [(0, Ls.jsx)(us.c, {
                            name: "clock-rotate-left"
                          }), vq && (0, Ls.jsx)("h2", {
                            className: "VisuallyHidden",
                            children: ls("homePage:recentlyPlayedLobbies")
                          })]
                        })
                      }), (0, Ls.jsx)(pM.b, {
                        lobbyGroups: [VM, wM],
                        onLobbyClick: ss => {
                          Dq(ss)
                        },
                        keyPrefix: PM.gameNameWithVariation
                      })]
                    })]
                  })]
                })]
              }), eM.description && (0, Ls.jsx)("p", {
                className: "GameInformationDescription GameInformationDescriptionBelow",
                children: eM.description
              }), null !== oq && (0, Ls.jsx)(As, {
                eventName: oq,
                children: fM && !WM && (0, Ls.jsx)(is.Suspense, {
                  fallback: null,
                  children: (0, Ls.jsx)(fM, {
                    gameNameWithVariation: PM.gameNameWithVariation,
                    inEventPanel: !0
                  })
                })
              }), fM && null === oq && !WM && (0, Ls.jsx)(is.Suspense, {
                fallback: null,
                children: (0, Ls.jsx)(fM, {
                  gameNameWithVariation: PM.gameNameWithVariation,
                  inEventPanel: !1
                })
              })]
            }), Uq && (0, Ls.jsx)("div", {
              className: "GameInformationBottom",
              children: (0, Ls.jsxs)("section", {
                className: "LobbyCollection",
                children: [(0, Ls.jsxs)("div", {
                  className: Bs()("LobbyCollectionHeader", {
                    SandboxWorldsLobbyCollectionHeader: !0 === eM.showWorldsInsteadOfCustomLobbies
                  }),
                  children: [!0 === eM.showWorldsInsteadOfCustomLobbies && (0, Ls.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Ls.jsx)(us.c, {
                      name: "planet-ringed",
                      kit: "duotone"
                    }), (0, Ls.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Ls.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), ls("game:worlds")]
                    })]
                  }), !1 === eM.showWorldsInsteadOfCustomLobbies && (0, Ls.jsxs)("h2", {
                    className: "LobbyCollectionTitle",
                    children: [(0, Ls.jsx)(us.c, {
                      name: "joystick"
                    }), (0, Ls.jsxs)("div", {
                      className: "LobbyCollectionTitleText",
                      children: [(0, Ls.jsx)("div", {
                        className: "LobbyCollectionTitleTextBackground"
                      }), ls("homePage:customLobbies")]
                    })]
                  }), (0, Ls.jsx)(ds.P, {
                    onClick: () => {
                      aq("explore")
                    },
                    active: "explore" === Pq,
                    children: ls("general:explore")
                  }), (0, Ls.jsx)(ds.P, {
                    onClick: () => {
                      aq("favourite")
                    },
                    active: "favourite" === Pq,
                    children: ls("homePage:favouriteLobbies")
                  }), (0, Ls.jsx)(ds.P, {
                    onClick: () => {
                      aq("owned")
                    },
                    active: "owned" === Pq,
                    children: ls("homePage:ownedLobbies")
                  })]
                }), (0, Ls.jsxs)("div", {
                  className: "CustomLobbyList",
                  children: [(0, Ls.jsxs)("div", {
                    className: "CustomLobbyListInner",
                    children: [(0, Ls.jsx)(UM.e, {
                      label: "Create",
                      onClick: () => {
                        aM.NotificationProvider.showCustomPopup({
                          body: ss => (0, Ls.jsx)(YM.CreateCustomLobby, {
                            gameNameWithVariation: PM.gameNameWithVariation,
                            close: ss
                          }),
                          middleScreenPopupClassName: "CreateCustomLobbyPopup"
                        })
                      }
                    }), !0 === rM && (0, Ls.jsx)(UM.i, {}), !1 === rM && (0, Ls.jsx)(cM, {
                      customLobbies: mM,
                      favouriteLobbies: Mq,
                      toggleLikeLobby: tq,
                      showReport: Vs.featureFlags.useSocialFeatures && "owned" !== Pq
                    })]
                  }), Qq]
                })]
              })
            })]
          }), !Uq && Qq]
        })
      })
    }

    function hM(ss) {
      let {
        variation: Ms,
        isSelected: qs,
        children: Ps
      } = ss;
      const vs = BM.c[Ms],
        zs = (0, Ys.l)(Ms, (0, Ys.m)(vs)),
        Xs = (0, as.g)(zs),
        ds = (0, bs.f)([(0, Ys.h)(Ms, (0, Ys.c)(vs))]);
      return (0, Ls.jsxs)(MM.LinkPreserveSearch, {
        to: (0, Rs.u)(Ms),
        replace: !0,
        className: Bs()("GameInformationVariation", gs.l, {
          SelectedGameInformationVariation: qs
        }),
        onClick: ss => {
          if (!(0, PM.b)(ss)) return;
          const qs = (0, ts.l)(Ms);
          Fs.h.setItem(qs, Ms)
        },
        onMouseEnter: ds.start,
        onMouseLeave: ds.cancel,
        onFocus: ds.start,
        onBlur: ds.cancel,
        style: (0, gs.i)(Xs),
        children: [(0, Ls.jsx)(gs.e, {
          image: Xs
        }), Ps]
      })
    }
  },
  8201: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ts
    });
    var Ps = qs(60),
      as = qs(1785),
      Ys = qs(1831),
      bs = qs(2673),
      gs = qs(1368),
      vs = qs(1796),
      Fs = qs(1679),
      zs = qs(1713),
      Xs = qs(1345),
      ds = qs.n(Xs),
      os = qs(8196),
      Bs = qs(1552);

    function Os(ss) {
      let {
        info: Ms,
        className: qs
      } = ss;
      const {
        statusText: Ps,
        rowText: as
      } = (0, os.d)();
      return (0, Bs.jsxs)("div", {
        className: ds()("GameApprovalInfoDetails", qs),
        children: [(0, Bs.jsxs)("div", {
          className: ds()("GameApprovalInfoSummary", Ms.overallPassed ? "Passed" : "Failed"),
          children: [(0, Bs.jsx)(zs.c, {
            name: Ms.overallPassed ? "circle-check" : "circle-xmark"
          }), (0, Bs.jsx)("span", {
            children: Ps(Ms.status)
          })]
        }), Ms.rows.length > 0 && (0, Bs.jsx)("div", {
          className: "GameApprovalInfoRows",
          children: Ms.rows.map((ss => {
            const {
              label: Ms,
              value: qs
            } = as(ss);
            return (0, Bs.jsxs)("div", {
              className: ds()("GameApprovalInfoRow", ss.passed ? "Passed" : "Failed"),
              children: [(0, Bs.jsx)(zs.c, {
                name: ss.passed ? "check" : "xmark"
              }), (0, Bs.jsxs)("div", {
                className: "GameApprovalInfoRowText",
                children: [(0, Bs.jsx)("div", {
                  className: "GameApprovalInfoRowLabel",
                  children: Ms
                }), null !== qs && (0, Bs.jsx)("div", {
                  className: "GameApprovalInfoRowValue",
                  children: qs
                })]
              })]
            }, ss.kind)
          }))
        })]
      })
    }
    var is = qs(1467),
      Ds = qs(1666);

    function ts(ss) {
      Ds.NotificationProvider.showCustomPopup({
        body: () => (0, Bs.jsx)(Gs, {
          ...ss
        }),
        middleScreenPopupClassName: "ApprovalInfoPopup",
        onClose: () => {},
        unlockPointerKey: "approvalInfoPopup"
      })
    }

    function Gs(ss) {
      let {
        schematicId: Ms,
        canOverride: qs,
        onApprovalChanged: Xs
      } = ss;
      const {
        t: ds
      } = (0, is.H)(), {
        userContext: os
      } = (0, gs.b)(), Ds = (0, bs.c)(), [ts, Gs] = (0, Ps.useState)(null), [Zs, Us] = (0, Ps.useState)(null), [Qs, Ws] = (0, Ps.useState)(!1), Es = (0, Ps.useCallback)((() => {
        Us(null), Ys.e.getGameApprovalInfo(os, Ms).then((ss => {
          Ds.current && Gs(ss)
        })).catch((ss => {
          console.error("Failed to get game approval info", ss), Ds.current && Us(ds("studio:approvalLoadFailed"))
        }))
      }), [os, Ms, Ds, ds]);
      (0, Ps.useEffect)((() => {
        Es()
      }), [Es]);
      const cs = ss => {
        Qs || (Ws(!0), Ys.e.setGameApproval(os, Ms, ss).then((() => {
          null === Xs || void 0 === Xs || Xs(), Ds.current && Es()
        })).catch((ss => {
          console.error("Failed to set game approval", ss)
        })).finally((() => {
          Ds.current && Ws(!1)
        })))
      };
      return (0, Bs.jsxs)("div", {
        className: "ApprovalInfoPopupBody",
        children: [(0, Bs.jsx)("h1", {
          className: "ApprovalInfoPopupTitle",
          children: ds("studio:approvalTitle")
        }), !ts && !Zs && (0, Bs.jsx)("div", {
          className: "ApprovalInfoPopupLoader",
          children: (0, Bs.jsx)(vs.c, {})
        }), Zs && (0, Bs.jsx)("div", {
          className: "ApprovalInfoPopupError",
          children: Zs
        }), ts && (0, Bs.jsxs)(Bs.Fragment, {
          children: [(0, Bs.jsx)(Os, {
            info: ts
          }), qs && (0, Bs.jsxs)("div", {
            className: "ApprovalInfoPopupActions",
            children: [!0 !== ts.manualOverride && (0, Bs.jsx)(Fs.f, {
              tooltipInner: (0, Bs.jsx)("div", {
                children: ds("studio:approvalApproveTooltip")
              }),
              children: (0, Bs.jsxs)(as.j, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  cs(!0)
                },
                disabled: Qs,
                children: [(0, Bs.jsx)(zs.c, {
                  name: "check"
                }), " ", ds("studio:approvalApprove")]
              })
            }), !1 !== ts.manualOverride && (0, Bs.jsx)(Fs.f, {
              tooltipInner: (0, Bs.jsx)("div", {
                children: ds("studio:approvalDenyTooltip")
              }),
              children: (0, Bs.jsxs)(as.J, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  cs(!1)
                },
                disabled: Qs,
                children: [(0, Bs.jsx)(zs.c, {
                  name: "xmark"
                }), " ", ds("studio:approvalDeny")]
              })
            }), null !== ts.manualOverride && (0, Bs.jsx)(Fs.f, {
              tooltipInner: (0, Bs.jsx)("div", {
                children: ds("studio:approvalClearOverrideTooltip")
              }),
              children: (0, Bs.jsxs)(as.c, {
                className: "ApprovalInfoPopupActionButton",
                onClick: () => {
                  cs(null)
                },
                disabled: Qs,
                children: [(0, Bs.jsx)(zs.c, {
                  name: "arrows-rotate"
                }), " ", ds("studio:approvalClearOverride")]
              })
            })]
          })]
        })]
      })
    }
  },
  8196: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      d: () => bs
    });
    var Ps = qs(450),
      as = qs(1467);
    const Ys = {
      manuallyApproved: "studio:approvalStatusManuallyApproved",
      manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
      manuallyDenied: "studio:approvalStatusManuallyDenied",
      autoApproved: "studio:approvalStatusAutoApproved",
      notApproved: "studio:approvalStatusNotApproved",
      notIndexed: "studio:approvalStatusNotIndexed"
    };

    function bs() {
      const {
        t: ss,
        selectedLanguage: Ms
      } = (0, as.H)();
      return {
        statusText: Ms => ss(Ys[Ms]),
        rowText: qs => {
          const Ys = (ss, qs) => (0, Ps.jb)((0, as.p)(Ms.code, ss), 0, qs),
            bs = (Ms, qs) => null === qs ? Ms : ss("studio:approvalWithMinDays", {
              value: Ms,
              days: qs
            });
          switch (qs.kind) {
            case "ownerAccountAge": {
              const Ms = qs.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
              return {
                label: ss("studio:approvalAccountAgeLabel"),
                value: bs(ss(Ms, {
                  age: Ys(Ms, qs.accountAgeMs)
                }), qs.minAccountAgeDays)
              }
            }
            case "sinceUnbannedOrUnmuted":
              return {
                label: ss("studio:approvalSinceUnbannedLabel"), value: bs(Ys("studio:approvalSinceUnbannedLabel", qs.sinceMs), qs.minDays)
              };
            case "reportHold": {
              const {
                detail: Ms
              } = qs;
              if (null === Ms) return {
                label: ss("studio:approvalUnderInvestigation"),
                value: null
              };
              const Ps = Ms.weightedReporters.toFixed(1),
                as = Ms.threshold.toFixed(1),
                bs = ss("studio:approvalReportHoldLabel", {
                  hours: Ms.windowHours
                });
              if (null === Ms.heldUntil) return {
                label: bs,
                value: ss("studio:approvalReportHoldValue", {
                  weightedReporters: Ps,
                  threshold: as
                })
              };
              const gs = "studio:approvalReportHoldValueHeld";
              return {
                label: bs,
                value: ss(gs, {
                  weightedReporters: Ps,
                  threshold: as,
                  time: Ys(gs, Ms.heldUntil - Date.now())
                })
              }
            }
          }
        }
      }
    }

    function gs(ss) {
      return null === ss.manualOverride && ss.rows.some((ss => "reportHold" === ss.kind && !ss.passed))
    }
  },
  36514: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(60),
      as = qs(5257);

    function Ys() {
      const [ss, Ms] = (0, Ps.useState)(!1);
      return (0, Ps.useLayoutEffect)((() => {
        let ss = !0;
        return (0, as.f)().then((() => {
          ss && Ms(!0)
        })), () => {
          ss = !1
        }
      }), []), ss
    }
  },
  10919: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => is,
      g: () => Ds
    });
    var Ps = qs(753),
      as = qs(902),
      Ys = qs(782),
      bs = qs(1326),
      gs = qs(422),
      vs = qs(2375),
      Fs = qs(3721),
      zs = qs(1831),
      Xs = qs(1666),
      ds = qs(1377),
      os = qs(10910),
      Bs = qs(1855),
      Os = qs(1880);

    function is(ss, Ms) {
      const qs = !0 === Ms.debugResult.gameRefused,
        Ys = qs || Ms.code === Ps.h.REQUEST_TO_MATCHMAKING ? (0, os.h)(Ms.message) : null;
      if (null !== Ys) return Us(ss, ss((0, os.m)(Ys)), ss(os.k[Ys])), !0;
      if (qs) return async function(ss) {
        const {
          gameNameWithVariation: Ms,
          lobbyName: qs,
          shownLobbyName: Ps
        } = vs.gameBridge.latest("connectedGame"), as = "classic" === Ms && (0, gs.C)(qs) ? Ps : await (0, Fs.h)(ss, Ms, qs);
        return "" !== as ? ss("general:cantJoinGame", {
          game: as
        }) : ss("general:cantJoinThisGame")
      }(ss).then((qs => {
        Us(ss, qs, Ms.message)
      })), !0;
      const {
        joinFailure: bs
      } = Ms.debugResult, zs = "refused" === (null === bs || void 0 === bs ? void 0 : bs.at) ? bs.code : null;
      return zs === as.b.reviewLobbyEmpty.code ? (Us(ss, ss("general:cantJoinThisGame"), as.b.reviewLobbyEmpty.text), !0) : zs === as.b.schematicNotPublished.code ? (async function(ss, Ms) {
        const qs = ts(),
          Ps = await Zs(qs);
        if (null === Ps || Ps.gamePublished || !await async function(ss) {
            const Ms = await ds.userContextManager.getCurrentUserContext();
            return !Ms.playerHasRank("developer") || Ms.getPlayerName() === ss.owner.name
          }(Ps)) return void Us(ss, ss("general:cantJoinThisGame"), Ms);
        await Gs(ss, "rocket-launch", ss("studio:gameNotPublishedTitle", {
          game: Ps.name
        }), ss("studio:publishInStudio"), qs)
      }(ss, Ms.message), !0) : (zs === as.b.schematicBanned.code || zs === as.b.customGameTakenDown.code) && (Zs(ts()).then((Ms => {
        Ds(ss, Ms)
      })), !0)
    }

    function Ds(ss, Ms) {
      !0 !== (null === Ms || void 0 === Ms ? void 0 : Ms.takenDown) ? Us(ss, ss("general:cantJoinThisGame"), as.b.customGameTakenDown.text) : Gs(ss, "lock", ss("studio:gameTakenDownTitle", {
        game: Ms.name
      }), ss("studio:viewInStudio"), Ms.schematicId)
    }

    function ts() {
      return (0, Ys.u)(vs.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Gs(ss, Ms, qs, Ps, as) {
      !0 === await Xs.NotificationProvider.showPromptPopup({
        icon: Ms,
        title: qs,
        confirmText: Ps,
        cancelText: ss("general:cancel")
      }).getResult() && (0, Bs.navigatePreserveSearch)((0, Os.v)((0, bs.e)(as), "manage"))
    }
    async function Zs(ss) {
      try {
        return await zs.e.getGame(await ds.userContextManager.getCurrentUserContext(), ss, !0)
      } catch (Ms) {
        return (0, zs.f)(Ms) || console.error(`Failed to get game ${ss}`, Ms), null
      }
    }

    function Us(ss, Ms, qs) {
      Xs.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Ms,
        subtitle: qs,
        confirmText: ss("general:ok"),
        cancelText: ""
      })
    }
  },
  10910: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      c: () => vs,
      f: () => bs,
      g: () => zs,
      h: () => Xs,
      k: () => os,
      m: () => ds
    });
    var Ps = qs(902),
      as = qs(5949);

    function Ys(ss) {
      return bs(ss) === Ps.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function bs(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const gs = new Set([Ps.b.failedConnectionArgs.code, Ps.b.failedConnectionArgs2.code, Ps.b.failedConnectionArgs4.code, Ps.b.failedConnectionArgs5.code]);

    function vs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && gs.has(ss.code)
    }
    let Fs = 0;

    function zs() {
      return Fs++, 1 === Fs ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Xs(ss) {
      var Ms;
      return null !== (Ms = Object.keys(as.d).find((Ms => as.d[Ms] === ss))) && void 0 !== Ms ? Ms : null
    }

    function ds(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const os = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39106: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      h: () => Ps
    });
    const Ps = "skyblockSkills",
      as = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);